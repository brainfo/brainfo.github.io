'use strict';
// Su Shi, Nos. 370–382. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// The twelfth month of 1072, at Huzhou: seven quatrains for the prefect, Sun Jue
{n:370, title:"贈莘老七絕  其一",
 text:"嗟余與子久離群，耳冷心灰百不聞。若對青山談世事，當須舉白便浮君。",
 about:'In the twelfth month of 1072 Su Shi was sent from Hangzhou to Huzhou to report on its dykes, and there he stayed with the prefect, his friend Sun Jue (Shenlao), who like him had left the capital after opposing the New Policies. He gave him seven quatrains; this first one sets the rule of their drinking: no talk of affairs.',
 c:[
 ['Alas, you and I have long been parted from the flock;','ears gone cold, hearts turned to ash, we hear nothing of anything.','離群','Zixia in the Book of Rites: “I have left the flock and lived alone for a long time now.” Here the flock is the company of friends at court.',
  S('left','shore','day',[['tree',{x:.88,y:'g',s:.26,bare:1}],['wall',{x:.3,y:.5,s:.05,z:'sky'}],['fig',{k:'scholar',x:.46,y:'g',h:.26,dir:1,v:0}],['fig',{k:'official',x:.6,y:'g',h:.26,dir:-1}],
   ['geese',{x:[.16,1.3],y:[.32,.14],n:7,ss:.04,dir:1,mv:1}],['mist',{y:.5,mh:.16,al:[0,.85],mv:2}]],{far:'hills'})],
 ['If, facing the green hills, anyone talks of the world’s affairs,','we must raise the forfeit cup and fine you a full one at once.','舉白 · 浮','To “float” a man is to fine him a cup of wine, and the “white” is the forfeit cup: at a feast of Marquis Wen of Wei the rule was that “whoever does not drain his cup shall be fined a great white one” (Shuoyuan). Questioned about this poem at his trial in 1079, Su Shi said he had agreed with Sun Jue and the guests that whoever spoke of current affairs should be fined a large cup.',
  S('right','shore','day',[['tree',{x:.12,y:'g',s:.26,bare:1}],['fig',{k:'sitter',x:.34,y:'g',h:.24,dir:1,v:0,act:['cup','l2+.3']}],['fig',{k:'official',x:.5,y:'g',h:.28,dir:-1,say:['l1+.5','l1e+.3']}],
   ['fig',{k:'maid',x:[1.1,.66],y:'g',h:.26,dir:-1,walk:1,at:2,mv:2,act:['tray','l2e']}]],{far:'hills'})]
 ]},
{n:371, title:"贈莘老七絕  其二",
 text:"天目山前淥浸裾，碧瀾堂下看銜艫。作堤捍水非吾事，閑送苕溪入太湖。",
 about:'The second of the seven quatrains for Sun Jue at Huzhou. The Tiao Stream comes down from the Tianmu mountains, runs through the city and out into Lake Tai; Su Shi, sent there to report on the dykes, says that dykes are none of his business.',
 c:[
 ['Before the Tianmu mountains the clear water soaks the hem of my robe;','below the Bilan Hall I watch the boats go by, prow to stern.','碧瀾堂 · 銜艫','The Bilan (“Green Billows”) Hall stood beside the stream in the city of Huzhou. Boats “biting” one another’s sterns: so many that each follows close on the one ahead.',
  S('right','shore','day',[['pav',{x:.08,y:'g',s:.3}],['fig',{k:'scholar',x:.42,y:'g',h:.22,dir:1,v:0}],
   ['boat',{x:[1.1,.3],y:.7,s:.13,fig:'rower',dir:-1,at:2,mv:2}],['boat',{x:[1.23,.43],y:.7,s:.14,fig:'rower',canopy:1,dir:-1,at:2,mv:2}],['junk',{x:[1.37,.57],y:.7,s:.14,sail:1,banner:false,dir:-1,at:2,mv:2}],['boat',{x:[1.5,.7],y:.7,s:.13,fig:'rower',dir:-1,at:2,mv:2}],['boat',{x:[1.62,.82],y:.7,s:.14,fig:'rower',canopy:1,dir:-1,at:2,mv:2}]],{far:'mtn',seed:13730})],
 ['Building dykes to hold back the water is no business of mine;','idly I see the Tiao Stream off into Lake Tai.','作堤 · 苕溪','Su Shi had in fact been sent to Huzhou by the fiscal commission to report on the dyke works there. The Tiao Stream flows through Huzhou and on into Lake Tai.',
  S('right','river','day',[['diggers',{y:.95,x0:.48,x1:.84,h:.14,n:8}],['fig',{k:'scholar',x:.3,y:'g',h:.24,dir:-1,v:0}],['junk',{x:[.3,.14],y:.6,s:.08,sail:1,dir:-1,at:2,mv:2}]],{far:'flat',bank:1,cam:[[1.25,.52,.66],[1,.5,.5]],cm:['l2','end-2']})]
 ]},
{n:372, title:"贈莘老七絕  其三",
 text:"夜來雨洗碧巑岏，浪湧雲屯繞郭寒。聞有弁山何處是，爲君四面竟求看。",
 about:'The third of the seven quatrains for Sun Jue: Huzhou after a night of rain, ringed by water and cloud, and Su Shi looking round for Mount Bian, the chief hill of the place.',
 c:[
 ['In the night the rain washed the green crags clean;','waves surge and clouds mass, ringing the city wall with cold.','巑岏','Sharp, jagged peaks.',
  S('left','town','day',[['wall',{x:.6,y:'r',s:.12}],['mist',{y:.46,mh:.2,al:[.8,0],mv:1}],['waves',{y:.68,rows:4,at:2}],['clouds',{y:[.1,.26],n:7,dark:1,drift:2,at:2,mv:2}],['clouds',{y:[.04,.16],n:8,dark:1,drift:3,at:2,mv:2}]],{tx:.6,far:'range',wx:'rain',wxt:[-1,'l1+1.6'],wind:2})],
 ['I hear there is a Mount Bian — which one is it?','For your sake I look to all four sides until I find it.','弁山','Mount Bian, northwest of the city of Huzhou, on the shore of Lake Tai.',
  S('right','shore','day',[['tree',{x:.9,y:'g',s:.24,bare:1}],['fig',{k:'official',x:.74,y:'g',h:.26,dir:-1}],['fig',{k:'scholar',x:.6,y:'g',h:.26,dir:1,v:0,at:1,say:['l1','l1e']}],['fig',{k:'scholar',x:.6,y:'g',h:.26,dir:-1,v:0,at:2,act:['point','l2+.6']}],
   ['mist',{y:.4,mh:.34,al:[1,0],mv:2}],['mist',{y:.34,mh:.2,al:[1,0],mv:2}]],{far:'mtn',seed:13778})]
 ]},
{n:373, title:"贈莘老七絕  其四",
 text:"夜橋燈火照溪明，欲放扁舟取次行。暫借官奴遣吹笛，明朝新月到三更。",
 about:'The fourth of the seven quatrains for Sun Jue: the bridges of Huzhou lit at night, and a wish to drift about on the stream in a small boat, with one of the prefect’s singing girls to play the flute.',
 c:[
 ['At night the lamps on the bridge light the stream bright;','I want to let a little boat go and drift wherever it will.','取次','As it comes, at random.',
  S('left','shore','night',[['lamps',{x:.2,x1:.44,y:.49,n:5,z:'sky'}],['bridge',{x:.58,y:.74,s:.7,noscale:1}],['lamps',{x:.43,x1:.44,y:.735,n:1}],['lamps',{x:.52,x1:.53,y:.7,n:1}],['lamps',{x:.61,x1:.62,y:.695,n:1}],['lamps',{x:.7,x1:.71,y:.725,n:1}],
   ['redmist',{y:.72,al:.3,col:'y'}],['boat',{x:[.6,.34],y:.85,s:.24,fig:'scholar',canopy:1,dir:-1,at:2,mv:2}]],{far:'hills'})],
 ['Lend me for a while one of the prefecture’s girls, and have her play the flute;','tomorrow night the young moon will stay till the third watch.','官奴 · 三更','The singing girls registered in the service of a prefecture, who entertained at its feasts; only the prefect could lend one. The third watch is the middle of the night: the moon of the first week of the month sets a little later each night.',
  S('right','shore','night',[['boat',{x:[.56,.48],y:.82,s:.36,fig:'scholar',canopy:1,dir:-1,mv:2}],['fig',{k:'fluter',x:[.45,.37],y:.8,h:.17,dir:1,noscale:1,mv:2}],['moon',{x:.3,y:[.5,.28],r:.035,k:.6,glint:1,at:2,mv:2}]],{far:'hills'})]
 ]},
{n:374, title:"贈莘老七絕  其五",
 text:"三年京國厭藜蒿，長羨淮魚壓楚糟。今日駱駝橋下泊，恣看修網出銀刀。",
 about:'The fifth of the seven quatrains for Sun Jue: after three years of poor fare at the capital (1069–71), the fish of the south, watched as they come out of the nets at Huzhou.',
 c:[
 ['Three years in the capital I had my fill of goosefoot and mugwort,','and always envied the fish of the Huai, pressed in the lees of Chu.','藜蒿 · 糟','Goosefoot and mugwort: wild greens, the food of the poor. Fish from the Huai, laid down in the lees left from making wine: a delicacy of the southeast.',
  S('left','field','day',[['wall',{x:.72,y:.62,s:.1,z:'sky'}],['bowl',{x:.5,y:.95,ss:.06,z:'fg'}],['fig',{k:'sitter',x:.38,y:'g',h:.26,dir:1,v:0}],['herbs',{x:.62,y:.97,n:7,ss:.07,z:'fg'}],['herbs',{x:.22,y:.98,n:5,ss:.06,z:'fg'}],
   ['cloudS',{x:.42,y:.34,ss:.34,at:2}],['meal',{x:.42,y:.33,s:.2,ghost:1,z:'sky',at:2}]],{mem:1,flat:1})],
 ['Today I am moored below the Camel Bridge,','and watch to my heart’s content as the long nets bring out silver knives.','駱駝橋 · 銀刀','The Camel Bridge, humped like a camel’s back, crossed the stream in the city of Huzhou. Silver knives: the fish, narrow and white as blades, flashing as the net comes up.',
  S('left','shore','day',[['bridge',{x:.66,y:.68,s:.5,noscale:1}],['boat',{x:.64,y:.72,s:.18,fig:'scholar',canopy:1,dir:-1}],['haulers',{x:.32,y:'g',h:.22,n:3,dir:-1,bx:.56,by:.86,at:2}],['eddy',{x:.56,y:.86,r:.04,n:4,at:2}],
   ['carp',{x:.52,y:.84,ss:.07,per:2.2,dir:1,jump:.16,noscale:1,at:2}],['carp',{x:.6,y:.86,ss:.06,per:2.6,dir:-1,jump:.14,noscale:1,t:['l2+.6','end']}],['fish',{y:.8,y1:.88,n:8,at:2}]],{far:'hills'})]
 ]},
{n:375, title:"贈莘老七絕  其六",
 text:"烏程霜稻襲人香，釀作春風霅水光。時復中之徐邈聖，無多酌我次公狂。",
 about:'The sixth of the seven quatrains for Sun Jue, in praise of the wine of Wucheng, the county in which the city of Huzhou stood, famous for its wine since antiquity.',
 c:[
 ['The frost-ripened rice of Wucheng has a scent that steals over you;','it is brewed into spring breeze and the light on the waters of the Zha.','烏程 · 霅水','Wucheng, the county seat of Huzhou, gave its name to a famous wine. The Zha is the stream formed where the waters meet at Huzhou; the city is often called by its name.',
  S('right','shore','day',[['plant',{k:'reed',x:.1,y:.99,s:.16,dry:1,z:'fg'}],['millet',{x0:.2,x1:.84,y:.95,n:60,hh:.1,z:'fg',at:1}],['leaves',{kind:'white',n:10,wind:.5,at:1}],
   ['sun',{x:.62,y:.28,r:.04,glint:1,at:2}],['winejar',{x:.48,y:.97,ss:.16,plain:1,z:'fg',at:2}],['winejar',{x:.56,y:.98,ss:.13,plain:1,z:'fg',at:2}],['fig',{k:'sitter',x:.36,y:'g',h:.24,dir:1,v:0,cup:1,at:2}],['leaves',{kind:'red',n:14,wind:1.5,at:2}]],{far:'hills'})],
 ['Now and again I am “struck by the sage”, like Xu Miao;','“do not pour me too much”: I have Cigong’s wildness.','徐邈 · 次公','When wine was forbidden under Cao Cao, drinkers called clear wine “the sage” and cloudy wine “the worthy”; Xu Miao, found drunk, said he had been “struck by the sage” (Sanguo zhi). Gai Kuanrao, whose courtesy name was Cigong, said at a feast: “Do not pour me too much; I am wild in my cups” (Han shu).',
  S('left','room','night',[['lamp2',{x:.9,y:.9,ss:.3}],['meal',{x:.42,y:.9,s:.22}],['fig',{k:'sitter',x:.24,y:.88,h:.34,dir:1,v:1,cup:1}],['fig',{k:'sitter',x:.6,y:.88,h:.34,dir:-1,v:0,cup:1,at:1}],['fig',{k:'schdance',x:.6,y:.9,h:.4,dir:-1,at:2}],
   ['fig',{k:'maid',x:[1.1,.78],y:.9,h:.38,dir:-1,walk:1,at:2,mv:2,act:['tray','l2e']}]],{win:false,bed:false,cols:[.03,.97]})]
 ]},
{n:376, title:"贈莘老七絕  其七",
 text:"去年臘日訪孤山，曾借僧窗半日閑。不爲思歸對妻子，道人有約徑須還。",
 about:'The last of the seven quatrains for Sun Jue: Su Shi takes his leave. A year before, on the La day of the twelfth month, he had visited the monks Huiqin and Huisi on Solitary Hill in the West Lake (No. 284); the day is coming round again, and he says he has promised to be back with them.',
 c:[
 ['Last year on La day I went to visit Solitary Hill,','and borrowed half a day of leisure at a monk’s window.','臘日 · 半日閑','The La festival of the twelfth month. The Tang poet Li She, at a monk’s lodging: “Passing a bamboo courtyard I met a monk and talked, / and stole from this floating life half a day of leisure.”',
  S('left','room','day',[['bamboo',{x:.7,y:.42,s:.16}],['fig',{k:'sitter',x:.42,y:.88,h:.36,monk:1,dir:1}],['fig',{k:'scholar',x:[1.12,.66],y:.9,h:.42,dir:-1,v:0,walk:1,at:1,mv:1}],['fig',{k:'sitter',x:.66,y:.88,h:.36,dir:-1,v:0,at:2}],
   ['pot',{x:.54,y:.9,ss:.1,at:2}],['smoke',{x:.54,y:.78,len:.14,at:2}]],{win:[.56,.12,.26,.32],bed:false,cols:[.03,.97],mem:1})],
 ['It is not that I long to go home and sit with wife and children:','the men of the Way have my promise, and I must go straight back.','道人','Men of the Way: here Buddhist monks, the two of Solitary Hill.',
  S('right','shore','day',[['tree',{x:.86,y:'g',s:.26,bare:1}],['fig',{k:'official',x:.7,y:'g',h:.26,dir:-1}],['cloudS',{x:.3,y:.3,ss:.3}],['fig',{k:'mother',x:.27,y:.28,h:.18,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:1}],['fig',{k:'toddler',x:.35,y:.28,h:.1,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:1}],
   ['fig',{k:'monkstand',x:.3,y:.28,h:.18,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}],['boat',{x:[.52,.26],y:.74,s:.24,fig:'scholar',canopy:1,dir:-1,mv:2}]],{far:'hills'})]
 ]}
);
