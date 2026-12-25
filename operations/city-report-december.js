/* 2026-12-25 08:00导出：上海21家门店报告送出累计525份、12月253份，7份跨城报告不计入。只公开匿名汇总。 */
(function(root){'use strict';
  const rows=[["花木大区","仁恒河滨城店",{"A组":3,"B组":1,"D组":4,"E组":1}],["花木大区","御翠园店",{"A组":1,"C组":5,"F组":4}],["花木大区","浦东别墅旗舰店",{"A组":11,"B组":10,"C组":20,"D组":7}],["花木大区","碧云店",{"A组":2,"B组":3,"C组":1}],["陆家嘴大区","星河湾店",{"A组":2,"B组":6,"C组":4,"D组":9}],["陆家嘴大区","陆家嘴旗舰店",{"A组":6,"C组":11,"D组":9,"E组":2}],["陆家嘴大区","陆家嘴滨江店",{"A组":9,"B组":14,"C组":16,"D组":4}],["陆家嘴大区","陆家嘴金融中心店",{"A组":4,"B组":1,"C组":7,"D组":3}],["陆家嘴大区","顶级豪宅部",{"A组":8,"B组":2,"C组":19,"D组":18}],["徐汇大区","嘉御庭公馆店",{"A组":2,"B组":5,"C组":6,"D组":11}],["徐汇大区","尚海湾店",{"A组":4,"B组":9,"C组":1,"D组":15}],["徐汇大区","徐汇一店",{"A组":23,"B组":4,"C组":7}],["徐汇大区","徐汇滨江店",{"A组":5,"B组":5,"C组":4,"D组":5}],["滨江古北大区","Hmall中心店",{"A组":1,"B组":4,"C组":4}],["滨江古北大区","Hmall旗舰店",{"A组":11,"B组":5}],["滨江古北大区","融创滨江壹号院店",{"A组":11,"B组":1,"C组":5,"D组":19}],["滨江古北大区","长宁古北店",{"A组":2,"C组":4,"D组":5}],["黄浦大区","复兴香园店",{"A组":19,"B组":5,"C组":7,"D组":13}],["黄浦大区","新天地一店",{"A组":4,"C组":1}],["黄浦大区","新天地二店",{"A组":9,"B组":4,"C组":1,"D组":1}],["黄浦大区","黄浦滨江店",{"A组":12,"B组":13,"C组":14,"D组":17}]];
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
  const advisorCounts=Object.freeze(Object.fromEntries("006ffe5dd892:2;013a6502db84:5;02b7bbe23d56:2;031a2ef95da4:2;06b5ef459bc2:8;06f0d317a533:1;072d51c4a47f:2;07812d1057c6:10;07e10055af59:2;0821f84f3c37:4;0872cf658592:1;0a0fd45d9b55:2;0a63c9f53232:2;0bbb89cffcd3:2;0de53ca8566a:6;0efebcfcf324:1;0f1ae57e14a9:1;107ab83a146c:3;128c83aeaebf:1;15976cb87d03:2;15b0ff8c25b4:1;1630eacba802:8;163fa5137f00:4;1660d5e399d4:2;17309f583f10:4;18145544ceee:1;192d8810d634:2;1dc4d435aa67:3;227b2888d8dc:1;22f4bf8765c7:2;230f25b6cbb6:2;23ea07158e95:5;26950b4cd92a:1;2695e5312110:2;29588866747a:2;2ae27c06ff79:7;2b09e4566a57:1;2e7184795fc9:3;2f105b16c313:1;301df7a7215f:1;30b4afd5c3b6:9;32f5d0f44c41:3;3402dce03cdd:1;36576bea2ec1:3;37365c345801:1;378f345b0f51:1;39ebee1972b2:3;3dc987f2ba86:3;3f5053886403:2;42cd6cf0c408:1;431dedd75364:1;45c6f1e34418:2;46cf0c876979:7;49360f29f482:1;49afeff06b07:1;4c23135e44da:2;4cd8d33de86b:1;4d23ed24b407:1;4f5353205cb4:2;505f1a45cd7d:2;5175b58336e7:1;5292b36e28ec:2;52a14ce9af88:2;53b6d267efa1:1;53f04e37ea1c:1;5416f0f30812:7;547584891cf6:2;54ea599bd093:1;5857ef5b7219:1;5990b9fd287c:6;5bdbcbb1d6e7:2;5d8d2f6a6dac:3;61379a107992:5;61c8f031f39c:1;64c23650cf83:2;64dc360c9bdd:4;6514d0a39c8e:2;68349d2981fb:4;68404fbc38e2:2;6a602b904573:1;6a82445d7f5a:1;6ae931157e83:4;6d08f9f466dd:6;6d20e793aa6c:3;6d90c09ee0c7:3;6df67c96070c:1;74978cc5f979:1;750406bb2ee1:3;75c2f953c63c:2;772dca5c6539:3;787d1697f165:1;7afa7395e500:2;7d7ab376e2ab:1;7e5f22b89c31:1;7fe532b72001:5;80316cacd9e7:3;805b0c18a398:1;80951e51f55e:4;81854e95ca50:4;8479e4952f1c:2;8489f224a139:4;84e4dcc1ec8e:3;85c958c646a5:10;87941a2af5ce:5;884381b47aeb:1;898af195b41a:5;8db1f23f273e:1;8dfda5a2e887:1;8ea38c27d90a:3;8f8ba147cfa7:6;8faaa0cef2c6:1;90df44dbb6d3:1;946374e8f846:7;951807bfb9b3:5;956ab0f4ef98:5;97905238572d:4;98151f6d00b7:2;9ac884465cd8:4;9b2f24125093:2;9c3b6a47d736:2;9cea652c8224:4;9ea9f385c7bb:1;9f6f4a895620:1;a097e3407ef6:3;a2b8bf459f57:1;a308339e8683:12;a5069e8d8881:2;a5df48cf7620:4;a68e4166e1c5:3;a69ec66d2b18:1;a8cecaf26666:2;aa41b66d54a7:3;ab7f4573dd42:1;ae297479dc9a:1;af761d9dd00a:1;af8a69f127a5:8;b1a4ba683e38:3;b1e4384d59da:2;b2d0ad27f483:2;b4576f9f8f53:1;b671dd3ba0a2:2;b770f67960ff:1;b85f8b6de164:4;b8dd15e7bd44:2;bf9ec478f6a4:1;c027613b5880:1;c2db0a79bb13:2;c3469a2cc26c:6;c478426da28f:3;c565c0edda19:1;c6f0e6c7455c:7;caa32c876b4e:3;cc4d674db2f1:7;cdc390778e5c:1;ce9aa99a6834:6;cf329e153be2:2;d15cd450f90a:8;d2c7a1fd6f85:1;d366ed184f55:3;d4df940610f8:5;d6384f490cbd:3;da128b33ad17:8;dd19706d1a05:4;de01c86deb00:2;df4e39c4ca40:1;e13e655fd814:3;e1e024313641:1;e210c72b416b:1;e23fba841b38:6;e26b471b85b4:2;e463280267d1:1;e574f04cb1f9:2;e88e5c97f29f:1;ea2c28ecd611:2;ea4815035e4f:2;eaab0b05c0b0:1;eba167d74dd3:1;ecae29d12d27:1;edf365e76a35:1;f2c6b88cf9e9:4;f38e05cd136c:1;f39226ea4b2f:2;f447fd311c91:3;f74f0fc2dba4:7;f8ef02320b33:2;f94adadaa8ed:3;faea5e88dc21:2;fd879ed2e059:3;fde78ffd4667:1".split(';').map(x=>x.split(':')).map(([hash,n])=>[hash,Number(n)])));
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-25',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|')).slice(0,12)]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"Hmall中心店":3,"Hmall旗舰店":9,"仁恒河滨城店":5,"嘉御庭公馆店":17,"复兴香园店":20,"尚海湾店":14,"徐汇一店":18,"徐汇滨江店":10,"御翠园店":7,"新天地一店":2,"新天地二店":2,"星河湾店":15,"浦东别墅旗舰店":12,"碧云店":4,"融创滨江壹号院店":15,"长宁古北店":7,"陆家嘴旗舰店":14,"陆家嘴滨江店":18,"陆家嘴金融中心店":4,"顶级豪宅部":16,"黄浦滨江店":41});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-24', exportedAt='2026-12-25T08:00:00+08:00';
  const subtitle='城市报告累计送出截至12月24日（12月25日08:00导出）';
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
