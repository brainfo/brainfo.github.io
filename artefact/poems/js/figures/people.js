'use strict';
// Authored brush drawings: drawing toolkit, horse, human figure, children, boats, junk, more people, the Giant Buddha.

/* ============ figure painting: authored brush drawings ============ */
// drawings are written as SVG-like paths in a 1000-unit box: feet at y=0, top at y=-1000, facing right
function pparse(d){ const t=d.match(/[MCQLZ]|-?\d*\.?\d+/g)||[], cmds=[], nums=[]; for(const x of t){ if(/[MCQLZ]/.test(x)) cmds.push(x); else nums.push(+x); } return {cmds,nums}; }
function ppts(cmds,nums,n){ const out=[]; let cur=[], i=0, px=0, py=0, sx=0, sy=0;
  for(const c of cmds){
    if(c==='M'){ if(cur.length>1) out.push(cur); px=nums[i++]; py=nums[i++]; sx=px; sy=py; cur=[[px,py]]; }
    else if(c==='L'){ px=nums[i++]; py=nums[i++]; cur.push([px,py]); }
    else if(c==='Q'){ const x1=nums[i++],y1=nums[i++],x=nums[i++],y=nums[i++]; for(let k=1;k<=n;k++){ const u=k/n,m=1-u; cur.push([m*m*px+2*m*u*x1+u*u*x,m*m*py+2*m*u*y1+u*u*y]); } px=x; py=y; }
    else if(c==='C'){ const x1=nums[i++],y1=nums[i++],x2=nums[i++],y2=nums[i++],x=nums[i++],y=nums[i++]; for(let k=1;k<=n;k++){ const u=k/n,m=1-u; cur.push([m*m*m*px+3*m*m*u*x1+3*m*u*u*x2+u*u*u*x,m*m*m*py+3*m*m*u*y1+3*m*u*u*y2+u*u*u*y]); } px=x; py=y; }
    else if(c==='Z') cur.push([sx,sy]); }
  if(cur.length>1) out.push(cur); return out; }
// item kinds: ['f',path,tone,col] wash · ['d',path,tone] solid ink · ['s',path,width,ink,profile,detail] brush line (profile: i iron-wire, l orchid-leaf, n nail-head)
function figCompile(items){ return items.map(([t,d,a,b,c,lod])=>{ const {cmds,nums}=pparse(d||''); return t==='s'?{t,cmds,nums,w:a,k:b,prof:c||'i',lod:!!lod}:{t,cmds,nums,k:a,col:b||K,bl:c}; }); }
const FIG={};
function defFig(name,keys){ const o={}; for(const k in keys) o[k]=figCompile(keys[k]); FIG[name]=o; }
function brushSplit(pl,w,sd){ const n=pl.length; if(n<3) return [pl]; const L=[0]; for(let k=1;k<n;k++) L.push(L[k-1]+Math.hypot(pl[k][0]-pl[k-1][0],pl[k][1]-pl[k-1][1])); const tot=L[n-1]; if(tot<w*3) return [pl];
  const A=Math.min(w*.45,tot*.012), q=pl.map((p,k)=>{ const a=pl[Math.max(0,k-1)], b=pl[Math.min(n-1,k+1)], dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1, s=L[k]/60; const off=A*(Math.sin(s*1.7+sd)*.6+Math.sin(s*4.3+sd*1.9)*.4); return [p[0]-dy/d*off,p[1]+dx/d*off]; });
  if(tot<260) return [q];
  const f=.38+.24*(((sd*7919)%1000)/1000), cut=L.findIndex(v=>v>tot*f), gap=Math.max(1,Math.round(n*.03));
  if(cut<3||cut>n-4) return [q];
  return [q.slice(0,cut+1),q.slice(Math.max(0,cut-gap))]; }
function figDraw(g,name,x,y,h,dir,o={}){
  const F=FIG[name]; if(!F) return; let A=F[o.a||'stand']||F[Object.keys(F)[0]], B=o.b?F[o.b]:null, u=o.u||0; const sc=h/1000, minw=.55/sc, small=h<40;
  if(o.cycle){ const n=o.cycle.length, f=((o.p%n)+n)%n, i0=Math.floor(f); A=F[o.cycle[i0]]; B=F[o.cycle[(i0+1)%n]]; u=f-i0; }
  g.save(); g.translate(x,y); g.scale(sc*(dir||1),sc); g.lineCap='round'; g.lineJoin='round';
  for(let i=0;i<A.length;i++){ const a=A[i]; if(a.lod&&small) continue;
    let nums=a.nums; if(B&&u>0){ const b=B[i]; if(b&&b.nums.length===nums.length) nums=nums.map((v,k)=>v+(b.nums[k]-v)*u); }
    if(a.t==='K'){ g.restore(); continue; }
    const P=ppts(a.cmds,nums,small?5:8);
    if(a.t==='k'){ g.save(); g.beginPath(); for(const pl of P) pl.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.clip(); continue; }
    if(a.t==='o'){ g.beginPath(); for(const pl of P) pl.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.fillStyle=rgba(a.col===K?P2:a.col,a.k); g.fill(); continue; }
    if(a.t!=='s'){ if(o.paint){ const q=new Path2D(), bb=[1e9,1e9,-1e9,-1e9]; for(const pl of P) pl.forEach((p,k)=>{ k?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]); if(p[0]<bb[0]) bb[0]=p[0]; if(p[1]<bb[1]) bb[1]=p[1]; if(p[0]>bb[2]) bb[2]=p[0]; if(p[1]>bb[3]) bb[3]=p[1]; }); q.closePath(); q.bb=bb; wash(g,q,a.col,a.k,a.bl??(a.t==='d'?2.5:7),a.t==='d'?.25:(a.bl!=null?.85:.7)); }
      else { g.beginPath(); for(const pl of P) pl.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.fillStyle=rgba(a.col,a.k); g.fill(); } continue; }
    const pf=a.prof==='w'?'i':a.prof;
    if(o.paint&&a.prof!=='w'&&a.w>=2.2){ // a living brush line: the tip wavers a little, long lines are laid in two strokes, width swells and thins with the stroke's direction
      let sd=i*7.31+1; for(const pl of P){ const segs=brushSplit(pl,a.w,sd); for(const q of segs){ stroke(g,q,{w:Math.max(a.w*.9,minw),k:a.k*(.86+.28*(((sd*9301+49297)%233280)/233280)),col:K,h:1,e:.1,tp:1.3,jit:0,prof:'c',dry:pf==='n'&&a.w>5?.16:0,seed:sd}); sd+=3.7; } } continue; }
    for(const pl of P) stroke(g,pl,{w:Math.max(a.w,minw),k:a.k,col:a.prof==='w'?P2:K,h:pf==='n'?1.2:.6,e:pf==='l'?.12:.25,tp:1.3,jit:.03,prof:pf,dry:o.paint&&pf==='n'&&a.w>5?.18:0,seed:i+1}); }
  g.restore(); }
const FIGCACHE=new Map();
// the true extent of a drawing, read from its path numbers (1000-unit box), padded for brush width and wash blur
const FIGB=new Map();
function figBounds(name,key){ const id=name+'|'+key; let b=FIGB.get(id); if(b) return b; const F=FIG[name]; const A=F&&(F[key]||F[Object.keys(F)[0]]); let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  if(A) for(const a of A){ const n=a.nums; if(!n) continue; for(let i=0;i+1<n.length;i+=2){ const X=n[i], Y=n[i+1]; if(X<x0)x0=X; if(X>x1)x1=X; if(Y<y0)y0=Y; if(Y>y1)y1=Y; } }
  if(x0>x1){ x0=-1200; x1=1200; y0=-1230; y1=120; } const pad=90; b=[x0-pad,x1+pad,y0-pad,y1+pad]; FIGB.set(id,b); return b; }
function figSprite(g,name,key,x,y,h,dir){ const id=name+'|'+key+'|'+Math.round(h)+'|'+dir; let c=FIGCACHE.get(id);
  if(!c){ const b=figBounds(name,key), sc=h/1000, w=(b[1]-b[0])*sc, hh=(b[3]-b[2])*sc, ax=(dir<0?b[1]:-b[0])*sc, ay=-b[2]*sc; [c]=mk(Math.max(1,w),Math.max(1,hh)); const cg=c.getContext('2d'); figDraw(cg,name,ax,ay,h,dir,{a:key,paint:true}); c.ax=ax; c.ay=ay; if(FIGCACHE.size>80) FIGCACHE.delete(FIGCACHE.keys().next().value); FIGCACHE.set(id,c); }
  g.drawImage(c,x-c.ax,y-c.ay,c.cw,c.ch); }
/*FIGS-BEGIN*/
// ===== drawing toolkit for the figures: points, splines, offsets
const OCH=[160,112,70], IND=[70,88,104], SIEN=[150,84,52], MALA=[96,128,112];
const v_add=(a,b)=>[a[0]+b[0],a[1]+b[1]], v_sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], v_mul=(a,s)=>[a[0]*s,a[1]*s];
const v_len=a=>Math.hypot(a[0],a[1]), v_nrm=a=>{ const l=Math.hypot(a[0],a[1])||1; return [a[0]/l,a[1]/l]; };
const v_lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
const v_rot=(a,r)=>[a[0]*Math.cos(r)-a[1]*Math.sin(r),a[0]*Math.sin(r)+a[1]*Math.cos(r)];
// side normal of a segment: for a limb pointing down (+y) it points to +x (the front of a right-facing figure)
const v_side=(a,b)=>{ const d=v_nrm(v_sub(b,a)); return [d[1],-d[0]]; };
// point at fraction u along a→b, pushed sideways by off
const at=(a,b,u,off=0)=>{ const p=v_lerp(a,b,u), n=v_side(a,b); return [p[0]+n[0]*off,p[1]+n[1]*off]; };
const n1=v=>(Math.round(v*10)/10);
// Catmull-Rom spline through points → path of cubic segments. A point [x,y,1] is a corner (no tangent through it).
function cr(P,closed,k=1){
  const n=P.length; if(n<2) return ''; const Q=closed?[P[n-1],...P,P[0],P[1]]:[P[0],...P,P[n-1]];
  let d=`M ${n1(P[0][0])} ${n1(P[0][1])}`; const seg=closed?n:n-1;
  for(let i=1;i<=seg;i++){ const p0=Q[i-1],p1=Q[i],p2=Q[i+1],p3=Q[i+2]; const c1=p1[2]?p1:[p1[0]+(p2[0]-p0[0])/6*k,p1[1]+(p2[1]-p0[1])/6*k], c2=p2[2]?p2:[p2[0]-(p3[0]-p1[0])/6*k,p2[1]-(p3[1]-p1[1])/6*k];
    d+=` C ${n1(c1[0])} ${n1(c1[1])} ${n1(c2[0])} ${n1(c2[1])} ${n1(p2[0])} ${n1(p2[1])}`; }
  return closed?d+' Z':d; }
// closed outline from two open contours (a goes down one side, b comes back up the other)
const crShape=(a,b)=>cr([...a,...b.slice().reverse()],true);
// polyline sampling of a spline (for offsetting)
function crPts(P,per=6){ const out=[]; const n=P.length; const Q=[P[0],...P,P[n-1]];
  for(let i=1;i<n;i++){ const p0=Q[i-1],p1=Q[i],p2=Q[i+1],p3=Q[i+2]; const c1=p1[2]?p1:[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6], c2=p2[2]?p2:[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    for(let k=(i===1?0:1);k<=per;k++){ const u=k/per,m=1-u; out.push([m*m*m*p1[0]+3*m*m*u*c1[0]+3*m*u*u*c2[0]+u*u*u*p2[0],m*m*m*p1[1]+3*m*m*u*c1[1]+3*m*u*u*c2[1]+u*u*u*p2[1]]); } }
  return out; }
// a strip either side of a centre line, width profile w(u) → closed path (for sashes, reins, tails, mane locks)
function ribbon(P,w0,w1,per=5){ const pts=crPts(P,per), n=pts.length, L=[],R=[];
  for(let i=0;i<n;i++){ const a=pts[Math.max(0,i-1)], b=pts[Math.min(n-1,i+1)], s=v_side(a,b), u=i/(n-1), w=(w0+(w1-w0)*u)/2; L.push([pts[i][0]+s[0]*w,pts[i][1]+s[1]*w]); R.push([pts[i][0]-s[0]*w,pts[i][1]-s[1]*w]); }
  return 'M '+[...L,...R.reverse()].map(p=>n1(p[0])+' '+n1(p[1])).join(' L ')+' Z'; }
const P_=(...a)=>a; // readability
// hair: a bundle of strokes following a guide curve, fanned and jittered (seeded)
function locks(G,n,spread,seed,taper=.4){ const r=mulberry(seed); let d=''; const pts=crPts(G,4), m=pts.length;
  for(let k=0;k<n;k++){ const o=(k/(n-1)-.5)*spread, j=(r()-.5)*spread*.25, cut=Math.floor(m*(1-taper*r())); const Q=[];
    for(let i=0;i<cut;i+=2){ const a=pts[Math.max(0,i-1)], b=pts[Math.min(m-1,i+1)], s=v_side(a,b), f=(1-i/m*.6); Q.push([pts[i][0]+s[0]*(o+j)*f,pts[i][1]+s[1]*(o+j)*f]); }
    if(Q.length>1) d+=cr(Q)+' '; }
  return d; }
// scale + shift a list of figure items (line widths scale too)
function xf(items,s,dx,dy){ return items.map(it=>{ let i=0; const d=(it[1]||'').replace(/-?\d*\.?\d+/g,m=>String(n1(+m*s+(i++%2?dy:dx)))); const o=[it[0],d,...it.slice(2)]; if(it[0]==='s') o[2]=it[2]*s; return o; }); }
// muted mineral colours for clothing, as in the painting manuals
const FLESH=[224,186,152];
const COL={indigo:[84,100,140],bluegrey:[122,140,166],teal:[96,138,126],ochre:[200,156,80],sienna:[156,104,70],verm:[194,70,44],grey:[136,136,132],sky:[150,172,198],straw:[178,150,96],ink:[60,60,62]};
// colour the grey garment washes, keep skin and ink; thicken the brush lines (bold) — applied to finished figure items
function paintFig(items,col,o={}){ const bold=o.bold??1, k=o.k??1;
  return items.map(it=>{ const t=it[0];
    if(t==='s'){ const w=it[2]; const o2=it.slice(); o2[2]=w*(w>=3?bold:1); return o2; }
    if(t==='f'&&it[3]===OCH&&it[2]<=.07) return ['f',it[1],.4,FLESH,2]; // skin: a warm flesh wash, never bare paper
    if(t==='f'&&it[2]===.071&&col) return null;
    if(t==='f'&&col&&(it[3]===undefined||it[3]===K)&&it[2]<=.2){ return ['f',it[1],Math.min(.75,(.34+(it[2]-.06)*1.8)*k),col,3]; }
    return it; }).filter(Boolean); }
// scale x and y separately (sx<0 mirrors)
function xf2(items,sx,sy,dx,dy){ return items.map(it=>{ let i=0; const d=(it[1]||'').replace(/-?\d*\.?\d+/g,m=>String(n1(i++%2?+m*sy+dy:+m*sx+dx))); const o=[it[0],d,...it.slice(2)]; if(it[0]==='s') o[2]=it[2]*Math.abs(sy); return o; }); }
const XACT={}, XFIG={}, SETX=[];
const JADE=[118,160,128], BRONZE=[96,120,98], PAPERW=[236,226,200];

// ===== the horse: drawn from landmarks (withers 600 units high, facing right)
// legs are generated from joints with anatomical contours, so a walk can be keyed by moving joints only
const HB={ // body landmarks — a deep barrel, legs about as long as the body is deep
 chestLow:[262,-372], ptShoulder:[312,-476], chestUp:[328,-540], neckU1:[344,-604], neckU2:[358,-668], throat:[372,-744],
 jowlB:[384,-712], jowl:[412,-686], jaw:[452,-656], chin:[484,-624], lipLo:[504,-618], mouth:[512,-626], lipUp:[530,-632], muzzle:[534,-654], noseTop:[516,-684],
 face:[480,-748], brow:[442,-806], forehead:[420,-834], poll:[394,-852],
 crest1:[364,-858], crest2:[322,-834], crest3:[274,-792], crest4:[218,-722], withers:[160,-640], back1:[90,-604], back2:[0,-596], loin:[-104,-600], hip:[-180,-612], croup:[-254,-614], tailRoot:[-328,-590],
 butt1:[-358,-560], buttPt:[-374,-518], thighIn:[-348,-450], thighIn2:[-292,-398], stifleIn:[-206,-368], belly1:[-156,-352], belly2:[-70,-330], belly3:[30,-320], belly4:[124,-326], elbow:[198,-340], chestIn:[232,-360]
};
// the head is drawn a size up from life, as the old masters did, about the throat
const HEADK=['throat','jowlB','jowl','jaw','chin','lipLo','mouth','lipUp','muzzle','noseTop','face','brow','forehead','poll'], HC=[380,-760], HS=1.14;
const HT=[22,58]; // carry the head lower and forward: a calmer horse, a shorter-looking neck
for(const k of HEADK) HB[k]=[HC[0]+(HB[k][0]-HC[0])*HS+HT[0],HC[1]+(HB[k][1]-HC[1])*HS+HT[1]];
HB.crest1=[HB.crest1[0]+18,HB.crest1[1]+50]; HB.crest2=[HB.crest2[0]+10,HB.crest2[1]+30]; HB.crest3=[HB.crest3[0]+4,HB.crest3[1]+12]; HB.neckU2=[HB.neckU2[0]+10,HB.neckU2[1]+24]; HB.neckU1=[HB.neckU1[0]+6,HB.neckU1[1]+8];
const hx=(x,y)=>[n1(HC[0]+(x-HC[0])*HS+HT[0]),n1(HC[1]+(y-HC[1])*HS+HT[1])];
let LEGW=1;
// foreleg contours from joints E (elbow) K (knee) F (fetlock) H (hoof centre on ground)
function foreLeg(E,K,F,H){
  const at=(a,b,u,o)=>{ const p=v_lerp(a,b,u), n=v_side(a,b); return [p[0]+n[0]*o*LEGW,p[1]+n[1]*o*LEGW]; }, C=v_lerp(F,H,.66), sF=v_side(F,C);
  const front=[[E[0]+66,E[1]-22],at(E,K,.25,46),at(E,K,.62,35),at(E,K,.93,26),at(K,F,.08,25),at(K,F,.5,17),at(K,F,.93,17),[F[0]+sF[0]*18*LEGW,F[1]+sF[1]*18*LEGW],at(F,C,.6,13),at(F,C,1,14)];
  const back=[[E[0]-2,E[1]+2],at(E,K,.22,-33),at(E,K,.68,-24),at(E,K,.98,-23),at(K,F,.08,-28),at(K,F,.18,-19),at(K,F,.62,-19),at(K,F,.9,-22),[F[0]-sF[0]*24*LEGW,F[1]-sF[1]*24*LEGW],at(F,C,.55,-12),at(F,C,1,-15)];
  return {front,back,C,F,H,K,E};
}
function hindLeg(S,Hk,F,H){
  const at=(a,b,u,o)=>{ const p=v_lerp(a,b,u), n=v_side(a,b); return [p[0]+n[0]*o*LEGW,p[1]+n[1]*o*LEGW]; }, C=v_lerp(F,H,.66), sF=v_side(F,C), up=v_nrm(v_sub(S,Hk));
  const front=[[S[0]+20,S[1]-4],at(S,Hk,.3,26),at(S,Hk,.68,17),at(S,Hk,.95,20),at(Hk,F,.1,18),at(Hk,F,.55,15),at(Hk,F,.94,17),[F[0]+sF[0]*17*LEGW,F[1]+sF[1]*17*LEGW],at(F,C,.6,12),at(F,C,1,14)];
  const pk=v_add(at(S,Hk,1,-30),v_mul(up,16));
  const back=[HB.buttPt,v_lerp(HB.buttPt,at(S,Hk,.5,-44),.5).map((v,i)=>v+(i?0:-12)),at(S,Hk,.55,-46),at(S,Hk,.86,-30),pk,at(Hk,F,.1,-21),at(Hk,F,.55,-18),at(Hk,F,.9,-21),[F[0]-sF[0]*24*LEGW,F[1]-sF[1]*24*LEGW],at(F,C,.55,-12),at(F,C,1,-15)];
  return {front,back,C,F,H,K:Hk,E:S};
}
// a hoof from the coronet C toward the ground point H
function hoof(L){ const {C,F,H}=L, d=v_nrm(v_sub(H,F)), s=[d[1],-d[0]], len=Math.max(36,v_len(v_sub(H,C))+8);
  const tip=v_add(C,v_mul(d,len)), toe=v_add(tip,v_mul(s,32*LEGW)), heel=v_add(tip,v_mul(s,-22*LEGW)), cf=v_add(C,v_mul(s,17*LEGW)), cb=v_add(C,v_mul(s,-16*LEGW));
  return {d:`M ${n1(cf[0])} ${n1(cf[1])} L ${n1(toe[0])} ${n1(toe[1])} L ${n1(heel[0])} ${n1(heel[1])} L ${n1(cb[0])} ${n1(cb[1])} Z`, line:cr([cb,cf])}; }
function legItems2(L,ink,tone,shade){ const hf=hoof(L), sh=L.back.slice(1,8), shIn=sh.map((p,i)=>v_lerp(p,L.front[i+1],.38));
  return [['o',crShape(L.front,L.back),1],['f',crShape(L.front,L.back),tone],['f',crShape(sh,shIn),shade],
    ['s',cr(L.front.slice(1)),4.2,ink,'i'],['s',cr(L.back),4.6,ink,'n'],['d',hf.d,ink*.85],['s',hf.line,2.2,ink*.6,'i',1]]; }
// walk: each leg loops through landing (F), mid-stance (V), push-off (B), folded swing (S)
const FORE_CFG={F:[[254,-182],[286,-62],[300,0]],V:[[212,-182],[214,-60],[230,0]],B:[[178,-184],[140,-68],[130,-2]],S:[[258,-208],[206,-104],[196,-62]]};
const HIND_CFG={F:[[-180,-372],[-236,-234],[-206,-64],[-192,0]],V:[[-196,-368],[-280,-228],[-270,-62],[-258,0]],B:[[-212,-364],[-318,-238],[-350,-74],[-362,-4]],S:[[-182,-376],[-264,-262],[-250,-128],[-238,-96]]};
function legPose(cfg,ph){ const seq=['F','V','B','S'], pts=[0,.3,.62,.82,1], f=((ph%1)+1)%1; let i=0; while(f>pts[i+1]) i++; const u=(f-pts[i])/(pts[i+1]-pts[i]), A=cfg[seq[i]], B=cfg[seq[(i+1)%4]];
  return A.map((p,k)=>v_lerp(p,B[k],u)); }
function horseBody(o){ const b=HB;
  const sil=[b.chestLow,b.ptShoulder,b.chestUp,b.neckU1,b.neckU2,b.throat,b.jowlB,b.jowl,b.jaw,b.chin,b.lipLo,b.lipUp,b.muzzle,b.noseTop,b.face,b.brow,b.forehead,b.poll,b.crest1,b.crest2,b.crest3,b.crest4,b.withers,b.back1,b.back2,b.loin,b.hip,b.croup,b.tailRoot,b.butt1,b.buttPt,b.thighIn,b.thighIn2,b.stifleIn,b.belly1,b.belly2,b.belly3,b.belly4,b.elbow,b.chestIn];
  const thin=o.thin, ink=.9;
  return [
   ['o',cr(sil,true),1], // an opaque ground under the wash, so what is behind the horse does not show through
   ['f',cr(sil,true),o.tone??.12],
   // volume: shadow under the barrel, neck, buttock and jaw
   ['f',cr([[196,-350],[124,-338],[30,-332],[-70,-342],[-156,-364],[-200,-380],[-150,-420],[-50,-396],[50,-392],[150,-400],[206,-384]],true),.17],
   ['f',cr([[306,-484],HB.chestUp,HB.neckU1,HB.neckU2,HB.throat,v_lerp(HB.throat,[332,-620],.4),[328,-610],[306,-550],[294,-500]],true),.15],
   ['f',cr([[-328,-590],[-358,-560],[-374,-518],[-348,-450],[-306,-462],[-326,-520],[-336,-566]],true),.15],
   ['f',cr([HB.jowlB,HB.jowl,HB.jaw,HB.chin,hx(460,-676),hx(426,-704)],true),.12],
   ['f',cr([[160,-628],[112,-560],[84,-470],[64,-360],[150,-346],[204,-372],[232,-470],[222,-580]],true),.05],
   // contours
   ['s',cr([b.poll,b.crest1,b.crest2,b.crest3,b.crest4,b.withers]),6.2,ink,'n'],
   ['s',cr([b.withers,b.back1,b.back2,b.loin,b.hip,b.croup,b.tailRoot]),5.4,ink,'l'],
   ['s',cr([b.tailRoot,b.butt1,b.buttPt]),5,ink,'n'],
   ['s',cr([b.forehead,b.brow,b.face,b.noseTop,b.muzzle,b.lipUp]),3.6,ink,'i'],
   ['s',cr([b.mouth,b.lipLo,b.chin,b.jaw,b.jowl,b.jowlB,b.throat]),3.6,ink,'i'],
   ['s',cr([b.throat,b.neckU2,b.neckU1,b.chestUp,b.ptShoulder,b.chestLow]),4.6,ink,'l'],
   ['s',cr([b.elbow,b.belly4,b.belly3,b.belly2,b.belly1,b.stifleIn]),4.8,ink,'l'],
   // ears, eye, nostril, mouth
   ['f',cr([[...hx(396,-848)],[...hx(400,-890)],[...hx(412,-922),1],[...hx(422,-884)],[...hx(418,-842)]],true),.22],
   ['s',cr([[...hx(396,-848)],[...hx(400,-890)],[...hx(412,-922),1],[...hx(422,-884)],[...hx(418,-842)]]),3,ink,'i'],
   ['s',cr([[...hx(404,-852)],[...hx(410,-886)],[...hx(411,-904)]]),1.8,.6,'i',1],
   ['s',cr([[...hx(378,-850)],[...hx(374,-888)],[...hx(382,-912),1],[...hx(392,-882)]]),2.6,ink*.8,'i'],
   ['s',cr([[...hx(444,-788)],[...hx(454,-797)],[...hx(467,-795)],[...hx(472,-786)],[...hx(461,-780)],[...hx(448,-782)],[...hx(444,-788)]]),2.6,ink,'i'],['d',cr([[...hx(455,-792)],[...hx(464,-791)],[...hx(464,-784)],[...hx(455,-784)]],true),.92],
   ['s',cr([[...hx(440,-800)],[...hx(455,-810)],[...hx(472,-805)]]),2.2,.7,'i',1],
   ['s',cr([[...hx(512,-676)],[...hx(503,-668)],[...hx(505,-657)],[...hx(514,-653)]]),3,ink,'i'],
   ['s',cr([[...hx(532,-638)],[...hx(516,-630)],[...hx(502,-627)]]),2.2,ink*.8,'i',1],
   ['s',cr([[...hx(436,-776)],[...hx(456,-748)],[...hx(462,-716)],[...hx(450,-690)]]),2.2,.45,'l',1],
   // anatomy: shoulder blade and upper arm, triceps, point of hip, thigh, gaskin, jugular groove, chestnut
   ['s',cr([[178,-606],[218,-546],[268,-496],[300,-474]]),2.6,.5,'l',1],
   ['s',cr([[164,-560],[172,-470],[186,-390],[196,-352]]),2.6,.45,'l',1],
   ['s',cr([[-150,-590],[-160,-566],[-178,-552]]),2.6,.55,'l',1],
   ['s',cr([[-170,-556],[-184,-480],[-196,-410],[-204,-374]]),2.6,.45,'l',1],
   ['s',cr([[-302,-580],[-292,-510],[-302,-450]]),2.2,.35,'l',1],
   ['s',cr([v_lerp(HB.throat,HB.jowlB,.3),[356,-650],[328,-590]]),2.2,.35,'l',1],
   ...(thin?[['s',cr([[60,-520],[52,-470],[56,-420]])+' '+cr([[16,-516],[10,-466],[14,-414]])+' '+cr([[-28,-520],[-34,-470],[-30,-420]]),1.6,.28,'l',1],
     ['s',cr([[-178,-606],[-170,-590]]),3.4,.7,'i',1]]:[])
  ];
}
function horseMane(o){ const c=[HB.poll,v_lerp(HB.poll,HB.crest1,.6),HB.crest2,HB.crest3,HB.crest4,[170,-646]];
  let d=''; const r=mulberry(11); for(let i=0;i<c.length-1;i++) for(let k=0;k<4;k++){ const p=v_lerp(c[i],c[i+1],k/4), L=40+r()*36-(i===0?10:0), sw=o.wind||0;
    d+=cr([p,[p[0]-8-sw*10,p[1]+L*.45],[p[0]-18-r()*10-sw*24,p[1]+L]])+' '; }
  return [['s',cr([HB.poll,v_lerp(HB.poll,HB.crest1,.5),HB.crest1]),2,.8,'l'],['s',d,2.4,.72,'l'],
    ['s',cr([hx(410,-846),hx(426,-828),hx(432,-806)])+' '+cr([hx(406,-844),hx(418,-824),hx(418,-804)]),2.2,.8,'l',1]]; }
function horseTail(o){ const sw=o.sw||0, w=o.wind||0; const G=[[-330,-590],[-370,-582],[-402-w*20,-536],[-420-w*40+sw,-456],[-424-w*60+sw*1.6,-366],[-416-w*80+sw*2,-282],[-406-w*90+sw*2.2,-236]];
  return [['f',ribbon(G,28,60,4),.2],['s',locks(G,15,62,5,.32),2.2,.55,'l'],['s',cr([[-330,-590],[-354,-584],[-368,-574]]),5,.85,'n']]; }
// tack: bridle, reins, saddle with mudguard panel, girth, breast collar and crupper with tassels
function horseTack(o){ const ink=.85, tas=(x,y)=>[['s',cr([[x,y],[x-1,y+14]]),1.8,.7,'i',1],['d',cr([[x-5,y+12],[x+5,y+12],[x+7,y+30],[x+2,y+36],[x-3,y+36],[x-7,y+30]],true),.7,ZHU]];
  const cl=o.cloth||IND;
  return [
   ['s',cr([[...hx(396,-846)],[...hx(408,-800)],[...hx(426,-748)],[...hx(452,-702)]])+' '+cr([[...hx(418,-824)],[...hx(446,-818)]])+' '+cr([[...hx(470,-712)],[...hx(504,-696)],[...hx(522,-692)]])+' '+cr([[...hx(454,-702)],[...hx(480,-660)],[...hx(500,-634)]]),2.8,ink,'i'],
   ['s',cr([[...hx(500,-636)],[...hx(490,-626)],[...hx(476,-628)]]),2.4,ink,'i',1],
   ['f',cr([[124,-606],[-104,-604],[-116,-440],[-96,-420],[112,-418],[136,-438]],true),.24,cl],
   ['s',cr([[124,-606],[136,-438],[112,-418],[-96,-420],[-116,-440],[-104,-604]]),3.2,ink,'i'],
   ['s',cr([[110,-590],[120,-448],[104,-434],[-84,-436],[-100,-450],[-92,-592]]),1.8,.6,'i',1],
   ['s',cr([[60,-560],[40,-520],[60,-480],[90,-500]])+' '+cr([[-40,-560],[-60,-520],[-40,-480],[-10,-500]])+' '+cr([[10,-470],[30,-450],[50,-470]]),1.6,.45,'i',1],
   ['f',cr([[150,-612],[112,-648],[84,-636],[-10,-620],[-84,-636],[-114,-660],[-124,-612],[-60,-598],[60,-596]],true),.62],
   ['s',cr([[150,-612],[120,-652],[96,-656]])+' '+cr([[-124,-612],[-116,-662],[-92,-666]]),4.4,ink,'n'],
   ['s',cr([[96,-656],[60,-630],[-10,-620],[-70,-634],[-92,-666]]),3.4,ink,'i'],
   ['s',cr([[22,-430],[30,-380],[40,-326]]),5,ink*.8,'i'],
   ['s',cr([[14,-600],[18,-500],[22,-400]]),2.4,ink*.8,'i'],['s',cr([[6,-402],[38,-402]])+' '+cr([[10,-402],[12,-376],[34,-376],[36,-402]]),2.6,ink,'i'],
   ['s',cr([[150,-604],[236,-566],[306,-504]]),3.8,ink,'i'],
   ['s',cr([[-114,-610],[-200,-606],[-282,-594],[-330,-584]]),3.2,ink,'i'],
   ...tas(222,-570),...tas(258,-548),...tas(288,-524),...tas(-176,-606),...tas(-236,-600),...tas(-292,-592),
   ['s',cr([[...hx(500,-640)],[420,-640],[300,-680],[180,-700],[66,-690]]),1.8,.7,'i',1]
  ]; }
const mixP=(A,B,u)=>A.map((p,k)=>v_lerp(p,B[k],u));
function horseKey(ph,o={}){ let fn=legPose(FORE_CFG,ph), ff=legPose(FORE_CFG,ph+.5), hn=legPose(HIND_CFG,ph+.75), hf=legPose(HIND_CFG,ph+.25);
  if(o.stand){ fn=FORE_CFG.V; ff=mixP(FORE_CFG.V,FORE_CFG.F,.45); hn=mixP(HIND_CFG.V,HIND_CFG.F,.3); hf=mixP(HIND_CFG.V,HIND_CFG.B,.35); }
  const E=[HB.elbow[0]+2,HB.elbow[1]], sh=(L,dx)=>L.map(p=>[p[0]+dx,p[1]-4]);
  const LFn=foreLeg([E[0],E[1]],...fn), LFf=foreLeg([E[0]-24,E[1]-6],...sh(ff,-24)), LHn=hindLeg(...hn), LHf=hindLeg(...sh(hf,-22));
  return [...legItems2(LFf,.55,.2,.1),...legItems2(LHf,.55,.2,.1),...(o.deer?[['f',cr([[-330,-590],[-372,-570],[-380,-520],[-350,-500],[-326,-540]],true),.9,PAPERW,2],['s',cr([[-330,-590],[-372,-570],[-380,-520],[-350,-500]]),2.6,.85,'l']]:horseTail(o)),...horseBody(o),...(o.deer?[]:horseMane(o)),...legItems2(LHn,.9,.1,.1),...legItems2(LFn,.9,.1,.1),...(o.tack?horseTack(o):[])];
}
defFig('horse2',{A:horseKey(0),B:horseKey(.25),C:horseKey(.5),D:horseKey(.75),stand:horseKey(0,{stand:1})});
defFig('horse2t',{A:horseKey(0,{tack:1}),B:horseKey(.25,{tack:1}),C:horseKey(.5,{tack:1}),D:horseKey(.75,{tack:1}),stand:horseKey(0,{tack:1,stand:1})});

// ===== the human figure: a skeleton dressed by costume functions (facing right, three-quarter view)
// 1000 units ≈ standing height to the crown; head 128 units (about 7.4 heads)
const RIG={}; // poses
function headItems(c,o){ // c = skull centre; o: {s, tilt, hat, beard, bald, tufts, scarf, cone, helmet, ink, young}
  // painted the old way: an egg-shaped head, the face left blank but for the line of brow, nose and chin; hair drawn as a dark cap and a topknot
  const s=o.s||1, tl=o.tilt||0, ink=o.ink??.9, T=(x,y)=>{ const r=v_rot([x*s,y*s],tl); return [c[0]+r[0],c[1]+r[1]]; }, TP=a=>a.map(p=>p[2]?[...T(p[0],p[1]),1]:T(p[0],p[1]));
  const it=[];
  const face=o.young?[[34,-46],[44,-18],[44,-4],[50,8],[46,16],[48,26],[44,36],[34,48],[16,56],[-6,52],[-22,36],[-34,12],[-42,-14],[-40,-40],[-24,-58],[0,-64],[20,-60]]
    :[[32,-48],[42,-20],[40,-8],[50,6],[44,14],[46,24],[42,34],[40,46],[28,58],[8,58],[-12,44],[-26,20],[-40,-6],[-44,-32],[-30,-56],[-4,-66],[18,-62]];
  it.push(['o',cr(TP(face),true),1],['f',cr(TP(face),true),.06,OCH,2]);
  // the one decisive line of the face: brow, nose, lips, chin, under the jaw to the ear
  const prof=o.young?[[34,-46],[44,-18],[44,-4],[50,8],[46,16],[48,26],[44,36],[34,48],[16,56],[-6,52]]:[[32,-48],[42,-20],[40,-8],[50,6],[44,14],[46,24],[42,34],[40,46],[28,58],[8,58],[-10,46]];
  it.push(['s',cr(TP(prof)),2.1,ink,'i']);
  it.push(['s',cr(TP([[20,-12],[30,-12]])),2.4,ink*.9,'i',1]);
  it.push(['s',cr(TP([[-10,-8],[-18,-6],[-20,8],[-14,22],[-6,24]])),2.6,ink*.85,'i',1]);
  if(o.bald){ it.push(['s',cr(TP([[32,-48],[18,-62],[-6,-68],[-32,-58],[-44,-32],[-42,-4],[-30,20]])),3.6,ink,'i']); }
  else if(o.tufts){ it.push(['s',cr(TP([[34,-46],[20,-60],[0,-64],[-24,-58],[-40,-40],[-42,-14],[-34,12]])),3.4,ink,'i']);
    it.push(['d',cr(TP([[-20,-60],[-28,-72],[-20,-82],[-8,-78],[-8,-64]]),true),.85],['d',cr(TP([[6,-64],[8,-78],[20,-82],[28,-72],[20,-60]]),true),.85]); }
  else if(!o.helmet){ // hair: a cap of black from the hairline over the crown to the nape; topknot with a band unless a hat hides it
    const hair=[[30,-46],[16,-48],[2,-42],[-12,-32],[-22,-20],[-32,-8],[-42,-8],[-46,-28],[-38,-50],[-14,-66],[12,-64]];
    it.push(['o',cr(TP(hair),true),1],['f',cr(TP(hair),true),o.grey?.36:.8,K,2],['s',cr(TP([[30,-46],[14,-62],[-14,-68],[-38,-52],[-46,-28],[-44,-6]])),1.8,ink,'l'],['s',cr(TP([[-44,-8],[-42,10],[-32,28]])),1.8,ink,'l'],['s',cr(TP([[22,-50],[0,-58],[-24,-54]]))+' '+cr(TP([[10,-40],[-14,-48],[-34,-36]])),1,.5,'w',1]);
    if(o.woman&&o.hair&&typeof WHAIR!=='undefined'&&WHAIR[o.hair]) it.push(...WHAIR[o.hair](TP,ink,o));
    else if(o.woman){ // a woman's hair: full at the temples and nape, gathered into two high loops with a pin and a flower
      const bun1=[[-36,-58],[-60,-96],[-48,-140],[-14,-150],[0,-120],[-8,-70]], bun2=[[-6,-66],[6,-120],[30,-150],[56,-130],[46,-90],[20,-62]], nape=[[-40,-10],[-60,10],[-62,40],[-40,52],[-24,30]];
      for(const B of [nape,bun1,bun2]) it.push(['o',cr(TP(B),true),1],['f',cr(TP(B),true),.82,K,2],['s',cr(TP(B),true),1.6,ink,'l']);
      it.push(['s',cr(TP([[-40,-120],[-20,-110],[10,-130]]))+' '+cr(TP([[20,-140],[40,-120]])),1,.5,'w',1],['s',cr(TP([[-70,-100],[70,-120]])),2.2,ink*.9,'i'],['f',cr(TP([[52,-122],[66,-130],[72,-116],[60,-108]]),true),.8,COL.verm,1]); }
    else if(!o.hat&&!o.cone&&!o.scarf){ it.push(['o',cr(TP([[-16,-60],[-18,-82],[-6,-96],[10,-92],[14,-74],[8,-60]]),true),1],['f',cr(TP([[-16,-60],[-18,-82],[-6,-96],[10,-92],[14,-74],[8,-60]]),true),.85,K,2],['s',cr(TP([[-16,-60],[-18,-82],[-6,-96],[10,-92],[14,-74]])),1.6,ink,'l'],['s',cr(TP([[-14,-74],[-2,-77],[12,-78]])),2.4,ink*.5,'w',1],['s',cr(TP([[-20,-86],[22,-82]])),1.8,ink*.8,'i',1]); } }
  if(o.beard&&typeof o.beard==='string'&&typeof BEARDS!=='undefined'&&BEARDS[o.beard]) it.push(...BEARDS[o.beard](TP,ink,o));
  else if(o.beard){ // drooping moustache, cheek whiskers and a long thin beard
    const L=o.beard===2?150:110;
    it.push(['s',cr(TP([[46,27],[38,32],[30,44],[26,56]]))+' '+cr(TP([[48,28],[50,36],[48,46]])),2,ink*.85,'l']);
    it.push(['s',locks(TP([[38,50],[34,62+L*.3],[30,62+L*.7],[24,62+L]]),7,22,3,.35),1.8,ink*.75,'l']);
    it.push(['s',locks(TP([[-14,30],[-6,48],[8,60],[22,64]]),4,10,7,.2),1.4,ink*.55,'l',1]); }
  if(o.hat&&typeof HATS!=='undefined'&&HATS[o.hat]) it.push(...HATS[o.hat](TP,ink,o));
  if(o.hat==='dongpo'){ // Dongpo cap: four inner walls of black gauze; shorter outer walls set corner-on, a corner between the brows
    it.push(['d',cr(TP([[-42,-44],[30,-50],[26,-118],[18,-126],[-28,-124],[-38,-114]]),true),.42]);
    it.push(['s',cr(TP([[-42,-44],[-38,-114],[-28,-124],[18,-126],[26,-118],[30,-50]])),2.6,ink,'i']);
    it.push(['s',cr(TP([[-10,-50],[-12,-124]])),1.6,.5,'w',1]);
    it.push(['d',cr(TP([[-48,-42],[38,-46],[34,-88],[8,-82,1],[-24,-94],[-46,-88]]),true),.55]);
    it.push(['s',cr(TP([[-48,-42],[-46,-88],[-24,-94],[8,-82,1],[34,-88],[38,-46]])),2.6,ink,'i']);
    it.push(['s',cr(TP([[8,-46],[8,-82]])),2.2,.55,'w',1]);
    it.push(['s',cr(TP([[-46,-48],[2,-52],[38,-50]])),3.2,ink,'n']);
  }
  if(o.hat==='futou'){ // soft gauze cap with two ribbons hanging behind
    it.push(['f',cr(TP([[-46,-44],[36,-48],[40,-84],[20,-108],[-14,-112],[-42,-96],[-50,-70]]),true),.68]);
    it.push(['s',cr(TP([[-46,-44],[-50,-70],[-42,-96],[-14,-112],[20,-108],[40,-84],[36,-48]])),3,ink,'i']);
    it.push(['s',cr(TP([[-30,-88],[-8,-98],[18,-94]])),2,ink*.5,'i',1]);
    it.push(['f',ribbon(TP([[-46,-60],[-70,-40],[-84,0],[-90,40]]),16,10,4),.6],['f',ribbon(TP([[-42,-70],[-62,-36],[-70,10],[-72,58]]),14,9,4),.5]); }
  if(o.scarf){ // a cloth wrapped over the topknot, ends tied behind
    it.push(['f',cr(TP([[34,-46],[30,-66],[10,-80],[-20,-80],[-44,-62],[-52,-34],[-40,-30],[-10,-52]]),true),.5]);
    it.push(['s',cr(TP([[34,-46],[30,-66],[10,-80],[-20,-80],[-44,-62],[-52,-34]])),3,ink,'i']);
    it.push(['d',cr(TP([[-14,-80],[-10,-100],[8,-104],[16,-84]]),true),.6]);
    it.push(['s',cr(TP([[-48,-44],[-74,-46],[-96,-36]]))+' '+cr(TP([[-48,-40],[-70,-30],[-88,-14]])),3.4,ink*.8,'l']); }
  if(o.cone){ // bamboo rain hat: a broad shallow cone, pulled down to the brows
    const R=o.cone, TP0=TP; { const TP=a=>TP0(a.map(p=>p[2]?[p[0],p[1]+20,1]:[p[0],p[1]+20])); it.push(['o',cr(TP([[-R,-34],[0,-104],[R*1.06,-38],[R*.6,-26],[0,-24],[-R*.6,-24]]),true),1],['f',cr(TP([[-R,-34],[0,-104],[R*1.06,-38],[R*.6,-26],[0,-24],[-R*.6,-24]]),true),.42,OCH,3]);
    it.push(['s',cr(TP([[-R,-34],[-R*.5,-70],[0,-104,1]]))+' '+cr(TP([[0,-104],[R*.5,-70],[R*1.06,-38]])),3,ink,'i']);
    it.push(['s',cr(TP([[-R,-34],[-R*.5,-26],[0,-23],[R*.5,-26],[R*1.06,-38]])),3.2,ink,'n']);
    let d=''; for(let k=1;k<8;k++){ const u=k/8; d+=cr(TP([[0,-104],[(-R+u*2.06*R)*.5,-64-Math.abs(u-.5)*12],[-R+u*2.06*R,-26-Math.abs(u-.5)*16]]))+' '; } it.push(['s',d,1.4,ink*.5,'i',1]);
    it.push(['s',cr(TP([[-30,-26],[-24,10],[-2,50],[20,60]])),1.4,ink*.6,'i',1]); } }
  if(o.helmet){ it.push(['d',cr(TP([[-46,-30],[-48,-62],[-24,-86],[12,-88],[38,-66],[42,-40],[30,-44],[0,-56],[-30,-52]]),true),.85]);
    it.push(['f',cr(TP([[-46,-30],[-62,10],[-52,44],[-30,30],[-28,-10]]),true),.5]); it.push(['s',cr(TP([[-46,-30],[-62,10],[-52,44],[-30,30]])),2.6,ink,'i']);
    it.push(['s',cr(TP([[-30,-64],[-8,-72],[20,-68]])),2,.4,'w',1]);
    it.push(['d',cr(TP([[0,-88],[-6,-118],[-24,-150],[-10,-120],[8,-90]]),true),.8,ZHU]); it.push(['s',cr(TP([[0,-88],[2,-100]])),3,ink,'i']); }
  return it;
}
// a hand: wrist w, direction d (unit, along the forearm), side n; kinds: open, fist, cup, point
function handItems(w,d,kind,ink,s=1){ const n=[d[1],-d[0]], P=(x,y)=>[w[0]+(d[0]*x+n[0]*y)*s,w[1]+(d[1]*x+n[1]*y)*s], TP=a=>a.map(p=>P(p[0],p[1]));
  if(kind==='fist') return [['f',cr(TP([[0,15],[22,18],[40,12],[46,-2],[38,-16],[18,-18],[0,-14]]),true),.05,OCH],['s',cr(TP([[0,15],[22,18],[40,12],[46,-2],[38,-16],[18,-18],[2,-14]])),2.4,ink,'i'],['s',cr(TP([[30,14],[34,-6]]))+' '+cr(TP([[20,-16],[34,-8],[38,4]])),1.6,ink*.7,'i',1]];
  if(kind==='point') return [['f',cr(TP([[0,14],[30,14],[72,10],[74,4],[40,2],[34,-12],[14,-16],[0,-12]]),true),.05,OCH],['s',cr(TP([[0,14],[30,14],[72,10],[74,4],[40,2],[34,-12],[14,-16],[0,-12]])),2.2,ink,'i'],['s',cr(TP([[18,-14],[30,-24],[38,-18]])),1.6,ink*.7,'i',1]];
  if(kind==='cup') return [['f',cr(TP([[0,14],[24,16],[42,10],[44,-6],[28,-16],[0,-12]]),true),.05,OCH],['s',cr(TP([[0,14],[24,16],[42,10],[44,-6],[28,-16],[2,-12]])),2.2,ink,'i'],['f',cr(TP([[30,8],[54,8],[50,-10],[34,-10]]),true),.5,ZHU],['s',cr(TP([[30,8],[54,8],[50,-10],[34,-10],[30,8]])),2,ink,'i']];
  return [['f',cr(TP([[0,14],[28,16],[56,12],[66,4],[58,-4],[36,-6],[30,-20],[14,-18],[0,-12]]),true),.05,OCH],['s',cr(TP([[0,14],[28,16],[56,12],[66,4],[58,-4],[36,-6],[30,-20],[14,-18],[2,-12]])),2.2,ink,'i'],['s',cr(TP([[30,10],[56,6]])),1.4,ink*.6,'i',1]];
}
// wide hanging sleeve on the arm sh→el→wr. bag: how far the sleeve falls below the forearm; cuff: half-width of the opening
function sleeveItems(sh,el,wr,o){ const ink=o.ink??.9, tone=o.tone??.1, col=o.col||K, bag=o.bag??170, cw=o.cuff??60, ua=o.arm??34;
  const sU=v_side(sh,el), n=v_side(el,wr), d=v_nrm(v_sub(wr,el)), eb=v_nrm(v_add(sU,n));
  const cT=v_add(wr,v_mul(n,cw*.55)), cB=v_add(wr,v_mul(n,-cw*1.05));
  const mid=v_lerp(el,wr,.5), low=[mid[0]+d[0]*30,Math.max(mid[1],wr[1])+bag];
  const shTop=v_add(sh,[-4,-16]), uBack=at(sh,el,.5,-ua-6), eBack=v_add(el,v_mul(eb,-ua-10)), eFront=v_add(el,v_mul(eb,ua*.6)), uFront=at(sh,el,.55,ua*.8);
  const bagBack=[eBack[0]-6,Math.max(eBack[1],low[1]-bag*.55)];
  const outer=[shTop,uBack,eBack,bagBack,v_lerp(bagBack,low,.55).map((v,i)=>v+(i?14:0)),low,v_lerp(low,cB,.5).map((v,i)=>v+(i?10:6)),cB];
  const top=[cT,at(el,wr,.5,cw*.5),eFront,uFront,v_add(sh,[20,12])];
  const shape=[...outer,...top];
  const f1=[v_lerp(eBack,el,.5),v_lerp(el,low,.5),v_add(low,[-30,-18])], f2=[at(el,wr,.7,-cw*.2),v_lerp(wr,low,.45),v_add(low,[22,-12])], f3=[v_lerp(shTop,uBack,.6),v_lerp(uBack,el,.6),v_add(el,v_mul(eb,-14))];
  return [['o',cr(shape,true),1],['f',cr(shape,true),tone,col],['f',cr([cT,v_add(v_lerp(cT,cB,.5),v_mul(d,10)),cB,v_add(v_lerp(cT,cB,.5),v_mul(d,-14))],true),.32],
    ['s',cr(outer.slice(0,4)),3.8,ink,'n'],['s',cr(outer.slice(3)),3.6,ink,'l'],['s',cr(top),3.2,ink,'l'],
    ['s',cr([cT,v_add(v_lerp(cT,cB,.5),v_mul(d,10)),cB]),2.6,ink,'i'],['s',cr([cT,v_add(v_lerp(cT,cB,.5),v_mul(d,-14)),cB]),1.8,ink*.7,'i',1],
    ['s',cr(f1)+' '+cr(f2),2.2,ink*.6,'l',1],['s',cr(f3),2,ink*.5,'l',1]];
}
// the long robe of a scholar: torso, cross collar, sash, skirt shaped by the legs, hem with shoe tips
function robeItems(P,o){ const ink=o.ink??.9, tone=o.tone??.08, col=o.col||K;
  const N=P.N, H=P.H, ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]]; // fw: the front direction, perpendicular to the spine
  const B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u];
  const W=v_lerp(H,N,o.waist??.28), ch=v_lerp(H,N,.72);
  const kF=P.knN[0]>P.knF[0]?P.knN:P.knF, kB=P.knN[0]>P.knF[0]?P.knF:P.knN, aF=P.anN[0]>P.anF[0]?P.anN:P.anF, aB=P.anN[0]>P.anF[0]?P.anF:P.anN;
  const hemY=Math.max(aF[1],aB[1])+8+(o.short?-200:0), sw=o.sway||0;
  const front=[B(N,30,-6),B(ch,60),B(W,52),B(H,58),[kF[0]+36,kF[1]-10],[Math.max(aF[0]+44,kF[0]+34)+sw,hemY-26],[aF[0]+54+sw,hemY]];
  const back=[B(N,-8,-6),v_add(P.shN,[-30,30]),B(W,-46),B(H,-62),[kB[0]-50,kB[1]+10],[Math.min(aB[0]-52,kB[0]-46)+sw*.6,hemY-30],[aB[0]-64+sw*.5,hemY-4]];
  const hem=[back[6],[back[6][0]*.7+front[6][0]*.3,hemY+6],[back[6][0]*.45+front[6][0]*.55,hemY-4],[back[6][0]*.2+front[6][0]*.8,hemY+8],front[6]];
  const shape=[...front,...hem.slice(1,4).reverse(),...back.slice().reverse()];
  const it=[['o',cr(shape,true),1],['f',cr(shape,true),tone,col]];
  // shading in the folds behind the leading knee and along the back
  it.push(['f',cr([[kF[0]-10,kF[1]+30],[aF[0]+10,hemY-20],[aF[0]-20,hemY],[kF[0]-40,kF[1]+60]],true),.071]);
  it.push(['s',cr(front.slice(0,4)),3.8,ink,'l'],['s',cr(front.slice(3)),4.2,ink,'l'],['s',cr(back.slice(0,4)),4.2,ink,'n'],['s',cr(back.slice(3)),4,ink,'l'],['s',cr(hem),3.4,ink,'l']);
  // long folds from the sash to the hem; tension folds off the knee
  const f1=[B(W,24,-10),v_lerp(B(W,24),[kF[0],kF[1]],.5),[kF[0]+4,kF[1]+40],[aF[0]+14,hemY-8]];
  const f2=[B(W,-10,-10),v_lerp(B(W,-10),[kB[0]+10,kB[1]],.6),[kB[0]+6,kB[1]+60],[ (aB[0]+aF[0])/2,hemY-2]];
  const f3=[B(H,-40),[kB[0]-24,kB[1]-20],[kB[0]-34,kB[1]+80],[aB[0]-36,hemY-10]];
  const f4=[[kF[0]+20,kF[1]+4],[kF[0]+30,kF[1]+90],[aF[0]+34,hemY-14]];
  it.push(['s',cr(f1)+' '+cr(f2),2.4,ink*.65,'l',1],['s',cr(f3)+' '+cr(f4),2.2,ink*.55,'l',1]);
  // cross collar: the outer lapel crosses to the far side under the arm; white under-collar shows at the neck
  const c0=B(N,-14,8), c1=B(N,22,-10), c2=B(ch,18), c3=B(W,40,10);
  it.push(['f',cr([c0,c1,c2,c3,B(W,28,10),v_add(c2,[-14,4]),v_add(c1,[-12,8]),v_add(c0,[0,14])],true),.22,col]);
  it.push(['s',cr([c0,c1,c2,c3]),3,ink,'i'],['s',cr([v_add(c0,[0,14]),v_add(c1,[-12,10]),v_add(c2,[-14,6]),B(W,28,10)]),2.4,ink,'i']);
  it.push(['s',cr([B(N,26,-2),B(N,36,-30),B(ch,48,20)]),2,ink*.8,'i',1]);
  // sash: band, knot, long hanging ends
  const s0=B(W,-46,6), s1=B(W,52,4), k=B(W,40,0);
  it.push(['f',cr([B(W,-46,14),B(W,52,12),B(W,52,-8),B(W,-46,-6)],true),.32,o.sash||col],['s',cr([B(W,-46,14),B(W,0,16),B(W,52,12)])+' '+cr([B(W,-46,-6),B(W,0,-8),B(W,52,-8)]),2.4,ink,'i']);
  const e1=[k,[k[0]+6+sw*.3,k[1]+110],[k[0]+2+sw*.8,k[1]+230]], e2=[k,[k[0]-10+sw*.3,k[1]+100],[k[0]-14+sw,k[1]+200]];
  it.push(['f',ribbon(e1,12,16,4),.28,o.sash||col],['f',ribbon(e2,10,14,4),.24,o.sash||col],['s',cr(e1)+' '+cr(e2),2.2,ink*.85,'l'],['d',cr([v_add(k,[-8,-8]),v_add(k,[10,-8]),v_add(k,[10,10]),v_add(k,[-8,10])],true),.7]);
  // shoes: upturned toes peeking from the hem
  for(const [a,t,front_] of [[P.anF,P.toeF,0],[P.anN,P.toeN,1]]){ const dd=v_nrm(v_sub(t,a)), tip=v_add(t,v_mul(dd,10)), hid=Math.max(0,Math.min(1,(hemY-t[1]-8)/30)); // a foot lifted under the hem is hidden
    const S=q=>[v_lerp(q,[t[0],hemY],hid)[0],v_lerp(q,[t[0],hemY],hid)[1],q[2]];
    it.push(['d',cr([S([a[0]+6,Math.max(a[1]+22,hemY-10)]),S([t[0],t[1]-6]),S([tip[0]+4,tip[1]-16,1]),S([t[0]+2,t[1]+4]),S([a[0]+10,Math.max(a[1]+38,hemY)])],true),front_?.8:.55]); }
  return it;
}
// the neck: from under the jaw down into the collar; drawn before the garment so the collar closes over it
function neckItems(P,o,ink){ const hs=o.hs||1, hc=v_add(P.head,[6,-14]), t=P.tilt||0, j=v_add(hc,v_rot([-6*hs,40*hs],t)), f=v_add(hc,v_rot([26*hs,44*hs],t)), w=(o.neckW||1);
  const sh=[v_add(P.N,[-18*w,30]),v_add(j,[-8*w,0]),v_add(f,[4*w,0]),v_add(P.N,[30*w,30])];
  return [['o',cr(sh,true),1],['f',cr(sh,true),.06,OCH,2],['s',cr([v_add(f,[2*w,-4]),v_add(P.N,[28*w,10])])+' '+cr([v_add(j,[-6*w,-4]),v_add(P.N,[-16*w,12])]),2.4,ink*.8,'i',1]]; }
function personItems(P,o){ const ink=o.ink??.9, fi=ink*.62;
  const it=[];
  const dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  // far arm and sleeve first
  it.push(...sleeveItems(P.shF,P.elF,P.wrF,{ink:fi,tone:(o.tone??.08)+.05,col:o.col,bag:o.bag??150,cuff:52}));
  if(P.handF!=='hidden') it.push(...handItems(v_add(P.wrF,v_mul(dF,8)),dF,P.handF||'open',fi));
  if(o.staff){ const [a,b]=o.staff; it.push(['s',cr([a,b]),9,ink,'n'],['s',cr([v_add(a,[0,30]),v_add(a,[6,90])]),2.4,ink*.6,'i',1]); }
  it.push(...neckItems(P,o,ink));
  it.push(...robeItems(P,o));
  if(o.over) it.push(...o.over(P));
  it.push(...headItems(v_add(P.head,[6,-14]),{tilt:P.tilt||0,hat:o.hat,beard:o.beard,bald:o.bald,ink,s:o.hs||1,scarf:o.scarf,cone:o.cone,tufts:o.tufts,young:o.young,woman:o.woman,hair:o.hair,grey:o.grey,kc:o.kc,flower:o.flower}));
  it.push(...sleeveItems(P.shN,P.elN,P.wrN,{ink,tone:o.tone??.08,col:o.col,bag:o.bag??170,cuff:62}));
  if(P.handN!=='hidden') it.push(...handItems(v_add(P.wrN,v_mul(dN,8)),dN,P.handN||'open',ink));
  return it;
}
// poses ----------------------------------------------------------------
RIG.stand={head:[30,-866],tilt:.05,N:[14,-796],shN:[-38,-762],shF:[56,-768],elN:[-46,-610],wrN:[56,-570],elF:[78,-636],wrF:[86,-578],H:[0,-494],
  knN:[-8,-268],anN:[-14,-44],toeN:[44,-10],knF:[24,-268],anF:[30,-44],toeF:[88,-10],handN:'hidden',handF:'hidden'};
RIG.staff=Object.assign({},RIG.stand,{elN:[-30,-600],wrN:[110,-600],handN:'fist',elF:[96,-630],wrF:[118,-660],handF:'hidden'});
// walking: A near leg forward, B passing, C far leg forward, D passing
const WALKL={A:{knN:[70,-266],anN:[118,-46],toeN:[176,-14],knF:[-30,-262],anF:[-108,-66],toeF:[-54,-6]},
  B:{knN:[24,-270],anN:[10,-44],toeN:[66,-10],knF:[50,-290],anF:[0,-110],toeF:[50,-78]},
  C:{knN:[-30,-262],anN:[-108,-66],toeN:[-54,-6],knF:[70,-266],anF:[118,-46],toeF:[176,-14]},
  D:{knN:[50,-290],anN:[0,-110],toeN:[50,-78],knF:[24,-270],anF:[10,-44],toeF:[66,-10]}};
for(const k in WALKL){ const sw={A:-14,B:0,C:14,D:0}[k], bob={A:6,B:-6,C:6,D:-6}[k];
  RIG['walk'+k]=Object.assign({},RIG.stand,WALKL[k],{head:[34,-866+bob],N:[18,-796+bob],shN:[-36,-764+bob],shF:[66,-770+bob],H:[4,-494+bob],
    elN:[-40-sw*.6,-606+bob],wrN:[58-sw,-570+bob],elF:[82+sw*.6,-634+bob],wrF:[90+sw,-576+bob],sway:sw}); }
function personFig(name,o,poses){ const keys={}; for(const k of poses) keys[k]=paintFig(personItems(RIG[k],Object.assign({},o,{sway:RIG[k].sway||0})),o.paint); defFig(name,keys); }
RIG.wave=Object.assign({},RIG.stand,{head:[36,-870],tilt:-.12,elN:[30,-720],wrN:[120,-840],handN:'open',elF:[78,-636],wrF:[86,-578],handF:'hidden'});
RIG.point=Object.assign({},RIG.stand,{head:[36,-870],tilt:-.2,elN:[40,-700],wrN:[170,-760],handN:'point',elF:[78,-636],wrF:[86,-578],handF:'hidden'});
personFig('sch2',{beard:2,tone:.06,hs:1.1,bag:150,paint:COL.bluegrey},['stand','walkA','walkB','walkC','walkD','wave','point']);

// ---- working figures: bare or trousered legs, narrow sleeves, short jackets
function legH(hip,kn,an,toe0,o){ const ink=o.ink??.9, f=v_nrm(v_sub(toe0,an)), u=[f[1],-f[0]], toe=v_add(an,v_mul(v_sub(toe0,an),.8));
  const heelB=v_add(v_add(an,v_mul(f,-26)),v_mul(u,-40)), heelT=v_add(v_add(an,v_mul(f,-24)),v_mul(u,-8)), anF=at(kn,an,1,15), instep=v_add(v_lerp(anF,toe,.45),v_mul(u,10)), ball=v_add(v_lerp(heelB,toe,.72),v_mul(u,-2));
  const front=[at(hip,kn,.12,44),at(hip,kn,.5,44),at(hip,kn,.86,34),at(hip,kn,1.02,30),at(kn,an,.16,27),at(kn,an,.55,21),anF,instep,toe];
  const back=[at(hip,kn,.1,-50),at(hip,kn,.55,-42),at(hip,kn,.95,-30),at(kn,an,.14,-34),at(kn,an,.36,-38),at(kn,an,.7,-22),at(kn,an,.94,-15),heelT,heelB,ball,toe];
  return {front,back,shape:[...front,...back.slice(0,-1).reverse()],sole:[heelB,ball,toe],toe}; }
function legHItems(hip,kn,an,toe,o){ const L=legH(hip,kn,an,toe,o), ink=o.ink??.9, cuffU=o.cuff??.3, skin=o.skin??.05;
  const it=[['o',cr(L.shape,true),1],['f',cr(L.shape,true),skin,OCH],
    ['s',cr(L.front.slice(3)),3,ink,'i'],['s',cr(L.back.slice(2,9)),3.2,ink,'i'],['s',cr(L.sole),2.6,ink,'i'],
    ['s',cr([at(kn,an,.2,10),at(kn,an,.5,6),at(kn,an,.8,4)]),1.6,ink*.4,'l',1],['s',cr([at(kn,an,.9,8),at(kn,an,.98,2)]),1.6,ink*.6,'i',1]];
  // straw sandal: sole and crossing cords
  const f=v_nrm(v_sub(toe,an)), u=[f[1],-f[0]], sb=[v_add(L.sole[0],v_mul(u,-6)),v_add(L.sole[1],v_mul(u,-6)),v_add(L.toe,v_mul(u,-4))];
  it.push(['s',cr(sb),4.4,ink*.8,'n'],['s',cr([v_lerp(L.sole[1],L.toe,.3),v_add(an,v_mul(u,8)),L.back[7]])+' '+cr([v_lerp(L.sole[0],L.sole[1],.5),v_add(an,v_mul(f,30))]),1.8,ink*.75,'i',1]);
  // trousers rolled below the knee
  const cu=cuffU, tF=[at(hip,kn,.0,54),at(hip,kn,.5,56),at(hip,kn,1,42),at(kn,an,cu,36)], tB=[at(hip,kn,0,-60),at(hip,kn,.55,-54),at(hip,kn,1,-42),at(kn,an,cu,-48)];
  it.push(['o',crShape(tF,tB),1],['f',crShape(tF,tB),o.tone??.12,o.col||K],['s',cr(tF),3.2,ink,'l'],['s',cr(tB),3.4,ink,'l'],
    ['s',cr([at(kn,an,cu,38),at(kn,an,cu+.02,-6),at(kn,an,cu,-50)])+' '+cr([at(kn,an,cu-.1,40),at(kn,an,cu-.08,-6),at(kn,an,cu-.1,-48)]),2.6,ink*.85,'i'],
    ['s',cr([at(hip,kn,.3,30),at(hip,kn,.7,10),at(hip,kn,.95,-20)])+' '+cr([at(kn,an,cu-.2,-30),at(hip,kn,1,-20)]),2,ink*.5,'l',1]);
  return it; }
// a narrow sleeve rolled to the forearm, bare forearm, hand
function armHItems(sh,el,wr,o){ const ink=o.ink??.9, roll=o.roll??.35, a=o.armW??1;
  // the sleeve grows out of the shoulder: its outer line starts on the slope from the neck and rounds over the shoulder cap
  const nk=o.neck, cap=v_add(sh,v_mul(v_nrm(v_sub(sh,el)),26*a));
  const uF=[at(sh,el,0,28*a),at(sh,el,.5,30*a),at(sh,el,1,30*a),at(el,wr,roll,28*a)], uB=[...(nk?[[nk[0]-6,nk[1]+4],v_lerp([nk[0]-6,nk[1]+4],cap,.6).map((v,i)=>v+(i?-4:-6))]:[]),v_add(cap,v_mul(v_side(sh,el),-22*a)),at(sh,el,.2,-36*a),at(sh,el,.55,-36*a),at(sh,el,1,-34*a),at(el,wr,roll,-30*a)];
  const aF=[at(el,wr,roll-.05,22*a),at(el,wr,.5,22*a),at(el,wr,1,15*a)], aB=[at(el,wr,roll-.05,-24*a),at(el,wr,.35,-28*a),at(el,wr,1,-15*a)];
  return [['o',crShape(aF,aB),1],['f',crShape(aF,aB),.05,OCH],['s',cr(aF),2.6,ink,'i'],['s',cr(aB),2.8,ink,'i'],
    ['o',crShape(uF,uB),1],['f',crShape(uF,uB),o.tone??.12,o.col||K],['s',cr(uF),3,ink,'l'],['s',cr(uB),3.4,ink,'n'],
    ['s',cr([at(el,wr,roll,30),at(el,wr,roll+.03,0),at(el,wr,roll,-32)]),2.6,ink,'i'],['s',cr([at(sh,el,.6,-10),at(sh,el,.95,-6),at(el,wr,.1,-18)]),2,ink*.5,'l',1]]; }
// short jacket to mid-thigh, belted with a cord
function jacketItems(P,o){ const ink=o.ink??.9, tone=o.tone??.12, col=o.col||K, N=P.N, H=P.H, ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]];
  const B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u]; const W=v_lerp(H,N,.26), ch=v_lerp(H,N,.7), hem=v_lerp(H,N,-.36);
  const front=[B(N,30,-4),B(ch,56),B(W,46),B(H,54),B(hem,58)], back=[B(N,-8,-6),v_add(P.shN,[-14,4]),v_add(P.shN,[-34,44]),B(W,-44),B(H,-58),B(hem,-62)];
  const shape=[...front,B(hem,0,-6),...back.slice().reverse()];
  const c0=B(N,-12,8), c1=B(N,22,-10), c2=B(ch,20), c3=B(W,44,6);
  return [['o',cr(shape,true),1],['f',cr(shape,true),tone,col],['s',cr(front),3.6,ink,'l'],['s',cr(back),3.8,ink,'n'],['s',cr([front[4],B(hem,0,-6),back[back.length-1]]),3.2,ink,'l'],
    ['s',cr([c0,c1,c2,c3,B(hem,40)]),2.8,ink,'i'],['s',cr([v_add(c0,[0,14]),v_add(c1,[-12,10]),v_add(c2,[-12,6])]),2.2,ink*.8,'i',1],
    ['s',cr([B(W,-44,10),B(W,0,14),B(W,46,10)])+' '+cr([B(W,-44,-4),B(W,0,-2),B(W,46,-4)]),2.6,ink,'i'],
    ['s',cr([B(W,40,4),B(W,46,-40),B(W,38,-80)])+' '+cr([B(W,40,4),B(W,30,-60),B(W,22,-100)]),2,ink*.8,'l'],
    ['s',cr([B(ch,-30),B(W,-24,20),B(H,-34),B(hem,-40)])+' '+cr([B(W,10,-10),B(H,16),B(hem,20)]),2,ink*.5,'l',1]]; }
function workerItems(P,o){ const ink=o.ink??.9, fi=ink*.62, it=[];
  const dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  if(o.loadBehind) it.push(...o.loadBehind);
  it.push(...armHItems(P.shF,P.elF,P.wrF,{ink:fi,tone:(o.tone??.12)+.05,col:o.col,armW:o.armW,roll:o.roll}),...handItems(v_add(P.wrF,v_mul(dF,6)),dF,P.handF||'fist',fi,.9*(o.armW??1)));
  it.push(...legHItems(P.H,P.knF,P.anF,P.toeF,{ink:fi,tone:(o.tone??.12)+.06,col:o.col}));
  it.push(...legHItems(P.H,P.knN,P.anN,P.toeN,{ink,tone:o.tone??.12,col:o.col}));
  it.push(...neckItems(P,o,ink));
  it.push(...jacketItems(P,o));
  if(o.over) it.push(...o.over(P));
  it.push(...headItems(v_add(P.head,[6,-14]),{tilt:P.tilt||0,ink,s:o.hs||1,scarf:o.scarf,cone:o.cone,tufts:o.tufts,young:o.young,beard:o.beard,hat:o.hat,bald:o.bald,grey:o.grey}));
  if(o.pole) it.push(...o.pole(P));
  it.push(...armHItems(P.shN,P.elN,P.wrN,{ink,tone:o.tone??.12,col:o.col,armW:o.armW,roll:o.roll,neck:P.N}),...handItems(v_add(P.wrN,v_mul(dN,6)),dN,P.handN||'fist',ink,.9*(o.armW??1)));
  return it; }
// porter: a shoulder pole on the near shoulder, firewood bundles hung from both ends
function woodBundle(c,sw,seed){ const r=mulberry(seed); let d=''; for(let k=0;k<15;k++){ const x=c[0]-80+k*11+(r()-.5)*6, t=c[1]-130-r()*30, b=c[1]+120+r()*30, l=(r()-.5)*22; d+=cr([[x,t],[x+l*.4+sw*.3,c[1]],[x+l+sw,b]])+' '; }
  return [['o',cr([[c[0]-86,c[1]-140],[c[0]+86,c[1]-140],[c[0]+90+sw,c[1]+140],[c[0]-82+sw,c[1]+140]],true),1],['f',cr([[c[0]-86,c[1]-140],[c[0]+86,c[1]-140],[c[0]+90+sw,c[1]+140],[c[0]-82+sw,c[1]+140]],true),.14,SIEN],
    ['s',d,2.2,.8,'l'],['s',cr([[c[0]-88,c[1]-60],[c[0],c[1]-50],[c[0]+88,c[1]-60]])+' '+cr([[c[0]-86+sw*.6,c[1]+60],[c[0]+sw*.6,c[1]+70],[c[0]+88+sw*.6,c[1]+60]]),3.4,.9,'i']]; }
function porterPole(P,sw){ const s=v_add(P.shN,[14,-34]), L=[s[0]-330,s[1]+8+sw*.2], R=[s[0]+330,s[1]-8-sw*.2];
  const a=v_add(L,[-sw*.5,300]), b=v_add(R,[-sw*.5,300]);
  return [...woodBundle(a,sw*.3,3),...woodBundle(b,sw*.3,9),['s',cr([L,a.map((v,i)=>v+(i?-140:0))])+' '+cr([R,b.map((v,i)=>v+(i?-140:0))]),1.8,.7,'i'],
    ['s',cr([L,v_lerp(L,R,.5).map((v,i)=>v+(i?10:0)),R]),8,.9,'n']]; }
const PWALK={A:{knN:[78,-262],anN:[126,-50],toeN:[244,-12],knF:[-30,-256],anF:[-120,-76],toeF:[-14,-6]},
  B:{knN:[22,-266],anN:[4,-46],toeN:[124,-10],knF:[66,-282],anF:[-8,-120],toeF:[100,-100]},
  C:{knN:[-30,-256],anN:[-120,-76],toeN:[-14,-6],knF:[78,-262],anF:[126,-50],toeF:[244,-12]},
  D:{knN:[66,-282],anN:[-8,-120],toeN:[100,-100],knF:[22,-266],anF:[4,-46],toeF:[124,-10]}};
for(const k in PWALK){ const bob={A:10,B:-6,C:10,D:-6}[k], lean=16;
  RIG['pw'+k]=Object.assign({head:[44+lean,-862+bob],tilt:.12,N:[24+lean,-792+bob],shN:[-20+lean,-760+bob],shF:[70+lean,-766+bob],H:[0,-494+bob],
    elN:[30+lean,-690+bob],wrN:[96+lean,-746+bob],elF:[120+lean,-650+bob],wrF:[150+lean,-720+bob],handN:'fist',handF:'fist'},PWALK[k]); }
RIG.pstand=Object.assign({},RIG.pwB,{knN:[10,-266],anN:[0,-46],toeN:[120,-10],knF:[36,-266],anF:[40,-46],toeF:[160,-10]});
const porterKeys={}; for(const k of ['pwA','pwB','pwC','pwD','pstand']){ const sw={pwA:14,pwB:0,pwC:-14,pwD:0,pstand:0}[k]; porterKeys[k.replace('pw','').replace('pstand','stand')]=paintFig(workerItems(RIG[k],{scarf:1,tone:.1,pole:P=>porterPole(P,sw)}),COL.sienna); }
defFig('porter2',porterKeys);

// ---- monk: robe with a patchwork kasaya over the left shoulder, fastened with a ring
function kasayaItems(P,o){ const ink=o.ink??.9, N=P.N, H=P.H, ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]], B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u];
  const W=v_lerp(H,N,.28), ch=v_lerp(H,N,.72), kn=v_lerp(P.knN,P.knF,.5), hy=kn[1]+90;
  // over the far (left) shoulder, diagonally down across the chest to under the near arm, wrapped round and hanging to mid-shin
  const top=[v_add(P.shF,[-10,-12]),B(ch,40,30),B(ch,0,-30),B(W,-40,10),B(W,-52)];
  const right=[v_add(P.shF,[-10,-12]),v_add(P.shF,[10,30]),B(ch,62,-20),B(W,56),B(H,60),[kn[0]+50,hy-10]];
  const left=[B(W,-52),B(H,-66),[kn[0]-58,hy-4]];
  const hem=[[kn[0]-58,hy-4],[kn[0]-10,hy+10],[kn[0]+50,hy-10]];
  const shape=[...top,...left.slice(1),...hem.slice(1),...right.slice().reverse().slice(1)];
  let rows=''; for(let k=1;k<5;k++){ const u=k/5, a=v_lerp(B(W,-50),[kn[0]-58,hy-4],u), b=v_lerp(B(W,56),[kn[0]+50,hy-10],u); rows+=cr([a,v_lerp(a,b,.5).map((v,i)=>v+(i?8:0)),b])+' '; }
  let cols=''; for(const f of [-.5,0,.5]){ const a=v_lerp(B(W,-46),B(W,52),.5+f*.8), b=[kn[0]-4+f*90,hy+4]; cols+=cr([a,v_lerp(a,b,.5),b])+' '; }
  const ring=B(ch,34,6);
  return [['o',cr(shape,true),1],['f',cr(shape,true),.2,SIEN],['f',cr(shape,true),.05],
    ['s',cr(top),3.4,ink,'l'],['s',cr(right),3.2,ink,'l'],['s',cr(left),3.4,ink,'n'],['s',cr(hem),3,ink,'l'],['s',rows,1.8,ink*.5,'i',1],['s',cols,1.8,ink*.42,'i',1],
    ['s',cr([B(ch,30,-10),B(ch,6,-40),B(W,-30,-20)])+' '+cr([B(W,20,0),B(H,30),[kn[0]+20,hy-30]]),2,ink*.5,'l',1],
    ['s',cr([v_add(ring,[-10,0]),v_add(ring,[0,-10]),v_add(ring,[10,0]),v_add(ring,[0,10]),v_add(ring,[-10,0])]),2.6,ink,'i']]; }
function monkItems(P,o){ return personItems(P,Object.assign({bald:1,tone:.07,over:Q=>kasayaItems(Q,o)},o)); }
RIG.monk=Object.assign({},RIG.stand,{elN:[-30,-604],wrN:[90,-640],handN:'fist',elF:[96,-636],wrF:[112,-700],handF:'hidden'});
defFig('monk2',{stand:paintFig(monkItems(RIG.monk,{hs:1.08,staff:[[136,0],[114,-1080]]}),COL.grey)});
// monk's ringed staff head
FIG.monk2.stand.push(...figCompile([['s',cr([[114,-1080],[96,-1110],[102,-1150],[114,-1164],[126,-1150],[132,-1110],[114,-1080]]),3.2,.85,'i'],['s',cr([[94,-1110],[84,-1092]])+' '+cr([[134,-1110],[144,-1092]]),2.6,.8,'i'],['d',cr([[78,-1094],[90,-1094],[90,-1076],[78,-1076]],true),.7],['d',cr([[138,-1094],[150,-1094],[150,-1076],[138,-1076]],true),.7]]));

// ---- child: five heads tall, short jacket and trousers, two tufts of hair
const CH=(o)=>Object.assign({head:[30,-786],tilt:-.04,N:[20,-708],shN:[-2,-684],shF:[52,-688],H:[0,-470],elN:[-6,-566],wrN:[34,-480],elF:[90,-600],wrF:[150,-700],handN:'open',handF:'open',
  knN:[0,-250],anN:[-6,-44],toeN:[96,-10],knF:[30,-250],anF:[36,-44],toeF:[130,-10]},o);
RIG.childStand=CH({elN:[0,-580],wrN:[66,-548],elF:[74,-596],wrF:[90,-556],handN:'fist',handF:'fist'});
RIG.childWave=CH({});
RIG.childRunA=CH({head:[80,-806],tilt:.1,N:[60,-730],shN:[30,-704],shF:[96,-708],H:[10,-500],knN:[130,-360],anN:[150,-170],toeN:[240,-150],knF:[-40,-270],anF:[-160,-170],toeF:[-110,-110],elN:[-6,-600],wrN:[-20,-500],elF:[150,-610],wrF:[200,-700]});
RIG.childRunB=CH({head:[80,-790],tilt:.1,N:[60,-714],shN:[30,-688],shF:[96,-692],H:[10,-484],knF:[130,-344],anF:[150,-154],toeF:[240,-134],knN:[-40,-254],anN:[-160,-154],toeN:[-110,-94],elN:[70,-600],wrN:[140,-660],elF:[30,-580],wrF:[-10,-500]});
function childItems(P){ const o={tufts:1,young:1,hs:1.5,tone:.1,col:ZHU,armW:.74,roll:.92}; return workerItems(P,Object.assign({},o,{tone:.12,col:K})).map(x=>x); }
defFig('child_old',{stand:paintFig(childItems(RIG.childStand),COL.verm),wave:paintFig(childItems(RIG.childWave),COL.verm),runA:paintFig(childItems(RIG.childRunA),COL.verm),runB:paintFig(childItems(RIG.childRunB),COL.verm)});

// ---- seated cross-legged in a robe: the skirt spreads into a low mound; the near knee rides over it
function robeSitItems(P,o){ const ink=o.ink??.9, tone=o.tone??.08, col=o.col||K, N=P.N, H=P.H, ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]];
  const B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u], W=v_lerp(H,N,.3), ch=v_lerp(H,N,.72);
  const front=[B(N,30,-6),B(ch,60),B(W,56),[H[0]+130,H[1]-50],[H[0]+200,H[1]+6],[H[0]+222,H[1]+70],[H[0]+212,H[1]+108]];
  const back=[B(N,-8,-6),v_add(P.shN,[-22,10]),B(W,-50),[H[0]-96,H[1]+20],[H[0]-118,H[1]+80],[H[0]-126,H[1]+108]];
  const base=[back[5],[H[0]-40,H[1]+114],[H[0]+40,H[1]+104],[H[0]+120,H[1]+116],front[6]];
  const shape=[...front,...base.slice(1,4).reverse(),...back.slice().reverse()];
  const knee=[[H[0]+10,H[1]-40],[H[0]+80,H[1]-6],[H[0]+124,H[1]+46],[H[0]+120,H[1]+92],[H[0]+96,H[1]+110]];
  const it=[['o',cr(shape,true),1],['f',cr(shape,true),tone,col],['f',cr([[H[0]+60,H[1]+20],[H[0]+124,H[1]+50],[H[0]+120,H[1]+100],[H[0]+60,H[1]+100]],true),.06],
    ['s',cr(front.slice(0,3)),3.8,ink,'l'],['s',cr(front.slice(2)),4,ink,'l'],['s',cr(back),4.2,ink,'n'],['s',cr(base),3.2,ink,'l'],['s',cr(knee),3.6,ink,'l'],
    ['s',cr([[H[0]+130,H[1]+10],[H[0]+170,H[1]+50],[H[0]+176,H[1]+100]])+' '+cr([[H[0]+40,H[1]+40],[H[0]+30,H[1]+80],[H[0]+40,H[1]+108]])+' '+cr([[H[0]-60,H[1]+10],[H[0]-80,H[1]+60],[H[0]-76,H[1]+106]]),2.2,ink*.55,'l',1],
    ['d',cr([[H[0]+150,H[1]+92],[H[0]+184,H[1]+88],[H[0]+190,H[1]+98],[H[0]+156,H[1]+102]],true),.5]];
  const c0=B(N,-14,8), c1=B(N,22,-10), c2=B(ch,18), c3=B(W,40,10);
  it.push(['f',cr([c0,c1,c2,c3,B(W,28,10),v_add(c2,[-14,4]),v_add(c1,[-12,8]),v_add(c0,[0,14])],true),.22,col],['s',cr([c0,c1,c2,c3]),3,ink,'i'],['s',cr([v_add(c0,[0,14]),v_add(c1,[-12,10]),v_add(c2,[-14,6]),B(W,28,10)]),2.4,ink,'i']);
  it.push(['f',cr([B(W,-50,14),B(W,56,12),B(W,56,-8),B(W,-50,-6)],true),.32,o.sash||col],['s',cr([B(W,-50,14),B(W,0,16),B(W,56,12)])+' '+cr([B(W,-50,-6),B(W,0,-8),B(W,56,-8)]),2.4,ink,'i']);
  return it; }
function sitterItems(P,o){ const ink=o.ink??.9, fi=ink*.62, it=[], dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  if(o.behind) it.push(...o.behind);
  it.push(...sleeveItems(P.shF,P.elF,P.wrF,{ink:fi,tone:(o.tone??.08)+.05,col:o.col,bag:o.bagF??90,cuff:50}));
  if(P.handF!=='hidden') it.push(...handItems(v_add(P.wrF,v_mul(dF,8)),dF,P.handF||'open',fi));
  it.push(...neckItems(P,o,ink));
  it.push(...robeSitItems(P,o)); if(o.over) it.push(...o.over(P));
  it.push(...headItems(v_add(P.head,[6,-14]),{tilt:P.tilt||0,hat:o.hat,beard:o.beard,bald:o.bald,ink,s:o.hs||1,woman:o.woman,young:o.young,grey:o.grey,hair:o.hair}));
  if(o.front) it.push(...o.front);
  it.push(...sleeveItems(P.shN,P.elN,P.wrN,{ink,tone:o.tone??.08,col:o.col,bag:o.bagN??100,cuff:60}));
  if(P.handN!=='hidden') it.push(...handItems(v_add(P.wrN,v_mul(dN,8)),dN,P.handN||'open',ink));
  if(o.top) it.push(...o.top);
  return it; }
const SITB={head:[36,-482],tilt:.06,N:[20,-412],shN:[-34,-380],shF:[66,-384],H:[0,-108]};
RIG.sitLap=Object.assign({},SITB,{elN:[-36,-236],wrN:[80,-176],elF:[100,-244],wrF:[120,-180],handN:'hidden',handF:'hidden'});
RIG.sitQin=Object.assign({},SITB,{head:[44,-476],tilt:.22,elN:[-6,-244],wrN:[150,-206],elF:[110,-256],wrF:[250,-214],handN:'open',handF:'open'});
RIG.sitCup=Object.assign({},SITB,{elN:[-20,-250],wrN:[96,-330],elF:[100,-244],wrF:[124,-180],handN:'cup',handF:'hidden'});
RIG.sitRead=Object.assign({},SITB,{head:[44,-474],tilt:.3,elN:[-14,-250],wrN:[110,-250],elF:[106,-250],wrF:[176,-260],handN:'open',handF:'open'});
const QIN=(()=>{ const T=[[70,-176],[560,-206],[564,-182],[72,-152]], top=[[70,-176],[560,-206]], bot=[[72,-152],[564,-182]];
  let str=''; for(let k=0;k<7;k++){ const u=k/6*14; str+=cr([[96,-174+u*.8],[540,-202+u*.8]])+' '; }
  return [['o',cr(T,true),1],['f',cr(T,true),.62,SIEN],['s',cr(top)+' '+cr(bot),3.2,.9,'i'],['s',str,.9,.45,'i',1],['s',cr([[96,-174],[94,-150]])+' '+cr([[520,-200],[522,-176]]),3,.8,'i',1],
    ['o',cr([[60,-150],[580,-182],[582,-168],[62,-136]],true),1],['f',cr([[60,-150],[580,-182],[582,-168],[62,-136]],true),.5],['s',cr([[60,-150],[580,-182]]),3,.9,'i'],
    ['s',cr([[86,-140],[84,-4]])+' '+cr([[552,-170],[556,-4]]),6,.85,'n'],['s',cr([[110,-140],[110,-50]])+' '+cr([[530,-168],[532,-60]]),3,.55,'i',1]]; })();
const SCROLL=[['o',cr([[100,-276],[200,-284],[204,-240],[104,-232]],true),1],['f',cr([[100,-276],[200,-284],[204,-240],[104,-232]],true),.1,OCH],['s',cr([[100,-276],[200,-284],[204,-240],[104,-232],[100,-276]]),2.4,.85,'i'],
  ['s',cr([[120,-268],[122,-246]])+' '+cr([[140,-270],[142,-246]])+' '+cr([[160,-272],[162,-248]])+' '+cr([[180,-274],[182,-250]]),1.4,.5,'i',1],['d',cr([[96,-282],[106,-282],[110,-226],[100,-226]],true),.7]];
const JAR=xf([['o',cr([[150,-2],[140,-60],[150,-96],[146,-112],[178,-112],[174,-96],[186,-60],[178,-2]],true),1],['f',cr([[150,-2],[140,-60],[150,-96],[146,-112],[178,-112],[174,-96],[186,-60],[178,-2]],true),.42],['s',cr([[150,-2],[140,-60],[150,-96],[146,-112],[178,-112],[174,-96],[186,-60],[178,-2],[150,-2]]),2.6,.9,'i'],['f',cr([[148,-112],[176,-112],[170,-130],[154,-130]],true),.6,ZHU]],1.3,80,0);
const SITP=i=>paintFig(i,COL.bluegrey);
defFig('sit2',{lap:SITP(sitterItems(RIG.sitLap,{beard:2,hs:1.1})),qin:SITP(sitterItems(RIG.sitQin,{beard:2,hs:1.1,front:QIN,qinHands:1})),cup:SITP(sitterItems(RIG.sitCup,{beard:2,hs:1.1,top:JAR})),read:SITP(sitterItems(RIG.sitRead,{beard:2,hs:1.1,top:SCROLL}))});
defFig('msit2',{lap:(x=>paintFig(x,COL.grey))(sitterItems(RIG.sitLap,{bald:1,hs:1.08,over:Q=>{ const k=kasayaItems(Object.assign({},Q,{knN:[60,-40],knF:[120,-40]}),{}); return k; }}))});

// ---- the rider: a robe that drapes from the saddle over the near leg; boot in the stirrup
function robeRideItems(P,o){ const ink=o.ink??.9, tone=o.tone??.08, col=o.col||K, N=P.N, H=P.H, ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]];
  const B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u], W=v_lerp(H,N,.3), ch=v_lerp(H,N,.72), K_=P.knN, A=P.anN, hem=A[1]-40;
  const front=[B(N,30,-6),B(ch,60),B(W,54),[H[0]+70,H[1]+4],[K_[0]+40,K_[1]-24],[K_[0]+44,K_[1]+40],[A[0]+50,hem-30],[A[0]+64,hem]];
  const back=[B(N,-8,-6),v_add(P.shN,[-22,10]),B(W,-48),[H[0]-70,H[1]+20],[H[0]-90,H[1]+120],[H[0]-70,hem-60],[H[0]-56,hem+6]];
  const hemL=[back[6],[H[0]-10,hem+14],[A[0]-10,hem-4],[A[0]+30,hem+10],front[7]];
  const shape=[...front,...hemL.slice(1,4).reverse(),...back.slice().reverse()];
  const it=[['o',cr(shape,true),1],['f',cr(shape,true),tone,col],
    ['s',cr(front.slice(0,3)),3.8,ink,'l'],['s',cr(front.slice(2)),4,ink,'l'],['s',cr(back),4.2,ink,'n'],['s',cr(hemL),3.2,ink,'l'],
    ['s',cr([[H[0]+40,H[1]+10],[K_[0]-10,K_[1]+10],[K_[0]-20,K_[1]+120],[A[0]-20,hem-10]])+' '+cr([[H[0]-30,H[1]+30],[H[0]-40,H[1]+140],[H[0]-30,hem]]),2.2,ink*.55,'l',1],
    ['s',cr([[K_[0]+10,K_[1]+20],[K_[0]+30,K_[1]+120],[A[0]+30,hem-6]]),2,ink*.5,'l',1]];
  // boot in the stirrup
  it.push(['d',cr([[A[0]-14,hem-2],[A[0]+30,hem-4],[A[0]+76,A[1]+30],[A[0]+80,A[1]+46],[A[0]-10,A[1]+46]],true),.8]);
  const c0=B(N,-14,8), c1=B(N,22,-10), c2=B(ch,18), c3=B(W,40,10);
  it.push(['f',cr([c0,c1,c2,c3,B(W,28,10),v_add(c2,[-14,4]),v_add(c1,[-12,8]),v_add(c0,[0,14])],true),.22,col],['s',cr([c0,c1,c2,c3]),3,ink,'i'],['s',cr([v_add(c0,[0,14]),v_add(c1,[-12,10]),v_add(c2,[-14,6]),B(W,28,10)]),2.4,ink,'i']);
  it.push(['f',cr([B(W,-48,14),B(W,54,12),B(W,54,-8),B(W,-48,-6)],true),.32,o.sash||col],['s',cr([B(W,-48,14),B(W,0,16),B(W,54,12)])+' '+cr([B(W,-48,-6),B(W,0,-8),B(W,54,-8)]),2.4,ink,'i']);
  const k=B(W,44,0), e1=[k,[k[0]+30,k[1]+60],[k[0]+70,k[1]+120]];
  it.push(['f',ribbon(e1,12,14,4),.28,o.sash||col],['s',cr(e1),2.2,ink*.85,'l']);
  return it; }
function riderItems(P,o){ const ink=o.ink??.9, fi=ink*.62, it=[], dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  it.push(...sleeveItems(P.shF,P.elF,P.wrF,{ink:fi,tone:(o.tone??.08)+.05,col:o.col,bag:110,cuff:50}),...handItems(v_add(P.wrF,v_mul(dF,8)),dF,'fist',fi));
  it.push(...neckItems(P,o,ink));
  it.push(...robeRideItems(P,o));
  it.push(...headItems(v_add(P.head,[6,-14]),{tilt:P.tilt||0,hat:o.hat,beard:o.beard,ink,s:o.hs||1,cone:o.cone,helmet:o.helmet}));
  it.push(...sleeveItems(P.shN,P.elN,P.wrN,{ink,tone:o.tone??.08,col:o.col,bag:120,cuff:58}),...handItems(v_add(P.wrN,v_mul(dN,8)),dN,'fist',ink));
  return it; }
RIG.ride={head:[40,-866],tilt:.04,N:[22,-796],shN:[-32,-764],shF:[70,-770],H:[0,-500],elN:[-10,-620],wrN:[100,-590],elF:[100,-630],wrF:[150,-600],knN:[130,-440],anN:[100,-230]};
RIG.rideDoze=Object.assign({},RIG.ride,{head:[56,-836],tilt:.5,N:[32,-780],shN:[-20,-750],shF:[80,-756]});
function riderFig(name,o,horseO){ const R=paintFig(riderItems(RIG[o.pose||'ride'],o),o.paint||COL.bluegrey), s=.74, dx=-6, dy=-640+500*s, keys={};
  const ph={A:0,B:.25,C:.5,D:.75}; for(const k in ph){ const bob=[0,-8,0,-8][Object.keys(ph).indexOf(k)]; keys[k]=[...horseKey(ph[k],Object.assign({tack:1},horseO)),...xf(R,s,dx,dy+bob)]; }
  keys.stand=[...horseKey(0,Object.assign({tack:1,stand:1},horseO)),...xf(R,s,dx,dy)]; defFig(name,keys); }
riderFig('rider2',{beard:2,hs:1.1},{});
riderFig('rider2doze',{beard:2,hs:1.1,pose:'rideDoze'},{});
riderFig('rider2thin',{beard:2,hs:1.1},{thin:1,cloth:SIEN});

// ===== children, round and soft: a big head with a topknot, sloping shoulders that become plump sleeves, sash, wide trousers
// 1000 units = the child's height (about three heads)
function kidSleeve(sh,el,wr,o){ const ink=o.ink??.9, n1_=v_side(sh,el), n2=v_side(el,wr), d=v_nrm(v_sub(wr,el)), up=v_nrm(v_sub(sh,el));
  const top=[v_add(sh,v_mul(up,18)),at(sh,el,.4,44),v_add(el,v_mul(v_nrm(v_add(n1_,n2)),46)),at(el,wr,.6,46),at(el,wr,1,52)];
  const bot=[v_add(sh,v_add(v_mul(up,10),v_mul(n1_,-46))),at(sh,el,.5,-46),v_add(el,v_mul(v_nrm(v_add(n1_,n2)),-44)),at(el,wr,.55,-48),at(el,wr,1,-56)];
  const cuff=[top[4],v_add(wr,v_mul(d,14)),bot[4]];
  const shape=[...top,cuff[1],...bot.slice().reverse()];
  return [['o',cr(shape,true),1],['f',cr(shape,true),.12,o.col||K],['s',cr(top),3.6,ink,'l'],['s',cr(bot),3.6,ink,'l'],['s',cr(cuff),3,ink,'i'],
    ['s',cr([at(el,wr,.2,30),at(el,wr,.25,-10),at(el,wr,.3,-36)]),2,ink*.5,'l',1]]; }
function kidHand(wr,d,ink){ const n=[d[1],-d[0]], P=(x,y)=>[wr[0]+d[0]*x+n[0]*y,wr[1]+d[1]*x+n[1]*y]; const sh=[P(10,22),P(36,22),P(52,8),P(46,-14),P(24,-22),P(8,-18)];
  return [['o',cr(sh,true),1],['f',cr(sh,true),.06,OCH,2],['s',cr(sh,true),2.6,ink,'i']]; }
function kidLeg(hip,kn,an,toe,o){ const ink=o.ink??.9, f=v_nrm(v_sub(toe,an)), u=[f[1],-f[0]];
  const fr=[at(hip,kn,0,62),at(hip,kn,.6,64),at(kn,an,.1,60),at(kn,an,.8,58)], bk=[at(hip,kn,0,-62),at(hip,kn,.6,-62),at(kn,an,.1,-60),at(kn,an,.8,-58)];
  const t2=v_add(an,v_mul(v_sub(toe,an),.8)), shoe=[at(kn,an,.92,36),v_add(t2,v_mul(u,4)),v_add(t2,v_mul(u,-24)),v_add(v_add(an,v_mul(f,-32)),v_mul(u,-26)),at(kn,an,.92,-36)];
  return [['o',cr(shoe,true),1],['d',cr(shoe,true),.5],['o',crShape(fr,bk),1],['f',crShape(fr,bk),.16,o.col||K],['s',cr(fr),3.4,ink,'l'],['s',cr(bk),3.4,ink,'l'],
    ['s',cr([at(kn,an,.8,58),at(kn,an,.84,0),at(kn,an,.8,-58)])+' '+cr([at(kn,an,.68,56),at(kn,an,.72,0),at(kn,an,.68,-56)]),2.6,ink*.8,'i']]; }
function kidHead(c,o){ const ink=o.ink??.9, tl=o.tilt||0, hs=o.s||1, T=(x,y)=>{ const r=v_rot([x*hs,y*hs],tl); return [c[0]+r[0],c[1]+r[1]]; }, TP=a=>a.map(p=>T(p[0],p[1]));
  const face=[[92,-80],[118,-34],[124,10],[122,52],[104,104],[72,146],[30,160],[-24,150],[-80,110],[-116,40],[-128,-24],[-104,-90]];
  const hair=[[104,-66],[56,-46],[26,-72],[-14,-52],[-60,-22],[-96,16],[-112,80],[-138,36],[-150,-30],[-134,-110],[-80,-160],[0,-176],[72,-150],[112,-104]];
  const bun=[[-40,-168],[-52,-226],[-18,-262],[26,-252],[40,-208],[26,-170]];
  // hair: a wet wash of ink with a few fine strands, not a hard outline
  let str=''; const r=mulberry(19); for(let k=0;k<7;k++){ const a0=-150+k*36; str+=cr(TP([[ -40+k*24,-170+r()*10],[a0*.4,-110],[a0*.7-20,-40+r()*20]]))+' '; }
  return [['o',cr(TP(face),true),1],['f',cr(TP(face),true),.06,OCH,2],['s',cr(TP([[118,-34],[124,10],[122,52],[104,104],[72,146],[30,160],[-24,150],[-70,118]])),2,ink,'i'],
    ['f',cr(TP([[36,60],[72,54],[86,76],[64,94],[36,86]]),true),.3,COL.verm,6],
    ['d',cr(TP([[56,10],[68,10],[68,26],[56,26]]),true),.9],['s',cr(TP([[84,112],[98,112]])),1.6,ink*.7,'i',1],
    ['s',cr(TP([[-56,20],[-72,26],[-76,56],[-64,76],[-50,74]])),1.8,ink*.8,'i'],
    ['o',cr(TP(hair),true),1],['f',cr(TP(hair),true),.78,K,3],['s',str,1.2,ink*.9,'l',1],['s',cr(TP([[100,-80],[40,-132],[-40,-142]]))+' '+cr(TP([[60,-44],[0,-104],[-80,-112]])),1.4,.55,'w',1],
    ['s',cr(TP([[112,-104],[72,-150],[0,-176],[-80,-160],[-134,-110],[-150,-30],[-138,36]])),1.8,ink,'l'],
    ['o',cr(TP(bun),true),1],['f',cr(TP(bun),true),.85,K,3],['s',cr(TP(bun),true),1.6,ink,'l'],['s',cr(TP([[-44,-176],[0,-182],[36,-176]])),1.8,.55,'w',1]]; }
function kidItems(P,o){ const ink=.9, fi=ink*.62, col=K, it=[], H=P.H, N=P.N;
  if(o.back) it.push(...o.back(P));
  const dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  it.push(...kidSleeve(P.shF,P.elF,P.wrF,{ink:fi,col}),...kidHand(v_add(P.wrF,v_mul(dF,10)),dF,fi));
  if(o.girl) it.push(...girlSkirt(P,{ink,col:o.skirt})); else it.push(...kidLeg(H,P.knF,P.anF,P.toeF,{ink:fi,col}),...kidLeg(H,P.knN,P.anN,P.toeN,{ink,col}));
  // body: a soft bell from the neck, round over the shoulder, full at the belly, flaring a little at the hem
  const ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]], B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u], W=v_lerp(H,N,.32), hem=v_lerp(H,N,-.22);
  const back=[B(N,-24,-6),v_add(P.shN,[-26,34]),B(W,-100),B(H,-120),B(hem,-136)], front=[B(N,36,-8),v_add(P.shF,[12,40]),B(W,96),B(H,116),B(hem,132)];
  const body=[...front,B(hem,60,-4),B(hem,0,-16),B(hem,-70,-2),...back.slice().reverse()];
  it.push(['o',cr(body,true),1],['f',cr(body,true),.12,col],['s',cr(back),4.2,ink,'n'],['s',cr(front),4,ink,'l'],['s',cr([front[4],B(hem,60,-4),B(hem,0,-16),B(hem,-70,-2),back[4]]),3.4,ink,'l'],['s',cr([B(W,-60,-30),B(H,-70),B(hem,-80,-6)])+' '+cr([B(W,40,-36),B(H,50),B(hem,70,-6)])+' '+cr([v_add(P.shN,[10,60]),B(W,-40,30)]),2.2,ink*.55,'l',1]);
  // cross collar with the white under-collar, sash with a knot and hanging ends
  const c0=B(N,-24,6), c1=B(N,30,-8), c2=B(W,70,30);
  it.push(['f',cr([c0,c1,c2,B(W,52,30),v_add(c1,[-16,14]),v_add(c0,[0,22])],true),.5,(o.sash||COL.indigo),3],['s',cr([c0,c1,c2]),3.2,ink,'i'],['s',cr([v_add(c0,[0,22]),v_add(c1,[-16,14]),B(W,52,30)]),2.6,ink,'i']);
  const sb=[B(W,-112,18),B(W,106,18),B(W,106,-20),B(W,-112,-20)]; it.push(['o',cr(sb,true),1],['f',cr(sb,true),.55,(o.sash||COL.indigo),3],['s',cr([sb[0],B(W,0,22),sb[1]])+' '+cr([sb[3],B(W,0,-16),sb[2]]),3,ink,'i']);
  const kk=B(W,80,0); it.push(['f',ribbon([kk,[kk[0]+8,kk[1]+90],[kk[0]+2,kk[1]+170]],22,26,4),.5,(o.sash||COL.indigo),3],['s',cr([kk,[kk[0]+8,kk[1]+90],[kk[0]+2,kk[1]+170]]),2.6,ink,'l']);
  if(o.bib&&typeof bibItems==='function') it.push(...bibItems(P,o));
  if(o.carry) it.push(...o.carry(P));
  it.push(...(o.girl?girlHead:(o.hair&&typeof KIDHAIR!=='undefined'&&KIDHAIR[o.hair])?KIDHAIR[o.hair]:kidHead)(v_add(P.head,[-6,58]),{ink,tilt:P.tilt||0,s:.76}));
  it.push(...kidSleeve(P.shN,P.elN,P.wrN,{ink,col}),...kidHand(v_add(P.wrN,v_mul(dN,10)),dN,ink));
  return paintFig(it,o.col||COL.verm); }
const KID=o=>Object.assign({head:[34,-752],tilt:.12,N:[16,-578],shN:[-44,-540],shF:[84,-548],H:[-6,-300],elN:[-58,-430],wrN:[44,-392],elF:[124,-440],wrF:[90,-396],
  knN:[-20,-168],anN:[-40,-40],toeN:[50,-8],knF:[50,-172],anF:[80,-44],toeF:[170,-14]},o);
RIG.kidStand=KID({});
RIG.kidWave=KID({head:[20,-760],tilt:-.22,N:[6,-582],shN:[-54,-544],shF:[74,-552],elF:[170,-590],wrF:[200,-730],elN:[-70,-430],wrN:[-30,-350]});
RIG.kidRunA=KID({head:[96,-736],tilt:.2,N:[60,-570],shN:[0,-534],shF:[126,-540],H:[14,-306],knN:[120,-220],anN:[170,-100],toeN:[260,-96],knF:[-50,-150],anF:[-150,-100],toeF:[-80,-40],elN:[-50,-450],wrN:[-90,-370],elF:[200,-470],wrF:[250,-560]});
RIG.kidRunB=KID({head:[96,-748],tilt:.16,N:[60,-582],shN:[0,-546],shF:[126,-552],H:[14,-318],knF:[120,-232],anF:[170,-112],toeF:[260,-108],knN:[-50,-162],anN:[-150,-112],toeN:[-80,-52],elN:[110,-470],wrN:[190,-540],elF:[70,-450],wrF:[20,-370]});
defFig('child2',{stand:kidItems(RIG.kidStand,{}),wave:kidItems(RIG.kidWave,{}),runA:kidItems(RIG.kidRunA,{}),runB:kidItems(RIG.kidRunB,{})});

// ===== boats, seen a little from above as the painting manuals draw them: both gunwales, the floor, a woven mat awning open at the end
const HULL2={ gn:[[-470,-92],[-400,-62],[-250,-44],[0,-38],[250,-44],[380,-64],[480,-114]], gf:[[-462,-106],[-400,-90],[-250,-86],[0,-84],[250,-88],[380,-98],[472,-124]],
  bn:[[-444,-64],[-384,-16],[-250,2],[0,6],[250,2],[372,-22],[448,-80]] };
function hullParts(o={}){ const H=HULL2, ink=.9, gn=H.gn, gf=H.gf, bn=H.bn, col=o.col||COL.sienna;
  const side=[...gn,...bn.slice().reverse()], inside=[...gn,...gf.slice().reverse()], lerpL=(A,B,u)=>A.map((p,i)=>v_lerp(p,B[i],u));
  const yAt=(L,x)=>{ for(let i=1;i<L.length;i++) if(x<=L[i][0]){ const u=(x-L[i-1][0])/(L[i][0]-L[i-1][0]); return L[i-1][1]+(L[i][1]-L[i-1][1])*u; } return L[L.length-1][1]; };
  let fb=''; for(const x of [-340,-250,-150,170,260,340]) fb+=cr([[x,yAt(gn,x)],[x+6,yAt(gf,x)]])+' ';
  const back=[['o',cr(inside,true),1],['f',cr(inside,true),.22,COL.ochre,3],['s',cr(lerpL(gf,gn,.22)),2.2,ink*.6,'i'],['s',fb,2.6,ink*.75,'i'],['s',cr(lerpL(gn,gf,.5).slice(1,6)),1.6,ink*.4,'i',1],
    ['s',cr(gf),3.4,ink,'i'],['s',cr([gn[0],gf[0]])+' '+cr([gn[6],gf[6]]),3,ink,'i']];
  const front=[['o',cr(side,true),1],['f',cr(side,true),.42,col,3],['f',cr([...lerpL(gn,bn,.55),...bn.slice().reverse()],true),.16,K,4],['s',cr(lerpL(gn,bn,.45).slice(1,6)),2.4,ink*.6,'i',1],
    ['s',cr(gn),6,ink,'n'],['s',cr(bn),4,ink,'l'],['s',cr([gn[0],bn[0]])+' '+cr([gn[6],bn[6]]),4,ink,'i']];
  return {back,front,yAt}; }
const HP=hullParts();
function hullItems(){ return [...HP.back,...HP.front]; }
// half-barrel awning of woven bamboo matting between x0 and x1; the bow end is open and shows its dark inside
function awningItems(x0,x1,ht,o={}){ const ink=.9, y=x=>{ const g=HULL2.gn; for(let i=1;i<g.length;i++) if(x<=g[i][0]){ const u=(x-g[i-1][0])/(g[i][0]-g[i-1][0]); return g[i-1][1]+(g[i][1]-g[i-1][1])*u; } return g[g.length-1][1]; },
  yf=x=>y(x)-46, top=Math.min(y(x0),y(x1))-ht;
  const L=[[x0,y(x0)],[x0-16,top+ht*.5],[x0+2,top+ht*.14],[x0+46,top+4]], R=[[x1-46,top+4],[x1-2,top+ht*.14],[x1+16,top+ht*.5],[x1,y(x1)]];
  const ridge=[L[3],[(x0+x1)/2,top-10],R[0]];
  const shape=[...L,...ridge.slice(1,2),...R,[(x0+x1)/2,y((x0+x1)/2)+2]];
  const openO=[[x1,y(x1)],[x1+16,top+ht*.5],[x1-2,top+ht*.14],[x1-46,top+4]], openI=[[x1-40,yf(x1)+6],[x1-46,top+ht*.5],[x1-56,top+ht*.2],[x1-70,top+12]];
  let weave=''; const n=Math.ceil((x1-x0)/26)+8; for(let k=-4;k<n;k++){ const xa=x0+k*26; weave+=`M ${xa} ${top-10} L ${xa+ht*.8} ${y(x0)+10} `; weave+=`M ${xa+ht*.8} ${top-10} L ${xa} ${y(x0)+10} `; }
  let ribs=''; for(const u of [.22,.44,.66]){ const x=x0+(x1-x0)*u; ribs+=cr([[x,y(x)],[x+10,top+ht*.5],[x-2,top+ht*.14],[x-30,top-4]])+' '; }
  return [['o',cr(shape,true),1],['f',cr(shape,true),.4,o.col||COL.straw,3],
    ['k',cr(shape,true)],['s',weave,1.3,ink*.42,'i',1],['K'],
    ['s',ribs,2.6,ink*.7,'i'],['s',cr(L),4,ink,'n'],['s',cr(ridge),4.4,ink,'n'],
    ['f',cr([...openO,...openI.slice().reverse()],true),.78,K,2],['s',cr(openO),4,ink,'l'],['s',cr(openI),2.4,ink*.7,'i'],
    ['f',cr([[x0+30,y(x0+30)-4],[x1-40,y(x1-40)-4],[x1-40,y(x1-40)-40],[x0+30,y(x0+30)-30]],true),.12,K,6]]; }
// --- the people aboard, in their own units (1000 = a standing man), placed by s (≈ .28 boat units per man unit)
const MANS=.3;
// sculler at the stern, facing the stern and his oar; keys A (reach) and B (pull)
const SCULL={A:{head:[70,-850],tilt:.18,N:[50,-782],shN:[4,-750],shF:[96,-756],H:[0,-480],elN:[110,-640],wrN:[230,-650],elF:[160,-650],wrF:[250,-670],
    knN:[90,-260],anN:[110,-40],toeN:[220,-10],knF:[-50,-250],anF:[-120,-40],toeF:[-10,-10],handN:'fist',handF:'fist'},
  B:{head:[10,-866],tilt:-.05,N:[-4,-796],shN:[-50,-764],shF:[44,-770],H:[-20,-488],elN:[40,-620],wrN:[150,-640],elF:[100,-640],wrF:[170,-662],
    knN:[80,-262],anN:[110,-40],toeN:[220,-10],knF:[-60,-250],anF:[-120,-40],toeF:[-10,-10],handN:'fist',handF:'fist'}};
function scullerItems(k,o={}){ const P=SCULL[k], c=o.col||COL.indigo; const oar=[v_lerp(P.wrN,P.wrF,.5),[520,-120],[900,320]];
  const items=workerItems(P,{cone:120,tone:.12,col:K,loadBehind:[['s',cr(oar.slice(0,2)),12,.9,'n'],['s',cr(oar.slice(1)),10,.85,'n'],['f',cr([[860,260],[960,300],[980,400],[880,360]],true),.6,K,2]]});
  return paintFig(items,c); }
// fisher on the bow: knees drawn up, a fringed straw cape over the shoulders, a broad hat, the rod out over the water
const FISHP={head:[80,-496],tilt:.2,N:[54,-428],shN:[0,-398],shF:[92,-404],H:[0,-120],elN:[70,-270],wrN:[190,-300],elF:[130,-286],wrF:[214,-316],handN:'fist',handF:'fist',
  knN:[130,-300],anN:[180,-40],toeN:[270,-10],knF:[160,-292],anF:[214,-40],toeF:[300,-10]};
function capeItems(P,ink){ const N=P.N; const out=[[N[0]-10,N[1]-26],[N[0]-60,N[1]+6],[N[0]-104,N[1]+120],[N[0]-150,N[1]+260],[N[0]-172,N[1]+330]], frontE=[[N[0]+30,N[1]-10],[N[0]+64,N[1]+80],[N[0]+40,N[1]+200],[N[0]-20,N[1]+300]];
  const shape=[...out,[N[0]-90,N[1]+340],...frontE.slice().reverse()];
  let fr=''; const r=mulberry(77); for(let row=0;row<4;row++){ const u0=.18+row*.22, a=v_lerp(out[0],out[4],u0), b=v_lerp(frontE[0],frontE[3],u0); for(let k=0;k<=12;k++){ const p=v_lerp(a,b,k/12), L=60+r()*40; fr+=cr([p,[p[0]-4-r()*8,p[1]+L*.5],[p[0]-8-r()*14,p[1]+L]])+' '; } }
  return [['o',cr(shape,true),1],['f',cr(shape,true),.5,COL.straw,3],['k',cr(shape,true)],['s',fr,2.2,ink*.7,'l'],['K'],['s',cr(out),4.6,ink,'n'],['s',cr(frontE),3.6,ink,'l'],
    ['s',cr([[N[0]-110,N[1]+330],[N[0]-60,N[1]+344],[N[0]-20,N[1]+300]]),3.6,ink,'l']]; }
function fisherItems(o={}){ const P=FISHP, ink=.9, fi=ink*.62, it=[]; const dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  it.push(['s',cr([v_add(P.wrF,[20,-6]),[560,-520],[1100,-760]]),5,.9,'n'],['s',cr([[1100,-760],[1104,-400],[1110,40]]),1.4,.55,'i']);
  it.push(...armHItems(P.shF,P.elF,P.wrF,{ink:fi,tone:.17,roll:.5}),...handItems(v_add(P.wrF,v_mul(dF,6)),dF,'fist',fi,.9));
  it.push(...legHItems(P.H,P.knF,P.anF,P.toeF,{ink:fi,tone:.18,cuff:.45}),...legHItems(P.H,P.knN,P.anN,P.toeN,{ink,tone:.12,cuff:.45}));
  it.push(...capeItems(P,ink));
  it.push(...headItems(v_add(P.head,[6,-14]),{tilt:P.tilt,ink,cone:130,beard:1}));
  it.push(...armHItems(P.shN,P.elN,P.wrN,{ink,tone:.12,roll:.5}),...handItems(v_add(P.wrN,v_mul(dN,6)),dN,'fist',ink,.9));
  return paintFig(it,o.col||COL.grey); }
// assemble boats
function boatFig(name,keys){ const out={}; for(const k in keys) out[k]=keys[k]; defFig(name,out); }
const AWN_I=awningItems(-170,150,172);
const placeMan=(items,x,sx)=>xf2(items,MANS*sx,MANS,x,HP.yAt(HULL2.gn,x)+26);
boatFig('sampan',{back:[...HP.back,...AWN_I], backOpen:[...HP.back], front:[...HP.front],
  scullA:[...HP.back,...AWN_I,...placeMan(scullerItems('A'),-340,-1),...HP.front], scullB:[...HP.back,...AWN_I,...placeMan(scullerItems('B'),-340,-1),...HP.front],
  fish:[...HP.back,...AWN_I,...xf2(fisherItems(),.36,.36,250,HP.yAt(HULL2.gn,250)+30),...HP.front],
  bare:[...HP.back,...AWN_I,...HP.front], open:[...HP.back,...HP.front]});
defFig('fisherman',{a:fisherItems()}); defFig('sculler',{A:scullerItems('A'),B:scullerItems('B')});

// ===== the river junk, in the same three-quarter view: deep hull, raised stern deck with the rudder,
// a cabin under an arched mat roof whose bow end stands open, a mast forward with a battened mat sail
const JH={ gn:[[-500,-200],[-430,-150],[-260,-112],[0,-102],[260,-108],[400,-128],[500,-168]], gf:[[-490,-222],[-430,-196],[-260,-166],[0,-158],[260,-164],[400,-178],[490,-190]],
  bn:[[-470,-150],[-410,-40],[-260,0],[0,6],[260,0],[392,-34],[474,-122]] };
const jy=(L,x)=>{ for(let i=1;i<L.length;i++) if(x<=L[i][0]){ const u=(x-L[i-1][0])/(L[i][0]-L[i-1][0]); return L[i-1][1]+(L[i][1]-L[i-1][1])*u; } return L[L.length-1][1]; };
function junkHull(){ const ink=.9, {gn,gf,bn}=JH, lerpL=(A,B,u)=>A.map((p,i)=>v_lerp(p,B[i],u));
  const side=[...gn,...bn.slice().reverse()], inside=[...gn,...gf.slice().reverse()];
  const it=[ // rudder: post down the stern, blade in the water, tiller over the stern deck
    ['s',cr([[-470,-250],[-492,-120],[-500,-30]]),10,ink,'n'],['o',cr([[-490,-40],[-540,-36],[-548,30],[-498,36]],true),1],['f',cr([[-490,-40],[-540,-36],[-548,30],[-498,36]],true),.45,COL.sienna,3],['s',cr([[-490,-40],[-540,-36],[-548,30],[-498,36]]),3,ink,'i'],
    ['o',cr(side,true),1],['o',cr(inside,true),1],['f',cr(inside,true),.26,COL.ochre,3],['f',cr(side,true),.5,COL.sienna,3],['f',cr([...lerpL(gn,bn,.6),...bn.slice().reverse()],true),.2,K,4],
    ['s',cr(lerpL(gn,bn,.3).slice(1,6))+' '+cr(lerpL(gn,bn,.62).slice(1,6)),2.6,ink*.65,'i'],['s',cr(lerpL(gf,gn,.22)),2.2,ink*.55,'i']];
  let fb=''; for(const x of [-380,-330,300,360,420]) fb+=cr([[x,jy(gn,x)],[x+8,jy(gf,x)]])+' ';
  it.push(['s',fb,2.6,ink*.7,'i'],['s',cr(gf),3.4,ink,'i'],['s',cr(gn),7,ink,'n'],['s',cr(bn),4.4,ink,'l'],['s',cr([gn[0],gf[0]])+' '+cr([gn[6],gf[6]]),3.2,ink,'i'],['s',cr([gn[0],bn[0]])+' '+cr([gn[6],bn[6]]),4.4,ink,'i'],
    // stern rail and tiller
    ['s',cr([[-490,-200],[-490,-262]])+' '+cr([[-430,-150],[-430,-214]])+' '+cr([[-496,-262],[-424,-214]]),3,ink*.85,'i'],['s',cr([[-470,-250],[-360,-226]]),6,ink,'n']);
  return it; }
function junkCabin(){ const ink=.9, x0=-300, x1=150, ht=250, gn=JH.gn, gf=JH.gf, y=x=>jy(gn,x), yf=x=>jy(gf,x), top=Math.min(y(x0),y(x1))-ht;
  const it=[];
  // near wall: posts and lattice windows between the gunwale and the eave
  const wallTop=x=>y(x)-ht*.52, wall=[[x0,y(x0)],[x1,y(x1)],[x1,wallTop(x1)],[x0,wallTop(x0)]];
  it.push(['o',cr(wall.map(p=>[...p,1]),true),1],['f',cr(wall.map(p=>[...p,1]),true),.3,COL.sienna,3]);
  let posts='', lat='';
  for(let k=0;k<=3;k++){ const x=x0+(x1-x0)*k/3; posts+=cr([[x,y(x)],[x,wallTop(x)]])+' '; }
  for(let k=0;k<3;k++){ const a=x0+(x1-x0)*k/3+16, b=x0+(x1-x0)*(k+1)/3-16, t1=wallTop(a)+14, b1=y(a)-30; lat+=cr([[a,t1,1],[b,t1,1],[b,b1,1],[a,b1,1],[a,t1,1]])+' ';
    for(let j=1;j<5;j++) lat+=cr([[a+(b-a)*j/5,t1],[a+(b-a)*j/5,b1]])+' '; for(let j=1;j<3;j++) lat+=cr([[a,t1+(b1-t1)*j/3],[b,t1+(b1-t1)*j/3]])+' '; }
  it.push(['f',cr([[x0+16,wallTop(x0)+14],[x1-16,wallTop(x1)+14],[x1-16,y(x1)-30],[x0+16,y(x0)-30]],true),.16,K,4],['s',lat,1.8,ink*.7,'i',1],['s',posts,4,ink,'i'],['s',cr([[x0,y(x0)-8],[x1,y(x1)-8]]),3,ink*.8,'i']);
  // arched mat roof, overhanging; the bow end open, a rolled blind under its arch
  const L=[[x0-40,wallTop(x0)+6],[x0-56,top+ht*.3],[x0-30,top+ht*.08],[x0+40,top]], R=[[x1-40,top],[x1+30,top+ht*.08],[x1+56,top+ht*.3],[x1+40,wallTop(x1)+6]];
  const ridge=[L[3],[(x0+x1)/2,top-12],R[0]], eave=[L[0],[(x0+x1)/2,wallTop((x0+x1)/2)+14],R[3]];
  const roof=[...L,ridge[1],...R,eave[1]];
  let w=''; for(let x=x0-60;x<x1+70;x+=24) w+=cr([[x,wallTop(x0)+20],[x+10,top+ht*.2],[x-10,top-14]])+' ';
  let ribs=''; for(const u of [.25,.5,.75]){ const x=x0+(x1-x0)*u; ribs+=cr([[x+20,wallTop(x)+12],[x+30,top+ht*.3],[x+6,top+ht*.06],[x-24,top-8]])+' '; }
  const openO=[[x1+40,wallTop(x1)+6],[x1+56,top+ht*.3],[x1+30,top+ht*.08],[x1-40,top]], openI=[[x1-4,yf(x1)-2],[x1-14,top+ht*.36],[x1-36,top+ht*.14],[x1-62,top+16]];
  it.push(['o',cr(roof,true),1],['f',cr(roof,true),.46,COL.straw,3],['k',cr(roof,true)],['s',w,1.5,ink*.42,'i',1],['K'],['s',ribs,2.6,ink*.7,'i'],
    ['s',cr(L),4.6,ink,'n'],['s',cr(ridge),5,ink,'n'],['s',cr(eave),4,ink,'l'],
    ['o',cr([...openO,...openI.slice().reverse()],true),1],['f',cr([...openO,...openI.slice().reverse()],true),.8,K,2],['s',cr(openO),4.4,ink,'l'],['s',cr(openI),2.6,ink*.7,'i'],
    ['f',cr([[x1+34,top+ht*.18],[x1-30,top+ht*.06],[x1-34,top+ht*.2],[x1+40,top+ht*.32]],true),.5,COL.straw,2],['s',cr([[x1+40,top+ht*.32],[x1-34,top+ht*.2]]),2.6,ink*.8,'i']);
  // the open front deck before the cabin
  it.push(['s',cr([[x1+40,y(x1+40)],[x1+48,yf(x1+48)]])+' '+cr([[x1+120,y(x1+120)],[x1+128,yf(x1+128)]]),2.2,ink*.6,'i',1]);
  return it; }
function junkMast(){ return [['s',cr([[300,-120],[296,-940]]),9,.9,'n'],['s',cr([[296,-930],[-470,-260]])+' '+cr([[296,-930],[492,-190]]),1.4,.5,'i',1]]; }
function junkSail(){ const ink=.9, top=[[230,-900],[400,-886],[540,-852]], leech=[[540,-852],[566,-700],[574,-520],[560,-360]], foot=[[560,-360],[400,-348],[234,-352]], luff=[[234,-352],[226,-620],[230,-900]];
  const shape=[...top,...leech.slice(1),...foot.slice(1),...luff.slice(1,2)];
  let bat=''; const lp=crPts(leech,6), up=crPts(luff.slice().reverse(),6); for(let k=1;k<7;k++){ const u=k/7, a=up[Math.round(u*(up.length-1))], b=lp[Math.round(u*(lp.length-1))]; bat+=cr([a,[(a[0]+b[0])/2,(a[1]+b[1])/2+6],b])+' '; }
  let wv=''; for(let x=240;x<570;x+=18) wv+=cr([[x,-890],[x+4,-620],[x,-350]])+' ';
  return [['o',cr(shape,true),1],['f',cr(shape,true),.44,COL.straw,3],['k',cr(shape,true)],['s',wv,1.2,ink*.3,'i',1],['K'],['s',bat,3,ink*.85,'i'],['s',cr(top),5.4,ink,'n'],['s',cr(leech),3.6,ink,'l'],['s',cr(foot),4.4,ink,'n'],['s',cr(luff),3,ink,'i'],
    ['s',cr([lp[Math.round(lp.length*.5)],[420,-250],[200,-170]])+' '+cr([lp[lp.length-1],[400,-220],[200,-170]]),1.3,ink*.5,'i',1]]; }
function junkFurled(){ const S=[[226,-196],[420,-210],[424,-172],[230,-160]]; return [['o',cr(S,true),1],['f',cr(S,true),.5,COL.straw,3],
  ['s',cr([S[0],S[1]])+' '+cr([[228,-184],[422,-198]])+' '+cr([[228,-172],[422,-186]])+' '+cr([S[3],S[2]]),2.6,.85,'i']]; }
const JHULL=junkHull(), JSPLIT=JHULL.findIndex(it=>it[0]==='o'&&it[2]===1&&JHULL.indexOf(it)>4); // first 'o' after the rudder = near side
const JFRONT_IDX=new Set(); JHULL.forEach((it,i)=>{ if(i>=4&&(i===4||i===7||i===8||i===9||i===13||i===14||i===15)) JFRONT_IDX.add(i); });
const JBACK=JHULL.filter((it,i)=>!JFRONT_IDX.has(i)), JFRONT=JHULL.filter((it,i)=>JFRONT_IDX.has(i));
defFig('junk2',{sail:[...JBACK,...junkCabin(),...junkMast(),...junkSail(),...JFRONT],mast:[...JBACK,...junkCabin(),...junkMast(),...junkFurled(),...JFRONT],
  backSail:[...JBACK,...junkCabin(),...junkMast(),...junkSail()],backMast:[...JBACK,...junkCabin(),...junkMast(),...junkFurled()],front:JFRONT});
// where people stand or sit on the junk (units): stern deck, open cabin front, bow
const JUNK_AT={stern:[-400,-178],front:[230,-110],bow:[420,-140],gnY:x=>jy(JH.gn,x)};

// ===== more people: walkers without loads, basket porter, poler, armoured general, foot soldier, sleeper
const WWALK={}; for(const k in PWALK){ const bob={A:8,B:-4,C:8,D:-4}[k], sw={A:1,B:0,C:-1,D:0}[k];
  WWALK[k]=Object.assign({head:[40,-866+bob],tilt:.06,N:[22,-796+bob],shN:[-28,-764+bob],shF:[64,-770+bob],H:[0,-494+bob],
    elN:[-28+sw*40,-620+bob],wrN:[-10+sw*90,-500+bob],elF:[70-sw*40,-626+bob],wrF:[90-sw*80,-506+bob],handN:'open',handF:'open'},PWALK[k]); }
const walkerKeys={}; for(const k in WWALK) walkerKeys[k]=paintFig(workerItems(WWALK[k],{scarf:1,tone:.1}),COL.ochre); walkerKeys.stand=paintFig(workerItems(Object.assign({},WWALK.B,{knN:[10,-266],anN:[0,-46],toeN:[120,-10],knF:[36,-266],anF:[40,-46],toeF:[160,-10]}),{scarf:1,tone:.1}),COL.ochre);
defFig('walker2',walkerKeys);
// baskets on the pole instead of firewood
function basketLoad(c,sw){ const b=[[c[0]-74,c[1]-40],[c[0]+74,c[1]-40],[c[0]+64+sw,c[1]+90],[c[0]-60+sw,c[1]+90]]; let wv=''; for(let k=0;k<7;k++){ const y=c[1]-30+k*18; wv+=cr([[c[0]-72+k*2+sw*k/8,y],[c[0]+sw*k/8,y+5],[c[0]+72-k*2+sw*k/8,y]])+' '; }
  return [['o',cr(b,true),1],['f',cr(b,true),.4,COL.straw,3],['s',wv,1.6,.6,'i',1],['s',cr([b[0],b[1]])+' '+cr([b[1],b[2],b[3],b[0]]),3.4,.9,'i'],['s',cr([[c[0]-70,c[1]-40],[c[0],c[1]-170],[c[0]+70,c[1]-40]]),1.8,.7,'i']]; }
function basketPole(P,sw){ const s=v_add(P.shN,[14,-34]), L=[s[0]-300,s[1]+10+sw*.2], R=[s[0]+300,s[1]-10-sw*.2];
  return [...basketLoad(v_add(L,[-sw*.4,230]),sw*.3),...basketLoad(v_add(R,[-sw*.4,230]),sw*.3),['s',cr([L,v_add(L,[-sw*.4,60])])+' '+cr([R,v_add(R,[-sw*.4,60])]),1.8,.7,'i'],['s',cr([L,v_lerp(L,R,.5).map((v,i)=>v+(i?10:0)),R]),8,.9,'n']]; }
const basketKeys={}; for(const k of ['pwA','pwB','pwC','pwD','pstand']){ const sw={pwA:14,pwB:0,pwC:-14,pwD:0,pstand:0}[k]; basketKeys[k.replace('pw','').replace('pstand','stand')]=paintFig(workerItems(RIG[k],{scarf:1,tone:.1,pole:P=>basketPole(P,sw)}),COL.teal); }
defFig('porter2b',basketKeys);
// raftsman leaning on a long pole
const POLE={A:{head:[110,-820],tilt:.3,N:[80,-760],shN:[30,-730],shF:[120,-736],H:[0,-470],elN:[120,-620],wrN:[190,-700],elF:[170,-600],wrF:[230,-560],knN:[100,-250],anN:[150,-40],toeN:[260,-10],knF:[-60,-240],anF:[-150,-40],toeF:[-40,-10],handN:'fist',handF:'fist'},
  B:{head:[60,-850],tilt:.1,N:[40,-786],shN:[-10,-756],shF:[80,-762],H:[0,-486],elN:[80,-660],wrN:[130,-760],elF:[130,-640],wrF:[170,-620],knN:[60,-260],anN:[90,-40],toeN:[200,-10],knF:[-40,-250],anF:[-110,-40],toeF:[0,-10],handN:'fist',handF:'fist'}};
function polerItems(k){ const P=POLE[k], a=v_lerp(P.wrN,P.wrF,.5), d=v_nrm(v_sub(P.wrF,P.wrN)); const top=v_sub(a,v_mul(d,300)), bot=v_add(a,v_mul(d,900));
  return paintFig(workerItems(P,{cone:120,tone:.1,loadBehind:[['s',cr([top,bot]),10,.9,'n']]}),COL.grey); }
defFig('poler',{A:polerItems('A'),B:polerItems('B')});
// the general: lamellar coat over a short robe, shoulder guards, boots, helmet, a long lance with a red tassel
function lamella(poly,dx,dy){ let d=''; const ys=poly.map(p=>p[1]), y0=Math.min(...ys), y1=Math.max(...ys), xs=poly.map(p=>p[0]), x0=Math.min(...xs), x1=Math.max(...xs); let row=0;
  for(let y=y0+dy*.6;y<y1;y+=dy,row++) for(let x=x0+(row%2?dx/2:0);x<x1;x+=dx) d+=`M ${n1(x)} ${n1(y)} Q ${n1(x+dx/2)} ${n1(y+dy*.8)} ${n1(x+dx)} ${n1(y)} `; return d; }
function generalItems(P,o){ const ink=.9, fi=ink*.62, it=[], dN=v_nrm(v_sub(P.wrN,P.elN)), dF=v_nrm(v_sub(P.wrF,P.elF));
  const N=P.N, H=P.H, ax=v_nrm(v_sub(N,H)), fw=[-ax[1],ax[0]], B=(p,f,u=0)=>[p[0]+fw[0]*f+ax[0]*u,p[1]+fw[1]*f+ax[1]*u], W=v_lerp(H,N,.26), ch=v_lerp(H,N,.7), hem=v_lerp(H,N,-.62);
  if(o.lance){ const [a,b]=o.lance, dd=v_nrm(v_sub(b,a)), s=[dd[1],-dd[0]], tip=v_add(b,v_mul(dd,120));
    it.push(['s',cr([a,b]),o.thick||8,ink,'i'],['d',cr([b,v_add(v_add(b,v_mul(dd,40)),v_mul(s,22)),tip,v_add(v_add(b,v_mul(dd,40)),v_mul(s,-22))],true),.85],
      ['d',cr([v_add(b,v_mul(dd,-6)),v_add(v_add(b,v_mul(dd,-40)),v_mul(s,30)),v_add(v_add(b,v_mul(dd,-110)),v_mul(s,46)),v_add(v_add(b,v_mul(dd,-90)),v_mul(s,6)),v_add(b,v_mul(dd,-30))],true),.75,ZHU]); }
  it.push(...armHItems(P.shF,P.elF,P.wrF,{ink:fi,tone:.2,roll:.9}),...handItems(v_add(P.wrF,v_mul(dF,6)),dF,'fist',fi,.9));
  const boot=(kn,an,toe,ink_)=>{ const f=v_nrm(v_sub(toe,an)), u=[f[1],-f[0]], t2=v_add(an,v_mul(v_sub(toe,an),.85)); return ['d',cr([at(kn,an,.3,30),at(kn,an,.3,-34),v_add(an,v_mul(f,-34)),v_add(v_add(an,v_mul(f,-30)),v_mul(u,-44)),v_add(t2,v_mul(u,-40)),v_add(t2,v_mul(u,-6)),at(kn,an,.95,20)],true),ink_]; };
  it.push(...legHItems(H,P.knF,P.anF,P.toeF,{ink:fi,tone:.2,cuff:.5}),boot(P.knF,P.anF,P.toeF,.5),...legHItems(H,P.knN,P.anN,P.toeN,{ink,tone:.14,cuff:.5}),boot(P.knN,P.anN,P.toeN,.66));
  // skirt of plates to the knee, coat of lamellae, belt and buckle
  it.push(...neckItems(P,{},ink));
  const sk=[B(W,52),B(H,60),B(hem,62),B(hem,0,-8),B(hem,-64),B(H,-62),B(W,-48)], co=[B(N,34,-4),B(ch,66),B(W,58),B(W,-54),B(ch,-62),B(N,-30)];
  it.push(['o',cr(sk,true),1],['f',cr(sk,true),.28,COL.sienna,3],['k',cr(sk,true)],['s',lamella(sk,30,26),1.8,ink*.55,'i',1],['K'],['s',cr(sk,true),3.6,ink,'l'],['s',cr([B(W,4),B(hem,4,-4)]),3,ink,'i']);
  it.push(['o',cr(co,true),1],['f',cr(co,true),.42,COL.ink,3],['k',cr(co,true)],['s',lamella(co,26,24),1.8,.5,'w',1],['K'],['s',cr(co,true),4,ink,'n']);
  it.push(['f',cr([B(W,-48,14),B(W,52,12),B(W,52,-10),B(W,-48,-8)],true),.6,COL.verm,3],['s',cr([B(W,-48,14),B(W,52,12)])+' '+cr([B(W,-48,-8),B(W,52,-10)]),2.6,ink,'i'],['d',cr([B(W,20,10),B(W,40,10),B(W,40,-8),B(W,20,-8)],true),.8]);
  it.push(...headItems(v_add(P.head,[6,-14]),{tilt:P.tilt||0,ink,beard:1,helmet:1}));
  // shoulder guard on the near arm
  const sg=[v_add(P.shN,[-30,-26]),v_add(P.shN,[40,-20]),at(P.shN,P.elN,.6,40),at(P.shN,P.elN,.7,-46)];
  it.push(...armHItems(P.shN,P.elN,P.wrN,{ink,tone:.14,roll:.9}),['o',cr(sg,true),1],['f',cr(sg,true),.45,COL.ink,3],['k',cr(sg,true)],['s',lamella(sg,22,20),1.6,.5,'w',1],['K'],['s',cr(sg,true),3.6,ink,'n'],...handItems(v_add(P.wrN,v_mul(dN,6)),dN,'fist',ink,.9));
  return it; }
RIG.general=Object.assign({},RIG.stand,{head:[40,-862],tilt:.14,N:[18,-794],shN:[-34,-762],shF:[64,-768],H:[-6,-492],elN:[60,-650],wrN:[176,-612],elF:[124,-604],wrF:[70,-520],handN:'fist',handF:'fist',
  knN:[-24,-268],anN:[-34,-44],toeN:[76,-10],knF:[64,-262],anF:[104,-40],toeF:[204,-14]});
defFig('general',{stand:paintFig(generalItems(RIG.general,{lance:[[250,20],[150,-1080]]})),big:paintFig(generalItems(RIG.general,{lance:[[250,20],[150,-1080]],thick:13}))});
// foot soldier marching with a spear on the shoulder
const SOLD={}; for(const k in PWALK){ const bob={A:8,B:-4,C:8,D:-4}[k]; SOLD[k]=Object.assign({head:[44,-866+bob],tilt:.04,N:[24,-796+bob],shN:[-26,-764+bob],shF:[66,-770+bob],H:[0,-494+bob],elN:[30,-640+bob],wrN:[60,-760+bob],elF:[80,-626+bob],wrF:[120,-520+bob],handN:'fist',handF:'fist'},PWALK[k]); }
const soldierKeys={}; for(const k in SOLD){ const P=SOLD[k]; soldierKeys[k]=paintFig(workerItems(P,{tone:.12,pole:Q=>[['s',cr([v_add(Q.wrN,[-260,190]),v_add(Q.wrN,[200,-150])]),8,.9,'n'],['d',cr([v_add(Q.wrN,[200,-150]),v_add(Q.wrN,[236,-188]),v_add(Q.wrN,[214,-140])],true),.85]]}).map(it=>it),COL.indigo); }
defFig('soldier',soldierKeys);
// the sleeper: on his side under a quilt, head on a ceramic pillow, on a low couch
function sleeperItems(){ const ink=.9, it=[];
  const bed=[[-470,-120],[470,-120],[470,-80],[-470,-80]]; it.push(['o',cr(bed.map(p=>[...p,1]),true),1],['f',cr(bed.map(p=>[...p,1]),true),.45,COL.sienna,3],['s',cr([...bed,bed[0]].map(p=>[...p,1])),3.4,ink,'i'],
    ['s',cr([[-450,-80],[-450,0]])+' '+cr([[450,-80],[450,0]])+' '+cr([[-300,-80],[-300,-10]])+' '+cr([[300,-80],[300,-10]]),7,ink,'n'],['s',cr([[-460,-40],[460,-40]]),2,ink*.5,'i',1]);
  const pil=[[-440,-120],[-300,-120],[-296,-176],[-444,-176]]; it.push(['o',cr(pil.map(p=>[...p,1]),true),1],['f',cr(pil.map(p=>[...p,1]),true),.45,COL.teal,3],['s',cr([...pil,pil[0]].map(p=>[...p,1])),3,ink,'i']);
  const q=[[-300,-124],[-280,-210],[-160,-250],[0,-236],[160,-268],[320,-230],[420,-160],[440,-124]]; it.push(['o',cr(q,true),1],['f',cr(q,true),.42,COL.indigo,3],['s',cr(q),4.4,ink,'l'],
    ['s',cr([[-150,-246],[-120,-180],[-130,-130]])+' '+cr([[160,-264],[150,-190],[170,-130]])+' '+cr([[300,-236],[320,-170],[300,-128]]),2.4,ink*.55,'l',1]);
  it.push(...headItems([-330,-214],{tilt:-1.45,ink}));
  return paintFig(it); }
defFig('sleep2',{a:sleeperItems()});
// horses without riders (and a lean, drooping one)
defFig('horse2thin',{A:horseKey(0,{thin:1}),B:horseKey(.25,{thin:1}),C:horseKey(.5,{thin:1}),D:horseKey(.75,{thin:1}),stand:horseKey(0,{thin:1,stand:1})});

// ===== the Giant Buddha of Leshan: seated with legs pendant, hands on the knees, snail-shell curls, long ears, carved in the cliff
function bigBuddhaItems(){ const ink=.85, ST=[150,140,120], it=[], M=(a)=>a.concat(a.slice().reverse().map(p=>[-p[0],p[1]]));
  const sil=[[0,-1000],[70,-992],[118,-950],[126,-880],[132,-800],[124,-730],[90,-700],[200,-684],[270,-656],[314,-606],[332,-530],[336,-430],[300,-350],[262,-300],[238,-60],[270,-20],[268,0]];
  const shape=M(sil); it.push(['o',cr(shape,true),1],['f',cr(shape,true),.42,ST,4]);
  // weathering: vertical streaks and moss
  let str=''; const r=mulberry(5); for(let k=0;k<26;k++){ const x=-300+r()*600, y=-700+r()*600; str+=cr([[x,y],[x+(r()-.5)*10,y+60+r()*120]])+' '; }
  it.push(['s',str,2.4,.35,'l',1],['f',cr([[-130,-930],[-60,-1000],[60,-996],[130,-940],[90,-960],[0,-980],[-90,-950]],true),.35,MALA,6],['f',cr([[-310,-650],[-230,-690],[-150,-680],[-250,-640]],true),.4,MALA,6],['f',cr([[310,-650],[230,-690],[160,-684],[260,-636]],true),.35,MALA,6]);
  // head: snail-shell curls in rows
  let curls=''; for(let row=0;row<5;row++){ const y=-990+row*24, hw=72+row*12; for(let x=-hw;x<=hw;x+=24){ curls+=cr([[x-6,y+4],[x-6,y-6],[x+5,y-7],[x+7,y+3],[x,y+6],[x-1,y]])+' '; } }
  it.push(['f',cr([[-110,-880],[-118,-950],[-70,-994],[0,-1004],[70,-994],[118,-950],[110,-880],[0,-890]],true),.5,ST,3],['s',curls,2.4,ink*.8,'i'],['s',cr([[-112,-880],[-50,-890],[0,-892],[50,-890],[112,-880]]),3.4,ink,'i']);
  // face
  it.push(['s',cr([[-112,-880],[-120,-820],[-110,-770],[-80,-738],[-40,-724],[0,-720],[40,-724],[80,-738],[110,-770],[120,-820],[112,-880]]),4,ink,'l']);
  it.push(['s',cr([[-86,-846],[-56,-858],[-18,-850]])+' '+cr([[18,-850],[56,-858],[86,-846]]),3.4,ink,'l'],
    ['s',cr([[-80,-826],[-56,-818],[-26,-824]])+' '+cr([[26,-824],[56,-818],[80,-826]]),3,ink,'i'],['s',cr([[-74,-830],[-52,-834],[-30,-830]])+' '+cr([[30,-830],[52,-834],[74,-830]]),1.8,ink*.6,'i',1],
    ['s',cr([[-12,-846],[-14,-800],[-22,-788],[-10,-782],[0,-786],[10,-782],[22,-788],[14,-800]]),2.8,ink,'i'],
    ['s',cr([[-32,-764],[-14,-758],[0,-762],[14,-758],[32,-764]])+' '+cr([[-22,-752],[0,-748],[22,-752]]),2.6,ink,'i'],['s',cr([[-30,-734],[0,-728],[30,-734]]),2,ink*.6,'i',1],
    ['f',cr([[-6,-920],[6,-920],[6,-906],[-6,-906]],true),.5,ST,2]);
  // long ears to the shoulders
  for(const sg of [-1,1]) it.push(['f',cr([[sg*118,-870],[sg*146,-860],[sg*150,-780],[sg*140,-700],[sg*120,-690],[sg*124,-760]],true),.4,ST,3],['s',cr([[sg*118,-870],[sg*146,-860],[sg*150,-780],[sg*140,-700],[sg*120,-690]]),3,ink,'i'],['s',cr([[sg*130,-840],[sg*138,-790],[sg*132,-730]]),2,ink*.6,'i',1]);
  // neck folds, shoulders, robe over both shoulders falling in U-shaped folds
  it.push(['s',cr([[-60,-706],[0,-698],[60,-706]])+' '+cr([[-70,-690],[0,-680],[70,-690]]),2.6,ink*.8,'l']);
  it.push(['s',cr([[-90,-700],[-200,-684],[-270,-656],[-314,-606],[-332,-530],[-336,-430],[-300,-350]])+' '+cr([[90,-700],[200,-684],[270,-656],[314,-606],[332,-530],[336,-430],[300,-350]]),5,ink,'n']);
  let u=''; for(let k=0;k<6;k++){ const y=-640+k*44, w=110+k*20; u+=cr([[-w-60,y-40],[-w*.6,y+20],[0,y+40],[w*.6,y+20],[w+60,y-40]])+' '; }
  it.push(['s',u,2.6,ink*.7,'l']);
  // arms and the hands resting on the knees
  for(const sg of [-1,1]){ it.push(['s',cr([[sg*214,-640],[sg*206,-540],[sg*204,-440],[sg*214,-380]]),3,ink*.8,'l'],['s',cr([[sg*300,-470],[sg*270,-420],[sg*250,-376]]),2.6,ink*.7,'l'],
    ['f',cr([[sg*190,-370],[sg*270,-376],[sg*290,-330],[sg*260,-300],[sg*196,-306]],true),.45,ST,3],['s',cr([[sg*190,-370],[sg*270,-376],[sg*290,-330],[sg*260,-300],[sg*196,-306]]),3,ink,'i'],
    ['s',cr([[sg*206,-334],[sg*276,-338]])+' '+cr([[sg*210,-318],[sg*270,-320]]),1.8,ink*.6,'i',1]); }
  // pendant legs, robe between the knees, feet on the river bank
  it.push(['s',cr([[-262,-300],[-246,-180],[-238,-60]])+' '+cr([[262,-300],[246,-180],[238,-60]])+' '+cr([[-150,-300],[-160,-180],[-150,-60]])+' '+cr([[150,-300],[160,-180],[150,-60]]),3.6,ink,'l']);
  let v=''; for(let k=0;k<5;k++){ const y=-280+k*44; v+=cr([[-150,y],[0,y+40+k*6],[150,y]])+' '; } it.push(['s',v,2.4,ink*.65,'l']);
  for(const sg of [-1,1]) it.push(['f',cr([[sg*140,-60],[sg*250,-62],[sg*280,-20],[sg*270,0],[sg*130,0]],true),.45,ST,3],['s',cr([[sg*140,-60],[sg*250,-62],[sg*280,-20],[sg*270,0],[sg*130,0],[sg*140,-60]]),3,ink,'i'],['s',cr([[sg*180,-14],[sg*184,0]])+' '+cr([[sg*210,-14],[sg*214,0]])+' '+cr([[sg*240,-16],[sg*244,0]]),1.6,ink*.6,'i',1]);
  return it; }
defFig('bigbuddha',{a:bigBuddhaItems()});
function buddha(g,s){ const p=pillar({x:0,ty:-s*1.08,by:s*.02,w:s*.95,seed:77,dark:.75,tex:.3,top:.95,dome:.05,fade:.05,side:-1}); place(g,p);
  const niche=blobPath(0,-s*.48,s*.34,s*.5,78,.05); g.fillStyle=rgba(K,.34); g.fill(niche);
  figDraw(g,'bigbuddha',0,-s*.01,s*.92,1,{paint:true}); }
