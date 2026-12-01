// Planos de vídeo generados (imagen inicial → vídeo). Sin texto legible en imagen: todo rótulo va en
// la capa gráfica editable. `ref` = clip cuya imagen se usa como referencia de continuidad.
// `alias` = reutiliza el material de otro clip (no se genera).

export const STYLE = 'Photorealistic candid documentary still, vertical 9:16, shot on 35mm full-frame, shallow depth of field, natural muted colour grade, realistic skin texture and natural anatomy. Setting: Dutch city shopping street with brick facades and parked bicycles. Absolutely no text, no lettering, no logos, no readable signage anywhere in the image.';
export const MOTION = 'Realistic natural motion at normal speed, no cuts, no text or captions appearing, no morphing, stable anatomy.';

export const CLIPS = {
  // 01
  c01a: { img: 'Inside a small independent clothing boutique, a woman shop owner in her 30s with dark curly hair tied back, wearing a cream knit sweater, stands in the shop window area adjusting a scarf on a mannequin. Seen in profile from inside the shop. Behind the glass, pedestrians walk past on the pavement, softly out of focus. Soft morning daylight.',
          mot: 'Static camera. The woman carefully adjusts the scarf on the mannequin with both hands, then glances out through the window at the people walking past. Pedestrians keep walking past outside.' },
  c01b: { img: 'Close-up from inside a shop: two hands of a technician pressing a small palm-sized matte-black rectangular device with a single small round lens onto the upper inside corner of a large shop window frame. The device is plain, with no markings. Blurred street with pedestrians outside the glass. Soft daylight.',
          mot: 'Slow gentle push-in. The hands press the small black device firmly against the window frame, hold a moment, then let go and move out of frame; the device stays mounted. Blurred pedestrians pass outside.' },
  c01c: { img: 'View from inside a small independent clothing boutique looking out through a large clean shop window onto the street. In the lower foreground inside the shop, the back of a dressed mannequin and a wooden display table, softly out of focus. Outside, five pedestrians of different ages walk past on the pavement from left to right, one woman turning her head to glance at the window. Soft morning daylight.',
          mot: 'Static locked-off camera inside the boutique. Pedestrians outside keep walking naturally past the shop window at a normal pace; one woman turns her head and glances at the window display as she passes. New pedestrians enter from the left. Mannequin and table stay perfectly still.' },
  // 02
  c02a: { img: 'High-angle view from a first-floor window looking down at the pavement in front of an independent shop with a large display window and a plain dark awning. About nine pedestrians walk in both directions past the window; none of them stops. Overcast daylight.',
          mot: 'Static high-angle camera. Pedestrians walk steadily in both directions past the shop window; one person turns their head toward the window briefly while walking.' },
  c02b: { img: 'Street-level side view of the pavement in front of an independent ceramics shop window. A man and a woman in their 30s have stopped in front of the glass and are looking at the display, the woman pointing at something inside. Behind them other pedestrians walk past without looking. Overcast daylight.',
          mot: 'Static camera. The couple stands in front of the shop window looking at the display, the woman points and they lean in slightly, talking. Other pedestrians keep walking past behind them.' },
  // 03
  c03a: { img: 'Early morning inside a small homeware shop before opening. A woman shop owner in her 50s with short grey hair and glasses, wearing a navy cardigan, stands at the wooden counter opening a laptop, a cup of coffee beside it. The laptop is seen from behind so its screen is not visible. Warm shop lamps, dim blue street light through the window.',
          mot: 'Static camera. She opens the laptop lid fully, leans in and reads the screen attentively, then takes a sip of coffee. Calm, focused.' },
  c03b: { ref: 'c03a', img: 'The same woman shop owner in her 50s with short grey hair and glasses, navy cardigan, now standing just inside the glass door of her homeware shop in daylight, arms loosely crossed, looking out at the street with a calm, confident expression. Pedestrians pass outside.',
          mot: 'Static camera. She watches the street through the glass door, nods slightly to herself with a small confident smile. Pedestrians walk past outside.' },
  // 04
  c04a: { img: 'An empty neighbourhood café interior in the afternoon. The male owner in his 30s with a short beard and a black t-shirt stands behind the counter wiping it with a cloth, looking toward the door with a slightly worried expression. Empty tables and chairs, soft window light.',
          mot: 'Static camera. He slowly wipes the counter, pauses and looks toward the door and the street outside, then continues wiping. The café stays empty.' },
  c04b: { img: 'Exterior view from across the street of a small café frontage with a few empty terrace chairs and tables. Several pedestrians walk past on the pavement without looking at the café. Overcast afternoon light.',
          mot: 'Static camera. Pedestrians walk past the café in both directions without looking at it; a cyclist rides past. Terrace stays empty.' },
  c04c: { img: 'View from inside a café through its large front window onto the street. In the foreground on a wooden bar by the window, two espresso cups softly out of focus. Outside, four pedestrians walk past; one man glances in through the window. Afternoon light.',
          mot: 'Static camera inside the café. Pedestrians walk past the window outside; one man turns his head and glances inside as he walks by. Cups stay perfectly still.' },
  // 05
  c05a: { img: 'A tired but good-humoured shop owner in his 40s wearing a dark green apron stands in the open doorway of his small independent boutique, holding a small silver mechanical hand tally counter in his right hand, thumb on the button, watching pedestrians walk past on the pavement in front of him. Three pedestrians in casual autumn clothes pass in the foreground, slightly motion-blurred. Soft overcast daylight.',
          mot: 'Static camera. The shop owner clicks the hand tally counter with his thumb each time a pedestrian walks past, his eyes darting to follow each person, slightly overwhelmed and amused. Pedestrians keep crossing the foreground.' },
  c05b: { img: 'Inside a small independent gift shop, a woman customer in her 60s stands alone at an unattended wooden counter holding a small wrapped item, looking around for someone to help her, glancing toward the open shop door. Nobody is behind the counter. Daylight from the door.',
          mot: 'Static camera. The customer waits at the empty counter, looks around, checks her watch and glances toward the open door with mild impatience.' },
  c05c: { img: 'Close view from inside a shop: a small palm-sized matte-black rectangular device with a single small round lens and a tiny steady green status light, mounted at the top inside corner of a large shop window, in sharp focus. No markings on the device. Beyond the glass, pedestrians on the street are softly blurred.',
          mot: 'Very slow push-in on the small black device. Its tiny green light stays steady. Blurred pedestrians walk past outside the window in the background.' },
  // 06
  c06a: { img: 'Dusk on a shopping street. A bakery owner in his 50s wearing a white apron under an open jacket stands outside his small bakery, turning a key in the glass front door. The bakery interior behind the glass is dark. Street lamps are on, pedestrians walk past behind him on the pavement.',
          mot: 'Static camera. He turns the key to lock the glass door, pulls the handle once to check it is locked, then turns away from the door. Pedestrians keep walking past behind him.' },
  c06b: { img: 'Blue hour on a shopping street. A busy pavement with many pedestrians walking past a closed, dark bakery window. Warm street lamps and light from neighbouring shops, wet cobblestones reflecting light.',
          mot: 'Static camera. A steady dense stream of pedestrians walks past the dark closed shop window in both directions; a few cyclists pass in the background.' },
  // 07
  c07a: { img: 'Evening inside a boutique shop window. A woman shop owner in her 40s with shoulder-length red hair, wearing a black turtleneck, carefully adjusts a camel coat on a mannequin under warm spotlights. The street outside the glass is dark and empty.',
          mot: 'Static camera. She adjusts the collar and smooths the sleeve of the coat on the mannequin, steps back half a step to judge it, then adjusts it again.' },
  c07b: { img: 'Morning, seen from the pavement at an angle: a boutique display window with a mannequin wearing a camel coat. Five pedestrians walk past on the pavement; one man in his 30s has slowed down and is looking at the window display. Soft morning light.',
          mot: 'Static camera. Pedestrians walk past the boutique window; the man slows down, looks at the display for a moment, then continues walking. Others pass without looking.' },
  // 08
  c08a: { img: 'Top-down close-up of a wooden desk in the back office of a small shop: two hands holding a printed invoice sheet with blurred, unreadable grey lines, next to a set of shop keys, a calculator and a coffee mug. Warm desk lamp light.',
          mot: 'Static top-down camera. One hand puts the invoice down on the desk and taps a few keys on the calculator, the other hand picks up the shop keys and turns them over.' },
  c08b: { img: 'Wide golden-hour shot of a small independent corner shop with large display windows on a lively street. Pedestrians and two cyclists pass in front of the shop. Warm low sun, long shadows.',
          mot: 'Very slow push-in. Pedestrians walk past the shopfront in both directions and cyclists ride by; warm sunlight flickers between passers-by.' },
  // 09
  c09a: { img: 'A woman restaurant owner in her 30s with a ponytail, wearing a linen apron, carries a wooden A-frame pavement sign with a completely blank black chalkboard surface out of the door of her small lunchroom onto the pavement. Late morning light.',
          mot: 'Static camera. She carries the A-frame sign out, sets it down on the pavement, opens its legs and adjusts its angle toward the street, then looks up and down the street.' },
  c09b: { img: 'Lunchtime on a lively shopping street: many office workers and shoppers walk past a small lunchroom terrace, some carrying takeaway paper bags and coffee cups. Bright midday light.',
          mot: 'Static camera. A dense flow of people walks past the lunchroom terrace in both directions, some carrying takeaway bags; a couple glances at the terrace.' },
  // 10
  c10a: { img: 'Over-the-shoulder view from inside a café: the owner, a man in his 60s with grey hair wearing a brown apron, stands behind the front window holding a coffee cup, looking out thoughtfully at people walking past on the street. Soft daylight.',
          mot: 'Static camera. He watches the people walking past outside, slowly turning his head to follow them, and takes a sip from his cup.' },
  c10b: { img: 'Medium telephoto shot of a mixed group of pedestrians walking toward the camera on a shopping street: two students with backpacks, an older couple arm in arm, a father pushing a stroller, and a businesswoman with a laptop bag. Overcast daylight.',
          mot: 'Static telephoto camera. The pedestrians walk toward the camera at a natural pace, chatting; more people of different ages follow behind them.' },
  // 11
  c11a: { img: 'Inside a small specialty coffee bar: a woman barista-owner in her late 20s with a short blonde ponytail and a grey apron works at an espresso machine, locking in the portafilter, fully concentrated, her back half-turned to a large front window. Through the window behind her, pedestrians walk past. Warm interior light.',
          mot: 'Static camera. She locks the portafilter into the espresso machine, places a cup under it and starts the shot, eyes fixed on the machine. Behind her, pedestrians keep walking past the window, unnoticed.' },
  c11b: { ref: 'c11a', img: 'The same woman barista-owner in her late 20s with a short blonde ponytail and grey apron, same coffee bar, now closer: she pours steamed milk from a steel jug into a cup, making latte art, eyes down on the cup. Through the large window behind her, pedestrians walk past and one woman looks in.',
          mot: 'Static camera. She pours steamed milk into the cup, concentrating on the latte art, never looking up. Behind her, pedestrians walk past the window; one looks inside while passing.' },
  // 12
  c12a: { img: 'A shop owner, a man in his 40s wearing a grey wool sweater, stands on the pavement outside his small bookshop with his arms crossed, looking up sceptically at the top corner of his own shop window. Daylight.',
          mot: 'Static camera. He looks up at the top corner of the shop window with a doubtful expression, tilts his head and frowns slightly.' },
  c12b: { img: 'Inside a small bookshop by the front window: a woman technician in her 30s wearing a plain dark polo shirt holds a tablet and explains something to the shop owner, a man in his 40s in a grey wool sweater, pointing toward the upper corner of the window. Friendly, professional. Daylight.',
          mot: 'Static camera. The technician points at the upper corner of the window, then shows the owner something on her tablet; he nods, listening attentively.' },
  // 13
  c13a: { img: 'A woman shop owner in her 40s with a black bob haircut wearing a denim shirt stands in the middle of her plant and gift shop holding a tablet, looking at it with a slightly puzzled expression. The tablet screen is turned away from the camera. Daylight, green plants around.',
          mot: 'Static camera. She looks at the tablet, scrolls with one finger, then looks up thoughtfully toward the shop window, as if wondering what to do next.' },
  c13b: { img: 'Close view from inside a plant and gift shop: two hands rearranging ceramic vases and small potted plants on a wooden display in the shop window. Pedestrians softly blurred outside the glass. Daylight.',
          mot: 'Static camera. The hands move a large vase to the centre of the window display and reposition two small plants beside it. Blurred pedestrians pass outside.' },
  // 14
  c14a: { alias: 'c01b' },
  c14b: { img: 'A friendly woman in her 30s wearing a light headset sits at a tidy desk with a laptop in a small bright office, mid-conversation, smiling and explaining something with one hand. The laptop screen is not visible. Daylight.',
          mot: 'Static camera. She talks warmly into the headset, nods and gestures with one hand while glancing at her laptop.' },
  // 15
  c15a: { img: 'Evening in a closed small flower shop. The owner, a woman in her 30s with long dark braided hair wearing an olive apron, sits on a stool by the counter typing on her smartphone with both thumbs. The phone screen is turned away from the camera. Warm lamp light.',
          mot: 'Static camera. She types on her smartphone with both thumbs, pauses to think, then continues typing and nods.' },
  c15b: { img: 'Daytime on the pavement in front of a small flower shop: a male technician in his 30s in a plain dark jacket holding a tablet stands next to the owner, a woman in her 30s with long dark braided hair in an olive apron. Both look at the shop window while he gestures toward the facade.',
          mot: 'Static camera. The technician gestures along the shop window and the entrance, checking something on his tablet; the owner follows his gesture and nods.' },
  // 16
  c16a: { img: 'View from inside a shop through a rain-covered display window: raindrops and streaks on the glass in sharp focus, pedestrians with umbrellas blurred on the wet street beyond. Grey rainy daylight.',
          mot: 'Static camera. Raindrops run down the glass; blurred pedestrians with umbrellas hurry past outside.' },
  c16b: { img: 'View from inside a small shop looking out through the display window: a plain white delivery van with no markings is parked directly in front of the window, blocking most of the view of the street. Pedestrians squeeze past between the van and the window. Daylight.',
          mot: 'Static camera. Pedestrians squeeze past in the narrow gap between the parked white van and the shop window; the van stays still.' },
  c16c: { alias: 'c01c' },
  // 17
  c17a: { alias: 'c08b' },
  // 18
  c18a: { img: 'Point of view from inside a shop display window looking straight out through the glass at eye level. Dark silhouettes of two mannequin shoulders frame the left and right edges of the image. Outside, close to the glass, pedestrians walk past; a woman looks directly toward the camera as she passes. Daylight, slight reflections on the glass.',
          mot: 'Static camera, first-person view of the shop window. Pedestrians walk past close to the glass from both sides; some glance directly into the camera as they pass, others ignore it.' },
  c18b: { ref: 'c18a', img: 'The same point of view from inside the shop display window, dark mannequin shoulder silhouettes at the left and right edges. A young couple has stopped directly in front of the glass and leans in, looking with interest at something just below the camera. Other pedestrians walk past behind them. Daylight.',
          mot: 'Static camera. The couple leans toward the glass looking at the display just below the camera, pointing and talking; other pedestrians keep walking past behind them.' },
  c18c: { img: 'Inside a small record shop: the owner, a man in his 30s with a moustache wearing a beanie, sits behind the counter scrolling on his smartphone, completely absorbed. Behind him the shop window shows pedestrians walking past on the street. Daylight.',
          mot: 'Static camera. He scrolls on his phone without looking up. Behind him, pedestrians walk past the shop window and one stops briefly to look in, unnoticed.' },
  // 19
  c19a: { img: 'Frontal view from across a pedestrian shopping street of an independent shopfront with two large display windows. A dense stream of about twelve pedestrians walks past the shop in both directions, overlapping each other. Daylight.',
          mot: 'Static frontal camera. A continuous dense stream of pedestrians walks past the shopfront in both directions at different speeds, overlapping each other; hard to count.' },
  c19b: { ref: 'c19a', img: 'The same frontal view of the same independent shopfront with two large display windows, slightly closer. Pedestrians walk past in both directions; two of them have turned their heads toward the display window while walking. Daylight.',
          mot: 'Static frontal camera. Pedestrians walk past the shopfront in both directions; two of them turn their heads to look at the display window as they pass.' },
  // 20 — Sebastiaan (historia ilustrativa)
  c20a: { img: 'Morning. Sebastiaan, a tall man in his mid-40s with short sandy-blond hair and light stubble, wearing a navy work apron over a grey sweater, unlocks the glass door of his small bicycle shop. Bicycles are visible inside the window. Behind him the street is already busy with cyclists and pedestrians passing.',
          mot: 'Static camera. He unlocks the door of his bicycle shop and pushes it open, glancing over his shoulder at the busy street. Cyclists and pedestrians pass behind him.' },
  c20b: { ref: 'c20a', img: 'The same man, Sebastiaan, tall, mid-40s, short sandy-blond hair, light stubble, navy work apron over a grey sweater, rolls a metal display rack with bicycle helmets and bags out of his bicycle shop door onto the pavement. Pedestrians pass by. Daylight.',
          mot: 'Static camera. He rolls the display rack out onto the pavement, positions it next to the door and straightens a helmet on it. Pedestrians walk past without looking.' },
  c20c: { ref: 'c20a', img: 'Night inside the same bicycle shop. The same man, Sebastiaan, mid-40s, short sandy-blond hair, light stubble, grey sweater, sits alone at the counter under a single lamp with papers and a calculator, rubbing his forehead, tired. Bicycles in the dark background.',
          mot: 'Static camera. He looks down at the papers, taps the calculator, then leans back and rubs his forehead with a sigh.' },
  c20d: { alias: 'c05c' },
  c20e: { ref: 'c20a', img: 'Exterior of the same small bicycle shop in the early evening: pedestrians and cyclists pass the shop window without looking at it. Inside behind the glass, the same man, Sebastiaan, sandy-blond hair, navy apron, stands watching them pass.',
          mot: 'Static camera. Pedestrians and cyclists pass the bicycle shop window without turning their heads. Inside, the man watches them go by.' },
  c20f: { ref: 'c20a', img: 'Inside the same bicycle shop window area: the same man, Sebastiaan, mid-40s, short sandy-blond hair, light stubble, navy work apron over a grey sweater, lifts a bright orange city bicycle onto a display stand in the middle of the shop window. Daylight, street visible outside.',
          mot: 'Static camera. He lifts the bright orange bicycle onto the display stand in the window, straightens the handlebar and steps back to look at it.' },
  c20g: { ref: 'c20a', img: 'Early evening. The same man, Sebastiaan, mid-40s, short sandy-blond hair, light stubble, navy work apron over a grey sweater, leans relaxed in the open doorway of his lit bicycle shop holding a mug, watching the street with a small content smile. A pedestrian passing by looks at the bright orange bicycle in the window.',
          mot: 'Static camera. He leans in the doorway, takes a sip from his mug and watches the street with a calm smile. A pedestrian walking past turns their head to look at the orange bicycle in the shop window.' },
  // tablets con pantalla verde para componer gráficos dentro del plano (v2)
  dev1: { img: 'Tablet on a stand on a boutique counter, green screen.', mot: 'Static camera, tablet does not move, blurred pedestrians pass behind.' },
  dev2: { img: 'Tablet on a stand on a café bar, green screen.', mot: 'Static camera, tablet does not move, blurred pedestrians pass behind.' },
};

// Zona de medición y línea de conteo por plano, en píxeles de 1080x1920.
// zone: [lejos-izq, lejos-der, cerca-der, cerca-izq] sobre la acera.
// line: [punto lejano, punto cercano]. Va de un borde de la acera al otro, es decir, ATRAVESADA al
// recorrido de la gente (en estos planos caminan de lado a lado, así que en pantalla queda vertical).
Object.assign(CLIPS.c19a, { zone: [[40, 1215], [1040, 1215], [1080, 1560], [0, 1560]], line: [[540, 1215], [540, 1560]] });
Object.assign(CLIPS.c19b, { zone: [[40, 1215], [1040, 1215], [1080, 1560], [0, 1560]], line: [[540, 1215], [540, 1560]] });
Object.assign(CLIPS.c02a, { zone: [[560, 850], [1080, 1010], [910, 1690], [390, 1530]], line: [[780, 940], [612, 1598]] });
Object.assign(CLIPS.c01c, { zone: [[430, 1010], [1080, 1000], [1080, 1340], [430, 1350]], line: [[560, 1010], [548, 1345]] });
Object.assign(CLIPS.c04c, { zone: [[0, 1040], [1080, 1010], [1080, 1400], [0, 1400]], line: [[520, 1020], [520, 1400]] });
// Esquinas de la pantalla de cada tablet (detectadas sobre la imagen base, con 4 px de margen).
Object.assign(CLIPS.dev1, { screen: [[192, 456], [890, 458], [891, 1475], [187, 1473]] });
Object.assign(CLIPS.dev2, { screen: [[208, 362], [868, 363], [877, 1352], [204, 1356]] });
