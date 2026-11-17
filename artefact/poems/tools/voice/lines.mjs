// The text the voice reads: every poem's couplets, split into lines the way prepare() in js/player.js splits them.
//
//   node tools/voice/lines.mjs > lines.json
//
// → [{n, title, c:[{l:[line1, line2?], p:[punct1, punct2?], en:[english1, english2], cps, dur}]}]
// cps and dur are the scene's writing speed (seconds per character) and length; the uniform beats follow from them.
import fs from 'fs';
import vm from 'vm';
import path from 'path';

const ROOT = new URL('../../', import.meta.url).pathname;
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const SPLIT = /[，。？！；、：]/;

const ctx = vm.createContext({});
const files = [...read('index.html').matchAll(/<script src="(data\/[^"]+)"><\/script>/g)].map(m => m[1]);
for (const f of files) vm.runInContext(read(f).replace(/^'use strict';/, '') + (f.endsWith('helpers.js') ? '\nthis.DIRP=DIRP;' : ''), ctx, { filename: f });

const out = [];
for (const p of ctx.DIRP) {
  const lines = p.text.split(SPLIT).map(x => x.trim()).filter(Boolean), punct = [];
  p.text.replace(/[^，。？！；、：]+([，。？！；、：])/g, (_, q) => { punct.push(q); return _; });
  out.push({ n: p.n, title: p.title, c: p.c.map((c, i) => ({
    l: lines.slice(i * 2, i * 2 + 2), p: punct.slice(i * 2, i * 2 + 2), en: [c[0], c[1]],
    cps: (c[4] && c[4].cps) || .48, dur: (c[4] && c[4].dur) || 14 })) });
}

// the two hand-painted poems: their lines are literals in their own files; their scenes set no cps, so the inscription
// is written at buildIns' default of .38
for (const [n, f] of [[94, 'js/poems/taibai.js'], [95, 'js/poems/yansheng.js']]) {
  const src = read(f), lines = vm.runInNewContext(/\n\s*lines:(\[[^\]]+\])/.exec(src)[1]);
  const obj = src.slice(src.search(/\nconst (TAIBAI|YANSHENG)\s*=/)), ens = [...obj.matchAll(/en:(\[(?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|[\s,])+\])/g)].map(m => vm.runInNewContext(m[1]));
  const durs = [...src.matchAll(/side:'(?:left|right)', dur:(\d+)/g)].map(m => +m[1]);
  out.push({ n, title: /\n\s*title:'([^']+)'/.exec(obj)[1], c: durs.map((dur, i) => ({
    l: lines.slice(i * 2, i * 2 + 2), p: ['，', '。'], en: ens[i] || ['', ''], cps: .38, dur })) });
}
out.sort((a, b) => a.n - b.n);
for (const p of out) for (const c of p.c) if (!c.l.length || c.l.length !== c.p.length) throw new Error(`No. ${p.n}: a couplet without its lines or punctuation`);
process.stdout.write(JSON.stringify(out));
