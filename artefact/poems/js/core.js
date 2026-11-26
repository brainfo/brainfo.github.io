'use strict';
// Basics (colour, maths, noise), paper and grain, the first landscape kit and animated figures.

/* ============ basics ============ */
const BRUSH = '"LXGW WenKai TC","Poems Kai Extra","Kaiti TC","STKaiti","BiauKai","KaiTi","DFKai-SB","Noto Serif TC","Noto Serif CJK TC",serif';
const C = {
  ink:[30,28,25], qing:[52,92,108], lv:[78,124,98], zhe:[146,100,60], zhu:[194,62,38],
  sky:[66,78,98], warm:[238,168,104], lamp:[244,196,112], paper:[233,225,204], hi:[247,242,228],
  robe:[64,98,118], kasaya:[150,84,52]
};
const rgba = (c,a) => `rgba(${c[0]},${c[1]},${c[2]},${a<0?0:a>1?1:a})`;
const clamp = (v,a=0,b=1) => v<a?a:v>b?b:v;
const lerp = (a,b,t) => a+(b-a)*t;
const ease = x => x<.5 ? 2*x*x : 1-Math.pow(-2*x+2,2)/2;
const sstep = (a,b,x) => { const t=clamp((x-a)/(b-a)); return t*t*(3-2*t); };
function mulberry(a){ return () => { a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function noise1(seed){ const r=mulberry(seed*7919+13), v=new Float32Array(256); for(let i=0;i<256;i++) v[i]=r();
  return x => { const i=Math.floor(x), f=x-i, u=f*f*(3-2*f), a=v[i&255], b=v[(i+1)&255]; return a+(b-a)*u; }; }
function fbm(n,x,o=4){ let s=0,a=.5,f=1,m=0; for(let k=0;k<o;k++){ s+=a*n(x*f+k*17.3); m+=a; a*=.5; f*=2.07; } return s/m; }

const LS = (window.devicePixelRatio||1) > 1 ? 1.5 : 1;   // resolution for prerendered layers
function mk(w,h){ const c=document.createElement('canvas'); c.width=Math.ceil(w*LS); c.height=Math.ceil(h*LS); const g=c.getContext('2d'); g.scale(LS,LS); c.cw=w; c.ch=h; return [c,g]; }
function put(g,c,x=0,y=0){ g.drawImage(c,x,y,c.cw,c.ch); }

/* ============ paper & grain ============ */
function makePaper(W,H,xu){
  const [c,g]=mk(W,H), r=mulberry(7);
  g.fillStyle=xu?'rgb(242,239,231)':'rgb(233,225,204)'; g.fillRect(0,0,W,H);
  for(let k=0;k<40;k++){
    const x=r()*W, y=r()*H, rad=(.1+r()*.3)*Math.max(W,H), col=r()<.5?(xu?[222,214,196]:[205,190,160]):(xu?[250,248,242]:[246,241,226]), a=(xu?.05:.04)*r();
    const gr=g.createRadialGradient(x,y,0,x,y,rad); gr.addColorStop(0,rgba(col,a)); gr.addColorStop(1,rgba(col,0));
    g.fillStyle=gr; g.fillRect(0,0,W,H);
  }
  g.lineWidth=.6;
  const nf=Math.floor(W*H/700);
  for(let k=0;k<nf;k++){
    const x=r()*W, y=r()*H, l=4+r()*14, a=r()*Math.PI;
    g.strokeStyle=r()<.5?'rgba(160,140,105,.10)':'rgba(255,252,240,.2)';
    g.beginPath(); g.moveTo(x,y);
    g.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*4, y+Math.sin(a)*l*.5+(r()-.5)*4, x+Math.cos(a)*l, y+Math.sin(a)*l);
    g.stroke();
  }
  const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);
  v.addColorStop(0,'rgba(120,95,60,0)'); v.addColorStop(1,`rgba(120,95,60,${xu?.1:.16})`);
  g.fillStyle=v; g.fillRect(0,0,W,H);
  return c;
}
let grainTileC=null;
function grain(g,W,H){
  if(!grainTileC){ grainTileC=document.createElement('canvas'); grainTileC.width=grainTileC.height=160;
    const x=grainTileC.getContext('2d'), id=x.createImageData(160,160), r=mulberry(4);
    for(let i=0;i<id.data.length;i+=4){ const v=228+r()*27; id.data[i]=v; id.data[i+1]=v-2; id.data[i+2]=v-6; id.data[i+3]=255; }
    x.putImageData(id,0,0); }
  if(!g.__grain) g.__grain=g.createPattern(grainTileC,'repeat');
  g.save(); g.globalCompositeOperation='multiply'; g.globalAlpha=.32; g.fillStyle=g.__grain; g.fillRect(0,0,W,H); g.restore();
}

/* ============ landscape kit ============ */
function strip(col,a,floor){ const c=document.createElement('canvas'); c.width=1; c.height=128; const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,128); gr.addColorStop(0,rgba(col,a)); gr.addColorStop(.3,rgba(col,a*.55+floor*.45)); gr.addColorStop(1,rgba(col,floor));
  g.fillStyle=gr; g.fillRect(0,0,1,128); return c; }

// A mountain range: ink darkest at the ridge, washing out downward, with ridge line, texture strokes (cun) and moss dots.
function range(W,H,o){
  const w=Math.ceil(W*(o.wmul||1)), step=2, n=noise1(o.seed), n2=noise1(o.seed+5);
  const vs=[];
  for(let x=0;x<=w+step;x+=step){
    const u=x/W*o.freq; let v;
    if(o.ridged){ const a=1-Math.abs(2*fbm(n,u,3)-1); v=Math.pow(a,o.sharp||1.8)*.82+fbm(n2,u*2.3,3)*.18; }
    else v=fbm(n,u,4);
    v+=(n2(u*9+3)-.5)*(o.rough??.05);
    vs.push(v);
  }
  let mn=Infinity, mx=-Infinity; for(const v of vs){ if(v<mn) mn=v; if(v>mx) mx=v; }
  const ys=vs.map(v=>H*(o.base-(v-mn)/((mx-mn)||1)*o.amp));
  const yAt=x=>{ const fi=clamp(x/step,0,ys.length-1), i0=Math.floor(fi), i1=Math.min(i0+1,ys.length-1); return ys[i0]+(ys[i1]-ys[i0])*(fi-i0); };
  const [c,g]=mk(w,H), r=mulberry(o.seed+3);
  const fadeH=H*o.fade, st=strip(o.color,o.alpha,o.floor||0);
  for(let i=0;i<ys.length;i++){ const y=ys[i]; g.drawImage(st,i*step,y,step,o.toBottom?H-y+1:fadeH); }
  // broken ridge line, like a dry brush
  g.lineCap='round'; g.lineJoin='round';
  let i=0;
  while(i<ys.length-1){
    const len=8+Math.floor(r()*30);
    if(r()>.18){ g.beginPath(); g.moveTo(i*step,ys[i]); for(let k=1;k<=len&&i+k<ys.length;k++) g.lineTo((i+k)*step,ys[i+k]);
      g.lineWidth=(o.line||1)*(.6+r()*.9); g.strokeStyle=rgba(C.ink,(o.lineA??.35)*(.6+r()*.5)); g.stroke(); }
    i+=len;
  }
  if(o.cun){ const cnt=Math.floor(w*o.cun);
    for(let k=0;k<cnt;k++){ const x=r()*w, y0=yAt(x)+r()*fadeH*.55, L=4+r()*14, dir=(yAt(x+3)-yAt(x-3))>0?1:-1;
      g.beginPath(); g.moveTo(x,y0); g.quadraticCurveTo(x+dir*L*.3,y0+L*.5,x+dir*L*.45+(r()-.5)*3,y0+L);
      g.lineWidth=.6+r()*.9; g.strokeStyle=rgba(C.ink,.06+r()*.14); g.stroke(); } }
  if(o.moss){ const cnt=Math.floor(w*o.moss);
    for(let k=0;k<cnt;k++){ const x=r()*w, y=yAt(x)+(r()-.3)*4, m=2+Math.floor(r()*4);
      for(let j=0;j<m;j++){ g.beginPath(); g.ellipse(x+(r()-.5)*7,y+(r()-.5)*4,1+r()*1.6,.7+r()*1,r()*3,0,7); g.fillStyle=rgba(C.ink,.45+r()*.4); g.fill(); } } }
  if(o.after) o.after(g,yAt,r);
  const clip=new Path2D(); clip.moveTo(0,-10); for(let k=0;k<ys.length;k++) clip.lineTo(k*step,ys[k]); clip.lineTo(w,-10); clip.closePath();
  return {c,yAt,clip,w};
}

function mist(g,W,y,h,a,shift){
  const gr=g.createLinearGradient(0,y-h/2,0,y+h/2);
  gr.addColorStop(0,rgba(C.paper,0)); gr.addColorStop(.5,rgba(C.paper,a)); gr.addColorStop(1,rgba(C.paper,0));
  g.fillStyle=gr; g.fillRect(0,y-h/2,W,h);
  for(let k=0;k<5;k++){
    const f=(((k*.27+shift)%1.2)+1.2)%1.2-.1, x=f*W, rr=h*1.2;
    g.save(); g.translate(x,y); g.scale(3,1);
    const r2=g.createRadialGradient(0,0,0,0,0,rr); r2.addColorStop(0,rgba(C.paper,a*.85)); r2.addColorStop(1,rgba(C.paper,0));
    g.fillStyle=r2; g.fillRect(-rr,-rr,rr*2,rr*2); g.restore();
  }
}

function road(g,W,H,fy,hw){
  g.beginPath(); for(let x=-6;x<=W+6;x+=6) g.lineTo(x,fy(x)-hw*.8); for(let x=W+6;x>=-6;x-=6) g.lineTo(x,fy(x)+hw); g.closePath();
  g.fillStyle=rgba(C.paper,.72); g.fill();
  const r=mulberry(77); g.lineCap='round';
  for(const side of [-.8,1]){ let x=-4;
    while(x<W){ const L=20+r()*60;
      if(r()>.25){ g.beginPath(); for(let xx=x;xx<=x+L;xx+=6) g.lineTo(xx,fy(xx)+hw*side); g.strokeStyle=rgba(C.ink,.12+r()*.18); g.lineWidth=.7+r()*.6; g.stroke(); }
      x+=L+r()*20; } }
}

function tufts(g,yAt,W,n,seed){ const r=mulberry(seed); g.lineCap='round';
  for(let k=0;k<n;k++){ const x=r()*W, y=yAt(x)+r()*4, m=3+Math.floor(r()*3);
    for(let j=0;j<m;j++){ const a=-Math.PI/2+(j/(m-1)-.5)*1.1, l=4+r()*7;
      g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+Math.cos(a)*l*.4,y+Math.sin(a)*l*.6,x+Math.cos(a)*l,y+Math.sin(a)*l);
      g.strokeStyle=rgba(C.ink,.3+r()*.25); g.lineWidth=.7; g.stroke(); } } }

function dotTree(g,x,y,h,seed){
  const r=mulberry(seed), lean=(r()-.5)*.25, tx=x+Math.sin(lean)*h*.55, ty=y-h*.55;
  g.lineCap='round'; g.strokeStyle=rgba(C.ink,.8); g.lineWidth=h*.05;
  g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+(r()-.5)*h*.15,y-h*.3,tx,ty); g.stroke();
  const tips=[];
  for(let k=0;k<5;k++){ const f=.3+r()*.3, by=y-h*f*1.0, bx=lerp(x,tx,f/.55), ang=-Math.PI/2+(r()-.5)*1.8, L=h*(.18+r()*.2);
    const ex=bx+Math.cos(ang)*L, ey=by+Math.sin(ang)*L;
    g.lineWidth=h*.02; g.beginPath(); g.moveTo(bx,by); g.quadraticCurveTo((bx+ex)/2+(r()-.5)*h*.05,(by+ey)/2,ex,ey); g.stroke(); tips.push([ex,ey]); }
  tips.push([tx,ty-h*.05]);
  for(const [fx,fy] of tips){ for(let j=0;j<22;j++){ const a=r()*Math.PI*2, d=r()*h*.16;
    g.beginPath(); g.ellipse(fx+Math.cos(a)*d,fy+Math.sin(a)*d*.7,h*(.012+r()*.018),h*(.008+r()*.01),(r()-.5)*.8,0,7);
    g.fillStyle=rgba(r()<.3?C.lv:C.ink,.25+r()*.45); g.fill(); } }
}

function needles(g,x,y,L,r){
  const gr=g.createRadialGradient(x,y,0,x,y,L*1.3); gr.addColorStop(0,rgba(C.lv,.35)); gr.addColorStop(1,rgba(C.lv,0));
  g.fillStyle=gr; g.beginPath(); g.ellipse(x,y,L*1.3,L*.6,0,0,7); g.fill();
  g.strokeStyle=rgba(C.ink,.55); g.lineWidth=.7; g.beginPath();
  for(let k=0;k<13;k++){ const a=Math.PI+.25+k/12*(Math.PI-.5), l=L*(.8+r()*.3); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.55); }
  g.stroke();
}
function pine(g,x,y,h,seed){
  const r=mulberry(seed), pts=[];
  for(let k=0;k<=10;k++){ const f=k/10; pts.push([x+Math.sin(f*2.2+seed)*h*.05*f+f*f*h*.06, y-f*h]); }
  const wB=h*.045;
  g.beginPath();
  pts.forEach(([px,py],k)=>{ const ww=wB*(1-k/14); if(k) g.lineTo(px-ww,py); else g.moveTo(px-ww,py); });
  for(let k=10;k>=0;k--){ const [px,py]=pts[k], ww=wB*(1-k/14); g.lineTo(px+ww,py); }
  g.closePath(); g.fillStyle=rgba(C.zhe,.35); g.fill(); g.strokeStyle=rgba(C.ink,.7); g.lineWidth=1.1; g.stroke();
  g.lineWidth=.7; g.strokeStyle=rgba(C.ink,.25);
  for(let k=0;k<h*.25;k++){ const [px,py]=pts[Math.floor(r()*9)]; g.beginPath(); g.ellipse(px+(r()-.5)*wB,py-r()*h*.08,wB*.35,wB*.18,0,0,7); g.stroke(); }
  const tiers=6+Math.floor(r()*3);
  for(let k=0;k<tiers;k++){
    const f=.35+.62*k/(tiers-1), [px,py]=pts[Math.min(10,Math.round(f*10))], side=k%2?1:-1;
    const reach=h*(.12+r()*.16)*(1.1-f*.5), cx=px+side*reach, cy=py-h*.02+r()*h*.02;
    g.beginPath(); g.moveTo(px,py); g.quadraticCurveTo((px+cx)/2,py-h*.03,cx,cy); g.strokeStyle=rgba(C.ink,.7); g.lineWidth=Math.max(1,h*.012); g.stroke();
    for(let j=0;j<3;j++) needles(g,cx-side*j*reach*.3+(r()-.5)*h*.03,cy+(r()-.5)*h*.02,h*(.05+r()*.03),r);
  }
}
function willow(g,x,y,h,seed){
  const r=mulberry(seed), tx=x+h*.08, ty=y-h*.5;
  g.lineCap='round'; g.strokeStyle=rgba(C.ink,.75); g.lineWidth=h*.05;
  g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x-h*.06,y-h*.25,tx,ty); g.stroke();
  const tips=[];
  for(let k=0;k<5;k++){ const a=-Math.PI/2+(r()-.5)*1.6, L=h*(.25+r()*.2), ex=tx+Math.cos(a)*L, ey=ty+Math.sin(a)*L;
    g.lineWidth=h*.018; g.beginPath(); g.moveTo(tx,ty); g.quadraticCurveTo(tx+Math.cos(a)*L*.5,ty+Math.sin(a)*L*.7-h*.05,ex,ey); g.stroke(); tips.push([ex,ey]); }
  g.lineWidth=.8;
  for(let k=0;k<60;k++){ const [bx,by]=tips[k%tips.length], sx=bx+(r()-.5)*h*.25, sy=by+r()*h*.1, L=h*(.3+r()*.4);
    g.strokeStyle=rgba(r()<.5?C.lv:C.ink,.25+r()*.35);
    g.beginPath(); g.moveTo(sx,sy); g.quadraticCurveTo(sx+(r()-.5)*h*.06,sy+L*.5,sx+(r()-.5)*h*.08,sy+L); g.stroke(); }
}

// Hip roof with upturned eaves
function roof(g,cx,y,w,h,a=.78){
  g.beginPath();
  g.moveTo(cx-w*.56,y-h*.28);
  g.quadraticCurveTo(cx-w*.46,y+h*.02,cx-w*.3,y);
  g.lineTo(cx+w*.3,y);
  g.quadraticCurveTo(cx+w*.46,y+h*.02,cx+w*.56,y-h*.28);
  g.quadraticCurveTo(cx+w*.36,y-h*.45,cx+w*.3,y-h);
  g.lineTo(cx-w*.3,y-h);
  g.quadraticCurveTo(cx-w*.36,y-h*.45,cx-w*.56,y-h*.28);
  g.closePath();
  g.fillStyle=rgba(C.ink,a*.72); g.fill(); g.strokeStyle=rgba(C.ink,a); g.lineWidth=1.2; g.stroke();
  g.save(); g.clip(); g.strokeStyle=rgba(C.paper,.16); g.lineWidth=1;
  for(let k=-16;k<=16;k++){ const xx=cx+k*w*.035; g.beginPath(); g.moveTo(xx,y+2); g.lineTo(cx+(xx-cx)*.6,y-h); g.stroke(); }
  g.restore();
  g.lineCap='round'; g.strokeStyle=rgba(C.ink,.9); g.lineWidth=Math.max(1.5,h*.1);
  g.beginPath(); g.moveTo(cx-w*.31,y-h); g.lineTo(cx+w*.31,y-h); g.stroke();
  g.lineWidth=Math.max(1,h*.07);
  for(const sg of [-1,1]){ g.beginPath(); g.moveTo(cx+sg*w*.31,y-h); g.quadraticCurveTo(cx+sg*w*.35,y-h*1.25,cx+sg*w*.29,y-h*1.32); g.stroke(); }
}
function hut(g,x,y,s){
  const w=s*.5, h=s*.25;
  g.fillStyle=rgba(C.hi,.92); g.fillRect(x-w/2,y-h,w,h);
  g.strokeStyle=rgba(C.ink,.7); g.lineWidth=1; g.strokeRect(x-w/2,y-h,w,h);
  const wx=x+w*.1, wy=y-h*.72, ww=w*.2, wh=h*.4;
  g.fillStyle=rgba(C.ink,.18); g.fillRect(wx,wy,ww,wh); g.strokeRect(wx,wy,ww,wh);
  g.fillStyle=rgba(C.ink,.55); g.fillRect(x-w*.34,y-h*.78,w*.16,h*.78);
  g.beginPath(); g.moveTo(x-w*.72,y-h*.85); g.quadraticCurveTo(x-w*.2,y-h*1.95,x,y-h*2.1); g.quadraticCurveTo(x+w*.2,y-h*1.95,x+w*.72,y-h*.85);
  g.quadraticCurveTo(x,y-h*.7,x-w*.72,y-h*.85); g.closePath();
  g.fillStyle=rgba(C.zhe,.6); g.fill(); g.strokeStyle=rgba(C.ink,.6); g.stroke();
  const r=mulberry(9); g.lineWidth=.6;
  for(let k=0;k<26;k++){ const sx=lerp(x-w*.6,x+w*.6,r()); g.beginPath(); g.moveTo(sx,y-h*.85); g.lineTo(lerp(sx,x,.5)+(r()-.5)*3,y-h*(1.3+r()*.5)); g.strokeStyle=rgba(C.ink,.2+r()*.2); g.stroke(); }
  return {x:wx+ww/2, y:wy+wh/2, w:ww, h:wh};
}
function station(g,x,y,s){
  const w=s*1.1, h=s*.38, by=y-s*.05;
  g.fillStyle=rgba(C.ink,.16); g.fillRect(x-w*.55,by,w*1.1,s*.05);
  g.fillStyle=rgba(C.hi,.92); g.fillRect(x-w*.42,by-h,w*.84,h);
  g.strokeStyle=rgba(C.ink,.6); g.lineWidth=1; g.strokeRect(x-w*.42,by-h,w*.84,h);
  for(const k of [-.3,-.1,.1,.3]){ g.beginPath(); g.moveTo(x+w*k,by-h); g.lineTo(x+w*k,by); g.stroke(); }
  g.fillStyle=rgba(C.ink,.5); g.fillRect(x-w*.08,by-h*.8,w*.16,h*.8);
  roof(g,x,by-h,w,s*.32);
}
function hall(g,cx,by,s){
  const w=s*1.65, wh=s*.42;
  g.fillStyle=rgba(C.hi,.92); g.fillRect(cx-w*.4,by-wh,w*.8,wh);
  g.strokeStyle=rgba(C.ink,.6); g.lineWidth=1; g.strokeRect(cx-w*.4,by-wh,w*.8,wh);
  g.strokeStyle=rgba(C.ink,.32); g.lineWidth=.7;
  for(let x=cx-w*.17;x<cx+w*.17;x+=w*.026){ g.beginPath(); g.moveTo(x,by-wh*.85); g.lineTo(x,by); g.stroke(); }
  g.beginPath(); g.moveTo(cx-w*.17,by-wh*.5); g.lineTo(cx+w*.17,by-wh*.5); g.stroke();
  g.strokeStyle=rgba(C.zhu,.75); g.lineWidth=1.6;
  for(const k of [-.36,-.18,0,.18,.36]){ if(k===0) continue; g.beginPath(); g.moveTo(cx+w*k,by-wh); g.lineTo(cx+w*k,by); g.stroke(); }
  roof(g,cx,by-wh,w,s*.42);
}

/* ============ figures (animated) ============ */
function censer(g,x,y,s){
  g.strokeStyle=rgba(C.ink,.7); g.lineWidth=1.2;
  for(const k of [-1,0,1]){ g.beginPath(); g.moveTo(x+k*s*.045,y-s*.04); g.lineTo(x+k*s*.06,y); g.stroke(); }
  g.fillStyle=rgba(C.ink,.72); g.beginPath(); g.ellipse(x,y-s*.06,s*.07,s*.04,0,0,7); g.fill();
  g.fillRect(x-s*.075,y-s*.1,s*.15,s*.022);
}
function smoke(g,x,y,len,t){
  let px=x, py=y; g.lineCap='round';
  for(let k=1;k<=46;k++){ const f=k/46;
    const nx=x+Math.sin(f*5.5-t*.7)*len*.07*f+Math.sin(f*11-t*1.1)*len*.02*f+f*f*len*.08, ny=y-f*len;
    g.strokeStyle=rgba(C.ink,.32*(1-f)); g.lineWidth=.8+f*2.2; g.beginPath(); g.moveTo(px,py); g.lineTo(nx,ny); g.stroke(); px=nx; py=ny; }
}
function flag(g,px,py,s,t){
  const fw=s*.32, fh=s*.42, N=8;
  g.beginPath();
  for(let k=0;k<=N;k++){ const f=k/N, x=px+f*fw, y=py+Math.sin(f*4-t*5)*fh*.06*f; if(k) g.lineTo(x,y); else g.moveTo(x,y); }
  for(let k=N;k>=0;k--){ const f=k/N; g.lineTo(px+f*fw*.92, py+fh+Math.sin(f*4-t*5+.5)*fh*.08*f); }
  g.closePath(); g.fillStyle=rgba(C.zhu,.78); g.fill(); g.strokeStyle=rgba(C.ink,.5); g.lineWidth=1; g.stroke();
  g.save(); g.translate(px+fw*.47,py+fh*.5+Math.sin(2-t*5)*fh*.04);
  g.font=`${Math.round(fh*.55)}px ${BRUSH}`; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=rgba(C.hi,.95); g.fillText('驛',0,0); g.restore();
}
function spiral(g,x,y,R,rot,a){
  g.beginPath();
  for(let k=0;k<=40;k++){ const f=k/40, ang=rot+f*Math.PI*3.2, rr=R*f, px=x+Math.cos(ang)*rr, py=y+Math.sin(ang)*rr*.8; if(k) g.lineTo(px,py); else g.moveTo(px,py); }
  g.strokeStyle=rgba(C.ink,a); g.lineWidth=.9; g.stroke();
}
function brush(g,x,y,fs,t,a){
  g.save(); g.globalAlpha=a; g.translate(x,y); g.rotate(.3+Math.sin(t*9)*.08);
  g.fillStyle=rgba(C.zhe,.95); g.fillRect(-fs*.05,-fs*1.8,fs*.1,fs*1.36);
  g.strokeStyle=rgba(C.ink,.5); g.lineWidth=.8; g.strokeRect(-fs*.05,-fs*1.8,fs*.1,fs*1.36);
  g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(fs*.09,-fs*.25,fs*.065,-fs*.44); g.lineTo(-fs*.065,-fs*.44); g.quadraticCurveTo(-fs*.09,-fs*.25,0,0);
  g.fillStyle=rgba(C.ink,.92); g.fill();
  g.restore();
}
