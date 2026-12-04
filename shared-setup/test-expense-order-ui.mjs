/* Exercise the dialog handlers and real batch model with in-memory purchase rows. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
for(const file of ['core','expense-order','expense-order-ui'])vm.runInContext(readFileSync(new URL('../operations/'+file+'.js',import.meta.url),'utf8'),sandbox,{filename:file+'.js'});
const context={month:'2026-11',region:'测试区',store:'测试店'};
const row=(id,fields={})=>({...context,source:'system',houseId:id,expenseId:id,project:'测试楼盘',room:'房'+id,group:'A组',advisor:'模拟顾问',quantity:1,...fields});
const proofPath=context.month+'/'+context.region+'/'+context.store+'/proofs/mock.png';
const file={name:'order.png'};
class Target{
  props={};listeners={};dataset={};classList={add(){},remove(){}};value='';disabled=false;hidden=false;readOnly=false;checked=false;
  querySelector(s){return this.props[s]??=new Target();}
  querySelectorAll(s){return this.props[s]??=[];}
  addEventListener(ev,fn){(this.listeners[ev]??=[]).push(fn);}
  removeEventListener(ev,fn){this.listeners[ev]=(this.listeners[ev]||[]).filter(x=>x!==fn);}
  async fire(ev,target=this){for(const fn of this.listeners[ev]||[])await fn({target,preventDefault(){},stopPropagation(){}});}
  getAttribute(k){return k==='data-order-id'?this.id:null;}
  hasAttribute(k){return k==='data-order-id'&&!!this.id;}
}
function fixture(records,{withProof=true,pauseAt='',scope=context}={}){
  const host=new Target(),form=new Target();form.elements=Object.fromEntries(['payer','orderReceipt','unitPrice','orderNote','search'].map(x=>[x,new Target()]));
  host.props['#gift-order-form']=form;let markup='',refreshes=0,uploaded=0,closed=0,failAt=pauseAt;const calls=[],notices=[];
  host.close=()=>{closed++;void host.fire('close');};
  sandbox.WBGiftOrderUI.open({context:scope,rows:records,items:[],dialog(html){markup=html;return host;},notify(v){notices.push(v);},refresh(){refreshes++;},assertCurrent(){},
    core:sandbox.WBExpenseOrder,proofs:{file:()=>withProof?file:null,clear(){},field(){return '<div data-proof-preview></div>';}},
    async upload(given){uploaded++;assert.equal(given,file);return {path:proofPath,name:'付款截图'};},
    async save(id,b){calls.push([id,b]);if(failAt===id){failAt='';throw Error('模拟网络失败');}return {key:context.month+'|expense|'+context.store+'|'+id,updated_at:'now',payload:b};}
  });
  return {markup,calls,notices,form,host,get counts(){return {closed,refreshes,uploaded};},pick:async(id,val=true)=>{const c=new Target();c.id=id;c.checked=val;await form.fire('change',c);},send:()=>form.fire('submit')};
}
const a=fixture([row('r1',{quantity:2,priceCents:1200}),row('r2'),row('r3',{payer:'另一人'}),row('foreign',{store:'另一门店'}),row('void',{voided:true})],{pauseAt:'r2'});
assert.match(a.markup,/同一订单批量填写/);assert.doesNotMatch(a.form.querySelector('[data-order-list]').innerHTML,/foreign|房void/);assert.match(a.form.querySelector('[data-order-list]').innerHTML,/2份 · ¥12.00/);
a.form.elements.payer.value='付款甲';await a.form.fire('change',a.form.elements.payer);
assert.match(a.form.querySelector('[data-order-list]').innerHTML,/已有其他付款人/);
a.form.elements.search.value='测试楼盘';await a.form.fire('input',a.form.elements.search);
await a.form.querySelector('[data-select-visible]').fire('click');
assert.match(a.form.querySelector('[data-order-count]').textContent,/2条 · 3份/);
a.form.elements.unitPrice.value='19.5';a.form.elements.orderNote.value='统一采购';
await a.send();assert.equal(a.counts.uploaded,1);assert.equal(a.counts.closed,0);assert.equal(a.form.querySelector('[data-order-done]').hidden,false);
assert.match(a.form.querySelector('[data-order-error]').textContent,/已保存1条，剩余1条/);
await a.send();assert.deepEqual(a.counts,{uploaded:1,closed:1,refreshes:1});assert.deepEqual(a.calls.map(x=>x[0]),['r1','r2','r2']);assert.equal(a.calls[0][1].priceCents,1200);assert.equal(a.calls[2][1].priceCents,1950);assert.equal(a.calls[2][1].proofPath,proofPath);
const b=fixture([row('seed',{payer:'顾问甲',proofPath,proofName:'订单1.png'}),row('next'),row('other',{payer:'顾问乙'})],{withProof:false});
b.form.elements.orderReceipt.value='1';await b.form.fire('change',b.form.elements.orderReceipt);
assert.equal(b.form.elements.payer.value,'顾问甲');assert.equal(b.form.elements.payer.readOnly,true);assert.equal(b.form.querySelector('[data-order-new]').hidden,true);
assert.equal(b.form.querySelector('[data-order-used]').querySelector('button').dataset.path,proofPath);
await b.pick('next');await b.send();assert.deepEqual(b.counts,{uploaded:0,closed:1,refreshes:1});assert.equal(b.calls[0][1].proofPath,proofPath);assert.equal(b.calls[0][1].payer,'顾问甲');assert.match(b.calls[0][1].payerNote,/同一订单/);assert.equal(b.calls[0][1].pricePending,true);
assert.throws(()=>fixture([], {scope:{...context,month:'2026-12'}}),/11月/);
console.log('PASS bulk order UI: scoped rows, search/select, existing payer/receipt, optional prices, missing-price draft, per-line quantity, single upload, partial retry, and refresh.');
