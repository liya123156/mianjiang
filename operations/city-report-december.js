/* 2026-12-11 08:02导出：上海21家门店报告送出累计425份、12月155份，4份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":1,"D组":3}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":1}],["花木大区","浦东别墅旗舰店",{"A组":10,"B组":10,"C组":19,"D组":6}],["花木大区","碧云店",{"A组":1,"B组":2}],["陆家嘴大区","星河湾店",{"A组":1,"B组":5,"C组":3,"D组":6}],["陆家嘴大区","陆家嘴旗舰店",{"A组":4,"C组":9,"D组":9,"E组":1}],["陆家嘴大区","陆家嘴滨江店",{"A组":8,"B组":12,"C组":15,"D组":3}],["陆家嘴大区","陆家嘴金融中心店",{"A组":4,"B组":1,"C组":6,"D组":2}],["陆家嘴大区","顶级豪宅部",{"A组":4,"B组":2,"C组":15,"D组":17}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":3,"C组":6,"D组":4}],["徐汇大区","尚海湾店",{"A组":2,"B组":7,"C组":1,"D组":14}],["徐汇大区","徐汇一店",{"A组":21,"B组":4,"C组":6}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":2,"D组":4}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":3,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":7,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":8,"C组":4,"D组":15}],["滨江古北大区","长宁古北店",{"A组":2,"C组":3,"D组":4}],["黄浦大区","复兴香园店",{"A组":17,"B组":3,"C组":6,"D组":11}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":3,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":10,"B组":11,"C组":13,"D组":4}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("0469288e98f0:3;048071ba691c:1;04a2cc3fdb98:1;04ad5848332f:4;04cb0022d712:5;0d36d3dc5d87:3;104769350992:6;13a8e15194e1:1;15244d1276db:2;160249be36e7:1;162f38b93603:2;1954fa6c5545:4;19aee0653e04:1;1a0d9f6d62f5:4;1ba10ef645d0:2;1e41e961a729:1;217547d1bfe2:5;23f1817b3484:3;270d27aa357b:2;28023d1f2f68:1;2ecd33aa4a1d:3;30956cf9aa29:1;31f4103d2127:1;324da5354941:2;350637ef3566:1;35c269b1d800:1;35ec97d5ab9a:5;36e5eb558829:8;3a05581db6ab:1;3b9d19cf9503:1;3ba1198bee20:2;3dc9e95e42bf:2;3fde842319e2:1;3fe8461ad4ca:1;42bcf6978112:7;43d6a7fbf962:3;460b71429354:2;477dbbc7f29e:1;48af5e067987:5;4e0532d5d952:1;4ffee625d712:1;50637dd516eb:1;535e05832c4f:1;547007074213:2;548c4712a9e5:3;576a531aa0bf:2;5775ca6400a2:1;58d1b023c9ab:8;5b19e16b0853:2;5efb640afcaa:2;615e3976fa57:1;61eaf137c5dd:7;6291ded7ab1b:1;637820a757a3:4;640e48133bef:2;64714aecfc55:2;66adefd7f4c0:1;676cd964c1d1:1;67edfc5e8e13:1;68dd678f4db9:4;6a00764fb4b0:1;6a19a58d3fe6:1;6d4d349b1078:6;6e0a17290cc8:1;6fef22374047:7;71ad29b1d1dc:1;73e52fd4ae1a:2;749c65ffdc20:4;75963bacbc75:2;75c0769e9862:2;770787887d5b:6;78e27b86a544:6;791506b558f5:2;7bc6361865fe:1;7c62b0f9dbda:1;807159426bfe:3;839fe504df2d:2;853ceb2f8af4:6;874c19d75478:1;8754cffb326a:1;88cc5c90b545:1;8b4c64f69d05:5;8bdd4a03b6ec:1;8caa94ebaeb5:1;8d56e611f567:2;8dc8b7b0c63f:2;8e4934183cd7:5;8eb01a99a968:2;8f9bce0a3b93:2;90f1deacb7d9:2;93201fd9e176:1;93f5c54c90ee:3;9480e2d2697a:1;963c7cf76c83:6;9645998698cf:1;96a68d33e0e2:1;983995f990bd:1;9ac5ce44b61b:1;9d555db41531:2;9dd3908973dd:7;a003409bd1a8:2;a240bc336422:2;a25021bac8f1:1;a5088bf9e178:2;a618a37b26db:3;a7062fef6195:3;a780be66df83:2;a7faeb1a50d6:1;a80bdfa7ae78:1;a866a94d9bfa:1;aacb2c27056a:2;ac6490f1a9f2:1;acb546c3f1af:1;ae749c051b56:1;af1db77c53f6:2;b01195a90b08:1;b0923c61b1dd:3;b127f72de080:1;b2611beae32f:1;b332ada05473:3;b9755b93c6ba:8;b9bb78a7f612:1;b9d693708c86:5;ba1c1f1fab35:1;baae991bab96:1;bc3e69a8e665:4;bd52ab2ad913:3;be29a993fba5:4;bfdf257f88b6:1;c196e2b8a11a:3;c2d756cd0003:2;c46488101807:2;c6911579b082:2;c918f5c2dab9:1;cf104078e789:8;d34e3e9af5e0:7;d4c5e57030a8:2;d56813a184b3:2;d7707f79b3aa:3;d8ddd89b2fab:2;dcd18b20644c:1;dd870617da3e:2;df80f69444a0:1;e2e483d26642:7;e361a1b4c168:1;e41a612e75ac:2;e481ed53907e:1;e6be43acff49:6;e6feafa2fd74:1;ea7478b9d486:1;ea807e9469be:1;eb200b7257a7:2;eb74372901e0:4;ed13ca00ef42:2;ed8ebd6648f4:2;ee1552fda353:2;ee3ec5bd0ae7:1;ef5814ba3814:3;efcb8ab3b040:1;f098d125d862:4;f23035ab8ef6:4;f25b13412385:1;f2aa0591d731:1;f2cc5e6d75f2:2;f5ebc4c8eea8:6;f5f546b1d8be:2;f6a27f15c7a1:2;f7555ce34d91:2;f7e54073ce03:5;fac525b6eb0b:2;fd6330073472:2;fddda3e997af:2;fddefb4b029a:2".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-11',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":2,"Hmall旗舰店":5,"仁恒河滨城店":3,"嘉御庭公馆店":8,"复兴香园店":13,"尚海湾店":9,"徐汇一店":15,"徐汇滨江店":7,"御翠园店":4,"新天地一店":2,"新天地二店":1,"星河湾店":9,"浦东别墅旗舰店":9,"碧云店":1,"融创滨江壹号院店":6,"长宁古北店":5,"陆家嘴旗舰店":9,"陆家嘴滨江店":15,"陆家嘴金融中心店":2,"顶级豪宅部":7,"黄浦滨江店":23});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-10', exportedAt='2026-12-11T08:02:00+08:00';
  const subtitle='城市报告累计送出截至12月10日（12月11日08:02导出）';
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
