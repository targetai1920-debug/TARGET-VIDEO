// Target Media Analytics — versión NEERLANDESA de los 20 anuncios de v3.
// No es otro guion: se parte de ads.mjs (mismos planos, orden, gráficos, música y cifras) y se
// sustituye cada frase por su traducción. Si falta alguna traducción, falla: nada queda en inglés.
// Criterio: neerlandés de Países Bajos, tuteo («je»), vocabulario de comercio («passanten»,
// «etalage», «actie»). «Café» se traduce por «koffiezaak» (en neerlandés «café» es un bar).
import { ADS as EN, BRAND as BRAND_EN } from './ads.mjs';

export const LANG = 'nl';
export const BRAND = { ...BRAND_EN, cta: 'Start je gratis week', offer: '1 week gratis proberen' };

// Textos fijos de los gráficos (pipeline/template/gfx.js)
export const UI = {
  locale: 'nl-NL',
  sample: 'Voorbeelddata', sampleShort: 'Voorbeelddata', device: 'Voorbeelddata', sampleEst: 'Voorbeelddata · schattingen',
  close: 'Je sluit', strongest: 'Drukste uren', story: 'Fictief verhaal',
  timer: 'Tel iedereen die langsloopt',
  demoTitle: 'Geschatte mix buiten · totalen', women: 'Vrouwen', men: 'Mannen',
  agg: 'passanten vandaag · één getal, geen personen', chips: ['Aantallen', 'Percentages', 'Trends'],
  fine: 'Getoonde cijfers zijn voorbeelden, geen klantresultaten.', fineStory: 'Fictief verhaal en voorbeeldcijfers, geen klantresultaten.',
  report: { hd: 'Kwartaaloverzicht', q: 'Q3', h: 'Wat er voor je etalage gebeurde', kp: [['Passanten', '198.744'], ['Kijkpercentage', '31,8%'], ['Kijktijd', '3,4 s']],
    ln: ['Doordeweekse avonden waren je drukste uren.', 'In week 7–13 was je kijkpercentage hoger dan in week 1–6.', 'Op zaterdag was het drukker dan vorig kwartaal.'], ft: 'Voorbeeld ter illustratie · schattingen, geen garanties' },
};

// ───── locución
const VO = {
  'Try it free for a week.': 'Probeer het een week gratis.',
  // 01
  'How many people walked past your shop today?': 'Hoeveel mensen liepen er vandaag langs je winkel?',
  'Most owners have to guess.': 'De meeste ondernemers moeten gokken.',
  'We install one small camera at your storefront.': 'Wij installeren één kleine camera bij je etalage.',
  'From then on, it answers three questions.': 'Vanaf dat moment beantwoordt hij drie vragen.',
  'How many people pass your storefront?': 'Hoeveel mensen lopen er langs je etalage?',
  'How many of them look?': 'Hoeveel van hen kijken?',
  'And for how long?': 'En hoe lang?',
  'Hour by hour, you see when your street is busiest.': 'Uur voor uur zie je wanneer je straat het drukst is.',
  'See your street in numbers.': 'Bekijk je straat in cijfers.',
  // 02
  'A hundred people just walked past your window.': 'Er liepen net honderd mensen langs je etalage.',
  'How many actually looked?': 'Hoeveel van hen keken er echt?',
  'Passing and looking are two very different numbers. Most shops know neither.': 'Langslopen en kijken zijn twee heel verschillende cijfers. De meeste winkels kennen geen van beide.',
  'Neither one is a sale. But together, they tell you if your storefront is doing its job.': 'Geen van beide is een verkoop. Maar samen vertellen ze je of je etalage zijn werk doet.',
  'We measure both.': 'Wij meten beide.',
  // 03
  "Here's what you actually get from us.": 'Dit is wat je echt van ons krijgt.',
  'A small camera in your window, quietly counting.': 'Een kleine camera in je etalage, die stilletjes telt.',
  'A dashboard with your passers-by, your look rate, and how long people look.': 'Een dashboard met je passanten, je kijkpercentage, en hoe lang mensen kijken.',
  'Your strong and weak hours.': 'Je sterke en zwakke uren.',
  'And every quarter, a plain-language summary of what changed.': 'En elk kwartaal een samenvatting in gewone taal van wat er is veranderd.',
  'No jargon. No black box. If the data is weak, we tell you.': 'Geen jargon. Geen black box. Is de data zwak? Dan zeggen we dat.',
  'Know what happens out front.': 'Weet wat er voor je deur gebeurt.',
  // 04
  'A quiet café.': 'Een rustige koffiezaak.',
  'But is it a quiet street?': 'Maar is het ook een rustige straat?',
  "If nobody walks past, that's a location problem.": 'Loopt er niemand langs? Dan is je locatie het probleem.',
  "If hundreds walk past and nobody looks, that's a storefront problem.": 'Lopen er honderden mensen langs en kijkt er niemand? Dan is je etalage het probleem.',
  'From behind the counter, they look exactly the same.': 'Vanachter de toonbank zie je het verschil niet.',
  'We measure what happens out front, so you can tell them apart.': 'Wij meten wat er voor je deur gebeurt, zodat jij het verschil wel ziet.',
  'Is it the street, or the storefront? Find out.': 'Ligt het aan de straat, of aan je etalage? Kom erachter.',
  // 05
  'This is one way to find out how many people pass your shop.': 'Dit is één manier om te ontdekken hoeveel mensen er langs je winkel lopen.',
  'The problem: you also have a shop to run.': 'Het probleem: je hebt ook nog een winkel te runnen.',
  'So we built a camera that counts for you.': 'Dus bouwden wij een camera die voor je telt.',
  'All day, every day. And it never needs a coffee break.': 'De hele dag, elke dag. En een koffiepauze heeft hij nooit nodig.',
  'Put the clicker down.': 'Leg die teller maar weg.',
  // 06
  'You close at six.': 'Je sluit om zes uur.',
  'What if your street is busiest at half past?': 'Maar wat als je straat om half zeven het drukst is?',
  'Opening hours, staffing, when the lights go on. Most of it is decided by habit.': 'Openingstijden, personeel, wanneer de lampen aangaan. De meeste keuzes maak je uit gewoonte.',
  "We show you your street's strong and weak hours, so the next decision starts from a measurement.": 'Wij laten je de sterke en zwakke uren van je straat zien, zodat je volgende beslissing begint met een meting.',
  "Know your street's real hours.": 'Leer de echte uren van je straat kennen.',
  // 07
  'You spent your whole Sunday on a new window display.': 'Je was de hele zondag bezig met een nieuwe etalage.',
  'Monday morning. Did anyone notice?': 'Maandagochtend. Is het iemand opgevallen?',
  'We estimate how many passers-by look at your window, and for how long. Before, and after.': 'Wij schatten hoeveel passanten naar je etalage kijken, en hoe lang. Ervoor, en erna.',
  'So you can compare one display with the next, instead of hoping.': 'Zo vergelijk je de ene etalage met de volgende, in plaats van te hopen.',
  'See if your window is working.': 'Kijk of je etalage werkt.',
  // 08
  'You know exactly what your location costs.': 'Je weet precies wat je locatie kost.',
  'Do you know what it delivers?': 'Weet je ook wat die oplevert?',
  'Foot traffic is the reason you pay for a street-front location. Most owners have never seen a number for it.': 'Passanten zijn de reden dat je voor een pand aan de straat betaalt. De meeste ondernemers hebben daar nog nooit een cijfer van gezien.',
  'We put numbers on it: how many pass, how many look, for how long, and when.': 'Wij geven je de cijfers: hoeveel mensen langslopen, hoeveel er kijken, hoe lang, en wanneer.',
  'Know what your location gives you.': 'Weet wat je locatie je oplevert.',
  // 09
  'Before your next promotion, one question.': 'Voor je volgende actie, één vraag.',
  'When is your street actually busy?': 'Wanneer is het echt druk in je straat?',
  'A lunch deal promoted in a dead hour is just a sign on the pavement.': 'Een lunchdeal op een dood moment is niet meer dan een bord op de stoep.',
  'We show you the activity outside by hour and by day. Time it, then compare the weeks.': 'Wij laten je zien hoe druk het buiten is, per uur en per dag. Kies je moment, en vergelijk daarna de weken.',
  'Time your next promotion with data.': 'Plan je volgende actie met data.',
  // 10
  'Who do you think walks past your shop?': 'Wie denk je dat er langs je winkel loopt?',
  'You open a skate shop. Most people walking past are over fifty.': 'Je opent een skatewinkel. De meeste mensen die langslopen, zijn boven de vijftig.',
  'Your menu is built for students. The street is full of office workers.': 'Je menukaart is gemaakt voor studenten. De straat zit vol kantoorpersoneel.',
  'Right shop, wrong street. Or just the wrong window for it.': 'Juiste winkel, verkeerde straat. Of gewoon de verkeerde etalage voor die straat.',
  "We estimate who's out there, by age group and gender. Always as totals, never as individuals.": 'Wij schatten wie er buiten loopt, per leeftijdsgroep en geslacht. Altijd als totaal, nooit per persoon.',
  'So your window can speak to the street you actually have.': 'Zo spreekt je etalage de straat aan die je echt hebt.',
  'Get to know your street.': 'Leer je straat kennen.',
  // 11
  'I can see my street myself.': 'Ik zie mijn straat zelf wel.',
  'Sure. Between the coffees.': 'Tuurlijk. Tussen de koffies door.',
  'While you made this one, fourteen people walked past. Three looked in. You saw none of them.': 'Terwijl je deze maakte, liepen er veertien mensen langs. Drie keken naar binnen. Je hebt ze geen van allen gezien.',
  "You notice the street when you're free. We measure it when you're busy.": 'Jij ziet de straat als je even tijd hebt. Wij meten hem als je het druk hebt.',
  'We count the street while you work.': 'Wij tellen terwijl jij werkt.',
  // 12
  'A camera on my storefront? What about privacy?': 'Een camera bij mijn etalage? En de privacy dan?',
  "Fair question. So here's how it works: it never records.": 'Terechte vraag. Zo werkt het: hij maakt nooit opnames.',
  'It looks at the street, counts what it sees, and the picture is gone.': 'Hij kijkt naar de straat, telt wat hij ziet, en dan is het beeld weg.',
  'No video. No faces. No names.': 'Geen video. Geen gezichten. Geen namen.',
  'It just keeps counting, day and night. And all you ever get is numbers.': 'Hij blijft gewoon tellen, dag en nacht. En het enige wat jij krijgt, zijn cijfers.',
  'Counts, not faces.': 'Aantallen, geen gezichten.',
  // 13
  'Okay. You have the numbers. Now what?': 'Oké. Je hebt de cijfers. En nu?',
  'Busy at six, but you close at six? Stay open an hour longer.': 'Druk om zes uur, maar dan sluit je net? Blijf een uur langer open.',
  'Few people look at your window? Change it. Then watch the number.': 'Kijken er weinig mensen naar je etalage? Verander hem. En houd dan het cijfer in de gaten.',
  'Slow month? Check whether the street was slow too.': 'Rustige maand? Kijk of het op straat ook rustig was.',
  'Simple questions. Finally with answers.': 'Simpele vragen. Eindelijk met antwoorden.',
  'Numbers you can act on.': 'Cijfers waar je iets mee kunt.',
  // 14
  'Quick game. One street, three moments. When is it busiest?': 'Snel spelletje. Eén straat, drie momenten. Wanneer is het er het drukst?',
  'Is it A, nine in the morning? B, lunchtime? Or C, half past six?': 'Is het A, negen uur in de ochtend? B, lunchtijd? Of C, half zeven?',
  'Lock in your answer.': 'Kies je antwoord.',
  "It's C. And most shops on this street close at six.": 'Het is C. En de meeste winkels in deze straat sluiten om zes uur.',
  "You guessed. Our camera doesn't have to.": 'Jij moest gokken. Onze camera hoeft dat niet.',
  'Stop guessing your street.': 'Niet meer gokken hoe druk je straat is.',
  // 15
  'Quick test. Watch this shop window. Somebody is about to look at it.': 'Snelle test. Let op deze etalage. Er gaat zo iemand naar kijken.',
  'Did you catch it? One man slowed down and looked. About three seconds.': 'Zag je het? Eén man ging langzamer lopen en keek. Ongeveer drie seconden.',
  'Now try that with two thousand people a day.': 'Probeer dat nu eens met tweeduizend mensen per dag.',
  "Our camera doesn't blink. It catches every single look.": 'Onze camera knippert niet. Hij ziet elke blik.',
  "Your eyes miss it. Our camera doesn't.": 'Je ogen missen het. Onze camera niet.',
  // 16
  "This is an ad about what our product can't do.": 'Dit is een advertentie over wat ons product niet kan.',
  "It can't tell you why sales dropped. It can't see who bought what.": 'Het kan je niet vertellen waarom je omzet daalde. Het kan niet zien wie wat kocht.',
  'And its numbers are estimates. Rain, glare or a parked van can throw them off.': 'En de cijfers zijn schattingen. Regen, reflecties of een geparkeerd busje kunnen ze verstoren.',
  'What it can do: count.': 'Wat het wel kan: tellen.',
  'How many people pass your storefront, how many look, and for how long. Hour by hour, week after week.': 'Hoeveel mensen er langs je etalage lopen, hoeveel er kijken, en hoe lang. Uur na uur, week na week.',
  'And when the data is weak, we say so.': 'En als de data zwak is, dan zeggen we dat.',
  'Useful numbers. Honest limits.': 'Nuttige cijfers. Eerlijk over de grenzen.',
  // 17
  'Every day, hundreds of people decide in a few seconds whether to walk into your shop.': 'Elke dag beslissen honderden mensen in een paar seconden of ze je winkel binnenlopen.',
  'And you never see it happen.': 'En jij ziet het nooit gebeuren.',
  'We show you how many pass, how many look, for how long, and when.': 'Wij laten je zien hoeveel mensen langslopen, hoeveel er kijken, hoe lang, en wanneer.',
  'All from one small camera in your window.': 'Allemaal met één kleine camera in je etalage.',
  'See what your storefront is missing.': 'Zie wat je etalage misloopt.',
  // 18
  "I'm a shop window. I've been standing here all day.": 'Ik ben een etalage. Ik sta hier al de hele dag.',
  'About two thousand people walked past me. Seven hundred looked. Most of them for about three seconds.': 'Er liepen ongeveer tweeduizend mensen langs me. Zevenhonderd keken. De meesten zo\'n drie seconden.',
  'My owner has no idea. Nobody counts.': 'Mijn eigenaar heeft geen idee. Niemand telt.',
  'Somebody should.': 'Iemand zou het moeten doen.',
  'Now somebody does.': 'En nu doet iemand het.',
  'Give your window a voice.': 'Geef je etalage een stem.',
  // 19
  'Quick test. Count everyone who walks past this shop.': 'Snelle test. Tel iedereen die langs deze winkel loopt.',
  'Got a number? Good. Now, how many of them looked at the window?': 'Heb je een getal? Mooi. En hoeveel van hen keken naar de etalage?',
  'That was five seconds. Your shop does this ten hours a day.': 'Dat waren vijf seconden. Bij jouw winkel gaat dit tien uur per dag door.',
  "You can't count that. We can estimate it.": 'Dat kun jij niet tellen. Wij kunnen het schatten.',
  "You can't count it. We can.": 'Jij kunt het niet tellen. Wij wel.',
  // 20
  'Sebastiaan had a busy street and a quiet shop.': 'Sebastiaan had een drukke straat en een rustige winkel.',
  'He tried things. A new sign. Longer Saturdays. A sale rack out front.': 'Hij probeerde van alles. Een nieuw bord. Langer open op zaterdag. Een rek met aanbiedingen voor de deur.',
  'Some weeks felt better. He never knew why.': 'Sommige weken voelden beter. Hij wist nooit waarom.',
  'Then he had his storefront measured.': 'Toen liet hij meten wat er voor zijn deur gebeurde.',
  "It turned out his street was busiest on weekday evenings, after he'd closed.": 'Wat bleek: zijn straat was het drukst op doordeweekse avonden, als hij al dicht was.',
  'And most people passed without looking at the window.': 'En de meeste mensen liepen voorbij zonder naar de etalage te kijken.',
  'So he shifted his hours and rebuilt the window. Now he can check, week by week, whether more people look.': 'Dus paste hij zijn openingstijden aan en richtte hij de etalage opnieuw in. Nu kan hij week na week zien of er meer mensen kijken.',
  'He stopped guessing.': 'Hij stopte met gissen.',
  'Your turn.': 'Nu jij.',
};

// ───── textos en pantalla
const TXT = {
  // etiquetas
  'Passers-by': 'Passanten', 'Passers-by / week': 'Passanten / week', 'Passers-by per hour': 'Passanten per uur', 'Passers-by per hour · weekdays': 'Passanten per uur (ma–vr)', 'Passers-by vs last month': 'Passanten vs. vorige maand',
  'Display zone': 'Etalagezone', 'Est. viewers': 'Kijkers (schatting)', 'Est. viewing time': 'Kijktijd (schatting)', 'Est. look time': 'Kijktijd (schatting)', 'Look rate': 'Kijkpercentage', 'Look rate · before': 'Kijkpercentage · voor', 'Look rate · after': 'Kijkpercentage · na',
  'Walked past': 'Liepen langs', 'Looked': 'Keken', 'Looked in': 'Keken naar binnen', 'Of 100 passers-by': 'Van 100 passanten', 'Strongest window': 'Drukste uren', 'Busiest hour': 'Drukste uur', 'Strong & weak hours': 'Sterke & zwakke uren',
  'Old window': 'Oude etalage', 'New window': 'Nieuwe etalage', 'Est. look time  2.1 s  →  3.4 s': 'Kijktijd (schatting)  2,1 s  →  3,4 s', 'While you made this coffee': 'Terwijl jij deze koffie maakte',
  // 01–05
  'How many people walked past your shop **today?**': 'Hoeveel mensen liepen er **vandaag** langs je winkel?', '01 · Install': '01 · Installatie', 'See your street **in numbers.**': 'Bekijk je straat **in cijfers.**',
  '**100 people** just walked past your window.': 'Er liepen net **100 mensen** langs je etalage.', 'Pass ≠ Look ≠ **Buy**': 'Langslopen ≠ Kijken ≠ **Kopen**', 'We measure the first two.': 'Wij meten de eerste twee.', 'Pass. Look. **We measure both.**': 'Langslopen. Kijken. **Wij meten beide.**',
  'What you **actually get.**': 'Wat je **echt krijgt.**', 'Know what happens **out front.**': 'Weet wat er **voor je deur** gebeurt.',
  'A quiet café.': 'Een rustige koffiezaak.', 'But is it a **quiet street?**': 'Maar is het ook een **rustige straat?**', 'Few pass → location': 'Weinig passanten → locatie', 'Many pass, few look → storefront': 'Veel passanten, weinig kijkers → etalage', 'The street or the storefront? **Find out.**': 'De straat of je etalage? **Kom erachter.**',
  'Me, trying to count how many people pass my shop': 'Ik terwijl ik probeer te tellen hoeveel mensen er langs mijn winkel lopen', 'Put the clicker **down.**': 'Leg die teller **maar weg.**',
  // 06–10
  'You close at **6.**': 'Je sluit om **zes uur.**', 'What if your street peaks at **6:30?**': 'Wat als je straat piekt om **half zeven?**', "Know your street's **real hours.**": 'Leer de **echte uren** van je straat kennen.',
  'You spent **all Sunday** on your new window.': 'Je was **de hele zondag** bezig met je nieuwe etalage.', 'Did anyone **notice?**': 'Is het iemand **opgevallen?**', 'See if your window **is working.**': 'Kijk of je etalage **werkt.**',
  'You know what your location **costs.**': 'Je weet wat je locatie **kost.**', 'Do you know what it **delivers?**': 'Weet je ook wat die **oplevert?**', 'Know what your location **gives you.**': 'Weet wat je locatie **je oplevert.**',
  'Before your next **promotion…**': 'Voor je volgende **actie…**', 'When is your street **actually busy?**': 'Wanneer is het **echt druk** in je straat?', 'Time your next promotion **with data.**': 'Plan je volgende actie **met data.**',
  '**Who** walks past your shop?': '**Wie** loopt er langs je winkel?', 'Right shop. **Wrong street?**': 'Juiste winkel. **Verkeerde straat?**', 'Get to know **your street.**': 'Leer **je straat** kennen.',
  // 11–15
  'I can see my street myself.': 'Ik zie mijn straat zelf wel.', "You notice it when you're free. We measure it **when you're busy.**": 'Jij ziet je straat als je tijd hebt. Wij meten hem **als je het druk hebt.**', 'We count the street **while you work.**': 'Wij tellen **terwijl jij werkt.**',
  'A camera on my storefront? What about privacy?': 'Een camera bij mijn etalage? En de privacy dan?', 'It **never records.**': 'Hij maakt **nooit opnames.**', 'Video recordings': 'Video-opnames', 'Facial recognition': 'Gezichtsherkenning', 'Names or identities': 'Namen of identiteiten', 'Counting 24/7': 'Telt 24/7', 'Counts, **not faces.**': 'Aantallen, **geen gezichten.**',
  'OK, I have the numbers. Now what?': 'Oké, ik heb de cijfers. En nu?', '1 · Your hours': '1 · Je openingstijden', '2 · Your window': '2 · Je etalage', '3 · Your month': '3 · Je maand', 'Numbers you can **act on.**': 'Cijfers waar je **iets mee kunt.**',
  'Guess the **busiest hour.**': 'Raad het **drukste uur.**', 'A · 09:00': 'A · 09:00', 'B · 13:00': 'B · 13:00', 'C · 18:30': 'C · 18:30', 'A, B or **C?**': 'A, B of **C?**', 'Lock in your answer': 'Kies je antwoord', 'Stop guessing. **Start knowing.**': 'Niet meer gokken. **Gewoon weten.**',
  'Watch the window. **Who looks?**': 'Let op de etalage. **Wie kijkt er?**', 'Spot who looks': 'Zie jij wie er kijkt?', "Your eyes miss it. **Our camera doesn't.**": 'Je ogen missen het. **Onze camera niet.**',
  // 16–20
  "An ad about what our product **can't do.**": 'Een advertentie over wat ons product **niet kan.**', "Can't: explain sales": 'Kan niet: omzet verklaren', 'What it **can** do:': 'Wat het **wel** kan:', 'When the data is weak, **we say so.**': 'Is de data zwak? **Dan zeggen we dat.**', 'Useful numbers. **Honest limits.**': 'Nuttige cijfers. **Eerlijk over de grenzen.**',
  'They decide in **seconds.**': 'Ze beslissen in **een paar seconden.**', 'See what your storefront **is missing.**': 'Zie wat je etalage **misloopt.**',
  "POV: you're a shop window": 'POV: je bent een etalage', 'Give your window **a voice.**': 'Geef je etalage **een stem.**',
  'Count the people. **5 seconds.**': 'Tel de mensen. **5 seconden.**', 'OK. How many **looked?**': 'Oké. Hoeveel **keken** er?', '5 seconds. Your shop does this **10 hours a day.**': '5 seconden. Bij jouw winkel gaat dit **10 uur per dag** door.', "You can't count it. **We can.**": 'Jij kunt het niet tellen. **Wij wel.**',
  'A busy street. **A quiet shop.**': 'Een drukke straat. **Een rustige winkel.**', 'He stopped **guessing.**': 'Hij stopte **met gissen.**', 'Your **turn.**': 'Nu **jij.**',
};
const UNTIL = { morning: 'ochtend', lunchtime: 'lunchtijd' };

const missing = [];
const look = (map, t) => { if (map[t] == null) { missing.push(t); return t; } return map[t]; };
const vo = (v) => (v == null ? v : Array.isArray(v) ? v.map((t) => look(VO, t)) : look(VO, v));
const row = (r) => ({ ...r, label: look(TXT, r.label) });
function gfx(g) {
  const o = { ...g };
  for (const k of ['text', 'sub', 'title', 'label', 'line']) if (o[k] != null) o[k] = look(TXT, o[k]);
  if (o.rows) o.rows = o.rows.map(row);
  if (o.a) o.a = row(o.a); if (o.b) o.b = row(o.b);
  if (o.items) o.items = o.items.map((i) => (typeof i === 'string' ? look(TXT, i) : row(i)));
  return o;
}
const scene = (s) => {
  const o = { ...s, vo: vo(s.vo), gfx: (s.gfx || []).map(gfx) };
  if (s.vo == null) delete o.vo; else o.caption = true; // subtítulo en neerlandés siempre que se habla
  if (s.parts) o.parts = s.parts.map((p) => ({ ...p, until: p.until && look(UNTIL, p.until), gfx: (p.gfx || []).map(gfx) }));
  return o;
};
export const ADS = EN.map((ad) => ({ ...ad, scenes: ad.scenes.map(scene) }));
if (missing.length) throw new Error('Sin traducir al neerlandés:\n' + [...new Set(missing)].join('\n'));
const used = new Set(EN.flatMap((a) => a.scenes.flatMap((s) => [].concat(s.vo || [])))); const extra = Object.keys(VO).filter((k) => !used.has(k)); if (extra.length) throw new Error('Traducciones sin uso: ' + extra.join(' | '));
