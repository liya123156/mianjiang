/* 城市报告发送量汇总-20261204.xlsx · 上海明细。只发布店组汇总及用于匹配既有顾问行的摘要，不发布姓名清单。 */
(function(root){'use strict';
  const rows=[
    ["陆家嘴大区","顶级豪宅部",{"C组":14,"D组":12,"B组":1}],
    ["陆家嘴大区","陆家嘴滨江店",{"B组":8,"C组":8,"A组":5}],
    ["陆家嘴大区","陆家嘴旗舰店",{"C组":8,"D组":6}],
    ["陆家嘴大区","陆家嘴金融中心店",{"C组":5,"A组":3,"D组":2,"B组":1}],
    ["陆家嘴大区","星河湾店",{"D组":5,"B组":2,"C组":1}],
    ["徐汇大区","徐汇一店",{"A组":14,"B组":3,"C组":2}],
    ["徐汇大区","尚海湾店",{"B组":7,"D组":6,"C组":1}],
    ["徐汇大区","徐汇滨江店",{"B组":4,"A组":4,"D组":2,"C组":1}],
    ["徐汇大区","嘉御庭公馆店",{"C组":1,"B组":1,"D组":1,"A组":1}],
    ["黄浦大区","复兴香园店",{"A组":10,"D组":9,"C组":6,"B组":2}],
    ["黄浦大区","新天地二店",{"A组":9,"B组":2,"D组":1,"C组":1}],
    ["黄浦大区","新天地一店",{"A组":3,"C组":1}],
    ["黄浦大区","黄浦滨江店",{"D组":1,"B组":1,"C组":1}],
    ["滨江古北大区","融创滨江壹号院店",{"D组":12,"A组":8,"C组":2}],
    ["滨江古北大区","Hmall旗舰店",{"B组":5,"A组":4}],
    ["滨江古北大区","Hmall中心店",{"C组":3,"B组":3}],
    ["滨江古北大区","长宁古北店",{"D组":2,"C组":2}],
    ["花木大区","浦东别墅旗舰店",{"C组":15,"A组":6,"D组":4,"B组":3}],
    ["花木大区","仁恒河滨城店",{"A组":3,"D组":2}],
    ["花木大区","御翠园店",{"C组":3,"F组":1}],
    ["花木大区","碧云店",{"B组":1}],
  ];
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
  const advisorCounts=Object.freeze({
  "04cb77ff966b5bd5fce94e197471f2924de7c61df2b1019aa5fd28d236bc30b0": 1,
  "05a9ee47d8ff8ce19ee70a80a3caad6664c644c202fafa76d8d26c8a1af07482": 1,
  "060432ffd86b0ff03f172b09e564ec0daeccebc6f676e4b3b6a1bda1db390824": 1,
  "076a5714512b0d98e7d7bd56b73451caf3d2cf087a7d277b6397c15a667252fc": 2,
  "0a18348f019c9e99ca743ae5189e1359e593c8ad259a2fbaf8ab565fb967daa3": 1,
  "0a9752ca930db5b55ae71e7e6d376d8233c4cb740a37fbbac505505283a82976": 4,
  "0c27351838f711177ee7f414b5a832c7f5307bf22c8805e049409227945492aa": 1,
  "0c909a9da9b7d3a2a6610a8638b8c37e839a1e8d145a56b494e2226c36375cf4": 1,
  "0dbe5ee39633397d97873127df5c77854c85b1bd2e04a6177aa94c594807c3e6": 1,
  "10d3dfab6326f4802bcb3a82df4f6296859927fd5a56d8961331b19de34453e4": 2,
  "1418592c136d7aa3735135fdf4f66ea35a6bd63dc381dd1ae4e7de128dacdc53": 2,
  "148431ff8a96ec753af1ea74a4202d4b93b3d69ef831f2d309c32a24febbaf58": 3,
  "19ddb689ee36d8230a95a15d37e249e64647fae3a4ce4cff3ee99e6ec2876385": 1,
  "1a1f3181e396328208e0b1d71b1aa552095a300d9b863385c717bf3d69a6ea43": 2,
  "1b19f262d78bafd7b54f71aaefc3044b420fd84aa19e2b5ca5af7790346f2484": 5,
  "1ffe3876ee822432684917b17164b4feedd1097cfd4ea57db695b4f54c5a4165": 5,
  "2250f4ffd93cb9557fbbc9b590660c9730b0d89a74b86a0d5b6d6daccabf7c3f": 2,
  "243a3200b4e80869eae01f25f81563d497da1dc9d4eb9ee3bbd68e41e41e5445": 2,
  "243bc07d2bfa62a1bd8a064cb47dbb20c79b48a2cc73e68f182ae34dfa3ad002": 1,
  "251e12001bbeda136b08a3ac314f2267ef397d347462453ea97ef26ddc8916dc": 2,
  "27f711b6820f76b42f62749171aa1d1e641fb69e28e207f4e3d9f907d727a26f": 1,
  "2b84c6f8dfa6e8aeabc7bb65f577f99f066beaf4a364d575db95e8f34b4f0f99": 1,
  "2de3dd7b6bd925e0f10352132abee2d5a42195e1b5bc17a86de33ca291e7c09c": 1,
  "306abd49c0b5309bfc428b647881bc3ceb648bd4f1e37d7eee2787d4a097bfb0": 1,
  "312e95f69c949f541cf6e1bfe32b2202d53b191e8efeb4210a594c3e28216981": 1,
  "3281e1c65fc34dbb7db879f37443cda927f36db0d3f68156b2aa316095072fdf": 1,
  "32a57334f971904b33e9e15d38a64f679fcd93975a83fe4fed1590049b40bf9a": 2,
  "35d9824ae4a60216be61dbd20987d16ceb013f3f6f82830e3ea7c0fd94d180e1": 4,
  "35f1d121df3d9a5a38699ab12b614165f86a291cb9ee8785f72c4d8d57def8aa": 6,
  "391a9b29da22252f2dfc2e2e17de89746d210f1388e5cf42b37d3e8258e303d5": 1,
  "39344f37b12052764f768dd82317658a1a8a551e6e10cc4ce8177e491d4b3f11": 2,
  "3a347157ea6754dcee20ae46d52ce1b711d7eb41ef49a7068211739a56109abe": 1,
  "3ac832c0047af128e8b2a628b651a50d7092e64f1d583651aa7583ec8edbafa2": 4,
  "3c3c6c3d22cb191a5e0280a49b3f6a5ee50cad5f2b96cc4b5a54e18123938ffa": 5,
  "426374d216a659b83cfcb3a6a052c16e8bd195a99f90a5151837ab55a68abdc8": 1,
  "43700fdd2de75a89bee9758e98ee8ad7acdf082d164fc6c713b8f9c26bd81a26": 2,
  "43b3b2a6a686fc8b4ccf65b535644e3d12832d0be70956ed51027fd5784bba9c": 2,
  "441439299427693d0dca05874c3ce55179f55b2559baaf77702a4a268b0ad885": 1,
  "441db4bef2e631c85ce33d9ab6a935c7b38d30a5abbe4fb7afe943ee83d0d469": 4,
  "47adc3da32d45730126b9fdd6d0cbb6b02dcf29b1bffdb5867bb06717d8fa738": 6,
  "4cceed4e3c863e0a91e767a0587945905ec63c968d746f34f11b3098175752e6": 1,
  "50ba10983d5910ef2d5faaa4b2a4cae1a6fe97885407459bf64012fb644f5f0a": 4,
  "50e22c64a3a3ff1f7beda7e6c90b526f54ac66a46209eb66cb7df3c8676c2862": 2,
  "53df558a1d70e16c1c259b47e50e6a047ee0258ee4c6bc3141cf7ecbe43493f5": 1,
  "559ae205cd6516ee89ed73457c3a6e26c722aed12f8892db27a1a06c3916d99a": 2,
  "56ab5bb40ac49bce78854fdaa0b93d867b4e5869e79254e0dbb42765598ade83": 7,
  "57c5688b503a81c47196f8d805a0d61f777503cfac63d0bfea0bf212a347e791": 1,
  "58de1bd497dfebbbfefa804573e5e0ad67eabfdaa72398385e300fdb2466112f": 1,
  "59f8de95ea43c0c0789fe673d7759032baa8ee60cbbb1428dd98f838bf8c586a": 5,
  "5b91365c419414f6b795e42f4dd95e2a524ae2b2e59a1503caad2bc18308c39a": 8,
  "5c4b7f170cc2b1195c53afd5f5106e5bffaf0eddc80af6b55d053d5e2c45a188": 4,
  "5eab641f961480d525c9422edabef21df39b84a474afcc19bb3dbd5b4b24d7f4": 4,
  "605f17949e79f97e94ca8c75221cfb1253aae72c0f950599c5b85f2aef7264a1": 1,
  "6091b11577bdc681857623856750896ba24801a5e433bf81973beabb08f642ab": 4,
  "619349d899ad1ab893baef2f6661d17395b488e5de55174017c3e6cbfb465cbf": 3,
  "638f773a4d7d2b2917bbc4a5fb97f359a15d5726f670a93e1748f1da5e13faf6": 3,
  "645fe6e9eb12f8d614cee8964496ba8ca05e863dab4b384308de5106fba655a1": 1,
  "656fb58a9e1e500602ed3fcac74512b170d0917c8543c90e0b0f71621144a5de": 2,
  "6708d553f09b5db4d1be6f8d9e8be4c8a8a0cfe8187a11525e782eecb2909863": 3,
  "6749c654326cf1344e09058bb57a0a97fd3f3584afb8c64223616ca8564d55a7": 1,
  "6856c0ac189386d764d8b67a314c64bef7f033ae8725ae1db892cdd19e8ffd19": 1,
  "6c08c0739846b0282e66dc113d17f07cd08e7ec8ff71f89367e65add2fd4897c": 1,
  "6f638e09aea8ff22f794c9c1ffecc1dea045d981fa7e4c47948f69ae1ab8f03a": 2,
  "6fa7840bac7cca56d332764f2c2bc724bcc75a264455df88f16ebf89337be812": 1,
  "70abf580f8821d62b88b88fc169a365df6a6855e93457e51ab4394efe1b294b9": 2,
  "7114400451c4e700a90951b0e6d8bfe3e13f331d32a4d4c35b8e52941f27f709": 1,
  "71f194ecfab40c57de929dc3e1713841f026cdeebae2315f9d5b9ef1dd10c1a4": 1,
  "7705b7c6115d9885741568003b835d1e5497113f7fac90022e379b9803cc0704": 2,
  "7eec432c31c1ae8255f69c84683c7144f48e6eff32865e43f35e52e5d75bbe4a": 1,
  "7f0ce66b2499b3187597efb366ebfa50a2df15e9671fc234d7c59bd06da60516": 2,
  "87ef6fb3f5e3997baff43868f3df9752563268d4494a0e76d4acc28de9a5d4fd": 1,
  "8f4d9d6e7eb4cacf55869f3c4a62f3bd5b40cb5b0624fa769d70896e8cb241bd": 1,
  "90b94c53c98a48b20c4b676267b3585d7b08dae8e9c9e2bb51e84fb5648d3f68": 2,
  "935e18d2394278feb984ea26cce3dc4fdc7db4f416b91167cb4fc119bc2ef95c": 6,
  "94a9b28b30eafd19e697492bd13e8c9ebb0d72ac0e7cf548e12543513400a125": 1,
  "990e400ae0760fe5461ad0d384eb9f2a1b7545677bc270aa07b80efc732e4b49": 2,
  "9d45344cebd1c2aaf60fa0b5e0eb12fb7a6225b4b3d889a3a43713555edf3835": 2,
  "9fdccb08537c591f052aa6fef3e185c2e3bdc1671f68d32aae95b6552e6f3aa0": 2,
  "a1c7d14e006d1a5f22ee2637fefb8102ce845ba85d33099bb9c4ae23650c012b": 2,
  "a40f4533809a7bcc26e71d7acdc8f522b5e7698af22953423a829a018bcabd22": 2,
  "a96cd584ee63e3579ed737e7e16b5d9e7a13bfeb31425a2d1db86a0aee241a6c": 1,
  "af1a13a702510493cc1bc790d8d2d0de7e9ba687975967df7385687ef3ec2a06": 3,
  "af3b87030b80823e9a54a2d1edcc82f4be10870adf66dadfc82bc73d357455f1": 4,
  "b498d765a404717df08453bc0be21d3e71ae3b343ecd5f7cdf8bd0108d33ca87": 1,
  "b73dc66c669a40313cf3eb7fcc201b6a09e79ea33ee20e91e479727a6e76cf16": 1,
  "b8074b81e057c1687079542577f9479ff1a4b2994a5e10b645a6af9c9a0f4a53": 2,
  "b99a98e9cb21966fc7e7d4e97f2eb447782a1a4748f518dbdd7c1d0b15737360": 1,
  "bcb3260219c91791edc17ac08e0c0012d8551e8c33c3ece1b38abea24001daad": 2,
  "bf0ae318064e740d072452ad250c51223aeda2462ce2151bad1908c3060647f0": 4,
  "c1fc407f32c5eaca4c4b521af2def73b80ad02a7be6ec443e6dd77bb844fe692": 1,
  "c26a7eefe278956404034994b01bf03367ec6d9c969fb0d377d53bee370437dc": 3,
  "c477297786b88be2b8e4a47fcc2d436319fde781d0f89f6215394c04623ed3bf": 1,
  "c918f0f7491161bef966e08783ddd5abbf71b859f5d45780dfd3e7d26c870932": 3,
  "cb5170d1de391ab18958af56052f8ddce5bdf178e05d99639e8402e27f5702d3": 3,
  "cd739aa87d06c6631474e075b3ff1bdff5a2440ef5a367ecc4e27159d49d5d26": 2,
  "d286561ce2fd5fd6df99acb22d67aa890dc20f24f39b44f2b9fb87738bbce4f4": 1,
  "d470c3fee5c1db5eb1d398bbbc024ca8038fa93f9b06084534074b56b101960d": 1,
  "d49cead8ea63a8908dd59178a51485a1317c96bc55d8e506333804dab1850447": 1,
  "d7234bc3d5829714f7a00f42945e66e14c314fe909bac1fb599bca309b7c5832": 3,
  "d723c855919ceae4d4aacd5360a5f2e36293f106d3a8d611d89dce078c3aa2bd": 1,
  "d975ecaea7047587daf65dee8413012f6b354e42cc99b351a4cd382d7d565d65": 3,
  "da97696faa8615b39b41fb6d226bb81a2a26964bdef2757f8b334df382d6243c": 2,
  "daa8c75a165ffa771fbe6976dd7ca040c533fe59436f6a4ece9996bf68654ba6": 6,
  "dba098be836ea298ec9fc0db213940eb95fdb0b68c84f7e2b989df3ed44ced7b": 1,
  "df36b129f44b0c44217b15632ff879e8fb30e06a115e870abbb541c73fd6bd91": 1,
  "e165572681f1f8fd07dc39b5fc6c193ade506c4825832c1be21857644f640207": 1,
  "e338ae2744d1cc5615a0eef92f0fe7af3946684148ad423ef895f44cc899317a": 1,
  "e9001455ba4d1267bfe98a12c9dd950389ff148acffd5013588a4aefcf869d67": 1,
  "e92dc8470ee102ea912bb6db9bcdb809f09e6410e45a57ab5042e8a8a8c15cf4": 5,
  "ee9078ed863e5fdbd65db61d7a9d8dc5644c9ff44f8117bdd986dfc0530756dc": 1,
  "f1c4f5047a9190b6c380ea388c9ea302904c98479304c8b25240e60f037d3944": 2,
  "f232888199b7f0f72d8243a64d07ba019b309da8a4e6f20c509ef0ae99868a9d": 1,
  "f7ab193a5b177bfb90da540d736c44290be47799feff6a91301c7ed619426f16": 5,
  "fa7dde82e821b9a86f132f949bac10e3ccba5595744c5f7cc87c281a61dee578": 2,
  "fba82b2a79a10810a7dc9097fa620f658e6aaad31b73287db5688e81b27ec537": 2,
  "fcfeed0422cb314357341a96fb3d1c78de1ba2658e7dd02c5c754216fab1b886": 1,
  "ffd16ab786fdde7330dd74d5c6a3b87ff6a35fd8827521edd72b21ffa302bf77": 1
});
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-04',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|'))]??0;
    return '—';
  }
  function note(scope={}){
    if(scope.store)return '';
    if(!scope.region)return '上海全司255份，含徐汇一店19份、Hmall旗舰店9份、Hmall中心店6份。这3家门店不计入在售业主面见范围。';
    if(scope.region==='徐汇大区')return '大区合计含徐汇一店19份，该店不计入在售业主面见范围。';
    if(scope.region==='滨江古北大区')return '大区合计含Hmall旗舰店9份、Hmall中心店6份，这2家门店不计入在售业主面见范围。';
    return '';
  }
  root.WBCityReportDecember=Object.freeze({month:'2026-12',date:'2026-12-04',count,note,headerForStore});
})(typeof window!=='undefined'?window:globalThis);
