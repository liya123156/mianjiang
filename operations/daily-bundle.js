/* Prepare local downloads. Only the dated poster is fetched from this site. */
(function (root) {
  'use strict';

  const label = value => {
    if (typeof value !== 'string' || !value.trim() || /[\\/:*?"<>|\x00-\x1f]/.test(value) || /^\.+$/.test(value)) {
      throw Error('公示范围名称无效，请核对门店与大区名称');
    }
    return value;
  };
  const folderNumber = n => String(n).padStart(2, '0') + '_';
  // The December 17 bulletin uses the December 16 business cutoff.
  const feedbackPoster = Object.freeze({
    asOf:'2026-12-16', path:'operations/media/city-report-feedback-20261217.png',
    title:'城市报告顾客正反馈', dateLabel:'12月17日'
  });
  async function fetchPoster(path) {
    const response = await root.fetch(path, {mode:'same-origin'});
    if (!response.ok) throw Error('顾客正反馈海报加载失败，请刷新后重试');
    return new Uint8Array(await response.arrayBuffer());
  }

  async function build({d, month, stores = [], views = [], config = null, readerRole, getModel,
                        assertCurrent, progress = () => {}, loadPoster = fetchPoster}) {
    const P = root.WBSendPackage, extra = root.WBDailyExtra, source = d?.imports?.[0];
    const asOf = source?.as_of, sourceVersion = source?.created_at;
    if (!asOf || asOf.slice(0, 7) !== month || !sourceVersion) throw Error('请先同步所选月份的最新底表');
    assertCurrent();
    const company = views.some(v => v.scope === 'company');
    if (!['project', 'region', 'store'].includes(readerRole) || company && readerRole !== 'project' ||
        readerRole === 'store' && views.length || views.some(v => !['company', 'region'].includes(v.scope))) {
      throw Error('公示范围超出当前账号权限');
    }
    const count = views.length + stores.length;
    if (!count) throw Error('当前范围没有可生成的公示资料');
    if (new Set(stores.map(s => label(s.store))).size !== stores.length ||
        new Set(views.map(v => v.scope === 'company' ? 'company' : label(v.region || v.name))).size !== views.length) {
      throw Error('公示范围有重复，请检查大区和门店清单');
    }

    const files = [], models = [], publications = [], storeRows = [];
    const flat = views.length === 1 && !stores.length;
    const preparedAt = new Date().toISOString();
    const manifest = {
      schemaVersion: flat ? 1 : 2, month, asOf, sourceVersion,
      preparedAt, status: 'prepared', operatorRole: readerRole, pilot: false
    };
    const write = (name, data) => {
      if (!data || data.size === 0) throw Error('生成文件为空，请重试「' + name + '」');
      files.push({name, data});
      return name;
    };
    async function render(view, folder, title) {
      assertCurrent();
      progress('正在生成 ' + (models.length + 1) + '/' + count + ' · ' + view.name);
      const model = getModel(view);
      if (model?.month !== month || model.asOf !== asOf || model.scope !== view.scope ||
          (view.scope === 'store' && model.name !== view.store) ||
          (view.scope === 'region' && (model.region || model.name) !== (view.region || view.name)) ||
          !model.message?.trim()) throw Error(view.name + '公示内容与当前范围或日期不一致，请刷新后重试');
      models.push(model);
      const message = write(folder + '话术.txt', model.message);
      const image = write(folder + title + '.png', await root.WBDailyPoster.image(model));
      assertCurrent();
      return {model, message, image};
    }

    let poster;
    if (asOf === feedbackPoster.asOf) {
      progress('正在读取城市报告顾客正反馈海报');
      poster = await loadPoster(feedbackPoster.path);
      assertCurrent();
      if (poster?.byteLength !== 1772334 || ![137,80,78,71,13,10,26,10].every((byte,i) => poster[i] === byte)) {
        throw Error('顾客正反馈海报不完整，请刷新后重新下载');
      }
    }
    const posterFiles = (folder, position) => poster ?
      [write(folder + folderNumber(position) + feedbackPoster.title + '.png', poster)] : [];

    let regionIndex = 0;
    for (const view of views) {
      const isCompany = view.scope === 'company', region = isCompany ? '' : view.region || view.name;
      const levels = isCompany ? ['company', 'region', 'store'] : ['region', 'store', 'group'];
      const folder = flat ? '' : isCompany ? '01_全司/' : '02_大区/' + folderNumber(++regionIndex) + label(region) + '/';
      const groupName = (isCompany ? config?.company : config?.regions?.find(r => r.region === region))?.groupName || '';
      const {message, image} = await render(view, folder, '01_面见进展');
      publications.push({scope:view.scope, name:label(view.name), region, levels, groupName,
        message, images:[image, ...posterFiles(folder, 2)], month, asOf, sourceVersion});
    }

    // One store at a time to limit peak canvas memory. Abort the whole export on a missing file.
    for (const [i, store] of stores.entries()) {
      const view = {scope:'store', name:store.store, store:store.store, region:store.region};
      const folder = (views.length ? '03_门店/' : '') + folderNumber(i + 1) + store.store + '/';
      const {model, message, image} = await render(view, folder, '01_面见进展及机会房源');
      const table = root.WBMetHouseFeedback.build({businessData:d, month, scope:view});
      if (table.summary.total !== model.m.met || table.rows.length !== model.m.met ||
          table.rows.some(row => row.store !== store.store)) {
        throw Error(store.store + '已见明细与月度进度不一致，请核对底表后重试');
      }
      const quality = write(folder + '02_本月已见房源.png', await extra.met(table, false, d.meetings, model.m.times));
      assertCurrent();
      const qualityImages = [quality, ...posterFiles(folder, 3)];
      const withFeedback = write(folder + '仅供店内备选/02_本月已见房源_含反馈.png', await extra.met(table, true, d.meetings, model.m.times));
      assertCurrent();
      const groupName = config?.stores?.find(s => s.store === store.store)?.groupName || '';
      storeRows.push({
        ...store, groupName, deliveryKey:[month, asOf, sourceVersion, store.store].join('|'),
        message, images:[image, ...qualityImages], modules:{progress:[image], details:[], quality:qualityImages},
        moduleLabels:{...P.moduleLabels, progress:'面见进展＋机会房源明细', details:'已合并至进展图', quality:'本月已见房源' + (poster ? '＋' + feedbackPoster.title : '')},
        progressIncludesUnmetTop:true, unmetTopPages:model.m.top > 0 ? 1 : 0,
        benchmarkStatus:'标杆榜由项目负责人按需分享', alternatives:{withFeedback},
        metrics:{met:model.m.met, meetingCount:model.m.times, gift:model.m.gift,
          feedback:model.feedback, unmetTopCount:model.m.top}
      });
    }
    if (storeRows.length + publications.length !== count) throw Error('资料范围不完整，已停止打包');
    if (flat) Object.assign(manifest, publications[0], {recordType:'publication-package'});
    else {
      manifest.stores = storeRows;
      if (views.length) Object.assign(manifest, {recordType:'all-scope-publication-package', publications, scopeCount:count});
    }
    manifest.recipientsComplete = [...storeRows, ...publications].every(r => !!r.groupName);
    if (company && readerRole === 'project') {
      assertCurrent();
      progress('正在核对全司标杆榜');
      const board = root.WBCompanyBenchmark.build({businessData:d, month});
      const text = extra.honorText(board, models);
      if (text) {
        const folder = '可选_全司标杆榜/';
        manifest.optionalBenchmark = {
          message:write(folder + '话术.txt', text),
          images:[write(folder + '全司面见标杆榜.png', await extra.honors(board, models))]
        };
        assertCurrent();
      }
      if (!flat && stores.length === root.WBModel?.storeCatalog?.filter(s => s.ownerApplicable !== false).length) {
        write('全部群名配置.csv', P.allGroupTemplate(config?.version === 2 ? config : P.projectConfigDefaults(config)));
      }
    }
    if (storeRows.length) write('门店群配置.csv', P.groupTemplate(storeRows));
    write('manifest.json', JSON.stringify(manifest, null, 2));
    write('使用说明.txt', [
      '仅生成本地资料包，不会自动发送。请核对范围、日期和群名后按需分享。',
      '数据截至' + asOf + '，共' + count + '个范围。数据版本 ' + sourceVersion + '。生成时间 ' + preparedAt + '。',
      views.length && (poster ? '全司及大区先发话术，再发进展图和城市报告顾客正反馈海报。' : '全司及大区各使用一段话术和一张进展图。') + '请勿将门店房源明细发到全司或大区群。',
      storeRows.length && '各店仅限本店内部使用。先发话术，再发进展及机会房源图和本月已见房源图。每套一行，复见列出各次时间。' + (poster ? '第三张为城市报告顾客正反馈海报。' : ''),
      storeRows.length && '第二张图默认不含反馈。如需内部复盘，可用「仅供店内备选」中的含反馈版替换第二张，注意保护业主信息。请勿整包转发。',
      manifest.optionalBenchmark && '全司标杆榜为可选素材，仅保留一份。有新亮点时按需分享，无需每天重复发送。',
      '清单 images 仅列常规配图。空白群名请另行确认。'
    ].filter(Boolean).join('\r\n'));
    assertCurrent();
    progress('正在打包 ' + count + ' 个范围的公示资料');
    const blob = await P.zip(files);
    assertCurrent();
    const scopeName = flat ? publications[0].name : views.length ?
      [company && '全司',regionIndex && regionIndex + '大区',stores.length && stores.length + '门店',count + '范围'].filter(Boolean).join('_') :
      stores.length === 1 ? stores[0].store : stores.length + '店';
    return {blob, manifest, filename:[month, asOf, scopeName + '公示资料包.zip'].join('_')};
  }
  root.WBDailyBundle = Object.freeze({build, feedbackPoster});
})(globalThis);
