-- Private handover storage. No document, password, or password hash belongs in git.
-- Only the Edge Function's service role may call the RPC or access this schema.
begin;

create schema if not exists wb_handover_private;
revoke all on schema wb_handover_private from public, anon, authenticated;
grant usage on schema wb_handover_private to service_role;

create table if not exists wb_handover_private.credentials (
  id text primary key check (id = 'owner'),
  password_hash text not null,
  enabled boolean not null default true,
  updated_at timestamptz not null default now()
);
create table if not exists wb_handover_private.documents (
  id text primary key check (id = 'owner-meeting-handover'),
  body jsonb not null check (jsonb_typeof(body) = 'object'),
  updated_at timestamptz not null default now()
);
create table if not exists wb_handover_private.sessions (
  token_hash text primary key,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index if not exists wb_handover_sessions_expiry on wb_handover_private.sessions(expires_at);
create table if not exists wb_handover_private.login_limits (
  bucket text primary key,
  window_started_at timestamptz not null,
  failures integer not null default 0 check (failures >= 0)
);

alter table wb_handover_private.credentials enable row level security;
alter table wb_handover_private.documents enable row level security;
alter table wb_handover_private.sessions enable row level security;
alter table wb_handover_private.login_limits enable row level security;
revoke all on all tables in schema wb_handover_private from public, anon, authenticated;
grant select, insert, update, delete on all tables in schema wb_handover_private to service_role;

create or replace function wb_handover_private.touch_credentials()
returns trigger language plpgsql security invoker set search_path = pg_catalog
as $$
begin
  if new.password_hash is distinct from old.password_hash or new.enabled is distinct from old.enabled then
    new.updated_at := clock_timestamp();
  end if;
  return new;
end;
$$;
revoke all on function wb_handover_private.touch_credentials() from public, anon, authenticated;
grant execute on function wb_handover_private.touch_credentials() to service_role;
create trigger wb_handover_credential_change
  before update of password_hash, enabled on wb_handover_private.credentials
  for each row execute function wb_handover_private.touch_credentials();

create or replace function public.wb_handover_service(
  p_action text,
  p_password text default null,
  p_token text default null,
  p_client_hash text default null
) returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_global wb_handover_private.login_limits%rowtype;
  v_client wb_handover_private.login_limits%rowtype;
  v_password_hash text;
  v_token text;
  v_token_hash text;
  v_expires timestamptz;
  v_document jsonb;
  v_client_bucket text;
begin
  if current_user not in ('service_role', 'postgres') then
    raise insufficient_privilege using message = 'Service access required';
  end if;

  if p_action = 'login' then
    if p_password is null or octet_length(p_password) > 72 or length(p_password) < 1 then
      return jsonb_build_object('httpStatus', 400, 'code', 'INVALID_INPUT', 'error', '请输入负责人登录密码。');
    end if;
    if p_client_hash is null or p_client_hash !~ '^[0-9a-f]{64}$' then
      return jsonb_build_object('httpStatus', 400, 'code', 'INVALID_INPUT', 'error', '登录请求无效，请刷新后重试。');
    end if;

    -- This global row lock serializes concurrent guesses. Its limit is independent
    -- of any client-supplied identifier or forwarded IP header.
    insert into wb_handover_private.login_limits(bucket, window_started_at)
      values ('global', v_now) on conflict do nothing;
    select * into v_global from wb_handover_private.login_limits where bucket = 'global' for update;
    v_now := clock_timestamp();
    if v_global.window_started_at <= v_now - interval '15 minutes' then
      update wb_handover_private.login_limits set window_started_at = v_now, failures = 0 where bucket = 'global';
      v_global.window_started_at := v_now;
      v_global.failures := 0;
    end if;
    if v_global.failures >= 10 then
      return jsonb_build_object('httpStatus', 429, 'code', 'RATE_LIMITED', 'error', '尝试次数较多，请稍后再试。',
        'retryAfter', greatest(1, ceil(extract(epoch from v_global.window_started_at + interval '15 minutes' - v_now))::integer));
    end if;

    v_client_bucket := 'client:' || p_client_hash;
    insert into wb_handover_private.login_limits(bucket, window_started_at)
      values (v_client_bucket, v_now) on conflict do nothing;
    select * into v_client from wb_handover_private.login_limits where bucket = v_client_bucket for update;
    if v_client.window_started_at <= v_now - interval '15 minutes' then
      update wb_handover_private.login_limits set window_started_at = v_now, failures = 0 where bucket = v_client_bucket;
      v_client.window_started_at := v_now;
      v_client.failures := 0;
    end if;
    if v_client.failures >= 5 then
      return jsonb_build_object('httpStatus', 429, 'code', 'RATE_LIMITED', 'error', '尝试次数较多，请稍后再试。',
        'retryAfter', greatest(1, ceil(extract(epoch from v_client.window_started_at + interval '15 minutes' - v_now))::integer));
    end if;

    select password_hash into v_password_hash from wb_handover_private.credentials where id = 'owner' and enabled;
    select body into v_document from wb_handover_private.documents where id = 'owner-meeting-handover';
    if v_password_hash is null or v_document is null then
      return jsonb_build_object('httpStatus', 503, 'code', 'NOT_READY', 'error', '交接内容暂未就绪，请稍后重试。');
    end if;
    if extensions.crypt(p_password, v_password_hash) <> v_password_hash then
      update wb_handover_private.login_limits set failures = failures + 1 where bucket in ('global', v_client_bucket);
      return jsonb_build_object('httpStatus', 401, 'code', 'INVALID_PASSWORD', 'error', '密码不正确，请重新输入。');
    end if;

    update wb_handover_private.login_limits set failures = 0 where bucket = v_client_bucket;
    delete from wb_handover_private.login_limits where bucket <> 'global' and window_started_at < v_now - interval '2 days';
    delete from wb_handover_private.sessions where expires_at <= v_now;
    v_token := encode(extensions.gen_random_bytes(32), 'hex');
    v_expires := v_now + interval '8 hours';
    insert into wb_handover_private.sessions(token_hash, expires_at)
      values (encode(extensions.digest(v_token, 'sha256'), 'hex'), v_expires);
    return jsonb_build_object('token', v_token, 'expiresAt', v_expires, 'document', v_document);
  end if;

  if p_action not in ('read', 'logout') then
    return jsonb_build_object('httpStatus', 400, 'code', 'INVALID_ACTION', 'error', '请求无效。');
  end if;
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return jsonb_build_object('httpStatus', 401, 'code', 'UNAUTHORIZED', 'error', '请先输入负责人密码。');
  end if;
  v_token_hash := encode(extensions.digest(p_token, 'sha256'), 'hex');
  if p_action = 'logout' then
    delete from wb_handover_private.sessions where token_hash = v_token_hash;
    return jsonb_build_object('ok', true);
  end if;
  select s.expires_at into v_expires
    from wb_handover_private.sessions s
    where s.token_hash = v_token_hash and s.expires_at > v_now
      and exists (select 1 from wb_handover_private.credentials c where c.id = 'owner' and c.enabled and c.updated_at <= s.created_at);
  if v_expires is null then
    return jsonb_build_object('httpStatus', 401, 'code', 'SESSION_EXPIRED', 'error', '登录已失效，请重新输入负责人密码。');
  end if;
  select body into v_document from wb_handover_private.documents where id = 'owner-meeting-handover';
  if v_document is null then
    return jsonb_build_object('httpStatus', 503, 'code', 'NOT_READY', 'error', '交接内容暂未就绪，请稍后重试。');
  end if;
  return jsonb_build_object('expiresAt', v_expires, 'document', v_document);
end;
$$;

revoke all on function public.wb_handover_service(text, text, text, text) from public, anon, authenticated;
grant execute on function public.wb_handover_service(text, text, text, text) to service_role;
comment on function public.wb_handover_service(text, text, text, text) is 'Service-only private handover API; called by the password-authenticating Edge Function.';
commit;
