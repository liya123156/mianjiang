/* Shared handover records. SOP content stays in this page; records stay in the server. */
(function (root) {
  'use strict';
  const doc = root.document;
  const sections = [
    ['mission', '项目认知'], ['target', '目标制定与共识'], ['strategy', '月度策略与关键节点'],
    ['support', '专业与感性支持'], ['launch', 'BP与业务管理者承接'], ['daily', '日常运营与问题解决'],
    ['weekly', '周月复盘与策略调整'], ['base', '数据与工具保障'], ['check', '交接通关']
  ];
  const config = root.WORKBENCH_CLOUD || {};
  const url = String(config.url || '').replace(/\/$/, '');
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) && String(config.anonKey || '').length > 30;
  const sessionKey = 'mianjiang.code-session.' + url;
  let session = null, member = null, loaded = false, loading = false, loadPromise = null;
  let generation = 0, lastSync = null, mutationCount = 0, mutationSerial = 0, currentEdit = null;
  let snapshot = {checks: [], records: []};
  const savingChecks = new Set();
  let createRequestId = null, createPending = false;
  const ui = {};

  function node(tag, attrs, text) {
    const e = doc.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (key === 'class') e.className = value;
      else e.setAttribute(key, String(value));
    }
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function button(text, fn, cls = 'hr-button') {
    const b = node('button', {type: 'button', class: cls}, text);
    if (fn) b.addEventListener('click', fn);
    return b;
  }
  function time(value) {
    if (!value || !Number.isFinite(new Date(value).getTime())) return '';
    return new Intl.DateTimeFormat('zh-CN', {timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false}).format(new Date(value));
  }
  function uuid() {
    if (root.crypto && typeof root.crypto.randomUUID === 'function') return root.crypto.randomUUID();
    if (!root.crypto || typeof root.crypto.getRandomValues !== 'function') throw Error('请使用支持安全连接的浏览器打开本页');
    const a = root.crypto.getRandomValues(new Uint8Array(16));
    a[6] = (a[6] & 15) | 64; a[8] = (a[8] & 63) | 128;
    const h = Array.from(a, x => x.toString(16).padStart(2, '0')).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }
  function remember() {
    try { if (session) root.sessionStorage.setItem(sessionKey, JSON.stringify(session)); else root.sessionStorage.removeItem(sessionKey); } catch (_) { /* Same-page use still works. */ }
  }
  function normalizeMember(value) {
    if (!value) return null;
    return {...value, name: value.name || value.display_name || '已登录'};
  }
  function readSession() {
    try {
      const saved = JSON.parse(root.sessionStorage.getItem(sessionKey) || 'null');
      if (saved && typeof saved.token === 'string' && Number(saved.expires_at) > Date.now() / 1000) session = saved;
    } catch (_) { session = null; }
  }
  async function request(name, body) {
    if (!configured) throw Error('共享记录暂未连接，请稍后刷新');
    const controller = new AbortController(), timer = root.setTimeout(() => controller.abort(), 15000);
    let response, data;
    try {
      response = await root.fetch(url + '/rest/v1/rpc/' + name, {
        method: 'POST', headers: {apikey: config.anonKey, 'Content-Type': 'application/json'},
        body: JSON.stringify(body), signal: controller.signal, cache: 'no-store'
      });
      const text = await response.text();
      try { data = text ? JSON.parse(text) : {}; } catch (_) { throw Error('共享服务返回异常，请稍后重试'); }
      if (!response.ok || data.error) {
        const error = Error(data.message || data.error || '共享服务暂时不可用');
        error.code = data.code || String(response.status);
        throw error;
      }
      return data;
    } catch (error) {
      if (error.name === 'AbortError') throw Error('连接超时，内容还在本页，请重试');
      if (error instanceof TypeError) throw Error('网络连接失败，内容还在本页，请检查网络后重试');
      throw error;
    } finally { root.clearTimeout(timer); }
  }
  function api(action, args = {}) {
    if (!session || !session.token) return Promise.reject(Object.assign(Error('请先登录交接记录'), {code: '28000'}));
    return request('wb_handover_api', {p_token: session.token, p_action: action, p_args: args});
  }
  function status(text, kind = '') {
    ui.status.textContent = text;
    ui.status.dataset.kind = kind;
    ui.entryStatus.textContent = text;
    ui.entryStatus.dataset.kind = kind;
  }
  function setAuthUI() {
    const signed = Boolean(member && session);
    ui.loginForm.hidden = signed;
    ui.account.hidden = !signed;
    ui.accountName.textContent = signed ? '记录人：' + member.name : '';
    ui.refresh.disabled = !signed || loading;
    ui.newDetails.hidden = !signed;
    ui.recordsWrap.hidden = !signed;
    ui.entryButton.textContent = signed ? '查看交接记录' : '登录并记录交接';
    ui.createButton.disabled = !signed || !loaded || createPending;
    const exportButton = doc.getElementById('exportChecks');
    if (exportButton) exportButton.disabled = !loaded;
    for (let i = 0; i < 9; i++) {
      const input = doc.getElementById('check' + i);
      if (input) input.disabled = !signed || !loaded || savingChecks.has(input.id);
    }
  }
  function clearPrivateView() {
    loaded = false; snapshot = {checks: [], records: []}; lastSync = null;
    currentEdit = null; ui.list.replaceChildren(); ui.recordsSummary.textContent = '问题与补充说明';
    renderChecks(); setAuthUI();
  }
  function expire(error) {
    if (error.code !== '28000' && error.code !== '401') return false;
    session = null; member = null; generation++; remember();
    loaded = false;
    // Keep drafts in memory during reauthentication. An explicit logout clears them.
    renderChecks(); setAuthUI();
    status('登录已失效，请重新输入已授权工号；未提交的内容仍保留在本页', 'error');
    return true;
  }
  function findCheck(id) {
    return snapshot.checks.find(x => x.id === id) || {id, completed: false, version: 0};
  }
  function renderChecks() {
    let count = 0;
    for (let i = 0; i < 9; i++) {
      const input = doc.getElementById('check' + i), record = findCheck('check' + i), meta = doc.getElementById('handoverCheckMeta' + i);
      if (!input) continue;
      if (record.completed) count++;
      if (!savingChecks.has(input.id)) input.checked = Boolean(record.completed);
      input.disabled = !member || !loaded || savingChecks.has(input.id);
      if (meta && !savingChecks.has(input.id)) meta.textContent = loaded ? (record.updatedAt ? (record.completed ? '已完成' : '未完成') + ' · ' + record.updatedBy + ' · ' + time(record.updatedAt) : '尚未记录') : '登录后查看共享进度';
    }
    const progress = doc.getElementById('progress');
    if (progress) progress.textContent = loaded ? '已完成 ' + count + ' / 9' : '登录后查看进度';
  }
  async function load(options = {}) {
    if (!session || !member) return;
    if (loading) {
      const previous = loadPromise;
      await previous;
      // A conflict needs a fresh request after any earlier (possibly stale) load.
      if (options.afterMutation && session && member) return load(options);
      return false;
    }
    if (mutationCount && !options.afterMutation) return;
    loading = true; setAuthUI();
    const currentGeneration = generation, startedMutationSerial = mutationSerial;
    loadPromise = (async () => {
      try {
        const data = await api('load');
        if (currentGeneration !== generation || startedMutationSerial !== mutationSerial) return;
        if (!Array.isArray(data.checks) || !Array.isArray(data.records)) throw Error('共享记录格式异常，请稍后重试');
        snapshot = {checks: data.checks, records: data.records};
        loaded = true; lastSync = data.serverTime || new Date().toISOString();
        if (data.member) member = normalizeMember(data.member);
        renderChecks(); renderRecords();
        if (!mutationCount) status('已同步 · ' + time(lastSync), 'success');
        return true;
      } catch (error) {
        if (currentGeneration !== generation) return;
        if (!expire(error)) status((lastSync ? '暂未刷新，当前显示上次同步记录。' : '') + error.message, 'error');
      } finally {
        loading = false; loadPromise = null; setAuthUI();
      }
    })();
    return loadPromise;
  }
  async function login(event) {
    event.preventDefault();
    const code = ui.code.value.trim();
    if (!/^[0-9]{4}$/.test(code)) { ui.loginMessage.textContent = '请输入已授权工号后4位，开头的0需要保留'; return; }
    ui.loginButton.disabled = true; ui.loginMessage.textContent = '正在登录…';
    try {
      const result = await request('wb_code_login', {p_code: code});
      if (!result.token || !result.member) throw Error('登录信息不完整，请重试');
      session = {token: result.token, expires_at: result.expires_at}; member = normalizeMember(result.member);
      generation++; remember(); ui.code.value = ''; ui.loginMessage.textContent = '';
      setAuthUI(); status('正在读取共享记录…'); await load({afterMutation: true});
    } catch (error) { ui.loginMessage.textContent = error.message; }
    finally { ui.loginButton.disabled = false; }
  }
  async function logout() {
    if (mutationCount) { status('正在保存，请保存结束后退出', 'error'); return; }
    if (hasDraft() && !root.confirm('本页还有未提交的内容。确认退出交接记录？')) return;
    const token = session && session.token;
    session = null; member = null; generation++; remember(); clearPrivateView();
    ui.body.value = ''; ui.title.value = ''; createRequestId = null;
    status('已退出，登录后可查看和填写共享记录');
    if (token) {
      try { await request('wb_code_api', {p_token: token, p_action: 'logout', p_args: {}}); }
      catch (_) { /* Local session is cleared even when the network is unavailable. */ }
    }
  }
  async function saveCheck(input) {
    const id = input.id, completed = input.checked, record = findCheck(id);
    if (!loaded || !member) { renderChecks(); return; }
    savingChecks.add(id); mutationCount++; mutationSerial++; input.disabled = true;
    const meta = doc.getElementById('handoverCheckMeta' + input.dataset.check);
    meta.textContent = '正在保存…'; status('正在保存通关进度…');
    try {
      const data = await api('save-check', {id, completed, expectedVersion: record.version});
      if (!data.check || data.check.id !== id) throw Error('保存结果未确认，请刷新后核对');
      snapshot.checks = snapshot.checks.filter(x => x.id !== id).concat(data.check);
      lastSync = data.check.updatedAt; status('通关进度已保存 · ' + time(lastSync), 'success');
    } catch (error) {
      if (!expire(error)) status(error.code === '40001' ? '这项进度已被更新，正在读取最新记录…' : '未能确认保存结果，请刷新核对后重试。' + error.message, 'error');
      if (error.code === '40001') {
        const refreshed = await load({afterMutation: true});
        if (refreshed) status('已读取最新进度，请核对后再勾选。', 'error');
      }
    } finally {
      savingChecks.delete(id); mutationCount--; renderChecks(); setAuthUI();
    }
  }
  function sectionLabel(key) { return (sections.find(x => x[0] === key) || ['', key || '交接通关'])[1]; }
  function recordMeta(record) {
    return record.createdBy + ' · ' + time(record.createdAt) + (record.updatedAt && record.updatedAt !== record.createdAt ? ' ｜ 最近更新：' + record.updatedBy + ' · ' + time(record.updatedAt) : '');
  }
  function renderRecords() {
    const records = snapshot.records || [], open = records.filter(x => x.kind === 'question' && x.status !== 'resolved').length;
    ui.recordsSummary.textContent = '问题与补充说明 · ' + records.length + ' 条' + (open ? '，待处理 ' + open + ' 条' : '');
    if (currentEdit) {
      const latest = records.find(x => x.id === currentEdit.id);
      if (latest && latest.version !== currentEdit.record.version && !currentEdit.pending) showConflict(latest);
      return;
    }
    const expanded = new Set(Array.from(ui.list.querySelectorAll('[data-record-id][open]'), x => x.dataset.recordId));
    ui.list.replaceChildren();
    const filter = ui.filter.value;
    const shown = records.filter(x => filter === 'all' || (filter === 'open' && x.kind === 'question' && x.status !== 'resolved') || (filter === 'note' && x.kind === 'note'));
    if (!shown.length) { ui.list.append(node('p', {class: 'hr-empty'}, records.length ? '当前筛选下没有记录。' : '还没有记录。遇到问题或有补充说明时，可在这里新增。')); return; }
    for (const record of shown) { const card = renderRecord(record); card.open = expanded.has(record.id); ui.list.append(card); }
  }
  function renderRecord(record) {
    const card = node('details', {class: 'hr-record', 'data-record-id': record.id});
    const summary = node('summary', {class: 'hr-record-summary'});
    const badges = node('span', {class: 'hr-record-badges'});
    badges.append(node('span', {class: 'hr-pill'}, record.kind === 'question' ? '问题' : '补充说明'));
    if (record.kind === 'question') badges.append(node('span', {class: 'hr-pill ' + (record.status === 'resolved' ? 'hr-resolved' : 'hr-open')}, record.status === 'resolved' ? '已解决' : '待处理'));
    summary.append(badges, node('strong', {}, record.title), node('span', {class: 'hr-record-section'}, sectionLabel(record.section)));
    card.append(summary);
    const inside = node('div', {class: 'hr-record-body'});
    inside.append(node('p', {class: 'hr-meta'}, recordMeta(record)), node('p', {class: 'hr-text'}, record.body));
    if (record.resolution) {
      const reply = node('div', {class: 'hr-reply'});
      reply.append(node('b', {}, '处理结果／补充回复'), node('p', {class: 'hr-text'}, record.resolution)); inside.append(reply);
    }
    const edit = button(record.kind === 'question' ? '更新处理情况' : '补充回复', () => openEditor(record, inside, edit), 'hr-button hr-quiet');
    inside.append(edit); card.append(inside); return card;
  }
  function openEditor(record, inside, trigger) {
    if (currentEdit && currentEdit.id !== record.id) { status('请先保存或取消当前正在编辑的记录', 'error'); return; }
    if (!member || !loaded) return;
    const form = node('form', {class: 'hr-editor'}), resolution = node('textarea', {rows: 4, maxlength: 12000, id: 'hrResolution'});
    resolution.value = record.resolution || '';
    const label = node('label', {for: 'hrResolution'}, '处理结果／补充回复');
    form.append(label, resolution);
    const state = node('select', {id: 'hrRecordState'});
    state.append(node('option', {value: 'open'}, '待处理'), node('option', {value: 'resolved'}, '已解决'));
    state.value = record.status || 'open';
    if (record.kind === 'question') form.append(node('label', {for: 'hrRecordState'}, '处理状态'), state);
    const message = node('p', {class: 'hr-form-message', role: 'status'}), conflict = node('div', {class: 'hr-conflict', hidden: ''});
    const save = node('button', {type: 'submit', class: 'hr-button'}, '保存更新');
    const cancel = button('取消', () => {
      if (currentEdit && currentEdit.pending) return;
      currentEdit = null; renderRecords();
    }, 'hr-button hr-quiet');
    const actions = node('div', {class: 'hr-actions'}); actions.append(save, cancel);
    form.append(conflict, actions, message);
    currentEdit = {id: record.id, record, form, resolution, state, message, conflict, save, cancel, pending: false, latest: null};
    trigger.hidden = true; inside.append(form); resolution.focus();
    form.addEventListener('submit', saveRecordUpdate);
  }
  function showConflict(latest) {
    const editor = currentEdit;
    if (!editor || editor.id !== latest.id) return;
    editor.latest = latest;
    editor.conflict.hidden = false;
    editor.conflict.replaceChildren(node('b', {}, '这条记录已有更新，请先合并最新内容。'), node('p', {class: 'hr-meta'}, '最新更新：' + latest.updatedBy + ' · ' + time(latest.updatedAt)), node('p', {class: 'hr-text'}, latest.resolution || '最新记录还没有回复。'));
    const acknowledge = button('我已核对并合并，继续保存', () => {
      editor.record = editor.latest; editor.latest = null;
      editor.conflict.hidden = true; editor.save.disabled = false;
      editor.message.textContent = '可继续编辑回复，确认后点击“保存更新”。';
    }, 'hr-button hr-quiet');
    editor.conflict.append(acknowledge); editor.save.disabled = true;
    editor.message.textContent = '你的草稿仍在上方，尚未覆盖线上记录。';
  }
  async function saveRecordUpdate(event) {
    event.preventDefault();
    const editor = currentEdit;
    if (!editor || editor.pending || editor.latest) return;
    const resolution = editor.resolution.value.trim();
    if (!resolution && editor.state.value === 'resolved' && editor.record.kind === 'question') { editor.message.textContent = '请填写处理结果，再标记为已解决'; return; }
    const state = editor.record.kind === 'question' ? editor.state.value : editor.record.status;
    const args = {id: editor.id, expectedVersion: editor.record.version, status: state, resolution};
    editor.pending = true; mutationCount++; mutationSerial++; editor.save.disabled = true; editor.cancel.disabled = true; editor.resolution.disabled = true; editor.state.disabled = true; editor.message.textContent = '正在保存…';
    try {
      const data = await api('update-record', args);
      if (!data.record) throw Error('保存结果未确认，请刷新后核对');
      snapshot.records = snapshot.records.filter(x => x.id !== editor.id).concat(data.record).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      currentEdit = null; renderRecords();
      status('处理情况已保存 · ' + time(data.record.updatedAt), 'success');
    } catch (error) {
      editor.message.textContent = error.code === '40001' ? '记录已被更新，正在读取最新内容…' : '未能确认保存结果，请刷新核对后重试。' + error.message;
      // Retain the editor's draft on every failed write, including an expired session.
      if (error.code === '28000' || error.code === '401') {
        expire(error);
      } else if (error.code === '40001') {
        try {
          const data = await api('load');
          snapshot = {checks: data.checks, records: data.records};
          const latest = snapshot.records.find(x => x.id === editor.id);
          if (latest) showConflict(latest);
        } catch (loadError) { editor.message.textContent = '最新记录暂未读取，当前草稿已保留。' + loadError.message; }
      }
    } finally {
      mutationCount--; editor.pending = false; editor.cancel.disabled = false; editor.resolution.disabled = false; editor.state.disabled = false;
      if (!editor.latest) editor.save.disabled = false;
    }
  }
  async function createRecord(event) {
    event.preventDefault();
    if (createPending || !member || !loaded) return;
    const body = ui.body.value.trim(), title = ui.title.value.trim();
    if (!body || !title) { ui.createMessage.textContent = '请填写简短标题和具体内容'; return; }
    createPending = true; mutationCount++; mutationSerial++; ui.createButton.disabled = true;
    [ui.kind, ui.section, ui.title, ui.body].forEach(x => { x.disabled = true; });
    ui.createMessage.textContent = '正在保存…';
    try {
      if (!createRequestId) createRequestId = uuid();
      const data = await api('create-record', {requestId: createRequestId, kind: ui.kind.value, section: ui.section.value, title, body});
      if (!data.record) throw Error('保存结果未确认，请重试或刷新后核对');
      snapshot.records = snapshot.records.filter(x => x.id !== data.record.id).concat(data.record).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      ui.body.value = ''; ui.title.value = ''; createRequestId = null;
      ui.createMessage.textContent = '已保存，其他已授权同事打开链接后可看到这条记录。';
      ui.recordsWrap.open = true; ui.filter.value = 'all'; renderRecords();
      status('新记录已保存 · ' + time(data.record.createdAt), 'success');
    } catch (error) {
      ui.createMessage.textContent = '未能确认保存结果，请刷新核对后重试。' + error.message;
      if (error.code === '28000' || error.code === '401') {
        expire(error);
      }
    } finally { createPending = false; mutationCount--; [ui.kind, ui.section, ui.title, ui.body].forEach(x => { x.disabled = false; }); setAuthUI(); }
  }
  function hasDraft() {
    return Boolean(ui.body.value.trim() || ui.title.value.trim() || (currentEdit && (currentEdit.resolution.value !== (currentEdit.record.resolution || '') || currentEdit.state.value !== currentEdit.record.status)));
  }
  function openRecords() {
    if (typeof root.tab === 'function') root.tab('check');
    else {
      doc.querySelectorAll('.pane').forEach(x => x.classList.toggle('active', x.id === 'check'));
      doc.querySelectorAll('#topNav [data-tab]').forEach(x => { const active = x.dataset.tab === 'check'; x.classList.toggle('active', active); x.setAttribute('aria-selected', String(active)); });
    }
    if (member) load();
    root.setTimeout(() => { ui.panel.scrollIntoView({behavior: 'smooth', block: 'start'}); if (!member) ui.code.focus({preventScroll: true}); }, 50);
  }
  function buildUI() {
    const checkPane = doc.getElementById('check'), topNav = doc.getElementById('topNav');
    if (!checkPane || !topNav) return false;
    const entry = node('aside', {class: 'hr-entry', 'aria-label': '在线交接记录'}), words = node('div');
    words.append(node('strong', {}, '在线交接记录'));
    ui.entryStatus = node('span', {class: 'hr-entry-status'}, '登录后共享通关进度、问题和补充说明'); words.append(ui.entryStatus);
    ui.entryButton = button('登录并记录交接', openRecords); entry.append(words, ui.entryButton); topNav.insertAdjacentElement('afterend', entry);

    ui.panel = node('section', {id: 'handoverSharedPanel', class: 'panel hr-account-panel', 'aria-labelledby': 'hrPanelTitle'});
    const heading = node('div', {class: 'sec-head'}), headingWords = node('div');
    headingWords.append(node('h2', {id: 'hrPanelTitle'}, '共享交接记录'), node('p', {class: 'small'}, '通关进度、问题和补充说明共用一份记录，保存后可在其他设备继续查看。'));
    ui.refresh = button('刷新记录', () => load()); ui.refresh.disabled = true; heading.append(headingWords, ui.refresh); ui.panel.append(heading);
    ui.status = node('p', {class: 'hr-status', role: 'status', 'aria-live': 'polite'}, '登录后查看共享记录'); ui.panel.append(ui.status);
    ui.loginForm = node('form', {class: 'hr-login', 'aria-label': '登录共享交接记录'});
    ui.code = node('input', {id: 'hrCode', type: 'password', inputmode: 'numeric', maxlength: 4, pattern: '[0-9]{4}', autocomplete: 'off', placeholder: '已授权工号后4位', required: ''});
    ui.loginButton = node('button', {type: 'submit', class: 'hr-button'}, '登录');
    const loginRow = node('div', {class: 'hr-login-row'}); loginRow.append(ui.code, ui.loginButton);
    ui.loginMessage = node('p', {class: 'hr-form-message', role: 'status'});
    ui.loginForm.append(node('label', {for: 'hrCode'}, '使用面见工作台已授权工号'), loginRow, node('p', {class: 'hr-meta'}, '工号仅用于确认记录身份；正文与QA可直接阅读。'), ui.loginMessage);
    ui.loginForm.addEventListener('submit', login); ui.panel.append(ui.loginForm);
    ui.account = node('div', {class: 'hr-account', hidden: ''}); ui.accountName = node('b'); ui.account.append(ui.accountName, button('退出', logout, 'hr-button hr-quiet')); ui.panel.append(ui.account);
    const intro = checkPane.querySelector('.lede'); intro.insertAdjacentElement('afterend', ui.panel);

    const recordsPanel = node('section', {class: 'panel hr-records-panel', id: 'handoverRecords'});
    const title = node('h2', {}, '问题与补充说明'); recordsPanel.append(title);
    ui.newDetails = node('details', {class: 'hr-new-record', hidden: ''}); ui.newDetails.append(node('summary', {}, '＋ 新增问题或补充说明'));
    const form = node('form', {class: 'hr-create-form'}), firstRow = node('div', {class: 'hr-form-row'});
    ui.kind = node('select', {id: 'hrKind'}); ui.kind.append(node('option', {value: 'question'}, '问题'), node('option', {value: 'note'}, '补充说明'));
    ui.section = node('select', {id: 'hrSection'}); sections.forEach(x => ui.section.append(node('option', {value: x[0]}, x[1])));
    for (const [label, control] of [['记录类型', ui.kind], ['对应模块', ui.section]]) { const field = node('div'); field.append(node('label', {for: control.id}, label), control); firstRow.append(field); }
    ui.title = node('input', {id: 'hrRecordTitle', type: 'text', maxlength: 160, required: '', placeholder: '用一句话说明这条记录'});
    ui.body = node('textarea', {id: 'hrRecordBody', rows: 5, maxlength: 12000, required: '', placeholder: '写清遇到的问题、已尝试的步骤，或需要补充的说明。'});
    ui.createButton = node('button', {type: 'submit', class: 'hr-button'}, '保存记录'); ui.createMessage = node('p', {class: 'hr-form-message', role: 'status'});
    form.append(firstRow, node('label', {for: ui.title.id}, '简短标题'), ui.title, node('label', {for: ui.body.id}, '具体内容'), ui.body, ui.createButton, ui.createMessage);
    form.addEventListener('submit', createRecord);
    // A changed draft is a different create operation. Identical retries retain requestId.
    [ui.kind, ui.section, ui.title, ui.body].forEach(x => x.addEventListener('input', () => { if (!createPending) createRequestId = null; }));
    ui.newDetails.append(form); recordsPanel.append(ui.newDetails);
    ui.recordsWrap = node('details', {class: 'hr-records-wrap', open: '', hidden: ''}); ui.recordsSummary = node('summary', {}, '问题与补充说明');
    ui.filter = node('select', {id: 'hrFilter', 'aria-label': '筛选交接记录'}); [['all', '全部记录'], ['open', '待处理问题'], ['note', '补充说明']].forEach(x => ui.filter.append(node('option', {value: x[0]}, x[1])));
    ui.filter.addEventListener('change', () => { if (currentEdit) { status('请先保存或取消当前编辑，再切换筛选', 'error'); return; } renderRecords(); });
    ui.list = node('div', {class: 'hr-record-list'}); ui.recordsWrap.append(ui.recordsSummary, ui.filter, ui.list); recordsPanel.append(ui.recordsWrap);
    const ending = checkPane.querySelector('.panel.soft'); if (ending) ending.insertAdjacentElement('beforebegin', recordsPanel); else checkPane.append(recordsPanel);
    for (let i = 0; i < 9; i++) {
      const input = doc.getElementById('check' + i); if (!input) continue;
      input.disabled = true;
      const label = input.closest('label'), span = label && label.querySelector('span');
      if (span) span.append(node('small', {id: 'handoverCheckMeta' + i, class: 'hr-check-meta'}, '登录后查看共享进度'));
      input.addEventListener('change', () => saveCheck(input));
    }
    doc.querySelectorAll('#topNav [data-tab="check"]').forEach(x => x.addEventListener('click', () => { if (member) load(); }));
    return true;
  }
  async function initialize() {
    if (!buildUI()) return;
    root.HandoverShared = {openRecords, refresh: () => load()};
    renderChecks(); setAuthUI();
    if (!configured) { status('共享记录暂未连接，请稍后刷新', 'error'); ui.loginButton.disabled = true; return; }
    readSession();
    if (session) {
      status('正在验证登录并读取记录…');
      try {
        member = normalizeMember(await request('wb_code_api', {p_token: session.token, p_action: 'member', p_args: {}}));
        setAuthUI(); await load();
      } catch (error) { if (!expire(error)) status('登录状态暂未确认，请重试登录。' + error.message, 'error'); }
    }
    function visibleRefresh() {
      if (!doc.hidden && doc.getElementById('check').classList.contains('active') && member && !mutationCount) load();
    }
    root.setInterval(visibleRefresh, 30000);
    doc.addEventListener('visibilitychange', visibleRefresh); root.addEventListener('focus', visibleRefresh);
    root.addEventListener('beforeunload', e => { if (hasDraft() || mutationCount) { e.preventDefault(); e.returnValue = ''; } });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', initialize); else initialize();
})(window);
