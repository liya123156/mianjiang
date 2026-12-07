/* Published weekly editions; live source records and BP editors remain separate. */
(function(root){
 'use strict';
 const C=root.WBWeeklyReviewContent,B=root.WBReviewBaseline;
 const E=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const key=view=>view.scope==='company'?'company':view.scope+':'+view.name;
 const selected=()=>new URL(root.location.href).searchParams.get('reviewWeek')===B.id?B.id:C.id;
 const historical=()=>selected()===B.id;
 const list=items=>'<ul>'+items.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>';
 const paragraphs=items=>items.map(x=>'<p>'+E(x)+'</p>').join('');
 const relevant=(view,row)=>view.scope==='company'||(view.scope==='region'?row.region===(view.region||view.name):row.store===(view.store||view.name));
 function select(id){const url=new URL(root.location.href);url.searchParams.set('month',C.month);url.searchParams.set('tab','review');url.searchParams.set('reviewWeek',id===B.id?B.id:C.id);url.hash='';root.history.pushState(null,'',url);}
 function context(month,view){
  if(month!==C.month||!historical())return null;
  const saved=B.views[key(view)];if(!saved)return null;
  return {view,s:{region:view.region||'',store:view.scope==='store'?(view.store||view.name):''},progress:saved.progress,root:saved.progress.rows.find(row=>row._level===view.scope)||saved.progress.rows[0],quality:saved.quality,facts:null,d:{imports:[{as_of:B.cutoff,created_at:B.sourceVersion}],housing:[],meetings:[]},archived:true,archiveHighlightsHtml:saved.highlightsHtml,archiveText:saved.text};
 }
 function toolbar(){
  const old=historical();
  return `<div class="weekly-review-toolbar"><label for="review-week-filter">复盘周次<select id="review-week-filter"><option value="${C.id}" ${old?'':'selected'}>12月7日复盘 · 本周（12月7日—13日）</option><option value="${B.id}" ${old?'selected':''}>12月1日—6日 · 更新前版本</option></select></label><div><span class="weekly-review-badge">${old?'历史留存':'本周已更新'}</span><p>${old?'保留本次更新前的原页面统计及分析，数据固定截至12月6日；未补写此前没有保存的会议记录。':'会议复盘：12月1日—6日 · 本周执行：12月7日—13日。会议结论按周保存，月度数据随系统更新。'}</p></div></div><p class="weekly-review-source">${old?'逐房反馈及后续补充仍从原系统读取；历史统计不会随新数据变动。':'依据12月7日复盘会议及已确认调整更新。原系统中的每条面见反馈继续保留，可在第三项查看。'} <a href="?month=2026-11&tab=review">查看11月月度复盘</a></p>`;
 }
 function conclusion(){return '<div class="weekly-review-meeting"><span class="weekly-review-kicker">12月7日会议结论 · 截至12月6日</span><p>'+E(C.conclusion)+'</p></div>';}
 function gifts(){return '<div class="weekly-review-meeting"><h3>'+E(C.gifts.title)+'</h3>'+paragraphs(C.gifts.paragraphs)+'</div>';}
 function quality(){return '<div class="weekly-review-meeting"><h3>'+E(C.reportReview.title)+'</h3><p class="weekly-review-source">报告运营覆盖21家门店；业主面见目标适用18家有在售房源的门店。</p><div class="weekly-review-quality">'+C.reportReview.rows.map(row=>'<article><h4>'+E(row.topic)+'</h4><p><b>复盘发现：</b>'+E(row.fact)+'</p><p><b>本周承接：</b>'+E(row.action)+'</p></article>').join('')+'</div></div>';}
 function highlights(view){
  const rows=[...C.benchmark.map(row=>({...row,tone:'benchmark',label:'本周标杆 · 做法待萃取'})),...C.reminders.map(row=>({...row,tone:'reminder',label:'重点提升 · 单店差异化推动'}))].filter(row=>relevant(view,row));
  return '<div class="weekly-review-meeting"><span class="weekly-review-kicker">12月7日会议明确的门店运营重点</span><div class="weekly-review-store-grid">'+(rows.map(row=>`<article class="weekly-review-store ${row.tone}"><span>${E(row.label)}</span><h3>${E(row.store)}</h3><p>${E(row.fact)}</p><p><b>BP承接：</b>${E(row.action)}</p></article>`).join('')||'<p>本次会议未将当前范围列为标杆或重点提醒门店。继续结合本店进展承接报告运营、通关及反馈收集。</p>')+'</div></div>';
 }
 function scopedRegions(view){
  if(view.scope==='company')return C.regions;
  const region=C.regions.find(row=>row.region===(view.region||view.name));if(!region)return [];
  if(view.scope==='region')return [region];
  const store=region.storeActions.find(row=>row.store===(view.store||view.name));
  return [store?{...store,region:region.region,title:store.store}:{region:region.region,title:view.store||view.name,done:[],issues:['本次会议未单列本店的执行结果，不推定已完成。'],next:['承接本区统一动作：核对报告库存与录入、检核学习通关、收集真实正反馈；结合本店面见进展与店总明确具体安排。']}];
 }
 function regional(view){return '<div class="weekly-review-meeting"><span class="weekly-review-kicker">12月7日会议记录 · '+E(view.scope==='company'?'五大区':view.store||view.region||view.name)+'</span><div class="weekly-review-regions">'+scopedRegions(view).map(row=>`<article><h3>${E(row.title||row.region)}</h3>${row.done.length?'<h4>已推动的动作</h4>'+list(row.done):''}${row.issues.length?'<h4>问题与待核实事项</h4>'+list(row.issues):''}<h4>本周承接</h4>${list(row.next)}</article>`).join('')+'</div></div>';}
 function plan(){return `<div class="weekly-review-meeting"><span class="weekly-review-kicker">12月7日—13日 · 会议确认版</span><div class="weekly-review-goals">${[['首周月累计','57套','截至12月6日 · 19%'],['本周净增目标','80套','排除上周已面见房源'],['周末累计目标','137套','月目标300套 · 45.67%']].map(([label,value,note])=>`<article><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join('')}</div><p><b>目标口径：</b>本周新增面见按房源去重。上周已面见、本周再次面见的房源，不计入净增80套。周末以月累计达到137套检核。</p><p><b>定性目标：</b>${E(C.qualitativeGoal)}</p><div class="weekly-review-action-grid">${C.actions.map((action,i)=>`<article><span class="weekly-review-action-no">0${i+1}</span><h3>${E(action.title)}</h3><p class="weekly-review-owner">${E(action.owner)}</p>${list(action.steps)}<p class="weekly-review-check"><b>检核：</b>${E(action.check)}</p></article>`).join('')}</div></div>`;}
 function editorNote(kind){return historical()?`<p class="weekly-review-source">更新前没有已保存的${kind==='regional'?'12月单店周复盘记录':'12月首周全司周计划'}。下方保留原有记录入口，便于查询与后续补充；新补充内容不改变上方历史统计。</p>`:'';}
 function text(view,baseText){
  if(historical()){const saved=B.views[key(view)];return `12月1日—6日复盘 · 更新前版本｜${view.name}\n历史统计截至12月6日\n\n${saved?.text||''}\n\n五、大区周／月复盘\n更新前未保存12月单店周复盘记录。后续补充可在原系统记录入口查询。\n\n六、全司周目标及核心策略\n更新前未保存12月首周全司周计划。\n\n逐房反馈原文持续保留在原系统，当前反馈可能包含后续补录。`;}
  const firstFour=baseText.indexOf('\n\n四、'),base=firstFour>=0?baseText.slice(0,firstFour):baseText;
  return `12月7日复盘｜${view.name}\n复盘周期：12月1日—6日；本周执行：12月7日—13日\n\n会议结论（截至12月6日）\n${C.conclusion}\n\n${base}\n\n伴手礼本周承接\n${C.gifts.paragraphs.join('\n')}\n\n城市报告运营复盘\n${C.reportReview.rows.map(x=>x.topic+'\n复盘发现：'+x.fact+'\n本周承接：'+x.action).join('\n\n')}\n\n四、标杆门店与重点提醒\n${[...C.benchmark,...C.reminders].filter(x=>relevant(view,x)).map(x=>x.store+'：'+x.fact+'\nBP承接：'+x.action).join('\n\n')||'本次会议未单列当前门店，继续结合单店实际推动。'}\n\n五、大区周／月复盘\n${scopedRegions(view).map(x=>[x.title||x.region,...(x.done.length?['已推动：',...x.done]:[]),...(x.issues.length?['问题与待核实：',...x.issues]:[]),'本周承接：',...x.next].join('\n')).join('\n\n')}\n\n六、全司周目标及核心策略\n${C.strategyText}`;
 }
 const editorContext=kind=>({reviewEdition:selected(),reviewPeriodStart:kind==='regional'?C.reviewedPeriodStart:historical()?B.periodStart:C.periodStart});
 root.WBWeeklyReview={selected,historical,select,context,toolbar,conclusion,gifts,quality,highlights,regional,plan,editorNote,editorContext,text};
})(typeof window==='object'?window:globalThis);
