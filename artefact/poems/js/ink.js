'use strict';
// Ink engine (wet wash, dry brush, splashed ink) and fine-line (白描) figures.

/* ============ ink engine: wet wash, dry brush, splashed ink ============ */
const P2=[242,239,231], K=[24,23,21], ZHU=[188,50,30];
const HASF=(()=>{ try{ const x=document.createElement('canvas').getContext('2d'); if(!('filter' in x)) return false; x.filter='blur(2px)'; return x.filter==='blur(2px)'; }catch(e){ return false; } })();
// paint something through a gaussian blur; fn(g, fill) must paint with the fill it is given
function soft(g,px,col,fn){
  const m=g.getTransform(), sc=Math.hypot(m.a,m.b)||1; g.save();
  if(px<=.15) fn(g,col);
  else if(HASF){ g.filter=`blur(${(px*sc).toFixed(2)}px)`; fn(g,col); }
  else { const OFF=4e4; g.translate(OFF,0); g.shadowColor=col; g.shadowBlur=px*sc*2; g.shadowOffsetX=-m.a*OFF; g.shadowOffsetY=-m.b*OFF; fn(g,'#000'); }
  g.restore();
}
function softImg(g,px,c,x,y,a=1){ const m=g.getTransform(), sc=Math.hypot(m.a,m.b)||1; g.save(); g.globalAlpha=a; if(HASF&&px>.15) g.filter=`blur(${(px*sc).toFixed(2)}px)`; g.drawImage(c,x,y,c.cw,c.ch); g.restore(); }
// draw a prerendered piece into a layer, then free its pixels right away
function place(g,p){ put(g,p.c,p.x,p.y); p.c.width=p.c.height=1; }
// a downsampled (optionally blurred) copy of a layer: cheap softness, drawn back at full size with put()
function shrink(c,f,px=0){ const s=document.createElement('canvas'); s.width=Math.max(1,Math.ceil(c.width/f)); s.height=Math.max(1,Math.ceil(c.height/f));
  const x=s.getContext('2d'); x.imageSmoothingQuality='high'; if(HASF&&px>.15) x.filter=`blur(${(px*LS/f).toFixed(2)}px)`; x.drawImage(c,0,0,s.width,s.height); s.cw=c.cw; s.ch=c.ch; return s; }
function bz(x0,y0,x1,y1,x2,y2,x3,y3,n){ const p=[]; for(let i=0;i<=n;i++){ const t=i/n, m=1-t, a=m*m*m, b=3*m*m*t, c=3*m*t*t, d=t*t*t; p.push([a*x0+b*x1+c*x2+d*x3, a*y0+b*y1+c*y2+d*y3]); } return p; }
function chain(c,n=10){ let p=[]; for(let i=0;i+7<c.length;i+=6){ const s=bz(c[i],c[i+1],c[i+2],c[i+3],c[i+4],c[i+5],c[i+6],c[i+7],n); p=p.concat(i?s.slice(1):s); } return p; }
function resample(P,step){ const out=[P[0].slice()]; let carry=0;
  for(let i=1;i<P.length;i++){ const a=P[i-1], b=P[i], d=Math.hypot(b[0]-a[0],b[1]-a[1]); let s=step-carry;
    while(s<=d){ const t=s/d; out.push([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]); s+=step; } carry=d-(s-step); }
  out.push(P[P.length-1].slice()); return out; }

// one brush stroke along a polyline: pressed head, tapering tail, optional dry-brush streaks (飛白)
function stroke(g,P,o){
  const n=P.length; if(n<2) return;
  const w=o.w, col=o.col||K, k=o.k??.9, h=o.h??.5, e=o.e??.06, tp=o.tp??1.6, jit=o.jit??.12, sd=o.seed||1;
  const L=new Float32Array(n); for(let i=1;i<n;i++) L[i]=L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
  const tot=L[n-1]||1, NX=new Float32Array(n), NY=new Float32Array(n), HW=new Float32Array(n), path=new Path2D();
  for(let i=0;i<n;i++){
    const a=P[i?i-1:0], b=P[i<n-1?i+1:n-1]; let dx=b[0]-a[0], dy=b[1]-a[1]; const d=Math.hypot(dx,dy)||1; dx/=d; dy/=d;
    const u=L[i]/tot, pr=o.prof==='c'?(u<.07?1.3-.3*u/.07:1)*(u>.78?Math.max(.1,1-(u-.78)/.22*.9):1)*(.62+.6*Math.abs(Math.sin(Math.atan2(dy,dx)-.75)))*(.8+.2*Math.sin(u*6.1+sd*2.3)+.1*Math.sin(u*15+sd)):o.prof==='l'?e+(1-e)*Math.pow(Math.sin(Math.PI*u),.55):o.prof==='i'?(u<.06?.55+.45*u/.06:u>.94?.55+.45*(1-u)/.06:1)*(.92+.08*Math.sin(u*9+sd)):u<.12 ? h+(1-h)*Math.sin(u/.12*1.5708) : 1-(1-e)*Math.pow((u-.12)/.88,tp);
    const hw=w*.5*pr*(1+jit*(Math.sin(u*19+sd)*.6+Math.sin(u*47+sd*1.7)*.4));
    NX[i]=-dy; NY[i]=dx; HW[i]=hw;
    const x=P[i][0]-dy*hw, y=P[i][1]+dx*hw; i?path.lineTo(x,y):path.moveTo(x,y);
  }
  for(let i=n-1;i>=0;i--) path.lineTo(P[i][0]-NX[i]*HW[i], P[i][1]-NY[i]*HW[i]);
  path.closePath();
  const kk=o.dry ? k*(1-o.dry*.8) : k;
  if(o.blur) soft(g,o.blur,rgba(col,kk),(x,f)=>{ x.fillStyle=f; x.fill(path); }); else { g.fillStyle=rgba(col,kk); g.fill(path); }
  if(o.dry){
    const N=Math.max(3,Math.min(9,Math.round(w/1.7))), r=mulberry(sd*31+7);
    g.lineCap='round'; g.lineWidth=Math.max(.5,w/N*1.2);
    for(let j=0;j<N;j++){
      const off=((j+.5)/N*2-1), ph=r()*50, fr=2+r()*5, thr=o.dry*(.2+r()*.3);
      g.strokeStyle=rgba(col,k*(.5+r()*.5)); g.beginPath(); let on=false;
      for(let i=0;i<n;i++){
        const u=L[i]/tot, v=.5+.3*Math.sin(u*fr*6.283+ph)+.2*Math.sin(u*fr*19.5+ph*2.3);
        const x=P[i][0]+NX[i]*HW[i]*off, y=P[i][1]+NY[i]*HW[i]*off;
        if(v>thr+o.dry*.7*u){ on?g.lineTo(x,y):g.moveTo(x,y); on=true; } else on=false;
      }
      g.stroke();
    }
  }
}
function blobPath(x,y,rx,ry,seed,rough=.25,rot=0){
  const r=mulberry(seed), p=new Path2D(), N=30, a0=r()*6, a1=r()*6, a2=r()*6, cs=Math.cos(rot), sn=Math.sin(rot), bb=[1e9,1e9,-1e9,-1e9];
  for(let i=0;i<=N;i++){ const a=i/N*6.2832, m=1+rough*(Math.sin(a*2+a0)*.5+Math.sin(a*3+a1)*.3+Math.sin(a*5+a2)*.2), px=Math.cos(a)*rx*m, py=Math.sin(a)*ry*m;
    const X=x+px*cs-py*sn, Y=y+px*sn+py*cs; i?p.lineTo(X,Y):p.moveTo(X,Y); if(X<bb[0]) bb[0]=X; if(Y<bb[1]) bb[1]=Y; if(X>bb[2]) bb[2]=X; if(Y>bb[3]) bb[3]=Y; }
  p.closePath(); p.bb=bb; return p;
}
// wet wash: soft body with the darker rim ink leaves where it dries
function wash(g,path,col,a,blur,edge=.5){
  const bb=path.bb;
  if(bb&&blur>.15){ // blur inside a small canvas around the shape, so the filter never touches the whole layer
    const m=blur*2.6+2, x0=bb[0]-m, y0=bb[1]-m, bw=bb[2]-bb[0]+2*m, bh=bb[3]-bb[1]+2*m, sc=Math.hypot(g.getTransform().a,g.getTransform().b)||1, f=Math.max(1,Math.min(4,blur*sc/4)), k=sc/f;
    const cv=document.createElement('canvas'); cv.width=Math.max(1,Math.ceil(bw*k)); cv.height=Math.max(1,Math.ceil(bh*k)); const x=cv.getContext('2d'); x.setTransform(k,0,0,k,-x0*k,-y0*k);
    soft(x,blur,rgba(col,a),(y,fc)=>{ y.fillStyle=fc; y.fill(path); });
    if(edge>0) soft(x,blur*.3+.3,rgba(col,a*edge),(y,fc)=>{ y.strokeStyle=fc; y.lineWidth=1.3; y.stroke(path); });
    g.drawImage(cv,x0,y0,bw,bh); cv.width=cv.height=1; return; }
  soft(g,blur,rgba(col,a),(x,f)=>{ x.fillStyle=f; x.fill(path); });
  if(edge>0) soft(g,blur*.3+.3,rgba(col,a*edge),(x,f)=>{ x.strokeStyle=f; x.lineWidth=1.3; x.stroke(path); });
}
function specks(g,x,y,rad,n,seed,a=.7){ const r=mulberry(seed);
  for(let k=0;k<n;k++){ const an=r()*6.283, d=rad*Math.pow(r(),.6), s=.5+Math.pow(r(),4)*rad*.07;
    g.beginPath(); g.ellipse(x+Math.cos(an)*d,y+Math.sin(an)*d,s,s*(.6+r()*.5),r()*3,0,6.283); g.fillStyle=rgba(K,a*(.35+r()*.65)); g.fill(); } }
function vline(x,y,len,bend,n=9){ return bz(x,y,x+bend*.3,y+len*.33,x+bend*.8,y+len*.66,x+bend,y+len,n); }

// a karst pillar: splashed crown, vertical texture strokes, light streaks, broken dry contour, foot fading into mist
function pillar(o){
  const r=mulberry(o.seed), n1=noise1(o.seed), n2=noise1(o.seed+9);
  const Hh=o.by-o.ty, w=o.w, D=o.dark??1, S=36, tex=o.tex??.5;
  const mx=w*.45, my=w*.32, cw=w+mx*2, ch=Hh+my, [c,g]=mk(cw,ch);
  const ox=cw/2, oy=my, lean=(o.lean||0)*w, Ls=[], Rs=[];
  for(let i=0;i<=S;i++){
    const f=i/S, y=oy+f*Hh, hw=w*.5*lerp(o.top??.7,1,Math.pow(f,.8)), cx=ox+lean*(1-f)*(1-f);
    Ls.push([cx-hw+(fbm(n1,f*5,3)-.5)*w*.4, y]); Rs.push([cx+hw+(fbm(n2,f*5+3,3)-.5)*w*.4, y]);
  }
  const crown=[], CN=8;
  for(let i=0;i<=CN;i++){ const f=i/CN; crown.push([lerp(Ls[0][0],Rs[0][0],f), oy-Math.sin(f*Math.PI)*w*(o.dome??.16)*(.45+r()*1.1)]); }
  const path=new Path2D(); crown.forEach((p,i)=>i?path.lineTo(p[0],p[1]):path.moveTo(p[0],p[1]));
  for(const p of Rs) path.lineTo(p[0],p[1]); for(let i=S;i>=0;i--) path.lineTo(Ls[i][0],Ls[i][1]); path.closePath();
  const at=f=>Math.min(S,Math.max(0,Math.round(f*S))), side=o.side??(r()<.5?-1:1);
  const [tc,tg]=mk(cw,ch); tg.save(); tg.clip(path);
  for(let k=0;k<9;k++){ const f=Math.pow(r(),1.5)*.75, i=at(f), xf=side<0?Math.pow(r(),1.4)*.7:1-Math.pow(r(),1.4)*.7;
    wash(tg,blobPath(lerp(Ls[i][0],Rs[i][0],xf),oy+f*Hh+Hh*.12,w*(.06+r()*.12),Hh*(.12+r()*.2),(r()*1e6)|0,.2),K,(.1+r()*.16)*D,w*.05,.25); }
  for(let k=0;k<5;k++){ const f=Math.pow(r(),1.8)*.4, i=at(f), x=lerp(Ls[i][0],Rs[i][0],side<0?r()*.5:.5+r()*.5);
    wash(tg,blobPath(x,oy+f*Hh,w*(.12+r()*.2),Hh*(.04+r()*.1),(r()*1e6)|0,.35),K,(.2+r()*.25)*D,w*.035,.45); }
  const cnt=Math.round(w*Hh/220*tex);
  for(let k=0;k<cnt;k++){
    const f=Math.pow(r(),1.25), i=at(f);
    let xf=r(); xf=side<0?Math.pow(xf,1.7):1-Math.pow(xf,1.7); if(r()<.3) xf=r()<.5?r()*.15:1-r()*.15;
    const x=lerp(Ls[i][0],Rs[i][0],xf), y=oy+f*Hh-w*.05, len=Hh*(.03+Math.pow(r(),2.2)*.28), ww=.8+Math.pow(r(),2)*w*.06;
    const shade=1-Math.abs(xf-(side<0?0:1)), a=D*(.08+r()*.32+shade*.25)*(1-f*.55);
    stroke(tg,vline(x,y,len,(r()-.5)*w*.06),{w:ww,k:a,h:.2,e:.04,tp:1.1,dry:r()<.7?.5+r()*.4:0,seed:k+o.seed});
  }
  tg.restore();
  g.save(); g.clip(path); g.fillStyle=rgba(K,.05*D); g.fill(path);
  const sm=shrink(tc,3,2.4); g.globalAlpha=.75; put(g,sm); g.globalAlpha=.55; g.drawImage(tc,0,0,cw,ch); g.globalAlpha=1; sm.width=sm.height=tc.width=tc.height=1;
  g.globalCompositeOperation='destination-out';
  for(let k=0;k<Math.round(w/16);k++){ const f=r()*.7, i=at(f), x=lerp(Ls[i][0],Rs[i][0],.2+r()*.6), len=Hh*(.1+r()*.35);
    stroke(g,vline(x,oy+f*Hh,len,(r()-.5)*6),{w:1.5+r()*w*.04,k:.25+r()*.4,h:.6,e:.1,dry:.5,seed:k*7+o.seed}); }
  g.globalCompositeOperation='source-over';
  g.restore();
  const edge=(pts,a,wd,sd)=>{ let i=0; while(i<pts.length-1){ const m=3+Math.floor(r()*6), seg=pts.slice(i,i+m+1);
    if(seg.length>1&&r()>.15) stroke(g,resample(seg,4),{w:wd*(.6+r()*.8),k:a*(.6+r()*.4),h:.7,e:.3,tp:1,dry:.45,seed:sd+i}); i+=m; } };
  const ew=Math.max(1.4,w*.02);
  edge(Ls.slice(0,Math.round(S*.75)),D*(side<0?.75:.4),ew,1);
  edge(Rs.slice(0,Math.round(S*.75)),D*(side>0?.75:.4),ew,2);
  edge(crown,D*.8,ew*1.15,3);
  g.globalCompositeOperation='destination-in';
  const fd=g.createLinearGradient(0,oy+Hh*(1-(o.fade??.4)),0,oy+Hh); fd.addColorStop(0,'#000'); fd.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=fd; g.fillRect(0,0,cw,ch); g.globalCompositeOperation='source-over';
  for(let k=0;k<w*.16;k++){ const p=crown[1+Math.floor(r()*(CN-1))];
    g.beginPath(); g.ellipse(p[0]+(r()-.5)*w*.14,p[1]+r()*w*.05,1+r()*2,.8+r()*1.2,r()*3,0,6.283); g.fillStyle=rgba(K,(.5+r()*.45)*D); g.fill(); }
  const dx=o.x-ox, dy=o.ty-oy, tw=p=>[p[0]+dx,p[1]+dy];
  return {c,x:dx,y:dy,crown:crown.map(tw),L:Ls.map(tw),R:Rs.map(tw)};
}
// pine with flat layered needle pads, like the ones clinging to cliff tops
function pad(g,x,y,rx,ry,r,dark){
  wash(g,blobPath(x,y+ry*.15,rx,ry*.85,(r()*1e6)|0,.3),K,.15*dark,Math.max(.8,rx*.07),.3);
  const nd=Math.round(rx*1.5);
  for(let k=0;k<nd;k++){ const a=r()*6.283, d=Math.sqrt(r()), px=x+Math.cos(a)*rx*d, py=y+Math.sin(a)*ry*d*.9-ry*.2*(1-d);
    g.beginPath(); g.ellipse(px,py,rx*(.035+r()*.05),ry*(.07+r()*.08),(r()-.5)*.7,0,6.283); g.fillStyle=rgba(K,(.3+r()*.55)*dark*(py<y?1:.6)); g.fill(); }
  g.lineWidth=.7; g.strokeStyle=rgba(K,.5*dark); g.beginPath();
  for(let k=0;k<rx*.45;k++){ const px=x+(r()*2-1)*rx*.85, py=y-ry*(.15+r()*.5);
    for(let j=0;j<5;j++){ const a=-Math.PI*(.12+j*.19); g.moveTo(px,py); g.lineTo(px+Math.cos(a)*ry*.75,py+Math.sin(a)*ry*.5); } }
  g.stroke();
}
function inkPine(g,x,y,s,seed,lean=0,dark=1){
  const r=mulberry(seed), tx=x+lean*s*.55+(r()-.5)*s*.1, ty=y-s*.72;
  const trunk=bz(x,y,x+(r()-.5)*s*.25,y-s*.3,tx-lean*s*.25,y-s*.55,tx,ty,16);
  stroke(g,trunk,{w:s*.065,k:.85*dark,h:1,e:.35,tp:1,dry:.35,seed});
  const nb=3+Math.floor(r()*3), pads=[];
  for(let i=0;i<nb;i++){
    const f=.4+.55*i/Math.max(1,nb-1), p=trunk[Math.min(16,Math.round(f*16))], side=(i%2?1:-1)*(r()<.2?-1:1), len=s*(.22+r()*.25)*(1.15-f*.4);
    const ex=p[0]+side*len, ey=p[1]-s*(.02+r()*.08);
    stroke(g,bz(p[0],p[1],p[0]+side*len*.4,p[1]-s*.1,ex-side*len*.2,ey+s*.04,ex,ey,10),{w:s*.022,k:.8*dark,h:1,e:.3,dry:.3,seed:seed+i});
    pads.push([ex,ey,len*.7]);
  }
  pads.push([tx,ty,s*.26]);
  for(const [px,py,pr] of pads) pad(g,px,py-pr*.1,pr,pr*.32,r,dark);
}
function inkRock(g,x,y,w,h,seed,dark=1){
  const r=mulberry(seed), pts=[], N=14;
  for(let i=0;i<=N;i++){ const f=i/N, a=Math.PI*(1-f), rr=1+(r()-.5)*.3; pts.push([x+Math.cos(a)*w*.5*rr, y-Math.sin(a)*h*rr*(.8+.35*Math.sin(f*3+seed))]); }
  const path=new Path2D(); path.moveTo(pts[0][0],y); pts.forEach(p=>path.lineTo(p[0],p[1])); path.lineTo(pts[N][0],y); path.closePath();
  g.save(); g.clip(path);
  g.fillStyle=rgba(K,.07*dark); g.fill(path);
  wash(g,blobPath(x+w*.18,y-h*.35,w*.3,h*.45,seed+3,.4),K,.14*dark,w*.05,.3);
  for(let k=0;k<w*.3;k++){ const fx=.3+r()*.7, px=x-w*.5+fx*w, py=y-h*r(), L=h*(.12+r()*.3);
    stroke(g,bz(px,py,px-L*.1,py+L*.3,px-L*.25,py+L*.6,px-L*.35,py+L,8),{w:1.5+r()*w*.045,k:(.12+r()*.4)*dark*fx,h:1,e:.2,dry:.6,seed:k+seed}); }
  g.restore();
  const cont=resample(pts,4);
  stroke(g,cont.slice(0,Math.round(cont.length*.55)),{w:Math.max(1.6,w*.028),k:.8*dark,h:.6,e:.4,tp:1,dry:.4,seed});
  stroke(g,cont.slice(Math.round(cont.length*.5)),{w:Math.max(1.4,w*.024),k:.7*dark,h:.8,e:.2,tp:1,dry:.5,seed:seed+1});
  for(let k=0;k<w*.12;k++){ const p=pts[2+Math.floor(r()*(N-4))]; g.beginPath(); g.ellipse(p[0]+(r()-.5)*6,p[1]+r()*3,1+r()*1.8,.8+r(),r()*3,0,6.283); g.fillStyle=rgba(K,.75*dark); g.fill(); }
  return pts;
}
let mistSpr=null;
function mist2(g,W,y,h,a,shift,n=7){
  h*=2.2; a*=.7;
  const gr=g.createLinearGradient(0,y-h/2,0,y+h/2); gr.addColorStop(0,rgba(P2,0)); gr.addColorStop(.3,rgba(P2,a*.2)); gr.addColorStop(.5,rgba(P2,a*.42)); gr.addColorStop(.7,rgba(P2,a*.2)); gr.addColorStop(1,rgba(P2,0));
  g.fillStyle=gr; g.fillRect(0,y-h/2,W,h);
  if(!mistSpr){ mistSpr=document.createElement('canvas'); mistSpr.width=256; mistSpr.height=96; const m=mistSpr.getContext('2d'), r=mulberry(5);
    for(let k=0;k<18;k++){ const rr=14+r()*18, x=rr+12+r()*(232-rr*2), yy=48+(r()-.5)*14, q=m.createRadialGradient(x,yy,0,x,yy,rr); q.addColorStop(0,rgba(P2,.5)); q.addColorStop(1,rgba(P2,0)); m.fillStyle=q; m.fillRect(0,0,256,96); } }
  g.save(); g.globalAlpha=Math.min(1,a*1.5);
  for(let k=0;k<n;k++){ const f=(((k/n+shift)%1)+1)%1*1.5-.25, sw=W*(.4+.25*Math.abs(Math.sin(k*1.7))), sh=h*(.55+.3*Math.abs(Math.cos(k*2.1))); g.drawImage(mistSpr,f*W-sw/2,y-sh/2+Math.sin(k*2.3)*h*.16,sw,sh); }
  g.restore();
}
function bird(g,x,y,s,ph,dir=1,a=.85){
  const f=Math.sin(ph); g.save(); g.translate(x,y); g.scale(dir,1); g.fillStyle=rgba(K,a);
  for(const sd of [-1,1]){ const tx=sd*s, ty=-f*s*.55-s*.1, cx=sd*s*.45, cy=-f*s*.35-s*.28;
    g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(cx,cy,tx,ty); g.quadraticCurveTo(cx*1.05,cy+s*.2,0,s*.09); g.closePath(); g.fill(); }
  g.beginPath(); g.ellipse(s*.06,s*.02,s*.17,s*.06,-.1,0,6.283); g.fill(); g.restore();
}
function cloudSprite(s,seed){
  const [c,g]=mk(s*2.6,s*1.2), r=mulberry(seed), cx=s*1.3, cy=s*.62;
  wash(g,blobPath(cx,cy+s*.06,s*.95,s*.26,seed,.25),K,.06,s*.06,.25);
  const nc=3+Math.floor(r()*3);
  for(let i=0;i<nc;i++){ const f=i/(nc-1), x=cx+(f-.5)*s*1.45, y=cy-s*.06-Math.sin(f*Math.PI)*s*.16, R=s*(.15+r()*.12), dir=i%2?1:-1, pts=[];
    for(let j=0;j<=36;j++){ const u=j/36, a=Math.PI*(.15+u*2.3), rr=R*(1-u*.8); pts.push([x+Math.cos(a)*rr*dir,y+Math.sin(a)*rr*.82]); }
    stroke(g,pts,{w:Math.max(1.2,s*.022),k:.5,h:.9,e:.25,tp:1.2,seed:seed+i}); }
  stroke(g,bz(cx-s*1.05,cy+s*.1,cx-s*.4,cy+s*.32,cx+s*.4,cy+s*.3,cx+s*1.1,cy+s*.06,30),{w:Math.max(1.2,s*.02),k:.42,h:.4,e:.1,dry:.3,seed:seed+9});
  stroke(g,bz(cx+s*1.1,cy+s*.06,cx+s*1.2,cy+s*.02,cx+s*1.25,cy-s*.04,cx+s*1.28,cy-s*.12,10),{w:Math.max(1,s*.016),k:.35,h:.8,e:.1,seed:seed+11});
  return c;
}

/* ============ figures in fine line (白描) and wet brush ============ */
// a flowing centreline: integrates a heading that bends and ripples along its length
function flow(x,y,a0,len,curl,amp,freq,sp,t,ph,n=36,upto=1){
  const P=[[x,y]], st=len/n; let a=a0;
  for(let i=1;i<=n*upto;i++){ const u=i/n; a=a0+curl*u+amp*Math.sin(u*freq*6.283-t*sp+ph)*u; x+=Math.cos(a)*st; y+=Math.sin(a)*st; P.push([x,y]); }
  return P;
}
// a twisting ribbon band: pale fill, fine ink edges
function band(g,P,w,t,ph,fa,ea,lw,col=K){
  const n=P.length; if(n<2) return; const Lf=[], Rt=[];
  for(let i=0;i<n;i++){ const a=P[i?i-1:0], b=P[i<n-1?i+1:n-1]; let dx=b[0]-a[0], dy=b[1]-a[1]; const d=Math.hypot(dx,dy)||1; dx/=d; dy/=d;
    const u=i/(n-1), hw=w*.5*(.15+.85*Math.abs(Math.cos(u*3.4-t*.9+ph)))*(1-u*.45);
    Lf.push([P[i][0]-dy*hw,P[i][1]+dx*hw]); Rt.push([P[i][0]+dy*hw,P[i][1]-dx*hw]); }
  g.beginPath(); Lf.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); for(let i=n-1;i>=0;i--) g.lineTo(Rt[i][0],Rt[i][1]); g.closePath();
  g.fillStyle=rgba(col,fa); g.fill();
  g.lineWidth=lw; g.strokeStyle=rgba(K,ea); g.lineCap='round'; g.lineJoin='round';
  g.beginPath(); Lf.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke();
  g.beginPath(); Rt.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke();
}
// a wing seen from the side: arm swings with the flap, feathers fan from its trailing edge
function wing(g,sx,sy,len,f,col,k,nf,fw,ink=.55){
  const tx=sx-len*.42, ty=sy-f*len*.95, ex=lerp(sx,tx,.5)+len*.08, ey=lerp(sy,ty,.5)-len*.06*Math.sign(f||1);
  const arm=bz(sx,sy,ex,ey,ex,ey,tx,ty,10), aa=Math.atan2(ty-sy,tx-sx);
  let nt=aa+Math.PI/2; if(Math.cos(nt)>0) nt=aa-Math.PI/2;
  for(let j=0;j<nf;j++){ const u=.25+.75*j/(nf-1), p=arm[Math.round(u*10)], fl=len*(.35+.5*u), fa=lerp(nt,aa,u*u*.85);
    const q=[[p[0],p[1]],[p[0]+Math.cos(fa)*fl*.5,p[1]+Math.sin(fa)*fl*.5],[p[0]+Math.cos(fa+.08)*fl,p[1]+Math.sin(fa+.08)*fl]];
    const pts=bz(q[0][0],q[0][1],q[1][0],q[1][1],q[1][0],q[1][1],q[2][0],q[2][1],8);
    stroke(g,pts,{w:fw*(.7+.4*u),k:k*(.75+.25*u),col,h:.45,e:.02,tp:1.1,jit:.05,seed:j+3});
    stroke(g,pts,{w:fw*.07,k:ink*.6,h:.5,e:.05,tp:1,jit:0,seed:j+9});
  }
  stroke(g,arm,{w:fw*1.3,k:Math.min(1,k*1.1),col,h:1,e:.4,tp:1,seed:2});
}

// standing immortal maiden, unit height, facing left; strokes in drawing order (brow last)
const MAID=[
 {c:[-.040,-.906,-.030,-.925,.005,-.930,.030,-.912, .050,-.895,.050,-.855,.035,-.830, .028,-.818,.018,-.812,.010,-.805],w:.006,up:1},
 {c:[-.040,-.906,-.050,-.895,-.053,-.882,-.051,-.872, -.055,-.862,-.063,-.853,-.065,-.847, -.062,-.842,-.058,-.842,-.055,-.840, -.058,-.836,-.057,-.832,-.052,-.829, -.056,-.826,-.055,-.821,-.051,-.818, -.053,-.812,-.050,-.804,-.042,-.801, -.030,-.798,-.012,-.805,.002,-.815],w:.0034,up:1},
 {c:[-.040,-.904,-.030,-.896,-.018,-.888,-.012,-.878, -.006,-.866,-.004,-.850,-.008,-.832],w:.003,up:1},
 {c:[-.034,-.802,-.031,-.790,-.029,-.776,-.031,-.762],w:.0034,up:1},
 {c:[.012,-.818,.015,-.800,.016,-.785,.022,-.768],w:.0034,up:1},
 {c:[-.031,-.764,-.020,-.745,-.010,-.725,.004,-.700],w:.004,up:1},
 {c:[.020,-.768,.012,-.750,-.002,-.730,-.018,-.705],w:.004,up:1},
 {c:[.022,-.768,.058,-.752,.076,-.705,.075,-.620],w:.006,up:1},
 {c:[-.031,-.762,-.095,-.735,-.135,-.620,-.148,-.500, -.155,-.440,-.160,-.380,-.132,-.338],w:.006,up:1},
 {c:[-.132,-.338,-.100,-.326,-.060,-.342,-.030,-.358],w:.005,up:1},
 {c:[-.030,-.358,-.030,-.450,-.020,-.550,.004,-.600],w:.005,up:1},
 {c:[-.075,-.690,-.098,-.610,-.108,-.510,-.106,-.400],w:.0034,up:1},
 {c:[-.050,-.640,-.066,-.560,-.068,-.460,-.060,-.375],w:.0034,up:1},
 {c:[-.028,-.565,.000,-.572,.040,-.580,.074,-.585],w:.005,up:1},
 {c:[.075,-.620,.070,-.450,.090,-.200,.130,.000],w:.006},
 {c:[-.060,-.355,-.070,-.250,-.085,-.100,-.100,.000],w:.006},
 {c:[.130,.000,.070,.014,-.020,.014,-.100,.000, -.128,-.004,-.140,-.020,-.118,-.030],w:.005},
 {c:[-.020,-.335,-.030,-.200,-.040,-.100,-.050,-.008],w:.0034},
 {c:[.030,-.500,.030,-.300,.050,-.150,.060,-.006],w:.0034},
 {c:[.058,-.450,.068,-.300,.088,-.150,.100,-.004],w:.0034},
 {c:[-.112,.002,-.122,-.004,-.130,.000,-.124,.008],w:.004},
 {c:[.005,-.925,-.030,-.960,-.020,-1.000,.010,-.995, .035,-.990,.030,-.950,.020,-.925],w:.005,up:1},
 {c:[.020,-.925,.045,-.955,.070,-.975,.075,-.955, .080,-.935,.060,-.920,.035,-.912],w:.005,up:1},
 {c:[-.012,-.945,.010,-.952,.040,-.960,.062,-.968],w:.004,up:1},
 {c:[-.041,-.861,-.037,-.8645,-.031,-.8645,-.026,-.860],w:.0028,up:1},
 {c:[-.048,-.8745,-.042,-.8795,-.031,-.8795,-.020,-.8735],w:.0024,up:1}
];
const MAIDP=MAID.map(s=>{ const p=chain(s.c,8); let L=0; for(let i=1;i<p.length;i++) L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]); return {up:!!s.up,w:s.w,p,L}; });
const MAID_T=(()=>{ let t=0; return MAIDP.map(s=>{ const a=t; t+=.06+s.L*1.6; return [a,t]; }); })();
const MAID_TOT=MAID_T[MAID_T.length-1][1];
const pathOf=c=>{ const p=chain(c,8), q=new Path2D(); p.forEach((v,i)=>i?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1])); q.closePath(); return q; };
const ROBE=pathOf([-.031,-.762,-.095,-.735,-.135,-.620,-.148,-.500, -.155,-.440,-.160,-.380,-.132,-.338, -.100,-.326,-.060,-.342,-.040,-.352, -.060,-.300,-.085,-.100,-.100,.000, -.020,.014,.070,.014,.130,.000, .090,-.200,.070,-.450,.075,-.620, .076,-.705,.058,-.752,.022,-.768, .000,-.766,-.020,-.764,-.031,-.762]);
const SLEEVE=pathOf([-.031,-.762,-.095,-.735,-.135,-.620,-.148,-.500, -.155,-.440,-.160,-.380,-.132,-.338, -.100,-.326,-.060,-.342,-.030,-.358, -.030,-.450,-.020,-.550,.004,-.600, -.005,-.680,-.020,-.740,-.031,-.762]);
const HAIR=pathOf([-.040,-.906,-.030,-.925,.005,-.930,.030,-.912, .050,-.895,.050,-.855,.035,-.830, .028,-.818,.018,-.812,.010,-.805, .000,-.815,-.006,-.825,-.008,-.832, -.004,-.850,-.006,-.866,-.012,-.878, -.018,-.888,-.030,-.896,-.040,-.906]);
const BUN=pathOf([.005,-.925,-.030,-.960,-.020,-1.000,.010,-.995, .035,-.990,.030,-.950,.020,-.925, .045,-.955,.070,-.975,.075,-.955, .080,-.935,.060,-.920,.035,-.912, .025,-.915,.012,-.920,.005,-.925]);
// o: rev (0..1 lines drawn), wash (0..1), t, dir (1 faces left), up (upper body only), wind (ribbons stream back)
function maiden(g,x,y,h,o){
  const t=o.t||0, rv=o.rev??1, tr=rv*MAID_TOT, wa=o.wash??1, wind=o.wind||0;
  g.save(); g.translate(x,y); g.scale(h*(o.dir||1),h); g.lineCap='round'; g.lineJoin='round';
  const rib=(k)=>{ const sp=lerp(1.5,3.2,wind), lw=.0032, up=clamp((rv-.8)/.2), R=[
      [.060,-.730,lerp(-1.25,-.25,wind),lerp(.55,.95,wind),lerp(1.7,.3,wind),.45,1.3,0],
      [-.140,-.345,lerp(1.62,.25,wind),lerp(.5,1.0,wind),lerp(-1.5,.2,wind),.45,1.1,2],
      [.070,-.560,lerp(.9,.1,wind),lerp(.42,.8,wind),lerp(-1.3,.25,wind),.4,1.4,4]][k];
    if(up<=0) return; band(g,flow(R[0],R[1],R[2],R[3],R[4],R[5],R[6],sp,t,R[7],36,up),.024,t,R[7],.1*Math.max(wa,.4),.75,lw); };
  rib(0); if(!o.up) rib(2);
  if(wa>0){ g.save(); if(o.up){ g.beginPath(); g.rect(-1,-1.2,2,.74); g.clip(); }
    g.fillStyle=rgba(P2,.93*wa); g.fill(ROBE); g.fillStyle=rgba(K,.07*wa); g.fill(ROBE); g.restore();
    g.fillStyle=rgba(K,.09*wa); g.fill(SLEEVE);
    g.fillStyle=rgba(K,.82*wa); g.fill(HAIR); g.fill(BUN);
    g.fillStyle=rgba(ZHU,.5*wa); g.beginPath(); g.ellipse(-.0535,-.8265,.0035,.0022,0,0,6.283); g.fill();
    const ck=g.createRadialGradient(-.036,-.836,0,-.036,-.836,.016); ck.addColorStop(0,rgba(ZHU,.16*wa)); ck.addColorStop(1,rgba(ZHU,0)); g.fillStyle=ck; g.fillRect(-.06,-.86,.05,.05); }
  for(let i=0;i<MAIDP.length;i++){ const s=MAIDP[i]; if(o.up&&!s.up) continue; const [a,b]=MAID_T[i]; if(tr<=a) continue;
    const f=clamp((tr-a)/(b-a)), P=f<1?s.p.slice(0,Math.max(2,Math.ceil(f*s.p.length))):s.p;
    stroke(g,P,{w:s.w,k:.88,h:.35,e:.3,tp:1.2,jit:.05,seed:i+1}); }
  if(rv>=1){ const th=Math.sin(t*2.1)*.3, bx=.062+Math.sin(th)*.03, by=-.968+Math.cos(th)*.03;
    g.strokeStyle=rgba(K,.7); g.lineWidth=.0022; g.beginPath(); g.moveTo(.062,-.968); g.lineTo(bx,by); g.stroke();
    g.fillStyle=rgba(K,.8); g.beginPath(); g.arc(bx,by,.0045,0,6.283); g.fill(); g.beginPath(); g.arc(lerp(.062,bx,.5),lerp(-.968,by,.5),.003,0,6.283); g.fill(); }
  rib(1);
  g.restore();
}

// red phoenix (丹鳳) in flight, facing right; o.rider(g) draws whoever sits on its back
function phoenix(g,x,y,s,o){
  const t=o.t, f=Math.sin(o.ph); g.save(); g.translate(x,y); g.scale(s*(o.dir||1),s); g.lineCap='round'; g.lineJoin='round';
  wing(g,.06,-.2,.95,f*.95+.1,ZHU,.45,8,.075,.35);
  const tails=[[2.3,-.32,0],[2.9,-.14,1],[3.4,.02,2],[2.8,.16,3],[2.1,.3,4]];
  for(const [len,da,i] of tails){ const P=flow(-.46,-.02,Math.PI+da,len,(i-2)*-.12,.32,1.4,3,t,i*1.3,40);
    stroke(g,P,{w:.085,k:i%2?.8:.55,col:i%2?ZHU:K,h:.7,e:.25,tp:1.1,jit:.08,seed:i+20});
    if(len>2.6){ const q=P[P.length-1], r0=.07;
      g.strokeStyle=rgba(K,.75); g.lineWidth=.016; g.beginPath(); g.ellipse(q[0],q[1],r0,r0*.7,0,0,6.283); g.stroke();
      g.fillStyle=rgba(ZHU,.85); g.beginPath(); g.ellipse(q[0],q[1],r0*.45,r0*.32,0,0,6.283); g.fill(); } }
  const body=new Path2D(); body.moveTo(.44,-.12); body.bezierCurveTo(.30,-.26,-.10,-.26,-.50,-.04); body.bezierCurveTo(-.30,.12,.10,.20,.30,.08); body.bezierCurveTo(.40,.02,.46,-.06,.44,-.12);
  g.fillStyle=rgba(ZHU,.8); g.fill(body); g.strokeStyle=rgba(K,.75); g.lineWidth=.014; g.stroke(body);
  g.strokeStyle=rgba(K,.35); g.lineWidth=.009;
  for(let i=0;i<9;i++){ const px=.28-i*.07, py=.02+Math.sin(i*1.7)*.03; g.beginPath(); g.arc(px,py,.045,.3,2.6); g.stroke(); }
  const neck=bz(.34,-.12,.55,-.2,.5,-.5,.68,-.6,14);
  stroke(g,neck,{w:.15,k:.85,col:ZHU,h:1,e:.55,tp:1,jit:.05,seed:31});
  stroke(g,neck.map(p=>[p[0]+.045,p[1]+.01]),{w:.014,k:.7,h:1,e:.5,tp:1,jit:0,seed:32});
  g.fillStyle=rgba(ZHU,.9); g.beginPath(); g.ellipse(.71,-.61,.075,.055,-.2,0,6.283); g.fill(); g.lineWidth=.012; g.strokeStyle=rgba(K,.75); g.stroke();
  g.fillStyle=rgba(K,.85); g.beginPath(); g.moveTo(.77,-.63); g.quadraticCurveTo(.83,-.62,.87,-.58); g.lineTo(.77,-.59); g.closePath(); g.fill();
  g.fillStyle=rgba(P2,.95); g.beginPath(); g.arc(.725,-.625,.02,0,6.283); g.fill(); g.fillStyle=rgba(K,.95); g.beginPath(); g.arc(.728,-.625,.01,0,6.283); g.fill();
  for(let i=0;i<3;i++){ const P=flow(.68,-.65,-2.3-i*.25,.32+i*.06,-1.2,.25,1,2,t,i,16); stroke(g,P,{w:.022,k:.8,h:1,e:.2,tp:1,seed:40+i});
    const q=P[P.length-1]; g.fillStyle=rgba(K,.85); g.beginPath(); g.arc(q[0],q[1],.016,0,6.283); g.fill(); }
  g.strokeStyle=rgba(K,.6); g.lineWidth=.012; g.beginPath(); g.moveTo(-.08,.12); g.quadraticCurveTo(-.25,.22,-.4,.22); g.moveTo(-.02,.13); g.quadraticCurveTo(-.2,.26,-.36,.28); g.stroke();
  if(o.rider) o.rider(g);
  wing(g,.14,-.16,1.1,f,ZHU,.7,9,.09,.55);
  g.restore();
}
// the moon toad, swimming through the sky
function toad(g,x,y,s,t){
  g.save(); g.translate(x,y); g.scale(s,s); g.lineCap='round';
  for(const [lx,ly,ph] of [[-.4,.18,0],[.32,.2,2]]){ const a=Math.sin(t*2.4+ph)*.5;
    stroke(g,[[lx,ly],[lx-.2+Math.cos(a)*.1,ly+.22+Math.sin(a)*.08],[lx-.38+Math.cos(a)*.18,ly+.26+Math.sin(a)*.12]],{w:.11,k:.6,h:1,e:.4,tp:1,seed:5}); }
  const b=blobPath(0,0,.55,.3,17,.12); g.fillStyle=rgba(K,.5); g.fill(b); g.strokeStyle=rgba(K,.8); g.lineWidth=.03; g.stroke(b);
  const r=mulberry(4); for(let k=0;k<16;k++){ g.fillStyle=rgba(P2,.6); g.beginPath(); g.arc((r()-.5)*.8,(r()-.7)*.35,.02+r()*.03,0,6.283); g.fill(); }
  g.fillStyle=rgba(K,.6); g.beginPath(); g.ellipse(.45,-.08,.2,.15,-.2,0,6.283); g.fill();
  g.fillStyle=rgba(P2,.95); g.beginPath(); g.arc(.48,-.2,.06,0,6.283); g.fill(); g.fillStyle=rgba(K,.95); g.beginPath(); g.arc(.5,-.2,.03,0,6.283); g.fill();
  g.restore();
}
// long-tailed bird with eyed plumes, facing right; o.fly 0 perched .. 1 flying
function fancyBird(g,x,y,s,o){
  const t=o.t, fl=o.fly||0, f=Math.sin(o.ph||0)*fl;
  g.save(); g.translate(x,y); g.scale(s*(o.dir||1),s); g.rotate(o.ang||0); g.lineCap='round'; g.lineJoin='round';
  if(fl>0) wing(g,.05,-.15,1.3,f*.9+.15,K,.35,7,.11,.4);
  for(let k=0;k<5;k++){ const long=k<2, len=long?4.4+k*.6:1.7+k*.25, d=(k-2)*.08;
    const P=flow(-.42,.05,lerp(1.75+d,3.06+d*.6,fl),len,lerp(long?-.5:-.2,.1,fl),lerp(.14,.3,fl),long?1.2:1.6,2.4,t,k*1.1,40);
    if(long) band(g,P,.22,t*.6,k,.08,.85,.028);
    else { stroke(g,P,{w:.13,k:.8,h:.8,e:.35,tp:1,seed:k+50}); const q=P[P.length-1];
      g.fillStyle=rgba(P2,.95); g.beginPath(); g.ellipse(q[0],q[1],.09,.065,0,0,6.283); g.fill(); g.lineWidth=.02; g.strokeStyle=rgba(K,.85); g.stroke();
      g.fillStyle=rgba(ZHU,.9); g.beginPath(); g.arc(q[0],q[1],.035,0,6.283); g.fill(); } }
  const body=blobPath(0,0,.5,.26,12,.08,-.15);
  g.fillStyle=rgba(K,.8); g.fill(body);
  g.fillStyle=rgba(P2,.92); g.beginPath(); g.ellipse(.15,.1,.25,.12,-.3,0,6.283); g.fill();
  const lk=o.look||0, hx=.52, hy=-.28;
  g.fillStyle=rgba(K,.92); g.beginPath(); g.ellipse(hx,hy,.17,.14,-.2,0,6.283); g.fill();
  for(let i=0;i<4;i++){ const P=flow(hx-.04,hy-.12,-2.2-i*.22+lk*.2,.45+i*.1,-1.6,.2,1,2,t,i,16); stroke(g,P,{w:.035,k:.85,h:1,e:.2,tp:1,seed:60+i}); }
  g.fillStyle=rgba(K,.9); g.beginPath(); g.moveTo(hx+.14,hy-.03); g.lineTo(hx+.34,hy+.02); g.lineTo(hx+.14,hy+.05); g.closePath(); g.fill();
  g.fillStyle=rgba(P2,.95); g.beginPath(); g.arc(hx+.05,hy-.03,.045,0,6.283); g.fill(); g.fillStyle=rgba(K,1); g.beginPath(); g.arc(hx+.06,hy-.03,.022,0,6.283); g.fill();
  if(fl<1){ g.globalAlpha=1-fl; const wg=blobPath(-.08,-.06,.36,.14,8,.1,-.2); g.fillStyle=rgba(K,.55); g.fill(wg);
    g.strokeStyle=rgba(P2,.6); g.lineWidth=.02; for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(.1-i*.08,-.12+i*.02); g.quadraticCurveTo(-.1-i*.06,-.05,-.36-i*.02,.02+i*.02); g.stroke(); }
    g.strokeStyle=rgba(K,.85); g.lineWidth=.03; g.beginPath(); g.moveTo(.05,.22); g.lineTo(.02,.38); g.moveTo(.15,.2); g.lineTo(.16,.38); g.stroke(); g.globalAlpha=1; }
  if(fl>0) wing(g,.12,-.12,1.45,f,K,.55,8,.12,.6);
  g.restore();
}
function butterfly(g,x,y,s,ph,ang,a=1){
  const op=.12+.88*Math.abs(Math.sin(ph)); g.save(); g.translate(x,y); g.rotate(ang);
  for(const sd of [-1,1]){ g.save(); g.scale(sd*op,1);
    g.fillStyle=rgba(K,.72*a); g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(s*.3,-s*.95,s*1.15,-s*.85,s*.98,-s*.12); g.quadraticCurveTo(s*.5,0,0,0); g.fill();
    g.fillStyle=rgba(K,.55*a); g.beginPath(); g.moveTo(0,s*.05); g.bezierCurveTo(s*.72,0,s*.82,s*.62,s*.36,s*.68); g.quadraticCurveTo(s*.1,s*.5,0,s*.05); g.fill();
    g.fillStyle=rgba(P2,.85*a); g.beginPath(); g.arc(s*.62,-s*.46,s*.1,0,6.283); g.arc(s*.4,s*.32,s*.07,0,6.283); g.fill();
    g.restore(); }
  g.fillStyle=rgba(K,.9*a); g.beginPath(); g.ellipse(0,s*.1,s*.06,s*.32,0,0,6.283); g.fill();
  g.strokeStyle=rgba(K,.8*a); g.lineWidth=Math.max(.6,s*.04); g.beginPath(); g.moveTo(0,-s*.18); g.quadraticCurveTo(-s*.1,-s*.5,-s*.22,-s*.62); g.moveTo(0,-s*.18); g.quadraticCurveTo(s*.1,-s*.5,s*.22,-s*.62); g.stroke();
  g.restore();
}
