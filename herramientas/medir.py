#!/usr/bin/env python3
"""Mide el movimiento global de un vídeo con correlación de fase (px a 1920 de ancho).
Posición respecto al primer fotograma y salto entre fotogramas consecutivos."""
import sys, subprocess, json, numpy as np, cv2
W, H = 640, 360
def frames(p):
    pr = subprocess.Popen(['ffmpeg','-v','error','-i',p,'-vf',f'scale={W}:{H}','-f','rawvideo','-pix_fmt','gray','-'], stdout=subprocess.PIPE)
    n = W*H
    while True:
        b = pr.stdout.read(n)
        if len(b) < n: break
        yield np.frombuffer(b, np.uint8).reshape(H, W).astype(np.float32)
win = cv2.createHanningWindow((W, H), cv2.CV_32F)
for p in sys.argv[1:]:
    ref = prev = None; pos = []; jit = []
    for f in frames(p):
        if ref is None: ref = prev = f; continue
        (dx, dy), _ = cv2.phaseCorrelate(ref, f, win); pos.append(np.hypot(dx, dy) * 3)
        (dx, dy), _ = cv2.phaseCorrelate(prev, f, win); jit.append(np.hypot(dx, dy) * 3)
        prev = f
    pos, jit = np.array(pos), np.array(jit)
    print(json.dumps({'video': p.split('/')[-1], 'pos_mediana': round(float(np.median(pos)),1), 'pos_p95': round(float(np.percentile(pos,95)),1),
                      'salto_mediana': round(float(np.median(jit)),2), 'salto_p95': round(float(np.percentile(jit,95)),2)}))
