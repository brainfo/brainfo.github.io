'use strict';
// The whole collection: directed poems plus the two hand-painted ones, in order; the index, controls, resize and start-up.

const ALL=DIRP.map(d=>Object.assign(d,{id:'s'+d.n,dir:true}));
TAIBAI.n=94; YANSHENG.n=95; ALL.push(TAIBAI,YANSHENG); ALL.sort((a,b)=>a.n-b.n);
const byN=n=>ALL.find(q=>q.n===n)||null;
const byHash=h=>{ h=(h||'').replace(/^#/,''); if(!h) return null; const m=/^s(\d+)$/.exec(h); return m?byN(+m[1]):ALL.find(q=>q.id===h)||null; };
function openPoem(p){ if(!p||p===poem) return; try{ location.hash=p.id; }catch(e){} setPoem(p); }
$('pPrev').addEventListener('click',()=>openPoem(ALL[(ALL.indexOf(poem)-1+ALL.length)%ALL.length]));
$('pNext').addEventListener('click',()=>openPoem(ALL[(ALL.indexOf(poem)+1)%ALL.length]));
$('pRand').addEventListener('click',()=>openPoem(ALL[Math.floor(Math.random()*ALL.length)]));
let idxBuilt=false; const idxList=$('idxList'), qIn=$('q');
function markIdx(){ idxList.querySelectorAll('button[aria-current]').forEach(b=>b.removeAttribute('aria-current')); const b=idxList.querySelector(`button[data-n="${poem.n}"]`); if(b) b.setAttribute('aria-current','true'); }
function buildIdx(){
  const frag=document.createDocumentFragment();
  ALL.forEach(p=>{ const li=el('li'), b=el('button'); b.type='button'; b.dataset.n=p.n;
    const t=el('span','t',p.title); t.lang='zh-Hant';
    const f=el('span','f',(p.text||p.lines.join('，')).split(/[，。？！；、：]/)[0]); f.lang='zh-Hant';
    b.append(el('span','n',String(p.n)),t,f); li.appendChild(b); frag.appendChild(li); });
  idxList.appendChild(frag); idxBuilt=true; markIdx(); filterIdx();
}
function filterIdx(){ const q=qIn.value.trim(); let n=0;
  idxList.querySelectorAll('li').forEach((li,k)=>{ const p=ALL[k], hit=!q||p.title.includes(q)||(p.text||p.lines.join('')).includes(q)||String(p.n)===q; li.hidden=!hit; if(hit) n++; });
  $('qn').textContent=q?`${n.toLocaleString('en-US')} found`:`${ALL.length.toLocaleString('en-US')} poems`; }
let qt=0; qIn.addEventListener('input',()=>{ clearTimeout(qt); qt=setTimeout(filterIdx,120); });
idxList.addEventListener('click',e=>{ const b=e.target.closest('button[data-n]'); if(!b) return; openPoem(byN(+b.dataset.n)); $('idx').hidden=true; $('idxBtn').setAttribute('aria-expanded','false'); try{ $('ptitle').scrollIntoView({block:'start',behavior:reduced?'auto':'smooth'}); }catch(e){} });
$('idxBtn').addEventListener('click',()=>{ const ix=$('idx'), open=ix.hidden; ix.hidden=!open; $('idxBtn').setAttribute('aria-expanded',String(open)); if(open){ if(!idxBuilt) buildIdx(); const cur=idxList.querySelector('[aria-current]'); if(cur) cur.scrollIntoView({block:'nearest'}); qIn.focus({preventScroll:true}); } });

$('play').addEventListener('click',()=>{
  if(state.ended){ state.ended=false; state.playing=true; goTo(0); }
  else { state.playing=!state.playing; if(state.playing && state.t>=poem.scenes[state.scene].dur) state.t=0; }
  setPlayUI(); kick();
});
$('voice').addEventListener('click',()=>Voice.toggle());
$('prev').addEventListener('click',()=>nav(state.scene-1));
$('next').addEventListener('click',()=>nav(state.scene+1));
document.addEventListener('keydown',e=>{
  if(e.target && e.target.closest && e.target.closest('input,textarea,select')) return;
  if(e.key===' ' && (e.target===document.body || e.target===document.documentElement)){ e.preventDefault(); $('play').click(); }
  else if(e.key==='ArrowRight'){ nav(state.scene+1); }
  else if(e.key==='ArrowLeft'){ nav(state.scene-1); }
  else if((e.key==='m'||e.key==='M') && !e.ctrlKey && !e.metaKey && !e.altKey){ Voice.toggle(); }
});

function resize(){
  const r=wrap.getBoundingClientRect(), w=Math.round(r.width), h=Math.round(r.height);
  if(w<2||h<2||(w===W&&h===H)) return;
  W=w; H=h;
  stage.width=Math.round(W*DPR); stage.height=Math.round(H*DPR);
  buf.width=stage.width; buf.height=stage.height;
  mask.width=Math.max(2,Math.ceil(W/4)); mask.height=Math.max(2,Math.ceil(H/4));
  ctx.__grain=null; bctx.__grain=null;
  caches.clear(); paperC=makePaper(W,H,poem.paper==='xuan');
  render();
}
let rt=0;
new ResizeObserver(()=>{ clearTimeout(rt); rt=setTimeout(resize,W?120:0); }).observe(wrap);
resize();

setPoem(byHash(location.hash)||ALL[0]);
window.addEventListener('hashchange',()=>{ const p=byHash(location.hash); if(p&&p!==poem) setPoem(p); });
