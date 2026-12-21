/* Maths – extra diagrams for the notes, Year 9 topics (IGCSE ones are in note-diagrams-2.js).
   Loaded after all the topic files. add(topic id, note number counting from 0, start of its heading, drawing, caption)
   hangs a picture on a note that has none. The heading is checked, so a note that moves can't get the wrong picture.
   Each picture uses the same numbers as the worked example in its note. */
window.MD = (function () {
  const D = window.SUBJECT.diagrams, T = D._T;
  const BY = {}; window.SUBJECT.parts.forEach(p => p.sections.forEach(s => { BY[s.id] = s; }));
  const c1 = 'var(--d1)', c2 = 'var(--d2)', c3 = 'var(--d3)', c4 = 'var(--d4)';
  const defs = '<defs><marker id="mah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  const svg = (w, h, aria, s) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${s.includes('#mah') ? defs : ''}${s}</svg>`;
  const B = (x, y, t, s, a) => T(x, y, t, { b: 1, s: s || 16, a }); // bold text
  const N = (x, y, t, s, a) => T(x, y, t, { s: s || 14, a });       // normal text
  const st = o => ` class="${o && o.dash ? 'd-dash' : 'd-line'}" style="${o && o.c ? 'color:' + o.c + ';' : ''}${o && o.w ? 'stroke-width:' + o.w + ';' : ''}"${o && o.ar ? ' marker-end="url(#mah)"' : ''}${o && o.op ? ` opacity="${o.op}"` : ''}`;
  const L = (x1, y1, x2, y2, o) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${st(o)}/>`;
  const PA = (d, o) => `<path d="${d}"${st(o)}/>`;
  const half = cls => cls && cls !== 'd-soft' && cls !== 'd-card' ? ' fill-opacity=".5"' : '';
  const box = (x, y, w, h, cls, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" class="d-line ${cls || ''}"${half(cls)}/>`;
  const poly = (pts, cls) => `<polygon points="${pts.map(p => p.map(v => +v.toFixed(1)).join(',')).join(' ')}" class="d-line ${cls || 'd-soft'}"${half(cls)}/>`;
  const dot = (x, y, cls, r) => `<circle cx="${x}" cy="${y}" r="${r || 4}" class="${cls || ''}"${cls ? '' : ' fill="currentColor"'}/>`;
  const ring = (x, y, r, cls) => `<circle cx="${x}" cy="${y}" r="${r}" class="d-line ${cls || ''}"${half(cls)}/>`;
  const frac = (x, y, a, b, s) => { s = s || 16; const w = Math.max(String(a).length, String(b).length) * s * .36 + 3; return B(x, y - s * .68, a, s) + `<line x1="${x - w}" y1="${y}" x2="${x + w}" y2="${y}" class="d-thin"/>` + B(x, y + s * .76, b, s); };
  /* a bar cut into n equal cells; on = how many are shaded, or a function of the cell number giving a class; lab = text in each cell */
  const bar = (x, y, w, h, n, on, cls, lab) => Array.from({ length: n }, (_, i) => box(x + w / n * i, y, w / n, h, typeof on === 'function' ? on(i) : i < on ? cls || 'd-p' : 'd-card') + (lab ? N(x + w / n * (i + .5), y + h / 2 + 1, typeof lab === 'function' ? lab(i) : lab, 14) : '')).join('');
  /* a bracket showing a total length, above (up) or below a bar */
  const span = (x1, x2, y, t, up) => { const k = up ? -8 : 8; return `<path d="M${x1 + 2} ${y} v${k} H${x2 - 2} v${-k}" class="d-thin"/>` + B((x1 + x2) / 2, y + k + (up ? -12 : 14), t, 15); };
  /* number line: from, to, ticks [[value, label]], seg [a, b] thick line, marks [{ v, open, label }], hops [[a, b, label, colour]] */
  const numl = (o, aria) => {
    const y = o.y || 90, X = v => 35 + (v - o.from) / (o.to - o.from) * 370;
    let s = L(18, y, 422, y, { ar: 1 });
    o.ticks.forEach(([v, l]) => { s += L(X(v), y - 7, X(v), y + 7) + N(X(v), y + 24, l == null ? MX.n(v) : l, 14); });
    if (o.seg) s += L(X(o.seg[0]), y, X(o.seg[1]), y, { c: c1, w: 6 });
    (o.marks || []).forEach(m => { s += `<circle cx="${X(m.v)}" cy="${y}" r="8" stroke="currentColor" stroke-width="2.5" style="fill:${m.open ? 'var(--card)' : 'currentColor'}"/>` + (m.label ? B(X(m.v), y - 24, m.label, 15) : ''); });
    (o.hops || []).forEach(([a, b, l, c]) => { const m = (X(a) + X(b)) / 2; s += PA(`M${X(a)} ${y - 10} Q${m} ${y - 84} ${X(b)} ${y - 10}`, { c, ar: 1 }) + B(m, y - 66, l, 15); });
    return svg(440, y + (o.low || 40), aria, s + (o.more ? o.more(X, y) : ''));
  };
  /* function machine: items alternate values and boxes; back = the same machine undone, read right to left */
  const machine = (items, back, aria) => {
    const n = items.length, bw = 64, gap = 420 / n, X = i => 10 + gap * (i + .5);
    const row = (it, y, left) => it.map((t, i) => {
      const isBox = i % 2 === 1, e = bw / 2 + 3, near = k => String(it[k]).length * 4.6 + 10; // arrows stop short of the text
      return (isBox ? box(X(i) - bw / 2, y - 22, bw, 44, 'd-p', 10) : '') + B(X(i), y + 1, t, isBox || t.length > 3 ? 15 : 18) +
        (i < n - 1 ? (left ? L(X(i + 1) - (isBox ? near(i + 1) : e), y, X(i) + (isBox ? e : near(i)), y, { ar: 1 }) : L(X(i) + (isBox ? e : near(i)), y, X(i + 1) - (isBox ? near(i + 1) : e), y, { ar: 1 })) : '');
    }).join('');
    return svg(440, back ? 150 : 74, aria, row(items, 37) + (back ? row(back, 112, true) : ''));
  };
  /* solids made of unit cubes: list of [x, y, z] (x goes right and down, y left and down, z up); k = edge length */
  const cubes = (list, ox, oy, k) => {
    const c = Math.cos(Math.PI / 6) * k, h = k / 2, at = (x, y, z) => [ox + (x - y) * c, oy + (x + y) * h - z * k];
    const face = (op, ...p) => { const q = p.map(v => v.map(n => n.toFixed(1)).join(',')).join(' '); return `<polygon points="${q}" class="d-line" style="fill:var(--card);stroke-width:2"/><polygon points="${q}" class="d-p" fill-opacity="${op}"/>`; };
    return list.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2])).map(([x, y, z]) =>
      face(.25, at(x, y, z + 1), at(x + 1, y, z + 1), at(x + 1, y + 1, z + 1), at(x, y + 1, z + 1)) +
      face(.5, at(x, y + 1, z + 1), at(x + 1, y + 1, z + 1), at(x + 1, y + 1, z), at(x, y + 1, z)) +
      face(.75, at(x + 1, y, z + 1), at(x + 1, y + 1, z + 1), at(x + 1, y + 1, z), at(x + 1, y, z))).join('');
  };
  const block = (a, b, c) => { const l = []; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) for (let z = 0; z < c; z++) l.push([x, y, z]); return l; };
  /* a little sketch graph: f drawn in the window r = [x min, x max, y min, y max], name and equation underneath */
  const mini = (x, y, w, h, f, r, label, sub, c) => {
    const X = v => x + (v - r[0]) / (r[1] - r[0]) * w, Y = v => y + h - (v - r[2]) / (r[3] - r[2]) * h;
    let s = L(x, Y(Math.max(r[2], 0)), x + w, Y(Math.max(r[2], 0))) + L(X(Math.max(r[0], 0)), y, X(Math.max(r[0], 0)), y + h), g = [];
    const flush = () => { if (g.length > 1) s += `<polyline points="${g.join(' ')}"${st({ c: c || c1, w: 3.5 })}/>`; g = []; };
    for (let k = 0; k <= 160; k++) { const v = r[0] + (r[1] - r[0]) * k / 160, q = f(v); if (isFinite(q) && q >= r[2] && q <= r[3]) g.push(X(v).toFixed(1) + ',' + Y(q).toFixed(1)); else flush(); }
    flush();
    return s + B(x + w / 2, y + h + 18, label, 15) + (sub ? N(x + w / 2, y + h + 38, sub, 14) : '');
  };
  /* angle arc at (x, y) from direction a1 to a2 (degrees anticlockwise from east), with a label */
  const ang = (x, y, a1, a2, r, t, lr, s) => {
    const p = (a, q) => [x + q * Math.cos(a * Math.PI / 180), y - q * Math.sin(a * Math.PI / 180)], a = p(a1, r), b = p(a2, r), m = p((a1 + a2) / 2, lr || r + 16);
    return `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${b[0].toFixed(1)} ${b[1].toFixed(1)}"${st({ c: c1 })}/>` + (t ? B(m[0], m[1], t, s || 15) : '');
  };
  /* a rectangle split into areas: o.cols, o.rows = [[label, size]…], o.cells = rows of labels, o.cls = colours by row */
  const area = (o, aria) => {
    let s = '', y = 40; const x0 = o.x || 110, cls = o.cls || [['d-p', 'd-o'], ['d-o', 'd-v']];
    o.rows.forEach((r, i) => {
      let x = x0;
      o.cols.forEach((c, j) => { s += box(x, y, c[1], r[1], cls[i][j]) + B(x + c[1] / 2, y + r[1] / 2 + 1, o.cells[i][j], 19); if (!i) s += B(x + c[1] / 2, 24, c[0], 18); x += c[1]; });
      s += B(x0 - 22, y + r[1] / 2, r[0], 18); y += r[1];
    });
    return svg(420, y + 12, aria, s);
  };
  /* text placed on a coordinate grid */
  const lab = (t, x, y) => ({ f: () => NaN, label: t, at: [x, y] });
  const add = (id, i, head, draw, caption) => {
    const n = BY[id] && BY[id].notes[i];
    if (!n || n.h.indexOf(head) !== 0 || n.diagram) { console.error('note diagram does not match its note:', id, i, head, n && n.h); return; }
    const key = 'nd_' + id + '_' + i; D[key] = draw; n.diagram = key; if (caption) n.caption = caption;
  };
  return { D, c1, c2, c3, c4, svg, B, N, L, PA, box, poly, dot, ring, frac, bar, span, numl, machine, cubes, block, mini, ang, area, lab, add };
})();

(function () {
  const { D, c1, c2, c3, svg, B, N, L, PA, box, poly, dot, ring, frac, bar, span, numl, machine, cubes, block, mini, ang, area, lab, add } = MD;

  /* ---------------------------------------------------------------- number */
  add('rounding', 0, 'Place value', () => {
    const d = [['3', '3,000'], ['4', '400'], ['5', '50'], ['6', '6'], ['7', '0.7'], ['8', '0.08']], X = i => 38 + i * 68 + (i > 3 ? 8 : 0);
    return svg(430, 122, '3,456.78 split up: 3,000 and 400 and 50 and 6 and 0.7 and 0.08', d.map((q, i) => box(X(i) - 21, 10, 42, 46, i > 3 ? 'd-o' : 'd-p', 6) + B(X(i), 34, q[0], 24) + L(X(i), 60, X(i), 86, { ar: 1 }) + B(X(i), 104, q[1], 15)).join('') + dot(280, 52));
  }, 'Each digit is worth the amount under it. Add them up and you get 3,456.78.');
  add('rounding', 1, 'Rounding to decimal', () => numl({ y: 66, from: 7.38, to: 7.39, ticks: [[7.38, '7.38'], [7.385, '7.385'], [7.39, '7.39']], marks: [{ v: 7.3862 }], more: (X, y) => B(X(7.3862), y - 46, '7.3862', 15) + N(X(7.385), y + 44, 'halfway', 13) + PA(`M${X(7.3862) + 8} ${y - 12} Q${X(7.3885)} ${y - 52} ${X(7.39) - 3} ${y - 10}`, { c: c1, ar: 1 }), low: 58 }, 'Number line from 7.38 to 7.39. 7.3862 is past halfway, so it rounds up to 7.39'),
    '7.3862 is past halfway, so it is closer to 7.39.');
  add('rounding', 4, 'Error intervals', () => numl({ y: 50, from: 7, to: 9, ticks: [[7], [7.5], [8], [8.5], [9]], seg: [7.5, 8.5], marks: [{ v: 7.5, label: 'included' }, { v: 8.5, open: 1, label: 'not included' }] }, 'Number line: every length from 7.5 up to 8.5 rounds to 8. 7.5 is included, 8.5 is not'),
    'Everything on the thick line rounds to 8. A **filled** circle means included. An **empty** circle means not included.');
  add('negatives', 0, 'Adding and subtracting', () => numl({ y: 84, from: -1, to: 10, ticks: [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => [v]), marks: [{ v: 5 }], hops: [[5, 2, '+ (−3)', c2], [5, 8, '− (−3)', c1]] }, 'Number line starting at 5. Adding −3 jumps left to 2. Subtracting −3 jumps right to 8'),
    'Start at 5. **Adding** −3 goes left to 2. **Subtracting** −3 goes right to 8.');
  add('primes', 0, 'Factors and multiples', () => {
    const f = [1, 2, 3, 4, 6, 12], X = i => 50 + i * 68, cs = [c1, c2, c3];
    return svg(440, 180, 'Factor pairs of 12: 1 and 12, 2 and 6, 3 and 4', [0, 1, 2].map(i => PA(`M${X(i)} 128 C${X(i)} ${i * 42 - 8} ${X(5 - i)} ${i * 42 - 8} ${X(5 - i)} 128`, { c: cs[i], w: 3 })).join('') + f.map((v, i) => ring(X(i), 150, 21, 'd-soft') + B(X(i), 151, v, 18)).join('') + B(220, 12, '1 × 12', 14) + B(220, 44, '2 × 6', 14) + B(220, 77, '3 × 4', 14));
  }, 'Factors come in pairs that multiply to make 12. Start at 1 and work inwards so that you don\'t miss any.');
  add('primes', 1, 'Prime numbers', () => {
    const pr = v => { if (v < 2) return false; for (let i = 2; i * i <= v; i++) if (v % i === 0) return false; return true; };
    return svg(420, 212, 'The numbers 1 to 50 in a grid with the primes shaded: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47', Array.from({ length: 50 }, (_, i) => { const x = 10 + i % 10 * 40, y = 6 + Math.floor(i / 10) * 40, p = pr(i + 1); return box(x, y, 40, 40, p ? 'd-p' : 'd-card') + (p ? B : N)(x + 20, y + 21, i + 1, 16); }).join(''));
  }, 'The shaded numbers are prime. **1 is not prime**: it has only one factor. **2** is the only even prime.');
  add('primes', 2, 'Prime factor decomposition', () => { // each step: [the prime, what is left to split]
    const steps = [[2, 180], [2, 90], [2, 45], [3, 15], [3, 5]], dx = 58, dy = 50; let x = 100, y = 20, s = B(x, y, 360, 19);
    steps.forEach(([p, q], i) => {
      const end = i === steps.length - 1;
      s += L(x - 9, y + 13, x - 33, y + dy - 17) + L(x + 9, y + 13, x + dx - (end ? 10 : 8), y + dy - (end ? 17 : 13)) + ring(x - 42, y + dy, 18, 'd-p') + B(x - 42, y + dy + 1, p, 19);
      x += dx; y += dy;
      s += (end ? ring(x, y, 18, 'd-p') : '') + B(x, y + 1, q, 19);
    });
    return svg(440, y + 26, 'Factor tree for 360. 360 splits into 2 and 180. 180 splits into 2 and 90. 90 splits into 2 and 45. 45 splits into 3 and 15. 15 splits into 3 and 5. The circled primes are 2, 2, 2, 3, 3 and 5', s);
  }, 'Factor tree for 360. **Circle each prime** – that branch is finished. Then multiply all the circled numbers: 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5.');
  add('primes', 3, 'HCF and LCM', () => svg(420, 238, 'Venn diagram of prime factors. 12 has 2, 2 and 3. 18 has 2, 3 and 3. The shared factors in the middle are 2 and 3',
    ring(160, 122, 84, 'd-p') + ring(260, 122, 84, 'd-o') + B(110, 22, '12', 20) + B(310, 22, '18', 20) + B(118, 123, '2', 22) + B(210, 104, '2', 22) + B(210, 138, '3', 22) + B(302, 123, '3', 22) + N(210, 228, 'in both', 14) + L(210, 216, 210, 162, { ar: 1 })),
    '12 = 2 × 2 × 3 and 18 = 2 × 3 × 3. **HCF** = the middle: 2 × 3 = 6. **LCM** = everything: 2 × 2 × 3 × 3 = 36.');
  add('fractions', 0, 'Equivalent', () => svg(440, 128, 'Two bars the same length. 12 of 18 parts shaded is the same amount as 2 of 3 parts shaded', bar(60, 10, 366, 42, 18, 12) + bar(60, 74, 366, 42, 3, 2) + frac(28, 32, 12, 18) + frac(28, 95, 2, 3)),
    'The same amount is shaded in both bars, so the fractions are equal.');
  add('fractions', 1, 'Adding', () => svg(440, 190, 'Bars cut into twelfths: 8 twelfths plus 3 twelfths makes 11 twelfths', bar(100, 10, 324, 42, 12, 8) + bar(100, 72, 324, 42, 12, 3, 'd-o') + bar(100, 138, 324, 42, 12, i => i < 8 ? 'd-p' : i < 11 ? 'd-o' : 'd-card') + frac(20, 32, 2, 3) + B(44, 32, '=', 16) + frac(70, 32, 8, 12) + frac(20, 94, 1, 4) + B(44, 94, '=', 16) + frac(70, 94, 3, 12) + frac(70, 160, 11, 12) + L(8, 126, 432, 126)),
    'Cut both fractions into twelfths. Now the pieces are the same size, so you can count them: 8 + 3 = 11.');
  add('fractions', 2, 'Multiplying', () => {
    let s = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) s += box(120 + c * 48, 40 + r * 44, 48, 44, r < 2 && c < 3 ? 'd-p' : 'd-card');
    return svg(420, 180, 'A rectangle with 3 rows and 5 columns. 2 of the 3 rows and 3 of the 5 columns overlap in 6 of the 15 squares', s + span(120, 264, 34, '3 out of 5', true) + PA('M114 42 h-8 V126 h8') + B(68, 74, '2 out', 15) + B(68, 94, 'of 3', 15));
  }, '{2/3} × {3/5}: take 2 rows out of 3 and 3 columns out of 5. That covers 6 squares out of 15.');
  add('fractions', 3, 'Mixed numbers', () => {
    let s = ''; for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) s += box(30 + k * 130 + i % 2 * 50, 8 + Math.floor(i / 2) * 50, 50, 50, k * 4 + i < 11 ? 'd-p' : 'd-card');
    return svg(420, 136, 'Three squares cut into quarters. Two are fully shaded and the third has 3 quarters shaded: 11 quarters in total', s + B(80, 124, '4 quarters', 15) + B(210, 124, '4 quarters', 15) + B(340, 124, '3 quarters', 15));
  }, '2 whole squares and 3 quarters: 4 + 4 + 3 = 11 quarters.');
  add('fractions', 4, 'Fraction of', () => svg(440, 124, 'A bar worth 40 cut into 5 equal parts of 8. 3 parts are shaded, which is 24', bar(20, 38, 400, 46, 5, 3, 'd-p', '8') + span(20, 420, 32, '40', true) + span(20, 260, 90, '3 × 8 = 24')),
    'Cut 40 into 5 equal parts. Each part is 8. Take 3 of them.');
  add('percentages', 0, 'Converting', () => {
    let s = ''; for (let i = 0; i < 100; i++) s += box(20 + i % 10 * 20, 8 + Math.floor(i / 10) * 20, 20, 20, i < 35 ? 'd-p' : 'd-card').replace('d-line', 'd-thin');
    return svg(420, 216, 'A square of 100 small squares with 35 shaded', s + B(322, 40, '35 out of 100', 17) + frac(322, 90, 35, 100, 18) + B(322, 142, '0.35', 18) + B(322, 180, '35%', 18));
  }, 'The same amount, written in different ways.');
  add('percentages', 1, 'Percentage of', () => svg(440, 126, 'A bar worth £80 cut into ten parts of £8. Three and a half parts are shaded: £28', bar(20, 38, 400, 44, 10, 3, 'd-p', i => i === 3 ? '' : '£8') + box(140, 38, 20, 44, 'd-p') + N(150, 61, '4', 13) + N(170, 61, '4', 13) + span(20, 420, 32, '£80 = 100%', true) + span(20, 160, 88, '35% = £28')),
    'Each block is 10% = £8. Take three blocks and half of the next one: 8 + 8 + 8 + 4 = £28.');
  add('percentages', 3, 'Percentage change', () => svg(440, 112, 'The old price bar is £40. The new price bar is £46, which is £6 longer', box(76, 8, 300, 40, 'd-p') + B(226, 29, '£40', 17) + N(36, 29, 'Before', 14) + box(76, 62, 300, 40, 'd-p') + B(226, 83, '£40', 17) + box(376, 62, 45, 40, 'd-o') + B(399, 83, '+£6', 14) + N(36, 83, 'After', 14)),
    'Compare the change (£6) with the **original** price (£40), not the new one.');
  add('percentages', 5, 'Reverse', () => svg(440, 126, 'A bar worth £84 is 120%. It is cut into 6 parts of 20%, each £14. The first five parts are the original, £70', bar(20, 38, 400, 44, 6, i => i < 5 ? 'd-p' : 'd-o', '', '£14') + span(20, 420, 32, 'New price: 120% = £84', true) + span(20, 353, 88, 'Original: 100% = £70')),
    'After a 20% increase, £84 is **120%** of the original. Dividing by 1.2 takes you back to 100%.');
  add('powers', 0, 'Powers and roots', () => {
    let s = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) s += box(45 + c * 25, 10 + r * 25, 25, 25, 'd-p');
    return svg(420, 178, 'A 5 by 5 square has 25 small squares. A 2 by 2 by 2 cube has 8 small cubes', s + cubes(block(2, 2, 2), 310, 70, 32) + B(108, 160, '5² = 25', 18) + B(310, 160, '2³ = 8', 18));
  }, '**Squared** makes a square: √25 is the length of its side, 5. **Cubed** makes a cube: ∛8 is the length of its edge, 2.');
  add('powers', 2, 'Standard form', () => {
    const X = i => 100 + i * 44, y = 26; let s = ['4', '5', '0', '0', '0'].map((d, i) => B(X(i) + 22, y, d, 28)).join('') + dot(X(1), y + 12, 'd-o', 5) + dot(X(5), y + 12);
    for (let i = 5; i > 1; i--) s += PA(`M${X(i)} ${y + 22} Q${X(i) - 22} ${y + 52} ${X(i) - 41} ${y + 23}`, { c: c1, ar: 1 }) + B(X(i) - 22, y + 54, 6 - i, 14);
    return svg(420, 134, 'In 45,000 the decimal point hops 4 places left to make 4.5, so the power is 4', s + B(210, 114, '45,000 = 4.5 × 10⁴', 19));
  }, 'Hop the point until only **one digit** is in front of it. That takes 4 hops, so × 10⁴.');

  /* ---------------------------------------------------------------- ratio */
  add('ratio', 0, 'What is a ratio', () => svg(420, 82, '3 boys and 5 girls shown as counters', [0, 1, 2].map(i => ring(34 + i * 44, 26, 17, 'd-p')).join('') + [0, 1, 2, 3, 4].map(i => ring(210 + i * 44, 26, 17, 'd-o')).join('') + B(78, 64, '3 boys', 16) + B(298, 64, '5 girls', 16) + B(165, 26, ':', 26)),
    'boys : girls = 3 : 5');
  add('ratio', 1, 'Sharing', () => svg(440, 126, 'A bar worth £60 cut into 5 equal parts of £12. One share is 2 parts, £24. The other is 3 parts, £36', bar(20, 38, 400, 44, 5, i => i < 2 ? 'd-p' : 'd-o', '', '£12') + span(20, 420, 32, '£60 = 5 parts', true) + span(20, 180, 88, '2 parts = £24') + span(180, 420, 88, '3 parts = £36')),
    'Draw one box for each part. Every box is worth the same.');
  add('ratio', 2, 'Using one part', () => svg(440, 134, 'One box of squash is 150 ml. Four boxes of orange at 150 ml each make 600 ml', N(38, 29, 'Squash', 14) + box(84, 8, 85, 40, 'd-p') + N(126, 29, '150 ml', 14) + N(38, 81, 'Orange', 14) + bar(84, 60, 340, 40, 4, 4, 'd-o', '150 ml') + B(254, 120, '4 × 150 = 600 ml', 15)),
    'All the parts are the same size. If one part is 150 ml, they all are.');
  add('ratio', 3, 'Direct proportion', () => D.graph({ xmax: 10, ymax: 7, xstep: 1, ystep: 1, xlab: 'Number of pens', ylab: 'Cost (£)', pts: [[0, 0], [10, 7]], guides: [[5, 3.5], [8, 5.6]], aria: 'Straight-line graph through (0, 0). 5 pens cost £3.50 and 8 pens cost £5.60' }),
    'Direct proportion always gives a **straight line through (0, 0)**. 5 pens cost £3.50 and 8 pens cost £5.60.');
  add('ratio', 4, 'Inverse', () => {
    const g = (x, a, b) => { let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += box(x + j * 20, 8 + i * 24, 20, 24, 'd-p').replace('d-line', 'd-thin'); return s; };
    return svg(420, 152, '4 builders for 6 days and 3 builders for 8 days are both 24 boxes', g(45, 4, 6) + g(230, 3, 8) + B(105, 124, '4 builders × 6 days', 15) + B(310, 124, '3 builders × 8 days', 15) + N(105, 143, '= 24 boxes', 14) + N(310, 143, '= 24 boxes', 14));
  }, 'Each box is one builder working for one day. The job is always 24 boxes, so fewer builders means more days.');

  /* ---------------------------------------------------------------- algebra */
  const tile = (x, y, t, cls, w) => box(x, y, w || 36, 36, cls, 5) + B(x + (w || 36) / 2, y + 19, t, 17);
  add('expressions', 1, 'Simplifying', () => svg(440, 108, 'Four a tiles with one crossed out leaves three. Three b tiles and five more b tiles make eight', [0, 1, 2, 3].map(i => tile(14 + i * 42, 8, 'a', 'd-p')).join('') + L(138, 6, 178, 46, { c: 'var(--bad)', w: 4 }) + B(302, 27, '4a − a = 3a', 17, 'start') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => tile(14 + i * 34 + (i > 2 ? 8 : 0), 62, 'b', 'd-o', 30)).join('') + B(302, 81, '3b + 5b = 8b', 17, 'start')),
    'Count the a tiles and the b tiles separately. You can\'t join an a and a b together.');
  add('expressions', 3, 'Expanding', () => area({ cols: [['x', 130], ['3', 80]], rows: [['x', 100], ['2', 56]], cells: [['x²', '3x'], ['2x', '6']] }, 'A rectangle x + 3 wide and x + 2 tall, split into four areas: x squared, 3x, 2x and 6'),
    'Two brackets make a rectangle. Add the four areas: (x + 3)(x + 2) = x² + 3x + 2x + 6 = x² + 5x + 6.');
  add('expressions', 4, 'Factorising', () => area({ cols: [['2x', 140], ['3', 90]], rows: [['3', 80]], cells: [['6x', '9']] }, 'A rectangle 3 tall. The two areas inside are 6x and 9, so the widths are 2x and 3'),
    'You know the areas, 6x and 9. The **height they share** is 3, so the width is 2x + 3. That gives 3(2x + 3).');
  const scales = (y, l, r, tag) => {
    const k = q => q === 'x' ? 30 : 42, w = a => a.reduce((t, q) => t + k(q) + 4, -4);
    const put = (a, cx) => { let x = cx - w(a) / 2; return a.map(q => { const s = box(x, y - 32, k(q), 30, q === 'x' ? 'd-p' : 'd-o', q === 'x' ? 4 : 15) + B(x + k(q) / 2, y - 16, q, 16); x += k(q) + 4; return s; }).join(''); };
    return put(l, 105) + put(r, 285) + L(25, y, 185, y) + L(230, y, 340, y) + PA(`M105 ${y} v14 H285 v-14`) + poly([[195, y + 15], [180, y + 34], [210, y + 34]], 'd-card') + B(382, y - 14, tag, 15);
  };
  add('equations', 0, 'Balancing', () => svg(420, 236, 'Balance scales: three x and 5 balance 20. Take 5 from both sides and three x balance 15. Divide both sides by 3 and x balances 5', scales(38, ['x', 'x', 'x', '5'], ['20'], 'Start') + scales(118, ['x', 'x', 'x'], ['15'], '− 5') + scales(198, ['x'], ['5'], '÷ 3')),
    'Do the same to both pans and the scales stay level.');
  add('formulae', 0, 'Using formulae', () => machine(['5', '× 3', '15', '+ 4', '19'], null, 'Start with t = 5, multiply by 3 to get 15, add 4 to get v = 19'),
    'v = 4 + 3 × 5: start with t = 5, multiply by a, then add u.');
  add('formulae', 1, 'Changing the subject', () => machine(['t', '× a', 'at', '+ u', 'v'], ['t', '÷ a', 'v − u', '− u', 'v'], 'Top row: t, times a, plus u gives v. Bottom row, going back: v, minus u, divided by a gives t'),
    'The top row builds the formula. The bottom row goes **backwards**, doing the opposite each time, to get t on its own.');
  add('formulae', 3, 'Solving inequalities', () => D.numline({ from: 1, to: 9, marks: [{ v: 5 }], shade: [5, null] }), 'x > 5: an **empty** circle at 5, because 5 itself is not included.');
  add('sequences', 1, 'The nth term', () => {
    let s = ''; [1, 2, 3, 4].forEach((n, k) => { const x0 = [24, 96, 192, 312][k]; for (let j = 0; j < 2; j++) s += dot(x0, 20 + j * 24, 'd-o', 9); for (let i = 1; i <= n; i++) for (let j = 0; j < 3; j++) s += dot(x0 + i * 24, 20 + j * 24, 'd-p', 9); s += B(x0 + n * 12, 98, 3 * n + 2, 18) + N(x0 + n * 12, 120, 'n = ' + n, 13); });
    return svg(430, 130, 'Dot patterns with 5, 8, 11 and 14 dots. Each has 2 orange dots, and one more column of 3 each time', s);
  }, 'Every pattern has **2** orange dots, and gains a column of **3** each time: 3n + 2.');
  add('sequences', 3, 'Special', () => {
    let s = ''; [1, 2, 3, 4].forEach((n, k) => { const x0 = [40, 100, 190, 304][k]; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { s += dot(x0 + c * 24, 86 - r * 24, 'd-p', 9); if (c < n - r) s += dot(x0 + c * 24, 220 - r * 24, 'd-o', 9); } s += B(x0 + (n - 1) * 12, 112, n * n, 16) + B(x0 + (n - 1) * 12, 246, n * (n + 1) / 2, 16); });
    return svg(420, 260, 'Square numbers 1, 4, 9, 16 as squares of dots. Triangular numbers 1, 3, 6, 10 as triangles of dots', s);
  }, 'Square numbers (top) make squares. Triangular numbers (bottom) make triangles.');
  add('graphs', 0, 'Coordinates', () => D.grid({ x: [-5, 5], y: [-4, 4], arrows: [{ from: [0, 0], to: [3, 0], color: c1 }, { from: [3, 0], to: [3, 2], color: c3 }], points: [{ x: 3, y: 2, label: '(3, 2)' }, { x: -4, y: 3, label: '(−4, 3)' }, { x: -4, y: -2, label: '(−4, −2)' }, { x: 2, y: -3, label: '(2, −3)' }], aria: 'Grid with the points (3, 2), (−4, 3), (−4, −2) and (2, −3). Arrows show going 3 along then 2 up to reach (3, 2)' }),
    'For (3, 2): go 3 **along**, then 2 **up**. Negative numbers mean left or down.');
  add('graphs', 3, 'Special lines', () => D.grid({ x: [-5, 5], y: [-4, 4], lines: [{ x: 3, color: c1 }, { y: -2, color: c2 }, { m: 1, c: 0, color: c3 }], curves: [lab('x = 3', 3.9, -3.4), lab('y = −2', -3.9, -2.5), lab('y = x', 1.5, 2.6)], aria: 'Grid showing the vertical line x = 3, the horizontal line y = −2 and the diagonal line y = x' }),
    'Every point on x = 3 has x-coordinate 3. Every point on y = −2 has y-coordinate −2.');
  add('quadgraphs', 3, 'Read the graph', () => D.grid({ x: [-5, 6], y: [-6, 6], W: 350, curves: [{ f: x => x * x - 2 * x - 3 }, lab('root', -1.9, .6), lab('root', 3.9, .6), lab('y-intercept', -2.9, -3), lab('turning point', 3.5, -4.5), lab('x = 1', 1.8, 4.6)], lines: [{ x: 1, dash: true, color: c3 }], points: [{ x: -1, y: 0 }, { x: 3, y: 0 }, { x: 0, y: -3 }, { x: 1, y: -4 }], aria: 'Graph of y = x² − 2x − 3 with the roots, y-intercept, turning point and line of symmetry labelled' }),
    'y = x² − 2x − 3. The dashed line is the line of symmetry.');
  add('quadgraphs', 4, 'Know the shapes', () => svg(440, 290, 'Sketches of a straight line, a U-shaped quadratic, an S-shaped cubic and a reciprocal in two pieces', mini(30, 8, 160, 90, x => 2 * x + 1, [-3, 3, -4, 6], 'Straight line', 'y = 2x + 1') + mini(250, 8, 160, 90, x => x * x, [-3, 3, -1, 8], 'Quadratic', 'y = x²') + mini(30, 152, 160, 90, x => x * x * x, [-2, 2, -6, 6], 'Cubic', 'y = x³') + mini(250, 152, 160, 90, x => 1 / x, [-4, 4, -4, 4], 'Reciprocal', 'y = 1 ÷ x')),
    'Learn the four shapes so that you can match a graph to its equation.');

  /* ---------------------------------------------------------------- measures and geometry */
  const tri3 = (a, b, c, words, aria) => svg(420, 176, aria, poly([[120, 8], [20, 164], [220, 164]], 'd-soft') + L(70, 86, 170, 86) + L(120, 86, 120, 164) + B(120, 60, a, 28) + B(84, 130, b, 28) + B(156, 130, c, 28) + words.map((w, i) => N(246, 46 + i * 44, w, 16, 'start')).join(''));
  add('measures', 0, 'Speed', () => tri3('D', 'S', 'T', ['D = distance', 'S = speed', 'T = time'], 'Triangle with D on top and S and T underneath'),
    'Cover the one you want. Cover **S** and you see D over T, so speed = distance ÷ time.');
  add('measures', 1, 'Density', () => tri3('M', 'D', 'V', ['M = mass', 'D = density', 'V = volume'], 'Triangle with M on top and D and V underneath'),
    'Cover the one you want. Cover **M** and you see D next to V, so mass = density × volume.');
  add('measures', 3, 'Converting', () => {
    const u = ['km', 'm', 'cm', 'mm'], k = ['1000', '100', '10'], X = i => 50 + i * 112;
    return svg(436, 150, 'Kilometres to metres times 1000, metres to centimetres times 100, centimetres to millimetres times 10. Divide to go back', u.map((t, i) => box(X(i) - 26, 56, 52, 38, 'd-p', 8) + B(X(i), 76, t, 18)).join('') + k.map((t, i) => PA(`M${X(i) + 10} 52 Q${X(i) + 56} 12 ${X(i + 1) - 10} 51`, { c: c1, ar: 1 }) + B(X(i) + 56, 18, '× ' + t, 14) + PA(`M${X(i + 1) - 10} 98 Q${X(i) + 56} 138 ${X(i) + 10} 99`, { c: c2, ar: 1 }) + B(X(i) + 56, 134, '÷ ' + t, 14)).join(''));
  }, 'To a **smaller** unit: multiply (you need more of them). To a **bigger** unit: divide.');
  add('angles', 1, 'Triangles', () => svg(430, 268, 'A triangle with angles a, b and c; a quadrilateral with angles a, b, c and d; an isosceles triangle with two equal sides and angles; an equilateral triangle with every angle 60°',
    poly([[20, 100], [190, 100], [80, 14]]) + ang(20, 100, 0, 55, 20, 'a', 34) + ang(190, 100, 142, 180, 26, 'b', 42) + ang(80, 14, 235, 322, 14, 'c', 29) + N(105, 122, 'a + b + c = 180°', 14) +
    poly([[250, 100], [410, 100], [385, 20], [275, 30]]) + B(277, 86, 'a') + B(389, 86, 'b') + B(371, 39, 'c') + B(290, 47, 'd') + N(330, 122, 'a + b + c + d = 360°', 14) +
    poly([[50, 238], [160, 238], [105, 146]]) + L(71, 187, 83, 194) + L(127, 194, 139, 187) + ang(50, 238, 0, 59, 18, 'x', 32) + ang(160, 238, 121, 180, 18, 'x', 32) + N(105, 258, 'isosceles', 14) +
    poly([[270, 238], [390, 238], [330, 134]]) + ang(270, 238, 0, 60, 16, '60°', 35, 13) + ang(390, 238, 120, 180, 16, '60°', 35, 13) + ang(330, 134, 240, 300, 16, '60°', 32, 13) + N(330, 258, 'equilateral', 14)),
    'The short marks on two sides mean that those sides are **equal**.');
  add('angles', 3, 'Polygons', () => svg(420, 204, 'A regular hexagon with one side extended. The interior angle is 120° and the exterior angle is 60°', poly([0, 1, 2, 3, 4, 5].map(i => [190 + 95 * Math.cos(i * Math.PI / 3), 100 - 95 * Math.sin(i * Math.PI / 3)])) + L(237.5, 182.3, 380, 182.3, { dash: 1 }) + ang(237.5, 182.3, 60, 180, 22, '120°', 44) + ang(237.5, 182.3, 0, 60, 30, '60°', 54) + N(342, 128, 'exterior', 14) + N(180, 116, 'interior', 14)),
    'At each corner, interior + exterior = 180°, because they make a **straight line**.');
  const arcAt = (c, r, a1, a2, col) => { const p = t => `${(c[0] + r * Math.cos(t * Math.PI / 180)).toFixed(1)} ${(c[1] + r * Math.sin(t * Math.PI / 180)).toFixed(1)}`; return PA(`M${p(a1)} A${r} ${r} 0 0 1 ${p(a2)}`, { c: col || c3 }); }; // angles clockwise from east
  add('constructions', 3, 'A perpendicular', () => {
    const y = 160, h = 80, A = [130, y], C = [290, y], R = Math.hypot(h, 130), a = Math.atan2(130, h) * 180 / Math.PI, q = Math.hypot(h, 56), t = Math.atan2(56, h) * 180 / Math.PI;
    return svg(420, 244, 'An arc from P crosses the line at two points. Arcs from those points cross below the line. The line from P to that crossing meets the first line at a right angle', L(40, y, 380, y) + arcAt([210, 30], R, a - 8, 188 - a) + arcAt(A, q, t - 14, t + 14) + arcAt(C, q, 166 - t, 194 - t) + L(210, 30, 210, 234, { c: c1 }) + PA(`M210 ${y - 14} h14 v14`) + dot(210, 30) + dot(...A) + dot(...C) + B(228, 26, 'P'));
  }, 'The purple arcs are your compass marks. **Leave them in**: they show your method.');
  add('constructions', 4, 'Constructing triangles', () => { // sides 6 cm, 4 cm and 4.8 cm at 40 units to a centimetre
    const A = [90, 180], C = [330, 180], X = [186, 52], dir = c => Math.atan2(X[1] - c[1], X[0] - c[0]) * 180 / Math.PI;
    return svg(420, 212, 'A triangle with base 6 cm. An arc of 4 cm from the left end and an arc of 4.8 cm from the right end cross at the top corner', L(...A, ...C) + L(...A, ...X, { dash: 1 }) + L(...C, ...X, { dash: 1 }) + arcAt(A, 160, dir(A) - 14, dir(A) + 14) + arcAt(C, Math.hypot(144, 128), dir(C) - 12, dir(C) + 12, c2) + dot(...A) + dot(...C) + dot(...X) + B(210, 200, '6 cm') + B(106, 110, '4 cm') + B(296, 108, '4.8 cm'));
  }, 'Three sides (SSS): draw the base, then one arc from each end. The third corner is where the arcs **cross**.');
  add('constructions', 6, 'Regions', () => svg(420, 222, 'Points A and B with the perpendicular bisector between them and a circle around A. The part inside the circle on the A side of the line is shaded', '<path d="M210 41.6 A88 88 0 1 0 210 170.4 Z" class="d-p" fill-opacity=".5"/><circle cx="150" cy="106" r="88" class="d-dash"/>' + L(210, 6, 210, 214, { c: c2 }) + dot(150, 106) + dot(270, 106) + B(150, 88, 'A') + B(270, 88, 'B') + N(312, 170, 'closer to B', 14) + N(8, 210, 'less than 3 cm from A', 13, 'start')),
    'Shaded: less than 3 cm from A **and** closer to A than to B. The orange line is the perpendicular bisector of AB.');
  add('bearings', 0, 'Scales', () => {
    const X = i => 50 + i * 62; let s = N(34, 12, 'Drawing', 13, 'start') + N(34, 138, 'Real life', 13, 'start') + L(X(0), 52, X(5), 52, { c: c1, w: 4 }) + L(X(0), 92, X(5), 92, { c: c2, w: 4 });
    for (let i = 0; i < 6; i++) s += L(X(i), 45, X(i), 59) + L(X(i), 85, X(i), 99) + B(X(i), 34, i + (i === 5 ? ' cm' : ''), 14) + B(X(i), 115, 2 * i + (i === 5 ? ' m' : ''), 14) + L(X(i), 62, X(i), 82, { dash: 1, op: .5 });
    return svg(420, 148, 'Two matching lines. 1 cm on the drawing is 2 m in real life, so 5 cm is 10 m', s);
  }, 'Scale: 1 cm to 2 m. Every centimetre on the drawing is 2 metres in real life.');
  add('bearings', 3, 'Compass', () => svg(420, 276, 'Compass with bearings going clockwise: North 000, North-East 045, East 090, South-East 135, South 180, South-West 225, West 270, North-West 315', [['N', '000°'], ['NE', '045°'], ['E', '090°'], ['SE', '135°'], ['S', '180°'], ['SW', '225°'], ['W', '270°'], ['NW', '315°']].map(([n, a], i) => { const t = i * Math.PI / 4, sx = Math.sin(t), cy = -Math.cos(t), r = i % 2 ? 72 : 86, kx = i % 2 ? 100 : 116, ky = i % 2 ? 94 : 110; return L(210, 138, (210 + r * sx).toFixed(1), (138 + r * cy).toFixed(1), { c: i ? (i % 2 ? c3 : c1) : c2, w: i ? 0 : 4, ar: 1 }) + B(210 + kx * sx, 138 + ky * cy - 9, n, 15) + N(210 + kx * sx, 138 + ky * cy + 9, a, 13); }).join('') + dot(210, 138)),
    'Start at **North** and turn **clockwise**. Each step round is 45°.');
  add('bearings', 5, 'Drawing', () => {
    const cx = 170, cy = 134, R = 96, pt = (b, r) => [+(cx + r * Math.sin(b * Math.PI / 180)).toFixed(1), +(cy - r * Math.cos(b * Math.PI / 180)).toFixed(1)], e = pt(70, 170);
    let s = `<path d="M${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx} ${cy + R} Z" class="d-line d-soft"/>`;
    for (let b = 0; b <= 180; b += 10) { const p = pt(b, R), q = pt(b, b % 30 ? R - 6 : R - 12); s += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" class="d-thin"/>`; }
    [30, 60, 90, 120, 150].forEach(b => { const p = pt(b, R - 24); s += N(p[0], p[1], b, 11); });
    return svg(420, 236, 'A protractor placed on the North line. The angle 070° is marked clockwise from North and a line drawn through it', s + L(cx, cy, cx, 22, { ar: 1 }) + B(cx, 10, 'N') + L(cx, cy, e[0], e[1], { c: c2, w: 3.5 }) + ang(cx, cy, 20, 90, 30, '') + dot(cx, cy) + B(cx - 16, cy + 6, 'A') + dot(e[0], e[1]) + B(e[0] + 4, e[1] - 16, 'B') + B(332, 120, '070°', 17));
  }, 'Put 0 on the North line. Count round **clockwise** to 70. Write the bearing with three digits: 070°.');
  add('area', 0, 'Perimeter', () => svg(430, 254, 'Rectangle with length and width. Triangle with base and height h. Parallelogram with base and height h. Trapezium with parallel sides a and b and height h',
    box(40, 14, 140, 70, 'd-p') + N(110, 102, 'length', 14) + N(188, 50, 'width', 14, 'start') + poly([[260, 84], [400, 84], [310, 14]], 'd-o') + L(310, 14, 310, 84, { dash: 1 }) + PA('M310 74 h10 v10') + N(330, 102, 'base', 14) + N(324, 56, 'h', 15) +
    poly([[30, 216], [150, 216], [185, 146], [65, 146]], 'd-g') + L(65, 146, 65, 216, { dash: 1 }) + PA('M65 206 h10 v10') + N(90, 234, 'base', 14) + N(80, 182, 'h', 15) + poly([[260, 216], [400, 216], [370, 146], [295, 146]], 'd-v') + L(295, 146, 295, 216, { dash: 1 }) + PA('M295 206 h10 v10') + N(332, 132, 'a', 15) + N(330, 234, 'b', 15) + N(311, 182, 'h', 15)),
    'The height always meets the base at a **right angle**. It is never the slanted side.');
  add('area', 3, 'Compound', () => svg(420, 218, 'An L-shape split into two rectangles: 4 by 9 and 6 by 4', box(110, 8, 80, 180, 'd-p') + box(190, 108, 120, 80, 'd-o') + B(150, 98, '36', 20) + B(250, 149, '24', 20) + N(150, 206, '4 cm', 14) + N(250, 206, '6 cm', 14) + N(102, 98, '9 cm', 14, 'end') + N(320, 148, '4 cm', 14, 'start')),
    '4 × 9 = 36 and 6 × 4 = 24. Total area = 36 + 24 = 60 cm².');
  const fev = () => svg(420, 196, 'A cuboid with one face, one edge and one vertex labelled', poly([[110, 72], [160, 34], [300, 34], [250, 72]]) + poly([[250, 72], [300, 34], [300, 134], [250, 172]]) + poly([[110, 72], [250, 72], [250, 172], [110, 172]], 'd-p') + PA('M110 172 L160 134 L300 134 M160 134 L160 34', { dash: 1, op: .45 }) + L(110, 72, 110, 172, { c: c2, w: 6 }) + dot(300, 34, 'd-v', 8) + B(205, 112, 'face') + B(98, 122, 'edge', 16, 'end') + B(316, 32, 'vertex', 16, 'start'));
  add('shapes3d', 0, 'Faces', fev, 'The dashed lines are edges you can\'t see from the front. Remember to count them!');
  add('volume', 3, 'Faces', fev, 'A cuboid has 6 faces, 12 edges and 8 vertices. The dashed edges are hidden at the back.');
  add('shapes3d', 4, 'Views', () => {
    const X = [130, 240, 350];
    return svg(430, 284, 'A cylinder: plan is a circle, front is a rectangle. A cone: plan is a circle with a dot, front is a triangle. A square-based pyramid: plan is a square with its diagonals, front is a triangle',
      N(8, 58, 'Solid', 14, 'start') + N(8, 156, 'Plan', 14, 'start') + N(8, 244, 'Front', 14, 'start') +
      `<path d="M${X[0] - 30} 20 V86 A30 9 0 0 0 ${X[0] + 30} 86 V20" class="d-line d-soft"/><ellipse cx="${X[0]}" cy="20" rx="30" ry="9" class="d-line d-soft"/><path d="M${X[1] - 32} 86 L${X[1]} 10 L${X[1] + 32} 86 A32 9 0 0 1 ${X[1] - 32} 86" class="d-line d-soft"/>` + poly([[X[2] - 38, 80], [X[2] + 14, 98], [X[2], 10]]) + poly([[X[2] + 14, 98], [X[2] + 38, 74], [X[2], 10]]) +
      ring(X[0], 156, 30, 'd-p') + ring(X[1], 156, 30, 'd-p') + dot(X[1], 156) + box(X[2] - 30, 126, 60, 60, 'd-p') + L(X[2] - 30, 126, X[2] + 30, 186) + L(X[2] + 30, 126, X[2] - 30, 186) +
      box(X[0] - 30, 210, 60, 66, 'd-o') + poly([[X[1] - 30, 276], [X[1] + 30, 276], [X[1], 210]], 'd-o') + poly([[X[2] - 30, 276], [X[2] + 30, 276], [X[2], 210]], 'd-o'));
  }, 'The **plan** is the view from above. The **front elevation** is the view from the front.');
  add('shapes3d', 5, 'Isometric', () => {
    const k = 34, c = Math.cos(Math.PI / 6) * k; let s = '';
    for (let i = -6; i <= 6; i++) for (let j = 0; j < 7; j++) { const y = 8 + j * k + (Math.abs(i) % 2 ? k / 2 : 0); if (y < 200) s += `<circle cx="${(210 + i * c).toFixed(1)}" cy="${y}" r="2" fill="currentColor" opacity=".5"/>`; }
    return svg(420, 200, 'An L-shaped solid made of 4 cubes drawn on isometric dots', s + cubes([[0, 0, 0], [0, 0, 1], [1, 0, 0], [2, 0, 0]], 210 - c, 8 + 2.5 * k, k));
  }, 'Four cubes. Upright edges stay vertical. Every other edge follows the dots at a slant.');
  add('volume', 2, 'Surface area', () => {
    const l = 100, w = 50, h = 60, x = 80, y = 8, k = [['d-o', '2 × l × w', 'top, bottom'], ['d-p', '2 × l × h', 'front, back'], ['d-g', '2 × w × h', 'two sides']];
    return svg(430, 238, 'The net of a cuboid: top and bottom are l times w, front and back are l times h, two sides are w times h', box(x, y, l, w, 'd-o') + box(x, y + w, l, h, 'd-p') + box(x, y + w + h, l, w, 'd-o') + box(x, y + 2 * w + h, l, h, 'd-p') + box(x - w, y + w, w, h, 'd-g') + box(x + l, y + w, w, h, 'd-g') + [['top', 50, 26], ['front', 50, 81], ['bottom', 50, 136], ['back', 50, 191], ['side', -25, 81], ['side', 125, 81]].map(q => B(x + q[1], y + q[2], q[0], 14)).join('') + k.map((q, i) => dot(262, 40 + i * 58, q[0], 9) + B(282, 40 + i * 58, q[1], 16, 'start') + N(282, 62 + i * 58, q[2], 14, 'start')).join(''));
  }, 'Unfold a cuboid and you get 3 matching pairs. Add the areas of all 6 faces.');
  add('pythagoras', 1, 'Finding the hyp', () => D.rt({ base: 8, height: 6, lb: '8 cm', lh: '6 cm', lc: 'c' }), 'c is opposite the right angle, so it is the **hypotenuse**: add the squares.');
  add('pythagoras', 2, 'Finding a shorter', () => D.rt({ base: 12, height: 5, lb: 'a', lh: '5 cm', lc: '13 cm' }), '13 cm is the hypotenuse. You want a **shorter** side, so subtract the squares.');
  add('pythagoras', 3, 'Using', () => D.grid({ x: [0, 7], y: [0, 7], W: 380, shapes: [{ pts: [[1, 2], [4, 2], [4, 6]] }], points: [{ x: 4, y: 6, label: '(4, 6)' }, { x: 1, y: 2 }], curves: [lab('(1, 2)', 1, 1.45), lab('3', 2.8, 1.6), lab('4', 4.4, 4), lab('5', 2.2, 4.4)], aria: 'A right-angled triangle between the points (1, 2) and (4, 6): 3 across, 4 up, and 5 along the slope' }),
    'Across 3 and up 4 are the two shorter sides. The distance between the points is the hypotenuse, 5.');
  add('trig', 1, 'SOH CAH TOA', () => {
    const t = (x, a, b, c, name, f) => poly([[x, 112], [x + 104, 112], [x, 38]]) + PA(`M${x} 102 h10 v10`) + (a ? L(x, 38, x, 112, { c: c2, w: 6 }) : '') + (b ? L(x, 112, x + 104, 112, { c: c1, w: 6 }) : '') + (c ? L(x, 38, x + 104, 112, { c: c3, w: 6 }) : '') + B(x - 12, 76, 'O', 15) + B(x + 48, 130, 'A', 15) + B(x + 64, 62, 'H', 15) + N(x + 72, 102, 'θ', 15) + B(x + 50, 14, name, 18) + N(x + 46, 156, f, 14);
    return svg(450, 168, 'Three right-angled triangles. SOH: sin uses O and H. CAH: cos uses A and H. TOA: tan uses O and A', t(28, 1, 0, 1, 'SOH', 'sin = O ÷ H') + t(180, 0, 1, 1, 'CAH', 'cos = A ÷ H') + t(332, 1, 1, 0, 'TOA', 'tan = O ÷ A'));
  }, 'The thick sides are the two that each one uses.');
  add('trig', 2, 'Finding a side', () => D.rt({ base: 4, height: 2.8, lh: 'O', lc: '10 cm', ang: '35°' }), 'You know H (10 cm) and want O, so use **SOH**: sin.');
  add('trig', 3, 'Finding an angle', () => D.rt({ base: 8, height: 5, lh: 'O = 5', lb: 'A = 8', ang: 'θ' }), 'You know O (5) and A (8), so use **TOA**: tan.');
  add('transform', 1, 'Rotation', () => D.grid({ x: [-5, 5], y: [-5, 5], shapes: [{ pts: [[1, 1], [1, 4], [3, 1]], label: 'P' }, { pts: [[1, -1], [4, -1], [1, -3]], cls: 'd-o', label: 'Q' }], curves: [{ f: x => x >= 1 && x <= 4.05 ? Math.sqrt(17 - x * x) : NaN, dash: 1, color: c3 }, { f: x => x >= 4 && x <= 4.124 ? -Math.sqrt(17 - x * x) : NaN, dash: 1, color: c3 }], points: [{ x: 0, y: 0 }], aria: 'Triangle P is rotated 90° clockwise about the origin to triangle Q' }),
    'P has turned **90° clockwise** about the centre **(0, 0)** to make Q. Check with tracing paper.');
  add('transform', 2, 'Translation', () => D.grid({ x: [-4, 5], y: [-3, 5], shapes: [{ pts: [[-3, 2], [-3, 4], [-1, 2]], label: 'P' }, { pts: [[0, 0], [0, 2], [2, 0]], cls: 'd-o', label: 'Q' }], arrows: [{ from: [-1, 2], to: [2, 2], color: c1 }, { from: [2, 2], to: [2, 0], color: c3 }], curves: [lab('3 right', 1.3, 2.5), lab('2 down', 3.2, 1.2)], aria: 'Triangle P slides 3 right and 2 down to triangle Q' }),
    'Every corner moves the same way: 3 right and 2 down.');
  add('transform', 3, 'Enlargement', () => D.grid({ x: [0, 9], y: [0, 7], shapes: [{ pts: [[4, 5], [8, 5], [4, 3]], cls: 'd-o', label: 'Q' }, { pts: [[2, 3], [4, 3], [2, 2]], label: 'P' }], points: [{ x: 0, y: 1 }], curves: [lab('C', .5, .5), { f: x => x <= 4 ? 1 + x : NaN, dash: 1, color: c3 }, { f: x => x <= 8 ? 1 + x / 2 : NaN, dash: 1, color: c3 }], aria: 'Triangle P is enlarged by scale factor 2 from the centre C to make triangle Q. Rays from C go through matching corners' }),
    'Scale factor 2 from centre C. Each corner of Q is **twice as far** from C as the matching corner of P.');

  /* ---------------------------------------------------------------- probability and statistics */
  add('probability', 1, 'Working out', () => svg(420, 108, 'A bag with 3 red counters and 5 blue counters', PA('M130 6 Q104 46 116 98 H304 Q316 46 290 6 Z') + [[156, 32, 1], [192, 32, 0], [228, 32, 0], [264, 32, 1], [156, 72, 0], [192, 72, 1], [228, 72, 0], [264, 72, 0]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="15" style="fill:${p[2] ? '#C0453F' : '#3572A8'}"/><text x="${p[0]}" y="${p[1] + 1}" text-anchor="middle" dominant-baseline="middle" font-size="14" font-weight="700" style="fill:#fff">${p[2] ? 'R' : 'B'}</text>`).join('')),
    '3 red counters out of 8 altogether.');
  add('probability', 2, 'Probabilities add', () => svg(440, 92, 'A bar of length 1 split into rain 0.3 and no rain 0.7', box(20, 38, 120, 46, 'd-p') + box(140, 38, 280, 46, 'd-o') + B(80, 52, 'rain', 14) + B(80, 71, '0.3', 15) + B(280, 52, 'no rain', 14) + B(280, 71, '0.7', 15) + span(20, 420, 32, 'whole bar = 1', true)),
    'It must either rain or not rain, so the two parts fill the whole bar.');
  add('probability', 4, 'Two events', () => {
    let s = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) { const x = 70 + c * 40, y = 4 + r * 32, h = !r || !c; s += box(x, y, 40, 32, h ? 'd-soft' : r + c === 7 ? 'd-o' : 'd-card').replace('d-line', 'd-thin') + (r || c ? (h ? B : N)(x + 20, y + 17, h ? r || c : r + c, 15) : B(x + 20, y + 17, '+', 16)); }
    return svg(420, 232, 'Table of the totals of two dice with the six ways to make 7 shaded', s);
  }, 'P(total of 7): count the shaded boxes. 6 out of 36 = {1/6}.');
  add('statistics', 0, 'The three averages', () => {
    const d = [3, 4, 7, 7, 9], Y = v => 176 - v * 18;
    return svg(420, 206, 'Bars of height 3, 4, 7, 7 and 9 with a dashed line at the mean, 6. The middle bar is the median, 7', d.map((v, i) => box(50 + i * 54, Y(v), 38, v * 18, i === 2 ? 'd-o' : 'd-p') + B(69 + i * 54, 193, v, 16)).join('') + L(34, 176, 326, 176) + L(34, Y(6), 326, Y(6), { dash: 1, c: c3, w: 3 }) + B(334, Y(6), 'mean = 6', 14, 'start') + N(172, 36, 'median = 7', 14));
  }, 'In order: 3, 4, 7, 7, 9. The **median** is the middle bar. The **mean** is the height if you levelled out all the bars.');
  add('statistics', 1, 'Mean from', () => {
    let s = ''; for (let v = 0; v <= 8; v += 2) s += `<line x1="70" y1="${162 - v * 19}" x2="380" y2="${162 - v * 19}" class="d-thin" opacity=".25"/>` + N(60, 162 - v * 19, v, 13, 'end');
    return svg(420, 212, 'Bar chart of goals: 0 goals 4 times, 1 goal 6 times, 2 goals 8 times, 3 goals twice', s + [4, 6, 8, 2].map((v, i) => box(92 + i * 72, 162 - v * 19, 48, v * 19, 'd-p') + B(116 + i * 72, 179, i, 15)).join('') + L(70, 162, 380, 162) + L(70, 8, 70, 162) + B(225, 201, 'Goals', 14) + '<text x="22" y="86" text-anchor="middle" font-size="14" font-weight="700" transform="rotate(-90 22 86)">Frequency</text>');
  }, 'The table as a chart. The 2-goal bar has a frequency of 8, so it adds 8 × 2 = 16 goals to the total.');
  add('statistics', 2, 'Charts', () => {
    const px = 215, py = 60, R = 50, a = 108 * Math.PI / 180, ln = [[315, 90], [340, 72], [365, 78], [390, 38], [415, 24]];
    return svg(440, 146, 'A bar chart, a pie chart with a 108° slice, and a line graph', L(20, 112, 130, 112) + L(20, 8, 20, 112) + [60, 88, 40].map((h, i) => box(32 + i * 32, 112 - h, 22, h, 'd-p')).join('') + B(75, 133, 'Bar chart', 14) + ring(px, py, R, 'd-soft') + `<path d="M${px} ${py} V${py - R} A${R} ${R} 0 0 1 ${(px + R * Math.sin(a)).toFixed(1)} ${(py - R * Math.cos(a)).toFixed(1)} Z" class="d-line d-o" fill-opacity=".5"/>` + B(px + 24, py - 14, '108°', 13) + B(px, 133, 'Pie chart', 14) + L(305, 112, 425, 112) + L(305, 8, 305, 112) + `<polyline points="${ln.map(p => p.join(',')).join(' ')}" class="d-line" style="color:${c1}"/>` + ln.map(p => dot(p[0], p[1], 'd-o', 4)).join('') + B(365, 133, 'Line graph', 14));
  }, 'The pie slice is 12 students out of 40, so its angle is 108°.');
  add('statistics', 3, 'Scatter', () => {
    const g = (x, pts, t, l) => L(x, 112, x + 118, 112) + L(x, 6, x, 112) + pts.map(p => dot(x + p[0], 112 - p[1], 'd-p', 5)).join('') + (l ? L(x + 8, 112 - l[0], x + 110, 112 - l[1], { c: c2 }) : '') + B(x + 59, 133, t, 14);
    return svg(440, 146, 'Three scatter graphs: positive correlation goes up, negative goes down, and no correlation has points everywhere', g(18, [[14, 16], [26, 36], [38, 32], [50, 52], [62, 50], [74, 72], [88, 70], [102, 92]], 'Positive', [14, 94]) + g(164, [[14, 90], [26, 74], [38, 78], [50, 56], [62, 58], [74, 36], [88, 34], [102, 16]], 'Negative', [92, 12]) + g(310, [[14, 60], [28, 18], [36, 84], [54, 46], [66, 92], [74, 20], [90, 66], [104, 38]], 'None'));
  }, 'The orange line is the **line of best fit**: it follows the trend, with points on both sides.');
  add('statistics', 4, 'Comparing', () => {
    const X = v => 40 + (v - 30) * 6, row = (y, a, b, m, t, r) => N(8, y - 26, t, 14, 'start') + L(X(a), y, X(b), y, { c: c1, w: 10 }) + dot(X(m), y, 'd-o', 9) + B(X(m), y - 24, 'mean ' + m, 14) + N((X(a) + X(b)) / 2, y + 22, 'range ' + r, 14);
    return svg(420, 164, 'Class A: mean 62, wide range of 40. Class B: mean 58, narrow range of 15', row(44, 42, 82, 62, 'Class A', 40) + row(128, 50, 65, 58, 'Class B', 15));
  }, 'A longer bar means the marks are more spread out. Class B has the short bar, so its marks are more **consistent**.');
})();
