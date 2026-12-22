/* Physics – subject setup, number helpers and diagrams. Topic content lives in content/*.js
   Abingdon's GCSE Physics is Edexcel International GCSE Physics (4PH1). */
window.SUBJECT = {
  id: 'physics',
  title: 'Physics',
  icon: '⚡',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'Pick any topic to revise. Each topic has notes, **Practice** calculations that are made up fresh every time, flashcards, a quiz, exam questions and key spellings. Have paper, a pencil and a calculator ready.',
      sections: []
    },
    {
      id: 'igcse', title: 'IGCSE', sub: 'Edexcel 4PH1',
      intro: 'These follow the Edexcel International GCSE Physics specification (4PH1), using its topic codes. Purple **Paper 2** labels mark content that only comes up on Paper 2 (the spec marks it with a P). Orange labels mark practicals. There is **no equation sheet** in the exam, so start with **Equations to learn**.',
      sections: []
    }
  ],
  examPick: 3, // the Exam Qs tab shows 3 questions at a time, picked at random from each topic's bank
  /* Guided sessions (see shared/engine.js): the "Start today's session" button on the Year 9 page works through these topics
     in order, one per 45-minute session: warm-up, notes, flashcards, quick check, practice calculations (where the topic has them)
     and exam questions. full = one topic in a session; half = each topic when a parent combines two in one session. */
  guided: {
    part: 'ks3',
    order: ['k-speed', 'k-forces', 'k-pressure', 'k-energy', 'k-heating', 'k-sound', 'k-light', 'k-circuits', 'k-magnets', 'k-matter', 'k-space'],
    full: { warm: 4, cards: 9, draw: 1, quiz: 12, prac: 6, exam: 3 },
    half: { cards: 5, draw: 1, quiz: 4, prac: 3, exam: 2 }
  },
  diagrams: {},

  /* Read-aloud rules for physics units and symbols. Runs before the shared rules. */
  speech: function (t) {
    const U = { N: 'newtons', J: 'joules', kJ: 'kilojoules', MJ: 'megajoules', W: 'watts', kW: 'kilowatts', MW: 'megawatts', V: 'volts', kV: 'kilovolts', A: 'amps', mA: 'milliamps',
      C: 'coulombs', Hz: 'hertz', kHz: 'kilohertz', Pa: 'pascals', kPa: 'kilopascals', Bq: 'becquerels', K: 'kelvin', kWh: 'kilowatt hours', s: 'seconds', ms: 'milliseconds', min: 'minutes',
      h: 'hours', kg: 'kilograms', g: 'grams', m: 'metres', cm: 'centimetres', mm: 'millimetres', km: 'kilometres', nm: 'nanometres', 'Ω': 'ohms' };
    const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': 'minus ' };
    return t
      .replace(/10([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, p) => '10 to the power of ' + [...p].map(c => SUP[c]).join(''))
      .replace(/J\/kg ?°C/g, ' joules per kilogram per degree Celsius').replace(/kg ?m\/s/g, ' kilogram metres per second')
      .replace(/m\/s²/g, ' metres per second squared').replace(/km\/s/g, ' kilometres per second').replace(/km\/h/g, ' kilometres per hour').replace(/m\/s/g, ' metres per second')
      .replace(/N\/kg/g, ' newtons per kilogram').replace(/kg\/m³/g, ' kilograms per cubic metre').replace(/g\/cm³/g, ' grams per cubic centimetre').replace(/N\/m²/g, ' newtons per square metre')
      .replace(/(\d ?)(m|cm|mm)²/g, (x, d, u) => d + ' square ' + U[u]).replace(/(\d ?)(m|cm|mm)³/g, (x, d, u) => d + ' cubic ' + U[u])
      .replace(/(\d ?)Nm\b/g, '$1 newton metres').replace(/°C/g, ' degrees Celsius')
      .replace(/(\d)\s?(kWh|kJ|MJ|kW|MW|kV|mA|kHz|kPa|Hz|Pa|Bq|kg|km|cm|mm|nm|min|ms|N|J|W|V|A|C|K|s|m|g|h|Ω)(?![\w²³])/g, (x, d, u) => d + ' ' + U[u])
      .replace(/Ω/g, ' ohms').replace(/λ/g, ' lambda ').replace(/Δ/g, ' change in ').replace(/ρ/g, ' rho ').replace(/π/g, ' pi ').replace(/θ/g, ' theta ')
      .replace(/α/g, ' alpha ').replace(/β⁻?/g, ' beta ').replace(/γ/g, ' gamma ')
      .replace(/sin⁻¹/g, 'inverse sine').replace(/²/g, ' squared').replace(/³/g, ' cubed')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/→/g, ' gives ').replace(/≈/g, ' is about ').replace(/−/g, ' minus ')
      .replace(/\bsin\b/g, 'sine').replace(/\bGPE\b/g, 'G P E').replace(/\bKE\b/g, 'K E').replace(/\bLDR\b/g, 'L D R').replace(/\bLEDs?\b/g, m => m === 'LED' ? 'L E D' : 'L E Dees')
      .replace(/\ba\.c\./g, 'A C').replace(/\bd\.c\./g, 'D C').replace(/\bCMB\b/g, 'C M B').replace(/\bHR\b/g, 'H R').replace(/\bU-235\b/g, 'uranium 235');
  }
};

/* ---------------------------------------------------------------- number helpers for practice questions */
window.PX = (function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sf = (x, k) => Number(Number(x).toPrecision(k));
  /* a number as text: − for negatives, commas for thousands, no floating-point junk */
  const n = (x, dp) => {
    x = Number(Number(x).toPrecision(10));
    const s = Math.abs(x).toLocaleString('en-GB', dp != null ? { minimumFractionDigits: dp, maximumFractionDigits: dp } : { maximumFractionDigits: 6 });
    return (x < 0 ? '−' : '') + s;
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  /* a numeric question; answers within 1% are accepted, so 3 significant figures is fine */
  const Q = (q, a, unit, steps, o) => Object.assign({ q, a, unit, steps, show: n(sf(a, 4)), tol: 0.011, rel: true, hint: steps[0] }, o || {});
  /* a multiple-choice question: options[0] is the right one (the order is shuffled on screen) */
  const C = (q, options, steps, o) => Object.assign({ type: 'choice', q, options, a: 0, steps, hint: steps[0] }, o || {});
  /* Equations of the form A = B × C. spec: { eq (in words), base ('A'|'B'|'C' – the subject of eq), ctx, A, B, C: { name, s (symbol), u (unit), v (values for B and C) }, find } */
  const tri = sp => () => {
    const b = pick(sp.B.v), c = pick(sp.C.v), a = sf(b * c, 10);
    const want = pick(sp.find || ['A', 'B', 'C']);
    const V = { A: [sp.A, a], B: [sp.B, b], C: [sp.C, c] };
    const given = ['A', 'B', 'C'].filter(k => k !== want).map(k => `the ${V[k][0].name} is ${n(V[k][1])} ${V[k][0].u}`.trim()).join(' and ');
    const W = V[want][0], ans = V[want][1];
    const form = want === 'A' ? `${sp.A.s} = ${sp.B.s} × ${sp.C.s}` : want === 'B' ? `${sp.B.s} = ${sp.A.s} ÷ ${sp.C.s}` : `${sp.C.s} = ${sp.A.s} ÷ ${sp.B.s}`;
    const subs = want === 'A' ? `${n(b)} × ${n(c)}` : want === 'B' ? `${n(a)} ÷ ${n(c)}` : `${n(a)} ÷ ${n(b)}`;
    const re = want !== (sp.base || 'A');
    const ctx = Array.isArray(sp.ctx) ? pick(sp.ctx) : sp.ctx;
    return Q(`${ctx ? ctx + ' ' : ''}${cap(given)}. Calculate the **${W.name}**.`, ans, W.u,
      [`Use ${sp.eq}.`, (re ? 'Rearrange: ' : 'Write it with symbols: ') + form, `${W.s} = ${subs}`, `${W.s} = ${n(ans)} ${W.u}`.trim()],
      { hint: `Use ${sp.eq}${re ? ` – rearrange it to find ${W.s}` : ''}.` });
  };
  return { ri, pick, shuffle, sf, n, cap, Q, C, tri };
})();

/* ---------------------------------------------------------------- diagrams */
(function (D, PX) {
  const defs = '<defs><marker id="pah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  const T = (x, y, t, o) => { o = o || {}; return `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 15}"${o.b ? ' font-weight="700"' : ''}${o.c ? ` fill="${o.c}"` : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${t}</text>`; };
  const Ln = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || 'currentColor'}" stroke-width="${o.w || 2}"${o.d ? ' stroke-dasharray="6 5"' : ''}${o.op ? ` stroke-opacity="${o.op}"` : ''}/>`; };
  const Ar = (x1, y1, x2, y2, o) => { o = o || {}; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || 'currentColor'}" stroke-width="${o.w || 2.5}"${o.d ? ' stroke-dasharray="6 5"' : ''} marker-end="url(#pah)"${o.both ? ' marker-start="url(#pah)"' : ''}/>`; };
  const head = (x, y, ang, o) => { o = o || {}; const a = ang * Math.PI / 180, s = o.s || 9, p = (d, k) => [x + Math.cos(a + d) * k, y + Math.sin(a + d) * k];
    const [x1, y1] = p(Math.PI - 0.45, s), [x2, y2] = p(Math.PI + 0.45, s); return `<path d="M${x} ${y} L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${o.c || 'currentColor'}"/>`; };
  const svg = (w, h, aria, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${defs}${body}</svg>`;
  const RED = '#C0392B', BLUE = '#2E86C1', GREEN = '#27AE60', ORANGE = '#E67E22', PURPLE = '#8E44AD', BROWN = '#8B5A2B';
  const nf = x => (Math.round(x * 1000) / 1000).toString().replace('-', '−');

  /* ---- graphs: axes inside a box [x, y, w, h] */
  const axes = o => {
    const [bx, by, bw, bh] = o.box, [x0, x1] = o.xr, [y0, y1] = o.yr;
    const X = x => bx + (x - x0) / (x1 - x0) * bw, Y = y => by + bh - (y - y0) / (y1 - y0) * bh;
    const xt = o.xt || [], yt = o.yt || [];
    let s = '';
    if (o.grid) s += xt.map(x => Ln(X(x), by, X(x), by + bh, { w: 1, op: 0.15 })).join('') + yt.map(y => Ln(bx, Y(y), bx + bw, Y(y), { w: 1, op: 0.15 })).join('');
    (o.areas || []).forEach(a => { s += `<polygon points="${a.p.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" fill="${a.c || 'var(--d2)'}" fill-opacity="${a.op || 0.35}"/>`; });
    (o.guides || []).forEach(([x, y]) => { s += `<polyline points="${bx},${Y(y)} ${X(x)},${Y(y)} ${X(x)},${by + bh}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>`; });
    const yAx = o.yAt != null ? X(o.yAt) : bx, xAx = o.xAt != null ? Y(o.xAt) : by + bh;
    s += Ar(yAx, by + bh + (o.xAt != null ? 0 : 2), yAx, by - 8, { w: 2 }) + Ar(bx - (o.yAt != null ? 0 : 2), xAx, bx + bw + 12, xAx, { w: 2 });
    if (!o.noNums) {
      s += xt.map(x => T(X(x), xAx + 19, nf(x), { s: 12 })).join('');
      s += yt.map(y => T(yAx - 8, Y(y) + 4, nf(y), { s: 12, a: 'end' })).join('');
    }
    if (o.xlab) s += T(bx + bw / 2, by + bh + (o.noNums ? 24 : 42), o.xlab, { s: 14 });
    if (o.ylab) s += T(bx - (o.noNums ? 16 : 46), by + bh / 2, o.ylab, { s: 14, r: -90 });
    (o.lines || []).forEach(l => { s += `<polyline points="${l.p.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" fill="none" stroke="${l.c || 'currentColor'}" stroke-width="${l.w || 3}"${l.d ? ' stroke-dasharray="8 6"' : ''} stroke-linejoin="round" stroke-linecap="round"/>`; });
    (o.dots || []).forEach(([x, y]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="4.5" fill="currentColor"/>`; });
    (o.marks || []).forEach(([x, y, t, op]) => { s += T(X(x), Y(y), t, Object.assign({ s: 13 }, op || {})); });
    return s;
  };
  const fn = (f, a, b, k) => { k = k || 60; const p = []; for (let i = 0; i <= k; i++) { const x = a + (b - a) * i / k; p.push([x, f(x)]); } return p; };
  const plot = o => svg(o.w || 600, o.h || 330, o.aria || 'A graph', axes(Object.assign({ box: [85, 22, (o.w || 600) - 120, (o.h || 330) - 82] }, o)) + (o.extra || ''));

  /* ---- circuit symbols, drawn along a horizontal line from −25 to 25 */
  const lead = (a, b) => `<line x1="${a}" y1="0" x2="${b}" y2="0" stroke="currentColor" stroke-width="2"/>`;
  const rect = (w, h) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  const SYM = {
    cell: lead(-25, -5) + Ln(-5, -16, -5, 16, { w: 2 }) + Ln(5, -8, 5, 8, { w: 4.5 }) + lead(5, 25),
    battery: lead(-25, -14) + Ln(-14, -16, -14, 16) + Ln(-6, -8, -6, 8, { w: 4.5 }) + Ln(-6, 0, 6, 0, { d: 1 }).replace('6 5', '2 3') + Ln(6, -16, 6, 16) + Ln(14, -8, 14, 8, { w: 4.5 }) + lead(14, 25),
    lamp: lead(-25, -13) + '<circle r="13" fill="none" stroke="currentColor" stroke-width="2"/>' + Ln(-9.2, -9.2, 9.2, 9.2) + Ln(-9.2, 9.2, 9.2, -9.2) + lead(13, 25),
    resistor: lead(-25, -16) + rect(32, 13) + lead(16, 25),
    varres: lead(-25, -16) + rect(32, 13) + lead(16, 25) + Ar(-17, 15, 18, -15, { w: 1.8 }),
    ldr: lead(-25, -16) + rect(32, 13) + lead(16, 25) + '<circle r="21" fill="none" stroke="currentColor" stroke-width="1.5"/>' + Ar(-30, -30, -15, -15, { w: 1.6 }) + Ar(-20, -36, -5, -21, { w: 1.6 }),
    thermistor: lead(-25, -16) + rect(32, 13) + lead(16, 25) + '<polyline points="-24,15 -15,15 17,-15" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    diode: lead(-25, -9) + '<path d="M-9 -11 L9 0 L-9 11 Z" fill="currentColor"/>' + Ln(9, -11, 9, 11, { w: 2.5 }) + lead(9, 25),
    led: lead(-25, -9) + '<path d="M-9 -11 L9 0 L-9 11 Z" fill="currentColor"/>' + Ln(9, -11, 9, 11, { w: 2.5 }) + lead(9, 25) + Ar(0, -14, 12, -28, { w: 1.6 }) + Ar(8, -12, 20, -26, { w: 1.6 }),
    switch: lead(-25, -12) + '<circle cx="-12" r="3" fill="currentColor"/>' + Ln(-12, 0, 11, -13) + '<circle cx="12" r="3" fill="currentColor"/>' + lead(12, 25),
    ammeter: lead(-25, -13) + '<circle r="13" fill="none" stroke="currentColor" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="700">A</text>' + lead(13, 25),
    voltmeter: lead(-25, -13) + '<circle r="13" fill="none" stroke="currentColor" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="700">V</text>' + lead(13, 25),
    fuse: lead(-25, -15) + rect(30, 11) + lead(-15, 15) + lead(15, 25),
    motor: lead(-25, -13) + '<circle r="13" fill="none" stroke="currentColor" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="700">M</text>' + lead(13, 25)
  };
  const part = (x, y, type, vert) => `<g transform="translate(${x} ${y})${vert ? ' rotate(90)' : ''}">${SYM[type]}</g>`;
  /* a straight wire from (x1, y1) to (x2, y2) with parts at fractions along it: [[0.5, 'lamp'], …] */
  const wire = (x1, y1, x2, y2, parts) => {
    const vert = x1 === x2, len = Math.abs(vert ? y2 - y1 : x2 - x1), at = t => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
    let s = '', cur = 0;
    (parts || []).slice().sort((a, b) => a[0] - b[0]).forEach(([t, type]) => {
      const a = t - 25 / len, [p, q] = at(cur), [r, u] = at(a), [cx, cy] = at(t);
      s += Ln(p, q, r, u) + part(cx, cy, type, vert); cur = t + 25 / len;
    });
    const [p, q] = at(cur); return s + Ln(p, q, x2, y2);
  };
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="currentColor"/>`;
  PX.axes = axes; PX.plot = plot; PX.fn = fn; PX.wire = wire; PX.svg = svg; PX.T = T; PX.dot = dot; PX.Ar = Ar; PX.Ln = Ln;

  /* ================================================================ Year 9 diagrams */
  D.dtShapes = () => {
    const panel = (i, title, p) => axes({ box: [55 + i * 215, 20, 150, 130], xr: [0, 1], yr: [0, 1], noNums: 1, xlab: 'time', ylab: 'distance', lines: [{ p }] }) + T(130 + i * 215, 200, title, { b: 1, s: 14 });
    return svg(660, 215, 'Distance-time graphs: a flat line means not moving, a straight sloping line means steady speed, a curve getting steeper means speeding up',
      panel(0, 'Not moving', [[0, 0.5], [1, 0.5]]) + panel(1, 'Steady speed', [[0, 0], [1, 0.85]]) + panel(2, 'Speeding up', fn(x => 0.9 * x * x, 0, 1)));
  };

  D.forcesCar = () => svg(640, 300, 'Forces on a moving car: driving force forwards, air resistance and friction backwards, weight down and the reaction force from the road up',
    `<path d="M200 170 V135 Q205 120 230 118 L270 90 Q285 80 310 80 H390 Q410 80 425 95 L455 120 Q490 122 495 140 V170 Z" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="250" cy="172" r="22" class="d-card" stroke="currentColor" stroke-width="5"/><circle cx="445" cy="172" r="22" class="d-card" stroke="currentColor" stroke-width="5"/>
    ${Ln(60, 196, 600, 196, { w: 3 })}
    ${Ar(500, 145, 600, 145, { w: 4, c: GREEN })}${T(575, 130, 'driving force', { b: 1, c: GREEN })}
    ${Ar(195, 145, 75, 145, { w: 4, c: RED })}${T(110, 120, 'air resistance', { b: 1, c: RED })}${T(110, 138, '+ friction', { b: 1, c: RED })}
    ${Ar(348, 160, 348, 280, { w: 4, c: BLUE })}${T(362, 270, 'weight', { a: 'start', b: 1, c: BLUE })}
    ${Ar(348, 95, 348, 18, { w: 4, c: PURPLE })}${T(362, 30, 'reaction force (from the road)', { a: 'start', b: 1, c: PURPLE })}`);

  D.seesaw = () => svg(640, 242, 'A see-saw balanced about a pivot: 400 newtons at 1.5 metres on one side balances 300 newtons at 2 metres on the other',
    `<path d="M320 150 L295 195 H345 Z" class="d-o" stroke="currentColor" stroke-width="2"/>${T(320, 234, 'pivot', { s: 12 })}
    <rect x="60" y="138" width="520" height="12" rx="3" class="d-soft" stroke="currentColor" stroke-width="2"/>
    <rect x="148" y="98" width="44" height="40" rx="6" class="d-p" stroke="currentColor" stroke-width="1.5"/><rect x="497" y="108" width="46" height="30" rx="6" class="d-g" stroke="currentColor" stroke-width="1.5"/>
    ${Ar(170, 30, 170, 96, { w: 3, c: RED })}${T(170, 22, '400 N', { b: 1, c: RED })}
    ${Ar(520, 40, 520, 106, { w: 3, c: RED })}${T(520, 32, '300 N', { b: 1, c: RED })}
    ${Ar(320, 168, 170, 168, { w: 1.5, both: 1 })}${T(245, 186, '1.5 m', { s: 14 })}${Ar(320, 168, 520, 168, { w: 1.5, both: 1 })}${T(420, 186, '2.0 m', { s: 14 })}
    ${T(150, 216, 'moment: 400 × 1.5 = 600 Nm', { s: 13 })}${T(500, 216, 'moment: 300 × 2.0 = 600 Nm', { s: 13 })}`);

  D.particles = () => {
    const box = (x, title, sub, dots) => `<rect x="${x}" y="20" width="180" height="160" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/>${dots.map(([a, b]) => `<circle cx="${x + a}" cy="${20 + b}" r="11" class="d-p" stroke="currentColor" stroke-width="1.5"/>`).join('')}${T(x + 90, 208, title, { b: 1, s: 16 })}${T(x + 90, 228, sub, { s: 13 })}`;
    const solid = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) solid.push([30 + c * 24, 44 + r * 24]);
    const liquid = [[22, 148], [45, 140], [68, 148], [92, 141], [116, 148], [140, 142], [162, 149], [32, 124], [57, 118], [82, 120], [106, 124], [130, 119], [154, 126], [20, 100], [44, 96], [70, 96], [94, 100], [119, 96], [146, 102], [165, 92], [33, 76], [104, 75]];
    const gas = [[30, 40], [120, 35], [80, 90], [150, 110], [40, 140], [110, 150]];
    return svg(640, 240, 'Particles in a solid, a liquid and a gas', box(15, 'Solid', 'regular, touching, vibrate', solid) + box(230, 'Liquid', 'touching, random, move past', liquid) + box(445, 'Gas', 'far apart, fast, random', gas) +
      [[30, 40, 60, 25], [120, 35, 95, 60], [80, 90, 110, 70], [150, 110, 160, 80], [40, 140, 20, 110], [110, 150, 140, 158]].map(([a, b, c, d]) => Ar(445 + a + (c - a) * 0.45, 20 + b + (d - b) * 0.45, 445 + c, 20 + d, { w: 1.8 })).join(''));
  };

  D.waveTypes = () => {
    let sine = ''; for (let i = 0; i <= 120; i++) { const x = 40 + i * 4.4, y = 70 - 32 * Math.sin(i / 120 * 4 * Math.PI); sine += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    let lines = ''; for (let i = 0; i < 44; i++) { const u = i / 43, x = 40 + 528 * u - 20 * Math.sin(u * 4 * Math.PI); lines += Ln(x.toFixed(1), 175, x.toFixed(1), 235, { w: 1.8 }); }
    return svg(700, 290, 'A transverse wave vibrates at right angles to the direction the wave travels. A longitudinal wave vibrates along the direction of travel, making compressions and rarefactions',
      `${T(40, 20, 'Transverse (e.g. light, water waves)', { a: 'start', b: 1 })}<path d="${sine}" fill="none" stroke="${BLUE}" stroke-width="3"/>
      ${Ar(600, 70, 600, 30, { w: 2, both: 1 })}${T(612, 56, 'vibration', { a: 'start', s: 12 })}${Ar(440, 122, 570, 122, { w: 2 })}${T(430, 126, 'wave travels', { a: 'end', s: 13 })}
      ${T(40, 160, 'Longitudinal (e.g. sound)', { a: 'start', b: 1 })}${lines}
      ${T(304, 256, 'compression', { s: 13, b: 1 })}${T(172, 256, 'rarefaction', { s: 13, b: 1 })}${T(436, 256, 'rarefaction', { s: 13, b: 1 })}${Ar(600, 205, 650, 205, { w: 2, both: 1 })}${T(625, 252, 'vibration', { s: 12 })}`);
  };

  D.reflection = () => svg(560, 270, 'Reflection from a plane mirror: the angle of incidence equals the angle of reflection, both measured from the normal',
    `<rect x="80" y="220" width="400" height="12" class="d-soft" stroke="currentColor" stroke-width="2"/>${[...Array(20)].map((_, i) => Ln(90 + i * 20, 232, 80 + i * 20, 244, { w: 1.2 })).join('')}
    ${Ln(280, 30, 280, 220, { d: 1, w: 1.8 })}${T(280, 22, 'normal', { s: 13 })}
    ${Ar(140, 60, 278, 219, { w: 3, c: RED })}${Ar(280, 220, 420, 60, { w: 3, c: RED })}
    <path d="M261 198 A28 28 0 0 1 280 192" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M280 192 A28 28 0 0 1 299 198" fill="none" stroke="currentColor" stroke-width="1.5"/>
    ${T(262, 180, 'i', { b: 1 })}${T(298, 180, 'r', { b: 1 })}${T(130, 50, 'incident ray', { s: 14 })}${T(430, 50, 'reflected ray', { s: 14 })}${T(280, 262, 'mirror', { s: 13 })}`);

  D.refraction = () => svg(600, 330, 'Refraction through a glass block: light bends towards the normal going into glass and away from the normal coming out',
    `<rect x="120" y="100" width="360" height="130" class="d-soft" stroke="currentColor" stroke-width="2.5"/>${T(470, 125, 'glass', { a: 'end', s: 14, b: 1 })}${T(470, 90, 'air', { a: 'end', s: 14 })}
    ${Ln(240, 40, 240, 160, { d: 1, w: 1.5 })}${Ln(340, 175, 340, 300, { d: 1, w: 1.5 })}
    ${Ar(150, 30, 239, 99, { w: 3, c: RED })}${Ar(240, 100, 338, 229, { w: 3, c: RED })}${Ar(340, 230, 430, 300, { w: 3, c: RED })}
    ${T(30, 172, 'bends towards', { a: 'start', s: 13 })}${T(30, 190, 'the normal going in', { a: 'start', s: 13 })}${Ln(160, 182, 280, 150, { w: 1, op: 0.6 })}
    ${T(450, 270, 'bends away from', { a: 'start', s: 13 })}${T(450, 288, 'the normal coming out', { a: 'start', s: 13 })}${T(240, 30, 'normal', { s: 12 })}`);

  D.prism = () => {
    const cols = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#3949AB', '#8E24AA'], names = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
    return svg(620, 280, 'White light is split into a spectrum by a prism. Red bends least and violet bends most',
      `<path d="M230 240 L330 50 L430 240 Z" class="d-soft" stroke="currentColor" stroke-width="2.5"/>${Ln(40, 170, 282, 140, { w: 5, c: '#999' })}${T(60, 200, 'white light', { a: 'start', s: 14, b: 1 })}
      <polygon points="282,140 382,150 382,170" fill="#ddd" opacity=".6"/>
      ${cols.map((c, i) => Ln(382, 150 + i * 3.3, 560, 128 + i * 22, { w: 4, c })).join('')}${names.map((t, i) => T(570, 133 + i * 22, t, { a: 'start', s: 13 })).join('')}`);
  };

  D.symbols = () => {
    const list = [['cell', 'cell'], ['battery', 'battery'], ['lamp', 'lamp'], ['switch', 'switch (open)'], ['resistor', 'resistor'], ['varres', 'variable resistor'], ['ammeter', 'ammeter'],
      ['voltmeter', 'voltmeter'], ['diode', 'diode'], ['led', 'LED'], ['ldr', 'LDR'], ['thermistor', 'thermistor'], ['fuse', 'fuse'], ['motor', 'motor']];
    return svg(700, 330, 'Circuit symbols', list.map(([k, t], i) => { const x = 70 + (i % 5) * 140, y = 50 + Math.floor(i / 5) * 110; return part(x, y, k) + T(x, y + 48, t, { s: 13 }); }).join(''));
  };

  D.seriesParallel = () => svg(680, 270, 'A series circuit has one loop, so the same current goes through both lamps. A parallel circuit has separate branches for each lamp',
    `${wire(40, 50, 280, 50, [[0.5, 'battery']])}${wire(280, 50, 280, 200)}${wire(280, 200, 40, 200, [[0.3, 'lamp'], [0.7, 'lamp']])}${wire(40, 200, 40, 50)}
    ${T(160, 250, 'Series: one loop', { b: 1 })}
    ${wire(380, 40, 640, 40, [[0.5, 'battery']])}${wire(640, 40, 640, 200)}${wire(380, 200, 380, 40)}
    ${wire(640, 120, 380, 120, [[0.5, 'lamp']])}${wire(640, 200, 380, 200, [[0.5, 'lamp']])}${dot(380, 120)}${dot(640, 120)}
    ${T(510, 250, 'Parallel: separate branches', { b: 1 })}`);

  const barMag = (x, y, w, left, right) => `<rect x="${x}" y="${y - 18}" width="${w / 2}" height="36" fill="${left === 'N' ? RED : BLUE}" opacity=".85"/><rect x="${x + w / 2}" y="${y - 18}" width="${w / 2}" height="36" fill="${right === 'N' ? RED : BLUE}" opacity=".85"/>
    <rect x="${x}" y="${y - 18}" width="${w}" height="36" fill="none" stroke="currentColor" stroke-width="2"/>${T(x + w / 4, y + 6, left, { b: 1, s: 18, c: '#fff' })}${T(x + 3 * w / 4, y + 6, right, { b: 1, s: 18, c: '#fff' })}`;
  D.barMagnet = () => {
    let s = '';
    for (let k = 1; k <= 4; k++) for (const sg of [-1, 1]) {
      const y = 150 + sg * 3 * (k - 1), c = 150 + sg * (28 + 31 * k);
      s += `<path d="M250 ${y} C ${210 - 30 * k} ${c}, ${430 + 30 * k} ${c}, 390 ${y}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
      s += head(324, 0.25 * y + 0.75 * c, 0);
    }
    s += Ln(250, 150, 120, 150, { w: 1.6 }) + head(150, 150, 180) + Ln(390, 150, 520, 150, { w: 1.6 }) + head(410, 150, 180);
    return svg(640, 300, 'The magnetic field around a bar magnet. Field lines go from the north pole to the south pole', s + barMag(250, 150, 140, 'N', 'S') + T(320, 292, 'Field lines point from N to S. Closer lines = stronger field.', { s: 13 }));
  };

  D.electromagnet = () => {
    let coil = ''; for (let i = 0; i < 9; i++) coil += `<ellipse cx="${210 + i * 26}" cy="110" rx="9" ry="34" fill="none" stroke="${ORANGE}" stroke-width="3"/>`;
    return svg(600, 280, 'An electromagnet: a coil of wire wrapped around an iron core, connected to a cell. When current flows the core becomes a magnet',
      `<rect x="170" y="98" width="290" height="24" rx="4" fill="#9aa1a8" stroke="currentColor" stroke-width="1.5"/>${coil}
      ${Ln(201, 120, 160, 230, { c: ORANGE, w: 2.5 })}${Ln(427, 120, 470, 230, { c: ORANGE, w: 2.5 })}${wire(160, 230, 470, 230, [[0.5, 'cell']])}
      <path d="M480 105 h18 a6 6 0 0 1 0 12 h-12 a4 4 0 0 1 0 -8 h10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M500 130 h18 a6 6 0 0 1 0 12 h-12 a4 4 0 0 1 0 -8 h10" fill="none" stroke="currentColor" stroke-width="2"/>
      ${T(130, 60, 'iron core', { s: 14 })}${Ln(150, 66, 185, 100, { w: 1 })}${T(330, 52, 'coil of wire', { s: 14 })}${T(540, 98, 'paper clips', { s: 13 })}
      ${T(315, 272, 'More turns, more current or an iron core = a stronger magnet', { s: 13 })}`);
  };

  D.solarSystem = () => {
    const P = [['Mercury', 4], ['Venus', 7], ['Earth', 7.5], ['Mars', 5], ['Jupiter', 20], ['Saturn', 17], ['Uranus', 11], ['Neptune', 11]];
    return svg(680, 180, 'The Sun and the eight planets in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune',
      `<circle cx="-30" cy="80" r="95" fill="#F5B041" stroke="currentColor" stroke-width="1.5"/>${T(25, 160, 'Sun', { b: 1 })}` +
      P.map(([t, r], i) => { const x = 110 + i * 75; return `<circle cx="${x}" cy="80" r="${r}" class="${i < 4 ? 'd-o' : 'd-p'}" stroke="currentColor" stroke-width="1.5"/>${i === 5 ? `<ellipse cx="${x}" cy="80" rx="30" ry="6" fill="none" stroke="currentColor" stroke-width="1.5"/>` : ''}${T(x, i % 2 ? 140 : 125, t, { s: 13 })}`; }).join('') +
      T(225, 30, 'rocky inner planets', { s: 13 }) + T(520, 30, 'gas giants (outer planets)', { s: 13 }));
  };

  D.sankey = () => svg(640, 340, 'Sankey diagram for a filament lamp: 100 joules of electrical energy in, 10 joules of light out (useful) and 90 joules heating the surroundings (wasted)',
    `<path d="M40 60 H300 V160 H40 Z" class="d-p" stroke="currentColor" stroke-width="1.5"/>
    <path d="M300 60 H540 V50 L578 65 L540 80 V70 H300 Z" class="d-g" stroke="currentColor" stroke-width="1.5"/>
    <path d="M300 70 A180 180 0 0 1 480 250 V275 H495 L435 318 L375 275 H390 V250 A90 90 0 0 0 300 160 Z" class="d-o" stroke="currentColor" stroke-width="1.5"/>
    ${T(170, 105, 'Electrical energy in', { b: 1, s: 14 })}${T(170, 125, '100 J', { b: 1, s: 14 })}${T(590, 45, 'Light (useful): 10 J', { a: 'end', s: 14, b: 1 })}
    ${T(362, 290, 'Thermal energy to surroundings', { a: 'end', s: 14, b: 1 })}${T(362, 310, '(wasted): 90 J', { a: 'end', s: 14, b: 1 })}
    ${T(632, 200, 'Efficiency = 10 ÷ 100', { a: 'end', s: 14 })}${T(632, 220, '= 0.1 = 10%', { a: 'end', s: 14 })}`);

  /* ================================================================ IGCSE diagrams */
  D.vtGraph = () => plot({ aria: 'A velocity-time graph: speeding up for 10 seconds, steady speed until 40 seconds, then slowing to a stop at 60 seconds. The gradient is the acceleration and the area under the line is the distance travelled',
    xr: [0, 60], yr: [0, 25], xt: [0, 10, 20, 30, 40, 50, 60], yt: [0, 5, 10, 15, 20, 25], grid: 1, xlab: 'time (s)', ylab: 'velocity (m/s)',
    areas: [{ p: [[0, 0], [10, 20], [40, 20], [60, 0]] }], lines: [{ p: [[0, 0], [10, 20], [40, 20], [60, 0]], c: BLUE }],
    marks: [[3, 15, 'speeding up', { a: 'start' }], [25, 21.5, 'steady speed'], [52, 15, 'slowing down', { a: 'start' }], [25, 9, 'area = distance travelled', { b: 1 }]] });

  D.stopping = () => {
    const d = [[20, 6, 6], [30, 9, 14], [40, 12, 24], [50, 15, 38], [60, 18, 55], [70, 21, 75]];
    return svg(640, 300, 'Stopping distances at different speeds. Thinking distance plus braking distance. At 70 miles per hour the total is 96 metres',
      d.map(([v, a, b], i) => { const y = 30 + i * 38; return `${T(70, y + 19, v + ' mph', { a: 'end', s: 14 })}<rect x="80" y="${y}" width="${a * 5}" height="26" class="d-o"/><rect x="${80 + a * 5}" y="${y}" width="${b * 5}" height="26" class="d-p"/>${T(88 + (a + b) * 5, y + 19, (a + b) + ' m', { a: 'start', s: 13 })}`; }).join('') +
      `<rect x="150" y="268" width="18" height="16" class="d-o"/>${T(175, 281, 'thinking distance', { a: 'start', s: 13 })}<rect x="340" y="268" width="18" height="16" class="d-p"/>${T(365, 281, 'braking distance', { a: 'start', s: 13 })}`);
  };

  D.terminal = () => plot({ aria: 'Velocity-time graph for a skydiver: speeds up, reaches terminal velocity, slows sharply when the parachute opens, then reaches a lower terminal velocity',
    w: 640, h: 410, xr: [0, 40], yr: [0, 60], xlab: 'time', ylab: 'velocity', noNums: 1,
    lines: [{ p: fn(t => t <= 22 ? 50 * (1 - Math.exp(-t / 5)) : 8 + (50 * (1 - Math.exp(-22 / 5)) - 8) * Math.exp(-(t - 22) / 1.6), 0, 40, 120), c: BLUE }],
    marks: [[6, 26, 'A', { b: 1 }], [14, 53, 'B', { b: 1 }], [24.5, 30, 'C', { b: 1, a: 'start' }], [34, 12, 'D', { b: 1 }]],
    extra: T(330, 386, 'A: weight > drag, so speeds up.   B: forces balance – terminal velocity.', { s: 13 }) + T(330, 404, 'C: parachute opens, drag > weight, slows down.   D: new, lower terminal velocity.', { s: 13 }) });

  D.hooke = () => plot({ aria: 'Force-extension graph for a spring: a straight line through the origin up to the limit of proportionality, then it curves',
    xr: [0, 10], yr: [0, 6], xt: [0, 2, 4, 6, 8, 10], yt: [0, 1, 2, 3, 4, 5, 6], grid: 1, xlab: 'extension (cm)', ylab: 'force (N)',
    lines: [{ p: [[0, 0], [6, 3]].concat(fn(x => 3 + 1.6 * (1 - Math.exp(-(x - 6) / 1.5)), 6, 10, 20)), c: BLUE }], dots: [[6, 3]],
    marks: [[6.3, 2.5, 'limit of proportionality', { a: 'start', b: 1 }], [0.4, 5.4, 'straight line through', { a: 'start' }], [0.4, 5.0, 'the origin: Hooke’s law', { a: 'start' }]] });

  D.beamSupports = () => svg(640, 260, 'A beam supported at both ends with a heavy box nearer support A. The support nearer the load pushes up with the bigger force',
    `<rect x="70" y="120" width="500" height="16" class="d-soft" stroke="currentColor" stroke-width="2"/><path d="M90 136 L70 176 H110 Z" class="d-o" stroke="currentColor" stroke-width="2"/><path d="M550 136 L530 176 H570 Z" class="d-o" stroke="currentColor" stroke-width="2"/>
    <rect x="170" y="78" width="60" height="42" rx="4" class="d-p" stroke="currentColor" stroke-width="1.5"/>${Ar(200, 100, 200, 190, { w: 3.5, c: RED })}${T(212, 186, 'weight of box', { a: 'start', s: 13, c: RED })}
    ${Ar(90, 230, 90, 140, { w: 4, c: GREEN })}${T(90, 248, 'big upward force at A', { s: 13, b: 1 })}${Ar(550, 210, 550, 140, { w: 2.5, c: GREEN })}${T(550, 228, 'smaller force at B', { s: 13, b: 1 })}
    ${T(90, 60, 'A', { b: 1, s: 18 })}${T(550, 60, 'B', { b: 1, s: 18 })}${T(380, 40, 'Move the box towards B and the force at B grows.', { s: 13 })}`);

  D.plug = () => svg(560, 330, 'Inside a three-pin plug: brown live wire to the fuse, blue neutral wire on the left, green and yellow earth wire at the top. The cable grip holds the cable',
    `<rect x="120" y="20" width="320" height="270" rx="26" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
    <rect x="262" y="40" width="36" height="52" rx="4" fill="#B8860B" stroke="currentColor"/><rect x="160" y="150" width="50" height="34" rx="4" fill="#B8860B" stroke="currentColor"/><rect x="350" y="150" width="50" height="34" rx="4" fill="#B8860B" stroke="currentColor"/>
    <rect x="345" y="100" width="22" height="48" rx="8" fill="#f4f4f4" stroke="currentColor" stroke-width="1.5"/>${T(356, 128, 'F', { s: 12, b: 1, c: '#333' })}
    <path d="M280 250 C 280 200, 280 150, 280 92" fill="none" stroke="${GREEN}" stroke-width="7"/><path d="M280 250 C 280 200, 280 150, 280 92" fill="none" stroke="#F1C40F" stroke-width="7" stroke-dasharray="10 10"/>
    <path d="M262 252 C 200 230, 185 210, 185 184" fill="none" stroke="${BLUE}" stroke-width="7"/><path d="M298 252 C 356 230, 356 170, 356 148" fill="none" stroke="${BROWN}" stroke-width="7"/>
    <rect x="235" y="248" width="90" height="22" rx="4" fill="#666"/>${T(280, 264, 'cable grip', { s: 12, c: '#fff' })}<rect x="258" y="270" width="44" height="50" fill="#444"/>
    ${T(40, 60, 'earth', { a: 'start', b: 1 })}${T(40, 78, '(green and yellow)', { a: 'start', s: 12 })}${Ln(110, 66, 262, 66, { w: 1 })}
    ${T(40, 220, 'neutral (blue)', { a: 'start', b: 1 })}${Ln(140, 214, 194, 212, { w: 1 })}
    ${T(520, 220, 'live (brown)', { a: 'end', b: 1 })}${Ln(440, 214, 360, 200, { w: 1 })}${T(520, 110, 'fuse', { a: 'end', b: 1 })}${Ln(478, 105, 370, 118, { w: 1 })}`);

  D.ivGraphs = () => {
    const panel = (i, title, f) => {
      const cx = 110 + i * 215, cy = 110, X = v => cx + v * 85, Y = c => cy - c * 80;
      const p = fn(f, -1, 1, 80).map(([v, c]) => X(v).toFixed(1) + ',' + Y(Math.max(-1.1, Math.min(1.1, c))).toFixed(1)).join(' ');
      return Ar(cx - 95, cy, cx + 98, cy, { w: 1.8 }) + Ar(cx, cy + 90, cx, cy - 92, { w: 1.8 }) + T(cx + 98, cy + 20, 'V', { s: 13, b: 1 }) + T(cx + 12, cy - 82, 'I', { s: 13, b: 1, a: 'start' }) +
        `<polyline points="${p}" fill="none" stroke="${BLUE}" stroke-width="3"/>` + T(cx, 225, title, { b: 1, s: 14 });
    };
    return svg(660, 245, 'Current-voltage graphs: a resistor at constant temperature is a straight line through the origin; a filament lamp curves as it heats up; a diode only lets current through one way',
      panel(0, 'Resistor (fixed temp.)', v => 0.95 * v) + panel(1, 'Filament lamp', v => Math.sign(v) * 0.95 * Math.pow(Math.abs(v), 0.5)) + panel(2, 'Diode', v => v < 0.55 ? 0 : (v - 0.55) * 2.4));
  };

  D.junction = () => svg(560, 200, 'Current splits at a junction: 3 amps in, 1 amp and 2 amps out along the branches',
    `${Ln(40, 100, 250, 100, { w: 3 })}${Ln(250, 100, 320, 40, { w: 3 })}${Ln(320, 40, 520, 40, { w: 3 })}${Ln(250, 100, 320, 160, { w: 3 })}${Ln(320, 160, 520, 160, { w: 3 })}${dot(250, 100)}
    ${Ar(90, 100, 160, 100, { c: RED, w: 3 })}${T(125, 88, '3 A', { b: 1, c: RED })}${Ar(390, 40, 460, 40, { c: RED, w: 3 })}${T(425, 28, '1 A', { b: 1, c: RED })}${Ar(390, 160, 460, 160, { c: RED, w: 3 })}${T(425, 190, '2 A', { b: 1, c: RED })}
    ${T(250, 135, 'junction', { s: 13 })}`);

  D.charging = () => {
    const sgn = (x, y, s) => T(x, y, s, { b: 1, s: 18, c: s === '+' ? RED : BLUE });
    return svg(620, 250, 'Charging by friction: rubbing a polythene rod with a cloth moves electrons from the cloth to the rod. The rod becomes negative and the cloth positive',
      `<rect x="60" y="60" width="300" height="34" rx="17" fill="#cfd8dc" stroke="currentColor" stroke-width="2"/>${[90, 140, 190, 240, 290, 330].map(x => sgn(x, 84, '−')).join('')}
      <path d="M390 40 q60 -10 120 10 q20 50 -10 100 q-60 15 -115 -5 q-15 -50 5 -105 Z" class="d-o" stroke="currentColor" stroke-width="2"/>${[[420, 75], [470, 70], [430, 120], [480, 115]].map(([x, y]) => sgn(x, y, '+')).join('')}
      ${Ar(400, 170, 230, 170, { c: BLUE, w: 3 })}${T(315, 196, 'electrons move from cloth to rod', { s: 14, b: 1 })}
      ${T(210, 40, 'polythene rod: gains electrons → negative', { s: 13 })}${T(450, 230, 'cloth: loses electrons → positive', { s: 13 })}`);
  };

  D.waveParts = () => {
    let p = ''; for (let i = 0; i <= 160; i++) { const x = 60 + i * 3.3, y = 130 - 70 * Math.sin(i / 80 * 2 * Math.PI); p += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    return svg(640, 270, 'Parts of a wave: amplitude is the height from the middle to a crest; wavelength is the distance from one crest to the next',
      `${Ln(50, 130, 600, 130, { w: 1.5, d: 1 })}<path d="${p}" fill="none" stroke="${BLUE}" stroke-width="3"/>
      ${Ar(126, 130, 126, 62, { w: 2, both: 1 })}${T(118, 100, 'amplitude', { a: 'end', s: 14, b: 1 })}
      ${Ln(126, 52, 126, 28, { w: 1 })}${Ln(390, 52, 390, 28, { w: 1 })}${Ar(126, 32, 390, 32, { w: 2, both: 1 })}${T(258, 24, 'wavelength (λ)', { s: 14, b: 1 })}
      ${T(126, 52, 'crest', { s: 12 })}${T(258, 222, 'trough', { s: 13 })}${T(470, 250, 'Frequency = waves per second (Hz)', { s: 13 })}`);
  };

  D.emSpectrum = () => {
    const B = ['Radio', 'Micro-wave', 'Infrared', 'Visible', 'Ultra-violet', 'X-ray', 'Gamma'];
    return svg(680, 210, 'The electromagnetic spectrum: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Wavelength decreases and frequency increases from radio to gamma',
      `<defs><linearGradient id="pvis" x1="0" x2="1"><stop offset="0" stop-color="#E53935"/><stop offset=".2" stop-color="#FB8C00"/><stop offset=".4" stop-color="#FDD835"/><stop offset=".6" stop-color="#43A047"/><stop offset=".8" stop-color="#1E88E5"/><stop offset="1" stop-color="#8E24AA"/></linearGradient></defs>` +
      B.map((t, i) => { const x = 15 + i * 93; return `<rect x="${x}" y="40" width="88" height="60" rx="6" ${i === 3 ? 'fill="url(#pvis)"' : `class="${i < 3 ? 'd-o' : 'd-p'}"`} stroke="currentColor" stroke-width="1.5"/>${t.includes('-') ? T(x + 44, 66, t.split('-')[0] + '-', { s: 13, b: 1 }) + T(x + 44, 84, t.split('-')[1], { s: 13, b: 1 }) : T(x + 44, 76, t, { s: 13, b: 1 })}`; }).join('') +
      `${Ar(40, 130, 640, 130, { w: 2.5 })}${T(340, 152, 'frequency increases · wavelength decreases · energy increases', { s: 13 })}
      ${T(340, 190, 'All travel at the same speed in a vacuum: 300 000 000 m/s', { s: 13, b: 1 })}${T(340, 25, 'longest wavelength  ←→  shortest wavelength', { s: 12 })}`);
  };

  D.tir = () => {
    const panel = (i, th, kind, title) => {
      const cx = 110 + i * 215, cy = 70, R = 80, a = th * Math.PI / 180;
      let s = `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 0 ${cx + R} ${cy} Z" class="d-soft" stroke="currentColor" stroke-width="2"/>${Ln(cx, cy - 55, cx, cy + 95, { d: 1, w: 1.3 })}`;
      s += Ar(cx - 95 * Math.sin(a), cy + 95 * Math.cos(a), cx - 1, cy - 1, { w: 2.8, c: RED });
      s += Ar(cx, cy, cx + 90 * Math.sin(a), cy + 90 * Math.cos(a), { w: kind === 2 ? 2.8 : 1.6, c: RED, d: kind !== 2 });
      if (kind === 0) { const r = Math.asin(Math.min(1, 1.5 * Math.sin(a))); s += Ar(cx, cy, cx + 70 * Math.sin(r), cy - 70 * Math.cos(r), { w: 2.8, c: RED }); }
      if (kind === 1) s += Ar(cx, cy, cx + 95, cy, { w: 2.8, c: RED });
      return s + T(cx, 190, title[0], { s: 13, b: 1 }) + T(cx, 208, title[1], { s: 12 });
    };
    return svg(660, 220, 'Light in a semicircular glass block hitting the flat face. Below the critical angle most light refracts out. At the critical angle it runs along the surface. Above it, all of it reflects: total internal reflection',
      panel(0, 30, 0, ['Less than c', 'refracts out (weak reflection)']) + panel(1, 42, 1, ['Equal to c', 'refracted ray along surface']) + panel(2, 60, 2, ['Greater than c', 'total internal reflection']));
  };

  D.pitchLoud = () => {
    const scr = (x, y, amp, waves, title) => {
      let p = ''; for (let i = 0; i <= 120; i++) { const u = i / 120; p += (i ? ' L' : 'M') + (x + 10 + u * 230).toFixed(1) + ' ' + (y + 50 - amp * Math.sin(u * waves * 2 * Math.PI)).toFixed(1); }
      return `<rect x="${x}" y="${y}" width="250" height="100" rx="8" fill="#1b2a22"/><path d="${p}" fill="none" stroke="#5CF08A" stroke-width="2.5"/>${T(x + 125, y + 122, title, { s: 14, b: 1 })}`;
    };
    return svg(560, 290, 'Oscilloscope traces: a bigger amplitude means a louder sound; more waves on the screen means a higher frequency and a higher pitch',
      scr(15, 10, 14, 3, 'Quiet (small amplitude)') + scr(295, 10, 40, 3, 'Loud (big amplitude)') + scr(15, 155, 30, 2, 'Low pitch (low frequency)') + scr(295, 155, 30, 6, 'High pitch (high frequency)'));
  };

  D.heatingCurve = () => plot({ aria: 'Heating curve for water: temperature rises, stays flat at 0 degrees while melting, rises, stays flat at 100 degrees while boiling, then rises again',
    w: 620, xr: [0, 20], yr: [-30, 130], yt: [-20, 0, 20, 40, 60, 80, 100, 120], xlab: 'time heated (minutes)', ylab: 'temperature (°C)', grid: 1,
    lines: [{ p: [[0, -20], [1.5, 0], [4.5, 0], [8, 100], [16, 100], [18.5, 125]], c: RED }],
    marks: [[3, 8, 'melting', { b: 1 }], [12, 108, 'boiling', { b: 1 }], [0.6, 15, 'solid', {}], [6.8, 55, 'liquid', { a: 'end' }], [18, 110, 'gas', { a: 'start' }]] });

  D.gasLaws = () => svg(660, 270, 'Gas laws: at constant temperature pressure goes down as volume goes up; at constant volume pressure is proportional to the Kelvin temperature',
    axes({ box: [70, 20, 220, 180], xr: [0, 10], yr: [0, 10], noNums: 1, xlab: 'volume', ylab: 'pressure', lines: [{ p: fn(v => 8 / v, 0.85, 10), c: BLUE }] }) + T(180, 258, 'p₁V₁ = p₂V₂ (constant temperature)', { s: 13, b: 1 }) +
    axes({ box: [400, 20, 220, 180], xr: [0, 10], yr: [0, 10], noNums: 1, xlab: 'temperature (K)', ylab: 'pressure', lines: [{ p: [[0, 0], [10, 9]], c: RED }] }) + T(510, 258, 'p₁/T₁ = p₂/T₂ (constant volume)', { s: 13, b: 1 }));

  D.twoMagnets = () => {
    let s = barMag(60, 70, 160, 'N', 'S') + barMag(380, 70, 160, 'N', 'S');
    [-12, 0, 12].forEach(d => { s += Ln(380, 70 + d, 220, 70 + d, { w: 1.8 }) + head(290, 70 + d, 180); });
    s += T(300, 125, 'Opposite poles attract: uniform field in the gap', { s: 13, b: 1 });
    s += barMag(60, 210, 160, 'N', 'S') + barMag(380, 210, 160, 'S', 'N');
    [[-12, -1], [12, 1]].forEach(([d, g]) => {
      s += `<path d="M220 ${210 + d} C 270 ${210 + d}, 290 ${210 + d + g * 25}, 290 ${210 + g * 60}" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
      s += `<path d="M380 ${210 + d} C 330 ${210 + d}, 310 ${210 + d + g * 25}, 310 ${210 + g * 60}" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
      s += head(236, 210 + d, 180) + head(364, 210 + d, 0);
    });
    s += T(300, 215, '×', { s: 20, b: 1 }) + T(300, 288, 'Like poles repel: the field lines push apart (× = neutral point)', { s: 13, b: 1 });
    return svg(600, 300, 'Field between two magnets. Opposite poles facing: straight, evenly spaced field lines in the gap. Like poles facing: the lines push apart, with a neutral point in the middle', s);
  };

  D.wireSolenoid = () => {
    let s = `<circle cx="120" cy="140" r="12" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="120" cy="140" r="3.5" fill="currentColor"/>`;
    [35, 60, 88].forEach(r => { s += `<circle cx="120" cy="140" r="${r}" fill="none" stroke="currentColor" stroke-width="1.6"/>` + head(120 - r, 140, 90); });
    s += T(120, 252, 'Straight wire', { s: 13, b: 1 }) + T(120, 270, '(current out of page)', { s: 12 }) + T(120, 288, 'right-hand grip rule', { s: 12 });
    for (let i = 0; i < 8; i++) s += `<ellipse cx="${330 + i * 30}" cy="140" rx="10" ry="46" fill="none" stroke="${ORANGE}" stroke-width="3"/>`;
    [-20, 0, 20].forEach(d => { s += Ln(300, 140 + d, 570, 140 + d, { w: 1.6 }) + head(445, 140 + d, 180); });
    [[-1, 1], [1, 1]].forEach(([g]) => { s += `<path d="M300 ${140 + g * 20} C 230 ${140 + g * 30}, 260 ${140 + g * 110}, 435 ${140 + g * 110} S 640 ${140 + g * 30}, 570 ${140 + g * 20}" fill="none" stroke="currentColor" stroke-width="1.6"/>` + head(440, 140 + g * 110, 0); });
    s += T(285, 145, 'N', { b: 1, s: 18, c: RED, a: 'end' }) + T(588, 145, 'S', { b: 1, s: 18, c: BLUE, a: 'start' }) + T(445, 270, 'Solenoid: like a bar magnet;', { s: 13, b: 1 }) + T(445, 288, 'strong, uniform field inside', { s: 13, b: 1 });
    return svg(660, 300, 'Magnetic field around a straight wire: circles. Around a solenoid: like a bar magnet, with a strong uniform field inside', s);
  };

  D.flemingLeft = () => svg(620, 270, 'Fleming’s left-hand rule: thumb for force (motion), first finger for field (north to south), second finger for current',
    `${Ar(220, 170, 220, 40, { w: 5, c: RED })}${T(230, 50, 'thuMb = Motion (force)', { a: 'start', b: 1, c: RED })}
    ${Ar(220, 170, 400, 170, { w: 5, c: BLUE })}${T(405, 175, 'First finger = Field', { a: 'start', b: 1, c: BLUE })}${T(405, 195, '(N → S)', { a: 'start', s: 13 })}
    ${Ar(220, 170, 120, 250, { w: 5, c: GREEN })}${T(130, 262, 'seCond finger = Current', { a: 'start', b: 1, c: GREEN })}
    ${T(380, 85, 'Use your LEFT hand.', { s: 14 })}${T(380, 105, 'Hold all three at right angles.', { s: 14 })}`);

  D.motor = () => svg(620, 320, 'A simple d.c. motor: a coil between the poles of a magnet. Current makes one side of the coil go up and the other go down, so it turns. The split-ring commutator reverses the current every half turn',
    `<rect x="40" y="70" width="90" height="150" fill="${RED}" opacity=".85"/>${T(85, 152, 'N', { b: 1, s: 22, c: '#fff' })}<rect x="490" y="70" width="90" height="150" fill="${BLUE}" opacity=".85"/>${T(535, 152, 'S', { b: 1, s: 22, c: '#fff' })}
    <path d="M290 200 H200 V90 H420 V200 H330" fill="none" stroke="${ORANGE}" stroke-width="5"/>${Ln(290, 200, 290, 245, { c: ORANGE, w: 4 })}${Ln(330, 200, 330, 245, { c: ORANGE, w: 4 })}
    <path d="M276 245 A34 18 0 0 0 304 262 V245 Z" class="d-o" stroke="currentColor"/><path d="M344 245 A34 18 0 0 1 316 262 V245 Z" class="d-o" stroke="currentColor"/>
    <rect x="252" y="255" width="16" height="22" fill="#555"/><rect x="352" y="255" width="16" height="22" fill="#555"/>${wire(260, 277, 260, 300)}${wire(360, 277, 360, 300)}${wire(260, 300, 360, 300, [[0.5, 'cell']])}
    ${Ar(200, 145, 200, 40, { w: 3.5, c: GREEN })}${T(210, 40, 'force up', { a: 'start', s: 13, b: 1 })}${Ar(420, 145, 420, 250, { w: 3.5, c: GREEN })}${T(430, 250, 'force down', { a: 'start', s: 13, b: 1 })}
    ${T(150, 300, 'brush', { s: 12 })}${Ln(175, 296, 250, 268, { w: 1 })}${T(470, 290, 'split-ring commutator', { s: 12 })}${Ln(400, 284, 345, 255, { w: 1 })}${T(310, 80, 'coil', { s: 13 })}`);

  D.transformer = () => {
    let s = `<path d="M150 40 H450 V250 H150 Z M190 80 H410 V210 H190 Z" fill="#9aa1a8" fill-rule="evenodd" stroke="currentColor" stroke-width="2"/>`;
    for (let i = 0; i < 5; i++) s += `<ellipse cx="170" cy="${80 + i * 30}" rx="34" ry="9" fill="none" stroke="${ORANGE}" stroke-width="3.5"/>`;
    for (let i = 0; i < 9; i++) s += `<ellipse cx="430" cy="${70 + i * 18}" rx="34" ry="7" fill="none" stroke="${BLUE}" stroke-width="3"/>`;
    s += Ln(136, 80, 60, 80, { c: ORANGE, w: 3 }) + Ln(136, 200, 60, 200, { c: ORANGE, w: 3 }) + Ln(464, 70, 540, 70, { c: BLUE, w: 3 }) + Ln(464, 214, 540, 214, { c: BLUE, w: 3 });
    s += T(55, 145, 'a.c. in', { a: 'end', s: 14, b: 1 }) + T(545, 145, 'a.c. out', { a: 'start', s: 14, b: 1 }) + T(170, 275, 'primary coil (Nₚ turns)', { s: 13 }) + T(430, 275, 'secondary coil (Nₛ turns)', { s: 13 }) + T(300, 30, 'iron core', { s: 13 });
    return svg(620, 290, 'A transformer: two coils on an iron core. Alternating current in the primary coil makes a changing magnetic field in the core, which induces an alternating voltage in the secondary coil. More turns on the secondary means a step-up transformer', s);
  };

  D.nationalGrid = () => {
    const B = [['Power station', '25 000 V'], ['Step-up', 'transformer'], ['Transmission', '400 000 V, low I'], ['Step-down', 'transformer'], ['Homes', '230 V']];
    return svg(680, 150, 'The National Grid: power station, step-up transformer, high-voltage transmission cables, step-down transformer, homes', B.map(([a, b], i) => { const x = 10 + i * 136; return `<rect x="${x}" y="30" width="118" height="64" rx="10" class="${i % 2 ? 'd-o' : 'd-soft'}" stroke="currentColor" stroke-width="2"/>${T(x + 59, 57, a, { s: 13, b: 1 })}${T(x + 59, 77, b, { s: 12 })}${i < 4 ? Ar(x + 119, 62, x + 134, 62, { w: 2 }) : ''}`; }).join('') +
      T(340, 130, 'High voltage means low current, so less energy is wasted heating the cables.', { s: 13 }));
  };

  D.penetration = () => svg(640, 260, 'Penetrating power: alpha is stopped by paper, beta by a few millimetres of aluminium, and gamma is only reduced by thick lead',
    `<rect x="20" y="40" width="70" height="170" rx="8" class="d-o" stroke="currentColor" stroke-width="2"/>${T(55, 130, 'source', { s: 13, b: 1 })}
    <rect x="215" y="30" width="8" height="190" fill="#f5f5f5" stroke="currentColor"/>${T(219, 245, 'paper', { s: 13 })}
    <rect x="360" y="30" width="18" height="190" fill="#c0c7cc" stroke="currentColor"/>${T(369, 245, 'aluminium (few mm)', { s: 13 })}
    <rect x="500" y="30" width="54" height="190" fill="#6b7177" stroke="currentColor"/>${T(527, 245, 'lead (several cm)', { s: 13 })}
    ${Ar(92, 70, 212, 70, { w: 3, c: RED })}${T(150, 60, 'α alpha', { b: 1, c: RED })}
    ${Ar(92, 125, 357, 125, { w: 3, c: BLUE })}${T(150, 115, 'β beta', { b: 1, c: BLUE })}
    ${Ar(92, 180, 498, 180, { w: 3, c: GREEN })}${Ar(556, 180, 620, 180, { w: 1.5, c: GREEN, d: 1 })}${T(150, 170, 'γ gamma', { b: 1, c: GREEN })}`);

  D.halfLife = () => plot({ aria: 'Activity of a source falling over time. It halves every 6 hours: 800, 400, 200, 100 becquerels. The half-life is 6 hours',
    xr: [0, 24], yr: [0, 800], xt: [0, 6, 12, 18, 24], yt: [0, 100, 200, 300, 400, 500, 600, 700, 800], grid: 1, xlab: 'time (hours)', ylab: 'activity (Bq)',
    lines: [{ p: fn(t => 800 * Math.pow(0.5, t / 6), 0, 24), c: PURPLE }], guides: [[6, 400], [12, 200], [18, 100]],
    marks: [[7, 470, 'one half-life: 800 → 400', { a: 'start', b: 1 }], [13, 270, 'two half-lives: 400 → 200', { a: 'start', b: 1 }]] });

  D.fission = () => {
    const nuc = (x, y, r, t, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="currentColor" stroke-width="1.5"/>${T(x, y + 5, t, { s: 13, b: 1, c: '#fff' })}`;
    const nt = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#888" stroke="currentColor"/>`;
    return svg(640, 265, 'Fission: a neutron is absorbed by a uranium-235 nucleus, which splits into two smaller daughter nuclei and two or three neutrons, releasing energy',
      `${nt(40, 130)}${Ar(52, 130, 130, 130, { w: 2.5 })}${T(40, 160, 'neutron', { s: 12 })}${nuc(180, 130, 44, 'U-235', PURPLE)}${Ar(232, 130, 300, 130, { w: 3 })}
      ${nuc(370, 80, 30, 'Ba', BLUE)}${nuc(370, 185, 28, 'Kr', GREEN)}${nt(330, 132)}${nt(420, 132)}${nt(380, 132)}
      ${Ar(420, 132, 480, 110, { w: 2 })}${Ar(380, 132, 480, 150, { w: 2 })}${Ar(330, 132, 480, 200, { w: 2 })}${T(492, 115, 'neutrons can', { a: 'start', s: 13 })}${T(492, 133, 'split more nuclei:', { a: 'start', s: 13 })}${T(492, 151, 'a chain reaction', { a: 'start', s: 13, b: 1 })}
      ${T(320, 240, 'Products: 2 radioactive daughter nuclei + 2 or 3 neutrons', { s: 13 })}${T(320, 256, '+ energy (as kinetic energy of the products)', { s: 13 })}`);
  };

  D.starLife = () => {
    const box = (x, y, t, c) => `<rect x="${x - 70}" y="${y - 20}" width="140" height="40" rx="10" class="${c || 'd-soft'}" stroke="currentColor" stroke-width="2"/>${T(x, y + 5, t, { s: 13, b: 1 })}`;
    return svg(720, 310, 'Life cycle of stars. All start as a nebula then a main sequence star. A Sun-sized star becomes a red giant then a white dwarf. A much bigger star becomes a red supergiant, explodes as a supernova and leaves a neutron star or a black hole',
      `${box(80, 150, 'Nebula')}${Ar(150, 150, 178, 150)}${box(250, 150, 'Main sequence star', 'd-o')}
      ${Ar(322, 140, 358, 82)}${Ar(322, 160, 358, 218)}${T(430, 30, 'Mass like the Sun', { s: 13, b: 1 })}${T(430, 285, 'Much more massive', { s: 13, b: 1 })}
      ${box(430, 70, 'Red giant', 'd-p')}${Ar(500, 70, 538, 70)}${box(610, 70, 'White dwarf')}
      ${box(430, 230, 'Red supergiant', 'd-p')}${Ar(500, 230, 538, 230)}${box(610, 230, 'Supernova', 'd-o')}
      ${Ar(590, 250, 568, 278)}${Ar(630, 250, 652, 278)}${T(560, 296, 'neutron star', { s: 12, b: 1 })}${T(662, 296, 'black hole', { s: 12, b: 1 })}`);
  };

  D.hrDiagram = () => {
    let s = axes({ box: [90, 20, 470, 250], xr: [0, 10], yr: [0, 10], noNums: 1, xlab: 'surface temperature (hot ← → cool)', ylab: 'absolute magnitude (brighter ↑)' });
    const X = x => 90 + x * 47, Y = y => 270 - y * 25;
    const col = x => ['#5DADE2', '#AED6F1', '#FDFEFE', '#F9E79F', '#F5B041', '#E67E22', '#C0392B'][Math.min(6, Math.floor(x / 1.45))];
    for (let i = 0; i < 40; i++) { const x = 0.6 + i * 0.22, y = 9.2 - x * 0.95 + Math.sin(i * 2.3) * 0.35; s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="${(6 - x * 0.45).toFixed(1)}" fill="${col(x)}" stroke="currentColor" stroke-width=".6"/>`; }
    [[7.2, 6.6], [7.8, 6.1], [8.3, 6.9], [8.6, 6.3], [7.5, 7.2], [9, 7.4]].forEach(([x, y]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="9" fill="${col(x)}" stroke="currentColor" stroke-width=".6"/>`; });
    [[3, 9.3], [5, 9.5], [7.5, 9.2], [8.8, 9.4]].forEach(([x, y]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="11" fill="${col(x)}" stroke="currentColor" stroke-width=".6"/>`; });
    [[1.6, 1.5], [2.2, 1.1], [1.9, 2], [2.7, 1.6]].forEach(([x, y]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="#fff" stroke="currentColor" stroke-width=".8"/>`; });
    s += T(X(4.6), Y(5.8), 'main sequence', { b: 1, s: 14, r: 33 }) + T(X(8), Y(5.2), 'red giants', { b: 1, s: 13 }) + T(X(6), Y(8.5), 'supergiants', { b: 1, s: 13 }) + T(X(2.2), Y(0.3), 'white dwarfs', { b: 1, s: 13 }) + T(X(5.7), Y(2.9), 'the Sun', { s: 12, a: 'start' }) + `<circle cx="${X(5.5)}" cy="${Y(3.6)}" r="6" fill="#F9E79F" stroke="currentColor" stroke-width="1.5"/>`;
    return svg(600, 335, 'Hertzsprung-Russell diagram. Main sequence stars form a band from hot bright blue stars at the top left to cool dim red stars at the bottom right. Red giants and supergiants are at the top right; white dwarfs at the bottom left', s);
  };

  D.redshift = () => {
    const spec = (y, shift, label) => `<rect x="130" y="${y}" width="480" height="44" fill="url(#pspec)" stroke="currentColor"/>${[190, 300, 380, 480].map(x => Ln(x + shift, y, x + shift, y + 44, { w: 4, c: '#111' })).join('')}${T(120, y + 28, label, { a: 'end', s: 13, b: 1 })}`;
    return svg(640, 220, 'Red-shift: the dark absorption lines in light from a distant galaxy are shifted towards the red end of the spectrum compared with the lines measured in a laboratory',
      `<defs><linearGradient id="pspec" x1="0" x2="1"><stop offset="0" stop-color="#8E24AA"/><stop offset=".2" stop-color="#1E88E5"/><stop offset=".45" stop-color="#43A047"/><stop offset=".65" stop-color="#FDD835"/><stop offset=".8" stop-color="#FB8C00"/><stop offset="1" stop-color="#E53935"/></linearGradient></defs>
      ${spec(30, 0, 'Lab / Sun')}${spec(110, 45, 'Distant galaxy')}${Ar(350, 190, 470, 190, { w: 2.5, c: RED })}${T(340, 195, 'lines shift towards red', { a: 'end', s: 13, b: 1 })}
      ${T(130, 22, 'violet (short λ)', { a: 'start', s: 12 })}${T(610, 22, 'red (long λ)', { a: 'end', s: 12 })}`);
  };

  D.orbits = () => svg(640, 280, 'Orbits: a planet has a nearly circular orbit around the Sun. A comet has a very stretched, elliptical orbit and moves fastest when it is close to the Sun',
    `<circle cx="200" cy="140" r="22" fill="#F5B041" stroke="currentColor" stroke-width="1.5"/>${T(200, 180, 'Sun', { s: 13, b: 1 })}
    <circle cx="200" cy="140" r="95" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="267" cy="73" r="9" class="d-p" stroke="currentColor"/>${T(300, 60, 'planet', { a: 'start', s: 13, b: 1 })}
    <ellipse cx="380" cy="140" rx="215" ry="70" fill="none" stroke="${BLUE}" stroke-width="2" stroke-dasharray="7 5"/><circle cx="595" cy="140" r="6" fill="${BLUE}"/>${T(590, 230, 'comet: very elliptical orbit', { a: 'end', s: 13, b: 1 })}${T(590, 250, 'fastest when closest to the Sun', { a: 'end', s: 13 })}`);
})(window.SUBJECT.diagrams, window.PX);
