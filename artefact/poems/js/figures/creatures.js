'use strict';
// Authored brush drawings: animals, immortals and the things particular poems ask for (Three Gorges, Chu, Jingzhou, Xiangyang).

// ===== animals drawn with the brush: a howling gibbon on a branch, a spotted deer
function furEdge(P,len,seed,n=24){ const pts=crPts(P,4), r=mulberry(seed); let d=''; for(let k=0;k<n;k++){ const i=Math.floor(r()*(pts.length-2))+1, a=pts[i-1], b=pts[i+1], s=v_side(a,b); const p=pts[i], q=v_add(p,v_mul(s,-len*(.5+r()*.6))); d+=cr([p,v_lerp(p,q,.5).map((v,j)=>v+(r()-.5)*len*.3),q])+' '; } return d; }
function gibbonItems(howl){ const ink=.85, it=[], hu=howl?1:0, C=COL.ink;
  const tube=(P,w0,w1,tone)=>[['o',ribbon(P,w0*.8,w1*.8,5),1],['f',ribbon(P,w0*.8,w1*.8,5),tone+.08,C,3],['s',ribbon(P,w0*.8,w1*.8,5),2.2,ink,'l'],['s',furEdge(P,16,P.length*7+3,16),1.2,ink*.7,'l',1]];
  // the far arm reaches out ahead, the hanging arm grips the branch overhead
  it.push(...tube([[60,300],[220,380],[330,330],[400,300]],46,30,.55),['s',cr([[396,292],[430,286],[440,306]])+' '+cr([[400,304],[428,316]]),2,ink,'i']);
  it.push(...tube([[0,-10],[16,120],[40,300]],34,50,.66),['s',cr([[-26,-14],[0,-34],[26,-16]])+' '+cr([[-14,-20],[-4,4]]),2.4,ink,'i']);
  // body hanging below the shoulder, legs drawn up
  const body=[[10,270],[90,250],[160,320],[180,460],[150,600],[80,660],[0,620],[-30,480],[-20,350]];
  it.push(['o',cr(body,true),1],['f',cr(body,true),.72,C,3],['f',cr([[60,330],[130,360],[140,500],[90,600],[40,520]],true),.25,PAPERW,6],['s',cr(body,true),3,ink,'l'],['s',furEdge(body,34,11,40),1.4,ink*.75,'l',1],['s',locks([[40,300],[60,420],[50,560]],6,90,13,.4),1.2,.5,'w',1]);
  it.push(...tube([[120,560],[230,500],[260,600],[220,700]],70,40,.7),['s',cr([[200,700],[240,730],[260,716]])+' '+cr([[214,708],[226,740]]),2,ink,'i']);
  // head by the raised arm; the pale ring of the face; it throws its head back to howl
  const hc=[120,220-hu*10], tl=-hu*.55, T=(x,y)=>{ const r=v_rot([x,y],tl); return [hc[0]+r[0],hc[1]+r[1]]; }, TP=a=>a.map(p=>T(p[0],p[1]));
  const hd=[[-80,10],[-70,-60],[-10,-96],[60,-80],[96,-24],[96,36],[50,80],[-20,82],[-66,54]];
  it.push(['o',cr(TP(hd),true),1],['f',cr(TP(hd),true),.72,C,3],['s',cr(TP(hd),true),2.6,ink,'l'],['s',furEdge(TP(hd),22,7,14),1.2,ink*.7,'l',1]);
  const ring=[[0,-54],[62,-50],[88,0],[80,52],[36,70],[-8,52],[-18,0]]; it.push(['f',cr(TP(ring),true),.8,PAPERW,2],['s',cr(TP(ring),true),1.4,ink*.6,'i',1]);
  it.push(['d',cr(TP([[38,-22],[50,-22],[50,-10],[38,-10]]),true),.9],['d',cr(TP([[64,-20],[74,-20],[74,-9],[64,-9]]),true),.9]);
  it.push(['d',cr(TP(hu?[[40,26],[70,24],[76,52],[54,62],[38,48]]:[[44,36],[68,36],[68,42],[44,42]]),true),.85]);
  return it; }
defFig('gibbon',{calm:gibbonItems(0),howl:gibbonItems(1)});
function monkey(g,x,y,s,t,o={}){ const dir=o.dir||1, howl=o.howl?Math.max(0,Math.sin(t*1.6)):0;
  if(o.branch!==false){ stroke(g,bz(x-dir*s*3.2,y+s*.55,x-dir*s*2,y+s*.3,x-dir*s*.8,y+s*.25,x+dir*s*.8,y+s*.15,14),{w:s*.18,k:.85,h:1,e:.35,tp:1,dry:.4,seed:3}); pad(g,x+dir*s*.6,y-s*.05,s*.8,s*.25,mulberry(4),1); }
  figDraw(g,'gibbon',x,y+s*.22,s*1.15,dir,{a:'calm',b:'howl',u:howl,paint:true}); }
// sika deer: built on the horse's anatomy, then made a deer: slender legs, a smaller pointed head, white scut, spotted coat, antlers; grazing bends the neck down
function warpItems(items,f){ return items.map(it=>{ if(!it[1]) return it; const nums=[]; const d=it[1].replace(/-?\d*\.?\d+/g,m=>{ nums.push(+m); return '\u0000'; }); const out=[];
  for(let k=0;k<nums.length;k+=2){ const q=f(nums[k],nums[k+1]); out.push(n1(q[0]),n1(q[1])); } let i=0; return [it[0],d.replace(/\u0000/g,()=>String(out[i++])),...it.slice(2)]; }); }
const smooth=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
function deerKey(ph,o={}){ LEGW=.6; const base=horseKey(ph,{deer:1,stand:o.stand}); LEGW=1;
  const piv=[236,-540], A=o.graze?1.2:0, th=HB.throat;
  const f=(x,y)=>{ let p=[x,y]; const wh=y<-560?smooth(372,430,x):0; if(wh>0){ p=v_add(th,v_mul(v_sub(p,th),1-.2*wh)); p[0]+=wh*18; }
    const wn=y<-430?smooth(160,330,x):0; if(A&&wn>0){ const r=v_rot(v_sub(p,piv),A*wn); p=v_add(piv,r); } return p; };
  const it=warpItems(base,f);
  // spots along the back and flank
  let sp=''; const r=mulberry(5); for(let k=0;k<26;k++){ const x=-260+r()*400, y=-596+r()*120*(1-Math.abs(x)/900); sp+=cr(blob(x,y+r()*10,11,8,k,.25,6),true)+' '; }
  it.push(['f',sp,.85,PAPERW,1],['f',cr([[-120,-350],[60,-338],[150,-352],[60,-380],[-120,-384]],true),.7,PAPERW,3]);
  if(o.antler!==false){ const pl=f(...HB.poll), b=v_add(pl,[0,-6]), up=A?v_nrm([.5,-1]):v_nrm([-.35,-1]), back=A?[1,.3]:[-1,-.2];
    const p1=v_add(b,v_mul(up,140)), p2=v_add(p1,v_mul(v_add(up,v_mul(back,.4)),130)), p3=v_add(p2,v_mul(up,90));
    it.push(['s',cr([b,v_lerp(b,p1,.5).map((v,i)=>v+(i?0:-8)),p1,p2,p3]),5,.85,'n'],['s',cr([v_lerp(b,p1,.35),v_add(v_lerp(b,p1,.35),v_mul(v_add(up,[.6,0]),70))])+' '+cr([p1,v_add(p1,v_mul(v_add(up,[.8,-.2]),80))])+' '+cr([p2,v_add(p2,v_mul(v_add(up,[.6,0]),70))]),3.6,.85,'n']); }
  return paintFig(it,COL.sienna); }
defFig('deer2',{up:deerKey(0,{stand:1}),down:deerKey(0,{stand:1,graze:1}),upD:deerKey(0,{stand:1,antler:false}),downD:deerKey(0,{stand:1,graze:1,antler:false})});
function deer(g,x,y,s,t,o={}){ const gz=o.graze?(Math.sin(t*.8)*.5+.5):0, st=o.antler===false?'D':''; figDraw(g,'deer2',x,y,s*1.15,o.dir||1,{a:'up'+st,b:'down'+st,u:gz,paint:true}); }

// ===== creatures and immortals for the Three Gorges poems

// ---- the dragon: a sinuous scaled body, dorsal flames, four clawed legs, an antlered head with whiskers and mane, tufted tail
function dragonItems(ph,o={}){ const ink=.88, it=[], N=48, A=o.amp??240, len=o.len??1500;
  const sp=[]; for(let k=0;k<=N;k++){ const s=k/N, rise=s>.8?Math.pow((s-.8)/.2,2)*110:0; sp.push([-len/2+len*s*(1-.12*Math.cos(6.283*1.5*s+ph)*.5), -500+A*Math.sin(6.283*(1.5*s)+ph)*(.4+.6*Math.sin(Math.PI*Math.min(1,s*1.05)))*(s>.8?1-(s-.8)*3:1)-rise]); }
  const w=s=>s<.08?14+s/.08*40:s>.86?62-(s-.86)/.14*10:54+30*Math.sin(Math.PI*(s-.08)/.78);
  const Lf=[],Rt=[]; for(let k=0;k<=N;k++){ const a=sp[Math.max(0,k-1)], b=sp[Math.min(N,k+1)], n=v_side(a,b), ww=w(k/N); Lf.push(v_add(sp[k],v_mul(n,ww))); Rt.push(v_add(sp[k],v_mul(n,-ww))); }
  // n points "up" for a left-to-right spine (v_side gives the upper side); Lf = back, Rt = belly
  const legAt=(s,front)=>{ const k=Math.round(s*N), base=Rt[k], dir=front?[.9,.6]:[-.8,.7], kn=v_add(base,v_mul(v_nrm(dir),130)), ft=v_add(kn,v_mul(v_nrm(front?[1,-.3]:[-.6,.9]),120));
    const lw=[34,24,16], leg=[...[base,kn,ft].map((p,i)=>v_add(p,v_mul(v_side(i<2?base:kn,i<2?kn:ft),lw[i]))),...[ft,kn,base].map((p,i)=>v_add(p,v_mul(v_side(i>0?base:kn,i>0?kn:ft),-lw[2-i])))];
    const fd=v_nrm(v_sub(ft,kn)), cl=[0,1,2,3].map(c=>{ const d=v_rot(fd,-1+c*.66); return cr([ft,v_add(ft,v_mul(d,50)),v_add(v_add(ft,v_mul(d,70)),v_mul(v_rot(d,1.2),22))]); }).join(' ');
    return [['o',cr(leg,true),1],['f',cr(leg,true),.5,o.col||K,3],['s',cr(leg,true),2.6,ink,'l'],['s',cl,2.6,ink,'n'],['s',locks([kn,v_add(kn,[-60,30]),v_add(kn,[-110,40])],5,30,s*99,.3),1.4,ink*.7,'l']]; };
  // far legs first
  it.push(...legAt(.42,false).map(x=>x[0]==='f'?[x[0],x[1],.3,x[3],x[4]]:x),...legAt(.78,true).map(x=>x[0]==='f'?[x[0],x[1],.3,x[3],x[4]]:x));
  const body=[...Lf,...Rt.slice().reverse()];
  it.push(['o',cr(body,true),1],['f',cr(body,true),.5,o.col||K,3],['f',cr([...Rt,...Rt.slice().reverse().map((p,i)=>v_lerp(p,sp[N-i],.45))],true),.35,PAPERW,4]);
  // scales: rows of small arcs; belly plates; dorsal flames
  let sc=''; for(let k=3;k<N-2;k++){ for(const f of [.15,.55]){ const a=v_lerp(Lf[k],Rt[k],f), b=v_lerp(Lf[k+1],Rt[k+1],f), m=v_lerp(a,b,.5), n=v_sub(Rt[k],Lf[k]); sc+=cr([a,v_add(m,v_mul(v_nrm(n),14)),b])+' '; } }
  let bp=''; for(let k=3;k<N-2;k++) bp+=cr([Rt[k],v_lerp(Rt[k],sp[k],.35)])+' ';
  let fl=''; for(let k=4;k<N-3;k+=2){ const a=Lf[k], b=Lf[k+1], n=v_nrm(v_sub(Lf[k],Rt[k])), tip=v_add(v_lerp(a,b,.3),v_add(v_mul(n,70),v_mul(v_nrm(v_sub(sp[k-2],sp[k])),50))); fl+=cr([a,v_lerp(a,tip,.6).map((v,i)=>v+(i?4:0)),tip,v_lerp(tip,b,.4),b])+' '; }
  it.push(['s',sc,1.4,ink*.55,'i',1],['s',bp,1.4,ink*.5,'i',1],['s',fl,2.4,ink,'l'],['s',cr(Lf.slice(2)),3.6,ink,'n'],['s',cr(Rt.slice(2)),3,ink,'l']);
  // tail tuft
  const tt=sp[0]; it.push(['s',locks([sp[2],tt,v_add(tt,[-80,-40]),v_add(tt,[-140,-20])],7,60,3,.3),2.2,ink,'l']);
  // near legs
  it.push(...legAt(.36,false),...legAt(.72,true));
  // head: a long upturned snout, open jaws with fangs, bulging brow over the eye, antler horns swept back, whiskers and a flowing mane
  const hd=sp[N], dirH=v_nrm(v_rot(v_sub(sp[N],sp[N-3]),.12)), up=[dirH[1],-dirH[0]], HS=1.45, H_=(x,y)=>v_add(hd,v_add(v_mul(dirH,x*HS),v_mul(up,-y*HS)));
  const HP=a=>a.map(p=>H_(p[0],p[1]));
  const upper=HP([[-60,-60],[0,-74],[40,-80],[80,-86],[110,-60],[150,-40],[200,-46],[236,-60],[250,-36],[236,-10],[180,4],[110,10],[60,18],[-40,30]]);
  const lower=HP([[60,18],[110,30],[170,44],[204,58],[180,74],[110,74],[30,64],[-40,40]]);
  it.push(['o',cr(lower,true),1],['f',cr(lower,true),.45,o.col||K,3],['f',cr(HP([[70,22],[180,46],[176,58],[90,50]]),true),.5,ZHU,2],['s',cr(lower),2.6,ink,'l'],
    ['s',cr(HP([[120,12],[124,32]]))+' '+cr(HP([[160,10],[164,30]]))+' '+cr(HP([[140,64],[136,46]])),2.4,ink,'i']);
  it.push(['o',cr(upper,true),1],['f',cr(upper,true),.55,o.col||K,3],['s',cr(upper),3,ink,'l'],['f',cr(HP([[60,-62],[98,-66],[100,-44],[66,-40]]),true),.85,PAPERW,2],['d',cr(HP([[76,-60],[92,-60],[92,-46],[76,-46]]),true),.9],
    ['s',cr(HP([[30,-80],[70,-104],[110,-90]])),4,ink,'n'],['s',cr(HP([[228,-58],[244,-70],[256,-56]])),2.4,ink,'l']);
  it.push(['s',cr(HP([[10,-80],[-50,-170],[-150,-210],[-200,-200]]))+' '+cr(HP([[-50,-170],[-70,-230]]))+' '+cr(HP([[-120,-200],[-150,-250]])),5,ink,'n'],['s',cr(HP([[-20,-70],[-90,-130],[-170,-140]]))+' '+cr(HP([[-90,-130],[-110,-180]])),4,ink*.8,'n']);
  it.push(['s',cr(HP([[238,-30],[320,-60],[400,-20],[440,40],[480,30]]))+' '+cr(HP([[220,-12],[280,40],[300,120],[260,180]])),2.2,ink,'l']);
  it.push(['s',locks(HP([[-40,-60],[-160,-50],[-280,-20],[-380,20]]),16,120,9,.3),2.2,ink*.85,'l']);
  return it; }
defFig('dragon',{A:paintFig(dragonItems(0)),B:paintFig(dragonItems(1.57)),C:paintFig(dragonItems(3.14)),D:paintFig(dragonItems(4.71))});
// ---- curling clouds in the old manner: a few scrolls and puffs, brushed
function cloudScrollItems(seed,wd=900){ const r=mulberry(seed), it=[]; let d='';
  const puffs=[]; for(let k=0;k<6;k++){ const cx=-wd/2+k*wd/5+(r()-.5)*60, cy=-60+(r()-.5)*60, rr=70+r()*60; puffs.push([cx,cy,rr]); }
  const outline=[]; puffs.forEach(([cx,cy,rr])=>{ for(let a=Math.PI*1.05;a<Math.PI*1.95;a+=.35) outline.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.8]); });
  const shape=[...outline,[wd/2+40,40],[0,70],[-wd/2-40,40]];
  it.push(['o',cr(shape,true),1],['f',cr(shape,true),.12,COL.sky,6]);
  puffs.forEach(([cx,cy,rr],k)=>{ d+=cr([[cx-rr,cy+10],[cx-rr*.8,cy-rr*.6],[cx,cy-rr*.85],[cx+rr*.6,cy-rr*.5],[cx+rr*.5,cy],[cx+rr*.1,cy+rr*.1],[cx-rr*.05,cy-rr*.25],[cx+rr*.2,cy-rr*.35]])+' '; });
  it.push(['s',d,2.4,.6,'l'],['s',cr([[-wd/2-40,40],[0,66],[wd/2+40,40]]),2,.45,'l',1]);
  return it; }
defFig('cloudS',{a:cloudScrollItems(3),b:cloudScrollItems(8,700),c:cloudScrollItems(13,1100)});
// ---- the immortal: Daoist robe with streaming ribbons, a lotus crown, a fly-whisk, standing on cloud
function immortalItems(P,o){ const ink=.9, it=personItems(P,Object.assign({beard:2,hs:1.08,tone:.06},o));
  // streaming ribbons behind (wind) and a lotus crown on the topknot
  const hc=v_add(P.head,[0,-14]); const crown=wob([[hc[0]-26,hc[1]-60],[hc[0]-34,hc[1]-96],[hc[0]-10,hc[1]-88],[hc[0],hc[1]-112],[hc[0]+12,hc[1]-88],[hc[0]+34,hc[1]-96],[hc[0]+26,hc[1]-60]],2,5);
  it.push(['o',cr(crown,true),1],['f',cr(crown,true),.55,COL.ochre,2],['s',cr(crown,true),2,ink,'l'],['s',cr([[hc[0]-46,hc[1]-74],[hc[0]+46,hc[1]-80]]),2.4,ink,'i']);
  const W_=P.H, rb=(a,b,c,d,s_)=>['f',ribbon([a,b,c,d],22,12,5),.5,COL.verm,3];
  it.unshift(rb(v_add(W_,[-40,-120]),v_add(W_,[-240,-180]),v_add(W_,[-420,-120]),v_add(W_,[-560,-200])),['s',cr([v_add(W_,[-40,-120]),v_add(W_,[-240,-180]),v_add(W_,[-420,-120]),v_add(W_,[-560,-200])]),1.8,ink*.8,'l'],
    rb(v_add(W_,[-30,-40]),v_add(W_,[-200,40]),v_add(W_,[-380,0]),v_add(W_,[-520,80])),['s',cr([v_add(W_,[-30,-40]),v_add(W_,[-200,40]),v_add(W_,[-380,0]),v_add(W_,[-520,80])]),1.8,ink*.8,'l']);
  // fly-whisk in the near hand
  if(o.whisk!==false){ const h=P.wrN; it.push(['s',cr([v_add(h,[-10,30]),v_add(h,[30,-140])]),5,ink,'n'],['s',locks([v_add(h,[30,-140]),v_add(h,[60,-200]),v_add(h,[40,-280]),v_add(h,[-10,-320])],9,40,7,.25),1.6,ink*.75,'l']); }
  return it; }
RIG.immortal=Object.assign({},RIG.stand,{elN:[-20,-610],wrN:[90,-640],handN:'fist',elF:[100,-640],wrF:[110,-580],handF:'hidden'});
defFig('immortal',{stand:paintFig([...xf(cloudScrollItems(21,700),.9,0,20),...immortalItems(RIG.immortal,{})],COL.sky)});
XFIG.immortal=(g,c)=>{ const b=Math.sin(c.t*1.1)*c.h*.02; figSprite(g,'immortal','stand',c.x,c.y+b,c.h,c.dir); };
XACT.dragon=(g,c)=>{ const {o,t,x,y,dir}=c, s=c.H*(o.ss||.3); g.save(); if(o.rot) { g.translate(x,y); g.rotate(o.rot*dir); g.translate(-x,-y); } figCycle(g,'dragon',WK4,t*1.2,x,y+s*.5,s,dir); g.restore(); };
XACT.cloudS=(g,c)=>{ const {o,t,x,y,dir}=c; figSprite(g,'cloudS',o.v||'a',x+Math.sin(t*.3+c.i)*c.W*.01,y,c.H*(o.ss||.2),dir); };
// white deer: the deer painted white
defFig('deerW',{up:paintFig(deerKey(0,{stand:1}).map(it=>it[0]==='f'&&it[3]===COL.sienna?['f',it[1],.18,COL.grey,it[4]]:it)),down:paintFig(deerKey(0,{stand:1,graze:1}).map(it=>it[0]==='f'&&it[3]===COL.sienna?['f',it[1],.18,COL.grey,it[4]]:it))});
XACT.whitedeer=(g,c)=>{ const {o,t,x,y,h,dir}=c, gz=o.graze?(Math.sin(t*.8)*.5+.5):0, lift=o.cry?Math.max(0,Math.sin(t*1.4))*.0:0; figDraw(g,'deerW',x,y,h*1.15,dir,{a:'up',b:'down',u:gz,paint:true}); if(o.cry&&Math.sin(t*1.4)>.3) sayMarks(g,x+dir*h*.42,y-h*.95,h*.12,t); };

// ===== more things the poems ask for: a songbird and its bamboo cage, a hawk, a mountain path with a far traveller, peaks racing past
// songbird (the shanhu): plump thrush with a long tail, brown back, pale breast, white eye-ring; sings with its head up
function songbirdItems(sing){ const ink=.88, it=[], hu=sing?1:0, BR=[128,96,64];
  const body=wob([[-160,-60],[-90,-130],[20,-150],[100,-120],[130,-60],[90,0],[0,20],[-100,0]],3,4);
  const tail=[[-150,-70],[-330,-10],[-350,20],[-320,30],[-140,-20]];
  it.push(['o',cr(tail,true),1],['f',cr(tail,true),.6,BR,3],['s',cr(tail,true),2.4,ink,'l'],['s',cr([[-150,-50],[-330,10]]),1.4,ink*.6,'i',1]);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.55,BR,3],['f',cr([[100,-110],[130,-60],[90,0],[0,20],[-40,-20],[40,-60]],true),.7,PAPERW,3],['s',cr(body,true),2.6,ink,'l']);
  const wing=[[-120,-100],[-20,-130],[60,-100],[20,-60],[-80,-50],[-170,-60]]; it.push(['f',cr(wing,true),.65,[96,72,52],3],['s',cr(wing),2.2,ink,'l'],['s',cr([[-140,-70],[-40,-80]])+' '+cr([[-150,-60],[-60,-62]]),1.4,ink*.6,'i',1]);
  const hc=[110,-150-hu*20], R=(x,y)=>v_add(hc,v_rot([x,y],-hu*.45)), RP=a=>a.map(p=>R(p[0],p[1]));
  const head=RP([[-50,10],[-50,-40],[0,-62],[50,-46],[66,-10],[40,20]]); it.push(['o',cr(head,true),1],['f',cr(head,true),.6,BR,3],['s',cr(head,true),2.4,ink,'l']);
  it.push(['f',cr(RP([[10,-30],[30,-34],[34,-18],[14,-14]]),true),.9,PAPERW,1],['d',cr(RP([[18,-28],[28,-28],[28,-20],[18,-20]]),true),.95]);
  it.push(['s',cr(RP(hu?[[62,-26],[110,-40]]:[[62,-20],[100,-16]]))+' '+cr(RP(hu?[[60,-10],[104,4]]:[[60,-12],[96,-8]])),2.6,ink,'i']);
  it.push(['s',cr([[20,10],[30,60],[50,80]])+' '+cr([[-20,10],[-30,60],[-10,82]]),2.2,ink,'i']);
  return it; }
defFig('songbird',{calm:paintFig(songbirdItems(0)),sing:paintFig(songbirdItems(1))});
// a bell-shaped cage of split bamboo: hook, domed top, bars, a base hoop, a perch and a food cup
function cageItems(){ const ink=.85, it=[], r=mulberry(3);
  const dome=[[-300,-560],[-230,-720],[0,-790],[230,-720],[300,-560]];
  it.push(['s',cr([[0,-790],[0,-860],[30,-900],[60,-880],[50,-850]]),5,ink,'n']);
  let bars=''; for(let k=0;k<=14;k++){ const u=k/14, x=-300+600*u, top=crPts(dome,6)[Math.round(u*(crPts(dome,6).length-1))]; bars+=cr([top,[x+(r()-.5)*6,-280],[x+(r()-.5)*6,0]])+' '; }
  it.push(['s',bars,1.8,ink*.75,'i'],['s',cr(dome),4,ink,'l'],['s',cr([[-300,-560],[0,-540],[300,-560]])+' '+cr([[-300,-300],[0,-286],[300,-300]]),2.6,ink*.8,'i']);
  const base=wob([[-320,0],[0,14],[320,0],[320,-40],[0,-30],[-320,-40]],4,5); it.push(['f',cr(base,true),.5,WOOD,2],['s',cr(base,true),3,ink,'i']);
  it.push(['s',cr([[-260,-200],[260,-210]]),5,ink,'n'],['f',cr(blob(200,-70,50,30,7,.1,9),true),.5,COL.teal,2],['s',cr(blob(200,-70,50,30,7,.1,9),true),2,ink,'i']);
  return it; }
defFig('cage',{a:cageItems()});
XACT.cage=(g,c)=>{ const {o,t,x,y,dir}=c, s=c.H*(o.ss||.2); figDraw(g,'cage',x,y,s,dir,{paint:true}); const sing=o.sing?Math.max(0,Math.sin(t*3)):0, hop=Math.abs(Math.sin(t*1.7))*s*.03;
  figDraw(g,'songbird',x-dir*s*.04,y-s*.2-hop,s*.45,(Math.sin(t*.6)>0?1:-1)*dir,{a:'calm',b:'sing',u:sing,paint:true}); if(sing>.6) sayMarks(g,x+dir*s*.12,y-s*.42,s*.1,t); };
XACT.songbird=(g,c)=>{ const {o,t,x,y,dir}=c, s=c.H*(o.ss||.06), sing=o.sing?Math.max(0,Math.sin(t*3)):0; figDraw(g,'songbird',x,y,s,dir,{a:'calm',b:'sing',u:sing,paint:true}); if(o.sing&&sing>.6) sayMarks(g,x+dir*s*.3,y-s*.25,s*.25,t); };
// the hawk: broad wings with fingered primaries, hooked beak, barred tail, talons forward when it strikes
function hawkItems(wing){ const ink=.88, it=[], up=wing?1:-1;
  const wingP=(dx,a)=>[[100+dx,-30],[96+dx,-30-up*140*a],[30+dx,-30-up*290*a],[-90+dx,-30-up*370*a],[-130+dx,-30-up*352*a],[-168+dx,-30-up*322*a],[-192+dx,-30-up*278*a],[-200+dx,-30-up*226*a],[-172+dx,-30-up*150*a],[-120+dx,-30-up*64*a],[-60+dx,-30]];
  const far=wingP(40,.8);
  it.push(['f',cr(far,true),.45,COL.sienna,3],['s',cr(far),2,ink*.7,'l']);
  const body=wob([[-300,-20],[-150,-60],[40,-70],[160,-50],[200,-20],[140,10],[-40,20],[-200,10]],3,2), tail=[[-280,-30],[-420,-70],[-440,10],[-280,10]];
  it.push(['f',cr(tail,true),.55,COL.sienna,3],['s',cr(tail,true),2.4,ink,'l'],['s',cr([[-330,-36],[-340,8]])+' '+cr([[-380,-50],[-390,10]]),1.6,ink*.7,'i',1]);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.55,COL.sienna,3],['f',cr([[-150,0],[40,-10],[150,0],[-40,18]],true),.6,PAPERW,3],['s',cr(body,true),2.6,ink,'l']);
  const near=wingP(0,1);
  let fing=''; for(let k=3;k<9;k++){ const a=near[k]; fing+=cr([v_lerp([20,-40],a,.45),a])+' '; } fing+=cr([[90,-30-up*100],[-150,-30-up*120]])+' ';
  it.push(['o',cr(near,true),1],['f',cr(near,true),.62,COL.sienna,3],['s',cr(near,true),2.6,ink,'l'],['s',fing,1.6,ink*.75,'l',1]);
  it.push(['o',cr([[140,-80],[230,-96],[272,-62],[250,-24],[180,-14]],true),1],['f',cr([[140,-80],[230,-96],[272,-62],[250,-24],[180,-14]],true),.7,COL.sienna,2],['s',cr([[140,-80],[230,-96],[272,-62],[250,-24],[180,-14]]),2.4,ink,'l'],['s',cr([[262,-66],[300,-50],[290,-30],[268,-34]]),3.4,ink,'n'],['f',cr([[214,-74],[236,-76],[238,-58],[216,-56]],true),.9,[230,190,90],1],['d',cr([[222,-70],[232,-70],[232,-62],[222,-62]],true),.95],['s',cr([[200,-80],[244,-82]]),2,ink,'i',1]);
  it.push(['s',cr([[40,10],[80,60],[120,80]])+' '+cr([[0,14],[30,64],[70,90]]),3,ink,'n']);
  return it; }
defFig('hawk',{up:paintFig(hawkItems(1)),down:paintFig(hawkItems(0))});
XACT.hawk=(g,c)=>{ const {o,t,x,y,dir}=c, s=c.H*(o.ss||.08), f=Math.sin(t*(o.dive?2:4))*.5+.5; g.save(); if(o.dive){ g.translate(x,y); g.rotate(dir*.5); g.translate(-x,-y); } figDraw(g,'hawk',x,y,s,dir,{a:'up',b:'down',u:f,paint:true}); g.restore(); };
// a narrow path switchbacking up a mountainside, with a traveller far up it
XACT.path=(g,c)=>{ const {o,t,x,y,W,H,u}=c, x1=c.V(o.x1??o.x)*W, y1=c.V(o.y1??.3)*H, n=o.turns||5, P=[];
  for(let k=0;k<=n;k++){ const f=k/n, xx=lerp(x,x1,f)+(k%2?1:-1)*W*(o.sw||.05)*(1-f*.4), yy=lerp(y,y1,f); P.push([xx,yy]); }
  const pts=crPts(P,10), rr=mulberry(7+c.i); for(let k=0;k<pts.length-1;){ const L_=1+Math.floor(rr()*3); stroke(g,pts.slice(k,Math.min(pts.length,k+L_+1)),{w:Math.max(1,H*.0042),k:.7,h:1,e:.4,tp:1,prof:'c',seed:k}); k+=L_+1; }
  const f=o.walkU?u:((t*.035)%1), idx=Math.min(pts.length-1,Math.floor(f*(pts.length-1))), p=pts[idx], q=pts[Math.min(pts.length-1,idx+1)];
  const hh=H*(o.fh||.035); if(o.fig!==false) figCycle(g,o.load?'porter2':'walker2',WK4,t*1.5,p[0],p[1],hh,q[0]>=p[0]?1:-1); };
// peaks racing past a boat like galloping horses (painted once, slid across the frame)
const RUSHC=new Map();
XACT.rush=(g,c)=>{ const {o,t,W,H,i}=c, n=o.n||6, speed=o.speed||.18, key=Math.round(H)+'|'+i;
  let S=RUSHC.get(key); if(!S){ S=[]; const r=mulberry(70+i); for(let k=0;k<n;k++){ const w=W*(.16+r()*.12), hh=H*(.42+r()*.3), [cv,cg]=mk(w*1.4,hh*1.1); place(cg,pillar({x:w*.7,ty:hh*.1,by:hh*1.1,w:w,seed:80+k+i*9,dark:.75,tex:.3,top:.5+r()*.3,dome:.2+r()*.2,fade:.25,side:r()<.5?-1:1})); S.push({cv,w:w*1.4,hh:hh*1.1,gap:W*(.18+r()*.1)}); } RUSHC.set(key,S); }
  const total=S.reduce((a,s)=>a+s.gap,0), off=(t*speed*W)%total; let xx=-off+(o.dir||-1)<0?0:0; xx=-off;
  for(let rep=0;rep<3;rep++) for(const s of S){ const px=(o.dir===1?W-xx-s.w:xx); if(px>-s.w&&px<W) g.drawImage(s.cv,px,c.y-s.hh,s.w,s.hh); xx+=s.gap; } };
// grasses and reeds swaying along a bank (autumn: tawny)
const GRASSC=new Map();
XACT.grass=(g,c)=>{ const {o,t,W,H,i}=c, key=Math.round(W)+'|'+i; let G=GRASSC.get(key); if(!G){ G=reeds(o.n||40,W*(o.x0??0),W*(o.x1??1),H*(o.y??.9),H*(o.hh??.12),40+i); GRASSC.set(key,G); }
  g.save(); if(o.autumn){ g.globalAlpha*=.9; } swayGrass(g,G,t,o.wind??.5); g.restore(); };

// an old nest of twigs in a fork
XACT.nest=(g,c)=>{ const {o,x,y,H}=c, s=H*(o.ss||.04), r=mulberry(9); for(let k=0;k<14;k++){ const a=r()*.6-.3; stroke(g,[[x-s*(1-r()*.3),y-s*.2+r()*s*.3],[x,y+s*.25+r()*s*.1],[x+s*(1-r()*.3),y-s*.2+r()*s*.3]],{w:Math.max(.8,s*.06),k:.7,h:1,e:.5,tp:1,seed:k}); } };

// ===== women, hunters, officials, a monk with a hoe; a loom; a hare; snow crystals; snow lying on ridges
// women: a high-waisted long skirt, wide sleeves, a silk shawl draped over the arms, hair in two high loops
function shawlItems(P,col){ // the silk shawl rests behind the neck, loops over the forearms and falls in soft folds
  const a=v_add(P.N,[-30,30]), L=[a,v_add(P.shN,[-30,60]),v_add(P.elN,[-40,40]),v_add(P.elN,[-20,160]),v_add(P.elN,[30,300]),v_add(P.elN,[10,420])], R=[v_add(P.N,[20,30]),v_add(P.shF,[30,50]),v_add(P.wrF,[30,20]),v_add(P.wrF,[60,140]),v_add(P.wrF,[40,280]),v_add(P.wrF,[70,380])];
  return [['f',ribbon(R,20,12,5),.32,col,3],['s',cr(R),1.4,.6,'l'],['f',ribbon(L,24,14,5),.36,col,3],['s',cr(L),1.5,.7,'l']]; }
function womanItems(P,o){ const it=personItems(P,Object.assign({woman:1,young:1,hs:.98,tone:.06,waist:.5,bag:120},o)); return [...it,...shawlItems(P,o.shawl||COL.verm)]; }
RIG.wStand=Object.assign({},RIG.stand,{head:[34,-860],tilt:.12,N:[16,-792],shN:[-30,-762],shF:[52,-766],elN:[-34,-620],wrN:[50,-560],elF:[70,-630],wrF:[80,-566],handN:'hidden',handF:'hidden',
  knN:[-4,-268],anN:[-10,-44],toeN:[40,-10],knF:[20,-268],anF:[26,-44],toeF:[76,-10]});
RIG.wCup=Object.assign({},RIG.wStand,{elN:[-10,-640],wrN:[100,-700],handN:'cup'});
RIG.wSing=Object.assign({},RIG.wStand,{head:[30,-866],tilt:-.15,elN:[20,-700],wrN:[120,-800],handN:'open',elF:[90,-620],wrF:[130,-660],handF:'open'});
const WCOL=COL.verm;
defFig('woman',{stand:paintFig(womanItems(RIG.wStand,{}),COL.sky),cup:paintFig(womanItems(RIG.wCup,{}),COL.sky),sing:paintFig(womanItems(RIG.wSing,{shawl:COL.teal}),[214,170,176]),
  poor:paintFig(womanItems(RIG.wStand,{shawl:COL.grey}),COL.grey)});
XFIG.woman=(g,c)=>{ const {o,t,x,y,h,dir}=c, k=o.pose||'stand', sw=Math.sin(t*1.2)*h*.004; figSprite(g,'woman',k,x+sw,y,h,dir); if(o.say&&t>o.say[0]&&t<o.say[1]) sayMarks(g,x+dir*h*.14,y-h*.86,h*.25,t); };
// the weaver at her loom: a seated woman, the frame of the loom with warp threads, a shuttle passing
function loomItems(){ const ink=.85, it=[];
  const post=(x,y0,y1)=>wob([[x-14,y0,1],[x+14,y0,1],[x+12,y1,1],[x-12,y1,1]],3,x);
  for(const [x,y1] of [[160,-700],[620,-560]]){ const p=post(x,0,y1); it.push(['o',cr(p,true),1],['f',cr(p,true),.55,WOOD,2],['s',cr(p.concat([p[0]])),2.6,ink,'i']); }
  it.push(['s',cr([[160,-680],[620,-540]])+' '+cr([[150,-260],[640,-300]])+' '+cr([[180,-420],[600,-430]]),6,ink,'n']);
  let warp=''; for(let k=0;k<14;k++){ const f=k/13; warp+=cr([[170+f*20,-670+f*8],[600-f*10,-440+f*10]])+' '; } it.push(['s',warp,1,ink*.55,'i',1]);
  it.push(['f',cr([[300,-470],[560,-460],[560,-440],[300,-450]],true),.5,COL.indigo,2],['s',cr([[420,-480],[480,-470]]),5,ink,'n']);
  it.push(['s',cr([[120,-160],[60,-160]])+' '+cr([[90,-160],[90,0]]),5,ink,'n']);
  return it; }
defFig('loom',{a:loomItems()});
RIG.weave=Object.assign({},SITB,{head:[44,-470],tilt:.16,elN:[30,-250],wrN:[150,-300],elF:[110,-260],wrF:[200,-320],handN:'open',handF:'open'});
defFig('weaver',{a:paintFig([...xf(loomItems(),1,-40,0),...sitterItems(RIG.weave,{woman:1,young:1,hs:.98,tone:.06})],COL.grey)});
XFIG.weaver=(g,c)=>{ const {x,y,h,dir,t}=c; figSprite(g,'weaver','a',x,y,h*1.4,dir); };
// a hare crouched in the grass, ears up; it bolts
function hareItems(run){ const ink=.85, it=[], r_=run?1:0, BR=[150,120,92];
  const body=r_?[[-260,-60],[-160,-180],[40,-200],[200,-150],[240,-90],[140,-40],[-80,-30]]:[[-200,-20],[-180,-180],[-40,-240],[100,-220],[180,-140],[150,-30],[0,0]];
  it.push(['o',cr(body,true),1],['f',cr(body,true),.5,BR,3],['s',cr(body,true),2.6,ink,'l'],['s',furEdge(body,24,4,20),1.2,ink*.6,'l',1]);
  const hc=r_?[250,-170]:[170,-230]; it.push(['o',cr(blob(hc[0],hc[1],70,56,5,.08,10),true),1],['f',cr(blob(hc[0],hc[1],70,56,5,.08,10),true),.5,BR,3],['s',cr(blob(hc[0],hc[1],70,56,5,.08,10),true),2.4,ink,'l'],['d',cr(blob(hc[0]+30,hc[1]-12,9,8,6,.1,7),true),.9]);
  const ear=(dx,ang)=>{ const b=v_add(hc,[dx,-40]), t=v_add(b,v_rot([0,-190],ang)); return ['s',ribbon([b,v_lerp(b,t,.5),t],36,14,4),2.2,ink,'l']; };
  it.push(ear(-20,r_?-1.2:-.25),ear(10,r_?-1:-.05),['f',ribbon([v_add(hc,[-10,-40]),v_add(hc,v_rot([0,-190],r_?-1.1:-.15))],30,10,4),.5,BR,3]);
  it.push(['f',cr(blob(r_?-270:-200,r_?-80:-60,40,34,7,.1,8),true),.9,PAPERW,2],['s',cr(r_?[[180,-60],[300,-20],[340,0]]:[[120,-20],[200,0]])+' '+cr(r_?[[-200,-60],[-320,10],[-380,20]]:[[-120,-10],[-60,4]]),3,ink,'l']);
  return it; }
defFig('hare',{sit:paintFig(hareItems(0)),run:paintFig(hareItems(1))});
XACT.hare=(g,c)=>{ const {o,t,x,y,dir,H}=c, s=H*(o.ss||.06), run=o.run&&c.u>0&&c.u<1; figDraw(g,'hare',x,y-(run?Math.abs(Math.sin(t*9))*s*.25:0),s,dir,{a:run?'run':'sit',paint:true}); if(!run&&o.pant) sayMarks(g,x+dir*s*.3,y-s*.25,s*.2,t); };
// snow lying on the tops of ridges and banks: paper-white soft bands along the line, a few grey shadows under them
XACT.snowcover=(g,c)=>{ const {L,W,H}=c; const lines=[]; if(L.ridge) lines.push([L.ridge,.022]); if(L.ground) lines.push([L.ground,.03]);
  for(const [f,th] of lines){ g.fillStyle=rgba(P2,.92); g.beginPath(); for(let x=-10;x<=W+10;x+=W/60){ const y=f(x); g.lineTo(x,y-H*.004); } for(let x=W+10;x>=-10;x-=W/60){ const y=f(x)+H*th*(.6+.4*Math.sin(x*.05)); g.lineTo(x,y); } g.closePath(); g.fill(); } };
// snow crystals caught on a dark sleeve, each drawn by hand with six feathered arms
function crystalItems(){ const ink=.8, it=[]; const sleeve=wob([[-1100,700],[-1100,-60],[-800,-180],[-500,-140],[-200,-250],[100,-210],[400,-280],[750,-160],[1100,-220],[1100,700]],12,3);
  it.push(['o',cr(sleeve,true),1],['f',cr(sleeve,true),.72,COL.indigo,4],['s',cr(sleeve.slice(1,9)),5,ink,'n'],['s',cr(sleeve.slice(1,9).map(p=>[p[0],p[1]+50])),2.2,.6,'i'],['s',cr([[-700,100],[-300,0],[200,40],[700,-20]])+' '+cr([[-900,300],[-200,220],[500,260],[1000,200]])+' '+cr([[-400,500],[300,420]]),2.6,.45,'l',1]);
  const flake=(cx,cy,R,rot,sd)=>{ const r=mulberry(sd); let d=''; for(let k=0;k<6;k++){ const a=rot+k*1.047+(r()-.5)*.08, e=v_add([cx,cy],v_rot([R*(1+(r()-.5)*.1),0],a)); d+=cr([[cx,cy],e])+' ';
      for(const f of [.4,.7]){ const p=v_lerp([cx,cy],e,f), l=R*(.32-f*.15); d+=cr([p,v_add(p,v_rot([l,0],a+.8))])+' '+cr([p,v_add(p,v_rot([l,0],a-.8))])+' '; } } return d; };
  let fl=''; [[-360,-60,90,.2],[-60,40,120,.5],[260,-80,70,.1],[480,60,100,.7],[-480,120,60,.3],[120,170,80,.9]].forEach(([x,y,R,a],k)=>fl+=flake(x,y,R,a,k+3));
  it.push(['s',fl,3,.95,'w'],['s',fl,1.2,.4,'i']);
  return it; }
defFig('crystals',{a:crystalItems()});
XACT.crystals=(g,c)=>{ const {W,H,t}=c; figDraw(g,'crystals',W*.5,H*.62+Math.sin(t*.5)*H*.004,H*.5,1,{paint:true}); };
// a monk hacking a path through the snow with a hoe; a hunter with bow and quiver; an official hurrying with his tablet
RIG.hoeA=Object.assign({},RIG.monk,{head:[60,-850],tilt:.3,N:[40,-780],shN:[-10,-750],shF:[80,-756],elN:[60,-620],wrN:[160,-680],elF:[120,-640],wrF:[200,-700],handN:'fist',handF:'fist',knN:[60,-268],anN:[80,-44],toeN:[140,-10],knF:[-20,-262],anF:[-60,-44],toeF:[0,-10]});
RIG.hoeB=Object.assign({},RIG.hoeA,{head:[90,-800],tilt:.5,N:[70,-740],shN:[20,-716],shF:[110,-720],elN:[120,-560],wrN:[240,-480],elF:[170,-580],wrF:[270,-500]});
function hoeMonk(P){ const a=v_lerp(P.wrN,P.wrF,.5), d=v_nrm(v_sub(P.wrF,P.wrN)), top=v_sub(a,v_mul(d,120)), bot=v_add(a,v_mul(d,420)), bl=v_add(bot,v_rot(v_mul(d,90),1.4));
  return paintFig([...monkItems(P,{hs:1.08}),['s',cr([top,bot]),8,.9,'n'],['d',cr([bot,bl,v_add(bl,v_mul(d,30)),v_add(bot,v_mul(d,24))],true),.8]],COL.grey); }
defFig('monkhoe',{A:hoeMonk(RIG.hoeA),B:hoeMonk(RIG.hoeB)});
XFIG.monkhoe=(g,c)=>figCycle(g,'monkhoe',['A','B'],c.t*.7,c.x,c.y,c.h,c.dir);
function archerItems(P){ const bow=[v_add(P.wrF,[10,-260]),v_add(P.wrF,[60,0]),v_add(P.wrF,[10,260])];
  return paintFig(workerItems(P,{scarf:1,tone:.12,pole:Q=>[['s',cr(bow),5,.9,'n'],['s',cr([bow[0],v_add(Q.wrN,[0,0]),bow[2]]),1.2,.7,'i'],['o',cr([v_add(Q.shN,[-70,40]),v_add(Q.shN,[-40,20]),v_add(Q.H,[-30,-60]),v_add(Q.H,[-70,-40])],true),1],['f',cr([v_add(Q.shN,[-70,40]),v_add(Q.shN,[-40,20]),v_add(Q.H,[-30,-60]),v_add(Q.H,[-70,-40])],true),.6,WOOD,2],['s',cr([v_add(Q.shN,[-80,30]),v_add(Q.shN,[-110,-30])])+' '+cr([v_add(Q.shN,[-60,20]),v_add(Q.shN,[-70,-50])]),2,.8,'i']]}),COL.sienna); }
const ARCH={}; for(const k in PWALK){ const bob={A:8,B:-4,C:8,D:-4}[k]; ARCH[k]=archerItems(Object.assign({head:[44,-866+bob],tilt:.04,N:[24,-796+bob],shN:[-26,-764+bob],shF:[66,-770+bob],H:[0,-494+bob],elN:[0,-640+bob],wrN:[60,-600+bob],elF:[120,-660+bob],wrF:[180,-640+bob],handN:'fist',handF:'fist'},PWALK[k])); }
ARCH.stand=archerItems(Object.assign({},RIG.pstand,{elN:[0,-640],wrN:[60,-600],elF:[120,-660],wrF:[180,-640],handN:'fist',handF:'fist'}));
defFig('archer',ARCH);
XFIG.archer=(g,c)=>{ if(c.walking) figCycle(g,'archer',WK4,c.ph/6.283*4*.8,c.x,c.y,c.h,c.dir); else figSprite(g,'archer','stand',c.x,c.y,c.h,c.dir); };
RIG.tabletW={}; const OFF={}; for(const k of ['walkA','walkB','walkC','walkD']){ const P=Object.assign({},RIG[k],{elN:[0,-640],wrN:[90,-700],handN:'fist',elF:[100,-640],wrF:[110,-700],handF:'hidden'}); OFF[k]=paintFig([...personItems(P,{hat:'futou',tone:.06,hs:1.08,bag:130}),['o',cr([v_add(P.wrN,[0,10]),v_add(P.wrN,[30,-160]),v_add(P.wrN,[50,-156]),v_add(P.wrN,[20,14])],true),1],['f',cr([v_add(P.wrN,[0,10]),v_add(P.wrN,[30,-160]),v_add(P.wrN,[50,-156]),v_add(P.wrN,[20,14])],true),.5,PAPERW,2],['s',cr([v_add(P.wrN,[0,10]),v_add(P.wrN,[30,-160]),v_add(P.wrN,[50,-156]),v_add(P.wrN,[20,14]),v_add(P.wrN,[0,10])]),2,.9,'i']],COL.verm); }
OFF.stand=OFF.walkB; defFig('official',OFF);
XFIG.official=(g,c)=>{ if(c.walking) figCycle(g,'official',['walkA','walkB','walkC','walkD'],c.ph/6.283*4*.8,c.x,c.y,c.h,c.dir); else figSprite(g,'official','stand',c.x,c.y,c.h,c.dir); };
// women walking: the skirt sways over the stepping feet
const WWK={}; for(const k of ['walkA','walkB','walkC','walkD']){ WWK[k]=paintFig(womanItems(Object.assign({},RIG[k],{elN:[-30,-612],wrN:[52,-560],elF:[72,-628],wrF:[82,-566],handN:'hidden',handF:'hidden'}),{}),COL.sky); }
Object.assign(FIG.woman,Object.fromEntries(Object.entries(WWK).map(([k,v])=>[k,figCompile(v)])));
XFIG.woman=(g,c)=>{ const {o,t,x,y,h,dir}=c; if(c.walking) figCycle(g,'woman',['walkA','walkB','walkC','walkD'],c.ph/6.283*4*.8,x,y,h,dir); else figSprite(g,'woman',o.pose||'stand',x+Math.sin(t*1.2)*h*.004,y,h,dir); if(o.say&&t>o.say[0]&&t<o.say[1]) sayMarks(g,x+dir*h*.14,y-h*.86,h*.25,t); };
// wheel ruts in the dust, running off into the distance
function rutItems(){ const ink=.8, it=[]; for(const dy of [0,60]){ const P=[[-900,dy],[-400,dy-30],[0,dy-50],[500,dy-90],[900,dy-150]]; it.push(['s',cr(P),5,ink*.6,'l'],['s',cr(P.map(p=>[p[0],p[1]+14])),2,ink*.4,'i',1]); }
  let st=''; const r=mulberry(4); for(let k=0;k<20;k++){ const x=-800+r()*1600, y=-40+r()*100-x*.08; st+=cr([[x,y],[x+20+r()*20,y+r()*6]])+' '; } it.push(['s',st,1.6,ink*.4,'l',1]); return it; }
defFig('ruts',{a:rutItems()});
SPRITES.tracks=[2.4,.5,(g,s)=>figDraw(g,'ruts',0,-s*.1,s*.5,1,{paint:true})];

// ===== for the poems on Qu Yuan and Chu: dragon boats, rice thrown to the drowned, grave mounds, a stele, Qu Yuan himself
// the dragon boat: a long low hull with a carved dragon head and tail, a row of paddlers, a drummer amidships, a flag astern
function dboatItems(k){ const ink=.88, it=[], st=k?1:0;
  const gn=[[-560,-60],[-300,-40],[0,-36],[300,-40],[540,-60]], gf=gn.map(p=>[p[0]+8,p[1]-30]), bn=[[-540,-30],[-300,0],[0,4],[300,0],[520,-30]];
  it.push(['o',cr([...gn,...gf.slice().reverse()],true),1],['f',cr([...gn,...gf.slice().reverse()],true),.25,COL.ochre,3],['s',cr(gf),2.4,ink*.7,'i']);
  // paddlers: torsos leaning, paddles dipping in alternate strokes
  let pad=''; for(let r=0;r<10;r++){ const x=-420+r*86, y=-46, lean=st?18:-14; const body=[[x-14,y],[x+14,y],[x+12+lean,y-70],[x-10+lean,y-74]];
    it.push(['o',cr(body,true),1],['f',cr(body,true),.6,r%2?COL.verm:COL.indigo,2],['d',cr(blob(x+lean+2,y-92,14,16,r,.1,8),true),.85]);
    const hand=[x+lean+20,y-56], blade=st?[x+70,y+50]:[x-40,y+40]; pad+=cr([hand,blade])+' '; it.push(['d',cr([blade,v_add(blade,[st?16:-16,30]),v_add(blade,[st?-4:4,34])],true),.7]); }
  it.push(['s',pad,3,ink,'n']);
  // drummer and drum amidships
  it.push(['f',cr(blob(40,-110,34,40,3,.05,10),true),.6,COL.verm,2],['s',cr(blob(40,-110,34,40,3,.05,10),true),2.4,ink,'i'],['d',cr(blob(70,-170,14,16,4,.1,8),true),.85],['s',cr([[70,-150],[st?110:90,st?-180:-140]]),3,ink,'n']);
  // hull side, dragon head prow, tail, flag
  it.push(['o',cr([...gn,...bn.slice().reverse()],true),1],['f',cr([...gn,...bn.slice().reverse()],true),.5,COL.verm,3],['s',cr(gn),5,ink,'n'],['s',cr(bn),3.4,ink,'l']);
  let sc=''; for(let x=-480;x<480;x+=40) sc+=cr([[x,-34],[x+20,-20],[x+40,-34]])+' '; it.push(['s',sc,1.4,ink*.5,'i',1]);
  const head=[[520,-60],[560,-120],[600,-170],[660,-180],[700,-150],[690,-120],[640,-110],[600,-70],[560,-30]];
  it.push(['o',cr(head,true),1],['f',cr(head,true),.6,COL.verm,3],['s',cr(head,true),3,ink,'l'],['d',cr(blob(650,-156,10,8,5,.1,7),true),.9],['s',cr([[620,-178],[590,-230],[560,-240]])+' '+cr([[640,-182],[630,-240]]),3,ink,'n'],['s',cr([[690,-130],[740,-110],[770,-130]]),1.6,ink,'l']);
  it.push(['s',locks([[-540,-50],[-600,-110],[-660,-150]],6,50,3,.2),2.4,ink,'l'],['s',cr([[-470,-50],[-470,-260]]),3,ink,'i'],['f',cr([[-470,-260],[-380,-246],[-390,-210],[-470,-214]],true),.75,ZHU,2]);
  return it; }
defFig('dboat',{A:paintFig(dboatItems(0)),B:paintFig(dboatItems(1))});
XACT.dragonboat=(g,c)=>{ const {o,t,x,y,dir,W,H}=c, s=W*(o.s||.3), ph=t*3+(o.ph||0); figCycle(g,'dboat',['A','B'],ph,x,y+Math.sin(t*2+c.i)*s*.006,s,dir);
  if(o.cheer) sayMarks(g,x+dir*s*.05,y-s*.3,s*.06,t); const sp=(t*3%1); for(let k=0;k<3;k++){ g.strokeStyle=rgba(P2,.7*(1-sp)); g.lineWidth=1.2; g.beginPath(); const xx=x+dir*(s*.6+k*s*.03); g.moveTo(xx,y-2); g.quadraticCurveTo(xx+dir*s*.03,y-s*.03*(1-sp),xx+dir*s*.07,y); g.stroke(); } };
// rice wrapped in leaves, thrown into the river for the drowned poet; rings spread where they fall
XACT.rice=(g,c)=>{ const {o,t,x,y,W,H}=c, n=o.n||5, wy=c.V(o.wy??.72)*H;
  for(let k=0;k<n;k++){ const per=2.4, ph=((t+k*per/n)%per)/per, sx=x+(k-n/2)*W*.012, ex=sx+W*(.05+.02*k), px=lerp(sx,ex,ph), py=y-Math.sin(Math.PI*ph)*H*.12+(wy-y)*ph;
    if(ph<.92){ g.save(); g.translate(px,py); g.rotate(ph*5+k); g.fillStyle=rgba(MALA,.85); g.beginPath(); g.moveTo(-H*.012,H*.008); g.quadraticCurveTo(-H*.004,-H*.016,H*.004,-H*.014); g.quadraticCurveTo(H*.014,H*.004,-H*.012,H*.008); g.fill(); g.strokeStyle=rgba(K,.7); g.lineWidth=1; g.stroke(); g.restore(); }
    else { const rr=(ph-.92)/.08; for(let j=0;j<2;j++) ripple(g,ex,wy,W*(.01+rr*.03+j*.01),H*(.004+rr*.008),.4*(1-rr),k*3+j); } } };
// a ripple laid in with two broken brush strokes, never a ruled ellipse
function ripple(g,x,y,rx,ry,a,sd){ const r=mulberry(sd+1); for(const [a0,a1] of [[.3,2.6],[3.3,5.9]]){ const P=[]; for(let k=0;k<=8;k++){ const an=a0+(a1-a0)*k/8; P.push([x+Math.cos(an)*rx*(1+(r()-.5)*.08),y+Math.sin(an)*ry*(1+(r()-.5)*.1)]); } stroke(g,P,{w:Math.max(.8,ry*.25),k:a,h:1,e:.3,tp:1,prof:'c',seed:sd}); } }
// grave mounds with small headstones, grass on them
function moundItems(){ const ink=.85, it=[];
  for(const [x,w,h,sd] of [[-420,260,130,1],[0,320,170,2],[400,240,110,3]]){ const m=wob([[x-w,0],[x-w*.7,-h*.6],[x-w*.2,-h],[x+w*.3,-h*.9],[x+w*.8,-h*.5],[x+w,0]],6,sd);
    it.push(['o',cr(m,true),1],['f',cr(m,true),.35,MALA,3],['f',cr(m,true),.12,K,3],['s',cr(m),3,ink,'l'],['s',locks([[x-w*.5,-h*.7],[x,-h*1.05],[x+w*.5,-h*.7]],12,30,sd,.5),1.2,ink*.5,'l',1]);
    const st=wob([[x+w*.6,-10,1],[x+w*.6+50,-10,1],[x+w*.6+46,-150,1],[x+w*.6+4,-156,1]],3,sd+5); it.push(['o',cr(st,true),1],['f',cr(st,true),.45,COL.grey,2],['s',cr(st.concat([st[0]])),2,ink,'i']); }
  return it; }
defFig('mounds',{a:moundItems()});
SPRITES.mounds=[1.6,.5,(g,s)=>figDraw(g,'mounds',0,0,s*.9,1,{paint:true})];
// a stone stele on a tortoise base, its face cut with characters
function steleItems(){ const ink=.85, it=[];
  const base=wob([[-320,0],[-300,-90],[-100,-150],[150,-140],[300,-80],[340,0]],5,2); it.push(['o',cr(base,true),1],['f',cr(base,true),.45,COL.grey,3],['s',cr(base),3,ink,'l'],['f',cr(blob(330,-80,60,46,3,.1,9),true),.45,COL.grey,3],['s',cr(blob(330,-80,60,46,3,.1,9),true),2.6,ink,'l'],['d',cr(blob(350,-90,8,7,4,.1,7),true),.9]);
  const slab=wob([[-170,-130,1],[170,-130,1],[160,-800,1],[120,-880],[0,-910],[-120,-880],[-160,-800,1]],4,5); it.push(['o',cr(slab,true),1],['f',cr(slab,true),.4,COL.grey,3],['s',cr(slab,true),3.2,ink,'l']);
  let ch=''; const r=mulberry(9); for(let col=0;col<4;col++) for(let k=0;k<9;k++){ const x=90-col*60, y=-730+k*62; for(let j=0;j<3+Math.floor(r()*3);j++){ const hz=r()<.5, a=[x-18+r()*16,y-18+r()*16]; ch+=cr([a,hz?[a[0]+14+r()*10,a[1]+r()*4-2]:[a[0]+r()*4-2,a[1]+14+r()*10]])+' '; } }
  it.push(['s',ch,2,ink*.7,'i',1],['s',cr([[-120,-860],[0,-890],[120,-860]]),2,ink*.6,'i']);
  return it; }
defFig('stele',{a:steleItems()});
SPRITES.stele=[.7,1.1,(g,s)=>figDraw(g,'stele',0,0,s*1.1,1,{paint:true})];
// Qu Yuan: a tall slanting cap, a long sword at the hip, robe and sleeves streaming in the wind
RIG.quyuan=Object.assign({},RIG.stand,{head:[34,-870],tilt:-.1,elN:[-30,-610],wrN:[60,-580],elF:[90,-630],wrF:[100,-580],handN:'hidden',handF:'hidden'});
function quyuanItems(){ const P=RIG.quyuan, it=personItems(P,{beard:2,hs:1.08,tone:.06,bag:170,sway:20}), hc=v_add(P.head,[6,-14]);
  const cap=wob([[hc[0]-44,hc[1]-50],[hc[0]-50,hc[1]-150],[hc[0]-36,hc[1]-176],[hc[0]+50,hc[1]-190],[hc[0]+56,hc[1]-160],[hc[0]+40,hc[1]-56]],3,4);
  it.push(['o',cr(cap,true),1],['f',cr(cap,true),.6,K,2],['s',cr(cap,true),2.4,.9,'l'],['s',cr([[hc[0]-60,hc[1]-60],[hc[0]+60,hc[1]-66]]),2.6,.9,'i']);
  it.unshift(['s',cr([v_add(P.H,[-80,40]),v_add(P.H,[160,-140]),v_add(P.H,[300,-250])]),7,.9,'n'],['s',cr([v_add(P.H,[40,-40]),v_add(P.H,[60,-80])]),10,.9,'n']);
  it.push(['f',ribbon([v_add(P.H,[-50,-90]),v_add(P.H,[-200,-60]),v_add(P.H,[-360,-120]),v_add(P.H,[-480,-60])],24,12,5),.4,COL.teal,3]);
  return paintFig(it,COL.teal); }
defFig('quyuan',{stand:quyuanItems()});
XFIG.quyuan=(g,c)=>{ const {x,y,h,dir,t}=c; figSprite(g,'quyuan','stand',x+Math.sin(t*1.3)*h*.004,y,h,dir); };
// the Wife-Waiting stone: a tall rock on the summit that has the shape of a woman looking out over the river
function wifeStoneItems(){ const ink=.85, it=[];
  const peak=wob([[-700,0],[-480,-140],[-260,-260],[-120,-330],[120,-330],[300,-240],[520,-120],[700,0]],10,2);
  it.push(['o',cr(peak,true),1],['f',cr(peak,true),.4,COL.grey,4],['s',cr(peak),4,ink,'l']);
  let cun=''; const r=mulberry(5); for(let k=0;k<18;k++){ const x=-500+r()*1000, y=-40-r()*240; cun+=cr([[x,y],[x-20-r()*20,y+40+r()*40],[x-30,y+90]])+' '; } it.push(['s',cun,2,ink*.5,'l',1]);
  const st=wob([[-60,-320],[-80,-480],[-70,-640],[-40,-760],[-50,-820],[-30,-880],[10,-900],[40,-870],[36,-820],[60,-760],[70,-620],[90,-480],[70,-320]],5,4);
  it.push(['o',cr(st,true),1],['f',cr(st,true),.5,COL.grey,3],['f',cr([[20,-760],[60,-740],[70,-600],[90,-480],[70,-330],[30,-340]],true),.25,K,4],['s',cr(st),3.6,ink,'l'],
    ['s',cr([[-40,-760],[0,-740],[40,-760]])+' '+cr([[-60,-640],[-30,-560],[-40,-420]])+' '+cr([[30,-700],[40,-560],[60,-420]]),2,ink*.55,'l',1]);
  let moss=''; for(let k=0;k<20;k++){ const x=-500+r()*1000, y=-60-r()*250; moss+=cr(blob(x,y,8,5,k,.3,6),true)+' '; } it.push(['f',moss,.6,MALA,1]);
  return it; }
defFig('wifestone',{a:wifeStoneItems()});
SPRITES.wifestone=[1.6,1.05,(g,s)=>figDraw(g,'wifestone',0,0,s*.95,1,{paint:true})];
// duckweed drifting on the water
XACT.weed=(g,c)=>{ const {o,t,W,H,i}=c, n=o.n||14, r=mulberry(50+i), y0=c.V(o.y??.7)*H, y1=c.V(o.y1??.95)*H; for(let k=0;k<n;k++){ const yy=lerp(y0,y1,r()), sp=.01+r()*.02, xx=((r()+t*sp)%1.1-.05)*W, s=H*(.006+r()*.006);
  for(let j=0;j<3;j++){ g.fillStyle=rgba(MALA,.55); g.beginPath(); const cx=xx+(j-1)*s*1.4, cy=yy+Math.sin(j)*s*.4; g.moveTo(cx-s,cy); g.quadraticCurveTo(cx-s*.2,cy-s*.8,cx+s,cy-s*.1); g.quadraticCurveTo(cx+s*.2,cy+s*.6,cx-s,cy); g.fill(); } } };

// ===== the sea and its whales, a king's chariot, a king
// whale: a long dark back breaking the water, a spout, the great jaw, a fluke rising behind
function whaleItems(k){ const ink=.88, it=[], f=k?1:0;
  const back=wob([[-900,0],[-700,-120],[-300,-210],[200,-230],[600,-170],[820,-60],[860,0],[600,30],[0,40],[-600,30]],6,3);
  it.push(['o',cr(back,true),1],['f',cr(back,true),.75,COL.ink,4],['f',cr([[-600,10],[0,20],[600,10],[700,-20],[0,-30],[-600,-20]],true),.35,PAPERW,4],['s',cr(back.slice(0,7)),4,ink,'n'],
    ['s',cr([[600,-60],[760,-40],[830,-10]]),3,ink,'l'],['d',cr(blob(560,-110,14,10,4,.1,7),true),.9],['s',cr([[-300,-120],[100,-150],[500,-110]])+' '+cr([[-500,-60],[0,-80],[500,-50]]),1.6,.4,'w',1]);
  const fl=[[-900,0],[-1050,-120-f*80],[-1180,-200-f*140],[-1100,-120-f*100],[-1200,-60-f*120],[-1080,-30],[-960,20]];
  it.push(['o',cr(fl,true),1],['f',cr(fl,true),.75,COL.ink,4],['s',cr(fl,true),3,ink,'l']);
  let sp=''; for(let k2=0;k2<9;k2++){ const a=-1.9+k2*.12; sp+=cr([[420,-220],v_add([420,-220],v_rot([0,-200-f*120],a+1.57*0)).map((v,i)=>v+(i?0:(k2-4)*12)),v_add([420,-220],[(k2-4)*50,-260-f*140+Math.abs(k2-4)*30])])+' '; }
  it.push(['s',sp,2,.5,'l']);
  return it; }
defFig('whale',{A:paintFig(whaleItems(0)),B:paintFig(whaleItems(1))});
XACT.whale=(g,c)=>{ const {o,t,x,y,dir,W}=c, s=W*(o.s||.4); figCycle(g,'whale',['A','B'],t*.5,x,y+Math.sin(t*.5)*s*.02,s,dir); };
// waves of the open sea: rows of curling crests, foam flicked off them
XACT.waves=(g,c)=>{ const {o,t,W,H,i}=c, y0=c.V(o.y??.7)*H, rows=o.rows||5; // crests of uneven size and spacing, each a hooked brush stroke with a trailing back
  for(let r=0;r<rows;r++){ const rr=mulberry(300+r*17+i), yy=y0+r*H*(.045+r*.008), sp=(t*(.012+r*.008)+rr())%1, n=4+r*2;
    for(let k=-1;k<n+1;k++){ const jx=(rr()-.5)*.5, A=H*(.01+r*.006)*(.6+rr()*.8), w=W/n*(.7+rr()*.5), x=((k+jx+sp)/n)*W, yj=yy+(rr()-.5)*H*.012, curl=rr()<.6;
      const P=curl?[[x-w*.55,yj],[x-w*.25,yj-A*.5],[x,yj-A*1.3],[x+w*.14,yj-A*1.05],[x+w*.08,yj-A*.62]]:[[x-w*.5,yj],[x-w*.1,yj-A*.7],[x+w*.2,yj-A*.4]];
      stroke(g,crPts(P,4),{w:Math.max(1,H*.0028*(1+r*.3)),k:.5+r*.07,h:1,e:.2,tp:1,prof:'c',seed:k+r*10+i});
      if(rr()<.7) stroke(g,[[x+w*.08,yj-A*.6],[x+w*.3,yj-A*.2],[x+w*(.45+rr()*.2),yj]],{w:Math.max(.8,H*.0018),k:.32,h:1,e:.3,tp:1,seed:k+r});
      if(curl&&rr()<.5){ g.fillStyle=rgba(P2,.9); for(let j=0;j<3;j++){ g.beginPath(); g.ellipse(x+w*(.1+j*.06),yj-A*(1.3+rr()*.3),H*.002,H*.0016,0,0,6.283); g.fill(); } } } } };
// a two-wheeled carriage with a parasol canopy, drawn by a horse; the wheels turn
function wheelItems(cx,cy,R,rot){ const ink=.85, rim=blob(cx,cy,R,R*1.02,7,.02,18), hub=blob(cx,cy,R*.16,R*.16,9,.05,8); let sp='';
  for(let k=0;k<10;k++){ const a=rot+k*.628; sp+=cr([[cx+Math.cos(a)*R*.16,cy+Math.sin(a)*R*.16],[cx+Math.cos(a)*R*.95,cy+Math.sin(a)*R*.95]])+' '; }
  return [['s',cr(rim,true),6,ink,'n'],['s',cr(blob(cx,cy,R*.86,R*.88,8,.02,18),true),2,ink*.6,'i'],['s',sp,2.4,ink*.8,'i'],['f',cr(hub,true),.7,WOOD,2],['s',cr(hub,true),2,ink,'i']]; }
function chariotItems(ph,king){ const ink=.85, it=[], rot=ph*2.5;
  it.push(...wheelItems(-700,-220,220,rot).map(x=>x[0]==='s'?[x[0],x[1],x[2]*.7,x[3]*.6,x[4],x[5]]:x));
  if(king) it.push(...xf(kingItems(),.46,-700,-300));
  const box=wob([[-920,-300,1],[-480,-300,1],[-460,-520,1],[-940,-520,1]],4,3); it.push(['o',cr(box,true),1],['f',cr(box,true),.5,COL.verm,3],['s',cr(box.concat([box[0]])),3,ink,'i'],['s',cr([[-920,-410],[-470,-410]]),2,ink*.6,'i']);
  it.push(['s',cr([[-700,-520],[-704,-940]]),5,ink,'n']);
  const can=wob([[-1000,-900],[-700,-1020],[-400,-900],[-520,-880],[-700,-920],[-880,-880]],4,4); it.push(['o',cr(can,true),1],['f',cr(can,true),.6,COL.ochre,3],['s',cr(can,true),3,ink,'l'],['s',locks([[-1000,-900],[-1010,-820]],3,20,2,.1)+' '+locks([[-400,-900],[-390,-820]],3,20,3,.1),1.6,.6,'l']);
  it.push(['s',cr([[-480,-340],[-100,-420],[260,-470]]),6,ink,'n'],['s',cr([[160,-600],[220,-520],[300,-480]])+' '+cr([[60,-610],[-200,-560],[-480,-480]]),2,ink*.7,'i']);
  it.push(...horseKey(ph/6.283,{}));
  it.push(...wheelItems(-680,-220,230,rot));
  return it; }
// (the king is drawn into the car, between the far wheel and the side panel)
function kingItems_(){ return kingItems(); }
XACT.chariot=(g,c)=>{ const {o,t,x,y,dir,H}=c, s=H*(o.h||.24), nm=o.king?'chariotK':'chariot', walking=o.m&&c.u>0&&c.u<1;
  if(o.rider) drawActor(g,'fig',{k:o.rider,x:(x-dir*s*.14)/c.W,y:(y-s*.2)/H,h:s*.58/H,dir},t,c.L,c.W,H,c.Dur,-1,c.u); /* a passenger standing in the box, leaning on the rail */ if(walking) figCycle(g,nm,WK4,t*1.6,x,y,s,dir); else figSprite(g,nm,'A',x,y,s,dir); };
// a king: robe with a flat-topped crown hung with bead strings
function kingItems(){ const P=RIG.stand, it=personItems(P,{beard:2,hs:1.08,tone:.06}), hc=v_add(P.head,[6,-14]);
  const bd=wob([[hc[0]-90,hc[1]-100,1],[hc[0]+90,hc[1]-110,1],[hc[0]+92,hc[1]-90,1],[hc[0]-88,hc[1]-80,1]],2,5);
  it.push(['s',cr([[hc[0]-30,hc[1]-60],[hc[0]-26,hc[1]-96]])+' '+cr([[hc[0]+30,hc[1]-62],[hc[0]+28,hc[1]-100]]),5,.9,'n'],['o',cr(bd,true),1],['f',cr(bd,true),.8,K,2],['s',cr(bd,true),2,.9,'i']);
  let strings=''; for(let k=0;k<5;k++){ const x=hc[0]+50+k*9; strings+=cr([[x,hc[1]-92],[x+2,hc[1]-40]])+' '; } it.push(['s',strings,1.4,.8,'i']);
  return paintFig(it,COL.ochre); }
defFig('king',{stand:kingItems()});
XFIG.king=(g,c)=>figSprite(g,'king','stand',c.x,c.y,c.h,c.dir);

const CHK=(k,ph)=>paintFig(xf(chariotItems(ph,k),.8,420,0));
defFig('chariot',{A:CHK(0,0),B:CHK(0,1.57),C:CHK(0,3.14),D:CHK(0,4.71)}); defFig('chariotK',{A:CHK(1,0),B:CHK(1,1.57),C:CHK(1,3.14),D:CHK(1,4.71)});

// ===== for the gorge poems: a cave mouth, a coffin in a niche, the stone piles of the Eight Formations, Zhuge Liang, a salt-well derrick, hanging vines, a falling star
// cave: a dark ragged mouth in the rock, darker inside, a lip of stone above
XACT.cave=(g,c)=>{ const {o,t,x,y,H,i}=c, s=H*(o.ss||.16), r=mulberry(30+i), P=[]; for(let k=0;k<14;k++){ const a=Math.PI*(1+k/13), rr=s*(.55+r()*.12); P.push([x+Math.cos(a)*rr*1.1,y+Math.sin(a)*rr]); }
  P.push([x+s*.6,y+s*.02],[x-s*.6,y+s*.02]); const p=new Path2D(cr(P,true)); g.fillStyle=rgba(K,.72); g.fill(p); g.fillStyle=rgba(K,.25); g.fill(new Path2D(cr(P.map(q=>[x+(q[0]-x)*1.18,y+(q[1]-y)*1.15]),true)));
  stroke(g,crPts(P.slice(0,14),3),{w:Math.max(1.2,s*.035),k:.85,h:1,e:.4,tp:1,prof:'c',seed:i}); if(o.mist) mist2(g,c.W,y-s*.2,s*.5,.6,t*.01); };
// a coffin lying in a rock niche, an incense burner smoking before it
function coffinItems(){ const ink=.85, it=[];
  const niche=wob([[-700,40],[-760,-160],[-690,-330],[-600,-420],[-380,-500],[-120,-560],[160,-530],[420,-470],[620,-380],[740,-220],[700,40]],40,2); it.push(['o',cr(niche,true),1],['f',cr(niche,true),.45,K,4],['f',cr(niche.map(p=>[p[0]*.86,p[1]*.86]),true),.3,K,6],['s',cr(niche.slice(0,10)),3.4,ink,'l'],['s',cr([[-800,60],[-400,90],[0,70],[500,100],[820,60]]),4,ink,'n']);
  const side=wob([[-460,-40,1],[380,-40,1],[420,-230,1],[-440,-200,1]],4,3), end=wob([[380,-40,1],[480,-90,1],[500,-270,1],[420,-230,1]],4,4), top=wob([[-440,-200,1],[420,-230,1],[500,-270,1],[-380,-250,1]],4,5);
  it.push(['o',cr([...side,end[1],end[2],top[3]],true),1],['f',cr(side,true),.55,WOOD,3],['f',cr(end,true),.7,WOOD,3],['f',cr(top,true),.4,WOOD,3],['s',cr(side.concat([side[0]]))+' '+cr([end[0],end[1],end[2],end[3]])+' '+cr([top[3],top[2]]),2.8,ink,'i']);
  const cen=wob([[-80,0],[-90,-60],[-50,-80],[50,-80],[90,-60],[80,0]],3,6); it.push(['f',cr(cen,true),.6,BRONZE,2],['s',cr(cen,true),2.4,ink,'i']);
  return it; }
defFig('coffin',{a:coffinItems()});
SPRITES.coffin=[1.6,.7,(g,s)=>figDraw(g,'coffin',0,0,s*.9,1,{paint:true})];
// the Eight Formations: low piles of river stones in ranks on the sand, half-buried
XACT.stonegrid=(g,c)=>{ const {o,W,H,i}=c, rows=o.rows||5, cols=o.cols||9, y0=c.V(o.y??.7)*H, y1=c.V(o.y1??.92)*H, r=mulberry(60+i);
  for(let rr=0;rr<rows;rr++){ const f=rr/(rows-1), yy=lerp(y0,y1,f), sc=.5+f*.8; for(let k=0;k<cols;k++){ const xx=W*((k+.5+(rr%2)*.5)/cols)*(.9+f*.1)+W*.05*(1-f)*(k/cols-.5); if((k+rr)%4===3&&o.gaps!==false) continue;
    const s=H*.018*sc; for(let j=0;j<3+Math.floor(r()*3);j++){ const sx=xx+(r()-.5)*s*2.4, sy=yy-(r())*s*.8, b=blob(sx,sy,s*(.7+r()*.6),s*(.45+r()*.3),k*7+j+rr*50,.25,7), p=new Path2D(cr(b,true)); g.fillStyle=rgba(COL.grey,.55+r()*.25); g.fill(p); g.strokeStyle=rgba(K,.6); g.lineWidth=Math.max(.7,s*.08); g.stroke(p); } } } };
// Zhuge Liang: robe, a silk scarf-cap (lun jin), a feather fan
function zhugeItems(){ const P=Object.assign({},RIG.stand,{elN:[-20,-610],wrN:[96,-640],handN:'fist',elF:[96,-630],wrF:[110,-580],handF:'hidden'}), it=personItems(P,{beard:2,hs:1.08,tone:.06}), hc=v_add(P.head,[6,-14]);
  const cap=wob([[hc[0]-50,hc[1]-40],[hc[0]-56,hc[1]-90],[hc[0]-20,hc[1]-120],[hc[0]+30,hc[1]-110],[hc[0]+46,hc[1]-50]],3,3); it.push(['o',cr(cap,true),1],['f',cr(cap,true),.7,COL.indigo,2],['s',cr(cap,true),2.2,.9,'l'],['f',ribbon([[hc[0]-50,hc[1]-60],[hc[0]-100,hc[1]-10],[hc[0]-120,hc[1]+60]],18,10,4),.6,COL.indigo,2]);
  const h=P.wrN, fan=wob([[h[0]+10,h[1]-20],[h[0]-40,h[1]-140],[h[0]+20,h[1]-230],[h[0]+110,h[1]-220],[h[0]+130,h[1]-120],[h[0]+40,h[1]-30]],4,5);
  let qu=''; for(let k=0;k<7;k++){ const e=v_lerp([h[0]-40,h[1]-140],[h[0]+130,h[1]-120],k/6); qu+=cr([[h[0]+20,h[1]-30],v_lerp([h[0]+20,h[1]-30],e,.5).map((v,j)=>v+(j?-30:0)),v_add(e,[0,-60*Math.sin(Math.PI*k/6)])])+' '; }
  it.push(['s',cr([v_add(h,[0,20]),v_add(h,[16,-30])]),6,.9,'n'],['o',cr(fan,true),1],['f',cr(fan,true),.25,PAPERW,3],['s',cr(fan,true),2.4,.85,'l'],['s',qu,1.2,.6,'i',1]);
  return paintFig(it,COL.bluegrey); }
defFig('zhuge',{stand:zhugeItems()});
XFIG.zhuge=(g,c)=>{ const {x,y,h,dir,t}=c; g.save(); figSprite(g,'zhuge','stand',x,y,h,dir); g.restore(); };
// salt well: a tall bamboo derrick over the well-head, a rope to a windlass worked by men, a long bamboo bucket rising
function derrickItems(){ const ink=.85, it=[];
  it.push(['s',cr([[-300,0],[-40,-1100]])+' '+cr([[300,0],[40,-1100]])+' '+cr([[-20,-1100],[20,-1100]]),8,ink,'n'],['s',cr([[-230,-300],[230,-300]])+' '+cr([[-160,-600],[160,-600]])+' '+cr([[-90,-900],[90,-900]])+' '+cr([[-230,-300],[160,-600]])+' '+cr([[230,-300],[-160,-600]]),3,ink*.8,'i']);
  it.push(['f',cr(blob(0,-1110,40,40,4,.05,10),true),.6,WOOD,2],['s',cr(blob(0,-1110,40,40,4,.05,10),true),2.4,ink,'i'],['s',cr([[0,-1080],[0,-200]])+' '+cr([[30,-1100],[600,-120]]),1.6,ink,'i']);
  const curb=wob([[-160,0],[-170,-80],[170,-80],[160,0]],4,5); it.push(['o',cr(curb,true),1],['f',cr(curb,true),.45,COL.grey,3],['s',cr(curb,true),3,ink,'i']);
  it.push(['s',cr([[0,-200],[0,-460]]),12,ink*.8,'n'],['s',cr([[-6,-200],[6,-200]]),3,ink,'i']);
  const wl=wob([[520,-60],[520,-200],[700,-200],[700,-60]].map(p=>[...p,1]),3,6); it.push(['f',cr(wl,true),.5,WOOD,2],['s',cr(wl.concat([wl[0]])),3,ink,'i'],['s',cr([[610,-130],[640,-260]])+' '+cr([[610,-130],[560,-240]]),5,ink,'n']);
  return it; }
defFig('derrick',{a:derrickItems()});
SPRITES.derrick=[1.2,1.3,(g,s)=>figDraw(g,'derrick',0,0,s*1.05,1,{paint:true})];
// vines hanging from old trees, swaying
XACT.vines=(g,c)=>{ const {o,t,x,y,W,H,i}=c, n=o.n||7, r=mulberry(80+i); for(let k=0;k<n;k++){ const vx=x+(r()-.5)*W*(o.w||.12), vy=y+(r()-.5)*H*.04, L=H*(.12+r()*.18), sw=Math.sin(t*1.1+k)*H*.01, P=[];
  for(let j=0;j<=8;j++){ const f=j/8; P.push([vx+sw*f*f+Math.sin(f*6+k)*H*.006,vy+L*f]); } stroke(g,P,{w:Math.max(.8,H*.0025),k:.6,h:1,e:.3,tp:1,seed:k});
  for(let j=1;j<6;j++){ const p=P[j+1], s=H*.007; g.fillStyle=rgba(MALA,.6); g.beginPath(); g.moveTo(p[0],p[1]); g.quadraticCurveTo(p[0]+s*1.4,p[1]-s*.4,p[0]+s*2,p[1]+s*.6); g.quadraticCurveTo(p[0]+s*.8,p[1]+s*.8,p[0],p[1]); g.fill(); } } };
// a falling star streaking down the night
XACT.meteor=(g,c)=>{ const {o,t,u,W,H}=c, x0=c.V(o.x)*W, y0=c.V(o.y)*H; const tail=H*.12; g.save(); g.lineCap='round'; for(let k=0;k<8;k++){ const f=k/8; g.strokeStyle=`rgba(250,236,200,${(1-f)*.7})`; g.lineWidth=Math.max(1,H*.006*(1-f)); g.beginPath(); g.moveTo(x0-f*tail*.7,y0-f*tail); g.lineTo(x0-(f+.12)*tail*.7,y0-(f+.12)*tail); g.stroke(); } g.restore(); };
// a temple gate seen from the front: doors, lintel, and a signboard with the name in gold on black
function gateItems(){ const ink=.85, it=[];
  const wall=wob([[-900,0,1],[900,0,1],[900,-620,1],[-900,-620,1]],5,2); it.push(['o',cr(wall,true),1],['f',cr(wall,true),.42,COL.verm,3],['s',cr(wall.concat([wall[0]])),3,ink,'i']);
  const door=wob([[-300,0,1],[300,0,1],[300,-480,1],[-300,-480,1]],3,3); it.push(['f',cr(door,true),.75,K,2],['s',cr(door.concat([door[0]])),3,ink,'i'],['s',cr([[0,0],[0,-480]]),2.4,ink*.7,'i']);
  let studs=''; for(let r=0;r<5;r++) for(let k=0;k<4;k++){ for(const sx of [-1,1]){ const x=sx*(60+k*55), y=-80-r*80; studs+=cr(blob(x,y,8,8,r*9+k,.15,6),true)+' '; } } it.push(['f',studs,.7,COL.ochre,1]);
  for(const x of [-340,340]) it.push(['f',cr(wob([[x-30,0,1],[x+30,0,1],[x+30,-560,1],[x-30,-560,1]],3,x),true),.6,COL.verm,2],['s',cr(wob([[x-30,0],[x-30,-560],[x+30,-560],[x+30,0]],3,x)),2.4,ink,'i']);
  it.push(['s',cr([[-420,-560],[420,-560]])+' '+cr([[-420,-600],[420,-600]]),5,ink,'n']);
  it.push(...roofItems(-860,860,-650,240,120,80,[0,-10],{chiwen:true}));
  return it; }
defFig('gate',{a:gateItems()});
XACT.plaque=(g,c)=>{ const {o,x,y,H,t}=c, s=H*(o.ss||.5); figDraw(g,'gate',x,y,s,1,{paint:true});
  const bw=s*.5, bh=s*.16, bx=x-bw/2, by=y-s*.82; const P=wob([[bx,by],[bx+bw,by],[bx+bw,by+bh],[bx,by+bh]].map(p=>[...p,1]),s*.005,5);
  g.fillStyle=rgba(K,.85); g.fill(new Path2D(cr(P,true))); g.strokeStyle=rgba(COL.ochre,.9); g.lineWidth=Math.max(1,s*.006); g.stroke(new Path2D(cr(P,true)));
  const txt=o.text||'白帝廟', glow=.75+.25*Math.sin(t*1.5); g.fillStyle=`rgba(226,190,110,${glow})`; g.font=`${Math.round(bh*.62)}px ${BRUSH}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,x,by+bh*.54); };

// ===== an old man with a staff, a bamboo sedan chair, oranges, a tiger, the goddess, Zhaojun on horseback
// elder: bent at the shoulders, long beard, a gnarled staff
RIG.elder=Object.assign({},RIG.stand,{head:[70,-836],tilt:.25,N:[46,-768],shN:[-6,-740],shF:[84,-744],H:[0,-490],elN:[60,-600],wrN:[150,-620],handN:'fist',elF:[110,-620],wrF:[150,-600],handF:'hidden'});
RIG.elderW={}; const ELD={}; for(const k of ['walkA','walkB','walkC','walkD']){ ELD[k]=paintFig(personItems(Object.assign({},RIG[k],{head:[70,-836+(RIG[k].H[1]+494)],tilt:.25,N:[46,-768+(RIG[k].H[1]+494)],shN:[-6,-740],shF:[84,-744],elN:[60,-600],wrN:[150,-620],handN:'fist',elF:[110,-620],wrF:[150,-600],handF:'hidden'}),{beard:2,hs:1.06,tone:.08,staff:[[152,-680],[200,0]],scarf:1}),COL.grey); }
ELD.stand=paintFig(personItems(RIG.elder,{beard:2,hs:1.06,tone:.08,staff:[[152,-680],[200,0]],scarf:1}),COL.grey);
for(const k in ELD) ELD[k].push(['s',cr([[152,-680],[140,-720],[160,-740],[176,-716]]),7,.9,'n']);
defFig('elder',ELD);
XFIG.elder=(g,c)=>{ if(c.walking) figCycle(g,'elder',['walkA','walkB','walkC','walkD'],c.ph/6.283*4*.5,c.x,c.y,c.h,c.dir); else figSprite(g,'elder','stand',c.x,c.y,c.h,c.dir); if(c.o.say&&c.t>c.o.say[0]&&c.t<c.o.say[1]) sayMarks(g,c.x+c.dir*c.h*.16,c.y-c.h*.84,c.h*.25,c.t); };
// sedan chair of bamboo: a seat with a back, two long poles, carried by two porters; the scholar sits in it
function sedanItems(k){ const ink=.85, it=[], bob=k?-8:0, PY=-770+bob;
  const pole=[[-760,PY],[760,PY]]; const front=Object.assign({},PWALK[k?'C':'A']), back=Object.assign({},PWALK[k?'A':'C']);
  const man=(dx,legs)=>xf(workerItems(Object.assign({head:[44,-862],tilt:.06,N:[24,-792],shN:[-20,-760],shF:[70,-766],H:[0,-494],elN:[60,-660],wrN:[40,-790],elF:[110,-660],wrF:[90,-790],handN:'fist',handF:'fist'},legs),{scarf:1,tone:.1}),1,dx,0);
  it.push(...man(-600,back));
  // the chair: a seat plank lashed across the poles, a woven back, a footrest hung on cords
  const back_=wob([[-160,PY,1],[-120,PY-300,1],[-60,PY-300,1],[-90,PY,1]],3,3); it.push(['o',cr(back_,true),1],['f',cr(back_,true),.5,COL.straw,3],['s',cr(back_.concat([back_[0]])),2.6,ink,'i']);
  let wv=''; for(let y=PY-20;y>PY-290;y-=26) wv+=cr([[-150+(PY-y)*.13,y],[-86+(PY-y)*.1,y]])+' '; it.push(['s',wv,1.2,ink*.5,'i',1]);
  it.push(...xf(sitterItems(RIG.sitLap,{beard:2,hs:1.1}),.6,0,PY+26));
  it.push(['s',cr([[-140,PY+10],[140,PY+10]]),7,ink,'n'],['s',cr([[90,PY],[110,PY+200]])+' '+cr([[150,PY],[170,PY+200]]),1.4,ink*.7,'i'],['s',cr([[90,PY+200],[190,PY+196]]),6,ink,'n']);
  it.push(['s',cr(pole),10,ink,'n']);
  it.push(...man(500,front));
  return paintFig(it,COL.sienna); }
defFig('sedan',{A:sedanItems(0),B:sedanItems(1)});
XACT.sedan=(g,c)=>{ const {o,t,x,y,dir,H}=c, s=H*(o.h||.2); figCycle(g,'sedan',['A','B'],t*2.2,x,y,s,dir); };
// a plate of frosted oranges with leaves
XACT.oranges=(g,c)=>{ const {o,x,y,H}=c, s=H*(o.ss||.05), plate=wob([[x-s*1.4,y],[x,y+s*.2],[x+s*1.4,y],[x+s*1.2,y-s*.25],[x-s*1.2,y-s*.25]],s*.03,3);
  g.fillStyle=rgba(COL.teal,.5); g.fill(new Path2D(cr(plate,true))); g.strokeStyle=rgba(K,.7); g.lineWidth=Math.max(1,s*.04); g.stroke(new Path2D(cr(plate,true)));
  [[-.6,-.45],[.1,-.5],[.7,-.4],[-.25,-1],[.4,-.95],[.05,-1.45]].forEach(([dx,dy],k)=>{ const b=blob(x+dx*s,y+dy*s,s*.38,s*.36,k+7,.06,10), p=new Path2D(cr(b,true)); g.fillStyle=rgba([226,140,50],.85); g.fill(p); g.fillStyle=rgba(P2,.25); g.fill(new Path2D(cr(blob(x+dx*s-s*.1,y+dy*s-s*.12,s*.14,s*.1,k,.1,8),true))); g.strokeStyle=rgba(K,.65); g.lineWidth=Math.max(.8,s*.035); g.stroke(p); });
  g.fillStyle=rgba(MALA,.8); g.beginPath(); g.moveTo(x+s*.05,y-s*1.8); g.quadraticCurveTo(x+s*.6,y-s*2.1,x+s*.9,y-s*1.7); g.quadraticCurveTo(x+s*.4,y-s*1.6,x+s*.05,y-s*1.8); g.fill(); };
// tiger: heavy head and shoulders, a long back dipping behind the withers, deep chest and tucked belly, white cheeks and
// underside, tapered stripes, the tail carried in an S; prowls (k = the other step of its walk)
function tigerItems(k){ const ink=.88, it=[], ST=[204,136,60], f=k?1:0;
  // a leg from its outline; st = how far the paw is forward of where it stands at rest (the upper leg stays with the body)
  const leg=(P,st,sd,far)=>{ const Q=wob(P.map(([x,y])=>[x+st*Math.pow(clamp((y+320)/320),1.4),y]),2,sd), d=cr(Q,true); return [['o',d,1],['f',d,far?.74:.62,ST,3],...(far?[['f',d,.16,K,3]]:[]),['s',cr(Q.slice(1,-1)),2.4,ink,'l']]; };
  const FL=[[196,-330],[204,-190],[212,-90],[206,-34],[214,-2],[300,-2],[306,-20],[276,-40],[268,-90],[284,-200],[296,-330]];
  const HL=[[-336,-340],[-322,-230],[-286,-150],[-262,-70],[-268,-30],[-262,-2],[-176,-2],[-170,-20],[-200,-40],[-212,-80],[-226,-150],[-196,-230],[-204,-340]];
  const bands=(x,y,w,st)=>cr([[x+st*.5,y],[x+w*.5+st*.5,y+12],[x+w+st*.5,y-2]])+' '+cr([[x+st*.7,y+56],[x+w*.5+st*.7,y+68],[x+w+st*.7,y+54]]);
  it.push(...leg(FL.map(([x,y])=>[x+62,y]),-70+f*150,3,1),...leg(HL.map(([x,y])=>[x+70,y]),60-f*140,4,1));
  const tl=[[-340,-420],[-450,-436],[-540,-360],[-618,-404],[-612,-506],[-566,-540]];
  it.push(['o',ribbon(tl,36,18,6),1],['f',ribbon(tl,36,18,6),.62,ST,3],['s',ribbon(tl,36,18,6),2.2,ink,'l'],
    ['s',cr([[-404,-452],[-414,-412]])+' '+cr([[-474,-428],[-494,-392]])+' '+cr([[-552,-384],[-576,-354]])+' '+cr([[-602,-390],[-634,-398]])+' '+cr([[-600,-456],[-630,-452]]),5,ink,'l'],['s',cr([[-604,-506],[-584,-534],[-562,-542]]),7,ink,'l']);
  const body=wob([[-330,-456],[-200,-480],[-40,-462],[120,-486],[232,-502],[300,-474],[334,-340],[300,-250],[180,-214],[20,-228],[-140,-252],[-250,-238],[-352,-300],[-366,-392]],3,3);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.64,ST,3],['f',cr([[-250,-240],[-140,-254],[20,-230],[180,-216],[300,-252],[322,-310],[240,-268],[60,-262],[-120,-284],[-240,-272]],true),.9,PAPERW,3],
    ['f',cr([[-340,-320],[-200,-300],[40,-290],[280,-300],[300,-256],[180,-216],[20,-230],[-140,-254],[-250,-240],[-350,-300]],true),.1,K,6],['s',cr(body,true),2.8,ink,'l']);
  let sp=''; const top=x=>x<-200?-456-(x+330)*.18:x<-40?-480+(x+200)*.11:x<120?-462-(x+40)*.15:-486-(x-120)*.14;
  for(let j=0;j<11;j++){ const x=-300+j*52, y0=top(x)+4, ln=92+((j*37)%5)*15, bd=j%3===1?26:-18; sp+=cr([[x,y0],[x+bd*.6,y0+ln*.5],[x+bd*.2-6,y0+ln]])+' '; if(j%2) sp+=cr([[x+26,top(x)+ln+70],[x+34,top(x)+ln+38],[x+22,top(x)+ln+12]])+' '; }
  it.push(['s',sp,6,ink,'l']);
  it.push(...leg(FL,40-f*130,5),['s',bands(206,-250,82,0),4.6,ink,'l'],...leg(HL,-50+f*130,6),['s',bands(-318,-270,104,0),4.6,ink,'l']);
  const hd=wob([[258,-470],[300,-560],[380,-598],[462,-582],[522,-532],[566,-470],[560,-430],[522,-398],[440,-372],[350,-380],[288,-420]],3,6);
  const earA=[[322,-566],[316,-638],[366,-652],[396,-600]], earB=[[416,-598],[428,-652],[472,-644],[482,-590]];
  it.push(['o',cr(earB,true),1],['f',cr(earB,true),.7,ST,2],['s',cr(earB),2.4,ink,'l'],['d',cr([[432,-604],[440,-638],[464,-634],[468,-600]],true),.7],
    ['o',cr(hd,true),1],['f',cr(hd,true),.64,ST,3],['f',cr([[470,-478],[566,-468],[558,-428],[520,-398],[440,-374],[352,-382],[300,-420],[338,-448],[400,-416],[440,-440]],true),.92,PAPERW,3],['s',cr(hd,true),2.8,ink,'l'],
    ['o',cr(earA,true),1],['f',cr(earA,true),.7,ST,2],['s',cr(earA),2.4,ink,'l'],['d',cr([[334,-578],[334,-626],[362,-634],[378,-600]],true),.7],
    ['s',cr([[386,-580],[424,-570]])+' '+cr([[380,-556],[432,-546]])+' '+cr([[388,-532],[426,-524]])+' '+cr([[408,-584],[406,-522]]),4.2,ink,'l'],
    ['s',cr([[300,-520],[336,-504],[350,-474]])+' '+cr([[286,-476],[322,-462],[334,-436]])+' '+cr([[312,-404],[342,-420]])+' '+cr([[470,-560],[486,-530]]),4.6,ink,'l'],
    ['f',cr([[444,-520],[480,-530],[498,-508],[472,-494],[446,-498]],true),.95,[226,186,84],1],['s',cr([[438,-520],[480,-534],[502,-508]]),2.8,ink,'l'],['d',cr([[462,-526],[478,-526],[480,-500],[464,-498]],true),.95],
    ['d',cr([[544,-482],[570,-474],[566,-452],[544,-458]],true),.9],['s',cr([[556,-452],[548,-426],[514,-414],[486,-424]])+' '+cr([[548,-426],[538,-400]]),2.4,ink,'l'],
    ['s',cr([[506,-444],[440,-438],[400,-446]])+' '+cr([[508,-434],[446,-416],[410,-414]])+' '+cr([[510,-424],[462,-396]]),1.2,ink*.7,'i',1]);
  return it; }
defFig('tiger',{A:paintFig(tigerItems(0)),B:paintFig(tigerItems(1))});
XACT.tiger=(g,c)=>{ const {o,t,x,y,dir,H}=c, s=H*(o.h||.14), mv=o.m&&c.u>0&&c.u<1; if(mv) figCycle(g,'tiger',['A','B'],t*1.6,x,y,s,dir); else figSprite(g,'tiger','A',x,y,s,dir); };
// the goddess: a woman in court robes, streaming ribbons, a high crown, on a cloud
defFig('goddess',{stand:paintFig([...xf(cloudScrollItems(33,700),.9,0,20),...womanItems(RIG.wStand,{shawl:COL.teal}),...(()=>{ const hc=v_add(RIG.wStand.head,[0,-14]); return [['f',cr(wob([[hc[0]-40,hc[1]-110],[hc[0]-20,hc[1]-170],[hc[0]+20,hc[1]-190],[hc[0]+50,hc[1]-150],[hc[0]+44,hc[1]-110]],3,9),true),.7,COL.ochre,2],['s',cr(wob([[hc[0]-40,hc[1]-110],[hc[0]-20,hc[1]-170],[hc[0]+20,hc[1]-190],[hc[0]+50,hc[1]-150],[hc[0]+44,hc[1]-110]],3,9)),2,.85,'l'],
  ['f',ribbon([[-30,-610],[-120,-560],[-220,-600],[-330,-520]],16,6,5),.5,COL.verm,3],['s',cr([[-30,-610],[-120,-560],[-220,-600],[-330,-520]]),1.2,.6,'l'],['f',ribbon([[70,-560],[0,-420],[-120,-330],[-240,-360]],14,6,5),.45,COL.teal,3],['s',cr([[70,-560],[0,-420],[-120,-330],[-240,-360]]),1.2,.6,'l']]; })()],[214,190,200])});
XFIG.goddess=(g,c)=>{ const {x,y,h,dir,t}=c; figSprite(g,'goddess','stand',x,y+Math.sin(t*1.1)*h*.02,h,dir); };
// Zhaojun riding out to the steppe: a fur-lined hood and red cloak, the pipa held across her
function zhaojunItems(ph){ const P=Object.assign({},RIG.ride,{elN:[30,-640],wrN:[130,-640],elF:[100,-640],wrF:[170,-660]}), it=[];
  const R=riderItems(P,{tone:.06}); it.push(...horseKey(ph,{tack:1,cloth:COL.verm}));
  const cloak=wob([[30,-800],[-40,-784],[-110,-660],[-200,-500],[-250,-380],[-160,-400],[-60,-430],[40,-480],[60,-620]],6,4); it.push(...xf([['o',cr(cloak,true),1],['f',cr(cloak,true),.6,COL.verm,3],['s',cr(cloak.slice(0,6)),2.6,.85,'l'],['s',cr([[-60,-700],[-140,-520],[-180,-420]])+' '+cr([[-10,-640],[-60,-470]]),1.6,.6,'l',1]],.74,-6,-640+500*.74));
  it.push(...xf(R.filter(x=>!(x[0]==='f'&&x[3]===OCH&&false)),.74,-6,-640+500*.74));
  const hc=v_add(P.head,[6,-14]), hood=[[hc[0]-60,hc[1]+40],[hc[0]-70,hc[1]-50],[hc[0]-20,hc[1]-100],[hc[0]+40,hc[1]-90],[hc[0]+56,hc[1]-40],[hc[0]+20,hc[1]-30],[hc[0]-30,hc[1]+10]];
  it.push(...xf([['f',cr(hood,true),.7,COL.verm,2],['s',cr(hood,true),2,.85,'l'],['s',locks([[hc[0]-60,hc[1]-60],[hc[0]-20,hc[1]-110],[hc[0]+40,hc[1]-96]],10,20,4,.2),1.6,.6,'l']],.74,-6,-640+500*.74));
  const pb=wob([[150,-560],[90,-590],[70,-650],[100,-700],[150,-716],[200,-690],[220,-630],[200,-576]],3,8); it.push(...xf([['o',cr(pb,true),1],['f',cr(pb,true),.65,WOOD,2],['s',cr(pb,true),2.4,.85,'l'],['s',cr([[120,-700],[70,-800],[56,-830]]),6,.85,'n'],['s',cr([[56,-830],[40,-846],[30,-840]]),5,.85,'n'],['s',cr([[80,-790],[150,-590]])+' '+cr([[90,-792],[160,-594]])+' '+cr([[100,-794],[170,-598]]),.9,.6,'i'],['s',cr([[120,-610],[180,-626]]),3,.85,'i']],.74,-6,-640+500*.74));
  return paintFig(it,COL.ochre); }
defFig('zhaojun',{A:zhaojunItems(0),B:zhaojunItems(.25),C:zhaojunItems(.5),D:zhaojunItems(.75)});
XFIG.zhaojun=(g,c)=>{ if(c.walking) figCycle(g,'zhaojun',WK4,c.ph/6.283*4*.5,c.x,c.y,c.h*1.15,c.dir); else figSprite(g,'zhaojun','A',c.x,c.y,c.h*1.15,c.dir); };
// crows and kites wheeling over boats, dropping to snatch food
XACT.crows=(g,c)=>{ const {o,t,x,y,W,H}=c, n=o.n||8; for(let k=0;k<n;k++){ const a=t*(.6+k*.07)+k*2.1, rx=W*(.08+(k%3)*.04), ry=H*(.04+(k%2)*.03), xx=x+Math.cos(a)*rx, yy=y+Math.sin(a)*ry-Math.max(0,Math.sin(a*.5+k))*H*.02, sc=H*(.024+(k%3)*.007);
  bird(g,xx,yy,sc,t*(k%2?7:9)+k,Math.cos(a+1.57)>0?1:-1,.85); } };
// more site units: a thatched hut, a coffin in its niche, a cave mouth
UNIT.hut=o=>hutItems(Object.assign({w:300,seed:7,fence:1},o));
UNIT.coffin=o=>coffinItems();
UNIT.cave=o=>{ const r=mulberry(o.seed||4), P=[]; for(let k=0;k<16;k++){ const a=Math.PI*(1+k/15), rr=(o.r||300)*(.8+r()*.3); P.push([Math.cos(a)*rr*1.15,Math.sin(a)*rr*1.1]); }
  return [['o',cr(P,true),1],['f',cr(P,true),.82,K,3],['f',cr(P.map(p=>[p[0]*1.25,p[1]*1.2]),true),.18,K,8],['s',cr(P),4,.85,'n'],['s',locks([[-200,-260],[-240,-120],[-230,0]],5,40,3,.3)+' '+locks([[220,-250],[250,-120],[240,0]],5,40,4,.3),1.6,.6,'l']]; };
defSite('hermit',{rock:[[-700,-80],[-560,-420],[-420,-700],[-300,-760],[260,-770],[380,-700],[520,-400],[700,-80]],rockO:{seed:41,n:80},trees:[[-320,-770,230,411,.35],[300,-770,160,412,-.3,-20]],units:[{t:'hut',x:60,y:-772,s:.34,z:-10}]});
defSite('coffincliff',{rock:[[-1100,-60],[-960,-560],[-860,-960],[-600,-1080],[-200,-1100],[200,-1080],[560,-1020],[820,-760],[920,-360],[1050,-60]],rockO:{seed:51,n:110},
  ledges:[{top:[[-520,-380],[-420,-420],[260,-430],[380,-380],[460,-200],[520,-40]],foot:0,k:-200,o:{seed:52}}],
  units:[{t:'cave',x:-60,y:-430,s:.9,z:100,o:{r:280,seed:5}},{t:'coffin',x:-60,y:-450,s:.3,z:150},{t:'pav',x:300,y:-432,s:.22,z:160}],
  stairs:[[[500,-60],[330,-430],34,-150]],trees:[[-760,-1000,200,513,.3],[700,-930,170,514,-.3]]});
defSite('grotto',{rock:[[-1000,-60],[-880,-500],[-760,-880],[-480,-1020],[0,-1060],[420,-1000],[700,-820],[860,-480],[1000,-60]],rockO:{seed:61,n:100},
  units:[{t:'cave',x:0,y:-420,s:1,z:700,o:{r:300,seed:7}}],trees:[[-560,-990,220,611,.3],[520,-960,180,612,-.3],[-760,-700,150,613,.2]]});
defSite('crag',{rock:[[-760,-80],[-640,-420],[-520,-660],[-360,-740],[220,-750],[400,-690],[560,-420],[700,-80]],rockO:{seed:71,n:90},trees:[[-420,-742,240,711,.4],[330,-720,150,712,-.3]]});
// the Goddess temple below the twelve peaks of Wushan: gate and hall at the cliff foot, a pavilion on stilts over the river
defSite('shennu',{rock:[[-1200,-60],[-1080,-400],[-960,-780],[-760,-1000],[-520,-1060],[-300,-900],[-200,-640],[-120,-380],[-60,-300],[500,-300],[640,-240],[760,-120],[880,-40]],rockO:{seed:28,n:110},
  terr:[[-80,520,-300,90]],stairs:[[[700,-80],[520,-300],50]],walls:[[[-80,-300],[180,-302],[520,-306]]],
  trees:[[-700,-1030,220,281,.3],[-260,-880,160,282,-.2]],
  units:[{t:'gate',x:60,y:-302,s:.3,z:30},{t:'main',x:300,y:-306,s:.38,z:-40},{t:'stilt',x:860,y:-200,s:.26,z:200,o:{stilt:520}}]});
// a mountain shrine high on the Wu peaks, a stele terrace beside it
defSite('wushrine',{rock:[[-900,-60],[-780,-500],[-620,-820],[-420,-900],[200,-910],[420,-840],[620,-560],[800,-200],[900,-60]],rockO:{seed:26,n:90},
  trees:[[-480,-900,200,261,.3],[360,-860,170,262,-.3]],units:[{t:'hall',x:-60,y:-906,s:.3,o:{roof:'gable'}},{t:'pav',x:260,y:-906,s:.2,z:20}]});
// Kou Zhun’s old county yamen at Badong: a walled compound with a gate on a terraced slope, his pine in the court
defSite('yamen',{rock:[[-1100,-60],[-800,-180],[-500,-260],[-200,-300],[400,-310],[700,-260],[1000,-120],[1150,-40]],rockO:{seed:29},
  terr:[[-260,500,-300,60]],stairs:[[[-560,-220],[-250,-304],50]],walls:[[[-260,-300],[0,-300],[500,-308]]],
  trees:[[520,-330,300,291,-.3,-10]],units:[{t:'gate',x:-120,y:-302,s:.28,z:20},{t:'hall',x:200,y:-310,s:.32,z:-30,o:{roof:'gable'}}]});
// Zhaojun’s village: thatched houses on a terraced riverside slope, a well, bamboo
defSite('village',{rock:[[-1100,-60],[-800,-150],[-500,-220],[-100,-240],[300,-250],[700,-200],[1000,-100],[1150,-40]],rockO:{seed:30,n:40,moss:20},
  trees:[[-700,-170,200,301,.2],[820,-160,240,302,-.3]],units:[{t:'hut',x:-320,y:-226,s:.36},{t:'hut',x:150,y:-246,s:.3,z:-20,o:{seed:11,fence:0}},{t:'hut',x:520,y:-232,s:.34,o:{seed:3}}]});

// ===== for 入峽 and 巫山: the Milky Way, herbs, a stone spire, a man on a rope, laundry on a branch, cliff dwellings, the Goddess Rock
XACT.milkyway=(g,c)=>{ const {t,W,H,i}=c, r=mulberry(90+i); g.save(); g.translate(W*.5,H*.3); g.rotate(-.35);
  for(let k=0;k<5;k++){ const gr=g.createLinearGradient(0,-H*.12,0,H*.12); gr.addColorStop(0,'rgba(240,236,224,0)'); gr.addColorStop(.5,`rgba(240,236,224,${.16-k*.02})`); gr.addColorStop(1,'rgba(240,236,224,0)'); g.fillStyle=gr; g.fillRect(-W*.9,-H*(.08+k*.02)+Math.sin(k)*H*.02,W*1.8,H*(.16+k*.04)); }
  for(let k=0;k<160;k++){ const x=(r()-.5)*W*1.6, y=(r()+r()+r()-1.5)*H*.08, a=.4+.6*Math.abs(Math.sin(t*1.3+k)); g.fillStyle=`rgba(250,246,230,${a*.8})`; g.beginPath(); g.ellipse(x,y,.8+r()*1.4,.8+r()*1.2,r()*3,0,6.283); g.fill(); } g.restore();
  if(c.L.water){ g.save(); g.globalAlpha*=.35; g.translate(W*.5,c.L.water+(c.L.water-H*.3)*.6); g.scale(1,-.5); g.rotate(-.35); const gr=g.createLinearGradient(0,-H*.1,0,H*.1); gr.addColorStop(0,'rgba(240,236,224,0)'); gr.addColorStop(.5,'rgba(240,236,224,.25)'); gr.addColorStop(1,'rgba(240,236,224,0)'); g.fillStyle=gr; g.fillRect(-W,-H*.1,W*2,H*.2); g.restore(); } };
XACT.herbs=(g,c)=>{ const {o,t,x,y,W,H,i}=c, n=o.n||6, r=mulberry(95+i); for(let k=0;k<n;k++){ const bx=x+(k-n/2)*W*.03+(r()-.5)*W*.02, by=y+(r()-.5)*H*.01, s=H*(o.ss||.05)*(.7+r()*.5);
  for(let j=0;j<7;j++){ const a=-1.57+(j-3)*.22+Math.sin(t*1.2+k+j)*.05, P=[[bx,by],[bx+Math.cos(a)*s*.5,by+Math.sin(a)*s*.5],[bx+Math.cos(a+.15)*s,by+Math.sin(a+.15)*s]]; stroke(g,P,{w:Math.max(1.2,s*.08),k:.7,col:[70,110,84],h:1,e:.1,tp:1,prof:'l',seed:k*7+j}); }
  g.fillStyle=rgba([240,220,150],.9); for(let j=0;j<3;j++){ g.beginPath(); g.ellipse(bx+(j-1)*s*.12,by-s*.85-j*s*.05,s*.04,s*.03,0,0,6.283); g.fill(); } } };
const SPIREC=new Map();
XACT.spire=(g,c)=>{ const {o,x,y,W,H,i}=c, key=Math.round(H)+'|'+i; let sp=SPIREC.get(key); if(!sp){ const w=W*(o.w||.05), hh=H*(o.hh||.5); const [cv,cg]=mk(w*2.4,hh*1.1); place(cg,pillar({x:w*1.2,ty:hh*.06,by:hh*1.1,w,seed:120+i,dark:.85,tex:.35,top:.85,dome:.1,fade:.2,side:1})); sp={cv,w:w*2.4,hh:hh*1.1}; SPIREC.set(key,sp); } g.drawImage(sp.cv,x-sp.w/2,y-sp.hh,sp.w,sp.hh); };
XACT.rope=(g,c)=>{ const {o,t,x,y,W,H,u}=c, y0=c.V(o.y0??.1)*H, len=(y-y0); stroke(g,[[x,y0],[x+Math.sin(t)*W*.004,y0+len*.5],[x+Math.sin(t+.5)*W*.008,y]],{w:Math.max(1,H*.0025),k:.75,h:1,e:.8,tp:1,seed:3});
  const fy=lerp(y0+len*.2,y-H*.02,c.V(o.f??.6)); figSprite(g,'walker2','stand',x+H*.005,fy+H*(o.fh||.07)*.5,H*(o.fh||.07),o.dir||1); };
XACT.laundry=(g,c)=>{ const {o,t,x,y,W,H,i}=c, r=mulberry(97+i); for(let k=0;k<(o.n||3);k++){ const bx=x+(k-1)*W*.04, by=y+r()*H*.01, w=W*.03, h=H*.06, sw=Math.sin(t*1.5+k)*w*.15;
  const P=[[bx-w/2,by],[bx+w/2,by],[bx+w/2+sw,by+h],[bx+sw*.6,by+h*1.06],[bx-w/2+sw,by+h]]; g.fillStyle=rgba(k%2?COL.indigo:PAPERW,.75); g.beginPath(); P.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); stroke(g,[...P,P[0]],{w:1,k:.6,h:1,e:1,tp:1,seed:k}); } };
// cliff dwellings: plank huts propped on the ledges, caves cut behind, ladders between
defSite('cliffdwell',{rock:[[-1100,-60],[-980,-520],[-860,-900],[-560,-1040],[-100,-1080],[400,-1020],[760,-800],[920,-420],[1060,-60]],rockO:{seed:81,n:100},
  ledges:[{top:[[-700,-560],[-560,-600],[-200,-610],[0,-570],[120,-420],[200,-60]],foot:0,k:-400,o:{seed:82}},{top:[[160,-300],[300,-330],[700,-340],[820,-260],[900,-60]],foot:0,k:-200,o:{seed:83}}],
  units:[{t:'cave',x:-380,y:-610,s:.5,z:20,o:{r:160,seed:8}},{t:'hut',x:-160,y:-612,s:.26,z:40,o:{seed:4,fence:0}},{t:'hut',x:470,y:-336,s:.28,z:60,o:{seed:9,fence:1}},{t:'cave',x:700,y:-345,s:.4,z:30,o:{r:140,seed:9}}],
  stairs:[[[200,-60],[60,-560],30,-350],[[880,-80],[760,-330],30,-150]],trees:[[-760,-990,180,811,.3],[300,-1010,150,812,-.2]]});
// the Goddess Rock: a stone pillar on the summit, in profile like a slender woman with bowed head and coiled hair; rosy cloud wraps her like a shawl
function goddessRockItems(){ const ink=.85, it=[];
  it.push(...siteRock([[-1000,-60],[-900,-300],[-820,-560],[-700,-640],[-640,-560],[-520,-760],[-420,-820],[-330,-760],[-260,-900],[-160,-960],[-60,-1000],[120,-990],[220,-900],[300,-940],[400,-860],[520,-700],[620,-740],[740,-520],[880,-260],[1000,-60]],{seed:121,n:120,shrubs:8}));
  // the stone woman, about 420 units tall, standing on the crest
  const F=[[-70,-990],[-86,-1080],[-80,-1180],[-60,-1260],[-30,-1300],[-6,-1330],[30,-1340],[60,-1360],[70,-1390],[50,-1420],[20,-1420],[-6,-1400],[-24,-1370],[-40,-1330],[-50,-1310],[-10,-1290],[20,-1240],[40,-1160],[56,-1080],[80,-990]];
  it.push(['o',cr(F,true),1],['f',cr(F,true),.42,[140,138,120],4],['f',cr([[0,-1290],[20,-1240],[40,-1160],[56,-1080],[80,-990],[10,-990],[0,-1100]],true),.22,K,6],['s',cr(F,true),3.4,ink,'l']);
  const bun=[[-24,-1370],[-60,-1400],[-70,-1450],[-40,-1480],[0,-1470],[16,-1430],[-6,-1400]]; it.push(['o',cr(bun,true),1],['f',cr(bun,true),.55,[90,90,84],4],['s',cr(bun,true),2.6,ink,'l']);
  let fc=''; const fr=mulberry(13); for(let k=0;k<26;k++){ const y=-1000-fr()*280, x=-60+fr()*120*(1-(-1000-y)/600); fc+=cr([[x,y],[x-6,y+30+fr()*30],[x-8,y+70]])+' '; } it.push(['s',fc,1.4,ink*.45,'l',1]); let fm=''; for(let k=0;k<10;k++) fm+=cr(blob(-50+fr()*110,-1000-fr()*300,6,4,k+70,.3,6),true)+' '; it.push(['f',fm,.7,MALA,1]);
  it.push(['s',cr([[-40,-1250],[-50,-1150],[-40,-1050]])+' '+cr([[0,-1240],[6,-1120],[20,-1010]])+' '+cr([[30,-1200],[44,-1100],[50,-1010]]),2,ink*.55,'l',1],['s',cr([[40,-1380],[56,-1376]]),1.6,ink,'i',1]);
  // rosy cloud draped over the shoulders, trailing away on both sides
  it.push(['f',ribbon([[-40,-1300],[60,-1270],[200,-1290],[380,-1250],[600,-1270],[820,-1220]],120,70,6),.26,[226,150,140],22],['f',ribbon([[-40,-1290],[-180,-1250],[-360,-1270],[-560,-1220]],100,50,6),.22,[226,170,160],22]);
  return it; }
defFig('site___gr',{a:paintFig(goddessRockItems())});
XACT.goddessrock=(g,c)=>{ const {o,x,y,H,dir}=c; siteSprite(g,'__gr',x,y,H*(o.ss||.4)*.7,dir); };

// a stone altar on a little platform: steps, a slab, an incense burner smoking
function altarItems(){ const ink=.85, it=[]; it.push(...terraceItems(-420,420,-140,140));
  it.push(...stairItems([-90,0],[-80,-140],160));
  const cen=wob([[-90,-140],[-110,-230],[-60,-270],[60,-270],[110,-230],[90,-140]],4,6); it.push(['o',cr(cen,true),1],['f',cr(cen,true),.6,BRONZE,3],['s',cr(cen,true),2.8,ink,'l'],['s',cr([[-120,-280],[120,-280]]),4,ink,'n'],['s',cr([[-80,-140],[-90,-100]])+' '+cr([[80,-140],[90,-100]]),5,ink,'n']);
  return it; }
defFig('altar',{a:paintFig(altarItems())});
XACT.altar=(g,c)=>{ const {o,x,y,H,t}=c; figDraw(g,'altar',x,y,H*(o.ss||.3),1,{paint:true}); smoke(g,x,y-H*(o.ss||.3)*.28,H*.3,t); };

// ===== river monsters and the rest for 神女廟, 巴東, 昭君村
// soft-shelled turtle: a flat ridged carapace, a long neck, paddling legs
function turtleItems(k){ const ink=.88, it=[], f=k?1:0, G=[96,110,80];
  const legs=[[160,-20,f?.6:-.2],[-160,-20,f?-.4:.4]]; for(const [x,y,a] of legs){ const tip=v_add([x,y],v_rot([90,40],a)); it.push(['f',ribbon([[x,y],v_lerp([x,y],tip,.5),tip],50,30,4),.6,G,3],['s',ribbon([[x,y],v_lerp([x,y],tip,.5),tip],50,30,4),2,ink,'l']); }
  const shell=wob([[-260,0],[-230,-90],[-100,-150],[100,-150],[230,-90],[260,0],[100,30],[-100,30]],4,3); it.push(['o',cr(shell,true),1],['f',cr(shell,true),.6,G,3],['s',cr(shell,true),3,ink,'l']);
  let sc=''; for(const [x,y] of [[-120,-70],[0,-90],[120,-70],[-60,-20],[60,-20]]) sc+=cr(blob(x,y,50,34,x+y,.15,8),true)+' '; it.push(['s',sc,1.8,ink*.7,'l'],['s',cr([[-240,-10],[0,10],[240,-10]]),2,ink*.6,'l',1]);
  const nk=[[240,-50],[320,-80-f*20],[400,-70-f*30]]; it.push(['f',ribbon(nk,50,40,4),.6,G,3],['s',ribbon(nk,50,40,4),2.2,ink,'l'],['d',cr(blob(410,-82-f*30,8,6,4,.1,6),true),.9]);
  it.push(['s',cr([[-250,-20],[-320,10],[-340,0]]),3,ink,'l']);
  return it; }
defFig('turtle',{A:paintFig(turtleItems(0)),B:paintFig(turtleItems(1))});
// the tuo alligator: long armoured body, rows of plates, a toothy snout
function gatorItems(k){ const ink=.88, it=[], f=k?1:0, G=[90,100,78];
  const sp=[]; for(let i=0;i<=20;i++){ const u=i/20; sp.push([-700+1400*u,-60+Math.sin(u*6+f*1.5)*30*(1-u*.5)]); }
  const w=u=>u<.1?20+u*400:u>.8?60-(u-.8)*150:60+30*Math.sin(Math.PI*(u-.1)/.7); const Lf=[],Rt=[];
  sp.forEach((p,i)=>{ const a=sp[Math.max(0,i-1)], b=sp[Math.min(20,i+1)], n=v_side(a,b), ww=w(i/20); Lf.push(v_add(p,v_mul(n,ww))); Rt.push(v_add(p,v_mul(n,-ww))); });
  for(const [i,d] of [[14,1],[6,-1]]){ const b=Rt[i], kn=v_add(b,[d*40,50]), ft=v_add(kn,[d*70,20]); it.push(['s',cr([b,kn,ft]),18,ink*.8,'n'],['s',cr([ft,v_add(ft,[d*30,-6])])+' '+cr([ft,v_add(ft,[d*26,12])]),4,ink,'i']); }
  it.push(['o',cr([...Lf,...Rt.slice().reverse()],true),1],['f',cr([...Lf,...Rt.slice().reverse()],true),.62,G,3],['s',cr(Lf),3.4,ink,'n'],['s',cr(Rt),2.6,ink,'l']);
  let pl=''; for(let i=2;i<19;i++) pl+=cr([v_lerp(Lf[i],sp[i],.1),v_lerp(Lf[i],sp[i],.5),v_lerp(Lf[i+1],sp[i+1],.5)])+' '; it.push(['s',pl,1.8,ink*.7,'i']);
  let sd=''; for(let i=2;i<19;i++) sd+=cr(blob(...v_lerp(Lf[i],sp[i],.2),8,6,i,.2,6),true)+' '; it.push(['f',sd,.7,K,1]);
  const hd=sp[20], jaw=f*14; it.push(['s',cr([hd,v_add(hd,[120,-10])])+' '+cr([v_add(hd,[0,20]),v_add(hd,[120,10+jaw])]),3,ink,'l']); let tt=''; for(let x=20;x<120;x+=16) tt+=cr([v_add(hd,[x,-6]),v_add(hd,[x+4,4])])+' '; it.push(['s',tt,1.6,ink,'i'],['d',cr(blob(hd[0]+10,hd[1]-30,9,7,3,.1,6),true),.9]);
  return it; }
defFig('gator',{A:paintFig(gatorItems(0)),B:paintFig(gatorItems(1))});
XACT.turtle=(g,c)=>{ const {o,t,x,y,dir,H}=c; figCycle(g,'turtle',['A','B'],t*.8+c.i,x,y,H*(o.ss||.05),dir); };
XACT.gator=(g,c)=>{ const {o,t,x,y,dir,H}=c; figCycle(g,'gator',['A','B'],t*.5+c.i,x,y,H*(o.ss||.06),dir); };
// an iron chain hanging into the water from a stone post, its links drawn as uneven rings
XACT.chain=(g,c)=>{ const {o,t,x,y,W,H}=c, y1=c.V(o.y1??.9)*H, n=Math.round((y1-y)/(H*.02)), r=mulberry(7);
  g.save(); g.fillStyle=rgba(COL.grey,.7); g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1,H*.003); const post=wob([[x-H*.02,y],[x+H*.02,y],[x+H*.018,y-H*.08],[x-H*.018,y-H*.08]],H*.002,3); g.fill(new Path2D(cr(post,true))); g.stroke(new Path2D(cr(post,true)));
  for(let k=0;k<n;k++){ const yy=y+k*H*.02, xx=x+Math.sin(t*.8+k*.3)*H*.004*k/n, b=blob(xx,yy,(k%2?H*.004:H*.009),(k%2?H*.011:H*.012),k,.12,8); g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1.2,H*.0035); g.stroke(new Path2D(cr(b,true))); } g.restore(); };
// officials bowing: the court tablet held up, body bent
RIG.bow=Object.assign({},RIG.stand,{head:[110,-780],tilt:.6,N:[70,-740],shN:[20,-720],shF:[110,-724],H:[0,-494],elN:[120,-600],wrN:[200,-660],elF:[150,-610],wrF:[210,-640],handN:'fist',handF:'hidden'});
defFig('bower',{stand:paintFig([...personItems(RIG.bow,{hat:'futou',tone:.06,hs:1.08,bag:130}),['f',cr([[196,-650],[236,-800],[256,-794],[214,-646]],true),.6,PAPERW,2],['s',cr([[196,-650],[236,-800],[256,-794],[214,-646],[196,-650]]),2,.9,'i']],COL.verm)});
XFIG.bower=(g,c)=>{ const b=Math.max(0,Math.sin(c.t*1.4))*.0; figSprite(g,'bower','stand',c.x,c.y,c.h,c.dir); };
// a mirror of water: a woman’s reflection shimmering
XACT.reflect=(g,c)=>{ const {o,t,x,y,H,dir}=c; g.save(); g.globalAlpha*=.35; g.translate(x,y); g.scale(1,-.85); for(let k=0;k<6;k++){ g.save(); g.beginPath(); g.rect(-H,k*H*.04,H*2,H*.04); g.clip(); g.translate(Math.sin(t*2+k)*H*.006,0); figSprite(g,'woman',o.pose||'stand',0,0,H*(o.h||.2),dir); g.restore(); } g.restore(); };

// ===== rapids, leaping fish, cormorant and egret, ox, sheep, toad rock, trackers
// rapids: a broken line of rocks across the river, white water heaped over them, spray flung up
XACT.rapids=(g,c)=>{ const {o,t,W,H,i}=c, y=c.V(o.y??.72)*H, r=mulberry(200+i), n=o.n||9, band=H*(o.band||.07);
  // rocks staggered in depth across the channel
  const rocks=[], m=Math.round(n*1.8); for(let k=0;k<m;k++) rocks.push([W*(k+.2+r()*.6)/m,y-band*.4+r()*band,H*(.01+r()*.02)]); rocks.sort((a,b)=>a[1]-b[1]);
  for(const [x,yy,s] of rocks){ const b=blob(x,yy,s*1.7,s,Math.round(x),.35,9), p=new Path2D(cr(b,true)); g.fillStyle=rgba(K,.5); g.fill(p); g.strokeStyle=rgba(K,.75); g.lineWidth=Math.max(1,H*.0025); g.stroke(p);
    // water heaped white over the upstream side, a curl breaking off it
    const ph=t*2.4+x*.03, A=s*(1.1+.5*Math.sin(ph)); g.fillStyle=rgba(P2,.92); g.beginPath(); g.moveTo(x-s*2.4,yy+s*.4); g.quadraticCurveTo(x-s*1.4,yy-A*1.4,x-s*.2,yy-A*.6); g.quadraticCurveTo(x-s*.9,yy-s*.1,x-s*2.4,yy+s*.4); g.fill();
    stroke(g,crPts([[x-s*2.4,yy+s*.4],[x-s*1.4,yy-A*1.3],[x-s*.4,yy-A*.9],[x-s*.1,yy-A*.4]],4),{w:Math.max(1,H*.0026),k:.7,h:1,e:.2,tp:1,prof:'c',seed:Math.round(x)});
    for(let j=0;j<4;j++){ const sx=x-s*(.6+j*.3)+Math.sin(ph+j)*s*.3, sy=yy-A*(1.2+j*.25)-Math.abs(Math.sin(ph*1.4+j))*s*.6; g.beginPath(); g.ellipse(sx,sy,H*.0028,H*.0022,j,0,6.283); g.fill(); } }
  // foam lines running downstream
  for(let k=0;k<7;k++){ const yy=y+band*.6+k*H*.016, rr=mulberry(k+i); let x=-W*.05; while(x<W){ const L=W*(.04+rr()*.08); stroke(g,[[x,yy+(rr()-.5)*H*.006],[x+L*.5,yy+Math.sin(t*2+x)*H*.003],[x+L,yy+(rr()-.5)*H*.006]],{w:Math.max(.8,H*.0022),k:.35+rr()*.2,h:1,e:.4,tp:1,seed:k*31+Math.round(x)}); x+=L+W*(.01+rr()*.04); } } };
// a big carp leaping, fins bristling
function carpItems(){ const ink=.88, it=[], body=wob([[-300,0],[-200,-70],[0,-110],[200,-80],[300,-20],[220,40],[0,60],[-200,40]],3,3);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.55,[150,120,80],3],['f',cr([[-200,20],[0,50],[220,30],[0,10]],true),.6,PAPERW,3],['s',cr(body,true),2.8,ink,'l']);
  let sc=''; for(let x=-160;x<200;x+=40) for(const y of [-60,-20,20]) sc+=cr([[x,y],[x+16,y+14],[x+30,y]])+' '; it.push(['k',cr(body,true)],['s',sc,1.4,ink*.6,'i',1],['K']);
  it.push(['f',cr([[-300,0],[-420,-90],[-380,0],[-430,80]],true),.6,[150,120,80],3],['s',cr([[-300,0],[-420,-90],[-380,0],[-430,80],[-300,0]]),2.4,ink,'l'],
    ['f',cr([[-60,-100],[20,-180],[120,-170],[160,-90]],true),.55,[150,120,80],3],['s',cr([[-60,-100],[20,-180],[120,-170],[160,-90]]),2.4,ink,'l'],['d',cr(blob(220,-50,10,9,4,.1,7),true),.9],['s',cr([[260,-10],[320,20],[340,50]]),1.4,ink,'l']);
  return it; }
defFig('carp',{a:paintFig(carpItems())});
XACT.carp=(g,c)=>{ const {o,t,x,y,H,dir}=c, per=o.per||3, ph=((t+c.i*.7)%per)/per; if(ph>.5) return; const u=ph/.5, yy=y-Math.sin(Math.PI*u)*H*(o.jump||.12); g.save(); g.translate(x+dir*(u-.5)*H*.2,yy); g.rotate(dir*(u-.5)*1.6); figDraw(g,'carp',0,0,H*(o.ss||.06),dir,{paint:true}); g.restore();
  if(u>.9||u<.1) ripple(g,x+dir*(u<.1?-.1:.1)*H,y,H*.04,H*.008,.5,c.i); };
// cormorant flying low, black, long neck; egret standing on one leg, wobbling
function cormItems(up){ const ink=.88, it=[], f=up?1:-1; const body=wob([[-200,0],[-60,-40],[120,-40],[260,-60],[300,-50],[140,-10],[0,20]],3,3);
  it.push(['f',cr([[0,-20],[-80,-20-f*200],[40,-20-f*240],[100,-20-f*120],[60,-20]],true),.75,COL.ink,3],['o',cr(body,true),1],['f',cr(body,true),.8,COL.ink,3],['s',cr(body,true),2.4,ink,'l'],['s',cr([[300,-50],[340,-40],[310,-36]]),2.4,ink,'i'],['f',cr([[-200,0],[-300,-20],[-300,20]],true),.8,COL.ink,2]);
  return it; }
defFig('cormorant',{up:paintFig(cormItems(1)),down:paintFig(cormItems(0))});
XACT.cormorant=(g,c)=>{ const {o,t,x,y,H,dir}=c, f=Math.sin(t*6+c.i)*.5+.5; figDraw(g,'cormorant',x,y+Math.sin(t*2)*H*.01,H*(o.ss||.06),dir,{a:'up',b:'down',u:f,paint:true}); };
function egretItems(){ const ink=.88, it=[]; it.push(['s',cr([[0,0],[10,-300]])+' '+cr([[10,-300],[60,-250],[40,-180]]),3,ink,'i']);
  const body=wob([[-140,-330],[-40,-420],[80,-440],[120,-380],[60,-320],[-60,-300]],3,4); it.push(['o',cr(body,true),1],['f',cr(body,true),.85,PAPERW,2],['s',cr(body,true),2.4,ink,'l'],['s',locks([[-120,-340],[-220,-330],[-280,-300]],5,20,3,.2),1.4,ink*.7,'l']);
  const neck=[[100,-420],[150,-500],[120,-580],[140,-640]]; it.push(['f',ribbon(neck,26,18,4),.85,PAPERW,2],['s',ribbon(neck,26,18,4),2,ink,'l'],['o',cr(blob(150,-650,26,20,5,.1,8),true),1],['s',cr(blob(150,-650,26,20,5,.1,8),true),2,ink,'l'],['s',cr([[172,-650],[260,-640]]),3,ink,'n'],['d',cr(blob(156,-656,4,4,6,.1,6),true),.9]);
  return it; }
defFig('egret',{a:paintFig(egretItems())});
XACT.egret=(g,c)=>{ const {o,t,x,y,H,dir}=c; g.save(); g.translate(x,y); g.rotate(Math.sin(t*1.7)*.08); figDraw(g,'egret',0,0,H*(o.ss||.12),dir,{paint:true}); g.restore(); ripple(g,x,y,H*.03,H*.006,.4,c.i); };
// the ox (also the Yellow Ox painted on the cliff): heavy body, hump, swept horns; ploughing ox with a man behind
function oxItems(k){ const ink=.88, it=[], C=[176,140,90], sh=k?1:0;
  // legs: short and thick, cloven hooves
  const leg=(J,tone,ink_)=>{ const w=[64,46,32,30], a=J.map((p,i)=>at(J[Math.max(0,i-1)],J[Math.min(J.length-1,i+1)],.5,w[i])), b=J.map((p,i)=>at(J[Math.max(0,i-1)],J[Math.min(J.length-1,i+1)],.5,-w[i]));
    const h=J[3]; return [['o',crShape(a,b),1],['f',crShape(a,b),tone,C,3],['s',cr(a)+' '+cr(b),2.8,ink_,'l'],['d',cr([[h[0]-30,h[1]],[h[0]+34,h[1]],[h[0]+28,h[1]-36],[h[0]-26,h[1]-36]],true),ink_],['s',cr([[h[0]+2,h[1]],[h[0]+2,h[1]-30]]),2,.9,'i']]; };
  const FL=sh?[[300,-330],[330,-190],[350,-80],[360,0]]:[[300,-330],[290,-190],[286,-80],[290,0]], FF=sh?[[260,-330],[240,-190],[226,-80],[220,0]]:[[260,-330],[280,-190],[300,-80],[318,0]];
  const HL=sh?[[-300,-340],[-330,-200],[-340,-80],[-350,0]]:[[-300,-340],[-280,-200],[-280,-80],[-270,0]], HF=sh?[[-260,-340],[-240,-200],[-230,-80],[-220,0]]:[[-260,-340],[-280,-200],[-300,-80],[-320,0]];
  it.push(...leg(FF,.7,.6),...leg(HF,.7,.6));
  const body=wob([[-380,-340],[-400,-460],[-340,-560],[-200,-590],[60,-600],[200,-660],[300,-650],[380,-560],[420,-470],[400,-380],[330,-300],[200,-280],[-100,-270],[-300,-290]],4,3);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.6,C,3],['f',cr([[-300,-300],[-100,-280],[200,-290],[330,-310],[200,-350],[-100,-340]],true),.2,K,6],['s',cr(body.slice(0,10)),3.6,ink,'l'],['s',cr(body.slice(10).concat([body[0]])),3,ink,'l']);
  it.push(['s',cr([[200,-640],[240,-520],[260,-400],[300,-330]])+' '+cr([[-260,-560],[-300,-460],[-290,-360]]),2.4,ink*.55,'l',1],['s',cr([[-100,-520],[-110,-420]])+' '+cr([[-40,-530],[-46,-420]])+' '+cr([[20,-540],[16,-430]]),1.8,ink*.4,'l',1],['s',cr([[340,-300],[360,-250],[350,-200]]),2.4,ink*.6,'l']);
  it.push(['s',cr([[-380,-460],[-430,-400],[-440,-300],[-420,-260]]),3,ink,'l'],['s',locks([[-440,-300],[-450,-250],[-440,-210]],5,30,3,.2),1.6,ink,'l']);
  // head held low, broad muzzle, dewlap, horns curving up and back
  const hd=wob([[380,-560],[470,-570],[540,-520],[580,-420],[600,-340],[560,-300],[500,-310],[460,-380],[400,-420]],3,4);
  it.push(['o',cr(hd,true),1],['f',cr(hd,true),.6,C,3],['s',cr(hd,true),3,ink,'l'],['f',cr([[540,-340],[600,-340],[590,-300],[540,-300]],true),.4,K,3],['d',cr(blob(498,-480,10,8,3,.1,7),true),.9],['s',cr([[586,-330],[598,-320]]),2,ink,'i']);
  it.push(['s',cr([[400,-420],[380,-360],[340,-320]]),2.4,ink*.7,'l'],['s',cr([[450,-560],[420,-620],[440,-670],[490,-690]])+' '+cr([[490,-560],[500,-620],[540,-650],[580,-640]]),7,ink,'n'],['f',cr([[380,-540],[350,-560],[360,-500]],true),.6,C,2]);
  it.push(...leg(FL,.6,.9),...leg(HL,.6,.9));
  return paintFig(it,C); }
defFig('ox',{A:oxItems(0),B:oxItems(1)});
XACT.ox=(g,c)=>{ const {o,t,x,y,H,dir}=c, mv=o.m&&c.u>0&&c.u<1; if(mv) figCycle(g,'ox',['A','B'],t*1.2,x,y,H*(o.h||.16),dir); else figSprite(g,'ox','A',x,y,H*(o.h||.16),dir);
  if(o.plough){ const s=H*(o.h||.16); stroke(g,[[x-dir*s*.1,y-s*.5],[x-dir*s*.7,y-s*.25],[x-dir*s*.85,y]],{w:Math.max(1.2,s*.02),k:.85,h:1,e:.8,tp:1,seed:4}); figSprite(g,'walker2','stand',x-dir*s*.95,y,s*.95,dir); } };
// sheep, white, woolly
function sheepItems(){ const ink=.85, it=[]; for(const x of [-120,-60,90,140]) it.push(['s',cr([[x,-160],[x+4,-40],[x+2,0]]),8,ink*.8,'n']);
  const body=[]; for(let k=0;k<14;k++){ const a=k/14*6.283, rr=(k%2?190:170); body.push([Math.cos(a)*rr,-190+Math.sin(a)*rr*.55]); } it.push(['o',cr(body,true),1],['f',cr(body,true),.85,PAPERW,3],['s',cr(body,true),2.4,ink,'l']);
  let cu=''; const r=mulberry(4); for(let k=0;k<14;k++) cu+=cr([[-120+r()*240,-230+r()*90],[-110+r()*240,-210+r()*90],[-120+r()*240,-200+r()*90]])+' '; it.push(['s',cu,1.4,ink*.5,'l',1]);
  const hd=wob([[170,-250],[240,-270],[290,-220],[260,-180],[200,-190]],3,5); it.push(['o',cr(hd,true),1],['f',cr(hd,true),.6,PAPERW,2],['s',cr(hd,true),2.2,ink,'l'],['s',cr([[200,-260],[180,-300],[150,-290]]),3,ink,'l'],['d',cr(blob(248,-236,5,4,6,.1,6),true),.9]);
  return it; }
defFig('sheep',{a:paintFig(sheepItems())});
XACT.sheep=(g,c)=>{ const {o,x,y,H,dir}=c; figSprite(g,'sheep','a',x,y,H*(o.ss||.06),dir); };
// toad rock: a squat rock shaped like a crouching toad, the spring pouring from its mouth
function toadRockItems(){ const ink=.85, it=[]; const R=wob([[-700,0],[-720,-200],[-560,-420],[-200,-520],[200,-520],[520,-440],[700,-280],[720,-120],[560,-40],[700,0]],10,3);
  it.push(...siteRock([[-760,-60],[-680,-260],[-520,-420],[-200,-520],[200,-520],[520,-440],[680,-300],[740,-120]],{seed:34,n:60,shrubs:3,moss:20}));
  const mouth=[[520,-300],[700,-260],[720,-200],[540,-220]]; it.push(['o',cr(mouth,true),1],['f',cr(mouth,true),.8,K,2],['s',cr([[440,-330],[560,-300],[720,-250]]),4,ink,'n']);
  for(const e of [[420,-460],[200,-540]]) it.push(['o',cr(blob(e[0],e[1],80,64,e[0],.15,9),true),1],['f',cr(blob(e[0],e[1],80,64,e[0],.15,9),true),.4,[140,138,120],3],['s',cr(blob(e[0],e[1],80,64,e[0],.15,9),true),3.4,ink,'l'],['d',cr(blob(e[0]+16,e[1]-6,20,16,e[0]+1,.1,7),true),.85]);
  let bump=''; const r=mulberry(9); for(let k=0;k<26;k++) bump+=cr(blob(-500+r()*900,-420+r()*300,14+r()*10,10+r()*6,k,.3,7),true)+' '; it.push(['s',bump,1.8,ink*.6,'l',1]);
  return it; }
defFig('site___toad',{a:paintFig(toadRockItems())});
XACT.toadrock=(g,c)=>{ const {o,t,x,y,H,dir}=c, s=H*(o.ss||.4)*.7; siteSprite(g,'__toad',x,y,s,dir); const mx=x+dir*s*.64, my=y-s*.24; waterfall(g,mx,my,y+H*.06,s*.05,t); };
// trackers hauling a boat upstream with long bamboo ropes, bent forward
RIG.haul=Object.assign({},PWALK.A,{head:[150,-760],tilt:.5,N:[110,-700],shN:[60,-680],shF:[150,-690],H:[0,-470],elN:[120,-560],wrN:[200,-600],elF:[180,-560],wrF:[240,-600],handN:'fist',handF:'fist'});
RIG.haulB=Object.assign({},RIG.haul,PWALK.C);
defFig('hauler',{A:paintFig(workerItems(RIG.haul,{scarf:1,tone:.1})),B:paintFig(workerItems(RIG.haulB,{scarf:1,tone:.1}))});
XACT.haulers=(g,c)=>{ const {o,t,x,y,H,W,dir}=c, n=o.n||4, h=H*(o.h||.12); for(let k=0;k<n;k++){ const xx=x+dir*k*h*.55, yy=y+(c.L.ground?0:0); figCycle(g,'hauler',['A','B'],t*.7+k*.5,xx,(c.L.ground?c.L.ground(xx):y),h,dir); }
  const bx=c.V(o.bx??.2)*W, by=c.V(o.by??.8)*H; stroke(g,[[x+dir*h*.1,(c.L.ground?c.L.ground(x):y)-h*.62],[lerp(x,bx,.5),lerp(y-h*.6,by-H*.1,.5)+H*.02],[bx,by-H*.1]],{w:Math.max(1,H*.0025),k:.7,h:1,e:.8,tp:1,seed:5}); };

defSite('sheer',{rock:[[-1150,-60],[-1060,-500],[-980,-860],[-820,-1040],[-500,-1100],[0,-1120],[500,-1100],[820,-1020],[980,-820],[1060,-460],[1150,-60]],rockO:{seed:91,n:140,shrubs:10},trees:[[-760,-1060,220,911,.3],[640,-1080,180,912,-.3]]});

// ===== plank walkways on the cliff, hanging coffins, a boar, a log bridge, characters cut into rock
XACT.plankway=(g,c)=>{ const {o,W,H,i}=c, x0=c.V(o.x)*W, x1=c.V(o.x1)*W, y0=c.V(o.y)*H, y1=c.V(o.y1??o.y)*H, n=Math.round(Math.abs(x1-x0)/(H*.03));
  for(let k=0;k<=n;k++){ const u=k/n, x=lerp(x0,x1,u), y=lerp(y0,y1,u); stroke(g,[[x,y],[x-H*.01,y+H*.05]],{w:Math.max(1,H*.004),k:.8,h:1,e:.8,tp:1,seed:k}); stroke(g,[[x,y],[x,y-H*.035]],{w:Math.max(.8,H*.0025),k:.8,h:1,e:.8,tp:1,seed:k+50}); }
  stroke(g,[[x0,y0],[x1,y1]],{w:Math.max(1.4,H*.006),k:.85,h:1,e:.9,tp:1,seed:3}); stroke(g,[[x0,y0-H*.035],[x1,y1-H*.035]],{w:Math.max(1,H*.003),k:.8,h:1,e:.9,tp:1,seed:4}); stroke(g,[[x0,y0-H*.018],[x1,y1-H*.018]],{w:Math.max(.8,H*.002),k:.6,h:1,e:.9,tp:1,seed:5}); };
XACT.hangcoffins=(g,c)=>{ const {o,x,y,H}=c, r=mulberry(9); for(let k=0;k<(o.n||3);k++){ const cx=x+(k-1)*H*.07+(r()-.5)*H*.02, cy=y+(r()-.5)*H*.05, w=H*.06, h=H*.018;
  const P=wob([[cx-w/2,cy],[cx+w/2,cy-h*.2],[cx+w/2+h*.3,cy-h],[cx-w/2+h*.3,cy-h*1.1]],h*.1,k); g.fillStyle=rgba(WOOD,.75); g.fill(new Path2D(cr(P.map(p=>[p[0],p[1],1]),true))); g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1,H*.0025); g.stroke(new Path2D(cr(P.map(p=>[p[0],p[1],1]),true)));
  stroke(g,[[cx-w*.3,cy],[cx-w*.34,cy+H*.03]],{w:Math.max(1,H*.003),k:.8,h:1,e:1,tp:1,seed:k}); stroke(g,[[cx+w*.3,cy-h*.1],[cx+w*.32,cy+H*.028]],{w:Math.max(1,H*.003),k:.8,h:1,e:1,tp:1,seed:k+9}); } };
// a wild boar, bristling ridge, tusks
function boarItems(k){ const ink=.88, it=[], C=[86,70,58], f=k?1:0;
  const leg=(x,dx)=>['s',cr([[x,-160],[x+dx*.4,-80],[x+dx,0]]),26,ink*.85,'n'];
  it.push(leg(150,f?40:-20),leg(-170,f?-40:20));
  const body=wob([[-300,-150],[-280,-300],[-120,-380],[80,-390],[220,-330],[330,-250],[400,-200],[360,-150],[200,-130],[-100,-120]],5,3);
  it.push(['o',cr(body,true),1],['f',cr(body,true),.7,C,3],['s',cr(body,true),3,ink,'l'],['s',locks([[-200,-320],[0,-390],[200,-350]],18,40,4,.3),2,ink,'l']);
  it.push(['s',cr([[380,-190],[420,-220],[410,-240]]),4,.95,'w'],['s',cr([[380,-190],[420,-220],[410,-240]]),1.4,ink,'i'],['d',cr(blob(310,-270,8,6,3,.1,6),true),.9],['f',cr([[230,-340],[250,-400],[280,-340]],true),.7,C,2],['f',cr([[400,-210],[430,-200],[420,-170],[396,-176]],true),.7,K,2]);
  it.push(leg(120,f?-20:40),leg(-200,f?20:-40),['s',cr([[-300,-200],[-340,-220],[-350,-190]]),2.4,ink,'l']);
  return it; }
defFig('boar',{A:paintFig(boarItems(0)),B:paintFig(boarItems(1))});
XACT.boar=(g,c)=>{ const {o,t,x,y,H,dir}=c, mv=o.m&&c.u>0&&c.u<1; figCycle(g,'boar',['A','B'],mv?t*3:0,x,y,H*(o.ss||.08),dir); };
// a footbridge of old logs across a torrent
XACT.logbridge=(g,c)=>{ const {o,W,H,t}=c, x0=c.V(o.x)*W, x1=c.V(o.x1)*W, y=c.V(o.y)*H, sag=H*.025;
  for(let k=0;k<3;k++){ const yy=y+k*H*.007, P=[[x0,yy-H*.004*k],[lerp(x0,x1,.3),yy+sag*.8],[lerp(x0,x1,.7),yy+sag*.8],[x1,yy+H*.003*k]];
    stroke(g,crPts(P,6),{w:Math.max(2,H*.011),k:.7,col:WOOD,h:1,e:.9,tp:1,seed:k+3}); stroke(g,crPts(P,6),{w:Math.max(1.4,H*.011),k:.6,h:1,e:.9,tp:1,dry:.6,seed:k+13});
    const r=mulberry(k+5); for(let j=0;j<8;j++){ const u=r(), p=v_lerp(P[1],P[2],u); stroke(g,[[p[0],p[1]-H*.004],[p[0]+H*.008,p[1]+H*.002]],{w:Math.max(.8,H*.0018),k:.6,h:1,e:.6,tp:1,seed:j}); } }
  // rope ties at each end, a knot of stones on the ledges
  for(const xx of [x0,x1]) stroke(g,[[xx-H*.01,y-H*.01],[xx+H*.01,y+H*.02]],{w:Math.max(1,H*.003),k:.85,h:1,e:1,tp:1,seed:7}); };
// characters cut into the rock face, appearing stroke by stroke as they are written
XACT.inscribe=(g,c)=>{ const {o,x,y,H,u}=c, txt=o.text||'', n=txt.length, cols=o.cols||2, per=Math.ceil(n/cols), s=H*(o.cs||.04); const shown=Math.floor(u*n+.0001);
  g.save(); g.font=`${Math.round(s)}px ${BRUSH}`; g.textAlign='center'; g.textBaseline='middle';
  for(let k=0;k<Math.min(n,shown+1);k++){ const col=Math.floor(k/per), row=k%per, a=k<shown?1:(u*n-shown); g.fillStyle=rgba(K,.75*a); g.fillText(txt[k],x-col*s*1.3,y+row*s*1.15); } g.restore(); };
// a celadon bowl of spring water, green light glinting on it
XACT.bowl=(g,c)=>{ const {o,t,x,y,H}=c, s=H*(o.ss||.08), rim=blob(x,y-s*.62,s*.9,s*.16,3,.03,14), body=[[x-s*.9,y-s*.62],[x-s*.7,y-s*.2],[x-s*.3,y],[x+s*.3,y],[x+s*.7,y-s*.2],[x+s*.9,y-s*.62]];
  g.fillStyle=rgba([140,176,150],.85); g.fill(new Path2D(cr(body,true))); g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1,s*.03); g.stroke(new Path2D(cr(body,true)));
  g.fillStyle=rgba([90,150,120],.9); g.fill(new Path2D(cr(rim,true))); g.stroke(new Path2D(cr(rim,true)));
  for(let k=0;k<4;k++){ const a=.5+.5*Math.sin(t*2+k*1.7); g.fillStyle=`rgba(230,250,236,${a*.8})`; g.beginPath(); g.ellipse(x+(k-1.5)*s*.3,y-s*.62+Math.sin(k)*s*.04,s*.08,s*.02,0,0,6.283); g.fill(); }
  const fs=[[x-s*.25,y],[x-s*.2,y+s*.12],[x+s*.2,y+s*.12],[x+s*.25,y]]; g.fillStyle=rgba([120,150,130],.85); g.fill(new Path2D(cr(fs,true))); };

// ===== for 清溪寺 · 甘泉寺 · 至喜堂 · 息壤 · 渚宮 · 荆州: nets, a fox, a bronze cauldron, millet, ruins, a woman at the qin, a target
XACT.nets=(g,c)=>{ const {o,t,x,y,H,i}=c, n=o.n||2, gy=c.L.ground?c.L.ground(x):y+H*.2; // a drying frame of two poles and a bar, nets hung from it
  const x0=x-H*.06, x1=x+(n-1)*H*.09+H*.06; stroke(g,[[x0,gy],[x0+H*.004,y-H*.01]],{w:Math.max(1.4,H*.005),k:.85,h:1,e:.9,tp:1,seed:1}); stroke(g,[[x1,gy],[x1-H*.004,y-H*.01]],{w:Math.max(1.4,H*.005),k:.85,h:1,e:.9,tp:1,seed:2}); stroke(g,[[x0-H*.02,y],[x1+H*.02,y-H*.004]],{w:Math.max(1.4,H*.005),k:.85,h:1,e:.9,tp:1,seed:3});
  for(let k=0;k<n;k++){ const cx=x+k*H*.09, s=H*(o.ss||.08), sw=Math.sin(t*1.2+k)*s*.04;
  stroke(g,[[cx-s*.5,y],[cx+s*.5,y]],{w:Math.max(1.2,H*.004),k:.8,h:1,e:1,tp:1,seed:k}); const bot=[cx+sw,y+s*1.2];
  for(let j=0;j<=6;j++){ const tx=cx-s*.5+s*j/6; stroke(g,[[tx,y],[lerp(tx,bot[0],.6),y+s*.8],[bot[0],bot[1]]],{w:Math.max(.6,H*.0012),k:.55,h:1,e:1,tp:1,seed:j+k*9}); }
  for(let j=1;j<5;j++){ const u=j/5, P=[]; for(let m=0;m<=6;m++){ const tx=cx-s*.5+s*m/6; P.push([lerp(tx,bot[0],u*.8),y+s*1.2*u*(1-Math.abs(m-3)/12)]); } stroke(g,P,{w:Math.max(.6,H*.0012),k:.5,h:1,e:1,tp:1,seed:j+k*7}); }
  g.fillStyle=rgba(K,.8); g.beginPath(); g.ellipse(bot[0],bot[1],s*.04,s*.05,0,0,6.283); g.fill(); } };
function foxItems(k){ const ink=.88, it=[], C=[196,120,60], f=k?1:0;
  const leg=(x,dx,a)=>['s',cr([[x,-110],[x+dx*.5,-50],[x+dx,0]]),9,ink*a,'n'];
  it.push(leg(110,f?30:-10,.6),leg(-120,f?-30:10,.6));
  const body=wob([[-170,-110],[-150,-200],[0,-230],[140,-210],[190,-150],[140,-100],[0,-90]],3,3); it.push(['o',cr(body,true),1],['f',cr(body,true),.6,C,3],['s',cr(body,true),2.4,ink,'l']);
  const tail=[[-160,-170],[-260,-200],[-360,-160],[-400,-110]]; it.push(['f',ribbon(tail,60,30,5),.6,C,3],['s',ribbon(tail,60,30,5),2,ink,'l'],['f',ribbon([[-370,-140],[-400,-110]],30,10,3),.8,PAPERW,2]);
  const hd=wob([[170,-200],[230,-250],[320,-220],[300,-190],[220,-160]],3,4); it.push(['o',cr(hd,true),1],['f',cr(hd,true),.6,C,3],['s',cr(hd,true),2.2,ink,'l'],['s',cr([[200,-230],[200,-290],[230,-250]])+' '+cr([[230,-240],[250,-290],[262,-236]]),2.4,ink,'l'],['d',cr(blob(262,-222,5,4,3,.1,6),true),.9]);
  it.push(leg(90,f?-10:30,.9),leg(-150,f?10:-30,.9));
  return it; }
defFig('fox',{A:paintFig(foxItems(0)),B:paintFig(foxItems(1))});
XACT.fox=(g,c)=>{ const {o,t,x,y,H,dir}=c, mv=o.m&&c.u>0&&c.u<1; figCycle(g,'fox',['A','B'],mv?t*3:0,x,y,H*(o.ss||.06),dir); };
// a great bronze tripod cauldron over fire, steam rolling off it
function dingItems(){ const ink=.85, it=[]; for(const x of [-200,0,200]) it.push(['s',cr([[x*.9,-300],[x,-120],[x*1.1,0]]),20,ink,'n']);
  const bowl=wob([[-320,-560],[-300,-420],[-220,-320],[0,-290],[220,-320],[300,-420],[320,-560]],4,3); it.push(['o',cr(bowl,true),1],['f',cr(bowl,true),.62,BRONZE,3],['s',cr(bowl,true),3.4,ink,'l']);
  let pat=''; for(let x=-260;x<260;x+=60) pat+=cr([[x,-500],[x+20,-470],[x+40,-500],[x+30,-520]])+' '; it.push(['s',pat,1.8,ink*.6,'l',1],['s',cr([[-320,-560],[0,-580],[320,-560]]),4,ink,'n'],['s',cr([[-220,-560],[-240,-660],[-160,-660],[-170,-570]])+' '+cr([[220,-560],[240,-660],[160,-660],[170,-570]]),6,ink,'n']);
  return it; }
defFig('ding',{a:paintFig(dingItems())});
XACT.ding=(g,c)=>{ const {o,t,x,y,H}=c, s=H*(o.ss||.2); cookPot(g,x,y,s*.001,t); for(let k=0;k<7;k++){ const fx=x+(k-3)*s*.1, ph=t*7+k, hgt=s*(.2+.08*Math.sin(ph)); stroke(g,[[fx,y-s*.02],[fx+Math.sin(ph)*s*.03,y-hgt*.6],[fx+Math.sin(ph*1.3)*s*.05,y-hgt]],{w:s*.07,k:.6,col:ZHU,h:1,e:.05,tp:1,prof:'l',seed:k}); }
  figDraw(g,'ding',x,y,s,1,{paint:true}); smoke(g,x,y-s*.6,H*.4,t); };
// millet and grain growing over old foundations: drooping heads on thin stalks
XACT.millet=(g,c)=>{ const {o,t,W,H,i}=c, n=o.n||50, r=mulberry(140+i), y0=c.V(o.y??.9)*H; for(let k=0;k<n;k++){ const x=W*(c.V(o.x0??0)+(c.V(o.x1??1)-c.V(o.x0??0))*r()), y=y0+r()*H*.05, L=H*(o.hh||.12)*(.7+r()*.5), sw=Math.sin(t*1.2+k*.7)*H*.008;
  const tip=[x+sw+H*.01,y-L]; stroke(g,[[x,y],[x+sw*.4,y-L*.6],tip],{w:Math.max(.8,H*.0025),k:.55,col:[120,110,60],h:1,e:.3,tp:1,seed:k});
  stroke(g,[tip,[tip[0]+H*.02,tip[1]+H*.01],[tip[0]+H*.03,tip[1]+H*.03]],{w:Math.max(2,H*.008),k:.6,col:[176,150,80],h:1,e:.1,tp:1,prof:'l',seed:k+99}); } };
// ruins: a cracked terrace, stumps of columns, fallen tiles, weeds
UNIT.ruin=o=>{ const ink=.85, it=[...terraceItems(-500,500,-120,120)]; const r=mulberry(o.seed||3);
  for(let k=0;k<5;k++){ const x=-400+k*200, h=40+r()*160; it.push(['o',poly([[x-16,-120],[x+16,-120],[x+14,-120-h],[x-14,-120-h+12]]),1],['f',poly([[x-16,-120],[x+16,-120],[x+14,-120-h],[x-14,-120-h+12]]),.5,COL.verm,2],['s',cr([[x-16,-120],[x-14,-120-h+12],[x+14,-120-h],[x+16,-120]]),2.4,ink,'i']); }
  let tl=''; for(let k=0;k<12;k++){ const x=-460+r()*920; tl+=cr([[x,-124],[x+30,-130+r()*10]])+' '; } it.push(['s',tl,3,ink*.6,'l'],['s',locks([[-460,-120],[-300,-160],[-100,-130]],10,40,4,.4)+' '+locks([[100,-120],[300,-170],[460,-130]],10,40,5,.4),1.4,ink*.5,'l']);
  return it; };
defSite('chugong',{rock:[[-1100,-60],[-700,-120],[-300,-140],[300,-150],[700,-120],[1100,-60]],rockO:{seed:42,n:20,moss:30,shrubs:10},units:[{t:'ruin',x:-300,y:-140,s:.5,o:{seed:3}},{t:'ruin',x:420,y:-146,s:.4,z:-20,o:{seed:5}},{t:'shrine',x:0,y:-150,s:.3,z:-40}]});
// Qingxi temple: a gate by a stream, a stone bridge, halls up the bank among trees
defSite('qingxi',{rock:[[-1100,-60],[-800,-180],[-500,-260],[-200,-300],[300,-320],[700,-280],[1000,-140],[1150,-50]],rockO:{seed:38},
  terr:[[-260,500,-300,70]],stairs:[[[-560,-200],[-260,-304],46]],walls:[[[-260,-300],[100,-302],[500,-308]]],trees:[[-700,-170,220,381,.2],[620,-300,200,382,-.3]],
  units:[{t:'gate',x:-100,y:-302,s:.3,z:20},{t:'hall',x:260,y:-310,s:.34,z:-30,o:{roof:'gable'}}]});
// Ganquan temple: a small shrine above the dry spring and its empty stone basin, bamboo all round
UNIT.basin=o=>{ const ink=.85, rim=wob([[-200,-40],[-180,-90],[180,-90],[200,-40],[160,0],[-160,0]],4,3); return [['o',cr(rim,true),1],['f',cr(rim,true),.45,COL.grey,3],['s',cr(rim,true),3,ink,'l'],['f',cr([[-150,-80],[150,-80],[130,-50],[-130,-50]],true),.5,K,4],['s',cr([[-120,-60],[-60,-64]])+' '+cr([[40,-66],[110,-60]]),1.6,ink*.5,'i',1]]; };
defSite('ganquan',{rock:[[-1000,-60],[-700,-160],[-400,-220],[0,-240],[400,-230],[700,-160],[1000,-60]],rockO:{seed:39,n:30},
  units:[{t:'shrine',x:120,y:-240,s:.4},{t:'basin',x:-300,y:-212,s:.7,z:30}],trees:[[620,-200,200,391,-.2]]});
// Ouyang Xiu’s Zhixi hall: a walled yard, the hall, an old nan tree and a withered orange
defSite('zhixi',{rock:[[-1000,-60],[-600,-120],[-200,-150],[300,-160],[700,-130],[1000,-60]],rockO:{seed:40,n:20},
  walls:[[[-700,-120],[-300,-142],[100,-150],[600,-150]]],trees:[[-500,-150,320,401,.2,-20]],units:[{t:'hall',x:150,y:-158,s:.4,z:-30,o:{roof:'gable'}},{t:'gate',x:-180,y:-146,s:.26}]});
// a woman playing the qin behind a green window
defFig('wqin',{a:paintFig(sitterItems(RIG.sitQin,{woman:1,young:1,hs:.98,front:QIN}),[214,170,176])});
XFIG.wqin=(g,c)=>figSprite(g,'wqin','a',c.x,c.y,c.h*1.45,c.dir);
// a target: a mound of earth with a cloth target pinned to it, arrows in it
XACT.target=(g,c)=>{ const {o,t,x,y,H}=c, s=H*(o.ss||.1); const m=blob(x,y-s*.3,s*1.4,s*.6,3,.12,12); g.fillStyle=rgba([150,120,80],.6); g.fill(new Path2D(cr(m,true))); stroke(g,crPts(m.slice(6),3),{w:Math.max(1,H*.003),k:.7,h:1,e:.5,tp:1,seed:3});
  for(const [rr,col] of [[.5,PAPERW],[.36,ZHU],[.22,PAPERW],[.1,ZHU]]){ const b=blob(x,y-s*.55,s*rr,s*rr*1.05,Math.round(rr*100),.05,12); g.fillStyle=rgba(col,.9); g.fill(new Path2D(cr(b,true))); g.strokeStyle=rgba(K,.6); g.lineWidth=1; g.stroke(new Path2D(cr(b,true))); }
  for(let k=0;k<3;k++){ const ax=x+(k-1)*s*.12, ay=y-s*.55+(k-1)*s*.08; stroke(g,[[ax,ay],[ax-s*.5,ay-s*.12]],{w:Math.max(.8,H*.002),k:.85,h:1,e:1,tp:1,seed:k}); } };

// ===== for the Jingzhou poems and the road north
// wild goose: long neck, heavy body, wings beating; standing goose too
function gooseItems(k){ const ink=.88, it=[], f=k?1:-1, C=[150,130,104];
  it.push(['f',cr([[20,-20],[-60,-20-f*200],[60,-20-f*230],[120,-20-f*110],[80,-20]],true),.6,C,3],['s',cr([[20,-20],[-60,-20-f*200],[60,-20-f*230],[120,-20-f*110]]),1.8,ink*.7,'l']);
  const body=wob([[-220,0],[-100,-50],[100,-50],[200,-30],[160,10],[0,30],[-160,20]],3,3); it.push(['o',cr(body,true),1],['f',cr(body,true),.6,C,3],['f',cr([[-120,10],[0,26],[150,6],[0,0]],true),.6,PAPERW,3],['s',cr(body,true),2.4,ink,'l']);
  const neck=[[180,-30],[260,-50],[330,-60]]; it.push(['f',ribbon(neck,30,22,4),.7,COL.ink,3],['s',ribbon(neck,30,22,4),1.8,ink,'l'],['f',cr(blob(345,-62,22,16,3,.1,8),true),.7,COL.ink,2],['s',cr([[362,-60],[400,-54]]),3,ink,'n'],['f',cr([[-220,0],[-300,-20],[-290,20]],true),.6,COL.ink,2]);
  it.push(['f',cr([[0,-30],[-80,-30-f*230],[40,-30-f*270],[110,-30-f*120],[80,-30]],true),.7,C,3],['s',cr([[0,-30],[-80,-30-f*230],[40,-30-f*270],[110,-30-f*120],[80,-30]]),2.2,ink,'l']);
  let fe=''; for(let j=0;j<5;j++){ const a=v_lerp([-80,-30-f*230],[40,-30-f*270],j/4); fe+=cr([v_lerp([40,-30],a,.5),a])+' '; } it.push(['s',fe,1.2,ink*.6,'i',1]);
  return it; }
defFig('goose',{up:paintFig(gooseItems(1)),down:paintFig(gooseItems(0))});
XACT.geese=(g,c)=>{ const {o,t,x,y,H,dir}=c, n=o.n||5, s=H*(o.ss||.05); for(let k=0;k<n;k++){ const row=Math.ceil(k/2), sd=k%2?1:-1, xx=x-dir*row*s*1.6, yy=y+sd*row*s*.7, f=Math.sin(t*4+k*.6)*.5+.5; figDraw(g,'goose',xx,yy,s,dir,{a:'up',b:'down',u:f,paint:true}); } };
// a wounded goose held in a friend’s hands: drawn standing, one wing trailing
function gooseStandItems(){ const ink=.88, it=[], C=[150,130,104]; it.push(['s',cr([[0,0],[0,-120]])+' '+cr([[40,0],[30,-120]]),5,ink,'n']);
  const body=wob([[-200,-200],[-120,-280],[60,-290],[150,-230],[120,-150],[-80,-120]],3,3); it.push(['o',cr(body,true),1],['f',cr(body,true),.62,C,3],['s',cr(body,true),2.4,ink,'l'],['f',cr([[-60,-140],[-260,-60],[-300,-30],[-80,-120]],true),.6,C,3],['s',cr([[-60,-140],[-260,-60],[-300,-30]]),2,ink,'l']);
  const neck=[[120,-260],[160,-380],[150,-480]]; it.push(['f',ribbon(neck,40,26,4),.7,COL.ink,3],['s',ribbon(neck,40,26,4),2,ink,'l'],['f',cr(blob(160,-500,30,22,4,.1,8),true),.7,COL.ink,2],['s',cr([[184,-500],[240,-494]]),3,ink,'n']);
  return it; }
defFig('goosestand',{a:paintFig(gooseStandItems())});
XACT.goosestand=(g,c)=>{ const {o,x,y,H,dir}=c; figDraw(g,'goosestand',x,y,H*(o.ss||.08),dir,{paint:true}); };
// shrimp, flicking in the shallows
XACT.shrimp=(g,c)=>{ const {o,t,W,H,i}=c, n=o.n||8, r=mulberry(150+i), y0=c.V(o.y??.8)*H, y1=c.V(o.y1??.95)*H; for(let k=0;k<n;k++){ const x=((r()+t*.01*(r()-.5))%1+1)%1*W, y=lerp(y0,y1,r()), s=H*.012*(.7+r()*.6), d=r()<.5?1:-1, fl=Math.sin(t*6+k)*.3;
  const P=[]; for(let j=0;j<=6;j++){ const a=j/6*2.2+fl*(j/6); P.push([x+d*Math.cos(a)*s*1.6,y-Math.sin(a)*s]); } stroke(g,P,{w:Math.max(1,s*.5),k:.55,h:1,e:.3,tp:1,seed:k}); stroke(g,[P[0],[P[0][0]+d*s*2.6,P[0][1]-s*.8]],{w:.8,k:.4,h:1,e:1,tp:1,seed:k+40}); stroke(g,[P[0],[P[0][0]+d*s*2.4,P[0][1]-s*.3]],{w:.8,k:.4,h:1,e:1,tp:1,seed:k+60}); } };
// frogs on stones by the stream
XACT.frogs=(g,c)=>{ const {o,t,x,y,W,H,i}=c, n=o.n||3, r=mulberry(160+i); for(let k=0;k<n;k++){ const fx=x+(k-1)*W*.08+(r()-.5)*W*.03, fy=y+(r()-.5)*H*.02, s=H*.02, hop=Math.max(0,Math.sin(t*1.5+k*2))>.95?s*.6:0;
  const b=blob(fx,fy-s*.5-hop,s*1.2,s*.7,k,.1,10); g.fillStyle=rgba([110,130,80],.75); g.fill(new Path2D(cr(b,true))); g.strokeStyle=rgba(K,.75); g.lineWidth=Math.max(1,H*.002); g.stroke(new Path2D(cr(b,true)));
  g.fillStyle=rgba(K,.9); g.beginPath(); g.ellipse(fx+s*.6,fy-s*1.05-hop,s*.16,s*.16,0,0,6.283); g.fill(); stroke(g,[[fx-s,fy-hop],[fx-s*1.6,fy+s*.2-hop],[fx-s*.6,fy+s*.3-hop]],{w:Math.max(1,H*.003),k:.7,h:1,e:.8,tp:1,seed:k}); } };
// firecrackers: lengths of green bamboo burning and bursting on a fire, sparks and smoke
XACT.firecrackers=(g,c)=>{ const {o,t,x,y,H}=c, s=H*(o.ss||.06); const gl=g.createRadialGradient(x,y-s*.3,0,x,y-s*.3,s*3); gl.addColorStop(0,`rgba(244,170,90,${.5+.1*Math.sin(t*6)})`); gl.addColorStop(1,'rgba(244,170,90,0)'); g.fillStyle=gl; g.fillRect(x-s*3,y-s*3.3,s*6,s*6);
  for(let k=0;k<7;k++){ const ph=t*6+k*1.3, fx=x+(k-3)*s*.22, hh=s*(.8+.35*Math.sin(ph)); stroke(g,[[fx-s*.06,y],[fx+Math.sin(ph)*s*.12,y-hh*.6],[fx+Math.sin(ph*1.3)*s*.2,y-hh]],{w:s*.36,k:.7,col:ZHU,h:1,e:.05,tp:1,prof:'l',seed:k}); stroke(g,[[fx,y],[fx+Math.sin(ph)*s*.08,y-hh*.5]],{w:s*.16,k:.7,col:[250,214,130],h:1,e:.05,tp:1,prof:'l',seed:k+20}); }
  for(let k=0;k<4;k++){ const sx=x+(k-1.5)*s*.5, sy=y-s*.2; stroke(g,[[sx-s*.6,sy],[sx+s*.6,sy-s*.1]],{w:s*.16,k:.75,col:[90,120,80],h:1,e:.9,tp:1,seed:k+9}); }
  const b=(t*2.3)%1; if(b<.3){ const bx=x+Math.sin(t*7)*s*.6, by=y-s*.6; g.strokeStyle=`rgba(244,200,120,${1-b/.3})`; g.lineWidth=Math.max(1,H*.003); for(let k=0;k<10;k++){ const a=k*.628+t, r1=s*(.2+b*2), r2=s*(.4+b*3); g.beginPath(); g.moveTo(bx+Math.cos(a)*r1,by+Math.sin(a)*r1); g.lineTo(bx+Math.cos(a)*r2,by+Math.sin(a)*r2); g.stroke(); } } smoke(g,x,y-s*.4,H*.3,t); };
// children in exorcist masks, dancing
function maskKid(P){ const it=kidItems(P,{}); const hc=v_add(P.head,[0,0]), m=wob([[hc[0]+20,hc[1]-140],[hc[0]+150,hc[1]-110],[hc[0]+170,hc[1]+40],[hc[0]+120,hc[1]+140],[hc[0]+20,hc[1]+150],[hc[0]-40,hc[1]+10]],6,4);
  it.push(['o',cr(m,true),1],['f',cr(m,true),.8,COL.verm,2],['s',cr(m,true),3,.9,'l'],['d',cr(blob(hc[0]+90,hc[1]-30,20,14,3,.1,7),true),.9],['f',cr([[hc[0]+60,hc[1]+60],[hc[0]+150,hc[1]+50],[hc[0]+120,hc[1]+100]],true),.9,PAPERW,1],['s',cr([[hc[0]+30,hc[1]-130],[hc[0]-20,hc[1]-220],[hc[0]+40,hc[1]-250]])+' '+cr([[hc[0]+130,hc[1]-110],[hc[0]+180,hc[1]-200],[hc[0]+130,hc[1]-240]]),5,.9,'n']); return it; }
defFig('nuo',{A:paintFig(maskKid(RIG.kidRunA),COL.verm),B:paintFig(maskKid(RIG.kidWave),COL.verm)});
XFIG.nuo=(g,c)=>{ figCycle(g,'nuo',['A','B'],c.t*1.6+c.o.x*3,c.x,c.y-Math.abs(Math.sin(c.t*3))*c.h*.05,c.h,c.dir); };
// a market stall under an awning: baskets, a hung deer, the seller
function stallItems(){ const ink=.85, it=[]; it.push(['s',cr([[-300,0],[-300,-420]])+' '+cr([[300,0],[300,-420]]),8,ink,'n']);
  const aw=wob([[-380,-420],[0,-470],[380,-420],[340,-380],[0,-400],[-340,-380]],4,3); it.push(['o',cr(aw,true),1],['f',cr(aw,true),.5,COL.straw,3],['s',cr(aw,true),2.6,ink,'l']);
  const tb=wob([[-280,-200,1],[280,-200,1],[280,-160,1],[-280,-160,1]],3,4); it.push(['f',cr(tb,true),.55,WOOD,2],['s',cr(tb.concat([tb[0]])),2.4,ink,'i'],['s',cr([[-250,-160],[-250,0]])+' '+cr([[250,-160],[250,0]]),5,ink,'n']);
  for(const x of [-180,0,170]) it.push(...basketLoad([x,-250],0).map(z=>z[0]==='s'&&z[1].includes('C')?z:z));
  return it; }
defFig('stall',{a:paintFig(xf(stallItems(),1,0,0))});
XACT.stall=(g,c)=>{ const {o,x,y,H,dir}=c; figSprite(g,'stall','a',x,y,H*(o.ss||.16),dir); };
// constellations: the Winnowing Basket and the Northern Dipper drawn in faint lines between bright stars
XACT.constel=(g,c)=>{ const {o,t,W,H}=c; const DIP=[[.58,.14],[.62,.12],[.66,.13],[.7,.15],[.73,.22],[.79,.24],[.8,.17]], JI=[[.2,.36],[.25,.33],[.27,.4],[.22,.43]];
  for(const S_ of [DIP,JI]){ const P=S_.map(p=>[p[0]*W,p[1]*H]); g.strokeStyle=`rgba(240,236,220,${.25+.15*Math.sin(t)})`; g.lineWidth=1; g.beginPath(); P.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); if(S_===JI) g.closePath(); g.stroke();
    for(const p of P){ const a=.7+.3*Math.sin(t*2+p[0]); g.fillStyle=`rgba(252,248,232,${a})`; g.beginPath(); g.ellipse(p[0],p[1],H*.005,H*.005,0,0,6.283); g.fill(); const gl=g.createRadialGradient(p[0],p[1],0,p[0],p[1],H*.02); gl.addColorStop(0,'rgba(252,248,232,.35)'); gl.addColorStop(1,'rgba(252,248,232,0)'); g.fillStyle=gl; g.fillRect(p[0]-H*.02,p[1]-H*.02,H*.04,H*.04); } } };
// a lotus pond: round pads, a few buds and flowers
XACT.lotus=(g,c)=>{ const {o,t,W,H,i}=c, n=o.n||16, r=mulberry(170+i), y0=c.V(o.y??.8)*H; for(let k=0;k<n;k++){ const x=W*(c.V(o.x0??0)+(c.V(o.x1??1)-c.V(o.x0??0))*r()), y=y0+r()*H*.14, s=H*(.02+r()*.025)*(1+(y-y0)/(H*.14));
  const b=blob(x,y,s*1.4,s*.45,k,.2,14); b.splice(3,1,[x,y],[x+s*.2,y+s*.36]); g.fillStyle=rgba([90,130,96],.55+r()*.15); g.fill(new Path2D(cr(b,true))); g.strokeStyle=rgba(K,.55); g.lineWidth=1; g.stroke(new Path2D(cr(b,true))); for(let j=0;j<5;j++){ const a=j*1.2+.3; stroke(g,[[x,y],[x+Math.cos(a)*s*1.1,y+Math.sin(a)*s*.35]],{w:.7,k:.3,h:1,e:1,tp:1,seed:k*5+j}); }
  if(r()<.3){ const fx=x+s*.3, fy=y-s*1.6; stroke(g,[[fx,y],[fx,fy]],{w:1.2,k:.6,col:[90,110,80],h:1,e:1,tp:1,seed:k+7}); for(let j=0;j<5;j++){ const a=-1.57+(j-2)*.4; g.fillStyle=rgba([226,160,170],.75); g.beginPath(); g.moveTo(fx,fy); g.quadraticCurveTo(fx+Math.cos(a-.3)*s*.6,fy+Math.sin(a-.3)*s*.6,fx+Math.cos(a)*s*.9,fy+Math.sin(a)*s*.9); g.quadraticCurveTo(fx+Math.cos(a+.3)*s*.6,fy+Math.sin(a+.3)*s*.6,fx,fy); g.fill(); } } } };
// terraced paddies, water glinting in each step
XACT.paddies=(g,c)=>{ const {o,t,W,H,i}=c, y0=c.V(o.y??.6)*H, rows=o.rows||6; for(let k=0;k<rows;k++){ const y=y0+k*H*(.05+k*.006), r=mulberry(180+k+i), P=[]; for(let j=0;j<=10;j++) P.push([W*j/10,y+(r()-.5)*H*.015]);
  g.fillStyle=`rgba(200,214,206,${.35+.1*Math.sin(t*.8+k)})`; g.beginPath(); P.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.lineTo(W,y+H*.04); g.lineTo(0,y+H*.04); g.closePath(); g.fill(); stroke(g,P,{w:Math.max(1,H*.003),k:.6,h:1,e:.6,tp:1,dry:.3,seed:k});
  for(let j=0;j<14;j++){ const x=W*r(), yy=y+H*(.01+r()*.025); stroke(g,[[x,yy],[x+H*.004,yy-H*.02]],{w:1,k:.5,col:[80,120,80],h:1,e:.5,tp:1,seed:j}); } } };
// the city corner with a red-railed tower over the wall
defSite('citytower',{terr:[[-900,300,-320,320]],walls:[],units:[{t:'tower',x:-200,y:-322,s:.42,o:{rail:1}},{t:'pav',x:200,y:-330,s:.22,z:-20}],rock:null});
// a diviner: an old man seated by a stand with tortoise shell and slips
XFIG.diviner=(g,c)=>{ const {x,y,h,dir,t}=c; figSprite(g,'sit2','lap',x,y,h*1.45,dir); figDraw(g,'turtle',x+dir*h*.42,y,h*.18,dir,{a:'A',paint:true}); };
// a big fish on a carved platter
XACT.platter=(g,c)=>{ const {o,x,y,H}=c, s=H*(o.ss||.14); const pl=blob(x,y,s*1.4,s*.3,3,.04,14); g.fillStyle=rgba(COL.verm,.6); g.fill(new Path2D(cr(pl,true))); g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1,H*.003); g.stroke(new Path2D(cr(pl,true))); figDraw(g,'carp',x,y-s*.12,s*.7,1,{paint:true}); };

// ===== for the Xiangyang poems and the New Canal
// a young lord with a leather hawking sleeve, the hawk on his fist
RIG.falconer=Object.assign({},RIG.stand,{elN:[40,-640],wrN:[150,-720],handN:'fist',elF:[96,-636],wrF:[110,-580],handF:'hidden'});
defFig('falconer',{stand:paintFig([...personItems(RIG.falconer,{hat:'futou',tone:.06,hs:1.08,bag:120}),['f',ribbon([[40,-640],[100,-690],[150,-720]],70,60,4),.7,SIEN,3],['s',ribbon([[40,-640],[100,-690],[150,-720]],70,60,4),2.4,.9,'l'],...xf(hawkItems(0).map(x=>x),.22,150,-760)],COL.teal)});
XFIG.falconer=(g,c)=>figSprite(g,'falconer','stand',c.x,c.y,c.h,c.dir);
// cock pheasant: long barred tail, red face, iridescent neck
function pheasantItems(k){ const ink=.88, it=[], f=k?1:0, C=[176,110,60];
  const tail=[[-120,-120],[-360,-140-f*60],[-620,-120-f*120]]; it.push(['f',ribbon(tail,60,10,5),.6,C,3],['s',ribbon(tail,60,10,5),2,ink,'l']); let bars=''; const tp=crPts(tail,6); for(let j=2;j<tp.length-1;j+=2){ const n=v_side(tp[j-1],tp[j+1]); bars+=cr([v_add(tp[j],v_mul(n,22)),v_add(tp[j],v_mul(n,-22))])+' '; } it.push(['s',bars,1.4,ink*.7,'i']);
  const body=wob([[-140,-120],[-60,-200],[80,-210],[160,-160],[140,-90],[0,-70],[-120,-80]],3,3); it.push(['o',cr(body,true),1],['f',cr(body,true),.6,C,3],['s',cr(body,true),2.4,ink,'l']);
  const wing=f?[[-40,-180],[-160,-360],[0,-380],[100,-200]]:[[-60,-170],[60,-190],[100,-140],[-20,-120]]; it.push(['f',cr(wing,true),.6,[150,120,80],3],['s',cr(wing,true),2,ink,'l']);
  const neck=[[140,-170],[190,-250],[200,-310]]; it.push(['f',ribbon(neck,44,30,4),.75,COL.teal,3],['s',ribbon(neck,44,30,4),2,ink,'l'],['f',cr(blob(214,-320,26,20,5,.1,8),true),.8,COL.teal,2],['f',cr(blob(222,-322,12,10,6,.1,7),true),.9,ZHU,1],['s',cr([[236,-318],[262,-312]]),2.6,ink,'n'],['f',ribbon([[160,-230],[200,-226]],10,10,2),.9,PAPERW,1]);
  it.push(['s',cr([[20,-70],[30,0],[60,10]])+' '+cr([[60,-70],[80,0],[110,6]]),3,ink,'i']);
  return it; }
defFig('pheasant',{A:paintFig(pheasantItems(0)),B:paintFig(pheasantItems(1))});
XACT.pheasants=(g,c)=>{ const {o,t,x,y,H}=c, s=H*(o.ss||.08), f=o.fight?Math.abs(Math.sin(t*3)):0;
  if(o.fight){ figDraw(g,'pheasant',x-s*.5,y-f*s*.4,s,1,{a:'A',b:'B',u:f,paint:true}); figDraw(g,'pheasant',x+s*.5,y-(1-f)*s*.4,s,-1,{a:'A',b:'B',u:1-f,paint:true});
    for(let k=0;k<5;k++){ const ph=(t*.5+k*.2)%1, fx=x+(k-2)*s*.3, fy=y-s*.8+ph*s*1.2; g.save(); g.translate(fx+Math.sin(t+k)*s*.2,fy); g.rotate(t+k); g.fillStyle=rgba(k%2?ZHU:COL.teal,.7*(1-ph)); g.beginPath(); g.ellipse(0,0,s*.08,s*.025,0,0,6.283); g.fill(); g.restore(); } }
  else figDraw(g,'pheasant',x,y,s,o.dir||1,{a:'A',paint:true}); };
// a hen and a pig, for the grave offerings and farm yards
function henItems(){ const ink=.88, it=[], C=[196,150,90]; const b=wob([[-120,-60],[-80,-150],[60,-160],[120,-100],[80,-30],[-60,-20]],3,3);
  it.push(['s',cr([[0,-30],[0,0]])+' '+cr([[40,-30],[50,0]]),3,ink,'i'],['f',cr([[-120,-80],[-200,-200],[-150,-90]],true),.6,C,2],['o',cr(b,true),1],['f',cr(b,true),.6,C,3],['s',cr(b,true),2.4,ink,'l'],['f',cr(blob(110,-170,30,26,4,.1,8),true),.6,C,2],['f',cr([[100,-196],[120,-216],[130,-196]],true),.9,ZHU,1],['s',cr([[138,-170],[160,-164]]),2.4,ink,'n'],['d',cr(blob(118,-176,4,4,6,.1,6),true),.9]); return it; }
defFig('hen',{a:paintFig(henItems())});
function pigItems(){ const ink=.88, it=[], C=[110,96,90]; for(const x of [-120,-80,90,130]) it.push(['s',cr([[x,-100],[x,0]]),16,ink*.8,'n']);
  const b=wob([[-200,-100],[-180,-230],[0,-270],[180,-230],[230,-150],[200,-90],[0,-70]],3,3); it.push(['o',cr(b,true),1],['f',cr(b,true),.62,C,3],['s',cr(b,true),2.6,ink,'l'],['f',cr([[220,-180],[280,-170],[280,-130],[220,-120]],true),.6,C,2],['s',cr([[220,-180],[280,-170],[280,-130],[220,-120]]),2.2,ink,'l'],['f',cr([[150,-250],[170,-300],[190,-240]],true),.6,C,2],['s',cr([[-200,-160],[-240,-170],[-230,-140]]),2,ink,'l']); return it; }
defFig('pig',{a:paintFig(pigItems())});
XACT.hen=(g,c)=>{ const {o,t,x,y,H,dir}=c; g.save(); g.translate(x,y); g.rotate(Math.sin(t*3+c.i)*.06); figDraw(g,'hen',0,0,H*(o.ss||.05),dir,{paint:true}); g.restore(); };
XACT.pig=(g,c)=>{ const {o,x,y,H,dir}=c; figSprite(g,'pig','a',x,y,H*(o.ss||.06),dir); };
// a well curb of stone, the rim scored by ropes
XACT.well=(g,c)=>{ const {o,x,y,H}=c, s=H*(o.ss||.06); const f=wob([[x-s,y],[x-s,y-s*.7],[x+s,y-s*.7],[x+s,y]],s*.03,3), top=blob(x,y-s*.7,s,s*.22,4,.05,14), hole=blob(x,y-s*.7,s*.7,s*.13,5,.06,12);
  g.fillStyle=rgba(COL.grey,.6); g.fill(new Path2D(cr(f,true))); g.strokeStyle=rgba(K,.8); g.lineWidth=Math.max(1,H*.003); g.stroke(new Path2D(cr(f,true))); g.fillStyle=rgba(COL.grey,.4); g.fill(new Path2D(cr(top,true))); g.stroke(new Path2D(cr(top,true))); g.fillStyle=rgba(K,.75); g.fill(new Path2D(cr(hole,true)));
  for(let k=0;k<5;k++){ const xx=x-s*.6+k*s*.3; stroke(g,[[xx,y-s*.72],[xx+s*.02,y-s*.5]],{w:Math.max(1,H*.0025),k:.6,h:1,e:.8,tp:1,seed:k}); } };
// a canal: straight banks with stone facing, water flowing along it, a sluice gate with its plank
XACT.canal=(g,c)=>{ const {o,t,W,H,i}=c, y0=c.V(o.y??.7)*H, w=H*(o.w||.1); g.fillStyle=rgba([200,214,206],.6); g.beginPath(); g.moveTo(0,y0); g.lineTo(W,y0-H*.06); g.lineTo(W,y0-H*.06+w*.6); g.lineTo(0,y0+w); g.closePath(); g.fill();
  stroke(g,[[0,y0],[W,y0-H*.06]],{w:Math.max(1.4,H*.004),k:.8,h:1,e:.9,tp:1,seed:3}); stroke(g,[[0,y0+w],[W,y0-H*.06+w*.6]],{w:Math.max(1.4,H*.004),k:.8,h:1,e:.9,tp:1,seed:4});
  for(let k=0;k<14;k++){ const u=((k/14+t*.04)%1), x=u*W, yy=lerp(y0,y0-H*.06,u)+w*(.3+.4*((k*37)%10)/10)*(1-u*.4); stroke(g,[[x,yy],[x+W*.05,yy-H*.003]],{w:Math.max(.8,H*.002),k:.4,h:1,e:.4,tp:1,seed:k}); }
  if(o.gate){ const gx=W*o.gate, gy=lerp(y0,y0-H*.06,o.gate); for(const dx of [-1,1]) stroke(g,[[gx+dx*H*.03,gy+w*.9],[gx+dx*H*.03,gy-H*.06]],{w:Math.max(2,H*.008),k:.85,h:1,e:.9,tp:1,seed:dx+5}); stroke(g,[[gx-H*.04,gy-H*.06],[gx+H*.04,gy-H*.065]],{w:Math.max(2,H*.007),k:.85,h:1,e:.9,tp:1,seed:9}); const pl=wob([[gx-H*.028,gy-H*.01],[gx+H*.028,gy-H*.012],[gx+H*.028,gy+w*.5],[gx-H*.028,gy+w*.5]],1,3); g.fillStyle=rgba(WOOD,.6); g.fill(new Path2D(cr(pl,true))); } };
// a wine jar sealed with a cloth, a spray of bamboo leaves tucked in
XACT.winejar=(g,c)=>{ const {o,x,y,H}=c; figDraw(g,'site___jar',x,y,H*(o.ss||.1)*2.4,1,{paint:true}); };
defFig('site___jar',{a:paintFig([...JAR.map(x=>x),['s',cr([[160*1.3+80,-130*1.3],[200*1.3+80,-260*1.3]])+' '+cr([[165*1.3+80,-130*1.3],[120*1.3+80,-250*1.3]]),3,.8,'n'],['f',cr([[200*1.3+80,-260*1.3],[260*1.3+80,-300*1.3],[230*1.3+80,-250*1.3]],true),.7,MALA,2],['f',cr([[120*1.3+80,-250*1.3],[60*1.3+80,-290*1.3],[100*1.3+80,-240*1.3]],true),.7,MALA,2]].map(x=>x[0]==='s'||x[0]==='f'||x[0]==='o'?x:x))});

// ===== birds drawn with the brush, feather by feather (the wing() of the ink kit): hawk, crane, owl

// the hawk: broad fingered wings held in a shallow V as it soars, a fanned barred tail, pale streaked breast, hooked beak.
// flap:1 beats its wings; dive:1 tilts it nose-down while it moves and levels it out as it arrives. ss = its size (as before)
function hawkBird(g,x,y,s,f,dir=1){ const col=[78,62,46], pale=[206,188,158]; g.save(); g.translate(x,y); g.scale(s*dir,s); g.lineCap='round';
  wing(g,.0,-.04,.92,f*.85+.12,col,.78,7,.15,.7);
  for(let k=0;k<5;k++){ const a=Math.PI+(k-2)*.15+.06, L=.4+.03*(2-Math.abs(k-2)), x0=-.24, y0=.0; stroke(g,[[x0,y0],[x0+Math.cos(a)*L*.5,y0+Math.sin(a)*L*.5],[x0+Math.cos(a)*L,y0+Math.sin(a)*L]],{w:.085,k:.82,col,h:.7,e:.55,tp:1,jit:.03,seed:k+2}); }
  g.strokeStyle=rgba(K,.55); g.lineWidth=.022; g.beginPath(); for(const d of [.2,.28,.36]){ g.moveTo(-.24-d,-.3*d-.03); g.lineTo(-.24-d,.36*d+.03); } g.stroke();
  g.fillStyle=rgba(P2,1); g.beginPath(); g.ellipse(0,0,.34,.125,-.05,0,6.283); g.fill(); g.fillStyle=rgba(col,.9); g.beginPath(); g.ellipse(0,0,.34,.125,-.05,0,6.283); g.fill();
  g.fillStyle=rgba(pale,.85); g.beginPath(); g.ellipse(.06,.045,.24,.07,-.02,0,6.283); g.fill();
  g.strokeStyle=rgba(col,.75); g.lineWidth=.016; g.beginPath(); for(let k=0;k<7;k++){ const xx=-.1+k*.05; g.moveTo(xx,.02+((k*7)%3)*.012); g.lineTo(xx-.02,.075+((k*5)%3)*.01); } g.stroke();
  g.strokeStyle=rgba(K,.8); g.lineWidth=.022; g.beginPath(); g.moveTo(-.04,.1); g.lineTo(-.15,.15); g.moveTo(.02,.11); g.lineTo(-.09,.165); g.stroke();
  g.fillStyle=rgba(P2,1); g.beginPath(); g.ellipse(.35,-.055,.105,.088,-.1,0,6.283); g.fill(); g.fillStyle=rgba(col,.95); g.beginPath(); g.ellipse(.35,-.055,.105,.088,-.1,0,6.283); g.fill();
  g.fillStyle=rgba(pale,.8); g.beginPath(); g.ellipse(.37,-.015,.06,.035,-.1,0,6.283); g.fill();
  g.fillStyle=rgba([214,172,70],.98); g.beginPath(); g.moveTo(.43,-.085); g.quadraticCurveTo(.545,-.085,.535,.0); g.lineTo(.5,-.028); g.quadraticCurveTo(.48,-.045,.43,-.04); g.closePath(); g.fill();
  g.strokeStyle=rgba(K,.85); g.lineWidth=.014; g.beginPath(); g.moveTo(.43,-.085); g.quadraticCurveTo(.545,-.085,.535,.0); g.stroke();
  g.fillStyle=rgba([238,198,84],1); g.beginPath(); g.arc(.395,-.072,.024,0,6.283); g.fill(); g.fillStyle=rgba(K,1); g.beginPath(); g.arc(.4,-.072,.012,0,6.283); g.fill();
  g.strokeStyle=rgba(K,.85); g.lineWidth=.016; g.beginPath(); g.moveTo(.345,-.1); g.lineTo(.43,-.092); g.stroke();
  wing(g,.05,-.05,1.08,f,col,.92,8,.16,.75); g.restore(); }
XACT.hawk=(g,c)=>{ const {o,t,x,y,dir,i}=c, s=c.H*(o.ss||.08)*.82, f=o.flap?Math.sin(t*5+i)*.75:.4+.13*Math.sin(t*1.3+i), tilt=o.dive?.55*(1-sstep(.75,1,c.u)):Math.sin(t*.6+i)*.05;
  g.save(); g.translate(x,y+(o.dive?0:Math.sin(t*.9+i)*s*.05)); g.rotate(dir*tilt); hawkBird(g,0,0,s,f,dir); g.restore(); };

// the crane: standing tall on thin legs — white body, black bustle of tail plumes, black-fronted neck in an S, red crown —
// its neck easing and its head turning; call:1 lifts the head and opens the beak; fly:1 is the crane on the wing, legs trailing
function craneStand(g,x,y,s,t,dir,o){ g.save(); g.translate(x,y); g.scale(s*dir,s); g.lineCap='round'; g.lineJoin='round';
  const bob=Math.sin(t*.7+(o.ph||0))*.012, up=o.call?.06:0, lift=o.oneleg?.16:0;
  g.strokeStyle=rgba(K,.8); g.lineWidth=.013; g.beginPath(); g.moveTo(-.035,0); g.lineTo(-.03,-.24); g.lineTo(-.005,-.46);
  g.moveTo(.07,-lift); g.lineTo(.09-lift*.5,-.23-lift*.4); g.lineTo(.05,-.46); g.moveTo(-.035,0); g.lineTo(.0,0); g.moveTo(.07,-lift); g.lineTo(.105,-lift+lift*.3); g.stroke();
  for(let k=0;k<5;k++) stroke(g,[[-.1,-.6+k*.012],[-.22-k*.012,-.56+k*.03],[-.3+k*.02,-.4+k*.022]],{w:.05,k:.88,h:.5,e:.15,tp:1.2,seed:k+3});
  g.fillStyle=rgba(P2,1); g.beginPath(); g.ellipse(0,-.53,.21,.115,-.28,0,6.283); g.fill(); g.strokeStyle=rgba(K,.7); g.lineWidth=.011; g.stroke();
  g.strokeStyle=rgba(K,.3); g.lineWidth=.008; g.beginPath(); g.moveTo(-.12,-.52); g.quadraticCurveTo(-.02,-.47,.1,-.52); g.moveTo(-.1,-.56); g.quadraticCurveTo(0,-.52,.11,-.57); g.stroke();
  const N=[[.15,-.6],[.215+bob,-.74-up*.3],[.13+bob*1.5,-.87-up*.7],[.185+bob*2,-.965-up]], P=bz(N[0][0],N[0][1],N[1][0],N[1][1],N[2][0],N[2][1],N[3][0],N[3][1],14);
  stroke(g,P,{w:.062,k:1,col:P2,h:1,e:.6,tp:1,jit:0,seed:1}); stroke(g,P.slice(3),{w:.044,k:.9,h:.7,e:.75,tp:1,jit:0,seed:2}); stroke(g,P,{w:.012,k:.5,h:1,e:1,tp:1,jit:0,seed:3});
  const hx=N[3][0]+.012, hy=N[3][1]-.006; g.fillStyle=rgba(P2,1); g.beginPath(); g.ellipse(hx,hy,.043,.032,0,0,6.283); g.fill(); g.strokeStyle=rgba(K,.75); g.lineWidth=.009; g.stroke();
  g.fillStyle=rgba(ZHU,.95); g.beginPath(); g.ellipse(hx-.004,hy-.024,.027,.013,0,0,6.283); g.fill(); g.fillStyle=rgba(K,.95); g.beginPath(); g.arc(hx+.014,hy-.003,.006,0,6.283); g.fill();
  g.strokeStyle=rgba(K,.85); g.lineWidth=.013; g.beginPath(); g.moveTo(hx+.038,hy); g.lineTo(hx+.165,hy+.02-up*.25); if(o.call){ g.moveTo(hx+.038,hy+.008); g.lineTo(hx+.15,hy+.05); } g.stroke(); g.restore(); }
XACT.crane=(g,c)=>{ const {o,t,x,y,H,dir,i}=c, s=H*(o.ss||.14);
  if(o.fly){ crane(g,x,y+Math.sin(t*1.1+i)*s*.03,s*.62,t*(o.fast?5:3.2)+i*1.7,dir); return; }
  craneStand(g,x,y,s,t,dir,Object.assign({ph:i*1.9},o)); if(o.call&&o.say!==false&&Math.sin(t*2.2+i)>.2) sayMarks(g,x+dir*s*.36,y-s*1.02,s*.18,t); };

// the owl: perched upright, a round head with ear tufts, pale discs round great yellow eyes that blink, a barred breast.
// hoot:1 = it calls. y = where its feet grip (a branch, a roof ridge, a rock)
XACT.owl=(g,c)=>{ const {o,t,x,y,H,dir,i}=c, s=H*(o.ss||.07), col=[116,96,72], dk=[62,50,40], lw=Math.max(.8,s*.03); g.save(); g.translate(x,y); g.scale(dir,1); g.lineCap='round';
  const turn=Math.sin(t*.5+i)*s*.03, blink=((t*.9+i*.37)%4)<.16;
  stroke(g,[[-s*.1,-s*.12],[-s*.2,s*.1],[-s*.16,s*.22]],{w:s*.16,k:.85,col:dk,h:.9,e:.4,tp:1,seed:2});
  const body=new Path2D(cr(blob(0,-s*.42,s*.27,s*.42,i+3,.04,14),true)); g.fillStyle=rgba(P2,1); g.fill(body); g.fillStyle=rgba(col,.82); g.fill(body);
  g.fillStyle=rgba([222,208,180],.85); g.beginPath(); g.ellipse(s*.05,-s*.36,s*.17,s*.3,0,0,6.283); g.fill();
  g.strokeStyle=rgba(dk,.75); g.lineWidth=lw*.8; g.beginPath(); for(let r=0;r<5;r++) for(let k=0;k<3;k++){ const xx=s*(-.05+k*.08+(r%2)*.03), yy=-s*(.14+r*.1); g.moveTo(xx,yy); g.lineTo(xx+s*.035,yy+s*.03); } g.stroke();
  stroke(g,[[-s*.2,-s*.7],[-s*.3,-s*.4],[-s*.2,-s*.1]],{w:s*.13,k:.8,col:dk,h:.6,e:.3,tp:1,seed:4}); g.strokeStyle=rgba(K,.75); g.lineWidth=lw; g.stroke(body);
  g.strokeStyle=rgba(K,.85); g.lineWidth=lw*1.2; g.beginPath(); for(const fx of [-.06,.09]){ g.moveTo(s*fx,-s*.02); g.lineTo(s*(fx-.04),s*.03); g.moveTo(s*fx,-s*.02); g.lineTo(s*(fx+.01),s*.035); g.moveTo(s*fx,-s*.02); g.lineTo(s*(fx+.06),s*.03); } g.stroke();
  const hx=s*.03+turn, hy=-s*.88, head=new Path2D(cr(blob(hx,hy,s*.3,s*.24,i+9,.03,14),true));
  for(const sg of [-1,1]){ const e=[[hx+sg*s*.14,hy-s*.18],[hx+sg*s*.26,hy-s*.4],[hx+sg*s*.27,hy-s*.12]]; g.fillStyle=rgba(dk,.95); g.fill(new Path2D(cr(e,true))); }
  g.fillStyle=rgba(P2,1); g.fill(head); g.fillStyle=rgba(col,.85); g.fill(head); g.strokeStyle=rgba(K,.75); g.lineWidth=lw; g.stroke(head);
  for(const sg of [-1,1]){ const ex=hx+sg*s*.115+s*.02, ey=hy+s*.01; g.fillStyle=rgba([232,220,196],.95); g.beginPath(); g.arc(ex,ey,s*.115,0,6.283); g.fill(); g.strokeStyle=rgba(dk,.6); g.lineWidth=lw*.7; g.stroke();
    if(blink){ g.strokeStyle=rgba(K,.9); g.lineWidth=lw; g.beginPath(); g.moveTo(ex-s*.06,ey); g.quadraticCurveTo(ex,ey+s*.03,ex+s*.06,ey); g.stroke(); }
    else { g.fillStyle=rgba([238,196,70],1); g.beginPath(); g.arc(ex,ey,s*.062,0,6.283); g.fill(); g.fillStyle=rgba(K,1); g.beginPath(); g.arc(ex+turn*.3,ey,s*.034,0,6.283); g.fill(); g.fillStyle=rgba(P2,.9); g.beginPath(); g.arc(ex+turn*.3-s*.012,ey-s*.014,s*.009,0,6.283); g.fill(); } }
  g.fillStyle=rgba([90,74,50],1); g.beginPath(); g.moveTo(hx+s*.0,hy+s*.04); g.lineTo(hx+s*.045,hy+s*.04); g.lineTo(hx+s*.022,hy+s*.12); g.closePath(); g.fill();
  g.restore(); if(o.hoot&&Math.sin(t*1.6+i)>.3) sayMarks(g,x+dir*s*.35,y-s*.95,s*.3,t); };

// frogs at the water's edge: a squat body, bulging eyes, hind legs folded; now and then one hops
XACT.frogs=(g,c)=>{ const {o,t,x,y,W,H,i}=c, n=o.n||3, r=mulberry(160+i), s0=H*(o.ss||.022), col=[104,128,84]; g.lineCap='round';
  for(let k=0;k<n;k++){ const fx=x+(k-(n-1)/2)*W*.08+(r()-.5)*W*.03, fy0=y+(r()-.5)*H*.02, s=s0*(.85+r()*.3), d=k%2?-1:1, hp=Math.max(0,Math.sin(t*1.5+k*2.3)-.9)*10, fy=fy0-hp*s*1.2;
    g.save(); g.translate(fx,fy); g.scale(d,1); const lw=Math.max(.8,s*.09);
    stroke(g,[[-s*.5,-s*.35],[-s*1.25,-s*.5+hp*s*.5],[-s*.75,0+hp*s*.9],[-s*1.45,s*.02+hp*s*1.2]],{w:s*.26,k:.85,col,h:.9,e:.5,tp:1,seed:k+1});
    const b=new Path2D(); b.moveTo(-s*.95,0); b.quadraticCurveTo(-s*.9,-s*.75,-s*.1,-s*.95); b.quadraticCurveTo(s*.75,-s*1.05,s*1.15,-s*.55); b.quadraticCurveTo(s*1.2,-s*.2,s*.6,0); b.closePath();
    g.fillStyle=rgba(P2,1); g.fill(b); g.fillStyle=rgba(col,.82); g.fill(b); g.fillStyle=rgba([226,222,196],.8); g.beginPath(); g.ellipse(s*.35,-s*.2,s*.6,s*.2,-.15,0,6.283); g.fill();
    g.strokeStyle=rgba(K,.75); g.lineWidth=lw; g.stroke(b);
    g.fillStyle=rgba(K,.5); for(let q=0;q<4;q++){ g.beginPath(); g.arc(-s*.55+q*s*.3,-s*(.62+((q*7)%3)*.06),s*.06,0,6.283); g.fill(); }
    g.fillStyle=rgba(col,1); g.beginPath(); g.arc(s*.62,-s*.98,s*.2,0,6.283); g.fill(); g.strokeStyle=rgba(K,.8); g.stroke(); g.fillStyle=rgba(K,1); g.beginPath(); g.arc(s*.66,-s*.98,s*.09,0,6.283); g.fill();
    g.strokeStyle=rgba(K,.7); g.lineWidth=lw*.8; g.beginPath(); g.moveTo(s*1.15,-s*.5); g.quadraticCurveTo(s*.8,-s*.42,s*.55,-s*.5); g.moveTo(s*.45,-s*.1); g.lineTo(s*.6,s*.02); g.lineTo(s*.85,s*.03); g.stroke(); g.restore(); } };

// fireflies (or, with wisp:1, will-o'-the-wisps): points of light that wander and pulse. x,y = the middle of the swarm, w and hh its
// spread (fractions of the width / height; arrays move, so the swarm can rise and gather), al = how bright (an array lets them go out)
XACT.fireflies=(g,c)=>{ const {o,t,W,H,x,y,i}=c, n=o.n||12, r=mulberry(210+i), w=W*c.V(o.w??.3), hh=H*c.V(o.hh??.2), al=c.V(o.al??1), wisp=!!o.wisp, col=wisp?[176,216,226]:[226,238,150], core=wisp?[232,246,250]:[250,255,214], R=H*(o.ss||(wisp?.022:.011));
  for(let k=0;k<n;k++){ const px=r(), py=r(), sp=.25+r()*.4, ph=r()*6.283, fx=x+(px-.5)*w+Math.sin(t*sp+ph)*W*.025+Math.sin(t*sp*2.3+ph*2)*W*.008, fy=y+(py-.5)*hh+Math.cos(t*sp*.8+ph*1.7)*H*.03-(wisp?((t*.012+px)%1)*H*.03:0);
    const a=al*(wisp?.55+.35*Math.sin(t*2.6+ph):Math.pow(Math.max(0,Math.sin(t*(1.1+sp)+ph)),.6)); if(a<=.02) continue;
    const gr=g.createRadialGradient(fx,fy,0,fx,fy,R*2.6); gr.addColorStop(0,rgba(col,.75*a)); gr.addColorStop(.35,rgba(col,.28*a)); gr.addColorStop(1,rgba(col,0)); g.fillStyle=gr; g.fillRect(fx-R*2.6,fy-R*2.6,R*5.2,R*5.2);
    g.fillStyle=rgba(core,Math.min(1,a*1.1)); g.beginPath(); g.arc(fx,fy,R*.34,0,6.283); g.fill(); } };
