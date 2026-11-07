'use strict';
// Su Shi, Nos. 98–110. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:98, title:"郿塢",
 text:"衣中甲厚行何懼，塢裏金多退足憑。畢竟英雄誰得似，臍脂自照不須燈。",
 about:'Meiwu, the fortress where the usurper Dong Zhuo (d. 192) hoarded gold for his old age. When he was killed, a wick was set in his navel and his fat burned for days.',
 c:[
 ['Thick armour under his robe — what had he to fear on the road?','Gold in plenty in the fortress to fall back on.','',' ',
  S('right','valley','dusk',[['wall',{x:.6,y:'r',dy:.03,s:.24,seed:9}],['fig',{k:'warrior',x:.3,y:'g',h:.5,big:1}]],{fx:.6,bank:1})],
 ['In the end, what hero was ever like him?','The fat in his navel lit itself — no need of a lamp.','',' ',
  S('left','valley','night',[['wall',{x:.5,y:'r',dy:.03,s:.22,seed:9}],['lamps',{x:.5,x1:.52,y:.8,n:1}],['crows',{x:.5,y:.3,n:6}]],{fx:.5,bank:1})]
 ]},
{n:99, title:"磻溪石",
 text:"墨突不暇黔，孔席未嘗暖。安知渭上叟，跪石留雙骭。一朝嬰世故，辛苦平多難。亦欲就安眠，旅人譏客懶。",
 about:'The rock at Panxi where Lü Shang, the old fisherman, knelt to fish until King Wen of Zhou found him — the marks of his knees were said to remain.',
 c:[
 ['Mozi’s chimney never had time to blacken;','Confucius’ mat was never warm.','',' ',
  S('right','field','day',[['fig',{k:'elder',x:[0,.4],y:'g',h:.4,walk:1,m:[0,12]}],['fig',{k:'scholar',x:[-.1,.28],y:'g',h:.4,walk:1,m:[.5,12.5]}]],{bank:1})],
 ['Who would have known the old man on the Wei','knelt on this rock and left the marks of his shins?','渭上叟','Lü Shang, Taigong Wang.',
  S('left','shore','day',[['boulder',{x:.3,y:.99,s:.2,z:'fg'}],['fig',{k:'sitter',x:.3,y:.88,h:.34,dir:1,z:'fg'}],['rod',{x:.36,y:.77,x1:.72,y1:.44,wy:.9,z:'fg'}]],{far:'mtn',bankY:.97})],
 ['One morning he was caught up in the world’s affairs,','and toiled to put down a host of troubles.','',' ',
  S('right','field','day',[['chariot',{x:[.1,.5],y:'g',h:.34,m:[0,12]}],['army',{x:[-.2,.24],y:'g',h:.24,n:6,m:[0,12]}]],{bank:1})],
 ['I too would like to lie down and sleep;','but travellers mock the lazy guest.','',' ',
  S('left','field','day',[['tree',{x:.62,y:'g',s:.36,seed:991}],['fig',{k:'sitter',x:.6,y:'g',h:.34,dir:-1}],['fig',{k:'villager',x:[0,.36],y:'g',h:.36,walk:1,say:[5,12],m:[0,8]}]],{bank:1})]
 ]},
{n:100, title:"石鼻城",
 text:"平時戰國今無在，陌上征夫自不閑。北客初來試新險，蜀人從此送殘山。獨穿暗月朦朧裏，愁渡奔河蒼茫間。漸入西南風景變，道邊修竹水潺潺。",
 about:'Shibi Fort, a mountain stronghold on the road from Fengxiang toward Shu; Su Shi passed it by night on his way to Baoji.',
 c:[
 ['The warring states of old are gone;','on the roads the travelling men are never idle.','',' ',
  S('right','valley','day',[['wall',{x:.62,y:'r',dy:.03,s:.2,seed:4}],['fig',{k:'villager',x:[0,.36],y:'g',h:.38,walk:1,load:'pole',m:[0,12]}]],{fx:.62,bank:1})],
 ['The northern guest tries the new dangers for the first time;','from here the men of Shu see off the last of the hills.','',' ',
  S('left','gorge','day',[['logbridge',{x:.34,x1:.88,y:.6}],['fig',{k:'rider',x:[.4,.7],y:.6,h:.18,walk:1,m:[0,12]}]],{})],
 ['Alone I pass through the hazy dark of the moon,','sadly crossing the rushing river in the grey expanse.','',' ',
  S('right','river','night',[['moon',{x:.7,y:.24,r:.04}],['clouds',{y:.24,n:4}],['rapids',{y:.82,n:7}],['fig',{k:'rider',x:[.2,.5],y:'g',h:.3,walk:1,m:[0,12]}]],{far:'mtn',bank:1})],
 ['Little by little, entering the south-west, the scenery changes:','tall bamboo by the road, water murmuring.','',' ',
  S('left','valley','day',[['falls',{x:.56,y:.6,y1:.9,w:.015}],['bamboo',{x:.72,y:.99,s:.4,z:'fg'}],['bamboo',{x:.88,y:.99,s:.32,z:'fg'}],['fig',{k:'rider',x:[.22,.48],y:'g',h:.32,walk:1,m:[0,12]}]],{fx:.56,bank:1})]
 ]},
{n:101, title:"次韵子由岐下詩 北亭",
 text:"誰人築短牆，橫絕擁吾堂。不作新亭檻，幽花爲誰香。",
 about:QX('the north pavilion.'),
 c:[
 ['Who built the low wall','that runs across and hugs my hall?','',' ',
  S('right','field','day',[['hut',{x:.58,y:.8,s:.2,z:'sky'}],['gatehouse',{x:.5,y:.94,s:.22}]],{bank:1})],
 ['If I do not put up a new railing,','for whom will the hidden flowers be fragrant?','',' ',
  S('left','field','day',[['gatehouse',{x:.62,y:.88,s:.2}],['flowers',{x:.3,y:.97,n:6}],['flowers',{x:.44,y:.98,n:4}],['rail',{x:.74,y:1.01,s:.24,n:2,wood:1,z:'fg'}]],{bank:1})]
 ]},
{n:102, title:"次韵子由岐下詩 橫池",
 text:"明月入我池，皎皎鋪紵縞。何日變成緇，太玄吾懶草。",
 about:QX('the long pond.'),
 c:[
 ['The bright moon comes into my pond,','spreading white like hemp and silk.','',' ',
  S('right','river','night',[['moon',{x:.7,y:.2,r:.05,glint:1}],['reflect',{x:.7,y:.72}],['willow',{x:.12,y:'g',s:.32,z:'fg'}]],{far:'flat',hz:.6,bank:1})],
 ['When will it turn to black?','I am too lazy to draft a Great Mystery.','太玄','Yang Xiong’s “Great Mystery”; his friends teased him that it would stay as white as his unwritten paper.',
  S('left','room','night',[['desk',{x:.46,y:.9,s:.2,vase:false}],['bed',{x:.76,y:.86,s:.36}]],{win:[.14,.12,.16,.22],view:'sky',cols:[.03,.97],floor:1,wall:1})]
 ]},
{n:103, title:"次韵子由岐下詩 短橋",
 text:"誰能鋪白簟，永日卧朱橋。樹影欄邊轉，波光版底摇。",
 about:QX('the short bridge.'),
 c:[
 ['Who would spread a white mat','and lie all day on the red bridge?','',' ',
  S('right','river','day',[['flatbridge',{x:.5,y:.82,s:.3}],['fig',{k:'sleeper',x:.5,y:.75,h:.16}]],{far:'mtn',hz:.6})],
 ['Tree shadows turn beside the railing;','the light of the waves sways beneath the boards.','',' ',
  S('left','river','day',[['tree',{x:.82,y:'g',s:.34,seed:1031}],['flatbridge',{x:.44,y:.84,s:.32}],['waves',{y:.94,rows:2}]],{far:'none',hz:.6,bank:1})]
 ]},
{n:104, title:"次韵子由岐下詩 軒窗",
 text:"東鄰多白楊，夜作雨聲急。窗下獨無眠，秋蟲見燈入。",
 about:QX('the window.'),
 c:[
 ['The eastern neighbour has many white poplars;','at night they sound like rushing rain.','',' ',
  S('right','field','night',[['tree',{x:.4,y:'g',s:.36,seed:1041}],['tree',{x:.62,y:'g',s:.32,seed:1042}],['leaves',{kind:'leaf',n:16,wind:2}]],{bank:1,wind:2})],
 ['Under the window I alone lie sleepless;','an autumn insect sees the lamp and comes in.','',' ',
  S('left','room','night',[['lamp2',{x:.44,y:.9,ss:.36}],['fig',{k:'sitter',x:.7,y:.88,h:.4,dir:-1}],['leaves',{kind:'leaf',n:3,wind:1}]],{win:[.14,.12,.2,.28],view:'sky',cols:[.03,.97],floor:1,wall:1})]
 ]},
{n:105, title:"次韵子由岐下詩 曲檻",
 text:"流水照朱欄，浮萍亂明鑑。誰見檻上人，無言觀物泛。",
 about:QX('the winding balustrade.'),
 c:[
 ['Flowing water reflects the red balustrade;','floating duckweed muddles the bright mirror.','',' ',
  S('right','river','day',[['flatbridge',{x:.4,y:.8,s:.34}],['weed',{y:.86,y1:.98,n:22}]],{far:'none',hz:.6})],
 ['Who sees the man at the railing,','silently watching things drift?','',' ',
  S('left','river','day',[['weed',{y:.86,y1:.98,n:18}],['fig',{k:'scholar',x:.58,y:.94,h:.6,dir:-1}],['rail',{x:.58,y:1.01,s:.44,wood:1,z:'fg'}]],{far:'flat',hz:.56})]
 ]},
{n:106, title:"次韵子由岐下詩 雙池",
 text:"汧流入城郭，亹亹渡千家。不見雙池水，長漂十里花。",
 about:QX('the twin ponds, fed by the Qian.'),
 c:[
 ['The Qian flows into the city,','on and on, past a thousand houses.','',' ',
  S('right','town','day',[['canal2',{hy:.62,vx:.6,near:[0,.6],k:7,flow:30}],['site',{v:'village',x:.82,y:.66,ss:.26,z:'sky'}]],{tx:.8,far:'none',hz:.62})],
 ['Never seeing the water of the twin ponds,','it carries flowers on for ten li.','',' ',
  S('left','river','day',[['leaves',{kind:'petal',n:30,wind:1}],['tree',{x:.84,y:'g',s:.3,blossom:1,seed:1061}],['waves',{y:.88,rows:2}]],{far:'mtn',bank:1})]
 ]},
{n:107, title:"次韵子由岐下詩 荷葉",
 text:"田田抗朝陽，節節卧春水。平鋪亂萍葉，屢動報魚子。",
 about:QX('the lotus leaves.'),
 c:[
 ['Round and round, they hold up against the morning sun;','joint by joint, the stems lie in the spring water.','田田','Round and plentiful, as lotus leaves on a pond.',
  S('right','river','dawn',[['sun',{x:.72,y:.3,r:.04}],['lotus',{x0:0,x1:1,y:.76,n:26}]],{far:'flat'})],
 ['Spread flat among the tangled duckweed,','they keep stirring — the little fish give them away.','',' ',
  S('left','river','day',[['lotus',{x0:0,x1:1,y:.8,n:20}],['weed',{y:.84,y1:.98,n:14}],['fish',{y:.86,y1:.98,n:5}]],{far:'none',hz:.6})]
 ]},
{n:108, title:"次韵子由岐下詩 魚",
 text:"湖上移魚子，初生不畏人。自從識鈎餌，欲見更無因。",
 about:QX('the fish.'),
 c:[
 ['Fry moved into the lake,','newly hatched, are not afraid of men.','',' ',
  S('right','shore','day',[['fish',{y:.84,y1:.97,n:10}],['fig',{k:'child',x:.3,y:'g',h:.26,dir:1}],['fig',{k:'scholar',x:.16,y:'g',h:.42,dir:1}]],{far:'mtn',bankY:.97})],
 ['Once they have learned about hook and bait,','there is no more chance of seeing them.','',' ',
  S('left','shore','day',[['boulder',{x:.68,y:.99,s:.18,z:'fg'}],['fig',{k:'sitter',x:.68,y:.88,h:.32,dir:-1,z:'fg'}],['rod',{x:.62,y:.78,x1:.3,y1:.48,wy:.9,z:'fg'}]],{far:'mtn',bankY:.97})]
 ]},
{n:109, title:"次韵子由岐下詩 牡丹",
 text:"花好長患稀，花多信佳否。未有四十枝，枝枝大如斗。",
 about:QX('the peonies.'),
 c:[
 ['Fine flowers are always too few;','are many flowers really better?','',' ',
  S('right','field','day',[['peony',{x:.42,y:.98,s:.3,n:3,z:'fg'}],['fig',{k:'scholar',x:.76,y:'g',h:.42,dir:-1}]],{bank:1})],
 ['There are not forty stems yet,','but every one is the size of a peck measure.','',' ',
  S('left','field','day',[['peony',{x:.36,y:.99,s:.36,n:6,z:'fg'}],['peony',{x:.72,y:.97,s:.28,n:4,seed:133,col:[236,200,210]}]],{bank:1})]
 ]},
{n:110, title:"次韵子由岐下詩 桃花",
 text:"爭開不待葉，密綴欲無條。傍沼人窺鑑，驚魚水濺橋。",
 about:QX('the peach blossom.'),
 c:[
 ['They race to open without waiting for leaves,','strung so thick the twigs can hardly be seen.','',' ',
  S('right','field','day',[['fruit',{x:.46,y:.99,s:.44,flower:1,col:[236,150,160],n:120,bare:1,z:'fg'}]],{bank:1})],
 ['People by the pool peer into its mirror;','startled fish splash water onto the bridge.','',' ',
  S('left','river','day',[['fruit',{x:.18,y:'g',s:.3,flower:1,col:[236,150,160],n:80,bare:1}],['flatbridge',{x:.6,y:.86,s:.32}],['carp',{x:.62,y:.94,ss:.26,per:3}],['fig',{k:'girl',x:.46,y:'g',h:.124,dir:1}]],{far:'none',hz:.6,bank:1})]
 ]}
);
