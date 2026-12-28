// Guiones comparados inglés / neerlandés / español → docs/guiones-nl.md (para revisión de un nativo)
import fs from 'node:fs';
import { ADS as EN } from '../ads/ads.mjs';
import { ADS as NL } from '../ads/ads-nl.mjs';
const clean = (t) => String(t).replace(/\*\*/g, '').replace(/\|/g, '/');
const shown = (g) => [g.text, g.sub, g.title, g.label, g.line, ...(g.rows || []).map((r) => r.label), ...(g.items || []).map((i) => i.label || i), g.a?.label, g.b?.label].filter(Boolean).map(clean).join(' · ');
let o = '# Guiones en neerlandés (v3-nl)\n\nTraducción de los 20 anuncios de la v3. Mismo contenido, mismo orden y mismas cifras. «En pantalla» son los rótulos; los subtítulos son la locución palabra por palabra.\n';
NL.forEach((ad, i) => {
  o += `\n## ${ad.id} · ${ad.slug}\n\n| Inglés (v3) | Neerlandés | Español | En pantalla |\n|---|---|---|---|\n`;
  ad.scenes.forEach((s, k) => { const e = EN[i].scenes[k]; const j = (v) => [].concat(v || []).map(clean).join(' ') || '—'; o += `| ${j(e.vo)} | ${j(s.vo)} | ${clean(e.es || '—')} | ${[...(s.gfx || []), ...(s.parts || []).flatMap((p) => p.gfx || [])].map(shown).filter(Boolean).join(' · ') || '—'} |\n`; });
});
fs.writeFileSync(new URL('../docs/guiones-nl.md', import.meta.url), o); console.log('docs/guiones-nl.md', o.split('\n').length, 'líneas');
