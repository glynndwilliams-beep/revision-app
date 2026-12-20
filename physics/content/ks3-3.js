/* Physics – Year 9 (KS3): the parts of the KS3 curriculum that were missing.
   Adds notes (with diagrams), flashcards, quiz questions, practice, exam questions and key words to existing topics:
     Energy  – work done (and energy stored when things are stretched or squashed); energy in food
     Sound   – water waves and superposition
     Light   – convex lenses, the eye and the pinhole camera
     Circuits – electric fields around charged objects
     Matter  – Brownian motion
   Loaded after more-ks3.js, so new exam questions go after the existing ones and saved marks keep their place.
   Written for this app. */
(function (secs, D) {
const { ri, pick, n, sf, Q, tri } = window.PX;
const by = {}; secs.forEach(s => { by[s.id] = s; });
const S = id => { const s = by[id]; if (!s) throw new Error('KS3 extras: no topic ' + id); return s; };
/* put a note in after the note with heading h (or at the end) */
function note(id, h, x) { const ns = S(id).notes, i = ns.findIndex(o => o.h === h); ns.splice(i < 0 ? ns.length : i + 1, 0, x); }
function add(id, key, list) { const s = S(id); s[key] = (s[key] || []).concat(list); }
function exam(id, list) {
  const s = S(id); s.exam = s.exam || [];
  list.forEach(g => {
    if (Array.isArray(g)) g = { parts: [{ p: "", q: g[0], marks: g[1], points: g[2], model: g[3] }] };
    g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined })));
  });
}

/* ---------------------------------------------------------------- diagrams */
const defs = '<defs><marker id="pah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
const T = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 15}"${o.b ? ' font-weight="700"' : ''}${o.c ? ` fill="${o.c}"` : ''}>${t}</text>`; };
const Ln = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || 'currentColor'}" stroke-width="${o.w || 2}"${o.d ? ' stroke-dasharray="6 5"' : ''}/>`; };
const Ar = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || 'currentColor'}" stroke-width="${o.w || 2.5}" marker-end="url(#pah3)"/>`; };
const svg = (w, h, aria, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${defs}${body}</svg>`;
const RED = '#C0392B', BLUE = '#2E86C1', GREEN = '#27AE60';
const wave = (x0, y0, w, amp, cycles, phase, col, sw) => {
  let p = ''; for (let i = 0; i <= 120; i++) { const x = x0 + w * i / 120, y = y0 - amp * Math.sin(2 * Math.PI * cycles * i / 120 + phase); p += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
  return `<path d="${p}" fill="none" stroke="${col}" stroke-width="${sw || 2.5}"/>`;
};

/* superposition: waves in step add up; waves out of step cancel */
D.superpose = () => {
  const panel = (x, title, ph, res) => `${T(x + 120, 26, title, { b: 1 })}
    ${Ln(x, 70, x + 240, 70, { w: 1, d: 1 })}${wave(x, 70, 240, 22, 2, 0, BLUE)}${T(x - 8, 75, 'wave 1', { a: 'end', s: 12 })}
    ${Ln(x, 140, x + 240, 140, { w: 1, d: 1 })}${wave(x, 140, 240, 22, 2, ph, GREEN)}${T(x - 8, 145, 'wave 2', { a: 'end', s: 12 })}
    ${Ln(x, 220, x + 240, 220, { w: 1, d: 1 })}${res ? wave(x, 220, 240, 44, 2, 0, RED, 3.5) : Ln(x, 220, x + 240, 220, { c: RED, w: 3.5 })}${T(x - 8, 225, 'together', { a: 'end', s: 12, b: 1 })}
    ${T(x + 120, 290, res ? 'crest meets crest → a bigger wave' : 'crest meets trough → they cancel', { s: 13 })}`;
  return svg(660, 305, 'Superposition: when two waves meet crest to crest they add up to a bigger wave; when a crest meets a trough they cancel out',
    panel(70, 'Adding', 0, true) + panel(400, 'Cancelling', Math.PI, false));
};

/* a convex lens bringing parallel rays to a focus */
D.convex = () => {
  const fx = 470, ys = [70, 105, 140, 175, 210];
  return svg(640, 290, 'A convex lens: parallel rays of light are refracted by the lens and meet at the focal point. The distance from the lens to the focal point is the focal length',
    `${Ln(30, 140, 610, 140, { w: 1.2, d: 1 })}
    <path d="M300 50 Q345 140 300 230 Q255 140 300 50 Z" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
    ${ys.map(y => Ar(40, y, 170, y, { c: RED, w: 2.5 }) + Ln(165, y, 300, y, { c: RED, w: 2.5 }) + Ln(300, y, 590, 140 + (140 - y) * (590 - fx) / (fx - 300), { c: RED, w: 2.5 })).join('')}
    <circle cx="${fx}" cy="140" r="6" fill="currentColor"/>${T(fx, 112, 'focal point', { s: 14, b: 1 })}
    ${Ln(300, 255, fx, 255, { w: 1.5 })}${Ln(300, 248, 300, 262, { w: 1.5 })}${Ln(fx, 248, fx, 262, { w: 1.5 })}${T((300 + fx) / 2, 280, 'focal length', { s: 13 })}
    ${T(300, 36, 'convex (converging) lens', { s: 14, b: 1 })}${T(40, 50, 'parallel rays', { a: 'start', s: 13 })}`);
};

/* a pinhole camera: straight-line rays through a tiny hole make an upside-down image */
D.pinhole = () => svg(640, 260, 'A pinhole camera: rays of light travel in straight lines from the top and bottom of a candle through a tiny hole, so they cross and make an upside-down image on the screen at the back',
  `<path d="M300 129 V60 H560 V210 H300 V141" fill="none" stroke="currentColor" stroke-width="3"/>
  ${Ln(560, 60, 560, 210, { w: 5, c: '#999' })}${T(575, 240, 'screen', { s: 13 })}${T(300, 240, 'pinhole', { s: 13 })}
  <rect x="94" y="116" width="22" height="74" fill="#f4e2c1" stroke="currentColor" stroke-width="2"/><path d="M105 116 q-12 -20 0 -36 q12 16 0 36 Z" fill="#F39C12" stroke="#C0392B" stroke-width="1.5"/>
  ${T(105, 220, 'candle', { s: 13 })}
  ${Ar(105, 80, 200, 106.8, { c: RED })}${Ln(195, 105.4, 556, 207, { c: RED, w: 2.5 })}
  ${Ar(105, 190, 200, 163.2, { c: BLUE })}${Ln(195, 164.6, 556, 63, { c: BLUE, w: 2.5 })}
  <rect x="540" y="64" width="13" height="113" fill="#f4e2c1" stroke="currentColor" stroke-width="1.5"/><path d="M546.5 177 q-9 15 0 30 q9 -15 0 -30 Z" fill="#F39C12"/>
  ${T(470, 40, 'image: upside down', { s: 14, b: 1 })}`);

/* electric fields around a positive and a negative charge */
D.efield = () => {
  const rays = (cx, cy, out, col) => [...Array(8)].map((_, i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
    return out ? Ar(cx + c * 34, cy + s * 34, cx + c * 100, cy + s * 100, { c: col, w: 2 }) : Ar(cx + c * 100, cy + s * 100, cx + c * 36, cy + s * 36, { c: col, w: 2 }); }).join('');
  return svg(640, 270, 'Electric fields: field lines point away from a positive charge and towards a negative charge. Another charge placed in the field feels a force',
    `${rays(170, 125, true, RED)}<circle cx="170" cy="125" r="28" fill="${RED}"/>${T(170, 134, '+', { s: 28, b: 1, c: '#fff' })}
    ${rays(470, 125, false, BLUE)}<circle cx="470" cy="125" r="28" fill="${BLUE}"/>${T(470, 133, '−', { s: 28, b: 1, c: '#fff' })}
    ${T(170, 258, 'positive: field lines point outwards', { s: 13 })}${T(470, 258, 'negative: field lines point inwards', { s: 13 })}`);
};

/* Brownian motion: a smoke speck pushed about by unseen air particles */
D.brownian = () => {
  const path = [[300, 120], [338, 98], [322, 150], [370, 142], [352, 190], [296, 172], [268, 206], [240, 160], [262, 118], [222, 96], [250, 64]];
  const air = [[90, 60, 120, 75], [150, 200, 170, 178], [475, 85, 447, 100], [500, 190, 470, 178], [70, 150, 100, 140], [430, 200, 410, 182], [200, 30, 215, 52], [540, 120, 510, 125], [130, 110, 160, 105], [90, 205, 115, 192]];
  return svg(600, 255, 'A smoke particle moving in a random zigzag path because air particles hit it unevenly',
    `<rect x="10" y="10" width="580" height="220" rx="10" class="d-line"/>
    <polyline points="${path.map(p => p.join(',')).join(' ')}" class="d-dash"/>
    ${path.slice(0, -1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" class="d-n"/>`).join('')}
    <circle cx="250" cy="64" r="20" class="d-o"/>
    ${air.map(([x, y, x2, y2]) => `<circle cx="${x}" cy="${y}" r="8" class="d-p"/>` + Ar(x, y, x2, y2, { w: 1.8 })).join('')}
    ${T(282, 58, 'smoke particle', { a: 'start', b: 1 })}${T(300, 248, 'air particles hit it unevenly → random zigzag path')}`);
};

/* ---------------------------------------------------------------- 1 Work done (Energy) */
note('k-energy', 'Energy transfers', { h: 'Work done',
  p: ["When a force moves something, the force **does work**. Work done is the energy transferred, so it is measured in **joules (J)**."],
  eq: "work done = force × distance",
  list: ["Force in **newtons (N)**, distance in **metres (m)** moved in the direction of the force. 1 J = a force of 1 N moving 1 m.",
         "**Lifting** a box: the work done goes into its **gravitational potential** store.",
         "Pushing against **friction**: the work done heats the surfaces – it goes into the **thermal** store.",
         "**Stretching or squashing** something (a spring, an elastic band, a trampoline) also takes work. The energy is stored in its **elastic** store, and comes back out when it springs back."],
  tip: "If the object doesn't move, no work is done – even if you push hard!" });
add('k-energy', 'practice', [
  { title: "Work done", gen: tri({ eq: "work done = force × distance", base: "A",
      ctx: ["A student pushes a box along the floor.", "A crane lifts a load.", "A horse pulls a cart.", "A cyclist pedals up a hill."],
      A: { name: "work done", s: "W", u: "J" }, B: { name: "force", s: "F", u: "N", v: [5, 10, 20, 25, 40, 50, 80, 100, 200, 500] }, C: { name: "distance moved", s: "d", u: "m", v: [2, 3, 4, 5, 8, 10, 12, 20, 25] } }) }
]);
add('k-energy', 'cards', [
  { q: "What is the equation for work done?", a: "work done (J) = force (N) × distance moved (m)" },
  { q: "Where does the work done go when you stretch a spring?", a: "Into the spring's elastic store. It comes back out when the spring returns to shape." }
]);
add('k-energy', 'quiz', [
  { q: "A 50 N force pushes a box 4 m. How much work is done?", options: ["200 J", "12.5 J", "54 J", "46 J"], answer: 0, explain: "work done = force × distance = 50 × 4 = 200 J." },
  { q: "You push hard on a wall but it doesn't move. How much work do you do on the wall?", options: ["None", "A lot", "It depends how strong you are", "It depends how long you push"], answer: 0, explain: "Work is only done when the force moves something. The wall doesn't move." }
]);
exam('k-energy', [
  { stem: "A student pulls a 20 N sledge 15 m across the snow at a steady speed.",
    parts: [
      { p: "(a)", q: "Write the equation that links work done, force and distance.", marks: 1, points: ["work done = force × distance"], model: "work done = force × distance" },
      { p: "(b)", q: "Calculate the work done by the student.", marks: 2, points: ["20 × 15", "= 300 J"], model: "work done = 20 × 15 = 300 J." },
      { p: "(c)", q: "The sledge does not speed up. Explain where the energy goes.", marks: 2, points: ["Work is done against friction", "Energy goes to the thermal store of the sledge / snow (they warm up)"], model: "The student is doing work against friction, so the energy heats up the sledge runners and the snow – it goes into their thermal stores." }
    ] },
  ["A trampoline is pushed down by a gymnast and then springs back. Describe the energy changes in the trampoline.", 2, ["Work is done stretching the trampoline, so energy goes into its elastic store", "When it springs back the elastic energy is transferred (to the gymnast's kinetic / gravitational store)"], "The gymnast does work stretching the trampoline, so energy is stored in its elastic store. As it springs back, that energy is transferred to the gymnast, who moves upwards."]
]);

/* ---------------------------------------------------------------- 2 Energy in food (Energy) */
note('k-energy', 'Power and paying for energy', { h: 'Energy in food',
  p: ["Food is a **chemical** energy store. Food labels give the energy in **kilojoules (kJ)**, usually per **100 g** and per serving. 1 kJ = 1000 J.",
      "A teenager needs roughly **10 000 kJ a day**. Active people need more; the body stores spare energy as fat."],
  list: ["To compare foods fairly, compare the energy **per 100 g**.",
         "Energy in a serving = energy per 100 g × (serving mass ÷ 100). So 30 g of a food with 1600 kJ per 100 g gives 1600 × 0.3 = **480 kJ**."],
  table: { head: ["Food (per 100 g)", "Energy"], rows: [["Apple", "220 kJ"], ["White bread", "1000 kJ"], ["Cheddar cheese", "1700 kJ"], ["Milk chocolate", "2200 kJ"], ["Peanuts", "2500 kJ"]] } });
add('k-energy', 'practice', [
  { title: "Energy in food", gen: () => {
      const per = pick([250, 400, 900, 1100, 1500, 1600, 1800, 2000, 2200, 2500]), m = pick([20, 25, 30, 40, 50, 60, 75, 150, 200, 250]), e = sf(per * m / 100, 6);
      const food = pick(["breakfast cereal", "cereal bars", "pasta", "crisps", "yoghurt", "bread", "cheese", "chocolate"]);
      return Q(`The label on some ${food} says **${n(per)} kJ per 100 g**. How much energy is in a ${m} g serving?`, e, "kJ",
        [`energy = energy per 100 g × (mass ÷ 100)`, `= ${n(per)} × ${n(m / 100)}`, `= ${n(e)} kJ`]);
    } }
]);
add('k-energy', 'cards', [
  { q: "What unit do food labels use for energy?", a: "Kilojoules (kJ). 1 kJ = 1000 J." },
  { q: "How do you compare the energy in two foods fairly?", a: "Compare the energy per 100 g." }
]);
add('k-energy', 'quiz', [
  { q: "A food has 2000 kJ per 100 g. How much energy is in a 50 g bar?", options: ["1000 kJ", "4000 kJ", "2050 kJ", "40 kJ"], answer: 0, explain: "50 g is half of 100 g, so 2000 ÷ 2 = 1000 kJ." },
  { q: "What kind of energy store is food?", options: ["Chemical", "Kinetic", "Elastic", "Nuclear"], answer: 0, explain: "Food stores energy in chemicals, like fuels and batteries do." }
]);
exam('k-energy', [
  { stem: "The table shows the energy in some foods.", table: { head: ["Food", "Energy per 100 g (kJ)"], rows: [["Banana", "400"], ["Crisps", "2200"], ["Pasta (cooked)", "650"]] },
    parts: [
      { p: "(a)", q: "Which food has the most energy per gram?", marks: 1, points: ["Crisps"], model: "Crisps (2200 kJ per 100 g)." },
      { p: "(b)", q: "Calculate the energy in a 30 g bag of crisps.", marks: 2, points: ["2200 × 30 ÷ 100", "= 660 kJ"], model: "2200 × 0.3 = 660 kJ." },
      { p: "(c)", q: "A student needs 10 000 kJ a day. What percentage of this is one 30 g bag of crisps?", marks: 2, points: ["660 ÷ 10 000 × 100", "= 6.6%"], model: "660 ÷ 10 000 × 100 = 6.6%." }
    ] }
]);
add('k-energy', 'words', [
  { w: "kilojoule", syl: "ki-lo-joule", say: "kill, oh, jool", def: "1000 joules (kJ). Used on food labels." }
]);

/* ---------------------------------------------------------------- 3 Water waves and superposition (Sound) */
note('k-sound', 'How sound travels', { h: 'Water waves and transverse waves',
  list: ["Waves **transfer energy** from place to place without moving the material along with them.",
         "On a water wave the water moves **up and down** while the wave travels **across** the surface – a cork bobs up and down but stays in the same place. This is a **transverse** wave: the vibrations are at **right angles** to the direction the wave travels. Light is transverse too.",
         "Sound is **longitudinal**: the vibrations are **along** the direction the wave travels.",
         "Water waves **reflect** off walls, just as sound echoes and light reflects."] });
note('k-sound', 'Water waves and transverse waves', { h: 'When waves meet: superposition',
  p: ["When two waves meet, they **add together**. This is called **superposition**."],
  list: ["If a crest meets a crest (the waves are **in step**), they add up to make a **bigger** wave.",
         "If a crest meets a trough (the waves are **out of step**), they **cancel out** and the water stays flat.",
         "Noise-cancelling headphones use this: they make a sound wave that is out of step with the noise, so the two cancel."],
  diagram: "superpose" });
add('k-sound', 'cards', [
  { q: "What is a transverse wave? Give an example.", a: "Vibrations at right angles to the direction the wave travels – e.g. water waves, light." },
  { q: "What is superposition?", a: "Two waves meeting and adding together: crest + crest makes a bigger wave; crest + trough cancel out." }
]);
add('k-sound', 'quiz', [
  { q: "A cork floats on a pond as a water wave passes. What does the cork do?", options: ["Bobs up and down in the same place", "Moves along with the wave", "Sinks", "Stays completely still"], answer: 0, explain: "Water waves are transverse: the water moves up and down while the wave travels across." },
  { q: "Two waves meet so that a crest meets a trough of the same size. What happens?", options: ["They cancel out", "They make a wave twice as big", "They bounce back", "They both speed up"], answer: 0, explain: "Superposition: a crest and a trough add up to zero." },
  { type: "match", q: "Match each wave to its type.", pairs: [["water wave", "transverse"], ["light", "transverse"], ["sound", "longitudinal"]], explain: "Transverse vibrations are at right angles to the direction of travel; longitudinal ones are along it." }
]);
exam('k-sound', [
  { stem: "Two students make water waves in a long tank.",
    parts: [
      { p: "(a)", q: "Water waves are transverse. Describe what this means.", marks: 1, points: ["The vibrations / water movement are at right angles (perpendicular) to the direction the wave travels"], model: "The water moves up and down, at right angles to the direction the wave travels." },
      { p: "(b)", q: "The two waves meet crest to crest. Describe what happens.", marks: 2, points: ["The waves add together / superpose", "Making a bigger wave (larger amplitude)"], model: "They superpose: the crests add up, so there is a bigger wave where they meet." },
      { p: "(c)", q: "Explain how noise-cancelling headphones reduce noise.", marks: 2, points: ["They make a sound wave out of step with the noise (crests meet troughs)", "The waves cancel out / superpose to give a quieter sound"], model: "The headphones produce a sound wave that is out of step with the noise. Where a crest meets a trough the waves cancel, so you hear much less noise." }
    ] }
]);
add('k-sound', 'words', [
  { w: "transverse", syl: "trans-verse", say: "tranz, verse", def: "Vibrating at right angles to the direction the wave travels." },
  { w: "superposition", syl: "su-per-po-si-tion", say: "soo, per, puh, zish, un", def: "Two waves adding together where they meet." }
]);

/* ---------------------------------------------------------------- 4 Lenses, the eye and the pinhole camera (Light) */
note('k-light', 'Refraction', { h: 'Convex lenses',
  p: ["A **convex lens** is thicker in the middle. It **refracts** (bends) light so that parallel rays **meet at a point** called the **focal point**. This is why it is also called a **converging** lens.",
      "The distance from the lens to the focal point is the **focal length**. A fatter lens bends light more, so it has a shorter focal length."],
  diagram: "convex",
  tip: "Magnifying glasses, cameras, projectors and your eyes all use convex lenses." });
note('k-light', 'Convex lenses', { h: 'The eye and the pinhole camera',
  list: ["In the **eye**, the **cornea** and the **lens** refract light to focus an image on the **retina** at the back.",
         "The retina has light-sensitive cells. Light **transfers energy** to them and causes a **chemical change**, which sends electrical signals along the **optic nerve** to the brain.",
         "A **camera** works the same way: a lens focuses light onto a light-sensitive **sensor** (or film).",
         "A **pinhole camera** has no lens. Light travels in **straight lines** through a tiny hole, so rays from the top and bottom of an object cross over and make an **upside-down** (inverted) image on the screen."],
  diagram: "pinhole" });
add('k-light', 'cards', [
  { q: "What does a convex lens do to parallel rays of light?", a: "Refracts them so they meet at the focal point (it converges them)." },
  { q: "What do the cornea, lens and retina do in the eye?", a: "The cornea and lens focus light; the retina detects it and sends signals to the brain along the optic nerve." },
  { q: "Why is the image in a pinhole camera upside down?", a: "Light travels in straight lines, so rays from the top and bottom of the object cross over at the pinhole." }
]);
add('k-light', 'quiz', [
  { q: "What is the point called where a convex lens brings parallel rays together?", options: ["The focal point", "The normal", "The pupil", "The vertex"], answer: 0, explain: "A convex (converging) lens brings parallel rays to the focal point." },
  { q: "Which part of the eye detects light?", options: ["Retina", "Cornea", "Iris", "Lens"], answer: 0, explain: "The retina has light-sensitive cells. The cornea and lens focus the light onto it." },
  { q: "What does the image in a pinhole camera look like?", options: ["Upside down", "The right way up and bigger", "Back to front only", "Blurred colours"], answer: 0, explain: "Rays cross over at the pinhole, so the image is inverted." }
]);
exam('k-light', [
  { stem: "This question is about lenses and the eye.",
    parts: [
      { p: "(a)", q: "Describe what a convex lens does to parallel rays of light.", marks: 2, points: ["It refracts / bends the rays", "So they meet at the focal point"], model: "It refracts the rays so they converge and meet at the focal point." },
      { p: "(b)", q: "Describe how the eye forms an image and sends it to the brain.", marks: 3, points: ["The cornea and lens refract / focus the light", "Onto the retina", "Light causes a chemical change in the retina, which sends (electrical) signals along the optic nerve to the brain"], model: "The cornea and lens focus light onto the retina. The light causes chemical changes in light-sensitive cells there, and signals go along the optic nerve to the brain." }
    ] },
  ["A pinhole camera is pointed at a tree. Explain why the image is upside down, and what happens to the image if the pinhole is made bigger.", 3, ["Light travels in straight lines", "Rays from the top and bottom of the tree cross at the pinhole, so the image is inverted", "A bigger hole makes the image brighter but more blurred"], "Light travels in straight lines, so rays from the top of the tree go down through the hole and rays from the bottom go up – the image is upside down. A bigger hole lets in more light, so the image is brighter but blurrier."]
]);
add('k-light', 'words', [
  { w: "convex", syl: "con-vex", say: "con, vex", def: "Bulging outwards; a convex lens is thicker in the middle." },
  { w: "retina", syl: "ret-i-na", say: "ret, in, uh", def: "The light-sensitive layer at the back of the eye." }
]);

/* ---------------------------------------------------------------- 5 Electric fields (Circuits) */
note('k-circuits', 'Static electricity', { h: 'Electric fields',
  p: ["A charged object has an **electric field** around it – a region where another charge feels a **force**.",
      "The force acts **without touching** – it is a **non-contact force**, like gravity and magnetism. That is why a charged balloon can pick up bits of paper or make your hair stand up."],
  list: ["The field is **stronger closer** to the charge, so the force is bigger.",
         "We draw **field lines** pointing **away from positive** charges and **towards negative** charges."],
  diagram: "efield" });
add('k-circuits', 'cards', [
  { q: "What is an electric field?", a: "The region around a charged object where another charge feels a force." },
  { q: "Is the force between charges a contact or non-contact force?", a: "Non-contact – it acts across the gap through the electric field." }
]);
add('k-circuits', 'quiz', [
  { q: "A charged balloon is brought near some small bits of paper. Which is true?", options: ["The paper is pulled towards it without touching", "It must touch the paper to move it", "Nothing happens to the paper", "The paper becomes magnetic"], answer: 0, explain: "The balloon has an electric field. It exerts a non-contact force on the paper." },
  { q: "Where is the electric field around a charged sphere strongest?", options: ["Closest to the sphere", "Far away from it", "It is the same everywhere", "Only inside it"], answer: 0, explain: "The field, and so the force, gets weaker further away." }
]);
exam('k-circuits', [
  ["A charged rod is held near a small charged ball hanging on a thread. The ball moves away from the rod without touching it. Explain why.", 3, ["The rod has an electric field around it", "The ball is in the field so feels a (non-contact) force", "The charges are the same (like charges), so the force is repulsion"], "The charged rod has an electric field around it. The ball is in this field so it feels a non-contact force. They have the same type of charge, so they repel and the ball moves away."]
]);

/* ---------------------------------------------------------------- 6 Brownian motion (Matter) */
note('k-matter', 'Diffusion and gas pressure', { h: 'Brownian motion',
  p: ["Under a microscope, specks of **smoke** in air (or **pollen grains** in water) can be seen **jiggling about at random**. This is called **Brownian motion**.",
      "The specks move because the much smaller air particles, which are too small to see, keep **hitting them from all sides**. The hits are uneven, so each speck is pushed one way, then another."],
  diagram: "brownian",
  tip: "Brownian motion is **evidence** for the particle model: it shows that gas and liquid particles are moving fast and at random. It is **faster** when it is **hotter**." });
add('k-matter', 'cards', [
  { q: "What is Brownian motion?", a: "The random jiggling of specks (smoke or pollen) caused by being hit unevenly by the fast-moving particles of a gas or liquid." }
]);
add('k-matter', 'quiz', [
  { q: "Under a microscope, smoke specks in air jiggle about at random. What causes this?", options: ["Air particles hitting the specks from all sides", "The specks are alive", "Light pushing the specks", "The specks are melting"], answer: 0, explain: "This is Brownian motion: tiny, fast air particles bump into the specks unevenly." }
]);
exam('k-matter', [
  ["Pollen grains in water are seen to move about in a jerky, random way. Explain what causes this and why it is evidence for the particle model.", 3, ["Water particles are moving fast and randomly", "They hit the pollen grains unevenly from different sides, pushing them about", "This shows liquids are made of moving particles (that are too small to see)"], "The water particles are moving quickly and randomly. They bump into the pollen grains unevenly, pushing them one way then another. We can't see the water particles, but this movement shows they are there and moving – evidence for the particle model."]
]);
add('k-matter', 'words', [
  { w: "Brownian motion", syl: "Brown-i-an mo-tion", say: "brow, nee, un, moh, shun", def: "The random jiggling of specks caused by moving particles hitting them." }
]);

})(window.SUBJECT.parts.find(p => p.id === 'ks3').sections, window.SUBJECT.diagrams);
