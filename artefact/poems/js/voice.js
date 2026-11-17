'use strict';
// The reading voice. tools/voice records one clip per couplet (voice/N/K.mp3: line 1, a pause, line 2) and writes
// voice/index.js, which says where each clip sits on its scene's clock and when each character is spoken. No scene is
// changed by any of this: the clip follows state.t, and while the voice is on the inscription takes its character times
// from the recording, so the brush writes each character as it is said.

const Voice=(()=>{
  const DIR='voice/', LEAD=.12, HEAD=.1;    // LEAD: a character starts to appear this long before its sound; HEAD: the silence that opens a clip
  const IC={
    on:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.6v4.8h3.4L12 18V6L7.4 9.6z" fill="currentColor"/><path d="M15.2 9.3a4 4 0 0 1 0 5.4M17.8 6.9a7.4 7.4 0 0 1 0 10.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    off:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.6v4.8h3.4L12 18V6L7.4 9.6z" fill="currentColor"/><path d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  const au=new Audio(); au.preload='auto';
  const urls=new Map();
  let M={}, on=true, locked=false, blessed=false, blessing=false, cur=null;
  try{ on=localStorage.getItem('poems.voice')!=='0'; }catch(e){}

  // M[n][i] = [id, t0, d, e2, [line-1 times], [line-2 times]], all in hundredths of a second: t0 = the scene time at which
  // the clip starts, d = its length, e2 = the clip time at which line 2 starts (null: one line), the character times are
  // scene times. id changes when the clip is re-recorded, so an old copy is never played from a cache.
  const entry=(n,i)=>{ const p=M[n]; return (p&&p[i])||null; };

  // A clip is fetched whole and played from memory: the site's service worker answers a media element's Range requests
  // with a full 200, which Safari refuses to play. From file:// there is no fetch, and no worker, so the path is used.
  function url(n,i){ const e=entry(n,i); if(!e) return null; const k=n+'/'+(i+1); let p=urls.get(k);
    if(!p){ const u=DIR+k+'.mp3?'+e[0];
      p=location.protocol==='file:'?Promise.resolve(u):fetch(u).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(b=>URL.createObjectURL(b)).catch(()=>u);
      urls.set(k,p); }
    return p; }
  function forget(n){ for(const [k,p] of urls) if(!k.startsWith(n+'/')){ urls.delete(k); p.then(u=>{ if(u.startsWith('blob:')) URL.revokeObjectURL(u); }); } }
  function silence(){ const n=400, b=new Uint8Array(44+n), v=new DataView(b.buffer), w=(o,s)=>{ for(let k=0;k<s.length;k++) b[o+k]=s.charCodeAt(k); };
    w(0,'RIFF'); v.setUint32(4,36+n,true); w(8,'WAVEfmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
    v.setUint32(24,8000,true); v.setUint32(28,8000,true); v.setUint16(32,1,true); v.setUint16(34,8,true); w(36,'data'); v.setUint32(40,n,true); b.fill(128,44);
    return URL.createObjectURL(new Blob([b],{type:'audio/wav'})); }

  function ui(){ const b=document.getElementById('voice'); if(!b) return;
    const any=Object.keys(M).length>0, has=!!M[poem.n], k=on?'on':'off';
    b.hidden=!any; if(b._k!==k){ b._k=k; b.innerHTML=IC[k]; }
    b.classList.toggle('off',!on); b.classList.toggle('none',on&&!has); b.setAttribute('aria-pressed',String(on));
    const s=!on?'Voice off':!has?'No recording of this poem yet':locked?'Voice on. The browser lets it start after one tap or key':'Voice on';
    b.setAttribute('aria-label',s); b.title=s+' (M)'; }

  // the couplet now on stage: stop what was playing, take its clip, fetch the next couplet's ahead of time
  function scene(){ if(!au.paused) au.pause(); cur=null; ui();
    const n=poem.n, i=state.scene, e=entry(n,i); forget(n); if(!e) return;
    const c=cur={t0:e[1]/100,d:e[2]/100,e2:e[3]==null?null:e[3]/100,ready:false,started:false};
    url(n,i).then(u=>{ if(cur!==c) return; au.src=u; c.ready=true; tick(); });
    setTimeout(()=>{ if(cur===c) url(n,i+1); },500); }

  // Called every frame and whenever play, pause or the switch changes. The clip belongs at state.t - t0. It comes in only
  // at the start of a line (never mid-word): a clip that is ready a little late still starts from the head of its line
  // (every clip opens with HEAD of silence; line 2 starts at e2). It resumes where it was paused and stops with the player
  // or a hidden tab. While it plays, the scene clock is drawn gently toward the audio clock, so a late start is made up
  // by the picture, and writing and voice cannot drift apart.
  function tick(){ const c=cur; if(blessing) return;
    if(!c||!c.ready||!on||locked||!state.playing||document.hidden){ if(!au.paused) au.pause(); return; }
    const pos=state.t-c.t0;
    if(au.paused||au.ended){
      if(pos<0||pos>c.d-.15||(au.ended&&pos>c.d-1)) return;
      let at=pos;
      if(!c.started){ if(pos<=HEAD+.25) at=Math.min(pos,HEAD); else if(c.e2!=null&&pos>=c.e2-.1&&pos<=c.e2+.25) at=Math.min(pos,c.e2); else return; }
      c.started=true; try{ au.currentTime=at; }catch(e){}
      const p=au.play(); if(p&&p.catch) p.catch(e=>{ if(e&&e.name==='NotAllowedError'&&!locked){ locked=true; ui(); retimeIns(); } });
    } else if(pos>=c.d) au.pause();
    else { const dr=au.currentTime-pos;
      if(Math.abs(dr)>.4){ try{ au.currentTime=Math.max(0,pos); }catch(e){} }
      else if(Math.abs(dr)>.05) state.t+=dr*.1; } }

  // Browsers hold sound back until the first tap or key. That first gesture also has to start the element once itself
  // (muted), or iOS will not let code start it later.
  function unlock(){ if(locked){ locked=false; ui(); retimeIns(); }
    if(blessed) return; blessed=true; if(!au.paused) return;
    if(!au.getAttribute('src')) au.src=silence();
    blessing=true; au.muted=true;
    const done=()=>{ au.muted=false; blessing=false; tick(); }, p=au.play();
    if(p&&p.then) p.then(()=>{ au.pause(); done(); },done); else done(); }
  for(const ev of ['click','touchend','keydown']) document.addEventListener(ev,unlock,true);
  document.addEventListener('visibilitychange',tick);

  return {
    def(d){ M=(d&&d.p)||{}; ui(); },
    scene, tick,
    // when each character of couplet i is spoken (scene seconds, line 1 then line 2), or null while the voice is not reading
    times(i){ const e=on&&!locked&&entry(poem.n,i); return e?[...e[4],...(e[5]||[])].map(t=>t/100-LEAD):null; },
    toggle(){ if(!Object.keys(M).length) return; on=!on; try{ localStorage.setItem('poems.voice',on?'1':'0'); }catch(e){} ui(); retimeIns(); tick(); }
  };
})();
