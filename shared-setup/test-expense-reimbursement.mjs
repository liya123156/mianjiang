import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url),M=require('../operations/core.js');

for(const [priceCents,quantity,expected] of [[1850,1,1850],[3000,1,3000],[4730,1,3000],[1850,3,5550],[3000,3,9000],[4730,3,9000]]){
  assert.equal(M.expenseReimbursement({priceCents,quantity}),expected);
}
assert.equal(M.expenseAmount({priceCents:4730,quantity:3}),14190,'actual cost remains uncapped');
assert.equal(M.expenseReimbursement({priceCents:1850}),1850,'legacy records retain the existing one-gift default');
for(const priceCents of [undefined,null,'',0,-1,NaN,Infinity,true,1.5]){
  assert.ok(Number.isNaN(M.expenseReimbursement({priceCents,quantity:2})),'missing or invalid prices are not zero reimbursements');
}
for(const quantity of [0,-1,1.5,NaN,Infinity,true,'invalid',Number.MAX_SAFE_INTEGER]){
  assert.ok(Number.isNaN(M.expenseReimbursement({priceCents:4730,quantity})),'invalid quantities cannot produce a reimbursable amount');
}
assert.ok(Number.isNaN(M.expenseReimbursement()),'a missing record has no confirmed reimbursable amount');

// Report callers exclude voided entries and retain a separate pending count.
const records=[{priceCents:1850,quantity:2},{priceCents:4730,quantity:3},{priceCents:4730,quantity:10,voided:true},{quantity:1}];
let total=0,pending=0;
for(const entry of records.filter(entry=>!entry.voided)){
  const amount=M.expenseReimbursement(entry);
  if(Number.isFinite(amount))total+=amount;else pending++;
}
assert.equal(total,12700);assert.equal(pending,1);

const rules={cap:3000,advisor:300,manager:500,storeContribution:0,regionContribution:0,extraWeights:[1,1,1]},head={storeHead:'店总'};
const expense={priceCents:4730,quantity:3,payer:'垫付款人',advisor:'顾问',manager:'经理',proofPath:'proof'};
const ledger=M.ledger([expense],rules,head);
assert.equal(ledger.actual,14190,'ledger still allocates actual cost under its existing rules');
assert.equal(ledger.balances.find(row=>row.name==='垫付款人').amount,14190,'cash settlement preserves the actual advance');
assert.equal(ledger.advisor+ledger.manager+ledger.store+ledger.region+ledger.company,14190);

const candidate=M.expenseCandidates([{'房源编号':'H1','大区':'黄浦大区','门店':'黄浦滨江店','店组':'A组','细分在售户数':1,'本月是否送礼物':1}],'2026-11')[0];
assert.equal(M.expenseQuantity(candidate),1,'binary import flags retain their existing one-gift default');
assert.equal(M.expenseQuantity({...candidate,quantity:3}),3,'BP-entered quantity remains authoritative');
console.log('PASS reimbursement amount: per-gift 30-yuan cap, quantity multiplication, pending invalid values, caller-side void filtering and unchanged actual ledger/cash/import behavior.');
