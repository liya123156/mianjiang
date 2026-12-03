/* Shanghai owner meetings · December 2026 project plan */
(() => {
  'use strict';

  const title = '12月梦想冲刺月 · 上海在售业主面见';
  const navigation = [
    ['dec-goals', '项目总目标'],
    ['dec-strategies', '四项策略与分工'],
    ['dec-weeks', '每周安排'],
    ['dec-gifts', '伴手礼与物料'],
  ];

  const goalContext = '12月是梦想冲刺月，也是全年的收官之战。在这一年持续维护在售业主的基础上，我们优先约见离成交最近的门店TOP业主，再重点覆盖户型TOP业主，把专业服务和用心关怀带给正在作出售决定的人。';
  const serviceSteps = [
    ['① 通过专业讲解，帮业主判断接下来怎么卖', '带着《向上向前》城市报告上门，结合业主所在小区近期的成交、同户型在售价和这套房的真实带看反馈，讲清市场变化对他的影响。中旬电子版上线后，通过朋友圈和微信邀约不便到场的业主视频面见，结合他的出售、持有或置换打算，一起分析房产安排。'],
    ['② 通过感性维护，把一年的感谢带到业主面前', '借冬季和圣诞节点准备一份与业主有关的伴手礼，在卡片上写下一件这一年想感谢他的事。拜访时也留出时间，听他说说最近的安排、顾虑，以及希望我们接下来怎样配合。'],
  ];
  const goalOutcome = '通过这两件事，在全年维护的基础上进一步加深业主对我们的信任，进而了解他真实的出售时间、可谈价格和看房条件。面见后由维护人更新报盘，与业主约定下一次带看、反馈或议价安排，帮助团队选准且不贵的房源，最终支撑12月成交。';
  const quantityGoal = '12月，上海全司有效面见覆盖300套在售房源，全盘覆盖率至少20%。其中，门店TOP覆盖率至少50%，户型TOP覆盖率至少40%。这三项覆盖率共同检验全盘服务了多少业主，以及最接近成交的两类房源是否得到了优先维护。';
  const counting = '有效面见以系统录入为准。线下面见或线上视频面见均须达到30分钟，仅转发城市报告计为触达。同一房源当月按房屋ID去重，多次面见另计次数。两类TOP均计入300套，房源重叠时全盘只计1套。';
  const basisIntro = '11月30日新增面见0套，11月29日的累计数据即为收官数据。12月以这个结果为起点，结合房源离成交的距离和各店实际可约的业主来定目标。';
  const targetColumns = ['面见对象', '11月收官', '12月目标', '制定依据'];
  const targets = [
    ['全盘在售', '255／1,294套，19.71%', '300套，目标面见率23.27%（全盘至少20%）', '20%延续9—12月的全盘覆盖要求。300套比11月多覆盖45套，增长17.65%。11月22日至29日已新增覆盖68套，与12月完成300套平均每7天约需覆盖68套的节奏接近。'],
    ['门店TOP', '64／137套，46.72%', '覆盖率≥50%，至少69套', '门店TOP离成交最近，全年也在持续维护，收官月优先把时间留给这些业主。目标比11月提高3.28个百分点。12月2日在售137套，覆盖一半至少要见69套，比11月多5套。'],
    ['户型TOP', '61／187套，32.62%', '覆盖率≥40%，至少75套', '11月距离40%还差7.38个百分点。12月重点约见已有客户关注、价格或带看条件还需当面确认的户型TOP。12月2日在售187套，覆盖四成至少要见75套，比11月多14套。'],
  ];
  const comparison = '12月2日底表确认全盘在售1,289套，300套对应的正式目标面见率为23.27%。月初初稿中的21.18%为盘量确认前的估算。';
  const storeAgreement = '三项覆盖率均按上海全司整体达成。11月已高于全司水平的门店，结合本月机会制定更高目标。差距较大的门店，由店总和BP逐套确认本月能增加覆盖哪些业主，再定一个有增长、能落实的目标。项目组汇总各店目标套数，除以全司对应在售套数，核对能否承接300套和三项覆盖率。';
  const weeklyColumns = ['日期', '责任人', '具体动作', '本周交付'];
  const weeks = [
    {
      period: '12月1日—6日', through: 6, focus: '定目标、排首批名单、交付物料',
      tasks: [
        ['12月1日（周二）', '大区BP、大区总、店总、经理', '在大区店总会上共识本周新增覆盖套数，先看已有带看、出价或议价机会的门店TOP。会后店总和经理拆到店组、维护人和房源。', '首周名单、责任人、预计面见日期。'],
        ['12月2日前', '项目组、店总、大区BP', '依据11月表现及12月在售盘量制定月目标，逐店与店总共识；回到全司汇总套数和覆盖率。', '各店确认全盘及两类TOP目标，全司汇总能承接月目标。'],
        ['12月4日前', '项目组、组委会、BP', '输出礼品采购清单、销售中心通知、BP对接店总和店经理的话术，以及伴手礼选项海报。核清备选品预算、采购渠道和交期。', '清单、通知、沟通话术和选项海报可供店总及店经理使用。'],
        ['全周', '项目负责人、大区BP、店面BP', '启动每日分层数据公示与一对一跟进；收集首批城市报告讲解和业主面见反馈，并对接可承接互动培训的全市场次。', '落后对象、具体卡点、下一步安排；首批真实反馈线索。'],
      ],
    },
    {
      period: '12月7日—13日', through: 13, focus: '选款、启动采购、开展线下拜访',
      tasks: [
        ['12月8日（周二）', '大区BP、大区总、店总、经理', '共识第二周目标，分解到店组、具体房源和维护人，优先约见重点业主。', '本周新增覆盖目标、已约名单和需协助的房源。'],
        ['12月8日起持续至15日', '组委会、大区及店面BP、店总、店经理', '向销售中心店总和店经理持续推送礼品选项、实拍及标杆经验。逐店确认选哪款、要多少份、谁采购、什么时候到。已有物料的店结合纸质报告和伴手礼先行拜访。', '各店选款、采购负责人、下单状态、预计到货日；待支持门店有后续安排。'],
      ],
    },
    {
      period: '12月14日—20日', through: 20, focus: '确认礼品到店、接入电子报告',
      tasks: [
        ['12月15日（周二）', '大区BP、大区总、店总、经理', '共识第三周目标，完成8日—15日的持续营销推送和逐店选款确认。', '各店明确本周重点房源及首批送礼对象。'],
        ['12月18日前', '店总、店经理、店面BP', '确认单店已启动采购，逐店核实实际到货。遇到少货、延迟或未下单的店组，明确承接人和补齐时间。', '逐店确认实际到货情况和拜访安排。'],
        ['12月中旬，随电子版正式上线', '组委会、销售管理者、维护人', '配发电子报告、朋友圈素材和微信一对一邀约话术，约不便到场的业主进行视频讲解，围绕其房产安排双向交流。', '明确已约视频时间，达到30分钟的有效视频面见按系统口径录入。'],
      ],
    },
    {
      period: '12月21日—31日', through: 31, focus: '完成圣诞拜访，逐店核对收官结果',
      tasks: [
        ['12月22日（周二）', '大区BP、大区总、店总、经理', '共识第四周目标。店总看仍未面见、近期有带看或出价的门店TOP；经理逐套跟进户型TOP。', '本周优先名单、约见时间和需要管理者支持的事项。'],
        ['12月21日—27日', '维护人、店总、经理、BP', '结合已准备的伴手礼拜访。周末回看新覆盖多少套、哪些业主明确了价格或看房安排、哪些房源可以推进议价。', '系统面见记录、已更新的报盘、下一次带看或沟通安排。'],
        ['12月29日（周二）', '大区BP、大区总、店总、经理', '共识最后几天的目标。对照各店全盘、门店TOP、户型TOP差距，把可约房源落实到人和日期。', '月底补差名单、责任人和约见安排。'],
        ['12月31日收官', '项目组、各级BP、销售管理者', '用系统按房屋ID核对去重套数及对应覆盖率；复盘哪些房源已更新报盘、已约带看或议价、哪些业主需要1月继续服务。', '全司、大区、单店收官结果和待兑现的后续服务。'],
      ],
    },
  ];

  const strategyColumns = ['策略与职责', '节点与具体动作', '要看到的结果'];
  const strategies = [
    ['1. 目标制定与共识｜项目组、大区BP、大区总、店总、经理', '月初逐店定目标并与店总共识。每周二大区店总会由大区BP和大区总、店总看月度差距、上周达成及真实机会，共识新一周目标；店总和经理随后再向店组、维护人分解。', '每店清楚为什么定这一目标、本周新增覆盖来自哪几套，首批业主由谁邀约。'],
    ['2. 物料与资源支持｜组委会、BP、销售中心', '专业服务配纸质城市报告、邀约与讲解内容，中旬电子版上线后补充朋友圈与视频邀约素材。感性维护先试样，再给各店选款、采购、到货支持；分享融创店亲手采橘子拜访业主的经验。', '伙伴取到与业主有关的专业资料和合适的冬季心意，店总、经理清楚谁采购、什么时候到。'],
    ['3. 目标过程管理｜项目负责人、大区BP、店面BP', '项目负责人每日公示全司、大区、门店及店组的目标进展。大区BP跟进落后门店，店面BP对落后的店组或个人一对一提醒，问清是尚未约、业主不便、需要讲解支持，还是已见待录。', '每个卡点明确下一步、责任人和复查时间；销售管理者承接邀约、带教和房源后续经营。'],
    ['4. 正反馈激励与标杆运营｜店面BP、经理、项目组', '每周收集城市报告讲解及业主面见后的业主原话或微信截图，做成案例物料，在店总群及店面群分享激励。按实际全市培训排期，将「房源加工与业主面见」接入星播课、经理训等场合，围绕真实房源互动演练。', '分享说清伙伴怎么做、业主怎么回应、后续有什么进展。培训练习为什么约这套、带报告哪一页去讲、见完如何更新报盘并推进带看或议价。'],
  ];

  const giftBudget = '预算为单份材料、包装、卡片和分摊运费的参考；统一按单份不超过30元控制。工时按模板和材料已备好估算，采购前核到手价、运费和交期。';
  const giftColumns = ['推荐款', '适合送给谁、怎么做', '单份预算', '预计用时'];
  const gifts = [
    ['上海街景圣诞球', '适合熟悉的重点业主。透明球壳里叠两层街景纸样，黄浦做石库门与暖黄窗灯，滨江做江岸线和一盏路灯，系丝绒带并手写年份。每店准备一张熟悉街景的模板。', '10—18元', '10—15分钟'],
    ['风琴纸圣诞树贺卡', '适合各店批量准备。墨绿蜂窝纸树芯粘进米白卡中缝，展开立成桌面圣诞树。右侧留白写一句专属感谢，合上可夹进城市报告。', '6—12元', '5—8分钟'],
    ['冬日植物压花书签', '适合借城市报告约见的业主。用一小片叶材和两朵白色压花做书签，夹在业主上次问到的那一页，再写一句页签提示。', '4—8元', '5—8分钟'],
    ['石库门拼豆冰箱贴', '适合年轻、亲子或养宠家庭。用砖红、米白、墨绿拼出石库门或冬日小屋，伙伴熨好后粘软磁片；熟悉的家庭还可以加一只与家里同色的小猫。', '6—12元', '15—25分钟'],
  ];
  const otherGifts = [
    ['双果平安礼', '适合初次登门或家庭分享，两枚当季脆苹果配手写感谢卡。', '18—25元'],
    ['手扎迷你松枝花环', '适合喜欢花草、布置家的业主，由伙伴手扎并配署名卡。', '22—30元'],
    ['冬日金属书签', '适合喜欢阅读的业主，夹在城市报告里对方关心的一页。', '15—25元'],
    ['亲子木质圣诞树拼插礼', '适合已知家有适龄孩子的业主，把树顶的星星留给孩子亲手装上。', '18—25元'],
  ];
  const sources = [
    ['宜家2026冬季系列｜可折叠纸艺参考', 'https://www.ikea.com/global/en/newsroom/retail/winter-celebrations-2026-260908/'],
    ['透明可开合球壳｜10厘米规格参考价1.53元／个，5个起购', 'https://www.yiwugo.com/product/detail/929905816.html'],
    ['压花书签材料｜黏性底片参考价3.36元／20张，流苏3.84元／24条', 'https://yiwugo.com/product/detail/951262096.html?loc=46&q=%E4%B9%A6%E7%AD%BE'],
  ];

  function scopeNote(view) {
    if (view && view.scope === 'store') {
      return view.name + '：店总与项目组共识本店月目标，经理每周拆到店组、维护人和具体房源。';
    }
    if (view && view.scope === 'region') {
      return view.name + '：大区BP和大区总、店总每周二共识周目标，逐店核对差距和支持需求。';
    }
    return '全司统筹，各店依据11月实际和本月房源机会分层定标。';
  }

  const allocationTitle = '12月目标拆解';
  const allocationFields = ['stock', 'target', 'storeTopStock', 'storeTopTarget', 'unitTopStock', 'unitTopTarget'];
  const allocationColumns = ['全盘在售（套）', '目标套数', '目标面见率', '门店TOP目标／在售 · 面见率', '户型TOP目标／在售 · 面见率'];

  function totalOf(rows) {
    return Object.fromEntries(allocationFields.map(field => [
      field, rows.every(row => Number.isFinite(row[field]))
        ? rows.reduce((sum, row) => sum + row[field], 0) : null
    ]));
  }

  function targetRate(target, stock) {
    return Number.isFinite(target) && stock > 0 ? (target * 100 / stock).toFixed(2) + '%' : '—';
  }

  function allocationCells(row) {
    const count = value => Number.isFinite(value) ? String(value) : '—';
    const top = (target, stock) => count(target) + '／' + count(stock) + ' · ' + targetRate(target, stock);
    return [count(row.stock), count(row.target), targetRate(row.target, row.stock),
      top(row.storeTopTarget, row.storeTopStock), top(row.unitTopTarget, row.unitTopStock)];
  }

  function allocation(view) {
    const source = window.WBOperations?.decemberTargetRows?.() || [];
    const store = view?.scope === 'store' ? view.store || view.name : '';
    const region = view?.scope === 'region' ? view.region || view.name : '';
    const rows = source.filter(row => (!region || region === row.region) && (!store || store === row.store));
    if (!rows.length) return { note: source.length ? '当前范围没有纳入12月拆解的在售业主门店。' : '正在读取12月门店月度目标。', tables: [] };

    const groups = new Map();
    for (const row of rows) {
      if (!groups.has(row.region)) groups.set(row.region, []);
      groups.get(row.region).push(row);
    }
    const metadata = window.WBDecemberTargets;
    const tables = [];
    let note = '本表与「日常推动」共用12月门店目标。';
    if (!store) {
      const totals = Array.from(groups, ([name, stores]) => [name, ...allocationCells(totalOf(stores))]);
      if (!region) {
        const assigned = totalOf(rows);
        const companyTarget = window.WBOperations?.decemberCompanyTarget?.() ?? metadata?.companyTarget;
        totals.unshift(['上海全司', ...allocationCells({ ...assigned, target: companyTarget ?? assigned.target })]);
        if (Number.isFinite(companyTarget) && Number.isFinite(assigned.target)) {
          note = '全司月目标' + companyTarget + '套，' + rows.length + '家门店已分配' + assigned.target +
            '套，对应全盘覆盖率' + targetRate(assigned.target, assigned.stock) + '。';
          const remaining = companyTarget - assigned.target;
          if (remaining > 0) note += '剩余' + remaining + '套待分配。';
          if (remaining < 0) note += '门店已分配目标比全司月目标多' + Math.abs(remaining) + '套。';
        }
      }
      tables.push({ title: region ? region + '合计' : '全司与大区目标', columns: ['范围', ...allocationColumns], rows: totals });
    }
    tables.push({
      title: store ? store + '目标' : (region || '全司') + '单店目标（' + rows.length + '家）',
      columns: ['大区', '门店', ...allocationColumns],
      rows: rows.map(row => [row.region, row.store, ...allocationCells(row)]),
      collapsed: !region && !store
    });
    const principles = [...(metadata?.principles || [])];
    if (source.length && metadata?.stores?.length) {
      const initial = totalOf(metadata.stores);
      principles.push('门店TOP按全司50%的底线至少要见' + Math.ceil(initial.storeTopStock * 0.50) +
        '套。按单店逐一拆解后，月初合计' + initial.storeTopTarget + '套，对应' + targetRate(initial.storeTopTarget, initial.storeTopStock) +
        '。户型TOP合计' + initial.unitTopTarget + '套，对应' + targetRate(initial.unitTopTarget, initial.unitTopStock) + '。');
    }
    return { note, tables, rows, principles, scopeName: store || region || '全司' };
  }

  function allocationDownload(rows, scopeName) {
    const headers = ['大区', '门店', '目标', '目标面见率', '在售套数', '门店TOP目标', '门店TOP在售', '门店TOP目标面见率', '户型TOP目标', '户型TOP在售', '户型TOP目标面见率'];
    const lines = [headers, ...rows.map(row => [row.region, row.store, row.target, targetRate(row.target, row.stock), row.stock,
      row.storeTopTarget, row.storeTopStock, targetRate(row.storeTopTarget, row.storeTopStock),
      row.unitTopTarget, row.unitTopStock, targetRate(row.unitTopTarget, row.unitTopStock)])];
    const csv = lines.map(cells => cells.map(value => '"' + String(value ?? '').replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const href = 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + csv);
    return '<a class="btn" download="' + esc('2026年12月_' + scopeName + '_门店面见目标.csv') +
      '" href="' + esc(href) + '">下载门店目标文件（CSV） · ' + esc(scopeName) + '</a>';
  }

  function allocationHtml(view) {
    const { note, tables, rows, scopeName, principles = [] } = allocation(view);
    return '<div id="dec-target-breakdown"><h3 class="plan-subtitle">' + allocationTitle + '</h3><p class="plan-note">' + esc(note) + '</p>' +
      (principles.length ? '<ul>' + principles.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul>' : '') +
      (rows?.length ? allocationDownload(rows, scopeName) : '') +
      tables.map(table => {
        const body = planTable(table.columns, table.rows);
        return table.collapsed
          ? '<details class="np-support"><summary>查看' + esc(table.title) + '</summary><div class="np-support-body">' + body + '</div></details>'
          : '<h4 class="block-title">' + esc(table.title) + '</h4>' + body;
      }).join('') + '</div>';
  }

  function allocationText(view) {
    const { note, tables, principles = [] } = allocation(view);
    return [allocationTitle, note, ...principles, ...tables.flatMap(table => [table.title, ...table.rows.map(row => rowText(table.columns, row))])];
  }

  function refreshTargets(view) {
    const current = document.getElementById('dec-target-breakdown');
    if (!current) return;
    const template = document.createElement('template');
    template.innerHTML = allocationHtml(view);
    const next = template.content.firstElementChild;
    const details = next.querySelector('details');
    if (details && current.querySelector('details')?.open) details.open = true;
    if (current.isEqualNode(next)) return;
    const focused = current.contains(document.activeElement) ? document.activeElement : null;
    const selector = focused?.matches('a[download]') ? 'a[download]' : focused?.matches('summary') ? 'summary' : '';
    current.replaceWith(next);
    if (selector) next.querySelector(selector)?.focus({ preventScroll: true });
  }

  function currentWeek() {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(new Date());
    const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    if (date.year !== '2026' || date.month !== '12') return -1;
    return weeks.findIndex(week => Number(date.day) <= week.through);
  }

  const weekLabels = ['第一周', '第二周', '第三周', '第四周'];

  function selectedWeek() {
    const value = new URLSearchParams(location.search).get('planWeek');
    return /^[1-4]$/.test(value) ? Number(value) - 1 : Math.max(0, currentWeek());
  }

  function weekTitle(index) {
    return weekLabels[index] + ' · ' + weeks[index].period;
  }

  function weekActions(index) {
    const week = weeks[index];
    return '<article id="dec-week-' + (index + 1) + '"><h3 class="block-title">' +
      esc(weekTitle(index) + '｜' + week.focus) + '</h3>' + planTable(weeklyColumns, week.tasks) + '</article>';
  }

  function selectWeek(value) {
    if (!/^[1-4]$/.test(value)) return;
    const panel = document.getElementById('dec-week-actions');
    if (!panel) return;
    const url = new URL(location.href);
    url.searchParams.set('planWeek', value);
    if (/^#dec-week-[1-5]$/.test(url.hash)) url.hash = 'dec-weeks';
    history.replaceState(null, '', url);
    panel.innerHTML = weekActions(Number(value) - 1);
  }

  function render(view) {
    const index = selectedWeek();
    const hero = '<header class="hero plan-hero"><div class="plan-title-line"><h1>' + esc(title) +
      '</h1></div><div class="meta-row"><span>' + esc(scopeNote(view)) + '</span></div></header>';
    const steps = serviceSteps.map(([label, detail]) =>
      '<div><h4>' + esc(label) + '</h4><p>' + esc(detail) + '</p></div>'
    ).join('');
    const goals = planSection('dec-goals', '01', navigation[0][1], '',
      '<div class="plan-prose"><h3 class="plan-subtitle">定性目标</h3><p>' + esc(goalContext) + '</p>' +
      steps + '<p class="plan-main-goal">' + esc(goalOutcome) + '</p></div>' +
      '<h3 class="plan-subtitle">定量目标</h3><div class="plan-prose"><p>' + esc(quantityGoal) +
      '</p></div><p class="plan-note">' + esc(counting) + '</p>' +
      '<h3 class="plan-subtitle">定量目标制定依据</h3><p>' + esc(basisIntro) + '</p>' +
      planTable(targetColumns, targets) + '<p class="plan-note">' + esc(comparison) + '</p>' +
      '<h4 class="block-title">各店如何承接全司目标</h4><p>' + esc(storeAgreement) + '</p>' + allocationHtml(view));
    const actions = planSection('dec-strategies', '02', navigation[1][1],
      '围绕专业讲解和感性维护，项目组提供目标和资源支持，大区与门店管理者逐套推进。', planTable(strategyColumns, strategies));
    const options = weeks.map((_, i) => '<option value="' + (i + 1) + '"' +
      (i === index ? ' selected' : '') + '>' + esc(weekTitle(i)) + '</option>').join('');
    const calendar = planSection('dec-weeks', '03', navigation[2][1],
      '每周二共识周目标，每日公示进展，每周分享业主正反馈。',
      '<div class="plan-role-buttons"><label for="dec-week-filter">选择周次</label>' +
      '<select class="btn" id="dec-week-filter" aria-controls="dec-week-actions">' + options + '</select></div>' +
      '<div id="dec-week-actions" aria-live="polite">' + weekActions(index) + '</div>');
    const sourceLinks = sources.map(([label, url]) =>
      '<li><a target="_blank" rel="noopener noreferrer" href="' + esc(url) + '">' + esc(label) + '</a></li>'
    ).join('');
    const materials = planSection(navigation[3][0], '04', navigation[3][1], esc(giftBudget),
      '<h3 class="block-title">本月DIY推荐</h3>' + planTable(giftColumns, gifts) +
      '<h3 class="block-title">其他冬季伴手礼选项</h3>' + planTable(['备选款', '适用场景', '单份预算'], otherGifts) +
      '<h3 class="block-title">样式与材料参考</h3><ul>' + sourceLinks + '</ul>');
    return hero + goals + actions + calendar + materials;
  }

  function rowText(columns, row) {
    return row.map((value, index) => columns[index] + '：' + value).join('｜');
  }

  function text(view) {
    const index = selectedWeek();
    const week = weeks[index];
    const parts = [title, scopeNote(view), '', navigation[0][1], '定性目标', goalContext,
      ...serviceSteps.flat(), goalOutcome, '', '定量目标', quantityGoal, counting, '',
      '定量目标制定依据', basisIntro, ...targets.map(row => rowText(targetColumns, row)), comparison,
      '各店如何承接全司目标', storeAgreement, '', ...allocationText(view), '', navigation[1][1], ...strategies.map(row => rowText(strategyColumns, row)),
      '', navigation[2][1], weekTitle(index) + '｜' + week.focus, ...week.tasks.map(row => rowText(weeklyColumns, row)),
      '', navigation[3][1], giftBudget, '本月DIY推荐', ...gifts.map(row => rowText(giftColumns, row)),
      '其他冬季伴手礼选项', ...otherGifts.map(row => row.join('｜')), '样式与材料参考', ...sources.map(row => row.join('｜'))];
    return parts.join('\n');
  }

  window.WBDecemberPlan = { navigation, render, text, selectWeek, refreshTargets };
})();
