/* Shanghai owner meetings · December 2026 project plan */
(() => {
  'use strict';

  const title = '12月梦想冲刺月 · 上海在售业主面见';
  const headline = '全盘面见300套、覆盖率≥20%；门店TOP覆盖率≥50%，户型TOP覆盖率≥40%。';
  const navigation = [
    ['dec-weeks', '本周与五周安排'],
    ['dec-goals', '目标与制定依据'],
    ['dec-strategies', '四项策略与分工'],
    ['dec-gifts', '伴手礼与物料'],
  ];

  const serviceSteps = [
    ['① 通过专业讲解', '用《向上向前》城市报告结合业主所在小区的近期成交、同户型在售价和真实带看反馈，讲清市场变化对这套房的影响。中旬电子版预计上线后，通过朋友圈和微信邀约不便到场的业主视频交流，回应出售、持有或置换的考虑。'],
    ['② 通过感性维护', '月初两周开始筹备冬季、圣诞伴手礼。结合这一年与业主的相处，写下一件真正想感谢对方的事，在合适的拜访中当面送出。'],
    ['在全年维护的基础上', '优先走近离成交最近的门店TOP业主，再重点覆盖户型TOP业主，让业主在作出售决定时愿意说出真实想法、听取专业建议。'],
    ['进而', '了解年底前的出售意愿、可谈价格、带看和议价条件，依据面见取得的真实信息更新报盘。'],
    ['最终', '帮助团队选准且不贵的房源，为合适的客户安排带看、推动议价，支撑12月成交。'],
  ];
  const targetColumns = ['面见对象', '11月收官', '12月全司目标', '为什么这样定'];
  const targets = [
    ['全盘在售', '255／1,294套，19.71%', '300套，覆盖率≥20%', '20%沿用9—12月既定要求。按11月底盘量，达到20%只需259套，较11月多4套。定300套则多覆盖45套，增长17.65%。11月22日至29日累计覆盖由187套增至255套，净增68套，与12月完成300套所需的每7天约68套接近。'],
    ['门店TOP', '64／137套，46.72%', '覆盖率≥50%；按11月底盘量，至少69套', '门店TOP离成交最近，也是全年持续维护的重点。11月已超过原40%的覆盖目标，12月由店总优先带动，把覆盖提高到至少一半。按同盘量，比11月多见5套。'],
    ['户型TOP', '61／187套，32.62%', '覆盖率≥40%；按11月底盘量，至少75套', '11月距既定40%目标还差7.38个百分点。按同盘量，比11月多见14套。优先邀约已有真实客户关注、业主可谈条件仍需进一步了解的房源。'],
  ];
  const targetNotes = [
    '12月初步规划中，300套对应预计覆盖率21.18%，高于全盘20%的目标。项目组在月初与店总共识时，用12月在售底表确认分母和两类TOP应见套数。',
    '11月30日新增面见0套，11月29日即为收官数据。若用11月底1,294套作同盘量比较，300套对应23.18%。',
    '50%和40%考核上海全司整体结果。11月高于全司水平的店可定更高目标；差距较大的店结合实际确认能增加哪几套。项目组汇总各店套数，除以全司对应在售套数，核对三项覆盖率。',
    '有效面见按系统口径录入。线下面见、线上视频面见均为30分钟及以上。仅转发报告、发布朋友圈属于触达。同一房源当月按房屋ID去重，重复面见另计次数。两类TOP均计入全盘，重叠房源在全盘只算1套。',
  ];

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
      period: '12月21日—27日', through: 27, focus: '借圣诞节点把拜访落实到重点业主',
      tasks: [
        ['12月22日（周二）', '大区BP、大区总、店总、经理', '共识第四周目标。店总看仍未面见、近期有带看或出价的门店TOP；经理逐套跟进户型TOP。', '本周优先名单、约见时间和需要管理者支持的事项。'],
        ['圣诞拜访及周末复盘', '维护人、店总、经理、BP', '结合已准备的伴手礼拜访。周末回看新覆盖多少套、哪些业主明确了价格或看房安排、哪些房源可以推进议价。', '系统面见记录、已更新的报盘、下一次带看或沟通安排。'],
      ],
    },
    {
      period: '12月28日—31日', through: 31, focus: '逐店补差、核对收官与后续服务',
      tasks: [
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
      return view.name + '：店总与项目组共识本店月目标，经理每周拆到店组、维护人和具体房源。下列覆盖目标为上海全司目标。';
    }
    if (view && view.scope === 'region') {
      return view.name + '：大区BP和大区总、店总每周二共识周目标，逐店核对差距和支持需求。下列覆盖目标为上海全司目标。';
    }
    return '全司统筹，各店依据11月实际和本月房源机会分层定标。';
  }

  function currentWeek() {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(new Date());
    const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
    if (date.year !== '2026' || date.month !== '12') return -1;
    return weeks.findIndex(week => Number(date.day) <= week.through);
  }

  function weekTitle(week, index) {
    return '第' + ['一', '二', '三', '四', '五'][index] + '周 · ' + week.period;
  }

  function render(view) {
    const index = currentWeek();
    const shortcuts = weeks.map((week, i) =>
      '<a class="btn" href="#dec-week-' + (i + 1) + '">' + esc(weekTitle(week, i)) + '</a>'
    ).join(' ');
    const weekSections = weeks.map((week, i) =>
      '<article id="dec-week-' + (i + 1) + '"><h3 class="block-title">' +
      esc(weekTitle(week, i) + '｜' + week.focus) + '</h3>' + planTable(weeklyColumns, week.tasks) + '</article>'
    ).join('');
    const currentAction = index >= 0
      ? '<p><a class="btn" href="#dec-week-' + (index + 1) + '">本周 · ' +
        esc(weeks[index].period + '｜' + weeks[index].focus) + '</a></p>'
      : '<p><a class="btn" href="#dec-weeks">查看12月五周安排</a></p>';
    const hero = '<header class="hero plan-hero"><div class="plan-title-line"><h1>' + esc(title) +
      '</h1></div><p class="plan-theme">' + esc(headline) + '</p>' + currentAction +
      '<div class="meta-row"><span>' + esc(scopeNote(view)) + '</span></div></header>';
    const calendar = planSection(navigation[0][0], '01', navigation[0][1],
      '周二共识周目标，每日公示进展，每周分享业主正反馈。', '<div class="plan-role-buttons">' + shortcuts + '</div>' + weekSections);
    const goals = planSection(navigation[1][0], '02', navigation[1][1],
      '优先面见离成交最近的业主，支撑房源供应链加工和年底成交。',
      planTable(['总目标', '服务与经营结果'], serviceSteps) + '<h3 class="block-title">月度量化目标</h3>' +
      planTable(targetColumns, targets) + targetNotes.map(note => '<p class="plan-note">' + esc(note) + '</p>').join(''));
    const actions = planSection(navigation[2][0], '03', navigation[2][1],
      '月初和每周定目标，资源按时到店，面见后推动下一步服务。', planTable(strategyColumns, strategies));
    const sourceLinks = sources.map(([label, url]) =>
      '<li><a target="_blank" rel="noopener noreferrer" href="' + esc(url) + '">' + esc(label) + '</a></li>'
    ).join('');
    const materials = planSection(navigation[3][0], '04', navigation[3][1], esc(giftBudget),
      '<h3 class="block-title">本月DIY推荐</h3>' + planTable(giftColumns, gifts) +
      '<h3 class="block-title">其他冬季伴手礼选项</h3>' + planTable(['备选款', '适用场景', '单份预算'], otherGifts) +
      '<h3 class="block-title">样式与材料参考</h3><ul>' + sourceLinks + '</ul>');
    return hero + calendar + goals + actions + materials;
  }

  function rowText(columns, row) {
    return row.map((value, index) => columns[index] + '：' + value).join('｜');
  }

  function text(view) {
    const parts = [title, headline, scopeNote(view), '', navigation[0][1]];
    weeks.forEach((week, i) => {
      parts.push(weekTitle(week, i) + '｜' + week.focus, ...week.tasks.map(row => rowText(weeklyColumns, row)), '');
    });
    parts.push(navigation[1][1], ...serviceSteps.map(row => row.join('：')), ...targets.map(row => rowText(targetColumns, row)), ...targetNotes,
      '', navigation[2][1], ...strategies.map(row => rowText(strategyColumns, row)),
      '', navigation[3][1], giftBudget, '本月DIY推荐', ...gifts.map(row => rowText(giftColumns, row)),
      '其他冬季伴手礼选项', ...otherGifts.map(row => row.join('｜')), '样式与材料参考', ...sources.map(row => row.join('｜')));
    return parts.join('\n');
  }

  window.WBDecemberPlan = { navigation, render, text };
})();
