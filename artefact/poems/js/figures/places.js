'use strict';
// Authored brush drawings: architecture, mountain sites, hand-drawn objects.

// ===== architecture: stone platform, columns, lattice, bracket sets, sweeping tiled roof with upturned eaves
// units: 1000 = the building's front width roughly; ground at y=0 (y down). Two views of depth:
// - without a camera (the composed sites, the perches, the hand-painted poems): a fixed oblique view, the side receding up and to
//   the right by the vector DV, wherever the building stands;
// - with a camera (o.cam, made by figCam for a sprite from the scene's perspCam): one-point perspective. pB(cam,p,d) is the point at
//   depth d (0 = the front plane, 1 = the back of the building) behind front-plane point p: it moves toward the vanishing point as far
//   as the lens says. The front stays where it is; each end, top and roof slope is made and drawn only when it is turned to the eye.
const ROOF=[70,80,96], WOOD=[120,64,44];
const poly=P=>cr(P.map(p=>[p[0],p[1],1]),true);
// cam (figure units): vx, vy = the vanishing point (= the eye's x and height), f = the lens, z0 = how far behind the picture's front
// plane this drawing's front stands, D = the building's depth
function pB(cam,p,d){ const m=cam.f/(cam.f+cam.z0+d*cam.D); return [cam.vx+(p[0]-cam.vx)*m,cam.vy+(p[1]-cam.vy)*m]; }
// the camera for a part drawn at scale s and offset (dx, dy) inside its parent (as xf places it), its front z0 behind the parent's
function camSub(cam,s,dx,dy,z0){ return {vx:(cam.vx-dx)/s,vy:(cam.vy-dy)/s,f:cam.f/s,z0:(cam.z0+z0)/s}; }
// the camera of a figure drawn with figDraw at x offset ox and height h, from a sprite's perspCam
function figCam(C,ox,h){ const sc=h/1000; return {vx:(C.vx-ox)/sc,vy:-C.eh/sc,f:C.f/sc,z0:0}; }
function roofItems(xL,xR,eY,rH,ov,up,DV,o={}){ if(o.B) return roofP(xL,xR,eY,rH,ov,up,o); if(o.type==='pyr') return roofPyr(xL,xR,eY,rH,ov,up,DV,o); if(o.type==='gable') return roofGable(xL,xR,eY,rH,ov,up,DV,o);
  const ink=.88, rr=o.ridgeIn??.3*(xR-xL)*.5, col=o.col||ROOF;
  const tL=[xL-ov,eY-up], tR=[xR+ov,eY-up*.9], tRb=[xR+ov+DV[0],eY+DV[1]-up*.8], midF=[(xL+xR)/2,eY+2];
  const rL=[xL+rr,eY-rH], rR=[xR-rr+DV[0]*.5,eY-rH+DV[1]*.5];
  const eave=[tL,[xL+(xR-xL)*.1,eY-up*.08],[xL+(xR-xL)*.3,eY],midF,[xR-(xR-xL)*.3,eY],[xR-(xR-xL)*.1,eY-up*.07],tR];
  const sideE=[tR,[tR[0]+DV[0]*.5,tR[1]+DV[1]*.5+up*.15],tRb];
  const hL=v_lerp(tL,rL,.45).map((v,i)=>v+(i?18:22)), hR=v_lerp(tR,rR,.45).map((v,i)=>v+(i?18:-18));
  const front=[...eave,hR,rR,rL,hL], side=[tR,...sideE.slice(1),rR,hR];
  const it=[['o',cr([...eave,...sideE.slice(1),rR,rL,hL],true),1],['f',cr(side,true),(o.k??.5)*.75,col,3],['f',cr(front,true),o.k??.5,col,3]];
  // tile rows: from the eave up to the ridge (or the hip near the corners)
  let tl=''; const ep=crPts(eave,8), N=Math.round((xR-xL)/(o.tile||26));
  for(let k=1;k<N;k++){ const u=k/N, a=ep[Math.round(u*(ep.length-1))], b=v_lerp(rL,rR,Math.min(1,Math.max(0,(u-.12)/.76))), bb=u<.12?v_lerp(tL,rL,u/.12):u>.88?v_lerp(rR,tR,(u-.88)/.12):b; tl+=cr([a,v_lerp(a,bb,.45).map((v,i)=>v+(i?16:0)),bb])+' '; }
  let ts=''; for(let k=1;k<6;k++){ const u=k/6, a=v_lerp(tR,tRb,u), b=v_lerp(tR,rR,.0).map((v,i)=>v); ts+=cr([a,v_lerp(a,rR,.5),v_lerp(a,rR,.92)])+' '; }
  it.push(['k',cr([...eave,...sideE.slice(1),rR,rL,hL],true)],['s',tl,1.8,ink*.55,'i',1],['s',ts,1.6,ink*.45,'i',1],['K']);
  // eave lines, hips, ridge with its end ornaments
  it.push(['s',cr(eave),5,ink,'n'],['s',cr(sideE),4,ink,'l'],['s',cr(eave.map((p,i)=>v_add(p,[i===0?16:i===eave.length-1?-16:0,14]))),2.4,ink*.7,'i'],
    ['s',cr([tL,v_lerp(tL,rL,.45).map((v,i)=>v+(i?18:22)),rL])+' '+cr([tR,v_lerp(tR,rR,.45).map((v,i)=>v+(i?18:-18)),rR]),4,ink,'l'],['s',cr([rL,rR]),8,ink,'n']);
  if(o.chiwen!==false) it.push(['s',cr([v_add(rL,[10,0]),v_add(rL,[-6,-30]),v_add(rL,[10,-48]),v_add(rL,[26,-36])])+' '+cr([v_add(rR,[-10,0]),v_add(rR,[6,-30]),v_add(rR,[-10,-48]),v_add(rR,[-26,-36])]),6,ink,'n']);
  // rafter ends under the eave
  let rf=''; const ep2=crPts(eave,6); for(let k=2;k<ep2.length-2;k+=2){ const p=ep2[k]; rf+=cr([v_add(p,[0,16]),v_add(p,[0,26])])+' '; } it.push(['s',rf,2.4,ink*.7,'i',1]);
  return it; }
// pyramidal roof of a square pavilion: four hips rising to a finial
function roofPyr(xL,xR,eY,rH,ov,up,DV,o={}){ const ink=.88, col=o.col||ROOF, tL=[xL-ov,eY-up], tR=[xR+ov,eY-up*.9], tRb=[xR+ov+DV[0],eY+DV[1]-up*.8], ap=[(xL+xR)/2+DV[0]*.4,eY-rH+DV[1]*.4];
  const eave=[tL,[xL+(xR-xL)*.12,eY-up*.1],[(xL+xR)/2,eY+2],[xR-(xR-xL)*.12,eY-up*.09],tR], sideE=[tR,[tR[0]+DV[0]*.5,tR[1]+DV[1]*.5+up*.15],tRb];
  const hL=v_add(v_lerp(tL,ap,.45),[20,16]), hR=v_add(v_lerp(tR,ap,.45),[-10,16]), hB=v_add(v_lerp(tRb,ap,.45),[-6,14]);
  const front=[...eave,hR,ap,hL], side=[tR,...sideE.slice(1),hB,ap,hR];
  const it=[['o',cr([...eave,...sideE.slice(1),hB,ap,hL],true),1],['f',cr(side,true),(o.k??.5)*.75,col,3],['f',cr(front,true),o.k??.5,col,3]];
  let tl=''; const ep=crPts(eave,8); for(let k=1;k<14;k++){ const a=ep[Math.round(k/14*(ep.length-1))]; tl+=cr([a,v_add(v_lerp(a,ap,.45),[0,14]),v_lerp(a,ap,.94)])+' '; }
  let ts=''; for(let k=1;k<6;k++){ const a=v_lerp(tR,tRb,k/6); ts+=cr([a,v_lerp(a,ap,.5),v_lerp(a,ap,.92)])+' '; }
  it.push(['k',cr([...eave,...sideE.slice(1),hB,ap,hL],true)],['s',tl,1.6,ink*.55,'i',1],['s',ts,1.4,ink*.45,'i',1],['K']);
  it.push(['s',cr(eave),5,ink,'n'],['s',cr(sideE),4,ink,'l'],['s',cr(eave.map((p,i)=>v_add(p,[i===0?14:i===eave.length-1?-14:0,14]))),2.2,ink*.7,'i'],['s',cr([tL,hL,ap])+' '+cr([tR,hR,ap])+' '+cr([tRb,hB,ap]),4,ink,'l']);
  const fin=[[ap[0]-14,ap[1]],[ap[0]-22,ap[1]-30],[ap[0]-8,ap[1]-50],[ap[0]+8,ap[1]-50],[ap[0]+22,ap[1]-30],[ap[0]+14,ap[1]]]; it.push(['f',cr(fin,true),.7,COL.ochre,2],['s',cr(fin,true),2.4,ink,'l'],['s',cr([[ap[0],ap[1]-50],[ap[0],ap[1]-110]]),4,ink,'n']);
  return it; }
// a straight-ridged gable roof (for side halls and gatehouses): the triangular gable wall shows at the side
function roofGable(xL,xR,eY,rH,ov,up,DV,o={}){ const ink=.88, col=o.col||ROOF, o2=ov*.45, tL=[xL-o2,eY-up*.25], tR=[xR+o2,eY-up*.2], tRb=[tR[0]+DV[0],tR[1]+DV[1]], rL=[xL-o2+DV[0]*.5,eY-rH+DV[1]*.5], rR=[xR+o2+DV[0]*.5,eY-rH+DV[1]*.5];
  const eave=[tL,[(xL+xR)/2,eY+4],tR], front=[...eave,rR,rL], gab=[tR,rR,tRb];
  const it=[['o',cr([...eave,tRb,rR,rL].map(p=>[...p,1]),true),1],['f',cr(gab.map(p=>[...p,1]),true),.3,PAPERW,2],['f',cr(front.map((p,i)=>i===1?p:[...p,1]),true),o.k??.5,col,3]];
  let tl=''; const ep=crPts(eave,8), d=v_sub(rL,tL); for(let k=1;k<Math.round((xR-xL)/24);k++){ const a=ep[Math.round(k/Math.round((xR-xL)/24)*(ep.length-1))]; tl+=cr([a,v_add(a,v_mul(d,.5)),v_add(a,v_mul(d,.97))])+' '; }
  it.push(['k',cr(front.map((p,i)=>i===1?p:[...p,1]),true)],['s',tl,1.6,ink*.55,'i',1],['K'],['s',cr(eave),4.4,ink,'n'],['s',cr([tL,rL])+' '+cr([tR,rR,tRb]),3.4,ink,'l'],['s',cr([rL,rR]),7,ink,'n'],
    ['s',cr([v_lerp(tR,rR,.6),v_lerp(tRb,rR,.6)]),1.6,ink*.5,'i',1]);
  if(o.chiwen!==false) it.push(['s',cr([v_add(rL,[8,0]),v_add(rL,[-4,-26]),v_add(rL,[10,-40])])+' '+cr([v_add(rR,[-8,0]),v_add(rR,[4,-26]),v_add(rR,[-10,-40])]),5,ink,'n']);
  return it; }
function hallItems(o={}){ if(o.cam) return hallItemsP(o); const ink=.88, W=o.w||420, xL=-W, xR=W*.82, ph=o.plat??60, cH=o.colH||300, bH=o.brk??40, DV=o.dv||[130,-52], nb=o.bays||3, colC=o.colC||COL.verm;
  const it=[], y0=-ph, yT=-ph-cH;
  // platform with a step
  const pf=[[xL-90,0],[xR+70,0],[xR+70,-ph],[xL-90,-ph]], ps=[[xR+70,0],[xR+70+DV[0],DV[1]],[xR+70+DV[0],-ph+DV[1]],[xR+70,-ph]], pt=[[xL-90,-ph],[xR+70,-ph],[xR+70+DV[0],-ph+DV[1]],[xL-90+DV[0],-ph+DV[1]]];
  it.push(['o',cr([...pf,...ps.slice(1,3)].map(p=>[...p,1]),true),1],['f',cr(pt.map(p=>[...p,1]),true),.16,COL.grey,3],['f',cr(pf.map(p=>[...p,1]),true),.3,COL.grey,3],['f',cr(ps.map(p=>[...p,1]),true),.4,COL.grey,3],
    ['s',cr([...pf,pf[0]].map(p=>[...p,1]))+' '+cr([pf[2],pt[3]].map(p=>[...p,1])),2.6,ink*.8,'i'],['s',cr(ps.map(p=>[...p,1])),2.4,ink*.7,'i']);
  if(o.steps!==false){ const sx=-40, sw=140; for(let k=0;k<3;k++){ const y=-k*ph/3; it.push(['s',cr([[sx-sw/2,y],[sx+sw/2,y]]),2.2,ink*.7,'i']); } it.push(['s',cr([[sx-sw/2,0],[sx-sw/2,-ph]])+' '+cr([[sx+sw/2,0],[sx+sw/2,-ph]]),2.2,ink*.7,'i']); }
  // back wall and side wall (interior shade), then columns and lattice
  const side=[[xR,y0],[xR+DV[0],y0+DV[1]],[xR+DV[0],yT+DV[1]],[xR,yT]];
  it.push(['o',cr(side.map(p=>[...p,1]),true),1],['f',cr(side.map(p=>[...p,1]),true),.3,COL.ochre,3]);
  const front=[[xL,y0],[xR,y0],[xR,yT],[xL,yT]]; it.push(['o',cr(front.map(p=>[...p,1]),true),1],['f',cr(front.map(p=>[...p,1]),true),.16,COL.ochre,3]);
  let lat='', posts='';
  for(let b=0;b<nb;b++){ const a=xL+(xR-xL)*b/nb+16, c=xL+(xR-xL)*(b+1)/nb-16, top=yT+26, mid=y0-(cH*(b===Math.floor(nb/2)?0:.36));
    for(let k=1;k<7;k++){ const x=a+(c-a)*k/7; lat+=cr([[x,top],[x,mid]])+' '; } lat+=cr([[a,top],[c,top]])+' '+cr([[a,mid],[c,mid]])+' '+cr([[a,(top+mid)/2],[c,(top+mid)/2]])+' '; }
  if(o.plain){ const wl=[[xL,y0],[xR,y0],[xR,yT],[xL,yT]]; it.push(['f',poly(wl),.75,PAPERW,1]); for(let b=0;b<nb;b++){ if(b===Math.floor(nb/2)) continue; const a=xL+(xR-xL)*(b+.3)/nb, c=xL+(xR-xL)*(b+.7)/nb, wy0=yT+cH*.3, wy1=yT+cH*.55; let lt=''; for(let k=1;k<4;k++) lt+=cr([[a+(c-a)*k/4,wy0],[a+(c-a)*k/4,wy1]])+' '; it.push(['f',poly([[a,wy0],[c,wy0],[c,wy1],[a,wy1]]),.3,K,2],['s',lt+cr([[a,wy0],[c,wy0],[c,wy1],[a,wy1],[a,wy0]].map(p=>[...p,1])),1.6,ink*.7,'i',1]); }
    const a=xL+(xR-xL)*Math.floor(nb/2)/nb+20, c=xL+(xR-xL)*(Math.floor(nb/2)+1)/nb-20; it.push(['f',poly([[a,y0],[c,y0],[c,yT+cH*.3],[a,yT+cH*.3]]),.6,K,2]); }
  else it.push(['f',poly([[xL+10,yT+26],[xR-10,yT+26],[xR-10,yT+cH*.62],[xL+10,yT+cH*.62]]),.12,K,4],['s',lat,1.6,ink*.65,'i',1]);
  for(let b=0;b<=nb;b++){ const x=xL+(xR-xL)*b/nb; posts+=cr([[x,y0],[x+2,yT]])+' '; it.push(['o',poly([[x-12,y0],[x+12,y0],[x+12,yT],[x-12,yT]]),1],['f',poly([[x-12,y0],[x+12,y0],[x+12,yT],[x-12,yT]]),.5,colC,1]); }
  it.push(['s',posts,3.4,ink,'i'],['s',cr([[xR+DV[0],y0+DV[1]],[xR+DV[0]+2,yT+DV[1]]]),3,ink*.8,'i'],['s',cr([[xR,y0],[xR+DV[0],y0+DV[1]]]),2.4,ink*.7,'i']);
  // lintel and bracket sets
  const bt=yT-bH; it.push(['o',poly([[xL-14,yT+10],[xR+14,yT+10],[xR+14+DV[0],yT+10+DV[1]],[xR+14+DV[0],bt+DV[1]],[xR+14,bt],[xL-14,bt]]),1],['f',poly([[xL-14,yT+10],[xR+14,yT+10],[xR+14,bt],[xL-14,bt]]),.4,WOOD,1.5],['f',poly([[xR+14,yT+10],[xR+14+DV[0],yT+10+DV[1]],[xR+14+DV[0],bt+DV[1]],[xR+14,bt]]),.5,WOOD,1.5]);
  let bk=''; const nk=nb*3; for(let k=0;k<=nk;k++){ const x=xL+(xR-xL)*k/nk; bk+=cr([[x-14,yT+2,1],[x+14,yT+2,1],[x+14,yT-12,1],[x+22,yT-12,1],[x+22,bt+6,1],[x-22,bt+6,1],[x-22,yT-12,1],[x-14,yT-12,1],[x-14,yT+2,1]])+' '; }
  it.push(['s',cr([[xL-14,yT+10],[xR+14,yT+10],[xR+14+DV[0],yT+10+DV[1]]]),3,ink,'i'],['s',bk,1.6,ink*.7,'i',1]);
  if(o.rail){ let r=''; for(let x=xL-80;x<=xR+60;x+=40) r+=cr([[x,-ph],[x,-ph-60]])+' '; it.push(['s',r+cr([[xL-80,-ph-60],[xR+60,-ph-60]])+' '+cr([[xL-80,-ph-34],[xR+60,-ph-34]]),2.2,ink*.75,'i']); }
  if(o.double){ // a skirt roof, a short upper storey wall, and the main roof above
    it.push(...roofItems(xL,xR,bt+16,70,o.ov||130,(o.up||96)*.7,DV,{col:o.roofC,k:o.roofK,chiwen:false}));
    const iw=(xR-xL)*.14, u0=bt-40, u1=bt-150, uw=[[xL+iw,u0],[xR-iw,u0],[xR-iw,u1],[xL+iw,u1]], us=[[xR-iw,u0],[xR-iw+DV[0]*.8,u0+DV[1]*.8],[xR-iw+DV[0]*.8,u1+DV[1]*.8],[xR-iw,u1]];
    it.push(['o',poly([...uw.slice(0,2),us[1],us[2],uw[2],uw[3]]),1],['f',poly(uw),.4,WOOD,2],['f',poly(us),.5,WOOD,2],['s',cr([...uw,uw[0]].map(p=>[...p,1]))+' '+cr(us.map(p=>[...p,1])),2.4,ink,'i']);
    let bk2=''; for(let k=0;k<=8;k++){ const x=xL+iw+(xR-xL-2*iw)*k/8; bk2+=cr([[x,u0-8],[x,u1+10]])+' '; } it.push(['s',bk2,1.4,ink*.6,'i',1]);
    it.push(...roofItems(xL+iw,xR-iw,u1+10,o.roofH||190,(o.ov||130)*.85,o.up||96,v_mul(DV,.8),{col:o.roofC,k:o.roofK,tile:o.tile,type:o.roof}));
  } else it.push(...roofItems(xL,xR,bt+16,o.roofH||190,o.ov||130,o.up||96,DV,{col:o.roofC,k:o.roofK,tile:o.tile,type:o.roof,chiwen:o.chiwen}));
  if(o.stilt){ // posts and braces from the floor down to the rock
    const pp=[], n=nb; for(let b=0;b<=n;b++) pp.push(xL-60+(xR-xL+120)*b/n); let st='', br='';
    for(const [dx,dy,k_] of [[DV[0],DV[1],.5],[0,0,1]]) for(let b=0;b<pp.length;b++){ const x=pp[b]+dx, L=o.stilt*(1+.25*Math.sin(b*2.3+dx)); st+=cr([[x,dy],[x+3,dy+L]])+' '; if(b<pp.length-1) br+=cr([[x,dy+L*.35],[pp[b+1]+dx,dy+L*.08]])+' '+cr([[x,dy+L*.7],[pp[b+1]+dx,dy+L*.42]])+' '; }
    it.unshift(['s',st,9,ink,'n'],['s',br,3,ink*.8,'i']); }
  if(o.door){ const dx0=xL+(xR-xL)*(Math.floor(nb/2))/nb+6, dx1=xL+(xR-xL)*(Math.floor(nb/2)+1)/nb-6, d=[[dx0,y0],[dx1,y0],[dx1,yT+24],[dx0,yT+24]];
    it.push(['f',poly(d),.65,COL.verm,1],['s',cr([...d,d[0]].map(p=>[...p,1]))+' '+cr([[(dx0+dx1)/2,y0],[(dx0+dx1)/2,yT+24]]),2.4,ink,'i']); let sd=''; for(let r=0;r<4;r++) for(const f of [.2,.4,.6,.8]) sd+=cr(blob(dx0+(dx1-dx0)*f,yT+60+r*(cH-80)/4,5,5,r*4+f*10,.1,6),true)+' '; it.push(['f',sd,.7,COL.ochre,1]); }
  return it; }
defFig('hall2',{a:hallItems({})});
defFig('pav2',{a:hallItems({w:300,bays:1,colH:260,plat:44,roofH:200,ov:120,up:100,rail:1,steps:false,colC:COL.sienna})});
defFig('temple2',{a:hallItems({w:480,bays:5,colH:300,plat:110,roofH:220,ov:140,up:90})});
// a two-storey tower: hall below, a balconied hall above
defFig('tower2',{a:[...hallItems({w:380,bays:3,colH:260,plat:60,roofH:150,ov:90,up:40,chiwen:false}),...xf(hallItems({w:380,bays:3,colH:240,plat:40,roofH:220,ov:110,up:64,rail:1,steps:false}),.82,40,-500)]});
// thatched cottage: mud-and-bamboo walls, a door, a small window, a deep rounded thatch with bound ridge
function hutItems(o={}){ if(o.cam) return hutItemsP(o); const ink=.88, W=o.w||330, xL=-W, xR=W*.8, wh=o.wh||200, DV=[120,-46], r=mulberry(o.seed||3), it=[];
  const fw=[[xL,0],[xR,0],[xR,-wh],[xL,-wh]], sw=[[xR,0],[xR+DV[0],DV[1]],[xR+DV[0],-wh+DV[1]],[xR,-wh]];
  it.push(['o',cr([...fw,...sw.slice(1,3)].map(p=>[...p,1]),true),1],['f',cr(fw.map(p=>[...p,1]),true),.3,COL.ochre,3],['f',cr(sw.map(p=>[...p,1]),true),.42,COL.sienna,3],
    ['s',cr([[xL,0],[xR,0],[xR+DV[0],DV[1]]])+' '+cr([[xL,0],[xL,-wh]])+' '+cr([[xR,0],[xR,-wh]])+' '+cr([[xR+DV[0],DV[1]],[xR+DV[0],-wh+DV[1]]]),3,ink,'i']);
  const dx=xL+(xR-xL)*.36, dw=90; it.push(['f',cr([[dx,0],[dx+dw,0],[dx+dw,-150],[dx,-150]].map(p=>[...p,1]),true),.6,K,2],['s',cr([[dx,0],[dx,-150],[dx+dw,-150],[dx+dw,0]].map(p=>[...p,1])),3,ink,'i']);
  const wx=xL+(xR-xL)*.72; it.push(['f',cr([[wx,-90],[wx+80,-90],[wx+80,-150],[wx,-150]].map(p=>[...p,1]),true),.3,K,3],['s',cr([[wx,-90],[wx+80,-90],[wx+80,-150],[wx,-150],[wx,-90]].map(p=>[...p,1]))+' '+cr([[wx+27,-90],[wx+27,-150]])+' '+cr([[wx+54,-90],[wx+54,-150]]),2,ink*.8,'i']);
  let wv=''; for(let k=0;k<6;k++){ const y=-20-k*30; wv+=cr([[xL+10,y],[xL+(xR-xL)*.3,y-3+r()*6]])+' '; } it.push(['s',wv,1.4,ink*.35,'l',1]);
  // thatch: rounded mass overhanging, strands combed down the slopes, a bound ridge
  const eY=-wh+20, top=-wh-(o.rh||170), tL=[xL-60,eY+10], tR=[xR+50,eY+6], tRb=[xR+50+DV[0],eY+DV[1]], rL=[xL+80,top], rR=[xR-40+DV[0]*.5,top+DV[1]*.5];
  const th=[tL,[xL-40,eY-60],[xL+20,top+20],rL,[(rL[0]+rR[0])/2,top-10],rR,[tRb[0]-10,tRb[1]-50],tRb,[tR[0]+DV[0]*.5,tR[1]+DV[1]*.5+10],tR,[(xL+xR)/2,eY+18]];
  let st=''; for(let k=0;k<40;k++){ const u=k/39, a=v_lerp(tL,tR,u), b=v_lerp(rL,rR,Math.min(1,Math.max(0,(u-.1)/.8))); const j=(r()-.5)*14; st+=cr([v_lerp(b,a,.05).map((v,i)=>v+(i?0:j)),v_lerp(b,a,.55).map((v,i)=>v+(i?0:j*1.4)),v_add(a,[j*1.6,10+r()*16])])+' '; }
  for(let k=0;k<10;k++){ const u=k/9, a=v_lerp(tR,tRb,u); st+=cr([v_lerp(a,rR,.9),v_lerp(a,rR,.4),v_add(a,[r()*8,12])])+' '; }
  it.push(['o',cr(th,true),1],['f',cr(th,true),.5,COL.straw,3],['f',cr([tR,[tR[0]+DV[0]*.5,tR[1]+DV[1]*.5+10],tRb,[tRb[0]-10,tRb[1]-50],rR],true),.2,K,4],['k',cr(th,true)],['s',st,1.8,ink*.55,'l'],['K'],
    ['s',cr([tL,[(xL+xR)/2,eY+18],tR])+' '+cr([tR,[tR[0]+DV[0]*.5,tR[1]+DV[1]*.5+10],tRb]),4,ink,'l'],['s',cr([tL,[xL-40,eY-60],[xL+20,top+20],rL]),3.6,ink,'l'],['s',cr([rL,[(rL[0]+rR[0])/2,top-10],rR]),7,ink,'n'],
    ['s',cr([v_lerp(rL,rR,.25),v_add(v_lerp(rL,rR,.25),[0,26])])+' '+cr([v_lerp(rL,rR,.55),v_add(v_lerp(rL,rR,.55),[0,26])])+' '+cr([v_lerp(rL,rR,.85),v_add(v_lerp(rL,rR,.85),[0,26])]),4,ink*.8,'i']);
  if(o.fence){ let f=''; for(let x=xL-160;x<xL-20;x+=22) f+=cr([[x,10],[x+2,-90]])+' '; for(let x=xR+DV[0]+30;x<xR+DV[0]+190;x+=22) f+=cr([[x,10+DV[1]*.3],[x+2,-90+DV[1]*.3]])+' '; it.push(['s',f,2.4,ink*.75,'i'],['s',cr([[xL-170,-30],[xL-20,-34]])+' '+cr([[xR+DV[0]+20,-30+DV[1]*.3],[xR+DV[0]+200,-34+DV[1]*.3]]),2,ink*.7,'i']); }
  return it; }
defFig('hut2',{a:hutItems({}),b:hutItems({w:280,seed:7,fence:1}),c:hutItems({w:300,wh:180,rh:150,seed:11})});
// city wall of dressed stone with battlements and a gate; a gate tower above
function wallItems(o={}){ if(o.cam) return wallItemsP(o); const ink=.88, L=o.len||1300, H=o.h||280, DV=[60,-24], gx=o.gx??0, it=[];
  const face=[[-L/2,0],[L/2,0],[L/2,-H],[-L/2,-H]], top=[[-L/2,-H],[L/2,-H],[L/2+DV[0],-H+DV[1]],[-L/2+DV[0],-H+DV[1]]];
  it.push(['o',cr([...face,top[2],top[3]].map(p=>[...p,1]),true),1],['f',cr(face.map(p=>[...p,1]),true),.34,COL.grey,3],['f',cr(top.map(p=>[...p,1]),true),.18,COL.grey,3]);
  let st=''; for(let y=-28;y>-H;y-=28){ st+=cr([[-L/2,y],[L/2,y]])+' '; const off=(Math.round(-y/28)%2)*35; for(let x=-L/2+off;x<L/2;x+=70) st+=cr([[x,y],[x,y+28]])+' '; }
  it.push(['k',cr(face.map(p=>[...p,1]),true)],['s',st,1.2,ink*.35,'i',1],['K']);
  // gate: arched opening with doors ajar, deep shadow
  const gw=120, gh=170; const arch=[[gx-gw/2,0],[gx-gw/2,-gh+50],[gx-gw/2+10,-gh+18],[gx,-gh],[gx+gw/2-10,-gh+18],[gx+gw/2,-gh+50],[gx+gw/2,0]];
  it.push(['o',cr(arch,true),1],['f',cr(arch,true),.75,K,2],['s',cr(arch),3.6,ink,'i'],['s',cr([[gx-gw/2-14,0],[gx-gw/2-14,-gh+46],[gx,-gh-16],[gx+gw/2+14,-gh+46],[gx+gw/2+14,0]]),2,ink*.6,'i'],
    ['f',cr([[gx-gw/2,0],[gx-gw/2+30,-10],[gx-gw/2+30,-gh+50],[gx-gw/2,-gh+50]],true),.5,WOOD,2]);
  // battlements along the parapet
  let bt=''; for(let x=-L/2;x<L/2;x+=48) bt+=cr([[x,-H,1],[x,-H-30,1],[x+28,-H-30,1],[x+28,-H,1]])+' ';
  it.push(['o',cr([[-L/2,-H],[L/2,-H],[L/2,-H-30],[-L/2,-H-30]].map(p=>[...p,1]),true),1],['f',cr([[-L/2,-H],[L/2,-H],[L/2,-H-30],[-L/2,-H-30]].map(p=>[...p,1]),true),.3,COL.grey,3],['s',bt,2.2,ink*.8,'i'],
    ['s',cr([[-L/2,0],[L/2,0]])+' '+cr([[-L/2,0],[-L/2,-H-30]])+' '+cr([[L/2,0],[L/2,-H-30],[L/2+DV[0],-H-30+DV[1]]])+' '+cr([[-L/2,-H],[L/2,-H]]),3,ink,'i']);
  if(o.tower!==false) it.push(...xf(hallItems({w:300,bays:3,colH:150,plat:20,roofH:150,ov:90,up:50,steps:false,rail:1}),.62,gx-20,-H-30));
  return it; }
defFig('wall2',{a:wallItems({}),b:wallItems({gx:-260}),c:wallItems({tower:false})});
// ===== the same buildings in perspective (o.cam): the front as before; each end, top and roof slope made for both sides and drawn
// only when it is turned to the eye (an end whose roof slope is turned away while the eye is below the eave shows the eave's underside)
const sharpPts=P=>P.map(p=>[p[0],p[1],1]);
// a roof (hip, pyramid or gable) whose depth is mapped by o.B; o.cam is the eye; o.wall = [x0, x1, y]: the wall top under the eave
function roofP(xL,xR,eY,rH,ov,up,o){ const ink=.88, col=o.col||ROOF, B=o.B, cam=o.cam, k=o.k??.5, it=[], mid=(xL+xR)/2;
  if(o.type==='gable'){ const o2=ov*.45, X0=xL-o2, X1=xR+o2, c0=[X0,eY-up*.25], c1=[X1,eY-up*.25], rL=B([X0,eY-rH],.5), rR=B([X1,eY-rH],.5), eave=[c0,[mid,eY+4],c1], front=[...eave,rR,rL];
    // the gable walls under the verges, each seen only from its own side
    for(const [X,c,r] of [[X0,c0,rL],[X1,c1,rR]]){ if(X===X0?cam.vx>=X0:cam.vx<=X1) continue; const G=[c,r,B(c,1)];
      it.push(['o',poly(G),1],['f',poly(G),.3,PAPERW,2],['s',cr([v_lerp(c,r,.6),v_lerp(B(c,1),r,.6)]),1.6,ink*.5,'i',1],['s',cr(sharpPts([r,B(c,1)])),3.4,ink,'l']); }
    const fr=front.map((p,i)=>i===1?p:[...p,1]); let tl=''; const ep=crPts(eave,8), n=Math.round((xR-xL)/24);
    for(let j=1;j<n;j++){ const u=j/n, a=ep[Math.round(u*(ep.length-1))], b=v_lerp(rL,rR,u); tl+=cr([a,v_lerp(a,b,.5),v_lerp(a,b,.97)])+' '; }
    it.push(['o',cr(fr,true),1],['f',cr(fr,true),k,col,3],['k',cr(fr,true)],['s',tl,1.6,ink*.55,'i',1],['K'],['s',cr(eave),4.4,ink,'n'],['s',cr(sharpPts([c0,rL]))+' '+cr(sharpPts([c1,rR])),3.4,ink,'l'],['s',cr(sharpPts([rL,rR])),7,ink,'n']);
    if(o.chiwen!==false) it.push(['s',cr([v_add(rL,[8,0]),v_add(rL,[-4,-26]),v_add(rL,[10,-40])])+' '+cr([v_add(rR,[-8,0]),v_add(rR,[4,-26]),v_add(rR,[-10,-40])]),5,ink,'n']);
    return it; }
  const pyr=o.type==='pyr', rr=pyr?(xR-xL)/2:(o.ridgeIn??.3*(xR-xL)*.5), X0=xL-ov, X1=xR+ov, c0=[X0,eY-up], c1=[X1,eY-up];
  const R0=[xL+rr,eY-rH], R1=[xR-rr,eY-rH], rL=B(R0,.5), rR=B(R1,.5); // the ridge at half depth (a pyramid's apex at the middle)
  const eave=[c0,[xL+(xR-xL)*.1,eY-up*.08],[xL+(xR-xL)*.3,eY],[mid,eY+2],[xR-(xR-xL)*.3,eY],[xR-(xR-xL)*.1,eY-up*.08],c1];
  // a hip from eave corner c (at depth d0: 0 the front, 1 the back) up to the ridge end R, sagging a little
  const hip=(c,R,d0,sx)=>[B(c,d0),B([lerp(c[0],R[0],.45)+sx*20,lerp(c[1],R[1],.45)+18],d0+(.5-d0)*.45),B(R,.5)];
  const sideE=c=>[B(c,0),B([c[0],eY-up*.6],.15),B([c[0],eY-up*.5],.5),B([c[0],eY-up*.6],.85),B(c,1)]; // the side eave: it sags half as much as the front one between its lifted corners
  const hL=hip(c0,R0,0,1), hR=hip(c1,R1,0,-1), front=[...eave,hR[1],rR,rL,hL[1]];
  // the two end slopes: turned to the eye when it is beyond their side or high enough above them
  const run=ov+rr, wl=o.wall||[xL,xR,eY], below=cam.vy>eY;
  for(const sg of [-1,1]){ const c=sg<0?c0:c1, R=sg<0?R0:R1, r=sg<0?rL:rR, X=sg<0?X0:X1, E=sideE(c), hb=hip(c,R,1,-sg), hf=sg<0?hL:hR;
    const see=sg*(cam.vx-X)*rH-(cam.vy-eY)*run>0;
    if(see){ const Q=[...E,hb[1],r,hf[1]]; let ts=''; for(let j=1;j<6;j++){ const a=crPt(E,j/6); ts+=cr([a,v_lerp(a,r,.5),v_lerp(a,r,.92)])+' '; }
      it.push(['o',poly(Q),1],['f',poly(Q),sg>0?k:k*.75,col,3]); if(sg>0) it.push(['f',poly(Q),.1,K,3]);
      it.push(['k',poly(Q)],['s',ts,1.6,ink*.45,'i',1],['K'],['s',cr(E),4,ink,'l'],['s',cr(hb),2.6,ink*.7,'l']); }
    else if(below&&sg*(cam.vx-(sg<0?wl[0]:wl[1]))>0){ // the end slope is turned away and the eye is below the eave: its underside
      const W=sg<0?wl[0]:wl[1], Q=[...E,B([W,wl[2]],1),[W,wl[2]]]; let rf=''; for(let j=1;j<8;j++){ const a=crPt(E,j/8), d=j/8; rf+=cr([a,B([W,wl[2]],d)])+' '; }
      it.push(['o',poly(Q),1],['f',poly(Q),.5,[60,46,40],2],['s',rf,1.2,ink*.45,'i',1],['s',cr(E),3,ink*.85,'l']); } }
  // the front slope, its tiles, the eaves, hips, ridge
  let tl=''; const ep=crPts(eave,8);
  if(pyr) for(let j=1;j<14;j++){ const a=ep[Math.round(j/14*(ep.length-1))]; tl+=cr([a,v_add(v_lerp(a,rL,.45),[0,14]),v_lerp(a,rL,.94)])+' '; }
  else { const N=Math.round((xR-xL)/(o.tile||26)); for(let j=1;j<N;j++){ const u=j/N, a=ep[Math.round(u*(ep.length-1))], b=v_lerp(rL,rR,Math.min(1,Math.max(0,(u-.12)/.76))), bb=u<.12?v_lerp(c0,rL,u/.12):u>.88?v_lerp(rR,c1,(u-.88)/.12):b; tl+=cr([a,v_lerp(a,bb,.45).map((v,i)=>v+(i?16:0)),bb])+' '; } }
  it.push(['o',cr(front,true),1],['f',cr(front,true),k,col,3],['k',cr(front,true)],['s',tl,1.8,ink*.55,'i',1],['K']);
  it.push(['s',cr(eave),5,ink,'n'],['s',cr(eave.map((p,i)=>v_add(p,[i===0?16:i===eave.length-1?-16:0,14]))),2.4,ink*.7,'i'],['s',cr(hL)+' '+cr(hR),4,ink,'l']);
  if(pyr){ const ap=rL, fin=[[ap[0]-14,ap[1]],[ap[0]-22,ap[1]-30],[ap[0]-8,ap[1]-50],[ap[0]+8,ap[1]-50],[ap[0]+22,ap[1]-30],[ap[0]+14,ap[1]]]; it.push(['f',cr(fin,true),.7,COL.ochre,2],['s',cr(fin,true),2.4,ink,'l'],['s',cr([[ap[0],ap[1]-50],[ap[0],ap[1]-110]]),4,ink,'n']); }
  else { it.push(['s',cr([rL,rR]),8,ink,'n']); if(o.chiwen!==false) it.push(['s',cr([v_add(rL,[10,0]),v_add(rL,[-6,-30]),v_add(rL,[10,-48]),v_add(rL,[26,-36])])+' '+cr([v_add(rR,[-10,0]),v_add(rR,[6,-30]),v_add(rR,[-10,-48]),v_add(rR,[-26,-36])]),6,ink,'n']); }
  let rf=''; const ep2=crPts(eave,6); for(let j=2;j<ep2.length-2;j+=2){ const p=ep2[j]; rf+=cr([v_add(p,[0,16]),v_add(p,[0,26])])+' '; } it.push(['s',rf,2.4,ink*.7,'i',1]);
  return it; }
// the hall in perspective. Depth: half the width of its front (the platform runs as deep as the walls)
function hallItemsP(o){ const ink=.88, W=o.w||420, xL=-W, xR=W*.82, ph=o.plat??60, cH=o.colH||300, bH=o.brk??40, nb=o.bays||3, colC=o.colC||COL.verm;
  const cam=Object.assign({D:(xR-xL)*.5},o.cam), B=(p,d)=>pB(cam,p,d), it=[], y0=-ph, yT=-ph-cH, bt=yT-bH;
  const sees=X=>X<0?cam.vx<X:cam.vx>X, sideQ=(X,ya,yb,M=B)=>[M([X,ya],0),M([X,ya],1),M([X,yb],1),M([X,yb],0)];
  // stilts (a hall built out over a drop): posts and braces from the floor down, the back row first
  if(o.stilt){ const pp=[]; for(let b=0;b<=nb;b++) pp.push(xL-60+(xR-xL+120)*b/nb); let st='', br='';
    for(const d of [1,0]) for(let b=0;b<pp.length;b++){ const L=o.stilt*(1+.25*Math.sin(b*2.3+d*130)); st+=cr([B([pp[b],0],d),B([pp[b]+3,L],d)])+' '; if(b<pp.length-1) br+=cr([B([pp[b],L*.35],d),B([pp[b+1],L*.08],d)])+' '+cr([B([pp[b],L*.7],d),B([pp[b+1],L*.42],d)])+' '; }
    it.push(['s',st,9,ink,'n'],['s',br,3,ink*.8,'i']); }
  // the platform: the end turned to the eye, its top, the front with the step
  const pa=xL-90, pb=xR+70, fr=[[pa,0],[pb,0],[pb,-ph],[pa,-ph]], top=[[pa,-ph],[pb,-ph],B([pb,-ph],1),B([pa,-ph],1)];
  for(const X of [pa,pb]) if(sees(X)){ const Q=sideQ(X,0,-ph); it.push(['o',poly(Q),1],['f',poly(Q),X>0?.4:.26,COL.grey,3],['s',cr(sharpPts(Q.slice(0,3))),2.4,ink*.7,'i']); }
  if(cam.vy<-ph) it.push(['o',poly(top),1],['f',poly(top),.16,COL.grey,3],['s',cr(sharpPts([top[3],top[2]])),1.8,ink*.55,'i']);
  it.push(['o',poly(fr),1],['f',poly(fr),.3,COL.grey,3],['s',cr(sharpPts([...fr,fr[0]])),2.6,ink*.8,'i']);
  if(o.steps!==false){ const sx=-40, sw=140; for(let j=0;j<3;j++){ const y=-j*ph/3; it.push(['s',cr([[sx-sw/2,y],[sx+sw/2,y]]),2.2,ink*.7,'i']); } it.push(['s',cr([[sx-sw/2,0],[sx-sw/2,-ph]])+' '+cr([[sx+sw/2,0],[sx+sw/2,-ph]]),2.2,ink*.7,'i']); }
  // the end walls turned to the eye (the shade inside), then the front: lattice or plain walls, the columns
  for(const X of [xL,xR]) if(sees(X)){ const Q=sideQ(X,y0,yT); it.push(['o',poly(Q),1],['f',poly(Q),.3,COL.ochre,3],['s',cr([B([X,y0],1),B([X+2,yT],1)]),3,ink*.8,'i'],['s',cr([[X,y0],B([X,y0],1)]),2.4,ink*.7,'i']); }
  const front=[[xL,y0],[xR,y0],[xR,yT],[xL,yT]]; it.push(['o',poly(front),1],['f',poly(front),.16,COL.ochre,3]);
  let lat='', posts='';
  for(let b=0;b<nb;b++){ const a=xL+(xR-xL)*b/nb+16, c=xL+(xR-xL)*(b+1)/nb-16, tp=yT+26, md=y0-(cH*(b===Math.floor(nb/2)?0:.36));
    for(let j=1;j<7;j++){ const x=a+(c-a)*j/7; lat+=cr([[x,tp],[x,md]])+' '; } lat+=cr([[a,tp],[c,tp]])+' '+cr([[a,md],[c,md]])+' '+cr([[a,(tp+md)/2],[c,(tp+md)/2]])+' '; }
  if(o.plain){ const wl=[[xL,y0],[xR,y0],[xR,yT],[xL,yT]]; it.push(['f',poly(wl),.75,PAPERW,1]); for(let b=0;b<nb;b++){ if(b===Math.floor(nb/2)) continue; const a=xL+(xR-xL)*(b+.3)/nb, c=xL+(xR-xL)*(b+.7)/nb, wy0=yT+cH*.3, wy1=yT+cH*.55; let lt=''; for(let j=1;j<4;j++) lt+=cr([[a+(c-a)*j/4,wy0],[a+(c-a)*j/4,wy1]])+' '; it.push(['f',poly([[a,wy0],[c,wy0],[c,wy1],[a,wy1]]),.3,K,2],['s',lt+cr(sharpPts([[a,wy0],[c,wy0],[c,wy1],[a,wy1],[a,wy0]])),1.6,ink*.7,'i',1]); }
    const a=xL+(xR-xL)*Math.floor(nb/2)/nb+20, c=xL+(xR-xL)*(Math.floor(nb/2)+1)/nb-20; it.push(['f',poly([[a,y0],[c,y0],[c,yT+cH*.3],[a,yT+cH*.3]]),.6,K,2]); }
  else it.push(['f',poly([[xL+10,yT+26],[xR-10,yT+26],[xR-10,yT+cH*.62],[xL+10,yT+cH*.62]]),.12,K,4],['s',lat,1.6,ink*.65,'i',1]);
  for(let b=0;b<=nb;b++){ const x=xL+(xR-xL)*b/nb; posts+=cr([[x,y0],[x+2,yT]])+' '; it.push(['o',poly([[x-12,y0],[x+12,y0],[x+12,yT],[x-12,yT]]),1],['f',poly([[x-12,y0],[x+12,y0],[x+12,yT],[x-12,yT]]),.5,colC,1]); }
  it.push(['s',posts,3.4,ink,'i']);
  // the lintel and its returns, the bracket sets
  for(const X of [xL-14,xR+14]) if(sees(X)){ const Q=sideQ(X,yT+10,bt); it.push(['o',poly(Q),1],['f',poly(Q),.5,WOOD,1.5],['s',cr(sharpPts([[X,yT+10],B([X,yT+10],1)])),3,ink,'i']); }
  const lt0=[[xL-14,yT+10],[xR+14,yT+10],[xR+14,bt],[xL-14,bt]]; it.push(['o',poly(lt0),1],['f',poly(lt0),.4,WOOD,1.5]);
  let bk=''; const nk=nb*3; for(let j=0;j<=nk;j++){ const x=xL+(xR-xL)*j/nk; bk+=cr([[x-14,yT+2,1],[x+14,yT+2,1],[x+14,yT-12,1],[x+22,yT-12,1],[x+22,bt+6,1],[x-22,bt+6,1],[x-22,yT-12,1],[x-14,yT-12,1],[x-14,yT+2,1]])+' '; }
  it.push(['s',cr([[xL-14,yT+10],[xR+14,yT+10]]),3,ink,'i'],['s',bk,1.6,ink*.7,'i',1]);
  // a railing round the platform: along the front, and down the end turned to the eye
  if(o.rail){ let r=''; for(let x=xL-80;x<=xR+60;x+=40) r+=cr([[x,-ph],[x,-ph-60]])+' '; r+=cr([[xL-80,-ph-60],[xR+60,-ph-60]])+' '+cr([[xL-80,-ph-34],[xR+60,-ph-34]])+' ';
    for(const X of [xL-80,xR+60]) if(sees(X)){ for(let d=.2;d<1.01;d+=.2) r+=cr([B([X,-ph],d),B([X,-ph-60],d)])+' '; r+=cr([[X,-ph-60],B([X,-ph-60],1)])+' '+cr([[X,-ph-34],B([X,-ph-34],1)])+' '; }
    it.push(['s',r,2.2,ink*.75,'i']); }
  const ro={col:o.roofC,k:o.roofK,tile:o.tile,type:o.roof,chiwen:o.chiwen,B,cam,wall:[xL-14,xR+14,bt]};
  if(o.double){ // a skirt roof, a short upper storey (set back to the middle of the depth), and the main roof above
    it.push(...roofItems(xL,xR,bt+16,70,o.ov||130,(o.up||96)*.7,null,Object.assign({},ro,{chiwen:false,type:undefined})));
    const uB=(p,d)=>B(p,.1+.8*d), iw=(xR-xL)*.14, u0=bt-40, u1=bt-150, uw=[[xL+iw,u0],[xR-iw,u0],[xR-iw,u1],[xL+iw,u1]].map(p=>uB(p,0));
    for(const X of [xL+iw,xR-iw]) if(sees(X)){ const Q=sideQ(X,u0,u1,uB); it.push(['o',poly(Q),1],['f',poly(Q),.5,WOOD,2],['s',cr(sharpPts(Q)),2.4,ink,'i']); }
    it.push(['o',poly(uw),1],['f',poly(uw),.4,WOOD,2],['s',cr(sharpPts([...uw,uw[0]])),2.4,ink,'i']);
    let bk2=''; for(let j=0;j<=8;j++){ const x=xL+iw+(xR-xL-2*iw)*j/8; bk2+=cr([uB([x,u0-8],0),uB([x,u1+10],0)])+' '; } it.push(['s',bk2,1.4,ink*.6,'i',1]);
    it.push(...roofItems(xL+iw,xR-iw,u1+10,o.roofH||190,(o.ov||130)*.85,o.up||96,null,Object.assign({},ro,{B:uB,wall:[xL+iw,xR-iw,u1]}))); }
  else it.push(...roofItems(xL,xR,bt+16,o.roofH||190,o.ov||130,o.up||96,null,ro));
  if(o.door){ const dx0=xL+(xR-xL)*(Math.floor(nb/2))/nb+6, dx1=xL+(xR-xL)*(Math.floor(nb/2)+1)/nb-6, d=[[dx0,y0],[dx1,y0],[dx1,yT+24],[dx0,yT+24]];
    it.push(['f',poly(d),.65,COL.verm,1],['s',cr(sharpPts([...d,d[0]]))+' '+cr([[(dx0+dx1)/2,y0],[(dx0+dx1)/2,yT+24]]),2.4,ink,'i']); let sd=''; for(let rw=0;rw<4;rw++) for(const f of [.2,.4,.6,.8]) sd+=cr(blob(dx0+(dx1-dx0)*f,yT+60+rw*(cH-80)/4,5,5,rw*4+f*10,.1,6),true)+' '; it.push(['f',sd,.7,COL.ochre,1]); }
  return it; }
// the thatched cottage in perspective. Depth: two thirds of the width of its front
function hutItemsP(o){ const ink=.88, W=o.w||330, xL=-W, xR=W*.8, wh=o.wh||200, r=mulberry(o.seed||3), it=[];
  const cam=Object.assign({D:(xR-xL)*2/3},o.cam), B=(p,d)=>pB(cam,p,d);
  // the walls: the end turned to the eye, then the front with its door, window and wattle
  for(const X of [xL,xR]) if(X<0?cam.vx<X:cam.vx>X){ const Q=[[X,0],B([X,0],1),B([X,-wh],1),[X,-wh]]; it.push(['o',poly(Q),1],['f',poly(Q),X>0?.42:.3,COL.sienna,3],['s',cr(sharpPts(Q.slice(0,3))),3,ink,'i']); }
  const fw=[[xL,0],[xR,0],[xR,-wh],[xL,-wh]]; it.push(['o',poly(fw),1],['f',poly(fw),.3,COL.ochre,3],['s',cr([[xL,0],[xR,0]])+' '+cr([[xL,0],[xL,-wh]])+' '+cr([[xR,0],[xR,-wh]]),3,ink,'i']);
  const dx=xL+(xR-xL)*.36, dw=90; it.push(['f',cr(sharpPts([[dx,0],[dx+dw,0],[dx+dw,-150],[dx,-150]]),true),.6,K,2],['s',cr(sharpPts([[dx,0],[dx,-150],[dx+dw,-150],[dx+dw,0]])),3,ink,'i']);
  const wx=xL+(xR-xL)*.72; it.push(['f',cr(sharpPts([[wx,-90],[wx+80,-90],[wx+80,-150],[wx,-150]]),true),.3,K,3],['s',cr(sharpPts([[wx,-90],[wx+80,-90],[wx+80,-150],[wx,-150],[wx,-90]]))+' '+cr([[wx+27,-90],[wx+27,-150]])+' '+cr([[wx+54,-90],[wx+54,-150]]),2,ink*.8,'i']);
  let wv=''; for(let j=0;j<6;j++){ const y=-20-j*30; wv+=cr([[xL+10,y],[xL+(xR-xL)*.3,y-3+r()*6]])+' '; } it.push(['s',wv,1.4,ink*.35,'l',1]);
  // the thatch: a rounded mass overhanging, its ridge at half depth; the hipped end turned to the eye; strands combed down; a bound ridge
  const eY=-wh+20, top=-wh-(o.rh||170), c0=[xL-60,eY+10], c1=[xR+50,eY+6], R0=[xL+80,top], R1=[xR-40,top], rL=B(R0,.5), rR=B(R1,.5), rM=B([(R0[0]+R1[0])/2,top-10],.5), em=[(xL+xR)/2,eY+18];
  const hipF=[[c0,B([c0[0]+20,eY-60],.12),B([R0[0]-60,top+20],.35),rL],[c1,B([c1[0]-20,eY-60],.12),B([R1[0]+60,top+20],.35),rR]];
  const end=(c,R,r,sg)=>{ const E=[c,B([c[0],c[1]+10],.5),B(c,1)], bh=[B(c,1),B([c[0]-sg*10,c[1]-50],1),r]; return {E,bh,see:sg*(cam.vx-c[0])*(eY-top)-(cam.vy-eY)*Math.abs(c[0]-R[0])>0}; };
  const EL=end(c0,R0,rL,-1), ER=end(c1,R1,rR,1);
  const th=[...(EL.see?[...EL.E,...EL.bh.slice(1)]:hipF[0]),rM,...(ER.see?[...ER.bh.slice().reverse(),...ER.E.slice().reverse().slice(1)]:hipF[1].slice().reverse()),em];
  let st=''; for(let j=0;j<40;j++){ const u=j/39, a=v_lerp(c0,c1,u), b=v_lerp(rL,rR,Math.min(1,Math.max(0,(u-.1)/.8))); const jj=(r()-.5)*14; st+=cr([v_lerp(b,a,.05).map((v,i)=>v+(i?0:jj)),v_lerp(b,a,.55).map((v,i)=>v+(i?0:jj*1.4)),v_add(a,[jj*1.6,10+r()*16])])+' '; }
  for(const [e,rr] of [[EL,rL],[ER,rR]]) if(e.see) for(let j=0;j<10;j++){ const a=crPt(e.E,j/9); st+=cr([v_lerp(a,rr,.9),v_lerp(a,rr,.4),v_add(a,[r()*8,12])])+' '; }
  it.push(['o',cr(th,true),1],['f',cr(th,true),.5,COL.straw,3]);
  if(ER.see) it.push(['f',cr([...ER.E,...ER.bh.slice(1),...hipF[1].slice().reverse().slice(1,-1)],true),.2,K,4]); if(EL.see) it.push(['f',cr([...EL.E,...EL.bh.slice(1),...hipF[0].slice().reverse().slice(1,-1)],true),.06,K,4]);
  it.push(['k',cr(th,true)],['s',st,1.8,ink*.55,'l'],['K'],['s',cr([c0,em,c1]),4,ink,'l'],['s',cr(hipF[0])+' '+cr(hipF[1]),3.6,ink,'l'],['s',cr([rL,rM,rR]),7,ink,'n']);
  for(const e of [EL,ER]) if(e.see) it.push(['s',cr(e.E),4,ink,'l'],['s',cr(e.bh),3,ink*.8,'l']);
  it.push(['s',[.25,.55,.85].map(f=>{ const p=v_lerp(rL,rR,f); return cr([p,v_add(p,[0,26])]); }).join(' '),4,ink*.8,'i']);
  // a fence of posts either side of the cottage
  if(o.fence){ let f=''; for(let x=xL-160;x<xL-20;x+=22) f+=cr([[x,10],[x+2,-90]])+' '; for(let x=xR+70;x<xR+230;x+=22) f+=cr([[x,10],[x+2,-90]])+' '; it.push(['s',f,2.4,ink*.75,'i'],['s',cr([[xL-170,-30],[xL-20,-34]])+' '+cr([[xR+60,-30],[xR+240,-34]]),2,ink*.7,'i']); }
  return it; }
// the town wall in perspective: the end turned to the eye, the walk on top seen from above, the gate tower set back on the walk, then
// the front with its courses, gate and parapet. Depth: 240 units (a rampart a little less thick than it is high)
function wallItemsP(o){ const ink=.88, L=o.len||1300, H=o.h||280, gx=o.gx??0, it=[];
  const cam=Object.assign({D:240},o.cam), B=(p,d)=>pB(cam,p,d), a=-L/2, b=L/2, face=[[a,0],[b,0],[b,-H],[a,-H]];
  for(const X of [a,b]) if(X<0?cam.vx<X:cam.vx>X){ const Q=[[X,0],B([X,0],1),B([X,-H],1),B([X,-H],.1),B([X,-H-30],.1),[X,-H-30]]; let c='';
    for(let y=-28;y>-H;y-=28){ c+=cr([B([X,y],0),B([X,y],1)])+' '; const off=(Math.round(-y/28)%2)*.15; for(let d=off;d<1;d+=.3) c+=cr([B([X,y],d),B([X,y+28],d)])+' '; }
    it.push(['o',poly(Q),1],['f',poly(Q),X>0?.42:.28,COL.grey,3],['k',poly(Q)],['s',c,1.2,ink*.35,'i',1],['K'],['s',cr(sharpPts(Q)),3,ink,'i']); }
  if(cam.vy<-H){ const T=[[a,-H],[b,-H],B([b,-H],1),B([a,-H],1)]; it.push(['o',poly(T),1],['f',poly(T),.18,COL.grey,3],['s',cr(sharpPts([T[3],T[2]])),2,ink*.6,'i']); }
  if(o.tower!==false){ const s=.62, dx=gx-20, dy=-H; it.push(...xf(hallItemsP({w:300,bays:3,colH:150,plat:20,roofH:150,ov:90,up:50,steps:false,rail:1,cam:camSub(cam,s,dx,dy,40)}),s,dx,dy)); }
  it.push(['o',poly(face),1],['f',poly(face),.34,COL.grey,3]);
  let st=''; for(let y=-28;y>-H;y-=28){ st+=cr([[a,y],[b,y]])+' '; const off=(Math.round(-y/28)%2)*35; for(let x=a+off;x<b;x+=70) st+=cr([[x,y],[x,y+28]])+' '; }
  it.push(['k',poly(face)],['s',st,1.2,ink*.35,'i',1],['K']);
  const gw=120, gh=170, arch=[[gx-gw/2,0],[gx-gw/2,-gh+50],[gx-gw/2+10,-gh+18],[gx,-gh],[gx+gw/2-10,-gh+18],[gx+gw/2,-gh+50],[gx+gw/2,0]];
  it.push(['o',cr(arch,true),1],['f',cr(arch,true),.75,K,2],['s',cr(arch),3.6,ink,'i'],['s',cr([[gx-gw/2-14,0],[gx-gw/2-14,-gh+46],[gx,-gh-16],[gx+gw/2+14,-gh+46],[gx+gw/2+14,0]]),2,ink*.6,'i'],
    ['f',cr([[gx-gw/2,0],[gx-gw/2+30,-10],[gx-gw/2+30,-gh+50],[gx-gw/2,-gh+50]],true),.5,WOOD,2]);
  const pp=[[a,-H],[b,-H],[b,-H-30],[a,-H-30]]; let bt=''; for(let x=a;x<b;x+=48) bt+=cr(sharpPts([[x,-H],[x,-H-30],[x+28,-H-30],[x+28,-H]]))+' ';
  if(cam.vy<-H-30) it.push(['o',poly([[a,-H-30],[b,-H-30],B([b,-H-30],.1),B([a,-H-30],.1)]),1],['f',poly([[a,-H-30],[b,-H-30],B([b,-H-30],.1),B([a,-H-30],.1)]),.2,COL.grey,3]);
  it.push(['o',poly(pp),1],['f',poly(pp),.3,COL.grey,3],['s',bt,2.2,ink*.8,'i'],['s',cr([[a,0],[b,0]])+' '+cr([[a,0],[a,-H-30]])+' '+cr([[b,0],[b,-H-30]])+' '+cr([[a,-H],[b,-H]]),3,ink,'i']);
  return it; }
// draw a list of figure items at once (compiled here, not kept)
function drawItems(g,items,x,y,h){ FIG.__items={a:figCompile(items)}; figDraw(g,'__items',x,y,h,1,{a:'a',paint:true}); delete FIG.__items; }
// a building sprite: its figure items made for this placement through the scene's camera; far off, paler
function bldSprite(g,s,o,env,make,ox,h){ const C=perspCam(s,o,env); drawItems(g,make(figCam(C,ox,h)),ox,0,h);
  farVeil(g,C,-s*3,-s*3,s*6,s*4); }
// a point of a figure's model in perspective: x right, y down (figure units), z into the picture; cam as for pB
function pz(cam,x,y,z){ const m=cam.f/(cam.f+cam.z0+z); return [cam.vx+(x-cam.vx)*m,cam.vy+(y-cam.vy)*m]; }
// a pagoda of seven storeys, each smaller, upturned eaves, finial (o.cam: in perspective)
function pagodaItems(o={}){ if(o.cam) return pagodaItemsP(o); const ink=.88, it=[]; let y=0, w=170;
  it.push(['o',cr([[-220,0],[220,0],[220,-50],[-220,-50]].map(p=>[...p,1]),true),1],['f',cr([[-220,0],[220,0],[220,-50],[-220,-50]].map(p=>[...p,1]),true),.3,COL.grey,3],['s',cr([[-220,0],[220,0],[220,-50],[-220,-50],[-220,0]].map(p=>[...p,1])),2.6,ink*.8,'i']); y=-50;
  for(let k=0;k<7;k++){ const h=k===0?170:110-k*6, body=[[-w,y],[w,y],[w*.97,y-h],[-w*.97,y-h]];
    it.push(['o',cr(body.map(p=>[...p,1]),true),1],['f',cr(body.map(p=>[...p,1]),true),.22,COL.ochre,3],['s',cr([[-w,y],[-w*.97,y-h]])+' '+cr([[w,y],[w*.97,y-h]]),2.6,ink,'i'],
      ['f',cr([[-24,y],[24,y],[24,y-h*.6],[0,y-h*.72],[-24,y-h*.6]],true),.6,K,2]);
    const ey=y-h, ov=60, up=34, e=[[-w-ov,ey-up],[-w*.5,ey+2],[0,ey+6],[w*.5,ey+2],[w+ov,ey-up]], rf=[...e,[w*.82,ey-40],[-w*.82,ey-40]];
    it.push(['o',cr(rf,true),1],['f',cr(rf,true),.55,ROOF,3],['s',cr(e),4,ink,'n'],['s',cr([[-w*.82,ey-40],[w*.82,ey-40]]),2.4,ink*.7,'i']);
    y=ey-40; w*=.86; }
  it.push(['s',cr([[0,y],[0,y-160]]),5,ink,'n']); for(let k=0;k<5;k++){ const yy=y-30-k*22, rw=26-k*3; it.push(['s',cr([[-rw,yy],[rw,yy]]),3,ink*.8,'i']); }
  return it; }
defFig('pagoda2',{a:pagodaItems()});
// the pagoda in perspective. Square in plan, every storey centred on one upright axis: the base is 440 deep, so the axis stands 220 behind
// its front, and each storey's front stands back from the base's front by the difference of their half-widths (the walls also lean in a
// little). The front elevation is the old one, each storey drawn at its own small depth. Round the foot of each storey above, a skirt roof:
// its eave square overhangs the wall by 60 all round, corners lifted, its slopes rising 40 to a square just inside the next storey; the top
// storey has a low pyramid cap under the finial. Drawn from the bottom up: the base (the end turned to the eye, its top when the eye is
// above it, the front); for each storey the eave's underside when the eye is below it, the walls (the side turned to the eye, then the
// front, each with its door), then the roof slopes turned to the eye (back, sides, front). When the eye is so far below a roof that its
// front slope is turned away, the roof hides the foot of the storey above: that storey is drawn first and the roof after it.
function pagodaItemsP(o){ const ink=.88, cam=o.cam, it=[], zc=220, ez=-cam.f-cam.z0;
  const S=a=>a.map(p=>[...pz(cam,p[0],p[1],p[2]),1]), Sm=a=>a.map(p=>pz(cam,p[0],p[1],p[2])), sees=(p,n)=>(cam.vx-p[0])*n[0]+(cam.vy-p[1])*n[1]+(ez-p[2])*n[2]>0;
  const Se=E=>E.map((p,i)=>i===0||i===E.length-1?[...pz(cam,p[0],p[1],p[2]),1]:pz(cam,p[0],p[1],p[2])); // an eave: its corners sharp, its sag smooth
  for(const X of [-220,220]) if(X<0?cam.vx<X:cam.vx>X){ const Q=[[X,0,0],[X,0,440],[X,-50,440],[X,-50,0]]; it.push(['o',cr(S(Q),true),1],['f',cr(S(Q),true),X>0?.42:.26,COL.grey,3],['s',cr(S(Q.slice(0,3))),2.4,ink*.7,'i']); }
  if(cam.vy<-50){ const T=[[-220,-50,0],[220,-50,0],[220,-50,440],[-220,-50,440]]; it.push(['o',cr(S(T),true),1],['f',cr(S(T),true),.16,COL.grey,3],['s',cr(S([T[3],T[2]])),1.8,ink*.55,'i']); }
  const B0=[[-220,0,0],[220,0,0],[220,-50,0],[-220,-50,0]]; it.push(['o',cr(S(B0),true),1],['f',cr(S(B0),true),.3,COL.grey,3],['s',cr(S([...B0,B0[0]])),2.6,ink*.8,'i']);
  let y=-50, w=170, pend=null;
  for(let k=0;k<7;k++){ const h=k===0?170:110-k*6, wt=w*.97, ey=y-h, up=34, A=w+60, T=w*.82, yt=ey-40, top=k===6;
    const hw=yy=>lerp(w,wt,(y-yy)/h); // the wall's half-width (and half-depth) at height yy
    // the eave's underside, seen from below: the whole eave square (the walls are drawn over its middle)
    const eF=[[-A,ey-up,zc-A],[-w*.5,ey+2,zc-A],[0,ey+6,zc-A],[w*.5,ey+2,zc-A],[A,ey-up,zc-A]], eR=[[A,ey-up,zc-A],[A,ey+2,zc-w*.5],[A,ey+6,zc],[A,ey+2,zc+w*.5],[A,ey-up,zc+A]];
    const eB=eF.map(p=>[-p[0],p[1],2*zc-p[2]]), eL=eR.map(p=>[-p[0],p[1],2*zc-p[2]]);
    if(cam.vy>ey){ const U=[...Se(eF),...Se(eR).slice(1),...Se(eB).slice(1),...Se(eL).slice(1,-1)]; it.push(['o',cr(U,true),1],['f',cr(U,true),.5,[60,46,40],2]); }
    // the walls: the side turned to the eye with its door, then the front with its door
    const door=sg=>sg?[[24,y],[-24,y],[-24,y-h*.6],[0,y-h*.72],[24,y-h*.6]].map(([d,yy])=>[sg*hw(yy),yy,zc+sg*d]):[[-24,y],[24,y],[24,y-h*.6],[0,y-h*.72],[-24,y-h*.6]].map(([x,yy])=>[x,yy,zc-hw(yy)]);
    for(const sg of [-1,1]) if(sees([sg*w,y,zc],[sg*h,-(w-wt),0])){ const Q=[[sg*w,y,zc-w],[sg*w,y,zc+w],[sg*wt,ey,zc+wt],[sg*wt,ey,zc-wt]];
      it.push(['o',cr(S(Q),true),1],['f',cr(S(Q),true),.22,COL.ochre,3],['f',cr(S(Q),true),sg>0?.12:.05,K,3],['s',cr(S([Q[1],Q[2]])),2.2,ink*.8,'i'],['f',cr(Sm(door(sg)),true),.6,K,2]); }
    const body=[[-w,y,zc-w],[w,y,zc-w],[wt,ey,zc-wt],[-wt,ey,zc-wt]];
    it.push(['o',cr(S(body),true),1],['f',cr(S(body),true),.22,COL.ochre,3],['s',cr(S([body[0],body[3]]))+' '+cr(S([body[1],body[2]])),2.6,ink,'i'],['f',cr(Sm(door(0)),true),.6,K,2]);
    if(pend){ it.push(...pend); pend=null; }
    // the roof: each slope from its eave up to the square at yt, drawn when turned to the eye (the cap: on up to its apex)
    const R=[], rs=40, run=A-T, sq=[[-T,yt,zc-T],[T,yt,zc-T],[T,yt,zc+T],[-T,yt,zc+T]], ap=[0,yt-24,zc];
    // (each slope cut sharp at its corners, so the slopes meet along their hips)
    const slope=(E,a,b,n,p,al,dk)=>{ if(!sees(p,n)) return; const Q=cr([...Se(E),...S([a,b])],true); R.push(['o',Q,1],['f',Q,al,ROOF,3]); if(dk) R.push(['f',Q,dk,K,3]); R.push(['s',cr(Se(E)),4,ink,'n']); };
    slope(eB,sq[3],sq[2],[0,-run,rs],[0,ey,zc+A],.41,.06); slope(eL,sq[0],sq[3],[-rs,-run,0],[-A,ey,zc],.41,0); slope(eR,sq[2],sq[1],[rs,-run,0],[A,ey,zc],.55,.1);
    const frontSeen=sees([0,ey,zc-A],[0,-run,-rs]); slope(eF,sq[1],sq[0],[0,-run,-rs],[0,ey,zc-A],.55,0);
    if(frontSeen) R.push(['s',cr(S([sq[0],sq[1]])),2.4,ink*.7,'i']);
    for(const c of [[-A,ey-up,zc-A],[A,ey-up,zc-A],[A,ey-up,zc+A],[-A,ey-up,zc+A]]){ const sx=Math.sign(c[0]), sz=Math.sign(c[2]-zc), q=[sx*T,yt,zc+sz*T];
      if(sees([c[0],ey,zc],[sx*rs,-run,0])||sees([0,ey,c[2]],[0,-run,sz*rs])) R.push(['s',cr(Sm([c,q])),2.4,ink*.8,'l']); }
    if(top) for(const [i,j,n] of [[3,2,[0,-T,24]],[0,3,[-24,-T,0]],[2,1,[24,-T,0]],[1,0,[0,-T,-24]]]) if(sees([0,yt,zc],n)){ const Q=[sq[i],sq[j],ap]; R.push(['o',cr(S(Q),true),1],['f',cr(S(Q),true),n[0]>0?.65:.55,ROOF,3],['s',cr(S([sq[i],ap,sq[j]])),2,ink*.8,'l']); }
    if(frontSeen) it.push(...R); else pend=R;
    y=yt; w*=.86; }
  // the finial: a pole on the axis, rings round it
  it.push(['s',cr(Sm([[0,y-24,zc],[0,y-160,zc]])),5,ink,'n']); for(let k=0;k<5;k++){ const yy=y-30-k*22, rw=26-k*3; it.push(['s',cr(Sm([[-rw,yy,zc],[rw,yy,zc]])),3,ink*.8,'i']); }
  if(pend) it.push(...pend);
  return it; }
// wire into the scenes: the old hall and hut painters and the building sprites now draw these
function inkHall(g,x,y,s){ figDraw(g,'hall2',x-s*.08,y,s*1.25,1,{paint:true}); }
function inkHut(g,x,y,s,seed=3){ figDraw(g,'hut2',x-s*.06,y,s*1.3,1,{a:['a','b','c'][seed%3],paint:true}); }
// the building sprites, in perspective: made for each placement (the same drawings as pav2, tower2, temple2, hut2, wall2, at the same
// anchors and scales; those figures stay for the old oblique view)
SPRITES.pav=[1.8,1.2,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>hallItems({w:300,bays:1,colH:260,plat:44,roofH:200,ov:120,up:100,rail:1,steps:false,colC:COL.sienna,cam}),-s*.06,s*1.3)];
// the tower's upper hall stands on the lower one's roof, centred in its depth: (1-.82)/2 of the lower hall's depth (380*1.82/2) back
SPRITES.tower=[1.8,1.6,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>[...hallItems({w:380,bays:3,colH:260,plat:60,roofH:150,ov:90,up:40,chiwen:false,cam}),...xf(hallItems({w:380,bays:3,colH:240,plat:40,roofH:220,ov:110,up:64,rail:1,steps:false,cam:camSub(cam,.82,40,-500,.09*380*1.82*.5)}),.82,40,-500)],-s*.06,s*1.25)];
SPRITES.temple=[2.1,1.3,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>hallItems({w:480,bays:5,colH:300,plat:110,roofH:220,ov:140,up:90,cam}),-s*.08,s*1.25)];
SPRITES.hut=[1.5,.9,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>hutItems(Object.assign([{},{w:280,seed:7,fence:1},{w:300,wh:180,rh:150,seed:11}][(o.seed||3)%3],{cam})),-s*.06,s*1.3)];
SPRITES.wall=[2.9,1.25,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>wallItems(Object.assign([{},{gx:-260},{tower:false}][(o.seed||4)%3],{cam})),0,s*1.95)];
SPRITES.pagoda=[1.4,1.3,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>pagodaItems({cam}),0,s*.95)];

// ===== sites: each mountain temple composed for its poem, set into its own rock, with stairs, terraces and walls
// coordinates: 1000 units = sprite height; x from -1250 to 1250; ground (foot of the rock) at y=0
const UNIT={
  hall:o=>hallItems(Object.assign({w:420,bays:3,colH:280,plat:50,roofH:190},o)),
  main:o=>hallItems(Object.assign({w:460,bays:5,colH:300,plat:80,roofH:180,double:1,ov:140,up:100},o)),
  side:o=>hallItems(Object.assign({w:340,bays:3,colH:220,plat:30,roofH:150,roof:'gable',plain:1,steps:false,colC:COL.sienna},o)),
  gate:o=>hallItems(Object.assign({w:260,bays:3,colH:230,plat:40,roofH:150,door:1,plain:1,ov:90,up:60},o)),
  pav:o=>hallItems(Object.assign({w:200,bays:1,colH:230,plat:40,roofH:230,roof:'pyr',rail:1,steps:false,ov:110,up:90,colC:COL.sienna},o)),
  stilt:o=>hallItems(Object.assign({w:340,bays:3,colH:230,plat:20,roofH:180,rail:1,steps:false,stilt:300,ov:140,up:120},o)),
  // (with a camera the upper hall is centred in the lower one's depth: (1-.84)/2 of 300*1.82/2 back)
  tower:o=>[...hallItems(Object.assign({w:300,bays:3,colH:230,plat:50,roofH:120,ov:90,up:40,chiwen:false},o)),...xf(hallItems({w:300,bays:3,colH:200,plat:30,roofH:200,ov:110,up:90,rail:1,steps:false,roof:o.roof2,cam:o.cam?camSub(o.cam,.84,30,-430,.08*300*1.82*.5):undefined}),.84,30,-430)],
  pagoda:o=>pagodaItems(o),
  shrine:o=>hallItems(Object.assign({w:180,bays:1,colH:170,plat:40,roofH:130,roof:'gable',plain:1,steps:false,ov:70,up:30},o)),
};
// the rock mass under the buildings: top outline given left to right; sides and foot ragged; axe-cut texture, moss dots
function siteRock(top0,o={}){ const ink=.85, r=mulberry(o.seed||5), it=[];
  // roughen the outline between the given footing points, so ridges break into small crags
  const top=[top0[0]]; for(let i=1;i<top0.length;i++){ const a=top0[i-1], b=top0[i], d=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(d/90)), flat=Math.abs(b[1]-a[1])<15;
    for(let k=1;k<n;k++){ const u=k/n; top.push([lerp(a[0],b[0],u)+(r()-.5)*20,lerp(a[1],b[1],u)+(flat?0:(r()-.5)*44)]); } top.push(b); }
  const L=top[0], R=top[top.length-1], fy=o.foot??0;
  const right=[[R[0]+40,lerp(R[1],fy,.4)],[R[0]+90,lerp(R[1],fy,.75)],[R[0]+60,fy]], left=[[L[0]-60,fy],[L[0]-90,lerp(L[1],fy,.7)],[L[0]-30,lerp(L[1],fy,.35)]];
  const bot=[]; for(let k=0;k<=8;k++) bot.push([lerp(R[0]+60,L[0]-60,k/8),fy+(r()-.5)*30]);
  const shape=[...top,...right,...bot.slice(1,-1),...left];
  it.push(['o',cr(shape,true),1],['f',cr(shape,true),.26,o.col||[150,140,118],6]);
  // shadowed faces: soft dark washes falling down from the right side of each crag
  for(let i=2;i<top.length-1;i+=2){ const p=top[i]; if(r()<.35) continue; const w=30+r()*60, h=Math.min(600,(fy-p[1])*(.4+r()*.5)); it.push(['f',cr(blob(p[0]+w*.4,p[1]+h*.5,w,h*.5,i+3,.3,10),true),.06+r()*.06,K,18]); }
  it.push(['f',cr([[L[0]-60,fy],[R[0]+60,fy],[R[0]+60,fy-120],[L[0]-60,fy-160]],true),.35,P2,14]);
  // hemp-fibre strokes: long, slightly curved, combed down the slopes in loose bundles; axe-cut strokes on the steep faces
  let hemp='', axe=''; const tp=crPts(top,6);
  for(let k=0;k<(o.n||70);k++){ const i=Math.floor(r()*tp.length), p=tp[i], q=tp[Math.min(tp.length-1,i+1)], slope=Math.atan2(q[1]-p[1],q[0]-p[0]), steep=Math.abs(slope)>.7, x=p[0]+(r()-.5)*40, y=p[1]+14+r()*Math.min(380,(fy-p[1])*.6), l=60+r()*150;
    if(steep){ axe+=cr([[x,y],[x-l*.25,y+l*.5],[x-l*.3,y+l*.85]])+' '; } else for(let j=0;j<3;j++){ const ox=(j-1)*14; hemp+=cr([[x+ox,y+j*8],[x+ox-l*.2,y+l*.5],[x+ox-l*.15,y+l]])+' '; } }
  it.push(['s',hemp,1.6,ink*.42,'l',1],['s',axe,3,ink*.6,'l',1]);
  let cracks=''; for(let k=0;k<10;k++){ const p=tp[Math.floor(r()*tp.length)], x=p[0]+(r()-.5)*60; cracks+=cr([[x,p[1]+30],[x+(r()-.5)*40,p[1]+120+r()*120],[x+(r()-.5)*60,p[1]+260+r()*160]])+' '; } it.push(['s',cracks,2.6,ink*.55,'l']);
  it.push(['s',cr(top),4.6,ink,'n'],['s',cr([R,...right.slice(0,2)]),4,ink,'l'],['s',cr([...left.slice(1),L]),4,ink,'l']);
  // moss dots in clusters along the crests; small shrubs as wet dabs
  let moss=''; for(let k=0;k<(o.moss||28);k++){ const p=tp[Math.floor(r()*tp.length)]; for(let j=0;j<3;j++) moss+=cr(blob(p[0]+(r()-.5)*40,p[1]+2+r()*14,4+r()*6,3+r()*4,k*3+j,.35,6),true)+' '; } it.push(['f',moss,.88,K,1]);
  for(let k=0;k<(o.shrubs||6);k++){ const p=tp[Math.floor(r()*tp.length)]; it.push(['f',cr(blob(p[0],p[1]-6,26+r()*20,14+r()*8,k+40,.3,9),true),.45,MALA,4],['f',cr(blob(p[0]+6,p[1]-4,14,8,k+60,.3,8),true),.6,K,2]); }
  return it; }
// a pine: a leaning trunk with scaly bark, a few crooked boughs, needle clusters as wheels of short strokes over a dark wash
function pineItems(x,y,h,seed,lean=0){ const ink=.88, r=mulberry(seed), it=[], top=[x+lean*h*.4,y-h], mid=[x+lean*h*.1+(r()-.5)*h*.1,y-h*.5];
  const T=[[x,y],mid,[top[0],top[1]+h*.12],top];
  it.push(['o',ribbon(T,h*.07,h*.025,5),1],['f',ribbon(T,h*.07,h*.025,5),.5,WOOD,3],['s',ribbon(T,h*.07,h*.025,5),2.6,ink,'l']);
  let bark=''; const tp=crPts(T,5); for(let k=2;k<tp.length-2;k+=2){ const p=tp[k], w=h*.03; bark+=cr([[p[0]-w,p[1]],[p[0],p[1]+w*.6],[p[0]+w,p[1]]])+' '; } it.push(['s',bark,1.4,ink*.6,'l',1]);
  const tufts=[]; for(let k=0;k<5;k++){ const f=.38+k*.15, base=tp[Math.round(f*(tp.length-1))], side=k%2?1:-1, len=h*(.3-k*.04), tip=[base[0]+side*len,base[1]-len*.15+r()*len*.1]; it.push(['s',cr([base,[lerp(base[0],tip[0],.5),base[1]-len*.12],tip]),2.6,ink,'n']); tufts.push(tip); }
  tufts.push(top);
  for(const [k,c] of tufts.entries()){ const rx=h*(.12+r()*.05), ry=h*.05; it.push(['f',cr(blob(c[0],c[1]-ry*.2,rx,ry,seed+k,.2,10),true),.55,[60,84,66],4]);
    let nd=''; for(let j=0;j<11;j++){ const a=Math.PI*(1.05+j/10*.9); nd+=cr([[c[0],c[1]+ry*.2],[c[0]+Math.cos(a)*rx,c[1]+ry*.2+Math.sin(a)*ry*1.6]])+' '; } it.push(['s',nd,1.4,ink*.85,'i']); }
  return it; }
// a stone stair from a (bottom) to b (top), with low parapets
function stairItems(a,b,w){ const ink=.85, n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/26)), w2=w*.8, it=[];
  const L=[a,b], Rr=[[a[0]+w,a[1]],[b[0]+w2,b[1]]], sh=[a,[a[0]+w,a[1]],[b[0]+w2,b[1]],b];
  it.push(['o',poly(sh),1],['f',poly(sh),.35,COL.grey,3]);
  let st=''; for(let k=1;k<n;k++){ const u=k/n, p=v_lerp(a,b,u), ww=w+(w2-w)*u; st+=cr([p,[p[0]+ww,p[1]]])+' '; } it.push(['s',st,1.6,ink*.65,'i']);
  it.push(['s',cr(L)+' '+cr(Rr),3,ink,'i'],['s',cr(L.map(p=>[p[0]-6,p[1]-24]))+' '+cr(Rr.map(p=>[p[0]+6,p[1]-24])),2,ink*.7,'i']);
  return it; }
// a retaining wall of squared stone under a terrace
function terraceItems(x0,x1,y,h,DV){ if(!DV&&TCAM) return terraceItemsP(x0,x1,y,h,Object.assign({D:Math.max(80,(x1-x0)*.3)},TCAM)); DV=DV||[60,-24]; const ink=.85, f=[[x0,y+h],[x1,y+h],[x1,y],[x0,y]], t=[[x0,y],[x1,y],[x1+DV[0],y+DV[1]],[x0+DV[0],y+DV[1]]], it=[];
  it.push(['o',poly([...f.slice(0,3),t[2],t[3],f[3]]),1],['f',poly(f),.4,COL.grey,3],['f',poly(t),.2,COL.grey,3]);
  let c=''; for(let yy=y+24;yy<y+h;yy+=24){ c+=cr([[x0,yy],[x1,yy]])+' '; const off=Math.round((yy-y)/24)%2*30; for(let x=x0+off;x<x1;x+=60) c+=cr([[x,yy-24],[x,yy]])+' '; }
  it.push(['k',poly(f)],['s',c,1.1,ink*.35,'i',1],['K'],['s',cr([...f,f[0]].map(p=>[...p,1]))+' '+cr([t[3],t[2],[x1,y]].map(p=>[...p,1])),2.6,ink,'i']);
  return it; }
// a compound wall with tiled coping following points P
function cwallItems(P,h=90){ const ink=.85, top=P.map(p=>[p[0],p[1]-h]), it=[];
  it.push(['o',cr([...P,...top.slice().reverse()].map(p=>[...p,1]),true),1],['f',cr([...P,...top.slice().reverse()].map(p=>[...p,1]),true),.55,PAPERW,2],['f',cr([...P,...top.slice().reverse()].map(p=>[...p,1]),true),.25,COL.verm,3]);
  const cop=[...top.map(p=>[p[0]-6,p[1]+10]),...top.slice().reverse().map(p=>[p[0]+6,p[1]-22])]; it.push(['f',cr(cop.map(p=>[...p,1]),true),.6,ROOF,2]);
  let tk=''; for(let k=0;k<top.length-1;k++){ const a=top[k], b=top[k+1], n=Math.max(1,Math.round(Math.abs(b[0]-a[0])/20)); for(let j=0;j<n;j++){ const p=v_lerp(a,b,j/n); tk+=cr([[p[0],p[1]+8],[p[0]+4,p[1]-20]])+' '; } }
  it.push(['s',tk,1.2,ink*.5,'i',1],['s',cr(top.map(p=>[p[0],p[1]+10]))+' '+cr(top.map(p=>[p[0],p[1]-22])),2.6,ink,'i'],['s',cr(P),2.2,ink*.7,'i']);
  return it; }
// ===== the sites in perspective (siteItems with a camera P, made by siteSprite for one placement in a scene). A site is a composition on
// one rock; every part keeps its place on the picture, and its own front is its front plane: a unit's foot, a terrace's face, a wall's
// line, a step's edge. A part higher on the rock is farther: it is drawn earlier (the parts are sorted by height, as before). Through the
// site's camera (the scene's: the eye at the horizon over the middle of the picture, the lens the picture's width; here in site units,
// 1000 = the site's height) each part's depth runs back toward the one vanishing point: each unit is built in perspective in its own frame
// (camSub), a terrace shows its top when the eye is above it and its end when the eye is beyond it, a compound wall the top of its coping
// and its end, the steps of a stair their treads when the eye is above them. The rock, the ledges and the trees are drawn as before.
let TCAM=null; // the camera of the unit being built: a terrace inside a unit (UNIT.ruin) is drawn through it
const UDEPTH={hall:420*.91,main:460*.91,side:340*.91,gate:260*.91,pav:200*.91,stilt:340*.91,tower:300*.91,shrine:180*.91,hut:300*1.2,pagoda:440,ruin:300};
// the units standing on a terrace (their foot within 40 of its top, inside its ends); its depth: three tenths of its width, and enough for the
// deepest of them
const onTerr=(sp,t)=>(sp.units||[]).filter(u=>Math.abs(u.y-t[2])<40&&u.x>=t[0]&&u.x<=t[1]);
function terrDepth(sp,t){ let D=Math.max(80,(t[1]-t[0])*.3); for(const u of onTerr(sp,t)) D=Math.max(D,(UDEPTH[u.t]||300)*u.s+30); return D; }
// a retaining wall of squared stone under a terrace, in perspective: the end turned to the eye, the top when the eye is above it, the face
function terraceItemsP(x0,x1,y,h,cam){ const ink=.85, B=(p,d)=>pB(cam,p,d), f=[[x0,y+h],[x1,y+h],[x1,y],[x0,y]], it=[];
  for(const X of [x0,x1]) if(X===x0?cam.vx<x0:cam.vx>x1){ const Q=[[X,y+h],B([X,y+h],1),B([X,y],1),[X,y]]; it.push(['o',poly(Q),1],['f',poly(Q),X===x1?.5:.3,COL.grey,3],['s',cr(sharpPts(Q.slice(1))),2,ink*.8,'i']); }
  if(cam.vy<y){ const t=[[x0,y],[x1,y],B([x1,y],1),B([x0,y],1)]; it.push(['o',poly(t),1],['f',poly(t),.2,COL.grey,3],['s',cr(sharpPts([t[3],t[2]])),2,ink*.6,'i']); }
  it.push(['o',poly(f),1],['f',poly(f),.4,COL.grey,3]);
  let c=''; for(let yy=y+24;yy<y+h;yy+=24){ c+=cr([[x0,yy],[x1,yy]])+' '; const off=Math.round((yy-y)/24)%2*30; for(let x=x0+off;x<x1;x+=60) c+=cr([[x,yy-24],[x,yy]])+' '; }
  it.push(['k',poly(f)],['s',c,1.1,ink*.35,'i',1],['K'],['s',cr(sharpPts([...f,f[0]])),2.6,ink,'i']);
  return it; }
// a stair in perspective: as before, and each tread, seen from above, runs back from its edge toward the vanishing point (in the light)
function stairItemsP(a,b,w,cam){ const ink=.85, n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/26)), w2=w*.8, it=[], C=Object.assign({},cam,{D:Math.min(18,Math.abs(a[1]-b[1])/n*.8)});
  const L=[a,b], Rr=[[a[0]+w,a[1]],[b[0]+w2,b[1]]], sh=[a,[a[0]+w,a[1]],[b[0]+w2,b[1]],b];
  it.push(['o',poly(sh),1],['f',poly(sh),.35,COL.grey,3]);
  let st=''; for(let k=1;k<n;k++){ const u=k/n, p=v_lerp(a,b,u), q=[p[0]+w+(w2-w)*u,p[1]]; st+=cr([p,q])+' '; if(C.vy<p[1]) it.push(['f',poly([p,q,pB(C,q,1),pB(C,p,1)]),.5,PAPERW,1]); }
  it.push(['s',st,1.6,ink*.65,'i'],['s',cr(L)+' '+cr(Rr),3,ink,'i'],['s',cr(L.map(p=>[p[0]-6,p[1]-24]))+' '+cr(Rr.map(p=>[p[0]+6,p[1]-24])),2,ink*.7,'i']);
  return it; }
// a compound wall in perspective: the end turned to the eye (a section of the wall, 26 thick), the wall as before, the coping's top seen from above
function cwallItemsP(P,h,cam){ const ink=.85, C=Object.assign({},cam,{D:26}), it=[], e0=P[0], e1=P[P.length-1];
  for(const [e,sg] of [[e0,-1],[e1,1]]) if(sg<0?C.vx<e[0]:C.vx>e[0]){ const Q=[e,pB(C,e,1),pB(C,[e[0],e[1]-h],1),[e[0],e[1]-h]]; it.push(['o',poly(Q),1],['f',poly(Q),.55,PAPERW,2],['f',poly(Q),.32,COL.verm,3],['s',cr(sharpPts(Q.slice(1))),1.6,ink*.7,'i']); }
  it.push(...cwallItems(P,h));
  const tp=P.map(p=>[p[0],p[1]-h-22]); if(C.vy<Math.max(...tp.map(p=>p[1]))){ const T=[...tp,...tp.map(p=>pB(C,p,1)).reverse()]; it.push(['o',poly(T),1],['f',poly(T),.5,ROOF,2],['s',cr(tp.map(p=>pB(C,p,1))),1.6,ink*.7,'i']); }
  return it; }
// assemble: rock, then everything from the back (higher on the slope) to the front (P: the site's camera, for the sites in perspective)
function siteItems(sp,P){ const it=[]; if(sp.rock) it.push(...siteRock(sp.rock,sp.rockO||{}));
  const parts=[]; for(const lg of sp.ledges||[]) parts.push([lg.k,siteRock(lg.top,Object.assign({foot:lg.foot,n:30,moss:10,shrubs:2},lg.o||{}))]); for(const tr of sp.trees||[]) parts.push([tr[1]+(tr[5]||0),pineItems(...tr)]);
  // (in perspective a terrace's top runs back behind the units on its front edge: it is drawn before every unit that stands on it)
  for(const t of sp.terr||[]) parts.push(P?[Math.min(t[2]-1,...onTerr(sp,t).map(u=>u.y+(u.z||0)-1)),terraceItemsP(t[0],t[1],t[2],t[3],Object.assign({D:terrDepth(sp,t)},P))]:[t[2]-1,terraceItems(...t)]);
  for(const s of sp.stairs||[]) parts.push([Math.min(s[0][1],s[1][1])+(s[3]??0),P?stairItemsP(s[0],s[1],s[2],P):stairItems(s[0],s[1],s[2])]);
  for(const w of sp.walls||[]) parts.push([Math.max(...w.map(p=>p[1]))-1,P?cwallItemsP(w,sp.wallH||55,P):cwallItems(w,sp.wallH||55)]);
  for(const u of sp.units||[]){ let items; if(P){ const cam={vx:(P.vx-u.x)/u.s*(u.flip?-1:1),vy:(P.vy-u.y)/u.s,f:P.f/u.s,z0:0}; TCAM=cam; try{ items=UNIT[u.t](Object.assign({},u.o||{},{cam})); } finally{ TCAM=null; } } else items=UNIT[u.t](u.o||{});
    parts.push([u.y+(u.z||0),u.flip?xf2(items,-u.s,u.s,u.x,u.y):xf(items,u.s,u.x,u.y)]); }
  for(const f of sp.custom||[]) if(P) parts.push(...f(P)); // (a site's own drawings: P => [[height key, items], …], through the site's camera)
  parts.sort((a,b)=>a[0]-b[0]); for(const [,p] of parts) it.push(...p);
  return paintFig(it); }
const SITES={};
function defSite(name,sp){ SITES[name]=sp; defFig('site_'+name,{a:siteItems(sp)}); }
const SITEC=new Map();
// env = {W,H,hz} of the scene: a composed site (defSite) is then built for this placement, in perspective; without it, the old figure
function siteSprite(g,name,x,y,h,dir,env){ const sp=env&&SITES[name], sc=h/1000, P=sp?{vx:(env.W/2-x)/sc*(dir<0?-1:1),vy:(env.hz*env.H-y)/sc,f:env.W/sc,z0:0}:null;
  // a site that must meet the hill behind it names the places (ridgeAt: x's in its own units) and is given the crest's heights there
  // (P.ridge, in its own units): the hill is the scene's, laid out by the picture's width, the site by its height
  if(P&&sp.ridgeAt&&env.L&&env.L.ridge) P.ridge=sp.ridgeAt.map(xu=>Math.round((env.L.ridge(x+xu*sc*(dir<0?-1:1))-y)/sc));
  const id=name+'|'+Math.round(h)+'|'+dir+(P?'|'+[x,y,env.W,env.H,env.hz].map(v=>Math.round(v*100)/100).join(','):'')+(P&&P.ridge?'|r'+P.ridge.join(','):''); let c=SITEC.get(id);
  if(!c){ const fn=P?'site_'+name+'_'+id:'site_'+name; if(P) defFig(fn,{a:siteItems(sp,P)});
    const F=FIG[fn], b=figBounds(fn,F?Object.keys(F)[0]:'a'), w=(b[1]-b[0])*sc, hh=(b[3]-b[2])*sc, ax=(dir<0?b[1]:-b[0])*sc, ay=-b[2]*sc; [c]=mk(Math.max(1,w),Math.max(1,hh)); const cg=c.getContext('2d'); figDraw(cg,fn,ax,ay,h,dir,{paint:true}); c.ax=ax; c.ay=ay;
    if(P){ delete FIG[fn]; FIGB.delete(fn+'|a'); } if(SITEC.size>30) SITEC.delete(SITEC.keys().next().value); SITEC.set(id,c); }
  g.drawImage(c,x-c.ax,y-c.ay,c.cw,c.ch); }
XACT.site=(g,c)=>{ const {o,x,y,H,dir}=c; siteSprite(g,o.v,x,y,H*c.V(o.ss??.5),dir); };
// --- the layouts
// Xiandu Guan: a gate on a lower terrace above the river, a double-eaved hall behind its wall, a two-storey tower on the crag
defSite('xiandu',{rock:[[-1200,-80],[-950,-210],[-760,-330],[-640,-382],[-380,-390],[-260,-470],[-120,-560],[-40,-600],[380,-610],[460,-700],[520,-800],[620,-830],[760,-820],[860,-720],[980,-560],[1100,-380],[1200,-200]],rockO:{seed:15},
  terr:[[-640,-380,-384,90],[-60,390,-604,110]],
  stairs:[[[-900,-150],[-640,-386],70],[[-330,-394],[-110,-600],60],[[430,-640],[560,-822],46]],
  walls:[[[-60,-600],[120,-602],[380,-608]]],
  trees:[[-300,-450,170,151,.2],[440,-660,150,152,-.2,-20],[900,-680,190,153,.3],[-820,-260,140,154,-.2]],
  units:[{t:'gate',x:-520,y:-386,s:.4},{t:'main',x:150,y:-606,s:.46},{t:'tower',x:650,y:-826,s:.34},{t:'pav',x:-1010,y:-196,s:.26}]});
// Muli Guan: a sheer wall; a stilted hall on a shoulder of the cliff, a stair zigzagging up to it, a pavilion and a small hall on top
defSite('muli',{rock:[[-1100,-80],[-980,-500],[-900,-900],[-760,-1080],[-420,-1120],[-160,-1080],[-40,-1000],[60,-760],[120,-420],[200,-140],[320,-40]],rockO:{seed:21,n:110},
  ledges:[{top:[[60,-560],[180,-600],[420,-610],[560,-560],[640,-420],[700,-200],[780,-40]],foot:0,k:-300,o:{seed:22}}],
  stairs:[[[740,-60],[560,-420],38,-400],[[560,-420],[440,-606],38,-400]],
  trees:[[-700,-1094,200,211,.2],[-240,-1090,150,212,-.3],[600,-570,130,213,.4,-260]],
  units:[{t:'stilt',x:250,y:-760,s:.44,z:500,o:{stilt:360}},{t:'pav',x:-560,y:-1112,s:.26},{t:'hall',x:-280,y:-1100,s:.3,z:-20,o:{roof:'gable',plain:1}}]});
// the White Emperor’s shrine: a hill with a ruined wall on its lower slope, a gate, the main hall and a side hall
defSite('baidi',{rock:[[-1200,-60],[-900,-260],[-600,-420],[-300,-500],[0,-540],[400,-520],[700,-440],[950,-300],[1200,-80]],rockO:{seed:24},
  stairs:[[[-700,-370],[-260,-506],56]],
  walls:[[[-1050,-160],[-900,-250],[-800,-300]],[[-640,-390],[-480,-450]]],
  trees:[[-420,-470,180,241,.3],[560,-500,200,242,-.2,-40],[900,-320,160,243,.2]],
  units:[{t:'gate',x:-140,y:-520,s:.32},{t:'main',x:320,y:-534,s:.38,z:-30},{t:'side',x:700,y:-446,s:.28}]});
// the pagoda on the hill at Nanbin, a small shrine at its foot
defSite('qupagoda',{rock:[[-1100,-60],[-800,-220],[-500,-380],[-200,-470],[100,-490],[400,-460],[700,-330],[1000,-150],[1150,-40]],rockO:{seed:18},
  stairs:[[[-760,-240],[-330,-450],50]],
  trees:[[-520,-370,170,181,.2],[480,-450,190,182,-.3],[760,-300,150,183,.1]],
  units:[{t:'pagoda',x:120,y:-490,s:.52},{t:'shrine',x:-250,y:-462,s:.36}]});
// the immortals’ tiered city in the clouds
defSite('xiangong',{terr:[[-800,800,-200,200],[-560,560,-450,250],[-340,340,-700,250]],
  stairs:[[[-90,0],[-80,-198],160,1],[[-60,-200],[-50,-448],120,1]],
  walls:[[[-800,-200],[-300,-202]],[[300,-202],[800,-200]]],
  units:[{t:'gate',x:0,y:-200,s:.36},{t:'main',x:0,y:-452,s:.4},{t:'tower',x:0,y:-702,s:.36}]});
// a palace: a broad terrace with a great central stair, the double-eaved audience hall, side halls
defSite('palace',{terr:[[-950,950,-260,260]],stairs:[[[-130,0],[-110,-258],240,1]],
  units:[{t:'main',x:0,y:-262,s:.62},{t:'side',x:-780,y:-280,s:.3,z:-40},{t:'side',x:740,y:-280,s:.3,z:-40}]});
// the Zhanghua terrace: a high rammed-earth platform with a hall on top
defSite('zhanghua',{terr:[[-520,520,-520,520]],stairs:[[[-70,0],[-60,-518],130,1]],units:[{t:'main',x:0,y:-522,s:.42},{t:'pav',x:-420,y:-524,s:.2,z:-20},{t:'pav',x:420,y:-524,s:.2,z:-20}]});
// a small mountain cloister: gate and hall on a terrace above a stair, pines left to the scene
defSite('cloister',{rock:[[-1000,-60],[-700,-220],[-420,-320],[-200,-330],[300,-340],[520,-300],[800,-160],[1000,-50]],rockO:{seed:31},
  terr:[[-220,310,-330,70]],stairs:[[[-560,-230],[-230,-334],46]],trees:[[-420,-310,170,311,.2],[460,-330,190,312,-.2,-30]],units:[{t:'gate',x:-80,y:-334,s:.3},{t:'hall',x:200,y:-340,s:.34,z:-30,o:{roof:'gable'}}]});

// ===== objects drawn by hand: nothing ruled, nothing compass-round
// an irregular oval (closed point list) and a jittered polyline
function blob(cx,cy,rx,ry,seed,irr=.06,n=12,rot=0){ const r=mulberry(seed), P=[]; for(let k=0;k<n;k++){ const a=k/n*6.283+rot, f=1+(r()-.5)*2*irr; P.push([cx+Math.cos(a)*rx*f,cy+Math.sin(a)*ry*f]); } return P; }
function wob(P,amp,seed){ const r=mulberry(seed); return P.map(p=>[p[0]+(r()-.5)*2*amp,p[1]+(r()-.5)*2*amp,p[2]]); }

// ---- the Celestial Master's jade seal: a squat block with bevelled shoulders and a coiled beast for a knob, a silk cord and tassel
function jadeSealItems(){ const ink=.85, it=[];
  // a squat block with bevelled top edges, seen a little from above
  const fr=wob([[-260,0,1],[-30,6],[200,0,1],[212,-74],[214,-150,1],[-20,-156],[-246,-150,1],[-256,-74]],7,3), sd=wob([[200,0,1],[310,-80,1],[320,-220,1],[214,-150,1]],7,4), tp=wob([[-246,-150,1],[214,-150,1],[320,-220,1],[-130,-226,1]],7,5);
  it.push(['o',cr([fr[0],fr[1],fr[2],sd[1],sd[2],tp[3],fr[6],fr[7]],true),1],['f',cr(fr,true),.55,JADE,3],['f',cr(sd,true),.7,JADE,3],['f',cr(sd,true),.15,K,3],['f',cr(tp,true),.4,JADE,3]);
  it.push(['s',cr([fr[0],fr[1],fr[2],sd[1]]),3.2,ink,'l'],['s',cr([fr[0],fr[7],fr[6],tp[3],tp[2],sd[2],sd[1]])+' '+cr([fr[2],fr[3],fr[4],tp[2]])+' '+cr([fr[4],fr[5],fr[6]]),2.6,ink,'i']);
  let mot=''; const r=mulberry(9); for(let k=0;k<7;k++){ const x=-220+r()*380, y=-130+r()*110; mot+=cr([[x,y],[x+20+r()*30,y+r()*16-8],[x+30+r()*30,y+12]])+' '; }
  it.push(['s',mot,3,.28,'l',1],['s',cr([[-230,-30],[180,-34]]),3,.55,'w',1]);
  // the knob: a crouching chi tiger, back arched over the cord hole, head turned to look behind, tail curled on the top
  const body=wob([[-150,-196],[-140,-276],[-50,-312],[50,-308],[110,-290],[130,-240],[120,-198],[80,-212],[60,-246],[-20,-250],[-90,-240],[-110,-200]],3,7);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.62,JADE,3],['s',cr(body,true),3,ink,'l']);
  const head=wob([[70,-300],[60,-350],[10,-372],[-26,-354],[-20,-320],[20,-300]],3,8);
  it.push(['o',cr(head,true),1],['f',cr(head,true),.64,JADE,3],['s',cr(head,true),3,ink,'l'],['d',cr(blob(4,-346,8,6,3,.1,7),true),.85],['s',cr([[50,-354],[64,-384],[80,-378]]),2.6,ink,'l'],['s',cr([[-24,-340],[-40,-334]]),2,ink,'i']);
  it.push(['s',cr([[-140,-260],[-200,-262],[-230,-226],[-204,-196],[-176,-206]]),3,ink,'l'],['s',cr([[-110,-280],[-90,-256],[-100,-226]])+' '+cr([[90,-280],[100,-246],[92,-210]]),2.2,ink*.7,'l',1],
    ['s',cr([[-120,-290],[-40,-306],[40,-300]]),1.8,.5,'w',1]);
  it.push(['f',cr([[80,-212],[60,-246],[-20,-250],[-90,-240],[-110,-200],[0,-206]],true),.7,K,2]);
  // silk cord through the arch with a red tassel
  it.push(['s',cr([[-30,-226],[40,-200],[160,-140],[250,-60],[280,20]]),3.4,.8,'l'],['f',ribbon([[280,20],[290,90],[282,180]],30,60,4),.7,ZHU,3],['s',locks([[280,30],[288,100],[282,190]],7,40,5,.2),1.6,.6,'l']);
  return it; }
defFig('jadeseal',{a:jadeSealItems()});
// the red impression: ragged edge, six characters reversed out in white, a few gaps where the cinnabar did not take
function sealPrint(g,x,y,s,a,txt='陽平治都功印'){ if(a<=.01) return; g.save(); g.translate(x,y); g.rotate(-.04); g.globalAlpha*=a;
  const P=wob([[-s/2,-s/2+s*.03],[-s/2+s*.03,-s/2],[0,-s/2-s*.01],[s/2-s*.03,-s/2],[s/2,-s/2+s*.03],[s/2+s*.01,0],[s/2,s/2-s*.03],[s/2-s*.03,s/2],[0,s/2+s*.01],[-s/2+s*.03,s/2],[-s/2,s/2-s*.03],[-s/2-s*.01,0]],s*.02,11), path=new Path2D(cr(P,true));
  g.fillStyle=rgba(ZHU,.86); g.fill(path);
  g.fillStyle=rgba(P2,.92); g.font=`${Math.round(s*.36)}px ${BRUSH}`; g.textAlign='center'; g.textBaseline='middle';
  const cols=[[txt[0],txt[1]],[txt[2],txt[3]],[txt[4],txt[5]]]; cols.forEach((c,i)=>c.forEach((ch,j)=>g.fillText(ch,s*(.3-i*.3),s*(-.2+j*.42)))); // read right to left
  const r=mulberry(21); for(let k=0;k<26;k++){ g.fillStyle=rgba(P2,.5+r()*.4); g.beginPath(); const px=(r()-.5)*s*.95, py=(r()-.5)*s*.95, rr=s*(.004+r()*.012); g.ellipse(px,py,rr*1.6,rr,r()*3,0,6.283); g.fill(); }
  g.restore(); }
function sealStamp(g,x,y,s,u){ // the seal comes down, presses, lifts and is set down beside its print
  const printA=u<.4?0:Math.min(1,(u-.4)/.1), down=u<.35?ease(u/.35):1, aside=u<.55?0:ease((u-.55)/.45), hop=Math.sin(Math.PI*aside);
  sealPrint(g,x+s*.1,y+s*.05,s*.85,printA);
  const sx=x-s*.05-aside*s*1.05, sy=y+s*.42-(1-down)*s*1.1-hop*s*.35+aside*s*.08;
  figDraw(g,'jadeseal',sx,sy,s*1.7,1,{paint:true}); }
// ---- a jade pendant set: cord, a carved arc (huang), a pierced disc with cloud scrolls, beads and a tassel
function jadePendItems(){ const ink=.85, it=[];
  it.push(['s',cr([[0,-1000],[4,-760],[0,-640]]),3,.75,'l']);
  const huang=wob([[-260,-700],[-150,-600],[0,-570],[150,-600],[260,-700],[230,-640],[120,-540],[0,-516],[-120,-540],[-230,-640]],5,4);
  it.push(['o',cr(huang,true),1],['f',cr(huang,true),.55,JADE,3],['s',cr(huang,true),3,ink,'l'],['s',cr([[-180,-620],[-90,-566],[0,-550],[90,-566],[180,-620]]),2,ink*.55,'l',1]);
  it.push(['s',cr([[-250,-690],[-240,-560],[-150,-420]])+' '+cr([[250,-690],[240,-560],[150,-420]])+' '+cr([[0,-520],[2,-460]]),2.4,.7,'l']);
  for(const bx of [[-150,-430],[150,-430]]) it.push(['f',cr(blob(bx[0],bx[1],34,28,bx[0]+3),true),.6,ZHU,2],['s',cr(blob(bx[0],bx[1],34,28,bx[0]+3),true),2,ink*.8,'i']);
  const disc=blob(0,-250,220,200,12,.04,14), hole=blob(0,-250,70,62,13,.06,10);
  it.push(['o',cr(disc,true),1],['f',cr(disc,true),.55,JADE,3],['s',cr(disc,true),3,ink,'l'],['f',cr(hole,true),.9,P2,1],['s',cr(hole,true),2.4,ink,'i']);
  let cl=''; for(let k=0;k<6;k++){ const a=k/6*6.283, c=[Math.cos(a)*140,-250+Math.sin(a)*126]; cl+=cr([v_add(c,[-20,8]),v_add(c,[-12,-14]),v_add(c,[10,-12]),v_add(c,[8,6]),v_add(c,[-4,4])])+' '; }
  it.push(['s',cl,1.8,ink*.6,'l',1],['s',cr([[-150,-330],[-60,-400],[40,-410]]),3,.6,'w',1]);
  it.push(['s',cr([[0,-50],[4,40]]),2.4,.7,'l'],['f',ribbon([[0,40],[8,160],[2,300]],30,70,4),.72,ZHU,3],['s',locks([[0,50],[8,170],[2,310]],8,46,6,.2),1.6,.6,'l']);
  return it; }
defFig('jadepend',{a:jadePendItems()});
function jadePend(g,x,y,s,t){ g.save(); g.translate(x,y-s*.6); g.rotate(Math.sin(t*2.2)*.1); figDraw(g,'jadepend',0,s*1.7,s*1.7,1,{paint:true}); g.restore(); }
// ---- a bookcase: thread-bound volumes in blue covers lying in stacks, scroll ends pushed into pigeonholes
function bookcaseItems(){ const ink=.85, it=[], r=mulberry(31);
  const fr=wob([[-560,0,1],[560,0,1],[560,-900,1],[-560,-900,1]],6,2); it.push(['o',cr(fr,true),1],['f',cr(fr,true),.45,WOOD,3],['s',cr(fr.concat([fr[0]])),4,ink,'i']);
  const shelves=[-300,-600]; let sh=''; for(const y of shelves) sh+=cr(wob([[-560,y],[0,y+3],[560,y]],4,y))+' '; it.push(['s',sh,4,ink,'i'],['s',cr([[0,0],[2,-900]]),3.4,ink,'i']);
  const cells=[[-540,-20,-20,-280],[20,-20,540,-280],[-540,-320,-20,-580],[20,-320,540,-580],[-540,-620,-20,-880],[20,-620,540,-880]];
  cells.forEach(([x0,y0,x1,y1],i)=>{ it.push(['f',cr([[x0,y0,1],[x1,y0,1],[x1,y1,1],[x0,y1,1]],true),.5,K,4]);
    if(i%2===0){ let y=y0; while(y>y1+40){ const h=26+r()*14, w=(x1-x0)*(.7+r()*.25), xa=x0+r()*20; const bk=wob([[xa,y,1],[xa+w,y,1],[xa+w,y-h,1],[xa,y-h,1]],2,y);
        it.push(['o',cr(bk,true),1],['f',cr(bk,true),.55,COL.indigo,2],['f',cr([[xa+w*.7,y-3,1],[xa+w*.8,y-3,1],[xa+w*.8,y-h+3,1],[xa+w*.7,y-h+3,1]],true),.8,PAPERW,1],['s',cr(bk.concat([bk[0]])),1.8,ink,'i',1]); y-=h+2; } }
    else { for(let k=0;k<9;k++){ const cx=x0+40+(k%3)*((x1-x0-80)/2), cy=y0-50-Math.floor(k/3)*80+r()*10, e=blob(cx,cy,34,30,k+i*9,.08,9);
        it.push(['o',cr(e,true),1],['f',cr(e,true),.4,PAPERW,2],['s',cr(e,true),2,ink,'i'],['d',cr(blob(cx,cy,9,8,k+i,.1,7),true),.6]); if(k%3===1) it.push(['f',ribbon([[cx,cy+28],[cx+6,cy+70]],10,8,3),.7,ZHU,2]); } } });
  return it; }
defFig('bookcase',{a:bookcaseItems()});
// the bookcase in the room's perspective: the cabinet .38 of its width deep, its top seen when the eye is above it, the end turned to the
// middle; the front (shelves, books, scroll ends) as before. h = its height (as figDraw's), C = a perspCam for it (none: the front alone)
function bookcaseP(g,h,dir,C){ if(C){ const sc=h/1000, vx=C.vx/sc, vy=-C.eh/sc, f=C.f/sc, D=430, Pp=(X,Y,Z)=>{ const m=f/(f+Z); return [(vx+(X-vx)*m)*sc,(vy+(Y-vy)*m)*sc]; };
    const face=(Q,dk)=>{ const p=new Path2D(); Q.forEach((q,j)=>{ const a=Pp(...q); j?p.lineTo(a[0],a[1]):p.moveTo(a[0],a[1]); }); p.closePath(); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(WOOD,.5); g.fill(p); g.fillStyle=rgba(K,dk); g.fill(p); g.strokeStyle=rgba(K,.7); g.lineWidth=Math.max(.8,h*.004); g.stroke(p); };
    const sx=vx>560?560:vx<-560?-560:null; if(sx!=null) face([[sx,0,0],[sx,0,D],[sx,-900,D],[sx,-900,0]],.22);
    if(vy<-900) face([[-560,-900,0],[560,-900,0],[560,-900,D],[-560,-900,D]],.06); }
  figDraw(g,'bookcase',0,0,h,dir,{paint:true}); }
function books(g,s,o,env){ bookcaseP(g,s*.9,1,env&&env.W?perspCam(s,o,env):null); }
// ---- hand scrolls tied with ribbons
function scrollItems(){ const ink=.85, it=[];
  for(const [dx,dy,len,rot,sd] of [[-100,0,700,.06,1],[80,-40,600,-.08,2],[0,-110,650,.02,3]]){
    const L=len/2, c=Math.cos(rot), s=Math.sin(rot), T=(x,y)=>[dx+x*c-y*s,dy+x*s+y*c];
    const body=[T(-L,-34),T(L,-34),T(L,34),T(-L,34)].map(p=>[...p,1]); it.push(['o',cr(body,true),1],['f',cr(body,true),.35,PAPERW,2],['s',cr([body[0],body[1]])+' '+cr([body[3],body[2]]),2.4,ink,'i']);
    for(const ex of [-L,L]){ const e=blob(...T(ex,0),22,40,sd+ex,.08,9,rot); it.push(['o',cr(e,true),1],['f',cr(e,true),.6,WOOD,2],['s',cr(e,true),2.2,ink,'i'],['d',cr(blob(...T(ex,0),7,10,sd,.1,7),true),.7]); }
    it.push(['f',cr([T(-40,-36),T(-14,-36),T(-14,36),T(-40,36)].map(p=>[...p,1]),true),.75,ZHU,2],['s',cr([T(-26,36),T(-40,80),T(-30,110)]),2.4,.8,'l']); }
  return it; }
defFig('scrollset',{a:scrollItems()});
function scrolls(g,s){ figDraw(g,'scrollset',0,0,s*.9,1,{paint:true}); }
// ---- bronze bells on a carved rack, each bell flared with rows of bosses
function bellsItems(){ const ink=.85, it=[];
  const post=(x)=>wob([[x-24,0,1],[x+24,0,1],[x+22,-760,1],[x-22,-760,1]],3,x);
  for(const x of [-480,480]) it.push(['o',cr(post(x),true),1],['f',cr(post(x),true),.55,WOOD,3],['s',cr(post(x).concat([post(x)[0]])),3,ink,'i'],['f',cr(blob(x,-10,70,26,x+1,.1,8),true),.6,K,3]);
  const beam=wob([[-560,-760],[0,-772],[560,-760],[580,-800],[0,-814],[-580,-800]],3,5); it.push(['o',cr(beam,true),1],['f',cr(beam,true),.6,WOOD,3],['s',cr(beam,true),3.4,ink,'i'],
    ['s',cr([[-580,-800],[-640,-850],[-620,-880]])+' '+cr([[580,-800],[640,-850],[620,-880]]),5,ink,'n']);
  [-330,-130,70,270].forEach((x,i)=>{ const sz=1-i*.12, h=360*sz, w=120*sz, top=-740;
    const bell=wob([[x-w*.55,top+40],[x-w*.62,top+h*.5],[x-w*.8,top+h],[x-w*.2,top+h-18],[x+w*.2,top+h-18],[x+w*.8,top+h],[x+w*.62,top+h*.5],[x+w*.55,top+40]],3,x);
    it.push(['s',cr([[x,top-20],[x,top+40]]),4,ink,'i'],['o',cr(bell,true),1],['f',cr(bell,true),.6,BRONZE,3],['s',cr(bell,true),3,ink,'l']);
    let b=''; for(let r_=0;r_<3;r_++) for(let c_=0;c_<3;c_++){ const bx=x-w*.32+c_*w*.32, by=top+80*sz+r_*60*sz; b+=cr(blob(bx,by,9*sz,8*sz,r_*3+c_+i,.15,7),true)+' '; }
    it.push(['s',b,1.6,ink*.7,'i',1],['s',cr([[x-w*.6,top+h*.42],[x,top+h*.45],[x+w*.6,top+h*.42]]),1.8,ink*.6,'i',1]); });
  it.push(['s',cr([[380,-100],[520,-300]]),5,ink,'n'],['f',cr(blob(380,-100,30,24,3,.1,8),true),.7,WOOD,2]);
  return it; }
defFig('bells2',{a:bellsItems()});
function bellRack(g,s){ figDraw(g,'bells2',0,0,s*.95,1,{paint:true}); }
// ---- the war drum on its stand: barrel with studs round the heads, a red band
function drumItems(){ const ink=.85, it=[];
  it.push(['s',cr([[-300,0],[-180,-300]])+' '+cr([[300,0],[180,-300]])+' '+cr([[-60,0],[-40,-260]]),8,ink,'n']);
  const head=blob(0,-520,170,230,4,.03,16), side=wob([[-20,-750],[260,-740],[330,-640],[340,-520],[330,-400],[260,-300],[-20,-290]],4,5);
  it.push(['o',cr(side,true),1],['f',cr(side,true),.6,WOOD,3],['f',cr([[150,-748],[200,-746],[200,-294],[150,-292]],true),.6,ZHU,2],['s',cr(side),3.4,ink,'l']);
  it.push(['o',cr(head,true),1],['f',cr(head,true),.3,PAPERW,3],['s',cr(head,true),3.6,ink,'l']);
  let st=''; for(let k=0;k<18;k++){ const a=k/18*6.283, p=[Math.cos(a)*186,-520+Math.sin(a)*246]; st+=cr(blob(p[0],p[1],9,8,k,.2,6),true)+' '; } it.push(['s',st,1.8,ink*.8,'i',1]);
  it.push(['f',cr(blob(-20,-560,60,80,8,.2,9),true),.12,K,6]);
  return it; }
defFig('drum2',{a:drumItems()});
function drumSet(g,x,y,s,t){ const hit=Math.max(0,Math.sin(t*6)); figDraw(g,'drum2',x,y,s,1,{paint:true});
  const hx=x-s*.02, hy=y-s*.52; stroke(g,[[hx+s*.5,hy-s*.5],[hx+s*.18+hit*s*.05,hy-s*.05-hit*s*.1]],{w:Math.max(1,s*.025),k:.85,h:1,e:1,tp:1,seed:5});
  const rp=(t*6/6.283)%1; for(let k=0;k<3;k++){ const rr=s*(.32+rp*.4+k*.1); stroke(g,[[hx-rr*.9,hy-rr*.45],[hx-rr,hy],[hx-rr*.9,hy+rr*.45]],{w:Math.max(.8,s*.012),k:.4*(1-rp),h:1,e:.3,tp:1,prof:'c',seed:k+2}); } }
// ---- a cooking pot over a hearth of stones, flames licking, steam rising
function potItems(){ const ink=.85, it=[];
  for(const [x,sd] of [[-260,1],[0,2],[250,3]]){ const st=blob(x,-60,110,70,sd,.18,9); it.push(['o',cr(st,true),1],['f',cr(st,true),.45,COL.grey,3],['s',cr(st,true),3,ink,'l']); }
  const pot=wob([[-300,-300],[-320,-380],[-260,-460],[0,-480],[260,-460],[320,-380],[300,-300],[200,-180],[0,-150],[-200,-180]],5,7);
  it.push(['o',cr(pot,true),1],['f',cr(pot,true),.75,K,3],['s',cr(pot,true),3.6,ink,'l'],['s',cr([[-300,-440],[0,-470],[300,-440]]),3,.6,'w',1],
    ['s',cr([[-330,-440],[-380,-470],[-360,-500]])+' '+cr([[330,-440],[380,-470],[360,-500]]),5,ink,'n']);
  const lid=blob(0,-470,250,40,9,.06,12); it.push(['o',cr(lid,true),1],['f',cr(lid,true),.55,WOOD,3],['s',cr(lid,true),3,ink,'i'],['s',cr([[0,-505],[0,-560]]),6,ink,'n']);
  return it; }
defFig('pot2',{a:potItems()});
function cookPot(g,x,y,s,t){ const gl=g.createRadialGradient(x,y-s*.1,0,x,y-s*.1,s*1.3); gl.addColorStop(0,`rgba(244,170,90,${.4+.1*Math.sin(t*6)})`); gl.addColorStop(1,'rgba(244,170,90,0)'); g.fillStyle=gl; g.fillRect(x-s*1.3,y-s*1.4,s*2.6,s*2.6);
  for(let k=0;k<6;k++){ const fx=x+(k-2.5)*s*.09, ph=t*7+k*1.7, hgt=s*(.18+.08*Math.sin(ph)); const P=[[fx-s*.04,y-s*.06],[fx+Math.sin(ph)*s*.03,y-s*.06-hgt*.6],[fx+Math.sin(ph*1.3)*s*.05,y-s*.06-hgt]];
    stroke(g,P,{w:s*.07,k:.65,col:ZHU,h:1,e:.05,tp:1,prof:'l',seed:k}); stroke(g,P.map(p=>[p[0],p[1]+s*.02]),{w:s*.03,k:.55,col:[244,196,112],h:1,e:.05,tp:1,prof:'l',seed:k+9}); }
  figDraw(g,'pot2',x,y-s*.08,s,1,{paint:true}); smoke(g,x,y-s*.6,s*2.6,t); }
// ---- felt tents with door flaps and guy ropes
function tentItems(sd){ const ink=.85, it=[], r=mulberry(sd), DV=[250,-66], A=[0,-640], A2=v_add(A,DV), R=[300,0], R2=v_add(R,DV), Cv=[226,214,186];
  const side=[A,A2,[R2[0]+6,R2[1]],R]; it.push(['o',cr(side.map(p=>[...p,1]),true),1],['f',cr(side.map(p=>[...p,1]),true),.5,[200,186,156],3],['s',cr([A,A2,R2].map(p=>[...p,1])),2.6,ink,'i']);
  let sm=''; for(let k=1;k<4;k++){ const u=k/4; sm+=cr([v_lerp(A,A2,u),v_lerp(R,R2,u)])+' '; } it.push(['s',sm,1.2,ink*.4,'i',1]);
  const front=[[-300,0,1],[-210,-190],[-70,-540],[0,-640,1],[70,-540],[210,-190],[300,0,1]]; it.push(['o',cr(front,true),1],['f',cr(front,true),.6,Cv,3],['s',cr(front),2.8,ink,'i'],['s',cr([[-300,0],[300,0]]),2,ink*.7,'i']);
  const door=[[-80,0,1],[-14,-300],[0,-330,1],[14,-300],[80,0,1]]; it.push(['f',cr(door,true),.85,K,2]);
  const flap=[[-80,0,1],[-14,-300,1],[-170,-40,1]]; it.push(['f',cr(flap,true),.7,[236,226,204],2],['s',cr([...flap,flap[0]]),1.8,ink,'i']);
  it.push(['s',cr([[-150,-330],[-40,-560]])+' '+cr([[150,-330],[40,-560]]),1.2,ink*.4,'i',1]);
  it.push(['s',cr([A,[-520,0]])+' '+cr([A2,[760,-40]])+' '+cr([[-300,0],[-380,30]]),1.2,ink*.6,'i'],['s',cr([[0,-640],[0,-920]]),4,ink,'n']);
  it.push(['f',ribbon([[0,-910],[70,-890+(r()-.5)*10],[150,-900],[210,-880]],34,10,4),.8,COL.verm,1],['s',cr([[0,-910],[70,-890],[150,-900],[210,-880]]),1,ink*.6,'i',1]);
  return paintFig(it); }
defFig('tents2',{a:tentItems()});
function tents(g,s){ figDraw(g,'tents2',0,0,s*.95,1,{paint:true}); }
// ---- paper lanterns, ribbed, with caps and tassels; they glow and sway
function lanternItems(){ const ink=.85, L=wob([[-120,-280],[-200,-180],[-210,-60],[-180,40],[-110,110],[110,110],[180,40],[210,-60],[200,-180],[120,-280]],5,3), it=[];
  it.push(['s',cr([[0,-420],[0,-300]]),2.4,ink,'i'],['o',cr(L,true),1],['f',cr(L,true),.72,ZHU,3],['f',cr(blob(-40,-90,90,140,4,.1,10),true),.4,[250,214,150],6],['s',cr(L,true),2.8,ink,'l']);
  let rb=''; for(const f of [-.55,-.2,.2,.55]) rb+=cr([[f*230,-270],[f*300,-90],[f*240,100]])+' '; it.push(['s',rb,1.6,ink*.6,'l',1]);
  it.push(['f',cr(wob([[-120,-320,1],[120,-320,1],[120,-280,1],[-120,-280,1]],3,5),true),.8,K,2],['f',cr(wob([[-110,100,1],[110,100,1],[110,140,1],[-110,140,1]],3,6),true),.8,K,2],
    ['f',ribbon([[0,140],[6,240],[0,330]],20,40,4),.75,ZHU,3]);
  return it; }
defFig('lantern2',{a:lanternItems()});
function lampsRow(g,x0,x1,y,n,t,H){ for(let k=0;k<n;k++){ const x=lerp(x0,x1,(k+.5)/n), yy=y+Math.sin(k*1.7)*H*.02, fl=.85+.15*Math.sin(t*4+k), s=H*.05;
  const gl=g.createRadialGradient(x,yy,0,x,yy,s*1.4); gl.addColorStop(0,`rgba(244,196,112,${.42*fl})`); gl.addColorStop(1,'rgba(244,196,112,0)'); g.fillStyle=gl; g.fillRect(x-s*1.4,yy-s*1.4,s*2.8,s*2.8);
  g.save(); g.translate(x,yy-s*.35); g.rotate(Math.sin(t*1.3+k)*.06); figSprite(g,'lantern2','a',0,s*.45,s,1); g.restore(); } }
// ---- stone arch bridge: voussoirs round the arch, a humped deck with railings, a faint reflection
function bridgeItems(){ const ink=.85, it=[];
  const deck=wob([[-1000,-40],[-600,-150],[-200,-250],[0,-270],[200,-250],[600,-150],[1000,-40]],4,2);
  const arch=wob([[-380,0],[-360,-110],[-280,-196],[-150,-240],[0,-252],[150,-240],[280,-196],[360,-110],[380,0]],3,3);
  const body=[...deck,[1000,20],[380,20],...arch.slice().reverse(),[-380,20],[-1000,20]];
  it.push(['o',cr(body,true),1],['f',cr(body,true),.4,COL.grey,3]);
  let vs=''; const ap=crPts(arch,4); for(let k=1;k<ap.length-1;k+=2){ const p=ap[k], d=v_nrm(v_sub(p,[0,0])); vs+=cr([p,v_add(p,v_mul(d,46))])+' '; }
  it.push(['s',cr(arch),4,ink,'l'],['s',cr(arch.map(p=>[p[0]*1.12,p[1]*1.18-6])),2,ink*.6,'i'],['s',vs,1.6,ink*.6,'i',1]);
  let bl=''; const r=mulberry(4); for(let y=-30;y>-230;y-=36) for(let x=-950;x<950;x+=90+r()*40){ const top=y; bl+=cr([[x,top],[x+60,top+2]])+' '; } it.push(['k',cr(body,true)],['s',bl,1.2,ink*.3,'i',1],['K']);
  it.push(['s',cr(deck),5,ink,'n'],['s',cr(deck.map(p=>[p[0],p[1]-70])),3,ink,'i']);
  let posts=''; const dp=crPts(deck,4); for(let k=0;k<dp.length;k+=2) posts+=cr([dp[k],v_add(dp[k],[0,-80])])+' '; it.push(['s',posts,2.8,ink,'i']);
  return it; }
defFig('bridge2',{a:bridgeItems()});
function archBridge(g,x,y,w){ figDraw(g,'bridge2',x,y+w*.12,w*.5,1,{paint:true}); g.save(); g.globalAlpha*=.14; g.translate(x,y+w*.12); g.scale(1,-.6); figSprite(g,'bridge2','a',0,0,w*.5,1); g.restore(); }
// ---- sun and moon: brush-dabbed discs with uneven rims, never compass-perfect
function sunDisc(g,x,y,r){ const gr=g.createRadialGradient(x,y,r*.8,x,y,r*4); gr.addColorStop(0,rgba(ZHU,.14)); gr.addColorStop(1,rgba(ZHU,0)); g.fillStyle=gr; g.fillRect(x-r*4,y-r*4,r*8,r*8);
  const p=new Path2D(cr(blob(x,y,r,r*.97,17,.035,14),true)); g.fillStyle=rgba(ZHU,.62); g.fill(p); g.fillStyle=rgba(ZHU,.22); g.fill(new Path2D(cr(blob(x-r*.1,y+r*.05,r*.8,r*.75,23,.08,11),true))); }
function moonC(g,x,y,r,k){ const gr=g.createRadialGradient(x,y,r*.9,x,y,r*3); gr.addColorStop(0,rgba(K,.14)); gr.addColorStop(1,rgba(K,0)); g.fillStyle=gr; g.fillRect(x-r*3,y-r*3,r*6,r*6);
  const disc=new Path2D(cr(blob(x,y,r,r*.98,31,.03,14),true));
  if(k>.02){ const sh=(k>.5?-1:1)*r*(.55+.9*Math.abs(1-2*k)), lit=new Path2D(); lit.addPath(disc); lit.addPath(new Path2D(cr(blob(x+sh,y-r*.04,r*1.04,r*1.06,37,.03,14),true)));
    g.save(); g.clip(disc); g.fillStyle=rgba(P2,.97); g.fill(lit,'evenodd'); g.restore(); }
  else { g.fillStyle=rgba(P2,.97); g.fill(disc); g.fillStyle=rgba(K,.05); g.fill(new Path2D(cr(blob(x+r*.2,y-r*.15,r*.4,r*.3,41,.2,9),true))); g.strokeStyle=rgba(K,.16); g.lineWidth=Math.max(.6,r*.03); g.stroke(disc); } }
// little brush ticks for sounds and speech instead of ruled arcs
function sayMarks(g,x,y,s,t){ const u=(t*.9)%1; for(let k=0;k<3;k++){ const rr=s*(.3+u*.6+k*.25); stroke(g,[[x+rr*.8,y-rr*.55],[x+rr,y],[x+rr*.8,y+rr*.55]],{w:Math.max(.8,s*.08),k:.42*(1-u),h:1,e:.3,tp:1,prof:'c',seed:k+1}); } }
// a low wooden couch with carved legs and a woven mat
function couchItems(){ const ink=.85, top=wob([[-980,-420,1],[980,-430,1],[1000,-360,1],[-1000,-350,1]],6,2), it=[];
  it.push(['o',cr(top,true),1],['f',cr(top,true),.55,WOOD,3],['s',cr(top.concat([top[0]])),3.4,ink,'i'],['f',cr(wob([[-940,-430,1],[940,-440,1],[930,-470,1],[-930,-462,1]],4,3),true),.4,COL.straw,3]);
  for(const x of [-900,-300,300,900]) it.push(['s',cr([[x,-360],[x-10,-200],[x+18,-120],[x-6,0]]),10,ink,'n']);
  it.push(['s',cr([[-920,-200],[0,-206],[920,-200]]),3,ink*.7,'i']);
  return it; }
defFig('couch',{a:couchItems()});
