/* 2026-12-09 08:01导出：上海21店城市报告送出，累计396份，12月131份，排除3份跨城记录。仅公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["徐汇大区","嘉御庭公馆店",{"A组":1,"B组":3,"C组":6,"D组":3}],["徐汇大区","尚海湾店",{"A组":2,"B组":7,"C组":1,"D组":14}],["徐汇大区","徐汇一店",{"A组":18,"B组":4,"C组":5}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":4,"C组":1,"D组":4}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":3,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":6,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":8,"C组":3,"D组":15}],["滨江古北大区","长宁古北店",{"A组":1,"C组":3,"D组":4}],["花木大区","仁恒河滨城店",{"A组":3,"D组":2}],["花木大区","御翠园店",{"C组":5,"F组":1}],["花木大区","浦东别墅旗舰店",{"A组":9,"B组":10,"C组":17,"D组":6}],["花木大区","碧云店",{"B组":1}],["陆家嘴大区","星河湾店",{"B组":4,"C组":3,"D组":6}],["陆家嘴大区","陆家嘴旗舰店",{"A组":4,"C组":9,"D组":9,"E组":1}],["陆家嘴大区","陆家嘴滨江店",{"A组":7,"B组":11,"C组":13,"D组":3}],["陆家嘴大区","陆家嘴金融中心店",{"A组":3,"B组":1,"C组":6,"D组":2}],["陆家嘴大区","顶级豪宅部",{"A组":4,"B组":2,"C组":15,"D组":17}],["黄浦大区","复兴香园店",{"A组":17,"B组":3,"C组":6,"D组":11}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":3,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":8,"B组":11,"C组":12,"D组":4}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("02da8c151ef9:1;02e7a7d04116:1;0312d081b557:1;0380ec2c27aa:2;03ebe292aecb:6;05e1cf97bb24:1;06b7854a0728:1;0aeaddfd3c3e:2;0b5b2a84b4a1:1;0cdece69c271:1;0e14b27e5308:4;108cc3195875:2;114407e66f33:1;115f84179401:2;12b1493dce2b:6;163ca37c0bbd:8;18d98dec35d7:3;1b05db0dc175:1;1bae9e5af0cb:8;1cc2ff6103ba:7;1ce5d15dbfaf:1;1f7379f553d9:4;1f80c18d0554:2;1feffa0c53ea:5;2589a5762075:1;273fa06f06fc:4;283657389caa:1;285111046475:1;28c76458a09c:1;2a6363a0f8d2:1;2e85b7f45c9c:1;2f1123266cda:3;317369399958:3;3372756a4970:1;344da352c17d:2;360dded91519:6;36ba60147510:2;373a267f98d7:1;37c6de3b22a8:2;39512138e288:2;3d49bf65b89e:2;3e82b861ba0a:1;41ba892f6768:2;48a5f57eeb45:2;49893f5c5187:1;4a6832019807:5;4a7e985b9522:2;4ab1d13a2f73:4;4dd8f89fa2db:1;52947a5c09b4:2;529fb6c45a59:8;56210027048b:3;56a65ecd4b8c:1;56ec3e793af5:1;59d57c8d73d9:1;5a7315f8b246:5;5c914d3871e5:1;5e136f351ca6:2;5eb55a962774:4;5ed3f562a08f:1;60edec491110:1;61e12b38f6db:2;62b85d6a8a8d:1;638915e06b5e:2;6666c2d98637:4;6a86c1463f6a:2;6b9ef3e3b2df:2;6d31a77c43e2:1;6ddf3b8390a3:2;6e198f71d832:3;6e33a9a07b7e:6;6ecfe9ab2240:3;78b55d77e779:1;79c3fdc79d3d:1;7cfbb03c8eb1:3;7d144081126e:6;7ec2e8c7f595:2;802cf414eaf5:1;805c90fda41e:5;80a87f8ed504:1;820ce589dd8f:1;87ee258b65f8:1;89324a1a28e2:2;8adff7145b05:2;8cc6fba21ada:1;8ebc0d2ecfc6:5;8f25c52f2157:1;92aed7133ee5:2;93a861b51e97:1;94924d5a581b:2;94d95c1fd96e:1;94f38ab6dd4d:4;952a771fcf6c:1;954a6ff9cf6c:3;95a90100b8ed:1;97e2c5b18c12:2;98026deef3d7:1;99e4c2d04d15:4;9b9f29599a43:5;9c2fe6fa9aec:1;9d0b41c1cf71:2;9d9cf6bb69bc:1;a0c408b06843:2;a35e048b2864:2;a5b61fcc8a91:2;a63e0727dfc7:4;a66165f6831e:1;a85e516c1635:1;aa2da896819f:2;aa968aba7b2e:1;ad1b2abd4423:1;ad26b7693ce2:2;b0f621fdc2c8:2;b12a50ff9fd5:1;b28e92cc2ab0:5;b2f0e90eca01:1;b32e158d1b85:2;b3be8eb973a3:2;b449629b4230:1;b4f5795009ec:1;b9903ccc8320:1;bb9f23b97439:2;bcaad5f445e2:1;c1733fdd75c4:2;c26efb7e567d:5;c2a1571e083f:2;c744882e7d6d:7;c8d0d2873a49:6;c8e3f49ca094:2;c9086600444b:2;c929901725f8:2;ca1317c5e69f:7;ca284b2f1258:3;ca2c6f015d71:1;ca999176abcc:1;cbb9e9e862ee:1;cc80d4eec4ca:7;cf22e55803a3:5;d2fad8ea7571:1;d44aca528839:5;d5574a520018:1;d7babdfbdc90:1;d90956c1c3e2:1;da21c162a12d:1;da9ae828723a:1;dcdfb833ecb4:6;dd83f5a82c29:1;e29ae3475895:2;e32fda7416f3:3;e7a485460d86:1;e826d2fd97f1:3;ede79ca5d860:1;eea3edc444956519995f:3;ef1ea3694104:2;f114af95403686a70c5b:2;f2de6ce1e5a30a2fb538:2;f437becaaae6:6;f60303fc254e:1;f72e50abe5c4:1;f7a18aa5542b:1;f7c8ebcc87ed:2;fa5f3d05b7d9:1;fac3d7fadd88:7;fe9835b8a090:1;ff998264c4ef:4".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-09',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":2,"Hmall旗舰店":4,"仁恒河滨城店":2,"嘉御庭公馆店":6,"复兴香园店":13,"尚海湾店":9,"徐汇一店":12,"徐汇滨江店":5,"御翠园店":3,"新天地一店":2,"新天地二店":1,"星河湾店":7,"浦东别墅旗舰店":7,"融创滨江壹号院店":5,"长宁古北店":4,"陆家嘴旗舰店":9,"陆家嘴滨江店":11,"陆家嘴金融中心店":2,"顶级豪宅部":7,"黄浦滨江店":20});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-08', exportedAt='2026-12-09T08:01:00+08:00';
  const subtitle='城市报告累计送出截至12月8日（12月9日08:01导出）';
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
