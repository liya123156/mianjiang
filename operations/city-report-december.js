/* 2026-12-14 08:02导出：上海21家门店报告送出累计447份、12月176份，5份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":1,"D组":3}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":4}],["花木大区","浦东别墅旗舰店",{"A组":11,"B组":10,"C组":19,"D组":6}],["花木大区","碧云店",{"A组":1,"B组":2,"C组":1}],["陆家嘴大区","星河湾店",{"A组":2,"B组":5,"C组":4,"D组":6}],["陆家嘴大区","陆家嘴旗舰店",{"A组":5,"C组":10,"D组":9,"E组":1}],["陆家嘴大区","陆家嘴滨江店",{"A组":9,"B组":13,"C组":15,"D组":3}],["陆家嘴大区","陆家嘴金融中心店",{"A组":4,"B组":1,"C组":6,"D组":2}],["陆家嘴大区","顶级豪宅部",{"A组":4,"B组":2,"C组":15,"D组":18}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":3,"C组":6,"D组":9}],["徐汇大区","尚海湾店",{"A组":2,"B组":7,"C组":1,"D组":14}],["徐汇大区","徐汇一店",{"A组":21,"B组":4,"C组":7}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":2,"D组":4}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":3,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":8,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":8,"C组":4,"D组":15}],["滨江古北大区","长宁古北店",{"A组":2,"C组":3,"D组":4}],["黄浦大区","复兴香园店",{"A组":18,"B组":3,"C组":6,"D组":12}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":3,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":10,"B组":12,"C组":13,"D组":4}]];
    const byStore=new Map(),byRegion=new Map();let total=0;
  const normalize=s=>String(s||'').normalize('NFKC').replace(/\s/g,'').toUpperCase();
  // 总部到店的累计派发数来自上海城市报告配发表，与顾客累计送出数分别记录。
  const allocatedToStore=new Map(Object.entries({
    '陆家嘴滨江店':60,'陆家嘴金融中心店':60,'陆家嘴旗舰店':60,'星河湾店':70,'顶级豪宅部':50,
    '碧云店':70,'仁恒河滨城店':60,'御翠园店':70,'浦东别墅旗舰店':50,
    '新天地一店':60,'新天地二店':60,'复兴香园店':70,'黄浦滨江店':60,
    '尚海湾店':60,'徐汇滨江店':70,'嘉御庭公馆店':60,'徐汇一店':30,
    '长宁古北店':60,'融创滨江壹号院店':60,'Hmall旗舰店':30,'Hmall中心店':30
  }).map(([store,n])=>[normalize(store),n]));
  function headerForStore(store){
    if(!store)return '城市报告';
    const n=allocatedToStore.get(normalize(store));
    return '城市报告（派发数量总数：'+(n==null?'暂无数据':n+'份')+'）';
  }
  const teamCode=(store,group)=>{const name=normalize(group),prefix=normalize(store);return name.startsWith(prefix)?name.slice(prefix.length):name;};
  for(const [region,store,groups] of rows){
    const amounts=Object.values(groups),count=amounts.reduce((a,b)=>a+b,0);
    byStore.set(store,{region,groups,count});byRegion.set(region,(byRegion.get(region)||0)+count);total+=count;
  }
  // Only match existing rows; never enumerate advisors from the city report.
  const advisorCounts=Object.freeze(Object.fromEntries("001b9892f7ae:1;032f063d3fb8:1;04052f433aaf:4;04d886c5c40f:2;06589da58683:1;068c43bd9e3c:1;06d2e34caf19:1;09dc72f40542:1;0ae8fda78988:2;0e8bcc0d32d9:1;0fcddd8658e7:1;0fd3ac173f45:3;13e2097070fa:1;15a5edf5a803:1;16624035668b:2;1b1e1d8e05c5:2;1b959db2299e:1;1e0db48da9a5:3;1e1ed60f6da9:8;207c4de14222:4;215252df7ffb:2;243422a1a251:7;269dd0bf91e6:2;274025c9a194:2;282b00ecda6d:2;2929704ab59e:6;2a0dc177c366:7;2a7c98c336ca:2;2a9f23501741:2;2aaf3ab1c119:2;2b1b9c091fd8:1;2bd520e5ab81:5;2c12469e044d:1;32f59470e7f5:1;368732214b7b:3;37809f189b43:1;37b877fdbe75:4;3a79508427f4:1;3cc3c59fb674:1;3d18ac7d351c:2;4006d74ac7c5:1;40ee67cfee10:3;42a1a13318b4:3;43a56beb82d2:1;443ca0cd3982:1;44c5ce8b2454:1;45bbbe1270c1:2;45bd786b200e:5;4995ba946ddc:1;4ade67f513a6:1;4b43e6d581a4:2;4ca6010e102d:1;4cbdee42b51c:2;4d7c926bd144:3;4fca10366d0b:9;51d3af4e603c:3;533c7896a6ff:3;54676e14673e:1;550a1a7e2004:3;55da60325cd6:2;56e44f02abe4:2;58b4d13ab466:1;5c4d99ba6105:1;5f35595d1cbc:2;60cdedbf26d2:8;61e6a2a276be:2;62173bfeebde:1;640813093169:1;6486eddcef2b:1;64b1b1b06e84:1;64f4974f662d:2;651a1e8bfb5c:1;65899d263231:1;663d2ac0952d:4;6901d590614c:6;6bbd639e3bdf:2;6cbcadee1a06:5;6d262957cf6c:4;6db27f898abd:2;7039f94968ed:1;706902d56f91:3;70ceea48c1cb:1;7352587bdf7f:3;73f8dfe36a93:1;750f453ae8b9:5;7622904f303f:1;7633f07a0583:2;7892fd19d8d9:1;78bc43be905f:1;798e037bff36:1;7a0542c3e32e:1;7a534f5c77ff:2;7b2caa5d579f:2;7b3522a7a507:2;7c0ea547f4af:8;7dd2440c5129:5;7f64e01ea828:8;7fde936ed846:3;841c24185584:6;88f755173fed:2;890d79c3e65c:1;899ae9e4fc59:7;8d183ae4f69f:8;8dbb013c8a42:2;8fd9bfee3aab:3;8fe204bdd275:1;9103d9600c4e:7;919fcdee4eae:2;9344ee75e515:1;9607c8fb0ccd:1;99ace82e2eed:2;9a36980159bb:4;9a3bf459c0bd:3;9bb987692657:3;9edbc2bf0dca:3;9ef43cb567e1:1;9f62739edac7:6;9fb623800373:5;a5189256ad5b:1;a628cf730d52:5;a658500cac41:1;a7eb0182ff1b:2;aabb499fa695:5;aaec8f418126:1;aba721ef9f80:2;ae086882b273:1;af20c699160a:1;af2fce661853:2;b1739a7bdbdc:2;b338a376a9a8:2;b3a34115b7ce:2;b52f2ea51863:1;b933219d7b52:3;bad899f939ad:1;bc4ccf26385a:4;bfc36c702ae1:6;c16578ff810a:2;c215b4170e4d:3;c48cd0c5cecf:2;c495b8ff42c4:2;c5b8ed511177:3;c80875926117:2;ca6e449c3aa7:1;cf03b27ba707:1;d04cdfadcfb1:5;d251ca2e4f78:1;d36dd7dfa1df:2;d481d4138075:2;d5da35bda251:1;d7630a812a39:2;d9caac407f87:2;da41d23ee91a:1;df5756d02d8d:2;e4de6b973426:1;e5887bd8feb7:1;e78c1b682b21:1;e829f7dd90bb:6;e835742d9824:2;e85866ee1402:1;ea9e1ce7c69e:4;ede9c73276a4:6;ee93228e9a29:4;f208990c15f5:1;f2c77a052451:4;f4cc3e2e479d:1;f4cc7347dedb:5;f553d83ee2df:4;f6c0f2904c8e:2;f78981fd4be7:2;f7898314a7c7:2;f7d372774f98:1;f8690b757029:1;f8a031f82da7:1;f8c1bba1f76d:7;fc085dbe8633:4;fec3d014281e:1".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
    const digestCache=new Map();
  const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  // SHA-256, run synchronously because the on-screen table and clipboard share a synchronous model.
  function sha256(key){
    if(digestCache.has(key))return digestCache.get(key);
    const raw=new TextEncoder().encode(key),buf=new Uint8Array((raw.length+72)&~63),view=new DataView(buf.buffer),w=new Uint32Array(64);
    const h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]),rot=(x,n)=>(x>>>n)|(x<<(32-n));
    buf.set(raw);buf[raw.length]=128;view.setUint32(buf.length-4,raw.length*8);
    for(let i=0;i<buf.length;i+=64){
      for(let j=0;j<16;j++)w[j]=view.getUint32(i+j*4);
      for(let j=16;j<64;j++){const x=w[j-15],y=w[j-2];w[j]=w[j-16]+(rot(x,7)^rot(x,18)^(x>>>3))+w[j-7]+(rot(y,17)^rot(y,19)^(y>>>10));}
      let [a,b,c,d,e,f,g,k]=h;
      for(let j=0;j<64;j++){const t=k+(rot(e,6)^rot(e,11)^rot(e,25))+((e&f)^((~e)&g))+K[j]+w[j],u=(rot(a,2)^rot(a,13)^rot(a,22))+((a&b)^(a&c)^(b&c));k=g;g=f;f=e;e=(d+t)>>>0;d=c;c=b;b=a;a=(t+u)>>>0;}
      [a,b,c,d,e,f,g,k].forEach((x,j)=>{h[j]+=x;});
    }
    const result=Array.from(h,n=>n.toString(16).padStart(8,'0')).join('');digestCache.set(key,result);return result;
  }
  function count(level,row){
    if(level==='company')return total;
    if(level==='region')return byRegion.get(row.region)??0;
    const record=byStore.get(row.store);if(level==='store')return record?.count??0;
    if(level==='group')return record?.groups[teamCode(row.store,row.group)]??0;
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-14',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":2,"Hmall旗舰店":6,"仁恒河滨城店":3,"嘉御庭公馆店":13,"复兴香园店":15,"尚海湾店":9,"徐汇一店":16,"徐汇滨江店":7,"御翠园店":7,"新天地一店":2,"新天地二店":1,"星河湾店":11,"浦东别墅旗舰店":10,"碧云店":2,"融创滨江壹号院店":6,"长宁古北店":5,"陆家嘴旗舰店":11,"陆家嘴滨江店":16,"陆家嘴金融中心店":2,"顶级豪宅部":8,"黄浦滨江店":24});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-13', exportedAt='2026-12-14T08:02:00+08:00';
  const subtitle='城市报告累计送出截至12月13日（12月14日08:02导出）';
  function note(scope={}){
    const n=s=>byStore.get(s)?.count??0;
    if(scope.store){
      const str='12月已送出'+(monthCounts[scope.store]??0)+'份。';
      return str;
    }
    if(!scope.region)return '上海21家门店累计送出'+total+'份（上海报告），其中12月送出'+sentSinceDecember+'份。徐汇一店'+n('徐汇一店')+'份、Hmall旗舰店'+n('Hmall旗舰店')+'份、Hmall中心店'+n('Hmall中心店')+'份计入报告送出，不计入在售业主面见范围。';
    const monthTotal=rows.filter(([r])=>r===scope.region).reduce((s,[,st])=>s+(monthCounts[st]??0),0);
    const start='本大区12月已送出'+monthTotal+'份。';
    if(scope.region==='徐汇大区')return start+'累计送出含徐汇一店'+n('徐汇一店')+'份，该店不计入在售业主面见范围。';
    if(scope.region==='滨江古北大区')return start+'累计送出含Hmall旗舰店'+n('Hmall旗舰店')+'份、Hmall中心店'+n('Hmall中心店')+'份，这2家门店不计入在售业主面见范围。';
    
    return start;
  }
  root.WBCityReportDecember=Object.freeze({month:'2026-12',date:lastSendDate,exportedAt,subtitle,monthSentTotal:sentSinceDecember,count,note,headerForStore});
})(typeof window!=='undefined'?window:globalThis);
