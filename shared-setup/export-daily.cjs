/* Run from an authorized, read-only monthly export. No login secrets, uploads, live calls or sending.
   node shared-setup/export-daily.cjs /private/month.json /private/out.zip [YYYY-MM-DD]
   Input is the same {month, imports, housing, meetings, items, snapshots, companyWeekPlans}
   used by WBCloud.load. Keep all customer and staff data outside of the repository. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const [src,out,date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())]=process.argv.slice(2);
(async()=>{
 if(!src||!out||!/^\d{4}-\d\d-\d\d$/.test(date))throw Error('需要月度源文件、输出 ZIP 路径和有效的上海公示日期');
 const d=JSON.parse(fs.readFileSync(src,'utf8')),month=d.month,asOf=d.imports?.[0]?.as_of;
 if(!month||!asOf||!asOf.startsWith(month+'-')||asOf>date||!d.imports[0].created_at||!d.meetings||!d.items)throw Error('底表、日期或口径不全');
 if(Date.parse(date)-Date.parse(asOf)>86400000||month!==date.slice(0,7))throw Error('当月数据未更新至昨日，不能作为今天的公示');
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--disable-dev-shm-usage']});
 try{
  const page=await browser.newPage({timezoneId:'Asia/Shanghai',acceptDownloads:true});
  await page.route(/^https?:/,r=>r.abort());
  for(const name of ['december-targets','city-report-december','core','manager-directory','quality-feed','quality-rules','quality','benchmark-board','met-house-feedback','send-package','company-week-plan','dec14-sections','dec14-review','dec21-review','daily-copy','daily-model','daily-poster','daily-extra','daily-bundle'])
   await page.addScriptTag({path:path.join(__dirname,'..','operations',name+'.js')});
  // Keep this export offline, including any poster assigned to this cutoff.
  const poster=await page.evaluate(()=>WBDailyBundle.feedbackPoster);
  const posterData=poster.asOf===asOf?fs.readFileSync(path.join(__dirname,'..',poster.path),'base64'):null;
  const report=await page.evaluate(async({d,month,today,posterData})=>{
   const stores=WBModel.storeCatalog.filter(s=>s.ownerApplicable!==false),regions=[...new Set(stores.map(s=>s.region))];
   const views=[{scope:'company',name:'上海全司'},...regions.map(region=>({scope:'region',region,name:region}))];
   const houses=WBModel.active(d.housing);
   if(!stores.every(s=>d.housing.some(h=>WBModel.canonicalStore(h['门店'])===s.store))||!houses.length||houses.some(h=>!h['房源新增时间']||!h['维护人姓名']||!h['房源编号']))throw Error('门店、维护人或挂牌明细不完整，请在有权限的环境中读取最新底表');
   const models=[];
   const {blob,manifest}=await WBDailyBundle.build({d,month,stores,views,readerRole:'project',assertCurrent(){},
    loadPoster:()=>Uint8Array.from(atob(posterData),c=>c.charCodeAt(0)),getModel:v=>{
    const model=WBDailyBrief.make(d,v,{month,today,private:true});
    if(!model.hasListing||v.scope==='store'&&model.items.length!==model.m.opps)throw Error(v.name+'挂牌与机会房源数不一致');
    models.push(model);return model;
   }});
   const c=models[0], shops=models.filter(x=>x.scope==='store'),sum=k=>shops.reduce((n,x)=>n+(x.m[k]||0),0);
   for(const key of ['met','times','opps','stock','am','bm'])if(sum(key)!==c.m[key])throw Error('门店汇总不符 '+key);
   if(c.m.week!=null&&shops.every(x=>x.m.week!=null)&&sum('week')!==c.m.week)throw Error('门店周目标汇总不符');
   window.payload=blob;
   return {count:manifest.scopeCount,asOf:c.asOf,weekStart:c.weekStart,weekEnd:c.weekEnd,weekPlan:c.planConfirmed,focus:c.focus,summary:c.m,alerts:c.alerts,quality:c.qualityText,reportAsOf:c.reportAsOf,bytes:blob.size};
  },{d,month,today:date,posterData});
  const download=page.waitForEvent('download');
  await page.evaluate(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(window.payload);a.download='daily.zip';a.click();});
  await (await download).saveAs(path.resolve(out));fs.chmodSync(out,0o600);
  console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exitCode=1;});
