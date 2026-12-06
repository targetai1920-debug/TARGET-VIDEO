#!/usr/bin/env python3
"""Estabiliza vídeos grabados a mano en "modo trípode" (cámara fija).

1. analizar: cada fotograma se alinea con el primero mediante puntos del fondo
   (ORB + RANSAC, homografía: corrige desplazamiento, giro y cambios de
   perspectiva de un móvil sujeto a mano). Las personas que pasan quedan
   descartadas por RANSAC.
2. Todos los fotogramas se llevan al encuadre MEDIANO (la postura típica de la
   cámara) para que el recorte necesario sea el mínimo.
3. render: dos modos
   --modo recorte   zoom justo para que no aparezcan bordes vacíos
   --modo completo  sin zoom; los bordes vacíos se rellenan con una imagen fija
                    del fondo (mediana temporal de la escena ya estabilizada)
4. residual: vuelve a medir el movimiento que queda en un vídeo ya estabilizado.

Uso:
  estabilizar.py analizar  ENTRADA.mp4
  estabilizar.py render    ENTRADA.mp4 SALIDA.mp4 --modo recorte|completo [--zoom auto|1.05]
  estabilizar.py residual  VIDEO.mp4
"""
import argparse, json, os, subprocess
import numpy as np
import cv2

W, H = 1920, 1080
SW, SH = 960, 540          # resolución de análisis
K = W / SW
FPS = 30
S = np.diag([K, K, 1.0])
SINV = np.linalg.inv(S)
ESQ = np.array([[0, 0, 1], [W, 0, 1], [W, H, 1], [0, H, 1]], float).T
CLAHE = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))


def leer_frames(path, cada=1):
    cmd = ['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={FPS},scale={W}:{H}',
           '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=W * H * 3 * 4)
    n = W * H * 3
    i = 0
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        if i % cada == 0:
            yield i, np.frombuffer(b, np.uint8).reshape(H, W, 3)
        i += 1
    p.stdout.close()
    p.wait()


def gris(f):
    g = cv2.cvtColor(cv2.resize(f, (SW, SH), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    return CLAHE.apply(g)


def proyectar(Hm, pts):
    p = Hm @ pts
    return p[:2] / p[2]


# ---------------------------------------------------------------- análisis
def analizar(path):
    orb = cv2.ORB_create(nfeatures=5000, fastThreshold=7)
    bf = cv2.BFMatcher(cv2.NORM_HAMMING)
    ref_kp = ref_des = None
    Ts, inl = [], []
    for i, f in leer_frames(path):
        g = gris(f)
        kp, des = orb.detectAndCompute(g, None)
        if i == 0:
            ref_kp, ref_des = kp, des
            Ts.append(np.eye(3)); inl.append(len(kp))
            continue
        Hs, nin = None, 0
        if des is not None and len(kp) > 30:
            pares = bf.knnMatch(des, ref_des, k=2)
            buenos = [m for m, *r in pares if r and m.distance < 0.8 * r[0].distance]
            if len(buenos) >= 30:
                src = np.float32([kp[m.queryIdx].pt for m in buenos])
                dst = np.float32([ref_kp[m.trainIdx].pt for m in buenos])
                Hs, mask = cv2.findHomography(src, dst, cv2.RANSAC, 1.5, maxIters=5000, confidence=0.999)
                nin = int(mask.sum()) if mask is not None else 0
        if Hs is None or nin < 30:
            Ts.append(None); inl.append(0)
        else:
            Ts.append(S @ Hs @ SINV); inl.append(nin)   # a resolución completa
    fallos = [i for i, t in enumerate(Ts) if t is None]
    # fotogramas sin ajuste fiable: se usa el último ajuste bueno
    ult = np.eye(3)
    for i in range(len(Ts)):
        if Ts[i] is None:
            Ts[i] = ult
        else:
            ult = Ts[i]
    return Ts, inl, fallos


def matrices_finales(Ts):
    """W_i lleva el fotograma i al encuadre mediano."""
    c = np.array([proyectar(T, ESQ).T for T in Ts])          # (n, 4, 2)
    med = np.median(c, axis=0).astype(np.float32)             # esquinas medianas
    Hmed = cv2.getPerspectiveTransform(ESQ[:2].T.astype(np.float32), med)
    inv = np.linalg.inv(Hmed)
    return [inv @ T for T in Ts]


def zoom_necesario(Ws):
    cx, cy = W / 2, H / 2
    zs = []
    for Wi in Ws:
        Winv = np.linalg.inv(Wi)
        lo, hi = 1.0, 1.6
        for _ in range(30):
            z = (lo + hi) / 2
            Zinv = np.array([[1 / z, 0, cx - cx / z], [0, 1 / z, cy - cy / z], [0, 0, 1]])
            p = proyectar(Winv @ Zinv, ESQ)
            if (p[0] >= -0.5).all() and (p[0] <= W + 0.5).all() and (p[1] >= -0.5).all() and (p[1] <= H + 0.5).all():
                hi = z
            else:
                lo = z
        zs.append(hi)
    return np.array(zs)


def estadisticas(Ws):
    """Movimiento de la imagen respecto al encuadre mediano, en px de salida.
    Se mide cuánto se mueven 9 puntos repartidos por el encuadre."""
    xs, ys = np.meshgrid([W * .1, W * .5, W * .9], [H * .1, H * .5, H * .9])
    P = np.stack([xs.ravel(), ys.ravel(), np.ones(9)])
    # posición en el encuadre mediano de los puntos fijos de cada fotograma
    pos = np.array([proyectar(np.linalg.inv(Wi), P).T for Wi in Ws])   # (n, 9, 2)
    d = np.linalg.norm(pos - P[:2].T[None], axis=2).max(axis=1)       # peor punto por fotograma
    salto = np.linalg.norm(np.diff(pos, axis=0), axis=2).max(axis=1) if len(pos) > 1 else np.zeros(1)
    return {
        'desplazamiento_px_mediana': round(float(np.median(d)), 2),
        'desplazamiento_px_p95': round(float(np.percentile(d, 95)), 2),
        'desplazamiento_px_max': round(float(d.max()), 2),
        'temblor_px_por_fotograma_mediana': round(float(np.median(salto)), 2),
        'temblor_px_por_fotograma_p95': round(float(np.percentile(salto, 95)), 2),
        'salto_px_max': round(float(salto.max()), 2),
    }


def ruta_json(entrada):
    return os.path.splitext(entrada)[0] + '.estab.json'


def cmd_analizar(args):
    Ts, inl, fallos = analizar(args.entrada)
    Ws = matrices_finales(Ts)
    zs = zoom_necesario(Ws)
    res = {'video': os.path.basename(args.entrada), 'fotogramas': len(Ts),
           'fotogramas_sin_ajuste': len(fallos), 'inliers_mediana': int(np.median(inl)),
           **estadisticas(Ws),
           'zoom_necesario_pct': round((zs.max() - 1) * 100, 2),
           'zoom_p95_pct': round((np.percentile(zs, 95) - 1) * 100, 2)}
    with open(ruta_json(args.entrada), 'w') as fh:
        json.dump({'resumen': res, 'T': [t.tolist() for t in Ts], 'fallos': fallos}, fh)
    print(json.dumps(res, ensure_ascii=False))


# ---------------------------------------------------------------- render
def fondo_fijo(entrada, Ws, muestras=45):
    """Imagen del fondo sin gente en el encuadre mediano (mediana temporal)."""
    n = len(Ws)
    cada = max(1, n // muestras)
    imgs, masks = [], []
    uno = np.full((H, W), 255, np.uint8)
    for i, f in leer_frames(entrada, cada=cada):
        if i >= n:
            break
        imgs.append(cv2.warpPerspective(f, Ws[i], (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT))
        masks.append(cv2.warpPerspective(uno, Ws[i], (W, H), flags=cv2.INTER_NEAREST, borderMode=cv2.BORDER_CONSTANT) > 0)
    imgs = np.stack(imgs); masks = np.stack(masks)
    plate = np.zeros((H, W, 3), np.uint8)
    hueco = np.zeros((H, W), np.uint8)
    for y0 in range(0, H, 60):
        y1 = min(H, y0 + 60)
        blk = imgs[:, y0:y1].astype(np.float32)
        m = masks[:, y0:y1]
        blk[~m] = np.nan
        with np.errstate(all='ignore'):
            med = np.nanmedian(blk, axis=0)
        h = np.isnan(med[..., 0])
        hueco[y0:y1][h] = 255
        plate[y0:y1] = np.nan_to_num(med).astype(np.uint8)
    if hueco.any():
        plate = cv2.inpaint(plate, hueco, 5, cv2.INPAINT_TELEA)
    return plate


def cmd_render(args):
    jp = ruta_json(args.entrada)
    if os.path.exists(jp):
        Ts = [np.array(t) for t in json.load(open(jp))['T']]
    else:
        Ts, _, _ = analizar(args.entrada)
    Ws = matrices_finales(Ts)
    cx, cy = W / 2, H / 2
    if args.modo == 'recorte':
        z = float(zoom_necesario(Ws).max()) + 0.002 if args.zoom == 'auto' else float(args.zoom)
    else:
        z = 1.0 if args.zoom == 'auto' else float(args.zoom)
    Z = np.array([[z, 0, cx - z * cx], [0, z, cy - z * cy], [0, 0, 1]])
    plate = None
    if args.modo == 'completo':
        plate = cv2.warpPerspective(fondo_fijo(args.entrada, Ws), Z, (W, H), flags=cv2.INTER_CUBIC,
                                    borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        cv2.imwrite(os.path.splitext(args.salida)[0] + '-fondo.jpg', plate.astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
    enc = ['ffmpeg', '-v', 'error', '-y',
           '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
           '-i', args.entrada, '-map', '0:v:0', '-map', '1:a:0?',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p',
           '-c:a', 'copy', '-shortest', '-movflags', '+faststart', args.salida]
    p = subprocess.Popen(enc, stdin=subprocess.PIPE)
    uno = np.full((H, W), 255, np.uint8)
    n = 0
    for i, f in leer_frames(args.entrada):
        if i >= len(Ws):
            break
        M = Z @ Ws[i]
        if plate is None:
            out = cv2.warpPerspective(f, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        else:
            img = cv2.warpPerspective(f, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
            a = cv2.warpPerspective(uno, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
            a = cv2.GaussianBlur(cv2.erode(a, np.ones((5, 5), np.uint8)), (9, 9), 0).astype(np.float32)[..., None] / 255
            out = (img * a + plate * (1 - a)).astype(np.uint8)
        p.stdin.write(out.tobytes())
        n += 1
    p.stdin.close()
    p.wait()
    print(json.dumps({'salida': os.path.basename(args.salida), 'fotogramas': n, 'modo': args.modo,
                      'zoom_pct': round((z - 1) * 100, 2)}, ensure_ascii=False))


def cmd_residual(args):
    Ts, inl, fallos = analizar(args.entrada)
    # en un vídeo ya fijo se mide respecto al primer fotograma
    Ws = [np.linalg.inv(T) for T in Ts]
    print(json.dumps({'video': os.path.basename(args.entrada), 'fotogramas_sin_ajuste': len(fallos),
                      **estadisticas(Ws)}, ensure_ascii=False))


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    sp = ap.add_subparsers(dest='cmd', required=True)
    a = sp.add_parser('analizar'); a.add_argument('entrada')
    r = sp.add_parser('render'); r.add_argument('entrada'); r.add_argument('salida')
    r.add_argument('--modo', choices=['recorte', 'completo'], default='recorte')
    r.add_argument('--zoom', default='auto')
    q = sp.add_parser('residual'); q.add_argument('entrada')
    args = ap.parse_args()
    {'analizar': cmd_analizar, 'render': cmd_render, 'residual': cmd_residual}[args.cmd](args)
