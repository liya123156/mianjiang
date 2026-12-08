/* Private handover reader. The document and credential are never bundled here. */
(function(root){
  'use strict';
  const page=root.document,config=root.WORKBENCH_CLOUD||{},base=String(config.url||'').replace(/\/$/,''),storageKey='mianjiang.handover-session.'+base;
  const allowedTabs=new Set(['plan','daily','review','expense','admin']);
  let session=null,content=null,mount=null,nav=null,options=null,active=false,loading=false,generation=0,expiryTimer=null,requestController=null,verifiedAt=0;
  let contentRoot=null,searchInput=null,searchStatus=null,searchPrevious=null,searchNext=null,matches=[],matchIndex=-1,printState=[];
  const string=value=>typeof value==='string'?value:String(value??'');
  const validSession=value=>value&&typeof value.token==='string'&&value.token.length>=32&&value.token.length<=512&&Number.isFinite(Date.parse(value.expiresAt))&&Date.parse(value.expiresAt)>Date.now();
  try{const saved=JSON.parse(root.sessionStorage.getItem(storageKey)||'null');if(validSession(saved))session={token:saved.token,expiresAt:saved.expiresAt};else root.sessionStorage.removeItem(storageKey);}catch{}
  function el(tag,className,text){const node=page.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=string(text);return node;}
  function button(label,handler,className='btn'){const node=el('button',className,label);node.type='button';if(handler)node.addEventListener('click',handler);return node;}
  function paragraphs(parent,values){for(const value of Array.isArray(values)?values:[])parent.append(el('p','',value));}
  function remember(){try{if(session)root.sessionStorage.setItem(storageKey,JSON.stringify({token:session.token,expiresAt:session.expiresAt}));else root.sessionStorage.removeItem(storageKey);}catch{}}
  function canRead(){return !!(active&&content&&validSession(session));}
  function signal(){const state={canRead:canRead(),loading};try{options?.onReady?.(state);}catch{}root.dispatchEvent(new CustomEvent('wb-handover-state',{detail:state}));}
  function cancelRequest(){if(requestController)requestController.abort();requestController=null;}
  function resetSearch(){contentRoot=null;searchInput=null;searchStatus=null;searchPrevious=null;searchNext=null;matches=[];matchIndex=-1;printState=[];}
  function eraseDocument(){content=null;resetSearch();if(active&&mount)mount.replaceChildren();if(active&&nav)nav.replaceChildren();}
  function forget(){session=null;remember();verifiedAt=0;clearTimeout(expiryTimer);expiryTimer=null;}
  function scheduleExpiry(){clearTimeout(expiryTimer);if(session){expiryTimer=setTimeout(()=>{clear('登录已到期，请重新输入负责人密码。');},Math.max(0,Date.parse(session.expiresAt)-Date.now()));}}
  function safeError(error){if(error?.name==='AbortError')return '连接超时，请重试。';return typeof error?.message==='string'?error.message:'暂时未能连接，请稍后重试。';}
  async function api(action,body={},controller){
    if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base))throw Error('负责人资料服务暂未连接。');
    const headers={'Content-Type':'application/json'};if(config.anonKey)headers.apikey=config.anonKey;
    const own=controller||new AbortController(),timer=setTimeout(()=>own.abort(),20000);
    try{
      const response=await fetch(base+'/functions/v1/wb-handover',{method:'POST',headers,body:JSON.stringify({action,...body}),signal:own.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});
      let data;try{data=await response.json();}catch{throw Error('资料服务暂时不可用，请稍后重试。');}
      if(!response.ok||data?.error){const error=Error(typeof data?.error==='string'?data.error:'验证失败，请重新登录。');error.status=response.status;error.code=data?.code;throw error;}
      return data;
    }finally{clearTimeout(timer);}
  }
  function validateDocument(value){return value&&typeof value==='object'&&!Array.isArray(value)&&typeof value.title==='string'&&Array.isArray(value.sections);}
  function receive(data,token){
    const next={token:data?.token||token,expiresAt:data?.expiresAt};
    if(!validSession(next)||!validateDocument(data?.document))throw Error('资料未完整返回，请重新登录后重试。');
    session=next;content=data.document;verifiedAt=Date.now();remember();scheduleExpiry();
  }
  function showLogin(message='',retry=false){
    if(!active||!mount)return;
    eraseDocument();
    const wrapper=el('div','ho-root ho-gate'),hero=el('header','ho-hero');hero.id='handover-top';
    hero.append(el('div','ho-eyebrow','负责人专属'),el('h1','','项目运营与交接'),el('p','ho-lead','在这里查看项目的完整运营方法、具体步骤和交接资料。'));
    const card=el('section','ho-login'),heading=el('h2','','负责人登录');heading.id='ho-login-title';card.setAttribute('aria-labelledby',heading.id);
    card.append(heading,el('p','ho-help','输入负责人密码后查看完整内容。'));
    const form=el('form','ho-login-form');form.autocomplete='off';
    const label=el('label','ho-label','登录密码');label.htmlFor='ho-password';
    const input=el('input','ho-password');input.id='ho-password';input.type='password';input.autocomplete='current-password';input.required=true;input.maxLength=128;input.placeholder='请输入负责人密码';input.setAttribute('aria-describedby','ho-login-message');
    const submit=button('登录并查看',null,'btn primary ho-login-submit');submit.type='submit';
    const note=el('p','ho-message',message);note.id='ho-login-message';note.setAttribute('role','status');note.setAttribute('aria-live','polite');
    form.append(label,input,submit,note);card.append(form);
    if(retry&&validSession(session))card.append(button('重新连接',()=>render(options),'btn ho-retry'));
    wrapper.append(hero,card);mount.append(wrapper);mount.hidden=false;
    if(nav){nav.setAttribute('aria-label','交接页面目录');const link=el('a','active','负责人登录');link.href='#handover-top';link.setAttribute('aria-current','location');nav.append(link);}
    form.addEventListener('submit',async event=>{
      event.preventDefault();if(loading)return;
      const password=input.value;input.value='';if(!password)return;
      const thisGeneration=++generation;cancelRequest();requestController=new AbortController();forget();loading=true;submit.disabled=true;input.disabled=true;note.textContent='正在验证…';signal();
      try{const data=await api('login',{password},requestController);if(thisGeneration!==generation||!active)return;receive(data);loading=false;showDocument();signal();}
      catch(error){if(thisGeneration!==generation||!active)return;loading=false;forget();note.textContent=safeError(error);submit.disabled=false;input.disabled=false;input.focus();signal();}
      finally{if(thisGeneration===generation)requestController=null;}
    });
    signal();
  }
  function showLoading(){
    eraseDocument();const wrapper=el('div','ho-root ho-gate'),hero=el('header','ho-hero');hero.id='handover-top';hero.append(el('div','ho-eyebrow','负责人专属'),el('h1','','项目运营与交接'));
    const status=el('p','ho-loading','正在验证访问权限…');status.setAttribute('role','status');wrapper.append(hero,status);mount.append(wrapper);mount.hidden=false;
  }
  function chapterId(section,index){return 'handover-'+(string(section.id).replace(/[^a-zA-Z0-9_-]/g,'')||String(index+1));}
  function moduleUrl(tab){const url=new URL(root.location.href);url.search='';url.hash='';if(/^20\d{2}-(0[1-9]|1[0-2])$/.test(string(options?.month)))url.searchParams.set('month',options.month);url.searchParams.set('tab',tab);return url.href;}
  function navigateChapter(id){
    const target=page.getElementById(id);if(!target||!mount?.contains(target))return;
    const details=target.matches('details')?target:target.querySelector('details');if(details)details.open=true;
    const url=new URL(root.location.href);url.hash=id;root.history.replaceState(root.history.state,'',url);
    target.scrollIntoView({block:'start',behavior:root.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    for(const link of nav?.querySelectorAll('a')||[]){const selected=link.hash==='#'+id;link.classList.toggle('active',selected);if(selected)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}
  }
  function blockNode(block,index){
    const knownKinds=new Set(['steps','principles','roles','pending']);
    const node=el('article','ho-block'+(knownKinds.has(block.kind)?' ho-kind-'+block.kind:''));
    const heading=el('h3','',block.title||('事项 '+(index+1)));node.append(heading);paragraphs(node,block.paragraphs);
    if(Array.isArray(block.items)&&block.items.length){
      const list=el(block.kind==='steps'?'ol':'ul','ho-items');
      for(const item of block.items){const li=el('li','ho-item');if(item.title)li.append(el('h4','',item.title));paragraphs(li,item.paragraphs);list.append(li);}node.append(list);
    }
    return node;
  }
  function actionMessage(value){const node=mount?.querySelector('.ho-action-message');if(node)node.textContent=value;}
  async function copyAll(){
    const value=text();if(!value){clear('登录已到期，请重新输入负责人密码。');return;}
    try{if(!root.navigator.clipboard?.writeText)throw Error('unavailable');await root.navigator.clipboard.writeText(value);actionMessage('已复制完整交接内容。');}
    catch{actionMessage('浏览器未允许自动复制，可使用打印 / 保存PDF保留完整内容。');}
  }
  function printAll(){if(!canRead()){clear('登录已到期，请重新输入负责人密码。');return;}root.print();}
  function setAll(open){for(const details of contentRoot?.querySelectorAll('.ho-chapter')||[])details.open=open;}
  function clearMarks(){
    if(contentRoot)for(const mark of contentRoot.querySelectorAll('mark.ho-match'))mark.replaceWith(page.createTextNode(mark.textContent));
    contentRoot?.normalize();matches=[];matchIndex=-1;
  }
  function updateSearchStatus(){
    if(!searchStatus)return;
    const query=searchInput?.value.trim()||'';
    searchStatus.textContent=query?(matches.length?(matchIndex+1)+' / '+matches.length+' 处匹配':'未找到匹配内容'):'输入关键词，定位完整正文中的内容';
    searchPrevious.disabled=!matches.length;searchNext.disabled=!matches.length;
  }
  function chooseMatch(index,scroll=true){
    if(!matches.length){updateSearchStatus();return;}
    matches[matchIndex]?.classList.remove('ho-current-match');matchIndex=(index+matches.length)%matches.length;
    const target=matches[matchIndex];target.classList.add('ho-current-match');const details=target.closest('details');if(details)details.open=true;
    if(scroll)target.scrollIntoView({block:'center',behavior:'auto'});updateSearchStatus();
  }
  function search(){
    clearMarks();const query=searchInput?.value.trim().toLocaleLowerCase()||'';
    if(query&&contentRoot){
      const walker=page.createTreeWalker(contentRoot,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement?.closest('.ho-module-links')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}}),nodes=[];
      while(walker.nextNode())nodes.push(walker.currentNode);
      for(const node of nodes){
        const value=node.nodeValue,lower=value.toLocaleLowerCase();if(!lower.includes(query))continue;
        const fragment=page.createDocumentFragment();let start=0,index;
        while((index=lower.indexOf(query,start))>=0){fragment.append(page.createTextNode(value.slice(start,index)));const mark=el('mark','ho-match',value.slice(index,index+query.length));fragment.append(mark);matches.push(mark);start=index+query.length;}
        fragment.append(page.createTextNode(value.slice(start)));node.replaceWith(fragment);
      }
    }
    if(matches.length)chooseMatch(0,false);else updateSearchStatus();
  }
  function searchBar(){
    const region=el('section','ho-search');region.setAttribute('aria-label','在完整交接内容中查找');
    const label=el('label','ho-label','查找内容');label.htmlFor='ho-search';
    const row=el('div','ho-search-row');searchInput=el('input','ho-search-input');searchInput.type='search';searchInput.id='ho-search';searchInput.placeholder='输入目标、复盘、报告等关键词';searchInput.maxLength=100;searchInput.setAttribute('aria-describedby','ho-search-status');
    searchPrevious=button('上一处',()=>chooseMatch(matchIndex-1));searchNext=button('下一处',()=>chooseMatch(matchIndex+1));const clearButton=button('清除',()=>{searchInput.value='';search();searchInput.focus();});
    row.append(searchInput,searchPrevious,searchNext,clearButton);searchStatus=el('p','ho-search-status');searchStatus.id='ho-search-status';searchStatus.setAttribute('aria-live','polite');
    searchInput.addEventListener('input',search);searchInput.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();chooseMatch(matchIndex+(event.shiftKey?-1:1));}});
    region.append(label,row,searchStatus);updateSearchStatus();return region;
  }
  function showDocument(){
    if(!canRead()||!mount)return;
    resetSearch();mount.replaceChildren();nav?.replaceChildren();
    const wrapper=el('div','ho-root'),hero=el('header','ho-hero');hero.id='handover-top';
    const top=el('div','ho-topline');top.append(el('div','ho-eyebrow','负责人专属 · 运营与交接'),button('退出登录',logout,'btn ho-logout'));hero.append(top,el('h1','',content.title));
    const status=el('div','ho-document-meta');status.append(el('span','ho-auth-status','负责人密码已验证'));if(content.updatedAt)status.append(el('span','','内容更新：'+content.updatedAt));hero.append(status);
    if(Array.isArray(content.meta)&&content.meta.length){const meta=el('dl','ho-meta');for(const item of content.meta){const pair=el('div','ho-meta-item');pair.append(el('dt','',item.label),el('dd','',item.value));meta.append(pair);}hero.append(meta);}
    const intro=el('div','ho-intro');paragraphs(intro,content.intro);hero.append(intro);
    const actions=el('div','ho-actions');actions.append(button('全部展开',()=>setAll(true)),button('收起章节',()=>setAll(false)),button('复制全文',copyAll),button('打印 / 保存PDF',printAll));
    const actionStatus=el('p','ho-action-message');actionStatus.setAttribute('role','status');actionStatus.setAttribute('aria-live','polite');
    wrapper.append(hero,actions,actionStatus,searchBar());contentRoot=el('div','ho-document');
    content.sections.forEach((section,index)=>{
      const id=chapterId(section,index),outer=el('section','section ho-section');outer.id=id;
      const details=el('details','ho-chapter');details.open=true;
      const summary=el('summary','ho-section-summary');summary.append(el('span','ho-section-number',section.number||String(index+1).padStart(2,'0')),el('h2','',section.title),el('span','ho-chevron','⌄'));details.append(summary);
      const body=el('div','ho-chapter-body');for(const [blockIndex,block] of (Array.isArray(section.blocks)?section.blocks:[]).entries())body.append(blockNode(block,blockIndex));
      const related=(Array.isArray(section.relatedModules)?section.relatedModules:[]).filter(item=>allowedTabs.has(item.tab));
      if(related.length){const links=el('div','ho-module-links');links.append(el('span','ho-module-label','对应工作台入口'));for(const item of related){const link=el('a','btn',item.label||item.tab);link.href=moduleUrl(item.tab);links.append(link);}body.append(links);}
      details.append(body);outer.append(details);contentRoot.append(outer);
      if(nav){const link=el('a','');link.href='#'+id;link.append(el('span','nav-no',section.number||String(index+1).padStart(2,'0')),el('span','',section.title));link.addEventListener('click',event=>{event.preventDefault();navigateChapter(id);});nav.append(link);}
    });
    wrapper.append(contentRoot);const footer=el('p','ho-end-note','完整内容已展示。后续补充会继续更新到对应章节。');wrapper.append(footer);mount.append(wrapper);mount.hidden=false;nav?.setAttribute('aria-label','项目运营与交接章节');
    const hash=root.location.hash.slice(1);if(hash.startsWith('handover-'))requestAnimationFrame(()=>{if(active&&canRead())navigateChapter(hash);});
    signal();
  }
  async function render(nextOptions={}){
    generation++;cancelRequest();clearTimeout(expiryTimer);options=nextOptions;mount=nextOptions.report||page.getElementById('report');nav=nextOptions.nav||page.getElementById('nav');active=!!mount;
    if(!active)return;
    page.body.classList.add('ho-mode');eraseDocument();loading=false;
    if(!validSession(session)){forget();showLogin();return;}
    const token=session.token,thisGeneration=generation;loading=true;showLoading();signal();requestController=new AbortController();
    try{const data=await api('read',{token},requestController);if(thisGeneration!==generation||!active)return;receive(data,token);loading=false;showDocument();}
    catch(error){if(thisGeneration!==generation||!active)return;loading=false;if(error.status===401||error.status===403)forget();showLogin(safeError(error),true);}
    finally{if(thisGeneration===generation){requestController=null;signal();}}
  }
  function clear(message=''){
    generation++;cancelRequest();forget();loading=false;eraseDocument();if(active)showLogin(message);signal();
  }
  async function logout(){
    const token=session?.token;clear('已退出登录。');
    if(token)try{await api('logout',{token});}catch{}
  }
  function detach(){
    generation++;cancelRequest();clearTimeout(expiryTimer);expiryTimer=null;loading=false;eraseDocument();active=false;mount=null;nav=null;page.body.classList.remove('ho-mode');signal();options=null;
  }
  function text(){
    if(!canRead())return '';
    const lines=[content.title];if(content.updatedAt)lines.push('内容更新：'+content.updatedAt);for(const item of content.meta||[])lines.push(string(item.label)+'：'+string(item.value));lines.push('',...(content.intro||[]).map(string));
    for(const [index,section] of content.sections.entries()){
      lines.push('','【'+string(section.number||String(index+1).padStart(2,'0'))+' '+string(section.title)+'】');
      for(const block of section.blocks||[]){lines.push('',string(block.title),...(block.paragraphs||[]).map(string));for(const [itemIndex,item] of (block.items||[]).entries()){if(item.title)lines.push((itemIndex+1)+'. '+string(item.title));lines.push(...(item.paragraphs||[]).map(string));}}
      const related=(section.relatedModules||[]).filter(item=>allowedTabs.has(item.tab));if(related.length){lines.push('');for(const item of related)lines.push(string(item.label)+'：'+moduleUrl(item.tab));}
    }
    return lines.join('\n');
  }
  root.addEventListener('beforeprint',()=>{
    if(!active)return;if(!canRead()){clear('登录已到期，请重新输入负责人密码。');return;}
    printState=[...contentRoot.querySelectorAll('.ho-chapter')].map(node=>[node,node.open]);setAll(true);
  });
  root.addEventListener('afterprint',()=>{for(const [node,open] of printState)if(node.isConnected)node.open=open;printState=[];});
  root.addEventListener('pagehide',()=>{if(active){generation++;cancelRequest();loading=false;eraseDocument();signal();}});
  root.addEventListener('pageshow',event=>{if(event.persisted&&active)render(options);});
  page.addEventListener('visibilitychange',()=>{if(!active||page.visibilityState!=='visible')return;if(!validSession(session)){if(content)clear('登录已到期，请重新输入负责人密码。');return;}if(!loading&&Date.now()-verifiedAt>30000)render(options);});
  root.WBHandover={render,text,clear,logout,detach,deactivate:detach,copy:copyAll,print:printAll,get canRead(){return canRead();},get loading(){return loading;}};
})(window);
