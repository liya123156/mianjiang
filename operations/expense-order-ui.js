/* One shared payment receipt for several November gift lines in the same store. */
(function(root){
 'use strict';
 const plain=x=>String(x??''),esc=x=>plain(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const text=x=>plain(x).trim(), key=x=>text(x).normalize('NFKC').replace(/\s/g,'');
 const idOf=r=>root.WBModel.expenseId(r),qty=r=>root.WBModel.expenseQuantity(r);
 const priceOf=r=>Number.isFinite(root.WBModel.expenseAmount(r))?'¥'+(r.priceCents/100).toFixed(2):'单价待补';
 function reason(row,payer,path){
  if(row.voided)return '已作废';
  if(row.duplicateWarning)return '需单独核对重复记录';
  if(row.proofPath&&row.proofPath!==path)return '已关联其他付款截图';
  if(key(row.payer)&&key(payer)&&key(row.payer)!==key(payer))return '已有其他付款人';
  return '';
 }
 function parsePrice(value){
  const s=text(value);if(!s)return null;
  if(!/^\d+(\.\d{1,2})?$/.test(s))throw Error('单价请填写大于0的金额，最多两位小数');
  const [a,b='']=s.split('.'),n=Number(a)*100+Number((b+'00').slice(0,2));
  if(!Number.isSafeInteger(n)||n<=0)throw Error('请核对单份礼物的实际单价');
  return n;
 }
 function open(deps){
  const {context,rows,dialog,notify,refresh,assertCurrent}=deps,core=deps.core||root.WBExpenseOrder,proofs=deps.proofs||root.WBProofs;
  assertCurrent();
  if(context?.month!=='2026-11'||!context.region||!context.store)throw Error('请在11月费用核销中选择一家门店');
  if(!core||!proofs)throw Error('订单工具未加载，请刷新页面');
  const list=rows.filter(r=>!r.voided&&r.month===context.month&&r.region===context.region&&root.WBModel.canonicalStore(r.store)===root.WBModel.canonicalStore(context.store)&&idOf(r));
  if(!list.length)throw Error('本店本月暂无可填写的送礼明细');
  const docs=core.options(list,context),opts=docs.map((d,i)=>{
   const ex=list.find(x=>x.proofPath===d.path&&key(x.payer)===key(d.payer));
   return `<option value="${i+1}">${esc(d.payer)} · ${esc(ex?[ex.project,ex.room].filter(Boolean).join(' '):'')} · ${esc(d.name||'付款截图')}（${esc(d.count)}条）</option>`;
  }).join('');
  const host=dialog(`<form id="gift-order-form" class="gift-order" novalidate>
   <h2>同一订单批量填写</h2><p class="gift-order-context">${esc(context.store)} · 11月送礼明细</p>
   <fieldset data-order-input><legend>① 付款信息</legend>
    ${docs.length?`<label class="gift-order-wide">订单截图<select name="orderReceipt"><option value="">上传或粘贴新截图</option>${opts}</select></label>`:''}
    <div data-order-new>${proofs.field('订单付款截图')}</div>
    <div data-order-used hidden class="gift-order-reuse"><span>已复用本月付款截图</span> <button class="btn" type="button" data-ops="proof">查看截图</button></div>
    <div class="gift-order-pair"><label>实际付款人<input name="payer" maxlength="100" placeholder="填写一次，应用到勾选行" required></label><label>同一单价（选填）<input name="unitPrice" type="text" inputmode="decimal" placeholder="仅补空白单价，元／份"></label></div>
    <label class="gift-order-wide">订单备注（选填）<input name="orderNote" maxlength="500" placeholder="如：11月冬日礼袋，门店统一采购"></label>
   </fieldset>
   <fieldset data-order-input><legend>② 勾选同一订单的送礼明细</legend>
    <div class="gift-order-tools"><input name="search" type="search" aria-label="筛选送礼明细" placeholder="搜索店组、维护人、项目或房间"><button class="btn" type="button" data-select-visible>全选筛选结果</button></div>
    <div class="gift-order-list" data-order-list></div>
   </fieldset>
   <p data-order-error class="gift-order-error" role="alert" hidden></p>
   <div class="gift-order-footer"><span data-order-count aria-live="polite"></span><button class="btn" type="button" data-order-done hidden>关闭并刷新</button><button type="submit" class="btn primary">批量保存</button></div>
  </form>`);
  const form=host.querySelector('#gift-order-form'),get=s=>form.querySelector(s),all=s=>Array.from(form.querySelectorAll(s));
  const payer=form.elements.payer,select=form.elements.orderReceipt,search=form.elements.search,listBox=get('[data-order-list]'),count=get('[data-order-count]'),error=get('[data-order-error]'),send=get('button[type="submit"]'),doneButton=get('[data-order-done]'),mark=get('[data-select-visible]');
  const selected=new Set();let batch=null,busy=false,done=new Set(),result=null,needsRefresh=false,refreshed=false;
  host.classList.add('gift-order-dialog');
  const picked=()=>select?.value?docs[Number(select.value)-1]:null;
  const blocked=r=>reason(r,payer.value,picked()?.path||'');
  const match=r=>[r.group,r.advisor,r.project,r.room,r.payer].some(x=>key(x).toLowerCase().includes(key(search.value).toLowerCase()));
  const say=t=>{error.textContent=t||'';error.hidden=!t;};
  function paint(){
   const visible=list.filter(match),eligible=visible.filter(r=>!blocked(r)&&!done.has(idOf(r)));
   listBox.innerHTML=visible.map(r=>{const id=idOf(r),why=blocked(r),saved=done.has(id),checked=selected.has(id);
    const one=(r.group||'未分组').replace(context.store,'')||r.group||'未分组';
    return `<label class="gift-order-row ${saved||why?'gift-order-muted':''}"><input type="checkbox" data-order-id="${esc(id)}" ${checked?'checked':''} ${saved||why||batch?'disabled':''}><span><b>${esc(r.project||'未填项目')} · ${esc(r.room||'未填房间')}</b><small>${esc([one,r.advisor||'未填维护人'].join(' · '))}</small></span><span class="gift-order-numbers">${esc(qty(r))}份 · ${esc(priceOf(r))}<small>${esc(saved?'已保存':why||r.payer||'')}</small></span></label>`;
   }).join('')||'<p class="ops-muted">没有匹配的送礼明细</p>';
   const target=list.filter(r=>selected.has(idOf(r))),n=target.reduce((a,r)=>a+(Number.isFinite(qty(r))?qty(r):0),0),allSelected=eligible.length>0&&eligible.every(r=>selected.has(idOf(r)));
   count.textContent=(batch?'本次 ':'已选 ')+target.length+'条 · '+n+'份'+(done.size?'｜已保存'+done.size+'条':'');
   mark.textContent=allSelected?'取消全选':'全选筛选结果';mark.disabled=!eligible.length||!!batch;
   send.disabled=busy||!selected.size;send.textContent=busy?'正在保存…':batch?'重试未完成明细':'批量保存';
  }
  function receipts(){
   const doc=picked(),newPanel=get('[data-order-new]'),used=get('[data-order-used]');
   if(doc){proofs.clear(form);payer.value=doc.payer;}else if(payer.readOnly){proofs.clear(form);payer.value='';}
   payer.readOnly=!!doc;newPanel.hidden=!!doc;newPanel.querySelectorAll('input,button').forEach(x=>{x.disabled=!!doc;});
   used.hidden=!doc;const preview=used.querySelector('button');if(doc)preview.dataset.path=doc.path;else delete preview.dataset.path;
   for(const r of list)if(blocked(r))selected.delete(idOf(r));paint();
  }
  function pause(yes){
   busy=yes;const close=host.querySelector('[data-ops="close-dialog"]');if(close)close.disabled=yes;
   all('fieldset[data-order-input]').forEach(f=>{f.disabled=yes||!!batch;});doneButton.disabled=yes;paint();
  }
  const guardClose=e=>{if(busy)e.preventDefault();};
  const closed=()=>{host.removeEventListener('cancel',guardClose);host.classList.remove('gift-order-dialog');if(needsRefresh&&!refreshed){refreshed=true;Promise.resolve().then(refresh).catch(e=>notify(e.message||'请刷新本店进展'));}};
  host.addEventListener('cancel',guardClose);host.addEventListener('close',closed,{once:true});
  form.addEventListener('change',e=>{
   if(batch||busy)return;
   if(e.target===select){say('');receipts();return;}
   if(e.target===payer){for(const r of list)if(blocked(r))selected.delete(idOf(r));paint();return;}
   if(e.target.hasAttribute?.('data-order-id')){const id=e.target.getAttribute('data-order-id'),r=list.find(x=>idOf(x)===id);
    if(e.target.checked&&r&&!blocked(r))selected.add(id);else selected.delete(id);say('');paint();}
  });
  form.addEventListener('input',e=>{if(!batch&&e.target===search)paint();});
  mark.addEventListener('click',()=>{if(batch||busy)return;const visible=list.filter(r=>match(r)&&!blocked(r)),remove=visible.every(r=>selected.has(idOf(r)));visible.forEach(r=>remove?selected.delete(idOf(r)):selected.add(idOf(r)));say('');paint();});
  doneButton.addEventListener('click',()=>{if(!busy)host.close();});
  form.addEventListener('submit',async e=>{
   e.preventDefault();e.stopPropagation();if(busy||!selected.size)return;say('');
   try{
    assertCurrent();
    const doc=picked(),file=doc?null:proofs.file(form);
    if(!batch){
     if(!file&&!doc)throw Error('请上传或粘贴一张付款截图，或选择本店已保存的截图');
     if(!key(payer.value))throw Error('请填写实际付款人');
     batch=core.prepare({scope:context,rows:list,items:deps.items,ids:[...selected],payer:text(payer.value),note:text(form.elements.orderNote.value),priceCents:parsePrice(form.elements.unitPrice.value),proofPath:doc?.path});
    }
    pause(true);
    result=await core.run(batch,{assertCurrent,upload:()=>deps.upload(file),save:deps.save,onProgress:({done:n,total})=>{count.textContent='已保存 '+(Array.isArray(n)?n.length:n)+'／'+total+' 条';}});
    done=new Set(result.done||[]);needsRefresh=true;
    if(!result.complete){
     say('已保存'+done.size+'条，剩余'+(result.pending||[]).length+'条。'+(result.error||'请重试未完成明细')+'。如记录已变化，请关闭后重新选择。');
     doneButton.hidden=false;return;
    }
    refreshed=true;pause(false);host.close();notify('已将同一订单的付款信息保存到'+done.size+'条送礼明细');await refresh();
   }catch(err){if(refreshed){notify('付款信息已保存，表格刷新失败，请点击刷新后查看');}else{say(err?.message||'保存未完成，请核对后重试');if(batch){needsRefresh=true;doneButton.hidden=false;}}}
   finally{pause(false);}
  });
  receipts();return host;
 }
 root.WBGiftOrderUI=Object.freeze({open});
})(typeof window==='undefined'?globalThis:window);
