import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const M=createRequire(import.meta.url)('../operations/core.js');
const all=M.storeCatalog,eligible=all.filter(s=>s.ownerApplicable);
const store='黄浦滨江店',month='2026-12',rules=M.unifiedExpenseRules(month,store),expense=(priceCents,quantity=1,more={})=>({priceCents,quantity,payer:'垫付款人',advisor:'顾问甲',manager:'经理甲',proofPath:'receipt',month,store,...more});
const head={storeHead:'店总甲',regionHead:'本区负责人'},amt=(l,n)=>l.balances.find(b=>b.name===n)?.amount||0;
assert.equal(eligible.length,18);
for(const s of all.filter(s=>!s.ownerApplicable))assert.equal(M.unifiedExpenseRules(month,s.store),null);
for(const [m,s] of [['bad',store],['2026-13',store],[month,'未知门店']])assert.equal(M.unifiedExpenseRules(m,s),null);
assert.equal(M.unifiedExpenseRules('2026-03',store).version,'gift-unified-v1','month selector can opt into unified rules for verified historical months');
const budgets=eligible.map(s=>M.unifiedExpenseRules(month,s.store));
assert.deepEqual(budgets.filter(r=>r.regionContribution===13888).map(r=>r.allocationStore).sort(),['新天地一店','复兴香园店'].sort());
assert.equal(budgets.filter(r=>r.regionContribution===13889).length,16);
assert.equal(budgets.reduce((sum,r)=>sum+r.regionContribution,0),5*50000);
for(const s of [...eligible].reverse()){
  const r=M.unifiedExpenseRules(month,s.store);assert.equal(r.storeContribution,10000);
  const l=M.ledger([],r,head);assert.equal(l.closingRegion,r.regionContribution);assert.equal(l.closingStore,10000);
  assert.equal(amt(l,'本区负责人'),0,'no personal regional charge');assert.equal(amt(l,M.regionPoolAccount),-r.regionContribution);
}
for(const [price,qty,adv,mgr,eligibleCents,excess] of [[3000,1,300,500,3000,0],[4125,2,600,1000,6000,2250],[1000,3,900,1500,3000,0],[400,2,600,200,800,0],[100,3,300,0,300,0]]){
  const l=M.ledger([expense(price,qty)],rules,{storeHead:'店总甲'});
  assert.equal(l.missing,0,'no per-store regional head required');
  assert.equal(l.actual,price*qty);assert.equal(l.eligibleCents,eligibleCents);assert.equal(l.externalExcess,excess);
  assert.equal(l.advisor,adv);assert.equal(l.manager,mgr);assert.equal(l.extraStore,0);
  assert.equal(l.lines[0].amountCents,price*qty);assert.equal(l.lines[0].eligibleCents,eligibleCents);assert.equal(l.lines[0].externalExcess,excess);
  assert.equal(amt(l,'垫付款人'),eligibleCents);assert.equal(amt(l,'顾问甲'),-adv||0);assert.equal(amt(l,'经理甲'),-mgr||0);assert.equal(amt(l,'店总甲'),-10000);
  assert.equal(l.advisor+l.manager+l.store+l.region+l.company,eligibleCents);
  assert.equal(l.actual,eligibleCents+excess);
}
const pool=M.ledger([expense(4200,18)],rules,{...head,openingStore:3150});
assert.equal(pool.storeConsumed,13150);assert.equal(pool.regionConsumed,13889);assert.equal(pool.company,12561);
assert.equal(pool.closingStore,0);assert.equal(pool.closingRegion,0);assert.equal(pool.externalExcess,21600);
const mixed=M.ledger([expense(3500,2),expense(1000,1),expense(6000,1,{voided:true}),expense(undefined)],rules,head);
assert.equal(mixed.actual,8000);assert.equal(mixed.externalExcess,1000);assert.equal(mixed.eligibleCents,7000);assert.equal(mixed.missing,1);
const legacy=M.ledger([expense(4200,1)],{cap:3000,advisor:300,manager:500,storeContribution:0,regionContribution:0,extraWeights:[1,1,1]},head);
assert.equal(legacy.advisor,700);assert.equal(legacy.manager,900);assert.equal(legacy.extraStore,400);assert.equal(amt(legacy,'垫付款人'),4200);assert.equal(legacy.externalExcess,undefined);
assert(!('eligibleCents' in legacy.lines[0]));
console.log('PASS: 18 fixed quotas reconcile to 2,500 yuan; external excess, capped cash, fixed people rates, monthly pools and legacy ledger remain distinct.');
