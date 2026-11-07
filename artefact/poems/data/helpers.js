'use strict';
// Shared by the poem files: the list every poem file pushes onto, the scene shorthand S(), and a few repeated "about" notes.
// S(side, setting, time, actors, options): side = where the inscription stands ('left'|'right'), setting = river|shore|town|gorge|valley|field|peaks|mist|sky|room,
// time = dawn|day|dusk|night, actors = [[type, {params}], ...], options = extra scene fields (hz, far, fx, wx, mem, pan, win, ...).
const DIRP=[], S=(side,s,tm,a,x)=>Object.assign({side,s,tm,a},x||{});
const QX=(about)=>'One of twenty-one quatrains matching Ziyou’s poems on the garden of Su Shi’s official residence below Mount Qi: '+about;
const QXW={win:[.14,.12,.14,.2],cols:[.03,.97],floor:1,wall:1};
const TB=(k)=>'Hymns for the god of Taibai Mountain, written when Su Shi prayed there for rain in the drought of 1062; the '+k+' of five.';
const SUI=(k)=>'At the year’s end in Shu, people send each other gifts (“giving the year”), invite each other to food and wine (“parting from the year”), and stay up all New Year’s Eve (“keeping the year”). Stuck at his post below Mount Qi, Su Shi wrote these three for Ziyou. '+k;
const ZY=(k)=>'The Zhongyin (“Half-Recluse”) Hall at Chang’an, a garden of old trees, rocks and steles; '+k+' of five.';
const SX=(k)=>'In the seventh month of 1063, with no rain for a long time, Su Shi went to pray at Panxi and then up into the Xie valley; '+k;
const LG=(k)=>'One of eleven poems from a four-day trip from Qingping to Louguan, Wujun, the Daqin temple, Yansheng and the Immortal’s Pool, sent to Ziyou: '+k;
const NX=(k)=>'At the South Stream of the Taiping palace in the Zhongnan hills: '+k;
const YC=(k)=>'One of eleven poems matching Ziyou’s, which recorded the plants in his garden at the capital: '+k;
const SEND=(who,where)=>'Seeing off '+who+(where?' to '+where:'')+'. By 1070 the New Policies of Wang Anshi were driving Su Shi’s friends out of the capital one by one.';
const BOAT8=(k)=>'Leaving the capital for Chenzhou in 1071, Su Shi found eight little poems written up in his boat by an unknown hand and matched them: '+k;
const HAO=(k)=>'Seven quatrains on the sights of Haozhou, on the Huai, written in the tenth month of 1071: '+k;
