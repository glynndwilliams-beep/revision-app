/* Maths – the Year 9 (KS3) topics that fill the gaps in the National Curriculum:
   Quadratic graphs, Constructions and loci, Bearings and scale drawings, 3D shapes (nets, plans and elevations),
   plus Simple interest added to the percentages topic. Format: see ks3-1.js.
   Loaded after more-ks3.js, so the extra percentages exam questions go after the existing ones and saved marks keep their place.
   Each new topic is put in its place in the Year 9 list (see the bottom of this file). Written for this app. */
(function (secs) {
  const { ri, rnz, pick, shuffle, r, n, b } = MX;
  const D = window.SUBJECT.diagrams;
  const T = D._T;
  const P = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  const svg = (w, h, aria, s) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${s}</svg>`;
  const rad = d => d * Math.PI / 180;
  const p3 = v => String(Math.round(v)).padStart(3, '0');

  /* exam questions: [question, marks, [mark-scheme points], model answer, { extra fields e.g. diagram }]
     or { stem, table, parts: [{ p: "(a)", q, marks, points, model }] } for a question in parts */
  function EX(list) {
    const out = [];
    list.forEach(g => {
      if (Array.isArray(g)) return out.push(Object.assign({ q: g[0], marks: g[1], points: g[2], model: g[3] }, g[4] || {}));
      g.parts.forEach((x, k) => out.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined })));
    });
    return out;
  }

  /* ---------------------------------------------------------------- diagrams */
  // where two circles cross: centres c1, c2, radius r (same for both); returns both points
  const cross2 = (c1, c2, R) => {
    const dx = c2[0] - c1[0], dy = c2[1] - c1[1], d = Math.hypot(dx, dy), a = d / 2, h = Math.sqrt(R * R - a * a);
    const m = [c1[0] + dx / 2, c1[1] + dy / 2];
    return [[m[0] - h * dy / d, m[1] + h * dx / d], [m[0] + h * dy / d, m[1] - h * dx / d]];
  };
  const arc = (c, R, a1, a2) => { // angles in degrees, SVG direction (clockwise, 0 = east)
    const p = a => [c[0] + R * Math.cos(rad(a)), c[1] + R * Math.sin(rad(a))];
    return `<path d="M${P(p(a1))} A${R} ${R} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${P(p(a2))}" class="d-thin" style="color:var(--d3)"/>`;
  };

  D.n_perpbis = () => {
    const A = [120, 140], B = [300, 140], R = 125, [X1, X2] = cross2(A, B, R);
    let s = `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="d-line"/>`;
    s += arc(A, R, -52, 52) + arc(B, R, 128, 232);
    s += `<line x1="210" y1="${X2[1] - 18}" x2="210" y2="${X1[1] + 18}" class="d-line" style="color:var(--d1)"/>`;
    s += `<path d="M210 126 L224 126 L224 140" class="d-thin"/>`;
    s += [A, B].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="currentColor"/>`).join('');
    s += T(A[0] - 16, A[1], 'A', { b: 1 }) + T(B[0] + 16, B[1], 'B', { b: 1 }) + T(222, 156, 'M', { s: 15, b: 1 });
    return svg(420, 280, 'Perpendicular bisector of AB: arcs from A and B cross above and below the line, and the line through the crossings cuts AB in half at right angles', s);
  };

  D.n_angbis = () => {
    const V = [70, 210], L = 300, a2 = -50; // arms at 0° and 50° up (SVG angles)
    const e1 = [V[0] + L, V[1]], e2 = [V[0] + 250 * Math.cos(rad(a2)), V[1] + 250 * Math.sin(rad(a2))];
    const r1 = 110, P1 = [V[0] + r1, V[1]], P2 = [V[0] + r1 * Math.cos(rad(a2)), V[1] + r1 * Math.sin(rad(a2))];
    const [X1, X2] = cross2(P1, P2, 95), X = Math.hypot(X1[0] - V[0], X1[1] - V[1]) > Math.hypot(X2[0] - V[0], X2[1] - V[1]) ? X1 : X2;
    const u = [(X[0] - V[0]) / Math.hypot(X[0] - V[0], X[1] - V[1]), (X[1] - V[1]) / Math.hypot(X[0] - V[0], X[1] - V[1])];
    let s = `<line x1="${V[0]}" y1="${V[1]}" x2="${e1[0]}" y2="${e1[1]}" class="d-line"/><line x1="${V[0]}" y1="${V[1]}" x2="${e2[0]}" y2="${e2[1]}" class="d-line"/>`;
    s += arc(V, r1, a2 - 6, 6);
    const ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI;
    s += arc(P1, 95, ang(P1, X) - 14, ang(P1, X) + 14) + arc(P2, 95, ang(P2, X) - 14, ang(P2, X) + 14);
    s += `<line x1="${V[0]}" y1="${V[1]}" x2="${V[0] + u[0] * 300}" y2="${V[1] + u[1] * 300}" class="d-line" style="color:var(--d1)"/>`;
    s += [V, P1, P2].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="currentColor"/>`).join('');
    s += T(V[0] - 14, V[1] + 4, 'V', { b: 1 }) + T(P1[0] + 4, P1[1] + 18, 'P', { b: 1, s: 15 }) + T(P2[0] - 14, P2[1] - 6, 'Q', { b: 1, s: 15 });
    return svg(420, 240, 'Angle bisector: an arc from V crosses both arms at P and Q, arcs from P and Q cross, and the line from V through the crossing cuts the angle in half', s);
  };

  D.n_loci = () => {
    let s = `<circle cx="105" cy="105" r="72" class="d-dash d-p" fill-opacity=".45"/><circle cx="105" cy="105" r="4" fill="currentColor"/>` + T(105, 92, 'A', { b: 1, s: 16 });
    s += `<line x1="105" y1="105" x2="177" y2="105" class="d-thin"/>` + T(141, 118, '2 cm', { s: 13 });
    s += T(105, 200, 'Less than 2 cm from A', { s: 14 }) + T(105, 218, '(inside the circle)', { s: 13 });
    const x1 = 260, x2 = 350, y = 105, R = 40;
    s += `<path d="M${x1} ${y - R} L${x2} ${y - R} A${R} ${R} 0 0 1 ${x2} ${y + R} L${x1} ${y + R} A${R} ${R} 0 0 1 ${x1} ${y - R} Z" class="d-dash"/>`;
    s += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="d-line" style="color:var(--d1)"/>`;
    s += T(305, 200, 'Exactly 2 cm from a line', { s: 14 }) + T(305, 218, '(a running-track shape)', { s: 13 });
    return svg(420, 230, 'Two loci: points less than 2 cm from a point A make a shaded circle; points exactly 2 cm from a line segment make a running-track shape', s);
  };

  /* bearing diagram: o.ang = bearing of B from A; o.label for the angle; o.anti marks the angle the other way (anticlockwise from North);
     o.back = also draw a North line at B and mark the bearing of A from B with o.label2 */
  D.bearing = o => {
    const A = o.back ? [130, 180] : [200, 135], L = o.back ? 150 : 105, th = o.ang;
    const dir = t => [Math.sin(rad(t)), -Math.cos(rad(t))];
    const Bp = [A[0] + L * dir(th)[0], A[1] + L * dir(th)[1]];
    const north = (c, len) => `<line x1="${c[0]}" y1="${c[1]}" x2="${c[0]}" y2="${c[1] - len}" class="d-line" marker-end="url(#mah)"/>` + T(c[0], c[1] - len - 12, 'N', { b: 1, s: 15 });
    const mark = (c, from, to, lab, R) => { // clockwise from bearing 'from' to bearing 'to'
      const span = ((to - from) % 360 + 360) % 360, q = t => [c[0] + R * dir(t)[0], c[1] + R * dir(t)[1]], mid = from + span / 2;
      return `<path d="M${P(q(from))} A${R} ${R} 0 ${span > 180 ? 1 : 0} 1 ${P(q(to))}" class="d-thin" style="color:var(--d1)"/>` +
        (lab ? T(c[0] + (R + 26 + String(lab).length * 2) * dir(mid)[0], c[1] + (R + 22) * dir(mid)[1], lab, { b: 1, s: 15 }) : '');
    };
    let s = `<defs><marker id="mah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>`;
    s += north(A, 85) + `<line x1="${A[0]}" y1="${A[1]}" x2="${Bp[0]}" y2="${Bp[1]}" class="d-line"/>`;
    s += o.anti ? mark(A, th, 360, o.label, 30) : mark(A, 0, th, o.label, 30);
    if (o.back) { s += north(Bp, 70); s += mark(Bp, 0, (th + 180) % 360, o.label2, 26); }
    s += [A, Bp].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="currentColor"/>`).join('');
    const off = dir(th);
    s += T(A[0] - 14 * Math.sign(off[0] || 1), A[1] + 16, 'A', { b: 1 }) + (o.back ? T(Bp[0] - 18, Bp[1] - 14, 'B', { b: 1 }) : T(Bp[0] + 16 * Math.sign(off[0] || 1), Bp[1] + 14 * Math.sign(off[1] || 1), 'B', { b: 1 }));
    return svg(420, o.back ? 270 : 260, o.aria || 'Bearing diagram: a North line at A and the angle measured clockwise to the line from A to B', s);
  };
  D.n_bearing = () => D.bearing({ ang: 120, label: '120°', aria: 'The bearing of B from A is 120°: start facing North at A and turn clockwise 120°' });
  D.n_back = () => D.bearing({ ang: 70, label: '070°', back: true, label2: '250°', aria: 'Back bearing: B is on a bearing of 070° from A, so A is on a bearing of 250° from B' });

  D.n_net = () => {
    const sz = 52, x0 = 108, y0 = 18, cells = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
    const s = cells.map(([c, rw]) => `<rect x="${x0 + c * sz}" y="${y0 + rw * sz}" width="${sz}" height="${sz}" class="d-line d-soft"/>`).join('');
    return svg(420, 196, 'A net of a cube: six squares in a cross shape', s);
  };
  D.n_prism = () => D.triPrism({ b: '4 cm', h: '3 cm', l: '6 cm' });
  D.n_views = () => {
    const k = 18;
    let s = `<polygon points="20,174 ${20 + 4 * k},174 20,${174 - 3 * k}" class="d-line d-soft"/>`;
    s += `<rect x="130" y="${174 - 3 * k}" width="${6 * k}" height="${3 * k}" class="d-line d-soft"/>`;
    s += `<rect x="290" y="${174 - 6 * k}" width="${4 * k}" height="${6 * k}" class="d-line d-soft"/>`;
    s += T(56, 200, 'Front', { s: 14, b: 1 }) + T(184, 200, 'Side', { s: 14, b: 1 }) + T(326, 200, 'Plan', { s: 14, b: 1 });
    s += T(56, 220, 'elevation', { s: 13 }) + T(184, 220, 'elevation', { s: 13 }) + T(326, 220, '(from above)', { s: 13 });
    return svg(420, 232, 'The views of the prism: front elevation is a right-angled triangle 4 by 3, side elevation is a rectangle 6 by 3, plan is a rectangle 4 by 6', s);
  };
  const quad0 = x => x * x - 2 * x - 3;
  D.n_quad = () => D.grid({ x: [-3, 5], y: [-5, 6], curves: [{ f: quad0 }], lines: [{ x: 1, dash: true }],
    points: [{ x: -1, y: 0 }, { x: 3, y: 0 }, { x: 1, y: -4, label: '(1, −4)' }], aria: 'Graph of y = x² − 2x − 3: a U-shaped curve crossing the x-axis at −1 and 3, with its lowest point at (1, −4)' });
  D.n_quad2 = () => D.grid({ x: [-4, 4], y: [-2, 10], curves: [{ f: x => x * x, label: 'y = x²', at: [2.9, 9.4] }, { f: x => 9 - x * x, color: 'var(--d2)', label: 'y = 9 − x²', at: [-2.3, 6.4] }], aria: 'y = x² is U-shaped; y = 9 − x² is upside down, like a hill' });

/* ================================================================ Quadratic graphs (after straight-line graphs) */
const quadgraphs = {
  id: "quadgraphs", group: "Algebra", icon: "〰️", title: "Quadratic graphs",
  notes: [
    { h: "What is a quadratic?",
      p: ["A **quadratic** has an **x²** term and no higher power, like y = x² − 2x − 3.", "Its graph is a smooth curve called a **parabola**. When the x² is positive the curve is **U-shaped**. When it is −x², the curve is **upside down** (∩)."],
      diagram: "n_quad2" },
    { h: "Make a table of values",
      p: ["Put each x value into the equation to find y. Example: y = x² − 2x − 3"],
      table: { head: ["x", "−2", "−1", "0", "1", "2", "3", "4"], rows: [["y", "5", "0", "−3", "−4", "−3", "0", "5"]] },
      eq: ["x = −2: (−2)² − 2 × (−2) − 3 = 4 + 4 − 3 = 5"],
      tip: "Squaring a negative gives a **positive**: (−2)² = 4. On a calculator, type the brackets: (−2)²." },
    { h: "Plot it",
      list: ["Plot each point (x, y) carefully", "Join them with a **smooth curve** – freehand, not with a ruler", "The bottom should be **rounded**, not a sharp point", "The curve is **symmetrical** – use this to check your points"],
      diagram: "n_quad", caption: "y = x² − 2x − 3 crosses the x-axis at −1 and 3. Its lowest point is (1, −4), on the dashed line of symmetry x = 1." },
    { h: "Read the graph",
      list: ["**Roots**: where the curve crosses the **x-axis**. They solve x² − 2x − 3 = 0: x = −1 and x = 3", "**y-intercept**: where it crosses the y-axis – the number on the end (−3)", "**Turning point**: the lowest point of a U (or highest of a ∩): (1, −4)", "**Line of symmetry**: halfway between the roots: x = 1"],
      tip: "To solve x² − 2x − 3 = 5, find where the curve reaches **y = 5**: x = −2 and x = 4." },
    { h: "Know the shapes",
      list: ["**Straight line**: y = mx + c (like y = 2x + 1)", "**Quadratic**: U or ∩ shape (has x²)", "**Cubic**: S-shape (has x³)", "**Reciprocal**: y = {1/x}, two curves that never touch the axes"] }
  ],
  practice: [
    { title: "Find y from a table of values", gen() {
      const B = ri(-5, 5), C = ri(-6, 6), x = rnz(-4, 4), y = x * x + B * x + C;
      const eq = 'x²' + (B ? (B < 0 ? ' − ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + 'x' : '') + (C ? (C < 0 ? ' − ' : ' + ') + Math.abs(C) : '');
      return { q: `y = **${eq}**. Work out y when **x = ${n(x)}**.`, a: y,
        steps: [`Put x = ${n(x)} in, using brackets: (${n(x)})²${B ? ` ${B < 0 ? '−' : '+'} ${Math.abs(B)} × ${b(x)}` : ''}${C ? ` ${C < 0 ? '−' : '+'} ${Math.abs(C)}` : ''}`, `(${n(x)})² = ${x * x}${B ? `, ${Math.abs(B)} × ${b(x)} = ${n(Math.abs(B) * x)}` : ''}`, `y = **${n(y)}**`] };
    } },
    { title: "Where does it cross the y-axis?", gen() {
      const B = ri(-6, 6), C = rnz(-9, 9);
      const eq = 'x²' + (B ? (B < 0 ? ' − ' : ' + ') + (Math.abs(B) === 1 ? '' : Math.abs(B)) + 'x' : '') + (C < 0 ? ' − ' : ' + ') + Math.abs(C);
      return { q: `At what value of y does **y = ${eq}** cross the y-axis?`, a: C,
        steps: ['The graph crosses the y-axis where x = 0.', `Put x = 0 in: 0 ${B ? '+ 0 ' : ''}${C < 0 ? '−' : '+'} ${Math.abs(C)}`, `So y = **${n(C)}** – it's just the number on the end.`] };
    } },
    { title: "Read the roots from a graph", gen() {
      const a = ri(-4, 2), c = a + ri(2, 6), lo = -Math.pow((c - a) / 2, 2);
      const g = D.grid({ x: [Math.min(a, 0) - 1, Math.max(c, 0) + 1], y: [Math.floor(lo) - 1, 6], curves: [{ f: x => (x - a) * (x - c) }], aria: 'A U-shaped quadratic graph' });
      return { type: 'list', q: 'Use the graph to solve **y = 0**. Give both x values, with a comma between them.', a: [a, c], keys: [','], svg: g, show: `x = ${n(a)} and x = ${n(c)}`,
        steps: ['y = 0 is the x-axis. Find where the curve crosses it.', `It crosses at x = **${n(a)}** and x = **${n(c)}**.`] };
    } },
    { title: "Line of symmetry", gen() {
      const a = ri(-6, 3), c = a + ri(1, 8), m = (a + c) / 2;
      return { q: `A quadratic graph crosses the x-axis at **x = ${n(a)}** and **x = ${n(c)}**. Its line of symmetry is x = ?`, a: m,
        steps: ['The line of symmetry is halfway between the roots.', `(${n(a)} + ${b(c)}) ÷ 2 = ${n(a + c)} ÷ 2 = **${n(m)}**`, `So the line is **x = ${n(m)}**.`] };
    } },
    { title: "Turning point from a graph", gen() {
      const p = ri(-3, 3), q = ri(-5, 2);
      const g = D.grid({ x: [p - 4, p + 4], y: [Math.min(q, 0) - 1, Math.max(q + 8, 1)], curves: [{ f: x => (x - p) * (x - p) + q }], aria: 'A U-shaped quadratic graph' });
      return { type: 'point', q: 'Write down the coordinates of the **turning point** (the lowest point). Type them like (2, −5).', a: [p, q], keys: ['(', ')', ','], svg: g, show: `(${n(p)}, ${n(q)})`,
        steps: ['Find the very bottom of the U.', `Read across: x = ${n(p)}. Read up or down: y = ${n(q)}.`, `Turning point = **(${n(p)}, ${n(q)})**`] };
    } },
    { title: "Which graph is it?", gen() {
      const k = ri(2, 9), set = pick([
        ['Which equation has a **U-shaped** graph?', [`y = x² − ${k}`, `y = ${k} − x²`, `y = ${k}x + 1`, 'y = x³']],
        ['Which equation has an **upside-down (∩)** graph?', [`y = ${k} − x²`, `y = x² + ${k}`, `y = ${k}x − 2`, `y = {1/x}`]],
        ['Which equation is a **quadratic**?', [`y = x² + ${k}x`, `y = ${k}x + 3`, 'y = x³ − 1', `y = {${k}/x}`]],
        ['Which equation gives a **straight line**?', [`y = ${k}x − 4`, `y = x² − ${k}`, 'y = x³', `y = {1/x}`]]]);
      return { type: 'choice', q: set[0], options: set[1], a: 0,
        steps: ['x² (and no higher power) makes a quadratic: U-shaped, or ∩ if it is −x².', 'Just x (no powers) makes a straight line. x³ is an S-shaped cubic. {1/x} is a reciprocal graph.', `Answer: **${set[1][0]}**`] };
    } }
  ],
  cards: [
    { q: "What shape is the graph of y = x² + 3x − 1?", a: "A U-shaped curve (a parabola)." },
    { q: "What shape is the graph of y = 5 − x²?", a: "Upside-down U (∩), because of the −x²." },
    { q: "What is (−3)²?", a: "9 – a negative squared is positive." },
    { q: "How do you join the points on a quadratic graph?", a: "With a smooth curve, freehand – not a ruler." },
    { q: "Where are the roots on a graph?", a: "Where the curve crosses the x-axis (y = 0)." },
    { q: "Where does y = x² − 2x − 7 cross the y-axis?", a: "At y = −7 (the number on the end)." },
    { q: "How do you find the line of symmetry from the roots?", a: "Halfway between them: add them and halve." },
    { q: "What is the turning point?", a: "The lowest point of a U (or the highest point of a ∩)." },
    { q: "How do you solve x² − 4 = 5 with a graph of y = x² − 4?", a: "Find where the curve reaches y = 5 and read the x values." }
  ],
  quiz: [
    { q: "y = x² − 3. What is y when x = −2?", options: ["1", "−7", "7", "−1"], answer: 0, explain: "(−2)² − 3 = 4 − 3 = 1." },
    { q: "Which of these is a quadratic?", options: ["y = x² − 4x", "y = 4x − 1", "y = x³", "y = {4/x}"], answer: 0, explain: "It has an x² term and no higher power." },
    { q: "A quadratic graph crosses the x-axis at −2 and 6. What is its line of symmetry?", options: ["x = 2", "x = 4", "x = 3", "x = −2"], answer: 0, explain: "Halfway: (−2 + 6) ÷ 2 = 2." },
    { q: "Where does y = x² + 4x − 5 cross the y-axis?", options: ["(0, −5)", "(0, 4)", "(−5, 0)", "(0, 5)"], answer: 0, explain: "When x = 0, y = −5." },
    { q: "What shape is y = 7 − x²?", options: ["∩ (upside-down U)", "U-shaped", "A straight line", "S-shaped"], answer: 0, explain: "The −x² turns it upside down." },
    { type: "tf", q: "You should join the points of a quadratic graph with a ruler.", answer: false, explain: "Use a smooth curve. The graph is curved everywhere." },
    { q: "The graph of y = x² − 2x − 3 crosses the x-axis at −1 and 3. What are the solutions of x² − 2x − 3 = 0?", options: ["x = −1 and x = 3", "x = −3", "x = 1 and x = −3", "x = 0"], answer: 0, explain: "The roots are where y = 0." },
    { type: "match", q: "Match each graph type to its shape.", pairs: [["y = 3x + 1", "straight line"], ["y = x² − 1", "U-shaped curve"], ["y = 4 − x²", "∩-shaped curve"], ["y = x³", "S-shaped curve"]], explain: "x → line, x² → U, −x² → ∩, x³ → S." }
  ],
  exam: EX([
    ["y = x² − 4. Work out y when (a) x = −3 (b) x = 0 (c) x = 2", 3, ["(a) 5", "(b) −4", "(c) 0"], "(a) (−3)² − 4 = 9 − 4 = 5 (b) 0 − 4 = −4 (c) 4 − 4 = 0"],
    ["y = x² + 2x. Work out the value of y when x = −3.", 2, ["(−3)² + 2 × (−3)", "= 3"], "9 − 6 = 3"],
    ["The graph of a quadratic crosses the x-axis at x = 1. Its line of symmetry is x = 3. Where else does it cross the x-axis?", 2, ["1 is 2 to the left of 3", "x = 5"], "The graph is symmetrical about x = 3. 1 is 2 less than 3, so the other root is 2 more: x = 5."],
    ["Write down the coordinates of the point where y = x² + 3x − 7 crosses the y-axis.", 1, ["(0, −7)"], "At x = 0, y = −7, so (0, −7)."],
    ["Jack plotted a quadratic graph and joined the points with straight lines, making a sharp V at the bottom. What should he have done?", 1, ["Joined the points with a smooth curve (rounded at the bottom)"], "He should draw a smooth curve through the points, rounded at the bottom – not straight lines."],
    ["The line of symmetry of y = x² − 4x + 1 is x = 2. Find the coordinates of the turning point.", 2, ["y = 2² − 4 × 2 + 1", "(2, −3)"], "The turning point is on the line of symmetry, so x = 2. y = 4 − 8 + 1 = −3. Turning point (2, −3)."],
    ["Which of these is a quadratic equation? y = 3x + 2, y = x² − 5, y = {1/x}, y = x³", 1, ["y = x² − 5"], "y = x² − 5 (it has x² and no higher power)."],
    ["Describe the graph of y = 10 − x². Give the coordinates of its turning point.", 2, ["∩-shaped (upside-down U)", "Turning point (0, 10), a maximum"], "Because of the −x² it is an upside-down U. Its highest point is at x = 0, y = 10: (0, 10)."],
    ["The graph shows y = x² − 2x − 3. Use it to solve x² − 2x − 3 = 0.", 2, ["Reads where the curve crosses the x-axis", "x = −1 and x = 3"], "The curve crosses the x-axis at x = −1 and x = 3.", { diagram: "n_quad" }],
    ["The graph shows y = x² − 2x − 3. Use it to solve x² − 2x − 3 = 5.", 2, ["Reads across from y = 5", "x = −2 and x = 4"], "Go to y = 5 and read down: the curve is at x = −2 and x = 4.", { diagram: "n_quad" }],
    { stem: "A ball is thrown up. Its height, h metres, after t seconds is h = 20t − 5t².",
      parts: [
        { p: "(a)", q: "Work out h when t = 1, t = 2 and t = 3.", marks: 2, points: ["15 and 15", "20"], model: "t = 1: 20 − 5 = 15. t = 2: 40 − 20 = 20. t = 3: 60 − 45 = 15." },
        { p: "(b)", q: "After how many seconds does the ball land (h = 0 again)?", marks: 1, points: ["t = 4"], model: "t = 4: 80 − 80 = 0. (It's symmetrical: up at 0, highest at 2, down at 4.)" }
      ] },
    ["Does the point (3, 7) lie on the curve y = x² − 2? Show how you know.", 1, ["3² − 2 = 7, so yes"], "When x = 3, y = 9 − 2 = 7. Yes, it lies on the curve."],
    ["The curve y = x² + c passes through the point (2, 1). Find c.", 2, ["4 + c = 1", "c = −3"], "Put x = 2, y = 1: 1 = 4 + c, so c = −3."],
    { stem: "y = x² + x − 2",
      table: { head: ["x", "−3", "−2", "−1", "0", "1", "2"], rows: [["y", "", "0", "", "−2", "", "4"]] },
      parts: [
        { p: "(a)", q: "Complete the table of values.", marks: 2, points: ["x = −3: y = 4", "x = −1: y = −2 and x = 1: y = 0"], model: "x = −3: 9 − 3 − 2 = 4. x = −1: 1 − 1 − 2 = −2. x = 1: 1 + 1 − 2 = 0." },
        { p: "(b)", q: "Write down the solutions of x² + x − 2 = 0.", marks: 1, points: ["x = −2 and x = 1"], model: "y = 0 at x = −2 and x = 1." }
      ] },
    ["Describe how the graph of y = x² + 3 is related to the graph of y = x².", 2, ["Same shape", "Moved up 3 (turning point (0, 3))"], "It is the same U shape, moved 3 up. Its turning point is (0, 3) instead of (0, 0)."],
    ["For y = x² + 6x + 2, y = 2 when x = 0 and when x = −6. Write down the equation of the line of symmetry.", 2, ["Halfway between 0 and −6", "x = −3"], "The two points have the same y, so the line of symmetry is halfway: x = −3."],
    ["Use the graph of y = x² to estimate the solutions of x² = 20.", 2, ["x ≈ 4.5", "and x ≈ −4.5"], "Read across from y = 20: x is about 4.5 and about −4.5 (exactly ±4.47…)."],
    ["A rectangle has width x cm and length (x + 3) cm. Its area is A = x² + 3x. Work out the area when x = 4.", 2, ["4² + 3 × 4", "28 cm²"], "16 + 12 = 28 cm². (Check: 4 × 7 = 28.)"],
    ["Write down the turning point of each graph and say whether it is a minimum or a maximum: (a) y = x² − 1 (b) y = 4 − x²", 3, ["(a) (0, −1)", "(a) minimum", "(b) (0, 4) maximum"], "(a) U-shaped, so (0, −1) is a minimum. (b) ∩-shaped, so (0, 4) is a maximum."],
    ["Solve x² − 9 = 0. Explain how this tells you where y = x² − 9 crosses the x-axis.", 2, ["x = 3 and x = −3", "The roots are where y = 0, the x-axis"], "x² = 9 so x = 3 or x = −3. These are where y = 0, so the graph crosses the x-axis at (−3, 0) and (3, 0)."]
  ]),
  words: [
    { w: "quadratic", syl: "quad-rat-ic", def: "An equation with x² as its highest power." },
    { w: "parabola", syl: "pa-rab-o-la", def: "The U-shaped (or ∩-shaped) curve of a quadratic." },
    { w: "symmetry", syl: "sym-me-try", def: "One half is a mirror image of the other.", tip: "Double m: sym-me." },
    { w: "intercept", syl: "in-ter-cept", def: "Where a graph crosses an axis." },
    { w: "coordinates", syl: "co-or-di-nates", def: "A pair of numbers (x, y) that give a position." },
    { w: "solution", syl: "so-lu-tion", def: "A value that makes an equation true." }
  ]
};

/* ================================================================ Constructions and loci (after angles) */
const constructions = {
  id: "constructions", group: "Geometry and measures", icon: "📐", title: "Constructions and loci",
  notes: [
    { h: "Constructing",
      p: ["**Construct** means draw accurately with a **ruler** and **compasses** (a protractor only when the question allows it). Use a sharp pencil."],
      tip: "**Never rub out your construction arcs.** They show the examiner your method and earn marks." },
    { h: "Perpendicular bisector of a line AB",
      list: ["Open the compasses to **more than half** of AB", "Put the point on A. Draw an arc above and below the line", "**Keep the same width.** Put the point on B and do the same", "Join the two places where the arcs cross"],
      diagram: "n_perpbis",
      p2: ["The line cuts AB **in half** (at M) and at **right angles**. Every point on it is the **same distance from A and B**."] },
    { h: "Bisecting an angle",
      list: ["Put the compass point on the corner V. Draw an arc that crosses both arms (at P and Q)", "Put the point on P and draw an arc in the middle of the angle", "Keep the same width. Do the same from Q", "Join V to the place where the arcs cross"],
      diagram: "n_angbis",
      p2: ["This cuts the angle **exactly in half**. Every point on it is the **same distance from both arms**."] },
    { h: "A perpendicular from a point to a line",
      list: ["Put the compass point on the point P. Draw an arc that crosses the line twice", "From those two crossings, draw arcs (same width) that cross on the other side", "Join P to where they cross"],
      tip: "This line is the **shortest distance** from P to the line." },
    { h: "Constructing triangles",
      list: ["**Three sides (SSS)**: draw one side with a ruler. Set the compasses to the second side and draw an arc from one end; set them to the third side and draw an arc from the other end. Join the ends to where the arcs cross", "**Two sides and the angle between them (SAS)** or **two angles and a side (ASA)**: use a ruler and a protractor"],
      tip: "A triangle is only possible if the two shorter sides add up to **more** than the longest side. 3, 4 and 8 cm won't meet!" },
    { h: "Loci",
      p: ["A **locus** (plural **loci**) is the set of all points that follow a rule."],
      list: ["A fixed distance from a **point** → a **circle**", "A fixed distance from a **line segment** → a **running-track** shape", "The same distance from **two points** → the **perpendicular bisector**", "The same distance from **two lines** → the **angle bisector**"],
      diagram: "n_loci" },
    { h: "Regions",
      list: ["'**Less than** 3 cm from A' → the inside of a circle, radius 3 cm", "'**Closer to A than to B**' → A's side of the perpendicular bisector of AB", "'Closer to line AB than to line AD' → AB's side of the angle bisector"],
      tip: "Draw each locus, then shade the part that obeys **every** rule. Use the scale if the drawing has one." }
  ],
  practice: [
    { title: "Bisecting angles and lines", gen() {
      const t = ri(1, 3);
      if (t === 1) { const a = ri(15, 85) * 2; return { q: `An angle of **${a}°** is bisected with compasses. What size is each of the two new angles?`, a: a / 2, unit: '°', steps: ['Bisect means cut into two equal parts.', `${a} ÷ 2 = **${a / 2}°**`] }; }
      if (t === 2) { const L = r(ri(5, 15) + pick([0, 0.2, 0.4, 0.6, 0.8]), 1); return { q: `A line AB is **${n(L)} cm** long. Its perpendicular bisector crosses AB at M. How long is AM?`, a: L / 2, unit: 'cm', steps: ['The perpendicular bisector cuts AB exactly in half, at right angles.', `${n(L)} ÷ 2 = **${n(L / 2)} cm**`] }; }
      const x = ri(3, 12) + pick([0, 0.5]);
      return { q: `P is a point on the perpendicular bisector of AB. PA = **${n(x)} cm**. How long is PB?`, a: x, unit: 'cm', steps: ['Every point on the perpendicular bisector of AB is the same distance from A as from B.', `So PB = PA = **${n(x)} cm**`] };
    } },
    { title: "Can the triangle be constructed?", gen() {
      const s = [ri(2, 12), ri(2, 12), ri(2, 12)].sort((p, q) => p - q), sum = s[0] + s[1], ok = sum > s[2];
      return { type: 'choice', q: `Can you construct a triangle with sides **${shuffle(s).join(' cm, ')} cm**?`, options: ['Yes', 'No'], order: [0, 1], a: ok ? 0 : 1,
        steps: [`Add the two shorter sides: ${s[0]} + ${s[1]} = ${sum}`, ok ? `${sum} is more than the longest side (${s[2]}), so the arcs will cross: **yes**.` : `${sum} is ${sum === s[2] ? 'equal to' : 'less than'} the longest side (${s[2]}), so the arcs ${sum === s[2] ? 'only meet on the line – it would be flat' : "can't reach each other"}: **no**.`] };
    } },
    { title: "Where the perpendicular bisector crosses AB", gen() {
      const x1 = ri(-5, 5), y1 = ri(-5, 5), x2 = x1 + 2 * rnz(-4, 4), y2 = y1 + 2 * ri(-4, 4), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return { type: 'point', q: `A is (${n(x1)}, ${n(y1)}) and B is (${n(x2)}, ${n(y2)}). The perpendicular bisector of AB crosses it at its midpoint M. Find M. Type it like (2, −1).`, a: [mx, my], keys: ['(', ')', ','], show: `(${n(mx)}, ${n(my)})`,
        steps: ['M is halfway between A and B: add the x values and halve, then add the y values and halve.', `x: (${n(x1)} + ${b(x2)}) ÷ 2 = ${n(mx)}`, `y: (${n(y1)} + ${b(y2)}) ÷ 2 = ${n(my)}`, `M = **(${n(mx)}, ${n(my)})**`] };
    } },
    { title: "Name the locus", gen() {
      const L = ['A circle', 'A perpendicular bisector', 'An angle bisector', 'A running-track shape (two lines and two semicircles)'];
      const [d, k, why] = pick([
        ['Points exactly 3 cm from a point P', 0, 'Every point the same distance from one point makes a circle.'],
        ['Points the same distance from A as from B', 1, 'Equidistant from two points → the perpendicular bisector of AB.'],
        ['Points the same distance from two straight walls that meet at a corner', 2, 'Equidistant from two lines → the angle bisector.'],
        ['Points exactly 2 cm from a straight line segment', 3, 'Parallel lines along the sides, and semicircles round the two ends.'],
        ['The path of the tip of a clock\'s minute hand', 0, 'The tip stays the same distance from the centre.'],
        ['Where to stand to be equally far from two trees', 1, 'Equidistant from two points → the perpendicular bisector.'],
        ['A path that stays equally far from two hedges meeting at a corner', 2, 'Equidistant from two lines → the angle bisector.'],
        ['Where a dog on a 4 m lead tied to a post can reach the edge of', 0, 'The lead holds the dog 4 m from the post: a circle.']]);
      return { type: 'choice', q: `What shape is the locus? **${d}**`, options: L, a: k, steps: [why, `Answer: **${L[k]}**`] };
    } },
    { title: "Area a tethered animal can reach", gen() {
      const t = ri(0, 2), R = ri(2, 12), frac = [1, 0.5, 0.25][t], A = frac * Math.PI * R * R;
      const q = [`A goat is tied to a post in the middle of a field with a **${R} m** rope.`, `A goat is tied to a point on a long straight wall with a **${R} m** rope. It stays on one side of the wall.`, `A goat is tied to the corner of a field (the fences meet at a right angle) with a **${R} m** rope. It stays inside the field.`][t];
      return { q: q + ' What area can it reach? Give your answer to 1 decimal place.', a: r(A, 1), tol: 0.051, unit: 'm²', show: n(r(A, 1)),
        steps: [`The locus is ${['a full circle', 'a semicircle (half a circle)', 'a quarter circle'][t]} of radius ${R} m.`, `Area of a circle = π × r² = π × ${R}² = ${n(r(Math.PI * R * R, 2))}`, `${t ? (t === 1 ? 'Half of that' : 'A quarter of that') + ` = ${n(r(A, 3))}` : `= ${n(r(A, 3))}`} ≈ **${n(r(A, 1))} m²**`] };
    } }
  ],
  cards: [
    { q: "What does 'construct' mean?", a: "Draw accurately with a ruler and compasses." },
    { q: "Why must you leave your construction arcs?", a: "They show your method – you get marks for them." },
    { q: "What does the perpendicular bisector of AB do?", a: "Cuts AB in half at right angles. Every point on it is equidistant from A and B." },
    { q: "What does an angle bisector do?", a: "Cuts an angle exactly in half. Every point on it is equidistant from both arms." },
    { q: "What is a locus?", a: "All the points that follow a rule." },
    { q: "Locus of points 5 cm from a point?", a: "A circle with radius 5 cm." },
    { q: "Locus of points equidistant from two points A and B?", a: "The perpendicular bisector of AB." },
    { q: "Locus of points equidistant from two lines that meet?", a: "The bisector of the angle between them." },
    { q: "When can't you construct a triangle from three sides?", a: "When the two shorter sides don't add up to more than the longest side." }
  ],
  quiz: [
    { q: "Which instruments do you use to construct a perpendicular bisector?", options: ["A ruler and compasses", "A protractor only", "A ruler and protractor", "Compasses only"], answer: 0, explain: "Constructions use a ruler and compasses – no measuring of angles." },
    { q: "An angle of 76° is bisected. What size is each half?", options: ["38°", "76°", "152°", "14°"], answer: 0, explain: "76 ÷ 2 = 38°." },
    { q: "What is the locus of points 4 cm from a point P?", options: ["A circle of radius 4 cm", "A square", "A straight line", "A circle of radius 8 cm"], answer: 0, explain: "Every point is 4 cm from P, so it's a circle round P." },
    { q: "Which locus shows points the same distance from A and B?", options: ["The perpendicular bisector of AB", "A circle centred on A", "The line AB", "An angle bisector"], answer: 0, explain: "The perpendicular bisector is equidistant from A and B." },
    { q: "Which of these sets of sides can make a triangle?", options: ["5 cm, 6 cm, 9 cm", "2 cm, 3 cm, 7 cm", "4 cm, 4 cm, 9 cm", "1 cm, 2 cm, 3 cm"], answer: 0, explain: "5 + 6 = 11, which is more than 9. In the others, the two short sides are too short." },
    { type: "tf", q: "You should rub out your construction arcs when you have finished.", answer: false, explain: "Leave them! They show your method." },
    { q: "Points 'closer to A than to B' are…", options: ["on A's side of the perpendicular bisector of AB", "inside a circle round B", "on the line AB", "on B's side of the perpendicular bisector"], answer: 0, explain: "The perpendicular bisector is the halfway line; A's side is closer to A." },
    { type: "match", q: "Match each rule to its locus.", pairs: [["3 cm from a point", "circle"], ["Equidistant from two points", "perpendicular bisector"], ["Equidistant from two lines", "angle bisector"], ["2 cm from a line segment", "running-track shape"]], explain: "These four loci come up again and again." }
  ],
  exam: EX([
    ["AB is a line 8 cm long. Use a ruler and compasses to construct the perpendicular bisector of AB. You must show all your construction lines.", 2, ["Arcs of the same radius (more than 4 cm) from A and from B, crossing above and below AB", "A straight line through both crossing points (it meets AB 4 cm from A)"], "Open the compasses to about 5 cm. Draw arcs above and below AB from A, then the same from B. Join the two crossing points with a ruler. It meets AB at its midpoint, 4 cm from A, at right angles."],
    ["Draw an angle of 70° with a protractor. Then use a ruler and compasses to bisect it.", 2, ["An arc from the vertex crossing both arms, then equal arcs from those two points crossing", "Bisector drawn (each half 35° ± 2°)"], "Arc from the corner crossing both arms; from each crossing point draw an arc with the same width so they cross inside the angle; join the corner to that crossing. Each half is 35°."],
    ["Use a ruler and compasses to construct a triangle with sides 7 cm, 5 cm and 6 cm. Show your construction arcs.", 2, ["7 cm base drawn, with arcs of 5 cm and 6 cm from its ends", "Triangle completed accurately (± 2 mm)"], "Draw a 7 cm line. Set the compasses to 5 cm and draw an arc from one end; set them to 6 cm and draw an arc from the other end. Join each end to where the arcs cross."],
    ["Explain why you cannot construct a triangle with sides 3 cm, 4 cm and 8 cm.", 1, ["3 + 4 = 7, which is less than 8, so the sides can't meet"], "The two shorter sides only add up to 7 cm, which is less than 8 cm, so the arcs never cross."],
    ["Describe fully the locus of points that are exactly 4 cm from a point P.", 1, ["A circle, centre P, radius 4 cm"], "A circle with centre P and radius 4 cm."],
    ["Describe the locus of points that are the same distance from A as from B.", 1, ["The perpendicular bisector of AB"], "The perpendicular bisector of the line AB."],
    ["A and B are 6 cm apart. Describe how to find, and shade, the region of points that are closer to A than to B and less than 4 cm from B.", 3, ["Construct the perpendicular bisector of AB", "Draw a circle, centre B, radius 4 cm", "Shade the part of the circle on A's side of the bisector"], "Construct the perpendicular bisector of AB. Draw a circle of radius 4 cm round B. The region is the part of that circle on A's side of the bisector."],
    ["A dog is tied to a post in a large garden with a 3 m lead. Work out the area of grass the dog can reach. Give your answer to 1 decimal place.", 2, ["π × 3²", "28.3 m²"], "The dog can reach a circle of radius 3 m. Area = π × 9 = 28.27… = 28.3 m²."],
    ["A goat is tied to the corner of a rectangular field with an 8 m rope. The fences meet at a right angle, and the goat stays inside the field. Work out the area the goat can reach, to 1 decimal place.", 3, ["It can reach a quarter circle", "¼ × π × 8²", "50.3 m²"], "The goat can reach a quarter of a circle of radius 8 m. ¼ × π × 64 = 50.26… = 50.3 m²."],
    ["Describe the steps to construct the perpendicular from a point P to a line, using ruler and compasses.", 3, ["Arc centred on P crossing the line in two places", "Arcs of equal radius from those two points, crossing on the other side of the line", "Join P to that crossing point"], "With the point on P, draw an arc crossing the line twice. From each crossing, draw arcs of the same width that cross on the far side. Join P to where they cross."],
    ["Describe the locus of points exactly 2 cm from a straight line segment 5 cm long.", 2, ["Two parallel lines 5 cm long, 2 cm either side of the segment", "Joined by a semicircle of radius 2 cm at each end"], "A running-track shape: two straight lines parallel to the segment, 2 cm away on each side, joined at each end by a semicircle of radius 2 cm."],
    ["Angle ABC = 84°. It is bisected by the line BD. (a) What size is angle ABD? (b) What can you say about every point on BD?", 2, ["(a) 42°", "(b) It is the same distance from BA as from BC"], "(a) 84 ÷ 2 = 42°. (b) Every point on the angle bisector is equidistant from the two arms BA and BC."],
    ["Explain how to construct an angle of 60° using only a ruler and compasses.", 2, ["Draw a line and an arc from one end", "Keep the same width, arc from where it meets the line; join – this makes an equilateral triangle so 60°"], "Draw a line. From one end draw an arc crossing it. Keep the same width and draw an arc from that crossing point. Join the end of the line to where the arcs meet. This makes an equilateral triangle, so the angle is 60°."],
    ["Explain how you could construct an angle of 45° using a ruler and compasses.", 2, ["Construct a 90° angle (a perpendicular)", "Bisect it"], "First construct a right angle (a perpendicular to a line). Then bisect the 90° angle to get 45°."],
    { stem: "Phone masts at A and B are 10 km apart. A covers places up to 6 km away. B covers places up to 5 km away. A scale drawing uses 1 cm to 1 km.",
      parts: [
        { p: "(a)", q: "Describe the region that gets a signal from both masts.", marks: 2, points: ["Circle radius 6 cm round A and circle radius 5 cm round B", "The region is where the two circles overlap"], model: "Draw a circle of radius 6 cm round A and 5 cm round B. Both masts reach the overlap of the two circles." },
        { p: "(b)", q: "Does the midpoint of AB get a signal from both masts? Explain.", marks: 1, points: ["Yes – it is 5 km from each, within 6 km of A and 5 km of B"], model: "Yes. The midpoint is 5 km from A (less than 6) and exactly 5 km from B, so it is just inside both ranges." }
      ] },
    ["Treasure is buried the same distance from two straight walls that meet at a corner, and 3 m from the corner. Describe how to find it on a scale drawing.", 2, ["Bisect the angle between the walls", "Measure 3 m (at the scale) from the corner along the bisector"], "Construct the angle bisector between the two walls. Then measure 3 m (using the scale) along it from the corner. The treasure is there."],
    { stem: "Triangle ABC has AB = 6 cm, angle A = 50° and AC = 4 cm.",
      parts: [
        { p: "(a)", q: "Describe how to draw the triangle accurately.", marks: 2, points: ["Draw AB 6 cm; measure 50° at A with a protractor", "Mark C 4 cm along that line and join BC"], model: "Draw AB = 6 cm. At A, use a protractor to draw a line at 50°. Measure 4 cm along it to C, then join C to B." },
        { p: "(b)", q: "Measure BC on an accurate drawing. What length should you get?", marks: 1, points: ["About 4.6 cm (4.5 to 4.7 cm)"], model: "BC is about 4.6 cm." }
      ] },
    ["P is a point on the perpendicular bisector of AB. PA = 7.2 cm. Write down the length of PB. Give a reason.", 2, ["7.2 cm", "Points on the perpendicular bisector are the same distance from A and B"], "PB = 7.2 cm, because every point on the perpendicular bisector of AB is equidistant from A and B."],
    ["Rectangle ABCD has AB = 8 cm and AD = 5 cm. Describe how to show the region inside the rectangle that is closer to AB than to AD and more than 3 cm from C.", 3, ["Bisect angle DAB (the bisector from A)", "Arc of radius 3 cm centred on C", "Shade the part on AB's side of the bisector and outside the arc"], "Construct the bisector of the angle at A – points on AB's side of it are closer to AB. Draw an arc of radius 3 cm round C. Shade the part of the rectangle on AB's side of the bisector that is outside the arc."],
    ["A ship sails in a straight line from P to Q. It must stay more than 1 km from a rock R. Describe how to check this on a scale drawing.", 2, ["Draw a circle, centre R, radius 1 km (at the scale)", "If the line PQ crosses the circle the ship gets too close; if not, it is safe"], "Draw a circle of radius 1 km (at the drawing's scale) round R. If the line PQ goes into the circle, the ship comes too close. If it stays outside, the ship is safe."]
  ]),
  words: [
    { w: "construct", syl: "con-struct", def: "Draw accurately with a ruler and compasses." },
    { w: "perpendicular", syl: "per-pen-dic-u-lar", def: "At right angles (90°) to a line." },
    { w: "bisector", syl: "bi-sec-tor", def: "A line that cuts something exactly in half.", tip: "'bi' means two, as in bicycle." },
    { w: "compasses", syl: "com-pass-es", def: "The tool for drawing circles and arcs." },
    { w: "locus", syl: "lo-cus", def: "All the points that follow a rule. Plural: loci." },
    { w: "equidistant", syl: "e-qui-dis-tant", def: "The same distance from two or more things." }
  ]
};

/* ================================================================ Bearings and scale drawings (after constructions) */
const COMPASS = [['North', 0], ['North-East', 45], ['East', 90], ['South-East', 135], ['South', 180], ['South-West', 225], ['West', 270], ['North-West', 315]];
const bearings = {
  id: "bearings", group: "Geometry and measures", icon: "🧭", title: "Bearings and scale drawings",
  notes: [
    { h: "Scales",
      p: ["A scale tells you how a drawing or map compares with real life. It can be written in words or as a **ratio**."],
      eq: ["1 cm to 2 m: 5 cm on the drawing = 5 × 2 = 10 m in real life", "1 : 50 000 means 1 cm on the map = 50 000 cm in real life = 500 m"],
      list: ["Drawing → real life: **multiply** by the scale", "Real life → drawing: **divide** by the scale"],
      tip: "100 cm = 1 m and 1000 m = 1 km, so 100 000 cm = 1 km." },
    { h: "Using a map ratio",
      eq: ["Map scale 1 : 25 000. Two places are 8 cm apart on the map.", "8 × 25 000 = 200 000 cm = 2000 m = 2 km"] },
    { h: "Bearings",
      list: ["Measure from **North**", "Turn **clockwise**", "Always write **three figures**: 045°, not 45°"],
      diagram: "n_bearing", caption: "The bearing of B from A is 120°.",
      tip: "'The bearing of B **from A**' – stand at A, face North, and turn clockwise until you face B." },
    { h: "Compass directions as bearings",
      table: { head: ["Direction", "Bearing"], rows: [["North", "000°"], ["North-East", "045°"], ["East", "090°"], ["South-East", "135°"], ["South", "180°"], ["South-West", "225°"], ["West", "270°"], ["North-West", "315°"]] } },
    { h: "Back bearings",
      p: ["If you know the bearing of B from A, the bearing of A from B points the **opposite way**: it differs by **180°**."],
      list: ["Less than 180°: **add** 180°. 070° → 250°", "180° or more: **subtract** 180°. 300° → 120°"],
      diagram: "n_back", caption: "The two North lines are parallel, so 70° + 180° = 250°." },
    { h: "Drawing a bearing",
      list: ["Mark the starting point and draw a North line", "Put the protractor on the point, with 0 on the North line", "Measure the angle **clockwise** and mark it", "Use the scale to measure the right distance along that line"],
      tip: "For bearings over 180°, measure 360° − the bearing anticlockwise instead. 300° = 60° anticlockwise from North." }
  ],
  practice: [
    { title: "Write a direction as a bearing", gen() {
      const t = ri(1, 3);
      if (t === 1) { const [nm, v] = pick(COMPASS); return { type: 'text', q: `Write the direction **${nm}** as a three-figure bearing. (Type three digits, like 060.)`, a: [p3(v)], show: p3(v) + '°',
        hint: 'Start at North (000°) and go clockwise: East is 090°, South 180°, West 270°. Use three digits.', steps: ['Bearings start at North and go clockwise.', `${nm} is **${p3(v)}°**`] }; }
      if (t === 2) { const x = ri(5, 99); return { type: 'text', q: `B is **${x}°** clockwise from North, seen from A. Write the bearing of B from A with three figures.`, a: [p3(x)], show: p3(x) + '°',
        steps: ['A bearing is measured clockwise from North – so it is just this angle.', `It needs three figures: **${p3(x)}°**`] }; }
      const x = ri(10, 170);
      return { type: 'text', q: `The angle from North to B, measured **anticlockwise** from A, is **${x}°**. What is the bearing of B from A? (Three figures.)`, a: [p3(360 - x)], show: p3(360 - x) + '°', svg: D.bearing({ ang: 360 - x, anti: true, label: x + '°' }),
        steps: ['Bearings go clockwise, and a full turn is 360°.', `360 − ${x} = **${p3(360 - x)}°**`] };
    } },
    { title: "Back bearings", gen() {
      let th; do th = ri(5, 355); while (th % 90 === 0);
      const back = th < 180 ? th + 180 : th - 180;
      return { type: 'text', q: `The bearing of B from A is **${p3(th)}°**. Work out the bearing of A from B. (Three figures.)`, a: [p3(back)], show: p3(back) + '°',
        steps: ['The way back is the opposite direction: it differs by 180°.', th < 180 ? `${p3(th)} is less than 180, so add: ${th} + 180 = **${p3(back)}°**` : `${p3(th)} is more than 180, so subtract: ${th} − 180 = **${p3(back)}°**`] };
    } },
    { title: "Map scales", gen() {
      const sc = pick([10000, 20000, 25000, 50000, 100000, 200000, 250000]), d = ri(2, 24) / (Math.random() < 0.4 ? 2 : 1), cm = d * sc, km = cm / 100000;
      if (Math.random() < 0.35) return { q: `A map has a scale of **1 : ${sc.toLocaleString('en-GB')}**. A real road is **${n(km)} km** long. How long is it on the map?`, a: d, unit: 'cm',
        steps: [`Change to cm: ${n(km)} km = ${n(km)} × 100 000 = ${n(cm)} cm`, `Divide by the scale: ${n(cm)} ÷ ${n(sc)} = **${n(d)} cm**`] };
      return { q: `A map has a scale of **1 : ${sc.toLocaleString('en-GB')}**. Two villages are **${n(d)} cm** apart on the map. How far apart are they in real life, in km?`, a: km, unit: 'km',
        steps: [`Multiply by the scale: ${n(d)} × ${n(sc)} = ${n(cm)} cm`, `Change to metres (÷ 100): ${n(cm / 100)} m`, `Change to km (÷ 1000): **${n(km)} km**`] };
    } },
    { title: "Scale drawings", gen() {
      const k = pick([2, 4, 5, 10, 20, 25, 50]), d = ri(3, 30) / 2, real = d * k, thing = pick(['A wall', 'A garden', 'A classroom', 'A football pitch', 'A bridge']);
      if (Math.random() < 0.5) return { q: `A scale drawing uses **1 cm to ${k} m**. ${thing} is **${n(real)} m** long in real life. How long is it on the drawing?`, a: d, unit: 'cm',
        steps: ['Real life → drawing: divide by the scale.', `${n(real)} ÷ ${k} = **${n(d)} cm**`] };
      return { q: `A scale drawing uses **1 cm to ${k} m**. ${thing} is **${n(d)} cm** long on the drawing. How long is it in real life?`, a: real, unit: 'm',
        steps: ['Drawing → real life: multiply by the scale.', `${n(d)} × ${k} = **${n(real)} m**`] };
    } },
    { title: "Angle between two bearings", gen() {
      let p, q; do { p = ri(1, 34) * 10; q = ri(1, 34) * 10; } while (Math.abs(p - q) < 20 || Math.abs(p - q) > 170);
      const lo = Math.min(p, q), hi = Math.max(p, q);
      return { q: `From a lighthouse L, ship P is on a bearing of **${p3(p)}°** and ship Q is on a bearing of **${p3(q)}°**. What is angle PLQ?`, a: hi - lo, unit: '°',
        steps: ['Both bearings are measured from the same North line at L.', `The angle between them is the difference: ${hi} − ${lo} = **${hi - lo}°**`] };
    } }
  ],
  cards: [
    { q: "Three rules for bearings?", a: "Measure from North, go clockwise, use three figures." },
    { q: "What bearing is East?", a: "090°" },
    { q: "What bearing is South-West?", a: "225°" },
    { q: "The bearing of B from A is 050°. What is the bearing of A from B?", a: "230° (add 180°)." },
    { q: "The bearing of B from A is 290°. What is the bearing of A from B?", a: "110° (subtract 180°)." },
    { q: "Map scale 1 : 50 000. What does 1 cm represent?", a: "50 000 cm = 500 m." },
    { q: "Drawing → real life: multiply or divide by the scale?", a: "Multiply." },
    { q: "How many cm are in 1 km?", a: "100 000" },
    { q: "Where do you put the protractor to find the bearing of B from A?", a: "On A, with 0° on the North line." }
  ],
  quiz: [
    { q: "What is the bearing of West?", options: ["270°", "090°", "180°", "360°"], answer: 0, explain: "North 000°, East 090°, South 180°, West 270°." },
    { q: "Which is written correctly as a bearing?", options: ["065°", "65°", "6.5°", "650°"], answer: 0, explain: "Bearings always have three figures." },
    { q: "The bearing of B from A is 040°. What is the bearing of A from B?", options: ["220°", "140°", "320°", "040°"], answer: 0, explain: "40 + 180 = 220°." },
    { q: "The bearing of Q from P is 255°. What is the bearing of P from Q?", options: ["075°", "435°", "105°", "255°"], answer: 0, explain: "255 is more than 180, so subtract: 255 − 180 = 075°." },
    { q: "A drawing uses 1 cm to 5 m. A wall is 6 cm on the drawing. How long is the real wall?", options: ["30 m", "11 m", "1.2 m", "6 m"], answer: 0, explain: "6 × 5 = 30 m." },
    { q: "A map scale is 1 : 100 000. Two towns are 7 cm apart on the map. How far apart are they?", options: ["7 km", "70 km", "700 m", "0.7 km"], answer: 0, explain: "7 × 100 000 = 700 000 cm = 7 km." },
    { type: "tf", q: "Bearings are measured anticlockwise from North.", answer: false, explain: "Clockwise from North." },
    { type: "match", q: "Match each direction to its bearing.", pairs: [["North-East", "045°"], ["South-East", "135°"], ["South-West", "225°"], ["North-West", "315°"]], explain: "Each step round the compass is 45°." }
  ],
  exam: EX([
    ["Write down the three-figure bearing of East.", 1, ["090°"], "090°"],
    ["The bearing of B from A is 063°. Work out the bearing of A from B.", 2, ["63 + 180", "243°"], "Add 180°: 63 + 180 = 243°."],
    ["The bearing of Q from P is 290°. Work out the bearing of P from Q.", 2, ["290 − 180", "110°"], "290° is more than 180°, so subtract 180°: 110°."],
    ["A map has a scale of 1 : 50 000. Two towns are 7.4 cm apart on the map. Work out the real distance between them in km.", 2, ["7.4 × 50 000 = 370 000 cm", "3.7 km"], "7.4 × 50 000 = 370 000 cm = 3700 m = 3.7 km."],
    ["Two towns are 12 km apart. How far apart are they on a map with a scale of 1 : 200 000?", 2, ["12 km = 1 200 000 cm", "÷ 200 000 = 6 cm"], "12 km = 1 200 000 cm. 1 200 000 ÷ 200 000 = 6 cm."],
    ["A garden is 18 m long and 10.5 m wide. Draw it to a scale of 1 cm to 3 m. Give the size of the rectangle you draw.", 2, ["18 ÷ 3 = 6 cm", "10.5 ÷ 3 = 3.5 cm"], "6 cm by 3.5 cm."],
    ["On a plan drawn to a scale of 1 : 50, a door is 1.8 cm wide. How wide is the real door, in metres?", 2, ["1.8 × 50 = 90 cm", "0.9 m"], "1.8 × 50 = 90 cm = 0.9 m."],
    { stem: "A ship leaves a port. It sails 8 km due East, then 6 km due South.",
      parts: [
        { p: "(a)", q: "How far is the ship from the port?", marks: 2, points: ["8² + 6² = 100", "10 km"], model: "By Pythagoras: √(64 + 36) = √100 = 10 km." },
        { p: "(b)", q: "Work out the bearing of the ship from the port, to the nearest degree.", marks: 2, points: ["tan⁻¹(6 ÷ 8) = 36.9°", "90 + 36.9 = 127°"], model: "The angle below East is tan⁻¹(6/8) = 36.9°. The bearing is 90 + 36.9 = 126.9 ≈ 127°." }
      ] },
    { stem: "A plane flies 120 km due North, then 50 km due West.",
      parts: [
        { p: "(a)", q: "How far is it from where it started?", marks: 2, points: ["120² + 50² = 16 900", "130 km"], model: "√(14 400 + 2500) = √16 900 = 130 km." },
        { p: "(b)", q: "Work out its bearing from the start, to the nearest degree.", marks: 2, points: ["tan⁻¹(50 ÷ 120) = 22.6°", "360 − 22.6 = 337°"], model: "The angle West of North is tan⁻¹(50/120) = 22.6°. Bearing = 360 − 22.6 = 337.4 ≈ 337°." }
      ] },
    ["Ella measured the angle from North to a church anticlockwise and got 70°. What is the bearing of the church?", 2, ["Bearings are clockwise", "360 − 70 = 290°"], "Bearings go clockwise, so the bearing is 360 − 70 = 290°."],
    ["From A, the bearing of B is 150° and the bearing of C is 220°. Work out angle BAC.", 1, ["70°"], "220 − 150 = 70°."],
    ["A lighthouse is on a bearing of 315° from a boat. Which compass direction is this?", 1, ["North-West"], "315° is North-West."],
    ["A scale drawing uses 1 cm to represent 25 m. A field is 7.2 cm long on the drawing. How long is the real field?", 1, ["180 m"], "7.2 × 25 = 180 m."],
    ["A walk is 6 km long. How long is it on a map with a scale of 1 : 25 000?", 2, ["6 km = 600 000 cm", "÷ 25 000 = 24 cm"], "600 000 ÷ 25 000 = 24 cm."],
    ["A room is drawn as a rectangle 4 cm by 3 cm, using a scale of 1 cm to 2 m. Work out the real area of the room.", 3, ["Real lengths 8 m and 6 m", "8 × 6", "48 m²"], "The real room is 8 m by 6 m, so the area is 48 m². (Not 12 × 2 – change the lengths first.)"],
    ["Write the scale '1 cm to 5 km' as a ratio in the form 1 : n.", 2, ["5 km = 500 000 cm", "1 : 500 000"], "5 km = 5 × 100 000 = 500 000 cm, so 1 : 500 000."],
    ["Town B is 30 km due East of town A. Town C is 40 km due North of town B. Work out (a) the distance from A to C (b) the bearing of C from A, to the nearest degree.", 4, ["(a) √(30² + 40²)", "(a) 50 km", "(b) tan⁻¹(30 ÷ 40) = 36.9°", "(b) 037°"], "(a) √(900 + 1600) = √2500 = 50 km. (b) The angle East of North is tan⁻¹(30/40) = 36.9°, so the bearing is 037°."],
    ["The bearing of X from Y is 205°. Work out the bearing of Y from X.", 2, ["205 − 180", "025°"], "205 − 180 = 25, written as 025°."],
    ["A boat sails at 12 km/h for 1.5 hours on a bearing of 270°. (a) How far does it sail? (b) What is the bearing of its starting point from the boat?", 3, ["(a) 12 × 1.5", "(a) 18 km (due West)", "(b) 090°"], "(a) 12 × 1.5 = 18 km, due West. (b) The start is due East of the boat: 090°."],
    ["A is 5 km from B on a bearing of 080° from B. Describe how to mark A on a scale drawing with a scale of 1 cm to 1 km.", 3, ["Draw a North line at B", "Measure 80° clockwise from North with a protractor", "Measure 5 cm along the line and mark A"], "Draw a North line at B. Put the protractor on B with 0° on the North line and mark 80° clockwise. Draw the line and measure 5 cm along it: that point is A."]
  ]),
  words: [
    { w: "bearing", syl: "bear-ing", def: "A direction: an angle measured clockwise from North, with three figures." },
    { w: "clockwise", syl: "clock-wise", def: "Turning the same way as the hands of a clock." },
    { w: "protractor", syl: "pro-trac-tor", def: "The tool for measuring angles." },
    { w: "direction", syl: "di-rec-tion", def: "The way something points or moves." },
    { w: "represents", syl: "rep-re-sents", def: "Stands for. '1 cm represents 2 m.'" },
    { w: "distance", syl: "dis-tance", def: "How far apart two places are." }
  ]
};

/* ================================================================ 3D shapes, nets, plans and elevations (before volume) */
const SOLIDS = [ // name, faces, edges, vertices, how
  ['cube', 6, 12, 8, 'A cube has 6 square faces, 12 edges and 8 corners.'],
  ['cuboid', 6, 12, 8, 'A cuboid has 6 rectangular faces, 12 edges and 8 corners.'],
  ['triangular prism', 5, 9, 6, 'A prism whose end is an n-sided shape has n + 2 faces, 3n edges and 2n vertices. Here n = 3.'],
  ['pentagonal prism', 7, 15, 10, 'A prism whose end is an n-sided shape has n + 2 faces, 3n edges and 2n vertices. Here n = 5.'],
  ['hexagonal prism', 8, 18, 12, 'A prism whose end is an n-sided shape has n + 2 faces, 3n edges and 2n vertices. Here n = 6.'],
  ['square-based pyramid', 5, 8, 5, 'A pyramid on an n-sided base has n + 1 faces, 2n edges and n + 1 vertices. Here n = 4.'],
  ['triangular-based pyramid (tetrahedron)', 4, 6, 4, 'A pyramid on an n-sided base has n + 1 faces, 2n edges and n + 1 vertices. Here n = 3.'],
  ['pentagonal pyramid', 6, 10, 6, 'A pyramid on an n-sided base has n + 1 faces, 2n edges and n + 1 vertices. Here n = 5.'],
  ['hexagonal pyramid', 7, 12, 7, 'A pyramid on an n-sided base has n + 1 faces, 2n edges and n + 1 vertices. Here n = 6.']];
const shapes3d = {
  id: "shapes3d", group: "Geometry and measures", icon: "🧊", title: "3D shapes, nets, plans and elevations",
  notes: [
    { h: "Faces, edges and vertices",
      p: ["A **face** is a flat (or curved) surface. An **edge** is where two faces meet. A **vertex** is a corner (plural **vertices**)."],
      table: { head: ["Solid", "Faces", "Edges", "Vertices"], rows: [["Cube or cuboid", "6", "12", "8"], ["Triangular prism", "5", "9", "6"], ["Square-based pyramid", "5", "8", "5"], ["Tetrahedron", "4", "6", "4"], ["Cylinder", "3 (1 curved)", "2", "0"], ["Cone", "2 (1 curved)", "1", "1"], ["Sphere", "1 (curved)", "0", "0"]] },
      tip: "For solids with flat faces: **F + V − E = 2** (Euler's rule). Cube: 6 + 8 − 12 = 2 ✓" },
    { h: "Prisms and pyramids",
      list: ["A **prism** has the same shape (cross-section) all the way through: cuboid, triangular prism, cylinder", "A **pyramid** has a base and comes up to a point called the **apex**"],
      diagram: "n_prism" },
    { h: "Nets",
      p: ["A **net** is a flat shape that folds up to make a solid. This is one of the 11 nets of a cube."],
      diagram: "n_net",
      tip: "Check a net by imagining folding it: no two faces may land on top of each other. The area of the net = the **surface area** of the solid." },
    { h: "Plans and elevations",
      list: ["The **plan** is the view from **above**", "The **front elevation** is the view from the **front**", "The **side elevation** is the view from the **side**"],
      diagram: "n_views", caption: "The plan and elevations of the triangular prism above (drawn smaller).",
      p2: ["Draw them as flat 2D shapes, the real size (or to scale) – no perspective."] },
    { h: "Views of common solids",
      table: { head: ["Solid (standing on its base)", "Plan", "Front elevation"], rows: [["Cylinder", "Circle", "Rectangle"], ["Cone", "Circle with a dot in the middle", "Triangle"], ["Square-based pyramid", "Square with its diagonals", "Triangle"], ["Sphere", "Circle", "Circle"], ["Cuboid", "Rectangle", "Rectangle"]] } },
    { h: "Isometric drawings",
      p: ["On **isometric** (triangle-dot) paper, vertical edges stay **vertical** and the other edges slope at 30°. Use it to draw solids made of cubes."],
      tip: "To count cubes from a plan, write how tall each column is on the plan, then add the numbers up." }
  ],
  practice: [
    { title: "Faces, edges and vertices", gen() {
      const [nm, F, E, V, how] = pick(SOLIDS), k = ri(0, 2), what = ['faces', 'edges', 'vertices'][k], ans = [F, E, V][k];
      return { q: `How many **${what}** does a **${nm}** have?`, a: ans, steps: [how, `So it has **${ans} ${what}**.`] };
    } },
    { title: "Euler's rule: F + V − E = 2", gen() {
      const [nm, F, E, V] = pick(SOLIDS), k = ri(0, 2);
      if (k === 0) return { q: `A solid has **${F} faces** and **${V} vertices**. How many edges does it have?`, a: E, steps: ['F + V − E = 2, so E = F + V − 2', `E = ${F} + ${V} − 2 = **${E}**`, `(It could be a ${nm}.)`] };
      if (k === 1) return { q: `A solid has **${F} faces** and **${E} edges**. How many vertices does it have?`, a: V, steps: ['F + V − E = 2, so V = 2 + E − F', `V = 2 + ${E} − ${F} = **${V}**`, `(It could be a ${nm}.)`] };
      return { q: `A solid has **${V} vertices** and **${E} edges**. How many faces does it have?`, a: F, steps: ['F + V − E = 2, so F = 2 + E − V', `F = 2 + ${E} − ${V} = **${F}**`, `(It could be a ${nm}.)`] };
    } },
    { title: "Plans and elevations of solids", gen() {
      const [q, opts, why] = pick([
        ['What is the **plan** (view from above) of a cylinder standing on its end?', ['A circle', 'A rectangle', 'A triangle', 'A square'], 'From above you see the circular top.'],
        ['What is the **front elevation** of a cylinder standing on its end?', ['A rectangle', 'A circle', 'A triangle', 'An oval'], 'From the front you see its height and width: a rectangle.'],
        ['What is the **plan** of a cone standing on its base?', ['A circle with a dot in the middle', 'A triangle', 'A square', 'A semicircle'], 'From above you see the round base, with the apex as a dot in the middle.'],
        ['What is the **front elevation** of a cone standing on its base?', ['A triangle', 'A circle', 'A rectangle', 'A square'], 'From the side a cone looks like an isosceles triangle.'],
        ['What is the **plan** of a square-based pyramid?', ['A square with its two diagonals', 'A triangle', 'A plain square', 'A circle'], 'From above you see the square base and the four sloping edges meeting at the apex in the middle.'],
        ['What is the **front elevation** of a square-based pyramid?', ['A triangle', 'A square', 'A rectangle', 'A circle'], 'From the front you see a sloping face: a triangle.'],
        ['What is every view of a sphere?', ['A circle', 'A square', 'An oval', 'A semicircle'], 'A sphere looks the same from every direction.'],
        ['A triangular prism lies on one of its rectangular faces, with its triangle end facing you. What is the **front elevation**?', ['A triangle', 'A rectangle', 'A square', 'A circle'], 'You are looking straight at the triangular end.']]);
      return { type: 'choice', q, options: opts, a: 0, steps: [why, `Answer: **${opts[0]}**`] };
    } },
    { title: "Counting cubes", gen() {
      const l = ri(2, 6), w = ri(2, 5), h = ri(2, 5);
      if (Math.random() < 0.5) return { q: `A cuboid is built from 1 cm cubes. It is **${l} cubes long, ${w} cubes wide and ${h} cubes tall**. How many cubes are there?`, a: l * w * h,
        steps: [`One layer has ${l} × ${w} = ${l * w} cubes.`, `There are ${h} layers: ${l * w} × ${h} = **${l * w * h}**`] };
      return { q: `A cuboid is built from 1 cm cubes: **${l} long, ${w} wide and ${h} tall**. How many squares do you see on its **plan** (view from above)?`, a: l * w,
        steps: ['From above you see the top layer only.', `${l} × ${w} = **${l * w}** squares`] };
    } },
    { title: "Area of a plan or elevation", gen() {
      const l = ri(2, 12), w = ri(2, 9), h = ri(2, 10), k = ri(0, 2), view = ['plan', 'front elevation', 'side elevation'][k];
      const dims = [[l, w, 'length × width'], [l, h, 'length × height'], [w, h, 'width × height']][k];
      return { q: `A cuboid is **${l} cm long, ${w} cm wide (front to back) and ${h} cm tall**. Work out the area of its **${view}**.`, a: dims[0] * dims[1], unit: 'cm²',
        steps: [`The ${view} is a rectangle: ${dims[2]}.`, `${dims[0]} × ${dims[1]} = **${dims[0] * dims[1]} cm²**`] };
    } },
    { title: "Surface area from a net", gen() {
      const l = ri(2, 10), w = ri(2, 8), h = ri(2, 8), A = 2 * (l * w + l * h + w * h);
      return { q: `The net of a cuboid **${l} cm × ${w} cm × ${h} cm** is cut out of card. What is the area of the net?`, a: A, unit: 'cm²',
        steps: ['The net has 6 rectangles, in 3 matching pairs.', `${l} × ${w} = ${l * w}, ${l} × ${h} = ${l * h}, ${w} × ${h} = ${w * h}`, `2 × (${l * w} + ${l * h} + ${w * h}) = **${A} cm²**`] };
    } }
  ],
  cards: [
    { q: "What is a vertex?", a: "A corner of a solid. Plural: vertices." },
    { q: "Faces, edges and vertices of a cube?", a: "6 faces, 12 edges, 8 vertices." },
    { q: "Faces, edges and vertices of a square-based pyramid?", a: "5 faces, 8 edges, 5 vertices." },
    { q: "What is Euler's rule?", a: "F + V − E = 2 (for solids with flat faces)." },
    { q: "What is a net?", a: "A flat shape that folds up to make a solid." },
    { q: "What is the plan of a solid?", a: "The view from above." },
    { q: "What is an elevation?", a: "The view from the front or the side." },
    { q: "What is the plan of a cone standing on its base?", a: "A circle with a dot in the middle." },
    { q: "What makes a prism a prism?", a: "The same cross-section all the way through." }
  ],
  quiz: [
    { q: "How many edges does a triangular prism have?", options: ["9", "6", "5", "12"], answer: 0, explain: "3 on each triangle end plus 3 joining them: 9." },
    { q: "How many vertices does a square-based pyramid have?", options: ["5", "4", "8", "6"], answer: 0, explain: "4 at the base and 1 at the apex." },
    { q: "Which view is the plan?", options: ["The view from above", "The view from the front", "The view from the side", "The view from below"], answer: 0, explain: "Plan = from above, like a map." },
    { q: "What is the front elevation of a cylinder standing on its end?", options: ["A rectangle", "A circle", "A triangle", "A square"], answer: 0, explain: "From the front you see its height and its width." },
    { q: "A solid has 6 faces and 8 vertices. How many edges does it have?", options: ["12", "14", "10", "16"], answer: 0, explain: "F + V − E = 2: 6 + 8 − E = 2, so E = 12." },
    { type: "tf", q: "A cylinder is a prism.", answer: true, explain: "Its cross-section is the same circle all the way through." },
    { q: "How many squares are in the net of a cube?", options: ["6", "4", "8", "12"], answer: 0, explain: "A cube has 6 square faces." },
    { type: "match", q: "Match each solid to its plan (standing on its base).", pairs: [["Cylinder", "circle"], ["Cone", "circle with a centre dot"], ["Square-based pyramid", "square with diagonals"], ["Cube", "square"]], explain: "Imagine looking straight down from above." }
  ],
  exam: EX([
    ["Write down the number of faces, edges and vertices of a triangular prism.", 2, ["Faces 5 and edges 9", "Vertices 6"], "5 faces, 9 edges, 6 vertices."],
    ["Write down the number of faces, edges and vertices of a square-based pyramid.", 2, ["Faces 5 and edges 8", "Vertices 5"], "5 faces, 8 edges, 5 vertices."],
    ["A solid has 7 faces and 10 vertices. (a) Use F + V − E = 2 to find the number of edges. (b) Name a solid like this.", 3, ["(a) 7 + 10 − E = 2", "(a) E = 15", "(b) Pentagonal prism"], "(a) E = 7 + 10 − 2 = 15. (b) A pentagonal prism (7 faces, 15 edges, 10 vertices)."],
    ["Sketch a net of a cuboid 4 cm by 3 cm by 2 cm. Label the lengths.", 3, ["Six rectangles", "Two 4 × 3, two 4 × 2 and two 3 × 2", "Arranged so they fold into a cuboid"], "Six rectangles: two 4 cm × 3 cm, two 4 cm × 2 cm and two 3 cm × 2 cm, joined edge to edge so they fold up into the cuboid (for example a cross shape)."],
    ["Work out the surface area of a cuboid 4 cm by 3 cm by 2 cm.", 2, ["2 × (12 + 8 + 6)", "52 cm²"], "4 × 3 = 12, 4 × 2 = 8, 3 × 2 = 6. 2 × (12 + 8 + 6) = 52 cm²."],
    ["A cuboid is 5 cm long, 2 cm wide (front to back) and 3 cm tall. Give the size of its plan, front elevation and side elevation.", 3, ["Plan 5 cm × 2 cm", "Front elevation 5 cm × 3 cm", "Side elevation 2 cm × 3 cm"], "Plan: rectangle 5 cm by 2 cm. Front elevation: 5 cm by 3 cm. Side elevation: 2 cm by 3 cm."],
    ["A cylinder of radius 3 cm and height 10 cm stands on its end. Describe its plan and its front elevation.", 2, ["Plan: a circle of radius 3 cm", "Front elevation: a rectangle 6 cm wide and 10 cm tall"], "Plan: a circle, radius 3 cm. Front elevation: a rectangle 6 cm (the diameter) wide and 10 cm tall."],
    ["A cone stands on its base. Describe (a) its plan (b) its front elevation.", 2, ["(a) A circle with a dot at the centre", "(b) An isosceles triangle"], "(a) A circle, with the apex as a dot in the middle. (b) An isosceles triangle."],
    ["A solid is made of 1 cm cubes. Its plan is a 3 by 2 rectangle, and every column is 2 cubes tall. (a) How many cubes are there? (b) What is its volume?", 2, ["(a) 12", "(b) 12 cm³"], "(a) 3 × 2 = 6 columns of 2 cubes: 12 cubes. (b) 12 cm³."],
    ["Explain why six squares in a straight line are not the net of a cube.", 1, ["Four squares wrap round, then the last two land on top of the first ones – there is no top or bottom"], "Folding them, the squares just wrap round and round: the fifth and sixth land on top of the first two, so the top and bottom are missing."],
    ["(a) How many planes of symmetry does a cube have? (b) How many does a cuboid with three different lengths have?", 2, ["(a) 9", "(b) 3"], "(a) 9 (3 parallel to the faces and 6 through opposite edges). (b) 3."],
    ["A prism has 8 faces. (a) What shape is its cross-section? (b) How many edges does it have?", 3, ["(a) 8 − 2 = 6 sides", "(a) A hexagon", "(b) 18 edges"], "(a) A prism has 2 end faces plus one face for each side of the end: 8 − 2 = 6, so a hexagon. (b) 3 × 6 = 18 edges."],
    ["Write down the number of faces, edges and vertices of a hexagonal pyramid.", 2, ["7 faces and 12 edges", "7 vertices"], "Base + 6 triangles = 7 faces; 6 base edges + 6 sloping = 12 edges; 6 + 1 = 7 vertices."],
    ["A triangular prism has a right-angled triangle at each end, 4 cm wide and 3 cm tall. It is 6 cm long and lies on its 4 cm × 6 cm face, with a triangle facing you. Describe the front elevation, side elevation and plan.", 3, ["Front: right-angled triangle, base 4 cm, height 3 cm", "Side: rectangle 6 cm by 3 cm", "Plan: rectangle 4 cm by 6 cm"], "Front elevation: a right-angled triangle 4 cm by 3 cm. Side elevation: a rectangle 6 cm long and 3 cm tall. Plan: a rectangle 4 cm by 6 cm."],
    ["A cuboid is made from 12 cubes, 3 long, 2 wide and 2 tall. One corner cube is removed. (a) How many cubes are left? (b) Explain why the surface area doesn't change.", 3, ["(a) 11", "(b) Three faces of the cube are removed", "(b) Three new faces inside the gap are uncovered, so the total is the same"], "(a) 11 cubes. (b) Taking away a corner cube removes 3 outside faces, but 3 faces of the cubes behind it are now showing, so the surface area stays the same."],
    ["The net of a cylinder is a rectangle and two circles. The cylinder has radius 4 cm. How long must the rectangle be to wrap round the circle? Give your answer to 1 decimal place.", 2, ["Circumference = 2 × π × 4", "25.1 cm"], "The rectangle's length is the circumference: 2 × π × 4 = 25.13… = 25.1 cm."],
    ["A square-based pyramid has a base 6 cm by 6 cm. Each triangular face has a base of 6 cm and a height of 5 cm. Work out its total surface area.", 3, ["Base = 36 cm²", "Each triangle = ½ × 6 × 5 = 15 cm²", "36 + 4 × 15 = 96 cm²"], "Base 6 × 6 = 36. Each triangle ½ × 6 × 5 = 15, and there are 4: 60. Total 96 cm²."],
    { stem: "A solid is made of cubes. The plan shows how many cubes are stacked in each place.",
      table: { head: ["", "Left", "Right"], rows: [["Back", "3", "1"], ["Front", "2", "1"]] },
      parts: [
        { p: "(a)", q: "How many cubes are there altogether?", marks: 1, points: ["7"], model: "3 + 1 + 2 + 1 = 7 cubes." },
        { p: "(b)", q: "Describe the front elevation.", marks: 2, points: ["Left column 3 cubes tall", "Right column 1 cube tall"], model: "From the front you see the tallest stack in each column: the left column is 3 cubes tall and the right column is 1 cube tall." }
      ] },
    ["A cylinder has 3 faces, 2 edges and 0 vertices. Show that Euler's rule F + V − E = 2 does not work for it, and say why.", 2, ["3 + 0 − 2 = 1, not 2", "Euler's rule only works for solids with flat faces (a cylinder has a curved face)"], "3 + 0 − 2 = 1. The rule only works for solids with flat faces and straight edges; a cylinder has a curved face."],
    ["A cube has a volume of 64 cm³. Work out (a) the length of one edge (b) its surface area.", 3, ["(a) ∛64", "(a) 4 cm", "(b) 6 × 16 = 96 cm²"], "(a) 4 × 4 × 4 = 64, so the edge is 4 cm. (b) Each face is 16 cm², and there are 6: 96 cm²."]
  ]),
  words: [
    { w: "vertices", syl: "ver-ti-ces", def: "Corners of a solid. One corner is a vertex." },
    { w: "elevation", syl: "el-e-va-tion", def: "The view of a solid from the front or the side." },
    { w: "prism", syl: "prism", def: "A solid with the same cross-section all the way through." },
    { w: "pyramid", syl: "pyr-a-mid", def: "A solid with a base that comes up to a point (the apex).", tip: "The y sounds like i: p-y-r." },
    { w: "cylinder", syl: "cyl-in-der", def: "A prism with a circle at each end." },
    { w: "surface", syl: "sur-face", def: "The outside of a solid. Surface area = the area of all its faces." }
  ]
};

/* ================================================================ Simple interest (added to Fractions, decimals and percentages) */
const pc = secs.find(s => s.id === 'percentages');
if (pc) {
  pc.notes.splice(pc.notes.length - 1, 0, { h: "Simple interest",
    p: ["**Interest** is money a bank pays you for saving (or charges you for borrowing). With **simple interest** you get the **same amount every year**: a percentage of the **original** amount."],
    eq: ["Save £400 at 3% simple interest for 5 years.", "1 year: 3% of £400 = £12. 5 years: 5 × £12 = £60 interest.", "Total after 5 years: £400 + £60 = £460"],
    tip: "With **compound** interest (in IGCSE) the interest is added on each year, so it grows faster." });
  pc.practice.push({ title: "Simple interest", gen() {
    const P0 = pick([200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500]), rate = pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), t = ri(2, 6), yr = P0 * rate / 100, I = yr * t, total = Math.random() < 0.5;
    const ans = total ? P0 + I : I, money = v => '£' + (v % 1 ? n(v, 2) : n(v));
    return { q: `£${n(P0)} is saved at **${n(rate)}% simple interest** per year for **${t} years**. Work out ${total ? 'the **total** in the account at the end' : 'the **interest** earned'}.`, a: ans, tol: 0.005, show: money(ans),
      steps: [`One year's interest: ${n(rate)}% of £${n(P0)} = ${n(P0)} × ${n(rate / 100)} = ${money(yr)}`, `${t} years: ${t} × ${money(yr)} = ${money(I)}`].concat(total ? [`Total: £${n(P0)} + ${money(I)} = **${money(ans)}**`] : [`Interest = **${money(I)}**`]) };
  } });
  pc.cards.push({ q: "How do you work out simple interest?", a: "Find the % of the original amount for one year, then multiply by the number of years." });
  pc.quiz.push({ q: "£500 is saved at 4% simple interest for 3 years. How much interest is earned?", options: ["£60", "£20", "£560", "£62.43"], answer: 0, explain: "4% of £500 = £20 a year. 3 × £20 = £60." });
  pc.exam.push(...EX([
    ["Mia invests £2,400 at 2.5% simple interest per year. Work out the total value of her investment after 4 years.", 3, ["2.5% of 2400 = 60", "60 × 4 = 240", "£2,640"], "One year: 2.5% of £2,400 = £60. Four years: £240. Total: £2,400 + £240 = £2,640."],
    ["Tom borrows £800 at simple interest. After 3 years he has paid £96 interest. Work out the rate of interest per year.", 3, ["96 ÷ 3 = 32 per year", "32 ÷ 800 × 100", "4%"], "Interest per year = 96 ÷ 3 = £32. 32 ÷ 800 × 100 = 4% per year."]
  ]));
}

/* ---------------------------------------------------------------- put each new topic in its place */
function after(id, s) {
  const i = secs.findIndex(x => x.id === id);
  if (i < 0) throw new Error('Maths: no topic ' + id);
  secs.splice(i + 1, 0, s);
}
after('graphs', quadgraphs);
after('angles', constructions);
after('constructions', bearings);
after('area', shapes3d);

})(window.SUBJECT.parts[0].sections);
