/* Maths – subject setup, number helpers and diagrams. Topic content lives in content/*.js
   Abingdon's GCSE Maths is Edexcel International GCSE (4MA1); these Year 9 topics follow the
   Key Stage 3 National Curriculum and lead into it. */
window.SUBJECT = {
  id: 'maths',
  title: 'Maths',
  icon: '📐',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'Pick any topic to revise. Each topic has notes with worked examples, **Practice** questions that are made up fresh every time, flashcards, a quiz, exam questions and key spellings. Have paper and a pencil ready for working out.',
      sections: []
    },
    {
      id: 'igcse', title: 'IGCSE', sub: 'Edexcel 4MA1 (Higher)',
      intro: 'The Higher tier topics of Edexcel International GCSE Maths (4MA1), numbered like the specification. Topics you already met in Year 9 are in the Year 9 part. There are two papers (1H and 2H), each 2 hours, and you may use a calculator in both. You get a formulae sheet – the notes say which formulas are on it and which you must learn.',
      sections: []
    }
  ],
  examPick: 3, // the Exam Qs tab shows 3 questions at a time, picked at random from each topic's bank
  /* Guided sessions (see shared/engine.js): the "Start today's session" button on the Year 9 page works through these topics
     in order. Three IGCSE sections are included because they are often taught in Year 9 and the KS3 list doesn't cover them.
     full = one topic in a 45-minute session; half = each topic when a parent combines two in one session. */
  guided: {
    part: 'ks3',
    order: ['rounding', 'negatives', 'primes', 'fractions', 'percentages', 'powers', 'ratio', 'sets',
      'expressions', 'equations', 'simul', 'formulae', 'sequences', 'graphs', 'quadgraphs', 'measures',
      'angles', 'constructions', 'bearings', 'area', 'sectors', 'shapes3d', 'volume', 'pythagoras', 'trig', 'transform',
      'probability', 'statistics'],
    full: { warm: 4, quiz: 12, prac: 8, exam: 3 },
    half: { quiz: 6, prac: 4, exam: 2 }
  },
  /* Make notes: what makes a fact worth writing down in Maths (the engine has its own version for other subjects) */
  makeTests: ['Is it a **rule**, a **formula**, or the meaning of a key word?', 'Is it a **step** in a method, or **one** worked example?', 'Would it **help you answer a question** in a test?'],
  makeSkip: 'One worked example is worth keeping. Extra examples, and things you already know, can be left out.',
  diagrams: {},

  /* Read-aloud rules for maths symbols. Runs before the shared rules. */
  speech: function (t) {
    const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': 'minus ' };
    const WORDF = { '1/2': 'a half', '1/3': 'a third', '2/3': 'two thirds', '1/4': 'a quarter', '3/4': 'three quarters', '1/5': 'a fifth', '1/10': 'a tenth' };
    return t
      .replace(/([fg])⁻¹/g, '$1 inverse ').replace(/f\(x\)/g, 'f of x').replace(/d(y|s|v)\/d(x|t)/g, 'd $1 by d $2')
      .replace(/\^\(([^)]+)\)/g, ' to the power of $1 ').replace(/\^(−?\d+)/g, ' to the power of $1 ')
      .replace(/∩/g, ' intersection ').replace(/∪/g, ' union ').replace(/∉/g, ' is not in ').replace(/∈/g, ' is in ').replace(/∅/g, ' the empty set ').replace(/⊂/g, ' is a subset of ').replace(/θ/g, ' theta ')
      .replace(/ℰ|ξ/g, ' the universal set ').replace(/∝/g, ' is proportional to ').replace(/′/g, ' complement ').replace(/→/g, ' to ')
      .replace(/km\/h/g, ' kilometres per hour').replace(/\bm\/s\b/g, ' metres per second').replace(/\bmph\b/g, ' miles per hour')
      .replace(/g\/cm³/g, ' grams per centimetre cubed').replace(/kg\/m³/g, ' kilograms per metre cubed')
      .replace(/\b(mm|cm|m|km)²/g, (m, u) => ' square ' + ({ mm: 'millimetres', cm: 'centimetres', m: 'metres', km: 'kilometres' })[u])
      .replace(/\b(mm|cm|m)³/g, (m, u) => ' cubic ' + ({ mm: 'millimetres', cm: 'centimetres', m: 'metres' })[u])
      .replace(/(sin|cos|tan)⁻¹/g, '$1 inverse').replace(/√/g, ' the square root of ').replace(/∛/g, ' the cube root of ').replace(/π/g, ' pi ')
      .replace(/([⁰¹⁴⁵⁶⁷⁸⁹⁻][⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*|[²³][⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g,m => ' to the power of ' + [...m].map(c => SUP[c]).join(''))
      .replace(/ⁿ/g, ' to the power n').replace(/²/g, ' squared').replace(/³/g, ' cubed')
      .replace(/≤/g, ' is less than or equal to ').replace(/≥/g, ' is greater than or equal to ').replace(/≠/g, ' is not equal to ')
      .replace(/ < /g, ' is less than ').replace(/ > /g, ' is greater than ').replace(/≈/g, ' is about ')
      .replace(/(\d)(?: : |:)(?=\d)/g, '$1 to ')
      .replace(/(\d) (?=\d+\/\d+\b)/g, '$1 and ').replace(/\bsomething\/(\w+)|(\w+)\/something\b/g, (m, a, b) => a ? 'something over ' + a : b + ' over something')
      .replace(/\b(\d+)\/(\d+)\b/g, (m, a, b) => WORDF[m] || a + ' over ' + b)
      .replace(/(\d)\s*-\s*(\d)/g, '$1 minus $2').replace(/−/g, ' minus ')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/°(?!C)/g, ' degrees')
      .replace(/\bsin\b/g, 'sine').replace(/\bmx\b/g, 'm x').replace(/(\d)([a-z])\b/g, '$1 $2')
      .replace(/\bHCF\b/g, 'H C F').replace(/\bLCM\b/g, 'L C M').replace(/\bnth\b/g, 'n-th');
  }
};

/* ---------------------------------------------------------------- number helpers for question makers */
window.MX = (function () {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rnz = (a, b) => { let x; do x = ri(a, b); while (!x); return x; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const r = (x, dp) => { const f = Math.pow(10, dp || 0); return Math.round((x + (x >= 0 ? 1 : -1) * 1e-9) * f) / f; };
  /* a number as text: − for negatives, commas for thousands, no floating-point junk */
  const n = (x, dp) => {
    x = Math.round(x * 1e9) / 1e9;
    const s = dp != null ? Math.abs(x).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp }) : Math.abs(x).toLocaleString('en-GB', { maximumFractionDigits: 9 });
    return (x < 0 ? '−' : '') + s;
  };
  /* (−3) in brackets when negative, for sums like 5 − (−3) */
  const b = x => x < 0 ? '(' + n(x) + ')' : n(x);
  /* a simplified fraction, written {n/d} so it is drawn stacked */
  const simp = (p, q) => { const g = gcd(p, q) || 1; if (q < 0) { p = -p; q = -q; } return [p / g, q / g]; };
  const fr = (p, q) => { const [a, c] = simp(p, q); return c === 1 ? n(a) : (a < 0 ? '−' : '') + '{' + Math.abs(a) + '/' + c + '}'; };
  /* terms of an expression: term(3,'x',true) = "3x", term(-1,'x') = "− x", term(5,'') = "+ 5" */
  const term = (c, v, first) => {
    if (!c) return '';
    const mag = Math.abs(c) === 1 && v ? '' : n(Math.abs(c));
    if (first) return (c < 0 ? '−' : '') + mag + v;
    return (c < 0 ? ' − ' : ' + ') + mag + v;
  };
  /* ax + b written neatly, e.g. lin(3,-2) = "3x − 2" */
  const lin = (a, c, v) => { v = v || 'x'; const s = term(a, v, true) + term(c, '', !a); return s || '0'; };
  const sf = (x, k) => Number(Number(x).toPrecision(k));
  /* surds: surd(72) = [6, 2] because √72 = 6√2;  sq(6, 2) = "6√2" */
  const surd = k => { let o = 1; for (let f = 2; f * f <= k; f++) while (k % (f * f) === 0) { k /= f * f; o *= f; } return [o, k]; };
  const sq = (o, k) => k === 1 ? n(o) : (o === 1 ? '' : o === -1 ? '−' : n(o)) + '√' + k;
  /* a check for surd answers: nudges if a √ still has a square factor or sits on the bottom of a fraction */
  const surdForm = x => {
    if (/\/\(?[^/]*√/.test(x)) return 'Right value! Now rationalise the denominator – there should be no √ on the bottom.';
    const roots = (x.match(/√(\d+)/g) || []).map(t => +t.slice(1));
    if (roots.some(k => surd(k)[0] > 1)) return 'Right value! Now simplify the surd – take out any square factor.';
    return '';
  };
  return { ri, rnz, pick, shuffle, gcd, lcm, r, n, b, simp, fr, term, lin, sf, surd, sq, surdForm };
})();

/* ---------------------------------------------------------------- diagrams (SVG, follow the colour tint) */
(function (D) {
  const T = (x, y, t, o) => { o = o || {}; return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${o.a || 'middle'}" dominant-baseline="middle" font-size="${o.s || 17}"${o.b ? ' font-weight="700"' : ''}${o.c ? ` class="${o.c}"` : ''}>${t}</text>`; };
  const bold = t => /^[?a-zθ]$|\?/.test(String(t));
  const P = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  const norm = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const arrowDefs = '<defs><marker id="mah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  D._T = T;

  /* map maths coordinates (y up) into an SVG box */
  function fitter(pts, W, H, pad, padY) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (padY == null) padY = pad;
    const s = Math.min((W - 2 * pad) / ((x1 - x0) || 1), (H - 2 * padY) / ((y1 - y0) || 1));
    const ox = (W - (x1 - x0) * s) / 2, oy = (H - (y1 - y0) * s) / 2;
    return p => [ox + (p[0] - x0) * s, H - oy - (p[1] - y0) * s];
  }
  function angleMark(v, a, c, label, right, inside) {
    const u1 = norm([a[0] - v[0], a[1] - v[1]]), u2 = norm([c[0] - v[0], c[1] - v[1]]);
    let s = '';
    if (right) {
      const k = 15, p1 = [v[0] + u1[0] * k, v[1] + u1[1] * k], p2 = [p1[0] + u2[0] * k, p1[1] + u2[1] * k], p3 = [v[0] + u2[0] * k, v[1] + u2[1] * k];
      s += `<path d="M${P(p1)} L${P(p2)} L${P(p3)}" class="d-thin"/>`;
    } else if (label != null) {
      const rr = 24, cross = u1[0] * u2[1] - u1[1] * u2[0];
      s += `<path d="M${P([v[0] + u1[0] * rr, v[1] + u1[1] * rr])} A${rr} ${rr} 0 0 ${cross > 0 ? 1 : 0} ${P([v[0] + u2[0] * rr, v[1] + u2[1] * rr])}" class="d-thin"/>`;
    }
    if (label != null && label !== '') {
      let bis = norm([u1[0] + u2[0], u1[1] + u2[1]]);
      if (inside === false) bis = [-bis[0], -bis[1]];
      const half = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1]))) / 2;
      const room = 0.7 * Math.min(Math.hypot(a[0] - v[0], a[1] - v[1]), Math.hypot(c[0] - v[0], c[1] - v[1]));
      const dd = Math.max(30, Math.min(Math.max(44, (10 + String(label).length * 4) / Math.max(Math.sin(half), 0.15)) + Math.max(0, String(label).length - 3) * 4, room));
      s += T(v[0] + bis[0] * dd, v[1] + bis[1] * dd, label, { b: bold(label), s: 16 });
    }
    return s;
  }

  /* Any polygon. o.pts in maths units; o.sides = label for each edge (pts[i] → pts[i+1]);
     o.right = vertex indexes with a right-angle mark; o.angles = { index: label };
     o.lines = [{ from, to, dash, label }] extra lines in the same units; o.verts = vertex letters */
  D.poly = o => {
    const W = o.W || 420, H = o.H || 250;
    const all = o.pts.concat(...(o.lines || []).map(l => [l.from, l.to]), (o.dots || []).map(d => d.at));
    const longest = Math.max(0, ...(o.sides || []).concat((o.lines || []).map(l => l.label)).map(x => String(x || '').length));
    const f = fitter(all, W, H, o.pad || Math.min(130, 48 + longest * 5.5), o.pad || 40), p = o.pts.map(f);
    const cx = p.reduce((a, q) => a + q[0], 0) / p.length, cy = p.reduce((a, q) => a + q[1], 0) / p.length;
    let s = `<polygon points="${p.map(P).join(' ')}" class="d-line d-soft"/>`;
    (o.lines || []).forEach(l => {
      const a = f(l.from), c = f(l.to);
      s += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" class="${l.dash ? 'd-dash' : 'd-line'}"/>`;
      if (l.label) { const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], nn = norm([-(c[1] - a[1]), c[0] - a[0]]); const off = l.off || 1, d = 14 + Math.abs(nn[0]) * String(l.label).length * 4.8; s += T(m[0] + nn[0] * d * off, m[1] + nn[1] * d * off, l.label, { b: bold(l.label), s: 16 }); }
      if (l.right) s += angleMark(c, a, f(l.right), null, true);
    });
    const n = p.length;
    (o.sides || []).forEach((lab, i) => {
      if (lab == null || lab === '') return;
      const a = p[i], c = p[(i + 1) % n], m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
      let nn = norm([-(c[1] - a[1]), c[0] - a[0]]);
      if ((m[0] - cx) * nn[0] + (m[1] - cy) * nn[1] < 0) nn = [-nn[0], -nn[1]];
      const d = 20 + Math.abs(nn[0]) * String(lab).length * 4.2;
      s += T(m[0] + nn[0] * d, m[1] + nn[1] * d, lab, { b: bold(lab), s: 17 });
    });
    (o.right || []).forEach(i => { s += angleMark(p[i], p[(i + n - 1) % n], p[(i + 1) % n], null, true); });
    Object.keys(o.angles || {}).forEach(i => { i = +i; s += angleMark(p[i], p[(i + n - 1) % n], p[(i + 1) % n], o.angles[i]); });
    (o.verts || []).forEach((lab, i) => { if (!lab) return; const v = norm([p[i][0] - cx, p[i][1] - cy]); s += T(p[i][0] + v[0] * 18, p[i][1] + v[1] * 18, lab, { b: 1, s: 16 }); });
    (o.dots || []).forEach(d => { const q = f(d.at), v = norm([q[0] - cx, q[1] - cy]); s += `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="currentColor"/>` + (d.label ? T(q[0] + v[0] * 18, q[1] + v[1] * 18, d.label, { b: 1, s: 16 }) : ''); });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Shape diagram'}">${s}</svg>`;
  };

  /* right-angled triangle: o.base, o.height (lengths for the shape), labels lb, lh, lc (hypotenuse), o.ang = label of the angle at the far end of the base, o.flip mirrors it */
  D.rt = o => {
    let b = o.base || 4, h = o.height || 3; const sx = o.flip ? -1 : 1;
    if (b / h > 2.4) h = b / 2.4; else if (b / h < 0.75) b = h * 0.75;
    const pts = [[0, 0], [sx * b, 0], [0, h]];
    const ang = {}; if (o.ang != null) ang[1] = o.ang; if (o.angTop != null) ang[2] = o.angTop;
    return D.poly({ pts, sides: [o.lb, o.lc, o.lh], right: [0], angles: ang, aria: o.aria || 'Right-angled triangle' });
  };

  /* circle with a radius or diameter drawn and labelled */
  D.circle = o => {
    o = o || {};
    const cx = 210, cy = 125, R = 95;
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" class="d-line d-soft"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>`;
    if (o.kind === 'd') s += `<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" class="d-line"/>` + T(cx, cy - 16, o.label || 'diameter', { b: bold(o.label), s: 17 });
    else s += `<line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" class="d-line"/>` + T(cx + R / 2, cy - 16, o.label || 'radius', { b: bold(o.label), s: 17 });
    if (o.half) s = `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} Z" class="d-line d-soft"/>` + `<line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" class="d-line"/>` + T(cx, cy + 20, o.label, { b: bold(o.label), s: 17 });
    return `<svg viewBox="0 0 420 250" role="img" aria-label="Circle">${s}</svg>`;
  };

  /* circle parts, for notes */
  D.circleParts = () => {
    const cx = 200, cy = 130, R = 100, a = Math.PI * 1.25, ch1 = [cx + R * Math.cos(2.6), cy + R * Math.sin(2.6)], ch2 = [cx + R * Math.cos(0.55), cy + R * Math.sin(0.55)];
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Parts of a circle: centre, radius, diameter, chord, circumference">
      <circle cx="${cx}" cy="${cy}" r="${R}" class="d-line d-soft"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>
      <line x1="${cx}" y1="${cy}" x2="${cx + R * Math.cos(a)}" y2="${cy + R * Math.sin(a)}" class="d-line" style="color:var(--d2)"/>
      <line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" class="d-line" style="color:var(--d1)"/>
      <line x1="${ch1[0]}" y1="${ch1[1]}" x2="${ch2[0]}" y2="${ch2[1]}" class="d-line" style="color:var(--d3)"/>
      ${T(cx - 18, cy - 48, 'radius', { s: 15 })}${T(cx + 50, cy - 12, 'diameter', { s: 15 })}${T(cx + 10, cy + 72, 'chord', { s: 15 })}${T(cx + 10, cy + 14, 'centre', { s: 13 })}
      ${T(cx + 150, cy - 85, 'circumference', { s: 15 })}<line x1="${cx + 105}" y1="${cy - 78}" x2="${cx + 72}" y2="${cy - 70}" class="d-thin"/></svg>`;
  };

  /* cuboid drawn in 3D with labels on length, width and height */
  D.cuboid = o => {
    o = o || {};
    const x = 70, y = o.cube ? 72 : 100, w = o.cube ? 140 : 210, h = o.cube ? 140 : 110, dx = 70, dy = -50;
    const f = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    const sh = p => [p[0] + dx, p[1] + dy];
    let s = `<polygon points="${f.map(P).join(' ')}" class="d-line d-soft"/>`;
    s += `<polygon points="${[f[0], sh(f[0]), sh(f[1]), f[1]].map(P).join(' ')}" class="d-line d-soft"/>`;
    s += `<polygon points="${[f[1], sh(f[1]), sh(f[2]), f[2]].map(P).join(' ')}" class="d-line d-soft"/>`;
    s += `<path d="M${P(f[3])} L${P(sh(f[3]))} L${P(sh(f[2]))} M${P(sh(f[3]))} L${P(sh(f[0]))}" class="d-dash" opacity=".5"/>`;
    if (o.diag) s += `<line x1="${f[3][0]}" y1="${f[3][1]}" x2="${sh(f[1])[0]}" y2="${sh(f[1])[1]}" class="d-line" style="color:var(--d1)"/><line x1="${f[3][0]}" y1="${f[3][1]}" x2="${sh(f[2])[0]}" y2="${sh(f[2])[1]}" class="d-dash" style="color:var(--d2)"/>` + (o.ang ? T(f[3][0] + 52, f[3][1] - 14, o.ang, { b: 1, s: 16 }) : '');
    if (o.l) s += T(x + w / 2, y + h + 22, o.l, { b: bold(o.l) });
    if (o.h) s += T(x - 12, y + h / 2, o.h, { a: 'end', b: bold(o.h) });
    if (o.w) s += T(x + w + dx / 2 + 14, y + h + dy / 2 + 12, o.w, { a: 'start', b: bold(o.w) });
    return `<svg viewBox="0 0 420 250" role="img" aria-label="Cuboid">${s}</svg>`;
  };

  /* cylinder with radius and height labels */
  D.cylinder = o => {
    o = o || {};
    const cx = 210, top = 55, bot = 200, rx = 80, ry = 22;
    let s = `<path d="M${cx - rx} ${top} L${cx - rx} ${bot} A${rx} ${ry} 0 0 0 ${cx + rx} ${bot} L${cx + rx} ${top}" class="d-line d-soft"/>
      <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" class="d-line d-soft"/>
      <path d="M${cx - rx} ${bot} A${rx} ${ry} 0 0 1 ${cx + rx} ${bot}" class="d-dash" opacity=".5"/>
      <line x1="${cx}" y1="${top}" x2="${cx + rx}" y2="${top}" class="d-line"/><circle cx="${cx}" cy="${top}" r="3" fill="currentColor"/>`;
    if (o.r) s += T(cx + rx / 2, top - 14, o.r, { b: bold(o.r), s: 16 });
    if (o.h) s += T(cx + rx + 12, (top + bot) / 2, o.h, { a: 'start', b: bold(o.h) });
    return `<svg viewBox="0 0 420 250" role="img" aria-label="Cylinder">${s}</svg>`;
  };

  /* triangular prism: right-angled triangle at the front, o.b base, o.h height, o.l length */
  D.triPrism = o => {
    o = o || {};
    const a = [110, 210], b = [250, 210], c = [110, 100], dx = 120, dy = -60, sh = p => [p[0] + dx, p[1] + dy];
    let s = `<polygon points="${[b, sh(b), sh(c), c].map(P).join(' ')}" class="d-line d-soft"/>`;
    s += `<polygon points="${[a, b, c].map(P).join(' ')}" class="d-line d-soft"/>`;
    s += `<path d="M${P(a)} L${P(sh(a))} L${P(sh(b))} M${P(sh(a))} L${P(sh(c))}" class="d-dash" opacity=".5"/>`;
    s += `<path d="M110 196 L124 196 L124 210" class="d-thin"/>`;
    if (o.b) s += T(180, 232, o.b, { b: bold(o.b) });
    if (o.h) s += T(98, 155, o.h, { a: 'end', b: bold(o.h) });
    if (o.l) s += T(250 + dx / 2 + 16, 210 + dy / 2 + 10, o.l, { a: 'start', b: bold(o.l) });
    return `<svg viewBox="0 0 420 250" role="img" aria-label="Triangular prism">${s}</svg>`;
  };

  /* rays from a point. o.dirs = directions in degrees (anticlockwise from east), o.labels[i] = angle between dirs[i] and dirs[i+1] (last one wraps round if o.full) */
  D.rays = o => {
    const cx = 210, cy = o.full ? 125 : 165, L = 125;
    const pt = (deg, r) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
    let s = '';
    if (o.straight) s += `<line x1="${cx - L - 20}" y1="${cy}" x2="${cx + L + 20}" y2="${cy}" class="d-line"/>`;
    o.dirs.forEach(d => { const e = pt(d, L); s += `<line x1="${cx}" y1="${cy}" x2="${e[0]}" y2="${e[1]}" class="d-line"/>`; });
    const k = o.dirs.length;
    o.labels.forEach((lab, i) => {
      if (lab == null) return;
      const d1 = o.dirs[i], d2 = i + 1 < k ? o.dirs[i + 1] : o.dirs[0] + 360, mid = (d1 + d2) / 2, rr = 26 + (i % 2) * 8;
      const p1 = pt(d1, rr), p2 = pt(d2, rr);
      s += `<path d="M${P(p1)} A${rr} ${rr} 0 ${d2 - d1 > 180 ? 1 : 0} 0 ${P(p2)}" class="d-thin"/>`;
      const q = pt(mid, 58 + String(lab).length * 3.2 + (d2 - d1 < 40 ? 22 : 0));
      s += T(q[0], q[1], lab, { b: bold(lab), s: 17 });
    });
    s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>`;
    return `<svg viewBox="0 0 420 ${o.full ? 250 : 190}" role="img" aria-label="Angles at a point">${s}</svg>`;
  };

  /* two parallel lines cut by a transversal. o.theta = acute angle; o.labels = { pos: label }.
     Positions 0–3 at the top crossing, 4–7 at the bottom: 0 top-right, 1 top-left, 2 bottom-left, 3 bottom-right. */
  D.parallel = o => {
    const th = (o.theta || 60) * Math.PI / 180, y1 = 70, y2 = 185;
    const x1 = 250, x2 = x1 - (y2 - y1) / Math.tan(th);
    let s = `<line x1="20" y1="${y1}" x2="400" y2="${y1}" class="d-line"/><line x1="20" y1="${y2}" x2="400" y2="${y2}" class="d-line"/>`;
    s += `<path d="M330 ${y1 - 7} l8 7 l-8 7 M330 ${y2 - 7} l8 7 l-8 7" class="d-line"/>`;
    const ext = 55, ux = Math.cos(th), uy = -Math.sin(th);
    s += `<line x1="${x2 - ux * ext}" y1="${y2 - uy * ext}" x2="${x1 + ux * ext}" y2="${y1 + uy * ext}" class="d-line"/>`;
    const deg = o.theta || 60, mids = [deg / 2, (deg + 180) / 2, 180 + deg / 2, (180 + deg + 360) / 2], from = [0, deg, 180, 180 + deg], to = [deg, 180, 180 + deg, 360];
    Object.keys(o.labels || {}).forEach(k => {
      k = +k; const cx = k < 4 ? x1 : x2, cy = k < 4 ? y1 : y2, j = k % 4;
      const pt = (dd, r) => [cx + r * Math.cos(dd * Math.PI / 180), cy - r * Math.sin(dd * Math.PI / 180)];
      const rr = 20, span = to[j] - from[j];
      s += `<path d="M${P(pt(from[j], rr))} A${rr} ${rr} 0 0 0 ${P(pt(to[j], rr))}" class="d-thin"/>`;
      const q = pt(mids[j], span < 70 ? 52 : 38);
      s += T(q[0], q[1], o.labels[k], { b: bold(o.labels[k]), s: 16 });
    });
    return `<svg viewBox="0 0 420 250" role="img" aria-label="Parallel lines crossed by a straight line">${s}</svg>`;
  };

  /* coordinate grid. o.x = [min,max], o.y = [min,max]; o.shapes = [{ pts, cls, label }];
     o.lines = [{ m, c } or { x } or { y } , label]; o.points = [{ x, y, label }]; o.path = [[x,y]…] joined line */
  D.grid = o => {
    const [x0, x1] = o.x, [y0, y1] = o.y, W = o.W || 420, pad = 28;
    const u = Math.min((W - 2 * pad) / (x1 - x0), 320 / (y1 - y0)), H = (y1 - y0) * u + 2 * pad;
    const X = x => pad + (x - x0) * u, Y = y => H - pad - (y - y0) * u;
    let s = '';
    for (let x = x0; x <= x1; x++) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" class="d-thin" opacity=".25"/>`;
    for (let y = y0; y <= y1; y++) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" class="d-thin" opacity=".25"/>`;
    if (x0 <= 0 && x1 >= 0) s += `<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1)}" class="d-line"/>` + T(X(0) + 12, Y(y1) - 12, 'y', { s: 15, b: 1 });
    if (y0 <= 0 && y1 >= 0) s += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1)}" y2="${Y(0)}" class="d-line"/>` + T(X(x1) + 12, Y(0), 'x', { s: 15, b: 1 });
    const step = (x1 - x0) > 12 ? 2 : 1;
    for (let x = x0; x <= x1; x++) if (x && x % step === 0) s += T(X(x), Y(Math.max(y0, Math.min(0, y1))) + 14, MX.n(x), { s: 11 });
    for (let y = y0; y <= y1; y++) if (y && y % step === 0) s += T(X(Math.max(x0, Math.min(0, x1))) - 10, Y(y), MX.n(y), { s: 11, a: 'end' });
    (o.shapes || []).forEach(sh => {
      s += `<polygon points="${sh.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" class="d-line ${sh.cls || 'd-p'}" fill-opacity=".55"/>`;
      if (sh.label) { const cx = sh.pts.reduce((a, p) => a + p[0], 0) / sh.pts.length, cy = sh.pts.reduce((a, p) => a + p[1], 0) / sh.pts.length; s += T(X(cx), Y(cy), sh.label, { b: 1, s: 17 }); }
    });
    (o.lines || []).forEach(l => {
      let a, c;
      if (l.x != null) { a = [l.x, y0]; c = [l.x, y1]; } else if (l.y != null) { a = [x0, l.y]; c = [x1, l.y]; }
      else { // clip y = mx + c to the box
        const ptsL = [];
        [x0, x1].forEach(x => { const y = l.m * x + l.c; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) ptsL.push([x, y]); });
        if (l.m) [y0, y1].forEach(y => { const x = (y - l.c) / l.m; if (x > x0 && x < x1) ptsL.push([x, y]); });
        ptsL.sort((p, q) => p[0] - q[0]); a = ptsL[0]; c = ptsL[ptsL.length - 1];
      }
      if (!a || !c) return;
      s += `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(c[0])}" y2="${Y(c[1])}" class="${l.dash ? 'd-dash' : 'd-line'}" style="color:${l.color || 'var(--d2)'}"/>`;
      if (l.label) s += T(X(c[0]) - 6, Y(c[1]) + (l.x != null ? 14 : -14), l.label, { a: 'end', s: 15, b: 1 });
    });
    if (o.path) s += `<polyline points="${o.path.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" class="d-line" style="color:var(--d1)"/>`;
    (o.curves || []).forEach(cv => { // y = f(x), broken where it leaves the box
      let seg = [], segs = [];
      for (let k = 0; k <= 240; k++) {
        const x = x0 + (x1 - x0) * k / 240, y = cv.f(x);
        if (isFinite(y) && y >= y0 - 0.05 && y <= y1 + 0.05) seg.push(X(x).toFixed(1) + ',' + Y(y).toFixed(1)); else { if (seg.length > 1) segs.push(seg); seg = []; }
      }
      if (seg.length > 1) segs.push(seg);
      segs.forEach(g => { s += `<polyline points="${g.join(' ')}" class="${cv.dash ? 'd-dash' : 'd-line'}" style="color:${cv.color || 'var(--d1)'}"/>`; });
      if (cv.label && cv.at) s += T(X(cv.at[0]), Y(cv.at[1]), cv.label, { s: 15, b: 1 });
    });
    (o.arrows || []).forEach(a => {
      s += `<line x1="${X(a.from[0])}" y1="${Y(a.from[1])}" x2="${X(a.to[0])}" y2="${Y(a.to[1])}" class="d-line" style="color:${a.color || 'var(--d2)'}" marker-end="url(#mah)"/>`;
      if (a.label) { const mx = (a.from[0] + a.to[0]) / 2, my = (a.from[1] + a.to[1]) / 2, nn = norm([-(a.to[1] - a.from[1]), a.to[0] - a.from[0]]); s += T(X(mx) - nn[0] * 16, Y(my) + nn[1] * 16 - 0, a.label, { s: 16, b: 1 }); }
    });
    (o.points || []).forEach(p => { s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" class="d-o"/>`; if (p.label) s += T(X(p.x) + 8, Y(p.y) - 14, p.label, { a: 'start', s: 14, b: 1 }); });
    return `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${o.aria || 'Coordinate grid'}">${o.arrows ? arrowDefs : ''}${s}</svg>`;
  };

  /* a line graph with labelled axes, e.g. a distance–time graph. o.xmax, o.ymax, o.xstep, o.ystep, o.xlab, o.ylab, o.pts */
  D.graph = o => {
    const W = 440, H = 280, L = 62, B = 46, R = 16, Tp = 16;
    const X = x => L + x / o.xmax * (W - L - R), Y = y => H - B - y / o.ymax * (H - B - Tp);
    let s = '';
    for (let x = 0; x <= o.xmax + 1e-9; x += o.xstep) s += `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(o.ymax)}" class="d-thin" opacity=".25"/>` + T(X(x), Y(0) + 15, o.xfmt ? o.xfmt(x) : MX.n(x), { s: 12 });
    for (let y = 0; y <= o.ymax + 1e-9; y += o.ystep) s += `<line x1="${X(0)}" y1="${Y(y)}" x2="${X(o.xmax)}" y2="${Y(y)}" class="d-thin" opacity=".25"/>` + T(X(0) - 8, Y(y), MX.n(y), { s: 12, a: 'end' });
    s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(o.xmax)}" y2="${Y(0)}" class="d-line"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(o.ymax)}" class="d-line"/>`;
    s += T((L + W - R) / 2, H - 10, o.xlab, { s: 14, b: 1 }) + `<text x="16" y="${(H - B) / 2}" text-anchor="middle" font-size="14" font-weight="700" transform="rotate(-90 16 ${(H - B) / 2})">${o.ylab}</text>`;
    s += `<polyline points="${o.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" class="d-line" style="color:var(--d1);stroke-width:${o.thin ? 2.5 : 3.5}"/>`;
    (o.guides || []).forEach(g => { s += `<path d="M${X(g[0])} ${Y(0)} L${X(g[0])} ${Y(g[1])} L${X(0)} ${Y(g[1])}" class="d-dash" style="color:var(--d3)"/>`; });
    (o.labels || []).forEach(l => { s += T(X(l[0]), Y(l[1]), l[2], { s: 15, b: 1 }); });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Graph'}">${s}</svg>`;
  };

  /* number line for inequalities. o.from, o.to; o.marks = [{ v, closed }]; o.shade = [a, b] (use null for an arrow off the end) */
  D.numline = o => {
    const W = 440, L = 30, R = 30, y = 60, X = v => L + (v - o.from) / (o.to - o.from) * (W - L - R);
    let s = `<line x1="${L - 15}" y1="${y}" x2="${W - R + 15}" y2="${y}" class="d-line" marker-start="url(#mah)" marker-end="url(#mah)"/>`;
    for (let v = o.from; v <= o.to; v++) s += `<line x1="${X(v)}" y1="${y - 7}" x2="${X(v)}" y2="${y + 7}" class="d-line"/>` + T(X(v), y + 26, MX.n(v), { s: 14 });
    if (o.shade) { const a = o.shade[0] == null ? L - 12 : X(o.shade[0]), b = o.shade[1] == null ? W - R + 12 : X(o.shade[1]); s += `<line x1="${a}" y1="${y - 22}" x2="${b}" y2="${y - 22}" class="d-line" style="color:var(--d1);stroke-width:4" ${o.shade[0] == null ? 'marker-start="url(#mah)"' : ''} ${o.shade[1] == null ? 'marker-end="url(#mah)"' : ''}/>`; }
    (o.marks || []).forEach(m => { s += `<circle cx="${X(m.v)}" cy="${y - 22}" r="8" stroke="currentColor" stroke-width="2.5" style="fill:${m.closed ? 'currentColor' : 'var(--card)'}"/>`; });
    return `<svg viewBox="0 0 ${W} 100" role="img" aria-label="Number line">${arrowDefs}${s}</svg>`;
  };

  /* a probability scale for notes */
  D.probScale = () => {
    const X = v => 40 + v * 360;
    let s = `<line x1="40" y1="60" x2="400" y2="60" class="d-line"/>`;
    [[0, '0', 'impossible'], [0.25, '{1/4}', 'unlikely'], [0.5, '{1/2}', 'even chance'], [0.75, '', 'likely'], [1, '1', 'certain']].forEach(([v, lab, w]) => {
      s += `<line x1="${X(v)}" y1="50" x2="${X(v)}" y2="70" class="d-line"/>` + T(X(v), 34, w, { s: 14 }) + (lab ? T(X(v), 90, lab.replace(/[{}]/g, ''), { s: 15, b: 1 }) : '');
    });
    return `<svg viewBox="0 0 440 110" role="img" aria-label="Probability scale from 0, impossible, to 1, certain">${s}</svg>`;
  };
})(window.SUBJECT.diagrams);

/* ---------------------------------------------------------------- IGCSE diagrams */
(function (D) {
  const T = D._T;
  const bold = t => /^[?a-zθ]$|\?/.test(String(t));
  const P = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  const norm = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const svg = (w, h, aria, s) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${s}</svg>`;

  /* Venn diagram. o.n = [only A, A and B, only B, neither] (any can be ''), o.A / o.B names, o.shade = 'A'|'B'|'AnB'|'AuB'|"A'"|'AnB\'' */
  D.venn = o => {
    const n = o.n || ['', '', '', ''], ax = 165, bx = 255, cy = 128, R = 82;
    const id = 'v' + Math.random().toString(36).slice(2, 7);
    let s = `<defs><clipPath id="${id}a"><circle cx="${ax}" cy="${cy}" r="${R}"/></clipPath><clipPath id="${id}b"><circle cx="${bx}" cy="${cy}" r="${R}"/></clipPath></defs>`;
    const sh = o.shade;
    if (sh === "A'" || sh === "AuB'") s += `<rect x="20" y="20" width="380" height="220" class="d-p" fill-opacity=".55"/>`;
    if (sh === "A'") s += `<circle cx="${ax}" cy="${cy}" r="${R}" style="fill:var(--card)"/>`;
    if (sh === "AuB'") s += `<circle cx="${ax}" cy="${cy}" r="${R}" style="fill:var(--card)"/><circle cx="${bx}" cy="${cy}" r="${R}" style="fill:var(--card)"/>`;
    if (sh === 'A' || sh === 'AuB') s += `<circle cx="${ax}" cy="${cy}" r="${R}" class="d-p" fill-opacity=".55"/>`;
    if (sh === 'B' || sh === 'AuB') s += `<circle cx="${bx}" cy="${cy}" r="${R}" class="d-p" fill-opacity=".55"/>`;
    if (sh === 'AnB') s += `<circle cx="${bx}" cy="${cy}" r="${R}" clip-path="url(#${id}a)" class="d-p" fill-opacity=".55"/>`;
    s += `<rect x="20" y="20" width="380" height="220" class="d-line" fill="none"/><circle cx="${ax}" cy="${cy}" r="${R}" class="d-line" fill="none"/><circle cx="${bx}" cy="${cy}" r="${R}" class="d-line" fill="none"/>`;
    s += T(36, 38, 'ℰ', { s: 18, b: 1 }) + T(ax - 62, cy - 78, o.A || 'A', { s: 18, b: 1 }) + T(bx + 62, cy - 78, o.B || 'B', { s: 18, b: 1 });
    s += T(ax - 40, cy, n[0], { s: 18, b: bold(n[0]) }) + T((ax + bx) / 2, cy, n[1], { s: 18, b: bold(n[1]) }) + T(bx + 40, cy, n[2], { s: 18, b: bold(n[2]) }) + T(370, 222, n[3], { s: 18, b: bold(n[3]) });
    return svg(420, 260, o.aria || 'Venn diagram', s);
  };

  /* circle theorem diagrams. o.pts = { A: degrees round the circle, … }; o.O = true shows the centre O;
     o.segs = [['A','B'], …] (use 'O' for the centre); o.tangent = { at: 'A', ends: ['S','T'] };
     o.angles = [{ v: 'B', a: 'A', c: 'C', label: 'x', right }] marks angle ABC */
  D.circ = o => {
    const cx = 210, cy = 132, R = 100, at = {};
    Object.keys(o.pts).forEach(k => { const d = o.pts[k] * Math.PI / 180; at[k] = [cx + R * Math.cos(d), cy - R * Math.sin(d)]; });
    at.O = [cx, cy];
    if (o.tangent) {
      const p = at[o.tangent.at], u = norm([-(p[1] - cy), p[0] - cx]);
      at[o.tangent.ends[0]] = [p[0] + u[0] * 120, p[1] + u[1] * 120]; at[o.tangent.ends[1]] = [p[0] - u[0] * 120, p[1] - u[1] * 120];
    }
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" class="d-line d-soft"/>`;
    if (o.tangent) { const [a, c] = o.tangent.ends.map(k => at[k]); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" class="d-line" style="color:var(--d2)"/>`; }
    (o.segs || []).forEach(([a, c]) => { s += `<line x1="${at[a][0]}" y1="${at[a][1]}" x2="${at[c][0]}" y2="${at[c][1]}" class="d-line"/>`; });
    (o.angles || []).forEach(g => {
      const v = at[g.v], u1 = norm([at[g.a][0] - v[0], at[g.a][1] - v[1]]), u2 = norm([at[g.c][0] - v[0], at[g.c][1] - v[1]]);
      if (g.right) { const k = 13, p1 = [v[0] + u1[0] * k, v[1] + u1[1] * k], p3 = [v[0] + u2[0] * k, v[1] + u2[1] * k]; s += `<path d="M${P(p1)} L${P([p1[0] + u2[0] * k, p1[1] + u2[1] * k])} L${P(p3)}" class="d-thin"/>`; }
      else { const rr = 20, cross = u1[0] * u2[1] - u1[1] * u2[0]; s += `<path d="M${P([v[0] + u1[0] * rr, v[1] + u1[1] * rr])} A${rr} ${rr} 0 0 ${cross > 0 ? 1 : 0} ${P([v[0] + u2[0] * rr, v[1] + u2[1] * rr])}" class="d-thin" style="color:var(--d1)"/>`; }
      if (g.label) { const bis = norm([u1[0] + u2[0], u1[1] + u2[1]]), narrow = u1[0] * u2[0] + u1[1] * u2[1] > 0.75, dd = 34 + Math.max(0, String(g.label).length - 2) * 4 + (narrow ? 16 : 0); s += T(v[0] + bis[0] * dd, v[1] + bis[1] * dd, g.label, { b: bold(g.label), s: 15 }); }
    });
    Object.keys(at).forEach(k => {
      if (k === 'O' && !o.O) return;
      if (k === 'O') { s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>` + T(cx + (o.Olab || [12, 14])[0], cy + (o.Olab || [12, 14])[1], 'O', { s: 15, b: 1 }); return; }
      if (o.tangent && o.tangent.ends.includes(k)) { const p = at[k]; s += T(p[0] + (p[0] > cx ? 10 : -10), p[1] - 10, k, { s: 15, b: 1 }); return; }
      const u = norm([at[k][0] - cx, at[k][1] - cy]); s += T(at[k][0] + u[0] * 16, at[k][1] + u[1] * 16, k, { s: 15, b: 1 });
    });
    return svg(420, 264, o.aria || 'Circle theorem diagram', s);
  };

  /* sector with radius and angle */
  D.sector = o => {
    const cx = 210, cy = 135, R = 105, a = o.angle, st = 90 + a / 2, en = 90 - a / 2;
    const pt = d => [cx + R * Math.cos(d * Math.PI / 180), cy - R * Math.sin(d * Math.PI / 180)];
    const p1 = pt(st), p2 = pt(en);
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" class="d-dash" opacity=".35"/><path d="M${cx} ${cy} L${P(p1)} A${R} ${R} 0 ${a > 180 ? 1 : 0} 1 ${P(p2)} Z" class="d-line d-soft"/>`;
    const rr = 22, q1 = [cx + rr * Math.cos(st * Math.PI / 180), cy - rr * Math.sin(st * Math.PI / 180)], q2 = [cx + rr * Math.cos(en * Math.PI / 180), cy - rr * Math.sin(en * Math.PI / 180)];
    s += `<path d="M${P(q1)} A${rr} ${rr} 0 ${a > 180 ? 1 : 0} 1 ${P(q2)}" class="d-thin"/>`;
    const lab = a > 200 ? [cx, cy + 40] : [cx, cy - 40];
    if (o.ang) s += T(lab[0], lab[1], o.ang, { b: bold(o.ang), s: 16 });
    if (o.r) { const m = [(cx + p2[0]) / 2, (cy + p2[1]) / 2], nn = norm([p2[1] - cy, -(p2[0] - cx)]); s += T(m[0] + nn[0] * 18 + 8, m[1] + nn[1] * 18, o.r, { b: bold(o.r), s: 16 }); }
    return svg(420, 270, o.aria || 'Sector of a circle', s);
  };

  /* cone, sphere and hemisphere */
  D.cone = o => {
    const cx = 210, top = 30, base = 200, rx = 85, ry = 22;
    let s = `<path d="M${cx - rx} ${base} L${cx} ${top} L${cx + rx} ${base} A${rx} ${ry} 0 0 1 ${cx - rx} ${base}" class="d-line d-soft"/><path d="M${cx - rx} ${base} A${rx} ${ry} 0 0 1 ${cx + rx} ${base}" class="d-dash" opacity=".5"/>`;
    s += `<line x1="${cx}" y1="${top}" x2="${cx}" y2="${base}" class="d-dash"/><line x1="${cx}" y1="${base}" x2="${cx + rx}" y2="${base}" class="d-line"/><path d="M${cx} ${base - 12} L${cx + 12} ${base - 12} L${cx + 12} ${base}" class="d-thin"/>`;
    if (o.h) s += T(cx - 12, (top + base) / 2 + 10, o.h, { a: 'end', b: bold(o.h) });
    if (o.r) s += T(cx + rx / 2, base + 30, o.r, { b: bold(o.r) });
    if (o.l) s += T(cx + rx / 2 + 26, (top + base) / 2 - 8, o.l, { a: 'start', b: bold(o.l) });
    return svg(420, 250, 'Cone', s);
  };
  D.sphere = o => {
    o = o || {}; const cx = 210, cy = o.half ? 160 : 125, R = 95;
    let s = o.half ? `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} A${R} 24 0 0 1 ${cx - R} ${cy}" class="d-line d-soft"/><path d="M${cx - R} ${cy} A${R} 24 0 0 1 ${cx + R} ${cy}" class="d-line"/>`
      : `<circle cx="${cx}" cy="${cy}" r="${R}" class="d-line d-soft"/><path d="M${cx - R} ${cy} A${R} 24 0 0 0 ${cx + R} ${cy}" class="d-line"/><path d="M${cx - R} ${cy} A${R} 24 0 0 1 ${cx + R} ${cy}" class="d-dash" opacity=".5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="3" fill="currentColor"/><line x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}" class="d-line" style="color:var(--d2)"/>`;
    if (o.r) s += T(cx + R / 2, cy - 14, o.r, { b: bold(o.r) });
    return svg(420, o.half ? 210 : 250, o.half ? 'Hemisphere' : 'Sphere', s);
  };

  /* histogram. o.bars = [[from, to, frequency density]], o.xmax, o.ymax, o.xstep, o.ystep, o.xlab */
  D.hist = o => {
    const W = 440, H = 280, L = 62, B = 46, R = 16, Tp = 16, x0 = o.xmin || 0;
    const X = x => L + (x - x0) / (o.xmax - x0) * (W - L - R), Y = y => H - B - y / o.ymax * (H - B - Tp);
    let s = '';
    for (let x = x0; x <= o.xmax + 1e-9; x += o.xstep) s += T(X(x), Y(0) + 15, MX.n(x), { s: 12 });
    for (let y = 0; y <= o.ymax + 1e-9; y += o.ystep) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(o.xmax)}" y2="${Y(y)}" class="d-thin" opacity=".25"/>` + T(X(x0) - 8, Y(y), MX.n(y), { s: 12, a: 'end' });
    o.bars.forEach(([a, c, d]) => { if (d != null) s += `<rect x="${X(a)}" y="${Y(d)}" width="${X(c) - X(a)}" height="${Y(0) - Y(d)}" class="d-line d-p" fill-opacity=".6"/>`; });
    s += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(o.xmax)}" y2="${Y(0)}" class="d-line"/><line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x0)}" y2="${Y(o.ymax)}" class="d-line"/>`;
    s += T((L + W - R) / 2, H - 10, o.xlab, { s: 14, b: 1 }) + `<text x="16" y="${(H - B) / 2}" text-anchor="middle" font-size="14" font-weight="700" transform="rotate(-90 16 ${(H - B) / 2})">Frequency density</text>`;
    return svg(W, H, o.aria || 'Histogram', s);
  };

  /* two-stage tree diagram. o.p = [label, label] for the first branches; o.q = [[label, label], [label, label]]; o.names = [first stage names], o.names2 = [second stage names] */
  D.tree = o => {
    const root = [24, 140], mid = [[150, 72], [150, 208]], ends = [[[300, 36], [300, 108]], [[300, 172], [300, 244]]];
    let s = '';
    const br = (a, c, lab, up) => {
      s += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0] - 14}" y2="${c[1]}" class="d-line"/>`;
      const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
      if (lab != null) s += T(m[0] - 4, m[1] + (up ? -16 : 18), lab, { s: 15, b: bold(lab) });
    };
    [0, 1].forEach(i => {
      br(root, mid[i], o.p[i], i === 0); s += T(mid[i][0], mid[i][1], o.names[i], { s: 15, b: 1 });
      [0, 1].forEach(j => { br([mid[i][0] + 12, mid[i][1]], ends[i][j], o.q[i][j], j === 0); s += T(ends[i][j][0] + 2, ends[i][j][1], (o.names2 || o.names)[j], { s: 15, b: 1, a: 'start' }); });
    });
    s += T(338, 16, o.head || '', { s: 13 });
    return svg(400, 262, o.aria || 'Tree diagram', s);
  };
})(window.SUBJECT.diagrams);
