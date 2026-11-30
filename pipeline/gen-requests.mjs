// Vuelca las peticiones de generación (imágenes y vídeos) a JSON para que el operador las envíe a Higgsfield.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CLIPS, STYLE, MOTION } from '../ads/clips.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dur = fs.existsSync(path.join(ROOT, 'work/clip-durations.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'work/clip-durations.json'))) : {};
const images = [], videos = [];
for (const [id, c] of Object.entries(CLIPS)) { if (c.alias) continue;
  images.push({ clip: id, ref: c.ref || null, prompt: `${STYLE} Scene: ${c.img}` });
  videos.push({ clip: id, duration: Math.min(dur[id] || 5, { c01b: 8, c08b: 9 }[id] || 99), prompt: `${c.mot} ${MOTION}` }); }
fs.writeFileSync(path.join(ROOT, 'work/image-requests.json'), JSON.stringify(images, null, 1));
fs.writeFileSync(path.join(ROOT, 'work/video-requests.json'), JSON.stringify(videos, null, 1));
console.log('imágenes', images.length, 'vídeos', videos.length, 'segundos', videos.reduce((a, v) => a + v.duration, 0));
