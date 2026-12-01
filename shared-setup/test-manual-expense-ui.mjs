import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';

// Fixture-only integration: no network, real records or cloud writes.
const root=new URL('../',import.meta.url).pathname;
const dialog={innerHTML:'',open:false,showModal(){this.open=true;},close(){this.open=false;}};
const notifications=[],saves=[],uploads=[];let pendingSave=null;
const storeFilter={value:'',dispatchEvent(){const region=x.DATA.regions.find(r=>r.stores.includes(this.value))?.name;x.currentView={scope:'store',name:this.value,store:this.value,region};ui.finance(x.currentView);}};
const x={console,Intl,URL,Date,Set,Map,crypto:webcrypto,Uint8Array,
 document:{addEventListener(){},getElementById(id){return id==='ops-dialog'?dialog:id==='store-filter'?storeFilter:null;},querySelectorAll(){return [];}},
 Event:class {constructor(type){this.type=type;}},
 currentMonth:'2026-11',currentMode:'expense',currentView:{scope:'store',name:'甲店',store:'甲店',region:'一区'},
 DATA:{regions:[{name:'一区',stores:['甲店','乙店']}],views:{}},ARCHIVE:{months:{}},
 notify:message=>notifications.push(message),
 WBProofs:{field:label=>`<label class="wide">${label}<input name="proof" type="file"></label>`,file:form=>form.file||null},
 FormData:class {constructor(form){return new Map(Object.entries(form.values));}}
};
x.window=x;
x.WBCloud={configured:false,member:{role:'store',region:'一区',store:'甲店'},get project(){return this.member?.role==='project';},
 async uploadProof(file,month,region,store){uploads.push({file,month,region,store});return {path:[month,region,store,file.name].join('/'),name:file.name};},
 async saveItem(...args){saves.push(args);if(pendingSave)await pendingSave;}
};
vm.createContext(x);
for(const name of ['core','workflow'])vm.runInContext(fs.readFileSync(root+'operations/'+name+'.js','utf8'),x);
vm.runInContext(fs.readFileSync(root+'operations/ui.js','utf8').replace('root.WBOperations={','root.testUI={finance,financeStoreState,financeScopes,expenseRecordsPanel,expenseSummaryPanel,openExpense,saveExpense,handleSubmit,handleClick,proofOptions,expensePropertyOptions,applyExpenseProperty,expensePropertyInput,expenseMoney,updateExpenseTotal};root.WBOperations={'),x);
const ui=x.testUI,state=x.WBOperations.state,M=x.WBModel;
const d={housing:[],items:[],periods:[],directory:[]};state.cache['2026-11']=d;
let passed=0;const check=(condition,label)=>{assert.ok(condition,label);passed++;console.log('PASS',label);};
const row=(id,payload)=>({key:'2026-11|expense|甲店|'+id,kind:'expense',month:'2026-11',region:'一区',store:'甲店',updated_at:'v1',payload});
const property=(id,store='甲店',gift=0)=>({'房源编号':id,'大区':'一区','门店':store,'分盘':'花园','房间号':'1-101','店组':'甲店A组','维护人姓名':'顾问甲','经理姓名':'经理甲','细分在售户数':1,'本月是否送礼物':gift});
const gift={recordType:'gift',source:'manual',houseId:'',project:'花园',room:'1-101',priceCents:1850,quantity:2,bpVerified:true,verifiedAt:'2026-11-05T04:00:00Z'};
function reset(){d.housing=[];d.items=[];d.periods=[];d.directory=[];delete d.reader;saves.length=0;uploads.length=0;notifications.length=0;pendingSave=null;x.currentMonth='2026-11';x.currentView={scope:'store',name:'甲店',store:'甲店',region:'一区'};x.WBCloud.member={role:'store',region:'一区',store:'甲店'};x.DATA.regions=[{name:'一区',stores:['甲店','乙店']}];state.expenseFilter='all';state.selectedExpense=null;state.expenseContext=null;state.finance=null;ui.finance(x.currentView);}
function form(extra={}){
 const selected=state.selectedExpense||{},values={project:selected.project||'花园',room:selected.room||'1-101',houseId:selected.houseId||'',price:selected.priceCents?String(selected.priceCents/100):'18.50',quantity:String(selected.quantity||1),payer:selected.payer||'',group:selected.group||'',advisor:selected.advisor||'',manager:selected.manager||'',giftDate:selected.giftDate||'',giftName:selected.giftName||'',existingProof:'',paymentStatus:'pending',payerNote:selected.payerNote||'',note:selected.note||'',bpVerified:'on',...extra};
 const duplicate={innerHTML:''},total={textContent:''},reimbursement={textContent:''},propertyStatus={textContent:''},button={disabled:false,isConnected:true};
 return {id:'ops-expense-form',values,dataset:{},elements:Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{value}])),duplicate,total,reimbursement,propertyStatus,button,querySelector(selector){return selector==='#ops-expense-duplicate'?duplicate:selector==='#ops-expense-total'?total:selector==='#ops-expense-reimbursement'?reimbursement:selector==='#ops-expense-property-status'?propertyStatus:button;}};
}
const submit=f=>ui.handleSubmit({target:f,preventDefault(){}});
const click=dataset=>ui.handleClick({target:{closest:()=>({dataset})}});

reset();let html=ui.finance(x.currentView);
check(/data-ops="add-expense" >手动补录送礼明细/.test(html),'authorized empty store has a usable manual-entry button');
ui.openExpense();check(dialog.open&&dialog.innerHTML.includes('BP核实')===false&&/我已核实/.test(dialog.innerHTML),'manual entry clearly requires BP verification');
check(/name="quantity"[^>]*value="1"/.test(dialog.innerHTML)&&/数量为归入本条送礼明细的份数/.test(dialog.innerHTML),'quantity defaults to one with clear attribution guidance');
check(/2026-11/.test(dialog.innerHTML)&&/一区 · 甲店/.test(dialog.innerHTML)&&!/<input name="store"/.test(dialog.innerHTML),'current month and store are fixed form context');
const newId=state.selectedExpense.expenseId;check(/^@@gift:[0-9a-f-]{36}$/.test(newId),'new independent manual line gets a stable UUID before saving');
await submit(form({quantity:'3',giftName:'茶礼'}));let saved=saves.at(-1);
check(saved?.[2]===newId&&saved[5].houseId===''&&saved[5].source==='manual'&&saved[5].recordType==='gift'&&saved[5].bpVerified===true,'manual draft saves stable identity and verified provenance through existing save API');
check(saved[5].quantity===3&&saved[5].priceCents===1850&&saved[5].amountCents===5550,'unit price and quantity produce precise total cents');
check(!saved[5].payer&&!saved[5].proofPath&&notifications.at(-1).includes('待补资料'),'quick draft permits missing names and proof with clear completion reminder');
d.items=[row(newId,saved[5])];html=ui.finance(x.currentView);
check(/<td>3<\/td><td[^>]*>¥18.50<\/td><td[^>]*>¥55.50<\/td>/.test(html)&&state.finance.expenses[0].source==='manual'&&/已核价3份（1条）/.test(x.WBOperations.ledgerText()),'saved manual quantity, unit price and capped total stay visible while actual totals and provenance remain in the ledger');
check(state.finance.ledger.actual===5550&&state.finance.ledger.missing>0,'saved draft is counted in provisional ledger and blocks final settlement');
check(!html.includes('class="kpis"')&&!html.includes('ops-expense-people-summary')&&!html.includes('ops-ledger-grid'),'default store page removes duplicate KPI, people-total and allocation-card displays');
const toolsTag=html.match(/<details[^>]*id="expense-tools"[^>]*>/)?.[0]||'';
check(toolsTag&&!/\sopen(?:[\s=>])/.test(toolsTag)&&html.indexOf('id="expense-summary"')<html.indexOf('id="expense-tools"')&&html.includes('id="ops-ledger-head"')&&html.includes('id="ops-cash-form"'),'necessary ledger settings and cash actions remain under one initially closed management section after the two main tables');
check(!/<table class="ops-expense-table ops-expense-summary">[\s\S]*?<tfoot>/.test(html),'single-store summary does not repeat its one row as another total');
await click({ops:'ledger-detail'});check(dialog.innerHTML.includes('收付款核账明细')&&dialog.innerHTML.includes('实际费用55.50元')&&saves.length===1,'full actual cost and settlement detail remain available on demand without an extra save');

reset();d.housing=[property('H1'),property('OTHER','乙店')];ui.finance(x.currentView);ui.openExpense();
const options=ui.expensePropertyOptions();check(options.length===1&&options[0].houseId==='H1','lookup includes non-gift base property and excludes other stores');
const f=form();f.elements.houseLookup={value:options[0].label};ui.applyExpenseProperty(f);
check(f.elements.houseId.value==='H1'&&f.elements.project.value==='花园'&&f.elements.advisor.value==='顾问甲'&&f.elements.manager.value==='经理甲','property selection brings in address and known responsibility names');
await submit(form({houseId:'H1',payer:'BP',advisor:'顾问甲',manager:'经理甲'}));
check(saves[0][2]==='H1'&&saves[0][5].houseId==='H1','chosen system property uses canonical expense key for future merge');


// Selecting a property must not leave its hidden identity behind after manual edits.
reset();d.housing=[property('H1'),{...property('H2'),'分盘':'别苑','房间号':'2-202'}];ui.finance(x.currentView);ui.openExpense();
let changed=form();changed.elements.houseLookup={value:ui.expensePropertyOptions()[0].label};ui.applyExpenseProperty(changed);
changed.elements.project.value='手填新楼盘';ui.expensePropertyInput(changed,'project');
check(changed.elements.houseId.value===''&&changed.elements.houseLookup.value===''&&!changed.dataset.expenseHouseId&&changed.propertyStatus.textContent.includes('已取消'),'editing autofilled address clears only its automatic identity and explains hand-entry');
check(['group','advisor','manager'].every(key=>changed.elements[key].value===''),'cancelling automatic property association clears unchanged auto-filled allocation people');
changed.values=Object.fromEntries(Object.entries(changed.elements).map(([key,el])=>[key,el.value]));await submit(changed);
check(saves.at(-1)[2].startsWith('@@gift:')&&saves.at(-1)[5].houseId===''&&saves.at(-1)[5].project==='手填新楼盘','edited address saves as independent verified line rather than prior property');
ui.openExpense();changed=form();changed.elements.houseLookup={value:ui.expensePropertyOptions()[0].label};ui.applyExpenseProperty(changed);
changed.elements.houseLookup.value='';ui.applyExpenseProperty(changed);
check(changed.elements.houseId.value===''&&changed.propertyStatus.textContent.includes('已取消'),'clearing property lookup removes the prior auto association');
changed.elements.houseLookup.value=ui.expensePropertyOptions()[0].label;ui.applyExpenseProperty(changed);
changed.elements.houseLookup.value='另一处房源';ui.expensePropertyInput(changed,'houseLookup');
check(changed.elements.houseId.value===''&&!changed.dataset.expenseHouseId,'typing a different lookup cancels the previous association immediately');
changed.elements.houseLookup.value=ui.expensePropertyOptions()[1].label;ui.applyExpenseProperty(changed);
check(changed.elements.houseId.value==='H2'&&changed.elements.project.value==='别苑'&&changed.elements.room.value==='2-202','selecting another property after cancellation autofills the new association normally');
changed.elements.room.value='2-303';ui.expensePropertyInput(changed,'room');
check(changed.elements.houseId.value==='','editing only room number also clears automatic property identity');
changed.elements.houseLookup.value=ui.expensePropertyOptions()[0].label;ui.applyExpenseProperty(changed);
changed.elements.group.value='手填B组';changed.elements.advisor.value='新顾问';changed.elements.manager.value='新经理';
changed.elements.houseId.value='EXPLICIT-ID';ui.expensePropertyInput(changed,'houseId');changed.elements.project.value='明确手填地址';ui.expensePropertyInput(changed,'project');
check(changed.elements.houseId.value==='EXPLICIT-ID'&&!changed.dataset.expenseHouseId&&changed.propertyStatus.textContent.includes('手动填写'),'an explicitly entered property ID survives subsequent manual address edits');
check(changed.elements.group.value==='手填B组'&&changed.elements.advisor.value==='新顾问'&&changed.elements.manager.value==='新经理','cancelling automatic association preserves manually corrected allocation people');
changed.values=Object.fromEntries(Object.entries(changed.elements).map(([key,el])=>[key,el.value]));await submit(changed);
check(saves.at(-1)[2]==='EXPLICIT-ID'&&saves.at(-1)[5].houseId==='EXPLICIT-ID','explicit manual ID still saves canonically');

reset();d.housing=[property('H1','甲店',1)];ui.finance(x.currentView);ui.openExpense();const duplicate=form({houseId:'H1'});duplicate.file={name:'paid.png'};await submit(duplicate);
check(saves.length===0&&uploads.length===0&&duplicate.duplicate.innerHTML.includes('data-expense="H1"'),'existing imported gift redirects to edit before any receipt upload or write');
reset();d.items=[row('@@gift:existing',{...gift,expenseId:'@@gift:existing'})];ui.finance(x.currentView);ui.openExpense();const duplicateManual=form({project:' 花园 ',room:'１－１０１'});await submit(duplicateManual);
check(saves.length===0&&duplicateManual.duplicate.innerHTML.includes('查看／编辑'),'normalized duplicate manual address cannot create another charge');

reset();d.items=[row('@@gift:first',{...gift,expenseId:'@@gift:first'}),row('@@gift:proof',{...gift,expenseId:'@@gift:proof',project:'别苑',proofPath:'2026-11/一区/甲店/paid.png',proofName:'paid.png'})];ui.finance(x.currentView);
const first=state.finance.expenses.find(e=>e.expenseId==='@@gift:first');ui.openExpense(first);
check(ui.proofOptions(first).includes('paid.png'),'unknown-property manual rows can reuse another manual row receipt');
await submit(form({quantity:'2',existingProof:'2026-11/一区/甲店/paid.png'}));saved=saves.at(-1);
check(saved[2]==='@@gift:first'&&saved[5].houseId===''&&saved[5].proofName==='paid.png'&&saved[6]==='v1','manual edit preserves stable identity, receipt reuse and optimistic version');

reset();d.items=[row('@@gift:first',{...gift,expenseId:'@@gift:first'})];d.housing=[property('LATER','甲店',1)];ui.finance(x.currentView);
check(state.finance.expenses.length===1&&state.finance.expenses[0].matchedHouseId==='LATER','later exact system import gives one line');
ui.openExpense(state.finance.expenses[0]);await submit(form());saved=saves.at(-1);
check(saved[2]==='@@gift:first'&&saved[5].houseId===''&&!('matchedHouseId' in saved[5]),'editing matched manual line never rewrites it to a new real-ID key');

reset();d.housing=[property('LEGACY','甲店',1)];d.items=[row('LEGACY',{houseId:'LEGACY',priceCents:7925,payer:'BP',advisor:'顾问甲',manager:'经理甲',proofPath:'proof'})];ui.finance(x.currentView);ui.openExpense(state.finance.expenses[0]);await submit(form());saved=saves.at(-1);
check(saved[2]==='LEGACY'&&saved[5].quantity===1&&saved[5].amountCents===7925&&!saved[5].bpVerified,'legacy imported edit retains one-gift behavior without new manual requirements');

reset();d.housing=[{...property('LEGACY-EMPTY','甲店',1),'分盘':'','房间号':''}];ui.finance(x.currentView);ui.openExpense(state.finance.expenses[0]);
check(!/name="(?:project|room)"[^>]*required/.test(dialog.innerHTML),'legacy system rows with missing addresses do not have required readonly fields');
await submit(form({project:'',room:'',payer:'补录付款人',advisor:'顾问甲',manager:'经理甲'}));saved=saves.at(-1);
check(saved?.[2]==='LEGACY-EMPTY'&&saved[5].project===''&&saved[5].room===''&&saved[5].payer==='补录付款人','legacy system row without address can still supplement payment information');

reset();ui.openExpense();let release;pendingSave=new Promise(resolve=>release=resolve);const concurrent=form();const p=submit(concurrent);await Promise.resolve();await submit(concurrent);
check(saves.length===1&&concurrent.button.disabled,'double submit is blocked while save is pending');release();await p;check(!concurrent.button.disabled&&concurrent.dataset.saving===undefined,'save guard is cleared after completion');

reset();ui.openExpense();x.currentMonth='2026-10';await submit(form());check(saves.length===0&&notifications.at(-1).includes('月份、门店'),'switching month during entry cannot save under another month');
reset();ui.openExpense();x.currentView={scope:'store',store:'乙店',name:'乙店',region:'一区'};await submit(form());check(saves.length===0&&notifications.at(-1).includes('月份、门店'),'switching store during entry cannot misattribute expenses');
reset();ui.openExpense();x.WBCloud.member=null;await submit(form());check(saves.length===0,'signing out invalidates open expense entry');
reset();ui.openExpense();d.periods=[{store:'甲店',locked:true,summary:{...state.finance.ledger,head:state.finance.head,rules:state.finance.rules}}];await submit(form());check(saves.length===0&&notifications.at(-1).includes('已锁定'),'period locked after opening still blocks save');
html=ui.finance(x.currentView);check(/data-ops="add-expense" disabled/.test(html),'locked monthly ledger disables manual entry');
reset();x.WBCloud.member={role:'store',region:'一区',store:'乙店'};html=ui.finance(x.currentView);check(!/data-ops="add-expense" (?!disabled)/.test(html)&&/已授权门店/.test(html),'unauthorized store cannot start entry');

for(const extra of [{quantity:'0'},{quantity:'1.5'},{quantity:'10001'},{price:'0'},{price:'18.555'},{price:'-1'},{bpVerified:''},{project:''},{room:''},{giftDate:'2026-10-31'},{giftDate:'2026-11-31'}]){
 reset();ui.openExpense();await submit(form(extra));check(saves.length===0,'invalid or unverified manual draft is rejected: '+JSON.stringify(extra));
}
reset();ui.openExpense();const uploaded=form({payer:'BP'});uploaded.file={name:'付款截图.png'};await submit(uploaded);check(uploads.length===1&&uploads[0].month==='2026-11'&&uploads[0].store==='甲店'&&saves[0][5].proofName==='付款截图.png','upload or pasted proof saves with current authorized monthly scope');
const totalForm=form({price:'79.25',quantity:'3'});ui.updateExpenseTotal(totalForm);check(totalForm.total.textContent==='¥237.75','live amount preview matches saved cent arithmetic');

// Price, payer and receipt are independent facts. A verified gift can be saved
// before the price is known, then priced or returned to a pending-price state.
reset();ui.openExpense();
check(!/name="price"[^>]*required/.test(dialog.innerHTML)&&/name="payerNote"/.test(dialog.innerHTML),'price is optional and payer notes have their own field');
const pendingDraft=form({price:'',quantity:'3',payer:'BP甲',payerNote:'  统一采购，代伙伴付款  ',note:'  单价等待采购清单核对  '});pendingDraft.file={name:'先保存付款截图.png'};
await submit(pendingDraft);saved=saves.at(-1);const pendingId=saved[2],pendingBody=structuredClone(saved[5]);
check(saved[5].pricePending===true&&!('priceCents' in saved[5])&&!('amountCents' in saved[5])&&saved[5].quantity===3,'unpriced draft stores pending status and quantity without inventing zero-valued money');
check(saved[5].proofName==='先保存付款截图.png'&&saved[5].payer==='BP甲'&&saved[5].payerNote==='统一采购，代伙伴付款'&&saved[5].note==='单价等待采购清单核对','receipt, actual payer, payer note and other note save before price is known');
d.items=[row(pendingId,pendingBody)];html=ui.finance(x.currentView);
check(state.finance.expenses.length===1&&state.finance.ledger.actual===0&&state.finance.ledger.lines.length===0&&state.finance.ledger.missing>0,'unpriced gift remains visible and blocks settlement without entering priced totals');
check(html.includes('3份待核价')&&html.includes('统一采购，代伙伴付款')&&html.includes('单价等待采购清单核对')&&/data-ops="proof"/.test(html),'pending row keeps quantity, saved receipt access and both notes in the table');
ui.openExpense(state.finance.expenses[0]);
check(state.selectedExpense.proofName==='先保存付款截图.png'&&dialog.innerHTML.includes('统一采购，代伙伴付款'),'reopening a pending row restores the saved receipt and payer note');
await submit(form({price:'18.50'}));saved=saves.at(-1);
check(saved[2]===pendingId&&saved[6]==='v1'&&saved[5].priceCents===1850&&saved[5].amountCents===5550&&!saved[5].pricePending,'adding price updates the same expense with optimistic version and clears pending status');
check(saved[5].proofPath===pendingBody.proofPath&&saved[5].payerNote===pendingBody.payerNote&&saved[5].note===pendingBody.note,'adding price preserves proof and both independent notes');
d.items=[row(pendingId,saved[5])];ui.finance(x.currentView);ui.openExpense(state.finance.expenses[0]);
await submit(form({price:''}));saved=saves.at(-1);
check(saved[5].pricePending===true&&!('priceCents' in saved[5])&&!('amountCents' in saved[5])&&saved[5].proofPath===pendingBody.proofPath,'clearing a prior price removes stale monetary fields and retains the receipt');
d.items=[row(pendingId,saved[5])];ui.finance(x.currentView);
check(state.finance.ledger.actual===0&&state.finance.ledger.quantity===0,'a cleared price no longer contributes old money or priced quantity to reconciliation');
const pendingTotal=form({price:'',quantity:'3'});ui.updateExpenseTotal(pendingTotal);
check(pendingTotal.total.textContent==='待补充单价'&&pendingTotal.reimbursement.textContent==='待补充单价','live preview distinguishes unknown price from a zero-valued amount');

for(const [price,quantity,actual,reimb] of [['18.50','3','¥55.50','¥55.50'],['30.00','2','¥60.00','¥60.00'],['79.25','3','¥237.75','¥90.00']]){
 const draft=form({price,quantity});ui.updateExpenseTotal(draft);
 check(draft.total.textContent===actual&&draft.reimbursement.textContent===reimb,'purchase and reimbursable previews for '+price+' yuan × '+quantity+' gifts match the 30-yuan per-gift cap');
}

// Aggregate tables use authorized stores and each store's own monthly rules.
// Saved @head and rules rows intentionally omit payload.id: historical rows use
// their canonical item key, which must remain enough to load them correctly.
const monthlyItem=(kind,id,payload,store='甲店',region='一区')=>({key:['2026-11',kind,store,id].join('|'),kind,month:'2026-11',region,store,updated_at:'v-'+store+'-'+id,payload});
function installAggregate(actor={role:'project'}){
 reset();x.DATA.regions=[{name:'一区',stores:['甲店','乙店']},{name:'二区',stores:['丙店']}];x.WBCloud.member=actor;x.currentView={scope:'company',name:'全司'};
 const fixtures=[{store:'甲店',region:'一区',id:'A1',unit:1800,quantity:2,advisor:300,manager:500},{store:'乙店',region:'一区',id:'B1',unit:4500,quantity:1,advisor:100,manager:200},{store:'丙店',region:'二区',id:'C1',unit:1000,quantity:1,advisor:0,manager:0}];
 d.housing=fixtures.map(f=>({...property(f.id,f.store,1),'大区':f.region,'分盘':f.store+'楼盘','房间号':f.id,'店组':f.store+'A组','维护人姓名':f.store+'顾问','经理姓名':f.store+'经理'}));
 d.items=fixtures.flatMap(f=>[monthlyItem('rules','monthly',{cap:3000,advisor:f.advisor,manager:f.manager,storeContribution:0,regionContribution:0,extraWeights:[1,1,1]},f.store,f.region),monthlyItem('expense','@@head',{storeHead:f.store+'店总',regionHead:f.region+'大区总',openingStore:0,openingRegion:0},f.store,f.region),monthlyItem('expense',f.id,{recordType:'gift',houseId:f.id,priceCents:f.unit,quantity:f.quantity,payer:f.store+'付款人',advisor:f.store+'顾问',manager:f.store+'经理',proofPath:['2026-11',f.region,f.store,f.id+'.png'].join('/'),proofName:f.id+'.png',paymentStatus:'settled'},f.store,f.region)]);
 d.reader=actor;
 return ui.finance(x.currentView);
}
html=installAggregate();
check(state.finance.isAggregate&&state.finance.stores.length===3&&(html.match(/data-ops="edit-expense"/g)||[]).length===3&&!html.includes('ops-store-card'),'company opens one editable gift row per record across all stores instead of store cards');
check(html.indexOf('送礼明细底表')<html.indexOf('单店费用核销汇总')&&html.includes('实际购买单价')&&html.includes('可报销总价')&&html.includes('付款人及备注'),'detail table precedes per-store allocation summary with the requested purchase fields');
const byStore=name=>state.finance.stores.find(f=>f.scope.store===name);
check(byStore('甲店').rules.advisor===300&&byStore('乙店').rules.advisor===100&&byStore('乙店').rules.manager===200&&state.finance.stores.every(f=>f.confirmed),'canonical saved rule keys load historical per-store rules without payload.id');
check(byStore('甲店').head.storeHead==='甲店店总'&&byStore('乙店').head.storeHead==='乙店店总'&&byStore('丙店').head.regionHead==='二区大区总','canonical @head keys keep store and region leaders isolated');
check(byStore('甲店').ledger.actual===3600&&byStore('甲店').ledger.advisor===600&&byStore('甲店').ledger.manager===1000&&byStore('甲店').ledger.company===2000,'first store applies its own quantities and 3/5-yuan shares');
check(byStore('乙店').ledger.actual===4500&&byStore('乙店').ledger.advisor===600&&byStore('乙店').ledger.manager===700&&byStore('乙店').ledger.extraStore===500&&byStore('乙店').ledger.company===2700,'second store keeps its 1/2-yuan shares and three-way excess allocation');
const summary=ui.expenseSummaryPanel(state.finance.stores);
check(state.finance.stores.reduce((n,f)=>n+f.ledger.actual,0)===9100&&/<tfoot>[\s\S]*¥76.00[\s\S]*¥12.00[\s\S]*¥17.00[\s\S]*¥5.00[\s\S]*¥0.00[\s\S]*¥57.00/.test(summary),'company summary combines capped totals and role shares after separate store calculations while actual purchase totals remain intact');
check(summary.includes('<th>店总承担</th>')&&!summary.includes('<th>店总池耗用</th>')&&!summary.includes('<th>店总超额承担</th>'),'compact summary combines store pool consumption and excess exactly once in store-head share');
const aggregateBefore=JSON.stringify(d);ui.finance(x.currentView);check(JSON.stringify(d)===aggregateBefore,'aggregate rendering and per-store allocation never rewrite saved records');
const pooledRules=d.items.find(i=>i.kind==='rules'&&i.store==='乙店'),pooledHead=d.items.find(i=>i.kind==='expense'&&i.store==='乙店'&&i.key.endsWith('|@@head'));
pooledRules.payload.storeContribution=6000;pooledHead.payload.openingStore=1000;html=ui.finance(x.currentView);
check(byStore('乙店').ledger.storeConsumed===2700&&byStore('乙店').ledger.extraStore===500&&byStore('乙店').ledger.closingStore===4300&&/<b>乙店<\/b><\/td><td>1<\/td><td[^>]*>¥30.00<\/td><td[^>]*>¥6.00<\/td><td[^>]*>¥7.00<\/td><td[^>]*>¥32.00<\/td>/.test(html),'store-head share combines pool consumption and excess without adding the injection again or losing the carried pool balance');

html=installAggregate({role:'region',region:'一区'});
check(state.finance.stores.map(f=>f.scope.store).join(',')==='甲店,乙店'&&!html.includes('丙店楼盘'),'region account sees only its two authorized stores even in company view');
x.currentView={scope:'region',name:'一区',region:'一区'};html=ui.finance(x.currentView);
check(state.finance.expenses.length===2&&state.finance.stores.reduce((n,f)=>n+f.ledger.actual,0)===8100,'region view uses the same detail records and independently computed store totals');
x.currentView={scope:'region',name:'二区',region:'二区'};ui.finance(x.currentView);
check(state.finance.stores.length===0&&state.finance.expenses.length===0,'out-of-scope region does not expose private lines from a broader fixture cache');
html=installAggregate({role:'store',region:'一区',store:'甲店',stores:[{region:'二区',store:'丙店'}]});
check(state.finance.stores.map(f=>f.scope.store).sort().join(',')===['甲店','丙店'].sort().join(',')&&!html.includes('乙店楼盘'),'multi-store BP sees assigned stores across regions and excludes unassigned peer stores');
x.currentView={scope:'store',name:'乙店',store:'乙店',region:'一区'};html=ui.finance(x.currentView);
check(!state.finance&&/已授权门店/.test(html),'unauthorized direct store navigation cannot expose or edit another store ledger');

// Locked rows use the closed snapshot; newly imported source values cannot
// silently reprice the closed store within an otherwise live aggregate table.
installAggregate();const openA=structuredClone(byStore('甲店').ledger),frozenB=byStore('乙店'),frozenLine={...frozenB.expenses[0],priceCents:2000,quantity:1};
const frozenSummary={...M.ledger([frozenLine],frozenB.rules,frozenB.head),head:structuredClone(frozenB.head),rules:structuredClone(frozenB.rules)};
d.periods=[{month:'2026-11',region:'一区',store:'乙店',locked:true,summary:structuredClone(frozenSummary)}];const closedBefore=JSON.stringify(d.periods);html=ui.finance(x.currentView);
check(byStore('乙店').locked&&byStore('乙店').ledger.actual===2000&&byStore('乙店').expenses[0].priceCents===2000&&byStore('甲店').ledger.actual===openA.actual,'mixed aggregate preserves the closed store snapshot and keeps other stores live');
check(JSON.stringify(d.periods)===closedBefore&&JSON.stringify(byStore('乙店').ledger)===JSON.stringify(frozenSummary),'closed summary, rules and snapshot lines remain byte-for-byte unchanged');
check(/data-expense="B1"[^>]*disabled/.test(html)&&/data-expense="A1"[^>]*>编辑/.test(html),'only locked-store edit controls are disabled in a mixed aggregate');
await click({ops:'edit-expense',expense:'B1',store:'乙店',region:'一区'});
check(saves.length===0&&notifications.at(-1).includes('已锁定'),'invoking a locked aggregate row still fails the write-context guard');

// A row-level edit routes to that store before opening the established editor.
// Its immutable identity/version and receipt scope remain the same as single-store use.
installAggregate();const intended=state.finance.expenses.find(e=>e.houseId==='B1');
await click({ops:'edit-expense',expense:'B1',store:'乙店',region:'一区'});
check(x.currentView.scope==='store'&&x.currentView.store==='乙店'&&state.expenseContext.store==='乙店'&&state.selectedExpense.houseId==='B1','aggregate edit first enters the clicked row store then opens its exact original record');
await submit(form({price:'35.00',payerNote:'乙店BP代付',note:'聚合表进入后核价'}));saved=saves.at(-1);
check(saved?.[2]==='B1'&&saved[3]==='一区'&&saved[4]==='乙店'&&saved[6]==='v-乙店-B1'&&saved[5].priceCents===3500,'aggregate-origin save retains row store, canonical ID and optimistic version');
check(saved[5].proofPath===intended.proofPath&&saved[5].payerNote==='乙店BP代付'&&saved[5].note==='聚合表进入后核价','aggregate edit keeps the original receipt and saves both requested notes');

installAggregate();
d.items.push(monthlyItem('expense','A2',{recordType:'gift',houseId:'A2',project:'第二楼盘',room:'2-202',priceCents:1000,quantity:1,payer:'甲店付款人',advisor:'甲店顾问',manager:'甲店经理',proofPath:'2026-11/一区/甲店/甲店复用.png',proofName:'甲店复用.png'}));
ui.finance(x.currentView);await click({ops:'edit-expense',expense:'A1',store:'甲店',region:'一区'});
const proofList=ui.proofOptions(state.selectedExpense);
check(proofList.includes('甲店复用.png')&&!proofList.includes('B1.png')&&!proofList.includes('C1.png'),'aggregate-origin editor offers only other same-store, same-month receipts');
await submit(form({existingProof:'2026-11/一区/乙店/B1.png'}));
check(saves.length===0&&notifications.at(-1).includes('凭证已变化'),'forged cross-store receipt reuse is rejected before a write');
await submit(form({existingProof:'2026-11/一区/甲店/甲店复用.png',payerNote:'<script>付款备注</script>',note:'其他 <备注>'}));saved=saves.at(-1);
check(saved?.[5].proofName==='甲店复用.png'&&saved[5].proofPath==='2026-11/一区/甲店/甲店复用.png','same-store receipt reuse still succeeds after a cross-store attempt');
const updated=d.items.findIndex(i=>i.store==='甲店'&&i.payload.houseId==='A1');d.items[updated]={...d.items[updated],payload:saved[5]};html=ui.finance(x.currentView);
check(html.includes('&lt;script&gt;付款备注&lt;/script&gt;')&&html.includes('其他 &lt;备注&gt;')&&!html.includes('<script>付款备注</script>'),'both note fields render as escaped text after save and reload');

console.log(JSON.stringify({passed}));
