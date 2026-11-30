# TARGET-VIDEO

Producción de vídeo de **Target Media Analytics**. Este repositorio contiene solo material audiovisual: guiones, recursos y el motor de montaje. No modifica la web ni ningún otro proyecto.

## Estructura

| Carpeta | Contenido |
|---|---|
| `ads/ads.mjs` | Fuente única de los 20 anuncios: estrategia, escenas, locución, gráficos |
| `ads/clips.mjs` | Descripción de cada plano de vídeo (imagen inicial y movimiento) |
| `docs/estrategia.md` | Oferta comprobada, decisiones creativas, plan de prueba, límites |
| `docs/guiones.md` | Ficha y guion escena a escena de cada anuncio (se genera) |
| `brand/` | Logo y referencias copiadas de la web (los originales no se tocan) |
| `assets/images`, `assets/clips` | Imágenes base y planos generados en Higgsfield |
| `assets/audio` | Locución (`vo`), música (`music`) y efectos de interfaz (`sfx`) |
| `pipeline/` | Motor de montaje: gráficos animados en HTML + ffmpeg |
| `output/v1/` | Vídeos finales, 1080×1920, 25 fps |
| `work/` | Archivos temporales (no se versionan) |

## Cómo se monta un anuncio

```bash
node pipeline/build.mjs prep-vo
```

```bash
node pipeline/build.mjs frames
```

```bash
node pipeline/build.mjs render all
```

```bash
node pipeline/build.mjs mix all
```

`stills <ids>` crea una hoja de contacto con un fotograma por escena. Requiere Node, ffmpeg y Playwright con Chromium (ya instalados en el entorno; el repositorio no tiene dependencias propias).

## Revisiones

Cada revisión se exporta a una carpeta nueva y no sobrescribe la anterior:

```bash
TMA_VERSION=v2 node pipeline/build.mjs mix all
```

Los textos, cifras, precio y cierre se cambian en `ads/ads.mjs`; no hace falta regenerar vídeo en Higgsfield.
