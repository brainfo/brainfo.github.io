'use strict';
// The player: rendering, ink-wash transitions, the inscription, the reading pane, controls.

/* ============ player ============ */
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; };
const ZD='〇一二三四五六七八九', zhNum=n=>n<=10?(n===10?'十':ZD[n]):n<20?'十'+ZD[n-10]:n<100?ZD[Math.floor(n/10)]+'十'+(n%10?ZD[n%10]:''):String(n);
const ZH=new Proxy([],{get:(a,k)=>typeof k==='string'&&/^\d+$/.test(k)?zhNum(+k+1):a[k]});
const IC={
  play:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  pause:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7.5 5h3.2v14H7.5zM13.3 5h3.2v14h-3.2z" fill="currentColor"/></svg>',
  replay:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.05-4.95M5 4.5V8h3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
let reduced=false; try{ reduced=matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
const DPR=Math.min(2,window.devicePixelRatio||1);
const stage=$('stage'), ctx=stage.getContext('2d'), wrap=$('scroll'), insEl=$('ins');
const buf=document.createElement('canvas'), bctx=buf.getContext('2d');
const mask=document.createElement('canvas'), mctx=mask.getContext('2d');
let W=0, H=0, paperC=null, poem=TAIBAI;
const state={scene:0,t:0,playing:false,ended:false,trans:null};
const caches=new Map();
let readChars=[], lineEls=[], segs=[], insSpans=[], insSeal=null;
const restT=i=>poem.scenes[i].dur*.78;
const sceneEnd=()=>Voice.end()??poem.scenes[state.scene].dur;   // where the couplet on stage ends: sooner while the voice leads (js/voice.js)
const TR=1.8;

function getL(i){ let L=caches.get(i); if(!L){ L=poem.scenes[i].build(W,H); L.paper=paperC; caches.set(i,L); } return L; }
function drawScene(g,i,t){ const L=getL(i); g.setTransform(DPR,0,0,DPR,0,0); g.globalAlpha=1; g.globalCompositeOperation='source-over'; poem.scenes[i].draw(g,W,H,t,L,poem.scenes[i].dur); }
function inkMask(p,seed){
  const w=mask.width, h=mask.height, r=mulberry(seed), R=Math.hypot(w,h)*.42;
  mctx.setTransform(1,0,0,1,0,0); mctx.clearRect(0,0,w,h);
  for(let k=0;k<9;k++){ const x=r()*w, y=r()*h, d=r()*.45, sc=.6+r()*.7, q=clamp((p-d)/(1-d)); if(q<=0) continue;
    const rr=R*sc*ease(q)+1, gr=mctx.createRadialGradient(x,y,0,x,y,rr);
    gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(.55,'rgba(0,0,0,1)'); gr.addColorStop(1,'rgba(0,0,0,0)');
    mctx.fillStyle=gr; mctx.beginPath(); mctx.arc(x,y,rr,0,7); mctx.fill(); }
  const all=sstep(.6,1,p); if(all>0){ mctx.fillStyle=`rgba(0,0,0,${all})`; mctx.fillRect(0,0,w,h); }
}
function render(){
  if(!W) return;
  const i=state.scene, t=state.t, tr=state.trans;
  if(tr && t<TR){
    drawScene(ctx,tr.from,tr.fromT+t);
    drawScene(bctx,i,t);
    inkMask(t/TR,tr.seed);
    bctx.setTransform(1,0,0,1,0,0); bctx.globalCompositeOperation='destination-in'; bctx.drawImage(mask,0,0,buf.width,buf.height); bctx.globalCompositeOperation='source-over';
    ctx.setTransform(1,0,0,1,0,0); ctx.drawImage(buf,0,0);
  } else { if(tr) state.trans=null; drawScene(ctx,i,t); }
}

function buildIns(i){
  const sc=poem.scenes[i];
  if(state.trans && insEl.childElementCount && !reduced){
    const gh=insEl.cloneNode(true); gh.removeAttribute('id'); gh.classList.add('ghost'); wrap.appendChild(gh);
    gh.addEventListener('animationend',()=>gh.remove()); setTimeout(()=>gh.remove(),1600);
  }
  insEl.className='ins '+(sc.side||'right'); insEl.textContent='';
  insSpans=[]; let tt=.5, mx=0;
  for(let li=0;li<2;li++){
    const ln=poem.lines[i*2+li]; if(!ln) continue; const chars=[...ln];
    for(let c0=0;c0<chars.length;c0+=8){ const col=el('span','col'); mx=Math.max(mx,Math.min(8,chars.length-c0));
      chars.slice(c0,c0+8).forEach((ch,cj)=>{ const ci=c0+cj, b=el('b',null,ch); col.appendChild(b); insSpans.push({el:b,t:tt,u:tt,ref:readChars[i*2+li]&&readChars[i*2+li][ci],p:-1}); tt+=chars.length>9?(sc.cps||.38)*.7:(sc.cps||.38); });
      insEl.appendChild(col); }
    tt+=.3;
  }
  insEl.style.fontSize=(mx>7&&H)?Math.max(11,Math.min(46,W*.042,H*.84/(mx*1.12)))+'px':'';
  insSeal=null;
  if(sc.sealAt!=null){ const s=el('span','seal'), inner=el('span',null,poem.seal); s.appendChild(inner); insEl.appendChild(s); insSeal={el:s,t:sc.sealAt,p:-1}; }
  retimeIns(); updIns(state.t);
}
// A character appears at its even time u, or, while the voice leads the scene (js/voice.js), at the moment it is spoken. One
// already on the paper keeps the time it had.
function retimeIns(){ const vt=Voice.times();
  insSpans.forEach((s,k)=>{ const t=vt&&vt[k]!=null?vt[k]:s.u; if(t!==s.t&&(s.p<=0||state.t<Math.min(s.t,t))) s.t=t; }); }
function updIns(t){
  for(const s of insSpans){ const p=Math.round(clamp((t-s.t)/.9)*100)/100;
    if(p!==s.p){ s.p=p; s.el.style.setProperty('--p',p); if(s.ref) s.ref.classList.toggle('mk',p>=.5); } }
  if(insSeal){ const p=Math.round(clamp((t-insSeal.t)/.35)*100)/100; if(p!==insSeal.p){ insSeal.p=p; insSeal.el.style.setProperty('--p',p); } }
}
function updTrack(){
  const i=state.scene;
  segs.forEach((s,k)=>{ const w=k<i?1:k>i?0:clamp(state.t/sceneEnd()); if(s._w!==w){ s._w=w; s.style.setProperty('--w',w.toFixed(4)); } });
}
function updateReading(){
  const i=state.scene, c=poem.couplets[i], n=poem.scenes.length;
  const eb=$('eyebrow'); eb.textContent=`Couplet ${i+1} of ${n} `; const z=el('span','zh',`第${ZH[i]}聯`); z.lang='zh-Hant'; eb.appendChild(z);
  const en=$('en'); en.textContent=''; const note=$('note'); note.textContent='';
  if(c.en){ en.className='en'; en.removeAttribute('lang'); c.en.forEach(l=>en.appendChild(el('span',null,l))); if(c.k){ const b=el('b',null,c.k); b.lang='zh-Hant'; note.append(b,c.note||''); } }
  else { en.className='en zhc'; en.lang='zh-Hant'; for(let k=0;k<2;k++){ const ln=poem.lines[i*2+k]; if(ln) en.appendChild(el('span',null,ln+(poem.punctList[i*2+k]||''))); }
    const ch=poem.scenes[i].chips; note.className='note chips';
    if(ch.length){ note.append('Painted from '); ch.forEach(([z,e])=>{ const s=el('span','chip'), b=el('b',null,z); b.lang='zh-Hant'; s.append(b,e); note.appendChild(s); }); }
    else note.append('No concrete imagery in this couplet, so it is painted as a quiet landscape.'); }
  if(c.en) note.className='note';
  lineEls.forEach((p,k)=>p.classList.toggle('on',Math.floor(k/2)===i));
  readChars.forEach((arr,k)=>{ const ci=Math.floor(k/2); if(ci!==i) arr.forEach(s=>s.classList.toggle('mk',ci<i)); });
  segs.forEach((s,k)=>{ if(k===i) s.setAttribute('aria-current','step'); else s.removeAttribute('aria-current'); });
  stage.setAttribute('aria-label',`Ink painting for couplet ${i+1}: ${poem.scenes[i].desc}`);
}
function setPlayUI(){
  const b=$('play');
  if(state.playing){ b.innerHTML=IC.pause; b.setAttribute('aria-label','Pause'); }
  else if(state.ended){ b.innerHTML=IC.replay; b.setAttribute('aria-label','Play again'); }
  else { b.innerHTML=IC.play; b.setAttribute('aria-label','Play'); }
}

function goTo(i){
  const from=state.scene, fromT=state.t;
  state.trans=(state.playing && !reduced && W) ? {from,fromT,seed:7+i*13+((Math.random()*997)|0)} : null;
  state.scene=i; state.t=state.playing?0:restT(i);
  for(const k of [...caches.keys()]) if(k!==i && k!==from && k!==i+1) caches.delete(k);
  Voice.scene(); buildIns(i); updateReading(); updTrack(); kick(); prefetch(i+1);
}
function nav(i){
  i=clamp(i,0,poem.scenes.length-1);
  if(!reduced) state.playing=true;
  state.ended=false; goTo(i); setPlayUI();
}

let pft=0;
function prefetch(i){ clearTimeout(pft); if(i>=poem.scenes.length) return; const p=poem; pft=setTimeout(()=>{ if(p===poem && W) getL(i); },1400); }
let running=false, last=0;
function kick(){ if(!running){ running=true; last=performance.now(); requestAnimationFrame(loop); } }
function loop(now){
  const dt=Math.min(.1,Math.max(0,(now-last)/1000)); last=now;
  if(state.playing){
    state.t+=dt*Voice.rate(state.t);
    const D=sceneEnd();
    if(state.t>=D){
      if(state.scene<poem.scenes.length-1) goTo(state.scene+1);
      else { state.t=D; state.playing=false; state.ended=true; setPlayUI(); }
    }
  }
  Voice.tick(); render(); updIns(state.t); updTrack();
  if(state.playing) requestAnimationFrame(loop); else running=false;
}

function buildReading(){
  const pv=$('pv'); pv.textContent=''; readChars=[]; lineEls=[];
  pv.className='pv'+(poem.lines.length>12?' long':'')+(poem.lines.some(l=>l.length>9)?' long wide':'');
  poem.titleLines.forEach(t=>pv.appendChild(el('p','ttl',t)));
  pv.appendChild(el('p','au',`${poem.era}　${poem.author}`));
  poem.lines.forEach((ln,k)=>{
    const p=el('p','ln'+(k%2===0?' c1':'')), arr=[];
    [...ln].forEach(ch=>{ const s=el('i',null,ch); p.appendChild(s); arr.push(s); });
    p.appendChild(document.createTextNode(poem.punctList?(poem.punctList[k]||''):poem.punct[k%2]));
    pv.appendChild(p); readChars.push(arr); lineEls.push(p);
  });
}
function buildTrack(){
  const tr=$('track'); tr.textContent=''; segs=[]; tr.style.setProperty('--cols',Math.min(poem.scenes.length,12)); tr.style.setProperty('--colsm',Math.min(poem.scenes.length,6));
  poem.scenes.forEach((sc,k)=>{
    const li=el('li'), b=el('button','seg'); b.type='button';
    b.setAttribute('aria-label',`Couplet ${k+1}: ${poem.lines[k*2]}`);
    const lab=el('span','lab'); lab.lang='zh-Hant'; lab.append(el('span','n',ZH[k]));
    const bar=el('span','bar'); bar.appendChild(el('i'));
    b.append(lab,bar); b.addEventListener('click',()=>nav(k));
    li.appendChild(b); tr.appendChild(li); segs.push(b);
  });
}
function prepare(p){
  if(!p.dir||p.lines) return p;
  const lines=p.text.split(/[，。？！；、：]/).map(x=>x.trim()).filter(Boolean), pl=[]; p.text.replace(/[^，。？！；、：]+([，。？！；、：])/g,(_,q)=>{ pl.push(q); return _; });
  Object.assign(p,{lines,punctList:pl,titleLines:[p.title],author:'蘇軾',era:'北宋',authorEn:'Su Shi',eraEn:'Northern Song',seal:'子瞻',paper:'xuan',enTitle:'',
    couplets:p.c.map(c=>({en:[c[0],c[1]],k:c[2],note:c[3]})),scenes:p.c.map((c,i)=>{ if(c[4]&&c[4].seed==null&&p.n>12) c[4].seed=p.n*37+i*11+3; if(c[4]) c[4].lens=[[...(lines[i*2]||'')].length,[...(lines[i*2+1]||'')].length]; return D(c[4]); }),
    about:p.about});
  return p;
}
function setPoem(p){
  prepare(p); const was=poem.paper; poem=p; caches.clear();
  $('ptitle').className=p.title.length>18?'longt':''; $('penTitle').hidden=!p.enTitle;
  $('pnum').textContent=` No. ${p.n}`;
  if(idxBuilt) markIdx();
  // "Poems Kai Extra" (fonts/) holds the characters the first lacks; it is fetched only for a poem that has one
  if(document.fonts&&document.fonts.load) ['LXGW WenKai TC','Poems Kai Extra'].forEach(f=>document.fonts.load(`32px "${f}"`,p.title+p.lines.join('')).then(()=>{ if(!running) render(); }).catch(()=>{}));
  if(W && was!==p.paper) paperC=makePaper(W,H,p.paper==='xuan');
  wrap.style.background=p.paper==='xuan'?'#f2efe7':'';
  $('ptitle').textContent=p.title;
  $('pauthor').textContent=`${p.author}　${p.era}`;
  $('pauthorEn').textContent=`${p.authorEn} · ${p.eraEn}`;
  $('penTitle').textContent=p.enTitle;
  $('about').textContent=p.about;
  buildReading(); buildTrack();
  state.scene=0; state.trans=null; state.ended=false; state.playing=!reduced; state.t=state.playing?0:restT(0);
  Voice.scene(); buildIns(0); updateReading(); updTrack(); setPlayUI(); kick();
}
