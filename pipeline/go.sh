#!/usr/bin/env bash
# Monta en paralelo los anuncios indicados (o todos los que tengan sus planos): fotogramas → render (con caché) → mezcla → estado.
set -euo pipefail
cd "$(dirname "$0")/.."
node pipeline/build.mjs prep-vo >/dev/null
node pipeline/build.mjs frames
IDS="${*:-$(node -e '
import("./ads/ads.mjs").then(async({ADS})=>{const {CLIPS}=await import("./ads/clips.mjs");const fs=await import("node:fs");const real=i=>CLIPS[i]?.alias?real(CLIPS[i].alias):i;
console.log(ADS.filter(a=>a.scenes.every(s=>!s.clip||fs.existsSync("assets/clips/"+real(s.clip)+".mp4"))).map(a=>a.id).join(" "))})')}"
echo "anuncios: $IDS"
echo $IDS | tr ' ' '\n' | xargs -P 3 -I{} node pipeline/build.mjs render {}
node pipeline/build.mjs mix $IDS
node pipeline/status.mjs >/dev/null
