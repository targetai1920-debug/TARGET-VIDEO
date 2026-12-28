#!/usr/bin/env python3
"""Elige la mejor toma de cada frase (texto exacto > acento nativo > ritmo) → assets/audio/vo-<idioma> y manifest.json
Uso: python3 pipeline/tts_pick.py <tareas.json> <carpeta_destino> <eval.json>...   · imprime las frases que hay que repetir
"""
import sys, json, os, shutil, statistics as st
spec, dst, evs = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3:]
ev = {}
for e in evs: ev.update(json.load(open(e)))
os.makedirs(dst, exist_ok=True); by = {}
for j in spec['jobs']:
    if j['out'] in ev: by.setdefault(j['key'], []).append((j, ev[j['out']]))
med = st.median([r['cps'] for v in by.values() for _, r in v if r['cps']])
def score(r):
    return 4 * (r['match'] - 1) + 0.5 * min(r['nl'], 0.95) + 0.5 * r['minw'] + 0.4 * r['lp'] - 0.25 * abs(r['cps'] / med - 1)
man, redo = {}, []
for k, v in by.items():
    j, r = max(v, key=lambda x: score(x[1])); shutil.copyfile(j['out'], f'{dst}/{k}.wav')
    man[k] = {'text': j['text'], 'take': os.path.basename(j['out']), 'seed': j['seed'], 'match': r['match'], 'nl': r['nl'], 'duration': r['dur']}
    if r['match'] < 0.985 or r['minw'] < 0.25: redo.append((k, j['text'], r))
json.dump(man, open(f'{dst}/manifest.json', 'w'), indent=1, ensure_ascii=False)
print(len(man), 'frases elegidas; ritmo mediano', med, 'letras/s; repetir:', len(redo))
for k, t, r in redo: print(k, r['match'], r['nl'], r['minw'], '|', t, '\n      oído:', r['heard'])
print('claves:', ','.join(k for k, _, _ in redo))
