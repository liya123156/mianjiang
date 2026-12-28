/* Published weekly editions; live source records and BP editors remain separate. */
(function(root){
 'use strict';
 const C=root.WBWeeklyReviewContent,B=root.WBReviewBaseline;
 const E=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const key=view=>view.scope==='company'?'company':view.scope+':'+view.name;
 const edition=id=>[B.id,C.id,root.WBDec14?.id,root.WBDec21?.id,root.WBDec28?.id].filter(Boolean).includes(id)?id:(root.WBDec28?.id||root.WBDec21?.id||root.WBDec14?.id||C.id);
 const selected=()=>edition(new URL(root.location.href).searchParams.get('reviewWeek'));
 const current28=()=>selected()===root.WBDec28?.id;
 const current21=()=>selected()===root.WBDec21?.id;
 const current14=()=>selected()===root.WBDec14?.id;
 const historical=()=>selected()===B.id;
 const list=items=>'<ul>'+items.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>';
 const paragraphs=items=>items.map(x=>'<p>'+E(x)+'</p>').join('');
 const relevant=(view,row)=>view.scope==='company'||(view.scope==='region'?row.region===(view.region||view.name):row.store===(view.store||view.name));
 function select(id){const url=new URL(root.location.href);url.searchParams.set('month',C.month);url.searchParams.set('tab','review');url.searchParams.set('reviewWeek',edition(id));url.hash='';root.history.pushState(null,'',url);}
 function context(month,view){
  if(month!==C.month||current21()||current28())return null;
  if(current14())return root.WBClosureDec13(view);
  const saved=B.views[key(view)];if(!saved)return null;
  return {view,s:{region:view.region||'',store:view.scope==='store'?(view.store||view.name):''},progress:saved.progress,root:saved.progress.rows.find(row=>row._level===view.scope)||saved.progress.rows[0],quality:saved.quality,facts:null,d:{imports:[{as_of:B.cutoff,created_at:B.sourceVersion}],housing:[],meetings:[]},archived:true,archiveHighlightsHtml:saved.highlightsHtml,archiveText:saved.text};
 }
 function toolbar(){
  const old=historical(),latest=current14();
  const choices=[[root.WBDec28?.id,'12月21日—27日 · 本期复盘'],[root.WBDec21?.id,'12月14日—20日 · 第三周复盘'],[root.WBDec14?.id,'12月7日—13日 · 第二周复盘'],[C.id,'12月1日—6日 · 首周复盘'],[B.id,'12月1日—6日 · 更新前版本']];
  return '<div class="weekly-review-toolbar"><label for="review-week-filter">复盘周期<select id="review-week-filter">'+choices.filter(([id])=>id).map(([id,label])=>'<option value="'+id+'" '+(id===selected()?'selected':'')+'>'+label+'</option>').join('')+'</select></label><div><span class="weekly-review-badge">'+(current28()?'12月第四周':current21()?'12月第三周':latest?'12月第二周':old?'历史版本':'12月首周')+'</span><p>'+(current28()?'年末冲刺 · 12月28日—31日':current21()?'本周执行 · 12月21日—27日':latest?'执行周期 · 12月14日—20日':old?'复盘周期 · 12月1日—6日':'执行周期 · 12月7日—13日')+'</p></div></div><p class="weekly-review-source"><a href="?month=2026-11&tab=review">查看11月月度复盘</a></p>';
 }
 function content(view){
  if(!current14())return C;
  const saved=root.WBCompanyWeekPlan?.state?.cache?.get(C.month)?.items?.find(row=>row.payload?.periodStart===selected());
  return root.WBDec14Sections.content(view,saved?.payload||root.WBDec14.plan.payload);
 }
 function conclusion(view){
  const c=content(view);
  return '<div class="weekly-review-meeting"><h3>'+E(c.conclusionTitle||'首周整体达成')+'</h3>'+paragraphs(c.conclusion.split('\n'))+'</div>';
 }
 function gifts(view){
  const g=content(view).gifts;
  return '<div class="weekly-review-meeting"><h3>'+E(g.title)+'</h3>'+paragraphs(g.paragraphs)+'</div>';
 }
 function quality(){
  const report=content().reportReview;
  const cards=report.stats.map((row,index)=>'<article><span>'+E(row.label)+'</span><strong>'+row.value+'<small>'+(row.unit||(index<2?'份':'条'))+'</small></strong><p>'+E(row.note)+'</p></article>').join('');
  const table=report.dates?'<div class="weekly-report-table-wrap"><table class="weekly-report-table"><caption>五大区城市报告送出情况</caption><thead><tr><th>大区</th>'+report.dates.map(d=>'<th>'+E(d)+'</th>').join('')+'</tr></thead><tbody>'+report.regionStats.map(([name,...counts])=>'<tr><th scope="row">'+E(name)+'</th>'+counts.map(n=>'<td>'+n+'份</td>').join('')+'</tr>').join('')+'</tbody></table></div>':
    '<div class="weekly-report-table-wrap"><table class="weekly-report-table"><caption>五大区城市报告送出情况</caption><thead><tr><th>大区</th><th>12月1日—6日</th><th>累计登记</th><th>本期进展</th></tr></thead><tbody>'+report.regionStats.map(row=>'<tr><th scope="row">'+E(row.region)+'</th><td>'+row.monthCount+'份</td><td>'+row.cumulative+'份</td><td><span class="weekly-report-status '+(row.monthCount>=27?'leading':'followup')+'">'+(row.monthCount>=27?'相对较快':'需重点跟进')+'</span></td></tr>').join('')+'</tbody></table></div>';
  return '<div class="weekly-review-meeting"><h3>'+E(report.title)+'</h3><div class="weekly-report-metrics">'+cards+'</div><p>'+E(report.summary)+'</p>'+table+'<p class="weekly-review-source">'+E(report.note||'报告送出覆盖21家门店。以下数量为系统登记送出量，低登记门店需结合实际库存核查送出与录入差异。')+'</p><h3 class="weekly-review-subsection">问题门店与改进动作</h3><div class="weekly-review-quality">'+report.rows.map(row=>'<article><h4>'+E(row.topic)+'</h4><p><b>具体问题：</b>'+E(row.fact)+'</p><p><b>推进动作：</b>'+E(row.action)+'</p></article>').join('')+'</div></div>';
 }
 function featureRows(view,c=content(view)){
  if(c.focus)return [...c.focus.cases,...c.focus.attention];
  return [...c.benchmark.map(row=>({...row,tone:'benchmark',label:row.label||'本周标杆 · 做法待萃取'})),...c.reminders.map(row=>({...row,tone:'reminder',label:row.label||'重点提升 · 单店差异化推动'}))].filter(row=>relevant(view,row));
 }
 function weeklyFocusHtml(c){
  const {cases,attention}=c.focus;
  const tags=row=>row.tags.map(tag=>'<span class="d14-tag">'+E(tag)+'</span>').join('');
  const examples=cases.map(row=>'<article class="weekly-review-store benchmark"><span>'+E(row.label)+'</span><h3>'+E(row.store)+'</h3>'+tags(row)+
    '<p>'+E(row.fact)+'</p>'+(row.steps?'<details class="weekly-review-extra"><summary>新出房，秒见！</summary>'+list(row.steps)+'<p>'+E(row.quote)+'</p></details>':'')+
    '<p><b>BP跟进｜</b>'+E(row.action)+'</p></article>').join('');
  const stores=attention.map(row=>'<tr class="d14-watch '+row.tone+'"><th scope="row">'+E(row.store)+'<div>'+tags(row)+'</div></th>'+
    '<td data-label="上周净增">'+row.prior+'套</td><td data-label="本周目标">'+E(row.target==null?'—':row.target+'套')+'</td>'+
    '<td data-label="复盘要点">'+E(row.fact)+'</td><td data-label="BP跟进">'+E(row.action)+'</td></tr>').join('');
  return '<div class="weekly-review-meeting d14-focus"><h3>门店运营重点</h3>'+
    (examples?'<div class="weekly-review-store-grid">'+examples+'</div>':'')+
    (stores?'<div class="d14-focus-wrap"><table aria-label="门店周净增与BP跟进"><thead><tr><th scope="col">门店与关注原因</th><th scope="col">上周净增</th><th scope="col">本周净增目标</th><th scope="col">复盘要点</th><th scope="col">BP跟进</th></tr></thead><tbody>'+stores+'</tbody></table></div>':'')+
    (c.zeroNote?'<p class="weekly-review-source">'+E(c.zeroNote)+'</p>':'')+(!stores&&!examples?'<p>本店不在本期18家面见门店范围内。</p>':'')+'</div>';
 }
 function highlights(view){
  const c=content(view);if(c.focus)return weeklyFocusHtml(c);
  const rows=featureRows(view,c);
  const empty=current14()?'上周有新增面见，详细进展见下方门店及店组分析。':'结合本店进展，承接报告运营、通关、正反馈收集和重点房源邀约与面见。';
  const cards=rows.map(row=>`<article class="weekly-review-store ${row.tone}"><span>${E(row.label)}</span><h3>${E(row.store)}</h3><p>${E(row.fact)}</p>${row.steps?'<details class="weekly-review-extra"><summary>新出房，秒见！</summary>'+list(row.steps)+'<p>'+E(row.quote)+'</p></details>':''}<p><b>BP承接：</b>${E(row.action)}</p></article>`).join('');
  return '<div class="weekly-review-meeting"><h3>门店运营重点</h3><div class="weekly-review-store-grid">'+(cards||'<p>'+E(empty)+'</p>')+'</div>'+(c.zeroNote?'<p>'+E(c.zeroNote)+'</p>':'')+'</div>';
 }
 function scopedRegions(view){
  const regions=content(view).regions;
  if(view.scope==='company')return regions;
  const region=regions.find(row=>row.region===(view.region||view.name));if(!region)return [];
  if(view.scope==='region')return [region];
  const store=region.storeActions.find(row=>row.store===(view.store||view.name));
  return [store?{...store,region:region.region,title:store.store}:{region:region.region,title:view.store||view.name,done:[],issues:['本店执行进展需进一步核实。'],next:['承接本区统一动作：核对报告库存与录入、检核学习通关、收集真实正反馈；结合本店面见进展与店总明确具体安排。']}];
 }
 function regional(view){return '<div class="weekly-review-meeting"><span class="weekly-review-kicker">'+(current14()?'12月7日—13日':'12月1日—6日')+' · '+E(view.scope==='company'?'五大区':view.store||view.region||view.name)+'</span><div class="weekly-review-regions">'+scopedRegions(view).map(row=>`<article><h3>${E(row.title||row.region)}</h3>${row.done.length?'<h4>已推动的动作</h4>'+list(row.done):''}${row.issues.length?'<h4>问题与待核实事项</h4>'+list(row.issues):''}<h4>本周承接</h4>${list(row.next)}</article>`).join('')+'</div></div>';}
 // Only remove the exact generated numeric preamble. All user-written actions,
 // feedback targets and deduplication rules stay in the saved strategy.
 function strategyForEditor(value){return String(value||'').replace(/^在截至\d{1,2}月\d{1,2}日月累计\d+套的基础上，本周净增\d+套，周末月累计达到\d+套。月目标\d+套，周末目标达成率\d+(?:\.\d+)?%。/m,'');}
 const quantity=value=>value!==null&&value!==undefined&&value!==''&&Number.isSafeInteger(Number(value))&&Number(value)>=0?Number(value):null;
 const dayLabel=value=>/^\d{4}-\d{2}-\d{2}$/.test(value||'')?Number(value.slice(5,7))+'月'+Number(value.slice(8,10))+'日':String(value||'');
 function periodLabel(period){const start=period?.periodStart||'',end=period?.periodEnd||'';return start&&end?dayLabel(start)+'—'+(start.slice(0,7)===end.slice(0,7)?Number(end.slice(8,10))+'日':dayLabel(end)):'';}
 function planModel(record,info={}){
  if(!record?.payload)return null;
  const p=record.payload,calculation=p.calculation||{},target=quantity(p.target),baseline=quantity(calculation.monthlyMet),companyTarget=quantity(info.companyTarget),cumulative=target!==null&&baseline!==null?target+baseline:null;
  const clean=strategyForEditor(p.strategyText).replace(/\r\n?/g,'\n'),lines=clean.split('\n');
  // Dates belong to the saved record. Recognize the original template headings;
  // unfamiliar prose is displayed verbatim instead of reconstructed from defaults.
  const body=lines.filter(line=>!/^\s*(?:复盘周期|本周执行|本周目标)[｜|]\s*\d{1,2}月\d{1,2}日(?:—|-|～|至)(?:\d{1,2}月)?\d{1,2}日\s*$/.test(line)).join('\n').trim();
  const numbered=/^\s*二[、．.]\s*本周核心举措\s*$/m.exec(body),legacy=!numbered?/^\s*定性目标\s*$/m.exec(body):null,marker=numbered||legacy;
  let quantitative='',strategy=body;
  if(marker){quantitative=body.slice(0,marker.index).replace(/^\s*一[、．.]\s*定量目标\s*$/m,'').trim();strategy=body.slice(marker.index+marker[0].length).trim();}
  return {target,baseline,companyTarget,cumulative,rate:cumulative!==null&&companyTarget>0?(cumulative/companyTarget*100).toFixed(2)+'%':null,asOf:p.sourceAsOf||'',period:{periodStart:p.periodStart||info.period?.periodStart,periodEnd:p.periodEnd||info.period?.periodEnd},quantitative,strategy};
 }
 function planUnavailable(info={}){return info.error?'本周计划暂时无法读取，请刷新重试。':info.loading||!info.loaded?'正在读取本周目标与核心举措…':'该周期暂无已保存的目标与核心举措。';}
 function evidenceHtml(heading,lines){
  const parts=[];
  for(const line of lines){
   const label=/^(策略制定依据|上周新增|本周机会|核心落地动作|本周效果检核)｜(.+)$/.exec(line);
   if(label)parts.push({title:label[1],items:[label[2]]});
   else if(parts.length)parts[parts.length-1].items.push(line);
   else return '';
  }
  return '<article class="d14-lead"><span class="weekly-review-action-no">'+E(heading[1].padStart(2,'0'))+'</span><h3>'+E(heading[2])+'</h3><div class="d14-evidence">'+
   parts.map(({title,items})=>'<div><h4>'+E(title)+'</h4>'+paragraphs(items)+'</div>').join('')+'</div></article>';
 }
 function strategyHtml(text){
  const intro=[],actions=[];
  for(const chunk of String(text||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean)){
   const lines=chunk.split('\n'),heading=/^(\d+)[．、.]\s*(.+)$/.exec(lines[0]);
   if(!heading){intro.push('<p>'+E(chunk).replace(/\n/g,'<br>')+'</p>');continue;}
   if(current14()&&lines[1]?.startsWith('策略制定依据｜')){
    const panel=evidenceHtml(heading,lines.slice(1));
    if(panel){actions.push(panel);continue;}
   }
   const owner=lines.find(line=>/^责任分工[：:]/.test(line)),check=lines.find(line=>/^检核[：:]/.test(line)),steps=lines.slice(1).filter(line=>line!==owner&&line!==check);
   actions.push('<article><span class="weekly-review-action-no">'+E(heading[1].padStart(2,'0'))+'</span><h3>'+E(heading[2])+'</h3>'+(owner?'<p class="weekly-review-owner">'+E(owner.replace(/^责任分工[：:]\s*/,''))+'</p>':'')+list(steps.map(line=>line.replace(/^\d+[．、.]\s*/,'')))+(check?'<p class="weekly-review-check"><b>检核：</b>'+E(check.replace(/^检核[：:]\s*/,''))+'</p>':'')+'</article>');
  }
  return intro.join('')+(actions.length?'<div class="weekly-review-action-grid">'+actions.join('')+'</div>':'')||'<p>本周核心举措尚未填写。</p>';
 }
 function planFields(record,info){
  const latest=current14(),row=record||(latest?root.WBDec14.plan:null),m=planModel(row,info);
  if(!m)return null;
  if(!latest)return {...m,breakdown:'',details:'',extra:[],scope:''};
  const view=info.view||{scope:'company',name:'全司'},p=row.payload;
  const allocation=root.WBCompanyWeekPlan.validateAllocation(p.allocation,p.target,p.calculation);
  const local=view.scope==='store'?allocation?.stores.find(s=>s.store===(view.store||view.name)):
    view.scope==='region'?allocation?.regions.find(r=>r.region===(view.region||view.name)):null;
  const scope=local?view.name:'全司';
  if(local){
   m.baseline=local.monthlyMet;m.target=local.weeklyTarget;m.companyTarget=local.monthlyTarget;
   m.cumulative=m.baseline+m.target;m.rate=m.companyTarget?(100*m.cumulative/m.companyTarget).toFixed(2)+'%':null;
   m.quantitative='全司目标依据｜'+m.quantitative;
  }
  const note=row===root.WBDec14.plan&&!info.loading?'当前展示12月14日复盘时的目标。':'';
  const label=view.scope==='company'?'查看5个大区、18家门店目标分解':view.scope==='region'?'查看本区各门店目标分解':'查看本店目标分解';
  const breakdown='<details class="weekly-review-extra d14-plan"><summary>'+label+'</summary>'+root.WBDec14.breakdown(p,view,false)+'</details>';
  return {...m,scope,breakdown,details:root.WBDec14.breakdown(p,view,true),extra:content(view).mechanism,note};
 }
 function plan(record,info={}){
  const m=planFields(record,info);if(!m)return '<div class="weekly-review-meeting"><p role="status">'+E(planUnavailable(info))+'</p></div>';
  const amount=value=>value===null?'待确认':value+'套',cards=[['月累计基数',amount(m.baseline),m.asOf?'截至'+dayLabel(m.asOf):''],['本周净增目标',amount(m.target),'按房源去重'],['周末累计目标',amount(m.cumulative),m.companyTarget!==null?'月目标'+m.companyTarget+'套'+(m.rate?' · '+m.rate:''):'']];
  const notes=m.extra.length?'<p class="weekly-review-owner">日常公示与BP跟进</p>'+paragraphs(m.extra):'';
  return '<div class="weekly-review-meeting" data-weekly-saved-plan><span class="weekly-review-kicker">'+E((m.scope?m.scope+' · ':'')+periodLabel(m.period))+'</span><h3 class="weekly-plan-heading">一、定量目标</h3><div class="weekly-review-goals">'+cards.map(([label,value,note])=>'<article><span>'+E(label)+'</span><strong>'+E(value)+'</strong><small>'+E(note)+'</small></article>').join('')+'</div>'+paragraphs([m.note,...m.quantitative.split(/\n+/)].filter(Boolean))+m.breakdown+'<h3 class="weekly-plan-heading">二、本周核心举措</h3>'+strategyHtml(m.strategy)+notes+'</div>';
 }
 function planText(record,info={}){
  const m=planFields(record,info);if(!m)return planUnavailable(info);
  const amount=value=>value===null?'待确认':value+'套';
  return ['本周执行｜'+periodLabel(m.period)+(m.scope?' · '+m.scope:''),'','一、定量目标',m.companyTarget!==null?'月度面见目标：'+m.companyTarget+'套':'','截至'+(dayLabel(m.asOf)||'计划制定时')+'月累计：'+amount(m.baseline),'本周净增目标：'+amount(m.target),'周末累计目标：'+amount(m.cumulative)+(m.rate?'，月目标完成率'+m.rate:''),m.quantitative,...(m.details?['',m.details]:[]),'','二、本周核心举措',m.strategy||'本周核心举措尚未填写。',...(m.extra.length?['','日常公示与BP跟进',...m.extra]:[])].join('\n');
 }
 function editorNote(kind){return historical()?`<p class="weekly-review-source">暂无${kind==='regional'?'12月首周单店复盘记录':'12月首周全司周计划'}。</p>`:'';}
 function text(view,baseText){
  if(current28())return root.WBDec28.text(view);
  if(current21())return root.WBDec21.text(view);
  if(historical()){const saved=B.views[key(view)];return `12月1日—6日复盘 · 更新前版本｜${view.name}\n历史统计截至12月6日\n\n${saved?.text||''}\n\n五、大区周／月复盘\n更新前未保存12月单店周复盘记录。后续补充可在原系统记录入口查询。\n\n六、全司周目标及核心策略\n更新前未保存12月首周全司周计划。\n\n逐房反馈原文持续保留在原系统，当前反馈可能包含后续补录。`;}
  const c=content(view),report=c.reportReview,firstFour=baseText.indexOf('\n\n四、'),start=baseText.indexOf('一、本月目标达成结果');
  const result=(firstFour>=0?baseText.slice(0,firstFour):baseText).slice(start>=0?start:0).replace('一、本月目标达成结果\n','一、本月目标达成结果\n'+c.conclusion+'\n\n');
  const period=current14()?'12月7日—13日':'12月1日—6日',next=current14()?'12月14日—20日':'12月7日—13日';
  const figures=report.dates?[report.stats.map(x=>x.label+x.value+x.unit).join('｜'),report.dates.join('｜'),...report.regionStats.map(([name,...counts])=>name+'｜'+counts.join('份｜')+'份')].join('\n'):
    report.regionStats.map(x=>x.region+'：12月1日—6日'+x.monthCount+'份，累计'+x.cumulative+'份。').join('\n');
  const highlights=featureRows(view,c).map(x=>[x.store+' · '+x.label,
    x.tone==='benchmark'?x.tags?.join(' · '):null,
    x.prior==null?null:'上周净增'+x.prior+'套'+(x.target==null?'':'｜本周净增目标'+x.target+'套'),
    x.fact,...(x.steps||[]),x.quote,(c.focus?'BP跟进｜':'BP承接：')+x.action].filter(Boolean).join('\n')).join('\n\n');
  const regionalText=scopedRegions(view).map(x=>[x.title||x.region,...(x.done.length?['已推动的动作',...x.done]:[]),...(x.issues.length?['问题与待核实事项',...x.issues]:[]),'本周承接',...x.next].join('\n')).join('\n\n');
  return [period+'面见复盘｜'+view.name+'\n本周执行｜'+next,result,report.title+'\n'+report.summary+'\n'+figures,
   '问题门店与改进动作\n'+report.rows.map(x=>x.topic+'\n具体问题：'+x.fact+'\n推进动作：'+x.action).join('\n\n'),
   '四、标杆门店与重点提醒\n'+(highlights||'本范围暂无专项提醒。')+(c.zeroNote?'\n'+c.zeroNote:''),
   '五、大区周／月复盘\n'+regionalText,'六、全司周目标及核心策略\n'+(root.WBCompanyWeekPlan?.text()||planUnavailable())].join('\n\n');
 }
 const editorContext=kind=>({reviewEdition:selected(),reviewPeriodStart:current28()?(kind==='regional'?root.WBDec21.id:root.WBDec28.id):current21()?(kind==='regional'?root.WBDec14.id:root.WBDec21.id):current14()?(kind==='regional'?C.periodStart:root.WBDec14.id):kind==='regional'?C.reviewedPeriodStart:historical()?B.periodStart:C.periodStart});
 root.WBWeeklyReview={selected,current28,current21,current14,content,historical,select,context,toolbar,conclusion,gifts,quality,highlights,regional,plan,planText,planModel,strategyForEditor,editorNote,editorContext,text};
})(typeof window==='object'?window:globalThis);
