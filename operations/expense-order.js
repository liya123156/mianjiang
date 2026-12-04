/* Shared-order receipts for the November 2026 collection. Existing gift rows remain separate. */
(function(root){
 'use strict';
 const str=v=>String(v??'').trim(),norm=v=>str(v).normalize('NFKC');
 const model=()=>root.WBModel||{},person=v=>model().expensePersonName?model().expensePersonName(v):norm(v).replace(/\s/g,'');
 const idOf=r=>str(model().expenseId?.(r)||r.expenseId||r.houseId||r.id);
 const pathOf=r=>str(r.proofPath);
 function goodScope(s){return s?.month==='2026-11'&&str(s.region)&&str(s.store);}
 function sameScope(r,s){return r.month===s.month&&r.region===s.region&&r.store===s.store;}
 function validPath(path,s){const prefix=s.month+'/'+s.region+'/'+s.store+'/';return !!path&&path.startsWith(prefix)&&path.length>prefix.length&&!/[\u0000-\u001F\\]/.test(path)&&!path.split('/').some(k=>k==='.'||k==='..');}
 function options(rows,scope){
  if(!goodScope(scope))return [];
  const byPath=new Map();
  for(const r of rows||[]){
   const path=pathOf(r);if(!sameScope(r,scope)||r.voided||!validPath(path,scope)||!person(r.payer))continue;
   const previous=byPath.get(path);
   if(previous){if(person(previous.payer)!==person(r.payer))previous.conflict=true;previous.count++;}
   else byPath.set(path,{path,payer:str(r.payer),name:str(r.proofName)||'付款截图',count:1});
  }
  return [...byPath.values()].filter(x=>!x.conflict);
 }
 const removeDerived=['key','updated_at','expectedUpdatedAt','retained','matchedHouseId','duplicateWarning','payerIdentity','payerRole','payerRoleStatus','managerSource','managerDirectoryName','managerConflict','managerConflictConfirmed','identityIssues'];
 const rowKey=(s,id)=>[s.month,'expense',s.store,id].join('|');
 function bodyFor(r,item,scope,id,payer,note,cents){
  if(r.voided||r.duplicateWarning)throw Error('所选明细已作废或有重复房源，请核对后选择');
  if(!id||id.length>250||id.startsWith('@@')&&!id.startsWith('@@gift:'))throw Error('只能选择现有送礼明细');
  if(person(r.payer)&&person(r.payer)!==person(payer))throw Error('所选明细已有其他付款人，请取消该行或单独核对');
  const src=item?item.payload:r;
  const b={...src};if(!item)for(const k of removeDerived)delete b[k];
  const q=b.quantity==null?1:Number(b.quantity);
  if(typeof b.quantity==='boolean'||!Number.isSafeInteger(q)||q<=0||q>10000)throw Error('所选明细有无效送礼份数，请单独核对');
  if((b.source==='manual'||id.startsWith('@@gift:'))&&(!b.bpVerified||!str(b.project)||!str(b.room)))throw Error('所选手工明细尚未核实或缺少房源地址，请单独核对');
  if(!b.houseId&&!id.startsWith('@@gift:'))throw Error('所选明细缺少有效房源编号');
  if(str(b.houseId)&&b.houseId!==id&&!id.startsWith('@@gift:'))throw Error('所选房源编号与送礼记录不一致');
  Object.assign(b,{expenseId:id,recordType:'gift',month:scope.month,region:scope.region,store:scope.store,payer:person(r.payer)?str(r.payer):payer,quantity:q});
  const existingNote=String(src.payerNote??''),lines=existingNote.split(/\r?\n/).map(str);
  if(!lines.includes(note))b.payerNote=existingNote?(existingNote+(existingNote.endsWith('\n')?'':'\n')+note):note;
  // Fill only unpriced rows. Invalid pre-existing amounts require individual review.
  if(b.priceCents!==undefined&&b.priceCents!==null&&(typeof b.priceCents!=='number'||!Number.isSafeInteger(b.priceCents)||b.priceCents<=0))throw Error('所选明细的原单价无效，请单独核对');
  const unit=b.priceCents??cents;
  if(unit!=null){
   if(!Number.isSafeInteger(unit*q))throw Error('单价乘份数超过有效范围');
   b.priceCents=unit;b.amountCents=unit*q;delete b.pricePending;
  }else{delete b.priceCents;delete b.amountCents;b.pricePending=true;}
  return b;
 }
 function prepare({scope,rows,ids,payer,note,priceCents,proofPath,items}={}){
  if(!goodScope(scope))throw Error('请切换到11月并选择一家门店');
  if(!Array.isArray(rows))throw Error('本店费用明细未加载');
  const selected=Array.isArray(ids)?[...new Set(ids.map(str))]:[];
  if(!selected.length)throw Error('请至少勾选一条送礼明细');
  payer=str(payer);if(!person(payer))throw Error('请填写实际付款人');
  if(priceCents!=null&&(!Number.isSafeInteger(priceCents)||priceCents<=0))throw Error('请填写大于0的实际单价，或留空稍后补充');
  note=str(note).replace(/\r?\n+/g,' ').trim()||'同一订单合购，共用付款凭证';
  const path=str(proofPath),ref=path?options(rows,scope).find(x=>x.path===path&&person(x.payer)===person(payer)):null;
  if(path&&!ref)throw Error('未找到本店该付款人对应的已存截图，请重新选择');
  const map=new Map(),repeat=new Set();
  for(const r of rows){if(!sameScope(r,scope))continue;const id=idOf(r);if(map.has(id))repeat.add(id);map.set(id,r);}
  const bySaved=Array.isArray(items)?new Map(items.filter(r=>r.kind==='expense'&&sameScope(r,scope)&&r.payload&&!r.payload.voided).map(i=>[i.key,i])):null;
  const batch={scope:{month:scope.month,region:scope.region,store:scope.store},rows:[],proof:ref?{path:ref.path,name:ref.name}:null,done:new Set(),running:null};
  for(const id of selected){
   const row=map.get(id);if(!row||repeat.has(id))throw Error('选中的送礼明细已变化，请刷新后重新选择');
   if(pathOf(row)&&pathOf(row)!==path)throw Error('所选明细已有其他付款截图，请取消该行或选择其原订单');
   const key=rowKey(scope,id),saved=bySaved?.get(key),expected=row.expectedUpdatedAt??row.updated_at??saved?.updated_at??null;
   if((row.key&&row.key!==key)||(row.key&&!expected)||(bySaved&&expected&&!saved)||(saved&&expected!==saved.updated_at))throw Error('所选明细版本已变化，请刷新后重选');
   const body=bodyFor(row,saved,scope,id,payer,note,priceCents);
   batch.rows.push({id,key,expected,body});
  }
  return batch;
 }
 function result(batch,error='',failedId=''){const ids=batch.rows.map(x=>x.id);return {done:ids.filter(id=>batch.done.has(id)),pending:ids.filter(id=>!batch.done.has(id)),error,failedId,complete:batch.done.size===ids.length};}
 function run(batch,io){
  if(!batch||!Array.isArray(batch.rows)||typeof io?.assertCurrent!=='function'||typeof io.save!=='function')throw Error('订单录入尚未就绪');
  if(batch.running)return batch.running;
  const go=async()=>{
   let currentId='';
   try{
    if(batch.done.size===batch.rows.length)return result(batch);
    await io.assertCurrent();
    if(!batch.proof){
     if(typeof io.upload!=='function')throw Error('请先选择或粘贴付款截图');
     const proof=await io.upload();if(!validPath(str(proof?.path),batch.scope))throw Error('未收到本店截图的上传确认，请检查后重试');
     batch.proof={path:str(proof.path),name:str(proof.name)||'付款截图'};
    }
    for(const row of batch.rows){
     if(batch.done.has(row.id))continue;
     currentId=row.id;await io.assertCurrent();
     const body={...row.body,proofPath:batch.proof.path,proofName:batch.proof.name};
     const response=await io.save(row.id,body,row.expected),ack=Array.isArray(response)?response[0]:response;
     if(ack?.key!==row.key||!ack.updated_at||ack?.payload?.proofPath!==body.proofPath||person(ack?.payload?.payer)!==person(body.payer))throw Error('未收到该条明细的保存确认，请刷新后核对');
     batch.done.add(row.id);io.onProgress?.({done:batch.done.size,total:batch.rows.length});
    }
    return result(batch);
   }catch(e){return result(batch,str(e?.message||e)||'保存失败',currentId);}
  };
  batch.running=go().finally(()=>{batch.running=null;});return batch.running;
 }
 root.WBExpenseOrder=Object.freeze({options,prepare,run});
})(typeof window==='undefined'?globalThis:window);
