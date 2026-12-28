#!/usr/bin/env bash
# Monta en paralelo los anuncios indicados (o todos los que tengan sus planos): fotogramas → render (con caché) → mezcla → estado.
set -euo pipefail
cd "$(dirname "$0")/.."
node pipeline/build.mjs prep-vo >/dev/null
node pipeline/build.mjs frames
IDS="${*:-$(node -e '
import("./ads/index.mjs").then(async({ADS})=>{const {CLIPS}=await import("./ads/clips.mjs");const fs=await import("node:fs");const real=i=>CLIPS[i]?.alias?real(CLIPS[i].alias):i;
console.log(ADS.filter(a=>a.scenes.every(s=>[].concat(s.clip||[],(s.parts||[]).flatMap(p=>p.clip||[])).every(c=>fs.existsSync("assets/clips/"+real(c)+".mp4")))).map(a=>a.id).join(" "))})')}"
echo "anuncios: $IDS"
# dos procesos, cada uno renderiza su mitad en serie (tres navegadores en paralelo fallaban al cerrar)
A=$(echo $IDS | tr ' ' '\n' | awk 'NR%2==1' | tr '\n' ' '); B=$(echo $IDS | tr ' ' '\n' | awk 'NR%2==0' | tr '\n' ' ')
node pipeline/build.mjs render $A & P1=$!; [ -n "$B" ] && node pipeline/build.mjs render $B; wait $P1 || true
node pipeline/build.mjs mix $IDS
node pipeline/status.mjs >/dev/null
