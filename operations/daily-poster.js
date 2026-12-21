/* One PNG per audience. Names and room numbers belong only on the store sheet. */
(function(root){
 'use strict';
 const ink='#272340',muted='#635c77',deep='#55368e',p='#7041be',teal='#106e65',orange='#aa4519',edge='#e7e1f1',low='#f2edfb',mint='#e8f6f2',paper='#f5f4fb',warm='#fff0e3';
 const has=Number.isFinite,num=n=>has(n)?n.toLocaleString('en-US'):'—';
 const pct=n=>has(n)?Number((n*100).toFixed(2))+'%':'—';
 const ratio=(n,d)=>has(n)&&d>0?n/d:null, pair=(n,d)=>pct(ratio(n,d));
 const amount=(n,u='套')=>has(n)?num(n)+u:'—', sum=(a,b)=>has(a)&&has(b)?a+b:null;
 const md=v=>/^\d{4}-\d\d-\d\d/.test(v||'')?Number(v.slice(5,7))+'月'+Number(v.slice(8,10))+'日':'';
 const daysInMonth=s=>new Date(Date.UTC(Number(s.slice(0,4)),Number(s.slice(5,7)),0)).getUTCDate();
 const family='Arial,"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
 function canvasTools(b) {
  function line(x1,y1,x2,y2,color=edge,w=1.5,dash=[]){b.save();b.strokeStyle=color;b.lineWidth=w;b.setLineDash(dash);b.beginPath();b.moveTo(x1,y1);b.lineTo(x2,y2);b.stroke();b.restore()}
  function box(x,y,w,h,r,fill,s=null,l=1.5){
   if(w<=0||h<=0)return;
   b.beginPath();if(b.roundRect)b.roundRect(x,y,w,h,Math.min(r,w*.5,h*.5));else b.rect(x,y,w,h);b.fillStyle=fill;b.fill();
   if(s){b.lineWidth=l;b.strokeStyle=s;b.stroke()}
  }
  function grad(x,y,x1,y1,...a){let v=b.createLinearGradient(x,y,x1,y1);a.forEach((col,i)=>v.addColorStop(i/(a.length-1),col));return v}
  function dot(x,y,r,col){b.beginPath();b.arc(x,y,r,0,Math.PI*2);b.fillStyle=col;b.fill()}
  function font(sz,wt){b.font=wt+' '+sz+'px '+family}
  function txt(s,x,y,size=24,color=ink,weight=500,align='left',max=2000){
   s=typeof s==='number'?num(s):String(s??'—');font(size,weight);
   const w=b.measureText(s).width;
   if(w>max)font(Math.max(size*.7,size*max/w),weight);
   b.fillStyle=color;b.textBaseline='alphabetic';b.textAlign=align;
   const mt=b.measureText(s);
   b.fillText(s,x,y+(mt.actualBoundingBoxAscent-mt.actualBoundingBoxDescent)*.5,max);
  }
  function center(s,x,y,size,color,weight,max){txt(s,x,y,size,color,weight,'center',max)}
  function lines(s,w,size,weight){
   font(size,weight);
   const out=[];
   for(let line of String(s??'—').trim().split('\n')){
    while(b.measureText(line).width>w){
     // Keep counts, percentages and TOP labels intact. Prefer a clause boundary
     // so a short tail or an orphaned punctuation mark never leads the next line.
     const goal=b.measureText(line).width/Math.ceil(b.measureText(line).width/w);
     let best=Infinity,at=0;
     for(let i=1;i<line.length;i++){
      const head=line.slice(0,i),tail=line.slice(i),width=b.measureText(head).width;
      if(width>w)break;
      if(/[a-zA-Z0-9]$/.test(head)&&/^[a-zA-Z0-9.%套家次份月日]/.test(tail))continue;
      if(/^[、，。！？）·％%]/.test(tail)||/[（]$/.test(head))continue;
      const penalty=Math.abs(goal-width)+(/[、，。｜ ]$/.test(head)?0:w*.32)+(b.measureText(line).width<=2*w&&b.measureText(tail).width>w?w:0);
      if(penalty<best){at=i;best=penalty}
     }
     if(!at)break;
     out.push(line.slice(0,at).trim());line=line.slice(at).trim();
    }
    if(line)out.push(line);
   }
   return out;
  }
  function wrap(s,x,y,w,h,size,color,weight=500,align='left'){
   let arr=lines(s,w,size,weight);
   while(arr.length*size*1.28>h&&size>12){size--;arr=lines(s,w,size,weight)}
   const lh=Math.min(size*1.28,h/Math.max(1,arr.length));
   arr.forEach((t,i)=>txt(t,x,y+(i-(arr.length-1)/2)*lh,size,color,weight,align,w));
  }
 function mark(x,y,w,color){b.save();b.translate(x,y);b.scale(w,w);b.fillStyle=color;b.fill(new Path2D('M0 -1 Q.1 -.14 1 0 Q.1 .12 0 1 Q-.1 .12 -1 0 Q-.1 -.12 0 -1Z'));b.restore()}
 function skyline(x,y,k){
  b.save();b.translate(x,y);b.scale(k,k)
  dot(238,134,97,grad(230,20,230,212,'#ffe9cf','#ffede6','#f6eeff'))
  b.fillStyle='#dacafa'
  b.fill(new Path2D('M 4 211 L 4 188 H 35 V 148 H51 V117 H65 V154 H81 V127 H98 V172 H120 V110 H135 V147 H156 V100 H170 V168 H192 V144 H210 V134 H229 V153 H245 V121 H266 V149 H288 V105 H312 V139 H356 V119 H379 V94 H390 V110 H409 V150 H439 V213 Z'))
  const stroke='#a080d9'
  function building(path,fill,strokeColor=stroke){let a=new Path2D(path);b.fillStyle=fill;b.fill(a);if(strokeColor){b.strokeStyle=strokeColor;b.lineWidth=1.45;b.stroke(a)}}
  building('M63 205 L101 139 L130 205 H118 L101 168 L76 205 Z','#cbb3f7')
  line(101,42,101,196,stroke,3);line(97,74,97,160,stroke,1.9);line(105,74,105,160,stroke,1.9)
  for(let [y,r]of [[69,5],[93,12],[149,21]]){dot(101,y,r,'#9973db');dot(101,y-2,r-2,grad(101-r,y,101+r,y,'#eddafb','#bda2eb'));line(101-r+2,y,101+r-2,y,'#fff9ec',2.4)}
  building('M161 200 L169 81 H198 L214 200 Z','#bba3ee')
  building('M169 81 H198 L211 200 H195 Z','#ece4ff')
  building('M176 87 H193 L190 102 H181 Z','#ffecda')
  building('M212 204 V139 H216 V120 H220 V103 H224 V94 H228 V81 H233 V66 H239 V81 H244 V94 H248 V103 H252 V120 H256 V138 H260 V204 Z','#e9dcff')
  line(236,51,236,191,stroke,2.3);for(let i=0;i<9;i++)line(232-Math.min(16,i*2),89+i*10,240+Math.min(16,i*2),89+i*10,'#b299e3',1.7)
  building('M264 207 Q291 96 273 20 Q290 20 303 30 Q334 109 325 209 Z',grad(266,60,322,45,'#af8ae4','#f5ebff'))
  building('M273 20 Q290 20 303 30 Q318 64 314 118 Q299 81 273 20','#cdb6f5')
  for(let i=1;i<5;i++)building('M'+(273+i*5)+' '+(22+i*3)+' Q'+(301+i*4)+' 85 '+(267+i*10)+' 196','transparent','#b399e0')
  building('M33 217 V167 H49 V182 H59 V154 H78 V166 H90 V191 H112 V177 H138 V128 H154 V166 H178 V187 H194 V166 H218 V192 H252 V150 H273 V180 H315 V146 H335 V116 H349 V128 H359 V160 H377 V154 H397 V132 H413 V176 H436 V217 Z','#ae92e2',null)
  b.fillStyle=grad(0,140,0,222,'#f2ecff00','#f2ebff');b.fillRect(0,140,436,82)
  b.fillStyle=grad(0,131,120,131,'#f3edff','#f3edff00');b.fillRect(-2,90,130,147)
  mark(195,36,13,'#9768e1');mark(151,62,6,'#bf90e9');mark(364,53,13,'#8662df');mark(390,70,6,'#fff')
  b.restore()
 }
  return {line,box,grad,txt,center,skyline,lines,wrap};
 }
 function layout(model,b){
  const x=model,m=x.m,co=x.scope==='company',store=x.scope==='store',wide=!store;
  const {line,box,grad,txt,center,skyline,wrap,lines}=canvasTools(b);
  const W=wide?2160:1340,margin=32,body=W-2*margin;
  const days=daysInMonth(x.asOf), t=Number(x.asOf.slice(8,10))/days;
  const stores=x.stores||[], regions=x.regions||[], groups=x.groups||[], people=x.staff||[];
  const isNew=x.hasListing!==false, date=md(x.asOf),week=md(x.weekStart)&&md(x.weekEnd)?md(x.weekStart)+'—'+md(x.weekEnd):'';
  const review=x.reviewWeek,baseline=!!review||x.baselineOnly||!!(x.weekStart&&x.asOf<x.weekStart);
  // Keep the current week's cards intact. Only the tables use the completed week's rows.
  const reviewRows=new Map();
  if(review){
   reviewRows.set(m,review.m);
   for(const key of ['regions','stores','groups']){
    (x[key]||[]).forEach((r,i)=>{
     const prev=review[key]?.[i];
     if(prev&&['level','name','region','store','group'].every(k=>r[k]===prev[k]))reviewRows.set(r,prev);
    });
   }
  }
  const ofWeek=baseline?'上周净增':'本周净增';
  const gain=r=>review?(reviewRows.get(r)?.gain??null):baseline?r.prior:r.gain;
  const weekTarget=r=>review?(reviewRows.get(r)?.week??null):r.week;
  const reviewDate=review?'上周 '+md(review.weekStart)+'—'+md(review.weekEnd)+'（截至'+md(review.asOf)+'）':'';
  const reviewTotal=review?'上周目标 '+amount(weekTarget(m))+'   ·   净增 '+amount(gain(m))+'   ·   达成率 '+pair(gain(m),weekTarget(m)):'';
  const months=[x.prevMonth+'月',x.curMonth+'月'],unmet=r=>isNew?sum(r.nnov,r.ndec):null;
  const alerts=(x.alerts||[]).map(v=>String(v??'').trim()).filter(Boolean).slice(0,3);
  const nA=Math.max(alerts.length,1),quality=x.quality||{};
  const qSub=has(x.feedback)?amount(x.feedback)+'有反馈'+(has(x.harvest)?'  ·  '+amount(x.harvest)+'有明确收获':''):'反馈待同步';
  const title=x.name+' · '+x.curMonth+'月面见进度',monthTheme=x.curMonth===12?'12月梦想冲刺月':'在售业主面见';
  const monthRef='本月时间进度 '+pct(t);
  const report='城市报告'+(x.reportAsOf&&(co||x.reportAsOf!==x.asOf)?'（截至'+md(x.reportAsOf)+'）':'')+'  ·  累计派发 '+amount(x.assigned,'份')+'    已送出 '+amount(m.sent,'份');
  const headerSize=wide?158:322;
  const pad=wide?18:24;
  function card(l,y,w,h,label,sub='',size=wide?27:34){
   box(l,y,w,h,18,'white',edge,1.4);
   const sy=y+(wide?32:43);
   box(l+pad,sy-size*.46,8,size*.97,4,p);
   txt(label,l+pad+22,sy,size,ink,700);
   txt(sub,l+w-pad,sy,wide?20:24,muted,500,'right',w-size*label.length-2*pad-58);
  }
  function header(){
   box(0,0,W,wide?213:340,0,grad(0,0,0,wide?212:339,'#efe6ff',paper));
   const h=wide?132:152;
   b.save();b.beginPath();b.rect(0,0,wide?738:W,h);b.clip();
   skyline(wide?548:895,wide?32:-18,wide?.425:1);b.restore();
   const a=margin+5;
   txt(monthTheme,a,wide?38:46,wide?22:26,p,700);
   txt('截至'+date,a+(wide?199:230),wide?38:46,wide?21:26,muted,500);
   if(store){
    box(462,23,137,46,10,'#e5d8f9');
    center('仅限店内',530,46,24,deep,700,128);
    if(week)txt('本周 '+week,630,46,25,muted,500,'left',314);
   }else if(week)txt(week,a+347,38,19,muted,500,'left',205);
   txt(title,a,wide?99:113,wide?44:54,ink,700,'left',wide?464:872);
   const x0=wide?756:margin,y0=wide?19:162,w=W-margin-x0,sh=wide?120:142,dw=w/4;
   box(x0,y0,w,sh,20,grad(x0,y0,x0+w,y0+sh,'#6036ac','#7442c1','#8559cc'));
   const values=[
    ['本月目标',has(m.target)?amount(m.target):'待设置',''],
    ['本月进度','已见 '+amount(m.met),pair(m.met,m.target)],
    ['本周目标',has(m.week)?'净增 '+amount(m.week):'待设置',''],
    ['本周进度',!baseline&&has(m.gain)?(m.gain<0?'净减 ':'净增 ')+amount(Math.abs(m.gain)):'待更新',baseline?'':pair(m.gain,m.week)]
   ];
   values.forEach(([k,v,rate],i)=>{
    const cx=x0+(i+.5)*dw;
    if(i)line(cx-dw/2,y0+23,cx-dw/2,y0+sh-23,'#ffffff4d',1.7);
    center(k,cx,y0+sh*.25,wide?24:28,'#f9f3ff',600);
    const hasRate=rate&&rate!=='—';
    center(v+(hasRate?'  '+rate:''),cx,y0+sh*.69,hasRate?34:39,i===2?'#fff0b1':'white',700,dw-30);
   });
  }
  function notices(){
   const l=margin,y=headerSize,w=body;
   if(!alerts.length)return y;
   if(wide){
    const h=125;
    box(l,y,w,h,19,'#fffaf5','#f5d5b9');
    box(l+18,y+19,138,h-38,12,'#fce7d4');
    center('经营提醒',l+87,y+h/2,26,orange,700);
    const col=(w-167)/nA;
    alerts.forEach((text,i)=>{
     const left=l+167+col*i;
     if(i)line(left,y+18,left,y+h-18,'#f2d6be',1.8);
     wrap(text,left+21,y+h/2,col-41,h-22,i?24:26,i?ink:'#843b19',i?600:700);
    });
    return y+h+16;
   }
   const blocks=alerts.map((text,i)=>{
    const fs=i?29:36;
    return {fs,text,h:Math.max(i?48:56,Math.ceil(lines(text,w-124,fs,i?500:700).length*fs*1.36))};
   });
   const height=77+blocks.reduce((a,d)=>a+d.h+13,0)+9;
   box(l,y,w,height,19,'#fffaf5','#f5d5b9',2);
   txt('经营提醒',l+28,y+42,33,orange,700);
   if(!review&&has(m.prior))txt('上周'+(m.prior<0?'净减 ':'净增 ')+amount(Math.abs(m.prior)),l+w-30,y+42,27,orange,600,'right');
   let pos=y+75;
   blocks.forEach(({text,fs,h},i)=>{
    const yy=pos+h*.5;
    box(l+27,yy-20,51,40,9,i?'#ffecd9':'#ae501d');
    center('0'+(i+1),l+52,yy,24,i?orange:'white',700);
    wrap(text,l+92,yy,w-124,h,fs,i?muted:ink,i?500:700);
    pos+=h+13;
   });
   return y+height+18;
  }
  function bar(z,y,w,r){
   if(!has(r))return;
   box(z,y-6,w,12,6,'#eeeaf7');box(z,y-6,w*Math.max(0,Math.min(r,1)),12,6,r>=t?teal:p);
   if(has(t))line(z+w*t,y-12,z+w*t,y+12,'#9387a5',1.5,[4,3]);
  }
  function columns(l,w,widths){
   const full=widths.reduce((a,b)=>a+b,0);
   let left=l;
   return widths.map(v=>{const a={l:left,w:w*v/full,x:left+w*v/full/2};left+=a.w;return a});
  }
  function head(cols,y,h,labels,size=20){
   box(cols[0].l,y,cols.reduce((s,v)=>s+v.w,0),h,9,low);
   labels.forEach((text,i)=>{
    const c=cols[i], parts=text.split('|');
    parts.forEach((v,j)=>center(v,c.x,y+h/2+(j-(parts.length-1)/2)*size*1.15,size,deep,600,c.w-6));
   });
  }
  function values(cols,cy,list,size=22,color=ink,w=500){
   list.forEach((value,i)=>{
    if(value===undefined)return;
    const v=Array.isArray(value)?value:[value],c=cols[i];
    center(v[0]??'—',c.x,cy,v[3]||size,v[1]||color,v[2]||w,c.w-10);
   });
  }
  function monthly(l,y,w,h){
   card(l,y,w,h,(store?'门店':co?'全司':'大区')+'月目标与进度',monthRef+'   ·   累计 '+amount(m.times,'次'));
   const cols=columns(l+pad,w-2*pad,wide?[122,85,95,80,102,82,192]:[157,112,125,106,155,124,251]);
   const base=y+(wide?59:83),hh=wide?39:53,rh=(y+h-base-hh-12)/3;
   head(cols,base,hh,['面见对象','在售','月目标','已见','面见率','还差','月目标达成率'],wide?20:25);
   [[ '全盘在售',m.stock,m.target,m.met],['门店TOP',m.astock,m.ta,m.am],['户型TOP',m.bstock,m.tb,m.bm]].forEach(([label,stock,target,met],i)=>{
    const yy=base+hh+(i+.5)*rh,r=ratio(met,target);
    if(i)line(l+pad,yy-rh/2,l+w-pad,yy-rh/2);
    values(cols,yy,[[label,ink,700],num(stock),num(target),[num(met),p,700],pair(met,stock),[has(target)&&has(met)?num(Math.max(0,target-met)):'—',orange,600]],wide?22:29);
    const c=cols[6],bw=c.w*.37;
    bar(c.l+10,yy,bw,r);
    txt(pct(r),c.l+c.w-8,yy,wide?22:29,has(r)&&r>=t?teal:p,700,'right',c.w-bw-29);
   });
  }
  function unitSummary(l,y,w,h){
   const rows=co?regions:stores;
   card(l,y,w,h,co?'各大区进展':'各店进展',review?reviewDate:baseline?'周进度待更新，表内列上周净增':'本周按月累计套数之差计算');
   const cols=columns(l+pad,w-pad*2,[198,94,89,116,95,100,114]);
   head(cols,y+59,42,[co?'大区':'门店','月目标','已见','月达成率',review?'上周目标':'周目标',ofWeek,review?'上周达成率':baseline?'TOP未见':'周达成率'],19.5);
   const rh=(h-113)/Math.max(rows.length,1);
   rows.forEach((r,i)=>{
    const cy=y+101+rh*(i+.5);
    if(i)line(l+pad,cy-rh/2,l+w-pad,cy-rh/2);
    values(cols,cy,[[r.name,ink,700],r.target,r.met,pair(r.met,r.target),[weekTarget(r),p,700],[gain(r),gain(r)===0?orange:ink,600],baseline&&!review?r.top:pair(gain(r),weekTarget(r))],22);
   });
  }
  function chances(l,y,w,h){
   card(l,y,w,h,'本月未见机会','双TOP去重 '+amount(m.top)+(isNew?'  ·  新挂牌中的TOP '+amount(m.ntop):''));
   if(isNew){
    const labels=[[m.nov,m.nnov],[m.dec,m.ndec]],base=Math.max(1,...labels.map(a=>a[0]||0));
    labels.forEach(([total,n],i)=>{
     const yy=y+73+i*35;
     txt(months[i]+'挂牌',l+pad+3,yy,21,ink,600);
     box(l+139,yy-7,258*(total||0)/base,15,6,'#e7dcfb');
     box(l+139,yy-7,258*(n||0)/base,15,6,'#8d64d2');
     txt('仍在售 '+amount(total),l+w-227,yy,21,muted,500,'right',181);
     txt('未见 '+amount(n),l+w-31,yy,22,p,700,'right',175);
    });
   }else{
    txt('门店TOP未见 '+amount(m.ua)+'     户型TOP未见 '+amount(m.ub),l+pad+3,y+78,23,p,700);
    txt('当前数据缺少完整挂牌日期，暂不比较两个月的挂牌量',l+pad+3,y+114,20,muted,500);
   }
   box(l+pad,y+133,w-2*pad,h-145,9,low);
   center(isNew?'两个月新挂牌未见 '+amount(unmet(m))+'，另有 '+amount(m.old)+' 存量TOP未见，去重合计 '+amount(m.opps):'以系统已标记的门店TOP、户型TOP为准',l+w/2,y+(h+121)/2,21,deep,600,w-70);
  }
  function qualityPanel(l,y,w,h){
   card(l,y,w,h,'面见质量',qSub);
   const picks=[['M','出售动机或心态'],['P','价格或交易条件'],['R','客户反馈或关系维护'],['V','看房方式与配合'],['E','钥匙或委托'],['C','房源情况'],['O','其他需求']]
    .filter(a=>quality[a[0]]>0).sort((a,b)=>quality[b[0]]-quality[a[0]]).slice(0,3);
   if(!picks.length){
    wrap(x.qualityText||'目前暂无明确收获记录',l+pad+5,y+(h+46)/2,w-2*pad-10,h-60,22,muted);
    return;
   }
   const dx=(w-2*pad)/picks.length;
   picks.forEach(([k,label],i)=>{
    const cx=l+pad+dx*(i+.5);
    if(i)line(cx-dx/2,y+63,cx-dx/2,y+h-15);
    center(label,cx,y+75,21,muted,500,dx-4);
    center(amount(quality[k]),cx,y+116,31,teal,700,dx-8);
   });
  }
  function orgRows(l,y,w,h){
   const buckets=(co?regions:stores).map(r=>({r,units:co?stores.filter(s=>s.region===r.name):groups.filter(g=>g.store===r.name)})).filter(o=>o.units.length);
   const n=buckets.reduce((sum,v)=>sum+v.units.length,0);
   const zero=groups.filter(r=>r.met===0&&r.stock>0);
   const sc=stores.filter(s=>s.stock>0&&gain(s)===0&&(baseline||s.week!==0));
   const pace=stores.filter(s=>s.target>0&&ratio(s.met,s.target)>=t);
   const sub=co?pace.length+'家店月达成率不低于时间进度'+(stores.some(s=>has(gain(s)))?'   ·   '+sc.length+'家店'+ofWeek+'为0':''):zero.length+'组本月面见0套  ·  涉及'+amount(zero.reduce((v,g)=>v+g.stock,0))+'在售房源';
   card(l,y,w,h,co?n+'家门店面见进度':stores.length+'家门店 · '+n+'个店组面见进度',review?reviewTotal+'   ·   '+sub:sub);
   const cols=columns(l+pad,w-2*pad,co?[106,188,76,75,97,111,90,91,113,85,103,87]:[196,85,84,79,81,110,94,101,101,101,101,103]);
   const ty=y+62,hh=63,rh=(h-ty+y-hh-81)/Math.max(n,1),fs=Math.min(23,rh*.65);
   const labels=co?['大区','门店','月目标','本月|已见','面见率','月目标|达成率',review?'上周|目标':'本周|目标',baseline?'上周|净增':'本周|净增',review?'上周|达成率':baseline?'累计|次数':'周目标|达成率','TOP|未见','新挂牌|未见','报告|送出份数']
    :['门店','店组','在售','本月|已见','累计|次数','面见率',ofWeek.slice(0,2)+'|净增','门店TOP|未见','户型TOP|未见',months[0]+'挂牌|未见',months[1]+'挂牌|未见','报告|送出份数'];
   head(cols,ty,hh,labels,20);
   let pos=ty+hh;
   buckets.forEach(({r,units},j)=>{
    const height=units.length*rh,c=cols[0];
    if(j)line(l+pad,pos,l+w-pad,pos,'#d8ccec',2);
    box(c.l,pos+3,c.w-4,height-6,9,j%2?'#f6f4fb':low);
    center(co?r.name.replace(/大区$/,''):r.name,c.x-2,pos+height/2,co?21:22,deep,700,c.w-15);
    units.forEach((u,i)=>{
     const cy=pos+.5*rh,val=gain(u);
     if(i)line(cols[1].l,pos,l+w-pad,pos,edge,1);
     const level=ratio(u.met,u.target);
     if(co&&has(level))box(cols[5].l+3,cy-rh*.38,(cols[5].w-6)*Math.min(Math.max(level,0),1),rh*.76,5,level>=t?mint:low);
     const flagged=co&&sc.includes(u);
     if(co?flagged:u.met===0){
      const cell=cols[co?7:3];box(cell.l+12,cy-rh*.38,cell.w-24,rh*.76,8,warm);
     }
     const data=co?[undefined,[u.name,flagged?orange:ink,flagged?700:600],u.target,[u.met,ink,700],pair(u.met,u.stock),[pct(level),has(level)&&level>=t?teal:deep,600],[weekTarget(u),p,700],[val,flagged?orange:ink,600],baseline&&!review?u.times:pair(val,weekTarget(u)),u.top,unmet(u),u.sent]:
      [undefined,[u.name,ink,600],u.stock,[u.met,u.met===0?orange:ink,700],u.times,pair(u.met,u.stock),[val,val>0?teal:muted,600],u.ua,u.ub,[isNew?u.nnov:null,p,600],[isNew?u.ndec:null,p,600],u.sent];
     values(cols,cy,data,fs);pos+=rh;
    });
   });
   line(l+pad,y+h-79,l+w-pad,y+h-79,edge,2);
   const known=stores.length&&stores.every(r=>has(r.target))&&has(m.target);
   const left=known?m.target-stores.reduce((sum,r)=>sum+r.target,0):null;
   let label=co?'按大区展示月度和周度进度':'仅列有在售房源的店组，城市报告送出按系统累计统计';
   if(co&&has(left)&&left)label='门店月目标合计 '+amount(m.target-left)+'，全司月目标 '+amount(m.target)+(left>0?'，另有 '+amount(left)+' 待分配':'');
   txt(label,l+pad+5,y+h-55,19.5,muted,500,'left',w-49);
   txt('套数按房源去重，复见只增加次数。TOP与新挂牌有交叉，不能直接相加',l+pad+5,y+h-24,19.5,muted,500,'left',w-49);
  }
  function large(y){
   const l=margin,w=850,rl=l+w+16,rw=body-w-16;
   const h=1215-y-58;
   monthly(l,y,w,226);
   unitSummary(l,y+238,w,h-592);
   chances(l,y+h-342,w,187);
   qualityPanel(l,y+h-143,w,143);
   orgRows(rl,y,rw,h);
   txt(report+'     ·     本月面见送礼 '+amount(m.gift),l+4,1187,21,muted,500,'left',1080);
   txt('数据截至 '+x.asOf+'    ·    月度达成率按目标计算，面见率按同类在售套数计算',W-margin,1187,20.5,muted,500,'right',990);
   return 1215;
  }
  function teamTable(y){
   const rowH=51, rows=[];
   rows.push({r:m,label:'本店合计',fill:'#e9e0f9',color:deep});
   // Retain even unassigned partners, with their own group label.
   const names=Array.from(new Set([...groups.map(v=>v.name),...people.map(v=>v.group)]));
   names.forEach((group,i)=>{
    const g=groups.find(r=>r.name===group);
    if(g)rows.push({r:g,label:group+(g.manager?'   经理 '+g.manager:''),fill:i%2?mint:low,color:i%2?teal:deep});
    people.filter(r=>r.group===group).forEach(r=>rows.push({r,label:g?r.name:(group||'未分组')+' '+r.name}));
   });
   const h=rowH*rows.length+224;
   card(margin,y,body,h+(review?54:0),'店组与个人进度','按房源维护人统计   ·   '+groups.length+'个组，'+people.length+'位维护人');
   if(review){
    txt(reviewDate,margin+pad,y+101,24,muted,500,'left',body*.43);
    txt(reviewTotal,margin+body-pad,y+101,25,deep,600,'right',body*.52);
    y+=54;
   }
   const cols=columns(margin+pad,body-2*pad,[209,80,80,82,134,119,120,120,126,121]);
   head(cols,y+83,74,['店组 / 维护人','在售|套数','已见|套数','面见|次数','面见率','门店TOP|已见套数','户型TOP|已见套数',ofWeek.slice(0,2)+'净增|套数','重点未见|套数','报告送出|份数'],23);
   rows.forEach(({r,label,fill,color},i)=>{
    const cy=y+157+(i+.5)*rowH;
    if(fill)box(margin+pad,cy-rowH/2+1,body-2*pad,rowH-2,0,fill);
    else line(margin+pad,cy+rowH/2,margin+body-pad,cy+rowH/2);
    const c=cols[0];
    if(!fill){
     line(c.l+25,cy-8,c.l+25,cy+3,'#c5b3df',2);
     line(c.l+25,cy+3,c.l+40,cy+3,'#c5b3df',2);
    }
    txt(label,c.l+(fill?12:53),cy,25,color||ink,fill?700:500,'left',c.w-(fill?17:60));
    if(fill&&!r.met&&i>0)box(cols[2].x-26,cy-18,52,36,8,warm);
    values(cols,cy,[undefined,r.stock,[r.met,fill&&i&&!r.met?orange:color||ink,700],r.times,pair(r.met,r.stock),r.am,r.bm,gain(r),[r.opps,color||p,700],r.sent],25,color||ink,fill?700:500);
   });
   let extra='';
   if(has(m.sent)&&people.every(r=>has(r.sent))){
    const diff=m.sent-people.reduce((v,r)=>v+r.sent,0);
    if(diff>0)extra='    其中未列入个人行 '+amount(diff,'份');
   }
   txt(report+extra+'    ·    本月面见送礼 '+amount(m.gift),margin+pad+2,y+h-32,24,muted,500,'left',body-2*pad);
   return y+h+18;
  }
  function itemTable(y){
   const items=x.items||[];
   const cols=columns(margin+pad,body-2*pad,[90,130,213,284,289,180]);
   const src=items.map(v=>[v.group,v.name,v.project,v.room,v.tag,v.date]);
   const rowHeight=row=>{
    const n=Math.max(1,...row.map((v,i)=>lines(v,cols[i].w-16,24,600).length));
    return Math.max(48,n*33+12);
   };
   const heights=src.map(rowHeight);
   const h=227+(src.length?heights.reduce((a,b)=>a+b,0):82);
   card(margin,y,body,h,'本月未见重点房源 · '+items.length+'套',isNew?'TOP 与新挂牌按房源去重，每套一行':'未提供完整挂牌日期，以下为未见 TOP');
   const names=['门店TOP','户型TOP',months[0]+'新挂牌',months[1]+'新挂牌'],counts=[m.ua,m.ub,isNew?m.nnov:null,isNew?m.ndec:null];
   const gap=13,chip=(body-2*pad-3*gap)/4;
   names.forEach((v,i)=>{
    const xx=margin+pad+i*(chip+gap);
    box(xx,y+82,chip,58,10,[low,mint,warm,warm][i]);
    center(v+'   '+amount(counts[i]),xx+chip*.5,y+111,25,[p,teal,orange,orange][i],700,chip-10);
   });
   head(cols,y+155,52,['店组','维护人','项目','房间号','房源类型','挂牌日期'],24);
   let cursor=y+207,gi=-1,pi=0;
   src.forEach((row,i)=>{
    const newGroup=!i||row[0]!==src[i-1][0];
    const newPerson=newGroup||row[1]!==src[i-1][1];
    if(newGroup)gi++;
    if(newPerson)pi++;
    const cy=cursor+heights[i]/2;
    if(pi%2)box(margin+pad,cursor,body-2*pad,heights[i],0,gi%2?'#f7fcfb':'#fbf9fe');
    box(cols[0].l,cursor,cols[0].w-3,heights[i],0,gi%2?mint:low);
    line(margin+pad,cursor,margin+body-pad,cursor,newGroup?'#d8cce9':edge,newGroup?2:1);
    row.forEach((text,k)=>{
     const c=cols[k],co=k===0?(gi%2?teal:deep):k===4?(String(text).includes('门店')?p:String(text).includes('户型')?teal:orange):k===5?muted:ink;
     wrap(text||'—',c.x,cy,c.w-16,heights[i]-7,24,co,k===2||k===5?500:600,'center');
    });
    cursor+=heights[i];
   });
   if(!items.length)center('本月暂无符合条件的未见重点房源',W/2,cursor+41,26,muted);
   return y+h+18;
  }
  function detail(y){
   monthly(margin,y,body,323);
   y=teamTable(y+341);
   y=itemTable(y);
   card(margin,y,body,165,'面见质量',has(m.times)?'本月面见 '+amount(m.times,'次'):'');
   wrap(x.qualityText||qSub,margin+pad+4,y+111,body-2*pad-8,78,26,ink);
   y+=165;
   txt('送出城市报告或感性伴手礼后，请及时在 Power 系统录入',margin+2,y+43,27,deep,700);
   txt('数据截至 '+x.asOf+'    ·    本月重复面见同一套房源只增加次数，预约未见不计入进度',margin+2,y+87,24,muted,500,'left',body);
   return y+126;
  }
  header();
  const y=notices();
  return {width:W,height:store?detail(y):large(y)};
 }
 async function image(model){
  if(!model?.m||!['company','region','store'].includes(model.scope))throw Error('未获取当前范围的面见公示数据');
  if(document.fonts?.ready)await document.fonts.ready;
  const canvas=document.createElement('canvas');
  const b=canvas.getContext('2d',{alpha:false});
  if(!b)throw Error('请在支持图片生成的浏览器中打开工作台');
  try{
   const {width,height}=layout(model,b);
   const scale=Math.min(model.scope==='store'?1.6:1.5,Math.sqrt(15500000/width/height),15500/height);
   if(scale<.75)throw Error('当前明细超过单图容量，请核对是否包含重复记录');
   canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(height*scale);
   b.fillStyle=paper;b.fillRect(0,0,canvas.width,canvas.height);
   b.scale(scale,scale);
   layout(model,b);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
   if(!blob)throw Error('生成公示图片失败，请重试');
   return blob;
  }finally{canvas.width=canvas.height=1}
 }
 root.WBDailyPoster=Object.freeze({image});
})(globalThis);
