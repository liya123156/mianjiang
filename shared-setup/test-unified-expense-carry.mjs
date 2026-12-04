import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const script=file=>readFileSync(new URL('../operations/'+file,import.meta.url),'utf8');
const run=(box,file)=>vm.runInContext(script(file),box,{filename:file});
const scope={region:'花木大区',store:'甲店'},snap={month:'2026-11',...scope,locked:true,summary:{closingStore:7800,closingRegion:2200,lines:[{payer:'敏感字段',proofPath:'not-exported'}]}};
const z={};z.window=z;vm.createContext(z);run(z,'expense-carry.js');const H=z.WBExpenseCarry,compact=H.compactPeriods('2026-11',[snap,{...snap,store:'乙店',locked:false},{...snap,month:'2026-10'}]);
assert.equal(H.previousMonth('2026-12'),'2026-11');assert.equal(H.previousMonth('2027-01'),null);assert.equal(H.previousMonth('2026-13'),null);
assert.deepEqual(JSON.parse(JSON.stringify(compact)),{month:'2026-11',available:true,periods:[{...scope,closingStore:7800,closingRegion:2200}],pending:[{...scope,store:'乙店'}]});
assert.equal(H.opening('2026-12',scope,{},compact).head.openingStore,7800);
assert.equal(H.opening('2026-12',scope,{openingRegion:598},compact).head.openingRegion,598,'大区手录存量不动');
const manual={openingStore:0,note:'手录'};assert.equal(H.opening('2026-12',scope,manual,compact).source,'manual');assert.equal(H.opening('2026-12',scope,manual,compact).head.openingStore,0);
assert.equal(H.opening('2026-12',scope,{openingStore:6500},compact).head.openingStore,6500);
assert.equal(H.opening('2027-01',scope,{},compact).source,'year-start');
assert.equal(H.opening('2026-12',{...scope,region:'其他大区'},{},compact).source,'none');
assert.equal(H.opening('2026-12',{...scope,store:'乙店'},{},compact).source,'pending');
assert.equal(H.opening('2026-12',scope,{},H.compactPeriods('2026-11',null)).source,'unavailable');
const entries=[
 {kind:'expense',...scope,store:'底表店',payload:{recordType:'gift',priceCents:null,houseId:'h1',advisor:'姓名不可留存'}},
 {kind:'expense',...scope,store:'已撤销',payload:{recordType:'gift',houseId:'h2',voided:true}},
 {kind:'expense',...scope,store:'账本店',key:'2026-11|expense|账本店|@@head',payload:{id:'@@head'}},
 {kind:'rules',...scope,store:'规则店',key:'2026-11|rules|规则店|monthly',payload:{storeContribution:10000}},
 {kind:'review',...scope,store:'仅复盘',payload:{description:'ignored'}},
 {kind:'expense',...scope,month:'2026-10',store:'仅十月',payload:{recordType:'gift'}},
 {kind:'expense',...scope,store:'甲店',payload:{recordType:'cash',amount:80}}
];
const stock=['只有系统礼物','已撤销','普通房'].map((store,i)=>({'大区':scope.region,'门店':store,'本月是否送礼物':i===2?'否':'是','房源编号':['h3','h2','h4'][i],'维护人姓名':'姓名不可留存'}));
const flagged=H.compactPeriods('2026-11',[snap],entries,stock);
const source=(store,head={})=>H.opening('2026-12',{...scope,store},head,flagged).source;
for(const store of ['只有系统礼物','底表店','账本店','规则店'])assert.equal(source(store),'pending',store);
for(const store of ['已撤销','普通房','仅复盘','没有期初','仅十月'])assert.equal(source(store),'none',store);
assert.equal(source('甲店'),'carried','已锁快照优先于原始流水');
assert.equal(source('底表店',{openingStore:0}),'manual');
assert.ok(!JSON.stringify(flagged).includes('姓名不可留存'));

assert.equal(H.opening('2026-12',scope,{},H.compactPeriods('2026-11',[{...snap,summary:{}}])).source,'unavailable');
assert.equal(H.opening('2026-12',scope,{},H.compactPeriods('2026-11',[{...snap,summary:{closingStore:0}}])).source,'carried');
assert.equal(H.opening('2026-12',scope,{},H.compactPeriods('2026-10',[])).source,'unavailable');
const calls=[],responses=new Map();let pause,fail=false;
const box={URL,Promise,AbortController,setTimeout,clearTimeout,console,sessionStorage:{getItem(){return null;},setItem(){},removeItem(){}},WORKBENCH_CLOUD:{url:'https://example.supabase.co',anonKey:'a'.repeat(40)}};
box.fetch=async(url,opts)=>{
 const name=url.split('/').pop(),req=JSON.parse(opts.body);calls.push({name,req});
 const wait=responses.get(req.p_args?.p_month);if(name==='wb_code_api'&&req.p_action==='load'&&wait)await wait;
 if(fail&&name==='wb_code_api'&&req.p_args?.p_month==='2026-11')throw Error('offline');
 const r=name==='wb_code_login'?{token:'private',expires_at:Date.now()+1e6,member:{role:'store',...scope}}:name==='wb_public_archives'?[]:name==='wb_code_api'&&req.p_action==='load'?{month:req.p_args.p_month,periods:[snap],items:[]}:name==='wb_public_daily'?{month:req.p_month,periods:[]}:{};return {ok:true,text:async()=>JSON.stringify(r)};
};
box.window=box;vm.createContext(box);run(box,'expense-carry.js');run(box,'cloud.js');const C=box.WBCloud;
const pub=await C.load('2026-12');assert.equal(pub.expenseCarry,null);assert.equal(calls.filter(c=>c.name==='wb_code_api').length,0,'公开状态不请求任何私有账期');
await C.login('1234');
const fresh=await C.load('2026-12');assert.equal(fresh.expenseCarry.periods[0].closingStore,7800);assert.ok(!JSON.stringify(fresh.expenseCarry).includes('敏感字段'));
calls.length=0;await C.load('2027-01');assert.ok(!calls.some(c=>c.req.p_args?.p_month==='2026-12'),'元月不请求上一年');
calls.length=0;responses.set('2026-11',new Promise(r=>{pause=r;}));const one=C.load('2026-12'),two=C.load('2026-12');await Promise.resolve();assert.equal(calls.filter(c=>c.req.p_args?.p_month==='2026-11').length,1);pause();await Promise.all([one,two]);responses.clear();
fail=true;assert.equal((await C.load('2026-12')).expenseCarry.available,false,'区分读取失败和没有余额');fail=false;
responses.set('2026-11',new Promise(r=>{pause=r;}));const former=C.load('2026-12');await C.logout();pause();await assert.rejects(former,/登录状态已变化/);
console.log('PASS: same-store annual carry, manual zero, private scope, data minimization, failed load, deduplication and session change');
