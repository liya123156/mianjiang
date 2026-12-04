/* Private, synthetic examples. Run the shipped ledger and table/text renderers, never a live account. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=file=>fs.readFileSync(new URL('../operations/'+file,import.meta.url),'utf8');
const x={window:null,console,Intl},ui=src('ui.js');x.window=x;vm.createContext(x);vm.runInContext(src('core.js'),x);
const names=['unifiedGiftLedger','expenseSummaryPanel','financePersonRows','expenseCount','unifiedLedgerText','ledgerText','cashPanel'];
for(const name of names){
 const start=ui.indexOf(' function '+name+'(');assert.notEqual(start,-1);
 const end=ui.slice(start+1).search(/\n (?:async )?function /)+start+1;
 vm.runInContext(ui.slice(start,end),x);
}
const M=x.WBModel,store='新天地一店',month='2026-12',region='黄浦大区',r=M.unifiedExpenseRules(month,store),e={month,region,store,expenseId:'TEST',priceCents:4000,quantity:2,payer:'垫付甲',advisor:'顾问乙',manager:'经理丙',proofPath:'test'};
const head={storeHead:'店总丁',regionHead:'大区总戊',openingStore:1200,openingRegion:0},l=M.ledger([e],r,head);
const cashItems=[{payload:{type:'receive',name:M.regionPoolAccount,amount:10000,date:'2026-12-03'}},{payload:{type:'receive',name:'顾问乙',amount:100,date:'2026-12-04'}},{payload:{type:'refund',name:'垫付甲',amount:3000,date:'2026-12-04'}}];
const f={ledger:l,rules:r,scope:{store,region},head,expenses:[e],cashItems,cash:M.cashSettlement(l,cashItems.map(x=>x.payload)),confirmed:true};
Object.assign(x,{M,state:{finance:f},currentMonth:month,root:x,scope:()=>f.scope,title:()=>store,block:(_,title,body)=>title+body,money:c=>(Number(c||0)/100).toFixed(2),E:String,chinaToday:()=>month+'-04',WBProofs:{field:()=>''}});
assert.equal(l.eligibleCents,6000);assert.equal(l.externalExcess,2000);
const rows=x.financePersonRows(f),payer=rows.find(p=>p.name==='垫付甲');assert.equal(payer.advance,6000);assert.equal(payer.amount,3000);assert(!rows.some(p=>p.name===M.regionPoolAccount||p.name===head.regionHead));
const text=x.ledgerText();assert(text.includes('统一核销60.00元｜超额自行记账20.00元'));assert(text.includes('上期结余12.00元＋本月额度100.00元'));assert(text.includes('个人已收1.00元，个人已返30.00元'));assert(text.includes('公共款已收100.00元'));assert(text.includes('本月分到本店138.88元'));assert(!text.includes('戊'));assert(!text.includes('应补缴138.88'));
const panel=x.expenseSummaryPanel([f]);assert(panel.includes('超额自行记账'));assert(panel.includes('¥20.00'));assert(panel.includes('本月额度 ¥138.88'));assert(panel.includes('本月额度 ¥100.00'));
const cash=x.cashPanel();assert(cash.includes('姓名／账户'));assert(cash.includes('大区总公共额度'));assert(cash.includes('2026-12-03'));
const vals=[{type:'receive',name:'大区总戊',amount:500,date:'2026-12-02'}];
const history={...f,cashItems:vals.map(payload=>({payload})),cash:M.cashSettlement(l,vals)};x.state.finance=history;assert(x.ledgerText().includes('大区总戊｜原姓名收款记录请核对用途'));assert(!x.ledgerText().includes('戊（大区总）：应返还'));
console.log('PASS: eligible reimbursement, out-of-pocket excess, store/pool quotas and cash, regional head history, online summary and text/image content.');
