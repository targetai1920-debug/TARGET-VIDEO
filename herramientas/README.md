# Herramientas: estabilizar vídeos de prueba de cámara

Convierte grabaciones hechas a mano (móvil sujeto, sin trípode) en vídeos con el
fondo fijo, para probar el código de conteo y detección de miradas.

- `estabilizar.py analizar VIDEO.mp4` — mide el movimiento (homografía ORB+RANSAC
  respecto al primer fotograma) y guarda `VIDEO.estab.json`.
- `estabilizar.py render VIDEO.mp4 SALIDA.mp4 --modo completo` — encuadre completo;
  los bordes que quedan vacíos se rellenan con el fondo fijo (mediana temporal).
- `estabilizar.py render VIDEO.mp4 SALIDA.mp4 --modo recorte` — zoom mínimo sin bordes.
- `medir.py VIDEO.mp4 [...]` — movimiento global con correlación de fase
  (posición respecto al primer fotograma y salto entre fotogramas, px a 1920).

Salida: 1920×1080, 30 fps constantes, H.264 CRF 14, audio original.
Requiere ffmpeg y un entorno local con `opencv-python-headless` y `numpy`.

Primer uso (vídeos A–D de Luis, dic. 2026): el fondo pasó de moverse 52–102 px
de mediana (72–123 px p95) a 0,3–0,5 px (0,9–1,3 px p95) en modo completo.
