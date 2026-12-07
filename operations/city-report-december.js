/* 2026-12-07 08:02导出，按上海发送门店、发送份数汇总。只发布分组和匿名匹配计数，不公开姓名、工号或逐笔数据。 */
(function(root){'use strict';
  const rows=[
    ["陆家嘴大区","顶级豪宅部",{"A组":4,"B组":2,"C组":15,"D组":17}],
    ["陆家嘴大区","陆家嘴滨江店",{"A组":6,"B组":8,"C组":9}],
    ["陆家嘴大区","陆家嘴旗舰店",{"A组":3,"C组":9,"D组":9,"E组":1}],
    ["陆家嘴大区","陆家嘴金融中心店",{"A组":3,"B组":1,"C组":6,"D组":2}],
    ["陆家嘴大区","星河湾店",{"B组":4,"C组":2,"D组":5}],
    ["徐汇大区","徐汇一店",{"A组":16,"B组":4,"C组":5}],
    ["徐汇大区","尚海湾店",{"A组":2,"B组":7,"C组":1,"D组":12}],
    ["徐汇大区","徐汇滨江店",{"A组":5,"B组":4,"C组":1,"D组":4}],
    ["徐汇大区","嘉御庭公馆店",{"A组":1,"B组":3,"C组":6,"D组":3}],
    ["黄浦大区","复兴香园店",{"A组":12,"B组":3,"C组":6,"D组":10}],
    ["黄浦大区","新天地二店",{"A组":9,"B组":2,"C组":1,"D组":1}],
    ["黄浦大区","新天地一店",{"A组":4,"C组":1}],
    ["黄浦大区","黄浦滨江店",{"A组":8,"B组":11,"C组":11,"D组":4}],
    ["滨江古北大区","融创滨江壹号院店",{"A组":8,"C组":2,"D组":15}],
    ["滨江古北大区","Hmall旗舰店",{"A组":6,"B组":5}],
    ["滨江古北大区","Hmall中心店",{"B组":3,"C组":4}],
    ["滨江古北大区","长宁古北店",{"A组":1,"C组":3,"D组":2}],
    ["花木大区","浦东别墅旗舰店",{"A组":6,"B组":4,"C组":15,"D组":4}],
    ["花木大区","仁恒河滨城店",{"A组":3,"D组":2}],
    ["花木大区","御翠园店",{"C组":6,"F组":1}],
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
  "02677783fd528040d837bddc3cd80ace4e185dae6c17e6c3a27d397a97857838": 2,
  "042febe809ecd88076863e45f6a482dd59ac35e8ce44fe59872a3d23cfff4a7f": 1,
  "043d934594f79aa7d897c1fcfd7154cb176f8df5810cce562edc9f5e83cebcd5": 2,
  "050787df67d8f3e9913e11c97cc5870d78e2ff74f72e11edcd7861eda356b615": 3,
  "08869b4835c0f0ca3f40a00ce309c51379430c87c9d83083bbef307d37e24e39": 4,
  "0959c49d3a997b0f4dbd1d3fac0daaa9af9e72357693af8bffd0796032f74209": 1,
  "0e3348dfa2027e342f9901a4efb6c8ab9cc71712278984267d3dac1599207c8a": 3,
  "0e764f53215e4f60ab37fbeb7189322cc13899e02be637460e795ac9294877c9": 8,
  "0fabf7837fe64aa42b4f45ce8c7c344cb177f092a9bb266aabe8f14b3b01a64a": 1,
  "1084142ca9cef8bb913162713af4aa85f9f22c460f8408363463f22bb84d2881": 1,
  "10f2a1fd36278d0a65255ee2b78d0b9847aae6f5a9ce9ed4dff56d2c1ad34269": 1,
  "136a1c650a98199764ac2343a3b32d4e1739d8a25e3db9c881e693d2bc98c2c1": 1,
  "17b69455b486abed3bcaeba4aa2933bb37e2b05331b3d12f4bd1463562d0bbdd": 3,
  "181d49f13a522baeb3ee763c443b5d890e9ed7d36ff86be86e938238b8107efe": 3,
  "18891747848cd5281c47661552bc4e1529ae396b14bc3c3379f37ca601de6d45": 1,
  "18d96e97e2ba6a145d2dcca844bc16cd598fa033355d3339ff830332269578d3": 4,
  "19c5d0344de565f37b0436942c55b44bf81144c1389c47c3495277bf90b02540": 1,
  "1c41a03da7be7436e8fd86636a66b1ecc09c411a54c83409fa202baf06e8a899": 1,
  "1ca1b7a5fa4f04a93f72536feebadea150ddc833bc8825bbbf6282047ab57bd4": 5,
  "1e267fc20fbed59a6e5564326f6f1296a7315d3c8f33ac847079f3d3314ffa5f": 1,
  "2164e43081b58d243c40275f92431a7fac15768d8cc1f45caeda6b93d16b514e": 1,
  "22da4c7ed851d0a889b4652a0597885e194c45414b08a15513ec477a532a57d8": 1,
  "2a3a57f54071f13ca9eef40e6150a77d284cd96f1dc6eb7aad584e8bccfaeecc": 2,
  "2c64884dd3663ca105e4b803dc6f624f25b9f1479fa60976d1d20d22bd92b2be": 2,
  "2d270cce5fd4967eb77f8b153517bb800d2beda89477d767f745aa295b4ceae9": 1,
  "2d77468c4805dfe3a59a95b08b94b7a6790648c8cb2731327336704e1be4d15c": 1,
  "2d848e86205c97fcb8b806077f5189d6d0824ccc810628e9a579493eb0261952": 2,
  "2e4a1bb4169619d1cbe7fef470373a751b516754f9319c8d65ce8c94c844c5ed": 2,
  "338f76d0cd57ece58894ca3015f09f7746915952bf545043e6794ec33602775b": 1,
  "33fbb631995cf3c81b3888e062f02b6b36f0fcf224d51ba0c1dbc744bd4991e4": 1,
  "34e3c891a548dbcf11d1eee41a31f015a0d5e04e7f6aa4adfd8bea021f20912f": 1,
  "364d573b9ce487768e81b26f68f0e8d470add5fb20c75fc8fae72effd4d439b9": 1,
  "36a1008dd048a2ce475e8aa5a58db3037f7204976b9068f7430fe6e9633cf905": 2,
  "385baeec5e76980d0f32a639b80aaf995217b0234088ae00d7d8b91d934c8c7d": 1,
  "39dd9f7a5059704b00a7fd63a944ce78028390b65bdfeddc10dae860bd0e8c7d": 2,
  "3bdeef57c59741f45c65c004c25e6ca31d8cd87ab34de489a20949a6512908be": 2,
  "3ea54f3a8b0284bb65a7cdbbb5789eb47157b7e456446f288257079570bf9b43": 1,
  "40b5aede9497969a1db3ae11db5128472a1143e19c49a59e54dc29d665155097": 1,
  "45346e538f0e074eb62ecd64b26743491dd3120ca92ade4e4b5d4c517034759e": 2,
  "4564d382015f2af3079f6214838fc531102e82fb3fa47a9644c2574d945b1579": 2,
  "45942432e39b7c633f50fbd3c3a9a37ea5511a8074d9fa51a7b81629b742a87d": 2,
  "47e89520f23d9a5ac6db109aa5ee4e231e67db8d450e20b81b0e8d1064bd2fe6": 2,
  "49ca8062fab1f36c5f99bf61496bf4eea6d245aece14a9d3d28ab33a4948744d": 3,
  "4a7a5651f134113413290dad8651e438cddf3d841e60d3bcd1b69cda0131bd81": 1,
  "50334bda0cf7aa266723cb34d134d3630e3c9f8cc6b2c9a44c9f06893ad5d0c5": 6,
  "5074de1c71578eb2a11042b98dafdf6700526328d7426f56395e10454ca82235": 1,
  "518f84371fc9e25b8229e689095990f6f39d69efd0146827171c1b73f9b4a634": 2,
  "51b24c9dc5227655d4cdd7393bf9bec09d37c0c285503d374252acd408b208ee": 4,
  "51db225818e571823f3b06d55601637548ff6396beb355e210a53616ae58e545": 1,
  "52a244a7d53bce9ad375b5a7d0700c686abdec1c1b7ef8e611536101c3d73505": 2,
  "542471f1b3654b328866d36d8a1c599054bd73d2abf6ac4c1314b6c0386e9f04": 4,
  "5666d7c011d87c2e3460102674eee7559fcad7aed7ec7f0b3c98246b6725ca6d": 2,
  "570bb3cecc6f7f9d2d8a75cd081031ad0e0451b7a3ad495f1bec3c47e0fd23b8": 6,
  "57dec6365f1ad5f4545c770c5317d1039b6e73b5a9ef105628e4c8a08bd7634d": 2,
  "5d9ec478da01c577246db14aeb9f90b86497dc6f6d47e47578e08169ae0a3cbc": 1,
  "5dcb3e57341099eb8789be2bf09053548704b6ccbb0f862921c46553b781cacf": 1,
  "5e365898b9ece0dc86f6f420f20f75063c0a4ac7d1ac19039bfaa0ff760a3ff4": 2,
  "5f5a2342c30ffed3b41e8b0d8ea0abc9330dd9b8ac30cfc88c06a524fc2999f2": 5,
  "61b8819b670126ffa549e5bb1d6479dee671ed39a325f7f189f96246f2c7dc81": 1,
  "61cf1460476632f2d666172e697df7dfe49356f79b9135084c6d31f7c0f01a0c": 4,
  "6625f62c97270a2cb51fe9d812c8fef85790fe7260dfd75a62c89d3ada953ec6": 4,
  "6764b29c211b387c28ab50f6ed9a141d5c84e9b4acd73b063514636b643857c7": 1,
  "68db219809d4fc0b4e99bb24426745fe88c8e6fef51995fb936dc051d2739033": 4,
  "692cf719740db327c727617f6e46ea4f143c17b42092f2eda93bd014f37fd496": 1,
  "69a4cf128e2580715d5c36d1724a8b64f5bb8a8f5b81874984e629da502f045d": 3,
  "6c195f95d08482a8a827f4ca882f4f21d4f185af23839fc893b2efc5bf5727ae": 1,
  "6c3d170689100ac6ac7517e3a0be6674c971753d797514fb3542a692d5131efb": 2,
  "6fa04b28b97685cfd4f2e99eb185eac188c6d9b6cb684ec1cc2fb65921d67ce3": 3,
  "73fd659b7d1225228486ae41b803d2a0fd81da9057f5b6a334cf82a61d476fb9": 2,
  "78d41c065305f978fd9ee7a160fadc0c1c2a08e829843e601768cf0a1aed7afd": 1,
  "7dc9c6d734d243425e5276e7ba8ffc944a14967326d36f610aa7159132fe7e65": 6,
  "8119f0e80299bf3ab16d6ebe21f5528885272434500f95aa1447b058fbf144cd": 1,
  "81775054d6df169408d1681bfa10b121088554e56ac91761285c2cb07923f6ae": 1,
  "83a06f03619e644e3714d5c8121bd0b7ddbf4f8aa9835bd2e857ba3365a6d707": 2,
  "8578c9d278b1f42764930596452903b79eed320c06dac9fb80e1e7b1a7bb4519": 7,
  "863f0a23533841e3514a5b1156a7446ef993b013ab002dd803463679a17a12e0": 1,
  "871c1597c423d8611cf506a684951646b906d96591513b367ecb2bf7b0f7b27c": 3,
  "87ff201d7099690e2b73aba016a4d0b7dafb94436892fff474fc9edc314186e6": 2,
  "88bedf3956b9884eb7fff35b0e7cb2d23331158ea783ad6615efa34aca00bd66": 1,
  "8cda1957858658d782d83b4fbce541d4550d774301756cea5aca15673db3715c": 2,
  "8ee5174ad197dd1e902bcad30724708bcc731eb72a22302bdf5f19fcc0cedda4": 1,
  "8fecb5d0532c668f617fab76e26d73419fabb4cdee69bbeed6b4d3f71aee2a85": 2,
  "9276806373e9e673453b14b37fc229840efd13f0681c43bccbf1a846ae3c99d2": 7,
  "946acec52d07bb1f538589acc1910c5e9d74533c32d28627e6b41c640aef682f": 5,
  "95dc47bb63b17084d2bc462a7c08bd5678743b8fc249eb439b0befbfa5a6d8b7": 1,
  "987aeb6f528960708f12fc8d72c99166f667c226bc7747d5f5fd6e151c315318": 2,
  "9a8f69cf97eaf828a94badfb55daa8f599d76935f3b84ed0f1ed2b192a81b720": 2,
  "9b476990f054315eebb229a63a12caeb3f665000296fcfe7d9a1e32fea3e1d6f": 1,
  "9b58dc8f4837df3f0cb6c11c5d9d475788f200b820262ddf846c1fda067ab410": 1,
  "9b9482d8439570ad39fef5e83a275370f73c2ecfb71c25b9819784f65b7ccef4": 7,
  "9c65a3a6218626956f1d3284784905468a362f86e621622d08e951ee2605b7fb": 1,
  "9db6a740f69e4ccd1e584851e53e842756fc2fc28abee1cec7dd5fc75b17cc26": 1,
  "9ef668cc68700c7805b35b05699cf6343e3d64dd0005ef4b86dbbccf95bf1df5": 6,
  "9f63020416966998cb138eff2b3cb2be01c465c3f792d03b55b145aca81fd015": 2,
  "9f696a0be30367fe44a80675db5883c5109ed8ac85fdea550b30bde868f78144": 1,
  "a2d14c74c7540918d05cefb394016719283fd5794971257838fc5147e684c9f8": 2,
  "a508d69100858b7e31c34646716066ca7df471c7dbe1a202741f84f7ff69d85c": 8,
  "a96a0d3c30ae72fb99b7cd708d2a892ec86199acad9639d4eea2ae22130fc05e": 2,
  "aa65dc8cd871cf5490454906e39627e997d998ade1abab7d44f57154469cce9a": 2,
  "aae0540c7ad9807ef5b384e4293eef624221e69bcebe038f561fce177c5d535c": 4,
  "ac75166cb7c54e799303be8b87b644fe3c1d99efd9c5fe7f822da7d755fc27db": 1,
  "aefcf54b36aa44d0435aa9e241be4c22c2e89272b5e408a079084e9269dc25d6": 1,
  "b0c2cd54bfe83764e753c7d303fbbcb6f93b1e020d11ce9732afdc01fefca76b": 1,
  "b0e399bfe5321bc6f44fc0b87e0c9e8f6e3abd75441941f61d0a7fa1cb2ad826": 4,
  "b24f349e1427ddb03cb7110089be34fef1a5c822bd7856a04b8b87bf1a389a04": 6,
  "b372724b5f1f3b4cb6c30009f6803dfe640675368f89c882a4f9b5ba4d69e124": 2,
  "b6e6880cb0a44897a23ba95e5591207580d5ecb242c7df6ab0460084342ff9af": 4,
  "b707641696fad5496674f22719413d577358c4f3fb9e8250643756899efa50cf": 4,
  "b718d59e788b65678b93ad4087be82029c022ffb45c3c9e0e8ffc52045d04541": 3,
  "b84191a36239f025a9b8a5dec42d4f312a3f6e2705507ed682f2bc7447fb98b0": 2,
  "bd15f14b7aa15d6f05a3e3a7bb3be51ff50a5b5da0f00da5833d049c1c4ab738": 1,
  "bd6b5d6662da7865ae4a7eb67be9199641b23e38a3cfb329969ec4b650accb0b": 1,
  "be9e05580b7efceb75a44a173d1131ca42ef3f5ef671fb15297d13d15a776dc2": 5,
  "c5e150cd4b919bdbb4600d6d73f0100c072ffd9967043f97b8108876d17101e0": 7,
  "c6f39153af32071614392d0b9eaf7bac3f30a3fdb9ea2a6cb75368f9336474ca": 1,
  "c964f16a898401e9f2faf69b2c4719cdd55fd2470f8cf91d37ad4f5f1e64dc92": 1,
  "ca480696db27ac64195078aeefaf1d1f9ca660b8aa1a383b6bcd4e471f914e74": 1,
  "ca4ef5d8c3d0a77fa6a8da5cad34a0952a342eeba9e9bca5bdbabcf859f60be4": 1,
  "cc6643d5dd3b04a9bf79b7f092d10eeaabc8c64167acae936c9ef1a129c037c3": 1,
  "cc85329e2f56eeeb106e3c77c5dedcd1119e103a50b84a2fb91c747199013625": 3,
  "cd0c3e9caab7382b9684b58ce964b5b1060b6609b32cdb0a8daba548664671f4": 3,
  "cdbbc562572c124a05f59b0e1160ea51e340d4baec33d974e8193d3851fc888a": 5,
  "d7e7a0640413f090712365580c1f4e16f120f1b759e5318c62da42f9172b52cd": 1,
  "d84df76cd49003a98180bd2798f0ef33b83f8f67c0df5dde1a18557273391cf0": 2,
  "db3a9f02e21118113fcb6b9450c6c5ea7b5f12eb0d2b98bf01d22fbb5af7426f": 1,
  "dc18287645742c2704d5cd529ace2b51dd766ad9a0536b91d1ce826a4717940b": 1,
  "dca266ec4e2a92e3d90de5119d508e9975faaaf15cec12d690bcc599d4b1f33a": 1,
  "df208f3044613f1562833b9748aef8f5a9662dfd86f2a3d93b0a33d6ff23f071": 2,
  "dfa0f2814b5999d91f63bbc69a556a25075feecce021dfe7bc055a036e3b7510": 5,
  "e17700d81bb9e277589776be0dcdf8a496ab463c0465eceff94a6e568e13d65a": 2,
  "e23c2538d5f37208c9e49b0bf334597780820e98e73dca66f71f519734ab2ba4": 2,
  "e2aa358332dac204db6ecca46d2bb43a41ec3d8228c46d83cc410d246860f467": 1,
  "e3757dc10bf7b25218a6f208cb396ce5e8610df63f1ddb7bd3a4cbe41288435c": 2,
  "e3f640fd6b087a9fa901c4574f17a4f919c3716cbb1617a155bdee17fe14307b": 1,
  "e4c87b7881dc460def8709d66fd2aaf28f93a953ab3eb618bae41e448ee50cc4": 2,
  "e5a9ef2270ab372f4777c9624495671ec3f0409d5d4440613baec10605bdade6": 1,
  "e6a013d10639c021baf7ffab98b1d3c80acabcfc24aec95744752adf5b4a8195": 1,
  "e73c2b6260edbe65b483d235d213d342e765ec86b91fcafcc80d019cf43dbb79": 1,
  "e77a4a4838f47fd317a916bf1405d8f2f47562fc75b2d7898ac2b185b4afbc96": 1,
  "e862423e308bf7d2a4c304539d8354d17d70ba52dbcd2362371bb32dff08c8a3": 5,
  "ea5a4e6f4e4d040c60608413b2b3c60a585161da3dc65f0f8b76b1a4e131f69f": 2,
  "eb5d9e27dc465a7b631bcbf5a41f11c3eaa58ab91160715a1f3ecdd43eea0781": 4,
  "eca277a76c9256a3065e46677b4d268ef0fbb82a735200c9e80a9d395907c117": 1,
  "f016f3a04e5a62523e82d818a2ea237a487d737e613a6648086ff17d5aa1cb7c": 1,
  "f325b6222f9b3a747e2a68adc407ca9589d415b237c9de52da9b09638d1725a1": 2,
  "f5ea6b37a1bc4c68372f827d95b32743aecc8753b5f869e24d2c204f06685420": 2,
  "fa10a100b7e2fa94f8b0a13a99434da011da425a3e62cc474f541356c7e6fa8c": 3,
  "fba2cc0739725eaabcb533e000860af23b5b518ab217c2da2274f573ab8286e6": 5,
  "fbd938e5347fafadbbaef070559d3090108219b420542c6e4c82713ab3f4384b": 1,
  "fca6b71490599bdc1e53615f5a1702feabc89c5d597375a64f26d6fdfe1aec9e": 7,
  "fd2458aafc57abc67ab3ebe404beb08fa09155db04c96970d17792c8db74c972": 1,
  "ffcbeec0a50a666e4038e8f44606f649bd18cda6f024f971cbf0eabe4983ee2f": 1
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
    if(level==='advisor'&&row.name&&row.name!=='—')return advisorCounts[sha256(['2026-12-07',normalize(row.store),teamCode(row.store,row.group),normalize(row.name)].join('|'))]??0;
    return '—';
  }
  const monthCounts=Object.freeze({"顶级豪宅部":7,"陆家嘴滨江店":5,"陆家嘴旗舰店":8,"陆家嘴金融中心店":2,"星河湾店":5,"徐汇一店":10,"尚海湾店":7,"徐汇滨江店":5,"嘉御庭公馆店":6,"复兴香园店":7,"新天地二店":0,"新天地一店":2,"黄浦滨江店":19,"融创滨江壹号院店":4,"Hmall旗舰店":4,"Hmall中心店":1,"长宁古北店":2,"浦东别墅旗舰店":1,"仁恒河滨城店":2,"御翠园店":3,"碧云店":0});
  const sentSinceDecember=Object.values(monthCounts).reduce((a,b)=>a+b,0);
  const lastSendDate='2026-12-06', exportedAt='2026-12-07T08:02:00+08:00';
  const subtitle='城市报告累计送出截至12月6日（12月7日08:02导出）';
  function note(scope={}){
    const n=s=>byStore.get(s)?.count??0;
    if(scope.store){
      const str='12月已送出'+(monthCounts[scope.store]??0)+'份。';
      return scope.store==='御翠园店'?str+'累计送出含上海版6份、广州版1份。':str;
    }
    if(!scope.region)return '上海21家门店累计送出'+total+'份（上海版353份、广州版1份），其中12月送出'+sentSinceDecember+'份。徐汇一店'+n('徐汇一店')+'份、Hmall旗舰店'+n('Hmall旗舰店')+'份、Hmall中心店'+n('Hmall中心店')+'份计入报告送出，不计入在售业主面见范围。';
    const monthTotal=rows.filter(([r])=>r===scope.region).reduce((s,[,st])=>s+(monthCounts[st]??0),0);
    const start='本大区12月已送出'+monthTotal+'份。';
    if(scope.region==='徐汇大区')return start+'累计送出含徐汇一店'+n('徐汇一店')+'份，该店不计入在售业主面见范围。';
    if(scope.region==='滨江古北大区')return start+'累计送出含Hmall旗舰店'+n('Hmall旗舰店')+'份、Hmall中心店'+n('Hmall中心店')+'份，这2家门店不计入在售业主面见范围。';
    if(scope.region==='花木大区')return start+'累计送出含御翠园店送出的广州版1份。';
    return start;
  }
  root.WBCityReportDecember=Object.freeze({month:'2026-12',date:lastSendDate,exportedAt,subtitle,count,note,headerForStore});
})(typeof window!=='undefined'?window:globalThis);
