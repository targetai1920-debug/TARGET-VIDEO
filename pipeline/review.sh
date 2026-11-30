#!/usr/bin/env bash
# Revisión del archivo EXPORTADO: hoja de fotogramas (uno cada 1,25 s) + medidas técnicas de vídeo y audio.
cd "$(dirname "$0")/.."; V="${TMA_VERSION:-v2}"; mkdir -p work/review
for id in "$@"; do f=$(ls output/$V/TMA-$id-*.mp4); 
  ffmpeg -v error -y -i "$f" -vf "fps=0.8,scale=240:-1,tile=9x4" -frames:v 1 -q:v 3 work/review/$id.jpg
  a=$(ffmpeg -hide_banner -i "$f" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2 | tr -s ' ' | tr '\n' ' ')
  s=$(ffmpeg -hide_banner -i "$f" -af silencedetect=n=-50dB:d=1.2 -f null - 2>&1 | grep -c silence_start)
  echo "$id $(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate:format=duration,size -of csv=p=0 "$f" | tr '\n' ' ') |$a| silencios>1.2s: $s"
done
