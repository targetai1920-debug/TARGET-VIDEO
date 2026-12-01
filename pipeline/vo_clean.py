#!/usr/bin/env python3
"""Limpia una locución sin dañarla.

La voz sintética deja a veces pausas de varios segundos y restos de ruido entre frases. El recorte
anterior (silenceremove de ffmpeg) las cortaba en seco y dejaba fragmentos. Aquí:
  1. se localizan los tramos de habla por energía;
  2. se descartan chasquidos aislados y débiles (ruido, no palabras);
  3. cada pausa larga se acorta a una pausa natural, con fundido de salida y de entrada y silencio
     real en medio (nunca se corta dentro de una palabra);
  4. se recorta el silencio inicial y final dejando margen para las consonantes suaves.
Uso: vo_clean.py <entrada.wav> <salida.wav> [pausa_max=0.34]
"""
import sys, wave
import numpy as np

HOP, WIN = 0.010, 0.020
THR_DB = -44.0          # por debajo de esto se considera silencio
JOIN = 0.14             # huecos menores se consideran parte de la misma frase (oclusivas, etc.)
PRE, POST = 0.05, 0.13  # margen que se conserva antes y después de cada tramo de habla


def load(path):
    w = wave.open(path); sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
    x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    return (x.reshape(-1, ch).mean(1) if ch > 1 else x), sr


def segments(x, sr):
    hop, win = int(sr * HOP), int(sr * WIN)
    n = max(1, (len(x) - win) // hop)
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i * hop:i * hop + win] ** 2) + 1e-12)) for i in range(n)])
    act = db > THR_DB
    segs, i = [], 0
    while i < n:
        if act[i]:
            j = i
            while j + 1 < n and act[j + 1]:
                j += 1
            segs.append([i * HOP, j * HOP + WIN, float(db[i:j + 1].max())]); i = j + 1
        else:
            i += 1
    merged = []
    for s in segs:
        if merged and s[0] - merged[-1][1] < JOIN:
            merged[-1][1] = s[1]; merged[-1][2] = max(merged[-1][2], s[2])
        else:
            merged.append(s)
    # chasquidos: muy breves, débiles y aislados
    keep = []
    for k, s in enumerate(merged):
        prev_gap = s[0] - merged[k - 1][1] if k else 9
        next_gap = merged[k + 1][0] - s[1] if k + 1 < len(merged) else 9
        if (s[1] - s[0]) < 0.07 and s[2] < -30 and prev_gap > 0.25 and next_gap > 0.25:
            continue
        keep.append(s)
    return keep


def clean(x, sr, max_gap=0.34):
    segs = segments(x, sr)
    if not segs:
        return x, []
    out, info = [], []
    for k, (a, b, _) in enumerate(segs):
        a0 = max(0.0, a - PRE)
        b0 = min(len(x) / sr, b + POST)
        if k + 1 < len(segs):  # no invadir el siguiente tramo
            b0 = min(b0, segs[k + 1][0] - PRE)
        piece = x[int(a0 * sr):int(max(b0, b) * sr)].copy()
        fi, fo = int(0.012 * sr), int(0.045 * sr)
        if len(piece) > fi + fo:
            piece[:fi] *= np.linspace(0, 1, fi); piece[-fo:] *= np.linspace(1, 0, fo)
        out.append(piece)
        if k + 1 < len(segs):
            gap = segs[k + 1][0] - b                      # pausa original entre tramos
            target = min(gap, max_gap)                    # pausa que se deja
            kept = (max(b0, b) - b) + PRE                 # lo que ya aportan los márgenes
            out.append(np.zeros(int(max(0.0, target - kept) * sr), np.float32))
            info.append((round(gap, 2), round(target, 2)))
    return np.concatenate(out), info


if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    mg = float(sys.argv[3]) if len(sys.argv) > 3 else 0.34
    x, sr = load(src)
    y, info = clean(x, sr, mg)
    w = wave.open(dst, 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
    print(f'{len(x) / sr:.2f}s -> {len(y) / sr:.2f}s  pausas acortadas: {[i for i in info if i[0] > i[1]]}')
