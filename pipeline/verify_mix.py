#!/usr/bin/env python3
"""Transcribe el audio de cada vídeo EXPORTADO (voz + música + efectos) y lo compara con su guion.
Uso: work/venv/bin/python pipeline/verify_mix.py <versión> [ids...]
"""
import sys, os, json, subprocess, difflib, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stt import norm, LANG

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EQ = {'6': 'six', '9': 'nine', '3': 'three', '5': 'five', '10': 'ten', '100': 'hundred', '1': 'one', '7': 'seven', 'okay': 'ok', '14': 'fourteen', '50': 'fifty', '700': 'seven hundred', '2000': 'two thousand',
      'cafe': 'caf', 'sebastian': 'sebastiaan', 'sail': 'sale', '630': 'six thirty'}

if LANG == 'nl':
    EQ = {'1': 'een', '3': 'drie', '5': 'vijf', '6': 'zes', '9': 'negen', '10': 'tien', '14': 'veertien', '50': 'vijftig', '100': 'honderd', '700': 'zevenhonderd', '2000': 'tweeduizend', 'oke': 'ok', 'okay': 'ok'}

def toks(t):
    out = []
    for w in norm(t.replace(',000', '000').replace('.000', '000')):
        out += EQ.get(w, w).split()
    return out

def main():
    ver, ids = sys.argv[1], sys.argv[2:]
    expected = json.loads(subprocess.run(['node', '-e', 'import("./ads/index.mjs").then(m=>console.log(JSON.stringify(Object.fromEntries(m.ADS.map(a=>[a.id,a.scenes.flatMap(s=>[].concat(s.vo||[]))])))))'], cwd=ROOT, capture_output=True, text=True).stdout)
    import whisper
    model = whisper.load_model('small.en' if LANG == 'en' else 'medium'); bad = 0; os.makedirs(f'{ROOT}/work/mixcheck', exist_ok=True)
    for id_ in (ids or sorted(expected)):
        f = glob.glob(f'{ROOT}/output/{ver}/TMA-{id_}-*.mp4')
        if not f: print(id_, 'sin exportar'); bad += 1; continue
        wav = f'{ROOT}/work/mixcheck/{id_}.wav'
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f[0], '-ac', '1', '-ar', '16000', wav], check=True)
        r = model.transcribe(wav, language=LANG, fp16=False, condition_on_previous_text=False, temperature=0)
        a, b = toks(' '.join(expected[id_])), toks(r['text'])
        ops = [f"{t}: «{' '.join(a[i1:i2])}» → «{' '.join(b[j1:j2])}»" for t, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes() if t != 'equal']
        if ops: bad += 1
        print(id_, 'OK' if not ops else 'DIFERENCIAS: ' + ' ; '.join(ops))
    print('vídeos con diferencias:', bad)

if __name__ == '__main__':
    main()
