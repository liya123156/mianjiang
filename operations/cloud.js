/* Scoped server sessions: public progress, employee-code entry for private operations. */
(function(root){
 'use strict';
 const config=root.WORKBENCH_CLOUD||{},url=String(config.url||'').replace(/\/$/,''),archiveBucket='wb-review-archives';
 const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&String(config.anonKey||'').length>30;
 let session=null,member=null;const sessionKey='mianjiang.code-session.'+url;
 try{session=JSON.parse(sessionStorage.getItem(sessionKey)||'null');if(session?.expires_at<Date.now()/1000)session=null;}catch{}
 function remember(){try{session?sessionStorage.setItem(sessionKey,JSON.stringify(session)):sessionStorage.removeItem(sessionKey);}catch{}}
 async function request(name,body,signal){
  if(!configured)throw Error('共享服务尚未连接');
  const response=await fetch(url+'/rest/v1/rpc/'+name,{method:'POST',signal,headers:{apikey:config.anonKey,'Content-Type':'application/json'},body:JSON.stringify(body)});
  const content=await response.text();let data;try{data=content?JSON.parse(content):null;}catch{data={message:'共享服务暂时不可用，请稍后刷新'};}
  if(!response.ok){if(data?.code==='PGRST202')throw Error('数据库连接有效，工号免密码接口待完成安装');throw Error(data?.message||'连接失败：'+response.status);}
  if(data?.error)throw Error(data.error);return data;
 }
 function validateCode(code){const id=String(code??'').trim();if(!/^[0-9]{4}$/.test(id))throw Error('请输入工号后4位，开头的0也需要保留');return id;}
 async function api(action,args={}){if(!session?.token)throw Error('请先输入已授权工号后4位');return request('wb_code_api',{p_token:session.token,p_action:action,p_args:args});}
 async function login(code){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);let data;try{data=await request('wb_code_login',{p_code:validateCode(code)},controller.signal);}catch(error){if(controller.signal.aborted||error instanceof TypeError)throw Error('未能连接登录服务，请检查网络后重试。');throw error;}finally{clearTimeout(timer);}session={token:data.token,expires_at:data.expires_at};member=data.member;remember();return member;}
 async function membership(){if(!session)return null;try{member=await api('member');return member;}catch(e){session=null;member=null;remember();throw e;}}
 async function logout(){try{if(session)await api('logout');}finally{session=null;member=null;remember();}}
 const encodedPath=path=>String(path||'').split('/').map(encodeURIComponent).join('/');
 function archiveUrl(path,downloadName=''){const base=url+'/storage/v1/object/public/'+archiveBucket+'/'+encodedPath(path);return downloadName?base+'?download='+encodeURIComponent(downloadName):base;}
 async function loadArchives(month){const rows=await request('wb_public_archives',{p_month:month});return (Array.isArray(rows)?rows:[]).map(x=>({...x,url:archiveUrl(x.object_path),downloadUrl:archiveUrl(x.object_path,x.original_name)}));}
 async function loadPublicPlanningGoals(month){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
  try{
   const result=await request('wb_public_daily',{p_month:month},controller.signal);
   const keys=new Set(['monthly','allocation-v1'].map(id=>month+'|goals|@@company|'+id));
   return (result?.items||[]).filter(item=>keys.has(item.key));
  }finally{clearTimeout(timer);}
 }
 // Reuse an in-flight private month read (for example when changing months).
 // The private API enforces organization scope. Only closing amounts of locked periods
 // are retained from the preceding period. Public readers never request private balances.
 const privateReads=new WeakMap();
 function scopedRead(month,actor){
  if(!actor||actor!==session)return Promise.reject(Error('请重新进入授权账号'));
  let reads=privateReads.get(actor);if(!reads){reads=new Map();privateReads.set(actor,reads);}
  if(!reads.has(month)){
   const pending=api('load',{p_month:month}).finally(()=>{if(reads.get(month)===pending)reads.delete(month);});
   reads.set(month,pending);
  }
  return reads.get(month);
 }
 async function readExpenseCarry(month,actor){
  const carry=root.WBExpenseCarry,prior=carry?.previousMonth(month);
  if(!actor||!prior)return null;
  try{
   const response=await scopedRead(prior,actor);
   if(actor!==session||response?.month!==prior)return {month:prior,available:false,periods:[]};
   return carry.compactPeriods(prior,response.periods,response.items,response.housing);
  }catch{return {month:prior,available:false,periods:[]};}
 }
 async function load(month){
  const scoped=Boolean(member),isProject=member?.role==='project',actor=scoped?session:null;
  // Private operations keep their authorized scope. Public progress supplies only the
  // already-public company comparison, including when a BP is viewing one region/store.
  const [data,archives,directory,publicProgress,customer,expenseCarry]=await Promise.all([scoped?scopedRead(month,actor):request('wb_public_daily',{p_month:month}),loadArchives(month),scoped?api('load',{p_month:'2000-01'}):Promise.resolve(null),scoped?request('wb_public_daily',{p_month:month}).catch(()=>null):Promise.resolve(null),month==='2026-11'?request('wb_customer_api',{p_token:scoped?session?.token:null,p_action:'load',p_args:{month}}):Promise.resolve({}),actor?readExpenseCarry(month,actor):null]);
  if(scoped&&session!==actor)throw Error('登录状态已变化，请刷新共享数据');
  const shownImport=data.imports?.[0],publicImport=publicProgress?.imports?.[0];
  const sameImport=shownImport&&publicImport&&shownImport.as_of===publicImport.as_of&&shownImport.created_at===publicImport.created_at;
  const sendConfigItem=isProject?(directory?.items||[]).find(x=>x.key==='2000-01|rules|@@company|wechat-send-config-v1'&&x.kind==='rules'&&x.payload?.recordType==='wechat-send-config')||null:null;
  return {...data,...customer,expenseCarry,companyProgress:scoped?(sameImport?publicProgress:null):data,archives,directory:(directory?.items||[]).filter(x=>x.kind==='review'&&x.payload.recordType==='leadership'),sendConfigItem,loadedAt:new Date().toISOString()};
 }
 async function importCustomerSnapshot({month,asOf,rows,filenames=[]}){
  if(!session?.token||member?.role!=='project')throw Error('仅项目负责人可导入全司客户面见明细');
  return request('wb_customer_api',{p_token:session.token,p_action:'import',p_args:{month,asOf,rows,filenames}});
 }
 const rpc=(name,body)=>api(name,body);
 async function storeReview(action,args={}){
  if(!session?.token)throw Error('请先进入BP／管理入口');
  return request('wb_store_review_api',{p_token:session.token,p_action:action,p_args:args});
 }
 async function companyWeekPlan(action,args={}){
  if(!session?.token)throw Error('请先进入BP／管理入口');
  return request('wb_company_week_plan_api',{p_token:session.token,p_action:action,p_args:args});
 }
 async function publicCompanyWeekPlans(action,args={}){
  if(action!=='load')throw Error('公开周目标与策略仅支持查看');
  if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(key=>key!=='month')||!/^20\d{2}-(0[1-9]|1[0-2])$/.test(String(args.month||'')))throw Error('周计划月份不正确');
  try{return await request('wb_public_company_week_plans',{p_month:args.month});}
  catch{throw Error('周目标与策略暂时未能读取，请稍后刷新。');}
 }
 async function plan(action,args={}){
  if(!['public'].includes(action)&&!session?.token)throw Error('请先进入BP／管理入口');
  return request('wb_plan_api',{p_token:session?.token||null,p_action:action,p_args:args});
 }
 const saveItem=(month,kind,id,region,store,payload,expected)=>rpc('wb_save_item',{p_month:month,p_kind:kind,p_id:id,p_region:region,p_store:store,p_payload:payload,p_expected_updated_at:expected||null});
 async function uploadProof(file,month,region,store){
  if(!['image/png','image/jpeg','image/webp','application/pdf'].includes(file.type)||file.size>2*1024*1024)throw Error('凭证支持PNG、JPG、WEBP或PDF，每份不超过2MB');
  const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(Error('凭证读取失败'));reader.readAsDataURL(file);});
  return api('proof-upload',{p_month:month,p_region:region,p_store:store,name:file.name,mime:file.type,data});
 }
 async function proofUrl(path){const x=await api('proof-read',{path}),raw=atob(x.data.replace(/\s/g,'')),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0)),u=URL.createObjectURL(new Blob([bytes],{type:x.type}));setTimeout(()=>URL.revokeObjectURL(u),120000);return u;}
 async function uploadArchive(file,month){
  if(!session?.token||member?.role!=='project')throw Error('仅项目负责人可上传历史复盘文件');
  if(!/^2026-(0[3-9])$/.test(month))throw Error('历史复盘归档仅支持2026年3月至9月');
  if(!/\.(doc|docx|pdf)$/i.test(file.name)||!file.size||file.size>25*1024*1024)throw Error('支持Word或PDF文件，单个文件不超过25MB');
  const body=new FormData();body.append('month',month);body.append('file',file,file.name);
  const response=await fetch(url+'/functions/v1/wb-archive-upload',{method:'POST',headers:{apikey:config.anonKey,'x-workbench-token':session.token},body});
  const content=await response.text();let result;try{result=content?JSON.parse(content):{};}catch{result={error:'上传服务返回内容异常'};}
  if(!response.ok||result.error)throw Error(result.error||result.message||'文件上传失败：'+response.status);
  return {...result.asset,url:archiveUrl(result.asset.object_path),downloadUrl:archiveUrl(result.asset.object_path,result.asset.original_name)};
 }
 root.WBCloud={configured,validateCode,login,membership,logout,load,loadPublicPlanningGoals,rpc,storeReview,companyWeekPlan,publicCompanyWeekPlans,plan,importCustomerSnapshot,saveItem,uploadProof,proofUrl,uploadArchive,archiveUrl,get member(){return member;},get hasSession(){return !!session;},get project(){return member?.role==='project';}};
})(window);


