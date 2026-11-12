'use strict';
// Wiring of the new drawings into the scenes; one scale for every scene (normScale); women; buildings seated on mountains (perchify); waterfalls; men and children of every sort; varied far land; assets for 1071.

// ===== wiring: the scene functions draw the new figures (these declarations replace the old drawings)
// cached in-between frames: key 'A>B' is the halfway pose
function figMid(name,a,b){ const F=FIG[name], id=a+'>'+b; if(!F[id]){ const A=F[a], B=F[b]; F[id]=A.map((it,i)=>{ const q=B[i]; return q&&q.nums.length===it.nums.length?Object.assign({},it,{nums:it.nums.map((v,k)=>v+(q.nums[k]-v)*.5)}):it; }); } return id; }
function figCycle(g,name,keys,p,x,y,h,dir){ const n=keys.length, f=((p%n)+n)%n, i0=Math.floor(f), u=f-i0, a=keys[i0], b=keys[(i0+1)%n];
  const key=u<.25?a:u<.75?figMid(name,a,b):b; figSprite(g,name,key,x,y,h,dir); }
const WK4=['A','B','C','D'];
function scholar(g,x,y,h,ph,walk,dir=1,pose){ if(walk) figCycle(g,'sch2',['walkA','walkB','walkC','walkD'],ph/6.283*4*.8,x,y,h,dir); else figSprite(g,'sch2',pose==='wave'||pose==='point'||pose==='bow'?pose:'stand',x,y,h,dir); }
function sleeper(g,x,y,w,t){ figSprite(g,'sleep2','a',x,y,w*.9,1); }
function monkStand(g,x,y,h,dir=1){ figSprite(g,'monk2','stand',x,y,h,dir); }
function warrior(g,x,y,h,t,o={}){ figSprite(g,'general',o.big?'big':'stand',x,y,h,o.dir||1); }
function rider(g,x,y,s,o={}){ const withRider=o.ra===undefined?true:!!o.ra, doze=o.nod!==undefined;
  const nm=withRider?(doze?'rider2doze':o.droop>.05&&o.ra?'rider2thin':'rider2'):(o.droop?'horse2thin':'horse2');
  s*=1.15; if(o.walk) figCycle(g,nm,WK4,(o.ph||0)/6.283*4*.5,x,y,s,1); else figSprite(g,nm,'stand',x,y,s,1);
  return {x:x+.03*s,y:y-.92*s}; }
function cavalry(g,x,y,h,t,n,dir){ for(let k=0;k<n;k++){ const row=k%3, xx=x-dir*(Math.floor(k/3)*h*.9+row*h*.3), yy=y+row*h*.12, s=h*(1-row*.1);
  g.save(); g.globalAlpha*=(1-row*.18); figCycle(g,'rider2',WK4,t*2.2+k*.7,xx,yy,s,dir); g.restore(); } }
function army(g,x,y,h,t,n,dir,walk=1){ for(let k=0;k<n;k++){ const row=k%2, xx=x-dir*Math.floor(k/2)*h*.34+row*h*.12, yy=y+row*h*.1;
  g.save(); g.globalAlpha*=(1-row*.2); if(walk) figCycle(g,'soldier',WK4,t*2.6+k*.9,xx,yy,h*(1-row*.08),dir); else figSprite(g,'soldier','B',xx,yy,h*(1-row*.08),dir); g.restore(); } }
// boats: the hull's far side and awning, then the crew, then the near side over their feet; a faint reflection below
function wakeLines(g,x,y,s,t,ph){ g.save(); g.lineCap='round'; for(let k=0;k<4;k++){ const yy=y+s*(.012+k*.026), ww=s*(.95-k*.17)*(.8+.2*Math.sin(t*1.6+k+ph)), xo=Math.sin(t*.8+k+ph)*s*.03; g.strokeStyle=rgba(K,.16-k*.03); g.lineWidth=Math.max(.6,s*.006*(1-k*.15)); g.beginPath(); g.moveTo(x-ww/2+xo,yy); g.lineTo(x+ww/2+xo,yy); g.stroke(); } g.restore(); }
function boat(g,x,y,s,t,o={}){ const ph=o.ph||0, bob=Math.sin(t*1.3+ph)*s*.008, tl=Math.sin(t*1.05+ph)*.018, dir=o.dir||1, h=s*1.04, U=h/1000;
  wakeLines(g,x,y,s,t,ph);
  g.save(); g.translate(x,y+bob); g.rotate(tl*dir);
  const back=o.canopy===false?'backOpen':'back';
  figSprite(g,'sampan',back,0,0,h,dir);
  const at=(ux,uy)=>[dir*ux*U,uy*U], fy=ux=>HP.yAt(HULL2.gn,ux)+26;
  if(o.fig==='rower'){ const p=t*.9+ph; const [px,py]=at(-340,fy(-340)); figCycle(g,'sculler',['A','B'],p,px,py,h*MANS,-dir); }
  else if(o.fig==='fisher'||o.fig===undefined){ const [px,py]=at(250,HP.yAt(HULL2.gn,250)+30); figSprite(g,'fisherman','a',px,py,h*.36,dir); }
  else if(o.fig==='scholar'||o.fig==='poet'){ const [px,py]=at(232,fy(232)); figSprite(g,'sit2','lap',px,py,h*MANS,dir); }
  figSprite(g,'sampan','front',0,0,h,dir);
  g.restore(); }
function junk(g,x,y,s,t,o={}){ const ph=o.ph||0, bob=Math.sin(t*1.1+ph)*s*.006, dir=o.dir||1, h=s*1.1, U=h/1000, man=h*.24;
  wakeLines(g,x,y,s*1.05,t,ph);
  g.save(); g.translate(x,y+bob); g.rotate(Math.sin(t*.9+ph)*.01*dir);
  const at=(ux,uy)=>[dir*ux*U,uy*U], deck=ux=>jy(JH.gn,ux)+30;
  figSprite(g,'junk2',o.sail?'backSail':'backMast',0,0,h,dir);
  if(o.watch){ const [wx,wy]=at(-400,deck(-400)); figSprite(g,'walker2','stand',wx,wy,man,dir); const hit=(t*1.2)%1; if(hit<.5){ g.strokeStyle=rgba(K,.45*(1-hit*2)); g.lineWidth=1; for(let k=0;k<3;k++){ g.beginPath(); g.arc(wx+dir*man*.15,wy-man*.85,man*(.1+hit*.3+k*.08),-1.2,1.2); g.stroke(); } } }
  if(o.poet){ const [px,py]=at(214,deck(214)); figSprite(g,'sit2','lap',px,py,man,dir); }
  if(o.stand){ const [px,py]=at(226,deck(226)); figSprite(g,'sch2',o.stand,px,py,man*1.05,dir); }
  if(o.qin){ const [px,py]=at(420,deck(420)); figSprite(g,'sit2','qin',px,py,man*.95,-dir); }
  if(o.listen){ const [px,py]=at(o.qin?250:430,deck(o.qin?250:430)); figSprite(g,'sit2','lap',px,py,man*.95,o.qin?dir:-dir); }
  if(o.drum){ const [dx,dy]=at(430,deck(430)); drumSet(g,dx,dy-man*.05,man*.4,t); figSprite(g,'walker2','stand',dx-dir*man*.3,dy,man,dir); }
  figSprite(g,'junk2','front',0,0,h,dir);
  if(o.lamp){ const [lx,ly]=at(-480,-360); g.strokeStyle=rgba(K,.7); g.lineWidth=1; g.beginPath(); g.moveTo(lx,ly-s*.06); g.lineTo(lx,ly-s*.02); g.stroke();
    const gl=g.createRadialGradient(lx,ly,0,lx,ly,s*.12); gl.addColorStop(0,`rgba(244,196,112,${.55+.08*Math.sin(t*5)})`); gl.addColorStop(1,'rgba(244,196,112,0)'); g.fillStyle=gl; g.fillRect(lx-s*.12,ly-s*.12,s*.24,s*.24);
    g.fillStyle=rgba(ZHU,.85); g.beginPath(); g.ellipse(lx,ly,s*.016,s*.024,0,0,6.283); g.fill(); }
  if(o.banner!==false){ const [mx,my]=at(296,-930); flagW(g,mx,my,s*.28,t,o.char||'',(o.wind??1)*dir); }
  g.restore(); }
function raft(g,x,y,s,t,o={}){ const bob=Math.sin(t*1.4+(o.ph||0))*s*.01, dir=o.dir||1; g.save(); g.translate(x,y+bob); g.scale(dir,1);
  // a bamboo raft seen a little from above: poles side by side, lashed across at both ends
  const L=s*.5, dp=s*.07; g.fillStyle=rgba(COL.straw,.55); g.beginPath(); g.moveTo(-L,0); g.lineTo(L,-s*.01); g.lineTo(L+dp*.6,-dp); g.lineTo(-L+dp*.6,-dp*.92); g.closePath(); g.fill();
  for(let k=0;k<=6;k++){ const u=k/6; stroke(g,[[-L+dp*.6*u,-dp*.92*u],[L+dp*.6*u,-s*.01-dp*.99*u]],{w:Math.max(.8,s*.006),k:.75,h:1,e:.9,tp:1,seed:k+3}); }
  for(const xx of [-L*.85,L*.85]) stroke(g,[[xx,-s*.005],[xx+dp*.6,-dp*.98]],{w:Math.max(.8,s*.008),k:.85,h:1,e:1,tp:1,seed:9});
  stroke(g,[[-L,0],[L,-s*.01]],{w:Math.max(1,s*.012),k:.85,h:1,e:.9,tp:1,dry:.2,seed:2});
  g.restore(); figCycle(g,'poler',['A','B'],t*.8+(o.ph||0),x+dir*s*.08,y+bob-s*.04,s*.42,dir);
  g.strokeStyle=rgba(K,.22); g.lineWidth=1; for(let k=0;k<3;k++){ g.beginPath(); g.ellipse(x,y+s*.02,s*(.55+k*.08),s*(.03+k*.01),0,0,Math.PI); g.stroke(); } }
// the showcase poem's post-station runners and the old monk
function runner(g,x,y,h,ph,dir,carry){ figCycle(g,carry?'porter2b':'walker2',WK4,ph/6.283*4*.5,x,y,h*1.05,dir); }
function monk(g,x,y,h,t){ figSprite(g,'msit2','lap',x,y,h*1.7,-1); }

// ===== 91: one scale for every scene — figures, animals, buildings and props measured against real-world heights
// For each actor: [size param, its base ('H' or 'W' — which the param is a fraction of), drawn height per unit of param (in H), real height in metres, class]
// classes: 'hum' people · 'ani' animals · 'bld' buildings (can grow a little) · 'prop' furniture and small objects
const SCALEK={
  'fig:scholar':['h','H',.983,1.7,'hum'],'fig:villager':['h','H',.978,1.65,'hum'],'fig:warrior':['h','H',1.217,2.3,'hum'],'fig:general':['h','H',1.217,2.3,'hum'],'fig:child':['h','H',.9,1.1,'hum'],
  'fig:sitter':['h','H',.889,1.0,'hum'],'fig:monk':['h','H',.917,1.0,'hum'],'fig:monkstand':['h','H',1.2,2.0,'hum'],'fig:rider':['h','H',1.167,2.5,'hum'],
  'fig:horse':['h','H',1.039,1.75,'ani'],'fig:sleeper':['h','H',.578,.6,'hum'],'fig:woman':['h','H',1.022,1.62,'hum'],'fig:elder':['h','H',1.028,1.62,'hum'],
  'fig:official':['h','H',1.006,1.75,'hum'],'fig:king':['h','H',.983,1.75,'hum'],'fig:bower':['h','H',.906,1.45,'hum'],'fig:immortal':['h','H',1.078,1.9,'hum'],
  'fig:goddess':['h','H',1.144,1.9,'hum'],'fig:zhaojun':['h','H',1.178,1.9,'hum'],'fig:weaver':['h','H',.994,1.7,'hum'],'fig:wqin':['h','H',.939,1.05,'hum'],
  'fig:quyuan':['h','H',1.067,1.85,'hum'],'fig:zhuge':['h','H',1.0,1.75,'hum'],'fig:diviner':['h','H',.889,1.5,'hum'],'fig:monkhoe':['h','H',.933,1.8,'hum'],
  'fig:nuo':['h','H',.972,1.8,'hum'],'fig:falconer':['h','H',1.0,1.75,'hum'],'fig:archer':['h','H',.978,1.75,'hum'],'fig:pipa':['h','H',1.022,1.62,'hum'],
  'fig:lady':['h','H',1.095,1.85,'hum'],'fig:maid':['h','H',.991,1.6,'hum'],'fig:granny':['h','H',.896,1.42,'hum'],'fig:farmwife':['h','H',.965,1.6,'hum'],
  'fig:mother':['h','H',.957,1.6,'hum'],
  'fig:angler':['h','H',.98,1.65,'hum'],'fig:woodcutter':['h','H',.98,1.65,'hum'],'fig:farmer':['h','H',.98,1.65,'hum'],'fig:peddler':['h','H',.977,1.65,'hum'],'fig:servant':['h','H',.976,1.65,'hum'],
  'fig:youngsch':['h','H',.976,1.7,'hum'],'fig:daoist':['h','H',.993,1.72,'hum'],'fig:drinker':['h','H',.994,1.7,'hum'],'fig:fluter':['h','H',.978,1.7,'hum'],'fig:oldfarmer':['h','H',.9,1.5,'hum'],'fig:schb':['h','H',.999,1.75,'hum'],
  'fig:page':['h','H',.87,1.1,'hum'],'fig:herdboy':['h','H',.87,1.15,'hum'],'fig:toddler':['h','H',.85,.85,'hum'],
  'fig:mourner':['h','H',.98,1.7,'hum'],'fig:mournerw':['h','H',.99,1.6,'hum'],'fig:schweep':['h','H',.98,1.7,'hum'],'fig:sage':['h','H',.99,1.72,'hum'],'fig:schdance':['h','H',1.0,1.75,'hum'],
  'fig:tattered':['h','H',.95,1.65,'hum'],'fig:spademan':['h','H',.98,1.65,'hum'],'fig:sagesit':['h','H',.889,1.0,'hum'],'fig:sandalmaker':['h','H',.889,.95,'hum'],'fig:reaper':['h','H',.8,1.4,'hum'],'fig:ladyweep':['h','H',1.09,1.85,'hum'],'fig:dancer':['h','H',1.023,1.8,'hum'],'fig:girl':['h','H',.859,1.1,'hum'],
  winejar:['ss','H',.955,1.1,'prop'], 'winejar:plain':['ss','H',.439,.7,'prop'], hare:['ss','H',.459,.35,'ani'], fox:['ss','H',.289,.45,'ani'], hen:['ss','H',.207,.4,'ani'],
  pig:['ss','H',.289,.7,'ani'], sheep:['ss','H',.304,.8,'ani'], ox:['h','H',.689,1.5,'ani'], tiger:['h','H',.496,1.0,'ani'], deer:['h','H',1.326,1.7,'ani'], whitedeer:['h','H',1.326,1.7,'ani'],
  egret:['ss','H',.689,1.0,'ani'], goosestand:['ss','H',.511,.7,'ani'], hound:['ss','H',.83,.75,'ani'], donkey:['ss','H',.993,1.5,'ani'], bamboorat:['ss','H',.667,.25,'ani'],
  pheasants:['ss','H',.348,.5,'ani'], chariot:['h','H',.83,2.6,'ani'], turtle:['ss','H',.222,.15,'ani'], mouse:['ss','H',.6,.08,'ani'],
  altar:['ss','H',.789,1.2,'prop'], stall:['ss','H',.474,2.2,'prop'], cage:['ss','H',.919,.7,'prop'], bed:['s','W',1.741,2.3,'prop'], lamp2:['ss','H',1.339,1.5,'prop'],
  bookcase:['ss','H',.911,1.8,'prop'], drum:['ss','H',1.022,1.2,'prop'],
  hut:['s','W',.933,3.5,'bld'], pav:['s','W',1.4,6,'bld'], tower:['s','W',2.2,12,'bld'], temple:['s','W',1.62,8,'bld'], pagoda:['s','W',2.0,20,'bld'], wall:['s','W',2.02,14,'bld'],
  pavilion:['s','W',2.245,6.5,'bld'], gatehouse:['s','W',1.755,6,'bld'], ge:['s','W',4.09,17,'bld'], tomb:['s','W',.911,3,'bld'], stupa:['s','W',2.0,5,'bld'],
  stele:['s','W',1.8,2.6,'prop'], rail:['s','W',.822,1.1,'prop'], well:['s','W',1.2,.9,'prop'], meal:['s','W',1.089,.65,'prop'], screen:['s','W',1.645,1.8,'prop'],
  desk:['s','W',1.578,1.3,'prop'], perch:['s','W',2.78,2.0,'prop'], taihu:['s','W',2.7,2.8,'prop'], stonedrum:['s','W',1.789,.9,'prop'], dais:['s','W',.6,.5,'prop'],
  boulder:['s','W',.656,.8,'prop'], peony:['s','W',1.02,1.0,'prop'], flatbridge:['s','W',.756,1.6,'prop'], silkrack:['s','W',1.94,2.0,'prop'], brushheap:['s','W',1.07,.7,'prop'],
  mistnet:['s','W',1.59,2.5,'prop'], bells:['s','W',1.5,2.2,'prop'],
  cavalry:['h','H',1.2,2.5,'hum'], army:['h','H',1.07,1.8,'hum'] };
function scaleKey(ty,o){ if(ty==='fig') return 'fig:'+(o.k||'scholar'); if(ty==='winejar'&&o.plain) return 'winejar:plain'; return ty; }
const med=a=>{ const b=a.slice().sort((x,y)=>x-y); return b.length?b[b.length>>1]:0; };
const lowmed=a=>{ const b=a.slice().sort((x,y)=>x-y); return b.length?b[(b.length-1)>>1]:0; };
// people carried by other actors: the man in a boat, the crew of a junk, haulers, a torch-bearer, the mourners at a hearse
// [size param, drawn height of the person per unit param (in H), the person's real height]
function carrierKey(ty,o){
  if(ty==='boat'){ const f=o.fig; if(f==='none'||f==='sleeper') return null; if(f==='rower') return ['s',.545,1.65]; return ['s',.34,1.0]; }
  if(ty==='junk'){ if(o.stand) return ['s',.487,1.7]; if(o.watch||o.drum) return ['s',.46,1.65]; if(o.poet||o.listen||o.qin) return ['s',.29,1.0]; return null; }
  if(ty==='haulers') return ['h',.98,1.6];
  if(ty==='torch'&&o.bearer) return ['bearer',.978,1.65];
  if(ty==='hearse') return ['ss',.98,1.7];
  return null; }
function normScale(sp,L,W,H){ if(sp.noscale) return; const acts=sp.a||[], room=sp.s==='room', hz=room?.4:(sp.hz??.5), tol=room?1.0:1.12;
  // sizes given as a fraction of the height are drawn as if the frame were 16:9, so a narrower frame (a phone's 4:3) keeps every
  // person, animal and prop in the same proportion to the buildings, trees and boats, whose sizes are fractions of the width
  const asp=Math.min(1,(W/H)/(16/9));
  const Y=(o)=>{ let x=Array.isArray(o.x)?o.x[0]:(o.x??.5); x*=W; const y=o.y==='g'?(L.ground?L.ground(x):H*.9):o.y==='r'?(L.ridge?L.ridge(x):H*.6):(Array.isArray(o.y)?o.y[0]:(o.y??.8))*H; return y/H+(o.y==='g'?Math.max(0,o.dy||0):(o.dy||0)); }; // standing on a rock or a deck above the bank: as near as the bank
  const f=y=>Math.max(.15,Math.min(1.1,(y-hz)/(1-hz)));
  const items=[]; for(const [ty,o] of acts){ if(o.noscale) continue; let pn,fac,real,cls; const k=SCALEK[scaleKey(ty,o)];
    if(k){ [pn,,fac,real,cls]=k; } else { const c=carrierKey(ty,o); if(!c) continue; [pn,fac,real]=c; cls='hum'; }
    if(o['_'+pn]===undefined){ if(o[pn]===undefined) continue; o['_'+pn]=o[pn]; } const p0=o['_'+pn]; // always start from the authored size
    if(Array.isArray(p0)){ o[pn]=p0; continue; } const byH=k?k[1]==='H':pn!=='s', p=p0*(byH?asp:1); o[pn]=p;
    const y=Y(o), scr=fac*p0, ppm=scr/real/f(y); items.push({ty,o,pn,p0:p,cls,real,scr,fac,y,ppm,sky:o.z==='sky'||!!o.ghost,deep:y>hz+.06,carrier:!k}); }
  const hum=items.filter(e=>e.cls==='hum'), live=hum.filter(e=>!e.sky), ani=items.filter(e=>e.cls==='ani'), anc=items.filter(e=>(e.cls==='bld'||e.cls==='prop')&&!e.sky);
  const aPPM=anc.map(e=>e.ppm); if(room) aPPM.push(.72/4.0/f(.8));
  let hPPM=hum.length?med(hum.map(e=>e.ppm)):0;
  if(hum.length&&aPPM.length){ const T=med(aPPM), R=hPPM/T/tol;
    for(const e of hum){ const r=e.ppm/T/tol; if(r>1){ const k=Math.max(.42,Math.pow(r,-.7)); e.o[e.pn]=e.p0*k; e.ppm*=k; } }
    if(R>1){ const gk=Math.pow(R,.3); for(const e of anc) if(e.cls==='bld'){ const fit=Math.max(1,(e.y-.04)/e.scr); e.o[e.pn]=e.p0*Math.min(gk,fit); } } }
  // everyone in one scene drawn to one scale (standing, kneeling, in a boat, pulling a rope): taking the smaller middle
  // figure as the measure, nobody may be more than a little larger than it; a deliberately distant or tiny figure is left alone
  if(live.length>1){ const ref=live.filter(e=>e.deep), m=lowmed((ref.length?ref:live).map(e=>e.ppm));
    for(const e of live){ const r=e.ppm/m; if(r>1.1){ const k=Math.max(.42,1.06/r); e.o[e.pn]*=k; e.ppm*=k; } else if(r<.8&&e.deep){ const k=Math.min(1.5,.9/r); e.o[e.pn]*=k; e.ppm*=k; } } }
  hPPM=live.length?med(live.map(e=>e.ppm)):hum.length?med(hum.map(e=>e.ppm)):0;
  if(hPPM){ // animals and small props kept in proportion to the people; small things may be drawn a little large, as painters do
    for(const e of ani){ const lim=e.real<.6?2.0:1.2, r=e.ppm/hPPM; if(r>lim){ const k=Math.max(.4,lim/r); e.o[e.pn]=e.o[e.pn]*k; } }
    for(const e of anc) if(e.cls==='prop'){ const r=e.ppm/hPPM, lim=e.real<1?1.6:1.3; if(r>lim){ const k=Math.max(.45,lim/r); e.o[e.pn]=e.p0*k; } } }
  // a person beside a horse, an ox or a deer at the same depth is not drawn half again as large as the animal
  for(const e of live){ if(e.carrier) continue; for(const a of ani){ if(a.sky||a.real<1||Math.abs(a.y-e.y)>.06) continue; const pe=e.fac*e.o[e.pn]/e.real, pa=a.fac*a.o[a.pn]/a.real, r=pe/pa;
    if(r>1.25){ const k=Math.max(.55,1.25/r); e.o[e.pn]*=k; } } }
  depthCap(sp,L,W,H,items,hz,asp);
  sp._hum=live.map(e=>[e.o.k||e.ty,+(e.ppm).toFixed(3),+e.y.toFixed(2)]);
}
// the armoured general: the warrior drawing (SCALEK already sizes 'general' like 'warrior')
XFIG.general=(g,c)=>warrior(g,c.x,c.y,c.h,c.t,Object.assign({},c.o,{dir:c.dir}));
// ---- depth: people and animals up on the hills, out on the water or over on the far shore are drawn at the size their distance
// gives them, as on a ground plane seen from the near bank. Only those on the near ground (y:'g', the bank, a room's floor), or
// standing on something that is itself on the near ground or afloat (a rock, a terrace, a boat), keep the size their scene gives them.
const DEPTH_SUP={rock:1,terrace:1,boulder:1,bluff:1,knoll:1,sandbar:1,perch:1,dais:1,taihu:1,bridge:1,flatbridge:1,logbridge:1,plankway:1,boat:1,junk:1,raft:1,dragonboat:1,cloudS:1,stonescreen:1,pav:1,pavilion:1,tower:1,temple:1,ge:1,gatehouse:1,wall:1};
function depthCap(sp,L,W,H,items,hz,asp=1){ if(sp.nodepth) return; const S=sp.s; if(S==='room'||S==='sky'||S==='mist') return;
  const acts=sp.a||[], wl=L.water?L.water/H:null, hzE=wl??(S==='valley'||S==='field'?.5:.56), NEAR=.11, gAt=x=>L.ground?L.ground(x)/H:.93, X=o=>Array.isArray(o.x)?o.x[0]:(o.x??.5);
  const sups=acts.filter(([ty,o])=>DEPTH_SUP[ty]&&!o.ghost&&o.z!=='sky').map(([ty,o])=>{ const x=X(o), hw=o.s!=null&&!Array.isArray(o.s)?o.s*W*.5:o.ss!=null&&!Array.isArray(o.ss)?o.ss*H*.6:W*.06,
    afloat=ty==='boat'||ty==='junk'||ty==='raft'||ty==='dragonboat', y=o.y==='g'?gAt(x*W):typeof o.y==='number'?o.y+(o.dy||0):null; return {x:x*W,hw,near:afloat||o.y==='g'||(y!=null&&y>=gAt(x*W)-.03)}; }).filter(s=>s.near);
  // the same measure for the stele, the hut or the ox beside them, so the people stay in proportion to what stands with them;
  // never so small that a person can no longer be read (a standing man about a twentieth of the picture's height)
  for(const e of items){ if(e.o.z==='sky'||e.carrier||e.o.y==='g'||e.o.near) continue;
    const x=X(e.o)*W, g=gAt(x), foot=e.y; if(foot>=g-.03) continue;
    if(e.cls==='hum'&&sups.some(s=>Math.abs(s.x-x)<s.hw)) continue;
    const byH=e.carrier?e.pn!=='s':SCALEK[scaleKey(e.ty,e.o)][1]==='H', fd=Math.max(.15,Math.min(1,(foot-hzE)/Math.max(.1,g-hzE))), cap=Math.max(.032,e.cls==='hum'?.05/e.real:e.cls==='ani'?.035/e.real:0,NEAR*fd)*(byH?asp:1), ppm=e.fac*e.o[e.pn]/e.real;
    if(ppm>cap) e.o[e.pn]*=cap/ppm; }
  // boats too: a junk out by the far shore is small, a big one belongs low in the frame, near us
  const carried=new Set(items.filter(e=>e.carrier).map(e=>e.o));
  for(const [ty,o] of acts){ if(!(ty==='boat'||ty==='junk'||ty==='raft'||ty==='dragonboat')||o.z==='sky'||o.ghost||o.noscale||o.near||o.s==null||Array.isArray(o.s)) continue;
    if(o._s===undefined) o._s=o.s; if(!carried.has(o)) o.s=o._s;
    const x=X(o)*W, g=gAt(x), foot=(Array.isArray(o.y)?o.y[0]:typeof o.y==='number'?o.y:g)+(o.dy||0); if(foot>=g-.03) continue;
    const fd=Math.max(.08,Math.min(1,(foot-hzE)/Math.max(.1,g-hzE))), smax=.45*fd+.03; if(o.s>smax) o.s=smax; } }

// ===== 92: women and girls of every station — a court lady with a fan, a maid with a tray, an old woman with a stick,
// a farm wife with her basket, a dancer with long sleeves, a mother with her baby, a little girl with twin buns
// hairstyles (head frame: face toward +x, crown at y≈-66; drawn by headItems when o.woman and o.hair are set)
const WHAIR={
  // twin buns tied with red cords (a maid or a young girl), a fringe over the brow
  buns:(TP,ink,o)=>{ const it=[], b1=[[-44,-48],[-66,-70],[-64,-102],[-40,-114],[-20,-98],[-22,-70]], b2=[[-6,-64],[-4,-98],[16,-114],[38,-106],[42,-80],[24,-62]], nape=[[-40,-10],[-54,4],[-52,26],[-36,30],[-28,14]];
    for(const B of [nape,b1,b2]) it.push(['o',cr(TP(B),true),1],['f',cr(TP(B),true),.84,K,2],['s',cr(TP(B),true),1.6,ink,'l']);
    it.push(['s',cr(TP([[-58,-92],[-44,-104],[-30,-100]]))+' '+cr(TP([[4,-96],[18,-106],[32,-100]])),1,.5,'w',1]);
    it.push(['f',ribbon(TP([[-50,-62],[-66,-48],[-78,-24],[-82,4]]),8,3,4),.75,COL.verm,1],['f',ribbon(TP([[-46,-60],[-58,-36],[-62,-8]]),7,3,4),.65,COL.verm,1],['f',cr(TP([[-54,-70],[-40,-60],[-48,-52],[-58,-58]]),true),.8,COL.verm,1]);
    it.push(['f',cr(TP([[-4,-70],[10,-62],[26,-68],[22,-58],[4,-56]]),true),.8,COL.verm,1]);
    it.push(['s',cr(TP([[30,-46],[38,-32]]))+' '+cr(TP([[22,-48],[30,-30]]))+' '+cr(TP([[14,-48],[20,-32]])),1.6,ink,'l']);
    return it; },
  // a tall chignon leaning forward, side locks swelling over the ears, a gold comb, long pins, a swaying ornament and a peony
  tall:(TP,ink,o)=>{ const it=[], knot=[[-36,-54],[-58,-96],[-58,-150],[-38,-200],[-8,-224],[18,-212],[22,-180],[4,-142],[4,-102],[16,-64]],
      bin=[[-22,-30],[-44,-22],[-58,4],[-54,34],[-36,42],[-24,20]], nape=[[-40,-10],[-60,10],[-62,40],[-40,52],[-24,30]];
    for(const B of [nape,bin,knot]) it.push(['o',cr(TP(B),true),1],['f',cr(TP(B),true),.85,K,2],['s',cr(TP(B),true),1.6,ink,'l']);
    it.push(['s',cr(TP([[-46,-96],[-44,-150],[-24,-198]]))+' '+cr(TP([[-16,-82],[-18,-140],[-2,-196]]))+' '+cr(TP([[-46,-4],[-46,24]])),1.1,.5,'w',1]);
    const comb=[[-6,-60],[6,-84],[30,-86],[42,-70],[32,-58],[14,-66]];
    it.push(['o',cr(TP(comb),true),1],['f',cr(TP(comb),true),.75,COL.ochre,1],['s',cr(TP(comb),true),1.4,ink,'i'],['s',cr(TP([[10,-70],[14,-78]]))+' '+cr(TP([[20,-70],[22,-80]]))+' '+cr(TP([[30,-68],[32,-78]])),1,ink*.6,'i',1]);
    it.push(['s',cr(TP([[-86,-142],[52,-176]])),2.4,ink*.9,'i'],['s',cr(TP([[-78,-98],[42,-122]])),2,ink*.85,'i']);
    it.push(['s',cr(TP([[52,-176],[58,-150],[56,-120]]))+' '+cr(TP([[52,-176],[46,-148],[44,-126]])),1,ink*.7,'i',1]);
    for(const [bx,by,cc] of [[58,-150,COL.teal],[56,-120,COL.verm],[46,-148,COL.ochre],[44,-126,COL.teal]]) it.push(['f',cr(TP([[bx-5,by-4],[bx+4,by-6],[bx+6,by+3],[bx-3,by+6]]),true),.85,cc,1]);
    if(o.flower!==0){ const r=mulberry(77); for(let k=0;k<6;k++){ const a=k*1.05+.3, cx=-58+Math.cos(a)*13, cy=-168+Math.sin(a)*11, pe=[];
        for(let j=0;j<5;j++){ const b=a-1+j*.5, rr=11+r()*5; pe.push([cx+Math.cos(b)*rr,cy+Math.sin(b)*rr]); } pe.push([-58,-168]);
        it.push(['f',cr(TP(pe),true),.6,COL.verm,1],['s',cr(TP(pe.slice(0,5))),.9,ink*.6,'i',1]); }
      it.push(['f',cr(TP([[-62,-172],[-54,-174],[-52,-164],[-60,-162]]),true),.8,COL.ochre,1],['f',ribbon(TP([[-70,-156],[-90,-150],[-104,-138]]),9,2,4),.7,[96,128,90],1]); }
    return it; },
  // an old woman's thin grey hair drawn back to a low knot with a single pin; a crease at the cheek
  low:(TP,ink,o)=>{ const it=[], bun=[[-38,-28],[-62,-32],[-78,-12],[-72,14],[-50,18],[-34,0]];
    it.push(['o',cr(TP(bun),true),1],['f',cr(TP(bun),true),.42,K,2],['s',cr(TP(bun),true),1.6,ink*.85,'l'],['s',cr(TP([[-58,-24],[-68,-6],[-56,10]]))+' '+cr(TP([[-46,-22],[-54,-2]])),1,ink*.55,'l',1]);
    it.push(['s',cr(TP([[-90,-22],[-28,-4]])),2.2,ink*.9,'i'],['s',cr(TP([[26,-50],[-6,-60],[-36,-46]]))+' '+cr(TP([[14,-42],[-14,-50],[-38,-30]])),1,ink*.55,'l',1]);
    it.push(['s',cr(TP([[4,22],[12,36],[26,44]]))+' '+cr(TP([[18,-30],[30,-28]])),1.2,ink*.45,'i',1]);
    return it; },
  // a farm wife's head cloth, knotted at the back with two short ends
  kerchief:(TP,ink,o)=>{ const it=[], col=o.kc||COL.indigo, cl=[[36,-44],[34,-66],[12,-86],[-22,-86],[-50,-68],[-62,-34],[-54,-4],[-40,-8],[-34,-30],[-12,-48],[14,-56]], kn=[[-54,-52],[-72,-58],[-80,-40],[-68,-28],[-54,-34]];
    it.push(['o',cr(TP(cl),true),1],['f',cr(TP(cl),true),.55,col,2],['s',cr(TP(cl.slice(0,7))),2.6,ink,'i'],['s',cr(TP(cl.slice(6))),1.6,ink*.8,'i',1]);
    it.push(['s',cr(TP([[22,-74],[-4,-68],[-30,-52]]))+' '+cr(TP([[-8,-84],[-30,-72],[-48,-46]]))+' '+cr(TP([[30,-58],[8,-62]])),1.4,ink*.6,'l',1]);
    it.push(['f',ribbon(TP([[-70,-40],[-90,-24],[-102,2]]),14,5,4),.6,col,2],['f',ribbon(TP([[-68,-34],[-80,-6],[-84,22]]),12,4,4),.55,col,2],['s',cr(TP([[-70,-40],[-90,-24],[-102,2]]))+' '+cr(TP([[-68,-34],[-80,-6],[-84,22]])),1.2,ink*.7,'l',1]);
    it.push(['o',cr(TP(kn),true),1],['f',cr(TP(kn),true),.62,col,2],['s',cr(TP(kn),true),1.6,ink,'i']);
    it.push(['s',cr(TP([[34,-44],[26,-40],[14,-42]])),2,ink,'l']);
    return it; },
  // a dancer's hair swept up into one great loop behind and a small one in front, flowers at the base
  fly:(TP,ink,o)=>{ const it=[], nape=[[-40,-10],[-58,8],[-58,36],[-40,46],[-26,26]];
    const A=TP([[-36,-60],[-66,-118],[-110,-146],[-128,-118],[-96,-88],[-50,-58]]), B=TP([[-6,-66],[0,-110],[26,-130],[42,-108],[22,-68]]);
    it.push(['o',cr(TP(nape),true),1],['f',cr(TP(nape),true),.84,K,2],['s',cr(TP(nape),true),1.6,ink,'l']);
    for(const [Q,w] of [[A,24],[B,20]]){ const rb=ribbon(Q,w,w*.7,5); it.push(['o',rb,1],['f',rb,.85,K,2],['s',rb,1.4,ink,'l'],['s',cr(Q),1,.5,'w',1]); }
    it.push(['s',cr(TP([[-90,-74],[40,-102]])),2.2,ink*.9,'i']);
    for(const [fx,fy,cc] of [[-40,-70,COL.verm],[-22,-74,[214,170,176]],[-56,-66,COL.ochre]]) it.push(['f',cr(TP([[fx-8,fy-6],[fx+2,fy-10],[fx+9,fy-2],[fx+4,fy+7],[fx-6,fy+6]]),true),.8,cc,1],['s',cr(TP([[fx-8,fy-6],[fx+2,fy-10],[fx+9,fy-2],[fx+4,fy+7]])),.9,ink*.6,'i',1]);
    return it; }
};
const wP=(P,o)=>personItems(P,Object.assign({woman:1,young:1,hs:.98,tone:.06,waist:.5,bag:120},o));
const bobP=(P,dy)=>{ const q={}; for(const k in P) q[k]=Array.isArray(P[k])&&typeof P[k][0]==='number'?[P[k][0],P[k][1]+dy]:P[k]; return q; };
// a pose's upper body set on the legs of a walking frame
function onWalk(up,k,keep){ const W=RIG[k], dy=W.H[1]+494, q=Object.assign({},W); for(const n of keep) if(up[n]!==undefined) q[n]=Array.isArray(up[n])&&typeof up[n][0]==='number'?[up[n][0],up[n][1]+dy]:up[n]; return q; }
const UPPER=['head','tilt','N','shN','shF','elN','wrN','elF','wrF','handN','handF'];
function womanFig(name,make,poses,col,walk){ const keys={}; for(const k in poses) keys[k]=paintFig(make(poses[k],k),col);
  if(walk) for(const k of ['walkA','walkB','walkC','walkD']) keys[k]=paintFig(make(onWalk(walk,k,UPPER),k),col);
  defFig(name,keys); const first=Object.keys(poses)[0];
  XFIG[name]=(g,c)=>{ const {o,t,x,y,h,dir}=c; if(c.walking&&walk) figCycle(g,name,['walkA','walkB','walkC','walkD'],c.ph/6.283*4*(o.pace||.8),x,y,h,dir); else figSprite(g,name,o.pose||first,x+Math.sin(t*1.2+(o.ph||0))*h*.004,y,h,dir); }; }

// ---- costume pieces
// in the spine frame of a figure: f = forward, u = up along the spine
function spineB(P){ const ax=v_nrm(v_sub(P.N,P.H)), fw=[-ax[1],ax[0]]; return (p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u]; }
// a short padded jacket over the skirt, closing at the side, with a darker border
function padJacketItems(P,o){ const ink=o.ink??.9, col=o.jc||COL.sienna, B=spineB(P), W=v_lerp(P.H,P.N,.42), ch=v_lerp(P.H,P.N,.74), dn=o.drop??-110;
  const front=[B(P.N,30,-4),B(ch,62),B(W,62),B(P.H,70,dn*.5),B(P.H,74,dn)], back=[B(P.N,-10,-4),v_add(P.shN,[-34,30]),B(W,-56),B(P.H,-66,dn*.5),B(P.H,-72,dn-6)];
  const hem=[front[4],B(P.H,30,dn-14),B(P.H,-20,dn-8),back[4]], sh=[...front,...hem.slice(1,3),...back.slice().reverse()];
  return [['o',cr(sh,true),1],['f',cr(sh,true),.4,col,3],['s',cr(front),3.4,ink,'l'],['s',cr(back),3.6,ink,'n'],['s',cr(hem),3,ink,'l'],
    ['f',ribbon([B(P.N,30,-4),B(ch,40),B(W,48,-20),B(P.H,56,dn+4)],16,14,4),.55,o.jb||K,3],['s',cr([B(P.N,16,-2),B(ch,30),B(W,40,-20),B(P.H,50,dn+4)]),2.2,ink,'i'],
    ['s',cr([B(W,-30,10),B(P.H,-36,dn*.6),B(P.H,-40,dn+4)])+' '+cr([B(ch,10),B(W,14),B(P.H,10,dn*.7)]),2,ink*.55,'l',1]]; }
// a working apron tied at the waist, falling to the knee
function apronItems(P,o){ const ink=o.ink??.9, col=o.ac||COL.indigo, B=spineB(P), W=v_lerp(P.H,P.N,.5), kF=P.knN[0]>P.knF[0]?P.knN:P.knF;
  const top=[B(W,-26,4),B(W,22,8),B(W,60,4)], bot=[[kF[0]+70,kF[1]+30],[kF[0]+20,kF[1]+44],[kF[0]-40,kF[1]+36]], sh=[top[0],top[1],top[2],B(P.H,74,-40),bot[0],bot[1],bot[2],B(P.H,-36,-60)];
  return [['o',cr(sh,true),1],['f',cr(sh,true),.5,col,3],['s',cr([top[2],B(P.H,74,-40),bot[0]]),3,ink,'l'],['s',cr([top[0],B(P.H,-36,-60),bot[2]]),2.6,ink*.85,'l'],['s',cr(bot),2.8,ink,'l'],
    ['s',cr([B(W,10,0),B(P.H,20,-60),[kF[0]+10,kF[1]+40]])+' '+cr([B(W,40,0),B(P.H,50,-70),[kF[0]+44,kF[1]+38]]),1.8,ink*.55,'l',1],
    ['s',cr([B(W,-30,4),B(W,-64,2),B(W,-96,-40),B(W,-90,-110)]),3,ink*.8,'l'],['f',ribbon([B(W,-60,2),B(W,-92,-30),B(W,-100,-100)],10,6,4),.5,col,3]]; }
// a woven bamboo basket hanging from the crook of the arm; mulberry leaves heaped inside
function basketItems(at_,o={}){ const ink=.9, s=o.s||1, P_=(x,y)=>[at_[0]+x*s,at_[1]+y*s], TP=a=>a.map(p=>P_(p[0],p[1])), it=[];
  const rim=[[-56,62],[-20,52],[24,52],[58,60],[30,72],[-24,74]], body=[[-58,62],[-54,110],[-38,150],[0,162],[40,150],[54,108],[58,60],[24,74],[-26,76]];
  if(o.leaves!==0){ for(const [lx,ly,a] of [[-30,50,-.6],[-6,42,.1],[22,46,.6],[8,54,-.2]]){ const L=[[0,0],[10,-14],[6,-30],[-6,-30],[-10,-14]].map(p=>v_rot(p,a)).map(p=>[lx+p[0],ly+p[1]]); it.push(['f',cr(TP(L),true),.6,[96,128,90],2],['s',cr(TP(L),true),1,ink*.6,'i',1]); } }
  it.push(['o',cr(TP(body),true),1],['f',cr(TP(body),true),.5,COL.straw,2],['s',cr(TP(body.slice(0,7))),2.6,ink,'l'],['s',cr(TP(rim),true),2.2,ink,'i']);
  let wv=''; for(let k=1;k<5;k++){ const y=72+k*18; wv+=cr(TP([[-56+k*2,y],[-20,y+8],[20,y+8],[54-k*2,y]]))+' '; } it.push(['s',wv,1.2,ink*.55,'i',1]);
  let rb=''; for(let k=-3;k<=3;k++) rb+=cr(TP([[k*16,76],[k*14,120],[k*10,158]]))+' '; it.push(['s',rb,1,ink*.45,'i',1]);
  it.push(['s',cr(TP([[-48,62],[-44,10],[-14,-22],[16,-22],[44,8],[50,60]])),3.4,ink,'l'],['s',cr(TP([[-40,60],[-38,14],[-12,-14],[14,-14],[38,12],[42,58]])),1.4,ink*.5,'l',1]);
  return it; }
// a round silk fan, not quite round, painted with a spray of plum; a bamboo handle with a tassel
function fanItems(h,o={}){ const ink=.9, it=[], r=mulberry(o.seed||5), c=[h[0]+44,h[1]-58], pts=[];
  for(let k=0;k<14;k++){ const a=k/14*6.283, rx=50+(r()-.5)*4, ry=(Math.sin(a)>0?50:58)+(r()-.5)*4; pts.push([c[0]+Math.cos(a)*rx,c[1]+Math.sin(a)*ry]); }
  it.push(['o',cr(pts,true),1],['f',cr(pts,true),.85,[236,226,200],1],['s',cr(pts,true),2,ink,'i'],['s',cr(pts.map(p=>v_lerp(p,c,.12)),true),1,ink*.4,'i',1]);
  it.push(['s',cr([[c[0]-38,c[1]+30],[c[0]-10,c[1]+4],[c[0]+10,c[1]-20],[c[0]+28,c[1]-34]])+' '+cr([[c[0]-4,c[1]-2],[c[0]+20,c[1]+6]]),1.6,ink*.8,'n']);
  for(const [dx,dy] of [[12,-22],[24,-36],[22,4],[-14,8]]) it.push(['f',cr([[c[0]+dx-4,c[1]+dy-3],[c[0]+dx+3,c[1]+dy-5],[c[0]+dx+5,c[1]+dy+2],[c[0]+dx-2,c[1]+dy+5]],true),.8,COL.verm,1]);
  it.push(['s',cr([[h[0]+4,h[1]+30],[h[0]+12,h[1]-20],[c[0],c[1]+56]]),4,ink,'n'],['s',cr([[h[0]+4,h[1]+30],[h[0]-2,h[1]+70],[h[0]+6,h[1]+110]])+' '+cr([[h[0]+4,h[1]+30],[h[0]+10,h[1]+80],[h[0]+16,h[1]+104]]),1.6,ink*.7,'l'],['f',cr([[h[0],h[1]+28],[h[0]+10,h[1]+28],[h[0]+9,h[1]+40],[h[0]+1,h[1]+40]],true),.8,COL.verm,1]);
  return it; }
// a long train trailing on the ground behind a court lady's skirt
function trainItems(o={}){ const ink=.9, L=o.L||1, top=[[-50,-240],[-90,-120],[-170,-50],[-280,-18],[-360*L,-10]], bot=[[-360*L,-10],[-330*L,-2],[-220,0],[-110,0],[-40,-10]];
  const sh=[...top,...bot.slice(1)];
  return [['o',cr(sh,true),1],['f',cr(sh,true),.1],['s',cr(top),3.4,ink,'l'],['s',cr(bot),3,ink,'l'],['s',cr([[-80,-100],[-170,-30],[-280,-8]])+' '+cr([[-60,-160],[-130,-50],[-220,-12]]),2,ink*.55,'l',1]]; }
// a lacquer tray with a celadon ewer and two cups
function trayItems(y0,x0,x1){ const ink=.9, it=[], m=(x0+x1)/2;
  const top=[[x0+10,y0-10],[x1-8,y0-10],[x1+6,y0+2],[x0-4,y0+2]], lip=[[x0-4,y0+2],[x1+6,y0+2],[x1+2,y0+16],[x0,y0+16]];
  const e=(x,y)=>[m-20+x,y0-6+y], ew=[[-22,0],[-30,-24],[-26,-48],[-10,-60],[-8,-80],[8,-80],[10,-60],[24,-48],[30,-24],[22,0]].map(p=>e(p[0],p[1]));
  it.push(['f',cr(ew,true),.62,[150,178,156],2],['s',cr(ew,true),2.2,ink,'i'],['s',cr([e(26,-40),e(40,-54),e(52,-74),e(56,-76)]),4,ink,'n'],['s',cr([e(-26,-60),e(-46,-52),e(-46,-28),e(-28,-18)]),3,ink,'l'],
    ['f',cr([e(-10,-80),e(-4,-90),e(4,-90),e(10,-80)],true),.7,[150,178,156],2],['s',cr([e(-14,-80),e(14,-80)]),2,ink,'i'],['s',cr([e(-18,-30),e(-12,-50)]),1.4,.5,'w',1]);
  for(const cx of [m+34,m+62]){ const cu=[[cx-12,y0-6],[cx-16,y0-24],[cx+16,y0-24],[cx+12,y0-6]]; it.push(['f',cr(cu,true),.3,[236,226,200],1],['s',cr(cu,true),1.8,ink,'i']); }
  it.push(['o',cr(top,true),1],['f',cr(top,true),.6,COL.verm,2],['f',cr(lip,true),.7,[120,40,30],2],['s',cr([...top,top[0]]),1.8,ink,'i'],['s',cr(lip.slice(1)),2,ink,'i']);
  // what stands on the tray is drawn over it
  return [...it.slice(-5),...it.slice(0,-5)]; }
// a baby swaddled in red, held across the chest; a sleeping face and a little cap
function babyItems(o={}){ const ink=.9, dx=o.dx||0, dy=o.dy||0, T=a=>a.map(p=>[p[0]+dx,p[1]+dy]);
  const bund=T([[20,-640],[28,-690],[66,-732],[118,-760],[160,-764],[180,-740],[164,-702],[112,-664],[60,-640]]), face=T([[138,-752],[150,-772],[170,-770],[178,-750],[164,-736],[144,-738]]), cap=T([[136,-756],[146,-784],[172,-786],[182,-764],[170,-770],[150,-772]]);
  return [['o',cr(bund,true),1],['f',cr(bund,true),.55,COL.verm,3],['s',cr(bund,true),2.4,ink,'l'],['s',cr(T([[40,-650],[90,-700],[130,-730]]))+' '+cr(T([[60,-646],[110,-690],[150,-716]])),1.6,ink*.55,'l',1],
    ['f',cr(T([[100,-668],[118,-700],[144,-724],[150,-712],[124,-688]]),true),.6,COL.ochre,2],
    ['o',cr(face,true),1],['f',cr(face,true),.06,OCH,2],['s',cr(face.slice(1,5)),1.6,ink,'i'],['s',cr(T([[160,-756],[168,-754]])),1.2,ink*.8,'i',1],
    ['o',cr(cap,true),1],['f',cr(cap,true),.6,COL.indigo,2],['s',cr(cap,true),1.4,ink,'i']]; }

// ---- poses
RIG.wFan=Object.assign({},RIG.wStand,{head:[36,-860],tilt:.06,elN:[-12,-630],wrN:[70,-664],handN:'fist'});
RIG.wTray=Object.assign({},RIG.wStand,{head:[40,-858],tilt:.2,elN:[30,-644],wrN:[128,-652],elF:[100,-654],wrF:[156,-662],handN:'hidden',handF:'hidden'});
RIG.wBasket=Object.assign({},RIG.wStand,{head:[36,-862],tilt:.06,elN:[-26,-612],wrN:[66,-600],handN:'open',elF:[72,-630],wrF:[84,-570]});
RIG.wPick=Object.assign({},RIG.wStand,{head:[30,-870],tilt:-.32,elN:[50,-770],wrN:[110,-900],handN:'open',elF:[66,-640],wrF:[96,-596],handF:'hidden'});
RIG.wHold=Object.assign({},RIG.wStand,{head:[42,-856],tilt:.32,elN:[-16,-640],wrN:[86,-688],handN:'hidden',elF:[84,-652],wrF:[124,-714],handF:'hidden'});
RIG.gStand=Object.assign({},RIG.stand,{head:[66,-812],tilt:.3,N:[44,-748],shN:[-8,-722],shF:[80,-726],H:[0,-480],elN:[56,-588],wrN:[140,-606],handN:'fist',elF:[100,-606],wrF:[134,-586],handF:'hidden'});
const DANCE=(o)=>Object.assign({},RIG.wStand,{knN:[24,-270],anN:[66,-40],toeN:[124,-12],knF:[-12,-266],anF:[-40,-44],toeF:[8,-10],sway:28},o);
RIG.danceA=DANCE({head:[22,-870],tilt:-.22,N:[8,-796],shN:[-40,-764],shF:[44,-768],elN:[46,-852],wrN:[104,-952],handN:'hidden',elF:[-6,-690],wrF:[-86,-640],handF:'hidden'});
RIG.danceB=DANCE({head:[40,-862],tilt:.2,N:[18,-794],shN:[-34,-762],shF:[54,-766],elN:[30,-640],wrN:[136,-600],handN:'hidden',elF:[86,-860],wrF:[50,-980],handF:'hidden',sway:-24});
// the water sleeves: long silk flung from the cuffs
function waterSleeve(w,path,ink){ const pts=[w,...path.map(p=>[w[0]+p[0],w[1]+p[1]])], rb=ribbon(pts,46,26,5);
  return [['o',rb,1],['f',rb,.9,[240,234,222],1],['f',rb,.12,[214,170,176],1],['s',rb,1.8,ink,'l'],['s',cr(pts.slice(1).map((p,i)=>[p[0]+(i%2?6:-6),p[1]])),1.2,ink*.45,'l',1]]; }

// ---- the figures
womanFig('lady',(P,k)=>{ const fan=k==='fan'||P.handN==='fist', tr=trainItems({L:k.startsWith('walk')?.8:1}), it=wP(P,{hair:'tall',bag:190,tone:.07,sash:COL.ochre});
    const out=[...tr,...it,...shawlItems(P,COL.teal)]; if(fan) out.push(...fanItems(v_add(P.wrN,[14,-8]))); return out; },
  {fan:RIG.wFan,stand:RIG.wStand},[178,104,100],RIG.wFan);
womanFig('maid',(P,k)=>{ const it=wP(P,{hair:'buns',bag:70,tone:.07,sash:COL.verm,over:Q=>apronItems(Q,{ac:[236,226,200]})}); if(P.wrN[0]>110) it.push(...trayItems(P.wrN[1]-14,P.wrN[0]-50,P.wrN[0]+100)); return it; },
  {tray:RIG.wTray,stand:RIG.wStand},[130,150,124],RIG.wTray);
womanFig('granny',(P,k)=>{ const st=[[P.wrN[0]+6,P.wrN[1]-54],[P.wrN[0]+48,0]]; const it=wP(P,{hair:'low',grey:1,young:0,hs:1.0,tone:.1,waist:.42,bag:100,staff:st,over:Q=>padJacketItems(Q,{jc:COL.sienna,jb:K})});
    it.push(['s',cr([st[0],v_add(st[0],[-10,-30]),v_add(st[0],[10,-46]),v_add(st[0],[24,-26])]),7,.9,'n']); return it; },
  {stand:RIG.gStand},COL.grey,RIG.gStand);
XFIG.granny=((f)=>(g,c)=>f(g,Object.assign({},c,{o:Object.assign({pace:.45},c.o)})))(XFIG.granny);
womanFig('farmwife',(P,k)=>{ const pick=P.wrN[1]<-800, it=wP(P,{hair:'kerchief',young:0,hs:1.0,tone:.08,bag:64,waist:.46,sash:COL.indigo,over:Q=>apronItems(Q,{ac:COL.indigo})});
    if(pick) return [...basketItems(v_add(P.wrF,[10,10]),{s:.9}),...it];
    return [...it,...basketItems(v_add(v_lerp(P.elN,P.wrN,.4),[0,-6]))]; },
  {stand:RIG.wBasket,pick:RIG.wPick},[150,140,120],RIG.wBasket);
womanFig('mother',(P,k)=>{ const it=wP(P,{hair:'kerchief',kc:[176,120,100],tone:.07,bag:110,over:Q=>babyItems({dx:Q.wrN[0]-86,dy:Q.wrN[1]+688})}); return [...it,...shawlItems(P,[176,120,100])]; },
  {hold:RIG.wHold},COL.bluegrey,RIG.wHold);
defFig('dancer',{a:paintFig([...wP(RIG.danceA,{hair:'fly',bag:150,tone:.06,sash:COL.verm}),...waterSleeve(RIG.danceA.wrN,[[50,-50],[130,10],[150,180],[118,360],[170,520]],.9),...waterSleeve(RIG.danceA.wrF,[[-60,60],[-80,250],[-150,460],[-130,620],[-170,660]],.7)],[200,120,120]),
  b:paintFig([...wP(RIG.danceB,{hair:'fly',bag:150,tone:.06,sash:COL.verm}),...waterSleeve(RIG.danceB.wrN,[[80,-60],[200,-60],[260,40],[250,200],[300,380]],.9),...waterSleeve(RIG.danceB.wrF,[[-50,-60],[-130,-20],[-180,140],[-200,340],[-240,520]],.7)],[200,120,120])});
XFIG.dancer=(g,c)=>{ const {o,t,x,y,h,dir}=c; figCycle(g,'dancer',['a','b'],t*.45+(o.ph||0),x,y,h,dir); };
// a little girl: the child's round body in a long skirt, hair in twin buns tied with red cords
function girlSkirt(P,o){ const ink=o.ink??.9, H=P.H, aF=P.anN[0]>P.anF[0]?P.anN:P.anF, aB=P.anN[0]>P.anF[0]?P.anF:P.anN, kF=P.knN[0]>P.knF[0]?P.knN:P.knF, kB=P.knN[0]>P.knF[0]?P.knF:P.knN, hy=Math.max(aF[1],aB[1])+10;
  const front=[[H[0]+96,H[1]],[kF[0]+80,kF[1]],[aF[0]+64,hy-20],[aF[0]+76,hy]], back=[[H[0]-108,H[1]],[kB[0]-86,kB[1]],[aB[0]-70,hy-24],[aB[0]-84,hy+2]];
  const hem=[front[3],[front[3][0]*.7+back[3][0]*.3,hy+8],[front[3][0]*.35+back[3][0]*.65,hy-2],back[3]], sh=[...front,...hem.slice(1,3),...back.slice().reverse()], it=[];
  for(const t of [P.toeF,P.toeN]){ const sp=[[t[0]-40,hy-4],[t[0]+4,t[1]-14],[t[0]+18,t[1]-2],[t[0]-36,hy+8]]; it.push(['d',cr(sp,true),.75]); }
  const col=o.col; it.push(['o',cr(sh,true),1],col?['f',cr(sh,true),.5,col,3]:['f',cr(sh,true),.12],['s',cr(front),3.6,ink,'l'],['s',cr(back),3.8,ink,'n'],['s',cr(hem),3,ink,'l']);
  let pl=''; for(let k=1;k<5;k++){ const u=k/5; pl+=cr([[H[0]-90+u*180,H[1]+10],[v_lerp(kB,kF,u)[0]-60+u*120,v_lerp(kB,kF,u)[1]+20],[back[3][0]+(front[3][0]-back[3][0])*u,hy-6]])+' '; } it.push(['s',pl,1.8,ink*.5,'l',1]);
  return it; }
function girlHead(c,o){ const ink=o.ink??.9, tl=o.tilt||0, hs=o.s||1, T=(x,y)=>{ const r=v_rot([x*hs,y*hs],tl); return [c[0]+r[0],c[1]+r[1]]; }, TP=a=>a.map(p=>T(p[0],p[1]));
  const it=kidHead(c,o).slice(0,-4);
  // a loop of hair at the back of the head tied with a red cord, a small tuft-knot leaning forward at the crown
  const loop=TP([[-104,-134],[-164,-118],[-196,-50],[-184,24],[-146,44],[-122,8]]), knot=[[4,-168],[10,-206],[44,-224],[74,-210],[72,-178],[44,-162]];
  const rb=ribbon(loop,36,26,5); it.push(['o',rb,1],['f',rb,.86,K,3],['s',rb,1.5,ink,'l'],['s',cr(loop.slice(1,4)),1.2,.5,'w',1]);
  it.push(['o',cr(TP(knot),true),1],['f',cr(TP(knot),true),.86,K,3],['s',cr(TP(knot),true),1.6,ink,'l'],['s',cr(TP([[20,-196],[46,-212],[64,-204]])),1.2,.5,'w',1]);
  it.push(['f',cr(TP([[-118,-146],[-94,-136],[-100,-118],[-124,-124]]),true),.85,COL.verm,1],['f',ribbon(TP([[-112,-128],[-136,-90],[-140,-40]]),12,4,4),.7,COL.verm,1],['f',ribbon(TP([[-106,-128],[-118,-80],[-112,-30]]),10,4,4),.6,COL.verm,1]);
  it.push(['f',cr(TP([[0,-170],[30,-160],[58,-170],[52,-150],[8,-152]]),true),.85,COL.verm,1]);
  return it; }
defFig('girl',{stand:kidItems(RIG.kidStand,{girl:1,col:[206,134,128],skirt:[150,172,198],sash:COL.teal}),wave:kidItems(RIG.kidWave,{girl:1,col:[206,134,128],skirt:[150,172,198],sash:COL.teal}),
  runA:kidItems(RIG.kidRunA,{girl:1,col:[206,134,128],skirt:[150,172,198],sash:COL.teal}),runB:kidItems(RIG.kidRunB,{girl:1,col:[206,134,128],skirt:[150,172,198],sash:COL.teal})});
XFIG.girl=(g,c)=>{ const {o,t,x,y,h,dir}=c, run=o.run||(Array.isArray(o.x)&&o.walk); if(run){ g.save(); g.translate(0,-Math.abs(Math.sin(t*4+(o.ph||0)))*h*.03); figCycle(g,'girl',['runA','runB'],t*3,x,y,h,dir); g.restore(); } else figSprite(g,'girl',o.wave?'wave':'stand',x,y,h,dir); };

// ===== 93: buildings seated on the mountains
// A building on a mountain is never set on a bare ridge line: the rock is cut into a level seat with a retaining terrace,
// a stair winds down, pines lean off the edge and stand behind, mist hides the foot. Each perch is composed from a kind:
//   summit — a crag rising to a seat at its top, a sheer drop on one side
//   ledge  — a shelf on a mountainside, the peak rising behind the roofs
//   cliff  — a hanging temple: a hall on stilts and brackets against a sheer wall, a plank walk along the face
//   hill   — a cottage on a gentle slope with field terraces, a fence and a path
// Perspective: a seat above the eye is seen from below (the building's depth runs down, the terrace top hidden, struts under the edge);
// a seat below the eye is seen from above (terrace top and roofs open to view).
// 1000 units = the perch's full height; foot at y=0, centred on the building.
const PDV={below:[110,30],level:[120,-14],above:[130,-62]};
// the height of an outline at x (between its control points)
function topAt(top,x){ for(let i=1;i<top.length;i++){ const a=top[i-1], b=top[i]; if(x>=a[0]&&x<=b[0]) return lerp(a[1],b[1],(x-a[0])/Math.max(1,b[0]-a[0])); } return x<top[0][0]?top[0][1]:top[top.length-1][1]; }
function itemBounds(items){ let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; for(const it of items){ if(typeof it[1]!=='string') continue; const n=it[1].match(/-?\d*\.?\d+(e-?\d+)?/g); if(!n) continue;
  for(let i=0;i+1<n.length;i+=2){ const x=+n[i], y=+n[i+1]; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } } return [x0,x1,y0,y1]; }
// a crag: outline from left to right, falling to the foot. Dark under the crest, long axe-cut strokes down the faces fading toward the foot,
// pale streaks of light between them, moss along the crest, mist rising round the foot
function cragItems(top0,o={}){ const r=mulberry(o.seed||7), ink=o.ink??.85, fy=o.foot??0, tone=o.tone??1, it=[], rough=o.rough??1;
  // the outline breaks into blocks: steep runs fall in short drops with little ledges, gentle runs in small knuckles
  const top=[[top0[0][0],top0[0][1]]]; for(let i=1;i<top0.length;i++){ const a=top0[i-1], b=top0[i], dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy), n=Math.max(1,Math.round(d/60)), flat=Math.abs(dy)<12||a[2]||b[2];
    for(let k=1;k<n;k++){ const u=k/n, x=lerp(a[0],b[0],u), y=lerp(a[1],b[1],u);
      if(flat){ top.push([x,y]); continue; }
      const steep=Math.abs(dy)>Math.abs(dx)*.7;
      if(steep&&r()<.3*rough){ const st=Math.abs(dx/n)*.9+10; top.push([x-st*.5*Math.sign(dx),y-dy/n*.45,1],[x+st*.5*Math.sign(dx),y-dy/n*.4,1]); }
      else top.push([x+(r()-.5)*14*rough,y+(r()-.5)*26*rough,r()<.4?1:0]); }
    top.push([b[0],b[1],1]); }
  const L=top[0], R=top[top.length-1];
  const right=[[R[0]+24,lerp(R[1],fy,.45)],[R[0]+40,fy]], left=[[L[0]-40,fy],[L[0]-22,lerp(L[1],fy,.45)]];
  const bot=[]; for(let k=0;k<=8;k++) bot.push([lerp(R[0]+40,L[0]-40,k/8),fy+(r()-.5)*16]);
  const shape=[...top,...right,...bot.slice(1,-1),...left];
  { const yT=Math.min(...top.map(p=>p[1])), fade=(fy-yT)*(o.fade??.3), y0=fy-fade, X0=L[0]-80, X1=R[0]+80, sh=cr(shape,true);
    it.push(['k',sh],['o',poly([[X0,yT-60],[X1,yT-60],[X1,y0],[X0,y0]]),1],['f',poly([[X0,yT-60],[X1,yT-60],[X1,y0],[X0,y0]]),.18*tone,o.col||[146,140,124],8]);
    for(let k=0;k<6;k++){ const a0=y0+fade*k/6, a1=y0+fade*(k+1)/6+1, al=1-(k+.5)/6; it.push(['o',poly([[X0,a0],[X1,a0],[X1,a1],[X0,a1]]),al],['f',poly([[X0,a0],[X1,a0],[X1,a1],[X0,a1]]),.18*tone*al,o.col||[146,140,124],4]); }
    it.push(['K']); }
  const tp=crPts(top.map(p=>[p[0],p[1]]),6);
  // the crest and the upper faces carry the ink; the body pales downward into the mist
  const skin=[...tp,...tp.slice().reverse().map((p,i)=>[p[0]+(r()-.5)*24,p[1]+Math.max(50,(fy-p[1])*(.3+.16*Math.sin(i*.7+(o.seed||0))))])];
  it.push(['f',cr(skin,true),.26*tone,K,22]);
  const deep=[...tp,...tp.slice().reverse().map((p,i)=>[p[0],p[1]+Math.max(26,(fy-p[1])*(.1+.07*Math.sin(i*1.3+(o.seed||0))))])]; it.push(['f',cr(deep,true),.34*tone,K,7]);
  // planes of the rock: long contour lines falling from the knuckles of the crest; the shadowed plane between two of them washed darker
  const peaks=[]; for(let i=2;i<tp.length-2;i+=3) peaks.push(tp[i]);
  let ctr=''; if(o.planes!==false) for(let k=0;k<peaks.length;k++){ const p=peaks[k]; if(r()<.3) continue; const len=(fy-p[1])*(.35+r()*.4), lean=(r()-.5)*.14, Q=[[p[0],p[1]+6],[p[0]+len*lean*.6+(r()-.5)*10,p[1]+len*.4],[p[0]+len*lean,p[1]+len*.75],[p[0]+len*lean*1.3,p[1]+len]];
    ctr+=cr(Q)+' '; if(r()<.5&&k+1<peaks.length){ const q=peaks[k+1], l2=(fy-q[1])*(.3+r()*.3); it.push(['f',cr([...Q.slice(0,3),[q[0]+(r()-.5)*20,q[1]+l2*.7],[q[0],q[1]+6]],true),.16*tone,K,10]); } }
  it.push(['s',ctr,2.8*Math.sqrt(tone),ink*.7,'l']);
  // axe-cut and rain-drop strokes down the faces, a few pale streaks of light
  let axe='', fine='', lite='';
  for(let k=0;k<(o.n??60);k++){ const i=Math.floor(r()*tp.length), p=tp[i], x=p[0]+(r()-.5)*30, y=p[1]+8+r()*30, len=(fy-p[1])*(.14+r()*.4), cv=(r()-.5)*.1;
    const P=[[x,y],[x+len*cv,y+len*.45],[x+len*cv*.4+(r()-.5)*12,y+len]]; if(k%3===0) axe+=cr(P)+' '; else fine+=cr(P)+' ';
    if(r()<.22) lite+=cr([[x+10,y+24],[x+10+len*cv,y+len*.55]])+' '; }
  it.push(['s',axe,3.4*Math.sqrt(tone),ink*.66,'l',1],['s',fine,1.5,ink*.45,'l',1],['s',lite,3.4,.6,'w',1]);
  // wrinkles at the crest: short hooked strokes that break the rock into blocks
  let hk=''; for(let k=0;k<(o.hooks??14);k++){ const p=tp[Math.floor(r()*tp.length)], x=p[0]+(r()-.5)*40, y=p[1]+24+r()*80; hk+=cr([[x-26,y],[x,y+6],[x+6,y+44]])+' '; } it.push(['s',hk,2.6,ink*.65,'l']);
  it.push(['s',cr(top),4.6*Math.sqrt(tone),ink,'n'],['s',cr([R,...right]),3.2,ink*.6,'l',1],['s',cr([...left,L].reverse()),3.2,ink*.6,'l',1]);
  // moss dots in clusters along the crest; shrubs as wet dabs
  let moss=''; for(let k=0;k<(o.moss||26);k++){ const p=tp[Math.floor(r()*tp.length)]; for(let j=0;j<3;j++) moss+=cr(blob(p[0]+(r()-.5)*36,p[1]+2+r()*12,4+r()*5,3+r()*3,k*3+j+(o.seed||0),.35,6),true)+' '; } it.push(['f',moss,.88,K,1]);
  for(let k=0;k<(o.shrubs||5);k++){ const p=tp[Math.floor(r()*tp.length)]; it.push(['f',cr(blob(p[0],p[1]-4,22+r()*18,12+r()*8,k+40+(o.seed||0),.3,9),true),.45,MALA,4],['f',cr(blob(p[0]+6,p[1]-2,12,7,k+60,.3,8),true),.6,K,2]); }
  return it; }
// a clump of shrubs: dark wet dabs over a green wash, used to hide the joins of wall and rock
function shrubItems(x,y,w,seed){ const r=mulberry(seed), it=[]; for(let k=0;k<4;k++){ const cx=x+(r()-.5)*w, cy=y-r()*w*.25; it.push(['f',cr(blob(cx,cy,w*(.25+r()*.2),w*(.14+r()*.1),seed+k,.35,9),true),.5,MALA,4]); }
  let d=''; for(let k=0;k<9;k++) d+=cr(blob(x+(r()-.5)*w,y-r()*w*.3,4+r()*6,3+r()*4,seed*3+k,.35,6),true)+' '; it.push(['f',d,.85,K,1]); return it; }
// a bank of mist: soft overlapping clouds of paper
function mistItems(x0,x1,y,h,seed,k=.85){ const r=mulberry(seed), it=[]; const n=Math.max(3,Math.round((x1-x0)/220));
  for(let i=0;i<n;i++){ const cx=lerp(x0,x1,(i+.5)/n)+(r()-.5)*80, rx=(x1-x0)/n*(.8+r()*.5), ry=h*(.35+r()*.3); it.push(['f',cr(blob(cx,y+(r()-.5)*h*.3,rx,ry,seed+i,.15,12),true),k,P2,Math.max(20,ry*.9)]); }
  return it; }
// a railing: posts and two rails along the terrace edge
function railItems(x0,x1,y,h=46){ const ink=.8; let p=''; for(let x=x0;x<=x1+1;x+=(x1-x0)/Math.max(2,Math.round((x1-x0)/34))) p+=cr([[x,y],[x,y-h]])+' ';
  return [['s',p,2,ink*.75,'i'],['s',cr([[x0-4,y-h],[x1+4,y-h]])+' '+cr([[x0,y-h*.5],[x1,y-h*.5]]),2.2,ink*.8,'i']]; }
// the seat: a retaining wall of squared stone in front of the level terrace; from below only its face and the struts beneath show
// cam (the perch's camera, in its own units): the terrace's top runs back toward the vanishing point, as deep as six tenths of its width,
// and shows only when the eye is above it
function seatItems(x0,x1,y,h,view,seed,cam){ const ink=.85, r=mulberry(seed), it=[], f=[[x0,y],[x1,y],[x1+6,y+h],[x0-6,y+h]];
  if(cam){ if(cam.vy<y){ const C=Object.assign({D:(x1-x0)*.6},cam), t=[[x0,y],[x1,y],pB(C,[x1,y],1),pB(C,[x0,y],1)]; it.push(['o',poly(t),1],['f',poly(t),.18,COL.grey,3],['s',cr([t[3],t[2]].map(p=>[...p,1])),2,ink*.6,'i']); } }
  else if(view==='above'){ const t=[[x0,y],[x1,y],[x1+40,y-36],[x0+30,y-36]]; it.push(['o',poly(t),1],['f',poly(t),.18,COL.grey,3],['s',cr(t.slice(1).map(p=>[...p,1])),2,ink*.7,'i']); }
  it.push(['o',poly(f),1],['f',poly(f),.5,COL.grey,3],['f',poly([[x0,y+h*.6],[x1,y+h*.6],[x1+6,y+h],[x0-6,y+h]]),.2,K,4]);
  let c=''; const rows=Math.max(2,Math.round(h/22)); for(let k=1;k<rows;k++){ const yy=y+h*k/rows; c+=cr([[x0-2,yy],[x1+2,yy]])+' '; } for(let k=0;k<rows;k++){ const off=k%2?20:0; for(let x=x0+off;x<x1;x+=44) c+=cr([[x,y+h*k/rows],[x,y+h*(k+1)/rows]])+' '; }
  it.push(['k',poly(f)],['s',c,1,ink*.35,'i',1],['K'],['s',cr([...f,f[0]].map(p=>[...p,1])),2.4,ink,'i']);
  // stains of moss and wet under the wall
  for(let k=0;k<5;k++){ const x=lerp(x0,x1,r()); it.push(['f',cr(blob(x,y+h+6,20+r()*20,8,seed+k,.3,8),true),.5,K,4]); }
  if(view==='below'){ let st=''; for(let x=x0+20;x<x1;x+=(x1-x0)/5) st+=cr([[x,y+h],[x-34,y+h+90]])+' '; it.push(['s',st,4,ink*.8,'n'],['s',cr([[x0+10,y+h+30],[x1-10,y+h+30]]),2,ink*.6,'i']); }
  return it; }
// a stair worn into the rock: a pale band with step ticks, winding through the points
function pathItems(P,w,seed){ const ink=.8, it=[], rb=ribbon(P,w,w*.7,5); it.push(['o',rb,.9],['f',rb,.12,COL.grey,3],['s',rb,1.6,ink*.7,'l']);
  const pts=crPts(P,6); let st=''; for(let k=1;k<pts.length-1;k+=1){ const a=pts[k-1], b=pts[k+1], d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]], ww=w*(1-.3*k/pts.length)*.5; st+=cr([v_add(pts[k],v_mul(n,ww)),v_add(pts[k],v_mul(n,-ww))])+' '; }
  it.push(['s',st,1.1,ink*.5,'i',1]); return it; }
// a gnarled tree hung with round fruit (persimmon or orange)
function fruitTreeItems(x,y,h,seed){ const ink=.85, r=mulberry(seed), it=[], T=[[x,y],[x-h*.08,y-h*.35],[x+h*.06,y-h*.6],[x+h*.02,y-h*.8]];
  it.push(['f',ribbon(T,h*.05,h*.018,5),.6,WOOD,3],['s',ribbon(T,h*.05,h*.018,5),2.4,ink,'l']);
  let br=''; const tips=[]; for(let k=0;k<6;k++){ const b=T[1+(k%3)], s=k%2?1:-1, tip=[b[0]+s*h*(.22+r()*.12),b[1]-h*(.08+r()*.16)]; br+=cr([b,[lerp(b[0],tip[0],.5),b[1]-h*.1],tip])+' '; tips.push(tip); }
  it.push(['s',br,2.2,ink,'n']);
  for(const [k,t] of tips.entries()){ it.push(['f',cr(blob(t[0],t[1],h*.1,h*.06,seed+k,.3,9),true),.4,[86,110,80],5]); for(let j=0;j<3;j++){ const fx=t[0]+(r()-.5)*h*.16, fy=t[1]+(r()-.2)*h*.08; it.push(['f',cr(blob(fx,fy,h*.022,h*.02,seed*7+k*3+j,.15,8),true),.8,COL.verm,1]); } }
  return it; }
// the building itself, in the unit frame of the site halls, its depth set by the view
// (cam: the building in perspective through that camera, in the unit's own frame; without it the old oblique view by PDV)
function perchUnit(b,view,o,cam){ const dv=PDV[view]||PDV.level, q=cam?{cam}:{dv};
  switch(b){
    case 'pav': case 'pavilion': return UNIT.pav(q);
    case 'temple': return UNIT.main(q);
    case 'hall': return UNIT.hall(q);
    case 'gate': case 'gatehouse': return UNIT.gate(q);
    case 'shrine': return UNIT.shrine(q);
    case 'tower': case 'ge': return UNIT.tower(q);
    case 'pagoda': case 'stupa': return UNIT.pagoda(cam?{cam}:{});
    case 'stilt': return UNIT.stilt(q);
    case 'village': default: return UNIT.hut(Object.assign({seed:o.seed||7,fence:0},cam?{cam}:{}));
  } }
// compose a perch; returns items. P (optional): the perch's camera in its own units (perchCam) — the building, the terrace top and the
// village huts are then drawn in perspective, each seen from where it stands; their size and place come from the old drawing, so the
// fronts stand where they stood
function perchItems(o,P){ const kind=o.kind||'summit', view=o.view||'level', sd=o.seed||11, r=mulberry(sd);
  const bu0=perchUnit(o.b,view,o), bb=itemBounds(bu0), bh=Math.max(1,-bb[2]), bw=Math.max(1,bb[1]-bb[0]);
  const tall=o.b==='pagoda'||o.b==='stupa'||o.b==='ge'||o.b==='tower', BH=({summit:270,ledge:250,cliff:250,hill:200}[kind]||260)*(tall?1.45:1), maxW={summit:560,ledge:560,cliff:440,hill:420}[kind]||560, pk=tall?.7:1;
  const s=Math.min(BH/bh,maxW/bw), hw=bw*s/2, sw=hw+34;
  const seatY={summit:-620,ledge:-560,cliff:-600,hill:-300}[kind]||-600, bx=-(bb[0]+bb[1])/2*s;
  const bu=P?perchUnit(o.b,view,o,camSub(P,s,bx,seatY,0)):bu0, B=xf(bu,s,bx,seatY);
  const layers=[]; const L=(z,items)=>layers.push([z,items]);
  if(kind==='summit'||kind==='ledge'){
    const y=seatY;
    if(kind==='ledge'){ // the mountain rising behind the roofs, paler for its distance
      L(0,cragItems([[-sw-300,y+100],[-sw-220,y-140],[-sw-100,y-300],[-sw+20,y-380],[-sw+150,y-430],[-sw+230,y-396],[sw-60,y-250],[sw+80,y-160],[sw+220,y-40],[sw+340,y+60]],{foot:y+200,seed:sd+1,tone:.6,n:40,moss:14,shrubs:3}));
      L(1,pineItems(-sw-120,y-280,190,sd+2,.2)); }
    const J=a=>a+(r()-.5)*90, bk=r(), drop=r()<.5; // jitter the shoulders; some seats have a sheer drop, others step down in ledges
    if(bk<.75) L(2,pineItems(-sw+30+(r()-.5)*40,y+6,320*pk,sd+3,-.12));
    if(bk>.35) L(2,pineItems(sw-50,y+4,250*pk,sd+4,.08));
    const top=[[-900,-30],[J(-780),J(-150)],[J(-660),-200],[J(-590),J(-320)],[J(-500),J(-400)],[-sw-90,y+120+(r()-.5)*60],[-sw-40,y+30],[-sw,y,1],[sw,y,1],[sw+26,y+26],...(drop?[[sw+40,y+200],[sw+70,y+330]]:[[sw+46,y+130],[sw+80,y+250],[sw+200,y+290]]),[sw+250,J(-260)],[J(620),-170],[860,-40]];
    for(let i=1;i<top.length;i++) if(top[i][0]<=top[i-1][0]) top[i][0]=top[i-1][0]+20;
    L(3,cragItems(top,{seed:sd,n:80,moss:30,shrubs:6}));
    L(4,pathItems([[-sw+40,y+50],[-sw-40,y+130],[-sw+10,y+215],[-sw-110,y+300],[-sw-40,y+400],[-sw-170,y+500]],20,sd)); L(4,[...shrubItems(-sw-30,y+260,70,sd+33),...shrubItems(-sw-120,y+430,90,sd+34)]);
    L(5,seatItems(-sw+16,sw-16,y,38,view,sd,P)); L(5,[...shrubItems(-sw+30,y+44,90,sd+30),...shrubItems(sw-20,y+40,70,sd+31),...shrubItems(-sw+80,y+190,80,sd+32)]);
    L(6,B);
    L(7,railItems(-sw+20,sw-20,y+2,40));
    L(8,pineItems(sw+30,y+30,300*pk,sd+5,.45+r()*.25));
    if(r()<.7) L(8,pineItems(-sw-60,y+170,200*pk,sd+6,-.35));
    { const px=J(-660); L(8,pineItems(px,topAt(top,px)+6,170,sd+7,.1)); }
    L(9,mistItems(-950,950,-150,180,sd+8,.9));
    L(9,mistItems(sw+60,900,y+330,90,sd+9,.7));
  } else if(kind==='cliff'){
    const y=seatY;
    // the sheer wall the hall clings to, rising well above the roof
    L(0,cragItems([[-hw-420,-120],[-hw-380,y+120],[-hw-320,y-160],[-hw-220,y-440],[-hw-80,y-360],[0,y-400],[90,y-520],[hw+40,y-470],[hw+150,y-330],[hw+300,y-180],[hw+400,y+60],[hw+460,-200],[hw+520,-40]],{foot:0,seed:sd,n:110,moss:24,shrubs:4,rough:1.2}));
    L(1,pineItems(-hw-150,y-350,230,sd+2,-.35));
    L(1,pineItems(hw+260,y-210,170,sd+6,.3));
    // posts and raking struts from the floor back into the rock face, black sockets where they enter
    let st='', so=[]; for(let k=0;k<=4;k++){ const x=-hw+k*(2*hw)/4, l=150+((k*37)%60); st+=cr([[x,y],[x-4,y+l]])+' '; so.push(['f',cr(blob(x-4,y+l+4,9,6,sd+k,.3,6),true),.85,K,1]); }
    let br=''; for(let k=0;k<4;k++){ const x=-hw+k*(2*hw)/4; br+=cr([[x,y+40],[x+hw*.5,y+6]])+' '+cr([[x+hw*.5,y+110],[x,y+40]])+' '; }
    L(3,[['s',st,8,.85,'n'],['s',br,2.6,.7,'i'],...so,['s',cr([[-hw-24,y+6],[hw+24,y+6]]),7,.85,'n']]);
    // plank walks along the face both ways, on brackets driven into the rock
    for(const [wx0,wx1] of [[hw,hw+330],[-hw-300,-hw]]){ let pl=''; for(let x=wx0;x<wx1;x+=24) pl+=cr([[x,y+2],[x+3,y+12]])+' '; let bk=''; for(let x=wx0+30;x<wx1;x+=70) bk+=cr([[x,y+12],[x-26,y+64]])+' ';
      L(4,[['f',poly([[wx0,y],[wx1,y+(wx0>0?-8:8)],[wx1,y+14],[wx0,y+14]]),.5,WOOD,2],['s',cr([[wx0,y],[wx1,y+(wx0>0?-8:8)]])+' '+cr([[wx0,y+14],[wx1,y+14]]),2.4,.85,'i'],['s',pl,1.2,.5,'i',1],['s',bk,3,.8,'n']]);
      L(4,railItems(wx0,wx1,y-2,34)); }
    L(5,B);
    L(6,railItems(-hw-10,hw+10,y,40));
    L(7,[...shrubItems(-hw-60,y+180,90,sd+30),...shrubItems(hw+80,y+150,80,sd+31)]);
    L(8,mistItems(-900,900,-170,220,sd+5,.9));
    L(8,mistItems(-hw-400,-hw+100,y+300,100,sd+7,.75));
  } else { // hill
    const y=seatY;
    const top=[[-1050,-30],[-820,-100],[-600,-170],[-sw-200,y+40],[-sw-40,y+4],[-sw,y,1],[sw,y,1],[sw+40,y+6],[sw+200,y+30],[sw+420,-200],[800,-130],[1060,-40]];
    for(let i=1;i<top.length;i++) if(top[i][0]<=top[i-1][0]) top[i][0]=top[i-1][0]+20;
    L(0,pineItems(-sw-60,y+10,260,sd+1,-.1));
    L(1,cragItems(top,{seed:sd,n:0,planes:false,moss:16,shrubs:4,tone:.5,rough:.4,hooks:0}));
    // field terraces following the slope
    let tr=''; for(let k=1;k<5;k++){ const dy=k*56; tr+=cr(top.filter((p,i)=>i%2===0||p[2]).map(p=>[p[0]+(r()-.5)*30,Math.min(-12,p[1]+dy+(r()-.5)*10)]))+' '; } L(2,[['s',tr,1.6,.45,'l',1]]);
    L(3,pathItems([[-40,y+8],[-160,y+70],[-90,y+140],[-320,y+210],[-460,y+280]],18,sd));
    L(4,B);
    if(o.b==='village') for(const [dx,dy,k,sd2] of [[-sw-280,70,.78,3],[sw+360,110,.7,11]]){ const hu0=UNIT.hut({seed:sd2,fence:0}), hb=itemBounds(hu0), hx=dx, hy=topAt(top,hx)+dy, hs=s*k, ox=hx-(hb[0]+hb[1])/2*hs;
      const hu=P?UNIT.hut({seed:sd2,fence:0,cam:camSub(P,hs,ox,hy,0)}):hu0;
      L(dy>90?5:3,[...seatItems(hx-(hb[1]-hb[0])*hs*.5-10,hx+(hb[1]-hb[0])*hs*.5+10,hy,16,'above',sd+dx,P),...xf(hu,hs,ox,hy)]); }
    // a low fence of posts and rails beside the cottage
    let fp=''; for(let x=sw+10;x<sw+200;x+=26) fp+=cr([[x,y+8+(x-sw)*.12],[x,y-34+(x-sw)*.12]])+' '; L(5,[['s',fp,2.6,.8,'i'],['s',cr([[sw+10,y-24],[sw+200,y-2]])+' '+cr([[sw+10,y-6],[sw+200,y+14]]),2,.75,'i']]);
    L(6,fruitTreeItems(sw+280,y+50,260,sd+3));
    L(6,fruitTreeItems(-sw-300,y+150,200,sd+4));
    L(7,mistItems(-1000,1000,-60,120,sd+5,.8));
  }
  layers.sort((a,b)=>a[0]-b[0]); const it=[]; for(const [,p] of layers) it.push(...p);
  return paintFig(o.side<0?xf2(it,-1,1,0,0):it); }
// the perch's camera in its own units (1000 = h; mirrored with the composition when it is turned, side < 0): the eye at the scene's
// horizon over the middle of the picture, the lens the picture's width, as for every building (perspCam)
function perchCam(o,x,y,h,W,H,hz){ const sc=h/1000, sd=o.side<0?-1:1; return {vx:(W/2-x)/sc*sd,vy:(hz*H-y)/sc,f:W/sc,z0:0}; }
// cached sprites, one per composition and placement (the building is seen from where it stands)
const PERCHC=new Map();
function perchSprite(g,o,x,y,h,env){ const key=[o.b,o.kind,o.view,o.seed,o.side].join('_'), P=env?perchCam(o,x,y,h,env.W,env.H,env.hz):null;
  const id=key+'|'+Math.round(h)+(P?'|'+[x,y,env.W,env.H,env.hz].map(v=>Math.round(v*100)/100).join(','):''); let c=PERCHC.get(id);
  if(!c){ const name='perch_'+key+(P?'_'+id:''); if(!FIG[name]) defFig(name,{a:perchItems(o,P)});
    const b=figBounds(name,'a'), sc=h/1000, w=(b[1]-b[0])*sc, hh=(b[3]-b[2])*sc, ax=-b[0]*sc, ay=-b[2]*sc; [c]=mk(Math.max(1,w),Math.max(1,hh)); figDraw(c.getContext('2d'),name,ax,ay,h,1,{a:'a',paint:true}); c.ax=ax; c.ay=ay;
    if(P){ delete FIG[name]; FIGB.delete(name+'|a'); } if(PERCHC.size>40) PERCHC.delete(PERCHC.keys().next().value); PERCHC.set(id,c); }
  g.drawImage(c,x-c.ax,y-c.ay,c.cw,c.ch); }
XACT.seat=(g,c)=>{ const {o,x,y,H,W,L}=c; perchSprite(g,o,x,y,H*c.V(o.ss??.5),{W,H,hz:L&&L.hz!=null?L.hz:.52}); };
// a composed site on a ridge: mist gathers where it meets the hill
XACT.site=(g,c)=>{ const {o,x,y,H,W,dir,L}=c, h=H*c.V(o.ss??.5); siteSprite(g,o.v,x,y,h,dir,{W,H,hz:L&&L.hz!=null?L.hz:.52}); if(!o.foot) return;
  g.save(); g.translate(x,y-h*.04); g.scale(1,.18); const rr=h*1.6, gr=g.createRadialGradient(0,0,0,0,0,rr); gr.addColorStop(0,rgba(P2,.95)); gr.addColorStop(.55,rgba(P2,.75)); gr.addColorStop(1,rgba(P2,0)); g.fillStyle=gr; g.fillRect(-rr,-rr,rr*2,rr*2); g.restore(); };
// ---- every building set on a mountain in a scene is given its perch when the scene is built
const MTN_SET={valley:1,peaks:1,gorge:1,mist:1}, PERCH_B={pav:1,pavilion:1,temple:1,pagoda:1,stupa:1,hut:1,tower:1,ge:1,gatehouse:1}, PERCH_SITE={hermit:['hall','ledge'],cloister:['temple','ledge'],qupagoda:['pagoda','summit'],village:['village','hill'],palace:['temple','ledge']};
function perchify(sp,L,W,H){ if(sp._perched||sp.noperch) return; sp._perched=1; const acts=sp.a||[], mtn=!!MTN_SET[sp.s], hz=sp.hz??.5;
  acts.forEach((a,i)=>{ const [ty,o]=a; if(o.noperch||o.z==='sky'||Array.isArray(o.y)||Array.isArray(o.x)) return;
    const site=ty==='site'&&PERCH_SITE[o.v]; const onR=o.y==='r', high=typeof o.y==='number'&&o.y<(site?.68:.64)&&mtn;
    if(ty==='site'&&!site&&(onR||high)){ o.foot=1; return; } // a composed site keeps its own rock; mist will hide where it meets the hill
    if(!PERCH_B[ty]&&!site) return; if(!onR&&!high) return;
    const x=o.x??.5, yb=onR?(L.ridge?L.ridge(x*W)/H:.6)+.05+(o.dy||0):o.y+.03+(o.dy||0);
    const b=site?site[0]:ty, kind=site?site[1]:ty==='hut'?(sp.s==='valley'||sp.s==='field'?'hill':'ledge'):(ty==='temple'||ty==='tower'||ty==='ge'||ty==='gatehouse')?'ledge':'summit';
    const top=kind==='hill'?.42:.6, ss=Math.max(.24,Math.min(top,yb-.07)), seatH={summit:.62,ledge:.56,cliff:.6,hill:.3}[kind], seat=yb-ss*seatH;
    const view=o.view||(seat<hz-.08?'below':seat>hz+.1?'above':'level');
    const seed=(sp.seed||7)*31+i*17+Math.round(x*100);
    acts[i]=['seat',Object.assign({x,y:yb,ss,b,kind,view,seed,side:x<.5?1:-1,z:o.z,from:ty},o.t?{t:o.t}:{},o.m?{m:o.m}:{},o.ghost?{ghost:o.ghost,halo:o.halo}:{})]; }); } // keeps the building's time window (at:1|2), so it can fade in with its line

// ===== 94: waterfalls — never a strip of white hung in the air: the water pours from a notch in a cliff,
// falls as several strands down a dark wet channel between rock walls, pines lean over the rim, spray rises from the foot
// frame: 1000 units = the drop from lip to foot; the lip at y=-1000, the foot at y=0
function fallItems(ww,seed){ const r=mulberry(seed), it=[], cw=Math.max(ww*2.2+170,420), sd=r()<.5?1:-1;
  const J=(a,k=60)=>a+(r()-.5)*k;
  // an escarpment: low and broken on one side of the water, a tall wall rising to a crown on the other
  const edge=r()<.45; // sometimes the water leaps from the very end of the wall, nothing beside it on the low side
  let top=[...(edge?[[-ww*1.6-120,-160],[-ww*1.2-60,-520],[-ww-30,-860],[-ww*.8-20,-980]]:[[-cw-140,-300],[J(-cw),-620],[J(-cw*.6),J(-880)],[-ww*.9-90,J(-1040,40)]]),[-ww*.62-12,-1010,1],[ww*.62+12,-1004,1],[ww*.8+60,J(-1090,40)],[ww+170,J(-1170)],[J(cw*.5),J(-1270)],[J(cw*.8),J(-1210)],[cw+40,J(-900)],[cw+140,-340]];
  if(sd<0) top=top.map(p=>[-p[0],p[1],p[2]]).reverse();
  for(let i=1;i<top.length;i++) if(top[i][0]<=top[i-1][0]) top[i][0]=top[i-1][0]+16;
  it.push(...cragItems(top,{foot:0,seed,n:110,moss:24,shrubs:4,fade:.4,rough:1.1}));
  // the wet channel the water has cut, dark and streaked
  const ch=[[-ww*.7,-1006],[ww*.7,-1000],[ww*.86,-520],[ww*1.02,-80],[-ww*1.02,-80],[-ww*.88,-540]];
  it.push(['f',cr(ch,true),.55,K,12]);
  // the sheet of water bowing over the lip, falling straight, spreading toward the foot; its edges fray into spray
  const sheet=[[0,-1014],[0,-985],[0,-640],[0,-320],[0,-20]], rb=ribbon(sheet,ww*1.08,ww*1.4,6);
  it.push(['o',rb,.97]);
  // two or three dark seams where the sheet parts over hidden rock; grey veins running down
  const ns=1+Math.floor(r()*2.4); let seam=''; for(let k=0;k<ns;k++){ const x=(r()-.5)*ww*.7, y0=-940+r()*300; seam+=cr([[x,y0],[x*1.1+(r()-.5)*8,y0+180+r()*260],[x*1.2,y0+300+r()*400]])+' '; } it.push(['s',seam,ww*.07,.55,'l']);
  let vein=''; for(let k=0;k<9;k++){ const x=(k/8-.5)*ww*1.05, y0=-990+r()*120; vein+=cr([[x,y0],[x*1.12+(r()-.5)*6,-560+r()*120],[x*1.28,-60-r()*200]])+' '; } it.push(['s',vein,1.2,.3,'l',1]);
  let fray=''; for(const sx of [-1,1]) for(let k=0;k<6;k++){ const y=-900+k*150+r()*60, x=sx*(ww*(.56+.16*(y+1000)/1000)); fray+=cr([[x,y],[x+sx*(8+r()*14),y+40+r()*40]])+' '; } it.push(['s',fray,1.6,.35,'l',1]);
  it.push(['s',cr([[-ww*.7,-1008],[0,-1020],[ww*.7,-1010]]),2.6,.8,'i']);
  for(const sx of [-1,1]){ const b=[[sx*ww*.7,-1004],[sx*(ww*.7+30),-1012],[sx*(ww*.7+44),-990],[sx*(ww*.7+16),-984]]; it.push(['d',cr(b,true),.8]); }
  // pines on the rim, one leaning out over the drop
  const x1=edge?sd*(ww*.8+70):-sd*(ww*.9+90), x2=sd*J(cw*.5); it.push(...pineItems(x1,topAt(top,x1)+8,210,seed+3,-sd*.4),...pineItems(x2,topAt(top,x2)+8,180,seed+4,sd*.2));
  // spray and the pool at the foot
  it.push(...mistItems(-cw-100,cw+100,-30,170,seed+5,.95));
  return paintFig(it); }
const FALLC=new Map();
function waterfall(g,x,y0,y1,w,t,o){ const Hf=Math.max(8,y1-y0), wp=Math.max(3,w);
  if(o&&!o.bare){ const ww=Math.max(16,Math.min(320,wp/Hf*1000)), sd=o.seed||Math.round(x*7+y0*3)%997+11, id=Math.round(ww/6)+'_'+sd, name='falls_'+id;
    if(!FIG[name]) defFig(name,{a:fallItems(Math.round(ww/6)*6,sd)});
    const key=id+'|'+Math.round(Hf); let c=FALLC.get(key);
    if(!c){ const b=figBounds(name,'a'), sc=Hf/1000, cw_=(b[1]-b[0])*sc, ch_=(b[3]-b[2])*sc, ax=-b[0]*sc, ay=-b[2]*sc; [c]=mk(Math.max(1,cw_),Math.max(1,ch_)); figDraw(c.getContext('2d'),name,ax,ay,Hf,1,{a:'a',paint:true}); c.ax=ax; c.ay=ay; if(FALLC.size>24) FALLC.delete(FALLC.keys().next().value); FALLC.set(key,c); }
    g.drawImage(c,x-c.ax,y1-c.ay,c.cw,c.ch); }
  else { g.fillStyle=rgba(P2,.9); g.beginPath(); g.moveTo(x-wp*.5,y0); g.lineTo(x+wp*.5,y0); g.lineTo(x+wp*.7,y1); g.lineTo(x-wp*.7,y1); g.closePath(); g.fill(); }
  // moving water: faint streaks running down each strand, a bright thread here and there
  const L=Hf; g.save(); g.lineCap='round';
  for(let k=0;k<7;k++){ const u=(k+.5)/7-.5, xa=x+u*wp*1.0, xb=x+u*wp*1.3, sp=.22+((k*37)%10)/40;
    g.setLineDash([L*(.05+(k%3)*.02),L*(.06+(k%2)*.03)]); g.lineDashOffset=-t*L*sp-k*L*.07;
    g.strokeStyle=rgba(K,.12+(k%2)*.06); g.lineWidth=Math.max(.6,wp*.03); g.beginPath(); g.moveTo(xa,y0+L*.03); g.quadraticCurveTo(lerp(xa,xb,.4),y0+L*.5,xb,y1-L*.03); g.stroke();
    if(k%3===1){ g.setLineDash([L*.03,L*.11]); g.lineDashOffset=-t*L*(sp+.1); g.strokeStyle=rgba(P2,.9); g.lineWidth=Math.max(.8,wp*.06); g.beginPath(); g.moveTo(xa+wp*.05,y0+L*.03); g.quadraticCurveTo(lerp(xa,xb,.4)+wp*.05,y0+L*.5,xb+wp*.05,y1-L*.03); g.stroke(); } }
  g.setLineDash([]);
  // spray breathing at the foot
  for(let k=0;k<4;k++){ const ph=t*.9+k*1.7, rr=wp*(1.4+k*.5)*(1+.18*Math.sin(ph)), cx=x+(k-1.5)*wp*.7+Math.sin(ph*.7)*wp*.2, cy=y1-wp*.3-k*wp*.15;
    const gr=g.createRadialGradient(cx,cy,0,cx,cy,rr); gr.addColorStop(0,rgba(P2,.7)); gr.addColorStop(1,rgba(P2,0)); g.fillStyle=gr; g.fillRect(cx-rr,cy-rr,rr*2,rr*2); }
  g.restore(); }

// ===== 95: men of every sort — a fisherman in straw cape and bamboo hat, a woodcutter with axe and faggot, a farmer with his hoe,
// a peddler with his boxes, a young scholar, a Daoist with whisk and gourd, a servant with a lantern, a drinker with cup and jug,
// a flute player, an old farmer with a stick. New hats and beards for every head.
// hats (head frame: face toward +x, crown at y≈-66, chin ≈58)
const TOPKNOT=[[-16,-60],[-18,-82],[-6,-96],[10,-92],[14,-74],[8,-60]];
function topknotItems(TP,ink){ return [['o',cr(TP(TOPKNOT),true),1],['f',cr(TP(TOPKNOT),true),.85,K,2],['s',cr(TP(TOPKNOT.slice(0,5))),1.6,ink,'l'],['s',cr(TP([[-20,-70],[16,-72]])),2.2,ink*.7,'i']]; }
var HATS={
  // a broad flat straw hat with a domed crown and a chin cord
  straw:(TP,ink,o)=>{ const brim=[[-122,-42],[-84,-58],[0,-66],[84,-58],[128,-40],[92,-30],[0,-26],[-90,-30]], crown=[[-44,-54],[-42,-86],[-12,-104],[24,-102],[48,-84],[50,-56]];
    let wv=''; for(let k=1;k<9;k++){ const u=k/9, x=-116+u*240; wv+=cr(TP([[x*.35,-60],[x,-40+Math.abs(u-.5)*-16]]))+' '; }
    return [['o',cr(TP(brim),true),1],['f',cr(TP(brim),true),.55,COL.straw,2],['s',wv,1.1,ink*.45,'i',1],['s',cr(TP(brim),true),2.4,ink,'i'],
      ['o',cr(TP(crown),true),1],['f',cr(TP(crown),true),.62,COL.straw,2],['s',cr(TP(crown.slice(0,6))),2.2,ink,'i'],['f',ribbon(TP([[-44,-60],[0,-62],[50,-60]]),10,10,4),.7,K,1],
      ['s',cr(TP([[26,-36],[34,10],[30,54]])),1.2,ink*.6,'i',1]]; },
  // a cloth band tied round the brow, the knot and two short ends behind; the topknot bare
  band:(TP,ink,o)=>{ const col=o.bc||COL.indigo; return [...topknotItems(TP,ink),['f',ribbon(TP([[40,-38],[0,-50],[-36,-42],[-50,-30]]),16,14,4),.75,col,1],['s',cr(TP([[40,-46],[0,-58],[-38,-50]]))+' '+cr(TP([[40,-32],[0,-42],[-40,-34]])),1.4,ink,'i'],
    ['f',ribbon(TP([[-50,-34],[-74,-22],[-90,-2]]),12,4,4),.7,col,1],['f',ribbon(TP([[-50,-30],[-66,-6],[-70,20]]),10,4,4),.65,col,1]]; },
  // a small round skullcap of black cloth with a knob
  cap:(TP,ink,o)=>{ const c=[[36,-44],[30,-70],[2,-86],[-30,-82],[-48,-60],[-52,-36],[-20,-44],[10,-48]];
    return [['o',cr(TP(c),true),1],['f',cr(TP(c),true),.82,K,2],['s',cr(TP(c.slice(0,6))),1.6,ink,'l'],['s',cr(TP([[-8,-84],[-14,-52]])),1,.5,'w',1],['d',cr(TP([[-6,-86],[2,-96],[10,-88],[2,-82]]),true),.9]]; },
  // a Daoist's small crown pinned over the topknot
  crown:(TP,ink,o)=>{ const cw=[[-24,-62],[-30,-90],[-14,-104],[-2,-96],[10,-108],[24,-92],[18,-62]];
    return [...topknotItems(TP,ink),['o',cr(TP(cw),true),1],['f',cr(TP(cw),true),.7,COL.ochre,1],['s',cr(TP(cw),true),1.6,ink,'i'],['s',cr(TP([[-60,-80],[50,-90]])),2.2,ink*.9,'i'],['s',cr(TP([[-12,-70],[-8,-92]]))+' '+cr(TP([[6,-70],[8,-96]])),1,ink*.6,'i',1]]; },
  // thin grey wisps drawn back to a little knot (a bald old man)
  wisps:(TP,ink,o)=>{ const kn=[[-36,-40],[-52,-50],[-60,-34],[-48,-22]];
    return [['s',cr(TP([[-24,-58],[-40,-46],[-44,-28]]))+' '+cr(TP([[-12,-62],[-34,-50],[-40,-36]]))+' '+cr(TP([[-44,-10],[-46,10]])),1.3,ink*.6,'l'],['f',cr(TP(kn),true),.45,K,2],['s',cr(TP(kn),true),1.3,ink*.7,'l']]; },
  // a soft black gauze hood falling behind (a scholar's everyday cap)
  hood:(TP,ink,o)=>{ const h=[[36,-46],[32,-72],[8,-92],[-24,-92],[-50,-70],[-60,-30],[-66,20],[-50,40],[-40,0],[-34,-40],[-8,-56],[18,-56]];
    return [['o',cr(TP(h),true),1],['f',cr(TP(h),true),.72,K,2],['s',cr(TP(h.slice(0,8))),2,ink,'l'],['s',cr(TP([[-10,-88],[-30,-50],[-50,10]]))+' '+cr(TP([[10,-84],[-12,-60]])),1.1,.5,'w',1]]; },
};
var BEARDS={
  mous:(TP,ink)=>[['s',cr(TP([[46,27],[38,32],[28,42]]))+' '+cr(TP([[48,28],[52,36],[50,44]])),2,ink*.9,'l']],
  short:(TP,ink)=>[['s',cr(TP([[46,27],[38,32],[30,42]]))+' '+cr(TP([[48,28],[50,36],[48,46]])),2,ink*.85,'l'],['s',locks(TP([[34,50],[32,64],[30,82],[26,96]]),5,14,13,.4),1.6,ink*.75,'l']],
  bushy:(TP,ink,o)=>{ const b=[[-16,22],[-8,44],[10,62],[30,70],[48,58],[50,36],[44,30],[30,46],[8,46],[-6,30]]; return [['f',cr(TP(b),true),o.grey?.3:.6,K,3],['s',locks(TP([[-10,30],[4,56],[24,72],[40,64]]),9,14,17,.3),1.4,ink*.7,'l'],['s',cr(TP([[46,27],[38,32],[28,40]])),2,ink,'l']]; },
  stubble:(TP,ink)=>{ let d=''; const r=mulberry(9); for(let k=0;k<26;k++){ const a=-.4+r()*1.9, rr=40+r()*14; d+=cr(TP(blob(Math.cos(a)*rr*.7+10,Math.sin(a)*rr*.5+40,1.8,1.5,k,.2,5)),true)+' '; } return [['f',d,.45,K,1]]; },
};
// ---- props and outer garments
function strawCape(P,o={}){ const B=spineB(P), it=[], ink=.85, hem=v_lerp(P.H,P.N,-.38), rows=3, r=mulberry(7);
  // layers of rain straw: each a shaggy skirt of hanging blades, the lower layer longer and wider
  for(let k=rows-1;k>=0;k--){ const Ct=v_lerp(P.N,hem,k/rows*.85), Cb=v_lerp(P.N,hem,Math.min(1.04,(k+1)/rows*.85+.2)), wt=56+k*20, wb=74+(k+1)*20;
    const n=18, teeth=[]; for(let j=0;j<=n;j++){ const u=j/n, f=lerp(wb*1.08,-wb,u); teeth.push(B(Cb,f+(r()-.5)*6,-(j%2?4:22+r()*22))); }
    const sh=[B(Ct,-wt,4),B(Ct,wt*1.06,2),...teeth];
    it.push(['o',cr(sh,true),1],['f',cr(sh,true),.46,COL.straw,2]);
    let st=''; for(let j=0;j<=n;j++){ const tip=teeth[j], u=j/n, a=v_lerp(B(Ct,wt*1.06,0),B(Ct,-wt,0),u); st+=cr([v_lerp(a,tip,.15),v_lerp(a,tip,.6).map((v,i)=>v+(i?0:(r()-.5)*6)),tip])+' '; }
    it.push(['s',st,1.1,ink*.55,'l',1],['s',cr([sh[0],sh[1]]),1.6,ink*.7,'l']); }
  it.push(['s',cr([B(P.N,-30,-4),B(P.N,0,-14),B(P.N,34,-6)]),2.2,ink,'i']);
  return it; }
function rodItems(a,b,o={}){ const ink=.9, lineL=o.line??380, tip=b, it=[['s',cr([a,v_lerp(a,b,.5).map((v,i)=>v+(i?-14:0)),b]),3.4,ink,'n'],['s',cr([v_lerp(a,b,.12),v_lerp(a,b,.3)]),5,ink,'n']];
  if(lineL>0){ const end=[tip[0]+(o.sw||20),tip[1]+lineL]; it.push(['s',cr([tip,v_lerp(tip,end,.5).map((v,i)=>v+(i?0:10)),end]),.9,ink*.6,'i'],['f',cr([[end[0]-4,end[1]-8],[end[0]+5,end[1]-6],[end[0]+4,end[1]+6],[end[0]-4,end[1]+4]],true),.8,COL.verm,1]); }
  return it; }
function creelItems(c){ const ink=.85, b=[[c[0]-34,c[1]-30],[c[0]+34,c[1]-34],[c[0]+40,c[1]+10],[c[0]+20,c[1]+46],[c[0]-18,c[1]+48],[c[0]-38,c[1]+8]];
  let wv=''; for(let k=0;k<4;k++){ const y=c[1]-18+k*16; wv+=cr([[c[0]-34,y],[c[0],y+5],[c[0]+36,y]])+' '; }
  return [['o',cr(b,true),1],['f',cr(b,true),.5,COL.straw,2],['s',wv,1.1,ink*.5,'i',1],['s',cr(b,true),2.2,ink,'i'],['f',cr([[c[0]-22,c[1]-34],[c[0]+24,c[1]-38],[c[0]+20,c[1]-26],[c[0]-20,c[1]-24]],true),.8,K,1]]; }
function axeItems(a,b){ const d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]], hd=b, bl=[v_add(hd,v_mul(n,-8)),v_add(v_add(hd,v_mul(n,-70)),v_mul(d,-26)),v_add(v_add(hd,v_mul(n,-74)),v_mul(d,30)),v_add(hd,v_mul(d,22))];
  return [['s',cr([a,v_lerp(a,b,.5).map((v,i)=>v+(i?4:0)),b]),7,.9,'n'],['o',cr(bl,true),1],['f',cr(bl,true),.75,COL.grey,2],['s',cr(bl,true),2.2,.9,'i'],['s',cr([v_add(hd,v_mul(n,-62)),v_add(v_add(hd,v_mul(n,-66)),v_mul(d,24))]),2,.5,'w',1]]; }
function hoeItems(a,b){ const d=v_nrm(v_sub(b,a)), bl=v_add(b,v_rot(v_mul(d,90),1.4)); return [['s',cr([a,b]),7,.9,'n'],['d',cr([b,bl,v_add(bl,v_mul(d,30)),v_add(b,v_mul(d,24))],true),.8]]; }
function faggotBack(P){ const B=spineB(P), it=[], r=mulberry(5), top=B(P.N,-74,170), bot=B(P.H,-84,-50);
  // a bundle of cut branches on a carrying frame: each stick its own stroke, ends ragged above the head and below the hips
  const sticks=[]; for(let k=0;k<13;k++){ const off=(k-6)*10+(r()-.5)*6, t=v_add(top,[off+(r()-.5)*14,-r()*60]), b=v_add(bot,[off*.8+(r()-.5)*10,r()*30]); sticks.push([t,v_add(v_lerp(t,b,.5),[(r()-.5)*8,0]),b]); }
  for(const S of sticks){ const rb=ribbon(S,8+r()*5,6+r()*4,4); it.push(['o',rb,1],['f',rb,.45,SIEN,1],['s',rb,1.2,.75,'l']); }
  let tw=''; for(let k=0;k<6;k++){ const S=sticks[Math.floor(r()*sticks.length)], p=S[0]; tw+=cr([p,v_add(p,[(r()-.5)*50,-30-r()*40])])+' '; } it.push(['s',tw,1.6,.7,'l']);
  for(const u of [.22,.68]){ const a=v_lerp(top,bot,u); it.push(['f',ribbon([v_add(a,[-76,4]),v_add(a,[0,10]),v_add(a,[76,-4])],12,12,4),.7,K,1]); }
  it.push(['s',cr([v_add(P.shN,[10,10]),v_add(v_lerp(top,bot,.22),[40,8])])+' '+cr([v_add(P.shF,[-4,20]),v_add(v_lerp(top,bot,.3),[66,4])]),2.4,.8,'i']); return it; }
function boxLoad(c,sw){ const ink=.85, b=[[c[0]-62,c[1]-120],[c[0]+62,c[1]-120],[c[0]+60+sw,c[1]+90],[c[0]-58+sw,c[1]+90]]; let dr=''; for(let k=1;k<4;k++){ const y=c[1]-120+k*52; dr+=cr([[c[0]-60+sw*k/4,y],[c[0]+60+sw*k/4,y]])+' '; }
  return [['o',cr(b.map(p=>[...p,1]),true),1],['f',cr(b.map(p=>[...p,1]),true),.5,WOOD,2],['s',cr([...b,b[0]].map(p=>[...p,1])),2.6,ink,'i'],['s',dr,1.6,ink*.7,'i'],
    ['f',cr([[c[0]-30,c[1]-150],[c[0]+30,c[1]-152],[c[0]+28,c[1]-122],[c[0]-28,c[1]-120]],true),.6,COL.verm,2],['s',cr([[c[0],c[1]-152],[c[0]+4,c[1]-200]]),2,ink,'i'],['s',cr([[c[0]-60,c[1]-120],[c[0],c[1]-230],[c[0]+60,c[1]-120]]),1.6,ink*.7,'i']]; }
function boxPole(P,sw){ const s=v_add(P.shN,[14,-34]), L=[s[0]-300,s[1]+10+sw*.2], R=[s[0]+300,s[1]-10-sw*.2];
  return [...boxLoad(v_add(L,[-sw*.4,260]),sw*.3),...boxLoad(v_add(R,[-sw*.4,260]),sw*.3),['s',cr([L,v_lerp(L,R,.5).map((v,i)=>v+(i?10:0)),R]),8,.9,'n']]; }
function lanternPole(hand,o={}){ const tip=v_add(hand,[150,-170]), c=v_add(tip,[10,90]), r=mulberry(4), sh=[]; for(let k=0;k<12;k++){ const a=k/12*6.283; sh.push([c[0]+Math.cos(a)*(38+(r()-.5)*3),c[1]+Math.sin(a)*(48+(r()-.5)*3)]); }
  let rb=''; for(const f of [-.55,0,.55]) rb+=cr([[c[0]+f*20,c[1]-46],[c[0]+f*40,c[1]],[c[0]+f*20,c[1]+46]])+' ';
  return [['s',cr([v_add(hand,[-30,30]),v_lerp(hand,tip,.5).map((v,i)=>v+(i?-10:0)),tip]),4,.9,'n'],['s',cr([tip,[c[0],c[1]-48]]),1.2,.8,'i'],['o',cr(sh,true),1],['f',cr(sh,true),.55,[220,120,70],2],['f',cr(sh.map(p=>v_lerp(p,c,.45)),true),.4,[250,214,140],8],['s',cr(sh,true),2,.85,'i'],['s',rb,1.1,.6,'i',1],
    ['f',cr([[c[0]-16,c[1]-50],[c[0]+16,c[1]-50],[c[0]+14,c[1]-42],[c[0]-14,c[1]-42]],true),.8,K,1],['f',cr([[c[0]-14,c[1]+42],[c[0]+14,c[1]+42],[c[0]+12,c[1]+52],[c[0]-12,c[1]+52]],true),.8,K,1],['s',cr([[c[0],c[1]+52],[c[0]-4,c[1]+90]]),1.4,.8,'i']]; }
function jarItems(c,s=1){ const P=(x,y)=>[c[0]+x*s,c[1]+y*s], b=[P(-40,0),P(-60,-50),P(-52,-110),P(-26,-130),P(-22,-150),P(22,-150),P(26,-130),P(52,-110),P(60,-50),P(40,0)];
  return [['o',cr(b,true),1],['f',cr(b,true),.6,SIEN,2],['s',cr(b,true),2.4,.9,'i'],['f',cr([P(-26,-150),P(-30,-168),P(30,-170),P(26,-150)],true),.8,COL.verm,2],['s',cr([P(-36,-120),P(-40,-60)]),1.6,.5,'w',1]]; }
function whiskItems(hand){ const end=v_add(hand,[40,-90]), it=[['s',cr([v_add(hand,[-6,14]),end]),4,.9,'n']]; let hr=''; for(let k=0;k<9;k++){ const a=-.4+k*.12; hr+=cr([end,v_add(end,[Math.cos(a)*60+30,-Math.sin(a)*10+80]),v_add(end,[Math.cos(a)*80+40,170+k*6])])+' '; } it.push(['s',hr,1.2,.6,'l']); return it; }
function gourdItems(c){ const g1=[[c[0]-24,c[1]],[c[0]-30,c[1]+30],[c[0]-6,c[1]+56],[c[0]+20,c[1]+48],[c[0]+28,c[1]+20],[c[0]+20,c[1]-4]], g2=[[c[0]-14,c[1]-4],[c[0]-18,c[1]-28],[c[0]-4,c[1]-40],[c[0]+12,c[1]-30],[c[0]+12,c[1]-4]];
  return [['o',cr(g1,true),1],['f',cr(g1,true),.6,COL.ochre,2],['s',cr(g1,true),2,.85,'i'],['o',cr(g2,true),1],['f',cr(g2,true),.6,COL.ochre,2],['s',cr(g2,true),1.8,.85,'i'],['s',cr([[c[0]-2,c[1]-40],[c[0]+4,c[1]-56]]),2,.8,'i'],['f',ribbon([[c[0]+2,c[1]-48],[c[0]+20,c[1]-30],[c[0]+24,c[1]+10]],8,3,4),.7,COL.verm,1]]; }
function cupItems(h){ const c=[[h[0]+6,h[1]-30],[h[0]+44,h[1]-30],[h[0]+38,h[1]-6],[h[0]+12,h[1]-6]]; return [['f',cr(c,true),.4,[236,226,200],1],['s',cr(c,true),1.8,.85,'i']]; }
function fluteItems(m,len){ const a=v_add(m,[10,4]), b=v_add(a,[len,len*.12]); let hl=''; for(let k=2;k<7;k++){ const p=v_lerp(a,b,k/9); hl+=cr([p,v_add(p,[2,-2])])+' '; } return [['s',cr([a,b]),6,.85,'n'],['s',hl,2,.3,'w',1]]; }
// ---- poses
const ONSH=['elN','wrN','elF','wrF','handN','handF'];
function armsOn(base,up){ const q=Object.assign({},base), dy=base.H[1]+494; for(const k in up) q[k]=Array.isArray(up[k])?[up[k][0],up[k][1]+dy]:up[k]; return q; }
RIG.fishStand=Object.assign({},RIG.stand,{head:[40,-862],tilt:.1,elN:[50,-640],wrN:[134,-650],handN:'fist',elF:[100,-652],wrF:[160,-664],handF:'fist'});
RIG.bowHands=Object.assign({},RIG.stand,{head:[46,-858],tilt:.22,N:[22,-792],elN:[30,-640],wrN:[110,-668],elF:[96,-652],wrF:[124,-676],handN:'hidden',handF:'hidden'});
RIG.drink=Object.assign({},RIG.stand,{head:[24,-868],tilt:-.25,elN:[20,-690],wrN:[96,-800],handN:'cup',elF:[100,-640],wrF:[150,-600],handF:'fist'});
RIG.flute=Object.assign({},RIG.stand,{head:[36,-866],tilt:.04,elN:[40,-700],wrN:[100,-790],handN:'hidden',elF:[120,-700],wrF:[160,-800],handF:'hidden'});
RIG.oldStand=Object.assign({},RIG.stand,{head:[74,-818],tilt:.32,N:[50,-754],shN:[0,-726],shF:[88,-730],H:[0,-480],elN:[64,-590],wrN:[150,-610],handN:'fist',elF:[110,-604],wrF:[146,-588],handF:'hidden'});
RIG.lantern=Object.assign({},RIG.stand,{elN:[20,-640],wrN:[92,-616],handN:'fist'});
// ---- the figures: each with stand and walk frames, painted in its own colours
function menFig(name,make,poses,col,walk,walkBase){ const keys={}; for(const k in poses) keys[k]=paintFig(make(poses[k],k),col);
  if(walk){ const base=walkBase||'walk'; for(const k of ['A','B','C','D']){ const W0=RIG[base+k]; keys['walk'+k]=paintFig(make(walk===true?W0:armsOn(W0,walk),'walk'+k),col); } }
  defFig(name,keys); const first=Object.keys(poses)[0];
  XFIG[name]=(g,c)=>{ const {o,t,x,y,h,dir}=c; if(c.walking&&walk) figCycle(g,name,['walkA','walkB','walkC','walkD'],c.ph/6.283*4*(o.pace||.8),x,y,h,dir); else figSprite(g,name,o.pose||first,x+Math.sin(t*1.1+(o.ph||0))*h*.003,y,h,dir); }; }
const TOOL={elN:[30,-690],wrN:[96,-746],elF:[120,-650],wrF:[150,-720],handN:'fist',handF:'fist'};
// fisherman: bamboo hat, straw cape, rod over the shoulder or held out over the water, creel at the hip
menFig('angler',(P,k)=>{ const fish=k==='fish', rod=fish?rodItems(v_add(P.wrN,[-60,40]),v_add(P.wrN,[560,-380]),{line:520}):rodItems(v_add(P.wrN,[60,30]),v_add(P.wrN,[-520,-420]),{line:160,sw:-10});
    return [...(fish?[]:rod),...workerItems(P,{cone:96,tone:.1,beard:'short',over:Q=>[...strawCape(Q),...creelItems(v_add(Q.H,[70,40]))]}),...(fish?rod:[])]; },
  {stand:RIG.pstand,fish:RIG.fishStand},[120,124,110],TOOL,'pw');
// woodcutter: brow band, axe on the shoulder, a faggot of firewood on his back
menFig('woodcutter',(P,k)=>[...workerItems(P,{hat:'band',tone:.12,beard:'mous',loadBehind:faggotBack(P),pole:Q=>axeItems(v_add(Q.wrN,[60,40]),v_add(Q.wrN,[-200,-190]))})],
  {stand:RIG.pstand},COL.sienna,TOOL,'pw');
// farmer: broad straw hat, hoe over the shoulder; at work he swings it
menFig('farmer',(P,k)=>{ const work=k==='hoeA'||k==='hoeB'; const tool=work?Q=>{ const a=v_lerp(Q.wrN,Q.wrF,.5), d=v_nrm(v_sub(Q.wrF,Q.wrN)); return hoeItems(v_sub(a,v_mul(d,120)),v_add(a,v_mul(d,420))); }:Q=>hoeItems(v_add(Q.wrN,[70,50]),v_add(Q.wrN,[-260,-200]));
    return workerItems(P,{hat:'straw',tone:.11,beard:k==='stand'?'stubble':'stubble',pole:tool}); },
  {stand:RIG.pstand,hoeA:RIG.hoeA,hoeB:RIG.hoeB},[150,140,96],TOOL,'pw');
XFIG.farmer=((f)=>(g,c)=>{ if(c.o.work) figCycle(g,'farmer',['hoeA','hoeB'],c.t*.7+(c.o.ph||0),c.x,c.y,c.h,c.dir); else f(g,c); })(XFIG.farmer);
// peddler: skullcap, shoulder pole with two tall boxes of wares, a rattle drum on top
menFig('peddler',(P,k)=>{ const sw={walkA:14,walkC:-14}[k]||0; return workerItems(P,{hat:'cap',tone:.1,beard:'mous',pole:Q=>boxPole(Q,sw)}); },{stand:RIG.pstand},COL.teal,TOOL,'pw');
// servant: skullcap, short jacket, a lantern on a pole
menFig('servant',(P,k)=>workerItems(P,{hat:'cap',tone:.1,young:1,pole:Q=>lanternPole(Q.wrN)}),{stand:RIG.lantern},[110,120,140],{elN:[20,-640],wrN:[92,-616],handN:'fist'},'walk');
// young scholar: no beard, a soft hood, slim robe in blue; bows with hands joined
menFig('youngsch',(P,k)=>personItems(P,{young:1,hat:'hood',tone:.07,hs:1.0,bag:150}),{stand:RIG.stand,bow:RIG.bowHands,point:RIG.point},[120,150,180],true,'walk');
// Daoist: a little crown, long robe with a dark border, horsetail whisk, gourd at the sash
menFig('daoist',(P,k)=>{ const it=personItems(P,{hat:'crown',beard:1,tone:.09,hs:1.04,bag:180,sash:K}); return [...it,...gourdItems(v_add(P.H,[70,60])),...whiskItems(P.wrN)]; },
  {stand:Object.assign({},RIG.stand,{elN:[30,-640],wrN:[110,-680],handN:'fist'})},[96,104,140],{elN:[30,-640],wrN:[110,-680],handN:'fist'},'walk');
// drinker: cup raised, jug in the other hand, swaying
menFig('drinker',(P,k)=>[...personItems(P,{hat:'futou',beard:'short',tone:.08,bag:160}),...jarItems(v_add(P.wrF,[10,120]),.55)],{stand:RIG.drink},[176,150,120]);
XFIG.drinker=(g,c)=>{ const {x,y,h,dir,t}=c, a=Math.sin(t*1.3+(c.o.ph||0))*.05; g.save(); g.translate(x,y); g.rotate(a*dir); figSprite(g,'drinker','stand',0,0,h,dir); g.restore(); };
// flute player
menFig('fluter',(P,k)=>[...personItems(P,{young:1,tone:.07,bag:150}),...fluteItems(v_add(P.head,[50,40]),300)],{stand:RIG.flute},[150,170,150]);
// old farmer: bald with grey wisps, bushy beard, stooped, a stick
menFig('oldfarmer',(P,k)=>{ const st=[[P.wrN[0]+6,P.wrN[1]-50],[P.wrN[0]+50,0]]; return workerItems(P,{bald:1,hat:'wisps',beard:'bushy',grey:1,tone:.1,pole:Q=>[['s',cr([st[0],st[1]]),7,.9,'n']]}); },
  {stand:RIG.oldStand},[140,130,110],{elN:[64,-590],wrN:[150,-610],handN:'fist',head:[74,-818],tilt:.32,N:[50,-754],shN:[0,-726],shF:[88,-730]},'pw');
XFIG.oldfarmer=((f)=>(g,c)=>f(g,Object.assign({},c,{o:Object.assign({pace:.45},c.o)})))(XFIG.oldfarmer);
// ---- variety among the everyday crowd: walkers, porters, seated guests and second scholars each drawn as a different man
const WALKV=[null,{hat:'straw',col:[150,140,96]},{hat:'cap',col:COL.teal,beard:'mous'},{bald:1,hat:'wisps',beard:'bushy',grey:1,col:COL.grey},{hat:'band',col:COL.sienna,beard:'stubble'},{cone:90,col:COL.indigo,beard:'short'}];
for(let v=1;v<WALKV.length;v++){ const o=WALKV[v], keys={}; for(const k in WWALK) keys[k]=paintFig(workerItems(WWALK[k],Object.assign({tone:.1},o)),o.col);
  keys.stand=paintFig(workerItems(Object.assign({},WWALK.B,{knN:[10,-266],anN:[0,-46],toeN:[120,-10],knF:[36,-266],anF:[40,-46],toeF:[160,-10]}),Object.assign({tone:.1},o)),o.col); defFig('walkv'+v,keys); }
{ const pk={}, bk={}; for(const k of ['pwA','pwB','pwC','pwD','pstand']){ const sw={pwA:14,pwB:0,pwC:-14,pwD:0,pstand:0}[k], kk=k.replace('pw','').replace('pstand','stand');
    pk[kk]=paintFig(workerItems(RIG[k],{hat:'straw',tone:.1,beard:'mous',pole:P=>porterPole(P,sw)}),[150,140,96]); bk[kk]=paintFig(workerItems(RIG[k],{hat:'cap',tone:.1,beard:'stubble',pole:P=>basketPole(P,sw)}),COL.indigo); }
  defFig('porterv',pk); defFig('porterbv',bk); }
function villager(g,x,y,h,ph,walk,dir=1,load='',v=0){ let nm=load==='wood'?'porter2':load==='basket'?'porter2b':load==='pole'?'poler':'walker2';
  if(nm==='poler'){ figCycle(g,'poler',['A','B'],ph/6.283*2,x,y,h,dir); return; }
  if(v){ if(nm==='walker2') nm='walkv'+(((v-1)%5)+1); else if(nm==='porter2'&&v%2) nm='porterv'; else if(nm==='porter2b'&&v%2) nm='porterbv'; }
  if(walk) figCycle(g,nm,WK4,ph/6.283*4*.8,x,y,h,dir); else figSprite(g,nm,'stand',x,y,h,dir); }
const SITV=[null,{young:1,hat:'hood',col:[120,150,180]},{hat:'futou',beard:'short',col:[150,130,110]},{bald:1,hat:'wisps',beard:'bushy',grey:1,col:COL.grey}];
for(let v=1;v<SITV.length;v++){ const o=Object.assign({hs:1.1},SITV[v]), P=i=>paintFig(i,o.col);
  defFig('sitv'+v,{lap:P(sitterItems(RIG.sitLap,o)),qin:P(sitterItems(RIG.sitQin,Object.assign({front:QIN,qinHands:1},o))),cup:P(sitterItems(RIG.sitCup,Object.assign({top:JAR},o))),read:P(sitterItems(RIG.sitRead,Object.assign({top:SCROLL},o)))}); }
function sitter(g,x,y,h,o={}){ const nm=o.monk?'msit2':o.v?'sitv'+o.v:'sit2', key=o.monk?'lap':['lap','qin','cup','read'].includes(o.pose)?o.pose:o.qin?'qin':o.cup?'cup':o.read?'read':'lap'; figSprite(g,nm,key,x,y,h*1.45,o.dir||1); }
// a second scholar: soft gauze cap, short beard, robe of brown
personFig('schb',{hat:'futou',beard:'short',tone:.07,hs:1.04,bag:160,paint:[150,128,104]},['stand','walkA','walkB','walkC','walkD','wave','point']);
XFIG.schb=(g,c)=>{ if(c.walking) figCycle(g,'schb',['walkA','walkB','walkC','walkD'],c.ph/6.283*4*.8,c.x,c.y,c.h,c.dir); else figSprite(g,'schb',c.o.pose||'stand',c.x,c.y,c.h,c.dir); };
// give each scene its mix of faces: the first scholar is the poet; others, and the guests, villagers and children, vary
function varify(sp){ if(sp._var||sp.novar) return; sp._var=1; const sd=sp.seed||7; let ns=0, nsit=0, nv=0, nk=0;
  for(const [ty,o] of sp.a||[]){ if(ty!=='fig'||o.ghost) continue; const k=o.k||'scholar';
    if(k==='scholar'){ ns++; if(ns>1&&o.v===undefined&&!Array.isArray(o.x)) o.k=ns%2===0?'youngsch':'schb'; }
    else if(k==='sitter'&&!o.monk){ nsit++; if(nsit>1&&o.v===undefined) o.v=((nsit+sd)%3)+1; }
    else if(k==='villager'&&o.v===undefined){ o.v=(sd+nv*3)%6; nv++; }
    else if(k==='child'&&o.v===undefined){ o.v=(sd+nk*2)%5; nk++; } } }

// ===== 96: children of every sort — boys with horn tufts, shaved little ones with a forelock, a page boy with his master's qin and books,
// a herd boy with his flute, a toddler in a red bib. (kid frame: 1000 units = the child's height; head centre ≈ head+[-6,58], scale .76)
function kidT(c,o){ const tl=o.tilt||0, hs=o.s||1; return a=>a.map(p=>{ const r=v_rot([p[0]*hs,p[1]*hs],tl); return [c[0]+r[0],c[1]+r[1]]; }); }
var KIDHAIR={
  // two small knots like horns, tied with red cord
  tufts2:(c,o)=>{ const ink=o.ink??.9, TP=kidT(c,o), it=kidHead(c,o).slice(0,-4);
    const b1=[[-96,-150],[-126,-176],[-120,-214],[-92,-218],[-72,-182]], b2=[[24,-172],[34,-208],[62,-222],[82,-200],[66,-168]];
    for(const B of [b1,b2]) it.push(['o',cr(TP(B),true),1],['f',cr(TP(B),true),.86,K,3],['s',cr(TP(B),true),1.6,ink,'l']);
    it.push(['f',cr(TP([[-100,-160],[-76,-170],[-72,-150],[-96,-144]]),true),.85,COL.verm,1],['f',cr(TP([[22,-178],[60,-184],[62,-166],[26,-160]]),true),.85,COL.verm,1]);
    return it; },
  // the crown shaved, a forelock over the brow and a tuft above each ear
  shaved:(c,o)=>{ const ink=o.ink??.9, TP=kidT(c,o), it=kidHead(c,o).slice(0,7);
    const scalp=[[104,-66],[112,-104],[72,-150],[0,-176],[-80,-160],[-134,-110],[-150,-30],[-138,36],[-112,80],[-96,16],[-60,-22],[-14,-52],[26,-72],[56,-46]];
    it.push(['o',cr(TP(scalp),true),1],['f',cr(TP(scalp),true),.08,[110,130,150],4],['f',cr(TP(scalp),true),.06,OCH,2],['s',cr(TP([[112,-104],[72,-150],[0,-176],[-80,-160],[-134,-110],[-150,-30],[-138,36]])),1.8,ink,'l']);
    const fl=[[66,-150],[94,-150],[110,-120],[100,-90],[84,-110],[70,-120]], e1=[[-118,-60],[-142,-80],[-150,-40],[-130,-20]], e2=[[-40,-170],[-60,-196],[-30,-204],[-16,-178]];
    for(const B of [fl,e1,e2]) it.push(['o',cr(TP(B),true),1],['f',cr(TP(B),true),.86,K,3],['s',cr(TP(B),true),1.4,ink,'l']);
    it.push(['f',cr(TP([[-44,-196],[-26,-200],[-28,-186],[-42,-184]]),true),.85,COL.verm,1]);
    return it; },
  // a herd boy's straw hat over the bun
  hat:(c,o)=>{ const ink=o.ink??.9, TP=kidT(c,o), it=kidHead(c,o).slice(0,-4), br=[[-210,-90],[-90,-150],[30,-168],[150,-140],[230,-80],[120,-60],[0,-56],[-120,-60]], cw=[[-90,-130],[-80,-200],[-20,-236],[50,-226],[90,-190],[96,-130]];
    it.push(['o',cr(TP(br),true),1],['f',cr(TP(br),true),.55,COL.straw,2],['s',cr(TP(br),true),2.2,ink,'i'],['o',cr(TP(cw),true),1],['f',cr(TP(cw),true),.62,COL.straw,2],['s',cr(TP(cw.slice(0,6))),2,ink,'i'],['f',ribbon(TP([[-90,-140],[0,-146],[96,-140]]),16,16,4),.7,K,1]);
    let wv=''; for(let k=1;k<8;k++){ const x=-200+k*52; wv+=cr(TP([[x*.4,-150],[x,-80]]))+' '; } it.push(['s',wv,1.1,ink*.45,'i',1]);
    return it; },
};
// a red bib over the chest, tied at the neck
function bibItems(P,o){ const ax=v_nrm(v_sub(P.N,P.H)), fw=[-ax[1],ax[0]], B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u], W=v_lerp(P.H,P.N,.3);
  const b=[B(P.N,-10,-30),B(P.N,60,-40),B(v_lerp(P.H,P.N,.6),104),B(W,70,-60),B(P.H,20,-20),B(W,-30,-40),B(v_lerp(P.H,P.N,.6),-20)];
  return [['o',cr(b,true),1],['f',cr(b,true),.75,COL.verm,2],['s',cr(b,true),2.4,.9,'l'],['f',cr([B(v_lerp(P.H,P.N,.55),30),B(v_lerp(P.H,P.N,.55),56,-20),B(v_lerp(P.H,P.N,.45),40,-40),B(v_lerp(P.H,P.N,.45),14,-20)],true),.7,COL.ochre,1],
    ['s',cr([B(P.N,-10,-30),B(P.N,-30,10),B(P.N,0,30)])+' '+cr([B(P.N,60,-40),B(P.N,40,0)]),1.6,.8,'i']]; }
// a wrapped qin slung on the back; a stack of books carried in the arms
function qinBack(P){ const a=v_add(P.N,[-160,-120]), b=v_add(P.H,[-40,140]), d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]], w=46;
  const sh=[v_add(a,v_mul(n,w)),v_add(b,v_mul(n,w*.8)),v_add(b,v_mul(n,-w*.8)),v_add(a,v_mul(n,-w))];
  return [['o',cr(sh,true),1],['f',cr(sh,true),.6,COL.indigo,2],['s',cr(sh,true),2.4,.9,'l'],['f',cr([v_add(a,v_mul(n,w)),v_add(a,v_mul(n,-w)),v_add(v_add(a,v_mul(d,-40)),v_mul(n,-10)),v_add(v_add(a,v_mul(d,-40)),v_mul(n,10))],true),.7,COL.verm,2],
    ['s',cr([v_lerp(a,b,.3).map((v,i)=>v+n[i]*w),v_lerp(a,b,.3).map((v,i)=>v-n[i]*w)])+' '+cr([v_lerp(a,b,.7).map((v,i)=>v+n[i]*w*.85),v_lerp(a,b,.7).map((v,i)=>v-n[i]*w*.85)]),2,.7,'i']]; }
function booksCarry(P){ const c=v_lerp(P.wrN,P.wrF,.5), it=[]; for(let k=0;k<3;k++){ const y=c[1]-20-k*34, x=c[0]-10+k*4, b=[[x-70,y],[x+70,y-4],[x+70,y+30],[x-70,y+34]];
    it.push(['o',cr(b.map(p=>[...p,1]),true),1],['f',cr(b.map(p=>[...p,1]),true),.55,[COL.indigo,COL.ochre,COL.teal][k],2],['s',cr([...b,b[0]].map(p=>[...p,1])),2,.85,'i'],['s',cr([[x-60,y+14],[x+60,y+12]]),1,.5,'w',1]); } return it; }
function kidFlute(P){ const m=v_add(P.head,[90,110]), b=v_add(m,[230,40]); let hl=''; for(let k=2;k<7;k++){ const p=v_lerp(m,b,k/9); hl+=cr([p,v_add(p,[2,-2])])+' '; } return [['s',cr([m,b]),9,.85,'n'],['s',hl,2.4,.3,'w',1]]; }
// poses
RIG.kidCarry=KID({elN:[0,-450],wrN:[96,-470],elF:[130,-470],wrF:[170,-484]});
RIG.kidFlute=KID({head:[30,-748],tilt:.06,elN:[30,-500],wrN:[120,-610],elF:[150,-520],wrF:[220,-610]});
RIG.kidWalkA=KID({knN:[56,-170],anN:[96,-40],toeN:[186,-12],knF:[-14,-168],anF:[-60,-56],toeF:[24,-12],elN:[-30,-430],wrN:[-6,-360],elF:[150,-440],wrF:[140,-370]});
RIG.kidWalkB=KID({knF:[56,-170],anF:[96,-40],toeF:[186,-12],knN:[-14,-168],anN:[-60,-56],toeN:[24,-12],elN:[-70,-430],wrN:[60,-380],elF:[110,-440],wrF:[60,-380]});
const CARRYW=o=>Object.assign({},o,{elN:[0,-450],wrN:[96,-470],elF:[130,-470],wrF:[170,-484]});
// boys of different looks: hair and the colours of their clothes
const BOYV=[null,{hair:'tufts2',col:COL.teal,sash:COL.verm},{hair:'shaved',col:COL.ochre,sash:COL.indigo},{hair:'tufts2',col:[150,160,190],sash:COL.ochre},{hair:'shaved',col:[190,120,110],sash:COL.teal,bib:1}];
for(let v=1;v<BOYV.length;v++){ const o=BOYV[v]; defFig('boy'+v,{stand:kidItems(RIG.kidStand,o),wave:kidItems(RIG.kidWave,o),runA:kidItems(RIG.kidRunA,o),runB:kidItems(RIG.kidRunB,o)}); }
function child(g,x,y,h,t,o={}){ const run=o.run||(Array.isArray(o.x)&&o.walk), nm=o.v?'boy'+(((o.v-1)%4)+1):'child2'; g.save(); g.translate(0,-Math.abs(Math.sin(t*4+(o.ph||0)))*h*.03);
  if(run) figCycle(g,nm,['runA','runB'],t*3,x,y,h,o.dir||1); else figSprite(g,nm,o.wave||o.pose==='wave'?'wave':'stand',x,y,h,o.dir||1); g.restore(); }
// page boy: horn tufts, his master's qin on his back, books in his arms; walks behind at a steady pace
{ const o={hair:'tufts2',col:[130,150,120],sash:COL.ochre,back:qinBack,carry:booksCarry};
  defFig('page',{stand:kidItems(RIG.kidCarry,o),walkA:kidItems(CARRYW(RIG.kidWalkA),o),walkB:kidItems(CARRYW(RIG.kidWalkB),o)}); }
XFIG.page=(g,c)=>{ const {o,t,x,y,h,dir}=c; if(c.walking) figCycle(g,'page',['walkA','walkB'],c.ph/6.283*2*.8,x,y-Math.abs(Math.sin(c.ph))*h*.01,h,dir); else figSprite(g,'page','stand',x,y,h,dir); };
// herd boy: straw hat, playing his flute
defFig('herdboy',{stand:kidItems(RIG.kidFlute,{hair:'hat',col:[150,140,96],sash:COL.indigo,carry:kidFlute}),walkA:kidItems(Object.assign({},RIG.kidWalkA,{elN:[30,-500],wrN:[120,-610],elF:[150,-520],wrF:[220,-610],head:[30,-748],tilt:.06}),{hair:'hat',col:[150,140,96],sash:COL.indigo,carry:kidFlute}),
  walkB:kidItems(Object.assign({},RIG.kidWalkB,{elN:[30,-500],wrN:[120,-610],elF:[150,-520],wrF:[220,-610],head:[30,-748],tilt:.06}),{hair:'hat',col:[150,140,96],sash:COL.indigo,carry:kidFlute})});
XFIG.herdboy=(g,c)=>{ const {o,t,x,y,h,dir}=c; if(c.walking) figCycle(g,'herdboy',['walkA','walkB'],c.ph/6.283*2*.7,x,y,h,dir); else figSprite(g,'herdboy','stand',x,y+Math.sin(t*2)*h*.004,h,dir); };
// toddler: shaved head with a forelock, red bib, arms out
defFig('toddler',{stand:kidItems(RIG.kidWave,{hair:'shaved',col:[236,226,200],sash:COL.verm,bib:1}),runA:kidItems(RIG.kidRunA,{hair:'shaved',col:[236,226,200],sash:COL.verm,bib:1}),runB:kidItems(RIG.kidRunB,{hair:'shaved',col:[236,226,200],sash:COL.verm,bib:1})});
XFIG.toddler=(g,c)=>{ const {o,t,x,y,h,dir}=c, run=o.run||(Array.isArray(o.x)&&o.walk); if(run) figCycle(g,'toddler',['runA','runB'],t*2.5,x,y,h,dir); else figSprite(g,'toddler','stand',x,y-Math.abs(Math.sin(t*3))*h*.02,h,dir); };

// ===== 97: varied land — each scene's far range painted in its own manner (rolling hills, a jagged range, ranges fading layer behind layer,
// one great mountain with trees on its shoulders, a plain with a far tree line); clusters of trees along the nearer hills;
// willows and roofs on the far shore of rivers; grass and stones along the near bank. Every scene keeps its own seed.
const FAR_STYLES=['hills','range','layers','grand','plain','range','layers','grand','hills'];
// a far tree no taller than a finger: a pine of stacked dabs, a round crown of dots, or bare twigs
function tinyTree(g,x,y,h,kind,a,seed){ const r=mulberry(seed), lean=(r()-.5)*h*.12; g.strokeStyle=rgba(K,a); g.lineCap='round'; g.lineWidth=Math.max(.6,h*.06);
  g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+lean*.3,y-h*.4,x+lean,y-h*.8); g.stroke(); g.fillStyle=rgba(K,a);
  if(kind==='pine'){ for(let k=0;k<4;k++){ const yy=y-h*(.36+k*.16), w=h*(.4-k*.08); g.fill(blobPath(x+lean*(.4+k*.15)+(r()-.5)*h*.06,yy,w,h*.06,seed+k,.35)); } }
  else if(kind==='bare'){ g.lineWidth=Math.max(.5,h*.035); for(let k=0;k<5;k++){ const b=y-h*(.3+r()*.45), s=k%2?1:-1; g.beginPath(); g.moveTo(x+lean*.5,b); g.lineTo(x+lean*.5+s*h*(.15+r()*.2),b-h*(.15+r()*.15)); g.stroke(); } }
  else { const cy=y-h*.72; for(let k=0;k<6;k++){ const a2=k/6*6.28+r(); g.fill(blobPath(x+lean+Math.cos(a2)*h*.16,cy+Math.sin(a2)*h*.12,h*(.13+r()*.08),h*(.11+r()*.06),seed+k*3,.3)); } } }
function farTrees(g,line,M,H,r,n,h0,h1,a,o={}){ const W=g.canvas.width/(LS||1); let placed=0;
  for(let c=0;c<(o.clusters||Math.max(2,Math.round(n/5)));c++){ const cx=r()*.92+.04, m=Math.max(2,Math.round(n/(o.clusters||Math.max(2,Math.round(n/5)))));
    if(o.avoid&&o.avoid.some(v=>Math.abs(v-cx)<.09)) continue;
    for(let k=0;k<m;k++){ const x=(cx+(r()-.5)*.07)*o.W, y=line(x)+H*.004, h=H*(h0+r()*(h1-h0)); tinyTree(g,x,y,h,o.kind||(r()<.5?'pine':'round'),a*(.7+r()*.3),(x|0)+k*31); placed++; } }
  return placed; }
function farLand(g,W,H,M,far,S,wet,hz,seed,r,sp,L){
  const R_=(o)=>{ const rg=ridge(W,H,o); if(L) (L.lands||(L.lands=[])).push({f:x=>rg.yAt(x+M),layer:'bg'}); return rg; };
  const base=wet?hz:(S==='valley'||S==='field')?.5:.6;
  let st=far; if(far==='hills'&&!sp.far&&sp.seed) st=FAR_STYLES[(sp.seed*7+3)%FAR_STYLES.length];
  const reflect=(rg,b)=>{ if(wet&&S!=='gorge'){ g.save(); g.translate(0,H*b*1.35+H*.004); g.scale(1,-.35); g.globalAlpha=.22; put(g,rg.c,-M,0); g.restore(); } };
  const winter=sp.wx==='snow', tk=()=>winter?'bare':undefined;
  if(st==='range'){ // a jagged range behind a nearer one, mist between
    const back=R_({base:base-.045,amp:.2,freq:3.4,ridged:true,seed:seed+11,dark:.22,fade:.16,tex:.06}); put(g,back.c,-M,0); mist2(g,W,H*(base-.03),H*.05,.55,r());
    const rg=R_({base,amp:.14,freq:2.6,ridged:true,seed:seed+1,dark:.42,fade:wet?.04:.24,tex:.12}); put(g,rg.c,-M,0); reflect(rg,base); }
  else if(st==='layers'){ // three ranges, each paler and further than the one before
    for(const [db,amp,fq,dk,sd] of [[-.09,.1,1.6,.14,21],[-.045,.11,2.1,.24,22],[0,.1,2.6,.38,1]]){ const rg=R_({base:base+db,amp,freq:fq,seed:seed+sd,dark:dk,fade:sd===1&&wet?.04:.18,tex:.08}); put(g,rg.c,-M,0);
      if(sd!==1) mist2(g,W,H*(base+db+.012),H*.035,.6,r()); else reflect(rg,base); } }
  else if(st==='grand'){ // one great mountain, trees along its shoulders, cloud across its waist
    const px=.18+((sp.seed*13)%64)/100, rg=R_({base,amp:wet?.24:.34,freq:1.05,peakAt:(W*px+M)/W,seed:seed+31,dark:.34,fade:wet?.06:.34,tex:.18}); put(g,rg.c,-M,0);
    farTrees(g,x=>rg.yAt(x+M),M,H,r,14,.012,.026,.3,{W,kind:tk()}); mist2(g,W,H*(base-(wet?.08:.13)),H*.05,.65,r()); reflect(rg,base); }
  else if(st==='plain'){ // a level plain: the faintest far hills and a long line of trees
    const back=R_({base:base-.03,amp:.06,freq:2,seed:seed+41,dark:.16,fade:.1,tex:.04}); put(g,back.c,-M,0);
    const rg=R_({base,amp:.035,freq:2.6,seed:seed+1,dark:.36,fade:wet?.04:.2,tex:.08}); put(g,rg.c,-M,0); farTrees(g,x=>rg.yAt(x+M),M,H,r,26,.01,.024,.42,{W,clusters:6,kind:tk()}); reflect(rg,base); }
  else { const amp=st==='flat'?.04:st==='mtn'?.26:.13, rg=R_({base,amp,freq:2.2,seed:seed+1,dark:st==='mtn'?.5:.4,fade:wet?.04:.28,tex:.12}); put(g,rg.c,-M,0); reflect(rg,base); }
}
// trees along the nearer hills; willows and a few roofs on a river's far shore
SETX.push((g,W,H,sp,L,ph)=>{ if(ph!=='mid'||!sp.seed||sp.s==='room'||sp.notrees) return; const r=mulberry(sp.seed*17+5), S=sp.s, winter=sp.wx==='snow';
  const avoid=[sp.fx??.5]; for(const [ty,o] of sp.a||[]) if(o&&(o.y==='r'||ty==='seat'||ty==='site'||ty==='perch')&&typeof o.x==='number') avoid.push(o.x);
  if((S==='field'||S==='valley')&&L.ridge&&r()<.7){ const n=6+Math.floor(r()*10);
    for(let c=0;c<2+Math.floor(r()*2);c++){ const cx=.06+r()*.88; if(avoid.some(v=>Math.abs(v-cx)<.1)) continue; const m=2+Math.floor(r()*Math.min(5,n/2));
      for(let k=0;k<m;k++){ const x=(cx+(r()-.5)*.06)*W, y=L.ridge(x)+H*(.004+r()*.01), h=H*(.035+r()*.035), kind=winter?'bare':r()<.5?'pine':'round';
        if(kind==='pine') inkPine(g,x,y,h,(x|0)+k,(r()-.5)*.3,.7); else tinyTree(g,x,y,h*1.1,kind,.55,(x|0)+k*7); } } }
  if((S==='river'||S==='shore')&&L.water&&r()<.6){ const y0=L.water;
    for(let c=0;c<2+Math.floor(r()*2);c++){ const cx=.05+r()*.9; if(avoid.some(v=>Math.abs(v-cx)<.08)) continue; const m=2+Math.floor(r()*4);
      for(let k=0;k<m;k++){ const x=(cx+(r()-.5)*.05)*W, h=H*(.018+r()*.02), kind=winter?'bare':r()<.4?'pine':'round'; tinyTree(g,x,y0,h,kind,.45,(x|0)+k*11);
        g.save(); g.translate(0,y0*2+H*.002); g.scale(1,-.5); g.globalAlpha=.25; tinyTree(g,x,y0,h,kind,.45,(x|0)+k*11); g.restore(); } }
    if(r()<.35){ const x=(.1+r()*.8)*W; if(!avoid.some(v=>Math.abs(v-x/W)<.1)) for(let k=0;k<3;k++){ const xx=x+k*W*.012, w=W*(.008+r()*.004); g.fillStyle=rgba(K,.4); g.beginPath(); g.moveTo(xx-w,y0-H*.006); g.quadraticCurveTo(xx,y0-H*.016,xx+w,y0-H*.006); g.lineTo(xx+w*.8,y0-H*.003); g.lineTo(xx-w*.8,y0-H*.003); g.closePath(); g.fill(); g.fillStyle=rgba(K,.18); g.fillRect(xx-w*.7,y0-H*.004,w*1.4,H*.004); } } } });
// grass and stones on the near bank
function bankGrass(g,T,t,wind){ for(const [bx,y,a0,l,w,k,ph] of T){ const a=a0+Math.sin(t*1.25+ph)*(.07+.06*wind)+.05*wind, c=Math.cos(a), sn=Math.sin(a), tx=bx+c*l*(1+.2*Math.sign(c)), ty=y+sn*l, mx=bx+c*l*.5, my=y+sn*l*.55, nx=-sn*w*.5, ny=c*w*.5;
  g.fillStyle=rgba(K,k); g.beginPath(); g.moveTo(bx-nx,y-ny); g.quadraticCurveTo(mx-nx,my-ny,tx,ty); g.quadraticCurveTo(mx+nx,my+ny,bx+nx,y+ny); g.closePath(); g.fill(); } }
SETX.push((g,W,H,sp,L,ph)=>{ if(ph!=='fg'||!sp.seed||!L.ground||sp.s==='room') return; const r=mulberry(sp.seed*23+9), k6=H/600, winter=sp.wx==='snow';
  const n=3+Math.floor(r()*5); for(let k=0;k<n;k++){ const x=r()*W, y=L.ground(x)+H*(.004+r()*.012), h=H*(.016+r()*.03), blades=5+Math.floor(r()*6);
    // the blades are kept, not painted into the layer: they are drawn each frame, bending with the air (bankGrass)
    for(let j=0;j<blades;j++){ const a=-Math.PI/2+(j/(blades-1)-.5)*1.4+(r()-.5)*.3, l=h*(.5+r()*.6), bx=x+(j-blades/2)*h*.05; (L.tufts||(L.tufts=[])).push([bx,y,a,l,Math.max(.8,1.4*k6),winter?.3:.55,k*1.9+j*.4]); } }
  const ns=Math.floor(r()*3); for(let k=0;k<ns;k++){ const x=r()*W, y=L.ground(x)+H*.012, w=H*(.018+r()*.03), p=blobPath(x,y-w*.35,w,w*.5,k*7+sp.seed,.25);
    g.fillStyle=rgba(P2,.9); g.fill(p); g.fillStyle=rgba(K,.16); g.fill(p); g.strokeStyle=rgba(K,.6); g.lineWidth=Math.max(.8,1.2*k6); g.stroke(p);
    g.fillStyle=rgba(K,.65); for(let j=0;j<4;j++) g.fill(blobPath(x+(r()-.5)*w*1.4,y-w*.75+r()*w*.2,w*.08,w*.05,k*11+j,.3)); } });

// ---- the sky lies behind the land: sun, moon and stars are clipped to the region above every hill line, far and middle
const CELEST={sun:1,moon:1,stars:1,rays:1,constel:1,milkyway:1,meteor:1,rainbow:1};
function skyClips(L,W,H,sp){ const M=L.M||0, lands=L.lands||[]; const mk_=layer=>{ const fs=lands.filter(e=>e.layer===layer).map(e=>e.f); if(!fs.length) return null;
    const p=new Path2D(), pts=[]; for(let x=-M-6;x<=W+M+6;x+=3){ let y=H*2; for(const f of fs){ const v=f(x); if(v<y) y=v; } pts.push([x,y+H*.004]); }
    p.moveTo(-M-6,-H); p.lineTo(W+M+6,-H); for(let k=pts.length-1;k>=0;k--) p.lineTo(pts[k][0],pts[k][1]); p.closePath(); return p; };
  L.clipBg=mk_('bg'); L.clipMid=mk_('mid');
  // a sun or moon placed where the hills would swallow it whole is lifted until it sits half-set on the hill line
  if(sp&&lands.length) for(const [ty,o] of sp.a||[]){ if((ty!=='sun'&&ty!=='moon')||o.z&&o.z!=='sky'||Array.isArray(o.y)||Array.isArray(o.x)||o.front) continue;
    if(o._y===undefined) o._y=o.y??(.2); o.y=o._y; const x=(o.x??.5)*W, r=(o.r??(ty==='sun'?.045:.07))*H; let yb=H*2; for(const e of lands){ const v=e.f(x); if(v<yb) yb=v; }
    if(o.y*H>yb-r*.25) o.y=(yb-r*.3)/H; } }

// ===== 98: for the poems of 1071 (Nos. 252–269): mourners in hemp, a hearse, Ouyang Xiu with his snowy beard and red cheeks,
// a poet in clothes too short, an old woman weaving sandals, a dancing poet with a flower in his hair; a rooster, a cold stove,
// a stone screen with a pine in its veins, the wind god, ghosts in the water, the chained water monster, a giant's bone,
// butterflies, a tumbleweed, ants, a man with a spade
// ---- heads: a long white beard and wine-red cheeks
BEARDS.white=(TP,ink)=>{ const bd=[[30,44],[46,52],[50,90],[40,150],[24,200],[8,230],[0,180],[-4,120],[6,70]];
  return [['f',cr(TP([[22,18],[34,30],[26,40],[14,32]]),true),.3,COL.verm,6],['o',cr(TP(bd),true),1],['f',cr(TP(bd),true),.12,[160,160,156],3],
    ['s',locks(TP([[38,50],[40,110],[28,170],[10,226]]),8,26,21,.3),1.3,ink*.45,'l'],['s',cr(TP([[46,27],[36,34],[22,44],[10,56]]))+' '+cr(TP([[48,28],[56,40],[58,56]])),1.8,ink*.5,'l'],
    ['s',cr(TP([[-12,30],[-4,52],[8,66]])),1.2,ink*.4,'l',1]]; };
// ---- poses
RIG.weep=Object.assign({},RIG.stand,{head:[42,-848],tilt:.4,N:[18,-790],elN:[34,-690],wrN:[70,-808],handN:'hidden',elF:[86,-640],wrF:[96,-590],handF:'hidden'});
RIG.sdA=Object.assign({},RIG.stand,{head:[30,-870],tilt:-.14,elN:[40,-760],wrN:[124,-870],handN:'hidden',elF:[-30,-700],wrF:[-80,-786],handF:'hidden',sway:22,knN:[34,-268],anN:[76,-44],toeN:[136,-10]});
RIG.sdB=Object.assign({},RIG.stand,{head:[38,-866],tilt:.12,elN:[-24,-700],wrN:[-90,-790],handN:'hidden',elF:[96,-770],wrF:[150,-880],handF:'hidden',sway:-20,knF:[40,-268],anF:[80,-44],toeF:[140,-10]});
RIG.tug=Object.assign({},RIG.stand,{head:[46,-852],tilt:.34,N:[22,-790],elN:[10,-620],wrN:[60,-480],handN:'fist',elF:[96,-620],wrF:[120,-486],handF:'fist'});
RIG.sitWeave=Object.assign({},RIG.sitLap,{elN:[50,-262],wrN:[150,-206],elF:[118,-272],wrF:[184,-214],handN:'open',handF:'open'});
const WEEPA={elN:[34,-690],wrN:[70,-808],handN:'hidden',elF:[86,-640],wrF:[96,-590],handF:'hidden',head:[42,-848],tilt:.4};
// ---- mourners in undyed hemp, a hemp band on the brow; they lift a sleeve to the eyes
menFig('mourner',(P,k)=>personItems(P,{hat:'band',bc:[226,220,204],tone:.05,bag:150,beard:k==='weep'?'mous':'stubble',sash:[200,190,170]}),{weep:RIG.weep,stand:RIG.stand},[214,208,192],WEEPA,'walk');
womanFig('mournerw',(P,k)=>wP(P,{hair:'kerchief',kc:[232,226,210],tone:.05,young:0,bag:120,sash:[200,190,170]}),{weep:RIG.weep},[214,208,192],RIG.weep);
// the poet weeping
menFig('schweep',(P,k)=>personItems(P,{beard:2,hs:1.1,bag:150,tone:.06}),{weep:RIG.weep},COL.bluegrey,WEEPA,'walk');
// Ouyang Xiu, the Old Drunkard: snowy beard, cheeks aglow, soft gauze cap; standing, raising his cup, talking; seated
menFig('sage',(P,k)=>personItems(P,{hat:'futou',beard:'white',hs:1.06,tone:.08,bag:170,sash:COL.verm}),{stand:RIG.stand,cup:RIG.drink,talk:RIG.point},[150,108,96],true,'walk');
{ const o={hat:'futou',beard:'white',hs:1.1}, P=i=>paintFig(i,[150,108,96]); defFig('sagesit',{lap:P(sitterItems(RIG.sitLap,o)),cup:P(sitterItems(RIG.sitCup,Object.assign({top:JAR},o)))}); }
XFIG.sagesit=(g,c)=>figSprite(g,'sagesit',c.o.cup?'cup':'lap',c.x,c.y,c.h*1.45,c.dir);
// the poet dancing with a flower in his hair
function flowerAt(p){ const it=[]; for(let k=0;k<5;k++){ const a=k*1.26, c=[p[0]+Math.cos(a)*12,p[1]+Math.sin(a)*12]; it.push(['f',cr(blob(c[0],c[1],13,11,k+3,.25,8),true),.8,COL.verm,1]); } it.push(['f',cr(blob(p[0],p[1],6,6,9,.2,6),true),.9,COL.ochre,1]); return it; }
defFig('schdance',{a:paintFig([...personItems(RIG.sdA,{beard:2,hs:1.1,bag:180,tone:.06,sway:22}),...flowerAt(v_add(RIG.sdA.head,[-20,-100]))],COL.bluegrey),b:paintFig([...personItems(RIG.sdB,{beard:2,hs:1.1,bag:180,tone:.06,sway:-20}),...flowerAt(v_add(RIG.sdB.head,[-14,-102]))],COL.bluegrey)});
XFIG.schdance=(g,c)=>figCycle(g,'schdance',['a','b'],c.t*.5+(c.o.ph||0),c.x,c.y,c.h,c.dir);
// a poor old poet in a short ragged coat, tugging it down toward his shins; patches on the cloth
function patchItems(P){ const B=spineB(P), it=[]; for(const [p,f,u,w] of [[P.N,30,-120,30],[P.H,-30,40,36],[P.H,40,-60,28]]){ const c=B(p,f,u), sh=wob([[c[0]-w,c[1]-w*.7],[c[0]+w,c[1]-w*.8],[c[0]+w*1.1,c[1]+w*.7],[c[0]-w*.9,c[1]+w*.8]],4,(w*7)|0);
  it.push(['f',cr(sh.map(q=>[...q,1]),true),.35,COL.sienna,1],['s',cr([...sh,sh[0]].map(q=>[...q,1])),1.4,.7,'i']); } return it; }
menFig('tattered',(P,k)=>workerItems(P,{beard:2,tone:.1,roll:.2,hs:1.04,over:Q=>patchItems(Q)}),{tug:RIG.tug},[130,126,116]);
// an old woman seated weaving straw sandals; a finished pair beside her
function sandalPair(x,y){ const it=[]; for(const dx of [0,70]){ const s=wob([[x+dx-30,y],[x+dx-26,y-16],[x+dx+40,y-18],[x+dx+48,y-4],[x+dx+40,y+6],[x+dx-24,y+6]],2,dx+3); it.push(['o',cr(s,true),1],['f',cr(s,true),.6,COL.straw,1],['s',cr(s,true),1.4,.8,'i'],['s',cr([[x+dx-10,y-16],[x+dx+6,y-34],[x+dx+24,y-16]]),1.4,.8,'i']); } return it; }
function strawSheaf(a,b){ const r=mulberry(4); let d=''; for(let k=0;k<14;k++) d+=cr([v_add(a,[(r()-.5)*30,(r()-.5)*20]),v_add(v_lerp(a,b,.5),[(r()-.5)*40,10]),v_add(b,[(r()-.5)*80,(r()-.5)*20])])+' '; return [['s',d,1.4,.7,'l']]; }
defFig('sandalmaker',{a:paintFig([...sitterItems(RIG.sitWeave,{woman:1,hair:'low',grey:1,hs:.98,young:0,tone:.08}),...strawSheaf(v_add(RIG.sitWeave.wrN,[10,10]),[RIG.sitWeave.wrN[0]+150,-4]),...sandalPair(260,-6)],COL.grey)});
XFIG.sandalmaker=(g,c)=>figSprite(g,'sandalmaker','a',c.x,c.y,c.h*1.45,c.dir);
// a man with a spade on his shoulder (Liu Ling's servant: "bury me where I fall")
function spadeItems(a,b){ const d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]], bl=[v_add(b,v_mul(n,-34)),v_add(b,v_mul(n,34)),v_add(v_add(b,v_mul(d,110)),v_mul(n,30)),v_add(v_add(b,v_mul(d,124)),v_mul(n,0)),v_add(v_add(b,v_mul(d,110)),v_mul(n,-30))];
  return [['s',cr([a,b]),7,.9,'n'],['o',cr(bl,true),1],['f',cr(bl,true),.7,COL.grey,2],['s',cr(bl,true),2.2,.9,'i'],['s',cr([v_add(a,v_mul(n,-24)),v_add(a,v_mul(n,24))]),6,.9,'n']]; }
menFig('spademan',(P,k)=>workerItems(P,{hat:'cap',tone:.1,young:1,pole:Q=>spadeItems(v_add(Q.wrN,[70,60]),v_add(Q.wrN,[-260,-220]))}),{stand:RIG.pstand},[140,130,110],TOOL,'pw');
// ---- a rooster: tall red comb, hackles, sickle tail; it crows with head thrown back
function roosterItems(crow,broken){ const ink=.88, it=[], R=[188,110,60], hd=crow?[-30,-60]:[0,0], H_=p=>[p[0]+hd[0],p[1]+hd[1]];
  const tail=broken?[[[-140,-400],[-196,-500],[-236,-470],[-224,-410]],[[-150,-380],[-206,-440],[-232,-414],[-214,-370]],[[-150,-360],[-190,-392],[-206,-372],[-190,-344]]]:[[[-140,-400],[-250,-640],[-340,-560],[-330,-400]],[[-150,-380],[-230,-560],[-300,-500],[-290,-360]],[[-150,-360],[-210,-470],[-260,-420],[-250,-320]]];
  for(const [k,T] of tail.entries()){ const rb=ribbon(T,30-k*6,8,5); it.push(['o',rb,1],['f',rb,.75,[40,56,52],3],['s',rb,1.6,ink,'l']); }
  if(broken){ let rg=''; for(const T of tail){ const e=T[T.length-1]; rg+=cr([e,v_add(e,[-14,10])])+' '+cr([e,v_add(e,[-6,18])])+' '+cr([e,v_add(e,[4,14])])+' '; } it.push(['s',rg,1.6,ink*.8,'l']); }
  for(const x of [-10,40]){ const L=[[x,-250],[x+6,-120],[x-4,-20]]; it.push(['f',ribbon(L,16,12,4),.6,COL.ochre,1],['s',cr(L),2,ink,'i'],['s',cr([[x-4,-20],[x+40,-6]])+' '+cr([[x-4,-20],[x-36,-6]])+' '+cr([[x-4,-20],[x+10,-2]]),2.2,ink,'i']); }
  const body=wob([[-170,-330],[-120,-440],[0,-470],[110,-450],[160,-380],[140,-290],[60,-230],[-90,-240]],4,3); it.push(['o',cr(body,true),1],['f',cr(body,true),.58,R,3],['s',cr(body,true),2.6,ink,'l']);
  const wing=[[-110,-410],[30,-430],[80,-360],[-20,-300],[-130,-320]]; it.push(['f',cr(wing,true),.55,[120,70,40],2],['s',cr(wing,true),1.8,ink,'l'],['s',cr([[-90,-380],[40,-390]])+' '+cr([[-80,-350],[50,-360]]),1.2,ink*.6,'l',1]);
  const neck=[[50,-440],[80,-590].map((v,i)=>v+hd[i]*.5),H_([130,-680]),H_([190,-670]),[190,-580].map((v,i)=>v+hd[i]*.5),[150,-450]]; it.push(['o',cr(neck,true),1],['f',cr(neck,true),.62,[214,156,80],3],['s',cr(neck,true),2.2,ink,'l']);
  let hk=''; for(let k=0;k<7;k++){ const u=k/7; hk+=cr([v_lerp([90,-600],H_([150,-680]),u),v_lerp([110,-480],[150,-470],u)])+' '; } it.push(['s',hk,1.2,ink*.5,'l',1]);
  const head=[[130,-700],[150,-742],[200,-742],[216,-706],[196,-680],[150,-674]].map(H_); it.push(['o',cr(head,true),1],['f',cr(head,true),.6,[214,156,80],2],['s',cr(head,true),2,ink,'i']);
  it.push(['f',cr([[140,-740],[150,-790],[165,-752],[178,-804],[190,-754],[205,-792],[212,-736]].map(H_),true),.88,COL.verm,1],['f',cr([[200,-690],[212,-656],[196,-646],[188,-678]].map(H_),true),.85,COL.verm,1]);
  if(crow) it.push(['d',cr([[212,-716],[256,-736],[214,-708]].map(H_),true),.9],['d',cr([[212,-700],[250,-684],[212,-694]].map(H_),true),.9]); else it.push(['d',cr([[212,-714],[252,-702],[212,-696]].map(H_),true),.9]);
  it.push(['d',cr(blob(...H_([180,-714]),6,6,3,.2,6),true),.95]);
  return paintFig(it); }
defFig('rooster',{stand:roosterItems(false),crow:roosterItems(true)});
{ const WH={'188,110,60':[234,230,220],'214,156,80':[240,236,226],'120,70,40':[206,202,192],'40,56,52':[214,212,204]},
    wht=it=>it.map(x=>x&&x[0]==='f'&&Array.isArray(x[3])&&WH[x[3].join(',')]?['f',x[1],Math.min(.9,x[2]+.1),WH[x[3].join(',')],x[4]]:x);
  defFig('roosterW',{stand:wht(roosterItems(false)),crow:wht(roosterItems(true))}); }
// the cock that pecked off its own tail (斷尾): broken:1, with white:1 or without
defFig('roosterB',{stand:roosterItems(false,1),crow:roosterItems(true,1)});
{ const WH={'188,110,60':[234,230,220],'214,156,80':[240,236,226],'120,70,40':[206,202,192],'40,56,52':[214,212,204]},
    wht=it=>it.map(x=>x&&x[0]==='f'&&Array.isArray(x[3])&&WH[x[3].join(',')]?['f',x[1],Math.min(.9,x[2]+.1),WH[x[3].join(',')],x[4]]:x);
  defFig('roosterWB',{stand:wht(roosterItems(false,1)),crow:wht(roosterItems(true,1))}); }
XACT.rooster=(g,c)=>{ const {o,t,x,y,H,dir}=c, cr_=o.crow&&Math.sin(t*.8+c.i)>0; figDraw(g,(o.white?'roosterW':'rooster')+(o.broken?'B':''),x,y,H*(o.ss||.08),dir,{a:cr_?'crow':'stand',paint:true}); };
// ---- a kitchen stove of beaten earth, an iron pot, a chimney; cold, or with a fire in its mouth
function stoveItems(){ const ink=.85, it=[], E=[176,152,120];
  const ch=wob([[300,-380],[296,-900],[384,-904],[380,-380]],5,7); it.push(['o',cr(ch,true),1],['f',cr(ch,true),.5,E,3],['s',cr(ch,true),2.4,ink,'l']);
  const body=wob([[-430,0],[-446,-380],[440,-386],[452,0]],6,3); it.push(['o',cr(body,true),1],['f',cr(body,true),.5,E,3],['s',cr(body,true),2.8,ink,'l']);
  it.push(['f',cr([[-446,-380],[440,-386],[452,-350],[-452,-344]],true),.4,[120,100,80],2]);
  const mouth=[[-120,0],[-124,-170],[-60,-230],[60,-232],[124,-172],[120,0]]; it.push(['o',cr(mouth,true),1],['f',cr(mouth,true),.85,K,2],['s',cr(mouth,true),2.4,ink,'i']);
  let ash=''; for(let k=0;k<8;k++) ash+=cr(blob(-80+k*22,-14,8,4,k,.3,6),true)+' '; it.push(['f',ash,.5,[150,146,140],1]);
  const pot=[[-270,-380],[-226,-466],[226,-468],[270,-382]]; it.push(['o',cr(pot,true),1],['f',cr(pot,true),.75,K,2],['s',cr(pot,true),2.4,ink,'i']);
  const lid=[[-210,-466],[-120,-520],[0,-540],[120,-520],[210,-466]]; it.push(['f',cr(lid,true),.55,WOOD,2],['s',cr(lid,true),2.2,ink,'i'],['f',cr(blob(0,-548,26,12,5,.2,8),true),.7,WOOD,1]);
  let cr_=''; for(let k=0;k<6;k++){ const x=-380+k*140; cr_+=cr([[x,-300+((k*37)%60)],[x+30,-220],[x+10,-140]])+' '; } it.push(['s',cr_,1.6,ink*.4,'l',1]);
  for(let k=0;k<4;k++){ const y=-20-k*26, x=520+(k%2)*20; it.push(['f',ribbon([[x-60,y],[x+120,y-10]],18,16,3),.55,SIEN,2],['s',cr([[x-60,y],[x+120,y-10]]),1.4,ink,'l']); }
  return paintFig(it); }
defFig('stove',{a:stoveItems()});
XACT.stove=(g,c)=>{ const {o,t,x,y,H,dir}=c, s=H*(o.ss||.2); figDraw(g,'stove',x,y,s,dir,{a:'a',paint:true});
  if(o.fire){ for(let k=0;k<5;k++){ const fx=x+dir*(-.08+k*.04)*s, fh=s*(.12+.06*Math.sin(t*9+k*1.7)); g.fillStyle=rgba(k%2?[240,150,60]:[220,80,40],.85); g.beginPath(); g.moveTo(fx-s*.03,y-s*.01); g.quadraticCurveTo(fx-s*.02,y-fh*.6,fx+Math.sin(t*7+k)*s*.01,y-fh); g.quadraticCurveTo(fx+s*.02,y-fh*.6,fx+s*.03,y-s*.01); g.closePath(); g.fill(); } } };
// ---- a screen of veined stone in a carved stand; in its veins, in ink of its own, a lone pine on a snowy ridge, a sun and a thread of smoke
function stoneScreenItems(){ const ink=.85, it=[], fr=[[-480,-1040,1],[-200,-1046],[180,-1044],[480,-1048,1],[486,-650],[490,-250,1],[0,-246],[-490,-242,1],[-486,-640]], sl=[[-420,-984,1],[0,-990],[422,-992,1],[426,-640],[430,-300,1],[0,-296],[-430,-292,1],[-424,-640]];
  for(const [x0,x1] of [[-470,-300],[300,470]]){ const ft=[[x0-40,0],[x0-20,-70],[x1+20,-70],[x1+40,0],[ (x0+x1)/2,-24]]; it.push(['o',cr(ft,true),1],['f',cr(ft,true),.7,WOOD,2],['s',cr(ft,true),2.4,ink,'i']); }
  for(const x of [-390,390]) it.push(['f',ribbon([[x,-60],[x,-260]],40,40,3),.7,WOOD,2],['s',cr([[x-20,-60],[x-20,-260]])+' '+cr([[x+20,-60],[x+20,-260]]),2.2,ink,'i']);
  const ap=[[-380,-250],[380,-250],[360,-170],[200,-150],[0,-200],[-200,-150],[-360,-170]]; it.push(['o',cr(ap,true),1],['f',cr(ap,true),.6,WOOD,2],['s',cr(ap,true),2,ink,'i'],['s',cr([[-160,-200],[-80,-180],[0,-214],[80,-180],[160,-200]]),1.6,ink*.7,'i']);
  it.push(['o',cr(fr,true),1],['f',cr(fr,true),.72,WOOD,2],['s',cr(fr,true),2.6,ink,'i'],['o',cr(sl,true),1],['f',cr(sl,true),.5,[214,208,194],2]);
  it.push(['k',cr(sl,true)]);
  let vein=''; const r=mulberry(12); for(let k=0;k<7;k++){ const y=-960+k*100+(r()-.5)*40; vein+=cr([[-440,y],[-200,y+(r()-.5)*60],[60,y+(r()-.5)*80],[440,y+(r()-.5)*60]])+' '; } it.push(['s',vein,1.2,.25,'l',1]);
  const ridge=[[-440,-420],[-300,-520],[-160,-600],[-20,-640],[110,-700],[240,-660],[440,-560]];
  it.push(['f',cr([...ridge,[440,-280],[-440,-280]],true),.28,K,14],['f',cr([...ridge.map(p=>[p[0],p[1]+30]),[440,-480],[-440,-360]],true),.85,P2,8],['s',cr(ridge),3,ink*.8,'l']);
  it.push(...pineItems(80,-668,320,121,.45));
  it.push(['f',cr(blob(-250,-860,52,50,4,.08,12),true),.32,COL.verm,10],['s',cr([[-330,-560],[-300,-660],[-340,-760],[-300,-880]]),2.2,ink*.35,'l']);
  it.push(['K']);
  return paintFig(it); }
SPRITES.stonescreen=[1.1,1.15,(g,s,o)=>figDraw(g,'stonescreen',0,0,s,1,{a:'a',paint:true})];
defFig('stonescreen',{a:stoneScreenItems()});
// ---- the wind god: a cloud with puffed cheeks, blowing
function windGodItems(){ const ink=.85, it=[], r=mulberry(21);
  const lobes=[[-260,-520,190,150],[-60,-640,220,170],[160,-560,200,160],[-120,-400,240,140],[120,-380,220,130],[-330,-380,150,110],[300,-440,150,120]];
  for(const [x,y,rx,ry] of lobes){ const b=blob(x,y,rx,ry,(x*7+y)|0,.12,14); it.push(['o',cr(b,true),1],['f',cr(b,true),.1,[120,130,150],8]); }
  let curl=''; for(const [x,y,rx,ry] of lobes){ const a0=r()*6; curl+=cr([[x+Math.cos(a0)*rx*.9,y+Math.sin(a0)*ry*.9],[x+Math.cos(a0+.6)*rx*.8,y+Math.sin(a0+.6)*ry*.8],[x+Math.cos(a0+1)*rx*.5,y+Math.sin(a0+1)*ry*.5],[x+Math.cos(a0+1.6)*rx*.4,y+Math.sin(a0+1.6)*ry*.4]])+' '; } it.push(['s',curl,2.4,ink*.6,'l']);
  for(const [x,y,rx,ry] of lobes){ const b=blob(x,y,rx,ry,(x*7+y)|0,.12,14); it.push(['s',cr(b.slice(8,14)),2.6,ink*.75,'l']); }
  // the face, turned to blow toward +x
  const face=[[60,-600],[200,-620],[290,-560],[310,-470],[260,-400],[150,-380],[60,-420],[30,-510]]; it.push(['o',cr(face,true),1],['f',cr(face,true),.3,OCH,6]);
  for(const [x,y] of [[170,-470],[250,-450]]) it.push(['s',cr(blob(x,y,44,40,(x)|0,.1,10).slice(0,6)),2,ink*.7,'l']);
  it.push(['s',cr([[130,-560],[160,-552],[190,-560]])+' '+cr([[220,-570],[245,-562],[262,-570]]),2.6,ink,'i'],['s',cr([[120,-590],[160,-610],[200,-596]])+' '+cr([[214,-604],[250,-616],[276,-600]]),4,ink,'n']);
  it.push(['s',cr([[230,-540],[246,-500],[236,-490]]),2,ink*.8,'i'],['d',cr(blob(300,-470,18,14,7,.2,8),true),.85],['f',cr([[296,-470],[340,-480],[340,-460]],true),.5,P2,3]);
  let br=''; for(let k=0;k<9;k++){ const x=60+k*26; br+=cr([[x,-390],[x-10-k*3,-330],[x-30-k*5,-280]])+' '; } it.push(['s',br,2,ink*.6,'l']);
  return paintFig(it); }
defFig('windgod',{a:windGodItems()});
XACT.windgod=(g,c)=>{ const {o,t,x,y,H,dir}=c, s=H*(o.ss||.3), bob=Math.sin(t*.6)*s*.02; figDraw(g,'windgod',x,y+bob,s,dir,{a:'a',paint:true});
  const mx=x+dir*s*.32, my=y+bob-s*.47; g.save(); g.lineCap='round'; for(let k=0;k<7;k++){ const off=(k-3)*s*.03, L=s*(1.1+k%3*.3); g.setLineDash([s*.14,s*.08]); g.lineDashOffset=-t*s*.6-k*s*.05; g.strokeStyle=rgba(K,.22+(k%2)*.1); g.lineWidth=Math.max(1,s*.006);
    g.beginPath(); g.moveTo(mx,my+off*.3); g.bezierCurveTo(mx+dir*L*.3,my+off,mx+dir*L*.6,my+off*2+Math.sin(t*2+k)*s*.03,mx+dir*L,my+off*3); g.stroke(); } g.restore(); };
// ---- shadowy things under the water: wide eyes, fins, trailing limbs
function wghostItems(v){ const r=mulberry(30+v), it=[], b=wob(v===0?[[-200,-60],[-120,-160],[60,-170],[200,-80],[180,40],[-140,50]]:v===1?[[-160,-120],[-40,-220],[120,-180],[180,-40],[60,60],[-120,40]]:[[-220,-20],[-80,-120],[120,-120],[240,-30],[100,60],[-160,60]],10,v+3);
  it.push(['f',cr(b,true),.55,K,14],['f',cr(b,true),.3,[60,80,90],6]);
  for(let k=0;k<4;k++){ const a=[(r()-.5)*200,30], e=[a[0]+(r()-.5)*200,a[1]+120+r()*120]; it.push(['s',cr([a,v_lerp(a,e,.5).map((x,i)=>x+(i?0:(r()-.5)*60)),e]),4,.5,'l']); }
  for(const ex of v===1?[40]:[20,90]){ it.push(['f',cr(blob(ex,-100,22,18,ex,.15,9),true),.9,[230,226,200],2],['d',cr(blob(ex+6,-98,8,9,ex+1,.2,7),true),.95]); }
  it.push(['s',cr([[0,-40],[60,-30],[120,-44]]),2.2,.6,'i'],['s',cr([[-180,-40],[-260,-120]])+' '+cr([[-180,-20],[-270,20]]),3,.4,'l']);
  return it; }
defFig('wghost',{a:wghostItems(0),b:wghostItems(1),c:wghostItems(2)});
XACT.wghosts=(g,c)=>{ const {o,t,x,y,H,W}=c, n=o.n||3, s=H*(o.ss||.08); for(let k=0;k<n;k++){ const xx=x+(k-(n-1)/2)*W*(o.spread||.12)+Math.sin(t*.4+k*2)*W*.02, yy=y+((k*37)%5)*H*.02+Math.sin(t*.7+k)*H*.01;
  g.save(); g.globalAlpha=(o.k??.7)*(.6+.4*Math.sin(t*.5+k*1.3)); figDraw(g,'wghost',xx,yy,s,k%2?-1:1,{a:['a','b','c'][k%3]}); g.restore(); } };
// ---- Wuzhiqi, the water monster Yu chained under the mountain: an ape with a white head and gold eyes, an iron chain at its neck
function wuzhiqiItems(){ const ink=.88, it=[], B=[96,110,104];
  const body=wob([[-260,0],[-280,-260],[-200,-460],[-60,-520],[80,-500],[200,-420],[240,-240],[220,0]],6,4); it.push(['o',cr(body,true),1],['f',cr(body,true),.6,B,3],['s',cr(body,true),2.8,ink,'l']);
  let fur=''; const r=mulberry(9); for(let k=0;k<26;k++){ const x=-240+r()*460, y=-60-r()*420; fur+=cr([[x,y],[x-10+(r()-.5)*10,y+40]])+' '; } it.push(['s',fur,1.4,ink*.55,'l',1]);
  for(const [s0,e0,w0] of [[[-220,-420],[-420,-300],[-470,-80]],[[180,-400],[380,-300],[430,-90]]].map(a=>[...a])){ const A=[s0,v_lerp(s0,e0,.5),e0,w0]; const rb=ribbon(A,70,40,5); it.push(['o',rb,1],['f',rb,.6,B,3],['s',rb,2.6,ink,'l']);
    let cl=''; for(let k=0;k<4;k++) cl+=cr([w0,v_add(w0,[(k-1.5)*24,50+((k*13)%20)])])+' '; it.push(['s',cl,4,ink,'n']); }
  const head=wob([[-130,-480],[-150,-620],[-60,-720],[80,-720],[150,-620],[130,-480],[0,-450]],5,6); it.push(['o',cr(head,true),1],['f',cr(head,true),.85,[236,232,222],3],['s',cr(head,true),2.4,ink,'l']);
  let mane=''; for(let k=0;k<14;k++){ const a=Math.PI*(1.05+k/13*.9), p=[Math.cos(a)*150,-600+Math.sin(a)*130]; mane+=cr([p,[p[0]*1.4,p[1]-60+Math.sin(k)*20]])+' '; } it.push(['s',mane,2,ink*.7,'l']);
  for(const ex of [-50,50]) it.push(['f',cr(blob(ex,-610,24,18,ex+2,.1,9),true),.9,COL.ochre,1],['d',cr(blob(ex+4,-610,8,10,ex+5,.2,7),true),.95],['s',cr([[ex-34,-640],[ex,-656],[ex+30,-640]]),3,ink,'n']);
  const muz=[[-70,-580],[70,-580],[90,-520],[50,-470],[-50,-470],[-90,-520]]; it.push(['f',cr(muz,true),.55,[150,140,130],3],['s',cr(muz.slice(1,6)),2,ink,'l'],['s',cr([[-80,-660],[-30,-676],[30,-676],[80,-660]]),5,ink,'n'],
    ['d',cr(blob(-14,-560,6,9,3,.2,6),true),.9],['d',cr(blob(14,-560,6,9,4,.2,6),true),.9],['s',cr([[-60,-512],[-20,-498],[20,-498],[60,-512]]),3,ink,'i'],['d',cr([[-40,-508],[-34,-480],[-26,-504]],true),.95],['d',cr([[26,-504],[34,-480],[40,-508]],true),.95]);
  let hair=''; for(let k=0;k<18;k++){ const a=Math.PI*(1.0+k/17), p=[Math.cos(a)*150,-610+Math.sin(a)*140]; hair+=cr([p,[p[0]*1.5+(k%2?20:-20),p[1]-80+Math.sin(k*1.7)*30],[p[0]*1.9,p[1]-40]])+' '; } it.push(['s',hair,2.2,ink*.55,'l']);
  // the collar and chain running off to a stake
  it.push(['f',ribbon([[-140,-470],[0,-440],[140,-470]],30,30,4),.8,[90,90,96],2],['s',cr([[-140,-484],[0,-454],[140,-484]])+' '+cr([[-140,-456],[0,-426],[140,-456]]),2,ink,'i']);
  for(let k=0;k<9;k++){ const p=v_lerp([150,-460],[700,-80],k/8), lk=wob([[p[0]-30,p[1]-14],[p[0]+30,p[1]-16],[p[0]+32,p[1]+14],[p[0]-28,p[1]+16]],3,k); it.push(['s',cr(lk,true),5,ink,'n']); }
  const st=[[680,-120],[720,-130],[730,40],[690,40]]; it.push(['f',cr(st,true),.75,K,2],['s',cr(st,true),2,ink,'i']);
  return paintFig(it); }
defFig('wuzhiqi',{a:wuzhiqiItems()});
XACT.wuzhiqi=(g,c)=>{ const {o,t,x,y,H,dir}=c, s=H*(o.ss||.3); g.save(); g.translate(x,y); g.rotate(Math.sin(t*1.7)*.04); figDraw(g,'wuzhiqi',0,0,s,dir,{a:'a',paint:true}); g.restore();
  g.save(); g.strokeStyle=rgba(K,.35); g.lineWidth=Math.max(1,s*.006); for(let k=0;k<4;k++){ const w=s*(.5+k*.25), ph=t*1.2+k; g.beginPath(); for(let i=0;i<=24;i++){ const u=i/24, xx=x-w+2*w*u, yy=y+s*.01*k+Math.sin(u*12+ph)*s*.008; i?g.lineTo(xx,yy):g.moveTo(xx,yy); } g.stroke(); } g.restore(); };
// ---- a giant's bone half sunk in the bank
function boneItems(){ const ink=.85, it=[], sh=wob([[-470,-60],[-500,-130],[-430,-170],[-380,-120],[-300,-100],[300,-120],[380,-150],[440,-120],[480,-60],[420,-10],[360,-40],[-300,-30],[-380,-10],[-450,0]],5,3);
  it.push(['o',cr(sh,true),1],['f',cr(sh,true),.55,[226,214,186],3],['s',cr(sh,true),2.6,ink,'l'],['s',cr([[-280,-80],[0,-70],[280,-84]])+' '+cr([[-100,-90],[-40,-60]]),1.4,ink*.5,'l',1]);
  let d=''; for(let k=0;k<30;k++){ const x=100+((k*53)%400), y=-70+((k*17)%60); d+=cr([[x,y],[x+16,y+6]])+' '; } it.push(['f',cr([[80,-20],[200,-110],[520,-130],[560,40],[60,40]],true),.4,SIEN,6],['s',d,1.4,ink*.5,'l']);
  return paintFig(it); }
defFig('bigbone',{a:boneItems()});
XACT.bigbone=(g,c)=>{ const {o,x,y,H,dir}=c; figDraw(g,'bigbone',x,y,H*(o.ss||.08),dir,{a:'a',paint:true}); };
// ---- butterflies dancing round a point
XACT.butterflies=(g,c)=>{ const {o,t,x,y,H}=c, n=o.n||3, s=H*(o.ss||.02); for(let k=0;k<n;k++){ const bx=x+Math.sin(t*.7+k*2.1)*H*.08+Math.sin(t*1.9+k)*H*.02, by=y+Math.cos(t*.9+k*1.7)*H*.05, f=Math.abs(Math.sin(t*9+k*2)), col=k%2?[236,206,110]:[244,240,226];
  g.save(); g.translate(bx,by); g.rotate(Math.sin(t+k)*.3); for(const sd of [-1,1]){ g.save(); g.scale(sd*(.25+.75*f),1); g.fillStyle=rgba(col,.9); g.fill(blobPath(s*.55,-s*.25,s*.55,s*.42,k*5+1,.25)); g.fill(blobPath(s*.4,s*.3,s*.36,s*.3,k*5+2,.25)); g.strokeStyle=rgba(K,.6); g.lineWidth=Math.max(.5,s*.06); g.stroke(blobPath(s*.55,-s*.25,s*.55,s*.42,k*5+1,.25)); g.fillStyle=rgba(K,.55); g.fill(blobPath(s*.75,-s*.35,s*.12,s*.1,k*5+3,.3)); g.restore(); }
  g.strokeStyle=rgba(K,.85); g.lineWidth=Math.max(.8,s*.12); g.beginPath(); g.moveTo(0,-s*.4); g.lineTo(0,s*.4); g.stroke(); g.lineWidth=Math.max(.4,s*.04); g.beginPath(); g.moveTo(0,-s*.4); g.lineTo(-s*.2,-s*.8); g.moveTo(0,-s*.4); g.lineTo(s*.2,-s*.8); g.stroke(); g.restore(); } };
// ---- a tumbleweed rolling and bounding before the wind
function tumbleItems(){ const r=mulberry(44), it=[]; let d=''; for(let k=0;k<40;k++){ const a=r()*6.28, b=a+1+r()*2, rr=200+r()*120; d+=cr([[Math.cos(a)*rr,-300+Math.sin(a)*rr],[Math.cos((a+b)/2)*rr*.3,-300+Math.sin((a+b)/2)*rr*.3],[Math.cos(b)*rr,-300+Math.sin(b)*rr]])+' '; }
  it.push(['f',cr(blob(0,-300,300,290,7,.15,14),true),.18,COL.straw,10],['s',d,1.8,.5,'l']); return paintFig(it); }
defFig('tumble',{a:tumbleItems()});
XACT.tumble=(g,c)=>{ const {o,t,x,y,H,dir}=c, s=H*(o.ss||.08), rot=t*2.2*dir, hop=Math.abs(Math.sin(t*2.6))*s*.5; g.save(); g.translate(x,y-hop-s*.3); g.rotate(rot); figDraw(g,'tumble',0,s*.3,s,1,{a:'a',paint:true}); g.restore(); };
// ---- ants in a file
XACT.ants=(g,c)=>{ const {o,t,W,H}=c, x0=(o.x0??.3)*W, x1=(o.x1??.7)*W, y=(o.y??.95)*H, n=o.n||14, s=H*.004; g.fillStyle=rgba(K,.85);
  for(let k=0;k<n;k++){ const u=((k/n+t*.02)%1), x=lerp(x0,x1,u), yy=y+Math.sin(u*9+k)*H*.006; g.fill(blobPath(x,yy,s*1.2,s*.8,k,.2)); g.fill(blobPath(x+s*2,yy,s*.9,s*.7,k+50,.2)); } };
// ---- a hearse: a two-wheeled cart with the coffin under white cloth, white streamers on poles; mourners draw it with white ropes
function hearseItems(){ const ink=.88, it=[], wc=[[-260,-140],[260,-140]];
  const bed=[[-420,-250],[420,-250],[400,-200],[-400,-200]]; const cof=xf(coffinItems(),.8,0,-250);
  for(const [x,y] of wc){ const rim=wob(Array.from({length:14},(_,k)=>[x+Math.cos(k/14*6.283)*140,y+Math.sin(k/14*6.283)*140]),4,(x+500)|0); let sp=''; for(let k=0;k<8;k++){ const a=k/8*6.283; sp+=cr([[x,y],[x+Math.cos(a)*130,y+Math.sin(a)*130]])+' '; }
    it.push(['o',cr(rim,true),1],['s',cr(rim,true),8,ink,'n'],['s',sp,2.4,ink*.8,'i'],['f',cr(blob(x,y,22,22,3,.1,8),true),.8,K,1]); }
  it.push(['o',cr(bed,true),1],['f',cr(bed,true),.6,WOOD,2],['s',cr(bed,true),2.4,ink,'i'],['s',cr([[420,-226],[700,-210]]),7,ink,'n'],...cof);
  const cloth=[[-380,-260],[-340,-440],[340,-440],[380,-260],[300,-200],[-300,-200]]; it.push(['o',cr(cloth,true),.85],['f',cr(cloth,true),.2,[236,232,220],2],['s',cr(cloth,true),2,ink*.7,'l'],['s',cr([[-300,-430],[-310,-230]])+' '+cr([[0,-440],[10,-210]])+' '+cr([[300,-430],[290,-230]]),1.4,ink*.4,'l',1]);
  for(const x of [-380,380]){ it.push(['s',cr([[x,-250],[x,-900]]),5,ink,'n']); const st=[[x,-880],[x+30,-860],[x+40,-600],[x+60,-420],[x+20,-430],[x+10,-620]]; it.push(['o',cr(st,true),1],['f',cr(st,true),.15,[236,232,220],2],['s',cr(st,true),1.6,ink*.7,'l']); }
  return paintFig(it); }
defFig('hearse',{a:hearseItems()});
XACT.hearse=(g,c)=>{ const {o,t,x,y,H,dir,u}=c, s=H*(o.ss||.2), mv=o.m&&u>0&&u<1, ph=mv?t*5:0;
  figDraw(g,'hearse',x,y-Math.abs(Math.sin(ph))*s*.006,s,dir,{a:'a',paint:true});
  const n=o.n??3; for(let k=0;k<n;k++){ const px=x+dir*s*(.95+k*.42), hh=s*1.0; g.save(); g.strokeStyle=rgba(P2,.95); g.lineWidth=Math.max(1,s*.012); g.beginPath(); g.moveTo(x+dir*s*.7,y-s*.22); g.lineTo(px-dir*s*.05,y-hh*.78); g.stroke(); g.strokeStyle=rgba(K,.4); g.lineWidth=Math.max(.6,s*.004); g.stroke(); g.restore();
    XFIG.mourner(g,{o:{pace:.5,ph:k},t,x:px,y,h:hh,dir,walking:mv,ph:ph+k*1.4,W:c.W,H,L:c.L}); } };
// ---- the giant sea turtle (ao) that carries an island of the immortals on its back
function aoItems(){ const ink=.88, it=[], C=[96,112,100];
  it.push(...cragItems([[-430,-300],[-330,-520],[-200,-720],[-40,-880],[90,-860],[200,-700],[330,-520],[440,-300]],{foot:-260,seed:71,n:50,moss:20,shrubs:4,fade:.2}));
  it.push(...pineItems(-60,-866,190,72,.3),...pineItems(110,-842,150,73,-.2));
  const fl=[[260,-60],[460,30],[420,80],[220,10]], fb=[[-380,-60],[-560,20],[-520,70],[-330,10]]; for(const F of [fl,fb]) it.push(['o',cr(F,true),1],['f',cr(F,true),.55,C,3],['s',cr(F,true),2.4,ink,'l']);
  const head=[[540,-140],[680,-230],[810,-226],[870,-170],[830,-110],[680,-90],[560,-60]]; it.push(['o',cr(head,true),1],['f',cr(head,true),.6,C,3],['s',cr(head,true),2.6,ink,'l'],['d',cr(blob(790,-190,12,10,3,.2,7),true),.95],['s',cr([[860,-150],[820,-140],[760,-146]]),2.2,ink,'i']);
  const shell=wob([[-620,-30],[-540,-250],[-320,-370],[0,-410],[320,-370],[540,-250],[620,-30]],6,5);
  it.push(['o',cr([...shell,[620,0],[-620,0]],true),1],['f',cr([...shell,[620,0],[-620,0]],true),.6,C,3],['s',cr(shell),3.4,ink,'n']);
  let pl=''; for(const [cx,cy] of [[-360,-170],[-120,-250],[120,-250],[360,-170],[-240,-60],[0,-110],[240,-60]]){ const h=wob([[cx-90,cy],[cx-50,cy-70],[cx+50,cy-70],[cx+90,cy],[cx+50,cy+60],[cx-50,cy+60]],8,(cx+cy)&255).map(p=>[p[0],p[1],1]); pl+=cr(h,true)+' '; } it.push(['s',pl,2,ink*.6,'l']);
  it.push(...mistItems(-700,900,-10,90,74,.85));
  return paintFig(it); }
defFig('aoturtle',{a:aoItems()});
XACT.aoturtle=(g,c)=>{ const {o,t,x,y,H,dir}=c, s=H*(o.ss||.4); figDraw(g,'aoturtle',x,y+Math.sin(t*.5)*s*.01,s,dir,{a:'a',paint:true}); };
// ---- a reaper bent over the grain with his sickle, a sheaf in the other hand
RIG.reapA=Object.assign({},RIG.hoeB,{head:[110,-760],tilt:.6,N:[80,-700],shN:[30,-680],shF:[120,-684],H:[0,-470],elN:[120,-520],wrN:[200,-400],elF:[170,-560],wrF:[250,-470],handN:'fist',handF:'fist',knN:[70,-260],anN:[80,-44],toeN:[150,-10],knF:[-30,-256],anF:[-70,-44],toeF:[-10,-10]});
RIG.reapB=Object.assign({},RIG.reapA,{elN:[110,-500],wrN:[160,-360],wrF:[230,-440]});
function sickleItems(h){ const a=v_add(h,[-20,30]), b=v_add(h,[40,-40]), bl=[b,v_add(b,[70,-50]),v_add(b,[130,-10]),v_add(b,[120,40]),v_add(b,[90,-4]),v_add(b,[40,-6])]; return [['s',cr([a,b]),6,.9,'n'],['o',cr(bl,true),1],['f',cr(bl,true),.6,COL.grey,2],['s',cr(bl,true),2,.9,'i']]; }
function sheafItems(h){ const it=[]; let d=''; for(let k=0;k<9;k++) d+=cr([v_add(h,[(k-4)*6,40]),v_add(h,[(k-4)*14,-60]),v_add(h,[(k-4)*22+10,-130])])+' '; it.push(['s',d,1.6,.75,'l']); for(let k=0;k<9;k++) it.push(['f',cr(blob(h[0]+(k-4)*22+12,h[1]-140,8,18,k,.2,7),true),.75,COL.ochre,1]); return it; }
menFig('reaper',(P,k)=>[...workerItems(P,{hat:'straw',tone:.11,beard:'stubble',pole:Q=>[...sickleItems(Q.wrN),...sheafItems(Q.wrF)]})],{A:RIG.reapA,B:RIG.reapB},[150,140,96]);
XFIG.reaper=(g,c)=>figCycle(g,'reaper',['A','B'],c.t*.8+(c.o.ph||0),c.x,c.y,c.h,c.dir);
defFig('armytent',{a:tentItems(3),b:tentItems(7)});
SPRITES.tents=[2.2,.75,(g,s)=>{ for(const [dx,sz,k] of [[-.62,.78,'b'],[.62,.72,'a'],[0,1,'a']]) figDraw(g,'armytent',dx*s,0,s*.62*sz,1,{a:k,paint:true}); }];
// a court beauty weeping into her sleeve (Lady Yu in the tent)
womanFig('ladyweep',(P,k)=>[...wP(P,{hair:'tall',bag:190,tone:.07,sash:COL.ochre}),...shawlItems(P,COL.teal)],{weep:RIG.weep},[178,104,100]);
// ---- hail: white stones driving down at a slant, bouncing where they land
XACT.hail=(g,c)=>{ const {o,t,W,H}=c, n=o.n||90, r=mulberry(77), gy=(o.ground??.94)*H, wind=o.wind??.25; g.fillStyle=rgba(P2,.95); g.strokeStyle=rgba(K,.45); g.lineWidth=.6;
  for(let k=0;k<n;k++){ const x0=r()*W*1.2-W*.1, sp=.9+r()*.6, ph=r(), s=H*(.004+r()*.004), fall=((t*sp*.9+ph)%1); let y=fall*gy*1.1-H*.05, x=x0+fall*W*wind*.3;
    if(y>gy){ const b=(y-gy)/(H*.05); y=gy-Math.abs(Math.sin(b*3.1))*H*.02*(1-Math.min(1,b)); }
    const p=blobPath(x,y,s,s*.9,k,.3); g.fill(p); g.stroke(p); g.strokeStyle=rgba(K,.12); g.beginPath(); g.moveTo(x,y); g.lineTo(x-W*wind*.01,y-H*.03); g.stroke(); g.strokeStyle=rgba(K,.45); } };
// ---- a clothes trunk with its lid thrown back, robes folded inside (to be pawned)
function chestItems(){ const ink=.88, it=[], box=[[-300,0,1],[-300,-260,1],[300,-260,1],[300,0,1]], lid=[[-300,-260,1],[-260,-470,1],[340,-470,1],[300,-260,1]];
  it.push(['o',cr(lid,true),1],['f',cr(lid,true),.6,WOOD,2],['s',cr([...lid,lid[0]]),2.4,ink,'i'],['f',cr([[-240,-300,1],[-210,-440,1],[300,-440,1],[270,-300,1]],true),.4,K,2]);
  for(const [y,c] of [[-250,COL.indigo],[-290,[214,170,176]],[-320,COL.teal]]) it.push(['f',cr([[-270,y+40],[-250,y],[260,y-6],[280,y+36]],true),.75,c,2],['s',cr([[-250,y],[260,y-6]]),1.6,ink*.7,'i']);
  it.push(['o',cr(box,true),1],['f',cr(box,true),.6,WOOD,2],['s',cr([...box,box[0]]),2.6,ink,'i'],['f',cr([[-300,-160,1],[300,-160,1],[300,-130,1],[-300,-130,1]],true),.5,K,1],
    ['f',cr([[-30,-200],[30,-200],[30,-140],[-30,-140]],true),.8,COL.ochre,1],['s',cr([[-280,-20],[280,-20]]),1.2,ink*.5,'i',1]);
  return paintFig(it); }
defFig('chest',{a:chestItems()});
SPRITES.chest=[1.1,.8,(g,s)=>figDraw(g,'chest',0,0,s*.6,1,{a:'a',paint:true})];


// ===== 99: figures the couplets waited for (2026-11-12) — a bow for the plain scholars; the tattered man's bow, kowtow, carry,
// walk and dance; a singing girl with a flute and a sheng player (standing or seated); a woman sewing; a monk carrying firewood or
// water; a monk plaiting straw sandals on his rush mat; a mason with mallet and chisel; the old man's sickle at his waist; a rider
// on a donkey (sitting forward, or backward as Pan Lang rode). All built from the figure machinery above.
// -- a bow for the plain scholar kinds: the body inclined from the hips, the hands joined inside the sleeves
RIG.schBow=Object.assign({},RIG.stand,{head:[112,-846],tilt:.48,N:[74,-786],shN:[16,-766],shF:[108,-750],elN:[66,-630],wrN:[150,-668],elF:[128,-642],wrF:[164,-672],handN:'hidden',handF:'hidden'});
FIG.sch2.bow=figCompile(paintFig(personItems(RIG.schBow,{beard:2,tone:.06,hs:1.1,bag:150,sway:0}),COL.bluegrey));
FIG.schb.bow=figCompile(paintFig(personItems(RIG.schBow,{hat:'futou',beard:'short',tone:.07,hs:1.04,bag:160,sway:0}),[150,128,104]));
// -- the tattered man: bows low with his fists joined, kowtows, walks, carries a bundle in his arms, dances for joy
RIG.wwA=WWALK.A; RIG.wwB=WWALK.B; RIG.wwC=WWALK.C; RIG.wwD=WWALK.D;
RIG.tatBow=Object.assign({},RIG.stand,{head:[136,-814],tilt:.62,N:[92,-764],shN:[36,-752],shF:[124,-730],elN:[110,-636],wrN:[186,-690],elF:[150,-646],wrF:[196,-700],handN:'fist',handF:'fist'});
RIG.tatKneel={head:[318,-196],tilt:1.55,N:[248,-326],shN:[206,-352],shF:[270,-316],H:[0,-262],elN:[286,-196],wrN:[386,-50],elF:[318,-190],wrF:[412,-52],handN:'open',handF:'open',
  knN:[176,-28],anN:[-36,-36],toeN:[-112,-8],knF:[196,-34],anF:[-16,-42],toeF:[-92,-12]};
RIG.tatDanceA=Object.assign({},RIG.stand,{head:[26,-874],tilt:-.24,N:[10,-800],shN:[-40,-768],shF:[52,-772],elN:[-90,-858],wrN:[-60,-990],elF:[130,-836],wrF:[196,-960],handN:'open',handF:'open',
  knN:[112,-356],anN:[132,-164],toeN:[198,-150],knF:[6,-268],anF:[-4,-44],toeF:[56,-10]});
RIG.tatDanceB=Object.assign({},RIG.stand,{head:[48,-862],tilt:.18,N:[26,-794],shN:[-26,-764],shF:[70,-768],elN:[-80,-690],wrN:[-150,-780],elF:[150,-830],wrF:[150,-980],handN:'open',handF:'open',
  knN:[30,-268],anN:[22,-44],toeN:[84,-10],knF:[-70,-330],anF:[-150,-180],toeF:[-100,-150]});
RIG.tatCarry=Object.assign({},RIG.stand,{head:[40,-860],tilt:.14,elN:[20,-646],wrN:[122,-650],elF:[106,-652],wrF:[196,-662],handN:'fist',handF:'fist'});
const TAT_CARRY={elN:[20,-646],wrN:[122,-650],elF:[106,-652],wrF:[196,-662],handN:'fist',handF:'fist'};
// the treasure wrapped in a worn rush mat and a felt, tied with cord, held against the chest
function matBundle(P){ const c=v_add(v_lerp(P.wrN,P.wrF,.5),[-10,-50]), w=118, hh=60, r=mulberry(31);
  const mat=wob([[c[0]-w,c[1]-hh*.7],[c[0]-w*.4,c[1]-hh],[c[0]+w*.5,c[1]-hh*.95],[c[0]+w,c[1]-hh*.6],[c[0]+w*1.04,c[1]+hh*.55],[c[0]+w*.3,c[1]+hh],[c[0]-w*.5,c[1]+hh*.9],[c[0]-w*1.02,c[1]+hh*.5]],4,7);
  const felt=[[c[0]-w*.92,c[1]-hh*.2],[c[0]-w*.6,c[1]-hh*.95],[c[0]-w*.2,c[1]-hh*1.05],[c[0]-w*.3,c[1]+hh*.2]];
  let wv=''; for(let k=1;k<9;k++){ const x=c[0]-w+k*w*2/9; wv+=cr([[x+(r()-.5)*6,c[1]-hh*.9],[x+8,c[1]],[x+(r()-.5)*6,c[1]+hh*.88]])+' '; }
  return [['o',cr(mat,true),1],['f',cr(mat,true),.5,COL.straw,3],['k',cr(mat,true)],['s',wv,1.3,.55,'i',1],['K'],['f',cr(felt,true),.42,[150,140,128],3],['s',cr(felt),1.8,.6,'l'],
    ['s',cr(mat,true),2.6,.85,'l'],['s',cr([[c[0]-w*.36,c[1]-hh*1.02],[c[0]-w*.4,c[1]],[c[0]-w*.38,c[1]+hh*.95]])+' '+cr([[c[0]+w*.42,c[1]-hh*.96],[c[0]+w*.4,c[1]],[c[0]+w*.42,c[1]+hh*.95]]),3,.85,'i'],
    ['s',cr([[c[0]+w*.4,c[1]+hh*.95],[c[0]+w*.5,c[1]+hh*1.5],[c[0]+w*.46,c[1]+hh*1.9]]),1.6,.7,'l']]; }
const tatItems=(P,x)=>workerItems(P,Object.assign({beard:2,tone:.1,roll:.2,hs:1.04,over:Q=>patchItems(Q)},x||{}));
menFig('tattered',(P,k)=>tatItems(P),{tug:RIG.tug,bow:RIG.tatBow,kneel:RIG.tatKneel,danceA:RIG.tatDanceA,danceB:RIG.tatDanceB},[130,126,116],true,'ww');
menFig('tatteredc',(P,k)=>tatItems(P,{pole:Q=>matBundle(Q)}),{carry:RIG.tatCarry},[130,126,116],TAT_CARRY,'ww');
XFIG.tattered=((f)=>(g,c)=>{ const {o,t,x,y,h,dir}=c, p=o.pose;
  if(p==='carry'||o.carry){ if(c.walking) figCycle(g,'tatteredc',['walkA','walkB','walkC','walkD'],c.ph/6.283*4*(o.pace||.8),x,y,h,dir); else figSprite(g,'tatteredc','carry',x+Math.sin(t*1.1+(o.ph||0))*h*.003,y,h,dir); return; }
  if((p==='dance'||o.dance)&&!c.walking){ figCycle(g,'tattered',['danceA','danceB'],t*.62+(o.ph||0),x,y-Math.abs(Math.sin((t*.62+(o.ph||0))*Math.PI))*h*.02,h,dir); return; }
  f(g,c); })(XFIG.tattered);
// -- a singing girl of the prefecture playing the transverse flute (笛), standing or seated; and a lady playing the sheng (笙)
function diziItems(a,b){ const d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]], it=[['s',cr([a,b]),10,.88,'n'],['s',cr([v_add(a,v_mul(n,-2.5)),v_add(b,v_mul(n,-2.5))]),2.6,.45,'w',1]];
  let hl=''; for(let k=4;k<10;k++){ const p=v_lerp(a,b,k/12); hl+=cr([p,v_add(p,v_mul(d,7))])+' '; } it.push(['s',hl,3.4,.95,'i',1],['s',cr([v_lerp(a,b,.14),v_add(v_lerp(a,b,.14),v_mul(d,9))]),4,.95,'i',1]);
  for(const u of [.03,.5,.97]){ const p=v_lerp(a,b,u); it.push(['s',cr([v_add(p,v_mul(n,7)),v_add(p,v_mul(n,-7))]),2.6,.9,'i',1]); }
  const tp=v_add(b,v_mul(d,-4)); it.push(['s',cr([tp,v_add(tp,[3,26])]),1.4,.8,'i',1],['f',ribbon([v_add(tp,[3,24]),v_add(tp,[6,60]),v_add(tp,[2,104])],12,3,4),.85,COL.verm,1]);
  return it; }
RIG.wFlute=Object.assign({},RIG.wStand,{head:[34,-860],tilt:.14,elN:[30,-688],wrN:[112,-806],elF:[150,-694],wrF:[232,-794],handN:'hidden',handF:'hidden'});
RIG.sitFlute=Object.assign({},SITB,{head:[40,-478],tilt:.14,elN:[34,-322],wrN:[116,-426],elF:[154,-330],wrF:[236,-412],handN:'hidden',handF:'hidden'});
const FLGIRL={hair:'buns',bag:110,tone:.07,sash:COL.teal};
defFig('flutegirl',{stand:paintFig([...wP(RIG.wFlute,FLGIRL),...diziItems([62,-836],[392,-788])],[196,138,128]),
  sit:paintFig([...sitterItems(RIG.sitFlute,Object.assign({woman:1,young:1,hs:.98,bagN:90,bagF:70},FLGIRL)),...diziItems([68,-456],[398,-406])],[196,138,128])});
XFIG.flutegirl=(g,c)=>{ const {o,t,x,y,h,dir}=c; figSprite(g,'flutegirl','stand',x+Math.sin(t*1.2+(o.ph||0))*h*.004,y,h,dir); };
XFIG.flutegirlsit=(g,c)=>{ const {o,t,x,y,h,dir}=c; figSprite(g,'flutegirl','sit',x,y,h*1.45,dir); };
// the sheng: a lacquered wind-chest held in both hands under the chin, its mouthpiece at the lips, a sheaf of bamboo pipes rising
function shengItems(m,o={}){ const it=[], bc=[m[0]+58,m[1]+26], rx=46, ry=20, jade=[190,210,184], lac=[108,62,44];
  const bowl=[[bc[0]-rx,bc[1]],[bc[0]-rx*.92,bc[1]+ry*1.5],[bc[0]-rx*.5,bc[1]+ry*2.6],[bc[0]+rx*.5,bc[1]+ry*2.6],[bc[0]+rx*.92,bc[1]+ry*1.5],[bc[0]+rx,bc[1]]];
  const top=[]; for(let k=0;k<14;k++){ const a=k/14*6.283; top.push([bc[0]+Math.cos(a)*rx,bc[1]+Math.sin(a)*ry]); }
  // pipes: seen round the chest, the two wings of the sheaf highest at the back, the front ones short
  const H_=[236,262,284,300,288,262,226,190,168,184,222,258,286,302,280,250]; let pp='', pd='';
  for(let k=0;k<H_.length;k++){ const u=k/(H_.length-1), x=bc[0]-rx*.84+u*rx*1.68, y0=bc[1]-ry*.4*Math.sin(u*3.1416), y1=bc[1]-H_[k]*(o.s||1);
    const sh=[[x-4,y0],[x-4,y1+3],[x,y1-2],[x+4,y1+3],[x+4,y0]]; it.push(['o',cr(sh.map(p=>[...p,1]),true),1],['f',cr(sh.map(p=>[...p,1]),true),.42+((k*7)%3)*.06,jade,1]);
    pp+=cr([[x-4,y0],[x-4,y1+3]])+' '; pd+=cr([[x-4,y1+3],[x,y1-2],[x+4,y1+3]])+' '; }
  it.push(['s',pp,1.2,.55,'i'],['s',pd,1.4,.8,'i'],['s',cr([[bc[0]-rx*.84,bc[1]-150],[bc[0]+rx*.84,bc[1]-150]]),1.2,.45,'i',1]);
  const band=[[bc[0]-rx*.84,bc[1]-96],[bc[0]+rx*.84,bc[1]-96],[bc[0]+rx*.84,bc[1]-80],[bc[0]-rx*.84,bc[1]-80]]; it.push(['f',cr(band,true),.7,COL.ochre,1],['s',cr([band[0],band[1]])+' '+cr([band[3],band[2]]),1.4,.8,'i']);
  it.push(['o',cr(bowl,true),1],['f',cr(bowl,true),.62,lac,2],['f',cr([bowl[0],bowl[1],bowl[2],[bc[0]-rx*.1,bc[1]+ry*2],[bc[0]-rx*.3,bc[1]+ry*.6]],true),.3,P2,2],['s',cr(bowl),2.4,.9,'i'],['s',cr(top,true),2,.85,'i'],
    ['s',cr([[bc[0]-rx,bc[1]+ry*.4],[m[0]+2,m[1]+6]])+' '+cr([[bc[0]-rx,bc[1]+ry*1.1],[m[0]+4,m[1]+14]]),3.4,.9,'n'],['f',cr([[bc[0]-rx,bc[1]+ry*.4],[m[0]+2,m[1]+6],[m[0]+4,m[1]+14],[bc[0]-rx,bc[1]+ry*1.1]],true),.55,COL.ochre,1]);
  return it; }
RIG.wSheng=Object.assign({},RIG.wStand,{head:[30,-862],tilt:.08,elN:[-14,-668],wrN:[84,-786],elF:[100,-676],wrF:[164,-790],handN:'hidden',handF:'hidden'});
RIG.sitSheng=Object.assign({},SITB,{head:[36,-480],tilt:.08,elN:[-10,-300],wrN:[88,-404],elF:[104,-306],wrF:[168,-408],handN:'hidden',handF:'hidden'});
const SHLADY={hair:'tall',bag:120,tone:.07,sash:COL.ochre};
defFig('shengp',{stand:paintFig([...wP(RIG.wSheng,SHLADY),...shengItems([80,-840])],[150,170,196]),sit:paintFig([...sitterItems(RIG.sitSheng,Object.assign({woman:1,young:1,hs:.98,bagN:90,bagF:70},SHLADY)),...shengItems([86,-458])],[150,170,196])});
XFIG.sheng=(g,c)=>{ const {o,t,x,y,h,dir}=c; figSprite(g,'shengp','stand',x+Math.sin(t*1.2+(o.ph||0))*h*.004,y,h,dir); };
XFIG.shengsit=(g,c)=>{ const {o,t,x,y,h,dir}=c; figSprite(g,'shengp','sit',x,y,h*1.45,dir); };
// -- a woman sewing by lamplight: a shirt across her knees, the needle hand drawing the thread up and down
RIG.sewA=Object.assign({},SITB,{head:[56,-470],tilt:.44,elN:[46,-262],wrN:[168,-210],elF:[124,-258],wrF:[214,-196],handN:'open',handF:'hidden'});
RIG.sewB=Object.assign({},RIG.sewA,{head:[52,-474],tilt:.3,elN:[34,-296],wrN:[134,-356]});
function sewCloth(){ const ink=.88, C=[150,166,186], sh=[[46,-160],[100,-182],[176,-188],[236,-176],[256,-150],[238,-112],[160,-100],[86,-106],[44,-128]], sl=[[206,-130],[246,-118],[262,-70],[274,-8],[226,-6],[214,-62],[194,-110]];
  return [['o',cr(sl,true),1],['f',cr(sl,true),.5,C,3],['s',cr(sl.slice(1,5)),2.2,ink,'l'],['s',cr([[214,-62],[226,-6]])+' '+cr([[234,-100],[244,-40]]),1.4,ink*.5,'l',1],['s',cr([[226,-8],[274,-10]]),2.2,ink,'i'],
    ['o',cr(sh,true),1],['f',cr(sh,true),.5,C,3],['s',cr(sh.slice(0,6)),2.4,ink,'l'],['s',cr(sh.slice(5).concat([sh[0]])),1.8,ink*.7,'l'],['s',cr([[80,-170],[140,-148],[216,-160]])+' '+cr([[120,-180],[136,-140],[150,-104]]),1.4,ink*.45,'l',1],
    ['f',cr([[60,-166],[96,-150],[132,-128],[148,-112],[136,-108],[90,-134],[54,-150]],true),.75,[236,230,216],2],['s',cr([[60,-166],[96,-150],[132,-128],[148,-112]])+' '+cr([[54,-150],[90,-134],[136,-108]]),1.6,ink*.85,'i'],
    ['s',cr([[176,-186],[200,-176],[226,-168],[246,-162]]),1.3,ink*.75,'i',1],['s',cr([[184,-186],[188,-178]])+' '+cr([[204,-178],[208,-170]])+' '+cr([[224,-170],[228,-162]]),1.2,ink*.8,'i',1]]; }
function sewThread(P){ const st=[230,-166], hd=v_add(P.wrN,v_mul(v_nrm(v_sub(P.wrN,P.elN)),34)), nd=v_add(hd,[8,-24]); return [['s',cr([st,v_lerp(st,hd,.5),hd]),1,.66,'i'],['s',cr([hd,nd]),1.6,.88,'i']]; }
const SEWO={woman:1,hair:'kerchief',kc:[150,120,104],young:0,hs:.98,tone:.07,bagN:80,bagF:70};
defFig('sewer',{A:paintFig(sitterItems(RIG.sewA,Object.assign({front:sewCloth(),top:sewThread(RIG.sewA)},SEWO)),[160,150,132]),B:paintFig(sitterItems(RIG.sewB,Object.assign({front:sewCloth(),top:sewThread(RIG.sewB)},SEWO)),[160,150,132])});
XFIG.sewer=(g,c)=>{ const {o,t,x,y,h,dir}=c, p=t*.42+(o.ph||0), f=p-Math.floor(p), u=f<.5?f*2:2-f*2; figSprite(g,'sewer',u<.3?'A':u<.7?figMid('sewer','A','B'):'B',x,y,h*1.45,dir); };
// -- a monk with a carrying pole: firewood (load:'wood', the default) or two buckets of water (load:'water'); walks
function bucketLoad(c,sw){ const ink=.88, b=[[c[0]-60,c[1]-50],[c[0]+60,c[1]-50],[c[0]+50+sw*.2,c[1]+86],[c[0]-50+sw*.2,c[1]+86]], top=[];
  for(let k=0;k<12;k++){ const a=k/12*6.283; top.push([c[0]+Math.cos(a)*60,c[1]-50+Math.sin(a)*14]); }
  return [['o',cr(b.map(p=>[...p,1]),true),1],['f',cr(b.map(p=>[...p,1]),true),.5,WOOD,2],['f',cr([b[0],[c[0]-30,c[1]-50],[c[0]-24,c[1]+86],b[3]].map(p=>[...p,1]),true),.25,P2,2],
    ['s',cr([b[0],b[3]])+' '+cr([b[1],b[2]])+' '+cr([b[3],[c[0],c[1]+92],b[2]]),2.6,ink,'i'],['s',cr([[c[0]-58,c[1]-16],[c[0],c[1]-8],[c[0]+58,c[1]-16]])+' '+cr([[c[0]-53,c[1]+52],[c[0],c[1]+60],[c[0]+53,c[1]+52]]),4,ink*.85,'n'],
    ['f',cr(top,true),.4,[150,176,186],2],['s',cr(top,true),2,ink,'i'],['s',cr([[c[0]-60,c[1]-50],[c[0]-30,c[1]-170],[c[0],c[1]-200],[c[0]+30,c[1]-170],[c[0]+60,c[1]-50]]),2,ink*.8,'i']]; }
function bucketPole(P,sw){ const s=v_add(P.shN,[14,-34]), L=[s[0]-280,s[1]+8+sw*.2], R=[s[0]+280,s[1]-8-sw*.2];
  return [...bucketLoad(v_add(L,[-sw*.4,250]),sw*.3),...bucketLoad(v_add(R,[-sw*.4,250]),sw*.3),['s',cr([L,v_add(L,[-sw*.4,50])])+' '+cr([R,v_add(R,[-sw*.4,50])]),1.8,.75,'i'],['s',cr([L,v_lerp(L,R,.5).map((v,i)=>v+(i?12:0)),R]),8,.9,'n']]; }
const MPOLE={elN:[30,-690],wrN:[98,-752],handN:'fist',elF:[96,-636],wrF:[112,-580],handF:'hidden'};
RIG.monkPole=Object.assign({},RIG.stand,MPOLE);
function fagotLoad(c,sw,seed){ const r=mulberry(seed), it=[], tops=[]; for(let k=0;k<11;k++){ const x=c[0]-58+k*11.6+(r()-.5)*6, t=[x+(r()-.5)*10,c[1]-128-r()*26], b=[x+(r()-.5)*16+sw*.6,c[1]+120+r()*26], S=[t,v_add(v_lerp(t,b,.5),[(r()-.5)*8+sw*.3,0]),b];
    const rb=ribbon(S,10+r()*7,9+r()*6,4); it.push(['o',rb,1],['f',rb,.42+r()*.2,SIEN,1],['s',rb,1.4,.82,'l']); tops.push(t); }
  let tw=''; for(let k=0;k<5;k++){ const p=tops[Math.floor(r()*tops.length)]; tw+=cr([p,v_add(p,[(r()-.5)*40,-24-r()*30]),v_add(p,[(r()-.5)*60,-50-r()*30])])+' '; } it.push(['s',tw,1.4,.75,'l']);
  for(const u of [-.42,.5]){ const y=c[1]+u*150, x0=c[0]-66+sw*(u+.5)*.5; it.push(['f',ribbon([[x0,y+4],[c[0]+sw*(u+.5)*.5,y+10],[x0+132,y+2]],14,14,4),.78,K,1]); }
  return it; }
function fagotPole(P,sw){ const s=v_add(P.shN,[14,-34]), L=[s[0]-300,s[1]+8+sw*.2], R=[s[0]+300,s[1]-8-sw*.2];
  return [...fagotLoad(v_add(L,[-sw*.4,250]),sw*.3,3),...fagotLoad(v_add(R,[-sw*.4,250]),sw*.3,9),['s',cr([L,v_add(L,[-sw*.4,120])])+' '+cr([R,v_add(R,[-sw*.4,120])]),1.8,.75,'i'],['s',cr([L,v_lerp(L,R,.5).map((v,i)=>v+(i?12:0)),R]),8,.9,'n']]; }
for(const [nm,pole] of [['monkwood',fagotPole],['monkwater',bucketPole]]) menFig(nm,(P,k)=>{ const sw={walkA:14,walkB:0,walkC:-14,walkD:0}[k]||0; return personItems(P,{bald:1,tone:.07,hs:1.08,bag:130,over:Q=>[...kasayaItems(Q,{}),...pole(Q,sw)]}); },{stand:RIG.monkPole},COL.grey,MPOLE,'walk');
XFIG.monkwood=((fw,fb)=>(g,c)=>(c.o.load==='water'?fb:fw)(g,c))(XFIG.monkwood,XFIG.monkwater);
// -- a monk on his rush mat plaiting straw sandals: the hands draw the strands, a finished pair beside him
RIG.sitPlait=Object.assign({},RIG.sitWeave,{head:[50,-474],tilt:.36});
RIG.sitPlaitB=Object.assign({},RIG.sitPlait,{elN:[36,-276],wrN:[130,-236],elF:[122,-266],wrF:[206,-192]});
function rushMat(){ const m=[[-300,4],[-250,-26],[380,-26],[420,4],[360,22],[-270,22]]; let wv=''; for(let k=0;k<26;k++){ const x=-280+k*26; wv+=cr([[x,-24],[x+10,20]])+' '; }
  return [['o',cr(m,true),1],['f',cr(m,true),.5,COL.straw,3],['k',cr(m,true)],['s',wv,1.2,.45,'i',1],['K'],['s',cr(m,true),2,.75,'l']]; }
function sandalWork(P){ const a=v_add(P.wrN,[18,10]), b=v_add(P.wrF,[10,8]), m=v_lerp(a,b,.5), s=wob([[m[0]-60,m[1]+4],[m[0]-50,m[1]-14],[m[0]+50,m[1]-16],[m[0]+64,m[1]-2],[m[0]+50,m[1]+12],[m[0]-48,m[1]+12]],2,5);
  let cd=''; for(let k=0;k<5;k++) cd+=cr([v_add(m,[-40+k*20,-6]),v_add(m,[-30+k*20,6])])+' ';
  return [['o',cr(s,true),1],['f',cr(s,true),.62,COL.straw,1],['s',cr(s,true),1.6,.85,'i'],['s',cd,1.2,.6,'i',1],['s',cr([v_add(m,[40,0]),v_add(m,[150,60]),[m[0]+210,-6]])+' '+cr([v_add(m,[44,6]),v_add(m,[140,80]),[m[0]+180,-4]]),1.4,.75,'l']]; }
defFig('monksandal',Object.fromEntries(['A','B'].map(k=>{ const P=k==='A'?RIG.sitPlait:RIG.sitPlaitB;
  return [k,[...rushMat(),...paintFig([...sitterItems(P,{bald:1,hs:1.08,tone:.07,bagN:80,bagF:70,over:Q=>kasayaItems(Object.assign({},Q,{knN:[60,-104],knF:[120,-104]}),{}),top:sandalWork(P)}),...strawSheaf(v_add(P.wrF,[10,10]),[P.wrF[0]+120,-6]),...sandalPair(270,-8)],COL.grey)]]; })));
XFIG.monksandal=(g,c)=>{ const {o,t,x,y,h,dir}=c, p=t*.5+(o.ph||0), f=p-Math.floor(p), u=f<.5?f*2:2-f*2; figSprite(g,'monksandal',u<.3?'A':u<.7?figMid('monksandal','A','B'):'B',x,y,h*1.45,dir); };
// -- a mason: mallet on the shoulder and chisel in hand when he walks or stands; work:1 strikes the chisel held to the stone
function malletItems(h,d,L=170){ const n=[-d[1],d[0]], e=v_add(h,v_mul(d,L)), P=(a,b)=>v_add(e,v_add(v_mul(n,a),v_mul(d,b))), hd=[P(-32,-17),P(32,-20),P(34,22),P(-30,20)];
  return [['s',cr([v_add(h,v_mul(d,-26)),v_lerp(h,e,.5),e]),7,.9,'n'],['s',cr([v_add(h,v_mul(d,-20)),v_lerp(h,e,.4)]),2,.4,'w',1],['o',cr(hd.map(p=>[...p,1]),true),1],['f',cr(hd.map(p=>[...p,1]),true),.72,[84,84,88],1],
    ['s',cr([...hd,hd[0]].map(p=>[...p,1])),2.2,.92,'i'],['s',cr([P(-26,-10),P(24,-12)]),2.2,.4,'w',1]]; }
function chiselItems(h,d){ const n=[-d[1],d[0]], a=v_add(h,v_mul(d,-34)), b=v_add(h,v_mul(d,96)), Q=(p,x,y)=>v_add(p,v_add(v_mul(d,x),v_mul(n,y))), body=[Q(a,0,-6),Q(b,0,-6),Q(b,20,-2),Q(b,20,2),Q(b,0,6),Q(a,0,6)], cap=[Q(a,-8,-9),Q(a,4,-7),Q(a,4,7),Q(a,-8,9)];
  return [['o',cr(body.map(p=>[...p,1]),true),1],['f',cr(body.map(p=>[...p,1]),true),.6,[96,100,104],1],['s',cr([body[0],body[1],body[2]].map(p=>[...p,1]))+' '+cr([body[3],body[4],body[5]].map(p=>[...p,1])),1.8,.9,'i'],
    ['d',cr(cap.map(p=>[...p,1]),true),.8],['s',cr([Q(b,2,-4),Q(b,18,0)]),1.4,.5,'w',1]]; }
const MSN_A={elN:[34,-680],wrN:[86,-744],handN:'fist',elF:[100,-640],wrF:[168,-660],handF:'fist'};
RIG.masonStand=Object.assign({},RIG.pstand,MSN_A);
RIG.masonA=Object.assign({},RIG.stand,{head:[72,-838],tilt:.42,N:[46,-776],shN:[-4,-748],shF:[86,-752],H:[0,-494],elN:[18,-706],wrN:[58,-836],handN:'fist',elF:[124,-616],wrF:[184,-566],handF:'fist',
  knN:[60,-268],anN:[80,-44],toeN:[140,-10],knF:[-20,-262],anF:[-60,-44],toeF:[0,-10]});
RIG.masonB=Object.assign({},RIG.masonA,{head:[76,-834],tilt:.46,elN:[-30,-664],wrN:[58,-706]});
const msnTools=(P,k)=>{ const work=k==='A'||k==='B', dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  return Q=>work?[...chiselItems(v_add(Q.wrF,v_mul(dF,16)),v_nrm([.45,.89])),...malletItems(v_add(Q.wrN,v_mul(dN,12)),k==='A'?v_nrm([-.25,-1]):v_nrm([.85,.53]),150)]
    :[...chiselItems(v_add(Q.wrF,v_mul(dF,20)),v_nrm([.7,-.7])),...malletItems(v_add(Q.wrN,v_mul(dN,10)),v_nrm([-.75,-.66]))]; };
menFig('mason',(P,k)=>workerItems(P,{hat:'band',tone:.11,beard:'stubble',pole:msnTools(P,k),over:Q=>apronItems(Q,{ac:[160,150,130]})}),{stand:RIG.masonStand,A:RIG.masonA,B:RIG.masonB},[140,136,120],MSN_A,'pw');
XFIG.mason=((f)=>(g,c)=>{ if(c.o.work&&!c.walking) figCycle(g,'mason',['A','B'],c.t*1.1+(c.o.ph||0),c.x,c.y,c.h,c.dir); else f(g,c); })(XFIG.mason);
// -- the old man of seventy with a sickle stuck in his belt (oldfarmer with sickle:1)
function sickleAtWaist(Q){ const B=spineB(Q), W=v_lerp(Q.H,Q.N,.26), h0=B(W,-30,50), h1=B(W,-70,-150);
  const bl=[h0,B(W,-56,108),B(W,-120,128),B(W,-176,96),B(W,-196,46),B(W,-180,60),B(W,-140,96),B(W,-82,92),B(W,-40,60)];
  return [['s',cr([h0,v_lerp(h0,h1,.5),h1]),8,.9,'n'],['s',cr([v_lerp(h0,h1,.2),v_lerp(h0,h1,.25)]),10,.9,'n'],['o',cr(bl,true),1],['f',cr(bl,true),.55,COL.grey,2],['s',cr(bl.slice(0,5)),2.2,.9,'i'],['s',cr(bl.slice(4)),1.6,.7,'i'],
    ['s',cr([B(W,-60,104),B(W,-120,120),B(W,-170,92)]),1.4,.5,'w',1]]; }
menFig('oldfarmerS',(P,k)=>{ const st=[[P.wrN[0]+6,P.wrN[1]-50],[P.wrN[0]+50,0]]; return workerItems(P,{bald:1,hat:'wisps',beard:'bushy',grey:1,tone:.1,over:Q=>sickleAtWaist(Q),pole:Q=>[['s',cr([st[0],st[1]]),7,.9,'n']]}); },
  {stand:RIG.oldStand},[140,130,110],{elN:[64,-590],wrN:[150,-610],handN:'fist',head:[74,-818],tilt:.32,N:[50,-754],shN:[0,-726],shF:[88,-730]},'pw');
XFIG.oldfarmer=((f,fs)=>(g,c)=>(c.o.sickle?fs:f)(g,Object.assign({},c,{o:Object.assign({pace:.45},c.o)})))(XFIG.oldfarmer,XFIG.oldfarmerS);
// -- a rider on a donkey: ['donkey',{…,rider:1}] (the poet) or rider:'schb' (a man in a gauze cap); back:1 sits him facing the tail
RIG.rideD=Object.assign({},RIG.ride,{knN:[116,-424],anN:[92,-196]});
RIG.rideDB=Object.assign({},RIG.rideD,{head:[30,-874],tilt:-.34});
function donkeyCloth(){ const c=[[-170,-596],[-60,-604],[60,-600],[118,-594],[112,-470],[40,-446],[-90,-446],[-176,-470]];
  return [['o',cr(c,true),1],['f',cr(c,true),.58,COL.indigo,2],['s',cr(c,true),2.6,.85,'l'],['s',cr([[-160,-486],[-60,-462],[40,-462],[104,-486]]),2,.6,'i',1],['f',ribbon([[-168,-470],[-150,-420],[-160,-380]],14,8,4),.6,COL.verm,1],['f',ribbon([[110,-470],[124,-422],[116,-384]],14,8,4),.6,COL.verm,1]]; }
for(const [nm,rk,o,back] of [['donkeyR','rideD',{beard:2,hs:1.1},0],['donkeyRB','rideDB',{beard:2,hs:1.1},1],['donkeyRb','rideD',{hat:'futou',beard:'short',hs:1.04},0],['donkeyRbB','rideDB',{hat:'futou',beard:'short',hs:1.04},1]]){
  const R=paintFig(riderItems(RIG[rk],o),o.hat?[150,128,104]:COL.bluegrey), s=1.08, keys={};
  for(const k of ['stand','walk']){ const bob=k==='walk'?-10:0, dx=back?-96:-30, dy=-574+500*s+bob; keys[k]=[...paintFig(donkeyItems(k)),...donkeyCloth(),...(back?xf2(R,-s,s,dx,dy):xf(R,s,dx,dy))]; }
  defFig(nm,keys); }
Object.assign(SCALEK,{bear:['h','H',.62,1.0,'ani'],lion:['h','H',.7,1.2,'ani'],qilin:['h','H',1.04,1.9,'ani'],saltcart:['h','H',1.04,1.75,'ani'],house:['s','W',.87,4.5,'bld']});
DEPTH_SUP.slabbridge=1;
Object.assign(SCALEK,{'fig:flutegirl':['h','H',.992,1.6,'hum'],'fig:flutegirlsit':['h','H',.885,.98,'hum'],'fig:sheng':['h','H',1.118,1.77,'hum'],'fig:shengsit':['h','H',1.067,1.2,'hum'],
  'fig:sewer':['h','H',.828,.93,'hum'],'fig:monkwood':['h','H',.954,1.65,'hum'],'fig:monkwater':['h','H',.954,1.65,'hum'],'fig:monksandal':['h','H',.816,.92,'hum'],'fig:mason':['h','H',.979,1.65,'hum']});
{ const base=XACT.donkey; XACT.donkey=(g,c)=>{ const {o}=c; if(!o.rider) return base(g,c); const {t,x,y,H,dir,u}=c, mv=o.m&&u>0&&u<1, s=H*(o.ss||.2), nm='donkeyR'+(o.rider==='schb'?'b':'')+(o.back?'B':'');
  if(mv) figCycle(g,nm,['stand','walk'],t*2.2,x,y,s,dir); else figSprite(g,nm,'stand',x,y+Math.sin(t*1.1+c.i)*s*.002,s,dir); }; }

/*FIGS-END*/
