'use strict';
// Su Shi, Nos. 383–393. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// Spring 1073, on a round of the counties of Hangzhou: at Fuyang, the abbey on the site of an immortal maid’s house
{n:383, title:"富陽妙庭觀董雙成故宅發地得丹鼎覆以銅盤承以琉璃盆盆既破碎丹亦爲人爭奪持去今獨盤鼎在耳二首  其一",
 text:"人去山空鶴不歸，丹亡鼎在世徒悲。可憐九轉功成後，却把飛升乞內芝。",
 about:'In the spring of 1073 Su Shi went round the counties of Hangzhou. At Fuyang the Daoist Miaoting Abbey was said to stand on the old home of Dong Shuangcheng, a maid of the Queen Mother of the West. As the title tells, an elixir tripod had been dug out of the ground there, covered with a bronze dish and standing in a basin of coloured glass; the basin was smashed and the elixir fought over and carried off, so that only the dish and the tripod were left. The first of two quatrains.',
 c:[
 ['She is gone, the hill is empty, the crane does not come back;','the elixir is lost, the tripod remains, and the world grieves to no purpose.','董雙成 · 丹鼎','Dong Shuangcheng, in the Inner Story of Emperor Wu of the Han, is the maid of the Queen Mother of the West who plays the reed organ. Local tradition had it that she refined an elixir in her house here and, when it was done, flew away on a crane. The tripod is the vessel in which cinnabar was cooked into the elixir of immortality.',
  S('left','valley','day',[['temple',{x:.7,y:'r',s:.12}],['pine',{x:.9,y:'g',s:.3}],['crane',{x:[.4,1.08],y:[.5,.1],ss:.1,fly:1,dir:1,noscale:1,t:[-1,'l2+.5'],m:['l1+.5','l2+.5']}],['fig',{k:'scholar',v:0,x:.3,y:'g',h:.26,dir:1}],
   ['ding2',{x:.48,y:.96,ss:.24,sink:0,z:'fg',at:2}],['fig',{k:'daoist',x:.64,y:'g',h:.26,dir:-1,at:2}]],{fx:.7})],
 ['Alas, that after the nine cycles of refining were done','she yet looked to the inner zhi for her ascent to heaven.','九轉 · 內芝','The elixir refined nine times over was the strongest: the Baopuzi says that whoever takes it becomes an immortal in three days. Zhi is the numinous mushroom of the immortals; the “inner zhi” seems to mean what is cultivated within the body, as against an elixir cooked in a tripod. She rose, and the elixir she had made stayed behind in the ground.',
  S('right','valley','day',[['ding',{x:.38,y:.95,ss:.3,z:'fg'}],['fig',{k:'lady',x:.54,y:'g',h:.26,dir:-1,at:1}],['clouds',{y:.2,n:4,at:2}],
   ['fig',{k:'goddess',x:[.54,.64],y:[.84,.34],h:.26,dir:1,noscale:1,at:2,mv:2}],['crane',{x:[.16,.46],y:[.56,.26],ss:.1,fly:1,dir:1,noscale:1,at:2,mv:2}]],{mem:1,fx:.3})]
 ]},
{n:384, title:"富陽妙庭觀董雙成故宅發地得丹鼎覆以銅盤承以琉璃盆盆既破碎丹亦爲人爭奪持去今獨盤鼎在耳二首  其二",
 text:"琉璃擊碎走金丹，無復神光發舊壇。時有世人來舐鼎，欲隨雞犬事劉安。",
 about:'The second quatrain on the elixir tripod dug up at the Miaoting Abbey in Fuyang: the glass basin broken, the elixir carried off, and people still coming to lick the empty tripod.',
 c:[
 ['The glass was struck to pieces, and the golden elixir ran off;','no more does a holy light rise from the old altar.','琉璃 · 舊壇','Liuli, coloured glass or glaze, a rare and costly thing: the basin in which the tripod stood. The altar is the terrace where the elixir was refined.',
  S('left','valley','dusk',[['altar',{x:.72,y:.96,ss:.3,z:'fg'}],['ding2',{x:.5,y:.96,ss:.24,sink:0,z:'fg',ghost:1,halo:.3,t:[-1,'l2+1']}],['ding2',{x:.5,y:.96,ss:.24,sink:0,z:'fg',t:['l2','end+2']}],
   ['fig',{k:'villager',x:[.42,-.1],y:'g',h:.24,dir:-1,walk:1,m:['l1+.6','l2']}],['fig',{k:'villager',x:[.58,1.1],y:'g',h:.24,dir:1,walk:1,m:['l1+1','l2+.5']}],['dark',{al:[0,.5],mv:2,z:'fg'}]],{fx:.3})],
 ['Now and then men of the world come to lick the tripod,','hoping to follow the chickens and dogs and wait upon Liu An.','劉安 · 雞犬','Liu An, Prince of Huainan under the Han, was said to have risen to heaven by an elixir; the chickens and dogs in his courtyard licked what was left in the vessels and rose after him, so that dogs barked in the sky and cocks crowed among the clouds. The story is in Wang Chong’s Lunheng and in the Shenxian zhuan.',
  S('right','valley','day',[['ding2',{x:.36,y:.96,ss:.24,sink:0,z:'fg'}],['fig',{k:'bower',x:.47,y:'g',h:.24,dir:-1}],['fig',{k:'villager',x:[1.1,.6],y:'g',h:.24,dir:-1,walk:1,mv:1}],['cloudS',{x:.62,y:.34,ss:.42,at:2}],
   ['fig',{k:'king',x:.64,y:.3,h:.22,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}],['rooster',{x:.52,y:.29,ss:.12,dir:1,ghost:1,z:'sky',noscale:1,at:2}],['hound',{x:.76,y:.3,ss:.12,dir:-1,ghost:1,z:'sky',noscale:1,at:2}]],{fx:.3})]
 ]},
// Spring 1073: on the road from Fuyang to Xincheng, a hill county south-west of Hangzhou
{n:385, title:"新城道中二首  其一",
 text:"東風知我欲山行，吹斷檐間積雨聲。嶺上晴雲披絮帽，樹頭初日掛銅鉦。野桃含笑竹籬短，溪柳自摇沙水清。西崦人家應最樂，煮芹燒筍餉春耕。",
 about:'In the spring of 1073, on his round of the counties of Hangzhou, Su Shi rode from Fuyang up to Xincheng (now Xindeng), a small county in the hills. The rain of many days stopped as he set out; this first of two poems is the morning’s ride through the hill villages.',
 c:[
 ['The east wind knows I mean to travel in the hills:','it blows away the sound of the long rain at the eaves.','積雨','Rain that has gone on for days. The east wind is the wind of spring.',
  S('right','valley','dawn',[['clouds',{y:[.14,.04],n:7,dark:1,drift:12,spread:[0,1],mv:2,t:[-1,'l2e']}],['hut',{x:.2,y:'g',s:.4,seed:7,noscale:1}],['willow',{x:.06,y:'g',s:.26}],['fig',{k:'scholar',v:0,x:.44,y:'g',h:.21,dir:1,at:1}],
   ['fig',{k:'scholar',v:0,x:[.44,.68],y:'g',h:.21,dir:1,walk:1,at:2,mv:2}],['leaves',{kind:'leaf',n:20,wind:3,t:['l1+2','l2e']}]],{fx:.74,wx:'rain',wxt:['l1','l2+.4'],wind:3})],
 ['The ridge wears the fair-weather cloud like a cap of silk floss;','the early sun hangs in the treetops, a gong of bronze.','絮帽 · 銅鉦','A cap padded with silk floss: the white cloud sitting on the hilltop. Zheng: a round bronze gong, here the sun just clear of the trees.',
  S('left','valley','dawn',[['cloudS',{x:.34,y:.25,ss:.3}],['tree',{x:.8,y:'g',s:.44}],['sun',{x:.8,y:[.58,.36],r:.04,at:2,mv:2}],['fig',{k:'rider',v:0,x:[.2,.46],y:'g',h:.24,dir:1,walk:1,mv:12}]],{fx:.62,far:'grand'})],
 ['Wild peach blossom smiles over a low bamboo fence;','the willows by the stream sway of themselves, over sand and clear water.','野桃 · 溪柳','Wild peach in flower and willows in new leaf: the marks of mid-spring in the hills.',
  S('left','shore','day',[['hut',{x:.16,y:'g',s:.2,seed:7,noscale:1}],['fruit',{x:.34,y:'g',s:.26,flower:1,col:[236,150,160],n:90}],['fruit',{x:.05,y:'g',s:.2,flower:1,col:[236,150,160],n:60,seed:5}],['sandbar',{x:.62,y:.74,s:.24,bare:1}],
   ['willow',{x:.78,y:'g',s:.32}],['willow',{x:.94,y:'g',s:.26}],['fish',{y:.7,y1:.84,n:5,at:2}]],{hz:.62,far:'hills',wind:2,cam:[[1.25,.3,.6],[1.25,.7,.6]]})],
 ['The families of the western hills must be the happiest of all:','they boil cress and roast bamboo shoots to carry out to the spring ploughing.','西崦 · 餉','Yan (崦): a hill, a fold of the hills. Xiang (餉): to carry food out to those at work in the fields. The cress is water celery, gathered wild in spring.',
  S('right','field','day',[['paddies2',{hy:.58,vx:.62,rows:5}],['site',{v:'village',x:.26,y:.6,ss:.18,z:'sky'}],['smoke',{x:.26,y:.5,len:.14}],['ox',{x:[.46,.7],y:.95,h:.2,plough:1,dir:1,z:'fg',mv:12}],
   ['fig',{k:'farmwife',x:[-.1,.3],y:.96,h:.24,dir:1,walk:1,z:'fg',at:2,mv:2}],['fig',{k:'child',x:[-.2,.2],y:.97,h:.14,dir:1,walk:1,z:'fg',at:2,mv:2}]],{flat:1,far:'mtn'})]
 ]},
{n:386, title:"新城道中二首  其二",
 text:"身世悠悠我此行，溪邊委轡聽溪聲。散材畏見搜林斧，疲馬思聞卷旆鉦。細雨足時茶戶喜，亂山深處長官清。人間岐路知多少，試向桑田問耦耕。",
 about:'The second poem from the road to Xincheng turns from the spring morning to the rider himself: a man who would rather be passed over, on a tired horse, with a good word for the magistrate of the county he is riding to.',
 c:[
 ['My life drifts on, far and aimless, and here I am on this road;','by the stream I let the reins fall and listen to the sound of the stream.','委轡','To drop the reins and let the horse go as it will.',
  S('left','shore','day',[['willow',{x:.88,y:'g',s:.28}],['rapids',{y:.78,n:6}],['fig',{k:'rider',v:0,x:[.12,.46],y:'g',h:.26,dir:1,walk:1,mv:1}]],{hz:.7,far:'mtn',cam:[[1,.5,.5],[1.25,.5,.72]]})],
 ['Useless timber dreads the sight of the axe that searches the forest;','a weary horse longs to hear the gong that furls the banners.','散材 · 卷旆鉦','In the Zhuangzi a carpenter passes by a huge oak as “useless timber”, good for nothing and so never felled; Su Shi, who calls himself that, still fears the axe. In battle the drum sounded the advance and the gong the retreat, when the banners were rolled up: the tired horse wants to go home.',
  S('right','valley','day',[['tree',{x:.28,y:'g',s:.38,seed:5}],['fig',{k:'woodcutter',x:[-.1,.12],y:'g',h:.26,dir:1,walk:1,mv:1,at:1}],['fig',{k:'horse',x:.52,y:'g',h:.22,dir:1,at:2}],['cloudS',{x:.68,y:.34,ss:.34,at:2}],
   ['tents',{x:.66,y:.32,s:.1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}],['banner',{x:.76,y:.18,fs:.05,pole:.14,ghost:1,z:'sky',at:2}]],{fx:.7})],
 ['When the fine rain has been enough, the tea growers are glad;','deep among the tangled hills, the magistrate is clean.','茶戶 · 長官','Tea households: families who lived by growing tea in the hills. The magistrate of Xincheng at this time was Chao Duanyou, whose son Chao Buzhi became one of Su Shi’s followers.',
  S('left','valley','day',[['plant',{k:'tea',x:.5,y:'g',s:.08,seed:2}],
 ['plant',{k:'tea',x:.59,y:'g',s:.075,seed:3}],
 ['plant',{k:'tea',x:.31,y:'g',s:.08,seed:4}],
 ['plant',{k:'tea',x:.12,y:'g',s:.08,seed:6}],['fig',{k:'farmwife',x:.4,y:'g',h:.24,dir:1,act:['pick','l1+.5']}],['fig',{k:'farmwife',x:.22,y:'g',h:.24,dir:1,v:2}],
   ['mist',{y:.56,mh:.14,al:[.9,.1],mv:2}],['site',{v:'yamen',x:.76,y:.66,ss:.22,z:'sky',at:2}]],{fx:.76,far:'layers',wx:'rain',wxt:['l1','l2+1']})],
 ['In the world of men, who knows how many forking roads there are?','Let me go to the mulberry fields and ask the pair at the plough.','耦耕','Analects 18: Changju and Jieni were ploughing side by side when Confucius passed and sent Zilu to ask them where the ford was. They were recluses, and answered that the whole world was in flood and no one could change it; better to follow those who had left the world altogether.',
  S('right','field','day',[['fruit',{x:.5,y:'g',s:.24,col:[90,40,70],n:40}],['fruit',{x:.8,y:'g',s:.2,col:[90,40,70],n:30,seed:4}],['fig',{k:'rider',v:0,x:[.06,.3],y:'g',h:.26,dir:1,walk:1,mv:1,say:['l2','l2e']}],
   ['fig',{k:'farmer',x:.6,y:'g',h:.24,dir:-1,work:1,at:2}],['fig',{k:'farmer',x:.7,y:'g',h:.24,dir:-1,work:1,ph:1,at:2}],['mist',{y:.6,mh:.2,al:[.8,.1],mv:2}]],{flat:1})]
 ]},
// Spring 1073, still in the hills of Hangzhou: five quatrains on the mountain villages, read at his trial in 1079 as attacks on the salt laws and the Green Sprouts loans
{n:387, title:"山村五絕  其一",
 text:"竹籬茅屋趁溪斜，春入山村處處花。無象太平還有象，孤煙起處是人家。",
 about:'Five quatrains on the hill villages of Hangzhou, from the round of its counties in the spring of 1073. At the Crow Terrace trial of 1079 several of them were read as attacks on the salt monopoly and the Green Sprouts loans of the New Policies. The first is a picture of a village at peace.',
 c:[
 ['Bamboo fences and thatched huts slant along the stream;','spring has come into the hill village: flowers everywhere.','趁溪斜','Following the stream at a slant: the houses strung out along the bank as the stream winds down the valley.',
  S('left','shore','day',[['hut',{x:.24,y:.6,s:.05,seed:5,z:'sky'}],['hut',{x:.42,y:'g',s:.16,seed:3}],['hut',{x:.64,y:'g',s:.2,seed:7}],['bamboo',{x:.86,y:'g',s:.24}],
   ['fruit',{x:.52,y:'g',s:.2,flower:1,col:[236,150,160],n:70,at:2}],['fruit',{x:.78,y:'g',s:.16,flower:1,col:[240,170,180],n:50,seed:5,t:['l2+.6','end']}],['leaves',{kind:'petal',n:12,wind:1,at:2}]],{hz:.6,far:'hills'})],
 ['Peace has no outward sign — and yet it has one:','where a single thread of smoke goes up, there people live.','太平無象','When the Tang emperor Wenzong asked his ministers whether they meant to bring about the Great Peace, Niu Sengru answered: “The Great Peace has no outward sign” (New Tang History).',
  S('right','valley','dusk',[['fig',{k:'scholar',v:0,x:.28,y:'g',h:.22,dir:1,act:['point','l2+.6']}],['hut',{x:.64,y:'r',s:.08}],['mist',{y:.7,mh:.12,al:.6}],['smoke',{x:.64,y:.54,len:.18,at:2}]],{fx:.64})]
 ]},
{n:388, title:"山村五絕  其二",
 text:"煙雨濛濛雞犬聲，有生何處不安生。但教黄犢無人佩，布穀何勞也勸耕。",
 about:'The second quatrain on the hill villages. At the trial in 1079 Su Shi said that the salt smugglers of the time went about armed, and that he meant: make the salt laws lenient, and people will trade their swords for oxen and plough without being urged — a criticism of the harsh salt laws.',
 c:[
 ['In misty rain, the sound of chickens and dogs:','what living thing is there that cannot live in peace?','雞犬','Chickens and dogs heard through the rain: the sound of a settled village.',
  S('left','valley','day',[['hut',{x:.64,y:'g',s:.24,seed:7,noscale:1}],['bamboo',{x:.86,y:'g',s:.22}],['mist',{y:.6,mh:.2,al:.6}],['rooster',{x:.36,y:.96,ss:.14,dir:1,crow:1,z:'fg'}],['hound',{x:.48,y:.96,ss:.14,dir:-1,z:'fg'}],
   ['hen',{x:.26,y:.97,ss:.16,z:'fg',at:2}],['ox',{x:.8,y:.96,h:.15,dir:-1,z:'fg',at:2}]],{fx:.5,wx:'rain'})],
 ['If only no one wore a yellow calf at his belt,','the cuckoo would not need to trouble to urge the ploughing.','黄犢 · 布穀','Gong Sui, governor of Bohai under the Han, had the people who went armed sell their swords to buy oxen and their knives to buy calves: “Why wear an ox and carry a calf at your belt?” (Han shu). The cuckoo, buguniao, is called the bird that urges the ploughing.',
  S('right','field','day',[['tree',{x:.14,y:'g',s:.28}],['fig',{k:'warrior',x:[.3,.5],y:'g',h:.24,dir:1,walk:1,at:1,mv:1}],['ox',{x:[.42,.58],y:'g',h:.2,dir:1,plough:1,at:2,mv:2}],['cuckoo',{x:.175,y:.532,ss:.075,call:1,dir:1,at:2}]],{far:'hills'})]
 ]},
{n:389, title:"山村五絕  其三",
 text:"老翁七十自腰鐮，慚愧春山筍蕨甜。豈是聞韶解忘味，邇來三月食無鹽。",
 about:'The third quatrain on the hill villages. At the trial Su Shi said it meant that under the harsh salt laws the poor of the remote hills went for months without salt, and could hardly be expected to take pleasure in tasteless food as a sage forgets the taste of meat.',
 c:[
 ['An old man of seventy, a sickle at his own waist,','is thankful that the shoots and bracken of the spring hills are sweet.','腰鐮 · 筍蕨','With a sickle at his waist: the Tang poet Yuan Jie wrote of “an old man of seventy, a sickle at his own waist”. Bamboo shoots and bracken: wild food gathered in the hills in spring.',
  S('left','valley','day',[['bamboo',{x:.62,y:'g',s:.24}],['bamboo',{x:.74,y:'g',s:.2,seed:3}],['fig',{k:'oldfarmer',x:[.16,.46],y:'g',h:.22,dir:1,walk:1,mv:1,sickle:1}],['herbs',{x:.56,y:.96,n:7,ss:.07,z:'fg',at:2}],['herbs',{x:.34,y:.97,n:5,ss:.06,z:'fg',t:['l2+.6','end']}]],{fx:.7})],
 ['It is not that, like one who heard the Shao, he has forgotten the taste of food:','these three months he has eaten without salt.','聞韶','When Confucius heard the Shao music in Qi, for three months he did not know the taste of meat (Analects 7.14).',
  S('right','room','day',[['cloudS',{x:.62,y:.52,ss:.36,at:1}],['fig',{k:'sage',x:.58,y:.5,h:.2,dir:1,ghost:1,halo:.2,noscale:1,at:1}],['bells',{x:.68,y:.5,s:.08,ghost:1,noscale:1,at:1}],
   ['pot',{x:.56,y:.9,ss:.1,at:2}],['smoke',{x:.56,y:.82,len:.12,at:2}],['bowl',{x:.48,y:.9,ss:.06,at:2,fill:'rice'}],['fig',{k:'oldfarmer',x:.38,y:.9,h:.38,dir:1,at:2}]],{win:[.18,.14,.18,.26],bed:false})]
 ]},
{n:390, title:"山村五絕  其四",
 text:"杖藜裹飯去匆匆，過眼青錢轉手空。贏得兒童語音好，一年強半在城中。",
 about:'The fourth quatrain on the hill villages. At the trial Su Shi said that the farmers spent the Green Sprouts loan money in the town as soon as they had it, and that between taxes and loan repayments their children were in town more than half the year and learned nothing but the town speech: an attack on the Green Sprouts and the service laws.',
 c:[
 ['With goosefoot staffs and packed rice they hurry off;','the green cash passes before their eyes and is gone from their hands.','青錢','Green cash: copper coins; here the money of the Green Sprouts loans, lent to farmers in spring and repaid with interest after the harvest.',
  S('left','field','day',[['wall',{x:.84,y:.6,s:.08,z:'sky'}],['fig',{k:'oldfarmer',x:[.1,.54],y:'g',h:.22,dir:1,walk:1,m:['l1','l2']}],['fig',{k:'villager',x:[-.02,.42],y:'g',h:.22,dir:1,walk:1,load:'basket',m:['l1','l2']}],
   ['stall',{x:.72,y:'g',ss:.34,noscale:1,at:2}],['fig',{k:'peddler',x:.84,y:'g',h:.22,dir:-1,at:2,say:['l2+.4','l2e']}]],{flat:1,far:'hills'})],
 ['All they gain is that their children speak with a fine accent:','more than half the year they are in the town.','語音','The town speech, picked up by the village children who spent months there on their parents’ business.',
  S('right','field','dusk',[['wall',{x:.72,y:.8,s:.22,noscale:1}],['fig',{k:'farmwife',x:.2,y:'g',h:.22,dir:1}],['fig',{k:'child',x:.3,y:'g',h:.15,dir:1,say:['l1','l1e+.5']}],['fig',{k:'child',x:.4,y:'g',h:.14,dir:-1,v:2,say:['l1+.6','l1e+.8']}],
   ['moon',{x:.3,y:[.5,.24],r:.03,at:2,mv:2}],['dark',{al:[0,.35],mv:2,z:'fg'}]],{flat:1,far:'hills'})]
 ]},
{n:391, title:"山村五絕  其五",
 text:"竊祿忘歸我自羞，豐年底事汝憂愁。不須更待飛鳶墮，方念平生馬少游。",
 about:'The last of the quatrains on the hill villages turns on Su Shi himself: an official who draws his pay and does not go home, ashamed before farmers who are anxious even in a year of good harvest.',
 c:[
 ['Stealing a salary, forgetting to go home — I am ashamed of myself;','in a year of plenty, what is it that makes you so anxious?','竊祿','To steal a salary: to hold office without deserving it, a modest phrase officials used of themselves.',
  S('left','field','day',[['tree',{x:.12,y:'g',s:.26}],['fig',{k:'official',x:.28,y:'g',h:.24,dir:1,v:0}],['millet',{x0:.44,x1:.96,y:.97,n:90,hh:.16,z:'fg',at:2}],['fig',{k:'oldfarmer',x:.62,y:'g',h:.22,dir:-1,at:2,say:['l2+.4','l2e']}]],{flat:1,far:'hills'})],
 ['No need to wait until the kites drop from the sky','before I think of what Ma Shaoyou said all his life.','馬少游 · 飛鳶','Ma Yuan, campaigning in the far south, told his officers that his cousin Ma Shaoyou used to say a man needs only enough food and clothes, a light cart and a slow horse, a post as a county clerk and a good name in his village; in the heat and miasma there, watching the kites drop into the water, he thought of those words and could not have that life (Hou Han shu).',
  S('right','shore','day',[['mist',{y:.55,mh:.2,al:[.9,.1],mv:2}],['redmist',{y:.6,al:[.45,0],col:'y',mv:2}],['hawk',{x:[.3,.48],y:[.3,.62],ss:.07,dive:1,dir:1,ghost:1,at:1,m:['l1','l1e']}],['hawk',{x:[.58,.7],y:[.26,.6],ss:.06,dive:1,dir:1,ghost:1,at:1,m:['l1+.6','l1e+.4']}],
   ['hut',{x:.76,y:'g',s:.18,at:2}],['fig',{k:'rider',x:[.12,.5],y:'g',h:.24,dir:1,walk:1,at:2,mv:2}]],{far:'hills'})]
 ]},
// Changhua, the farthest county west of Hangzhou: a walk up the twin streams to the Zhiping Temple
{n:392, title:"自昌化雙溪館下步尋溪源至治平寺二首  其一",
 text:"亂山滴翠衣裘重，雙澗響空窗戶摇。飽食不嫌溪筍瘦，穿林閑覓野芎苗。却愁縣令知遊寺，尚喜漁人爭渡橋。正似醴泉山下路，桑枝刺眼麥齊腰。",
 about:'Changhua, the westernmost county of Hangzhou, lay some 240 li from the city, where the stream before the county seat divides in two; the guesthouse there was named for the twin streams. Su Shi walked down from it and followed the stream toward its source as far as the Zhiping Temple, and found the country like the country of his home.',
 c:[
 ['The tangled hills drip green, and my furs hang heavy;','the twin streams ring through the void and set the windows shaking.','雙澗','The twin streams of Changhua, which part in front of the county seat.',
  S('left','valley','day',[['pav',{x:.8,y:'r',s:.14}],['fig',{k:'scholar',v:0,x:.26,y:'g',h:.22,dir:1}],['mist',{y:.5,mh:.2,al:.6}],['falls',{x:.42,y:.5,y1:.8,w:.016,at:2}],['falls',{x:.62,y:.46,y1:.78,w:.016,t:['l2+.5','end']}]],{fx:.55,wx:'rain',far:'layers'})],
 ['Well fed, I do not mind that the bamboo shoots by the stream are thin;','through the woods I idly look for sprouts of wild lovage.','芎','Xiong, chuanxiong, a kind of lovage whose root is used in medicine.',
  S('right','valley','day',[['bamboo',{x:.12,y:'g',s:.22}],['bamboo',{x:.2,y:'g',s:.18,seed:3}],['fig',{k:'sitter',v:0,x:.32,y:'g',h:.2,dir:1,at:1}],['bowl',{x:.4,y:.96,ss:.05,z:'fg',at:1,fill:'rice'}],['tree',{x:.6,y:'g',s:.26}],['tree',{x:.74,y:'g',s:.3,seed:5}],
   ['fig',{k:'scholar',v:0,x:[.32,.66],y:'g',h:.22,dir:1,walk:1,at:2,mv:2}],['herbs',{x:.7,y:.96,n:5,ss:.06,z:'fg',at:2}]],{fx:.6})],
 ['I only fear the magistrate will hear that I am visiting the temple;','still, I am glad to see the fishermen jostling to cross the bridge.','縣令','The magistrate of Changhua, who would feel obliged to come out and attend on an official from the prefecture.',
  S('left','gorge','day',[['site',{v:'sheer',x:.5,y:.66,ss:.32,z:'sky'}],['temple',{x:.5,y:.372,s:.07,z:'sky',noperch:1,noscale:1}],['logbridge',{x:.12,x1:.88,y:.68}],['fig',{k:'scholar',v:0,x:.4,y:.695,h:.12,dir:1,noscale:1}],
   ['fig',{k:'angler',x:[.96,.62],y:.695,h:.12,dir:-1,walk:1,noscale:1,at:2,mv:2}],['fig',{k:'angler',x:[1.06,.72],y:.695,h:.12,dir:-1,walk:1,noscale:1,at:2,m:['l2+.4','l2e+.6']}],['rapids',{y:.93,n:4}]],{hz:.9})],
 ['It is just like the road below Mount Liquan:','mulberry twigs poke at the eyes, the wheat stands waist-high.','醴泉山','Probably the hill of that name by Meizhou in Sichuan, Su Shi’s home (an older commentary takes it for Liquan county near Chang’an).',
  S('right','field','day',[['fig',{k:'scholar',v:0,x:[.1,.4],y:'g',h:.22,dir:1,walk:1,mv:1}],['fruit',{x:.56,y:'g',s:.22,col:[90,40,70],n:40,at:2}],['fruit',{x:.76,y:'g',s:.2,col:[90,40,70],n:30,seed:4,t:['l2+.5','end']}],
   ['wheat',{x0:.04,x1:.96,y:.985,n:200,hh:.11,z:'fg',at:2}]],{flat:1,far:'mtn'})]
 ]},
{n:393, title:"自昌化雙溪館下步尋溪源至治平寺二首  其二",
 text:"每見田園輒自招，倦飛不擬控扶摇。共疑楊惲非鋤豆，誰信劉章解立苗。老去尚餐彭澤米，夢歸時到錦江橋。宦遊莫作無家客，舉族長懸似細腰。",
 about:'The second poem from the walk at Changhua: every field and garden calls him home, and he answers those who read hidden meanings into his talk of farming.',
 c:[
 ['Whenever I see fields and gardens I call myself home;','a bird tired of flying, I have no mind to ride the whirlwind.','倦飛 · 扶摇','Tao Qian, going home: “The bird, tired of flying, knows to come back.” In the Zhuangzi the great bird rises on the whirlwind ninety thousand li.',
  S('left','valley','dusk',[['hut',{x:.68,y:'r',s:.12,seed:7}],['tree',{x:.84,y:'g',s:.3,seed:5}],['fig',{k:'scholar',v:0,x:.26,y:'g',h:.22,dir:1,act:['point','l1+1']}],
   ['birds',{x:[.3,.8],y:[.2,.44],n:2,bs:[.04,.03],dir:1,at:2,mv:2}]],{fx:.6})],
 ['Everyone suspects that Yang Yun was not just hoeing beans;','who would believe that Liu Zhang knew how to set out sprouts?','楊惲 · 劉章','Yang Yun, dismissed from office under the Han, wrote of planting a field of beans on the southern hill; the letter was read as a complaint, and he was put to death. Liu Zhang, at a feast of the Empress Lü, sang a ploughing song: “Plough deep, sow close, set the sprouts out thin; what is not of the seed, hoe it out” — a warning to the Lü clan (Shiji).',
  S('right','valley','day',[['beans',{x:.4,y:.97,s:.4,z:'fg'}],['fig',{k:'farmer',x:.3,y:'g',h:.22,dir:1,work:1}],['cloudS',{x:.66,y:.38,ss:.34,at:2}],['fig',{k:'official',x:.66,y:.36,h:.18,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:2,say:['l2+.5','l2e+1']}]],{fx:.66})],
 ['Growing old, I still eat the rice of Pengze;','dreaming of home, I come at times to the bridge on the Brocade River.','彭澤米 · 錦江橋','Tao Qian, magistrate of Pengze, would not bow for five pecks of rice and went home; Su Shi still eats an official’s rice. The Brocade River runs past Chengdu, in his home province of Shu.',
  S('left','room','night',[['lamp2',{x:.82,y:.9,ss:.26}],['meal',{x:.48,y:.88,s:.16,at:1}],['fig',{k:'sitter',v:0,x:.36,y:.88,h:.32,dir:1,at:1}],['fig',{k:'sleeper',x:.42,y:.88,h:.2,at:2}],
   ['cloudS',{x:.6,y:.54,ss:.36,at:2}],['bridge',{x:.6,y:.38,s:.26,ghost:1,halo:.2,noscale:1,at:2}]],{win:[.2,.14,.18,.26],bed:false})],
 ['Wandering in office, let me not become a guest without a home,','my whole clan hanging far away, like the slender-waist’s nest.','細腰','The slender-waist is a wasp, whose nest hangs from a branch. Han Yu: “The slender-waist does not nurse its young; its whole clan hangs alone.”',
  S('right','river','dusk',[['junk',{x:[.3,.48],y:.76,s:.2,sail:1,poet:1,dir:1,mv:1}],['dark',{al:[0,.35],mv:2,z:'fg'}]],{far:'mtn',cam:[[1.25,.42,.7],[1,.5,.5]],cm:['l2','end-2']})]
 ]}
);
