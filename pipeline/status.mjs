// Inventario único: genera assets/catalogo.json (recursos con huella) y docs/estado.md (estado por vídeo).
// Lee los manifiestos existentes; no duplica información que ya vive en ads/ o docs/estrategia.md.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { execFileSync } from 'node:child_process';
import { ADS } from '../ads/ads.mjs'; import { CLIPS } from '../ads/clips.mjs'; import { voKey } from './vo-list.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const P = (...a) => path.join(ROOT, ...a);
const VERSION = process.env.TMA_VERSION || 'v3';
const J = (f) => (fs.existsSync(P(f)) ? JSON.parse(fs.readFileSync(P(f))) : {});
const sha = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16);
const real = (id) => (CLIPS[id]?.alias ? real(CLIPS[id].alias) : id);
const prev = J('assets/catalogo.json'); const prevBy = Object.fromEntries((prev.recursos || []).map((r) => [r.ruta, r]));
const probe = (f) => { try { return execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height,r_frame_rate,sample_rate:format=duration', '-of', 'csv=p=0', f]).toString().trim().replace(/\n/g, ' | '); } catch { return ''; } };
const usedBy = {}; const clipsOf = (s) => [].concat(s.clip || [], (s.parts || []).flatMap((p) => p.clip || [])).map(real);
for (const a of ADS) for (const s of a.scenes) { for (const c of clipsOf(s)) (usedBy[c] ??= new Set()).add(a.id); for (const v of [].concat(s.vo || [])) (usedBy['vo:' + voKey(v)] ??= new Set()).add(a.id); (usedBy['music:' + a.music] ??= new Set()).add(a.id); }
const img = J('assets/images/manifest.json'), clp = J('assets/clips/manifest.json'), vo = J('assets/audio/vo/manifest.json');
const rec = []; const add = (id, ruta, desc, proc, usos, estado) => { const f = P(ruta); if (!fs.existsSync(f)) return; const st = fs.statSync(f); const o = prevBy[ruta];
  const same = o && o.bytes === st.size && o.mtime === Math.round(st.mtimeMs); // huella y ffprobe se recalculan solo si el archivo cambió
  rec.push({ id, ruta, descripcion: desc, tecnico: same ? o.tecnico : probe(f), procedencia: proc, usos: [...(usos || [])].sort(), estado: o?.estado && same ? o.estado : estado, sha256: same ? o.sha256 : sha(f), bytes: st.size, mtime: Math.round(st.mtimeMs) }); };
add('logo', 'brand/logo-mark.svg', 'Logotipo (marca) copiado de la web pública', 'web target-media, index.html', ADS.map((a) => a.id), 'seleccionado');
for (const [id, c] of Object.entries(CLIPS)) { if (c.alias) continue;
  add('img:' + id, `assets/images/${id}.png`, c.img.slice(0, 140), `Higgsfield gpt_image_2_6 · job ${img[id]?.job_id || '?'}`, usedBy[id], 'seleccionado');
  add('clip:' + id, `assets/clips/${id}.mp4`, c.mot.slice(0, 140), `Higgsfield magi_2 · job ${clp[id]?.job_id || '?'}`, usedBy[id], 'pendiente de revisión'); }
for (const [k, v] of Object.entries(vo)) add('vo:' + k, `assets/audio/vo/${k}.wav`, v.text, `Higgsfield seed_audio, voz Willow · job ${v.job_id}`, usedBy['vo:' + k], 'medido, no escuchado');
for (const m of ['calm', 'drive', 'curious', 'story']) add('music:' + m, `assets/audio/music/${m}.wav`, `Pista instrumental «${m}»`, 'Higgsfield elevenlabs_music_v2_5', usedBy['music:' + m], 'medido, no escuchado');
for (const s of ['tick', 'pop', 'thud', 'beep', 'rise', 'whoosh']) add('sfx:' + s, `assets/audio/sfx/${s}.wav`, `Efecto de interfaz «${s}»`, 'síntesis local (build.mjs sfx)', ADS.map((a) => a.id), 'medido, no escuchado');
fs.writeFileSync(P('assets/catalogo.json'), JSON.stringify({ nota: 'Consultar antes de generar o descargar. Los recursos seleccionados no se sobrescriben: una modificación es una versión nueva.', recursos: rec }, null, 1));
const has = new Set(rec.map((r) => r.id)); const qc = J('docs/revision.json');
let md = `# Estado de producción (${VERSION})\n\nGenerado por \`node pipeline/status.mjs\`. Recursos: \`assets/catalogo.json\` (${rec.length}). Decisiones comunes: \`docs/estrategia.md\` §2. Guiones: \`docs/guiones.md\`. Consumo: \`docs/consumo.md\`.\n\n| Nº | Vídeo | Locución | Planos | Render | Exportado | Revisión final | Siguiente acción |\n|---|---|---|---|---|---|---|---|\n`;
for (const a of ADS) { const vs = a.scenes.flatMap((s) => [].concat(s.vo || [])); const vok = vs.filter((v) => has.has('vo:' + voKey(v))).length; const cs = [...new Set(a.scenes.flatMap(clipsOf))]; const cok = cs.filter((c) => has.has('clip:' + c)); const miss = cs.filter((c) => !has.has('clip:' + c));
  const r = fs.existsSync(P('work/render', a.id + '.mp4')); const out = `output/${VERSION}/TMA-${a.id}-${a.slug}.mp4`; const e = fs.existsSync(P(out)); const q = qc[a.id];
  const next = vok < vs.length ? 'generar locución' : miss.length ? `esperar planos: ${miss.join(', ')}` : !r ? 'renderizar' : !e ? 'mezclar y exportar' : !q ? 'revisión final de la pieza' : q.estado === 'ok' ? '—' : `corregir: ${q.nota}`;
  md += `| ${a.id} | ${a.slug} | ${vok}/${vs.length} | ${cok.length}/${cs.length} | ${r ? 'sí' : 'no'} | ${e ? 'sí' : 'no'} | ${q ? q.estado + (q.nota ? ' — ' + q.nota : '') : 'pendiente'} | ${next} |\n`; }
fs.writeFileSync(P('docs/estado.md'), md); console.log(md.split('\n').slice(4).join('\n'));
