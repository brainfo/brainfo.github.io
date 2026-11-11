'use strict';
// Su Shi, Nos. 42–54. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:42, title:"渚宮",
 text:"渚宮寂寞依古郢，楚地荒茫非故基。二王臺閣已鹵莽，何況遠問縱橫時。楚王獵罷擊靈鼓，猛士操舟張水嬉。釣魚不復數魚鱉，大鼎千石烹蛟螭。當時郢人架宮殿，意思絕妙般與倕。飛樓百尺照湖水，上有燕趙千蛾眉。臨風揚揚意自得，長使宋玉作楚辭。秦兵西來取鐘簴，故宮禾黍秋離離。千年壯觀不可復，今之存者蓋已卑。池空野迥樓閣小，惟有深竹藏狐狸。臺中絳帳誰復見，臺下野水浮清漪。綠窗朱戶春晝閉，想見深屋彈朱絲。腐儒亦解愛聲色，何用白首談孔姬。沙泉半涸草堂在，破窗無紙風颸颸。陳公蹤迹最未遠，七瑞寥落今何之。百年人事知幾變，直恐荒廢成空陂。誰能爲我訪遺迹，草間應有湘東碑。",
 about:'Zhugong, the riverside palace of the kings of Chu at Jiangling (old Ying), long since ruined. Su Shi imagines its glory and looks at what is left.',
 c:[
 ['The Zhu Palace lies lonely beside old Ying;','the land of Chu is desolate, no longer its old foundations.','郢','Ying, the capital of Chu.',
  S('right','field','dusk',[
   ['site',{v:'chugong',x:.46,y:.94,ss:.5}],
   ['tree',{x:.2,y:'g',s:.2,bare:1,seed:11}],
   ['crows',{x:.5,y:.36,n:6,at:2}],
   ['grass',{x0:0,x1:1,y:.99,n:60,hh:.12,autumn:1,z:'fg'}]
  ],{bank:1,cam:[[1.3,.4,.72],[1,.5,.5]],cm:['l2','end-2']})],
 ['The terraces of the two kings are already in ruins,','let alone the days of the Vertical and Horizontal alliances.','縱橫','The alliances of the Warring States.',
  S('left','field','day',[
   ['site',{v:'chugong',x:.5,y:.96,ss:.62}],
   ['birds',{x:[.2,.7],y:.3,n:5,at:1}],
   ['clouds',{y:.42,n:4,at:2}],
   ['cavalry',{x:[.3,.78],y:.4,h:.1,n:7,dir:1,ghost:1,halo:.2,noscale:1,z:'sky',at:2,mv:2}]
  ],{bank:1})],
 ['The king of Chu, back from hunting, beat the spirit drum;','brave men manned the boats in water games.','靈鼓','A great sacred drum.',
  S('right','shore','day',[
   ['fig',{k:'horse',x:.1,y:'g',h:.17,dir:1}],
   ['fig',{k:'king',x:.19,y:'g',h:.2,dir:1}],
   ['drum',{x:.36,y:.96,ss:.2,z:'fg'}],
   ['fig',{k:'warrior',x:.28,y:.97,h:.21,dir:1,z:'fg',act:['big','l1+.5']}],
   ['dragonboat',{x:[.18,.68],y:.72,s:.36,cheer:1,at:2,mv:2}],
   ['dragonboat',{x:[.3,.7],y:.62,s:.22,cheer:1,t:['l2','end+2'],m:['l2+.3','l2e+1.3']}],
   ['site',{v:'zhanghua',x:.62,y:.5,ss:.07}]
  ],{mem:1,far:'hills'})],
 ['They fished, not counting the fish and turtles;','great cauldrons of a thousand piculs boiled dragons.','蛟螭','Flood-dragons and hornless dragons.',
  S('left','shore','day',[
   ['boat',{x:[.3,.42],y:.62,s:.12,fig:'fisher',mv:1}],
   ['boat',{x:[.84,.72],y:.68,s:.14,fig:'rower',dir:-1,mv:1}],
   ['fish',{y:.58,y1:.8,n:7}],
   ['turtle',{x:.4,y:.96,ss:.1,dir:1,noscale:1,z:'fg'}],
   ['ding',{x:.66,y:.97,ss:.42,z:'fg',noscale:1,at:2}],
   ['dragon',{x:[.66,.72],y:[.34,.26],ss:.2,ghost:1,z:'sky',at:2,mv:2}]
  ],{mem:1,far:'hills'})],
 ['The men of Ying who built the palaces then','had ideas as marvellous as Ban and Chui.','般 · 倕','Gongshu Ban and Chui, legendary master craftsmen.',
  S('right','field','day',[
   ['site',{v:'palace',x:.5,y:.82,ss:.4,at:2}],
   ['mist',{y:.68,mh:.18,al:[.9,0],m:['l2','l2e+1']}],
   ['fig',{k:'villager',x:[.02,.3],y:'g',h:.14,walk:1,load:'wood',mv:1}],
   ['fig',{k:'villager',x:[-.1,.16],y:'g',dy:.02,h:.14,walk:1,load:'wood',m:['l1+.6','l1e+.6']}]
  ],{mem:1,bank:1})],
 ['Flying towers a hundred feet high shone in the lake;','in them, a thousand beauties of Yan and Zhao.','蛾眉','Moth-eyebrows: beautiful women.',
  S('left','river','day',[
   ['site',{v:'xiangong',x:.56,y:.6,ss:.42}],
   ['waves',{y:.68,rows:3}],
   ['fig',{k:'lady',x:.42,y:.49,h:.055,dir:1,noscale:1,t:['l2-.3','end+2']}],
   ['fig',{k:'lady',x:.7,y:.49,h:.055,dir:-1,noscale:1,t:['l2','end+2']}],
   ['fig',{k:'lady',x:.47,y:.42,h:.05,dir:1,noscale:1,t:['l2+.4','end+2']}],
   ['fig',{k:'lady',x:.65,y:.42,h:.05,dir:-1,noscale:1,t:['l2+.8','end+2']}]
  ],{mem:1,far:'hills',hz:.6})],
 ['Facing the wind, so pleased with himself,','he long kept Song Yu writing the Chu songs.','宋玉','Song Yu, poet of Chu, author of the rhapsodies on the goddess.',
  S('right','field','day',[
   ['pavilion',{x:.24,y:'r',s:.1}],
   ['tree',{x:.12,y:'g',s:.2,seed:7}],
   ['fig',{k:'king',x:.36,y:'g',h:.23,dir:1}],
   ['fig',{k:'sitter',x:.58,y:'g',h:.16,dir:-1,read:1,at:2}],
   ['leaves',{kind:'leaf',n:12,wind:2.5}]
  ],{mem:1,wind:2.5,bank:1,fx:.3})],
 ['Qin’s army came from the west and took the bell racks;','millet grows in the old palace, in autumn rows.','禾黍','Millet: the image of a fallen capital, after the Book of Songs.',
  S('left','field','dusk',[
   ['bells',{x:.42,y:.92,s:.2,z:'fg',at:1}],
   ['army',{x:[1.15,.3],y:'g',h:.15,n:9,dir:-1,mv:1,at:1}],
   ['site',{v:'chugong',x:.56,y:.94,ss:.46,at:2}],
   ['millet',{x0:0,x1:1,y:.97,n:70,hh:.14,z:'fg',t:['l2+.3','end+2']}]
  ],{bank:1})],
 ['A thousand years, its grandeur cannot be restored;','what remains today is low indeed.','',' ',
  S('right','field','dusk',[
   ['site',{v:'palace',x:.46,y:.9,ss:.5,ghost:1,halo:.2,at:1}],
   ['site',{v:'chugong',x:.46,y:.96,ss:.6}],
   ['millet',{x0:0,x1:1,y:.98,n:50,hh:.1,z:'fg'}],
   ['crows',{x:.3,y:.36,n:5,at:2}]
  ],{bank:1})],
 ['The pools empty, the fields wide, the towers small;','only the deep bamboo hides foxes.','',' ',
  S('left','field','day',[
   ['fox',{x:.4,y:.97,ss:.3,dir:-1,at:2,z:'fg'}],
   ['bamboo',{x:.32,y:.96,s:.3,z:'fg'}],
   ['bamboo',{x:.46,y:.97,s:.24,z:'fg'}],
   ['bamboo',{x:.22,y:.98,s:.22,z:'fg'}],
   ['site',{v:'chugong',x:.74,y:.7,ss:.2,z:'sky'}]
  ],{bank:1})],
 ['The red curtains on the terrace — who sees them now?','below the terrace wild water stirs clear ripples.','絳帳','Red silk curtains.',
  S('right','river','day',[
   ['site',{v:'zhanghua',x:.42,y:.6,ss:.36}],
   ['fig',{k:'lady',x:.482,y:.4,h:.05,ghost:1,halo:.06,noscale:1,dir:-1,at:1}],
   ['fig',{k:'lady',x:.358,y:.4,h:.05,ghost:1,halo:.06,noscale:1,dir:1,at:1}],
   ['waves',{y:.64,rows:2,at:2}]
  ],{far:'hills',hz:.6})],
 ['Green windows, red doors, closed in the spring daylight:','I imagine someone deep inside, playing red strings.','朱絲','Red silk strings of the zither.',
  S('left','room','day',[
   ['fig',{k:'wqin',x:.5,y:.8,h:.28,ghost:1,halo:.2,at:2}],
   ['say',{x:.6,y:.5,t:['l2+1','end+2']}],
   ['dark',{al:.45,z:'fg',at:1}]
  ],{mem:1,win:[.14,.14,.22,.3]})],
 ['Even a pedantic scholar knows how to love music and beauty;','why talk of Confucius and the Duke of Zhou till your hair is white?','孔姬','Confucius and the Duke of Zhou (Ji Dan).',
  S('right','room','night',[
   ['desk',{x:.28,y:.88,s:.14,vase:false}],
   ['books',{x:.26,y:.8,s:.1}],
   ['fig',{k:'elder',x:.42,y:.85,h:.32,dir:1,at:1}],
   ['fig',{k:'elder',x:.42,y:.85,h:.32,dir:-1,at:2}],
   ['fig',{k:'dancer',x:.62,y:.72,h:.24,ghost:1,halo:.18,noscale:1,at:1,dir:-1}],
   ['lamp2',{x:.12,y:.9,ss:.3}]
  ],{win:[.54,.14,.22,.28],view:'sky'})],
 ['The sandy spring half dry, a thatched hall still stands;','a broken window without paper, the wind whistling through.','颸颸','The whistle of a cool wind.',
  S('left','valley','dusk',[
   ['hut',{x:.5,y:'g',s:.2,seed:5}],
   ['leaves',{kind:'leaf',n:30,wind:3,at:2}],
   ['say',{x:.6,y:.72,t:['l2+.5','end+2']}],
   ['site',{v:'ganquan',x:.2,y:.94,ss:.2}]
  ],{wind:3,bank:1})],
 ['Lord Chen’s traces are the least distant;','the Seven Auspicious Signs — where are they now?','陳公 · 七瑞','Chen Yaozuo, who governed here; the seven omens recorded in his time.',
  S('right','field','day',[
   ['stele',{x:.4,y:.92,s:.2,z:'fg'}],
   ['grass',{x0:0,x1:1,y:.98,n:50,hh:.1,z:'fg'}],
   ['fig',{k:'scholar',x:.58,y:'g',h:.18,dir:-1}],
   ['phoenix',{x:[.42,.12],y:[.3,.14],ss:.13,dir:-1,ghost:1,m:['l2','l2e+2.5'],t:['l2-.3','l2e+2.5']}]
  ],{bank:1})],
 ['In a hundred years how many times men’s affairs change!','I fear it will be abandoned and become an empty pond.','',' ',
  S('left','shore','dusk',[
   ['wall',{x:.6,y:.6,s:.13,sink:[.1,.45],m:['l2','l2e+2'],t:[-1,'l2e+2.5']}],
   ['pav',{x:.46,y:.59,s:.07,sink:[.1,.5],m:['l2','l2e+2'],t:[-1,'l2e+2.5']}],
   ['grass',{x0:0,x1:1,y:.98,n:40,hh:.1,autumn:1,z:'fg'}],
   ['plant',{k:'reed',x:.26,y:.95,s:.14,z:'fg'}],
   ['plant',{k:'reed',x:.8,y:.96,s:.12,z:'fg'}],
   ['birds',{x:[.3,.8],y:.28,n:4}]
  ],{far:'flat',hz:.54})],
 ['Who will go and look for the old traces for me?','In the grass there must be Xiangdong’s stele.','湘東碑','A stele of Prince Xiangdong (Xiao Yi of Liang), who ruled from Jiangling.',
  S('right','field','dusk',[
   ['stele',{x:.6,y:.96,s:.24,z:'fg'}],
   ['grass',{x0:.3,x1:.9,y:.99,n:60,hh:.18,autumn:1,z:'fg'}],
   ['fig',{k:'scholar',x:[.08,.34],y:'g',h:.18,dir:1,walk:1,mv:1}]
  ],{bank:1,cam:[[1,.5,.5],[1.3,.52,.68]]})]
 ]},
{n:43, title:"荆州十首  其一",
 text:"游人出三峽，楚地盡平川。北客隨南賈，吳檣間蜀船。江侵平野斷，風捲白沙旋。欲問興亡意，重城自古堅。",
 about:'The first of ten poems on Jingzhou, where the Su family left their boat after the gorges in 1060 and went on north by land.',
 c:[
 ['Travellers coming out of the Three Gorges:','the land of Chu is all level plain.','',' ',
  S('right','river','day',[
   ['bluff',{x:.06,y:.6,s:.3}],
   ['junk',{x:[.14,.52],y:.74,s:.28,sail:1,mv:12}],
   ['birds',{x:[.4,.7],y:.3,n:4,at:2}]
  ],{far:'flat',cam:[[1.25,.3,.58],[1.25,.62,.56]]})],
 ['Northern guests follow southern merchants;','masts of Wu among the boats of Shu.','吳檣','The masts of boats from Wu (the lower Yangtze).',
  S('left','river','day',[
   ['junk',{x:[1.12,.6],y:.7,s:.2,dir:-1,mv:1}],
   ['boat',{x:[1.3,.78],y:.76,s:.12,fig:'rower',dir:-1,mv:1}],
   ['junk',{x:[-.2,.3],y:.76,s:.26,sail:1,mv:2}],
   ['junk',{x:[-.3,.8],y:.82,s:.24,sail:1,t:['l2-.3','end+2'],m:['l2+.4','l2e+1.4']}],
   ['boat',{x:.46,y:.88,s:.14,fig:'rower',z:'fg'}]
  ],{far:'flat'})],
 ['The river cuts into the plain and breaks it;','the wind whirls the white sand round.','',' ',
  S('right','shore','day',[
   ['sandbar',{x:.42,y:.72,s:.3}],
   ['sandbar',{x:.72,y:.6,s:.12}],
   ['mist',{y:.71,mh:.05,al:[0,.55],drift:4,mv:2}],
   ['leaves',{kind:'sand',n:30,wind:4,at:2}],
   ['grass',{x0:0,x1:.7,y:.98,n:36,hh:.1,wind:3,z:'fg'}]
  ],{wind:3,far:'flat',bankY:.92})],
 ['If you would ask the meaning of rise and fall:','the double walls have stood firm since of old.','重城','Double city walls.',
  S('left','valley','day',[
   ['sun',{x:.56,y:[.28,.46],r:.04,mv:2}],
   ['wall',{x:.5,y:'r',s:.13}],
   ['wall',{x:.5,y:'g',s:.2,seed:6}],
   ['tree',{x:.86,y:'g',s:.14,seed:3}]
  ],{far:'flat',bank:1,fx:.5})]
 ]},
{n:44, title:"荆州十首  其二",
 text:"南方舊戰國，慘澹意猶存。慷慨因劉表，淒涼爲屈原。廢城猶带井，古姓聚成村。亦解觀形勝，昇平不敢論。",
 about:'The second of the ten Jingzhou poems.',
 c:[
 ['The south was the old land of warring states;','the gloom of it still lingers.','',' ',
  S('right','field','dusk',[
   ['redmist',{y:.6,al:[0,.34],mv:2}],
   ['mounds',{x:.5,y:.9,s:.3}],
   ['tree',{x:.24,y:'g',s:.18,bare:1,seed:12}],
   ['army',{x:[.3,.42],y:.62,h:.07,n:8,dir:1,ghost:1,halo:.12,noscale:1,z:'sky',at:1,mv:1}],
   ['army',{x:[.72,.58],y:.62,h:.07,n:8,dir:-1,ghost:1,halo:.12,noscale:1,z:'sky',at:1,mv:1}],
   ['crows',{x:.46,y:.4,n:6,at:2}]
  ],{bank:1})],
 ['Stirring, because of Liu Biao;','desolate, for Qu Yuan.','劉表','Liu Biao, warlord of Jingzhou at the end of the Han.',
  S('left','shore','day',[
   ['fig',{k:'warrior',x:.32,y:'g',h:.22,ghost:1,halo:.2,dir:1,act:['big','l1+.5']}],
   ['fig',{k:'quyuan',x:.66,y:'g',h:.21,ghost:1,halo:.2,dir:-1,at:2}],
   ['plant',{k:'reed',x:.84,y:.96,s:.12,z:'fg'}]
  ],{mem:1,far:'hills'})],
 ['The ruined city still has its wells;','the old clans gather into villages.','',' ',
  S('right','valley','day',[
   ['site',{v:'village',x:.56,y:.92,ss:.44}],
   ['well',{x:.24,y:.99,s:.16,windlass:1,z:'fg'}],
   ['fig',{k:'villager',x:.34,y:'g',h:.16,dir:-1}],
   ['fig',{k:'granny',x:[-.06,.42],y:'g',h:.15,dir:1,walk:1,mv:2}],
   ['fig',{k:'elder',x:[-.18,.3],y:'g',h:.16,dir:1,walk:1,m:['l2+.4','l2e+1.4']}]
  ],{bank:1})],
 ['I too know how to read the lie of the land,','but in times of peace I dare not speak of it.','形勝','The strategic advantages of terrain.',
  S('left','valley','day',[
   ['wall',{x:.7,y:'r',dy:.02,s:.1,noscale:1}],
   ['fig',{k:'scholar',x:.42,y:'g',h:.18,dir:1,act:['point','l1+.4','l2']}],
   ['pine',{x:.26,y:'g',s:.2,seed:44}]
  ],{fx:.62,far:'mtn',bank:1,cam:[[1.2,.6,.5],[1,.5,.5]]})]
 ]},
{n:45, title:"荆州十首  其三",
 text:"楚地闊無邊，蒼茫萬頃連。耕牛未嘗汗，投種去如捐。農事誰當勸，民愚亦可憐。平生事遊惰，那得怨凶年。",
 about:'The third of the ten Jingzhou poems.',
 c:[
 ['The land of Chu is wide without end,','ten thousand qing of green stretching on.','頃','A qing, about six hectares.',
  S('right','field','day',[['paddies2',{hy:.56,vx:.44,rows:6}],['birds',{x:[.3,.6],y:.3,n:4}]],{far:'flat',flat:1,cam:[[1.3,.4,.66],[1,.5,.5]],cm:['l2','l2e+2']})],
 ['The ploughing oxen never sweat;','they throw in seed as if throwing it away.','',' ',
  S('left','field','day',[['ox',{x:[.26,.42],y:'g',h:.18,plough:1,dir:1,mv:1}],['fig',{k:'farmer',x:[1.02,.74],y:'g',h:.16,walk:1,dir:-1,at:2,mv:2}],['birds',{x:[1.04,.84],y:[.34,.6],n:5,dir:-1,at:2,mv:2}]],{bank:1})],
 ['Who will encourage the farming?','The people are simple, and to be pitied.','',' ',
  S('right','field','day',[['fig',{k:'official',x:.5,y:'g',h:.18,say:['l1','l1e']}],['fig',{k:'farmer',x:[-.08,.32],y:'g',h:.15,walk:1,dir:1,at:2,mv:2}],['fig',{k:'villager',x:[1.08,.68],y:'g',h:.15,walk:1,dir:-1,at:2,mv:2}]],{bank:1})],
 ['Living all their lives in idleness,','how can they blame a bad year?','凶年','A year of bad harvest.',
  S('left','field','dusk',[['millet',{x0:0,x1:1,y:.95,n:30,hh:.06}],['fig',{k:'villager',x:.5,y:'g',h:.15}],['birds',{x:[1,.66],y:[.22,.32],n:7,dir:-1,at:2,mv:2}]],{bank:1})]
 ]},
{n:46, title:"荆州十首  其四",
 text:"朱檻城東角，高王此望沙。江山非一國，烽火畏三巴。戰骨淪秋草，危樓倚斷霞。百年豪傑盡，擾擾見魚蝦。",
 about:'Jingzhou, fourth of ten. Gao Jixing, king of Nanping in the Five Dynasties, held Jingzhou as a small kingdom; his tower overlooked the Shatou sandbar.',
 c:[
 ['A red railing at the city’s east corner:','from here King Gao gazed at the sands.','高王','Gao Jixing (858–929), ruler of Jingnan.',
  S('right','shore','day',[['site',{v:'citytower',x:.26,y:1,ss:.8}],['sandbar',{x:.68,y:.62,s:.24}],['fig',{k:'king',x:.32,y:.705,h:.1,noscale:1,dir:1,at:2}],['birds',{x:[.5,.7],y:.3,n:4}]],{mem:1,far:'flat'})],
 ['The rivers and hills were not one state;','his beacon fires feared the Three Ba.','三巴','The Three Ba, the region of eastern Sichuan upriver.',
  S('left','valley','dusk',[['banner',{x:.62,y:'r',dy:-.1,fs:.06,pole:.1}],['smoke',{x:.3,y:'r',len:.4,at:2}],['smoke',{x:.6,y:'r',len:.36,t:['l2+.4','end+2']}],['redmist',{y:.5,al:.25,at:2}]],{fx:.5,mem:1})],
 ['War bones are sunk in the autumn grass;','the tall tower leans against broken rosy cloud.','斷霞','Broken sunset cloud.',
  S('right','field','dusk',[['grass',{x0:0,x1:1,y:.98,n:70,hh:.12,autumn:1,z:'fg'}],['bigbone',{x:.28,y:.965,ss:.16,z:'fg'}],['bigbone',{x:.48,y:.975,ss:.12,z:'fg'}],['site',{v:'citytower',x:.6,y:.9,ss:.44}],['redmist',{y:.56,al:.4,at:2}],['crows',{x:.4,y:.3,n:5,at:2}]],{bank:1,fx:.3,far:'flat',cam:[[1.3,.38,.75],[1,.5,.5]],cm:['l2','l2e+2']})],
 ['In a hundred years the heroes are all gone;','all you see is the bustle of fish and shrimps.','',' ',
  S('left','river','day',[['clouds',{y:.3,n:3,at:1}],['fig',{k:'warrior',x:.6,y:.42,h:.3,ghost:1,halo:.25,z:'sky',dir:-1,at:1}],['fish',{y:.62,y1:.96,n:6,at:2}],['shrimp',{y:.74,y1:.97,n:12,at:2}],['boat',{x:[.5,.62],y:.6,s:.13,fig:'fisher',mv:12}]],{far:'flat',hz:.5})]
 ]},
{n:47, title:"荆州十首  其五",
 text:"沙頭烟漠漠，來往厭喧卑。野市分麞鬧，官船過渡遲。遊人多問卜，傖叟盡携龜。日暮江天靜，無人唱楚辭。",
 about:'Jingzhou, fifth of ten: the busy Shatou landing.',
 c:[
 ['At Shatou the smoke is hazy;','coming and going, one tires of the noise and squalor.','沙頭','Shatou, the river port of Jingzhou.',
  S('right','shore','day',[['mist',{y:.58,mh:.12,al:.7,drift:1}],['hut',{x:.14,y:'g',s:.19}],['hut',{x:.34,y:'g',dy:-.01,s:.16,seed:6}],['smoke',{x:.16,y:.76,len:.3}],['smoke',{x:.35,y:.78,len:.24}],['junk',{x:.68,y:.74,s:.24,banner:false}],['fig',{k:'villager',x:[-.06,.52],y:'g',dy:.02,h:.15,walk:1,load:'basket',at:2,mv:2}],['fig',{k:'villager',x:[1.06,.44],y:'g',dy:.03,h:.15,walk:1,dir:-1,load:'wood',at:2,m:['l2','l2e+1.6']}],['fig',{k:'peddler',x:[.3,.74],y:'g',h:.14,walk:1,at:2,mv:2}]],{far:'flat'})],
 ['In the country market they share out roe deer, noisily;','the official boats cross slowly.','麞','Roe deer, game sold in the market.',
  S('left','shore','day',[['stall',{x:.32,y:.97,ss:.34,z:'fg'}],['deer',{x:.46,y:.97,h:.11,antler:false,dir:-1,z:'fg'}],['fig',{k:'peddler',x:.57,y:.97,h:.24,dir:-1,say:['l1','l2'],z:'fg'}],['fig',{k:'villager',x:.68,y:.96,h:.23,dir:-1,say:['l1+.6','l2+.4'],z:'fg'}],['fig',{k:'farmer',x:.78,y:.97,h:.23,dir:-1,say:['l1+.3','l1e+.4'],z:'fg'}],['junk',{x:[1.08,.66],y:.62,s:.16,dir:-1,sail:1,at:2,m:['l2','l2e+2']}]],{far:'flat'})],
 ['Many travellers go to have their fortunes told;','the rustic old men all carry tortoise shells.','携龜','Carrying tortoise shells, for divination.',
  S('right','shore','day',[['banner',{x:.22,y:.56,fs:.15,pole:.38,char:'卜',z:'fg'}],['fig',{k:'diviner',x:.32,y:.95,h:.24,dir:1,z:'fg'}],['fig',{k:'scholar',x:.54,y:.95,h:.27,dir:-1,z:'fg',say:['l1','l1e']}],['fig',{k:'elder',x:[1.02,.7],y:'g',h:.24,dir:-1,walk:1,at:2,mv:2}],['turtle',{x:.64,y:.965,ss:.1,dir:-1,noscale:1,z:'fg',t:['l2e','end+2']}]],{far:'flat'})],
 ['At sunset the river and sky are still;','no one sings the songs of Chu.','楚辭','The songs of Chu, Qu Yuan’s poetry.',
  S('left','river','dusk',[['sun',{x:.7,y:[.42,.52],r:.035,mv:12,glint:1}],['boat',{x:[.32,1.12],y:.76,s:.14,fig:'fisher',m:['l2','l2e']}],['dark',{al:[0,.3],mv:2,z:'fg'}]],{far:'flat'})]
 ]},
{n:48, title:"荆州十首  其六",
 text:"太守王夫子，山東老俊髦。壯年聞猛烈，白首見雄豪。食雁君應厭，驅車我正勞。中書有安石，慎勿賦離騷。",
 about:'Jingzhou, sixth of ten: to the prefect Wang, an old warrior of Shandong.',
 c:[
 ['The prefect, Master Wang,','an old hero of Shandong.','',' ',
  S('right','room','day',[['screen',{x:.3,y:.82,s:.2}],['fig',{k:'warrior',x:.46,y:.84,h:.4,dir:1}],['desk',{x:.64,y:.88,s:.16,vase:false}]],{win:[.66,.14,.2,.26],cam:[[1,.5,.5],[1.3,.44,.6]]})],
 ['In his prime I heard of his fierceness;','white-haired, I see his heroic bearing.','',' ',
  S('left','field','day',[['fig',{k:'rider',x:[.08,.56],y:'g',h:.2,walk:1,at:1,mv:1,ghost:1,halo:.15}],['dust',{x:[0,.48],y:.9,w:.16,hh:.08,n:30,at:1,mv:1}],['fig',{k:'elder',x:.7,y:'g',h:.2,dir:-1,at:2}]],{bank:1})],
 ['You must be tired of eating geese;','I am weary from driving my cart.','食雁','Geese, a dish for officials; Wang was nicknamed for his love of them.',
  S('right','field','day',[['geese',{x:[.2,.62],y:.24,n:5,ss:.04,mv:1}],['chariot',{x:[-.24,.42],y:'g',h:.26,rider:'scholar',at:2,mv:2}],['dust',{x:[-.36,.24],y:.9,w:.2,hh:.08,n:24,at:2,mv:2}]],{bank:1})],
 ['In the Secretariat there is Anshi;','be careful not to write another “Encountering Sorrow”.','安石','Wang Anshi, then rising at court.',
  S('left','room','night',[['fig',{k:'sitter',x:.4,y:.8,h:.3,read:1,act:['lap','l2+.3']}],['lamps',{x:.6,x1:.64,y:.46,n:1}],['fig',{k:'quyuan',x:.7,y:.82,h:.34,dir:-1,ghost:1,halo:.2,at:2}]],{win:[.62,.14,.22,.28],view:'sky'})]
 ]},
{n:49, title:"荆州十首  其七",
 text:"殘臘多風雪，荆人重歲時。客心何草草，里巷自嬉嬉。爆竹驚鄰鬼，驅儺聚小兒。故人應念我，相望各天涯。",
 about:'Jingzhou, seventh of ten: the turn of the year, far from home.',
 c:[
 ['The last month of the year brings much wind and snow;','the people of Jing make much of the season.','殘臘','The end of the twelfth month.',
  S('right','field','day',[['snowcover',{}],['wall',{x:.56,y:'r',dy:.02,s:.12,noscale:1}],['fig',{k:'farmwife',x:[.74,.58],y:'g',dy:.01,h:.15,walk:1,dir:-1,mv:1}],['fig',{k:'villager',x:[-.08,.36],y:'g',h:.16,walk:1,load:'basket',at:2,mv:2}],['fig',{k:'villager',x:[-.14,.22],y:'g',dy:.02,h:.16,walk:1,load:'wood',at:2,m:['l2+.5','l2e+1.5']}]],{wx:'snow',wind:2,bank:1,fx:.56})],
 ['How unsettled the traveller’s heart!','The lanes are full of merrymaking.','嬉嬉','Merry, playful.',
  S('left','shore','night',[['hut',{x:.54,y:.5,s:.05}],['hut',{x:.62,y:.5,s:.045,seed:6}],['hut',{x:.72,y:.5,s:.05,seed:3}],['hut',{x:.8,y:.5,s:.04,seed:8}],['lamps',{x:.5,x1:.84,y:.46,n:8,at:2}],['fig',{k:'scholar',x:.28,y:'g',h:.19,dir:1}],['fig',{k:'child',x:[.86,.66],y:'g',dy:.02,h:.1,run:1,walk:1,dir:-1,at:2,mv:2}],['fig',{k:'child',x:[1.04,.78],y:'g',dy:.03,h:.1,run:1,walk:1,dir:-1,at:2,m:['l2+.4','l2e+1.4']}]],{wx:'snow'})],
 ['Firecrackers startle the neighbourhood ghosts;','the exorcism dance gathers the children.','驅儺','The Nuo exorcism, danced in masks at the New Year.',
  S('right','shore','night',[['firecrackers',{x:.28,y:.94,ss:.07,z:'fg'}],['say',{x:.25,y:.8,at:1}],['say',{x:.33,y:.76,t:['l1+.8','l2+.6']}],['fig',{k:'nuo',x:.52,y:'g',h:.2,at:2}],['fig',{k:'nuo',x:.68,y:'g',h:.19,dir:-1,at:2}],['fig',{k:'child',x:[1.02,.8],y:'g',h:.15,run:1,walk:1,dir:-1,at:2,mv:2}],['fig',{k:'child',x:[1.1,.88],y:'g',dy:.02,h:.14,run:1,walk:1,dir:-1,at:2,m:['l2+.5','l2e+1.5']}],['fig',{k:'child',x:[-.06,.42],y:'g',dy:.03,h:.13,run:1,walk:1,at:2,mv:2}]],{wx:'snow'})],
 ['My old friends must be thinking of me;','we look for each other, each at the edge of the sky.','',' ',
  S('left','river','night',[['clouds',{y:.4,n:3}],['fig',{k:'scholar',x:.78,y:.38,h:.13,dir:-1,ghost:1,halo:.18,z:'sky'}],['moon',{x:.52,y:[.5,.2],r:.05,mv:2}],['fig',{k:'scholar',x:.24,y:'g',h:.2,dir:1,z:'fg'}]],{far:'mtn',wx:'snow',wxt:[-2,'l2+1'],bank:1})]
 ]},
{n:50, title:"荆州十首  其八",
 text:"江水深成窟，潛魚大似犀。赤鱗如琥珀，老枕勝玻璃。上客舉雕俎，佳人摇翠篦。登庖更作器，何以免屠刲。",
 about:'Jingzhou, eighth of ten: a great fish from the river, served at a banquet.',
 c:[
 ['The river runs deep and forms caverns;','fish lurk there big as rhinoceroses.','',' ',
  S('right','river','day',[['eddy',{x:.5,y:.76,r:.1,n:5}],['fish',{y:.66,y1:.95,n:3}],['carp',{x:.5,y:.78,ss:.44,per:3,jump:.05,noscale:1,at:2}]],{far:'mtn'})],
 ['Red scales like amber;','old head-bones finer than glass.','',' ',
  S('left','room','day',[['meal',{x:.5,y:.92,s:.6}]],{win:[.66,.14,.2,.26],cam:[[1,.5,.5],[1.3,.44,.52]]})],
 ['The guest of honour raises the carved platter;','the beauty shakes her kingfisher comb.','翠篦','A comb set with kingfisher feathers.',
  S('right','room','dusk',[['meal',{x:.5,y:.9,s:.3}],['fig',{k:'official',x:.3,y:.86,h:.32,dir:1}],['fig',{k:'lady',x:.7,y:.86,h:.31,dir:-1,at:2,act:['fan','l2+1.2']}],['lamp2',{x:.12,y:.9,ss:.3}]],{win:[.4,.12,.2,.2]})],
 ['Served in the kitchen and made into utensils —','how could it escape the knife?','屠刲','Butchering, cutting up.',
  S('left','river','dusk',[['fish',{y:.76,y1:.95,n:5}],['boat',{x:[1.1,.56],y:.74,s:.18,fig:'fisher',dir:-1,at:2,mv:2}]],{far:'flat'})]
 ]},
{n:51, title:"荆州十首  其九",
 text:"北雁來南國，依依似旅人。縱橫遭折翼，感惻爲沾巾。平日誰能挹，高飛不可馴。故人持贈我，三嗅若爲珍。",
 about:'Jingzhou, ninth of ten: a wounded wild goose given to Su Shi by a friend.',
 c:[
 ['The northern geese come to the southern land,','lingering like travellers.','',' ',
  S('right','shore','dusk',[['geese',{x:[-.1,.5],y:[.16,.34],n:7,ss:.045,mv:1}],['sandbar',{x:.6,y:.62,s:.2}],['plant',{k:'reed',x:.7,y:.96,s:.14,z:'fg'}],['fig',{k:'scholar',x:[-.08,.3],y:'g',h:.18,dir:1,walk:1,at:2,mv:2}]],{far:'flat'})],
 ['Flying every which way, one broke a wing;','moved, I wet my kerchief with tears.','折翼','A broken wing.',
  S('left','field','dusk',[['geese',{x:[.9,.3],y:[.18,.3],n:6,ss:.04,dir:-1,mv:1}],['goosestand',{x:.56,y:.96,ss:.3,z:'fg'}],['fig',{k:'schweep',x:[1.04,.74],y:.97,h:.3,dir:-1,walk:1,z:'fg',at:2,mv:2}],['grass',{x0:0,x1:1,y:.98,n:40,hh:.1,autumn:1,z:'fg'}]],{bank:1})],
 ['On ordinary days, who could ever catch one?','Flying high, they cannot be tamed.','',' ',
  S('right','field','day',[['geese',{x:[.2,.44],y:.46,n:6,ss:.05,mv:1,t:[-1,'l2+.2']}],['geese',{x:[.44,.72],y:[.46,.1],n:6,ss:.05,t:['l1e-.3','end+2'],mv:2}],['fig',{k:'archer',x:.3,y:'g',h:.18,dir:1}]],{bank:1,far:'mtn'})],
 ['My old friend gave it to me;','I sniff it three times, as if it were a treasure.','三嗅','To sniff three times: from the Analects, when Confucius was offered a pheasant.',
  S('left','room','day',[['goosestand',{x:.5,y:.86,ss:.3}],['fig',{k:'youngsch',x:.66,y:.86,h:.32,dir:-1,act:['bow','l2+.3']}],['fig',{k:'official',x:[.12,.32],y:.86,h:.32,dir:1,walk:1,mv:1}]],{win:[.4,.12,.2,.2],cam:[[1,.5,.5],[1.3,.56,.66]]})]
 ]},
{n:52, title:"荆州十首  其一○",
 text:"柳門京國道，驅馬及春陽。野火燒枯草，東風動綠芒。北行連許鄧，南去極衡湘。楚境橫天下，懷王信弱王。",
 about:'Jingzhou, last of ten: setting out north in early spring along the old road to the capital.',
 c:[
 ['The Willow Gate, the road to the capital:','I drive my horse in the spring sun.','柳門','The Willow Gate of Jingzhou.',
  S('right','field','day',[['willow',{x:.24,y:'g',s:.3}],['wall',{x:.12,y:.72,s:.14,z:'sky'}],['sun',{x:.6,y:.2,r:.035}],['fig',{k:'rider',x:[-.12,.66],y:'g',dy:.01,h:.2,walk:1,at:2,mv:2}]],{bank:1})],
 ['Wildfires burn the dry grass;','the east wind stirs the green awns.','',' ',
  S('left','field','day',[['wildfire',{y:.93,x0:.42,x1:.96,hh:.07,n:20}],['grass',{x0:0,x1:.4,y:.98,n:36,hh:.1,wind:2.5,z:'fg'}],['plant',{k:'reed',x:.2,y:.97,s:.12,wind:2.5,z:'fg',at:2}],['plant',{k:'reed',x:.33,y:.98,s:.1,wind:2.5,z:'fg',t:['l2+.5','end+2']}]],{wind:2,bank:1})],
 ['Going north it joins Xu and Deng;','going south it reaches all the way to Heng and Xiang.','許鄧 · 衡湘','Places to the north (Henan) and south (Hunan).',
  S('right','field','day',[['path',{x:.36,y:.97,x1:.6,y1:.6,turns:4,sw:.06,fh:.03,fig:false}],['fig',{k:'rider',x:[.38,.54],y:[.95,.7],h:[.13,.07],walk:1,mv:1}],['fig',{k:'villager',x:[.62,.72],y:[.62,.94],h:[.05,.14],walk:1,load:'basket',at:2,mv:2}]],{far:'flat',bank:1,flat:1})],
 ['The land of Chu stretches across the world —','yet King Huai was truly a weak king.','',' ',
  S('left','field','dusk',[['chariot',{x:[-.24,.56],y:'g',h:.26,king:1,ghost:1,at:2,mv:2}]],{far:'flat',bank:1})]
 ]},
{n:53, title:"荆門惠泉",
 text:"泉源從高來，走下隨石脈。紛紛白沫亂，隠隠蒼崖坼。縈回成曲沼，清澈見肝膈。潀瀉爲長溪，奔駛蕩蛙蟈。初開不容椀，漸去已如帛。傳聞此山中，神物懶遭謫。不能致雷雨，灧灧吐寒碧。遂令山前人，千古灌稻麥。",
 about:'The Hui (Kindly) Spring at Jingmen, in the hills north of Jiangling, which watered the paddies below.',
 c:[
 ['The spring’s source comes from on high,','running down along the veins of rock.','',' ',
  S('right','valley','day',[['falls',{x:.5,y:.3,y1:.86,w:.014}],['pine',{x:.32,y:'r',dy:.02,s:.12,seed:531}]],{fx:.5,far:'mtn',cam:[[1.3,.5,.36],[1,.5,.5]],cm:['l2','l2e+2']})],
 ['Tumbling white foam in confusion;','faintly, the dark cliff is split.','',' ',
  S('left','mist','day',[['site',{v:'sheer',x:.5,y:1.06,ss:.82,at:2}],['mist',{y:.6,mh:.2,al:.6,drift:1}],['falls',{x:.48,y:.28,y1:.98,w:.02,z:'fg'}]],{})],
 ['It winds round into a curving pool,','so clear you could see your own heart.','肝膈','Liver and diaphragm: one’s innermost self.',
  S('right','shore','day',[['eddy',{x:.6,y:.74,r:.06,n:4}],['rock',{x:.16,y:'g',s:.14}],['fish',{y:.62,y1:.86,n:5,at:2}],['fig',{k:'scholar',x:[-.06,.34],y:'g',h:.18,dir:1,walk:1,at:2,mv:2}]],{far:'mtn'})],
 ['Pouring away it becomes a long stream,','rushing on, rocking the frogs.','蛙蟈','Frogs.',
  S('left','field','day',[['canal2',{hy:.56,vx:.42,near:[.34,.78],k:7,flow:44,bend:.08}],['frogs',{x:.27,y:.9,n:4,z:'fg',at:2}],['frogs',{x:.8,y:.9,n:3,z:'fg',t:['l2+.6','end+2']}],['plant',{k:'reed',x:.86,y:.9,s:.1}]],{bank:1,flat:1,far:'mtn',cam:[[1,.5,.5],[1.25,.46,.66]]})],
 ['At first it would not fill a bowl;','further on it is wide as a bolt of silk.','如帛','Like a bolt of white silk.',
  S('right','valley','day',[['falls',{x:.42,y:.42,y1:.88,w:.006,at:1}],['bowl',{x:.44,y:.93,ss:.08,z:'fg',at:1}],['falls',{x:.5,y:.2,y1:.94,w:.05,at:2}]],{fx:.5})],
 ['They say a divine creature in these hills,','too lazy, was banished here.','',' ',
  S('left','valley','dusk',[['mist',{y:.58,mh:.14,al:.8,drift:1}],['dragon',{x:[.46,.56],y:.49,ss:.24,ghost:1,z:'sky',at:2,mv:2}],['pine',{x:.26,y:'r',dy:.02,s:.1,seed:533}]],{fx:.5,far:'mtn'})],
 ['It cannot bring thunder and rain;','it just spills out its cold jade-green.','寒碧','Cold jade-green water.',
  S('right','gorge','day',[['clouds',{y:.2,n:4,dark:1,at:1}],['falls',{x:.13,y:.28,y1:.67,w:.026}],['eddy',{x:.2,y:.72,r:.05,n:4}],['sun',{x:.56,y:.22,r:.035,at:2}]],{far:'mtn'})],
 ['So the people before the mountain','for a thousand years have watered their rice and wheat.','',' ',
  S('left','field','day',[['paddies2',{hy:.58,vx:.62,rows:5}],['canal2',{gate:.15,open:.04,hy:.58,vx:.62,near:[.06,.36],flow:44,at:1}],['canal2',{gate:.15,open:.7,hy:.58,vx:.62,near:[.06,.36],flow:44,at:2}],['fig',{k:'farmer',x:.62,y:.97,h:.2,dir:-1,z:'fg',act:['work','l2+.4']}]],{far:'mtn',flat:1})]
 ]},
{n:54, title:"次韵答荆門張都官維見和惠泉詩",
 text:"楚人少井飲，地氣常不洩。蓄之爲惠泉，坌若有所折。泉源本無情，豈問濁與澈。貪愚彼二水，終古恥莫雪。只應所處然，遂使語異別。泉傍地平衍，泉上山嵽嵲。君子慎所居，此義安可缺。古人貴言贈，敢用況高節。不爲冬霜乾，肯畏夏日烈。泠泠但不已，海遠要當徹。",
 about:'Answering Zhang Wei of Jingmen, who had matched Su Shi’s Hui Spring poem, using the same rhymes.',
 c:[
 ['The people of Chu seldom drink from wells;','the earth’s breath is held in.','',' ',
  S('right','field','day',[['well',{x:.3,y:.99,s:.16,brick:1,z:'fg'}],['grass',{x0:.16,x1:.46,y:.99,n:30,hh:.1,autumn:1,z:'fg'}],['site',{v:'ganquan',x:.64,y:.9,ss:.3}],['mist',{y:.84,mh:.14,al:[0,1],mv:2}],['mist',{y:.74,mh:.08,al:[0,.8],mv:2}]],{bank:1})],
 ['Stored up, it became the Hui Spring,','bursting out as if something broke.','',' ',
  S('left','valley','day',[['falls',{x:.5,y:.4,y1:.88,w:.01,at:1}],['falls',{x:.5,y:.4,y1:.88,w:.03,at:2}],['mist',{y:.86,mh:.08,al:.8,at:2}]],{fx:.5})],
 ['A spring’s source has no feelings;','what does it care for muddy or clear?','',' ',
  S('right','river','day',[['waves',{y:.6,rows:2}],['fish',{y:.64,y1:.95,n:4}],['eddy',{x:.4,y:.8,r:.05,n:4}],['redmist',{y:.8,al:[0,.32],col:'y',mv:2}]],{far:'mtn',hz:.5})],
 ['Those two streams, “Greedy” and “Foolish”,','are shamed for ever without redress.','貪 · 愚','The Greed Spring and the Fool’s Stream, named after legends.',
  S('left','valley','dusk',[['falls',{x:.3,y:.5,y1:.88,w:.01}],['falls',{x:.7,y:.5,y1:.88,w:.01,at:2}],['inscribe',{x:.36,y:.56,text:'貪泉',cols:1,cs:.04,m:['l1','l1e']}],['inscribe',{x:.76,y:.56,text:'愚溪',cols:1,cs:.04,m:['l2','l2e'],t:['l2-.2','end+2']}]],{fx:.5})],
 ['It is only where they lie that makes them so,','and makes their names so different.','',' ',
  S('right','valley','day',[['falls',{x:.5,y:.36,y1:.86,w:.018}],['pine',{x:.3,y:'r',dy:.02,s:.12,seed:541}],['inscribe',{x:.6,y:.44,text:'惠泉',cols:1,cs:.045,m:['l2','l2e'],t:['l2-.2','end+2']}]],{fx:.5})],
 ['Beside the spring the ground is level;','above the spring the mountain is steep.','嵽嵲','Steep and high.',
  S('left','field','day',[['site',{v:'sheer',x:.56,y:.84,ss:.56}],['falls',{x:.54,y:.36,y1:.86,w:.016}],['eddy',{x:.54,y:.9,r:.05,n:3}],['fig',{k:'scholar',x:.3,y:'g',h:.16,dir:1}]],{bank:1,flat:1,far:'mtn',cam:[[1.3,.42,.75],[1,.5,.5]],cm:['l2','l2e+2']})],
 ['The gentleman takes care where he lives;','how could this lesson be missed?','',' ',
  S('right','valley','day',[['hut',{x:.56,y:'g',dy:-.02,s:.2,seed:4}],['pine',{x:.71,y:'g',s:.2,seed:542}],['falls',{x:.3,y:.5,y1:.86,w:.01}],['fig',{k:'scholar',x:[.14,.42],y:'g',h:.2,dir:1,walk:1,mv:1,at:1}],['fig',{k:'scholar',x:.42,y:'g',h:.2,dir:-1,at:2,act:['point','l2+.6']}]],{fx:.32,bank:1})],
 ['The ancients valued the gift of words;','I dare use them to praise lofty integrity.','',' ',
  S('left','room','day',[['fig',{k:'sitter',x:.42,y:.8,h:.3,read:1}],['scrolls',{x:.26,y:.82,s:.12}],['fig',{k:'page',x:[1.06,.68],y:.82,h:.24,dir:-1,walk:1,at:2,mv:2}]],{win:[.6,.14,.24,.3]})],
 ['It does not dry up in winter frost,','nor fear the fierce summer sun.','',' ',
  S('right','valley','day',[['falls',{x:.5,y:.4,y1:.88,w:.016}],['snowcover',{at:1}],['leaves',{kind:'snow',n:40,wind:.5,at:1}],['sun',{x:.72,y:.2,r:.045,at:2}]],{fx:.5})],
 ['Clear and cool, it never stops;','far as the sea is, it must get there.','泠泠','Clear and cool.',
  S('left','river','day',[['waves',{y:.7,rows:4}],['birds',{x:[.3,.9],y:.3,n:4}]],{far:'flat',cam:[[1.3,.44,.7],[1,.5,.5]],cm:['l2','l2e+2']})]
 ]}
);
