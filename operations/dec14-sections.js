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
    '御翠园店': ['本月已见3套均在C组，上月表现较好的A组本月仍为0套。BP主要在群内公示数据。', '按组了解进展，重点与A组经理确认面见安排及变化原因。'],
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
  // Use the same six sections and data fields as the first December review.
  const basis=()=>rows.map(r=>({region:r[0],store:r[1],monthlyTarget:r[2],monthlyMet:r[8],
    priorGain:r[8]-r[5],nov:r[15],dec:r[16],top:r[17],
    otherTop:r[12]-r[9]+r[13]-r[10]-r[17]}));
  const reportReview={
    title:'城市报告运营复盘与质量提升',
    stats:[
      {label:'上周送出',value:50,unit:'份',note:'12月7日—13日'},
      {label:'12月累计送出',value:176,unit:'份',note:'12月1日—13日'},
      {label:'累计送出',value:447,unit:'份',note:'截至12月13日'},
      {label:'本周正反馈目标',value:'3—5',unit:'条',note:'城市报告及面见服务'}
    ],
    summary:'陆家嘴、徐汇上周各送出14份，两区合计占56%。嘉御庭公馆店、陆家嘴滨江店各送出7份，并列单店第一。',
    dates:['12月7日—13日','12月累计','累计送出'],
    regionStats:[['陆家嘴大区',14,48,134],['徐汇大区',14,45,92],['黄浦大区',9,42,97],['花木大区',9,22,67],['滨江古北大区',4,19,57]],
    note:'按系统录入的送出日期统计上海21家门店向客户及业主送出的上海版城市报告。面见目标覆盖18家门店。',
    rows:[
      {topic:'报告送出与学习通关',fact:'微学院AI通关已基本完成。报告送出数量能反映触达情况，还需了解讲解后顾客最关心什么。',action:'未通关人员单独跟进。报告每送出一份及时录入，关注专业讲解是否带来了面见机会。'},
      {topic:'顾客正反馈收集与传播',fact:'上周仅部分BP提交反馈，浦东别墅旗舰店已有顾客正反馈。',action:'主动询问送出或面见较多的伙伴，也从群内战报中发现案例。保留顾客原话和服务场景，分享前做好脱敏。'}
    ]
  };
  const benchmark=[
    {region:'黄浦大区',store:'黄浦滨江店',label:'面见小标杆 · 张珍组',fact:'全店截至12月13日已见11套，上周净增4套。张珍组截至12月9日已面见5位业主，面见率27.78%。近15天新增3套，全部面见，1位业主在面谈后主动降价100万元。',
      steps:['识别机会｜持续传递市场变化和真实客户需求，捕捉业主的出售意愿。','新增即约｜谁新增、谁邀约，经理共同面见。周日晚新增的房源，周一就见到了业主。','当面识别｜了解挂牌原因、真实出售动机与价格预期。'],
      quote:'“新的出来我们一般都是秒见。”',action:'结合11—12月新挂牌清单，关注尚未面见的房源，及时识别潜在成交机会。'},
    {region:'黄浦大区',store:'复兴香园店',label:'上周净增标杆',fact:'月累计从6套增至11套，净增5套，全司最高。门店TOP从1套增至3套，户型TOP从4套增至5套。',action:'结合新面见的5套房源，了解哪些邀约契机和服务方式可以供其他店组参考。'}
  ];
  // 12月13日的全司名次。大区和单店筛选只改变可见范围。
  const trailing=new Set(rows.slice().sort((a,b)=>a[8]/a[11]-b[8]/b[11]).slice(0,3).map(r=>r[1]));
  const observations={
    '仁恒河滨城店':['D组在售19套，占本店35.19%，本月面见0套。','和店经理了解D组未见的户型TOP中，哪些已约定时间。'],
    '陆家嘴金融中心店':['B组在售21套，占本店26.25%，本月面见0套。','和店总确认6套未见门店TOP的邀约进展。']
  };
  function weeklyFocus(v,plan){
    const targets=new Map((plan?.allocation?.stores||[]).map(s=>[s.store,s.weeklyTarget]));
    const cases=[],attention=[];
    for(const r of v.list){
      const store=r[1],prior=r[8]-r[5],target=targets.get(store);
      const tags=[];
      if(!prior)tags.push('上周净增0套');
      if(trailing.has(store))tags.push('全司月面见率后3');
      if(!r[10]&&r[13])tags.push('户型TOP已见 0／'+r[13]+'套');
      const example=benchmark.find(x=>x.store===store);
      if(example){
        cases.push({...example,tone:'benchmark',tags});
        continue;
      }
      if(!tags.length&&v.key!==1)continue;
      const fact='11—12月新挂牌未见'+(r[15]+r[16])+'套，其中TOP '+r[17]+'套。';
      const [finding,action]=reasons[store]||observations[store]||[fact,
        r[10]===0?'了解'+r[13]+'套户型TOP中，哪些已约定本周面见。':'核对本周已约未见房源能否补足目标差额。'];
      attention.push({region:r[0],store,tags,prior,target,monthly:r[8],label:tags.join(' · ')||'本周进展',
        fact:finding,action,tone:!prior?'reminder':trailing.has(store)?'observe':'opportunity'});
    }
    const order={reminder:0,observe:1,opportunity:2};
    attention.sort((a,b)=>order[a.tone]-order[b.tone]||b.target-a.target);
    return {cases,attention};
  }
  const reminders=rows.filter(r=>r[8]===r[5]).map(r=>({region:r[0],store:r[1]}));
  const regionNotes={
    '黄浦大区':['已采访黄浦滨江店张珍组，提炼出新挂牌及时邀约、经理共同面见的做法。','黄浦滨江店月累计面见11套，7套户型TOP本月尚未面见。','结合张珍组的案例，关注新挂牌房源的面见进展和面谈后的价格、意向变化。'],
    '陆家嘴大区':['旗舰店已公示进展并提醒伙伴录入报告。','陆家嘴旗舰店月累计6套，上周没有净增。各组的邀约和面见安排还不清楚。','按店组看差距，与旗舰店店总确认停滞原因。'],
    '花木大区':['浦东别墅旗舰店从0套增至4套，已收集到顾客正反馈。御翠园店在群内公示了进展。','御翠园店月累计3套均来自C组，上月进展较好的A组本月仍为0套。','与御翠园店店总、A组经理了解变化原因。两家店的周目标还需要存量房源补充。'],
    '徐汇大区':['尚海湾店净增4套，徐汇滨江店净增3套。嘉御庭公馆店上周送出7份城市报告。','嘉御庭公馆店集中精力陪带和培训一手产品，业主面见没有净增。','结合嘉御庭公馆店4套近期新挂牌未见房源，与管理者确认其中2套TOP的面见机会。'],
    '滨江古北大区':['上周新增的2套均来自融创滨江壹号院店。长宁古北店推动了报告送出和数据公示。','长宁古北店月累计1套，业主关系基础较弱，店组的具体跟进情况尚不清楚。','结合长宁古北店6套近期新挂牌未见房源，了解店组维护进展，其中3套为TOP。']
  };
  const mechanism=[
    '每天看各店周净增和达成率。周四、周五，BP重点与零净增、已约数量不足的门店确认卡点和补充机会。',
    '建议逐店核对｜还需落实的套数＝周目标－本周实际净增－本周已约未见，最低为0。只计已约定本周具体时间、当月未见的房源，按房源去重。未反馈的门店单列，预约不计入达成。'];
  const gainText=v=>'月累计从'+v.sum(5)+'套增至'+v.sum(8)+'套，净增'+(v.sum(8)-v.sum(5))+'套。';
  function regions(plan){
    const assigned=plan?.allocation?.stores||[];
    const next=v=>{
      const match=assigned.filter(s=>v.list.some(r=>r[1]===s.store));
      const target=match.reduce((n,s)=>n+s.weeklyTarget,0);
      return (match.length===v.list.length?'本周净增目标'+target+'套，周末累计目标'+(v.sum(8)+target)+'套。':'')+
        '11—12月新挂牌未见'+(v.sum(15)+v.sum(16))+'套，其中TOP '+v.sum(17)+'套。';
    };
    return Object.entries(regionNotes).map(([region,[done,issue,action]])=>{
      const v=select({scope:'region',region});
      const storeActions=v.list.map(r=>{
        const s=select({scope:'store',store:r[1]}),advice=reasons[r[1]];
        const key=benchmark.find(x=>x.store===r[1]);
        return {store:r[1],done:[gainText(s)+'已见门店TOP '+r[9]+'套、户型TOP '+r[10]+'套，送礼'+r[14]+'套。'],
          issues:[advice?.[0]||('月目标'+r[2]+'套，尚差'+(r[2]-r[8])+'套。未见门店TOP '+(r[12]-r[9])+'套，未见户型TOP '+(r[13]-r[10])+'套。')],
          next:[next(s),advice?.[1]||key?.action].filter(Boolean)};
      });
      return {region,done:[gainText(v)+done],issues:[issue],next:[next(v),action],storeActions};
    });
  }
  function content(view,plan){
    const v=select(view),company=v.key<0;
    const zero=v.list.filter(r=>r[13]>0&&r[10]===0);
    const delta=100*v.sum(8)/v.sum(2)-1300/31;
    const result=v.list.length?v.name+'｜'+gainText(v)+'月目标达成'+pct(v.sum(8),v.sum(2))+'，'+(delta<0?'落后':'领先')+'时间进度'+Math.abs(delta).toFixed(2)+'个百分点。':'当前门店未纳入面见范围。';
    const top=i=>{
      const n=v.sum(i+6)-v.sum(i+3);
      return v.sum(i+6)+'套，月目标'+v.sum(i)+'套，'+(n<0?'比上周末少'+(-n)+'套（按两期在售TOP统计）':'净增'+n+'套');
    };
    const conclusion=[result,company?'上周目标净增80套，达成52.50%，距周末累计目标137套还差38套。':'',
      v.list.length?'门店TOP已见'+top(3)+'。户型TOP已见'+top(4)+'。':'',
      company?'门店TOP月目标达成43.06%，户型TOP月目标达成28.00%。两类房源的月度面见率目标分别为至少50%和40%。':''].filter(Boolean).join('\n');
    return {conclusion,conclusionTitle:'第二周整体达成',reportReview,benchmark,reminders,focus:weeklyFocus(v,plan),
      gifts:{title:'圣诞及冬季伴手礼｜准备进展与本周安排',paragraphs:[
        '上周已发布圣诞及冬季限定选品，部分门店尚未完成采购。12月以圣诞和冬季限定为主题，结合业主喜好表达心意。',
        '本周由销售中心确认选品、下单。BP跟进采购和到货进展，争取12月18日前到位。']},
      zeroNote:zero.length?'户型TOP面见为0的'+zero.length+'家门店共涉及'+zero.reduce((n,r)=>n+r[13],0)+'套在售户型TOP，月目标合计'+zero.reduce((n,r)=>n+r[4],0)+'套。':'',
      followUps:[
        {title:'上周零净增门店',finding:'18家门店中14家有净增，另4家上周净增0套。',owner:'对应大区BP与店总',action:'结合店组进展和上周安排，了解面见停在哪一步，周中跟进变化。'},
        {title:'户型TOP面见',finding:'门店TOP上周净增15套，户型TOP净增6套。7家门店仍有65套户型TOP本月未见。',owner:'大区BP与店经理',action:'结合新挂牌、客户出价和带看反馈，确认本周可约的户型TOP。'},
        {title:'近期新挂牌房源',finding:'11月新挂牌未见91套，12月新挂牌未见71套，合计162套，其中24套为TOP。',owner:'BP提供明细，店总、店经理结合选房跟进',action:'按门店拆出本月未见清单，结合挂牌原因、客户出价和价格预期识别成交机会。'}],
      regions:regions(plan),mechanism:company&&plan?.target===80?[mechanism[0],
        '周中参考｜按7天均匀推进，12月17日周四结束时全司约需净增46套。若低于这个进度，重点看周五至周日已约未见的房源能否覆盖余下目标。',mechanism[1]]:mechanism};
  }
  root.WBDec14Sections={basis,content};
})(typeof window==='object'?window:globalThis);
