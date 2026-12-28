#!/usr/bin/env bash
# Prepara tomas alternativas para compararlas: limpieza + ritmo (igual que prep-vo) → <carpeta>/<clave>_<toma>.wav
# Uso: tts_best.sh <carpeta-tomas> <carpeta-salida> <clave>...
set -euo pipefail; cd "$(dirname "$0")/.."; T=$1; O=$2; shift 2; mkdir -p "$O"
for k in "$@"; do for f in "$T/$k"_*.wav; do b=$(basename "$f" .wav); [ -s "$O/$b.wav" ] && [ "$O/$b.wav" -nt "$f" ] && continue
  python3 pipeline/vo_clean.py "$f" "$O/$b.tmp.wav"; ffmpeg -y -v error -i "$O/$b.tmp.wav" -af "atempo=${TMA_TEMPO:-1.08},aresample=48000,apad=pad_dur=0.05" -ac 1 -c:a pcm_s16le "$O/$b.wav"; rm -f "$O/$b.tmp.wav"; done; done
