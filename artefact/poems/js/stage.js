'use strict';
// Directed scenes: the stage — drawActor, and D(), which turns a scene spec into build() and draw().

/* ============ directed scenes: the stage ============ */
// figure kinds that have a walk (or run) cycle of their own; the rest step with a bob when they walk
const WALKS=Object.fromEntries('scholar villager child rider horse woman archer official elder zhaojun maid granny farmwife mother girl angler woodcutter farmer peddler servant youngsch daoist oldfarmer schb herdboy toddler mournerw schweep spademan tattered monkwood monkwater mason monkhe monkbowl'.split(' ').map(k=>[k,1]));
const SKY_T={moon:1,sun:1,stars:1,clouds:1,rays:1,birds:1,rainbow:1};
const SWAY={tree:1,pine:.55,willow:1,bamboo:1.5,plum:.5};
function stars(g,W,H,t,P,y1){ for(const [x,y,s,sp,ph] of P){ const a=.5+.5*Math.sin(t*(1+sp*2)+ph*6); g.fillStyle=rgba(P2,.5+.5*a); g.beginPath(); g.arc(x*W,y*H*y1,(.6+s*1.4)*H/600,0,6.283); g.fill(); } }
// The near bank stands in front of the water and of everything out on it or beyond: below its crest those are hidden.
// Fish, waves, weed and the like keep to the open water: below the water line and above the near bank. (Gorge cliffs fade
// into mist at their feet, so the water runs on under them.)
const WATER_AREA={fish:1,shrimp:1,weed:1,waves:1,rapids:1,eddy:1,lotus:1,reflect:1};
function crestPath(L,W,H,dx){ const p=new Path2D(), N=64, xs=k=>-W*.2+W*1.4*k/N; p.moveTo(xs(0),-H); for(let k=0;k<=N;k++) p.lineTo(xs(k),L.ground(xs(k)-dx)); p.lineTo(xs(N),-H); p.closePath(); return p; }
function waterPath(sp,L,W,H,dxF){ const p=new Path2D(), N=64, top=L.water, xs=k=>-W*.2+W*1.4*k/N; p.moveTo(xs(0),top); p.lineTo(xs(N),top);
  for(let k=N;k>=0;k--){ const x=xs(k); p.lineTo(x,L.hasBank?Math.max(top,L.ground(x-dxF)):H*1.1); } p.closePath(); return p; }
// which layer an actor is drawn in: a thing standing on the near bank is in front of it (as y:'g' is), a thing behind its crest is behind it
function zOf(L,ty,o,W,H,u){ if(o.z) return o.z; if(SKY_T[ty]) return 'sky'; if(o.y==='g') return 'fg';
  if(L.hasBank&&o.x!=null&&o.y!=='r'){ const V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v, x=V(o.x)*W; if(V(o.y??.8)*H+H*(o.dy||0)>=L.ground(x)-H*.015) return 'fg'; }
  return 'mid'; }
// the clip (in screen space) an actor is drawn under, or null; off = the layers' pan offsets this frame
function layerClip(sp,L,W,H,ty,o,z,u,off,C){ C=C||{};
  if(WATER_AREA[ty]) return L.water?(C.w||(C.w=waterPath(sp,L,W,H,off.fg))):null;
  if(!L.hasBank||z!=='mid'||o.x==null||o.y==='g') return null;
  const V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v, x=V(o.x)*W, y=(o.y==='r'?(L.ridge?L.ridge(x):H*.6):V(o.y??.8)*H)+H*(o.dy||0);
  return y<L.ground(x)-H*.015?(C.c||(C.c=crestPath(L,W,H,off.fg))):null; }
// A couplet is painted as two moments: line 1, then line 2. Times in t, m, say, act, cm and wxt may name them instead of
// seconds: 'l1' (line 1 starts being written), 'l1e' (line 1 fully written), 'l2', 'l2e' (the same for line 2), 'end' (the
// scene's end), each with an optional offset ('l2+1.5', 'l2e-.5'). Shorthands on an actor: at:1 = shown during line 1 and
// gone as line 2 begins, at:2 = arrives with line 2 (the two cross-fade); mv:1 / mv:2 / mv:12 = moves while line 1 / line 2 /
// both are written. sp.lens = the two lines' lengths in characters (set by prepare(); 7 and 7 if missing).
function beatTimes(sp){ const c=sp.cps||.48, [n1,n2]=sp.lens||[7,7], st=n=>n>9?c*.7:c, l1=.5, l2=l1+n1*st(n1)+.3;
  return {l1, l1e:l1+(n1-1)*st(n1)+.9, l2, l2e:l2+(n2-1)*st(n2)+.9, end:sp.dur||14}; }
function beatTime(B,v){ if(typeof v!=='string') return v; const m=/^(l1e?|l2e?|end)([+-]\d*\.?\d+)?$/.exec(v.replace(/\s+/g,''));
  if(!m) throw new Error('unknown beat time '+v); return Math.round((B[m[1]]+(m[2]?+m[2]:0))*100)/100; }
function resolveBeats(sp){ const B=sp.__B=beatTimes(sp), T=v=>beatTime(B,v);
  for(const [,o] of sp.a||[]){ if(!o) continue;
    if(o.at===1&&!o.t) o.t=[-1,T('l2+.6')]; else if(o.at===2&&!o.t) o.t=[T('l2-.3'),B.end+2];
    if(o.mv&&!o.m) o.m=o.mv===1?[B.l1,T('l1e')]:o.mv===2?[B.l2,T('l2e+1')]:[B.l1,T('l2e+1')];
    for(const k of ['t','m','say','low','bow','ring']) if(Array.isArray(o[k])) o[k]=o[k].map(T);
    if(Array.isArray(o.act)) o.act=[o.act[0],T(o.act[1]),o.act[2]!=null?T(o.act[2]):B.end+5]; }
  for(const k of ['cm','wxt']) if(Array.isArray(sp[k])) sp[k]=sp[k].map(T);
  return B; }
// the camera at time t: zoom z about the point (x,y) of the painting, moving from cam[0] to cam[1] over cm (default: while line 2 is written)
function camAt(sp,t){ if(!sp.cam) return null; const [a,b]=sp.cam, B=sp.__B||beatTimes(sp), cm=sp.cm||[B.l2,B.l2e+1.5], u=ease(clamp((t-cm[0])/((cm[1]-cm[0])||1)));
  const z=Math.max(1,lerp(a[0],b[0],u)), hw=.5/z; return {z,x:clamp(lerp(a[1],b[1],u),hw,1-hw),y:clamp(lerp(a[2],b[2],u),hw,1-hw)}; }
// how far the weather has come in at time t (0..1). wxt:[t0,t1]: nothing before t0, in over 2 s (already in when t0 <= 0), and when it
// stops before the end it clears from t1-1.5 to t1+1; without wxt the weather is there all through the scene
function wxAt(sp,t,Dur){ const w=sp.wxt; if(!w) return 1; const a=w[0]<=0?1:sstep(w[0],w[0]+2,t); return w[1]>=Dur?a:a*(1-sstep(w[1]-1.5,w[1]+1,t)); }
// weather that comes during the scene (L.late, made by buildSet): two opaque layers made once the paper is known, A = the paper and the
// clear sky, B = the same under the weather's grey and clouds (a room: its wall and window over both, the window's weather on B); the
// frame lays B over A by the weather's strength, so the weather costs no more per frame than the paper did
function bakeLate(L,H){ const Q=L.late, P=L.paper, M=L.M, one=wx=>{ const [c,x]=mk(Q.Wd,H); for(const dx of [M-P.cw,M,M+P.cw]) x.drawImage(P,dx,0,P.cw,P.ch); if(!Q.room) skyGrad(x,Q.Wd,H,Q.tm);
    if(wx){ if(Q.tone){ x.fillStyle=rgba(K,Q.tone); x.fillRect(0,0,Q.Wd,H); } if(Q.cl) x.drawImage(Q.cl,0,0,Q.cl.cw,Q.cl.ch); }
    if(Q.room){ x.drawImage(Q.bg0,0,0,Q.bg0.cw,Q.bg0.ch); if(wx) x.drawImage(Q.ov,Q.ox,Q.oy,Q.ov.cw,Q.ov.ch); x.drawImage(L.bg,0,0,L.bg.cw,L.bg.ch); } return c; };
  Q.A=one(0); Q.B=one(1); Q.paper=P; }
// a room is one rigid body (it pans as one): its paper, wall layer and, when nothing is seen moving through the window (no sky actor,
// no rain or snow), its middle layer too are laid together once, on the first frame, into one layer, so a frame lays down one layer
// where it laid three (a room with weather coming does this in bakeLate)
function bakeRoom(sp,L,H){ const P=L.paper, M=L.M, Wd=L.bg.cw, [c,x]=mk(Wd,H); for(const dx of [M-P.cw,M,M+P.cw]) x.drawImage(P,dx,0,P.cw,P.ch); x.drawImage(L.bg,0,0,L.bg.cw,L.bg.ch);
  const mid=!(L.P.rain||L.P.snow)&&!(sp.a||[]).some(([ty,o])=>o.z==='sky'||SKY_T[ty]); if(mid) x.drawImage(L.mid,0,0,L.mid.cw,L.mid.ch);
  if(L.rb) L.rb.c.width=L.rb.c.height=1; L.rb={c,paper:P,mid}; }
// the sun and the moon dim behind the rain
const WXDIM={sun:1,moon:1};
// where actor j of a scene stands at time t: its foot, its height in px and which way it faces
function actorAt(L,j,t,W,H,Dur){ const [ty,o]=L.acts[j]||[], t0=o&&o.t?o.t[0]:-1, t1=o&&o.t?o.t[1]:Dur+5; if(!o) return null;
  const m=o.m||[Math.max(0,t0),Math.min(Dur,t1)], u=ease(clamp((t-m[0])/((m[1]-m[0])||1))), V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v;
  const x=V(o.x??.5)*W, y=(o.y==='g'?(L.ground?L.ground(x):H*.9):o.y==='r'?(L.ridge?L.ridge(x):H*.6):V(o.y??.8)*H)+H*(o.dy||0);
  return {x,y,h:V(o.h??o.ss??.12)*H,dir:o.dir||1,ty,o}; }
// a town wall on a hill keeps its top level and is built down to the ground: where the slope falls away under its ends the
// courses go on down to meet it, so the wall never hangs past the hill (s = the wall sprite's size in px; the face is 2.535 s long)
function wallFoot(g,x,y,s,L,H){ const hw=s*1.2675, N=24, P=[], ch=s*.0546; let deep=0;
  for(let k=0;k<=N;k++){ const xx=x-hw+2*hw*k/N, yy=Math.max(y,L.ridge(xx)+H*.004); P.push([xx,yy]); if(yy-y>deep) deep=yy-y; }
  if(deep<H*.004) return;
  const p=new Path2D(); p.moveTo(x-hw,y-1); p.lineTo(x+hw,y-1); for(let k=N;k>=0;k--) p.lineTo(P[k][0],P[k][1]); p.closePath();
  g.fillStyle=rgba(P2,1); g.fill(p); g.fillStyle=rgba(COL.grey,.4); g.fill(p);
  g.save(); g.clip(p); g.strokeStyle=rgba(K,.3); g.lineWidth=Math.max(.6,s*.0023); g.beginPath();
  for(let yy=y+ch,row=0;yy<y+deep+ch;yy+=ch,row++){ g.moveTo(x-hw,yy); g.lineTo(x+hw,yy); for(let xx=x-hw+(row%2)*ch*1.25;xx<x+hw;xx+=ch*2.5){ g.moveTo(xx,yy-ch); g.lineTo(xx,yy); } }
  g.stroke(); g.restore();
  g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1,s*.0058); g.lineCap='round'; g.beginPath(); g.moveTo(x-hw,y-1); g.lineTo(x-hw,P[0][1]); g.moveTo(x+hw,y-1); g.lineTo(x+hw,P[N][1]); g.stroke(); }
function drawActor(g,ty,o,t,L,W,H,Dur,i,u){
  // rel:j = this actor stands on the composed site that is actor j: its x and y are then measured from the site's origin in site heights
  // (1 = the site's ss; y negative upward), so it keeps its place on the site whatever the shape of the frame
  const V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v, RS=o.rel!=null&&L.acts&&L.acts[o.rel]?L.acts[o.rel][1]:null, rs=RS?H*(RS.ss??.5):0, x=RS?RS.x*W+V(o.x??0)*rs:V(o.x??.5)*W, y=RS?RS.y*H+V(o.y??0)*rs:(o.y==='g'?(L.ground?L.ground(x):H*.9):o.y==='r'?(L.ridge?L.ridge(x):H*.6):V(o.y??.8)*H)+H*(o.dy||0), dir=o.dir||1, sz=V(o.s??.2)*W, h=V(o.h??.12)*H;
  const c=L.spr[i]; if(c){ const z=V(o.zoom??1);
    if(o.sink){ // standing in floodwater: only the part above the water shows, the water laps across it
      if(c._top===undefined){ const dd=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let r=0; scan: for(;r<c.height;r++) for(let q=0;q<c.width;q++) if(dd[(r*c.width+q)*4+3]>40) break scan; c._top=r*c.ch/c.height; }
      const sk=clamp(V(o.sink)), cut=y-(c.ay-c._top)*z*sk, x0=x-c.ax*z, w=c.cw*z; g.save(); g.beginPath(); g.rect(-W,-H,W*3,cut+H); g.clip(); g.drawImage(c,x0,y-c.ay*z,c.cw*z,c.ch*z); g.restore();
      g.save(); g.lineCap='round'; for(let k=0;k<3;k++){ const yy=cut+k*H*.007, ph=t*1.3+k*1.7; g.strokeStyle=rgba(K,.42-k*.1); g.lineWidth=Math.max(1,H*.0022); g.beginPath();
        for(let q=0;q<=14;q++){ const xx=x0+w*(.08+.84*q/14), yv=yy+Math.sin(q*1.25+ph)*H*.0016; q?g.lineTo(xx,yv):g.moveTo(xx,yv); } g.stroke(); } g.restore(); return; }
    // trees lean with the air: a slow shear about the foot; willow strands and bamboo leaves hang loose and are drawn live
    if(ty==='wall'&&o.y==='r'&&L.ridge&&!o.sink) wallFoot(g,x,y,sz*z,L,H);
    const sw=SWAY[ty]&&!o.still?Math.sin(t*.8+i*1.9+x*.013)*(.008+.006*(L.wind||0))*SWAY[ty]:0; if(sw||c.live){ g.save(); if(sw) g.transform(1,0,sw,1,-sw*y,0); }
    g.drawImage(c,x-c.ax*z,y-c.ay*z,c.cw*z,c.ch*z);
    if(c.live){ g.translate(x,y); g.scale(z,z); c.live(g,t+i*1.7,.25+(L.wind||0)*.5,L.winter); } if(sw||c.live) g.restore(); return; }
  const walking=o.walk&&(!o.m||(t>o.m[0]&&t<o.m[1])), ph=walking?t*7:0;
  if(o.act&&!walking&&!o.__act){ // act: [pose, t0, t1] — the figure or animal takes that pose from t0 to t1 (a short cross-fade either side)
    const [pz,a0,a1]=o.act, w=sstep(a0,a0+.5,t)*(a1>=Dur?1:1-sstep(a1-.5,a1,t)), ga=g.globalAlpha, o1=Object.assign({},o,{__act:1}), o2=Object.assign({},o,{pose:pz,[pz]:1,__act:1}); // (some kinds take a pose by name, others a flag: howl, sing, wave, cup …)
    if(w<=.01) drawActor(g,ty,o1,t,L,W,H,Dur,i,u); else if(w>=.99) drawActor(g,ty,o2,t,L,W,H,Dur,i,u);
    else { g.globalAlpha=ga*(1-w); drawActor(g,ty,Object.assign(o1,{say:0}),t,L,W,H,Dur,i,u); g.globalAlpha=ga*w; drawActor(g,ty,o2,t,L,W,H,Dur,i,u); g.globalAlpha=ga; }
    return; }
  switch(ty){
    case 'fig': { const k=o.k||'scholar';
      if(!o.ghost&&!o.__bob&&k!=='sleeper'&&(L.win?typeof o.y==='number'&&o.y>=.79&&!o.dy:o.y==='g'&&!o.dy&&L.hasBank)){ const rw=h*(k==='rider'||k==='horse'?.5:.26), gr=g.createRadialGradient(0,0,0,0,0,rw); gr.addColorStop(0,rgba(K,.2)); gr.addColorStop(1,rgba(K,0)); g.save(); g.translate(x,y+h*.012); g.scale(1,.16); g.fillStyle=gr; g.fillRect(-rw,-rw,rw*2,rw*2); g.restore(); }
      if(walking&&!WALKS[k]&&!o.__bob){ // a kind drawn with no walk cycle steps along with a small bob and rock, so it does not glide
        const b=Math.abs(Math.sin(ph*.5)), a=Math.sin(ph*.5)*.022*dir; g.save(); g.translate(x,y); g.rotate(a); g.translate(-x,-y-b*h*.022);
        drawActor(g,ty,Object.assign({},o,{__bob:1,walk:0}),t,L,W,H,Dur,i,u); g.restore(); break; }
      const idle=!walking&&!o.still&&!o.__bob&&k!=='sleeper'; if(idle){ const b=Math.sin(t*1.15+i*2.1+x*.02), sw=Math.sin(t*.55+i*1.3)*.0045; g.save(); g.translate(x,y); g.rotate(sw); g.scale(1,1+b*.006); g.translate(-x,-y); }
      if(k==='scholar') scholar(g,x,y,h,ph,walking?1:0,dir,o.pose);
      else if(k==='warrior') warrior(g,x,y,h,t,o);
      else if(k==='villager') villager(g,x,y,h,ph,walking?1:0,dir,o.load||'',o.v||0);
      else if(k==='child') child(g,x,y,h,t,o);
      else if(k==='sleeper') sleeper(g,x,y,h*2.4,t,{W,H,L,o}); // (the couch is drawn in the picture's perspective)
      else if(k==='sitter'||k==='monk') sitter(g,x,y,h,{dir,cup:o.cup,qin:o.qin,read:o.read,monk:k==='monk'||o.monk,v:o.v,pose:o.pose});
      else if(k==='rider'||k==='horse'){ g.save(); if(dir<0){ g.translate(x,0); g.scale(-1,1); g.translate(-x,0); } rider(g,x,y,h,{ph:walking?t*6:0,walk:walking?1:0,droop:o.droop||0,t,ra:k==='rider'?1:0}); g.restore(); }
      else if(k==='monkstand') monkStand(g,x,y,h,dir);
      else if(typeof XFIG!=='undefined'&&XFIG[k]) XFIG[k](g,{x,y,h,t,o,dir,walking,ph,W,H,L});
      if(idle) g.restore();
      if(o.fan){ const fx=x+dir*h*.22, fy=y-h*.58, a=Math.sin(t*2)*.4; g.save(); g.translate(fx,fy); g.rotate(a*dir); g.fillStyle=rgba(P2,.95); g.beginPath(); g.moveTo(0,0); g.arc(0,-h*.12,h*.1,Math.PI*.15,Math.PI*.85,true); g.closePath(); g.fill(); g.strokeStyle=rgba(K,.7); g.lineWidth=1; g.stroke(); g.restore(); }
      if(o.say&&t>o.say[0]&&t<o.say[1]) sayMarks(g,x+dir*h*.12,y-h*.86,h*.25,t);
      break; }
    case 'boat': if(o.on!=null&&typeof boreRide==='function'){ boreRide(g,o,t,L,W,H,Dur,i,x,(yy,sc,tl)=>boat(g,x,yy,sz*sc,t,{fig:o.fig??'fisher',canopy:o.canopy,dir,ph:o.ph||i}),dir); break; }
      boat(g,x,y,sz,t,{fig:o.fig??'fisher',canopy:o.canopy,dir,ph:o.ph||i}); break;
    case 'junk': if(o.on!=null&&typeof boreRide==='function'){ boreRide(g,o,t,L,W,H,Dur,i,x,(yy,sc)=>junk(g,x,yy,sz*sc,t,Object.assign({ph:i},o)),dir); break; }
      junk(g,x,y,sz,t,Object.assign({ph:i},o)); break;
    case 'raft': raft(g,x,y,sz,t,{dir,ph:i}); break;
    case 'birds': { const n=o.n||5, sc=V(o.bs??.016)*H; for(let k=0;k<n;k++){ const row=Math.ceil(k/2), sd=k%2?1:-1, vx=o.v?row*sc*2.2:(k%3)*sc*3, vy=o.v?sd*row*sc*1.1:((k*7)%5-2)*sc*1.6;
      bird(g,x-dir*vx,y+vy+Math.sin(t*2+k)*sc*.4,sc,t*(o.fast?9:6)+k*1.3,dir,o.al??.8); } break; }
    case 'cavalry': cavalry(g,x,y,h,t,o.n||9,dir); break;
    case 'army': army(g,x,y,h,t,o.n||14,dir,o.still?0:1); break;
    case 'arrows': { // from / to: the index of an actor in this scene; the arrows leave that rider or soldier, or fly at that actor, wherever it is now
      const A=o.from!=null&&L.acts?actorAt(L,o.from,t,W,H,Dur):null, B=o.to!=null&&L.acts?actorAt(L,o.to,t,W,H,Dur):null;
      const x0=A?A.x+A.dir*A.h*.3+W*(o.fx||0):x, y0=A?A.y-A.h*.8+H*(o.fy||0):y, x1=B?B.x+W*(o.tx||0):V(o.x1)*W, y1=B?B.y-B.h*.4+H*(o.ty||0):V(o.y1)*H;
      arrows(g,x0,y0,x1,y1,t,o.n||8,o.rate||.6,H); break; }
    case 'monkey': monkey(g,x,y,h,t,o); break;
    case 'deer': deer(g,x,y,h,t,o); break;
    case 'moon': moonC(g,x,y,V(o.r??.07)*H,o.k||0); if(o.glint&&L.water) glints(g,x,L.water+H*.03,H*.92,W*.07,t,P2,.85); break;
    case 'sun': sunDisc(g,x,y,V(o.r??.045)*H); if(o.glint&&L.water) glints(g,x,L.water+H*.03,H*.8,W*.05,t,ZHU,.35); break;
    case 'stars': stars(g,W,H,t,L.P[i],o.y1??.55); break;
    case 'clouds': { const n=o.n||4, spr=V(o.spread??0); for(let k=0;k<n;k++){ const cs=L.cl[k%3], bx=(k+.5)/n, xx=(bx+(bx-.5)*spr*1.2+t*.004*(o.drift??1))*W, yy=y+((k*37)%7-3)*H*.012-spr*H*.03*(k%2);
      g.save(); g.globalAlpha*=(1-spr*.9); g.drawImage(cs,xx-cs.cw/2,yy-cs.ch/2,cs.cw,cs.ch); if(o.dark) g.drawImage(cs,xx-cs.cw/2,yy-cs.ch/2,cs.cw,cs.ch); g.restore(); } break; }
    case 'redmist': { const a=V(o.al??.25), mc=o.col==='y'?[186,150,96]:ZHU; for(let k=0;k<6;k++){ const xx=W*(k/5)+Math.sin(t*.3+k)*W*.03, yy=y+Math.sin(k*2.1)*H*.03, rr=W*.22; g.save(); g.translate(xx,yy); g.scale(1,.25); const gr=g.createRadialGradient(0,0,0,0,0,rr); gr.addColorStop(0,rgba(mc,a)); gr.addColorStop(1,rgba(mc,0)); g.fillStyle=gr; g.fillRect(-rr,-rr,rr*2,rr*2); g.restore(); } break; }
    case 'mist': mist2(g,W,y,H*(o.mh||.1),V(o.al??.7)*g.globalAlpha,t*.01*(o.drift??1)); break;
    case 'rays': rays(g,x,y,W,H,t,V(o.al??.12)); break;
    case 'dust': for(const [px,py,s,sp,pp] of L.P[i]){ const xx=x+(px-.5)*W*(o.w||.3)+Math.sin(t*.4+pp*6)*W*.01, yy=y+(py-.5)*H*(o.hh||.3)+Math.sin(t*.3+pp*5)*H*.01; g.fillStyle=rgba(P2,.55+s*.4); g.beginPath(); g.arc(xx,yy,(1+s*1.6)*H/600,0,6.283); g.fill(); } break;
    case 'dew': for(const [px,py,s,sp] of L.P[i]){ const yy=y-H*.25+((py*H*.4+t*H*(.08+sp*.08))%(H*.4)), xx=x+(px-.5)*W*.2; g.fillStyle=rgba(P2,.95); g.strokeStyle=rgba(K,.35); g.lineWidth=.6; g.beginPath(); g.arc(xx,yy,(1+s*1.5)*H/600,0,6.283); g.fill(); g.stroke(); } break;
    case 'leaves': if(o.talisman) talisman(g,W,H,t,L.P[i],o.wind||0); else fallers(g,W,H,t,L.P[i],o.kind||'leaf',o.wind||0); break;
    case 'lamps': lampsRow(g,x,V(o.x1)*W,y,o.n||8,t,H); break;
    case 'smoke': smoke(g,x,y,H*(o.len||.25),t); break;
    case 'falls': waterfall(g,x,y,V(o.y1)*H,W*(o.w||.015),t,o); break;
    case 'fish': fishes(g,W,y,V(o.y1??.95)*H,t,o.n||3,7+i,L.hasBank?(xx=>L.ground(xx)-H*.035):null); break;
    case 'banner': stroke(g,[[x,y],[x,y+H*(o.pole||.3)]],{w:Math.max(1.5,H*.005),k:.85,h:1,e:.9,tp:1,seed:i}); flagW(g,x,y,H*(o.fs||.14),t,o.char||'',o.wind??1); break;
    case 'seal': sealStamp(g,x,y,H*(o.ss||.1),u); break;
    case 'say': sayMarks(g,x,y,H*(o.ss||.03),t); break;
    case 'pot': cookPot(g,x,y,H*(o.ss||.08),t); break;
    case 'jade': jadePend(g,x,y,H*(o.ss||.1),t); break;
    case 'drum': drumSet(g,x,y,H*(o.ss||.1),t); break;
    case 'dark': { const dk=L.nightOv?1-.45*(L.lightN||0):1, gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,rgba(K,.5*V(o.al??.4)*dk)); gr.addColorStop(1,rgba(K,.25*V(o.al??.4)*dk)); g.fillStyle=gr; g.fillRect(-W,0,W*3,H); break; } // (a room that has its own night darkens less again)
    case 'beam': if(L.win){ const [wx,wy,ww,wh]=L.win, ba=V(o.al??.22); if(L.nightOv){ const bg=g.createLinearGradient(0,wy+wh,0,H*.8); bg.addColorStop(0,rgba(P2,ba*1.1)); bg.addColorStop(1,rgba(P2,ba*.35)); g.fillStyle=bg; } else g.fillStyle=rgba(P2,ba); g.beginPath(); g.moveTo(wx,wy+wh); g.lineTo(wx+ww,wy+wh); g.lineTo(V(o.x1)*W,H*.8); g.lineTo(x,H*.8); g.closePath(); g.fill(); } break;
    case 'flowers': { const r=mulberry(30+i); for(let k=0;k<(o.n||4);k++){ const bx=x+(r()-.5)*W*.06, P=flow(bx,y,-1.57+(r()-.5)*.8,H*(.06+r()*.07),Math.sin(t*1.1+k)*.12,.05,.5,1,t,k,10), tp=P[P.length-1];
      stroke(g,P,{w:1.1,k:.6,h:1,e:.4,tp:1,seed:4}); for(let j=0;j<3;j++) blossom(g,tp[0]+(r()-.5)*H*.03,tp[1]+(r()-.5)*H*.02,H*(.007+r()*.004),j,o.red??r()<.5); } break; }
    default: if(typeof XACT!=='undefined'&&XACT[ty]) XACT[ty](g,{o,t,L,W,H,x,y,h,sz,dir,u,V,i,Dur});
  }
}
// rain or snow beyond a room's window: the whole fall of particles gathered into the opening, so it reads as weather and not as a few
// stray streaks; drawn before the room's middle layer, so the lattice and anyone standing at the window are in front of it
function roomFall(g,L,t,wa,dx,wind,H){ const [x,y,w,h]=L.winV, k6=H/600; if(w<=1||h<=1) return; g.save(); g.translate(dx,0); g.beginPath(); g.rect(x,y,w,h); g.clip(); g.globalAlpha=wa;
  if(L.P.rain){ g.lineCap='round'; for(const [lt,c,a,lwd] of [[0,K,.3,1.1],[1,P2,.4,.8]]){ g.strokeStyle=rgba(c,a); g.lineWidth=lwd*k6; g.beginPath();
      L.P.rain.forEach(([px,py,s,spd],j)=>{ if((j&1)!==lt) return; const len=H*(.022+s*.022), yy=y-len+((py*(h+len*2)+t*H*(.5+spd*.35))%(h+len*2)), xx=x-w*.15+((px*w*1.3-t*w*.05*(1+wind))%(w*1.3)+w*1.3)%(w*1.3);
        g.moveTo(xx,yy); g.lineTo(xx-len*(.12+.18*wind),yy+len); }); g.stroke(); } }
  if(L.P.snow){ g.fillStyle=rgba(P2,.95); for(const [px,py,s,spd,ph] of L.P.snow){ const yy=y-H*.01+((py*(h+H*.02)+t*H*(.022+spd*.03))%(h+H*.02)), xx=x+((px*w+t*w*.03*wind+Math.sin(t*.9+ph*6)*w*.04)%w+w)%w; g.beginPath(); g.arc(xx,yy,(.7+s*1.5)*k6,0,6.283); g.fill(); } }
  g.restore(); }
// a room's light at time t (roomLight in kit.js built its layers): the dark laid over everything, a plug in the hole of each light not lit
// at this moment, then each light's glow with the flame's flicker and the lamp's flame itself again, bright, over the dark. The glows also
// shine over a 'dark' actor that brings night on in a day or dusk room, as strongly as it has darkened. A beam of light is drawn after the dark.
function roomNight(g,sp,L,W,H,t,Dur,dx){ const acts=sp.a||[], lights=L.lights||[], vis=o=>{ const t0=o.t?o.t[0]:-1, t1=o.t?o.t[1]:Dur+5; if(t<t0||t>t1) return 0; return (t0<=0?1:sstep(t0,t0+.9,t))*(t1>=Dur?1:1-sstep(t1-.9,t1,t)); };
  let dk=0; for(const [ty,o] of acts) if(ty==='dark'){ const v=vis(o); if(v>0){ const m=o.m||[Math.max(0,o.t?o.t[0]:0),Math.min(Dur,o.t?o.t[1]:Dur)], u=ease(clamp((t-m[0])/((m[1]-m[0])||1))), al=Array.isArray(o.al)?lerp(o.al[0],o.al[1],u):(o.al??.4); dk=Math.max(dk,al*v); } }
  const G=clamp((L.lightN||0)+dk*1.6); if(!L.nightOv&&(G<=.01||!lights.some(l=>l.glow))) return;
  g.save(); g.translate(dx,0);
  if(L.nightOv){ put(g,L.nightOv,-L.M,0); for(const l of lights) if(l.plug){ const v=vis(acts[l.i][1]); if(v<.99){ g.globalAlpha=1-v; put(g,l.plug,l.px,l.py); } } g.globalAlpha=1; }
  if(G>.01&&lights.length){ g.globalCompositeOperation='lighter'; for(const l of lights){ if(!l.glow) continue; const v=vis(acts[l.i][1]); if(v<=.01) continue; g.globalAlpha=clamp(G*v*(1+Math.sin(t*7+l.i)*.08+Math.sin(t*13)*.05)); put(g,l.glow,l.gx,l.gy); }
    g.globalCompositeOperation='source-over'; g.globalAlpha=1;
    for(const l of lights) if(l.ty==='lamp2'){ const v=vis(acts[l.i][1]); if(v>.01){ g.globalAlpha=v; lampFlame(g,l.x,l.fy-l.h,l.h,t,l.i); } } g.globalAlpha=1; }
  if(L.nightOv) acts.forEach(([ty,o],i)=>{ if(ty!=='beam'&&!(ty==='rays'&&o.z!=='sky')) return; const v=vis(o); if(v<=.01) return; const m=o.m||[Math.max(0,o.t?o.t[0]:0),Math.min(Dur,o.t?o.t[1]:Dur)], u=ease(clamp((t-m[0])/((m[1]-m[0])||1))); g.globalAlpha=v; drawActor(g,ty,o,t,L,W,H,Dur,i,u); });
  g.restore(); }
// The scene time by which everything staged has happened: line 2's staging (its moves and the camera are done by
// l2e+1.5), or whatever begins later. A time at or past the scene's end means "to the end" and does not count. While the
// voice reads, the scene ends here instead of at dur (js/voice.js); what only drifts through the whole scene is left
// where it is, as it is when the reader moves on.
function stagedEnd(sp,B){ const late=v=>typeof v==='number'&&v<B.end-.01?v:0; let e=B.l2e+1.5;
  for(const [,o] of sp.a||[]){ if(!o) continue;
    for(const k of ['t','say','low']) if(Array.isArray(o[k])) e=Math.max(e,late(o[k][0])+.9,late(o[k][1]));
    if(Array.isArray(o.m)) e=Math.max(e,late(o.m[1]));
    if(Array.isArray(o.act)) e=Math.max(e,late(o.act[1])+.9,late(o.act[2])); }
  if(Array.isArray(sp.cm)) e=Math.max(e,late(sp.cm[1]));
  if(Array.isArray(sp.wxt)) e=Math.max(e,late(sp.wxt[0])+2,late(sp.wxt[1])+1);
  if(sp.seal!=null) e=Math.max(e,sp.seal+.8);
  return Math.min(B.end,e+.3); }
function D(sp){
  const B=resolveBeats(sp);
  return { side:sp.side||'right', dur:sp.dur||14, end:stagedEnd(sp,B), cps:sp.cps||.48, desc:sp.d||'', sealAt:sp.seal,
  build(W,H){ const seed=sp.seed||7, L=buildSet(sp,W,H,seed);
    if(typeof perchify==='function') perchify(sp,L,W,H);
    if(typeof varify==='function') varify(sp);
    if(typeof normScale==='function') normScale(sp,L,W,H);
    L.acts=sp.a; L.tm=sp.tm||'day'; L.winter=sp.wx==='snow'; L.wind=sp.wind??(sp.wx==='storm'?2.5:0);
    L.spr=(sp.a||[]).map(([ty,o])=>SPRITES[ty]?makeSprite(ty,o,(Array.isArray(o.s)?o.s[0]:(o.s||.2))*W,{W,H,L}):null);
    (sp.a||[]).forEach(([ty,o],i)=>{ if(ty==='bore'&&typeof boreGet==='function') boreGet(L,o,i,W,H); }); // a bore's layers are made with the scene, not on its first frame
    L.cl=[cloudPuff(W*.22,seed+1),cloudPuff(W*.17,seed+2),cloudPuff(W*.26,seed+3)];
    L.P={rain:sp.wx==='rain'||sp.wx==='storm'?particles(sp.wx==='storm'?240:140,seed):null,snow:sp.wx==='snow'?particles(110,seed):null};
    (sp.a||[]).forEach(([ty,o],i)=>{ if(ty==='stars'||ty==='leaves'||ty==='dew'||ty==='dust') L.P[i]=particles(o.n||(ty==='stars'?40:18),seed+i); });
    if(sp.s==='room'&&typeof roomLight==='function') roomLight(sp,L,W,H);
    return L; },
  draw(g,W,H,t,L,Dur){
    const pan=(t/Dur-.5)*W*.03*(sp.pan??1), room=sp.s==='room', off=room?{sky:-pan*.6,mid:-pan*.6,fg:-pan*.6}:{sky:-pan*.3,mid:-pan*.6,fg:-pan}, M=L.M, acts=sp.a||[]; // a room pans as one body
    const cam=camAt(sp,t); g.save(); if(cam){ g.translate(W/2,H/2); g.scale(cam.z,cam.z); g.translate(-cam.x*W,-cam.y*H); }
    const wxa=wxAt(sp,t,Dur), dim=sp.wx==='rain'||sp.wx==='storm'?1-.65*wxa:1;
    if(L.late){ const Q=L.late; if(Q.paper!==L.paper) bakeLate(L,H); // the paper and the clear sky, the same with the weather laid over it as far as it has come; then the land
      g.save(); g.translate(off.sky-M,0); if(wxa<.996) put(g,Q.A); if(wxa>.004){ g.globalAlpha=wxa; put(g,Q.B); } g.restore(); }
    else if(room){ if(!L.rb||L.rb.paper!==L.paper) bakeRoom(sp,L,H); g.save(); g.translate(off.mid-M,0); put(g,L.rb.c); g.restore(); }
    else put(g,L.paper);
    if(!room) put(g,L.bg,off.sky-M,0);
    if(L.drift) for(const [my,mh,ma,mp,ms] of L.drift){ g.save(); g.translate(off.sky,0); mist2(g,W,my,mh,ma,mp+t*ms); g.restore(); }
    // solid things (boats, people, animals, carts) are drawn far-to-near by where they stand, so a nearer one hides what is behind it
    const SOLID={boat:1,junk:1,raft:1,fig:1,dragonboat:1,whale:1,sedan:1,chariot:1,deer:1,whitedeer:1,hare:1,tiger:1,monkey:1,bear:1,lion:1,qilin:1,saltcart:1,bore:1,tiderider:1};
    const uOf=o=>{ const m=o.m||[Math.max(0,o.t?o.t[0]:0),Math.min(Dur,o.t?o.t[1]:Dur)]; return ease(clamp((t-m[0])/((m[1]-m[0])||1))); };
    const order=z=>{ const L_=acts.map((a,i)=>[a,i]).filter(([[ty,o]])=>zOf(L,ty,o,W,H,uOf(o))===z), slots=[], sol=[];
      L_.forEach((e,k)=>{ if(SOLID[e[0][0]]){ slots.push(k); sol.push(e); } });
      const yOf=([[ty,o]])=>{ if(o.on!=null&&acts[o.on]&&acts[o.on][0]==='bore') return yOf([acts[o.on]])+.01; const m=o.m||[Math.max(0,o.t?o.t[0]:0),Math.min(Dur,o.t?o.t[1]:Dur)], u=ease(clamp((t-m[0])/((m[1]-m[0])||1))), V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v, x=V(o.x??.5)*W;
        return (o.y==='g'?(L.ground?L.ground(x):H*.9):o.y==='r'?(L.ridge?L.ridge(x):H*.6):V(o.y??.8)*H)+H*(o.dy||0); };
      sol.sort((a,b)=>yOf(a)-yOf(b)); slots.forEach((k,j)=>L_[k]=sol[j]); return L_; };
    const C={};
    const run=z=>order(z).forEach(([[ty,o],i])=>{
      const t0=o.t?o.t[0]:-1, t1=o.t?o.t[1]:Dur+5; if(t<t0||t>t1) return; if(L.nightOv&&(ty==='beam'||ty==='rays'&&o.z!=='sky')) return; // (in a dark room a beam or rays of light come after the dark: roomNight)
      const al=(t0<=0?1:sstep(t0,t0+.9,t))*(t1>=Dur?1:1-sstep(t1-.9,t1,t)); if(al<=.01) return;
      const m=o.m||[Math.max(0,t0),Math.min(Dur,t1)], u=ease(clamp((t-m[0])/((m[1]-m[0])||1)));
      g.save(); { const lc=layerClip(sp,L,W,H,ty,o,z,u,off,C); if(lc) g.clip(lc); } g.translate(off[z],0); if(z==='sky'&&L.win){ const V=L.winV||L.win; g.beginPath(); g.rect(V[0],V[1],V[2],V[3]); g.clip(); }
      if(z==='sky'&&typeof CELEST!=='undefined'&&CELEST[ty]&&!o.front){ if(L.clipBg) g.clip(L.clipBg); if(L.clipMid){ g.translate(off.mid-off[z],0); g.clip(L.clipMid); g.translate(off[z]-off.mid,0); } }
      if(o.ghost){ const V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v, gx=V(o.x??.5)*W, Sb=o.on!=null&&typeof boreOf==='function'?boreOf(L,o.on,t,H,Dur):null, gy=(Sb?Sb.foot-Sb.hf*.9:o.y==='g'?H*.9:o.y==='r'?H*.6:V(o.y??.8)*H)-H*.12, rr=H*(o.halo||.22); // (a ghost riding a bore: its halo on the crest)
        const hg=g.createRadialGradient(gx,gy,0,gx,gy,rr); hg.addColorStop(0,rgba(P2,.75*al)); hg.addColorStop(1,rgba(P2,0)); g.fillStyle=hg; g.fillRect(gx-rr,gy-rr,rr*2,rr*2); }
      const dm=WXDIM[ty]?dim:1; g.globalAlpha=al*dm*(o.ghost?.55:1); const cl=z==='sky'&&typeof CELEST!=='undefined'&&CELEST[ty]&&o.glint&&L.water; drawActor(g,ty,cl?Object.assign({},o,{glint:0}):o,t,L,W,H,Dur,i,u); g.restore();
      if(cl){ g.save(); g.clip(C.w||(C.w=waterPath(sp,L,W,H,off.fg))); g.translate(off[z],0); g.globalAlpha=al*dm; const V=v=>Array.isArray(v)?lerp(v[0],v[1],u):v, gx=V(o.x??.5)*W; if(ty==='moon') glints(g,gx,L.water+H*.03,H*.92,W*.07,t,P2,.85); else if(ty==='sun') glints(g,gx,L.water+H*.03,H*.8,W*.05,t,ZHU,.35); g.restore(); } });
    run('sky');
    const wa=sp.wxt?sstep(sp.wxt[0],sp.wxt[0]+1.5,t)*(sp.wxt[1]>=Dur?1:1-sstep(sp.wxt[1]-1.5,sp.wxt[1],t)):1; // wxt: [t0,t1] — the rain or snow comes on at t0 and stops at t1
    if(room&&L.winV&&wa>.01&&(L.P.rain||L.P.snow)) roomFall(g,L,t,wa,off.mid,sp.wind??(sp.wx==='storm'?2.5:0),H); // a room's weather is seen through its window, beyond the lattice
    if(L.hasBank){ g.save(); g.clip(C.c||(C.c=crestPath(L,W,H,off.fg))); put(g,L.mid,off.mid-M,0); g.restore(); } else if(!(L.rb&&L.rb.mid)) put(g,L.mid,off.mid-M,0);
    if(L.water){ g.save(); g.clip(C.w||(C.w=waterPath(sp,L,W,H,off.fg))); waterLines(g,W,L.water+3,H,t,sp.seed||7,.36); g.restore(); }
    if(typeof UNDER!=='undefined') acts.forEach(([ty,o],i)=>{ if(!UNDER[ty]) return; const t0=o.t?o.t[0]:-1, t1=o.t?o.t[1]:Dur+5; if(t<t0||t>t1) return; // (the rough water behind a bore)
      const al=(t0<=0?1:sstep(t0,t0+.9,t))*(t1>=Dur?1:1-sstep(t1-.9,t1,t)); if(al<=.01) return; const m=o.m||[Math.max(0,t0),Math.min(Dur,t1)], u=ease(clamp((t-m[0])/((m[1]-m[0])||1)));
      g.save(); if(L.water) g.clip(C.w||(C.w=waterPath(sp,L,W,H,off.fg))); g.translate(off.mid,0); g.globalAlpha=al; UNDER[ty](g,{o,t,L,W,H,i,u,Dur}); g.restore(); });
    run('mid'); if(!L.fgEmpty) put(g,L.fg,off.fg-M,0); if(L.tufts){ g.save(); g.translate(off.fg,0); bankGrass(g,L.tufts,t,L.wind||0); g.restore(); } run('fg');
    if(room) roomNight(g,sp,L,W,H,t,Dur,off.mid);
    if(!room&&wa>.01){ g.save(); g.globalAlpha=wa; if(L.P.snow) snowfall(g,W,H,t,L.P.snow,sp.wind||0); if(L.P.rain) rainfall(g,W,H,t,L.P.rain,sp.wind??(sp.wx==='storm'?2.5:0)); g.restore(); }
    g.restore();
    if(sp.mem){ const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.62); vg.addColorStop(0,rgba(P2,0)); vg.addColorStop(1,rgba(P2,.9)); g.fillStyle=vg; g.fillRect(0,0,W,H); g.fillStyle='rgba(170,140,100,.07)'; g.fillRect(0,0,W,H); }
    veil(g,W,H,this.side,.42); grain(g,W,H);
  } };
}
