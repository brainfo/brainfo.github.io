'use strict';
// Su Shi, Nos. 411–424. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// 1073, at Hangzhou: the first day of autumn in a drought, a night at the Lingyin monastery
{n:411, title:"立秋日禱雨宿靈隱寺同周徐二令",
 text:"百重堆案掣身閑，一葉秋聲對榻眠。床下雪霜侵戶月，枕中琴筑落階泉。崎嶇世味嘗應遍，寂寞山棲老漸便。惟有憫農心尚在，起占雲漢更茫然。",
 about:'On the first day of autumn in 1073, in a drought, Su Shi went to pray for rain at the Lingyin monastery in the hills west of the West Lake, and spent the night there with Zhou Bin and Xu, the magistrates of Qiantang and Renhe, the two counties of Hangzhou.',
 c:[
 ['From desks piled a hundred deep I wrench myself free;','at one leaf’s autumn sound we sleep on facing couches.','堆案 · 一葉','Documents heaped on the desk: Ji Kang complained of “the affairs of the world, documents piled on the desk”. One leaf falling tells that autumn has come (Huainanzi).',
  S('left','room','dusk',[['desk',{x:.58,y:.88,s:.2,vase:false,t:[-1,'l2+.6']}],['books',{x:.54,y:.81,s:.12,t:[-1,'l2+.6']}],['scrolls',{x:.64,y:.8,s:.08,t:[-1,'l2+.6']}],['fig',{k:'scholar',v:0,x:[.44,.92],y:.88,h:.4,dir:1,walk:1,m:['l1+.6','l1e+1'],t:[-1,'l2']}],
 ['fig',{k:'sleeper',x:.34,y:.88,h:.2,at:2}],['fig',{k:'sleeper',x:.72,y:.88,h:.2,at:2}],['lamp2',{x:.53,y:.9,ss:.24,at:2}]],{win:[.26,.14,.2,.28],bed:false})],
 ['Below the bed, snow and frost: the moon coming in at the door;','in my pillow, zither and zhu: the spring falling by the steps.','琴筑','The qin zither and the zhu, a zither struck with a bamboo: the sound of the spring running down by the steps, heard from the pillow. The “frost” under the bed is moonlight, as in Li Bai’s “I took it for frost on the ground”.',
  S('right','room','night',[['beam',{x:.28,x1:.5,al:.32}],['fig',{k:'sleeper',x:.44,y:.88,h:.22}]],{win:[.62,.14,.2,.28],view:'sky',cam:[[1,.5,.5],[1.3,.4,.72]]})],
 ['The rough tastes of the world I must have tried them all;','the lonely life of the hills grows easier with age.','山棲','Living in the hills: the recluse’s life, which Su Shi, in office, could only visit.',
  S('left','valley','day',[['rock',{x:.22,y:'g',s:.14,hr:.6}],['rock',{x:.32,y:'g',s:.1,seed:7}],['fig',{k:'elder',x:[.36,.58],y:'g',h:.22,dir:1,walk:1,mv:1,t:[-1,'l2+.3']}],['hut',{x:.74,y:'r',s:.07,at:2}],['pine',{x:.9,y:'g',s:.3}],['fig',{k:'sagesit',x:.62,y:'g',h:.18,dir:1,at:2}]],{fx:.66,seed:15232})],
 ['Only my pity for the farmers is still alive;','I rise and read the Milky Way, and am more at a loss.','雲漢','The Milky Way. “Yunhan” is the ode in the Book of Songs in which King Xuan, in a drought, looks up at the River of Heaven; to read the sky for rain and find it clear is to despair.',
  S('right','field','night',[['millet',{x0:.05,x1:.62,y:.97,n:40,hh:.08,z:'fg'}],['fig',{k:'oldfarmer',x:.3,y:'g',h:.2,dir:1,at:1}],['fig',{k:'scholar',v:0,x:.44,y:'g',h:.22,dir:1,at:2,act:['point','l2+.5']}],['milkyway',{at:2}],['stars',{n:40,at:2}]],{})]
 ]},
// Ill, alone at the Jingci monastery on the south shore of the West Lake
{n:412, title:"病中獨遊淨慈謁本長老周長官以詩見寄仍邀遊靈隱因次韵答之",
 text:"卧聞禪老入南山，淨掃清風五百間。我與世疏宜獨往，君緣詩好不容攀。自知樂事年年減，難得高人日日閑。欲問雲公覓心地，要知何處是無還。",
 about:'Ill, Su Shi went alone to the Jingci monastery below the Nanping hill on the south shore of the West Lake, to call on the elder Ben. Zhou Bin sent him a poem inviting him to the Lingyin monastery as well, and Su Shi answered in the same rhymes.',
 c:[
 ['Lying ill, I heard the Chan elder had gone into the Southern Hills,','and a clear wind swept clean five hundred bays.','禪老 · 五百間','The Chan elder: by 查慎行’s reading, the master Zongben, then abbot of Jingci. Five hundred bays: the great monastery, which had a hall of the five hundred arhats.',
  S('left','shore','day',[['temple',{x:.68,y:.5,s:.045,z:'sky'}],['temple',{x:.78,y:.5,s:.034,z:'sky',seed:3}],['fig',{k:'monkstand',x:[.28,.5],y:'g',h:.22,dir:1,walk:1,mv:1}],['willow',{x:.14,y:'g',s:.26}],['leaves',{kind:'leaf',n:22,wind:3,at:2}]],{far:'hills',wind:2})],
 ['Estranged from the world, I do best to go alone;','you, for the fineness of your poems, are hard to climb up to.','不容攀','Not to be reached by climbing: Zhou Bin’s poem is too fine for Su Shi to keep up with.',
  S('right','valley','day',[['fig',{k:'scholar',v:0,x:[.16,.38],y:'g',h:.22,dir:1,walk:1,mv:1}],['site',{v:'crag',x:.72,y:.96,ss:.4,at:2}],['fig',{k:'official',x:.72,y:.73,h:.2,dir:-1,noscale:1,at:2}],['say',{x:.64,y:.64,t:['l2+.5','l2e+1']}],['pine',{x:.06,y:'g',s:.28}]],{fx:.3})],
 ['I know that my pleasures grow fewer year by year;','rare is the lofty man who is at leisure day after day.','高人','The lofty man: the elder Ben, whose days are all leisure.',
  S('left','shore','dusk',[['tree',{x:.3,y:'g',s:.3,bare:1}],['fig',{k:'scholar',v:0,x:.42,y:'g',h:.22,dir:1}],['leaves',{kind:'leaf',n:10,wind:1,at:1}],['pine',{x:.86,y:'g',s:.3}],['fig',{k:'sitter',monk:1,x:.72,y:'g',h:.2,dir:-1,at:2}]],{far:'hills'})],
 ['I would ask Master Yun to help me find the ground of the mind,','to learn where it is that nothing can be given back.','雲公 · 無還','Master Yun: the monk Deyun of Wonder Peak, to whom Mañjuśrī sends the pilgrim Sudhana in the Avataṃsaka sutra; here, the elder. Su Shi’s note: the Śūraṅgama sutra says, “I will now show you the ground that cannot be given back.” There the Buddha shows Ānanda that light, darkness and all the rest can be given back to their causes, but the seeing itself cannot.',
  S('right','room','dusk',[['fig',{k:'sitter',v:0,x:.3,y:.88,h:.38,dir:1,say:['l1','l1e']}],['fig',{k:'sitter',monk:1,x:.58,y:.88,h:.38,dir:-1}],['lamp2',{x:.44,y:.9,ss:.24,lit:false,at:1}],['lamp2',{x:.44,y:.9,ss:.24,at:2}]],{win:[.7,.14,.18,.26],bed:false})]
 ]},
// 1073: ill, at the Patriarch’s Stupa cloister by the Tiger-Run Spring
{n:413, title:"病中遊祖塔院",
 text:"紫李黄瓜村路香，烏紗白葛道衣涼。閉門野寺松陰轉，欹枕風軒客夢長。因病得閑殊不惡，安心是藥更無方。道人不惜階前水，借與匏樽自在嘗。",
 about:'Ill in the heat of 1073, Su Shi visited the Patriarch’s Stupa cloister, the temple at the Tiger-Run Spring in the Daci hills south of the West Lake (Su Zhe’s answering poems call it the monks’ house at the Tiger-Run Spring).',
 c:[
 ['Purple plums and yellow melons scent the village road;','in a black gauze cap and white hemp, my Daoist robe is cool.','烏紗 · 白葛','A cap of black gauze and a robe of white kudzu cloth, light summer wear: Su Shi is out of his official dress, clothed like a man of the Way.',
  S('left','valley','day',[['fruit',{x:.7,y:'g',s:.3,col:[118,62,104],n:60,size:.012}],['fruit',{x:.86,y:'g',s:.24,col:[118,62,104],n:40,seed:4,size:.012}],['fig',{k:'scholar',v:0,x:[.2,.48],y:'g',h:.24,dir:1,walk:1,mv:12}],['melons',{x:.58,y:'g',s:.22}],
 ['mist',{y:.5,mh:.12,al:.4}]],{fx:.4,wind:1.5,seed:15284})],
 ['The country temple’s gate is shut; the pine shade turns;','leaning on a pillow in the breezy gallery, the guest’s dream is long.','風軒','An open gallery that catches the breeze.',
  S('right','valley','day',[['temple',{x:.66,y:'r',s:.1}],['pine',{x:.28,y:'g',s:.32}],['sun',{x:[.36,.46],y:[.16,.1],r:.04,mv:1}],['fig',{k:'sleeper',x:.36,y:'g',h:.18,at:2}]],{fx:.66,wind:1.5,seed:15284})],
 ['To be ill, and so at leisure, is not bad at all;','a quiet mind is the medicine, and there is no other prescription.','安心','To set the mind at rest. Huike asked Bodhidharma to set his mind at rest; told to bring it, he said he could not find it. “There, I have set it at rest for you,” said Bodhidharma.',
  S('left','valley','day',[['pine',{x:.86,y:'g',s:.32}],['fig',{k:'sitter',v:0,x:.6,y:'g',h:.22,dir:-1}],['pot',{x:.5,y:.95,ss:.11,z:'fg',t:[-1,'l2+.6']}],['smoke',{x:.5,y:.9,len:.14,t:[-1,'l2+.6']}],['fig',{k:'sitter',monk:1,x:.4,y:'g',h:.22,dir:1,at:2}]],{fx:.4,seed:15284})],
 ['The monk does not grudge the water before his steps,','and lends me a gourd cup to taste it as I please.','匏樽','A cup made from a dried gourd.',
  S('right','valley','day',[['rock',{x:.26,y:'g',s:.16,hr:.9}],['falls',{x:.29,y:.8,y1:.93,w:.006,bare:1,z:'fg'}],['eddy',{x:.3,y:.95,r:.03,n:3,z:'fg'}],['fig',{k:'monkstand',x:.42,y:'g',h:.22,dir:-1,at:1}],['fig',{k:'sitter',v:0,x:.46,y:'g',h:.22,dir:-1,at:2,act:['gourd','l2+.4']}],['pine',{x:.66,y:'g',s:.3}]],{fx:.4,seed:15284})]
 ]},
{n:414, title:"虎跑泉",
 text:"亭亭石塔東峰上，此老初來百神仰。虎移泉眼趁行脚，龍作浪花供撫掌。至今遊人灌濯罷，卧聽空階環玦響。故知此老如此泉，莫作人間去來想。",
 about:'The Tiger-Run Spring in the Daci hills south of the West Lake. The story told at Hangzhou is that the Chan master Huanzhong (Xingkong), who had come to live there, had no water, and in the night two tigers scratched open the ground and the spring welled up; 查慎行 notes that an older biography sets the tiger story at Mount Heng, before he came to Hangzhou.',
 c:[
 ['Tall and straight, the stone stupa on the eastern peak:','when this old man first came, all the spirits looked up to him.','此老','This old man: the master who founded the temple and lies under the stupa.',
  S('left','valley','day',[['stupa',{x:.7,y:'r',s:.08}],['pine',{x:.86,y:'g',s:.3}],['fig',{k:'monkstand',x:[.36,.56],y:'g',h:.22,dir:1,walk:1,ghost:1,halo:.15,at:2,m:['l2','l2e']}],['cloudS',{x:.3,y:.32,ss:.34,at:2}],['fig',{k:'immortal',x:.24,y:.3,h:.15,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}],['fig',{k:'immortal',x:.36,y:.3,h:.15,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,t:['l2+.5','end']}]],{fx:.7,seed:15321})],
 ['Tigers moved the spring’s eye to follow his wandering feet;','dragons made spray to answer the clapping of his hands.','撫掌','To clap the hands. The Jade Spring temple at Hangzhou had a Clapping Spring, which its story connected with a dragon and the monk Tanchao (查慎行, from the Chenghua gazetteer of Hangzhou).',
  S('right','valley','day',[['tiger',{x:.62,y:'g',h:.2,dir:-1}],['tiger',{x:.84,y:'g',h:.19,dir:-1,t:['l1+.6','end']}],['fig',{k:'monkstand',x:.28,y:'g',h:.2,dir:1}],['rock',{x:.44,y:'g',s:.22,hr:.4}],['falls',{x:.45,y:.84,y1:.95,w:.007,bare:1,z:'fg',t:['l1e-1','end']}],
   ['dragon',{x:.46,y:[.9,.58],ss:.18,dir:1,ghost:1,halo:.2,z:'fg',noscale:1,at:2,mv:2}],['eddy',{x:.46,y:.96,r:.03,n:3,z:'fg',at:2}]],{fx:.3,seed:15321})],
 ['To this day travellers, when they have washed,','lie and listen on the empty steps to the chime of jade rings.','環玦','Jade rings and split rings, worn at the girdle: the tinkle of the falling water.',
  S('left','valley','day',[['rock',{x:.66,y:'g',s:.16,hr:.9}],['falls',{x:.69,y:.8,y1:.93,w:.008,bare:1,z:'fg'}],['eddy',{x:.7,y:.95,r:.03,n:3,z:'fg'}],['fig',{k:'villager',x:.56,y:'g',h:.22,dir:1,at:1}],['fig',{k:'sitter',x:.78,y:'g',h:.2,dir:-1,at:1}],['fig',{k:'sleeper',x:.44,y:'g',h:.14,at:2}],['pine',{x:.88,y:'g',s:.3}]],{fx:.6,seed:15321})],
 ['So I know that this old man is like this spring:','do not think of him as coming and going in the world of men.','去來想','The thought of going and coming. In the Vimalakīrti sutra, Vimalakīrti takes up a whole world in his right hand and puts it back, and those in it never think that they have gone or come.',
  S('right','valley','day',[['stupa',{x:.62,y:'r',s:.08}],['rock',{x:.36,y:'g',s:.16,hr:.9}],['falls',{x:.39,y:.8,y1:.93,w:.008,bare:1,z:'fg'}],['eddy',{x:.4,y:.95,r:.03,n:3,z:'fg'}],['fig',{k:'sitter',monk:1,x:.5,y:'g',h:.2,dir:-1,ghost:1,halo:.2,t:[-1,'l2+1.2']}],['mist',{y:.6,mh:.12,al:[.2,.6],mv:2}]],{fx:.62,seed:15321})]
 ]},
// The fifth day of the seventh month of 1073: five quatrains left for the elder Rong at the Buddha-Sun monastery
{n:415, title:"佛日山榮長老方丈五絕  其一",
 text:"陶令思歸久未成，遠公不出但聞名。山中只有蒼髯叟，數里蕭蕭管送迎。",
 about:'On the fifth day of the seventh month of 1073, coming back from the Chang’an dam, Su Shi called on the elder Rong at the Buddha-Sun monastery on Mount Fori, north-east of Hangzhou, and left him five quatrains (the Xianchun Lin’an gazetteer, as 查慎行 quotes it). The first: the elder does not come out; the pines see the guest in.',
 c:[
 ['Magistrate Tao longed to go home, but long could not;','Master Yuan never comes out: I only hear his name.','陶令 · 遠公','Tao Yuanming, the magistrate who gave up office and went home to his fields; Huiyuan of Mount Lu, who never went beyond the Tiger Brook when he saw a guest off. Su Shi casts himself as the one and the elder Rong as the other.',
  S('left','valley','day',[['fig',{k:'scholar',v:0,x:.34,y:'g',h:.24,dir:1,act:['point','l2+.4']}],['willow',{x:.18,y:'g',s:.26}],['temple',{x:.7,y:'r',s:.1,at:2}],['mist',{y:.46,mh:.2,al:[.95,.45],mv:2}]],{fx:.7,seed:15358})],
 ['In the hills there are only the grey-bearded old men,','for miles, soughing, seeing guests out and in.','蒼髯叟','The grey-bearded old man: the pine. Asked who his best friend in the hills was, the monk Faqian pointed to a pine. The path up Mount Fori was lined with great old pines.',
  S('right','valley','day',[['pine',{x:.14,y:'g',s:.34}],['pine',{x:.3,y:'g',s:.3,seed:4}],['pine',{x:.62,y:'g',s:.32,seed:7}],['pine',{x:.82,y:'g',s:.28,seed:9,at:2}],['pine',{x:.5,y:.66,s:.14,seed:11,at:2}],['fig',{k:'scholar',v:0,x:[.2,.46],y:'g',h:.22,dir:1,walk:1,mv:12}]],{fx:.6,wind:2.5,seed:15358})]
 ]},
{n:416, title:"佛日山榮長老方丈五絕  其二",
 text:"千株玉槊攙雲立，一穗珠旒落鏡寒。何處霜眉碧眼客，結爲三友冷相看。",
 about:'The second of the five quatrains left for the elder Rong at the Buddha-Sun monastery.',
 c:[
 ['A thousand jade lances stand piercing the clouds;','one tassel of strung pearls falls, cold, into the mirror.','玉槊 · 珠旒','Jade lances and a tassel of pearls such as hangs from a crown. The commentators leave the images unexplained; they seem to be the tall bamboo of the hill and a thin fall of water dropping into a still pool.',
  S('left','valley','day',[['bamboo',{x:.56,y:'g',s:.34}],['bamboo',{x:.68,y:'g',s:.38}],['bamboo',{x:.8,y:'g',s:.34}],['bamboo',{x:.92,y:'g',s:.3}],['clouds',{y:.14,n:5,drift:1}],['rock',{x:.32,y:'g',s:.16,hr:.9,at:2}],['falls',{x:.35,y:.8,y1:.93,w:.007,bare:1,z:'fg',at:2}],['eddy',{x:.36,y:.95,r:.035,n:3,z:'fg',at:2}]],{fx:.4,seed:15395})],
 ['Where is the guest with frosty brows and blue eyes,','to make three friends with them, looking coolly at one another?','霜眉碧眼','Frost-white brows and blue eyes: an old monk, like Bodhidharma, “the blue-eyed foreign monk”. Bai Juyi said of two rocks in his garden: “Though stones cannot speak, they let me make three friends with them.”',
  S('right','valley','day',[['bamboo',{x:.62,y:'g',s:.34}],['bamboo',{x:.76,y:'g',s:.38}],['bamboo',{x:.9,y:'g',s:.32}],['rock',{x:.3,y:'g',s:.16,hr:.9}],['falls',{x:.33,y:.8,y1:.93,w:.007,bare:1,z:'fg'}],['eddy',{x:.34,y:.95,r:.035,n:3,z:'fg'}],['fig',{k:'sitter',monk:1,x:.48,y:'g',h:.22,dir:-1,at:2}]],{fx:.4,seed:15395})]
 ]},
{n:417, title:"佛日山榮長老方丈五絕  其三",
 text:"東麓雲根露角牙，細泉幽咽走金沙。不堪土肉埋山骨，未放蒼龍浴渥洼。",
 about:'The third of the five quatrains left for the elder Rong at the Buddha-Sun monastery: the rocks and the spring on the eastern slope.',
 c:[
 ['On the eastern slope the roots of the clouds show horns and teeth;','a thin spring, sobbing low, runs over golden sand.','雲根 · 金沙','Roots of the clouds: rocks, from which clouds were thought to rise; Bai Juyi called a Lake Tai rock “a piece cut from the roots of the green clouds”. The Golden Sand spring is named in the Xianchun Lin’an gazetteer, which cites this poem.',
  S('left','valley','day',[['rock',{x:.5,y:'g',s:.2,hr:.8}],['rock',{x:.66,y:'g',s:.14,seed:7}],['rock',{x:.78,y:'g',s:.18,hr:1,seed:12}],['pine',{x:.9,y:'g',s:.28}],['falls',{x:.54,y:.82,y1:.94,w:.006,bare:1,z:'fg',at:2}],['eddy',{x:.5,y:.96,r:.03,n:3,z:'fg',at:2}]],{fx:.62,seed:15432})],
 ['I cannot bear that the earth’s flesh buries the mountain’s bones,','that the grey dragon is not yet let go to bathe in the Wowa.','渥洼','Wowa: the pool where the heavenly horse of Emperor Wu of Han was born. The Xianchun Lin’an gazetteer gives the name also to a dragon pool on the Yellow Crane hill, just north of Mount Fori.',
  S('right','valley','day',[['knoll',{x:.42,y:.96,s:.3,trees:1}],['rock',{x:.36,y:'g',s:.1,hr:.5}],['rock',{x:.5,y:'g',s:.08,seed:7}],['dragon',{x:[.7,.62],y:[.42,.36],ss:.2,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:2,mv:2}],['clouds',{y:.36,n:4,at:2}]],{fx:.66,seed:15469})]
 ]},
{n:418, title:"佛日山榮長老方丈五絕  其四",
 text:"食罷茶甌未要深，清風一榻抵千金。腹摇鼻息庭花落，還盡平生未足心。",
 about:'The fourth of the five quatrains left for the elder Rong at the Buddha-Sun monastery: tea and a nap after the meal.',
 c:[
 ['After the meal the tea bowl need not be deep;','one couch in the clear breeze is worth a thousand in gold.','茶甌 · 一榻','A bowl of tea after the monks’ meal, then a couch in the breeze: the pleasures of an afternoon at the monastery.',
  S('left','room','day',[['desk',{x:.36,y:.88,s:.16,vase:false}],['bowl',{x:.36,y:.8,ss:.04,fill:'none'}],['fig',{k:'sitter',v:0,x:.5,y:.88,h:.38,dir:-1,at:1}],['couch',{x:.68,y:.9,s:.28,at:2}]],{win:[.14,.14,.18,.26],bed:false,wind:2})],
 ['Belly heaving with my snores, while the courtyard flowers fall,','I make up all my life’s unsatisfied longing.','腹摇鼻息','Belly heaving and breath through the nose: a phrase from Sun Qiao, a late Tang writer, for his own deep sleep.',
  S('right','valley','day',[['fruit',{x:.3,y:'g',s:.3,flower:1,col:[236,170,180],n:80,bare:1}],['fig',{k:'sleeper',x:.5,y:'g',h:.16}],['leaves',{kind:'petal',n:22,wind:1,at:2}],['pine',{x:.86,y:'g',s:.3}]],{fx:.6,seed:15469})]
 ]},
{n:419, title:"佛日山榮長老方丈五絕  其五",
 text:"日射回廊午枕明，水沈銷盡碧煙橫。山人睡覺無人見，只有飛蚊遶鬢鳴。",
 about:'The last of the five quatrains left for the elder Rong at the Buddha-Sun monastery: waking from the noon sleep.',
 c:[
 ['The sun strikes the winding gallery, my noon pillow is bright;','the aloeswood has burned away, and its blue smoke lies across.','水沈','Aloeswood incense, called “sinking in water” because the resinous wood is heavier than water.',
  S('left','room','day',[['beam',{x:.44,x1:.7,al:.26}],['fig',{k:'sleeper',x:.58,y:.88,h:.22}],['desk',{x:.28,y:.88,s:.14,vase:false,incense:1}],['smoke',{x:.27,y:.79,len:.16,t:[-1,'l2+.6']}],['mist',{y:.6,mh:.04,al:[0,.35],mv:2}]],{win:[.66,.14,.2,.28],bed:false})],
 ['The man of the hills wakes from his sleep, and no one sees;','only the flying mosquitoes whine about his temples.','飛蚊','Flying mosquitoes; 施注 cites a Tang rhapsody: “the sun slants in at the window, flying mosquitoes round the temples.”',
  S('right','room','day',[['beam',{x:.3,x1:.56,al:.22}],['fig',{k:'sleeper',x:.44,y:.88,h:.22,at:1}],['fig',{k:'sitter',v:0,x:.42,y:.88,h:.4,dir:1,at:2}],['desk',{x:.72,y:.88,s:.14,vase:false,incense:1}],
 ['mosquitoes',{x:.44,y:.6,n:12,w:.05,hh:.035,at:2}]],{win:[.16,.14,.2,.28],bed:false,cam:[[1,.5,.5],[1.25,.44,.62]]})]
 ]},
// The spring equinox of 1073: snow on the blossom
{n:420, title:"癸丑春分後雪",
 text:"雪入春分省見稀，半開桃李不勝威。應慚落地梅花識，却作漫天柳絮飛。不分東君專節物，故將新巧發陰機。從今造物尤難料，更暖須留御臘衣。",
 about:'Snow after the spring equinox of 1073 (the year 癸丑), when the peach and plum were already half open. 查慎行 moves the poem to the spring of 1073, where Su Zhe’s answering poem stands; one edition titles it “Snow on the tenth day of the second month”.',
 c:[
 ['Snow past the spring equinox is rarely seen;','the half-open peach and plum cannot bear its might.','春分','The spring equinox, in the second month: snow so late in the spring is rare.',
  S('left','valley','day',[['fruit',{x:.5,y:'g',s:.3,flower:1,col:[236,150,160],n:90,bare:1}],['fruit',{x:.7,y:'g',s:.26,flower:1,col:[246,240,232],n:80,bare:1,seed:5}],['leaves',{kind:'petal',n:18,wind:1.5,at:2}]],{fx:.6,wx:'snow',wxt:['l1+.8','end'],seed:15543})],
 ['It should be ashamed: the fallen plum blossom knows it for what it is;','and yet it flies over all the sky like willow catkins.','柳絮','Willow catkins: Xie Daoyun likened falling snow to “willow catkins rising on the wind”; Han Yu, turning it round, wrote of catkins that “only know how to fly over the sky like snow”.',
  S('right','valley','day',[['plum',{x:.3,y:'g',s:.34}],['willow',{x:.66,y:'g',s:.3,at:2}],['willow',{x:.84,y:'g',s:.24,at:2}]],{fx:.6,wx:'snow',wxt:['l2-.5','end'],wind:2,seed:15554})],
 ['Resenting that the Lord of the East keeps the season’s things to himself,','it springs new tricks from the workings of the dark.','東君 · 陰機','The Lord of the East: the god of spring. The workings of the dark (yin): the hidden forces that bring cold and snow; Han Yu has the snow “playing with the workings of the dark”.',
  S('left','valley','day',[['cloudS',{x:.62,y:.3,ss:.26,t:[-1,'l2+1']}],['fig',{k:'immortal',x:.62,y:.28,h:.12,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,t:[-1,'l2+1']}],['sun',{x:.8,y:.2,r:.04,t:[-1,'l2+1']}],['fruit',{x:.4,y:'g',s:.28,flower:1,col:[236,150,160],n:80,bare:1}],
   ['clouds',{y:[-.06,.1],n:8,dark:1,drift:3,mv:2}]],{fx:.6,wx:'snow',wxt:['l2+.5','end'],seed:15565})],
 ['From now on the Maker is harder still to foresee:','even when it turns warmer, keep the clothes you wore against the winter.','臘衣','Clothes for the twelfth month, the depth of winter.',
  S('right','room','day',[['fig',{k:'scholar',v:0,x:.42,y:.88,h:.4,dir:-1}],['chest',{x:.66,y:.88,s:.16,at:2}]],{win:[.12,.14,.22,.3],bed:false,wx:'snow'})]
 ]},
// Gushan, the island hill in the West Lake: the Cypress Hall and the Bamboo Pavilion
{n:421, title:"孤山二詠 柏堂",
 text:"道人手種幾生前，鶴骨龍姿尚宛然。雙幹一先神物化，九朝三見太平年。忽驚華構依巖出，乞與佳名到處傳。此柏未枯君記取，灰心聊伴小乘禪。",
 about:'Two poems on Gushan, the island hill in the West Lake. Su Shi’s preface: on Gushan there were two cypresses from the Chen dynasty; one had been cut for firewood, and the other an old man at the foot of the hill had known as a dead tree since he was a boy, yet it was as hard as metal and stone, and better than the living. The monk Zhiquan built a hall beside it, the Cypress Hall, next to the Bamboo Pavilion of Bai Juyi, and asked for two poems.',
 c:[
 ['Planted by a man of the Way, how many lives ago?','Its crane’s bones and dragon’s bearing are still plain to see.','鶴骨龍姿','Crane’s bones and dragon’s bearing: the gaunt, twisting trunk of the dead cypress. The local gazetteer says the cypresses were planted when the temple there was founded, in 561.',
  S('left','shore','day',[['fig',{k:'monkstand',x:.58,y:'g',h:.22,dir:-1,ghost:1,halo:.2,at:1}],['tree',{x:.5,y:'g',s:.38,dead:1,lean:-.2,at:2}],['rock',{x:.66,y:'g',s:.12}],['mist',{y:.5,mh:.1,al:.5}]],{far:'hills',seed:15580})],
 ['Of the twin trunks one went first, a divine thing transformed;','through nine dynasties it has seen three ages of peace.','九朝 · 三見太平','Nine dynasties: from the Chen, through the Sui, the Tang and the Five Dynasties, to the Song (施注). Three ages of peace: under the Sui, the Tang and the Song (查慎行).',
  S('right','shore','day',[['tree',{x:.36,y:'g',s:.34,dead:1,seed:3,t:[-1,'l1e']}],
 ['tree',{x:.5,y:'g',s:.38,dead:1,lean:-.2}],['rock',{x:.66,y:'g',s:.12}],['sun',{x:[.2,.8],y:[.4,.16],r:.04,mv:2}]],{far:'hills',seed:15580})],
 ['Suddenly, to my surprise, a fine hall rises against the rock,','and lends it a good name to be passed on everywhere.','華構','The fine building: Zhiquan’s Cypress Hall.',
  S('left','shore','day',[['tree',{x:.4,y:'g',s:.38,dead:1,lean:-.2}],['rock',{x:.56,y:'g',s:.12}],['temple',{x:.74,y:'g',s:.2,t:['l1+.4','end']}],['fig',{k:'villager',x:[1.05,.6],y:'g',h:.2,dir:-1,walk:1,at:2,m:['l2','l2e']}],['fig',{k:'scholar',x:[1.15,.66],y:'g',h:.2,dir:-1,walk:1,at:2,m:['l2+.5','l2e+.5']}]],{far:'hills',seed:15580})],
 ['This cypress is not dead: remember that;','with its heart of ashes it keeps a solitary meditation company.','灰心 · 小乘','A heart like dead ashes (Zhuangzi). The Lesser Vehicle: the way of the arhat who frees himself alone, as against the bodhisattva’s Great Vehicle. The dead tree keeps a monk’s solitary meditation company.',
  S('right','shore','dusk',[['tree',{x:.5,y:'g',s:.38,dead:1,lean:-.2}],['fig',{k:'sitter',monk:1,x:.36,y:'g',h:.2,dir:1}],['smoke',{x:.44,y:.9,len:.16,at:2}],['mist',{y:.52,mh:.1,al:[.2,.6],mv:2}]],{far:'hills',seed:15580})]
 ]},
{n:422, title:"孤山二詠 竹閣",
 text:"海山兜率兩茫然，古寺無人竹滿軒。白鶴不留歸後語，蒼龍猶是種時孫。兩叢却似蕭郎筆，千畝空懷渭上村。欲把新詩問遺像，病維摩詰更無言。",
 about:'The second of the two Gushan poems: the Bamboo Pavilion that Bai Juyi built when he was governor of Hangzhou in the 820s, near the Chan master Niaoke (“Bird’s Nest”), who lived in a pine; it stood behind the Cypress Hall.',
 c:[
 ['The mountain in the sea, the Tushita heaven: both lost in haze;','the old temple is empty, and bamboo fills the gallery.','海山 · 兜率','A merchant blown to an island of immortals was shown a closed cloister “waiting for Bai Letian”. Bai answered in a poem that the sea mountain was not where he would go: he would go to the Tushita heaven.',
  S('left','shore','day',[['site',{v:'xiandu',x:.66,y:.42,ss:.24,ghost:1,halo:.2,z:'sky',at:1}],['clouds',{y:.4,n:5,at:1}],['temple',{x:.62,y:'g',s:.2,at:2}],['bamboo',{x:.46,y:'g',s:.3,at:2}],['bamboo',{x:.86,y:'g',s:.3,at:2}]],{far:'hills',seed:15617})],
 ['The white crane left no word when it came back;','the green dragons are still grandsons of the ones he planted.','白鶴 · 蒼龍','The crane that came home to its old city after a thousand years and sang that all had changed; here no crane brings back a word from Bai. Green dragons: bamboo shoots, called “dragon’s grandchildren”.',
  S('right','shore','day',[['crane',{x:[.5,1.1],y:[.5,.2],ss:.12,fly:1,dir:1,mv:1}],['bamboo',{x:.2,y:'g',s:.34}],['bamboo',{x:.36,y:'g',s:.16,seed:4,at:2}],['bamboo',{x:.48,y:'g',s:.12,seed:7,t:['l2+.6','end']}]],{far:'hills',seed:15628})],
 ['Two clumps, just like the brush of Master Xiao;','a thousand acres on the Wei: a longing for the village there, in vain.','蕭郎 · 渭上村','Xiao Yue, the Tang painter of bamboo; Bai Juyi’s poem on his painting begins with “two clumps, fifteen stems”. The Shiji counts a thousand mu of bamboo on the Wei as wealth equal to a marquisate; Bai Juyi had once lived in retirement in a village on the Wei.',
  S('left','shore','day',[['bamboo',{x:.42,y:'g',s:.3}],['bamboo',{x:.58,y:'g',s:.28,seed:5}],['bamboo',{x:.3,y:.5,s:.06,ghost:1,halo:.1,z:'sky',at:2}],['bamboo',{x:.4,y:.5,s:.07,seed:3,ghost:1,halo:.1,z:'sky',at:2}],['bamboo',{x:.6,y:.5,s:.06,seed:6,ghost:1,halo:.1,z:'sky',at:2}],['bamboo',{x:.72,y:.5,s:.07,seed:8,ghost:1,halo:.1,z:'sky',at:2}],
   ['site',{v:'village',x:.84,y:.52,ss:.08,ghost:1,halo:.1,z:'sky',at:2}]],{far:'hills',seed:15639})],
 ['I would take my new poem and put my question to his portrait;','the sick Vimalakīrti is more silent than ever.','維摩詰','Vimalakīrti, the sick layman of the sutra, who answered the question of non-duality with silence. Here the portrait of Bai Juyi in the pavilion makes no answer.',
  S('right','room','day',[['fig',{k:'scholar',v:0,x:.34,y:.88,h:.4,dir:1,act:['point','l1+.5']}],['scrolls',{x:.44,y:.9,s:.08}]],{win:false,door:false,bed:false,scroll:[.62,'portrait',.16],cam:[[1,.5,.5],[1.3,.6,.5]]})]
 ]},
// With the prefect Chen Xiang, home by moonlight from the Youmei Hall
{n:423, title:"與述古自有美堂乘月夜歸",
 text:"娟娟雲月稍侵軒，瀲瀲星河半隱山。魚鑰未收清夜永，鳳簫猶在翠微間。淒風瑟縮經絃柱，香霧淒迷著髻鬟。共喜使君能鼓樂，萬人爭看火城還。",
 about:'Coming home by moonlight with Chen Xiang (Shugu), the prefect of Hangzhou, from a feast at the Youmei Hall on Wu Hill, with the singers of the party and the townspeople crowding to watch.',
 c:[
 ['Lovely, the moon through the clouds steals toward the eaves;','rippling, the River of Stars lies half hidden behind the hills.','星河','The River of Stars: the Milky Way.',
  S('left','valley','night',[['pavilion',{x:.66,y:'r',s:.1}],['moon',{x:.5,y:[.36,.22],r:.035,mv:1}],['clouds',{y:.3,n:4,drift:1}],['milkyway',{at:2}],['stars',{n:30,at:2}]],{fx:.66,seed:15654})],
 ['The fish-shaped key is not yet taken in, the clear night is long;','the phoenix pipes still sound among the green slopes.','魚鑰 · 翠微','Locks were made in the shape of a fish, which never shuts its eyes, to keep watch through the night: the city gate is not yet locked. Cuiwei: the green slopes just below a hilltop.',
  S('right','valley','night',[['wall',{x:.62,y:'r',s:.12}],['lamps',{x:.58,x1:.66,y:.52,n:2}],['moon',{x:.3,y:.2,r:.035}],['fig',{k:'fluter',x:.38,y:'g',h:.22,dir:1,at:2}],['fig',{k:'pipa',x:.24,y:'g',h:.22,dir:1,t:['l2+.5','end']}]],{fx:.62,seed:15665})],
 ['A chill wind shivers through the strings and their bridges;','a fragrant mist settles, blurring, on the coiled hair.','香霧 · 髻鬟','Du Fu, on a moonlit night: “Fragrant mist dampens her cloud of hair; the clear light chills her jade arms.” Here the singing girls of the party, out in the night air.',
  S('left','valley','night',[['fig',{k:'pipa',x:.46,y:'g',h:.24,dir:1}],['fig',{k:'woman',x:.6,y:'g',h:.24,dir:-1,act:['sing','l1']}],['willow',{x:.84,y:'g',s:.28}],['moon',{x:.3,y:.22,r:.035}],['mist',{y:.86,mh:.16,al:[0,.65],mv:2}]],{fx:.5,wind:2.5,seed:15676})],
 ['All rejoice that the governor can enjoy his music;','ten thousand people crowd to watch the city of fire come home.','火城','The city of fire: at the Tang court the high officials came to dawn audience ringed by hundreds of torches, and this was called a “city of fire” (Guoshi bu); here the torches of the prefect’s party winding home.',
  S('right','valley','night',[['wall',{x:.5,y:'r',s:.12}],['lamps',{x:.46,x1:.54,y:.5,n:2}],['torch',{x:[.86,.5],y:.98,bearer:.24,z:'fg',m:['l1','l2e']}],['torch',{x:[.98,.62],y:.98,bearer:.24,z:'fg',m:['l1+.4','l2e+.4']}],['torch',{x:[1.1,.74],y:.98,bearer:.24,z:'fg',m:['l1+.8','l2e+.8']}],
   ['fig',{k:'villager',x:.22,y:'g',h:.22,dir:1,at:2}],['fig',{k:'child',x:.3,y:'g',h:.14,dir:1,at:2,act:['wave','l2+.6']}],['fig',{k:'villager',x:.14,y:'g',h:.22,dir:1,v:2,t:['l2+.4','end']}]],{fx:.5,seed:15687})]
 ]},
// A sudden storm seen from the Youmei Hall on Wu Hill
{n:424, title:"有美堂暴雨",
 text:"游人脚底一聲雷，滿座頑雲撥不開。天外黑風吹海立，浙東飛雨過江來。十分瀲灧金樽凸，千杖敲鏗羯鼓催。喚起謫仙泉灑面，倒傾鮫室瀉瓊瑰。",
 about:'A sudden storm seen from the Youmei Hall on Wu Hill, high above Hangzhou, between the West Lake and the Qiantang River.',
 c:[
 ['A clap of thunder under the visitors’ feet;','stubborn clouds fill the seats and will not be brushed away.','游人脚底','Under the visitors’ feet: the hall stands so high that the storm breaks below it.',
  S('left','town','day',[['pavilion',{x:.64,y:'r',s:.1}],['lightning',{x:.4,y:.66,len:.18,per:1.6}],['clouds',{y:[.8,.56],n:7,dark:1,drift:2,mv:2}],['mist',{y:.6,mh:.14,al:[.2,.8],mv:2}]],{tx:.64,far:'hills'})],
 ['Beyond the sky a black wind blows the sea upright;','flying rain from east of the Zhe comes over the river.','黑風 · 海立','A black wind: in the Lotus sutra, the gale that drives ships to the land of demons. The sea standing upright: Du Fu wrote that “the waters of the four seas all stood up”; Huang Tingjian defended the line against readers who said the sea cannot stand.',
  S('right','river','day',[['waves',{y:.54,rows:6}],['clouds',{y:[-.04,.1],n:8,dark:1,drift:4,mv:1}],['clouds',{y:.16,n:6,dark:1,drift:6,at:2}]],{far:'hills',wx:'storm',wxt:['l2','end'],wind:4})],
 ['Brimming full, the golden goblet swells above its rim;','a thousand sticks clatter, the Jie drums urge it on.','金樽凸 · 羯鼓','Wine heaped above the rim of the cup (Du Mu: “wine bulging in the goblet’s heart”); the lake filling with rain may be meant as well. The Jie drum, beaten with two sticks, was the drum of quick, fierce tunes; Song Jing said a good drummer’s hands should fall “like white raindrops”.',
  S('left','room','day',[['meal',{x:.42,y:.88,s:.22}],['winejar',{x:.6,y:.9,ss:.1}],['fig',{k:'sitter',x:.26,y:.88,h:.36,dir:1,cup:1}],['fig',{k:'drummer',x:.78,y:.88,h:.34,dir:-1,ghost:1,halo:.15,at:2}]],{win:[.62,.12,.24,.3],bed:false,wx:'storm'})],
 ['It wakes the banished immortal, splashing spring water on his face,','and tips over the mermaid’s chamber, pouring out pearls and jade.','謫仙 · 鮫室','The banished immortal: Li Bai. Emperor Xuanzong wanted songs from him while he lay drunk; water was splashed on his face, he came round and wrote at once. A mermaid who had lodged with a family wept pearls for them when she left (Bowu zhi). The rain, it seems, is to wake the poet and pour fine lines out of him.',
  S('right','room','day',[['fig',{k:'sleeper',x:.44,y:.88,h:.22,at:1}],['desk',{x:.5,y:.88,s:.18,vase:false,at:2}],['scrolls',{x:.54,y:.8,s:.08,at:2}],
 ['pearls',{x:.6,y:.8,ss:.011,fall:.28,n:40,w:.07,rate:8,z:'fg',t:['l2+.3','end']}],['fig',{k:'sitter',v:0,x:.34,y:.88,h:.38,dir:1,read:1,at:2}]],{win:[.14,.12,.24,.3],bed:false,wx:'storm'})]
 ]}
);
