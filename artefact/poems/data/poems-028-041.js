'use strict';
// Su Shi, Nos. 28–41. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:28, title:"神女廟",
 text:"大江從西來，上有千仞山。江山自環擁，恢詭富神姦。深淵鼉鱉橫，巨壑蛇龍頑。旌陽斬長蛟，雷雨移滄灣。蜀守降老蹇，至今带連環。縱橫若無主，蕩逸侵人寰。上帝降瑶姬，來處荆巫間。神仙豈在猛，玉座幽且閑。飄蕭駕風馭，弭節朝天關。倏忽巡四方，不知道里艱。古粧具法服，邃殿羅煙鬟。百神自奔走，雜沓來趨班。雲興靈怪聚，雲散鬼神還。茫茫夜潭靜，皎皎秋月彎。還應摇玉佩，來聽水潺潺。",
 about:'The temple of the Goddess of Wushan, Yaoji, daughter of the Queen Mother of the West, said to have come down to help Yu the Great tame the floods of the gorges.',
 c:[
 ['The great river comes from the west;','above it, mountains a thousand fathoms high.','千仞','A thousand ren: immensely high.',
  S('right','gorge','day',[['junk',{x:[.24,.46],y:.9,s:.2,sail:1,mv:1}],['mist',{y:.4,mh:.2,al:[.9,.15],drift:2,mv:2}]],{})],
 ['River and mountains embrace each other,','strange and wild, full of demons and spirits.','神姦','Spirits and malign creatures.',
  S('left','river','dusk',[['clouds',{y:.24,n:5,dark:1,drift:2,at:2}],['waves',{y:.66,rows:5,at:2}],['dragon',{x:[.2,.62],y:[.74,.62],ss:.2,mv:2,at:2,z:'fg'}]],{far:'mtn',wind:2})],
 ['In the deep pools, alligators and turtles lie athwart;','in the great ravines, snakes and dragons are stubborn.','鼉鱉','Tuo alligators and soft-shelled turtles.',
  S('right','gorge','dusk',[['mist',{y:.52,mh:.14,al:.6,drift:1}],['dragon',{x:[.36,.5],y:[.56,.46],ss:.2,rot:-.1,mv:2,at:2,z:'sky'}],['gator',{x:[.26,.4],y:.86,ss:.3,dir:1,z:'fg',mv:1}],['turtle',{x:.66,y:.94,ss:.24,dir:-1,z:'fg'}],['turtle',{x:.56,y:.76,ss:.12,dir:1}]],{})],
 ['Jingyang slew the long flood-dragon;','thunder and rain shifted the blue bay.','旌陽','Xu Xun, magistrate of Jingyang, who slew a jiao dragon.',
  S('left','river','night',[['clouds',{y:.2,n:5,dark:1,drift:4}],['waves',{y:.64,rows:5}],['dragon',{x:.42,y:.72,ss:.34,rot:-.15,at:1}],['site',{v:'crag',x:.76,y:1.04,ss:.46}],['fig',{k:'warrior',x:.74,y:.695,h:.19,dir:-1,z:'fg',noscale:1,act:['big','l1+.8']}],['lightning',{x:.56,y:.12,len:.4,at:2}]],{wx:'rain',wxt:['l2','end'],wind:3,far:'mtn'})],
 ['The governor of Shu subdued the old lame one,','who to this day wears his chain of rings.','連環','Linked rings: the iron chain by which the river spirit was bound.',
  S('right','shore','day',[['waves',{y:.7,rows:3}],['rock',{x:.58,y:.8,s:.16,hr:.7,seed:281}],['chain',{x:.58,y:.7,y1:.86,at:2}],['dragon',{x:.72,y:.83,ss:.16,rot:-.1,dir:-1,at:1}],['dragon',{x:.72,y:.83,ss:.16,rot:-.1,dir:-1,ghost:1,at:2}],['fig',{k:'official',x:.28,y:'g',h:.22,dir:1,at:1}]],{far:'mtn'})],
 ['Running wild as if they had no master,','they overflowed and flooded the world of men.','人寰','The world of men.',
  S('left','river','day',[['clouds',{y:.2,n:5,dark:1,drift:2}],['dragon',{x:[.2,.62],y:[.74,.68],ss:.18,mv:1,at:1}],['tree',{x:.36,y:.66,s:.12,seed:61,sink:[.1,.45],mv:2}],['hut',{x:.46,y:.68,s:.12,sink:[.1,.6],mv:2}],['hut',{x:.7,y:.7,s:.1,seed:6,sink:[.1,.6],mv:2}],['waves',{y:.6,rows:6}]],{wx:'rain',wind:2,far:'mtn',hz:.56})],
 ['The Lord on High sent down Yaoji,','who came to the land between Jing and Wu.','瑶姬','Yaoji, the Goddess of Wushan.',
  S('right','gorge','day',[['clouds',{y:.3,n:4,drift:2}],['fig',{k:'goddess',x:[.52,.46],y:[.12,.5],h:.22,mv:12,z:'sky',noscale:1}],['mist',{y:.6,mh:.14,al:[.9,.3],mv:2}]],{})],
 ['A goddess need not be fierce;','her jade throne is secluded and at ease.','玉座','A jade throne.',
  S('left','mist','day',[['site',{v:'shennu',x:.5,y:1.02,ss:.66}],['clouds',{y:.36,n:3}],['fig',{k:'goddess',x:[.78,.7],y:[.28,.42],h:.2,ghost:1,halo:.2,z:'sky',noscale:1,mv:2}],['mist',{y:.84,mh:.12,al:[0,.9],mv:2,z:'fg'}]],{far:'mtn'})],
 ['Swirling, she drives the wind for her carriage,','slows her pace and goes to court at the Gate of Heaven.','天關','The gate of heaven.',
  S('right','sky','day',[['clouds',{y:.5,n:5,drift:6}],['site',{v:'xiangong',x:.26,y:.46,ss:.26,ghost:1,halo:.16,z:'sky',at:2}],['clouds',{y:.56,n:4,drift:3}],['cloudS',{x:[1.05,.62],y:[.66,.54],ss:.16,v:'c',mv:1,at:1}],['fig',{k:'goddess',x:[1.05,.62],y:[.64,.52],h:.22,dir:-1,mv:1,at:1}],['cloudS',{x:[.62,.5],y:[.54,.5],ss:.16,v:'c',mv:2,at:2}],['fig',{k:'goddess',x:[.62,.5],y:[.52,.48],h:.22,dir:-1,mv:2,at:2}]],{wind:3})],
 ['In a moment she tours the four quarters,','unaware how long the roads are.','',' ',
  S('left','peaks','day',[['clouds',{y:.56,n:5,drift:10}],['fig',{k:'goddess',x:[.94,.3],y:[.3,.36],h:.2,mv:1,z:'fg',noscale:1}],['clouds',{y:.8,n:5,drift:14}]],{fx:.55,wind:3,cam:[[1.3,.36,.42],[1,.5,.5]],cm:['l2','end-2']})],
 ['In ancient attire she wears her ritual robes;','in the deep hall, misty coils of hair in rows.','煙鬟','Hair coiled like mist: the goddess and her attendants, or the peaks themselves.',
  S('right','room','dusk',[['fig',{k:'goddess',x:.5,y:.84,h:.46}],['fig',{k:'lady',x:.17,y:.84,h:.36,dir:1,at:2}],['fig',{k:'lady',x:.27,y:.86,h:.36,dir:1,at:2}],['fig',{k:'lady',x:.72,y:.86,h:.36,dir:-1,at:2}],['fig',{k:'lady',x:.81,y:.84,h:.36,dir:-1,at:2}],['ding',{x:.37,y:.93,ss:.18}],['smoke',{x:.37,y:.84,len:.3}]],{win:false,cols:[.04,.96],wall:1,floor:1})],
 ['A hundred spirits come hurrying,','crowding in to take their places at court.','趨班','To hurry to one’s place in the court ranks.',
  S('left','sky','day',[['clouds',{y:.62,n:5}],['site',{v:'xiangong',x:.58,y:.6,ss:.28,z:'sky'}],['fig',{k:'immortal',x:[.3,.46],y:.66,h:.08,ghost:1,mv:1}],['fig',{k:'immortal',x:[.9,.7],y:.66,h:.08,dir:-1,ghost:1,m:['l1+.4','l1e+.4']}],['clouds',{y:.84,n:6}],['fig',{k:'goddess',x:.58,y:.8,h:.2}],['fig',{k:'immortal',x:[-.08,.34],y:.82,h:.15,m:['l2','l2e+1']}],['fig',{k:'official',x:[-.14,.24],y:.84,h:.15,walk:1,m:['l2+.4','l2e+1.4']}],['fig',{k:'immortal',x:[-.2,.14],y:.81,h:.14,ghost:1,m:['l2+.8','l2e+1.8']}],['fig',{k:'warrior',x:[1.06,.8],y:.82,h:.16,dir:-1,m:['l2','l2e+1']}],['fig',{k:'immortal',x:[1.12,.9],y:.84,h:.15,dir:-1,m:['l2+.5','l2e+1.5']}],['fig',{k:'daoist',x:[1.2,.97],y:.81,h:.14,dir:-1,m:['l2+1','l2e+2']}]])],
 ['When clouds rise, the spirits and marvels gather;','when clouds part, ghosts and gods return.','',' ',
  S('right','gorge','dusk',[['mist',{y:.46,mh:.2,al:[.2,.9],mv:1,t:[-1,'l2+1']}],['clouds',{y:.44,n:5,t:[0,'l2+1.5']}],['fig',{k:'immortal',x:[.36,.28],y:[.5,.14],h:.15,ghost:1,halo:.14,m:['l2','l2e+1'],t:['l1+.6','l2e+2.4'],z:'sky',noscale:1}],['fig',{k:'goddess',x:.5,y:[.48,.08],h:.16,ghost:1,halo:.14,m:['l2+.4','l2e+1.4'],t:['l1+1','l2e+2.8'],z:'sky',noscale:1}],['fig',{k:'immortal',x:[.64,.72],y:[.5,.16],h:.15,ghost:1,halo:.14,dir:-1,m:['l2+.8','l2e+1.8'],t:['l1+1.4','l2e+3.2'],z:'sky',noscale:1}]],{})],
 ['Vast and still lies the pool at night;','bright, bright, the autumn moon curves.','',' ',
  S('left','river','night',[['moon',{x:.6,y:[.3,.2],r:.05,k:.72,glint:1,mv:2,at:2}],['mist',{y:.6,mh:.08,al:.4}]],{far:'mtn'})],
 ['Surely she still shakes her jade pendants','and comes to listen to the murmuring water.','玉佩','Jade pendants, chiming as she walks.',
  S('right','shore','night',[['moon',{x:.66,y:.2,r:.045,k:.72,glint:1}],['waves',{y:.68,rows:3}],['fig',{k:'goddess',x:[-.06,.38],y:'g',h:.26,ghost:1,halo:.22,mv:2,noscale:1}],['jade',{x:[-.03,.41],y:.82,ss:.05,mv:2,z:'fg'}]],{far:'mtn'})]
 ]},
{n:29, title:"過巴東縣不泊聞頗有萊公遺迹",
 text:"萊公昔未遇，寂寞在巴東。聞道山中樹，猶餘手種松。江山養豪俊，禮數困英雄。執板迎官長，趨塵拜下風。當年誰刺史，應未識三公。",
 about:'Kou Zhun (961–1023), later chancellor (萊公, Duke of Lai), began his career as magistrate of Badong county, where pines he planted were still shown. Su Shi’s boat passes without stopping.',
 c:[
 ['Lord Lai, before his time had come,','lived in obscurity at Badong.','萊公','Kou Zhun, Duke of Lai.',
  S('right','river','day',[['site',{v:'yamen',x:.66,y:.52,ss:.18}],['pine',{x:.75,y:.52,s:.05,seed:291}],['cloudS',{x:.6,y:.33,ss:.1,at:1}],['fig',{k:'official',x:.6,y:.32,h:.14,ghost:1,halo:.16,z:'sky',noscale:1,at:1}],['junk',{x:[-.22,.4],y:.84,s:.26,sail:1,mv:2}]],{far:'mtn'})],
 ['I hear that among the trees on the hill','the pines he planted with his own hand remain.','手種松','Pines planted by his own hand.',
  S('left','valley','day',[['pine',{x:.5,y:'r',dy:.03,s:.22,seed:291,lean:.2}],['pine',{x:.6,y:'r',dy:.04,s:.15,seed:292}],['pine',{x:.4,y:'r',dy:.04,s:.13,seed:293,lean:-.1}],['tree',{x:.3,y:'r',dy:.05,s:.08,seed:294}],['tree',{x:.72,y:'r',dy:.05,s:.08,seed:295}],['mist',{y:.3,mh:.16,al:[1,0],mv:2,z:'fg'}],['mist',{y:.42,mh:.16,al:[1,.1],mv:2,z:'fg'}]],{fx:.5})],
 ['River and mountains nurture heroes,','but etiquette and rank constrain the great.','',' ',
  S('right','valley','day',[['site',{v:'yamen',x:.6,y:1,ss:.5}],['fig',{k:'scholar',x:.24,y:'g',h:.2,dir:1,at:1}],['fig',{k:'bower',x:.24,y:'g',h:.2,dir:1,at:2}]],{fx:.3,far:'mtn'})],
 ['Holding his tablet he went out to meet the governor,','bowing low in the dust, downwind.','執板','Holding the court tablet, as a junior official greeting a superior.',
  S('left','field','day',[['dust',{x:[.92,.62],y:.84,w:.36,hh:.12,n:50,mv:1}],['chariot',{x:[.96,.7],y:'g',h:.32,dir:-1,rider:'official',mv:1}],['fig',{k:'official',x:.36,y:'g',h:.24,dir:1,at:1}],['fig',{k:'bower',x:.36,y:'g',h:.24,dir:1,at:2}],['dust',{x:.42,y:.88,w:.36,hh:.16,n:70,at:2}]],{mem:1,bank:1,flat:1})],
 ['Who was the prefect in those years?','He surely did not know he was bowing to a future Grand Duke.','三公','The Three Dukes, the highest offices of state.',
  S('right','field','dusk',[['gatehouse',{x:.62,y:.9,s:.3,open:1}],['fig',{k:'official',x:.62,y:.9,h:.2,dir:-1}],['fig',{k:'bower',x:.34,y:'g',h:.19,dir:1}],['cloudS',{x:.34,y:.4,ss:.1,at:2}],['fig',{k:'official',x:.34,y:.39,h:.16,ghost:1,halo:.2,z:'sky',noscale:1,at:2}]],{mem:1,bank:1,flat:1})]
 ]},
{n:30, title:"昭君村",
 text:"昭君本楚人，艷色照江水。楚人不敢娶，謂是漢妃子。誰知去鄉國，萬里爲胡鬼。人言生女作門楣，昭君當時憂色衰。古來人事盡如此，反覆縱橫安可知。",
 about:'The village of Wang Zhaojun near Zigui. Zhaojun, a palace lady of the Han, was married to the Xiongnu khan in 33 BC and never returned.',
 c:[
 ['Zhaojun was a girl of Chu;','her beauty lit the river.','昭君','Wang Zhaojun, one of the Four Beauties of China.',
  S('right','shore','day',[['sun',{x:.42,y:.22,r:.04,glint:1}],['site',{v:'village',x:.66,y:.5,ss:.14}],['willow',{x:.16,y:'g',s:.28}],['fig',{k:'lady',x:.42,y:'g',h:.24,dir:1}],['redmist',{y:.66,al:[0,.3],mv:2}]],{far:'mtn'})],
 ['The men of Chu did not dare to marry her,','saying she was meant to be a Han consort.','',' ',
  S('left','valley','day',[['site',{v:'village',x:.5,y:.98,ss:.46}],['fig',{k:'villager',x:.22,y:'g',h:.16,dir:1,say:['l2','l2e+.5']}],['fig',{k:'villager',x:.32,y:'g',h:.15,dir:1}],['fig',{k:'lady',x:.7,y:'g',h:.16,dir:-1}],['fig',{k:'granny',x:.78,y:'g',h:.14,dir:-1}],['site',{v:'palace',x:.7,y:.36,ss:.16,ghost:1,halo:.16,z:'sky',at:2}]],{fx:.5,bank:1})],
 ['Who knew she would leave her homeland','and become a ghost among the Hu, ten thousand li away?','胡鬼','A ghost in the land of the nomads.',
  S('left','field','dusk',[['fig',{k:'zhaojun',x:[.24,.5],y:'g',h:.22,walk:1,mv:1,at:1}],['fig',{k:'zhaojun',x:.5,y:'g',h:.22,ghost:1,halo:.2,at:2}],['tents',{x:.8,y:.66,s:.12,z:'sky'}],['mounds',{x:.66,y:.94,s:.16,z:'fg',at:2}],['dust',{x:.5,y:.86,w:.6,hh:.1,n:20}]],{wind:2})],
 ['People say, “A daughter brings glory to the gate”;','but Zhaojun then feared her beauty would fade.','門楣','The lintel of the gate: a daughter’s good fortune raises the family.',
  S('left','field','day',[['gatehouse',{x:.66,y:.9,s:.32,open:1}],['fruit',{x:.3,y:'g',s:.3,flower:1,col:[236,150,160],n:80,bare:1}],['fig',{k:'lady',x:.44,y:'g',h:.22,dir:-1}],['fig',{k:'granny',x:.56,y:'g',h:.19,dir:-1,say:['l1','l1e']}],['leaves',{kind:'red',n:16,wind:1,at:2}]],{bank:1,flat:1})],
 ['Since ancient times all human affairs are like this:','reversals every which way — who can know them?','反覆','Turning over and back.',
  S('right','field','dusk',[['tents',{x:.5,y:'g',s:.2}],['grass',{x0:0,x1:1,y:.98,n:60,hh:.12,autumn:1,z:'fg'}],['mounds',{x:.8,y:.92,s:.18,z:'fg'}],['birds',{x:[.2,.62],y:.25,n:5,mv:1,at:1}],['birds',{x:[.62,.24],y:[.25,.32],n:5,dir:-1,mv:2,at:2}]],{wind:2,bank:1})]
 ]},
{n:31, title:"新灘",
 text:"扁舟轉山曲，未至已先驚。白浪橫江起，槎牙似雪城。番番從高來，一一投澗坑。大魚不能上，暴鬣灘下橫。小魚散復合，瀺灂如遭烹。鸕鷀不敢下，飛過兩翅輕。白鷺誇瘦捷，插脚還敧傾。區區舟上人，薄技安敢呈。只應灘頭廟，頼此牛酒盈。",
 about:'Xintan, the “New Rapids” in the Xiling Gorge, formed by a landslide in 1030; boats had to be unloaded and hauled up through the white water.',
 c:[
 ['Our little boat rounds the mountain’s bend;','before we reach it, we already take fright.','扁舟','A small boat.',
  S('right','gorge','day',[['rapids',{y:.7,n:7}],['mist',{y:.68,mh:.1,al:[1,.35],mv:2}],['boat',{x:[.26,.48],y:.88,s:.22,fig:'rower',mv:1}]],{})],
 ['White waves rise across the river,','jagged, like a city wall of snow.','雪城','A city wall of snow.',
  S('left','river','day',[['rapids',{y:.64,n:12}],['mist',{y:.62,mh:.07,al:[.4,.95],mv:2}],['mist',{y:[.62,.55],mh:.05,al:[0,.8],mv:2}],['waves',{y:.68,rows:5}]],{far:'mtn',hz:.56})],
 ['Wave after wave comes down from on high,','one by one plunging into the gullies.','',' ',
  S('right','gorge','day',[['falls',{x:.5,y:.3,y1:[.34,.72],w:.05,mv:1}],['rapids',{y:.78,n:8,at:2}],['mist',{y:.72,mh:.06,al:[0,.8],mv:2}]],{})],
 ['The big fish cannot get up;','below the rapids they lie crossways, fins bristling.','暴鬣','Bristling fins.',
  S('left','river','day',[['rapids',{y:.6,n:10}],['mist',{y:.58,mh:.06,al:.8}],['carp',{x:.4,y:.7,ss:.2,dir:1,per:3,jump:.2,noscale:1,at:1}],['carp',{x:.6,y:.72,ss:.18,dir:1,per:3.2,jump:.18,noscale:1,at:1}],['carp',{x:.36,y:.84,ss:.2,dir:1,per:3.2,jump:.03,noscale:1,at:2}],['carp',{x:.64,y:.9,ss:.18,dir:-1,per:3.4,jump:.03,noscale:1,at:2}],['carp',{x:.52,y:.8,ss:.14,dir:1,per:3.6,jump:.02,noscale:1,at:2}],['waves',{y:.66,rows:3}]],{far:'mtn',hz:.54})],
 ['The little fish scatter and regroup,','splashing as if being boiled.','瀺灂','Splashing, darting in the water.',
  S('right','river','day',[['rapids',{y:.6,n:9}],['fish',{y:.7,y1:.96,n:14}],['eddy',{x:.36,y:.8,r:.05,n:5,at:2}],['eddy',{x:.6,y:.88,r:.05,n:5,at:2}],['eddy',{x:.5,y:.72,r:.035,n:4,at:2}]],{far:'mtn',hz:.54})],
 ['The cormorants dare not come down;','they fly over on light wings.','鸕鷀','Cormorants.',
  S('left','river','day',[['rapids',{y:.72,n:9}],['mist',{y:.7,mh:.05,al:.7}],['cormorant',{x:[.2,.84],y:[.4,.3],ss:.22,mv:2,noscale:1}],['cormorant',{x:[.08,.66],y:[.48,.36],ss:.18,m:['l2+.6','l2e+1.6'],noscale:1}]],{far:'mtn'})],
 ['The egret, proud of being lean and quick,','plants its feet and still wobbles.','白鷺','An egret.',
  S('right','shore','day',[['rapids',{y:.64,n:8}],['egret',{x:.5,y:.93,ss:.4,dir:-1,noscale:1}]],{far:'mtn',bankY:.97,cam:[[1,.5,.5],[1.3,.5,.7]]})],
 ['We poor people on the boat —','how would we dare show our small skills?','',' ',
  S('left','river','day',[['rapids',{y:.66,n:8}],['haulers',{x:.6,y:'g',h:.14,n:5,bx:.24,by:.86,at:2}],['boat',{x:.24,y:.86,s:.2,fig:'rower',canopy:false}]],{bank:1,bankY:.94,far:'mtn'})],
 ['It is only the temple at the head of the rapids','that does well from this — full of beef and wine.','灘頭廟','The temple at the head of the rapids, where boatmen made offerings.',
  S('right','shore','day',[['rapids',{y:.64,n:8}],['temple',{x:.62,y:'g',s:.3}],['altar',{x:.36,y:.97,ss:.2,z:'fg'}],['smoke',{x:.36,y:.86,len:.22,at:2}],['winejar',{x:.27,y:.98,ss:.3,z:'fg',at:2}],['ox',{x:[-.1,.12],y:'g',h:.15,mv:2}],['fig',{k:'villager',x:[-.04,.19],y:'g',h:.16,walk:1,load:'basket',mv:2}]],{far:'mtn'})]
 ]},
{n:32, title:"新灘阻風",
 text:"北風吹寒江，來自兩山口。初聞似摇扇，漸覺平沙走。飛雲滿巌谷，舞雪穿窗牖。灘下三日留，識盡灘前叟。孤舟倦鴉軋，短纜困牽揉。嘗聞不終朝，今此獨何久。只應留遠人，此意固亦厚。吾今幸無事，閉戶爲飲酒。",
 about:'Held up three days below the Xintan rapids by a north wind and snow.',
 c:[
 ['The north wind blows over the cold river,','coming from the mouth between two mountains.','',' ',
  S('right','gorge','day',[['leaves',{kind:'leaf',n:12,wind:4}],['clouds',{y:.42,n:4,drift:9,at:2}],['boat',{x:.5,y:.88,s:.2,fig:'rower'}]],{wind:4})],
 ['At first it sounds like a waving fan;','gradually I feel the flat sands running.','平沙走','Flat sands running: sand blown along the shore.',
  S('left','shore','day',[['redmist',{y:.86,al:[0,.35],col:'y',mv:2}],['dust',{x:.5,y:.86,w:1,hh:.16,n:120,at:2}],['grass',{x0:0,x1:1,y:.97,n:40,hh:.08,z:'fg'}],['junk',{x:.62,y:.68,s:.24,banner:false}],['fig',{k:'scholar',x:.32,y:'g',h:.18,dir:1}]],{wind:4,far:'mtn'})],
 ['Flying clouds fill the rocky valleys;','dancing snow comes through the window.','',' ',
  S('right','room','day',[['fig',{k:'sitter',x:.28,y:.82,h:.36,dir:1}],['clouds',{y:.28,n:3,drift:6}],['leaves',{kind:'snow',n:40,wind:-1.5,at:2}]],{wx:'snow',wxt:['l2','end'],win:[.46,.1,.36,.42]})],
 ['Held below the rapids three days,','I have met every old man at the shoal.','叟','Old men.',
  S('left','shore','day',[['fig',{k:'oldfarmer',x:[-.08,.3],y:'g',h:.18,dir:1,walk:1,mv:2}],['fig',{k:'oldfarmer',x:[-.18,.42],y:'g',h:.17,dir:1,walk:1,m:['l2+.3','l2e+1.3'],say:['l2e+.9','l2e+2.6']}],['fig',{k:'scholar',x:.62,y:'g',h:.18,dir:-1}],['junk',{x:.82,y:.6,s:.2,banner:false,z:'sky'}]],{wx:'snow',far:'mtn'})],
 ['The lone boat wearies of its creaking oars;','its short hawser is worn with pulling.','鴉軋','The creak of oars.',
  S('right','shore','day',[['junk',{x:.58,y:.74,s:.3,banner:false}],['haulers',{x:.24,y:'g',h:.17,n:1,dir:-1,bx:.44,by:.8,at:2}]],{wx:'snow',wind:2})],
 ['I have heard a wind does not last a whole morning;','why does this one alone go on so long?','不終朝','“A whirlwind does not last the whole morning” (Laozi).',
  S('left','river','day',[['clouds',{y:.2,n:5,dark:1,drift:5}],['waves',{y:.66,rows:5}],['dark',{al:[0,.42],mv:2,z:'fg'}]],{wx:'snow',wind:4,far:'mtn'})],
 ['It must mean to keep the traveller from far away;','its kindness is generous indeed.','',' ',
  S('right','shore','day',[['hut',{x:.32,y:'g',s:.26}],['smoke',{x:.3,y:.62,len:.32,at:2}],['fig',{k:'elder',x:.56,y:'g',h:.2,dir:1,say:['l1','l1e+.5'],at:1}],['fig',{k:'elder',x:[.56,.47],y:'g',h:.2,dir:-1,walk:1,mv:2,at:2}],['fig',{k:'scholar',x:[.68,.58],y:'g',h:.2,dir:-1,walk:1,m:['l2+.5','l2e+1.5']}]],{wx:'snow',far:'mtn'})],
 ['I, luckily, have nothing to do now:','I close the door and drink wine.','',' ',
  S('left','room','night',[['fig',{k:'sitter',x:.5,y:.84,h:.42,act:['cup','l2']}],['lamp2',{x:.3,y:.92,ss:.4}]],{win:[.66,.14,.22,.28],view:'sky'})]
 ]},
{n:33, title:"黄牛廟",
 text:"江邊石壁高無路，上有黄牛不服箱。廟前行客拜且舞，擊鼓吹簫屠白羊。山下耕牛苦磽确，兩角磨崖四蹄濕。青芻半束長苦饑，仰看黄牛安可及。",
 about:'The Huangniu (Yellow Ox) temple below the Xiling Gorge. On the cliff above the river was a pattern in the rock like a man leading a yellow ox, said to be the god who helped Yu cut the gorges.',
 c:[
 ['By the river the rock wall rises high, without a path;','on it a yellow ox that never draws a cart.','不服箱','Never put to the cart.',
  S('right','river','day',[['site',{v:'sheer',x:.5,y:.98,ss:.84}],['fig',{k:'villager',x:.42,y:.46,h:.1,dir:1,ghost:1,halo:0,z:'fg',noscale:1,at:2}],['ox',{x:.54,y:.46,h:.12,dir:1,ghost:1,halo:0,z:'fg',noscale:1,at:2}],['boat',{x:[.2,.4],y:.93,s:.12,fig:'rower',mv:1}]],{hz:.88,far:'none'})],
 ['Before the temple travellers bow and dance;','they beat drums, blow pipes, and slaughter a white sheep.','',' ',
  S('left','field','day',[['temple',{x:.62,y:.78,s:.24}],['drum',{x:.3,y:.95,ss:.14,z:'fg',at:2}],['fig',{k:'fluter',x:.2,y:.96,h:.2,dir:1,z:'fg',at:2}],['fig',{k:'bower',x:.42,y:.95,h:.2,dir:1,z:'fg'}],['fig',{k:'dancer',x:.54,y:.96,h:.2,dir:-1,z:'fg'}],['sheep',{x:.74,y:.96,ss:.3,dir:-1,z:'fg',at:2}]],{flat:1,far:'mtn'})],
 ['Below the mountain the ploughing ox toils on stony ground;','its two horns grind the cliff, its four hooves are wet.','磽确','Stony, barren ground.',
  S('right','field','day',[['rock',{x:.2,y:'g',s:.07,hr:.5,seed:332}],['bluff',{x:.8,y:'g',s:.18}],['ox',{x:[.3,.66],y:'g',h:.2,plough:1,mv:12}]],{bank:1})],
 ['Half a bundle of green fodder: always hungry;','it looks up at the yellow ox — how could it compare?','青芻','Green fodder.',
  S('left','valley','dusk',[['site',{v:'sheer',x:.7,y:.96,ss:.5}],['ox',{x:.7,y:.5,h:.08,dir:-1,ghost:1,halo:.14,z:'fg',noscale:1,at:2}],['ox',{x:.34,y:'g',h:.2,dir:1}],['brushheap',{x:.47,y:.96,s:.06}]],{fx:.3,bank:1,cam:[[1.3,.4,.7],[1.25,.52,.56]]})]
 ]},
{n:34, title:"蝦蟆培",
 text:"蟆背似覆盂，蟆頤似偃月。謂是月中蟆，開口吐月液。根源來甚遠，百尺蒼崖裂。當時龍破山，此水隨龍出。入江江水濁，猶作深碧色。稟受苦潔清，獨與凡水隔。豈惟煮茶好，釀酒應無敵。",
 about:'Hama Bei, the Toad Rock below the Xiling Gorge: a spring pours from the mouth of a rock shaped like a toad, its water famous for tea (Lu Yu ranked it fourth in the empire).',
 c:[
 ['The toad’s back is like an upturned bowl;','the toad’s jaw like a crescent moon on its back.','偃月','A crescent lying on its back.',
  S('right','shore','day',[
   ['toadrock',{x:.48,y:.94,ss:1}]
  ],{far:'mtn',bankY:.9,cam:[[1,.5,.5],[1.3,.64,.7]]})],
 ['They say it is the toad in the moon,','opening its mouth to pour out the moon’s liquor.','月中蟆','The toad said to live in the moon.',
  S('left','shore','night',[
   ['moon',{x:.3,y:.2,r:.06,at:1}],
   ['moon',{x:.3,y:.2,r:.06,glint:1,at:2}],
   ['toadrock',{x:.6,y:.94,ss:.8}],
   ['falls',{bare:1,x:.8,y:.82,y1:.94,w:.014,z:'fg',at:2}]
  ],{far:'none',bankY:.9})],
 ['Its source comes from far away;','a hundred feet of dark cliff is split.','',' ',
  S('right','gorge','day',[
   ['falls',{x:.5,y:.1,y1:[.34,.86],w:.026,mv:2}],
   ['mist',{y:.62,mh:.26,al:[.95,.1],mv:2}]
  ],{})],
 ['Once a dragon broke the mountain,','and this water followed the dragon out.','',' ',
  S('left','mist','dusk',[
   ['clouds',{y:.2,n:4,dark:1}],
   ['spire',{x:.44,y:.96,w:.12,hh:.6}],
   ['dust',{x:.47,y:.42,w:.22,hh:.22,n:30,at:1}],
   ['dragon',{x:[.44,.74],y:[.6,.18],ss:.28,mv:12}],
   ['falls',{bare:1,x:.44,y:.56,y1:.96,w:.025,z:'fg',at:2}]
  ],{})],
 ['Entering the river, the river runs muddy,','yet it keeps its deep blue-green colour.','深碧','Deep jade-green.',
  S('right','shore','day',[
   ['redmist',{y:.66,al:.3,col:'y'}],
   ['waves',{y:.6,rows:4}],
   ['toadrock',{x:.34,y:.93,ss:.55}],
   ['eddy',{x:.56,y:.76,r:.05,n:5,at:2}]
  ],{far:'mtn',bankY:.9})],
 ['It is endowed with purity','and keeps itself apart from common water.','',' ',
  S('left','shore','day',[
   ['toadrock',{x:.44,y:.94,ss:.9}],
   ['fig',{k:'scholar',x:[1.04,.82],y:'g',h:.18,dir:-1,walk:1,mv:1,act:['point','l2']}],
   ['waves',{y:.58,rows:3,at:2}]
  ],{bankY:.9})],
 ['Not only is it good for making tea;','for brewing wine it surely has no equal.','',' ',
  S('right','shore','day',[
   ['pot',{x:.42,y:.9,ss:.07,z:'fg'}],
   ['fig',{k:'sitter',x:.6,y:.9,h:.18,dir:-1,z:'fg',act:['cup','l2']}],
   ['toadrock',{x:.2,y:.8,ss:.3}],
   ['winejar',{x:.67,y:.92,ss:.2,plain:1,z:'fg',at:2}]
  ],{bankY:.9,far:'mtn'})]
 ]},
{n:35, title:"出峽",
 text:"入峽喜巉巌，出峽愛平曠。吾心淡無累，遇境即安暢。東西徑千里，勝處頗屢訪。幽尋遠無厭，高絕每先上。前詩尚遺略，不錄久恐忘。憶從巫廟回，中路寒泉漲。汲歸真可愛，翠碧光滿盎。忽驚巫峽尾，巌腹有穿壙。仰見天蒼蒼，石室開南向。宣尼古廟宇，叢木作幃帳。鐵楯橫半空，俯瞰不計丈。古人誰架構，下有不測浪。石竇見天囷，瓦棺悲古葬。新灘阻風雪，村落去携杖。亦到龍馬溪，茅屋沽村釀。玉虛悔不至，實爲舟人誑。聞道石最奇，寤寐見怪狀。峽山富奇偉，得一知幾喪。苦恨不知名，歷歷但想像。今朝脫重險，楚水渺平蕩。魚多客庖足，風順行意王。追思偶成篇，聊助舟人唱。",
 about:'Coming out of the Three Gorges at Yichang, Su Shi looks back over what he saw, and what he missed, in the thousand li of the gorges.',
 c:[
 ['Entering the gorges I delighted in crags;','coming out, I love the open plain.','巉巌','Steep, jagged crags.',
  S('right','river','day',[
   ['spire',{x:.06,y:.58,w:.12,hh:.5}],
   ['spire',{x:.17,y:.57,w:.08,hh:.34}],
   ['junk',{x:[.26,.52],y:.8,s:.26,sail:1,mv:12}],
   ['birds',{x:[.5,.8],y:.3,n:4,at:2}]
  ],{far:'flat',hz:.56,cam:[[1.3,.3,.52],[1,.5,.5]]})],
 ['My heart is calm, without burden;','whatever I meet, I am at ease.','',' ',
  S('left','river','day',[
   ['junk',{x:.46,y:.8,s:.34,poet:1,banner:false}],
   ['waves',{y:.62,rows:3,at:2}]
  ],{far:'flat',hz:.56})],
 ['East to west, a thousand li;','the fine places I visited often.','',' ',
  S('right','river','day',[
   ['pagoda',{x:.66,y:.58,s:.05,at:2}],
   ['temple',{x:.74,y:.58,s:.08,at:2}],
   ['mist',{y:.55,mh:.12,al:[1,0],mv:2}],
   ['junk',{x:[.1,.42],y:.82,s:.22,sail:1,mv:1}],
   ['birds',{x:[.3,.7],y:.24,n:5}]
  ],{far:'range',hz:.58,pan:3})],
 ['Searching out hidden places, I never tired of distance;','to the heights, I was always first up.','',' ',
  S('left','valley','day',[
   ['path',{x:.3,y:.94,x1:.56,y1:.46,turns:7,sw:.05,fh:.055,walkU:1,mv:2}],
   ['pine',{x:.6,y:'r',dy:.02,s:.08,seed:354}]
  ],{fx:.56,far:'mtn'})],
 ['My earlier poems still left things out;','if I don’t record them, I fear I will forget.','',' ',
  S('right','room','night',[
   ['fig',{k:'sitter',x:.48,y:.82,h:.34,read:1}],
   ['lamp2',{x:.28,y:.92,ss:.4,at:2}],
   ['scrolls',{x:.68,y:.86,s:.14}],
   ['dark',{al:.5,z:'fg',at:1}]
  ],{win:[.64,.14,.22,.3],view:'sky'})],
 ['I remember coming back from the Wushan temple:','halfway, the cold spring was in flood.','寒泉','A cold spring.',
  S('left','valley','day',[
   ['temple',{x:.77,y:'r',s:.1}],
   ['falls',{x:.5,y:.3,y1:.86,w:.014,at:1}],
   ['falls',{x:.5,y:.3,y1:.86,w:.04,at:2}],
   ['fig',{k:'scholar',x:[.76,.58],y:'g',h:.16,dir:-1,walk:1,mv:1}]
  ],{fx:.5,bank:1,mem:1})],
 ['I drew some to take back — truly lovely:','jade-green light filled the bowl.','翠碧','Jade-green.',
  S('right','room','day',[
   ['beam',{x:.36,x1:.52,al:.22,at:2}],
   ['bowl',{x:.44,y:.82,ss:.09}],
   ['fig',{k:'sitter',x:.64,y:.8,h:.28,dir:-1}]
  ],{win:[.18,.14,.22,.3]})],
 ['Suddenly, at the tail of the Wu Gorge,','a hole pierced through the belly of the cliff.','穿壙','A hole bored through.',
  S('left','mist','day',[
   ['site',{v:'grotto',x:.5,y:1.04,ss:.8}]
  ],{cam:[[1,.5,.5],[1.3,.54,.58]]})],
 ['Looking up, I saw the blue of the sky;','a stone chamber opening to the south.','石室','A stone chamber, a cave room.',
  S('right','sky','day',[
   ['clouds',{y:.1,n:4,spread:[0,1],mv:1}],
   ['site',{v:'grotto',x:.46,y:1.32,ss:1.05}],
   ['sun',{x:.6,y:[.13,.09],r:.045,at:2}]
  ],{})],
 ['An ancient temple of Confucius','with thick trees for its curtains.','宣尼','Confucius.',
  S('left','mist','day',[
   ['site',{v:'grotto',x:.5,y:1.04,ss:.78}],
   ['fig',{k:'scholar',x:.5,y:.62,h:.12,ghost:1,halo:.12,z:'fg'}],
   ['tree',{x:.22,y:.98,s:.22,seed:351,z:'fg',at:2}],
   ['tree',{x:.82,y:.98,s:.2,seed:352,z:'fg',at:2}]
  ],{})],
 ['Iron railings run across halfway up the sky;','looking down, no measuring how many fathoms.','鐵楯','Iron railings along a plank road on the cliff.',
  S('right','gorge','day',[
   ['plankway',{x:.02,x1:.22,y:.42,y1:.45}],
   ['fig',{k:'scholar',x:[.04,.17],y:[.42,.44],h:.1,walk:1,mv:1,noscale:1}],
   ['waves',{y:.82,rows:3}]
  ],{cam:[[1.3,.3,.4],[1.3,.3,.66]]})],
 ['Who among the ancients built them?','Below are waves of unknown depth.','',' ',
  S('left','gorge','day',[
   ['plankway',{x:.68,x1:.96,y:.36,y1:.32}],
   ['fig',{k:'villager',x:.76,y:.349,h:.09,load:'wood',dir:1,ghost:1,halo:.1,noscale:1,z:'fg',at:1}],
   ['fig',{k:'villager',x:.86,y:.334,h:.09,dir:1,ghost:1,halo:.1,noscale:1,z:'fg',at:1}],
   ['waves',{y:.82,rows:3,at:2}],
   ['rapids',{y:.86,n:6,at:2}]
  ],{})],
 ['In stone hollows I saw the coffins in the sky,','tile coffins, sad remains of ancient burials.','瓦棺','Coffins of fired clay set in cliff hollows.',
  S('right','gorge','dusk',[
   ['hangcoffins',{x:.12,y:.4,n:3}],
   ['hangcoffins',{x:.1,y:.24,n:2}],
   ['mist',{y:.6,mh:.12,al:.6}],
   ['crows',{x:.34,y:.3,n:6,at:2}]
  ],{})],
 ['Held up at Xintan by wind and snow,','I went off to the villages, stick in hand.','',' ',
  S('left','valley','day',[
   ['fig',{k:'scholar',x:[.22,.48],y:'g',h:.22,walk:1,mv:2}],
   ['hut',{x:.7,y:'g',s:.2}],
   ['hut',{x:.86,y:'g',s:.15,seed:6}]
  ],{wx:'snow',wind:2,fx:.6,bank:1})],
 ['I also got as far as Longma Creek,','and bought village wine at a thatched house.','龍馬溪','Dragon-Horse Creek.',
  S('right','shore','day',[
   ['hut',{x:.52,y:'g',s:.26,seed:5}],
   ['banner',{x:.7,y:.54,fs:.08,pole:.36,char:'酒'}],
   ['fig',{k:'scholar',x:[-.05,.22],y:'g',h:.22,dir:1,walk:1,mv:1}],
   ['fig',{k:'villager',x:[.46,.34],y:'g',h:.21,dir:-1,walk:1,mv:2,say:['l2+1.5','l2e+1.5']}]
  ],{wx:'snow',far:'mtn'})],
 ['I regret not reaching the Jade Void grotto;','in truth the boatmen fooled me.','玉虛','The Jade Void cave near Yichang.',
  S('left','river','day',[
   ['junk',{x:[.4,.7],y:.82,s:.3,sail:1,stand:'point',mv:2}],
   ['site',{v:'grotto',x:.32,y:.53,ss:.2,z:'sky',ghost:1}],
   ['say',{x:[.5,.8],y:.6,at:2,mv:2}]
  ],{far:'mtn'})],
 ['I hear its rocks are the strangest;','asleep and awake I see their marvellous forms.','',' ',
  S('right','room','night',[
   ['bed',{x:.3,y:.88,s:.34}],
   ['spire',{x:.56,y:.5,w:.05,hh:.3,ghost:1,at:2}],
   ['rock',{x:.66,y:.48,s:.14,hr:.8,seed:353,ghost:1,at:2}],
   ['spire',{x:.76,y:.5,w:.04,hh:.24,ghost:1,at:2}]
  ],{win:false})],
 ['The gorge mountains are rich in wonders;','for each one found, who knows how many lost?','',' ',
  S('left','gorge','day',[
   ['mist',{y:.46,mh:.32,al:[0,1],mv:2}],
   ['mist',{y:.3,mh:.2,al:[0,.8],mv:2}],
   ['junk',{x:[.4,.58],y:.88,s:.22,banner:false,mv:12}]
  ],{pan:2})],
 ['I bitterly regret not knowing their names;','clearly, I can only imagine them.','',' ',
  S('right','mist','dusk',[
   ['spire',{x:.3,y:.86,w:.06,hh:.46}],
   ['spire',{x:.5,y:.82,w:.08,hh:.56}],
   ['spire',{x:.7,y:.86,w:.05,hh:.42}],
   ['mist',{y:.7,mh:.18,al:.8}],
   ['clouds',{y:.3,n:3,at:2}],
   ['spire',{x:.4,y:.34,w:.04,hh:.2,ghost:1,z:'sky',at:2}],
   ['spire',{x:.62,y:.32,w:.05,hh:.24,ghost:1,z:'sky',at:2}]
  ],{})],
 ['This morning we escaped the last great danger;','the waters of Chu spread wide and level.','楚水','The waters of Chu, below the gorges.',
  S('left','river','dawn',[
   ['rapids',{y:.82,n:6,at:1}],
   ['junk',{x:[.2,.6],y:.82,s:.3,sail:1,wind:1.5,mv:12}],
   ['birds',{x:[.4,.9],y:.3,n:5,at:2}]
  ],{far:'flat',hz:.56,cam:[[1.3,.36,.66],[1,.5,.5]],cm:['l2','end-2']})],
 ['Fish are plenty, the travellers’ kitchen well supplied;','the wind is fair, and our spirits run high.','',' ',
  S('right','river','day',[
   ['boat',{x:.26,y:.86,s:.2,fig:'fisher'}],
   ['junk',{x:[.42,.66],y:.74,s:.26,sail:1,wind:2,mv:2}],
   ['fish',{y:.84,y1:.96,n:4}]
  ],{far:'flat',wind:2})],
 ['Looking back, I happened to make this poem,','to help the boatmen with their singing.','',' ',
  S('left','river','dusk',[
   ['junk',{x:.46,y:.8,s:.36,poet:1,lamp:1,banner:false}],
   ['boat',{x:[1.1,.8],y:.86,s:.16,fig:'rower',dir:-1,mv:2}],
   ['say',{x:[1.12,.82],y:.76,at:2,mv:2}]
  ],{far:'flat'})]
 ]},
{n:36, title:"遊三游洞",
 text:"凍雨霏霏半成雪，游人屨凍蒼苔滑。不辭携被巌底眠，洞口雲深夜無月。",
 about:'The Three Travellers’ Cave near Yichang, named for Bai Juyi, Bai Xingjian and Yuan Zhen, who visited it in 819. Su Shi came with his father and brother in a sleet storm.',
 c:[
 ['Freezing rain falls thick, half turned to snow;','the travellers’ sandals freeze; the green moss is slippery.','',' ',
  S('right','valley','day',[
   ['fig',{k:'scholar',x:[-.06,.4],y:'g',h:.16,walk:1,mv:2}],
   ['fig',{k:'elder',x:[-.18,.28],y:'g',h:.16,walk:1,m:['l2+.3','l2e+1.3']}],
   ['fig',{k:'scholar',x:[-.3,.16],y:'g',h:.15,walk:1,m:['l2+.6','l2e+1.6']}]
  ],{wx:'snow',wxt:['l1','end'],fx:.7,bank:1})],
 ['I don’t mind taking a quilt to sleep under the rock;','at the cave mouth the clouds are deep — no moon tonight.','',' ',
  S('left','mist','night',[
   ['moon',{x:.82,y:.13,r:.04,at:1}],
   ['site',{v:'grotto',x:.5,y:1.06,ss:.84}],
   ['fig',{k:'sleeper',x:.5,y:.685,h:.11,z:'fg',noscale:1}],
   ['mist',{y:.4,mh:.2,al:[.3,.9],mv:2}],
   ['clouds',{y:.18,n:5,dark:1,at:2}]
  ],{wx:'snow'})]
 ]},
{n:37, title:"遊洞之日有亭吏乞詩既爲留三絕句於洞之石壁明日至峽州吏又至意若未足乃復以此詩授之",
 text:"一徑繞山翠，縈紆去似蛇。忽驚溪水急，爭看洞門呀。滑磴攀秋蔓，飛橋踏古槎。三扉迎北吹，一穴向西斜。歎息烟雲老，追思歲月遐。唐人昔未到，古俗此爲家。洞暖無風雪，山深富鹿豭。相逢衣盡草，環坐髻應髽。竈突依巌黑，樽罍就石漥。洪荒無傳記，想像在羲媧。此事今安有，遺蹤我獨嗟。山翁勸留句，强爲寫槎牙。",
 about:'Asked by the keeper of the pavilion for poems at the Three Travellers’ Cave, Su Shi left three quatrains on the rock; the next day the keeper followed him to Xiazhou for more, and he wrote this.',
 c:[
 ['A path winds round the green of the mountain,','coiling away like a snake.','',' ',
  S('right','valley','day',[
   ['path',{x:.24,y:.94,x1:[.34,.58],y1:[.82,.46],turns:8,sw:.06,fh:.03,mv:2}]
  ],{fx:.6,far:'mtn'})],
 ['Suddenly startled by the rushing torrent,','we crowd to look at the cave’s gaping mouth.','',' ',
  S('left','mist','day',[
   ['site',{v:'grotto',x:.56,y:1.04,ss:.74}],
   ['falls',{bare:1,x:.3,y:.5,y1:[.62,.97],w:.025,z:'fg',mv:1}],
   ['fig',{k:'elder',x:.42,y:.98,h:.18,dir:1,z:'fg'}],
   ['fig',{k:'scholar',x:.5,y:.99,h:.18,dir:1,z:'fg'}],
   ['fig',{k:'scholar',x:.6,y:.98,h:.17,dir:-1,z:'fg'}]
  ],{cam:[[1,.5,.5],[1.25,.56,.6]]})],
 ['Up slippery steps we climb by autumn vines;','over a flying bridge we tread an old log.','古槎','An old log used as a bridge.',
  S('right','gorge','day',[
   ['logbridge',{x:.14,x1:.86,y:.6}],
   ['vines',{x:.14,y:.58,n:8,w:.08,z:'fg'}],
   ['fig',{k:'scholar',x:[.1,.17],y:[.75,.615],h:.1,walk:1,mv:1,at:1,noscale:1,z:'fg'}],
   ['fig',{k:'scholar',x:[.17,.62],y:.615,h:.1,walk:1,mv:2,at:2,noscale:1}],
   ['rapids',{y:.84,n:6}]
  ],{})],
 ['Three doors face the north wind;','one hole slants towards the west.','三扉','Three openings of the cave.',
  S('left','mist','day',[
   ['site',{v:'cliffdwell',x:.5,y:1.04,ss:.78}],
   ['leaves',{kind:'leaf',n:26,wind:3,at:1}],
   ['sun',{x:.22,y:[.06,.12],r:.04,at:2,mv:2}]
  ],{wind:2})],
 ['I sigh at the clouds and mist grown old,','and think of the far-off years.','',' ',
  S('right','gorge','dusk',[
   ['mist',{y:.4,mh:.22,al:.8,drift:2}],
   ['clouds',{y:.3,n:3,at:2}],
   ['site',{v:'cliffdwell',x:.5,y:.4,ss:.2,z:'sky',ghost:1,halo:.16,at:2}],
   ['fig',{k:'scholar',x:.5,y:'g',h:.16,z:'fg'}]
  ],{bank:1})],
 ['Before the men of Tang ever came here,','people of the ancient ways made this their home.','',' ',
  S('left','mist','day',[
   ['site',{v:'cliffdwell',x:.5,y:1.04,ss:.78}],
   ['smoke',{x:.44,y:.53,len:.24,at:2}],
   ['smoke',{x:.62,y:.76,len:.2,at:2}],
   ['fig',{k:'villager',x:.5,y:.555,h:.07,noscale:1,at:2}],
   ['fig',{k:'villager',x:.6,y:.78,h:.07,dir:1,noscale:1,z:'fg',at:2}],
   ['fig',{k:'farmwife',x:.68,y:.78,h:.07,dir:-1,noscale:1,z:'fg',at:2}]
  ],{mem:1,cam:[[1,.5,.5],[1.3,.56,.62]]})],
 ['The cave was warm, without wind or snow;','the mountain deep, rich in deer and boar.','鹿豭','Deer and wild boar.',
  S('right','valley','day',[
   ['cave',{x:.66,y:'r',dy:.05,ss:.26}],
   ['deer',{x:.3,y:'g',h:.14,dir:1,at:2}],
   ['boar',{x:[1.04,.56],y:'g',ss:.2,dir:-1,mv:2}],
   ['tree',{x:.46,y:'r',dy:.02,s:.14,seed:371}]
  ],{fx:.5,bank:1})],
 ['Meeting each other, all in clothes of grass;','sitting in a ring, their hair in knots.','髽','Hair tied in a knot (a mourning or rustic style).',
  S('left','valley','dusk',[
   ['cave',{x:.62,y:'r',dy:.06,ss:.3}],
   ['fig',{k:'villager',x:[.16,.37],y:'g',h:.16,dir:1,walk:1,mv:1,at:1}],
   ['fig',{k:'villager',x:[.86,.63],y:'g',h:.16,dir:-1,walk:1,mv:1,at:1,v:2}],
   ['pot',{x:.5,y:.95,ss:.1,z:'fg',at:2}],
   ['smoke',{x:.5,y:.88,len:.25,at:2}],
   ['fig',{k:'sagesit',x:.34,y:.96,h:.18,dir:1,z:'fg',at:2}],
   ['fig',{k:'sitter',x:.42,y:.92,h:.16,dir:1,v:2,at:2}],
   ['fig',{k:'sitter',x:.6,y:.92,h:.16,dir:-1,v:3,at:2}],
   ['fig',{k:'sagesit',x:.68,y:.96,h:.18,dir:-1,z:'fg',at:2}]
  ],{fx:.62,bank:1,mem:1})],
 ['Chimneys blackened against the rock;','wine jars set in hollows of the stone.','樽罍','Wine vessels.',
  S('right','mist','day',[
   ['site',{v:'grotto',x:.5,y:1.04,ss:.78}],
   ['smoke',{x:.5,y:.5,len:.34,z:'fg'}],
   ['pot',{x:.5,y:.665,ss:.06,z:'fg'}],
   ['winejar',{x:.39,y:.665,ss:.2,plain:1,z:'fg',noscale:1,at:2}],
   ['winejar',{x:.61,y:.665,ss:.17,plain:1,z:'fg',noscale:1,at:2}]
  ],{mem:1})],
 ['The great wilderness left no records;','I imagine it in the days of Fuxi and Nüwa.','羲媧','Fuxi and Nüwa, the first ancestors of Chinese myth.',
  S('left','sky','day',[
   ['clouds',{y:.78,n:5}],
   ['fig',{k:'king',x:.38,y:.74,h:.26,ghost:1,halo:.24,at:2}],
   ['fig',{k:'goddess',x:.62,y:.76,h:.26,ghost:1,halo:.24,dir:-1,at:2}],
   ['clouds',{y:.3,n:4,drift:2}]
  ],{mem:1})],
 ['How could such things exist now?','Over the traces they left, I alone sigh.','',' ',
  S('right','mist','dusk',[
   ['site',{v:'grotto',x:.5,y:1.04,ss:.78}],
   ['fig',{k:'sitter',x:.44,y:.665,h:.08,dir:1,ghost:1,halo:.08,noscale:1,z:'fg',at:1}],
   ['fig',{k:'sitter',x:.56,y:.665,h:.08,dir:-1,ghost:1,halo:.08,noscale:1,z:'fg',at:1}],
   ['fig',{k:'scholar',x:.24,y:.98,h:.18,dir:1,z:'fg'}],
   ['dark',{al:[0,.35],mv:2,z:'fg'}]
  ],{})],
 ['The old man of the mountain urged me to leave some lines;','I made myself write, jagged on the rock.','槎牙','Jagged, uneven: his handwriting cut on the rock.',
  S('left','mist','day',[
   ['site',{v:'sheer',x:.5,y:1.06,ss:.84}],
   ['inscribe',{x:.66,y:.3,text:'一徑繞山翠縈紆去似蛇',cols:2,cs:.07,mv:2,z:'fg'}],
   ['fig',{k:'scholar',x:.4,y:.98,h:.22,dir:1,z:'fg'}],
   ['fig',{k:'oldfarmer',x:.22,y:.98,h:.2,dir:1,z:'fg',say:['l1','l1e']}]
  ],{})]
 ]},
{n:38, title:"寄題清溪寺",
 text:"口舌安足恃，韓非死說難。自知不可用，鬼谷乃真姦。遺書今未亡，小數不足觀。秦儀固新學，見利不知患。嗟時無桓文，使彼二子顛。死敗無足怪，夫子固使然。君看巧更窮，不若愚自安。遺宮若有神，頷首然吾言。",
 about:'Qingxi temple at Guizhou was said to stand on the old home of Guiguzi, the Master of Ghost Valley, teacher of the persuaders Su Qin and Zhang Yi. Su Shi distrusts the art of clever talk.',
 c:[
 ['How can a clever tongue be relied on?','Han Fei died of “The Difficulty of Persuasion”.','說難','“The Difficulty of Persuasion”, an essay by Han Fei, who was forced to suicide in a Qin prison (233 BC).',
  S('right','room','night',[
   ['fig',{k:'sitter',x:.44,y:.82,h:.34,dir:1,read:1}],
   ['dark',{al:[.25,.75],z:'fg',mv:2}],
   ['lamp2',{x:.24,y:.92,ss:.36,at:1}]
  ],{win:[.66,.16,.14,.2],view:'sky',mem:1})],
 ['Knowing himself unusable,','the Master of Ghost Valley was the real schemer.','鬼谷','Guiguzi, the Master of Ghost Valley.',
  S('left','mist','dusk',[
   ['site',{v:'grotto',x:.4,y:1.04,ss:.74}],
   ['fig',{k:'sage',x:.58,y:.98,h:.24,dir:-1,z:'fg',say:['l2+1','l2e+1.5']}],
   ['fig',{k:'youngsch',x:[1.06,.74],y:.98,h:.21,dir:-1,walk:1,mv:2,act:['bow','l2e+1.2'],z:'fg'}],
   ['fig',{k:'youngsch',x:[1.18,.84],y:.99,h:.21,dir:-1,walk:1,mv:2,act:['bow','l2e+1.4'],z:'fg'}]
  ],{mem:1})],
 ['His writings still survive today;','their petty tricks are not worth reading.','小數','Petty arts.',
  S('right','room','day',[
   ['scrolls',{x:.62,y:.82,s:.22}],
   ['fig',{k:'scholar',x:.44,y:.8,h:.3,dir:1,at:1}],
   ['fig',{k:'scholar',x:[.44,.28],y:.8,h:.3,dir:-1,walk:1,at:2,mv:2}]
  ],{win:[.16,.14,.22,.28]})],
 ['Su Qin and Zhang Yi were new learning;','seeing profit, they knew no danger.','秦儀','Su Qin and Zhang Yi, the great persuaders of the Warring States.',
  S('left','room','day',[
   ['fig',{k:'official',x:.3,y:.8,h:.3,dir:1,say:['l1','l1e']}],
   ['fig',{k:'official',x:.7,y:.8,h:.3,dir:-1,say:['l2','l2e']}],
   ['fig',{k:'king',x:.5,y:.8,h:.34,ghost:1}],
   ['chest',{x:.5,y:.86,s:.12,at:2}]
  ],{mem:1,win:[.4,.12,.2,.2]})],
 ['Alas, there was no Duke Huan or Duke Wen in their time,','so those two men came to grief.','桓文','Duke Huan of Qi and Duke Wen of Jin, the great hegemons who ruled by right.',
  S('right','field','dusk',[
   ['banner',{x:.3,y:.6,fs:.07,pole:.14}],
   ['banner',{x:.7,y:.62,fs:.07,pole:.14}],
   ['army',{x:[.06,.36],y:'g',h:.12,n:8,mv:1}],
   ['army',{x:[.94,.62],y:'g',h:.12,n:8,dir:-1,mv:1}],
   ['arrows',{from:2,to:3,n:6,rate:.7,at:2,z:'fg'}],
   ['arrows',{from:3,to:2,n:6,rate:.7,t:['l2+.4','end'],z:'fg'}]
  ],{mem:1,bank:1})],
 ['Death and ruin are nothing strange —','their master made them so.','夫子','Their teacher, Guiguzi.',
  S('left','field','dusk',[
   ['mounds',{x:.5,y:.9,s:.34}],
   ['grass',{x0:0,x1:1,y:.98,n:50,hh:.1,autumn:1,z:'fg'}],
   ['clouds',{y:.34,n:3,at:2}],
   ['fig',{k:'sage',x:.62,y:.36,h:.18,dir:-1,ghost:1,halo:.18,z:'sky',noscale:1,at:2}]
  ],{})],
 ['See how the clever end up the more destitute;','better be simple and at ease.','',' ',
  S('right','valley','day',[
   ['hut',{x:.6,y:'g',s:.3}],
   ['fig',{k:'tattered',x:.2,y:'g',h:.2,dir:-1,at:1}],
   ['fig',{k:'sitter',x:.36,y:'g',h:.2,dir:1,at:2,act:['cup','l2+1']}],
   ['winejar',{x:.4,y:'g',ss:.12,plain:1,at:2}],
   ['tree',{x:.8,y:'r',dy:.02,s:.14,seed:381}]
  ],{fx:.6,bank:1})],
 ['If the old palace has a spirit,','it will nod and agree with me.','頷首','To nod.',
  S('left','mist','day',[
   ['site',{v:'qingxi',x:.5,y:.96,ss:.5}],
   ['clouds',{y:.42,n:4}],
   ['fig',{k:'elder',x:.56,y:.4,h:.2,ghost:1,halo:.18,z:'sky',noscale:1,at:2}]
  ],{far:'mtn'})]
 ]},
{n:39, title:"留題峽州甘泉寺",
 text:"輕舟橫江來，弔古悲純孝。逶迤尋遠跡，婉孌見遺貌。清泉不可挹，涸盡空石窖。古人飄何之，惟有風竹鬧。行行翫村落，戶戶懸網罩。民風坦和平，開戶夜無鈔。叢林富筍茹，平野絕虎豹。嗟哉此樂鄉，毋乃姜子教。",
 about:'Ganquan (Sweet Spring) temple at Xiazhou honoured the filial son Jiang Shi of the Han, for whose mother a sweet spring and carp were said to appear beside their house.',
 c:[
 ['In a light boat we come across the river,','to mourn the past and grieve for perfect filial love.','純孝','Perfect filial piety.',
  S('right','river','day',[
   ['boat',{x:[.28,.6],y:.76,s:.2,fig:'rower',mv:12}],
   ['site',{v:'ganquan',x:.7,y:.52,ss:.2}],
   ['smoke',{x:.72,y:.48,len:.2,at:2}]
  ],{far:'mtn'})],
 ['Winding, we seek the old traces,','and see the gentle likeness left behind.','遺貌','The likeness: the image in the shrine.',
  S('left','valley','day',[
   ['site',{v:'ganquan',x:.56,y:.94,ss:.5}],
   ['fig',{k:'scholar',x:[.14,.36],y:'g',h:.18,dir:1,walk:1,mv:1,at:1}],
   ['fig',{k:'schb',x:.36,y:'g',h:.18,dir:1,at:2,act:['bow','l2+.6']}],
   ['fig',{k:'youngsch',x:.61,y:.815,h:.1,dir:-1,ghost:1,halo:.12,noscale:1,z:'fg',at:2}]
  ],{bank:1,cam:[[1,.5,.5],[1.3,.5,.7]]})],
 ['The clear spring can no longer be drawn;','it has dried up, leaving an empty stone cistern.','',' ',
  S('right','shore','day',[
   ['site',{v:'ganquan',x:.5,y:1.04,ss:.9}],
   ['birds',{x:[.34,.6],y:[.8,.32],n:4,bs:.022,at:2}]
  ],{})],
 ['Where have the people of old drifted to?','Only the bamboo clatters in the wind.','',' ',
  S('left','valley','dusk',[
   ['bamboo',{x:.3,y:.98,s:.34,z:'fg'}],
   ['bamboo',{x:.6,y:.98,s:.3,z:'fg'}],
   ['fig',{k:'elder',x:[.5,.66],y:[.62,.36],h:.14,dir:1,ghost:1,halo:.14,z:'sky',noscale:1,mv:1,at:1}],
   ['fig',{k:'granny',x:[.58,.76],y:[.64,.4],h:.13,dir:1,ghost:1,halo:.13,z:'sky',noscale:1,mv:1,at:1}],
   ['leaves',{kind:'leaf',n:30,wind:3,at:2}]
  ],{wind:3})],
 ['Strolling on through the village,','every door has a fishing net hung on it.','網罩','Nets and fish-traps.',
  S('right','shore','day',[
   ['hut',{x:.3,y:'g',s:.16,seed:3}],
   ['hut',{x:.66,y:'g',s:.15,seed:7}],
   ['nets',{x:.4,y:.66,n:2,ss:.08,at:2}],
   ['nets',{x:.76,y:.66,n:1,ss:.08,at:2}],
   ['fig',{k:'scholar',x:[.04,.5],y:'g',h:.16,walk:1,mv:12}]
  ],{far:'mtn'})],
 ['The people’s ways are open and peaceable;','doors stand open at night and nothing is stolen.','',' ',
  S('left','shore','dusk',[
   ['moon',{x:.7,y:[.34,.2],r:.045,mv:2}],
   ['hut',{x:.4,y:'g',s:.2,seed:4}],
   ['fig',{k:'villager',x:.56,y:'g',h:.15,dir:-1,say:['l1','l1e'],at:1}],
   ['fig',{k:'farmwife',x:.64,y:'g',h:.14,dir:-1,at:1}],
   ['lamps',{x:.5,x1:.52,y:.8,n:1,at:2}],
   ['dark',{al:[0,.5],mv:2,z:'fg'}]
  ],{far:'mtn'})],
 ['The thickets are rich in bamboo shoots and greens;','in the open country there are no tigers or leopards.','',' ',
  S('right','field','day',[
   ['bamboo',{x:.2,y:.96,s:.2,z:'fg'}],
   ['herbs',{x:.36,y:.94,n:6,ss:.05,z:'fg'}],
   ['fig',{k:'farmwife',x:.42,y:'g',h:.16,dir:-1,act:['pick','l1+.5']}],
   ['ox',{x:[1.1,.62],y:'g',h:.15,dir:-1,walk:1,mv:2}],
   ['fig',{k:'herdboy',x:[1.2,.73],y:'g',h:.13,dir:-1,walk:1,mv:2}]
  ],{bank:1})],
 ['Ah, this happy land!','Was it not Master Jiang’s teaching?','姜子','Jiang Shi, the filial son.',
  S('left','valley','dusk',[
   ['site',{v:'ganquan',x:.56,y:.94,ss:.46}],
   ['smoke',{x:.62,y:.62,len:.2}],
   ['clouds',{y:.44,n:4,at:2}],
   ['fig',{k:'elder',x:.34,y:.42,h:.18,ghost:1,halo:.16,z:'sky',noscale:1,at:2}]
  ],{})]
 ]},
{n:40, title:"夷陵縣歐陽永叔至喜堂",
 text:"夷陵雖小邑，自古控荆吳。形勢今無用，英雄久已無。誰知有文伯，遠謫自王都。人去年年改，堂傾歲歲扶。追思猶咎呂，感歎亦憐朱。舊種孤楠老，新霜一橘枯。清篇留峽洞，醉墨寫邦圖。故老問行客，長官今白鬚。著書多念慮，許國減歡娛。寄語公知否，還須數倒壺。",
 about:'Ouyang Xiu, exiled to Yiling as magistrate in 1036, built the Zhixi (Arrival of Joy) hall there. Su Shi, then 23, visits it and sends good wishes to the great man.',
 c:[
 ['Yiling, though a small town,','has guarded the road between Jing and Wu since of old.','夷陵','Yiling, today’s Yichang, at the mouth of the gorges.',
  S('right','town','day',[
   ['wall',{x:.5,y:'r',dy:.02,s:.15}],
   ['junk',{x:[-.16,.36],y:.82,s:.2,sail:1,mv:2,z:'fg'}]
  ],{tx:.5,bank:1})],
 ['Its strategic place is of no use now;','its heroes long gone.','',' ',
  S('left','field','dusk',[
   ['wall',{x:.5,y:.7,s:.2,seed:6}],
   ['fig',{k:'warrior',x:.36,y:.71,h:.1,dir:1,ghost:1,halo:.1,noscale:1,at:1}],
   ['fig',{k:'warrior',x:.66,y:.71,h:.1,dir:-1,ghost:1,halo:.1,noscale:1,at:1}],
   ['crows',{x:.52,y:.4,n:6,at:2}],
   ['grass',{x0:0,x1:1,y:.98,n:50,hh:.12,autumn:1,z:'fg'}]
  ],{})],
 ['Who knew a great writer','would be exiled here from the capital?','文伯','A master of letters: Ouyang Xiu.',
  S('right','river','day',[
   ['clouds',{y:.32,n:3,at:1}],
   ['site',{v:'palace',x:.26,y:.34,ss:.18,z:'sky',ghost:1,halo:.18,at:1}],
   ['junk',{x:[.32,.62],y:.78,s:.3,dir:1,sail:1,poet:1,mv:2}]
  ],{far:'mtn',mem:1})],
 ['The man gone, things change year by year;','the hall leans and is propped up again each year.','',' ',
  S('left','mist','day',[
   ['site',{v:'zhixi',x:.5,y:.96,ss:.6}],
   ['leaves',{kind:'leaf',n:16,wind:1,at:1}],
   ['fig',{k:'villager',x:[.32,.46],y:.825,h:.08,dir:1,walk:1,load:'wood',noscale:1,at:2,mv:2,z:'fg'}],
   ['fig',{k:'villager',x:[.29,.4],y:.825,h:.08,dir:1,walk:1,load:'wood',noscale:1,t:['l2+.4','end'],m:['l2+.5','l2e+1.5'],z:'fg'}]
  ],{far:'mtn'})],
 ['Recalling, he still blamed Lü;','sighing, he pitied Zhu.','呂 · 朱','Lü Yijian, the minister whose opponents were exiled; Zhu, a colleague who suffered with him.',
  S('right','room','day',[
   ['fig',{k:'sitter',x:.42,y:.8,h:.3,read:1}],
   ['scrolls',{x:.3,y:.82,s:.12}],
   ['fig',{k:'official',x:.68,y:.8,h:.3,dir:-1,ghost:1,halo:.2,at:1}],
   ['fig',{k:'scholar',x:.68,y:.8,h:.3,dir:-1,ghost:1,halo:.2,at:2}]
  ],{mem:1,win:[.6,.14,.24,.28]})],
 ['The lone nan tree he planted has grown old;','with the new frost an orange tree has withered.','',' ',
  S('left','valley','day',[
   ['site',{v:'zhixi',x:.5,y:1.02,ss:.8}],
   ['tree',{x:.26,y:.98,s:.2,seed:402,z:'fg'}],
   ['fruit',{x:.84,y:.98,s:.16,seed:401,z:'fg',at:1}],
   ['tree',{x:.84,y:.98,s:.16,bare:1,seed:401,z:'fg',at:2}]
  ],{wx:'snow',wxt:['l2','end']})],
 ['His clear verses remain in the gorge caves;','in tipsy ink he drew a map of the district.','',' ',
  S('right','mist','day',[
   ['site',{v:'sheer',x:.5,y:1.06,ss:.84}],
   ['inscribe',{x:.62,y:.3,text:'清篇留峽洞',cols:1,cs:.07,mv:1,z:'fg'}],
   ['hscroll',{x:.34,y:.98,s:.2,z:'fg',ghost:1,halo:.2,at:2}]
  ],{})],
 ['The old people ask the traveller:','“The magistrate — is his beard white now?”','',' ',
  S('left','valley','day',[
   ['site',{v:'zhixi',x:.76,y:.74,ss:.24}],
   ['fig',{k:'elder',x:.34,y:'g',h:.2,dir:1,say:['l1','l2e']}],
   ['fig',{k:'scholar',x:.52,y:'g',h:.2,dir:-1}],
   ['clouds',{y:.34,n:3,at:2}],
   ['fig',{k:'elder',x:.72,y:.34,h:.14,dir:-1,ghost:1,halo:.14,z:'sky',noscale:1,at:2}]
  ],{bank:1,fx:.7})],
 ['Writing books, he has many cares;','serving the state, he has fewer pleasures.','',' ',
  S('right','room','night',[
   ['fig',{k:'sitter',x:.46,y:.82,h:.34,read:1}],
   ['scrolls',{x:.16,y:.86,s:.16}],
   ['lamp2',{x:.3,y:.92,ss:.38}],
   ['fig',{k:'servant',x:[1.06,.7],y:.84,h:.28,dir:-1,walk:1,mv:2}],
   ['scrolls',{x:.58,y:.88,s:.12,at:2}]
  ],{win:[.6,.14,.22,.28],view:'sky'})],
 ['I send a word: does my lord know?','He still must tip the wine-pot many times.','倒壺','Tipping the wine-pot: drinking freely.',
  S('left','room','dusk',[
   ['fig',{k:'sitter',x:.46,y:.8,h:.3,say:['l1','l1e'],act:['cup','l2e']}],
   ['fig',{k:'maid',x:.64,y:.8,h:.3,dir:-1,at:2,act:['tray','l2+.8']}]
  ],{win:[.62,.14,.22,.28]})]
 ]},
{n:41, title:"息壤詩",
 text:"帝息此壤，以藩幽臺。有神司之，隨取而培。帝勅下民，無敢或開。惟帝不言，以雷以雨。惟民知之，幸帝之怒。帝茫不知，誰敢以告。帝怒不常，下土是震。使民前知，是役於民。無是墳者，誰取誰干。惟其的之，是以射之。",
 about:'The “breathing soil” (xirang) at Jiangling: a magic earth that grew of itself, which Yu used to dam the floods. A stone mound there was said to bring thunder and rain if anyone dug it.',
 c:[
 ['God rested this soil here','to fence his secret terrace.','息壤','The self-growing soil.',
  S('right','field','day',[
   ['clouds',{y:.36,n:4,at:2}],
   ['site',{v:'xiangong',x:.46,y:.36,ss:.2,ghost:1,halo:.2,z:'sky',at:2}],
   ['knoll',{x:.48,y:.94,s:.34,hh:.2,trees:0,ochre:1,zoom:[.3,1],mv:1}]
  ],{bank:1})],
 ['There is a spirit who keeps it:','whatever is taken, he builds up again.','',' ',
  S('left','field','dusk',[
   ['knoll',{x:.48,y:.94,s:.34,hh:.2,trees:0,ochre:1,zoom:[.55,1],mv:2}],
   ['fig',{k:'spademan',x:.3,y:'g',h:.18,dir:1,at:1}],
   ['fig',{k:'warrior',x:.74,y:'g',h:.22,dir:-1,ghost:1,halo:.2}]
  ],{bank:1})],
 ['God commanded the people below:','let none dare open it.','',' ',
  S('right','field','day',[
   ['clouds',{y:.34,n:5}],
   ['fig',{k:'king',x:.5,y:.32,h:.2,ghost:1,halo:.3,z:'sky',noscale:1,say:['l1','l1e+.5']}],
   ['knoll',{x:.5,y:.94,s:.3,hh:.16,trees:0,ochre:1}],
   ['fig',{k:'villager',x:[.32,.14],y:'g',h:.18,dir:-1,walk:1,mv:2}],
   ['fig',{k:'oldfarmer',x:[.38,.24],y:'g',h:.17,dir:-1,walk:1,mv:2}],
   ['fig',{k:'villager',x:[.66,.8],y:'g',h:.18,dir:1,walk:1,mv:2}]
  ],{bank:1})],
 ['God does not speak:','he speaks with thunder and with rain.','',' ',
  S('left','field','day',[
   ['clouds',{y:.2,n:6,dark:1,drift:3}],
   ['lightning',{x:.62,y:.16,len:.4,at:2}],
   ['knoll',{x:.5,y:.94,s:.34,hh:.2,trees:0,ochre:1}]
  ],{wx:'rain',wxt:['l2','end'],wind:2,bank:1})],
 ['Only the people know this,','and are glad of God’s anger.','',' ',
  S('right','field','day',[
   ['fig',{k:'villager',x:.3,y:'g',h:.16,dir:1}],
   ['fig',{k:'child',x:.4,y:'g',h:.1,dir:1,act:['wave','l2']}],
   ['ox',{x:[1.06,.66],y:'g',h:.16,dir:-1,walk:1,mv:2}],
   ['fig',{k:'farmer',x:[1.16,.76],y:'g',h:.16,dir:-1,walk:1,mv:2}]
  ],{wx:'rain',bank:1})],
 ['God, far off, does not know;','who would dare tell him?','',' ',
  S('left','sky','day',[
   ['clouds',{y:.5,n:6,drift:2}],
   ['fig',{k:'king',x:.6,y:.4,h:.18,ghost:1,halo:.2}],
   ['clouds',{y:.36,n:5,drift:3,at:2}]
  ])],
 ['God’s anger has no fixed time;','the lands below all tremble.','',' ',
  S('right','field','night',[
   ['clouds',{y:.2,n:6,dark:1,drift:4}],
   ['lightning',{x:.56,y:.14,len:.45}],
   ['hut',{x:.4,y:'g',s:.14}],
   ['hut',{x:.6,y:'g',s:.12,seed:6}],
   ['birds',{x:[.46,.9],y:[.56,.2],n:7,fast:1,at:2}],
   ['fig',{k:'villager',x:[.44,.16],y:'g',h:.14,dir:-1,walk:1,mv:2,at:2}],
   ['fig',{k:'granny',x:[.56,.78],y:'g',h:.13,dir:1,walk:1,mv:2,at:2}]
  ],{wx:'rain',wind:3,bank:1})],
 ['Were the people told beforehand,','they would be put to labour by it.','',' ',
  S('left','field','day',[
   ['knoll',{x:.6,y:.93,s:.32,hh:.16,trees:0,ochre:1}],
   ['diggers',{y:.92,x0:.42,x1:.82,h:.12,n:6,at:2}],
   ['fig',{k:'official',x:.26,y:'g',h:.18,dir:1,say:['l1','l1e+.5']}]
  ],{bank:1})],
 ['If there were no mound,','who would take it, who would offend?','',' ',
  S('right','field','day',[
   ['knoll',{x:.5,y:.94,s:.3,hh:.16,trees:0,ochre:1,at:1}],
   ['grass',{x0:0,x1:1,y:.98,n:40,hh:.1,z:'fg'}],
   ['birds',{x:[.2,.7],y:.3,n:4}],
   ['fig',{k:'villager',x:[-.06,.62],y:'g',h:.16,dir:1,walk:1,load:'basket',t:['l2-.3','end'],m:['l2','l2e+1.5']}]
  ],{bank:1})],
 ['Only because it is a target','do men shoot at it.','的','A target.',
  S('left','field','day',[
   ['target',{x:.66,y:.9,ss:.12}],
   ['fig',{k:'archer',x:[.08,.26],y:'g',h:.2,dir:1,walk:1,mv:1}],
   ['arrows',{from:1,to:0,n:4,rate:.6,at:2,ty:-.02}]
  ],{bank:1})]
 ]}
);
