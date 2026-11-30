// Target Media Analytics — campaña de lanzamiento, VERSIÓN 2.
// Cambios respecto a v1 (ads-v1.mjs), según la revisión del cliente y el vídeo de referencia:
//   · ritmo más rápido (más planos por frase, locución algo más ágil), métricas integradas en la escena
//   · sin precio en ningún anuncio · cierre específico por pieza · 1 semana de prueba gratis
//   · la cámara nunca graba, solo extrae métricas, y funciona 24/7 (afirmaciones dadas por el cliente)
//   · 10, 12, 13 reescritos · 14, 15 y 17 con idea nueva · 18 enseña la cámara
import { ADS as V1 } from './ads-v1.mjs';

export const BRAND = {
  name: 'Target Media Analytics',
  cta: 'Start your free week',
  offer: '1-week free trial',
  voice: { id: 'f878bf3f-115b-5842-8934-c789c7947733', type: 'preset', name: 'Willow' },
};
const meta = (id, over = {}) => { const { scenes, ...m } = V1.find((a) => a.id === id); return { ...m, ...over }; };
const END = (line, show, es) => ({ end: true, vo: line, es, caption: false, gfx: [{ t: 'end', line: show }], tail: 0.9 });
const FREE = 'Try it free for a week.';

export const ADS = [
  { ...meta('01'), scenes: [
    { clip: ['c01a', 'c01c'], vo: 'How many people walked past your shop today?', es: '¿Cuánta gente ha pasado hoy por delante de tu tienda?', gfx: [{ t: 'hook', text: 'How many people walked past your shop **today?**' }] },
    { clip: 'c05a', vo: 'Most owners have to guess.', es: 'La mayoría de dueños tiene que adivinarlo.' },
    { clip: 'c01b', vo: 'We install one small camera at your storefront.', es: 'Instalamos una cámara pequeña en tu escaparate.', gfx: [{ t: 'tag', text: '01 · Install' }] },
    { clip: 'c05c', vo: 'It never records. It only counts.', es: 'Nunca graba. Solo cuenta.', gfx: [{ t: 'tag', text: 'No recording' }] },
    { clip: 'c01c', vo: 'How many pass.', es: 'Cuántos pasan.', gfx: [{ t: 'zone', label: 'Passers-by', from: 1201, to: 1204 }] },
    { clip: 'c07b', vo: 'How many look.', es: 'Cuántos miran.', gfx: [{ t: 'hud', title: 'Display zone', rows: [{ label: 'Est. viewers', value: 96 }], pos: [56, 300] }] },
    { clip: 'c02b', vo: 'And for how long.', es: 'Y durante cuánto tiempo.', gfx: [{ t: 'hud', title: 'Display zone', rows: [{ label: 'Est. viewing time', value: '3.4 s' }], pos: [56, 300] }] },
    { bg: 'dark', vo: 'And when. Hour by hour, twenty-four seven.', cap: 'And when. Hour by hour, 24/7.', es: 'Y cuándo. Hora a hora, 24/7.', gfx: [{ t: 'hours', title: 'Passers-by per hour', highlight: [17, 19] }] },
    END(`See your street in numbers. ${FREE}`, 'See your street **in numbers.**', 'Mira tu calle en cifras. Pruébalo gratis una semana.'),
  ] },
  { ...meta('02', { slug: 'pass-and-look', title: 'Pasar no es mirar' }), scenes: [
    { clip: 'c02a', vo: 'A hundred people just walked past your window.', es: 'Cien personas acaban de pasar por delante de tu escaparate.', gfx: [{ t: 'hook', text: '**100 people** just walked past your window.' }, { t: 'zone', label: 'Walked past', from: 94, to: 100 }] },
    { clip: 'c07b', vo: 'How many actually looked?', es: '¿Cuántas han mirado de verdad?', gfx: [{ t: 'hud', title: 'Of 100 passers-by', rows: [{ label: 'Looked', value: 32 }], pos: [56, 300] }] },
    { clip: 'c02b', vo: 'And for how long?', es: '¿Y durante cuánto tiempo?', tail: 0.4, gfx: [{ t: 'hud', title: 'Of 100 passers-by', rows: [{ label: 'Looked', value: 32, at: 0 }, { label: 'Est. viewing time', value: '3.4 s', at: 0.5 }], pos: [56, 300] }] },
    { clip: ['c19a', 'c18a'], vo: 'Passing and looking are two very different numbers. Most shops know neither.', es: 'Pasar y mirar son dos cifras muy distintas. La mayoría de tiendas no conoce ninguna.' },
    { bg: 'dark', plain: true, vo: 'Neither one is a sale. But together they show how your storefront is doing.', es: 'Ninguna es una venta. Pero juntas muestran cómo está funcionando tu fachada.', gfx: [{ t: 'bigtext', text: 'Pass ≠ Look ≠ **Buy**', sub: 'We measure the first two.' }] },
    END(`We measure both. ${FREE}`, 'Pass. Look. **We measure both.**', 'Medimos las dos. Pruébalo gratis una semana.'),
  ] },
  { ...meta('03'), scenes: [
    { clip: 'c03a', vo: "Here's what you actually get from us.", es: 'Esto es lo que recibes de nosotros, en concreto.', gfx: [{ t: 'hook', text: 'What you **actually get.**' }] },
    { clip: ['c01b', 'c05c'], vo: 'A small camera at your storefront. It never records. It counts, twenty-four seven.', cap: 'A small camera at your storefront. It never records. It counts, 24/7.', es: 'Una cámara pequeña en tu escaparate. Nunca graba. Cuenta, 24/7.' },
    { bg: 'dark', vo: 'A dashboard with your passers-by, your look rate, and how long people look.', es: 'Un dashboard con la gente que pasa, tu tasa de miradas y cuánto tiempo miran.', gfx: [{ t: 'tiles', layout: 'stack', items: [{ label: 'Passers-by', value: 2184, at: 0.3 }, { label: 'Look rate', value: '31.8%', at: 1.2 }, { label: 'Est. look time', value: '3.4 s', at: 2.1 }] }] },
    { bg: 'dark', vo: 'Your strong and weak hours.', es: 'Tus horas fuertes y flojas.', gfx: [{ t: 'hours', title: 'Strong & weak hours', highlight: [17, 19] }] },
    { bg: 'dark', vo: 'And every quarter, a plain-language summary of what changed.', es: 'Y cada trimestre, un resumen en lenguaje claro de lo que ha cambiado.', gfx: [{ t: 'report' }] },
    { clip: 'c03b', vo: 'No jargon. No black box. If the data is weak, we tell you.', es: 'Sin jerga. Sin caja negra. Si el dato es flojo, te lo decimos.' },
    END(`Know what happens out front. ${FREE}`, 'Know what happens **out front.**', 'Sabe lo que pasa delante. Pruébalo gratis una semana.'),
  ] },
  { ...meta('04'), scenes: [
    { clip: 'c04a', vo: 'A quiet café.', es: 'Una cafetería tranquila.', tail: 0.3, gfx: [{ t: 'hook', text: 'A quiet café.' }] },
    { clip: 'c04b', vo: 'But is it a quiet street?', es: 'Pero… ¿es una calle tranquila?', gfx: [{ t: 'hook', text: 'But is it a **quiet street?**' }] },
    { clip: 'c04b', vo: "If nobody walks past, that's a location problem.", es: 'Si no pasa nadie, es un problema de ubicación.', gfx: [{ t: 'tag', text: 'Few pass → location' }] },
    { clip: ['c09b', 'c18c'], vo: "If hundreds walk past and nobody looks, that's a storefront problem.", es: 'Si pasan cientos y nadie mira, es un problema de fachada.', gfx: [{ t: 'tag', text: 'Many pass, few look → storefront' }] },
    { clip: 'c04a', vo: 'From behind the counter, they look exactly the same.', es: 'Desde detrás de la barra, se ven exactamente igual.' },
    { clip: 'c04c', vo: 'We measure what happens out front, so you can tell them apart.', es: 'Medimos lo que pasa delante, para que puedas distinguirlos.', gfx: [{ t: 'zone', label: 'Passers-by', from: 1636, to: 1640 }, { t: 'hud', rows: [{ label: 'Look rate', value: '12.4%', at: 1.2 }], pos: [600, 300] }] },
    END(`Is it the street, or the storefront? Find out. ${FREE}`, 'The street or the storefront? **Find out.**', '¿Es la calle o la fachada? Descúbrelo. Pruébalo gratis una semana.'),
  ] },
  { ...meta('05'), scenes: [
    { clip: 'c05a', vo: 'This is one way to find out how many people pass your shop.', es: 'Esta es una forma de saber cuánta gente pasa por tu tienda.', gfx: [{ t: 'meme', text: 'Me, trying to count how many people pass my shop' }] },
    { clip: 'c05b', vo: 'The problem: you also have a shop to run.', es: 'El problema: además tienes una tienda que atender.' },
    { clip: 'c05c', vo: 'So we built a camera that counts for you.', es: 'Así que hicimos una cámara que cuenta por ti.' },
    { clip: 'c19a', vo: 'Twenty-four seven. It never records, and it never gets tired.', cap: '24/7. It never records, and it never gets tired.', es: '24/7. Nunca graba y nunca se cansa.', gfx: [{ t: 'zone', label: 'Passers-by', from: 2176, to: 2184 }] },
    END(`Stop guessing. ${FREE}`, 'Stop **guessing.**', 'Deja de adivinar. Pruébalo gratis una semana.'),
  ] },
  { ...meta('06'), scenes: [
    { clip: 'c06a', vo: 'You close at six.', es: 'Cierras a las seis.', tail: 0.3, gfx: [{ t: 'hook', text: 'You close at **6.**' }] },
    { clip: 'c06b', vo: 'What if your street is busiest at half past?', es: '¿Y si tu calle está más llena a y media?', gfx: [{ t: 'hook', text: 'What if your street peaks at **6:30?**' }] },
    { bg: 'dark', vo: 'Opening hours, staffing, when the lights go on. Most of it is decided by habit.', es: 'Horario, turnos, cuándo se encienden las luces. Casi todo se decide por costumbre.', gfx: [{ t: 'hours', title: 'Passers-by per hour', highlight: [18, 20], closedAt: 18 }] },
    { clip: ['c06b', 'c09b'], vo: "We show you your street's strong and weak hours, so the next decision starts from a measurement.", es: 'Te mostramos las horas fuertes y flojas de tu calle, para que la próxima decisión parta de una medición.', gfx: [{ t: 'hud', rows: [{ label: 'Strongest window', value: '18:00–20:00' }], pos: [56, 300] }] },
    END(`Know your street's real hours. ${FREE}`, "Know your street's **real hours.**", 'Conoce el horario real de tu calle. Pruébalo gratis una semana.'),
  ] },
  { ...meta('07'), scenes: [
    { clip: 'c07a', vo: 'You spent your whole Sunday on a new window display.', es: 'Te has pasado el domingo entero montando un escaparate nuevo.', gfx: [{ t: 'hook', text: 'You spent **all Sunday** on your new window.' }] },
    { clip: 'c07b', vo: 'Monday morning. Did anyone notice?', es: 'Lunes por la mañana. ¿Alguien lo ha notado?', gfx: [{ t: 'hook', text: 'Did anyone **notice?**' }] },
    { bg: 'dark', vo: 'We estimate how many passers-by look at your window, and for how long. Before, and after.', es: 'Estimamos cuánta gente que pasa mira tu escaparate, y durante cuánto tiempo. Antes y después.', gfx: [{ t: 'compare', title: 'Look rate', a: { label: 'Old window', value: '24%' }, b: { label: 'New window', value: '31%' }, sub: 'Est. look time  2.1 s  →  3.4 s' }] },
    { clip: ['c07b', 'c02b'], vo: 'So you can compare one display with the next, instead of hoping.', es: 'Para que compares un escaparate con el siguiente, en vez de cruzar los dedos.' },
    END(`See if your window is working. ${FREE}`, 'See if your window **is working.**', 'Comprueba si tu escaparate funciona. Pruébalo gratis una semana.'),
  ] },
  { ...meta('08'), scenes: [
    { clip: 'c08a', vo: 'You know exactly what your location costs.', es: 'Sabes exactamente lo que cuesta tu local.', gfx: [{ t: 'hook', text: 'You know what your location **costs.**' }] },
    { clip: 'c08b', vo: 'Do you know what it delivers?', es: '¿Sabes lo que te da?', gfx: [{ t: 'hook', text: 'Do you know what it **delivers?**' }] },
    { clip: ['c08b', 'c19a'], vo: 'Foot traffic is the reason you pay for a street-front location. Most owners have never seen a number for it.', es: 'El paso de gente es la razón por la que pagas un local a pie de calle. La mayoría de dueños nunca ha visto una cifra.' },
    { bg: 'dark', vo: 'We put numbers on it: how many pass, how many look, for how long, and when.', es: 'Le ponemos cifras: cuántos pasan, cuántos miran, durante cuánto tiempo y cuándo.', gfx: [{ t: 'tiles', layout: 'stack', items: [{ label: 'Passers-by / week', value: 15288, at: 0.3 }, { label: 'Look rate', value: '31.8%', at: 1.1 }, { label: 'Est. look time', value: '3.4 s', at: 1.9 }, { label: 'Strongest window', value: '17:00–19:00', at: 2.7 }] }] },
    END(`Know what your location gives you. ${FREE}`, 'Know what your location **gives you.**', 'Sabe lo que te da tu ubicación. Pruébalo gratis una semana.'),
  ] },
  { ...meta('09'), scenes: [
    { clip: 'c09a', vo: 'Before your next promotion, one question.', es: 'Antes de tu próxima promoción, una pregunta.', gfx: [{ t: 'hook', text: 'Before your next **promotion…**' }] },
    { clip: 'c09b', vo: 'When is your street actually busy?', es: '¿Cuándo está tu calle llena de verdad?', gfx: [{ t: 'hook', text: 'When is your street **actually busy?**' }] },
    { clip: ['c09a', 'c04b'], vo: 'A lunch deal promoted in a dead hour is just a sign on the pavement.', es: 'Una oferta de mediodía anunciada en una hora muerta es solo un cartel en la acera.' },
    { bg: 'dark', vo: 'We show you the activity outside by hour and by day. Time it, then compare the weeks.', es: 'Te mostramos la actividad de fuera por hora y por día. Elige el momento y luego compara las semanas.', gfx: [{ t: 'hours', title: 'Passers-by per hour', highlight: [12, 14] }] },
    END(`Time your next promotion with data. ${FREE}`, 'Time your next promotion **with data.**', 'Elige el momento de tu promoción con datos. Pruébalo gratis una semana.'),
  ] },
  { ...meta('10', { message: 'Puedes tener la tienda correcta en la calle equivocada, o el escaparate equivocado para tu calle. Se puede estimar quién pasa, en agregado.' }), scenes: [
    { clip: 'c10a', vo: 'Who do you think walks past your shop?', es: '¿Quién crees que pasa por delante de tu tienda?', gfx: [{ t: 'hook', text: '**Who** walks past your shop?' }] },
    { clip: 'c10b', vo: 'You open a skate shop. Most people walking past are over fifty.', es: 'Abres una tienda de skate. La mayoría de quienes pasan tiene más de cincuenta.' },
    { clip: 'c09b', vo: 'Your menu is built for students. The street is full of office workers.', es: 'Tu carta está pensada para estudiantes. La calle está llena de oficinistas.' },
    { bg: 'dark', plain: true, vo: 'Right shop, wrong street. Or just the wrong window for it.', es: 'Tienda correcta, calle equivocada. O simplemente el escaparate equivocado para ella.', gfx: [{ t: 'bigtext', text: 'Right shop. **Wrong street?**' }] },
    { bg: 'dark', vo: 'We estimate the mix of age groups and gender out front. Totals only, never individuals.', es: 'Estimamos la mezcla de grupos de edad y sexo delante de tu local. Solo totales, nunca personas.', gfx: [{ t: 'demo' }] },
    { clip: 'c10a', vo: 'So your window can speak to the street you actually have.', es: 'Para que tu escaparate le hable a la calle que tienes de verdad.' },
    END(`Meet the street you actually have. ${FREE}`, 'Meet the street you **actually have.**', 'Conoce la calle que tienes de verdad. Pruébalo gratis una semana.'),
  ] },
  { ...meta('11'), scenes: [
    { clip: 'c11a', vo: 'I can see my street myself.', es: 'Mi calle ya la veo yo.', gfx: [{ t: 'quote', text: 'I can see my street myself.' }] },
    { clip: 'c11a', vo: 'Sure. Between the coffees.', es: 'Claro. Entre café y café.', gfx: [{ t: 'hud', title: 'While you made this coffee', rows: [{ label: 'Walked past', value: 6 }], pos: [640, 300] }] },
    { clip: 'c11b', vo: 'While you made this one, fourteen people walked past. Three looked in. You saw none of them.', es: 'Mientras hacías este, han pasado catorce personas. Tres han mirado dentro. No has visto a ninguna.', gfx: [{ t: 'hud', title: 'While you made this coffee', rows: [{ label: 'Walked past', value: 14, at: 0.2 }, { label: 'Looked in', value: 3, at: 2.4 }], pos: [640, 300] }] },
    { bg: 'dark', plain: true, vo: "You notice the street when you're free. We measure it when you're busy.", es: 'Tú te fijas en la calle cuando estás libre. Nosotros la medimos cuando estás ocupada.', gfx: [{ t: 'bigtext', text: "You notice it when you're free. We measure it **when you're busy.**" }] },
    END(`We count the street while you work. ${FREE}`, 'We count the street **while you work.**', 'Contamos la calle mientras trabajas. Pruébalo gratis una semana.'),
  ] },
  { ...meta('12', { message: 'La cámara nunca graba: solo extrae cifras, 24/7. Recuentos, no caras.' }), scenes: [
    { clip: 'c12a', vo: 'A camera on my storefront? What about privacy?', es: '¿Una cámara en mi escaparate? ¿Y la privacidad?', gfx: [{ t: 'quote', text: 'A camera on my storefront? What about privacy?' }] },
    { clip: 'c05c', vo: "Fair question. Here's the important part: the camera never records.", es: 'Buena pregunta. Lo importante: la cámara nunca graba.', gfx: [{ t: 'hook', text: 'It **never records.**' }] },
    { bg: 'dark', plain: true, vo: 'It reads the scene, keeps the numbers, and lets the image go.', es: 'Lee la escena, se queda con las cifras y deja ir la imagen.', gfx: [{ t: 'dots' }] },
    { bg: 'dark', plain: true, vo: 'No video. No faces. No identities.', es: 'Sin vídeo. Sin caras. Sin identidades.', gfx: [{ t: 'checklist', style: 'cross', items: ['Video recordings', 'Facial recognition', 'Identity tracking'], step: 0.75 }] },
    { clip: 'c19a', vo: 'Just counts, rates and trends. Twenty-four seven.', cap: 'Just counts, rates and trends. 24/7.', es: 'Solo recuentos, tasas y tendencias. 24/7.', gfx: [{ t: 'zone', label: 'Passers-by', from: 2178, to: 2184 }] },
    END(`Counts, not faces. ${FREE}`, 'Counts, **not faces.**', 'Recuentos, no caras. Pruébalo gratis una semana.'),
  ] },
  { ...meta('13', { message: 'Tres preguntas sencillas de cualquier dueño, cada una con una acción clara.' }), scenes: [
    { clip: 'c13a', vo: 'Okay. You have the numbers. Now what?', es: 'Vale. Ya tienes los números. ¿Y ahora qué?', gfx: [{ t: 'quote', text: 'OK, I have the numbers. Now what?' }] },
    { clip: 'c06b', vo: 'Busy at six, but you close at six? Stay open an hour longer.', es: '¿Hay gente a las seis pero cierras a las seis? Abre una hora más.', gfx: [{ t: 'tag', text: '1 · Your hours' }, { t: 'hud', rows: [{ label: 'Busiest hour', value: '18:00–19:00' }], pos: [56, 400] }] },
    { clip: 'c13b', vo: 'Few people look at your window? Change it. Then watch the number.', es: '¿Poca gente mira tu escaparate? Cámbialo. Y mira la cifra.', gfx: [{ t: 'tag', text: '2 · Your window' }, { t: 'hud', rows: [{ label: 'Look rate · before', value: '24%', at: 0.3 }, { label: 'Look rate · after', value: '31%', at: 2.0 }], pos: [56, 400] }] },
    { clip: 'c16a', vo: 'Slow month? Check whether the street was slow too.', es: '¿Mes flojo? Comprueba si la calle también lo estuvo.', gfx: [{ t: 'tag', text: '3 · Your month' }, { t: 'hud', rows: [{ label: 'Passers-by vs last month', value: '−18%' }], pos: [56, 400] }] },
    { clip: 'c13a', vo: 'Simple questions. Finally with answers.', es: 'Preguntas sencillas. Por fin con respuesta.' },
    END(`Numbers you can act on. ${FREE}`, 'Numbers you can **act on.**', 'Cifras con las que puedes actuar. Pruébalo gratis una semana.'),
  ] },
  { ...meta('14', { slug: 'guess-the-hour', type: 'Romper el feed · juego', title: 'Juego: adivina la hora más concurrida', persona: 'Cualquier propietario con fachada a la calle', situation: 'Cree conocer su calle de memoria.', question: '¿De verdad sé a qué hora pasa más gente por mi puerta?', message: 'Tú lo adivinas; la cámara lo mide, 24/7 y sin grabar.', proof: 'El espectador elige entre tres momentos y el gráfico por horas revela la respuesta.', objection: '«Mi calle me la conozco.»', hypothesis: 'Un juego de adivinar retiene hasta la revelación y demuestra el valor del producto.', signal: 'Retención hasta la revelación y comentarios.' }), scenes: [
    { clip: ['c09b', 'c06b'], vo: 'Quick game. One street, three moments. When is it busiest?', es: 'Juego rápido. Una calle, tres momentos. ¿Cuándo pasa más gente?', gfx: [{ t: 'hook', text: 'Guess the **busiest hour.**' }] },
    { clip: 'c04b', vo: 'A: nine in the morning.', es: 'A: las nueve de la mañana.', gfx: [{ t: 'tag', text: 'A · 09:00', big: true }] },
    { clip: 'c09b', vo: 'B: lunchtime.', es: 'B: la hora de comer.', gfx: [{ t: 'tag', text: 'B · 13:00', big: true }] },
    { clip: 'c06b', vo: 'C: half past six.', es: 'C: las seis y media.', gfx: [{ t: 'tag', text: 'C · 18:30', big: true }] },
    { clip: 'c19a', dim: true, vo: 'Lock in your answer.', es: 'Elige tu respuesta.', tail: 1.1, gfx: [{ t: 'hook', pos: 'center', text: 'A, B or **C?**' }, { t: 'timer', seconds: 3, label: 'Lock in your answer' }] },
    { bg: 'dark', vo: "It's C. And most shops on this street close at six.", es: 'Es la C. Y la mayoría de tiendas de esta calle cierra a las seis.', gfx: [{ t: 'hours', title: 'Passers-by per hour', highlight: [18, 20], closedAt: 18 }] },
    { clip: 'c05c', vo: 'You guessed. Our camera measures it. Twenty-four seven, without ever recording.', cap: 'You guessed. Our camera measures it. 24/7, without ever recording.', es: 'Tú lo has adivinado. Nuestra cámara lo mide. 24/7 y sin grabar nunca.' },
    END(`Stop guessing your street. ${FREE}`, 'Stop guessing. **Start knowing.**', 'Deja de adivinar tu calle. Pruébalo gratis una semana.'),
  ] },
  { ...meta('15', { slug: 'who-looked', type: 'Romper el feed · juego', title: 'Juego: ¿has visto quién ha mirado?', persona: 'Cualquier propietario con escaparate', situation: 'Cree que se da cuenta de quién mira su escaparate.', question: '¿Soy capaz de ver quién se fija en mi escaparate?', message: 'Tus ojos se pierden casi todas las miradas; la cámara las cuenta todas, 24/7 y sin grabar.', proof: 'El espectador intenta detectar una mirada en tres segundos; después, la escala real de un día.', objection: '«Yo ya veo quién mira.»', hypothesis: 'Poner a prueba al espectador demuestra la superioridad de la medición frente a la observación.', signal: 'Retención a 5 s y comentarios.' }), scenes: [
    { clip: 'c07b', vo: 'Quick test. Watch this shop window. Somebody is about to look at it.', es: 'Prueba rápida. Mira este escaparate. Alguien está a punto de mirarlo.', gfx: [{ t: 'hook', text: 'Watch the window. **Who looks?**' }] },
    { clip: 'c07b', dur: 3.2, caption: false, gfx: [{ t: 'timer', seconds: 3, label: 'Spot who looks' }] },
    { clip: 'c07b', vo: 'Did you catch it? One man slowed down and looked. About three seconds.', es: '¿Lo has visto? Un hombre ha frenado y ha mirado. Unos tres segundos.', gfx: [{ t: 'hud', title: 'Display zone', rows: [{ label: 'Est. viewers', value: 1, at: 0.3 }, { label: 'Est. viewing time', value: '3.4 s', at: 1.6 }], pos: [56, 300] }] },
    { clip: 'c19a', vo: 'Now try that with two thousand people a day.', es: 'Ahora inténtalo con dos mil personas al día.', gfx: [{ t: 'zone', label: 'Passers-by', from: 2176, to: 2184 }] },
    { clip: 'c05c', vo: "Our camera doesn't blink. It counts every look, twenty-four seven, and never records.", cap: "Our camera doesn't blink. It counts every look, 24/7, and never records.", es: 'Nuestra cámara no parpadea. Cuenta cada mirada, 24/7, y nunca graba.' },
    END(`Your eyes miss it. Our camera doesn't. ${FREE}`, "Your eyes miss it. **Our camera doesn't.**", 'Tus ojos se lo pierden. Nuestra cámara no. Pruébalo gratis una semana.'),
  ] },
  { ...meta('16'), scenes: [
    { bg: 'dark', plain: true, vo: "This is an ad about what our product can't do.", es: 'Este es un anuncio sobre lo que nuestro producto no puede hacer.', gfx: [{ t: 'bigtext', text: "An ad about what our product **can't do.**" }] },
    { clip: 'c16a', vo: "It can't tell you why sales dropped. It can't see who bought what.", es: 'No puede decirte por qué han bajado las ventas. No ve quién ha comprado qué.', gfx: [{ t: 'tag', text: "Can't: explain sales" }] },
    { clip: 'c16b', vo: 'And its numbers are estimates. Rain, glare or a parked van can throw them off.', es: 'Y sus cifras son estimaciones. La lluvia, los reflejos o una furgoneta aparcada pueden alterarlas.' },
    { clip: 'c05c', vo: 'What it can do: count.', es: 'Lo que sí puede: contar.', gfx: [{ t: 'hook', text: 'What it **can** do:' }] },
    { clip: ['c01c', 'c07b'], vo: 'How many people pass your storefront, how many look, and for how long. Hour by hour, twenty-four seven.', cap: 'How many people pass your storefront, how many look, and for how long. Hour by hour, 24/7.', es: 'Cuánta gente pasa por tu fachada, cuánta mira y durante cuánto tiempo. Hora a hora, 24/7.', gfx: [{ t: 'hud', rows: [{ label: 'Passers-by', value: 2184, at: 0.3 }, { label: 'Looked', value: '31.8%', at: 2.2 }, { label: 'Est. look time', value: '3.4 s', at: 3.6 }], pos: [56, 300] }] },
    { bg: 'dark', plain: true, vo: 'And when the data is weak, we say so.', es: 'Y cuando el dato es flojo, lo decimos.', gfx: [{ t: 'bigtext', text: 'When the data is weak, **we say so.**' }] },
    END(`Useful numbers. Honest limits. ${FREE}`, 'Useful numbers. **Honest limits.**', 'Cifras útiles. Límites honestos. Pruébalo gratis una semana.'),
  ] },
  { ...meta('17', { title: 'La oferta: ve lo que tu fachada se está perdiendo', message: 'Cada día la gente decide en segundos si entra; nosotros te enseñamos cuánta pasa, mira y se para, sin grabar y 24/7.', proof: 'Demostración en escena + cámara pequeña + semana gratis.', objection: '«No sé qué gano yo.»' }), scenes: [
    { clip: ['c19a', 'c07b'], vo: 'Every day, hundreds of people decide in a few seconds whether to walk into your shop.', es: 'Cada día, cientos de personas deciden en pocos segundos si entran en tu tienda.', gfx: [{ t: 'hook', text: 'They decide in **seconds.**' }] },
    { clip: 'c18c', vo: 'And you never see it happen.', es: 'Y tú nunca lo ves.' },
    { clip: 'c02a', vo: 'We show you how many pass, how many look, for how long, and when.', es: 'Te enseñamos cuántos pasan, cuántos miran, durante cuánto tiempo y cuándo.', gfx: [{ t: 'zone', label: 'Passers-by', from: 1198, to: 1204 }] },
    { clip: 'c05c', vo: 'One small camera. No recording. Twenty-four seven.', cap: 'One small camera. No recording. 24/7.', es: 'Una cámara pequeña. Sin grabar. 24/7.' },
    END(`See what your storefront is missing. ${FREE}`, 'See what your storefront **is missing.**', 'Mira lo que tu fachada se está perdiendo. Pruébalo gratis una semana.'),
  ] },
  { ...meta('18'), scenes: [
    { clip: 'c18a', vo: "I'm a shop window. I've been standing here all day.", es: 'Soy un escaparate. Llevo aquí todo el día.', gfx: [{ t: 'meme', text: "POV: you're a shop window" }] },
    { clip: 'c18b', vo: 'About two thousand people walked past me. Seven hundred looked. Most of them for about three seconds.', es: 'Han pasado unas dos mil personas. Setecientas han mirado. La mayoría, unos tres segundos.', gfx: [{ t: 'hud', rows: [{ label: 'Walked past', value: 2184, at: 0.2 }, { label: 'Looked', value: 694, at: 2.2 }, { label: 'Est. look time', value: '3.4 s', at: 3.6 }], pos: [56, 300] }] },
    { clip: 'c18c', vo: 'My owner has no idea. Nobody counts.', es: 'Mi dueño no tiene ni idea. Nadie lo cuenta.' },
    { clip: 'c05c', vo: 'Then they gave me a tiny camera. Now somebody counts. Twenty-four seven.', cap: 'Then they gave me a tiny camera. Now somebody counts. 24/7.', es: 'Luego me pusieron una cámara diminuta. Ahora alguien cuenta. 24/7.' },
    END(`Give your window a voice. ${FREE}`, 'Give your window **a voice.**', 'Dale voz a tu escaparate. Pruébalo gratis una semana.'),
  ] },
  { ...meta('19'), scenes: [
    { clip: 'c19a', vo: 'Quick test. Count everyone who walks past this shop.', es: 'Prueba rápida. Cuenta a todos los que pasan por delante de esta tienda.', gfx: [{ t: 'hook', text: 'Count the people. **5 seconds.**' }] },
    { clip: 'c19a', dur: 4.2, caption: false, gfx: [{ t: 'timer', seconds: 5 }] },
    { clip: 'c19b', vo: 'Got a number? Good. Now, how many of them looked at the window?', es: '¿Tienes un número? Bien. Ahora: ¿cuántos han mirado el escaparate?', gfx: [{ t: 'hook', text: 'OK. How many **looked?**' }] },
    { bg: 'dark', plain: true, vo: 'That was five seconds. Your shop does this ten hours a day.', es: 'Eso han sido cinco segundos. Tu tienda vive esto diez horas al día.', gfx: [{ t: 'bigtext', text: '5 seconds. Your shop does this **10 hours a day.**' }] },
    { clip: 'c19b', vo: "You can't count that. We can estimate it.", es: 'Eso no lo puedes contar. Nosotros podemos estimarlo.', gfx: [{ t: 'zone', label: 'Passers-by', from: 2177, to: 2184 }] },
    END(`You can't count it. We can. ${FREE}`, "You can't count it. **We can.**", 'Tú no puedes contarlo. Nosotros sí. Pruébalo gratis una semana.'),
  ] },
  { ...meta('20'), scenes: [
    { clip: 'c20a', vo: 'Sebastiaan had a busy street and a quiet shop.', es: 'Sebastiaan tenía una calle llena y una tienda tranquila.', gfx: [{ t: 'hook', text: 'A busy street. **A quiet shop.**' }] },
    { clip: 'c20b', vo: 'He tried things. A new sign. Longer Saturdays. A sale rack out front.', es: 'Probó cosas. Un cartel nuevo. Sábados más largos. Un expositor de ofertas en la puerta.' },
    { clip: 'c20c', vo: 'Some weeks felt better. He never knew why.', es: 'Algunas semanas parecían mejores. Nunca supo por qué.' },
    { clip: 'c05c', vo: 'Then he had his storefront measured.', es: 'Entonces hizo medir su fachada.' },
    { bg: 'dark', vo: "It turned out his street was busiest on weekday evenings, after he'd closed.", es: 'Resultó que su calle estaba más llena las tardes entre semana, cuando ya había cerrado.', gfx: [{ t: 'hours', title: 'Passers-by per hour · weekdays', highlight: [18, 20], closedAt: 18 }] },
    { clip: 'c20e', vo: 'And most people passed without looking at the window.', es: 'Y que la mayoría pasaba sin mirar el escaparate.', gfx: [{ t: 'hud', rows: [{ label: 'Look rate', value: '11.2%' }], pos: [56, 300] }] },
    { clip: 'c20f', vo: 'So he shifted his hours and rebuilt the window. Now he can check, week by week, whether more people look.', es: 'Así que cambió su horario y rehízo el escaparate. Ahora puede comprobar, semana a semana, si mira más gente.' },
    { clip: 'c20g', vo: 'He stopped guessing.', es: 'Dejó de adivinar.', tail: 0.4, gfx: [{ t: 'hook', text: 'He stopped **guessing.**' }] },
    END(`Stop guessing. ${FREE}`, 'Stop **guessing.**', 'Deja de adivinar. Pruébalo gratis una semana.'),
  ] },
];
