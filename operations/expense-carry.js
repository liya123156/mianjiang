/* 店总未用额度按本店、同一自然年结转。只读取已锁定账期的已核金额。 */
(function(root){
  'use strict';
  const validMonth=m=>typeof m==='string'&&/^20\d\d-(0[1-9]|1[0-2])$/.test(m);
  function previousMonth(month){
    if(!validMonth(month)||month.endsWith('-01'))return null;
    return month.slice(0,5)+String(Number(month.slice(5))-1).padStart(2,'0');
  }
  const validCents=n=>Number.isSafeInteger(n)&&n>=0;
  const compactName=x=>String(x??'').trim().normalize('NFKC').replace(/\s/g,'');
  function storeName(x){const value=compactName(x);return root.WBModel?.canonicalStore?.(value)??value;}
  // Never retain previous-month transactions, names, receipt paths or other details.
  function compactPeriods(month,periods,items=[],housing=[]){
    if(!validMonth(month)||![periods,items,housing].every(Array.isArray))return {month,available:false,periods:[],pending:[]};
    const locked=new Map(),pending=new Map(),overrides=new Set();
    const key=(r,s)=>JSON.stringify([r,s]);
    function touch(r,s){
      const region=compactName(r),store=storeName(s);if(!region||!store)return;
      const k=key(region,store);if(!locked.has(k))pending.set(k,{region,store});
    }
    for(const p of periods){
      if(p?.month!==month)continue;
      const region=compactName(p.region),store=storeName(p.store);if(!region||!store)continue;
      if(p.locked!==true){touch(region,store);continue;}
      const k=key(region,store);pending.delete(k);locked.set(k,{region,store,
        closingStore:validCents(p.summary?.closingStore)?p.summary.closingStore:null,
        closingRegion:validCents(p.summary?.closingRegion)?p.summary.closingRegion:null
      });
    }
    for(const i of items){
      if(!i||(i.month&&i.month!==month))continue;
      if(i.kind==='expense'&&i.payload?.houseId)overrides.add(String(i.payload.houseId).trim());
      if(i.payload?.voided)continue;
      if(i.kind==='expense'||(i.kind==='rules'&&(i.payload?.id==='monthly'||String(i.key||'').endsWith('|monthly'))))
        touch(i.region,i.store);
    }
    const flag=v=>v===true||['1','是','true'].includes(String(v??'').trim().toLowerCase());
    for(const h of housing){
      if(!h||!flag(h['本月是否送礼物'])||overrides.has(String(h['房源编号']??'').trim()))continue;
      touch(h['大区'],h['门店']);
    }
    return {month,available:true,periods:[...locked.values()],pending:[...pending.values()]};
  }
  function matching(rows,scope){
    const region=compactName(scope?.region),store=storeName(scope?.store);
    if(!region||!store||!Array.isArray(rows))return null;
    return rows.find(p=>p.region===region&&p.store===store)||null;
  }
  function opening(month,scope,savedHead={},snapshot=null){
    const head={...savedHead},prior=previousMonth(month);
    const result=source=>({head,source,previousMonth:prior});
    // An intentional manual zero is just as binding as a positive adjustment.
    if(head.openingStore!=null&&head.openingStore!=='')return result('manual');
    if(validMonth(month)&&!prior)return result('year-start');
    if(!prior||snapshot?.month!==prior||snapshot.available!==true||!Array.isArray(snapshot.periods))return result('unavailable');
    const period=matching(snapshot.periods,scope);
    if(!period)return result(matching(snapshot.pending,scope)?'pending':'none');
    if(!validCents(period.closingStore))return result('unavailable');
    head.openingStore=period.closingStore;
    return result('carried');
  }
  root.WBExpenseCarry=Object.freeze({previousMonth,compactPeriods,opening});
})(typeof window==='undefined'?globalThis:window);
