/* Public-facing copy uses aggregates only. The same ranked observations drive the chart and the group message. */
(function(root){
  'use strict';
  const num=Number.isFinite;
  const pct=(part,total)=>Number((100*part/total).toFixed(2))+'%';
  const fmt=n=>Number(n.toFixed(2));
  const gap=(goal,actual)=>num(goal)&&num(actual)?Math.max(goal-actual,0):null;
  const gain=n=>n<0?'净减'+(-n)+'套':'净增'+n+'套';
  const join=(xs,sep='，')=>xs.filter(Boolean).join(sep);
  const lines=(...xs)=>join(xs,'\n');
  const count=(value,unit='套')=>num(value)?value+unit:'待更新';
  const clean=s=>String(s??'').replace(/[\r\n\t*\\]/g,'').trim();
  const date=s=>/^\d{4}-\d\d-\d\d$/.test(s)?Number(s.slice(5,7))+'月'+Number(s.slice(8))+'日':'';
  const fullName=r=>r.level==='group'&&!r.name.startsWith(r.store||'')?r.store+r.name:r.name;
  const sum=(rows,key)=>rows.length&&rows.every(r=>num(r[key]))?rows.reduce((n,r)=>n+r[key],0):null;
  const sorted=(rows,k)=>rows.filter(r=>num(r[k])).sort((a,b)=>b[k]-a[k]);
  const progress=(label,goal,met,times)=>label+'｜'+join(['月目标'+(num(goal)?goal+'套':'待设置'),'已见'+count(met),num(times)&&'累计'+times+'次',goal>0&&num(met)&&'达成'+pct(met,goal)]);
  function qualitySummary(x){
    const q=x.quality, n=x.m.met, done=x.feedback, harvest=x.harvest;
    if(n===0)return '本月尚无已见房源';
    if(done===0)return '本月已见房源暂无反馈记录';
    if(!q&&!num(done)&&!num(harvest))return '面见反馈待同步';
    const labels={M:'了解了出售动机或心态',P:'明确了价格或交易条件',E:'取得钥匙或委托',V:'明确了看房条件',C:'核实了房源情况',O:'发现其他需求',R:'有关系维护或客户沟通的收获'};
    const featured=Object.keys(labels).filter(k=>q?.[k]>0).slice(0,2);
    const parts=featured.map(k=>q[k]+'套'+labels[k]);
    const title=join([num(done)&&(done===n?n+'套均有反馈':done+'套有反馈'),num(harvest)&&harvest>0&&harvest+'套有明确收获']);
    const detail=join(parts);
    if(parts.length===1&&num(done)&&q[featured[0]]===harvest)return join([done===n?n+'套均有反馈':done+'套有反馈',detail,done>harvest&&'另'+(done-harvest)+'套未写明具体收获']);
    const rest=!parts.length&&(harvest===0?'现有记录中尚未体现具体收获':'');
    return join([title,detail||rest])||'面见反馈待同步';
  }
  function monthNote(x){
    const {asOf,m}=x;
    if(!date(asOf)||!(m.target>0)||!num(m.met))return '';
    const d=new Date(asOf+'T00:00:00Z'), end=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
    const elapsed=d.getUTCDate()/end, diff=fmt(100*(m.met/m.target-elapsed));
    const tops=[['门店TOP',m.am,m.ta],['户型TOP',m.bm,m.tb]].filter(r=>num(r[1])&&r[2]>0).sort((a,b)=>a[1]/a[2]-b[1]/b[2]);
    const lag=tops.find(t=>t[1]/t[2]<elapsed&&t[1]/t[2]<m.met/m.target);
    const note=diff===0?'全盘与时间进度持平':'全盘'+(diff>0?'领先':'落后')+Math.abs(diff)+'个百分点';
    return join(['本月时间进度'+pct(d.getUTCDate(),end),note,lag&&lag[0]+'月目标达成'+pct(lag[1],lag[2])]);
  }
  function weekLine(x,actual){
    const {week}=x.m;
    const target=num(week)?'净增'+week+'套':'待设置';
    const result=num(actual)?gain(actual):'待更新';
    const rate=num(actual)&&week>0?'（达成'+pct(actual,week)+'）':'';
    return '本周目标｜'+target+'　　本周进度｜'+result+rate;
  }
  // Collect evidence before ranking. Unknowns never qualify as 0, and an appointment is not a result.
  function targetLine(label,target,done,weekly=false){
    const goal=(weekly?'目标':'月目标')+(num(target)?count(target):'待确认');
    const actual=!num(done)?'进度待更新':done<0?'较周初减少'+count(-done):(weekly?'已完成':'已面见')+count(done);
    return label+'｜'+join([goal,actual,num(done)&&target>0&&'达成率'+pct(done,target)]);
  }
  function monthlyLeaders(stores){
    const eligible=stores.filter(s=>s.astock>0&&s.am>0).sort((a,b)=>b.am/b.astock-a.am/a.astock||b.met-a.met);
    if(!eligible.length)return '';
    const best=eligible[0],leaders=eligible.filter(s=>s.am*best.astock===best.am*s.astock);
    const result=leaders.map(s=>s.name+'已面见'+count(s.met)).join('，');
    const tie=leaders.length>1;
    return result+'，'+(tie?(leaders.length===2?'两店':leaders.length+'家店'):'')+'门店TOP面见率'+(tie?'均达':'达')+pct(best.am,best.astock)+'，'+(tie?'并列':'')+'全司第一！';
  }
  function distribution(x){
    const {stores,m,curMonth}=x;
    if(!(m.dec>0)||sum(stores,'dec')!==m.dec)return '';
    // Rank all active listings from this month, including met and non-TOP houses.
    const ranked=stores.filter(s=>s.dec>0).sort((a,b)=>b.dec-a.dec);
    const cutoff=ranked[8]?.dec||1,selected=ranked.filter(s=>s.dec>=cutoff);
    // For equal counts keep the published order within the last tier, otherwise put more meetings first.
    selected.sort((a,b)=>b.dec-a.dec||(a.dec===cutoff?0:b.met-a.met));
    const byCount=new Map();
    for(const s of selected){
      if(!byCount.has(s.dec))byCount.set(s.dec,[]);
      byCount.get(s.dec).push(s.name);
    }
    const total=sum(selected,'dec');
    return lines('📍'+curMonth+'月新挂牌房源主要集中在以下门店：',
      ...Array.from(byCount,([n,names])=>'▪️'+(names.length>1?'各':'')+count(n)+'：'+names.join('、')),
      '以上'+selected.length+'家门店合计'+count(total)+'，占全司'+curMonth+'月新挂牌房源的'+pct(total,m.dec)+'！');
  }
  function publication(x){
    const {m,scope,quality:q,stores,groups,curMonth}=x;
    const company=scope==='company',region=scope==='region',store=scope==='store';
    const month=curMonth+'月',title=(company?'':x.name+'｜')+month+'聚力成交｜在售业主面见进展';
    const progress=lines('1️⃣ #面见整体进展',targetLine('全盘',m.target,m.met),targetLine('门店TOP',m.ta,m.am),
      targetLine('户型TOP',m.tb,m.bm),targetLine('本周',m.week,x.baselineOnly?null:m.gain,true));
    const outcomes=join([q?.M>0&&count(q.M)+'了解了业主出售动机',q?.P>0&&count(q.P)+'明确了价格或交易条件']);
    const qualityText=outcomes&&x.harvest>0?'本月已面见的'+count(m.met)+'房源中，'+count(x.harvest)+'有明确收获，其中'+outcomes:qualitySummary(x);
    const zero=stores.filter(s=>s.astock>0&&s.am===0).sort((a,b)=>(b.dec||0)-(a.dec||0));
    const names=zero.map(s=>s.name).join('、'),best=company&&monthlyLeaders(stores);
    const highlight=company?lines('3️⃣ #月度标杆与重点提醒',best&&'🏆 月度标杆门店',best,
      names&&'🚩 本月门店TOP仍零面见的门店',names,!best&&!names&&'门店TOP面见数据待更新'):
      region?lines('3️⃣ #各店本周进展',...stores.map(s=>targetLine(s.name,s.week,s.gain,true)),names&&'🚩 本月门店TOP仍零面见的门店',names):
      lines('3️⃣ #各组本月进展',...sorted(groups,'met').map(g=>g.name+'｜已面见'+count(g.met)+'，还有'+count(g.top)+'TOP房未面见'),
        !groups.length&&'店组进展待更新');
    const fresh=num(m.dec)&&num(m.ndec)?month+'新挂牌在售'+count(m.dec)+'，已面见'+count(m.dec-m.ndec)+
      (m.ndec>0?'，仍有'+count(m.ndec)+'未面见'+(m.monthTopUnmet>0?'，其中包含'+count(m.monthTopUnmet)+'TOP房':''):''):'';
    const opp=lines('4️⃣ #本月重点｜抓新挂牌、抓TOP房',fresh?'💣 '+fresh+'！':month+'新挂牌数据待更新',
      company?distribution(x):'门店TOP还有'+count(m.ua)+'未面见，户型TOP还有'+count(m.ub)+'未面见，去重后共'+count(m.top));
    const action=(x.holiday&&x.phase<=5?'🎄 抓住本周圣诞节拜访契机，':'')+'重点面见'+month+'新挂牌及TOP房业主，了解真实出售动机、挖掘价格空间，及时匹配意向客户，识别并加工出更多成交房！';
    const message=[company?'各位梦想合伙人，大家上午好☀️':'各位战友，大家上午好☀️',
      lines('🚀 '+title,'（截至'+date(x.asOf)+'）'),progress,lines('2️⃣ #面见质量与收获',qualityText),highlight,opp,
      lines(action,store&&'📌 送出城市报告或伴手礼后，请及时在Power系统录入'),month+'聚力成交，全力冲刺梦想目标🚀'].join('\n\n');
    const alerts=[fresh,names&&names+'本月门店TOP尚未面见',best,
      m.top>0&&'门店TOP和户型TOP去重后，还有'+count(m.top)+'未面见',progress.split('\n').pop()].filter(Boolean).slice(0,3);
    return {message,alerts,qualityText};
  }
  function compose(x){
    if(x.asOf>='2026-12-21'&&x.month==='2026-12')return publication(x);
    const {scope,m,phase=1,stores=[],groups=[],regions=[]}=x;
    const company=scope==='company', region=scope==='region', store=scope==='store';
    const cur=x.curMonth||Number(x.month?.slice(5,7)), prev=x.prevMonth||(cur===1?12:cur-1);
    const baseline=x.baselineOnly===true||!!(x.asOf&&x.weekStart&&x.asOf<x.weekStart);
    const actual=baseline?null:m.gain, left=m.week>0?(baseline?m.week:gap(m.week,actual)):null;
    const period=baseline?'上周':'本周', key=baseline?'prior':'gain', recent=m[key];
    const start=baseline||phase<=2, late=!baseline&&phase>=5;
    const focus=clean(x.focus)||'重点房源', wantsQuality=/质量|动机|心态|价格|委托|收获/.test(focus);
    const title=company?'上海全司':x.name;
    const weekly=weekLine(x,actual), monthly=monthNote(x), qualityText=qualitySummary(x);
    const alerts=[], candidates=[];
    function offer(rank,kind,text){
      if(text&&([...text].length<=46||(company&&kind==='zero')))candidates.push({rank,kind,text});
    }
    const decemberCompany=company&&x.month==='2026-12';
    const change=date(x.previousAsOf)&&x.previousAsOf<x.asOf&&x.previousAsOf.slice(0,7)===x.month&&num(m.delta);
    const newData=change&&num(m.newTop)&&num(m.newFresh)&&x.hasListing;
    const comparison=change?'月累计较'+date(x.previousAsOf)+gain(m.delta):'';
    const mix=newData?join(['新增面见TOP '+m.newTop+'套','新挂牌'+m.newFresh+'套','两类可重叠']):'';
    const direction=decemberCompany?'':change&&m.delta>0&&m.newTop===0?'新增面见中没有TOP房源':
      newData&&m.delta>0&&m.newFresh===0?'近期新挂牌暂无新增面见':mix;
    if(change&&direction)offer(m.delta>0&&(m.newTop===0||m.newFresh===0)?110:phase===3?103:75,'change',join([comparison,direction]));
    if(change&&m.delta<0)offer(108,'change',comparison+'，请留意在售房源变化');
    if(monthly)offer(company?87:58,'pace',monthly);
    if(num(actual)&&m.week>0){
      const startTime=Date.parse(x.weekStart),endTime=Date.parse(x.weekEnd),elapsed=Date.parse(x.asOf)-startTime+86400000;
      const days=(endTime-startTime+86400000)/86400000;
      const pace=days>0&&elapsed>0&&elapsed<=days*86400000?elapsed/(days*86400000):null;
      if(!left)offer(104,'weekly','本周'+gain(actual)+'，已达周目标'+(actual>m.week?'，超出'+(actual-m.week)+'套':''));
      else offer(late?109:actual<0?106:phase===4?97:69,'weekly',join(['本周'+gain(actual),'距净增'+m.week+'套还差'+left+'套',num(pace)&&actual/m.week<pace&&'低于本周时间进度']));
    }
    const past=baseline&&num(m.prior)?join([m.priorRevisits>0&&'复见'+m.priorRevisits+'次',gain(m.prior)]):'';
    if(past)offer(m.prior<=0?78:42,'weekly','上周'+past+(m.week>0?'，本周目标净增'+m.week+'套':''));
    if(m.met>0&&num(x.harvest)&&num(x.feedback)){
      const concerns=x.feedback>0&&x.harvest*3<x.feedback;
      const delta=gap(x.feedback,x.harvest);
      const line=concerns?x.feedback+'套有反馈，其中'+delta+'套未写明具体收获':qualityText;
      offer(wantsQuality?105:concerns?86:49,'quality',line);
    }
    const service=[];
    if(/报告/.test(focus)&&num(m.sent)){
      const as=date(x.reportAsOf);
      service.push((as?'截至'+as+'，':'')+'城市报告'+(num(x.assigned)?'派发'+x.assigned+'份，':'')+'累计送出'+m.sent+'份');
    }
    if(/礼物|伴手礼|感性/.test(focus)&&num(m.gift)&&m.met>0)service.push('本月面见送礼'+m.gift+'套，覆盖率'+pct(m.gift,m.met));
    for(const v of service)offer(101,'service',v);

    // Baseline uses last week's net; as soon as the new week has an import, use this week only.
    const rows=store?groups:stores;
    const leaders=sorted(rows,key).filter(r=>r[key]>0);
    const best=leaders[0], leadersSame=best?leaders.filter(r=>r[key]===best[key]):[];
    const active=rows.filter(r=>r.stock>0);
    const noGain=active.filter(r=>r[key]===0&&(baseline||r.week!==0));
    const zeroGroups=groups.filter(r=>r.stock>0&&r.met===0);
    const groupTotal=sum(zeroGroups,'stock');
    const praises=[],warnings=[];
    const open=company?'各位梦想合伙人，大家上午好☀️':'各位战友，大家上午好☀️';
    const intro=[];
    if(!baseline&&m.week>0&&num(actual)&&actual>=m.week)intro.push('本周已'+gain(actual)+'，完成周目标👏');
    else if(store&&m.met>0&&m.topMet===m.met)intro.push('本月已见的'+m.met+'套全部是TOP👏');
    else if(num(recent)&&recent>0)intro.push(period+gain(recent)+'👏');
    else if(!baseline&&change&&m.delta>0)intro.push('月累计较'+date(x.previousAsOf)+'多见'+m.delta+'套👏');
    else if(m.am>0||m.bm>0)intro.push('本月'+join([m.am>0&&'已见门店TOP '+m.am+'套',m.bm>0&&'户型TOP '+m.bm+'套'])+'👏');
    if(start&&m.week>0&&!num(actual))intro.push('本周一起挑战净增'+m.week+'套！');
    if(!intro.length)intro.push('一起关注本周的面见机会');
    if(store){
      const seen=sorted(groups,'met').filter(r=>r.met>0);
      for(const r of seen){
        const win=join(['本月已见'+r.met+'套',num(r.times)&&'累计'+r.times+'次',r.gain>0&&!baseline&&'本周'+gain(r.gain),r.top>0&&'另有'+r.top+'套TOP未见']);
        praises.push('👏 '+r.name+'｜'+win);
      }
      if(zeroGroups.length){
        const blocking=zeroGroups.map(r=>r.name).join('、')+'｜'+join(['在售'+groupTotal+'套','本月已见0套',sum(zeroGroups,'top')>0&&sum(zeroGroups,'top')+'套TOP未见']);
        warnings.push('🚩 '+blocking);offer(94,'zero',blocking);
      }
      if(m.ndec>0&&x.hasListing){
        const concentrated=groups.find(r=>r.ndec===m.ndec);
        if(concentrated)offer(88,'concentration',join([concentrated.name+(concentrated.top>0?'有'+concentrated.top+'套TOP未见':''),'全店'+cur+'月挂牌未见的'+m.ndec+'套均在该组']));
      }
      if(past&&m.prior<=0)warnings.push('上周全店'+past);
      if(!baseline){
        const improved=sorted(groups,'delta').filter(r=>r.delta>0);
        if(change&&improved.length){
          const raised=improved.slice(0,2).map(r=>r.name+gain(r.delta)).join('、');
          offer(phase===6?111:84,'lead','较'+date(x.previousAsOf)+'，'+raised);
        }
        if(m.visitsWeek>0&&actual===0)offer(96,'visits','本周已面见'+m.visitsWeek+'次，月累计面见套数未增加');
      }
    }else{
      if(best){
        const winners=leadersSame.slice(0,2).map(r=>r.name).join('、')+(leadersSame.length>2?'等'+leadersSame.length+'家店':'');
        const only=leadersSame.length===1, allKnown=active.every(r=>num(r[key]));
        const place=only&&allKnown?(company?'全司净增最多':'大区净增最多'):'';
        const leader=winners+period+(only?'':'各')+gain(best[key]);
        praises.push('🏆 '+join([leader,place]));
        offer(72,'lead',join([leader,place]));
      }
      const levelRows=company?regions:groups;
      const other=sorted(levelRows,key).find(r=>r[key]>0);
      if(other){
        const stat=fullName(other)+period+gain(other[key]);
        praises.push('👏 '+stat);
        offer(65,'lead',stat);
      }
      if(company&&noGain.length){
        const names=noGain.map(r=>r.name);
        const heading=period+'净增0套（'+names.length+'家门店）';
        const rowsOfNames=[];
        for(let i=0;i<names.length;i+=4)rowsOfNames.push(names.slice(i,i+4).join('、'));
        warnings.push('🚩 '+heading+'\n'+rowsOfNames.join('\n'));
        offer(phase===2&&!baseline?99:98,'zero',heading+'｜'+names.join('、'));
      }else if(region&&noGain.length){
        const notMoving=noGain.length===active.length?active.length+'家店'+period+'净增均为0套':
          period+'净增0套｜'+noGain.slice(0,5).map(r=>r.name).join('、')+(noGain.length>5?'等'+noGain.length+'家店':'');
        if(!zeroGroups.length)warnings.push('🚩 '+notMoving);
        offer(phase===2&&!baseline?99:73,'zero',[...notMoving].length<=46?notMoving:noGain.length+'家店'+period+'净增0套');
      }
      if(!baseline&&phase===2&&leaders.length&&num(m.gain)&&active.every(r=>num(r.gain)))offer(94,'startup',active.length+'家店中有'+leaders.length+'家实现净增，'+title+gain(m.gain));
      if(!baseline&&phase>=4&&num(actual)&&m.week>0){
        // Do not confuse a sum of individual shortfalls with the region-wide gap after over-achievement.
        const completed=stores.filter(r=>r.week>0&&num(r.gain)&&r.gain>=r.week);
        const near=stores.filter(r=>r.week>0&&num(r.gain)&&r.week-r.gain===1);
        const unresolved=stores.filter(r=>r.week>0&&num(r.gain)&&r.gain<r.week)
          .sort((a,b)=>(b.week-b.gain)-(a.week-a.gain));
        const gapText=unresolved.slice(0,2).map(r=>r.name+'差'+(r.week-r.gain)+'套').join('、');
        const improving=stores.filter(r=>change&&x.previousAsOf>=x.weekStart&&r.gain>0&&num(r.delta)&&r.delta>0&&r.gain-r.delta===0);
        const turnaround=improving.length&&improving.slice(0,2).map(r=>r.name).join('、')+(improving.length>2?'等'+improving.length+'家店':'')+'本周净增由0套转正';
        const reach=near.length&&near.slice(0,3).map(r=>r.name).join('、')+(near.length>3?'等'+near.length+'家店':'')+'距周目标仅差1套';
        const success=completed.length&&completed.length+'家门店已达本周净增目标';
        const shortfall=gapText&&'距各自周目标，'+gapText;
        if(turnaround)offer(phase===6?110:95,'turnaround',turnaround);
        if(success)offer(!left||phase===7?98:80,'done',success);
        if(reach)offer(phase===7?107:81,'near',reach);
        if(shortfall)offer(phase===4||phase===5?99:76,'shortfall',shortfall);
        if(turnaround&&praises.length>0&&phase===6)praises.splice(1,1,'👏 '+turnaround);
        else if(success&&phase>=6)praises.splice(1,1,'👏 '+success);
        if(reach&&phase===7)warnings.unshift('🎯 '+reach);
        else if(!region&&shortfall&&left>0&&phase>=4&&!noGain.length)warnings.push('🚩 '+shortfall);
      }
      if(region&&zeroGroups.length){
        const byStore=new Map();
        for(const r of zeroGroups)byStore.set(r.store,[...(byStore.get(r.store)||[]),r.name]);
        const groupNames=Array.from(byStore,([store,names])=>store+names.join('、')).join('，');
        const grouped=zeroGroups.length+'个店组本月尚未面见，合计在售'+groupTotal+'套';
        warnings.push('🚩 '+grouped+(groupNames.length<=72?'\n'+groupNames:'，详见公示图'));
        offer(90,'zero',grouped);
      }
      if(company){
        const topRows=[['户型TOP','bstock','bm','tb'],['门店TOP','astock','am','ta']].sort((a,b)=>(m[a[2]]/(m[a[3]]||Infinity))-(m[b[2]]/(m[b[3]]||Infinity)));
        for(const [name,stock,met] of topRows){
          const none=stores.filter(r=>r[stock]>0&&r[met]===0);
          if(none.length)offer(88,'top',none.length+'家店本月尚未面见'+name+'，涉及'+sum(none,stock)+'套在售房源');
        }
      }
    }

    // Count new listings and older TOP separately. Do not add overlapping labels.
    const labels=x.hasListing&&num(m.nnov)&&num(m.ndec);
    const fresh=labels?m.nnov+m.ndec:null;
    const totalFresh=labels&&num(m.nov)&&num(m.dec);
    const opportunity=labels?prev+'月挂牌未见'+m.nnov+'套，'+cur+'月挂牌未见'+m.ndec+'套'+(m.ntop>0?'，其中'+m.ntop+'套为TOP':''):'';
    const missed=m.top>0?m.top+'套TOP本月未见':'';
    const strategy=[];
    const review=x.listingReview;
    let reviewText='';
    if(review){
      const total=(period,key)=>review.rows.reduce((n,r)=>n+r[period][key],0);
      const before=total('before','met'),last=total('last','met'),early=total('before','first'),first=total('last','first');
      const span=review.until===review.last?'周一':'周一至周'+['日','一','二','三','四','五','六'][new Date(review.until).getUTCDay()];
      reviewText='上上周→上周（'+span+'）新挂牌面见'+before+'→'+last+'套，本月首见'+early+'→'+first+'套';
      if(start)offer(114,'listingReview',reviewText);
    }
    if(opportunity)offer(start?89:76,'opportunity',opportunity);
    if(missed)offer(54,'opportunity',join([missed,m.ua>0&&'门店TOP '+m.ua+'套',m.ub>0&&'户型TOP '+m.ub+'套']));
    if(phase===3&&m.top>0&&num(m.topMet))offer(90,'top','本月已见'+m.met+'套中有'+m.topMet+'套TOP，另有'+m.top+'套TOP未见');
    if(company){
      if(totalFresh){
        strategy.push(prev+'月挂牌仍在售'+m.nov+'套，本月未见'+m.nnov+'套',cur+'月挂牌仍在售'+m.dec+'套，本月未见'+m.ndec+'套');
        const day=Number(x.asOf?.slice(8,10));
        if(start&&day<=20&&m.nov>0&&m.dec>0&&m.dec/m.nov>0.5)strategy.push(cur+'月前'+day+'天挂牌且仍在售的套数已达'+prev+'月的'+pct(m.dec,m.nov));
      }else if(labels)strategy.push(opportunity);
      if(fresh>0&&m.ntop>0){
        const next=decemberCompany?'。11-12月挂牌量明显上升，请大家及时通过约面见获取业主心态，了解业主挂牌原因，并识别出成交房':'，值得及时了解业主的出售动机和价格预期';
        strategy.push('这'+fresh+'套未见新挂牌中有'+m.ntop+'套TOP'+next);
      }
      else if(missed)strategy.push(missed+'，关注业主出售计划和价格预期的变化');
    }else if(region&&stores.length>=2){
      const weighted=stores.filter(r=>r.week>0&&(baseline||num(r.gain))).map(r=>({...r,remaining:baseline?r.week:gap(r.week,r.gain)}));
      const pair=sorted(weighted,'remaining').filter(r=>r.remaining>0).slice(0,2);
      if(pair.length===2&&m.week>0){
        const names=pair.map(r=>r.name).join('、'), subtotal=sum(pair,'remaining');
        const howMuch=baseline?names+'本周合计目标'+subtotal+'套，占大区周目标的'+pct(subtotal,m.week):names+'两店各自的周目标缺口合计'+subtotal+'套';
        strategy.push(howMuch);
        offer(96,'weight',howMuch);
        if(x.hasListing&&num(sum(pair,'nnov'))&&num(sum(pair,'ndec'))){
          const p=sum(pair,'nnov'),c=sum(pair,'ndec'),total=p+c,old=sum(pair,'old');
          const primary='两店'+prev+'月挂牌未见'+p+'套、'+cur+'月未见'+c+'套';
          const consequence=total<subtotal?(total?'全部见到仍差'+(subtotal-total)+'套':''):'';
          const more=old>0?'另有'+old+'套存量TOP未见':'';
          const detail=join([primary,consequence,more]);strategy.push(detail);
          if(consequence&&howMuch.length<=46&&detail.length<=46&&phase!==4&&!late)offer(95,'opportunity',detail);
        }
      }
      if(strategy.length<2&&opportunity)strategy.push(opportunity);
    }else if(store){
      if(labels){
        const allUnmet=totalFresh&&m.nnov===m.nov&&m.ndec===m.dec&&fresh>0;
        const listingText=allUnmet?prev+'月新挂牌'+m.nov+'套、'+cur+'月新挂牌'+m.dec+'套，本月均未见':opportunity;
        strategy.push(listingText+(m.ntop===0&&fresh>0?'，其中没有TOP房源':''));
        if(left>fresh&&fresh>0){
          const a=gap(m.ta,m.am), b=gap(m.tb,m.bm);
          const short='即使'+fresh+'套新挂牌全部见到，周目标仍差'+(left-fresh)+'套';
          const related=m.ntop===0&&a>0&&a===b?'门店TOP、户型TOP距月目标仍各差'+a+'套':'';
          strategy.push(join([short,related]));
          offer(100,'opportunity',join([short,related]).length<=46?join([short,related]):short);
        }
      }
      if(missed)strategy.push('🚩 '+missed+'，具体房源及维护人见图一');
    }
    if(!strategy.length&&missed)strategy.push(missed+'，值得关注业主出售计划和价格预期的变化');
    if(!strategy.length&&opportunity)strategy.push(opportunity);
    if(!x.hasListing&&/新挂牌|新出房/.test(focus))strategy.push('新挂牌数据暂不完整，未计入本次机会判断');
    if(!strategy.length)strategy.push('关注面谈后业主出售意愿、价格预期和看房条件的变化');
    if(direction&&!baseline&&(phase===3||m.newTop===0||m.newFresh===0))strategy.unshift(join([comparison,direction]));
    if(wantsQuality&&m.met>0&&num(x.feedback)&&num(x.harvest)){
      const uncertain=gap(x.feedback,x.harvest),unreported=gap(m.met,x.feedback);
      const facts=join([uncertain>0&&uncertain+'套有反馈但未说明具体收获',unreported>0&&unreported+'套尚无反馈']);
      strategy.splice(0,strategy.length,join([facts,'重点关注面谈后业主对客户出价、出售时间或看房安排的真实态度']),...strategy.slice(-1));
    }
    if(service.length)strategy.splice(0,strategy.length,...service, ...strategy.slice(-1));
    if(x.holiday){
      const action=m.ntop>0?'新挂牌中有'+m.ntop+'套TOP本月未见，'+(phase<=5?'优先约在12月25日前后面谈':'周末优先跟进未约成的业主'):
        (phase<=5?'12月25日圣诞拜访，':'周末跟进，')+(fresh>0?'优先约未见的新挂牌业主':'关注业主出售计划和价格预期的变化');
      offer(start?112:92,'opportunity',action);
      strategy.splice(0,strategy.length,start&&reviewText||opportunity,action);
    }

    const paceLine=num(m.target)&&num(m.met)?'本月已见'+m.met+'套'+(m.target>0?(m.met>=m.target?'，已达到月目标':'，月目标还差'+(m.target-m.met)+'套'):''):'月目标或进度待更新';
    offer(30,'pace',paceLine);
    offer(28,'quality',qualityText);
    offer(24,'weekly',num(m.week)?'本周目标净增'+m.week+'套，'+(num(actual)?'已'+gain(actual):'进度待更新'):'本周净增目标待设置');
    const used=new Set();
    for(const c of candidates.sort((a,b)=>b.rank-a.rank)){
      if(used.has(c.kind)||alerts.includes(c.text)||c.text.startsWith('两店')&&!used.has('weight'))continue;
      if(alerts.length>=2&&c.rank<45)break;
      used.add(c.kind);alerts.push(c.text);
      if(alerts.length===3)break;
    }
    const prevRow=x.reviewWeek?.m;
    const prevLine=prevRow&&num(prevRow.gain)?join(['上周截至'+date(x.asOf)+'｜'+gain(prevRow.gain),prevRow.week>0&&'目标'+prevRow.week+'套，达成'+pct(prevRow.gain,prevRow.week)]):'';
    const progressBlock=lines('1️⃣ #面见目标与进展｜'+(date(x.asOf)?'截至'+date(x.asOf):'数据待更新'),prevLine,weekly,progress('全盘在售',m.target,m.met,m.times),progress('门店TOP',m.ta,m.am),progress('户型TOP',m.tb,m.bm),monthly);
    const qualityBlock=lines('2️⃣ #面见质量与收获',qualityText);
    const detailBlock=lines('3️⃣ #'+(company?'面见标杆与重点提醒':region?'门店及店组进展':'各组进展'),...praises,...warnings,(!praises.length&&!warnings.length)&&(comparison||paceLine));
    const opportunityBlock=lines('4️⃣ #本周重点｜'+focus,...strategy);
    const ending=lines(store&&'📌 送出《向上向前》城市报告或感性伴手礼后，请及时在Power系统录入',
      '💜 '+(cur===12?'梦想冲刺月，':'')+(company?'多面见、多服务，帮助业主做出更合适的出售决策！':region?'期待更多店组有新突破，让每次面见都更了解业主的真实需求！':'多一次面对面的交流，就多一次了解业主真实想法的机会！'));
    const message=[lines(open,title+'｜'+join(intro,' ')),progressBlock,qualityBlock,detailBlock,opportunityBlock,ending].join('\n\n');
    return {alerts,message,qualityText};
  }
  root.WBDailyCopy=Object.freeze({compose});
})(globalThis);
