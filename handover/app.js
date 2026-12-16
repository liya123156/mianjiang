
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const paths={
download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z',
mission:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zm0 0v14',
flow:'M8 3H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zm8 12h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM13 6h3a2 2 0 0 1 2 2v3M6 13v3a2 2 0 0 0 2 2h3',
base:'M3 7h18v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12q9 4 18 0m-9 1v3',
check:'M9 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-4M9 3h6v4H9zm-1 11 3 3 5-6',
qa:'M21 11a9 8 0 0 1-9 8 11 11 0 0 1-4-.7L3 21l1.4-5A8 8 0 0 1 3 11a9 8 0 1 1 18 0ZM10 9a2 2 0 1 1 3.2 1.6q-1.2.7-1.2 1.5m0 2.4v.1',
target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m-1 1V4l3-2v3h3l-3 2z',
plan:'M5 4h14q1 0 1 1v15H4V5q0-1 1-1zM8 2v4m8-4v4M4 9h16M8 13h4m-4 3h7',
bars:'M3 21h18M6 17v-4m6 4V8m6 9V3',
chart:'M3 14v6h18M3 5v4m3 5 5-6 4 3 5-7m-5 0h5v5',
gift:'M3 8h18v4H3zm2 4v9h14v-9m-7 9V8m0 0C6 8 5 7 5 5a2.5 2.5 0 0 1 5-1zm0 0q7 0 7-3a2.5 2.5 0 0 0-5-1z',
team:'M12 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0zM2 20v-2q0-4 7-4t7 4v2M16 5a3 3 0 0 1 0 6m2 3q4 1 4 4v2',
file:'M14 3H5v18h14V8zm0 0v6h5M8 13h8m-8 4h5',copy:'M9 8h11v13H9zM5 16H4V3h11v1',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6 6 18',
tick:'m4 13 5 5L20 6',note:'M20 13v7H4V4h7m-1 9 10-10 2 2-10 10-3 1z',
case:'M3 20V6h7l2 2h9v12z',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zm-9-5v6l3 2',
store:'M5 10v11h14V10M5 3h14l3 6q0 5-5 2-3 3-5 0-3 3-5 0-5 3-5-2zM10 21v-6h4v6',
screen:'M3 4h18v13H3zm9 13v4m-5 0h10',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 5.5 5 5',
lock:'M5 10h14v11H5zm3 0V7a4 4 0 0 1 8 0v3m-4 5v2',dots:'M5 9l7 7 7-7',flag:'M5 21V4q4-2 8 0t7 0v10q-3 2-7 0t-8 0'
}
function ic(k){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]||paths.file}"/></svg>`}
const logo=`<svg class="brandlogo" aria-hidden="true" viewBox="0 0 46 46"><rect width="46" height="46" rx="14" fill="#8954dc"/><path d="M9 22 23 10l14 12v13H25V23l-6-5v17H9z" fill="white" stroke="none"/><path d="m19 18 8 6v11h-8z" fill="#d4bdff" stroke="none"/></svg>`;
const labels={home:'首页',mission:'项目认知',flow:'运营全景',base:'数据与工具',check:'交接通关'},keys=Object.keys(stages),title=k=>stages[k]?.t||labels[k]||'首页',main=$('#main'),pop=$('#pop');
let route='home',timeSlot=0,waitID,storeOK=true,mem={done:[],notes:[],read:[]},lastFocus=null,prevQA='';
const localKey='handover-2027-read-v1';
try{const old=JSON.parse(localStorage.getItem(localKey));mem.read=Array.isArray(old)?keys.filter(k=>old.includes(k)):[]}catch{storeOK=false}
function stash(){try{localStorage.setItem(localKey,JSON.stringify(studied()));storeOK=true}catch{storeOK=false}}
function toast(s){clearTimeout(waitID);$('#toaster').textContent=s;$('#toaster').classList.add('show');waitID=setTimeout(()=>$('#toaster').classList.remove('show'),2900)}
const link=(k,txt,cl='textlink',icon='')=>`<a class="${cl}" href="#${k}">${icon?ic(icon):''}${txt||title(k)}</a>`;
const button=(doit,txt,cl='textlink',icon='')=>`<button type="button" class="${cl}" ${cl==="mobileNote"?'aria-label="交接记录"':""} data-act="${doit}">${icon?ic(icon):''}${txt}</button>`;
function shell(){
const active=stages[route]?'flow':route;
$('#rail').innerHTML=`<a class="brand" href="#home">${logo}<span>项目交接中心<small>上海 HRBP</small></span></a><nav aria-label="主导航">${Object.keys(labels).map(k=>`<a href="#${k}" ${active===k?'aria-current="page"':''}>${ic(k)}${labels[k]}</a>`).join('')}</nav><div class="railend">${button("notes","交接记录","railbtn","note")}<a class="railbtn" target="_blank" rel="noopener noreferrer" href="${official}">${ic('screen')}面见工作台</a><div class="session">${ic('lock')}登录后共享交接记录</div></div>`;
$('#top').innerHTML=`<div class="crumb">${route==='home'?'上海 HRBP <i>/</i> 2027 项目交接':link('home','首页')+'<i>/</i>'+(stages[route]?link('flow')+'<i>/</i>':'')+'<b>'+title(route)+'</b>'}</div><a href="#home" class="minibrand">${logo} 项目交接中心</a><div class="tools">${button('notes','<span>交接记录</span>','mobileNote','note')}${button("qa","项目问答 <strong>QA</strong>","qaBtn","qa")}</div>`;
}
const slots=[
 [['上午','更新上周数据','下载两份表，核对业务截止日','weekly~s0','sun'],['下午','主持 BP 周复盘','逐店找原因，定下本周目标和策略','weekly~s2','team'],['会后','补充复盘与提报','核对六个模块，向 Amy 老师和 Grace 提报','weekly~s4','file']],
 [['每日','更新并核对数据','确认月份、在售范围和面见明细','base~mail','bars'],['每日','分层公示进展','全司看机会，大区看店组，单店看房源','daily','chart'],['周二至周五','同步 BP 当日动作','和店总、经理跟进未见房源及实际卡点','launch~s2','team']],
 [['月底','制定下月目标','上月最后一周启动，月初 5 日前完成共识','target','target'],['月初','制定策略与节点方案','围绕上月差距，选本月能支撑目标的动作','strategy','plan'],['节点前','准备报告与伴手礼','节日前两周确认各店采购安排','support','gift']],
];
function slotList(){return slots[timeSlot].map(([t,n,s,u,k])=>`<a href="#${u}" class="job"><span class="time">${t}</span><span class="tile">${ic(k)}</span><span class="jobText"><b>${n}</b><small>${s}</small></span><em>查看</em></a>`).join('')}
function progress(compact=false){const n=mem.done.length;return `<div class="progNum" ${compact?"hidden":""}><div><strong>${n}</strong><span> / 9 项</span></div><small>已通过</small></div><div class="ticks" aria-label="已通过 ${n} 项">${track.map((_,i)=>`<span class="${mem.done.includes(i)?'solid':''}"></span>`).join('')}</div>`}
function handPanel(){
 const n=track.findIndex((_,i)=>!mem.done.includes(i));
 const plate=sharedReady?progress():'<p class="guestText">登录后即可查看双方共用的九项验收进度、问题和补充说明。</p>';
 return `<section class="card record" id="homeHandover"><h2>交接进度</h2>${plate}<div class="next"><small>${!sharedReady?'交接验收':n<0?'实操完成':'下一项'}</small><b>${!sharedReady?'讲清价值、独立操作、判断调整':n<0?'回看待解决的问题':track[n]}</b></div>${link("check",sharedReady?"查看通关清单":"登录并查看交接进度","outline","check")}<div class="minirow">${button("notes","交接记录","textlink","note")}${button("add","新增问题或补充","textlink","plus")}</div></section>`
}
function home(){
return `<div class="hero"><div class="heroText"><div class="overline">2027 年项目负责人交接</div><h1>在售业主面见</h1><p>从公司市占目标出发，组织门店持续经营在售业主。通过面见了解出售动因、价格和看房条件，动态选对成交房源。</p>${link('mission','第一次接手','primary','mission')} ${link('flow','查看运营地图','homeMap','flow')}</div></div>
<div class="homegrid"><section class="card schedule"><h2>按时间找工作</h2><div class="segments" aria-label="工作节奏">${['周一复盘','日常推动','月度筹备'].map((s,i)=>`<button data-slot="${i}" aria-pressed="${timeSlot===i}">${s}</button>`).join('')}</div><div id="jobs">${slotList()}</div></section>${handPanel()}</div>
<div class="askstrip">${ic('qa')}<b>常见问题</b>${button('ask:company-strategy-failure','全司都执行了还落后，怎么办？')}${button('ask:manager-intervention','什么时候找店总？')}</div>`}
function heading(t,p,k=''){return `<div class="pagehead">${k?`<div class="overline">${k}</div>`:''}<h1>${t}</h1><p>${p}</p></div>`}
function section(t,inner,cl=''){return `<section class="card article ${cl}"><h2>${t}</h2>${inner}</section>`}
function pairList(a){return `<dl class="pairs">${a.map(([t,s])=>`<div><dt>${t}</dt><dd>${s}</dd></div>`).join('')}</dl>`}
function fold(t,s,attr='',id=''){return `<details class="${attr}" ${id?'id="'+id+'"':''}><summary><span>${t}</span>${ic('dots')}</summary><div class="inner">${s}</div></details>`}
const p=s=>`<p>${s}</p>`;
function mat(id){
 if(id==='six')return fold('核对周／月复盘六个模块',pairList([['目标达成','全司、大区、门店的进展和差距'],['面见伴手礼','采购和使用情况，是否创造了面见机会'],['质量与业务转化','业主反馈、房源加工及有依据的业务变化'],['标杆与重点提醒','能复制的动作、具体问题和改进安排'],['大区周／月复盘','五个大区及各店的执行情况和原因'],['全司周目标与策略','周目标、达成路径、责任人和回看时间']]),'material');
 if(id.startsWith('pic:')){let i=Number(id.slice(4));return fold(ic('file')+picNames[i],`<img loading="lazy" src="${pics[i]}" alt="${picNames[i]}"><a class="textlink" href="${pics[i]}" target="_blank" rel="noopener">查看原图</a>`,'material')}
 return fold(ic('file')+names[id],`<div class="snippet">${button('copy:'+id,'复制文字','copy','copy')}<pre>${esc(snippets[id])}</pre></div>`,'material');
}
function mats(m){return m?`<div class="mats">${[m].flat().map(mat).join('')}</div>`:''}

const readingLinks=(routeName,rows)=>'<nav id="contents" class="insideNav" aria-label="本页目录">'+rows.map(([key,t])=>link(routeName+'~'+key,t,'insideLink')).join('')+'</nav>';
function textBlock(id,t,body,tag){
 return `<section id="${id}" class="card article reading"><div class="readTop">${tag?'<span>'+tag+'</span>':''}<h2>${t}</h2></div>${body}<div class="backtoc">${link("mission~contents","回到本页目录 ↑")}</div></section>`
}
const sub=t=>'<h3 class="readSub">'+t+'</h3>';
const noteRow=(t,s)=>'<div class="marginNote"><strong>'+t+'</strong>'+p(s)+'</div>';
const sourceNote=s=>'<p class="sourceLine">'+s+'</p>';
function mission(){
 const toc=[['origin','集团立项'],['why','六个为什么'],['business','成交与市占'],['value','四方价值与交付'],['thinking','负责人定位'],['roles','分工与介入'],['history','2026 关键调整'],['december','12 月复盘实战'],['areas','2027 战场']];
 return '<div class="miniTitle"><h1>项目认知</h1></div>'+readingLinks('mission',toc)+
 textBlock('origin','集团为什么把在售业主经营定为战略项目？',
 '<p class="introQuote">'+esc(snippets.groupSource.split('\n')[1])+'</p>'+
 sourceNote('2026 年初集团《在售业主面见》立项总目标原文')+
 sub('上海项目负责人要把这件事做到什么程度？')+
 p('接手上海全司的面见项目，要能从市占目标往回看，哪些房源最有机会成交，哪些业主的出售意愿、价格和看房条件还不清楚。再和大区总、店总确定谁去见、带着什么信息见、回来要更新什么判断。')+
 p('每周要把两件事放在一起看。一是各店能否按计划见到重点业主。二是这次见面之后，店经理和伙伴对房源的判断有没有变化，接下来能不能安排带看、调整推荐顺序或继续磋商。还要把一家店做得好的方法带到其他有同样问题的店。')+
 mats(['groupSource','pic:0']),'WHAT')+
 textBlock('why','从买方市场到持续经营业主，集团当时怎么想？',
 pairList([
 ['01　成交为什么要往前看？','买方反复比较价格，还要确认税费、装修、瑕疵、让价空间和交付时间。业主对价格下行有顾虑，刚接触就谈降价，容易让业主更防备。先带着真实的客户反馈和市场变化沟通，双方才有机会把出售条件谈清楚。'],
 ['02　为什么要动态选房？','在售房源多，真正有意愿、价格有商量空间、又能配合看房的房源随时会变。只沿用挂牌当天的信息，会把时间投入到暂时卖不动的房源上，也可能错过刚调价或急于出售的业主。'],
 ['03　为什么从业主入手？','同样是降价，业主可能有明确的置换时间，也可能还想试一试市场。只有问清楚为什么卖、什么时候卖、谁做决定、哪些条件可谈，门店才知道该怎样匹配客户。还要确认拍摄、VR、钥匙、带看和交付能否配合。'],
 ['04　为什么要组织起来？','如果只有一位伙伴知道业主的情况，店经理选房、同事带看或人员交接时就容易漏掉变化。把责任盘、跟进人、面见反馈和下一步分工落实到店组，管理者才能持续跟进。'],
 ['05　为什么看选房准确率和高质量独家？','选房准确率关系到带看和磋商的时间能否用在真正可能成交的房源上。高质量独家关系到房源能否稳定经营、价格与服务约定能否落实，进而影响交易和佣金费率的稳定性。'],
 ['06　为什么做全年规划？','信任需要在不同阶段反复积累。上架时了解动因，僵持时带去买方反馈，调价时确认新条件，节日、周年或业主返沪时提供合适的服务。年初排主题，每月主题包至少设计一次有价值的联系机会。实际安排看不同业主的状态和意愿，不能据此要求每位业主每月必须见一次。']
 ]),'WHY')+
 howTitle('怎样从房源经营看懂负责人的工作')+
 textBlock('business','一次面见，怎样影响选房、成交和市占？',
 sub('先看公司怎样选房')+
 '<p class="businessPath">全盘房源 → 识别全部在售 → 7 必卖房源 → 户型 TOP → 门店 TOP → 全司优享房源</p>'+
 p('这是集团立项材料中的优选路径。门店要随时根据业主的变化重新判断。户型 TOP 和门店 TOP 可能重合，统计覆盖时分开看。')+
 pairList([
 ['报盘与业主关系','刚上架时问清出售动因、时间要求、决策人和房源真实情况。业主愿意把价格边界和配合条件讲清楚，门店才能判断这套报盘现阶段是否值得重点跟进。'],
 ['选房与业主关系','出现调价、新出价、带看反馈或业主返沪，及时再约。面见后把新信息带回碰房会，说明价格预期变了多少、可看时间是否放宽、能否交钥匙或配合展示。店总和经理据此调整重点房源。'],
 ['聚焦成交与客户关系','把能确认的信息用于客户匹配。客户对价格有疑虑，就核对交易条件和可谈空间。看房不方便，就争取明确时段。再看是否发生带看、出价、磋商或成交，回到本店目标市场看成交套数和市占。']
 ])+
 noteRow('5 月黄浦复盘里，4 套成交房中有 3 套见过业主，说明了什么？','这 4 套是当月成交房，其中 3 套在 3—5 月有面见记录。分母是成交房，所以不能把 3/4 当成面见后的成交率。复盘要继续往前查，哪次见面拿到了什么新信息，后来哪一次选房、带看或议价用到了这条信息。')+
 sub('把过程指标和关联业务结果分开看')+
 pairList([
 ['集团过程指标','责任盘在售业主月覆盖率、责任盘在售业主月面见量。集团用它们看持续经营有没有做到。上海周报以房源 ID 去重统计面见套数，另列面见次数。业主人数和房源套数需要区分。'],
 ['上海过程管理','月目标达成率看已见套数占目标的比例，面见率看已见套数占对应在售盘的比例。分别看全盘、门店 TOP、户型 TOP，再看周净增，找出还有哪些重点房源没见。'],
 ['面见带来的变化','原来不知道出售时间，现在知道业主的置换计划。原来约不到带看，现在约定了具体时段。记录变化发生在何时、伙伴据此做了什么，才能判断一次面见的业务价值。'],
 ['关联业务结果','跟进选房准确率、户型 TOP／门店 TOP／全司优享房中的高质量独家房源占比，以及一定周期内的有效接通或微信回复率。比较前先核对周期、范围和定义。集团提出的是改善方向，现有材料未给出面见增加多少就能多成交几套的固定换算关系。']
 ])+link('base~metric','查面见量、净增和覆盖率的口径','textlink','chart')+sourceNote('依据　集团年初立项背景及总目标 · 上海 5 月面见复盘第 21 页 · 上海 12 月周提报'),'01')+
 textBlock('value','谁能从这件事中受益，项目要交付什么？',
 pairList([
 ['买房客户','获得更真实、透明的价格、税费和交付信息，减少反复比价和试探，判断哪些房源值得看、眼下能否下决定。'],
 ['在售业主','挂牌、僵持、调价各阶段都有人主动带来专业反馈。持续沟通中建立信任和安全感，更愿意一起讨论出售节奏、定价和展示安排。'],
 ['公司','沉淀真实出售动因、价格和配合条件，让优选房源更有机会卖得出。不同店之间也能复用识别成交房、推进交易的经验。'],
 ['经纪伙伴','能更早知道业主真实态度、价格边界和可看时间。下一次沟通有依据，减少反复试探和无效带看，降低沟通压力。']
 ])+
 sub('集团年初约定的三层交付')+
 pairList([
 ['目标与机制','界定维护对象和范围，明确不同出售阶段的过程目标、关联结果、触发场景和服务标准。根据门店、楼盘和月度节点评估投入多少、为什么这样投入。'],
 ['执行物料','全年按月规划主题。月度主题包至少提供一次维护契机，备齐小而精、有品质、合适且安全的礼物清单、电子卡片和场景话术。每位业主何时适合联系，要结合实际情况。'],
 ['管理与反馈','年初方案提出统一预算与分摊规则，并要求执行和效果可追踪。后期上海由销售中心按店安排采购。交接时应核对当期费用规则，把历史待结账和新采购分开处理。']
 ])+link('support','查看报告、节日方案与门店执行','textlink','gift'),'02')+


 textBlock('thinking','为什么要有一位专门的项目负责人？',
 p('门店最了解自己的业主，BP 知道店里发生了什么。项目负责人能把全市五个大区、18 家做房源的门店放在一起看。发现一家店有新机会，要判断其他店是否也有。发现几家店都慢，要判断问题出在分工、房源条件，还是全司策略本身。')+
 p('这就要求负责人既能解释数据从哪里来、每个指标怎么算，也能听明白伙伴跟业主谈了什么。要向上讲清市占需要哪些成交房支撑，向下和 BP、店总把目标拆到组、人和房源，再跟进到有结果。')+
 sub('“七管”中，上海面见项目重点管什么？')+
 pairList([
 ['管思维','负责人准备真实的成交房案例和数据，说明面见怎样影响选房、成交和市占。可由 Ruby 在大区总会上推动共识，或由城市总直接与大区总共识。再由大区总、店总、经理逐层讲到伙伴，让每一层都知道为什么要见、见完要带回什么。'],
 ['管目标','上月最后一周启动。和兰斯博士共创经营逻辑，向元雅取得单店市占套数目标，结合历史达成、基础能力和当期房源校准。重大节日当月，如确有更多邀约机会，可适当调高。经城市总和集团负责人 Amy 老师确认，月初 5 日前与店总完成共识，同步 BP。'],
 ['管策略','先看上月标杆店和重点提升店的差异。本月差距集中在双 TOP，就和管理者逐套确认安排。若近期新增挂牌多，就验证未见新出房能贡献多少。把这项选择落实到具体门店、责任人和时间，每周检验有没有用。'],
 ['管过程','周一上午更新数据，下午每位 BP 带着单店场景讲上周执行情况，会上定本周目标和分工。周二至周五在 BP 群同步当天目标和动作。分层公示后，再回到之前提醒过的门店和房源看变化。'],
 ['管标杆','留意量和质量都好、推动成交、改善业主关系或帮助新房源成为 TOP 的案例。BP 用小标杆采访清单和 Skill 提炼动作，每周至少分享一次，有价值的经验及时分享。能说清业务结果和面见关系的大标杆，可与业务运营管理部国文沟通月会分享。'],
 ['基础运营保障','月初对接专业报告，节日前两周确认各店选品和采购。跟进纸质报告到货、通关、库存、Power 录入和业主正反馈。同步核实数据口径、费用和工具是否可用，让门店把时间用在业主经营上。']
 ])+
 sub('如果负责人只管全司套数，会漏掉什么？')+
 p('全盘套数增加，可能只是少数门店在增长，门店 TOP 仍然没人约。纸质报告发得快，伙伴也可能没讲到业主真正关心的问题。负责人要把未见房源、业主原话和各组实际分工放在一起看，找出哪一步没发生，决定由谁补上。')+
 noteRow('对个人成长，接手后要练会哪几件事？','能独立解释一个目标怎么来的，能用具体房源验证一次门店反馈，能请到合适的管理者解决问题，还能判断一项策略该保留、调整还是停止。独立运营一个月后，用实际做过的事复盘这四种能力。')+
 link('strategy','查看月度策略的制定和执行','textlink','plan'),'03')+
 textBlock('roles','谁对结果负责？什么情况下负责人要介入？',
 pairList([
 ['大区总','对大区业务结果负责。结合各店的市占目标和机会，明确优先管理的门店、楼盘和 TOP 房，协调单店难以解决的问题。'],
 ['店总','对单店目标达成和组织执行负责。把目标拆到小组和具体房源，核对哪些业主至今没约、为什么，亲自推动门店 TOP 的邀约、面见和后续加工。'],
 ['店经理与伙伴','12 月分工中，经理亲自推动户型 TOP，辅导伙伴处理业主婉拒、价格分歧和看房不便。伙伴负责全盘日常维护，落实邀约、面见和记录，再跟进客户匹配和带看。'],
 ['门店 BP','和店总共同拆解目标，按天跟进进度。复盘能讲清楚店总和伙伴分别做了什么、哪套房卡在哪里、自己提供了什么支持、还有哪些问题需要协调。'],
 ['项目负责人','对全司运营策略、组织承接和调整负责。用全司数据找到重点，听取 BP 的现场反馈。只有重点店的问题超出 BP 能解决的范围时，直接和店总或大区总沟通，收集判断，共识下一步，再请 BP 跟进。'],
 ['AI 协作','整理底表、建议目标、生成复盘初稿和不同层级的公示材料。数据是否准确、推断是否有现场依据、是否调整策略，最终由负责人核实和决定。']
 ])+
 sub('周一听到“这家店约不出来”，怎样继续问？')+
 pairList([
 ['目标没有传下去','问店总本周目标拆给了哪些组，组里的人是否清楚优先见哪几套。由店总把分工讲到具体伙伴。'],
 ['知道目标，还没有邀约','请 BP 和经理核实第一批房源、责任伙伴和预计时间。有人负责后，再看是否真的发出邀约。'],
 ['已经约过，业主婉拒','听业主当时怎么说。业主不在上海、没有合适的时间、觉得没有客户就没必要见，分别需要确认返沪时间、可约时段或真实客户反馈。尊重业主意愿，把后续安排说清楚。'],
 ['多家店都已执行','如果全司进度仍落后，请所有 BP 说明核心策略在各店怎么执行。确认原策略不足以支撑目标后，负责人根据实际缺口重定重点。']
 ])+link('launch~s3','查看与店总、大区总沟通的做法和话术','textlink','team'),'04')+
 textBlock('history','2026 年，哪些情况让上海改了做法？',
 sub('4—5 月　从目标有没有发下去，追到店总怎么带队做')+
 p('4 月复盘的 18 家店里，超过六成的问题涉及店总拆目标和过程管理。母亲节、520 给了伙伴自然的邀约机会，节后对重点房源的跟进仍有不足。复盘开始追问节前重点维护谁，见完了解了什么，下一步有没有匹配客户和安排带看。')+
 sub('6—8 月　写清未见原因之后，还要有人继续跟')+
 p('6、7 月面见量连续下降，8 月回升。8 月复盘中，196 套未见房源有 195 套填了原因，只有 79 套明确了分工。看得出大部分房源都有说明，还得继续追问由谁跟、下一次准备做什么。')+
 noteRow('8 月 23 日 · 长宁古北店','在售 23 套，面见 0 套。逐套碰房发现，有的伙伴日常只问房子还卖不卖，部分房源还没建立有效联系。复盘要先问联系到了谁、有没有明确提出见面、业主怎样回应。这样才能区分“还没约过”和“约过被拒绝”。')+
 sub('9 月中秋　把 TOP 房的经营责任和节日组织分开讲清楚')+
 p('最接近成交的 TOP 房，往往需要管理者决定投入、亲自邀约，甚至现场解决价格、展示和带看问题。9 月 10 日讨论、9 月 14 日城市总共识材料中，业务管理者自上而下抓 TOP 房，逐套碰房，解决面见和后续交易推进的卡点。')+
 p('HRBP 以重大节日为契机，组织全盘高质量面见。节前核名单、备报告和礼物，推动管理者重视并带头示范，节中跟实际邀约，节后看业主反馈和房源变化。9 月 27 日复盘显示，第二周见了 43 套，第三周 124 套。管理动员、集中邀约、物料和标杆传播同时发生，无法把增长单独归给送礼。')+
 sub('10 月　把 BP 的现场信息带回周一例会')+
 p('10 月 12—18 日目标净增 84 套，实际净增 43 套，达成 51.19%。有些店忙于一手带看，只转发了周报，尚未组织具体邀约。10 月 19 日周会上逐店核实执行情况。先补缺失的动作，再判断策略本身是否有效。')+
 sub('11 月　对已经完成的动作，停止统一催办')+
 p('11 月 23 日，多数店组已经完成选礼或采购。项目负责人把精力转向城市报告和双 TOP 邀约，对仍有困难的店单独支持。融创滨江壹号院店由 Jenny 先辅导一位伙伴试约，再分享真实反馈，针对婉拒补充场景话术。这些管理动作可以带到下一个节日。')+
 link('support~case1','查看 Jenny 案例原图和分享原话','textlink','file')+
 sourceNote('依据　上海 4 月、5 月、8 月复盘 · 9 月 14 日城市总共识稿 · 9 月 27 日复盘 · 10 月 19 日、11 月 23 日周会'),'05')+
 textBlock('december','12 月 14 日周会，为什么定净增 80 套？',
 p('截至 12 月 13 日，上海月累计面见 99 套、126 次，月目标 300 套，达成 33.00%。当月过了 13 天，时间进度 41.94%，落后 8.94 个百分点。')+
 pairList([
 ['先还原上周','12 月 7—13 日实际面见 45 套、56 次，月累计净增 42 套。上周目标按净增 80 套计算，完成 52.50%。同月复见会增加次数，未必增加月度覆盖。'],
 ['再算本周需要多少','月目标还差 201 套，剩余 18 天。按剩余时间估算，201 ÷ 18 × 7 ≈ 78 套。会上结合各店机会共识净增 80 套，周末月累计争取达到 179 套。该数字只适用于这一周。'],
 ['核实新出房机会','张珍组面见的 5 套里有 3 套来自近期新出房。再看截至 13 日的在售底表，11 月新增挂牌仍在售 107 套，12 月新增 81 套。继续筛本月未见、是否属于 TOP，才知道各店具体可推动多少套。'],
 ['分层公示','全司看近两月新挂牌仍未见的 24 套 TOP。花木大区周目标 18 套，其中两店承担 14 套，但这两店新挂牌未见只有 9 套。御翠园店目标净增 7 套，即使 5 套新出房都见到还差 2 套。这 5 套均非 TOP，还要看另 16 套未见 TOP。'],
 ['周内怎么跟','BP 和管理者锁定每套房的责任伙伴、邀约理由和预计时间。次日再看业主回复、已约和实见。周末按房源 ID 核验上次名单中消失的房源，区分已面见、退出在售或标签变化。']
 ])+
 sub('同一周，45 套见面后拿回了什么？')+
 p('价格、底价及交易条件 20 套（44.44%），业主心态及出售动机 12 套（26.67%），客户反馈沟通或关系维护 10 套（22.22%），看房方式及配合条件 8 套（17.78%），核实房源 1 套（2.22%），激活其他需求 0 套。每类以周内 45 套为分母，同一房源可涉及多项。')+
 p('这组数据让负责人能再问一步。拿到价格信息的房源里，哪些需要重新评估推荐顺序？确认看房方式的房源，谁会把合适的客户约过来？这些后续进展才是下次复盘要向 BP 了解的内容。')+
 '<div class="bar">'+link('weekly~s3','周策略怎样定','textlink','chart')+link('daily~case0','原版分层公示','textlink','file')+link('weekly~s5','给 Amy 老师和 Grace 的提报','textlink','note')+'</div>'+
 sourceNote('依据　12 月 7—13 日周提报、12 月 14 日周会及每日公示资料。文中数字均为 2026 年当期记录。'),'06')+
 textBlock('areas','2027 年，怎样按战场安排管理精力？',
 p('上海二手业务将区分霸主战场、决胜战场、领先战场。优先把更多精力投入霸主战场，再结合各店的战场分布与大区总、店总讨论具体投入。')+
 pairList([
 ['先看市占','每家店的重点战场分别在哪里？该战场计划拿多少市占，对应需要成交多少套？先和业务管理者核对目标和市场范围。'],
 ['再看成交房','拿哪些房源来支撑这些成交？其中哪些已明确价格、动因和可看条件，哪些需要通过一次深度面见补足信息？'],
 ['定下差异化动作','哪几套需要店总亲自见，哪几套需要经理解决看房条件，哪几套适合伙伴跟进？BP 需要协调什么？下次碰房时，结合面见获得的新信息重新判断。']
 ])+
 sourceNote('以上是 2027 年待验证的管理思路。各店战场归属、市占、成交房数量、面见目标及投入比例，均需结合当期经营目标确认。'),'07')+
 footLinks('flow','进入月度运营地图');
}


const course={
 target:['目标制定与共识','上月末至本月 5 日前','确认全司、大区、单店目标，明确各店首周先约哪些房源。','不同店的市占目标、在售量和过往面见能力不同，拆到店的目标要有依据。','遇到重大节日，这家店多了哪些能约到业主的机会？','festival'],
 strategy:['月度策略与节点方案','月末规划 · 每周调整','定下本月优先跟进的门店和房源，排好关键节点的动作与分工。','有的店还没分工，有的店已经约过却没见到业主。两家店需要的支持不同。','新出房能支撑本周目标吗？还要从哪些存量 TOP 房中找机会？','wsg-case'],
 support:['报告与伴手礼','月初 · 节日前两周','备好专业报告、伴手礼推荐和邀约话术，逐店确认采购与面见安排。','节日给了伙伴自然联系业主的机会，报告能帮业主判断眼下怎么卖房。','发出伴手礼推荐后，BP 还要跟门店确认哪些安排？','gift-materials'],
 launch:['BP 与管理者协同','周一共识 · 周内跟进','让每家店都能说清本周先约哪几套、谁来约、预计哪天见。','店总知道目标，伙伴仍可能不知道今天该约谁。BP 要把安排跟进到组、到人、到房。','哪一步需要店总或大区总来解决？','manager-intervention'],
 daily:['日常推动与问题解决','每日更新后','分别向全司、大区和单店公示进展，跟进重点门店的变化。','全司要看机会，大区要找到差距最大的店组，伙伴要知道今天先跟哪套房。','上次提醒的几套房，有人邀约了吗？业主怎么回复？','dp-recheck'],
 weekly:['复盘与策略调整','每周一 · 月末回看','确定本周目标、策略和分工，更新复盘，向 Amy 老师和 Grace 提报。','数据能告诉你哪家店进度慢。结合 BP 带来的现场情况，才能判断该补执行还是换策略。','如果各店都按计划做了，进度仍普遍落后，下一步怎么调？','company-strategy-failure']
};
const studied=()=>keys.filter(k=>Array.isArray(mem.read)&&mem.read.includes(k));
function atlas(print=false){
 const got=print?[]:studied(),count=got.length,next=keys.find(k=>!got.includes(k));
 const stops=[[245,260],[600,158],[955,260],[955,545],[600,636],[245,545]];
 const reg=t=>`<g font-family="'Noto Sans CJK SC','Microsoft YaHei','PingFang SC',sans-serif" stroke="none">${t}</g>`;
 const tx=(x,y,sz,txt,col='#302953',w=700,a='middle')=>`<text x="${x}" y="${y}" fill="${col}" font-size="${sz}" font-weight="${w}" text-anchor="${a}">${txt}</text>`;
 const glint=(x,y,n,col)=>`<path transform="translate(${x} ${y}) scale(${n})" d="M0 -12 Q2 -1 10 0 Q1 1 0 12 Q-2 1 -10 0 Q-1 -1 0 -12" fill="${col}"/>`;
 const shadow=(y,r,c,op)=>`<ellipse cy="${y}" rx="${r}" ry="${r*.23}" fill="${c}" opacity="${op}"/>`;
 const dock=`<g>${shadow(13,95,'url(#padShadow)',.74)}<path fill="url(#dockSide)" d="M-75 -2v10a75 19 0 0 0 150 0v-10Z"/><ellipse cy="-2" rx="75" ry="19" fill="url(#dockTop)" stroke="#fff" stroke-width="3"/><ellipse cy="-3" rx="64" ry="14" fill="#ffffff" opacity=".92"/>${shadow(-2,56,'url(#padShadow)',.7)}</g>`;
 const star=(x,y,on)=>`<path transform="translate(${x} ${y}) scale(1.18)" d="M0 -10 3.4 -3.5 10 -2.7 5 2.6 6 9 0 6 -6 9 -5 2.6 -10 -2.7 -3.4 -3.5Z" fill="${on?'url(#aster)':'#ded8f8'}" stroke="${on?'#e29937':'#cfc5f1'}" stroke-width=".8" />`;
 const stopsSvg=stops.map(([x,y],i)=>{
  const k=keys[i],num='0'+(i+1),[label,timing]=course[k],active=k===next&&!print,done=got.includes(k),spot=active?'url(#lilac)':done?'#157f81':'#7b58d5';
  const size=[123,127,123,122,121,122][i],ix=-(i%3)*size-size/2,iy=-(i>2?1:0)*size-size+6;
  return `<a href="#${k}" xlink:href="#${k}" class="checkpoint" aria-label="第 ${i+1} 关　${stages[k].t}　${timing}${done?'，已学习':''}"><g transform="translate(${x},${y})"><g class="isle">
    <rect x="-152" y="-124" width="304" height="235" fill="transparent"/>
    ${active?'<ellipse rx="95" ry="26" fill="none" stroke="#ae88fd" stroke-width="2.5" stroke-dasharray="5 6"/>':''}${dock}
    <g clip-path="url(#picClip${i})"><image xlink:href="assets/six.png" x="${ix}" y="${iy}" width="${size*3}" height="${size*2}"/></g>
    <rect x="-151" y="32" width="302" height="80" rx="25" fill="#b594e4" opacity=".19"/>
    <rect class="stopFace" x="-151" y="27" width="302" height="80" rx="25" fill="${active?'url(#lilac)':'#fff'}" fill-opacity="${active?1:.97}" stroke="${done?'#62cfc9':'#fff'}" stroke-width="2.2"/>
    <circle cx="-117" cy="67" r="21.5" fill="${active?'#fff':spot}"/>${tx(-117,74,19,num,active?'#7246c7':'#fff')}
    ${tx(-81,60,label.length>8?20:21.5,label,active?'#fff':'#362956',700,'start')}${tx(-81,88,17,timing,active?'#fff':'#675e89',500,'start')}
    ${done?'<path d="M117 64l6 6 11-13" stroke="#198782" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>':`<path d="M121 58l8 8-8 8" stroke="${active?'#fff':'#a58ae6'}" stroke-linejoin="round" fill="none" stroke-width="3.3" stroke-linecap="round"/>`}
    </g></g></a>`
 }).join('');
 const pier= (rev)=>`<g opacity=".52" transform="${rev?'translate(1200 0) scale(-1 1)':'translate(0 0)'}">
 <path d="M0 721V565h28v75h18V510h32v118h30V560h23v80h23V576h38v76h27v-45h40v64h35v-23h24v73Z" fill="url(#haze)"/>
 <path d="M0 760V618h40v61h27v-87l46-17v102h29v-36h23v19h48v-35h34v32h32v32h69v71Z" fill="url(#foggy)"/>
 <path d="M46 518h30v120H46zM78 600h26v90H78zm73-9h30v77h-30z" fill="url(#fen)" opacity=".67"/>
 <path d="M-10 683 Q100 660 218 692T508 709V780H0Z" fill="#e7daff" opacity=".85"/>
 <path d="M-10 695 Q100 672 218 704T508 721" fill="none" stroke="#fefcff" stroke-width="4"/>
 </g>`;
 const road="M245 260 C360 260 424 158 600 158 S840 260 955 260 C1148 260 1148 545 955 545 C810 545 808 636 600 636 S390 545 245 545 C52 545 52 260 245 260 Z";
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 770" width="1200" height="770" class="atlas" role="group" aria-label="在售业主面见月度运营地图，六关均可直接进入" fill="none" stroke="none">
 <defs>
 <linearGradient id="horizon" x1=".1" x2=".86" y2="1"><stop stop-color="#efe6ff"/><stop offset=".43" stop-color="#f6f4ff"/><stop offset=".88" stop-color="#e1e7ff"/><stop offset="1" stop-color="#dcd1ff"/></linearGradient>
 <linearGradient id="lilac" x1=".05" x2=".94" y2=".71"><stop stop-color="#9867f6"/><stop offset="1" stop-color="#6641d2"/></linearGradient>
 <linearGradient id="aster" x2=".4" y2="1"><stop stop-color="#ffe69d"/><stop offset=".9" stop-color="#ffb336"/></linearGradient>
 <linearGradient id="ribbon" x2=".88" y2="1"><stop stop-color="#ad8ff9"/><stop offset=".55" stop-color="#8983ed"/><stop offset="1" stop-color="#72c2f6"/></linearGradient>
 <linearGradient id="dockSide"><stop stop-color="#a492ed"/><stop offset=".18" stop-color="#c2bcff"/><stop offset=".42" stop-color="#a18af8"/><stop offset=".82" stop-color="#7c65cf"/><stop offset="1" stop-color="#bdc2ff"/></linearGradient>
 <linearGradient id="dockTop" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#d2c8ff"/></linearGradient>
 <linearGradient id="foggy" x2="0" y2="1"><stop stop-color="#b4aeef"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="haze" x2=".2" y2="1"><stop stop-color="#d4c7fc"/><stop offset="1" stop-color="#b3c9fd" stop-opacity=".3"/></linearGradient>
 <radialGradient id="padShadow"><stop stop-color="#4531a9"/><stop offset="1" stop-color="#7256cc" stop-opacity="0"/></radialGradient>
 <radialGradient id="orb"><stop stop-color="#fff"/><stop offset="1" stop-color="#eeeaff" stop-opacity="0"/></radialGradient>
 <pattern id="fen" width="10" height="14" patternUnits="userSpaceOnUse"><rect width="4" height="8" rx="1" fill="white"/></pattern>
 <pattern id="floor" width="65" height="32" patternUnits="userSpaceOnUse"><path d="M0 16 32.5 0 65 16 32.5 32Z" fill="none" stroke="#aba3dc" stroke-width=".8" opacity=".21"/></pattern>
 ${stops.map((_,i)=>`<clipPath id="picClip${i}"><rect x="-65" y="-120" width="130" height="126"/></clipPath>`).join('')}
 </defs>
 <rect width="1200" height="770" fill="url(#horizon)"/>
 <ellipse cx="625" cy="370" rx="545" ry="560" fill="url(#orb)"/>
 <path d="M0 515 530 246 1200 490V770H0Z" fill="url(#floor)" opacity=".64"/>
 <path d="M0 393 C87 376 77 254 168 265 Q190 184 286 155 Q70 249 0 261Z" fill="#ffffff" opacity=".28"/>
 <path d="M1088 124 C1084 93 1133 90 1139 107 C1147 65 1197 71 1204 109V132H1060 Q1060 119 1088 124Z" fill="white" opacity=".66"/>
 <path d="M0 194 Q20 150 54 164 C63 131 113 126 126 172 Q158 169 160 194Z" fill="#fff" opacity=".7"/>
 ${pier(false)}${pier(true)}
 <g fill="none" stroke-linecap="round">
 <path d="${road}" stroke="#a29ad5" stroke-width="31" opacity=".18" transform="translate(0,6)"/>
 <path d="${road}" stroke="#fff" stroke-width="30"/>
 <path d="${road}" stroke="url(#ribbon)" stroke-width="21"/>
 <path d="${road}" stroke="#fff" stroke-width="3.4" stroke-dasharray="9 15" opacity=".85"/>
 </g>
 ${[[404,205,-20],[796,205,20],[1100,406,90],[775,600,155],[425,600,205],[100,406,-90]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="17" fill="#fff" stroke="#e1d7fc" stroke-width="2"/><path d="M-5 -6L2 0 -5 6 M2 -6L9 0 2 6" stroke="#8b6fe1" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`).join('')}
 ${[[381,136,1.1,'#ffb64b'],[413,334,1,'#a691fa'],[482,408,1.7,'#ffd27b'],[749,346,1.1,'#ffc562'],[819,476,.85,'#9773ed'],[504,520,.75,'#9e7aff'],[703,482,1,'#9a91ef'],[424,501,.6,'#ce9dff'],[1031,162,.9,'#ffc762'],[1119,214,1.1,'#fff'],[200,434,.7,'#a780ef'],[1141,562,.9,'#fff'],[353,696,1.1,'#fff'],[854,695,1.4,'#fff']].map(v=>glint(...v)).join('')}
 ${reg(tx(44,58,36,'月度运营地图','#392869',700,'start')+tx(46,94,19,print?'上海 · 在售业主面见项目':'点选任意一关，查看步骤和案例','#6a5796',500,'start')+(print?tx(1154,57,21,'2027   /   上海 HRBP','#7255be',700,'end'):`<rect x="856" y="23" width="309" height="55" fill="white" fill-opacity=".85" rx="27.5"/>${tx(925,58,19,'已学 '+count+' / 6','#614597')}${keys.map((_,i)=>star(1001+i*26,50,i<count)).join('')}`))}
 ${reg(stopsSvg)}
 <g transform="translate(600 442) scale(1.34)">${dock}</g>
 <g class="guideJump" role="button" tabindex="0" aria-label="问兰斯博士" data-act="qa">
 <image xlink:href="assets/guide.png" x="503" y="270" width="194" height="194"/>
 <rect fill="#5336b2" opacity=".22" x="489" y="475" width="222" height="49" rx="24.5"/>
 <rect x="489" y="471" width="222" height="49" rx="24.5" fill="url(#lilac)" stroke="#fff" stroke-width="2.2"/>
 ${reg(tx(600,503,21,print?'兰斯博士带你通关':'问兰斯博士  ›','#ffffff'))}
 </g>
 ${reg(tx(130,414,17,'回到下月目标','#7256ba',700,'start'))}
 </svg>`
}


function guideIntro(){
 return `<header class="routeIntro" id="overview">
 <h1>为什么从目标出发，复盘后又回到目标？</h1>
 <p>公司要提高市占，门店先要判断哪些房源最有机会成交。项目负责人据此确定面见目标，选出重点房源，备好专业资料和节日方案，再和 BP、业务管理者把邀约落实到人。见完业主，带回的价格、出售动因和看房条件，可能会改变下一轮选房和跟进的重点。</p>
 <p class="guideKey">第一次接手，可从 01 读到 06。日常工作可以并行，周一复盘可直接进入第 6 关。</p>
 ${readingLinks('flow',[['path','六步如何衔接'],['cycles','月度与周度节奏'],['management','“七管”与六步'],['script','交接讲解稿']])}
 </header>`;
}
function guideText(){
 const path=keys.map((k,i)=>{
  const row=routeGuide[k];
  return `<li class="routeStage"><div class="stageIndex" aria-hidden="true">0${i+1}</div><div class="stageText">
   <h3>${row.question}</h3>${p(row.handoff)}
   ${fold(course[k][0]+' · 具体做法和交付',pairList([['负责人怎么做',row.how],['这一步的产出',row.result],['如果缺少这一步',row.risk]])+link(k,'查看完整操作步骤','textlink','file'),'routeMore','step'+(i+1))}
  </div></li>`
 }).join('');
 const alignment=managementGuide.map(([t,phases,s])=>[t==='基础运营保障'?t:'管'+t,'<strong class="phaseRef">'+phases+'</strong>'+s]);
 return `<section class="card article reading flowGuide" id="path">
 <h2>六步之间怎样衔接？</h2>
 ${logic('通过持续经营在售业主，获取真实出售动因、价格和配合条件，支撑房源加工与优选，提高选房准确率和成交效率。','了解每一步的产出，才能在进度落后时判断该补资源、请管理者解决执行困难，还是重新评估策略。')}
 ${howTitle('六步分别要解决什么问题？')}
 <ol class="routeStages">${path}</ol>
 ${link('flow~map','回到运营地图','textlink','flow')}</section>
 <section class="card article reading flowGuide" id="cycles">
 <h2>月度定方向，周度怎样校准？</h2>
 ${p('每个月规划一次经营重点，每周根据结果和现场情况再作判断。比如下月目标还在确认时，可以先对接报告、准备节日选品，等目标明确后再把服务安排落实到相应门店和业主。')}
 ${sub('一个月怎样运转')+pairList(rhythmMonth)}
 ${sub('一周怎样运转')+pairList(rhythmWeek)}
 ${noteRow('2026 年 12 月 14 日 · 为什么当周就补看新出房？','采访张珍组时发现，5 套面见中有 3 套是近期新出房。负责人把这个发现放到全司未见名单里验证。御翠园店周目标净增 7 套，即使 5 套新出房都见到，还差 2 套。BP 还要和经理从 16 套未见 TOP 中找机会。这个例子里，周一复盘直接改变了当周的公示重点和单店分工。')}
 <div class="guideLinks">${link('mission~december','查看 12 月业务案例','textlink','file')}${link('weekly','查看周一复盘步骤','textlink','chart')}${link('flow~map','回到运营地图','textlink','flow')}</div>
 </section>
 <section class="card article reading flowGuide" id="management">
 <h2>“七管”和六个运营节点怎样对应？</h2>
 ${p('“七管”帮助负责人判断要管什么，六个节点说明工作怎样推进。同一项管理会在多个节点出现。这里列出上海面见项目实际重点关注的管理事项和基础保障，编号对应地图上的节点。')}
 ${pairList(alignment)}
 <div class="guideLinks">${link('mission~thinking','查看项目负责人定位','textlink','mission')}${link('mission~roles','查看组织分工与介入条件','textlink','team')}${link('flow~map','回到运营地图','textlink','flow')}</div></section>`;
}
function guideScript(){
 return fold('交接讲解稿 · 项目负责人如何运营好在售业主面见项目？',
 '<div class="snippet">'+button('copy:routeIntro','复制讲解稿','copy','copy')+'<pre>'+esc(snippets.routeIntro)+'</pre></div>','card guideScript','script')
}
function flow(){
 const read=studied(),n=read.length,next=keys.find(k=>!read.includes(k));
 return `${guideIntro()}<div class="questBoard" id="map" role="region" aria-label="月度运营地图">${atlas()}
 <div class="smallMap"><div class="guideBanner"><div><h2>月度运营地图</h2><b>已学 ${n} / 6</b><button data-act="qa">问兰斯博士　›</button></div><img alt="兰斯博士" src="assets/guide.png"></div>
 <div class="lineMap">${keys.map((k,i)=>`<a href="#${k}" class="${read.includes(k)?'learned':k===next?'startHere':''}"><b>0${i+1}</b><i class="prize p${i}" aria-hidden="true"></i><span>${course[k][0]}<small>${course[k][1]}</small></span><strong>${read.includes(k)?'✓':'›'}</strong></a>`).join('')}</div></div></div>
 <div class="trailFoot"><small>${storeOK?'学习进度仅保存在本机，与交接通关分开记录。':'本次学习标记仅在当前页面有效。'}</small>${next?link(next,n?'继续学习第 '+(keys.indexOf(next)+1)+' 关':'从第一关开始','outline','flag'):link('check','查看交接通关','primary','check')}</div>
 ${guideText()}${guideScript()}`
}
function logic(w,y){return `<div class="logic"><div><h2><span>WHAT</span>做什么</h2><p>${w}</p></div><div><h2><span>WHY</span>为什么做</h2><p>${y}</p></div></div>`}
function howTitle(t='具体怎么做'){return `<h2 class="how"><span>HOW</span>${t}</h2>`}
function stepTitle(i,t){return `<span class="stepLabel">STEP ${String(i+1).padStart(2,'0')}</span>${t}`}
function step(i,t,inner,id='s'+i){return fold(stepTitle(i,t),inner,'task',id)}
function actionLines(s){
 const a=Array.isArray(s)?s:s.split(/(?<=。)(?=.)/g).filter(Boolean);
 return a.length<2?p(a[0]):`<ul class="actions">${a.map(v=>'<'+'li>'+v+'</li>').join('')}</ul>`
}
function lessonCheck(k){
 const done=studied().includes(k);
 return `<button type="button" id="learned" aria-pressed="${done}" data-act="study" class="${done?'outline':'primary'}">${ic(done?'tick':'flag')}${done?'本关已学 · 取消标记':'标记本关已学'}</button>`;
}
function learn(){
 if(!keys.includes(route))return;
 const before=studied(),add=!before.includes(route);
 mem.read=add?[...before,route]:before.filter(x=>x!==route);stash();
 $('#learned').outerHTML=lessonCheck(route);$('#learned').focus({preventScroll:true});
 toast((add?'已标记学习完成':'已取消学习标记')+' · '+mem.read.length+'/6'+(storeOK?'　仅本机':'　仅本次有效'));
}
function lessonHeader(k){
 const pos=keys.indexOf(k),n=stages[k];
 return `<div class="lessonTop">${link('flow','返回运营地图','textlink','flow')}<a class="textlink" href="${official}" target="_blank" rel="noopener">${ic('screen')}面见工作台</a></div>
 <div class="lessonTitle"><i class="prize p${pos}" aria-hidden="true"></i><div><div class="overline">第 0${pos+1} 关　·　${n.time}</div><h1>${n.t}</h1></div></div>`;
}
function promptCard(k){
 const [,,,,tip,q]=course[k];
 return `<div class="clue"><img src="assets/guide.png" alt="兰斯博士"><div><b>兰斯博士提醒</b><p>${tip}</p></div>${button('ask:'+q,'查看思路　›','textlink')}</div>`
}
function sideHead(k,what,why){
 return `<div class="miniTitle"><h1>${title(k)}</h1></div>${logic(what,why)}${howTitle()}`
}
function footLinks(k,s){return `<div class="footLinks">${button('add','记录问题或补充','outline','note')}${link(k,s,'primary')}</div>`}

const workingLogic={
 target:['把各店的市占套数目标、在售盘量和过去能做到的水平放在一起，形成全司、五大区、单店的全盘和双 TOP 目标表。完成提报和逐店共识，把首周先约谁、谁负责一起定下来。','店总需要知道为什么这家店定这个数、重点房源在哪里。市占套数相同的两家店，现有房源、可约的业主和团队执行能力可能相差很大。重大节日带来的新增机会也要逐店看。'],
 strategy:['从上月复盘中选出本月要保留、要改善的动作，再对照目标找新增机会。交付月度策略、重点门店安排、关键节点物料和每周回看的内容。','进度慢可能出在完全没有邀约，也可能是已经邀约，但没能提供业主需要的信息。前一种需要店总先定分工，后一种要回到真实的客户反馈和业主顾虑。把原因问清楚，才知道本月最该投入哪件事。'],
 support:['月初确认可用的专业报告。结合当月节日，准备可直接转发的选品海报、销售中心话术和 BP 承接安排，跟到各店有准备、有邀约、有面见反馈。','业主关心市场和自己房子的变化。节日提供自然的联系契机，报告让伙伴能带着专业判断去交流。门店从选品和材料整理中节省下来的时间，可以用在确认业主需求和组织邀约上。'],
 launch:['把全司月目标和策略拆成本周每家店能执行的安排。由 BP 和店总说清先约哪几套、谁来约、何时见、遇到什么问题需要哪位管理者支持。','店总收到消息后，可能还没把目标拆到组。即使组内有分工，伙伴也可能遇到具体的邀约困难。负责人要听到 BP 和销售中心各做了什么，才能判断哪一步需要介入。'],
 daily:['用同一批数据和 AI 准备全司、大区、单店公示。把今天最值得关注的变化、需要跟进的房源和动作写清楚，发出后请 BP 带回实际进展。','面见数据混在多张活动量看板里，管理者容易错过重要变化。全司要看共性机会，大区要看哪家店、哪个组影响最大，单店要知道今天由谁先联系哪位业主。次日回看才能判断提醒有没有帮助。'],
 weekly:['周一以截至上周日的数据为起点，结合每位 BP 的单店场景，共识本周目标、核心策略和分工。会后完善工作台六项复盘，按固定结构向 Amy 老师和 Grace 提报。','数据能指出差距，单靠排名看不出策略有没有执行。把上周约定和单店实际情况对在一起，才能判断该补分工、解决某套房的困难，还是调整全司策略。']
};
const stepNames={
 target:['三项依据','AI 测算','提报与共识','正式目标'],
 strategy:['找差距','定策略','排关键节点','周检核'],
 support:['报告计划','纸质报告','选品','门店安排'],
 launch:['月初共识','周一会议','日推动','重点店介入'],
 daily:['核对变化','分层公示','发群前核对','回看与标杆'],
 weekly:['更新数据','会前准备','会上诊断','定周策略','补充复盘','周一提报']
};
const evidenceTables={
 target:{3:[[0,'目标定稿时，核对哪四份资料？']]},
 strategy:{0:[[1,'怎样识别不同类型的标杆？访谈要追问什么？']],1:[[2,'看到不同的业务信号，怎样选动作、看结果？'],[0,'2026 年月度方案的常态管理分工和频次']],3:[[3,'月度方案交付什么、谁来核对？']]},
 support:{0:[[0,'电子报告和纸质报告分别由谁承接？']]},
 launch:{0:[[0,'从月初到周内，各层级要做什么？']],1:[[1,'会后要写清的目标、动作和分工']],2:[[3,'几种常见场景下，BP 当天要推动什么？']],3:[[2,'针对三类卡点，和管理者谈什么、回看什么？']]},
 weekly:{0:[[0,'12 月 14 日邮箱中的两份原始文件名']],1:[[1,'全司、大区和单店分别要记录什么？']],2:[[2,'标杆店和进度落后的店，会上分别怎么追问？']],3:[[3,'业务增长策略 · 面见机会从哪里来？'],[4,'顾客服务策略 · 用什么价值创造面见？'],[5,'组织激励策略 · 怎样让更多伙伴愿意做、知道怎么做？'],[6,'过程管理机制 · 如何保障目标达成？'],[7,'会议结束前逐项确认分工']],4:[[8,'六个模块各补什么数据和现场信息？']]}
};
function sourceTable(rows,caption){
 const [heads,...rest]=rows;
 return `<div class="tableFrame"><table class="workTable" aria-label="${esc(caption)}"><thead><tr>${heads.map(col=>'<th scope="col">'+esc(col)+'</th>').join('')}</tr></thead><tbody>${rest.map(r=>'<tr>'+r.map((col,j)=>j?'<td data-field="'+esc(heads[j])+'">'+esc(col)+'</td>':'<th scope="row">'+esc(col)+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function tableNotes(k,i){
 return (evidenceTables[k]?.[i]||[]).map(([n,s])=>fold(s,sourceTable(workDetail[k].tables[n],s),'sourceGrid')).join('')
}
function sourceList(rows){return '<ul class="actions">'+rows.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'}
function beforeWork(k){
 const d=workDetail[k];
 return '<div class="card readyList">'+fold('用到哪些资料？谁负责哪一段？',sourceList(d.inputs)+sub('谁负责哪一段')+p(esc(d.owners)),'','inputs')+fold('完成后要交付什么？',sourceList(d.outputs),'','outputs')+'</div>'
}
function dataDetail(indices){
 return indices.map(n=>fold(['确认统计日和当期文件','导入前检查字段、标签与异常','选择两份文件并核对工作台结果','核对套数、次数和周净增','生成各层级的公示物料','分层群发与送达检核','跟进 BP 承接和周一复盘'][n],sourceList(workDetail.data[n]),'sourceGrid','data'+n)).join('')
}
function detailedSteps(k){
 const d=workDetail[k],n=stages[k];
 const jump={
 'strategy1':link('weekly~case0','查看净增 80 套的测算案例','textlink','file'),
 'strategy3':link('base~skill','面见小标杆萃取 Skill 与采访清单','textlink','download'),
 'daily3':link('base~skill','面见小标杆萃取 Skill 与采访清单','textlink','download'),
 'support3':link('support~archive','查看圣诞伴手礼和 Jenny 店总案例','textlink','case'),
 'launch2':link('launch~case0','查看 5 段 BP 部门群原话','textlink','case'),
 'weekly3':link('mission~december','从 12 月周目标看到单店分工','textlink','file'),
 'daily2':publicationHow(),
 'daily1':link('daily~case0','按全司、大区、单店查看 12 月群文案','textlink','file')
 };
 return n.steps.map(([t,s,m],i)=>{

 let detail=pairList(d.steps[i].map(([a,b])=>[esc(a),esc(b)]));
 const lead=Array.isArray(s)?s.join(''):s;
 if(k==='weekly'&&i===4&&Array.isArray(m))m=m.filter(a=>a!=='six');
 return `<section id="s${i}" class="card article opStep"><h2>${stepTitle(i,t)}</h2>${p(esc(lead))}${detail}${tableNotes(k,i)}${mats(m)}<div class="opJump">${jump[k+i]||""}${link(k+"~contents","回到步骤目录 ↑","textlink jumpBack")}</div></section>`
 }).join('')
}
function operatingSteps(k){
 return logic(...workingLogic[k])+readingLinks(k,[...stepNames[k].map((s,i)=>['s'+i,(i+1)+'　'+s]),['archive','案例与原话']])+beforeWork(k)+howTitle(k==='strategy'?'怎样用七项动作定好月度策略':'具体怎么做')+detailedSteps(k)
}


function workflow(k){
 const n=stages[k],pos=keys.indexOf(k);
 return lessonHeader(k)+operatingSteps(k)+promptCard(k)+
 (k==='weekly'?`<div class="card stepsBox cut">${fold('怎么判断要不要调整策略？',pairList([['单店没执行','问清目标是否到组、邀约有没有分工。BP 和店总先解决执行问题。'],['单店执行了仍慢','回到具体房源，追问业主回复、真实卡点和下一次面见契机。'],['全司普遍落后','请全部 BP 逐店还原执行。确认各店都做了仍无效，由项目负责人根据差距重新制定策略。']]),'','decision')}${fold('月末怎么接到下月？',p('回到月目标和核心策略，核对全盘、双 TOP、面见质量和单店差距。哪些做法在多家店有效？哪些只适用于特定节点？哪些没有带来变化？把结论带回目标制定和月度策略。')+link('strategy','查看月度策略'))}</div>`:'')+
 `<div class="card stepsBox cut">${fold(ic('case')+'2026 年案例与参考资料（'+n.cases.length+'）',n.cases.map(([t,s,m],i)=>fold(t,p(s)+(k==='support'&&i===1?sourceTable(workDetail.support.tables[1],'门店如何跟进礼物维护'):'')+mats(m),'','case'+i)).join(''),'caseFolder','archive')}</div>`+
 `<div class="lessonFoot">${button('add','记下问题','textlink','note')}${lessonCheck(k)}${link(keys[(pos+1)%6],pos===5?'回到下月目标　›':'下一关 · '+course[keys[pos+1]][0]+'　›','outline')}</div>`;
}

const entry=id=>qa.find(i=>i.id===id);

function publicationHow(){
 return '<a class="textlink" href="./#daily-publication-guide">日公示通晒 · 三步操作与群发 Skill ↗</a>'
}
function skillZip(){
 return `<a class="primary" href="files/owner-meeting-benchmark-skill-v1.1.zip" download="面见小标杆萃取Skill_V1.1_脱敏版.zip">${ic('download')}下载 Skill 包（ZIP）</a>`
}
function skillDownloads(){
 return `<div class="skillBundle">
    <div class="skillLead"><div><b>面见小标杆萃取 Skill · V1.1</b><small>共 6 份文件，校验案例已脱敏</small></div>${skillZip()}</div>
    <div class="skillExtras"><a class="textlink" href="files/bp-interview-questions-v1.1.txt" download="BP面见小标杆采访问题清单_V1.1.txt">${ic('download')}BP 采访清单（15 问）</a><a class="textlink" href="files/bp-skill-guide-v1.1.txt" download="面见小标杆萃取Skill_使用说明_V1.1.txt">${ic('download')}使用说明与示范指令</a></div>
 </div>`
}
function base(){return sideHead('base','在这里查取数步骤、指标和模板，到面见工作台导入数据、更新复盘。','下载日期可能晚于业务截止日。范围或时间选错，会影响门店进展和周净增。')+
`<div class="bar">${link('weekly','周一复盘步骤','textlink','chart')}${publicationHow()}${link('base~skill','小标杆萃取 Skill 与采访清单','outline','download')}<a href="${official}" target="_blank" rel="noopener" class="primary">${ic('screen')}打开面见工作台</a></div>`+
'<div class="card stepsBox">'+step(0,'下载、导入并核对数据',fold('邮箱下载哪两份表？在哪里上传？',sourceTable(workDetail.weekly.tables[0],'邮箱原始文件名')+p('在面见工作台进入「数据管理」，找到「导入全司基础数据」。确认月份、业务截止日，选择两份文件并点「读取并核对文件」。导出日期和业务截止日可能不同。')+p('例如 2026 年 12 月 14 日周一下载的文件，对应的业务截止日为 12 月 13 日。查看本期复盘确认更新成功。')+mats(['pic:10','pic:11']),'','mail')+dataDetail([0,1,2,3])+
fold('面见套数、次数、净增和达成率怎么算？',pairList([['套数与次数','同范围按房源 ID 去重算套数。复见增加次数，月内同套不重复增加覆盖。'],['周净增','同月当前累计套数减上周末累计套数。跨月分段，核对补录和退出统计的房源。'],['面见率','本月已见去重套数 ÷ 对应在售套数。门店 TOP 与户型 TOP 可能重合，不直接相加。'],['目标达成率','本月已见套数 ÷ 月目标套数。与当月已过天数占比对照。周达成按当期确认的周目标口径核对。']])+sourceTable(workDetail.metric,'统计依据与易混淆的地方'),'','metric')+
fold('结果不一致或数据没有更新时怎么办？',p('先查底表所属月份、业务截止日和统计范围，再核对房源编号、面见时间、重复事件及 TOP 标签。周净增异常时，对比前后两期的房源名单。未核实的业务数据不要发到群里。')+p('首次接手需实际验证邮箱取数、工作台导入权限和保存后的结果。正式权限与本期费用标准需在业务端确认。')))+
step(1,'按任务选择模板与物料',fold('日公示通晒 · WorkBuddy 微信群发 Skill',p('首次在 Windows 电脑安装 Skill，每天从面见工作台下载更新后的全部公示资料包。核对文案、配图和群名，自检通过后在 WorkBuddy 设定发送时间。发送期间约 15 分钟，请勿操作电脑。')+'<div class="bar"><a class="primary" href="files/wechat-bundle-broadcast.zip" download="wechat-bundle-broadcast.zip">下载微信群发 Skill（ZIP）</a>'+publicationHow()+'</div>','','broadcast')+dataDetail([4,5,6])+[
 ['目标与月度策略',['goal-ai-prompt','goal-wechat-text','strategyAiPrompt','pic:6']],
 ['专业报告与节日伴手礼',['pic:8','giftFullGroup','giftBPGroup','pic:9']],
 ['BP 会议和部门群话术',['bpPrepTemplate','bpDailyTemplate','bpManagerTemplate']],
 ['分层公示与回看',['dp-template-text','dp-editor-text','dp-log-text']],
 ['周一复盘与提报',['weeklyPrepText','weeklyPromptText','weeklyReportText']]
 ].map(([name,ids])=>fold(name,mats(ids))).join('')+
 fold('面见小标杆萃取 Skill 与采访清单',skillDownloads()+
 pairList([['采访前','BP 先从数据中选出标杆门店、小组或个人。可以单独下载采访清单，先问实际结果，再根据场景选问。'],
 ['采访后','在支持 Skill 的 AI 工具中按平台要求导入 ZIP 或解压后的完整文件夹。提供标杆对象、数据口径、截止日和采访原文，先请 AI 提炼 1—3 个关键动作。'],
 ['发布前','逐项核对数据、原话和先后顺序。确认后再出案例、微信群文案和海报。每周至少分享一次，发现有价值的做法及时分享。']])+
 fold('采访时重点问什么？',pairList([['开始前','本次结果有什么变化？以前怎么做？这次哪个动作不同？'],['面见中','谁邀约的，怎么说的？业主关心什么？听到哪些新信息？'],['结束后','价格、看房条件或配合度发生了什么变化？发生在面见前还是后？其他店可以先试哪一步？']])+mats('interviewQuestions'))+
 p('如果暂时无法导入，先复制下方指令，连同已核实的数据和采访原文一起使用。')+mats('skillPrompt'),'','skill'))+
step(2,'确认资料来源与对接人',pairList([['元雅','每月市占业绩目标制定明细，上海常规电子周报、月报。'],['海燕、承浩','豪宅研究院报告计划和纸质报告配发。'],['国文','协同报告通关及全司月会标杆分享。'],['Amy 老师、Grace','每周固定复盘及本周目标规划的提报对象。']])+p('以上为 2026 年分工。接手后以当期实际对接安排为准。'))+'</div>'+footLinks('check','查看交接通关')}
snippets.interviewQuestions="BP面见小标杆采访问题清单（轻量版）\n\n目的： 从真实面见标杆中找到1—3个值得全司学会、用起来的关键动作，当天形成传播物料，推动面见结果改善。\n\n原则： 看全景、抓重点；不需逐题问完。BP已看数据识别标杆，不再要求Skill替BP选标杆。\n\n先问清楚结果（必问）\n1. 这次面见数据最突出的结果是什么？具体多少，和之前相比有什么变化？\n2. 你觉得这次最关键的是哪1—3个做法？为什么是它们？\n\nA. 组织运营（门店/组标杆重点选问）\n3. 店总、经理、顾问分别做了什么？谁亲自邀约/面见重点业主？\n4. 目标、房源选择、日常推进上，和以前最大的不同是什么？\n5. 具体哪个动作解决了原来约不出、见不到或沟通不深的问题？能举例吗？\n\nB. 面见前（契机、准备、邀约）\n6. 优先见哪类房、哪类业主？为什么选这些？最近有没有新挂牌、主动降价、返沪、成交变化、特殊节点？这些信号怎么发现的？\n7. 面见前准备了什么（报告、客户反馈、带看信息、伴手礼）？哪些是真正用上的？\n8. 是谁邀约、通过什么方式、真实邀约原话是什么？业主如何回应？以前约不出，这次为什么约成？\n\nC. 面见中（价值沟通）\n9. 当面重点讲了什么？业主最关注、最认可或最反对的是什么？\n10. 有没有一次关键对话、具体数据/报告、现场动作让沟通推进？尽量保留原话、具体材料。\n\nD. 面见后（结果、跟进）\n11. 面见后具体发生了什么：价格变化、委托、看房方式、素材授权、出售意愿、后续约见？结果发生在面见前还是面见后？谁主动提出？\n12. 下一步怎么继续跟进？哪一项已经实际达成，哪一项只是计划？\n\n收口追问（务必追到具体）\n13. 以前怎么做，现在怎么做？ 哪个动作是真正新增或改变的？\n14. 能拿一个真实案例从头讲一遍吗？ 谁、什么房、何时、怎么约、怎么聊、结果怎样？\n15. 其他店明天照着做，第一步是什么？ 能不能提供真实微信话术、报告截图或操作素材？\n\n采访记录最小交付： 标杆对象＋已确认数据/日期＋采访原文；如有微信原话/报告截图可附带。采访中没有真实话术，就不要在标杆海报里冒充原话。";names.interviewQuestions='查看并复制完整采访清单（15 问）';
snippets.skillPrompt='请根据我提供的面见看板和采访原文，先提炼 1—3 个其他门店可以学习的动作。分别列出实际结果、依据、发生顺序和待核实的地方。区分业主在面见前后的变化，不补写没有采访到的原话。等我确认后，再输出门店案例、微信群分享文字和海报内容。';names.skillPrompt='复制小标杆萃取指令';

// The records pane is mounted once. Moving between lessons preserves its live controls and any unsaved draft.
function check(){
 const rows=[['讲清项目价值与分工',0,2],['独立完成各项操作',2,8],['独立运营并解决问题',8,9]];
 return `<div id="topNav" class="miniTitle"><h1>交接通关与记录</h1></div>
 <p class="lede">两位负责人登录后可以查看同一份进度、问题和补充说明。学习标记只在本机显示，九项实操验收按实际完成情况勾选。</p>
 <div class="syncFallback" role="status" id="syncBoot">正在连接交接记录…</div>
 <section id="acceptance"><div class="card meter">
 <div><h2>九项实操验收</h2><p id="progress" role="status">登录后查看进度</p><div id="meter"></div></div>
 <div class="checkActions">${button('add','记录问题或补充','primary','note')}<button type="button" id="exportChecks" class="outline" disabled>导出验收记录</button></div></div>
 ${rows.map(([t,a,b],i)=>'<div class="card stepsBox cut">'+step(i,t+'<span class="syncCount" data-sync-group="'+i+'">'+(b-a)+' 项</span>',track.slice(a,b).map((n,j)=>{
 const id=j+a;return `<div class="ck"><label><input id="check${id}" data-check="${id}" type="checkbox" disabled><span><b>${n}</b><small>${checks[id]}</small></span></label>${link(gotoCheck[id],'查方法')}</div>`
 }).join(''),'assess'+i)+'</div>').join('')}</section>
 <div class="panel soft card reading article">${logic('核对能否讲清价值和分工，独立运营一个月，并能根据经营差距调整策略。','把未解决的问题和补充说明记在对应模块下，方便双方持续跟进。')}${howTitle('怎样完成交接')}<p>登录后按实际操作结果勾选。查看每项下方的记录人和时间，确认页面提示进度已保存。需要查阅时可按问题状态筛选，也可导出验收记录。</p>${link('flow','返回运营全景','textlink','flow')}</div>`;
}
let composeRequest=null,sharedReady=false;
function moveToRecords(hash){
 closePop();
 if(location.hash==='#'+hash)render();
 else location.hash=hash;
}
function noteList(){composeRequest=null;moveToRecords('check~records')}
function noteForm(i=-1,msg=''){
 const where=keys.includes(route)||['mission','base','check'].includes(route)?route:route==='flow'?'strategy':'check';
 composeRequest={msg:String(msg||''),where};
 moveToRecords('check~new')
}
function setCurrentProgress(){
 const signed=!!$('#progress')&&$('#progress').textContent.startsWith('已完成 ')&&!$('.hr-login:not([hidden])');
 sharedReady=signed;
 mem.done=signed?track.map((_,i)=>i).filter(i=>$('#check'+i)?.checked):[];
 if($('#meter'))$('#meter').innerHTML=signed?progress(true):'';
 $$('.syncCount').forEach(span=>{
   const inputs=Array.from(span.closest('details').querySelectorAll('input[data-check]'));
   span.textContent=signed?inputs.filter(x=>x.checked).length+' / '+inputs.length:inputs.length+' 项'
 });
 if(route==='home'&&$('#homeHandover'))$('#homeHandover').outerHTML=handPanel();
 if(route==='check'&&composeRequest&&signed)openComposer();
}
function openComposer(){
 const pane=$('#check .hr-new-record'),body=$('#hrRecordBody'),title=$('#hrRecordTitle');
 if(!pane||pane.hidden||!body||!title||!sharedReady)return false;
 pane.open=true;
 if(composeRequest){
   if(body.disabled||title.disabled||body.value.trim()||title.value.trim()){
     toast('已保留之前的草稿，请先处理当前记录。')
   }else{
     $('#hrSection').value=composeRequest.where;
     $('#hrKind').value='question';
     if(composeRequest.msg){
       title.value=composeRequest.msg.slice(0,160);
       body.value=composeRequest.msg;
     }
     $('#hrSection').dispatchEvent(new Event('input',{bubbles:true}))
   }
   composeRequest=null;
 }
 pane.scrollIntoView({block:'start'});
 (title.value?body:title).focus({preventScroll:true});
 return true
}
function mountShared(){
 $('#check').innerHTML=check();
 $('#check #assess0').open=true;
 $('#exportChecks').addEventListener('click',()=>{
  if(!sharedReady||$$('#check input[data-check]').some(box=>box.disabled)){
   toast('请等进度保存完成后再导出');return
  }
  const lines=['在售业主面见项目｜2027 年接手通关记录','导出日期 '+new Date().toLocaleString('zh-CN'),'',$('#progress').textContent,'以下为当前读取的共享通关进度，实际交接由项目负责人和接手人共同核对。',''];
  checks.forEach((t,i)=>lines.push(($('#check'+i).checked?'[已完成] ':'[未完成] ')+String(i+1).padStart(2,'0')+' '+t));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='在售业主面见_交接通关记录.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 });
 new MutationObserver(setCurrentProgress).observe($('#progress'),{childList:true,characterData:true,subtree:true});
 window.tab=id=>{if(id==='check')moveToRecords('check')};
 function afterReady(){
  const boot=$('#syncBoot');
  if(!window.HandoverShared||!$('#handoverSharedPanel')){
   boot.textContent='共享记录暂未加载。请刷新页面重试，正文和项目问答仍可阅读。';return
  }
  boot.hidden=true;
  const recordPanel=$('#handoverRecords');
  $('#acceptance').before(recordPanel);
  const explainer=document.createElement('p');
  explainer.textContent='请先登录，再填写或查看问题和补充说明。';explainer.className='recordGate';
  recordPanel.append(explainer);
  const observeLogin=()=>{
   explainer.hidden=!recordPanel.querySelector('.hr-new-record').hidden;
   if(!explainer.hidden){sharedReady=false;mem.done=[]}
  };
  observeLogin();
  new MutationObserver(observeLogin).observe(recordPanel.querySelector('.hr-new-record'),{attributes:true,attributeFilter:['hidden']});
  setCurrentProgress();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',afterReady);
 else afterReady()
}
function render(){
 let [k,d]=location.hash.slice(1).split('~');
 if(k==='daily-publication-guide')k='daily';
 route=Object.hasOwn(stages,k)||Object.hasOwn(labels,k)?k:'home';closePop();shell();
 const isCheck=route==='check',container=$('#check'),content=$('#lesson');
 container.hidden=!isCheck;container.classList.toggle('active',isCheck);content.hidden=isCheck;
 if(isCheck){
  content.replaceChildren();
  window.HandoverShared?.refresh()
 }else{
  composeRequest=null;
  content.innerHTML=stages[route]?workflow(route):({home,mission,base,flow})[route]();
 }
 document.title=title(route)+' · 在售业主面见项目交接';
 main.focus({preventScroll:true});window.scrollTo(0,0);
 if(isCheck){
   if(d==='records'||d==='new')requestAnimationFrame(()=>{
     if(route!=='check')return;
     if(!sharedReady){
        $('#handoverSharedPanel')?.scrollIntoView({block:'start'});
        if(!$('.hr-login')?.hidden)$('#hrCode')?.focus({preventScroll:true});
        if(d==='new')toast('请先登录，再填写并保存共享记录。');
        return;
     }
     if(d==='new'){openComposer();return}
     const list=$('.hr-records-wrap');if(list)list.open=true;
     $('#handoverRecords')?.scrollIntoView({block:'start'})
   });
   return
 }
 if(d&&/^[a-z][a-z0-9]*$/.test(d)){const nd=content.querySelector('#'+d);if(nd){for(let el=nd;el;el=el.parentElement){if(el.tagName==='DETAILS')el.open=true}requestAnimationFrame(()=>nd.scrollIntoView({block:'start'}))}}
}

function closePop(){if(pop.open)pop.close();pop.innerHTML=''}
function show(t,inner,kind='',back=false){
 if(!pop.open)lastFocus=document.activeElement;
 pop.className=kind;
 pop.innerHTML=`<div class="poptop"><h2 id="dt">${t}</h2><button aria-label="关闭" class="close" data-act="close">${ic('x')}</button></div><div class="inside">${inner}</div>`;
 if(!pop.open)pop.showModal();pop.scrollTop=0;pop.querySelector('input,textarea,.inside button')?.focus({preventScroll:true});
}
const norm=s=>s.toLowerCase().replace(/面建|面间|面渐|面件/g,'面见').replace(/伴手理|办手礼|办手理/g,'伴手礼').replace(/[\s？！?！。‘’、，,]/g,'');
function scoreAnswers(query){
 let str=norm(query).replace(/^(请问|我想知道|想问下|如何|怎么)/,'');if(!str)return [];const match=qa.find(i=>norm(query)===norm(i.q));if(match)return [match];
 const routes=[
 [/skill|(?:sql|sq)包|面见.{0,2}技能包|采访清单|采访问题|标杆.{0,7}(下载|工具包|文件包|萃取)/,'skill'],
 [/七管.*(六|6|对应|关系)|(?:六|6).*(?:七管|7管)/,"route-management"],[/两个闭环|月度.*周度|周度.*月度|周月节奏|(?:六步|六关|运营地图).*顺序|当周调整/,"route-cycles"],[/六步|六关|运营地图|运营全景|这个路径|逻辑关系|文字解说/,"route-logic"],
 [/立项|六个为什么|战略项目/,'project-why'],[/个人成长|个人价值|能学到|能力成长/,'role-growth'],[/黄浦.*(成交|3套)|3\/4|面见成交率/,'case-foursales'],[/79套|195套|196套|长宁古北/,'case-fieldwork'],[/御翠园.*(目标|新出|差)|花木.*(机会|目标)|24套top/,'check-sales'],
 [/周策略.*模板|策略模板/,'wsg-template'],[/五段|5段|群.*原话|bp.*话术/,'bp-original-messages'],[/周策略|怎么.*定.*周.*策略/,'wsg-guide'],[/周一.*(提报|汇报)|给amy|给grace/,'monday-report'],[/周目标.*80|为什么.*80套/,'wsg-case'],[/忘记密码|验证码|登录密码|薪资|工资|招聘|天气|手机号|住址|银行|电话多少/,'no'],
 [/上调|调高|重大节日|节日.{0,6}目标|目标.{0,6}节日/,'festival'],[/战场|霸主|决胜|领先战场/,'area27'],[/管思维|七管|ruby/,'thinking'],[/中秋.{0,6}分工|分工.{0,5}变化/,'history'],
 [/全司.{0,15}(慢|落后|不在进度|滞后|无效|执行|没达|进度差)|都.{0,4}(做了|执行).{0,8}(落后|不达|还慢)|策略无效/,'company-strategy-failure'],
 [/(单店|一家店|这个店|门店).{0,6}(落后|跟不上|仍然慢|进展慢)/,'store-strategy-executed'],
 [/见不到|约不|约不上|联系不上|业主拒绝/,'diagnose'],[/录音|转文字|转写/,'review-recording'],[/提报.*(周|amy|grace)|amy.*提报|周.*提报|grace/,'monday-report'],
 [/邮箱.*(导入|传到哪|上传)/,'data-upload-entry'],[/邮箱|下载哪|底表名|文件名/,'data-mail-files'],[/上传|导入|怎么传|传到哪/,'data-upload-entry'],[/周一.{0,10}(干|做|开始|流程|安排|复盘|开会)/,'weekly-monday-flow'],
 [/最新数据|实时|今天.*(进展|完成|多少)/,'current-data'],[/阶段目标|时间进度/,'month-time-progress'],[/前三|后三|排序/,'weekly-ranking'],[/谁.{0,5}(介入|找店总)|介入|bp.{0,6}(推不动|解决不了)|什么时候找店总/,'manager-intervention'],
 [/采访|标杆萃取|skill/,'skill'],[/不同层级|分层|怎么晒|如何晒|分群/,'dp-levels'],[/标杆.*分享|一周.*标杆/,'benchmark-share'],[/元雅|目标依据|目标.{0,6}(怎么定|怎么算|怎么制定)|月目标怎么|定目标/,'target-inputs'],
 [/报告.*(不够|缺货|库存)|库存|调拨/,'report-stock'],[/周净增|净增|复见/,'week-month-count'],[/同步记录|交接记录|进度保存/,'registration']];
 const hint=routes.find(([pat])=>pat.test(str))?.[1];if(hint==='no')return [];
 return qa.map(i=>{let pts=i.id===hint?500:0;
 let grams=[];for(let j=0;j<str.length-1;j++)grams.push(str.slice(j,j+2));
 for(let v of [i.q,...i.keywords]){let t=norm(v);if(!t)continue;if(str===t)pts+=200;else if(str.includes(t)&&t.length>1)pts+=t.length*4;else if(t.includes(str)&&str.length>1)pts+=str.length*2}
 const corpus=norm(i.q+' '+i.keywords.join(' '));const hits=grams.filter(g=>corpus.includes(g)).length;
 if(i.id!==hint&&str.length>4&&hits/grams.length<.22&&pts<15)pts=0;else pts+=hits*1.1;
 return {i,pts}
 }).filter(r=>r.pts>=3).sort((a,b)=>b.pts-a.pts).slice(0,4).map(r=>r.i)
}
function asklist(items){return items.map(i=>button('ask:'+i.id,esc(i.q),'qline','qa')).join('')}
function showQA(id=''){
 const ctx=qa.filter(i=>i.to===route).slice(0,2);const init=[...new Set([...ctx,...['weekly-monday-flow','company-strategy-failure','target-inputs','manager-intervention','skill'].map(entry)])].slice(0,5);
 show("兰斯博士 · 项目问答 QA",`<p class="small">这里检索交接资料和 2026 年案例。未连接兰斯博士系统或实时业务数据。</p><form id="askform"><input id="query" maxlength="160" aria-label="输入问题" placeholder="例如，周一复盘怎么做？" required><button class="primary">提问</button></form><div id="result"><h3>${ctx.length?'相关问题':'常见问题'}</h3>${asklist(init)}</div>`,'qa');
 $('#askform').onsubmit=e=>{e.preventDefault();searchQA()};if(id)answer(entry(id))
}
function searchQA(){const q=$('#query').value.trim();if(!q)return;const found=scoreAnswers(q);if(found.length)answer(found[0],found.slice(1),q);else{$('#result').innerHTML=`<div class="empty"><b>资料中还没有找到明确答案</b><p>试试“月目标”“周一复盘”或“公示”。也可以先记入待解决问题。</p>${button("addq","记录这个问题","outline","note")}</div>`}}
function qaTarget(i){
 return ({'route-logic':'flow~path','route-cycles':'flow~cycles','route-management':'flow~management','group-background-origin':'mission~origin','role-boundaries':'mission~roles','dynamic-selection':'mission~business','project-value':'mission~business','group-touchpoints':'mission~why','group-organization':'mission~why','group-metrics':'mission~business','group-stakeholder-value':'mission~value','group-budget-history':'mission~value','project-why':'mission~why','case-foursales':'mission~business','case-fieldwork':'mission~history','role-growth':'mission~thinking','check-sales':'mission~december','bp-original-messages':'launch~case0','wsg-template':'weekly~s3','wsg-guide':'weekly~s3','wsg-case':'weekly~case0','review-six-modules':'weekly~s4','data-cutoff':'base~mail','jenny-example':'support~case1','gift-materials':'support~case0','gift-selection':'support~s2','gift-timing':'support~s3','bp-daily':'launch~s2','bp-month-launch':'launch~s0','bp-monday-preparation':'launch~s1','store-strategy-executed':'weekly~case2','target-consensus':'target~s2','target-ai-check':'target~s1','data-mail-files':'base~mail','data-upload-entry':'base~mail','manager-intervention':'launch~s3','target-inputs':'target~s0',festival:'target~s0',thinking:'mission~thinking',skill:'base~skill','company-strategy-failure':'weekly~case3',diagnose:'weekly~case2','monday-report':'weekly~s5','weekly-ranking':'weekly~s1','review-recording':'weekly~s4','week-month-count':'base~metric','dp-levels':'daily~case0','report-stock':'support~s1',history:'mission~history',area27:'mission~areas'})[i.id]||i.to
}
function answer(i,related=[],q=''){
 if(!i)return;
 $('#query').value=q||i.q;
 const other=related.length?related:qa.filter(a=>a.to===i.to&&a.id!==i.id).slice(0,3);
 $('#result').innerHTML=`<article class="answer"><div class="overline">${esc(title(qaTarget(i).split("~")[0]))}</div><h3>${esc(i.q)}</h3><p>${esc(i.a)}</p><div class="bar">${i.id==='dp-files'?publicationHow():i.id==='skill'?skillZip()+link(qaTarget(i),'查看采访清单和用法','textlink','file'):link(qaTarget(i),'查看对应内容','textlink','mission')}${button('addq','记为问题','textlink','note')}</div></article><h3>相关问题</h3>${asklist(other)}`;
 pop.scrollTop=0;
}
async function copy(id,btn){try{await navigator.clipboard.writeText(snippets[id]);toast('文字已复制')}catch{const pre=btn.nextElementSibling,rg=new Range();rg.selectNodeContents(pre);window.getSelection().removeAllRanges();window.getSelection().addRange(rg);let ok=false;try{ok=document.execCommand('copy')}catch{}toast(ok?'文字已复制':'原文已选中，请复制选中文字')}}
document.addEventListener('click',e=>{
 let node=e.target.closest('button,a,[data-act]');if(!node)return;
 if(node.localName==='a'){if(node.hash&&node.getAttribute('href')?.startsWith('#')){closePop();if(node.hash===location.hash)render()}return}
 if(node.hasAttribute('data-slot')){timeSlot=Number(node.dataset.slot);$$('[data-slot]').forEach(el=>el.setAttribute('aria-pressed',String(el===node)));$('#jobs').innerHTML=slotList();return}
 if(!node.dataset.act)return;const [k,v]=node.dataset.act.split(':');
 switch(k){case 'study':learn();break;case 'close':closePop();break;case 'qa':showQA();break;case 'ask':if(pop.open&&$('#query'))answer(entry(v));else showQA(v);break;case 'copy':copy(v,node);break;case 'notes':noteList();break;case 'add':noteForm();break;case 'addq':noteForm(-1,$('#query')?.value||'');break;}
});
pop.addEventListener('click',e=>{if(e.target!==pop)return;const b=pop.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePop()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.guideJump')){e.preventDefault();showQA()}});
mountShared();window.addEventListener('hashchange',render);render();
