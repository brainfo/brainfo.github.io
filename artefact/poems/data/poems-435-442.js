'use strict';
// Su Shi, Nos. 435–442. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// The autumn of 1073, in the hills of Lin’an
{n:435, title:"登玲瓏山",
 text:"何年僵立兩蒼龍，瘦脊盤盤尚倚空。翠浪舞翻紅罷亞，白雲穿破碧玲瓏。三休亭上工延月，九折巖前巧貯風。脚力盡時山更好，莫將有限趁無窮。",
 about:'Linglong Hill, west of Lin’an: two peaks rising side by side, a path that coils up in nine turns, the Nine-Turn Crag, to the top, and a hundred paces on the Three-Rests Pavilion, which looks down over a hundred li (the Lin’an gazetteers, as 施注 and 查慎行 quote them). Linglong means fretted, full of openings, like carved jade.',
 c:[
 ['In what year did they stiffen where they stand, two grey dragons,','their lean spines coiling, still leaning on the void?','兩蒼龍','Two grey dragons: the twin peaks of the hill.',
  S('left','peaks','day',[['mist',{y:.62,mh:.12,al:.7}],['mist',{y:.4,mh:.06,al:[0,.8],mv:2}],['clouds',{y:.24,n:4,drift:2,at:2}],['fig',{k:'scholar',v:0,x:.34,y:'g',h:.2,dir:1,act:['point','l2']}]],{fx:.86,far:'none',bank:1,seed:16098})],
 ['Green waves dance and toss the heavy red-eared rice;','white clouds pierce the jade-green fretwork through.','罷亞 · 玲瓏','Bayà: rice heavy in the ear (Du Mu: “a hundred qing of heavy-eared rice”). Linglong: fretted, full of openings; the clouds pass through the holes in the rock, and give the hill its name.',
  S('right','field','day',[['paddies2',{hy:.62,vx:.4,rows:5,grown:1}],['spire',{x:.42,y:.62,w:.05,hh:.36}],['spire',{x:.5,y:.62,w:.045,hh:.3}],['mist',{y:.48,mh:.06,al:[0,1],mv:2}],['mist',{y:.4,mh:.05,al:[0,.8],mv:2}]],{flat:1,far:'mtn',wind:3,seed:16109})],
 ['The Three-Rests Pavilion is skilled at inviting the moon;','the Nine-Turn Crag is clever at storing the wind.','三休亭 · 九折巖','The pavilion and the crag of the gazetteers: one for resting three times on the climb, the other for the nine turns of its path.',
  S('left','peaks','dusk',[['pavilion',{x:.8,y:.3,s:.05}],['moon',{x:.5,y:[.34,.16],r:.034,mv:1}],['path',{x:.62,y:.94,x1:.72,y1:.42,turns:9,sw:.025,fh:.022,at:2}],['leaves',{kind:'leaf',n:18,wind:3,at:2}]],{fx:.86,far:'none',bank:1,wind:3,seed:16120})],
 ['When the strength of my legs is spent, the hills grow finer still;','do not chase the boundless with what has bounds.','有限 · 無窮','The bounded and the boundless: “My life has a limit, but knowledge has none; to follow the boundless with the bounded is dangerous” (Zhuangzi).',
  S('right','valley','day',[['rock',{x:.32,y:'g',s:.14,hr:.5}],['fig',{k:'sitter',v:0,x:.34,y:'g',dy:-.04,h:.2,dir:1}],['pine',{x:.14,y:'g',s:.3}],['mist',{y:.5,mh:.14,al:[.9,.1],mv:2}],['mist',{y:.38,mh:.08,al:[.8,0],mv:2}]],{fx:.66,far:'layers',seed:16131})]
 ]},
{n:436, title:"宿九仙山",
 text:"風流王謝古仙真，一去空山五百春。玉室金堂餘漢士，桃花流水失秦人。困眠一榻香凝帳，夢繞千巖冷逼身。夜半老僧呼客起，雲峰缺處湧冰輪。",
 about:'Nine Immortals Hill, west of Lin’an, where Ge Hong and Xu Mai were said to have made their elixirs (the Xianchun Lin’an gazetteer, as 查慎行 quotes it). Su Shi’s note: the nine immortals are such men as Zuo Yuanfang, Xu Mai, and the Wangs and the Xies. He spent the night at a temple on the hill.',
 c:[
 ['Those men of grace, the Wangs and the Xies, were immortals of old;','since they left, the empty hills have seen five hundred springs.','王謝','The Wang and Xie families of the Eastern Jin, such men as Wang Xizhi and Xie An, who loved these hills; Xu Mai, who made his elixir here, was Wang Xizhi’s friend.',
  S('left','valley','day',[['clouds',{y:.26,n:4,t:[-1,'l2+1']}],['fig',{k:'immortal',x:.44,y:.22,h:.14,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,t:[-1,'l2+1']}],['fig',{k:'immortal',x:.58,y:.2,h:.14,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,t:[-1,'l2+1']}],
   ['tree',{x:.8,y:'g',s:.26,autumn:1}],['leaves',{kind:'leaf',n:16,wind:1,at:2}],['mist',{y:.5,mh:.12,al:[.3,.7],mv:2}]],{fx:.6,seed:16135})],
 ['In the jade rooms and golden halls the men of Han remain;','by the peach-blossom stream the men of Qin are lost.','玉室金堂 · 秦人','Xu Mai wrote to Wang Xizhi that between Shanyin and Lin’an there were many golden halls and jade rooms, the dwellings of immortals and of those who found the Way at the end of the Han (Jin shu). The men of Qin: the people of Tao Yuanming’s Peach Blossom Spring, who had fled the Qin, and whose valley could not be found again.',
  S('right','shore','day',[['clouds',{y:.3,n:4,at:1}],['site',{v:'xiangong',x:.5,y:.36,ss:.22,ghost:1,halo:.2,z:'sky',at:1}],['fruit',{x:.24,y:'g',s:.26,flower:1,col:[236,160,170],n:80,bare:1,at:2}],['fruit',{x:.66,y:'g',s:.22,flower:1,col:[236,160,170],n:60,bare:1,seed:5,at:2}],['boat',{x:.46,y:.7,s:.14,fig:'none',dir:1,at:2}],['leaves',{kind:'petal',n:14,wind:1,at:2}]],{far:'hills',mem:1,seed:16146})],
 ['Weary, I sleep on one couch, the incense thick in the curtains;','my dreams wind through a thousand crags, and the cold presses on me.','夢繞千巖','My dreams wind through a thousand crags: the hills of the immortals, and the cold of a mountain night.',
  S('right','room','night',[['bed',{x:.62,y:.88,s:.32}],['lamp2',{x:.84,y:.9,ss:.2,smoke:1,t:[-1,'l2+.5']}],['spire',{x:.18,y:.7,w:.05,hh:.36,ghost:1,at:2}],['spire',{x:.27,y:.68,w:.06,hh:.44,ghost:1,at:2}],['spire',{x:.36,y:.7,w:.05,hh:.32,ghost:1,t:['l2+.5','end']}],['mist',{y:.6,mh:.1,al:[0,.7],mv:2}]],{win:[.66,.14,.16,.24],view:'sky',bed:false})],
 ['At midnight the old monk calls his guest to get up:','where the cloudy peaks break off, an ice wheel wells up.','冰輪','The ice wheel: the moon.',
  S('left','peaks','night',[['hut',{x:.84,y:'g',s:.16}],['fig',{k:'monkstand',x:.72,y:'g',h:.2,dir:-1,say:['l1','l1e']}],['fig',{k:'scholar',v:0,x:.64,y:'g',h:.2,dir:-1,at:2}],['moon',{x:.62,y:[.5,.3],r:.036,at:2,mv:2}],['mist',{y:.5,mh:.12,al:.6}]],{fx:.36,far:'none',bank:1,seed:16168})]
 ]},
// Flowers on the Path: a song of Lin’an rewritten
{n:437, title:"陌上花三首  其一",
 text:"陌上花開蝴蝶飛，江山猶是昔人非。遺民幾度垂垂老，遊女長歌緩緩歸。",
 about:'Su Shi’s preface: on a visit to Nine Immortals Hill he heard the village children singing “Flowers on the Path”. The old men said that the consort of the King of Wuyue went home to Lin’an every spring, and the king wrote to her: “The flowers are open on the paths; you may come home slowly, slowly.” The people of Wu made a song of his words, full of feeling and sad to hear, but the words were rustic, and he rewrote them.',
 c:[
 ['On the paths the flowers open and the butterflies fly;','the hills and rivers are still the same, the people are not.','陌上花','Flowers on the path: from the King of Wuyue’s letter to his consort.',
  S('left','field','day',[['flowers',{x:.38,y:'g',n:7,z:'fg'}],['flowers',{x:.62,y:'g',n:6,z:'fg',red:true}],['butterflies',{x:.5,y:.72,n:3,ss:.03}],['fruit',{x:.84,y:'g',s:.24,flower:1,col:[236,170,180],n:60,bare:1}],
   ['fig',{k:'lady',x:[.3,.48],y:'g',h:.22,dir:1,walk:1,ghost:1,halo:.15,m:['l1','l2'],t:[-1,'l2e']}]],{seed:16172})],
 ['How many times have the people left behind grown slowly old,','while the girls out walking sing on, “come home slowly, slowly”?','遺民','The people left behind: the subjects of the vanished kingdom of Wuyue.',
  S('right','field','day',[['fig',{k:'elder',x:.26,y:'g',h:.22,dir:1}],['flowers',{x:.4,y:'g',n:6,z:'fg'}],['fig',{k:'girl',x:[.88,.6],y:'g',h:.18,dir:-1,walk:1,at:2,m:['l2','end-2'],act:['wave','end-2']}],['fig',{k:'woman',x:[.98,.72],y:'g',h:.21,dir:-1,walk:1,at:2,m:['l2','end-2'],act:['sing','end-2']}]],{seed:16183})]
 ]},
{n:438, title:"陌上花三首  其二",
 text:"陌上山花無數開，路人爭看翠軿來。若爲留得堂堂去，且更從教緩緩回。",
 about:'The second of the three “Flowers on the Path”: the consort’s carriage on the spring roads of Lin’an.',
 c:[
 ['On the paths the hill flowers open past counting;','the passers-by crowd to watch the kingfisher carriage come.','翠軿','A lady’s carriage curtained on all sides, here decked with kingfisher green.',
  S('left','valley','day',[['flowers',{x:.18,y:'g',n:7,z:'fg'}],['flowers',{x:.88,y:'g',n:6,z:'fg',red:true}],['fruit',{x:.5,y:'r',s:.1,flower:1,col:[236,170,180],n:40,bare:1}],['fig',{k:'villager',x:.28,y:'g',h:.21,dir:1}],['fig',{k:'farmwife',x:.36,y:'g',h:.2,dir:1}],['fig',{k:'child',x:.42,y:'g',h:.13,dir:1}],
   ['chariot',{x:[1.15,.7],y:'g',h:.22,canopy:'green',dir:-1,at:2,m:['l2','l2e+1']}]],{fx:.5,seed:16209})],
 ['How could anyone keep her from going off so openly?','Then let her come home, slowly, slowly.','堂堂去','Going off openly, unashamed: Xue Neng wrote that “green spring turns its back on me and goes off openly”.',
  S('right','valley','day',[['chariot',{x:[.5,1.2],y:'g',h:.22,canopy:'green',dir:1,mv:1,t:[-1,'l2']}],['leaves',{kind:'petal',n:20,wind:2,at:1}],['chariot',{x:[-.15,.36],y:'g',h:.22,canopy:'green',dir:1,at:2,m:['l2','end-2']}],['flowers',{x:.6,y:'g',n:7,z:'fg'}],['fruit',{x:.76,y:'g',s:.22,flower:1,col:[236,170,180],n:60,bare:1}]],{fx:.5,seed:16220})]
 ]},
{n:439, title:"陌上花三首  其三",
 text:"生前富貴草頭露，身後風流陌上花。已作遲遲君去魯，猶歌緩緩妾回家。",
 about:'The last of the three “Flowers on the Path”. The last king of Wuyue, Qian Chu, handed his kingdom to the Song in 978 and went to the capital, and never came home.',
 c:[
 ['Wealth and rank in life are dew on the grass;','the grace that is left after death, flowers on the path.','草頭露','Dew on the tips of the grass: Du Fu, “What are wealth and rank? Dew on the grass.”',
  S('left','field','dawn',[['clouds',{y:.3,n:4,t:[-1,'l2']}],['site',{v:'palace',x:.6,y:.36,ss:.2,ghost:1,halo:.2,z:'sky',t:[-1,'l2']}],['grass',{x0:.1,x1:.7,y:.98,n:60,hh:.12,z:'fg'}],['dew',{x:.4,y:.92,n:50,z:'fg',t:[-1,'l2+1']}],['flowers',{x:.32,y:'g',n:7,z:'fg',at:2}],['flowers',{x:.56,y:'g',n:6,z:'fg',red:true,t:['l2+.5','end']}],['butterflies',{x:.46,y:.72,n:2,ss:.03,t:['l2+1','end']}]],{seed:16246})],
 ['The king has gone, slowly, slowly, as Confucius left Lu;','still they sing of the lady coming home, slowly, slowly.','遲遲君去魯','Confucius, leaving his own state of Lu, said, “I go slowly, slowly: this is the way to leave the country of one’s parents” (Mencius).',
  S('right','shore','dusk',[['junk',{x:[.5,.18],y:.62,s:.12,sail:1,dir:-1,ghost:1,halo:.15,mv:1,t:[-1,'l2+.5']}],['fig',{k:'girl',x:.6,y:'g',h:.18,dir:-1,at:2}],['fig',{k:'woman',x:.7,y:'g',h:.21,dir:-1,at:2,act:['sing','l2+.4']}],['willow',{x:.86,y:'g',s:.26}]],{far:'hills',seed:16257})]
 ]},
// Xie An’s East Mountain
{n:440, title:"遊東西巖",
 text:"謝公含雅量，世運屬艱難。況復情所鍾，感概萃中年。正賴絲與竹，陶寫有餘歡。嘗恐兒輩覺，坐令高趣闌。獨攜縹緲人，來上東西山。放懷事物外，徙倚弄雲泉。一旦功業成，管蔡復流言。慷慨桓野王，哀歌和清彈。挽鬚起流涕，始知使君賢。意長日月促，卧病已辛酸。慟哭西州門，往駕那復還。空餘行樂處，古木昏蒼煙。",
 about:'The East and West Crags near Lin’an. Su Shi’s note: this is Xie An’s East Mountain. Xie An (320–385), the great minister of the Eastern Jin, lived in retirement in an East Mountain before he took office, and is said to have sat in a stone chamber in the Lin’an hills; 查慎行 notes that Kuaiji and Jinling also claimed his East Mountain. The poem tells his life.',
 c:[
 ['Lord Xie had a great composure,','and the fortunes of his age fell on hard times.','雅量','Composure. When news of the victory at the Fei River came, Xie An went on with his game of go, and said only, “The boys have beaten the enemy” (Jin shu).',
  S('left','valley','day',[['goboard',{x:.5,y:.95,s:.14,z:'fg'}],['fig',{k:'sitter',v:0,x:.4,y:'g',h:.22,dir:1}],['fig',{k:'sitter',x:.6,y:'g',h:.22,dir:-1}],['pine',{x:.26,y:'g',s:.3}],['fig',{k:'rider',x:[1.15,.84],y:'g',h:.26,dir:-1,walk:1,at:2,mv:2}]],{fx:.6,seed:16283})],
 ['And besides, he was a man in whom feeling gathered;','in middle age, his griefs heaped up.','情所鍾 · 中年','Feeling gathers most in men like us, said Wang Yan (Jin shu). Xie An told Wang Xizhi that in middle age joy and sorrow hurt him; parting from a friend left him low for days (Shishuo xinyu).',
  S('right','shore','dusk',[['fig',{k:'scholar',v:0,x:.34,y:'g',h:.22,dir:1}],['fig',{k:'rider',x:[.46,1.15],y:'g',h:.26,dir:1,walk:1,m:['l1+.5','l2e']}],['willow',{x:.16,y:'g',s:.28}],['leaves',{kind:'leaf',n:16,wind:1,at:2}]],{far:'hills',seed:16294})],
 ['He relied on strings and pipes','to pour it out, and found joy to spare.','絲竹','Strings and bamboo: music. Wang Xizhi answered him that at their age they must rely on music to pour their feelings out (Shishuo xinyu).',
  S('left','room','day',[['fig',{k:'sitter',v:0,x:.34,y:.88,h:.36,dir:1,cup:1,act:['cup','l2+.5']}],['fig',{k:'wqin',x:.56,y:.88,h:.36,dir:-1}],['fig',{k:'flutegirl',x:.7,y:.88,h:.38,dir:-1,at:2}]],{win:[.16,.14,.18,.26],bed:false})],
 ['He always feared the young ones would notice','and spoil the high delight by it.','兒輩','“I always fear the children will notice, and it will spoil their joy”: Wang Xizhi’s words again, which Su Shi gives to Xie An.',
  S('right','room','day',[['fig',{k:'sitter',v:0,x:.3,y:.88,h:.36,dir:1}],['fig',{k:'wqin',x:.46,y:.88,h:.36,dir:-1}],['fig',{k:'flutegirl',x:.58,y:.88,h:.38,dir:-1}],['fig',{k:'child',x:[1.05,.78],y:.88,h:.24,dir:-1,walk:1,at:2,mv:2}]],{win:false,door:false,bed:false})],
 ['Alone he took his airy beauties with him','and climbed the East and West Hills.','縹緲人','Airy beauties: the singing girls Xie An always took on his outings in the East Mountain (Jin shu).',
  S('left','valley','day',[['fig',{k:'scholar',v:0,x:[.22,.5],y:'g',h:.22,dir:1,walk:1,mv:1}],['fig',{k:'lady',x:[.1,.38],y:'g',h:.21,dir:1,walk:1,mv:1}],['fig',{k:'flutegirl',x:[0,.28],y:'g',h:.21,dir:1,walk:1,mv:1}],['path',{x:.6,y:.92,x1:.72,y1:.46,turns:6,sw:.04,fh:.03,at:2}],['pine',{x:.86,y:'g',s:.28}]],{fx:.7,seed:16327})],
 ['He let his heart go free beyond the world’s affairs,','lingering, playing with clouds and springs.','徙倚','To linger, wandering this way and that.',
  S('right','valley','day',[['rock',{x:.6,y:'g',s:.16,hr:.9}],['falls',{x:.63,y:.8,y1:.93,w:.008,bare:1,z:'fg'}],['eddy',{x:.64,y:.95,r:.03,n:3,z:'fg'}],['fig',{k:'sitter',v:0,x:.44,y:'g',h:.22,dir:1}],['pine',{x:.24,y:'g',s:.3}],['mist',{y:.5,mh:.12,al:[.2,.8],mv:2}],['clouds',{y:.3,n:4,drift:1.5,at:2}]],{fx:.6,seed:16338})],
 ['Then, as soon as his great work was done,','Guan and Cai spread their rumours again.','功業 · 管蔡','His great work: the defeat of Fu Jian’s army at the Fei River in 383. Guan and Cai, the Duke of Zhou’s brothers, slandered him; slanderers at court likewise turned the emperor against Xie An.',
  S('left','valley','day',[['army',{x:[.06,.6],y:'g',h:.14,n:12,dir:1,mv:1,t:[-1,'l2']}],['banner',{x:[.14,.68],y:.62,fs:.05,pole:.28,mv:1,t:[-1,'l2']}],['fig',{k:'official',x:.44,y:'g',h:.22,dir:1,at:2,say:['l2+.5','l2e+1']}],['fig',{k:'official',x:.52,y:'g',h:.22,dir:-1,at:2,say:['l2e','l2e+2']}],['pine',{x:.84,y:'g',s:.28}]],{fx:.7,seed:16349})],
 ['Stirred, Huan Yewang','sang a sad song to the clear notes of the zither.','桓野王','Huan Yi (Yewang), playing the zheng before the emperor with Xie An there, sang a song of how hard it is to be a minister: the Duke of Zhou served his kings faithfully, yet rumours came (Jin shu).',
  S('right','room','day',[['fig',{k:'king',x:.26,y:.88,h:.4,dir:1}],['fig',{k:'sitter',qin:1,x:.48,y:.88,h:.36,dir:-1,act:['qin','l1']}],['fig',{k:'scholar',v:0,x:.66,y:.88,h:.4,dir:-1}],['say',{x:.5,y:.6,t:['l2','end']}]],{win:false,door:false,bed:false,cols:[.03,.97]})],
 ['Pulling at the beard, he rose in tears:','“Now I know, sir, how fine you are.”','挽鬚','Xie An wept, left his seat, went to Huan Yi and, pulling at the beard, said, “Sir, in this you are no ordinary man”; the emperor looked ashamed (Jin shu).',
  S('left','room','day',[['fig',{k:'king',x:.82,y:.88,h:.4,dir:-1}],['fig',{k:'sitter',qin:1,x:.5,y:.88,h:.36,dir:1}],['fig',{k:'scholar',v:0,x:[.3,.42],y:.88,h:.4,dir:1,walk:1,mv:1,say:['l2','l2e+1']}]],{win:false,door:false,bed:false,cols:[.03,.97]})],
 ['His purpose long, his days and months short,','he lay ill, and already in bitter pain.','意長日月促','Lu Ji, lamenting Cao Cao: “how short his life, how long his purpose” (施注).',
  S('right','room','night',[['bed',{x:.44,y:.88,s:.34}],['lamp2',{x:.7,y:.9,ss:.2}],['fig',{k:'maid',x:.6,y:.88,h:.38,dir:-1,at:2}]],{win:[.14,.14,.16,.24],view:'sky',bed:false})],
 ['Weeping bitterly at the West Prefecture Gate:','the carriage that has gone, how could it come back?','西州門','Carried back to the capital ill, Xie An came in by the West Prefecture Gate and grieved that his wish to go back to the East Mountain would never be done. After his death his nephew Yang Tan would not take that road; once, drunk, he came to the gate without knowing it, struck it with his whip, recited Cao Zhi’s “In life in a fine house; fallen, gone back to the hills”, and went away weeping (Jin shu).',
  S('right','town','dusk',[['wall',{x:.56,y:'r',s:.11}],['fig',{k:'scholar',x:.3,y:'g',h:.22,dir:1}],['chariot',{x:[.42,.86],y:'g',h:.22,dir:1,ghost:1,halo:.2,at:2,m:['l2','end-2']}]],{tx:.56,bank:1,seed:16393})],
 ['There remain only the places of his pleasure,','old trees darkened in the grey mist.','行樂處','The places of his pleasure: the East Mountain he never came back to.',
  S('right','valley','dusk',[['tree',{x:.3,y:'g',s:.32,bare:1}],['tree',{x:.46,y:'g',s:.26,bare:1,seed:5}],['rock',{x:.6,y:'g',s:.14,hr:.6}],['pine',{x:.7,y:'r',s:.08}],['mist',{y:.56,mh:.14,al:[.1,.9],mv:2}],['mist',{y:.74,mh:.08,al:[0,.7],mv:2}],['dark',{al:[0,.3],mv:2,z:'fg'}]],{fx:.66,seed:16404})]
 ]},
// A night at the Haihui monastery, west of Lin’an
{n:441, title:"宿海會寺",
 text:"籃輿三日山中行，山中信美少曠平。下投黄泉上青冥，線路每與猿猱爭。重樓束縛遭澗坑，兩股酸哀饑腸鳴。北度飛橋踏彭鏗，繚垣百步如古城。大鐘橫撞千指迎，高堂延客夜不扃。杉槽漆斛江河傾，本來無垢洗更輕。倒床鼻息四鄰驚，紞如五鼓天未明。木魚呼粥亮且清，不聞人聲聞履聲。",
 about:'After three days carried through the hills, Su Shi spent a night at the Haihui (“Sea Assembly”) monastery, two li west of Lin’an town, founded under the Liang and rebuilt on a grand scale under Wuyue (the Xianchun Lin’an gazetteer, as 查慎行 quotes it). Every line rhymes.',
 c:[
 ['Three days in a carrying chair, travelling in the hills:','the hills are truly lovely, but there is little open level ground.','籃輿','A carrying chair of bamboo, borne on poles by two men.',
  S('left','valley','day',[['sedan',{x:[.22,.5],y:'g',h:.22,mv:1}],['pine',{x:.82,y:'g',s:.3}]],{fx:.62,far:'layers',seed:16320,cam:[[1.2,.42,.62],[1,.5,.5]],cm:['l2','end-2']})],
 ['Below, they plunge toward the Yellow Springs, above, into the blue;','the thread of a path we always have to fight the monkeys for.','黄泉 · 青冥','The Yellow Springs, under the earth, and the blue dark of the sky: “the perfect man looks up into the blue sky and down into the Yellow Springs” (Zhuangzi). Liu Yuxi saw field paths “like threads”.',
  S('right','gorge','day',[['plankway',{x:.04,x1:.3,y:.42,y1:.46}],['monkey',{x:.76,y:.36,h:.1,dir:-1,z:'fg',at:2,act:['howl','l2+.6']}],['mist',{y:.8,mh:.1,al:.7}]],{seed:16331})],
 ['My throat, the storeyed tower, binds tight at every gully and pit;','my thighs ache and my hungry belly rumbles.','重樓','The storeyed tower: in Daoist body-lore, the throat; this is my reading, as the commentators are silent, and the words may mean something else.',
  S('left','valley','day',[['sedan',{x:.42,y:'g',h:.22}],['pine',{x:.14,y:'g',s:.28}],['rock',{x:.66,y:'g',s:.12,hr:.6}],['sun',{x:[.6,.8],y:[.18,.36],r:.035,mv:2}]],{fx:.7,seed:16342})],
 ['Crossing a flying bridge to the north, we tread its booming planks;','a ring of wall a hundred paces round, like an old city.','繚垣','The wall that rings the monastery.',
  S('right','valley','dusk',[['bridge',{x:.46,y:.9,s:1.1,z:'fg',noscale:1}],['fig',{k:'scholar',v:0,x:[.26,.56],y:.85,h:.2,dir:1,walk:1,z:'fg',mv:1}],['site',{v:'yamen',x:.62,y:.66,ss:.3,at:2}]],{fx:.62,seed:16353})],
 ['The great bell is struck crosswise, a thousand fingers come to greet us;','the high hall takes in its guests, its doors unbarred all night.','千指','A thousand fingers: a hundred monks.',
  S('left','valley','dusk',[['temple',{x:.64,y:'r',s:.12}],['bell',{x:.86,y:'g',ss:.12,frame:1,ring:1}],['fig',{k:'monkstand',x:.5,y:'g',h:.2,dir:-1,at:2}],['fig',{k:'monkstand',x:.58,y:'g',h:.2,dir:-1,at:2}],['fig',{k:'monkstand',x:.66,y:'g',h:.2,dir:-1,t:['l2+.4','end']}],['fig',{k:'scholar',v:0,x:[.18,.38],y:'g',h:.22,dir:1,walk:1,mv:1}],['lamps',{x:.6,x1:.68,y:.5,n:2,at:2}]],{fx:.64,seed:16364})],
 ['From fir troughs into lacquered tubs a river pours;','I was without dirt to begin with, and washed I am lighter still.','本來無垢','Fir troughs and lacquered tubs: the monastery’s bathhouse. “Bathe this man without defilement”: from the Vimalakīrti sutra, as 施注 quotes it.',
  S('right','room','dusk',[['trough',{x:.08,x1:.42,y:.88,th:.2,drop:.07}],['bathtub',{x:.5,y:.9,s:.2,t:[-1,'l2+.6']}],['bathtub',{x:.5,y:.9,s:.2,bather:1,at:2}],['bathtub',{x:.74,y:.88,s:.13}],['lamp2',{x:.86,y:.88,ss:.22}]],{win:[.14,.12,.16,.24],bed:false})],
 ['I fall on the bed, and my snoring startles the neighbours all round;','thump, thump, the fifth watch drums, and day not yet come.','紞如','Thump, thump: from a Jin song of the fifth watch drum, “thump, thump, the fifth drum beats; the cock crows, day will break” (Jin shu, as 施注 quotes it).',
  S('left','room','night',[['bed',{x:.56,y:.88,s:.34}],['say',{x:.47,y:.74,z:'fg',t:['l1','l2']}],['lamp2',{x:.3,y:.9,ss:.2,lit:false}],['drum',{x:.84,y:.6,ss:.1,ghost:1,at:2}]],{win:[.14,.14,.16,.24],view:'sky',bed:false})],
 ['The wooden fish calls to gruel, clear and bright;','no voices are heard, only the sound of shoes.','木魚','The wooden fish, a gong shaped like a fish, struck to call the monks to the morning gruel; a fish never closes its eyes, and so it stands for keeping awake.',
  S('right','valley','dawn',[['temple',{x:.68,y:'r',s:.12}],
 ['muyu',{x:.56,y:'g',ss:.15,frame:1,ring:1,t:[-1,'l2+.6']}],
 ['muyu',{x:.56,y:'g',ss:.15,frame:1,at:2}],['fig',{k:'monkstand',x:[.06,.4],y:'g',h:.2,dir:1,walk:1,at:2,m:['l2','end-2']}],['fig',{k:'monkstand',x:[-.04,.32],y:'g',h:.2,dir:1,walk:1,at:2,m:['l2+.4','end-1.6']}],['fig',{k:'monkstand',x:[-.14,.24],y:'g',h:.2,dir:1,walk:1,at:2,m:['l2+.8','end-1.2']}],['mist',{y:.6,mh:.1,al:.6}]],{fx:.68,seed:16397})]
 ]},
{n:442, title:"海會寺清心堂",
 text:"南郭子綦初喪我，西來達摩尚求心。此堂不說有清濁，遊客自觀隨淺深。兩歲頻爲山水役，一溪長照雪霜侵。紛紛無補竟何事，慚愧高人閉戶吟。",
 about:'The Hall of the Clear Mind at the Haihui monastery. The lofty man is, by 查慎行’s reading, the old monk Youming, who had rebuilt the monastery; Su Shi’s colophon to Cai Xiang’s record of it says that when he came to Lin’an in 1073 the master was seventy-four, his ears and eyes keener than ever.',
 c:[
 ['Ziqi of the Southern Wall had just lost his self;','Bodhidharma, come from the west, was still looking for the mind.','喪我 · 求心','Ziqi of the Southern Wall sat leaning on his armrest, breathing out toward the sky, and said, “I have lost myself” (Zhuangzi). Huike asked Bodhidharma to set his mind at rest; told to bring it, he could not find it.',
  S('left','room','day',[['fig',{k:'sagesit',x:.4,y:.88,h:.34,dir:1,ghost:1,halo:.15,at:1}],['fig',{k:'sitter',monk:1,x:.58,y:.88,h:.34,dir:-1,ghost:1,halo:.15,at:2}],['smoke',{x:.5,y:.8,len:.16}]],{win:[.7,.14,.16,.24],bed:false})],
 ['This hall does not say whether the mind is clear or muddy;','the visitors look into themselves, each to his own depth.','清濁','Clear and muddy: the pure and the defiled.',
  S('right','valley','day',[['temple',{x:.64,y:'r',s:.12}],['pond',{x:.36,y:.96,s:.26}],['fig',{k:'scholar',v:0,x:.2,y:'g',h:.22,dir:1,at:2}],['fig',{k:'villager',x:.54,y:'g',h:.21,dir:-1,at:2}]],{fx:.64,seed:16368})],
 ['For two years I have been the servant of hills and streams;','one stream has long been showing me the frost and snow creeping in.','雪霜侵','Frost and snow creeping in: white hairs, seen in the stream.',
  S('left','shore','day',[['fig',{k:'scholar',v:0,x:.46,y:'g',h:.22,dir:1}],['tree',{x:.24,y:'g',s:.28,autumn:1}],['leaves',{kind:'leaf',n:12,wind:1,at:2}]],{far:'hills',seed:16379,cam:[[1,.5,.5],[1.3,.48,.72]]})],
 ['All this busy coming and going, of no help: what is it for?','I am ashamed before the lofty man, who chants behind his closed door.','高人','The lofty man: the old monk Youming.',
  S('right','valley','day',[['fig',{k:'official',x:[.1,.36],y:'g',h:.22,dir:1,walk:1,mv:1}],['fig',{k:'official',x:[-.04,.26],y:'g',h:.22,dir:1,walk:1,mv:1}],['temple',{x:.68,y:'r',s:.1}],['hut',{x:.6,y:'g',s:.2,at:2}],['say',{x:.66,y:.74,z:'fg',t:['l2+.5','end']}],['pine',{x:.8,y:'g',s:.28}]],{fx:.68,seed:16390})]
 ]}
);
