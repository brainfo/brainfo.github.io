'use strict';
// Su Shi, Nos. 260–273. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:260, title:"十月二日將至渦口五里所遇風留宿",
 text:"長淮久無風，放意弄清快。今朝雪浪滿，始覺平野隘。兩山控吾前，吞吐久不嘬。孤舟繫桑本，終夜舞澎湃。舟人更傳呼，弱纜恃菅蒯。平生傲憂患，久矣恬百怪。鬼神欺吾窮，戲我聊一噫。瓶中尚有酒，信命誰能戒。",
 about:'On the second day of the tenth month of 1071, sailing down the Huai, Su Shi was held up by wind five li short of Guokou and spent the night moored.',
 c:[
 ['The long Huai had long been windless;','I gave myself up to its clear delight.','',' ',
  S('left','river','day',[
 ['boat',{x:[.3,.62],y:.82,s:.26,fig:'scholar',canopy:1,mv:2}]
 ],{far:'flat'})],
 ['This morning, snowy waves everywhere;','only now I feel how cramped the plain is.','',' ',
  S('right','river','dawn',[
 ['waves',{y:.68,rows:4}],
 ['waves',{y:.55,rows:3,at:2}],
 ['boat',{x:.42,y:.8,s:.22,fig:'rower'}]
 ],{far:'flat',wind:3})],
 ['Two mountains bar the way before me,','swallowing and spitting out the waves, never gulping.','',' ',
  S('left','gorge','day',[
 ['waves',{y:.68,rows:5}],
 ['eddy',{x:.24,y:.76,r:.04,n:4,at:2}],
 ['eddy',{x:.78,y:.74,r:.04,n:4,at:2}],
 ['rapids',{y:.7,n:5,at:2}],
 ['boat',{x:[.62,.52],y:[.94,.86],s:.2,fig:'rower',mv:1}]
 ],{far:'none'})],
 ['My lone boat, tied to a mulberry trunk,','dances all night on the pounding waves.','',' ',
  S('right','shore','dusk',[
 ['tree',{x:.24,y:'g',s:.38,seed:2604}],
 ['boat',{x:.44,y:.845,s:.26,fig:'scholar',canopy:1}],
 ['waves',{y:.6,rows:4,at:2}],
 ['dark',{al:[0,.5],mv:2,z:'fg'}]
 ],{wind:2.5,bankY:.9})],
 ['The boatmen shout to one another in turn;','a weak hawser of grass rope is all we trust.','菅蒯','Rushes and sedge: rope twisted from grasses.',
  S('left','shore','night',[
 ['waves',{y:.56,rows:3}],
 ['boat',{x:.32,y:.86,s:.22,fig:'none'}],
 ['haulers',{x:.6,y:'g',h:.2,n:3,bx:.42,by:.93}],
 ['torch',{x:.82,y:.99,bearer:.36,z:'fg'}],
 ['say',{x:.62,y:.66,t:['l1','l1+1.6']}],
 ['say',{x:.68,y:.66,t:['l1+.8','l1+2.4']}],
 ['say',{x:.74,y:.66,t:['l1+1.6','l1e+.3']}],
 ['say',{x:.8,y:.6,t:['l1+2.2','l2']}]
 ],{wind:2,cam:[[1,.5,.5],[1.3,.5,.72]]})],
 ['All my life I have scorned trouble;','long since at ease with a hundred strange things.','',' ',
  S('right','river','night',[
 ['boat',{x:.4,y:.84,s:.3,fig:'scholar',canopy:1}],
 ['waves',{y:.74,rows:4}],
 ['dark',{al:[0,.55],mv:2,z:'fg'}],
 ['lamps',{x:.27,x1:.27,y:.785,n:1,z:'fg',at:2}]
 ],{far:'flat',wind:2})],
 ['The ghosts and gods mock my poverty,','teasing me with a single breath.','',' ',
  S('left','river','night',[
 ['wghosts',{x:.5,y:.72,n:3,ss:.2,k:.8,spread:.14}],
 ['windgod',{x:.68,y:.54,ss:.36,dir:-1,at:2}],
 ['waves',{y:.6,rows:4}],
 ['boat',{x:.32,y:.8,s:.22,fig:'scholar',canopy:1}],
 ['leaves',{kind:'leaf',n:24,wind:-4,at:2}]
 ],{wind:2.5,far:'flat'})],
 ['There is still wine in the jar;','trusting fate, who could abstain?','',' ',
  S('right','shore','night',[
 ['tree',{x:.2,y:'g',s:.36,seed:2604}],
 ['boat',{x:.66,y:.86,s:.24,canopy:1,fig:'none'}],
 ['winejar',{x:.36,y:.95,ss:.12,plain:1,z:'fg',at:1}],
 ['fig',{k:'scholar',x:.46,y:'g',h:.3,dir:-1,v:0,at:1}],
 ['fig',{k:'drinker',x:.46,y:'g',h:.3,dir:-1,at:2}]
 ],{wind:1.5,bankY:.9})]
 ]},
{n:261, title:"出潁口初見淮山是日至壽州",
 text:"我行日夜向江海，楓葉蘆花秋興長。長淮忽迷天遠近，青山久與船低昂。壽州已見白石塔，短棹未轉黄茅岡。波平風軟望不到，故人久立烟蒼茫。",
 about:'Leaving the mouth of the Ying, Su Shi first saw the hills along the Huai, and that day reached Shouzhou.',
 c:[
 ['Day and night my road runs toward river and sea;','maple leaves and reed flowers — long autumn moods.','',' ',
  S('left','river','day',[
 ['tree',{x:.84,y:'g',s:.42,autumn:1,z:'fg'}],
 ['plant',{k:'reed',x:.64,y:.99,s:.24,dry:1,z:'fg'}],
 ['plant',{k:'reed',x:.52,y:.99,s:.2,dry:1,seed:7,z:'fg'}],
 ['boat',{x:[.22,.42],y:.78,s:.2,fig:'scholar',canopy:1,mv:1}],
 ['leaves',{kind:'leaf',n:22,wind:2,at:2}]
 ],{far:'mtn',bank:1,cam:[[1.25,.3,.6],[1.25,.7,.6]]})],
 ['On the long Huai I lose track of how near or far the sky is;','the green hills keep rising and falling with the boat.','',' ',
  S('right','river','day',[
 ['mist',{y:.48,mh:.22,al:[.25,.95],mv:1,at:1}],
 ['waves',{y:.7,rows:4,at:2}],
 ['boat',{x:[.34,.5],y:.82,s:.24,fig:'rower',mv:2}]
 ],{far:'mtn'})],
 ['Already I see the white stone pagoda of Shouzhou,','but my short oar has not yet rounded the ridge of yellow grass.','',' ',
  S('left','river','day',[
 ['pagoda',{x:.7,y:.52,s:.05,t:['l1+.3','end+2']}],
 ['knoll',{x:.34,y:'g',s:.44,ochre:1}],
 ['boat',{x:[.94,.74],y:.78,s:.2,fig:'rower',dir:-1,mv:2}]
 ],{far:'mtn',bank:1})],
 ['The waves calm, the wind soft, still I cannot see you —','my old friend has long been standing in the misty haze.','',' ',
  S('right','shore','day',[
 ['boat',{x:[.8,.62],y:.7,s:.2,fig:'scholar',canopy:1,dir:-1,mv:1}],
 ['mist',{y:.66,mh:.2,al:.9}],
 ['fig',{k:'official',x:.28,y:'g',h:.22,dir:1,at:2}],
 ['mist',{y:.9,mh:.12,al:.55,z:'fg'}]
 ],{})]
 ]},
{n:262, title:"壽州李定少卿出餞城東龍潭上",
 text:"山鴉噪處古靈湫，亂沫浮涎繞客舟。未暇燃犀照奇鬼，欲將燒燕出潛虬。使君惜別催歌管，村巷驚呼聚玃猴。此地他年頌遺愛，觀魚并記老莊周。",
 about:'Li Ding, prefect of Shouzhou, gave Su Shi a farewell feast at the Dragon Pool east of the city.',
 c:[
 ['Where the mountain crows clamour lies an ancient spirit pool;','tangled foam and floating slime circle the traveller’s boat.','靈湫','A pool where a spirit, or a dragon, lives.',
  S('left','shore','day',[
 ['crows',{x:.62,y:.26,n:8}],
 ['eddy',{x:.36,y:.76,r:.05,n:3}],
 ['boat',{x:[1.1,.56],y:.8,s:.22,fig:'scholar',canopy:1,dir:-1,mv:2}],
 ['eddy',{x:.56,y:.84,r:.07,n:6,at:2}],
 ['pine',{x:.86,y:.99,s:.4,z:'fg'}]
 ],{far:'mtn'})],
 ['No time to burn a rhinoceros horn to light up the strange ghosts;','I would rather roast swallows to lure out the hidden dragon.','燃犀 · 燒燕','Wen Qiao burned a rhinoceros horn to see the monsters in the deep; dragons are said to love roast swallow.',
  S('right','shore','night',[
 ['wghosts',{x:.48,y:.72,n:3,ss:.22,k:.8,spread:.12,at:1}],
 ['dragon',{x:[.7,.62],y:[.86,.56],ss:.24,dir:-1,ghost:1,at:2,mv:2}],
 ['torch',{x:.22,y:.97,bearer:.36,z:'fg'}]
 ],{})],
 ['The governor, sorry to part, calls for songs and pipes;','in the village lanes, startled cries — they gather like monkeys.','玃猴','Apes and monkeys: the gaping, chattering crowd.',
  S('right','shore','day',[
 ['fig',{k:'official',x:.16,y:'g',h:.32,dir:1,say:['l1','l1e']}],
 ['fig',{k:'scholar',x:.27,y:'g',h:.32,dir:-1}],
 ['fig',{k:'fluter',x:.38,y:'g',h:.3,dir:-1}],
 ['fig',{k:'villager',x:[1.06,.56],y:'g',h:.3,dir:-1,walk:1,at:2,m:['l2','l2e+1'],say:['l2e+1','l2e+3']}],
 ['fig',{k:'oldfarmer',x:[1.12,.66],y:'g',h:.28,dir:-1,walk:1,at:2,m:['l2+.3','l2e+1.6']}],
 ['fig',{k:'child',x:[1.08,.49],y:.96,h:.17,dir:-1,walk:1,at:2,m:['l2+.6','l2e+.8'],z:'fg'}],
 ['fig',{k:'farmwife',x:[1.16,.74],y:.97,h:.29,dir:-1,walk:1,at:2,m:['l2+.9','l2e+2'],z:'fg'}]
 ],{})],
 ['In years to come this place will sing of your lingering kindness,','and remember too old Zhuang Zhou, who watched the fish.','觀魚','Zhuangzi watched the fish from the bridge over the Hao, which runs through this region.',
  S('left','shore','day',[
 ['stele',{x:.34,y:'g',s:.14}],
 ['fig',{k:'bower',x:.44,y:'g',h:.28,dir:-1}],
 ['fish',{y:.62,y1:.8,n:6,at:2}],
 ['fig',{k:'elder',x:.68,y:'g',h:.3,dir:-1,ghost:1,halo:.15,at:2}]
 ],{})]
 ]},
// Late 1071, down the Huai: seven quatrains on the sights of Haozhou; the Sengqie pagoda at Sizhou; Turtle Hill
{n:263, title:"濠州七絕 塗山",
 text:"川鎖支祁水尚渾，地理汪罔骨應存。樵蘇已入黄能廟，烏鵲猶朝禹會村。",
 about:HAO('Mount Tu, where Yu the Great is said to have married and to have held his great assembly of the lords.'),
 c:[
 ['The river still locks up Zhiqi, its waters still muddy;','in the earth, the bones of Wangwang must remain.','支祁 · 汪罔','Wuzhiqi, a water monster like an ape that Yu chained beneath a mountain; Wangwang, the giant whom Yu put to death — his bones filled a cart.',
  S('left','shore','day',[
 ['redmist',{y:.68,al:.32,col:'y'}],
 ['wuzhiqi',{x:.52,y:.8,ss:.3}],
 ['waves',{y:.72,rows:3}],
 ['bigbone',{x:.7,y:.98,ss:.4,z:'fg',noscale:1,at:2}]
 ],{far:'mtn',bankY:.95})],
 ['Woodcutters have already gone into the temple of the Yellow Bear;','crows and magpies still pay court at Yu’s Assembly Village.','黄能 · 禹會','Yu’s father Gun was turned into a yellow bear (or a three-legged turtle); the village where the lords gathered still bears Yu’s name.',
  S('right','valley','dusk',[
 ['temple',{x:.3,y:'r',s:.16}],
 ['fig',{k:'woodcutter',x:[.56,.36],y:'g',h:.32,dir:-1,walk:1,mv:1}],
 ['site',{v:'village',x:.72,y:.72,ss:.2,z:'sky'}],
 ['crows',{x:.72,y:.46,n:12,at:2}]
 ],{})]
 ]},
{n:264, title:"濠州七絕 彭祖廟",
 text:"跨歷商周看盛衰，欲將齒髮鬬蛇龜。空餐雲母連山盡，不見蟠桃著子時。",
 about:HAO('the temple of Peng Zu, the Chinese Methuselah, who was said to have lived eight hundred years.'),
 c:[
 ['He lived through Shang and Zhou, watching them rise and fall,','and would pit his teeth and hair against the snake and the tortoise.','彭祖','Peng Zu, said to have lived from the Xia into the Zhou dynasty.',
  S('left','valley','day',[
 ['site',{v:'palace',x:.68,y:.5,ss:.24,ghost:1,halo:.2,z:'sky',t:['l1+.3','l2+.6']}],
 ['fig',{k:'elder',x:.4,y:'g',h:.34,dir:1}],
 ['turtle',{x:[.96,.66],y:.97,ss:.45,dir:-1,z:'fg',noscale:1,at:2,mv:2}]
 ],{})],
 ['In vain he ate mica till the hills were stripped bare;','he never saw the flat peach of heaven bear its fruit.','雲母 · 蟠桃','Immortals were said to eat mica; the peach tree of the Queen Mother of the West fruits once in three thousand years.',
  S('right','peaks','day',[
 ['fruit',{x:.26,y:'g',s:.4,flower:1,col:[236,150,160],at:1}],
 ['fruit',{x:.26,y:'g',s:.4,col:[236,150,160],at:2}],
 ['fig',{k:'elder',x:.5,y:'g',h:.32,dir:-1,at:1}],
 ['bowl',{x:.58,y:'g',ss:.05}]
 ],{fx:.66,bank:1})]
 ]},
{n:265, title:"濠州七絕 逍遥臺",
 text:"常怪劉伶死便埋，豈伊忘死未忘骸。烏鳶奪得與螻蟻，誰信先生無此懷。",
 about:HAO('the Terrace of Free Roaming, named after Zhuangzi.'),
 c:[
 ['I have always wondered at Liu Ling — “Where I die, bury me” —','had he forgotten death, but not his bones?','劉伶','Liu Ling of the Jin rode about drinking, with a servant behind him carrying a spade: “Wherever I die, bury me there.”',
  S('right','field','day',[
 ['fig',{k:'drinker',x:[.2,.56],y:'g',h:.38,dir:1,walk:1,mv:1}],
 ['fig',{k:'spademan',x:[.04,.4],y:'g',h:.36,dir:1,walk:1,mv:1}],
 ['tomb',{x:.74,y:.93,s:.2,ghost:1,halo:.15,at:2}]
 ],{})],
 ['To the crows and kites, or the ants and crickets — whose to give?','Who would believe the Master had no such thought?','烏鳶 · 螻蟻','Zhuangzi, asked not to be left unburied for the crows and kites, replied that underground the ants would eat him: why rob one to give to the other?',
  S('right','field','dusk',[
 ['crows',{x:.46,y:.28,n:8}],
 ['dais',{x:.54,y:.9,s:.4}],
 ['ants',{x0:.3,x1:.7,y:.95,n:16}],
 ['fig',{k:'sage',x:.2,y:'g',h:.3,dir:1,pose:'talk',at:2}]
 ],{})]
 ]},
{n:266, title:"濠州七絕 觀魚臺",
 text:"欲將同異較錙銖，肝膽猶能楚越如。若信萬殊歸一理，子今知我我知魚。",
 about:HAO('the Fish-Watching Terrace by the Hao, where Zhuangzi and Huizi argued whether a man can know the joy of fish.'),
 c:[
 ['If you weigh sameness and difference to the last grain,','liver and gall can be as far apart as Chu and Yue.','肝膽 · 楚越','Zhuangzi: “Seen from their differences, liver and gall are as far apart as Chu and Yue.”',
  S('left','shore','day',[
 ['flatbridge',{x:.48,y:.86,s:.34,near:1}],
 ['fig',{k:'scholar',x:.41,y:.82,h:.28,dir:1,near:1,v:0,say:['l1','l1e'],at:1}],
 ['fig',{k:'schb',x:.56,y:.82,h:.28,dir:-1,near:1,at:1}],
 ['fig',{k:'scholar',x:.38,y:.82,h:.28,dir:-1,near:1,v:0,at:2}],
 ['fig',{k:'schb',x:.6,y:.82,h:.28,dir:1,near:1,at:2}]
 ],{})],
 ['But if you trust that all differences return to one principle,','then you know me, and I know the fish.','知魚','“You are not a fish — how do you know the joy of fish?” “You are not I — how do you know I do not know?”',
  S('right','shore','day',[
 ['flatbridge',{x:.46,y:.86,s:.34,near:1}],
 ['fig',{k:'scholar',x:.39,y:.82,h:.28,dir:1,near:1,v:0,act:['point','l2+.3']}],
 ['fig',{k:'schb',x:.54,y:.82,h:.28,dir:-1,near:1}],
 ['fish',{y:.6,y1:.76,n:7,at:2}]
 ],{})]
 ]},
{n:267, title:"濠州七絕 虞姬墓",
 text:"帳下佳人拭淚痕，門前壯士氣如雲。倉黄不負君王意，只有虞姬與鄭君。",
 about:HAO('the tomb of Lady Yu, the consort of Xiang Yu, who died with him when the Han armies surrounded him at Gaixia.'),
 c:[
 ['Beneath the tent the beauty wipes away her tears;','before the gate the warriors’ spirit rises like clouds.','',' ',
  S('left','field','night',[
 ['tents',{x:.34,y:'g',s:.34}],
 ['fig',{k:'ladyweep',x:.42,y:.97,h:.32,dir:1,z:'fg'}],
 ['banner',{x:.62,y:.5,fs:.08,pole:.4,at:2}],
 ['fig',{k:'warrior',x:.72,y:'g',h:.36,dir:-1,at:2}],
 ['fig',{k:'warrior',x:.82,y:'g',h:.35,dir:-1,at:2}],
 ['clouds',{y:[.5,.26],n:3,at:2,mv:2}]
 ],{})],
 ['In the rout, those who did not fail their king','were only Lady Yu and Lord Zheng.','鄭君','Zheng Jun, once Xiang Yu’s officer, served the Han but would never call his old lord by name.',
  S('right','field','dusk',[
 ['army',{x:[.62,.2],y:.46,h:.09,n:10,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:1,mv:1}],
 ['tomb',{x:.58,y:.9,s:.26}],
 ['plant',{k:'umbel',x:.08,y:.99,s:.2,z:'fg'}],
 ['fig',{k:'lady',x:.36,y:'g',h:.3,dir:1,ghost:1,halo:.15,noscale:1,at:2}],
 ['fig',{k:'official',x:.26,y:'g',h:.32,dir:1,ghost:1,halo:.15,noscale:1,at:2}]
 ],{})]
 ]},
{n:268, title:"濠州七絕 四望亭",
 text:"頹垣破礎沒柴荆，故老猶言短李亭。敢請使君重起廢，落霞孤鶩換新銘。",
 about:HAO('the Pavilion of Four Views, built by the Tang poet Li Shen, “Short Li”.'),
 c:[
 ['Fallen walls and broken plinths sunk in brushwood;','the old folk still call it Short Li’s Pavilion.','短李','The Tang poet Li Shen, who was short of stature.',
  S('left','field','day',[
 ['site',{v:'chugong',x:.56,y:.94,ss:.42}],
 ['brushheap',{x:.36,y:.96,s:.16}],
 ['fig',{k:'oldfarmer',x:[1.06,.8],y:'g',h:.3,dir:-1,walk:1,mv:2,say:['l2e','l2e+2']}]
 ],{})],
 ['May I ask you, Governor, to raise up what has fallen,','and put up a new inscription: “sunset clouds and a lone duck”?','落霞孤鶩','From Wang Bo’s preface to the Prince Teng’s Pavilion: “Sunset clouds fly with a lone wild duck.”',
  S('right','valley','dusk',[
 ['pavilion',{x:.4,y:'r',s:.16,t:['l1+.5','end+2']}],
 ['redmist',{y:.3,al:[.05,.42],mv:2}],
 ['sun',{x:.66,y:.42,r:.04}],
 ['birds',{x:[.84,.52],y:[.44,.34],n:1,bs:.03,dir:-1,at:2,mv:2}]
 ],{})]
 ]},
{n:269, title:"濠州七絕 浮山洞",
 text:"人言洞府是鰲宮，升降隨波與海通。共坐船中那得見，乾坤浮水水浮空。",
 about:HAO('the Cave of Floating Mountain, said to rise and fall with the water.'),
 c:[
 ['People say the grotto is the palace of the great sea turtle,','rising and sinking with the waves, open to the sea.','鰲','The giant turtle of the eastern sea, said to carry the islands of the immortals on its back.',
  S('left','river','day',[
 ['aoturtle',{x:.56,y:[.94,.84],ss:.46,mv:2}],
 ['waves',{y:.74,rows:4,at:2}]
 ],{far:'flat'})],
 ['Sitting together in the boat, how could we see?','Heaven and earth float on the water, and the water floats on the void.','',' ',
  S('right','river','day',[
 ['clouds',{y:.22,n:4}],
 ['clouds',{y:.68,n:3,at:2}],
 ['junk',{x:.42,y:.84,s:.3,poet:1,listen:1,banner:false}]
 ],{far:'mtn',hz:.56,cam:[[1.3,.42,.68],[1,.5,.5]]})]
 ]},
{n:270, title:"泗州僧伽塔",
 text:"我昔南行舟繫汴，逆風三日沙吹面。舟人共勸禱靈塔，香火未收旂脚轉。回頭頃刻失長橋，却到龜山未朝飯。至人無心何厚薄，我自懷私欣所便。耕田欲雨刈欲晴，去得順風來者怨。若使人人禱輒遂，造物應須日千變。今我身世兩悠悠，去無所逐來無戀。得行固願留不惡，每到有求神亦倦。退之舊云三百尺，澄觀所營今已換。不嫌俗士污丹梯，一看雲山繞淮甸。",
 about:'At Sizhou on the Huai stood the pagoda of Sengqie, a Central Asian monk of the Tang revered as a saint by boatmen. Su Shi recalls praying there for a fair wind years before.',
 c:[
 ['Long ago, travelling south, I moored my boat on the Bian;','for three days a headwind blew sand in my face.','',' ',
  S('left','river','day',[
 ['willow',{x:.8,y:'g',s:.3}],
 ['boat',{x:.62,y:.8,s:.26,fig:'scholar',canopy:1}],
 ['redmist',{y:.5,al:[0,.45],col:'y',mv:2}],
 ['redmist',{y:.72,al:[0,.32],col:'y',mv:2}],
 ['dust',{x:.5,y:.8,w:1,hh:.3,n:100,at:2}]
 ],{wind:2.5,far:'flat',bank:1,mem:1})],
 ['The boatmen urged me to pray at the holy pagoda;','before the incense had burned out, the pennants swung round.','',' ',
  S('right','field','day',[
 ['pagoda',{x:.26,y:.8,s:.16}],
 ['altar',{x:.42,y:.96,ss:.22,z:'fg'}],
 ['fig',{k:'bower',x:.56,y:'g',h:.3,dir:-1}],
 ['fig',{k:'villager',x:.66,y:'g',h:.3,dir:-1}],
 ['banner',{x:.74,y:.5,fs:.12,pole:.4,wind:.25,at:1}],
 ['banner',{x:.74,y:.5,fs:.12,pole:.4,wind:3,at:2}],
 ['leaves',{kind:'leaf',n:34,wind:4,at:2}]
 ],{flat:1})],
 ['I turned my head — in a moment the long bridge was gone;','I reached Turtle Hill before breakfast.','',' ',
  S('left','river','dawn',[
 ['bridge',{x:.22,y:.53,s:.2,t:[-1,'l1e']}],
 ['junk',{x:[.3,.5],y:.82,s:.24,sail:1,wind:1.5,mv:12}],
 ['site',{v:'hermit',x:.8,y:.66,ss:.22,at:2}]
 ],{far:'mtn'})],
 ['The Perfect One has no heart — how could he favour anyone?','It was I who nursed my own wish, glad of what suited me.','至人','The perfected man of Zhuangzi, without self or desire.',
  S('right','room','day',[
 ['fig',{k:'monk',x:.3,y:.88,h:.34,dir:1}],
 ['altar',{x:.48,y:.9,ss:.2}],
 ['smoke',{x:.48,y:.74,len:.2}],
 ['fig',{k:'youngsch',x:.68,y:.9,h:.4,dir:-1,act:['bow','l2']}],
 ['junk',{x:.56,y:.46,s:.18,sail:1,wind:1.5,ghost:1,halo:.15,z:'fg',noscale:1,at:2}]
 ],{win:false,scroll:[.3,'char',.12],mem:1})],
 ['The ploughman wants rain, the reaper wants sun;','the traveller going is glad of a fair wind, the one coming complains.','',' ',
  S('left','shore','day',[
 ['sun',{x:.74,y:.22,r:.04}],
 ['fig',{k:'farmer',x:.3,y:'g',h:.3,dir:1,work:1}],
 ['fig',{k:'reaper',x:.7,y:'g',h:.3,dir:-1}],
 ['millet',{x0:.58,x1:.86,y:1,n:14,hh:.12,z:'fg'}],
 ['junk',{x:[-.08,.44],y:.64,s:.14,sail:1,wind:2,at:2,mv:2}],
 ['boat',{x:[1.06,.82],y:.6,s:.1,fig:'rower',dir:-1,at:2,mv:2}]
 ],{wind:2})],
 ['If everyone who prayed had his prayer granted,','the Creator would have to change a thousand times a day.','',' ',
  S('right','sky','day',[
 ['clouds',{y:.4,n:6}],
 ['sun',{x:.3,y:.3,r:.05,at:1}],
 ['rays',{x:.3,y:.3,al:.14,at:1}],
 ['moon',{x:.66,y:.3,r:.04,k:.6,t:['l2+1.5','end+2']}],
 ['clouds',{y:.22,n:4,dark:1,drift:8,t:['l1+1.5','l2+2.5']}]
 ],{wx:'rain',wxt:['l1+1.5','l2+1.5']})],
 ['Now my life and the world both drift on;','going, I chase nothing; coming, I long for nothing.','',' ',
  S('left','river','dusk',[
 ['boat',{x:[.3,.52],y:.84,s:.24,fig:'scholar',canopy:1,mv:12}],
 ['geese',{x:[1.05,.3],y:.32,n:5,ss:.04,dir:-1,at:2,mv:2}]
 ],{far:'layers'})],
 ['To travel was my wish, but staying is not bad;','if I came begging every time, even a god would weary.','',' ',
  S('right','room','day',[
 ['fig',{k:'monk',x:.3,y:.88,h:.32,dir:1}],
 ['altar',{x:.48,y:.9,ss:.2}],
 ['fig',{k:'scholar',x:.7,y:.9,h:.4,dir:-1,v:0,at:1}],
 ['fig',{k:'scholar',x:[.7,1.14],y:.9,h:.4,dir:1,v:0,walk:1,at:2,mv:2}]
 ],{win:false})],
 ['Han Yu once said it was three hundred feet;','what Chengguan built has since been replaced.','退之 · 澄觀','Han Yu wrote of the pagoda’s height; the monk Chengguan rebuilt it.',
  S('left','field','day',[
 ['pagoda',{x:.5,y:.76,s:.3,ghost:1,halo:.2,at:1}],
 ['pagoda',{x:.5,y:.76,s:.17,at:2}],
 ['fig',{k:'monkstand',x:.72,y:.97,h:.3,dir:-1,z:'fg'}]
 ],{flat:1})],
 ['If you don’t mind a vulgar man soiling your red stair,','let me climb and see the clouded hills ring the Huai plain.','丹梯','The red-painted stair inside the pagoda.',
  S('right','river','day',[
 ['clouds',{y:.44,n:5,at:2}],
 ['mist',{y:.5,mh:.1,al:.6}],
 ['fig',{k:'scholar',x:[.06,.3],y:.9,h:.34,dir:1,walk:1,mv:1,near:1}],
 ['rail',{x:.42,y:1.01,s:.84,z:'fg'}]
 ],{far:'range',cam:[[1.3,.3,.7],[1,.5,.5]],cm:['l2','end-2']})]
 ]},
{n:271, title:"龜山",
 text:"我生飄蕩去何求，再過龜山歲五周。身行萬里半天下，僧卧一庵初白頭。地隔中原勞北望，潮連滄海欲東游。元嘉舊事無人記，故壘摧頹今在不。",
 about:'Turtle Hill, at Xuyi on the Huai: Su Shi passes it again five years after his last visit, in 1066.',
 c:[
 ['My life drifts — what is it I seek?','I pass Turtle Hill again after five years.','',' ',
  S('left','river','day',[
 ['site',{v:'hermit',x:.76,y:.7,ss:.24}],
 ['mist',{y:.6,mh:.26,al:[1,0],mv:2}],
 ['boat',{x:[.3,.54],y:.82,s:.24,fig:'scholar',canopy:1,mv:12}]
 ],{far:'mtn'})],
 ['I have travelled ten thousand li, half the empire;','the monk has lain in one cell till his head turned white.','',' ',
  S('right','room','day',[
 ['fig',{k:'monk',x:.34,y:.88,h:.34,dir:1}],
 ['lamp2',{x:.5,y:.9,ss:.24}],
 ['fig',{k:'scholar',x:[1.06,.64],y:.9,h:.4,dir:-1,walk:1,mv:1}]
 ],{win:[.1,.14,.2,.3],cam:[[1,.5,.5],[1.3,.44,.62]]})],
 ['The land cut off from the central plain, I strain to look north;','the tide joins the blue sea, I long to wander east.','',' ',
  S('left','shore','dusk',[
 ['fig',{k:'scholar',x:.62,y:'g',h:.36,dir:-1,v:0,at:1}],
 ['fig',{k:'scholar',x:.62,y:'g',h:.36,dir:1,v:0,pose:'point',at:2}],
 ['geese',{x:[.84,.12],y:.3,n:5,ss:.03,dir:-1,mv:1,at:1}],
 ['waves',{y:.66,rows:4,at:2}]
 ],{far:'plain'})],
 ['The old events of the Yuanjia years no one remembers —','are the ruined old ramparts still there?','元嘉','In the Yuanjia era (424–453) the Song held Xuyi against the Northern Wei in a famous siege.',
  S('right','field','dusk',[
 ['army',{x:[.16,.5],y:.46,h:.09,n:10,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:1,mv:1}],
 ['site',{v:'chugong',x:.48,y:.94,ss:.42}],
 ['mist',{y:.84,mh:.14,al:[.9,0],mv:2,z:'fg'}],
 ['crows',{x:.5,y:.34,n:6,at:2}],
 ['plant',{k:'umbel',x:.12,y:.99,s:.24,z:'fg'}]
 ],{})]
 ]},
// Late 1071, still on the Huai: turned back by the wind at Hongze; hail and thunder at Shanyang
{n:272, title:"發洪澤中途遇大風復還",
 text:"風浪忽如此，吾行欲安歸。掛帆却西邁，此計未爲非。洪澤三十里，安流去如飛。居民見我還，勞問亦依依。携酒就船賣，此意厚莫違。醒來夜已半，岸木聲向微。明日淮陰市，白魚能許肥。我行無南北，適意乃所祈。何勞舞澎湃，終夜摇窗扉。妻孥莫憂色，更典篋中衣。",
 about:'Setting out across Lake Hongze on the Huai, Su Shi met a great wind halfway and turned back, with his family aboard.',
 c:[
 ['Wind and waves are suddenly like this —','where can my journey go?','',' ',
  S('left','river','day',[
 ['clouds',{y:.24,n:4,dark:1,drift:5,t:['l1','end+2']}],
 ['waves',{y:.56,rows:6}],
 ['junk',{x:.52,y:.8,s:.28,wind:2.5}],
 ['dark',{al:[0,.4],mv:2,z:'fg'}]
 ],{far:'flat',wind:3})],
 ['I hoist the sail and turn back west;','this plan was not so wrong.','',' ',
  S('right','river','day',[
 ['junk',{x:[.7,.36],y:.8,s:.3,sail:1,dir:-1,wind:1.5,mv:1}],
 ['waves',{y:.72,rows:3,at:1}],
 ['rays',{x:.06,y:0,al:[0,.45],mv:2}]
 ],{far:'mtn',wind:1.5})],
 ['Thirty li of Hongze —','on calm water we go as if flying.','',' ',
  S('left','river','day',[
 ['junk',{x:[1.16,.32],y:.8,s:.26,sail:1,dir:-1,mv:2}],
 ['birds',{x:[1.05,.4],y:.4,n:4,bs:.012,dir:-1,at:2,mv:2}]
 ],{far:'plain'})],
 ['The villagers see me come back,','and greet me with fond concern.','',' ',
  S('right','shore','day',[
 ['site',{v:'village',x:.24,y:.51,ss:.14}],
 ['boat',{x:[.84,.62],y:.84,s:.24,fig:'scholar',canopy:1,dir:-1,mv:1}],
 ['fig',{k:'villager',x:[.14,.36],y:'g',h:.3,dir:1,walk:1,mv:2,say:['l2e','l2e+2']}],
 ['fig',{k:'oldfarmer',x:[.24,.44],y:'g',h:.28,dir:1,walk:1,m:['l2+.3','l2e+1.4']}],
 ['fig',{k:'farmwife',x:[.06,.28],y:'g',h:.29,dir:1,walk:1,m:['l2+.6','l2e+1.6']}]
 ],{})],
 ['They bring wine to the boat to sell;','such kindness I cannot refuse.','',' ',
  S('left','shore','day',[
 ['boat',{x:.36,y:.84,s:.26,fig:'scholar',canopy:1,at:1}],
 ['boat',{x:.36,y:.84,s:.26,fig:'none',canopy:1,at:2}],
 ['fig',{k:'peddler',x:[1.06,.66],y:'g',h:.3,dir:-1,walk:1,mv:1}],
 ['fig',{k:'scholar',x:.52,y:'g',h:.3,dir:1,v:0,at:2}],
 ['winejar',{x:.58,y:.95,ss:.16,plain:1,z:'fg',at:2}]
 ],{})],
 ['When I wake it is already midnight;','the sound of the trees on the bank is dying away.','',' ',
  S('right','shore','night',[
 ['tree',{x:.24,y:'g',s:.4,seed:2726}],
 ['tree',{x:.38,y:'g',s:.32,seed:2727}],
 ['boat',{x:.62,y:.86,s:.24,fig:'scholar'}],
 ['clouds',{y:.22,n:4,dark:1,drift:4,at:1}],
 ['leaves',{kind:'leaf',n:30,wind:3,at:1}],
 ['moon',{x:.7,y:.22,r:.04,k:.3,at:2}]
 ],{})],
 ['Tomorrow, at the Huaiyin market,','how fat the white fish will be!','白魚','The white fish of the Huai, famous for their taste.',
  S('left','shore','day',[
 ['stall',{x:.56,y:.96,ss:.6,z:'fg'}],
 ['fig',{k:'peddler',x:.78,y:'g',h:.3,dir:-1}],
 ['fig',{k:'villager',x:[.24,.42],y:'g',h:.3,dir:1,walk:1,mv:1}],
 ['carp',{x:.5,y:.66,ss:.06,dir:1,per:3,at:2}],
 ['fishstring',{x:.66,y:.95,ss:.2,z:'fg',at:2}]
 ],{mem:1,cam:[[1,.5,.5],[1.3,.6,.72]]})],
 ['My travels have no north or south;','to be content is all I ask.','',' ',
  S('right','river','dusk',[
 ['boat',{x:[.3,.42],y:.84,s:.28,fig:'scholar',canopy:1,mv:1}],
 ['sun',{x:.7,y:[.42,.52],r:.04,glint:1,mv:2}]
 ],{far:'layers'})],
 ['Why trouble to dance and pound','and rattle the cabin window all night?','',' ',
  S('left','room','night',[
 ['fig',{k:'sitter',x:.6,y:.88,h:.36,dir:-1,at:1}],
 ['fig',{k:'scholar',x:.56,y:.9,h:.4,dir:-1,v:0,pose:'point',at:2}],
 ['lamp2',{x:.78,y:.9,ss:.28}]
 ],{win:[.18,.16,.3,.34],view:'sky',wx:'rain',wind:3})],
 ['Wife and children, don’t look so worried —','we can pawn more clothes from the trunk.','妻孥','His wife Wang Runzhi and their sons.',
  S('right','room','night',[
 ['chest',{x:.44,y:.88,s:.2}],
 ['fig',{k:'scholar',x:.3,y:.9,h:.4,dir:1,say:['l1','l1e'],act:['point','l2']}],
 ['fig',{k:'woman',x:.58,y:.9,h:.38,dir:-1}],
 ['fig',{k:'child',x:.67,y:.9,h:.2,dir:-1,v:2,act:['wave','l2+.6']}],
 ['fig',{k:'toddler',x:.74,y:.9,h:.15,dir:-1}],
 ['lamp2',{x:.14,y:.9,ss:.28}]
 ],{win:false})]
 ]},
{n:273, title:"十月十六日記所見",
 text:"風高月暗雲水黄，淮陰夜發朝山陽。山陽曉霧如細雨，炯炯初日寒無光。雲收霧卷已亭午，有風北來寒欲僵。忽驚飛雹穿戶牖，迅駛不復容遮防。市人顛沛百賈亂，疾雷一聲如頹牆。使君來呼晚置酒，坐定已復日照廊。怳疑所見皆夢寐，百種變怪旋消亡。共言蛟龍厭舊穴，魚鱉隨徙空陂塘。愚儒無知守章句，論說黑白推何祥。惟有主人言可用，天寒欲雪飲此觴。",
 about:'On the sixteenth day of the tenth month of 1071, travelling from Huaiyin to Shanyang (Chuzhou), Su Shi records a day of strange weather.',
 c:[
 ['High wind, a dark moon, the clouds and water yellow;','leaving Huaiyin by night, by morning I reach Shanyang.','',' ',
  S('left','river','dawn',[
 ['moon',{x:.32,y:.24,r:.045,at:1}],
 ['clouds',{y:.26,n:6,dark:1}],
 ['redmist',{y:.3,al:.3,col:'y'}],
 ['redmist',{y:.68,al:.36,col:'y'}],
 ['waves',{y:.66,rows:3}],
 ['wall',{x:.8,y:.52,s:.07,z:'sky',at:2}],
 ['boat',{x:[.3,.64],y:.84,s:.24,fig:'rower',mv:12}],
 ['dark',{al:[.55,0],mv:2,z:'fg'}]
 ],{wind:2.5,far:'flat'})],
 ['At Shanyang the dawn fog is like fine rain;','the first sun glints, cold and without light.','',' ',
  S('right','river','dawn',[
 ['mist',{y:.36,mh:.08,al:.55}],
 ['sun',{x:.36,y:[.46,.36],r:.04,at:2,mv:2}],
 ['wall',{x:.62,y:.52,s:.08,z:'sky'}],
 ['mist',{y:.52,mh:.16,al:.8}],
 ['boat',{x:[.2,.4],y:.8,s:.22,fig:'rower',mv:12}]
 ],{wx:'rain',far:'flat'})],
 ['The clouds gather in, the fog rolls away — already noon;','a wind comes from the north, so cold I nearly freeze.','',' ',
  S('left','field','day',[
 ['clouds',{y:.3,n:5,at:1}],
 ['mist',{y:.6,mh:.12,al:[.8,0],mv:1}],
 ['sun',{x:.56,y:.14,r:.04,t:['l1+1','end+2']}],
 ['fig',{k:'scholar',x:.66,y:'g',h:.34,dir:-1,v:0,at:1}],
 ['fig',{k:'scholar',x:.66,y:'g',h:.34,dir:1,v:0,at:2}],
 ['leaves',{kind:'leaf',n:34,wind:4,at:2}]
 ],{wind:2.5})],
 ['Suddenly, startling us, flying hail pierces doors and windows,','so swift there is no shielding against it.','飛雹','Hail.',
  S('right','room','day',[
 ['hail',{n:45,ground:.86,wind:.4,t:['l1+.4','end+2']}],
 ['hail',{n:130,ground:.86,wind:.6,at:2}],
 ['fig',{k:'scholar',x:.3,y:.9,h:.4,dir:1,say:['l1+.8','l1e+.5']}],
 ['desk',{x:.52,y:.86,s:.14}]
 ],{win:[.56,.14,.3,.36],view:'sky'})],
 ['The market folk stumble, a hundred traders in confusion;','a crack of thunder like a falling wall.','',' ',
  S('left','field','day',[
 ['clouds',{y:.2,n:4,dark:1}],
 ['wall',{x:.7,y:.55,s:.07,z:'sky'}],
 ['hail',{n:70,ground:.95,wind:.3}],
 ['stall',{x:.5,y:.95,ss:.6,z:'fg'}],
 ['fig',{k:'peddler',x:[.3,.06],y:.96,h:.3,dir:-1,walk:1,pace:1.6,mv:1,z:'fg'}],
 ['fig',{k:'villager',x:[.7,.96],y:.96,h:.3,dir:1,walk:1,pace:1.6,mv:1,z:'fg'}],
 ['fig',{k:'farmwife',x:[.62,.84],y:.97,h:.29,dir:1,walk:1,mv:1,z:'fg'}],
 ['fig',{k:'child',x:[.4,.22],y:.97,h:.17,dir:-1,walk:1,mv:1,z:'fg'}],
 ['dark',{al:[0,.45],z:'fg',m:['l2','l2+1.2']}],
 ['lightning',{x:.62,y:.1,len:.42,per:3.1,z:'fg',at:2}]
 ],{flat:1})],
 ['The governor sends for me to drink with him that evening;','by the time we sit, the sun is shining on the veranda again.','',' ',
  S('right','room','day',[
 ['meal',{x:.46,y:.88,s:.2}],
 ['fig',{k:'official',x:.62,y:.88,h:.4,dir:-1,say:['l1','l1e']}],
 ['fig',{k:'sitter',x:.32,y:.88,h:.34,dir:1}],
 ['beam',{x:.1,x1:.36,al:[0,.3],at:2,mv:2}]
 ],{win:[.08,.14,.24,.34],view:'sky'})],
 ['I half suspect that all I saw was a dream;','a hundred strange changes vanished in a moment.','',' ',
  S('left','field','dusk',[
 ['clouds',{y:.24,n:4,dark:1,at:1}],
 ['lightning',{x:.36,y:.08,len:.34,per:2,ghost:1,at:1}],
 ['hail',{n:50,ground:.92,wind:.3,at:1}],
 ['mist',{y:.62,mh:.16,al:[0,.8],at:2,mv:2}],
 ['fig',{k:'scholar',x:.6,y:'g',h:.34,dir:-1}]
 ],{})],
 ['All say the dragons grew tired of their old lair,','and the fish and turtles followed them, leaving the ponds empty.','',' ',
  S('right','shore','day',[
 ['clouds',{y:.2,n:4}],
 ['dragon',{x:[.3,.66],y:[.72,.2],ss:.28,mv:1}],
 ['carp',{x:.36,y:.66,ss:.07,dir:1,per:3,at:2}],
 ['carp',{x:.5,y:.72,ss:.06,dir:1,per:2.6,t:['l2+.5','end+2']}],
 ['turtle',{x:[.3,.56],y:.96,ss:.3,dir:1,z:'fg',noscale:1,at:2,mv:2}]
 ],{mem:1})],
 ['Foolish scholars, knowing nothing, cling to their texts,','arguing black and white over what the omen means.','',' ',
  S('left','room','day',[
 ['books',{x:.36,y:.86,s:.14}],
 ['fig',{k:'youngsch',x:.56,y:.9,h:.4,dir:1,pose:'bow',act:['point','l2'],say:['l2','l2e']}],
 ['fig',{k:'schb',x:.74,y:.9,h:.4,dir:-1,say:['l2+1.5','l2e+2']}]
 ],{})],
 ['Only our host says something worth using:','“It is cold, it will snow soon — drink this cup.”','',' ',
  S('right','room','dusk',[
 ['meal',{x:.48,y:.88,s:.2}],
 ['fig',{k:'official',x:.32,y:.88,h:.4,dir:1,say:['l1','l1e']}],
 ['fig',{k:'sitter',x:.66,y:.88,h:.34,dir:-1,act:['cup','l2+.5']}],
 ['lamp2',{x:.84,y:.9,ss:.28}]
 ],{win:[.06,.14,.2,.3],view:'sky',wx:'snow',wxt:['l2','end']})]
 ]}
);
