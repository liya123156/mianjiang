/* 2026-12-28 08:00导出：上海21家门店报告送出累计551份、12月279份，8份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":2,"D组":4,"E组":1}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":5}],["花木大区","浦东别墅旗舰店",{"A组":11,"B组":10,"C组":20,"D组":7}],["花木大区","碧云店",{"A组":2,"B组":3,"C组":1}],["陆家嘴大区","星河湾店",{"A组":2,"B组":6,"C组":4,"D组":9}],["陆家嘴大区","陆家嘴旗舰店",{"A组":6,"C组":12,"D组":9,"E组":2}],["陆家嘴大区","陆家嘴滨江店",{"A组":10,"B组":14,"C组":20,"D组":10}],["陆家嘴大区","陆家嘴金融中心店",{"A组":5,"B组":1,"C组":7,"D组":3}],["陆家嘴大区","顶级豪宅部",{"A组":9,"B组":2,"C组":20,"D组":18}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":5,"C组":6,"D组":11}],["徐汇大区","尚海湾店",{"A组":4,"B组":9,"C组":2,"D组":15}],["徐汇大区","徐汇一店",{"A组":23,"B组":4,"C组":9}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":4,"D组":5}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":4,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":11,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":13,"B组":1,"C组":5,"D组":20}],["滨江古北大区","长宁古北店",{"A组":2,"C组":4,"D组":5}],["黄浦大区","复兴香园店",{"A组":19,"B组":5,"C组":7,"D组":13}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":5,"C组":3,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":12,"B组":13,"C组":14,"D组":17}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("00786b6a2066:1;07a4bf2a90ee:4;0838df70ec26:1;0af0961dda00:8;0bb4c40b749f:1;0d0b7fd00053:1;0e7b542b3bf3:4;0e8fd095c6fd:5;0fca09dbdabc:1;12abee1b2ec3:1;16a961ecad27:3;171f66139cd9:3;1764c4d7b3d1:6;181eb6e48c9e:1;1a1a1d178741:2;1a89d3bf72c0:2;1ad5266136b4:3;1c05745bb562:8;1dec3788fbe5:1;1e9dcae87fb5:5;1f8281550589:2;208ff1b5b7ff:3;217b0aa66807:2;228d9c0a1183:3;22dd426b9c65:9;23a832d1ba8c:2;23fb90e8c88b:3;244c36988370:1;24f2235de264:1;26c52114bf45:2;2894facfd709:3;2baec81d3537:3;2d0cea942d51:1;2d568899a764:3;2d8875668c5f:2;327f9a33fef1:3;338a2413add3:1;35434d915649:5;368b6bccfe17:5;37f1e2590675:1;380749df10df:1;3a27526b6cd7:12;3ed7c3adf73d:3;3f9ba986b7d9:2;3fadd841e554:4;3fdcafce53e4:1;4148489c578a:2;415b4d49bd15:7;41c25d28e4e6:2;45a10817a5a9:1;46a9763e9dad:3;4780384779ce:1;47825ad721a5:1;4b0e7199f129:1;4ba0969cb8b9:1;4dc6224d4be6:1;4ed1b07e37c9:1;4ef476be09b1:1;52623bc6281c:2;52b2584ca63b:9;53c0a30f3361:1;53c84cab99c8:5;5572cd3f1193:8;55a896aee353:1;581666bd5f58:6;58ee00d50e3e:4;591a8945a05c:1;5924567f5940:10;59dc68378416:2;5b2b9ed22f03:1;5ca8b610f47a:2;5ea1d5da43aa:4;6043018a4b34:1;619e8705a322:1;62302f14cd9d:5;63c655f7f796:4;63f3b83435b6:2;675a55d30a4b:1;677e235a47ed:2;6b6b8c1372bf:2;6c080c8dc932:7;6d48e76eab8a:3;6f642a901d23:1;7009f12df890:2;720f26a81a6d:2;722c15e5be3c:3;739fb7dee4f8:3;7765f1caae38:9;7b7eae7c9eee:6;7b96d5420835:1;7be86eda2835:3;7bf788139cc4:2;7d1db920c49f:2;7d58c2824886:2;7d9b22cf3098:1;8100b80bcb55:2;81a31baeff59:4;82fec522c1b4:2;8375dd455b03:3;870199f1814d:3;87379962b874:1;87a6002a69a3:3;889cc8876164:1;89ca83e7f924:1;8bd2be0393f1:1;8bf55f14b6b6:2;8fc6d5d35991:2;92e9b632b4fe:4;938d1804c2a7:3;93b8176795da:1;953c83d41651:5;955780693732:8;9853ac90a104:4;988f0b9d2740:2;989164ade96a:1;98f0d0530cd6:3;997d1c30fea0:1;9a1432dbf68a:1;9b3c7cb85f2d:1;9eb67028f59a:3;a125821ea8d4:1;a33e9b8d74de:7;a72e26d3341e:6;a8bca9bfe6a7:4;a92ac7d81870:1;a98dfbcd5533:3;aa937cd0b59e:2;aaa901378b92:2;ae9b179bf7de:6;b07c8e4d5394:2;b157eb654c9e:4;b15fb25660f3:4;b2e830ebfd8a:1;b46ec894cfbe:1;ba905b7201d5:2;bb6de608bd68:2;bdaf78b6a773:2;be25dfd07d78:3;be48bd800c40:1;c11457b89777:3;c19a3b50f819:1;c1c5145676f4:3;c3fdbc2dca36:5;c79a4df73258:4;c83c57e52f71:2;c8a4be5b0c66:1;c8bb850c15e7:2;ccf8cea3bb4f:1;cd7d94b6aec8:2;cf3544cc0cc6:2;cf925b89a1fa:11;d05f2cadc627:4;d7f4ee1fedc6:3;db2ca0e4d328:2;dda027ce4dda:2;ddbd3402da65:1;df2f6680cb77:8;df7c900f9993:9;e0cef0befad2:2;e10c35f58c4a:2;e18076ebd9eb:6;e2ff4650a405:1;e53d5c293be6:1;e5b6141b4696:2;e6f88339df06:7;e7cb566bed57:2;e8c05f1d1159:4;e952fc4139ec:1;ea007248177f:3;eb904ae9e6ae:5;ebc20e641782:1;ebf5252d9357:1;ee7d11364880:1;ef21922446de:5;f054ce7d1a1c:1;f1ea0e1249db:1;f2cc8623ca23:4;f414adbd2454:3;f42e4a9b6b70:2;f60b51afd73b:1;f6fb8caa116c:4;f7f83058d55f:1;f830b919817f:2;f9301c5c263c:2;f99ecd184708:2;fa4e85b74c87:2;fa6c9678e605:6;fa84ddedc4f9:1;fd9ac2fb1ea4:1;fe83588b1d2a:3;ff10729a59ab:7".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-28',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":3,"Hmall旗舰店":9,"仁恒河滨城店":6,"嘉御庭公馆店":17,"复兴香园店":20,"尚海湾店":15,"徐汇一店":20,"徐汇滨江店":10,"御翠园店":8,"新天地一店":2,"新天地二店":5,"星河湾店":15,"浦东别墅旗舰店":12,"碧云店":4,"融创滨江壹号院店":18,"长宁古北店":7,"陆家嘴旗舰店":15,"陆家嘴滨江店":29,"陆家嘴金融中心店":5,"顶级豪宅部":18,"黄浦滨江店":41});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-27', exportedAt='2026-12-28T08:00:00+08:00';
  const subtitle='城市报告累计送出截至12月27日（12月28日08:00导出）';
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
