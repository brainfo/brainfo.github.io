'use strict';
// Su Shi, Nos. 290–300. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
// Hangzhou, 1072, Su Shi’s first year as vice-prefect
{n:290, title:"姚屯田挽詩",
 text:"京口年來耆舊衰，高人淪喪路人悲。空聞韋叟一經在，不見恬侯萬石時。貧病只知爲善樂，逍遙却恨棄官遲。七年一別真如夢，猶記蕭然瘦鶴姿。",
 about:'An elegy for Yao, one of the old worthies of Jingkou, today’s Zhenjiang, on the Yangtze; “Tuntian” is his official title, from the Bureau of Military Farms. He had given up office, and Su Shi had last seen him seven years before.',
 c:[
 ['At Jingkou these years the old worthies have dwindled;','a lofty man is gone, and passers-by grieve.','京口','Jingkou, today’s Zhenjiang, on the south bank of the Yangtze where the Grand Canal meets it.',
  S('right','town','dusk',[['wall',{x:.6,y:'r',s:.12}],['tree',{x:.18,y:'g',s:.4,bare:1,seed:2901}],['fig',{k:'elder',x:.32,y:'g',h:.26,dir:1}],['hearse',{x:[1.25,.72],y:'g',ss:.22,dir:-1,n:2,at:2,mv:2}],['fig',{k:'mourner',x:.46,y:'g',h:.25,dir:1,at:2}]],{bank:1,tx:.6})],
 ['In vain we hear that old Wei’s single classic lives on;','we do not see the time of Marquis Tian and the ten thousand bushels.','韋叟 · 恬侯萬石','The Han minister Wei Xian taught his sons the classics, and one became chancellor; hence the saying “Better to leave a son one classic than a basket of gold.” Shi Fen and his four sons each drew two thousand bushels, so he was called Lord Ten Thousand Bushels; his son Shi Qing became chancellor, posthumously Marquis Tian.',
  S('left','valley','day',[['hut',{x:.66,y:'r',s:.1}],['pine',{x:.3,y:'g',s:.36}],['fig',{k:'sitter',x:.44,y:'g',h:.3,read:1,dir:1}],['clouds',{y:.3,n:4,at:2}],['chariot',{x:[.5,.66],y:.34,h:.16,ghost:1,halo:.2,z:'sky',rider:'scholar',noscale:1,at:2,mv:2}]],{fx:.6,bank:1})],
 ['Poor and ill, he knew only the joy of doing good;','free and easy, he regretted only that he gave up office so late.','爲善樂','Asked what was the greatest joy at home, Liu Cang, Prince of Dongping, answered, “Doing good.”',
  S('right','shore','day',[['willow',{x:.2,y:'g',s:.32}],['fig',{k:'elder',x:.36,y:'g',h:.26,dir:1,say:['l1+.5','l1e'],at:1}],['fig',{k:'tattered',x:.48,y:'g',h:.25,dir:-1,at:1}],['fig',{k:'elder',x:[.36,.52],y:'g',h:.26,dir:1,walk:1,at:2,mv:2}],['boat',{x:[.86,.74],y:.66,s:.12,fig:'fisher',dir:-1,at:2,mv:2}]],{})],
 ['Seven years since we parted — truly like a dream;','I still remember his bearing, spare as a lean crane.','',' ',
  S('left','shore','dusk',[['mist',{y:.56,mh:.16,al:.7}],['fig',{k:'scholar',x:.36,y:'g',h:.28,dir:1}],['cloudS',{x:.68,y:.44,ss:.2,at:2}],['fig',{k:'elder',x:.64,y:.42,h:.16,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}],['crane',{x:.735,y:.42,ss:.1,dir:-1,oneleg:1,ghost:1,halo:.12,z:'sky',noscale:1,at:2}]],{})]
 ]},
{n:291, title:"送岑著作",
 text:"懶者常似靜，靜豈懶者徒。拙則近於直，而直豈拙歟。夫子靜且直，雍容時卷舒。嗟我復何爲，相得歡有餘。我本不違世，而世與我殊。拙於林間鳩，懶於冰底魚。人皆笑其狂，子獨憐其愚。直者有時信，靜者不終居。而我懶拙病，不受砭藥除。臨行怪酒薄，已與別淚俱。後會豈無時，遂恐出處疏。惟應故山夢，隨子到吾廬。",
 about:'Seeing off Cen, an official with the title of editorial director (著作), in Su Shi’s first year at Hangzhou. The poem plays on four words, laziness and stillness, clumsiness and straightness, setting Cen’s virtues beside Su Shi’s own failings.',
 c:[
 ['The lazy often seem still,','but are the still of the lazy kind?','',' ',
  S('left','shore','day',[['willow',{x:.34,y:'g',s:.32}],['fig',{k:'sleeper',x:.46,y:.92,h:.2}],['pine',{x:.88,y:'g',s:.34}],['fig',{k:'sitter',x:.76,y:'g',h:.26,dir:-1}]],{cam:[[1.25,.44,.62],[1.25,.62,.62]]})],
 ['Clumsiness comes close to straightness,','but is straightness then clumsy?','',' ',
  S('right','field','day',[['hut',{x:.2,y:'r',s:.1}],['bamboo',{x:.62,y:'g',s:.3}],['fig',{k:'farmer',x:.44,y:'g',h:.28,dir:1,work:1,at:1}],['fig',{k:'farmer',x:.44,y:'g',h:.28,dir:1,at:2}]],{})],
 ['You, sir, are still and straight,','at ease, rolling up or unfolding with the times.','卷舒','To roll up and to unroll: to withdraw from office or come forward as the times allow.',
  S('left','shore','day',[['pine',{x:.72,y:'g',s:.36}],['fig',{k:'official',x:.46,y:'g',h:.28,dir:-1}],['clouds',{y:.34,n:5,drift:2,at:2}],['mist',{y:.5,mh:.12,al:[0,.7],mv:2}]],{far:'mtn'})],
 ['Alas, and what am I?','Yet we got on, with joy to spare.','',' ',
  S('right','shore','day',[['willow',{x:.24,y:'g',s:.32}],['fig',{k:'sitter',x:.4,y:'g',h:.26,dir:1,act:['cup','l2e']}],['winejar',{x:.48,y:.97,ss:.18,z:'fg'}],['fig',{k:'official',x:[1.08,.6],y:'g',h:.27,dir:-1,walk:1,at:2,mv:2}]],{})],
 ['I never meant to go against the world;','it is the world that differs from me.','',' ',
  S('left','valley','day',[['fig',{k:'villager',x:[0,1.15],y:'g',dy:.03,h:.24,dir:1,walk:1,load:'basket',m:['l1','l2e+1.5']}],['fig',{k:'official',x:[-.12,1.05],y:'g',dy:.03,h:.25,dir:1,walk:1,m:['l1','l2e+1.5']}],['fig',{k:'scholar',x:[.16,.46],y:'g',h:.25,dir:1,walk:1,at:1,mv:1}],['fig',{k:'scholar',x:.46,y:'g',h:.25,dir:-1,at:2}]],{fx:.6})],
 ['Clumsier than the dove in the woods,','lazier than the fish under the ice.','鳩','The turtledove is proverbially clumsy: it cannot build a nest of its own.',
  S('right','shore','day',[['tree',{x:.36,y:'g',s:.5,bare:1,seed:2916}],['nest',{x:.37,y:.47,ss:.06,z:'fg',noscale:1}],['songbird',{x:.43,y:.425,ss:.2,dir:1,z:'fg',noscale:1}],['fish',{y:.62,y1:.82,n:4,at:2}],['snowcover',{}]],{wx:'snow'})],
 ['Everyone laughs at my wildness;','you alone pity my folly.','',' ',
  S('left','valley','day',[['fig',{k:'schdance',x:.46,y:'g',h:.26,dir:1,at:1}],['fig',{k:'scholar',x:.46,y:'g',h:.26,dir:1,at:2}],['fig',{k:'villager',x:.7,y:'g',h:.25,dir:-1,say:['l1','l1e+1'],at:1}],['fig',{k:'farmer',x:.78,y:'g',h:.25,dir:-1,say:['l1+.5','l1e+1'],at:1}],['fig',{k:'child',x:.62,y:'g',h:.16,dir:-1,at:1}],['fig',{k:'official',x:[1.1,.62],y:'g',h:.26,dir:-1,walk:1,at:2,mv:2}]],{})],
 ['In time the straight will be vindicated;','the still will not stay at home for ever.','',' ',
  S('right','valley','day',[['clouds',{y:.3,n:4}],['sun',{x:.3,y:[.42,.22],r:.04,mv:1}],['pine',{x:.14,y:'g',s:.4}],['hut',{x:.57,y:'g',s:.26}],['fig',{k:'scholar',x:.32,y:'g',h:.26,dir:1}],['fig',{k:'rider',x:[1.12,.8],y:'g',h:.26,dir:-1,walk:1,at:2,mv:2}]],{fx:.6})],
 ['But my laziness and clumsiness are a sickness','that will not yield to needle or medicine.','',' ',
  S('left','room','day',[['fig',{k:'sleeper',x:.4,y:.88,h:.22}],['stove',{x:.8,y:.88,ss:.2,at:2}],['smoke',{x:.8,y:.76,len:.15,at:2}],['fig',{k:'maid',x:[1.08,.64],y:.88,h:.36,dir:-1,walk:1,at:2,mv:2,act:['tray','l2e+.5']}]],{win:[.6,.14,.24,.3]})],
 ['At parting I wondered why the wine was thin —','it was already mixed with tears of farewell.','',' ',
  S('right','shore','dusk',[['junk',{x:.7,y:.7,s:.26,banner:false}],['willow',{x:.18,y:'g',s:.3}],['fig',{k:'drinker',x:.36,y:'g',h:.26,dir:1,at:1}],['fig',{k:'schweep',x:.36,y:'g',h:.26,dir:1,at:2}],['fig',{k:'official',x:.52,y:'g',h:.26,dir:-1}]],{})],
 ['Surely there will be a time to meet again,','but I fear our ways, in office and out, will drift apart.','出處','Going out to serve, or staying at home in retirement.',
  S('left','shore','dusk',[['willow',{x:.2,y:'g',s:.3}],['fig',{k:'scholar',x:.34,y:'g',h:.26,dir:1,say:['l1','l1e'],act:['wave','l2+.3']}],['junk',{x:[.62,1.2],y:.7,s:.26,sail:1,poet:1,m:['l2','l2e+2']}]],{})],
 ['Only my dreams of my old hills','will follow you to my cottage.','',' ',
  S('right','river','night',[['moon',{x:.24,y:.2,r:.035}],['fig',{k:'sitter',x:.3,y:'g',h:.22,dir:1}],['junk',{x:[.5,.62],y:.62,s:.12,sail:1,dir:1,mv:12}],['clouds',{y:.36,n:4,at:2}],['site',{v:'hermit',x:.62,y:.4,ss:.2,ghost:1,halo:.2,z:'sky',at:2}]],{far:'mtn',bank:1})]
 ]},
{n:292, title:"吉祥寺賞牡丹",
 text:"人老簪花不自羞，花應羞上老人頭。醉歸扶路人應笑，十里珠簾半上鉤。",
 about:'The Jixiang Temple at Hangzhou was famous for its peonies. In his Record of the Peonies Su Shi tells how, in the spring of 1072, he went to see them there with the prefect: everyone at the feast, down to the porters, came home with flowers in their hair, and tens of thousands came out to watch.',
 c:[
 ['An old man with a flower in his hair feels no shame;','it is the flower that should be ashamed to sit on an old man’s head.','簪花','Wearing flowers in the hair or cap, a custom at Song feasts, for men as well as women.',
  S('right','valley','day',[['temple',{x:.66,y:'r',s:.18}],['peony',{x:.22,y:.99,s:.3,n:5,z:'fg'}],['peony',{x:.64,y:.99,s:.28,n:4,seed:2921,z:'fg'}],['fig',{k:'scholar',x:.44,y:'g',h:.3,dir:1}],['peony',{x:.448,y:'g',dy:-.268,s:.025,n:1,z:'fg',noscale:1}]],{cam:[[1,.5,.5],[1.3,.44,.62]]})],
 ['Going home drunk, helped along the road — people must be laughing;','for ten li the pearl blinds are half rolled up on their hooks.','十里珠簾','An echo of Du Mu on Yangzhou: “Ten li of spring breeze on the Yangzhou road; roll up every pearl blind, and none can match her.”',
  S('left','field','dusk',[['willow',{x:.88,y:'g',s:.3}],['fig',{k:'drinker',x:[.1,.34],y:'g',h:.26,dir:1,walk:1,mv:1}],['fig',{k:'servant',x:[.17,.41],y:'g',h:.26,dir:1,walk:1,mv:1}],['fig',{k:'villager',x:.52,y:'g',h:.26,dir:-1,say:['l1+1','l1e+1']}],['fig',{k:'lady',x:.7,y:'g',dy:-.05,h:.24,dir:-1,fan:1,at:2}],['fig',{k:'lady',x:.79,y:'g',dy:-.05,h:.24,dir:-1,at:2}],['rail',{x:.76,y:'g',dy:-.03,s:.16}]],{flat:1})]
 ]},
{n:293, title:"吉祥寺僧求閣名",
 text:"過眼榮枯電與風，久長那得似花紅。上人宴坐觀空閣，觀色觀空色即空。",
 about:'The monk of the Jixiang Temple, with its famous peonies, asked Su Shi for a name for his pavilion. The poem gives it: Guankong, “Contemplating Emptiness”.',
 c:[
 ['Flourishing and withering flash past the eye like lightning and wind;','how could the red of the flowers last for long?','電與風','“All conditioned things are like a dream, an illusion, a bubble, a shadow, like dew and like lightning” (the Diamond Sutra).',
  S('left','valley','dusk',[['clouds',{y:.24,n:5,dark:1}],['lightning',{x:.62,y:.2,len:.4,per:1.6,at:1}],['temple',{x:.72,y:'r',s:.16}],['peony',{x:.36,y:.99,s:.34,n:6,z:'fg'}],['peony',{x:.7,y:.99,s:.28,n:4,seed:2931,z:'fg'}],['leaves',{kind:'red',n:24,wind:3,at:2}]],{wind:3})],
 ['The holy man sits at rest in the Pavilion for Contemplating Emptiness:','contemplating form, contemplating emptiness — form is emptiness.','色即空','“Form is emptiness, emptiness is form” (the Heart Sutra). Su Shi names the pavilion Guankong, “Contemplating Emptiness”.',
  S('right','room','day',[['fig',{k:'monk',x:.4,y:.88,h:.36,dir:1}],['peony',{x:.68,y:.99,s:.32,n:5,z:'fg',t:[-1,'l2+1']}],['mist',{y:.5,mh:.3,al:[0,.8],mv:2}]],{win:[.5,.12,.36,.46],cols:[.03,.97],floor:1})]
 ]},
// Three poems matching Liu Shu (Daoyuan)
{n:294, title:"和劉道原見寄",
 text:"敢向清時怨不容，直嗟吾道與君東。坐談足使淮南懼，歸去方知冀北空。獨鶴不須驚夜旦，群烏未可辨雌雄。廬山自古不到處，得與幽人子細窮。",
 about:'Liu Shu (style Daoyuan), the historian who worked with Sima Guang on his great chronicle, fell out with Wang Anshi and left the capital to be near his parents at Lushan. He sent Su Shi a poem, and Su Shi matched it.',
 c:[
 ['How would I dare, in these clear times, complain that I am not tolerated?','I only sigh that our Way goes east with you.','吾道東','When his disciple Zheng Xuan went home to the east, the Han scholar Ma Rong sighed, “My Way has gone east.”',
  S('left','town','day',[['wall',{x:.34,y:'r',s:.09,noscale:1}],['fig',{k:'scholar',v:0,x:.34,y:'g',h:.24,dir:1,act:['wave','l2+.4']}],['fig',{k:'schb',x:.48,y:'g',h:.24,dir:-1,at:1}],['boat',{x:[.56,.78],y:.84,s:.22,fig:'scholar',canopy:1,at:2,mv:2}]],{bank:1,tx:.34})],
 ['Your talk, sitting there, was enough to make Huainan afraid;','only when you went home did we know the north of Ji was empty.','淮南 · 冀北','The Prince of Huainan, plotting rebellion, feared only the upright Ji An. When Bole, the judge of horses, passed through the north of Ji, said Han Yu, its herds were left empty of good horses.',
  S('right','field','day',[['willow',{x:.18,y:'g',s:.3}],['fig',{k:'sitter',x:.36,y:'g',h:.24,dir:1,say:['l1','l1e'],at:1}],['fig',{k:'official',x:.5,y:'g',h:.26,dir:-1}],['fig',{k:'rider',x:[.38,1.2],y:'g',dy:.03,h:.26,dir:1,walk:1,at:2,mv:2}]],{flat:1,cam:[[1.2,.42,.6],[1,.5,.5]],cm:['l2','end-2']})],
 ['The lone crane need not be startled by night or dawn;','in the flock of crows, who can yet tell the male from the female?','烏之雌雄','From the Book of Songs: “All say, ‘We are wise’ — but who can tell the male crow from the female?”',
  S('left','shore','dawn',[['moon',{x:.6,y:.2,r:.03,k:.6}],['crane',{x:.4,y:'g',ss:.24,dir:1,oneleg:1}],['tree',{x:.72,y:'g',s:.4,bare:1,seed:2943}],['crows',{x:.7,y:.4,n:10,at:2}]],{})],
 ['On Lushan, the places no one has reached since ancient times','may be searched out in detail with the hermit.','幽人','The hermit: Liu Shu himself, now living near Lushan, or his father Liu Huan, who had long lived in retirement there.',
  S('right','valley','day',[['falls',{x:.5,y:.4,y1:.8,w:.016}],['mist',{y:.5,mh:.16,al:[.9,.4],mv:1}],['pine',{x:.2,y:'g',s:.3}],['fig',{k:'scholar',x:[-.1,.38],y:'g',h:.24,dir:1,walk:1,at:2,mv:2}],['fig',{k:'elder',x:[-.2,.28],y:'g',h:.24,dir:1,walk:1,at:2,mv:2}]],{fx:.5,far:'peaks'})]
 ]},
{n:295, title:"和劉道原詠史",
 text:"仲尼憂世接輿狂，臧穀雖殊竟兩亡。吳客漫陳豪士賦，桓侯初笑越人方。名高不朽終安用，日飲無何計亦良。獨掩陳編吊興廢，窗前山雨夜浪浪。",
 about:'Matching Liu Shu’s poem on history. Liu, a historian, had quarrelled with Wang Anshi and left the capital to be near his parents at Lushan.',
 c:[
 ['Confucius grieved for the world, Jieyu played the madman;','Zang and Gu were different, yet in the end both lost their sheep.','接輿 · 臧穀','Jieyu, the madman of Chu, sang past Confucius’ carriage, mocking him. In Zhuangzi the servants Zang and Gu both lost their sheep, one while reading a book, the other while gambling.',
  S('right','field','day',[['chariot',{x:.32,y:'g',h:.5,rider:'scholar',dir:1,noscale:1,at:1}],['fig',{k:'tattered',x:.6,y:'g',h:.3,dir:-1,say:['l1','l1e'],at:1}],['fig',{k:'sitter',x:.3,y:'g',h:.3,read:1,dir:1,at:2}],['fig',{k:'herdboy',x:.44,y:'g',h:.26,dir:-1,at:2}],['sheep',{x:.62,y:.97,ss:.4,dir:1,z:'fg',t:['l2-.4','l2e']}],['sheep',{x:.74,y:.98,ss:.36,dir:-1,z:'fg',t:['l2-.2','l2e+.3']}]],{mem:1})],
 ['The man of Wu set out his Rhapsody on Heroic Men in vain;','Marquis Huan at first laughed at the man of Yue’s prescription.','豪士賦 · 越人','Lu Ji, from Wu, wrote his Rhapsody on Heroic Men to warn the overbearing Prince of Qi, who ignored it and was killed. The physician Bian Que, Qin Yueren, warned Marquis Huan that he was ill; the marquis laughed, and died.',
  S('left','room','day',[['dais',{x:.66,y:.92,s:.2}],['fig',{k:'king',x:.66,y:.86,h:.36,dir:-1,say:['l2+.5','l2e+1']}],['fig',{k:'bower',x:.4,y:.88,h:.36,dir:1,at:1}],['fig',{k:'elder',x:.4,y:.88,h:.36,dir:1,at:2}]],{win:false,cols:[.03,.97]})],
 ['A great name that never decays — what use is it in the end?','To drink every day and mind nothing is also a good plan.','日飲無何','When the Han minister Yuan Ang was sent to the restive king of Wu, his nephew advised him: drink every day, and meddle in nothing.',
  S('right','field','day',[['stele',{x:.3,y:'g',s:.16}],['grass',{x0:.1,x1:.5,y:.97,n:40,hh:.12,autumn:1,z:'fg'}],['tree',{x:.66,y:'g',s:.38,seed:2953}],['fig',{k:'sitter',x:.6,y:'g',h:.22,dir:-1,cup:1,at:2}],['winejar',{x:.66,y:.97,ss:.2,z:'fg',at:2}]],{})],
 ['Alone I close the old volumes and mourn the rise and fall;','before the window the mountain rain pours all night.','',' ',
  S('left','room','night',[['desk',{x:.5,y:.88,s:.2,vase:false}],['fig',{k:'sitter',x:.4,y:.88,h:.34,read:1,dir:1,act:['lap','l1e-.6']}],['lamp2',{x:.62,y:.9,ss:.3}]],{win:[.52,.1,.36,.5],wx:'rain',wxt:['l2','end'],wind:1})]
 ]},
{n:296, title:"和劉道原寄張師民",
 text:"仁義大捷徑，詩書一旅亭。相誇綬若若，猶誦麥青青。腐鼠何勞嚇，高鴻本自冥。顛狂不用喚，酒盡漸須醒。",
 about:'Liu Shu had sent a poem to Zhang Shimin, and Su Shi matched it: a mocking poem on men who climb to office by way of the classics.',
 c:[
 ['Humanity and righteousness: the great shortcut;','the Songs and the Documents: a wayside lodge.','捷徑 · 旅亭','Lu Cangyong of the Tang lived as a hermit on Mount Zhongnan until he was summoned to office, and Sima Chengzhen called the mountain “a shortcut to office”. Zhuangzi calls humanity and righteousness the inns of the former kings, good for one night’s stay.',
  S('left','valley','day',[['wall',{x:.44,y:'r',s:.1}],['path',{x:.26,y:.9,x1:.395,y1:.6,turns:5,sw:.05,fh:.06,walkU:1,m:['l1','l2e']}],['pav',{x:.76,y:'g',s:.22,at:2}],['fig',{k:'horse',x:.52,y:'g',h:.2,dir:1,at:2}]],{fx:.44})],
 ['They boast to each other of their trailing seal-ribbons,','and still chant “Green, green the wheat.”','麥青青','In Zhuangzi two Confucians rob a grave by the Songs and Rites, chanting “Green, green the wheat on the slopes of the mound …” as they pry the pearl from the dead man’s mouth.',
  S('right','field','day',[['mounds',{x:.64,y:.92,s:.3}],['fig',{k:'official',x:.26,y:'g',h:.26,dir:1,say:['l1','l2e']}],['fig',{k:'official',x:.4,y:'g',h:.26,dir:-1,say:['l1+1','l1e+.5'],at:1}],['fig',{k:'spademan',x:.52,y:'g',h:.26,dir:1,at:2}],['grass',{x0:.56,x1:.8,y:.9,n:30,hh:.08,at:2}]],{})],
 ['Why trouble to screech over a rotten rat?','The high goose is by nature lost in the far sky.','腐鼠','In Zhuangzi an owl with a rotten rat screeches at a passing phoenix, afraid it wants the rat: so Huizi feared Zhuangzi wanted his post as minister.',
  S('left','valley','dusk',[['tree',{x:.42,y:'g',s:.46,bare:1,seed:2963}],['mouse',{x:.52,y:.925,ss:.07,still:1,z:'fg'}],['owl',{x:.475,y:'g',ss:.09,dir:1,hoot:1,z:'fg'}],['geese',{x:[.6,.86],y:[.36,.14],n:1,ss:.14,at:2,mv:2}]],{})],
 ['No need to shout at the wild and mad;','when the wine runs out, they will slowly sober up.','',' ',
  S('right','shore','dawn',[['fig',{k:'schdance',x:.42,y:'g',h:.26,dir:1,at:1}],['fig',{k:'sitter',x:.42,y:'g',h:.22,dir:1,at:2}],['winejar',{x:.54,y:.98,ss:.22,z:'fg'}],['moon',{x:.7,y:[.2,.4],r:.035,mv:2}],['dark',{al:[.45,0],mv:2,z:'fg'}]],{})]
 ]},
{n:297, title:"送張職方吉甫赴閩漕六和寺中作",
 text:"羨君超然鸞鶴姿，江湖欲下還飛去。空使吳兒怨不留，青山漫漫七閩路。門前江水去掀天，寺後清池碧玉環。君如大江日千里，我如此水千山底。",
 about:'Zhang Jifu of the Bureau of Operations (職方) was going to Fujian as fiscal commissioner. Su Shi saw him off at the Liuhe Temple, above the Qiantang River at Hangzhou, and wrote this there.',
 c:[
 ['I envy you your lofty bearing, like a luan bird or a crane;','about to come down to the rivers and lakes, you fly away again.','鸞鶴','The luan, a bird of the phoenix kind, and the crane: the mounts of immortals.',
  S('right','town','day',[['pagoda',{x:.22,y:'r',s:.12}],['phoenix',{x:[.36,.52],y:[.2,.54],ss:.2,dir:1,at:1,mv:1}],['phoenix',{x:[.52,.76],y:[.54,.26],ss:.2,dir:1,at:2,mv:2}]],{tx:.22})],
 ['Leaving the men of Wu to complain in vain that you would not stay;','the green hills stretch on and on along the road to the Seven Min.','七閩','Fujian, anciently the land of the seven Min peoples.',
  S('left','shore','day',[['fig',{k:'oldfarmer',x:.22,y:'g',h:.24,dir:1}],['fig',{k:'villager',x:.3,y:'g',h:.24,dir:1,say:['l1','l1e+.5']}],['fig',{k:'farmwife',x:.4,y:'g',h:.24,dir:1,say:['l1+1','l1e+1']}],['junk',{x:[.6,.8],y:.62,s:.14,sail:1,mv:12}]],{far:'range',cam:[[1.25,.5,.64],[1,.5,.5]],cm:['l2','end-2']})],
 ['Before the gate the river rolls away, heaving up the sky;','behind the temple a clear pool, a ring of green jade.','江水','The Qiantang River below the Liuhe Temple, where the tidal bore runs in from the sea.',
  S('right','shore','day',[['gatehouse',{x:.3,y:'g',s:.14,open:1}],['pagoda',{x:.62,y:.5,s:.06}],['waves',{y:.56,rows:5,at:1}],['sun',{x:.46,y:.26,r:.035,glint:1}],['eddy',{x:.62,y:.76,r:.08,n:4,at:2}]],{wind:2})],
 ['You are like the great river, a thousand li a day;','I am like this water at the bottom of a thousand hills.','',' ',
  S('left','river','day',[['junk',{x:[.3,1.2],y:.76,s:.24,sail:1,wind:2,mv:1}],['fig',{k:'sitter',x:.6,y:'g',h:.22,dir:-1,at:2}],['mist',{y:.56,mh:.14,al:[0,.7],mv:2}]],{far:'layers',bank:1})]
 ]},
{n:298, title:"雨中遊天竺靈感觀音院",
 text:"蠶欲老　麥半黄，前山後山雨浪浪。農夫輟耒女廢筐，白衣仙人在高堂。",
 about:'The Tianzhu temples lie in the hills west of the West Lake at Hangzhou; the Lingan (“Responsive”) Guanyin Hall held a famous image of the bodhisattva. Su Shi went there in the rain.',
 c:[
 ['The silkworms nearly grown, the wheat half yellow;','on the hills in front and the hills behind, the rain pours down.','蠶欲老 · 麥半黄','Late spring, when the silkworms are about to spin and the wheat is ripening, and the farmers need dry weather.',
  S('right','field','day',[['hut',{x:.22,y:'g',s:.2}],['silkrack',{x:.46,y:.97,s:.13,z:'fg',leaves:1}],['millet',{x0:.56,x1:.88,y:.96,n:40,hh:.12,z:'fg'}]],{far:'layers',wx:'rain',wxt:['l2','end']})],
 ['The farmer has put down his plough, the women have left their baskets;','the White-robed Immortal sits in her high hall.','白衣仙人','The White-robed Guanyin, the bodhisattva of mercy, whose image at Tianzhu was famed for answering prayers.',
  S('left','valley','day',[['temple',{x:.66,y:'r',s:.16}],['ox',{x:.36,y:'g',h:.16,plough:1}],['fig',{k:'farmer',x:.24,y:'g',h:.26,dir:1}],['fig',{k:'farmwife',x:.5,y:'g',h:.25,dir:-1}],['cloudS',{x:.4,y:.3,ss:.2,at:2}],['fig',{k:'goddess',x:.4,y:.28,h:.2,dir:1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}]],{wx:'rain',fx:.66})]
 ]},
// Two poems matching Ziyou at Chenzhou
{n:299, title:"和子由柳湖久涸忽有水開元寺山茶舊無花今歲盛開二首  其一",
 text:"太昊祠東鐵墓西，一樽曾與子同攜。回瞻郡閣遙飛檻，北望檣竿半隱堤。飯豆羹藜思兩鵠，飲河噀水賴長霓。如今勝事無人共，花下壺盧鳥勸提。",
 about:'Ziyou (Su Zhe) was an instructor in the prefectural school at Chenzhou, where Su Shi had stayed with him in 1071 on his way south. Ziyou wrote of the Willow Lake there, long dry and suddenly full of water again, and of the camellia at the Kaiyuan Temple, which had never flowered and this year bloomed in full; Su Shi matched both poems. This is the first.',
 c:[
 ['East of the shrine of Taihao, west of the Iron Tomb,','we once went together carrying a jar of wine.','太昊祠','The shrine of Taihao, or Fu Xi, the first of the legendary sovereigns, whose tomb is at Chenzhou.',
  S('right','field','day',[['temple',{x:.2,y:.76,s:.15,noscale:1}],['tomb',{x:.7,y:.76,s:.17,noscale:1}],['fig',{k:'scholar',x:[-.05,.52],y:'g',h:.2,dir:1,walk:1,at:2,mv:2}],['fig',{k:'drinker',x:[-.15,.43],y:'g',h:.2,dir:1,walk:1,at:2,mv:2}]],{mem:1,flat:1})],
 ['Turning back, we saw the flying rails of the prefecture’s pavilions far off;','looking north, the masts half hidden behind the dyke.','',' ',
  S('left','shore','day',[['tower',{x:.3,y:.5,s:.045,noscale:1}],['willow',{x:.86,y:'g',s:.3}],['fig',{k:'scholar',v:0,x:.46,y:'g',h:.26,dir:-1,at:1}],['fig',{k:'scholar',v:0,x:.46,y:'g',h:.26,dir:1,at:2}],['junk',{x:.68,y:.557,s:.1,sail:1,z:'sky',at:2}],['junk',{x:.6,y:.556,s:.08,sail:1,z:'sky',at:2}],['sandbar',{x:.645,y:.558,s:.24,bare:1}]],{far:'flat'})],
 ['Eating beans and goosefoot broth, they thought of the two swans;','drinking the river, spitting water — we owe it to the long rainbow.','兩鵠','When a Han minister drained the Hongxi reservoir, the people sang that they were left to eat beans and taro, and that two yellow swans said the reservoir would come back.',
  S('right','shore','day',[['stonegrid',{y:.56,y1:.86,rows:5,cols:8,at:1}],['fig',{k:'oldfarmer',x:.3,y:'g',h:.26,dir:1}],['bowl',{x:.36,y:.92,ss:.025,z:'fg'}],['clouds',{y:.24,n:3}],['swan',{x:[.36,.56],y:.24,ss:.12,fly:1,ghost:1,noscale:1,mv:1}],
 ['swan',{x:[.44,.66],y:.3,ss:.11,fly:1,ghost:1,noscale:1,mv:1}],
 ['rainbow',{x:.58,y:.5,r:.34,al:.6,z:'sky',at:2}],['waves',{y:.6,rows:3,at:2}]],{wx:'rain',wxt:['l2','end']})],
 ['Now there is no one to share these fine things with;','under the flowers the gourd-bird calls on me to take up the wine.','壺盧鳥','A bird whose call sounds like tí húlu, “carry the gourd” of wine.',
  S('left','shore','day',[['fruit',{x:.6,y:'g',s:.36,flower:1,col:[236,150,160],n:90}],['fig',{k:'scholar',x:.44,y:'g',h:.26,dir:1}],['songbird',{x:.54,y:'g',ss:.14,sing:1,dir:-1,at:2}],['willow',{x:.86,y:'g',s:.3}]],{})]
 ]},
{n:300, title:"和子由柳湖久涸忽有水開元寺山茶舊無花今歲盛開二首  其二",
 text:"長明燈下石欄干，長共杉松鬥歲寒。葉厚有棱犀甲健，花深少態鶴頭丹。久陪方丈曼陀雨，羞對先生苜蓿盤。雪裏盛開知有意，明年開後更誰看。",
 about:'The second of the pair matching Ziyou: the camellia at the Kaiyuan Temple in Chenzhou, which had never flowered and this year bloomed in full, in the snow.',
 c:[
 ['Below the ever-burning lamp, by the stone balustrade,','it has long stood with the firs and pines against the year’s cold.','長明燈','A lamp kept burning day and night before the Buddha.',
  S('right','field','day',[['temple',{x:.26,y:'g',s:.22}],['lamp2',{x:.42,y:.92,ss:.3}],['fruit',{x:.56,y:'g',s:.3,flower:1,col:[200,40,40],n:50}],['pine',{x:.74,y:'g',s:.36}],['rail',{x:.58,y:1.01,s:.18,z:'fg'}]],{wx:'snow',wxt:['l2','end']})],
 ['Its leaves are thick and ridged, tough as rhinoceros armour;','its flowers deep red, with few airs, like a crane’s crown.','',' ',
  S('left','field','day',[['fruit',{x:.5,y:.99,s:.5,n:1,size:.001,seed:3002,z:'fg',at:1}],['fruit',{x:.5,y:.99,s:.5,flower:1,col:[200,40,40],n:90,seed:3002,z:'fg',at:2}]],{})],
 ['Long it has kept the abbot company in the rain of mandarava flowers;','it is ashamed to face the teacher’s plate of alfalfa.','曼陀雨 · 苜蓿盤','Mandarava flowers rain from heaven when the Buddha preaches. Xue Lingzhi, a poor tutor at the Tang court, complained that his plate held nothing but alfalfa; Ziyou was a teacher at Chenzhou.',
  S('right','field','day',[['temple',{x:.2,y:'r',s:.12}],['fig',{k:'monk',x:.32,y:'g',h:.26,dir:1}],['leaves',{kind:'white',n:20,wind:.5}],['fruit',{x:.5,y:'g',s:.32,flower:1,col:[200,40,40],n:50}],['fig',{k:'sitter',x:.66,y:'g',h:.26,dir:-1,at:2}],['bowl',{x:.6,y:.95,ss:.025,z:'fg',at:2}]],{})],
 ['In full bloom in the snow, it surely means something;','next year, when it blooms again, who will be there to see it?','',' ',
  S('left','field','day',[['fruit',{x:.5,y:'g',s:.36,flower:1,col:[200,40,40],n:70}],['fig',{k:'scholar',x:.64,y:'g',h:.24,dir:-1,at:1}],['fig',{k:'scholar',x:[.64,1.15],y:'g',h:.24,dir:1,walk:1,at:2,mv:2}],['snowcover',{}]],{wx:'snow'})]
 ]}
);
