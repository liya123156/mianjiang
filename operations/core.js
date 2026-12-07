/* Shared business calculations. Amounts are integer cents; monthly history is immutable. */
(function(root){
  'use strict';
  const text=v=>String(v??'').trim(), number=v=>Number.isFinite(Number(v))?Number(v):0;
  const groupBenchmarkMinimum=5;
  function uuid(){if(root.crypto.randomUUID)return root.crypto.randomUUID();const b=root.crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;return [...b].map((n,i)=>([4,6,8,10].includes(i)?'-':'')+n.toString(16).padStart(2,'0')).join('');}
  const flag=v=>v===true||['1','是','true'].includes(text(v).toLowerCase());
  const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0), unique=a=>[...new Set(a)], pct=(n,d)=>d?`${(n/d*100).toFixed(2)}%`:'—';
  function canonicalStore(value){const s=text(value).normalize('NFKC').replace(/\s/g,'');if(s==='徐汇二店')return '徐汇一店';if(/^hmall中心店$/i.test(s))return 'Hmall中心店';if(/^hmall旗舰店$/i.test(s))return 'Hmall旗舰店';return s;}
  const storeCatalog=[
    ['花木大区','仁恒河滨城店'],['花木大区','碧云店'],['花木大区','御翠园店'],['花木大区','浦东别墅旗舰店'],
    ['陆家嘴大区','星河湾店'],['陆家嘴大区','陆家嘴金融中心店'],['陆家嘴大区','陆家嘴旗舰店'],['陆家嘴大区','陆家嘴滨江店'],['陆家嘴大区','顶级豪宅部'],
    ['徐汇大区','嘉御庭公馆店'],['徐汇大区','尚海湾店'],['徐汇大区','徐汇滨江店'],['徐汇大区','徐汇一店',false],
    ['滨江古北大区','融创滨江壹号院店'],['滨江古北大区','长宁古北店'],['滨江古北大区','Hmall中心店',false],['滨江古北大区','Hmall旗舰店',false],
    ['黄浦大区','黄浦滨江店'],['黄浦大区','新天地一店'],['黄浦大区','新天地二店'],['黄浦大区','复兴香园店']
  ].map(([region,store,ownerApplicable=true])=>Object.freeze({region,store,ownerApplicable}));
  const catalogByStore=new Map(storeCatalog.map(s=>[s.store,s]));
  const canonicalGroup=value=>text(value).replace(/^徐汇二店/,'徐汇一店');
  // Organization order is independent of import order and performance rankings.
  const organizationCollator=new Intl.Collator('zh-CN',{numeric:true,sensitivity:'base'});
  const orderText=value=>text(value).normalize('NFKC').replace(/\s/g,'').toUpperCase();
  const regionOrder=new Map(unique(storeCatalog.map(s=>s.region)).map((name,i)=>[name,i]));
  const storeOrder=new Map(storeCatalog.map((s,i)=>[s.store,i]));
  const compareText=(a,b)=>organizationCollator.compare(orderText(a),orderText(b))||text(a).localeCompare(text(b),'zh-CN');
  const compareRegion=(a,b)=>(regionOrder.get(text(a))??Infinity)-(regionOrder.get(text(b))??Infinity)||compareText(a,b);
  const compareStore=(a,b)=>(storeOrder.get(canonicalStore(a))??Infinity)-(storeOrder.get(canonicalStore(b))??Infinity)||compareText(a,b);
  function compareGroup(a,b){
    const code=value=>orderText(canonicalGroup(value)).match(/([A-Z]+|\d+)组?$/)?.[1]||'';
    const ac=code(a),bc=code(b);
    return ac&&bc?organizationCollator.compare(ac,bc)||compareText(a,b):ac?-1:bc?1:compareText(a,b);
  }
  function sortRegions(regions){return (regions||[]).map(r=>({...r,stores:[...(r.stores||[])].sort(compareStore)})).sort((a,b)=>compareRegion(a.name,b.name));}
  function compareOrganizationRows(a,b){
    for(const [level,key,compare] of [['company','region',compareRegion],['region','store',compareStore],['store','group',compareGroup],['group','name',compareText]]){
      if(a._level===level||b._level===level)return a._level===b._level?0:a._level===level?-1:1;
      const result=compare(a[key],b[key]);if(result)return result;
    }
    return 0;
  }
  function orderProgress(block){
    if(!block||block.variant!=='progress')return block;
    const ordered={...block,rows:[...(block.rows||[])].sort(compareOrganizationRows)};
    if(block.tabs)ordered.tabs=block.tabs.map(tab=>({...tab,rows:[...(tab.rows||[])].sort(compareOrganizationRows)}));
    return ordered;
  }
  function customerRow(r){const store=canonicalStore(r.store??r['店面']??r['门店']),aggregateOnly=r.aggregateOnly===true;return {region:text(r.region??r['大区'])||catalogByStore.get(store)?.region||'',store,group:aggregateOnly?'':canonicalGroup(r.group??r['店组'])||'未分组',name:aggregateOnly?'':text(r.name??r['客源维护人'])||'未填写',count:number(r.count??r['[A] 客户面见']??r['[A]客户面见']??r['客户面见次数']),aggregateOnly};}
  function customerInScope(rows,scope={}){return rows.filter(r=>(!scope.region||r.region===scope.region)&&(!scope.store||r.store===canonicalStore(scope.store))&&(!scope.group||r.group===canonicalGroup(scope.group)));}
  const columns=[['region','大区'],['store','店面'],['group','店组'],['name','姓名'],['target','目标套数'],['target_rate','目标面见率'],['stock','在售套数'],['met','面见量'],['met_count','面见次数'],['met_rate','面见率'],['gift','面见送礼物数量'],['gift_rate','面见送礼物覆盖率'],['store_top_stock','在售套数'],['store_top_met','面见量'],['store_top_met_count','面见次数'],['store_top_rate','面见率'],['unit_top_stock','在售套数'],['unit_top_met','面见量'],['unit_top_met_count','面见次数'],['unit_top_rate','面见率']].map(([key,label])=>({key,label}));
  const accompanimentDefinitions=Object.freeze([
    Object.freeze({prefix:'store_top_head',topField:'门店top户数',companionField:'本月最近一次面见是否店总陪同',role:'店总',topLabel:'门店TOP'}),
    Object.freeze({prefix:'unit_top_manager',topField:'户型top户数',companionField:'本月最近一次面见是否店经理陪同',role:'店经理',topLabel:'户型TOP'})
  ]);
  const accompanimentNote='按本月最近一次面见是否陪同统计，按房源编号去重；陪同面见率＝陪同面见套数÷对应TOP已面见套数。两类TOP分别展示，不能直接相加。';
  const accompanimentColumns=definition=>[['met','陪同面见套数'],['share','陪同面见率']].map(([suffix,label])=>({key:definition.prefix+'_'+suffix,label,role:definition.role}));
  function progressColumns(month){return columns.flatMap(column=>[column,...(month==='2026-11'&&column.key==='store_top_rate'?accompanimentColumns(accompanimentDefinitions[0]):month==='2026-11'&&column.key==='unit_top_rate'?accompanimentColumns(accompanimentDefinitions[1]):[])]);}
  const groups=month=>[{label:`${Number(month.slice(5))}月目标制定`,keys:['target','target_rate'],tone:'target'},{label:'全盘（月度进展）',keys:['stock','met','met_count','met_rate','gift','gift_rate'],tone:'whole'},{label:month==='2026-11'?'门店TOP业主（月度进展 · 店总陪同）':'门店Top业主（月度进展）',keys:['store_top_stock','store_top_met','store_top_met_count','store_top_rate',...(month==='2026-11'?accompanimentColumns(accompanimentDefinitions[0]).map(column=>column.key):[])],tone:'store-top'},{label:month==='2026-11'?'户型TOP业主（月度进展 · 店经理陪同）':'户型Top业主（月度进展）',keys:['unit_top_stock','unit_top_met','unit_top_met_count','unit_top_rate',...(month==='2026-11'?accompanimentColumns(accompanimentDefinitions[1]).map(column=>column.key):[])],tone:'unit-top'}];
  function active(rows){return rows.filter(r=>flag(r['细分在售户数']??r['在售户数']));}
  function inScope(rows,scope){return rows.filter(r=>(!scope.region||r['大区']===scope.region)&&(!scope.store||canonicalStore(r['门店'])===canonicalStore(scope.store))&&(!scope.group||canonicalGroup(r['店组'])===canonicalGroup(scope.group)));}
  function accompanimentFlag(value){
    const normalized=text(value).normalize('NFKC').toLowerCase();
    if(value===true||['1','是','true'].includes(normalized))return true;
    if(value===false||['0','否','false'].includes(normalized))return false;
    return null;
  }
  function accompanimentMetrics(rows){
    const houses=new Map();
    active(rows).forEach((row,index)=>{
      const id=text(row['房源编号']).normalize('NFKC').replace(/[\s\u00a0]/g,'');
      // Missing IDs cannot be safely merged into a single property or confirmed as distinct visits.
      const key=id||'@@missing-'+index;
      if(!houses.has(key))houses.set(key,{identified:!!id,rows:[]});
      houses.get(key).rows.push(row);
    });
    const result={};
    for(const definition of accompanimentDefinitions){
      const prefix=definition.prefix,eligible=[...houses.values()].filter(house=>house.rows.some(row=>flag(row[definition.topField])));
      let confirmed=0,pending=0,metBase=0;
      for(const house of eligible){
        const metRows=house.rows.filter(row=>flag(row[definition.topField])&&flag(row['本月是否面见']));
        if(!metRows.length)continue;
        metBase++;
        const states=metRows.map(row=>accompanimentFlag(row[definition.companionField]));
        const eligibilityConflict=house.rows.some(row=>!flag(row[definition.topField])||!flag(row['本月是否面见']));
        if(!house.identified||eligibilityConflict||states.includes(null)||new Set(states).size!==1)pending++;
        else if(states[0])confirmed++;
      }
      result[prefix+'_confirmed']=confirmed;result[prefix+'_pending']=pending;
      result[prefix+'_met_confirmed']=confirmed;result[prefix+'_met_pending']=pending;
      result[prefix+'_stock']=eligible.length;result[prefix+'_met_base']=metBase;
      result[prefix+'_met']=pending?'待核实（已确认'+confirmed+'套）':confirmed;
      result[prefix+'_rate']=eligible.length?(pending?'待核实':pct(confirmed,eligible.length)):'—';
      result[prefix+'_share']=metBase?(pending?'待核实':pct(confirmed,metBase)):'—';
    }
    return result;
  }
  function metrics(rows,meetings=[]){
    const a=active(rows), met=a.filter(r=>flag(r['本月是否面见'])), gift=met.filter(r=>flag(r['本月是否送礼物']));
    const top=a.filter(r=>flag(r['门店top户数'])),unit=a.filter(r=>flag(r['户型top户数']));
    const houseKey=value=>text(value).replace(/[\s\u00a0]/g,'');
    const eventCounts=new Map();for(const r of meetings||[]){const id=houseKey(r['房源编号']);if(id)eventCounts.set(id,(eventCounts.get(id)||0)+1);}
    // Reconcile each property before aggregation. When the base table marks a property as met
    // but has no separate event detail, the base-table count is exactly one.
    function counts(houses,key){let confirmed=0,pending=0;for(const r of houses){const n=eventCounts.get(houseKey(r['房源编号']))||0;confirmed+=n;if(!n&&flag(r['本月是否面见']))pending++;}return {[key]:confirmed+pending,[key+'_confirmed']:confirmed,[key+'_pending']:pending};}
    return {stock:a.length,met:met.length,...counts(a,'met_count'),gift:gift.length,met_rate:pct(met.length,a.length),gift_rate:pct(gift.length,met.length),store_top_stock:top.length,store_top_met:top.filter(r=>flag(r['本月是否面见'])).length,...counts(top,'store_top_met_count'),store_top_rate:pct(top.filter(r=>flag(r['本月是否面见'])).length,top.length),unit_top_stock:unit.length,unit_top_met:unit.filter(r=>flag(r['本月是否面见'])).length,...counts(unit,'unit_top_met_count'),unit_top_rate:pct(unit.filter(r=>flag(r['本月是否面见'])).length,unit.length),...accompanimentMetrics(a),metIds:met.map(r=>text(r['房源编号'])),giftIds:gift.map(r=>text(r['房源编号']))};
  }
  function meetingCountValue(row,key){return row?.[key];}
  function meetingCountLabel(row,key){return row?.[key]==='/'?'':'按底表面见次数合计';}
  function target(rows,level,name,goals){
    if(level==='store')return goals[name]!=null&&Number.isFinite(Number(goals[name]))?Number(goals[name]):null;
    if(level==='group'||level==='advisor')return null;
    const stores=unique(active(rows).map(r=>r['门店']));
    return stores.length&&stores.every(s=>goals[s]!=null)?sum(stores,s=>number(goals[s])):null;
  }
  function companyGoal(month,explicit){
    if(month!=='2026-12')return null;
    return [explicit,root.WBDecemberTargets?.companyTarget].find(value=>Number.isSafeInteger(value)&&value>=0)??null;
  }
  function table(rows,scope,goals,month,meetings=[],options={}){
    scope={...scope,store:scope.store?canonicalStore(scope.store):''};
    const includeAllLevels=options.includeAllLevels===true;
    const customerEnabled=options.showCustomer===true&&(month==='2026-11'||options.customerImported===true||(options.customerRows||[]).length>0);
    const cityReport=options.showCityReport===true&&month===root.WBCityReportDecember?.month?root.WBCityReportDecember:null;
    const planningRows=month==='2026-12'?(options.goalBasisRows||root.WBDecemberTargets?.stores):null;
    const catalog=(options.storeCatalog||(customerEnabled?storeCatalog:planningRows||[])).map(s=>({...s,store:canonicalStore(s.store),ownerApplicable:s.ownerApplicable??catalogByStore.get(canonicalStore(s.store))?.ownerApplicable??true}));
    const storeScope={...scope,group:''},selectedCatalog=customerInScope(catalog,storeScope),allCustomerRows=customerEnabled?(options.customerRows||[]).map(customerRow):[],customerRows=customerInScope(allCustomerRows,scope),customerImported=customerEnabled&&options.customerImported===true;
    const aggregateRows=customerInScope(allCustomerRows,storeScope).filter(r=>r.aggregateOnly);
    const normalized=rows.map(r=>({...r,'门店':canonicalStore(r['门店']),'店组':canonicalGroup(r['店组'])}));
    const scoped=inScope(normalized,scope).filter(r=>catalogByStore.get(r['门店'])?.ownerApplicable!==false), output=[];
    function add(g,c,level,name,identity){
      const m=metrics(g,meetings),applicable=!(customerEnabled&&identity.store!=='/'&&catalogByStore.get(identity.store)?.ownerApplicable===false);
      let t=target(g,level,name,goals),targetStock=m.stock;
      if(planningRows&&['company','region','store'].includes(level)){
        const planned=planningRows.filter(s=>level==='company'||(level==='region'?s.region===name:s.store===name));
        if(planned.length){
          t=planned.every(s=>goals[s.store]!=null)?sum(planned,s=>number(goals[s.store])):null;
          targetStock=sum(planned,s=>s.stock);
        }
      }
      if(level==='company')t=companyGoal(month,options.companyTarget)??t;
      const row={...identity,...m,target:t??'—',target_rate:t==null?'—':pct(t,targetStock),_level:level,_target:t,_ownerApplicable:applicable,_tone:level==='company'||level==='region'?'purple':''};
      if(level==='group'||level==='advisor')row.manager=root.WBManagerDirectory?.lookup(identity)||'待补充';
      if(!applicable){for(const column of progressColumns(month).slice(4))row[column.key]='/';row._target=null;for(const key of ['met_count','store_top_met_count','unit_top_met_count']){row[key+'_confirmed']=0;row[key+'_pending']=0;}for(const definition of accompanimentDefinitions){for(const suffix of ['met','rate','share'])row[definition.prefix+'_'+suffix]='/';for(const suffix of ['confirmed','pending','met_confirmed','met_pending','stock','met_base'])row[definition.prefix+'_'+suffix]=0;}}
      if(customerEnabled){
        const hasAggregate=aggregateRows.some(r=>level==='company'||(level==='region'?r.region===identity.region:r.store===identity.store));
        const unavailable=hasAggregate&&(!!scope.group||level==='group'||level==='advisor');
        row._customerDetailAvailable=!hasAggregate;
        row._customerCountUnavailable=unavailable;
        row.customer_count=customerImported?(unavailable?'—':sum(c,r=>r.count)):'待导入';
      }
      if(cityReport)row.city_report_count=cityReport.count(level,identity);
      output.push(row);
    }
    if(!scope.region&&!scope.store)add(scoped,customerRows,'company','全司',{region:'全司',store:'/',group:'/',name:'—'});
    const regions=unique([...active(scoped).map(r=>r['大区']),...selectedCatalog.map(r=>r.region),...customerRows.map(r=>r.region)]).filter(Boolean).sort(compareRegion);
    for(const region of regions){const r=scoped.filter(x=>x['大区']===region),cr=customerRows.filter(x=>x.region===region),rc=selectedCatalog.filter(x=>x.region===region);if(!scope.store)add(r,cr,'region',region,{region,store:'/',group:'/',name:'—'});
      for(const store of unique([...active(r).map(x=>x['门店']),...rc.map(x=>x.store),...cr.map(x=>x.store)]).sort(compareStore)){
        const s=r.filter(x=>x['门店']===store),cs=cr.filter(x=>x.store===store);add(s,cs,'store',store,{region,store,group:'/',name:'—'});
        if(scope.region||scope.store||includeAllLevels)for(const group of unique([...active(s).map(x=>x['店组']),...cs.filter(x=>!x.aggregateOnly).map(x=>x.group)]).sort(compareGroup)){
          if(scope.group&&group!==canonicalGroup(scope.group))continue;
          const g=s.filter(x=>x['店组']===group),cg=cs.filter(x=>!x.aggregateOnly&&x.group===group);add(g,cg,'group',group,{region,store,group,name:'—'});
          if(scope.store||includeAllLevels)for(const name of unique([...active(g).map(x=>x['维护人姓名']),...cg.map(x=>x.name)]).sort(compareText)){add(g.filter(x=>x['维护人姓名']===name),cg.filter(x=>x.name===name),'advisor',name,{region,store,group,name});}
        }
      }
    }
    const monthlyColumns=progressColumns(month),baseColumns=customerEnabled?[...monthlyColumns,{key:'customer_count',label:'本月累计次数'}]:monthlyColumns;
    if(cityReport)baseColumns.push({key:'city_report_count',label:'累计送出（份）'});
    const tableColumns=output.some(row=>row._level==='group'||row._level==='advisor')?[...baseColumns.slice(0,3),{key:'manager',label:'经理'},...baseColumns.slice(3)]:baseColumns;
    const columnGroups=groups(month);if(customerEnabled)columnGroups.push({label:'客户面见',keys:['customer_count'],tone:'customer'});
    if(cityReport)columnGroups.push({label:cityReport.headerForStore(scope.store),keys:['city_report_count'],tone:'city-report'});
    return {...(cityReport?{subtitle:cityReport.subtitle,note:cityReport.note(scope)}:{}),type:'table',variant:'progress',title:`${scope.store||scope.region||'全司'}面见及礼物进展`,columns:tableColumns,columnGroups,rows:output};
  }
  const rankedRates={met_rate:['met','stock'],store_top_rate:['store_top_met','store_top_stock'],unit_top_rate:['unit_top_met','unit_top_stock']};
  const rateRankStoreKey=row=>JSON.stringify([text(row.region),text(row.store)]);
  function rateRankCounts(row,key){
    const fields=rankedRates[key];if(!fields||row?._level!=='store'||!text(row.store))return null;
    const raw=fields.map(field=>row[field]);
    if(raw.some(value=>value==null||typeof value==='boolean'||text(value)===''))return null;
    const [count,base]=raw.map(Number);
    return Number.isFinite(count)&&Number.isFinite(base)&&count>=0&&base>0?{count,base}:null;
  }
  // Keep display percentages untouched. Compare original counts across all company stores,
  // so rounded percentages and the currently selected organization cannot change the ranks.
  function withRateRanks(block,companyRows=[]){
    if(!block)return block;
    const ranks=new Map(),stores=(companyRows||[]).filter(row=>row._level==='store');
    const compare=(a,b)=>a.count*b.base-b.count*a.base;
    for(const key of Object.keys(rankedRates)){
      const eligible=stores.map(row=>({row,counts:rateRankCounts(row,key)})).filter(entry=>entry.counts);
      if(eligible.length<2)continue;
      let lowest=eligible[0].counts,highest=lowest;
      for(const {counts} of eligible){if(compare(counts,lowest)<0)lowest=counts;if(compare(counts,highest)>0)highest=counts;}
      if(compare(lowest,highest)===0)continue;
      for(const {row,counts} of eligible){
        const rank=compare(counts,highest)===0?'highest':compare(counts,lowest)===0?'lowest':'';
        if(rank){const id=rateRankStoreKey(row),marks=ranks.get(id)||{};marks[key]=rank;ranks.set(id,marks);}
      }
    }
    return {...block,rows:(block.rows||[]).map(row=>({...row,_rateRanks:row._level==='store'?{...(ranks.get(rateRankStoreKey(row))||{})}:{}}))};
  }
  function rateRankSymbol(row,key){const rank=row?._level==='store'?row._rateRanks?.[key]:null;return rank==='highest'?'👍':rank==='lowest'?'❗':'';}
  function rateRankLabel(row,key){const rank=row?._level==='store'?row._rateRanks?.[key]:null;return rank==='highest'?'全司单店最高（含并列）':rank==='lowest'?'全司单店最低（含并列）':'';}
  function snapshot(rows,goals,asOf){return unique(active(rows).map(r=>r['门店'])).sort(compareStore).map(store=>{const g=rows.filter(r=>r['门店']===store);return {region:g[0]['大区'],store,payload:{asOf,...metrics(g),target:goals[store]??null,groups:unique(active(g).map(r=>r['店组'])).sort(compareGroup).map(group=>({group,...metrics(g.filter(r=>r['店组']===group))}))}};});}
  function delta(current,previous){
    if(!previous)return {known:false,newMet:0,newGift:0};
    return {known:true,newMet:current.metIds.filter(id=>!previous.metIds.includes(id)).length,newGift:current.giftIds.filter(id=>!previous.giftIds.includes(id)).length,removedMet:previous.metIds.filter(id=>!current.metIds.includes(id)).length};
  }
  function validateImport(base,meetings,month,asOf,today){
    if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)||!/^\d{4}-\d{2}-\d{2}$/.test(asOf)||asOf.slice(0,7)!==month||asOf>today)throw Error('请选择本月且不晚于今天的数据截止日');
    if(!base.length||base.length>10000)throw Error('底表须包含1—10000条房源记录');
    const ids=new Set();for(const r of base){if(!text(r['房源编号']))throw Error('底表缺少房源编号');if(flag(r['细分在售户数']??r['在售户数'])&&(!text(r['大区'])||!text(r['门店'])||!text(r['店组'])))throw Error('主管理在售房源缺少大区、门店或店组');if(ids.has(text(r['房源编号'])))throw Error('底表房源编号重复，请先核对');ids.add(text(r['房源编号']));
      if(flag(r['本月是否面见'])&&r['面见时间']&&text(r['面见时间']).slice(0,10)>asOf)throw Error('底表面见时间晚于所选截止日，请核对日期');}
    const scopedMeetings=meetings.filter(r=>text(r['面见时间']).slice(0,7)===month);
    if(scopedMeetings.some(r=>text(r['面见时间']).slice(0,10)>asOf))throw Error('面见明细含晚于截止日的记录，请核对');
    return {housing:base.length,inSale:active(base).length,...metrics(base),meetingRecords:scopedMeetings.length};
  }
  function validateCustomerImport(rawRows,month,asOf,today){
    const date=new Date(asOf+'T00:00:00Z');
    if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)||!/^\d{4}-\d{2}-\d{2}$/.test(asOf)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==asOf||asOf.slice(0,7)!==month||asOf>today)throw Error('请选择所选月份内且不晚于今天的数据截止日');
    if(!Array.isArray(rawRows)||!rawRows.length||rawRows.length>20000)throw Error('客户面见原表须包含1—20000条明细记录');
    const header=value=>text(value).normalize('NFKC').replace(/[\s\uFEFF]/g,'').toLowerCase();
    const aliases={store:['店面','门店','store'],group:['店组','group'],name:['客源维护人','客户维护人','name'],count:['[a]客户面见','客户面见','客户面见次数','客户面见总次数','count']};
    const fields={};for(const key of unique(rawRows.flatMap(r=>Object.keys(r||{})))){const h=header(key);for(const field of Object.keys(aliases))if(aliases[field].includes(h)){if(fields[field]&&fields[field]!==key)throw Error('客户原表存在重复的'+({store:'店面',group:'店组',name:'客源维护人',count:'客户面见次数'}[field])+'列，请保留一列');fields[field]=key;}}
    for(const [field,label] of [['store','店面'],['group','店组'],['name','客源维护人'],['count','[A] 客户面见']])if(!fields[field])throw Error('客户原表缺少“'+label+'”列');
    const rows=[];let ignoredSummaryRows=0,ignoredBlankRows=0;
    const summary=value=>/^(?:全司|全部|总计|合计|小计|总合计|grand\s*total)$/i.test(text(value))||/(?:小计|合计)$/.test(text(value));
    for(const [i,r] of rawRows.entries()){
      if(Object.values(r||{}).every(v=>text(v)==='')){ignoredBlankRows++;continue;}
      const store=canonicalStore(r[fields.store]),group=canonicalGroup(r[fields.group]),name=text(r[fields.name]),value=r[fields.count];
      if([store,group,name].some(summary)){ignoredSummaryRows++;continue;}
      const entry=catalogByStore.get(store);if(!entry)throw Error(`第${i+2}行门店“${store||'空白'}”无法匹配21家门店，请核对名称`);
      if(typeof value==='boolean'||text(value)===''||!(/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.0+)?$/).test(text(value)))throw Error(`第${i+2}行客户面见次数须为非负整数`);
      const count=Number(text(value).replace(/,/g,''));if(!Number.isSafeInteger(count)||count<0)throw Error(`第${i+2}行客户面见次数须为非负整数`);if(count>1000000000)throw Error(`第${i+2}行客户面见次数超出有效范围，请核对原表`);
      rows.push({region:entry.region,store,group:group||'未分组',name:name||'未填写',count});
    }
    if(!rows.length)throw Error('客户原表没有可导入的门店明细，请保留明细行（次数可为0）');
    const total=sum(rows,r=>r.count);if(!Number.isSafeInteger(total)||total>20000000000000)throw Error('客户面见合计超出有效整数范围，请核对原表');
    const stores=storeCatalog.map(s=>({region:s.region,store:s.store,count:sum(rows.filter(r=>r.store===s.store),r=>r.count)}));
    return {month,asOf,rows,total,recordCount:rows.length,ignoredSummaryRows,ignoredBlankRows,stores};
  }
  function split(total,weights){const w=sum(weights,x=>x);if(!w)throw Error('超额承担比例合计须大于0');const exact=weights.map(x=>total*x/w),a=exact.map(Math.floor);let remain=total-sum(a,x=>x);const order=exact.map((x,i)=>({i,r:x-a[i]})).sort((x,y)=>y.r-x.r||x.i-y.i);for(let i=0;i<remain;i++)a[order[i].i]++;return a;}
  function expenseId(e={}){return text(e.expenseId)||text(e.houseId)||(text(e.key).includes('|')?text(e.key).split('|').slice(3).join('|'):'')||text(e.id);}
  function expenseQuantity(e={}){
    const raw=e.quantity;
    if(raw==null||text(raw)==='')return 1;
    const value=typeof raw==='boolean'?NaN:Number(raw);
    return Number.isSafeInteger(value)&&value>0?value:NaN;
  }
  function expenseAmount(e={}){
    const unit=typeof e.priceCents==='boolean'?NaN:Number(e.priceCents),quantity=expenseQuantity(e),total=unit*quantity;
    return Number.isSafeInteger(unit)&&unit>0&&Number.isSafeInteger(total)&&total>0?total:NaN;
  }
  function expenseReimbursement(e={}){
    if(!Number.isSafeInteger(expenseAmount(e)))return NaN;
    return Math.min(Number(e.priceCents),3000)*expenseQuantity(e);
  }
  const expenseAddressPart=value=>text(value).normalize('NFKC').replace(/[\s\u00a0]/g,'').toLowerCase();
  const expenseAddress=e=>expenseAddressPart(e.project)&&expenseAddressPart(e.room)?expenseAddressPart(e.project)+'|'+expenseAddressPart(e.room):'';
  function sameExpenseScope(a,b){return (!a.month||!b.month||a.month===b.month)&&(!a.region||!b.region||a.region===b.region)&&(!a.store||!b.store||canonicalStore(a.store)===canonicalStore(b.store));}
  function findExpenseDuplicates(candidate,records=[]){
    const id=expenseId(candidate),house=text(candidate.houseId),address=expenseAddress(candidate);
    return records.filter(e=>!e.voided&&(!id||expenseId(e)!==id)&&sameExpenseScope(candidate,e)&&((house&&text(e.houseId)===house)||((!house||!text(e.houseId))&&address&&expenseAddress(e)===address)));
  }
  const companyAccount='公司（待财务报销）',regionPoolAccount='大区总公共额度';
  // Stable store list, independent of display order and filters. This reconciles
  // the 18 store quotas to exactly five monthly contributions of 500 yuan.
  const reducedRegionQuotaStores=new Set(['新天地一店','复兴香园店']);
  const unifiedGiftRules=Object.freeze({version:'gift-unified-v1',cap:3000,advisor:300,manager:500,storeContribution:10000,regionContribution:13889,extraMode:'external'});
  const fixedGiftRulesFor=allocationStore=>({...unifiedGiftRules,allocationStore,regionContribution:reducedRegionQuotaStores.has(allocationStore)?13888:13889});
  function unifiedExpenseRules(month,store){
    const allocationStore=canonicalStore(store);
    if(!/^20\d{2}-(0[1-9]|1[0-2])$/.test(text(month))||!catalogByStore.get(allocationStore)?.ownerApplicable)return null;
    return fixedGiftRulesFor(allocationStore);
  }
  // Canonical keys only affect calculation; original payer / advisor text stays on each row.
  function expensePersonName(value){
    const name=text(value).normalize('NFKC').replace(/[\s\u00a0]/g,'');
    if(!name||['—','-','/','待补充','待核对','未填写','未分配','未知'].includes(name))return '';
    return name==='公司(待财务报销)'?companyAccount:name;
  }
  function expenseManagerKey(expense={}){
    const month=text(expense.month),region=orderText(expense.region??expense['大区']),store=canonicalStore(expense.store??expense['门店']),group=orderText(canonicalGroup(expense.group??expense['店组'])),manager=expensePersonName(expense.manager);
    if(!/^20\d{2}-(0[1-9]|1[0-2])$/.test(month)||!region||!store||!group||!manager)return '';
    return JSON.stringify(['expense-manager-v1',month,region,store,group,manager]);
  }
  function expensePeople(expense={}){
    const e={...expense},directory=root.WBManagerDirectory,scope={region:text(e.region??e['大区']),store:canonicalStore(e.store??e['门店']),group:text(e.group??e['店组'])};
    const unknown=name=>({name:text(name),role:'待核对',status:expensePersonName(name)?'unknown':'missing',groups:[],matches:[],note:'付款身份待核对'});
    const payerIdentity=directory?.recognize?directory.recognize(e.payer,scope):unknown(e.payer);
    const priorAuto=e.managerSource==='directory'&&expensePersonName(e.manager)===expensePersonName(e.managerDirectoryName);
    const explicitManager=priorAuto?'':expensePersonName(e.manager),managerDirectoryName=directory?.lookup?.(scope)||'';
    const manager=explicitManager?e.manager:managerDirectoryName||'',managerSource=explicitManager?'explicit':managerDirectoryName?'directory':'missing';
    const managerConflict=!!(explicitManager&&managerDirectoryName&&explicitManager!==expensePersonName(managerDirectoryName));
    const confirmationKey=expenseManagerKey({...e,...scope,manager}),managerConflictConfirmed=!!(managerConflict&&confirmationKey&&e.managerConfirmation===confirmationKey);
    const identityIssues=managerConflict&&!managerConflictConfirmed?['已填负责经理与店组名册不一致，请核实当期负责经理后确认']:[];
    return {...e,manager,managerSource,managerDirectoryName,managerConflict,managerConflictConfirmed,identityIssues,payerIdentity,payerRole:payerIdentity.role,payerRoleStatus:payerIdentity.status};
  }
  function ledger(expenses,rules,head={}){
    const unified=rules?.version===unifiedGiftRules.version;
    const r=unified?fixedGiftRulesFor(canonicalStore(rules.allocationStore)):{cap:3000,advisor:300,manager:500,storeContribution:30000,regionContribution:0,extraWeights:[1,1,1],...rules};
    for(const key of ['cap','advisor','manager','storeContribution','regionContribution'])if(!Number.isSafeInteger(r[key])||r[key]<0)throw Error('费用规则须为非负分币整数');
    if(!unified&&(!Array.isArray(r.extraWeights)||r.extraWeights.length!==3||r.extraWeights.some(w=>!Number.isFinite(w)||w<0)||!Number.isFinite(sum(r.extraWeights,w=>w))||sum(r.extraWeights,w=>w)<=0))throw Error('超额承担比例须为非负数且合计大于0');
    const result={actual:0,quantity:0,advisor:0,manager:0,store:0,region:0,company:0,storeConsumed:0,regionConsumed:0,extraStore:0,missing:0,lines:[],balances:[],alerts:[],unassigned:{payer:0,advisor:0,manager:0,storeHead:0,regionHead:0,total:0,balance:0,entries:[]}};
    if(unified){result.version=unifiedGiftRules.version;result.eligibleCents=0;result.externalExcess=0;}
    let remainder=0;
    for(const sourceExpense of expenses){
      if(sourceExpense.voided)continue;
      const e=expensePeople(sourceExpense);
      const price=typeof e.priceCents==='boolean'?NaN:Number(e.priceCents),quantity=expenseQuantity(e),amount=expenseAmount(e);
      if(!Number.isSafeInteger(amount)||amount<=0){result.missing++;continue;}
      const base=Math.min(price,r.cap),a=Math.min(base,r.advisor),m=Math.min(base-a,r.manager);
      const eligibleCents=base*quantity,excess=amount-eligibleCents;
      const extra=unified?[0,0,0]:split(price-base,r.extraWeights);
      if(unified){result.eligibleCents+=eligibleCents;result.externalExcess+=excess;}
      const advisorShare=(a+extra[0])*quantity,managerShare=(m+extra[1])*quantity,extraStoreShare=extra[2]*quantity;
      result.actual+=amount;result.quantity+=quantity;result.advisor+=advisorShare;result.manager+=managerShare;result.extraStore+=extraStoreShare;remainder+=(base-a-m)*quantity;
      if([result.actual,result.quantity,result.advisor,result.manager,result.extraStore,remainder].some(n=>!Number.isSafeInteger(n)))throw Error('费用金额或数量超出有效范围，请核对明细');
      if(!expensePersonName(e.payer)||!expensePersonName(e.manager)||!expensePersonName(e.advisor)||!e.proofPath||e.identityIssues.length)result.missing++;
      for(const issue of e.identityIssues)result.alerts.push((e.project||e.houseId||e.expenseId||'送礼明细')+'：'+issue);
      if(e.duplicateWarning)result.missing++;
      result.lines.push({...e,expenseId:expenseId(e),priceCents:price,quantity,amountCents:amount,...(unified?{eligibleCents,externalExcess:excess}:{}),advisorShare,managerShare,extraStoreShare});
    }
    const openingStore=number(head.openingStore),openingRegion=number(head.openingRegion);
    if(!Number.isSafeInteger(openingStore)||openingStore<0||!Number.isSafeInteger(openingRegion)||openingRegion<0||!Number.isSafeInteger(openingStore+r.storeContribution)||!Number.isSafeInteger(openingRegion+r.regionContribution))throw Error('期初余额须为有效的非负分币整数');
    result.storeConsumed=Math.min(remainder,openingStore+r.storeContribution);
    result.regionConsumed=Math.min(remainder-result.storeConsumed,openingRegion+r.regionContribution);
    result.company=remainder-result.storeConsumed-result.regionConsumed;
    result.store=result.storeConsumed+result.extraStore;result.region=result.regionConsumed;
    result.closingStore=openingStore+r.storeContribution-result.storeConsumed;result.closingRegion=openingRegion+r.regionContribution-result.regionConsumed;
    const balances=new Map(),change=(rawName,v,role,expenseId='')=>{
      if(!v)return;const name=expensePersonName(rawName);
      if(!name){const u=result.unassigned;u[role]+=Math.abs(v);u.total+=Math.abs(v);u.balance+=v;u.entries.push({expenseId,role,amount:v});if([u[role],u.total,u.balance].some(n=>!Number.isSafeInteger(n)))throw Error('待归属金额超出有效范围，请核对明细');return;}
      const next=(balances.get(name)||0)+v;if(!Number.isSafeInteger(next))throw Error('收付款金额超出有效范围，请核对明细');balances.set(name,next);
    };
    result.lines.forEach(e=>{change(e.payer,unified?e.eligibleCents:e.amountCents,'payer',e.expenseId);change(e.advisor,-e.advisorShare,'advisor',e.expenseId);change(e.manager,-e.managerShare,'manager',e.expenseId);});
    change(head.storeHead,-r.storeContribution-result.extraStore,'storeHead');change(unified?regionPoolAccount:head.regionHead,-r.regionContribution,'regionHead');change(companyAccount,-result.company);
    result.balances=[...balances].filter(([,amount])=>amount!==0).map(([name,amount])=>({name,amount}));
    if(!expensePersonName(head.storeHead)||(!unified&&r.regionContribution&&!expensePersonName(head.regionHead)))result.missing++;
    if(result.unassigned.total){result.alerts.push('存在尚未归属到具体人员的付款或分摊金额，请补齐人员后再结账');if(!result.missing)result.missing++;}
    if(result.actual!==result.advisor+result.manager+result.store+result.region+result.company+(unified?result.externalExcess:0))throw Error('费用分摊未对平');
    return result;
  }
  function expenseCandidates(rows,month){return active(rows).filter(r=>flag(r['本月是否送礼物'])&&text(r['房源编号'])).map(r=>({id:month+'|'+r['房源编号'],expenseId:text(r['房源编号']),month,source:'system',houseId:text(r['房源编号']),region:r['大区'],store:canonicalStore(r['门店']),group:r['店组'],advisor:r['维护人姓名'],project:r['分盘']||r['总盘']||'',room:r['房间号']||'',manager:text(r['经理姓名']||r['负责经理']||r['店经理'])})).map(expensePeople);}
  function expenseRecords(rows,items,month,scope={}){
    const saved=(items||[]).filter(x=>x.kind==='expense'&&(!x.month||x.month===month)&&x.payload&&(x.payload.recordType==='gift'||text(x.payload.houseId))).map(x=>({...x.payload,expenseId:expenseId({...x.payload,key:x.key}),month,region:x.region,store:canonicalStore(x.store),key:x.key,updated_at:x.updated_at}));
    const inExpenseScope=e=>(!scope.region||e.region===scope.region)&&(!scope.store||canonicalStore(e.store)===canonicalStore(scope.store));
    const assigned=new Map(saved.filter(e=>text(e.houseId)).map(e=>[text(e.houseId),e]));
    const candidates=expenseCandidates(inScope(rows||[],scope),month).filter(e=>!assigned.has(e.houseId)||inExpenseScope(assigned.get(e.houseId)));
    const output=new Map(candidates.map(e=>[e.expenseId,e]));
    const local=saved.filter(inExpenseScope);
    for(const e of local){
      const id=expenseId(e);if(!id)continue;
      const existing=text(e.houseId)?output.get(text(e.houseId)):output.get(id);
      output.set(id,{...existing,...e,...(Object.prototype.hasOwnProperty.call(e,'manager')?{managerSource:'',managerDirectoryName:''}:{}),retained:!existing});
    }
    // A later import may supply a house ID for an already entered manual gift.
    // Absorb only an unambiguous same-store address candidate; keep the saved ID
    // stable until an explicit server-side link, and never merge two real IDs.
    const unresolved=local.filter(e=>!e.voided&&!text(e.houseId)&&e.source==='manual'&&expenseAddress(e));
    for(const manual of unresolved){
      const matches=candidates.filter(c=>sameExpenseScope(manual,c)&&expenseAddress(c)===expenseAddress(manual));
      const peers=unresolved.filter(e=>sameExpenseScope(e,manual)&&expenseAddress(e)===expenseAddress(manual));
      if(matches.length===1&&peers.length===1&&!assigned.has(matches[0].houseId)){
        const c=matches[0];output.delete(c.expenseId);output.set(expenseId(manual),{...c,...manual,matchedHouseId:c.houseId,houseId:'',retained:false});
      }else if(matches.length||peers.length>1){const current=output.get(expenseId(manual));output.set(expenseId(manual),{...current,duplicateWarning:'同一门店存在相似房源费用，请核实是否重复后再结账。'});}
    }
    return [...output.values()].map(expensePeople);
  }
  function cashSettlement(ledger,entries){
    const balances=new Map();for(const entry of ledger.balances){const name=expensePersonName(entry.name);if(name)balances.set(name,(balances.get(name)||0)+entry.amount);}let received=0,refunded=0,companyReceived=0;
    for(const e of entries.filter(x=>!x.voided)){
      if(!['receive','refund','company'].includes(e.type)||!Number.isInteger(e.amount)||e.amount<=0)throw Error('收付款须填写有效的类型与金额');
      const name=e.type==='company'?companyAccount:expensePersonName(e.name);if(!name)throw Error('收付款须填写姓名');
      const delta=e.type==='refund'?-e.amount:e.amount;balances.set(name,(balances.get(name)||0)+delta);
      if(e.type==='receive')received+=e.amount;else if(e.type==='refund')refunded+=e.amount;else companyReceived+=e.amount;
    }
    return {received,refunded,companyReceived,balances:[...balances].filter(([,amount])=>amount!==0).map(([name,amount])=>({name,amount}))};
  }
  root.WBModel={text,number,flag,pct,unique,canonicalStore,storeCatalog,groupBenchmarkMinimum,compareText,compareRegion,compareStore,compareGroup,sortRegions,orderProgress,active,inScope,metrics,accompanimentDefinitions,accompanimentNote,accompanimentMetrics,meetingCountValue,meetingCountLabel,companyGoal,table,withRateRanks,rateRankSymbol,rateRankLabel,snapshot,delta,validateImport,validateCustomerImport,split,ledger,unifiedExpenseRules,regionPoolAccount,expenseId,expenseQuantity,expenseAmount,expenseReimbursement,expensePersonName,expenseManagerKey,expensePeople,findExpenseDuplicates,expenseCandidates,expenseRecords,cashSettlement,uuid};
  if(typeof module==='object')module.exports=root.WBModel;
})(typeof window==='object'?window:globalThis);

