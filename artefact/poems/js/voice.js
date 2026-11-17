'use strict';
// The reading voice. tools/voice records one clip per couplet (voice/N/K.mp3: line 1, the speaker's pause, line 2) and
// writes voice/index.js: when the clip starts and when each character is spoken, on the voice's own clock.
//
// While the voice reads, it leads: the scene's clock runs to the voice's (warp). Line 1's picture plays while line 1 is
// read, line 2's while line 2 is read, and the scene ends shortly after the voice does, at the moment its staging is
// complete (scene.end, js/stage.js) instead of at its full length. The inscription writes each character as it is said.
// No scene is changed by any of this: a scene is drawn at state.t as always; only how fast state.t runs, and where the
// player stops it, differ. With the voice switched off, or no recording, the scene keeps its own even clock.

const Voice=(()=>{
  const DIR='voice/';
  const LEAD=.12,   // a character starts to appear this long before its sound
        HEAD=.1,    // the silence that opens every clip
        TAIL=.75,   // the scene stays this long after the clip (which closes on 0.2 s of silence): about a second after the last sound
        RMAX=1.5;   // the scene never runs faster than this: one with much staged after line 2 outlasts the voice instead
  const IC={
    on:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.6v4.8h3.4L12 18V6L7.4 9.6z" fill="currentColor"/><path d="M15.2 9.3a4 4 0 0 1 0 5.4M17.8 6.9a7.4 7.4 0 0 1 0 10.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    off:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.6v4.8h3.4L12 18V6L7.4 9.6z" fill="currentColor"/><path d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };
  const au=new Audio(); au.preload='auto';
  const urls=new Map();
  let M={}, on=true, locked=false, blessed=false, blessing=false, cur=null;
  try{ on=localStorage.getItem('poems.voice')!=='0'; }catch(e){}

  // M[n][i] = [id, t0, d, e2, [line-1 times], [line-2 times]] in hundredths of a second from the scene's start on the
  // voice's clock: the clip starts at t0 and lasts d, line 2 starts e2 into the clip (null: one line), and each character
  // is spoken at its time. id changes when the clip is re-recorded, so an old copy is never played from a cache.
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

  // The two clocks of a voiced scene, as matching lists of moments: R on the voice's clock, S in scene time, straight
  // lines between. The scene's own beats are its start, l1 (line 1 begins to be written) and l2 (line 2 begins), as
  // beatTimes() in js/stage.js has them; the voice reaches them when line 1 and line 2 are about to sound. The last
  // pair ends the scene: TAIL after the voice, at the scene's staged end.
  function warp(e,i){ const sc=poem.scenes[i], n1=[...(poem.lines[i*2]||'')].length, c=sc.cps||.38, st=n1>9?c*.7:c, l1=.5, l2=l1+n1*st+.3;
    const t0=e[1]/100, last=t0+e[2]/100, two=e[5]&&e[5].length, R=[0,Math.max(.1,e[4][0]/100-LEAD)], S=[0,l1];
    if(two){ R.push(Math.max(R[1]+.3,e[5][0]/100-LEAD)); S.push(l2); }
    const k=R.length-1, end=Math.max(sc.end??sc.dur,S[k]+1);
    R.push(Math.max(last+TAIL,R[k]+(end-S[k])/RMAX)); S.push(end);
    return {R,S}; }
  const seg=(a,v)=>{ let j=0; while(j<a.length-2&&v>=a[j+1]) j++; return j; };
  const toScene=(w,r)=>{ const j=seg(w.R,r); return w.S[j]+(r-w.R[j])*(w.S[j+1]-w.S[j])/(w.R[j+1]-w.R[j]); };
  const toVoice=(w,t)=>{ const j=seg(w.S,t); return w.R[j]+(t-w.S[j])*(w.R[j+1]-w.R[j])/(w.S[j+1]-w.S[j]); };
  const speed=(w,t)=>{ const j=seg(w.S,t); return (w.S[j+1]-w.S[j])/(w.R[j+1]-w.R[j]); };

  function ui(){ const b=document.getElementById('voice'); if(!b) return;
    const any=Object.keys(M).length>0, has=!!M[poem.n], k=on?'on':'off';
    b.hidden=!any; if(b._k!==k){ b._k=k; b.innerHTML=IC[k]; }
    b.classList.toggle('off',!on); b.classList.toggle('none',on&&!has); b.setAttribute('aria-pressed',String(on));
    const s=!on?'Voice off':!has?'No recording of this poem yet':locked?'Voice on. The browser lets it start after one tap or key':'Voice on';
    b.setAttribute('aria-label',s); b.title=s+' (M)'; }

  // The couplet now on stage. Whether the voice leads it is settled here, once, so a scene never changes clocks midway:
  // switching the voice on or off takes hold of the timing at the next couplet (the sound stops or waits at once).
  function scene(){ if(!au.paused) au.pause(); cur=null; ui();
    const n=poem.n, i=state.scene, e=on&&entry(n,i); forget(n); if(!e) return;
    const c=cur={e,w:warp(e,i),t0:e[1]/100,d:e[2]/100,e2:e[3]==null?null:e[3]/100,ready:false,started:false};
    url(n,i).then(u=>{ if(cur!==c) return; au.src=u; c.ready=true; tick(); });
    setTimeout(()=>{ if(cur===c) url(n,i+1); },500); }

  // Called every frame and whenever play, pause or the switch changes. The clip belongs where the voice's clock stands
  // for state.t. It comes in only at the start of a line (never mid-word): a clip that is ready a little late still
  // starts from the head of its line (HEAD; line 2 at e2). It resumes where it was paused and stops with the player or
  // a hidden tab. While it plays, state.t is drawn gently toward it, so a late start is made up by the picture.
  // A clip is never stopped at its end: it plays itself out. What is heard runs behind au.currentTime by the output's
  // latency, so stopping the element when the clock says the clip is over cuts off the last sound still on its way.
  function tick(){ const c=cur; if(blessing) return;
    if(!c||!c.ready||!on||locked||!state.playing||document.hidden){ if(!au.paused) au.pause(); return; }
    const pos=toVoice(c.w,state.t)-c.t0;
    if(au.paused||au.ended){
      if(pos<0||pos>c.d-.15||(au.ended&&pos>c.d-1)) return;
      let at=pos;
      if(!c.started){ if(pos<=HEAD+.25) at=Math.min(pos,HEAD); else if(c.e2!=null&&pos>=c.e2-.1&&pos<=c.e2+.25) at=Math.min(pos,c.e2); else return; }
      c.started=true; try{ au.currentTime=at; }catch(e){}
      const p=au.play(); if(p&&p.catch) p.catch(e=>{ if(e&&e.name==='NotAllowedError'&&!locked){ locked=true; ui(); } });
    } else if(pos<c.d){ const dr=au.currentTime-pos;
      if(Math.abs(dr)>.4){ try{ au.currentTime=Math.max(0,pos); }catch(e){} }
      else if(Math.abs(dr)>.05) state.t+=dr*speed(c.w,state.t)*.1; } }

  // Browsers hold sound back until the first tap or key. That first gesture also has to start the element once itself
  // (muted), or iOS will not let code start it later. Until then the scene keeps the voice's timing, silently.
  function unlock(){ if(locked){ locked=false; ui(); }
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
    // how fast scene time runs at t (1 = its own pace), and where the scene on stage ends (null: at its own length)
    rate(t){ return cur?speed(cur.w,t):1; },
    end(){ return cur?cur.w.S[cur.w.S.length-1]:null; },
    // the scene time at which each character of the couplet on stage is spoken (line 1 then line 2), or null when the voice does not lead
    times(){ return cur?[...cur.e[4],...(cur.e[5]||[])].map(v=>toScene(cur.w,v/100-LEAD)):null; },
    // where the clip should stand now, in seconds (for tests)
    pos(){ return cur?toVoice(cur.w,state.t)-cur.t0:null; },
    toggle(){ if(!Object.keys(M).length) return; on=!on; try{ localStorage.setItem('poems.voice',on?'1':'0'); }catch(e){} ui(); tick(); }
  };
})();
