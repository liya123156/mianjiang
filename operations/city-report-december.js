/* 2026-12-16 08:00导出：上海21家门店报告送出累计464份、12月193份，5份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":1,"D组":3}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":4}],["花木大区","浦东别墅旗舰店",{"A组":11,"B组":10,"C组":20,"D组":6}],["花木大区","碧云店",{"A组":2,"B组":2,"C组":1}],["陆家嘴大区","星河湾店",{"A组":2,"B组":5,"C组":4,"D组":6}],["陆家嘴大区","陆家嘴旗舰店",{"A组":6,"C组":10,"D组":9,"E组":1}],["陆家嘴大区","陆家嘴滨江店",{"A组":9,"B组":13,"C组":16,"D组":3}],["陆家嘴大区","陆家嘴金融中心店",{"A组":4,"B组":1,"C组":6,"D组":2}],["陆家嘴大区","顶级豪宅部",{"A组":4,"B组":2,"C组":16,"D组":18}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":4,"C组":6,"D组":9}],["徐汇大区","尚海湾店",{"A组":3,"B组":9,"C组":1,"D组":15}],["徐汇大区","徐汇一店",{"A组":23,"B组":4,"C组":7}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":2,"D组":4}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":4,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":8,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":9,"C组":4,"D组":16}],["滨江古北大区","长宁古北店",{"A组":2,"C组":3,"D组":4}],["黄浦大区","复兴香园店",{"A组":18,"B组":3,"C组":6,"D组":12}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":3,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":10,"B组":13,"C组":13,"D组":5}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("008f0e8a21dd:1;025e18e16bee:2;0318a839dce9:1;0328b6c1cab2:1;053bb2b4ad65:1;07a5119437aa:4;0a19d3b01faa:8;0ae7e11c19f9:3;1076307427b8:1;10803777169b:3;10978b9d4759:2;148cc35df289:1;148f24369e61:3;16a90cde6d13:1;194846967dcd:2;199df0b48eff:4;1e0f771a8354:5;1f3582bed487:2;2151f9be558b:7;2209f9a7012f:2;2438ee84c8b5:1;24e86544de82:2;252e168dd79c:1;263543f93bd2:5;296e6fb69364:1;29a32c993393:1;2b1f9a8ef760:2;2b917950e066:1;2cfed6e6be07:2;2d48574a575f:1;2deb0f1e6189:1;2e0e71984f72:1;2f1961e29a6b:2;2f6d3b187e3a:4;2f6d6164c8a7:1;33564181467e:1;35d612b73107:8;38934799bbb8:1;3ae664e38428:7;3bac0c41b0e9:2;3c89916561ef:2;3db2ce2f9600:3;46b682e77796:2;48729b2f439b:2;4a21e8b356bb:1;4ad003b26b0b:2;4ee133d64742:7;4f44e5f87089:5;512694c3d3ef:8;51af204ba6a8:1;523fac03ac52:4;559dd39db539:1;56d25d07b297:3;585159fc00b6:3;5bf8c6367a30:1;5cdb7e047a3e:2;5f02d0b6b1d2:1;5f6f00fdb5aa:3;60e648c25595:4;6131f23bb42b:4;615d0b6ff9c3:4;61daabf4b358:1;62d000d32176:1;63a1213f2c8f:1;64eaffb7b366:2;659c9ac1bd45:2;66165f0c7761:1;6696a956b835:2;67e5663a3897:1;693576bc5e74:1;6b8c5726ba3b:1;6c3753e63c43:5;6cd370900b26:2;6cd6e7f0de6e:1;6e6e0e317eee:1;6ea08458079c:5;6ee5e1801e29:1;700f97ba0e55:1;708961ae1bb8:9;73272ca580ae:6;76d0788df5a5:2;7802f330c33b:2;7e5b6649efea:3;7f65a61cddc0:4;80e234649757:2;816f2d7d4e96:1;829796bc6483:2;82e581c64b64:4;841f55c8d3d1:1;84528d78baf5:7;874a2ab08dcf:3;879b2e97ddd7:1;87c0200fbe2b:5;883e3a7a7f64:2;885b8990d222:2;8862954bd7d5:1;8b574723b456:7;8e8b2230cb2f:1;8e908562e81b:2;95b003c1d2c7:3;95d94d308d31:2;96f036bcde05:1;9a6197248aba:1;9aa3272e9e83:8;a25ddcb376ec:6;a53a17993712:1;aa02e7595476:2;ac70ac963056:2;ac93c2c93aa0:1;afe24e605703:2;b0616268fc4f:4;b180119923eb:2;b2eab4d3c55e:1;b30cc4777973:1;b5cc0a0f5e2b:2;b7f5158277cb:2;b9d9c28b6ed9:2;bad12e116067:1;baf4fd1dae00:4;baff2d325cbc:2;bbb19e9e1c8e:1;bcb9c1206016:1;bd64b1cd5b24:2;bf49f31849e1:3;bf711b1f4fab:1;bfdf54f02581:3;c190fff26ab5:3;c33607796606:3;c5c58a8e95e2:1;c65cdea3b082:3;caafc43af237:2;cb1f335bd188:1;cd0c5543b531:2;cecd43de81b1:1;d26f13443efa:2;d2ebd0eddd11:2;d3f8c479e4c4:5;d4b9d3271f25:1;d508456855dd:1;d6407b7d53b0:2;d7a266d5f498:3;d92a77855de4:1;d93a8b4a726e:2;d95a4ae1d0ee:2;dbf92c86f9a8:2;dcbf6b6069ce:2;dd5077e13ed5:4;df71af395f22:5;df9d728f93fb:8;dfee85beb3c3:7;e2855d0c88ea:2;e3c0f2e60285:3;e41261c10fa9:6;e46629666fc3:6;e562b2d5fd46:2;e60c5e03aa54:1;e696fe9b1e05:8;eb99b0bb1ff6:1;ec2f37470fcb:1;ecb8c0400cf8:4;ed13b7586731:2;f147fa4183fb:4;f152cfbc5de1:3;f320f24523d1:1;f42c246475bf:5;f4fb34f1bdb6:2;f543e069ceff:5;f57caaeee407:1;f61ba1b7bda6:3;f8caaa547890:3;f8f8bcdec5a8:1;fb1775eb9405:2;fbf57d1d2c3f:7;fc43711d37f5:1;fc5f4681dbbc:3;fcc28513386a:2;fe6a950ae90c:1".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-16',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":3,"Hmall旗舰店":6,"仁恒河滨城店":3,"嘉御庭公馆店":14,"复兴香园店":15,"尚海湾店":13,"徐汇一店":18,"徐汇滨江店":7,"御翠园店":7,"新天地一店":2,"新天地二店":1,"星河湾店":11,"浦东别墅旗舰店":11,"碧云店":3,"融创滨江壹号院店":8,"长宁古北店":5,"陆家嘴旗舰店":12,"陆家嘴滨江店":17,"陆家嘴金融中心店":2,"顶级豪宅部":9,"黄浦滨江店":26});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-15', exportedAt='2026-12-16T08:00:00+08:00';
  const subtitle='城市报告累计送出截至12月15日（12月16日08:00导出）';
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
