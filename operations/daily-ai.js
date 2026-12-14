/* Optional, user-initiated ranking. No model output can replace a business fact. */
(function(root){
 'use strict';
 const scopes=Object.freeze({company:'全司',region:'大区',store:'门店'});
 const stale='经营提醒或数据已变化，请刷新后重新选择';
 function requestFor(model){
  const {scope,m,alerts}=model||{};
  if(!Object.hasOwn(scopes,scope)||!m||!root.WBDailyCopy?.compose)throw Error('缺少日公示数据或提醒规则，请刷新工作台');
  if(!Array.isArray(alerts)||alerts.length<2||alerts.length>3||new Set(alerts).size!==alerts.length)
   throw Error('请选择含2至3条不同经营提醒的公示');
  // Only current rule-generated candidates qualify. Do not trust edited copy.
  const verified=root.WBDailyCopy.compose(model).alerts;
  if(!alerts.every(a=>typeof a==='string'&&a.trim()&&verified.includes(a)))throw Error(stale);
  // Organization labels may include personal names. Replace the longest matches first.
  const aliases=new Map();
  for(const level of ['store','region','group']){
   let i=0;
   for(const row of model[level+'s']||[]){
    const name=row.name;
    if(name&&!aliases.has(name))aliases.set(name,({store:'门店',region:'大区',group:'店组'})[level]+(++i)+'号');
    if(row.store&&!aliases.has(row.store))aliases.set(row.store,'所属门店');
   }
  }
  if(model.name)aliases.set(model.name,scopes[scope]);
  const names=[...aliases.keys()].sort((a,b)=>b.length-a.length);
  const mask=names.length?new RegExp(names.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gu'):null;
  const lines=alerts.map(a=>mask?a.replace(mask,s=>aliases.get(s)):a);
  if(lines.some(line=>/[\r\n\t<>]|\d{7,}/.test(line)||line.length>120))throw Error('提醒包含不适合排序的内容，请检查源数据');
  const context={范围:scopes[scope]};
  const baseline=model.baselineOnly||model.asOf<model.weekStart;
  for(const [label,n] of [['月目标套数',m.target],['月已见套数',m.met],['周目标净增套数',m.week],['周实际净增套数',baseline?null:m.gain],['本周第几天',model.phase]]){
   if(Number.isSafeInteger(n)&&Math.abs(n)<1e6)context[label]=n;
  }
  return {kind:'dailyAlert',text:lines.join('\n'),context};
 }
 async function choose(model,{signal,onProgress}={}){
  const ai=root.WBReviewAI;
  if(typeof ai?.organize!=='function')throw Error('本机AI未加载，请刷新工作台。原提醒顺序保留');
  const request=requestFor(model);
  const snapshot=JSON.stringify([model.asOf,model.alerts,request]);
  const result=await ai.organize({...request,signal,onProgress});
  if(result?.method!=='local-model'||result.model!==ai.model||result.revision!==ai.revision)throw Error('未收到本机AI的有效选择，原提醒顺序保留');
  if(typeof result.text!=='string'||!/^[012]$/.test(result.text.trim())||Number(result.text)>=request.text.split('\n').length)
   throw Error('AI返回的提醒编号无效或越界，原提醒顺序保留');
  if(snapshot!==JSON.stringify([model.asOf,model.alerts,requestFor(model)]))throw Error(stale);
  return Number(result.text);
 }
 root.WBDailyAI=Object.freeze({choose});
})(typeof window==='object'?window:globalThis);
