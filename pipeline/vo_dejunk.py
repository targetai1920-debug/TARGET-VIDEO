#!/usr/bin/env python3
"""Elimina de cada locución procesada los sonidos que no corresponden a ninguna palabra.

La voz sintética añade a veces un ruido suelto antes, entre o después de las frases. Con la
transcripción palabra a palabra (work/stt_clean.json) se sabe dónde hay habla real: cualquier tramo
con energía que no solape ninguna palabra (con margen) se silencia con fundidos, y el archivo se
recorta tras la última palabra. Uso: vo_dejunk.py <stt.json> <carpeta> → lista de archivos cambiados
"""
import sys, json, os, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vo_clean import load, segments

MARGIN = 0.22

def main():
    stt = json.load(open(sys.argv[1])); folder = sys.argv[2]; changed = []
    for path, r in stt.items():
        if not path.startswith(folder + '/') or not os.path.exists(path) or not r['words']:
            continue
        x, sr = load(path); segs = segments(x, sr); words = r['words']; junk = []
        for a, b, pk in segs:
            if not any(a < w['e'] + MARGIN and b > w['s'] - MARGIN for w in words):
                junk.append((a, b))
        if not junk:
            continue
        y = x.copy(); f = int(0.02 * sr)
        for a, b in junk:
            i0, i1 = max(0, int((a - 0.03) * sr)), min(len(y), int((b + 0.05) * sr))
            y[i0:i1] = 0
            if i0 - f > 0: y[i0 - f:i0] *= np.linspace(1, 0, f)
            if i1 + f < len(y): y[i1:i1 + f] *= np.linspace(0, 1, f)
        kept = [s for s in segs if (s[0], s[1]) not in junk]
        end = min(len(y), int((kept[-1][1] + 0.14) * sr)) if kept else len(y)
        y = y[:end]; fo = int(0.04 * sr)
        if len(y) > fo: y[-fo:] *= np.linspace(1, 0, fo)
        w = wave.open(path, 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
        changed.append(path); print('limpiado', os.path.basename(path), [(round(a, 2), round(b, 2)) for a, b in junk], f'{len(x) / sr:.2f}s -> {len(y) / sr:.2f}s')
    print('archivos con ruido eliminado:', len(changed))

if __name__ == '__main__':
    main()
