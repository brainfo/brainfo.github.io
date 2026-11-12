'use strict';
// Su Shi, Nos. 425–434. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// The Mid-Autumn of 1073 at Hangzhou: the tidal bore of the Qiantang
{n:425, title:"八月十五日看潮五絕  其一",
 text:"定知玉兔十分圓，已作霜風九月寒。寄語重門休上鑰，夜潮留向月中看。",
 about:'On the fifteenth of the eighth month of 1073 Su Shi, vice-prefect of Hangzhou, watched the tidal bore of the Qiantang, which runs up the river from the sea and is greatest at the Mid-Autumn full moon, and wrote five quatrains up on the Anji Pavilion (so his own deposition in the poetry case of 1079, as the commentators quote it). The first: the full moon, and the tide to be watched by night.',
 c:[
 ['I know the jade hare will be perfectly round tonight;','already the frosty wind blows cold as the ninth month.','玉兔','The jade hare: the moon, where a hare pounds the elixir of life. On the fifteenth of the eighth month the moon is full.',
  S('right','river','dusk',[['moon',{x:.5,y:[.4,.24],r:.036,glint:1,mv:1}],['fig',{k:'scholar',v:0,x:.3,y:'g',h:.22,dir:1}],['plant',{k:'reed',x:.12,y:.99,s:.15,z:'fg'}],['tree',{x:.78,y:'g',s:.3,autumn:1,seed:5}],
   ['leaves',{kind:'leaf',n:20,wind:3,at:2}]],{bank:1,far:'hills',wind:2.5,seed:15728})],
 ['Send word to the gates, gate after gate: do not turn the locks;','the night tide is kept to be watched in the moonlight.','重門','The many gates of the walled city, locked at nightfall. Su Shi asks for them to be left open, so that the tide can be watched by the light of the full moon.',
  S('left','town','night',[['wall',{x:.3,y:'r',s:.1}],['lamps',{x:.26,x1:.34,y:.5,n:2}],['moon',{x:.66,y:.2,r:.036,glint:1}],['fig',{k:'official',x:.5,y:'g',h:.2,dir:-1,say:['l1','l1e']}],
   ['fig',{k:'villager',x:[.2,.6],y:'g',h:.2,dir:1,walk:1,at:2,mv:2}],['fig',{k:'farmwife',x:[.14,.52],y:'g',h:.19,dir:1,walk:1,t:['l2+.6','end'],m:['l2+.6','l2e+1']}],
   ['waves',{y:[.51,.638],rows:3,mv:2,at:2}],['mist',{y:[.638,.772],mh:.03,al:1,mv:2,at:2}],['mist',{y:[.64,.776],mh:.016,al:1,mv:2,at:2}],['dust',{x:.5,y:[.62,.725],w:1.1,hh:.04,n:80,mv:2,at:2}]],{tx:.3,bank:1,seed:15728})]
 ]},
{n:426, title:"八月十五日看潮五絕  其二",
 text:"萬人鼓噪懾吳儂，猶似浮江老阿童。欲識潮頭高幾許，越山渾在浪花中。",
 about:'The second of the five tide quatrains of the Mid-Autumn of 1073: the roar of the bore, and its height.',
 c:[
 ['Ten thousand men drumming and roaring cow the people of Wu,','as if old Atong were floating down the river.','鼓噪 · 阿童','The bore comes in like the army of Yue that crossed the river drumming and shouting and routed Wu (Zuozhuan). Atong was the childhood name of Wang Jun: a Wu children’s song ran “Atong, Atong, a knife in his teeth, he swims across the river”, and it was his fleet, coming down the Yangzi from Shu, that took Wu for the Jin in 280.',
  S('left','river','day',[['waves',{y:[.413,.538],rows:3,m:['l1','l1e+1']}],['mist',{y:[.541,.672],mh:.03,al:1,m:['l1','l1e+1']}],['mist',{y:[.543,.676],mh:.016,al:1,m:['l1','l1e+1']}],['dust',{x:.5,y:[.523,.625],w:1.1,hh:.04,n:80,m:['l1','l1e+1']}],
   ['fig',{k:'villager',x:.46,y:'g',h:.2,dir:-1}],['fig',{k:'farmwife',x:.53,y:'g',h:.19,dir:-1}],['fig',{k:'child',x:.58,y:'g',h:.13,dir:-1}],['fig',{k:'villager',x:.66,y:'g',h:.2,dir:-1,v:2}],['fig',{k:'elder',x:.73,y:'g',h:.2,dir:-1}],['fig',{k:'woman',x:.82,y:'g',h:.19,dir:-1}],
   ['banner',{x:.4,y:.66,fs:.05,pole:.28}],['banner',{x:.9,y:.68,fs:.045,pole:.26}],
   ['junk',{x:[-.15,.44],y:.6,s:.1,sail:1,dir:1,ghost:1,halo:.15,at:2,mv:2}],['junk',{x:[-.3,.3],y:.57,s:.08,sail:1,dir:1,ghost:1,halo:.15,at:2,mv:2}]],{bank:1,far:'hills',seed:15765})],
 ['If you want to know how high the head of the tide stands:','the hills of Yue are all inside the spray.','潮頭 · 越山','The head of the tide; the Yuejue shu says that the spirit of Wu Zixu, drowned by the king of Wu, rides the tide, and he has been seen at its head in a plain carriage drawn by white horses. The hills of Yue, round Shaoxing, face Hangzhou across the river.',
  S('left','river','day',[['waves',{y:[.453,.533],rows:4,m:['l1','l2']}],['mist',{y:[.666,.752],mh:.03,al:1,m:['l1','l2']}],['mist',{y:[.668,.756],mh:.016,al:1,m:['l1','l2']}],['dust',{x:.5,y:[.648,.705],w:1.1,hh:.04,n:80,m:['l1','l2']}],
   ['fig',{k:'scholar',v:0,x:.56,y:'g',h:.22,dir:-1,act:['point','l1+.6']}],['fig',{k:'official',x:.66,y:'g',h:.21,dir:-1}],['fig',{k:'villager',x:.76,y:'g',h:.2,dir:-1}],
   ['mist',{y:.48,mh:.16,al:[0,1],mv:2}],['mist',{y:.44,mh:.12,al:[0,1],mv:2}],['mist',{y:.52,mh:.08,al:[0,1],mv:2}],['dust',{x:.5,y:[.62,.48],w:1.1,hh:.14,n:120,mv:2,at:2}]],{bank:1,far:'hills',seed:15765})]
 ]},
{n:427, title:"八月十五日看潮五絕  其三",
 text:"江邊身世兩悠悠，久與滄波共白頭。造物亦知人易老，故教江水更西流。",
 about:'The third of the five tide quatrains of 1073: growing old by the river, and the tide that sends it flowing back.',
 c:[
 ['By the river, my life and the world both drift on and on;','long now I have grown white-headed with the blue waves.','白頭','White heads: the whitecaps, and the poet’s hair. Bai Juyi wrote of “a white-headed man among white-headed waves”.',
  S('right','river','dusk',[['fig',{k:'scholar',v:0,x:.34,y:'g',h:.22,dir:1}],['plant',{k:'reed',x:.14,y:.99,s:.16,z:'fg'}],['boat',{x:[.62,.54],y:.57,s:.056,fig:'fisher',dir:-1,mv:1}],
   ['waves',{y:.6,rows:3,at:2}],['mist',{y:.64,mh:.05,al:[0,.6],mv:2}]],{bank:1,far:'hills',wind:2,seed:15728})],
 ['The Maker too knows how easily men grow old,','and so he makes the river flow back to the west.','西流','All the rivers of China run east, and east-running water never comes back (Li Bai). The bore drives the Qiantang upstream; 查慎行 quotes Mei Sheng’s Seven Stimuli, “the river runs backward, the sea comes up in a tide”.',
  S('left','river','day',[['fig',{k:'scholar',v:0,x:.62,y:'g',h:.22,dir:-1}],['boat',{x:[.3,.82],y:.66,s:.13,fig:'rower',dir:1,m:['l2','l2e+1.5']}],
   ['waves',{y:[.328,.553],rows:4,m:['l2','l2e+1.5'],at:2}],['mist',{y:[.541,.772],mh:.03,al:1,m:['l2','l2e+1.5'],at:2}],['mist',{y:[.543,.776],mh:.016,al:1,m:['l2','l2e+1.5'],at:2}],['dust',{x:.5,y:[.523,.725],w:1.1,hh:.04,n:80,m:['l2','l2e+1.5'],at:2}]],{bank:1,far:'hills',seed:15728})]
 ]},
{n:428, title:"八月十五日看潮五絕  其四",
 text:"吳兒生長狎濤淵，冒利輕生不自憐。東海若知明主意，應教斥鹵變桑田。",
 about:'The fourth of the tide quatrains. Su Shi’s note: at that time there was a new edict forbidding tide-riding. In his deposition in the poetry case of 1079 he said that the tide-riders, greedy for the prizes the officials gave, sometimes drowned, and so the court had forbidden it; and that the last couplet, about a thing that could never be done, mocked the court’s schemes of water control.',
 c:[
 ['The lads of Wu grow up at play with the deep waves;','they brave death for gain, hold their lives light, and have no pity for themselves.','狎濤 · 弄潮','Playing with the tide. At the full moon of the eighth month, when the bore was fiercest, the young men of Hangzhou went out into it holding flags, to greet the spirit of Wu Zixu, and often some were drowned (the Xianchun Lin’an gazetteer, as 查慎行 quotes it).',
  S('right','river','day',[['boat',{x:[.3,.48],y:.66,s:.13,fig:'rower',dir:1,m:['l2','l2e+1.5']}],['banner',{x:[.3,.48],y:.52,fs:.045,pole:.13,m:['l2','l2e+1.5']}],['boat',{x:[.56,.7],y:.6,s:.08,fig:'rower',dir:1,m:['l2+.3','l2e+1.8']}],['banner',{x:[.56,.7],y:.512,fs:.035,pole:.08,m:['l2+.3','l2e+1.8']}],
   ['boat',{x:[.14,.28],y:.73,s:.17,fig:'rower',dir:1,m:['l2+.6','l2e+2']}],['banner',{x:[.14,.28],y:.55,fs:.05,pole:.17,m:['l2+.6','l2e+2']}],
   ['fig',{k:'villager',x:.6,y:'g',h:.2,dir:-1}],['fig',{k:'child',x:.66,y:'g',h:.13,dir:-1}],['fig',{k:'elder',x:.73,y:'g',h:.2,dir:-1}],
   ['waves',{y:[.328,.573],rows:4,m:['l2','l2e+1.5'],at:2}],['mist',{y:[.541,.792],mh:.03,al:1,m:['l2','l2e+1.5'],at:2}],['mist',{y:[.543,.796],mh:.016,al:1,m:['l2','l2e+1.5'],at:2}],['dust',{x:.5,y:[.523,.745],w:1.1,hh:.04,n:80,m:['l2','l2e+1.5'],at:2}]],{bank:1,far:'hills',seed:15839})],
 ['If the Eastern Sea knew the mind of our wise ruler,','it would surely turn its salt flats into mulberry fields.','斥鹵 · 桑田','Salt flats: the barren, briny ground along the sea. The immortal Magu said she had seen the Eastern Sea turn into mulberry fields three times (Shenxian zhuan).',
  S('right','river','day',[['waves',{y:.54,rows:4}],['fig',{k:'scholar',v:0,x:.24,y:'g',h:.21,dir:1}],
   ['tree',{x:.4,y:'g',s:.16,ghost:1,halo:.1,at:2}],['tree',{x:.54,y:'g',s:.15,seed:7,ghost:1,halo:.1,at:2}],['tree',{x:.7,y:'g',s:.16,seed:11,ghost:1,halo:.1,t:['l2+.5','end']}],['fig',{k:'farmwife',x:.62,y:'g',h:.18,dir:1,ghost:1,halo:.1,t:['l2+.8','end'],act:['pick','l2+1.6']}]],{bank:1,far:'none',seed:15850})]
 ]},
{n:429, title:"八月十五日看潮五絕  其五",
 text:"江神河伯兩醯雞，海若東來氣吐霓。安得夫差水犀手，三千強弩射潮低。",
 about:'The last of the five tide quatrains. Su Shi’s note: the King of Wuyue once had the head of the tide shot at with bows and crossbows, fighting the god of the sea, and since then the water has not come near the city.',
 c:[
 ['The god of the river and the Lord of the River are two vinegar-flies;','Ruo of the Sea comes in from the east, breathing out a rainbow.','醯雞 · 海若','Vinegar-flies, the gnats that hover over a vinegar jar: Confucius said that beside Laozi he was like one (Zhuangzi). In the Autumn Floods chapter the Lord of the River, proud of his flood, comes down to the sea, sees no end to the water, and sighs before Ruo of the Sea.',
  S('right','river','day',[['fig',{k:'scholar',v:0,x:.32,y:'g',h:.22,dir:1,act:['point','l2+.5']}],['boat',{x:.58,y:.6,s:.08,fig:'fisher',dir:-1,t:[-1,'l2+.5']}],
   ['waves',{y:[.413,.598],rows:3,m:['l2','l2e+1.5'],at:2}],['mist',{y:[.541,.732],mh:.03,al:1,m:['l2','l2e+1.5'],at:2}],['mist',{y:[.543,.736],mh:.016,al:1,m:['l2','l2e+1.5'],at:2}],['dust',{x:.5,y:[.523,.685],w:1.1,hh:.04,n:80,m:['l2','l2e+1.5'],at:2}],
   ['rainbow',{x:.6,y:.62,r:.3,al:[0,.7],m:['l2+1','l2e+2']}]],{bank:1,far:'hills',seed:15876})],
 ['Where can I find Fuchai’s men in armour of rhinoceros hide,','three thousand strong crossbows, to shoot the tide down low?','水犀 · 射潮','Fuchai, king of Wu, had armies clad in the hide of the water rhinoceros (Guoyu). Shooting the tide: the Wuyue history, as 查慎行 quotes it, says that in 910, building the sea wall, Qian Liu had five hundred strong crossbowmen shoot at the head of the tide, and the tide turned away toward Xiling.',
  S('left','river','day',[['fig',{k:'archer',x:.58,y:'g',h:.21,dir:-1}],['fig',{k:'archer',x:.68,y:'g',h:.21,dir:-1}],['fig',{k:'archer',x:.78,y:'g',h:.21,dir:-1}],
   ['arrows',{from:0,x1:.3,y1:.62,n:6,rate:.7,t:['l2','l2e+1']}],['arrows',{from:1,x1:.42,y1:.64,n:6,rate:.7,t:['l2+.3','l2e+1']}],['arrows',{from:2,x1:.2,y1:.6,n:6,rate:.7,t:['l2+.6','l2e+1']}],
   ['waves',{y:[.518,.558],rows:3,m:['l1','l2'],t:[-1,'l2e+.5']}],['mist',{y:[.646,.692],mh:.03,al:1,m:['l1','l2'],t:[-1,'l2e+.5']}],['mist',{y:[.648,.696],mh:.016,al:1,m:['l1','l2'],t:[-1,'l2e+.5']}],['dust',{x:.5,y:[.628,.645],w:1.1,hh:.04,n:80,m:['l1','l2'],t:[-1,'l2e+.5']}],
   ['waves',{y:.56,rows:2,t:['l2e-1','end']}]],{bank:1,far:'hills',seed:15876})]
 ]},
// The autumn of 1073: touring the counties, with Zhou Bin and Li Xingzhong at Jingshan
{n:430, title:"與周長官李秀才遊徑山二君先以詩見寄次其韵二首  其一",
 text:"少年飲紅裙，酒盡推不去。呼來徑山下，試與洗塵霧。瘦馬惜障泥，臨流不肯渡。獨有汝南君，從我無朝暮。肯將紅塵脚，暫著白雲屨。嗟我與世人，何異笑百步。功名一破甑，棄置何用顧。更憑陶靖節，往問征夫路。",
 about:'In the autumn of 1073, touring the counties of Hangzhou, Su Shi came to Lin’an; Zhou Bin, the magistrate of Qiantang, and Li Xingzhong came out to join him, and the three went to Jingshan, the mountain of a great Chan monastery north-west of Hangzhou (so his deposition in the poetry case of 1079, as 查慎行 quotes it). Both had sent him poems first; he answered in their rhymes, this one to Zhou.',
 c:[
 ['Young men drink among the red skirts,','and when the wine is gone they will not be pushed away.','紅裙','Red skirts: the singing girls of a feast. Of Zhou Bin himself Su Shi had written that he never let himself get drunk among red skirts (No. 396).',
  S('left','room','night',[['lamp2',{x:.46,y:.9,ss:.22}],['fig',{k:'sitter',x:.3,y:.88,h:.36,dir:1,cup:1,act:['cup','l2+1']}],['fig',{k:'youngsch',x:.39,y:.88,h:.38,dir:1}],['winejar',{x:.5,y:.92,ss:.12}],['fig',{k:'woman',x:.62,y:.88,h:.38,dir:-1,act:['sing','l1']}],['fig',{k:'pipa',x:.73,y:.88,h:.38,dir:-1}],
   ['fig',{k:'maid',x:[1.05,.86],y:.88,h:.38,dir:-1,walk:1,at:2,mv:2}]],{win:[.14,.14,.18,.26],bed:false})],
 ['Call them down below Jingshan','and try to wash away their dust and fog.','徑山','Jingshan, the mountain in Yuhang, north-west of Hangzhou, where the Chan master Faqin founded a great monastery in the Tang.',
  S('left','valley','day',[['temple',{x:.66,y:'r',s:.1}],['fig',{k:'youngsch',x:[.06,.34],y:'g',h:.22,dir:1,walk:1,mv:1}],['fig',{k:'schb',x:[-.06,.24],y:'g',h:.22,dir:1,walk:1,mv:1}],['pine',{x:.86,y:'g',s:.3}],
   ['mist',{y:.55,mh:.16,al:[1,.1],mv:2}],['mist',{y:.72,mh:.08,al:[.8,0],mv:2}]],{fx:.66,seed:15913})],
 ['But the lean horse grudges its mud-guards:','at the stream it will not cross.','障泥','Mud-guards: the flaps hung from a saddle. Wang Ji’s horse, which wore brocade mud-guards, would not cross a stream until they were taken off (Jin shu). The young men will not come.',
  S('right','field','day',[['canal2',{hy:.56,vx:.6,near:[.46,.8],k:7,flow:30,bend:.06}],['fig',{k:'rider',x:[.06,.36],y:.95,h:.26,dir:1,walk:1,z:'fg',mv:1,t:[-1,'l2+.3']}],['fig',{k:'rider',x:.36,y:.95,h:.26,dir:-1,z:'fg',t:['l2','end']}],['willow',{x:.86,y:.97,s:.24,z:'fg'}]],{flat:1,far:'mtn',seed:15935})],
 ['Only you, the gentleman of Runan,','follow me from morning until evening.','汝南君','The gentleman of Runan: Zhou Bin, of the Zhou clan, whose old seat was Runan.',
  S('left','valley','dawn',[['fig',{k:'scholar',v:0,x:[.22,.56],y:'g',h:.22,dir:1,walk:1,m:['l1','l2e+1']}],['fig',{k:'official',x:[.1,.44],y:'g',h:.22,dir:1,walk:1,m:['l1+.3','l2e+1.3']}],['pine',{x:.84,y:'g',s:.3}],
   ['dark',{al:[0,.5],mv:2,z:'fg'}],['moon',{x:.7,y:[.4,.22],r:.032,at:2,mv:2}]],{fx:.6,seed:15946})],
 ['He is willing to take his feet from the red dust','and put on, for a while, sandals of white cloud.','白雲屨','Sandals of white cloud: the straw sandals of the hills, worn up among the clouds.',
  S('right','valley','day',[['fig',{k:'official',x:[.08,.32],y:'g',h:.22,dir:1,walk:1,mv:1,t:[-1,'l2+.6']}],['dust',{x:[.04,.28],y:.9,w:.14,hh:.06,n:30,mv:1,t:[-1,'l2']}],['path',{x:.4,y:.9,x1:.62,y1:.4,turns:6,sw:.05,fh:.035,at:2}],
   ['mist',{y:.55,mh:.12,al:[0,.85],mv:2}],['mist',{y:.42,mh:.08,al:[0,.7],mv:2}],['pine',{x:.8,y:'g',s:.28}]],{fx:.6,seed:15957})],
 ['Alas, between me and the men of the world,','what difference? Fifty paces laughing at a hundred.','笑百步','Mencius: in a rout, a soldier who had run fifty paces laughed at one who had run a hundred. Su Shi, still in office, is no better than those he laughs at.',
  S('left','valley','day',[['fig',{k:'scholar',v:0,x:.3,y:'g',h:.22,dir:1}],['pine',{x:.18,y:'g',s:.3}],['fig',{k:'rider',x:[.42,1.15],y:'g',h:.26,dir:1,walk:1,mv:1,t:[-1,'l2+.5']}],
   ['clouds',{y:.32,n:4,at:2}],['fig',{k:'warrior',x:[.46,.58],y:.32,h:.12,dir:1,walk:1,ghost:1,halo:.2,z:'sky',noscale:1,at:2,mv:2,say:['l2e-.5','l2e+2']}],['fig',{k:'warrior',x:[.56,.82],y:.32,h:.12,dir:1,walk:1,ghost:1,halo:.2,z:'sky',noscale:1,at:2,mv:2}]],{fx:.66,seed:15968})],
 ['Fame and office are a broken steamer:','dropped, why turn to look at it?','破甑','Meng Min dropped the earthen steamer he was carrying and walked on without a glance: “It is broken; what use is looking at it?” (Hou Han shu).',
  S('right','town','day',[['wall',{x:.32,y:'r',s:.13}],['fig',{k:'official',x:.42,y:'g',h:.22,dir:-1,at:1}],['fig',{k:'scholar',v:0,x:[.46,.74],y:'g',h:.22,dir:1,walk:1,at:2,mv:2}],['willow',{x:.12,y:'g',s:.24}]],{tx:.32,bank:1,seed:15979})],
 ['I will go, like Tao Jingjie,','and ask a traveller the road ahead.','陶靖節 · 征夫','Tao Yuanming (Jingjie was his posthumous name) in “Home I go!”: “I ask a traveller the road ahead, and grudge the dimness of the morning light.”',
  S('left','field','dawn',[['willow',{x:.24,y:'g',s:.28}],['willow',{x:.86,y:'g',s:.26}],['fig',{k:'scholar',v:0,x:[.3,.46],y:'g',h:.22,dir:1,walk:1,mv:1,say:['l1e-.5','l2']}],['fig',{k:'villager',x:[.9,.62],y:'g',h:.22,dir:-1,walk:1,load:'wood',mv:1,say:['l2+.3','l2e+1']}],['sun',{x:.62,y:[.32,.26],r:.04,mv:2}]],{seed:15990})]
 ]},
{n:431, title:"與周長官李秀才遊徑山二君先以詩見寄次其韵二首  其二",
 text:"龍亦戀故居，百年尚來去。至今雨雹夜，殿暗風纏霧。而我棄鄉國，大江忘北渡。便欲此山前，築室安遲暮。又恐太幽獨，歲晚霜入屨。同遊得李生，仄足隨蹇步。孔明不自愛，臨老起三顧。吾歸便却掃，誰踏門前路。",
 about:'The second of the two Jingshan poems, answering Li Xingzhong: the dragon that still comes back to its old pool, and Su Shi’s wish, and fear, to build a house below the mountain.',
 c:[
 ['Even the dragon loves its old home:','a hundred years on, it still comes and goes.','龍 · 故居','The story is that the monastery stands where a dragon had its pool, which it gave up to the founder Faqin. Cai Xiang’s record of Jingshan, as 查慎行 quotes it, says that a small well there is the old dragon pool, and that once a year the dragon comes back, with thunder, rain and darkness.',
  S('right','valley','day',[['temple',{x:.6,y:'r',s:.1}],['pond',{x:.34,y:.95,s:.26}],['pine',{x:.12,y:'g',s:.3}],['dragon',{x:[.36,.84],y:[.88,.3],ss:.18,dir:1,ghost:1,halo:.2,z:'fg',noscale:1,at:2,mv:2}],['clouds',{y:.32,n:4,at:2}]],{fx:.6,seed:15950})],
 ['To this day, on nights of rain and hail,','the hall goes dark, and the wind is wound in fog.','雨雹','Rain and hail: the dragon’s yearly visit.',
  S('left','valley','night',[['temple',{x:.6,y:'r',s:.12}],['lamps',{x:.57,x1:.63,y:.47,n:2,t:[-1,'l2+.5']}],['hail',{n:90,ground:.92,wind:.4}],['lightning',{x:.3,y:.2,len:.3,per:2.2}],['mist',{y:.5,mh:.14,al:[.1,.95],mv:2}],['mist',{y:.42,mh:.08,al:[0,.8],mv:2}]],{fx:.6,wx:'storm',wind:3,seed:15961})],
 ['But I have left my home country,','and forgotten to cross the great river to the north.','鄉國 · 大江','Su Shi’s home was Meishan in Sichuan, far up the Yangzi. The great river is the Yangzi itself: Hangzhou lies south of it, and the road home or to the capital crosses it northward.',
  S('right','shore','dusk',[['fig',{k:'scholar',v:0,x:.3,y:'g',h:.22,dir:1}],['willow',{x:.14,y:'g',s:.26}],['boat',{x:[.46,.8],y:[.72,.6],s:[.15,.07],fig:'rower',dir:1,at:2,mv:2}]],{far:'mtn',seed:15972})],
 ['I would like, here before this mountain,','to build a house and settle my late years.','遲暮','Late years: old age (a word from the Chuci).',
  S('left','valley','day',[['temple',{x:.72,y:'r',s:.08}],['fig',{k:'scholar',v:0,x:.34,y:'g',h:.22,dir:1,act:['point','l1+.6']}],['hut',{x:.52,y:'r',s:.06,at:2}],['pine',{x:.57,y:'r',s:.08,at:2}],['bamboo',{x:.47,y:'r',s:.06,at:2}],['pine',{x:.12,y:'g',s:.3}]],{fx:.72,seed:15983})],
 ['But I fear it would be too lonely:','at the year’s end, frost would get into my sandals.','霜入屨','Frost in the sandals: the cold and solitude of a winter in the hills.',
  S('right','valley','dusk',[['hut',{x:.56,y:'g',s:.2}],['pine',{x:.74,y:'g',s:.28}],['fig',{k:'scholar',v:0,x:.34,y:'g',h:.22,dir:-1}],['tree',{x:.16,y:'g',s:.22,bare:1}],['leaves',{kind:'leaf',n:14,wind:1,at:1}]],{fx:.6,wx:'snow',wxt:['l2','end'],seed:15994})],
 ['On this trip I have Mr Li,','who tiptoes after my halting steps.','仄足 · 蹇步','Tiptoeing sidelong: following with care. Halting steps: Su Shi’s modest word for his own slow walking.',
  S('left','valley','day',[['path',{x:.5,y:.92,x1:.64,y1:.48,turns:5,sw:.04,fig:false}],['fig',{k:'scholar',v:0,x:[.3,.5],y:'g',h:.22,dir:1,walk:1,m:['l1','l2e+1.5']}],['fig',{k:'youngsch',x:[.04,.36],y:'g',h:.22,dir:1,walk:1,at:2,m:['l2','l2e+1.5']}],['pine',{x:.82,y:'g',s:.3}]],{fx:.62,seed:16005})],
 ['Kongming did not hold himself dear:','nearing old age, he rose at the three visits.','孔明 · 三顧','Zhuge Liang (Kongming), living in a thatched hut, was called out to serve by Liu Bei, who came to him three times (his memorial on sending out the army). The point seems to be that Li, unlike Kongming, keeps to his hills; the reading is not certain.',
  S('right','valley','day',[['hut',{x:.3,y:'g',s:.22}],['fig',{k:'zhuge',x:.48,y:'g',h:.22,dir:1}],['bamboo',{x:.1,y:'g',s:.22}],['fig',{k:'schb',x:[.86,.64],y:'g',h:.22,dir:-1,walk:1,at:2,m:['l2','l2e'],act:['bow','l2e+.3']}],['fig',{k:'horse',x:.82,y:'g',h:.22,dir:-1,t:['l2e','end']}]],{fx:.5,mem:1,seed:16016})],
 ['When I go home, I shall shut my gate to callers:','who will tread the road before my door?','却掃','To stop sweeping the path for guests: to live shut away. Jiang Yan’s Rhapsody on Regret: “he closed his gate and stopped sweeping”.',
  S('left','valley','dusk',[['hut',{x:.62,y:'g',s:.22}],['tree',{x:.86,y:'g',s:.26,autumn:1}],['fig',{k:'scholar',v:0,x:[.22,.52],y:'g',h:.22,dir:1,walk:1,mv:1,t:[-1,'l1e+.8']}],['leaves',{kind:'leaf',n:18,wind:1,at:2}]],{fx:.6,seed:16027})]
 ]},
// Lin’an, the home county of Qian Liu, founder of Wuyue: three quatrains
{n:432, title:"臨安三絕 將軍樹",
 text:"阿堅澤畔菰蒲節，玄德墻頭羽葆桑。不會世間閑草木，與人何事管興亡。",
 about:'Three quatrains on sights of Lin’an, the home county of Qian Liu (852–932), who founded the kingdom of Wuyue. The General Tree was the great tree under which Qian Liu played as a boy; when he came home in glory he feasted the old men of the village and covered the tree with brocade, calling it the Brocade-Robed General (施注, from the history of Wuyue).',
 c:[
 ['By A-Jian’s pool the rushes grew in joints;','on Xuande’s wall the mulberry made a canopy of plumes.','阿堅 · 玄德','Omens of kings. In the pond of Fu Jian’s family a rush grew five zhang high, jointed like bamboo, and they took the surname Pu, “rush” (Jin shu). Beside Liu Bei’s (Xuande’s) house a mulberry stood up like a carriage canopy, and as a boy he said he would ride under one of feathers (Sanguo zhi).',
  S('left','field','day',[['pond',{x:.34,y:.95,s:.26}],['plant',{k:'reed',x:.3,y:.9,s:.2}],['plant',{k:'reed',x:.4,y:.91,s:.16,seed:5}],['tree',{x:.72,y:'g',s:.34,seed:3,at:2}],['fig',{k:'child',x:.64,y:'g',h:.13,dir:1,at:2,act:['wave','l2+1']}]],{flat:1,far:'mtn',seed:15987})],
 ['I do not understand these idle plants of the world:','what have they to do with men, to keep watch on rise and fall?','興亡','Rise and fall: of dynasties. The rush and the mulberry foretold Fu Jian and Liu Bei; the General Tree, Qian Liu.',
  S('right','field','day',[['tree',{x:.36,y:'g',s:.42,seed:9}],['cavalry',{x:[-.15,.62],y:.93,h:.16,n:5,dir:1,ghost:1,halo:.15,noscale:1,z:'fg',at:1,m:['l1','l2']}],['banner',{x:[-.05,.72],y:.6,fs:.05,pole:.3,ghost:1,z:'fg',at:1,m:['l1','l2']}],['leaves',{kind:'leaf',n:12,wind:1,at:2}]],{far:'mtn',seed:15998})]
 ]},
{n:433, title:"臨安三絕 錦溪",
 text:"楚人休笑沐猴冠，越俗徒誇翁子賢。五百年間異人出，盡將錦繡裹山川。",
 about:'The Brocade Stream below Lin’an, also called the Stone Mirror Stream. Made King of Wuyue in 907, Qian Liu came home to Lin’an and hung all the places where he had played and fished as a boy with brocade (the Xiangshan yelu, as 查慎行 quotes it).',
 c:[
 ['Men of Chu, do not laugh at the monkey in a hat;','the people of Yue boast in vain of Wengzi’s worth.','沐猴冠 · 翁子','Xiang Yu wanted to go home to Chu in his glory, saying that wealth without going home was like wearing brocade by night; a man said the men of Chu were monkeys washed and put in hats (Han shu). Zhu Maichen (Wengzi), a woodcutter who read as he carried his firewood, was made governor of his own Kuaiji, in Yue, and the emperor asked him how it felt to wear embroidery home by day.',
  S('left','shore','day',[['tree',{x:.3,y:'g',s:.24,autumn:1}],['tree',{x:.84,y:'g',s:.22,autumn:1,seed:6}],['clouds',{y:.3,n:4}],['fig',{k:'warrior',x:.56,y:.28,h:.2,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:1}],['banner',{x:.63,y:.08,fs:.05,pole:.2,ghost:1,z:'sky',at:1}],
   ['fig',{k:'woodcutter',x:.56,y:.28,h:.2,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}]],{far:'hills',seed:16024})],
 ['In five hundred years a man apart was born,','and wrapped all the hills and rivers in brocade.','五百年 · 錦繡','Guo Pu, as 施注 quotes him, said of Lin’an that in five hundred years there would be a king of another surname. Qian Liu renamed his home county Brocade-Robe and hung its hills and streams with brocade.',
  S('right','valley','day',[['fig',{k:'rider',x:[.04,.36],y:'g',h:.24,dir:1,walk:1,mv:1}],['tree',{x:.56,y:'g',s:.22,autumn:1,at:2}],['tree',{x:.7,y:'g',s:.2,autumn:1,seed:4,t:['l2+.3','end']}],['tree',{x:.46,y:'r',s:.08,autumn:1,seed:7,at:2}],['tree',{x:.56,y:'r',s:.07,autumn:1,seed:8,t:['l2+.4','end']}],['tree',{x:.66,y:'r',s:.08,autumn:1,seed:10,t:['l2+.6','end']}],['tree',{x:.76,y:'r',s:.07,autumn:1,seed:12,t:['l2+.8','end']}],['tree',{x:.3,y:'r',s:.07,autumn:1,seed:14,t:['l2+1','end']}]],{fx:.5,seed:16035})]
 ]},
{n:434, title:"臨安三絕 石鏡",
 text:"山雞舞破半巖雲，菱葉開殘野水春。應笑武都山下土，枉教明月殉佳人。",
 about:'The Stone Mirror on the hill east of Lin’an, a round stone two feet across that shone like a mirror; looking into it as a boy, Qian Liu saw himself in a king’s crown and robes (the Wuxing ji, as 施注 quotes it).',
 c:[
 ['The mountain pheasant dances through the cloud halfway up the crag;','the water-chestnut leaves open and fade on the wild water in spring.','山雞 · 菱葉','A pheasant sent from the south danced without stopping before a great mirror set in front of it (Yiyuan, as 施注 quotes it). Bronze mirrors were called water-chestnut mirrors for the flowers cast on their backs. Both lines play on the Stone Mirror.',
  S('left','valley','day',[['rock',{x:.7,y:'g',s:.16,hr:.7,seed:4}],['mist',{y:.6,mh:.08,al:1}],['pheasants',{x:.46,y:.94,ss:.3,z:'fg',noscale:1}],['pine',{x:.86,y:'g',s:.28}],['pond',{x:.26,y:.97,s:.24,at:2}]],{fx:.66,seed:16061})],
 ['It must laugh at the earth from below Mount Wudu,','which buried a bright moon, for nothing, with a beauty.','武都 · 明月','The King of Shu took a wife from Mount Wudu, a mountain spirit become a woman; when she died he had soldiers carry earth from Wudu to raise her tomb at Chengdu, with a stone mirror on it (Yang Xiong’s Annals of the Kings of Shu, as 施注 quotes it).',
  S('right','field','dusk',[['tomb',{x:.4,y:.95,s:.3}],['diggers',{y:.92,x0:.56,x1:.84,h:.12,n:5,ghost:1,at:1}],['dark',{al:[0,.45],mv:2,z:'fg'}],['moon',{x:.7,y:[.44,.22],r:.04,at:2,mv:2}]],{flat:1,far:'mtn',seed:16072})]
 ]}
);
