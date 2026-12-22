/* One source for the preview, review prompt, and all 24 publication scopes.
   No browser storage. Never infer a listing date from a property identifier. */
(function(root){
 'use strict';
 const day=86400000, iso=t=>new Date(t).toISOString().slice(0,10);
 const plus=(date,k)=>iso(Date.parse(date)+k*day);
 const num=n=>n!==''&&n!=null&&Number.isFinite(+n)?+n:null;
 const sum=xs=>xs.length&&xs.every(Number.isFinite)?xs.reduce((a,b)=>a+b,0):null;
 const part=(arr,fn)=>{const out=new Map();for(const r of arr){const key=fn(r);if(!out.has(key))out.set(key,[]);out.get(key).push(r);}return [...out];};
 const dt=v=>{const z=String(v||'').trim().match(/^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})/);return z?z[1]+'-'+z[2].padStart(2,'0')+'-'+z[3].padStart(2,'0'):'';};
 const id=r=>String(r['房源编号']??'').replace(/\s/g,'');
 const grp=r=>r['店组']||'未分组',person=r=>r['维护人姓名']||'未分配';
 const short=(g,s)=>g.startsWith(s)?g.slice(s.length)||g:g;
 const flag=(h,k)=>root.WBModel.flag(h[k]),met=h=>flag(h,'本月是否面见'),a=h=>flag(h,'门店top户数'),b=h=>flag(h,'户型top户数'),top=h=>a(h)||b(h);
 // Anonymous views lack listing dates. Use only matched, closed aggregates for that exact import.
 const closedByImport={
  '2026-12-21|2026-12-22T02:13:10.285269+00:00':{"上海全司":[1227,139,99,123,80,109,27,15],"花木大区":[203,17,13,27,11,26,4,2],"陆家嘴大区":[493,46,38,47,31,43,8,6],"徐汇大区":[181,18,10,9,6,8,3,1],"滨江古北大区":[76,11,9,8,9,7,5,3],"黄浦大区":[274,47,29,32,23,25,7,3],"仁恒河滨城店":[54,3,4,8,4,7,1,1],"碧云店":[33,5,6,6,5,6,3,1],"御翠园店":[52,4,2,5,1,5,0,0],"浦东别墅旗舰店":[64,5,1,8,1,8,0,0],"星河湾店":[130,6,10,10,8,10,1,1],"陆家嘴金融中心店":[78,3,4,11,4,10,3,2],"陆家嘴旗舰店":[96,9,8,11,8,11,2,2],"陆家嘴滨江店":[100,13,7,6,3,5,0,0],"顶级豪宅部":[89,15,9,9,8,7,2,1],"嘉御庭公馆店":[40,1,3,2,2,2,2,0],"尚海湾店":[67,8,2,4,2,3,1,1],"徐汇滨江店":[74,9,5,3,2,3,0,0],"融创滨江壹号院店":[53,9,8,3,8,2,2,0],"长宁古北店":[23,2,1,5,1,5,3,3],"黄浦滨江店":[78,15,12,5,8,1,1,0],"新天地一店":[59,10,5,10,4,10,1,1],"新天地二店":[60,6,6,8,5,7,2,0],"复兴香园店":[77,16,6,9,6,7,3,2]},
  '2026-12-18|2026-12-19T01:00:16.073562+00:00':{'上海全司':[1234,123,102,118,85,105,28]},
  '2026-12-13|2026-12-14T00:58:07.192937+00:00':{"上海全司":[1267,99,107,81,91,71,24],"花木大区":[203,13,14,13,13,12,4],"仁恒河滨城店":[54,2,4,3,4,2,1],"碧云店":[33,4,7,4,6,4,3],"御翠园店":[52,3,2,3,2,3,0],"浦东别墅旗舰店":[64,4,1,3,1,3,0],"陆家嘴大区":[508,33,41,26,35,23,5],"星河湾店":[133,6,10,6,8,6,1],"陆家嘴金融中心店":[80,3,4,3,4,2,2],"陆家嘴旗舰店":[99,6,9,4,9,4,0],"陆家嘴滨江店":[103,9,8,6,4,5,0],"顶级豪宅部":[93,9,10,7,10,6,2],"徐汇大区":[189,13,10,8,6,7,2],"嘉御庭公馆店":[40,1,3,2,2,2,2],"尚海湾店":[70,5,2,3,2,2,0],"徐汇滨江店":[79,7,5,3,2,3,0],"滨江古北大区":[76,7,9,7,9,7,5],"融创滨江壹号院店":[53,6,8,2,8,2,2],"长宁古北店":[23,1,1,5,1,5,3],"黄浦大区":[291,33,33,27,28,22,8],"黄浦滨江店":[86,11,14,6,11,3,2],"新天地一店":[62,7,5,9,4,9,1],"新天地二店":[58,4,7,4,6,4,3],"复兴香园店":[85,11,7,8,7,6,2]},
  '2026-12-15|2026-12-16T01:59:29.76682+00:00':{"上海全司":[1264,112,107,96,91,85,27],"花木大区":[203,15,14,15,13,14,4],"仁恒河滨城店":[55,2,4,4,4,3,1],"碧云店":[34,5,7,5,6,5,3],"御翠园店":[51,3,2,3,2,3,0],"浦东别墅旗舰店":[63,5,1,3,1,3,0],"陆家嘴大区":[507,38,41,33,35,30,8],"星河湾店":[134,6,10,8,8,8,1],"陆家嘴金融中心店":[81,3,4,7,4,6,3],"陆家嘴旗舰店":[99,7,9,5,9,5,2],"陆家嘴滨江店":[103,11,8,6,4,5,0],"顶级豪宅部":[90,11,10,7,10,6,2],"徐汇大区":[185,15,10,8,6,7,2],"嘉御庭公馆店":[40,1,3,2,2,2,2],"尚海湾店":[67,5,2,3,2,2,0],"徐汇滨江店":[78,9,5,3,2,3,0],"滨江古北大区":[76,9,9,8,9,7,5],"融创滨江壹号院店":[53,8,8,3,8,2,2],"长宁古北店":[23,1,1,5,1,5,3],"黄浦大区":[293,35,33,32,28,27,8],"黄浦滨江店":[85,11,14,6,11,3,2],"新天地一店":[64,7,5,11,4,11,1],"新天地二店":[61,5,7,7,6,7,3],"复兴香园店":[83,12,7,8,7,6,2]}
 };
 // Compare the same weekdays in both weeks, on the same current active inventory.
 // A house first met earlier this month contributes coverage, but no new first meeting.
 function listingReview(x,houses,events){
  const last=plus(x.weekStart,-7),before=plus(last,-7),until=x.asOf<x.weekStart?x.asOf:plus(x.weekStart,-1);
  if(before<x.month+'-01'||until<last||!x.hasListing)return null;
  const dates={before,beforeEnd:plus(until,-7),last,until};
  const buckets=[plus(x.month+'-01',-1).slice(0,7),x.month];
  const active=houses.filter(h=>buckets.includes(dt(h['房源新增时间']).slice(0,7)));
  const visits=new Map();
  for(const e of events){
   const k=id(e),date=dt(e['面见时间']);
   if(!k||!date)continue;
   if(!visits.has(k))visits.set(k,[]);
   visits.get(k).push(date);
  }
  if(!active.length||active.some(h=>!id(h)||met(h)!==visits.has(id(h))))return null;
  const rows=buckets.map(month=>{
   const sets=active.filter(h=>dt(h['房源新增时间']).startsWith(month)).map(h=>visits.get(id(h))||[]);
   function period(start,end){
    const seen=sets.filter(ds=>ds.some(d=>d>=start&&d<=end));
    return {met:seen.length,first:seen.filter(ds=>ds.every(d=>d>=start)).length};
   }
   return {month:Number(month.slice(5)),before:period(before,dates.beforeEnd),last:period(last,until)};
  });
  return {...dates,rows};
 }
 function make(d,view,opt={}){
  const M=root.WBModel,src=d.imports?.[0],asOf=dt(src?.as_of),month=opt.month||d.month||asOf.slice(0,7);
  if(!asOf||!asOf.startsWith(month+'-'))throw Error('底表日期与公示月份不一致，请刷新数据');
  const today=opt.today||iso(Date.now()+8*3600000),start=month+'-01',prevKey=plus(start,-1).slice(0,7);
  const curMonth=+month.slice(5),prevMonth=+prevKey.slice(5);
  const pub=today.startsWith(month+'-')&&today>=asOf?today:asOf,phase=new Date(pub).getUTCDay()||7;
  const weekStart=plus(pub,1-phase),weekEnd=plus(weekStart,6),base=plus(weekStart,-1),priorBase=plus(base,-7),baselineOnly=asOf<weekStart;
  const items=d.items||[], allPlans=[...(opt.plans||[]),...(d.companyWeekPlans||[]),...items].filter(r=>r.payload?.recordType==='company-week-plan'&&r.payload.periodStart===weekStart&&r.payload.periodEnd===weekEnd).sort((x,y)=>(Date.parse(y.updated_at)||0)-(Date.parse(x.updated_at)||0));
  // A public copy may omit status. It must never confirm itself or supersede an explicit draft.
  const latest=allPlans[0], frozen=root.WBDec14?.plan?.payload;
  // A saved plan, even a draft or conflicting revision, takes precedence over the publication split.
  const holiday=weekStart==='2026-12-21'&&weekEnd==='2026-12-27';
  const fixed=holiday&&!latest?root.WBDec21?.publicationTargets?.():null;
  const companyOnly=holiday&&!latest&&!fixed;
  const sameVersion=allPlans.filter(r=>r.updated_at===latest.updated_at);
  const marked=sameVersion.filter(r=>Object.hasOwn(r.payload,'status'));
  const saved=marked[0]?.payload;
  const baselinePlan=frozen?.periodStart===weekStart&&frozen.periodEnd===weekEnd?frozen:null;
  const cand=saved||baselinePlan;
  const plan=cand?.status==='confirmed'&&Number.isSafeInteger(cand.target)&&cand.target>=0&&
   marked.every(r=>r.payload.status==='confirmed')&&sameVersion.every(({payload:p})=>
    p.target===cand.target&&(!p.sourceAsOf||p.sourceAsOf===cand.sourceAsOf)&&
    (!p.sourceVersion||p.sourceVersion===cand.sourceVersion))?cand:fixed;
  const alloc=opt.allocation||items.find(r=>r.key===month+'|goals|@@company|allocation-v1')?.payload||(month==='2026-12'?root.WBDecemberTargets:null);
  const goals=opt.goals||items.find(r=>r.key===month+'|goals|@@company|monthly')?.payload||{};
  const months=new Map((alloc?.stores||[]).map(s=>[s.store,s])),weeks=new Map((plan?.allocation?.stores||[]).map(s=>[s.store,s]));
  const scope=view.scope, store=scope==='store'?M.canonicalStore(view.store||view.name):'',region=scope==='company'?'':view.region||M.storeCatalog.find(r=>r.store===store)?.region||view.name;
  const name=store||region||'上海全司', catalog=M.storeCatalog.filter(s=>(!region||s.region===region)&&(!store||s.store===store));
  const enrolled=catalog.filter(s=>s.ownerApplicable!==false),valid=new Set(enrolled.map(s=>s.store));
  const houses=Array.from(new Map(M.active(M.inScope(d.housing,{region,store})).filter(r=>valid.has(M.canonicalStore(r['门店']))).map((r,i)=>[id(r)||'#'+i,r])).values());
  const rowsByStore=new Map(part(houses,r=>M.canonicalStore(r['门店'])));
  const events=(d.meetings||[]).filter(t=>{const t0=dt(t['面见时间']);return !t0||t0>=start&&t0<=asOf});
  const snaps=new Map((d.snapshots||[]).map(r=>[r.as_of+'|'+M.canonicalStore(r.store),r.payload]));
  const previousAsOf=[...new Set((d.snapshots||[]).map(s=>s.as_of))].filter(date=>date>=start&&date<asOf&&enrolled.every(s=>snaps.has(date+'|'+s.store))).sort().pop()||'';
  const listed=h=>dt(h['房源新增时间']),bucket=h=>listed(h).slice(0,7),fresh=h=>[prevKey,month].includes(bucket(h)),opp=h=>!met(h)&&(top(h)||fresh(h));
  const report=opt.report||[root.WBCityReport,root.WBCityReportDecember].find(z=>z?.month===month&&z.date<=today&&z.count);
  const assigned=report?sum(catalog.map(s=>num(report.headerForStore?.(s.store)?.match(/(\d+)份/)?.[1]))):null;
  const snapshot=(date,s)=>snaps.get(date+'|'+s);
  function countOn(date,s,g){
   if(date<start)return 0;
   if(date===base&&plan?.sourceAsOf===date&&!g&&num(weeks.get(s)?.monthlyMet)!=null)return +weeks.get(s).monthlyMet;
   const v=snapshot(date,s),group=g?v?.groups?.find(t=>short(t.group||'',s)===short(g,s)):v;
   return num(group?.met)??group?.metIds?.length??null;
  }
  function row(level,label,hs,rg='',st='',group=''){
   const keys=enrolled.filter(s=>(!rg||s.region===rg)&&(!st||s.store===st)).map(s=>s.store);
   const all=level==='company',personal=level==='person',canGoal=!group;
   const agg=fn=>sum(keys.map(fn)),count=fn=>hs.filter(fn).length,metric=M.metrics(hs,events);
   const achieved=metric.met,prev=personal?null:agg(s=>countOn(base,s,group)),old=personal?null:agg(s=>countOn(priorBase,s,group));
   const target=canGoal?(all?num(alloc?.companyTarget):null)??agg(s=>num(goals[s]??months.get(s)?.target)):null;
   const week=canGoal?(all?num(plan?.target)??(companyOnly?100:null):null)??agg(s=>num(weeks.get(s)?.weeklyTarget)):null;
   const stock=hs.length, ua=count(h=>a(h)&&!met(h)),ub=count(h=>b(h)&&!met(h)),unseen=count(h=>top(h)&&!met(h));
   const rec={level,name:label,region:rg,store:st,group:short(group,st),manager:group?root.WBManagerDirectory?.nameFor({region:rg,store:st,group})||'':'',
    stock,met:achieved,times:metric.met_count,gift:metric.gift,week,target,gain:!baselineOnly&&prev!=null?achieved-prev:null,prior:base>=start&&base<=asOf&&prev!=null&&old!=null?prev-old:null,
    astock:metric.store_top_stock,am:metric.store_top_met,ta:canGoal?agg(s=>num(months.get(s)?.storeTopTarget)):null,
    bstock:metric.unit_top_stock,bm:metric.unit_top_met,tb:canGoal?agg(s=>num(months.get(s)?.unitTopTarget)):null,ua,ub,top:unseen,topMet:count(h=>met(h)&&top(h)),
    sent:report?num(report.count(personal?'advisor':level,{region:rg,store:st,group,name:label})):null,
    delta:null,newTop:null,newFresh:null,priorRevisits:null,priorVisits:null,visitsWeek:null};
   const datesOK=hs.every(h=>listed(h)&&listed(h)<=asOf);
   const cached=!group&&closedByImport[asOf+'|'+src.created_at]?.[label];
   const fallback=cached&&cached[0]===stock&&cached[1]===achieved?cached.slice(2):null;
   const nums=datesOK?[count(h=>bucket(h)===prevKey),count(h=>bucket(h)===month),count(h=>!met(h)&&bucket(h)===prevKey),count(h=>!met(h)&&bucket(h)===month),count(h=>!met(h)&&fresh(h)&&top(h)),count(h=>!met(h)&&bucket(h)===month&&top(h))]:fallback;
   [rec.nov,rec.dec,rec.nnov,rec.ndec,rec.ntop,rec.monthTopUnmet=null]=nums||Array(6).fill(null);
   rec.old=nums?unseen-rec.ntop:null;rec.opps=nums?rec.old+rec.nnov+rec.ndec:null;
   const ids=new Set(hs.map(id)), filtered=events.filter(e=>ids.has(id(e))&&dt(e['面见时间']));
   const priorEvents=filtered.filter(e=>dt(e['面见时间'])>priorBase&&dt(e['面见时间'])<=base);
   if(base>=start&&base<=asOf){rec.priorVisits=priorEvents.length;rec.priorRevisits=priorEvents.filter(e=>filtered.some(t=>id(t)===id(e)&&dt(t['面见时间'])<=priorBase)).length;}
   if(!baselineOnly)rec.visitsWeek=filtered.filter(e=>dt(e['面见时间'])>=weekStart).length;
   if(previousAsOf&&!personal){
    const before=agg(s=>countOn(previousAsOf,s,group));
    if(before!=null)rec.delta=achieved-before;
    const lists=keys.map(s=>snapshot(previousAsOf,s)?.metIds);
    if(lists.every(Array.isArray)){
     const past=new Set(lists.flat().map(String));
     if(!past.size||[...past].some(k=>ids.has(k))){
      rec.newTop=count(h=>met(h)&&!past.has(id(h))&&top(h));
      if(datesOK)rec.newFresh=count(h=>met(h)&&!past.has(id(h))&&fresh(h));
     }
    }
   }
   return rec;
  }
  const stores=enrolled.map(s=>row('store',s.store,rowsByStore.get(s.store)||[],s.region,s.store));
  const regions=scope==='company'?[...new Set(enrolled.map(s=>s.region))].map(r=>row('region',r,houses.filter(h=>h['大区']===r),r)):[];
  const groups=[],staff=[],details=[];
  if(scope!=='company')for(const s of enrolled){
   for(const [g,hs] of part(rowsByStore.get(s.store)||[],grp).sort(([l],[r])=>M.compareGroup(l,r))){
    const shortName=short(g,s.store);groups.push(row('group',shortName,hs,s.region,s.store,g));
    if(store&&opt.private)for(const [who,rs] of part(hs,person).sort(([l],[r])=>l.localeCompare(r,'zh-CN'))){
     staff.push(row('person',who,rs,s.region,s.store,g));
     for(const h of rs.filter(opp).sort((l,r)=>+top(r)-+top(l)||listed(r).localeCompare(listed(l))))details.push({group:shortName,name:who,project:h['分盘']||h['总盘']||'—',room:h['房间号']||'—',date:listed(h),tag:[a(h)&&'门店TOP',b(h)&&'户型TOP',fresh(h)&&Number(bucket(h).slice(5))+'月新挂牌'].filter(Boolean).join(' · ')});
    }
   }
  }
  const m=store?stores[0]:row(scope,name,houses,region);
  if(!m)throw Error('该店不在业主面见范围内');
  const pubQ=items.find(z=>z.payload?.recordType==='public-quality'&&z.payload.asOf===asOf)?.payload.groups?.find(t=>t.scope===scope&&(!store||t.store===store)&&(!region||t.region===region));
  const Q=root.WBQuality, q=opt.private&&Q?Q.summary(Q.records(houses,events,items,month,asOf)):pubQ;
  const quality=q?.total===m.met&&q.counts?q.counts:null;
  const raw=String(plan?.strategyText||''),focus=opt.focus||plan?.dailyFocus||(/新挂牌|新出房/.test(raw)?'双TOP与新挂牌':/出售动机|价格预期|面见质量/.test(raw)?'双TOP与面见质量':/城市报告/.test(raw)?'双TOP与城市报告':'门店TOP与户型TOP');
  const model={scope,name,region,asOf,month,weekStart,weekEnd,curMonth,prevMonth,phase,previousAsOf,baselineOnly,focus,planConfirmed:!!plan&&!fixed,publicationSplit:!!fixed,stale:today>plus(asOf,1),m,regions,stores,groups,staff,items:details,quality,feedback:quality?q.feedback:null,harvest:quality?q.total-q.counts.U:null,assigned,reportAsOf:report?.date||'',hasListing:m.nov!=null};
  model.companyOnly=companyOnly;
  model.holiday=holiday;
  if(holiday&&!opt.focus&&!plan?.dailyFocus)model.focus='抓新挂牌、抓TOP房';
  if(baselineOnly&&asOf>=plus(weekStart,-7)){
   // The current week's cards keep their own target and a pending result.
   // Reuse the previous period's plan and baseline for all three table columns.
   const {weekStart,weekEnd,m,regions,stores,groups}=make(d,view,{...opt,today:asOf,private:false});
   model.reviewWeek={weekStart,weekEnd,asOf,m,regions,stores,groups};
  }
  if(opt.private&&Array.isArray(d.meetings)&&(baselineOnly||holiday))model.listingReview=listingReview(model,houses,events);
  // The public view has no meeting timestamps. Only show checked company totals for this exact import.
  if(!opt.private&&holiday&&scope==='company'&&asOf==='2026-12-18'&&src.created_at==='2026-12-19T01:00:16.073562+00:00'&&
     m.stock===1234&&m.met===123&&m.nnov===85&&m.ndec===105){
   model.listingReview={before:'2026-12-07',beforeEnd:'2026-12-11',last:'2026-12-14',until:asOf,rows:[
    {month:11,before:{met:5,first:3},last:{met:4,first:1}},
    {month:12,before:{met:5,first:4},last:{met:4,first:2}}
   ]};
  }
  return Object.assign(model,root.WBDailyCopy.compose(model));
 }
 root.WBDailyBrief=Object.freeze({make});
})(globalThis);
