/* Frozen 13 December baseline. Use the saved weekly plan whenever available. */
(function(root){
  'use strict';
  const sections=root.WBDec14Sections,W=root.WBCompanyWeekPlan;
  const id='2026-12-14', end='2026-12-20', source=sections.basis();
  const metrics=new Map(source.map(s=>[s.store,s]));
  const strategyText=`一、定量目标
12月目标300套，截至13日已见99套，剩余18天还差201套。按剩余天数测算，本周约需净增78套，会上确定挑战80套。
上周净增42套，本周需多38套。4家零净增门店本周目标合计18套，其余14家需从42套提升到62套。
按房源去重，12月20日月累计减去13日月累计即本周净增。本月已见的房源再见只增加次数。

二、本周核心举措
优先面见有成交机会的业主。通过《向上向前》城市报告讲清市场变化，结合圣诞及冬季伴手礼表达心意，进一步了解业主的出售计划、价格预期和看房条件，为选房、报盘和客户匹配提供依据。

1. 抓住新挂牌契机，优先面见重点房源业主
策略制定依据｜截至12月13日，11—12月新挂牌在售188套，本月已见26套，面见率13.83%，约为其他在售房源的2.04倍（73／1,079，6.77%）。其中新挂牌TOP已见11／35套，面见率31.43%。
上周新增｜对比12月6日和13日的月累计名单，新增43套，其中新挂牌10套、存量TOP 20套、其他房源13套。另有1套退出统计，净增42套。存量TOP贡献最多。
本周机会｜新挂牌未见162套，其中24套为TOP。另有246套存量TOP未见，两类去重合计408套。房源数量只代表可邀约范围，实际能见多少还要看各店已约情况。
核心落地动作｜项目组按店拆分未见房源，标出新挂牌中的24套TOP。BP与店总、店经理结合客户出价、带看反馈，确认新挂牌和存量TOP中本周优先面见的房源。
参考张珍组近15天新增3套全部面见的做法，谁新增、谁邀约，经理共同面见。BP每天更新未见清单，跟进各店差距。
本周效果检核｜分新挂牌、存量TOP、其他房源看本周各新增几套，再扣除退出统计的套数。24套新挂牌TOP单独看进度，计入新挂牌一次。同步看面谈后有多少套明确了出售动机、价格预期或看房条件。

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
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function breakdown(payload,view,plain){
    const result=W.validateAllocation(payload.allocation,payload.target,payload.calculation);
    if(!result)return plain?'该版周计划未保存完整的单店目标。':'<p>该版周计划未保存完整的单店目标。</p>';
    const region=view.region||view.name, store=view.store||view.name, all=view.scope==='company';
    const stores=result.stores.filter(s=>all||(view.scope==='region'?s.region===region:s.store===store));
    if(!stores.length)return plain?'当前门店不在本周面见范围内。':'<p>当前门店不在本周面见范围内。</p>';
    const sum=(list,field)=>list.reduce((n,x)=>n+x[field],0);
    const detail=s=>({...metrics.get(s.store),...s});
    const rollup=(list,label)=>Object.fromEntries([['name',label],...['monthlyTarget','monthlyMet','remainingGap','weeklyTarget','priorGain','nov','dec','top','otherTop'].map(k=>[k,sum(list,k)])]);
    const assigned=stores.map(detail);
    const totals=rollup(assigned,all?'18店合计':view.name);
    const regions=result.regions.filter(r=>assigned.some(s=>r.region===s.region)).map(r=>rollup(assigned.filter(s=>s.region===r.region),r.region));
    const targets=r=>[r.name||(all?r.region+' · ':'')+r.store,r.monthlyTarget,r.monthlyMet,r.remainingGap,r.priorGain,r.weeklyTarget,r.monthlyMet+r.weeklyTarget,r.nov+r.dec,r.top,r.otherTop];
    function table(title,list,label){
      const heads=[label,'月目标','12/13累计','月缺口','上周净增','本周净增目标','周末累计目标','新挂牌未见','其中TOP','存量TOP未见'];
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
      const extra=sum(two,'weeklyTarget')-sum(two,'priorGain'),increase=totals.weeklyTarget-totals.priorGain;
      list.push(note('陆家嘴、花木两区上周合计净增'+sum(two,'priorGain')+'套，本周需净增'+sum(two,'weeklyTarget')+'套。'+
        (extra>0&&increase>0?'全司比上周要多见的'+increase+'套中，有'+extra+'套来自这两个大区。':'')+'重点关注陆家嘴旗舰店和御翠园店的进展。'));
    }
    const opp='截至12月13日，'+(all?'全司':totals.name)+'11月新挂牌未见'+totals.nov+'套，12月新挂牌未见'+totals.dec+'套，合计'+(totals.nov+totals.dec)+'套。其中'+totals.top+'套为TOP房源，已计入新挂牌未见总数。另有'+totals.otherTop+'套存量TOP未见，两类合计'+(totals.nov+totals.dec+totals.otherTop)+'套。';
    list.push(note(opp));
    const shortage=assigned.filter(r=>r.nov+r.dec<r.weeklyTarget);
    if(shortage.length)list.push(note('按12月13日的清单，即使见完本店所有未见的新挂牌房源，'+shortage.map(r=>r.store+'还差'+(r.weeklyTarget-r.nov-r.dec)+'套（存量TOP未见'+r.otherTop+'套）').join('，')+'。可结合客户出价、带看反馈确认补充房源。'));
    list.push(table((all?'18家门店':totals.name)+'周目标 · 单位为套',assigned,all?'大区 · 门店':'门店'));
    return list.join(plain?'\n\n':'');
  }
  root.WBDec14={id,plan,breakdown};
})(typeof window==='object'?window:globalThis);
