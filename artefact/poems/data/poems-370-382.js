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
  S('right','shore','day',[['pav',{x:.17,y:'g',s:.3}],['fig',{k:'scholar',x:.42,y:'g',h:.22,dir:1,v:0}],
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
 ['I hear there is a Mount Bian — which one is it?','For your sake I search on all four sides to see it.','弁山','Mount Bian, northwest of the city of Huzhou, on the shore of Lake Tai.',
  S('right','shore','day',[['tree',{x:.9,y:'g',s:.24,bare:1}],['fig',{k:'official',x:.74,y:'g',h:.26,dir:-1}],['fig',{k:'scholar',x:.6,y:'g',h:.26,dir:1,v:0,at:1,say:['l1','l1e']}],['fig',{k:'scholar',x:.6,y:'g',h:.26,dir:-1,v:0,at:2,act:['point','l2+.6']}],
   ['mist',{y:.4,mh:.34,al:[1,0],mv:2}],['mist',{y:.34,mh:.2,al:[1,0],mv:2}]],{far:'mtn',seed:13778})]
 ]},
{n:373, title:"贈莘老七絕  其四",
 text:"夜橋燈火照溪明，欲放扁舟取次行。暫借官奴遣吹笛，明朝新月到三更。",
 about:'The fourth of the seven quatrains for Sun Jue: the bridges of Huzhou lit at night, and a wish to drift about on the stream in a small boat, with one of the prefect’s singing girls to play the flute.',
 c:[
 ['At night the lamps on the bridge light the stream bright;','I want to let a little boat go and drift wherever it will.','取次','As it comes, at random.',
  S('left','river','night',[['lamps',{x:.24,x1:.44,y:.5,n:4,z:'sky'}],['bridge',{x:.55,y:.66,s:1.1,noscale:1}],['lamps',{x:.3,x1:.31,y:.69,n:1}],['lamps',{x:.43,x1:.44,y:.63,n:1}],['lamps',{x:.55,x1:.56,y:.605,n:1}],['lamps',{x:.67,x1:.68,y:.63,n:1}],['lamps',{x:.8,x1:.81,y:.69,n:1}],
   ['redmist',{y:.82,al:.3,col:'y'}],['boat',{x:[.66,.4],y:.95,s:.24,fig:'scholar',canopy:1,dir:-1,at:2,mv:2}]],{far:'hills'})],
 ['Lend me for a while one of the prefecture’s girls, and have her play the flute;','tomorrow night the young moon will stay till the third watch.','官奴 · 三更','The singing girls registered with a prefecture, who entertained at its feasts: Su Shi asks the prefect to lend him one. The third watch is the middle of the night; the waxing moon of the first days of a month sets a little later each night.',
  S('right','shore','night',[['boat',{x:.5,y:.82,s:.36,fig:'scholar',canopy:1,dir:-1}],['fig',{k:'flutegirlsit',x:.38,y:.786,h:.16,dir:-1,noscale:1}],['moon',{x:.3,y:[.5,.28],r:.035,k:.6,glint:1,at:2,mv:2}]],{far:'hills'})]
 ]},
{n:374, title:"贈莘老七絕  其五",
 text:"三年京國厭藜蒿，長羨淮魚壓楚糟。今日駱駝橋下泊，恣看修網出銀刀。",
 about:'The fifth of the seven quatrains for Sun Jue: after three years of poor fare at the capital (1069–71), the fish of the south, watched as they come out of the nets at Huzhou.',
 c:[
 ['Three years in the capital I had my fill of goosefoot and mugwort,','and always envied the fish of the Huai, pressed in the lees of Chu.','藜蒿 · 糟','Goosefoot and mugwort: wild greens, the food of the poor. Fish from the Huai, laid down in the lees left from making wine: a delicacy of the southeast.',
  S('left','field','day',[['wall',{x:.72,y:.62,s:.1,z:'sky'}],['bowl',{x:.5,y:.95,ss:.06,z:'fg'}],['fig',{k:'sitter',x:.38,y:'g',h:.26,dir:1,v:0}],['herbs',{x:.62,y:.97,n:7,ss:.07,z:'fg'}],['herbs',{x:.22,y:.98,n:5,ss:.06,z:'fg'}],
   ['cloudS',{x:.42,y:.34,ss:.34,at:2}],['meal',{x:.42,y:.33,s:.2,ghost:1,z:'sky',at:2}]],{mem:1,flat:1})],
 ['Today I am moored below the Camel Bridge,','and watch to my heart’s content as the long nets bring out silver knives.','駱駝橋 · 銀刀','The Camel Bridge, humped like a camel’s back, crossed the stream in the city of Huzhou. Silver knives: the fish, narrow and white as blades, flashing as the net comes up.',
  S('left','shore','day',[['bridge',{x:.5,y:.52,s:1.15,noscale:1}],['boat',{x:.66,y:.8,s:.2,fig:'scholar',canopy:1,dir:-1}],['haulers',{x:.3,y:'g',h:.22,n:3,dir:-1,bx:.5,by:.96,at:2}],['eddy',{x:.5,y:.86,r:.04,n:4,at:2}],
   ['carp',{x:.46,y:.84,ss:.07,per:2.2,dir:1,jump:.14,noscale:1,at:2}],['carp',{x:.55,y:.86,ss:.06,per:2.6,dir:-1,jump:.12,noscale:1,t:['l2+.6','end']}],['fish',{y:.78,y1:.88,n:8,at:2}]],{far:'hills'})]
 ]},
{n:375, title:"贈莘老七絕  其六",
 text:"烏程霜稻襲人香，釀作春風霅水光。時復中之徐邈聖，無多酌我次公狂。",
 about:'The sixth of the seven quatrains for Sun Jue, in praise of the wine of Wucheng, the county in which the city of Huzhou stood, famous for its wine since antiquity.',
 c:[
 ['The frost-ripened rice of Wucheng has a scent that steals over you;','it is brewed into spring breeze and the light on the waters of the Zha.','烏程 · 霅水','Wucheng, the county seat of Huzhou, gave its name to a famous wine. The Zha is the stream formed where the waters meet at Huzhou; the city is often called by its name.',
  S('right','shore','day',[['plant',{k:'reed',x:.1,y:.99,s:.18,dry:1,noscale:1,z:'fg'}],['millet',{x0:.18,x1:.88,y:.99,n:80,hh:.14,z:'fg',at:1}],
   ['sun',{x:.62,y:.26,r:.04,glint:1,at:2}],['fig',{k:'sitter',x:.4,y:'g',dy:.04,h:.26,dir:1,v:0,cup:1,at:2}],['leaves',{kind:'petal',n:16,wind:1.5,at:2}]],{far:'hills',wind:1,bankY:.8})],
 ['Now and again I am “struck by the sage”, like Xu Miao;','“do not pour me too much”: I have Cigong’s wildness.','徐邈 · 次公','When wine was forbidden under Cao Cao, drinkers called clear wine “the sage” and cloudy wine “the worthy”; Xu Miao, found drunk, said he had been “struck by the sage” (Sanguo zhi). Gai Kuanrao, whose courtesy name was Cigong, said at a feast: “Do not pour me too much; I am wild in my cups” (Han shu).',
  S('left','room','night',[['lamp2',{x:.9,y:.9,ss:.3}],['meal',{x:.42,y:.9,s:.22}],['fig',{k:'sitter',x:.24,y:.88,h:.34,dir:1,v:1,cup:1}],['fig',{k:'sitter',x:.6,y:.88,h:.34,dir:-1,v:0,cup:1,at:1}],['fig',{k:'schdance',x:.64,y:.9,h:.4,dir:-1,at:2}],
   ['fig',{k:'maid',x:[1.1,.78],y:.9,h:.38,dir:-1,walk:1,at:2,mv:2,act:['tray','l2e']}]],{win:false,bed:false,cols:[.03,.97]})]
 ]},
{n:376, title:"贈莘老七絕  其七",
 text:"去年臘日訪孤山，曾借僧窗半日閑。不爲思歸對妻子，道人有約徑須還。",
 about:'The last of the seven quatrains for Sun Jue: Su Shi takes his leave. A year before, on the La day of the twelfth month, he had visited the monks Huiqin and Huisi on Solitary Hill in the West Lake (No. 284); what calls him back to Hangzhou now, he says, is not his wife and children but a promise to those monks.',
 c:[
 ['Last year on La day I went to visit Solitary Hill,','and borrowed half a day of leisure at a monk’s window.','臘日 · 半日閑','The La festival of the twelfth month. The Tang poet Li She, at a monk’s lodging: “Passing a bamboo courtyard I met a monk and talked, / and stole from this floating life half a day of leisure.”',
  S('left','room','day',[['bamboo',{x:.7,y:.42,s:.16}],['fig',{k:'sitter',x:.42,y:.88,h:.36,monk:1,dir:1}],['fig',{k:'scholar',x:[1.12,.66],y:.9,h:.42,dir:-1,v:0,walk:1,at:1,mv:1}],['fig',{k:'sitter',x:.66,y:.88,h:.36,dir:-1,v:0,at:2}],
   ['pot',{x:.54,y:.9,ss:.1,at:2}],['smoke',{x:.54,y:.78,len:.14,at:2}]],{win:[.56,.12,.26,.32],bed:false,cols:[.03,.97],mem:1})],
 ['It is not that I long to go home and sit with wife and children:','the men of the Way have my promise, and I must go straight back.','道人','Men of the Way: here Buddhist monks, the two of Solitary Hill.',
  S('right','shore','day',[['tree',{x:.86,y:'g',s:.26,bare:1}],['fig',{k:'official',x:.7,y:'g',h:.26,dir:-1}],['cloudS',{x:.3,y:.3,ss:.3}],['fig',{k:'mother',x:.27,y:.28,h:.18,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:1}],['fig',{k:'toddler',x:.35,y:.28,h:.1,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:1}],
   ['fig',{k:'monkstand',x:.3,y:.28,h:.18,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}],['boat',{x:[.52,.26],y:.74,s:.24,fig:'scholar',canopy:1,dir:-1,mv:2}]],{far:'hills'})]
 ]},
// Back at Hangzhou, early in 1073: the two junipers at Wang Fu’s house, a day of drinking on West Lake, clear and then rain, and the Wind and Water Cave in the hills
{n:377, title:"王復秀才所居雙檜二首  其一",
 text:"吳王池館遍重城，奇草幽花不記名。青蓋一歸無覓處，只留雙檜待升平。",
 about:'Wang Fu, a xiucai (a scholar without office) of Qiantang, had two old junipers at his house in Hangzhou, and Su Shi wrote these two quatrains on them. In the first, the gardens of the old kings who ruled from Hangzhou are gone, and only the junipers are left.',
 c:[
 ['The pools and lodges of the King of Wu filled the double-walled city,','with rare plants and hidden flowers whose names no one remembers.','吳王 · 重城','The King of Wu: Qian Liu, founder of the kingdom of Wuyue, whose capital was Hangzhou, was made King of Wu in 904. The double-walled city is Hangzhou, with its inner and outer walls.',
  S('left','shore','day',[['pav',{x:.62,y:.68,s:.18,sink:.25}],['pav',{x:.32,y:.6,s:.1,sink:.2,seed:4}],['willow',{x:.86,y:'g',s:.28}],['tower',{x:.47,y:.5,s:.05,z:'sky'}],['mist',{y:.52,mh:.06,al:.5}],
   ['peony',{x:.36,y:.98,s:.12,z:'fg',at:2}],['peony',{x:.52,y:.985,s:.1,seed:5,col:[236,206,214],z:'fg',t:['l2+.5','end']}],['peony',{x:.22,y:.985,s:.09,seed:7,col:[244,236,230],z:'fg',t:['l2+1','end']}]],{mem:1,far:'hills'})],
 ['Once the green canopy went away, no trace of it could be found;','only the two junipers remain, waiting for the age of peace.','青蓋','The green canopy of a ruler’s carriage. In the Jin history, under Sun Hao, the last ruler of Wu, the lake at Qiantang opened up and it was said that the empire would be at peace and “the green canopy will enter Luoyang”; Chen Xun privately read it as the Wu ruler going there to surrender, and soon after Wu fell. The last king of Wuyue gave his kingdom to the Song in 978 and went to their capital.',
  S('right','field','day',[['site',{v:'palace',x:.42,y:.42,ss:.26,ghost:1,halo:.2,z:'sky',t:[-1,'l2+.6']}],['cloudS',{x:[.3,.9],y:.3,ss:.34,z:'sky',t:[-1,'l2+.6'],m:['l1','l1e+.6']}],['chariot',{x:[.3,.9],y:.28,h:.17,king:1,canopy:'green',rider:'scholar',dir:1,ghost:1,halo:.2,z:'sky',noscale:1,t:[-1,'l2+.6'],m:['l1','l1e+.6']}],
   ['plant',{k:'cypress',x:.34,y:'g',s:.42,at:2}],['plant',{k:'cypress',x:.6,y:'g',s:.44,seed:9,at:2}],['hut',{x:.47,y:'g',s:.14,at:2}]],{far:'hills'})]
 ]},
{n:378, title:"王復秀才所居雙檜二首  其二",
 text:"凜然相對敢相欺，直幹凌空未要奇。根到九泉無曲處，世間惟有蟄龍知。",
 about:'The second quatrain on Wang Fu’s junipers: two straight trees whose roots go down without a bend. At Su Shi’s trial in 1079 the last line was held against him.',
 c:[
 ['Stern, they stand face to face — who would dare to slight them?','Straight trunks soaring into the sky, they have no need to be strange.','凜然','Stern and awe-inspiring, as a man of upright character is.',
  S('left','field','day',[['plant',{k:'cypress',x:.38,y:'g',s:.44,noscale:1}],['plant',{k:'cypress',x:.64,y:'g',s:.46,seed:9,noscale:1}],['fig',{k:'scholar',x:.5,y:'g',h:.2,dir:1,v:0,act:['point','l2+.4']}]],
   {far:'hills',cam:[[1.25,.5,.72],[1,.5,.5]],cm:['l2','end-2']})],
 ['Their roots go down to the Nine Springs without a single bend;','in all the world only the hidden dragon knows.','蟄龍','The dragon that lies hidden in the ground through the winter. At the trial in 1079 the chief minister Wang Gui quoted this line to the emperor: “Your Majesty is the dragon flying in the heavens, and Su Shi looks for one under the ground — what could be more disloyal?” Shenzong answered: “He is writing about junipers. What has it to do with me?”',
  S('right','field','dusk',[['plant',{k:'cypress',x:.36,y:'g',s:.44,noscale:1}],['plant',{k:'cypress',x:.6,y:'g',s:.46,seed:9,noscale:1}],['mist',{y:.9,mh:.08,al:[0,.5],mv:2}],['dragon',{x:.48,y:.93,ss:.3,dir:-1,ghost:1,halo:.25,z:'fg',noscale:1,at:2}]],{far:'hills'})]
 ]},
{n:379, title:"飲湖上初晴後雨二首  其一",
 text:"朝曦迎客艷重岡，晚雨留人入醉鄉。此意自佳君不會，一杯當屬水仙王。",
 about:'Drinking on West Lake one day when the morning was clear and rain came in the evening. Su Shi’s note: “On the lake there is a temple of the Water Immortal King.”',
 c:[
 ['The morning sun greets the guests, bright on the folded hills;','the evening rain keeps us here, and we go into the land of drink.','醉鄉','The Land of Drunkenness, a country imagined by the early Tang writer Wang Ji in his “Record of the Land of Drunkenness”.',
  S('right','shore','dawn',[['sun',{x:.72,y:[.36,.24],r:.04,glint:1,mv:1,t:[-1,'l2+1']}],['willow',{x:.12,y:'g',s:.26}],['junk',{x:.5,y:.8,s:.3,poet:1,banner:false}],['lamps',{x:.5,x1:.51,y:.66,n:1,at:2}],
   ['clouds',{y:[.06,.16],n:7,dark:1,drift:2,at:2,mv:2}],['dark',{al:[0,.4],mv:2,z:'fg'}]],{far:'layers',wx:'rain',wxt:['l2','end']})],
 ['This mood is good in itself — you do not understand it;','the cup should go to the Water Immortal King.','水仙王','Su Shi’s note: “On the lake there is a temple of the Water Immortal King.” It stood by the lake.',
  S('left','shore','dusk',[['boat',{x:.44,y:.84,s:.36,fig:'none',canopy:1,dir:1}],['fig',{k:'sitter',x:.56,y:.82,h:.15,dir:1,v:0,noscale:1,say:['l1','l1e'],act:['cup','l2+.3']}],['fig',{k:'sitter',x:.33,y:.82,h:.15,dir:1,v:1,noscale:1}],['lamps',{x:.44,x1:.45,y:.72,n:1}],
   ['temple',{x:.76,y:.5,s:.07,z:'sky'}],['mist',{y:.5,mh:.08,al:[.9,.2],mv:2}]],{far:'hills',wx:'rain'})]
 ]},
{n:380, title:"飲湖上初晴後雨二首  其二",
 text:"水光瀲灧晴方好，山色空濛雨亦奇。欲把西湖比西子，淡粧濃抹總相宜。",
 about:'The second quatrain on drinking on West Lake, clear in the morning and rainy later: one of the best-loved poems in Chinese, and the reason the lake is also called Xizi Lake.',
 c:[
 ['The water’s light brims and glitters: lovely when the sky is clear;','the hills, hazy and dim in the rain, are a wonder too.','瀲灧 · 空濛','瀲灧: water brimming and rippling, so that light plays on it. 空濛: misty and vague, as when rain veils the hills.',
  S('right','shore','day',[['sun',{x:.6,y:.22,r:.04,glint:1,t:[-1,'l2+1.2']}],['redmist',{y:.64,al:.28,col:'y',t:[-1,'l2+1.2']}],['willow',{x:.12,y:'g',s:.3}],['site',{v:'qupagoda',x:.3,y:.52,ss:.1,z:'sky'}],['boat',{x:.46,y:.73,s:.14,fig:'scholar',canopy:1,dir:1}],
   ['clouds',{y:[.04,.14],n:7,drift:1.5,at:2,mv:2}],['mist',{y:.42,mh:.2,al:[0,.75],mv:2}],['mist',{y:.5,mh:.08,al:[0,.6],mv:2}]],{far:'range',wx:'rain',wxt:['l2','end']})],
 ['If I would liken West Lake to Xi Shi,','in light make-up or in heavy, she is always lovely.','西子','Xi Shi, the beauty of Yue, the old kingdom of these parts, whom King Goujian sent to the King of Wu.',
  S('left','shore','day',[['willow',{x:.88,y:'g',s:.3}],['mist',{y:.44,mh:.2,al:[.7,.1],mv:2}],['cloudS',{x:.46,y:.36,ss:.3,z:'sky',t:['l1+.6','end']}],['fig',{k:'lady',x:.46,y:.34,h:.2,dir:1,ghost:1,halo:.25,z:'sky',noscale:1,t:['l1+.6','end'],act:['fan','l2+.8']}],
   ['sun',{x:.7,y:.2,r:.04,glint:1,at:2}],['boat',{x:[.2,.3],y:.74,s:.12,fig:'rower',dir:1,mv:2}]],{far:'range',wx:'rain',wxt:[-1,'l1e']})]
 ]},
{n:381, title:"風水洞二首和李節推  其一",
 text:"風轉鳴空穴，泉幽瀉石門。虛心聞地籟，妄意覓桃源。過客詩難好，居僧語不繁。歸瓶得冰雪，清冷慰文園。",
 about:'The Wind and Water Cave, at a temple some fifty li from Hangzhou: a great cave with a stream that never fails, and above it a smaller cave from which a cool breeze blows. Su Shi went there more than once while he served at Hangzhou; these two poems match poems by Li, the judge (節推) of the prefecture.',
 c:[
 ['The wind wheels round and sounds in the hollow cave;','the hidden spring pours out through the stone gate.','風水洞','The Wind and Water Cave: a stream runs out of the great cave, and a breeze comes from a smaller one above it.',
  S('left','valley','day',[['site',{v:'grotto',x:.56,y:.93,ss:.44}],['leaves',{kind:'leaf',n:28,wind:3.5}],['say',{x:.62,y:.6,t:['l1+.4','end']}],['falls',{x:.56,y:.76,y1:.97,w:.02,z:'fg',at:2}]],{fx:.56,wind:3})],
 ['With an empty mind I hear the piping of the earth;','idly I think of looking for the Peach Blossom Spring.','地籟 · 桃源','Zhuangzi: “You have heard the piping of men, but not the piping of earth” — the wind sounding in the hollows of the earth. In Tao Qian’s story a fisherman followed a stream through peach trees to a cave in the hills, and through it found a hidden valley whose people had fled the Qin.',
  S('right','valley','day',[['site',{v:'grotto',x:.6,y:.93,ss:.44}],['falls',{x:.6,y:.76,y1:.97,w:.02,z:'fg'}],['fig',{k:'sitter',x:.3,y:'g',h:.22,dir:1,v:0}],
   ['cloudS',{x:.32,y:.36,ss:.4,z:'sky',at:2}],['site',{v:'village',x:.32,y:.35,ss:.16,ghost:1,halo:.2,z:'sky',at:2}],['leaves',{kind:'petal',n:14,wind:1,at:2}]],{fx:.6})],
 ['For a passing guest it is hard to make a good poem;','the monk who lives here says very little.','過客','The passing guest is Su Shi himself, writing his poem at the cave; Bai Juyi had come here in 823 and left one.',
  S('left','valley','day',[['site',{v:'grotto',x:.56,y:.95,ss:.5}],['falls',{x:.56,y:.79,y1:.98,w:.022,z:'fg'}],['inscribe',{x:.38,y:.6,text:'風轉鳴空穴',cols:1,cs:.032,m:['l1','l1e'],z:'fg'}],['fig',{k:'scholar',x:.28,y:'g',h:.22,dir:1,v:0}],
   ['fig',{k:'monkstand',x:.8,y:'g',h:.22,dir:-1,at:2}]],{fx:.56})],
 ['The bottle I carry home holds ice and snow;','its clear cold will comfort the keeper of the Wen garden.','文園','Sima Xiangru, keeper of the Filial Wen Emperor’s funerary park, who suffered from a wasting thirst.',
  S('right','valley','dusk',[['site',{v:'grotto',x:.42,y:.93,ss:.38}],['falls',{x:.42,y:.8,y1:.95,w:.018,z:'fg'}],['winejar',{x:.4,y:.965,ss:.3,plain:1,noscale:1,z:'fg'}],['fig',{k:'sitter',x:.66,y:'g',h:.22,dir:-1,v:0,act:['cup','l2+.4']}],['dark',{al:[0,.25],mv:2,z:'fg'}]],{fx:.42})]
 ]},
{n:382, title:"風水洞二首和李節推  其二",
 text:"山前乳水隔塵凡，山上仙風舞檜杉。細細龍鱗生亂石，團團羊角轉空巖。馮夷窟宅非梁棟，禦寇車輿謝轡銜。世事漸艱吾欲去，永隨二子脫譏讒。",
 about:'The second poem at the Wind and Water Cave, matching Li again: the cave is the river god’s house and the wind is Liezi’s carriage, and Su Shi would follow them out of a world of slander. Questioned in 1079, he said the last couplet meant that since the New Policies affairs had grown harder and petty men more given to slander, and so he wished to leave office.',
 c:[
 ['Before the hill the milky water keeps the dusty world away;','on the hill an immortal wind dances in the junipers and firs.','乳水','Milky water: spring water running from the rock, as from the stalactites, the “stone milk”, of a cave.',
  S('left','shore','day',[['site',{v:'grotto',x:.6,y:.8,ss:.42}],['pine',{x:.5,y:.42,s:.1,seed:3}],['pine',{x:.7,y:.42,s:.09,seed:8}],['fig',{k:'scholar',x:.3,y:'g',h:.2,dir:1,v:0}],['mist',{y:.8,mh:.06,al:.6}],
   ['leaves',{kind:'leaf',n:18,wind:3,at:2}],['clouds',{y:.2,n:4,drift:3,at:2,mv:2}]],{far:'hills',wind:2})],
 ['Fine dragon scales form on the tumbled rocks;','round and round, ram’s-horn whirlwinds turn in the hollow cliff.','羊角','Zhuangzi’s great bird rises ninety thousand li on a whirlwind that curls like a ram’s horn.',
  S('right','shore','day',[['site',{v:'grotto',x:.58,y:.78,ss:.42}],['rapids',{y:.84,n:10}],
   ['whirlwind',{x:.52,y:.66,hh:.2,w:.06,at:2}],
 ['whirlwind',{x:.67,y:.68,hh:.16,w:.05,speed:3.8,at:2}],['leaves',{kind:'leaf',n:16,wind:3,at:2}],['say',{x:.64,y:.58,t:['l2+.4','end']}]],{far:'hills',wind:3,cam:[[1,.5,.5],[1.28,.58,.6]]})],
 ['The cave house of Feng Yi has no beams or pillars;','the carriage of Yukou needs no reins or bit.','馮夷 · 禦寇','Feng Yi became a water immortal and the god of the Yellow River. Lie Yukou, Liezi, “rode the wind and went, cool and fine” (Zhuangzi).',
  S('left','valley','day',[['site',{v:'grotto',x:.56,y:.95,ss:.5}],['fig',{k:'immortal',x:.56,y:.79,h:.12,dir:1,ghost:1,halo:.25,noscale:1,z:'fg',t:['l1+.4','end']}],
   ['cloudS',{x:[.9,.7],y:.3,ss:.24,z:'sky',at:2,mv:2}],['fig',{k:'immortal',x:[.9,.7],y:.28,h:.14,dir:-1,ghost:1,halo:.25,noscale:1,z:'sky',at:2,mv:2}]],{fx:.56,wind:2})],
 ['The world’s affairs grow harder; I want to go,','and follow these two for ever, free of mockery and slander.','二子','These two: Feng Yi and Liezi, the water and the wind.',
  S('right','valley','dusk',[['site',{v:'grotto',x:.6,y:.95,ss:.5}],['wall',{x:.18,y:.54,s:.05,z:'sky'}],['clouds',{y:.4,n:3,dark:1,at:1}],
   ['fig',{k:'scholar',x:[.26,.44],y:'g',h:.2,dir:1,v:0,walk:1,mv:2}],['fig',{k:'immortal',x:.6,y:.79,h:.12,dir:-1,ghost:1,halo:.25,noscale:1,z:'fg',at:2}],['cloudS',{x:.78,y:.34,ss:.2,z:'sky',at:2}],['fig',{k:'immortal',x:.78,y:.32,h:.12,dir:-1,ghost:1,halo:.25,noscale:1,z:'sky',at:2}],['mist',{y:.8,mh:.1,al:[0,.5],mv:2}]],{fx:.6})]
 ]}
);
