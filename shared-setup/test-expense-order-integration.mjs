import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const js=name=>fs.readFileSync(new URL('../operations/'+name+'.js',import.meta.url),'utf8');
const ui=js('ui'),html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const scope={region:'测试大区',store:'测试门店'},month='2026-11',member={role:'store'};
const selected={...scope},db={reader:member,periods:[],items:[]},calls=[];let props;
const w={window:null,console,TextEncoder,scope:()=>selected,data:()=>db,canManageExpense:()=>true,
 currentMonth:month,currentMode:'expense',C:{member,uploadProof:async()=>{throw Error('unexpected upload')},saveItem:async(...args)=>{calls.push(args); return {key:[args[0],'expense',args[4],args[2]].join('|'),payload:args[5],updated_at:'fresh'};}},
 notify:()=>{},refresh(){},dialog(){},WBGiftOrderUI:{open:v=>{props=v}},WBProofs:{},state:{finance:{scope,expenses:[],locked:false}}};
w.window=w;w.root=w;vm.createContext(w);
vm.runInContext(js('core')+'\n'+js('expense-order')+'\nconst M=WBModel;',w);
vm.runInContext(ui.slice(ui.indexOf(' function assertExpenseContext(context)'),ui.indexOf(' function openExpense(record)')),w);
const saved=(id,extra={})=>({expenseId:id,houseId:id,recordType:'gift',source:'system',month,...scope,quantity:1,project:'测试项目',room:id,advisor:'顾问',manager:'经理',...extra});
const record=saved('1',{payer:'付款人',proofPath:month+'/测试大区/测试门店/file.png',proofName:'凭证.png',priceCents:1500,note:'旧备注'});
const itemKey=id=>[month,'expense',scope.store,id].join('|');
db.items.push({key:itemKey('1'),month,...scope,kind:'expense',payload:record,updated_at:'earlier'});
w.state.finance.expenses.push(record,saved('2',{quantity:2}),saved('3',{priceCents:2300}),saved('4',{voided:true}),saved('elsewhere',{store:'其他门店'}));
w.openExpenseOrder();assert.deepEqual(Array.from(props.rows,e=>e.expenseId),['1','2','3']);assert.equal(props.rows[0].expectedUpdatedAt,'earlier');assert.equal(props.rows[1].expectedUpdatedAt,null);assert.equal(calls.length,0);
const b=w.WBExpenseOrder.prepare({scope:props.context,rows:props.rows,items:props.items,ids:['1','2','3'],payer:'付款人',note:'同一订单统一采购',proofPath:record.proofPath});
const result=await w.WBExpenseOrder.run(b,props);assert(result.complete,result.error);assert.equal(calls.length,3);assert.equal(calls[0][6],'earlier');assert.equal(calls[1][6],null);assert.equal(calls[0][5].note,'旧备注');assert.equal(calls[0][5].priceCents,1500);assert.equal(calls[1][5].quantity,2);assert.equal(calls[1][5].pricePending,true);assert.equal(calls[2][5].priceCents,2300);
assert(calls.every(v=>v[0]===month&&v[3]===scope.region&&v[4]===scope.store&&v[5].proofPath===record.proofPath&&v[5].payerNote.includes('同一订单统一采购')));
db.periods.push({...scope,locked:true});assert.throws(()=>props.assertCurrent());db.periods=[];
w.currentMonth='2026-12';assert.throws(()=>w.openExpenseOrder());w.currentMonth=month;w.C.member=null;assert.throws(()=>props.assertCurrent());
assert(html.indexOf('src="operations/expense-order.js')<html.indexOf('src="operations/expense-order-ui.js'));assert(html.indexOf('src="operations/expense-order-ui.js')<html.indexOf('src="operations/ui.js'));
console.log('PASS November store table integration: scope, lock, identity, receipt reuse, unpriced rows, row integrity and optimistic versions.');
