'use strict';
// Su Shi, Nos. 98–110. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:98, title:"郿塢",
 text:"衣中甲厚行何懼，塢裏金多退足憑。畢竟英雄誰得似，臍脂自照不須燈。",
 about:'Meiwu, the fortress where the usurper Dong Zhuo (d. 192) hoarded gold for his old age. When he was killed, a wick was set in his navel and his fat burned for days.',
 c:[
 ['Thick armour under his robe — what had he to fear on the road?','Gold in plenty in the fortress to fall back on.','',' ',
  S('right','valley','dusk',[['wall',{x:.66,y:.53,s:.07,seed:9,z:'sky'}],['army',{x:[-.15,.28],y:'g',dy:.02,h:.2,n:4,mv:1}],['chariot',{x:[-.05,.5],y:'g',h:.32,rider:'official',mv:1}]],{fx:.25,bank:1,cam:[[1,.5,.5],[1.3,.58,.5]]})],
 ['In the end, what hero was ever like him?','The fat in his navel lit itself — no need of a lamp.','',' ',
  S('left','valley','night',[['wall',{x:.6,y:.53,s:.08,seed:9,z:'sky'}],['fig',{k:'sleeper',x:.52,y:.96,h:.16,z:'fg',noscale:1}],['wildfire',{y:.87,x0:.51,x1:.55,hh:.045,n:4,smoke:0,wind:.3,at:2}],['fig',{k:'warrior',x:.8,y:'g',h:.18,dir:-1}],['crows',{x:.55,y:.3,n:6}]],{fx:.3,bank:1})]
 ]},
{n:99, title:"磻溪石",
 text:"墨突不暇黔，孔席未嘗暖。安知渭上叟，跪石留雙骭。一朝嬰世故，辛苦平多難。亦欲就安眠，旅人譏客懶。",
 about:'The rock at Panxi where Lü Shang, the old fisherman, knelt to fish until King Wen of Zhou found him — the marks of his knees were said to remain.',
 c:[
 ['Mozi’s chimney never had time to blacken;','Confucius’ mat was never warm.','',' ',
  S('right','field','day',[['hut',{x:.12,y:'g',s:.32,seed:5}],['fig',{k:'elder',x:[.26,.68],y:'g',h:.22,walk:1,mv:1}],['fig',{k:'scholar',x:[.16,.58],y:'g',dy:.01,h:.22,walk:1,mv:2}]],{bank:1})],
 ['Who would have known the old man on the Wei','knelt on this rock and left the marks of his shins?','渭上叟','Lü Shang, Taigong Wang.',
  S('left','shore','day',[['boulder',{x:.5,y:.99,s:.3,z:'fg'}],['fig',{k:'sitter',v:3,x:.5,y:.86,h:.3,dir:1,z:'fg',ghost:1,halo:.16,at:1}],['rod',{x:.55,y:.74,x1:.86,y1:.42,wy:.88,z:'fg',at:1}],['fig',{k:'scholar',x:[1.08,.74],y:'g',h:.26,dir:-1,walk:1,mv:2,at:2}]],{far:'mtn',bankY:.97})],
 ['One morning he was caught up in the world’s affairs,','and toiled to put down a host of troubles.','',' ',
  S('right','field','day',[['chariot',{x:[0,.5],y:'g',h:.32,rider:'elder',mv:1}],['army',{x:[-.3,.2],y:'g',dy:.01,h:.2,n:8,mv:2,at:2}]],{bank:1})],
 ['I too would like to lie down and sleep;','but travellers mock the lazy guest.','',' ',
  S('left','field','day',[['tree',{x:.7,y:'g',s:.36,seed:991}],['fig',{k:'horse',x:.86,y:'g',h:.22,dir:-1}],['fig',{k:'sitter',x:.66,y:'g',h:.22,dir:-1}],['fig',{k:'villager',x:[-.05,.36],y:'g',h:.24,walk:1,load:'wood',mv:2,say:['l2+1','end']}],['fig',{k:'villager',x:[-.15,.25],y:'g',dy:.01,h:.24,walk:1,mv:2,say:['l2+1.6','end']}]],{bank:1})]
 ]},
{n:100, title:"石鼻城",
 text:"平時戰國今無在，陌上征夫自不閑。北客初來試新險，蜀人從此送殘山。獨穿暗月朦朧裏，愁渡奔河蒼茫間。漸入西南風景變，道邊修竹水潺潺。",
 about:'Shibi Fort, a mountain stronghold on the road from Fengxiang toward Shu; Su Shi passed it by night on his way to Baoji.',
 c:[
 ['The warring states of old are gone;','on the roads the travelling men are never idle.','',' ',
  S('right','valley','day',[['wall',{x:.56,y:.5,s:.06,seed:4,z:'sky'}],['cavalry',{x:[.3,.5],y:.4,h:.07,n:5,ghost:1,halo:.15,z:'sky',noscale:1,mv:1,at:1}],['fig',{k:'villager',x:[-.05,.4],y:'g',h:.2,walk:1,load:'pole',mv:2,at:2}],['fig',{k:'rider',x:[1.05,.64],y:'g',dy:.01,h:.2,walk:1,dir:-1,mv:2,at:2}],['fig',{k:'villager',x:[-.2,.2],y:'g',dy:-.01,h:.2,walk:1,load:'basket',mv:2,at:2}]],{fx:.2,bank:1})],
 ['The northern guest tries the new dangers for the first time;','from here the men of Shu see off the last of the hills.','',' ',
  S('left','gorge','day',[['logbridge',{x:.08,x1:.92,y:.8}],['fig',{k:'rider',x:[.14,.46],y:.8,h:.16,walk:1,mv:1}],['fig',{k:'villager',x:[1.04,.74],y:.8,h:.16,dir:-1,walk:1,load:'basket',mv:2,at:2}]],{})],
 ['Alone I pass through the hazy dark of the moon,','sadly crossing the rushing river in the grey expanse.','',' ',
  S('right','river','night',[['moon',{x:.62,y:.22,r:.04}],['clouds',{y:.2,n:4,dark:1}],['mist',{y:.22,mh:.08,al:.7}],['mist',{y:.6,mh:.12,al:.6}],['rapids',{y:.76,n:7,at:2}],['fig',{k:'rider',x:[-.08,.16],y:'g',h:.2,walk:1,mv:1,at:1}],['raft',{x:[.16,.5],y:.84,s:.2,mv:2,at:2}],['fig',{k:'rider',x:[.16,.5],y:.81,h:.16,mv:2,at:2,noscale:1}]],{far:'mtn',bank:1})],
 ['Little by little, entering the south-west, the scenery changes:','tall bamboo by the road, water murmuring.','',' ',
  S('left','valley','day',[['falls',{x:.8,y:.5,y1:.76,w:.012,at:2}],['bamboo',{x:.6,y:.99,s:.4,z:'fg',at:2}],['bamboo',{x:.94,y:.99,s:.3,z:'fg',at:2}],['fig',{k:'rider',x:[.16,.44],y:'g',h:.28,walk:1,mv:12}]],{fx:.8,bank:1})]
 ]},
{n:101, title:"次韵子由岐下詩 北亭",
 text:"誰人築短牆，橫絕擁吾堂。不作新亭檻，幽花爲誰香。",
 about:QX('the north pavilion.'),
 c:[
 ['Who built the low wall','that runs across and hugs my hall?','',' ',
  S('right','field','day',[['tree',{x:.1,y:.86,s:.24,seed:1011}],['temple',{x:.36,y:.84,s:.26}],['gatehouse',{x:.62,y:.95,s:.3,z:'fg'}]],{bank:1,flat:1,cam:[[1.3,.6,.72],[1,.5,.5]],cm:['l2','l2e+2']})],
 ['If I do not put up a new railing,','for whom will the hidden flowers be fragrant?','',' ',
  S('left','field','day',[['pavilion',{x:.58,y:.88,s:.22}],['rail',{x:.58,y:.9,s:.1,n:3,wood:1,t:['l1+.8','end+2']}],['plant',{k:'daylily',x:.3,y:.97,s:.2,z:'fg',at:2}],['flowers',{x:.84,y:.95,n:6,red:true,z:'fg',at:2}],['butterflies',{x:.34,y:.8,n:2,ss:.025,at:2}],['fig',{k:'scholar',x:.42,y:'g',h:.14,dir:-1}]],{bank:1,flat:1})]
 ]},
{n:102, title:"次韵子由岐下詩 橫池",
 text:"明月入我池，皎皎鋪紵縞。何日變成緇，太玄吾懶草。",
 about:QX('the long pond.'),
 c:[
 ['The bright moon comes into my pond,','spreading white like hemp and silk.','',' ',
  S('right','shore','night',[['moon',{x:.62,y:[.4,.18],r:.05,glint:1,mv:1}],['mist',{y:.62,mh:.12,al:[0,.6],m:['l2','l2+1.8']}],['pav',{x:.3,y:.5,s:.08}],['willow',{x:.1,y:'g',s:.3}],['taihu',{x:.24,y:.97,s:.12,z:'fg'}]],{far:'none',hz:.5,bankY:.92})],
 ['When will it turn to black?','I am too lazy to draft a Great Mystery.','太玄','Yang Xiong’s “Great Mystery”; his friends teased him that it would stay as white as his unwritten paper.',
  S('left','room','night',[['beam',{x:.62,x1:.86,al:.26}],['desk',{x:.74,y:.9,s:.2,vase:false}],['bed',{x:.38,y:.86,s:.34}]],{win:[.64,.12,.18,.24],view:'sky',cols:[.03,.97],floor:1,wall:1,cam:[[1.3,.7,.62],[1.3,.38,.62]]})]
 ]},
{n:103, title:"次韵子由岐下詩 短橋",
 text:"誰能鋪白簟，永日卧朱橋。樹影欄邊轉，波光版底摇。",
 about:QX('the short bridge.'),
 c:[
 ['Who would spread a white mat','and lie all day on the red bridge?','',' ',
  S('right','river','day',[['knoll',{x:.02,y:.9,s:.3}],['knoll',{x:.98,y:.9,s:.3}],['willow',{x:.1,y:.82,s:.26}],['flatbridge',{x:.5,y:.9,s:.38}],['fig',{k:'sleeper',x:.44,y:.82,h:.18,at:2}]],{far:'mtn',hz:.56})],
 ['Tree shadows turn beside the railing;','the light of the waves sways beneath the boards.','',' ',
  S('left','river','day',[['sun',{x:[.3,.5],y:.2,r:.04,glint:1,mv:1}],['knoll',{x:.02,y:.9,s:.3}],['knoll',{x:.98,y:.9,s:.3}],['tree',{x:.86,y:.8,s:.3,seed:1031}],['flatbridge',{x:.5,y:.9,s:.38}],['fig',{k:'sleeper',x:.44,y:.82,h:.18}],['waves',{y:.92,rows:2,at:2}]],{far:'mtn',hz:.56})]
 ]},
{n:104, title:"次韵子由岐下詩 軒窗",
 text:"東鄰多白楊，夜作雨聲急。窗下獨無眠，秋蟲見燈入。",
 about:QX('the window.'),
 c:[
 ['The eastern neighbour has many white poplars;','at night they sound like rushing rain.','',' ',
  S('right','field','dusk',[['tree',{x:.36,y:.84,s:.34,seed:1041,lean:.15}],['tree',{x:.5,y:.84,s:.4,seed:1042,lean:.12}],['tree',{x:.64,y:.84,s:.32,seed:1043,lean:.18}],['gatehouse',{x:.5,y:.95,s:.26,z:'fg'}],['leaves',{kind:'leaf',n:22,wind:3,at:2}],['dark',{al:[0,.45],m:['l2','l2+1.8'],z:'fg'}]],{bank:1,flat:1,wind:3})],
 ['Under the window I alone lie sleepless;','an autumn insect sees the lamp and comes in.','',' ',
  S('left','room','night',[['lamp2',{x:.42,y:.9,ss:.36}],['fig',{k:'sitter',x:.7,y:.88,h:.3,dir:-1}],['butterflies',{x:[.7,.44],y:[.26,.5],n:1,ss:.03,mv:2,at:2}]],{win:[.6,.12,.2,.26],view:'sky',cols:[.03,.97],floor:1,wall:1})]
 ]},
{n:105, title:"次韵子由岐下詩 曲檻",
 text:"流水照朱欄，浮萍亂明鑑。誰見檻上人，無言觀物泛。",
 about:QX('the winding balustrade.'),
 c:[
 ['Flowing water reflects the red balustrade;','floating duckweed muddles the bright mirror.','',' ',
  S('right','river','day',[['sun',{x:.56,y:.2,r:.04,glint:1}],['waves',{y:.58,rows:2,at:2}],['weed',{y:.6,y1:.98,n:90,at:2}],['knoll',{x:.02,y:.9,s:.3}],['willow',{x:.1,y:.82,s:.26}],['flatbridge',{x:.46,y:.9,s:.34,near:1}]],{far:'none',hz:.56})],
 ['Who sees the man at the railing,','silently watching things drift?','',' ',
  S('left','river','day',[['weed',{y:.62,y1:.98,n:26}],['fig',{k:'scholar',x:.6,y:.84,h:.36,dir:1}],['flatbridge',{x:.5,y:.94,s:.6}],['boat',{x:[1.1,.82],y:.76,s:.16,fig:'none',dir:-1,mv:2,at:2}],['leaves',{kind:'leaf',n:8,wind:1,at:2}]],{far:'none',hz:.56})]
 ]},
{n:106, title:"次韵子由岐下詩 雙池",
 text:"汧流入城郭，亹亹渡千家。不見雙池水，長漂十里花。",
 about:QX('the twin ponds, fed by the Qian.'),
 c:[
 ['The Qian flows into the city,','on and on, past a thousand houses.','',' ',
  S('right','field','day',[['canal2',{hy:.56,vx:.46,near:[.2,.66],k:7,flow:30}],['wall',{x:.46,y:.565,s:.07}],['hut',{x:.06,y:.95,s:.16,seed:3}],['hut',{x:.22,y:.74,s:.09,seed:5}],['hut',{x:.11,y:.7,s:.08,seed:9}],['hut',{x:.33,y:.64,s:.05,seed:7}],['hut',{x:.26,y:.61,s:.04,seed:2}],['willow',{x:.16,y:.86,s:.14}],['hut',{x:.88,y:.93,s:.15,seed:4}],['hut',{x:.7,y:.73,s:.09,seed:6}],['hut',{x:.82,y:.69,s:.08,seed:10}],['hut',{x:.58,y:.64,s:.05,seed:8}],['hut',{x:.66,y:.61,s:.04,seed:12}]],{bank:1,flat:1,far:'hills',cam:[[1.3,.46,.62],[1,.5,.5]],cm:['l2','l2e+2']})],
 ['Never seeing the water of the twin ponds,','it carries flowers on for ten li.','',' ',
  S('left','field','day',[['canal2',{hy:.56,vx:.64,near:[.24,.7],k:7,flow:30,bend:.06}],['fruit',{x:.16,y:.94,s:.26,flower:1,col:[236,150,160],n:90,bare:1}],['fruit',{x:.86,y:.92,s:.22,flower:1,col:[236,150,160],n:80,bare:1,seed:140}],['fruit',{x:.5,y:.66,s:.08,flower:1,col:[236,150,160],n:40,bare:1,seed:141}],['leaves',{kind:'red',n:40,wind:1,at:2}]],{bank:1,flat:1,far:'mtn'})]
 ]},
{n:107, title:"次韵子由岐下詩 荷葉",
 text:"田田抗朝陽，節節卧春水。平鋪亂萍葉，屢動報魚子。",
 about:QX('the lotus leaves.'),
 c:[
 ['Round and round, they hold up against the morning sun;','joint by joint, the stems lie in the spring water.','田田','Round and plentiful, as lotus leaves on a pond.',
  S('right','river','dawn',[['sun',{x:.72,y:[.5,.3],r:.04,mv:1}],['lotus',{x0:0,x1:1,y:.76,n:26}]],{far:'flat',cam:[[1,.5,.5],[1.3,.5,.78]]})],
 ['Spread flat among the tangled duckweed,','they keep stirring — the little fish give them away.','',' ',
  S('left','river','day',[['lotus',{x0:.1,x1:1,y:.66,n:26}],['weed',{y:.64,y1:.98,n:30}],['eddy',{x:.42,y:.78,r:.05,n:4,at:2}],['eddy',{x:.74,y:.74,r:.045,n:4,t:['l2+.8','end+2']}],['eddy',{x:.58,y:.86,r:.04,n:3,t:['l2+1.4','end+2']}],['fish',{y:.84,y1:.97,n:6,at:2}]],{far:'none',hz:.6})]
 ]},
{n:108, title:"次韵子由岐下詩 魚",
 text:"湖上移魚子，初生不畏人。自從識鈎餌，欲見更無因。",
 about:QX('the fish.'),
 c:[
 ['Fry moved into the lake,','newly hatched, are not afraid of men.','',' ',
  S('right','shore','day',[['fish',{y:.8,y1:.93,n:12,t:['l1+.5','end+2']}],['fig',{k:'scholar',x:.3,y:'g',h:.26,dir:1}],['fig',{k:'child',x:[.36,.5],y:'g',h:.16,dir:1,walk:1,mv:2,act:['wave','l2e']}]],{far:'mtn',bankY:.97})],
 ['Once they have learned about hook and bait,','there is no more chance of seeing them.','',' ',
  S('left','shore','day',[['fish',{y:.78,y1:.92,n:8,at:1}],['eddy',{x:.3,y:.86,r:.03,n:3,at:1}],['boulder',{x:.66,y:.99,s:.26,z:'fg'}],['fig',{k:'sitter',x:.66,y:.87,h:.26,dir:-1,z:'fg'}],['rod',{x:.61,y:.76,x1:.3,y1:.46,wy:.9,z:'fg'}]],{far:'mtn',bankY:.97})]
 ]},
{n:109, title:"次韵子由岐下詩 牡丹",
 text:"花好長患稀，花多信佳否。未有四十枝，枝枝大如斗。",
 about:QX('the peonies.'),
 c:[
 ['Fine flowers are always too few;','are many flowers really better?','',' ',
  S('right','field','day',[['peony',{x:.36,y:.98,s:.3,n:3,z:'fg',at:1}],['peony',{x:.36,y:.98,s:.4,n:9,z:'fg',at:2}],['fig',{k:'scholar',x:.62,y:'g',h:.42,dir:-1}]],{bank:1})],
 ['There are not forty stems yet,','but every one is the size of a peck measure.','',' ',
  S('left','field','day',[['peony',{x:.36,y:.99,s:.36,n:6,z:'fg'}],['peony',{x:.72,y:.97,s:.28,n:4,seed:133,col:[236,200,210]}]],{bank:1,cam:[[1,.5,.5],[1.3,.4,.8]]})]
 ]},
{n:110, title:"次韵子由岐下詩 桃花",
 text:"爭開不待葉，密綴欲無條。傍沼人窺鑑，驚魚水濺橋。",
 about:QX('the peach blossom.'),
 c:[
 ['They race to open without waiting for leaves,','strung so thick the twigs can hardly be seen.','',' ',
  S('right','field','day',[['fruit',{x:.46,y:.99,s:.44,flower:1,col:[236,150,160],n:30,bare:1,z:'fg',at:1}],['fruit',{x:.46,y:.99,s:.44,flower:1,col:[236,150,160],n:220,bare:1,z:'fg',at:2}]],{bank:1})],
 ['People by the pool peer into its mirror;','startled fish splash water onto the bridge.','',' ',
  S('left','river','day',[['knoll',{x:.02,y:.94,s:.3}],['knoll',{x:.98,y:.94,s:.3}],['fruit',{x:.9,y:.86,s:.3,flower:1,col:[236,150,160],n:100,bare:1}],['carp',{x:.66,y:.99,ss:.18,per:3,dir:-1,jump:.2,at:2}],['fig',{k:'girl',x:.44,y:.84,h:.2,dir:1,act:['wave','l2+.8']}],['fig',{k:'lady',x:.54,y:.84,h:.26,dir:-1}],['flatbridge',{x:.5,y:.94,s:.46}],['eddy',{x:.64,y:.97,r:.04,n:4,at:2}]],{far:'none',hz:.56})]
 ]}
);
