/* Weekly coverage is the change in monthly distinct properties, never a count of visits. */
(function(root){
  'use strict';
  const start='2026-12-14',end='2026-12-20',empty='—';
  const fields=['week_target','week_gain','week_rate'];
  const storeName=s=>root.WBModel?.canonicalStore?.(s)??String(s??'').trim();
  const count=x=>Number.isSafeInteger(x)&&x>=0;
  const ratio=(n,d)=>d?(100*n/d).toFixed(2)+'%':empty;

  function allocation(row){
    const plan=row?.payload??row;
    const list=plan?.allocation?.stores;
    if(plan?.periodStart!==start||plan?.periodEnd!==end||!Array.isArray(list)||!list.length)return null;
    const company={target:0,base:0},regions=new Map(),stores=new Map();
    for(const entry of list){
      const name=storeName(entry?.store),region=entry?.region;
      if(!name||!region||stores.has(name)||!count(entry.weeklyTarget)||!count(entry.monthlyMet))return null;
      const item={target:entry.weeklyTarget,base:entry.monthlyMet,region};
      stores.set(name,item);
      if(!regions.has(region))regions.set(region,{target:0,base:0});
      for(const aggregate of [company,regions.get(region)]){
        aggregate.target+=item.target;
        aggregate.base+=item.base;
      }
    }
    if(!company.target||company.target!==plan.target||company.base!==plan.calculation?.monthlyMet)return null;
    return {company,regions,stores};
  }
  function context(asOf,planRow){
    // Use the owner import date, not today's date or the report dispatch date.
    const match=String(asOf??'').match(/(?:^|[^0-9])2026(?:-|年)12(?:-|月)(1[3-9]|20)(?![0-9])/);
    if(!match)return null;
    const plan=allocation(planRow||root.WBDec14?.plan);
    return plan?{...plan,days:Number(match[1])-13}:null;
  }
  function active(asOf,planRow){return !!context(asOf,planRow);}
  function measure(row,ctx){
    if(!row||row._ownerApplicable===false)return null;
    const item=row._level==='company'?ctx.company:row._level==='region'?ctx.regions.get(row.region):
      row._level==='store'?ctx.stores.get(storeName(row.store)):null;
    if(!item||(item.region&&row.region&&item.region!==row.region))return null;
    const {target,base}=item;
    if(!ctx.days||!count(row.met))return {target,base};
    const gain=row.met-base,remaining=Math.max(0,target-gain);
    const warning=!target?'':gain===0?'zero':gain*7<target*ctx.days?'slow':'';
    return {target,base,gain,remaining,rate:ratio(gain,target),warning};
  }

  function enhance(table,asOf,planRow){
    const ctx=context(asOf,planRow);
    if(!ctx||!Array.isArray(table?.rows)||!Array.isArray(table.columns)||!Array.isArray(table.columnGroups))return table;
    const columns=table.columns.filter(c=>!fields.includes(c.key));
    const groups=table.columnGroups.filter(g=>!g.keys?.some(key=>fields.includes(key)));
    const columnAt=columns.findIndex(c=>c.key==='city_report_count');
    const groupAt=groups.findIndex(g=>g.keys?.includes('city_report_count'));
    const labels=['周目标','净增','达成率'];
    columns.splice(columnAt<0?columns.length:columnAt,0,...fields.map((key,i)=>({key,label:labels[i]})));
    groups.splice(groupAt<0?groups.length:groupAt,0,{
      label:ctx.days?'本周面见（12/14–20）':'周目标（12/14–20）',keys:[...fields],tone:'target'
    });
    const rows=table.rows.map(row=>{
      const result=measure(row,ctx);
      return {...row,week_target:result?.target??empty,week_gain:result?.gain??empty,
        week_rate:result?.rate??empty,_weekWarning:result?.warning||''};
    });
    return {...table,columns,columnGroups:groups,rows};
  }

  function message(table,asOf,planRow,scope){
    const ctx=context(asOf,planRow);
    if(!ctx||!Array.isArray(table?.rows))return '';
    const level=typeof scope==='string'?scope:scope?.scope||table.rows[0]?._level;
    const name=level==='store'?storeName(scope?.store||scope?.name):scope?.region||scope?.name;
    const selected=table.rows.filter(r=>r._level===level&&(!name||level==='company'||
      (level==='region'?r.region===name:storeName(r.store)===name)));
    if(selected.length!==1)return '';
    const row=selected[0],summary=measure(row,ctx);
    if(!summary?.target||!count(row.met))return '';
    const {target,base,gain,remaining,rate,warning}=summary;
    const lines=[`🚩 本周目标｜12月14日—20日净增${target}套，月累计从${base}套增至${base+target}套`];
    if(!ctx.days)return lines[0];
    const gap=remaining?`距周目标还差${remaining}套`:gain===target?'已达成周目标':`超出周目标${gain-target}套`;
    lines.push(`截至12月${13+ctx.days}日｜${gain<0?'净减少'+(-gain):'净增'+gain}套，达成${rate}，${gap}`);
    if(level==='store'){
      if(warning==='zero')lines.push('📌 重点提醒｜本周月累计面见套数尚无新增');
      if(warning==='slow')lines.push(`📌 重点提醒｜周目标达成率低于本周时间进度${ratio(ctx.days,7)}`);
      return lines.join('\n');
    }
    const stores=table.rows.filter(r=>r._level==='store'&&(level==='company'||row.region===r.region))
      .map(r=>({name:r.store,...measure(r,ctx)})).filter(s=>s.target&&s.gain!==undefined);
    const leaders=stores.filter(s=>!s.warning).sort((a,b)=>b.gain/b.target-a.gain/a.target||b.gain-a.gain).slice(0,3);
    const zero=stores.filter(s=>s.warning==='zero');
    const slow=stores.filter(s=>s.warning==='slow').sort((a,b)=>a.gain/a.target-b.gain/b.target);
    if(leaders.length)lines.push('🏅 本周进度标杆｜'+leaders.map(s=>`${s.name}净增${s.gain}套（${s.rate}）`).join('、'));
    if(zero.length)lines.push(`📌 本周净增为0｜${zero.length}家\n`+zero.map(s=>`${s.name}差${s.remaining}套`).join('、'));
    if(slow.length)lines.push(`📌 另有${slow.length}家低于本周时间进度${ratio(ctx.days,7)}\n`+slow.map(s=>`${s.name}差${s.remaining}套`).join('、'));
    return lines.join('\n');
  }
  root.WBDec14Progress=Object.freeze({active,enhance,message});
})(globalThis);
