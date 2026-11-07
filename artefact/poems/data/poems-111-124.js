'use strict';
// Su Shi, Nos. 111–124. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:111, title:"次韵子由岐下詩 李",
 text:"不及梨英軟，應慚梅萼紅。西園有千葉，淡佇更纖濃。",
 about:QX('the plum (li).'),
 c:[
 ['Not as soft as the pear’s blossom,','it should feel shy beside the plum-calyx’s red.','',' ',
  S('right','field','day',[['fruit',{x:.4,y:.99,s:.4,flower:1,col:[246,244,236],n:120,bare:1,z:'fg'}],['plum',{x:.78,y:.95,s:.24,pink:1,n:30}]],{bank:1})],
 ['In the western garden there is a thousand-petalled kind,','pale and still, yet delicate and rich.','',' ',
  S('left','field','day',[['fruit',{x:.56,y:.99,s:.42,flower:1,col:[250,248,240],n:150,bare:1,size:.03,z:'fg'}]],{bank:1})]
 ]},
{n:112, title:"次韵子由岐下詩 杏",
 text:"開花送餘寒，結子及新火。關中幸無梅，汝强充鼎和。",
 about:QX('the apricot.'),
 c:[
 ['It opens its flowers to see off the last cold,','and sets fruit by the time of the new fire.','新火','The new fire lit after the Cold Food festival.',
  S('right','field','day',[['fruit',{x:.44,y:.99,s:.4,flower:1,col:[244,210,210],n:110,bare:1,z:'fg'}]],{bank:1,wx:'snow'})],
 ['Fortunately Guanzhong has no plums;','you must make do as the sour in the cauldron.','鼎和','Seasoning the stew: apricots standing in for sour plums.',
  S('left','room','day',[['ding',{x:.5,y:.9,ss:.24}],['fig',{k:'villager',x:.26,y:.9,h:.42,dir:1}]],{win:[.66,.12,.2,.28],cols:[.03,.97],floor:1,wall:1})]
 ]},
{n:113, title:"次韵子由岐下詩 梨",
 text:"霜降紅梨熟，柔柯已不勝。未嘗蠲夏渴，長見助春冰。",
 about:QX('the pear.'),
 c:[
 ['At Frost’s Descent the red pears ripen;','the soft branches can hardly bear them.','霜降','Frost’s Descent, late in the ninth month.',
  S('right','field','dusk',[['fruit',{x:.44,y:.99,s:.42,col:[210,120,70],n:40,size:.03,autumn:1,lean:.3,z:'fg'}]],{bank:1})],
 ['They have never relieved a summer thirst,','but often help out the spring ice.','',' ',
  S('left','room','day',[['meal',{x:.5,y:.9,s:.2}],['fig',{k:'sitter',x:.76,y:.88,h:.4,dir:-1}]],{win:[.14,.12,.14,.2],cols:[.03,.97],floor:1,wall:1})]
 ]},
{n:114, title:"次韵子由岐下詩 棗",
 text:"居人幾番老，棗樹未成槎。汝長才堪軸，吾歸已及瓜。",
 about:QX('the jujube.'),
 c:[
 ['The residents have grown old several times over,','and the jujube has not yet made a branch worth cutting.','',' ',
  S('right','field','day',[['fruit',{x:.5,y:.99,s:.24,col:[160,50,40],n:12,long:1,z:'fg'}],['fig',{k:'elder',x:.26,y:'g',h:.4,dir:1}]],{bank:1})],
 ['When you are big enough for an axle,','I shall have long since gone home at melon time.','及瓜','When the melons ripen: the end of one’s term of office.',
  S('left','field','dusk',[['fruit',{x:.7,y:.97,s:.38,col:[160,50,40],n:30,long:1}],['fig',{k:'rider',x:[.5,.1],y:'g',h:.34,walk:1,dir:-1,m:[1,12]}]],{bank:1})]
 ]},
{n:115, title:"次韵子由岐下詩 櫻桃",
 text:"獨遶櫻桃樹，酒醒喉肺乾。莫除枝上露，從向口中漙。",
 about:QX('the cherry.'),
 c:[
 ['Alone I circle the cherry tree,','sobered from wine, throat and lungs dry.','',' ',
  S('right','field','dawn',[['fruit',{x:.46,y:.99,s:.4,col:[210,30,40],n:60,size:.016,z:'fg'}],['fig',{k:'scholar',x:[.7,.8],y:'g',h:.42,walk:1,dir:-1,m:[0,12]}]],{bank:1})],
 ['Do not shake the dew off the branches;','let it drip down into my mouth.','',' ',
  S('left','field','dawn',[['fruit',{x:.5,y:.96,s:.46,col:[210,30,40],n:70,size:.016}],['fig',{k:'scholar',x:.42,y:'g',h:.42,dir:1}],['dew',{n:20}]],{bank:1})]
 ]},
{n:116, title:"次韵子由岐下詩 石榴",
 text:"風流意不盡，獨自送殘芳。色作裙腰染，名隨酒盞狂。",
 about:QX('the pomegranate.'),
 c:[
 ['Its romance not yet spent,','alone it sees off the last of the flowers.','',' ',
  S('right','field','day',[['fruit',{x:.46,y:.99,s:.4,flower:1,col:[220,60,40],n:50,z:'fg'}],['leaves',{kind:'red',n:10,wind:1}]],{bank:1})],
 ['Its colour dyes the girls’ skirts;','its name goes wild with the wine cups.','裙腰','Pomegranate-red skirts were the Tang fashion.',
  S('left','field','day',[['fruit',{x:.8,y:.94,s:.3,col:[200,70,50],n:20,size:.03}],['fig',{k:'dancer',x:.36,y:'g',h:.42,dir:1}],['fig',{k:'sitter',x:.58,y:'g',h:.36,dir:-1,cup:1}]],{bank:1})]
 ]},
{n:117, title:"次韵子由岐下詩 樗",
 text:"自昔爲神樹，空聞蜩鵙鳴。社公煩見輟，爲爾致羊羹。",
 about:QX('the tree of heaven (chu).'),
 c:[
 ['Since of old it has been a sacred tree,','where only cicadas and shrikes are heard.','',' ',
  S('right','field','day',[['tree',{x:.5,y:.99,s:.46,seed:1171,z:'fg'}],['altar',{x:.24,y:.97,ss:.5,z:'fg'}],['songbird',{x:.5,y:.46,ss:.07,sing:1}]],{bank:1})],
 ['The god of the soil kindly spares it from the axe;','for you we bring an offering of mutton stew.','社公','The god of the village altar.',
  S('left','field','day',[['tree',{x:.62,y:.99,s:.44,seed:1171,z:'fg'}],['altar',{x:.36,y:.97,ss:.54,z:'fg'}],['fig',{k:'villager',x:.18,y:'g',h:.38,dir:1}]],{bank:1})]
 ]},
{n:118, title:"次韵子由岐下詩 槐",
 text:"采擷殊未厭，忽然已成陰。蟬鳴看不見，鶴立赴還深。",
 about:QX('the pagoda tree (huai).'),
 c:[
 ['I have not finished picking its leaves,','and suddenly it has grown into shade.','',' ',
  S('right','field','day',[['tree',{x:.5,y:.99,s:.3,seed:1181,z:'fg'}],['fig',{k:'child',x:.3,y:'g',h:.24,dir:1}]],{bank:1})],
 ['Cicadas sing, but can’t be seen;','the crane that stands there goes deeper in.','',' ',
  S('left','field','day',[['tree',{x:.5,y:.99,s:.5,seed:1182,z:'fg'}],['egret',{x:.66,y:.94,ss:.34,dir:-1}],['say',{x:.5,y:.4,t:[0,16]}]],{bank:1})]
 ]},
{n:119, title:"次韵子由岐下詩 檜",
 text:"强致南山樹，來經渭水灘。生成未有意，鴉鵲莫相干。",
 about:QX('the juniper.'),
 c:[
 ['Brought by force from the South Mountains,','it came down the rapids of the Wei.','',' ',
  S('right','river','day',[['rapids',{y:.8,n:7}],['raft',{x:[.2,.6],y:.82,s:.24,m:[0,12]}],['pine',{x:[.2,.6],y:.76,s:.12,seed:1191,m:[0,12]}]],{far:'mtn'})],
 ['It has not yet a mind to grow:','crows and magpies, leave it alone.','',' ',
  S('left','field','day',[['pine',{x:.5,y:.99,s:.2,seed:1192,z:'fg'}],['crows',{x:.5,y:.3,n:4}]],{bank:1})]
 ]},
{n:120, title:"次韵子由岐下詩 松",
 text:"依依古松子，鬰鬰綠毛身。每長須成節，明年漸庇人。",
 about:QX('the pine.'),
 c:[
 ['Tender, the little old pine,','its body thick with green down.','',' ',
  S('right','field','day',[['pine',{x:.48,y:.99,s:.2,seed:1201,z:'fg'}],['fig',{k:'scholar',x:.72,y:'g',h:.42,dir:-1}]],{bank:1})],
 ['Each time it grows it must make a joint;','next year it will begin to shelter people.','',' ',
  S('left','field','day',[['pine',{x:.5,y:.99,s:.42,seed:1201,z:'fg'}],['fig',{k:'sitter',x:.34,y:'g',h:.34,dir:1}]],{bank:1})]
 ]},
{n:121, title:"次韵子由岐下詩 柳",
 text:"今年手自栽，問我何年去。他年我復來，摇落傷人意。",
 about:QX('the willow he planted himself.'),
 c:[
 ['This year I planted it with my own hands;','it asks me in what year I shall leave.','',' ',
  S('right','shore','day',[['willow',{x:.5,y:'g',s:.16}],['fig',{k:'scholar',x:.3,y:'g',h:.42,dir:1}]],{far:'mtn'})],
 ['Some year when I come back,','its falling leaves will grieve my heart.','',' ',
  S('left','shore','dusk',[['willow',{x:.5,y:.99,s:.46,z:'fg'}],['leaves',{kind:'leaf',n:16,wind:1}],['fig',{k:'elder',x:.74,y:'g',h:.4,dir:-1}]],{far:'mtn'})]
 ]},
{n:122, title:"真興寺閣禱雨",
 text:"太守親從千騎禱，神翁遠借一杯清。雲陰黯黯將噓遍，雨意昏昏欲醖成。已覺微風吹袂冷，不堪殘日傍山明。今年秋熟君知否，應向江南飽食粳。",
 about:'Praying for rain at the Zhenxing temple pavilion: the prefect led the prayers, and the clouds gathered.',
 c:[
 ['The prefect himself, with a thousand horsemen, prays;','the old god from afar lends a cup of clear water.','',' ',
  S('right','town','day',[['ge',{x:.66,y:.92,s:.14,n:5}],['cavalry',{x:[0,.4],y:'g',h:.22,n:6,m:[0,12]}],['banner',{x:[.04,.44],y:.5,fs:.07,pole:.26,m:[0,12]}]],{tx:.66,bank:1})],
 ['Dark, dark, the clouds are about to breathe out over all;','dim and heavy, the rain is brewing.','',' ',
  S('left','field','dusk',[['clouds',{y:.24,n:7,dark:1}],['ge',{x:.4,y:.92,s:.12,n:5}]],{bank:1,wind:1})],
 ['Already I feel a light wind chill my sleeves —','but I cannot bear the last of the sun, bright on the hills.','',' ',
  S('right','sky','dusk',[['sun',{x:.24,y:.6,r:.05}],['clouds',{y:.3,n:5}],['fig',{k:'official',x:.62,y:.94,h:.6,dir:-1}],['rail',{x:.64,y:1.01,s:.42,z:'fg'}]],{far:'mtn',wind:1})],
 ['Do you know, sir, how this autumn’s harvest will be?','You should go south of the river and eat your fill of rice.','',' ',
  S('left','field','day',[['paddies2',{hy:.58,vx:.5,rows:5,grown:1}],['fig',{k:'farmer',x:.3,y:.97,h:.38,dir:1,z:'fg'}]],{flat:1,far:'mtn',wx:'rain'})]
 ]},
{n:123, title:"攓雲篇",
 text:"物役會有時，星言從高駕。道逢南山雲，欻吸如電過。竟誰使令之，衮衮從空下。龍移相排拶，鳳舞或頹亞。散爲東郊霧，凍作枯樹稼。或飛入吾車，偪仄礙肘胯。摶取置笥中，提携返茅舍。開緘乃放之，掣去仍變化。雲兮汝歸山，無使達官怕。",
 about:'“Gathering Clouds”: riding home past the South Mountains, Su Shi caught clouds in a basket, carried them home and let them go.',
 c:[
 ['Everyone serving the world has his times;','at starlight I set out in my high carriage.','星言','“Under the stars”, from the Book of Songs: setting out early.',
  S('right','field','night',[['stars',{n:60}],['chariot',{x:[.1,.5],y:'g',h:.34,m:[0,12]}]],{bank:1})],
 ['On the road I meet the clouds of the South Mountains,','sucked in and gone like lightning.','',' ',
  S('left','peaks','day',[['clouds',{y:.5,n:7}],['chariot',{x:.3,y:.98,h:.34,z:'fg'}]],{fx:.6,wind:2})],
 ['Who could it be that commands them,','rolling and rolling down from the sky?','',' ',
  S('right','valley','day',[['clouds',{y:.3,n:6}],['clouds',{y:.56,n:5}]],{fx:.5,wind:1})],
 ['Like dragons shifting, they jostle one another;','like phoenixes dancing, sometimes they slump.','',' ',
  S('left','sky','day',[['dragon',{x:[.2,.7],y:[.5,.3],ss:.24,ghost:1,m:[0,12]}],['phoenix',{x:[.8,.4],y:[.3,.5],ss:.16,dir:-1,ghost:1,m:[0,12]}],['clouds',{y:.5,n:6}]])],
 ['Scattered, they are mist in the eastern fields;','frozen, they are rime on the withered trees.','樹稼','Rime frost on trees.',
  S('right','field','dawn',[['mist',{y:.8,mh:.12,al:.7}],['tree',{x:.36,y:'g',s:.36,bare:1,seed:1231}],['tree',{x:.62,y:'g',s:.3,bare:1,seed:1232}]],{bank:1,wx:'snow'})],
 ['Some fly into my carriage,','crowding me so my elbows and thighs are cramped.','',' ',
  S('left','field','day',[['chariot',{x:.5,y:'g',h:.42}],['mist',{y:.8,mh:.1,al:.8}],['clouds',{y:.62,n:5}]],{bank:1})],
 ['I grab them and put them in a basket,','and carry them home to my thatched cottage.','',' ',
  S('right','field','day',[['clouds',{y:.6,n:3}],['fig',{k:'scholar',x:.4,y:'g',h:.42,dir:1}],['cage',{x:.5,y:.82,ss:.12}]],{bank:1})],
 ['I open the lid and let them out:','they whirl away, still changing.','',' ',
  S('left','field','dusk',[['hut',{x:.66,y:'g',s:.22}],['clouds',{y:.34,n:6}],['fig',{k:'scholar',x:.36,y:'g',h:.42,dir:1}]],{bank:1,wind:1})],
 ['Clouds, go back to your mountain,','and don’t frighten the high officials.','',' ',
  S('right','peaks','dusk',[['clouds',{y:.4,n:6}]],{fx:.5})]
 ]},
{n:124, title:"讀開元天寶遺事三首  其一",
 text:"姚宋亡來事事生，一官銖重萬人輕。朔方老將風流在，不取西蕃石堡城。",
 about:'Reading the “Anecdotes of the Kaiyuan and Tianbao Eras” (713–756), first of three: after the good ministers Yao Chong and Song Jing died, the court decayed.',
 c:[
 ['Since Yao and Song died, trouble upon trouble;','one office weighed a grain, ten thousand lives were nothing.','姚宋','Yao Chong and Song Jing, the great ministers of Emperor Xuanzong’s early reign.',
  S('right','room','day',[['fig',{k:'king',x:.66,y:.88,h:.48,dir:-1}],['fig',{k:'official',x:.32,y:.9,h:.44,dir:1,ghost:1}]],QXW)],
 ['The old general of the north, still a man of style,','refused to take Shibao fort from the Tibetans.','朔方老將','Wang Zhongsi, who would not waste lives taking the Tibetan fort of Shibao.',
  S('left','valley','dusk',[['wall',{x:.66,y:'r',dy:.03,s:.2,seed:6}],['fig',{k:'warrior',x:.28,y:'g',h:.46,dir:1}]],{fx:.66,bank:1})]
 ]}
);
