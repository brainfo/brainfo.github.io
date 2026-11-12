'use strict';
// Authored brush drawings: terraces and interiors, canal and paddies, assets for Nos. 72–121 and the garden plants.

// ===== 89f: terraces and interiors — balustrade, well curb with windlass, a meal on a low table, folding screen, writing desk,
// hanging scroll, room columns and floor, a hawk on its perch, a river bluff with eddies
const ix_poly=(P)=>{ const p=new Path2D(); P.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); p.closePath(); return p; };
const ix_fill=(g,P,col,a,smooth)=>{ g.fillStyle=rgba(col,a); g.fill(smooth?new Path2D(cr(P,true)):ix_poly(P)); };
// a hand-ruled line: resampled and wavered a little, so no edge is machine-straight
const ix_hand=(P,amp,seed,step)=>{ const r=mulberry(seed), out=[]; for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], d=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(2,Math.ceil(d/(step||Math.max(4,amp*30)))); for(let j=0;j<n;j++){ const u=j/n; out.push([a[0]+(b[0]-a[0])*u+(r()-.5)*amp,a[1]+(b[1]-a[1])*u+(r()-.5)*amp]); } } out.push(P[P.length-1].slice(0,2)); return out; };
const ix_ink=(g,P,w,k,seed,o={})=>stroke(g,P,Object.assign({w,k,h:.85,e:.55,tp:1,dry:0,seed,prof:'i'},o));
const ix_shadeQuad=(g,a,b,c,d,col,al)=>{ g.fillStyle=rgba(col,al); g.fill(ix_poly([a,b,c,d])); };

/* ---------- a stone (or lacquered wood) balustrade, seen from the terrace side, for figures to stand behind ---------- */
// Song-style goulan: plinth, panels with cusped openings, a lower rail, vase-necked balusters carrying a round handrail, posts with lotus-bud tops
SPRITES.rail=[2.08,.52,(g,s,o)=>{
  const n=o.n||4, W2=s, sd=o.seed||3, r=mulberry(sd), wood=!!o.wood, base=wood?WOOD:[176,172,162], lw=Math.max(1,s*.0055);
  const X=k=>-W2+k*2*W2/n, yB=-s*.05, yL=-s*.2, yT=-s*.335, pw=s*.052, ph=s*.4;
  // plinth (difu): a long low block, its top lit, its face in half shade
  const pl=ix_hand([[-W2-s*.03,0],[W2+s*.03,0]],s*.004,sd), plt=ix_hand([[-W2-s*.03,yB],[W2+s*.03,yB]],s*.004,sd+1);
  ix_fill(g,[...pl,...plt.slice().reverse()],base,wood?.62:.5); ix_fill(g,[...plt,[W2+s*.03,yB+s*.012],[-W2-s*.03,yB+s*.012]],P2,.25);
  ix_ink(g,plt,lw*1.5,.8,sd+2,{dry:.25}); ix_ink(g,pl,lw*1.8,.85,sd+3,{dry:.3});
  for(let k=0;k<n*3;k++){ const x=-W2+(k+.5+(r()-.5)*.4)*2*W2/(n*3); ix_ink(g,[[x,yB+s*.004],[x+s*.002,-s*.004]],lw*.7,.5,sd+10+k); }
  for(let k=0;k<n;k++){ const x0=X(k)+pw*.5, x1=X(k+1)-pw*.5, xm=(x0+x1)/2, sw=x1-x0;
    // panel (huaban) with a cusped opening; through it, the shadowed terrace floor
    const pTop=yL+s*.016, pBot=yB; ix_fill(g,[[x0,pBot],[x0,pTop],[x1,pTop],[x1,pBot]],base,wood?.5:.36);
    const m=sw*.1, oT=pTop+s*.022, oB=pBot-s*.018, cusp=s*.012;
    const op=[[x0+m,oB,1],[x0+m,oT+s*.03],[x0+m+sw*.06,oT+s*.004],[xm-sw*.12,oT+s*.006],[xm,oT-cusp*.2+s*.012,1],[xm+sw*.12,oT+s*.006],[x1-m-sw*.06,oT+s*.004],[x1-m,oT+s*.03],[x1-m,oB,1]];
    g.fillStyle=rgba(K,.42); g.fill(new Path2D(cr(op,true))); g.fillStyle=rgba(K,.18); g.fill(new Path2D(cr(op.map(p=>[p[0],p[1]+(oB-p[1])*.45,p[2]]),true)));
    stroke(g,crPts(op.slice(0,9),5),{w:lw*1.1,k:.75,h:.9,e:.6,tp:1,seed:sd+20+k,prof:'c'});
    ix_ink(g,ix_hand([[x0,pTop],[x0,pBot]],s*.002,sd+30+k),lw,.7,sd+30+k); ix_ink(g,ix_hand([[x1,pTop],[x1,pBot]],s*.002,sd+40+k),lw,.7,sd+40+k);
    // lower rail (penchun): a moulded bar, lip catching the light
    const lr=ix_hand([[x0-pw*.2,yL],[x1+pw*.2,yL]],s*.003,sd+50+k), lr2=lr.map(p=>[p[0],p[1]+s*.022]);
    ix_fill(g,[...lr,...lr2.slice().reverse()],base,wood?.75:.6); ix_ink(g,lr,lw*1.3,.85,sd+51+k,{dry:.2}); ix_ink(g,lr2,lw,.7,sd+52+k);
    ix_fill(g,[...lr.map(p=>[p[0],p[1]+s*.003]),...lr.slice().reverse().map(p=>[p[0],p[1]+s*.008])],P2,.35);
    // two vase-necked balusters (yingxiang) with cloud-curl brackets carrying the handrail
    for(const f of [.3,.7]){ const bx=x0+sw*f+(r()-.5)*sw*.02, bw=s*.016;
      const L_=[[bx-bw*.9,yL],[bx-bw*1.25,yL-s*.025],[bx-bw*.55,yL-s*.055],[bx-bw*.6,yT+s*.05],[bx-bw*1.6,yT+s*.03],[bx-bw*2.3,yT+s*.016]], R_=L_.map(p=>[2*bx-p[0],p[1]]);
      g.fillStyle=rgba(base,wood?.75:.62); g.fill(new Path2D(crShape(L_,R_)));
      stroke(g,crPts(L_,5),{w:lw,k:.8,h:.9,e:.6,tp:1,seed:sd+60,prof:'c'}); stroke(g,crPts(R_,5),{w:lw,k:.8,h:.9,e:.6,tp:1,seed:sd+61,prof:'c'});
      const curl=(sgn)=>[[bx+sgn*bw*1.2,yT+s*.024],[bx+sgn*bw*2.6,yT+s*.03],[bx+sgn*bw*3.2,yT+s*.02],[bx+sgn*bw*2.6,yT+s*.012]]; for(const sg of [-1,1]) stroke(g,crPts(curl(sg),5),{w:lw*.9,k:.75,h:.9,e:.5,tp:1,seed:sd+62+sg,prof:'c'}); }
    // round handrail (xunzhang), sagging a hair between posts
    const hr=[[x0-pw*.1,yT],[xm,yT+s*.003],[x1+pw*.1,yT]], hrT=ix_hand(crPts(hr,8),s*.002,sd+70+k), hrB=hrT.map(p=>[p[0],p[1]+s*.017]);
    ix_fill(g,[...hrT,...hrB.slice().reverse()],base,wood?.8:.6); ix_fill(g,[...hrT.map(p=>[p[0],p[1]+s*.003]),...hrT.slice().reverse().map(p=>[p[0],p[1]+s*.007])],P2,.5);
    ix_ink(g,hrT,lw*1.3,.85,sd+71+k,{dry:.2}); ix_ink(g,hrB,lw*1.1,.75,sd+72+k);
  }
  // posts (wangzhu): shaft with a sunk panel, a collar, a lotus-bud cap
  for(let k=0;k<=n;k++){ const x=X(k)+(r()-.5)*s*.004, top=-ph, hw=pw*.5;
    const sh=[[x-hw,0],[x-hw*1.02,top+s*.06],[x+hw*1.02,top+s*.06],[x+hw,0]]; ix_fill(g,sh,base,wood?.8:.62); ix_fill(g,[[x+hw*.25,-s*.004],[x+hw*.3,top+s*.065],[x+hw,top+s*.065],[x+hw,-s*.004]],K,.12);
    ix_ink(g,ix_hand([[x-hw,0],[x-hw*1.02,top+s*.06]],s*.002,sd+80+k),lw*1.4,.85,sd+80+k,{dry:.25}); ix_ink(g,ix_hand([[x+hw,0],[x+hw*1.02,top+s*.06]],s*.002,sd+90+k),lw*1.4,.85,sd+90+k,{dry:.25});
    ix_ink(g,[[x-hw*.55,yL-s*.03],[x-hw*.5,top+s*.1],[x+hw*.5,top+s*.1],[x+hw*.55,yL-s*.03],[x-hw*.55,yL-s*.03]],lw*.7,.5,sd+100+k);
    const col=[[x-hw*1.25,top+s*.06],[x-hw*1.3,top+s*.045],[x+hw*1.3,top+s*.045],[x+hw*1.25,top+s*.06]]; ix_fill(g,col,base,.75); ix_ink(g,col.slice(0,3),lw,.8,sd+110+k); ix_ink(g,[col[3],col[0]],lw,.8,sd+111+k);
    const bud=[[x-hw*1.05,top+s*.045],[x-hw*1.2,top+s*.02],[x-hw*.9,top-s*.012],[x-hw*.3,top-s*.035],[x+hw*.1,top-s*.05],[x+hw*.4,top-s*.032],[x+hw*.95,top-s*.01],[x+hw*1.2,top+s*.02],[x+hw*1.05,top+s*.045]];
    ix_fill(g,bud,base,wood?.8:.58,1); stroke(g,crPts(bud,5),{w:lw*1.2,k:.85,h:.9,e:.5,tp:1,seed:sd+120+k,prof:'c'});
    stroke(g,crPts([[x-hw*.7,top+s*.03],[x-hw*.2,top-s*.012],[x+hw*.1,top-s*.04]],4),{w:lw*.8,k:.6,h:.9,e:.4,tp:1,seed:sd+130+k,prof:'c'});
    stroke(g,crPts([[x+hw*.7,top+s*.03],[x+hw*.35,top-s*.005],[x+hw*.15,top-s*.035]],4),{w:lw*.8,k:.6,h:.9,e:.4,tp:1,seed:sd+140+k,prof:'c'}); }
  // weathering: moss in the joints at the foot, a few pits
  for(let k=0;k<26;k++){ const x=-W2+r()*2*W2, y=-r()*s*.03; g.fillStyle=rgba(r()<.5?MALA:K,.18+r()*.25); g.beginPath(); g.ellipse(x,y,s*(.002+r()*.004),s*(.0015+r()*.003),r()*3,0,6.283); g.fill(); }
}];

/* ---------- a well: octagonal stone curb at three-quarter view, rim scored by ropes, optional windlass and bucket ---------- */
SPRITES.well=[1.7,1.45,(g,s,o)=>{
  const sd=o.seed||5, r=mulberry(sd), lw=Math.max(1,s*.006), st=[170,166,156], cy=-s*.15, rx=s*.44, ry=s*.135, hgt=s*(o.tall||.3);
  // flagstone apron round the foot
  const ap=blob(0,-s*.1,s*.72,s*.19,sd,.08,13); ix_fill(g,ap,st,.26,1); stroke(g,crPts([...ap,ap[0]],4),{w:lw*.8,k:.35,h:.9,e:.5,tp:1,dry:.5,seed:sd+1,prof:'c'});
  for(let k=0;k<9;k++){ const a=k/9*6.283+r()*.3, p=[Math.cos(a)*s*.48,-s*.1+Math.sin(a)*s*.15], q=[Math.cos(a)*s*.74,-s*.1+Math.sin(a)*s*.19]; if(Math.sin(a)>-.4) ix_ink(g,ix_hand([p,q],s*.006,sd+k),lw*.7,.45,sd+k,{dry:.4}); }
  // octagon rim, a little out of true
  const V=[]; for(let k=0;k<8;k++){ const a=k*Math.PI/4+Math.PI/8+(r()-.5)*.08, f=1+(r()-.5)*.05; V.push([Math.cos(a)*rx*f,cy-hgt+Math.sin(a)*ry*f,a]); }
  // visible faces (front half): lit from the left
  for(let k=0;k<8;k++){ const a=V[k], b=V[(k+1)%8], mid=(a[2]+b[2])/2+(k===7?Math.PI:0), sn=Math.sin(mid); if(sn<=0.02) continue;
    const shade=.12+.3*Math.max(0,Math.cos(mid)*-1)*0+.28*(Math.cos(mid)>0?Math.cos(mid):0);
    const q=[[a[0],a[1]],[b[0],b[1]],[b[0],b[1]+hgt],[a[0],a[1]+hgt]]; ix_fill(g,q,st,.62); ix_fill(g,q,K,shade);
    // courses of the stone (or brick lining) on each face
    const crs=o.brick?4:2; for(let j=1;j<crs;j++){ const f=j/crs; ix_ink(g,ix_hand([[a[0],a[1]+hgt*f],[b[0],b[1]+hgt*f]],s*.004,sd+20+k*5+j),lw*.7,.45,sd+20+k*5+j,{dry:.3}); }
    if(o.brick) for(let j=0;j<crs;j++){ const f=(j+.5)/crs, u=j%2?.33:.66; const p=v_lerp([a[0],a[1]],[b[0],b[1]],u); ix_ink(g,[[p[0],p[1]+hgt*(f-.5/crs)],[p[0],p[1]+hgt*(f+.5/crs)]],lw*.6,.4,sd+60+k*4+j); }
    ix_ink(g,ix_hand([[a[0],a[1]],[a[0],a[1]+hgt]],s*.003,sd+40+k),lw*1.2,.8,sd+40+k,{dry:.25});
    ix_ink(g,ix_hand([[a[0],a[1]+hgt],[b[0],b[1]+hgt]],s*.004,sd+50+k),lw*1.4,.75,sd+50+k,{dry:.35});
    // cracks and moss on the faces
    if(r()<.6){ const p=v_lerp([a[0],a[1]],[b[0],b[1]],.3+r()*.4); stroke(g,[[p[0],p[1]+hgt*.1],[p[0]+s*.01,p[1]+hgt*.35],[p[0]-s*.004,p[1]+hgt*.6]],{w:lw*.6,k:.5,h:.7,e:.3,tp:1,seed:sd+70+k,prof:'c'}); }
    for(let j=0;j<6;j++){ const p=v_lerp([a[0],a[1]],[b[0],b[1]],r()); g.fillStyle=rgba(MALA,.25+r()*.25); g.beginPath(); g.ellipse(p[0],p[1]+hgt*(.75+r()*.25),s*(.006+r()*.01),s*(.003+r()*.005),0,0,6.283); g.fill(); } }
  // top of the rim, the dark mouth, the far inner wall
  const outer=V.map(p=>[p[0],p[1]]), inner=V.map(p=>[p[0]*.68,cy-hgt+(p[1]-(cy-hgt))*.66]);
  ix_fill(g,outer,st,.55); ix_fill(g,outer,P2,.2);
  g.save(); g.clip(ix_poly(inner)); ix_fill(g,inner,K,.85); const ib=Math.min(...inner.map(p=>p[1])); g.fillStyle=rgba(st,.45); g.fill(ix_poly([...inner.filter(p=>p[1]<cy-hgt+ry*.15),[rx,ib+ry*.55],[-rx,ib+ry*.55]]));
  for(let j=0;j<3;j++) ix_ink(g,ix_hand([[-rx*.6,ib+ry*(.3+j*.12)],[rx*.6,ib+ry*(.3+j*.12)]],s*.004,sd+90+j),lw*.6,.35,sd+90+j);
  stroke(g,[[-s*.08,cy-hgt+ry*.42],[-s*.02,cy-hgt+ry*.38],[s*.06,cy-hgt+ry*.42]],{w:lw*1.2,k:.5,col:P2,h:.6,e:.2,tp:1,seed:sd+95}); g.restore();
  stroke(g,crPts([...outer,outer[0]],3).map(p=>[p[0],p[1]]),{w:lw*1.5,k:.85,h:.9,e:.6,tp:1,dry:.2,seed:sd+96,prof:'c'});
  stroke(g,crPts([...inner,inner[0]],3),{w:lw*1.2,k:.8,h:.9,e:.6,tp:1,seed:sd+97,prof:'c'});
  for(let k=0;k<8;k++) if(Math.sin(V[k][2])>-.3) ix_ink(g,[outer[k],inner[k]],lw*.8,.55,sd+98+k);
  // rope grooves worn into the front rim, the deeper ones running over the edge
  const ng=o.grooves??7; for(let j=0;j<ng;j++){ const a=Math.PI/2+(j-(ng-1)/2)*(.95/ng)*(1+(r()-.5)*.3), pi=[Math.cos(a)*rx*.68,cy-hgt+Math.sin(a)*ry*.66], po=[Math.cos(a)*rx*1.0,cy-hgt+Math.sin(a)*ry*1.0], dep=(o.deep?1.5:1)*(.7+r()*.6);
    stroke(g,[pi,v_lerp(pi,po,.6),[po[0],po[1]+s*.012*dep]],{w:lw*(1.6+dep),k:.75,h:.9,e:.4,tp:1,seed:sd+110+j,prof:'c'}); stroke(g,[[pi[0]+lw,pi[1]],[po[0]+lw*1.3,po[1]]],{w:lw*.8,k:.5,col:P2,h:.8,e:.3,tp:1,seed:sd+120+j}); }
  // grass at the foot
  for(let k=0;k<14;k++){ const a=Math.PI*(.15+r()*.7), x=Math.cos(a)*rx*1.06, y=cy+Math.sin(a)*ry+hgt*0+s*.005, l=s*(.04+r()*.06), lean=(r()-.5)*.6;
    stroke(g,[[x,y],[x+l*lean*.5,y-l*.6],[x+l*lean,y-l]],{w:lw*1.1,k:.7,h:1,e:.1,tp:1.4,seed:sd+130+k,prof:'c'}); }
  if(o.windlass){ // two posts, a drum wound with rope, a crank, the rope down into the mouth and a bucket on the rim
    const px=rx*1.12, tp=cy-hgt-s*.4, dy=cy-hgt-s*.33, dr=s*.045;
    for(const sg of [-1,1]){ const P=ix_hand([[sg*px,cy+ry*.3],[sg*px*.98,tp]],s*.004,sd+150+sg); stroke(g,P,{w:s*.04,k:.75,col:WOOD,h:1,e:.9,tp:1,dry:.4,seed:sd+150+sg}); ix_ink(g,P.map(p=>[p[0]-s*.02,p[1]]),lw,.8,sd+152+sg); ix_ink(g,P.map(p=>[p[0]+s*.02,p[1]]),lw,.8,sd+154+sg);
      ix_fill(g,blob(sg*px*.98,tp-s*.008,s*.03,s*.014,sd+156+sg,.1,8),WOOD,.85,1); }
    // the drum: a round log on its axle, lit along the top, the rope wound round its middle
    const dl=-px*.85, drr=px*.85, gr=g.createLinearGradient(0,dy-dr,0,dy+dr); gr.addColorStop(0,rgba([170,120,90],.85)); gr.addColorStop(.35,rgba(WOOD,.8)); gr.addColorStop(1,rgba([60,34,26],.9));
    g.fillStyle=gr; g.fill(ix_poly([[dl,dy-dr],[drr,dy-dr],[drr,dy+dr],[dl,dy+dr]]));
    for(const xe of [dl,drr]){ ix_fill(g,blob(xe,dy,dr*.38,dr,sd+157,.05,10),[150,100,72],.95,1); stroke(g,crPts(blob(xe,dy,dr*.38,dr,sd+157,.05,10).concat([blob(xe,dy,dr*.38,dr,sd+157,.05,10)[0]]),3),{w:lw,k:.85,h:.9,e:.6,tp:1,seed:sd+158,prof:'c'}); }
    ix_ink(g,ix_hand([[dl,dy-dr],[drr,dy-dr]],s*.002,sd+160),lw*1.2,.85,sd+160); ix_ink(g,ix_hand([[dl,dy+dr],[drr,dy+dr]],s*.002,sd+161),lw*1.2,.85,sd+161);
    ix_ink(g,[[-px,dy],[dl,dy]],s*.014,.85,sd+162); ix_ink(g,[[drr,dy],[px,dy]],s*.014,.85,sd+163);
    for(let j=0;j<10;j++){ const x=-s*.14+j*s*.028; stroke(g,[[x,dy-dr],[x+s*.014,dy],[x+s*.008,dy+dr]],{w:lw*1.1,k:.8,col:[150,124,80],h:.9,e:.5,tp:1,seed:sd+170+j}); ix_ink(g,[[x+s*.004,dy-dr],[x+s*.016,dy]],lw*.5,.55,sd+180+j); }
    stroke(g,[[px,dy],[px+s*.08,dy],[px+s*.09,dy+s*.09],[px+s*.15,dy+s*.09]],{w:lw*2.2,k:.85,h:1,e:.9,tp:1,seed:sd+190});
    const ry0=dy+s*.04; stroke(g,[[s*.02,ry0],[s*.025,ry0+(cy-hgt-ry0)*.5],[s*.02,cy-hgt+ry*.2]],{w:lw*1.2,k:.8,col:[90,72,50],h:1,e:.8,tp:1,seed:sd+191});
    // bucket resting on the rim at the left, its rope coiled
    const bx=-rx*.8, by=cy-hgt+ry*.2, bk=[[bx-s*.07,by-s*.13],[bx+s*.07,by-s*.13],[bx+s*.06,by],[bx-s*.06,by]]; ix_fill(g,bk,WOOD,.55); ix_fill(g,[[bx+s*.02,by-s*.13],[bx+s*.07,by-s*.13],[bx+s*.06,by],[bx+s*.02,by]],K,.15);
    ix_ink(g,[bk[0],bk[3]],lw*1.2,.85,sd+200); ix_ink(g,[bk[1],bk[2]],lw*1.2,.85,sd+201); ix_ink(g,[bk[3],bk[2]],lw*1.2,.85,sd+202);
    ix_fill(g,blob(bx,by-s*.13,s*.07,s*.018,sd+203,.06,10),K,.6,1); for(const f of [.3,.75]) ix_ink(g,[[bx-s*(.07-f*.01),by-s*.13*(1-f)],[bx+s*(.07-f*.01),by-s*.13*(1-f)]],lw*1.1,.75,sd+204+f*10);
    stroke(g,crPts([[bx-s*.065,by-s*.13],[bx-s*.04,by-s*.22],[bx+s*.04,by-s*.22],[bx+s*.065,by-s*.13]],5),{w:lw*1.1,k:.8,h:1,e:.8,tp:1,seed:sd+206,prof:'c'}); }
}];

// furniture in the room's perspective: a box model seen through perspCam (a desk or table that is a vision in the sky — ghost, z:'sky' —
// is a picture in the mind, not a thing in the scene's space: it is seen from straight ahead and a little above, perspCam's own default) (X right, Y up, Z back from the front plane, the foot at the
// origin; the front plane is drawn exactly where the old flat front view was). furn(g,C): P = a model point on the picture, pts = many,
// solid = an opaque face (paper ground, then its colour), ell = a flat ellipse lying at height Y, at = draw a thing standing at a place,
// at the scale of its depth, in the old drawing's units
function furn(g,C){ const P=(X,Y,Z)=>C.P(X,Y,Z), F={P,m:C.m};
  F.pts=a=>a.map(p=>P(p[0],p[1],p[2]));
  F.solid=(a,col,al)=>{ const p=ix_poly(F.pts(a)); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(col,al); g.fill(p); return p; };
  F.ell=(cx,Y,cz,rx,rz,n=18)=>{ const o=[]; for(let k=0;k<n;k++){ const a=k/n*6.283; o.push(P(cx+Math.cos(a)*rx,Y,cz+Math.sin(a)*rz)); } return o; };
  F.at=(X,Y,Z,ox,oy,fn)=>{ const p=P(X,Y,Z), m=C.m(Z); g.save(); g.translate(p[0],p[1]); g.scale(m,m); g.translate(-ox,-oy); fn(); g.restore(); };
  F.side=A=>C.vx>A?A:C.vx<-A?-A:null; // the end of a box of half-width A that is turned to the eye (null when the eye is between its ends)
  return F; }

/* ---------- a meal on a low lacquer table: dish with the fish (or fowl), rice bowl, wine cup, chopsticks set down on their rest ---------- */
// the table in the room's perspective: its top (.3 s high, 1.48 s long, .62 s deep) seen from above, the end turned to the middle, the
// cusped apron and hoof feet on the front as before; the dish, bowl, cup and chopsticks set on the top in depth
SPRITES.meal=[1.75,.8,(g,s,o,env)=>{
  const C=perspCam(s,o,o.ghost&&o.z==='sky'?null:env), F=furn(g,C), P=F.P, sd=o.seed||9, r=mulberry(sd), lw=Math.max(1,s*.006), lac=[110,40,30], T=s*.3, th=s*.035, A=s*.74, D=s*.62;
  for(const sg of [-1,1]){ const a=P(sg*s*.6,0,D*.9), b=P(sg*s*.6,T-th,D*.9); stroke(g,[a,b],{w:s*.03*C.m(D*.9),k:.85,col:lac,h:1,e:.9,tp:1,seed:sd+sg}); }
  const se=F.side(A); if(se!=null) F.solid([[se,T-th,0],[se,T-th,D],[se,T,D],[se,T,0]],lac,.95);
  const below=C.eh<T; // (a table floating above the eye, a vision in the sky, is seen from below: its underside, and only what rises above its front edge)
  if(below) F.solid([[-A,T-th,0],[A,T-th,0],[A,T-th,D],[-A,T-th,D]],[70,30,24],.8);
  else { F.solid([[-A,T,0],[A,T,0],[A,T,D],[-A,T,D]],lac,.72); g.fillStyle=rgba(P2,.12); g.fill(ix_poly(F.pts([[-A*.97,T,D*.06],[-A*.7,T,D*.06],[-A*.7,T,D*.94],[-A*.97,T,D*.94]]))); }
  F.solid([[-A,T-th,0],[A,T-th,0],[A,T,0],[-A,T,0]],lac,.88);
  const fy=-T, fl=-A, frr=A, apr=[[fl+s*.05,fy+th],[fl+s*.09,fy+th+s*.05],[fl+s*.2,fy+th+s*.035],[0,fy+th+s*.05],[frr-s*.2,fy+th+s*.035],[frr-s*.09,fy+th+s*.05],[frr-s*.05,fy+th]];
  ix_fill(g,apr,lac,.8,1); stroke(g,crPts(apr,5),{w:lw,k:.8,h:.9,e:.6,tp:1,seed:sd+3,prof:'c'});
  for(const sg of [-1,1]){ const x=sg*s*.67, Pl=[[x,fy+th],[x+sg*s*.005,-s*.12],[x-sg*s*.004,-s*.03]]; stroke(g,crPts(Pl,5),{w:s*.034,k:.9,col:lac,h:1,e:.9,tp:1,seed:sd+5+sg});
    stroke(g,crPts([[x,-s*.06],[x-sg*s*.005,-s*.02],[x-sg*s*.035,0]],4),{w:s*.02,k:.9,col:lac,h:1,e:.4,tp:1,seed:sd+7+sg}); ix_ink(g,[[x-s*.017,fy+th],[x-s*.016,-s*.05]],lw*.8,.7,sd+9+sg); }
  ix_ink(g,ix_hand([P(-A,T,0),P(A,T,0)],s*.002,sd+11),lw*1.4,.9,sd+11); ix_ink(g,ix_hand([P(-A,T,D),P(A,T,D)],s*.002,sd+12),lw,.7,sd+12); ix_ink(g,[P(-A,T,0),P(-A,T,D)],lw,.75,sd+13); ix_ink(g,[P(A,T,0),P(A,T,D)],lw,.75,sd+14); ix_ink(g,ix_hand([P(-A,T-th,0),P(A,T-th,0)],s*.002,sd+15),lw,.8,sd+15);
  g.save(); if(below){ g.beginPath(); g.rect(-s*3,-s*3,s*6,s*3-T); g.clip(); }
  // the wine cup at the back left, the rice bowl at the back right (far things first)
  F.at(-s*.5,T,D*.66,-s*.5,0,()=>{ const cx=-s*.5, cyy=-s*.02, cup=[[cx-s*.04,cyy-s*.03],[cx-s*.032,cyy+s*.02],[cx+s*.032,cyy+s*.02],[cx+s*.04,cyy-s*.03]]; ix_fill(g,cup,[200,206,190],.9); ix_fill(g,blob(cx,cyy-s*.03,s*.04,s*.01,sd+64,.08,10),K,.45,1); ix_ink(g,[cup[0],cup[1],cup[2],cup[3]],lw*.9,.8,sd+65); });
  F.at(s*.36,T,D*.78,s*.36,0,()=>{ const bx=s*.36, by=-s*.11, bwl=[[bx-s*.08,by+s*.03],[bx-s*.07,by+s*.07],[bx-s*.035,by+s*.095],[bx+s*.035,by+s*.095],[bx+s*.07,by+s*.07],[bx+s*.08,by+s*.03]];
    ix_fill(g,blob(bx,by+s*.026,s*.075,s*.03,sd+60,.12,10),P2,.95,1); ix_fill(g,bwl,[222,224,214],.95,1); ix_fill(g,bwl.slice(2,6),COL.bluegrey,.2,1);
    stroke(g,crPts(bwl,5),{w:lw,k:.8,h:.9,e:.6,tp:1,seed:sd+61,prof:'c'}); stroke(g,crPts([[bx-s*.07,by+s*.055],[bx,by+s*.06],[bx+s*.07,by+s*.055]],4),{w:lw*.8,k:.55,col:COL.indigo,h:.9,e:.6,tp:1,seed:sd+62});
    ix_ink(g,[[bx-s*.025,by+s*.095],[bx-s*.022,by+s*.11],[bx+s*.022,by+s*.11],[bx+s*.025,by+s*.095]],lw*.9,.7,sd+63); });
  // the dish: black lacquer rim, vermilion well, a low foot, lying on the top
  const dx=-s*.08, dz=D*.48, Y=T+s*.012, D1=F.ell(dx,Y,dz,s*.3,s*.2), D2=F.ell(dx,Y+s*.004,dz,s*.25,s*.16), c0=P(dx,Y,dz), m0=C.m(dz), ry=Math.abs(P(dx,Y,dz+s*.2)[1]-P(dx,Y,dz-s*.2)[1])/2;
  ix_fill(g,F.ell(dx,T,dz+s*.02,s*.17,s*.12),K,.6,1); ix_fill(g,D1,K,.82,1); ix_fill(g,D2,COL.verm,.78,1); ix_fill(g,F.ell(dx-s*.06,Y+s*.006,dz+s*.04,s*.12,s*.05),P2,.18,1);
  stroke(g,crPts([...D1,D1[0]],3),{w:lw,k:.9,h:.9,e:.7,tp:1,seed:sd+24,prof:'c'});
  if(o.food==='fowl'){ g.save(); g.translate(c0[0],c0[1]); g.scale(m0,m0); const ox=0, oy=0; // a braised bird, legs and spurs sticking up
    const fb=blob(ox,oy-s*.05,s*.14,s*.06,sd+30,.12,12); ix_fill(g,fb,COL.sienna,.75,1); ix_fill(g,blob(ox-s*.03,oy-s*.075,s*.07,s*.02,sd+31,.2,9),P2,.25,1); stroke(g,crPts([...fb,fb[0]],3),{w:lw,k:.8,h:.9,e:.5,tp:1,seed:sd+32,prof:'c'});
    for(const [ax,a] of [[.06,-.9],[.1,-.6],[-.1,-2.3]]){ const p=[ox+s*ax,oy-s*.07], q=[p[0]+Math.cos(a)*s*.09,p[1]+Math.sin(a)*s*.09]; stroke(g,[p,q],{w:lw*2,k:.85,col:COL.sienna,h:1,e:.8,tp:1,seed:sd+33}); ix_ink(g,[q,[q[0]+Math.cos(a+.6)*s*.025,q[1]+Math.sin(a+.6)*s*.025]],lw,.85,sd+34); ix_ink(g,[q,[q[0]+Math.cos(a-.6)*s*.025,q[1]+Math.sin(a-.6)*s*.025]],lw,.85,sd+35); }
    g.restore(); }
  else { g.save(); g.translate(c0[0],c0[1]-s*.02*m0); g.scale(m0,Math.min(1,ry/(s*.058*m0))*.8*m0); figDraw(g,'carp',0,0,s*.36,1,{paint:true}); g.restore();
    for(let j=0;j<7;j++){ const x=c0[0]+(-s*.12+j*s*.035+(r()-.5)*s*.01)*m0, y=c0[1]+(-s*.06+(r()-.5)*s*.02)*m0*Math.min(1,ry/(s*.058*m0)); stroke(g,[[x,y],[x+s*.018*m0,y-s*.006*m0]],{w:lw*.9,k:.8,col:[110,150,90],h:1,e:.4,tp:1,seed:sd+40+j}); } }
  for(let j=0;j<3;j++){ const x=c0[0]+(-s*.08+j*s*.08)*m0, y=c0[1], u=s*m0; stroke(g,crPts([[x,y-u*.08],[x+u*.02,y-u*.14],[x-u*.015,y-u*.2],[x+u*.012,y-u*.26]],5),{w:lw*1.4,k:.18,h:.6,e:.1,tp:1,seed:sd+50+j,prof:'c'}); }
  // chopsticks laid down across a little rest, their ends over the table's front edge
  ix_fill(g,F.ell(s*.15,T+s*.006,D*.22,s*.018,s*.02,10),COL.teal,.8,1);
  for(const d of [0,1]){ const a=P(s*.13+d*s*.008,T+s*.014,D*.24+d*s*.012), b=P(s*.5+d*s*.01,T+s*.01,-s*.03+d*s*.01); stroke(g,[a,b],{w:lw*1.3,k:.9,col:[150,110,60],h:.7,e:.5,tp:1,seed:sd+71+d}); ix_ink(g,[a,v_lerp(a,b,.25)],lw*.5,.5,sd+73+d); }
  g.restore();
}];

/* ---------- a four-leaf folding screen with a painted landscape running across the leaves ---------- */
// in the room's perspective: the leaves stand in a zigzag, every second hinge set back .14 s, each leaf a plane seen as it is turned;
// the painting on the leaves is laid out in each leaf's own surface (u along it, v up it). Front hinges, anchor and size as before.
SPRITES.screen=[1.5,1.05,(g,s,o,env)=>{
  const C=perspCam(s,o,env), sd=o.seed||11, r=mulberry(sd), lw=Math.max(1,s*.006), wd=[70,46,34], silk=[232,224,204], n=o.n||4, h=s*.88, zd=s*.14;
  const X=[], Z=[]; for(let k=0;k<=n;k++){ X.push(-s*.66+k*s*1.32/n+(k%2?-s*.02:0)); Z.push(k%2?zd:0); }
  const fr=s*.024, P=(x,y,z)=>C.P(x,y,z);
  // a leaf's own surface: u (0..1) along it from hinge k to hinge k+1, v (0..1) up it
  const Lf=k=>(u,v)=>P(lerp(X[k],X[k+1],u),v*h,lerp(Z[k],Z[k+1],u));
  for(let k=0;k<n;k++){ const S=Lf(k), wl=Math.hypot(X[k+1]-X[k],Z[k+1]-Z[k]), du=fr/wl, dv=fr/h;
    const q=[S(0,0),S(1,0),S(1,1),S(0,1)]; g.fillStyle=rgba(P2,1); g.fill(ix_poly(q)); ix_fill(g,q,wd,.85);
    const iq=[S(du,dv*1.6),S(1-du,dv*1.6),S(1-du,1-dv),S(du,1-dv)]; ix_fill(g,iq,silk,.97);
    // a leaf turned away from the light (the light from the upper left) is a little darker
    if((Z[k+1]-Z[k])<0) ix_fill(g,iq,K,.06); if(Z[k+1]>Z[k]) ix_fill(g,iq,K,.02);
    g.save(); g.clip(ix_poly(iq)); const xs=u=>lerp(X[k],X[k+1],u)/s; // the same far range runs on across the leaves (x in units of s, as the painting was laid out)
    const ridgeV=u=>.55+Math.max(0,Math.sin((xs(u)+.3)*4.2))*.22+Math.sin(xs(u)*11+1)*.03;
    const RP=[]; for(let j=0;j<=24;j++){ const u=j/24; RP.push(S(u,ridgeV(u))); } g.fillStyle=rgba(K,.12); g.fill(ix_poly([...RP,S(1,.25),S(0,.25)])); stroke(g,RP,{w:lw*1.2,k:.55,h:.8,e:.5,tp:1,dry:.4,seed:sd+k});
    for(let j=0;j<8;j++){ const u=r(), p=S(u,ridgeV(u)-.01), q2=S(u-.01*s/wl,ridgeV(u)-.13); stroke(g,[p,q2],{w:lw*.8,k:.35,h:.8,e:.3,tp:1,dry:.5,seed:sd+20+j+k*10}); }
    const RP2=[]; for(let j=0;j<=24;j++){ const u=j/24; RP2.push(S(u,.32+Math.max(0,Math.sin((xs(u)+1.1)*3))*.1)); } g.fillStyle=rgba(K,.2); g.fill(ix_poly([...RP2,S(1,0),S(0,0)])); stroke(g,RP2,{w:lw*1.3,k:.65,h:.8,e:.5,tp:1,dry:.3,seed:sd+40+k});
    for(let j=0;j<3;j++){ const u=.15+j*.3, a=S(u-.05*s/wl,.2), b=S(u+.05*s/wl,.2); stroke(g,[a,b],{w:lw*.6,k:.35,h:.6,e:.4,tp:1,seed:sd+60+j}); }
    if(k===1||k===2){ const t0=S(.6,.3), t1=S(.6,.4); stroke(g,[t0,t1],{w:lw,k:.8,h:1,e:.6,tp:1,seed:sd+70}); for(let j=0;j<6;j++){ const a=-1.6+(j-2.5)*.35, b=S(.6,.39); stroke(g,[b,[b[0]+Math.cos(a)*s*.03,b[1]+Math.sin(a)*s*.02]],{w:lw*1.6,k:.7,h:1,e:.3,tp:1,seed:sd+71+j}); } }
    g.restore();
    stroke(g,[iq[0],iq[3]],{w:lw*.7,k:.6,h:1,e:.8,tp:1,seed:sd+80+k}); stroke(g,[iq[1],iq[2]],{w:lw*.7,k:.6,h:1,e:.8,tp:1,seed:sd+81+k});
    ix_ink(g,ix_hand([q[3],q[2]],s*.002,sd+90+k),lw*1.3,.85,sd+90+k); ix_ink(g,ix_hand([q[0],q[1]],s*.002,sd+91+k),lw*1.3,.85,sd+91+k);
    for(const f of [.2,.8]){ const p=S(1,f); ix_fill(g,blob(p[0],p[1],s*.008,s*.012,sd+95+k,.1,8),[190,160,90],.9,1); } }
  for(let k=0;k<=n;k++){ const a=P(X[k],0,Z[k]), b=P(X[k],h,Z[k]), m=C.m(Z[k]); ix_ink(g,ix_hand([a,b],s*.002,sd+100+k),lw*1.5,.9,sd+100+k); ix_fill(g,[[a[0]-s*.022*m,a[1]+s*.006*m],[a[0]+s*.022*m,a[1]+s*.006*m],[a[0]+s*.018*m,a[1]-s*.025*m],[a[0]-s*.018*m,a[1]-s*.025*m]],wd,.9); }
}];

/* ---------- a writing desk: inkstone, brush rest, brushes, a written sheet, thread-bound books, a vase with a spray ---------- */
// in the room's perspective: the top (.32 s high, 1.72 s long, .5 s deep) seen from above with its everted ends, the end turned to the
// middle, four legs; the sheet and the inkstone lie on the top, the vase, books and brush rest stand on it in depth. Anchor (the front feet)
// and size as before.
SPRITES.desk=[1.95,.95,(g,s,o,env)=>{
  const C=perspCam(s,o,o.ghost&&o.z==='sky'?null:env), F=furn(g,C), P=F.P, sd=o.seed||13, r=mulberry(sd), lw=Math.max(1,s*.006), lac=[96,52,36], T=s*.32, th=s*.04, A=s*.86, D=s*.5;
  const leg=(X_,Z_,w)=>{ const a=P(X_,0,Z_), b=P(X_,T-th,Z_); stroke(g,[a,b],{w:w*C.m(Z_),k:.9,col:lac,h:1,e:.9,tp:1,seed:sd+(X_>0?1:2)+(Z_>D/2?3:0)}); return [a,b]; };
  for(const sg of [-1,1]) leg(sg*s*.74,D*.9,s*.03);
  const se=F.side(A); if(se!=null) F.solid([[se,T-th,0],[se,T-th,D],[se,T,D],[se,T,0]],lac,.95);
  const below=C.eh<T; // (seen from below when it floats above the eye: its underside, and only what rises above its front edge)
  if(below) F.solid([[-A,T-th,0],[A,T-th,0],[A,T-th,D],[-A,T-th,D]],[60,34,24],.8); else F.solid([[-A,T,0],[A,T,0],[A,T,D],[-A,T,D]],lac,.7);
  F.solid([[-A,T-th,0],[A,T-th,0],[A,T,0],[-A,T,0]],lac,.9);
  // everted ends (qiaotou): the ends of the top turned up, running front to back
  for(const sg of [-1,1]){ const e=[[sg*A,T,0],[sg*(A+s*.04),T+s*.025,0],[sg*(A+s*.02),T+s*.035,0],[sg*(A-s*.02),T+s*.012,0]]; ix_fill(g,F.pts(e),lac,.9,1); stroke(g,[P(sg*(A-s*.005),T+s*.018,0),P(sg*(A-s*.005),T+s*.018,D)],{w:lw*1.6,k:.85,col:lac,h:1,e:.9,tp:1,seed:sd+70+sg}); }
  for(const sg of [-1,1]){ const [a,b]=leg(sg*s*.8,D*.08,s*.036); ix_ink(g,[[b[0]-s*.018,b[1]],[a[0]-s*.018,a[1]]],lw*.8,.7,sd+5+sg); ix_fill(g,blob(a[0]-sg*s*.008,a[1]-s*.008,s*.03,s*.01,sd+6+sg,.1,8),lac,.9,1); }
  ix_ink(g,ix_hand([P(-A,T,0),P(A,T,0)],s*.002,sd+8),lw*1.4,.9,sd+8); ix_ink(g,ix_hand([P(-A,T,D),P(A,T,D)],s*.002,sd+9),lw,.7,sd+9); ix_ink(g,ix_hand([P(-A,T-th,0),P(A,T-th,0)],s*.002,sd+10),lw,.8,sd+10);
  ix_ink(g,[P(-A,T,0),P(-A,T,D)],lw,.75,sd+12); ix_ink(g,[P(A,T,0),P(A,T,D)],lw,.75,sd+13);
  g.save(); if(below){ g.beginPath(); g.rect(-s*3,-s*3,s*6,s*3-T); g.clip(); }
  // a sheet of paper with a few columns of writing, lying near the front
  { const Y=T+s*.003, pa=F.pts([[-s*.42,Y,D*.1],[-s*.06,Y,D*.1],[-s*.06,Y,D*.86],[-s*.42,Y,D*.86]]); ix_fill(g,pa,P2,.98); ix_ink(g,[...pa,pa[0]],lw*.6,.4,sd+11);
    for(let c=0;c<5;c++){ const x=-s*.1-c*s*.06; for(let j=0;j<5;j++){ const z=D*(.76-j*.13), p=P(x,Y,z), m=C.m(z); if(r()<.85) stroke(g,[[p[0]-s*.012*m+(r()-.5)*s*.004*m,p[1]],[p[0]+s*.01*m,p[1]+s*.004*m*(r()-.3)]],{w:lw*.9,k:.8,h:.9,e:.4,tp:1,seed:sd+20+c*5+j,prof:'c'}); } } }
  // the inkstone with its well, an ink stick beside it
  { const ix=s*.14, iz=D*.5, Y=T+s*.008, ink=F.ell(ix,Y,iz,s*.1,s*.075); ix_fill(g,F.ell(ix,T,iz,s*.1,s*.075),[40,40,42],.9,1); ix_fill(g,ink,[60,60,62],.9,1); ix_fill(g,F.ell(ix-s*.02,Y+s*.002,iz-s*.005,s*.06,s*.045),K,.95,1); ix_fill(g,F.ell(ix+s*.065,Y+s*.002,iz+s*.03,s*.016,s*.013,10),[40,60,70],.9,1);
    stroke(g,crPts([...ink,ink[0]],3),{w:lw,k:.9,h:.9,e:.6,tp:1,seed:sd+43,prof:'c'}); stroke(g,[P(ix+s*.13,T+s*.01,iz-s*.06),P(ix+s*.19,T+s*.01,iz+s*.04)],{w:s*.014*C.m(iz),k:.9,h:1,e:.9,tp:1,seed:sd+44}); }
  // a vase (meiping) with a spray of plum, or bamboo, at the back left
  if(o.vase!==false) F.at(-s*.64,T,D*.6,0,0,()=>{ const vx=0, vy=0, V_=[[vx-s*.025,vy],[vx-s*.04,vy-s*.06],[vx-s*.05,vy-s*.11],[vx-s*.035,vy-s*.15],[vx-s*.012,vy-s*.165],[vx-s*.012,vy-s*.18]], VR=V_.map(p=>[2*vx-p[0],p[1]]);
    g.fillStyle=rgba([196,206,198],.95); g.fill(new Path2D(crShape(V_,VR))); g.fillStyle=rgba(COL.teal,.25); g.fill(new Path2D(crShape(V_.map(p=>[vx+(p[0]-vx)*.4+s*.012,p[1]]),VR)));
    stroke(g,crPts(V_,5),{w:lw,k:.8,h:.9,e:.6,tp:1,seed:sd+80,prof:'c'}); stroke(g,crPts(VR,5),{w:lw,k:.8,h:.9,e:.6,tp:1,seed:sd+81,prof:'c'});
    const tip=[vx,vy-s*.18], br=[[tip,[vx-s*.1,vy-s*.42],[vx-s*.04,vy-s*.5]],[[vx-s*.06,vy-s*.33],[vx+s*.08,vy-s*.42],[vx+s*.14,vy-s*.4]],[[vx-s*.09,vy-s*.4],[vx-s*.17,vy-s*.46]]];
    br.forEach((Pb,j)=>stroke(g,crPts(Pb,6),{w:lw*(2.2-j*.5),k:.88,h:1,e:.3,tp:1.2,dry:.3,seed:sd+82+j,prof:'c'}));
    for(let j=0;j<14;j++){ const Pb=br[j%3], u=.25+r()*.7, p=crPt(Pb,u), fx=p[0]+(r()-.5)*s*.02, fy2=p[1]+(r()-.5)*s*.02;
      if(o.flower!=='none'){ for(let q=0;q<5;q++){ const a=q*1.257+r()*.3; g.fillStyle=rgba(o.flower==='white'?P2:[214,150,150],.9); g.beginPath(); g.ellipse(fx+Math.cos(a)*s*.007,fy2+Math.sin(a)*s*.007,s*.0065,s*.005,a,0,6.283); g.fill(); } g.fillStyle=rgba(K,.7); g.beginPath(); g.ellipse(fx,fy2,s*.002,s*.0018,0,0,6.283); g.fill(); } } });
  // thread-bound books, indigo covers, a title slip, at the back right
  for(let j=0;j<3;j++){ const x0=s*.54, w=s*.24-j*s*.01, z0=D*.24, z1=D*.68, y0=T+j*s*.018, y1=y0+s*.014;
    const tp=F.pts([[x0,y1,z0],[x0+w,y1,z0],[x0+w,y1,z1],[x0,y1,z1]]), fr=F.pts([[x0,y0,z0],[x0+w,y0,z0],[x0+w,y1,z0],[x0,y1,z0]]);
    ix_fill(g,fr,P2,.92); ix_ink(g,[fr[0],fr[1]],lw*.7,.6,sd+63+j); ix_fill(g,tp,COL.indigo,.72-j*.05); ix_ink(g,[...tp,tp[0]],lw*.8,.75,sd+60+j);
    if(j===2) ix_fill(g,F.pts([[x0+s*.03,y1,z0+D*.05],[x0+s*.07,y1,z0+D*.05],[x0+s*.07,y1,z1-D*.05],[x0+s*.03,y1,z1-D*.05]]),P2,.9); }
  // the brush rest shaped like three peaks, two brushes laid on it
  F.at(s*.42,T,D*.36,s*.42,0,()=>{ const rx=s*.42, ry=0, rest=[[rx-s*.08,ry],[rx-s*.06,ry-s*.03],[rx-s*.035,ry-s*.012],[rx-s*.01,ry-s*.05],[rx+s*.02,ry-s*.015],[rx+s*.045,ry-s*.035],[rx+s*.07,ry]];
    ix_fill(g,rest,[110,124,110],.85,1); stroke(g,crPts(rest,4),{w:lw,k:.85,h:.9,e:.6,tp:1,seed:sd+50,prof:'c'});
    for(const d of [0,1]){ const a=[rx-s*.12-d*s*.02,ry-s*.012-d*s*.01], b=[rx+s*.12-d*s*.01,ry-s*.03-d*s*.012]; stroke(g,[a,b],{w:s*.011,k:.85,col:[150,120,70],h:1,e:.9,tp:1,seed:sd+51+d}); stroke(g,[a,[a[0]-s*.035,a[1]+s*.006]],{w:s*.012,k:.95,h:1,e:.1,tp:1.3,seed:sd+53+d}); } });
  if(o.incense) F.at(-s*.25,T,D*.72,0,0,()=>{ const ix2=0, iy2=0; ix_fill(g,blob(ix2,iy2-s*.03,s*.04,s*.03,sd+90,.06,10),BRONZE,.85,1); ix_fill(g,blob(ix2,iy2-s*.055,s*.045,s*.01,sd+91,.06,10),K,.6,1); for(const sg of [-1,1]) ix_ink(g,[[ix2+sg*s*.025,iy2-s*.005],[ix2+sg*s*.03,iy2+s*.01]],lw*1.3,.8,sd+92+sg); });
  g.restore();
}];

/* ---------- a hanging scroll on the wall: cord, top stick and swallow-strips, silk mounting, the painting, roller and knobs ---------- */
SPRITES.hscroll=[.56,1.8,(g,s,o)=>{
  const sd=o.seed||17, r=mulberry(sd), lw=Math.max(.8,s*.006), mnt=o.mount||[150,160,172], top=-s*1.62, bot=-s*.08, w=s*.19, pw=s*.15;
  stroke(g,[[-w*.62,top],[0,top-s*.1],[w*.62,top]],{w:lw,k:.75,h:1,e:.8,tp:1,seed:sd}); ix_fill(g,blob(0,top-s*.1,s*.008,s*.008,sd+1,.1,7),K,.8,1);
  ix_fill(g,[[-w,top],[w,top],[w*.99,bot],[-w*.99,bot]],mnt,.55); ix_fill(g,[[-w,top],[w,top],[w,top+s*.03],[-w,top+s*.03]],mnt,.35);
  for(const x of [-w*.35,w*.35]) ix_fill(g,[[x-s*.012,top],[x+s*.012,top],[x+s*.012,top+s*.36],[x-s*.012,top+s*.36]],P2,.4);
  const pT=top+s*.4, pB=bot-s*.24; ix_fill(g,[[-pw,pT],[pw,pT],[pw,pB],[-pw,pB]],[234,226,206],.98);
  ix_ink(g,[[-pw,pT],[pw,pT],[pw,pB],[-pw,pB],[-pw,pT]],lw*.6,.5,sd+2);
  g.save(); g.clip(ix_poly([[-pw,pT],[pw,pT],[pw,pB],[-pw,pB]])); const ph=pB-pT, pic=o.pic||'mtn';
  if(pic==='mtn'){ // a tall peak with texture strokes, a falls, pines and a hut at its foot, a far range above
    const pk=[[-pw*1.1,pB-ph*.2],[-pw*.6,pB-ph*.45],[-pw*.3,pB-ph*.7],[-pw*.05,pT+ph*.12],[pw*.25,pB-ph*.66],[pw*.5,pB-ph*.42],[pw*1.1,pB-ph*.28]];
    g.fillStyle=rgba(K,.14); g.fill(ix_poly([...crPts(pk,4),[pw*1.1,pB],[-pw*1.1,pB]])); stroke(g,crPts(pk,5),{w:lw*1.4,k:.7,h:.8,e:.4,tp:1,dry:.35,seed:sd+3,prof:'c'});
    for(let j=0;j<16;j++){ const x=-pw*.7+r()*pw*1.3, y=pT+ph*(.25+r()*.5); if(y<crPt(pk,(x+pw*1.1)/(pw*2.2))[1]) continue; stroke(g,[[x,y],[x-s*.008,y+ph*.08]],{w:lw*.9,k:.4,h:.9,e:.3,tp:1,dry:.5,seed:sd+10+j}); }
    stroke(g,[[pw*.05,pT+ph*.35],[pw*.06,pT+ph*.6]],{w:lw*1.5,k:.15,col:P2,h:1,e:1,tp:1,seed:sd+30});
    for(const [x,hh] of [[-pw*.6,.2],[-pw*.4,.16]]){ const y=pB-ph*.08; stroke(g,[[x,y],[x+s*.004,y-ph*hh]],{w:lw*1.2,k:.85,h:1,e:.6,tp:1,seed:sd+31}); for(let j=0;j<4;j++){ const yy=y-ph*hh*(.5+j*.15); stroke(g,[[x-s*.025,yy],[x+s*.025,yy-s*.004]],{w:lw*1.8,k:.6,h:1,e:.5,tp:1,dry:.4,seed:sd+32+j}); } }
    ix_fill(g,[[pw*.3,pB-ph*.08],[pw*.45,pB-ph*.08],[pw*.42,pB-ph*.13],[pw*.33,pB-ph*.13]],K,.5); stroke(g,[[pw*.28,pB-ph*.125],[pw*.375,pB-ph*.16],[pw*.47,pB-ph*.125]],{w:lw,k:.8,h:1,e:.8,tp:1,seed:sd+40});
    stroke(g,[[-pw,pT+ph*.1],[-pw*.5,pT+ph*.07],[-pw*.2,pT+ph*.09]],{w:lw,k:.3,h:.8,e:.4,tp:1,dry:.5,seed:sd+41}); }
  else if(pic==='portrait'){ g.save(); g.globalAlpha=.9; XFIG.official(g,{x:0,y:pB-ph*.04,h:ph*.86,t:0,o:{},dir:1,walking:false,ph:0,W:0,H:0,L:{}}); g.restore();
    const fy=pB-ph*.04-ph*.86*.88; g.fillStyle=rgba([70,62,56],.55); g.fill(blobPath(0,fy,ph*.045,ph*.05,sd+5,.1)); for(const sg of [-1,1]) stroke(g,[[sg*ph*.03,fy-ph*.012],[sg*ph*.012,fy-ph*.004]],{w:lw*1.4,k:.95,h:1,e:.5,tp:1,seed:sd+6}); }
  else if(pic==='bamboo'){ for(let j=0;j<2;j++){ const x=-pw*.3+j*pw*.5; const P=[[x,pB],[x+s*.01,pT+ph*.4],[x+s*.03,pT+ph*.05]]; stroke(g,crPts(P,6),{w:lw*2.2,k:.8,h:1,e:.7,tp:1,seed:sd+50+j}); for(let k=1;k<6;k++){ const p=crPt(P,k/6); stroke(g,[[p[0]-s*.012,p[1]],[p[0]+s*.012,p[1]]],{w:lw*1.2,k:.9,h:1,e:.6,tp:1,seed:sd+55+k}); } }
    for(let j=0;j<10;j++){ const x=-pw*.2+r()*pw*.9, y=pT+ph*(.1+r()*.5), a=.4+r()*1.2; stroke(g,[[x,y],[x+Math.cos(a)*s*.06,y+Math.sin(a)*s*.03]],{w:lw*3,k:.75,h:1,e:.1,tp:1.3,seed:sd+60+j,prof:'c'}); } }
  else if(pic==='plum'){ const P=[[-pw*1.1,pB-ph*.2],[-pw*.3,pB-ph*.45],[pw*.1,pT+ph*.3],[pw*.6,pT+ph*.1]]; stroke(g,crPts(P,6),{w:lw*3,k:.8,h:1,e:.4,tp:1,dry:.4,seed:sd+70,prof:'c'});
    for(let j=0;j<16;j++){ const p=crPt(P,.2+r()*.8); for(let q=0;q<5;q++){ const a=q*1.257; g.fillStyle=rgba(P2,1); g.beginPath(); g.ellipse(p[0]+Math.cos(a)*s*.008,p[1]+(r()-.5)*s*.04+Math.sin(a)*s*.008,s*.007,s*.006,a,0,6.283); g.fill(); g.strokeStyle=rgba(K,.4); g.lineWidth=.5; g.stroke(); } } }
  else { // calligraphy: a column of large brush characters, built from strokes
    for(let c=0;c<4;c++){ const y=pT+ph*(.1+c*.22); for(let j=0;j<5;j++){ const a=r()*3, l=s*(.03+r()*.05), x=(r()-.5)*pw*.8, yy=y+r()*ph*.15; stroke(g,[[x,yy],[x+Math.cos(a)*l,yy+Math.abs(Math.sin(a))*l]],{w:lw*3.5,k:.85,h:.9,e:.2,tp:1.2,seed:sd+80+c*5+j,prof:'c'}); } } }
  sealStamp&&0; g.restore();
  // a small red seal at the corner of the painting
  ix_fill(g,wob([[pw*.55,pB-s*.07],[pw*.85,pB-s*.07],[pw*.85,pB-s*.035],[pw*.55,pB-s*.035]],s*.002,sd+90),ZHU,.8);
  ix_ink(g,ix_hand([[-w*1.1,top],[w*1.1,top]],s*.002,sd+91),s*.012,.85,sd+91);
  const rb=[[-w*1.12,bot-s*.02],[w*1.12,bot-s*.02],[w*1.12,bot+s*.02],[-w*1.12,bot+s*.02]]; ix_fill(g,rb,[70,46,34],.9);
  for(const sg of [-1,1]) ix_fill(g,blob(sg*w*1.22,bot,s*.03,s*.026,sd+92+sg,.12,9),[200,190,170],.95,1), stroke(g,crPts(blob(sg*w*1.22,bot,s*.03,s*.026,sd+92+sg,.12,9),3),{w:lw*.8,k:.7,h:.9,e:.6,tp:1,seed:sd+94+sg});
}];

/* ---------- a hawk on its stand, tied by a coloured cord ---------- */
function perchedHawk(g,x,y,q,dir,sd){ // feet at (x,y) on the bar; q ≈ the bird's height
  g.save(); g.translate(x,y); g.scale(dir,1); const r=mulberry(sd), lw=Math.max(.8,q*.012), back=[110,86,64], chest=[236,228,208];
  const tail=[[-q*.12,-q*.32],[-q*.3,q*.1],[-q*.2,q*.16],[-q*.04,-q*.28]]; ix_fill(g,tail,back,.85,1);
  for(let j=0;j<4;j++){ const f=.25+j*.18, a=v_lerp([-q*.12,-q*.32],[-q*.27,q*.12],f), b=v_lerp([-q*.04,-q*.28],[-q*.18,q*.15],f); stroke(g,[a,b],{w:q*.03,k:.7,h:.9,e:.6,tp:1,seed:sd+j}); }
  stroke(g,crPts(tail,4),{w:lw,k:.85,h:.9,e:.6,tp:1,seed:sd+5,prof:'c'});
  const body=[[q*.12,-q*.86],[q*.22,-q*.72],[q*.24,-q*.52],[q*.16,-q*.3],[q*.02,-q*.2],[-q*.12,-q*.3],[-q*.2,-q*.55],[-q*.16,-q*.78],[-q*.02,-q*.9]];
  ix_fill(g,body,chest,.98,1);
  // fine barring across the breast
  g.save(); g.clip(new Path2D(cr(body,true))); for(let j=0;j<9;j++){ const yy=-q*(.74-j*.055); for(let k=0;k<4;k++){ const xx=-q*.06+k*q*.07+(j%2)*q*.035; stroke(g,[[xx-q*.025,yy],[xx,yy+q*.012],[xx+q*.025,yy]],{w:lw*.9,k:.55,col:[90,70,52],h:.8,e:.4,tp:1,seed:sd+10+j*4+k}); } } g.restore();
  stroke(g,crPts(body.slice(0,6),5),{w:lw*1.2,k:.85,h:.9,e:.5,tp:1,seed:sd+50,prof:'c'});
  // folded wing over the back, primaries crossing to the tail
  const wing=[[-q*.02,-q*.82],[q*.1,-q*.7],[q*.06,-q*.45],[-q*.08,-q*.25],[-q*.22,-q*.06],[-q*.24,-q*.2],[-q*.2,-q*.5],[-q*.14,-q*.76]];
  ix_fill(g,wing,back,.92,1); ix_fill(g,wing.slice(0,4).concat([[-q*.1,-q*.5]]),K,.18,1);
  for(let j=0;j<5;j++){ const a=[q*(.02-j*.035),-q*(.6-j*.03)], b=[-q*(.18+j*.012),-q*(.08+j*.02)]; stroke(g,[a,v_lerp(a,b,.6),b],{w:lw*.9,k:.6,h:.9,e:.4,tp:1,seed:sd+60+j,prof:'c'}); }
  for(let j=0;j<6;j++){ const c=[-q*.08+r()*q*.12,-q*(.72-r()*.2)]; stroke(g,[[c[0]-q*.03,c[1]],[c[0],c[1]+q*.02],[c[0]+q*.03,c[1]]],{w:lw*.8,k:.5,col:P2,h:.8,e:.4,tp:1,seed:sd+70+j}); }
  stroke(g,crPts(wing,4),{w:lw*1.1,k:.85,h:.9,e:.5,tp:1,seed:sd+80,prof:'c'});
  // head: dark cap, pale brow line, fierce eye, hooked beak with yellow cere
  const hd=[[-q*.1,-q*.82],[-q*.09,-q*.95],[q*.0,-q*1.02],[q*.12,-q*1.0],[q*.18,-q*.93],[q*.17,-q*.85],[q*.08,-q*.8]]; ix_fill(g,hd,chest,.98,1); ix_fill(g,[[-q*.1,-q*.84],[-q*.09,-q*.95],[q*.0,-q*1.02],[q*.12,-q*1.0],[q*.16,-q*.95],[q*.05,-q*.93],[-q*.04,-q*.88]],[70,60,52],.85,1);
  stroke(g,[[q*.0,-q*.925],[q*.06,-q*.935],[q*.13,-q*.925]],{w:lw*1.1,k:.9,col:P2,h:.8,e:.4,tp:1,seed:sd+90});
  ix_fill(g,blob(q*.1,-q*.905,q*.025,q*.022,sd+91,.06,9),[220,180,70],1,1); ix_fill(g,blob(q*.105,-q*.905,q*.012,q*.012,sd+92,.06,8),K,1,1); stroke(g,[[q*.075,-q*.93],[q*.14,-q*.925]],{w:lw*1.4,k:.9,h:1,e:.6,tp:1,seed:sd+93});
  ix_fill(g,[[q*.16,-q*.93],[q*.2,-q*.93],[q*.2,-q*.89],[q*.16,-q*.885]],[226,190,80],.95);
  const bk=[[q*.18,-q*.935],[q*.25,-q*.92],[q*.27,-q*.88],[q*.255,-q*.85],[q*.24,-q*.875],[q*.2,-q*.885]]; ix_fill(g,bk,[60,60,66],.95,1); stroke(g,crPts(bk,4),{w:lw*.8,k:.9,h:.9,e:.5,tp:1,seed:sd+94,prof:'c'});
  stroke(g,crPts(hd.slice(1,6),4),{w:lw*1.1,k:.85,h:.9,e:.5,tp:1,seed:sd+95,prof:'c'}); stroke(g,[[q*.12,-q*.86],[q*.06,-q*.8]],{w:lw*.8,k:.6,h:.8,e:.4,tp:1,seed:sd+96});
  // feathered thighs, yellow tarsi, toes round the bar, black talons
  const th=[[q*.0,-q*.32],[q*.12,-q*.26],[q*.1,-q*.12],[q*.02,-q*.08],[-q*.06,-q*.16]]; ix_fill(g,th,chest,.98,1); for(let j=0;j<5;j++){ const p=crPt(th,j/5); stroke(g,[p,[p[0]-q*.01,p[1]+q*.03]],{w:lw*.8,k:.5,h:.8,e:.3,tp:1,seed:sd+100+j}); }
  for(const dx of [-q*.02,q*.05]){ stroke(g,[[dx,-q*.1],[dx+q*.01,-q*.02]],{w:q*.03,k:.95,col:[226,190,80],h:1,e:.9,tp:1,seed:sd+110}); ix_ink(g,[[dx-q*.014,-q*.1],[dx-q*.004,-q*.02]],lw*.7,.8,sd+111);
    for(const a of [-.4,.5,1.2]){ stroke(g,[[dx+q*.01,-q*.02],[dx+q*.01+Math.cos(a)*q*.05,Math.sin(a)*q*.02]],{w:q*.018,k:.95,col:[226,190,80],h:1,e:.6,tp:1,seed:sd+112}); ix_fill(g,blob(dx+q*.01+Math.cos(a)*q*.06,q*.015,q*.008,q*.012,sd+113,.1,6),K,.95,1); } }
  g.restore();
}
SPRITES.perch=[1.0,1.5,(g,s,o)=>{
  const sd=o.seed||19, lw=Math.max(1,s*.007), wd=[86,56,38], barY=-s*1.0, q=s*.5;
  // cross-footed base, a turned post, the padded bar
  for(const [a,b] of [[[-s*.3,0],[s*.3,0]],[[-s*.16,-s*.04],[s*.16,s*.02]]]) stroke(g,[a,b],{w:s*.04,k:.85,col:wd,h:1,e:.95,tp:1,seed:sd});
  const post=ix_hand([[0,-s*.02],[s*.004,barY]],s*.004,sd+1); stroke(g,post,{w:s*.04,k:.85,col:wd,h:1,e:.95,tp:1,dry:.3,seed:sd+1}); ix_ink(g,post.map(p=>[p[0]-s*.02,p[1]]),lw,.8,sd+2); ix_ink(g,post.map(p=>[p[0]+s*.02,p[1]]),lw,.8,sd+3);
  for(const f of [.15,.55]) ix_fill(g,blob(0,-s*.02+(barY+s*.02)*f,s*.03,s*.012,sd+4,.08,8),wd,.9,1);
  const bar=[[-s*.4,barY-s*.018],[s*.4,barY-s*.02],[s*.4,barY+s*.022],[-s*.4,barY+s*.02]]; ix_fill(g,bar,wd,.85); ix_fill(g,[[-s*.18,barY-s*.024],[s*.18,barY-s*.026],[s*.18,barY+s*.026],[-s*.18,barY+s*.024]],COL.indigo,.75);
  for(let j=0;j<6;j++){ const x=-s*.17+j*s*.068; ix_ink(g,[[x,barY-s*.024],[x+s*.02,barY+s*.024]],lw*.6,.5,sd+5+j); } ix_ink(g,[bar[0],bar[1]],lw*1.2,.85,sd+12); ix_ink(g,[bar[3],bar[2]],lw*1.2,.85,sd+13);
  if(!o.empty) perchedHawk(g,s*.02,barY-s*.02,q,o.dir||1,sd+20);
  // jesses: a coloured silk cord from the hawk's legs, looped round the bar, dropping to a tassel
  const k0=[s*.035,barY-s*.02]; stroke(g,crPts([k0,[s*.06,barY+s*.06],[s*.03,barY+s*.16],[-s*.02,barY+s*.26],[s*.01,barY+s*.34]],6),{w:lw*1.6,k:.9,col:ZHU,h:1,e:.8,tp:1,seed:sd+30,prof:'c'});
  stroke(g,crPts([[s*.05,barY-s*.02],[s*.09,barY+s*.07],[s*.08,barY+s*.18],[s*.11,barY+s*.24]],6),{w:lw*1.3,k:.9,col:COL.teal,h:1,e:.8,tp:1,seed:sd+31,prof:'c'});
  for(let j=0;j<6;j++) stroke(g,[[s*.01,barY+s*.34],[s*.01+(j-2.5)*s*.006,barY+s*.4]],{w:lw*.8,k:.85,col:ZHU,h:1,e:.5,tp:1,seed:sd+32+j});
}];

/* ---------- a river bluff: a crag with a twisted pine, where the current turns into eddies at its foot ---------- */
SPRITES.bluff=[1.5,1.45,(g,s,o)=>{
  const sd=o.seed||23, p=pillar({x:0,ty:-s*1.15,by:0,w:s*.72,seed:sd,dark:o.dark??.85,tex:.45,top:.62,dome:.28,fade:.12,side:o.side||1,lean:o.lean||.15}); place(g,p);
  if(o.pine!==false){ const tx=s*.06, ty=-s*1.1; g.save(); g.translate(tx,ty); const r=mulberry(sd+1);
    const trunk=[[0,s*.05],[-s*.03,-s*.08],[s*.04,-s*.18],[s*.0,-s*.3],[s*.08,-s*.38]]; stroke(g,crPts(trunk,6),{w:s*.03,k:.85,h:1,e:.5,tp:1,dry:.45,seed:sd+2,prof:'c'});
    stroke(g,crPts([[-s*.03,-s*.1],[-s*.16,-s*.16],[-s*.26,-s*.14]],5),{w:s*.016,k:.85,h:1,e:.3,tp:1,dry:.4,seed:sd+3,prof:'c'});
    for(const [cx,cy,rw] of [[-s*.24,-s*.17,.1],[s*.08,-s*.4,.12],[-s*.02,-s*.28,.08],[s*.14,-s*.3,.07]]){ for(let j=0;j<16;j++){ const a=Math.PI*(1.05+j/15*.9), l=s*rw*(.7+r()*.4); stroke(g,[[cx,cy],[cx+Math.cos(a)*l,cy+Math.sin(a)*l*.45]],{w:Math.max(1,s*.004),k:.75,h:1,e:.2,tp:1,seed:sd+10+j}); }
      g.fillStyle=rgba(MALA,.22); g.fill(blobPath(cx,cy-s*.01,s*rw,s*rw*.35,sd+30,.3)); }
    g.restore(); }
}];
// eddies at a rock's foot: broken spirals turning slowly, never closed rings
XACT.eddy=(g,c)=>{ const {o,t,x,y,H,i}=c, n=o.n||4, R=H*(o.r||.05), r=mulberry(30+i);
  for(let k=0;k<n;k++){ const cx=x+(r()-.5)*R*5, cy=y+(r()-.5)*R*.8, rr=R*(.6+r()*.7), ph=t*(.5+r()*.3)+r()*6, P=[];
    for(let j=0;j<=26;j++){ const u=j/26, a=ph+u*Math.PI*2.4, d=rr*(1-u*.7)*(1+.08*Math.sin(u*9+k)); P.push([cx+Math.cos(a)*d,cy+Math.sin(a)*d*.32]); }
    stroke(g,P,{w:Math.max(1,H*.003),k:.45,h:.6,e:.2,tp:1,dry:.3,seed:k+i,prof:'c'}); } };

/* ---------- room dressing: columns at the edges, a beam under the ceiling, a scroll on the wall ---------- */
// all of it in the room's perspective (roomGeo in kit.js: L.room); the floor itself, boards or tiles, is laid in roomMid
SETX.push((g,W,H,sp,L,layer)=>{ if(sp.s!=='room') return;
  const lw=Math.max(1,H*.003), R=L.room;
  if(layer==='mid'){
    if(sp.wall&&R){ // a beam with bracket blocks under the ceiling, along the back wall and on along the side walls toward the viewer
      const {pt,x0,x1,yC}=R, bh=H*.045, kE=1.9; g.fillStyle=rgba(WOOD,.4); g.fillRect(x0,yC,x1-x0,bh);
      for(const x of [x0,x1]){ const q=[[x,yC],pt(x,yC,kE),pt(x,yC+bh,kE),[x,yC+bh]]; g.fillStyle=rgba(WOOD,.46); g.fill(ix_poly(q)); stroke(g,ix_hand([q[3],q[2]],H*.002,83+(x>W/2?1:0)),{w:lw*1.2,k:.7,h:.9,e:.6,tp:1,seed:83}); }
      stroke(g,ix_hand([[x0,yC+bh],[x1,yC+bh]],H*.002,81),{w:lw*1.2,k:.7,h:.9,e:.6,tp:1,seed:81});
      const n=7, st=(x1-x0)/n; for(let k=0;k<n;k++){ const x=x0+st*(k+.5), y0=yC+bh, y1=y0+H*.02; ix_fill(g,[[x-W*.012,y0],[x+W*.012,y0],[x+W*.009,y1],[x-W*.009,y1]],WOOD,.55); ix_ink(g,[[x-W*.012,y0],[x-W*.009,y1],[x+W*.009,y1],[x+W*.012,y0]],lw*.7,.6,82+k); } }
    if(sp.scroll){ const [fx,pic,sz]=sp.scroll; const c=makeSprite('hscroll',{pic,seed:17},W*(sz||.09)); put(g,c,W*fx-c.ax,H*.66-c.ay); }
  }
  // the columns stand on the floor before the side walls: a square stone plinth seen from above (its top and the side turned to the
  // middle run back toward the vanishing point), the shaft rising from the middle of its top, a cap and bracket under the ceiling
  if(layer==='fg'&&sp.cols){ const vx=W/2, vy=H*(L.hz??.4); for(const fx of sp.cols){ const x=W*fx, w=W*.032, top=H*.04, bot=H*.83, sd=(fx*100)|0;
      const hw=w*1.32, yt=bot+H*.016, yb=bot+H*.06, d=hw*2, m=W/(W+d), mc=W/(W+d/2), B=(px,py,mm)=>[vx+(px-vx)*mm,vy+(py-vy)*mm], ys=vy+(yt-vy)*mc, st=[176,172,162];
      const side=x<vx?1:-1, sx=x+side*hw, fs=[[sx,yt],[sx,yb],B(sx,yb,m),B(sx,yt,m)], tp=[[x-hw,yt],[x+hw,yt],B(x+hw,yt,m),B(x-hw,yt,m)], fr=[[x-hw,yt],[x+hw,yt],[x+hw,yb],[x-hw,yb]];
      ix_fill(g,fs,st,.95); ix_fill(g,fs,K,.3); ix_fill(g,fr,st,.95); ix_fill(g,fr,K,.16); ix_fill(g,tp,st,.95); ix_fill(g,tp,K,.04);
      ix_ink(g,[...fr,fr[0]],lw*1.1,.8,sd+12); ix_ink(g,[tp[0],tp[3],tp[2],tp[1]],lw*.9,.7,sd+14); ix_ink(g,[fs[1],fs[2],fs[3]],lw*.9,.7,sd+15);
      const gr=g.createLinearGradient(x-w,0,x+w,0); gr.addColorStop(0,rgba(WOOD,.62)); gr.addColorStop(.35,rgba([150,80,56],.7)); gr.addColorStop(1,rgba([60,34,26],.85)); g.fillStyle=gr;
      const sh=[[x-w*.94,top],[x+w*.94,top],[x+w,ys],[x-w,ys]]; g.fill(ix_poly(sh)); g.fillStyle=rgba(K,.25); g.beginPath(); g.ellipse(x,ys,w*1.05,w*.22,0,0,6.283); g.fill();
      stroke(g,ix_hand([[x-w*.94,top],[x-w,ys]],H*.002,sd),{w:lw*1.4,k:.85,h:.9,e:.7,tp:1,dry:.3,seed:sd}); stroke(g,ix_hand([[x+w*.94,top],[x+w,ys]],H*.002,sd+1),{w:lw*1.6,k:.9,h:.9,e:.7,tp:1,dry:.3,seed:sd+1});
      for(let j=0;j<5;j++){ const xx=x-w*.5+j*w*.25; stroke(g,ix_hand([[xx,top+H*.05],[xx+w*.02,ys-H*.03]],H*.003,sd+5+j),{w:lw*.5,k:.15,h:.8,e:.4,tp:1,dry:.7,seed:sd+5+j}); }
      const cap=[[x-w*1.35,top+H*.05],[x+w*1.35,top+H*.05],[x+w*1.1,top+H*.085],[x-w*1.1,top+H*.085]]; ix_fill(g,cap,WOOD,.85); ix_ink(g,[...cap,cap[0]],lw,.8,sd+13);
      ix_fill(g,[[x-w*1.6,top],[x+w*1.6,top],[x+w*1.45,top+H*.05],[x-w*1.45,top+H*.05]],[70,46,34],.9); } }
});

/* ---------- a patch of bean plants: trifoliate leaves, hanging pods, a back row paler ---------- */
SPRITES.beans=[2.1,.42,(g,s,o)=>{ const sd=o.seed||29, r=mulberry(sd), lw=Math.max(.8,s*.004), aut=o.autumn!==false;
  for(const row of [0,1]){ const n=row?11:14, sc=row?1:.72, yb=row?0:-s*.08, al=row?1:.6;
    for(let k=0;k<n;k++){ const x=-s+(k+.5+(r()-.5)*.6)*2*s/n, h=s*(.16+r()*.08)*sc, lean=(r()-.5)*.25, top=[x+h*lean,yb-h];
      stroke(g,crPts([[x,yb],[x+h*lean*.4,yb-h*.5],top],4),{w:lw*1.2,k:.75*al,col:[96,110,70],h:1,e:.5,tp:1,seed:sd+k});
      for(let j=0;j<5;j++){ const u=.3+j*.16, p=crPt([[x,yb],[x+h*lean*.4,yb-h*.5],top],u), sg=j%2?1:-1, pe=[p[0]+sg*h*.25,p[1]-h*.08];
        stroke(g,[p,pe],{w:lw*.7,k:.6*al,col:[96,110,70],h:1,e:.6,tp:1,seed:sd+40+j});
        for(const a of [-.7,0,.7]){ const ang=(sg>0?-.3:Math.PI+.3)+a, L=h*(.22+r()*.06)*sc, c=[pe[0]+Math.cos(ang)*L*.5,pe[1]+Math.sin(ang)*L*.5], yel=aut&&r()<.35;
          const ca=Math.cos(ang), sa=Math.sin(ang), lp=(u,v)=>[pe[0]+ca*u*L-sa*v*L,pe[1]+sa*u*L+ca*v*L], lf=[lp(.08,0),lp(.35,-.2),lp(.7,-.14),[...lp(1,0),1],lp(.7,.15),lp(.35,.21)]; ix_fill(g,lf,yel?[190,168,104]:[112,132,96],(yel?.7:.62)*al,1); stroke(g,crPts([...lf,lf[0]],3),{w:lw*.5,k:.45*al,h:.8,e:.5,tp:1,seed:sd+k+j}); stroke(g,[[pe[0],pe[1]],[pe[0]+Math.cos(ang)*L*.85,pe[1]+Math.sin(ang)*L*.85]],{w:lw*.5,k:.4*al,h:1,e:.6,tp:1,seed:sd+j}); } }
      // pods in clusters at the leaf joints
      for(let j=0;j<(row?4:2);j++){ const p=crPt([[x,yb],[x+h*lean*.4,yb-h*.5],top],.3+r()*.4), a=Math.PI*.5+(r()-.5)*1.2, L=h*.22;
        const pod=[p,[p[0]+Math.cos(a)*L*.5+L*.12,p[1]+Math.sin(a)*L*.5],[p[0]+Math.cos(a)*L,p[1]+Math.sin(a)*L]]; stroke(g,crPts(pod,4),{w:lw*2.6,k:.85*al,col:aut?[186,160,96]:[140,160,96],h:.8,e:.3,tp:1,seed:sd+90+j,prof:'c'}); stroke(g,crPts(pod,4),{w:lw*.6,k:.6*al,h:.8,e:.3,tp:1,seed:sd+95+j}); } } }
  for(let k=0;k<30;k++){ const x=-s+r()*2*s; stroke(g,[[x,s*.004],[x+s*.03,s*.002]],{w:lw*.8,k:.35,h:.8,e:.4,tp:1,dry:.5,seed:sd+200+k}); }
}];

/* ---------- a low rounded hill (a "tortoise back"): soft wash, hemp-fibre strokes, moss dots, a few trees on the crown ---------- */
SPRITES.knoll=[1.7,.55,(g,s,o)=>{ const sd=o.seed||31, r=mulberry(sd), lw=Math.max(.8,s*.005), hh=s*(o.hh||.32);
  const top=[]; for(let k=0;k<=24;k++){ const u=k/24, x=-s*.8+u*s*1.6, y=-hh*Math.pow(Math.sin(Math.PI*u),.7)*(1+.06*Math.sin(u*17+sd))-hh*.08*Math.sin(u*Math.PI*3+sd); top.push([x,y]); }
  const body=new Path2D(); top.forEach((p,i)=>i?body.lineTo(p[0],p[1]):body.moveTo(p[0],p[1])); body.lineTo(s*.8,0); body.lineTo(-s*.8,0); body.closePath();
  const gr=g.createLinearGradient(0,-hh,0,0); gr.addColorStop(0,rgba(o.ochre?[176,112,72]:o.green?[110,134,108]:K,o.ochre?.5:o.green?.45:.32)); gr.addColorStop(1,rgba(K,.04)); g.fillStyle=gr; g.fill(body);
  stroke(g,top,{w:lw*1.6,k:.75,h:.8,e:.5,tp:1,dry:.35,seed:sd,prof:'c'});
  for(let k=0;k<22;k++){ const u=.08+r()*.84, p=crPt(top,u), d=hh*(.1+r()*.6), x=p[0]+(r()-.5)*s*.04; stroke(g,crPts([[x,p[1]+d*.15],[x+(u-.5)*s*.06,p[1]+d*.6],[x+(u-.5)*s*.1,p[1]+d]],4),{w:lw*.9,k:.35,h:.8,e:.3,tp:1,dry:.6,seed:sd+10+k,prof:'c'}); }
  for(let k=0;k<26;k++){ const p=crPt(top,.1+r()*.8); g.fillStyle=rgba(K,.55+r()*.35); g.beginPath(); g.ellipse(p[0]+(r()-.5)*s*.02,p[1]+r()*hh*.08,s*(.004+r()*.004),s*(.003+r()*.003),r()*3,0,6.283); g.fill(); }
  for(let k=0;k<(o.trees??4);k++){ const p=crPt(top,.25+k*.15+r()*.08), th=s*(.06+r()*.05); stroke(g,[[p[0],p[1]+s*.005],[p[0]+s*.004,p[1]-th]],{w:lw*1.2,k:.8,h:1,e:.6,tp:1,seed:sd+60+k});
    for(let j=0;j<7;j++){ const a=-Math.PI*(.15+r()*.7); g.fillStyle=rgba(K,.5+r()*.3); g.beginPath(); g.ellipse(p[0]+Math.cos(a)*th*.35,p[1]-th*.75+Math.sin(a)*th*.3,th*.12,th*.06,a,0,6.283); g.fill(); } }
}];

/* ---------- a sandbar curving like an earring, the green water going round it ---------- */
SPRITES.sandbar=[2.2,.3,(g,s,o)=>{ const sd=o.seed||37, r=mulberry(sd), lw=Math.max(.8,s*.004), n1=noise1(sd);
  // a low islet seen across the water, like everything else in the picture: a level waterline, a long back barely humped,
  // pale sand shaded with a little ink, reeds along the top, the water's lines broken where they meet it
  const top=[], N=40, hh=s*.085; for(let k=0;k<=N;k++){ const u=k/N, e=Math.pow(Math.sin(Math.PI*u),.55); top.push([-s*.98+u*s*1.96,-hh*e*(.55+.6*fbm(n1,u*3.2,3))]); }
  const sh=new Path2D(); sh.moveTo(-s*.98,0); top.forEach(p=>sh.lineTo(p[0],p[1])); sh.lineTo(s*.98,0); sh.closePath(); sh.bb=[-s,-hh*1.3,s,0];
  g.fillStyle=rgba(P2,.96); g.fill(sh); g.fillStyle=rgba([222,206,172],.55); g.fill(sh);
  g.save(); g.clip(sh); const gr=g.createLinearGradient(0,-hh,0,0); gr.addColorStop(0,rgba(K,0)); gr.addColorStop(1,rgba(K,.16)); g.fillStyle=gr; g.fillRect(-s,-hh*1.4,s*2,hh*1.4);
  for(let k=0;k<5;k++) wash(g,blobPath(-s*.8+r()*s*1.6,-hh*(.1+r()*.3),s*(.08+r()*.12),hh*.3,sd+k,.3),K,.06+r()*.06,s*.012,.1);
  for(let k=0;k<26;k++){ const x=-s*.9+r()*s*1.8, y=-hh*r()*.5; stroke(g,[[x,y],[x+s*(.02+r()*.05),y+hh*.03]],{w:lw*.8,k:.12+r()*.2,h:.6,e:.2,tp:1,dry:.6,seed:sd+60+k}); } g.restore();
  let i=0; while(i<N){ const m=3+Math.floor(r()*7), seg=top.slice(i,i+m+1); if(seg.length>1&&r()>.15) stroke(g,seg,{w:lw*(1+r()),k:.5+r()*.25,h:.7,e:.3,tp:1,dry:.45,seed:sd+i}); i+=m; }
  stroke(g,[[-s*.99,0],[-s*.3,s*.004],[s*.4,0],[s*.99,s*.003]],{w:lw*1.5,k:.55,h:.6,e:.4,tp:1,dry:.5,seed:sd+3});
  for(let k=0;k<9;k++){ const x=-s*.95+r()*s*1.7, y=s*(.012+r()*.035), L=s*(.06+r()*.14); stroke(g,[[x,y],[x+L*.5,y-s*.002],[x+L,y]],{w:lw*.8,k:.22+r()*.14,h:.5,e:.2,tp:1,dry:.5,seed:sd+80+k}); }
  if(!o.bare) for(let k=0;k<12;k++){ const u=.1+r()*.8, p=top[Math.round(u*N)], nb=3+Math.floor(r()*3); for(let j=0;j<nb;j++){ const a=-1.57+(j-(nb-1)/2)*.32+(r()-.5)*.2, l=s*(.03+r()*.035);
    stroke(g,[[p[0]+j*s*.004,p[1]+s*.004],[p[0]+j*s*.004+Math.cos(a)*l*.5,p[1]+Math.sin(a)*l*.55],[p[0]+j*s*.004+Math.cos(a)*l*1.15,p[1]+Math.sin(a)*l]],{w:lw*.9,k:.55,col:[92,104,74],h:.8,e:.1,tp:1.3,seed:sd+10+k*3+j}); } }
}];

/* ---------- a fowler's net: two leaning bamboo poles, the mesh sagging between, a bird caught in it ---------- */
SPRITES.mistnet=[1.7,1.0,(g,s,o)=>{ const sd=o.seed||41, r=mulberry(sd), lw=Math.max(.8,s*.004), L=[-s*.7,0], R=[s*.72,0], Lt=[-s*.66,-s*.9], Rt=[s*.75,-s*.86];
  for(const [a,b,k] of [[L,Lt,0],[R,Rt,1]]){ stroke(g,ix_hand([a,b],s*.004,sd+k),{w:s*.018,k:.85,col:[150,140,90],h:1,e:.9,tp:1,seed:sd+k}); for(let j=1;j<6;j++){ const p=v_lerp(a,b,j/6); ix_ink(g,[[p[0]-s*.01,p[1]],[p[0]+s*.01,p[1]]],lw,.8,sd+5+j); } }
  const top=u=>[lerp(Lt[0],Rt[0],u),lerp(Lt[1],Rt[1],u)+Math.sin(Math.PI*u)*s*.08], bot=u=>[lerp(L[0]+s*.03,R[0]-s*.03,u),-s*.12+Math.sin(Math.PI*u)*s*.03];
  for(let k=0;k<=22;k++){ const u=k/22, a=top(u), b=bot(Math.min(1,u+.12)), c=bot(Math.max(0,u-.12)); ix_ink(g,[a,v_lerp(a,b,.5),b],lw*.5,.45,sd+20+k); ix_ink(g,[a,v_lerp(a,c,.5),c],lw*.5,.45,sd+50+k); }
  ix_ink(g,Array.from({length:21},(_,k)=>top(k/20)),lw*1.1,.8,sd+80); ix_ink(g,Array.from({length:21},(_,k)=>bot(k/20)),lw,.65,sd+81);
  for(let k=0;k<8;k++){ const p=[lerp(L[0],R[0],r()),-s*.02+(r()-.5)*s*.02], a=r()*3; stroke(g,[p,[p[0]+Math.cos(a)*s*.04,p[1]-Math.abs(Math.sin(a))*s*.015]],{w:lw*2,k:.8,col:k%2?COL.verm:COL.ochre,h:1,e:.1,tp:1.3,seed:sd+90+k,prof:'c'}); }
  if(o.bird!==false){ g.save(); g.translate(s*.12,-s*.45); g.rotate(.5); figDraw(g,'pheasant',0,0,s*.55,1,{paint:true}); g.restore();
    for(let k=0;k<6;k++){ const u=.42+k*.03, a=top(u), b=bot(u+.1); ix_ink(g,[v_lerp(a,b,.35),v_lerp(a,b,.62)],lw*.6,.55,sd+100+k); } }
}];

/* ---------- more room dressing: a panelled wainscot along the walls, and a warm/cool plaster tone that varies scene to scene ---------- */
// the dado runs along the back wall and on along the side walls toward the viewer, its panels closing up as they recede
SETX.push((g,W,H,sp,L,layer)=>{ if(sp.s!=='room'||layer!=='mid'||!sp.wall||!L.room) return;
  const R=L.room, {pt,x0,x1,yF,yC}=R, kE=1.9, r=mulberry((sp.seed||7)*13+((sp.a||[]).length)*7), tone=r()<.5?[180,150,110]:[120,130,140];
  g.save(); { const wl=new Path2D(); wl.addPath(R.back); wl.addPath(R.left); wl.addPath(R.right); g.clip(wl); } g.fillStyle=rgba(tone,.08); g.fillRect(-W,yC,W*3,yF-yC); g.restore();
  const y0=H*.66, y1=yF, wd=[110,70,50], lw=Math.max(1,H*.0025), n=Math.max(5,Math.round((x1-x0)/(W*1.1/9))), pw=(x1-x0)/n;
  g.fillStyle=rgba(wd,.22); g.fillRect(x0,y0,x1-x0,y1-y0);
  stroke(g,ix_hand([[x0,y0],[x1,y0]],H*.002,301),{w:lw*1.6,k:.7,h:.9,e:.6,tp:1,seed:301}); stroke(g,ix_hand([[x0,y0+H*.012],[x1,y0+H*.012]],H*.002,302),{w:lw*.8,k:.5,h:.9,e:.6,tp:1,seed:302});
  for(let k=0;k<n;k++){ const xa=x0+k*pw+W*.012, xb=xa+pw-W*.024; const q=[[xa,y0+H*.025],[xb,y0+H*.025],[xb,y1-H*.015],[xa,y1-H*.015]];
    g.fillStyle=rgba(K,.05); g.fill(ix_poly(q)); stroke(g,[...q,q[0]],{w:lw*.7,k:.45,h:.9,e:.6,tp:1,seed:310+k,prof:'i'});
    const cx=(xa+xb)/2, cy=(y0+y1)/2+H*.005; stroke(g,crPts([[cx-W*.02,cy],[cx,cy-H*.012],[cx+W*.02,cy],[cx,cy+H*.012],[cx-W*.02,cy]],4),{w:lw*.6,k:.3,h:.9,e:.6,tp:1,seed:330+k,prof:'c'}); }
  for(const [x,sg] of [[x0,-1],[x1,1]]){ // the side walls: the same band in perspective; a panel every pw of depth (k: depth ratio, nearer = larger)
    const band=[[x,y0],pt(x,y0,kE),pt(x,y1,kE),[x,y1]]; g.fillStyle=rgba(wd,.24); g.fill(ix_poly(band));
    stroke(g,ix_hand([[x,y0],pt(x,y0,kE)],H*.002,303+sg),{w:lw*1.6,k:.7,h:.9,e:.6,tp:1,seed:303}); stroke(g,ix_hand([[x,y0+H*.012],pt(x,y0+H*.012,kE)],H*.002,305+sg),{w:lw*.8,k:.5,h:.9,e:.6,tp:1,seed:305});
    for(let j=0;j<12;j++){ const ka=1/(1-(j*pw+W*.012)/W), kb=1/(1-((j+1)*pw-W*.012)/W); if(ka>kE) break;
      const q=[pt(x,y0+H*.025,ka),pt(x,y0+H*.025,kb),pt(x,y1-H*.015,kb),pt(x,y1-H*.015,ka)]; g.fillStyle=rgba(K,.05); g.fill(ix_poly(q)); stroke(g,[...q,q[0]],{w:lw*.7,k:.42,h:.9,e:.6,tp:1,seed:340+j,prof:'i'}); } }
});

/* ---------- an open doorway in a windowless room: frame and threshold, the garden beyond — a ridge, a tree, the light ---------- */
// an opening in the back wall: what lies beyond (the sky by the time of day, the far hills on the horizon, the yard) seen through it, the
// wall's thickness on the side facing the middle and the head seen from below, the threshold from above, the timber frame on the wall's face
SETX.push((g,W,H,sp,L,layer)=>{ if(sp.s!=='room'||layer!=='mid'||sp.win!==false||sp.door===false) return;
  const left=(sp.side||'right')==='right', x0=W*(left?.1:.72), w=W*.17, top=H*.2, bot=H*.8, r=mulberry((sp.seed||7)+91), lw=Math.max(1,H*.003), tm=sp.tm||'day';
  const R=L.room, hz=H*(L.hz??.4), kO=R?R.kO:1, P=(x,y)=>R?R.pt(x,y,kO):[x,y], [a0,b0]=P(x0,top), [a1,b1]=P(x0+w,bot), vx0=Math.max(x0,a0), vy0=Math.max(top,b0), vx1=Math.min(x0+w,a1), vy1=Math.min(bot,b1);
  L.doorV=[vx0,vy0,vx1-vx0,vy1-vy0];
  g.save(); g.beginPath(); g.rect(vx0,vy0,vx1-vx0,vy1-vy0); g.clip(); g.fillStyle=rgba(P2,1); g.fillRect(x0,top,w,bot-top); roomSky(g,W,H,tm,L.hz??.4);
  const Rd=[]; for(let k=0;k<=12;k++){ const u=k/12; Rd.push([x0+u*w,hz-H*(.035+.04*Math.sin(u*3+r()*2)+r()*.015)]); } g.fillStyle=rgba(K,tm==='night'?.3:.12); g.fill(ix_poly([...Rd,[x0+w,hz+H*.01],[x0,hz+H*.01]])); stroke(g,Rd,{w:lw,k:.45,h:.8,e:.5,tp:1,dry:.4,seed:5});
  { const yd=g.createLinearGradient(0,hz,0,bot), gc=tm==='night'?K:[120,112,80]; yd.addColorStop(0,rgba(gc,tm==='night'?.3:.12)); yd.addColorStop(1,rgba(gc,tm==='night'?.36:.24)); g.fillStyle=yd; g.fillRect(x0,hz,w,bot-hz); }
  for(let k=0;k<3;k++){ const yy=hz+(b1-hz)*(.3+k*.25); stroke(g,[[x0,yy],[x0+w,yy+H*.002]],{w:lw*.7,k:.15,h:.6,e:.4,tp:1,dry:.5,seed:20+k}); }
  if(tm==='night'){ g.fillStyle=rgba(P2,.9); g.fill(blobPath(x0+w*.7,H*.27,H*.02,H*.02,9,.08)); }
  else { const tx=x0+w*(.3+r()*.4), ty=hz+(b1-hz)*.45; stroke(g,[[tx,ty],[tx+w*.03,ty-H*.24]],{w:lw*2,k:.8,h:1,e:.5,tp:1,seed:6}); for(let k=0;k<20;k++){ const a=r()*6.28, d=Math.sqrt(r())*w*.22; g.fillStyle=rgba(K,.3+r()*.3); g.beginPath(); g.ellipse(tx+w*.03+Math.cos(a)*d,ty-H*.28+Math.sin(a)*d*.6,H*.008,H*.004,a,0,6.283); g.fill(); } }
  g.restore();
  // the wall's thickness: the jamb facing the middle, the head from below, the threshold from above
  const wc=R&&R.wc||[104,96,82], F=[]; if(x0<W/2) F.push([[[x0,top],[a0,b0],[a0,b1],[x0,bot]],.14]); if(x0+w>W/2) F.push([[[x0+w,top],[a1,b0],[a1,b1],[x0+w,bot]],.14]);
  F.push([[[x0,top],[x0+w,top],[a1,b0],[a0,b0]],.22]);
  for(const [Q,dk] of F){ const p=ix_poly(Q); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(wc,.42); g.fill(p); g.fillStyle=rgba(K,dk); g.fill(p); }
  { const th=ix_poly([[x0,bot],[x0+w,bot],[a1,b1],[a0,b1]]); g.fillStyle=rgba(P2,1); g.fill(th); g.fillStyle=rgba([150,140,120],.5); g.fill(th); stroke(g,[[a0,b1],[a1,b1]],{w:lw,k:.6,h:1,e:.9,tp:1,seed:12}); }
  const wd=[120,64,44]; for(const xx of [x0,x0+w]) stroke(g,[[xx,top-H*.01],[xx,bot]],{w:H*.014,k:.85,col:wd,h:1,e:.9,tp:1,seed:7});
  stroke(g,[[x0-H*.01,top],[x0+w+H*.01,top]],{w:H*.016,k:.85,col:wd,h:1,e:.9,tp:1,seed:8}); stroke(g,[[x0,bot-H*.005],[x0+w,bot-H*.005]],{w:H*.01,k:.8,col:wd,h:1,e:.9,tp:1,seed:9});
  for(const sg of [0,1]){ g.fillStyle=rgba([150,90,60],.5); g.fillRect(sg?x0+w+H*.007:x0-W*.035,top,W*.028,bot-top); stroke(g,[[sg?x0+w+H*.007:x0-W*.035,top],[sg?x0+w+H*.007:x0-W*.035,bot]],{w:lw,k:.7,h:1,e:.9,tp:1,seed:10+sg}); } });

// ===== 89g: a stone-lined canal in perspective with its sluice gate, and paddy fields with dikes and rows of seedlings
// shared perspective: depth d in [0,1] from the near edge to the horizon; sc(d) is how much things shrink there
const persp=(H,hy,y0,k=7)=>{ const sc=d=>1/(1+k*d); return { sc, y:d=>hy+(y0-hy)*sc(d) }; };
XACT.canal2=(g,c)=>{ const {o,t,W,H,i,L}=c, hy=H*(o.hy??.56), y0=H*1.04, vx=W*(o.vx??.64), xl=W*(o.near?o.near[0]:.02), xr=W*(o.near?o.near[1]:.6), P=persp(H,hy,y0,o.k||7);
  const bend=d=>Math.sin(d*Math.PI)*W*(o.bend??.03);
  const X=(x0,d)=>vx+(x0-vx)*P.sc(d)+bend(d), lw=Math.max(1,H*.003), key='_cnl'+i+'_'+Math.round(W);
  if(!L[key]){ const [cv,cg]=mk(W,H); const r=mulberry(70+i), D=[]; for(let j=0;j<=60;j++) D.push(Math.pow(j/60,1.2));
    const faceW=d=>H*.05*P.sc(d), faceH=d=>H*.035*P.sc(d);
    const Lt=D.map(d=>[X(xl,d),P.y(d)]), Rt=D.map(d=>[X(xr,d),P.y(d)]), Lw=D.map(d=>[X(xl,d)+faceW(d),P.y(d)+faceH(d)]), Rw=D.map(d=>[X(xr,d)-faceW(d),P.y(d)+faceH(d)]);
    // water: pale, darker near the banks, lighter toward the far end
    const wp=new Path2D(crShape(Lw,Rw)); const gr=cg.createLinearGradient(0,y0,0,hy); gr.addColorStop(0,rgba([150,176,170],.55)); gr.addColorStop(1,rgba([200,212,206],.4)); cg.fillStyle=gr; cg.fill(wp);
    cg.save(); cg.clip(wp); for(let j=0;j<40;j++){ const d=Math.pow(r(),1.4), u=r(), y=P.y(d)+faceH(d)*1.2, x=lerp(X(xl,d)+faceW(d),X(xr,d)-faceW(d),u); stroke(cg,[[x-W*.05*P.sc(d),y],[x+W*.05*P.sc(d),y+H*.002]],{w:lw*P.sc(d)*1.5+.5,k:.18,col:P2,h:.6,e:.3,tp:1,seed:200+j}); } cg.restore();
    // the stone facing of each bank: a dressed face with courses and joints, the coping on top
    for(const [T,Wt,sg] of [[Lt,Lw,1],[Rt,Rw,-1]]){ cg.fillStyle=rgba([174,170,160],.85); cg.fill(new Path2D(crShape(T,Wt))); cg.fillStyle=rgba(K,sg>0?.08:.18); cg.fill(new Path2D(crShape(T,Wt)));
      for(const f of [.35,.68]){ const C=T.map((p,j)=>v_lerp(p,Wt[j],f)); stroke(cg,C,{w:lw*.8,k:.4,h:.8,e:.6,tp:1,dry:.3,seed:210+f*10+sg}); }
      for(let j=0;j<D.length;j+=2){ const a=T[j], b=Wt[j], m=v_lerp(a,b,.35), n=v_lerp(a,b,.68), off=(j/2)%2; stroke(cg,off?[a,m]:[m,n],{w:lw*.6*P.sc(D[j])+.4,k:.4,h:.8,e:.6,tp:1,seed:220+j}); }
      stroke(cg,T,{w:lw*1.6,k:.85,h:.9,e:.4,tp:1,dry:.25,seed:230+sg,prof:'c'}); stroke(cg,Wt,{w:lw*1.2,k:.75,h:.9,e:.4,tp:1,dry:.3,seed:240+sg,prof:'c'});
      // grass and a path along the top of the bank
      for(let j=0;j<46;j++){ const d=Math.pow(r(),1.3), p=[X(sg>0?xl:xr,d)-sg*W*.008*P.sc(d),P.y(d)], l=H*.03*P.sc(d)*(.6+r()*.6); stroke(cg,[p,[p[0]+(r()-.5)*l*.6,p[1]-l]],{w:lw*P.sc(d)+.5,k:.6,col:[100,110,80],h:1,e:.1,tp:1.4,seed:250+j}); } }
    // little ditches drawn off the far bank into the fields
    for(const d of o.ditch||[]){ const p=[X(xr,d),P.y(d)], s_=P.sc(d); const P1=[p,[p[0]+W*.06*s_,p[1]-H*.004],[p[0]+W*.16*s_,p[1]-H*.01]]; stroke(cg,P1,{w:H*.02*s_,k:.4,col:[150,176,170],h:1,e:.6,tp:1,seed:260}); stroke(cg,P1.map(q=>[q[0],q[1]-H*.008*s_]),{w:lw*s_+.5,k:.6,h:.9,e:.5,tp:1,seed:261}); stroke(cg,P1.map(q=>[q[0],q[1]+H*.008*s_]),{w:lw*s_+.5,k:.6,h:.9,e:.5,tp:1,seed:262}); }
    if(o.gate!=null){ const d=o.gate, s_=P.sc(d), ya=P.y(d), xa=X(xl,d), xb=X(xr,d), ph=H*.36*s_, pw=W*.03*s_, GW=[128,106,84];
      // two stone piers, a timber lintel with a windlass, the gate planks half raised, water pouring out beneath
      for(const [x,sg] of [[xa+W*.012*s_,1],[xb-W*.012*s_,-1]]){ const q=[[x-pw,ya+H*.04*s_],[x-pw,ya-ph],[x+pw,ya-ph],[x+pw,ya+H*.04*s_]]; cg.fillStyle=rgba([170,166,156],.95); cg.fill(ix_poly(q)); cg.fillStyle=rgba(K,.16); cg.fill(ix_poly([[x+pw*.2,q[0][1]],[x+pw*.2,q[1][1]],q[2],q[3]]));
        for(let j=1;j<5;j++){ const y=ya+H*.04*s_-(ph+H*.04*s_)*j/5; stroke(cg,[[x-pw,y],[x+pw,y]],{w:lw*.7*s_+.4,k:.45,h:.8,e:.6,tp:1,seed:270+j}); }
        stroke(cg,[q[0],q[1],q[2],q[3]],{w:lw*1.4*s_+.6,k:.85,h:.9,e:.6,tp:1,seed:280+sg,prof:'i'}); }
      const ly=ya-ph-H*.012*s_; cg.fillStyle=rgba(GW,.9); cg.fill(ix_poly([[xa-pw*.6,ly],[xb+pw*.6,ly],[xb+pw*.6,ly+H*.02*s_],[xa-pw*.6,ly+H*.02*s_]])); stroke(cg,[[xa-pw*.6,ly],[xb+pw*.6,ly]],{w:lw*1.4*s_+.6,k:.85,h:.9,e:.6,tp:1,seed:290});
      const dm=(xa+xb)/2, dy2=ly-H*.025*s_; cg.fillStyle=rgba([120,96,74],.9); cg.fill(ix_poly([[dm-W*.05*s_,dy2-H*.012*s_],[dm+W*.05*s_,dy2-H*.012*s_],[dm+W*.05*s_,dy2+H*.012*s_],[dm-W*.05*s_,dy2+H*.012*s_]]));
      for(const sg of [-1,1]){ stroke(cg,[[dm+sg*W*.05*s_,dy2],[dm+sg*W*.07*s_,dy2],[dm+sg*W*.07*s_,dy2-H*.03*s_]],{w:lw*1.3*s_+.6,k:.85,h:1,e:.8,tp:1,seed:291+sg}); stroke(cg,[[dm+sg*W*.045*s_,ly],[dm+sg*W*.045*s_,dy2]],{w:lw*2*s_+.6,k:.85,col:GW,h:1,e:.9,tp:1,seed:293+sg}); }
      const gt=ly+H*.02*s_+(ph*.45), gb=ya+H*.03*s_, gl=xa+W*.012*s_+pw, gr2=xb-W*.012*s_-pw, open=o.open??.35, pb=lerp(gb,gt,open);
      cg.fillStyle=rgba(GW,.75); cg.fill(ix_poly([[gl,gt],[gr2,gt],[gr2,pb],[gl,pb]])); for(const x of [gl,gr2]) stroke(cg,[[x,ly+H*.02*s_],[x,gb]],{w:lw*1.6*s_+.6,k:.8,col:[90,72,50],h:1,e:.9,tp:1,seed:305}); for(let j=1;j<6;j++){ const y=lerp(gt,pb,j/6); stroke(cg,[[gl,y],[gr2,y]],{w:lw*.8*s_+.4,k:.6,h:.9,e:.6,tp:1,seed:300+j}); }
      stroke(cg,[[gl,pb],[gr2,pb]],{w:lw*1.3*s_+.6,k:.85,h:.9,e:.6,tp:1,seed:310}); for(const x of [lerp(gl,gr2,.3),lerp(gl,gr2,.7)]) stroke(cg,[[x,gt-H*.03*s_],[x,pb]],{w:lw*s_+.5,k:.7,col:[90,72,50],h:1,e:.9,tp:1,seed:311});
      L['_gate'+i]={gl,gr2,pb,gb,s_,ya}; }
    L[key]=cv; }
  put(g,L[key],0,0);
  // the current: soft streaks drifting toward us; at the gate, foam tumbling out from under the planks
  const n=o.flow||26, r=mulberry(90+i), gs=L['_gate'+i], dmin=gs?o.gate:1;
  for(let j=0;j<n;j++){ const sp=.035+r()*.02, d=(((r()-t*sp)%1)+1)%1*dmin, u=.15+r()*.7, s_=P.sc(d), y=P.y(d)+H*.04*s_, x=lerp(X(xl,d)+H*.05*s_,X(xr,d)-H*.05*s_,u), l=W*.05*s_;
    stroke(g,[[x-l,y-H*.002*s_],[x,y],[x+l*.7,y+H*.003*s_]],{w:Math.max(.6,lw*1.2*s_),k:.4,h:.6,e:.2,tp:1,dry:.3,seed:j+i,prof:'c'}); }
  if(gs){ for(let j=0;j<10;j++){ const u=(j+.5)/10, x=lerp(gs.gl,gs.gr2,u), ph=(t*1.6+j*.37)%1, y=gs.gb-(gs.gb-gs.pb)*.3+ph*H*.03*gs.s_; stroke(g,[[x,y],[x+(r()-.5)*W*.01*gs.s_,y+H*.02*gs.s_]],{w:Math.max(.8,H*.006*gs.s_),k:.75*(1-ph),col:P2,h:1,e:.2,tp:1,seed:400+j}); } }
};

XACT.paddies2=(g,c)=>{ const {o,t,W,H,i,L}=c, key='_pdy'+i+'_'+Math.round(W);
  if(!L[key]){ const [cv,cg]=mk(W,H), r=mulberry(110+i), hy=H*(o.hy??.6), y0=H*1.08, vx=W*(o.vx??.5), P=persp(H,hy,y0,o.k||6), lw=Math.max(1,H*.003), grown=o.grown||0;
    const rows=o.rows||6, ds=[0]; for(let j=1;j<=rows;j++) ds.push(Math.min(.98,Math.pow(j/rows,1.15)*(1+(r()-.5)*.12))); ds.sort((a,b)=>a-b);
    // each dike a wandering curve; its waviness and thickness shrink with distance
    const ph=ds.map(()=>[r()*6,r()*6,2+r()*3,5+r()*4]);
    const curve=a=>{ const d=ds[a], sc=P.sc(d), [p1,p2,k1,k2]=ph[a], out=[]; for(let j=0;j<=48;j++){ const x=-W*.7+j/48*W*2.4; out.push([x,P.y(d)+H*sc*(.022*Math.sin(x/W*k1+p1)+.01*Math.sin(x/W*k2*2+p2))]); } return out; };
    const C=ds.map((_,a)=>curve(a)), yAt=(a,x)=>{ const Cc=C[a]; const f=(x+W*.7)/(W*2.4)*48, j=Math.max(0,Math.min(47,Math.floor(f))), u=f-j; return lerp(Cc[j][1],Cc[j+1][1],u); };
    const conv=(x,d0,d1)=>vx+(x-vx)*P.sc(d1)/P.sc(d0);
    for(let a=0;a<rows;a++){ const d0=ds[a], d1=ds[a+1], sc=P.sc(d0), nc=3+((r()*3)|0), xs=[-W*.7]; for(let k=0;k<nc;k++) xs.push(W*(-.2+(k+.3+r()*.5)/nc*1.4)); xs.push(W*1.7);
      for(let k=0;k<xs.length-1;k++){ const xa=xs[k], xb=xs[k+1], xa1=conv(xa,d0,d1)+(r()-.5)*W*.02*sc, xb1=conv(xb,d0,d1)+(r()-.5)*W*.02*sc;
        const top=[], bot=[]; for(let j=0;j<=10;j++){ const x=lerp(xa,xb,j/10); top.push([x,yAt(a,x)]); const x1=lerp(xa1,xb1,j/10); bot.push([x1,yAt(a+1,x1)]); }
        const cell=[...top,...bot.slice().reverse()], tone=grown?[132+r()*30,156+r()*20,104]:[188+r()*20,204+r()*10,200]; cg.fillStyle=rgba(tone,.42+r()*.22); cg.fill(ix_poly(cell));
        if(!grown&&r()<.7){ const m=v_lerp(top[5],bot[5],.45); cg.save(); cg.clip(ix_poly(cell)); stroke(cg,[[m[0]-W*.05*sc,m[1]],[m[0]+W*.06*sc,m[1]+H*.002]],{w:lw*sc*2.5+.5,k:.3,col:P2,h:.6,e:.3,tp:1,seed:a*7+k}); cg.restore(); }
        // seedlings in rows heading for the vanishing point, ticks sized to their distance
        const nr=Math.max(3,Math.round((xb-xa)/W*14*sc+2)); for(let s2=1;s2<nr;s2++){ const u=s2/nr; for(let m=0;m<5;m++){ const v=(m+.5)/5, xt=lerp(lerp(xa,xb,u),lerp(xa1,xb1,u),v), d=lerp(d0,d1,v), sc2=P.sc(d), y=lerp(yAt(a,lerp(xa,xb,u)),yAt(a+1,lerp(xa1,xb1,u)),v), h=H*(grown?.05:.03)*sc2*(.7+r()*.5);
          if(sc2<.25&&r()<.55) continue; stroke(cg,[[xt,y],[xt-h*.3,y-h]],{w:Math.max(.5,lw*sc2),k:.72,col:[84,116,66],h:1,e:.1,tp:1.3,seed:a*100+k*10+m}); stroke(cg,[[xt,y],[xt+h*.35,y-h*.85]],{w:Math.max(.5,lw*sc2*.9),k:.6,col:[112,138,82],h:1,e:.1,tp:1.3,seed:a*100+k*10+m+5}); } }
        if(k>0){ const Pd=[[xa,yAt(a,xa)],[lerp(xa,xa1,.5),lerp(yAt(a,xa),yAt(a+1,xa1),.5)+(r()-.5)*H*.006*sc],[xa1,yAt(a+1,xa1)]]; stroke(cg,Pd,{w:H*.012*sc+1,k:.3,col:[150,130,96],h:1,e:.8,tp:1,seed:560+a*9+k}); stroke(cg,Pd,{w:lw*sc+.5,k:.6,h:.9,e:.4,tp:1,dry:.3,seed:570+a*9+k,prof:'c'}); } } }
    for(let a=0;a<=rows;a++){ const sc=P.sc(ds[a]), Pd=C[a]; stroke(cg,Pd,{w:H*.024*sc+1,k:.36,col:[150,130,96],h:1,e:1,tp:1,seed:500+a}); stroke(cg,Pd.map(p=>[p[0],p[1]+H*.007*sc]),{w:lw*1.2*sc+.5,k:.7,h:.9,e:.5,tp:1,dry:.3,seed:520+a,prof:'c'});
      for(let j=0;j<26*sc+4;j++){ const p=Pd[(r()*Pd.length)|0]; stroke(cg,[p,[p[0]+(r()-.5)*H*.012*sc,p[1]-H*.02*sc]],{w:Math.max(.5,lw*sc),k:.55,col:[100,110,80],h:1,e:.1,tp:1.3,seed:540+j}); } }
    L[key]=cv; }
  put(g,L[key],0,0); };

// ===== 89h: assets for Nos. 72–81 — dredgers at work, a lakeside pavilion, a tomb passage, a monk's stupa, a garden rock,
// a donkey, claw prints in snow, a gateway with snow on its roof

/* ---------- labourers dredging a pond: diggers bent over their spades, porters with baskets on poles going up the bank ---------- */
function digger(g,x,y,h,ph,dir,sd){ g.save(); g.translate(x,y); g.scale(dir,1); const lw=Math.max(.7,h*.03), sw=Math.sin(ph), cl=[120,110,96];
  // legs braced, back bent over, arms working the spade up and down
  const hip=[0,-h*.48], sh=[h*.2,-h*.74+sw*h*.03], hd=[h*.3,-h*.8+sw*h*.04];
  stroke(g,[[-h*.12,0],[-h*.06,-h*.24],hip],{w:h*.09,k:.8,col:cl,h:1,e:.7,tp:1,seed:sd}); stroke(g,[[h*.14,0],[h*.1,-h*.22],hip],{w:h*.09,k:.8,col:cl,h:1,e:.7,tp:1,seed:sd+1});
  const back=[[-h*.06,-h*.42],[h*.04,-h*.66],sh,[h*.24,-h*.6],[h*.08,-h*.4]]; g.fillStyle=rgba(cl,.9); g.fill(new Path2D(cr(back,true))); stroke(g,crPts([[-h*.06,-h*.42],[h*.04,-h*.66],sh],4),{w:lw,k:.85,h:.9,e:.5,tp:1,seed:sd+2,prof:'c'});
  g.fillStyle=rgba(FLESH,.9); g.fill(blobPath(hd[0],hd[1],h*.065,h*.06,sd+3,.1)); stroke(g,[[hd[0]-h*.09,hd[1]-h*.03],[hd[0],hd[1]-h*.09],[hd[0]+h*.1,hd[1]-h*.02]],{w:h*.035,k:.85,col:COL.straw,h:1,e:.9,tp:1,seed:sd+4});
  const gr=[h*.34+sw*h*.04,-h*.5+sw*h*.12], tip=[gr[0]+h*.1,gr[1]+h*.42-sw*h*.08]; stroke(g,[[gr[0]-h*.12,gr[1]-h*.12],tip],{w:lw*1.2,k:.85,col:[110,80,50],h:1,e:.9,tp:1,seed:sd+5});
  g.fillStyle=rgba([90,90,92],.9); g.fill(ix_poly([[tip[0]-h*.03,tip[1]-h*.02],[tip[0]+h*.04,tip[1]-h*.03],[tip[0]+h*.05,tip[1]+h*.06],[tip[0]-h*.02,tip[1]+h*.07]]));
  stroke(g,[sh,[h*.28,-h*.62],gr],{w:h*.06,k:.8,col:cl,h:1,e:.7,tp:1,seed:sd+6}); g.restore(); }
function porter(g,x,y,h,ph,dir,sd){ g.save(); g.translate(x,y); g.scale(dir,1); const lw=Math.max(.7,h*.03), s=Math.sin(ph), cl=[126,116,100];
  stroke(g,[[-h*.03,-h*.46],[-h*.06-s*h*.08,-h*.22],[-h*.04-s*h*.14,0]],{w:h*.08,k:.8,col:cl,h:1,e:.7,tp:1,seed:sd}); stroke(g,[[h*.02,-h*.46],[h*.05+s*h*.08,-h*.22],[h*.06+s*h*.14,0]],{w:h*.08,k:.8,col:cl,h:1,e:.7,tp:1,seed:sd+1});
  const body=[[-h*.08,-h*.44],[-h*.06,-h*.72],[h*.06,-h*.76],[h*.1,-h*.46]]; g.fillStyle=rgba(cl,.9); g.fill(new Path2D(cr(body,true))); stroke(g,crPts(body,4),{w:lw,k:.8,h:.9,e:.5,tp:1,seed:sd+2,prof:'c'});
  g.fillStyle=rgba(FLESH,.9); g.fill(blobPath(h*.04,-h*.84,h*.06,h*.06,sd+3,.1)); stroke(g,[[-h*.05,-h*.86],[h*.04,-h*.93],[h*.13,-h*.86]],{w:h*.03,k:.85,col:COL.straw,h:1,e:.9,tp:1,seed:sd+4});
  // the pole across the shoulder, a basket of earth swinging at each end
  const pl=[-h*.42,-h*.72+s*h*.015], pr=[h*.46,-h*.76-s*h*.015]; stroke(g,[pl,[0,-h*.78],pr],{w:lw*1.3,k:.85,col:[150,120,70],h:1,e:.9,tp:1,seed:sd+5});
  for(const [p,k] of [[pl,0],[pr,1]]){ const by=p[1]+h*.24, bx=p[0]+s*h*.02*(k?-1:1); stroke(g,[p,[bx-h*.07,by-h*.06]],{w:lw*.6,k:.7,h:1,e:.9,tp:1,seed:sd+6+k}); stroke(g,[p,[bx+h*.07,by-h*.06]],{w:lw*.6,k:.7,h:1,e:.9,tp:1,seed:sd+8+k});
    const bk=[[bx-h*.09,by-h*.07],[bx+h*.09,by-h*.07],[bx+h*.07,by+h*.02],[bx-h*.07,by+h*.02]]; g.fillStyle=rgba(COL.straw,.85); g.fill(new Path2D(cr(bk,true))); g.fillStyle=rgba([110,90,70],.85); g.fill(blobPath(bx,by-h*.075,h*.08,h*.025,sd+10+k,.2)); stroke(g,crPts([...bk,bk[0]],3),{w:lw*.7,k:.75,h:.9,e:.5,tp:1,seed:sd+12+k}); }
  stroke(g,[[h*.04,-h*.72],[h*.2,-h*.74]],{w:h*.05,k:.8,col:cl,h:1,e:.7,tp:1,seed:sd+14}); g.restore(); }
XACT.diggers=(g,c)=>{ const {o,t,W,H,i}=c, n=o.n||14, r=mulberry(140+i), y0=c.V(o.y??.8)*H, x0=(o.x0??.1)*W, x1=(o.x1??.9)*W, h0=H*(o.h||.07);
  const P=[]; for(let k=0;k<n;k++){ const dig=k%5<3, sp=.02+r()*.02, xx=dig?lerp(x0,x1,r()):x0+(((r()+t*sp*(k%2?1:-1))%1)+1)%1*(x1-x0), yy=y0+(r()-.5)*H*.08, dd=r()<.5?1:-1, ph=t*(dig?2.4:6)+r()*6; P.push([yy,dig,xx,dd,ph,k]); }
  P.sort((a,b)=>a[0]-b[0]); for(const [yy,dig,xx,dd,ph,k] of P){ const hh=h0*(.85+(yy-y0)/H*1.5); (dig?digger:porter)(g,xx,yy,hh,ph,dig?dd:(k%2?1:-1),k+i*20); } };

/* ---------- a lakeside pavilion on a stone platform, drawn in perspective (perspCam): steps at the front, four columns, railings
   round it with the way in at the front, a hanging lattice under the architraves, brackets, a hip-and-gable roof with lifted
   corners. Model (units of s): the platform 1.2 wide, 1.0 deep (a square-ish pavilion, its depth a little less than its width),
   0.16 high; the columns stand on a 0.96 x 0.76 bay; eaves at 0.83, ridge at 1.17. The foot (x, y) is the middle of the
   platform's front edge on the ground. Option: seed ---------- */
SPRITES.pavilion=[2.2,1.3,(g,s,o,env)=>{ const sd=o.seed||43, C=perspCam(s,o,env), lw=Math.max(1,s*.006), st=[176,172,162], col=[150,62,44], ex=C.vx/s;
  const F=P=>P.map(p=>C.P(p[0]*s,p[1]*s,p[2]*s)), fill=(P,c,a,sm)=>ix_fill(g,F(P),c,a,sm), solid=(P,c,a)=>{ const A=F(P); ix_fill(g,A,P2,1); ix_fill(g,A,c,a); };
  let q=0; const ln=(P,w,k,oo)=>{ q++; ix_ink(g,ix_hand(F(P),s*.0022,sd+q),lw*w,k,sd+q,oo); };
  const PW=.6, PD=1, PH=.16, CX=.48, Z0=.12, Z1=.88, FT=.66, CT=.74, AB=.79, RB=PH+.02, RT=PH+.12, cr=.022;
  const EX=.76, EZ0=-.14, EZ1=1.14, HE=.83; // the eaves: 1.52 wide, 1.28 deep
  // --- the platform: dressed stone, the face turned to the eye, the floor, courses and joints
  for(const [k,Q] of boxFaces(C,s,-PW,PW,0,PH,0,PD,1)){ solid(Q,st,k==='top'?.5:k==='front'?.75:.8); if(k==='right') fill(Q,K,.15);
    if(k==='left'||k==='right'){ const X=Q[0][0]; for(let j=1;j<3;j++) ln([[X,PH*j/3,0],[X,PH*j/3,PD]],.6,.42,{dry:.3}); ln([[X,0,PD],[X,PH,PD]],.9,.6); ln([[X,0,0],[X,0,PD]],1,.7); ln([[X,PH,0],[X,PH,PD]],1,.75); }
    if(k==='top') ln([[-PW,PH,PD],[PW,PH,PD]],.7,.45); }
  for(let j=1;j<3;j++) ln([[-PW,PH*j/3,0],[PW,PH*j/3,0]],.6,.45,{dry:.3}); for(let j=0;j<9;j++){ const x=-PW+(j+.5)*2*PW/9, y=PH*((j%2)?2/3:1/3); ln([[x,y,0],[x,y-PH/3,0]],.6,.4); }
  ln([[-PW,PH,0],[PW,PH,0]],1.5,.85); ln([[-PW,0,0],[PW,0,0]],1.3,.75); ln([[-PW,0,0],[-PW,PH,0]],1.2,.8); ln([[PW,0,0],[PW,PH,0]],1.2,.8);
  // the steps up to it, the top one first
  for(let j=2;j>=0;j--){ const w=.13-j*.01, h=PH*(j+1)/3, d=-.055*(3-j); for(const [k,Q] of boxFaces(C,s,-w,w,0,h,d,0,1)){ if(k==='top'){ solid(Q,[206,202,192],.9); continue; } solid(Q,st,.85); if(k==='right') fill(Q,K,.15); }
    ln([[-w,h,d],[w,h,d]],1,.8); ln([[-w,0,d],[w,0,d]],.9,.7); }
  // under the roof: from below the eaves the ceiling and the soffits show
  soffit3(g,C,{x0:-EX,x1:EX,z0:EZ0,z1:EZ1,he:HE,up:.07},{x0:-CX-.04,x1:CX+.04,z0:Z0,z1:Z1},{s,lw,seed:sd+300,ceil:1});
  // a railing from a to b ([x,z] on the floor), a hanging lattice and the architrave over a bay from a to b
  const rail=(a,b,k=1)=>{ const P=y=>[[a[0],y,a[1]],[b[0],y,b[1]]], n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.068)); fill([...P(RB),...P(RT).reverse()],P2,.22);
    ln(P(RT),1.4,.85*k); ln(P(RB),1,.75*k); ln(P(RB+.05),.6,.5*k); for(let j=1;j<n;j++){ const u=j/n, x=lerp(a[0],b[0],u), z=lerp(a[1],b[1],u); ln([[x,RB,z],[x,RT,z]],.7,.6*k); } };
  const bay=(a,b,k=1)=>{ const P=y=>[[a[0],y,a[1]],[b[0],y,b[1]]], n=Math.max(3,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.04));
    fill([...P(FT),...P(CT).reverse()],K,.1*k); for(let j=1;j<n;j++){ const u=j/n, x=lerp(a[0],b[0],u), z=lerp(a[1],b[1],u); ln([[x,FT,z],[x,CT,z]],.5,.35*k); } ln(P(FT),.6,.45*k); ln(P((FT+CT)/2),.4,.3*k);
    solid([...P(CT),...P(AB).reverse()],col,.62*k); ln(P(CT),1.1,.8*k); ln(P(AB),1,.8*k); };
  const column=(x,z)=>{ const sh=[[x-cr,PH,z],[x+cr,PH,z],[x+cr*.9,AB,z],[x-cr*.9,AB,z]], m=C.m(z*s), b=C.P(x*s,(PH+.006)*s,z*s);
    solid(sh,col,.85); fill([[x+cr*.15,PH,z],[x+cr,PH,z],[x+cr*.9,AB,z],[x+cr*.12,AB,z]],K,.2); ln([sh[0],sh[3]],1.2,.85); ln([sh[1],sh[2]],1.2,.85);
    const db=blob(b[0],b[1],s*.04*m,s*.012*m,sd+60+Math.round(x*9+z*5),.08,10); ix_fill(g,db,P2,1,1); ix_fill(g,db,st,.95,1); };
  const side=sg=>{ const X=sg*CX; rail([X,Z1],[X,Z0],.9); bay([X,Z1],[X,Z0],.9); };
  const outL=ex<-CX, outR=ex>CX;
  // back to front: the back bay, the far side (both sides when the eye is between them), the back columns, the near side, the front
  rail([-CX,Z1],[CX,Z1],.75); bay([-CX,Z1],[CX,Z1],.8);
  if(!outL) side(-1); if(!outR) side(1);
  if(!outL) column(-CX,Z1); if(!outR) column(CX,Z1);
  if(outL){ side(-1); column(-CX,Z1); } if(outR){ side(1); column(CX,Z1); }
  rail([-CX,Z0],[-.14,Z0]); rail([.14,Z0],[CX,Z0]); bay([-CX,Z0],[CX,Z0]);
  column(-CX,Z0); column(CX,Z0);
  // brackets on the architraves (the front, and the side turned to the eye), blue-green between the beam and the eave
  const brk=(a,b,n)=>{ for(let j=0;j<n;j++){ const u=(j+.5)/n, x=lerp(a[0],b[0],u), z=lerp(a[1],b[1],u), dx=(b[0]-a[0])/n*.32, dz=(b[1]-a[1])/n*.32;
    fill([[x-dx,AB,z-dz],[x+dx,AB,z+dz],[x+dx*1.25,AB+.032,z+dz*1.25],[x-dx*1.25,AB+.032,z-dz*1.25]],[120,140,150],.85); ln([[x-dx*1.25,AB+.032,z-dz*1.25],[x+dx*1.25,AB+.032,z+dz*1.25]],.7,.7); } };
  if(outL) brk([-CX,Z1],[-CX,Z0],6); if(outR) brk([CX,Z0],[CX,Z1],6); brk([-CX-.04,Z0],[CX+.04,Z0],9);
  // the roof: hip-and-gable (45-degree hips; the end slopes stop 0.72 of the way up and the gables stand on them)
  hipRoof3(g,C,{x0:-EX,x1:EX,z0:EZ0,z1:EZ1,he:HE,hr:1.17,rin:(EZ1-EZ0)/2,up:.07,gab:.72},{s,lw,seed:sd+100,tiles:22});
  // what stands far off is paler and cooler
  farVeil(g,C,-s*2,-s*2,s*4,s*3);
}];

/* ---------- an old tomb: an earth mound, the passage cut into it framed by stone, half fallen; weeds and a broken stele ---------- */
SPRITES.tomb=[1.7,.7,(g,s,o)=>{ const sd=o.seed||47, r=mulberry(sd), lw=Math.max(1,s*.006), hh=s*.42;
  const top=[]; for(let k=0;k<=26;k++){ const u=k/26, x=-s*.82+u*s*1.64; top.push([x,-hh*Math.pow(Math.sin(Math.PI*u),.75)*(1+.05*Math.sin(u*13+sd))]); }
  const body=ix_poly([...top,[s*.82,0],[-s*.82,0]]); const gr=g.createLinearGradient(0,-hh,0,0); gr.addColorStop(0,rgba([150,140,110],.55)); gr.addColorStop(1,rgba([120,110,90],.25)); g.fillStyle=gr; g.fill(body);
  stroke(g,top,{w:lw*1.6,k:.75,h:.8,e:.5,tp:1,dry:.4,seed:sd,prof:'c'});
  for(let k=0;k<26;k++){ const p=crPt(top,.06+r()*.88), d=hh*(.1+r()*.6); stroke(g,[[p[0],p[1]+d*.1],[p[0]+(r()-.5)*s*.02,p[1]+d]],{w:lw*.8,k:.3,h:.8,e:.3,tp:1,dry:.6,seed:sd+10+k}); }
  // the passage mouth: stone jambs and a lintel, one jamb leaning; darkness inside; fallen blocks before it
  const dx=s*(o.dx??.12), dw=s*.13, dh=s*.2; ix_fill(g,[[dx-dw,0],[dx-dw*.8,-dh],[dx+dw*.8,-dh],[dx+dw,0]],K,.85);
  ix_fill(g,[[dx-dw*.8,-dh],[dx+dw*.8,-dh],[dx+dw*.6,-dh*.6],[dx-dw*.6,-dh*.6]],[60,56,50],.6);
  for(const sg of [-1,1]){ const j=[[dx+sg*dw,0],[dx+sg*dw*1.25,0],[dx+sg*dw*1.0+(sg>0?s*.012:0),-dh*1.05],[dx+sg*dw*.78,-dh]]; ix_fill(g,j,[170,166,156],.92); ix_ink(g,[...j,j[0]],lw,.8,sd+40+sg);
    for(let k=1;k<4;k++){ const y=-dh*k/4; ix_ink(g,[[dx+sg*dw*(1-.05*k),y],[dx+sg*dw*(1.25-.05*k),y]],lw*.6,.5,sd+42+k); } }
  const lin=[[dx-dw*1.3,-dh],[dx+dw*1.35,-dh-s*.012],[dx+dw*1.3,-dh-s*.05],[dx-dw*1.25,-dh-s*.045]]; ix_fill(g,lin,[160,156,146],.95); ix_ink(g,[...lin,lin[0]],lw*1.2,.85,sd+46);
  stroke(g,[[dx-dw*.3,-dh-s*.012],[dx-dw*.1,-dh-s*.03],[dx+dw*.05,-dh-s*.045]],{w:lw*.8,k:.6,h:.8,e:.3,tp:1,seed:sd+47,prof:'c'});
  for(let k=0;k<4;k++){ const bx=dx-dw*1.4+k*dw*.9+(r()-.5)*s*.02, b=wob([[bx,s*.01],[bx+s*.06,s*.012],[bx+s*.055,-s*.03],[bx+s*.005,-s*.028]],s*.006,sd+50+k); ix_fill(g,b,[170,166,156],.9); ix_ink(g,[...b,b[0]],lw*.8,.75,sd+55+k); }
  for(let k=0;k<30;k++){ const p=k<18?crPt(top,r()):[lerp(-s*.8,s*.8,r()),0], l=s*(.03+r()*.06); stroke(g,[p,[p[0]+(r()-.5)*l*.5,p[1]-l]],{w:lw*1.1,k:.7,col:[110,112,80],h:1,e:.1,tp:1.4,seed:sd+60+k,prof:'c'}); }
}];

/* ---------- a monk's stupa: plinth, lotus seat, bell-shaped body, a little canopy and a finial of rings ---------- */
SPRITES.stupa=[.8,1.6,(g,s,o)=>{ const sd=o.seed||53, r=mulberry(sd), lw=Math.max(1,s*.008), st=o.fresh?[196,192,182]:[170,166,156];
  const tier=(y,w,h,sh,k)=>{ const q=[[-w,y],[w,y],[w*.98,y-h],[-w*.98,y-h]]; ix_fill(g,q,st,.9); ix_fill(g,[[w*.35,y],[w,y],[w*.98,y-h],[w*.35,y-h]],K,sh); ix_ink(g,ix_hand([q[3],q[2]],s*.003,sd+k),lw*1.1,.8,sd+k); ix_ink(g,ix_hand([q[0],q[1]],s*.003,sd+k+1),lw*1.2,.85,sd+k+1); ix_ink(g,[q[0],q[3]],lw,.8,sd+k+2); ix_ink(g,[q[1],q[2]],lw,.8,sd+k+3); return y-h; };
  let y=0; y=tier(y,s*.3,s*.08,.18,0); y=tier(y,s*.25,s*.05,.14,5); y=tier(y,s*.22,s*.12,.16,10);
  for(let k=0;k<4;k++){ const x=-s*.15+k*s*.1; ix_ink(g,[[x,y+s*.11],[x,y+s*.01]],lw*.7,.5,sd+15+k); }
  y=tier(y,s*.26,s*.04,.14,20);
  // lotus seat: a row of upturned petals
  const ly=y; for(let k=0;k<7;k++){ const x=-s*.24+k*s*.08, pt=[[x-s*.045,ly],[x-s*.04,ly-s*.05],[x,ly-s*.08,1],[x+s*.04,ly-s*.05],[x+s*.045,ly]]; ix_fill(g,pt,st,.95,1); stroke(g,crPts(pt,4),{w:lw*.9,k:.8,h:.9,e:.5,tp:1,seed:sd+30+k,prof:'c'}); } y=ly-s*.07;
  // bell body, a little fuller at the shoulder, never a true dome
  const bw=s*.2, bh=s*.42, body=[[-bw*.92,y],[-bw*1.04,y-bh*.35],[-bw*.95,y-bh*.75],[-bw*.55,y-bh*.97],[0,y-bh*1.02],[bw*.55,y-bh*.96],[bw*.96,y-bh*.74],[bw*1.05,y-bh*.36],[bw*.94,y]];
  ix_fill(g,body,st,.95,1); g.save(); g.clip(new Path2D(cr(body,true))); ix_fill(g,[[bw*.2,y],[bw*.3,y-bh],[bw*1.2,y-bh],[bw*1.2,y]],K,.16); g.restore(); stroke(g,crPts(body,5),{w:lw*1.4,k:.85,h:.9,e:.5,tp:1,dry:.2,seed:sd+40,prof:'c'});
  // a niche on its face with the monk's name, faint
  const nx=-bw*.1, ny=y-bh*.45; ix_fill(g,[[nx-s*.05,ny+s*.1],[nx-s*.05,ny-s*.04],[nx,ny-s*.08],[nx+s*.05,ny-s*.04],[nx+s*.05,ny+s*.1]],K,.2,1);
  for(let k=0;k<4;k++) stroke(g,[[nx-s*.008,ny-s*.03+k*s*.03],[nx+s*.01,ny-s*.02+k*s*.03]],{w:lw*.8,k:o.fresh?.8:.35,h:.8,e:.4,tp:1,seed:sd+45+k,prof:'c'});
  y-=bh*1.0; y=tier(y,s*.1,s*.04,.14,50); const cy=y; const can=[[-s*.16,cy-s*.02],[s*.16,cy-s*.02],[s*.12,cy-s*.06],[-s*.12,cy-s*.06]]; ix_fill(g,can,st,.95); ix_ink(g,[...can,can[0]],lw,.85,sd+55);
  // finial: stacked rings tapering to a pearl
  y=cy-s*.06; for(let k=0;k<5;k++){ const w2=s*(.06-k*.008); const ring=[[-w2,y],[w2,y],[w2*.9,y-s*.03],[-w2*.9,y-s*.03]]; ix_fill(g,ring,st,.95); ix_ink(g,[ring[0],ring[1]],lw*.9,.8,sd+60+k); y-=s*.035; }
  ix_fill(g,blob(0,y-s*.03,s*.03,s*.035,sd+66,.08,9),st,.95,1); stroke(g,crPts([...blob(0,y-s*.03,s*.03,s*.035,sd+66,.08,9)],3),{w:lw,k:.85,h:.9,e:.5,tp:1,seed:sd+67,prof:'c'});
  if(!o.fresh) for(let k=0;k<30;k++){ const xx=(r()-.5)*s*.5, yy=-r()*s*.9; g.fillStyle=rgba(r()<.6?MALA:K,.15+r()*.2); g.beginPath(); g.ellipse(xx,yy,s*(.004+r()*.008),s*(.003+r()*.005),r()*3,0,6.283); g.fill(); }
}];

/* ---------- a garden rock: tall and lean, pierced with holes, wrinkled and folded, on a low stone base ---------- */
SPRITES.taihu=[.9,1.7,(g,s,o)=>{ const sd=o.seed||59, r=mulberry(sd), lw=Math.max(1,s*.008), H2=s*(o.tall||(1.15+r()*.5)), n1=noise1(sd), n2=noise1(sd+5);
  const base=o.base!==false; let y0=0; if(base){ const b=[[-s*.32,0],[-s*.34,-s*.06],[-s*.24,-s*.1],[s*.24,-s*.1],[s*.34,-s*.06],[s*.32,0]]; ix_fill(g,b,[150,120,90],.8,1); stroke(g,crPts(b,4),{w:lw*1.2,k:.85,h:.9,e:.6,tp:1,seed:sd,prof:'c'}); for(let k=0;k<5;k++){ const x=-s*.24+k*s*.12; stroke(g,crPts([[x,-s*.02],[x+s*.03,-s*.05],[x+s*.06,-s*.02]],3),{w:lw*.7,k:.6,h:.9,e:.4,tp:1,seed:sd+1+k}); } y0=-s*.09; }
  // silhouette: narrow waist, swelling top that leans over, edges notched by fbm
  const w0=.12+r()*.08, w1=.06+r()*.08, kk=1+r()*1.4, ph0=r()*2, w2=(r()-.3)*.14, Ls=[], Rs=[], N=30; for(let k=0;k<=N;k++){ const f=k/N, y=y0-f*H2, wd=s*(w0+w1*Math.sin(f*Math.PI*kk+ph0)+w2*f*f), lean=s*.12*f*f*(o.lean??1);
    Ls.push([lean-wd+(fbm(n1,f*6,3)-.5)*s*.16,y]); Rs.push([lean+wd*.9+(fbm(n2,f*6+3,3)-.5)*s*.16,y]); }
  const topC=[]; for(let k=0;k<=6;k++){ const u=k/6; topC.push([lerp(Ls[N][0],Rs[N][0],u),Ls[N][1]-Math.sin(Math.PI*u)*s*.06*(.5+r())]); }
  const outline=[...Ls,...topC.slice(1,-1),...Rs.slice().reverse()]; const pth=new Path2D(cr(outline,true));
  g.fillStyle=rgba(o.wood?[150,118,86]:[186,188,182],.96); g.fill(pth); g.save(); g.clip(pth); if(o.wood) for(let k=0;k<30;k++){ const xx=-s*.3+r()*s*.6; stroke(g,crPts([[xx,y0],[xx+(r()-.5)*s*.06,y0-H2*.5],[xx+(r()-.5)*s*.1+s*.12*.5,y0-H2]],5),{w:lw*.8,k:.35,col:[80,60,40],h:.9,e:.4,tp:1,seed:sd+200+k,prof:'c'}); }
  // shading: the right flank and the undersides darker, washed in soft layers
  for(let k=0;k<7;k++){ const f=(k+.5)/7, y=y0-f*H2, c=v_lerp(Ls[Math.round(f*N)],Rs[Math.round(f*N)],.75); wash(g,blobPath(c[0],y,s*.18,s*.12,sd+10+k,.4),K,.24,s*.03,.2); }
  // wrinkle strokes (folds and grooves running down the stone)
  for(let k=0;k<26;k++){ const f=r(), i=Math.round(f*N), a=v_lerp(Ls[i],Rs[i],.1+r()*.8), L=s*(.08+r()*.18); stroke(g,crPts([a,[a[0]+(r()-.5)*s*.06,a[1]+L*.5],[a[0]+(r()-.5)*s*.08,a[1]+L]],4),{w:lw*(.7+r()*.8),k:.4+r()*.3,h:.8,e:.3,tp:1,dry:.5,seed:sd+20+k,prof:'c'}); }
  // holes: a shadowed rim, a darker cavity set toward the top; some go right through and show the paper beyond
  for(let k=0;k<(o.holes??6);k++){ const f=.12+k/(o.holes??6)*.8+(r()-.5)*.06, i=Math.round(f*N), c=v_lerp(Ls[i],Rs[i],.25+r()*.5), rw=s*(.04+r()*.05), rh=rw*(.7+r()*.6), rot=r()*3, thru=r()<.35;
    const rim=blob(c[0],c[1],rw*1.35,rh*1.3,sd+40+k,.2,10,rot), hole=blob(c[0],c[1]-rh*.12,rw,rh,sd+50+k,.22,10,rot);
    wash(g,new Path2D(cr(rim,true)),K,.28,s*.012,.1); ix_fill(g,hole,thru?P2:K,thru?1:.78,1); if(!thru) ix_fill(g,blob(c[0]-rw*.15,c[1]-rh*.3,rw*.55,rh*.45,sd+55+k,.2,9,rot),K,.6,1); else ix_fill(g,blob(c[0],c[1]-rh*.1,rw,rh*.9,sd+50+k,.22,10,rot).map(p=>[p[0],p[1]]),[230,226,214],.6,1);
    stroke(g,crPts([...hole,hole[0]],3),{w:lw*1.3,k:.85,h:.9,e:.4,tp:1,seed:sd+60+k,prof:'c'});
    stroke(g,crPts(hole.slice(1,5).map(p=>[p[0],p[1]+rh*.28]),3),{w:lw*1.4,k:.55,col:P2,h:.8,e:.3,tp:1,seed:sd+70+k}); }
  // the lit left flank, a soft light band
  g.fillStyle=rgba(P2,.35); g.fill(new Path2D(cr([...Ls.map(p=>[p[0]+s*.02,p[1]]),...Ls.slice().reverse().map(p=>[p[0]+s*.08,p[1]])],true)));
  g.restore();
  stroke(g,crPts(Ls,2),{w:lw*1.8,k:.85,h:.9,e:.5,tp:1,dry:.3,seed:sd+80,prof:'c'}); stroke(g,crPts(Rs,2),{w:lw*2.2,k:.9,h:.9,e:.5,tp:1,dry:.3,seed:sd+81,prof:'c'}); stroke(g,crPts(topC,3),{w:lw*1.6,k:.85,h:.9,e:.5,tp:1,dry:.3,seed:sd+82,prof:'c'});
  for(let k=0;k<14;k++){ const i=(r()*N)|0, p=r()<.5?Ls[i]:Rs[i]; g.fillStyle=rgba(K,.6+r()*.3); g.beginPath(); g.ellipse(p[0],p[1],s*(.005+r()*.006),s*(.003+r()*.004),r()*3,0,6.283); g.fill(); }
}];

/* ---------- a donkey: long ears, upright mane, barrel body, pale muzzle and belly; standing, walking or braying ---------- */
function donkeyItems(pose){ // feet at y=0, ~1000 units to the ear tips, facing right; stocky barrel, short legs, big head
  const it=[], ink=.85, coat=[134,126,118], dark=[112,105,98], pale=[222,216,202], bray=pose==='bray', sw=pose==='walk'?1:0;
  const back=[[-330,-540],[-180,-575],[20,-565],[170,-575],[260,-610]], belly=[[-320,-380],[-180,-320],[20,-318],[170,-345],[270,-420]];
  const body=[[-370,-470],...back,[300,-540],[300,-450],...belly.slice().reverse(),[-360,-410]];
  // legs built joint by joint: wide forearm or thigh, knobbed knee or angled hock, slim cannon, fetlock, short pastern, small dark hoof
  const limb=(P,W_)=>{ const L=[], R=[]; for(let i=0;i<P.length;i++){ const a=P[Math.max(0,i-1)], b=P[Math.min(P.length-1,i+1)], d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]]; L.push(v_add(P[i],v_mul(n,W_[i]/2))); R.push(v_sub(P[i],v_mul(n,W_[i]/2))); } return {L,R}; };
  const rot=(P,ang)=>{ const o=P[0], c=Math.cos(ang), s_=Math.sin(ang); return P.map(p=>{ const d=v_sub(p,o); return [o[0]+d[0]*c-d[1]*s_,o[1]+d[0]*s_+d[1]*c]; }); };
  const leg=(x,front,ang,dk)=>{ let P=front?[[x,-410],[x+2,-300],[x+4,-210],[x+6,-130],[x+8,-55],[x+16,-22],[x+20,0]]:[[x,-430],[x-24,-300],[x-40,-205],[x-32,-120],[x-24,-55],[x-14,-22],[x-8,0]];
    const W_=front?[96,72,58,34,44,34,42]:[112,70,56,34,44,34,42]; P=rot(P,ang); const {L,R}=limb(P,W_), f=P[P.length-1];
    it.push(['f',crShape(L.slice(0,-1),R.slice(0,-1)),.95,dk?dark:coat,1],['s',cr(L.slice(1,-1)),3.2,ink,'c'],['s',cr(R.slice(1,-1)),3.2,ink,'c']);
    it.push(['f',cr([L[4],L[5],R[5],R[4]],true),.55,pale,1]);
    const hf=[[f[0]-26,f[1]+2],[f[0]-22,f[1]-30],[f[0]+22,f[1]-34],[f[0]+32,f[1]+2]]; it.push(['f',cr(hf,true),.92,K,0]); };
  leg(-255,0,sw*.22,1); leg(205,1,-sw*.18,1); leg(-180,0,-sw*.2,0); leg(250,1,sw*.2,0);
  it.push(['f',cr(body,true),.94,coat,2],['f',cr([[-290,-400],[-160,-340],[60,-338],[230,-380],[170,-430],[-200,-430]],true),.75,pale,4]);
  it.push(['s',cr(back),5,ink,'c'],['s',cr(belly),4,ink,'c'],['s',cr([[-370,-470],[-360,-410],[-320,-380]]),4,ink,'c']);
  it.push(['s',cr([[-310,-552],[-80,-574],[140,-572],[240,-600]]),3,.55,'n'],['s',cr([[175,-585],[165,-520],[158,-460]]),3,.45,'n']);
  it.push(['s',cr([[-362,-490],[-410,-410],[-420,-290]]),11,ink,'n'],['f',cr([[-432,-320],[-452,-240],[-412,-200],[-392,-252],[-406,-312]],true),.9,K,1]);
  // a thick neck to a big head: level, or thrown up with the mouth open to bray
  const hd=bray?{hx:440,hy:-790,ang:-.6}:{hx:470,hy:-650,ang:.32};
  const nk=bray?[[230,-470],[250,-590],[330,-740],[400,-800],[450,-720],[380,-600],[320,-470]]:[[230,-470],[250,-600],[340,-690],[420,-700],[440,-620],[360,-540],[320,-460]];
  it.push(['f',cr(nk,true),.94,coat,2],['s',cr(nk.slice(0,4)),4.5,ink,'c'],['s',cr(nk.slice(4)),4,ink,'c']);
  const c=Math.cos(hd.ang), s=Math.sin(hd.ang), T=(u,v)=>[hd.hx+u*c-v*s,hd.hy+u*s+v*c];
  const head=[T(-110,-80),T(10,-88),T(120,-62),T(185,-15),T(195,45),T(155,82),T(40,96),T(-90,78),T(-130,5)];
  it.push(['f',cr(head,true),.94,coat,2],['f',cr([T(100,-50),T(185,-12),T(195,45),T(155,80),T(95,72),T(80,5)],true),.88,pale,3],['f',cr([T(-90,30),T(-40,60),T(10,40),T(-30,10)],true),.35,pale,3],['s',cr(head,true),4.5,ink,'c']);
  it.push(['f',cr([T(162,2),T(172,14),T(162,24),T(152,12)],true),.9,K,0]);
  if(bray) it.push(['f',cr([T(125,50),T(195,58),T(162,108),T(118,90)],true),.85,[96,46,44],1],['s',cr([T(115,52),T(195,58)]),3,ink,'n'],['s',cr([T(115,90),T(162,108)]),3,ink,'n']);
  else it.push(['s',cr([T(128,60),T(178,55)]),3,ink,'n']);
  it.push(['f',cr([T(-28,-36),T(-6,-48),T(14,-34),T(-8,-24)],true),.95,K,0],['s',cr([T(-40,-54),T(16,-52)]),2.5,.7,'n'],['f',cr([T(-20,-40),T(-12,-44),T(-8,-38)],true),.9,P2,0]);
  for(const [dx,a,k] of [[-95,-1.85,0],[-60,-1.5,1]]){ const e0=T(dx,-70), L=250, A=a+hd.ang*.7, tip=[e0[0]+Math.cos(A)*L,e0[1]+Math.sin(A)*L], n=[Math.cos(A+1.57)*44,Math.sin(A+1.57)*44];
    const ear=[[e0[0]-n[0]*.8,e0[1]-n[1]*.8],v_add(v_lerp(e0,tip,.45),v_mul(n,-1.05)),[tip[0],tip[1],1],v_add(v_lerp(e0,tip,.45),v_mul(n,1.05)),[e0[0]+n[0]*.8,e0[1]+n[1]*.8]];
    it.push(['f',cr(ear,true),.94,k?coat:dark,2],['f',cr([v_lerp(e0,tip,.12),v_add(v_lerp(e0,tip,.45),v_mul(n,.5)),v_lerp(e0,tip,.8)],true),.55,pale,2],['f',cr([v_lerp(e0,tip,.78),v_add(v_lerp(e0,tip,.86),v_mul(n,.75)),[tip[0],tip[1],1],v_add(v_lerp(e0,tip,.86),v_mul(n,-.75))],true),.9,K,0],['s',cr(ear),3.5,ink,'c']); }
  let mn=''; for(let k=0;k<10;k++){ const p=v_lerp(T(-100,-70),bray?[260,-600]:[260,-610],k/9); mn+=cr([p,[p[0]-18,p[1]-46]])+' '; } it.push(['s',mn,4.5,.85,'n']);
  return it; }
defFig('donkey',{stand:paintFig(donkeyItems('stand')),walk:paintFig(donkeyItems('walk')),bray:paintFig(donkeyItems('bray'))});
XACT.donkey=(g,c)=>{ const {o,t,x,y,H,dir,u}=c, mv=o.m&&u>0&&u<1, s=H*(o.ss||.2); if(mv) figCycle(g,'donkey',['stand','walk'],t*2.2,x,y,s,dir); else figSprite(g,'donkey',o.pose||'stand',x,y,s,dir);
  if(o.pack){ const bx=x-dir*s*.02, by=y-s*.64; const pk=[[bx-s*.18,by+s*.02],[bx-s*.16,by-s*.12],[bx+s*.14,by-s*.13],[bx+s*.17,by+s*.02],[bx+s*.1,by+s*.1],[bx-s*.12,by+s*.1]]; g.fillStyle=rgba(COL.straw,.9); g.fill(new Path2D(cr(pk,true))); stroke(g,crPts([...pk,pk[0]],3),{w:Math.max(1,s*.008),k:.8,h:.9,e:.5,tp:1,seed:7,prof:'c'}); stroke(g,[[bx-s*.02,by-s*.13],[bx,by+s*.1]],{w:Math.max(1,s*.01),k:.7,col:[110,80,50],h:1,e:.9,tp:1,seed:8}); }
  if(o.pose==='bray'&&o.say!==false) sayMarks(g,x+dir*s*.6,y-s*.95,s*.2,t); };

/* ---------- claw prints of a goose in snow mud: three-toed marks walking off and stopping where it took wing ---------- */
XACT.claws=(g,c)=>{ const {o,x,y,H,W,i}=c, n=o.n||9, r=mulberry(170+i), s=H*(o.ss||.03), dx=W*(o.step||.035);
  for(let k=0;k<n;k++){ const px=x+k*dx*(o.dir||1)+(r()-.5)*s*.3, py=y+(k%2?s*.5:-s*.1)+(r()-.5)*s*.2, a=-.15+(r()-.5)*.25, depth=.75*(1-k/n*.4);
    for(const t of [-.55,0,.55]){ const ang=a+t-Math.PI/2*(o.dir||1)*0, L=s*(t===0?1.1:.85), e=[px+Math.cos(ang+(o.dir||1)*0)*L*(o.dir||1),py+Math.sin(ang)*L*.45-L*.1*(t===0?1:.5)];
      stroke(g,[[px,py],[lerp(px,e[0],.6),lerp(py,e[1],.6)+s*.03],e],{w:Math.max(1,s*.18),k:depth,h:.9,e:.2,tp:1,seed:k*3+t*10+i,prof:'c'}); }
    g.fillStyle=rgba(K,depth*.6); g.fill(blobPath(px-s*.1*(o.dir||1),py+s*.05,s*.12,s*.07,k+i,.3)); } };

/* ---------- an old plum: gnarled trunk in dry brush, angular branches with short spurs, outlined white blossoms and dark buds ---------- */
SPRITES.plum=[1.6,1.3,(g,s,o)=>{ const sd=o.seed||67, r=mulberry(sd), lw=Math.max(1,s*.008), lean=o.lean??.3;
  const trunk=[[0,0],[-s*.06,-s*.18],[s*.05,-s*.34],[s*.02,-s*.5],[s*.12*lean+s*.06,-s*.62]];
  stroke(g,crPts(trunk,6),{w:s*.075,k:.88,h:1,e:.45,tp:1,dry:.55,seed:sd,prof:'c'}); stroke(g,crPts(trunk.map(p=>[p[0]+s*.012,p[1]]),6),{w:s*.02,k:.4,col:P2,h:1,e:.3,tp:1,dry:.7,seed:sd+1});
  for(let k=0;k<6;k++){ const p=crPt(trunk,.2+r()*.7); g.fillStyle=rgba(K,.7); g.fill(blobPath(p[0]+(r()-.5)*s*.04,p[1],s*.012,s*.008,sd+2+k,.4)); }
  const tips=[]; const branch=(p,a,L,w,depth,k)=>{ // zigzag: each limb turns at a knot, sprouting short spurs
    let q=p, ang=a; const pts=[q]; for(let j=0;j<3;j++){ ang+=(r()-.5)*.9; q=[q[0]+Math.cos(ang)*L/3,q[1]+Math.sin(ang)*L/3]; pts.push(q); }
    stroke(g,pts,{w,k:.88,h:1,e:.35,tp:1,dry:.35,seed:sd+k,prof:'c'}); tips.push(q);
    for(let j=1;j<pts.length;j++) if(r()<.8){ const b=ang+(r()<.5?1:-1)*(.6+r()*.6), l=L*(.12+r()*.12), e=[pts[j][0]+Math.cos(b)*l,pts[j][1]+Math.sin(b)*l]; stroke(g,[pts[j],e],{w:w*.45,k:.85,h:1,e:.2,tp:1,seed:sd+k*7+j}); tips.push(e); }
    if(depth>0) for(let j=0;j<2;j++){ const pp=pts[1+j*2>3?3:1+j*2]; branch(pp,ang+(j?.7:-.7)+(r()-.5)*.4,L*.6,w*.6,depth-1,k*3+j+1); } };
  const top=crPt(trunk,1); branch(top,-Math.PI/2-.9,s*.55,s*.03,2,10); branch(top,-Math.PI/2+.6,s*.5,s*.026,2,20); branch(crPt(trunk,.6),-Math.PI+.4,s*.4,s*.024,1,30);
  // blossoms: five irregular petal outlines round a dark eye, many buds; densest at the tips
  const nb=o.n||40; for(let k=0;k<nb;k++){ const t=tips[(r()*tips.length)|0], c=[t[0]+(r()-.5)*s*.08,t[1]+(r()-.5)*s*.06], R=s*(.016+r()*.01);
    if(r()<(o.buds?.85:.3)){ g.fillStyle=rgba(o.buds&&r()<.5?[160,60,50]:K,.85); g.fill(blobPath(c[0],c[1],R*.32,R*.48,sd+100+k,.3,r()*3)); continue; }
    const rot=r()*6.28; for(let q=0;q<5;q++){ const a=rot+q*1.257, px=c[0]+Math.cos(a)*R*.62, py=c[1]+Math.sin(a)*R*.62, pp=blobPath(px,py,R*.5,R*.42,sd+200+k*5+q,.2,a);
      g.fillStyle=rgba(o.pink?[236,200,200]:P2,1); g.fill(pp); g.strokeStyle=rgba(K,.55); g.lineWidth=Math.max(.5,lw*.5); g.stroke(pp); }
    for(let q=0;q<6;q++){ const a=r()*6.28; stroke(g,[[c[0],c[1]],[c[0]+Math.cos(a)*R*.5,c[1]+Math.sin(a)*R*.5]],{w:Math.max(.4,lw*.35),k:.75,h:1,e:.3,tp:1,seed:q}); }
    g.fillStyle=rgba(o.pink?ZHU:[200,170,60],.85); g.fill(blobPath(c[0],c[1],R*.16,R*.16,sd+300+k,.2)); }
}];

/* ---------- linear perspective for buildings ----------
   One-point perspective: the front of the building is parallel to the picture, and every edge that runs into depth goes to
   the vanishing point — the point on the scene's horizon (the eye level, L.hz) at the middle of the picture. So what stands
   below the horizon shows the tops of its walls, what stands left of the middle shows its right side, and what is farther
   back is drawn smaller and nearer the horizon.
   Model space: X to the right, Y up, Z into the picture, in px at the scale of the front plane (Z=0; the ground there is the
   sprite's foot). The lens: f = the picture's width (about 53 degrees across). */
function perspCam(s,o,env){ let vx=0, eh=s*.86, f=s*4, far=0;
  if(env&&env.W){ const {W,H,L}=env, x=(Array.isArray(o.x)?o.x[0]:(o.x??.5))*W, yv=Array.isArray(o.y)?o.y[0]:o.y, hz=(L&&L.hz!=null?L.hz:.52)*H,
      y=(yv==='g'?(L&&L.ground?L.ground(x):H*.9):yv==='r'?(L&&L.ridge?L.ridge(x):H*.6):(yv??.8)*H)+H*(o.dy||0);
    vx=W/2-x; eh=y-hz; f=W; far=1-clamp((y>=hz?y-hz:s*.86)/(H-hz)); }
  // the eye is where the horizon puts it, however near or far: what stands above the horizon is seen from below. How far off a thing
  // is (far) comes from how far below the horizon its foot stands; for one raised above the horizon (on a rock, a ridge) it comes from
  // its size instead, as if it stood on the ground at that distance (in the scenes a building's foot stands a median 0.86 s below the horizon)
  return {vx,eh,f,far,m:Z=>f/(f+Z), P:(X,Y,Z)=>{ const m=f/(f+Z); return [vx+(X-vx)*m,-eh+(eh-Y)*m]; },
    sees:(p,n)=>(vx-p[0])*n[0]+(eh-p[1])*n[1]+(-f-p[2])*n[2]>0}; }
// what stands far off is paler and cooler, but never paler than the far land it stands on: a veil of air over the finished sprite
function farVeil(g,C,x,y,w,h){ if(C.far<=.3) return; g.save(); g.globalCompositeOperation='source-atop'; g.fillStyle=rgba([222,226,228],Math.min(.3,(C.far-.3)*.5)); g.fillRect(x,y,w,h); g.restore(); }
// a tiled hip roof in perspective: the slopes sag (gentle at the eave, steep at the ridge) and the corners lift.
// R (in units of s): x0,x1,z0,z1 = the eave rectangle; he, hr = eave and ridge heights; rin = how far the ridge ends stand in from the eave ends.
// Two variants: R.cut = l (0..1) — every slope stops that far up toward the ridge, so the roof is a skirt round the foot of the
// storey above (no ridge); R.gab = l — a hip-and-gable roof: the end slopes stop at l, a gable stands on each, and the front and
// back slopes go on up to the ridge, which then runs between the two gables.
function hipRoof3(g,C,R,st){ const {x0,x1,z0,z1,he,hr,rin}=R, SH={back:.1,left:-.06,right:.16,front:0}, up=R.up??(hr-he)*.17, zm=(z0+z1)/2, xa=x0+rin, xb=x1-rin, s=st.s, lw=st.lw, sd=st.seed||1, col=st.col||ROOF, al=st.al??.88, ink=st.ink??1;
  const cut=R.cut, gab=cut?0:(R.gab||0), lF=cut||1, lS=cut||gab||1, xg0=gab?x0+rin*gab:xa, xg1=gab?x1-rin*gab:xb;
  const F=P=>P.map(p=>C.P(p[0]*s,p[1]*s,p[2]*s)), sees=(p,n)=>C.sees([p[0]*s,p[1]*s,p[2]*s],n), prof=l=>l*(.7+.3*l), lift=l=>up*Math.pow(1-l,3);
  const hip=(cx,cz,rx,l)=>[lerp(cx,rx,l),he+(hr-he)*prof(l)+lift(l),lerp(cz,zm,l)], N=7;
  // the side edge of a front or back slope: up the hip, then (hip-and-gable) up the gable's verge
  const edge=gab?(cx,cz,rx,l)=>l<=gab?hip(cx,cz,rx,l):[lerp(cx,rx,gab),he+(hr-he)*prof(l)+lift(l),lerp(cz,zm,l)]:hip;
  const hipL=(cx,cz,rx,l0=0,l1=1,fn=hip)=>{ const a=[]; for(let k=0;k<=N;k++) a.push(fn(cx,cz,rx,l0+(l1-l0)*k/N)); return a; };
  const edgeL=(cx,cz,rx,l0=0)=>gab&&gab>l0?[...hipL(cx,cz,rx,l0,gab),...hipL(cx,cz,rx,gab,1,edge).slice(1)]:hipL(cx,cz,rx,l0,lF);
  const eave=(ax,az,bx,bz,fl=0)=>{ const a=[]; for(let k=0;k<=12;k++){ const t=k/12, e=Math.abs(2*t-1); a.push([lerp(ax,bx,t),he+up*(fl+(1-fl)*Math.pow(e,4)),lerp(az,bz,t)]); } return a; };
  const rise=hr-he, run=zm-z0, rs=lS<1?0:1, lmF=lm=>gab?(lm<gab?lm:1):Math.min(lm,lF);
  // each slope: is it turned toward the eye, its outline from a height l0 up, its eave, its tile lines
  const S={
    back:{vis:sees([x0,he,z1],[0,run,rise]), out:l0=>[...(l0?[edge(x1,z1,xb,l0),edge(x0,z1,xa,l0)]:eave(x1,z1,x0,z1)),...edgeL(x0,z1,xa,l0).slice(1),...edgeL(x1,z1,xb,l0).reverse().slice(0,-1)], ev:eave(x1,z1,x0,z1),
      tile:t=>{ const x=lerp(x1,x0,t), lm=lmF(x<xa?(x-x0)/rin:x>xb?(x1-x)/rin:1), e=Math.abs(2*t-1); return [0,.4,.75,1].map(u=>[x,he+rise*prof(u*lm)+up*Math.pow(e,4)*Math.pow(1-u*lm,3),lerp(z1,zm,u*lm)]); }, n:st.tiles||18},
    left:{fl:0, vis:sees([x0,he,z0],[-rise,rin,0]), out:l0=>[...(l0?[hip(x0,z1,xa,l0),hip(x0,z0,xa,l0)]:eave(x0,z1,x0,z0,S.left.fl)),...hipL(x0,z0,xa,l0,lS).slice(1),...hipL(x0,z1,xa,l0,lS).reverse().slice(rs,-1)], ev:eave(x0,z1,x0,z0), evf:fl=>eave(x0,z1,x0,z0,fl),
      tile:t=>{ const z=lerp(z1,z0,t), lm=Math.min(1-Math.abs(2*t-1),lS), e=Math.abs(2*t-1), fl=S.left.fl; return [0,.4,.75,1].map(u=>[lerp(x0,xa,u*lm),he+rise*prof(u*lm)+up*(fl+(1-fl)*Math.pow(e,4))*Math.pow(1-u*lm,3),z]); }, n:Math.max(5,Math.round((st.tiles||18)*(z1-z0)/(x1-x0)))},
    right:{fl:0, vis:sees([x1,he,z0],[rise,rin,0]), out:l0=>[...(l0?[hip(x1,z0,xb,l0),hip(x1,z1,xb,l0)]:eave(x1,z0,x1,z1,S.right.fl)),...hipL(x1,z1,xb,l0,lS).slice(1),...hipL(x1,z0,xb,l0,lS).reverse().slice(rs,-1)], ev:eave(x1,z0,x1,z1), evf:fl=>eave(x1,z0,x1,z1,fl),
      tile:t=>{ const z=lerp(z0,z1,t), lm=Math.min(1-Math.abs(2*t-1),lS), e=Math.abs(2*t-1), fl=S.right.fl; return [0,.4,.75,1].map(u=>[lerp(x1,xb,u*lm),he+rise*prof(u*lm)+up*(fl+(1-fl)*Math.pow(e,4))*Math.pow(1-u*lm,3),z]); }, n:Math.max(5,Math.round((st.tiles||18)*(z1-z0)/(x1-x0)))},
    front:{vis:sees([x0,he,z0],[0,run,-rise]), out:l0=>[...(l0?[edge(x0,z0,xa,l0),edge(x1,z0,xb,l0)]:eave(x0,z0,x1,z0)),...edgeL(x1,z0,xb,l0).slice(1),...edgeL(x0,z0,xa,l0).reverse().slice(0,-1)], ev:eave(x0,z0,x1,z0),
      tile:t=>{ const x=lerp(x0,x1,t), lm=lmF(x<xa?(x-x0)/rin:x>xb?(x1-x)/rin:1), e=Math.abs(2*t-1); return [0,.4,.75,1].map(u=>[x,he+rise*prof(u*lm)+up*Math.pow(e,4)*Math.pow(1-u*lm,3),lerp(z0,zm,u*lm)]); }, n:st.tiles||18}};
  let q=0;
  for(const k of ['back','left','right','front']){ const sl=S[k]; if(!sl.vis) continue; let O=F(sl.out(0)); let ar=0; for(let i=0;i<O.length;i++){ const a=O[i], b=O[(i+1)%O.length]; ar+=a[0]*b[1]-b[0]*a[1]; } if(Math.abs(ar)<s*s*.012){ sl.vis=false; continue; }
    // (seen edge-on, an end slope's eave would dip between its lifted corners into a narrow pouch; it is drawn level instead, at the corners' height)
    if(sl.evf){ const g0=clamp(Math.abs(ar)/(s*s*.07)); if(g0<.6){ sl.fl=clamp((.6-g0)/.3); O=F(sl.out(0)); sl.ev=sl.evf(sl.fl); } }
    // an end slope seen nearly edge-on (near eye level) is a thin sliver whose lifted far corner would crowd into a dark flap:
    // its shade and its tile lines thin out with how edge-on it is, so the corner reads as an upturned eave
    const gz=k==='left'||k==='right'?clamp(Math.abs(ar)/(s*s*.07)):1, sh=SH[k]*(gz<.6?Math.pow(gz/.6,2):1), stp=gz<.35?4:gz<.6?2:1; sl.gz=gz;
    ix_fill(g,O,P2,1); ix_fill(g,O,col,al); if(sh>0) ix_fill(g,O,K,sh); else if(sh<0) ix_fill(g,O,P2,-sh);
    for(let j=1;j<sl.n;j++){ if(j%stp) continue; const T=F(sl.tile(j/sl.n)); if(Math.hypot(T[3][0]-T[0][0],T[3][1]-T[0][1])<s*.012) continue; stroke(g,T,{w:lw*.7,k:.5*ink,h:.9,e:.5,tp:1,seed:sd+(q++)}); }
    if(st.snow){ const W_=F(sl.out(.13)); ix_fill(g,W_,P2,.96); stroke(g,ix_hand([W_[0],W_[1]],s*.004,sd+90+q),{w:lw*.9,k:.32,h:.8,e:.5,tp:1,seed:sd+91+q});
      for(let j=1;j<sl.n;j+=2){ const T=F(sl.tile(j/sl.n)); stroke(g,[v_lerp(T[1],T[2],.2),T[2]],{w:lw*.5,k:.13,h:.9,e:.5,tp:1,seed:sd+(q++)}); } } }
  // hip-and-gable: the gable that faces the eye (plastered, boarded, its verges), standing on the line where the end slope stops
  if(gab) for(const sg of [-1,1]){ const X=sg<0?xg0:xg1, cx=sg<0?x0:x1, rx=sg<0?xa:xb, fv=hipL(cx,z0,rx,gab,1,edge), bv=hipL(cx,z1,rx,gab,1,edge);
    const gv=sees([X,he+rise*prof(gab),zm],[sg,0,0]); if(gv){ const Gp=F([...fv,...bv.slice().reverse().slice(1)]), gs=SH[sg<0?'left':'right']; ix_fill(g,Gp,P2,1); ix_fill(g,Gp,[206,196,176],.7); if(gs>0) ix_fill(g,Gp,K,gs*.9);
      for(let j=1;j<6;j++){ const z=lerp(fv[0][2],bv[0][2],j/6), top=Math.min(1,gab+(1-gab)*(1-Math.abs(2*j/6-1))), a=edge(cx,z0,rx,top); stroke(g,F([[X,fv[0][1],z],[X,a[1]-.01,z]]),{w:lw*.5,k:.4*ink,h:.9,e:.5,tp:1,seed:sd+60+j}); }
      const ap=F([[X,hr-.04,zm],[X,hr-.1,zm]]); stroke(g,ap,{w:lw*1.4,k:.7*ink,h:1,e:.4,tp:1,seed:sd+67}); }
    if(S.front.vis) stroke(g,F(fv),{w:lw*1.3,k:.85*ink,h:.9,e:.5,tp:1,seed:sd+70+(q++),prof:'c'}); if(gv||S.back.vis) stroke(g,F(bv),{w:lw*1.1,k:.8*ink,h:.9,e:.5,tp:1,seed:sd+70+(q++),prof:'c'});
    if(S[sg<0?'left':'right'].vis) stroke(g,F([fv[0],bv[0]]),{w:lw*1.4,k:.85*ink,h:.9,e:.5,tp:1,seed:sd+74+(q++),prof:'c'}); }
  // the eaves (a heavy line, the drip tiles under it), the hips, the ridge with its two end ornaments
  for(const k of ['back','left','right','front']){ const sl=S[k]; if(!sl.vis) continue; const E=F(sl.ev), gz=sl.gz??1, thin=gz<.6;
    stroke(g,E,{w:lw*(k==='front'?2.2:thin?lerp(.8,1.7,gz/.6):1.7),k:.9*ink*(thin?.75:1),h:.9,e:.5,tp:1,seed:sd+120+q,prof:'c'}); if(k!=='back'&&!thin) stroke(g,F(sl.ev.map(p=>[p[0],p[1]-.016,p[2]])),{w:lw,k:.6*ink,h:.9,e:.5,tp:1,seed:sd+121+(q++),prof:'c'}); else if(thin) q++;
    if(st.snow&&k!=='back') for(let j=1;j<9;j++){ const p=E[Math.round(j/9*(E.length-1))], rr=mulberry(sd+j*7+q); stroke(g,[[p[0],p[1]+lw],[p[0],p[1]+lw+s*(.012+rr()*.02)]],{w:lw*1.3,k:.25,col:[200,210,220],h:1,e:.1,tp:1,seed:sd+140+j}); } }
  const HP=[['left','front',x0,z0,xa],['front','right',x1,z0,xb],['right','back',x1,z1,xb],['back','left',x0,z1,xa]];
  for(const [a,b,cx,cz,rx] of HP){ if(!S[a].vis&&!S[b].vis) continue; const dx=cx<(x0+x1)/2?-1:1, dz=cz<zm?-1:1, c0=hip(cx,cz,rx,0), far=dz>0&&!(S[a].vis&&(S[a].gz??1)>=.6&&a!=='back'||S[b].vis&&(S[b].gz??1)>=.6&&b!=='back');
    stroke(g,crPts(F([...hipL(cx,cz,rx,0,lS).reverse(),[c0[0]+dx*.03,c0[1]+.04,c0[2]+dz*.016]]),4),{w:lw*(far?.9:1.5),k:.85*ink*(far?.7:1),h:.8,e:.25,tp:1.2,seed:sd+130+(q++)}); }
  if(cut) return;
  const r0=[xg0,hr+.012,zm], r1=[xg1,hr+.012,zm], RL=F([r0,r1]), rw=lw*2.6*C.m(zm*s);
  ix_fill(g,F([[xg0-.02,hr-.012,zm],[xg1+.02,hr-.012,zm],[xg1+.02,hr+.024,zm],[xg0-.02,hr+.024,zm]]),col,.96); if(st.snow) ix_fill(g,F([[xg0,hr+.008,zm],[xg1,hr+.008,zm],[xg1,hr+.034,zm],[xg0,hr+.034,zm]]),P2,.96);
  stroke(g,ix_hand(RL,s*.002,sd+150),{w:rw*.5,k:.9*ink,h:.9,e:.6,tp:1,seed:sd+150,prof:'i'});
  for(const sg of [-1,1]){ const e=sg<0?xg0:xg1, cw=F([[e,hr-.01,zm],[e+sg*.01,hr+.048,zm],[e+sg*.04,hr+.066,zm],[e+sg*.05,hr+.04,zm],[e+sg*.032,hr+.026,zm],[e+sg*.034,hr-.01,zm]]);
    ix_fill(g,cw,col,.96,1); stroke(g,crPts(cw,4),{w:lw,k:.85*ink,h:.9,e:.5,tp:1,seed:sd+152+sg,prof:'c'}); }
}
// the underside of an eave, seen when the eye is below it: the band between the eave's edge (R: x0,x1,z0,z1, he, up — as for
// hipRoof3) and the wall or beam it overhangs (I: x0,x1,z0,z1), in shadow, with its rafters fanning at the corners; ceil fills
// the middle too (an open pavilion's ceiling). Draw it before the walls, which then cover the part behind them.
function soffit3(g,C,R,I,st){ const s=st.s, lw=st.lw, sd=st.seed||1; if(C.eh>=R.he*s) return;
  const F=P=>P.map(p=>C.P(p[0]*s,p[1]*s,p[2]*s)), up=R.up||0, eh=(t)=>R.he+up*Math.pow(Math.abs(2*t-1),4), y=R.he;
  const edge=(ax,az,bx,bz)=>{ const a=[]; for(let k=0;k<=10;k++){ const t=k/10; a.push([lerp(ax,bx,t),eh(t),lerp(az,bz,t)]); } return a; };
  const B=[[R.x0,R.z0,R.x1,R.z0,I.x0,I.z0,I.x1,I.z0,.4],[R.x0,R.z1,R.x0,R.z0,I.x0,I.z1,I.x0,I.z0,.5],[R.x1,R.z0,R.x1,R.z1,I.x1,I.z0,I.x1,I.z1,.55],[R.x1,R.z1,R.x0,R.z1,I.x1,I.z1,I.x0,I.z1,.5]];
  if(st.ceil){ const Q=F([[I.x0,y,I.z0],[I.x1,y,I.z0],[I.x1,y,I.z1],[I.x0,y,I.z1]]); ix_fill(g,Q,P2,1); ix_fill(g,Q,[70,52,44],.55); }
  for(const [ax,az,bx,bz,ix0,iz0,ix1,iz1,k] of B.reverse()){ const E=edge(ax,az,bx,bz), Q=F([...E,[ix1,y,iz1],[ix0,y,iz0]]); ix_fill(g,Q,P2,1); ix_fill(g,Q,[60,46,40],k);
    const n=Math.max(6,Math.round(Math.hypot(bx-ax,bz-az)/.05)); for(let j=1;j<n;j++){ const t=j/n, o=E[Math.round(t*10)]||E[10], ip=[lerp(ix0,ix1,t),y,lerp(iz0,iz1,t)]; stroke(g,F([[lerp(ax,bx,t),eh(t),lerp(az,bz,t)],ip]),{w:lw*.45,k:.45,h:.9,e:.5,tp:1,seed:sd+j}); }
    stroke(g,F(E),{w:lw*1.2,k:.8,h:.9,e:.5,tp:1,seed:sd+40,prof:'c'}); } }
// the faces of a box [x0,x1]×[y0,y1]×[z0,z1] (units of s) that are turned to the eye, as [side, quad]; the front is always seen,
// the bottom never when the box stands on the ground (onGround)
function boxFaces(C,s,x0,x1,y0,y1,z0,z1,onGround){ const out=[], sees=(p,n)=>C.sees([p[0]*s,p[1]*s,p[2]*s],n);
  if(sees([x0,y0,z0],[-1,0,0])) out.push(['left',[[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]]]);
  if(sees([x1,y0,z0],[1,0,0])) out.push(['right',[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]]]);
  if(sees([x0,y1,z0],[0,1,0])) out.push(['top',[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]]]);
  else if(!onGround&&sees([x0,y0,z0],[0,-1,0])) out.push(['bottom',[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]]]);
  out.push(['front',[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]]]); return out; }

/* ---------- a walled house behind its gate (朱門): the gate bay with a tiled hip roof, studded doors shut or open, flank walls
   with copings; the courtyard walls run back to the vanishing point and the roof of the hall stands over them. Options:
   open, snow, lamp, hall:false (the gate and its walls alone) ---------- */
SPRITES.gatehouse=[2.4,1.2,(g,s,o,env)=>{ const sd=o.seed||71, r=mulberry(sd), C=perspCam(s,o,env), lw=Math.max(1,s*.007), snow=!!o.snow, wallC=[214,206,190], red=[140,58,42], stone=[170,166,156], ex=C.vx/s;
  const F=P=>P.map(p=>C.P(p[0]*s,p[1]*s,p[2]*s)), fill=(P,col,a,sm)=>ix_fill(g,F(P),col,a,sm), solid=(P,col,a)=>{ const A=F(P); ix_fill(g,A,P2,1); ix_fill(g,A,col,a); }, sees=(p,n)=>C.sees([p[0]*s,p[1]*s,p[2]*s],n);
  let q=0; const ln=(P,w,k,oo)=>{ q++; ix_ink(g,ix_hand(F(P),s*.0022,sd+q),lw*w,k,sd+q,oo); };
  const bw=.38, gw=.31, dg=.46, hd=.5, hb=.64, ht=.7, wz=.13, wh=.42, cp=.05, WX=1.18, D=2.25;
  // a run of wall along X at depth z: plaster, a stone foot, weather stains, the coping's near slope and ridge
  const wallX=(xa,xb,z,k=1)=>{ solid([[xa,0,z],[xb,0,z],[xb,wh,z],[xa,wh,z]],wallC,.8*k); fill([[xa,0,z],[xb,0,z],[xb,.06,z],[xa,.06,z]],stone,.6*k); fill([[xa,wh-.035,z],[xb,wh-.035,z],[xb,wh,z],[xa,wh,z]],K,.08*k);
    for(let j=0;j<6;j++){ const x=lerp(xa,xb,r()), y=wh-.05-r()*.24, a=F([[x,y,z],[x+(r()-.5)*.02,y-.06,z]]); stroke(g,a,{w:lw*.6,k:.22*k,h:.8,e:.3,tp:1,dry:.6,seed:sd+40+j+q}); }
    const c0=[[xa-.02,wh-.008,z-.024],[xb+.02,wh-.008,z-.024],[xb+.02,wh+cp,z+.03],[xa-.02,wh+cp,z+.03]]; solid(c0,ROOF,.86*k);
    const n=Math.max(4,Math.round(Math.abs(xb-xa)/.058)); for(let j=0;j<n;j++){ const x=lerp(xa,xb,(j+.5)/n); ln([[x,wh-.008,z-.024],[x,wh+cp,z+.03]],.6,.55*k); }
    if(snow){ fill([[xa-.02,wh+.012,z-.012],[xb+.02,wh+.012,z-.012],[xb+.02,wh+cp+.018,z+.03],[xa-.02,wh+cp+.018,z+.03]],P2,.97); }
    ln([c0[3],c0[2]],1.3,.85*k); ln([c0[0],c0[1]],1,.75*k); ln([[xa,0,z],[xb,0,z]],1.2,.8*k); };
  // a run of wall along Z at x: the face turned to the eye (lit if it looks left, shaded if it looks right), the coping, the far end
  const wallZ=(x,za,zb,k=1)=>{ const rt=ex>x, sg=rt?1:-1; solid([[x,0,za],[x,0,zb],[x,wh,zb],[x,wh,za]],wallC,.8*k); fill([[x,0,za],[x,0,zb],[x,.06,zb],[x,.06,za]],stone,.6*k); if(rt) fill([[x,0,za],[x,0,zb],[x,wh,zb],[x,wh,za]],K,.13*k);
    const c0=[[x+sg*.024,wh-.008,za],[x+sg*.024,wh-.008,zb],[x,wh+cp,zb],[x,wh+cp,za]]; solid(c0,ROOF,.84*k); if(snow) fill([[x+sg*.012,wh+.012,za],[x+sg*.012,wh+.012,zb],[x,wh+cp+.018,zb],[x,wh+cp+.018,za]],P2,.97);
    const n=Math.max(4,Math.round((zb-za)/.09)); for(let j=0;j<n;j++){ const z=lerp(za,zb,(j+.5)/n); ln([[x+sg*.024,wh-.008,z],[x,wh+cp,z]],.5,.5*k); }
    ln([c0[3],c0[2]],1.2,.8*k); ln([c0[0],c0[1]],.9,.7*k); ln([[x,0,za],[x,0,zb]],1,.7*k); ln([[x,0,zb],[x,wh,zb]],.8,.6*k); };
  // --- the yard: the back wall, the earth of the court, the hall, the two side walls
  wallX(-WX,WX,D,.8);
  solid([[-WX,0,wz],[WX,0,wz],[WX,0,D],[-WX,0,D]],[214,204,184],.7);
  const side=sg=>wallZ(sg*WX,wz,D,.9), outL=ex<-WX, outR=ex>WX;
  if(!outL) side(-1); if(!outR) side(1);
  if(o.hall!==false){ const x0=-.95, x1=.95, z0=1.45, z1=2.0, pt=.05, hw=.74, k=.82, hc=[206,196,176];
    solid([[x0-.1,pt,z0-.14],[x1+.1,pt,z0-.14],[x1+.1,pt,z1+.04],[x0-.1,pt,z1+.04]],stone,.5); solid([[x0-.1,0,z0-.14],[x1+.1,0,z0-.14],[x1+.1,pt,z0-.14],[x0-.1,pt,z0-.14]],stone,.8); ln([[x0-.1,pt,z0-.14],[x1+.1,pt,z0-.14]],.8,.6);
    for(const sg of [-1,1]){ const X=sg<0?x0:x1; if(!sees([X,0,z0],[sg,0,0])) continue; const sf=[[X,pt,z0],[X,pt,z1],[X,hw,z1],[X,hw,z0]]; solid(sf,hc,.8); if(sg>0) fill(sf,K,.14); ln([[X,pt,z1],[X,hw,z1]],.8,.6*k); ln([[X,pt,z0],[X,pt,z1]],.8,.6*k); }
    const ff=[[x0,pt,z0],[x1,pt,z0],[x1,hw,z0],[x0,hw,z0]]; solid(ff,hc,.8); fill([[x0+.03,.2,z0],[x1-.03,.2,z0],[x1-.03,.62,z0],[x0+.03,.62,z0]],K,.16); fill([[-.12,pt,z0],[.12,pt,z0],[.12,.6,z0],[-.12,.6,z0]],K,.5); fill([[x0,.62,z0],[x1,.62,z0],[x1,hw,z0],[x0,hw,z0]],red,.55);
    for(let j=0;j<=6;j++){ const x=lerp(x0,x1,j/6); fill([[x-.016,pt,z0],[x+.016,pt,z0],[x+.016,hw,z0],[x-.016,hw,z0]],red,.8); }
    for(let j=0;j<6;j++){ if(j===2||j===3) continue; const a=lerp(x0,x1,j/6)+.04, b=lerp(x0,x1,(j+1)/6)-.04; for(let i=1;i<4;i++){ const x=lerp(a,b,i/4); ln([[x,.22,z0],[x,.6,z0]],.5,.4*k); } ln([[a,.41,z0],[b,.41,z0]],.5,.4*k); }
    ln([[x0,pt,z0],[x1,pt,z0]],.9,.7*k); ln([[x0,pt,z0],[x0,hw,z0]],.9,.7*k); ln([[x1,pt,z0],[x1,hw,z0]],.9,.7*k);
    fill([[x0-.2,.7,z0-.18],[x1+.2,.7,z0-.18],[x1,hw+.04,z0],[x0,hw+.04,z0]],K,.42);
    hipRoof3(g,C,{x0:x0-.2,x1:x1+.2,z0:z0-.18,z1:z1+.18,he:.7,hr:1.16,rin:.4},{s,lw:lw*.8,seed:sd+400,al:.8,ink:.8,snow,tiles:26}); }
  if(outL) side(-1); if(outR) side(1);
  g.save(); g.globalCompositeOperation='source-atop'; g.fillStyle=rgba([228,228,224],.26); g.fillRect(-s*2,-s*2,s*4,s*3); g.restore(); // the yard lies farther back than the gate: a veil of air over it
  // --- the gate bay's side turned to the eye (the flank wall then covers what lies behind it), the flank walls either side of the gate
  const baySide=(za,zb)=>{ for(const sg of [-1,1]){ const X=sg*bw; if(!sees([X,0,0],[sg,0,0])) continue; const sf=[[X,0,za],[X,0,zb],[X,ht,zb],[X,ht,za]];
    solid(sf,wallC,.82); if(sg>0) fill(sf,K,.15); fill([[X,0,za],[X,0,zb],[X,.06,zb],[X,.06,za]],stone,.6);
    for(const [a,b] of [[0,.05],[dg-.05,dg]]) if(a<zb) fill([[X,0,a],[X,0,Math.min(b,zb)],[X,hb,Math.min(b,zb)],[X,hb,a]],red,.85); fill([[X,hb-.06,za],[X,hb-.06,zb],[X,ht,zb],[X,ht,za]],red,.7);
    ln([[X,0,za],[X,0,zb]],1.1,.8); if(zb>=dg) ln([[X,0,dg],[X,ht,dg]],1,.75); ln([[X,hb-.06,za],[X,hb-.06,zb]],.8,.7); } };
  baySide(0,dg);
  wallX(-WX,-bw,wz); wallX(bw,WX,wz);
  for(const sg of [-1,1]) ln([[sg*WX,0,wz],[sg*WX,wh+cp,wz+.03]],1,.75);
  fill([[bw,0,wz],[bw+.07,0,wz],[bw+.17,wh,wz],[bw,wh,wz]],K,.09); // the gate's shadow on the wall: the light comes from the upper left
  // --- the gate bay: the passage, the doors, posts and lintel, the roof
  baySide(0,wz);
  const lf=.012, hx=gw-.03, w=hx-.006, ang=o.open?1.02:0, ca=Math.cos(ang), sa=Math.sin(ang), dz=.03;
  if(o.open){ // the passage seen through the open doors: floor, walls, ceiling, and the court beyond
    solid([[-gw,0,0],[gw,0,0],[gw,0,dg],[-gw,0,dg]],stone,.7); solid([[-gw,hd,0],[gw,hd,0],[gw,hd,dg],[-gw,hd,dg]],K,.7);
    for(const sg of [-1,1]){ const X=sg*gw, pw=[[X,0,0],[X,0,dg],[X,hd,dg],[X,hd,0]]; solid(pw,wallC,.85); fill(pw,K,sg*ex<sg*X?.34:.5); ln([[X,0,dg],[X,hd,dg]],.7,.6); ln([[X,0,0],[X,0,dg]],.7,.5); }
    ln([[-gw,hd,dg],[gw,hd,dg]],.7,.6); ln([[-gw,0,dg],[gw,0,dg]],.7,.5); }
  for(const sg of [-1,1]){ const H0=[sg*hx,dz], E=[sg*(hx-w*ca),dz+w*sa], at=(u,y)=>[lerp(H0[0],E[0],u),y,lerp(H0[1],E[1],u)], dr=[at(0,lf),at(1,lf),at(1,hd),at(0,hd)];
    solid(dr,red,.9); fill(dr,K,o.open?(sg>0?.05:.22):.08); q++; ix_ink(g,[...F(dr),F(dr)[0]],lw*1.1,.85,sd+60+sg);
    for(let rw=0;rw<5;rw++) for(let cl=0;cl<4;cl++){ const p3=at(1-(cl+.6)/4.6,lerp(.06,hd-.05,rw/4)), p=C.P(p3[0]*s,p3[1]*s,p3[2]*s), m=C.m(p3[2]*s); ix_fill(g,blob(p[0],p[1],s*.006*m*(o.open?Math.max(.45,ca):1),s*.006*m,sd+70+rw*4+cl,.15,7),[196,160,80],.95,1); }
    const k3=at(.84,.26), kp=C.P(k3[0]*s,k3[1]*s,k3[2]*s), km=C.m(k3[2]*s), kb=blob(kp[0],kp[1]+s*.02*km,s*.02*km*(o.open?Math.max(.45,ca):1),s*.022*km,sd+90+sg,.1,9), kc=crPts(kb,3); stroke(g,kc.concat([kc[0]]),{w:lw*1.2,k:.85,col:[150,120,60],h:1,e:.8,tp:1,seed:sd+92}); }
  if(!o.open) fill([[-hx,0,dz],[hx,0,dz],[hx,.024,dz],[-hx,.024,dz]],[104,44,34],.95); else ln([[-hx,0,dz],[hx,0,dz]],.8,.6);
  for(const sg of [-1,1]){ const a=sg*(gw-.03), b=sg*(gw+.03), c=sg*bw; solid([[b,0,0],[c,0,0],[c,hb,0],[b,hb,0]],wallC,.82); fill([[b,0,0],[c,0,0],[c,.06,0],[b,.06,0]],stone,.6); solid([[a,0,0],[b,0,0],[b,hb,0],[a,hb,0]],red,.9); fill([[lerp(a,b,.55),0,0],[b,0,0],[b,hb,0],[lerp(a,b,.55),hb,0]],K,.16); ln([[a,0,0],[a,hd,0]],1.2,.85); ln([[b,0,0],[b,hd,0]],1,.8); ln([[c,0,0],[c,ht,0]],1.2,.85); }
  solid([[-bw,hd,0],[bw,hd,0],[bw,hb,0],[-bw,hb,0]],red,.86); fill([[-bw,hd,0],[bw,hd,0],[bw,hd+.05,0],[-bw,hd+.05,0]],K,.16); ln([[-bw,hd,0],[bw,hd,0]],1.2,.85); ln([[-bw,hb,0],[bw,hb,0]],1,.8);
  fill([[-.12,hd+.035,0],[.12,hd+.035,0],[.12,hb-.015,0],[-.12,hb-.015,0]],[60,70,80],.9); for(let k=0;k<2;k++){ const a=F([[-.02+k*.04-.015,hd+.05,0],[-.02+k*.04+.012,hb-.03,0]]); stroke(g,a,{w:lw*2,k:.9,col:[210,180,90],h:1,e:.4,tp:1,seed:sd+96+k,prof:'c'}); }
  solid([[-bw,hb,0],[bw,hb,0],[bw,ht,0],[-bw,ht,0]],[196,186,166],.9); for(let k=0;k<7;k++){ const x=-gw+k*gw/3; fill([[x-.022,hb,0],[x+.022,hb,0],[x+.028,hb+.036,0],[x-.028,hb+.036,0]],[120,140,150],.9); ln([[x-.028,hb+.036,0],[x+.028,hb+.036,0]],.6,.6); }
  const R={x0:-.6,x1:.6,z0:-.16,z1:dg+.16,he:.585,hr:.93,rin:.25};
  fill([[R.x0,R.he,R.z0],[R.x1,R.he,R.z0],[bw,ht,0],[-bw,ht,0]],K,.5); // under the eave
  if(C.eh<R.he*s) for(const sg of [-1,1]){ const X=sg<0?R.x0:R.x1; fill([[X,R.he,R.z0],[X,R.he,R.z1],[sg*bw,ht,dg],[sg*bw,ht,0]],K,.5); }
  fill([[-bw,hd+.02,0],[bw,hd+.02,0],[bw,ht,0],[-bw,ht,0]],K,.1);
  hipRoof3(g,C,R,{s,lw,seed:sd+100,snow});
  // --- the stone step before the door, the two drum stones, the lanterns
  solid([[-.46,.022,-.2],[.46,.022,-.2],[.46,.022,0],[-.46,.022,0]],[196,192,182],.7); solid([[-.46,0,-.2],[.46,0,-.2],[.46,.022,-.2],[-.46,.022,-.2]],stone,.9); if(snow) fill([[-.46,.03,-.2],[.46,.03,-.2],[.46,.03,-.05],[-.46,.03,-.05]],P2,.9);
  ln([[-.46,.022,-.2],[.46,.022,-.2]],1,.75); ln([[-.46,0,-.2],[.46,0,-.2]],1.2,.8); ln([[.46,.022,-.2],[.46,.022,0]],.8,.6); ln([[-.46,.022,-.2],[-.46,.022,0]],.8,.6);
  for(const sg of [-1,1]){ const X=sg*gw, bx=[[X-.05,.022,-.05],[X+.05,.022,-.05],[X+.05,.07,-.05],[X-.05,.07,-.05]]; solid(bx,[186,182,172],.9); fill([[X-.05,.07,-.05],[X+.05,.07,-.05],[X+.05,.07,0],[X-.05,.07,0]],[206,202,192],1); q++; ix_ink(g,[...F(bx),F(bx)[0]],lw*.9,.75,sd+54+sg);
    const p=C.P(X*s,.104*s,-.05*s), db=blob(p[0],p[1],s*.03,s*.034,sd+56+sg,.06,12), bb=crPts(db,3); ix_fill(g,db,P2,1,1); ix_fill(g,db,[178,174,164],.9,1); stroke(g,bb.concat([bb[0]]),{w:lw*.9,k:.75,h:.9,e:.6,tp:1,seed:sd+58+sg}); ix_fill(g,blob(p[0],p[1],s*.012,s*.014,sd+59+sg,.06,8),K,.22,1); }
  if(o.lamp) for(const sg of [-1,1]){ const top=C.P(sg*.2*s,R.he*s,-.1*s), c=C.P(sg*.2*s,.47*s,-.1*s), gl=g.createRadialGradient(c[0],c[1],0,c[0],c[1],s*.2); gl.addColorStop(0,'rgba(255,196,120,.34)'); gl.addColorStop(1,'rgba(255,196,120,0)'); g.fillStyle=gl; g.fillRect(c[0]-s*.2,c[1]-s*.2,s*.4,s*.4);
    stroke(g,[top,[c[0],c[1]-s*.04]],{w:lw*.6,k:.8,h:1,e:.9,tp:1,seed:sd+150}); const lp=blob(c[0],c[1],s*.03,s*.04,sd+151+sg,.06,10), lc=crPts(lp,3); ix_fill(g,lp,ZHU,.9,1); stroke(g,lc.concat([lc[0]]),{w:lw*.7,k:.8,h:.9,e:.5,tp:1,seed:sd+152}); stroke(g,[[c[0],c[1]+s*.04],[c[0],c[1]+s*.075]],{w:lw*.7,k:.7,col:ZHU,h:1,e:.3,tp:1,seed:sd+153}); }
  // what stands far off is paler and cooler
  farVeil(g,C,-s*2,-s*2,s*4,s*3);
}];
// the wine jar: a wide-shouldered stoneware jar, dark glaze running down to an unglazed buff foot, a red cloth tied over the mouth.
// Same anchor and height as before (drawn right of x, centred at x+.70 ss·H, about .24 ss·H wide; the cap reaches .38 ss·H up). Plain is the default;
// sprigs:1 puts the two leafy sprigs in its mouth (plain:1 is still accepted and means plain).
function wineJarItems(sprigs){ const ink=.88, it=[], GL=[80,54,36], BUFF=[202,178,136], RED=[170,54,36];
  const body=[[266,0],[257,-12],[247,-38],[242,-64],[242,-88],[249,-106],[261,-120],[275,-130],[280,-136],[279,-142],[281,-145],[303,-145],[305,-142],[304,-136],[309,-130],[323,-120],[335,-106],[342,-88],[342,-64],[337,-38],[327,-12],[318,0]];
  const glaze=[[244,-52],[242,-64],[242,-88],[249,-106],[261,-120],[275,-130],[280,-136],[304,-136],[309,-130],[323,-120],[335,-106],[342,-88],[342,-64],[340,-50],[333,-46],[328,-52],[322,-36],[316,-48],[306,-44],[298,-49],[291,-41],[284,-28],[279,-44],[270,-47],[262,-42],[255,-49]];
  const lit=[[252,-66],[252,-90],[259,-106],[271,-118],[281,-124],[284,-119],[272,-108],[265,-92],[263,-70],[259,-58]];
  const shade=[[342,-88],[335,-106],[322,-120],[326,-100],[328,-76],[326,-52],[333,-46],[340,-50],[342,-64]];
  it.push(['o',cr(body,true),1],['f',cr(body,true),.5,BUFF,2],['f',cr(glaze,true),.74,GL,2],['f',cr(shade,true),.35,K,3],['f',cr(lit,true),.42,P2,3]);
  it.push(['s',cr([[246,-100],[292,-110],[338,-100]]),1.2,.32,'i']); // a thrown ridge round the shoulder
  it.push(['s',cr(body.slice(0,11))+' '+cr(body.slice(11)),2.6,ink,'i'],['s',cr([[266,0],[292,3],[318,0]]),2.2,ink*.8,'i']);
  const cap=[[273,-133],[276,-146],[283,-156],[292,-160],[301,-156],[308,-146],[311,-133],[305,-137],[299,-132],[292,-136],[285,-132],[279,-136]];
  it.push(['o',cr(cap,true),1],['f',cr(cap,true),.68,RED,2],['f',cr([[281,-150],[290,-158],[298,-156],[288,-150]],true),.28,P2,2],['s',cr(cap,true),1.8,ink*.85,'i'],
    ['s',cr([[277,-139],[292,-142],[307,-139]])+' '+cr([[303,-140],[309,-131],[307,-122]]),1.6,ink,'i']);
  if(sprigs){ const X=v=>v*1.3+80, Y=v=>v*1.3; it.push(['s',cr([[X(160),Y(-120)],[X(200),Y(-260)]])+' '+cr([[X(165),Y(-120)],[X(120),Y(-250)]]),3,.8,'n'],['f',cr([[X(200),Y(-260)],[X(260),Y(-300)],[X(230),Y(-250)]],true),.7,MALA,2],['f',cr([[X(120),Y(-250)],[X(60),Y(-290)],[X(100),Y(-240)]],true),.7,MALA,2]); }
  return it; }
defFig('winejar',{plain:wineJarItems(0),sprigs:wineJarItems(1)});
XACT.winejar=(g,c)=>{ const {o,x,y,H}=c; figSprite(g,'winejar',o.sprigs&&!o.plain?'sprigs':'plain',x,y,H*(o.ss||.1)*2.4,1); };

// ===== 89i: the Eight Sights of Fengxiang — stone drums, a hound, temple murals, a mouse, a stone dragon spout,
// a phoenix, a many-storeyed pavilion

/* ---------- a stone drum: a squat, rounded boulder dressed into a drum, columns of worn archaic script running round it ---------- */
SPRITES.stonedrum=[1.3,1.25,(g,s,o)=>{ const sd=o.seed||73, r=mulberry(sd), lw=Math.max(1,s*.008), st=[156,150,136], w=s*.5, h=s*(.85+r()*.15);
  // silhouette: flat-ish top, bulging flanks, a little lopsided, a chipped shoulder
  const L=[], R=[], N=20; for(let k=0;k<=N;k++){ const f=k/N, y=-f*h, bulge=Math.sin(Math.PI*(.15+f*.75)), wd=w*(.78+.24*bulge)*(1+(r()-.5)*.05); L.push([-wd,y]); R.push([wd*(1+(f>.8?-.06:0)),y]); }
  const topL=L[N], topR=R[N], top=[topL,[lerp(topL[0],topR[0],.3),topL[1]-s*.035],[lerp(topL[0],topR[0],.7),topR[1]-s*.03],topR];
  const body=[...L,...top.slice(1,-1),...R.slice().reverse()]; const pth=new Path2D(cr(body,true));
  g.fillStyle=rgba(st,.95); g.fill(pth); g.save(); g.clip(pth);
  // rounded modelling: dark right flank, a lit band at left, the top surface paler
  const gr=g.createLinearGradient(-w,0,w,0); gr.addColorStop(0,rgba(P2,.22)); gr.addColorStop(.35,rgba(P2,0)); gr.addColorStop(.75,rgba(K,.12)); gr.addColorStop(1,rgba(K,.32)); g.fillStyle=gr; g.fillRect(-w*1.3,-h-s*.1,w*2.6,h+s*.2);
  g.fillStyle=rgba(P2,.25); g.fill(new Path2D(cr([[-w*.9,-h+s*.02],[0,-h-s*.035],[w*.9,-h+s*.02],[0,-h+s*.06]],true)));
  // columns of script: archaic graphs, worn to smudges in places, following the drum's curve
  const cols=o.cols||7; for(let c=0;c<cols;c++){ const u=(c+.5)/cols*1.6-.8, cx=Math.sin(u*1.2)*w*.9, sq=Math.cos(u*1.2);
    for(let j=0;j<7;j++){ const cy=-h*.12-j*h*.115, worn=r()<(o.worn??.35); if(worn){ g.fillStyle=rgba(K,.08+r()*.1); g.fill(blobPath(cx,cy,s*.03*sq,s*.03,sd+c*10+j,.4)); continue; }
      const gs=s*.03; for(let q=0;q<3+((r()*3)|0);q++){ const a=r()*6.28, l=gs*(.5+r()*.8), x0=cx+(r()-.5)*gs*sq, y0=cy+(r()-.5)*gs; const P=[[x0,y0],[x0+Math.cos(a)*l*sq*.6,y0+Math.sin(a)*l*.6],[x0+Math.cos(a+.6)*l*sq,y0+Math.sin(a+.6)*l]];
        stroke(g,crPts(P,3),{w:Math.max(.6,lw*.8*sq),k:.65,h:.9,e:.6,tp:1,seed:sd+c*100+j*10+q,prof:'c'}); } } }
  // pits, cracks, a broken flake off the shoulder
  for(let k=0;k<40;k++){ const x=(r()-.5)*w*1.8, y=-r()*h; g.fillStyle=rgba(K,.15+r()*.25); g.beginPath(); g.ellipse(x,y,s*(.003+r()*.006),s*(.002+r()*.004),r()*3,0,6.283); g.fill(); }
  for(let k=0;k<3;k++){ const x=(r()-.5)*w, y=-h*(.2+r()*.6); stroke(g,[[x,y],[x+s*.04,y+s*.06],[x+s*.02,y+s*.14]],{w:lw*.7,k:.6,h:.8,e:.3,tp:1,seed:sd+500+k,prof:'c'}); }
  wash(g,blobPath(w*.62,-h*.9,s*.12,s*.06,sd+510,.4),K,.2,s*.02,.4);
  g.restore();
  stroke(g,crPts(L,2),{w:lw*1.6,k:.85,h:.9,e:.5,tp:1,dry:.3,seed:sd+520,prof:'c'}); stroke(g,crPts(R,2),{w:lw*2,k:.88,h:.9,e:.5,tp:1,dry:.3,seed:sd+521,prof:'c'}); stroke(g,crPts(top,4),{w:lw*1.4,k:.8,h:.9,e:.5,tp:1,dry:.3,seed:sd+522,prof:'c'});
  // the hollow scooped in the top when it served as a mortar
  if(o.mortar){ const m=blob(0,-h-s*.005,w*.35,s*.04,sd+530,.1,10); ix_fill(g,m,K,.5,1); stroke(g,crPts([...m,m[0]],3),{w:lw,k:.7,h:.9,e:.5,tp:1,seed:sd+531}); }
  for(let k=0;k<10;k++){ const x=(r()-.5)*w*2, l=s*(.03+r()*.05); stroke(g,[[x,s*.004],[x+(r()-.5)*l*.4,-l]],{w:lw,k:.6,col:[110,112,80],h:1,e:.1,tp:1.4,seed:sd+540+k}); }
}];

/* ---------- a hound: deep chest, tucked belly, long legs, a whip of a tail ---------- */
function houndItems(pose){ const it=[], ink=.85, coat=[196,160,96], dark=[160,126,74], pale=[232,216,180], sw=pose==='run'?1:0;
  const limb=(P,W_)=>{ const L=[], R=[]; for(let i=0;i<P.length;i++){ const a=P[Math.max(0,i-1)], b=P[Math.min(P.length-1,i+1)], d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]]; L.push(v_add(P[i],v_mul(n,W_[i]/2))); R.push(v_sub(P[i],v_mul(n,W_[i]/2))); } return {L,R}; };
  const rot=(P,ang)=>{ const o=P[0], c=Math.cos(ang), s_=Math.sin(ang); return P.map(p=>{ const d=v_sub(p,o); return [o[0]+d[0]*c-d[1]*s_,o[1]+d[0]*s_+d[1]*c]; }); };
  const leg=(x,front,ang,dk)=>{ let P=front?[[x,-440],[x+6,-300],[x+4,-170],[x+14,-60],[x+40,0]]:[[x,-470],[x-60,-320],[x-20,-200],[x-34,-70],[x-4,0]]; const W_=front?[70,46,34,30,32]:[110,60,40,30,32]; P=rot(P,ang);
    const {L,R}=limb(P,W_), f=P[P.length-1]; it.push(['f',crShape(L,R),.95,dk?dark:coat,1],['s',cr(L),3,ink,'c'],['s',cr(R),3,ink,'c'],['f',cr([[f[0]-22,f[1]+2],[f[0]-14,f[1]-20],[f[0]+30,f[1]-18],[f[0]+36,f[1]+2]],true),.9,dk?dark:coat,0],['s',cr([[f[0]-20,f[1]+2],[f[0]+36,f[1]+2]]),3,ink,'n']); };
  leg(-260,0,sw*.5,1); leg(200,1,-sw*.6,1);
  const back=[[-330,-560],[-160,-600],[60,-590],[200,-600]], belly=[[-320,-470],[-160,-430],[0,-380],[160,-330],[240,-400]];
  const body=[[-360,-520],...back,[260,-560],[280,-460],...belly.slice().reverse(),[-350,-480]]; it.push(['f',cr(body,true),.95,coat,2],['f',cr([[150,-350],[250,-420],[270,-480],[200,-460],[100,-380]],true),.7,pale,3]);
  it.push(['s',cr(back),4.5,ink,'c'],['s',cr(belly),4,ink,'c']);
  leg(-200,0,-sw*.45,0); leg(250,1,sw*.7,0);
  it.push(['s',cr([[-350,-540],[-440,-600],[-520,-640],[-560,-620]]),14,ink,'n'],['s',cr([[-350,-540],[-440,-600],[-520,-640]]),10,.6,'n']);
  const neck=[[180,-590],[260,-700],[340,-760],[400,-720],[330,-600],[280,-480]]; it.push(['f',cr(neck,true),.95,coat,2],['s',cr(neck.slice(0,4)),4,ink,'c'],['s',cr(neck.slice(3)),3.5,ink,'c']);
  const head=[[310,-780],[380,-820],[460,-800],[560,-760],[580,-730],[540,-712],[440,-700],[360,-700],[320,-730]]; it.push(['f',cr(head,true),.95,coat,2],['f',cr([[480,-740],[575,-735],[545,-714],[470,-712]],true),.6,pale,1],['s',cr(head,true),4,ink,'c']);
  it.push(['f',cr([[566,-748],[584,-742],[578,-728],[562,-734]],true),.95,K,0],['f',cr([[430,-782],[446,-788],[452,-776],[436,-772]],true),.95,K,0],['s',cr([[500,-716],[560,-716]]),2.5,ink,'n']);
  const ear=[[370,-800],[340,-760],[330,-700],[352,-690],[380,-740],[400,-790]]; it.push(['f',cr(ear,true),.95,dark,1],['s',cr(ear),3,ink,'c']);
  it.push(['s',cr([[300,-660],[330,-650],[370,-660]]),5,.85,'n'],['s',cr([[340,-650],[348,-620]]),4,.85,'n']);
  return it; }
defFig('hound',{stand:paintFig(houndItems('stand')),run:paintFig(houndItems('run'))});
XACT.hound=(g,c)=>{ const {o,t,x,y,H,dir,u}=c, mv=o.m&&u>0&&u<1, s=H*(o.ss||.16); if(mv) figCycle(g,'hound',['stand','run'],t*3,x,y,s,dir); else figSprite(g,'hound','stand',x,y,s,dir);
  if(o.lead){ const hx=x-dir*s*.0+dir*s*.32, hy=y-s*.66, P=[[hx,hy],[lerp(hx,o.lead[0]*c.W,.5),Math.max(hy,o.lead[1]*c.H)+s*.12],[o.lead[0]*c.W,o.lead[1]*c.H]]; stroke(g,crPts(P,6),{w:Math.max(1,s*.01),k:.85,col:ZHU,h:1,e:.9,tp:1,seed:5}); } };

/* ---------- a field mouse ---------- */
XACT.mouse=(g,c)=>{ const {o,t,x,y,H,dir,i}=c, s=H*(o.ss||.03), hop=Math.abs(Math.sin(t*5+i))*s*.15*(o.still?0:1); g.save(); g.translate(x,y-hop); g.scale(dir,1);
  const body=[[-s*.6,-s*.05],[-s*.55,-s*.4],[-s*.1,-s*.55],[s*.35,-s*.4],[s*.62,-s*.18],[s*.55,-s*.04],[0,0]]; g.fillStyle=rgba([140,120,100],.95); g.fill(new Path2D(cr(body,true))); stroke(g,crPts([...body,body[0]],3),{w:Math.max(.6,s*.04),k:.85,h:.9,e:.5,tp:1,seed:3,prof:'c'});
  g.fillStyle=rgba([150,128,108],1); g.fill(blobPath(s*.18,-s*.48,s*.14,s*.12,4,.15)); g.fillStyle=rgba(K,.9); g.fill(blobPath(s*.42,-s*.3,s*.04,s*.035,5,.1)); g.fill(blobPath(s*.62,-s*.13,s*.03,s*.025,6,.1));
  stroke(g,crPts([[-s*.6,-s*.08],[-s*1.0,-s*.02],[-s*1.3,-s*.2]],4),{w:Math.max(.5,s*.03),k:.8,h:1,e:.3,tp:1,seed:7});
  for(const a of [-.25,0,.25]) stroke(g,[[s*.6,-s*.12],[s*.95,-s*.12+a*s*.4]],{w:Math.max(.4,s*.012),k:.7,h:1,e:.3,tp:1,seed:8}); g.restore(); };

/* ---------- a temple wall painting: aged plaster in a frame of timbers, the painted scene inside, flaking at the edges ---------- */
SPRITES.mural=[2.1,1.25,(g,s,o)=>{ const sd=o.seed||79, r=mulberry(sd), lw=Math.max(1,s*.006), W2=s*.98, top=-s*1.15, pic=o.pic||'nirvana', plaster=[226,214,190];
  ix_fill(g,[[-W2,0],[W2,0],[W2,top],[-W2,top]],plaster,.96); const gr=g.createLinearGradient(0,top,0,0); gr.addColorStop(0,rgba(K,.08)); gr.addColorStop(1,rgba([150,120,80],.12)); g.fillStyle=gr; g.fillRect(-W2,top,W2*2,-top);
  g.save(); g.clip(ix_poly([[-W2,0],[W2,0],[W2,top],[-W2,top]]));
  const fig=(x,y,h,dir,ink)=>{ g.save(); g.globalAlpha=ink; scholar(g,x,y,h,0,0,dir); g.restore(); };
  if(pic==='nirvana'){ // the Buddha lying on his right side between twin sala trees, a halo behind his head, mourners at his feet
    for(const tx of [-s*.6,s*.62]){ stroke(g,crPts([[tx,-s*.05],[tx-s*.02,-s*.45],[tx+s*.03,-s*.8]],6),{w:s*.03,k:.7,col:[110,80,60],h:1,e:.5,tp:1,dry:.4,seed:sd+(tx>0?1:0)});
      for(let k=0;k<26;k++){ const a=r()*6.28, d=Math.sqrt(r())*s*.2; g.fillStyle=rgba(r()<.6?[96,128,96]:[140,160,110],.5); g.fill(blobPath(tx+Math.cos(a)*d,-s*.85+Math.sin(a)*d*.6,s*.04,s*.025,sd+10+k,.3,a)); } }
    // the couch, then the Buddha: head on his right hand, shoulder and hip rising under the robe, feet laid together
    const bx=-s*.05, by=-s*.26; ix_fill(g,[[bx-s*.46,by+s*.04],[bx+s*.46,by+s*.04],[bx+s*.43,by+s*.16],[bx-s*.43,by+s*.16]],[150,96,64],.65); ix_ink(g,[[bx-s*.46,by+s*.04],[bx+s*.46,by+s*.04]],lw,.75,sd+29);
    const robe=[[bx-s*.44,by+s*.04],[bx-s*.44,by-s*.01],[bx-s*.38,by-s*.04],[bx-s*.2,by-s*.06],[bx-s*.02,by-s*.12],[bx+s*.1,by-s*.08],[bx+s*.24,by-s*.13],[bx+s*.32,by-s*.16],[bx+s*.36,by-s*.08],[bx+s*.36,by+s*.04]];
    ix_fill(g,robe,[188,84,52],.82,1); for(let k=0;k<6;k++){ const x=bx-s*.32+k*s*.11; stroke(g,crPts([[x,by-s*.06+Math.abs(k-2.5)*s*.004],[x+s*.05,by-s*.01],[x+s*.04,by+s*.035]],4),{w:lw*.9,k:.55,h:.9,e:.4,tp:1,seed:sd+30+k,prof:'c'}); }
    stroke(g,crPts(robe,5),{w:lw*1.3,k:.8,h:.9,e:.5,tp:1,seed:sd+36,prof:'c'});
    for(const dy of [0,s*.022]) ix_fill(g,blob(bx-s*.45,by-s*.005+dy,s*.025,s*.012,sd+44+dy,.1,8),FLESH,.95,1);
    const hx=bx+s*.4, hy=by-s*.17; const halo=blob(hx,hy,s*.13,s*.12,sd+37,.04,16); ix_fill(g,halo,[226,196,120],.42,1); stroke(g,crPts([...halo,halo[0]],3),{w:lw*1.2,k:.6,col:[190,140,60],h:.9,e:.6,tp:1,seed:sd+38});
    stroke(g,crPts([[bx+s*.34,by-s*.02],[bx+s*.4,by-s*.08],[hx+s*.02,hy+s*.04]],4),{w:s*.03,k:.9,col:FLESH,h:1,e:.7,tp:1,seed:sd+41});
    const face=blob(hx,hy,s*.042,s*.052,sd+39,.06,10); ix_fill(g,face,FLESH,.98,1); stroke(g,crPts([...face,face[0]],3),{w:lw*.8,k:.7,h:.9,e:.5,tp:1,seed:sd+42}); ix_fill(g,blob(hx-s*.005,hy-s*.045,s*.04,s*.022,sd+40,.2,8),[60,62,86],.92,1);
    stroke(g,[[hx+s*.008,hy],[hx+s*.024,hy-s*.002]],{w:lw*.7,k:.8,h:1,e:.5,tp:1,seed:sd+43});
    // a canopy hung above, and mourners: disciples at his feet, a king with hands raised
    stroke(g,crPts([[bx-s*.2,-s*.92],[bx+s*.05,-s*.95],[bx+s*.3,-s*.92]],5),{w:s*.03,k:.6,col:[150,80,60],h:1,e:.8,tp:1,seed:sd+45}); for(let k=0;k<7;k++){ const x=bx-s*.18+k*s*.08; stroke(g,[[x,-s*.92],[x+s*.005,-s*.82]],{w:lw*1.6,k:.5,col:[120,140,170],h:1,e:.3,tp:1,seed:sd+46+k}); }
    for(let k=0;k<4;k++) fig(-s*.62+k*s*.12,-s*.05,s*.3,1,.85);
    g.save(); g.globalAlpha=.85; XFIG.king(g,{x:s*.53,y:-s*.05,h:s*.32,t:0,o:{},dir:-1,walking:false,ph:0,W:0,H:0,L:{}}); g.restore(); }
  else if(pic==='crowd'){ // barbarian kings and ghost lords pressing forward in ranks, heads thrust out
    const kinds=['nuo','king','nuo','warrior','official','nuo','elder'];
    for(let row=0;row<3;row++){ const y=-s*(.62-row*.26), h=s*(.36+row*.06); for(let k=0;k<6;k++){ const x=-W2*.8+k*W2*.32+(row%2)*W2*.16+(r()-.5)*s*.04, kd=kinds[(k+row*3)%kinds.length];
      g.save(); g.globalAlpha=.88; if(kd==='warrior') warrior(g,x,y,h,0,{dir:1}); else XFIG[kd](g,{x,y,h,t:0,o:{},dir:1,walking:false,ph:0,W:0,H:0,L:{}}); g.restore(); } } }
  else if(pic==='disciples'){ // thin disciples, bones like cranes', ash-grey hearts
    const n=o.n||7; for(let k=0;k<n;k++) fig(-W2*.75+k*W2*1.5/(n-1||1),-s*.08-(k%2)*s*.05,s*(.5+(k%3)*.04),k%2?-1:1,.8); } // n: how many (default 7)
  else if(pic==='bamboo'){ // two clumps of bamboo before a gate, joints white with snow, leaves crossing every which way
    for(const bx of [-s*.45,s*.4]){ const T=bambooStalks(g,bx,-s*.02,s*1.0,sd+(bx>0?2:1),4); bambooLeaves(g,T,s*.16,0,0); } }
  g.restore();
  // flaking plaster and stains
  for(let k=0;k<12;k++){ const x=(r()<.5?-1:1)*W2*(.7+r()*.3), y=top*(.1+r()*.85), f=blob(x,y,s*(.02+r()*.05),s*(.015+r()*.03),sd+300+k,.3,8); ix_fill(g,f,[200,186,160],.9,1); stroke(g,crPts([...f,f[0]],3),{w:lw*.6,k:.4,h:.8,e:.4,tp:1,seed:sd+320+k}); }
  for(let k=0;k<4;k++){ const x=-W2+r()*W2*2; wash(g,blobPath(x,top*.1,s*.04,s*.2,sd+340+k,.3),[140,110,70],.12,s*.03,.2); }
  // framing timbers: posts and a lintel, red lacquer gone brown
  for(const sg of [-1,1]){ const x=sg*W2; ix_fill(g,[[x-s*.035,s*.005],[x+s*.035,s*.005],[x+s*.035,top-s*.06],[x-s*.035,top-s*.06]],[120,60,44],.9); ix_ink(g,[[x-s*.035,s*.005],[x-s*.035,top-s*.06]],lw*1.3,.85,sd+400+sg); ix_ink(g,[[x+s*.035,s*.005],[x+s*.035,top-s*.06]],lw*1.3,.85,sd+402+sg); }
  ix_fill(g,[[-W2-s*.05,top],[W2+s*.05,top],[W2+s*.05,top-s*.07],[-W2-s*.05,top-s*.07]],[120,60,44],.9); ix_ink(g,ix_hand([[-W2-s*.05,top],[W2+s*.05,top]],s*.002,sd+410),lw*1.4,.85,sd+410);
  ix_ink(g,ix_hand([[-W2,0],[W2,0]],s*.002,sd+411),lw*1.3,.8,sd+411);
}];

/* ---------- a stone chi-dragon head set in a bank, water pouring from its open mouth into the lake ---------- */
SPRITES.chispout=[4.4,.9,(g,s,o)=>{ const sd=o.seed||83, r=mulberry(sd), lw=Math.max(1,s*.008), st=[150,156,146], E=s*(o.wide?2.15:.62);
  // the stone bank it is set into: courses of dressed blocks, running off the picture when wide
  const bt=-s*.62; ix_fill(g,[[-E,0],[E,0],[E,bt],[-E,bt]],[176,172,162],.9); for(let k=1;k<5;k++){ const y=bt*k/5; ix_ink(g,ix_hand([[-E,y],[E,y]],s*.003,sd+k),lw*.7,.45,sd+k,{dry:.3}); for(let j=0;j<Math.ceil(2*E/(s*.26));j++){ const x=-E+(j+(k%2)*.5)*s*.26; if(x<E) ix_ink(g,[[x,y],[x,y-bt/5]],lw*.6,.4,sd+10+k*5+j); } }
  ix_ink(g,ix_hand([[-E,bt],[E,bt]],s*.003,sd+30),lw*1.4,.85,sd+30); for(let k=0;k<14*(E/(s*.62));k++){ const x=-E+r()*E*2; stroke(g,[[x,bt],[x+(r()-.5)*s*.03,bt-s*(.03+r()*.05)]],{w:lw,k:.6,col:[100,110,80],h:1,e:.1,tp:1.4,seed:sd+40+k}); }
  // the dragon head: brow ridges, bulging eye, curled snout, horns swept back, jaws open
  const hx=s*.02, hy=-s*.36; const head=[[hx-s*.2,hy-s*.12],[hx-s*.05,hy-s*.18],[hx+s*.12,hy-s*.15],[hx+s*.22,hy-s*.08],[hx+s*.26,hy-s*.01],[hx+s*.2,hy+s*.02],[hx+s*.06,hy+s*.0],[hx+s*.2,hy+s*.06],[hx+s*.18,hy+s*.12],[hx+s*.02,hy+s*.12],[hx-s*.16,hy+s*.08],[hx-s*.22,hy-s*.02]];
  ix_fill(g,head,st,.95,1); g.save(); g.clip(new Path2D(cr(head,true))); ix_fill(g,[[hx,hy+s*.04],[hx+s*.3,hy+s*.04],[hx+s*.3,hy+s*.2],[hx,hy+s*.2]],K,.18); g.restore(); stroke(g,crPts([...head,head[0]],4),{w:lw*1.5,k:.88,h:.9,e:.5,tp:1,seed:sd+50,prof:'c'});
  ix_fill(g,[[hx+s*.06,hy+s*.0],[hx+s*.2,hy+s*.03],[hx+s*.2,hy+s*.06],[hx+s*.06,hy+s*.04]],K,.75); for(let k=0;k<4;k++){ const x=hx+s*(.09+k*.03); stroke(g,[[x,hy+s*.01],[x+s*.005,hy+s*.025]],{w:lw*.8,k:.9,col:P2,h:1,e:.3,tp:1,seed:sd+52+k}); }
  ix_fill(g,blob(hx+s*.04,hy-s*.09,s*.04,s*.03,sd+56,.08,10),P2,.95,1); ix_fill(g,blob(hx+s*.05,hy-s*.09,s*.018,s*.018,sd+57,.08,8),K,.95,1); stroke(g,crPts([[hx-s*.02,hy-s*.12],[hx+s*.04,hy-s*.15],[hx+s*.1,hy-s*.12]],4),{w:lw*1.6,k:.85,h:.9,e:.5,tp:1,seed:sd+58,prof:'c'});
  for(const [a,l] of [[-2.6,.28],[-2.85,.24]]) stroke(g,crPts([[hx-s*.06,hy-s*.14],[hx-s*.06+Math.cos(a)*s*l*.5,hy-s*.14+Math.sin(a)*s*l*.5-s*.03],[hx-s*.06+Math.cos(a)*s*l,hy-s*.14+Math.sin(a)*s*l]],5),{w:lw*2.6,k:.8,h:1,e:.3,tp:1,seed:sd+60,prof:'c'});
  for(let k=0;k<5;k++){ const a=-2.2-k*.25; stroke(g,crPts([[hx-s*.16,hy+s*.02],[hx-s*.16+Math.cos(a)*s*.12,hy+s*.02+Math.sin(a)*s*.06],[hx-s*.16+Math.cos(a)*s*.2,hy+s*.08+Math.sin(a)*s*.02]],4),{w:lw*1.2,k:.6,h:.9,e:.3,tp:1,seed:sd+62+k,prof:'c'}); }
  stroke(g,crPts([[hx+s*.2,hy-s*.06],[hx+s*.27,hy-s*.1],[hx+s*.3,hy-s*.05]],3),{w:lw*1.2,k:.75,h:.9,e:.3,tp:1,seed:sd+70,prof:'c'});
  for(let k=0;k<20;k++){ g.fillStyle=rgba(r()<.5?MALA:K,.2+r()*.2); g.beginPath(); g.ellipse(hx+(r()-.5)*s*.4,hy+(r()-.5)*s*.2,s*.004,s*.003,0,0,6.283); g.fill(); }
}];
// the stream falling from the spout: a few wavering strands and a splash, animated
XACT.spout=(g,c)=>{ const {o,t,x,y,H,i}=c, len=H*(o.len||.16), w=H*(o.w||.012);
  for(let k=0;k<5;k++){ const off=(k-2)*w*.25, P=[]; for(let j=0;j<=10;j++){ const u=j/10; P.push([x+off+u*u*w*1.4+Math.sin(t*6+k+u*8)*w*.08,y+u*len]); } stroke(g,P,{w:Math.max(1,w*.35),k:.35,col:[220,232,236],h:1,e:.6,tp:1,seed:k+i}); stroke(g,P,{w:Math.max(.6,w*.1),k:.35,h:1,e:.5,tp:1,seed:k+i+9}); }
  for(let k=0;k<8;k++){ const ph=(t*1.5+k*.13)%1, a=-Math.PI*(.15+k/8*.7); stroke(g,[[x+w*1.4,y+len],[x+w*1.4+Math.cos(a)*H*.03*ph,y+len+Math.sin(a)*H*.02*ph]],{w:Math.max(.8,H*.003),k:.5*(1-ph),col:P2,h:1,e:.3,tp:1,seed:k}); } };

/* ---------- a phoenix in flight: crest, long neck, broad wings, the tail streaming in long eyed plumes ---------- */
function phoenixItems(up){ const it=[], ink=.85, body=[60,130,120], wing=[70,110,140], gold=[210,170,70], red=[196,70,50];
  const tail=[[-150,-480],[-420,-430],[-700,-380],[-900,-420]]; for(let k=0;k<5;k++){ const off=(k-2)*50, P=[[-150,-480],[-380,-440+off*.5],[-640,-400+off],[-880,-430+off*1.6+(k%2)*40]];
    it.push(['f',ribbon(P,40,14,6),.8,k%2?gold:body,2],['s',cr(P),3,ink,'n']); const e=P[3]; it.push(['f',cr([[e[0]-40,e[1]-22],[e[0]+10,e[1]-26],[e[0]+30,e[1]],[e[0]+5,e[1]+24],[e[0]-40,e[1]+18]],true),.9,red,1],['f',cr([[e[0]-14,e[1]-8],[e[0]+6,e[1]-8],[e[0]+6,e[1]+8],[e[0]-14,e[1]+8]],true),.9,K,0]); }
  const wy=up?-860:-300; const W1=[[-80,-520],[-140,wy*.6-200],[-40,wy],[120,wy*.9],[200,wy*.55-200],[120,-520]]; it.push(['f',cr(W1,true),.85,wing,2]);
  for(let k=0;k<6;k++){ const a=v_lerp(W1[1],W1[4],k/5), b=v_lerp([-20,-520],[100,-520],k/5); it.push(['s',cr([b,v_lerp(b,a,.6),a]),3,.7,'c']); }
  it.push(['s',cr(W1,true),3.5,ink,'c']);
  const bd=[[-200,-500],[-60,-560],[120,-560],[240,-600],[300,-640],[310,-600],[240,-540],[120,-470],[-80,-450]]; it.push(['f',cr(bd,true),.92,body,2],['f',cr([[100,-500],[240,-560],[260,-540],[140,-480]],true),.6,gold,2],['s',cr(bd,true),4,ink,'c']);
  const hd=[[300,-640],[340,-680],[390,-670],[420,-650],[380,-630],[330,-610]]; it.push(['f',cr(hd,true),.95,red,1],['s',cr(hd,true),3,ink,'c'],['f',cr([[350,-660],[362,-664],[364,-652],[352,-650]],true),.95,K,0],['f',cr([[415,-652],[450,-640],[412,-638]],true),.95,gold,0]);
  for(let k=0;k<3;k++) it.push(['s',cr([[330+k*16,-676],[310+k*20,-740-k*14],[330+k*24,-760-k*10]]),3,.85,'n']);
  const W2=[[-40,-520],[-20,wy*.55-260],[100,wy*.95+40],[240,wy*.75],[200,-520]]; it.push(['f',cr(W2,true),.9,[90,140,170],2]); for(let k=0;k<5;k++){ const a=v_lerp(W2[1],W2[3],k/4), b=v_lerp([0,-520],[180,-520],k/4); it.push(['s',cr([b,v_lerp(b,a,.65),a]),3,.7,'c']); } it.push(['s',cr(W2,true),3.5,ink,'c']);
  return it; }
defFig('phoenix',{up:paintFig(phoenixItems(1)),down:paintFig(phoenixItems(0))});
XACT.phoenix=(g,c)=>{ const {o,t,x,y,H,dir}=c, f=Math.sin(t*2.2)*.5+.5; figDraw(g,'phoenix',x,y,H*(o.ss||.2),dir,{a:'up',b:'down',u:f,paint:true}); };

/* ---------- a many-storeyed pavilion (ge), drawn in perspective (perspCam): a stone base, n storeys (o.n, default 4) stepping in, each
   with columns and lattice, a balcony and railing on the upper ones, a tiled skirt roof round the foot of the storey above, and a
   pyramid roof with a finial on the top one; bell:1 hangs bells from the eave corners. Model (units of s): square in plan, the base
   1.24 x 1.24 and 0.22 high, the ground storey 0.92 wide, each storey above 0.86 as wide; the foot (x, y) is the middle of the
   base's front edge on the ground ---------- */
SPRITES.ge=[2.2,2.6,(g,s,o,env)=>{ const sd=o.seed||89, C=perspCam(s,o,env), lw=Math.max(1,s*.006), n=o.n||4, col=[150,62,44], st=[176,172,162], wallC=[214,206,190], ex=C.vx/s;
  const F=P=>P.map(p=>C.P(p[0]*s,p[1]*s,p[2]*s)), fill=(P,c,a,sm)=>ix_fill(g,F(P),c,a,sm), solid=(P,c,a)=>{ const A=F(P); ix_fill(g,A,P2,1); ix_fill(g,A,c,a); };
  let q=0; const ln=(P,w,k,oo)=>{ q++; ix_ink(g,ix_hand(F(P),s*.002,sd+q),lw*w,k,sd+q,oo); };
  const BW=.62, BH=.22, zc=BW;
  // --- the base: dressed stone, courses
  for(const [k,Q] of boxFaces(C,s,-BW,BW,0,BH,0,2*BW,1)){ solid(Q,st,k==='top'?.55:.9); if(k==='right') fill(Q,K,.15);
    if(k==='left'||k==='right'){ const X=Q[0][0]; for(let j=1;j<4;j++) ln([[X,BH*j/4,0],[X,BH*j/4,2*BW]],.6,.42,{dry:.3}); ln([[X,0,2*BW],[X,BH,2*BW]],.9,.6); ln([[X,BH,0],[X,BH,2*BW]],1,.75); } }
  for(let j=1;j<4;j++) ln([[-BW,BH*j/4,0],[BW,BH*j/4,0]],.6,.45,{dry:.3}); ln([[-BW,BH,0],[BW,BH,0]],1.4,.85); ln([[-BW,0,0],[BW,0,0]],1.2,.8); ln([[-BW,0,0],[-BW,BH,0]],1,.75); ln([[BW,0,0],[BW,BH,0]],1,.75);
  // a face of a storey (the front, or a side turned to the eye): plaster, columns, lattice in each bay. a, b = its two ends [x,z]
  const facade=(a,b,y0,y1,shade)=>{ const P=(u,y)=>[lerp(a[0],b[0],u),y,lerp(a[1],b[1],u)], nb=4, L=Math.hypot(b[0]-a[0],b[1]-a[1]), cw=.014/L, fh=y1-y0;
    solid([P(0,y0),P(1,y0),P(1,y1),P(0,y1)],wallC,.85); if(shade) fill([P(0,y0),P(1,y0),P(1,y1),P(0,y1)],K,shade);
    for(let j=0;j<nb;j++){ const u0=j/nb+cw*1.4, u1=(j+1)/nb-cw*1.4; fill([P(u0,y0+fh*.1),P(u1,y0+fh*.1),P(u1,y1-fh*.12),P(u0,y1-fh*.12)],K,.1); for(let i=1;i<4;i++){ const u=lerp(u0,u1,i/4); ln([P(u,y0+fh*.1),P(u,y1-fh*.12)],.5,.35); } ln([P(u0,(y0+y1)/2),P(u1,(y0+y1)/2)],.5,.35); }
    for(let j=0;j<=nb;j++){ const u=j/nb; solid([P(u-cw,y0),P(u+cw,y0),P(u+cw*.85,y1),P(u-cw*.85,y1)],col,.85); ln([P(u-cw,y0),P(u-cw*.85,y1)],1,.75); }
    ln([P(0,y0),P(1,y0)],.9,.7); };
  // brackets under an eave along a face
  const brackets=(a,b,y)=>{ const n=8; for(let j=0;j<=n;j++){ const u=j/n, x=lerp(a[0],b[0],u), z=lerp(a[1],b[1],u), dx=(b[0]-a[0])*.018/Math.hypot(b[0]-a[0],b[1]-a[1]), dz=(b[1]-a[1])*.018/Math.hypot(b[0]-a[0],b[1]-a[1]);
    fill([[x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx*1.2,y+.025,z+dz*1.2],[x-dx*1.2,y+.025,z-dz*1.2]],[120,140,150],.85); } };
  // a balcony railing along a run from a to b at floor height y
  const rail=(a,b,y,h)=>{ const P=yy=>[[a[0],yy,a[1]],[b[0],yy,b[1]]], m=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.06)); fill([...P(y),...P(y+h).reverse()],P2,.25);
    ln(P(y+h),1.2,.85); ln(P(y+h*.35),.6,.5); for(let j=0;j<=m;j++){ const u=j/m; ln([[lerp(a[0],b[0],u),y,lerp(a[1],b[1],u)],[lerp(a[0],b[0],u),y+h,lerp(a[1],b[1],u)]],.6,.6); } };
  let y=BH, w=.46; const eaves=[];
  for(let k=0;k<n;k++){ const fh=.36-k*.03, yt=y+fh, he=yt+.02, eW=w+.2+(n-k)*.02, z0=zc-w, z1=zc+w, top=k===n-1, w1=w*.86;
    // under the eave, seen from below: the soffit round the storey (the wall, drawn next, covers the part behind it)
    soffit3(g,C,{x0:-eW,x1:eW,z0:zc-eW,z1:zc+eW,he,up:.05},{x0:-w,x1:w,z0:zc-w,z1:zc+w},{s,lw,seed:sd+200+k*9});
    // the balcony floor round an upper storey
    const bw=w+.05; if(k>0) for(const [kk,Q] of boxFaces(C,s,-bw,bw,y-.014,y+.01,zc-bw,zc+bw)){ if(kk==='bottom'){ solid(Q,[60,46,40],.5); continue; } solid(Q,col,kk==='top'?.55:.8); if(kk==='front') ln([Q[2],Q[3]],1,.8); }
    // the walls: the side turned to the eye, the front
    const sideL=ex<-w, sideR=ex>w;
    if(sideL) facade([-w,z1],[-w,z0],y,yt,0); if(sideR) facade([w,z0],[w,z1],y,yt,.14);
    facade([-w,z0],[w,z0],y,yt,0); ln([[-w,y,z0],[-w,yt,z0]],1.1,.85); ln([[w,y,z0],[w,yt,z0]],1.1,.85);
    if(sideL) ln([[-w,y,z1],[-w,yt,z1]],.9,.7); if(sideR) ln([[w,y,z1],[w,yt,z1]],.9,.7);
    if(sideL) brackets([-w,z1],[-w,z0],yt); if(sideR) brackets([w,z0],[w,z1],yt); brackets([-w,z0],[w,z0],yt);
    // the balcony railing: the side turned to the eye, then the front
    if(k>0){ const rh=fh*.22; if(ex<-bw) rail([-bw,zc+bw],[-bw,zc-bw],y+.01,rh); if(ex>bw) rail([bw,zc-bw],[bw,zc+bw],y+.01,rh); rail([-bw,zc-bw],[bw,zc-bw],y+.01,rh); }
    // the roof: a skirt up to the balcony of the storey above, or (the top) a pyramid; the finial on top
    const R={x0:-eW,x1:eW,z0:zc-eW,z1:zc+eW,he,rin:eW,up:.05};
    if(!top){ const lc=1-(w1+.05)/eW, pr=lc*(.7+.3*lc); Object.assign(R,{hr:he+.12/pr,cut:lc}); y=he+.12; }
    else Object.assign(R,{hr:he+.3,cut:.9});
    hipRoof3(g,C,R,{s,lw,seed:sd+100+k*20,tiles:Math.round(14+eW*10),al:.86});
    eaves.push([eW,he,R.up]);
    if(top){ const ap=he+.3*(.9*(.7+.3*.9)), b0=C.P(0,ap*s,zc*s), m=C.m(zc*s), knob=blob(b0[0],b0[1]-s*.012*m,s*.05*m,s*.03*m,sd+170,.06,10); ix_fill(g,knob,ROOF,.95,1); stroke(g,crPts([...knob,knob[0]],3),{w:lw,k:.85,h:.9,e:.5,tp:1,seed:sd+171});
      const t1=C.P(0,(ap+.26)*s,zc*s); stroke(g,[[b0[0],b0[1]-s*.03*m],t1],{w:lw*2*m,k:.85,h:1,e:.8,tp:1,seed:sd+172}); for(let j=0;j<4;j++){ const c=C.P(0,(ap+.07+j*.035)*s,zc*s); ix_fill(g,blob(c[0],c[1],s*(.03-j*.004)*m,s*.012*m,sd+173+j,.1,8),[190,160,90],.95,1); } }
    w=w1; }
  // bells hung from the corners of the eaves
  if(o.bell) for(const [eW,he,up] of eaves) for(const sg of [-1,1]){ const top=C.P(sg*eW*s,(he+up-.01)*s,(zc-eW)*s), m=C.m((zc-eW)*s), bt=[top[0],top[1]+s*.06*m]; stroke(g,[top,bt],{w:lw*.6,k:.8,h:1,e:.9,tp:1,seed:sd+180});
    const bl=[[bt[0]-s*.012*m,bt[1]+s*.03*m],[bt[0]-s*.008*m,bt[1]],[bt[0]+s*.008*m,bt[1]],[bt[0]+s*.012*m,bt[1]+s*.03*m]]; ix_fill(g,bl,[96,120,98],.9); stroke(g,[...bl,bl[0]],{w:lw*.5,k:.8,h:1,e:.6,tp:1,seed:sd+181}); }
  // what stands far off is paler and cooler
  farVeil(g,C,-s*2,-s*3.2,s*4,s*4);
}];

/* ---------- fish strung through the gills on a willow switch, held up or hung on a branch ---------- */
XACT.fishstring=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.16), sw=Math.sin(t*1.4+i)*.04;
  const P=[[x-s*.3,y-s*.6],[x,y-s*.68],[x+s*.32,y-s*.58]]; stroke(g,crPts(P,6),{w:Math.max(1,s*.018),k:.85,col:[110,120,70],h:1,e:.4,tp:1,seed:3,prof:'c'});
  for(let k=0;k<5;k++){ const lf=crPt(P,.1+k*.2), a=-1.2+(k%2)*2.4; stroke(g,[lf,[lf[0]+Math.cos(a)*s*.08,lf[1]+Math.sin(a)*s*.03]],{w:Math.max(1,s*.025),k:.6,col:[110,140,80],h:1,e:.1,tp:1.3,seed:5+k}); }
  for(let k=0;k<(o.n||3);k++){ const p=crPt(P,.2+k*.3), ang=Math.PI/2+sw*(k%2?1:-1); g.save(); g.translate(p[0],p[1]); g.rotate(ang-Math.PI/2+Math.PI/2); g.rotate(Math.PI/2); figDraw(g,'carp',0,0,s*.42,k%2?1:-1,{paint:true}); g.restore();
    stroke(g,[[p[0],p[1]],[p[0],p[1]+s*.05]],{w:Math.max(.6,s*.008),k:.8,h:1,e:.8,tp:1,seed:9}); } };

/* ---------- a Sumeru dais: waisted plinth with lotus mouldings, for an image to sit on ---------- */
SPRITES.dais=[1.3,.5,(g,s,o)=>{ const sd=o.seed||97, r=mulberry(sd), lw=Math.max(1,s*.007), st=o.wood?[120,60,44]:[176,170,158];
  const band=(y0,y1,w0,w1,k,dk)=>{ const q=[[-w0,y0],[w0,y0],[w1,y1],[-w1,y1]]; ix_fill(g,q,st,.92); ix_fill(g,[[w0*.4,y0],[w0,y0],[w1,y1],[w1*.4,y1]],K,dk); ix_ink(g,ix_hand([q[3],q[2]],s*.002,sd+k),lw*1.1,.8,sd+k); ix_ink(g,[q[0],q[3]],lw,.75,sd+k+1); ix_ink(g,[q[1],q[2]],lw,.75,sd+k+2); };
  band(0,-s*.06,s*.6,s*.6,0,.15); band(-s*.06,-s*.1,s*.56,s*.5,5,.12); band(-s*.1,-s*.24,s*.42,s*.42,10,.16);
  for(let k=0;k<6;k++){ const x=-s*.42+(k+.5)*s*.14; ix_fill(g,[[x-s*.05,-s*.12],[x+s*.05,-s*.12],[x+s*.05,-s*.22],[x-s*.05,-s*.22]],K,.12); ix_ink(g,[[x-s*.05,-s*.12],[x-s*.05,-s*.22],[x+s*.05,-s*.22],[x+s*.05,-s*.12]],lw*.6,.5,sd+20+k); }
  band(-s*.24,-s*.28,s*.5,s*.56,30,.1);
  for(let k=0;k<9;k++){ const x=-s*.52+k*s*.13, pt=[[x-s*.065,-s*.28],[x-s*.05,-s*.31],[x,-s*.34,1],[x+s*.05,-s*.31],[x+s*.065,-s*.28]]; ix_fill(g,pt,st,.98,1); stroke(g,crPts(pt,4),{w:lw*.9,k:.8,h:.9,e:.5,tp:1,seed:sd+40+k,prof:'c'}); }
  ix_ink(g,ix_hand([[-s*.58,-s*.335],[s*.58,-s*.335]],s*.002,sd+60),lw*1.2,.8,sd+60);
}];
XACT.ding2=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.14), sink=o.sink??.4; g.save(); g.beginPath(); g.rect(x-s*2,y-s*3,s*4,s*3*(1-0)+s*(-sink)); g.rect(x-s*2,y-s*sink,0,0); g.clip(); figDraw(g,'ding',x,y,s,1,{paint:true}); g.restore();
  g.save(); g.globalAlpha=.35; g.beginPath(); g.rect(x-s*2,y-s*sink,s*4,s*2); g.clip(); figDraw(g,'ding',x,y,s,1,{paint:true}); g.restore();
  for(let k=0;k<3;k++){ const w=s*(.7+k*.35+((t*.3+k*.33)%1)*.3); stroke(g,[[x-w,y-s*sink+k*s*.03],[x,y-s*sink+k*s*.03+s*.02],[x+w,y-s*sink+k*s*.03]],{w:Math.max(.8,H*.002),k:.4,h:.6,e:.3,tp:1,seed:k+i,prof:'c'}); } };

/* ---------- a fishing rod held out over the water: tapering bamboo, the line hanging slack to the surface (with no hook, if asked) ---------- */
XACT.rod=(g,c)=>{ const {o,t,x,y,W,H,i}=c, tx=W*(o.x1??.7), ty=H*(o.y1??.4), wy=H*(o.wy??.86), sway=Math.sin(t*.9+i)*H*.004;
  const P=[[x,y],[lerp(x,tx,.5),lerp(y,ty,.5)-H*.02],[tx,ty+sway]]; stroke(g,crPts(P,8),{w:Math.max(1.5,H*.008),k:.85,col:[150,130,80],h:1,e:.25,tp:1,seed:3});
  stroke(g,crPts([[tx,ty+sway],[tx+W*.004,lerp(ty,wy,.5)],[tx+W*.006,wy]],6),{w:Math.max(.6,H*.0015),k:.7,h:1,e:.8,tp:1,seed:4});
  for(let k=0;k<2;k++){ const ph=(t*.4+k*.5)%1, rw=W*(.01+ph*.04); stroke(g,[[tx-rw,wy+H*.004],[tx+W*.006,wy+H*.006],[tx+rw+W*.012,wy+H*.004]],{w:Math.max(.6,H*.002),k:.5*(1-ph),h:.6,e:.3,tp:1,seed:5+k,prof:'c'}); } };

/* ---------- an oil lamp on a tall stand: splayed foot, slim shaft with a knop, a shallow dish, the wick's flame and its glow ---------- */
// the flame on the wick (also drawn again over a dark room's night by roomNight); fy = the dish's rim, h = the lamp's height
function lampFlame(g,x,fy,h,t,i){ const fl=1+Math.sin(t*7+i)*.08+Math.sin(t*13)*.05, f=[[x+h*.05,fy-h*.015],[x+h*.03,fy-h*.06*fl],[x+h*.055,fy-h*.13*fl],[x+h*.075,fy-h*.06*fl]];
  g.fillStyle='rgba(255,190,90,.95)'; g.fill(new Path2D(cr(f,true))); g.fillStyle='rgba(255,240,200,.95)'; g.fill(new Path2D(cr(f.map(p=>[x+h*.055+(p[0]-x-h*.055)*.5,fy-h*.02+(p[1]-fy+h*.02)*.6]),true))); }
XACT.lamp2=(g,c)=>{ const {o,t,x,y,H,i}=c, h=H*(o.ss||.3), lw=Math.max(1,H*.0025), br=[96,84,60], fy=y-h, fl=1+Math.sin(t*7+i)*.08+Math.sin(t*13)*.05, lit=o.lit!==false; // lit:false = the lamp is out (no flame, no glow)
  if(lit){ const gr=g.createRadialGradient(x,fy-h*.05,0,x,fy-h*.05,h*.9); gr.addColorStop(0,'rgba(255,214,140,.32)'); gr.addColorStop(.4,'rgba(255,200,120,.12)'); gr.addColorStop(1,'rgba(255,200,120,0)'); g.fillStyle=gr; g.fillRect(x-h,fy-h,h*2,h*2); }
  const foot=[[x-h*.16,y],[x-h*.12,y-h*.04],[x-h*.03,y-h*.08],[x+h*.03,y-h*.08],[x+h*.12,y-h*.04],[x+h*.16,y]]; g.fillStyle=rgba(br,.9); g.fill(new Path2D(cr(foot,true))); stroke(g,crPts(foot,4),{w:lw,k:.85,h:.9,e:.5,tp:1,seed:3,prof:'c'});
  stroke(g,[[x,y-h*.07],[x,fy+h*.04]],{w:Math.max(1.5,h*.025),k:.85,col:br,h:1,e:.9,tp:1,seed:4}); g.fillStyle=rgba(br,.95); g.fill(blobPath(x,y-h*.5,h*.03,h*.02,5,.15));
  const dish=[[x-h*.11,fy],[x-h*.08,fy+h*.035],[x+h*.08,fy+h*.035],[x+h*.11,fy]]; g.fillStyle=rgba(br,.95); g.fill(new Path2D(cr(dish,true))); stroke(g,crPts(dish,3),{w:lw,k:.85,h:.9,e:.5,tp:1,seed:6,prof:'c'});
  stroke(g,[[x+h*.02,fy],[x+h*.05,fy-h*.02]],{w:lw,k:.9,h:1,e:.5,tp:1,seed:7});
  if(lit) lampFlame(g,x,fy,h,t,i);
  if(o.smoke) stroke(g,crPts([[x+h*.055,fy-h*.14],[x+h*.07,fy-h*.25],[x+h*.04,fy-h*.36]],4),{w:lw,k:.2,h:.6,e:.1,tp:1,seed:8,prof:'c'}); };

/* ---------- a low boulder with a flattish top, for sitting or kneeling on ---------- */
SPRITES.boulder=[1.5,.7,(g,s,o)=>{ const sd=o.seed||101, r=mulberry(sd), lw=Math.max(1,s*.008), hh=s*(o.hh||.34);
  const P=[[-s*.68,0],[-s*.7,-hh*.4],[-s*.55,-hh*.85],[-s*.25,-hh],[s*.15,-hh*.98],[s*.45,-hh*.9],[s*.66,-hh*.55],[s*.7,0]]; const pth=new Path2D(cr(P,true));
  g.fillStyle=rgba([180,180,172],.96); g.fill(pth); g.save(); g.clip(pth);
  const gr=g.createLinearGradient(-s*.7,0,s*.7,0); gr.addColorStop(0,rgba(P2,.15)); gr.addColorStop(.6,rgba(K,.08)); gr.addColorStop(1,rgba(K,.3)); g.fillStyle=gr; g.fillRect(-s*.8,-hh*1.2,s*1.6,hh*1.3);
  g.fillStyle=rgba(P2,.3); g.fill(new Path2D(cr([[-s*.5,-hh*.86],[-s*.2,-hh*.97],[s*.4,-hh*.88],[s*.1,-hh*.78]],true)));
  for(let k=0;k<14;k++){ const x=-s*.6+r()*s*1.2, y=-hh*(.2+r()*.6); stroke(g,crPts([[x,y],[x+s*.03,y+hh*.15],[x+s*.01,y+hh*.35]],3),{w:lw*(.8+r()),k:.4,h:.8,e:.3,tp:1,dry:.5,seed:sd+k,prof:'c'}); }
  g.restore(); stroke(g,crPts(P,4),{w:lw*1.8,k:.85,h:.9,e:.5,tp:1,dry:.3,seed:sd+30,prof:'c'});
  for(let k=0;k<12;k++){ const p=crPt(P,.1+r()*.8); g.fillStyle=rgba(K,.7); g.beginPath(); g.ellipse(p[0],p[1],s*.006,s*.004,r()*3,0,6.283); g.fill(); }
  for(let k=0;k<10;k++){ const x=-s*.7+r()*s*1.4; stroke(g,[[x,0],[x+(r()-.5)*s*.03,-s*(.04+r()*.05)]],{w:lw,k:.6,col:[100,110,80],h:1,e:.1,tp:1.4,seed:sd+50+k}); }
}];

// ===== 89j: the Fengxiang residence garden (Nos. 100–121) — peonies, fruiting trees, a red plank bridge

/* ---------- a peony bush: deep-cut leaves, a few huge many-petalled blooms, some buds ---------- */
SPRITES.peony=[1.6,.9,(g,s,o)=>{ const sd=o.seed||131, r=mulberry(sd), lw=Math.max(.8,s*.006), col=o.col||[214,90,110];
  // leaves: three-lobed, dark green with ink veins, massed as a low mound
  for(let k=0;k<70;k++){ const a=-Math.PI*(.05+r()*.9), d=s*(.1+r()*.55), x=Math.cos(a)*d*1.05, y=-s*.02+Math.sin(a)*d*.62, L=s*(.1+r()*.07), ang=a+(r()-.5)*1.2;
    const ca=Math.cos(ang), sa=Math.sin(ang), lp=(u,v)=>[x+ca*u*L-sa*v*L,y+sa*u*L+ca*v*L], lf=[lp(0,0),lp(.4,-.32),lp(.62,-.2),[...lp(1,-.05),1],lp(.7,.14),lp(.85,.4),lp(.45,.3)];
    ix_fill(g,lf,r()<.3?[92,120,80]:[70,100,70],.72,1); stroke(g,[lp(0,0),lp(.8,0)],{w:lw*.6,k:.5,h:1,e:.4,tp:1,seed:k}); }
  // blooms: layered petal rings, each petal its own ragged blob, a yellow heart
  const nb=o.n||5; for(let k=0;k<nb;k++){ const bx=(k-(nb-1)/2)*s*.26+(r()-.5)*s*.08, by=-s*(.24+r()*.16), R=s*(.12+r()*.04);
    stroke(g,[[bx,by+R*.6],[bx+(r()-.5)*s*.04,-s*.02]],{w:lw*1.2,k:.7,col:[90,110,70],h:1,e:.6,tp:1,seed:k+70});
    for(let ring=0;ring<3;ring++){ const rr=R*(1-ring*.28), np=7+ring; for(let q=0;q<np;q++){ const a=q/np*6.283+ring*.4+r()*.2, px=bx+Math.cos(a)*rr*.55, py=by+Math.sin(a)*rr*.38, pp=blobPath(px,py,rr*.42,rr*.3,sd+k*40+ring*10+q,.3,a);
      g.fillStyle=rgba(col.map(c=>Math.min(255,c+ring*14)),.9); g.fill(pp); g.strokeStyle=rgba(K,.35); g.lineWidth=Math.max(.4,lw*.5); g.stroke(pp); } }
    g.fillStyle=rgba([230,190,80],.95); g.fill(blobPath(bx,by,R*.16,R*.12,sd+k,.3)); }
  for(let k=0;k<3;k++){ const bx=(r()-.5)*s*1.0, by=-s*(.3+r()*.15); g.fillStyle=rgba([110,140,90],.95); g.fill(blobPath(bx,by,s*.025,s*.032,sd+300+k,.2)); g.fillStyle=rgba(col,.9); g.fill(blobPath(bx,by-s*.022,s*.016,s*.014,sd+310+k,.2)); }
}];

/* ---------- a fruiting tree: the leafy crown of the ordinary tree, hung with fruit (pears, cherries, jujubes, pomegranates) ---------- */
SPRITES.fruit=[1.5,1.3,(g,s,o)=>{ const sd=o.seed||137, r=mulberry(sd+1), tips=leafTree(g,0,0,s,sd,{lean:o.lean||0,bare:o.bare,autumn:o.autumn});
  const fc=o.col||[200,60,50], fr=s*(o.size||.022); for(let k=0;k<(o.n||30);k++){ const t=tips[(r()*tips.length)|0], cr=s*.16, a=r()*6.283, d=Math.sqrt(r())*cr, x=t[0]+Math.cos(a)*d, y=t[1]+Math.sin(a)*d*.7+s*.02;
    if(o.flower){ for(let q=0;q<5;q++){ const b=q*1.257+r(); g.fillStyle=rgba(fc,.9); g.fill(blobPath(x+Math.cos(b)*fr*.6,y+Math.sin(b)*fr*.6,fr*.5,fr*.38,sd+k*5+q,.25,b)); } g.fillStyle=rgba([230,200,90],.9); g.fill(blobPath(x,y,fr*.25,fr*.25,sd+k,.2)); continue; }
    stroke(g,[[x,y-fr*1.6],[x,y-fr*.8]],{w:Math.max(.5,fr*.15),k:.7,h:1,e:.6,tp:1,seed:k});
    const fp=blobPath(x,y,fr*(o.long?.7:1),fr*(o.long?1.25:1),sd+k,.12); g.fillStyle=rgba(fc,.92); g.fill(fp); g.strokeStyle=rgba(K,.5); g.lineWidth=Math.max(.5,fr*.12); g.stroke(fp);
    g.fillStyle=rgba(P2,.45); g.fill(blobPath(x-fr*.3,y-fr*.3,fr*.25,fr*.2,sd+k+500,.2)); }
}];

/* ---------- a short plank bridge with vermilion railings over the pond ---------- */
SPRITES.flatbridge=[2.2,.6,(g,s,o)=>{ const sd=o.seed||139, lw=Math.max(1,s*.006), red=[176,60,44], wd=[130,100,70], L=-s, R=s, dk=-s*.12, n=6;
  for(let k=0;k<=3;k++){ const x=lerp(L*.8,R*.8,k/3); stroke(g,[[x,dk],[x,s*.08]],{w:s*.03,k:.85,col:wd,h:1,e:.9,tp:1,seed:sd+k}); }
  const deck=[[L,dk],[R,dk],[R,dk+s*.04],[L,dk+s*.04]]; ix_fill(g,deck,wd,.85); ix_ink(g,ix_hand([[L,dk],[R,dk]],s*.002,sd+5),lw*1.3,.85,sd+5); ix_ink(g,ix_hand([[L,dk+s*.04],[R,dk+s*.04]],s*.002,sd+6),lw,.75,sd+6);
  for(let k=0;k<20;k++){ const x=lerp(L,R,(k+.5)/20); ix_ink(g,[[x,dk],[x,dk+s*.04]],lw*.5,.4,sd+10+k); }
  const ry=dk-s*.2; for(let k=0;k<=n;k++){ const x=lerp(L,R,k/n); ix_fill(g,[[x-s*.015,dk],[x+s*.015,dk],[x+s*.013,ry-s*.03],[x-s*.013,ry-s*.03]],red,.9); ix_ink(g,[[x-s*.015,dk],[x-s*.013,ry-s*.03]],lw,.8,sd+40+k); }
  for(const y of [ry,ry+s*.08]){ const P=ix_hand([[L,y],[R,y]],s*.003,sd+50+y); stroke(g,P,{w:s*.018,k:.85,col:red,h:1,e:.9,tp:1,seed:sd+51}); ix_ink(g,P.map(p=>[p[0],p[1]-s*.009]),lw*.8,.75,sd+52); }
  for(let k=0;k<n;k++){ const x0=lerp(L,R,k/n), x1=lerp(L,R,(k+1)/n); for(let q=1;q<4;q++){ const x=lerp(x0,x1,q/4); ix_ink(g,[[x,ry+s*.08],[x,dk]],lw*.6,.6,sd+60+k*4+q); } }
}];

/* ---------- lightning: a forked bolt flickering out of the cloud base, and the sky lit for a moment ---------- */
XACT.lightning=(g,c)=>{ const {o,t,x,y,W,H,i}=c, per=o.per||3.2, ph=((t+i*.7)%per)/per; if(ph>.12) return; const a=1-ph/.12, r=mulberry(Math.floor((t+i*.7)/per)*7+i);
  g.fillStyle=rgba(P2,.25*a); g.fillRect(0,0,W,H);
  const bolt=(x0,y0,len,ang,w,depth)=>{ const P=[[x0,y0]]; let px=x0, py=y0; const n=8; for(let k=0;k<n;k++){ px+=Math.cos(ang)*len/n+(r()-.5)*len*.12; py+=Math.sin(ang)*len/n; P.push([px,py]); }
    stroke(g,P,{w:w*3,k:.25*a,col:[230,236,255],h:1,e:.2,tp:1,seed:depth}); stroke(g,P,{w,k:.95*a,col:P2,h:1,e:.2,tp:1,seed:depth+1}); stroke(g,P,{w:w*.4,k:.6*a,col:[120,130,160],h:1,e:.2,tp:1,seed:depth+2});
    if(depth<2) for(let k=0;k<2;k++){ const p=P[2+((r()*5)|0)]; bolt(p[0],p[1],len*.45,ang+(r()<.5?-1:1)*(.4+r()*.4),w*.6,depth+1); } };
  bolt(x,y,H*(o.len||.5),Math.PI/2+(r()-.5)*.4,Math.max(1.5,H*.006),0); };

/* ---------- a canopy bed: platform with a cusped apron, four posts, a lattice frieze, curtains tied back; the sleeper inside ---------- */
// in the room's perspective: the platform, .62 s deep, its mat seen from above; the back panel and the back posts at the back, the side
// turned to the middle (a lattice rail and the canopy's side frieze), the canopy's underside when the eye is below it; the front (platform
// face with its cusped apron, posts, frieze) exactly where it was. Painted once for its place; only the curtains, which stir, are drawn live.
function bedStatic(g,o,s,i,C){ const lw=Math.max(1,s*.005), wd=[118,58,40], sd=7+i, hx=s*.5, Y0=s*.2, YT=s*.98, YF=s*.91, D=s*.62, F=furn(g,C), P=F.P;
  const x=0, y=0, dk=y-Y0, top=y-YT, sx=F.side(hx);
  // the back panel between the back posts, a lattice rail along its foot
  F.solid([[-hx,Y0,D],[hx,Y0,D],[hx,YF,D],[-hx,YF,D]],[214,206,190],.9); ix_fill(g,F.pts([[-hx,YF-s*.13,D],[hx,YF-s*.13,D],[hx,YF,D],[-hx,YF,D]]),K,.1);
  for(let k=1;k<12;k++){ const X=-hx+k*2*hx/12; ix_ink(g,[P(X,Y0+s*.02,D),P(X,Y0+s*.22,D)],lw*.6,.5,sd+k); } ix_ink(g,ix_hand([P(-hx,Y0+s*.22,D),P(hx,Y0+s*.22,D)],s*.002,sd+20),lw*1.2,.8,sd+20);
  for(const sg of [-1,1]) stroke(g,[P(sg*hx,Y0,D),P(sg*hx,YT,D)],{w:s*.02*C.m(D),k:.85,col:wd,h:1,e:.9,tp:1,seed:sd+30+sg});
  // the canopy seen from below
  if(C.eh<YT) F.solid([[-hx,YT,0],[hx,YT,0],[hx,YT,D],[-hx,YT,D]],[70,44,34],.55);
  // the side turned to the middle: the platform's end, a lattice rail, the canopy's side frieze
  if(sx!=null){ F.solid([[sx,s*.08,0],[sx,s*.08,D],[sx,Y0,D],[sx,Y0,0]],wd,.92); ix_fill(g,F.pts([[sx,s*.08,0],[sx,s*.08,D],[sx,Y0,D],[sx,Y0,0]]),K,.18);
    for(let k=1;k<6;k++){ const Z=k*D/6; ix_ink(g,[P(sx,Y0,Z),P(sx,Y0+s*.22,Z)],lw*.6,.55,sd+200+k); } ix_ink(g,ix_hand([P(sx,Y0+s*.22,0),P(sx,Y0+s*.22,D)],s*.002,sd+210),lw*1.2,.85,sd+210);
    F.solid([[sx,YF,0],[sx,YF,D],[sx,YT,D],[sx,YT,0]],wd,.85); ix_fill(g,F.pts([[sx,YF,0],[sx,YF,D],[sx,YT,D],[sx,YT,0]]),K,.12); }
  // the mat on the platform, its weave running back, and the sleeper on it
  { const mt=F.pts([[-hx*.96,Y0,0],[hx*.96,Y0,0],[hx*.96,Y0,D*.97],[-hx*.96,Y0,D*.97]]); ix_fill(g,mt,[200,186,150],.9); for(let k=0;k<8;k++){ const X=lerp(-hx*.96,hx*.96,(k+.5)/8); ix_ink(g,[P(X,Y0,0),P(X,Y0,D*.97)],lw*.5,.35,sd+40+k); } }
  if(o.sleep!==false){ const Zs=D*.42, p=P(0,Y0,Zs), m=C.m(Zs), Ps=s*.84/.95*m; figSprite(g,'sleep2','a',p[0],p[1]+Ps*.11,Ps,o.dir||1); }
  // the platform's front with its cusped apron and short feet, the front posts and the frieze (the front plane: as it was drawn)
  const fr=[[x-hx,dk],[x+hx,dk],[x+hx,y-s*.08],[x-hx,y-s*.08]]; g.fillStyle=rgba(P2,1); g.fill(ix_poly(fr)); ix_fill(g,fr,wd,.88); ix_fill(g,[[x-hx,dk],[x+hx,dk],[x+hx,dk+s*.03],[x-hx,dk+s*.03]],K,.2);
  for(let k=0;k<4;k++){ const x0=x-hx+s*.04+k*(2*hx-s*.08)/4, x1=x0+(2*hx-s*.08)/4-s*.02; ix_ink(g,[[x0,dk+s*.045],[x1,dk+s*.045],[x1,y-s*.11],[x0,y-s*.11],[x0,dk+s*.045]],lw*.7,.5,sd+50+k); }
  const apr=[[x-hx,y-s*.08],[x-hx+s*.06,y-s*.04],[x-s*.15,y-s*.06],[x,y-s*.035],[x+s*.15,y-s*.06],[x+hx-s*.06,y-s*.04],[x+hx,y-s*.08]]; ix_fill(g,apr,wd,.9,1); stroke(g,crPts(apr,4),{w:lw,k:.8,h:.9,e:.5,tp:1,seed:sd+60,prof:'c'});
  for(const sg of [-1,1]) ix_fill(g,[[x+sg*hx,y-s*.08],[x+sg*(hx-s*.035),y-s*.08],[x+sg*(hx-s*.03),y],[x+sg*(hx+s*.005),y]],wd,.95);
  ix_ink(g,ix_hand([[x-hx,dk],[x+hx,dk]],s*.002,sd+61),lw*1.4,.9,sd+61); ix_ink(g,[[x-hx,y-s*.08],[x+hx,y-s*.08]],lw,.8,sd+62);
  if(sx!=null) ix_ink(g,[P(sx,Y0,0),P(sx,Y0,D)],lw*1.1,.8,sd+63);
  for(const sg of [-1,1]){ const Pp=[[x+sg*hx,dk],[x+sg*hx,top]]; stroke(g,Pp,{w:s*.026,k:.9,col:wd,h:1,e:.9,tp:1,seed:sd+70+sg}); ix_ink(g,Pp.map(p=>[p[0]-s*.013,p[1]]),lw*.8,.8,sd+72+sg); }
  const fz=[[x-hx-s*.02,top],[x+hx+s*.02,top],[x+hx+s*.02,top+s*.07],[x-hx-s*.02,top+s*.07]]; ix_fill(g,fz,wd,.85); ix_ink(g,[fz[0],fz[1]],lw*1.3,.9,sd+80); ix_ink(g,[fz[3],fz[2]],lw,.85,sd+81);
  for(let k=0;k<14;k++){ const xx=x-hx+(k+.5)*2*hx/14; ix_fill(g,blob(xx,top+s*.035,s*.018,s*.02,sd+90+k,.15,7),[200,170,110],.75,1); ix_ink(g,[[xx-s*.02,top+s*.035],[xx+s*.02,top+s*.035]],lw*.5,.5,sd+110+k); } }
function bedCanvas(o,i,x,y,W,H,L){ const s=W*(o.s||.34), key='_bed'+i+'_'+Math.round(W)+'_'+Math.round(x)+'_'+Math.round(y)+'_'+Math.round(s); let cv=L&&L[key];
  if(!cv){ const [cc,cg]=mk(s*1.7,s*1.25); cg.translate(s*.85,s*1.15); bedStatic(cg,o,s,i,perspCam(s,{x:x/W,y:y/H},{W,H,L})); cc.ax=s*.85; cc.ay=s*1.15; cv=cc; if(L) L[key]=cc; } return cv; }
XACT.bed=(g,c)=>{ const {o,t,x,y,W,H,i,L}=c, s=W*(o.s||.34), lw=Math.max(1,s*.005), dk=y-s*.2, top=y-s*.98, cur=o.cur||[196,206,214], sd=7+i, hx=s*.5;
  const still=!Array.isArray(o.x)&&!Array.isArray(o.y)&&!Array.isArray(o.s);
  if(!still){ g.save(); g.translate(x,y); bedStatic(g,o,s,i,perspCam(s,{x:x/W,y:y/H},{W,H,L})); g.restore(); }
  else { const cv=bedCanvas(o,i,x,y,W,H,L); g.drawImage(cv,x-cv.ax,y-cv.ay,cv.cw,cv.ch); }
  // curtains: hanging from the frieze, gathered and tied back at each front post, the folds drawn as long wavering strokes
  const sway=Math.sin(t*.7+i)*s*.006*(o.wind?3:1);
  for(const sg of [-1,1]){ const xo=x+sg*hx, tieY=dk-s*.32, inner=x+sg*(hx-s*.26);
    const Cc=[[xo,top+s*.07],[inner,top+s*.07],[inner+sg*s*.06+sway,tieY-s*.2],[xo-sg*s*.02,tieY],[xo-sg*s*.04,tieY+s*.08],[xo-sg*s*.02,dk-s*.02],[xo,dk-s*.02]];
    ix_fill(g,Cc,cur,.62,1); for(let k=0;k<6;k++){ const f=(k+.5)/6, a=[lerp(xo,inner,f),top+s*.07], b=[lerp(xo-sg*s*.02,xo-sg*s*.005,f),tieY]; stroke(g,[a,v_lerp(a,b,.5).map((v,j)=>j?v:v+sway*f),b],{w:lw*.8,k:.45,h:.9,e:.5,tp:1,seed:sd+130+k+sg*10,prof:'c'}); }
    stroke(g,crPts(Cc.slice(1,6),5),{w:lw*1.1,k:.7,h:.9,e:.5,tp:1,seed:sd+150+sg,prof:'c'});
    stroke(g,[[xo-sg*s*.05,tieY-s*.01],[xo+sg*s*.01,tieY+s*.01]],{w:lw*2.4,k:.9,col:ZHU,h:1,e:.8,tp:1,seed:sd+160}); stroke(g,[[xo-sg*s*.03,tieY],[xo-sg*s*.035,tieY+s*.09]],{w:lw,k:.85,col:ZHU,h:1,e:.3,tp:1,seed:sd+161}); }
};

/* ---------- a long snake gliding into a gully: scaled body in S-curves, the front half already gone into the dark ---------- */
XACT.snake=(g,c)=>{ const {o,t,x,y,W,H,i,u}=c, L=W*(o.len||.5), wdt=H*(o.w||.036), into=o.into??.5, prog=clamp(o.m?u:.5), lw=Math.max(.8,H*.002);
  const gx=x+L*.5; // gully mouth at the right end
  const P=[]; const N=40; for(let k=0;k<=N;k++){ const f=k/N, s_=f*L-prog*L*into; P.push([x+s_,y+Math.sin(f*Math.PI*3.2+t*1.4)*H*.055*(1-f*.3)]); }
  const vis=P.filter(p=>p[0]<gx); if(vis.length<3) return;
  // the gully: an earth bank rising at the right, a dark ragged cleft cut into it swallowing the head end
  const bank=[[gx-H*.06,y+H*.08],[gx-H*.02,y-H*.1],[gx+H*.1,y-H*.2],[gx+H*.3,y-H*.22],[gx+H*.42,y-H*.1],[gx+H*.46,y+H*.08]]; g.fillStyle=rgba([150,140,110],.85); g.fill(new Path2D(cr(bank,true)));
  for(let k=0;k<12;k++){ const p=crPt(bank.slice(1,5),k/11); stroke(g,[[p[0],p[1]],[p[0]+H*.01,p[1]+H*.08]],{w:lw,k:.3,h:.8,e:.3,tp:1,dry:.6,seed:20+k}); }
  stroke(g,crPts(bank.slice(0,6),4),{w:lw*1.6,k:.8,h:.9,e:.5,tp:1,dry:.3,seed:30,prof:'c'});
  // body: a ribbon tapering to the tail, scales as little hooked strokes, a pale belly line
  const w=k=>wdt*(.35+.65*Math.min(1,k/(vis.length*.3)))*(k<3?.5:1); const Lp=[], Rp=[];
  for(let k=0;k<vis.length;k++){ const a=vis[Math.max(0,k-1)], b=vis[Math.min(vis.length-1,k+1)], d=v_nrm(v_sub(b,a)), n=[-d[1],d[0]], ww=w(k)/2; Lp.push(v_add(vis[k],v_mul(n,ww))); Rp.push(v_sub(vis[k],v_mul(n,ww))); }
  const body=new Path2D(crShape(Lp,Rp)); g.fillStyle=rgba([104,110,72],.95); g.fill(body); g.save(); g.clip(body);
  for(let k=1;k<vis.length;k+=1){ const p=vis[k], q=Rp[k]; stroke(g,[[p[0]-wdt*.3,p[1]-wdt*.2],[p[0],p[1]],[p[0]-wdt*.3,p[1]+wdt*.2]],{w:lw*.7,k:.55,h:.8,e:.4,tp:1,seed:k}); }
  stroke(g,Rp.map(p=>[p[0],p[1]-wdt*.12]),{w:wdt*.25,k:.4,col:[200,190,140],h:1,e:.6,tp:1,seed:3}); g.restore();
  stroke(g,Lp,{w:lw*1.2,k:.85,h:.9,e:.5,tp:1,seed:4,prof:'c'}); stroke(g,Rp,{w:lw,k:.8,h:.9,e:.5,tp:1,seed:5,prof:'c'});
  const cl=[[gx-H*.025,y+H*.07],[gx-H*.02,y-H*.02],[gx+H*.01,y-H*.08],[gx+H*.03,y-H*.13],[gx+H*.05,y-H*.06],[gx+H*.045,y+H*.0],[gx+H*.06,y+H*.07]]; ix_fill(g,cl,K,.88,1); stroke(g,crPts(cl,3),{w:lw*1.3,k:.9,h:.9,e:.5,tp:1,dry:.3,seed:6,prof:'c'});
  // the near lip of the cleft over the snake's body, so it truly goes in
  g.save(); g.beginPath(); g.rect(gx-H*.03,y-H*.2,H*.12,H*.3); g.clip(); g.restore();
  if(prog*into<.02){ const hd=P[P.length-1]; ix_fill(g,blob(hd[0],hd[1],wdt*.8,wdt*.55,9,.1,9),[96,104,70],.95,1); } };

/* ---------- a silkworm rack: bamboo uprights, shelves of woven trays heaped with white cocoons ---------- */
SPRITES.silkrack=[1.4,1.25,(g,s,o)=>{ const sd=o.seed||151, r=mulberry(sd), lw=Math.max(1,s*.006), bam=[160,140,90], tray=[190,170,120], n=o.n||4;
  for(const sg of [-1,1]) for(const d of [0,1]){ const x=sg*s*(.5-d*.04), top=-s*1.1+d*s*.04; stroke(g,ix_hand([[x,0],[x,top]],s*.003,sd+sg+d*3),{w:s*.022,k:.85,col:bam,h:1,e:.9,tp:1,seed:sd+sg+d}); for(let k=1;k<6;k++) ix_ink(g,[[x-s*.012,top*k/6],[x+s*.012,top*k/6]],lw*.8,.7,sd+10+k); }
  for(let k=0;k<n;k++){ const y=-s*(.18+k*.24); for(const sg of [-1,1]) stroke(g,[[sg*s*.52,y+s*.045],[-sg*s*.02,y+s*.055]],{w:s*.012,k:.8,col:bam,h:1,e:.9,tp:1,seed:sd+70+k}); const tr=blob(0,y,s*.5,s*.075,sd+20+k,.07,16); ix_fill(g,tr,tray,.92,1); stroke(g,crPts([...tr,tr[0]].map(p=>[p[0]*.93,y+(p[1]-y)*.78-s*.006]),3),{w:lw*.8,k:.5,h:.9,e:.6,tp:1,seed:sd+80+k});
    for(let j=0;j<16;j++){ const a=j/16*6.283; ix_ink(g,[[Math.cos(a)*s*.48,y+Math.sin(a)*s*.066],[Math.cos(a)*s*.3,y+Math.sin(a)*s*.04]],lw*.4,.35,sd+30+j); }
    stroke(g,crPts([...tr,tr[0]],3),{w:lw*1.2,k:.8,h:.9,e:.6,tp:1,seed:sd+40+k,prof:'c'});
    for(let j=0;j<(o.leaves?10:26);j++){ const cx=(r()-.5)*s*.8, cy=y-s*.01-r()*s*.03; if(o.leaves){ ix_fill(g,blob(cx,cy,s*.04,s*.015,sd+100+j,.2,8,r()*3),[110,140,90],.85,1); continue; } ix_fill(g,blob(cx,cy,s*.018,s*.011,sd+100+k*30+j,.12,8,r()*.8),[246,242,226],1,1); stroke(g,crPts(blob(cx,cy,s*.018,s*.011,sd+100+k*30+j,.12,8,r()*.8),3),{w:lw*.5,k:.5,h:.9,e:.6,tp:1,seed:j}); }
    for(const sg of [-1,1]) ix_ink(g,[[sg*s*.5,y+s*.06],[sg*s*.42,y+s*.075]],lw,.8,sd+60+k); }
}];

/* ---------- a torch held aloft: a pine-splint bundle bound with cord, the flame licking upward, sparks and smoke ---------- */
XACT.torch=(g,c)=>{ if(c.o.bearer){ const {o,t,H,dir,u}=c, bh=H*o.bearer, mv=o.m&&u>0&&u<1, by=c.L.ground?c.L.ground(c.x):c.y; villager(g,c.x,by,bh,mv?t*7:0,mv?1:0,dir,''); XACT.torch(g,Object.assign({},c,{o:Object.assign({},o,{bearer:0,ss:bh*.42/H}),x:c.x+dir*bh*.15,y:by-bh*.4})); return; }
  const {o,t,x,y,H,i}=c, h=H*(o.ss||.12), lw=Math.max(1,H*.0025), fl=1+Math.sin(t*9+i)*.12+Math.sin(t*17+i)*.06, tip=[x+h*.12,y-h];
  const gr=g.createRadialGradient(tip[0],tip[1],0,tip[0],tip[1],h*1.4); gr.addColorStop(0,'rgba(255,200,120,.32)'); gr.addColorStop(1,'rgba(255,190,110,0)'); g.fillStyle=gr; g.fillRect(tip[0]-h*1.4,tip[1]-h*1.4,h*2.8,h*2.8);
  stroke(g,[[x,y],[tip[0],tip[1]+h*.1]],{w:Math.max(2,h*.07),k:.9,col:[110,80,50],h:1,e:.9,tp:1,seed:3}); for(let k=0;k<3;k++){ const p=v_lerp([x,y],tip,.55+k*.12); stroke(g,[[p[0]-h*.04,p[1]],[p[0]+h*.04,p[1]+h*.01]],{w:lw*.8,k:.8,h:1,e:.6,tp:1,seed:4+k}); }
  const F=[[tip[0]-h*.08,tip[1]+h*.08],[tip[0]-h*.1,tip[1]-h*.12*fl],[tip[0]-h*.02,tip[1]-h*.34*fl],[tip[0]+h*.04,tip[1]-h*.2*fl],[tip[0]+h*.1,tip[1]-h*.3*fl],[tip[0]+h*.1,tip[1]+h*.06]];
  g.fillStyle='rgba(240,140,60,.9)'; g.fill(new Path2D(cr(F,true))); g.fillStyle='rgba(255,226,150,.95)'; g.fill(new Path2D(cr(F.map(p=>[tip[0]+(p[0]-tip[0])*.5,tip[1]+(p[1]-tip[1])*.55]),true)));
  for(let k=0;k<5;k++){ const ph=(t*1.3+k*.21+i*.1)%1; g.fillStyle=`rgba(255,180,90,${(1-ph)*.9})`; g.fill(blobPath(tip[0]+Math.sin(k*3+t)*h*.15*ph,tip[1]-h*(.3+ph*.8),h*.012,h*.012,k,.2)); }
  stroke(g,crPts([[tip[0],tip[1]-h*.3],[tip[0]+h*.08,tip[1]-h*.6],[tip[0]-h*.04,tip[1]-h*.9]],4),{w:h*.06,k:.12,h:.6,e:.1,tp:1,seed:9,prof:'c'}); };
// the bookcase stands in the room's perspective (bookcaseP), painted once for its place and kept
function bookcaseCanvas(o,i,x,y,W,H,L,dir){ const h=H*(o.ss||.4), key='_bk'+i+'_'+Math.round(W)+'_'+Math.round(x)+'_'+Math.round(y)+'_'+Math.round(h); let cv=L&&L[key];
  if(!cv){ const [cc,cg]=mk(h*1.5,h*1.12); cg.translate(h*.75,h*1.04); bookcaseP(cg,h,dir,perspCam(h,{x:x/W,y:y/H},{W,H,L})); cc.ax=h*.75; cc.ay=h*1.04; cv=cc; if(L) L[key]=cc; } return cv; }
XACT.bookcase=(g,c)=>{ const {o,x,y,W,H,dir,L,i}=c, h=H*(o.ss||.4);
  const still=!Array.isArray(o.x)&&!Array.isArray(o.y)&&!Array.isArray(o.ss); if(!still){ g.save(); g.translate(x,y); bookcaseP(g,h,dir,perspCam(h,{x:x/W,y:y/H},{W,H,L})); g.restore(); return; }
  const cv=bookcaseCanvas(o,i,x,y,W,H,L,dir); g.drawImage(cv,x-cv.ax,y-cv.ay,cv.cw,cv.ch); };

/* ---------- a water-powered trip-hammer: an undershot wheel turning in the race, cams on its axle tipping a long beam whose head thumps a mortar, under a thatched shed ---------- */
XACT.shuidui=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.3), lw=Math.max(1,s*.006), wd=[120,90,60], th=COL.straw, ang=t*1.2;
  // the race and its water
  ix_fill(g,wob([[x-s*.9,y],[x+s*.1,y],[x+s*.1,y-s*.08],[x-s*.9,y-s*.06]],s*.004,3),[160,184,186],.7); for(let k=0;k<6;k++){ const ph=(t*.8+k/6)%1, xx=x-s*.9+ph*s*1.0; stroke(g,[[xx,y-s*.04],[xx+s*.08,y-s*.03]],{w:lw,k:.5,col:P2,h:.6,e:.3,tp:1,seed:k}); }
  // the wheel: rim drawn as a ring of short hand strokes between paddles, spokes, a hub
  const wx=x-s*.45, wy=y-s*.28, R=s*.26; for(let k=0;k<12;k++){ const a=ang+k/12*6.283, b=ang+(k+1)/12*6.283, r1=R*(1+(k%3-1)*.012);
    stroke(g,[[wx+Math.cos(a)*r1,wy+Math.sin(a)*r1],[wx+Math.cos(b)*R,wy+Math.sin(b)*R]],{w:lw*2,k:.85,col:wd,h:1,e:.9,tp:1,seed:10+k});
    stroke(g,[[wx+Math.cos(a)*R*.18,wy+Math.sin(a)*R*.18],[wx+Math.cos(a)*R,wy+Math.sin(a)*R]],{w:lw*1.2,k:.8,col:wd,h:1,e:.9,tp:1,seed:30+k});
    const p=[wx+Math.cos(a)*R,wy+Math.sin(a)*R], q=[wx+Math.cos(a)*R*1.22,wy+Math.sin(a)*R*1.22]; stroke(g,[p,q],{w:lw*4,k:.85,col:wd,h:1,e:.9,tp:1,seed:50+k}); }
  ix_fill(g,blob(wx,wy,R*.14,R*.14,7,.1,8),wd,.95,1);
  for(let k=0;k<5;k++){ const a=Math.PI*(.15+k*.12)+Math.sin(t*3+k)*.1; stroke(g,[[wx+Math.cos(a)*R*1.2,wy+Math.sin(a)*R*1.2],[wx+Math.cos(a)*R*1.4,wy+Math.sin(a)*R*1.4]],{w:lw*1.4,k:.6,col:P2,h:1,e:.2,tp:1,seed:70+k}); }
  // the axle running to the cams, the beam on its pivot, the hammer head lifting and dropping
  stroke(g,[[wx,wy],[x+s*.2,wy]],{w:lw*3,k:.9,col:wd,h:1,e:.9,tp:1,seed:80});
  const lift=Math.max(0,Math.sin(ang*3))*.16, pv=[x+s*.36,y-s*.22]; stroke(g,[[pv[0],y],[pv[0],pv[1]]],{w:lw*3,k:.85,col:wd,h:1,e:.9,tp:1,seed:81});
  const bA=[x+s*.2,wy+s*.02], bB=[x+s*.8,pv[1]-s*.04], rot=(lift)*(1), mid=pv, rp=p=>{ const d=v_sub(p,mid), c_=Math.cos(rot), s_=Math.sin(rot); return [mid[0]+d[0]*c_-d[1]*s_,mid[1]+d[0]*s_+d[1]*c_]; };
  const A=rp(bA), B=rp(bB); stroke(g,[A,B],{w:lw*4,k:.9,col:wd,h:1,e:.9,tp:1,seed:82}); const hd=[B[0]-s*.04,B[1]], hb=[hd[0],hd[1]+s*.16]; stroke(g,[hd,hb],{w:lw*7,k:.9,col:[90,70,50],h:1,e:.9,tp:1,seed:83});
  const mort=[[x+s*.66,y],[x+s*.66,y-s*.08],[x+s*.86,y-s*.08],[x+s*.86,y]]; ix_fill(g,wob(mort,s*.003,4),[170,166,156],.95); ix_ink(g,[...mort,mort[0]],lw*1.2,.85,84);
  if(lift<.02) for(let k=0;k<4;k++) stroke(g,[[x+s*.76,y-s*.09],[x+s*.76+(k-1.5)*s*.05,y-s*.15]],{w:lw,k:.5,h:1,e:.2,tp:1,seed:85+k});
  // shed: two posts and a thatched roof over the hammer
  for(const xx of [x+s*.2,x+s*.95]) stroke(g,[[xx,y],[xx,y-s*.62]],{w:lw*2.5,k:.85,col:wd,h:1,e:.9,tp:1,seed:90});
  const roof=[[x+s*.1,y-s*.58],[x+s*.55,y-s*.82],[x+s*1.05,y-s*.58],[x+s*1.0,y-s*.54],[x+s*.15,y-s*.54]]; ix_fill(g,roof,th,.9,0); for(let k=0;k<14;k++){ const u=k/13; stroke(g,[[lerp(x+s*.12,x+s*1.02,u),y-s*.55],[lerp(x+s*.3,x+s*.8,u),y-s*.76]],{w:lw*.7,k:.5,h:.9,e:.4,tp:1,seed:100+k}); } ix_ink(g,[roof[0],roof[1],roof[2]],lw*1.4,.85,120); };

// ===== 89k: garden plants (Ziyou's eleven garden poems, Nos. 188–198) — each drawn from its own habit of growth

const pl_leaf=(g,p,ang,L,W,col,a,sd,lw,vein=true)=>{ const c=Math.cos(ang), s=Math.sin(ang), T=(u,v)=>[p[0]+c*u*L-s*v*L,p[1]+s*u*L+c*v*L];
  const lf=[T(0,0),T(.3,-W*.9),T(.65,-W*.75),[...T(1,0),1],T(.65,W*.75),T(.3,W*.9)]; ix_fill(g,lf,col,a,1); stroke(g,crPts([...lf,lf[0]],3),{w:lw*.6,k:.5,h:.8,e:.5,tp:1,seed:sd,prof:'c'}); if(vein) stroke(g,[T(.05,0),T(.85,0)],{w:lw*.5,k:.45,h:1,e:.4,tp:1,seed:sd+1}); };
const pl_stem=(g,P,w,col,sd,k=.85)=>stroke(g,crPts(P,6),{w,k,col,h:1,e:.5,tp:1,seed:sd,prof:'c'});
const GREEN=[92,120,78], GREEN2=[120,146,92], DRY=[176,150,96];

SPRITES.plant=[1.6,1.5,(g,s,o)=>{ const k=o.k||'grape', sd=o.seed||211, r=mulberry(sd), lw=Math.max(.8,s*.005);
  if(k==='grape'){ // a bamboo trellis sagging under vines, broad lobed leaves, hanging bunches
    const top=-s*.9; for(const x of [-s*.6,0,s*.6]) stroke(g,ix_hand([[x,0],[x,top]],s*.004,sd+x),{w:s*.02,k:.85,col:[150,130,80],h:1,e:.9,tp:1,seed:sd});
    for(const y of [top,top+s*.06]) stroke(g,ix_hand([[-s*.66,y],[s*.66,y+s*.02]],s*.004,sd+y),{w:s*.014,k:.85,col:[150,130,80],h:1,e:.9,tp:1,seed:sd+3});
    pl_stem(g,[[-s*.5,0],[-s*.52,-s*.4],[-s*.4,top]],s*.025,[110,84,60],sd+4); pl_stem(g,[[-s*.4,top],[0,top-s*.02],[s*.3,top+s*.04],[s*.62,top]],s*.012,[110,84,60],sd+5);
    for(let j=0;j<30;j++){ const x=-s*.62+r()*s*1.24, y=top+(r()-.3)*s*.14; const ang=Math.PI*.5+(r()-.5)*1.6; pl_leaf(g,[x,y],ang,s*(.1+r()*.05),.55,r()<.3?GREEN2:GREEN,.85,sd+10+j,lw); }
    const nb=o.n||(o.sag?7:5); for(let j=0;j<nb;j++){ const bx=-s*.5+j*s*1.0/(nb-1)+(r()-.5)*s*.05, by=top+s*.08, L=s*(o.sag?.24:.16);
      for(let q=0;q<22;q++){ const u=q/22, w=(1-u)*s*.06, x=bx+(r()-.5)*w*2, y=by+u*L; ix_fill(g,blob(x,y,s*.014,s*.016,sd+100+j*30+q,.1,8),o.ripe?[80,60,100]:[140,170,110],.92,1); } }
    if(o.sag) stroke(g,ix_hand([[0,top],[s*.1,top+s*.12]],s*.002,9),{w:s*.02,k:.85,col:[150,130,80],h:1,e:.9,tp:1,seed:9}); }
  else if(k==='hollyhock'){ // tall spires, saucer flowers stacked up the stems, rough round leaves
    for(let j=0;j<3;j++){ const x=-s*.3+j*s*.3, ht=s*(1.0+r()*.3), bd=(r()-.5)*s*.16, P=[[x,0],[x+bd*.3,-ht*.5],[x+bd,-ht]]; pl_stem(g,P,s*.016,GREEN,sd+j);
      for(let q=0;q<5;q++){ const p=crPt(P,.1+q*.12); pl_leaf(g,p,q%2?-.3:Math.PI+.3,s*.14,.8,GREEN,.85,sd+20+j*5+q,lw); }
      for(let q=0;q<7;q++){ const p=crPt(P,.4+q*.085), R=s*(.05-q*.004), col=[[220,90,110],[236,200,210],[200,60,80]][j]; ix_fill(g,blob(p[0]+(q%2?R*.5:-R*.5),p[1],R,R*.9,sd+50+j*7+q,.14,10),col,.92,1); ix_fill(g,blob(p[0]+(q%2?R*.5:-R*.5),p[1],R*.25,R*.25,sd+70+j*7+q,.1,6),[230,210,120],.9,1); } } }
  else if(k==='knotweed'){ // drooping pink spikes on jointed red stems
    for(let j=0;j<6;j++){ const x=-s*.45+j*s*.18, ht=s*(.6+r()*.25), P=[[x,0],[x+s*.04,-ht*.5],[x+s*.12,-ht],[x+s*.2,-ht*.9]]; pl_stem(g,P.slice(0,3),s*.012,[150,70,60],sd+j);
      for(let q=1;q<4;q++){ const p=crPt(P.slice(0,3),q/4); stroke(g,[[p[0]-s*.01,p[1]],[p[0]+s*.012,p[1]]],{w:lw*1.5,k:.8,h:1,e:.5,tp:1,seed:q}); pl_leaf(g,p,q%2?-.5:Math.PI+.5,s*.16,.32,GREEN,.85,sd+30+j*3+q,lw); }
      const sp=[P[2],[P[2][0]+s*.06,P[2][1]+s*.02],[P[2][0]+s*.1,P[2][1]+s*.12]]; for(let q=0;q<14;q++){ const p=crPt(sp,q/13); ix_fill(g,blob(p[0],p[1],s*.012,s*.016,sd+60+j*14+q,.15,7),[214,110,130],.9,1); } } }
  else if(k==='daylily'){ // arching strap leaves, a few tall scapes with trumpet flowers
    for(let j=0;j<16;j++){ const sg=j%2?1:-1, L=s*(.3+r()*.25), a=-Math.PI/2+sg*(.3+r()*.9); const P=[[0,0],[Math.cos(a)*L*.5,Math.sin(a)*L*.6],[Math.cos(a)*L+sg*L*.2,Math.sin(a)*L*.6+L*.2]]; stroke(g,crPts(P,6),{w:s*.03,k:.75,col:j%3?GREEN:GREEN2,h:1,e:.1,tp:1.2,seed:sd+j,prof:'c'}); }
    for(let j=0;j<3;j++){ const x=(j-1)*s*.12, top=-s*(.75+r()*.15); pl_stem(g,[[x,0],[x+(r()-.5)*s*.04,top]],s*.01,GREEN,sd+40+j);
      for(let q=0;q<2;q++){ const a=(q?.4:-.5)-Math.PI/2*0, fx=x+(q?1:-1)*s*.05, fy=top+s*.03; for(let p=0;p<5;p++){ const b=-Math.PI/2+(p-2)*.38; pl_leaf(g,[fx,fy],b+(q?.3:-.3),s*.08,.3,[236,150,60],.95,sd+60+j*10+q*5+p,lw,false); } ix_fill(g,blob(fx,fy,s*.012,s*.012,sd+90+j,.2,6),[200,100,40],.9,1); } } }
  else if(k==='morningglory'){ // a wattle fence, the vine twining along it, heart-shaped leaves and trumpets
    const ht=s*.5; for(let j=0;j<8;j++){ const x=-s*.7+j*s*.2; stroke(g,ix_hand([[x,0],[x+s*.01,-ht]],s*.003,sd+j),{w:s*.016,k:.85,col:[140,120,80],h:1,e:.9,tp:1,seed:sd+j}); }
    for(const y of [-ht*.3,-ht*.7]) for(let j=0;j<7;j++){ const x0=-s*.7+j*s*.2; stroke(g,[[x0,y+s*.01],[x0+s*.1,y-s*.01],[x0+s*.2,y+s*.01]],{w:s*.01,k:.8,col:[150,130,90],h:1,e:.9,tp:1,seed:sd+20+j}); }
    const V=[]; for(let j=0;j<=30;j++){ const u=j/30; V.push([-s*.7+u*s*1.4,-ht*(.4+.35*Math.sin(u*9+sd))]); } pl_stem(g,V,lw*1.6,GREEN,sd+40);
    for(let j=0;j<16;j++){ const p=crPt(V,r()), a=r()*6.28; pl_leaf(g,p,a,s*.08,.7,GREEN,.85,sd+50+j,lw); }
    for(let j=0;j<9;j++){ const p=crPt(V,(j+.5)/9), a=-Math.PI/2+(r()-.5)*1.2, c=Math.cos(a), sn=Math.sin(a), T=(u,v)=>[p[0]+c*u-sn*v,p[1]+sn*u+c*v], L=s*.07;
      const tr=[T(0,-L*.08),T(L*.6,-L*.15),T(L,-L*.45),T(L*1.05,0),T(L,L*.45),T(L*.6,L*.15),T(0,L*.08)]; ix_fill(g,tr,o.col||[110,100,190],.92,1); stroke(g,crPts(tr,3),{w:lw*.6,k:.6,h:.8,e:.4,tp:1,seed:j}); ix_fill(g,blob(T(L,0)[0],T(L,0)[1],L*.12,L*.38,j,.1,8,a),P2,.6,1); } }
  else if(k==='reed'){ // tall reeds, strap leaves flagging off the stems, silver-white plumes bending in wind
    for(let j=0;j<9;j++){ const x=-s*.5+j*s*.12+(r()-.5)*s*.04, ht=s*(.9+r()*.35), bend=s*(.1+r()*.08)*(o.wind??1), P=[[x,0],[x+bend*.2,-ht*.5],[x+bend,-ht]];
      pl_stem(g,P,s*.01,o.dry?DRY:GREEN,sd+j); for(let q=1;q<4;q++){ const p=crPt(P,q*.22), a=(q%2?.25:-.25)+Math.PI*(q%2?0:1); stroke(g,crPts([p,[p[0]+Math.cos(a)*s*.12,p[1]-s*.06],[p[0]+Math.cos(a)*s*.22,p[1]+s*.02]],4),{w:s*.016,k:.75,col:o.dry?DRY:GREEN2,h:1,e:.1,tp:1.2,seed:sd+20+j*3+q,prof:'c'}); }
      if(o.plume!==false){ const tp=P[2]; for(let q=0;q<12;q++){ const sp=(q-6)*s*.006; stroke(g,crPts([[tp[0],tp[1]+q*s*.006],[tp[0]+s*.05,tp[1]-s*.02+sp],[tp[0]+s*.1+sp*.5,tp[1]+s*.03+sp*1.4]],4),{w:s*.02,k:.8,col:[230,226,214],h:1,e:.1,tp:1.3,seed:sd+60+j*10+q,prof:'c'}); } } } }
  else if(k==='melon'){ // a sprawling vine over the ground, broad lobed leaves going brown, a few melons
    const V=[]; for(let j=0;j<=30;j++){ const u=j/30; V.push([-s*.7+u*s*1.4,-s*.05-Math.sin(u*7+sd)*s*.04]); } pl_stem(g,V,lw*2,o.dry?DRY:GREEN,sd);
    for(let j=0;j<14;j++){ const p=crPt(V,r()), a=-Math.PI/2+(r()-.5)*1.6; pl_leaf(g,p,a,s*.13,.9,o.dry&&r()<.6?[170,140,90]:GREEN,.85,sd+10+j,lw); }
    for(let j=0;j<(o.n||3);j++){ const x=-s*.45+j*s*.42, y=-s*.04; const m=blob(x,y,s*.12,s*.08,sd+40+j,.06,14,(r()-.5)*.4); ix_fill(g,m,o.dry?[200,180,90]:[150,170,90],.95,1); for(let q=0;q<5;q++) stroke(g,[[x-s*.1+q*s*.05,y-s*.06],[x-s*.1+q*s*.05+s*.01,y+s*.06]],{w:lw*.8,k:.45,col:[90,110,60],h:1,e:.4,tp:1,seed:q}); stroke(g,crPts([...m,m[0]],3),{w:lw,k:.8,h:.9,e:.5,tp:1,seed:sd+50+j,prof:'c'}); } }
  else if(k==='calamus'){ // sword-leaved calamus among rocks by a gully, knotted roots showing
    const rk=[[-s*.5,0],[-s*.45,-s*.12],[-s*.2,-s*.16],[s*.05,-s*.1],[s*.3,-s*.18],[s*.5,-s*.08],[s*.52,0]]; ix_fill(g,rk,[170,170,160],.9,1); stroke(g,crPts(rk,4),{w:lw*1.4,k:.8,h:.9,e:.5,tp:1,dry:.3,seed:sd,prof:'c'});
    for(let j=0;j<14;j++){ const x=-s*.3+r()*s*.6, a=-Math.PI/2+(r()-.5)*.6, L=s*(.18+r()*.14), b=[x,-s*.12]; stroke(g,[b,[b[0]+Math.cos(a)*L*.6,b[1]+Math.sin(a)*L*.6],[b[0]+Math.cos(a)*L+(r()-.5)*s*.03,b[1]+Math.sin(a)*L]],{w:s*.014,k:.8,col:GREEN,h:1,e:.1,tp:1.2,seed:sd+10+j}); }
    const root=[]; for(let j=0;j<=12;j++){ const u=j/12; root.push([-s*.3+u*s*.6,-s*.11+Math.sin(u*14)*s*.012]); } stroke(g,root,{w:s*.024,k:.85,col:[150,120,80],h:1,e:.8,tp:1,seed:sd+40}); for(let j=1;j<12;j++) stroke(g,[[root[j][0],root[j][1]-s*.012],[root[j][0],root[j][1]+s*.012]],{w:lw,k:.8,h:1,e:.5,tp:1,seed:j}); }
  else if(k==='chrys'){ // a clump of chrysanthemums: deeply cut leaves, many-rayed heads
    for(let j=0;j<6;j++){ const x=-s*.35+j*s*.14, ht=s*(.4+r()*.2), bd=(r()-.5)*s*.14, P=[[x,0],[x+bd*.25,-ht*.45],[x+bd,-ht]]; pl_stem(g,P,s*.01,GREEN,sd+j); for(let q=1;q<4;q++){ const p=crPt(P,q*.25); pl_leaf(g,p,q%2?-.4:Math.PI+.4,s*.08,.6,GREEN,.85,sd+20+j*3+q,lw); }
      const hd=P[2], R=s*(.05+r()*.02), col=o.col||[226,190,70]; for(let q=0;q<18;q++){ const a=q/18*6.283+r()*.1; stroke(g,[[hd[0],hd[1]],[hd[0]+Math.cos(a)*R,hd[1]+Math.sin(a)*R*.7]],{w:s*.012,k:.9,col,h:1,e:.3,tp:1,seed:q}); } ix_fill(g,blob(hd[0],hd[1],R*.25,R*.2,j,.2,7),[190,140,50],.95,1); } }
  else if(k==='umbel'){ // lovage and angelica: feathery leaves, flat umbels of tiny white flowers
    for(let j=0;j<5;j++){ const x=-s*.3+j*s*.15, ht=s*(.5+r()*.2), bd=(r()-.5)*s*.14, P=[[x,0],[x+bd*.3,-ht*.5],[x+bd,-ht]]; pl_stem(g,P,s*.012,GREEN,sd+j);
      for(let q=0;q<4;q++){ const p=crPt(P,.15+q*.15), a=q%2?-.6:Math.PI+.6; for(let m=0;m<5;m++) pl_leaf(g,[p[0]+Math.cos(a)*m*s*.025,p[1]+Math.sin(a)*m*s*.02],a+(m%2?.6:-.6),s*.045,.4,GREEN2,.85,sd+30+j*20+q*5+m,lw,false); }
      if(!o.dry){ const hd=P[2]; for(let q=0;q<9;q++){ const a=-Math.PI*(.1+q/8*.8), e=[hd[0]+Math.cos(a)*s*.07,hd[1]+Math.sin(a)*s*.04]; stroke(g,[hd,e],{w:lw*.7,k:.7,col:GREEN,h:1,e:.6,tp:1,seed:q}); ix_fill(g,blob(e[0],e[1],s*.012,s*.008,q+j*10,.3,6),P2,.95,1); } } } }
  else if(k==='cypress'){ // a cypress: straight trunk, foliage in dense flattened sprays stacked in an irregular column
    const ht=s*(o.h||1.1); stroke(g,ix_hand([[0,0],[s*.01,-ht*.95]],s*.006,sd),{w:s*.045,k:.85,col:[100,80,60],h:1,e:.6,tp:1,dry:.4,seed:sd});
    for(let j=0;j<14;j++){ const y=-ht*(.22+j*.055), w=s*(.26-j*.012)*(.8+r()*.4), sg=j%2?1:-1, cx=sg*w*.35;
      wash(g,blobPath(cx,y,w*.6,s*.05,sd+j,.35),[60,86,70],.35,s*.012,.2);
      for(let q=0;q<16;q++){ const a=(sg>0?0:Math.PI)+(r()-.5)*1.1, l=w*(.4+r()*.6), x0=cx*.3; const P=[[x0,y],[x0+Math.cos(a)*l*.5,y+Math.sin(a)*l*.2-s*.012],[x0+Math.cos(a)*l,y+Math.sin(a)*l*.25]];
        stroke(g,P,{w:s*.012,k:.75,col:q%3?[64,92,74]:[90,120,90],h:1,e:.2,tp:1.2,seed:sd+j*20+q,prof:'c'}); for(let m=1;m<3;m++){ const p=crPt(P,m/3); stroke(g,[p,[p[0]+Math.cos(a+.8)*l*.15,p[1]-l*.08]],{w:s*.007,k:.65,col:[64,92,74],h:1,e:.2,tp:1,seed:m}); } } } }
}];

/* ---------- a bamboo rat: a fat, round-backed burrower, short legs, tiny eyes and ears, two orange incisors ---------- */
XACT.bamboorat=(g,c)=>{ const {o,t,x,y,H,dir,i}=c, s=H*(o.ss||.12), lw=Math.max(.8,s*.02), br=Math.sin(t*2+i)*.02; g.save(); g.translate(x,y); g.scale(dir,1);
  const body=[[-s*.55,-s*.05],[-s*.6,-s*.3],[-s*.4,-s*.55],[-s*.05,-s*.64*(1+br)],[s*.3,-s*.56],[s*.5,-s*.38],[s*.6,-s*.22],[s*.55,-s*.08],[s*.3,0],[-s*.3,0]];
  g.fillStyle=rgba([158,136,112],.97); g.fill(new Path2D(cr(body,true))); g.save(); g.clip(new Path2D(cr(body,true))); g.fillStyle=rgba(P2,.25); g.fill(new Path2D(cr([[-s*.4,-s*.5],[0,-s*.6],[s*.3,-s*.5],[0,-s*.45]],true)));
  for(let k=0;k<70;k++){ const r=mulberry(k+i*50), px=-s*.55+r()*s*1.1, py=-s*.62+r()*s*.58; stroke(g,[[px,py],[px-s*.05,py+s*.03]],{w:lw*.7,k:.45,col:[90,74,60],h:1,e:.3,tp:1,seed:k}); }
  g.fillStyle=rgba(K,.15); g.fill(new Path2D(cr([[-s*.6,-s*.05],[s*.55,-s*.08],[s*.4,-s*.2],[-s*.5,-s*.2]],true))); g.restore();
  stroke(g,crPts([...body,body[0]],3),{w:lw*.9,k:.85,h:.9,e:.5,tp:1,seed:3,prof:'c'});
  ix_fill(g,blob(s*.32,-s*.42,s*.03,s*.025,4,.1,7),K,.95,1); { const ear=blob(s*.16,-s*.56,s*.06,s*.05,5,.12,8); ix_fill(g,ear,[200,160,150],.95,1); stroke(g,crPts([...ear,ear[0]],3),{w:lw,k:.8,h:.9,e:.5,tp:1,seed:5}); }
  ix_fill(g,[[s*.56,-s*.16],[s*.6,-s*.16],[s*.6,-s*.06],[s*.56,-s*.07]],[230,150,60],.95); ix_fill(g,blob(s*.6,-s*.24,s*.035,s*.025,6,.1,7),[120,90,90],.9,1);
  for(let k=0;k<4;k++) stroke(g,[[s*.6,-s*.22],[s*.8,-s*.26+k*s*.03]],{w:lw*.4,k:.7,h:1,e:.3,tp:1,seed:k});
  for(const fx of [-s*.35,-s*.18,s*.18,s*.32]){ const ft=[[fx-s*.05,-s*.08],[fx+s*.04,-s*.08],[fx+s*.06,0],[fx-s*.06,0]]; ix_fill(g,ft,[200,160,140],.95,1); stroke(g,crPts(ft,3),{w:lw*.8,k:.8,h:.9,e:.5,tp:1,seed:fx|0}); for(let q=0;q<3;q++) stroke(g,[[fx-s*.04+q*s*.04,0],[fx-s*.05+q*s*.04,s*.02]],{w:lw*.6,k:.8,h:1,e:.3,tp:1,seed:q}); }
  g.restore(); };

/* ---------- a grass fire running across the reed beds: a ragged front of curling flame tongues, a soft glow that follows them,
   smoke rolling off downwind, sparks. y = the line the flames stand on (a number; or 'g' / 'r' to follow the near bank or the
   ridge, with dy), x0..x1 the front, hh the flames' height, n tongues, wind (lean and smoke drift), smoke = number of plumes ---------- */
const FIRESPR={}, FIREBUF=new Map();
function fireSpr(k){ if(FIRESPR[k]) return FIRESPR[k]; const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), gr=x.createRadialGradient(64,64,0,64,64,64);
  if(k==='glow'){ gr.addColorStop(0,'rgba(232,124,58,1)'); gr.addColorStop(.4,'rgba(222,112,56,.55)'); gr.addColorStop(1,'rgba(214,104,56,0)'); }
  else { gr.addColorStop(0,'rgba(48,44,42,.9)'); gr.addColorStop(.5,'rgba(52,48,46,.45)'); gr.addColorStop(1,'rgba(56,52,50,0)'); }
  x.fillStyle=gr; x.fillRect(0,0,128,128); return FIRESPR[k]=c; }
XACT.wildfire=(g,c)=>{ const {o,t,W,H,i,L}=c, y=c.V(typeof o.y==='number'||Array.isArray(o.y)?o.y:.86)*H, x0=W*(o.x0??0), x1=W*(o.x1??1), n=o.n||26, r=mulberry(500+i), hh=H*(o.hh||.12), wd=o.wind??1, dy=H*(o.dy||0);
  const gl=o.y==='g'&&L&&L.ground?L.ground:o.y==='r'&&L&&L.ridge?L.ridge:null, ph0=i*1.7;
  // the line the fire stands on: ragged (the front eats into the grass unevenly), or the ground itself
  const base=x=>(gl?gl(x)+dy:y)+hh*(.07*Math.sin(x/hh*1.3+ph0)+.05*Math.sin(x/hh*3.1+ph0*2)-.04);
  // the glow: soft warm light over the front, strongest where the flames are, tapering off past both ends
  const G=fireSpr('glow'), m=Math.max(2,Math.min(28,Math.round((x1-x0)/(hh*1.1)))); g.save();
  for(let k=0;k<m;k++){ const f=(k+.5)/m, px=lerp(x0,x1,f), end=Math.min(1,Math.min(f,1-f)*m/1.5), rx=hh*(1.1+.5*end), ry=hh*(1.25+.35*end), fl=1+.18*Math.sin(t*3.1+k*1.7)+.1*Math.sin(t*7.3+k);
    g.globalAlpha=.2*(.55+.45*end)*fl; g.drawImage(G,px-rx,base(px)-hh*.55-ry,rx*2,ry*2); }
  g.restore();
  // the burning ground: a smouldering band the flames rise out of, so their roots merge and the front's lower edge is soft and ragged
  { const N=Math.max(8,Math.round((x1-x0)/(hh*.25))), top=[], bot=[];
    for(let k=0;k<=N;k++){ const x=lerp(x0-hh*.3,x1+hh*.3,k/N), b=base(x), e=Math.min(1,Math.min(x-x0+hh*.3,x1+hh*.3-x)/(hh*.6)); top.push([x,b-hh*(.05+.05*Math.sin(k*2.3+ph0))*e]); bot.push([x,b+hh*(.04+.04*Math.sin(k*1.7+ph0))*e]); }
    const ys=top.map(p=>p[1]), yb=Math.min(...ys)-hh*.1, yb1=Math.max(...bot.map(p=>p[1]));
    const gb=g.createLinearGradient(0,yb,0,yb1); gb.addColorStop(0,'rgba(200,84,40,.0)'); gb.addColorStop(.35,'rgba(176,70,36,.55)'); gb.addColorStop(.75,'rgba(70,40,30,.5)'); gb.addColorStop(1,'rgba(50,40,36,0)');
    g.fillStyle=gb; g.beginPath(); top.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); for(let k=N;k>=0;k--) g.lineTo(bot[k][0],bot[k][1]); g.closePath(); g.fill(); }
  // the tongues: curling brush shapes, wide at the root, licking up and hooking over at the tip; three ranks, dark red at the back to a yellow
  // core. They are painted into a small buffer and laid back at full size, which leaves their edges soft as a wash (no blur filter)
  let ylo=1e9, yhi=-1e9; for(let k=0;k<=8;k++){ const b=base(lerp(x0,x1,k/8)); if(b<ylo) ylo=b; if(b>yhi) yhi=b; }
  const sc=clamp(16/hh,.2,.5), bx=x0-hh*1.2, by=ylo-hh*2.4, bw=x1-x0+hh*2.4+W*.04*wd, bh=yhi-by+hh*.3, key=i+'|'+Math.round(bw)+'|'+Math.round(bh);
  let buf=FIREBUF.get(key); if(!buf){ buf=document.createElement('canvas'); buf.width=Math.max(1,Math.ceil(bw*sc)); buf.height=Math.max(1,Math.ceil(bh*sc)); if(FIREBUF.size>12) FIREBUF.delete(FIREBUF.keys().next().value); FIREBUF.set(key,buf); }
  const fb=buf.getContext('2d'); fb.setTransform(1,0,0,1,0,0); fb.clearRect(0,0,buf.width,buf.height); fb.setTransform(sc,0,0,sc,-bx*sc,-by*sc);
  const tongue=(x,w,h,ph,sp)=>{ const b=base(x)+hh*.03, N=8, Lp=[], Rp=[], lean=wd*h*.2, lick=Math.sin(t*sp+ph), curl=Math.sin(t*sp*.55+ph*1.3)*(.6+.4*Math.sin(ph*3));
    for(let q=0;q<=N;q++){ const u=q/N, cx=x+lean*Math.pow(u,1.4)+w*1.1*u*Math.sin(u*2.8+ph+lick*.8)+curl*w*1.8*u*u*u, cy=b-h*u*(1+.08*lick), hw=w*Math.pow(1-u,.7)*(1+.3*Math.sin(u*2.8));
      Lp.push([cx-hw,cy]); Rp.push([cx+hw*.85,cy]); }
    fb.moveTo(Lp[0][0],Lp[0][1]); for(let q=1;q<=N;q++) fb.lineTo(Lp[q][0],Lp[q][1]); for(let q=N;q>=0;q--) fb.lineTo(Rp[q][0],Rp[q][1]); fb.closePath(); return Lp; };
  const ranks=[[1.25,1.4,1.2,[150,40,26],[192,62,32],.62],[1,1,1.05,[208,86,40],[234,130,54],.8],[.75,.55,.7,[242,170,80],[252,214,134],.9]], edges=[];
  ranks.forEach(([mm,hs,ws,c0,c1,a0],ri)=>{ const ytop=ylo-hh*hs*1.5, gg=fb.createLinearGradient(0,ytop,0,yhi+hh*.05); gg.addColorStop(0,rgba(c0,0)); gg.addColorStop(.3,rgba(c0,a0*.3)); gg.addColorStop(.7,rgba(c0,a0*.78)); gg.addColorStop(1,rgba(c1,a0));
    fb.fillStyle=gg; fb.beginPath(); const nn=Math.max(2,Math.round(n*mm)), sp=(x1-x0)/nn;
    for(let k=0;k<nn;k++){ const x=lerp(x0,x1,(k+r())/nn), ph=r()*6.283, end=Math.min(1,Math.min(x-x0,x1-x)/(hh*.8)+.35), h=hh*hs*(.4+Math.pow(r(),1.5)*.9)*end*(1+.2*Math.sin(t*(5+r()*3)+ph)), w=Math.max(hh*ws*(.15+r()*.12),sp*.62);
      const Lp=tongue(x,w,h,ph,3+r()*2.5); if(ri===0&&k%3===0) edges.push(Lp); }
    fb.fill(); });
  g.drawImage(buf,bx,by,buf.width/sc,buf.height/sc);
  // a thin dark edge on some of the back tongues, as a brush would draw them; reeds burning black against the flames
  g.strokeStyle='rgba(120,34,22,.32)'; g.lineWidth=Math.max(.6,hh*.014); g.lineCap='round'; g.beginPath(); for(const Lp of edges){ g.moveTo(Lp[3][0],Lp[3][1]); for(let q=4;q<Lp.length;q++) g.lineTo(Lp[q][0],Lp[q][1]); } g.stroke();
  g.strokeStyle='rgba(36,30,26,.55)'; g.lineWidth=Math.max(.6,hh*.016); g.beginPath();
  for(let k=0,nr=Math.round(n*.8);k<nr;k++){ const x=lerp(x0,x1,(k+.5)/nr)+hh*.2*Math.sin(k*3.7), b=base(x)+hh*.04, h=hh*(.25+.35*Math.abs(Math.sin(k*2.1+ph0))), bend=(wd*.25+.15*Math.sin(t*1.3+k))*h; g.moveTo(x,b); g.quadraticCurveTo(x+bend*.3,b-h*.6,x+bend,b-h); } g.stroke();
  // smoke: soft plumes rising and spreading downwind
  const S=fireSpr('smoke'), ns=o.smoke??6; g.save();
  for(let k=0;k<ns;k++){ const sx=lerp(x0,x1,(k+.5)/ns), sb=base(sx); for(let q=0;q<5;q++){ const u=(q/5+t*.06+k*.17)%1, xx=sx+u*W*.13*wd+Math.sin(u*5+k)*hh*.3, yy=sb-hh*.9-u*H*.4, rr=H*(.045+u*.1);
    g.globalAlpha=.34*Math.sin(Math.PI*Math.min(1,u*1.4+.12))*(1-u*.35); g.drawImage(S,xx-rr*1.4,yy-rr*.8,rr*2.8,rr*1.6); } }
  g.restore();
  // sparks
  for(let k=0;k<12;k++){ const ph=(t*.9+k*.083)%1, sx=lerp(x0,x1,((k*.37)%1)); g.fillStyle=`rgba(255,176,86,${(1-ph)*.9})`; g.beginPath(); g.arc(sx+ph*W*.05*wd+Math.sin(ph*9+k)*hh*.15,base(sx)-hh-ph*H*.3,Math.max(.7,H*.0028*(1-ph*.5)),0,6.283); g.fill(); } };

/* ---------- a heap of worn-out brushes against the wall, splayed tips and split bamboo shafts, with a brush pot ---------- */
SPRITES.brushheap=[1.6,.8,(g,s,o)=>{ const sd=o.seed||233, r=mulberry(sd), lw=Math.max(.8,s*.005);
  const n=o.n||70; for(let k=0;k<n;k++){ const x=(r()-.5)*s*1.3*(1-k/n*.5), y=-r()*s*.4*(k/n), a=(r()-.5)*2.6, L=s*(.22+r()*.1), e=[x+Math.cos(a)*L,y+Math.sin(a)*L*.3-s*.02];
    stroke(g,[[x,y],e],{w:s*.012,k:.85,col:r()<.5?[170,140,90]:[140,110,70],h:1,e:.9,tp:1,seed:sd+k}); stroke(g,[[x,y],e],{w:lw*.4,k:.6,h:1,e:.9,tp:1,seed:sd+k+500});
    const tip=[x-Math.cos(a)*s*.05,y-Math.sin(a)*s*.015]; for(let q=0;q<4;q++) stroke(g,[[x,y],[tip[0]+(r()-.5)*s*.03,tip[1]+(r()-.5)*s*.02]],{w:lw*1.2,k:.85,h:1,e:.2,tp:1.3,seed:sd+k*4+q}); }
  const px=s*.62, pot=[[px-s*.08,0],[px-s*.09,-s*.24],[px+s*.09,-s*.24],[px+s*.08,0]]; ix_fill(g,wob(pot,s*.003,3),[120,140,130],.92); ix_ink(g,[...pot],lw*1.2,.85,7);
  for(let k=0;k<6;k++){ const x=px-s*.06+k*s*.024; stroke(g,[[x,-s*.22],[x+(k-2.5)*s*.02,-s*.5]],{w:s*.012,k:.85,col:[160,130,80],h:1,e:.9,tp:1,seed:k}); stroke(g,[[x+(k-2.5)*s*.02,-s*.5],[x+(k-2.5)*s*.023,-s*.56]],{w:s*.016,k:.9,h:1,e:.2,tp:1.2,seed:k+9}); }
}];

/* ---------- a standing musician with a pipa held across her body: pear-shaped body, crescent sound holes, frets and the bent pegbox ---------- */
function pipaDraw(g,x,y,L,ang,sd){ // (x,y) = bottom of the body; L = total length; ang = tilt from vertical
  g.save(); g.translate(x,y); g.rotate(ang); const lw=Math.max(.6,L*.012), wd=[150,92,54];
  const body=[[0,0],[-L*.17,-L*.06],[-L*.2,-L*.22],[-L*.13,-L*.4],[-L*.04,-L*.5],[L*.04,-L*.5],[L*.13,-L*.4],[L*.2,-L*.22],[L*.17,-L*.06]];
  ix_fill(g,body,wd,.95,1); ix_fill(g,body.slice(4,9).concat([[0,-L*.05]]),K,.12,1); stroke(g,crPts([...body,body[0]],3),{w:lw*1.3,k:.85,h:.9,e:.5,tp:1,seed:sd,prof:'c'});
  ix_fill(g,[[-L*.12,-L*.12],[L*.12,-L*.12],[L*.11,-L*.15],[-L*.11,-L*.15]],[90,60,40],.9);
  for(const sg of [-1,1]) stroke(g,crPts([[sg*L*.06,-L*.3],[sg*L*.09,-L*.27],[sg*L*.1,-L*.24]],3),{w:lw*1.2,k:.9,h:1,e:.6,tp:1,seed:sd+sg,prof:'c'});
  ix_fill(g,[[-L*.035,-L*.5],[L*.035,-L*.5],[L*.025,-L*.86],[-L*.025,-L*.86]],[120,72,44],.95); for(let k=0;k<6;k++){ const yy=-L*(.54+k*.05); ix_fill(g,[[-L*.04,yy],[L*.04,yy],[L*.035,yy-L*.012],[-L*.035,yy-L*.012]],[226,214,190],.95); }
  ix_fill(g,[[-L*.03,-L*.86],[L*.03,-L*.86],[L*.07,-L*.98],[L*.01,-L*1.0]],[90,60,40],.95); for(let k=0;k<4;k++){ const yy=-L*(.88+k*.03), sg=k%2?1:-1; stroke(g,[[0,yy],[sg*L*.07,yy-L*.01]],{w:lw*1.4,k:.9,h:1,e:.7,tp:1,seed:k}); }
  for(let k=0;k<4;k++){ const xx=-L*.018+k*L*.012; stroke(g,[[xx,-L*.13],[xx*.6,-L*.86]],{w:Math.max(.4,lw*.3),k:.7,col:P2,h:1,e:1,tp:1,seed:k}); }
  g.restore(); }
XFIG.pipa=(g,c)=>{ const {x,y,h,t,dir,o}=c; figSprite(g,'woman','stand',x,y,h,dir); const pa=dir*(-.38+Math.sin(t*1.3)*.02), bx=x+dir*h*.07, by=y-h*.34, L=h*.42; pipaDraw(g,bx,by,L,pa,7);
  const hand=(u,v)=>{ const c_=Math.cos(pa), s_=Math.sin(pa); return [bx+(u*L)*c_-(v*L)*s_, by+(u*L)*s_+(v*L)*c_]; }; for(const [u,v] of [[.06,-.2],[-.01,-.7]]){ const p=hand(u,v); g.fillStyle=rgba(FLESH,.98); g.fill(blobPath(p[0],p[1],h*.018,h*.014,3,.2)); g.strokeStyle=rgba(K,.6); g.lineWidth=Math.max(.5,h*.003); g.stroke(blobPath(p[0],p[1],h*.018,h*.014,3,.2)); }
  if(o.play!==false){ const ph=(t*2)%1; stroke(g,[[x+dir*h*.12,y-h*.5],[x+dir*h*(.16+ph*.06),y-h*(.56+ph*.04)]],{w:Math.max(.6,h*.006),k:.35*(1-ph),h:1,e:.3,tp:1,seed:3}); } };



// ===== drawings added 2026-11-12 (P6): a pond on land, a stone slab bridge, the lotus water clock, a bamboo bolster, a go board, tea
// bushes, wheat, tiled town houses, a house front with rolled blinds, sheets of paper blowing down, a tea mill, a salt cart, scarecrow
// poles, dice in a bowl, a wasps' nest. Things lying on the ground are drawn through the picture's camera (perspCam), as the buildings are.
// a ring on the ground (centre Z=R in front of the foot, radius R), through the camera: the outline points
function groundRing(C,R,k=1,n=36,wb=0,sd=1){ const r=mulberry(sd), out=[]; for(let j=0;j<n;j++){ const a=j/n*6.283, m=1+wb*(Math.sin(a*3+sd)*.5+Math.sin(a*5+sd*2)*.3+(r()-.5)*.3); out.push(C.P(Math.cos(a)*R*k*m,0,R+Math.sin(a)*R*m)); } return out; }
// ---- a pond (池): still water of jade green inside a rim of earth and stones, reeds at one end; ripples spread now and then.
// ['pond',{x,y,s}]: (x,y) = the middle of its near rim; s = its width (fraction of W). Lies on the ground (y:'g' or a number).
SPRITES.pond=[1.35,.75,(g,s,o,env)=>{ const C=perspCam(s,o,env), R=s/2, sd=o.seed||5, r=mulberry(sd), lw=Math.max(.8,s*.006), JADE=[96,146,128];
  const bank=groundRing(C,R*1.14,1,40,.06,sd), water=groundRing(C,R,1,40,.05,sd), bp=new Path2D(cr(bank,true)), wp=new Path2D(cr(water,true));
  const bb=a=>{ const b=[1e9,1e9,-1e9,-1e9]; for(const p of a){ b[0]=Math.min(b[0],p[0]); b[1]=Math.min(b[1],p[1]); b[2]=Math.max(b[2],p[0]); b[3]=Math.max(b[3],p[1]); } return b; }; bp.bb=bb(bank); wp.bb=bb(water);
  g.fillStyle=rgba(P2,1); g.fill(bp); wash(g,bp,[150,138,104],.4,s*.02,.4); g.fillStyle=rgba(P2,1); g.fill(wp); wash(g,wp,JADE,.55,s*.012,.6);
  const top=wp.bb[1], bot=wp.bb[3], gr=g.createLinearGradient(0,top,0,bot); gr.addColorStop(0,rgba([226,234,228],.75)); gr.addColorStop(.35,rgba([226,234,228],.1)); gr.addColorStop(1,rgba([40,70,60],.25)); g.fillStyle=gr; g.fill(wp);
  g.save(); g.clip(wp); g.strokeStyle=rgba(P2,.6); g.lineWidth=lw; for(let k=0;k<5;k++){ const z=R*(.4+k*.3), a=C.P(-R*.7,0,z), b=C.P(R*.6,0,z); g.beginPath(); g.moveTo(a[0]+r()*s*.05,a[1]); g.lineTo(b[0]-r()*s*.08,b[1]); g.stroke(); } g.restore();
  stroke(g,crPts([...water.slice(20),...water.slice(0,21)],2),{w:lw*1.6,k:.75,h:.9,e:.4,tp:1,dry:.3,seed:sd+3,prof:'c'}); stroke(g,crPts(water.slice(0,21),2),{w:lw*1.1,k:.5,h:.9,e:.4,tp:1,dry:.4,seed:sd+4,prof:'c'});
  // stones along the near rim, a clump of reeds at one end
  for(let k=0;k<9;k++){ const a=3.3+k*.33+(r()-.5)*.1, p=C.P(Math.cos(a)*R*1.06,0,R+Math.sin(a)*R*1.06), m=C.m(R+Math.sin(a)*R), rx=s*(.025+r()*.025)*m, ry=rx*(.5+r()*.25), pa=blobPath(p[0],p[1]-ry*.6,rx,ry,sd+k*7,.3);
    g.fillStyle=rgba(P2,1); g.fill(pa); g.fillStyle=rgba([150,150,140],.55); g.fill(pa); g.strokeStyle=rgba(K,.7); g.lineWidth=lw; g.stroke(pa); g.fillStyle=rgba(K,.5); g.beginPath(); g.arc(p[0]-rx*.2,p[1]-ry*.9,lw*.9,0,6.283); g.fill(); }
  const rp=C.P(R*.9*(o.reeds??1),0,R*.6); for(let k=0;k<12;k++){ const h=s*(.08+r()*.07), a=-1.57+(r()-.5)*.6, x0=rp[0]+(r()-.5)*s*.06; stroke(g,[[x0,rp[1]],[x0+Math.cos(a)*h*.5,rp[1]+Math.sin(a)*h*.5],[x0+Math.cos(a+.15)*h,rp[1]+Math.sin(a+.15)*h]],{w:lw*1.2,k:.75,col:[70,96,64],h:1,e:.3,tp:1,seed:sd+40+k}); }
  // ripples spreading from where a fish rose
  return (gl,t)=>{ gl.save(); gl.clip(wp); for(let k=0;k<2;k++){ const ph=((t*.22+k*.5)%1), c=[R*(-.2+k*.4),R*(.9+k*.2)], rr=R*(.05+ph*.3); gl.strokeStyle=rgba(P2,.7*(1-ph)); gl.lineWidth=lw; gl.beginPath();
    for(let j=0;j<=20;j++){ const a=j/20*6.283, p=C.P(c[0]+Math.cos(a)*rr,0,c[1]+Math.sin(a)*rr); j?gl.lineTo(p[0],p[1]):gl.moveTo(p[0],p[1]); } gl.stroke(); } gl.restore(); }; }];
// ---- a stone slab bridge (石梁): one great slab laid across a gully, its ends resting on the rock either side
// ['slabbridge',{x,x1,y,th}]: from x to x1 (fractions of W), y = its top at the ends, th = its thickness (fraction of H, default .035)
const SLABC=new WeakMap();
XACT.slabbridge=(g,c)=>{ const {o,W,H,i,L}=c, x0=c.V(o.x)*W, x1=c.V(o.x1)*W, y=c.V(o.y)*H, th=H*(o.th||.05); let M=SLABC.get(L||c); if(!M) SLABC.set(L||c,M=new Map()); const key=[i,Math.round(x0),Math.round(x1),Math.round(y),Math.round(W)].join('|');
  let S=M.get(key); if(!S){ const pad=th*3, w=x1-x0+pad*2, h=th*4.4, [cv,x]=mk(w,h), ox=pad, oy=th*1.4, r=mulberry(30+i), lw=Math.max(.8,H*.0016), Lx=x1-x0, tp=th*.32, sag=th*.12;
      const top=[[ox-th*.2,oy],[ox+Lx*.3,oy+sag],[ox+Lx*.7,oy+sag],[ox+Lx+th*.2,oy]], frontT=[[ox,oy+tp],[ox+Lx*.3,oy+tp+sag],[ox+Lx*.7,oy+tp+sag],[ox+Lx,oy+tp]];
      const under=[]; for(let k=0;k<=14;k++){ const u=1-k/14; under.push([ox+Lx*u+(r()-.5)*th*.3,oy+tp+th*(.82+r()*.32)+sag*Math.sin(u*3.14)]); }
      const fr=wob([...frontT,[ox+Lx+th*.2,oy+tp+th*.4],...under,[ox-th*.18,oy+tp+th*.5]],th*.08,31+i);
      const tq=[...top,...frontT.slice().reverse()], fp=new Path2D(cr(fr.map(p=>[...p,1]),true)), tpth=new Path2D(cr(tq.map(p=>[...p,1]),true)); fp.bb=[ox-th,oy,ox+Lx+th,oy+tp+th*1.2]; tpth.bb=[ox-th,oy-2,ox+Lx+th,oy+tp+sag+2];
      x.fillStyle=rgba(P2,1); x.fill(fp); x.fill(tpth); wash(x,fp,[136,136,130],.62,th*.15,.4); wash(x,tpth,[176,174,164],.4,th*.08,.3);
      const sh=x.createLinearGradient(0,oy+tp,0,oy+tp+th); sh.addColorStop(0,rgba(K,0)); sh.addColorStop(1,rgba(K,.28)); x.fillStyle=sh; x.fill(fp);
      for(let k=0;k<Math.round(Lx/(th*.9));k++){ const xx=ox+r()*Lx, yy=oy+tp+th*(.2+r()*.6); stroke(x,[[xx,yy],[xx+th*(.4+r()*.8),yy+(r()-.5)*th*.12]],{w:lw*(1+r()),k:.45,h:.7,e:.4,tp:1,dry:.5,seed:k+3}); }
      for(let k=0;k<3;k++){ const xx=ox+Lx*(.2+r()*.6); stroke(x,[[xx,oy+tp+th*.05],[xx+th*.1,oy+tp+th*.5],[xx-th*.05,oy+tp+th*.95]],{w:lw,k:.6,h:.8,e:.3,tp:1,seed:k+20}); }
      stroke(x,crPts(top,4),{w:lw*1.4,k:.7,h:.9,e:.4,tp:1,dry:.3,seed:41,prof:'c'}); stroke(x,crPts(frontT,4),{w:lw*1.8,k:.85,h:.9,e:.4,tp:1,seed:42,prof:'c'}); stroke(x,crPts(fr.slice(4),3),{w:lw*2.4,k:.9,h:.9,e:.4,tp:1,dry:.2,seed:43,prof:'c'});
      for(let k=0;k<16;k++){ const xx=ox+r()*Lx; x.fillStyle=rgba(k%3?[70,96,64]:K,.55); x.beginPath(); x.ellipse(xx,oy+(r()-.3)*tp,lw*(1+r()),lw*.7,0,0,6.283); x.fill(); }
      for(let k=0;k<8;k++){ const xx=ox+r()*Lx, w_=th*(1+r()*2), pa=blobPath(xx,oy+tp+th*(.3+r()*.4),w_,th*.25,k+70,.4); x.fillStyle=rgba(K,.1); x.fill(pa); }
      for(const ex of [ox,ox+Lx]){ for(let k=0;k<3;k++){ const rx=th*(.6+r()*.5), pa=blobPath(ex+(k-1)*th*.7,oy+tp+th*1.15+k%2*th*.2,rx,rx*.55,k+90+(ex|0),.3); x.fillStyle=rgba(P2,1); x.fill(pa); x.fillStyle=rgba([120,118,110],.6); x.fill(pa); x.strokeStyle=rgba(K,.75); x.lineWidth=lw; x.stroke(pa); } }
      S={cv,ox,oy}; M.set(key,S); }
  g.drawImage(S.cv,x0-S.ox,y-S.oy,S.cv.cw,S.cv.ch); };
// ---- the lotus clock (蓮花漏): water drips from vessel to vessel down a stepped stand into the last, where a float carries up a
// graduated arrow through a lid shaped like a lotus leaf. ['waterclock',{x,y,s}]: y = its foot; s = its width (fraction of W)
SPRITES.waterclock=[1,1.25,(g,s,o)=>{ const u=s, lw=Math.max(.8,s*.008), BZ=[70,84,74], BZl=[176,150,96], WD=[96,64,42];
  const box=(x0,y0,x1,y1,col,a)=>{ const p=new Path2D(); p.rect(x0,y0,x1-x0,y1-y0); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(col,a); g.fill(p); g.strokeStyle=rgba(K,.8); g.lineWidth=lw; g.stroke(p); };
  // the stand: three steps of dark wood
  box(-.48*u,-.86*u,-.12*u,-.8*u,WD,.7); box(-.44*u,-.8*u,-.4*u,0,WD,.6); box(-.2*u,-.8*u,-.16*u,0,WD,.6); box(-.22*u,-.56*u,.1*u,-.5*u,WD,.7); box(.06*u,-.5*u,.1*u,0,WD,.6); box(-.5*u,-.04*u,.5*u,0,WD,.75);
  const pot=(cx,by,w,h)=>{ const P_=[[cx-w*.42,by],[cx-w*.5,by-h*.55],[cx-w*.44,by-h*.9],[cx-w*.5,by-h],[cx+w*.5,by-h],[cx+w*.44,by-h*.9],[cx+w*.5,by-h*.55],[cx+w*.42,by]], p=new Path2D(cr(P_,true));
    g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(BZ,.8); g.fill(p); g.fillStyle=rgba([96,140,120],.25); for(let k=0;k<6;k++) g.fill(blobPath(cx+(k%3-1)*w*.25,by-h*(.3+(k>>1)*.2),w*.08,h*.05,k+cx,.4)); g.fillStyle=rgba(BZl,.35); g.fill(new Path2D(cr([[cx-w*.4,by-h*.1],[cx-w*.46,by-h*.55],[cx-w*.36,by-h*.85],[cx-w*.28,by-h*.5]],true)));
    stroke(g,crPts([...P_,P_[0]],3),{w:lw*1.4,k:.85,h:.9,e:.4,tp:1,seed:cx|0,prof:'c'}); g.strokeStyle=rgba(K,.5); g.lineWidth=lw*.8; g.beginPath(); g.moveTo(cx-w*.46,by-h*.7); g.lineTo(cx+w*.46,by-h*.7); g.stroke();
    // spout low on the right
    g.strokeStyle=rgba(K,.85); g.lineWidth=lw*2.2; g.beginPath(); g.moveTo(cx+w*.44,by-h*.2); g.lineTo(cx+w*.62,by-h*.28); g.stroke(); return [cx+w*.62,by-h*.28]; };
  const s1=pot(-.3*u,-.86*u,.22*u,.24*u), s2=pot(-.05*u,-.56*u,.22*u,.22*u);
  // the receiving vessel: a tall jar, its lid a lotus leaf, the arrow standing up through it
  const jx=.28*u, jw=.3*u, jh=.52*u, jar=[[jx-jw*.4,0],[jx-jw*.5,-jh*.3],[jx-jw*.48,-jh*.92],[jx+jw*.48,-jh*.92],[jx+jw*.5,-jh*.3],[jx+jw*.4,0]], jp=new Path2D(cr(jar,true));
  g.fillStyle=rgba(P2,1); g.fill(jp); g.fillStyle=rgba(BZ,.82); g.fill(jp); g.fillStyle=rgba([96,140,120],.22); for(let k=0;k<8;k++) g.fill(blobPath(jx+(k%3-1)*jw*.28,-jh*(.15+(k>>1)*.2),jw*.07,jh*.04,k+40,.4)); g.fillStyle=rgba(BZl,.3); g.fill(new Path2D(cr([[jx-jw*.36,-jh*.1],[jx-jw*.44,-jh*.6],[jx-jw*.3,-jh*.8],[jx-jw*.24,-jh*.4]],true))); stroke(g,crPts([...jar,jar[0]],3),{w:lw*1.5,k:.85,h:.9,e:.4,tp:1,seed:9,prof:'c'});
  let bands=''; g.strokeStyle=rgba(K,.5); g.lineWidth=lw*.8; for(const f of [.25,.55]){ g.beginPath(); g.moveTo(jx-jw*.49,-jh*f); g.lineTo(jx+jw*.49,-jh*f); g.stroke(); }
  const leaf=[]; for(let k=0;k<=16;k++){ const a=Math.PI+k/16*Math.PI, rr=jw*.62*(1+.06*Math.sin(k*2.7)); leaf.push([jx+Math.cos(a)*rr,-jh*.92+Math.sin(a)*rr*.28]); } leaf.push([jx+jw*.6,-jh*.9],[jx,-jh*.86],[jx-jw*.6,-jh*.9]);
  const lp=new Path2D(cr(leaf,true)); g.fillStyle=rgba(P2,1); g.fill(lp); g.fillStyle=rgba([96,130,96],.75); g.fill(lp); stroke(g,crPts(leaf.slice(0,17),2),{w:lw*1.3,k:.85,h:.9,e:.4,tp:1,seed:13,prof:'c'});
  g.strokeStyle=rgba(K,.4); g.lineWidth=lw*.7; for(let k=0;k<7;k++){ const a=Math.PI+(k+.5)/7*Math.PI; g.beginPath(); g.moveTo(jx,-jh*.9); g.lineTo(jx+Math.cos(a)*jw*.55,-jh*.92+Math.sin(a)*jw*.15); g.stroke(); }
  // the dripping water and the rising arrow are drawn live
  return (gl,t)=>{ const rise=Math.min(1,t/14)*u*.06, ay=-jh*.88-u*.34-rise, ax=jx;
    gl.fillStyle=rgba(P2,1); gl.fillRect(ax-lw*1.6,ay,lw*3.2,u*.34); gl.fillStyle=rgba(WD,.75); gl.fillRect(ax-lw*1.6,ay,lw*3.2,u*.34); gl.strokeStyle=rgba(K,.85); gl.lineWidth=lw*.8; gl.strokeRect(ax-lw*1.6,ay,lw*3.2,u*.34);
    gl.beginPath(); for(let k=0;k<10;k++){ const yy=ay+u*.03+k*u*.03; gl.moveTo(ax-lw*1.6,yy); gl.lineTo(ax+(k%2?lw*.4:lw*1.6),yy); } gl.stroke();
    const bud=blobPath(ax,ay-u*.02,u*.02,u*.03,5,.1); gl.fillStyle=rgba([214,150,150],.9); gl.fill(bud); gl.strokeStyle=rgba(K,.8); gl.stroke(bud);
    gl.strokeStyle=rgba([170,200,210],.85); gl.lineWidth=Math.max(.6,lw*.7); for(const [a,b] of [[s1,[-.05*u-.08*u,-.56*u-.22*u]],[s2,[jx-.06*u,-jh*.9]]]){ gl.beginPath(); gl.moveTo(a[0],a[1]); gl.quadraticCurveTo(a[0]+u*.02,a[1]+u*.02,a[0]+u*.025,b[1]); gl.stroke();
      for(let k=0;k<3;k++){ const ph=((t*1.3+k/3)%1), yy=lerp(a[1],b[1],ph); gl.fillStyle=rgba([150,186,200],.9); gl.beginPath(); gl.ellipse(a[0]+u*.025,yy,lw*.9,lw*1.4,0,0,6.283); gl.fill(); } } }; }];
// ---- a bamboo bolster, "Lady Bamboo" (竹夫人): an openwork cylinder of split bamboo to hug through a hot night
// ['bolster',{x,y,s}]: y = where it lies; s = its length (fraction of W)
SPRITES.bolster=[1.15,.35,(g,s,o)=>{ const d=s*.22, hl=s/2, lw=Math.max(.7,s*.006), BM=[196,172,112], body=new Path2D(); body.moveTo(-hl,-d); body.lineTo(hl,-d); body.ellipse(hl,-d/2,d*.2,d/2,0,-1.57,1.57); body.lineTo(-hl,0); body.ellipse(-hl,-d/2,d*.2,d/2,0,1.57,4.71); body.closePath();
  g.fillStyle=rgba(P2,1); g.fill(body); g.fillStyle=rgba([60,48,30],.42); g.fill(body);
  g.save(); g.clip(body); g.lineCap='round'; const st=d*.36;
  for(const sl of [1,-1]){ g.strokeStyle=rgba(BM,1); g.lineWidth=d*.11; g.beginPath(); for(let x=-hl-d*2;x<hl+d*2;x+=st){ g.moveTo(x,0); g.lineTo(x+sl*d*.9,-d); } g.stroke(); g.strokeStyle=rgba(K,.45); g.lineWidth=lw*.6; g.stroke(); }
  g.strokeStyle=rgba(BM,1); g.lineWidth=d*.1; g.beginPath(); for(const f of [.25,.5,.75]){ g.moveTo(-hl-d,-d*f); g.lineTo(hl+d,-d*f); } g.stroke();
  const sh=g.createLinearGradient(0,-d,0,0); sh.addColorStop(0,rgba(P2,.25)); sh.addColorStop(.45,rgba(P2,0)); sh.addColorStop(1,rgba(K,.3)); g.fillStyle=sh; g.fillRect(-hl-d,-d,s+d*2,d); g.restore();
  g.strokeStyle=rgba(K,.85); g.lineWidth=lw*1.4; g.stroke(body); const cap=new Path2D(); cap.ellipse(hl,-d/2,d*.2,d/2,0,0,6.283); g.fillStyle=rgba(BM,.8); g.fill(cap); g.stroke(cap); g.strokeStyle=rgba(K,.5); g.lineWidth=lw*.7; g.beginPath(); g.ellipse(hl,-d/2,d*.12,d*.32,0,0,6.283); g.stroke(); }];
// ---- a go board (楸枰) on its own short legs, the game laid out on it, the two lidded pots of stones beside it
// ['goboard',{x,y,s,n}]: y = its foot; s = its width (fraction of W); n = how many stones are on the board (default 70; 0 = an empty board)
SPRITES.goboard=[1.5,1,(g,s,o,env)=>{ const C=perspCam(s,o,env), a=s*.42, hb=s*.15, hl=s*.07, T=hl+hb, D=a*2, lw=Math.max(.7,s*.005), WD=[186,140,80], WDd=[130,90,50], r=mulberry(o.seed||17);
  const poly=(pts,col,al,k=.85)=>{ const p=new Path2D(); pts.forEach((q,j)=>j?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); p.closePath(); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(col,al); g.fill(p); g.strokeStyle=rgba(K,k); g.lineWidth=lw; g.stroke(p); return p; };
  for(const [X,Z] of [[-a*.82,D*.9],[a*.82,D*.9],[-a*.82,D*.1],[a*.82,D*.1]]) poly([C.P(X-a*.08,0,Z),C.P(X+a*.08,0,Z),C.P(X+a*.08,hl,Z),C.P(X-a*.08,hl,Z)],WDd,.75);
  const sideX=C.vx<-a?-a:C.vx>a?a:null; if(sideX!=null) poly([C.P(sideX,hl,0),C.P(sideX,hl,D),C.P(sideX,T,D),C.P(sideX,T,0)],WDd,.6);
  poly([C.P(-a,hl,0),C.P(a,hl,0),C.P(a,T,0),C.P(-a,T,0)],WD,.62); const tp=poly([C.P(-a,T,0),C.P(a,T,0),C.P(a,T,D),C.P(-a,T,D)],[214,176,110],.55,.8);
  // the nineteen lines each way, and the star points
  g.strokeStyle=rgba(K,.55); g.lineWidth=Math.max(.4,lw*.5); g.beginPath(); const m0=a*.08, cell=(2*a-2*m0)/18, G=(i_,j_)=>C.P(-a+m0+i_*cell,T,m0+j_*cell*(D-2*m0)/(2*a-2*m0));
  for(let k=0;k<19;k++){ let p=G(k,0), q=G(k,18); g.moveTo(p[0],p[1]); g.lineTo(q[0],q[1]); p=G(0,k); q=G(18,k); g.moveTo(p[0],p[1]); g.lineTo(q[0],q[1]); } g.stroke();
  g.fillStyle=rgba(K,.7); for(const i_ of [3,9,15]) for(const j_ of [3,9,15]){ const p=G(i_,j_); g.beginPath(); g.arc(p[0],p[1],lw*.9,0,6.283); g.fill(); }
  // the stones: a game in its middle — groups of each colour, some on their own; drawn far to near
  const n=o.n??70, taken=new Set(), list=[]; let seedPt=[[4,4],[14,4],[4,14],[14,14],[9,9]];
  for(let k=0;k<n;k++){ const base=seedPt[k%5], i_=clamp(Math.round(base[0]+(r()-.5)*9),0,18), j_=clamp(Math.round(base[1]+(r()-.5)*9),0,18), id=i_*19+j_; if(taken.has(id)) continue; taken.add(id); list.push([i_,j_,(k+(i_>9?1:0))%2]); }
  list.sort((p,q)=>q[1]-p[1]); for(const [i_,j_,w] of list){ const p=G(i_,j_), q=G(i_+1,j_), rx=Math.abs(q[0]-p[0])*.46, ry=rx*Math.max(.3,Math.abs(G(i_,j_+1)[1]-p[1])/Math.abs(q[0]-p[0]));
    g.fillStyle=rgba(w?[238,234,222]:[30,30,32],1); g.beginPath(); g.ellipse(p[0],p[1]-ry*.3,rx,ry,0,0,6.283); g.fill(); g.strokeStyle=rgba(K,w?.6:.9); g.lineWidth=Math.max(.3,lw*.5); g.stroke();
    if(!w){ g.fillStyle=rgba(P2,.35); g.beginPath(); g.ellipse(p[0]-rx*.3,p[1]-ry*.6,rx*.3,ry*.25,0,0,6.283); g.fill(); } }
  stroke(g,[C.P(-a,T,0),C.P(a,T,0)],{w:lw*1.8,k:.85,h:.9,e:.4,tp:1,seed:3,prof:'c'});
  // the two lidded pots
  for(const [X,col] of [[a*1.24,[30,30,32]],[-a*1.24,[238,234,222]]]){ if(o.pots===false) break; const c0=C.P(X,0,D*.3), m=C.m(D*.3), R=s*.07*m, hh=s*.08*m, p=new Path2D(); p.moveTo(c0[0]-R,c0[1]-hh*.7); p.quadraticCurveTo(c0[0]-R*1.05,c0[1],c0[0],c0[1]); p.quadraticCurveTo(c0[0]+R*1.05,c0[1],c0[0]+R,c0[1]-hh*.7); p.closePath();
    g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(WD,.6); g.fill(p); g.strokeStyle=rgba(K,.85); g.lineWidth=lw; g.stroke(p); const lid=new Path2D(); lid.ellipse(c0[0],c0[1]-hh*.72,R*1.02,R*.3,0,0,6.283); g.fillStyle=rgba(P2,1); g.fill(lid); g.fillStyle=rgba(WDd,.55); g.fill(lid); g.stroke(lid);
    g.fillStyle=rgba(col,1); g.beginPath(); g.ellipse(c0[0]+R*.2,c0[1]-hh*.82,R*.16,R*.07,0,0,6.283); g.fill(); g.strokeStyle=rgba(K,.6); g.stroke(); } }];
// ---- tea bushes (茶): plant k:'tea' — a low clipped bush, its glossy leaves laid on in dots of ink-green, fresh shoots paler on top.
// (y = its foot; s = its width; seed varies it.) Plant them in rows on a slope.
{ const base=SPRITES.plant[2]; SPRITES.plant=[SPRITES.plant[0],SPRITES.plant[1],(g,s,o,env)=>{ if(o.k!=='tea') return base(g,s,o,env); const sd=o.seed||211, r=mulberry(sd), lw=Math.max(.7,s*.006), hh=s*.5;
  for(let k=0;k<5;k++){ const x0=(r()-.5)*s*.3; stroke(g,[[x0,0],[x0+(r()-.5)*s*.1,-hh*.3],[x0+(r()-.5)*s*.3,-hh*.6]],{w:lw*2,k:.8,col:[90,70,50],h:1,e:.3,tp:1,seed:sd+k}); }
  const dome=blobPath(0,-hh*.62,s*.5,hh*.42,sd,.12); g.fillStyle=rgba(P2,1); g.fill(dome); wash(g,dome,[60,96,70],.55,s*.03,.45);
  for(let k=0;k<70;k++){ const a=r()*6.283, rr=Math.sqrt(r()), x=Math.cos(a)*rr*s*.48, y=-hh*.62+Math.sin(a)*rr*hh*.4-(r()<.3?hh*.05:0), up=y<-hh*.75, L=s*(.025+r()*.015), an=(r()-.5)*1.4+(x<0?-.3:.3);
    g.fillStyle=rgba(up?[140,172,100]:k%3?[40,76,56]:[70,110,80],up?.85:.75); g.beginPath(); g.ellipse(x,y,L,L*.42,an,0,6.283); g.fill(); }
  g.strokeStyle=rgba(K,.55); g.lineWidth=lw; g.save(); g.clip(dome); g.beginPath(); for(let k=0;k<26;k++){ const x=(r()-.5)*s*.9, y=-hh*.62+(r()-.5)*hh*.7; g.moveTo(x,y); g.lineTo(x+s*.02,y-s*.008); } g.stroke(); g.restore();
  stroke(g,crPts([[-s*.48,-hh*.55],[-s*.3,-hh*.95],[0,-hh*1.03],[s*.3,-hh*.95],[s*.48,-hh*.55]],3),{w:lw*1.1,k:.45,h:.8,e:.4,tp:1,dry:.5,seed:sd+60,prof:'c'});
  g.fillStyle=rgba([150,180,100],.9); for(let k=0;k<9;k++){ const x=(r()-.5)*s*.7, y=-hh*(.98+r()*.06)+Math.abs(x)/s*hh*.6; g.beginPath(); g.ellipse(x,y,s*.012,s*.02,-.3,0,6.283); g.fill(); } }]; }
// ---- wheat (麥): a field of standing wheat, bearded ears ripening, the stalks bending with the air
// ['wheat',{x0,x1,y,n,hh,ripe}]: the field from x0 to x1 (fractions of W) along y; hh = the height of the stalks (fraction of H); ripe 0 (green) – 1 (gold)
XACT.wheat=(g,c)=>{ const {o,t,W,H,i,L}=c, n=o.n||180, r=mulberry(400+i), y0=c.V(o.y??.95)*H, rp=o.ripe??.7, wind=.4+(L&&L.wind||0)*.4, x0=W*c.V(o.x0??0), x1=W*c.V(o.x1??1), hh=H*(o.hh||.1);
  const st=[lerp(96,150,rp),lerp(124,124,rp),lerp(70,62,rp)], ea=[lerp(140,198,rp),lerp(156,156,rp),lerp(84,70,rp)], lw=Math.max(.5,H*.0014), stalks=new Path2D(), awns=new Path2D(), leaves=new Path2D(), ears=[];
  // the body of the field: a mass of blades low down, a soft wash behind it
  const band=new Path2D(); band.moveTo(x0,y0+H*.03); for(let k=0;k<=24;k++){ const x=lerp(x0,x1,k/24); band.lineTo(x,y0-hh*(.45+.12*Math.sin(k*1.7+i))); } band.lineTo(x1,y0+H*.03); band.closePath(); g.fillStyle=rgba(ea,.22); g.fill(band);
  for(let k=0;k<n;k++){ const x=lerp(x0,x1,r()), y=y0+r()*H*.03, Lh=hh*(.85+r()*.3), wave=Math.sin(t*1.3-x/W*9+r()*.6)*.5+.5, sw=wave*H*.014*wind, lean=(r()-.45)*H*.012;
    const tip=[x+sw+lean,y-Lh]; stalks.moveTo(x,y); stalks.quadraticCurveTo(x+lean*.4+sw*.25,y-Lh*.55,tip[0],tip[1]);
    const d=v_nrm([sw*.8+lean*.6+H*.002,-Lh]), e1=v_add(tip,v_mul(d,Lh*.13)); ears.push([tip,e1,d,r()]);
    for(let j=0;j<3;j++){ const p=v_lerp(tip,e1,.4+j*.3); awns.moveTo(p[0],p[1]); awns.lineTo(p[0]+d[0]*H*.022-H*.003,p[1]+d[1]*H*.022); }
    if(k%2===0){ const p=[x+lean*.2,y-Lh*(.2+r()*.3)], sd=r()<.5?-1:1; leaves.moveTo(p[0],p[1]); leaves.quadraticCurveTo(p[0]+sd*H*.01,p[1]-H*.012,p[0]+sd*H*.024+sw*.3,p[1]+H*.004); } }
  g.save(); g.lineCap='round'; g.strokeStyle=rgba([96,116,70],.55); g.lineWidth=lw*1.2; g.stroke(leaves); g.strokeStyle=rgba(st,.8); g.lineWidth=lw; g.stroke(stalks); g.strokeStyle=rgba(ea,.75); g.lineWidth=Math.max(.35,lw*.45); g.stroke(awns);
  for(const [a,b,d,q] of ears){ const m=v_lerp(a,b,.5), ang=Math.atan2(d[1],d[0])+1.5708, len=v_len(v_sub(b,a))*.55; g.fillStyle=rgba(ea,.95); g.beginPath(); g.ellipse(m[0],m[1],H*.0024,len,ang,0,6.283); g.fill();
    if(q<.45){ g.strokeStyle=rgba(K,.55); g.lineWidth=Math.max(.35,lw*.5); g.beginPath(); for(let j=0;j<4;j++){ const p=v_lerp(a,b,.15+j*.22); g.moveTo(p[0]-H*.0024,p[1]); g.lineTo(p[0]+H*.0024,p[1]-H*.002); } g.stroke(); } }
  g.restore(); };
// ---- tiled town houses (瓦屋): a small house of plastered walls with a door and lattice windows under a tiled roof, in one-point
// perspective like the other buildings. ['house',{x,y,s,seed}] (seed varies the house: gable or hipped roof, two or three bays)
SPRITES.house=[1.5,1.05,(g,s,o,env)=>bldSprite(g,s,o,env,cam=>hallItems(Object.assign({w:300,bays:3,colH:200,plat:24,brk:18,roofH:150,ov:70,up:34,plain:1,steps:false,colC:WOOD,roof:'gable'},[{},{w:240,bays:2,colH:180},{w:320,roof:undefined,roofH:170}][(o.seed||3)%3],{cam})),-s*.06,s*1.25)];
// ---- a house front with blinds of strung beads (珠簾) half rolled up on their hooks over a balcony rail; the lower storey a shop
// front. Seen square on. ['blinds',{x,y,s,n,roll}]: y = its foot; s = its width; n = bays (3); roll 0 (down) – 1 (rolled right up), default .5
SPRITES.blinds=[1.15,1.25,(g,s,o)=>{ const n=o.n||3, w=s, x0=-w/2, bw=w/n, H1=s*.42, H2=s*.48, lw=Math.max(.7,s*.005), WD=[120,76,48], rl=clamp(o.roll??.5), r=mulberry(o.seed||7);
  const fillP=(pts,col,al)=>{ const p=new Path2D(); pts.forEach((q,j)=>j?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); p.closePath(); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(col,al); g.fill(p); return p; };
  // lower storey: plaster, a shop door in the middle bay, boards
  fillP([[x0,0],[x0+w,0],[x0+w,-H1],[x0,-H1]],[226,214,190],.6); for(let b=0;b<n;b++){ const a=x0+b*bw; if(b===Math.floor(n/2)){ fillP([[a+bw*.18,0],[a+bw*.82,0],[a+bw*.82,-H1*.8],[a+bw*.18,-H1*.8]],K,.62); } else { fillP([[a+bw*.15,-H1*.25],[a+bw*.85,-H1*.25],[a+bw*.85,-H1*.75],[a+bw*.15,-H1*.75]],WD,.35); g.strokeStyle=rgba(K,.55); g.lineWidth=lw*.7; g.beginPath(); for(let j=1;j<6;j++){ const x=a+bw*.15+bw*.7*j/6; g.moveTo(x,-H1*.25); g.lineTo(x,-H1*.75); } g.stroke(); } }
  // the balcony floor, posts, rail; the upper room dark behind the blinds
  const fy=-H1, ty=-H1-H2; fillP([[x0,fy-H2],[x0+w,fy-H2],[x0+w,fy],[x0,fy]],[60,52,44],.55);
  // blinds: strings of beads from the lintel to where they are rolled, the roll and its hooks
  for(let b=0;b<n;b++){ const a=x0+b*bw+bw*.06, e=a+bw*.88, rb=ty+s*.03+(H2*.86)*(1-rl), str=new Path2D(); for(let x=a;x<=e;x+=s*.008){ str.moveTo(x,ty+s*.03); str.lineTo(x,rb); } g.strokeStyle=rgba([226,222,206],.85); g.lineWidth=Math.max(.5,lw*.6); g.stroke(str);
    g.fillStyle=rgba([236,232,220],.95); for(let x=a;x<=e;x+=s*.008) for(let y=ty+s*.04;y<rb;y+=s*.014){ g.beginPath(); g.arc(x,y,Math.max(.4,lw*.45),0,6.283); g.fill(); }
    const ro=new Path2D(); ro.rect(a-s*.004,rb-s*.012,e-a+s*.008,s*.024); g.fillStyle=rgba(P2,1); g.fill(ro); g.fillStyle=rgba([200,176,120],.8); g.fill(ro); g.strokeStyle=rgba(K,.8); g.lineWidth=lw; g.stroke(ro);
    g.beginPath(); for(const f of [.2,.8]){ const hx=lerp(a,e,f); g.moveTo(hx,ty+s*.02); g.quadraticCurveTo(hx+s*.012,lerp(ty,rb,.5),hx,rb); } g.strokeStyle=rgba(K,.7); g.lineWidth=lw*.7; g.stroke();
    g.strokeStyle=rgba(COL.verm,.85); g.lineWidth=lw; g.beginPath(); g.moveTo((a+e)/2,rb+s*.012); g.lineTo((a+e)/2,rb+s*.05); g.stroke(); }
  // rail with balusters, posts, the lintel and a skirt of eaves above
  const rh=s*.1; fillP([[x0,fy],[x0+w,fy],[x0+w,fy-s*.018],[x0,fy-s*.018]],WD,.8); g.strokeStyle=rgba(K,.85); g.lineWidth=lw*1.2; g.beginPath(); g.moveTo(x0,fy-rh); g.lineTo(x0+w,fy-rh); g.moveTo(x0,fy-rh*.55); g.lineTo(x0+w,fy-rh*.55); for(let x=x0;x<=x0+w+1;x+=s*.03){ g.moveTo(x,fy-s*.018); g.lineTo(x,fy-rh); } g.stroke();
  for(let b=0;b<=n;b++){ const x=x0+b*bw; fillP([[x-s*.01,0],[x+s*.01,0],[x+s*.01,ty],[x-s*.01,ty]],WD,.85); stroke(g,[[x,0],[x,ty]],{w:lw*1.2,k:.85,h:.9,e:.3,tp:1,seed:b+3}); }
  fillP([[x0-s*.02,ty+s*.03],[x0+w+s*.02,ty+s*.03],[x0+w+s*.02,ty],[x0-s*.02,ty]],WD,.8);
  const ev=[[x0-s*.1,ty+s*.01],[x0+w+s*.1,ty+s*.01],[x0+w+s*.06,ty-s*.08],[x0-s*.06,ty-s*.08]], ep=fillP(ev,[96,100,104],.7); g.save(); g.clip(ep); g.strokeStyle=rgba(K,.5); g.lineWidth=lw*.7; g.beginPath(); for(let x=x0-s*.1;x<x0+w+s*.1;x+=s*.022){ g.moveTo(x,ty+s*.01); g.lineTo(x+s*.012,ty-s*.08); } g.stroke(); g.restore();
  stroke(g,[ev[0],ev[1]],{w:lw*2.2,k:.9,h:.9,e:.4,tp:1,seed:21,prof:'c'}); stroke(g,[[x0-s*.02,0],[x0+w+s*.02,0]],{w:lw*1.6,k:.8,h:.9,e:.4,tp:1,seed:22}); }];
// ---- sheets of paper (飛紙) blowing down and settling in a heap. ['papers',{x,y,w,n,rate,wind}]: (x,y) = the middle of the heap,
// w = how wide they scatter (fraction of W); n sheets in all (default 26), rate = sheets a second (default 3), from the time it appears
XACT.papers=(g,c)=>{ const {o,t,W,H,x,y,i}=c, n=o.n||26, rate=o.rate||3, t0=o.t?o.t[0]:0, w=W*(o.w||.12), wind=o.wind??.6, r=mulberry(420+i), s=H*(o.ss||.022), lw=Math.max(.5,H*.0012), fall=3.2;
  const sheet=(px,py,rot,fl,lie)=>{ g.save(); g.translate(px,py); g.rotate(rot); g.scale(fl,lie?.45:1); g.fillStyle=rgba(P2,1); g.fillRect(-s*.5,-s*.65,s,s*1.3); g.fillStyle=rgba([232,226,210],.7); g.fillRect(-s*.5,-s*.65,s,s*1.3);
    g.strokeStyle=rgba(K,.55); g.lineWidth=lw; g.strokeRect(-s*.5,-s*.65,s,s*1.3); g.strokeStyle=rgba(K,.35); g.beginPath(); for(let k=0;k<3;k++){ const xx=s*(.28-k*.24); g.moveTo(xx,-s*.5); g.lineTo(xx,s*.45); } g.stroke(); g.restore(); };
  for(let k=0;k<n;k++){ const ts=t0+.3+k/rate+r()*.3, hx=x+(r()-.5)*w*.8, hy=y-r()*H*.012*Math.min(1,k/8)-H*.004*Math.floor(k/6), rot0=(r()-.5)*1.4, sx=x+(r()-.5)*w*2-wind*W*.12, sy=-H*.05-r()*H*.1, ph=r()*6;
    if(t<ts) continue; const u=(t-ts)/fall;
    if(u>=1){ sheet(hx,hy,rot0*.4,1,1); continue; }
    const e=u*u*(3-2*u), px=lerp(sx,hx,e)+Math.sin(u*9+ph)*W*.02*(1-u), py=lerp(sy,hy,u), rot=rot0+Math.sin(u*7+ph)*1.2*(1-u), fl=Math.cos(u*11+ph); sheet(px,py,rot,Math.abs(fl)<.15?.15*Math.sign(fl||1):fl,0); } };
// ---- a tea mill (茶磨): two round stones, the upper turned by its wooden peg, the green powder falling into the trough
// ['teamill',{x,y,ss,turn}]: y = its foot; ss = its width (fraction of H); turn:1 = the stone turns and the powder falls
const MILLC=new Map();
XACT.teamill=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.08), lw=Math.max(.6,s*.02), key=Math.round(s*4); let S=MILLC.get(key);
  const R=s*.5, r2=s*.36, tr=R*.32, ST=[150,150,142], TEA=[150,176,96];
  if(!S){ const [cv,x_]=mk(s*1.3,s*1.1), ox=s*.65, oy=s*1.05, cyl=(cx,cy,rx,ry,h,col)=>{ const p=new Path2D(); p.moveTo(cx-rx,cy-h); p.lineTo(cx-rx,cy); p.ellipse(cx,cy,rx,ry,0,Math.PI,0,true); p.lineTo(cx+rx,cy-h); p.ellipse(cx,cy-h,rx,ry,0,0,Math.PI,false); p.closePath();
      x_.fillStyle=rgba(P2,1); x_.fill(p); x_.fillStyle=rgba(col,.6); x_.fill(p); const sh=x_.createLinearGradient(cx-rx,0,cx+rx,0); sh.addColorStop(0,rgba(P2,.25)); sh.addColorStop(.5,rgba(P2,0)); sh.addColorStop(1,rgba(K,.25)); x_.fillStyle=sh; x_.fill(p); x_.strokeStyle=rgba(K,.85); x_.lineWidth=lw; x_.stroke(p);
      const tp=new Path2D(); tp.ellipse(cx,cy-h,rx,ry,0,0,6.283); x_.fillStyle=rgba(P2,1); x_.fill(tp); x_.fillStyle=rgba(col,.4); x_.fill(tp); x_.stroke(tp); return tp; };
    cyl(ox,oy-s*.04,R,R*.3,s*.18,ST); const tro=new Path2D(); tro.ellipse(ox,oy-s*.22,R*.84,R*.24,0,0,6.283); x_.fillStyle=rgba(TEA,.5); x_.fill(tro); x_.strokeStyle=rgba(K,.5); x_.stroke(tro);
    x_.strokeStyle=rgba(K,.85); x_.lineWidth=lw*1.3; x_.beginPath(); x_.moveTo(ox+R*.9,oy-s*.18); x_.lineTo(ox+R*1.15,oy-s*.12); x_.stroke();
    S={cv,ox,oy}; const [cu,xu]=mk(s*1.3,s*1.1); S.cu=cu; { const x_2=xu, cx=ox, cy=oy-s*.26; const p=new Path2D(); p.moveTo(cx-r2,cy-s*.2); p.lineTo(cx-r2,cy); p.ellipse(cx,cy,r2,r2*.3,0,Math.PI,0,true); p.lineTo(cx+r2,cy-s*.2); p.ellipse(cx,cy-s*.2,r2,r2*.3,0,0,Math.PI,false); p.closePath();
      x_2.fillStyle=rgba(P2,1); x_2.fill(p); x_2.fillStyle=rgba(ST,.68); x_2.fill(p); const sh=x_2.createLinearGradient(cx-r2,0,cx+r2,0); sh.addColorStop(0,rgba(P2,.25)); sh.addColorStop(1,rgba(K,.3)); x_2.fillStyle=sh; x_2.fill(p); x_2.strokeStyle=rgba(K,.85); x_2.lineWidth=lw; x_2.stroke(p);
      const tp=new Path2D(); tp.ellipse(cx,cy-s*.2,r2,r2*.3,0,0,6.283); x_2.fillStyle=rgba(P2,1); x_2.fill(tp); x_2.fillStyle=rgba(ST,.45); x_2.fill(tp); x_2.stroke(tp); x_2.fillStyle=rgba(K,.8); x_2.beginPath(); x_2.ellipse(cx,cy-s*.2,r2*.16,r2*.06,0,0,6.283); x_2.fill(); }
    MILLC.set(key,S); }
  const a=o.turn?t*1.6+i:0.7, hx=x+Math.cos(a)*r2*.8, hy=y-s*.05-s*.26-s*.2+Math.sin(a)*r2*.24, behind=Math.sin(a)<0, peg=()=>{ stroke(g,[[hx,hy],[hx+s*.01,hy-s*.22]],{w:Math.max(1,s*.06),k:.9,col:[120,82,52],h:1,e:.3,tp:1,seed:3}); stroke(g,[[hx,hy],[hx+s*.01,hy-s*.22]],{w:lw,k:.6,h:1,e:.6,tp:1,seed:4}); };
  g.drawImage(S.cv,x-S.ox,y-S.oy,S.cv.cw,S.cv.ch); if(behind) peg(); g.drawImage(S.cu,x-S.ox,y-S.oy-s*.05,S.cu.cw,S.cu.ch); if(!behind) peg();
  if(o.turn){ g.fillStyle=rgba(TEA,.9); for(let k=0;k<10;k++){ const ph=((t*.8+k/10)%1), aa=k*.63+t*.3, px=x+Math.cos(aa)*r2*1.02, py=y-s*.31+ph*s*.07+Math.sin(aa)*r2*.3; g.globalAlpha*=1; g.beginPath(); g.arc(px,py,Math.max(.6,s*.012),0,6.283); g.fill(); } } };
// the tea whisked to a froth in the bowl: bowl fill:'tea' (white froth with a green tinge), whisk:1 adds the bamboo whisk, circling
{ const base=XACT.bowl; XACT.bowl=(g,c)=>{ const {o}=c; if(o.fill!=='tea') return base(g,c); base(g,Object.assign({},c,{o:Object.assign({},o,{fill:'none'})})); const {t,x,y,H,i}=c, s=H*(o.ss||.08);
  const fr=new Path2D(); fr.ellipse(x,y-s*.64,s*.8,s*.13,0,Math.PI,0); fr.ellipse(x,y-s*.64,s*.8,s*.05,0,0,Math.PI); g.fillStyle=rgba([236,238,222],.95); g.fill(fr); g.fillStyle=rgba([170,196,140],.35); g.fill(fr);
  g.fillStyle=rgba(P2,.9); for(let k=0;k<8;k++){ const a=k*.8+t*.6, rr=s*.55; g.beginPath(); g.ellipse(x+Math.cos(a)*rr,y-s*.66+Math.sin(a)*s*.07,s*.05,s*.016,0,0,6.283); g.fill(); }
  if(o.whisk){ const a=t*5+i, wx=x+Math.cos(a)*s*.25, wy=y-s*.68+Math.sin(a)*s*.04; stroke(g,[[wx,wy],[wx+s*.12,wy-s*.55]],{w:Math.max(1,s*.06),k:.85,col:[176,150,96],h:1,e:.3,tp:1,seed:5});
    g.strokeStyle=rgba([150,124,80],.85); g.lineWidth=Math.max(.5,s*.012); g.beginPath(); for(let k=-4;k<=4;k++){ g.moveTo(wx+s*.02,wy-s*.2); g.quadraticCurveTo(wx+k*s*.035,wy-s*.08,wx+k*s*.03,wy+s*.01); } g.stroke(); } }; }
// ---- a salt cart (鹽車) hauled by an old thin horse: two heavy wheels, the bed piled with sacks of salt, the shafts to the horse
function saltCartItems(ph){ const ink=.88, it=[], rot=ph*6.283*1.2;
  it.push(...wheelItems(-1010,-250,250,rot).map(x=>x[0]==='s'?[x[0],x[1],x[2]*.7,x[3]*.6,x[4],x[5]]:x));
  const bed=wob([[-1320,-440,1],[-640,-440,1],[-630,-380,1],[-1310,-380,1]],3,4); it.push(['o',cr(bed,true),1],['f',cr(bed,true),.6,WOOD,2],['s',cr(bed.concat([bed[0]])),2.6,ink,'i']);
  const r=mulberry(14); for(const [cx,cy,w,h] of [[-1220,-500,150,110],[-1060,-500,170,120],[-900,-500,160,116],[-760,-494,140,100],[-1140,-610,160,110],[-980,-616,170,116],[-830,-600,140,100],[-1050,-710,170,100]]){
    const sk=wob([[cx-w*.5,cy+h*.45],[cx-w*.55,cy-h*.1],[cx-w*.35,cy-h*.5],[cx+w*.35,cy-h*.52],[cx+w*.55,cy-h*.08],[cx+w*.5,cy+h*.45]],6,(cx+cy)&255);
    it.push(['o',cr(sk,true),1],['f',cr(sk,true),.4,[214,210,196],3],['f',cr([[cx-w*.5,cy+h*.45],[cx-w*.55,cy],[cx-w*.2,cy+h*.1],[cx-w*.1,cy+h*.45]],true),.25,K,3],['s',cr(sk,true),2.2,ink,'l'],['s',cr([[cx-w*.3,cy-h*.48],[cx-w*.36,cy-h*.62],[cx-w*.22,cy-h*.56]]),2,ink*.8,'i']); }
  it.push(['s',cr([[-1300,-560],[-1000,-760],[-700,-540]])+' '+cr([[-1290,-470],[-960,-640],[-660,-470]]),2.4,ink*.8,'i']);
  it.push(['s',cr([[-640,-420],[-300,-470],[100,-520],[220,-540]]),7,ink,'n'],['s',cr([[160,-560],[220,-500],[290,-470]]),3,ink*.8,'i']);
  it.push(...horseKey(ph,{thin:1,tack:0}));
  it.push(...wheelItems(-990,-240,260,rot));
  return it; }
defFig('saltcart',{A:paintFig(saltCartItems(0)),B:paintFig(saltCartItems(.25)),C:paintFig(saltCartItems(.5)),D:paintFig(saltCartItems(.75))});
// ['saltcart',{x,y,h,dir}]: (x,y) = the horse's forefeet on the ground; h = the horse's height (as fig horse); with a motion window it hauls
XACT.saltcart=(g,c)=>{ const {o,t,x,y,dir,H}=c, s=H*(o.h||.2)*1.15, mv=o.m&&c.u>0&&c.u<1; if(mv) figCycle(g,'saltcart',WK4,t*1.1,x,y,s,dir); else figSprite(g,'saltcart','A',x,y,s,dir); };
// ---- scarecrow poles (插竿冠笠): a bamboo pole stuck in the pond with an old rain hat on top and a straw cape hung under it
// ['scarecrow',{x,y,y1,wy}]: y = the foot of the pole (the water line when wy is given: ripples there), y1 = the top (default y-.24)
XACT.scarecrow=(g,c)=>{ const {o,t,x,y,W,H,i}=c, y1=H*(o.y1??(y/H-.24)), sw=Math.sin(t*.9+i)*H*.004, lw=Math.max(.8,H*.002), tx=x+sw, R=H*.035;
  stroke(g,[[x,y],[x+sw*.5,lerp(y,y1,.5)],[tx,y1]],{w:Math.max(1.5,H*.006),k:.85,col:[150,130,80],h:1,e:.25,tp:1,seed:3+i});
  const cy=y1+R*.4, cape=[[tx-R*.5,cy],[tx+R*.55,cy],[tx+R*.9,cy+R*2.2],[tx+R*.2,cy+R*2.4],[tx-R*.5,cy+R*2.3],[tx-R*.9,cy+R*2.1]], cp=new Path2D(cr(cape,true));
  g.fillStyle=rgba(P2,1); g.fill(cp); g.fillStyle=rgba(COL.straw,.62); g.fill(cp); g.strokeStyle=rgba(K,.55); g.lineWidth=lw*.7; g.beginPath(); const r=mulberry(9+i);
  for(let k=0;k<14;k++){ const u=k/13, a=lerp(tx-R*.5,tx+R*.55,u), b=lerp(tx-R*.9,tx+R*.9,u)+(r()-.5)*R*.2; g.moveTo(a,cy+R*.1); g.lineTo(b+Math.sin(t*1.3+k)*R*.04,cy+R*(2.1+r()*.35)); } g.stroke(); g.strokeStyle=rgba(K,.8); g.lineWidth=lw; g.stroke(cp);
  const hat=new Path2D(); hat.moveTo(tx-R*1.3,y1+R*.15); hat.quadraticCurveTo(tx,y1-R*1.1,tx+R*1.3,y1+R*.1); hat.quadraticCurveTo(tx,y1+R*.4,tx-R*1.3,y1+R*.15); g.fillStyle=rgba(P2,1); g.fill(hat); g.fillStyle=rgba(COL.straw,.7); g.fill(hat);
  g.strokeStyle=rgba(K,.45); g.lineWidth=lw*.6; g.beginPath(); for(let k=1;k<7;k++){ const u=k/7; g.moveTo(tx,y1-R*.62); g.lineTo(lerp(tx-R*1.25,tx+R*1.25,u),y1+R*.18); } g.stroke(); g.strokeStyle=rgba(K,.85); g.lineWidth=lw*1.2; g.stroke(hat);
  if(o.wy!=null||o.water){ const wy=o.wy!=null?H*o.wy:y; for(let k=0;k<2;k++){ const ph=(t*.4+k*.5)%1, rw=W*(.008+ph*.03); stroke(g,[[x-rw,wy+H*.003],[x,wy+H*.005],[x+rw,wy+H*.003]],{w:Math.max(.6,H*.002),k:.5*(1-ph),h:.6,e:.3,tp:1,seed:5+k,prof:'c'}); } } };
// ---- dice (骰) in a bowl: thrown, they tumble and settle; pips in black, the one and the four in red.
// ['dice',{x,y,ss,n,roll}]: y = the foot of the bowl; ss = the bowl's width (fraction of H); roll:[t0,t1] = when they are thrown (seconds or beats)
XACT.dice=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.08), n=o.n||5, r=mulberry(500+i), lw=Math.max(.5,s*.012), d=s*.13, rl=o.roll, rolling=Array.isArray(rl)&&t>=rl[0]&&t<rl[1];
  const bowl=new Path2D(); bowl.moveTo(x-s*.5,y-s*.2); bowl.quadraticCurveTo(x-s*.46,y,x,y); bowl.quadraticCurveTo(x+s*.46,y,x+s*.5,y-s*.2); bowl.closePath(); const rim=new Path2D(); rim.ellipse(x,y-s*.2,s*.5,s*.11,0,0,6.283);
  g.fillStyle=rgba(P2,1); g.fill(rim); g.fillStyle=rgba([60,50,40],.55); g.fill(rim); g.strokeStyle=rgba(K,.8); g.lineWidth=lw; g.stroke(rim);
  const PIPS={1:[[0,0]],2:[[-.25,-.25],[.25,.25]],3:[[-.25,-.25],[0,0],[.25,.25]],4:[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]],5:[[-.25,-.25],[.25,-.25],[0,0],[-.25,.25],[.25,.25]],6:[[-.25,-.28],[.25,-.28],[-.25,0],[.25,0],[-.25,.28],[.25,.28]]};
  for(let k=0;k<n;k++){ const bx=x+(r()-.5)*s*.6, by=y-s*.2+(r()-.3)*s*.08, fc=1+Math.floor(r()*6), ph=r()*6, jump=rolling?Math.abs(Math.sin(t*9+ph))*s*.25:0, rot=rolling?t*7+ph:(r()-.5)*.5, face=rolling?1+Math.floor(((t*6+ph)%6)):fc;
    g.save(); g.translate(bx,by-jump); g.rotate(rolling?Math.sin(rot)*.6:rot*.3); const top=new Path2D(); top.moveTo(-d*.5,-d*.5); top.lineTo(d*.2,-d*.75); top.lineTo(d*.75,-d*.55); top.lineTo(0,-d*.3); top.closePath();
    const fr=new Path2D(); fr.rect(-d*.5,-d*.5,d*.5+d*0,d*.5); const fr2=new Path2D(); fr2.moveTo(-d*.5,-d*.5); fr2.lineTo(0,-d*.3); fr2.lineTo(0,d*.1); fr2.lineTo(-d*.5,0); fr2.closePath(); const sd_=new Path2D(); sd_.moveTo(0,-d*.3); sd_.lineTo(d*.75,-d*.55); sd_.lineTo(d*.75,-d*.15); sd_.lineTo(0,d*.1); sd_.closePath();
    for(const [p,a] of [[fr2,.08],[sd_,.22],[top,0]]){ g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(K,a); g.fill(p); g.strokeStyle=rgba(K,.75); g.lineWidth=lw*.8; g.stroke(p); }
    for(const [u,v] of PIPS[face]){ const px=lerp(lerp(-d*.5,d*.2,.5+u),lerp(0,d*.75,.5+u),.5+v), py=lerp(lerp(-d*.5,-d*.75,.5+u),lerp(-d*.3,-d*.55,.5+u),.5+v); g.fillStyle=rgba(face===1||face===4?COL.verm:K,.95); g.beginPath(); g.ellipse(px,py,d*.07,d*.045,0,0,6.283); g.fill(); }
    g.restore(); }
  g.fillStyle=rgba(P2,1); g.fill(bowl); g.fillStyle=rgba([70,56,42],.62); g.fill(bowl); g.strokeStyle=rgba(K,.85); g.lineWidth=lw*1.2; g.stroke(bowl); g.beginPath(); g.ellipse(x,y-s*.2,s*.5,s*.11,0,0,Math.PI); g.stroke(); };
// ---- a wasps' nest (細腰): a grey paper nest hanging by its stalk from a twig, banded like a lantern, the wasps about it
function waspNestItems(){ const ink=.85, it=[], GR=[160,150,130];
  it.push(['s',cr([[-420,-980],[-200,-960],[60,-990],[300,-1010],[460,-1050]]),10,ink,'n'],['s',cr([[200,-1000],[280,-1080],[330,-1130]]),5,ink,'n']);
  for(const [x,y,a] of [[300,-1010,-.6],[-260,-962,.5],[380,-1100,-.9]]){ const L=[[0,0],[40,-26],[96,-20],[130,0],[96,16],[40,18]].map(p=>v_rot(p,a)).map(p=>[x+p[0],y+p[1]]); it.push(['f',cr(L,true),.6,[90,120,84],2],['s',cr(L,true),1.6,ink*.8,'i']); }
  it.push(['s',cr([[0,-990],[2,-900]]),9,ink,'n']);
  const nest=wob([[0,-900],[-170,-820],[-260,-640],[-250,-420],[-170,-250],[-70,-170],[0,-150],[70,-170],[170,-250],[250,-420],[260,-640],[170,-820]],6,5);
  it.push(['o',cr(nest,true),1],['f',cr(nest,true),.5,GR,4],['f',cr([[100,-820],[220,-640],[230,-420],[160,-260],[60,-190],[120,-420]],true),.3,K,6],['s',cr(nest,true),2.6,ink,'l']);
  let bd=''; for(let k=1;k<9;k++){ const y=-900+k*85, w=Math.sin(Math.min(1,k/8)*3.14)*250+20; bd+=cr([[-w,y],[-w*.5,y+16],[0,y+8],[w*.5,y+18],[w,y]])+' '; } it.push(['s',bd,1.8,ink*.55,'l']);
  it.push(['f',cr(blob(0,-170,40,22,3,.1,8),true),.9,K,1]);
  return it; }
defFig('waspnest',{a:paintFig(waspNestItems())});
// ['waspnest',{x,y,ss}]: (x,y) = where its twig is held (the top); ss = the nest's height (fraction of H); n wasps about it
XACT.waspnest=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.08), n=o.n??6, r=mulberry(520+i); figSprite(g,'waspnest','a',x,y+s,s,1);
  for(let k=0;k<n;k++){ const a=t*(1.6+r())+r()*6, rx=s*(.35+r()*.4), ry=s*(.2+r()*.2), px=x+Math.cos(a)*rx, py=y+s*.6+Math.sin(a*1.3)*ry, f=Math.sin(t*40+k)>0;
    g.fillStyle=rgba(P2,.7); g.beginPath(); g.ellipse(px,py-s*.012,s*.02,s*(f?.012:.006),0,0,6.283); g.fill(); g.fillStyle=rgba(K,.9); g.beginPath(); g.ellipse(px,py,s*.018,s*.007,Math.cos(a)>0?.3:-.3,0,6.283); g.fill(); g.fillStyle=rgba([214,170,60],.9); g.beginPath(); g.ellipse(px+s*.008,py,s*.006,s*.005,0,0,6.283); g.fill(); } };
// the royal carriage under its green canopy (青蓋): chariot canopy:'green'
{ const GRN=[86,134,104]; defFig('chariotG',{A:paintFig(xf(chariotItems(0,0,GRN),.8,420,0)),B:paintFig(xf(chariotItems(1.57,0,GRN),.8,420,0)),C:paintFig(xf(chariotItems(3.14,0,GRN),.8,420,0)),D:paintFig(xf(chariotItems(4.71,0,GRN),.8,420,0))});
  defFig('chariotKG',{A:paintFig(xf(chariotItems(0,1,GRN),.8,420,0)),B:paintFig(xf(chariotItems(1.57,1,GRN),.8,420,0)),C:paintFig(xf(chariotItems(3.14,1,GRN),.8,420,0)),D:paintFig(xf(chariotItems(4.71,1,GRN),.8,420,0))}); }









// ===== redrawn 2026-11-12 (P6): the pig, the standing goose, the cypress, the terrace, the boulder, the arch bridge, the laundry
// the pig: a black farm pig — sagging back and belly, a wrinkled snout, big flopping ears, bristles along the spine, a curled tail;
// ink washes, the belly and jowl lighter. Same box as before (feet at 0, the back about 290 high, the snout forward at +x).
function pigItems(){ const ink=.9, it=[], BK=[52,48,46], r=mulberry(53);
  const leg=(x,far,ang)=>{ const P=rotAbout([[x,-120],[x+4,-60],[x+8,-14],[x+12,0]],[x,-120],ang), {L,R,sh}=limbEdges(P,[64,48,40,40]), q=P[3];
    return [['o',sh,1],['f',sh,far?.86:.78,BK,3],['s',cr(L.slice(1)),far?2.2:2.6,ink,'l'],['s',cr(R.slice(1)),far?2.2:2.6,ink,'l'],['d',cr([[q[0]-20,q[1]+2],[q[0]-16,q[1]-22],[q[0]+20,q[1]-22],[q[0]+24,q[1]+2]],true),.9],['s',cr([[q[0]+2,q[1]-20],[q[0]+3,q[1]+2]]),1.4,.35,'w',1]]; };
  it.push(...leg(104,1,.05),...leg(-150,1,-.05));
  const body=wob([[-250,-170],[-236,-232],[-170,-266],[-60,-286],[60,-276],[150,-256],[196,-224],[214,-170],[196,-118],[120,-96],[20,-80],[-90,-84],[-180,-100],[-236,-128]],4,3);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.82,BK,5],['f',cr([[-200,-120],[-90,-96],[20,-92],[130,-110],[150,-150],[20,-130],[-120,-134]],true),.3,P2,6],['f',cr([[-220,-230],[-100,-270],[60,-262],[-60,-240]],true),.14,P2,8],
    ['s',cr(body.slice(0,8)),3.4,ink,'n'],['s',cr(body.slice(7).concat([body[0]])),2.8,ink,'l']);
  let br=''; for(let k=0;k<16;k++){ const x=-220+k*24, y=-268-Math.sin((k/15)*3.14)*14+(r()-.5)*6; br+=cr([[x,y],[x+6,y-16-r()*8]])+' '; } it.push(['s',br,1.8,ink*.9,'l']);
  it.push(['s',cr([[-120,-240],[-110,-170],[-130,-110]])+' '+cr([[90,-250],[110,-190],[96,-120]]),2,.4,'w',1],['s',cr([[-250,-180],[-290,-200],[-300,-176],[-276,-168],[-286,-150]]),2.6,ink,'l']);
  it.push(...leg(140,0,-.06),...leg(-120,0,.06));
  // the head, low and forward; the jowl, the snout disc, the flopping ear over the eye
  const hd=wob([[160,-250],[230,-246],[290,-220],[330,-180],[338,-140],[300,-112],[236,-100],[180,-110],[150,-160]],3,5); it.push(['o',cr(hd,true),1],['f',cr(hd,true),.8,BK,4],['f',cr([[180,-130],[240,-108],[296,-116],[260,-140]],true),.28,P2,5],['s',cr(hd,true),2.8,ink,'l']);
  const sn=[[322,-186],[350,-176],[352,-138],[332,-128],[316,-150]]; it.push(['o',cr(sn,true),1],['f',cr(sn,true),.55,[150,120,110],2],['s',cr(sn,true),2.2,ink,'i'],['d',cr(blob(338,-162,5,7,3,.1,6),true),.9],['d',cr(blob(338,-144,5,6,4,.1,6),true),.9]);
  it.push(['s',cr([[290,-200],[300,-176]])+' '+cr([[276,-196],[284,-170]])+' '+cr([[262,-190],[268,-166]]),1.6,.4,'w',1],['d',cr(blob(262,-196,6,5,6,.1,6),true),.95],['s',cr([[300,-118],[320,-126]]),2,ink,'i']);
  const ear=[[200,-244],[214,-286],[270,-250],[284,-206],[250,-196],[226,-214]]; it.push(['o',cr(ear,true),1],['f',cr(ear,true),.86,BK,2],['s',cr(ear,true),2.4,ink,'l']);
  return it; }
defFig('pig',{a:paintFig(pigItems())});
// the standing goose: the wild goose (雁, the swan goose) — grey-brown, every feather of the back and wing edged pale, a dark stripe
// down the back of the long neck and a pale throat, a black bill, orange legs; white:1 = the white farm goose with its orange knobbed bill
function gooseStandItems(white){ const ink=.88, it=[], OR=[214,140,60], BRN=white?[226,222,212]:[132,114,92], BRd=white?[150,150,146]:[96,80,62], PL=white?[226,222,212]:[214,204,186];
  for(const [x,d] of [[-6,-1],[44,1]]) it.push(['s',cr([[x,-150],[x+d*2,-70],[x,-8]]),6,ink*.8,'n'],['f',cr([[x-30,0],[x+44,0],[x+20,-16],[x,-18]],true),.85,OR,1],['s',cr([[x-30,0],[x+44,0]]),2,ink,'i']);
  const body=wob([[-250,-230],[-180,-300],[-40,-330],[90,-320],[160,-270],[170,-200],[120,-150],[-10,-130],[-150,-150],[-240,-180]],2,3);
  it.push(['o',cr(body,true),1],['f',cr(body,true),white?.2:.55,BRN,4],['f',cr([[-240,-180],[-150,-150],[-10,-132],[120,-150],[60,-170],[-120,-176]],true),white?.25:.6,PL,5],['f',cr([[-250,-210],[-300,-200],[-240,-160]],true),.9,PAPERW,2],['s',cr(body,true),2.6,ink,'l']);
  const wg=[[-230,-230],[-120,-290],[40,-300],[90,-260],[-20,-210],[-190,-196]]; it.push(['f',cr(wg,true),white?.3:.6,BRd,3],['s',cr(wg.slice(0,4)),2.2,ink,'l']);
  let fe=''; for(let row=0;row<3;row++) for(let k=0;k<6;k++){ const x=-200+k*48+row*14, y=-268+row*24+k*3; fe+=cr([[x-22,y],[x,y+10],[x+22,y]])+' '; } it.push(['s',fe,white?1.2:1.8,white?ink*.5:.55,white?'l':'w',1]);
  it.push(['f',cr([[-250,-230],[-300,-246],[-286,-214],[-240,-196]],true),.6,BRd,2],['s',cr([[-250,-230],[-300,-246],[-286,-214]]),2,ink,'l']);
  const nk=[[110,-300],[150,-400],[132,-500],[150,-570]], nR=ribbon(nk,74,38,5); it.push(['o',nR,1],['f',nR,white?.18:.35,PL,3]);
  if(!white) it.push(['f',ribbon(nk.map(p=>[p[0]-14,p[1]]),34,18,5),.75,BRd,3]);
  it.push(['s',cr(nk.map(p=>[p[0]+30,p[1]]).slice(0,3)),2.2,ink,'l'],['s',cr(nk.map(p=>[p[0]-24,p[1]])),2,ink*.8,'l']);
  const hd=[[118,-560],[132,-610],[176,-620],[204,-590],[196,-556],[150,-546]]; it.push(['o',cr(hd,true),1],['f',cr(hd,true),white?.15:.6,white?PL:BRd,2],['s',cr(hd,true),2.2,ink,'l'],['d',cr(blob(170,-590,6,6,3,.1,6),true),.95]);
  if(white) it.push(['f',cr(blob(206,-600,16,14,4,.1,8),true),.9,OR,1],['f',cr([[200,-588],[262,-574],[260,-562],[200,-566]],true),.92,OR,1],['s',cr([[200,-588],[262,-574],[260,-562],[200,-566]]),1.8,ink,'i']);
  else it.push(['f',cr([[198,-590],[266,-576],[264,-564],[198,-566]],true),.92,K,1],['f',cr([[150,-552],[200,-560],[190,-540],[140,-530]],true),.5,PAPERW,2]);
  return it; }
defFig('goosestand',{a:paintFig(gooseStandItems(0)),w:paintFig(gooseStandItems(1))});
XACT.goosestand=(g,c)=>{ const {o,t,x,y,H,dir,i}=c; figSprite(g,'goosestand',o.white?'w':'a',x,y+Math.sin(t*1.2+i)*H*.0006,H*(o.ss||.08),dir); };
// the cypress (柏): a gnarled trunk twisting up, bark in spiralling grain, short arms carrying dense clumps of scale-leaf foliage laid on
// in ink over a dark green wash; columnar, ragged at the edges. Same height and spread as before (plant k:'cypress', h = height in s).
{ const base=SPRITES.plant[2]; SPRITES.plant=[SPRITES.plant[0],SPRITES.plant[1],(g,s,o,env)=>{ if(o.k!=='cypress') return base(g,s,o,env); const sd=o.seed||211, r=mulberry(sd), ht=s*(o.h||1.1), lw=Math.max(.8,s*.006), DG=[52,76,62], BR=[96,82,66];
  const tr=[[0,0],[s*.03,-ht*.22],[-s*.02,-ht*.45],[s*.02,-ht*.68],[-s*.005,-ht*.9]], tp=ribbon(tr,s*.085,s*.025,6), tpp=new Path2D(tp);
  g.fillStyle=rgba(P2,1); g.fill(tpp); g.fillStyle=rgba(BR,.6); g.fill(tpp); g.fillStyle=rgba(K,.18); g.fill(new Path2D(ribbon(tr.map(p=>[p[0]+s*.015,p[1]]),s*.04,s*.012,6)));
  for(let k=0;k<12;k++){ const y0=-ht*(.04+k*.072), x0=-s*.035+((k*7)%5)*s*.004; stroke(g,[[x0,y0],[x0+s*.03,y0-ht*.03],[x0+s*.05,y0-ht*.07]],{w:lw*1.2,k:.6,h:.8,e:.3,tp:1,dry:.5,seed:sd+k}); }
  stroke(g,crPts(tr.map(p=>[p[0]-s*.04,p[1]]),3),{w:lw*2,k:.85,h:.9,e:.4,tp:1,dry:.35,seed:sd+30,prof:'c'}); stroke(g,crPts(tr.map(p=>[p[0]+s*.04,p[1]]),3),{w:lw*2.4,k:.9,h:.9,e:.4,tp:1,dry:.35,seed:sd+31,prof:'c'});
  // arms and their clumps, from the bottom of the crown to the top; the topmost clump crowns the trunk
  const clumps=[]; for(let k=0;k<9;k++){ const u=k/8, y=-ht*(.32+u*.6), sg=k%2?1:-1, reach=s*(.15-u*.07)*(.8+r()*.4), a=[sg*s*.01,y], b=[sg*reach,y-ht*.04-r()*ht*.03];
    stroke(g,[a,v_lerp(a,b,.5).map((v,j)=>v+(j?-ht*.02:0)),b],{w:lw*2.6*(1-u*.5),k:.85,col:BR,h:1,e:.3,tp:1,dry:.3,seed:sd+40+k}); clumps.push([b[0],b[1],s*(.115-u*.045)*(.85+r()*.3),k]); }
  clumps.push([0,-ht*.95,s*.08,9]);
  for(const [cx,cy,rr,k] of clumps){ const bp=blobPath(cx,cy,rr*1.2,rr*.62,sd+k*5,.35); g.fillStyle=rgba(DG,.45); g.fill(bp); wash(g,bp,DG,.55,rr*.12,.5);
    g.strokeStyle=rgba(K,.75); g.lineWidth=lw*.9; g.beginPath(); for(let j=0;j<46;j++){ const a=r()*6.283, q=Math.sqrt(r()), px=cx+Math.cos(a)*q*rr*1.1, py=cy+Math.sin(a)*q*rr*.55; g.moveTo(px-rr*.06,py+rr*.03); g.lineTo(px,py-rr*.03); g.lineTo(px+rr*.06,py+rr*.03); } g.stroke();
    g.fillStyle=rgba([150,170,130],.55); for(let j=0;j<10;j++){ const px=cx+(r()-.5)*rr*1.6, py=cy-rr*.35+(r()-.5)*rr*.3; g.beginPath(); g.ellipse(px,py,rr*.08,rr*.04,0,0,6.283); g.fill(); }
    stroke(g,crPts([[cx-rr*1.15,cy+rr*.1],[cx-rr*.6,cy-rr*.55],[cx+rr*.4,cy-rr*.6],[cx+rr*1.15,cy+rr*.05]],3),{w:lw*1.2,k:.7,h:.8,e:.4,tp:1,dry:.4,seed:sd+60+k,prof:'c'}); } }]; }
// the terrace (台): a raised platform faced with squared stone, its top paved, a step up at the front; seen through the picture's camera.
// Same anchor and spread as before (y = its foot; about 1.3 s wide, its top about .3 s up).
SPRITES.terrace=[1.6,.6,(g,s,o,env)=>{ const C=perspCam(s,o,env), a=s*.62, h=s*.26, D=s*.5, lw=Math.max(.8,s*.006), ST=[156,150,136], r=mulberry(o.seed||6);
  const bbOf=pts=>{ const b=[1e9,1e9,-1e9,-1e9]; for(const q of pts){ b[0]=Math.min(b[0],q[0]); b[1]=Math.min(b[1],q[1]); b[2]=Math.max(b[2],q[0]); b[3]=Math.max(b[3],q[1]); } return b; };
  const lp=pts=>{ const p=new Path2D(); pts.forEach((q,j)=>j?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); p.closePath(); return p; }, face=(pts,col,al)=>{ const p=lp(wob(pts,s*.004,(o.seed||6)+pts.length)); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(col,al); g.fill(p); return p; };
  const sideX=C.vx<-a?-a:C.vx>a?a:null; if(sideX!=null){ const sp=face([C.P(sideX,0,0),C.P(sideX,0,D),C.P(sideX,h,D),C.P(sideX,h,0)],ST,.6,s*.01); g.fillStyle=rgba(K,.18); g.fill(sp); }
  const tp=face([C.P(-a,h,0),C.P(a,h,0),C.P(a,h,D),C.P(-a,h,D)],[190,182,164],.4,s*.012);
  for(let k=0;k<5;k++){ const p=C.P(-a+r()*2*a,h,D*r()); stroke(g,[p,[p[0]+s*(.03+r()*.05),p[1]+s*.004]],{w:lw*.8,k:.35,h:.8,e:.4,tp:1,dry:.5,seed:k+60}); }
  const fr=face([C.P(-a,0,0),C.P(a,0,0),C.P(a,h,0),C.P(-a,h,0)],ST,.5,s*.012);
  // squared stones of uneven size, each laid on in its own tone, the joints dark, the lower courses darker with damp
  g.save(); g.clip(fr); const rows=4; for(let k=0;k<rows;k++){ const Y0=h*k/rows, Y1=h*(k+1)/rows; let X=-a-r()*s*.06;
    while(X<a){ const w=s*(.08+r()*.07), p0=C.P(X+s*.004,Y0+s*.004,0), p1=C.P(X+w-s*.004,Y1-s*.004,0), q=lp(wob([[p0[0],p0[1]],[p1[0],p0[1]],[p1[0],p1[1]],[p0[0],p1[1]]],s*.003,(X*7)|0));
      g.fillStyle=rgba(r()<.5?K:P2,.06+r()*.12+(k===0?.06:0)); g.fill(q); g.strokeStyle=rgba(K,.35+r()*.2); g.lineWidth=lw*.8; g.stroke(q); X+=w; } }
  const dmp=g.createLinearGradient(0,C.P(0,h*.5,0)[1],0,C.P(0,0,0)[1]); dmp.addColorStop(0,rgba(K,0)); dmp.addColorStop(1,rgba(K,.22)); g.fillStyle=dmp; g.fill(fr); g.restore();
  stroke(g,[C.P(-a,h,0),C.P(-a*.3,h,0),C.P(a*.4,h,0),C.P(a,h,0)],{w:lw*2.2,k:.88,h:.9,e:.4,tp:1,dry:.3,seed:3,prof:'c'}); stroke(g,[C.P(-a,0,0),C.P(-a,h,0)],{w:lw*1.6,k:.8,h:.9,e:.4,tp:1,dry:.3,seed:4}); stroke(g,[C.P(a,0,0),C.P(a,h,0)],{w:lw*1.8,k:.85,h:.9,e:.4,tp:1,dry:.3,seed:5});
  stroke(g,[C.P(-a,h,D),C.P(a,h,D)],{w:lw,k:.45,h:.9,e:.4,tp:1,dry:.4,seed:6}); stroke(g,[C.P(-a,0,0),C.P(a,0,0)],{w:lw*1.6,k:.8,h:.9,e:.4,tp:1,dry:.4,seed:7});
  for(let k=0;k<18;k++){ const p=C.P(-a+r()*2*a,h,r()*s*.02), up=r()<.5; if(up) stroke(g,[p,[p[0]+(r()-.5)*s*.02,p[1]-s*(.015+r()*.025)]],{w:lw,k:.7,col:[90,110,74],h:1,e:.1,tp:1.4,seed:k+20}); else { g.fillStyle=rgba(k%3?[70,96,64]:K,.6); g.beginPath(); g.ellipse(p[0],p[1],s*.007,s*.004,0,0,6.283); g.fill(); } }
  for(let k=0;k<14;k++){ const p=C.P(-a+r()*2*a,0,0); stroke(g,[[p[0],p[1]],[p[0]+(r()-.5)*s*.02,p[1]-s*(.02+r()*.03)]],{w:lw,k:.7,col:[90,110,74],h:1,e:.1,tp:1.4,seed:k+40}); } }];
// the boulder: a weathered stone of facets — the top plane in the light, the front in half tone, the side away from the light dark —
// cut with axe-stroke texture, broken contour heavier on the shaded side, moss on the crown, grass at the foot. Same anchor and size.
SPRITES.boulder=[1.5,.7,(g,s,o)=>{ const sd=o.seed||101, r=mulberry(sd), lw=Math.max(1,s*.008), hh=s*(o.hh||.34), ST=[160,156,146];
  const P=wob([[-s*.68,0],[-s*.71,-hh*.3],[-s*.63,-hh*.7],[-s*.46,-hh*.93],[-s*.1,-hh],[s*.28,-hh*.98],[s*.5,-hh*.88],[s*.65,-hh*.52],[s*.71,-hh*.16],[s*.69,0]],s*.008,sd), lp=pts=>{ const p=new Path2D(); pts.forEach((q,j)=>j?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); p.closePath(); return p; };
  const pth=lp(P); pth.bb=[-s*.73,-hh*1.03,s*.73,2]; g.fillStyle=rgba(P2,1); g.fill(pth); wash(g,pth,ST,.55,s*.015,.4);
  // the planes: the top in the light, the face in half tone, the side away from the light dark
  const T=[P[2],P[3],P[4],P[5],P[6],[s*.36,-hh*.74],[-s*.04,-hh*.8],[-s*.4,-hh*.72]], Sd=[P[6],P[7],P[8],P[9],[s*.4,0],[s*.44,-hh*.4],[s*.36,-hh*.74]];
  const tp=lp(T); tp.bb=[-s*.66,-hh*1.02,s*.54,-hh*.66]; g.fillStyle=rgba(P2,.6); g.fill(tp); const sp=lp(Sd); sp.bb=[s*.34,-hh*.9,s*.73,2]; wash(g,sp,K,.3,s*.015,.45);
  g.save(); g.clip(pth); for(let k=0;k<9;k++){ const x=s*(.4+r()*.26), y=-hh*(.15+r()*.6); stroke(g,[[x,y],[x-s*.05,y+hh*.18],[x-s*.06,y+hh*.34]],{w:lw*(3+r()*3),k:.32,h:.6,e:.3,tp:1,dry:.6,seed:sd+k,prof:'c'}); }
  for(let k=0;k<10;k++){ const x=-s*.55+r()*s*.9, y=-hh*(.15+r()*.5); stroke(g,[[x,y],[x-s*.03,y+hh*.16],[x-s*.035,y+hh*.3]],{w:lw*(1+r()),k:.38,h:.8,e:.3,tp:1,dry:.55,seed:sd+20+k,prof:'c'}); }
  stroke(g,[[-s*.4,-hh*.72],[-s*.04,-hh*.8],[s*.36,-hh*.74]],{w:lw*1.1,k:.5,h:.9,e:.4,tp:1,dry:.4,seed:sd+40}); stroke(g,[[s*.36,-hh*.74],[s*.44,-hh*.4],[s*.4,0]],{w:lw*1.2,k:.55,h:.9,e:.4,tp:1,dry:.4,seed:sd+41}); g.restore();
  stroke(g,[...P,P[0]],{w:lw*2,k:.88,h:.9,e:.45,tp:1,dry:.3,seed:sd+30,prof:'c'});
  for(let k=0;k<16;k++){ const x=-s*.42+r()*s*.8, y=-hh*(.86+r()*.12); g.fillStyle=rgba(k%3?[70,96,64]:K,.7); g.beginPath(); g.ellipse(x,y,s*(.006+r()*.006),s*.004,r()*3,0,6.283); g.fill(); }
  for(let k=0;k<12;k++){ const x=-s*.7+r()*s*1.4; stroke(g,[[x,0],[x+(r()-.5)*s*.03,-s*(.04+r()*.05)]],{w:lw,k:.6,col:[100,110,80],h:1,e:.1,tp:1.4,seed:sd+50+k}); } }];
// the stone arch bridge, now with its banks — stone-faced abutments running down from the deck ends into the water, rocks and reeds at
// their feet (not for a ghost bridge; banks:false leaves them out) — and darkened by the night like everything else. Same anchor and size.
SPRITES.bridge=[1.25,.45,(g,s,o)=>{ const night=typeof RTINT!=='undefined'&&RTINT===0, lw=Math.max(.8,s*.006), r=mulberry(o.seed||17), y0=s*.12, ST=[150,148,140];
  if(!o.ghost&&o.banks!==false) for(const sd of [-1,1]){ const e=[sd*s*.5,y0-s*.02], ab=[[e[0],e[1]],[e[0]+sd*s*.04,e[1]-s*.005],[e[0]+sd*s*.16,y0+s*.05],[e[0]+sd*s*.16,y0+s*.09],[e[0]-sd*s*.06,y0+s*.09],[e[0]-sd*s*.06,y0+s*.02]], p=new Path2D(cr(ab.map(q=>[...q,1]),true));
    p.bb=[Math.min(e[0],e[0]+sd*s*.16)-s*.07,e[1]-s*.02,Math.max(e[0],e[0]+sd*s*.16)+s*.07,y0+s*.1]; g.fillStyle=rgba(P2,1); g.fill(p); wash(g,p,ST,.6,s*.008,.4);
    g.save(); g.clip(p); g.strokeStyle=rgba(K,.4); g.lineWidth=lw*.7; g.beginPath(); for(let k=0;k<5;k++){ const y=e[1]+k*s*.022; g.moveTo(e[0]-sd*s*.07,y); g.lineTo(e[0]+sd*s*.18,y+s*.005); for(let x=0;x<4;x++){ const px=e[0]+sd*(x*s*.045+(k%2)*s*.02); g.moveTo(px,y); g.lineTo(px,y+s*.022); } } g.stroke(); g.restore();
    stroke(g,crPts(ab.slice(0,4),2),{w:lw*1.8,k:.85,h:.9,e:.4,tp:1,dry:.3,seed:30+sd,prof:'c'});
    for(let k=0;k<4;k++){ const rx=s*(.02+r()*.02), pa=blobPath(e[0]+sd*s*(.05+k*.04),y0+s*.09,rx,rx*.55,k+40+sd,.3); g.fillStyle=rgba(P2,1); g.fill(pa); g.fillStyle=rgba([120,118,110],.6); g.fill(pa); g.strokeStyle=rgba(K,.7); g.lineWidth=lw; g.stroke(pa); }
    for(let k=0;k<7;k++){ const x=e[0]+sd*s*(.08+r()*.1), h=s*(.04+r()*.05); stroke(g,[[x,y0+s*.085],[x+(r()-.5)*s*.02,y0+s*.085-h]],{w:lw,k:.7,col:[80,96,70],h:1,e:.2,tp:1.3,seed:k+50+sd}); } }
  archBridge(g,0,0,s);
  if(night){ g.save(); g.globalCompositeOperation='source-atop'; g.fillStyle=rgba([26,32,46],.42); g.fillRect(-s,-s,s*2,s*1.5); g.restore(); } }];
// laundry (晾衣): a jacket and a cloth hung out on a cord (from a branch, as the scenes hang it) or, with posts:1, on a bamboo pole between
// two forked sticks; they move with the air; washes and folds in ink. ['laundry',{x,y,n,posts}]: (x,y) = the middle of the cord; n pieces (3)
XACT.laundry=(g,c)=>{ const {o,t,x,y,W,H,i}=c, n=o.n||3, r=mulberry(97+i), lw=Math.max(.7,H*.0018), L=W*.06*n/3+W*.03, wind=.6+(c.L&&c.L.wind||0)*.4;
  if(o.posts) for(const sx of [-1,1]){ const px=x+sx*L*.55; stroke(g,[[px,y+H*.11],[px+sx*H*.004,y-H*.004]],{w:Math.max(1.2,H*.004),k:.85,col:[110,88,60],h:1,e:.3,tp:1,seed:3+sx}); stroke(g,[[px,y+H*.004],[px+sx*H*.01,y-H*.014]],{w:Math.max(1,H*.003),k:.8,col:[110,88,60],h:1,e:.3,tp:1,seed:5+sx}); }
  if(o.posts) stroke(g,[[x-L*.62,y],[x,y+H*.004],[x+L*.62,y]],{w:Math.max(1.2,H*.004),k:.85,col:[150,130,80],h:1,e:.4,tp:1,seed:7}); else stroke(g,[[x-L*.56,y-H*.004],[x,y+H*.01],[x+L*.56,y-H*.002]],{w:Math.max(.7,H*.0016),k:.75,h:1,e:.6,tp:1,seed:7});
  for(let k=0;k<n;k++){ const bx=x-L*.42+L*.84*(n>1?k/(n-1):.5), w=W*.035, h=H*(.06+r()*.02), sw=Math.sin(t*1.5*wind+k*1.3)*w*.18*wind, col=[[60,82,128],[236,230,214],[150,118,96]][k%3], jacket=k%2===0;
    const P=jacket?[[bx-w*.55,y],[bx+w*.55,y],[bx+w*1.05,y+h*.25],[bx+w*.62+sw*.6,y+h*.38],[bx+w*.5+sw,y+h],[bx-w*.5+sw,y+h],[bx-w*.62+sw*.6,y+h*.38],[bx-w*1.05,y+h*.25]]:[[bx-w*.5,y],[bx+w*.5,y],[bx+w*.48+sw,y+h*1.1],[bx+sw*.6,y+h*1.16],[bx-w*.5+sw,y+h*1.08]];
    const p=new Path2D(cr(P,true)); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(col,.62); g.fill(p); g.fillStyle=rgba(K,.12); g.fill(new Path2D(cr([P[0],[bx-w*.1,y],[bx-w*.2+sw,y+h],[P[P.length-1][0]+w*.1,P[P.length-1][1]]],true)));
    stroke(g,crPts([...P,P[0]],2),{w:lw,k:.75,h:.9,e:.4,tp:1,seed:k+11,prof:'c'}); g.strokeStyle=rgba(K,.35); g.lineWidth=lw*.8; g.beginPath(); for(let j=0;j<3;j++){ const fx=bx-w*.3+j*w*.3; g.moveTo(fx,y+h*.15); g.quadraticCurveTo(fx+sw*.3,y+h*.6,fx+sw*.8,y+h*.95); } if(jacket){ g.moveTo(bx-w*.2,y); g.lineTo(bx+w*.05,y+h*.4); } g.stroke(); } };
