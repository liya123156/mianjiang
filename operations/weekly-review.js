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
  return `<div class="weekly-review-toolbar"><label for="review-week-filter">复盘周期<select id="review-week-filter"><option value="${C.id}" ${old?'':'selected'}>12月1日—6日 · 本期复盘</option><option value="${B.id}" ${old?'selected':''}>12月1日—6日 · 更新前版本</option></select></label><div><span class="weekly-review-badge">${old?'历史版本':'12月首周'}</span><p>${old?'复盘周期：12月1日—6日':'本周执行：12月7日—13日'}</p></div></div><p class="weekly-review-source"><a href="?month=2026-11&tab=review">查看11月月度复盘</a></p>`;
 }
 function conclusion(){return '<div class="weekly-review-meeting"><h3>首周整体达成</h3><p>'+E(C.conclusion)+'</p></div>';}
 function gifts(){return '<div class="weekly-review-meeting"><h3>'+E(C.gifts.title)+'</h3>'+paragraphs(C.gifts.paragraphs)+'</div>';}
 function quality(){
  const report=C.reportReview;
  const cards=report.stats.map((row,index)=>'<article><span>'+E(row.label)+'</span><strong>'+row.value+'<small>'+(index<2?'份':'条')+'</small></strong><p>'+E(row.note)+'</p></article>').join('');
  const table='<div class="weekly-report-table-wrap"><table class="weekly-report-table"><caption>五大区城市报告送出情况</caption><thead><tr><th>大区</th><th>12月1日—6日</th><th>累计登记</th><th>本期进展</th></tr></thead><tbody>'+report.regionStats.map(row=>'<tr><th scope="row">'+E(row.region)+'</th><td>'+row.monthCount+'份</td><td>'+row.cumulative+'份</td><td><span class="weekly-report-status '+(row.monthCount>=27?'leading':'followup')+'">'+(row.monthCount>=27?'相对较快':'需重点跟进')+'</span></td></tr>').join('')+'</tbody></table></div>';
  return '<div class="weekly-review-meeting"><h3>'+E(report.title)+'</h3><div class="weekly-report-metrics">'+cards+'</div><p>'+E(report.summary)+'</p>'+table+'<p class="weekly-review-source">报告送出覆盖21家门店。以下数量为系统登记送出量，低登记门店需结合实际库存核查送出与录入差异。</p><h3 class="weekly-review-subsection">问题门店与改进动作</h3><div class="weekly-review-quality">'+report.rows.map(row=>'<article><h4>'+E(row.topic)+'</h4><p><b>具体问题：</b>'+E(row.fact)+'</p><p><b>推进动作：</b>'+E(row.action)+'</p></article>').join('')+'</div></div>';
 }
 function highlights(view){
  const rows=[...C.benchmark.map(row=>({...row,tone:'benchmark',label:'本周标杆 · 做法待萃取'})),...C.reminders.map(row=>({...row,tone:'reminder',label:'重点提升 · 单店差异化推动'}))].filter(row=>relevant(view,row));
  return '<div class="weekly-review-meeting"><h3>门店运营重点</h3><div class="weekly-review-store-grid">'+(rows.map(row=>`<article class="weekly-review-store ${row.tone}"><span>${E(row.label)}</span><h3>${E(row.store)}</h3><p>${E(row.fact)}</p><p><b>BP承接：</b>${E(row.action)}</p></article>`).join('')||'<p>结合本店进展，承接报告运营、通关学习及反馈收集，并推动重点房源邀约与面见。</p>')+'</div></div>';
 }
 function scopedRegions(view){
  if(view.scope==='company')return C.regions;
  const region=C.regions.find(row=>row.region===(view.region||view.name));if(!region)return [];
  if(view.scope==='region')return [region];
  const store=region.storeActions.find(row=>row.store===(view.store||view.name));
  return [store?{...store,region:region.region,title:store.store}:{region:region.region,title:view.store||view.name,done:[],issues:['本店执行进展需进一步核实。'],next:['承接本区统一动作：核对报告库存与录入、检核学习通关、收集真实正反馈；结合本店面见进展与店总明确具体安排。']}];
 }
 function regional(view){return '<div class="weekly-review-meeting"><span class="weekly-review-kicker">12月1日—6日 · '+E(view.scope==='company'?'五大区':view.store||view.region||view.name)+'</span><div class="weekly-review-regions">'+scopedRegions(view).map(row=>`<article><h3>${E(row.title||row.region)}</h3>${row.done.length?'<h4>已推动的动作</h4>'+list(row.done):''}${row.issues.length?'<h4>问题与待核实事项</h4>'+list(row.issues):''}<h4>本周承接</h4>${list(row.next)}</article>`).join('')+'</div></div>';}
 function plan(){return `<div class="weekly-review-meeting"><span class="weekly-review-kicker">12月7日—13日</span><h3 class="weekly-plan-heading">一、定量目标</h3><div class="weekly-review-goals">${[['首周月累计','57套','截至12月6日 · 19%'],['本周净增目标','80套','排除上周已面见房源'],['周末累计目标','137套','月目标300套 · 45.67%']].map(([label,value,note])=>`<article><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join('')}</div><p>本周新增面见按房源去重。上周已面见、本周再次面见的房源，不计入净增80套。周末以月累计达到137套检核。</p><p><b>正反馈目标：</b>每店至少收集1条，全司不少于21条。</p><h3 class="weekly-plan-heading">二、本周核心举措</h3><p>${E(C.qualitativeGoal)}</p><div class="weekly-review-action-grid">${C.actions.map((action,i)=>`<article><span class="weekly-review-action-no">0${i+1}</span><h3>${E(action.title)}</h3><p class="weekly-review-owner">${E(action.owner)}</p>${list(action.steps)}<p class="weekly-review-check"><b>检核：</b>${E(action.check)}</p></article>`).join('')}</div></div>`;}
 function editorNote(kind){return historical()?`<p class="weekly-review-source">暂无${kind==='regional'?'12月首周单店复盘记录':'12月首周全司周计划'}。</p>`:'';}
 function text(view,baseText){
  if(historical()){const saved=B.views[key(view)];return `12月1日—6日复盘 · 更新前版本｜${view.name}\n历史统计截至12月6日\n\n${saved?.text||''}\n\n五、大区周／月复盘\n更新前未保存12月单店周复盘记录。后续补充可在原系统记录入口查询。\n\n六、全司周目标及核心策略\n更新前未保存12月首周全司周计划。\n\n逐房反馈原文持续保留在原系统，当前反馈可能包含后续补录。`;}
  const firstFour=baseText.indexOf('\n\n四、'),start=baseText.indexOf('一、本月目标达成结果'),base=(firstFour>=0?baseText.slice(0,firstFour):baseText).slice(start>=0?start:0).replace('一、本月目标达成结果\n','一、本月目标达成结果\n'+C.conclusion+'\n\n');
  return `12月1日—6日面见复盘｜${view.name}\n本周执行：12月7日—13日\n\n${base}\n\n城市报告运营复盘\n${C.reportReview.summary}\n${C.reportReview.regionStats.map(x=>x.region+'：12月1日—6日'+x.monthCount+'份，累计'+x.cumulative+'份。').join('\n')}\n\n问题门店与改进动作\n${C.reportReview.rows.map(x=>x.topic+'\n具体问题：'+x.fact+'\n推进动作：'+x.action).join('\n\n')}\n\n四、标杆门店与重点提醒\n${[...C.benchmark,...C.reminders].filter(x=>relevant(view,x)).map(x=>x.store+'：'+x.fact+'\nBP承接：'+x.action).join('\n\n')||'结合本店实际推动报告运营、通关、正反馈收集和重点房源邀约。'}\n\n五、大区周／月复盘\n${scopedRegions(view).map(x=>[x.title||x.region,...(x.done.length?['已推动：',...x.done]:[]),...(x.issues.length?['问题与待核实：',...x.issues]:[]),'本周承接：',...x.next].join('\n')).join('\n\n')}\n\n六、全司周目标及核心策略\n${C.strategyText}`;
 }
 const editorContext=kind=>({reviewEdition:selected(),reviewPeriodStart:kind==='regional'?C.reviewedPeriodStart:historical()?B.periodStart:C.periodStart});
 root.WBWeeklyReview={selected,historical,select,context,toolbar,conclusion,gifts,quality,highlights,regional,plan,editorNote,editorContext,text};
})(typeof window==='object'?window:globalThis);
