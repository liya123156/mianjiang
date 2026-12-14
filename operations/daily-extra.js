/* Supplemental PNGs for the daily pack. Source rankings and housing grouping
 * come from WBCompanyBenchmark and WBMetHouseFeedback respectively. */
(function(root){
 'use strict';
 const ink='#292341',muted='#625879',purple='#6c38bd',lavender='#f3effb',edge='#e5dff0',teal='#126c62',white='#ffffff';
 const family='Arial,"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
 const text=v=>String(v??'').trim(), number=Number.isFinite;
 const monthName=m=>Number(m.slice(5,7))+'月';
 const md=d=>/^\d{4}-\d\d-\d\d/.test(d)?monthName(d)+Number(d.slice(8,10))+'日':'';
 const team=(g,s)=>text(g).startsWith(s)?text(g).slice(s.length)||'—':text(g)||'—';
 const fullTeam=r=>text(r.group).startsWith(r.store)?r.group:r.store+r.group;
 const foundName=n=>n&&!['待补充','未填写','—','-','/'].includes(n);
 function canvas(){
  const node=document.createElement('canvas'),ctx=node.getContext('2d');
  function start(w,h){
   // Keep large exports within mobile canvas limits. Avoid a silent, unreadable crop.
   const s=Math.min(2,Math.sqrt(15000000/(w*h)),16000/h);
   if(s<0.56)throw Error('图片过长，请缩小导出范围或选择不带反馈的版本。');
   node.width=Math.ceil(w*s);node.height=Math.ceil(h*s);ctx.scale(s,s);
   ctx.textBaseline='middle';
  }
  function grad(x,y,w,h,...colors){
   const g=ctx.createLinearGradient(x,y,x+w,y+h);
   colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
  }
  function box(x,y,w,h,r,fill){
   ctx.fillStyle=fill;ctx.beginPath();
   if(r&&ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
   ctx.fill();
  }
  function line(x,y,X,Y,c=edge){
   ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();
  }
  function font(size,bold){ctx.font=(bold?'700 ':'400 ')+size+'px '+family;}
  function put(t,x,y,size,c=ink,bold=false,width=1100,align='center'){
   font(size,bold);ctx.textAlign=align;ctx.fillStyle=c;ctx.fillText(String(t??'—'),x,y,width);
  }
  function wrap(t,size,width,bold=false){
   font(size,bold);
   const lines=[];
   for(const para of String(t).replace(/\r\n?/g,'\n').split('\n')){
    let run='';
    for(const ch of para){
     if(run&&ctx.measureText(run+ch).width>width){lines.push(run);run='';}
     run+=ch;
    }
    lines.push(run);
   }
   return lines;
  }
  async function save(){
   try{
    const blob=await new Promise(resolve=>node.toBlob(resolve,'image/png'));
    if(!blob)throw Error('图片生成失败，请重试。');
    return blob;
   }finally{node.width=1;node.height=1;}
  }
  return {ctx,start,grad,box,put,line,wrap,save};
 }
 // Inline vector artwork from the approved layouts. No external asset requests.
 function art(svg){
  return new Promise(resolve=>{
   const img=new Image();
   img.onload=()=>resolve(img);img.onerror=()=>resolve(null);
   img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  });
 }
 const outcomes={P:'明确价格或交易条件',M:'了解出售动机或心态',R:'交流客户反馈或维护关系',E:'取得钥匙或委托',V:'明确看房条件',C:'核实房源情况',O:'发现其他需求'};
 function detail(r,models){
  const local=models.find(m=>m.scope==='store'&&m.name===r.store);
  if(r.level==='store')return local?.m||models.find(m=>m.scope==='company')?.stores?.find(s=>s.name===r.store);
  const group=team(r.group,r.store);
  if(r.level==='group')return local?.groups?.find(s=>s.name===group||s.group===group);
  return local?.staff?.find(s=>s.group===group&&s.name===r.name);
 }
 function highlights(r,models){
  // Never copy feedback text, project, room, or customer data into company materials.
  const a=detail(r,models),f=[];
  if(a&&r.met===a.met&&r.stock===a.stock){
   if(a.am>0&&a.bm>0&&a.topMet>0)f.push(a.topMet===r.met?r.met+'套均为TOP':'已见TOP '+a.topMet+'套');
   else {
    if(a.am>0)f.push('门店TOP '+a.am+'套');
    if(a.bm>0)f.push('户型TOP '+a.bm+'套');
   }
   if([a.nov,a.dec,a.nnov,a.ndec].every(number)){
    const recent=a.nov+a.dec-a.nnov-a.ndec;
    if(recent>0&&recent<=r.met)f.push('新挂牌'+recent+'套');
   }
   if(a.gain>0)f.splice(1,0,'本周净增'+a.gain+'套');
   else if(!number(a.gain)&&a.prior>0)f.splice(1,0,'上周净增'+a.prior+'套');
  }
  const notes=(r.outcomes||[]).filter(x=>outcomes[x.code]&&x.count>0).map(x=>x.count+'套'+outcomes[x.code]);
  if(!f.length&&r.meetingCount>r.met)f.push('已见'+r.met+'套，另有'+(r.meetingCount-r.met)+'次复见');
  if(!f.length&&notes.length)f.push(notes.shift());
  if(!f.length)f.push('本月已见'+r.met+'套');
  if(f.length>2)notes.push(...f.slice(2));
  if(!notes.length&&r.feedbackCount>0)notes.push(r.feedbackCount+'套已记录面见反馈');
  const pair=notes.slice(0,2).join(' · ');
  return [f.slice(0,2).join(' · '),pair.length>20?notes[0]:pair];
 }
 function boardRows(board,models){
  const daily=(Array.isArray(models)?models:[]).filter(m=>m&&m.asOf===board.asOf&&m.month===board.month);
  return board.sections.map(s=>({...s,rows:s.rows.map(r=>({...r,notes:highlights(r,daily)}))}));
 }
 function honorText(board,models){
  const lines=['🏆 上海全司｜'+monthName(board.month)+'面见标杆榜 · 截至'+md(board.asOf)];
  for(const s of boardRows(board,models)){
   const tops=s.rows.filter(r=>r.rank===1);
   if(!tops.length)continue;
   const first=tops[0],personal=s.key==='advisor';
   const names=tops.slice(0,2).map(r=>personal?fullTeam(r)+'·'+r.name:s.key==='group'?fullTeam(r):r.store).join('、');
   const what=personal?'已见'+first.met+'套，累计'+first.meetingCount+'次':'面见率'+first.met_rate+'，已见'+first.met+'套';
   const label={store:'门店',group:'店组',advisor:'个人'}[s.key];
   lines.push('👏 '+label+'｜'+names+(tops.length>2?'等'+tops.length+(personal?'位':s.key==='group'?'组':'家'):'')+(tops.length>1?'并列第一':'')+'，'+what);
  }
  if(lines.length===1)return '';
  lines.push('💜 为上榜伙伴点赞！今天多约一位业主，多问一句近期打算，让每一次见面都能帮顾客往前走一步。');
  return lines.join('\n');
 }
 function badge(p,x,y,rank){
  const colors=[null,['#ffda7e','#fff9d6','#ce761c','#88390b'],['#c5d4ed','#f6fdff','#839cc9','#455376'],['#edaa82','#fff1de','#d9804c','#863a16']][rank];
  const {ctx,grad,put}=p;
  if(colors){
   ctx.fillStyle=colors[2];ctx.beginPath();ctx.moveTo(x-15,y-5);ctx.lineTo(x-19,y+29);ctx.lineTo(x,y+22);ctx.lineTo(x+19,y+29);ctx.lineTo(x+15,y-5);ctx.fill();
  }
  ctx.fillStyle=colors?grad(x-20,y-20,40,40,colors[0],colors[1],colors[0]):'#f0eafd';
  ctx.beginPath();ctx.arc(x,y-2,21,0,2*Math.PI);ctx.fill();
  if(colors){ctx.strokeStyle=colors[2];ctx.stroke();}
  put(rank,x,y-1,colors?25:21,colors?colors[3]:purple,true);
 }
 async function honors(board,models){
  if(!board?.sections)throw Error('全司标杆榜数据尚未就绪。');
  const [cup]=await Promise.all([art(crest),document.fonts?.ready]);
  const sections=boardRows(board,models),p=canvas(),{ctx,put,grad,box,line}=p;
  const width=1000,rowH=90,height=216+sections.reduce((n,s)=>n+128+rowH*Math.max(1,s.rows.length),0)+123;
  p.start(width,height);
  box(0,0,width,height,0,grad(0,0,0,height,'#f9f4ff','#f3f0ff','#ece5fa'));
  box(0,0,width,209,0,grad(0,0,width,230,'#4923a7','#7841c7','#ae8bea'));
  for(const shift of [0,98]){
   ctx.fillStyle='rgba(255,238,225,0.19)';ctx.beginPath();ctx.moveTo(240+shift,209);
   ctx.quadraticCurveTo(680,125+shift,1000,shift-20);ctx.lineTo(1000,shift+7);
   ctx.quadraticCurveTo(710,162+shift,341+shift,209);ctx.fill();
  }
  if(cup)ctx.drawImage(cup,700,0,254,206);
  put(monthName(board.month)+(monthName(board.month)==='12月'?'梦想冲刺月':'面见进展')+'　 /　上海全司',46,46,22,white,true,600,'left');
  ctx.shadowColor='#4b2189';ctx.shadowBlur=9;ctx.shadowOffsetY=4;
  put('在售业主面见',42,115,60,white,true,365,'left');
  put('标杆榜',417,115,66,'#ffdf92',true,212,'left');
  ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  put(monthName(board.month)+'累计  ·  截至'+md(board.asOf)+'　｜　为每一份用心服务喝彩',46,174,21,white,false,615,'left');
  const xs=[69,213,349,420,490,576,797],caps=[53,197,63,67,63,102,325];
  let y=226;
  for(const s of sections){
   const group=s.key==='group',person=s.key==='advisor',h=111+rowH*Math.max(1,s.rows.length);
   box(24,y,952,h,21,white);
   box(24,y,952,63,21,grad(24,y,952,0,'#6132ba','#8c5ad2','#7142c6'));
   box(24,y+40,952,23,0,grad(24,y,952,0,'#6132ba','#8c5ad2','#7142c6'));
   put('✦',58,y+32,26,'#ffed9c',true);
   put(({store:'门店',group:'店组',advisor:'个人'})[s.key]+'标杆',83,y+32,29,white,true,147,'left');
   put('TOP '+s.limit,217,y+32,25,'#ffedb7',true,126,'left');
   const min=root.WBModel?.groupBenchmarkMinimum||5;
   const rule=person?'按面见套数排名  ·  同套数看次数  ·  并列保留':group?'月度面见满'+min+'套入榜  ·  按全盘面见率排名':'按全盘面见率排名';
   put(rule,952,y+32,20,white,false,560,'right');
   box(24,y+63,952,48,0,lavender);
   ['名次',group?'店组及经理':person?'伙伴及所属店组':'门店','在售','已见','次数','面见率','重点房源与面见收获'].forEach((label,i)=>put(label,xs[i],y+87,19,'#5d487a',true,caps[i]));
   let ry=y+111;
   if(!s.rows.length)put(group?'本月暂无达到入榜套数的店组':'本月暂无符合条件的记录',500,ry+rowH/2,23,muted);
   for(const r of s.rows){
    const cy=ry+rowH/2,first=r.rank===1;
    if(first)box(25,ry,950,rowH-1,0,grad(25,ry,950,0,'#fff9e9','#fffcf7'));
    else if(ry>y+111)line(26,ry,972,ry);
    line(632,ry+10,632,ry+rowH-10);
    badge(p,xs[0],cy,r.rank);
    const secondary=group&&foundName(r.manager)?'经理　'+r.manager:person?fullTeam(r):'';
    put(group?fullTeam(r):person?r.name:r.store,xs[1],cy-(secondary?12:0),group?22:24,ink,true,caps[1]);
    if(secondary)put(secondary,xs[1],cy+18,18,muted,false,caps[1]);
    put(r.stock,xs[2],cy,24,ink,false,caps[2]);
    put(r.met+'套',xs[3],cy,24,person?(first?'#aa4105':purple):ink,true,caps[3]);
    put(r.meetingCount,xs[4],cy,24,ink,false,caps[4]);
    put(r.met_rate,xs[5],cy,24,person?ink:first?'#af4400':purple,!person,caps[5]);
    put(r.notes[0],649,cy-(r.notes[1]?15:0),19,'#443366',true,310,'left');
    if(r.notes[1])put(r.notes[1],649,cy+16,18,muted,false,310,'left');
    ry+=rowH;
   }
   y+=h+17;
  }
  put('多面见  ·  多沟通  ·  多服务',500,y+21,29,purple,true);
  put('门店、店组同率时依次看套数、次数。个人面见率按本人维护的在售房源计算。',500,y+62,18,muted,false,940);
  put('新挂牌指上月和本月，可能与TOP重叠。收获摘自系统反馈，按房源去重。数据截至'+board.asOf+'。',500,y+94,18,muted,false,940);
  return p.save();
 }
 // The detail table omits duration. Join it only on a unique source match.
 function durationLookup(meetings){
  const index=new Map();
  const key=(house,time,person)=>JSON.stringify([text(house).replace(/\s/g,''),text(time).replace('T',' '),text(person)]);
  for(const m of Array.isArray(meetings)?meetings:[]){
   const k=key(m['房源编号'],m['面见时间'],m['面见人姓名']);
   const v=Number(m['面见时长']);
   if(index.has(k)&&index.get(k)!==v)index.set(k,null);
   else index.set(k,v);
  }
  return (r,e)=>{
   const v=e.minutes??e.duration??index.get(key(r.houseId,e.time,e.person));
   return !e.undated&&Number(v)>0&&number(Number(v))?Number(v):null;
  };
 }
 async function met(table,includeFeedback=false,meetings,totalTimes){
  if(!table?.summary||!Array.isArray(table.rows))throw Error('本店面见明细尚未就绪。');
  const [sky]=await Promise.all([art(skyline),document.fonts?.ready]);
  const p=canvas(),{ctx,grad,put,line,box,wrap}=p;
  const findDuration=durationLookup(meetings),s=table.summary;
  const rows=table.rows.slice().sort((a,b)=>b.eventCount-a.eventCount);
  const multiLine=rows.some(r=>r.events.length>3);
  const nColumns=Math.min(3,Math.max(1,...rows.map(r=>r.events.length)));
  const left=544,cellW=(1154-left)/nColumns;
  const prepared=rows.map(r=>{
   const events=r.events.map((e,i)=>{
    const time=String(e.time).match(/[ T](\d{1,2}:\d\d)/);
    const when=e.undated?'时间待补':md(e.date||e.time)+(time?' '+time[1]:'');
    const minutes=findDuration(r,e);
    const feedback=includeFeedback?wrap(text(e.feedback)||'未录入反馈',19,338):[];
    return {when,person:e.person,minutes,undated:e.undated,feedback,height:Math.max(82,feedback.length*28+28),index:i+1};
   });
   const city=team(r.group,r.store);
   const project=wrap(r.project,21,208,true),room=wrap(r.room,18,208);
   const height=Math.max(94,(project.length+room.length)*27+28,includeFeedback?events.reduce((n,e)=>n+e.height,0):94*Math.ceil(events.length/nColumns));
   return {r,city,project,room,events,height};
  });
  const timed=prepared.flatMap(d=>d.events).filter(e=>!e.undated);
  const missingDates=prepared.filter(d=>!d.r.eventCount).length;
  const hasMinute=timed.some(e=>e.minutes!==null);
  const meets30=timed.filter(e=>e.minutes>=30).length;
  const foot=['维护人按房源归属展示，面见人按每次系统记录展示。同一房源本月只计 1 套，复见只增加次数。'];
  const dateGap=s.pendingDateCount||missingDates||(number(totalTimes)&&totalTimes!==s.eventCount);
  if(dateGap)foot.push((number(totalTimes)?'底表累计'+totalTimes+'次，其中'+s.eventCount+'次有时间记录。':'次数仅含有效日期记录。')+(missingDates?missingDates+'套缺少有效日期。':'')+(s.pendingDateCount?s.pendingDateCount+'条时间待补记录已单列，未计入次数。':''));
  if(includeFeedback)foot.push('反馈保留系统原文，其中的计划、邀约和待办不计作已完成的结果。请仅在本店内使用。');
  const end=373+(rows.length?prepared.reduce((a,b)=>a+b.height,0):132);
  const h=end+123+foot.length*30;
  p.start(1200,h);
  box(0,0,1200,h,0,grad(0,0,1200,h,'#f7f5fc','#f2eef9'));
  if(sky)ctx.drawImage(sky,828,-5,395,193);
  put(monthName(table.month)+(monthName(table.month)==='12月'?'梦想冲刺月':'面见进展'),30,42,21,purple,true,168,'left');
  line(194,28,194,54,'#b7a4d9');
  put('截至'+String(table.asOf).slice(0,4)+'年'+md(table.asOf),215,42,21,muted,false,200,'left');
  box(428,22,109,38,8,'#e6dcfa');put('仅限店内',482,42,19,'#604a86',true);
  put(table.scopeName+'  ·  '+monthName(table.month)+'已见房源'+(includeFeedback?'与正反馈':''),30,100,43,ink,true,837,'left');
  box(29,145,1142,82,18,grad(29,145,1142,82,'#5f30af','#7c49ca','#9264d8'));
  const repeat=prepared.reduce((n,d)=>n+Math.max(0,d.r.eventCount-1),0);
  [['本月已见',s.total,'套'],[dateGap?'有时间记录':'累计面见',s.eventCount,'次'],['其中复见',repeat,'次']].forEach(([label,v,u],i)=>{
   const x=216+i*381;
   if(i)line(x-187,166,x-187,207,'#b799e5');
   put(label,x-14,190,23,white,true,115,'right');
   put(v,x+31,186,41,i?white:'#ffeba7',true,69);
   put(u,x+75,191,21,white);
  });
  box(26,248,1148,end-154,18,white);
  box(47,271,7,26,3,purple);put('已见房源明细',67,285,27,ink,true,300,'left');
  const secondary=includeFeedback?'每套房源一行，按面见时间列出每次反馈原文':multiLine?'每套房源一行，超过 3 次在原行内续排':'每套房源一行，面见时间下方为面见人'+(hasMinute?'及时长':'');
  put(secondary,1148,286,20,muted,false,754,'right');
  box(46,320,1108,53,8,lavender);
  const hdr=(v,x,w)=>put(v,x,348,19,'#58437b',true,w);
  hdr('店组 / 维护人',116,132);hdr('项目及房间号',295,211);hdr('房源类型',447,103);hdr('次数',515,53);
  if(includeFeedback){hdr('面见时间及面见人',668,235);hdr('面见反馈原文',972,351);}
  else if(multiLine)hdr('历次面见记录（按时间从左到右）',(left+1154)/2,590);
  else for(let i=0;i<nColumns;i++)hdr(nColumns===1?'面见时间及面见人':'第'+(i+1)+'次面见',left+cellW*(i+.5),cellW-10);
  let y=373;
  if(!rows.length)put('截至'+md(table.asOf)+'，本店本月暂无已面见的在售房源。',600,y+65,24,muted);
  function eventInfo(e,x,cy,w,sequence){
   put((sequence?e.index+'.  ':'')+e.when,x,cy-16,21,e.undated?'#a24d18':purple,true,w);
   put(e.person+(e.minutes?'  ·  '+e.minutes+'分钟':''),x,cy+17,19,muted,false,w);
  }
  prepared.forEach(({r,city,project,room,events,height},i)=>{
   const cy=y+height/2;
   if(i%2===0)box(46,y,1108,height,0,'#faf9fe');
   if(i)line(46,y,1154,y);
   put(city,116,cy-16,18,muted,false,130);
   put(r.advisor,116,cy+15,22,ink,true,126);
   const top=cy-(project.length+room.length-1)*13.5;
   project.forEach((s,j)=>put(s,289,top+27*j,21,ink,true,208));
   room.forEach((s,j)=>put(s,289,top+27*(project.length+j),18,muted,false,208));
   if(r.storeTop)put('门店TOP',447,cy-(r.unitTop?14:0),19,purple,true,97);
   if(r.unitTop)put('户型TOP',447,cy+(r.storeTop?14:0),19,teal,true,97);
   if(!r.storeTop&&!r.unitTop)put('非TOP',447,cy,19,muted,false,96);
   put(r.eventCount||'—',515,cy,27,purple,true,47);
   line(left,y,left,y+height);
   if(!events.length)put('时间待补',848,cy,19,muted);
   else if(includeFeedback){
    line(788,y,788,y+height);
    let y0=cy-events.reduce((n,e)=>n+e.height,0)/2;
    events.forEach((e,j)=>{
     if(j)line(left,y0,1154,y0);
     const center=y0+e.height/2;
     eventInfo(e,666,center,222,events.length>1);
     e.feedback.forEach((s,k)=>put(s,802,center+(k-(e.feedback.length-1)/2)*28,19,ink,false,338,'left'));
     y0+=e.height;
    });
   }else{
    const blocks=Math.ceil(events.length/nColumns);
    for(let j=1;j<nColumns;j++)line(left+cellW*j,y,left+cellW*j,y+height);
    for(let j=0;j<blocks*nColumns;j++){
     const col=j%nColumns,row=Math.floor(j/nColumns);
     if(row&&!col)line(left,y+height*row/blocks,1154,y+height*row/blocks);
     const x=left+cellW*(col+.5),center=y+height*(row+.5)/blocks;
     if(events[j])eventInfo(events[j],x,center,cellW-16,multiLine);
     else put('—',x,center,19,'#bfb4d1');
    }
   }
   y+=height;
  });
  box(46,end+11,1108,62,10,lavender);
  const totalFor=tag=>rows.reduce((n,r)=>n+(r[tag]?r.eventCount:0),0);
  put('门店TOP　'+s.storeTop+'套  ·  '+totalFor('storeTop')+'次',72,end+43,21,'#513675',true,335,'left');
  put('户型TOP　'+s.unitTop+'套  ·  '+totalFor('unitTop')+'次',595,end+43,21,'#513675',true,355);
  const last=hasMinute?(meets30===s.eventCount?s.eventCount+'次面见均满30分钟':meets30+'次面见满30分钟'):'非TOP　'+s.nonTop+'套';
  put(last,1129,end+43,21,teal,true,303,'right');
  foot.forEach((v,i)=>put(v,31,end+124+i*30,19,muted,false,1139,'left'));
  return p.save();
 }
 const skyline=`<svg width="880" height="430" viewBox="0 0 440 215" xmlns="http://www.w3.org/2000/svg"><defs>
 <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe5c0"/><stop offset="1" stop-color="#ffe5c0" stop-opacity="0"/></linearGradient><linearGradient id="clear" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ac8fec"/><stop offset="1" stop-color="#8c6adc" stop-opacity=".1"/></linearGradient></defs>
 <circle cx="241" cy="128" r="100" fill="url(#glow)"/>
 <path d="M 4 211 L 4 188 H 35 V 148 H51 V117 H65 V154 H81 V127 H98 V172 H120 V110 H135 V147 H156 V100 H170 V168 H192 V144 H210 V134 H229 V153 H245 V121 H266 V149 H288 V105 H312 V139 H356 V119 H379 V94 H390 V110 H409 V150 H439 V213 Z" fill="#e4d8ff"/>
 <g fill="url(#clear)" stroke="#a484df" stroke-width="1.6"><path d="M61 208L101 139L139 211H123L101 170L80 210Z M101 41V187"/><circle cx="101" cy="70" r="6" fill="#9870df"/><circle cx="101" cy="94" r="12" fill="#c3a8f6"/><circle cx="101" cy="149" r="22" fill="#bc9cf2"/>
 <path d="M161 204 L169 81 H198 L214 204 Z"/><path d="M169 81 H198 L211 200 H195Z" fill="#dfd0fe"/><path d="M176 87 H193 L190 102 H181Z" fill="#ffedc1"/>
 <path d="M215 205 V141H219V126H222V113H227V100H231V87H236V68H241V87H246V100H251V113H254V126H258V141H262V205Z M239 68V44" fill="#dfd3fc"/>
 <path d="M262 205Q291 96 273 20Q290 20 303 30Q334 109 325 205Z"/><path fill="#dac8ff" d="M273 20Q290 20 303 30Q318 64 314 118Q299 81 273 20Z"/></g>
 <path d="M 4 211 L 4 188 H 35 V 148 H51 V117 H65 V154 H81 V127 H98 V172 H120 V110 H135 V147 H156 V100 H170 V168 H192 V144 H210 V134 H229 V153 H245 V121 H266 V149 H288 V105 H312 V139 H356 V119 H379 V94 H390 V110 H409 V150 H439 V213 Z" fill="url(#clear)"/><g fill="#956adf"><path d="M157 31Q157 46 172 46Q157 46 157 61Q157 46 142 46Q157 46 157 31Z M362 61Q362 73 374 73Q362 73 362 85Q362 73 350 73Q362 73 362 61Z"/></g></svg>`;
 const crest=`<svg width="640" height="520" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 260"><defs>
 <linearGradient id="gold"><stop stop-color="#ce8026"/><stop offset=".22" stop-color="#ffe4a4"/><stop offset=".4" stop-color="#fffbe4"/><stop offset=".58" stop-color="#f2ba5f"/><stop offset=".74" stop-color="#cc7221"/><stop offset=".9" stop-color="#fff0af"/><stop offset="1" stop-color="#efb85c"/></linearGradient>
 <linearGradient id="en" x2=".1" y2="1"><stop stop-color="#fff5cb"/><stop offset="1" stop-color="#eba146"/></linearGradient>
 <linearGradient id="pb" x2=".1" y2="1"><stop stop-color="#b396f0"/><stop offset="1" stop-color="#5231a6"/></linearGradient>
 <g id="laurel" fill="url(#en)"><path d="M151 240Q48 217 31 111 Q52 213 151 236" stroke="#ffd481" stroke-width="2"/>
 <path d="M42 148Q11 134 21 97Q40 113 42 148M52 170Q15 166 10 134Q33 146 52 170M65 192Q28 198 16 164Q47 175 65 192M84 211Q48 226 30 198Q59 199 84 211M112 229Q82 253 55 228Q85 221 112 229 M41 146Q36 125 55 105Q64 125 41 146 M53 171Q38 151 67 130Q70 154 53 171 M68 192Q53 173 79 151Q85 179 68 192 M86 212Q66 194 95 172Q98 201 86 212 M113 229Q88 210 111 192Q125 211 113 229"/></g></defs>
 <use href="#laurel"/><use href="#laurel" transform="translate(320 0) scale(-1 1)"/>
 <g fill="none" stroke="url(#gold)" stroke-width="10"><path d="M106 49Q42 34 69 85Q78 106 119 120 M214 49Q278 34 251 85Q242 106 201 120"/></g>
 <path d="M146 125 H174 L168 150Q165 184 202 186L205 192H115L118 186Q155 184 152 150Z" fill="url(#gold)"/>
 <path d="M93 31H227Q224 137 160 144Q96 137 93 31Z" fill="url(#gold)" stroke="#fff0bc" stroke-width="2"/>
 <path d="M98 42H222Q200 56 98 44Z" fill="#dc9426"/><rect x="88" y="27" width="144" height="14" rx="7" fill="url(#gold)" stroke="#fff8e2" stroke-width="2"/>
 <ellipse cx="160" cy="83" rx="31" ry="30" fill="url(#en)" stroke="#fff4bf" stroke-width="2"/>
 <path d="M160 58L167 74L185 76L171 88L175 106L160 96L145 106L149 88L135 76L153 74Z" fill="white" stroke="#d69230" stroke-width="1.2"/>
 <path d="M119 190H201L209 212H111Z" fill="url(#pb)" stroke="#fceab7" stroke-width="2"/>
 <rect x="99" y="210" width="122" height="9" rx="4" fill="url(#gold)"/>
 <g fill="#fffbe0"><path id="spark" d="M0 -16Q2 0 15 0Q2 1 0 16Q-2 1 -15 0Q-2 0 0 -16Z" transform="translate(92 38)"/><use href="#spark" transform="translate(145 58)"/><use href="#spark" transform="translate(260 49) scale(.5)"/><use href="#spark" transform="translate(-11 70) scale(.7)"/></g>
 </svg>`;
 root.WBDailyExtra=Object.freeze({met,honors,honorText});
})(globalThis);
