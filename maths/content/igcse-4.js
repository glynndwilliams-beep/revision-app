/* Maths – IGCSE (Edexcel 4MA1, Higher tier) Geometry, trigonometry, mensuration and vectors. Format: see ks3-1.js and igcse-1.js. */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, r, n, b, simp, fr, sf } = MX;
  const D = window.SUBJECT.diagrams;
  const rad = d => d * Math.PI / 180, dg = x => x * 180 / Math.PI;
  const s3 = x => { const t = Number(x).toPrecision(3); return /e/.test(t) ? n(sf(x, 3)) : t.replace('-', '−'); }, d1 = x => n(r(x, 1), 1);
  const cf = k => k === 1 ? '' : k === -1 ? '−' : n(k);
  const on = d => [Math.cos(rad(d)), Math.sin(rad(d))];
  const angAt = (v, a, c) => { const p = on(v), u = on(a), w = on(c), x1 = [u[0] - p[0], u[1] - p[1]], x2 = [w[0] - p[0], w[1] - p[1]]; return Math.round(dg(Math.acos((x1[0] * x2[0] + x1[1] * x2[1]) / Math.hypot(...x1) / Math.hypot(...x2)))); };
  const NDA = ' (The diagram is not drawn accurately.)';

  D.n_centre = () => D.circ({ pts: { A: 215, B: 325, C: 95 }, O: true, segs: [['A', 'C'], ['B', 'C'], ['A', 'O'], ['B', 'O']], angles: [{ v: 'C', a: 'A', c: 'B', label: 'x' }, { v: 'O', a: 'A', c: 'B', label: '2x' }], Olab: [0, -16], aria: 'The angle at the centre, 2x, is twice the angle at the circumference, x' });
  D.n_semi = () => D.circ({ pts: { A: 180, B: 0, C: 60 }, O: true, segs: [['A', 'B'], ['A', 'C'], ['B', 'C']], angles: [{ v: 'C', a: 'A', c: 'B', right: 1 }], Olab: [0, 16], aria: 'The angle in a semicircle is 90 degrees' });
  D.n_segment = () => D.circ({ pts: { A: 200, B: 340, C: 70, D: 125 }, segs: [['A', 'C'], ['B', 'C'], ['A', 'D'], ['B', 'D']], angles: [{ v: 'C', a: 'A', c: 'B', label: 'x' }, { v: 'D', a: 'A', c: 'B', label: 'x' }], aria: 'Angles in the same segment are equal' });
  D.n_cyclic = () => D.circ({ pts: { A: 210, B: 320, C: 40, D: 125 }, segs: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], angles: [{ v: 'A', a: 'D', c: 'B', label: 'x' }, { v: 'C', a: 'B', c: 'D', label: '180° − x' }], aria: 'Opposite angles of a cyclic quadrilateral add to 180 degrees' });
  D.n_tanrad = () => D.circ({ pts: { A: 270 }, O: true, tangent: { at: 'A', ends: ['S', 'T'] }, segs: [['O', 'A']], angles: [{ v: 'A', a: 'O', c: 'T', right: 1 }], aria: 'A tangent meets a radius at 90 degrees' });
  D.n_altseg = () => D.circ({ pts: { A: 270, B: 20, C: 140 }, tangent: { at: 'A', ends: ['S', 'T'] }, segs: [['A', 'B'], ['A', 'C'], ['B', 'C']], angles: [{ v: 'A', a: 'B', c: 'T', label: 'x' }, { v: 'C', a: 'A', c: 'B', label: 'x' }], aria: 'Alternate segment theorem: the angle between the tangent and chord equals the angle in the other segment' });
  D.n_chords = () => D.circ({ pts: { A: 150, B: 330, C: 60, D: 245 }, segs: [['A', 'B'], ['C', 'D']], aria: 'Two chords AB and CD crossing inside a circle' });
  D.n_sinerule = () => D.poly({ pts: [[0, 0], [7, 0], [2.2, 3.6]], sides: ['c', 'a', 'b'], verts: ['A', 'B', 'C'], aria: 'A triangle ABC. Side a is opposite angle A, b opposite B and c opposite C.' });
  D.n_3d = () => D.cuboid({ l: '8 cm', w: '6 cm', h: '5 cm', diag: 1, ang: 'θ' });
  D.n_sector = () => D.sector({ angle: 100, r: 'r', ang: 'θ', aria: 'A sector with radius r and angle θ' });
  D.n_cone = () => D.cone({ r: 'r', h: 'h', l: 'l' });
  D.n_vectors = () => D.grid({ x: [-1, 7], y: [-1, 5], arrows: [{ from: [0, 0], to: [4, 1], label: 'a' }, { from: [4, 1], to: [5, 4], label: 'b', color: 'var(--d3)' }, { from: [0, 0], to: [5, 4], label: 'a + b', color: 'var(--d1)' }], aria: 'Vector a followed by vector b makes the resultant a + b' });

/* ================================================================ 4.6 Circle theorems */
const CIRC = [
  () => { // angle at the centre
    const t = ri(25, 75), c = ri(60, 120), back = Math.random() < 0.4;
    return { svg: D.circ({ pts: { A: 270 - t, B: 270 + t, C: c }, O: true, Olab: [0, -16], segs: [['A', 'C'], ['B', 'C'], ['A', 'O'], ['B', 'O']], angles: [{ v: 'C', a: 'A', c: 'B', label: back ? 'x' : t + '°' }, { v: 'O', a: 'A', c: 'B', label: back ? 2 * t + '°' : 'x' }] }),
      q: back ? `O is the centre of the circle. Angle AOB = ${2 * t}°. Find angle **ACB**, marked x.` : `O is the centre of the circle. Angle ACB = ${t}°. Find angle **AOB**, marked x.`,
      a: back ? t : 2 * t, steps: ['The angle at the centre is **twice** the angle at the circumference.', back ? `x = ${2 * t} ÷ 2 = **${t}°**` : `x = 2 × ${t} = **${2 * t}°**`] };
  },
  () => { // semicircle
    const c = 2 * ri(15, 75), A = c / 2;
    return { svg: D.circ({ pts: { A: 180, B: 0, C: c }, O: true, Olab: [0, 16], segs: [['A', 'B'], ['A', 'C'], ['B', 'C']], angles: [{ v: 'A', a: 'B', c: 'C', label: A + '°' }, { v: 'B', a: 'C', c: 'A', label: 'x' }] }),
      q: `AB is a diameter of the circle, centre O. Angle CAB = ${A}°. Find angle **ABC**, marked x.`, a: 90 - A,
      steps: ['The angle in a semicircle is 90°, so angle ACB = 90°.', `Angles in a triangle add to 180°: x = 180 − 90 − ${A} = **${90 - A}°**`] };
  },
  () => { // same segment
    const a = ri(195, 215), bb = ri(325, 345), c = ri(50, 80), d = ri(105, 135), v = angAt(c, a, bb);
    return { svg: D.circ({ pts: { A: a, B: bb, C: c, D: d }, segs: [['A', 'C'], ['B', 'C'], ['A', 'D'], ['B', 'D']], angles: [{ v: 'C', a: 'A', c: 'B', label: v + '°' }, { v: 'D', a: 'A', c: 'B', label: 'x' }] }),
      q: `A, B, C and D are points on the circle. Angle ACB = ${v}°. Find angle **ADB**, marked x.`, a: v,
      steps: ['Angles in the **same segment** are equal (both stand on the chord AB).', `x = **${v}°**`] };
  },
  () => { // cyclic quadrilateral
    const j = ri(-15, 15), P = { A: 210 + j, B: 320 + ri(-10, 10), C: 40 + ri(-10, 10), D: 125 + ri(-10, 10) }, va = angAt(P.A, P.D, P.B), vc = 180 - va;
    const askC = Math.random() < 0.5;
    return { svg: D.circ({ pts: P, segs: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], angles: [{ v: 'A', a: 'D', c: 'B', label: askC ? va + '°' : 'x' }, { v: 'C', a: 'B', c: 'D', label: askC ? 'x' : vc + '°' }] }),
      q: `ABCD is a cyclic quadrilateral. Angle ${askC ? 'DAB = ' + va : 'BCD = ' + vc}°. Find angle **${askC ? 'BCD' : 'DAB'}**, marked x.`, a: askC ? vc : va,
      steps: ['Opposite angles of a **cyclic quadrilateral** add up to 180°.', `x = 180 − ${askC ? va : vc} = **${askC ? vc : va}°**`] };
  },
  () => { // tangent and radius
    const x = ri(20, 70);
    return { svg: D.circ({ pts: { A: 270 }, O: true, tangent: { at: 'A', ends: ['S', 'T'] }, segs: [['O', 'A'], ['O', 'T']], angles: [{ v: 'O', a: 'A', c: 'T', label: x + '°' }, { v: 'T', a: 'O', c: 'A', label: 'y' }, { v: 'A', a: 'O', c: 'T', right: 1 }] }),
      q: `TA is a tangent to the circle at A. O is the centre. Angle AOT = ${x}°. Find angle **ATO**, marked y.` + NDA, a: 90 - x,
      steps: ['A tangent meets a radius at **90°**, so angle OAT = 90°.', `Angles in a triangle add to 180°: y = 180 − 90 − ${x} = **${90 - x}°**`] };
  },
  () => { // alternate segment
    const bb = ri(5, 40), c = ri(120, 165), v = angAt(c, 270, bb);
    return { svg: D.circ({ pts: { A: 270, B: bb, C: c }, tangent: { at: 'A', ends: ['S', 'T'] }, segs: [['A', 'B'], ['A', 'C'], ['B', 'C']], angles: [{ v: 'A', a: 'B', c: 'T', label: v + '°' }, { v: 'C', a: 'A', c: 'B', label: 'x' }] }),
      q: `SAT is a tangent to the circle at A. Angle BAT = ${v}°. Find angle **ACB**, marked x.`, a: v,
      steps: ['**Alternate segment theorem:** the angle between a tangent and a chord equals the angle in the alternate segment.', `x = **${v}°**`] };
  },
  () => { // isosceles from radii
    const t = ri(25, 75), back = Math.random() < 0.5, base = (180 - 2 * t) / 2;
    if (base % 1) return null;
    return { svg: D.circ({ pts: { A: 270 - t, B: 270 + t }, O: true, Olab: [0, -16], segs: [['A', 'O'], ['B', 'O'], ['A', 'B']], angles: [{ v: 'O', a: 'A', c: 'B', label: back ? 2 * t + '°' : 'x' }, { v: 'A', a: 'O', c: 'B', label: back ? 'x' : base + '°' }] }),
      q: back ? `O is the centre. Angle AOB = ${2 * t}°. Find angle **OAB**, marked x.` : `O is the centre. Angle OAB = ${base}°. Find angle **AOB**, marked x.`, a: back ? base : 2 * t,
      steps: ['OA and OB are both radii, so triangle OAB is **isosceles** and angle OAB = angle OBA.', back ? `x = (180 − ${2 * t}) ÷ 2 = **${base}°**` : `x = 180 − 2 × ${base} = **${2 * t}°**`] };
  }
];
secs.push({
  id: "circles", code: "4.6", group: "Geometry and trigonometry", icon: "⭕", title: "Circle theorems",
  notes: [
    { h: "The angle at the centre",
      diagram: "n_centre", caption: "The angle at the centre is twice the angle at the circumference.",
      tip: "Look for an 'arrowhead' shape with its point at the centre." },
    { h: "The angle in a semicircle",
      diagram: "n_semi", caption: "An angle standing on a diameter is 90°." },
    { h: "Angles in the same segment",
      diagram: "n_segment", caption: "Angles standing on the same chord, on the same side, are equal.",
      tip: "Look for a 'bow tie' or 'butterfly' shape." },
    { h: "Cyclic quadrilaterals",
      diagram: "n_cyclic", caption: "A cyclic quadrilateral has all four corners on the circle. Opposite angles add up to 180°." },
    { h: "Tangents",
      diagram: "n_tanrad", caption: "A tangent and a radius meet at 90°.",
      list: ["Two tangents from the same point outside a circle are **equal in length**", "The line from the centre to the middle of a chord is **perpendicular** to the chord"] },
    { h: "The alternate segment theorem",
      diagram: "n_altseg", caption: "The angle between a tangent and a chord equals the angle in the alternate (other) segment." },
    { h: "Intersecting chords",
      diagram: "n_chords", caption: "When chords AB and CD cross at X: AX × XB = CX × XD.",
      p: ["If a line from outside cuts the circle at A and B, and a tangent from the same point P touches at T: PA × PB = PT²."] },
    { h: "Giving reasons",
      p: ["In the exam you must give a **reason** for each step, using the proper words, e.g. 'angles in the same segment are equal'."],
      tip: "Always say which theorem you used. Without reasons you lose marks, even if the angle is right." }
  ],
  practice: [
    { title: "Find the angle", gen() {
      const q = pick(CIRC)(); if (!q) return null;
      return Object.assign(q, { unit: '°' });
    } },
    { title: "Intersecting chords", gen() {
      const ax = ri(2, 12), xb = ri(2, 12), cx = pick([2, 3, 4, 5, 6, 8, 9, 10, 12].filter(v => (ax * xb) % v === 0 && v !== ax && v !== xb));
      if (!cx) return null;
      const xd = ax * xb / cx;
      return { q: `Chords AB and CD of a circle cross at X. AX = ${ax} cm, XB = ${xb} cm and CX = ${cx} cm. Find **XD**.`, a: xd, unit: 'cm', svg: D.circ({ pts: { A: 150, B: 330, C: 60, D: 245 }, segs: [['A', 'B'], ['C', 'D']] }),
        steps: ['Intersecting chords: AX × XB = CX × XD', `${ax} × ${xb} = ${cx} × XD`, `XD = ${ax * xb} ÷ ${cx} = **${n(xd)} cm**`] };
    } }
  ],
  cards: [
    { q: "Angle at the centre theorem?", a: "The angle at the centre is twice the angle at the circumference." },
    { q: "Angle in a semicircle?", a: "90°" },
    { q: "Angles in the same segment?", a: "They are equal." },
    { q: "Opposite angles of a cyclic quadrilateral?", a: "They add up to 180°." },
    { q: "Angle between a tangent and a radius?", a: "90°" },
    { q: "Two tangents from one point?", a: "They are equal in length." },
    { q: "Alternate segment theorem?", a: "The angle between a tangent and a chord equals the angle in the alternate segment." },
    { q: "Line from the centre to the midpoint of a chord?", a: "It is perpendicular to the chord (meets it at 90°)." },
    { q: "Intersecting chords rule?", a: "AX × XB = CX × XD" }
  ],
  quiz: [
    { q: "The angle at the circumference is 35°. The angle at the centre on the same arc is…", options: ["70°", "35°", "145°", "17.5°"], answer: 0, explain: "Twice: 2 × 35 = 70°." },
    { q: "One angle of a cyclic quadrilateral is 112°. The opposite angle is…", options: ["68°", "112°", "248°", "78°"], answer: 0, explain: "180 − 112 = 68°." },
    { q: "AB is a diameter and C is on the circle. Angle ACB is…", options: ["90°", "180°", "60°", "It depends"], answer: 0, explain: "The angle in a semicircle is 90°." },
    { q: "Which reason fits: 'angle OAT = 90°' where AT is a tangent?", options: ["A tangent meets a radius at 90°", "Angles in a semicircle", "Alternate segment theorem", "Angles on a straight line"], answer: 0, explain: "OA is a radius and AT is a tangent." },
    { q: "Chords cross at X. AX = 4, XB = 6, CX = 3. XD =", options: ["8", "5", "4.5", "7"], answer: 0, explain: "4 × 6 = 3 × XD, so XD = 8." },
    { type: "tf", q: "Two tangents drawn from the same point to a circle are equal in length.", answer: true, explain: "This makes a kite shape with the radii." },
    { type: "match", q: "Match each shape to its theorem.", pairs: [["Arrowhead", "Angle at the centre is twice"], ["Bow tie", "Same segment – equal angles"], ["Four points on the circle", "Opposites add to 180°"], ["Triangle on a diameter", "Angle in a semicircle is 90°"]], explain: "Spotting the shape tells you which theorem to use." }
  ],
  exam: [
    { q: "A, B, C and D are points on a circle, centre O. Angle BOD = 130°. (a) Find angle BAD. Give a reason. (b) ABCD is a cyclic quadrilateral. Find angle BCD. Give a reason.", marks: 4,
      points: ["(a) 65°", "(a) The angle at the centre is twice the angle at the circumference", "(b) 115°", "(b) Opposite angles of a cyclic quadrilateral add up to 180°"],
      model: "(a) Angle BAD = 130 ÷ 2 = 65° because the angle at the centre is twice the angle at the circumference. (b) Angle BCD = 180 − 65 = 115° because opposite angles of a cyclic quadrilateral add up to 180°." },
    { q: "PA and PB are tangents to a circle, centre O. Angle APB = 48°. Find angle AOB. Give reasons.", marks: 3,
      points: ["Angle OAP = angle OBP = 90° (tangent meets radius at 90°)", "Angles in a quadrilateral add to 360°", "Angle AOB = 360 − 90 − 90 − 48 = 132°"],
      model: "A tangent meets a radius at 90°, so angles OAP and OBP are both 90°. OAPB is a quadrilateral, so its angles add to 360°. Angle AOB = 360 − 180 − 48 = 132°." }
  ],
  words: [
    { w: "circumference", syl: "cir-cum-fer-ence", def: "The edge (perimeter) of a circle." },
    { w: "tangent", syl: "tan-gent", say: "tan-jent", def: "A straight line that touches a circle at one point." },
    { w: "chord", syl: "chord", say: "cord", def: "A straight line joining two points on a circle." },
    { w: "cyclic", syl: "cy-clic", say: "sy-click", def: "A cyclic quadrilateral has all four corners on a circle." },
    { w: "segment", syl: "seg-ment", def: "The part of a circle cut off by a chord." },
    { w: "semicircle", syl: "sem-i-cir-cle", def: "Half a circle." }
  ]
});

/* ================================================================ 4.8 Sine rule, cosine rule, area */
/* a random triangle: angles A, B, C (degrees) and sides a, b, c opposite them */
function triangle() {
  let A, B, C; do { A = ri(30, 110); B = ri(25, 80); C = 180 - A - B; } while (C < 25);
  const k = ri(6, 14) / Math.sin(rad(Math.max(A, B, C)));
  return { A, B, C, a: k * Math.sin(rad(A)), b: k * Math.sin(rad(B)), c: k * Math.sin(rad(C)) };
}
const triSvg = (t, sides, angles) => D.poly({ pts: [[0, 0], [t.c, 0], [t.b * Math.cos(rad(t.A)), t.b * Math.sin(rad(t.A))]], sides, angles, verts: ['A', 'B', 'C'], aria: 'Triangle ABC' });
secs.push({
  id: "sinecos", code: "4.8", group: "Geometry and trigonometry", icon: "🔺", title: "Sine rule, cosine rule and area",
  notes: [
    { h: "Labelling a triangle",
      diagram: "n_sinerule", caption: "Capital letters are angles. The small letter is the side opposite.",
      tip: "These rules work in **any** triangle, not just right-angled ones." },
    { h: "The sine rule",
      eq: ["{a/sin A} = {b/sin B} = {c/sin C}", "To find an angle, flip it: {sin A/a} = {sin B/b}"],
      p: ["Use it when you know an angle **and the side opposite it**."] },
    { h: "The cosine rule",
      eq: ["a² = b² + c² − 2bc cos A", "To find an angle: cos A = {(b²+c²−a²)/2bc}"],
      p: ["Use it when you know **two sides and the angle between them**, or **all three sides**."],
      tip: "On a calculator, work out b² + c² − 2bc cos A in one go, then square root." },
    { h: "Area of a triangle",
      eq: ["Area = {1/2}ab sin C"],
      p: ["Use two sides and the angle **between** them."] },
    { h: "Which rule?",
      table: { head: ["You know", "Use"], rows: [["an angle and its opposite side (a pair)", "sine rule"], ["two sides and the angle between", "cosine rule (side) or area rule"], ["three sides", "cosine rule (angle)"]] },
      tip: "Sine rule for an angle can have two answers (acute or obtuse). The question normally tells you which. sin x = sin(180° − x)." }
  ],
  practice: [
    { title: "Sine rule: find a side", gen() {
      const t = triangle(), a = r(t.a, 1), bAns = a * Math.sin(rad(t.B)) / Math.sin(rad(t.A));
      return { q: `In triangle ABC, angle A = ${t.A}°, angle B = ${t.B}° and BC = ${d1(a)} cm. Find **AC**. Give your answer to 3 significant figures.`, a: bAns, tol: 0.006, rel: true, unit: 'cm', show: s3(bAns),
        svg: triSvg(t, ['', d1(a) + ' cm', '?'], { 0: t.A + '°', 1: t.B + '°' }),
        steps: ['AC is side b (opposite B). BC is side a (opposite A).', `{b/sin ${t.B}°} = {${d1(a)}/sin ${t.A}°}`, `b = {${d1(a)}×sin${t.B}°/sin${t.A}°} = **${s3(bAns)} cm**`] };
    } },
    { title: "Sine rule: find an angle", gen() {
      const t = triangle(); if (t.B >= t.A || t.B > 80) return null;
      const a = r(t.a, 1), bb = r(t.b, 1), s = bb * Math.sin(rad(t.A)) / a; if (s >= 1) return null;
      const B = dg(Math.asin(s));
      return { q: `In triangle ABC, BC = ${d1(a)} cm, AC = ${d1(bb)} cm and angle A = ${t.A}°. Angle B is acute. Find **angle B**. Give your answer to 1 decimal place.`, a: r(B, 1), tol: 0.11, unit: '°', show: d1(B),
        svg: triSvg(t, ['', d1(a) + ' cm', d1(bb) + ' cm'], { 0: t.A + '°', 1: 'x' }),
        steps: [`{sin B/b} = {sin A/a}`, `sin B = {${d1(bb)}×sin${t.A}°/${d1(a)}} = ${n(s, 4)}`, `B = sin⁻¹(${n(s, 4)}) = **${d1(B)}°**`] };
    } },
    { title: "Cosine rule: find a side", gen() {
      const t = triangle(), bb = r(t.b, 1), c = r(t.c, 1), a2 = bb * bb + c * c - 2 * bb * c * Math.cos(rad(t.A)), a = Math.sqrt(a2);
      return { q: `In triangle ABC, AB = ${d1(c)} cm, AC = ${d1(bb)} cm and angle BAC = ${t.A}°. Find **BC**. Give your answer to 3 significant figures.`, a, tol: 0.006, rel: true, unit: 'cm', show: s3(a),
        svg: triSvg(t, [d1(c) + ' cm', '?', d1(bb) + ' cm'], { 0: t.A + '°' }),
        steps: ['Two sides and the angle between them → cosine rule.', `a² = ${d1(bb)}² + ${d1(c)}² − 2 × ${d1(bb)} × ${d1(c)} × cos ${t.A}°`, `a² = ${n(a2, 3)}`, `a = √${n(a2, 3)} = **${s3(a)} cm**`] };
    } },
    { title: "Cosine rule: find an angle", gen() {
      const t = triangle(), a = r(t.a, 1), bb = r(t.b, 1), c = r(t.c, 1), cosA = (bb * bb + c * c - a * a) / (2 * bb * c);
      if (Math.abs(cosA) >= 1) return null;
      const A = dg(Math.acos(cosA));
      return { q: `Triangle ABC has sides AB = ${d1(c)} cm, BC = ${d1(a)} cm and AC = ${d1(bb)} cm. Find **angle BAC**. Give your answer to 1 decimal place.`, a: r(A, 1), tol: 0.11, unit: '°', show: d1(A),
        svg: triSvg(t, [d1(c) + ' cm', d1(a) + ' cm', d1(bb) + ' cm'], { 0: 'x' }),
        steps: ['Three sides → cosine rule for an angle.', `cos A = {(${d1(bb)}²+${d1(c)}²−${d1(a)}²)/(2×${d1(bb)}×${d1(c)})} = ${n(cosA, 4)}`, `A = cos⁻¹(${n(cosA, 4)}) = **${d1(A)}°**`] };
    } },
    { title: "Area of a triangle", gen() {
      const t = triangle(), bb = r(t.b, 1), c = r(t.c, 1), area = 0.5 * bb * c * Math.sin(rad(t.A));
      return { q: `In triangle ABC, AB = ${d1(c)} cm, AC = ${d1(bb)} cm and angle BAC = ${t.A}°. Find the **area** of the triangle. Give your answer to 3 significant figures.`, a: area, tol: 0.006, rel: true, unit: 'cm²', show: s3(area),
        svg: triSvg(t, [d1(c) + ' cm', '', d1(bb) + ' cm'], { 0: t.A + '°' }),
        steps: ['Area = {1/2}bc sin A (two sides and the angle between them)', `= 0.5 × ${d1(bb)} × ${d1(c)} × sin ${t.A}°`, `= **${s3(area)} cm²**`] };
    } }
  ],
  cards: [
    { q: "The sine rule (for a side)?", a: "{a/sin A} = {b/sin B} = {c/sin C}" },
    { q: "The cosine rule (for a side)?", a: "a² = b² + c² − 2bc cos A" },
    { q: "The cosine rule (for an angle)?", a: "cos A = {(b²+c²−a²)/2bc}" },
    { q: "Area of any triangle?", a: "{1/2}ab sin C" },
    { q: "When do you use the sine rule?", a: "When you know an angle and the side opposite it." },
    { q: "When do you use the cosine rule?", a: "Two sides and the angle between them, or all three sides." },
    { q: "sin 30° = sin ?", a: "sin 150° (sin x = sin(180° − x))." }
  ],
  quiz: [
    { q: "You know all three sides. To find an angle, use…", options: ["the cosine rule", "the sine rule", "SOHCAHTOA", "Pythagoras"], answer: 0, explain: "Three sides → cosine rule." },
    { q: "Area of a triangle with sides 6 cm and 10 cm and 30° between them?", options: ["15 cm²", "30 cm²", "60 cm²", "25.98 cm²"], answer: 0, explain: "0.5 × 6 × 10 × sin 30° = 15." },
    { q: "In the cosine rule a² = b² + c² − 2bc cos A, angle A is…", options: ["between sides b and c", "opposite side b", "always 90°", "next to side a"], answer: 0, explain: "A is opposite a, so it sits between b and c." },
    { q: "Which pair lets you use the sine rule?", options: ["Angle A and side a", "Sides b and c only", "Angle A and side b only", "Three angles"], answer: 0, explain: "You need an angle with its opposite side." },
    { type: "tf", q: "The sine and cosine rules only work in right-angled triangles.", answer: false, explain: "They work in every triangle." }
  ],
  exam: [
    { q: "In triangle PQR, PQ = 8.4 cm, PR = 11.2 cm and angle QPR = 52°. (a) Work out the length of QR. (b) Work out the area of triangle PQR. Give your answers to 3 s.f.", marks: 5,
      points: ["(a) QR² = 8.4² + 11.2² − 2 × 8.4 × 11.2 × cos 52°", "(a) QR² = 80.16…", "(a) QR = 8.95 cm", "(b) 0.5 × 8.4 × 11.2 × sin 52°", "(b) 37.1 cm²"],
      model: "(a) QR² = 70.56 + 125.44 − 188.16 cos 52° = 80.16…, so QR = 8.95 cm. (b) Area = 0.5 × 8.4 × 11.2 × sin 52° = 37.1 cm²." },
    { q: "A ship sails 12 km on a bearing of 040° and then 8 km on a bearing of 130°. How far is it from its start?", marks: 3,
      points: ["The angle between the two legs is 90°", "√(12² + 8²)", "14.4 km"],
      model: "130 − 40 = 90, so the turn makes a right angle between the legs. Distance = √(144 + 64) = √208 = 14.4 km." }
  ],
  words: [
    { w: "sine", syl: "sine", say: "sign", def: "sin – a trig ratio. The sine rule links sides and opposite angles." },
    { w: "cosine", syl: "co-sine", say: "co-sign", def: "cos – a trig ratio. The cosine rule finds a side or an angle." },
    { w: "opposite", syl: "op-po-site", def: "Across from. Side a is opposite angle A." },
    { w: "included", syl: "in-clud-ed", def: "The included angle is the one between two sides." }
  ]
});

/* ================================================================ 4.8 3D trigonometry */
secs.push({
  id: "trig3d", code: "4.8", group: "Geometry and trigonometry", icon: "🧊", title: "Trigonometry in 3D, elevation and depression",
  notes: [
    { h: "Pythagoras in 3D",
      diagram: "n_3d", caption: "The longest diagonal of a cuboid goes from one corner to the opposite corner.",
      eq: ["d² = l² + w² + h²", "8 × 6 × 5 cuboid: d = √(64 + 36 + 25) = √125 = 11.2 cm"],
      tip: "Or do it in two steps: the diagonal of the base first, then use it with the height." },
    { h: "The angle between a line and a plane",
      p: ["Drop a line straight down from the end of the line to the plane. That makes a **right-angled triangle**. The angle is at the bottom."],
      eq: ["Base diagonal = √(8² + 6²) = 10", "tan θ = {5/10} → θ = 26.6°"],
      tip: "Sketch the right-angled triangle on its own, flat, before doing any trig." },
    { h: "Angles of elevation and depression",
      list: ["**Elevation**: looking **up** from the horizontal", "**Depression**: looking **down** from the horizontal"],
      eq: ["From 40 m away, the angle of elevation of the top of a tower is 32°.", "height = 40 × tan 32° = 25.0 m"],
      tip: "The angle of depression from A to B equals the angle of elevation from B to A (alternate angles)." }
  ],
  practice: [
    { title: "Longest diagonal of a cuboid", gen() {
      const l = ri(3, 15), w = ri(2, 12), h = ri(2, 12), d = Math.sqrt(l * l + w * w + h * h);
      return { q: `A cuboid is ${l} cm long, ${w} cm wide and ${h} cm high. Find the length of its **longest diagonal**. Give your answer to 3 s.f.`, a: d, tol: 0.006, rel: true, unit: 'cm', show: s3(d),
        svg: D.cuboid({ l: l + ' cm', w: w + ' cm', h: h + ' cm', diag: 1 }),
        steps: ['d² = l² + w² + h²', `d² = ${l * l} + ${w * w} + ${h * h} = ${l * l + w * w + h * h}`, `d = √${l * l + w * w + h * h} = **${s3(d)} cm**`] };
    } },
    { title: "Angle between a line and a plane", gen() {
      const l = ri(4, 15), w = ri(3, 12), h = ri(2, 12), base = Math.sqrt(l * l + w * w), th = dg(Math.atan(h / base));
      return { q: `A cuboid is ${l} cm long, ${w} cm wide and ${h} cm high. Find the angle **θ** between the longest diagonal and the base. Give your answer to 1 d.p.`, a: r(th, 1), tol: 0.11, unit: '°', show: d1(th),
        svg: D.cuboid({ l: l + ' cm', w: w + ' cm', h: h + ' cm', diag: 1, ang: 'θ' }),
        steps: [`Diagonal of the base: √(${l}² + ${w}²) = ${n(base, 3)} cm`, `tan θ = {opposite/adjacent} = {${h}/${n(base, 3)}}`, `θ = tan⁻¹(${n(h / base, 4)}) = **${d1(th)}°**`] };
    } },
    { title: "Elevation and depression", gen() {
      const t = ri(1, 3), A = ri(15, 70), d = ri(15, 120);
      if (t === 1) { const h = d * Math.tan(rad(A));
        return { q: `Sam stands ${d} m from the foot of a tower. The angle of elevation of the top is ${A}°. How tall is the tower? Give your answer to 3 s.f.`, a: h, tol: 0.006, rel: true, unit: 'm', show: s3(h),
          svg: D.rt({ base: 4, height: 4 * Math.tan(rad(A)) > 6 ? 6 : 4 * Math.tan(rad(A)), lb: d + ' m', lh: 'h', ang: A + '°', flip: true }),
          steps: ['tan(angle) = {opposite/adjacent}', `h = ${d} × tan ${A}°`, `h = **${s3(h)} m**`] }; }
      if (t === 2) { const h = ri(20, 150), x = h / Math.tan(rad(A));
        return { q: `From the top of a cliff ${h} m high, the angle of depression of a boat is ${A}°. How far is the boat from the foot of the cliff? Give your answer to 3 s.f.`, a: x, tol: 0.006, rel: true, unit: 'm', show: s3(x),
          steps: [`The angle of elevation from the boat to the top is also ${A}° (alternate angles).`, `tan ${A}° = {${h}/x}`, `x = ${h} ÷ tan ${A}° = **${s3(x)} m**`] }; }
      const h = ri(10, 80), ang = dg(Math.atan(h / d));
      return { q: `A kite is ${h} m above the ground. Its string is pegged ${d} m away horizontally from the point straight below it. Find the angle of elevation of the kite from the peg, to 1 d.p.`, a: r(ang, 1), tol: 0.11, unit: '°', show: d1(ang),
        steps: [`tan θ = {${h}/${d}}`, `θ = tan⁻¹(${n(h / d, 4)}) = **${d1(ang)}°**`] };
    } }
  ],
  cards: [
    { q: "Longest diagonal of a cuboid?", a: "√(l² + w² + h²)" },
    { q: "What is an angle of elevation?", a: "The angle looking up from the horizontal." },
    { q: "What is an angle of depression?", a: "The angle looking down from the horizontal." },
    { q: "Angle between a line and a plane – how?", a: "Make a right-angled triangle with the line, its shadow on the plane and a vertical line." },
    { q: "Longest diagonal of a 2 × 3 × 6 cuboid?", a: "√(4 + 9 + 36) = √49 = 7" }
  ],
  quiz: [
    { q: "The diagonal of a 3 × 4 rectangle base is…", options: ["5", "7", "12", "25"], answer: 0, explain: "√(9 + 16) = 5." },
    { q: "Angle of depression from a lighthouse to a boat is 20°. Angle of elevation from the boat to the lighthouse top is…", options: ["20°", "70°", "160°", "110°"], answer: 0, explain: "They are alternate angles, so equal." },
    { q: "A cube has side 10 cm. Its longest diagonal is…", options: ["17.3 cm", "14.1 cm", "30 cm", "20 cm"], answer: 0, explain: "√300 = 17.3." },
    { type: "tf", q: "In 3D problems you should find a right-angled triangle and use 2D trig.", answer: true, explain: "Every 3D trig question comes down to a flat right-angled triangle." }
  ],
  exam: [
    { q: "ABCDEFGH is a cuboid. AB = 12 cm, BC = 5 cm and CG = 7 cm. Find the angle between the diagonal AG and the base ABCD.", marks: 4,
      points: ["AC = √(12² + 5²) = 13", "Uses the right-angled triangle ACG", "tan θ = {7/13}", "θ = 28.3°"],
      model: "AC = √(144 + 25) = 13 cm. In triangle ACG, tan θ = {7/13}, so θ = tan⁻¹(0.538…) = 28.3°." }
  ],
  words: [
    { w: "elevation", syl: "el-e-va-tion", def: "Looking up from the horizontal." },
    { w: "depression", syl: "de-pres-sion", def: "Looking down from the horizontal." },
    { w: "diagonal", syl: "di-ag-o-nal", def: "A line joining two corners that are not next to each other." },
    { w: "horizontal", syl: "hor-i-zon-tal", def: "Flat, like the horizon." }
  ]
});

/* ================================================================ 4.9 Arcs and sectors */
const NICE = [30, 40, 45, 60, 72, 80, 90, 120, 135, 150, 210, 240, 270, 300];
secs.push({
  id: "sectors", code: "4.9", group: "Mensuration", icon: "🍕", title: "Arcs and sectors",
  notes: [
    { h: "Fractions of a circle",
      diagram: "n_sector", caption: "A sector is a slice of a circle with angle θ at the centre.",
      eq: ["Arc length = {θ/360} × 2πr", "Sector area = {θ/360} × πr²"],
      tip: "{θ/360} is the fraction of the whole circle." },
    { h: "Examples",
      eq: ["r = 6 cm, θ = 60°: arc = {60/360} × 2π × 6 = 2π = 6.28 cm", "area = {60/360} × π × 36 = 6π = 18.8 cm²", "Perimeter of the sector = arc + 2r = 6.28 + 12 = 18.3 cm"],
      tip: "The **perimeter** of a sector includes the two radii as well as the arc." },
    { h: "Working backwards",
      eq: ["A sector has radius 10 cm and arc length 12 cm.", "{θ/360} × 2π × 10 = 12 → θ = {12×360/20π} = 68.8°"],
      tip: "'Give your answer in terms of π' means leave π in, like 6π." }
  ],
  practice: [
    { title: "Arc length", gen() {
      const th = pick(NICE), rr = ri(3, 20), L = th / 360 * 2 * Math.PI * rr;
      return { q: `A sector has radius ${rr} cm and angle ${th}°. Find the **arc length**. Give your answer to 3 s.f.`, a: L, tol: 0.006, rel: true, unit: 'cm', show: s3(L), svg: D.sector({ angle: th, r: rr + ' cm', ang: th + '°' }),
        steps: ['Arc length = {θ/360} × 2πr', `= {${th}/360} × 2 × π × ${rr}`, `= **${s3(L)} cm**`] };
    } },
    { title: "Sector area", gen() {
      const th = pick(NICE), rr = ri(3, 20), A = th / 360 * Math.PI * rr * rr;
      return { q: `A sector has radius ${rr} cm and angle ${th}°. Find its **area**. Give your answer to 3 s.f.`, a: A, tol: 0.006, rel: true, unit: 'cm²', show: s3(A), svg: D.sector({ angle: th, r: rr + ' cm', ang: th + '°' }),
        steps: ['Sector area = {θ/360} × πr²', `= {${th}/360} × π × ${rr}²`, `= **${s3(A)} cm²**`] };
    } },
    { title: "In terms of π", gen() {
      const th = pick([30, 45, 60, 90, 120, 135, 150, 240, 270, 300]), rr = ri(2, 12), area = Math.random() < 0.5;
      const [p, q] = area ? simp(th * rr * rr, 360) : simp(th * 2 * rr, 360), coef = q === 1 ? (p === 1 ? '' : p) : `{${p}/${q}}`;
      return { type: 'expr', vars: [], q: `A sector has radius ${rr} cm and angle ${th}°. Find its **${area ? 'area' : 'arc length'}**. Give your answer **in terms of π**.`, a: `${p / q}π`, keys: ['π', '/'], unit: area ? 'cm²' : 'cm', show: `${coef}π`,
        steps: [area ? `{${th}/360} × π × ${rr * rr}` : `{${th}/360} × 2π × ${rr}`, `= {${area ? th * rr * rr : th * 2 * rr}/360}π`, `= **${coef}π**`] };
    } },
    { title: "Perimeter of a sector", gen() {
      const th = pick(NICE), rr = ri(3, 20), L = th / 360 * 2 * Math.PI * rr, P = L + 2 * rr;
      return { q: `A sector has radius ${rr} cm and angle ${th}°. Find its **perimeter**. Give your answer to 3 s.f.`, a: P, tol: 0.006, rel: true, unit: 'cm', show: s3(P), svg: D.sector({ angle: th, r: rr + ' cm', ang: th + '°' }),
        hint: 'The perimeter is the arc plus the two straight edges (radii).',
        steps: [`Arc = {${th}/360} × 2π × ${rr} = ${n(L, 3)} cm`, `Perimeter = arc + 2 radii = ${n(L, 3)} + ${2 * rr}`, `= **${s3(P)} cm**`] };
    } },
    { title: "Find the angle", gen() {
      const th = ri(20, 300), rr = ri(4, 15), area = Math.random() < 0.5, v = r(area ? th / 360 * Math.PI * rr * rr : th / 360 * 2 * Math.PI * rr, 1);
      const ans = area ? v * 360 / (Math.PI * rr * rr) : v * 360 / (2 * Math.PI * rr);
      return { q: `A sector has radius ${rr} cm and ${area ? 'area ' + n(v, 1) + ' cm²' : 'arc length ' + n(v, 1) + ' cm'}. Find the angle of the sector, to the nearest degree.`, a: Math.round(ans), tol: 0.51, unit: '°',
        steps: [area ? `{θ/360} × π × ${rr}² = ${n(v, 1)}` : `{θ/360} × 2π × ${rr} = ${n(v, 1)}`, `θ = ${n(v, 1)} × 360 ÷ ${area ? `(π × ${rr * rr})` : `(2π × ${rr})`}`, `θ = ${n(ans, 2)} ≈ **${Math.round(ans)}°**`] };
    } }
  ],
  cards: [
    { q: "Arc length formula?", a: "{θ/360} × 2πr" },
    { q: "Sector area formula?", a: "{θ/360} × πr²" },
    { q: "Perimeter of a sector?", a: "Arc length + 2 × radius" },
    { q: "Area of a quarter circle with r = 4, in terms of π?", a: "{1/4} × π × 16 = 4π" },
    { q: "What is a sector?", a: "A 'pizza slice' of a circle, between two radii." },
    { q: "What is an arc?", a: "Part of the circumference." }
  ],
  quiz: [
    { q: "Arc length of a semicircle with radius 5 cm, in terms of π?", options: ["5π cm", "10π cm", "25π cm", "2.5π cm"], answer: 0, explain: "{180/360} × 2π × 5 = 5π." },
    { q: "Sector: r = 6 cm, θ = 90°. Area in terms of π?", options: ["9π cm²", "36π cm²", "3π cm²", "18π cm²"], answer: 0, explain: "{1/4} × 36π = 9π." },
    { q: "A sector has angle 120°. What fraction of the circle is it?", options: ["{1/3}", "{1/4}", "{1/6}", "{2/3}"], answer: 0, explain: "{120/360} = {1/3}." },
    { type: "tf", q: "The perimeter of a sector is just its arc length.", answer: false, explain: "Add the two radii too." }
  ],
  exam: [
    { q: "OAB is a sector of a circle, centre O, radius 9 cm. Angle AOB = 70°. Work out the perimeter of the sector. Give your answer to 3 s.f.", marks: 3,
      points: ["Arc = {70/360} × 2π × 9", "= 11.0 cm", "Perimeter = 11.0 + 18 = 29.0 cm"],
      model: "Arc AB = {70/360} × 2 × π × 9 = 10.99 cm. Perimeter = 10.99 + 9 + 9 = 29.0 cm." },
    { q: "A sector has area 20π cm² and radius 10 cm. Find the angle of the sector.", marks: 2,
      points: ["{θ/360} × 100π = 20π", "θ = 72°"],
      model: "{θ/360} × π × 100 = 20π, so {θ/360} = {20/100} = {1/5} and θ = 72°." }
  ],
  words: [
    { w: "sector", syl: "sec-tor", def: "A slice of a circle between two radii." },
    { w: "arc", syl: "arc", def: "Part of the circumference of a circle." },
    { w: "radius", syl: "ra-di-us", def: "The distance from the centre to the edge." },
    { w: "perimeter", syl: "pe-rim-e-ter", def: "The distance all the way round." }
  ]
});

/* ================================================================ 4.10 Spheres, cones and pyramids */
secs.push({
  id: "solids", code: "4.10", group: "Mensuration", icon: "🍦", title: "Spheres, cones and pyramids",
  notes: [
    { h: "The formulas (given on the formula sheet)",
      table: { head: ["Shape", "Volume", "Surface area"], rows: [["Sphere", "{4/3}πr³", "4πr²"], ["Cone", "{1/3}πr²h", "curved: πrl"], ["Pyramid", "{1/3} × base area × h", "add up the faces"]] },
      tip: "l is the **slant height** of a cone. h is the **vertical** height. Pythagoras links them: l² = r² + h²." },
    { h: "Cones",
      diagram: "n_cone", caption: "r = radius, h = vertical height, l = slant height.",
      eq: ["r = 3, h = 4 → l = √(9 + 16) = 5", "Volume = {1/3} × π × 9 × 4 = 12π", "Total surface = πrl + πr² = 15π + 9π = 24π"],
      tip: "Total surface area of a cone = curved part + the circle base." },
    { h: "Hemispheres",
      eq: ["Volume = {1/2} × {4/3}πr³ = {2/3}πr³", "Curved surface = 2πr²", "Total surface (with the flat circle) = 2πr² + πr² = 3πr²"] },
    { h: "Compound shapes",
      p: ["Split the shape into parts you know (e.g. a cone on top of a cylinder, a hemisphere on a cone). Add the volumes."],
      tip: "For surface area, only count the outside faces – not where two parts join." }
  ],
  practice: [
    { title: "Sphere", gen() {
      const rr = ri(2, 15), vol = Math.random() < 0.5, half = Math.random() < 0.3, V = (half ? 0.5 : 1) * 4 / 3 * Math.PI * rr ** 3, A = half ? 3 * Math.PI * rr * rr : 4 * Math.PI * rr * rr, ans = vol ? V : A;
      return { q: `A ${half ? 'solid hemisphere' : 'sphere'} has radius ${rr} cm. Find its **${vol ? 'volume' : half ? 'total surface area' : 'surface area'}**. Give your answer to 3 s.f.`, a: ans, tol: 0.006, rel: true, unit: vol ? 'cm³' : 'cm²', show: s3(ans), svg: D.sphere({ r: rr + ' cm', half }),
        steps: vol ? [`${half ? 'Half of ' : ''}{4/3}πr³`, `= ${half ? '0.5 × ' : ''}{4/3} × π × ${rr}³`, `= **${s3(ans)} cm³**`] : (half ? ['Curved part 2πr² + flat circle πr² = 3πr²', `= 3 × π × ${rr}²`, `= **${s3(ans)} cm²**`] : ['4πr²', `= 4 × π × ${rr}²`, `= **${s3(ans)} cm²**`]) };
    } },
    { title: "Cone", gen() {
      const tr = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 5, 13], [4, 3, 5], [8, 6, 10]]), [rr, h, l] = tr, t = ri(1, 3);
      if (t === 1) { const V = Math.PI * rr * rr * h / 3;
        return { q: `A cone has radius ${rr} cm and vertical height ${h} cm. Find its **volume**. Give your answer to 3 s.f.`, a: V, tol: 0.006, rel: true, unit: 'cm³', show: s3(V), svg: D.cone({ r: rr + ' cm', h: h + ' cm' }),
          steps: ['V = {1/3}πr²h', `= {1/3} × π × ${rr}² × ${h}`, `= **${s3(V)} cm³**`] }; }
      if (t === 2) { const C = Math.PI * rr * l;
        return { q: `A cone has radius ${rr} cm and vertical height ${h} cm. Find its **curved surface area**. Give your answer to 3 s.f.`, a: C, tol: 0.006, rel: true, unit: 'cm²', show: s3(C), svg: D.cone({ r: rr + ' cm', h: h + ' cm', l: 'l' }),
          hint: 'You need the slant height l first. Use Pythagoras.',
          steps: [`Slant height: l = √(${rr}² + ${h}²) = ${l} cm`, 'Curved surface = πrl', `= π × ${rr} × ${l} = **${s3(C)} cm²**`] }; }
      const T2 = Math.PI * rr * l + Math.PI * rr * rr;
      return { type: 'expr', vars: [], q: `A solid cone has radius ${rr} cm and slant height ${l} cm. Find its **total surface area**, in terms of π.`, a: `${rr * l + rr * rr}π`, keys: ['π'], unit: 'cm²', show: `${rr * l + rr * rr}π`, svg: D.cone({ r: rr + ' cm', l: l + ' cm' }),
        steps: [`Curved part: πrl = π × ${rr} × ${l} = ${rr * l}π`, `Base: πr² = ${rr * rr}π`, `Total: **${rr * l + rr * rr}π cm²**`] };
    } },
    { title: "Pyramid", gen() {
      const a = ri(3, 12), c = ri(3, 12), h = ri(4, 20), sq = Math.random() < 0.5, base = sq ? a * a : a * c, V = base * h / 3;
      return { q: `A pyramid has a ${sq ? `square base of side ${a} cm` : `rectangular base ${a} cm by ${c} cm`} and a vertical height of ${h} cm. Find its **volume**. If it is not a whole number, give it to 1 decimal place.`, a: V, tol: 0.051, unit: 'cm³', show: n(r(V, 1)),
        steps: [`Base area = ${sq ? `${a} × ${a}` : `${a} × ${c}`} = ${base} cm²`, 'V = {1/3} × base area × height', `= {1/3} × ${base} × ${h} = **${n(r(V, 1))} cm³**`] };
    } },
    { title: "In terms of π", gen() {
      const rr = pick([3, 6, 9, 3, 6]), kind = pick(['sphere', 'hemisphere', 'cone']), h = ri(2, 10);
      const coef = kind === 'sphere' ? 4 * rr ** 3 / 3 : kind === 'hemisphere' ? 2 * rr ** 3 / 3 : rr * rr * h / 3;
      if (coef % 1) return null;
      return { type: 'expr', vars: [], q: `Find the volume of a ${kind} with radius ${rr} cm${kind === 'cone' ? ` and vertical height ${h} cm` : ''}. Give your answer **in terms of π**.`, a: `${coef}π`, keys: ['π'], unit: 'cm³', show: `${n(coef)}π`,
        steps: [kind === 'sphere' ? `{4/3} × π × ${rr}³ = {4/3} × ${rr ** 3}π` : kind === 'hemisphere' ? `{2/3} × π × ${rr}³ = {2/3} × ${rr ** 3}π` : `{1/3} × π × ${rr}² × ${h} = {1/3} × ${rr * rr * h}π`, `= **${n(coef)}π cm³**`] };
    } }
  ],
  cards: [
    { q: "Volume of a sphere?", a: "{4/3}πr³" },
    { q: "Surface area of a sphere?", a: "4πr²" },
    { q: "Volume of a cone?", a: "{1/3}πr²h" },
    { q: "Curved surface area of a cone?", a: "πrl (l = slant height)" },
    { q: "Volume of a pyramid?", a: "{1/3} × base area × height" },
    { q: "How do you find a cone's slant height?", a: "Pythagoras: l² = r² + h²" },
    { q: "Total surface area of a solid hemisphere?", a: "3πr²" }
  ],
  quiz: [
    { q: "Volume of a sphere with radius 3 cm, in terms of π?", options: ["36π cm³", "12π cm³", "27π cm³", "108π cm³"], answer: 0, explain: "{4/3} × 27π = 36π." },
    { q: "A cone has r = 6 and h = 8. Its slant height is…", options: ["10", "14", "48", "√28"], answer: 0, explain: "√(36 + 64) = 10." },
    { q: "Surface area of a sphere with radius 5 cm, in terms of π?", options: ["100π cm²", "25π cm²", "20π cm²", "500π cm²"], answer: 0, explain: "4 × 25π = 100π." },
    { q: "A pyramid and a prism have the same base and height. The pyramid's volume is…", options: ["{1/3} of the prism's", "the same", "half", "3 times"], answer: 0, explain: "A pyramid is {1/3} × base × height." },
    { type: "tf", q: "The l in πrl is the vertical height of the cone.", answer: false, explain: "l is the slant height, along the sloping side." }
  ],
  exam: [
    { q: "A toy is a cone on top of a hemisphere. Both have radius 4 cm. The cone has vertical height 9 cm. Work out the total volume, to 3 s.f.", marks: 4,
      points: ["Cone {1/3} × π × 16 × 9 = 48π", "Hemisphere {2/3} × π × 64 = {128/3}π", "Adds: 90.67π", "285 cm³"],
      model: "Cone = 48π. Hemisphere = {128/3}π = 42.67π. Total = 90.67π = 285 cm³ (3 s.f.)." },
    { q: "A solid sphere of radius 6 cm is melted down and made into a cone with radius 6 cm. Find the height of the cone.", marks: 3,
      points: ["Sphere volume {4/3}π × 216 = 288π", "{1/3}π × 36 × h = 288π", "h = 24 cm"],
      model: "Sphere: {4/3}π × 216 = 288π. Cone: 12πh = 288π, so h = 24 cm." }
  ],
  words: [
    { w: "sphere", syl: "sphere", say: "sfeer", def: "A perfectly round ball shape." },
    { w: "hemisphere", syl: "hem-i-sphere", say: "hem-i-sfeer", def: "Half a sphere." },
    { w: "pyramid", syl: "pyr-a-mid", def: "A solid with a flat base and sloping triangle sides that meet at a point." },
    { w: "vertical", syl: "ver-ti-cal", def: "Straight up and down." }
  ]
});

/* ================================================================ 4.11 Similar shapes */
secs.push({
  id: "similar", code: "4.11", group: "Mensuration", icon: "🪆", title: "Similar shapes: area and volume",
  notes: [
    { h: "Similar shapes",
      p: ["Shapes are **similar** if one is an enlargement of the other. All the lengths are multiplied by the same **scale factor**, k."],
      eq: ["k = {new length/old length}"] },
    { h: "Area and volume factors",
      table: { head: ["", "Scale factor"], rows: [["Length", "k"], ["Area", "k²"], ["Volume", "k³"]] },
      eq: ["Lengths double (k = 2): areas × 4, volumes × 8", "Lengths × 3: areas × 9, volumes × 27"],
      tip: "Surface area, the amount of paint, the area of a label → use k². Volume, capacity, mass (same material) → use k³." },
    { h: "Working backwards",
      eq: ["Areas are 20 cm² and 45 cm² → area factor {45/20} = {9/4}", "length factor = √{9/4} = {3/2}", "volume factor = ({3/2})³ = {27/8}"],
      tip: "Always get back to the **length** scale factor first." }
  ],
  practice: [
    { title: "Area of a similar shape", gen() {
      const s1 = ri(2, 12), k = pick([1.5, 2, 2.5, 3, 4, 0.5]), s2 = s1 * k, A1 = ri(5, 60), A2 = A1 * k * k;
      return { q: `Shapes P and Q are similar. A side of P is ${n(s1)} cm and the matching side of Q is ${n(s2)} cm. P has an area of ${A1} cm². Find the **area of Q**.`, a: r(A2, 4), unit: 'cm²',
        steps: [`Length scale factor k = {${n(s2)}/${n(s1)}} = ${n(k)}`, `Area scale factor k² = ${n(k * k)}`, `${A1} × ${n(k * k)} = **${n(A2)} cm²**`] };
    } },
    { title: "Volume of a similar solid", gen() {
      const h1 = ri(4, 15), k = pick([1.5, 2, 3, 0.5, 2.5]), h2 = h1 * k, V1 = ri(10, 400), V2 = V1 * k ** 3;
      return { q: `Two similar bottles have heights ${n(h1)} cm and ${n(h2)} cm. The first holds ${V1} ml. How much does the second hold?`, a: r(V2, 4), unit: 'ml',
        steps: [`Length scale factor k = {${n(h2)}/${n(h1)}} = ${n(k)}`, `Volume scale factor k³ = ${n(k ** 3)}`, `${V1} × ${n(k ** 3)} = **${n(V2)} ml**`] };
    } },
    { title: "From area to volume", gen() {
      const [p, q] = pick([[2, 3], [3, 4], [4, 5], [3, 5], [2, 5], [1, 2], [1, 3], [5, 6]]), m = ri(1, 4), A1 = p * p * m, A2 = q * q * m, V1 = p ** 3 * ri(1, 6), V2 = V1 * (q / p) ** 3;
      return { q: `Two solids are similar. Their surface areas are ${A1} cm² and ${A2} cm². The smaller has volume ${V1} cm³. Find the **volume of the larger**.`, a: r(V2, 4), unit: 'cm³',
        hint: 'Square root the area factor to get the length factor. Then cube it.',
        steps: [m > 1 ? `Area factor = {${A2}/${A1}} = {${q * q}/${p * p}}` : `Area factor = {${A2}/${A1}}`, `Length factor = √ → {${q}/${p}}`, `Volume factor = ({${q}/${p}})³ = {${q ** 3}/${p ** 3}}`, `${V1} × {${q ** 3}/${p ** 3}} = **${n(V2)} cm³**`] };
    } },
    { title: "Find a length from volumes", gen() {
      const k = pick([2, 3, 1.5, 0.5, 4]), L1 = ri(3, 20), V1 = ri(5, 100), V2 = V1 * k ** 3;
      return { q: `Two similar cones have volumes ${n(V1)} cm³ and ${n(V2)} cm³. The first is ${L1} cm tall. How tall is the second?`, a: L1 * k, unit: 'cm',
        steps: [`Volume factor = {${n(V2)}/${n(V1)}} = ${n(k ** 3)}`, `Length factor = ∛${n(k ** 3)} = ${n(k)}`, `${L1} × ${n(k)} = **${n(L1 * k)} cm**`] };
    } }
  ],
  cards: [
    { q: "Lengths × k. Areas × ?", a: "k²" },
    { q: "Lengths × k. Volumes × ?", a: "k³" },
    { q: "Lengths are tripled. What happens to the volume?", a: "× 27" },
    { q: "Area factor is 16. Length factor?", a: "4 (√16)" },
    { q: "Volume factor is 8. Length factor?", a: "2 (∛8)" },
    { q: "Does mass use k² or k³?", a: "k³ – mass goes with volume (same material)." }
  ],
  quiz: [
    { q: "Two similar boxes: lengths in ratio 1 : 3. Volumes in ratio…", options: ["1 : 27", "1 : 9", "1 : 3", "1 : 6"], answer: 0, explain: "3³ = 27." },
    { q: "A photo is enlarged with lengths × 2. It needs ___ times as much paper.", options: ["4", "2", "8", "6"], answer: 0, explain: "Area × 2² = 4." },
    { q: "Similar jugs have volumes 250 ml and 2000 ml. Length scale factor?", options: ["2", "8", "4", "√8"], answer: 0, explain: "2000 ÷ 250 = 8, ∛8 = 2." },
    { type: "tf", q: "If two cylinders have the same height they must be similar.", answer: false, explain: "All lengths, including the radius, must be in the same ratio." }
  ],
  exam: [
    { q: "Two similar solids have surface areas 48 cm² and 108 cm². The volume of the smaller solid is 80 cm³. Work out the volume of the larger solid.", marks: 3,
      points: ["Area factor {108/48} = 2.25", "Length factor 1.5", "Volume 80 × 1.5³ = 270 cm³"],
      model: "Area factor = {108/48} = 2.25. Length factor = √2.25 = 1.5. Volume factor = 1.5³ = 3.375. 80 × 3.375 = 270 cm³." }
  ],
  words: [
    { w: "similar", syl: "sim-i-lar", def: "The same shape, but a different size." },
    { w: "enlargement", syl: "en-large-ment", def: "Making a shape bigger (or smaller) by a scale factor." },
    { w: "capacity", syl: "ca-pac-i-ty", def: "How much a container holds." }
  ]
});

/* ================================================================ 5.1 Vectors */
const V = (x, y) => `[[${n(x)};${n(y)}]]`;
secs.push({
  id: "vectors", code: "5.1", group: "Vectors", icon: "➡️", title: "Vectors",
  notes: [
    { h: "What a vector is",
      p: ["A **vector** has a size **and** a direction. It can be written as a **column vector**, a bold letter, or with an arrow."],
      eq: ["[[3;−2]] means 3 right and 2 down", "a, or AB with an arrow over it, means the journey from A to B"],
      tip: "In handwriting, underline the letter: a̲. Bold is used in print." },
    { h: "Adding, subtracting and multiplying",
      diagram: "n_vectors", caption: "Going along a then b ends at the same place as going along a + b (the resultant).",
      eq: ["[[2;5]] + [[3;−1]] = [[5;4]]", "3[[2;−1]] = [[6;−3]]", "−a is the same length as a, but the opposite way"],
      tip: "2a is parallel to a and twice as long." },
    { h: "Magnitude",
      eq: ["|[[x;y]]| = √(x² + y²)", "|[[3;−4]]| = √(9 + 16) = 5"],
      tip: "The **magnitude** is the length of the vector. It's just Pythagoras." },
    { h: "Vector geometry",
      p: ["To find a vector from P to Q, find **any route** from P to Q along known vectors. Going backwards along a vector changes its sign."],
      eq: ["OA = a, OB = b", "AB = AO + OB = −a + b = b − a", "M is the midpoint of AB: OM = a + {1/2}(b − a) = {1/2}a + {1/2}b"],
      tip: "To show lines are **parallel**, show one vector is a multiple of the other. If they also share a point, the points are on a straight line." }
  ],
  practice: [
    { title: "Add and multiply column vectors", gen() {
      const a = [rnz(-6, 7), rnz(-6, 7)], c = [rnz(-6, 7), rnz(-6, 7)], p = rnz(-3, 4), q = rnz(-3, 4);
      const R = [p * a[0] + q * c[0], p * a[1] + q * c[1]], ex = `${p === 1 ? '' : p === -1 ? '−' : n(p)}**a** ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}**b**`;
      return { type: 'point', q: `**a** = ${V(...a)} and **b** = ${V(...c)}. Work out **${ex.replace(/\*\*/g, '')}** as a column vector. Type the top number, a comma, then the bottom number.`, say: `a is the column vector ${a[0]}, ${a[1]}. b is ${c[0]}, ${c[1]}. Work out ${ex.replace(/\*\*/g, '')}.`, a: R, keys: [','], show: V(...R),
        steps: [`${cf(p)}**a** = ${V(p * a[0], p * a[1])}`, `${cf(q)}**b** = ${V(q * c[0], q * c[1])}`, `Add the tops and the bottoms: **${V(...R)}**`] };
    } },
    { title: "Magnitude of a vector", gen() {
      const tr = Math.random() < 0.4 ? pick([[3, 4], [5, 12], [6, 8], [8, 15], [7, 24], [9, 12]]) : [ri(1, 9), ri(1, 9)], x = tr[0] * pick([1, -1]), y = tr[1] * pick([1, -1]), m = Math.hypot(x, y);
      return { q: `Find the magnitude of ${V(x, y)}. Give your answer to 3 s.f. if it is not a whole number.`, say: `Find the magnitude of the column vector ${x}, ${y}.`, a: m, tol: m % 1 ? 0.006 : 1e-9, rel: m % 1 ? true : false, show: m % 1 ? s3(m) : n(m),
        steps: ['Magnitude = √(x² + y²)', `= √(${b(x)}² + ${b(y)}²) = √${x * x + y * y}`, `= **${m % 1 ? s3(m) : n(m)}**`] };
    } },
    { title: "Vector between two points", gen() {
      const A = [ri(-6, 6), ri(-6, 6)], B = [ri(-6, 6), ri(-6, 6)];
      if (A[0] === B[0] && A[1] === B[1]) return null;
      return { type: 'point', q: `A is (${n(A[0])}, ${n(A[1])}) and B is (${n(B[0])}, ${n(B[1])}). Write **AB** as a column vector. Type the top number, a comma, then the bottom number.`, a: [B[0] - A[0], B[1] - A[1]], keys: [','], show: V(B[0] - A[0], B[1] - A[1]),
        steps: ['AB = B − A (end take away start)', `Top: ${n(B[0])} − ${b(A[0])} = ${n(B[0] - A[0])}. Bottom: ${n(B[1])} − ${b(A[1])} = ${n(B[1] - A[1])}`, `**${V(B[0] - A[0], B[1] - A[1])}**`] };
    } },
    { title: "Vector geometry", gen() {
      const [m, k] = pick([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), t = m + k;
      const ca = k / t, cb = m / t, fa = fr(k, t), fb = fr(m, t);
      const show = `${fa === '1' ? '' : fa}**a** + ${fb === '1' ? '' : fb}**b**`;
      const P = [4 * ca + 1 * cb, 0 * ca + 3 * cb];
      return { type: 'expr', vars: ['a', 'b'], q: `OA = **a** and OB = **b**. P is on AB so that AP : PB = ${m} : ${k}. Find **OP** in terms of **a** and **b**. Simplify your answer.`, a: `${ca}*a+${cb}*b`, keys: ['a', 'b', '/', '+', '(', ')'], show,
        svg: D.poly({ pts: [[0, 0], [4, 0], [1, 3]], verts: ['O', 'A', 'B'], lines: [{ from: [0, 0], to: P, dash: true }], dots: [{ at: P, label: 'P' }], aria: 'Triangle OAB with P on AB' }),
        steps: ['AB = AO + OB = −**a** + **b** = **b** − **a**', `AP = {${m}/${t}} of AB = {${m}/${t}}(**b** − **a**)`, `OP = OA + AP = **a** + {${m}/${t}}(**b** − **a**)`, `= ${show}`] };
    } }
  ],
  cards: [
    { q: "What is a vector?", a: "A quantity with size (magnitude) and direction." },
    { q: "[[2;3]] + [[4;−1]] = ?", a: "[[6;2]]" },
    { q: "Magnitude of [[6;8]]?", a: "√(36 + 64) = 10" },
    { q: "OA = a, OB = b. AB = ?", a: "b − a" },
    { q: "How do you show two vectors are parallel?", a: "Show one is a multiple of the other." },
    { q: "What does −a mean?", a: "Same length as a, opposite direction." },
    { q: "M is the midpoint of AB. OM = ?", a: "{1/2}a + {1/2}b (when OA = a, OB = b)" }
  ],
  quiz: [
    { q: "3[[2;−5]] =", options: ["[[6;−15]]", "[[5;−2]]", "[[6;−5]]", "[[2;−15]]"], answer: 0, explain: "Multiply both numbers by 3." },
    { q: "The magnitude of [[5;−12]] is…", options: ["13", "17", "7", "√7"], answer: 0, explain: "√(25 + 144) = √169 = 13." },
    { q: "OA = a and OB = b. BA =", options: ["a − b", "b − a", "a + b", "−a − b"], answer: 0, explain: "BA = BO + OA = −b + a." },
    { q: "Which vector is parallel to [[2;3]]?", options: ["[[−4;−6]]", "[[3;2]]", "[[2;−3]]", "[[4;9]]"], answer: 0, explain: "[[−4;−6]] = −2 × [[2;3]]." },
    { type: "tf", q: "2a and a are parallel.", answer: true, explain: "2a is a multiple of a – same direction, twice as long." }
  ],
  exam: [
    { q: "OAB is a triangle. OA = a and OB = b. M is the midpoint of OA and N is the midpoint of OB. (a) Find AB in terms of a and b. (b) Find MN in terms of a and b. (c) What does this tell you about MN and AB?", marks: 4,
      points: ["(a) b − a", "(b) MN = −{1/2}a + {1/2}b", "(b) = {1/2}(b − a)", "(c) MN is parallel to AB and half the length"],
      model: "(a) AB = −a + b = b − a. (b) MN = MO + ON = −{1/2}a + {1/2}b = {1/2}(b − a). (c) MN = {1/2}AB, so MN is parallel to AB and half as long." }
  ],
  words: [
    { w: "vector", syl: "vec-tor", def: "Something with size and direction, like a movement." },
    { w: "magnitude", syl: "mag-ni-tude", def: "The size (length) of a vector." },
    { w: "resultant", syl: "re-sult-ant", def: "The single vector that does the same as two or more vectors added." },
    { w: "parallel", syl: "par-al-lel", def: "Going in the same (or exactly opposite) direction." },
    { w: "collinear", syl: "col-lin-e-ar", def: "On the same straight line." }
  ]
});

})(window.SUBJECT.parts[1].sections);
