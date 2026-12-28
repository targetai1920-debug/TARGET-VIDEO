#!/usr/bin/env python3
"""Puntúa tomas de voz: fidelidad al texto (Whisper), idioma detectado y ritmo. Elige la mejor de cada frase.
Uso: TMA_LANG=nl work/venv/bin/python pipeline/tts_eval.py <tareas.json> <salida.json> [parte/total]   (caché por archivo)
"""
import sys, os, json, difflib, re, hashlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stt import norm, LANG
import torch, whisper
EQ = {'1': 'een', '3': 'drie', '5': 'vijf', '6': 'zes', '9': 'negen', '10': 'tien', '14': 'veertien', '50': 'vijftig', '100': 'honderd', '700': 'zevenhonderd', '2000': 'tweeduizend', 'oke': 'ok', 'okay': 'ok'}

def main():
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]; part, tot = map(int, (sys.argv[3] if len(sys.argv) > 3 else '0/1').split('/'))
    torch.set_num_threads(max(1, (os.cpu_count() or 4) // tot))
    out = out if tot == 1 else out.replace('.json', f'.{part}.json')
    res = json.load(open(out)) if os.path.exists(out) else {}
    m = whisper.load_model('medium')
    for i, j in enumerate(spec['jobs']):
        f = j['out']
        if i % tot != part or not os.path.exists(f): continue
        sha = hashlib.sha1(open(f, 'rb').read()).hexdigest()[:12]
        if res.get(f, {}).get('sha') == sha: continue
        x = whisper.load_audio(f); dur = len(x) / 16000
        r = m.transcribe(x, language=LANG, word_timestamps=True, fp16=False, condition_on_previous_text=False, temperature=0)
        _, p = m.detect_language(whisper.log_mel_spectrogram(whisper.pad_or_trim(x), m.dims.n_mels))
        # se comparan las letras seguidas: «binnen lopen» = «binnenlopen»
        a, b = (''.join(EQ.get(w, w) for w in norm(t)) for t in (j['text'], r['text']))
        words = [w for s in r['segments'] for w in s['words']]
        res[f] = {'sha': sha, 'text': j['text'], 'heard': r['text'].strip(), 'match': round(difflib.SequenceMatcher(None, a, b, autojunk=False).ratio(), 3), 'nl': round(p[LANG], 3),
                  'lp': round(sum(s['avg_logprob'] for s in r['segments']) / max(1, len(r['segments'])), 3), 'minw': round(min([w['probability'] for w in words], default=0), 3), 'dur': round(dur, 2),
                  'cps': round(len(a) / max(0.3, words[-1]['end'] - words[0]['start']), 1) if words else 0}
        json.dump(res, open(out, 'w'), indent=0, ensure_ascii=False)
    print('evaluadas', len(res))

if __name__ == '__main__':
    main()
