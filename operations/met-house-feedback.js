/* One property row and one PNG: monthly met houses with source feedback, never inferred outcomes. */
(function(root){
 'use strict';
 const M=root.WBModel||(typeof require==='function'?require('./core.js'):null);
 const text=v=>String(v??'').trim(),key=v=>text(v).replace(/[\s\u00a0]/g,''),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const font='"Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
 function iso(v){const s=text(v).slice(0,10);if(!/^20\d{2}-\d{2}-\d{2}$/.test(s))return '';const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.valueOf())&&d.toISOString().slice(0,10)===s?s:'';}
 function meaningful(v){return !!text(v)&&!/^(无|暂无|无反馈|暂无反馈|无内容|—|-)$/.test(text(v));}
 function build({businessData:b,month,scope={}}={}){
  if(!/^20\d{2}-(0[1-9]|1[0-2])$/.test(String(month)))throw Error('面见明细月份不正确');
  if(!b||!Array.isArray(b.housing)||!Array.isArray(b.meetings))throw Error('共享底表尚未读取完成，请稍后重试');
  const source=b.imports?.[0],asOf=iso(source?.as_of);if(!asOf||asOf.slice(0,7)!==month)throw Error('底表截止日期未就绪，请先同步所选月份底表');
  const filter={region:text(scope.region),store:scope.store?M.canonicalStore(scope.store):scope.scope==='store'?M.canonicalStore(scope.name):'',group:text(scope.group)};
  const excluded=new Set(M.storeCatalog.filter(x=>x.ownerApplicable===false).map(x=>x.store)),homes=M.active(M.inScope(b.housing,filter)),seen=new Set(),rows=[];
  for(const h of homes){if(excluded.has(M.canonicalStore(h['门店']))||!M.flag(h['本月是否面见']))continue;const houseId=key(h['房源编号']),identity=houseId||[M.canonicalStore(h['门店']),text(h['店组']),text(h['分盘']||h['总盘']),text(h['房间号'])].join('|');if(seen.has(identity))continue;seen.add(identity);const storeTop=M.flag(h['门店top户数']),unitTop=M.flag(h['户型top户数']);const region=text(h['大区']),store=M.canonicalStore(h['门店'])||'—',group=text(h['店组'])||'—',directoryName=text(root.WBManagerDirectory?.nameFor?.({region,store,group})),manager=directoryName&&directoryName!=='—'?directoryName:'待补充';rows.push({houseId,region,store,group,manager,advisor:text(h['维护人姓名'])||'—',project:text(h['分盘']||h['总盘'])||'—',room:text(h['房间号'])||'—',storeTop,unitTop,tag:[storeTop?'🌟 门店TOP':'',unitTop?'户型TOP':''].filter(Boolean).join('、')||'非TOP',events:[],pendingDateCount:0});}
  const byId=new Map(rows.filter(r=>r.houseId).map(r=>[r.houseId,r])),unique=new Map();
  for(const event of b.meetings){const id=key(event['房源编号']),row=byId.get(id);if(!id||!row)continue;const day=iso(event['面见时间']);if(day&&(day.slice(0,7)!==month||day>asOf))continue;const eventId=key(event['面见id'])||JSON.stringify([id,text(event['面见时间']),text(event['面见人姓名'])]);unique.set(eventId,{houseId:id,time:day?text(event['面见时间']).replace('T',' '):'时间待补',date:day,undated:!day,recordedTime:day?'':text(event['面见时间']),person:text(event['面见人姓名'])||'面见人待补',feedback:String(event['面见反馈']??'')});}
  for(const event of unique.values())byId.get(event.houseId)?.events.push({time:event.time,date:event.date,undated:event.undated,recordedTime:event.recordedTime,person:event.person,feedback:event.feedback});
  rows.sort((a,b)=>M.compareStore(a.store,b.store)||M.compareGroup(a.group,b.group)||M.compareText(a.project,b.project)||M.compareText(a.room,b.room)||M.compareText(a.advisor,b.advisor));
  for(const row of rows){row.events.sort((a,b)=>Number(a.undated)-Number(b.undated)||a.time.localeCompare(b.time)||M.compareText(a.person,b.person));row.validEvents=row.events.filter(e=>!e.undated);row.undatedEvents=row.events.filter(e=>e.undated);row.eventCount=row.validEvents.length;row.pendingDateCount=row.undatedEvents.length;row.missing=!row.events.some(e=>meaningful(e.feedback));row.meetingTime=row.events.length?row.events.map((e,i)=>`${i+1}. ${e.time}${e.undated?'（未计入有效日期次数）':''}`).join('\n'):'时间待补';row.positiveFeedback=row.events.length?row.events.map((e,i)=>`${i+1}. ${e.time} ${e.person}：\n${text(e.feedback)?e.feedback:'本次未补充反馈原文'}`).join('\n\n'):'底表已登记本月面见，面见时间与反馈原文待补；不据此认定面见无收获。';}
  const summary={total:rows.length,storeTop:rows.filter(r=>r.storeTop).length,unitTop:rows.filter(r=>r.unitTop).length,both:rows.filter(r=>r.storeTop&&r.unitTop).length,nonTop:rows.filter(r=>!r.storeTop&&!r.unitTop).length,feedback:rows.filter(r=>!r.missing).length,missing:rows.filter(r=>r.missing).length,eventCount:rows.reduce((n,r)=>n+r.eventCount,0),pendingDateCount:rows.reduce((n,r)=>n+r.pendingDateCount,0)};
  const notes=['口径：仍在售且底表登记本月已面见，同一房源只展示一行；双TOP标签不重复计套。','“面见的正反馈”列保留反馈原文，可能包含计划、邀约及未完成事项，不等于已产生业务结果。','多次面见按时间排序，时间与反馈使用相同编号对应；缺失时间或反馈单独提示待补。'];if(summary.pendingDateCount)notes.push(`已保留${summary.pendingDateCount}条缺少有效日期的记录及原文，并标注“时间待补”；未计入本月有效日期次数，请核实后补充。`);
  return {title:'当月面见房源与正反馈',month,asOf,sourceVersion:text(source.created_at),scopeName:filter.store||filter.region||text(scope.name)||'全司',rows,summary,notes};
 }
 const headings=['门店','店组','经理','维护人姓名','分盘','房间号','房源标签','面见时间','面见的正反馈'];
 function tagHtml(row){return [row.storeTop?'<span class="met-top-star" aria-label="门店TOP重点房源">🌟</span> 门店TOP':'',row.unitTop?'户型TOP':''].filter(Boolean).join('、')||'非TOP';}
 function tableHtml(table){return '<table aria-label="当月面见房源与真实反馈明细"><thead><tr>'+headings.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+table.rows.map(row=>'<tr>'+['store','group','manager','advisor','project','room'].map(k=>'<td style="vertical-align:top">'+esc(row[k])+'</td>').join('')+'<td style="vertical-align:top">'+tagHtml(row)+'</td><td style="vertical-align:top">'+(row.events.length?row.events.map((e,i)=>'<div class="met-feedback-event"><b>'+String(i+1)+'.</b> <time>'+esc(e.time)+(e.undated?'（未计入有效日期次数）':'')+'</time></div>').join(''):'时间待补')+'</td><td style="vertical-align:top">'+(row.events.length?row.events.map((e,i)=>'<div class="met-feedback-event"><b>'+String(i+1)+'. '+esc(e.person)+'：</b><div style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(text(e.feedback)?e.feedback:'本次未补充反馈原文')+'</div></div>').join(''):'底表已登记本月面见，面见时间与反馈原文待补；不据此认定面见无收获。')+'</td></tr>').join('')+'</tbody></table>';}
 function lines(ctx,value,width,size=22,bold=false){ctx.font=`${bold?'600 ':''}${size}px ${font}`;const result=[];for(const p of String(value??'').split(/\r?\n/)){let line='';for(const ch of p){if(line&&ctx.measureText(line+ch).width>width){result.push(line);line='';}line+=ch;}result.push(line);}return result;}
 function layout(table,ctx,includeFeedback){
  const widths=[205,180,130,160,240,250,185,270],keys=['store','group','manager','advisor','project','room'];
  if(includeFeedback)widths.push(700);
  const rowLayouts=table.rows.map(row=>{
   const cells=keys.map((k,i)=>lines(ctx,row[k],widths[i]-24));
   const tagLines=row.storeTop?['门店TOP',...(row.unitTop?['户型TOP']:[])]:[row.unitTop?'户型TOP':'非TOP'];
   const events=(row.events.length?row.events:[{time:'时间待补'}]).map((e,i)=>{
    const time=lines(ctx,(row.events.length?String(i+1)+'. ':'')+e.time+(e.undated?'（未计入有效日期次数）':''),widths[7]-24);
    // Omitted feedback is neither measured nor drawn, so long text cannot add blank space.
    const feedback=includeFeedback?lines(ctx,row.events.length?String(i+1)+'. '+e.person+'：\n'+(text(e.feedback)?e.feedback:'本次未补充反馈原文'):'底表已登记本月面见，面见时间与反馈原文待补；不据此认定面见无收获。',widths[8]-24):[];
    return {time,feedback,height:Math.max(time.length,feedback.length)*31+20};
   });
   const height=Math.max(72,...cells.map(x=>x.length*31+24),tagLines.length*31+24,events.reduce((n,e)=>n+e.height,0)+8);
   return {row,cells,tagLines,events,height};
  });
  const plainNotes=['仍在售且底表登记本月已面见的房源，每套展示一行，双TOP只计一套。','多次面见按时间排序。缺少有效日期的记录标注“时间待补”，未计入有效日期次数。'];
  const title=table.month.replace('-','年')+'月面见房源'+(includeFeedback?'与正反馈':''),pad=40,width=widths.reduce((total,w)=>total+w,2*pad),notes=(includeFeedback?table.notes:plainNotes).flatMap(n=>lines(ctx,n,width-pad*2,20)),top=230,head=64,naturalHeight=top+head+rowLayouts.reduce((n,r)=>n+r.height,0)+notes.length*29+68;
  let scale=Math.min(1,30000/naturalHeight,Math.sqrt(64000000/(width*naturalHeight)));let outputWidth=Math.max(1,Math.floor(width*scale)),outputHeight=Math.ceil(naturalHeight*outputWidth/width);while(outputWidth>1&&(outputHeight>30000||outputWidth*outputHeight>64000000)){outputWidth--;outputHeight=Math.ceil(naturalHeight*outputWidth/width);}scale=outputWidth/width;
  if(scale<.3||outputHeight>30000||outputWidth*outputHeight>64000000)throw Error(includeFeedback?'当前反馈内容过长，超出单张图片的可读尺寸，请缩小到单店或店组后导出；原文不会截断或拆图':'当前房源明细过多，超出单张图片的可读尺寸，请缩小到单店或店组后导出');
  return {width,pad,widths,headings:headings.slice(0,widths.length),rows:rowLayouts,title,notes,top,head,naturalHeight,scale,outputWidth,outputHeight};
 }
 function star(ctx,cx,cy,r){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fillStyle='#d8a320';ctx.fill();ctx.strokeStyle='#ba8618';ctx.lineWidth=1;ctx.stroke();}
 async function image(table,options={}){
  const includeFeedback=options?.includeFeedback!==false;
  if(!table||!Array.isArray(table.rows)||!table.summary)throw Error('面见与反馈数据尚未就绪');if(!table.rows.length)throw Error('当前范围暂无当月已面见房源');if(!root.document?.createElement)throw Error('当前环境不支持生成完整图片');if(root.document.fonts?.ready)await root.document.fonts.ready;
  const measure=root.document.createElement('canvas').getContext('2d');if(!measure)throw Error('图片生成组件不可用');const p=layout(table,measure,includeFeedback),canvas=root.document.createElement('canvas');canvas.width=p.outputWidth;canvas.height=p.outputHeight;const ctx=canvas.getContext('2d');if(!ctx)throw Error('图片生成组件不可用');ctx.scale(p.scale,p.scale);ctx.fillStyle='#fcf8ff';ctx.fillRect(0,0,p.width,p.naturalHeight);const g=ctx.createLinearGradient(0,0,p.width,132);g.addColorStop(0,'#9c60c1');g.addColorStop(1,'#c190dc');ctx.fillStyle=g;ctx.fillRect(0,0,p.width,132);
  function write(value,x,y,size=22,color='#4e4159',bold=false){ctx.font=`${bold?'600 ':''}${size}px ${font}`;ctx.fillStyle=color;ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText(String(value),x,y);}
  write(p.title,p.pad,25,37,'#fff',true);write(`${table.scopeName}｜${table.summary.total}套房源 · ${table.summary.eventCount}次有效日期记录｜业主数据截至${table.asOf}`,p.pad,85,22,'#fff');star(ctx,p.pad+13,170,13);write(`门店TOP ${table.summary.storeTop}套　｜　户型TOP ${table.summary.unitTop}套　｜　非TOP ${table.summary.nonTop}套`+(includeFeedback?`　｜　有反馈原文 ${table.summary.feedback}套`:''),p.pad+36,158,23,'#71408b',true);
  const x=[p.pad];for(const w of p.widths)x.push(x.at(-1)+w);ctx.fillStyle='#eae1f0';ctx.fillRect(p.pad,p.top,p.width-p.pad*2,p.head);p.headings.forEach((h,i)=>{ctx.strokeStyle='#d8cde2';ctx.lineWidth=1;ctx.strokeRect(x[i],p.top,p.widths[i],p.head);write(h,x[i]+12,p.top+20,22,'#5b3d6e',true);});
  let y=p.top+p.head;for(let ri=0;ri<p.rows.length;ri++){const r=p.rows[ri];ctx.fillStyle=ri%2?'#fbf7fd':'#fff';ctx.fillRect(p.pad,y,p.width-p.pad*2,r.height);for(let ci=0;ci<p.widths.length;ci++){ctx.strokeStyle='#e0d6e8';ctx.lineWidth=.8;ctx.strokeRect(x[ci],y,p.widths[ci],r.height);}r.cells.forEach((cell,ci)=>cell.forEach((line,j)=>write(line,x[ci]+12,y+14+j*31)));r.tagLines.forEach((line,j)=>write(line,x[6]+(r.row.storeTop&&j===0?38:12),y+14+j*31,22,'#71408b',r.row.storeTop));if(r.row.storeTop)star(ctx,x[6]+23,y+27,12);let eventY=y+14;for(const event of r.events){event.time.forEach((line,i)=>write(line,x[7]+12,eventY+i*31,22));event.feedback.forEach((line,i)=>write(line,x[8]+12,eventY+i*31,22));eventY+=event.height;}y+=r.height;}
  y+=24;for(const note of p.notes){write(note,p.pad,y,20,'#8d7798');y+=29;}
  return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('完整房源明细图片生成失败，请缩小范围后重试')),'image/png'));
 }
 root.WBMetHouseFeedback={build,tableHtml,image};if(typeof module==='object')module.exports=root.WBMetHouseFeedback;
})(typeof window==='object'?window:globalThis);
