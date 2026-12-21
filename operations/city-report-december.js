/* 2026-12-21 08:02导出：上海21家门店报告送出累计507份、12月236份，6份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":1,"D组":3,"E组":1}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":4}],["花木大区","浦东别墅旗舰店",{"A组":11,"B组":10,"C组":20,"D组":7}],["花木大区","碧云店",{"A组":2,"B组":2,"C组":1}],["陆家嘴大区","星河湾店",{"A组":2,"B组":5,"C组":4,"D组":9}],["陆家嘴大区","陆家嘴旗舰店",{"A组":6,"C组":10,"D组":9,"E组":2}],["陆家嘴大区","陆家嘴滨江店",{"A组":9,"B组":14,"C组":16,"D组":3}],["陆家嘴大区","陆家嘴金融中心店",{"A组":4,"B组":1,"C组":6,"D组":2}],["陆家嘴大区","顶级豪宅部",{"A组":7,"B组":2,"C组":17,"D组":18}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":5,"C组":6,"D组":9}],["徐汇大区","尚海湾店",{"A组":4,"B组":9,"C组":1,"D组":15}],["徐汇大区","徐汇一店",{"A组":23,"B组":4,"C组":7}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":4,"D组":4}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":4,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":10,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":11,"B组":1,"C组":5,"D组":18}],["滨江古北大区","长宁古北店",{"A组":2,"C组":4,"D组":5}],["黄浦大区","复兴香园店",{"A组":18,"B组":4,"C组":6,"D组":13}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":4,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":12,"B组":13,"C组":14,"D组":17}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("0100ab90d787:2;0872303f030c:9;0cf2765adc04:1;0e740e0f897d:1;0eab9383de9a:5;0ed130f76347:2;0f719861a347:2;10ad912e57a2:7;10bd5fc87004:2;118d6b0bb2cb:4;12246c64956d:2;163d2e52dc19:1;167a11eec406:1;16ecc560c7fb:2;173357130568:1;180d86541cbf:2;18ee8bf2ddce:3;1a614090d380:3;1af4fb7917d5:1;218d78f9004c:2;23220fab0239:3;24d380f5e232:1;25cf9854eebe:1;25dd8aaac63f:5;27065abbf20b:1;27854fcd067e:6;2a0b09a13ce7:1;2a545fdc9eab:8;2b8af713f854:1;2bd7256b6569:2;2eef46afc364:1;2fdd19e3e19e:2;308b38d2a343:1;3157ed4e0b67:8;33a3cbea49fa:2;33f4b984c645:3;33fe28298280:1;34a0c109982a:1;36fc08aaea96:1;382e8644c1f0:1;38741ee5deb6:1;38a136c8ec81:4;38cb49bdcb70:2;3a5b127fc7d2:7;3ac8f495f483:2;3c878c24e521:1;3e15ba9b34ae:1;3eb8dac0f20b:2;4010eecf3f5b:2;4060224e2da6:3;40888148b218:1;41bf4894ddde:1;42a7c41fe9f3:1;443c7fef5886:1;4581f898a0ac:5;458dc0d25404:1;45b06743ac47:4;45c409e5153e:8;469e0301ed7b:2;4716d6078a77:2;4769f93374c7:4;487b82773f69:1;497b37f0d568:5;4b22b07b6e49:3;503e97f3fcd2:1;51216a65e341:1;514c8cb4b26b:4;5190278a5216:1;54029c364147:2;54e9e7a620f5:6;54ed4dbe2bd1:4;57815a0ca4b8:2;585c0eced47a:1;58fe53527611:2;59ac8d052dd3:1;59b9296f4180:1;59e63add8dc9:2;5a0febd105aa:1;5daa93fcfb3d:3;5dbe3a26d6ad:5;5f0584c59706:5;5f4679047944:1;627f4cb84378:1;63599cf22ac7:8;65135572ed5e:5;65cd88489658:2;684524a934a0:3;69061571e7a2:3;6a7a82ce01ea:7;6abee6fff407:3;6e54546e9f75:2;710b3af74775:1;71518d4ab552:5;72d11bcc8654:6;753459f6b1f8:1;77c3521e7a42:1;7ad21f1602ed:3;7afbc2aef7de:2;7b8e3599f9ca:4;7e27c5591fd1:1;7f1a0addeff2:7;80152a009b4c:1;81117feb4ad9:5;81f762e433f1:1;83847d9f8fc2:4;86e4a65deb6b:2;87c11c099013:3;896e7422a4bf:3;8a8286213731:2;8f6d8b33315e:5;8fcb2db75cb4:3;9150f7c5f2f4:1;918842fb351e:1;9332126285cc:3;96c1882e28c6:2;9767d0872d97:10;97dd76c91b9b:4;9a6197b9daa1:2;9a8719725167:1;9c1526e2aab3:1;a046de063abc:1;a411cd42b540:2;a71577fad04f:1;a7b853bbf5a8:7;a7e548d0825a:5;af79000493a8:2;b21d33d5fa1d:3;b2de56f35aa8:4;b42acca18f2c:2;b474caa148ec:2;ba2cafa8ca93:1;bc18c6b5b213:7;bc9a117189c5:2;bcc070a78666:2;bce7e5d46b95:1;bdecace6deec:2;be66b9ed9c18:1;bed34164c206:1;bf15ff037d63:6;c06e8c3bb505:2;c36f7b331751:3;c37641bd4a65:2;c3dad06df60a:12;c806a5d6f7da:3;c83d77e3f5ee:1;cc198fd97cea:1;cd70d19a9df9:8;cdde016f5b76:1;d3be0ecbcf58:9;d46e02c32b42:3;d72125641e47:1;d868913b362c:2;d9a7f2b8aa66:1;dbaa758a7ad9:4;dc59b8128188:4;dd35b1d6d184:2;dd6513a14991:2;de834b3b8c41:1;dfcfbc4d47ca:4;e04c4ff1acdb:2;e27f72e87340:1;e3604dd378c2:1;e370dcffe579:3;e439d9c076c3:3;e7c08f7935be:4;e98623769f15:3;ebb14653a57d:2;ebdfc627f9aa:2;eea161eba83f:1;f01fd39b3961:2;f1ac90badd3b:2;f20bc66cda4e:4;f287e4ff665a:1;f2e27b2aa587:1;f38f0cb1884a:2;f3b501ca70af:1;f55a97d4db48:2;f59371b5cf05:4;f60f1df02199:6;f611f3c8357d:3;f8782c3b54a5:2;f97b07811e75:1;f985696176af:1;fe1604cb1636:2;fea7f643373f:2;ff3615e2b47c:2".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-21',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":3,"Hmall旗舰店":8,"仁恒河滨城店":4,"嘉御庭公馆店":15,"复兴香园店":17,"尚海湾店":14,"徐汇一店":18,"徐汇滨江店":9,"御翠园店":7,"新天地一店":2,"新天地二店":2,"星河湾店":14,"浦东别墅旗舰店":12,"碧云店":3,"融创滨江壹号院店":14,"长宁古北店":7,"陆家嘴旗舰店":13,"陆家嘴滨江店":18,"陆家嘴金融中心店":2,"顶级豪宅部":13,"黄浦滨江店":41});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-20', exportedAt='2026-12-21T08:02:00+08:00';
  const subtitle='城市报告累计送出截至12月20日（12月21日08:02导出）';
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
