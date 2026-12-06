/* Maths – IGCSE (Edexcel 4MA1, Higher tier) Sequences, functions, graphs and calculus. Format: see ks3-1.js and igcse-1.js. */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, r, n, b, simp, fr, term, lin } = MX;
  const D = window.SUBJECT.diagrams, T = D._T;
  const quad = (a, c, d, v) => { v = v || 'x'; return term(a, v + '²', true) + term(c, v) + term(d, ''); };
  const SUP = { '-': '⁻', '−': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶' };
  const pw = (v, k) => k === 0 ? '' : k === 1 ? v : v + (k > 0 && k < 4 ? String(k).split('').map(c => SUP[c]).join('') : `^{${n(k)}}`);
  const pterm = (c, k, first) => k === 0 ? term(c, '', first) : term(c, pw('x', k), first); // c·x^k as text
  const pans = (c, k) => k === 0 ? `${c}` : `${c}*x^(${k})`; // the same, for the answer checker

  /* a plot of y = f(x) with labelled axes. o.x = [a, b], o.y = [c, d], o.xs / o.ys = tick steps, o.xfmt for x labels */
  D.fplot = o => {
    const W = 420, H = 260, L = 34, R = 18, Tp = 16, B = 26, [x0, x1] = o.x, [y0, y1] = o.y;
    const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => H - B - (y - y0) / (y1 - y0) * (H - B - Tp);
    const ax = Math.max(x0, Math.min(0, x1)), ay = Math.max(y0, Math.min(0, y1));
    let s = '';
    for (let x = Math.ceil(x0 / o.xs) * o.xs; x <= x1 + 1e-9; x += o.xs) if (Math.abs(x) > 1e-9) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" class="d-thin" opacity=".2"/>` + T(X(x), Y(ay) + 14, o.xfmt ? o.xfmt(x) : MX.n(x), { s: 11 });
    for (let y = Math.ceil(y0 / o.ys) * o.ys; y <= y1 + 1e-9; y += o.ys) if (Math.abs(y) > 1e-9) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" class="d-thin" opacity=".2"/>` + T(X(ax) - 7, Y(y), MX.n(y), { s: 11, a: 'end' });
    s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" class="d-line"/><line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" class="d-line"/>`;
    s += T(X(x1) - 4, Y(ay) - 12, 'x', { s: 14, b: 1 }) + T(X(ax) + 12, Y(y1) + 4, 'y', { s: 14, b: 1 });
    (o.fns || [o]).forEach((g, gi) => {
      let seg = [], prev = null;
      const flush = () => { if (seg.length > 1) s += `<polyline points="${seg.join(' ')}" class="${g.dash ? 'd-dash' : 'd-line'}" style="color:${g.color || (gi ? 'var(--d3)' : 'var(--d1)')}"/>`; seg = []; };
      for (let k = 0; k <= 400; k++) {
        const x = x0 + (x1 - x0) * k / 400, y = g.f(x);
        if (!isFinite(y) || y < y0 - (y1 - y0) * 0.02 || y > y1 + (y1 - y0) * 0.02 || (prev != null && Math.abs(y - prev) > (y1 - y0) * 0.5)) { flush(); prev = isFinite(y) ? y : null; continue; }
        seg.push(X(x).toFixed(1) + ',' + Y(y).toFixed(1)); prev = y;
      }
      flush();
    });
    (o.points || []).forEach(p => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5" class="d-o"/>` + (p[2] ? (X(p[0]) > W * 0.6 ? T(X(p[0]) - 8, Y(p[1]) - 13, p[2], { s: 13, b: 1, a: 'end' }) : T(X(p[0]) + 8, Y(p[1]) - 13, p[2], { s: 13, b: 1, a: 'start' })) : ''); });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Graph'}">${s}</svg>`;
  };
  const deg = x => x * Math.PI / 180;
  const SHAPES = [
    { name: 'y = x²', f: x => x * x, x: [-4, 4], y: [-4, 12], xs: 1, ys: 2 },
    { name: 'y = −x²', f: x => -x * x, x: [-4, 4], y: [-12, 4], xs: 1, ys: 2 },
    { name: 'y = x³', f: x => x * x * x, x: [-3, 3], y: [-12, 12], xs: 1, ys: 4 },
    { name: 'y = −x³', f: x => -x * x * x, x: [-3, 3], y: [-12, 12], xs: 1, ys: 4 },
    { name: 'y = {1/x}', f: x => 1 / x, x: [-4, 4], y: [-4, 4], xs: 1, ys: 1 },
    { name: 'y = x³ − 4x', f: x => x * x * x - 4 * x, x: [-3, 3], y: [-8, 8], xs: 1, ys: 2 },
    { name: 'y = sin x', f: x => Math.sin(deg(x)), x: [0, 360], y: [-1.5, 1.5], xs: 90, ys: 0.5, trig: 1 },
    { name: 'y = cos x', f: x => Math.cos(deg(x)), x: [0, 360], y: [-1.5, 1.5], xs: 90, ys: 0.5, trig: 1 },
    { name: 'y = tan x', f: x => Math.tan(deg(x)), x: [0, 360], y: [-4, 4], xs: 90, ys: 1, trig: 1 }
  ];
  const plotShape = (sh, extra) => D.fplot(Object.assign({ x: sh.x, y: sh.y, xs: sh.xs, ys: sh.ys, f: sh.f, xfmt: sh.trig ? v => v + '°' : null, aria: 'Graph of a function' }, extra || {}));

  D.n_shapes = () => D.fplot({ x: [-3, 3], y: [-9, 9], xs: 1, ys: 3, fns: [{ f: x => x * x }, { f: x => x * x * x / 2, color: 'var(--d2)' }, { f: x => 2 / x, color: 'var(--d3)' }], aria: 'Three graphs: a U-shaped quadratic, an S-shaped cubic and a two-part reciprocal curve' });
  D.n_sin = () => D.fplot({ x: [0, 360], y: [-1.5, 1.5], xs: 90, ys: 0.5, xfmt: v => v + '°', fns: [{ f: x => Math.sin(deg(x)) }, { f: x => Math.cos(deg(x)), color: 'var(--d2)', dash: 1 }], aria: 'y = sin x (solid) and y = cos x (dashed) from 0° to 360°' });
  D.n_tangent = () => D.fplot({ x: [-1, 4], y: [-2, 10], xs: 1, ys: 2, fns: [{ f: x => x * x }, { f: x => 4 * x - 4, color: 'var(--d2)' }], points: [[2, 4, '(2, 4)']], aria: 'The curve y = x² with a tangent touching it at (2, 4). The tangent has gradient 4.' });
  D.n_turn = () => D.fplot({ x: [-3.5, 3.5], y: [-20, 20], xs: 1, ys: 5, f: x => x * x * x - 12 * x, points: [[-2, 16, 'max (−2, 16)'], [2, -16, 'min (2, −16)']], aria: 'y = x³ − 12x with a maximum at (−2, 16) and a minimum at (2, −16)' });
  D.n_transform = () => D.fplot({ x: [-4, 5], y: [-2, 8], xs: 1, ys: 2, fns: [{ f: x => x * x }, { f: x => x * x + 3, color: 'var(--d2)', dash: 1 }, { f: x => (x - 2) * (x - 2), color: 'var(--d3)' }], aria: 'y = x² (solid), moved up 3 to y = x² + 3 (dashed), and moved right 2 to y = (x − 2)²' });

/* ================================================================ 3.1 Arithmetic sequences */
const ord = k => k + (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th');
const seqStr = (a, d) => [0, 1, 2, 3].map(i => n(a + d * i)).join(', ') + ', …';
secs.push({
  id: "arith", code: "3.1", group: "Sequences, functions and graphs", icon: "🪜", title: "Arithmetic sequences and series",
  notes: [
    { h: "Arithmetic sequences",
      p: ["In an **arithmetic sequence** you add the same number each time. That number is the **common difference**, d. The first term is a."],
      eq: ["5, 8, 11, 14, … has a = 5 and d = 3", "nth term = a + (n − 1)d", "So the nth term of 5, 8, 11, … is 5 + 3(n − 1) = 3n + 2"],
      tip: "a + (n − 1)d is **not** on the formula sheet. Learn it." },
    { h: "The sum of an arithmetic series",
      p: ["A **series** is the terms added up. The sum of the first n terms is:"],
      eq: ["Sₙ = {n/2}(2a + (n − 1)d)", "or Sₙ = {n/2}(a + l), where l is the last term", "1 + 2 + 3 + … + 100 = {100/2}(1 + 100) = 5050"],
      tip: "Write down a, d and n first. Then put them in." },
    { h: "Finding a and d from two terms",
      eq: ["4th term = 17 → a + 3d = 17", "10th term = 41 → a + 9d = 41", "Subtract: 6d = 24 → d = 4, a = 5"],
      tip: "This is a pair of simultaneous equations." }
  ],
  practice: [
    { title: "Find a term", gen() {
      const a = ri(-15, 30), d = rnz(-8, 12), k = pick([10, 15, 20, 25, 30, 40, 50, 60, 75, 100]);
      return { q: `Find the **${ord(k)} term** of **${seqStr(a, d)}**`, a: a + (k - 1) * d,
        steps: [`a = ${n(a)}, d = ${n(d)}`, `nth term = a + (n − 1)d`, `${n(a)} + ${k - 1} × ${b(d)} = **${n(a + (k - 1) * d)}**`] };
    } },
    { title: "Sum of a series", gen() {
      const a = ri(-10, 20), d = rnz(-5, 9), k = pick([10, 12, 15, 20, 25, 30, 40, 50]);
      const S = k / 2 * (2 * a + (k - 1) * d);
      return { q: `Find the **sum of the first ${k} terms** of **${seqStr(a, d)}**`, a: S,
        steps: [`a = ${n(a)}, d = ${n(d)}, n = ${k}`, `S = {n/2}(2a + (n − 1)d)`, `= {${k}/2}(2 × ${b(a)} + ${k - 1} × ${b(d)})`, `= ${k / 2} × ${n(2 * a + (k - 1) * d)} = **${n(S)}**`] };
    } },
    { title: "Which term is it?", gen() {
      const a = ri(-10, 30), d = rnz(-7, 9), k = ri(12, 90), v = a + (k - 1) * d;
      return { q: `The sequence **${seqStr(a, d)}** is arithmetic. Which term is **${n(v)}**?`, a: k,
        steps: [`nth term = ${n(a)} + ${b(d)}(n − 1)`, `${n(a)} + ${b(d)}(n − 1) = ${n(v)}`, `${b(d)}(n − 1) = ${n(v - a)}, so n − 1 = ${k - 1}`, `It is term number **${k}**`] };
    } },
    { title: "Find a from two terms", gen() {
      const a = ri(-10, 25), d = rnz(-6, 9), p = ri(2, 6), q = p + ri(3, 12), tp = a + (p - 1) * d, tq = a + (q - 1) * d, askD = Math.random() < 0.4;
      return { q: `In an arithmetic sequence, the **${ord(p)} term is ${n(tp)}** and the **${ord(q)} term is ${n(tq)}**. Find the ${askD ? '**common difference**' : '**first term**'}.`, a: askD ? d : a,
        steps: [`a + ${p - 1}d = ${n(tp)} and a + ${q - 1}d = ${n(tq)}`, `Subtract: ${q - p}d = ${n(tq - tp)}, so d = ${n(d)}`, askD ? `d = **${n(d)}**` : `a = ${n(tp)} − ${p - 1} × ${b(d)} = **${n(a)}**`] };
    } }
  ],
  cards: [
    { q: "What is an arithmetic sequence?", a: "One where you add the same number (the common difference) each time." },
    { q: "Formula for the nth term?", a: "a + (n − 1)d" },
    { q: "Formula for the sum of n terms?", a: "Sₙ = {n/2}(2a + (n − 1)d)" },
    { q: "a and d for 20, 17, 14, …?", a: "a = 20, d = −3" },
    { q: "Sum of 1 + 2 + … + 10?", a: "{10/2}(1 + 10) = 55" },
    { q: "What is a series?", a: "The terms of a sequence added together." }
  ],
  quiz: [
    { q: "The 20th term of 3, 7, 11, … is…", options: ["79", "80", "83", "76"], answer: 0, explain: "3 + 19 × 4 = 79." },
    { q: "The sum of the first 10 terms of 2, 5, 8, … is…", options: ["155", "29", "145", "160"], answer: 0, explain: "5 × (4 + 27) = 155." },
    { q: "Which term of 6, 11, 16, … is 101?", options: ["20th", "19th", "21st", "18th"], answer: 0, explain: "6 + 5(n − 1) = 101 → n − 1 = 19 → n = 20." },
    { q: "In an arithmetic sequence, the 3rd term is 10 and the 7th is 22. d =", options: ["3", "4", "12", "2"], answer: 0, explain: "4d = 12, so d = 3." },
    { type: "tf", q: "1, 2, 4, 8, … is an arithmetic sequence.", answer: false, explain: "It multiplies by 2 each time – it is geometric, not arithmetic." }
  ],
  exam: [
    { q: "The first term of an arithmetic series is 7 and the common difference is 4. (a) Find the 30th term. (b) Find the sum of the first 30 terms.", marks: 4,
      points: ["(a) 7 + 29 × 4", "(a) 123", "(b) {30/2}(14 + 29 × 4) or 15(7 + 123)", "(b) 1950"],
      model: "(a) 7 + 29 × 4 = 123. (b) S = 15 × (7 + 123) = 1950." },
    { q: "Show that the sum of the first n odd numbers is n².", marks: 3,
      points: ["a = 1, d = 2", "S = {n/2}(2 + 2(n − 1))", "= {n/2} × 2n = n²"],
      model: "Odd numbers 1, 3, 5, … have a = 1 and d = 2. S = {n/2}(2 × 1 + 2(n − 1)) = {n/2}(2n) = n²." }
  ],
  words: [
    { w: "arithmetic", syl: "a-rith-me-tic", say: "a-rith-MET-ic", def: "An arithmetic sequence adds the same number each time." },
    { w: "sequence", syl: "se-quence", def: "A list of numbers that follow a rule." },
    { w: "series", syl: "se-ries", def: "The terms of a sequence added together." },
    { w: "difference", syl: "dif-fer-ence", def: "The common difference is the number added each time." }
  ]
});

/* ================================================================ 3.2 Functions */
const FUN = [ // [text, f]
  a => [`${a}x − ${a + 2}`.replace('1x', 'x'), x => a * x - (a + 2)],
  a => [`x² ${a % 2 ? '+' : '−'} ${a}`, x => x * x + (a % 2 ? a : -a)],
  a => [`{${a * 6}/(x+${a})}`, x => a * 6 / (x + a)],
  a => [`${a}x² − x`, x => a * x * x - x],
  a => [`(x − ${a})²`, x => (x - a) * (x - a)]
];
secs.push({
  id: "functions", code: "3.2", group: "Sequences, functions and graphs", icon: "⚙️", title: "Functions",
  notes: [
    { h: "Function notation",
      p: ["A **function** is a rule that turns an input into an output. f(x) = 3x + 1 means 'multiply by 3, then add 1'."],
      eq: ["f(x) = 3x + 1", "f(4) = 3 × 4 + 1 = 13", "f(−2) = 3 × (−2) + 1 = −5", "f(x) = 7 → 3x + 1 = 7 → x = 2"],
      tip: "f(4) means 'put 4 in'. f(x) = 7 means 'what input gives 7?'" },
    { h: "Domain and range",
      p: ["The **domain** is the set of inputs allowed. The **range** is the set of outputs."],
      list: ["You can't divide by 0: for f(x) = {1/(x−3)}, x = 3 must be **excluded**", "You can't square root a negative: for g(x) = √(x − 5), x ≥ 5", "f(x) = x² has range f(x) ≥ 0"] },
    { h: "Composite functions",
      p: ["fg(x) means do **g first**, then f. Work from the right."],
      eq: ["f(x) = 2x + 1, g(x) = x²", "fg(3) = f(g(3)) = f(9) = 19", "gf(3) = g(f(3)) = g(7) = 49", "fg(x) = f(x²) = 2x² + 1"],
      tip: "fg(x) and gf(x) are usually different." },
    { h: "Inverse functions",
      p: ["The **inverse**, f⁻¹(x), undoes f. To find it: write y = f(x), swap x and y, then make y the subject."],
      eq: ["f(x) = {(x+4)/3}", "x = {(y+4)/3} → 3x = y + 4 → y = 3x − 4", "f⁻¹(x) = 3x − 4"],
      tip: "Check: f(2) = 2 and f⁻¹(2) = 2? Try a number: f(5) = 3, f⁻¹(3) = 5 ✓" }
  ],
  practice: [
    { title: "Work out f(a)", gen() {
      const [txt, f] = pick(FUN)(ri(1, 5)), x = ri(-5, 6), v = f(x);
      if (!isFinite(v) || v % 1) return null;
      return { q: `f(x) = ${txt}. Find **f(${n(x)})**.`, a: v, say: `f of x equals ${txt.replace(/[{}]/g, '')}. Find f of ${n(x)}.`,
        steps: [`Put x = ${n(x)} into the rule. Use brackets for negatives.`, `f(${n(x)}) = **${n(v)}**`] };
    } },
    { title: "Composite functions: a number", gen() {
      const a = rnz(-4, 5), c = rnz(-6, 6), k = rnz(-5, 5), x = ri(-4, 5), fg = Math.random() < 0.5;
      const f = t => a * t + c, g = t => t * t + k, inner = fg ? g(x) : f(x), outer = fg ? f(inner) : g(inner);
      return { q: `f(x) = ${lin(a, c)} and g(x) = x² ${k < 0 ? '−' : '+'} ${Math.abs(k)}. Find **${fg ? 'fg' : 'gf'}(${n(x)})**.`, a: outer,
        hint: `${fg ? 'fg' : 'gf'}(${n(x)}) means do ${fg ? 'g' : 'f'} first, then ${fg ? 'f' : 'g'}.`,
        steps: [`Do ${fg ? 'g' : 'f'} first: ${fg ? 'g' : 'f'}(${n(x)}) = ${n(inner)}`, `Then ${fg ? 'f' : 'g'}(${n(inner)}) = **${n(outer)}**`] };
    } },
    { title: "Composite functions: an expression", gen() {
      const a = rnz(-4, 5), c = rnz(-6, 6), k = rnz(-5, 5), fg = Math.random() < 0.5;
      // f(x) = ax + c, g(x) = x + k
      const ans = fg ? lin(a, a * k + c) : lin(a, c + k);
      if (a === 1 && fg) return null;
      return { type: 'expr', q: `f(x) = ${lin(a, c)} and g(x) = x ${k < 0 ? '−' : '+'} ${Math.abs(k)}. Find **${fg ? 'fg' : 'gf'}(x)** and simplify it.`, a: ans, keys: ['x', '+', '(', ')'], show: `${fg ? 'fg' : 'gf'}(x) = ${ans}`,
        steps: fg ? [`fg(x) = f(g(x)) = f(x ${k < 0 ? '−' : '+'} ${Math.abs(k)})`, `= ${n(a)}(x ${k < 0 ? '−' : '+'} ${Math.abs(k)}) ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `= **${ans}**`]
          : [`gf(x) = g(f(x)) = g(${lin(a, c)})`, `= ${lin(a, c)} ${k < 0 ? '−' : '+'} ${Math.abs(k)}`, `= **${ans}**`] };
    } },
    { title: "Find the inverse", gen() {
      const t = ri(1, 3), a = ri(2, 7), c = rnz(-9, 9);
      if (t === 1) { const ans = `(x${c < 0 ? '+' : '-'}${Math.abs(c)})/${a}`;
        return { type: 'expr', prefix: 'f⁻¹(x)=', q: `f(x) = ${lin(a, c)}. Find **f⁻¹(x)**.`, a: ans, keys: ['x', '/', '+', '(', ')'], show: `f⁻¹(x) = {(x${c < 0 ? '+' : '−'}${Math.abs(c)})/${a}}`,
          steps: [`y = ${lin(a, c)}`, `Swap x and y: x = ${lin(a, c, 'y')}`, `Make y the subject: ${a}y = x ${c < 0 ? '+' : '−'} ${Math.abs(c)}, so y = {(x${c < 0 ? '+' : '−'}${Math.abs(c)})/${a}}`, `**f⁻¹(x) = {(x${c < 0 ? '+' : '−'}${Math.abs(c)})/${a}}**`] }; }
      if (t === 2) { const ans = `${a}x${c < 0 ? '+' : '-'}${Math.abs(c)}`;
        return { type: 'expr', prefix: 'f⁻¹(x)=', q: `f(x) = {(x${c < 0 ? '−' : '+'}${Math.abs(c)})/${a}}. Find **f⁻¹(x)**.`, say: `f of x equals x ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}, all over ${a}. Find f inverse of x.`, a: ans, keys: ['x', '/', '+', '(', ')'], show: `f⁻¹(x) = ${a}x ${c < 0 ? '+' : '−'} ${Math.abs(c)}`,
          steps: [`Swap x and y: x = {(y${c < 0 ? '−' : '+'}${Math.abs(c)})/${a}}`, `Multiply by ${a}: ${a}x = y ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `**f⁻¹(x) = ${a}x ${c < 0 ? '+' : '−'} ${Math.abs(c)}**`] }; }
      const ans = `${a}/x${c < 0 ? '-' : '+'}${Math.abs(c)}`;
      return { type: 'expr', prefix: 'f⁻¹(x)=', q: `f(x) = {${a}/(x${c < 0 ? '+' : '−'}${Math.abs(c)})}. Find **f⁻¹(x)**.`, say: `f of x equals ${a} over x ${c < 0 ? 'plus' : 'minus'} ${Math.abs(c)}. Find f inverse of x.`, a: ans, keys: ['x', '/', '+', '(', ')'], show: `f⁻¹(x) = {${a}/x} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`,
        steps: [`Swap x and y: x = {${a}/(y${c < 0 ? '+' : '−'}${Math.abs(c)})}`, `Multiply: x(y ${c < 0 ? '+' : '−'} ${Math.abs(c)}) = ${a}, so y ${c < 0 ? '+' : '−'} ${Math.abs(c)} = {${a}/x}`, `**f⁻¹(x) = {${a}/x} ${c < 0 ? '−' : '+'} ${Math.abs(c)}**`] };
    } },
    { title: "Values to exclude", gen() {
      const k = rnz(-9, 9), a = ri(1, 9), m = pick([1, 1, 2, 3]);
      const den = m === 1 ? `x${k < 0 ? '+' : '−'}${Math.abs(k)}` : `${m}x${k * m < 0 ? '+' : '−'}${Math.abs(k * m)}`;
      return { q: `f(x) = {${a}/(${den})}. Which value of x must be **excluded** from the domain?`, a: k, say: `f of x equals ${a} over ${den}. Which value of x must be excluded?`,
        steps: ['You cannot divide by zero.', `${den} = 0 when x = ${n(k)}`, `Exclude **x = ${n(k)}**`] };
    } }
  ],
  cards: [
    { q: "What does fg(x) mean?", a: "Do g first, then f: f(g(x))." },
    { q: "What does f⁻¹(x) mean?", a: "The inverse function – it undoes f." },
    { q: "How do you find an inverse?", a: "Write y = f(x), swap x and y, make y the subject." },
    { q: "f(x) = {1/(x+2)}. Which value is excluded?", a: "x = −2 (it would divide by 0)." },
    { q: "What is the domain?", a: "The set of input values allowed." },
    { q: "What is the range?", a: "The set of output values." },
    { q: "f(x) = x². f(−3) = ?", a: "9" },
    { q: "f(x) = 2x, g(x) = x + 5. fg(1) = ?", a: "g(1) = 6, f(6) = 12" }
  ],
  quiz: [
    { q: "f(x) = 5 − 2x. Find f(−3).", options: ["11", "−1", "1", "−11"], answer: 0, explain: "5 − 2 × (−3) = 5 + 6 = 11." },
    { q: "f(x) = x + 3, g(x) = 2x. gf(x) =", options: ["2x + 6", "2x + 3", "2x² + 6", "x + 6"], answer: 0, explain: "g(f(x)) = 2(x + 3) = 2x + 6." },
    { q: "f(x) = 4x − 1. f⁻¹(x) =", options: ["{(x+1)/4}", "{(x−1)/4}", "4x + 1", "{x/4} − 1"], answer: 0, explain: "x = 4y − 1 → y = {(x+1)/4}." },
    { q: "g(x) = √(x − 2). Which x is not in the domain?", options: ["1", "2", "3", "11"], answer: 0, explain: "1 − 2 = −1, and you can't square root a negative." },
    { q: "f(x) = x². The range is…", options: ["f(x) ≥ 0", "all numbers", "f(x) > 0", "x ≥ 0"], answer: 0, explain: "Squares are never negative; 0 is possible." },
    { type: "tf", q: "fg(x) always equals gf(x).", answer: false, explain: "The order usually matters." }
  ],
  exam: [
    { q: "f(x) = 3x − 2 and g(x) = {x/(x+1)}. (a) Find fg(2). (b) Find f⁻¹(x). (c) Which value of x must be excluded from the domain of g?", marks: 5,
      points: ["(a) g(2) = {2/3}", "(a) f({2/3}) = 0", "(b) x = 3y − 2", "(b) f⁻¹(x) = {(x+2)/3}", "(c) x = −1"],
      model: "(a) g(2) = {2/3}, f({2/3}) = 2 − 2 = 0. (b) y = 3x − 2 → swap: x = 3y − 2 → y = {(x+2)/3}. (c) x = −1, because x + 1 = 0 there." },
    { q: "f(x) = 2x + 3 and g(x) = x². Solve fg(x) = gf(x).", marks: 4,
      points: ["fg(x) = 2x² + 3", "gf(x) = (2x + 3)² = 4x² + 12x + 9", "2x² + 12x + 6 = 0 → x² + 6x + 3 = 0", "x = −0.551 or x = −5.45"],
      model: "2x² + 3 = 4x² + 12x + 9, so 2x² + 12x + 6 = 0, x² + 6x + 3 = 0. x = −3 ± √6: −0.551 or −5.45 (3 s.f.)." }
  ],
  words: [
    { w: "function", syl: "func-tion", say: "funk-shun", def: "A rule that turns each input into an output." },
    { w: "composite", syl: "com-pos-ite", say: "com-poz-it", def: "Made of two functions, one after the other." },
    { w: "inverse", syl: "in-verse", def: "The function that undoes another." },
    { w: "domain", syl: "do-main", def: "The inputs allowed." },
    { w: "range", syl: "range", def: "The outputs you can get." }
  ]
});

/* ================================================================ 3.3 Graphs */
secs.push({
  id: "graphs2", code: "3.3", group: "Sequences, functions and graphs", icon: "📉", title: "Graphs: lines, curves and transformations",
  notes: [
    { h: "Straight lines",
      p: ["y = mx + c has gradient m and crosses the y-axis at c."],
      list: ["**Gradient** from two points: {(y₂−y₁)/(x₂−x₁)}", "**Parallel** lines have the **same** gradient", "**Perpendicular** lines: multiply the gradients to get −1. If one is m, the other is −{1/m}", "Line through (x₁, y₁) with gradient m: y − y₁ = m(x − x₁)"],
      eq: ["Perpendicular to y = 2x + 1 through (4, 3):", "gradient −{1/2}: 3 = −{1/2} × 4 + c → c = 5 → y = −{1/2}x + 5"],
      tip: "Perpendicular: flip the fraction and change the sign. 3 → −{1/3}, −{2/5} → {5/2}." },
    { h: "Shapes of graphs",
      diagram: "n_shapes", caption: "Quadratic (U shape), cubic (S shape) and reciprocal y = {k/x} (two separate parts).",
      list: ["**Quadratic** y = x²: U shape (∩ if the x² is negative)", "**Cubic** y = x³: S shape", "**Reciprocal** y = {k/x}: two parts, never touches the axes"] },
    { h: "Trig graphs",
      diagram: "n_sin", caption: "sin x and cos x go between −1 and 1 and repeat every 360°.",
      list: ["sin x: starts at 0, top at 90°, back to 0 at 180°", "cos x: starts at 1, 0 at 90°, −1 at 180°", "tan x: repeats every 180°, with gaps at 90° and 270°"],
      eq: ["sin x = 0.5 → x = 30° or 180° − 30° = 150°", "cos x = 0.5 → x = 60° or 360° − 60° = 300°", "tan x = 1 → x = 45° or 45° + 180° = 225°"] },
    { h: "Transformations",
      diagram: "n_transform", caption: "y = x² + 3 is moved up 3. y = (x − 2)² is moved right 2.",
      table: { head: ["New graph", "What happens", "(2, 5) moves to"], rows: [["y = f(x) + a", "up a", "(2, 5 + a)"], ["y = f(x + a)", "left a (the opposite way!)", "(2 − a, 5)"], ["y = af(x)", "stretch upwards, × a", "(2, 5a)"], ["y = f(ax)", "squash sideways, ÷ a", "({2/a}, 5)"], ["y = −f(x)", "reflect in the x-axis", "(2, −5)"], ["y = f(−x)", "reflect in the y-axis", "(−2, 5)"]] },
      tip: "Changes **inside** the bracket do the opposite of what you expect, and affect x." },
    { h: "Gradients of curves",
      diagram: "n_tangent", caption: "The tangent at (2, 4) shows the gradient of the curve there.",
      p: ["Draw a **tangent** (a line that just touches the curve) and find its gradient. The gradient of a distance–time graph is the speed."] }
  ],
  practice: [
    { title: "Line through two points", gen() {
      const m = rnz(-4, 4), c = rnz(-8, 8), x1 = ri(-5, 3), x2 = x1 + ri(1, 5), y1 = m * x1 + c, y2 = m * x2 + c;
      return { type: 'expr', prefix: 'y=', q: `Find the equation of the line through **(${n(x1)}, ${n(y1)})** and **(${n(x2)}, ${n(y2)})**. Write it as y = mx + c.`, a: lin(m, c), keys: ['x', '+', '='], show: `y = ${lin(m, c)}`,
        steps: [`Gradient = {(${n(y2)}−${b(y1)})/(${n(x2)}−${b(x1)})} = {${n(y2 - y1)}/${x2 - x1}} = ${n(m)}`, `Put in (${n(x1)}, ${n(y1)}): ${n(y1)} = ${n(m)} × ${b(x1)} + c, so c = ${n(c)}`, `**y = ${lin(m, c)}**`] };
    } },
    { title: "Parallel and perpendicular lines", gen() {
      const M = pick([[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 1], [-1, 1], [1, 2], [-1, 2], [1, 3], [-2, 3], [3, 2]]), m = M[0] / M[1], c0 = rnz(-6, 6), perp = Math.random() < 0.6;
      const k = perp ? [-M[1], M[0]] : M, g = k[0] / k[1], px = k[1] * ri(-3, 3), py = ri(-6, 8), C = py - g * px;
      const gs = fr(k[0], k[1]), cs = fr(Math.round(C * k[1]), k[1]);
      const mstr = fr(M[0], M[1]);
      const show = `y = ${gs === '1' ? '' : gs === '−1' ? '−' : gs}x${C ? (C < 0 ? ' − ' + cs.replace('−', '') : ' + ' + cs) : ''}`;
      return { type: 'expr', prefix: 'y=', q: `Find the equation of the line **${perp ? 'perpendicular' : 'parallel'}** to **y = ${mstr === '1' ? '' : mstr === '−1' ? '−' : mstr}x ${c0 < 0 ? '−' : '+'} ${Math.abs(c0)}** that passes through **(${n(px)}, ${n(py)})**.`, a: `${g}*x+(${C})`, keys: ['x', '/', '+', '='], show,
        steps: [`The gradient of the given line is ${mstr}`, perp ? `Perpendicular gradient: flip and change the sign → ${gs}` : `Parallel lines have the same gradient: ${gs}`, `Put in (${n(px)}, ${n(py)}): ${n(py)} = ${gs} × ${b(px)} + c, so c = ${cs}`, `**${show}**`] };
    } },
    { title: "Recognise a graph", gen() {
      const sh = pick(SHAPES), others = shuffle(SHAPES.filter(s => s !== sh)).slice(0, 3);
      return { type: 'choice', q: 'Which equation could this be the graph of?', options: [sh.name].concat(others.map(o => o.name)), a: 0, svg: plotShape(sh),
        steps: [{ 'y = x²': 'A U shape through (0, 0): a positive x² graph.', 'y = −x²': 'An upside-down U through (0, 0): a negative x² graph.', 'y = x³': 'An S shape going up from left to right: a cubic with positive x³.', 'y = −x³': 'An S shape going down from left to right: a cubic with negative x³.', 'y = {1/x}': 'Two separate curves that never touch the axes: a reciprocal graph.', 'y = x³ − 4x': 'A cubic that crosses the x-axis three times (at −2, 0 and 2).', 'y = sin x': 'A wave starting at 0, up to 1 at 90°: sin x.', 'y = cos x': 'A wave starting at 1 when x = 0: cos x.', 'y = tan x': 'Repeats every 180° and shoots off at 90° and 270°: tan x.' }[sh.name], `Answer: **${sh.name}**`] };
    } },
    { title: "Transform a graph", gen() {
      const px = rnz(-4, 5), py = rnz(-5, 6), a = ri(2, 4), t = ri(0, 7);
      const T2 = [
        [`y = f(x) + ${a}`, [px, py + a], `Add ${a} to y: it moves up ${a}.`],
        [`y = f(x) − ${a}`, [px, py - a], `Subtract ${a} from y: it moves down ${a}.`],
        [`y = f(x + ${a})`, [px - a, py], `Inside the bracket does the opposite: it moves left ${a}.`],
        [`y = f(x − ${a})`, [px + a, py], `Inside the bracket does the opposite: it moves right ${a}.`],
        [`y = ${a}f(x)`, [px, py * a], `Multiply the y-coordinate by ${a}.`],
        [`y = −f(x)`, [px, -py], 'Reflect in the x-axis: change the sign of y.'],
        [`y = f(−x)`, [-px, py], 'Reflect in the y-axis: change the sign of x.'],
        [`y = f(${a}x)`, [px / a, py], `Inside the bracket does the opposite: divide the x-coordinate by ${a}.`]
      ][t];
      if (t === 7 && px % a) return null;
      return { type: 'point', q: `The graph of y = f(x) has a turning point at **(${n(px)}, ${n(py)})**. Find the turning point of **${T2[0]}**. Type it like (2, −5).`, a: T2[1], keys: ['(', ')', ','],
        steps: [T2[2], `(${n(px)}, ${n(py)}) → **(${n(T2[1][0])}, ${n(T2[1][1])})**`] };
    } },
    { title: "Solve trig equations from the graph", gen() {
      const t = pick(['sin', 'cos', 'tan']), A = t === 'tan' ? ri(10, 80) : ri(10, 80);
      const v = r(t === 'sin' ? Math.sin(deg(A)) : t === 'cos' ? Math.cos(deg(A)) : Math.tan(deg(A)), 3), neg = t !== 'tan' && Math.random() < 0.35;
      const val = neg ? -v : v;
      const base = r((t === 'sin' ? Math.asin(val) : t === 'cos' ? Math.acos(val) : Math.atan(val)) * 180 / Math.PI, 1);
      let sols = t === 'sin' ? [base, 180 - base] : t === 'cos' ? [base, 360 - base] : [base, base + 180];
      sols = sols.map(s => r(((s % 360) + 360) % 360, 1)).sort((p, q) => p - q);
      return { type: 'list', q: `Solve **${t} x = ${n(val)}** for 0° ≤ x ≤ 360°. Give your answers to the nearest degree, with a comma between them.`, a: sols.map(s => Math.round(s)), tol: 1.01, keys: [','], unit: '°', show: sols.map(s => Math.round(s) + '°').join(', '),
        svg: D.fplot({ x: [0, 360], y: t === 'tan' ? [-4, 4] : [-1.5, 1.5], xs: 90, ys: t === 'tan' ? 1 : 0.5, xfmt: q => q + '°', fns: [{ f: x => (t === 'sin' ? Math.sin : t === 'cos' ? Math.cos : Math.tan)(deg(x)) }, { f: () => val, color: 'var(--d2)', dash: 1 }], aria: `Graph of y = ${t} x with the line y = ${n(val)}` }),
        steps: [`Calculator: ${t}⁻¹(${n(val)}) = ${n(base, 1)}°`, t === 'sin' ? 'The sin graph is symmetrical about 90°, so the other answer is 180° − the first.' : t === 'cos' ? 'The cos graph is symmetrical about 180°, so the other answer is 360° − the first.' : 'tan repeats every 180°, so add 180°.', `x = **${sols.map(s => Math.round(s) + '°').join('** or **')}**`] };
    } }
  ],
  cards: [
    { q: "Gradient of a line perpendicular to y = 3x + 2?", a: "−{1/3}" },
    { q: "What do parallel lines have in common?", a: "The same gradient." },
    { q: "Describe y = f(x) + 3", a: "The graph of f moved up 3." },
    { q: "Describe y = f(x − 2)", a: "The graph of f moved right 2." },
    { q: "Describe y = −f(x)", a: "f reflected in the x-axis." },
    { q: "Shape of y = {1/x}?", a: "Two curves in opposite corners, never touching the axes." },
    { q: "sin 30° = ?", a: "0.5. sin 150° is also 0.5." },
    { q: "How do you estimate the gradient of a curve?", a: "Draw a tangent at that point and find its gradient." },
    { q: "How often does the tan graph repeat?", a: "Every 180°." }
  ],
  quiz: [
    { q: "Which line is perpendicular to y = −2x + 5?", options: ["y = {1/2}x − 1", "y = 2x + 5", "y = −2x", "y = −{1/2}x + 3"], answer: 0, explain: "−2 × {1/2} = −1." },
    { q: "y = f(x) has a maximum at (3, 4). Where is the maximum of y = f(x) − 2?", options: ["(3, 2)", "(1, 4)", "(5, 4)", "(3, 6)"], answer: 0, explain: "− 2 outside the bracket moves it down 2." },
    { q: "y = x² is translated 4 to the left. The new equation is…", options: ["y = (x + 4)²", "y = (x − 4)²", "y = x² + 4", "y = x² − 4"], answer: 0, explain: "Inside the bracket does the opposite: + 4 moves left." },
    { q: "cos x = 0.5 for 0° ≤ x ≤ 360°. x =", options: ["60° and 300°", "60° and 120°", "30° and 150°", "60° and 240°"], answer: 0, explain: "cos⁻¹(0.5) = 60°, and 360° − 60° = 300°." },
    { q: "The gradient of the line through (1, 2) and (4, 11) is…", options: ["3", "{1/3}", "9", "−3"], answer: 0, explain: "{(11−2)/(4−1)} = {9/3} = 3." },
    { type: "tf", q: "The graph of y = sin x has a maximum value of 1.", answer: true, explain: "sin x is always between −1 and 1." }
  ],
  exam: [
    { q: "A is (−2, 5) and B is (4, 1). Find the equation of the perpendicular bisector of AB.", marks: 4,
      points: ["Midpoint (1, 3)", "Gradient of AB = −{2/3}", "Perpendicular gradient {3/2}", "y = {3/2}x + {3/2} (or 2y = 3x + 3)"],
      model: "Midpoint (1, 3). Gradient AB = {(1−5)/(4+2)} = −{2/3}. Perpendicular gradient = {3/2}. 3 = {3/2} × 1 + c, so c = {3/2}. y = {3/2}x + {3/2}." },
    { q: "The curve y = x² − 4x + 1 is translated by 3 units to the right. Write down the equation of the new curve. Expand and simplify.", marks: 2,
      points: ["y = (x − 3)² − 4(x − 3) + 1", "y = x² − 10x + 22"],
      model: "Replace x with (x − 3): y = (x − 3)² − 4(x − 3) + 1 = x² − 6x + 9 − 4x + 12 + 1 = x² − 10x + 22." }
  ],
  words: [
    { w: "perpendicular", syl: "per-pen-dic-u-lar", def: "At right angles." },
    { w: "parallel", syl: "par-al-lel", def: "Always the same distance apart, with the same gradient." },
    { w: "gradient", syl: "gra-di-ent", def: "How steep a line is: up ÷ across." },
    { w: "reciprocal", syl: "re-cip-ro-cal", def: "A reciprocal graph is y = {k/x}." },
    { w: "transformation", syl: "trans-for-ma-tion", def: "A change that moves, stretches or reflects a graph." }
  ]
});

/* ================================================================ 3.4 Calculus */
secs.push({
  id: "calculus", code: "3.4", group: "Sequences, functions and graphs", icon: "📐", title: "Calculus: differentiation",
  notes: [
    { h: "Differentiating",
      p: ["{dy/dx} is the **gradient function**. It tells you the gradient of the curve at any x."],
      eq: ["y = axⁿ → {dy/dx} = naxⁿ⁻¹", "y = 5x³ → {dy/dx} = 15x²", "y = 4x → {dy/dx} = 4", "y = 7 → {dy/dx} = 0", "y = 2x⁻¹ = {2/x} → {dy/dx} = −2x⁻² = −{2/x²}"],
      tip: "**Multiply by the power, then take 1 off the power.** Do each term separately." },
    { h: "Finding a gradient",
      eq: ["y = x³ − 4x at x = 2", "{dy/dx} = 3x² − 4", "at x = 2: 3 × 4 − 4 = 8"] },
    { h: "Turning points",
      diagram: "n_turn", caption: "At a maximum or minimum, the gradient is 0.",
      p: ["At a **turning point** the gradient is zero. So set {dy/dx} = 0 and solve."],
      eq: ["y = x³ − 12x", "{dy/dx} = 3x² − 12 = 0 → x² = 4 → x = 2 or x = −2", "x = 2: y = −16. x = −2: y = 16"],
      tip: "To tell max from min, think of the shape: a positive cubic goes up, down, up – so the first turning point is the maximum. Or check the gradient just either side." },
    { h: "Motion: kinematics",
      list: ["s = displacement (distance from the start)", "v = velocity = {ds/dt}", "a = acceleration = {dv/dt}"],
      eq: ["s = t³ − 6t² + 5t", "v = 3t² − 12t + 5", "a = 6t − 12", "At t = 2: v = −7 m/s, a = 0 m/s²"],
      tip: "Differentiate once for velocity. Differentiate again for acceleration. The object is at rest when v = 0." }
  ],
  practice: [
    { title: "Differentiate", gen() {
      const ks = shuffle([4, 3, 2, 1, 0, -1, -2]).slice(0, ri(2, 3)).sort((p, q) => q - p), cs = ks.map(() => rnz(-6, 7));
      if (!ks.some(k => k > 1)) return null;
      const y = ks.map((k, i) => pterm(cs[i], k, i === 0)).join('');
      const dk = ks.map((k, i) => [cs[i] * k, k - 1]).filter(t => t[0]);
      const ans = dk.map(t => pans(t[0], t[1])).join('+') || '0', show = dk.map((t, i) => pterm(t[0], t[1], i === 0)).join('') || '0';
      return { type: 'expr', q: `y = ${y}. Find **{dy/dx}**.`, say: `y equals ${y}. Find d y by d x.`, a: ans, keys: ['x', '²', '^', '+', '(', ')'], show: `{dy/dx} = ${show}`,
        hint: 'Multiply by the power, then take 1 off the power. A number on its own disappears.',
        steps: ks.map((k, i) => `${pterm(cs[i], k, true)} → ${k === 0 ? '0 (a number on its own)' : pterm(cs[i] * k, k - 1, true) || '0'}`).concat([`**{dy/dx} = ${show}**`]) };
    } },
    { title: "Gradient at a point", gen() {
      const a = rnz(-3, 4), c = rnz(-6, 6), d = rnz(-9, 9), x = ri(-3, 4), cubic = Math.random() < 0.6;
      const y = cubic ? `${pterm(a, 3, true)}${pterm(c, 1)}${pterm(d, 0)}` : `${pterm(a, 2, true)}${pterm(c, 1)}${pterm(d, 0)}`;
      const g = cubic ? 3 * a * x * x + c : 2 * a * x + c, dydx = cubic ? `${pterm(3 * a, 2, true)}${pterm(c, 0)}` : `${pterm(2 * a, 1, true)}${pterm(c, 0)}`;
      return { q: `Find the gradient of **y = ${y}** at the point where **x = ${n(x)}**.`, a: g,
        steps: [`{dy/dx} = ${dydx}`, `Put x = ${n(x)} in: gradient = **${n(g)}**`] };
    } },
    { title: "Find a turning point", gen() {
      if (Math.random() < 0.5) {
        const a = rnz(-3, 3), px = rnz(-4, 4), q = rnz(-9, 9), B = -2 * a * px, C = a * px * px + q;
        return { type: 'point', q: `Find the coordinates of the turning point of **y = ${quad(a, B, C)}**. Type them like (2, −5).`, a: [px, q], keys: ['(', ')', ','],
          steps: [`{dy/dx} = ${pterm(2 * a, 1, true)}${pterm(B, 0)}`, `At a turning point {dy/dx} = 0: ${pterm(2 * a, 1, true)}${pterm(B, 0)} = 0, so x = ${n(px)}`, `y = ${n(a)} × ${b(px)}² ${B < 0 ? '−' : '+'} ${Math.abs(B)} × ${b(px)} ${C < 0 ? '−' : '+'} ${Math.abs(C)} = ${n(q)}`, `Turning point: **(${n(px)}, ${n(q)})**`] };
      }
      const p = ri(1, 4), d = rnz(-9, 9); // y = x³ − 3p²x + d: turning points at x = ±p
      return { type: 'list', q: `Find the **x-coordinates** of the turning points of **y = x³ − ${3 * p * p}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}**. Put a comma between them.`, a: [-p, p], keys: [','], show: `x = ${n(-p)} and x = ${p}`,
        steps: [`{dy/dx} = 3x² − ${3 * p * p}`, `3x² − ${3 * p * p} = 0 → x² = ${p * p}`, `x = **${n(-p)}** or x = **${p}**`] };
    } },
    { title: "Velocity and acceleration", gen() {
      const a = ri(1, 3), c = rnz(-9, 6), d = ri(-10, 12), t = ri(1, 5), askA = Math.random() < 0.4;
      const s = `${pterm(a, 3, true)}${pterm(c, 2)}${pterm(d, 1)}`, v = `${pterm(3 * a, 2, true)}${pterm(2 * c, 1)}${pterm(d, 0)}`, acc = `${pterm(6 * a, 1, true)}${pterm(2 * c, 0)}`;
      const V = 3 * a * t * t + 2 * c * t + d, A = 6 * a * t + 2 * c;
      return { q: `A particle moves so that its displacement after t seconds is **s = ${s.replace(/x/g, 't')}** metres. Find its **${askA ? 'acceleration' : 'velocity'}** when t = ${t}.`, a: askA ? A : V, unit: askA ? 'm/s²' : 'm/s',
        steps: [`v = {ds/dt} = ${v.replace(/x/g, 't')}`, ...(askA ? [`a = {dv/dt} = ${acc.replace(/x/g, 't')}`, `At t = ${t}: a = **${n(A)} m/s²**`] : [`At t = ${t}: v = **${n(V)} m/s**`])] };
    } },
    { title: "Maximum or minimum?", gen() {
      const p = ri(1, 4), cubicUp = Math.random() < 0.5, which = Math.random() < 0.5 ? p : -p;
      const sign = cubicUp ? 1 : -1, eq = cubicUp ? `y = x³ − ${3 * p * p}x` : `y = ${3 * p * p}x − x³`;
      const isMax = cubicUp ? which < 0 : which > 0;
      return { type: 'choice', q: `**${eq}** has turning points at x = ${n(-p)} and x = ${p}. Is the turning point at **x = ${n(which)}** a maximum or a minimum?`, options: ['Maximum', 'Minimum'], a: isMax ? 0 : 1,
        steps: [`${cubicUp ? 'The x³ is positive, so the graph goes up, down, then up again.' : 'The x³ is negative, so the graph goes down, up, then down again.'}`, `So the left turning point (x = ${n(-p)}) is a **${cubicUp ? 'maximum' : 'minimum'}** and the right one (x = ${p}) is a **${cubicUp ? 'minimum' : 'maximum'}**.`, `Answer: **${isMax ? 'Maximum' : 'Minimum'}**`] };
    } }
  ],
  cards: [
    { q: "Differentiate x⁵", a: "5x⁴" },
    { q: "Differentiate 3x²", a: "6x" },
    { q: "Differentiate 7x", a: "7" },
    { q: "Differentiate 10", a: "0" },
    { q: "Differentiate {1/x} (= x⁻¹)", a: "−x⁻² = −{1/x²}" },
    { q: "What is {dy/dx} at a turning point?", a: "0" },
    { q: "How do you get velocity from displacement?", a: "Differentiate: v = {ds/dt}." },
    { q: "How do you get acceleration from velocity?", a: "Differentiate: a = {dv/dt}." },
    { q: "What does {dy/dx} tell you?", a: "The gradient of the curve at any point." }
  ],
  quiz: [
    { q: "y = 4x³ − 2x + 5. {dy/dx} =", options: ["12x² − 2", "12x³ − 2", "4x² − 2 + 5", "12x² − 2x"], answer: 0, explain: "4 × 3 = 12, x³ → x². −2x → −2. 5 → 0." },
    { q: "The gradient of y = x² + 3x at x = 2 is…", options: ["7", "10", "4", "5"], answer: 0, explain: "{dy/dx} = 2x + 3 = 7." },
    { q: "y = x² − 6x + 1 has a turning point at x =", options: ["3", "−3", "6", "1"], answer: 0, explain: "2x − 6 = 0, so x = 3." },
    { q: "s = 2t³. The velocity at t = 1 is…", options: ["6", "2", "12", "3"], answer: 0, explain: "v = 6t² = 6." },
    { q: "Differentiate 6x^{−2}", options: ["−12x^{−3}", "−12x^{−1}", "12x^{−3}", "−6x^{−3}"], answer: 0, explain: "6 × (−2) = −12 and −2 − 1 = −3." },
    { type: "tf", q: "A particle is at rest when its velocity is 0.", answer: true, explain: "At rest means not moving: v = 0." }
  ],
  exam: [
    { q: "The curve C has equation y = 2x³ − 9x² + 12x − 3. (a) Find {dy/dx}. (b) Find the coordinates of the two turning points. (c) Which is the maximum? Give a reason.", marks: 6,
      points: ["(a) 6x² − 18x + 12", "(b) 6x² − 18x + 12 = 0 → x² − 3x + 2 = 0", "(b) x = 1 or x = 2", "(b) (1, 2) and (2, 1)", "(c) (1, 2) is the maximum", "(c) positive cubic: up, down, up, so the first turning point is the maximum"],
      model: "(a) 6x² − 18x + 12. (b) 6(x − 1)(x − 2) = 0, so x = 1, y = 2 − 9 + 12 − 3 = 2 and x = 2, y = 16 − 36 + 24 − 3 = 1. (c) (1, 2) is the maximum: the x³ term is positive, so the graph goes up, down, up and the first turning point is a maximum." },
    { q: "A particle moves along a line. Its displacement is s = t³ − 9t² + 24t metres after t seconds. (a) Find an expression for its velocity. (b) Find the times when it is at rest. (c) Find its acceleration at t = 5.", marks: 5,
      points: ["(a) v = 3t² − 18t + 24", "(b) 3(t − 2)(t − 4) = 0", "(b) t = 2 and t = 4", "(c) a = 6t − 18", "(c) 12 m/s²"],
      model: "(a) v = 3t² − 18t + 24. (b) 3(t² − 6t + 8) = 3(t − 2)(t − 4) = 0, so t = 2 s and t = 4 s. (c) a = 6t − 18 = 30 − 18 = 12 m/s²." }
  ],
  words: [
    { w: "differentiate", syl: "dif-fer-en-ti-ate", say: "dif-fer-en-shee-ate", def: "Find the gradient function {dy/dx}." },
    { w: "derivative", syl: "de-riv-a-tive", def: "The result of differentiating: {dy/dx}." },
    { w: "velocity", syl: "ve-loc-i-ty", def: "Speed in a given direction. v = {ds/dt}." },
    { w: "acceleration", syl: "ac-cel-er-a-tion", def: "How fast velocity changes. a = {dv/dt}." },
    { w: "stationary", syl: "sta-tion-ar-y", say: "stay-shun-ar-y", def: "A stationary point is where the gradient is 0." }
  ]
});

})(window.SUBJECT.parts[1].sections);
