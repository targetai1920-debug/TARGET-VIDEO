#!/usr/bin/env python3
"""Elige la toma que mejor se entiende de cada frase. Uso: tts_choose.py <stt-tomas.json> <manifest.json> <elegidas.json>"""
import sys, os, json, difflib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from stt import norm
stt, man, out = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3]
pick = json.load(open(out)) if os.path.exists(out) else {}
J = lambda t: ''.join(norm(t)).replace('2000', 'tweeduizend').replace('700', 'zevenhonderd').replace('hetiszee', 'hetisc')
by = {}
for f, v in stt.items():
    k, s = os.path.basename(f)[:-4].split('_'); by.setdefault(k, []).append((s, v))
for k, takes in by.items():
    t = J(man[k]['text']); rk = []
    for s, v in takes:
        h = J(v['text']); w = v['words']; err = round((1 - difflib.SequenceMatcher(None, t, h, autojunk=False).ratio()) * 100, 1)
        gap = max([q['s'] - p['e'] for p, q in zip(w, w[1:])] or [0]); span = (w[-1]['e'] - w[0]['s']) / max(1, len(t)) if w else 9
        rk.append((err + 4 * max(0, gap - .9) + 100 * max(0, span - .11), int(s), err, v['text']))
    rk.sort(); pick[k] = rk[0][1]
    print(('MAL ' if rk[0][2] > 0 else 'bien'), k, 'toma', rk[0][1], 'error', rk[0][2], '|', man[k]['text'], '' if rk[0][2] == 0 else '\n       oído: ' + ' // '.join(f'{r[1]}: {r[3]}' for r in rk))
json.dump(pick, open(out, 'w'))
