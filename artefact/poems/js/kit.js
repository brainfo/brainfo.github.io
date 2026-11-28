'use strict';
// Directed scenes: motif library, settings (buildSet), static props as sprites, live actors.

/* ============ motif library for the automatic painter ============ */
// a ridge of hills, painted the way a landscape is built up in ink: a wet wash darkest under the crest and on the slopes
// turned from the light, a breath of colour (ochre where the light falls, indigo in the shade and the distance), hemp-fibre
// texture strokes down the slopes, a broken dry contour, moss dots, the foot fading into mist
const fallStrip=(()=>{ const m=new Map(); return col=>{ const k=col.join(); let c=m.get(k); if(!c){ c=document.createElement('canvas'); c.width=1; c.height=64; const x=c.getContext('2d'), gr=x.createLinearGradient(0,0,0,64);
  for(const [p,a] of [[0,1],[.05,.86],[.14,.56],[.32,.32],[.6,.14],[1,0]]) gr.addColorStop(p,rgba(col,a)); x.fillStyle=gr; x.fillRect(0,0,1,64); m.set(k,c); } return c; }; })();
const QING=[58,84,104], OCHRE=[170,122,72];
let RTINT=1;   // how much colour the hills of the scene being built take: none at night, little under snow
function ridge(W,H,o){
  const w=Math.ceil(W*1.12), step=3, n=noise1(o.seed), n2=noise1(o.seed+5), vs=[], k6=H/600;
  for(let x=0;x<=w+step;x+=step){ const u=x/W*o.freq; let v=o.ridged?Math.pow(1-Math.abs(2*fbm(n,u,3)-1),1.7)*.8+fbm(n2,u*2.2,3)*.2:fbm(n,u,4); vs.push(v+(n2(u*9+3)-.5)*.04); }
  let mn=1e9,mx=-1e9; for(const v of vs){ if(v<mn) mn=v; if(v>mx) mx=v; }
  const ys=vs.map((v,i)=>{ const xf=i*step/W, pk=o.peakAt==null?1:.5+.5*Math.exp(-Math.pow(xf-o.peakAt,2)/.03); return H*(o.base-(v-mn)/((mx-mn)||1)*o.amp*pk); });
  const yAt=x=>{ const f=clamp(x/step,0,ys.length-1), i=Math.floor(f), j=Math.min(i+1,ys.length-1); return ys[i]+(ys[j]-ys[i])*(f-i); };
  const [c,g]=mk(w,H), r=mulberry(o.seed+3), D=o.dark??1, fh=H*(o.fade??.25), N=ys.length, foot=H*o.base+fh;
  const path=new Path2D(); path.moveTo(0,H); ys.forEach((y,i)=>path.lineTo(i*step,y)); path.lineTo(w,H); path.closePath();
  const line=ys.map((y,i)=>[i*step,y]);
  // the light comes from the upper left: a slope falling away to the right is in shade
  const sh=new Float32Array(N); for(let i=0;i<N;i++){ const a=ys[Math.max(0,i-3)], b=ys[Math.min(N-1,i+3)]; sh[i]=clamp(.42+(b-a)/(step*6)*.9+(n2(i*step/W*3.1+7)-.5)*.5); }
  for(let p=0;p<2;p++){ let q=sh[0]; for(let i=0;i<N;i++){ q+=(sh[i]-q)*.35; sh[i]=q; } q=sh[N-1]; for(let i=N-1;i>=0;i--){ q+=(sh[i]-q)*.35; sh[i]=q; } }
  const shAt=x=>sh[clamp(Math.round(x/step),0,N-1)];
  // the wash, laid in small and drawn back soft, like ink spreading in wet paper
  { const f=4, sc=document.createElement('canvas'); sc.width=Math.ceil(w/f)+2; sc.height=Math.ceil(H/f)+2; const x=sc.getContext('2d'), cw=step/f+.6, tint=(o.tint??1)*RTINT;
    const inkS=fallStrip(K), qS=fallStrip(QING), oS=fallStrip(OCHRE), far=clamp((.5-D)/.35);
    for(let i=0;i<N;i++){ const y=ys[i]/f, hh=Math.max(H*.05,foot-ys[i])/f*(.75+.5*sh[i]), X=i*step/f-.3;
      x.globalAlpha=clamp((.2+.34*sh[i])*D); x.drawImage(inkS,X,y,cw,hh);
      if(tint){ x.globalAlpha=clamp((.1+.2*sh[i])*(.35+.65*far)*tint*Math.min(1,D*2.2)); x.drawImage(qS,X,y,cw,hh*1.1);
        x.globalAlpha=clamp(.2*(1-sh[i])*(1-far)*tint*Math.min(1,D*1.6)); x.drawImage(oS,X,y+hh*.04,cw,hh*.8); } }
    sc.cw=sc.width*f; sc.ch=sc.height*f; g.save(); g.clip(path); softImg(g,2.2*k6,sc,0,0,1);
    // pools of wetter ink in the hollows and on the shaded shoulders
    for(let k=0,cnt=Math.round(w/W*(o.pools??7));k<cnt;k++){ const x0=r()*w, s=shAt(x0); if(r()>.3+s*.9) continue; const y0=yAt(x0)+H*(.012+r()*.05)*(o.amp>.1?1:.5), rx=W*(.025+r()*.05), ry=Math.min(H*(.012+r()*.03),fh*.5);
      wash(g,blobPath(x0,y0,rx,ry,(r()*1e6)|0,.3),K,(.05+r()*.09)*D,W*.008,.15); }
    for(let k=0,cnt=Math.round(w*(o.tex??.25));k<cnt;k++){ const x0=r()*w, y0=yAt(x0)+Math.pow(r(),1.6)*fh*.8, d=yAt(x0+6)>yAt(x0-6)?1:-1, L=H*(.015+r()*.055), s=shAt(x0);
      stroke(g,bz(x0,y0,x0+d*L*.25,y0+L*.4,x0+d*L*.5,y0+L*.75,x0+d*L*.6,y0+L,7),{w:.8+r()*2.2*k6,k:D*(.06+r()*.26)*(.55+.9*s),h:.3,e:.05,dry:.6,seed:k+o.seed}); }
    g.restore(); sc.width=sc.height=1; }
  let i=0; while(i<line.length-1){ const m=4+Math.floor(r()*14), seg=line.slice(i,i+m+1), s=sh[Math.min(N-1,i+(m>>1))]; if(seg.length>1&&r()>.2) stroke(g,seg,{w:(1+r()*1.6)*k6*(.85+.7*s),k:D*(.45+r()*.35)*(.8+.4*s),h:.6,e:.3,tp:1,dry:.4,seed:i+o.seed}); i+=m; }
  for(let k=0;k<w*(o.moss??.03);k++){ const x=r()*w, y=yAt(x)+r()*3, m=1+Math.floor(r()*3); for(let j=0;j<m;j++){ g.beginPath(); g.ellipse(x+j*(1.5+r()*2.5)*k6,y+(r()-.3)*2.5*k6,1+r()*1.8*k6,.8+r()*k6,r()*3,0,6.283); g.fillStyle=rgba(K,(.5+r()*.4)*D); g.fill(); } }
  g.globalCompositeOperation='destination-in'; const fd=g.createLinearGradient(0,H*o.base-H*.02,0,foot); fd.addColorStop(0,'#000'); fd.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=fd; g.fillRect(0,0,w,H); g.globalCompositeOperation='source-over';
  return {c,yAt,w};
}
function waterLines(g,W,y0,y1,t,seed,a=.4,n=44){ const r=mulberry(seed);
  for(let k=0;k<n;k++){ const f=r(), y=y0+(y1-y0)*f*f+Math.sin(t*.9+k*2.4)*(.3+f), len=W*(.015+.12*f)*(.5+r())*(1+.12*Math.sin(t*.6+k*1.3)), sp=(3+r()*10)*(.3+f), x=((r()*W*1.2+t*sp)%(W*1.2+len))-len;
    const th=(.6+r()*.9)*(.6+f*.8)*1.05, b=1.2*(.5+f); g.fillStyle=rgba(K,a*1.15*(.35+r()*.65)*(.4+.6*f)*(.8+.2*Math.sin(t*.7+k*2.1)));
    g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+len*.42,y-b-th,x+len,y); g.quadraticCurveTo(x+len*.5,y-b+th,x,y); g.fill(); } }
function moonDisc(g,x,y,r){ const gr=g.createRadialGradient(x,y,r*.9,x,y,r*3.2); gr.addColorStop(0,rgba(K,.15)); gr.addColorStop(1,rgba(K,0)); g.fillStyle=gr; g.fillRect(x-r*3.2,y-r*3.2,r*6.4,r*6.4);
  g.fillStyle=rgba(P2,.97); g.beginPath(); g.arc(x,y,r,0,6.283); g.fill(); g.strokeStyle=rgba(K,.16); g.lineWidth=1; g.stroke(); }
function glints(g,x,y0,y1,w,t,col,a){ g.lineCap='round'; for(let k=0;k<10;k++){ const f=k/9, y=y0+(y1-y0)*f, ww=w*(1-f*.5)*(.5+.5*Math.abs(Math.sin(t*1.7+k*1.9))), xo=Math.sin(t*1.3+k)*w*.12;
  g.strokeStyle=rgba(col,a*(1-f*.6)); g.lineWidth=1.5+f*2; g.beginPath(); g.moveTo(x-ww/2+xo,y); g.lineTo(x+ww/2+xo,y); g.stroke(); } }
function particles(n,seed){ const r=mulberry(seed), a=[]; for(let i=0;i<n;i++) a.push([r(),r(),r(),r(),r()]); return a; }
function snowfall(g,W,H,t,P,wind){ g.fillStyle=rgba(P2,.95);
  for(const [x,y,s,sp,ph] of P){ const yy=((y*H*1.1+t*H*(.03+sp*.05))%(H*1.1))-H*.05, xx=(((x*W+t*W*.012*wind+Math.sin(t*.9+ph*6)*W*.01)%W)+W)%W; g.beginPath(); g.arc(xx,yy,(.8+s*2.2)*H/600,0,6.283); g.fill(); } }
function rainfall(g,W,H,t,P,wind){ g.strokeStyle=rgba(K,.2); g.lineWidth=.8; g.beginPath();
  for(const [x,y,s,sp] of P){ const L=H*(.03+s*.03), yy=((y*H*1.2+t*H*(.6+sp*.4))%(H*1.2))-H*.1, xx=((x*W*1.2-t*W*.05*(1+wind))%(W*1.2)+W*1.2)%(W*1.2)-W*.1; g.moveTo(xx,yy); g.lineTo(xx-L*(.15+.2*wind),yy+L); } g.stroke(); }
function fallers(g,W,H,t,P,kind,wind){
  for(const [x,y,s,sp,ph] of P){ const yy=((y*H*1.1+t*H*(.02+sp*.03))%(H*1.1))-H*.05, xx=(((x*W+Math.sin(t*.7+ph*6)*W*.03+t*W*.01*wind)%W)+W)%W, sz=(2+s*3)*H/600;
    g.save(); g.translate(xx,yy); g.rotate(t*(1+ph)+ph*6); g.scale(1,.4+.6*Math.abs(Math.sin(t*2+ph*5)));
    if(kind==='leaf'){ g.fillStyle=s<.4?rgba(ZHU,.55):s<.7?rgba([170,110,50],.55):rgba(K,.45); g.beginPath(); g.moveTo(-sz*1.5,0); g.quadraticCurveTo(-sz*.2,-sz*1.1,sz*1.5,-sz*.1); g.quadraticCurveTo(sz*.1,sz*.9,-sz*1.5,0); g.fill(); g.strokeStyle=rgba(K,.35); g.lineWidth=.6; g.beginPath(); g.moveTo(-sz*1.7,sz*.1); g.lineTo(sz*1.2,-sz*.1); g.stroke(); }
    else { g.fillStyle=kind==='red'?rgba(ZHU,.5):rgba(P2,.95); g.beginPath(); g.arc(0,0,sz,0,6.283); g.fill(); if(kind!=='red'){ g.strokeStyle=rgba(K,.4); g.lineWidth=.6; g.stroke(); } }
    g.restore(); } }
function bambooStalks(g,x,y,h,seed,n=3){ const r=mulberry(seed), tips=[];
  for(let i=0;i<n;i++){ const bx=x+(i-(n-1)/2)*h*.08+(r()-.5)*h*.04, a=-Math.PI/2+(r()-.5)*.25, segs=6+Math.floor(r()*3), w=h*(.024-i*.003)*(.8+r()*.4); let px=bx, py=y;
    for(let s=0;s<segs;s++){ const L=h/segs*(.8+r()*.3)*(1-i*.12), ex=px+Math.cos(a)*L, ey=py+Math.sin(a)*L;
      stroke(g,[[px,py-2],[(px+ex)/2,(py+ey)/2],[ex,ey+2]],{w,k:.5-i*.08,h:.9,e:.8,tp:1,jit:.03,seed:s+i*10});
      stroke(g,[[ex-w*.7,ey+1],[ex+w*.7,ey-1]],{w:w*.35,k:.85,h:1,e:.6,tp:1,seed:s});
      if(s>segs*.4&&r()<.7){ const sd=r()<.5?-1:1, bl=h*(.1+r()*.12), ba=a+sd*(.6+r()*.4), bxe=ex+Math.cos(ba)*bl, bye=ey+Math.sin(ba)*bl;
        stroke(g,[[ex,ey],[(ex+bxe)/2,(ey+bye)/2],[bxe,bye]],{w:w*.18,k:.7,h:1,e:.4,tp:1,seed:s+50}); tips.push([bxe,bye,sd]); }
      px=ex; py=ey; }
    tips.push([px,py,r()<.5?-1:1]); }
  return tips; }
function bambooLeaves(g,tips,s,t,wind){
  for(let i=0;i<tips.length;i++){ const [x,y,sd]=tips[i], n=3+(i*7)%3, sw=Math.sin(t*1.4+i*1.3)*.1*(.6+wind);
    for(let j=0;j<n;j++){ const la=(sd>0?.45:Math.PI-.45)+(j-(n-1)/2)*.42*sd+sw, L=s*(.7+((i*13+j*7)%10)/20), ex=x+Math.cos(la)*L, ey=y+Math.sin(la)*L;
      stroke(g,[[x,y],[x+Math.cos(la+.08)*L*.5,y+Math.sin(la+.08)*L*.5],[ex,ey]],{w:s*.16,k:.8,h:.15,e:.01,tp:1.3,jit:.02,seed:j}); } } }
function blossom(g,x,y,rr,rot,red){
  for(let p=0;p<5;p++){ const a=rot+p/5*6.283; g.beginPath(); g.arc(x+Math.cos(a)*rr*.85,y+Math.sin(a)*rr*.85,rr*.62,0,6.283); g.fillStyle=red?rgba(ZHU,.5):rgba(P2,.92); g.fill(); g.strokeStyle=rgba(K,red?.25:.55); g.lineWidth=Math.max(.6,rr*.08); g.stroke(); }
  g.fillStyle=rgba(K,.8); for(let k=0;k<5;k++){ const a=rot+k*1.26; g.beginPath(); g.arc(x+Math.cos(a)*rr*.45,y+Math.sin(a)*rr*.45,Math.max(.6,rr*.09),0,6.283); g.fill(); } }
function plum(g,x,y,ang,len,seed,red){ const r=mulberry(seed), bl=[];
  const grow=(x,y,a,L,w,d)=>{ let px=x,py=y; const n=3+Math.floor(r()*3);
    for(let i=0;i<n;i++){ const sl=L/n*(.7+r()*.6), na=a+(r()-.5)*.9, ex=px+Math.cos(na)*sl, ey=py+Math.sin(na)*sl;
      stroke(g,[[px,py],[(px+ex)/2+(r()-.5)*sl*.12,(py+ey)/2+(r()-.5)*sl*.12],[ex,ey]],{w:w*(1-i/n*.5),k:.85,h:.9,e:.6,tp:1,dry:.5,seed:seed+i+d*10});
      if(d<2&&r()<.55) grow(ex,ey,na+(r()<.5?-1:1)*(.5+r()*.5),L*.5,w*.55,d+1);
      if(r()<.6) bl.push([ex+(r()-.5)*w*2,ey+(r()-.5)*w*2]); px=ex; py=ey; }
    const ta=a-.2+(r()-.5)*.4, tl=L*.25; stroke(g,[[px,py],[px+Math.cos(ta)*tl,py+Math.sin(ta)*tl]],{w:w*.3,k:.8,h:1,e:.2,tp:1,seed:seed+d}); bl.push([px+Math.cos(ta)*tl*.6,py+Math.sin(ta)*tl*.6]); };
  grow(x,y,ang,len,len*.05,0);
  for(const [bx,by] of bl) blossom(g,bx,by,len*(.018+r()*.012),r()*6,red);
  for(let k=0;k<bl.length;k++){ const [bx,by]=bl[k]; g.fillStyle=red?rgba(ZHU,.7):rgba(K,.75); g.beginPath(); g.arc(bx+(r()-.5)*len*.08,by+(r()-.5)*len*.08,len*.008,0,6.283); g.fill(); } }
function willowTrunk(g,x,y,h,seed){ const r=mulberry(seed), tx=x+h*.1, ty=y-h*.55, pts=[];
  stroke(g,bz(x,y,x-h*.05,y-h*.2,tx-h*.05,y-h*.4,tx,ty,14),{w:h*.06,k:.8,h:1,e:.5,tp:1,dry:.45,seed});
  for(let k=0;k<6;k++){ const a=-Math.PI/2+(r()-.5)*2.2, L=h*(.2+r()*.2), ex=tx+Math.cos(a)*L, ey=ty+Math.sin(a)*L*.8;
    stroke(g,bz(tx,ty,tx+Math.cos(a)*L*.4,ty+Math.sin(a)*L*.5-h*.05,ex-Math.cos(a)*L*.1,ey,ex,ey,8),{w:h*.018,k:.75,h:1,e:.3,tp:1,dry:.35,seed:seed+k});
    pts.push([ex,ey]); for(let j=0;j<3;j++) pts.push([lerp(tx,ex,.45+j*.18)+(r()-.5)*h*.05,lerp(ty,ey,.45+j*.18)]); }
  return pts; }
// the hanging strands: each a thread swinging from its twig with small leaves ticked along it, half in ink, half in green
function willowStrands(g,pts,h,t,wind,winter){ g.lineCap='round';
  for(let pass=0;pass<2;pass++){ g.beginPath();
    for(let i=0;i<pts.length;i++){ const [x,y]=pts[i]; for(let j=0;j<3;j++){ if((i+j)%2!==pass) continue; const L=h*(.2+((i*7+j*3)%10)/26), ph=i*1.7+j*2.3, ox=(j-1)*h*.014, lean=Math.sin(ph)*h*.022;
      g.moveTo(x+ox,y);
      for(let k=1;k<=8;k++){ const u=k/8, sx=x+ox+Math.sin(t*1.1+ph+u*2.2)*h*.035*u*u*(.5+wind)+u*u*h*.05*wind+lean*u, sy=y+u*L; g.lineTo(sx,sy);
        if(k>1&&!winter){ const d=(k+i+j)%2?1:-1, ll=h*.02; g.lineTo(sx+d*ll*.5,sy+ll); g.moveTo(sx,sy); } } } }
    g.strokeStyle=pass&&!winter?rgba([72,100,76],.62):rgba(K,.4); g.lineWidth=Math.max(.7,h*.0065); g.stroke(); } }
function lotus(g,x,y,s,seed,flower){ const r=mulberry(seed);
  for(let i=0;i<3;i++){ const lx=x+(r()-.5)*s*1.2, ly=y-s*(.2+r()*.5), lr=s*(.25+r()*.15);
    stroke(g,bz(x+(r()-.5)*s*.3,y+s*.1,lx,ly+s*.3,lx,ly+s*.15,lx,ly,8),{w:Math.max(1.2,s*.012),k:.6,h:1,e:.8,tp:1,dry:.3,seed:i});
    wash(g,blobPath(lx,ly,lr,lr*.38,seed+i,.12,(r()-.5)*.3),K,.42+r()*.2,Math.max(1,s*.01),.6);
    g.strokeStyle=rgba(P2,.5); g.lineWidth=1; for(let v=0;v<9;v++){ const a=v/9*6.283; g.beginPath(); g.moveTo(lx,ly); g.lineTo(lx+Math.cos(a)*lr*.85,ly+Math.sin(a)*lr*.32); g.stroke(); } }
  if(flower){ const fx=x+s*.2, fy=y-s*.75; stroke(g,bz(x+s*.1,y+s*.1,fx,fy+s*.5,fx-s*.02,fy+s*.2,fx,fy,10),{w:Math.max(1,s*.01),k:.6,h:1,e:.8,tp:1,seed:9});
    for(let p=0;p<6;p++){ const a=-Math.PI/2+(p-2.5)*.42, pp=new Path2D(); pp.moveTo(fx,fy); pp.quadraticCurveTo(fx+Math.cos(a-.35)*s*.14,fy+Math.sin(a-.35)*s*.14,fx+Math.cos(a)*s*.17,fy+Math.sin(a)*s*.17); pp.quadraticCurveTo(fx+Math.cos(a+.35)*s*.14,fy+Math.sin(a+.35)*s*.14,fx,fy);
      g.fillStyle=rgba(ZHU,.28); g.fill(pp); g.strokeStyle=rgba(K,.55); g.lineWidth=.9; g.stroke(pp); } } }
function leafTree(g,x,y,s,seed,o={}){ const r=mulberry(seed), tx=x+(o.lean||0)*s*.3, ty=y-s*.55, trunk=bz(x,y,x+(r()-.5)*s*.2,y-s*.2,tx-(r()-.5)*s*.2,y-s*.4,tx,ty,12), tips=[[tx,ty]];
  stroke(g,trunk,{w:s*.06,k:.85,h:1,e:.4,tp:1,dry:.45,seed});
  for(let i=0;i<5;i++){ const p=trunk[6+Math.floor(r()*6)], a=-Math.PI/2+(r()-.5)*2.4, L=s*(.18+r()*.22), ex=p[0]+Math.cos(a)*L, ey=p[1]+Math.sin(a)*L;
    stroke(g,bz(p[0],p[1],p[0]+Math.cos(a)*L*.5,p[1]+Math.sin(a)*L*.4,ex,ey+L*.05,ex,ey,8),{w:s*.02,k:.8,h:1,e:.3,tp:1,dry:.4,seed:seed+i}); tips.push([ex,ey]);
    if(o.bare) for(let j=0;j<3;j++){ const b=a+(r()-.5)*1.4, l2=L*.4; stroke(g,[[ex,ey],[ex+Math.cos(b)*l2*.5,ey+Math.sin(b)*l2*.5],[ex+Math.cos(b)*l2,ey+Math.sin(b)*l2]],{w:s*.008,k:.7,h:1,e:.2,tp:1,seed:j}); } }
  if(o.bare) return tips;
  for(const [fx,fy] of tips){ const cr=s*(.12+r()*.08), nd=Math.round(30*Math.max(.5,s/120));
    wash(g,blobPath(fx,fy,cr*1.1,cr*.7,(r()*1e5)|0,.3),K,.1,cr*.12,0);
    for(let k=0;k<nd;k++){ const a=r()*6.283, d=Math.sqrt(r())*cr; g.fillStyle=o.autumn&&r()<.4?rgba(ZHU,.5):o.blossom&&r()<.35?rgba(ZHU,.32):rgba(K,.35+r()*.5);
      g.beginPath(); g.ellipse(fx+Math.cos(a)*d,fy+Math.sin(a)*d*.7,s*(.008+r()*.012),s*(.005+r()*.006),r()*3,0,6.283); g.fill(); } }
  return tips; }
function crane(g,x,y,s,ph,dir=1){ const f=Math.sin(ph); g.save(); g.translate(x,y); g.scale(s*dir,s); g.lineCap='round';
  wing(g,.05,-.05,1.1,f*.9+.1,P2,.95,7,.12,.6);
  g.fillStyle=rgba(K,.85); g.beginPath(); g.moveTo(-.3,-.05); g.lineTo(-.55,.02); g.lineTo(-.3,.08); g.closePath(); g.fill();
  g.fillStyle=rgba(P2,.98); g.beginPath(); g.ellipse(0,0,.38,.13,-.05,0,6.283); g.fill(); g.strokeStyle=rgba(K,.75); g.lineWidth=.02; g.stroke();
  stroke(g,[[.3,-.03],[.55,-.06],[.78,-.05]],{w:.06,k:.9,h:1,e:.6,tp:1,seed:3});
  g.fillStyle=rgba(K,.9); g.beginPath(); g.ellipse(.8,-.05,.05,.035,0,0,6.283); g.fill(); g.fillStyle=rgba(ZHU,.9); g.beginPath(); g.arc(.8,-.08,.022,0,6.283); g.fill();
  g.strokeStyle=rgba(K,.7); g.lineWidth=.02; g.beginPath(); g.moveTo(.84,-.05); g.lineTo(.98,-.03); g.moveTo(-.2,.08); g.lineTo(-.75,.14); g.moveTo(-.18,.09); g.lineTo(-.72,.18); g.stroke();
  wing(g,.1,-.06,1.25,f,P2,.98,8,.13,.65); g.restore(); }
function roofPath(x,y,w,h){ const p=new Path2D(); p.moveTo(x-w*.56,y-h*.2); p.quadraticCurveTo(x-w*.42,y+h*.06,x-w*.25,y); p.lineTo(x+w*.25,y); p.quadraticCurveTo(x+w*.42,y+h*.06,x+w*.56,y-h*.2);
  p.quadraticCurveTo(x+w*.3,y-h*.4,x+w*.18,y-h); p.lineTo(x-w*.18,y-h); p.quadraticCurveTo(x-w*.3,y-h*.4,x-w*.56,y-h*.2); p.closePath(); p.bb=[x-w*.56,y-h,x+w*.56,y+h*.06]; return p; }
function pagoda(g,x,y,s){ let yy=y; for(let i=0;i<5;i++){ const w=s*(.42-i*.05), h=s*.16;
    g.fillStyle=rgba(P2,.95); g.fillRect(x-w*.3,yy-h*.7,w*.6,h*.7); stroke(g,[[x-w*.3,yy],[x-w*.3,yy-h*.7]],{w:Math.max(1,s*.012),k:.7,h:1,e:.6,tp:1,seed:i}); stroke(g,[[x+w*.3,yy],[x+w*.3,yy-h*.7]],{w:Math.max(1,s*.012),k:.6,h:1,e:.6,tp:1,seed:i+9});
    wash(g,roofPath(x,yy-h*.7,w*1.15,h*.42),K,.6,.6,.6); yy-=h*1.05; }
  stroke(g,[[x,yy+s*.02],[x,yy-s*.16]],{w:Math.max(1.2,s*.014),k:.85,h:1,e:.5,tp:1,seed:7}); }
// lo(x): the deepest a fish may swim at x (above the near bank's crest), so each keeps to open water
function fishes(g,W,y0,y1,t,n,seed,lo){ const r=mulberry(seed); for(let i=0;i<n;i++){ const sp=.04+r()*.04, ph=r(), x=((ph+t*sp)%1.2-.1)*W, y=lerp(y0,lo?Math.max(y0,Math.min(y1,lo(x))):y1,r())+Math.sin(t*1.5+i)*4, s=W*.012*(.8+r()*.5), tw=Math.sin(t*8+i)*.35;
  g.save(); g.translate(x,y); g.rotate(Math.sin(t*1.5+i)*.08); g.fillStyle=rgba(K,.4); g.beginPath(); g.ellipse(0,0,s,s*.32,0,0,6.283); g.fill(); g.beginPath(); g.moveTo(-s*.9,0); g.lineTo(-s*1.5,-s*.4+tw*s*.3); g.lineTo(-s*1.5,s*.4+tw*s*.3); g.closePath(); g.fill(); g.restore(); } }
function reeds(n,x0,x1,y,h,seed){ const r=mulberry(seed), a=[]; for(let k=0;k<n;k++) a.push({x:lerp(x0,x1,r()),y:y+r()*h*.1,len:h*(.4+r()*.6),a:-1.57+(r()-.5)*.6,b:(r()-.5)*.6,w:h*(.012+r()*.01),ph:r()*6,k:.4+r()*.4}); return a; }
function swayGrass(g,G,t,wind){ for(const s of G){ const P=flow(s.x,s.y,s.a,s.len,s.b+Math.sin(t*1.3+s.ph+s.x*.01)*(.15+.15*wind),.1,.6,1.2,t,s.ph,12); stroke(g,P,{w:s.w,k:s.k,h:.9,e:.05,tp:1.3,jit:.05,seed:3}); } }

/* ============ directed scenes: settings ============ */
// the sky: its tone by the time of day, then the weather's part (grey for rain and snow, five banks of cloud for rain and storm).
// When the weather comes during the scene (wxt), the weather's part is painted into its own layers instead (q: q.g gets the grey,
// q.c the clouds; the random draws are the same either way, so the land painted after it does not change) and laid over the clear
// sky while the scene plays, by the weather's strength (wxAt in stage.js)
function skyGrad(g,Wd,H,tm){
  let gr;
  if(tm==='night'){ const NI=[26,32,46]; gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,rgba(NI,.5)); gr.addColorStop(.45,rgba(NI,.3)); gr.addColorStop(.75,rgba(NI,.15)); gr.addColorStop(1,rgba(NI,.09)); }
  else if(tm==='dusk'){ gr=g.createLinearGradient(0,0,0,H*.75); gr.addColorStop(0,'rgba(120,100,80,.12)'); gr.addColorStop(.75,'rgba(190,120,70,.2)'); gr.addColorStop(1,'rgba(190,120,70,0)'); }
  else if(tm==='dawn'){ gr=g.createLinearGradient(0,0,0,H*.7); gr.addColorStop(0,rgba(K,.1)); gr.addColorStop(.8,'rgba(214,150,110,.16)'); gr.addColorStop(1,'rgba(214,150,110,0)'); }
  else { gr=g.createLinearGradient(0,0,0,H*.7); gr.addColorStop(0,rgba([58,70,84],.09)); gr.addColorStop(1,rgba([58,70,84],0)); }
  g.fillStyle=gr; g.fillRect(0,0,Wd,H); }
function skyTone(g,Wd,H,tm,wx,r,q){
  if(g) skyGrad(g,Wd,H,tm);
  if(wx==='rain'||wx==='snow'){ const t=q?q.g:g; if(t){ t.fillStyle=rgba(K,.12); t.fillRect(0,0,Wd,H); } }
  if(wx==='rain'||wx==='storm') for(let k=0;k<5;k++){ const p=blobPath(Wd*(.1+k*.2+(r()-.5)*.1),H*(.08+r()*.16),Wd*(.14+r()*.08),H*(.05+r()*.04),k+11,.35), a=.16+r()*.12, t=q?q.c:g;
    if(t){ wash(t,p,K,a,Wd*.025,.2); if(q) q.bot=Math.max(q.bot||0,p.bb[3]+Wd*.025*2.6+2); } }
}
/* ============ the room, in one-point perspective ============ */
// An interior is seen by an eye at the room's horizon, .4 of the height: where the interiors' figures and furniture already put it (a
// standing person's head comes about a tenth of the height below it, so the eye is some 2 m above the floor, and the tops of desks and
// tables are seen from above by as much as they were drawn). The vanishing point is the middle of the picture on that line and the lens
// the picture's width, as perspCam's. The back wall stands where the room's wall always stood (its foot at .8, its top at .08, or .05 under
// the beam of wall:1), so whatever hangs on it or stands before it keeps its place; its two ends turn into side walls that run out to the
// frame, the ceiling runs overhead to the top edge and the floor toward the viewer. A point of the room is written as the point of the
// back wall's plane straight behind it and k, how much nearer it is than the wall (1 = on it; the frame's bottom edge is k = 1.5 on the
// floor; k < 1 is behind the wall): R.pt(x,y,k) gives it on the picture.
function roomGeo(sp,W,H){ const hz=sp.hz??.4, vx=W/2, vy=H*hz, yF=H*.8, yC=H*(sp.wall?.05:.08), pt=(x,y,k)=>[vx+(x-vx)*k,vy+(y-vy)*k];
  // the back wall ends a tenth of the width in from each edge, or nearer the edge when a window, the doorway or a scroll on it would cross a corner
  let a=.1, b=.9; const ext=(l,r)=>{ a=Math.min(a,l-.025); b=Math.max(b,r+.025); }, wn=sp.win;
  if(Array.isArray(wn)) ext(wn[0],wn[0]+wn[2]); else if(wn==null) ext(.56,.86);
  if(wn===false&&sp.door!==false){ if((sp.side||'right')==='right') ext(.065,.27); else ext(.72,.92); }
  if(sp.scroll){ const [fx,,sz]=sp.scroll; ext(fx-.3*(sz||.09),fx+.3*(sz||.09)); }
  for(const [ty,o] of sp.a||[]) if((ty==='mural'||ty==='hscroll')&&typeof o.x==='number'&&!o.ghost&&o.z!=='sky'){ const hw=(ty==='mural'?1.05:.3)*(o.s||.2); ext(o.x-hw,o.x+hw); }
  a=clamp(a,.012,.1); b=clamp(b,.9,.988);
  // kO: the outer face of the wall (its thickness 8% of the eye's distance from it, some 0.7 m: a thick plastered wall), where the window's lattice is set
  return {hz,vx,vy,yF,yC,pt,x0:W*a,x1:W*b,kB:(H-vy)/(yF-vy),kO:1/1.08}; }
const roomPoly=P=>{ const p=new Path2D(); P.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); p.closePath(); return p; };
// the plaster of the room: back wall, side walls and ceiling (the floor is laid in the middle layer). The side wall on the side of the window
// (or the doorway) takes its light, the other is in shade; the ceiling is darker than the walls, and darkest overhead.
function roomShell(g,sp,L,R,W,H,tm,r,seed){
  const {pt,x0,x1,yF,yC}=R, F=8, night=tm==='night';
  R.back=roomPoly([[x0,yC],[x1,yC],[x1,yF],[x0,yF]]); R.left=roomPoly([[x0,yC],[x0,yF],pt(x0,yF,F),pt(x0,yC,F)]); R.right=roomPoly([[x1,yC],pt(x1,yC,F),pt(x1,yF,F),[x1,yF]]);
  R.ceil=roomPoly([[x0,yC],pt(x0,yC,F),pt(x1,yC,F),[x1,yC]]); R.floor=roomPoly([[x0,yF],[x1,yF],pt(x1,yF,F),pt(x0,yF,F)]);
  const wc=night?[64,66,80]:tm==='dusk'?[112,88,66]:tm==='dawn'?[112,96,84]:[104,96,82]; R.wc=wc;
  g.fillStyle=rgba(wc,night?.32:.27); g.fillRect(-W,0,W*3,H);
  for(let k=0;k<7;k++) wash(g,blobPath(W*(r()*1.1-.05),H*(.1+r()*.6),W*(.12+r()*.16),H*(.08+r()*.14),seed+60+k,.3),k%3?wc:P2,k%3?.05+r()*.05:.07,W*.03,0);
  let gr=g.createLinearGradient(0,0,0,H*.5); gr.addColorStop(0,rgba(K,night?.16:.11)); gr.addColorStop(1,rgba(K,0)); g.fillStyle=gr; g.fillRect(-W,0,W*3,H*.5);
  // where the light comes in from: the window's middle, or the doorway's
  const lx=Array.isArray(sp.win)||sp.win==null?(L.win[0]+L.win[2]/2)/W:sp.win===false&&sp.door!==false?((sp.side||'right')==='right'?.18:.8):.5, sh=night?.07:.15;
  for(const [p,lit] of [[R.left,lx<.5],[R.right,lx>.5]]){ g.fillStyle=lit?rgba(P2,night?.04:.12):rgba(K,sh); g.fill(p); }
  // the corners where two walls meet gather a little shadow
  for(const [x,sg] of [[x0,1],[x1,-1]]){ const cg=g.createLinearGradient(x-sg*W*.03,0,x+sg*W*.05,0); cg.addColorStop(0,rgba(K,0)); cg.addColorStop(.38,rgba(K,.08)); cg.addColorStop(1,rgba(K,0)); g.fillStyle=cg; g.fillRect(Math.min(x-sg*W*.03,x+sg*W*.05),yC,W*.08,yF-yC); }
  g.fillStyle=rgba(K,night?.1:.12); g.fill(R.ceil); gr=g.createLinearGradient(0,0,0,yC); gr.addColorStop(0,rgba(K,.1)); gr.addColorStop(1,rgba(K,0)); g.save(); g.clip(R.ceil); g.fillStyle=gr; g.fillRect(-W,0,W*3,yC); g.restore();
  gr=g.createRadialGradient(W*.5,H*.5,W*.38,W*.5,H*.5,W*.75); gr.addColorStop(0,rgba(K,0)); gr.addColorStop(1,rgba(K,night?.16:.11)); g.fillStyle=gr; g.fillRect(-W,0,W*3,H); }
// the window: its opening in the back wall (L.win, the inner edge), the lattice set in the outer face of the wall (L.winO) and what can
// be seen through both (L.winV: the wall's thickness hides the rest)
function roomWin(L,R){ const [x,y,w,h]=L.win, [a0,b0]=R.pt(x,y,R.kO), [a1,b1]=R.pt(x+w,y+h,R.kO); L.winO=[a0,b0,a1-a0,b1-b0];
  const vx0=Math.max(x,a0), vy0=Math.max(y,b0); L.winV=[vx0,vy0,Math.min(x+w,a1)-vx0,Math.min(y+h,b1)-vy0]; }
// the sky seen through a window or a doorway, strongly by the time of day: day's pale blue, dawn's rose and gold low down, dusk's fire under
// a violet sky, the night's indigo; the light is strongest at the horizon (the room's eye level)
function roomSky(g,W,H,tm,hz){ const gr=g.createLinearGradient(0,0,0,H), st=(p,c,a)=>gr.addColorStop(clamp(p),rgba(c,a));
  if(tm==='night'){ st(0,[16,20,38],.82); st(hz,[40,48,74],.66); st(1,[26,30,46],.74); }
  else if(tm==='dusk'){ st(0,[92,86,116],.36); st(hz*.55,[176,112,98],.36); st(hz,[238,150,76],.58); st(hz+.1,[200,130,90],.4); st(1,[140,104,86],.34); }
  else if(tm==='dawn'){ st(0,[112,128,156],.3); st(hz*.6,[214,168,162],.34); st(hz,[246,196,136],.52); st(hz+.1,[220,180,150],.3); st(1,[160,146,130],.26); }
  else { st(0,[112,144,182],.36); st(hz*.8,[190,206,222],.22); st(hz,[236,236,226],.2); st(1,[150,158,146],.22); }
  g.fillStyle=gr; g.fillRect(-W,0,W*3,H); }
// the weather beyond the window: a grey veil over sky and hills and low cloud for rain (darker for a storm), a white-grey veil for snow
function roomWeather(g,W,H,wx,x,y,w,h,seed){ if(wx!=='rain'&&wx!=='storm'&&wx!=='snow') return; const r=mulberry(seed*3+11);
  g.fillStyle=wx==='snow'?rgba([206,210,216],.42):rgba([84,90,100],wx==='storm'?.5:.38); g.fillRect(x,y,w,h);
  if(wx!=='snow') for(let k=0;k<4;k++) wash(g,blobPath(x+w*(k+.5)/4+(r()-.5)*w*.2,y+h*(.05+r()*.18),w*(.22+r()*.1),h*(.08+r()*.05),seed+90+k,.35),K,(wx==='storm'?.3:.2)+r()*.1,Math.max(1,w*.03),.2); }
// the middle layer of the room: the floor (boards with floor:1, square tiles otherwise; every joint into the depth runs to the vanishing
// point, the rows of tiles close up toward the wall as they recede), the corners where the planes meet drawn in ink, the joists of the
// ceiling and a beam across it, and the window: the wall's thickness showing on the side of the opening that faces the middle (and the
// sill seen from above or the head from below, as the eye is), the lattice set back in the outer face of the wall, a rolled blind
function roomMid(g,sp,L,R,W,H,tm,seed){
  const {pt,x0,x1,yF,yC,vx,vy,kB}=R, ink=(P,wd,k,d,sd)=>stroke(g,P,{w:wd,k,h:.9,e:.7,tp:1,dry:d,seed:sd}), lw=Math.max(1,H*.003), kE=1.9;
  // the floor
  g.save(); g.clip(R.floor);
  { const fl=g.createLinearGradient(0,yF,0,H); fl.addColorStop(0,rgba([52,44,36],.26)); fl.addColorStop(.25,rgba([52,44,36],.14)); fl.addColorStop(1,rgba([52,44,36],.1)); g.fillStyle=fl; g.fillRect(-W,yF,W*3,H-yF); }
  const rr=mulberry(seed*11+5);
  if(sp.floor){ const bw=W*.024, n=Math.round((x1-x0)/bw), b=(x1-x0)/n;
    for(let j=1;j<n;j++){ const xb=x0+j*b; stroke(g,ix_hand0([pt(xb,yF,1),pt(xb,yF,kE)],H*.0015,j+50),{w:lw*.7,k:.2+rr()*.06,h:.8,e:.6,tp:1,dry:.5,seed:j+50}); }
    // the ends of the boards, staggered: short joints across a board at depths of their own
    for(let j=0;j<n;j++){ const xa=x0+j*b, xc=xa+b; for(let q=0;q<2;q++){ const k=1+rr()*(kB-1)*1.05; stroke(g,[pt(xa,yF,k),pt(xc,yF,k)],{w:lw*.55,k:.16,h:.8,e:.6,tp:1,dry:.4,seed:j*3+q}); } } }
  else { const tw=W*.045, n=Math.max(1,Math.round((x1-x0)/tw)), b=(x1-x0)/n;
    for(let j=1;j<n;j++){ const xb=x0+j*b; stroke(g,ix_hand0([pt(xb,yF,1),pt(xb,yF,kE)],H*.0015,j+50),{w:lw*.6,k:.14,h:.8,e:.6,tp:1,dry:.5,seed:j+50}); }
    for(let j=1;j<30;j++){ const k=1/(1-j*b/W); if(k>kE) break; stroke(g,ix_hand0([pt(x0,yF,k),pt(x1,yF,k)],H*.0015,j+80),{w:lw*.6,k:.13,h:.8,e:.6,tp:1,dry:.5,seed:j+80}); } }
  g.restore();
  roomPatch(g,sp,L,R,W,H,tm,seed);
  // a shadow along the foot of the back wall
  { const sk=g.createLinearGradient(0,yF-H*.035,0,yF); sk.addColorStop(0,rgba(K,0)); sk.addColorStop(1,rgba(K,.1)); g.fillStyle=sk; g.fillRect(x0,yF-H*.035,x1-x0,H*.035); }
  // the ceiling: joists running back to the wall, a beam across it overhead
  g.save(); g.clip(R.ceil); { const jw=W*.034, n=Math.max(1,Math.round((x1-x0)/jw)), b=(x1-x0)/n;
    for(let j=1;j<n;j++){ const xb=x0+j*b; ink([pt(xb,yC,1),pt(xb,yC,1.5)],lw*1.4,.32,.4,j+90); }
    const kb=1.2, bh=H*.026, f0=pt(x0,yC,kb), f1=pt(x1,yC,kb), u0=pt(x0,yC+bh,kb), u1=pt(x1,yC+bh,kb), v0=pt(x0,yC+bh,kb*.975), v1=pt(x1,yC+bh,kb*.975);
    g.fillStyle=rgba(P2,1); g.fill(roomPoly([f0,f1,u1,v1,v0,u0])); g.fillStyle=rgba(WOOD,.6); g.fill(roomPoly([f0,f1,u1,u0])); g.fillStyle=rgba([70,44,34],.7); g.fill(roomPoly([u0,u1,v1,v0]));
    ink([u0,u1],lw*1.3,.75,.3,97); ink([f0,f1],lw,.6,.3,98); }
  g.restore();
  // the corners of the room
  ink([[x0,yF],[x1,yF]],H*.007,.7,.4,6); ink([[x0,yC],[x1,yC]],H*.012,.6,.4,5);
  for(const x of [x0,x1]){ ink([[x,yC],[x,yF]],H*.005,.55,.35,x>vx?7:8); ink([[x,yF],pt(x,yF,kE)],H*.006,.6,.4,x>vx?9:10); ink([[x,yC],pt(x,yC,1.5)],H*.009,.55,.4,x>vx?11:12); }
  if(sp.win===false) return;
  const [x,y,w,h]=L.win, [ox,oy,ow,oh]=L.winO, wc=R.wc;
  // the wall's thickness round the opening, on the sides the eye can see
  const F=[]; if(x<vx) F.push([[[x,y],[ox,oy],[ox,oy+oh],[x,y+h]],.14]); if(x+w>vx) F.push([[[x+w,y],[ox+ow,oy],[ox+ow,oy+oh],[x+w,y+h]],.14]);
  if(y<vy) F.push([[[x,y],[x+w,y],[ox+ow,oy],[ox,oy]],.22]); if(y+h>vy) F.push([[[x,y+h],[x+w,y+h],[ox+ow,oy+oh],[ox,oy+oh]],.04]);
  for(const [P,d] of F){ const p=roomPoly(P); g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(wc,.42); g.fill(p); g.fillStyle=rgba(K,d); g.fill(p); }
  // the lattice in its frame, set in the outer face of the wall; the wall's edge hides what lies behind it
  g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip();
  const wv=(a,b,sd)=>{ const r2=mulberry(sd), P=[]; for(let i=0;i<=6;i++){ const u=i/6; P.push([a[0]+(b[0]-a[0])*u+(r2()-.5)*H*.003,a[1]+(b[1]-a[1])*u+(r2()-.5)*H*.003]); } return P; };
  const lv=sp.lattice??(seed%3), X=ox, Y=oy, Wl=ow, Hl=oh;
  if(lv===1){ for(let k=1;k<10;k++) ink(wv([X+Wl*k/10,Y],[X+Wl*k/10,Y+Hl],k+20),Math.max(1,H*.0035),.6,.15,k+20); ink(wv([X,Y+Hl*.5],[X+Wl,Y+Hl*.5],41),Math.max(1,H*.004),.6,.15,41); }
  else if(lv===2){ // cracked-ice lattice: points on a jittered grid, each joined to its three nearest: a net of small many-sided cells, the frame closing them in
    const r3=mulberry(seed*7+3), pts=[], nx=7, ny=5; for(let i=0;i<=nx;i++) for(let j=0;j<=ny;j++){ const ex=i===0||i===nx, ey=j===0||j===ny; pts.push([X+Wl*(i/nx+(ex?0:(r3()-.5)*.1)),Y+Hl*(j/ny+(ey?0:(r3()-.5)*.14))]); }
    const seen=new Set(); for(let k=0;k<pts.length;k++){ const p=pts[k], ds=pts.map((q,j)=>[Math.hypot(q[0]-p[0],q[1]-p[1]),j]).filter(d=>d[1]!==k).sort((a,b)=>a[0]-b[0]).slice(0,3);
      for(const [,j] of ds){ const id=Math.min(k,j)+'_'+Math.max(k,j); if(seen.has(id)) continue; seen.add(id); const q=pts[j]; if((p[0]===q[0]&&(p[0]===X||p[0]===X+Wl))||(p[1]===q[1]&&(p[1]===Y||p[1]===Y+Hl))) continue; ink([p,q],Math.max(1,H*.0032),.55,.12,60+k); } } }
  else { for(let k=1;k<6;k++) ink(wv([X+Wl*k/6,Y],[X+Wl*k/6,Y+Hl],k+20),Math.max(1,H*.004),.6,.15,k+20);
    for(let k=1;k<4;k++) ink(wv([X,Y+Hl*k/4],[X+Wl,Y+Hl*k/4],k+40),Math.max(1,H*.004),.6,.15,k+40); }
  const fw=H*.011; ink([[X,Y],[X+Wl,Y]],fw,.8,.35,1); ink([[X,Y+Hl],[X+Wl,Y+Hl]],fw,.8,.35,2); ink([[X,Y],[X,Y+Hl]],fw,.8,.35,3); ink([[X+Wl,Y],[X+Wl,Y+Hl]],fw,.8,.35,4);
  g.restore();
  // the edge of the wall round the opening
  const ew=H*.006; ink([[x,y],[x+w,y]],ew,.75,.3,31); ink([[x,y+h],[x+w,y+h]],ew,.75,.3,32); ink([[x,y],[x,y+h]],ew,.75,.3,33); ink([[x+w,y],[x+w,y+h]],ew,.75,.3,34);
  for(const [a,b] of [[[x,y],[ox,oy]],[[x+w,y],[ox+ow,oy]],[[x,y+h],[ox,oy+oh]],[[x+w,y+h],[ox+ow,oy+oh]]]) if(a[0]>=x-1&&b[0]>=x-1&&a[0]<=x+w+1&&b[0]<=x+w+1&&b[1]>=y-1&&b[1]<=y+h+1) ink([a,b],H*.003,.5,.3,35);
  // a rolled bamboo blind hanging inside the opening under its head
  { const by=y+h*.02, bh=h*.07; g.fillStyle=rgba([178,150,96],.55); g.beginPath(); g.moveTo(x-w*.02,by); g.bezierCurveTo(x+w*.3,by-bh*.2,x+w*.7,by+bh*.15,x+w*1.02,by); g.lineTo(x+w*1.02,by+bh); g.bezierCurveTo(x+w*.7,by+bh*1.15,x+w*.3,by+bh*.85,x-w*.02,by+bh); g.closePath(); g.fill();
    for(let k=0;k<4;k++) ink(wv([x-w*.02,by+bh*(.2+k*.22)],[x+w*1.02,by+bh*(.2+k*.22)],k+60),Math.max(.8,H*.0022),.5,.1,k+60); ink(wv([x+w*.3,by+bh],[x+w*.3,by+bh*2.2],70),Math.max(.8,H*.002),.6,0,70); ink(wv([x+w*.7,by+bh],[x+w*.7,by+bh*2.4],71),Math.max(.8,H*.002),.6,0,71); } }
// The light of the room. The sun comes in through the window along a direction of its own for the time of day (c: how far forward it
// travels for each unit it falls; sg: how far sideways, toward the middle of the room): every point of the window throws its light onto the
// floor, so the patch is the window's own shape laid down on the floor, the lattice's bars as shadows in it. By day it lies short below
// the window; at dawn and dusk the sun is low, so it is long, warm and slanting. None under rain or snow; at night none (the moon's light,
// when a moon is out, is a faint cool hole in the dark instead).
function roomSun(L,R,W,H,tm){ if(!L.winV||!(L.win[2]>2)) return null; const [x,y,w,h]=L.win, mid=x+w/2<W/2?1:-1;
  const c=tm==='dusk'?.95:tm==='dawn'?.85:tm==='night'?.7:.55, sg=(tm==='dusk'||tm==='dawn'?.32:.12)*mid;
  const F=(X,Y)=>{ const hh=R.yF-Y, d=Math.min(W*.6,hh*c), k=W/(W-d); return R.pt(X+hh*sg,R.yF,k); };
  return {F,poly:[F(x,y+h),F(x+w,y+h),F(x+w,y),F(x,y)]}; }
// a soft-edged polygon (build time): a canvas around it, the shape filled through a blur; a = its alpha, col its colour
function softPoly(P,col,a,blur){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(const [x,y] of P){ x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y); }
  const m=blur*3+2; x0-=m; y0-=m; x1+=m; y1+=m; const [c,g]=mk(Math.max(2,x1-x0),Math.max(2,y1-y0)); g.translate(-x0,-y0);
  soft(g,blur,rgba(col,a),(q,f)=>{ q.fillStyle=f; q.fill(roomPoly(P)); }); c.x0=x0; c.y0=y0; return c; }
// the patch of sunlight on the floor (in the room's middle layer), with the lattice's shadow in it
function roomPatch(g,sp,L,R,W,H,tm,seed){ if(tm==='night'||sp.wx||sp.win===false) return; const S=roomSun(L,R,W,H,tm); if(!S) return;
  const col=tm==='dusk'?[255,190,112]:tm==='dawn'?[252,206,160]:[255,252,236], a=tm==='day'?.42:.42, c=softPoly(S.poly,col,a,H*.012);
  g.save(); g.clip(R.floor); put(g,c,c.x0,c.y0);
  const [x,y,w,h]=L.winO, lv=sp.lattice??(seed%3); if(lv!==2){ const nv=lv===1?10:6, nh=lv===1?2:4; g.strokeStyle=rgba(K,.07); g.lineWidth=Math.max(1,H*.004); g.beginPath();
    for(let k=1;k<nv;k++){ const X=x+w*k/nv, a0=S.F(X,y+h), b0=S.F(X,y); g.moveTo(a0[0],a0[1]); g.lineTo(b0[0],b0[1]); }
    for(let k=1;k<nh;k++){ const Y=y+h*k/nh, a0=S.F(x,Y), b0=S.F(x+w,Y); g.moveTo(a0[0],a0[1]); g.lineTo(b0[0],b0[1]); } g.stroke(); }
  g.restore(); }
// The dark of a night room (and the dimness of dusk and dawn): one layer laid over the whole room after everything in it, with soft holes
// where light is: the window and the doorway, the sun's or the moon's patch, and a pool round every lamp, candle or fire, on the wall and
// on the floor at its foot, so that what stands near a lamp is lit on the side toward it and the corners stay dark. Each light also has a
// warm glow, laid on after the dark with the flame's flicker; a light that is lit or put out during the scene has its hole filled in
// (a "plug") while it is out. All of it is built here, once; a frame lays the layer down and the glows over it (roomNight in stage.js).
const LIGHT_T={lamp2:1,lamps:1,pot:1,ding:1,stove:1,torch:1};
function roomLight(sp,L,W,H){ const tm=sp.tm||'day', R=L.room; if(!R) return; const N=tm==='night'?1:tm==='dusk'?.4:tm==='dawn'?.3:0;
  const lights=[]; (sp.a||[]).forEach(([ty,o],i)=>{ // a ghost (a vision, a dream, the dead) is pale and haloed: it keeps its light in the dark, without a lamp's glow
    if(o.ghost&&o.z!=='sky'&&!Array.isArray(o.x)&&!Array.isArray(o.y)){ lights.push({i,ty:'ghost',x:(o.x??.5)*W,y:(o.y==='g'?H*.9:o.y==='r'?H*.6:(o.y??.8)*H)-H*.12,fy:null,R:H*(o.halo||.22)*1.15,k:.75,ghost:1}); return; }
    if(!LIGHT_T[ty]||o.ghost||o.z==='sky'||o.lit===false) return; const V=v=>Array.isArray(v)?v[0]:v, x=V(o.x??.5)*W, y=(typeof V(o.y)==='number'?V(o.y):.8)*H+H*(o.dy||0);
    if(ty==='lamp2'){ const h=H*(V(o.ss)||.3); lights.push({i,ty,x,y:y-h*1.05,fy:y,R:Math.max(h*1.25,H*.3),k:1,h}); }
    else if(ty==='torch'){ const h=H*(V(o.ss)||.12); lights.push({i,ty,x:x+h*.12,y:y-h*1.1,fy:y,R:h*2.6,k:1}); }
    else if(ty==='lamps'){ const n=o.n||8, x1=V(o.x1??o.x)*W; for(let k=0;k<n;k++) lights.push({i,ty,x:lerp(x,x1,(k+.5)/n),y:y+Math.sin(k*1.7)*H*.02,fy:null,R:H*.13,k:.8}); }
    else { const s=H*(V(o.ss)||(ty==='stove'?.2:.1)); lights.push({i,ty,x,y:y-s*(ty==='stove'?.3:.15),fy:y,R:Math.max(s*2.2,H*.16),k:.85}); } });
  L.lights=lights; L.lightN=N;
  // the glow of each light, added ('lighter') with the flame's flicker: in a room with a dark layer only a small glow round the flame (the
  // wide warm pool is in the layer itself); in a day room that a 'dark' actor darkens, the whole pool, on the wall and on the floor at its foot
  for(const l of lights){ if(l.ghost) continue; const big=N<=0, r=l.R*(big?.85:.42), dy=big&&l.fy!=null?Math.max(0,l.fy-l.y):0, [c,g]=mk(r*2,r*2+dy*.6), gr=g.createRadialGradient(r,r,0,r,r,r);
    gr.addColorStop(0,`rgba(255,196,120,${big?.36:.3})`); gr.addColorStop(.35,`rgba(255,186,110,${big?.14:.12})`); gr.addColorStop(1,'rgba(255,180,100,0)'); g.fillStyle=gr; g.fillRect(0,0,r*2,r*2);
    if(dy){ g.save(); g.translate(r,r+dy); g.scale(1,.26); const pg=g.createRadialGradient(0,0,0,0,0,r*.8); pg.addColorStop(0,'rgba(255,190,110,.2)'); pg.addColorStop(1,'rgba(255,190,110,0)'); g.fillStyle=pg; g.fillRect(-r,-r,r*2,r*2); g.restore(); }
    l.glow=c; l.gx=l.x-r; l.gy=l.y-r; }
  if(N<=0) return; // a day room: no layer of its own (a 'dark' actor darkens it, and its lights glow over that)
  const M=L.M, Wd=W+M*2, col=tm==='night'?[14,18,32]:tm==='dusk'?[46,30,22]:[30,30,44], A=tm==='night'?.5:tm==='dusk'?.22:.17;
  const [c,g]=mk(Wd,H); g.translate(M,0); g.fillStyle=rgba(col,A); g.fillRect(-M,0,Wd,H);
  g.globalCompositeOperation='destination-out';
  const hole=(P,a,blur)=>{ const pc=softPoly(P,[0,0,0],a,blur); put(g,pc,pc.x0,pc.y0); };
  const openR=[L.winV,L.doorV].filter(V=>V&&V[2]>2);
  for(const [x,y,w,h] of openR) hole([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],.62,H*.006);
  // furniture standing in front of the window or the doorway hides it: over it the dark is laid back (its own silhouette, tinted)
  if(openR.length){ g.save(); g.globalCompositeOperation='source-over'; const cl=new Path2D(); for(const [x,y,w,h] of openR) cl.rect(x,y,w,h); g.clip(cl);
    (sp.a||[]).forEach(([ty,o],i)=>{ if(o.ghost||o.z==='sky'||Array.isArray(o.x)||Array.isArray(o.y)||Array.isArray(o.s)||Array.isArray(o.ss)) return;
      const x=(o.x??.5)*W, y=(o.y==='g'?R.yF:typeof o.y==='number'?o.y*H:R.yF)+H*(o.dy||0), cv=L.spr&&L.spr[i]?L.spr[i]:ty==='bed'&&typeof bedCanvas==='function'?bedCanvas(o,i,x,y,W,H,L):ty==='bookcase'&&typeof bookcaseCanvas==='function'?bookcaseCanvas(o,i,x,y,W,H,L,o.dir||1):null; if(!cv) return;
      const x0=x-cv.ax, y0=y-cv.ay; if(!openR.some(([a,b,w,h])=>x0<a+w&&x0+cv.cw>a&&y0<b+h&&y0+cv.ch>b)) return;
      const [tc,tg]=mk(cv.cw,cv.ch); tg.drawImage(cv,0,0,cv.cw,cv.ch); tg.globalCompositeOperation='source-in'; tg.fillStyle=rgba(col,A*.85); tg.fillRect(0,0,cv.cw,cv.ch); g.drawImage(tc,x0,y0,cv.cw,cv.ch); tc.width=tc.height=1; });
    g.restore(); }
  // the inscription's column is left lighter, as a painter leaves the paper bare where the poem will be written
  { const cx=(sp.side||'right')==='right'?W*.92:W*.08; g.save(); g.translate(cx,H*.36); g.scale(1,3.2); const gr=g.createRadialGradient(0,0,0,0,0,W*.15); gr.addColorStop(0,'rgba(0,0,0,.5)'); gr.addColorStop(.55,'rgba(0,0,0,.3)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(-W*.15,-W*.15,W*.3,W*.3); g.restore(); }
  { const S=sp.win!==false&&!sp.wx?roomSun(L,R,W,H,tm):null, moon=(sp.a||[]).some(a=>a[0]==='moon'&&!(a[1].z==='fg'))&&!(sp.a||[]).some(a=>a[0]==='beam'); if(S&&(tm!=='night'||moon)){ g.save(); g.clip(R.floor); hole(S.poly,tm==='night'?.35:.6,H*.014); g.restore(); } }
  const holeR=(x,y,r,a,sy)=>{ g.save(); g.translate(x,y); g.scale(1,sy); const gr=g.createRadialGradient(0,0,0,0,0,r); gr.addColorStop(0,`rgba(0,0,0,${a})`); gr.addColorStop(.4,`rgba(0,0,0,${a*.62})`); gr.addColorStop(.75,`rgba(0,0,0,${a*.2})`); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(-r,-r,r*2,r*2); g.restore(); };
  const warm=(x,y,r,a,sy)=>{ g.save(); g.globalCompositeOperation='source-over'; g.translate(x,y); g.scale(1,sy); const gr=g.createRadialGradient(0,0,0,0,0,r); gr.addColorStop(0,`rgba(255,190,112,${a})`); gr.addColorStop(.45,`rgba(255,184,106,${a*.45})`); gr.addColorStop(1,'rgba(255,180,100,0)'); g.fillStyle=gr; g.fillRect(-r,-r,r*2,r*2); g.restore(); };
  for(const l of lights){ holeR(l.x,l.y,l.R,.92*l.k,1); if(l.fy!=null) holeR(l.x,l.fy,l.R*.9,.7*l.k,.3); if(!l.ghost){ warm(l.x,l.y,l.R*.95,.1*l.k,1); if(l.fy!=null) warm(l.x,l.fy,l.R*.75,.1*l.k,.3); }
    // the plug that fills this light's hole again while it is not lit (a lamp lit with line 2, or put out)
    const o=sp.a[l.i][1]; if(o.t&&(o.t[0]>0||o.t[1]<(sp.dur||14))){ const r=l.R, dy=l.fy!=null?l.fy-l.y:0, [pc,pg]=mk(r*2,r*2+dy*1.3), cy=r;
      const st=(q,u,a)=>q.addColorStop(u,rgba(col,A*a/(1-A+A*a)));
      let gr=pg.createRadialGradient(r,cy,0,r,cy,r); st(gr,0,.92*l.k); st(gr,.4,.92*l.k*.62); st(gr,.75,.92*l.k*.2); st(gr,1,0); pg.fillStyle=gr; pg.fillRect(0,0,r*2,r*2);
      if(l.fy!=null){ pg.save(); pg.translate(r,cy+dy); pg.scale(1,.3); gr=pg.createRadialGradient(0,0,0,0,0,r*.9); st(gr,0,.7*l.k); st(gr,.4,.7*l.k*.62); st(gr,1,0); pg.fillStyle=gr; pg.fillRect(-r,-r,r*2,r*2); pg.restore(); }
      l.plug=pc; l.px=l.x-r; l.py=l.y-cy; } }
  g.globalCompositeOperation='source-over';
  L.nightOv=c; }
// a hand-ruled line (as ix_hand in props.js, which loads later)
const ix_hand0=(P,amp,seed)=>{ const r=mulberry(seed), out=[]; for(let i=0;i<P.length-1;i++){ const a=P[i], b=P[i+1], d=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(2,Math.ceil(d/Math.max(4,amp*30))); for(let j=0;j<n;j++){ const u=j/n; out.push([a[0]+(b[0]-a[0])*u+(r()-.5)*amp,a[1]+(b[1]-a[1])*u+(r()-.5)*amp]); } } out.push(P[P.length-1].slice(0,2)); return out; };
function buildSet(sp,W,H,seed){
  const L={M:W*.05}, M=L.M, r=mulberry(seed), k6=H/600, Wd=W+M*2, S=sp.s||'river', tm=sp.tm||'day';
  const lay=()=>{ const [c,g]=mk(Wd,H); g.translate(M,0); return [c,g]; };
  const wet=S==='river'||S==='shore'||S==='town'||S==='gorge', hz=sp.hz??(S==='shore'?.5:S==='town'?.62:S==='gorge'?.64:.52); L.hz=hz;
  RTINT=tm==='night'?0:sp.wx==='snow'?.3:1; const mk_=tm==='night'?.4:1;
  // weather that comes (or goes) during the scene: L.late holds the clear sky and the weather's layers, drawn by stage.js under the land
  const late=!!(sp.wxt&&(sp.wx==='rain'||sp.wx==='storm'||sp.wx==='snow'));
  let [c,g]=lay(); L.bg=c;
  if(late){ const [cc,cg]=sp.wx==='snow'||S==='room'?[null,null]:mk(Wd,H), q={g:null,c:cg}; skyTone(null,Wd,H,tm,sp.wx,r,q); // (snow has no clouds, a room none on its walls)
    let cl=null; if(q.bot){ const ch=Math.min(H,Math.ceil(q.bot)); [cl]=mk(Wd,ch); cl.getContext('2d').drawImage(cc,0,0,cc.cw,cc.ch); } if(cc) cc.width=cc.height=1;
    L.late={Wd,tm,tone:S==='room'?(sp.wx==='snow'?.05:.1):sp.wx==='storm'?0:.12,cl}; }
  else if(S!=='room'){ g.save(); g.translate(-M,0); skyTone(g,Wd,H,tm,sp.wx,r); g.restore(); }
  if(S==='room'){
    // the room in perspective (roomGeo): plaster walls and ceiling, the window an opening in the back wall with the view beyond it
    const R=L.room=roomGeo(sp,W,H); L.hz=R.hz;
    const wn=sp.win===false?[-1,-1,.001,.001]:sp.win||[.56,.13,.3,.38]; L.win=[W*wn[0],H*wn[1],W*wn[2],H*wn[3]]; if(sp.win!==false) roomWin(L,R);
    roomShell(g,sp,L,R,W,H,tm,r,seed);
    if(!late&&(sp.wx==='rain'||sp.wx==='storm'||sp.wx==='snow')){ g.fillStyle=rgba(K,sp.wx==='snow'?.05:.1); g.fillRect(-W,0,W*3,H); } // a wet day dims the room
    if(sp.win!==false){ const [vx0,vy0,vw,vh]=L.winV, vclip=x=>{ x.beginPath(); x.rect(vx0,vy0,vw,vh); x.clip(); };
      g.save(); vclip(g); g.fillStyle=rgba(P2,1); g.fillRect(vx0,vy0,vw,vh); roomSky(g,W,H,tm,R.hz);
      if(tm==='night'&&!sp.wx){ const rs=mulberry(seed*5+1); for(let k=0;k<26;k++){ const sx=vx0+rs()*vw, sy=vy0+rs()*vh, a=.35+rs()*.6; if(sy>H*R.hz) continue; g.fillStyle=rgba(P2,a); g.beginPath(); g.arc(sx,sy,(.5+rs()*1.1)*k6,0,6.283); g.fill(); } }
      if(sp.view!=='sky'){ const rg=ridge(W,H,{base:R.hz+.012,amp:.09,freq:3,seed:seed+1,dark:tm==='night'?.85:.5,fade:.14,tex:.1}); put(g,rg.c,-M,0); }
      if(!late) roomWeather(g,W,H,sp.wx,vx0,vy0,vw,vh,seed);
      g.restore();
      if(late){ const [ov,og]=mk(L.win[2],L.win[3]); og.translate(-L.win[0],-L.win[1]); og.save(); vclip(og); roomWeather(og,W,H,sp.wx,vx0,vy0,vw,vh,seed); og.restore(); // the weather beyond the window in its own layer, laid over the clear view as it comes
        Object.assign(L.late,{room:1,bg0:c,ov,ox:L.win[0]+M,oy:L.win[1]}); [c,g]=lay(); L.bg=c; }
      // the daylight round the window, on the wall only
      { const [wx,wy,ww,wh]=L.win, cx=wx+ww/2, cy=wy+wh/2, rr=Math.max(ww,wh)*1.25, gl=g.createRadialGradient(cx,cy,Math.min(ww,wh)*.4,cx,cy,rr), wet=sp.wx&&!late?.5:1; gl.addColorStop(0,rgba(P2,(tm==='night'?.08:.26)*wet)); gl.addColorStop(1,rgba(P2,0));
        g.save(); const cp=new Path2D(); cp.addPath(R.back); cp.rect(wx,wy,ww,wh); g.clip(cp,'evenodd'); g.fillStyle=gl; g.fillRect(cx-rr,cy-rr,rr*2,rr*2); g.restore(); } }
    else if(late){ const [ov]=mk(1,1); Object.assign(L.late,{room:1,bg0:c,ov,ox:0,oy:0}); [c,g]=lay(); L.bg=c; }
  } else {
    const far=sp.far||(S==='gorge'?'peaks':S==='mist'||S==='sky'?'none':'hills');
    if(far==='peaks'){ for(let k=0;k<6;k++){ const px=W*(.06+k*.18+(r()-.5)*.05), ty=H*(.18+r()*.2), pw=W*(.06+r()*.05); place(g,pillar({x:px,ty,by:H*(hz+.04),w:pw,seed:seed+k,dark:.36,tex:.15,top:.5,dome:.3,fade:.55})); (L.lands||(L.lands=[])).push({f:x=>Math.abs(x-px)<pw*.42?ty+H*.012:H*2,layer:'bg'}); } }
    else if(far!=='none') farLand(g,W,H,M,far,S,wet,hz,seed,r,sp,L);
    // mist lies along the feet of the far hills and drifts: [y, height, strength, phase, speed], drawn every frame over the far layer
    L.drift=[]; if(!wet) L.drift.push([H*.6,H*.08,.6*(tm==='night'?.7:1),r(),.004]); else if(S!=='gorge'&&far!=='none') L.drift.push([H*(hz-.014),H*.03,.42*mk_,r(),.003]);
    if(S==='mist'){ L.drift.push([H*.35,H*.12,.8,r(),.005]); L.drift.push([H*.8,H*.12,.8,r(),-.004]); }
  }
  [c,g]=lay(); L.mid=c;
  if(wet){ L.water=H*hz; { // the water: night darkens it, dusk and dawn lay the sky's colour on it, by day it deepens a little toward the viewer; a band of light under the far shore
      const y0=H*hz, gr=g.createLinearGradient(0,y0,0,H), NI=[26,32,46];
      if(tm==='night'){ gr.addColorStop(0,rgba(NI,.16)); gr.addColorStop(1,rgba(NI,.08)); }
      else if(tm==='dusk'){ gr.addColorStop(0,'rgba(190,120,70,.13)'); gr.addColorStop(.35,'rgba(170,120,90,.05)'); gr.addColorStop(1,rgba(QING,.07)); }
      else if(tm==='dawn'){ gr.addColorStop(0,'rgba(214,150,110,.11)'); gr.addColorStop(.35,'rgba(200,150,120,.04)'); gr.addColorStop(1,rgba(QING,.06)); }
      else { gr.addColorStop(0,rgba(QING,0)); gr.addColorStop(.3,rgba(QING,.035)); gr.addColorStop(1,rgba(QING,.1)); }
      g.fillStyle=gr; g.fillRect(-M,y0,Wd,H-y0);
      if(S!=='gorge'){ const lg=g.createLinearGradient(0,y0,0,y0+H*.05); lg.addColorStop(0,rgba(P2,0)); lg.addColorStop(.35,rgba(P2,tm==='night'?.1:.5)); lg.addColorStop(1,rgba(P2,0)); g.fillStyle=lg; g.fillRect(-M,y0,Wd,H*.05); } }
    if(S!=='gorge') stroke(g,[[-M,H*hz],[W*.5,H*hz+1],[W+M,H*hz]],{w:1.2*k6,k:.45,h:.5,e:.5,tp:1,dry:.6,seed}); }
  if(S==='gorge'){ for(const [x,sd] of [[-.06,1],[.1,1],[.9,-1],[1.06,-1]]){ const ty=-H*.2+r()*H*.15, pw=W*(.2+r()*.06); place(g,pillar({x:W*x,ty,by:H*1.05,w:pw,seed:seed+20+(x*10|0),dark:.95,tex:.35,top:.75,dome:.15,fade:.25,side:sd})); (L.lands||(L.lands=[])).push({f:xx=>Math.abs(xx-W*x)<pw*.45?ty:H*2,layer:'mid'}); } }
  if(sp.flat){ const fy=H*(sp.hz??.56), gr=g.createLinearGradient(0,fy,0,H); gr.addColorStop(0,rgba(K,.03)); gr.addColorStop(1,rgba(K,.1)); g.fillStyle=gr; g.fillRect(-M,fy,Wd,H-fy); for(let k=0;k<12;k++){ const y0=fy+(H-fy)*Math.pow((k+.5)/12,1.6), x0=W*(r()*.7), x1=x0+W*(.2+r()*.4); stroke(g,[[x0,y0],[x1,y0+H*.002]],{w:1.1*k6,k:.25,h:.5,e:.5,tp:1,dry:.6,seed:k+90}); } L.ground=()=>H*.95; }
  else   if(S==='valley'||S==='field'){ const rg=ridge(W,H,{base:sp.rbase??.8,amp:sp.amp??(S==='field'?.28:.38),freq:sp.rfreq??1.5,ridged:S!=='field',peakAt:(W*(sp.fx??.5)+M)/W,seed:seed+2,dark:.78,fade:.3,tex:.28}); put(g,rg.c,-M,0); L.ridge=x=>rg.yAt(x+M); (L.lands||(L.lands=[])).push({f:L.ridge,layer:'mid'});
    if(S==='field') for(let k=0;k<9;k++){ const y0=H*(.6+k*.035), x0=W*(.1+r()*.3), x1=x0+W*(.25+r()*.3); stroke(g,bz(x0,y0,x0+(x1-x0)*.3,y0-H*.02,x0+(x1-x0)*.7,y0-H*.02,x1,y0,16),{w:1.2*k6,k:.4,h:.5,e:.5,tp:1,dry:.6,seed:k}); } }
  if(S==='peaks'){ const fx=sp.fx??.5; [-.13,0,.13].forEach((dx,k)=>{ const ty=H*(.08+r()*.2-(k===1?.05:0)), pw=W*(.11+r()*.06), px=W*(fx+dx); place(g,pillar({x:px,ty,by:H*1.04,w:pw,seed:seed+30+k,dark:.9,tex:.3,top:.6,dome:.3,fade:.35,side:dx<0?-1:1})); (L.lands||(L.lands=[])).push({f:x=>Math.abs(x-px)<pw*.42?ty+H*.01:H*2,layer:'mid'}); }); }
  if(S==='town'){ const tx=sp.tx??.5, rg=ridge(W,H,{base:hz+.01,amp:.16,freq:1.4,peakAt:(W*tx+M)/W,seed:seed+3,dark:.55,fade:.03,tex:.2}); put(g,rg.c,-M,0); L.ridge=x=>rg.yAt(x+M); (L.lands||(L.lands=[])).push({f:L.ridge,layer:'mid'}); }
  if(S==='room'){ roomMid(g,sp,L,L.room,W,H,tm,seed);
    if(sp.bed===true){ g.save(); g.translate(W*.26,H*.8); figDraw(g,'couch',0,0,W*.2,1,{paint:true}); g.restore(); } }
  if(typeof SETX!=='undefined') SETX.forEach(f=>f(g,W,H,sp,L,'mid'));
  [c,g]=lay(); L.fg=c;
  if((S==='shore'||S==='valley'||S==='field'||sp.bank)&&!sp.flat){ const bank=ridge(W,H,{base:sp.bankY??.93,amp:.06,freq:1.3,seed:seed+7,dark:.72,fade:.07,tex:.3,pools:12,moss:.045}); put(g,bank.c,-M,0); L.ground=x=>bank.yAt(x+M); L.hasBank=1; }
  if(S==='room'){ L.ground=()=>H*.8; if(!sp.cols) L.fgEmpty=1; } // (a room's front layer holds only its columns)
  if(typeof SETX!=='undefined') SETX.forEach(f=>f(g,W,H,sp,L,'fg'));
  if(S!=='room'&&typeof skyClips==='function') skyClips(L,W,H,sp);
  return L;
}

/* ============ directed scenes: static props, prerendered as sprites ============ */
function wallTown(g,s,seed){ const r=mulberry(seed), w=s*1.2;
  g.fillStyle=rgba(P2,.95); g.fillRect(-w,-s*.22,w*2,s*.22); g.fillStyle=rgba(K,.12); g.fillRect(-w,-s*.22,w*2,s*.22);
  stroke(g,[[-w,-s*.22],[w,-s*.22]],{w:s*.02,k:.8,h:1,e:.8,tp:1,dry:.35,seed}); stroke(g,[[-w,0],[w,0]],{w:s*.015,k:.6,h:1,e:.8,tp:1,dry:.45,seed:seed+1});
  g.fillStyle=rgba(K,.75); for(let x=-w;x<w;x+=s*.07) g.fillRect(x,-s*.26,s*.04,s*.04);
  g.fillStyle=rgba(K,.55); g.beginPath(); g.moveTo(-s*.07,0); g.lineTo(-s*.07,-s*.1); g.quadraticCurveTo(0,-s*.17,s*.07,-s*.1); g.lineTo(s*.07,0); g.closePath(); g.fill();
  inkHall(g,0,-s*.24,s*.34);
  for(let k=0;k<7;k++){ const x=(r()-.5)*w*1.8; if(Math.abs(x)<s*.25) continue; wash(g,roofPath(x,-s*.24-r()*s*.02,s*(.16+r()*.08),s*.07),K,.5,.6,.5); } }
function tracks(g,s){ for(let k=0;k<7;k++){ const x=-s+k*s*.32, y=Math.sin(k*1.3)*s*.06+(k%2?s*.05:-s*.05), sz=s*.06; g.fillStyle=rgba(K,.75);
  g.beginPath(); g.ellipse(x,y,sz*.7,sz*.55,0,0,6.283); g.fill(); for(let j=0;j<4;j++){ const a=-2.4+j*.55; g.beginPath(); g.ellipse(x+Math.cos(a)*sz*1.1+sz*.3,y+Math.sin(a)*sz*1.1,sz*.25,sz*.2,0,0,6.283); g.fill(); } } }
const SPRITES={ // [width, height] in units of s, then a painter with the base centre at the origin
  pav:[1.7,1.15,(g,s)=>inkHall(g,0,0,s)], tower:[1.7,1.95,(g,s)=>{ inkHall(g,0,0,s); g.fillStyle=rgba(P2,.95); g.fillRect(-s*.3,-s*.95,s*.6,s*.4); inkHall(g,0,-s*.78,s*.72); }],
  hut:[1.15,.8,(g,s,o)=>inkHut(g,0,0,s,o.seed||3)], temple:[2,1.3,(g,s)=>{ g.fillStyle=rgba(K,.12); g.fillRect(-s*.8,-s*.08,s*1.6,s*.08); stroke(g,[[-s*.85,0],[s*.85,0]],{w:s*.02,k:.75,h:1,e:.8,tp:1,dry:.4,seed:3}); inkHall(g,0,-s*.08,s*1.1); }],
  pagoda:[.8,1.2,(g,s)=>pagoda(g,0,0,s)], wall:[2.6,1,(g,s,o)=>wallTown(g,s,o.seed||4)], buddha:[1.4,1.25,(g,s)=>buddha(g,s)], books:[1.4,1.05,(g,s,o,env)=>books(g,s,o,env)], tents:[2,.6,(g,s)=>tents(g,s)], tracks:[2.4,.5,(g,s)=>tracks(g,s)],
  rock:[1.3,.75,(g,s,o)=>inkRock(g,0,0,s,s*(o.hr||.5),o.seed||5)], terrace:[1.6,.55,(g,s,o)=>{ inkRock(g,0,0,s*1.3,s*.3,o.seed||6); stroke(g,[[-s*.55,-s*.25],[s*.55,-s*.26]],{w:s*.02,k:.8,h:1,e:.8,tp:1,dry:.4,seed:6}); }],
  pine:[1.7,1.25,(g,s,o)=>inkPine(g,0,0,s,o.seed||7,o.lean||0)], tree:[1.5,1.25,(g,s,o)=>leafTree(g,0,0,s,o.seed||8,{lean:o.lean||0,autumn:o.autumn,bare:o.bare,blossom:o.blossom})],
  willow:[1.5,1.25,(g,s,o)=>{ const P=willowTrunk(g,0,0,s,o.seed||9); if(o.sink) willowStrands(g,P,s,0,0); else return (g2,t,wind,winter)=>willowStrands(g2,P,s,t,wind,winter); }], bamboo:[1.2,1.35,(g,s,o)=>{ const T=bambooStalks(g,0,0,s,o.seed||10,3); if(o.sink) bambooLeaves(g,T,s*.16,0,0); else return (g2,t,wind)=>bambooLeaves(g2,T,s*.16,t,wind); }],
  plum:[1.6,1.4,(g,s,o)=>plum(g,0,0,-Math.PI/2+(o.lean||.3),s,o.seed||11,!!o.red)]
};
/* ============ directed scenes: live actors ============ */
function flagW(g,px,py,s,t,ch,wind=1){ const fw=s*.6, fh=s*.4, N=10; g.beginPath();
  for(let k=0;k<=N;k++){ const f=k/N; g.lineTo(px+f*fw,py+Math.sin(f*4-t*6*wind)*fh*.1*f*wind); }
  for(let k=N;k>=0;k--){ const f=k/N; g.lineTo(px+f*fw*.94,py+fh+Math.sin(f*4-t*6*wind+.5)*fh*.12*f*wind); }
  g.closePath(); g.fillStyle=rgba(ZHU,.78); g.fill(); g.strokeStyle=rgba(K,.5); g.lineWidth=1; g.stroke();
  if(ch){ g.save(); g.translate(px+fw*.45,py+fh*.5); g.font=`${Math.round(fh*.55)}px ${BRUSH}`; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=rgba(P2,.95); g.fillText(ch,0,0); g.restore(); } }
function horseSil(g,x,y,s,ph,o={}){ g.save(); g.translate(x,y); g.scale(o.dir||1,1); g.fillStyle=rgba(K,o.a??.7); g.strokeStyle=rgba(K,o.a??.7); g.lineCap='round';
  g.beginPath(); g.ellipse(0,-s*.55,s*.32,s*.12,0,0,6.283); g.fill(); g.beginPath(); g.moveTo(s*.22,-s*.6); g.lineTo(s*.42,-s*.85); g.lineTo(s*.52,-s*.8); g.lineTo(s*.3,-s*.5); g.closePath(); g.fill();
  g.lineWidth=s*.05; for(const [hx,off] of [[.22,0],[.16,2],[-.2,1],[-.26,3]]){ const a=Math.sin(ph+off)*.6; g.beginPath(); g.moveTo(hx*s,-s*.5); g.lineTo(hx*s+Math.sin(a)*s*.25,-s*.5+Math.cos(a)*s*.25); g.lineTo(hx*s+Math.sin(a)*s*.25+Math.sin(a*1.5)*s*.22,-s*.5+Math.cos(a)*s*.25+s*.22); g.stroke(); }
  g.lineWidth=s*.04; g.beginPath(); g.moveTo(-s*.3,-s*.6); g.quadraticCurveTo(-s*.5,-s*.55,-s*.48,-s*.4); g.stroke();
  if(o.rider!==false){ g.beginPath(); g.ellipse(0,-s*.8,s*.07,s*.15,-.3,0,6.283); g.fill(); g.beginPath(); g.arc(s*.04,-s*.98,s*.06,0,6.283); g.fill(); g.lineWidth=s*.025; g.beginPath(); g.moveTo(-s*.15,-s*.6); g.lineTo(s*.55,-s*1.15); g.stroke(); }
  g.restore(); }
function arrows(g,x0,y0,x1,y1,t,n,rate,H=600){ g.lineCap='round'; const arc=Math.abs(x1-x0)*.15, k6=H/600, len=Math.max(.03,Math.min(.08,22*k6/Math.max(1,Math.hypot(x1-x0,y1-y0))));
  for(let k=0;k<n;k++){ const u=(t*rate+k/n)%1, at=v=>[lerp(x0,x1,v)+(k%3-1)*10*k6,lerp(y0,y1,v)-Math.sin(v*Math.PI)*arc+(k%2)*7*k6], p=at(u), q=at(Math.max(0,u-len));
    g.strokeStyle=rgba(K,.85); g.lineWidth=Math.max(1,1.4*k6); g.beginPath(); g.moveTo(p[0],p[1]); g.lineTo(q[0],q[1]); g.stroke(); g.strokeStyle=rgba(ZHU,.7); g.beginPath(); g.arc(q[0],q[1],Math.max(1,1.6*k6),0,6.283); g.stroke(); } }
function cloudPuff(s,seed){ const [c,g]=mk(s*1.6,s*.7), r=mulberry(seed); for(let k=0;k<5;k++) wash(g,blobPath(s*(.3+r()),s*(.32+r()*.12),s*(.18+r()*.15),s*(.09+r()*.06),seed+k,.2),K,.07,s*.035,.6); return c; }
function rays(g,x,y,W,H,t,a){ for(let k=0;k<5;k++){ const ang=.45+k*.2, len=H*1.3, w=W*.035*(1+k%2), fl=.6+.4*Math.sin(t*1.5+k*2); g.save(); g.translate(x,y); g.rotate(ang);
  const gr=g.createLinearGradient(0,0,len,0); gr.addColorStop(0,`rgba(240,196,130,${a*fl})`); gr.addColorStop(1,'rgba(240,196,130,0)'); g.fillStyle=gr; g.beginPath(); g.moveTo(0,0); g.lineTo(len,-w); g.lineTo(len,w); g.closePath(); g.fill(); g.restore(); } }
function talisman(g,W,H,t,P,wind){ for(const [x,y,s,sp,ph] of P){ const yy=((y*H*1.1+t*H*(.02+sp*.03))%(H*1.1))-H*.05, xx=(((x*W+Math.sin(t*.7+ph*6)*W*.03+t*W*.01*wind)%W)+W)%W, sz=(4+s*4)*H/600;
  g.save(); g.translate(xx,yy); g.rotate(t*(.6+ph)+ph*6); g.fillStyle=s<.5?'rgba(170,120,60,.6)':rgba(K,.45); g.beginPath(); g.ellipse(0,0,sz*1.5,sz*.75,0,0,6.283); g.fill();
  g.strokeStyle=rgba(ZHU,.9); g.lineWidth=.8; g.beginPath(); g.moveTo(-sz,0); g.lineTo(-sz*.5,-sz*.3); g.lineTo(0,sz*.2); g.lineTo(sz*.5,-sz*.3); g.lineTo(sz,0); g.moveTo(-sz*.2,-sz*.4); g.lineTo(-sz*.2,sz*.4); g.stroke(); g.restore(); } }
SPRITES.bells=[1.3,.95,(g,s)=>bellRack(g,s)]; SPRITES.scrolls=[1.2,.6,(g,s)=>scrolls(g,s)]; SPRITES.bridge=[1.25,.45,(g,s)=>archBridge(g,0,0,s)];
// env = {W,H,L}: the scene the sprite stands in, for painters that draw in perspective (they find the horizon and their own place from it)
function makeSprite(type,o,s,env){ const d=SPRITES[type], below=s*.26+6, w=s*d[0]*1.3+16, h=s*d[1]*1.35+below+8, [c,g]=mk(w,h); g.translate(w/2,h-below); const live=d[2](g,s,o,env); if(typeof live==='function') c.live=live; c.ax=w/2; c.ay=h-below; return c; }
