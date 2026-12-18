/* 2026-12-18 08:02导出：上海21家门店报告送出累计484份、12月213份，6份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":1,"D组":3}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":4}],["花木大区","浦东别墅旗舰店",{"A组":11,"B组":10,"C组":20,"D组":6}],["花木大区","碧云店",{"A组":2,"B组":2,"C组":1}],["陆家嘴大区","星河湾店",{"A组":2,"B组":5,"C组":4,"D组":6}],["陆家嘴大区","陆家嘴旗舰店",{"A组":6,"C组":10,"D组":9,"E组":2}],["陆家嘴大区","陆家嘴滨江店",{"A组":9,"B组":14,"C组":16,"D组":3}],["陆家嘴大区","陆家嘴金融中心店",{"A组":4,"B组":1,"C组":6,"D组":2}],["陆家嘴大区","顶级豪宅部",{"A组":5,"B组":2,"C组":17,"D组":18}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":4,"C组":6,"D组":9}],["徐汇大区","尚海湾店",{"A组":3,"B组":9,"C组":1,"D组":15}],["徐汇大区","徐汇一店",{"A组":23,"B组":4,"C组":7}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":2,"D组":4}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":4,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":8,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":9,"C组":4,"D组":17}],["滨江古北大区","长宁古北店",{"A组":2,"C组":3,"D组":5}],["黄浦大区","复兴香园店",{"A组":18,"B组":4,"C组":6,"D组":13}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":4,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":10,"B组":13,"C组":14,"D组":15}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("012b4d7ea72e:3;012c53b9386d:2;03920a2232a3:7;0432f39a7ec0:1;068ecab9aede:3;06bd53f26062:2;08cac9586630:1;0cbe8db1cf6d:2;0d6d7fafcfce:1;0e0e3f3f6dd1:2;0ef57c043d8e:1;105cb1b160c4:4;120ce5c1d633:1;157c534a63c4:1;165b7181cfb3:1;167425e9ea1e:1;1cc382cd15f6:10;1d02b3cc6770:1;1d3655fbf6c4:2;1e4c0b3fbad7:4;21466fb40053:1;2440bf127ab9:5;2603c162cdd4:1;2639b3590b99:10;27916129ed6e:2;27f48ed1826c:2;2b62029b2bb6:9;2b9e20d7c958:1;2c33e174de5c:1;2c3cb83c2356:2;2dce7b0e4217:1;302d7e1e3ef0:1;33539b58172c:4;340edb440e34:2;368e5a7aaa80:6;37374fe85bb2:3;38b88a363fb4:5;3a5b299e2238:4;3ae18bd69534:1;3b119f12d8e7:4;43de17967b55:2;45220392cc87:1;46380c6a1da4:1;4758ae74e72a:3;47a4950bea58:7;485a5ec6dc21:5;4a0601d4e6a5:1;4b991f6192a2:3;4d8189da6f65:1;4dcdd55c00d0:4;4eae1dde5a09:2;4f93db9c7c5c:1;5023ab09c6cd:8;5059d93fae51:4;53010cb5358d:2;533676167648:8;53736996f078:2;53b31c6adcaf:1;541cf9e8fc9a:2;5488c0ff1069:3;5c5e845cae0f:2;5daccbddca28:2;5ebb2e5359fe:2;607be06c9345:2;627e4c06349e:1;640481a92dee:1;645e0fb2105a:1;6905212c35fa:1;6bca37b8254c:1;6c71272dad9a:2;6c79ab2267dc:3;6d44839748b3:3;6fdc66dbb03b:1;702a6748f28a:1;71625572e2c6:2;71708c2736f3:4;72e79c634bc1:1;7508f09feff4:2;75d732b13877:2;767999105378:2;77278ffdfbf4:1;79507ad9edad:1;7a1801d01996:3;7b5d5ecb92c7:3;7c12fc9e1826:1;7c807c918a5e:5;7c93876876bd:3;7cae96c1267f:3;7d365a380d70:7;7e1d00673a97:2;838bcff81919:2;83e92efe7bbd:2;84f611e17b8d:2;879a83d4fce8:4;89c191697df1:1;8bacf4d1f9df:2;8bdab1f5634a:1;8e589b953dc1:7;8f1c7cc09828:1;905cd43a96c6:1;90f44ed2b9fd:4;91bc744002e8:2;94031509515d:1;9683fffe58ab:2;96cca9452f23:3;99c0214572b4:2;9c7d1e13169c:4;9ced5012155a:2;a2026c4b5852:1;a2f3762b59f8:4;a5b19fbea7f4:2;a6743f152a10:2;a6939e8e3a17:1;a8225501234b:1;a8c50d06cf0d:5;a92e7e929e8c:2;a9544fb6c8d8:6;aaf1ffb662e1:1;ac0ca1763dc4:7;adabae9d0c4e:3;afbf1e39dc3c:8;b24bf6e2e6ea:2;b4a8f6c0bb77:1;b54d98661bc1:2;b8db41c172e7:9;b92e681dd745:1;bd0e4697655c:3;bd5417c97c38:2;bfe5ef7e0cbe:3;bff4bdd42b88:1;c024d97b3e53:1;c02d5852ad6d:1;c0797d54dcc5:1;c1b7d8d28468:1;c1f0eeeaa59b:2;c216fc5faa72:1;c27714e81a23:2;c3d4ca8328cd:2;c4d178fdccf0:3;c5a478720a75:1;c6306232186a:1;c688e8538393:8;c71bae72013d:5;c7db4d64e856:7;c8fba34c9ea2:2;cd3f3661bd6f:1;ce018a8169f1:3;d0a6bde64f75:2;d1c8277f7c7e:1;d1cd8cd706c6:3;d34bb4de1b2b:5;d4b8b349f507:2;d66d8abc0b8b:3;d6f656dbe921:2;d84993040fa5:2;dc20f1840f18:6;dc332a07e071:3;de71c9bacfb8:2;e018231928d5:5;e0f8f830f177:2;e2933236383b:6;e371b2abef10:3;e37e348a5463:1;e78f27ed1d7b:2;e89989b9877c:1;e98f9bf657c6:4;eaa985900360:1;eeb2f9e986cb:2;f022a51dfb10:1;f13d2077a925:1;f25dff7b0990:3;f503831fda08:1;f60daea8e7ea:5;f6f000d33a65:2;f7320c4858cc:2;f78969137df7:1;f8203176a0d2:5;f86345e0b01b:8;fb947de09bc7:4".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-18',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":3,"Hmall旗舰店":6,"仁恒河滨城店":3,"嘉御庭公馆店":14,"复兴香园店":17,"尚海湾店":13,"徐汇一店":18,"徐汇滨江店":7,"御翠园店":7,"新天地一店":2,"新天地二店":2,"星河湾店":11,"浦东别墅旗舰店":11,"碧云店":3,"融创滨江壹号院店":9,"长宁古北店":6,"陆家嘴旗舰店":13,"陆家嘴滨江店":18,"陆家嘴金融中心店":2,"顶级豪宅部":11,"黄浦滨江店":37});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-17', exportedAt='2026-12-18T08:02:00+08:00';
  const subtitle='城市报告累计送出截至12月17日（12月18日08:02导出）';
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
