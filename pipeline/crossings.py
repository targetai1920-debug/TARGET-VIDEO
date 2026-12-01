#!/usr/bin/env python3
"""Detecta cuándo alguien cruza la línea de conteo de un plano.

Método: "corte espacio-tiempo". Se muestrea la franja de píxeles situada sobre la línea en cada
fotograma, se resta el fondo (mediana temporal) y cada mancha conexa en el plano (tiempo x posición)
se toma como un cruce. Devuelve el instante del cruce y el punto de la línea donde pisa la persona.

Uso: crossings.py <carpeta_fotogramas> x1 y1 x2 y2 [fps]   → JSON por stdout
La línea va del borde lejano de la acera (x1,y1) al cercano (x2,y2), en píxeles de 1080x1920.
"""
import json, sys, glob
import numpy as np
from PIL import Image


def detect(frames_dir, p1, p2, fps=25, half=7, thr=30):
    files = sorted(glob.glob(frames_dir + '/*.jpg'))
    n = int(np.hypot(p2[0] - p1[0], p2[1] - p1[1]))
    ks = np.linspace(0, 1, n)
    xs = np.round(p1[0] + (p2[0] - p1[0]) * ks).astype(int)
    ys = np.round(p1[1] + (p2[1] - p1[1]) * ks).astype(int)
    x0, x1 = max(0, xs.min() - half), min(1080, xs.max() + half + 1)
    y0, y1 = max(0, ys.min()), min(1920, ys.max() + 1)
    strips = np.zeros((len(files), n, 3), np.float32)
    for t, f in enumerate(files):
        im = np.asarray(Image.open(f).convert('RGB').crop((x0, y0, x1, y1)), np.float32)
        for d in range(-half, half + 1):
            strips[t] += im[np.clip(ys - y0, 0, im.shape[0] - 1), np.clip(xs - x0 + d, 0, im.shape[1] - 1)]
    strips /= 2 * half + 1
    bg = np.median(strips, axis=0)
    mask = (np.abs(strips - bg).mean(axis=2) > thr)
    # limpieza: cierra huecos pequeños en tiempo y en posición
    def close(m, axis, r):
        out = m.copy()
        for s in range(1, r + 1):
            out |= np.roll(m, s, axis) & np.roll(m, -s, axis)
        return out
    mask = close(close(mask, 0, 2), 1, 6)
    # componentes conexas (tiempo x posición)
    lab = np.zeros(mask.shape, np.int32); comps = []
    for t0, k0 in zip(*np.nonzero(mask)):
        if lab[t0, k0]:
            continue
        cid = len(comps) + 1; stack = [(t0, k0)]; lab[t0, k0] = cid; pts = []
        while stack:
            t, k = stack.pop(); pts.append((t, k))
            for dt, dk in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)):
                a, b = t + dt, k + dk
                if 0 <= a < mask.shape[0] and 0 <= b < mask.shape[1] and mask[a, b] and not lab[a, b]:
                    lab[a, b] = cid; stack.append((a, b))
        comps.append(np.array(pts))
    events = []
    for pts in comps:
        ts, kk = pts[:, 0], pts[:, 1]
        dur, ext = ts.max() - ts.min() + 1, kk.max() - kk.min() + 1
        if dur < 4 or ext < max(30, n * 0.12) or len(pts) < 150:
            continue  # ruido: demasiado breve o demasiado pequeño para ser una persona
        # Una mancha larga es un flujo continuo de gente (varias personas solapadas): se reparte en
        # cruces sucesivos, uno cada ~0,45 s, cada uno situado donde pisa quien cruza en ese instante.
        parts = max(1, int(round(dur / fps / 0.45)))
        for i in range(parts):
            tc = (ts.min() + ts.max()) / 2 if parts == 1 else ts.min() + (i + 0.5) * dur / parts
            near = kk[np.abs(ts - tc) <= max(2, dur / parts * 0.3)]
            if not len(near):
                continue
            kf = int(np.percentile(near, 92))  # punto más cercano a cámara ≈ pies
            events.append({'t': round(float(tc) / fps, 2), 'x': int(xs[kf]), 'y': int(ys[kf])})
    events.sort(key=lambda e: e['t'])
    return {'frames': len(files), 'line': [list(map(int, p1)), list(map(int, p2))], 'events': events}


if __name__ == '__main__':
    d = sys.argv[1]; a = list(map(float, sys.argv[2:6])); fps = float(sys.argv[6]) if len(sys.argv) > 6 else 25
    print(json.dumps(detect(d, a[:2], a[2:], fps)))
