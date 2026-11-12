'use strict';
// Su Shi, Nos. 247–259. Each poem: n, title, text, about, and c = one entry per couplet:
// [English line 1, English line 2, key term, note on it, S(...) painting directions]  (see data/helpers.js for S)
DIRP.push(
{n:247, title:"出都來陳所乘船上有題小詩八首不知何人有感於余心者聊爲和之  其八",
 text:"我詩雖云拙，心平聲韵和。年來煩惱盡，古井無由波。",
 about:BOAT8('the last.'),
 c:[
 ['Though my poems are clumsy,','the heart is even, and the sounds in tune.','',' ',
  S('right','river','day',[['boat',{x:.4,y:.84,s:.36,fig:'scholar'}],['say',{x:.515,y:.665,t:['l1','l1e+.6']}],['geese',{x:[.92,.3],y:[.28,.2],n:6,ss:.035,dir:-1,at:2,mv:2}]],{far:'mtn'})],
 ['This year my worries are all gone:','an old well has no way to make a wave.','',' ',
  S('left','field','day',[['well',{x:.44,y:.99,s:.22,z:'fg',brick:1,windlass:1}],['fig',{k:'scholar',x:[1.06,.62],y:'g',h:.36,dir:-1,walk:1,mv:1,act:['point','l2+.4']}],['tree',{x:.82,y:'g',s:.26,seed:2472}],['leaves',{kind:'leaf',n:14,wind:2.5,at:1}]],{bank:1,cam:[[1,.5,.5],[1.22,.5,.72]]})]
 ]},
{n:248, title:"次韵子由柳湖感物",
 text:"憶昔子美在東屯，數間茅屋蒼山根。嘲吟草木調蠻獠，欲與猿鳥爭啾喧。子今憔悴衆所棄，驅馬獨出無往還。惟有柳湖萬株柳，清陰與子供朝昏。胡爲譏評不少借，生意凌挫難爲繁。柳雖無言不解慍，世俗乍見應憮然。嬌姿共愛春濯濯，豈問空腹修蛇蟠。朝看濃翠傲炎赫，夜愛疏影摇清圓。風翻雪陣春絮亂，蠹響啄木秋聲堅。四時盛衰各有態，摇落悽愴驚寒溫。南山孤松積雪底，抱凍不死誰復賢。",
 about:'Answering Ziyou’s poem on the Willow Lake at Chenzhou.',
 c:[
 ['I remember Zimei at Dongtun,','a few thatched rooms at the root of the grey hills.','子美','Du Fu, who lived at Dongtun in Kuizhou.',
  S('right','valley','dusk',[['hut',{x:.5,y:'g',s:.22,at:2}],['hut',{x:.68,y:'g',s:.17,at:2}],['pine',{x:.82,y:'g',s:.24}],['fig',{k:'elder',x:[.1,.3],y:.97,h:.3,dir:1,walk:1,z:'fg',mv:1}]],{fx:.5,mem:1,bank:1,far:'mtn'})],
 ['Teasing the plants, joking with the tribesmen,','he would compete with gibbons and birds in chatter.','',' ',
  S('left','valley','day',[['tree',{x:.8,y:'g',s:.36,seed:2482}],['monkey',{x:.62,y:.5,h:.1,howl:1,dir:-1,at:2}],['songbird',{x:.86,y:.42,ss:.12,sing:1,dir:-1,at:2}],['fig',{k:'elder',x:.28,y:'g',h:.36,dir:1,say:['l1','end-2']}],['fig',{k:'villager',x:.42,y:'g',h:.34,dir:-1,say:['l1+.8','l2e']}]],{fx:.5,bank:1})],
 ['You now, worn out, cast off by all,','ride out alone with no one to call on.','',' ',
  S('right','field','dusk',[['tree',{x:.14,y:'g',s:.3,bare:1,seed:2483}],['fig',{k:'rider',x:[.28,.66],y:'g',h:.36,walk:1,dir:1,mv:2}]],{bank:1})],
 ['Only the ten thousand willows of the Willow Lake','give you clear shade morning and evening.','',' ',
  S('left','shore','day',[['willow',{x:.38,y:'g',s:.34}],['willow',{x:.64,y:'g',s:.3}],['willow',{x:.86,y:'g',s:.32}],['tree',{x:.26,y:.502,s:.055,seed:2481}],['tree',{x:.4,y:.502,s:.055,seed:2482}],['tree',{x:.54,y:.502,s:.055,seed:2483}],['tree',{x:.7,y:.502,s:.055,seed:2484}],['tree',{x:.84,y:.502,s:.055,seed:2485}],['fig',{k:'schb',x:.52,y:'g',h:.3,dir:-1}],['sun',{x:.56,y:[.16,.42],r:.04,mv:2}],['dark',{al:[0,.22],mv:2,z:'fg'}]],{far:'hills'})],
 ['Why then do you criticise, not sparing them,','till their life is broken and can’t flourish?','',' ',
  S('right','shore','dusk',[['willow',{x:.5,y:'g',s:.36}],['fig',{k:'schb',x:.24,y:'g',h:.42,dir:1,say:['l1','l1e+.5'],act:['point','l1+.3','l2']}],['leaves',{kind:'leaf',n:16,wind:1.5,at:2}],['dark',{al:[0,.3],mv:2,z:'fg'}]],{far:'mtn'})],
 ['The willow can’t speak, but doesn’t resent it;','common people seeing it at first would be at a loss.','',' ',
  S('left','shore','day',[['willow',{x:.6,y:'g',s:.38}],['fig',{k:'villager',x:[-.08,.32],y:'g',h:.38,dir:1,walk:1,at:2,mv:2}]],{far:'mtn'})],
 ['Everyone loves its tender form fresh in spring;','who asks about the long snake coiled in its hollow belly?','',' ',
  S('right','shore','day',[['willow',{x:.42,y:'g',s:.4}],['fig',{k:'farmwife',x:.62,y:'g',h:.4,dir:-1,at:1}],['fig',{k:'girl',x:.74,y:'g',h:.236,dir:-1,act:['wave','l1+.5'],at:1}],['fig',{k:'farmwife',x:[.62,1.14],y:'g',h:.4,dir:1,walk:1,at:2,mv:2}],['fig',{k:'girl',x:[.74,1.2],y:'g',h:.236,dir:1,walk:1,at:2,mv:2}],['dark',{al:[0,.28],mv:2,z:'fg'}]],{far:'mtn'})],
 ['Mornings I watch its dense green defy the heat;','nights I love its sparse shadow swaying in the clear round moon.','',' ',
  S('left','shore','day',[['sun',{x:.7,y:.22,r:.045,at:1}],['willow',{x:.4,y:'g',s:.4}],['dark',{al:[0,.5],mv:2,z:'fg'}],['moon',{x:.7,y:[.3,.2],r:.05,at:2,mv:2}]],{far:'mtn',wind:1})],
 ['Wind flips the floss into snowy ranks in spring;','in autumn the woodpecker taps hard at the borers.','',' ',
  S('right','shore','day',[['willow',{x:.4,y:'g',s:.4}],['leaves',{kind:'floss',n:70,wind:2,at:1}],['leaves',{kind:'leaf',n:14,wind:1.5,at:2}],['songbird',{x:.425,y:.62,ss:.18,dir:-1,at:2}]],{far:'mtn',wind:2})],
 ['Four seasons, rise and fall, each its own look;','shedding and withering, it startles at cold and warmth.','',' ',
  S('left','shore','dusk',[['willow',{x:.5,y:'g',s:.4}],['leaves',{kind:'leaf',n:20,wind:2,at:2}]],{far:'mtn',wind:2,wx:'snow',wxt:['l2+.5','end']})],
 ['The lone pine on the South Mountains, under the drifts,','hugging the frost and not dying — who calls that worth?','',' ',
  S('right','valley','day',[['snowcover',{}],['pine',{x:.4,y:'r',s:.16,lean:.2}]],{fx:.4,wx:'snow',far:'mtn',cam:[[1,.5,.5],[1.3,.4,.4]]})]
 ]},
{n:249, title:"次韵張安道讀杜詩",
 text:"大雅初微缺，流風困暴豪。張爲詞客賦，變作楚臣騷。展轉更崩壞，紛綸閱俊髦。地偏蕃怪産，源失亂狂濤。粉黛迷真色，魚蝦易豢牢。誰知杜陵傑，名與謫仙高。掃地收千軌，爭標看兩艘。詩人例窮苦，天意遣奔逃。塵暗人亡鹿，溟翻帝斬鰲。艱危思李牧，述作謝王褒。失意各千里，哀鳴聞九皋。騎鯨遁滄海，捋虎得綈袍。巨筆屠龍手，微官似馬曹。迂疏無事業，醉飽死遊遨。簡牘儀型在，兒童篆刻勞。今誰主文字，公合抱旌旄。開卷遥相憶，知音兩不遭。般斤思郢質，鯤化陋鯈濠。恨我無佳句，時蒙致白醪。殷勤理黄菊，未遣沒蓬蒿。",
 about:'Matching Zhang Fangping (Andao) on reading Du Fu: a short history of poetry and Du Fu’s place in it.',
 c:[
 ['The Great Odes first fell into decline;','their flowing style was pinched by violence.','大雅','The “Major Odes” of the Book of Songs.',
  S('right','room','day',[['scrolls',{x:.32,y:.92,s:.2}],['fig',{k:'elder',x:.5,y:.88,h:.44,dir:-1}],['fig',{k:'warrior',x:.74,y:.88,h:.46,dir:-1,at:2}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['Zhang made it a rhapsodist’s fu;','it changed into the Chu minister’s Li Sao.','',' ',
  S('left','river','dusk',[['fig',{k:'scholar',x:.46,y:'g',h:.42,dir:1,say:['l1','l1e'],at:1}],['fig',{k:'quyuan',x:.46,y:'g',h:.42,dir:1,say:['l2+.4','end-2'],at:2}],['plant',{k:'reed',x:.74,y:'g',s:.16}],['waves',{y:.74,rows:3}]],{far:'mtn',bank:1})],
 ['Turning about, it broke down further,','through a crowd of brilliant men.','',' ',
  S('right','room','day',[['scrolls',{x:.5,y:.93,s:.16,at:1}],['fig',{k:'scholar',x:.26,y:.88,h:.42,dir:1,ghost:1,t:['l2-.3','end+2']}],['fig',{k:'scholar',x:.42,y:.88,h:.42,dir:1,ghost:1,t:['l2+.3','end+2']}],['fig',{k:'scholar',x:.58,y:.88,h:.42,dir:1,ghost:1,t:['l2+.9','end+2']}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['Remote places breed strange things;','lost at the source, wild waves run riot.','',' ',
  S('left','river','day',[['mist',{y:.6,mh:.14,al:.6}],['gator',{x:.5,y:.8,ss:.3,dir:1,at:1}],['waves',{y:.64,rows:4,at:2}],['rapids',{y:.8,n:9,at:2}]],{far:'mtn',wind:2,cam:[[1.3,.52,.72],[1,.5,.5]],cm:['l2','end-2']})],
 ['Powder and paint confuse true colour;','fish and shrimp are swapped for fattened meat.','',' ',
  S('right','room','day',[['fig',{k:'lady',x:.42,y:.88,h:.44,act:['fan','l1']}],['meal',{x:.66,y:.9,s:.2,food:'fowl',at:2}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['Who knew the hero of Duling,','his name as high as the Banished Immortal’s?','謫仙','Li Bai.',
  S('left','sky','day',[['clouds',{y:.6,n:5}],['fig',{k:'elder',x:.36,y:.6,h:.36,ghost:1}],['fig',{k:'immortal',x:.64,y:.56,h:.36,ghost:1,dir:-1,at:2}]])],
 ['Sweeping the ground, gathering a thousand tracks;','two boats racing for the prize.','',' ',
  S('right','river','day',[['boat',{x:[.08,.4],y:.66,s:.12,fig:'rower',mv:1,at:1}],['boat',{x:[.86,.56],y:.68,s:.12,fig:'rower',dir:-1,mv:1,at:1}],['boat',{x:[.2,.46],y:.76,s:.15,fig:'rower',mv:1,at:1}],['dragonboat',{x:[-.3,.56],y:.72,s:.3,cheer:1,at:2,mv:2}],['dragonboat',{x:[-.4,.5],y:.86,s:.34,cheer:1,ph:1.4,at:2,mv:2}]],{far:'mtn'})],
 ['Poets as a rule are poor and bitter;','heaven’s will sent them fleeing.','',' ',
  S('left','valley','dusk',[['clouds',{y:.2,n:5,dark:1,drift:4,at:2}],['fig',{k:'elder',x:[.62,.26],y:'g',h:.4,walk:1,dir:-1,mv:2}]],{fx:.4,bank:1})],
 ['Dust darkened as men lost the deer;','the sea overturned as the emperor slew the turtle.','亡鹿 · 斬鰲','Losing the deer: losing the empire. Nüwa cut the legs off the great turtle to hold up the sky.',
  S('right','shore','dusk',[['deer',{x:.4,y:'g',h:.16,dir:1,at:1}],['redmist',{y:.82,al:[0,.5],col:'y',t:[-1,'l2+.6'],mv:1}],['dust',{x:.42,y:.9,w:.5,hh:.2,n:40,at:1}],['waves',{y:.62,rows:4,at:2}],['aoturtle',{x:.42,y:.78,ss:.36,at:2}]],{wind:2,far:'mtn'})],
 ['In danger they longed for a Li Mu;','in writing they deferred to a Wang Bao.','',' ',
  S('left','room','day',[['fig',{k:'warrior',x:.36,y:.88,h:.46,dir:1}],['fig',{k:'scholar',x:.66,y:.88,h:.44,dir:-1,at:2}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['Each a thousand li away, out of favour;','their mournful cries heard from the nine marshes.','九皋','“The crane cries in the nine marshes, its voice heard in heaven.”',
  S('right','shore','dusk',[['plant',{k:'reed',x:.22,y:'g',s:.18}],['plant',{k:'reed',x:.62,y:'g',s:.16}],['egret',{x:.42,y:.94,ss:.36}],['egret',{x:.76,y:.95,ss:.3,dir:-1,at:2}]],{far:'mtn',bankY:.97,cam:[[1.3,.4,.75],[1,.5,.5]],cm:['l2','end-2']})],
 ['One rode a whale into the blue sea;','one stroked a tiger’s whiskers and got a thick silk robe.','騎鯨 · 綈袍','Li Bai was said to have ridden off on a whale; Du Fu wrote of hard winters and rough kindness.',
  S('right','river','dusk',[['waves',{y:.62,rows:5}],['whale',{x:[.62,.26],y:.66,s:.3,dir:-1,mv:1,at:1}],['fig',{k:'immortal',x:[.6,.24],y:.585,h:.12,dir:-1,mv:1,at:1,noscale:1}],['tiger',{x:.62,y:'g',h:.26,dir:-1,at:2}],['fig',{k:'elder',x:.44,y:'g',h:.4,dir:1,at:2}]],{far:'flat',bank:1})],
 ['A great brush, a dragon-slayer’s hand;','in petty office, like the clerk of the horse bureau.','',' ',
  S('right','field','day',[['dragon',{x:[.2,.6],y:[.4,.3],ss:.2,ghost:1,mv:1,at:1,z:'sky'}],['fig',{k:'elder',x:.36,y:'g',h:.38,dir:1}],['fig',{k:'horse',x:.58,y:'g',h:.34,dir:-1,at:2}]])],
 ['Impractical, without achievements,','drunk and full, he died on his wanderings.','',' ',
  S('left','river','dusk',[['boat',{x:.5,y:.84,s:.28,fig:'scholar',at:1}],['boat',{x:[.5,.64],y:.84,s:.28,fig:'sleeper',at:2,mv:2}],['dark',{al:[0,.4],mv:2,z:'fg'}]],{far:'mtn'})],
 ['His writings remain as models;','children labour at carving the seal script.','',' ',
  S('right','room','day',[['desk',{x:.5,y:.9,s:.2,vase:false}],['scrolls',{x:.72,y:.92,s:.14}],['fig',{k:'child',x:.34,y:.9,h:.26,dir:1,at:2}],['fig',{k:'child',x:.64,y:.9,h:.25,dir:-1,v:2,at:2}]],{win:[.14,.12,.12,.18],cols:[.03,.97],floor:1,wall:1})],
 ['Who now is master of letters?','You, sir, should carry the banner.','',' ',
  S('left','field','day',[['banner',{x:.47,y:.4,fs:.09,pole:.5,char:'文'}],['fig',{k:'official',x:[1.08,.42],y:'g',h:.46,dir:-1,walk:1,mv:2}]],{bank:1})],
 ['Opening the scroll, I think of you far away;','two who know each other’s music, neither in luck.','',' ',
  S('right','room','night',[['fig',{k:'sitter',x:.42,y:.88,h:.42,dir:1,read:1,v:0,at:1}],['fig',{k:'sitter',x:.42,y:.88,h:.42,dir:1,qin:1,v:0,at:2}],['lamp2',{x:.76,y:.9,ss:.36}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['The craftsman Ban’s axe longs for its Ying man;','the transformed Kun scorns the minnows of the Hao.','郢質 · 鯤','Zhuangzi’s mason who could only work with his friend from Ying; the giant fish Kun.',
  S('left','river','dusk',[['waves',{y:.6,rows:3}],['whale',{x:[.12,.46],y:.68,s:.28,at:2,mv:2}],['fish',{y:.84,y1:.9,n:6}],['fig',{k:'woodcutter',x:.84,y:'g',h:.32,dir:-1}]],{far:'flat',bank:1})],
 ['I regret I have no fine lines,','yet often you send me white wine.','',' ',
  S('right','room','day',[['fig',{k:'sitter',x:.72,y:.88,h:.42,dir:-1}],['fig',{k:'page',x:[-.08,.3],y:.89,h:.3,dir:1,walk:1,at:2,mv:2}],['winejar',{x:.42,y:.9,ss:.32,plain:1,t:['l2e','end+2']}]],{win:[.14,.12,.12,.18],cols:[.03,.97],floor:1,wall:1})],
 ['I’ll tend the yellow chrysanthemums with care,','and not let them be lost among the weeds.','',' ',
  S('left','field','day',[['plant',{k:'chrys',x:.5,y:.99,s:.42,z:'fg'}],['grass',{x0:.26,x1:.76,y:.995,n:110,hh:.34,autumn:1,z:'fg',at:1}],['grass',{x0:0,x1:.3,y:.99,n:20,hh:.12,z:'fg'}],['fig',{k:'scholar',x:[1.08,.76],y:'g',h:.42,dir:-1,walk:1,at:2,mv:2}]],{bank:1})]
 ]},
{n:250, title:"送張安道赴南都留臺",
 text:"我公古仙伯，超然羨門姿。偶懷濟物志，遂爲世所縻。黄龍遊帝郊，簫韶鳳來儀。終然反溟極，豈復安籠池。出入四十年，憂患未嘗辭。一言有歸意，闔府諫莫移。吾君信英睿，搜士及茅茨。無人長者側，何以安子思。歸來掃一室，虛白以自怡。游於物之初，世俗安得知。我亦世味薄，因循鬢生絲。出處良細事，從公當有時。",
 about:'Seeing off Zhang Fangping to the Southern Capital as titular head of the censorate there — an honourable retirement.',
 c:[
 ['My lord is an immortal elder of old,','with the lofty bearing of Xianmen.','羨門','An ancient immortal.',
  S('right','valley','day',[['fig',{k:'elder',x:.4,y:'g',h:.46,dir:1}],['pine',{x:.76,y:.99,s:.4,seed:2501,z:'fg'}],['cloudS',{x:.6,y:.44,ss:.24,at:2}],['fig',{k:'immortal',x:.6,y:.42,h:.26,ghost:1,halo:.25,dir:-1,noscale:1,at:2}]],{fx:.5,bank:1})],
 ['By chance he wished to help the world,','and so was tied by the world.','',' ',
  S('left','room','day',[['fig',{k:'elder',x:.6,y:.88,h:.46,dir:-1,at:1}],['fig',{k:'official',x:.6,y:.88,h:.48,dir:-1,at:2}],['desk',{x:.38,y:.9,s:.2,vase:false,at:2}],['scrolls',{x:.24,y:.93,s:.14,at:2}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['A yellow dragon roamed the emperor’s outskirts;','at the Shao music the phoenix came to dance.','簫韶','The music of the sage-king Shun, at which the phoenixes came.',
  S('right','sky','day',[['clouds',{y:.62,n:5}],['dragon',{x:[.1,.42],y:[.66,.52],ss:.24,mv:1}],['phoenix',{x:[.9,.62],y:[.2,.3],ss:.18,dir:-1,at:2,mv:2}]])],
 ['In the end it goes back to the dark sea;','how could it rest in a cage or pond?','',' ',
  S('left','river','dusk',[['waves',{y:.58,rows:5}],['dragon',{x:[.36,.74],y:[.3,.66],ss:.22,mv:1,at:1}],['cage',{x:.34,y:.97,ss:.3,z:'fg',at:2}],['dark',{al:[0,.3],mv:2,z:'fg'}]],{far:'none',notrees:1,bank:1})],
 ['In and out for forty years,','he never refused hardship.','',' ',
  S('right','field','day',[['fig',{k:'rider',x:[.18,.62],y:'g',h:.38,walk:1,mv:12}]],{bank:1,wx:'snow',wxt:['l2','end'],wind:2})],
 ['One word that he meant to go home,','the whole office begged him not to.','',' ',
  S('left','room','day',[['fig',{k:'elder',x:.74,y:.88,h:.46,dir:-1,say:['l1','l1e']}],['fig',{k:'official',x:.3,y:.88,h:.44,dir:1,at:2}],['fig',{k:'official',x:.46,y:.88,h:.44,dir:1,say:['l2+.3','end-2'],at:2}],['fig',{k:'bower',x:.58,y:.88,h:.4,dir:1,at:2}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['Our ruler is truly brilliant,','seeking scholars even in thatched huts.','',' ',
  S('right','valley','day',[['hut',{x:.56,y:'r',dy:.03,s:.18}],['chariot',{x:[.12,.42],y:'g',h:.34,king:1,mv:2}]],{fx:.56,bank:1,cam:[[1.25,.3,.62],[1.25,.52,.6]]})],
 ['With no elder at his side,','how could Zisi be at ease?','子思','Confucius’ grandson, who needed a worthy man at the duke’s side.',
  S('left','room','day',[['fig',{k:'king',x:.4,y:.88,h:.48,dir:1}],['fig',{k:'scholar',x:.64,y:.88,h:.44,dir:-1,v:1,at:1}],['fig',{k:'scholar',x:[.64,1.1],y:.88,h:.44,dir:1,v:1,walk:1,at:2,mv:2}]],{win:false,cols:[.03,.97],floor:1,wall:1})],
 ['Going home, he’ll sweep a room,','empty and white, and be content.','虛白','“The empty room fills with light”, from the Zhuangzi.',
  S('right','room','day',[['beam',{x:.36,x1:.62,al:[0,.3],at:2,mv:2}],['fig',{k:'elder',x:[.08,.46],y:.88,h:.44,dir:1,walk:1,mv:1}]],{win:[.62,.12,.24,.36],cols:[.03,.97],floor:1,wall:1})],
 ['He wanders at the beginning of things;','how could the vulgar world know?','',' ',
  S('left','sky','day',[['clouds',{y:.5,n:6}],['fig',{k:'elder',x:.5,y:.56,h:.36,ghost:1,halo:.3}],['clouds',{y:.6,n:7,at:2}],['mist',{y:.5,mh:.24,al:[0,.85],mv:2}]])],
 ['I too have little taste for the world,','but drift along while my temples grow white threads.','',' ',
  S('right','room','dusk',[['fig',{k:'scholar',x:.5,y:.9,h:.46,dir:-1,v:0,at:1}],['fig',{k:'elder',x:.5,y:.9,h:.46,dir:-1,at:2}],['dark',{al:[0,.25],mv:2,z:'fg'}]],{win:[.14,.12,.14,.2],view:'sky',cols:[.03,.97],floor:1,wall:1})],
 ['Going or staying is a small matter;','there will be a time to follow you.','',' ',
  S('left','field','dusk',[['fig',{k:'elder',x:[.44,1.12],y:'g',h:.42,walk:1,dir:1,mv:1}],['fig',{k:'scholar',x:[.26,.7],y:'g',h:.42,walk:1,dir:1,mv:2}]],{bank:1})]
 ]},
{n:251, title:"傅堯俞濟源草堂",
 text:"微官共有田園興，老罷方尋隠退廬。栽種成陰十年事，倉黄求買百金無。先生卜築臨清濟，喬木如今似畫圖。鄰里亦知偏愛竹，春來相與護龍雛。",
 about:'Fu Yaoyu’s thatched hall at Jiyuan.',
 c:[
 ['Petty officials all have a fancy for fields and gardens;','only when old and retired do they look for a house to retire to.','',' ',
  S('right','field','day',[['hut',{x:.6,y:'r',s:.12,z:'sky'}],['tree',{x:.68,y:'r',s:.1,seed:2511,z:'sky'}],['fig',{k:'official',x:.18,y:'g',h:.3,dir:1,at:1}],['fig',{k:'elder',x:[.18,.4],y:'g',h:.3,dir:1,walk:1,at:2,mv:2}]],{bank:1})],
 ['Planting till it gives shade is ten years’ work;','in haste, a hundred in gold won’t buy it.','',' ',
  S('left','field','day',[['tree',{x:.5,y:'g',s:.14,seed:2511}],['fig',{k:'farmer',x:.32,y:'g',h:.42,dir:1,work:1}],['fig',{k:'official',x:[1.08,.68],y:'g',h:.42,dir:-1,walk:1,at:2,mv:2,say:['l2e','end-2']}]],{bank:1})],
 ['The master chose his site by the clear Ji;','the tall trees now are like a painting.','',' ',
  S('right','shore','day',[['tree',{x:.3,y:'g',s:.4,seed:2512,at:2}],['tree',{x:.46,y:'g',s:.36,seed:2513,at:2}],['hut',{x:.66,y:.9,s:.2}],['fig',{k:'elder',x:.52,y:'g',h:.24,dir:-1}]],{far:'mtn'})],
 ['The neighbours know too how he loves bamboo;','in spring they help him guard the dragon-shoots.','龍雛','Young bamboo shoots.',
  S('left','field','day',[['bamboo',{x:.56,y:.99,s:.4,z:'fg'}],['bamboo',{x:.34,y:.99,s:.1,z:'fg',zoom:[.15,1],at:2,mv:2}],['bamboo',{x:.4,y:.99,s:.08,z:'fg',zoom:[.15,1],at:2,mv:2}],['fig',{k:'villager',x:.76,y:'g',h:.38,dir:-1}],['fig',{k:'oldfarmer',x:[1.08,.86],y:'g',h:.36,dir:-1,walk:1,at:2,mv:2}]],{bank:1})]
 ]},
// 1071, from Chenzhou to Yingzhou and down the Huai: elegies, matching poems, the feast with Ouyang Xiu, parting from Ziyou
{n:252, title:"陸龍圖詵挽詞",
 text:"挺然直節庇峨岷，謀道從來不計身。屬纊家無十金産，過車巷哭六州民。塵埃輦寺三年別，樽俎岐陽一夢新。他日思賢見遺像，不論宿草更沾巾。",
 about:'An elegy for Lu Shen (1012–1070), Academician of the Longtu Pavilion, who had governed in Shu and whom Su Shi had feasted with at Fengxiang.',
 c:[
 ['Upright and unbending, he sheltered Emei and the Min;','pursuing the Way, he never counted the cost to himself.','峨岷','Mount Emei and the Min River: the land of Shu, which Lu Shen governed.',
  S('left','valley','day',[['clouds',{y:.4,n:4}],['fig',{k:'official',x:.62,y:'g',h:.4,dir:-1}],['pine',{x:.82,y:'g',s:.36,lean:-.2}]],{fx:.4,bank:1,far:'peaks',wx:'rain',wxt:['l2','end'],wind:3})],
 ['At his last breath his house held not ten pieces of gold;','as his hearse went by, six prefectures wept in the lanes.','屬纊','Fine new silk floss laid at the nostrils to see whether breath remained: the moment of death.',
  S('right','field','day',[['wall',{x:.28,y:.6,s:.14,z:'sky'}],['hearse',{x:[1.25,.62],y:.93,ss:.24,dir:-1,n:2,mv:2}],['fig',{k:'mourner',x:.2,y:.95,h:.3,dir:1,pose:'weep',at:2}],['fig',{k:'mournerw',x:.3,y:.96,h:.29,dir:1,pose:'weep',at:2}],['fig',{k:'oldfarmer',x:.1,y:.96,h:.27,dir:1,at:2}],['fig',{k:'child',x:.37,y:.97,h:.16,dir:1,v:2,at:2}]],{flat:1,far:'hills'})],
 ['Three years since we parted in the dust of the capital’s offices;','our cups and dishes at Qiyang are fresh as a dream.','岐陽','Qiyang: Fengxiang, where Su Shi served from 1061 to 1064.',
  S('right','mist','dusk',[['dust',{x:.6,y:.9,w:.6,hh:.3,n:50,at:1}],['clouds',{y:.66,n:4,at:2}],['meal',{x:.4,y:.62,s:.2,ghost:1,at:2}],['fig',{k:'sitter',x:.27,y:.62,h:.2,dir:1,cup:1,ghost:1,halo:.14,noscale:1,at:2}],['fig',{k:'official',x:.54,y:.63,h:.28,dir:-1,ghost:1,noscale:1,at:2}],['fig',{k:'scholar',x:.7,y:.94,h:.36,dir:-1}]],{})],
 ['Some day, missing the worthy man, I will look on his portrait;','never mind the old grass on the grave — my kerchief will be wet again.','宿草','Year-old grass on a grave: the Book of Rites says one no longer weeps for a friend once the grass on his grave is old.',
  S('left','room','day',[['desk',{x:.42,y:.86,s:.14}],['lamp2',{x:.24,y:.9,ss:.28}],['fig',{k:'scholar',x:.68,y:.9,h:.42,dir:-1,v:0,at:1}],['fig',{k:'schweep',x:.68,y:.9,h:.42,dir:-1,pose:'weep',at:2}]],{scroll:[.44,'portrait',.18],win:[.06,.14,.14,.3],cam:[[1,.5,.5],[1.2,.55,.5]]})]
 ]},
{n:253, title:"胡完夫母周夫人挽詞",
 text:"柏舟高節冠鄉鄰，絳帳清風聳搢紳。豈似凡人但慈母，能令孝子作忠臣。當年織屨隨方進，晚節稱觴見伯仁。回首悲凉便陳迹，凱風吹盡棘成薪。",
 about:'An elegy for Lady Zhou, mother of Su Shi’s friend Hu Zongyu (Wanfu). Widowed young, she raised and taught her son, who rose to high office.',
 c:[
 ['Her widow’s constancy, the cypress boat, stood first among her neighbours;','the clear wind of her red-curtained teaching roused the gentry.','柏舟','“The Cypress Boat” in the Book of Songs: a widow vows never to remarry.',
  S('right','river','dawn',[['boat',{x:[.3,.5],y:.8,s:.22,fig:'none',canopy:false,mv:12}],['plant',{k:'cypress',x:.1,y:'g',s:.4,z:'fg'}],['fig',{k:'granny',x:.2,y:'g',h:.3,dir:1,z:'fg'}],['leaves',{kind:'leaf',n:10,wind:-1.5,at:2}],['fig',{k:'official',x:[1.08,.6],y:'g',h:.3,dir:-1,walk:1,z:'fg',at:2,mv:2}],['fig',{k:'scholar',x:[1.2,.72],y:'g',h:.3,dir:-1,walk:1,z:'fg',at:2,m:['l2+.4','l2e+1.4']}]],{far:'mtn',bank:1})],
 ['Not like other women, merely a loving mother,','she could make a filial son into a loyal minister.','',' ',
  S('left','room','day',[['fig',{k:'granny',x:.5,y:.88,h:.38,dir:1}],['fig',{k:'youngsch',pose:'bow',x:.68,y:.88,h:.4,dir:-1,at:1}],['fig',{k:'official',x:.68,y:.88,h:.44,dir:-1,at:2}]],{scroll:[.3,'char',.14]})],
 ['In those years she wove sandals, like Fangjin’s mother;','in her late years she raised the cup and saw a Boren.','方進 · 伯仁','Zhai Fangjin’s mother wove straw sandals to keep him at his books; Zhou Boren’s mother raised her cup to see her sons all in office.',
  S('right','room','day',[['fig',{k:'sandalmaker',x:.3,y:.9,h:.3,dir:1,at:1}],['fig',{k:'page',x:.5,y:.9,h:.26,dir:-1,at:1}],['fig',{k:'granny',x:.38,y:.9,h:.36,dir:1,at:2}],['meal',{x:.5,y:.92,s:.14,at:2}],['fig',{k:'official',x:.62,y:.9,h:.42,dir:-1,at:2}]],{win:false})],
 ['Looking back, the sad chill is already a thing of the past;','the south wind has blown, and the thorn bush has become firewood.','凱風','“The South Wind” in the Book of Songs: the warm wind nurtures the thorn bush as a mother her sons.',
  S('left','field','dusk',[['tomb',{x:.5,y:.74,s:.24}],['brushheap',{x:.62,y:.97,s:.2,z:'fg'}],['leaves',{kind:'leaf',n:16,wind:2,at:2}],['fig',{k:'woodcutter',x:[1.1,.82],y:.97,h:.3,dir:-1,walk:1,z:'fg',at:2,mv:2}]],{wind:2})]
 ]},
{n:254, title:"次韵柳子玉過陳絕糧二首  其一",
 text:"風雨蕭蕭夜晦迷，不須鳴叫强知時。多才久被天公怪，闕食惟應爨婦知。杜叟挽衣那及脛，顔公食粥敢言炊。詩人情味真嘗遍，試問於今底處虧。",
 about:'Su Shi’s kinsman Liu Jin (Ziyu), passing through Chenzhou, ran out of grain, as Confucius once did in Chen. Su Shi matches his two poems.',
 c:[
 ['Wind and rain whistle, the night is dark and lost;','no need for the cock to crow and force us to know the hour.','鳴叫','The Book of Songs: “Wind and rain, dark as night; the cock crows and does not stop.”',
  S('right','field','night',[['hut',{x:.36,y:'g',s:.24}],['rail',{x:.7,y:.95,s:.16,n:2,wood:1}],['rooster',{x:.58,y:.97,ss:.26,dir:-1,z:'fg',at:2}]],{wx:'rain',wind:1.5})],
 ['Too much talent has long annoyed the Lord of Heaven;','that the food has run out, only the kitchen wife knows.','爨婦','The woman who tends the stove.',
  S('left','room','night',[['fig',{k:'sitter',x:.3,y:.88,h:.36,dir:1,read:1}],['lamp2',{x:.44,y:.9,ss:.26}],['stove',{x:.66,y:.86,ss:.24}],['fig',{k:'woman',pose:'poor',x:.84,y:.88,h:.4,dir:-1,at:2}],['winejar',{x:.52,y:.88,ss:.12,plain:1,at:2}]],{win:false})],
 ['Old Du tugs at his coat — it won’t reach his shins;','Lord Yan eats gruel — how could he speak of cooking?','杜叟 · 顔公','Du Fu wrote of a coat too short to cover his shins; the calligrapher Yan Zhenqing, short of food, wrote begging for rice.',
  S('right','field','day',[['fig',{k:'tattered',x:.28,y:'g',h:.4,dir:1}],['fig',{k:'sitter',x:.56,y:'g',h:.2,dir:-1,v:3,at:2}],['bowl',{x:.5,y:.95,ss:.06,z:'fg',at:2,fill:'rice'}],['leaves',{kind:'leaf',n:8,wind:2}]],{wind:1.5})],
 ['A poet truly tastes every flavour of feeling;','tell me, what is it you lack today?','',' ',
  S('left','room','night',[['desk',{x:.5,y:.86,s:.14}],['lamp2',{x:.82,y:.9,ss:.3}],['fig',{k:'sitter',x:.66,y:.88,h:.36,dir:-1,read:1}],['fig',{k:'scholar',x:[-.06,.3],y:.89,h:.4,dir:1,v:0,walk:1,at:2,mv:2,say:['l2e','end-2']}]],{})]
 ]},
{n:255, title:"次韵柳子玉過陳絕糧二首  其二",
 text:"如我自觀猶可厭，非君誰復肯相尋。圖書跌宕悲年老，燈火青熒語夜深。早歲便懷齊物志，微官敢有濟時心。南行千里成何事，一聽秋濤萬鼓音。",
 about:'The second of the two poems matching Liu Jin.',
 c:[
 ['Looking at myself, even I find me tiresome;','who but you would still come looking for me?','',' ',
  S('right','field','day',[['hut',{x:.2,y:'r',s:.12,z:'sky'}],['tree',{x:.11,y:'r',s:.1,seed:2551,z:'sky'}],['fig',{k:'scholar',x:.4,y:'g',h:.34,dir:-1,v:0,at:1}],['fig',{k:'scholar',x:.4,y:'g',h:.34,dir:1,v:0,at:2}],['fig',{k:'schb',x:[1.06,.62],y:'g',h:.34,dir:-1,walk:1,at:2,mv:2}]],{})],
 ['Books tumbled about, we grieve that we are growing old;','the lamp burns blue, our talk goes deep into the night.','',' ',
  S('left','room','night',[['books',{x:.3,y:.86,s:.14}],['lamp2',{x:.6,y:.9,ss:.3,at:2}],['fig',{k:'sitter',x:.48,y:.88,h:.34,dir:1,say:['l2','l2e']}],['fig',{k:'sitter',x:.74,y:.88,h:.34,dir:-1,say:['l2e-.6','end-2']}],['dark',{al:[0,.3],mv:2,z:'fg'}]],{})],
 ['Early on I held Zhuangzi’s faith that all things are equal;','in a petty post, how dare I think of saving the age?','齊物','Zhuangzi’s “On Making All Things Equal”, which ends with his dream of being a butterfly.',
  S('right','valley','day',[['pine',{x:.24,y:'g',s:.4}],['fig',{k:'sleeper',x:.38,y:'g',h:.2,dir:1,at:1}],['fig',{k:'official',x:.4,y:'g',h:.3,dir:1,at:2}],['butterflies',{x:[.52,.8],y:[.6,.3],n:2,ss:.04,mv:2}]],{})],
 ['A thousand li south — and what have I achieved?','Only heard the autumn waves, ten thousand drums.','',' ',
  S('left','shore','dusk',[['waves',{y:.54,rows:4,at:2}],['rapids',{y:.68,n:8,at:2}],['fig',{k:'scholar',x:.72,y:'g',h:.34,dir:-1}]],{wind:1.5,cam:[[1.3,.66,.7],[1,.5,.5]],cm:['l2','end-2']})]
 ]},
{n:256, title:"陪歐陽公燕西湖",
 text:"謂公方壯鬚似雪，謂公已老光浮頰。朅來湖上飲美酒，醉後劇談猶激烈。湖邊草木新著霜，芙蓉晚菊爭煌煌。插花起舞爲公壽，公言百歲如風狂。赤松共遊也不惡，誰能忍饑啖仙藥。已將壽夭付天公，彼徒辛苦吾差樂。城上烏棲暮靄生，銀缸畫燭照湖明。不辭歌詩勸公飲，坐無桓伊能撫箏。",
 about:'Autumn 1071: on his way to Hangzhou, Su Shi called on Ouyang Xiu, his old examiner, now retired at Yingzhou, and feasted with him on the West Lake there.',
 c:[
 ['Call him hale — his beard is like snow;','call him old — a glow floats on his cheeks.','',' ',
  S('left','field','day',[
 ['fig',{k:'sage',x:.6,y:'g',h:.44,dir:-1}],
 ['tree',{x:.84,y:'g',s:.36,autumn:1}],
 ['rays',{x:.92,y:.02,al:[0,.24],mv:2}]
 ],{cam:[[1,.5,.5],[1.3,.62,.43]]})],
 ['He comes to the lake to drink fine wine,','and drunk, his talk is as fierce as ever.','',' ',
  S('right','shore','day',[
 ['lotus',{x0:.56,x1:1,y:.7,n:9}],
 ['meal',{x:.4,y:.93,s:.18}],
 ['fig',{k:'sagesit',x:.28,y:'g',h:.26,dir:1,cup:1,at:1}],
 ['fig',{k:'sage',x:.27,y:'g',h:.42,dir:1,pose:'talk',at:2,say:['l2','l2e+1.5']}],
 ['fig',{k:'sitter',x:.52,y:'g',h:.26,dir:-1,cup:1}]
 ],{bankY:.93})],
 ['The trees and grass by the lake have their first frost;','hibiscus and late chrysanthemums vie in splendour.','芙蓉','The cotton rose, which flowers late in autumn.',
  S('left','shore','dawn',[
 ['tree',{x:.36,y:'g',s:.32,autumn:1}],
 ['snowcover',{}],
 ['grass',{x0:.2,x1:1,y:.98,n:60,hh:.1,autumn:1,z:'fg'}],
 ['dew',{x:.44,y:.95,n:40,z:'fg'}],
 ['mist',{y:.58,mh:.1,al:.5}],
 ['plant',{k:'chrys',x:.56,y:.99,s:.3,z:'fg',at:2}],
 ['plant',{k:'hollyhock',x:.72,y:.99,s:.28,z:'fg',col:[236,160,170],at:2}],
 ['plant',{k:'chrys',x:.88,y:.99,s:.26,z:'fg',col:[236,206,110],at:2}]
 ],{far:'mtn'})],
 ['We put flowers in our hair and dance to wish him long life;','he says a hundred years go by like a mad wind.','',' ',
  S('right','shore','day',[
 ['fig',{k:'schdance',x:.36,y:'g',h:.42,dir:1}],
 ['fig',{k:'sagesit',x:.62,y:'g',h:.27,dir:-1,cup:1,say:['l2','l2e+1']}],
 ['clouds',{y:.3,n:4,drift:9,at:2}],
 ['leaves',{kind:'leaf',n:40,wind:4,at:2}]
 ],{bankY:.93})],
 ['To roam with Master Red Pine would not be bad,','but who can starve himself to swallow immortal drugs?','赤松','Master Red Pine, an immortal of antiquity.',
  S('right','field','day',[
 ['cloudS',{x:[.6,.68],y:[.44,.3],ss:.22,z:'sky',mv:2,t:[-1,'l2e+1.5']}],
 ['fig',{k:'immortal',x:[.6,.68],y:[.42,.28],h:.2,dir:-1,z:'sky',ghost:1,halo:.16,noscale:1,mv:2,t:[-1,'l2e+1.5']}],
 ['fig',{k:'sage',x:.3,y:'g',h:.4,dir:1,pose:'talk',act:['cup','l2']}]
 ],{})],
 ['Long life or short, I have left to the Lord of Heaven;','they toil in vain, and I am rather happier.','',' ',
  S('left','valley','dusk',[
 ['pine',{x:.86,y:'g',s:.42}],
 ['fig',{k:'sagesit',x:.64,y:'g',h:.27,dir:-1,act:['cup','l2+.5']}],
 ['clouds',{y:.3,n:4}],
 ['cloudS',{x:.36,y:.44,ss:.26,z:'sky',at:2}],
 ['stove',{x:.3,y:.42,ss:.15,z:'sky',ghost:1,halo:.15,at:2}],
 ['smoke',{x:.3,y:.33,len:.12,z:'sky',at:2}],
 ['fig',{k:'daoist',x:.43,y:.42,h:.2,dir:-1,z:'sky',ghost:1,halo:.15,noscale:1,at:2}]
 ],{})],
 ['Crows roost on the city wall, the evening haze rises;','silver lamps and painted candles light up the lake.','',' ',
  S('right','town','dusk',[
 ['wall',{x:.4,y:.6,s:.13,z:'sky'}],
 ['crows',{x:.42,y:.44,n:10}],
 ['mist',{y:.62,mh:.08,al:[0,.6],mv:1}],
 ['junk',{x:.36,y:.86,s:.28,poet:1}],
 ['dark',{al:[0,.6],mv:2,z:'fg'}],
 ['lamps',{x:.33,x1:.47,y:.56,n:4,z:'sky',at:2}],
 ['junk',{x:.36,y:.86,s:.28,lamp:1,poet:1,at:2}],
 ['lamps',{x:.25,x1:.47,y:.785,n:5,at:2}]
 ],{tx:.4})],
 ['I won’t refuse to sing poems to urge him to drink;','but there is no Huan Yi among us to play the zheng.','桓伊','Huan Yi of the Jin, a famous player of the zheng and the flute.',
  S('left','room','night',[
 ['meal',{x:.5,y:.88,s:.2}],
 ['lamp2',{x:.93,y:.9,ss:.3}],
 ['fig',{k:'sitter',x:.36,y:.88,h:.34,dir:1,say:['l1','l1e+.5']}],
 ['fig',{k:'sagesit',x:.62,y:.88,h:.34,dir:-1,act:['cup','l1+1.5']}],
 ['fig',{k:'sitter',x:.8,y:.88,h:.32,dir:-1,qin:1,ghost:1,halo:.16,noscale:1,at:2}]
 ],{})]
 ]},
{n:257, title:"歐陽少師令賦所蓄石屏",
 text:"何人遺公石屏風，上有水墨希微蹤。不畫長林與巨植，獨畫峨嵋山西雪嶺上萬歲不老之孤松。崖崩澗絕可望不可到，孤烟落日相溟濛。含風偃蹇得真態，刻畫始信天有工。我恐畢宏韋偃死葬虢山下，骨可朽爛心難窮。神機巧思無所發，化爲烟霏淪石中。古來畫師非俗士，摹寫物像略與詩人同。願公作詩慰不遇，無使二子含憤泣幽宮。",
 about:'Ouyang Xiu owned a screen of veined stone whose markings looked like an ink painting of a lone pine, and asked Su Shi to write a poem on it.',
 c:[
 ['Who gave you this stone screen,','with faint traces of ink-wash upon it?','',' ',
  S('left','room','day',[
 ['stonescreen',{x:.5,y:.88,s:.17}],
 ['fig',{k:'scholar',x:.28,y:.9,h:.4,dir:1,say:['l1','l1e+.5']}],
 ['fig',{k:'sage',x:.76,y:.9,h:.42,dir:-1,pose:'talk'}]
 ],{win:false,cam:[[1,.5,.5],[1.3,.5,.62]]})],
 ['Not tall forests or great trees, but only, on the snowy ridge west of Emei,','a single pine, ten thousand years unaging.','',' ',
  S('right','valley','day',[
 ['tree',{x:.18,y:'g',s:.34,seed:2571,at:1}],
 ['tree',{x:.32,y:'g',s:.42,seed:2572,at:1}],
 ['tree',{x:.6,y:'g',s:.4,seed:2573,at:1}],
 ['tree',{x:.74,y:'g',s:.34,seed:2574,at:1}],
 ['snowcover',{at:2}],
 ['pine',{x:.48,y:'r',s:.2,lean:.3,at:2}]
 ],{wx:'snow',wxt:['l2','end'],fx:.48,far:'mtn'})],
 ['Cliffs fallen, gorges cut off — it can be seen but never reached;','a lone thread of smoke and the setting sun blur together.','',' ',
  S('left','gorge','dusk',[
 ['sun',{x:.62,y:[.36,.47],r:.04,mv:2}],
 ['smoke',{x:.52,y:.62,len:.3,at:2}],
 ['mist',{y:.72,mh:.12,al:[.35,.75],mv:2}]
 ],{})],
 ['Holding the wind, bent and proud, it has its true form;','such carving makes me believe that Heaven is a craftsman.','',' ',
  S('right','valley','day',[
 ['pine',{x:.42,y:.99,s:.62,lean:.4,z:'fg'}],
 ['leaves',{kind:'leaf',n:16,wind:3.5,at:1}],
 ['rays',{x:.06,y:0,al:[0,.55],mv:2}]
 ],{wind:2})],
 ['I fear Bi Hong and Wei Yan, dead and buried below Mount Guo —','their bones may rot, but their hearts cannot end.','畢宏 · 韋偃','Two Tang painters famous for their pines.',
  S('left','valley','dusk',[
 ['tomb',{x:.5,y:.93,s:.2}],
 ['tomb',{x:.74,y:.92,s:.18}],
 ['clouds',{y:.4,n:4}],
 ['fig',{k:'scholar',x:.52,y:[.5,.42],h:.24,dir:1,ghost:1,halo:.14,z:'sky',noscale:1,at:2,mv:2}],
 ['fig',{k:'schb',x:.72,y:[.5,.42],h:.24,dir:-1,ghost:1,halo:.14,z:'sky',noscale:1,at:2,mv:2}]
 ],{})],
 ['Their inspired skill and cunning thought, finding no outlet,','turned to mist and sank into the stone.','',' ',
  S('right','room','day',[
 ['stonescreen',{x:.42,y:.88,s:.17}],
 ['fig',{k:'schb',x:[.66,.46],y:.88,h:.3,dir:-1,ghost:1,halo:.14,noscale:1,t:[-1,'l2e+.8'],mv:2}],
 ['mist',{y:.74,mh:.08,al:[0,.5],at:2,mv:2}]
 ],{win:false})],
 ['The painters of old were no common men;','in copying the forms of things, they were much like poets.','',' ',
  S('left','room','day',[
 ['desk',{x:.54,y:.86,s:.17}],
 ['fig',{k:'sitter',x:.36,y:.88,h:.34,dir:1,read:1,ghost:1,halo:.14,noscale:1}],
 ['fig',{k:'sitter',x:.72,y:.88,h:.34,dir:-1,read:1,at:2}]
 ],{scroll:[.36,'mtn',.18]})],
 ['I pray you write a poem to console those who went unrecognised,','lest the two men weep in anger in their dark tombs.','',' ',
  S('right','room','night',[
 ['desk',{x:.46,y:.86,s:.14}],
 ['lamp2',{x:.22,y:.9,ss:.3}],
 ['fig',{k:'sagesit',x:.3,y:.88,h:.34,dir:1}],
 ['fig',{k:'schweep',x:.62,y:.88,h:.34,dir:-1,pose:'weep',ghost:1,halo:.14,noscale:1,at:2}],
 ['fig',{k:'schb',x:.74,y:.88,h:.34,dir:-1,ghost:1,halo:.14,noscale:1,at:2}]
 ],{})]
 ]},
{n:258, title:"潁州初別子由二首  其一",
 text:"征帆掛西風，別淚滴清潁。留連知無益，惜此須臾景。我生三度別，此別尤酸冷。念子似先君，木訥剛且靜。寡辭真吉人，介石乃機警。至今天下士，去莫如子猛。嗟我久病狂，意行無坎井。有如醉且墜，幸未傷輒醒。從今得閑暇，默坐消日永。作詩解子憂，持用日三省。",
 about:'Ziyou (Su Zhe), teaching at Chenzhou, travelled with his brother as far as Yingzhou; there they parted. The first of two poems.',
 c:[
 ['The traveller’s sail hangs in the west wind;','parting tears drip into the clear Ying.','',' ',
  S('left','river','day',[
 ['junk',{x:.46,y:.8,s:.3,sail:1,wind:1.5}],
 ['fig',{k:'scholar',x:.72,y:'g',h:.34,dir:-1,v:0,z:'fg',at:1}],
 ['fig',{k:'schweep',x:.72,y:'g',h:.34,dir:-1,pose:'weep',z:'fg',at:2}],
 ['fig',{k:'schb',x:.84,y:'g',h:.34,dir:-1,z:'fg'}]
 ],{far:'mtn',bank:1,cam:[[1,.5,.5],[1.3,.7,.6]]})],
 ['Lingering, we know, does no good;','still we treasure these few moments.','',' ',
  S('right','shore','dusk',[
 ['sun',{x:.3,y:[.4,.5],r:.04,glint:1,mv:2}],
 ['fig',{k:'scholar',x:.5,y:'g',h:.34,dir:1}],
 ['fig',{k:'schb',x:.62,y:'g',h:.34,dir:-1}]
 ],{})],
 ['Three times in my life we have parted;','this parting is the most bitter and cold.','',' ',
  S('left','field','dusk',[
 ['tree',{x:.9,y:'g',s:.36,bare:1}],
 ['fig',{k:'scholar',x:.58,y:'g',h:.34,dir:1}],
 ['fig',{k:'schb',x:.72,y:'g',h:.34,dir:-1}],
 ['leaves',{kind:'leaf',n:34,wind:4,at:2}],
 ['dark',{al:[0,.35],mv:2,z:'fg'}]
 ],{})],
 ['I think how like our late father you are:','slow of speech, firm and calm.','先君','Their father, Su Xun (1009–1066).',
  S('right','field','day',[
 ['clouds',{y:.5,n:3}],
 ['fig',{k:'schb',x:.34,y:'g',h:.38,dir:1}],
 ['fig',{k:'elder',x:.58,y:.5,h:.3,dir:-1,ghost:1,halo:.2,z:'sky',noscale:1,at:2}]
 ],{})],
 ['Few words — truly a fortunate man;','firm as a rock, and quick to see.','介石','The Book of Changes: “firm as a rock” — one who sees the first signs and acts.',
  S('left','valley','day',[
 ['rock',{x:.56,y:'g',s:.22,hr:.7}],
 ['fig',{k:'schb',x:.74,y:'g',h:.38,dir:-1,act:['point','l2+.4']}],
 ['geese',{x:[-.05,.36],y:.28,n:3,ss:.045,dir:1,at:2,mv:2}]
 ],{})],
 ['Of all the gentlemen in the empire today,','none withdraws as boldly as you.','',' ',
  S('right','field','day',[
 ['gatehouse',{x:.7,y:.62,s:.14,z:'sky'}],
 ['fig',{k:'official',x:.6,y:'g',h:.32,dir:1}],
 ['fig',{k:'official',x:.7,y:'g',h:.32,dir:1}],
 ['fig',{k:'schb',x:[.48,.1],y:'g',h:.34,dir:-1,walk:1,mv:2}]
 ],{})],
 ['Alas, I have long been sick with madness,','going where I please, heedless of pits and wells.','',' ',
  S('left','field','day',[
 ['well',{x:.56,y:.95,s:.12}],
 ['fig',{k:'scholar',x:[.9,.67],y:'g',h:.34,dir:-1,walk:1,mv:2,act:['wave','l1+.3','l2']}]
 ],{})],
 ['Like a drunk man who falls from a cart','and luckily wakes up unhurt.','醉且墜','Zhuangzi: a drunk who falls from a cart is not hurt, for his spirit is whole.',
  S('right','field','day',[
 ['chariot',{x:[.3,.64],y:'g',h:.42,dir:1,rider:'drinker',mv:1,at:1}],
 ['chariot',{x:.64,y:'g',h:.42,dir:1,at:2}],
 ['fig',{k:'drinker',x:.36,y:.98,h:.4,dir:1,z:'fg',at:2}],
 ['winejar',{x:.16,y:.98,ss:.2,plain:1,z:'fg'}]
 ],{})],
 ['From now on I shall have leisure,','sitting in silence to pass the long days.','',' ',
  S('left','room','day',[
 ['fig',{k:'sitter',x:.64,y:.88,h:.36,dir:-1}],
 ['bamboo',{x:.18,y:.6,s:.14,z:'sky'}],
 ['beam',{x:[.12,.4],x1:[.38,.7],al:.26,at:2,mv:2}]
 ],{win:[.08,.14,.24,.34],view:'sky'})],
 ['I write this poem to ease your worry;','keep it, and examine yourself three times a day.','日三省','Confucius’ disciple Zengzi: “Each day I examine myself three times.”',
  S('right','room','day',[
 ['desk',{x:.42,y:.86,s:.16}],
 ['fig',{k:'sitter',x:.28,y:.88,h:.34,dir:1,read:1}],
 ['fig',{k:'schb',x:[1.06,.72],y:.88,h:.36,dir:-1,walk:1,mv:2}]
 ],{scroll:[.62,'char',.14]})]
 ]},
{n:259, title:"潁州初別子由二首  其二",
 text:"近別不改容，遠別涕霑胸。咫尺不相見，實與千里同。人生無離別，誰知恩愛重。始我來宛丘，牽衣舞兒童。便知有此恨，留我過秋風。秋風亦已過，別恨終無窮。問我何年歸，我言歲在東。離合既循環，憂喜迭相攻。語此長太息，我生如飛蓬。多憂髮早白，不見六一翁。",
 about:'The second poem on parting from Ziyou at Yingzhou.',
 c:[
 ['A near parting does not change the face;','a far parting wets the breast with tears.','',' ',
  S('left','shore','day',[
 ['fig',{k:'scholar',x:.6,y:'g',h:.36,dir:1,v:0,at:1}],
 ['fig',{k:'schweep',x:.6,y:'g',h:.36,dir:1,pose:'weep',at:2}],
 ['fig',{k:'schb',x:.7,y:'g',h:.36,dir:-1,at:1}],
 ['fig',{k:'schb',x:[.7,1.08],y:'g',h:.36,dir:1,walk:1,at:2,mv:2}]
 ],{})],
 ['Not to see each other, a foot apart,','is truly the same as a thousand li.','',' ',
  S('right','room','night',[
 ['screen',{x:.5,y:.86,s:.16}],
 ['fig',{k:'sitter',x:.3,y:.88,h:.32,dir:1}],
 ['fig',{k:'sitter',x:.7,y:.88,h:.32,dir:-1,v:2}],
 ['mist',{y:.66,mh:.22,al:[0,.75],at:2,mv:2}]
 ],{})],
 ['If life held no partings,','who would know how deep love runs?','',' ',
  S('left','room','night',[
 ['lamp2',{x:.52,y:.9,ss:.3}],
 ['fig',{k:'sitter',x:.38,y:.88,h:.34,dir:1,v:2,act:['cup','l2']}],
 ['fig',{k:'sitter',x:.66,y:.88,h:.34,dir:-1,act:['cup','l2+.4']}]
 ],{})],
 ['When I first came to Wanqiu,','your children tugged at my clothes and danced.','宛丘','Wanqiu: Chenzhou, where Ziyou was teaching.',
  S('right','field','day',[
 ['fig',{k:'scholar',x:[-.06,.4],y:'g',h:.38,dir:1,walk:1,mv:1}],
 ['fig',{k:'child',x:[.86,.5],y:'g',h:.2,dir:-1,v:1,walk:1,at:2,mv:2}],
 ['fig',{k:'child',x:[-.1,.3],y:'g',h:.19,dir:1,v:2,walk:1,at:2,mv:2}],
 ['fig',{k:'toddler',x:[.92,.56],y:'g',h:.15,dir:-1,walk:1,at:2,mv:2}],
 ['fig',{k:'girl',x:[-.16,.24],y:'g',h:.2,dir:1,walk:1,at:2,m:['l2+.4','l2e+1.2']}]
 ],{})],
 ['They knew this sorrow would come,','and kept me here until the autumn wind had passed.','',' ',
  S('left','field','day',[
 ['tree',{x:.86,y:'g',s:.34,autumn:1}],
 ['fig',{k:'scholar',x:.6,y:'g',h:.38,dir:-1}],
 ['fig',{k:'child',x:.7,y:'g',h:.2,dir:-1,v:3}],
 ['fig',{k:'girl',x:.5,y:'g',h:.2,dir:1}],
 ['leaves',{kind:'leaf',n:34,wind:3,at:2}]
 ],{})],
 ['The autumn wind has passed now too;','the grief of parting has no end.','',' ',
  S('right','field','dusk',[
 ['tree',{x:.26,y:'g',s:.36,bare:1}],
 ['leaves',{kind:'leaf',n:5,wind:.5,at:1}],
 ['fig',{k:'scholar',x:[.37,.7],y:'g',h:.32,dir:1,walk:1,mv:2}]
 ],{})],
 ['You ask me in what year I will come back;','I say, when the year-star stands in the east.','歲在東','When Jupiter, the year-star, reaches the east: three years from now.',
  S('left','field','night',[
 ['stars',{n:70,y1:.6}],
 ['sun',{x:.78,y:.2,r:.016,at:2}],
 ['fig',{k:'schb',x:.42,y:'g',h:.32,dir:1,say:['l1','l1e+.3']}],
 ['fig',{k:'scholar',x:.58,y:'g',h:.32,dir:-1,v:0,at:1}],
 ['fig',{k:'scholar',x:.58,y:'g',h:.32,dir:1,v:0,pose:'point',at:2,say:['l2','l2e+.5']}]
 ],{})],
 ['Parting and meeting go round in a circle;','sorrow and joy attack us by turns.','',' ',
  S('right','river','night',[
 ['moon',{x:.36,y:.24,r:.05,k:.45,at:1}],
 ['moon',{x:.36,y:.24,r:.05,glint:1,at:2}],
 ['clouds',{y:.26,n:4,drift:4,at:2}]
 ],{far:'mtn'})],
 ['Saying this, I sigh long:','my life is like the flying tumbleweed.','飛蓬','The dry tumbleweed blown wherever the wind goes.',
  S('left','field','day',[
 ['tumble',{x:[-.12,1.1],y:.95,ss:.22,m:['l2-.3','l2e+1.5']}],
 ['tumble',{x:[-.25,.92],y:.97,ss:.18,m:['l2+.6','end']}],
 ['leaves',{kind:'leaf',n:16,wind:3,at:2}],
 ['fig',{k:'scholar',x:.72,y:'g',h:.32,dir:-1,say:['l1','l1e+.5']}]
 ],{wind:2,far:'flat'})],
 ['Too much worry whitens the hair early —','don’t you see the Old Man of Six Ones?','六一翁','Ouyang Xiu, who called himself the Retired Scholar of Six Ones.',
  S('right','field','day',[
 ['fig',{k:'sage',x:[-.08,.36],y:'g',h:.42,dir:1,walk:1,mv:2}],
 ['fig',{k:'scholar',x:.6,y:'g',h:.36,dir:-1,act:['point','l2e']}]
 ],{})]
 ]}
);
