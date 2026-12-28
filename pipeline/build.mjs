#!/usr/bin/env node
// Montaje de los anuncios de Target Media Analytics. Todo se escribe dentro de este repositorio.
//   node pipeline/build.mjs prep-vo            recorta silencios de las locuciones → work/vo
//   node pipeline/build.mjs sfx                sintetiza efectos de interfaz → assets/audio/sfx
//   node pipeline/build.mjs plan               calcula tiempos y duración necesaria de cada plano
//   node pipeline/build.mjs frames [clip..]    extrae fotogramas de los planos → work/frames
//   node pipeline/build.mjs render <id..|all>  renderiza vídeo mudo → work/render
//   node pipeline/build.mjs mix <id..|all>     mezcla audio y exporta → output/<version>
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ADS, BRAND, UI, LANG, WORK, VO_DIR } from '../ads/index.mjs';
import { CLIPS } from '../ads/clips.mjs';
import { voKey } from './vo-list.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (...a) => path.join(ROOT, ...a);
const FPS = 25, W = 1080, H = 1920;
const VERSION = process.env.TMA_VERSION || (LANG === 'en' ? 'v3' : `v3-${LANG}`);
const STT_PY = LANG === 'en' ? P('work/venv/bin/python') : P('work/venv-fw/bin/python');
const STT_MODEL = LANG === 'en' ? 'small.en' : 'medium';
const TEMPO = +(process.env.TMA_TEMPO || 1.08); // la locución de v1 resultaba lenta
const sh = (cmd, args, opt = {}) => execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28, ...opt }).toString();
const probeDur = (f) => parseFloat(sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));
const fr = (s) => Math.round(s * FPS) / FPS;
const real = (id) => (CLIPS[id]?.alias ? real(CLIPS[id].alias) : id);
const mkdir = (d) => fs.mkdirSync(d, { recursive: true });

// ───────────── locución
const voTexts = () => { const m = new Map(); for (const ad of ADS) for (const s of ad.scenes) for (const t of [].concat(s.vo || [])) m.set(voKey(t), t); return m; };
function prepVo() {
  mkdir(P(WORK, 'vo')); const src = P(VO_DIR); const out = {};
  for (const [k, text] of voTexts()) {
    const i = path.join(src, k + '.wav'), o = P(WORK, 'vo', k + '.wav'), tmp = P(WORK, 'vo', k + '.limpia.wav'), mark = P(WORK, 'vo', k + '.v3');
    if (!fs.existsSync(i)) { console.log('FALTA locución', k, text); continue; }
    if (!fs.existsSync(o) || !fs.existsSync(mark) || fs.statSync(o).mtimeMs < fs.statSync(i).mtimeMs) {
      // 1) limpieza sin cortes en seco (pipeline/vo_clean.py)  2) un 8 % más ágil  3) 48 kHz mono
      sh('python3', [P('pipeline/vo_clean.py'), i, tmp]);
      sh('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-af', `atempo=${TEMPO},aresample=48000,apad=pad_dur=0.05`, '-ac', '1', '-c:a', 'pcm_s16le', o]);
      fs.rmSync(tmp); fs.writeFileSync(mark, '');
    }
    out[k] = probeDur(o);
  }
  fs.writeFileSync(P(WORK, 'vo/durations.json'), JSON.stringify(out, null, 1));
  console.log('locuciones listas:', Object.keys(out).length);
  return out;
}
// Transcribe las locuciones YA PROCESADAS y las compara con el guion (detecta frases dañadas) y
// guarda los tiempos de cada palabra para subtítulos y cortes.
function verifyVo() {
  const files = [...voTexts().keys()].map((k) => `${WORK}/vo/${k}.wav`).filter((f) => fs.existsSync(P(f)));
  console.log(execFileSync(STT_PY, [P('pipeline/stt.py'), `${WORK}/stt_clean.json`, STT_MODEL, ...files], { cwd: ROOT, maxBuffer: 1 << 28 }).toString().trim());
  // quita sonidos que no son palabras, vuelve a transcribir lo cambiado y actualiza duraciones
  const junk = LANG === 'en' ? [P('pipeline/vo_dejunk.py'), `${WORK}/stt_clean.json`, `${WORK}/vo`] : [P('pipeline/vo_tail.py'), `${WORK}/stt_clean.json`, `${WORK}/vo`, `${VO_DIR}/manifest.json`];
  console.log(execFileSync(LANG === 'en' ? 'python3' : STT_PY, junk, { cwd: ROOT, maxBuffer: 1 << 28 }).toString().trim());
  console.log(execFileSync(STT_PY, [P('pipeline/stt.py'), `${WORK}/stt_clean.json`, STT_MODEL, ...files], { cwd: ROOT, maxBuffer: 1 << 28 }).toString().trim());
  const d = {}; for (const k of voTexts().keys()) if (fs.existsSync(P(WORK, 'vo', k + '.wav'))) d[k] = probeDur(P(WORK, 'vo', k + '.wav')); fs.writeFileSync(P(WORK, 'vo/durations.json'), JSON.stringify(d, null, 1));
  console.log(execFileSync(STT_PY, [P('pipeline/stt_check.py'), `${WORK}/stt_clean.json`, `${WORK}/vo`], { cwd: ROOT, maxBuffer: 1 << 28 }).toString().trim());
}
// Detecta los cruces de la línea de conteo de cada plano con zona → assets/zones.json
function zones() {
  const out = {};
  for (const [c, v] of Object.entries(CLIPS)) if (v.line) {
    const r = JSON.parse(sh('python3', [P('pipeline/crossings.py'), P('work/frames', c), ...v.line.flat().map(String)]));
    out[c] = { zone: v.zone, line: v.line, seconds: +(r.frames / FPS).toFixed(2), events: r.events }; console.log('zona', c, r.events.length, 'cruces');
  }
  fs.writeFileSync(P('assets/zones.json'), JSON.stringify(out, null, 1));
}

// ───────────── efectos de interfaz (síntesis local, deterministas)
function makeSfx() {
  const d = P('assets/audio/sfx'); mkdir(d);
  const defs = {
    tick: ["aevalsrc='0.55*exp(-70*t)*sin(2*PI*1500*t)+0.25*exp(-90*t)*sin(2*PI*3000*t)':d=0.09:s=48000", ''],
    pop: ["aevalsrc='0.7*exp(-28*t)*sin(2*PI*(520-900*t)*t)':d=0.16:s=48000", ''],
    thud: ["aevalsrc='0.8*exp(-22*t)*sin(2*PI*(150-200*t)*t)':d=0.2:s=48000", ''],
    beep: ["aevalsrc='0.4*exp(-18*t)*sin(2*PI*880*t)':d=0.14:s=48000", ''],
    rise: ["aevalsrc='0.28*sin(2*PI*(260+520*t)*t)':d=0.55:s=48000", 'afade=t=in:d=0.12,afade=t=out:st=0.3:d=0.25'],
    whoosh: ['anoisesrc=d=0.42:c=pink:r=48000:a=0.5', 'bandpass=f=1400:w=1800,afade=t=in:d=0.2,afade=t=out:st=0.2:d=0.22'],
  };
  for (const [n, [src, af]] of Object.entries(defs)) sh('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', src, ...(af ? ['-af', af] : []), '-ac', '1', '-c:a', 'pcm_s16le', path.join(d, n + '.wav')]);
  console.log('sfx listos');
}

// ───────────── tiempos
const normTok = (w) => String(w).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]/g, '');
// Tiempos de cada palabra del texto mostrado, relativos al inicio de la locución. Si hay transcripción
// se alinean con ella (subsecuencia común más larga); las palabras sin pareja se interpolan.
function timedWords(text, key, dur, STT) {
  const disp = text.split(/\s+/).filter(Boolean); const ww = STT[`${WORK}/vo/${key}.wav`]?.words;
  const prop = () => { const tot = disp.reduce((a, w) => a + w.length + 1, 0); let t = 0; return disp.map((w) => { const d = (dur * (w.length + 1)) / tot; const o = { w, s: t, e: t + d }; t += d; return o; }); };
  if (!ww || !ww.length) return prop();
  const a = disp.map(normTok), b = ww.map((w) => normTok(w.w)); const n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const map = new Array(n).fill(-1); let i = 0, j = 0; while (i < n && j < m) { if (a[i] === b[j]) { map[i] = j; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  if (map.filter((x) => x >= 0).length < n * 0.5) return prop();
  const out = disp.map((w, k) => (map[k] >= 0 ? { w, s: ww[map[k]].s, e: ww[map[k]].e } : { w, s: null, e: null }));
  for (let k = 0; k < n; k++) if (out[k].s == null) { let p = k - 1, q = k; while (q < n && out[q].s == null) q++; const t0 = p >= 0 ? out[p].e : 0, t1 = q < n ? out[q].s : dur; const cnt = q - k; for (let r = k; r < q; r++) { out[r].s = t0 + ((t1 - t0) * (r - k)) / cnt; out[r].e = t0 + ((t1 - t0) * (r - k + 1)) / cnt; } k = q - 1; }
  return out;
}
const CAP_MAX = 26;
// palabras que no deben quedar colgando al final de un subtítulo (artículos, preposiciones, enlaces)
const LOOSE = [[/^(een|één|de|a|an|the)$/i, 60], [/^(het|jouw|mijn|zijn|ons|onze|van|voor|naar|op|in|aan|om|met|en|of|er|your|my|our|of|to|for|on|and|or)$/i, 30], [/^(je|niet|te|how|hoe)$/i, 12]];
const loose = (w) => (LOOSE.find(([re]) => re.test(w)) || [0, 0])[1];
function chunkCaps(words) {
  const chunks = []; const len = (a) => a.map((x) => x.w).join(' ').length;
  // 1) por puntuación; 2) cada tramo largo se reparte en trozos parecidos, para no dejar una palabra suelta al final
  const segs = []; let cur = [];
  for (const w of words) { cur.push(w); if (/[.?!:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 2)) { segs.push(cur); cur = []; } }
  if (cur.length) segs.push(cur);
  for (const seg of segs) {
    const n = seg.length, ideal = len(seg) / Math.ceil(len(seg) / CAP_MAX); const best = new Array(n + 1).fill(Infinity), prev = new Array(n + 1).fill(0); best[0] = 0;
    for (let b = 1; b <= n; b++) for (let a = 0; a < b; a++) { const l = len(seg.slice(a, b)); const cost = best[a] + (l - ideal) ** 2 + (l > CAP_MAX && b - a > 1 ? 1e4 : 0) + (b < n ? loose(seg[b - 1].w) : 0); if (cost < best[b]) { best[b] = cost; prev[b] = a; } }
    const out = []; for (let b = n; b > 0; b = prev[b]) out.unshift(seg.slice(prev[b], b)); chunks.push(...out);
  }
  const caps = chunks.map((c) => ({ t0: Math.max(0, c[0].s - 0.04), t1: c[c.length - 1].e + 0.18, text: c.map((x) => x.w).join(' ') }));
  for (let i = 0; i + 1 < caps.length; i++) if (caps[i + 1].t0 - caps[i].t1 < 0.45) caps[i].t1 = caps[i + 1].t0; else caps[i].t1 = Math.min(caps[i].t1 + 0.1, caps[i + 1].t0);
  return caps;
}
function minDur(sc) {
  let m = 0; for (const g of sc.gfx || []) {
    const v = { hud: () => Math.max(...g.rows.map((r, k) => r.at ?? 0.25 + k * 0.7)) + 1.1, zone: () => 2.3, tiles: () => Math.max(...g.items.map((i, k) => i.at ?? 0.3 + k * 0.9)) + 1.4, checklist: () => (g.at ?? 0.35) + (g.items.length - 1) * (g.step ?? 1) + 1.0, hours: () => 2.6, compare: () => (g.sub ? 3.6 : 2.6), report: () => 3.2, steps: () => 3.0, split: () => (g.b.at ?? 0.3) + 2.2, demo: () => 4.0, dots: () => 4.6, price: () => 2.4, end: () => 3.0, bigtext: () => 2.2, funnel: () => 1.8 }[g.t];
    if (v) m = Math.max(m, v());
  } return m;
}
const DATA_GFX = ['hours', 'compare', 'report', 'tiles', 'demo', 'steps', 'split'];
const DEVICES = ['dev1', 'dev2'];
function plan(silent) {
  const J = (f, d) => (fs.existsSync(P(f)) ? JSON.parse(fs.readFileSync(P(f))) : d);
  const vo = J(`${WORK}/vo/durations.json`, {}), STT = J(`${WORK}/stt_clean.json`, {}), ZONES = J('assets/zones.json', {});
  const out = {}; const nfr = (r) => { const dir = P('work/frames', r); return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.jpg')).length : 0; };
  for (const [ai, ad] of ADS.entries()) {
    let t = 0; const scenes = []; const off = {};
    const firstSrc = ad.scenes.find((s) => s.clip || s.parts); const first = real([].concat(firstSrc.clip ?? firstSrc.parts[0].clip)[0]);
    ad.scenes.forEach((s, i) => {
      const isEnd = !!s.end; const lead = isEnd ? 0.3 : i === 0 ? 0.04 : 0.08; const lines = [].concat(s.vo || []);
      // locución: una o varias tomas seguidas (el cierre lleva su frase + la llamada a la acción común)
      let vt = lead; const vos = []; let words = [];
      lines.forEach((text, li) => { const key = voKey(text); const d = vo[key] ?? text.split(/\s+/).length / 2.9; vos.push({ key, rel: vt, dur: d }); words = words.concat(timedWords(li === 0 && s.cap ? s.cap : text, key, d, STT).map((w) => ({ w: w.w, s: w.s + vt, e: w.e + vt }))); vt += d + 0.18; });
      const vd = lines.length ? vt - 0.18 - lead : 0;
      let dur = lines.length ? lead + vd + (s.tail ?? 0.14) : s.dur; if (!s.parts) dur = Math.max(dur, minDur(s)); dur = fr(dur);
      // partes: varios planos con sus gráficos bajo una misma frase; el corte cae al terminar la palabra indicada
      const parts = s.parts || [s]; const cuts = [0];
      if (s.parts) s.parts.slice(0, -1).forEach((p, pi) => { let c = null; if (p.until) { const wi = words.findIndex((x) => normTok(x.w).startsWith(normTok(p.until))); if (wi >= 0) c = words[wi + 1] ? (words[wi].e + words[wi + 1].s) / 2 : words[wi].e + 0.07; } if (c == null) c = (dur * (pi + 1)) / s.parts.length; cuts.push(fr(Math.min(Math.max(c, cuts[cuts.length - 1] + 0.6), dur - 0.6))); });
      cuts.push(dur);
      const allCaps = lines.length && s.caption !== false ? chunkCaps(words) : [];
      parts.forEach((p, pi) => {
        const a = cuts[pi], b = cuts[pi + 1]; const gfx = p.gfx || [];
        const sc = { start: fr(t + a), dur: fr(b - a), dim: !!p.dim, gfx, vos: pi === 0 ? vos.map((v) => ({ key: v.key, at: fr(t + v.rel), dur: v.dur })) : [], caps: [], zoomIn: (i + pi) % 2 === 0 };
        const noCap = s.caption === false || (s.caption !== true && gfx.some((g) => ['hook', 'bigtext', 'quote'].includes(g.t)));
        if (!noCap) sc.caps = allCaps.filter((c) => (s.parts ? c.t0 + 0.12 >= a && c.t0 + 0.12 < b : c.t1 > a + 0.05 && c.t0 < b - 0.05)).map((c) => ({ t0: +(t + Math.max(c.t0, a)).toFixed(3), t1: +(t + Math.min(c.t1, b)).toFixed(3), text: c.text }));
        // imagen: planos indicados, tablet en escena para gráficos de datos, o el plano principal en el cierre
        let clips = p.clip ? [].concat(p.clip).map(real) : null; const zg = gfx.find((g) => g.t === 'zone');
        if (!clips && isEnd) clips = [first];
        if (!clips && !p.plain && gfx.some((g) => DATA_GFX.includes(g.t))) { const d = DEVICES[(ai + i) % 2]; clips = [d]; sc.screenQuad = CLIPS[d].screen; }
        if (clips) {
          const fixed = !!zg || !!sc.screenQuad || isEnd || !!s.parts; const nShots = fixed ? 1 : Math.max(clips.length, Math.ceil(sc.dur / 2.2)); const each = sc.dur / nShots; sc.clipIds = clips; sc.shots = [];
          for (let k = 0; k < nShots; k++) { const c = clips[k % clips.length]; const n = nfr(c); const L = n / FPS || 1; const visit = Math.floor(k / clips.length);
            off[c] = off[c] ?? 0; let from = off[c] % Math.max(0.1, L - each);
            if (zg && ZONES[c]) { // la ventana del plano con más cruces visibles, para que el contador tenga qué contar
              const ev = ZONES[c].events; let best = 0, bestN = -1;
              for (let s0 = 0; s0 <= Math.max(0, L - each - 0.04); s0 += 0.1) { const cnt = ev.filter((e) => e.t >= s0 + 0.55 && e.t <= s0 + each - 0.3).length; if (cnt > bestN) { bestN = cnt; best = s0; } }
              from = best; sc.zone = { quad: ZONES[c].zone, line: ZONES[c].line, events: ev.filter((e) => e.t >= from + 0.55 && e.t <= from + each - 0.3).map((e) => ({ t: +(e.t - from).toFixed(2), x: e.x, y: e.y })) };
            }
            sc.shots.push({ dir: 'file://' + P('work/frames', c), n, from: +from.toFixed(3), speed: 1, t0: +(k * each).toFixed(3), dur: each, z: fixed ? 1 : [1, 1.2, 1.1][visit % 3], ox: 50, oy: visit % 2 ? 36 : 44 });
            off[c] += each; }
        }
        scenes.push(sc);
      });
      t += dur;
    });
    out[ad.id] = { id: ad.id, slug: ad.slug, fps: FPS, W, H, dur: fr(t), story: !!ad.story, music: ad.music === 'calm' && !['12', '16'].includes(ad.id) ? 'drive' : ad.music, scenes, ui: UI, brand: { ...BRAND, logoSvg: fs.readFileSync(P('brand/logo-mark.svg'), 'utf8') } };
  }
  mkdir(P(WORK, 'timelines')); for (const [id, tl] of Object.entries(out)) fs.writeFileSync(P(WORK, 'timelines', id + '.json'), JSON.stringify(tl));
  if (!silent) { for (const tl of Object.values(out)) { const cuts = tl.scenes.reduce((a, s) => a + (s.shots ? s.shots.length : 1), 0); console.log(tl.id, tl.slug.padEnd(22), tl.dur.toFixed(1) + 's', cuts + ' planos', (tl.dur / cuts).toFixed(1) + 's/plano', tl.dur < 15 || tl.dur > 60 ? '  ⚠ FUERA DE 15–60s' : ''); } }
  return out;
}

// ───────────── fotogramas de los planos
function frames(ids) {
  const all = ids.length ? ids : Object.keys(CLIPS).filter((c) => !CLIPS[c].alias);
  for (const c of all) {
    const src = P('assets/clips', c + '.mp4'); if (!fs.existsSync(src)) { console.log('falta plano', c); continue; }
    const dir = P('work/frames', c); if (fs.existsSync(dir) && fs.statSync(dir).mtimeMs > fs.statSync(src).mtimeMs && fs.readdirSync(dir).length) continue;
    fs.rmSync(dir, { recursive: true, force: true }); mkdir(dir);
    sh('ffmpeg', ['-y', '-v', 'error', '-i', src, '-vf', `fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W}:${H}`, '-q:v', '2', path.join(dir, '%05d.jpg')]);
    console.log('fotogramas', c, fs.readdirSync(dir).length);
  }
}

// ───────────── render
async function render(ids) {
  const tls = plan(true); const require = createRequire(import.meta.url); const { chromium } = require('playwright');
  mkdir(P(WORK, 'render')); const browser = await chromium.launch();
  for (const id of ids) {
    const tl = tls[id]; if (!tl) { console.log('no existe', id); continue; }
    const missing = tl.scenes.flatMap((s) => (s.shots || []).filter((x) => !x.n).map((x) => x.dir.split('/').pop())); if (missing.length) { console.log(id, 'faltan planos:', [...new Set(missing)].join(', ')); continue; }
    // Caché por entradas reales: guion+tiempos, plantilla gráfica y contenido (tamaño+fecha) de cada plano usado.
    const sig = createHash('sha256').update(JSON.stringify(tl)).update(['index.html', 'style.css', 'gfx.js'].map((f) => fs.readFileSync(P('pipeline/template', f), 'utf8')).join('')).update([...new Set(tl.scenes.flatMap((s) => s.clipIds || []))].map((c) => { const st = fs.statSync(P('assets/clips', c + '.mp4')); return c + st.size + Math.round(st.mtimeMs); }).join('|')).digest('hex');
    const sigF = P(WORK, 'render', id + '.sig');
    if (!process.env.TMA_FORCE && !process.env.TMA_DRAFT && fs.existsSync(sigF) && fs.readFileSync(sigF, 'utf8') === sig && fs.existsSync(P(WORK, 'render', id + '.mp4'))) { console.log('render', id, 'sin cambios → se reutiliza'); continue; }
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => console.log('pageerror', id, e.message));
    await page.goto('file://' + P('pipeline/template/index.html')); await page.evaluate(() => document.fonts.ready);
    const sfx = await page.evaluate((t) => window.build(t), tl);
    fs.writeFileSync(P(WORK, 'timelines', id + '.sfx.json'), JSON.stringify(sfx));
    const out = P(WORK, 'render', id + '.mp4'); const total = Math.round(tl.dur * FPS);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((r) => ff.on('close', r)); const t0 = Date.now();
    const cdp = await page.context().newCDPSession(page); // captura directa: mismos bytes que page.screenshot y más del doble de rápida
    for (let i = 0; i < total; i++) {
      await page.evaluate((n) => window.setFrame(n), i);
      const buf = Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 96, optimizeForSpeed: true })).data, 'base64');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await done; await page.close();
    if (!process.env.TMA_DRAFT) fs.writeFileSync(sigF, sig);
    console.log('render', id, tl.slug, tl.dur + 's', total + ' fotogramas', ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await browser.close();
}

// ───────────── hoja de contacto: un fotograma por escena (control de calidad rápido)
async function stills(ids) {
  const tls = plan(true); const require = createRequire(import.meta.url); const { chromium } = require('playwright');
  mkdir(P(WORK, 'stills')); const browser = await chromium.launch();
  for (const id of ids) {
    const tl = tls[id]; tl.scenes.forEach((s) => { if (s.shots && s.shots.some((x) => !x.n)) { delete s.shots; delete s.screenQuad; delete s.zoneQuad; } });
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 0.5 });
    page.on('pageerror', (e) => console.log('pageerror', id, e.message));
    await page.goto('file://' + P('pipeline/template/index.html')); await page.evaluate((t) => window.build(t), tl);
    const files = [];
    for (const [i, s] of tl.scenes.entries()) { await page.evaluate((n) => window.setFrame(n), Math.round((s.start + s.dur - 0.12) * FPS)); const f = P(WORK, 'stills', `${id}_${i}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 85 }); files.push(f); }
    sh('ffmpeg', ['-y', '-v', 'error', ...files.flatMap((f) => ['-i', f]), '-filter_complex', files.length > 1 ? `hstack=inputs=${files.length}` : 'null', P(WORK, 'stills', id + '.jpg')]);
    files.forEach((f) => fs.rmSync(f)); await page.close(); console.log('stills', id, tl.dur + 's');
  }
  await browser.close();
}

// ───────────── mezcla
function mix(ids) {
  const tls = plan(true); mkdir(P('output', VERSION));
  for (const id of ids) {
    const tl = tls[id]; const vid = P(WORK, 'render', id + '.mp4'); if (!fs.existsSync(vid) || !fs.existsSync(P(WORK, 'render', id + '.sig'))) { console.log('sin render verificado', id, '→ no se exporta'); continue; }
    // efectos: solo los discretos (tic de contador, pop). Los de ruido (whoosh, barrido) se quitaron: podían sonar a audio dañado.
    const sfx = JSON.parse(fs.readFileSync(P(WORK, 'timelines', id + '.sfx.json'))).filter((e) => e.t < tl.dur - 0.05 && !['whoosh', 'rise'].includes(e.type));
    const inputs = ['-i', vid]; const fc = []; let n = 1; const voL = [], fxL = [];
    for (const sc of tl.scenes) for (const v of sc.vos || []) { inputs.push('-i', P(WORK, 'vo', v.key + '.wav')); fc.push(`[${n}:a]adelay=${Math.round(v.at * 1000)}:all=1[v${n}]`); voL.push(`[v${n}]`); n++; }
    const gain = { tick: 0.1, pop: 0.13, thud: 0.15, beep: 0.15 };
    for (const e of sfx) { inputs.push('-i', P('assets/audio/sfx', e.type + '.wav')); fc.push(`[${n}:a]volume=${gain[e.type]},adelay=${Math.round(e.t * 1000)}:all=1[f${n}]`); fxL.push(`[f${n}]`); n++; }
    fc.push(`${voL.join('')}amix=inputs=${voL.length}:normalize=0,apad=whole_dur=${tl.dur},asplit=2[vo][key]`);
    fc.push(fxL.length ? `${fxL.join('')}amix=inputs=${fxL.length}:normalize=0,apad=whole_dur=${tl.dur}[fx]` : `anullsrc=r=48000:cl=mono,atrim=0:${tl.dur}[fx]`);
    const mus = P('assets/audio/music', tl.music + '.wav'); let last = '[vo][fx]amix=inputs=2:normalize=0';
    if (fs.existsSync(mus)) {
      inputs.push('-stream_loop', '-1', '-i', mus);
      fc.push(`[${n}:a]aresample=48000,pan=mono|c0=0.5*c0+0.5*c1,atrim=0:${tl.dur},volume=0.27,afade=t=in:d=0.25,afade=t=out:st=${(tl.dur - 1.4).toFixed(2)}:d=1.4[m0]`);
      fc.push(`[m0][key]sidechaincompress=threshold=0.02:ratio=5:attack=40:release=420:makeup=1[mu]`);
      last = '[vo][fx][mu]amix=inputs=3:normalize=0';
    } else { fc.push('[key]anullsink'); console.log('  (sin música para', id, tl.music + ')'); }
    // Nivel: se mide la mezcla (mono) y se aplica UNA ganancia fija. -17 LUFS en mono equivale a -14 LUFS al duplicarla a estéreo.
    // (El normalizador dinámico anterior variaba el volumen durante el anuncio.)
    const pre = `${last},atrim=0:${tl.dur}`; let g = 0;
    { const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...inputs, '-filter_complex', [...fc, `${pre},ebur128[m]`].join(';'), '-map', '[m]', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 28 }); const mm = [...String(r.stderr).matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop(); if (mm) g = -17 - parseFloat(mm[1]); else console.log('  aviso: no se pudo medir el nivel de', id); }
    fc.push(`${pre},volume=${g.toFixed(2)}dB,alimiter=limit=0.84:attack=3:release=60:level=disabled,aresample=48000,pan=stereo|c0=c0|c1=c0[a]`);
    const out = P('output', VERSION, `TMA-${id}-${tl.slug}.mp4`);
    try { sh('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', fc.join(';'), '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(tl.dur), '-movflags', '+faststart', out]); } catch (e) { console.log('FALLO mezcla', id, String(e.stderr || e.message).split('\n').filter((l) => /rror|No such|Invalid/.test(l)).slice(0, 3).join(' | ').slice(0, 300)); continue; }
    console.log('exportado', path.relative(ROOT, out), probeDur(out).toFixed(2) + 's');
  }
}

const [cmd, ...rest] = process.argv.slice(2);
const idsOf = (a) => (a[0] === 'all' || !a.length ? ADS.map((x) => x.id) : a);
if (cmd === 'prep-vo') prepVo();
else if (cmd === 'sfx') makeSfx();
else if (cmd === 'plan') plan(false);
else if (cmd === 'frames') frames(rest);
else if (cmd === 'render') await render(idsOf(rest));
else if (cmd === 'mix') mix(idsOf(rest));
else if (cmd === 'stills') await stills(idsOf(rest));
else if (cmd === 'verify-vo') verifyVo();
else if (cmd === 'zones') zones();
else console.log('uso: build.mjs prep-vo | sfx | plan | frames [clips] | render <ids|all> | mix <ids|all>');
