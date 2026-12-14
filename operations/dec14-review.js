/* Frozen 13 December baseline. Use the saved weekly plan whenever available. */
(function(root){
  'use strict';
  const sections=root.WBDec14Sections,W=root.WBCompanyWeekPlan;
  const id='2026-12-14', end='2026-12-20', source=sections.basis();
  const metrics=new Map(source.map(s=>[s.store,s]));
  const strategyText=`一、定量目标
12月目标300套，13日已见99套，还差201套。剩余18天按日均进度测算，本周约需净增78套，结合会上明确的冲刺目标定为80套。
按房源去重，本月已见的房源本周再见，只增加面见次数。周末以12月20日月累计减去12月13日月累计检验净增。

二、本周核心举措
通过及时面见新挂牌和重点房源业主，结合《向上向前》城市报告讲清市场变化，借圣诞及冬季限定伴手礼表达心意，进一步了解出售动机和可接受的价格，为选房、报盘和客户匹配提供依据。

1. 新挂牌即约，优先看未见TOP
BP将11—12月新挂牌未见房源按店拆分，与店总、店经理结合选房和成交房加工确认哪些房源值得优先面见。
借鉴张珍组“谁新增、谁邀约”的做法，关注面谈后业主出售意愿、价格预期及看房条件的变化。

2. 感性伴手礼，跟进到店
12月以圣诞和冬季限定为主题，结合业主喜好表达心意。项目组完善选品、包装和采购二维码，本地水果采购通过小群对接。
销售中心负责选品下单，BP了解各店采购和到货进度，争取12月18日前到位。

3. 收集顾客正反馈，分享真实案例
主动询问面见或报告送出较多的伙伴，也从群内分享中发现案例。保留顾客原话和关键场景，分享前隐去个人及房源信息。
用标杆访谈提纲梳理服务经过、关键动作和结果。每周争取收集3—5条反馈，争取12月15日首发，本周全司至少分享2期标杆或正反馈。`;
  const plan={payload:{recordType:'company-week-plan',version:1,periodStart:id,periodEnd:end,target:80,
    sourceAsOf:'2026-12-13',sourceVersion:'2026-12-14T00:58:07.192937+00:00',status:'confirmed',
    updatedBy:'ChatGPT 协助整理',strategyText,
    calculation:{monthlyMet:99,monthlyTarget:294,remainingGap:195,remainingDays:18,periodDays:7,suggestedTarget:76},
    allocation:W.allocationPayload(W.allocateTargets(source,80))}};
  const nav=[['review-progress','上周目标达成复盘'],['review-highlights','单店差异与标杆'],['review-actions','上周四项动作复盘'],
    ['review-company-week-plan','本周目标与分解'],['review-strategy','本周核心策略'],['review-regional','基础运营机制']];
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function breakdown(payload,view,plain){
    const result=W.validateAllocation(payload.allocation,payload.target,payload.calculation);
    if(!result)return plain?'该版周计划未保存完整的单店目标。':'<p>该版周计划未保存完整的单店目标。</p>';
    const region=view.region||view.name, store=view.store||view.name, all=view.scope==='company';
    const stores=result.stores.filter(s=>all||(view.scope==='region'?s.region===region:s.store===store));
    if(!stores.length)return plain?'当前门店不在本周面见范围内。':'<p>当前门店不在本周面见范围内。</p>';
    const sum=(list,field)=>list.reduce((n,x)=>n+x[field],0);
    const detail=s=>({...metrics.get(s.store),...s});
    const rollup=(list,label)=>Object.fromEntries([['name',label],...['monthlyTarget','monthlyMet','remainingGap','weeklyTarget','priorGain','nov','dec','top'].map(k=>[k,sum(list,k)])]);
    const assigned=stores.map(detail);
    const totals=rollup(assigned,all?'18店合计':view.name);
    const regions=result.regions.filter(r=>assigned.some(s=>r.region===s.region)).map(r=>rollup(assigned.filter(s=>s.region===r.region),r.region));
    const targets=r=>[r.name||(all?r.region+' · ':'')+r.store,r.monthlyTarget,r.monthlyMet,r.remainingGap,r.priorGain,r.weeklyTarget,r.monthlyMet+r.weeklyTarget,r.nov+r.dec,r.top];
    function table(title,list,label){
      const heads=[label,'月目标','12/13累计','月缺口','上周净增','本周净增目标','周末累计目标','新挂牌未见','其中TOP'];
      if(plain)return [title,heads.join('｜'),...list.map(r=>targets(r).join('｜'))].join('\n');
      return '<h3>'+escape(title)+'</h3><div class="d14-scroll" tabindex="0"><table class="d14-allocation" aria-label="'+escape(title)+'"><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+list.map(r=>'<tr class="'+(r.name?'d14-total':'d14-store')+'">'+targets(r).map((v,i)=>i?'<td>'+escape(v)+'</td>':'<th scope="row">'+escape(v)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
    }
    const note=s=>plain?s:'<p class="d14-note">'+escape(s)+'</p>';
    const list=[];
    if(!all)list.push(note('全司本周净增目标'+payload.target+'套，周末累计目标'+(payload.calculation.monthlyMet+payload.target)+'套。'));
    if(payload.sourceAsOf==='2026-12-13'&&payload.calculation.monthlyTarget===294){
      list.push(note('18店已分配月目标294套，尚差195套。按各店月缺口占比分配本周'+payload.target+'套，先取整数，再按小数余数从大到小补齐。大区目标由单店加总。全司另有6套月目标待分配。'));
    }
    if(all){
      list.push(table('五大区目标分解 · 单位为套',[...regions,totals],'大区'));
      const two=regions.filter(r=>['陆家嘴大区','花木大区'].includes(r.name));
      list.push(note('陆家嘴、花木两区上周合计净增'+sum(two,'priorGain')+'套，本周需净增'+sum(two,'weeklyTarget')+'套。重点看两区上周零净增的陆家嘴旗舰店、御翠园店能否恢复增长。'));
    }
    const opp='截至12月13日，'+(all?'全司':totals.name)+'11月新挂牌未见'+totals.nov+'套，12月新挂牌未见'+totals.dec+'套，合计'+(totals.nov+totals.dec)+'套。其中'+totals.top+'套为TOP房源，已计入新挂牌未见总数。';
    list.push(note(opp));
    const shortage=assigned.filter(r=>r.nov+r.dec<r.weeklyTarget);
    if(shortage.length)list.push(note('仅靠近期新挂牌无法完成周目标。即使全部见到，'+shortage.map(r=>r.store+'还差'+(r.weeklyTarget-r.nov-r.dec)+'套').join('，')+'。可结合本月未见的存量TOP和有客户出价、带看反馈的房源补足。'));
    list.push(table((all?'18家门店':totals.name)+'周目标 · 单位为套',assigned,all?'大区 · 门店':'门店'));
    return list.join(plain?'\n\n':'');
  }
  function render(record,info,view,plain,helpers){
    const row=record||plan,p=row.payload,m=helpers.planModel(row,{...info,companyTarget:info.companyTarget??300});
    const goal='四、本周面见目标与分解',strategy='五、本周核心策略';
    const rows=breakdown(p,view,plain);
    const saved=W.validateAllocation(p.allocation,p.target,p.calculation);
    const local=view.scope==='store'?saved?.stores.find(r=>r.store===(view.store||view.name)):
      view.scope==='region'?saved?.regions.find(r=>r.region===(view.region||view.name)):null;
    const base=local?.monthlyMet??m.baseline,goalValue=local?.weeklyTarget??m.target;
    const cumulative=local?base+goalValue:m.cumulative,scope=local?view.name:'全司';
    const rate=local&&local.monthlyTarget?(100*cumulative/local.monthlyTarget).toFixed(2)+'%':m.rate;
    const intro=scope+' · 12月14日—20日',target=goalValue===null?'待确认':goalValue+'套',cum=cumulative===null?'待确认':cumulative+'套';
    const explanation=local?'全司目标依据｜'+m.quantitative:m.quantitative;
    const note=record?'':info.loading?'正在同步共享计划，当前展示复盘时的目标。':'当前展示12月14日复盘时的目标。';
    if(plain)return [goal,intro+'｜月累计'+base+'套，本周净增目标'+target+'，周末累计目标'+cum+'（'+(rate||'—')+'）',explanation,rows,strategy,m.strategy].join('\n\n');
    const cards=[['周初月累计',base+'套','截至'+p.sourceAsOf.slice(5).replace('-','月')+'日'],['本周净增目标',target,'12月14日—20日'],['周末累计目标',cum,'月目标达成 '+(rate||'—')]];
    const body='<div class="weekly-review-meeting d14-plan" data-weekly-saved-plan><span class="weekly-review-kicker">'+intro+'</span><div class="weekly-review-goals">'+cards.map(([l,v,n])=>'<article><span>'+escape(l)+'</span><strong>'+escape(v)+'</strong><small>'+escape(n)+'</small></article>').join('')+'</div>'+[note,...explanation.split(/\n+/)].filter(Boolean).map(s=>'<p>'+escape(s)+'</p>').join('')+rows+'</div>';
    return helpers.block(nav[3][0],goal,body)+helpers.block(nav[4][0],strategy,'<div class="weekly-review-meeting d14-strategy">'+helpers.strategyHtml(m.strategy)+'</div>');
  }
  root.WBDec14={id,plan,nav,render};
})(typeof window==='object'?window:globalThis);
