// Authentication and document access happen on the server. Private content and
// credentials are provisioned separately and must never be included in git.
const allowedOrigins = new Set([
  'https://liya123156.github.io',
  'http://127.0.0.1:8765',
  'http://localhost:8765',
]);

function serviceKey(): string {
  try {
    const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}');
    if (typeof keys.default === 'string' && keys.default) return keys.default;
  } catch { /* Older projects may only expose the legacy built-in key. */ }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
}

function reply(origin: string | null, body: Record<string, unknown>, status = 200): Response {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'private, no-store, max-age=0',
    'Pragma': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Vary': 'Origin',
  };
  if (origin && allowedOrigins.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'content-type, apikey';
    headers['Access-Control-Expose-Headers'] = 'Retry-After';
  }
  if (body.retryAfter) headers['Retry-After'] = String(body.retryAfter);
  return new Response(JSON.stringify(body), {status, headers});
}

async function digest(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
}

async function boundedJson(req: Request): Promise<Record<string, unknown>> {
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('input');
  const reader = req.body?.getReader();
  if (!reader) throw new Error('input');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      length += value.length;
      if (length > 2048) { await reader.cancel(); throw new Error('input'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  const body = JSON.parse(new TextDecoder().decode(bytes));
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('input');
  return body;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  if (origin && !allowedOrigins.has(origin)) return reply(origin, {error:'此页面无法访问交接服务。', code:'ORIGIN_DENIED'}, 403);
  if (req.method === 'OPTIONS') return reply(origin, {ok:true});
  if (req.method !== 'POST') return reply(origin, {error:'请通过工作台登录后查看。', code:'METHOD_NOT_ALLOWED'}, 405);

  let body: Record<string, unknown>;
  try { body = await boundedJson(req); }
  catch { return reply(origin, {error:'请求格式不正确，请刷新后重试。', code:'INVALID_INPUT'}, 400); }
  const action = body.action;
  if (!['login','read','logout'].includes(String(action))) return reply(origin, {error:'请求无效。', code:'INVALID_ACTION'}, 400);
  if (action === 'login' && (typeof body.password !== 'string' || !body.password || new TextEncoder().encode(body.password).length > 72)) {
    return reply(origin, {error:'请输入负责人登录密码。', code:'INVALID_INPUT'}, 400);
  }
  if (action !== 'login' && (typeof body.token !== 'string' || !/^[0-9a-f]{64}$/.test(body.token))) {
    return reply(origin, {error:'请先输入负责人密码。', code:'UNAUTHORIZED'}, 401);
  }

  const baseUrl = Deno.env.get('SUPABASE_URL');
  const key = serviceKey();
  if (!baseUrl || !key) return reply(origin, {error:'交接服务暂不可用，请稍后再试。', code:'SERVICE_UNAVAILABLE'}, 503);
  const headers: Record<string,string> = {'Content-Type':'application/json', apikey:key};
  if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key;
  // The global database limit is the primary brute-force guard. The hashed
  // address is an additional guard; spoofing it cannot bypass the global limit.
  const source = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() || 'unknown';
  try {
    const result = await fetch(baseUrl + '/rest/v1/rpc/wb_handover_service', {
      method:'POST', headers,
      body:JSON.stringify({
        p_action:action,
        p_password:action === 'login' ? body.password : null,
        p_token:action === 'login' ? null : body.token,
        p_client_hash:action === 'login' ? await digest('wb-handover:' + source) : null,
      }),
      signal:AbortSignal.timeout(12000),
    });
    if (!result.ok) return reply(origin, {error:'交接服务暂不可用，请稍后再试。', code:'SERVICE_UNAVAILABLE'}, 503);
    const data = await result.json();
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('response');
    const status = typeof data.httpStatus === 'number' ? data.httpStatus : 200;
    delete data.httpStatus;
    return reply(origin, data, status);
  } catch {
    return reply(origin, {error:'未能连接交接服务，请稍后重试。', code:'SERVICE_UNAVAILABLE'}, 503);
  }
});
