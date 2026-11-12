'use strict';
// Su Shi, Nos. 402–410. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// 1073, at Hangzhou: matching the poems Su Zhe sent from Luoyang, where he had examined candidates in the autumn of 1072
{n:402, title:"追和子由去歲試舉人洛下所寄詩五首暴雨初晴樓上晚景  其一",
 text:"秋後風光雨後山，滿城流水碧潺潺。煙雲好處無多子，及取昏鴉未到間。",
 about:'In the eighth month of 1072 Su Zhe was sent to Luoyang to examine candidates, and sent his brother the poems he wrote there. A year later, at Hangzhou, Su Shi matched them. These five answer Su Zhe’s quatrains on the view from the tower of the examination hall as a downpour cleared.',
 c:[
 ['The light past the turn of autumn, the hills after rain;','all through the city running water, green and babbling.','潺潺','The babble of running water. Su Zhe’s first quatrain had the rain coming down “潺潺” in the morning; here it is the streams of the city after the rain.',
  S('right','shore','day',[['wall',{x:.44,y:.5,s:.1}],['tree',{x:.34,y:.5,s:.03,autumn:1}],['willow',{x:.56,y:.5,s:.035}],['mist',{y:.44,mh:.18,al:[.9,.3],mv:1}],['willow',{x:.12,y:'g',s:.26}],['waves',{y:.62,rows:2,at:2}],['eddy',{x:.6,y:.8,r:.04,n:3,at:2}],['eddy',{x:.36,y:.74,r:.03,n:3,t:['l2+1','end']}]],{far:'layers',wx:'rain',wxt:[-3,'l1+2']})],
 ['The best of the mist and the cloud does not last long:','take it now, before the dusk crows come.','無多子','Not much, not for long: a plain Tang phrase, used by the Chan master Linji (“Huangbo’s Buddha-dharma is not so much after all”) and in a poem of Emperor Yang of Sui.',
  S('left','valley','dusk',[['ge',{x:.66,y:'r',s:.07,n:3}],['fig',{k:'schb',v:1,x:.34,y:'g',h:.22,dir:1,act:['point','l1+.5']}],['pine',{x:.16,y:'g',s:.28}],['clouds',{y:.3,n:5,drift:1}],['mist',{y:.52,mh:.12,al:[.75,.4],mv:12}],['sun',{x:.43,y:[.2,.29],r:.04,mv:12}],
 ['birds',{x:[1.08,.6],y:[.16,.3],n:7,bs:[.03,.02],dir:-1,at:2,mv:2}]],{fx:.66,far:'layers'})]
 ]},
{n:403, title:"追和子由去歲試舉人洛下所寄詩五首暴雨初晴樓上晚景  其二",
 text:"洛邑從來天地中，嵩高蒼翠北邙紅。風流耆舊消磨盡，只有青山對病翁。",
 about:'The second of the five matching Su Zhe’s quatrains from Luoyang: the old capital between Mount Song and the Beimang hills, and its last great old man.',
 c:[
 ['Luoyang has always stood at the centre of heaven and earth;','Mount Song high and dark green, the Beimang hills red.','天地中 · 北邙','The Duke of Zhou built Luoyang as “the centre of the world” (Shiji). Mount Song, the Central Peak, rises to the south-east; the long Beimang ridge to the north was the old capital’s burial ground. Su Zhe’s poem has the hills in front “red with the setting sun”.',
  S('left','valley','dusk',[['wall',{x:.6,y:'r',s:.12}],['tree',{x:.48,y:'r',s:.06,autumn:1}],['tree',{x:.72,y:'r',s:.06,seed:5}],['sun',{x:.84,y:[.26,.4],r:.045,mv:2}],['mist',{y:.5,mh:.1,al:.5}]],{fx:.6,far:'grand'})],
 ['The old worthies, men of grace, are all worn away;','only the green hills face the sick old man.','病翁','Su Shi’s note: “This means Lord Fu.” Fu Bi, the old chief minister, left the court in 1069 and later, saying he could not carry out the New Policies, retired ill to Luoyang.',
  S('right','valley','day',[['pine',{x:.16,y:'g',s:.3}],['fig',{k:'sagesit',x:.32,y:'g',h:.18,dir:1}],['fig',{k:'elder',x:.48,y:'g',h:.2,dir:-1,ghost:1,halo:.15,at:1}],['fig',{k:'elder',v:2,x:.58,y:'g',h:.2,dir:-1,ghost:1,halo:.15,at:1}],
 ['fig',{k:'elder',v:3,x:.68,y:'g',h:.2,dir:-1,ghost:1,halo:.15,at:1}]],{fx:.66,far:'layers',cam:[[1.2,.4,.6],[1,.5,.5]],cm:['l2','l2e+1.5']})]
 ]},
{n:404, title:"追和子由去歲試舉人洛下所寄詩五首暴雨初晴樓上晚景  其三",
 text:"白汗翻漿午景前，雨餘風物便蕭然。應傾半熟鵝黄酒，照見新晴水碧天。",
 about:'The third of the five matching Su Zhe’s quatrains from Luoyang: the heat before the storm, the cool after it.',
 c:[
 ['Before noon the sweat poured, like broth boiling over;','after the rain the whole scene was at once cool and clear.','白汗翻漿','Sweat streaming in the heat: Du Fu wrote of a summer when “the sweat spills over like broth”.',
  S('left','shore','day',[['willow',{x:.7,y:'g',s:.3}],['fig',{k:'schb',v:1,x:.5,y:'g',h:.24,dir:1,fan:1,at:1}],['fig',{k:'schb',v:1,x:.5,y:'g',h:.24,dir:1,at:2}],['sun',{x:.36,y:.12,r:.045,t:[-1,'l1e+1']}],
 ['mist',{y:.52,mh:.12,al:[0,.6],m:['l2+2','l2e+2.5']}]],{far:'hills',wx:'storm',wxt:['l1e-1.2','l2+2.4'],wind:2})],
 ['You must have poured the half-brewed wine, gosling-yellow,','and seen in it the new-cleared sky, blue as water.','鵝黄酒','New wine not fully brewed, the yellow of a gosling’s down; Du Fu has goslings “yellow as wine”.',
  S('right','shore','day',[['willow',{x:.12,y:'g',s:.26}],['fig',{k:'sitter',x:.34,y:'g',h:.2,dir:1,cup:1,act:['cup','l2']}],['clouds',{y:.14,n:6,drift:4,spread:[0,1],mv:2}],['sun',{x:.66,y:.3,r:.04,glint:1,at:2}]],{far:'hills',seed:14971})]
 ]},
{n:405, title:"追和子由去歲試舉人洛下所寄詩五首暴雨初晴樓上晚景  其四",
 text:"疾雷破屋雨翻河，一掃清風未覺多。應似畫師吳道子，高堂巨壁寫降魔。",
 about:'The fourth of the five matching Su Zhe’s quatrains from Luoyang: the storm itself, likened to a great wall painting.',
 c:[
 ['Sudden thunder splits the roofs, the rain turns the river over;','one clean sweep of cool wind, and it does not feel too much.','疾雷破屋','From the Zhuangzi: the perfect man is not startled though “sudden thunder splits the mountains and wind shakes the sea”.',
  S('right','shore','day',[['hut',{x:.18,y:'g',s:.16}],['hut',{x:.32,y:'g',s:.12,seed:4}],['willow',{x:.44,y:'g',s:.22}],['waves',{y:.56,rows:4}],['lightning',{x:.62,y:.16,len:.36,per:1.6,t:[-1,'l1e+.5']}],
 ['clouds',{y:.06,n:8,dark:1,drift:8,spread:[0,1],m:['l2','l2e+1']}],['leaves',{kind:'leaf',n:24,wind:3,at:2}]],{far:'hills',wx:'storm',wxt:[-3,'l2+.5'],wind:3})],
 ['It must have been like the painter Wu Daozi','painting the Defeat of Mara on a vast wall in a lofty hall.','吳道子 · 降魔','Wu Daozi, the great painter of the eighth century. His mural of the Buddha’s victory over Mara and the demon host was on the north wall of the Bodhi cloister of the Tang’an monastery at Chang’an (Zhang Yanyuan, Record of Famous Painters).',
  S('left','room','day',[['mural',{x:.58,y:.8,s:.3,pic:'crowd',at:2}],['fig',{k:'scholar',x:.24,y:.88,h:.4,dir:1,ghost:1,halo:.15,act:['point','l2+.5']}]],{win:false,bed:false})]
 ]},
{n:406, title:"追和子由去歲試舉人洛下所寄詩五首暴雨初晴樓上晚景  其五",
 text:"客路三年不見山，上樓相對夢魂間。明朝却踏紅塵去，羞向清伊照病顏。",
 about:'The last of the five matching Su Zhe’s quatrains from Luoyang: after years on the plains he sees hills from the tower, and must leave them in the morning.',
 c:[
 ['Three years on the traveller’s road without a sight of hills;','you climb the tower and face them as if in a dream.','客路三年','Su Zhe had been an education official at Chenzhou, on the flat plain of the Huai, since 1070.',
  S('right','valley','day',[['rail',{x:.42,y:.97,s:.2,n:3,wood:1,z:'fg'}],['fig',{k:'schb',v:1,x:.38,y:.92,h:.3,dir:1,z:'fg',act:['point','l2+1']}],['mist',{y:.54,mh:.6,al:[.98,.15],mv:2}],['clouds',{y:.3,n:4,drift:1}]],{fx:.66,far:'layers',cam:[[1.3,.42,.74],[1,.5,.5]],cm:['l2','l2e+1.5']})],
 ['Tomorrow you go back to tread the red dust,','ashamed to look at your sick face in the clear Yi.','紅塵 · 清伊','The red dust: the dust of the busy roads, the world of office. The Yi is the clear river south of Luoyang, which comes through the Longmen gap and joins the Luo.',
  S('left','shore','dawn',[['fig',{k:'horse',x:.8,y:'g',h:.2,dir:1}],['fig',{k:'schb',v:1,x:.46,y:'g',h:.22,dir:-1,t:[-1,'l2+.4']}],['fig',{k:'schb',v:1,x:[.48,.62],y:'g',h:.22,dir:1,walk:1,at:2,m:['l2','l2e']}],['sun',{x:.16,y:[.5,.4],r:.04,glint:1,mv:12}],['willow',{x:.9,y:'g',s:.26}]],{far:'hills'})]
 ]},
{n:407, title:"過廣愛寺見三學演師觀楊惠之塑寶山朱瑤畫文殊普賢三首  其一",
 text:"寓世身如夢，安閑日似年。敗蒲翻覆卧，破裓再三連。勸客眠風竹，長齋飲石泉。回頭萬事錯，自笑覺師賢。",
 about:'Also matching Su Zhe’s poems of 1072: leaving Luoyang, Su Zhe called at the Guang’ai monastery, met Master Yan, a monk of the “three studies” (discipline, meditation and wisdom), and saw a mountain modelled in clay by Yang Huizhi and paintings of Mañjuśrī and Samantabhadra by Zhu Yao. The first of the three is on the monk.',
 c:[
 ['Lodging in the world, the body is a dream;','at ease and idle, a day is like a year.','身如夢','The Vimalakīrti sutra: “This body is like a dream, a false seeing.”',
  S('left','valley','day',[['temple',{x:.68,y:'r',s:.11}],['pine',{x:.86,y:'g',s:.3}],['fig',{k:'sitter',monk:1,x:.66,y:'g',h:.2,dir:-1}],['sun',{x:[.2,.34],y:[.3,.22],r:.04,mv:2}],['mist',{y:.5,mh:.12,al:.4}]],{fx:.68,seed:15062})],
 ['On a worn rush mat he lies, turning this way and that;','his torn robe is patched again and again.','敗蒲 · 破裓','A worn-out rush mat and a torn monk’s robe (裓): the whole furnishing of the master’s cell.',
  S('right','room','day',[['fig',{k:'sitter',monk:1,x:.42,y:.88,h:.46,dir:1}],['beam',{x:.3,x1:.56,al:.18}],['bowl',{x:.56,y:.9,ss:.04,fill:'none'}]],{win:[.16,.14,.18,.26],bed:false,cam:[[1,.5,.5],[1.3,.44,.66]]})],
 ['He bids his guest sleep among the wind-stirred bamboo;','keeping his long fast, he drinks from the stone spring.','長齋','A lasting vegetarian fast; Du Fu says of Su Jin that he “kept a long fast before an embroidered Buddha”.',
  S('left','valley','day',[['bamboo',{x:.62,y:'g',s:.26}],['bamboo',{x:.76,y:'g',s:.3}],['bamboo',{x:.9,y:'g',s:.24}],['fig',{k:'sleeper',x:.72,y:'g',h:.13}],['fig',{k:'monkstand',x:.46,y:'g',h:.22,dir:1,say:['l1','l1e'],at:1}],
 ['rock',{x:.2,y:'g',s:.16,hr:.9,at:2}],['falls',{x:.24,y:.8,y1:.93,w:.006,bare:1,z:'fg',at:2}],['fig',{k:'sitter',monk:1,x:.34,y:'g',h:.2,dir:-1,at:2}],['bowl',{x:.29,y:.95,ss:.028,fill:'water',z:'fg',at:2}]],{fx:.3,seed:15062,wind:2})],
 ['Looking back, everything I have done was wrong;','I laugh at myself, and see that the master is wise.','覺師賢','To see that the master is wise: the guest measures his busy official life against the monk’s.',
  S('right','valley','dusk',[['temple',{x:.64,y:'r',s:.11}],['fig',{k:'sitter',monk:1,x:.7,y:'g',h:.18,dir:-1}],['fig',{k:'schb',v:1,x:[.52,.3],y:'g',h:.22,dir:-1,walk:1,mv:1,t:[-1,'l2+.3']}],['fig',{k:'schb',v:1,x:.3,y:'g',h:.22,dir:1,at:2,act:['wave','l2+.6']}]],{fx:.64,seed:15062})]
 ]},
{n:408, title:"過廣愛寺見三學演師觀楊惠之塑寶山朱瑤畫文殊普賢三首  其二",
 text:"妙跡苦難尋，茲山見幾層。亂峰螺髻出，絕澗陣雲崩。措意元同畫，觀空欲問僧。莫教林下意，終老嘆何曾。",
 about:'The second of the three poems from the Guang’ai monastery: the mountain that Yang Huizhi, a sculptor of the eighth century and a contemporary of Wu Daozi, modelled in clay. A record of painters says he made the five hundred arhats over the temple gate and a Mount Lanka in its Mountain Pavilion court, and that his work alone survived when the temples of Luoyang were burned at the end of the Tang.',
 c:[
 ['Marvellous traces are hard indeed to find:','in this mountain, how many tiers appear!','妙跡','The marvellous traces: works of the great masters, few of which survived.',
  S('left','room','day',[['dais',{x:.62,y:.86,s:.36}],['spire',{x:.55,y:.8,w:.05,hh:.36}],['spire',{x:.63,y:.8,w:.065,hh:.48}],['spire',{x:.71,y:.8,w:.045,hh:.3}],['fig',{k:'schb',v:1,x:.28,y:.88,h:.4,dir:1,act:['point','l2+.5']}]],
   {win:false,door:false,bed:false,cam:[[1,.5,.5],[1.25,.62,.52]]})],
 ['Jumbled peaks rise like spiral topknots;','in the sheer ravines the banked clouds break and fall.','螺髻','Spiral topknots, like the Buddha’s curls; Pi Rixiu likened the peaks of Lake Tai to green snail-shell topknots.',
  S('right','peaks','day',[['clouds',{y:[.18,.46],n:5,drift:2,mv:2}],['clouds',{y:[.24,.52],n:4,drift:-2,m:['l2+.6','l2e+1.5']}],['mist',{y:.82,mh:.16,al:[.4,.8],mv:2}]],{fx:.45,far:'none',mem:1})],
 ['Its conception is at bottom the same as painting’s;','contemplating emptiness, I would ask the monk.','觀空','To contemplate emptiness: the Buddhist meditation on the emptiness of all things.',
  S('left','room','day',[['dais',{x:.68,y:.86,s:.3}],['spire',{x:.62,y:.8,w:.045,hh:.32}],['spire',{x:.69,y:.8,w:.055,hh:.42}],['spire',{x:.76,y:.8,w:.04,hh:.26}],['fig',{k:'schb',v:1,x:.3,y:.88,h:.4,dir:1,say:['l2','l2e+.5']}],
 ['fig',{k:'monkstand',x:.44,y:.88,h:.4,dir:-1,at:2}]],{win:false,door:false,bed:false,scroll:[.16,'mtn',.14]})],
 ['Do not let the wish for the woods','end in old age with the sigh, “Who ever went?”','林下 · 何曾','Wei Dan, governor of Jiangxi, wrote to the monk Lingche of his plan to retire to the woods. Lingche answered: “All who meet say how good it would be to leave office; in the woods, who has ever seen one?”',
  S('right','valley','day',[['tree',{x:.2,y:'g',s:.3}],['tree',{x:.36,y:'g',s:.26,seed:4}],['pine',{x:.08,y:'g',s:.32}],['fig',{k:'sitter',x:.28,y:'g',h:.18,dir:1,ghost:1,halo:.2,at:1}],['fig',{k:'official',x:[.86,.58],y:'g',h:.22,dir:-1,walk:1,at:2,m:['l2','l2e+1']}]],{fx:.6})]
 ]},
{n:409, title:"過廣愛寺見三學演師觀楊惠之塑寶山朱瑤畫文殊普賢三首  其三",
 text:"朱瑤唐晚輩，得法尚雄深。滿寺空遺跡，何人識苦心。長廊欹雨脚，破壁撼鐘音。成壞無窮事，他年復吊今。",
 about:'The last of the three poems from the Guang’ai monastery: its paintings of Mañjuśrī and Samantabhadra, said to be by Wu Daozi but mostly by Zhu Yao, a later Tang painter of Chang’an who followed his style.',
 c:[
 ['Zhu Yao, a painter of the late Tang,','had the method, and his work is still bold and deep.','得法','To have got the method: Zhu Yao learned from Wu Daozi’s brushwork and made his name by it.',
  S('left','room','day',[['mural',{x:.56,y:.8,s:.3,pic:'disciples',seed:83}],['fig',{k:'scholar',x:.22,y:.88,h:.4,dir:1,ghost:1,halo:.15,at:1}]],{win:false,door:false,bed:false,cam:[[1,.5,.5],[1.25,.56,.52]]})],
 ['The whole temple is full of his traces, and to no end:','who sees the pains he took?','苦心','The pains he took; Du Fu, before a painted screen of pines: “I feel all the more how the good craftsman’s heart toiled.”',
  S('right','room','day',[['mural',{x:.27,y:.8,s:.2,pic:'disciples',seed:85}],['mural',{x:.73,y:.8,s:.2,pic:'disciples',seed:87,n:5}],['fig',{k:'monkstand',x:[.8,.2],y:.88,h:.38,dir:-1,walk:1,mv:1,t:[-1,'l2+.4']}],
   ['fig',{k:'schb',v:1,x:.52,y:.88,h:.38,dir:-1,at:2,act:['point','l2+.6']}]],{win:false,door:false,bed:false})],
 ['Down the long corridors the rain slants in;','the broken walls shake with the sound of the bell.','雨脚','The “feet” of the rain, its falling streaks; Du Fu: “the rain’s feet like hemp, never ceasing”.',
  S('left','valley','day',[['temple',{x:.6,y:'r',s:.14}],['pine',{x:.12,y:'g',s:.3}],['bell',{x:.34,y:.95,ss:.14,frame:1,ring:1,z:'fg',at:2}]],{fx:.6,wx:'rain',wind:2,seed:15172})],
 ['Making and unmaking, there is no end to it:','in years to come, others will mourn for today.','成壞','Coming into being and falling to ruin: in Buddhist teaching every world passes through formation, duration, decay and emptiness. Some editions read 成敗, success and failure.',
  S('right','valley','dusk',[['temple',{x:.6,y:'r',s:.14,t:[-1,'l2+1']}],['stele',{x:.42,y:.95,s:.16,broken:1,z:'fg',at:2}],['grass',{x0:.3,x1:.8,y:.97,n:30,hh:.14,autumn:1,z:'fg',at:2}],['fig',{k:'scholar',x:.56,y:'g',h:.2,dir:-1,ghost:1,halo:.15,at:2}]],{fx:.6,seed:15172})]
 ]},
// Han Jiang’s estate at Shicong, below Mount Song, matching Su Zhe’s poem of 1072
{n:410, title:"韓子華石淙莊",
 text:"絳侯百萬兵，尚畏書牘背。功名意不已，數與危機會。我公抱絕識，凜凜鎮橫潰。欲收伊呂跡，遠與巢由對。誓言雖未從，久已斷諸內。區區爲懷祖，頗覺羲之隘。此身隨造物，一葉舞澎湃。田園不早定，歸宿終安在。彼美石淙莊，每到百事廢。泉流知人意，屈折作濤瀨。寒光洗肝膈，清響跨竽籟。我舊門前客，放言不自外。園中亦何有，薈蔚可勝計。請公試回首，歲晚餘蒼檜。",
 about:'Han Jiang (Zihua), dismissed as chief minister in 1071 after a mutiny of the troops in Shaanxi, was prefect of Xu when Su Zhe passed his estate at Shicong, by a torrent below Mount Song, on his way home from Luoyang in 1072. Matching his brother’s poem, Su Shi praises Han’s wish to retire and urges him, as an old friend, to make the estate his home in good time.',
 c:[
 ['The Marquis of Jiang, with his million troops,','still feared the words on the back of a tablet.','絳侯 · 書牘背','Zhou Bo, Marquis of Jiang, who had led armies for the founder of Han, was later accused of rebellion and jailed. He bribed the jailer, who wrote on the back of his tablet the hint that saved him. Freed, he said: “I once commanded a million men, but how was I to know the power of a jailer?” (Han shu)',
  S('left','field','day',[['army',{x:[.22,.44],y:.8,h:.1,n:10,dir:1,at:1,mv:1}],['banner',{x:.56,y:.58,fs:.06,pole:.2,at:1}],['fig',{k:'rider',x:.7,y:'g',h:.24,dir:-1,at:1}],
 ['fig',{k:'bower',x:.56,y:'g',h:.22,dir:1,at:2}],['fig',{k:'servant',x:.72,y:'g',h:.22,dir:-1,at:2,say:['l2+.3','l2e']}],['scrolls',{x:.78,y:.96,s:.07,z:'fg',at:2}]],{mem:1,flat:1})],
 ['When the wish for merit and fame does not stop,','one meets with danger again and again.','危機','Zhuge Changmin of Jin sighed: “When poor and low I longed for wealth and rank; wealth and rank are sure to tread on danger.”',
  S('right','gorge','day',[['plankway',{x:.04,x1:.3,y:.44,y1:.48}],['fig',{k:'rider',x:[.06,.24],y:.45,h:.08,dir:1,walk:1,mv:12}],['rapids',{y:.78,n:8}],['clouds',{y:[-.04,.12],n:7,dark:1,drift:3,mv:2}],['lightning',{x:.62,y:.2,len:.3,per:1.8,t:['l2+.5','end']}]],{})],
 ['Our lord holds a matchless insight,','and stands, stern and upright, against the breaking flood.','鎮橫潰','To hold firm against a flood that has burst its banks: a figure for steadying the state in a crisis.',
  S('left','shore','day',[['fig',{k:'official',x:.4,y:'g',h:.26,dir:1}],['willow',{x:.18,y:'g',s:.28}],['waves',{y:.54,rows:6,t:[-1,'l2+1.5']}],['waves',{y:.62,rows:2,at:2}],['clouds',{y:.12,n:6,dark:1,drift:2,spread:[0,1],mv:2}]],{far:'hills',wind:3})],
 ['He would put away the deeds of Yi Yin and Lü Shang,','and stand far off, face to face with Chao and Xu.','伊呂 · 巢由','Yi Yin and Lü Shang, the great ministers who helped found the Shang and the Zhou (Lü Shang was fishing when King Wen found him); Chao Fu and Xu You, the hermits of Yao’s time. Offered the empire, Xu You washed his ears in the stream; Chao Fu led his calf upstream so that it should not drink the water that had washed them.',
  S('right','shore','day',[['fig',{k:'angler',x:.4,y:'g',h:.22,dir:1,ghost:1,halo:.2,at:1}],['willow',{x:.12,y:'g',s:.26}],['fig',{k:'elder',x:.36,y:'g',h:.22,dir:1,at:2}],['fig',{k:'elder',v:2,x:[.5,.66],y:'g',h:.22,dir:1,walk:1,at:2,m:['l2+.3','l2e+1']}],
   ['ox',{x:[.6,.76],y:'g',h:.2,dir:1,at:2,m:['l2+.3','l2e+1']}],['eddy',{x:.34,y:.8,r:.03,n:3,at:2}]],{far:'hills'})],
 ['Though his sworn word has not yet been granted,','he decided it long ago within himself.','誓言','By 施注’s account, Han Jiang swore at his father’s grave, when the mourning ended, to seek no more office, and at fifty asked again and again to retire, citing Wang Xizhi’s oath; his requests were refused. 查慎行 doubted that he meant it.',
  S('left','room','day',[['desk',{x:.36,y:.88,s:.18,vase:false}],['scrolls',{x:.38,y:.8,s:.08}],['fig',{k:'official',x:.5,y:.88,h:.4,dir:-1,at:1}],['fig',{k:'official',x:.58,y:.88,h:.4,dir:1,at:2}]],{win:[.66,.14,.2,.3],bed:false})],
 ['Swearing, so pettily, because of Huaizu,','Wang Xizhi seems rather narrow.','懷祖 · 羲之','Wang Xizhi despised Wang Shu (Huaizu). When Wang Shu became his superior, Xizhi, ashamed, left office and swore at his parents’ tomb never to serve again (Jin shu).',
  S('right','field','day',[['fig',{k:'official',x:.58,y:'g',h:.26,dir:-1,at:1,say:['l1','l1e']}],['fig',{k:'scholar',x:.42,y:'g',h:.26,dir:1,v:3,at:1}],['tomb',{x:.64,y:.84,s:.18,at:2}],['fig',{k:'bower',x:.4,y:'g',h:.24,dir:1,v:3,at:2}],['pine',{x:.86,y:'g',s:.3}]],{mem:1})],
 ['This body goes where the Maker takes it,','one leaf dancing on the surging waves.','造物 · 一葉','The Maker of things: the Zhuangzi speaks of roaming above with the Maker of things. One leaf: a little boat, small as a leaf on the water.',
  S('left','river','day',[['boat',{x:[.3,.5],y:[.66,.64],s:.08,fig:'none',dir:1,mv:12}],['waves',{y:.56,rows:3}],['waves',{y:.68,rows:3,at:2}],['leaves',{kind:'leaf',n:10,wind:2}]],{far:'hills',wind:3})],
 ['If fields and garden are not settled early,','where in the end will he come home to rest?','歸宿','Where one comes home to rest at night, as a bird to its roost: a last home.',
  S('right','field','dusk',[['hut',{x:.66,y:'g',s:.16}],['tree',{x:.78,y:'g',s:.3,bare:1}],['smoke',{x:.66,y:.74,len:.12}],['fig',{k:'rider',x:[.08,.36],y:'g',h:.2,dir:1,walk:1,mv:1}],['birds',{x:[.2,.74],y:[.2,.5],n:6,bs:[.024,.012],dir:1,at:2,mv:2}]],{})],
 ['That lovely estate at Shicong:','whoever comes there lets every business go.','石淙','Su Zhe’s note: in the stream there are rocks called cong (淙); Empress Wu once feasted her court there, and the inscriptions survive. The place lies south-east of Dengfeng, below Mount Song.',
  S('left','valley','day',[['falls',{x:.66,y:.46,y1:.86,w:.016}],['pav',{x:.84,y:'r',s:.08}],['pine',{x:.92,y:'g',s:.3}],['fig',{k:'scholar',x:[.26,.46],y:'g',h:.24,dir:1,walk:1,mv:1,t:[-1,'l2+.3']}],['fig',{k:'sitter',x:.48,y:'g',h:.22,dir:1,at:2}]],{fx:.66})],
 ['The spring water knows what people want,','and bends and turns to make rapids and shallows.','濤瀨','Waves and rapids over shallow stones; Yang Xiong wrote of “the depths of the Xiang, its waves and rapids”.',
  S('right','valley','day',[['falls',{x:.42,y:.42,y1:.7,w:.012}],['falls',{x:.5,y:.7,y1:.9,w:.016,at:2}],['eddy',{x:.5,y:.93,r:.04,n:3,z:'fg',at:2}],['pine',{x:.2,y:'g',s:.3}],['rock',{x:.66,y:'g',s:.14}]],{fx:.42,cam:[[1.2,.42,.5],[1,.5,.6]]})],
 ['Its cold light washes heart and breast;','its clear sound outdoes the reed organ and the pipes of heaven.','竽籟','The yu, a large mouth organ of reeds; the pipes, which in the Zhuangzi are the sounds the wind draws from every hollow.',
  S('right','valley','dawn',[['falls',{x:.62,y:.44,y1:.86,w:.016}],['fig',{k:'sitter',x:.4,y:'g',h:.22,dir:1}],['pine',{x:.16,y:'g',s:.3}],['mist',{y:.6,mh:.1,al:.5}]],{fx:.62,cam:[[1,.5,.5],[1.25,.52,.62]]})],
 ['I was a guest at your gate of old,','and speak freely, not as an outsider.','門前客','A guest at the gate: one who has called on a great man. Li Shizhi, dismissed as chief minister: “Ask the guests at my gate how many came this morning.”',
  S('right','field','day',[['gatehouse',{x:.66,y:.8,s:.16,open:1}],['fig',{k:'scholar',v:0,x:[.1,.36],y:'g',h:.24,dir:1,walk:1,mv:1}],['fig',{k:'official',x:.52,y:'g',h:.24,dir:-1,at:2}],['say',{x:.4,y:.7,t:['l2+.3','l2e+1']}]],{flat:1})],
 ['And what is there in the garden?','A dense green growth beyond all counting.','薈蔚','Dense and luxuriant: the words come from the Book of Songs.',
  S('left','valley','day',[['bamboo',{x:.2,y:'g',s:.26,at:2}],['tree',{x:.36,y:'g',s:.3,at:2}],['willow',{x:.5,y:'g',s:.26,t:['l2+.4','end']}],['tree',{x:.64,y:'g',s:.26,seed:7,t:['l2+.8','end']}],['flowers',{x:.44,y:'g',n:6,z:'fg',at:2}],['grass',{x0:.14,x1:.76,y:.98,n:40,hh:.12,z:'fg',at:2}],['pine',{x:.86,y:'g',s:.3}],['mist',{y:.5,mh:.14,al:.4}]],{fx:.5})],
 ['I beg you, my lord, to look back:','when the year grows late, the dark junipers remain.','蒼檜','Junipers are evergreen: they are what is left when the year turns cold (“Only when the year turns cold do we know that the pine and the cypress are the last to fade,” Analects). Su Zhe’s poem ends with planting ten thousand junipers.',
  S('right','field','day',[['plant',{k:'cypress',x:.34,y:'g',s:.3}],['plant',{k:'cypress',x:.46,y:'g',s:.34,seed:9}],['fig',{k:'official',x:[.56,.76],y:'g',h:.22,dir:1,walk:1,mv:1,t:[-1,'l2+.3']}],['fig',{k:'official',x:.76,y:'g',h:.22,dir:-1,at:2}],['snowcover',{}]],{wx:'snow'})]
 ]}
);
