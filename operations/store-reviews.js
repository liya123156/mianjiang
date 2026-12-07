/* In-workbench regional reviews. One period, one store, one shared report. */
(function(root){
 'use strict';
 const R=()=>root.WBStoreReviewModel,M=()=>root.WBModel;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clone=v=>JSON.parse(JSON.stringify(v));
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const state={actor:null,context:null,cache:new Map(),pending:new Map(),drafts:new Map(),selection:new Map(),open:new Set(),urls:[],imageBlobs:[],imageBusy:false,saving:new Set(),aiDrafts:new Map()};
 const fieldsDefault=()=>({periodGoal:null,actions:'',execution:'',highlights:'',blockers:'',nextGoal:null,nextActions:'',owner:'',due:''});
 function normalizedFields(input={}){const f={...fieldsDefault(),...input};if(String(f.execution||'').trim()){f.actions=[String(f.actions||'').trim()?'原定核心动作：'+String(f.actions).trim():'','实际执行结果：'+String(f.execution).trim()].filter(Boolean).join('\n');f.execution='';}return f;}
 const catalog=()=>M().storeCatalog.filter(x=>x.ownerApplicable!==false);
 const reviewKey=(period,store)=>`${period.periodType}:${period.periodStart}:${period.periodEnd}:${store}`;
 const draftKey=(month,period,store)=>month+'|'+reviewKey(period,store);
 const stamp=value=>value?new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value)):'';
 function options(ctx){
  const type=state.selection.get(ctx.month)?.type||'weekly';
  if(type==='monthly')return [{periodType:'monthly',periodStart:ctx.month+'-01',periodEnd:new Date(Date.UTC(Number(ctx.month.slice(0,4)),Number(ctx.month.slice(5)),0)).toISOString().slice(0,10),label:ctx.month+' 全月'}];
  return R().periods(ctx.month);
 }
 function selectedPeriod(ctx){
  const list=options(ctx),s=state.selection.get(ctx.month)||{};
  let result=list.find(x=>x.periodStart===s.start);
  if(!result){const asOf=state.cache.get(ctx.month)?.businessData?.imports?.[0]?.as_of||ctx.asOf||ctx.month+'-01';result=list.find(x=>asOf>=x.periodStart&&asOf<=x.periodEnd)||list[0];}
  return result;
 }
 function cached(ctx){return state.cache.get(ctx.month)||{items:[],businessData:null};}
 function existing(ctx,period,store){return cached(ctx).items.find(x=>x.store===store&&x.payload?.periodType===period.periodType&&x.payload?.periodStart===period.periodStart&&x.payload?.periodEnd===period.periodEnd)||null;}
 function monthlyGoals(ctx,business){return business?.items?.find(x=>x.kind==='goals'&&x.payload?.recordType!=='public-quality'&&x.key.endsWith('|monthly'))?.payload||ctx.goals||{};}
 function currentSnapshot(ctx,period,store){
  const business=cached(ctx).businessData||ctx.publicData||{housing:[],meetings:[],imports:[],items:[]};
  const quality=business.items?.find(x=>x.kind==='goals'&&x.payload?.recordType==='public-quality')?.payload;
  const qualitySummary=quality?.groups?.find(x=>x.scope==='store'&&x.store===store.store);
  return R().makeSnapshot({...period,month:ctx.month,region:store.region,store:store.store,housing:business.housing||[],meetings:business.meetings||[],goals:monthlyGoals(ctx,business),asOf:business.imports?.[0]?.as_of||ctx.asOf||'',sourceVersion:business.imports?.[0]?.created_at||'',qualitySummary:period.periodType==='monthly'?qualitySummary:null});
 }
 function draft(ctx,period,store){
  const key=draftKey(ctx.month,period,store.store);let d=state.drafts.get(key);if(d)return d;
  const row=existing(ctx,period,store.store),prior=[...cached(ctx).items,...(cached(ctx).previousItems||[])].filter(x=>x.store===store.store&&x.payload?.status==='confirmed'&&x.payload?.periodType===period.periodType&&x.payload?.periodEnd<period.periodStart).sort((a,b)=>b.payload.periodEnd.localeCompare(a.payload.periodEnd))[0];
  const snapshot=row?.payload?.snapshot||currentSnapshot(ctx,period,store),fields=normalizedFields(row?.payload?.fields);
  let carried=false;
  if(!row){
   if(period.periodType==='monthly')fields.periodGoal=snapshot.monthly.target;
   if(ctx.month==='2026-11'&&period.periodType==='weekly'&&period.periodStart==='2026-11-09'&&period.periodEnd==='2026-11-15'){const original=root.WBNovemberPlan?.week2Plan?.targetBreakdown?.regions?.flatMap(r=>r.stores||[]).find(s=>s.store===store.store);if(original&&Number.isInteger(original.weekTarget))fields.periodGoal=original.weekTarget;}
   if(prior){const next=R().suggestNext(prior.payload.snapshot);if(next.periodStart===period.periodStart&&next.periodEnd===period.periodEnd){fields.periodGoal=prior.payload.fields.nextGoal??fields.periodGoal;fields.actions=prior.payload.fields.nextActions||'';carried=fields.periodGoal!=null||!!fields.actions;}}
  }
  d={row,snapshot:clone(snapshot),fields,status:row?.payload?.status||'draft',dirty:false,carried};state.drafts.set(key,d);return d;
 }
 function note(ctx,text){ctx.notify?.(text);const target=ctx.host?.querySelector('[data-sr-notice]');if(target)target.textContent=text;}
 function check(ctx){return !!ctx.cloud.member;}
 function storedStatus(d){return d.dirty?'有未保存修改':!d.row?'待填写':d.status==='confirmed'?'已确认':'已保存草稿';}
 function textField(name,label,value,placeholder,storeKey=''){
  const key=storeKey+'|'+name;
  return `<div class="sr-field-wrap" data-sr-field="${name}" data-sr-field-key="${esc(key)}"><label class="sr-field">${label}<textarea name="${name}" rows="4" maxlength="6000" placeholder="${esc(placeholder)}">${esc(value)}</textarea></label><div class="sr-field-tools"><button type="button" class="btn" data-sr="voice-field" data-field="${name}">语音输入</button><button type="button" class="btn" data-sr="voice-end" data-field="${name}" hidden>结束语音</button></div><p class="sr-source" data-sr-field-status role="status">可直接打字或语音输入，核对后保存。</p></div>`;
 }
 function aiPreview(field,a,canApply){return `<div class="sr-ai-preview"><strong>AI整理预览 · 待核对</strong><details><summary>查看原始输入</summary><p class="sr-ai-original">${esc(a.source)}</p></details><label>整理稿（可修改）<textarea data-sr-ai-result="${field}" rows="5" maxlength="6000">${esc(a.result)}</textarea></label>${a.warnings?.length?'<p class="sr-warning">'+a.warnings.map(esc).join('；')+'</p>':''}<div class="sr-field-tools"><button type="button" class="btn primary" data-sr="ai-apply" data-field="${field}" ${canApply?'':'disabled'}>应用整理稿</button><button type="button" class="btn" data-sr="ai-restore" data-field="${field}">恢复原文</button></div>${!canApply&&!a.applied?'<p class="sr-source">原文已变化，请重新整理后再应用。</p>':''}</div>`;}
 function metricsHtml(s,d){const p=s.period,m=s.monthly,goal=d.fields.periodGoal,completed=goal>0?((p.met/goal)*100).toFixed(2)+'%':goal===0?'目标为0套':'待确认';return `<div class="sr-metrics"><div><span>本期面见套数</span><strong>${p.met??'待核实'}<small>套</small></strong></div><div><span>本期面见次数</span><strong>${p.meetingCount??'待核实'}<small>次</small></strong></div><div><span>本期目标完成率</span><strong data-sr-completion>${esc(completed)}</strong></div><div><span>月度目标／累计面见</span><strong>${m.target??'待确认'} / ${m.met}<small>套</small></strong></div></div><p class="sr-source">底表截至${esc(s.asOf||'待导入')}；月度累计按该截止日展示。本期按面见日期去重统计，重复面见次数另列。</p>${s.notes?.length?`<p class="sr-warning">${s.notes.map(esc).join('；')}</p>`:''}`;}
 function analysisHtml(d){return R().analyze(d.snapshot,d.fields.periodGoal).map(x=>`<p>${esc(x)}</p>`).join('');}
 function storeHtml(ctx,period,store){
  const d=draft(ctx,period,store),s=d.snapshot,next=R().suggestNext(s),key=draftKey(ctx.month,period,store.store),open=ctx.view?.store===store.store||state.open.has(key),disabled=check(ctx)&&cached(ctx).businessData&&!cached(ctx).loading?'':'disabled';
  const f=d.fields,monthly=period.periodType==='monthly',nextLabel=monthly?'下月':'下周';
  return `<details class="sr-store" data-review-store="${esc(store.store)}" ${open?'open':''}><summary><span><b>${esc(store.store)}</b><small>本期面见${s.period.met??'待核实'}套 · 月累计${s.monthly.met}套</small></span><em data-sr-status>${esc(storedStatus(d))}</em></summary><form class="sr-form" data-review-store="${esc(store.store)}"><div class="sr-report-title"><h3>${esc(store.store)} · ${monthly?'月':'周'}复盘</h3><p>${esc(period.periodStart)}—${esc(period.periodEnd)} · ${esc(store.region)}</p></div>${conflictHtml(d)}${metricsHtml(s,d)}<fieldset ${disabled}><legend>一、目标达成与数据分析</legend><label class="sr-inline">${monthly?'本月':'本周'}确认目标（套）<input name="periodGoal" type="number" min="0" max="10000" step="1" value="${f.periodGoal??''}" placeholder="未确认则留空"></label>${d.carried?'<p class="sr-source">已承接上期与店总确认的目标和举措，可按实际共识调整。</p>':''}<div class="sr-analysis" data-sr-analysis>${analysisHtml(d)}</div></fieldset><fieldset ${disabled}><legend>二、核心动作与执行情况</legend>${textField('actions','核心动作与实际执行结果',f.actions,'可一起说明：原计划推动什么、实际做了什么、店总或经理如何承接、目前结果如何。',key)}</fieldset><fieldset ${disabled}><legend>三、有效做法与标杆分享</legend>${textField('highlights','具体场景、关键动作与实际变化',f.highlights,'写清谁在什么场景做了什么、结果如何，哪些做法值得借鉴。',key)}</fieldset><fieldset ${disabled}><legend>四、需要提升与卡点问题分析</legend>${textField('blockers','需要提升的地方、卡点及支持需求',f.blockers,'哪些地方需要提升、遇到什么卡点、原因是否已核实、还需要什么帮助？',key)}</fieldset><fieldset ${disabled}><legend>五、${nextLabel}目标与核心举措</legend><div class="sr-plan-head"><p>${esc(next.periodStart||'')}—${esc(next.periodEnd||'')}</p><button class="btn" type="button" data-sr="suggest">生成${nextLabel}建议</button></div><label class="sr-inline">${nextLabel}目标（套，可调高或调低）<input name="nextGoal" type="number" min="0" max="10000" step="1" value="${f.nextGoal??''}" placeholder="生成建议后由BP确认"></label><p class="sr-source" data-sr-suggestion>建议结合月度剩余差距、可执行时间和本店卡点确认；生成建议不会自动保存。</p>${textField('nextActions',nextLabel+'核心举措',f.nextActions,'聚焦1—3项，写清重点店组、具体动作及如何复查。',key)}<div class="sr-plan-grid"><label>承接人<input name="owner" maxlength="100" value="${esc(f.owner)}" placeholder="BP／店总／经理"></label><label>复查日期<input name="due" type="date" value="${esc(f.due)}"></label></div><label class="sr-confirm"><input name="confirmed" type="checkbox" ${d.status==='confirmed'?'checked':''}>已与店总共识本期结论和${nextLabel}安排</label></fieldset><p class="sr-export-note">复制时将复盘正文与本店、店组、个人数据合并为一张完整长图。</p><div class="sr-controls"><button type="submit" class="btn primary" ${disabled}>保存复盘</button><button type="button" class="btn" data-sr="image" ${disabled}>复制完整复盘长图</button><button type="button" class="btn" data-sr="preview-image" ${disabled}>预览长图</button>${d.row?'<button type="button" class="btn" data-sr="latest" '+disabled+'>更新本期底表数据</button>':''}<span data-sr-save-note>${d.row?esc('最近保存：'+(d.row.payload.updatedBy||'BP')+' · '+stamp(d.row.updated_at)):'填写后直接保存，其他BP可在这里查看和修改。'}</span></div></form></details>`;
 }
 function conflictHtml(d){const labels={periodGoal:'本期目标',actions:'核心动作',execution:'执行情况',highlights:'有效做法',blockers:'卡点',nextGoal:'下期目标',nextActions:'下期举措',owner:'承接人',due:'复查日期',status:'共识状态'};return Object.entries(d.conflicts||{}).length?`<div class="sr-warning"><p>其他BP也修改了以下内容。未冲突字段已合并，请逐项选择，再保存。</p>${Object.entries(d.conflicts).map(([field,value])=>`<div class="sr-conflict"><b>${labels[field]||field}</b><p>最新共享填写：${esc(value??'留空')}</p><button type="button" class="btn" data-sr="resolve" data-field="${field}" data-choice="remote">采用最新填写</button><button type="button" class="btn" data-sr="resolve" data-field="${field}" data-choice="local">保留我的填写</button></div>`).join('')}</div>`:'';}
 function mergeRemote(d,row){
  const base=d.row?.payload||{},remote=row.payload,conflicts={},baseFields=normalizedFields(base.fields),remoteFields=normalizedFields(remote.fields);
  for(const field of Object.keys(fieldsDefault())){const before=baseFields[field],local=d.fields[field],latest=remoteFields[field];if(equal(local,before))d.fields[field]=latest;else if(!equal(latest,before)&&!equal(local,latest))conflicts[field]=latest;}
  const before=base.status||'draft';if(d.status===before)d.status=remote.status;else if(remote.status!==before&&remote.status!==d.status)conflicts.status=remote.status;
  if(!equal(base.snapshot,remote.snapshot))d.snapshot=clone(remote.snapshot);
  d.row=row;d.conflicts=conflicts;
 }
 function reportData(d){return R().report({snapshot:d.snapshot,fields:d.fields,status:d.dirty?'draft':d.status,updatedBy:d.row?.payload?.updatedBy||'',updatedAt:d.row?.updated_at||''});}
 function fieldParts(form,name){if(!['actions','highlights','blockers','nextActions'].includes(name))throw Error('请选择复盘文字框');const area=form.elements[name],wrap=area?.closest('.sr-field-wrap');if(!area||!wrap)throw Error('填写框已变化，请重新打开单店');return {area,wrap,key:wrap.dataset.srFieldKey};}
 function fieldStatus(wrap,text){const el=wrap.querySelector('[data-sr-field-status]');if(el)el.textContent=text;}
 function voiceField(form,name){
  const {area,wrap}=fieldParts(form,name);if(!root.WBReviewVoice)throw Error('语音组件尚未载入，请刷新页面');
  const controls=on=>{if(!wrap.isConnected)return;wrap.querySelector('[data-sr="voice-field"]').disabled=on;wrap.querySelector('[data-sr="voice-end"]').hidden=!on;const aiButton=wrap.querySelector('[data-sr="ai-field"]');if(aiButton)aiButton.disabled=on;};
  const started=root.WBReviewVoice.start({area,onStatus:text=>fieldStatus(wrap,text),onEnd:()=>controls(false)});controls(started);
 }
 async function organizeField(form,name,ctx){
  const {area,wrap,key}=fieldParts(form,name);if(root.WBReviewVoice?.recording&&root.WBReviewVoice.activeArea===area)throw Error('请先结束语音，再整理文字');
  const source=area.value;if(!source.trim())throw Error('请先输入或语音补充信息，再进行AI整理');if(!root.WBReviewAI)throw Error('AI组件尚未载入，请刷新页面');if(root.WBReviewAI.busy)throw Error('另一段文字正在整理，请稍候或取消后再试');
  const controller=new AbortController(),a={source,result:'',busy:true,controller,notice:'正在准备本机AI，原文保留。',warnings:[]};state.aiDrafts.set(key,a);const button=wrap.querySelector('[data-sr="ai-field"]');button.disabled=true;button.textContent='AI正在整理…';const cancel=document.createElement('button');cancel.type='button';cancel.className='btn';cancel.dataset.sr='ai-cancel';cancel.dataset.field=name;cancel.textContent='取消整理';button.after(cancel);fieldStatus(wrap,a.notice);
  try{const result=await root.WBReviewAI.organize({text:source,kind:name,context:{store:form.dataset.reviewStore,period:selectedPeriod(ctx),instruction:'只整理本框信息，不补写事实；计划和实际执行分清。'},signal:controller.signal,onProgress:progress=>{a.notice=typeof progress==='string'?progress:progress?.message||'AI正在整理…';if(area.isConnected)fieldStatus(wrap,a.notice);}});if(controller.signal.aborted||state.aiDrafts.get(key)!==a)return;a.result=String(result.text||'').trim();if(!a.result)throw Error('AI未返回可用整理稿，原文保留');a.warnings=result.warnings||[];a.notice=area.value===source?'AI整理稿已生成，请核对原文后应用。':'AI整理稿已生成，但原文已变化，请重新整理后再应用。';if(area.isConnected){wrap.querySelector('[data-sr-ai-preview]').innerHTML=aiPreview(name,a,area.value===source);fieldStatus(wrap,a.notice);}}
  catch(e){a.notice=controller.signal.aborted?'已取消AI整理，原文保留。':(e.message||'AI整理未完成，原文保留。');if(area.isConnected)fieldStatus(wrap,a.notice);}
  finally{a.busy=false;if(button.isConnected){button.disabled=false;button.textContent='AI整理';cancel.remove();}}
 }
 function applyFieldAI(form,name,ctx,restore=false){const {area,wrap,key}=fieldParts(form,name),a=state.aiDrafts.get(key);if(!a)throw Error('整理稿已变化，请重新整理');if(!restore&&area.value!==a.source)throw Error('原文已变化，请重新整理后再应用');if(restore&&area.value!==(a.applied?a.appliedText:a.source))throw Error('当前文字已有新补充，已保留当前内容；请先核对原文，不会直接覆盖。');const value=restore?a.source:wrap.querySelector('[data-sr-ai-result]').value.trim();if(!value||value.length>6000)throw Error('整理稿须为1—6000字');area.value=value;a.applied=!restore;if(!restore)a.appliedText=value;area.dispatchEvent(new Event('input',{bubbles:true}));a.notice=restore?'原文已恢复，保存后才更新共享复盘。':'整理稿已应用到填写框，保存后才更新共享复盘。';fieldStatus(wrap,a.notice);wrap.querySelector('[data-sr-ai-preview]').innerHTML=aiPreview(name,a,restore);}
 function synthesis(ctx,period,stores){
  const all=stores.map(store=>({store,d:draft(ctx,period,store)})),known=all.filter(x=>x.d.row?.payload?.status==='confirmed'&&!x.d.dirty),valid=all.filter(x=>x.d.snapshot.monthly.stock>0&&x.d.snapshot.asOf>=period.periodStart),versions=new Set(all.map(x=>x.d.snapshot.sourceVersion));
  let ranked='';
  if(valid.length===all.length&&valid.length>1&&versions.size===1){
   const compare=(a,b)=>{const x=a.d.snapshot.monthly,y=b.d.snapshot.monthly;return y.met*x.stock-x.met*y.stock||y.met-x.met||y.meetingCount-x.meetingCount;};
   const ordered=[...valid].sort(compare),bench=ordered.filter(x=>compare(x,ordered[0])===0&&x.d.snapshot.monthly.met>0),remind=ordered.filter(x=>compare(x,ordered.at(-1))===0);
   const cards=(rows,label,field)=>rows.map(({store,d})=>`<article><span>${label}</span><h4>${esc(store.store)} · 本期面见${d.snapshot.period.met}套</h4><p>${field==='highlights'?'有效做法与可借鉴之处':'组织卡点分析'}：${esc(d.fields[field]||'当前尚无可展示的复盘内容')}</p>${field==='blockers'?`<p>推动重点：${esc(d.fields.nextActions||'按房源分层落实邀约与面见责任。')}</p>`:''}</article>`).join('');
   ranked=`<div class="sr-synthesis-list">${cards(bench,'月度面见率标杆门店','highlights')}${cards(remind,'月度面见率进展偏慢门店','blockers')}</div><p class="sr-source">按月度全盘面见率优先，同率依次比较面见套数、次数，只展示首末并保留真正并列；本期执行与原因以BP核实为准。</p>`;
  }else if(all.length>1)ranked='<p class="sr-source">各店数据截止版本或日期明细尚未对齐，暂不进行本期首末比较；可逐店核实后再提炼。</p>';
  return `<details class="sr-synthesis"><summary>本期复盘汇总 · 已确认${known.length}/${stores.length}店</summary>${ranked}${known.length?`<details><summary>查看各店已确认做法与改进安排</summary><div class="sr-synthesis-list">${known.map(({store,d})=>`<article><h4>${esc(store.store)} · 本期面见${d.snapshot.period.met??'待核实'}套</h4><p><b>有效做法：</b>${esc(d.fields.highlights||'待BP补充')}</p><p><b>改进与支持：</b>${esc(d.fields.blockers||'待BP补充')}</p><p><b>下期安排：</b>${esc(d.fields.nextActions||'待BP补充')}</p></article>`).join('')}</div></details>`:'<p>各店保存并确认复盘后，在这里汇总有效做法、卡点和下期安排。</p>'}</details>`;
 }

 function regionalSummary(ctx,period,stores){
  const rows=stores.map(store=>({store,d:draft(ctx,period,store)})),saved=rows.filter(x=>x.d.row),snapshots=rows.map(x=>x.d.snapshot),versions=new Set(snapshots.map(s=>s.sourceVersion));
  if(!saved.length||versions.size!==1)return '';
  const sum=field=>snapshots.reduce((n,s)=>n+(Number(s.monthly[field])||0),0),stock=sum('stock'),met=sum('met'),target=sum('target'),nextKnown=rows.every(x=>Number.isInteger(x.d.fields.nextGoal)),nextTotal=nextKnown?rows.reduce((n,x)=>n+x.d.fields.nextGoal,0):null,next=R().suggestNext(snapshots[0]);
  const firstLine=value=>String(value||'').split('\n').find(x=>x.trim()&&!/^【[^】]+】$/.test(x.trim()))||'',textRows=(field,label)=>saved.filter(x=>x.d.fields[field]).map(({store,d})=>`<p><b>${esc(store.store)}：</b>${esc(firstLine(d.fields[field]))}</p>`).join('');
  return `<section class="sr-region-overview"><h4>大区复盘与本周承接</h4><p>截至${esc(snapshots[0].asOf)}，月度目标${target}套，累计面见${met}/${stock}套，面见率${stock?((met/stock)*100).toFixed(2)+'%':'—'}，月度尚差${Math.max(0,target-met)}套。本期已登记面见${snapshots.reduce((n,s)=>n+s.period.met,0)}套。</p>${nextTotal!==null?`<p><b>${esc(next.periodStart)}—${esc(next.periodEnd)}承接${nextTotal}套：</b>${rows.map(({store,d})=>esc(store.store)+' '+d.fields.nextGoal+'套').join('；')}。</p>`:''}<details><summary>查看有效做法与组织卡点</summary>${textRows('highlights','有效做法')}${textRows('blockers','需要提升')}</details><small>覆盖${saved.length}/${stores.length}家门店，目标与进展按同一底表口径汇总。</small></section>`;
 }

 function paint(ctx){
  if(!ctx.host.isConnected)return;if(root.WBReviewVoice?.activeArea&&ctx.host.contains?.(root.WBReviewVoice.activeArea))root.WBReviewVoice.reset();const sel=state.selection.get(ctx.month)||{},period=selectedPeriod(ctx),list=options(ctx),cache=cached(ctx),regions=M().unique(catalog().map(s=>s.region)),stores=catalog().filter(x=>(!ctx.view?.region||x.region===ctx.view.region)&&(!ctx.view?.store||x.store===ctx.view.store));
  ctx.host.innerHTML=`<div class="sr-intro"><p>展开大区和单店，在报告中直接补充执行、做法与卡点；目标和数据分析自动带入。保存后共享，历史周期独立留存。</p><div class="sr-period-bar"><label>复盘类型<select data-sr-control="type" aria-label="大区复盘类型"><option value="weekly" ${sel.type!=='monthly'?'selected':''}>周复盘</option><option value="monthly" ${sel.type==='monthly'?'selected':''}>月复盘</option></select></label><label>复盘周期<select data-sr-control="period" aria-label="大区复盘周期">${list.map(p=>`<option value="${p.periodStart}" ${p.periodStart===period.periodStart?'selected':''}>${esc(p.label||p.periodStart+'—'+p.periodEnd)}</option>`).join('')}</select></label><button class="btn" type="button" data-sr="reload">刷新已保存复盘</button></div><p data-sr-notice class="sr-status" role="status">${esc(cache.error||(!check(ctx)?'进入BP／管理入口后，可查看、填写和共享各店复盘。':cache.loading?'正在读取共享复盘…':'按原始底表自动计算；原因与执行结论由BP核实。'))}</p>${!check(ctx)?'<button class="btn primary" data-ops="login">BP／管理入口</button>':''}</div><div data-sr-synthesis>${synthesis(ctx,period,stores)}</div><div class="sr-regions">${regions.map(region=>{const ss=stores.filter(x=>x.region===region);if(!ss.length)return '';const opened=ctx.view?.region===region||state.open.has(ctx.month+'|'+region);return `<details class="sr-region" data-review-region="${esc(region)}" ${opened?'open':''}><summary><span>${esc(region)}</span><small>${ss.length}家门店 · 直接填写与复制报告</small></summary><div class="sr-region-content">${regionalSummary(ctx,period,ss)}${ss.map(s=>storeHtml(ctx,period,s)).join('')}</div></details>`;}).join('')}</div>`;
 }
 function readForm(form,ctx){const store=catalog().find(s=>s.store===form.dataset.reviewStore),period=selectedPeriod(ctx),d=draft(ctx,period,store);for(const name of Object.keys(fieldsDefault())){const el=form.elements[name];if(!el)continue;d.fields[name]=['periodGoal','nextGoal'].includes(name)?el.value===''?null:Number(el.value):el.value;}d.status=form.elements.confirmed.checked?'confirmed':'draft';return {store,period,d};}
 function dirty(form,ctx){const {d}=readForm(form,ctx);d.dirty=true;const status=form.closest('details').querySelector('[data-sr-status]');if(status)status.textContent=storedStatus(d);if(form.querySelector('[data-sr-analysis]'))form.querySelector('[data-sr-analysis]').innerHTML=analysisHtml(d);const complete=form.querySelector('[data-sr-completion]');if(complete)complete.textContent=d.fields.periodGoal>0?((d.snapshot.period.met/d.fields.periodGoal)*100).toFixed(2)+'%':d.fields.periodGoal===0?'目标为0套':'待确认';}
 async function load(ctx,force=false){
  if(!check(ctx))return;if(state.pending.has(ctx.month))return state.pending.get(ctx.month);
  if(state.cache.has(ctx.month)&&!force)return;
  const actor=state.actor;const previous=cached(ctx);state.cache.set(ctx.month,{...previous,loading:true});
  const p=(async()=>{try{const loaded=await ctx.cloud.storeReview('load',{month:ctx.month});if(state.actor!==actor)return;state.cache.set(ctx.month,{...loaded,loading:false,error:''});for(const [key,d] of state.drafts)if(key.startsWith(ctx.month+'|')){if(!d.dirty)state.drafts.delete(key);else{const row=(loaded.items||[]).find(x=>x.key===d.row?.key||(!d.row&&x.store===d.snapshot.store&&x.payload?.periodType===d.snapshot.periodType&&x.payload?.periodStart===d.snapshot.periodStart&&x.payload?.periodEnd===d.snapshot.periodEnd));if(row&&row.updated_at!==d.row?.updated_at)mergeRemote(d,row);else if(!row&&!d.row){const store=catalog().find(s=>s.store===d.snapshot.store);d.snapshot=currentSnapshot(ctx,d.snapshot,store);}}}}catch(e){if(state.actor===actor)state.cache.set(ctx.month,{...previous,loading:false,error:e.message});}})();state.pending.set(ctx.month,p);return p.finally(()=>{if(state.pending.get(ctx.month)===p)state.pending.delete(ctx.month);const current=state.context;if(state.actor===actor&&current?.month===ctx.month)paint(current);});
 }
 async function save(form,ctx){
  if(root.WBReviewVoice?.recording&&form.contains?.(root.WBReviewVoice.activeArea))throw Error('请先结束语音并核对文字，再保存复盘');
  if(!form.reportValidity())return;const {store,period,d}=readForm(form,ctx),key=draftKey(ctx.month,period,store.store);if(state.saving.has(key))return;if(!check(ctx))throw Error('请先进入BP／管理入口');if(!cached(ctx).businessData)throw Error('共享数据尚未读取完成，请稍后保存');if(Object.keys(d.conflicts||{}).length)throw Error('请先处理上方同时修改的内容，再保存复盘');
  for(const name of ['periodGoal','nextGoal'])if(d.fields[name]!=null&&(!Number.isInteger(d.fields[name])||d.fields[name]<0||d.fields[name]>10000))throw Error('目标须为0—10000的整数，未确认可留空');
  const button=form.querySelector('[type="submit"]');state.saving.add(key);button.disabled=true;const sent=JSON.stringify({fields:d.fields,status:d.status,snapshot:d.snapshot});
  try{const row=await ctx.cloud.storeReview('save',{month:ctx.month,periodType:period.periodType,periodStart:period.periodStart,periodEnd:period.periodEnd,region:store.region,store:store.store,payload:JSON.parse(sent),expectedUpdatedAt:d.row?.updated_at||null});const c=cached(ctx);c.items=[...c.items.filter(x=>x.key!==row.key),row];d.row=row;d.dirty=sent!==JSON.stringify({fields:d.fields,status:d.status,snapshot:d.snapshot});const report=form.closest('details');report.querySelector('[data-sr-status]').textContent=storedStatus(d);form.querySelector('[data-sr-save-note]').textContent=`已共享保存 · ${row.payload.updatedBy||'BP'} · ${stamp(row.updated_at)}`;const summary=ctx.host.querySelector('[data-sr-synthesis]');if(summary)summary.innerHTML=synthesis(ctx,period,catalog().filter(s=>(!ctx.view?.region||s.region===ctx.view.region)&&(!ctx.view?.store||s.store===ctx.view.store)));note(ctx,d.dirty?'已保存提交时的版本；仍有后续修改待保存。':'已保存本店复盘，其他BP可在本模块查看和修改。');}
  catch(e){note(ctx,/其他|更新|冲突/.test(e.message)?e.message+'。当前填写已保留，请先复制报告，刷新后合并修改。':e.message);}
  finally{state.saving.delete(key);if(button.isConnected)button.disabled=false;}
 }
 function exportBusiness(ctx,snapshot){
  const member=ctx.cloud.member,privateData=ctx.privateData,business=privateData??cached(ctx).businessData;
  if(!member)throw Error('请先进入BP／管理入口并读取共享数据');
  if(!business||!Array.isArray(business.housing)||!Array.isArray(business.meetings))throw Error('本店个人明细尚未读取完成，请刷新共享数据后重试');
  if((privateData!=null||Object.hasOwn(business,'reader'))&&business.reader!==member)throw Error('个人明细不属于当前登录账号，请刷新共享数据后重试');
  const source=business.imports?.[0],asOf=R().isoDate(source?.as_of),version=String(source?.created_at||'');
  const sourceError=()=>Error('复盘与个人明细底表版本不一致，请先刷新共享数据并更新本期底表数据');
  if(!asOf||!version||asOf.slice(0,7)!==snapshot.month||(business.month&&business.month!==snapshot.month)||(source.month&&source.month!==snapshot.month)||snapshot.asOf!==asOf||snapshot.sourceVersion!==version)throw sourceError();
  const homes=M().active(M().inScope(business.housing,{region:snapshot.region,store:snapshot.store}));
  if(!homes.length)throw Error('当前账号尚未读取本店私有房源明细，请刷新共享数据或确认已授权范围');
  const hasName=homes.some(h=>Object.hasOwn(h,'维护人姓名')&&String(h['维护人姓名']??'').trim()&&!['—','-','/','未填写','未分配'].includes(String(h['维护人姓名']).trim()));
  if(!hasName)throw Error('本店个人明细未读取到维护人姓名，请刷新共享数据或核实原始底表后再生成');
  // Compare aggregate facts, never join original IDs to the review API's hashed IDs.
  // Feedback classification availability can differ between the private and aggregate APIs.
  const rebuilt=R().makeSnapshot({month:snapshot.month,region:snapshot.region,store:snapshot.store,periodType:snapshot.periodType,periodStart:snapshot.periodStart,periodEnd:snapshot.periodEnd,housing:business.housing,meetings:business.meetings,goals:{[snapshot.store]:snapshot.monthly.target},asOf,sourceVersion:version,qualityAvailable:false});
  const counts=s=>({monthly:Object.fromEntries(['target','stock','met','meetingCount','storeTopStock','storeTopMet','unitTopStock','unitTopMet','gift'].map(k=>[k,s.monthly?.[k]])),period:Object.fromEntries(['met','meetingCount','storeTopMet','unitTopMet','pendingDateCount'].map(k=>[k,s.period?.[k]])),groups:[...(s.groups||[])].sort((a,b)=>M().compareGroup(a.group,b.group)).map(g=>Object.fromEntries(['group','stock','met','meetingCount','monthlyMet','storeTopStock','storeTopMet','unitTopStock','unitTopMet'].map(k=>[k,g[k]])))});
  if(!equal(counts(snapshot),counts(rebuilt)))throw sourceError();
  return business;
 }
 async function image(form,ctx,preview=false){
  if(!check(ctx)||!cached(ctx).businessData)throw Error('请先进入BP／管理入口并读取共享数据');
  if(state.imageBusy)throw Error('正在生成复盘长图，请稍候');
  if(root.WBReviewVoice?.recording&&form.contains?.(root.WBReviewVoice.activeArea))throw Error('请先结束语音并核对文字，再复制长图');
  if(!root.WBStoreReviewEvidence?.image)throw Error('复盘数据图片尚未载入，请刷新后重试');
  const {d}=readForm(form,ctx),snapshot=clone(d.snapshot),business=exportBusiness(ctx,snapshot),report=reportData(d),actor=state.actor,member=ctx.cloud.member,privateData=ctx.privateData,version=business.imports?.[0]?.created_at||'',reviewVersion=cached(ctx).businessData?.imports?.[0]?.created_at||'',periodKey=reviewKey(selectedPeriod(ctx),snapshot.store),content=JSON.stringify({fields:d.fields,status:d.status,snapshot:d.snapshot}),buttons=[form.querySelector('[data-sr="image"]'),form.querySelector('[data-sr="preview-image"]')].filter(Boolean);
  state.imageBusy=true;buttons.forEach(b=>b.disabled=true);note(ctx,'正在合成复盘正文及本店、店组、个人数据，全部内容保留在一张长图中。');
  try{
   const blob=await root.WBStoreReviewEvidence.image({report,snapshot,businessData:business,periodGoal:d.fields.periodGoal});
   if(state.context!==ctx||state.actor!==actor||ctx.cloud.member!==member||!check(ctx)||!ctx.host.isConnected||form.isConnected===false||reviewKey(selectedPeriod(ctx),snapshot.store)!==periodKey||(cached(ctx).businessData?.imports?.[0]?.created_at||'')!==reviewVersion||ctx.privateData!==privateData||(business.imports?.[0]?.created_at||'')!==version||exportBusiness(ctx,snapshot)!==business)throw Error('查看范围或底表已变化，请按当前内容重新生成长图');
   const latest=readForm(form,ctx).d;if(JSON.stringify({fields:latest.fields,status:latest.status,snapshot:latest.snapshot})!==content)throw Error('复盘填写已变化，已保留当前内容，请重新生成长图');
   if(!preview&&navigator.clipboard?.write&&root.ClipboardItem){try{await navigator.clipboard.write([new root.ClipboardItem({'image/png':blob})]);note(ctx,'完整复盘长图已复制，含本店、店组和个人数据，可直接粘贴给管理者。');return;}catch{}}
   showImage(blob,d,ctx);
  }finally{state.imageBusy=false;buttons.forEach(b=>{if(b.isConnected)b.disabled=false;});}
 }
 function showImage(blob,d,ctx){
  for(const url of state.urls)URL.revokeObjectURL(url);state.imageBlobs=[blob];state.urls=[URL.createObjectURL(blob)];let dialog=document.getElementById('store-review-image-dialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='store-review-image-dialog';dialog.className='ops-dialog sr-image-dialog';document.body.append(dialog);}
  const canCopy=!!(navigator.clipboard?.write&&root.ClipboardItem);
  dialog.innerHTML=`<button type="button" class="btn" data-sr="close-image">关闭</button><h2>${esc(d.snapshot.store)} · 完整复盘长图</h2><p>复盘正文在上，本店、店组、个人数据在下，合并为一张图片。</p><div class="sr-image-page">${canCopy?'<button type="button" class="btn" data-sr="copy-image">复制整张长图</button>':''}<a class="btn primary" href="${state.urls[0]}" download="${esc(d.snapshot.store+'_'+d.snapshot.periodStart+'_'+d.snapshot.periodEnd+'_面见复盘及数据.png')}">下载整张长图</a><img src="${state.urls[0]}" alt="${esc(d.snapshot.store)}完整复盘长图（含店组和个人数据）"></div>`;dialog.showModal();note(ctx,'完整复盘长图已生成，复制或下载的都是同一张图片。');
 }
 function text(){const ctx=state.context;if(!ctx)return '';const period=selectedPeriod(ctx),stores=catalog().filter(s=>(!ctx.view?.region||s.region===ctx.view.region)&&(!ctx.view?.store||s.store===ctx.view.store));return `大区${period.periodType==='monthly'?'月':'周'}复盘｜${period.periodStart}—${period.periodEnd}\n\n`+stores.map(s=>{const report=reportData(draft(ctx,period,s));return [report.title,report.subtitle,...report.sections.flatMap(x=>[x.title,...x.lines])].join('\n');}).join('\n\n');}
 function mount(ctx){
  if(!ctx.host)return;const actor=ctx.cloud.member?.login_id||ctx.cloud.member?.display_name||'guest';if(state.actor!==actor){state.actor=actor;state.cache.clear();state.pending.clear();state.drafts.clear();state.open.clear();state.aiDrafts.clear();root.WBReviewVoice?.reset();root.WBReviewAI?.stop();}
  if(ctx.reviewEdition&&(!state.selection.has(ctx.month)||state.context?.month!==ctx.month||state.context?.reviewEdition!==ctx.reviewEdition))state.selection.set(ctx.month,{type:'weekly',start:ctx.reviewPeriodStart});
  state.context=ctx;paint(ctx);const cachedVersion=cached(ctx).businessData?.imports?.[0]?.created_at;load(ctx,Boolean(cachedVersion&&ctx.sourceVersion&&cachedVersion!==ctx.sourceVersion));
 }
 document.addEventListener('toggle',e=>{const el=e.target,ctx=state.context;if(!ctx||!(el instanceof HTMLElement))return;const key=el.dataset.reviewRegion?ctx.month+'|'+el.dataset.reviewRegion:el.dataset.reviewStore?draftKey(ctx.month,selectedPeriod(ctx),el.dataset.reviewStore):null;if(key)el.open?state.open.add(key):state.open.delete(key);},true);
 document.addEventListener('input',e=>{const ctx=state.context,form=e.target.closest('.sr-form');if(e.target.dataset?.srAiResult){const wrap=e.target.closest('.sr-field-wrap'),a=state.aiDrafts.get(wrap?.dataset.srFieldKey);if(a)a.result=e.target.value;return;}if(ctx&&form)dirty(form,ctx);});
 document.addEventListener('change',e=>{const ctx=state.context;if(!ctx)return;const control=e.target.dataset.srControl;if(control){const old=state.selection.get(ctx.month)||{};state.selection.set(ctx.month,control==='type'?{type:e.target.value,start:null}:{...old,start:e.target.value});paint(ctx);}else if(e.target.closest('.sr-form'))dirty(e.target.closest('.sr-form'),ctx);});
 document.addEventListener('submit',e=>{if(!e.target.matches('.sr-form'))return;e.preventDefault();const ctx=state.context;if(ctx)save(e.target,ctx).catch(err=>note(ctx,err.message));});
 document.addEventListener('click',async e=>{const button=e.target.closest('[data-sr]'),ctx=state.context;if(!button||!ctx)return;const action=button.dataset.sr,form=button.closest('.sr-form');try{
  if(action==='reload'){await load(ctx,true);note(ctx,'已刷新已保存复盘；当前未保存填写继续保留。');return;}
  if(action==='close-image'){document.getElementById('store-review-image-dialog').close();return;}
  if(action==='copy-image'){const blob=state.imageBlobs[0];if(!blob||!navigator.clipboard?.write||!root.ClipboardItem)throw Error('当前浏览器不支持复制，请下载整张长图');try{await navigator.clipboard.write([new root.ClipboardItem({'image/png':blob})]);note(ctx,'整张复盘长图已复制，包含正文、本店、店组和个人数据。');}catch{note(ctx,'浏览器未允许复制，请下载这张长图后发送。');}return;}
  if(!form)return;const {d}=readForm(form,ctx);
  if(action==='voice-field'){voiceField(form,button.dataset.field);return;}
  if(action==='voice-end'){root.WBReviewVoice?.stop();return;}
  if(action==='ai-field'){await organizeField(form,button.dataset.field,ctx);return;}
  if(action==='ai-cancel'){const {key}=fieldParts(form,button.dataset.field);state.aiDrafts.get(key)?.controller?.abort();return;}
  if(action==='ai-apply'||action==='ai-restore'){applyFieldAI(form,button.dataset.field,ctx,action==='ai-restore');return;}
  if(action==='resolve'){const field=button.dataset.field;if(button.dataset.choice==='remote'){if(field==='status')d.status=d.conflicts[field];else d.fields[field]=d.conflicts[field];}delete d.conflicts[field];d.dirty=true;paint(ctx);return;}
  if(action==='suggest'){const next=R().suggestNext(d.snapshot);form.elements.nextGoal.value=next.goal??'';const userText=form.elements.nextActions.value.trim();if(!userText)form.elements.nextActions.value=next.actions||'';form.querySelector('[data-sr-suggestion]').textContent=next.explanation+(userText?' 已保留BP填写的举措，请结合建议自行调整。':'');dirty(form,ctx);return;}
  if(action==='latest'){const {store,period}=readForm(form,ctx);await load(ctx,true);if(cached(ctx).error)throw Error(cached(ctx).error);const latest=draft(ctx,period,store);latest.snapshot=currentSnapshot(ctx,period,store);latest.dirty=true;paint(ctx);note(ctx,'已带入最新底表；填写内容保留，点击保存后才更新共享报告。');return;}
  if(action==='image'||action==='preview-image')await image(form,ctx,action==='preview-image');
 }catch(err){note(ctx,err.message||'操作暂未完成，请重试');}});
 root.addEventListener?.('beforeunload',e=>{if([...state.drafts.values()].some(d=>d.dirty)){e.preventDefault();e.returnValue='';}});
 root.WBStoreReviews={mount,text,state,selectedPeriod};
})(window);

