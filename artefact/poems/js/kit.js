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
function buildSet(sp,W,H,seed){
  const L={M:W*.05}, M=L.M, r=mulberry(seed), k6=H/600, Wd=W+M*2, S=sp.s||'river', tm=sp.tm||'day';
  const lay=()=>{ const [c,g]=mk(Wd,H); g.translate(M,0); return [c,g]; };
  const wet=S==='river'||S==='shore'||S==='town'||S==='gorge', hz=sp.hz??(S==='shore'?.5:S==='town'?.62:S==='gorge'?.64:.52); L.hz=hz;
  RTINT=tm==='night'?0:sp.wx==='snow'?.3:1; const mk_=tm==='night'?.4:1;
  // weather that comes (or goes) during the scene: L.late holds the clear sky and the weather's layers, drawn by stage.js under the land
  const late=!!(sp.wxt&&(sp.wx==='rain'||sp.wx==='storm'||sp.wx==='snow'));
  let [c,g]=lay(); L.bg=c;
  if(late){ const [cc,cg]=sp.wx==='snow'?[null,null]:mk(Wd,H), q={g:null,c:cg}; skyTone(null,Wd,H,tm,sp.wx,r,q); // (snow has no clouds)
    let cl=null; if(q.bot){ const ch=Math.min(H,Math.ceil(q.bot)); [cl]=mk(Wd,ch); cl.getContext('2d').drawImage(cc,0,0,cc.cw,cc.ch); } if(cc) cc.width=cc.height=1;
    L.late={Wd,tm,tone:sp.wx==='storm'?0:.12,cl}; }
  else { g.save(); g.translate(-M,0); skyTone(g,Wd,H,tm,sp.wx,r); g.restore(); }
  if(S==='room'){
    // the wall: plaster laid in as an uneven wash, warm by day and indigo at night, darker under the ceiling and in the corners
    { const night=tm==='night', wc=night?[30,34,48]:tm==='dusk'?[112,88,66]:tm==='dawn'?[112,96,84]:[104,96,82]; g.fillStyle=rgba(wc,night?.4:.27); g.fillRect(-M,0,Wd,H);
      for(let k=0;k<7;k++) wash(g,blobPath(W*(r()*1.1-.05),H*(.1+r()*.6),W*(.12+r()*.16),H*(.08+r()*.14),seed+60+k,.3),k%3?wc:P2,k%3?.05+r()*.05:.07,W*.03,0);
      let gr=g.createLinearGradient(0,0,0,H*.5); gr.addColorStop(0,rgba(K,night?.2:.13)); gr.addColorStop(1,rgba(K,0)); g.fillStyle=gr; g.fillRect(-M,0,Wd,H*.5);
      gr=g.createRadialGradient(W*.5,H*.5,W*.38,W*.5,H*.5,W*.75); gr.addColorStop(0,rgba(K,0)); gr.addColorStop(1,rgba(K,night?.2:.13)); g.fillStyle=gr; g.fillRect(-M,0,Wd,H); }
    const wn=sp.win===false?[-1,-1,.001,.001]:sp.win||[.56,.13,.3,.38]; L.win=[W*wn[0],H*wn[1],W*wn[2],H*wn[3]];
    const wclip=x=>{ x.beginPath(); x.rect(L.win[0]+M,L.win[1],L.win[2],L.win[3]); x.clip(); };
    g.save(); g.translate(-M,0); wclip(g); g.fillStyle=rgba(P2,1); g.fillRect(0,0,Wd,H);
    if(late){ const [oc,og]=mk(Wd,H); og.save(); wclip(og); skyTone(g,Wd,H,tm,sp.wx,r,{g:og,c:og}); og.restore(); g.restore(); // the window's sky clear, its grey and clouds in their own layer (cut to the window), the view on a new one
      const [ov]=mk(L.win[2],L.win[3]); ov.getContext('2d').drawImage(oc,-(L.win[0]+M),-L.win[1],oc.cw,oc.ch); oc.width=oc.height=1;
      Object.assign(L.late,{room:1,bg0:c,ov,ox:L.win[0]+M,oy:L.win[1]}); [c,g]=lay(); L.bg=c; g.save(); g.translate(-M,0); wclip(g); }
    else skyTone(g,Wd,H,tm,sp.wx,r);
    if(sp.view!=='sky'){ const rg=ridge(W,H,{base:(L.win[1]+L.win[3]*.85)/H,amp:.1,freq:3,seed:seed+1,dark:.5,fade:.2,tex:.1}); put(g,rg.c,0,0); } g.restore();
    if(sp.win!==false){ const [wx,wy,ww,wh]=L.win, cx=wx+ww/2, cy=wy+wh/2, rr=Math.max(ww,wh)*1.25, gl=g.createRadialGradient(cx,cy,Math.min(ww,wh)*.4,cx,cy,rr); gl.addColorStop(0,rgba(P2,tm==='night'?.1:.3)); gl.addColorStop(1,rgba(P2,0)); g.fillStyle=gl; g.fillRect(cx-rr,cy-rr,rr*2,rr*2); }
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
  else   if(S==='valley'||S==='field'){ const rg=ridge(W,H,{base:.8,amp:S==='field'?.28:.38,freq:1.5,ridged:S!=='field',peakAt:(W*(sp.fx??.5)+M)/W,seed:seed+2,dark:.78,fade:.3,tex:.28}); put(g,rg.c,-M,0); L.ridge=x=>rg.yAt(x+M); (L.lands||(L.lands=[])).push({f:L.ridge,layer:'mid'});
    if(S==='field') for(let k=0;k<9;k++){ const y0=H*(.6+k*.035), x0=W*(.1+r()*.3), x1=x0+W*(.25+r()*.3); stroke(g,bz(x0,y0,x0+(x1-x0)*.3,y0-H*.02,x0+(x1-x0)*.7,y0-H*.02,x1,y0,16),{w:1.2*k6,k:.4,h:.5,e:.5,tp:1,dry:.6,seed:k}); } }
  if(S==='peaks'){ const fx=sp.fx??.5; [-.13,0,.13].forEach((dx,k)=>{ const ty=H*(.08+r()*.2-(k===1?.05:0)), pw=W*(.11+r()*.06), px=W*(fx+dx); place(g,pillar({x:px,ty,by:H*1.04,w:pw,seed:seed+30+k,dark:.9,tex:.3,top:.6,dome:.3,fade:.35,side:dx<0?-1:1})); (L.lands||(L.lands=[])).push({f:x=>Math.abs(x-px)<pw*.42?ty+H*.01:H*2,layer:'mid'}); }); }
  if(S==='town'){ const tx=sp.tx??.5, rg=ridge(W,H,{base:hz+.01,amp:.16,freq:1.4,peakAt:(W*tx+M)/W,seed:seed+3,dark:.55,fade:.03,tex:.2}); put(g,rg.c,-M,0); L.ridge=x=>rg.yAt(x+M); (L.lands||(L.lands=[])).push({f:L.ridge,layer:'mid'}); }
  if(S==='room'){ const [x,y,w,h]=L.win, ink=(P,wd,k,d,sd)=>stroke(g,P,{w:wd,k,h:.9,e:.7,tp:1,dry:d,seed:sd});
    if(sp.win!==false){ ink([[x,y],[x+w,y]],H*.012,.8,.35,1); ink([[x,y+h],[x+w,y+h]],H*.012,.8,.35,2); ink([[x,y],[x,y+h]],H*.012,.8,.35,3); ink([[x+w,y],[x+w,y+h]],H*.012,.8,.35,4);
    // lattice laid in by hand: each bar a brush stroke that wavers a little; a rolled bamboo blind under the lintel
    const wv=(a,b,sd)=>{ const rr=mulberry(sd), P=[]; for(let i=0;i<=6;i++){ const u=i/6; P.push([a[0]+(b[0]-a[0])*u+(rr()-.5)*H*.003,a[1]+(b[1]-a[1])*u+(rr()-.5)*H*.003]); } return P; };
    const lv=sp.lattice??(seed%3);
    if(lv===1){ for(let k=1;k<10;k++) ink(wv([x+w*k/10,y],[x+w*k/10,y+h],k+20),Math.max(1,H*.0035),.6,.15,k+20); ink(wv([x,y+h*.5],[x+w,y+h*.5],41),Math.max(1,H*.004),.6,.15,41); }
    else if(lv===2){ // cracked-ice lattice: bars meeting at odd angles, every cell its own shape
      // points on a jittered grid, each joined to its three nearest: a net of small many-sided cells, the frame closing them in
      const rr=mulberry(seed*7+3), pts=[], nx=7, ny=5; for(let i=0;i<=nx;i++) for(let j=0;j<=ny;j++){ const ex=i===0||i===nx, ey=j===0||j===ny; pts.push([x+w*(i/nx+(ex?0:(rr()-.5)*.1)),y+h*(j/ny+(ey?0:(rr()-.5)*.14))]); }
      const seen=new Set(); for(let k=0;k<pts.length;k++){ const p=pts[k], ds=pts.map((q,j)=>[Math.hypot(q[0]-p[0],q[1]-p[1]),j]).filter(d=>d[1]!==k).sort((a,b)=>a[0]-b[0]).slice(0,3);
        for(const [,j] of ds){ const id=Math.min(k,j)+'_'+Math.max(k,j); if(seen.has(id)) continue; seen.add(id); const q=pts[j]; if((p[0]===q[0]&&(p[0]===x||p[0]===x+w))||(p[1]===q[1]&&(p[1]===y||p[1]===y+h))) continue; ink([p,q],Math.max(1,H*.0032),.55,.12,60+k); } } }
    else { for(let k=1;k<6;k++) ink(wv([x+w*k/6,y],[x+w*k/6,y+h],k+20),Math.max(1,H*.004),.6,.15,k+20);
    for(let k=1;k<4;k++) ink(wv([x,y+h*k/4],[x+w,y+h*k/4],k+40),Math.max(1,H*.004),.6,.15,k+40); }
    { const by=y+h*.02, bh=h*.07; g.fillStyle=rgba([178,150,96],.55); g.beginPath(); g.moveTo(x-w*.02,by); g.bezierCurveTo(x+w*.3,by-bh*.2,x+w*.7,by+bh*.15,x+w*1.02,by); g.lineTo(x+w*1.02,by+bh); g.bezierCurveTo(x+w*.7,by+bh*1.15,x+w*.3,by+bh*.85,x-w*.02,by+bh); g.closePath(); g.fill();
      for(let k=0;k<4;k++) ink(wv([x-w*.02,by+bh*(.2+k*.22)],[x+w*1.02,by+bh*(.2+k*.22)],k+60),Math.max(.8,H*.0022),.5,.1,k+60); ink(wv([x+w*.3,by+bh],[x+w*.3,by+bh*2.2],70),Math.max(.8,H*.002),.6,0,70); ink(wv([x+w*.7,by+bh],[x+w*.7,by+bh*2.4],71),Math.max(.8,H*.002),.6,0,71); } }
    ink([[-M,H*.08],[W+M,H*.08]],H*.02,.6,.4,5); ink([[-M,H*.8],[W+M,H*.8]],H*.008,.7,.4,6); { const fl=g.createLinearGradient(0,H*.8,0,H); fl.addColorStop(0,rgba([52,44,36],.26)); fl.addColorStop(.25,rgba([52,44,36],.14)); fl.addColorStop(1,rgba([52,44,36],.1)); g.fillStyle=fl; g.fillRect(-M,H*.8,Wd,H*.2);
      const sk=g.createLinearGradient(0,H*.765,0,H*.8); sk.addColorStop(0,rgba(K,0)); sk.addColorStop(1,rgba(K,.1)); g.fillStyle=sk; g.fillRect(-M,H*.765,Wd,H*.035); }
    if(sp.bed===true){ g.save(); g.translate(W*.26,H*.8); figDraw(g,'couch',0,0,W*.2,1,{paint:true}); g.restore(); } }
  if(typeof SETX!=='undefined') SETX.forEach(f=>f(g,W,H,sp,L,'mid'));
  [c,g]=lay(); L.fg=c;
  if((S==='shore'||S==='valley'||S==='field'||sp.bank)&&!sp.flat){ const bank=ridge(W,H,{base:sp.bankY??.93,amp:.06,freq:1.3,seed:seed+7,dark:.72,fade:.07,tex:.3,pools:12,moss:.045}); put(g,bank.c,-M,0); L.ground=x=>bank.yAt(x+M); L.hasBank=1; }
  if(S==='room') L.ground=()=>H*.8;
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
  pagoda:[.8,1.2,(g,s)=>pagoda(g,0,0,s)], wall:[2.6,1,(g,s,o)=>wallTown(g,s,o.seed||4)], buddha:[1.4,1.25,(g,s)=>buddha(g,s)], books:[1.4,1.05,(g,s)=>books(g,s)], tents:[2,.6,(g,s)=>tents(g,s)], tracks:[2.4,.5,(g,s)=>tracks(g,s)],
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
