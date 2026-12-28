// Lista las líneas de locución únicas (clave = hash corto del texto) para generarlas una sola vez.
import { ADS } from '../ads/index.mjs';
import { createHash } from 'node:crypto';
export const voKey = (t) => createHash('sha1').update(t).digest('hex').slice(0, 10);
export function voLines() {
  const m = new Map();
  for (const ad of ADS) for (const s of ad.scenes) for (const t of [].concat(s.vo || [])) { const k = voKey(t); if (!m.has(k)) m.set(k, { key: k, text: t, ads: [] }); m.get(k).ads.push(ad.id); }
  return [...m.values()];
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const L = voLines(); let words = 0;
  L.forEach((l, i) => { words += l.text.split(/\s+/).length; console.log(i, l.key, JSON.stringify(l.text)); });
  console.log('lines', L.length, 'words', words);
  for (const ad of ADS) { const w = ad.scenes.reduce((a, s) => a + [].concat(s.vo || []).join(' ').split(/\s+/).filter(Boolean).length, 0); console.log(ad.id, ad.slug, w, 'words ≈', (w / 2.5 + ad.scenes.length * 0.3 + 1.3).toFixed(0) + 's'); }
}
