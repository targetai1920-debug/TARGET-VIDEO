#!/usr/bin/env python3
"""Quita el ruido que el generador local deja a veces después de la última palabra.
Uso: vo_tail.py <stt.json> <carpeta-vo> <manifest.json> [--informe]. Corta en el silencio real que sigue a la última palabra, con fundido."""
import sys, os, json, wave, hashlib
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from stt import norm
HOP = 0.01
def load(f):
    w = wave.open(f); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close(); return x, sr
def db(x, sr):
    n = int(sr * HOP); m = len(x) // n; return 20 * np.log10(np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1)) + 1e-6)
def quiet(r, i, step, thr, need, limit):
    """Primer tramo de `need` marcos por debajo de thr desde i; si no lo hay, el mínimo dentro de limit."""
    j, run = i, 0
    while 0 <= j < len(r) and abs(j - i) <= limit:
        run = run + 1 if r[j] < thr else 0
        if run == need: return j - step * (need - 1), True
        j += step
    seg = [k for k in range(i, i + step * limit, step) if 0 <= k < len(r)]
    return (min(seg, key=lambda k: r[k]) if seg else i), not seg
def main():
    js, d = sys.argv[1], sys.argv[2]; rep = '--informe' in sys.argv; c = json.load(open(js)); man = json.load(open(sys.argv[3])); n = 0; odd = []
    for f, v in sorted(c.items()):
        if not os.path.exists(f) or not v['words'] or os.path.dirname(os.path.abspath(f)) != os.path.abspath(d): continue
        x, sr = load(f); r = db(x, sr); ref = np.percentile(r, 90); thr = ref - 24
        k = os.path.basename(f)[:-4]
        # palabras «oídas» en el ruido del final: nos quedamos hasta la última palabra que sí está en el guion
        last = norm(man[k]['text'])[-1]; idx = [i for i, q in enumerate(v['words']) if any(t.startswith(last) for t in norm(q['w']))]
        if idx and idx[-1] < len(v['words']) - 1 and idx[-1] >= 0.7 * len(norm(man[k]['text'])) - 1:
            odd.append((k, 'sobraba al final:', ' '.join(q['w'] for q in v['words'][idx[-1] + 1:]))); v['words'] = v['words'][:idx[-1] + 1]
        e = v['words'][-1]['e']
        b, okb = quiet(r, min(len(r) - 1, int(e / HOP)), 1, thr - 4, 14, 60)  # 0,14 s de silencio real: el micro-silencio de una t, p o k es más corto y no debe cortar la palabra
        b = min(len(x), int((b * HOP + 0.05) * sr))
        a = 0  # el principio no se toca: Whisper suele marcar tarde la primera palabra y se perdería una sílaba
        # ruido fuerte en pausas largas entre palabras
        for p, q in zip(v['words'], v['words'][1:]):
            if q['s'] - p['e'] > 0.35:
                g = r[int((p['e'] + 0.12) / HOP):int((q['s'] - 0.1) / HOP)]
                if len(g) and g.max() > ref - 12: odd.append((k, 'pausa', p['w'], q['w'], round(q['s'] - p['e'], 2), round(float(g.max() - ref))))
        cutb, cuta = (len(x) - b) / sr, a / sr
        if not okb and cutb > 0.02: odd.append((k, 'final sin silencio', v['words'][-1]['w'], round(cutb, 2)))
        tail = r[int(b / sr / HOP):]
        if cutb < 0.15 and not (cutb > 0.04 and len(tail) and tail.max() - ref > -30): continue
        n += 1
        if rep: print(f"{k} inicio -{cuta:.2f}s final -{cutb:.2f}s (cola {tail.max() - ref if len(tail) else -99:.0f} dB)")
        y = x[a:b].copy(); fi, fo = int(sr * 0.015), int(sr * 0.035); y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)
        y = np.concatenate([y, np.zeros(int(sr * 0.06), np.float32)])
        w = wave.open(f, 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
        for q in v['words']: q['s'] = round(max(0, q['s'] - a / sr), 2); q['e'] = round(max(0, q['e'] - a / sr), 2)
        # Si solo se ha quitado silencio la transcripción sigue valiendo; si se ha quitado sonido, se vuelve a transcribir para comprobar que no falta ninguna palabra.
        loud = len(tail) and tail.max() - ref > -30 or cuta > 0.06
        v['sha'] = 'recortada' if loud else hashlib.sha1(open(f, 'rb').read()).hexdigest()[:16]
    json.dump(c, open(js, 'w'), indent=0); print('recortadas:', n)
    for o in odd: print('REVISAR', *o)
main()
