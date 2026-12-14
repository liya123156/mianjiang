/* 12月14日复盘快照。历史复盘不追随实时筛选日期或后来调整的月目标。 */
(function (root) {
  'use strict';
  // 大区、门店；月目标、12/6累计、12/13累计、12/13在售（每组三项均为全盘、门店TOP、户型TOP）；送礼套数、11月及12月新挂牌未见、其中TOP。
  const rows = [
    ["花木大区","仁恒河滨城店",8,3,3,1,1,0,2,2,0,54,8,10,2,4,2,1],
    ["花木大区","碧云店",8,2,3,1,0,0,4,1,1,33,8,6,0,6,4,3],
    ["花木大区","御翠园店",21,5,6,3,1,1,3,1,2,52,8,11,0,2,3,0],
    ["花木大区","浦东别墅旗舰店",21,7,2,0,0,0,4,1,2,64,8,7,1,1,3,0],
    ["陆家嘴大区","星河湾店",21,3,4,3,0,2,6,0,1,133,8,12,0,8,6,1],
    ["陆家嘴大区","陆家嘴金融中心店",14,3,3,2,0,0,3,0,1,80,6,13,0,4,2,2],
    ["陆家嘴大区","陆家嘴旗舰店",19,4,5,6,1,1,6,1,0,99,8,9,1,9,4,0],
    ["陆家嘴大区","陆家嘴滨江店",23,5,6,5,2,0,9,3,0,103,7,20,2,4,5,0],
    ["陆家嘴大区","顶级豪宅部",25,4,6,6,0,2,9,1,2,93,9,11,2,10,6,2],
    ["徐汇大区","嘉御庭公馆店",10,3,3,1,0,1,1,1,0,40,5,5,0,2,2,2],
    ["徐汇大区","尚海湾店",12,2,4,1,0,0,5,1,0,70,8,9,1,2,2,0],
    ["徐汇大区","徐汇滨江店",19,5,5,4,1,1,7,2,2,79,8,12,4,2,3,0],
    ["滨江古北大区","融创滨江壹号院店",20,6,7,4,3,1,6,4,2,53,8,11,1,8,2,2],
    ["滨江古北大区","长宁古北店",6,4,1,1,1,0,1,1,0,23,8,5,0,1,5,3],
    ["黄浦大区","黄浦滨江店",17,4,3,7,1,1,11,3,0,86,8,7,6,11,3,2],
    ["黄浦大区","新天地一店",13,4,3,3,2,0,7,3,2,62,8,12,5,4,9,1],
    ["黄浦大区","新天地二店",14,4,4,3,2,1,4,3,1,58,8,11,0,6,4,3],
    ["黄浦大区","复兴香园店",23,4,7,6,1,4,11,3,5,85,8,12,4,7,6,2]
  ];
  const reasons = {
    '御翠园店': ['3套都在C组，上月表现较好的A组本月仍为0套。BP主要在群内公示数据。', '按组了解进展，重点与A组经理确认面见安排及变化原因。'],
    '陆家嘴旗舰店': ['BP主要跟进报告录入及数据公示，对各组如何安排面见了解不足。', '分组对比进展，与店总确认停滞原因和改善办法。'],
    '嘉御庭公馆店': ['上周集中陪带和培训一手产品，面见未列入管理重点。', '与店总、店经理确认成交房加工时如何安排业主面见。'],
    '长宁古北店': ['店总认可面见价值，近期客户流量少，业主关系基础较弱，改善办法尚不明确。', '了解店经理及伙伴实际跟进情况，找出哪些业主关系可以进一步维护。']
  };
  function select(view) {
    const v = view || {};
    const key = v.scope === 'store' ? 1 : v.scope === 'region' ? 0 : -1;
    const name = key === 1 ? v.store || v.name : key === 0 ? v.region || v.name : '上海全司';
    const list = key < 0 ? rows : rows.filter(row => row[key] === name);
    function sum(i) {
      // 复盘时18店月目标合计294套，全司仍按300套考核。
      return key < 0 && i === 2 ? 300 : list.reduce((n, r) => n + r[i], 0);
    }
    return { name, list, key, sum };
  }
  const pct = (n, d) => d ? (100 * n / d).toFixed(2) + '%' : '—';
  const delta = n => (n > 0 ? '+' : '') + n;
  const esc = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // 页面和复制纯文本共用一套段落、表格与案例。
  function resultBlocks(v) {
    if (!v.list.length) return [['note', '本次面见复盘未纳入该范围。']];
    const {sum} = v;
    const progress = 100 * sum(8) / sum(2);
    const diff = progress - 1300 / 31;
    const output = [
      ['lead', v.name + ' · 12月7日—13日', '全盘净增' + (sum(8)-sum(5)) + '套，月目标达成' + pct(sum(8),sum(2)) + '，' +
        (diff < 0 ? '落后' : '领先') + '时间进度' + Math.abs(diff).toFixed(2) + '个百分点。'],
      ['table', ['面见范围','月目标','12/6累计','12/13累计','周净增','月目标达成率','面见率'],
        ['全盘在售','门店TOP','户型TOP'].map((label,i) => [label, sum(2+i)+'套', sum(5+i)+'套', sum(8+i)+'套',
          delta(sum(8+i)-sum(5+i))+'套', pct(sum(8+i),sum(2+i)), pct(sum(8+i),sum(11+i))])]
    ];
    if (v.key < 0) {
      output.push(['row','周目标达成52.50%','目标净增80套，实际净增42套。月累计原计划达到137套，实际99套，差38套。'],
        ['row','面见量与覆盖率','本月累计面见126次，按房源去重99套。门店TOP面见率目标至少50%，户型TOP至少40%。'],
        ['row','户型TOP进展偏慢','截至13日，时间进度为41.94%。门店TOP月目标达成43.06%，户型TOP仅达成28.00%。']);
    }
    const zeros = v.list.filter(r=>r[13]>0 && r[10]===0);
    if(zeros.length)output.push(['row','户型TOP面见为0 · '+zeros.length+'家',zeros.map(r=>r[1]+'（'+r[13]+'套）').join('、')+'。合计在售'+zeros.reduce((n,r)=>n+r[13],0)+'套，月目标合计'+zeros.reduce((n,r)=>n+r[4],0)+'套。']);
    output.push(['note','周净增按两次月累计去重套数之差计算，同一房源重复面见不再计入。面见率按12月13日在售套数计算。' +
      (v.key < 0 ? '当时18店月目标合计294套，另有6套待分配。' : '全司同期净增42套，完成周目标80套的52.50%。')]);
    return output;
  }
  function storeBlocks(v) {
    const zero = v.list.filter(r => r[8] === r[5]);
    const output = [];
    if (v.list.length) {
      const first = v.list.reduce((a,b) => a[8]-a[5] >= b[8]-b[5] ? a : b);
      const leaders = v.list.filter(r => r[8]-r[5] === first[8]-first[5]).map(r => r[1]);
      output.push(['lead',v.name + ' · 上周净增',
        v.key === 1 ? '月累计从' + first[5] + '套到' + first[8] + '套，净增' + (first[8]-first[5]) + '套。' :
          v.list.length + '家门店中，' + (v.list.length-zero.length) + '家有净增，' + zero.length + '家净增为0。' +
          (first[8] > first[5] ? leaders.join('、') + (leaders.length>1?'各净增':'净增') + (first[8]-first[5]) + '套。' : '')]);
      if (zero.length) {
        output.push(['table',['门店','月累计／目标','会上反馈','BP跟进方向'],zero.map(r => [r[1],r[8]+'／'+r[2]+'套',...reasons[r[1]]])]);
      }
    }
    output.push(
      ['row','全司共性问题','部分BP主要靠群内公示和提醒，未及时了解店组安排，直到周一复盘才发现上周没有净增。周中结合选房、成交房加工，了解进展停在哪一步。'],
      ['case','面见小标杆｜黄浦滨江店·张珍组','新出房，秒见！第一时间识别潜在成交机会'],
      ['note','张珍组｜截至12月9日08:01'],
      ['facts','近15天新增3套，面见率100%','已面见5位业主，面见率27.78%','1位业主在面谈后主动降价100万元'],
      ['note','黄浦滨江店全店｜截至12月13日累计面见11套，月目标17套，周净增4套。'],
      ['step','① 识别机会','持续向业主分享市场变化及真实客户需求，捕捉业主的出售意愿。'],
      ['step','② 新增即约','谁新增、谁邀约，经理共同面见。组内伙伴主动行动，周日晚新增的房源，周一就见到了业主。'],
      ['step','③ 当面识别','了解业主为什么现在挂牌、真实出售动机和价格预期。'],
      ['row','张珍分享','“新的出来我们一般都是秒见。”'],
      ['learn','今天就学','关注11—12月新增挂牌房源，由责任顾问主动邀约，争取全量面见，及时识别潜在成交机会。']);
    return output;
  }
  function actionBlocks(v) {
    const gifts = v.list.length ? v.name + '已面见' + v.sum(8) + '套，其中' + v.sum(14) + '套送礼，送礼率' + pct(v.sum(14),v.sum(8)) + '。' : '';
    return [
      ['lead','城市报告 · 上海21家门店','截至12月13日按送出日期统计，报告覆盖范围与18家面见门店不同。'],
      ['facts','累计送出447份','12月送出176份','12月7日—13日送出50份'],
      ['note','报告送出含客户和业主，按系统录入的实际送出日期统计。'],
      ['row','① 报告送出与学习','微学院AI通关已基本完成，余下人员单独跟进。本周不再集中推动通关，重点看报告讲解是否带来新的面见机会。'],
      ['row','② 正反馈收集','上周仅部分BP提交。除群内征集外，直接询问送出量、面见量较高的伙伴，关注群内分享，保留顾客原话并脱敏。'],
      ['row','③ 感性伴手礼',gifts + '全司已发布圣诞及冬季限定选品，采购尚未普遍完成，需跟进各销售中心的选品及到货情况。'],
      ['row','④ 数据公示','全司、大区、单店持续公示月累计，周净增变化不够直观，部分门店进展停滞未能在周内及时发现。']
    ];
  }
  function mechanismBlocks() {
    return [
      ['lead','全司统一公示','项目组先在BP部门内对齐新版样例、统计口径和预警条件，再用于全司、大区和单店。'],
      ['row','每日上午','项目负责人在月度进展旁列出周目标、实际净增和达成率，分开展示标杆与零净增门店，跟踪新挂牌房源面见变化。'],
      ['row','周中预警','周中发现进展停滞及时提醒。周四、周五重点查看周净增仍为0的门店，单独联系对应BP和店总。'],
      ['row','BP分层跟进','标杆店提炼可复制的组内做法，正常推进的店看目标和重点房源覆盖。落后店与店总分析差距，零净增店明确原因、改善动作及复查时间。'],
      ['row','下次复盘','店总和店经理安排业务动作，BP结合选房和成交房加工了解落实情况。项目组复看净增变化与面见反馈，判断改善是否有效。']
    ];
  }

  const sections = {results:resultBlocks, stores:storeBlocks, actions:actionBlocks, mechanism:mechanismBlocks};
  const titles = {results:'一、上周目标达成复盘',stores:'二、单店差异与标杆',actions:'三、上周四项动作复盘',mechanism:'六、基础运营机制'};
  function format([kind,a,b,c], plain) {
    if (kind === 'table') {
      if (plain) return [a,...b].map(row=>row.join(' ｜ ')).join('\n');
      const cells = (row,tag) => '<tr>'+row.map((cell,i)=> {
        const item = tag === 'td' && !i ? 'th' : tag;
        const scope = item === 'th' ? ' scope="'+(tag === 'th' ? 'col' : 'row')+'"' : '';
        return '<'+item+scope+'>'+esc(cell)+'</'+item+'>';
      }).join('')+'</tr>';
      return '<div class="d14s-wrap"><table class="d14s-'+(a.length===7?'numbers':'reasons')+'"><thead>'+cells(a,'th')+'</thead><tbody>'+b.map(r=>cells(r,'td')).join('')+'</tbody></table></div>';
    }
    if (kind === 'facts') {
      if (plain) return [a,b,c].join(' ｜ ');
      return '<div class="d14s-facts">'+[a,b,c].map(item=>'<b>'+esc(item)+'</b>').join('')+'</div>';
    }
    if (plain) return b ? a + '　' + b : a;
    return '<div class="d14s-'+kind+'">' + (b ? '<strong>'+esc(a)+'</strong><span>'+esc(b)+'</span>' : esc(a)) + '</div>';
  }
  const api = {basis:()=>rows.map(r=>({region:r[0],store:r[1],monthlyTarget:r[2],monthlyMet:r[8],
    priorGain:r[8]-r[5],nov:r[15],dec:r[16],top:r[17]}))};
  for (const [part, make] of Object.entries(sections)) {
    api[part] = view => '<div class="d14s">'+make(select(view)).map(row=>format(row,false)).join('')+'</div>';
  }
  api.text = (view, part) => {
    const v = select(view);
    const parts = part ? [].concat(part) : Object.keys(sections);
    return parts.filter(key=>Object.hasOwnProperty.call(sections,key)).map(key=>titles[key]+'\n'+sections[key](v).map(row=>format(row,true)).join('\n')).join('\n\n');
  };
  root.WBDec14Sections = api;
})(typeof window==='object'?window:globalThis);
