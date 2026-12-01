# Estrategia de la campaña de lanzamiento — Target Media Analytics

## 1. Qué vendemos (hechos comprobados)

Fuente: código de la web pública del producto (repositorio `target-media`, leído como referencia, sin modificarlo).

| Dato | Valor | Dónde está respaldado |
|---|---|---|
| Plan a la venta | **Monitor** (único plan disponible) | Web, sección de precios |
| Precio | **299 € por trimestre y por local** | Web y formulario de solicitud |
| Incluido | Instalación estándar y configuración inicial, dashboard, resumen trimestral, soporte | Web |
| Qué mide (estimaciones) | Personas que pasan, que miran (look rate) y que se paran (stop rate) | Web |
| Cómo lo presenta | Tendencias por hora, día y semana; comparación histórica; horas fuertes y flojas | Web |
| Siguiente paso real | **Apply for Monitor**: solicitud → revisamos el local **antes** de cobrar → pago → cita de instalación | Web / README |
| Mercado e idioma | Países Bajos; web y anuncios anteriores en inglés | Web (KVK, textos en inglés) |

**Funciones del briefing de lanzamiento que la web todavía no anuncia:** duración estimada de la mirada (anuncio 07) y mezcla estimada y agregada de grupos de edad y sexo (anuncio 10). La web dice hoy, literalmente, que los planes estándar no comercializan «demographic profiling». Esos dos anuncios solo deben publicarse cuando la oferta y la web lo reflejen. El resto de la campaña no depende de ello.

## 2. Decisiones creativas y por qué

| Decisión | Elegido | Alternativa descartada | Motivo |
|---|---|---|---|
| Idioma | Inglés (locución y rótulos) | Español o neerlandés | Es el idioma de la web y de los anuncios anteriores. Los rótulos y la voz son editables: cambiar de idioma no exige regenerar vídeo. |
| Formato | Imagen real generada + gráficos animados + voz en off | Presentador a cámara con sincronía labial | El presentador ata el anuncio a un idioma, cuesta más créditos y no permite cifras exactas. Los gráficos se renderizan aquí, con texto nítido y editable. |
| Modelo de vídeo | MAGI-2 (1080×1920 nativo, 25 fps) | Seedance 2.5 (720p, casi el triple de coste) y Grok Lite (720p) | En la prueba con la misma imagen, MAGI-2 dio movimiento natural a resolución nativa y siguió la indicación. |
| Cifras en pantalla | Las mismas cifras de muestra de la web (2.184, 31,8 %, 8,6 %) y siempre con el rótulo «Illustrative sample data» | Cifras nuevas «más espectaculares» | Coherencia con la web y ninguna promesa de resultado. |
| Cierre | Un único CTA: «Apply for Monitor», con precio y «installation included» | Demo gratuita, regalo, descuento | Es el proceso comercial real. No se inventan enlaces, gratuidad ni plazos. |
| Privacidad | Se afirma solo lo que la web respalda: recuentos, tasas y tendencias; sin reconocimiento facial ni seguimiento de identidad | Prometer «100 % anónimo» o «cumple RGPD» | No hay evidencia para esas promesas. |
| Historia de Sebastiaan | Rótulo «Illustrative story» todo el vídeo y sin resultados económicos | Presentarlo como caso de éxito | No existe ese cliente; no se fabrica un testimonio. |

## 3. Los 20 anuncios por función

| Función | Anuncios | Para qué audiencia |
|---|---|---|
| Enseñar el producto | 01, 02, 03 | Frío y templado |
| Problema / miedo | 04, 05, 06, 07, 08, 09, 10 | Frío |
| Eliminar objeciones | 11, 12, 13, 14, 15, 16 | Templado (ya vieron algo) |
| Liderar con la oferta | 17 (y 14) | Retargeting |
| Romper el feed | 18, 19 (y 05, 16) | Frío |
| Historia / mundo de marca | 20 | Frío y templado |

El detalle de cada pieza (ficha estratégica, guion escena a escena, traducción, hipótesis y señal) está en `docs/guiones.md`.

## 4. Lo que aprendimos de la competencia (AdWhispr)

- En Meta, los anuncios más duraderos del sector (Verkada, hasta 181 días activos) repiten: problema concreto en forma de pregunta, la IA resolviéndolo en pantalla, lista de ventajas con ✓ y llamada a una demo. Tono serio, dirigido a grandes organizaciones.
- Nadie habla al pequeño comercio en tono cercano. Los competidores directos de conteo de personas casi no se anuncian en redes.
- En TikTok no hay anuncios del sector en Europa en los últimos 90 días.

Por eso la campaña mantiene la estructura que ya funciona (pregunta → demostración → lista → CTA) pero con el dueño de tienda como protagonista y con humor en las piezas de «romper el feed».

## 5. Plan de prueba en Meta

1. **Ronda 1 (frío):** publicar los anuncios de problema, producto, romper el feed e historia (01–10, 18–20; el 07 y el 10 solo si la oferta ya incluye esas funciones) con el mismo presupuesto diario, la misma audiencia y el mismo objetivo.
2. **Ronda 2 (templado):** mostrar los de objeción y oferta (11–17) a quienes vieron al menos el 50 % de un vídeo de la ronda 1 o visitaron la web.
3. **Qué mirar, en este orden:** reproducción a 3 s (gancho) → retención media y ThruPlay → clics al formulario → solicitudes enviadas → solicitudes aprobadas. Un vídeo con muchos clics y pocas solicitudes aprobadas atrae al público equivocado.
4. **Descartar** comparando piezas con gasto e impresiones similares; no hay umbral universal, así que no fijo cifras de corte inventadas.
5. **Iterar:** del ganador, probar 2–3 ganchos nuevos manteniendo iguales el cuerpo, la oferta y el cierre. El motor de montaje permite hacerlo cambiando solo la primera escena.

La hipótesis y la señal de cada anuncio están registradas en `docs/guiones.md` antes de conocer resultados.

## 6. Límites conocidos

- La web actual no tiene píxel de Meta ni analítica (lo declara su README). Sin eso, Meta no puede optimizar por solicitudes ni medir conversiones; habrá que decidirlo antes de invertir.
- El aspecto del dispositivo en los planos es ilustrativo: la web solo muestra el módulo de cámara, sin carcasa.
- El audio se ha medido (duraciones, sonoridad, picos) pero no se ha escuchado: este entorno no permite la escucha. Conviene una escucha humana antes de publicar.

## 7. Alcance de la revisión de la versión v1

- **Imagen:** cada exportación final se revisó con una hoja de fotogramas (uno cada 1,25 s) y los 45 planos con hojas de 6 fotogramas. No se han visto los vídeos en movimiento a velocidad real, así que un defecto que dure pocos fotogramas podría no haberse detectado.
- **Audio:** medido en cada exportación (sonoridad entre −14,2 y −13,3 LUFS, pico máximo −1,1 dBFS, sin silencios de más de 1,2 s). No se ha escuchado: pronunciación (por ejemplo «Sebastiaan»), naturalidad de la voz, gusto de la música y nivel de los efectos necesitan una escucha humana.
- **Sincronía de subtítulos:** los subtítulos se reparten dentro de cada frase en proporción a su longitud, no con tiempos palabra a palabra.
- **Correcciones hechas tras la revisión:** fondos atenuados demasiado oscuros, contador que tapaba el contador manual (05), tarjetas que pisaban subtítulos o etiquetas (07, 13), precio escrito con letras en un subtítulo (17), rótulo «Illustrative story» que pisaba el titular (20), cara con manchas rojas en un plano (12, regenerado) y lista que tapaba las caras (12).

## 8. Versión 2: qué cambió y por qué

Tras la revisión del cliente y tomando como referencia su vídeo decisivo («You track clicks. What about your storefront?»):

| Indicación | Qué se hizo |
|---|---|
| Ritmo lento | Locución un 8 % más ágil, pausas más cortas y un cambio de plano cada 2–2,5 s de media (antes, uno por frase). Más planos de corte por frase. |
| Las métricas tapaban el vídeo | Zona de medición dibujada sobre la acera con su contador, paneles pequeños y translúcidos, y gráficos compuestos dentro de una tablet en la propia tienda. |
| Cierres genéricos | Cada anuncio cierra con su propia frase, sobre su propio plano, con el botón «Start your free week». |
| Sin precio | Eliminado de todos los anuncios. |
| Semana de prueba gratis | Es el cierre de los 20 anuncios. |
| La cámara nunca graba, solo saca métricas, 24/7 | Dicho de forma explícita en 01, 03, 05, 12, 14, 15, 16, 17 y 18. |
| No mencionar «stop rates» | Eliminada la métrica de paradas. Quedan las tres del vídeo de referencia: cuántos pasan, cuántos miran y durante cuánto tiempo. |
| Contenido tipo juego, didáctico y entretenido | El 14 («adivina la hora más concurrida») y el 15 («¿has visto quién ha mirado?») son juegos nuevos, junto al 19 (reto de contar). |
| 10: mejores ejemplos | «Abres una tienda de skate y casi todos los que pasan tienen más de cincuenta»; «tu carta es para estudiantes y la calle está llena de oficinistas». |
| 12: privacidad | Reescrito en torno a «la cámara nunca graba»: lee la escena, se queda con las cifras y deja ir la imagen. |
| 13: más didáctico | Tres preguntas sencillas, cada una con su acción. |
| 17: vender mejor sin precio | «La gente decide en segundos si entra, y tú nunca lo ves». |
| 18: enseñar la cámara | Plano de la cámara: «Then they gave me a tiny camera». |

**Afirmaciones aportadas por el cliente y no contrastadas con la web:** que la cámara nunca graba, que funciona 24/7 y la semana de prueba gratis. La web actual no las menciona, y su único paso comercial es «Apply for Monitor». Conviene alinear la web antes de publicar.

**Anuncios que usan la duración de la mirada** (función de lanzamiento): ahora son 01, 02, 03, 07, 08, 15, 16, 17 y 18, porque sustituye a la métrica de paradas. El 10 sigue usando edad y sexo estimados.

## 9. Versión 3: qué cambió y por qué

Revisión del cliente sobre la v2: algunos audios seguían dañados, frases que sonaban forzadas (sobre todo «24/7» y «no recording»), diálogos con menos gracia que en la v1 y una línea de conteo sin lógica (horizontal, paralela al recorrido de la gente).

**Audio.** Hasta la v2 solo se medían duración y volumen. Desde la v3 cada locución se transcribe con Whisper y se compara con el guion, y también se transcribe el audio de cada vídeo exportado. Eso destapó defectos de la voz sintética que no se veían en las medidas:

| Defecto | Dónde | Solución |
|---|---|---|
| La voz se comía «A», «B» y «C» | Anuncio 14 | Una sola frase: «Is it A, nine in the morning? B, lunchtime? Or C, half past six?» |
| Frase tartamudeada («And most people passed. And most people passed…») | Anuncio 20 | Regrabada |
| Habla ininteligible al final de la frase | Anuncio 13 («Slow month?…») | Regrabada |
| Un «one» suelto al final | Anuncio 03 | Frase reescrita |
| Ruidos sueltos tras terminar la frase | 5 locuciones | Se elimina todo sonido que no corresponda a una palabra del guion |
| Pausas de 2 a 4 s antes de «Try it free for a week», cortadas en seco | Casi todos los cierres | La llamada a la acción se graba una sola vez y se reutiliza; las pausas se acortan con fundidos |
| Volumen que variaba durante el anuncio | Todos | Ganancia fija medida en dos pasadas, en vez de normalizador dinámico |
| Efectos de ruido (soplido, barrido) | Todos | Eliminados; quedan solo el tic del contador y un pop en el botón |

Las tomas descartadas están en `assets/descartados/vo/`.

**Diálogos.** Se quitaron las coletillas «24/7» y «no recording» de los nueve anuncios donde se habían añadido. Solo se mantiene el mensaje donde es el tema: en el 12 («it never records… it just keeps counting, day and night»), con un rótulo «Counting 24/7». En el resto la idea de continuidad se dice de forma natural cuando encaja («All day, every day. And it never needs a coffee break», «Our camera doesn't blink»). Se recuperó el remate del 18 («Somebody should.» → «Now somebody does.», con el plano de la cámara) y se dio remate propio al 14 («You guessed. Our camera doesn't have to.»). Las frases que no cambian conservan la misma toma de voz que en la v2.

**Línea de conteo.** La línea va de un borde de la acera al otro, atravesada al recorrido de la gente (vertical en pantalla cuando caminan de lado a lado). El contador ya no sube a ritmo fijo: cada plano se analiza para detectar cuándo alguien cruza la línea (`pipeline/crossings.py`), y en ese instante aparece un anillo donde pisa y el contador suma uno. En calles muy llenas, donde las personas se solapan, un flujo continuo se reparte en cruces sucesivos; sigue siendo una ilustración, y lleva el rótulo «Illustrative data».

**Subtítulos y cortes.** Los subtítulos usan los tiempos reales de cada palabra, y los cortes de plano dentro de una frase caen entre palabras.
