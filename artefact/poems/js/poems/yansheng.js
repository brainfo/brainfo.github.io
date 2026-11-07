'use strict';
// Hand-painted poem: 留題延生觀後山上小堂.

/* ============ poem: 蘇軾 留題延生觀後山上小堂 ============ */
function veil(g,W,H,side,a=.6){ const cx=side==='right'?W*.9:W*.1, rx=W*.24, ry=H*.46; g.save(); g.translate(cx,H*.32); g.scale(1,ry/rx);
  const gr=g.createRadialGradient(0,0,0,0,0,rx); gr.addColorStop(0,rgba(P2,a)); gr.addColorStop(.6,rgba(P2,a*.55)); gr.addColorStop(1,rgba(P2,0)); g.fillStyle=gr; g.fillRect(-rx,-rx,rx*2,rx*2); g.restore(); }
function ripples(g,x0,x1,y,h,t,seed,a=.4){ const r=mulberry(seed), span=x1-x0; g.lineCap='round';
  for(let k=0;k<16;k++){ const yy=y+r()*h, len=span*(.04+r()*.1), sp=6+r()*12, x=x0+((r()*span+t*sp)%(span+len))-len;
    g.strokeStyle=rgba(K,a*(.4+r()*.6)); g.lineWidth=.7+r()*.8; g.beginPath(); g.moveTo(x,yy); g.quadraticCurveTo(x+len*.5,yy-1.4,x+len,yy); g.stroke(); } }
function skyWash(g,W,H,a){ const gr=g.createLinearGradient(0,0,0,H*.7); gr.addColorStop(0,rgba(K,a)); gr.addColorStop(1,rgba(K,0)); g.fillStyle=gr; g.fillRect(0,0,W,H*.7); }
function crPt(P,u){ const n=P.length-1, f=clamp(u)*n, i=Math.min(n-1,Math.floor(f)), s=f-i, p0=P[Math.max(0,i-1)], p1=P[i], p2=P[i+1], p3=P[Math.min(n,i+2)];
  const c=(a,b,c2,d)=>.5*((2*b)+(-a+c2)*s+(2*a-5*b+4*c2-d)*s*s+(-a+3*b-3*c2+d)*s*s*s); return [c(p0[0],p1[0],p2[0],p3[0]),c(p0[1],p1[1],p2[1],p3[1])]; }

const Y1={ side:'right', dur:17,
  desc:'A scholar climbs a zigzag stair up towering karst peaks above a mountain stream; the small hall waits on the highest crag.',
  build(W,H){
    const L={}, NH=H*2; L.NH=NH;
    let [c,g]=mk(W,H*1.3); L.far=c;
    { const FH=H*1.3, r=mulberry(201); for(let i=0;i<7;i++){ const p=pillar({x:W*(.06+i*.15+(r()-.5)*.05),ty:FH*(.1+r()*.32),by:FH*.95,w:W*(.07+r()*.07),seed:300+i,dark:.5,tex:.22,top:.5,dome:.3,fade:.6}); place(g,p); } }
    { const f0=L.far; L.far=shrink(f0,2); f0.width=f0.height=1; }
    [c,g]=mk(W,H*1.6); L.mid=c;
    { const MH=H*1.6, r=mulberry(202); for(let i=0;i<5;i++){ const w=W*(.09+r()*.06), p=pillar({x:W*(.12+i*.21+(r()-.5)*.06),ty:MH*(.16+r()*.3),by:MH*.97,w,seed:400+i,dark:.72,tex:.3,top:.55,dome:.3,fade:.5}); place(g,p);
      if(r()<.75){ const q=p.crown[2+Math.floor(r()*4)]; inkPine(g,q[0],q[1]+2,w*.55,410+i,(r()-.5)*.8,.75); } } }
    [c,g]=mk(W,NH); L.near=c;
    const P=(x,ty,w,seed,o={})=>{ const p=pillar(Object.assign({x:W*x,ty:NH*ty,by:NH*.99,w:W*w,seed,tex:.42,top:.55,dome:.34,fade:.2},o)); place(g,p); return p; };
    const R1=P(.94,.44,.13,501,{dark:.8,side:1}), A3=P(.19,.25,.15,502,{side:-1}), A1=P(.35,.15,.19,503,{side:-1}), A2=P(.53,.12,.18,504,{side:1}), L1=P(.02,-.03,.17,505,{side:-1,dark:1.1,dome:.1});
    for(const [p,k,s,ln] of [[A3,3,.1,-.4],[A1,2,.12,.3],[A1,6,.08,.6],[R1,4,.1,-.5],[L1,6,.11,.8]]){ const q=p.crown[k]; inkPine(g,q[0],q[1]+3,W*s,600+k,ln); }
    for(const [p,f,s,ln,sd] of [[A1,.33,.085,1.1,'R'],[A2,.5,.075,1.0,'R'],[L1,.4,.1,1.2,'R'],[A3,.55,.075,-1,'L']]){ const q=p[sd][Math.round(f*36)]; inkPine(g,q[0],q[1],W*s,700+Math.round(f*100),ln); }
    const top=A2.crown[4]; inkHall(g,top[0],top[1]+W*.006,W*.07);
    const zz=[[.02,.942],[.3,.942],[.42,.885],[.29,.79],[.44,.687],[.33,.584],[.46,.48],[.37,.386],[.5,.292],[.43,.212],[.51,.158]].map(([x,y])=>[W*x,NH*y]);
    const path=[]; for(let i=1;i<zz.length;i++){ const a=zz[i-1], b=zz[i]; for(let k=i>1?1:0;k<=12;k++){ const u=k/12; path.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u)+Math.sin(u*Math.PI)*H*.012]); } }
    L.path=path; L.len=[0]; for(let i=1;i<path.length;i++) L.len.push(L.len[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
    g.lineCap='round'; g.lineJoin='round'; g.strokeStyle=rgba(P2,.82); g.lineWidth=H*.011; for(let i=1;i<path.length;i++){ if(i%13>9) continue; g.beginPath(); g.moveTo(path[i-1][0],path[i-1][1]); g.lineTo(path[i][0],path[i][1]); g.stroke(); }
    stroke(g,resample(path.map(p=>[p[0],p[1]+H*.009]),5),{w:1.7,k:.55,h:.6,e:.6,tp:1,dry:.55,seed:808});
    g.strokeStyle=rgba(K,.32); g.lineWidth=1; g.beginPath(); for(let i=0;i<path.length;i+=2){ const p=path[i]; g.moveTo(p[0]-H*.006,p[1]+H*.007); g.lineTo(p[0]+H*.006,p[1]+H*.007); } g.stroke();
    [c,g]=mk(W,H); L.fg=c;
    g.fillStyle=rgba(P2,.92); g.fillRect(0,H*.86,W,H*.2);
    { const by=H*.885, x0=-W*.01, x1=W*.31;
      for(const px of [.09,.22]){ stroke(g,[[W*px,by],[W*px+1,by+H*.07]],{w:W*.024,k:.55,h:1,e:.75,tp:1,dry:.55,seed:(px*100)|0}); stroke(g,[[W*px-W*.02,by+H*.085],[W*px+W*.02,by+H*.085]],{w:1.2,k:.4,h:.5,e:.3,dry:.5,seed:9}); }
      g.fillStyle=rgba(P2,.95); g.fillRect(x0,by-H*.012,x1-x0,H*.018);
      stroke(g,bz(x0,by-H*.012,W*.1,by-H*.016,W*.2,by-H*.016,x1,by-H*.01,20),{w:H*.006,k:.8,h:1,e:.6,tp:1,dry:.35,seed:911}); stroke(g,bz(x0,by+H*.006,W*.1,by+H*.002,W*.2,by+H*.002,x1,by+H*.006,20),{w:H*.008,k:.75,h:1,e:.7,tp:1,dry:.45,seed:912}); }
    inkRock(g,W*.12,H*1.06,W*.28,H*.16,901); inkRock(g,W*.6,H*1.0,W*.12,H*.07,902,.8); inkRock(g,W*.88,H*1.04,W*.3,H*.17,903);
    inkPine(g,W*.03,H*1.02,W*.3,904,1.3);
    return L;
  },
  draw(g,W,H,t,L,D){
    const T=L.NH-H, path=L.path, tot=L.len[L.len.length-1], u=ease(clamp((t-1.2)/(D-3.4))), s=u*tot;
    let i=1; while(i<path.length-1&&L.len[i]<s) i++;
    const a=path[i-1], b=path[i], f=clamp((s-L.len[i-1])/((L.len[i]-L.len[i-1])||1)), cx=lerp(a[0],b[0],f), cy=lerp(a[1],b[1],f);
    const c0=clamp(1-(cy-H*.62)/T), cs=c0*c0*(3-2*c0), off=-T*(1-cs);
    put(g,L.paper); skyWash(g,W,H,.07);
    g.globalAlpha=.55; put(g,L.far,0,-H*.3*(1-cs)); g.globalAlpha=1;
    mist2(g,W,H*.95-H*.3*(1-cs)*.5,H*.22,.75,t*.006);
    put(g,L.mid,0,-H*.6*(1-cs));
    mist2(g,W,H*1.25-H*.6*(1-cs),H*.24,.8,.35-t*.008);
    put(g,L.near,0,off);
    for(const [yy,hh,aa,sh] of [[.5,.1,.55,.1],[.74,.12,.6,.6],[.9,.12,.5,.3]]) mist2(g,W,L.NH*yy+off,H*hh,aa,sh+t*.01*(sh>.4?-1:1));
    const fy=cs*1.3*H; put(g,L.fg,0,fy); ripples(g,0,W,H*.905+fy,H*.07,t,5,.35);
    scholar(g,cx,cy+off,H*.09,s/(H*.014),sstep(1.2,1.7,t)*(1-sstep(D-2.6,D-2.1,t)),b[0]<a[0]?-1:1);
    for(let k=0;k<3;k++){ const tt=t-8-k*.6; if(tt<0) continue; bird(g,W*(1.08-tt*.09-k*.05),H*(.26+k*.06)+Math.sin(tt*1.3+k)*H*.02,H*.018,tt*7+k,-1,.8); }
    veil(g,W,H,'right',.5); grain(g,W,H);
  }
};

const Y2={ side:'left', dur:17,
  desc:'In a deep gorge a long-tailed bird with eyed plumes takes off from a pine; above, an immortal maiden is drawn line by line on the terrace below the hall.',
  build(W,H){
    const L={}, NH=H*2; L.NH=NH;
    let [c,g]=mk(W,H*1.3); L.far=c;
    { const FH=H*1.3, r=mulberry(211); for(let i=0;i<6;i++){ const p=pillar({x:W*(.04+i*.19+(r()-.5)*.05),ty:FH*(.14+r()*.36),by:FH*.95,w:W*(.07+r()*.06),seed:320+i,dark:.45,tex:.2,top:.5,dome:.3,fade:.6}); place(g,p); } }
    { const f0=L.far; L.far=shrink(f0,2); f0.width=f0.height=1; }
    [c,g]=mk(W,NH); L.near=c;
    const P=(x,ty,w,seed,o={})=>{ const p=pillar(Object.assign({x:W*x,ty:NH*ty,by:NH,w:W*w,seed,tex:.42,top:.65,dome:.2,fade:.3},o)); place(g,p); return p; };
    const L1=P(.06,.46,.22,521,{side:-1,dark:1.05}), R2=P(.72,.56,.14,522,{side:-1}), L2=P(.25,.6,.12,523,{side:1}), R1=P(.93,.27,.22,524,{side:1,dark:1.05,dome:.12});
    for(const [p,k,s,ln] of [[L1,5,.12,.5],[L2,3,.09,-.3],[R2,4,.09,.4]]){ const q=p.crown[k]; inkPine(g,q[0],q[1]+3,W*s,620+k,ln); }
    const br=bz(W*.29,NH*.775,W*.36,NH*.738,W*.43,NH*.748,W*.53,NH*.724,20), rr=mulberry(532);
    stroke(g,br,{w:W*.013,k:.85,h:1,e:.35,tp:1,dry:.4,seed:531});
    for(const u of [.4,.68,.97]){ const p=br[Math.round(u*20)], ex=p[0]+W*(.02+rr()*.03), ey=p[1]-NH*(.018+rr()*.018);
      stroke(g,bz(p[0],p[1],p[0]+W*.01,p[1]-NH*.01,ex-W*.01,ey,ex,ey,8),{w:W*.005,k:.8,h:1,e:.3,dry:.3,seed:533}); pad(g,ex,ey,W*.045,W*.016,rr,1); }
    L.perch=br[12];
    const top=R1.crown[4]; inkHall(g,top[0]-W*.02,top[1]+W*.008,W*.09);
    const ty=NH*.475; L.maid=[W*.62,ty];
    { g.save(); g.translate(W*.62,ty-H*.25); g.scale(W*.13/(H*.33),1); const mg=g.createRadialGradient(0,0,0,0,0,H*.33); mg.addColorStop(0,rgba(P2,.8)); mg.addColorStop(.6,rgba(P2,.55)); mg.addColorStop(1,rgba(P2,0)); g.fillStyle=mg; g.fillRect(-H*.33,-H*.33,H*.66,H*.66); g.restore(); }
    const slab=new Path2D(); slab.moveTo(W*.5,ty); slab.lineTo(W*.9,ty); slab.lineTo(W*.9,ty+H*.03); slab.quadraticCurveTo(W*.7,ty+H*.07,W*.52,ty+H*.028); slab.closePath(); slab.bb=[W*.5,ty,W*.9,ty+H*.07];
    wash(g,slab,K,.3,1,.6); stroke(g,[[W*.49,ty],[W*.9,ty]],{w:H*.008,k:.8,h:1,e:.7,tp:1,dry:.3,seed:541});
    stroke(g,bz(W*.5,ty-H*.056,W*.63,ty-H*.06,W*.77,ty-H*.058,W*.9,ty-H*.055,20),{w:H*.005,k:.75,h:1,e:.6,tp:1,dry:.4,seed:542});
    for(let x=W*.5;x<=W*.9;x+=W*.05) stroke(g,[[x,ty-H*.064],[x+.5,ty]],{w:H*.006,k:.7,h:1,e:.6,tp:1,dry:.3,seed:(x|0)+543});
    return L;
  },
  draw(g,W,H,t,L,D){
    const T=L.NH-H, cp=ease(clamp((t-5.2)/5.6)), off=-T*(1-cp), s=H*.065;
    put(g,L.paper); skyWash(g,W,H,.06);
    g.globalAlpha=.6; put(g,L.far,0,-H*.3*(1-cp)); g.globalAlpha=1;
    mist2(g,W,H*1.05-H*.3*(1-cp),H*.25,.7,t*.006);
    put(g,L.near,0,off);
    for(const [yy,hh,aa,sh] of [[.66,.12,.6,.2],[.88,.14,.75,.7],[.36,.1,.45,.5]]) mist2(g,W,L.NH*yy+off,H*hh,aa,sh+t*.009*(sh>.4?-1:1));
    const p0=[L.perch[0],L.perch[1]-T-s*.38];
    if(t<4.8) fancyBird(g,p0[0],p0[1],s,{t,fly:0,look:sstep(.5,.8,Math.sin(t*.9))});
    else { const u=clamp((t-4.8)/6.4), v=u*u*(3-2*u)*.5+u*.5;
      const at=q=>{ const m=1-q; return [m*m*m*p0[0]+3*m*m*q*(p0[0]+W*.06)+3*m*q*q*W*.62+q*q*q*W*1.25, m*m*m*p0[1]+3*m*m*q*(p0[1]-H*.42)+3*m*q*q*H*.12+q*q*q*-H*.12]; };
      const q=at(v), q2=at(Math.min(1,v+.01)), ang=Math.atan2(q2[1]-q[1],q2[0]-q[0])*.45;
      if(u<1) fancyBird(g,q[0],q[1],s,{t,fly:sstep(4.8,5.3,t),ph:t*9,ang}); }
    const rv=ease(clamp((t-8.4)/5.4)), m=L.maid;
    maiden(g,m[0],m[1]+off,H*.48,{t,rev:rv,wash:sstep(13.4,14.9,t),dir:1});
    for(let k=0;k<3;k++){ const tt=t-11.5-k*.5; if(tt<0) continue; bird(g,W*(.18+tt*.07+k*.04),H*(.2+k*.05)+Math.sin(tt*1.4+k)*H*.015,H*.016,tt*7+k,1,.75); }
    veil(g,W,H,'left',.45); grain(g,W,H);
  }
};

const Y3={ side:'left', dur:16,
  desc:'Above the clouds the maiden rides a red phoenix, its long eyed plumes streaming, after Chang’e on the moon toad as the full moon rises.',
  build(W,H){
    const L={}; let [c,g]=mk(W,H); L.peaks=c; const r=mulberry(231);
    for(let i=0;i<6;i++){ const p=pillar({x:W*(.05+i*.18+(r()-.5)*.05),ty:H*(.7+r()*.16),by:H*1.15,w:W*(.08+r()*.06),seed:340+i,dark:.55,tex:.25,top:.5,dome:.3,fade:.6}); place(g,p);
      if(i===1){ const q=p.crown[4]; inkHall(g,q[0],q[1]+W*.004,W*.045,.8); } }
    L.cl=[cloudSprite(W*.12,71),cloudSprite(W*.09,72),cloudSprite(W*.15,73),cloudSprite(W*.1,74)];
    return L;
  },
  draw(g,W,H,t,L,D){
    const p=clamp(t/D), e=ease(p);
    put(g,L.paper); skyWash(g,W,H,.16);
    const mx=W*.8, my=H*lerp(.3,.22,e), mr=Math.min(W,H)*.11;
    let gr=g.createRadialGradient(mx,my,mr*.9,mx,my,mr*3.4); gr.addColorStop(0,rgba(K,.16)); gr.addColorStop(1,rgba(K,0)); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.fillStyle=rgba(P2,.97); g.beginPath(); g.arc(mx,my,mr,0,6.283); g.fill(); g.strokeStyle=rgba(K,.18); g.lineWidth=1; g.stroke();
    const cl=(k,x,y,sp)=>{ const s=L.cl[k]; g.drawImage(s,((x+t*sp)%(W*1.5))-W*.3,y,s.cw,s.ch); };
    cl(0,W*.55,H*.28,6); cl(1,W*.1,H*.12,4);
    put(g,L.peaks); mist2(g,W,H*.86,H*.22,.75,t*.01);
    const tx=W*lerp(.6,.74,e), ty=H*lerp(.47,.36,e)+Math.sin(t*1.3)*H*.01, ts=H*lerp(.085,.065,e);
    { g.save(); g.translate(tx,ty+ts*.35); g.scale(1,.25); const sg=g.createRadialGradient(0,0,0,0,0,ts*1.2); sg.addColorStop(0,rgba(K,.09)); sg.addColorStop(1,rgba(K,0)); g.fillStyle=sg; g.fillRect(-ts*1.2,-ts*1.2,ts*2.4,ts*2.4); g.restore(); }
    toad(g,tx,ty,ts,t);
    maiden(g,tx-ts*.05,ty-ts*.22+.56*ts*2.6,ts*2.6,{t,up:1,dir:-1,wind:.55});
    const fx=W*lerp(-.3,.56,ease(clamp((t-.6)/(D-1)))), fy=H*lerp(.66,.44,e)+Math.sin(t*1.1)*H*.03, fs=H*lerp(.16,.11,e);
    phoenix(g,fx,fy,fs,{t,ph:t*3.6,dir:1,rider:(x)=>maiden(x,-.04,-.22+.56*1.7,1.7,{t,up:1,dir:-1,wind:1})});
    cl(2,W*.0,H*.62,10); cl(3,W*.7,H*.5,7);
    veil(g,W,H,'left',.4); grain(g,W,H);
  }
};

const Y4={ side:'left', dur:17, sealAt:11,
  desc:'Evening at the empty hall: stream grass and cliff flowers sway beside the rocks, and two butterflies drift in through the loose bamboo blind.',
  build(W,H){
    const L={}; let [c,g]=mk(W,H); L.bg=c; const r=mulberry(241);
    for(let i=0;i<4;i++){ const p=pillar({x:W*(.04+i*.13),ty:H*(.3+r()*.15),by:H*.95,w:W*(.08+r()*.05),seed:360+i,dark:.4,tex:.22,top:.55,dome:.3,fade:.7}); place(g,p); }
    mist2(g,W,H*.7,H*.3,.85,.2);
    [c,g]=mk(W,H); L.hall=c;
    const ey=H*.13, ex=W*.44, rr=mulberry(242);
    const ig=g.createLinearGradient(0,H*.17,0,H*.8); ig.addColorStop(0,rgba(K,.34)); ig.addColorStop(.6,rgba(K,.17)); ig.addColorStop(1,rgba(K,.09));
    g.fillStyle=ig; g.fillRect(W*.505,H*.17,W*.49,H*.63);
    for(let k=0;k<9;k++) wash(g,blobPath(W*(.53+rr()*.43),H*(.3+rr()*.32),W*(.02+rr()*.04),H*(.1+rr()*.15),k+300,.3),K,.05+rr()*.05,W*.012,0);
    const ink=(P,w,k,dry,sd)=>stroke(g,P,{w,k,h:.8,e:.4,tp:1,dry,seed:sd});
    ink([[W*.63,H*.665],[W*.89,H*.665]],2.6,.5,.3,31); ink([[W*.65,H*.665],[W*.652,H*.78]],1.8,.42,.3,32); ink([[W*.87,H*.665],[W*.868,H*.78]],1.8,.42,.3,33);
    wash(g,blobPath(W*.7,H*.628,W*.013,H*.034,34,.1),K,.38,1,.5);
    const twig=bz(W*.7,H*.6,W*.69,H*.52,W*.72,H*.47,W*.765,H*.43,14); ink(twig,1.7,.5,.2,35);
    ink(bz(W*.705,H*.53,W*.72,H*.51,W*.735,H*.505,W*.75,H*.49,8),1.1,.45,.2,36);
    for(const u of [.55,.75,.95,.4]){ const p=twig[Math.round(u*14)]; for(let j=0;j<5;j++){ const a=j/5*6.283; g.fillStyle=rgba(ZHU,.3); g.beginPath(); g.ellipse(p[0]+Math.cos(a)*H*.006,p[1]+Math.sin(a)*H*.006,H*.005,H*.003,a,0,6.283); g.fill(); } g.fillStyle=rgba(K,.7); g.beginPath(); g.arc(p[0],p[1],H*.002,0,6.283); g.fill(); }
    wash(g,blobPath(W*.82,H*.648,W*.014,H*.012,37,.1),K,.45,.8,.5); ink([[W*.808,H*.66],[W*.806,H*.665]],1.4,.5,0,38); ink([[W*.832,H*.66],[W*.834,H*.665]],1.4,.5,0,39);
    const roof=new Path2D(); roof.moveTo(ex-W*.05,ey-H*.09); roof.quadraticCurveTo(ex,ey,ex+W*.06,ey+H*.012); roof.lineTo(W*1.02,ey+H*.012); roof.lineTo(W*1.02,-4); roof.lineTo(ex-W*.06,-4); roof.closePath(); roof.bb=[ex-W*.06,-4,W*1.02,ey+H*.012];
    wash(g,roof,K,.4,2.5,.5);
    g.save(); g.clip(roof); for(let x=ex+W*.07;x<W*1.02;x+=W*.022){ stroke(g,[[x,ey+H*.01],[x-(x-ex)*.06,-H*.02]],{w:H*.006,k:.38,h:1,e:.7,tp:1,dry:.5,seed:(x|0)+40}); } g.restore();
    for(let x=ex+W*.07;x<W;x+=W*.022){ g.fillStyle=rgba(K,.82); g.beginPath(); g.arc(x,ey+H*.014,W*.0065,0,Math.PI); g.fill(); g.beginPath(); g.moveTo(x+W*.007,ey+H*.012); g.lineTo(x+W*.011,ey+H*.03); g.lineTo(x+W*.015,ey+H*.012); g.fill(); }
    stroke(g,bz(ex+W*.07,ey+H*.016,ex+W*.02,ey+H*.012,ex-W*.03,ey-H*.03,ex-W*.06,ey-H*.1,12),{w:H*.013,k:.9,h:1,e:.3,tp:1,dry:.25,seed:5});
    g.fillStyle=rgba(K,.15); g.fillRect(W*.5,H*.163,W*.5,H*.032);
    ink([[W*.5,H*.163],[W,H*.163]],2.2,.8,.35,7); ink([[W*.5,H*.195],[W,H*.195]],1.8,.65,.45,8);
    for(const px of [W*.505,W*.985]){ g.fillStyle=rgba(K,.14); g.fillRect(px-W*.011,ey+H*.02,W*.022,H*.78-ey);
      stroke(g,[[px-W*.011,ey+H*.02],[px-W*.012,H*.79]],{w:2.4,k:.78,h:.6,e:.5,tp:1,dry:.45,seed:11}); stroke(g,[[px+W*.011,ey+H*.02],[px+W*.012,H*.79]],{w:1.8,k:.6,h:.6,e:.5,tp:1,dry:.5,seed:12});
      wash(g,blobPath(px,H*.79,W*.02,H*.016,13,.15),K,.3,1,.5); }
    g.fillStyle=rgba(P2,.9); g.fillRect(W*.43,H*.8,W*.6,H*.06); g.fillStyle=rgba(K,.08); g.fillRect(W*.43,H*.8,W*.6,H*.06);
    ink([[W*.43,H*.8],[W,H*.8]],2.4,.8,.35,13); ink([[W*.43,H*.86],[W,H*.86]],1.8,.55,.5,14); ink([[W*.432,H*.8],[W*.43,H*.86]],1.8,.6,.3,15);
    const rs=mulberry(243); L.slat=[]; for(let i=0;i<29;i++) L.slat.push({a:.3+rs()*.28,w:.9+rs()*1,g0:rs(),gl:rs()*.05,s:(rs()-.5)*1.4});
    [c,g]=mk(W,H); L.fg=c;
    g.fillStyle=rgba(P2,.9); g.fillRect(0,H*.9,W,H*.12);
    L.rock=inkRock(g,W*.19,H*.94,W*.3,H*.3,951); inkRock(g,W*.42,H*.96,W*.13,H*.1,952,.85);
    const R=mulberry(953); L.grass=[]; L.fl=[];
    for(let k=0;k<30;k++){ const x=W*(.01+R()*.5); L.grass.push({x,y:H*(.9+R()*.04),len:H*(.08+R()*.15),a:-1.57+(R()-.5)*1.1,b:(R()-.5)*1.4,w:W*(.004+R()*.004),ph:R()*6,k:.45+R()*.4}); }
    for(let k=0;k<5;k++){ const q=L.rock[3+Math.floor(R()*9)]; L.fl.push({x:q[0],y:q[1]+H*.01,len:H*(.08+R()*.1),a:-1.57+(R()-.5)*.9,ph:R()*6,n:3+Math.floor(R()*3),seed:960+k}); }
    return L;
  },
  draw(g,W,H,t,L,D){
    const ev=sstep(0,D,t);
    put(g,L.paper);
    let gr=g.createLinearGradient(0,0,W*.6,H*.6); gr.addColorStop(0,`rgba(176,128,78,${.08+.08*ev})`); gr.addColorStop(1,'rgba(176,128,78,0)'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    put(g,L.bg); put(g,L.hall);
    const flyB=(k)=>{ const st=k?4.5:1.2, en=k?15.6:12.2, u=clamp((t-st)/(en-st)); if(t<st) return null;
      const K1=k?[[.08,.72],[.18,.58],[.3,.66],[.36,.48],[.48,.56],[.56,.46],[.68,.52],[.8,.44]]:[[.28,.62],[.22,.46],[.36,.4],[.44,.54],[.52,.4],[.62,.36],[.74,.46],[.86,.4]];
      const q=crPt(K1,u); return [q[0]*W,q[1]*H+Math.sin(t*7+k)*H*.008,u]; };
    const bs=[flyB(0),flyB(1)];
    bs.forEach((b,k)=>{ if(b&&b[0]>W*.515){ const a=(1-sstep(.82,1,b[2]))*.7; butterfly(g,b[0],b[1],H*.022,t*13+k,.25*Math.sin(t*2+k),a); } });
    const yb0=H*.205, yb1=H*.535, xl=W*.516, xr=W*.974, sw=Math.sin(t*.8)*W*.005, gap=H*.0145, n=Math.floor((yb1-yb0)/gap);
    g.lineCap='round';
    for(let i=1;i<=n;i++){ const f=i/n, y=yb0+i*gap, dx=sw*Math.pow(f,1.4)+Math.sin(t*1.9+f*3)*W*.0012*f, q=L.slat[i%L.slat.length];
      g.strokeStyle=rgba(K,q.a); g.lineWidth=Math.max(.7,q.w*H*.0016); g.beginPath(); g.moveTo(xl+dx,y); g.lineTo(lerp(xl,xr,q.g0)+dx,y+.4); g.moveTo(lerp(xl,xr,Math.min(1,q.g0+q.gl))+dx,y+.4); g.lineTo(xr+dx,y+q.s); g.stroke(); }
    g.strokeStyle=rgba(K,.5); g.lineWidth=Math.max(.7,H*.0013); g.beginPath();
    for(const cx of [.12,.38,.62,.88]){ const x=lerp(xl,xr,cx); for(let i=0;i<=12;i++){ const f=i/12, dx=sw*Math.pow(f,1.4); i?g.lineTo(x+dx,lerp(yb0,yb1,f)):g.moveTo(x+dx,lerp(yb0,yb1,f)); } } g.stroke();
    stroke(g,[[xl+sw,yb1],[xr+sw,yb1]],{w:H*.006,k:.75,h:1,e:.9,tp:1,dry:.3,seed:21});
    stroke(g,[[xl,yb0],[xr,yb0]],{w:H*.022,k:.6,h:1,e:.95,tp:1,dry:.3,seed:20});
    for(const cx of [.3,.72]){ const x=lerp(xl,xr,cx), a=Math.sin(t*1.4+cx*5)*.08, ex2=x+Math.sin(a)*H*.12, ey2=yb0+Math.cos(a)*H*.12;
      g.strokeStyle=rgba(K,.55); g.lineWidth=1; g.beginPath(); g.moveTo(x,yb0); g.lineTo(ex2,ey2); g.stroke();
      g.fillStyle=rgba(ZHU,.75); g.beginPath(); g.moveTo(ex2-H*.006,ey2); g.lineTo(ex2+H*.006,ey2); g.lineTo(ex2+H*.004+Math.sin(a)*H*.01,ey2+H*.035); g.lineTo(ex2-H*.004+Math.sin(a)*H*.01,ey2+H*.035); g.closePath(); g.fill();
      g.fillStyle=rgba(K,.8); g.beginPath(); g.arc(ex2,ey2,H*.005,0,6.283); g.fill(); }
    put(g,L.fg); ripples(g,0,W*.45,H*.915,H*.07,t,9,.35);
    for(const s of L.grass){ const sway=Math.sin(t*1.3+s.ph+s.x*.01)*.18, P=flow(s.x,s.y,s.a,s.len,s.b+sway,.1,.6,1.2,t,s.ph,14); stroke(g,P,{w:s.w,k:s.k,h:.9,e:.05,tp:1.3,jit:.05,seed:3}); }
    for(const fl of L.fl){ const sway=Math.sin(t*1.1+fl.ph)*.12, P=flow(fl.x,fl.y,fl.a,fl.len,sway,.05,.5,1,t,fl.ph,12), tip=P[P.length-1];
      stroke(g,P,{w:1.2,k:.6,h:1,e:.4,tp:1,seed:4}); const r=mulberry(fl.seed);
      for(let j=0;j<fl.n;j++){ const bx=tip[0]+(r()-.5)*H*.04, by=tip[1]+(r()-.5)*H*.03, br=H*(.008+r()*.006);
        g.strokeStyle=rgba(K,.4); g.lineWidth=.7; g.beginPath(); g.moveTo(tip[0],tip[1]); g.lineTo(bx,by); g.stroke();
        for(let pp=0;pp<5;pp++){ const pa=pp/5*6.283+j, px=bx+Math.cos(pa)*br, py=by+Math.sin(pa)*br; g.fillStyle=r()<.5?rgba(ZHU,.22):rgba(K,.12); g.beginPath(); g.ellipse(px,py,br*.8,br*.5,pa,0,6.283); g.fill(); }
        g.fillStyle=rgba(K,.85); g.beginPath(); g.arc(bx,by,br*.3,0,6.283); g.fill(); } }
    bs.forEach((b,k)=>{ if(b&&b[0]<=W*.515) butterfly(g,b[0],b[1],H*.022,t*13+k,.25*Math.sin(t*2+k),1); });
    g.fillStyle=rgba(K,.06*ev); g.fillRect(0,0,W,H);
    veil(g,W,H,'left',.35); grain(g,W,H);
  }
};

const YANSHENG={
  id:'yansheng', short:'延生觀後山', paper:'xuan',
  title:'留題延生觀後山上小堂', titleLines:['留題延生觀後山上小堂'],
  author:'蘇軾', era:'北宋', authorEn:'Su Shi', eraEn:'Northern Song', seal:'子瞻',
  enTitle:'Left on the wall of the small hall on the hill behind Yansheng Daoist Temple',
  about:'Su Shi wrote this in 1062, during his first posting at Fengxiang. That spring he was sent out to review prison cases in the nearby counties, and on the way back he visited the temples along the foot of the Zhongnan range, Yansheng Temple among them. A 留題 is a poem written on the spot and left behind on the wall.',
  lines:['溪山愈好意無厭','上到巉巉第幾尖','深谷野禽毛羽怪','上方仙子鬢眉纖','不慚弄玉騎丹鳳','應逐嫦娥駕老蟾','澗草巖花自無主','晚來蝴蝶入疏簾'],
  punct:['，','。'],
  couplets:[
    {en:['The finer the streams and hills, the more I want of them;','up and up the jagged crags: which peak is this now?'], k:'巉巉',
     note:'Steep and jagged. He has lost count of the peaks, because every one he tops shows him another.'},
    {en:['Down in the deep valley, wild birds in strange plumage;','up in the hall above, an immortal with fine brows and temple locks.'], k:'上方',
     note:'Literally “the place above”: the hall on the hilltop. In a Daoist temple the immortal may well be a painted or sculpted figure, which would explain how closely he looks at her brows.'},
    {en:['She need not blush beside Nongyu riding the red phoenix;','surely she will follow Chang’e, driving the old toad.'], k:'弄玉',
     note:'Nongyu, daughter of Duke Mu of Qin, married the flute player Xiao Shi and flew away on a phoenix. Qin’s old capital, Yong, lay in Fengxiang, where Su Shi was serving. Chang’e stole the elixir of immortality and fled to the moon, where by one old account she became its toad.'},
    {en:['Stream grass and cliff flowers belong to no one;','as evening comes, butterflies drift in through the loose blind.'], k:'疏簾',
     note:'A thinly woven bamboo blind. The immortal has gone, the hall stands empty, and only butterflies come calling.'}
  ],
  scenes:[Y1,Y2,Y3,Y4]
};
