'use strict';
// Hand-painted poem: 太白山下早行至橫渠鎮書崇壽院壁 (scenes drawn in code, not directed).

/* ============ poem: 蘇軾 太白山下早行至橫渠鎮書崇壽院壁 ============ */
const TAIBAI = {
  id:'taibai', short:'太白山下早行',
  title:'太白山下早行至橫渠鎮書崇壽院壁',
  titleLines:['太白山下早行至橫渠鎮','書崇壽院壁'],
  author:'蘇軾', era:'北宋', authorEn:'Su Shi', eraEn:'Northern Song', seal:'子瞻',
  enTitle:'Setting out early below Mount Taibai, I reach Hengqu Town and write this on a wall of Chongshou Temple',
  about:'Su Shi (1037–1101) wrote this as a young official on his first posting at Fengxiang, in the early 1060s, when duty sent him riding through the counties at the foot of the Qinling range. Mount Taibai is the range’s highest peak, and Hengqu is a small town below it. Poets of the Song often wrote verses straight onto the walls of the temples and inns they passed through.',
  lines:['馬上續殘夢','不知朝日開','亂山橫翠幛','落月淡孤燈','奔走煩郵吏','安閑愧老僧','再遊應眷眷','聊亦記吾曾'],
  punct:['，','。'],
  couplets:[
    {en:['In the saddle I pick up a broken dream,','not knowing the morning sun has opened.'], k:'續殘夢',
     note:'Short of sleep, he dozes on horseback and goes back into the dream where it broke off. The sunrise comes and goes unseen.'},
    {en:['Jumbled peaks lie across like green screens;','the setting moon pales, and so does a lone lamp.'], k:'翠幛',
     note:'Screens of kingfisher green: the ranges stand one behind another like folding screens. At first light the sinking moon and a lamp still burning in some hut both lose their glow.'},
    {en:['My rushing about puts the post-station clerks to trouble;','beside the old monk’s ease I feel ashamed.'], k:'郵吏',
     note:'Clerks at the government relay stations, who had to find fresh horses and lodging for officials on the road. Su Shi sets their bustle against the monk’s calm.'},
    {en:['If I pass this way again I will surely linger;','for now I simply note that I was here.'], k:'記吾曾',
     note:'Let it be recorded that I once came. The poem is the record itself, brushed onto the temple wall, as its title says.'}
  ],
  scenes:[]
};

const S1 = {
  side:'right', dur:14,
  desc:'Before dawn a rider dozes in the saddle on a mountain road while the sun rises unseen behind the ridges.',
  build(W,H){
    const L={};
    L.far=range(W,H,{seed:11,base:.57,amp:.2,freq:2.3,color:C.qing,alpha:.3,fade:.24,line:.8,lineA:.16});
    L.mid=range(W,H,{seed:23,base:.71,amp:.22,freq:3.1,ridged:1,color:C.ink,alpha:.4,fade:.2,line:1.1,lineA:.38,cun:.3,moss:.035});
    L.roadY=x=>H*(.89-.022*Math.sin(x/W*3.1+.6));
    L.near=range(W,H,{seed:37,base:.83,amp:.07,freq:1.3,color:C.zhe,alpha:.4,fade:.2,floor:.15,toBottom:1,line:1,lineA:.42,cun:.22,moss:.03,
      after:(g,yAt)=>{ road(g,W,H,L.roadY,H*.02); pine(g,W*.035,yAt(W*.035)+3,H*.36,3); dotTree(g,W*.86,yAt(W*.86)+2,H*.24,4); dotTree(g,W*.93,yAt(W*.93)+2,H*.18,8); tufts(g,yAt,W,40,7); }});
    let bx=W*.62, by=0; for(let x=W*.55;x<=W*.76;x+=3){ const y=L.far.yAt(x); if(y>by){ by=y; bx=x; } }
    const sr=Math.min(W,H)*.042; L.sun={x:bx,y0:by+sr*1.3,y1:by-sr*2.4,r:sr};
    return L;
  },
  draw(g,W,H,t,L,D){
    const p=clamp(t/D), e=ease(p), s=H*.15;
    put(g,L.paper);
    let gr=g.createLinearGradient(0,0,0,H*.75); gr.addColorStop(0,rgba(C.sky,.34*(1-e))); gr.addColorStop(1,rgba(C.sky,.04*(1-e)));
    g.fillStyle=gr; g.fillRect(0,0,W,H*.75);
    const S=L.sun, sy=lerp(S.y0,S.y1,e), ga=.06+.32*sstep(.15,.9,p);
    gr=g.createRadialGradient(S.x,sy,0,S.x,sy,S.r*(4+6*e)); gr.addColorStop(0,rgba(C.warm,ga)); gr.addColorStop(1,rgba(C.warm,0));
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.save(); g.clip(L.far.clip); g.beginPath(); g.arc(S.x,sy,S.r,0,7); g.fillStyle=rgba(C.zhu,.35+.5*sstep(.1,.7,p)); g.fill(); g.restore();
    put(g,L.far.c);
    mist(g,W,H*.58,H*.1,.55,t*.006);
    put(g,L.mid.c);
    mist(g,W,H*.75,H*.08,.5,.3-t*.008);
    put(g,L.near.c);
    const x0=W*.1, rx=lerp(x0,W*.56,p);
    const head=rider(g,rx,L.roadY(rx),s,{ph:(rx-x0)/(s*.13),walk:1,droop:.08,nod:.5+.5*Math.sin(t*1.1),t});
    for(let k=0;k<9;k++){ const age=t-(.4+k*1.45); if(age<0||age>5) continue;
      spiral(g,head.x-age*s*.32+Math.sin(age*1.4+k)*s*.06, head.y-s*.18-age*s*.2, s*(.05+age*.025), k*1.7+age*.6, .38*Math.min(1,age*1.5)*(1-age/5)); }
    grain(g,W,H);
  }
};

const S2 = {
  side:'right', dur:13,
  desc:'Jagged blue-green ranges slide past like screens; a sinking moon fades, and a lamp in a mountain hut grows faint.',
  build(W,H){
    const L={}, s=H*.2;
    L.far=range(W,H,{seed:61,base:.5,amp:.28,freq:2.6,ridged:1,sharp:2.2,color:C.qing,alpha:.22,fade:.22,line:.7,lineA:.12,wmul:1.1});
    L.m1=range(W,H,{seed:67,base:.62,amp:.3,freq:3.4,ridged:1,sharp:2,color:C.qing,alpha:.36,fade:.2,line:.9,lineA:.24,cun:.18,moss:.02,wmul:1.15});
    L.m2=range(W,H,{seed:71,base:.75,amp:.27,freq:4.1,ridged:1,sharp:1.9,color:C.lv,alpha:.46,fade:.2,line:1.1,lineA:.4,cun:.35,moss:.05,wmul:1.22});
    L.near=range(W,H,{seed:79,base:.92,amp:.15,freq:1.9,color:C.ink,alpha:.5,fade:.2,floor:.2,toBottom:1,line:1.2,lineA:.55,cun:.35,moss:.06,wmul:1.32,
      after:(g,yAt)=>{ const hx=W*.74; dotTree(g,hx-s*.45,yAt(hx-s*.45)+2,H*.2,21); L.lamp=hut(g,hx,yAt(hx)+3,s); pine(g,hx+s*.5,yAt(hx+s*.5)+3,H*.28,17); tufts(g,yAt,W*1.32,50,5); }});
    L.fn=noise1(3);
    return L;
  },
  draw(g,W,H,t,L,D){
    const p=clamp(t/D), e=ease(p), s=H*.2;
    put(g,L.paper);
    let gr=g.createLinearGradient(0,0,0,H*.65); gr.addColorStop(0,rgba(C.sky,.28*(1-.55*e))); gr.addColorStop(1,rgba(C.sky,0));
    g.fillStyle=gr; g.fillRect(0,0,W,H*.65);
    // the moon is left as bare paper inside a wash of cloud (烘雲托月)
    const mr=Math.min(W,H)*.058, mx=W*lerp(.2,.3,e), my=H*lerp(.15,.43,e), ra=.26*(1-.7*e);
    gr=g.createRadialGradient(mx,my,mr,mx,my,mr*4.5); gr.addColorStop(0,rgba(C.sky,ra)); gr.addColorStop(1,rgba(C.sky,0));
    g.fillStyle=gr; g.fillRect(0,0,W,H);
    const dF=W*.08*e;
    g.save(); g.translate(-dF,0); g.clip(L.far.clip); g.translate(dF,0);
    g.beginPath(); g.arc(mx,my,mr,0,7); g.fillStyle=rgba(C.hi,.9-.45*e); g.fill(); g.strokeStyle=rgba(C.ink,.2*(1-.6*e)); g.lineWidth=.8; g.stroke();
    g.restore();
    put(g,L.far.c,-dF);  mist(g,W,H*.5,H*.12,.55,t*.01);
    put(g,L.m1.c,-W*.12*e); mist(g,W,H*.63,H*.1,.5,.4-t*.012);
    put(g,L.m2.c,-W*.18*e); mist(g,W,H*.77,H*.08,.45,.7+t*.015);
    const dN=W*.28*e; put(g,L.near.c,-dN);
    const lp=L.lamp, lx=lp.x-dN, ly=lp.y, fl=.8+.2*L.fn(t*6), la=(1-.75*sstep(.05,.95,p))*fl;
    gr=g.createRadialGradient(lx,ly,0,lx,ly,s*.45); gr.addColorStop(0,rgba(C.lamp,.5*la)); gr.addColorStop(1,rgba(C.lamp,0));
    g.fillStyle=gr; g.fillRect(lx-s*.45,ly-s*.45,s*.9,s*.9);
    g.fillStyle=rgba(C.lamp,.9*la); g.fillRect(lx-lp.w/2,ly-lp.h/2,lp.w,lp.h);
    grain(g,W,H);
  }
};

const S3 = {
  side:'left', dur:13,
  desc:'Post-station clerks hurry back and forth on the road while an old monk sits at ease under a pine by the temple, incense rising.',
  build(W,H){
    const L={}, s=H*.24;
    L.far=range(W,H,{seed:83,base:.5,amp:.18,freq:2.2,color:C.qing,alpha:.22,fade:.22,line:.7,lineA:.14});
    L.mid=range(W,H,{seed:89,base:.66,amp:.13,freq:2.7,color:C.lv,alpha:.32,fade:.18,line:.9,lineA:.25,cun:.2,moss:.03});
    L.roadY=x=>H*(.915+.012*Math.sin(x/W*4));
    L.fg=range(W,H,{seed:97,base:.86,amp:.025,freq:1.2,color:C.zhe,alpha:.3,fade:.1,floor:.13,toBottom:1,line:.8,lineA:.3,
      after:(g,yAt)=>{
        road(g,W,H,L.roadY,H*.022);
        station(g,W*.14,yAt(W*.14)+2,s);
        const px=W*.27, py=yAt(px)+2;
        g.strokeStyle=rgba(C.ink,.8); g.lineWidth=Math.max(1.5,s*.018); g.beginPath(); g.moveTo(px,py); g.lineTo(px,py-s*1.15); g.stroke();
        g.fillStyle=rgba(C.ink,.85); g.beginPath(); g.arc(px,py-s*1.16,Math.max(1.5,s*.02),0,7); g.fill();
        L.pole={x:px,y:py-s*1.1};
        const tx0=W*.665, tx1=W*.965, gy=yAt(W*.8)+2, th=H*.035;
        g.fillStyle=rgba(C.hi,.75); g.fillRect(tx0,gy-th,tx1-tx0,th);
        g.strokeStyle=rgba(C.ink,.5); g.lineWidth=1; g.strokeRect(tx0,gy-th,tx1-tx0,th);
        g.lineWidth=.6; for(let x=tx0+W*.02;x<tx1;x+=W*.03){ g.beginPath(); g.moveTo(x,gy-th); g.lineTo(x,gy); g.stroke(); }
        hall(g,W*.815,gy-th,s);
        pine(g,W*.6,yAt(W*.6)+4,H*.58,5);
        tufts(g,yAt,W,30,9);
        L.gy=yAt(W*.67)+2;
      }});
    L.monkX=W*.672; L.censerX=W*.725;
    return L;
  },
  draw(g,W,H,t,L,D){
    const s=H*.24;
    put(g,L.paper);
    let gr=g.createLinearGradient(0,0,0,H*.5); gr.addColorStop(0,rgba(C.warm,.12)); gr.addColorStop(1,rgba(C.warm,0));
    g.fillStyle=gr; g.fillRect(0,0,W,H*.5);
    put(g,L.far.c); mist(g,W,H*.55,H*.1,.5,t*.008);
    put(g,L.mid.c); mist(g,W,H*.74,H*.07,.45,.5-t*.01);
    put(g,L.fg.c);
    flag(g,L.pole.x,L.pole.y,s,t);
    smoke(g,L.censerX,L.gy-s*.11,H*.34,t);
    censer(g,L.censerX,L.gy,s);
    monk(g,L.monkX,L.gy,s*.5,t);
    const P=3.6;
    for(const R of [{off:0,dy:0,h:s*.42,carry:1},{off:.55,dy:H*.028,h:s*.4,carry:0}]){
      const u=((t/P+R.off)%1), tri=u<.5?u*2:2-u*2, dir=u<.5?1:-1, x=W*lerp(.24,.53,ease(tri)), y=L.roadY(x)+R.dy;
      for(let k=0;k<5;k++){ const a=((t*1.8+k/5)%1), px=x-dir*(a*R.h*.9+R.h*.15), py=y-R.h*.04-a*R.h*.18, rr=R.h*(.06+.14*a);
        const dg=g.createRadialGradient(px,py,0,px,py,rr); dg.addColorStop(0,rgba(C.zhe,.22*(1-a))); dg.addColorStop(1,rgba(C.zhe,0));
        g.fillStyle=dg; g.fillRect(px-rr,py-rr,rr*2,rr*2); }
      runner(g,x,y,R.h,t*11+R.off*7,dir,R.carry);
    }
    grain(g,W,H);
  }
};

const S4 = {
  side:'left', dur:16, sealAt:8.5,
  desc:'The poem is brushed onto the white wall of the temple and sealed; then the rider sets off, looking back.',
  build(W,H){
    const L={};
    L.far=range(W,H,{seed:101,base:.45,amp:.2,freq:2,color:C.qing,alpha:.2,fade:.22,line:.7,lineA:.12});
    let [c,g]=mk(W,H); L.back=c;
    roof(g,W*.6,H*.445,W*.3,H*.13,.7);
    pine(g,W*.42,H*.47,H*.42,11); pine(g,W*.94,H*.47,H*.32,13);
    [c,g]=mk(W,H); L.wall=c;
    const x0=W*.3, x1=W*.99, top=H*.41, face=H*.445, bot=H*.85, r=mulberry(41);
    g.fillStyle=rgba(C.hi,.94); g.fillRect(x0,face,x1-x0,bot-face);
    for(let k=0;k<10;k++){ const x=lerp(x0,x1,r()), y=lerp(face,bot,r()), rr=H*(.04+r()*.1);
      const sg=g.createRadialGradient(x,y,0,x,y,rr); sg.addColorStop(0,rgba(C.zhe,.04+r()*.05)); sg.addColorStop(1,rgba(C.zhe,0)); g.fillStyle=sg; g.fillRect(x-rr,y-rr,rr*2,rr*2); }
    for(let k=0;k<26;k++){ const x=lerp(x0,x1,r()); g.strokeStyle=rgba(C.ink,.03+r()*.03); g.lineWidth=1+r()*2; g.beginPath(); g.moveTo(x,face); g.lineTo(x+(r()-.5)*2,face+r()*(bot-face)*.6); g.stroke(); }
    g.fillStyle=rgba(C.ink,.16); g.fillRect(x0,bot-H*.04,x1-x0,H*.04);
    g.strokeStyle=rgba(C.ink,.3); g.lineWidth=.7;
    g.beginPath(); g.moveTo(x0,bot-H*.02); g.lineTo(x1,bot-H*.02); g.stroke();
    for(let x=x0+W*.02, k=0;x<x1;x+=W*.035,k++){ const yy=k%2?bot-H*.04:bot-H*.02; g.beginPath(); g.moveTo(x,yy); g.lineTo(x,yy+H*.02); g.stroke(); }
    g.fillStyle=rgba(C.ink,.12); g.fillRect(x0-W*.012,face,W*.012,bot-face);
    g.strokeStyle=rgba(C.ink,.45); g.lineWidth=1; g.strokeRect(x0,face,x1-x0,bot-face);
    g.beginPath(); g.moveTo(x0-W*.026,face+H*.006); g.lineTo(x0-W*.012,top); g.lineTo(x1+W*.02,top); g.lineTo(x1+W*.02,face+H*.006); g.closePath();
    g.fillStyle=rgba(C.ink,.72); g.fill(); g.strokeStyle=rgba(C.ink,.9); g.stroke();
    g.strokeStyle=rgba(C.paper,.22); g.lineWidth=1;
    for(let x=x0-W*.01;x<x1+W*.02;x+=Math.max(4,W*.009)){ g.beginPath(); g.moveTo(x,top+2); g.lineTo(x,face+H*.003); g.stroke(); }
    g.strokeStyle=rgba(C.ink,.95); g.lineWidth=Math.max(2,H*.008); g.beginPath(); g.moveTo(x0-W*.012,top); g.lineTo(x1+W*.02,top); g.stroke();
    L.roadY=x=>H*(.93-.01*Math.sin(x/W*3+1));
    L.ground=range(W,H,{seed:109,base:.865,amp:.025,freq:1.4,color:C.zhe,alpha:.3,fade:.1,floor:.13,toBottom:1,line:.8,lineA:.3,
      after:(g2,yAt)=>{ road(g2,W,H,L.roadY,H*.02); willow(g2,W*.15,yAt(W*.15)+3,H*.46,6); tufts(g2,yAt,W,36,12); }});
    // the poem written on the wall, in columns from right to left
    const fs=Math.max(9,Math.round(H*.048)), step=fs*1.55, cx0=x1-fs*1.7, y0=H*.49;
    L.chars=[]; let tt=.9;
    TAIBAI.lines.forEach((ln,li)=>{ [...ln].forEach((ch,ci)=>{ L.chars.push({c:ch,x:cx0-li*step,y:y0+ci*fs*1.12+fs/2,t:tt,fs}); tt+=.13; }); tt+=.2; });
    const sx=cx0-8*step-fs*.1, sfs=Math.round(fs*.78); let sy=y0+fs*1.4;
    for(const ch of '子瞻書'){ L.chars.push({c:ch,x:sx,y:sy,t:tt,fs:sfs}); sy+=sfs*1.1; tt+=.13; }
    L.writeEnd=tt;
    L.sealSpot={x:sx,y:sy+fs*.2,t:tt+.4,size:fs*.86};
    return L;
  },
  draw(g,W,H,t,L,D){
    const s=H*.15;
    put(g,L.paper);
    let gr=g.createLinearGradient(0,0,0,H*.5); gr.addColorStop(0,rgba(C.sky,.1)); gr.addColorStop(1,rgba(C.sky,0));
    g.fillStyle=gr; g.fillRect(0,0,W,H*.5);
    put(g,L.far.c); mist(g,W,H*.47,H*.1,.5,t*.008);
    put(g,L.back); put(g,L.wall);
    g.textAlign='center'; g.textBaseline='middle';
    let idx=-1;
    for(let k=0;k<L.chars.length;k++){ const ch=L.chars[k], a=clamp((t-ch.t)/.3); if(t>=ch.t) idx=k; if(a<=0) continue;
      g.font=`${ch.fs}px ${BRUSH}`; g.fillStyle=rgba(C.ink,.88*a); g.fillText(ch.c,ch.x,ch.y); }
    const ba=sstep(.2,.8,t)*(1-sstep(L.writeEnd,L.writeEnd+.6,t));
    if(ba>0){ const ch=L.chars[Math.max(0,idx)], u=idx<0?0:clamp((t-ch.t)/.13);
      brush(g,ch.x+Math.sin(u*Math.PI*3)*ch.fs*.22,ch.y-ch.fs*.35+u*ch.fs*.7,ch.fs,t,ba); }
    const SP=L.sealSpot;
    if(t>SP.t){ const a=clamp((t-SP.t)/.25), sc=1.5-.5*ease(a), z=SP.size;
      g.save(); g.translate(SP.x,SP.y+z/2); g.scale(sc,sc);
      g.fillStyle=rgba(C.zhu,.9*a); g.fillRect(-z/2,-z/2,z,z);
      g.font=`${Math.round(z*.4)}px ${BRUSH}`; g.fillStyle=rgba(C.hi,.95*a);
      g.fillText(TAIBAI.seal[0],0,-z*.21); g.fillText(TAIBAI.seal[1],0,z*.21);
      g.restore(); }
    put(g,L.ground.c);
    const dep=9.2, go=9.9, end=15.5, x0=W*.24;
    const mv=ease(clamp((t-go)/(end-go))), rx=lerp(x0,W*.72,mv);
    rider(g,rx,L.roadY(rx),s,{ph:(rx-x0)/(s*.13),walk:sstep(go,go+.5,t)*(1-sstep(end-.5,end,t)),droop:.03,look:sstep(go,go+1,t),ra:sstep(dep,go,t),t});
    grain(g,W,H);
  }
};
TAIBAI.scenes=[S1,S2,S3,S4];
