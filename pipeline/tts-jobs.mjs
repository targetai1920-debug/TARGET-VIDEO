// Prepara las tareas de voz local de un idioma: N tomas por frase (semillas distintas) → work/<idioma>/takes
// Uso: TMA_LANG=nl node pipeline/tts-jobs.mjs <salida.json> <semillas "1,2,3"> <cfg> [claves "a,b"]
import fs from 'node:fs';
import { voLines } from './vo-list.mjs';
import { LANG, WORK } from '../ads/index.mjs';
const [out, seeds = '1,2', cfg = '0.3', keys = ''] = process.argv.slice(2);
// Referencia de voz: dos locuciones limpias de la propia campaña en inglés (voz «Willow»).
const ref = ['work/vo/db7f749903.wav', 'work/vo/9793c5a9ea.wav'];
// Pronunciación: hablante nativo de Países Bajos (corpus FLEURS, Google, CC BY 4.0). Solo guía el acento, no se oye.
const accent = 'assets/audio/ref/nl-nativo.wav';
const only = keys ? new Set(keys.split(',')) : null; const jobs = [];
for (const s of seeds.split(',')) for (const l of voLines()) if ((!only || only.has(l.key)) && (+s < 3 || only || l.text.length < 32)) jobs.push({ out: `${WORK}/takes/${l.key}_${s}.wav`, key: l.key, text: l.text, seed: +s, cfg: +cfg });
fs.writeFileSync(out, JSON.stringify({ ref, accent, mode: process.env.TMA_VOICE_MODE || 'tok', lang: LANG, jobs }, null, 1)); console.log(jobs.length, 'tomas');
