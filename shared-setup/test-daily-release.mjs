import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
globalThis.window=globalThis;
for(const file of ['core','quality-feed','quality-rules','quality','daily-copy','daily-model'])require('../operations/'+file+'.js');
const {store,region}=WBModel.storeCatalog[0],group=store+'A组';
const h=(id,met,date,tag)=>({'房源编号':id,'大区':region,'门店':store,'店组':group,'维护人姓名':'测试顾问','全月成交':0,'房间号':'测试房号'+id,'细分在售户数':1,'本月是否面见':met,'门店top户数':tag,'户型top户数':tag,'房源新增时间':date});
const plan={status:'confirmed',recordType:'company-week-plan',periodStart:'2026-12-21',periodEnd:'2026-12-27',sourceAsOf:'2026-12-20',target:5,allocation:{stores:[{store,region,monthlyMet:1,weeklyTarget:5}]},strategyText:'新挂牌'};
const view={scope:'store',region,store,name:store}, options={month:'2026-12',today:'2026-12-21',private:true,goals:{[store]:10}};
const d={imports:[{as_of:'2026-12-20',created_at:'v1'}],housing:[h('a',1,'2026-11-01',0),h('b',0,'2026-12-08',1),h('c',0,'2026-09-05',1)],meetings:[],items:[{payload:plan}],snapshots:[{as_of:'2026-12-20',store,region,payload:{metIds:['a'],groups:[{group,met:1}]}}]};
const make=()=>WBDailyBrief.make(d,view,options);
const x=make();assert.equal(x.m.week,5);assert.equal(x.m.gain,null);assert.equal(x.m.opps,2);assert.equal(x.m.ntop,1);assert.equal(x.items.length,2);assert.equal(x.m.top,2);assert.equal(x.m.ua,2);assert.equal(x.m.ub,2);
assert.match(x.message,/本周进度｜待更新/);assert.ok(!x.message.includes('测试房号'));assert.ok(!x.message.includes('张珍'));
assert.equal(WBDailyBrief.make(d,view,{...options,private:false}).items.length,0);
d.imports[0].as_of='2026-12-21';options.today='2026-12-22';
d.meetings=[{'房源编号':'a','面见时间':'2026-12-10'},{'房源编号':'a','面见时间':'2026-12-21'}];
assert.equal(make().m.times,2);assert.equal(make().m.gain,0);
d.housing[1]['本月是否面见']=1;assert.equal(make().m.gain,1);assert.equal(make().m.newTop,1);assert.equal(make().m.newFresh,1);assert.equal(make().m.opps,1);
const weekLine=m=>m.message.split('\n').filter(s=>s.startsWith('本周目标｜'));
assert.deepEqual(weekLine(make()),['本周目标｜净增5套　　本周进度｜净增1套（达成20%）']);
const {status,...projection}=plan;
const projected={...d,items:[],companyWeekPlans:[{payload:projection}]};
const fromPublic=()=>WBDailyBrief.make(projected,view,options);
assert.equal(fromPublic().m.week,null);
globalThis.WBDec14={plan:{payload:{...plan,periodStart:'2026-12-14',periodEnd:'2026-12-20'}}};
assert.equal(fromPublic().m.week,null);
globalThis.WBDec14={plan:{payload:plan}};
assert.deepEqual(weekLine(fromPublic()),weekLine(make()));
assert.equal(WBDailyBrief.make({...d,items:[{payload:{...plan,status:'draft'}}]},view,options).m.week,null);
assert.equal(WBDailyBrief.make({...d,items:[{payload:{...projection,target:7}}]},view,options).m.week,null);
delete globalThis.WBDec14;
d.housing[0]['细分在售户数']=0;assert.equal(make().m.gain,0);
d.snapshots=[];d.items=[];assert.equal(make().m.gain,null);assert.equal(make().m.week,null);
delete d.housing[2]['房源新增时间'];assert.equal(make().hasListing,false);assert.equal(make().m.ndec,null);
console.log('OK · cross-week reset, scope, deduplication, overlap, exit, repeats, missing goals and snapshots');

// An incomplete Friday import must not be compared with a full previous week.
const previous={...plan,periodStart:'2026-12-14',periodEnd:'2026-12-20',sourceAsOf:'2026-12-13',target:8,
 allocation:{stores:[{store,region,monthlyMet:2,weeklyTarget:8}]}};
const fri={imports:[{as_of:'2026-12-18',created_at:'test'}],items:[{payload:previous}],snapshots:[
 {as_of:'2026-12-13',store,region,payload:{met:2,groups:[{group,met:2}]}}],
 housing:[h('p',1,'2026-11-12',1),h('q',1,'2026-12-01',0),h('s',1,'2026-12-10',1),h('t',0,'2026-12-02',1),{...h('off',1,'2026-11-20',0),'细分在售户数':0}],
 meetings:[['p',7],['p',10],['p',14],['p',16],['q',12],['s',18],['off',15]].map(([key,day])=>({'房源编号':key,'面见时间':'2026-12-'+String(day).padStart(2,'0')}))};
const mon={...options,today:'2026-12-21'},company={scope:'company'};
const scopeModel=(v,input=fri,o=mon)=>WBDailyBrief.make(input,v,o);
const checked=scopeModel(view),week=checked.reviewWeek;
assert.equal(checked.m.week,null);assert.equal(checked.m.gain,null);
assert.equal(week.weekStart,'2026-12-14');assert.equal(week.weekEnd,'2026-12-20');
assert.equal(week.m.week,8);assert.equal(week.m.gain,1);assert.equal(week.groups[0].gain,1);
assert.equal(checked.listingReview.beforeEnd,'2026-12-11');
assert.deepEqual(checked.listingReview.rows.map(r=>[r.before.met,r.before.first,r.last.met,r.last.first]),[[1,1,1,0],[0,0,1,1]]);
const all=scopeModel(company);
assert.equal(all.m.week,100);assert.equal(all.reviewWeek.m.week,8);assert.equal(all.m.gain,null);
assert.match(all.message,/12月25日/);assert.match(all.message,/本周目标｜净增100套/);
assert.equal(scopeModel(company,{...fri,items:[{payload:plan}]}).m.week,5);
assert.equal(scopeModel(company,{...fri,items:[{payload:{...plan,status:'draft'}}]}).m.week,null);
assert.equal(scopeModel(company,{...fri,meetings:[]}).listingReview,null);
assert.equal(scopeModel(company,fri,{...mon,private:false}).listingReview,undefined);
const later=as_of=>({...fri,imports:[{as_of,created_at:'next'}]});
assert.equal(scopeModel(view,later('2026-12-20')).listingReview.rows[1].before.met,1);
assert.equal(scopeModel(view,later('2026-12-21')).reviewWeek,undefined);
assert.equal(scopeModel(company,fri,{...mon,today:'2026-12-28'}).m.week,null);
assert.equal(scopeModel(company,fri,{...mon,today:'2026-12-28'}).reviewWeek,undefined);
console.log('OK · Monday table, Christmas target, partial comparison, firsts, exits, rollover');
