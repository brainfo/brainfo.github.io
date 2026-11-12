'use strict';
// Su Shi, Nos. 353–363. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// Winter of 1072, at Yanguan on the coast north-east of Hangzhou: four quatrains on the South and North Temples
{n:353, title:"鹽官絕句四首 南寺千佛閣",
 text:"古邑居民半海濤，師來構築便能高。千金用盡身無事，坐看香煙繞白毫。",
 about:'Four quatrains written at Yanguan, the county on the north shore of the Qiantang estuary north-east of Hangzhou, in the winter of 1072. This first one is on the Thousand-Buddha Pavilion of the South Temple, which a monk had raised high in an old town half lost to the sea.',
 c:[
 ['Of the old town’s homes, half are now under the sea’s waves;','the master came to build, and at once it could rise high.','古邑','The old town: Yanguan (modern Haining), on the north shore of the Qiantang estuary, where the sea ate into the land.',
  S('right','town','day',[['waves',{y:.68,rows:4}],['hut',{x:.16,y:.76,s:.08,sink:.45}],['hut',{x:.3,y:.72,s:.07,sink:.5,seed:3}],['hut',{x:.74,y:.74,s:.075,sink:.4,seed:5}],['hut',{x:.36,y:'r',s:.05,seed:7,noperch:1}],['hut',{x:.7,y:'r',s:.045,seed:9,noperch:1}],
   ['ge',{x:.54,y:'r',s:.12,n:5,zoom:[.25,1],at:2,mv:2}],['fig',{k:'monkstand',x:[-.08,.3],y:'g',h:.17,dir:1,walk:1,at:2,mv:2,noscale:1}]],{tx:.5,bank:1})],
 ['A thousand in gold all spent, he himself has nothing left to do;','he sits and watches the incense smoke wind round the white curls.','白毫','The white curl of hair between a Buddha’s brows, one of the marks of a Buddha, said to give out light; here on the thousand Buddhas of the pavilion.',
  S('left','room','day',[['buddha',{x:.64,y:.88,s:.3}],['fig',{k:'sitter',x:.38,y:.88,h:.32,monk:1,dir:1}],['desk',{x:.64,y:.92,s:.12,vase:false,incense:1,at:2}],['smoke',{x:.61,y:.88,len:.48,at:2}]],{win:false,door:false,bed:false,cols:[.03,.97],cam:[[1,.5,.5],[1.2,.56,.52]]})]
 ]},
{n:354, title:"鹽官絕句四首 北寺悟空禪師塔",
 text:"已將世界等微塵，空裏浮花夢裏身。豈爲龍顏更分別，只應天眼識天人。",
 about:'The second of the Yanguan quatrains, on the stupa of the Chan master Wukong at the North Temple. Wukong is the posthumous title of Qi’an, a disciple of Mazu who taught at Yanguan in the Tang; the future emperor Xuanzong is said to have hidden among his monks and been recognised by him.',
 c:[
 ['He had already made the whole world equal to motes of dust:','flowers floating in the empty air, a body in a dream.','空裏浮花','Flowers in the empty air: the specks a diseased eye sees in a clear sky, a Buddhist figure for the unreality of the world and of the self.',
  S('right','valley','day',[['pine',{x:.22,y:'g',s:.28}],['stupa',{x:.44,y:'g',s:.15}],
   ['mist',{y:.5,mh:.14,al:[0,.7],mv:2}],['leaves',{kind:'petal',n:30,wind:.5,at:2}],['cloudS',{x:.66,y:.34,ss:.26,at:2}],['fig',{k:'sitter',x:.66,y:.31,h:.16,monk:1,dir:-1,ghost:1,halo:.2,noscale:1,z:'sky',at:2}]],
   {fx:.62,far:'range',cam:[[1.3,.44,.72],[1,.5,.5]],cm:['l1','l1e+.5']})],
 ['Would he make any distinction for a dragon face?','It was only that a heavenly eye knew a man of heaven.','龍顏','The dragon face: an emperor’s. The future emperor Xuanzong of the Tang is said to have hidden as a novice among the master’s monks, and the master saw what he was.',
  S('left','valley','day',[['temple',{x:.72,y:'r',s:.14}],['pine',{x:.24,y:'g',s:.28}],['fig',{k:'sitter',x:.34,y:'g',h:.2,monk:1,dir:1}],['fig',{k:'monkstand',x:.52,y:'g',h:.24,dir:-1}],['fig',{k:'monkstand',x:.64,y:'g',h:.24,dir:-1}],
   ['clouds',{y:.2,n:3,at:2}],['dragon',{x:[.98,.5],y:[.1,.2],ss:.2,dir:-1,ghost:1,z:'sky',at:2,mv:2}],['rays',{x:.6,y:.24,al:[0,.16],mv:2}]],{mem:1,fx:.72})]
 ]},
{n:355, title:"鹽官絕句四首 塔前古檜",
 text:"當年雙檜是雙童，相對無言老更恭。庭雪到腰埋不死，如今化作兩蒼龍。",
 about:'The third Yanguan quatrain: the two old junipers in front of Wukong’s stupa at the North Temple, which, the story went, had once been two boy attendants.',
 c:[
 ['In those days the two junipers were two boys;','facing each other without a word, the older, the more respectful.','雙童','The two boys: the trees were said to have been the master’s two boy attendants.',
  S('right','valley','day',[['stupa',{x:.5,y:'g',s:.1}],['fig',{k:'child',x:.34,y:'g',h:.2,dir:1,ghost:1,halo:.15,noscale:1,at:1}],['fig',{k:'child',x:.66,y:'g',h:.2,dir:-1,ghost:1,halo:.15,noscale:1,at:1}],
   ['pine',{x:.32,y:'g',s:.3,lean:.25,seed:3,at:2}],['pine',{x:.68,y:'g',s:.3,lean:-.25,seed:9,at:2}]],{fx:.5})],
 ['Snow in the courtyard came up to their waists but could not bury them dead;','now they have turned into two grey-green dragons.','庭雪到腰','Huike, later the second patriarch of Chan, stood all night in the falling snow outside Bodhidharma’s cave, begging to be taught.',
  S('left','valley','day',[['snowcover',{}],['stupa',{x:.5,y:'g',s:.1}],['pine',{x:.32,y:'g',s:.3,lean:.25,seed:3}],['pine',{x:.68,y:'g',s:.3,lean:-.25,seed:9}],
   ['dragon',{x:[.3,.36],y:[.5,.26],ss:.2,dir:1,ghost:1,z:'sky',at:2,mv:2}],['dragon',{x:[.7,.62],y:[.52,.3],ss:.2,dir:-1,ghost:1,z:'sky',at:2,mv:2}]],{fx:.5,wx:'snow'})]
 ]},
{n:356, title:"鹽官絕句四首 僧爽白雞",
 text:"斷尾雄雞本畏烹，年來聽法伴修行。還須却置蓮花漏，老怯風霜恐不鳴。",
 about:'The last Yanguan quatrain: the white cock kept by the monk Shuang, a bird with a broken tail that, the poem says, had once feared the cooking pot and now lived in the temple.',
 c:[
 ['The cock with the broken tail once feared the cooking pot;','these years it listens to the Dharma and keeps the monk company in his practice.','斷尾','Zuo zhuan: a cock was seen pecking off its own tail; a servant explained that it was afraid of being chosen for a sacrifice.',
  S('right','valley','day',[['temple',{x:.66,y:'r',s:.14}],['ding',{x:.24,y:.97,ss:.16,z:'fg',at:1}],['rooster',{x:.44,y:.97,ss:.18,dir:1,z:'fg',white:1}],
   ['fig',{k:'sitter',x:.6,y:'g',h:.26,monk:1,read:1,dir:-1,at:2}]],{fx:.66})],
 ['Still, you will have to set up a lotus clock after all:','old, and afraid of wind and frost, it may not crow.','蓮花漏','The lotus clock: a water clock with a float shaped like a lotus, for keeping the hours — here the hours of the monks’ worship before dawn.',
  S('left','valley','dawn',[['temple',{x:.72,y:'r',s:.14}],['desk',{x:.44,y:.97,s:.12,vase:false,z:'fg'}],['winejar',{x:.47,y:.875,ss:.2,plain:1,z:'fg'}],['spout',{x:.555,y:.86,len:.1,w:.005,z:'fg'}],['bowl',{x:.585,y:.985,ss:.05,z:'fg'}],
   ['fig',{k:'monkstand',x:[-.05,.28],y:'g',h:.26,dir:1,walk:1,mv:1}],['rooster',{x:.7,y:.97,ss:.18,dir:-1,z:'fg',white:1}],['leaves',{kind:'leaf',n:20,wind:3,at:2}],['snowcover',{at:2}]],{fx:.72})]
 ]},
// Winter of 1072, at Hangzhou
{n:357, title:"送張軒民寺丞赴省試",
 text:"龍飛甲子盡豪英，嘗喜吾猶及老成。人競春蘭笑秋菊，天教明月伴長庚。傳家各自聞詩禮，與子相逢亦弟兄。洗眼上林看躍馬，賀詩先到古宣城。",
 about:'Zhang Xuanmin, who already held the title of court assistant (寺丞), was setting off for the metropolitan examination at the capital, held in the spring of 1073. Su Shi’s uncle had passed the examination in the same year as Zhang’s father.',
 c:[
 ['The dragon flew in the jiazi year, and they were heroes every one;','I was always glad I came in time to know those seasoned men.','龍飛甲子','“The dragon flies”: a new emperor comes to the throne. The examination of 1024, a jiazi year, was the first of Renzong’s reign. Su Shi’s note: “My uncle passed in the same year as Attendant Reader Zhang of Taiping prefecture; this is his son.”',
  S('left','field','day',[['site',{v:'palace',x:.64,y:.62,ss:.28,z:'sky'}],['clouds',{y:.24,n:4}],['dragon',{x:[1.2,.62],y:[.2,.26],ss:.22,dir:-1,mv:1}],
   ['fig',{k:'official',x:.36,y:'g',h:.24,dir:1}],['fig',{k:'official',x:.46,y:'g',h:.24,dir:1}],['fig',{k:'elder',x:.56,y:'g',h:.24,dir:-1}],['fig',{k:'youngsch',x:[1.1,.7],y:'g',h:.23,dir:-1,v:0,walk:1,at:2,mv:2,act:['bow','l2e']}]],{mem:1,flat:1})],
 ['People vie for the spring orchid and laugh at the autumn chrysanthemum,','but Heaven makes the bright moon keep company with the evening star.','長庚','Changgeng: Venus as the evening star.',
  S('right','field','dusk',[['plant',{k:'chrys',x:.66,y:.99,s:.2,z:'fg'}],['flowers',{x:.3,y:'g',dy:-.01,n:6,z:'fg'}],['fig',{k:'youngsch',x:.2,y:'g',h:.22,dir:1,say:['l1','l1e']}],['fig',{k:'schb',x:.4,y:'g',h:.22,dir:1,act:['point','l1+1']}],
   ['moon',{x:.5,y:[.5,.28],r:.035,at:2,mv:2}],['moon',{x:.6,y:.22,r:.008,t:['l2+1','end']}],['dark',{al:[0,.35],mv:2,z:'fg'}]],{flat:1})],
 ['Each of our families handed down the Songs and the Rites;','meeting you, we are brothers too.','詩禮','In the Analects, Confucius stops his son hurrying across the courtyard to ask whether he has studied the Songs and the Rites: a father’s teaching handed down in the family.',
  S('left','room','day',[['desk',{x:.36,y:.88,s:.16,vase:false,at:1}],['fig',{k:'elder',x:.24,y:.9,h:.38,dir:1,at:1,say:['l1+.5','l1e']}],['fig',{k:'child',x:.52,y:.9,h:.26,dir:-1,at:1}],
   ['fig',{k:'scholar',x:.4,y:.9,h:.4,dir:1,v:0,at:2,say:['l2+.5','l2e']}],['fig',{k:'youngsch',x:.62,y:.9,h:.4,dir:-1,v:1,at:2,act:['bow','l2+.8']}]],{win:[.64,.14,.22,.3],bed:false})],
 ['I will wash my eyes to watch you ride a prancing horse in the Shanglin park;','my poem of congratulation will reach old Xuancheng first.','上林 · 古宣城','Shanglin, the Han emperors’ park, stands for the garden at the capital where the emperor feasted the new graduates. Old Xuancheng: Zhang’s home in Taiping prefecture, which had once been part of Xuanzhou, whose seat was Xuancheng.',
  S('right','field','day',[['site',{v:'palace',x:.3,y:.6,ss:.22,z:'sky',at:1}],['tree',{x:.14,y:'g',s:.24,blossom:1,at:1}],['fig',{k:'rider',x:[-.15,.56],y:'g',h:.26,dir:1,walk:1,at:1,mv:1}],
   ['wall',{x:.52,y:.6,s:.12,z:'sky',at:2}],['willow',{x:.76,y:'g',s:.28,at:2}],['fig',{k:'elder',x:.62,y:'g',h:.22,dir:-1,at:2}],['fig',{k:'servant',x:[.1,.46],y:'g',h:.22,dir:1,walk:1,at:2,mv:2}]],{flat:1})]
 ]},
{n:358, title:"六和寺沖師閘山溪爲水軒",
 text:"欲放清溪自在流，忍教冰雪落沙洲。出山定被江潮涴，能爲山僧更少留。",
 about:'Master Chong of the Liuhe Temple, on Yuelun Hill above the Qiantang River south of Hangzhou, had put a sluice across a mountain stream to hold it in a pool, with a pavilion over the water.',
 c:[
 ['I would let the clear stream flow as it pleases —','but how could I bear to let its ice and snow fall on the sandbars?','冰雪','Ice and snow: the stream’s clear, cold water.',
  S('right','town','day',[['pagoda',{x:.34,y:'r',s:.07,noperch:1}],['temple',{x:.54,y:'r',s:.09,noperch:1}],['falls',{x:.45,y:.5,y1:.63,w:.01}],['sandbar',{x:.5,y:.76,s:.2}]],{tx:.44,cam:[[1.25,.44,.42],[1.25,.48,.6]]})],
 ['Once out of the hills it is sure to be fouled by the river’s tide;','so, for the mountain monk, it can stay a little longer.','江潮','The tide of the Qiantang River, which runs past the foot of the Liuhe Temple’s hill.',
  S('right','shore','day',[['pine',{x:.14,y:'g',s:.28}],['waves',{y:[.5,.56],rows:3,mv:1,at:1}],['mist',{y:[.52,.58],mh:.035,al:.9,mv:1,at:1}],['redmist',{y:.56,al:[0,.2],col:'y',mv:1,at:1}],
   ['pav',{x:.44,y:.7,s:.16,sink:.2,at:2}],['fig',{k:'monkstand',x:.66,y:'g',h:.26,dir:-1,at:2}]],{far:'mtn'})]
 ]},
{n:359, title:"和致仕張郎中春晝",
 text:"投紱歸來萬事輕，消磨未盡只風情。舊因蓴菜求長假，新爲楊枝作短行。不禱自安緣壽骨，苦藏難沒是詩名。淺斟杯酒紅生頰，細琢歌詞穩稱聲。蝸殼卜居心自放，蠅頭寫字眼能明。盛衰閱過君應笑，寵辱年來我亦平。跪履數從圯下老，逸書閑問濟南生。東風屈指無多日，只恐先春鶗鴂鳴。",
 about:'Director Zhang is generally taken to be the ci poet Zhang Xian (990–1078), who had retired with the rank of director (langzhong) and, past eighty, was still writing songs for singing girls. Su Shi matches his poem “A Spring Day”.',
 c:[
 ['Your seal-ribbon thrown off, you have come home, and all things weigh light;','what is not yet worn away is only your love of romance.','紱','The silk ribbon on which an official’s seal hung: to throw it off is to leave office.',
  S('left','valley','day',[['hut',{x:.72,y:'r',dy:.03,s:.1}],['willow',{x:.86,y:'g',s:.28}],['fig',{k:'elder',x:[.2,.46],y:'g',h:.22,dir:1,v:2,walk:1,mv:1}],['fig',{k:'pipa',x:.62,y:'g',h:.22,dir:-1,at:2}]],{fx:.72})],
 ['Long ago, for water-shield, you asked for long leave;','now, for Willow Branch, you write short songs.','蓴菜 · 楊枝','Zhang Han of the Jin, seeing the autumn wind rise, longed for the water-shield soup and perch of his home in Wu, and gave up office. “Willow Branch” was the song of Fan Su, the singing girl of the old Bai Juyi; here it stands for a singing girl.',
  S('right','shore','day',[['lotus',{x0:.1,x1:.6,y:.62,n:14}],['willow',{x:.72,y:'g',s:.3}],['fig',{k:'elder',x:.4,y:'g',h:.22,dir:-1,v:2,at:1}],['leaves',{kind:'leaf',n:16,wind:2,at:1}],
   ['fig',{k:'elder',x:.4,y:'g',h:.22,dir:1,v:2,at:2}],['fig',{k:'woman',x:.58,y:'g',h:.22,dir:-1,at:2,act:['sing','l2+.5']}]],{})],
 ['Without prayers you keep well, thanks to bones made for long life;','what you try hard to hide but cannot bury is your fame as a poet.','壽骨','Bones of long life: physiognomists read a man’s span of years in his bones.',
  S('left','valley','day',[['pine',{x:.3,y:'g',s:.32}],['hut',{x:.7,y:'r',dy:.03,s:.1}],['fig',{k:'elder',x:[.34,.48],y:'g',h:.22,dir:1,v:2,walk:1,mv:1,t:[-1,'l2+.4']}],['fig',{k:'elder',x:.48,y:'g',h:.22,dir:-1,v:2,t:['l2','end']}],
   ['fig',{k:'youngsch',x:[1.1,.66],y:'g',h:.22,dir:-1,walk:1,at:2,mv:2,act:['bow','l2e']}],['fig',{k:'schb',x:[1.24,.78],y:'g',h:.22,dir:-1,walk:1,at:2,mv:2}]],{fx:.7})],
 ['Pouring shallow cups of wine, a flush rises in your cheeks;','finely polishing the words of songs, you fit them snugly to the tune.','歌詞','Song words: lyrics written to existing tunes, the ci, of which Zhang Xian was a famous writer.',
  S('right','shore','day',[['plum',{x:.14,y:.99,s:.3,buds:1,z:'fg'}],['winejar',{x:.3,y:.97,ss:.2,plain:1,z:'fg'}],['fig',{k:'elder',x:.4,y:'g',h:.27,dir:1,v:2}],['fig',{k:'maid',x:.54,y:'g',h:.27,dir:-1,act:['tray','l1+.5'],at:1}],
   ['fig',{k:'pipa',x:.58,y:'g',h:.27,dir:-1,at:2}],['fig',{k:'woman',x:.7,y:'g',h:.27,dir:-1,at:2,act:['sing','l2+.6']}]],{})],
 ['Choosing a house like a snail’s shell, your heart is free;','writing characters as small as flies’ heads, your eyes are still clear.','蝸殼 · 蠅頭','A snail’s shell: a tiny house. Fly’s-head characters: writing as small as the head of a fly.',
  S('left','room','dusk',[['bookcase',{x:.72,y:.9,ss:.32}],['scrolls',{x:.6,y:.93,s:.09}],['desk',{x:.4,y:.88,s:.18,vase:false}],['fig',{k:'sitter',x:.26,y:.88,h:.34,dir:1,v:2,at:1}],['fig',{k:'sitter',x:.26,y:.88,h:.34,dir:1,v:2,read:1,at:2}],
   ['lamp2',{x:.55,y:.9,ss:.26,at:2}]],{win:[.44,.22,.16,.22],bed:false,cam:[[1,.5,.5],[1.2,.42,.62]]})],
 ['Having watched rise and fall go by, you must be laughing;','favour and disgrace — these years I too take them evenly.','',' ',
  S('right','shore','dusk',[['willow',{x:.68,y:'g',s:.28}],['waves',{y:.56,rows:4,at:1}],['fig',{k:'elder',x:.42,y:'g',h:.22,dir:-1,v:2,say:['l1','l1e']}],['fig',{k:'scholar',x:[-.1,.28],y:'g',h:.22,dir:1,v:0,walk:1,at:2,mv:2}]],{})],
 ['Kneeling with the shoe, I have often followed the old man under the bridge;','about the lost books, at leisure I ask the scholar of Jinan.','圯下老 · 濟南生','On a bridge at Xiapi an old man dropped his shoe and told the young Zhang Liang to fetch it and put it on him; Zhang Liang knelt and did so, and was given a book of strategy. Master Fu of Jinan saved the Book of Documents from the Qin burning of the books and, past ninety, taught it to the envoy the Han court sent to him.',
  S('left','shore','day',[['bridge',{x:.36,y:.66,s:.4}],['fig',{k:'elder',x:.3,y:'g',h:.22,dir:1}],['fig',{k:'bower',x:.44,y:'g',h:.2,dir:-1}],
   ['cloudS',{x:.7,y:.42,ss:.32,at:2}],['fig',{k:'sage',x:.65,y:.39,h:.18,dir:1,ghost:1,halo:.2,noscale:1,z:'sky',at:2}],['fig',{k:'official',x:.76,y:.39,h:.18,dir:-1,ghost:1,halo:.2,noscale:1,z:'sky',at:2}]],{mem:1})],
 ['Count on your fingers: the east wind is not many days off;','my only fear is that the shrike will cry before the spring.','鶗鴂','Li Sao: “I fear the shrike will cry too soon, and make all the plants lose their fragrance.”',
  S('right','valley','dusk',[['plum',{x:.68,y:.99,s:.34,buds:1,z:'fg'}],['tree',{x:.16,y:'g',s:.24,bare:1}],['fig',{k:'scholar',x:.36,y:'g',h:.24,dir:1,v:0,act:['point','l1+1']}],
   ['songbird',{x:[1.1,.6],y:[.3,.56],ss:.12,dir:-1,z:'fg',near:1,at:2,mv:2,act:['sing','l2e']}]],{fx:.4})]
 ]},
{n:360, title:"冬至日獨遊吉祥寺",
 text:"井底微陽回未回，蕭蕭寒雨濕枯荄。何人更似蘇夫子，不是花時肯獨來。",
 about:'On the day of the winter solstice of 1072 Su Shi went alone to the Jixiang Temple at Hangzhou, famous for the peonies he had gone to see there in the spring (No. 292).',
 c:[
 ['At the bottom of the well, has the faint yang come back yet or not?','Soughing, the cold rain soaks the withered roots.','微陽','The faint yang: at the winter solstice, the shortest day, the yang was held to begin its return, deep under the ground.',
  S('right','valley','dusk',[['temple',{x:.62,y:'r',s:.16}],['well',{x:.32,y:.98,s:.13,brick:1,z:'fg'}],['smoke',{x:.32,y:.9,len:.14}],
   ['tree',{x:.5,y:.99,s:.07,bare:1,seed:4,z:'fg'}],['tree',{x:.6,y:.99,s:.06,bare:1,seed:6,z:'fg'}],['tree',{x:.7,y:.99,s:.07,bare:1,seed:8,z:'fg'}],['leaves',{kind:'leaf',n:14,wind:2,at:2}]],{fx:.62,wx:'rain',wxt:['l2','end'],wind:1.5})],
 ['Who else is there like Master Su,','willing to come alone when it is not flower time?','蘇夫子','Master Su: Su Shi, of himself.',
  S('left','valley','dusk',[['temple',{x:.66,y:'r',s:.16}],['tree',{x:.52,y:.99,s:.07,bare:1,seed:4,z:'fg'}],['tree',{x:.62,y:.99,s:.06,bare:1,seed:6,z:'fg'}],['tree',{x:.72,y:.99,s:.07,bare:1,seed:8,z:'fg'}],
   ['fig',{k:'scholar',x:[.2,.42],y:'g',h:.22,dir:1,v:0,walk:1,mv:1}]],{fx:.66,wx:'rain',cam:[[1.3,.42,.7],[1,.5,.5]],cm:['l2','end-2']})]
 ]},
{n:361, title:"後十餘日復至",
 text:"東君意淺著寒梅，千朵深紅未暇裁。安得道人殷七七，不論時節遣花開。",
 about:'Some ten days after the winter solstice Su Shi went back to the Jixiang Temple. The plum was in flower, but the peonies were still bare.',
 c:[
 ['The Lord of the East, little minded to it, has touched only the cold plum;','the thousand deep-red flowers he has had no time to cut out.','東君','The Lord of the East: the god of spring.',
  S('right','valley','day',[['temple',{x:.64,y:'r',s:.14}],['plum',{x:.26,y:.99,s:.36,z:'fg'}],['tree',{x:.58,y:.99,s:.07,bare:1,seed:4,z:'fg'}],['tree',{x:.66,y:.99,s:.06,bare:1,seed:6,z:'fg'}],['tree',{x:.74,y:.99,s:.07,bare:1,seed:8,z:'fg'}],
   ['fig',{k:'scholar',x:.4,y:'g',h:.22,dir:-1,v:0,at:1}],['fig',{k:'scholar',x:.4,y:'g',h:.22,dir:1,v:0,at:2}]],{fx:.64,cam:[[1.12,.44,.56],[1.12,.56,.56]]})],
 ['Where can I find the Daoist Yin Qiqi,','to make the flowers open, whatever the season?','殷七七','Yin Qiqi, a Tang Daoist said to have made the azaleas of the Helin Temple at Runzhou bloom out of season, in the ninth month.',
  S('left','valley','day',[['temple',{x:.74,y:'r',s:.14}],['tree',{x:.52,y:.99,s:.07,bare:1,seed:4,z:'fg',at:1}],['tree',{x:.62,y:.99,s:.06,bare:1,seed:6,z:'fg',at:1}],['tree',{x:.72,y:.99,s:.07,bare:1,seed:8,z:'fg',at:1}],
   ['fig',{k:'scholar',x:.3,y:'g',h:.22,dir:1,v:0,act:['point','l1+1']}],['cloudS',{x:.44,y:.3,ss:.26,t:['l1+.5','end']}],['fig',{k:'daoist',x:.44,y:.27,h:.16,dir:-1,ghost:1,halo:.2,noscale:1,z:'sky',t:['l1+.5','end']}],
   ['peony',{x:.54,y:.99,s:.2,n:4,z:'fg',at:2}],['peony',{x:.74,y:.99,s:.2,n:4,seed:3,z:'fg',t:['l2+.6','end']}]],{fx:.74})]
 ]},
{n:362, title:"戲贈",
 text:"惆悵沙河十里春，一番花老一番新。小樓依舊斜陽裏，不見樓中垂手人。",
 about:'A teasing poem, for someone unnamed, on the Sand River (Shahe), the lively quarter of Hangzhou (see No. 328): the spring goes on, but the girl of the little upstairs room is gone.',
 c:[
 ['Sad, the ten li of spring along the Sand River:','one round of flowers grows old, another round is new.','沙河','The Sand River (Shahe), a lively quarter of Hangzhou.',
  S('right','shore','day',[['tree',{x:.16,y:'g',s:.26,blossom:1}],['willow',{x:.38,y:'g',s:.28}],['tree',{x:.7,y:'g',s:.22,blossom:1,seed:5}],['hut',{x:.3,y:.5,s:.04,z:'sky'}],['hut',{x:.56,y:.5,s:.04,seed:3,z:'sky'}],['boat',{x:.54,y:.62,s:.1,fig:'rower'}],
   ['leaves',{kind:'petal',n:30,wind:1.5,at:2}],['flowers',{x:.54,y:.995,n:6,z:'fg',at:2}]],{})],
 ['The little upstairs room stands in the slanting sun as before;','I do not see the one in it with the hanging hands.','垂手','Hanging Hands: the name of a dance (the Great and the Little Hanging Hands); the girl who danced it.',
  S('left','shore','dusk',[['sun',{x:.82,y:[.4,.46],r:.04,glint:1}],['tower',{x:.54,y:'g',s:.2}],['willow',{x:.8,y:'g',s:.28}],
   ['fig',{k:'dancer',x:.555,y:.7,h:.085,dir:-1,ghost:1,halo:.3,noscale:1,z:'fg',t:['l2','l2e+1.5']}]],{})]
 ]},
{n:363, title:"和人求筆跡",
 text:"麥光鋪几淨無瑕，入夜青燈照眼花。從此剡藤真可吊，半紆春蚓綰秋蛇。",
 about:'Someone sent Su Shi a poem asking for a sample of his calligraphy; this reply matches it, making fun of his own hand.',
 c:[
 ['Wheat-glow paper spread on the desk, clean, without a flaw;','into the night the blue lamp shines, and my eyes blur.','麥光','Wheat-glow: the name of a fine, glossy paper.',
  S('right','room','dusk',[['desk',{x:.46,y:.88,s:.22,vase:false}],['fig',{k:'sitter',x:.28,y:.88,h:.34,dir:1,v:0,read:1}],['lamp2',{x:.66,y:.9,ss:.3,at:2}],['dark',{al:[0,.4],mv:2,z:'fg'}]],{win:[.16,.14,.2,.3],bed:false})],
 ['From now on the rattan paper of Shan is truly to be mourned:','half of it twisted with spring worms and knotted with autumn snakes.','剡藤 · 春蚓秋蛇','Paper made from the rattan of the Shan stream, in Zhejiang; Shu Yuanyu of the Tang wrote a lament for the old rattans cut down to make it. Tang Taizong said of a weak calligrapher that his lines wound like spring worms and his characters were knotted like autumn snakes.',
  S('left','room','night',[['lamp2',{x:.8,y:.9,ss:.3}],['desk',{x:.46,y:.88,s:.22,vase:false}],['fig',{k:'sitter',x:.62,y:.88,h:.34,dir:-1,v:0,read:1}],['scrolls',{x:.28,y:.9,s:.1,t:['l1+1','end']}],['hscroll',{x:.25,y:.68,s:.2,pic:'char',at:2}]],{win:[.58,.14,.2,.3],bed:false})]
 ]}
);
