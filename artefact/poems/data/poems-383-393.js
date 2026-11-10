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
  S('left','valley','day',[['temple',{x:.7,y:'r',s:.12}],['pine',{x:.9,y:'g',s:.3}],['geese',{x:[.4,1.08],y:[.5,.1],n:1,ss:.13,dir:1,noscale:1,t:[-1,'l2+.5'],m:['l1+.5','l2+.5']}],['fig',{k:'scholar',v:0,x:.3,y:'g',h:.26,dir:1}],
   ['ding2',{x:.48,y:.96,ss:.24,sink:0,z:'fg',at:2}],['fig',{k:'daoist',x:.64,y:'g',h:.26,dir:-1,at:2}]],{fx:.7})],
 ['Alas, that after the nine cycles of refining were done','she yet looked to the inner zhi for her ascent to heaven.','九轉 · 內芝','The elixir refined nine times over was the strongest: the Baopuzi says that whoever takes it becomes an immortal in three days. Zhi is the numinous mushroom of the immortals; the “inner zhi” seems to mean what is cultivated within the body, as against an elixir cooked in a tripod. She rose, and the elixir she had made stayed behind in the ground.',
  S('right','valley','day',[['ding',{x:.38,y:.95,ss:.3,z:'fg'}],['fig',{k:'lady',x:.54,y:'g',h:.26,dir:-1,at:1}],['clouds',{y:.2,n:4,at:2}],
   ['fig',{k:'goddess',x:[.54,.64],y:[.84,.34],h:.26,dir:1,noscale:1,at:2,mv:2}],['geese',{x:[.16,.46],y:[.56,.26],n:1,ss:.13,dir:1,noscale:1,at:2,mv:2}]],{mem:1,fx:.3})]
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
  S('right','valley','dawn',[['clouds',{y:[.14,.04],n:7,dark:1,drift:12,spread:[0,1],mv:2,t:[-1,'l2e']}],['hut',{x:.2,y:'g',s:.22,seed:7,noscale:1}],['willow',{x:.06,y:'g',s:.26}],['fig',{k:'scholar',v:0,x:.38,y:'g',h:.26,dir:1,at:1}],
   ['fig',{k:'scholar',v:0,x:[.38,.62],y:'g',h:.26,dir:1,walk:1,at:2,mv:2}],['leaves',{kind:'leaf',n:20,wind:3,t:['l1+2','l2e']}]],{fx:.74,wx:'rain',wxt:['l1','l2+.4'],wind:3})],
 ['The ridge wears the fair-weather cloud like a cap of silk floss;','the early sun hangs in the treetops, a gong of bronze.','絮帽 · 銅鉦','A cap padded with silk floss: the white cloud sitting on the hilltop. Zheng: a round bronze gong, here the sun just clear of the trees.',
  S('left','valley','dawn',[['cloudS',{x:.34,y:.25,ss:.3}],['tree',{x:.84,y:'g',s:.3}],['sun',{x:.82,y:[.6,.44],r:.04,at:2,mv:2}],['fig',{k:'rider',v:0,x:[.2,.46],y:'g',h:.24,dir:1,walk:1,mv:12}]],{fx:.62,far:'grand'})],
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
  S('left','valley','day',[['tree',{x:.5,y:'g',s:.07,seed:2}],['tree',{x:.58,y:'g',s:.06,seed:3}],['tree',{x:.3,y:'g',s:.07,seed:4}],['fig',{k:'farmwife',x:.4,y:'g',h:.24,dir:1,act:['pick','l1+.5']}],['fig',{k:'farmwife',x:.22,y:'g',h:.24,dir:1,v:2}],
   ['mist',{y:.56,mh:.14,al:[.9,.1],mv:2}],['site',{v:'yamen',x:.76,y:.66,ss:.22,z:'sky',at:2}]],{fx:.76,far:'layers',wx:'rain',wxt:['l1','l2+1']})],
 ['In the world of men, who knows how many forking roads there are?','Let me go to the mulberry fields and ask the pair at the plough.','耦耕','Analects 18: Changju and Jieni were ploughing side by side when Confucius passed and sent Zilu to ask them where the ford was. They were recluses, and answered that the whole world was in flood and no one could change it; better to follow those who had left the world altogether.',
  S('right','field','day',[['fruit',{x:.5,y:'g',s:.24,col:[90,40,70],n:40}],['fruit',{x:.8,y:'g',s:.2,col:[90,40,70],n:30,seed:4}],['fig',{k:'rider',v:0,x:[.06,.3],y:'g',h:.26,dir:1,walk:1,mv:1,say:['l2','l2e']}],
   ['fig',{k:'farmer',x:.6,y:'g',h:.24,dir:-1,work:1,at:2}],['fig',{k:'farmer',x:.7,y:'g',h:.24,dir:-1,work:1,ph:1,at:2}],['mist',{y:.6,mh:.2,al:[.8,.1],mv:2}]],{flat:1})]
 ]}
);
