/* Maths – extra diagrams for the notes, IGCSE topics. The drawing helpers (MD) are in note-diagrams.js. */
(function () {
  const { D, c1, c2, c3, svg, B, N, L, PA, box, poly, dot, ring, bar, span, numl, machine, cubes, block, mini, ang, area, lab, add } = MD;
  let uid = 0;

  /* ---------------------------------------------------------------- number */
  add('surds', 0, 'What a surd', () => svg(420, 194, 'A square with sides of 1 and its diagonal, which is exactly root 2', box(140, 8, 150, 150, 'd-soft') + L(140, 158, 290, 8, { c: c2, w: 4 }) + B(215, 178, '1', 18) + B(310, 84, '1', 18) + B(190, 70, '√2', 20)),
    'By Pythagoras, the diagonal of a 1 by 1 square is √(1 + 1) = √2. As a decimal it is 1.41421… and never ends, so we leave it as √2.');
  const vennS = (x, y, kind, name) => { // small shaded Venn diagram
    const id = 'ndv' + (++uid), a = [x + 66, y + 48], b = [x + 108, y + 48], r = 35, C = (p, extra) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" ${extra}/>`, sh = 'class="d-p" fill-opacity=".6"';
    let s = '';
    if (kind === 'not') s += `<rect x="${x}" y="${y}" width="174" height="96" ${sh}/>` + C(a, 'style="fill:var(--card)"');
    if (kind === 'or') s += `<path d="M${a[0] + 21} ${y + 48 - 28} A${r} ${r} 0 1 0 ${a[0] + 21} ${y + 48 + 28} A${r} ${r} 0 1 0 ${a[0] + 21} ${y + 48 - 28} Z" ${sh}/>`;
    if (kind === 'and') s += `<defs><clipPath id="${id}">${C(a, '')}</clipPath></defs>` + C(b, `clip-path="url(#${id})" ${sh}`);
    if (kind === 'sub') return box(x, y, 174, 96) + `<circle cx="${x + 87}" cy="${y + 48}" r="42" class="d-line"/><circle cx="${x + 76}" cy="${y + 54}" r="20" class="d-line d-p" fill-opacity=".6"/>` + B(x + 76, y + 55, 'A', 15) + B(x + 108, y + 32, 'B', 15) + B(x + 87, y + 114, name, 16);
    return s + box(x, y, 174, 96) + C(a, 'class="d-line"') + C(b, 'class="d-line"') + B(x + 47, y + 49, 'A', 15) + B(x + 127, y + 49, 'B', 15) + B(x + 87, y + 114, name, 16);
  };
  add('sets', 0, 'Set notation', () => svg(420, 262, 'Four Venn diagrams. A intersection B is the overlap. A union B is both circles. A complement is everything outside A. A subset of B is a circle inside another', vennS(20, 6, 'and', 'A ∩ B') + vennS(226, 6, 'or', 'A ∪ B') + vennS(20, 138, 'not', 'A′') + vennS(226, 138, 'sub', 'A ⊂ B')),
    '∩ is the **overlap**. ∪ is **everything in both circles**. A′ is everything **outside** A.');
  add('compound', 1, 'Compound interest', () => {
    const v = [15000, 13200, 11616, 10222]; return svg(420, 212, 'Bars showing the value of a car falling: £15,000, £13,200, £11,616, £10,222', v.map((q, i) => { const h = q / 100, x = 40 + i * 94; return box(x, 182 - h, 44, h, 'd-p') + B(x + 22, 182 - h - 14, '£' + MX.n(q), 14) + N(x + 22, 200, i ? 'year ' + i : 'new', 14) + (i < 3 ? B(x + 69, 118, '×', 14) + B(x + 69, 136, '0.88', 13) : ''); }).join('') + L(30, 182, 400, 182));
  }, 'The car loses 12% of its **new** value each year, so each drop is smaller than the one before.');
  add('compound', 2, 'Reverse', () => svg(420, 130, 'Original £70 times 1.2 gives £84. Going back, £84 divided by 1.2 gives £70', box(30, 40, 110, 50, 'd-p', 8) + B(85, 57, '£70', 18) + N(85, 77, 'original', 13) + box(280, 40, 110, 50, 'd-o', 8) + B(335, 57, '£84', 18) + N(335, 77, 'after', 13) + PA('M120 36 Q210 -8 296 34', { c: c1, ar: 1 }) + B(210, 32, '× 1.2', 16) + PA('M300 94 Q210 138 124 96', { c: c2, ar: 1 }) + B(210, 100, '÷ 1.2', 16)),
    'To go back to the original, do the opposite: **divide** by the multiplier.');
  add('bounds', 0, 'Bounds of', () => numl({ y: 50, from: 6, to: 8, ticks: [[6], [6.5], [7], [7.5], [8]], seg: [6.5, 7.5], marks: [{ v: 6.5, label: 'lower bound' }, { v: 7.5, open: 1, label: 'upper bound' }] }, 'Number line: every length from 6.5 up to 7.5 rounds to 7. The lower bound is 6.5 and the upper bound is 7.5'),
    '7 cm to the nearest cm. Go **half a centimetre** each way. The lower bound is included. The upper bound isn\'t.');
  add('bounds', 1, 'Bounds in', () => svg(420, 196, 'Three rectangles. The measured one is 5 by 3. The biggest possible is 5.5 by 3.5. The smallest possible is 4.5 by 2.5', box(20, 24, 220, 140, 'd-o') + box(20, 44, 200, 120, 'd-card') + `<rect x="20" y="44" width="200" height="120" class="d-dash"/>` + box(20, 64, 180, 100, 'd-p') + B(110, 116, '4.5 × 2.5', 15) + N(258, 36, 'biggest: 5.5 × 3.5', 14, 'start') + N(258, 66, 'measured: 5 × 3', 14, 'start') + N(258, 116, 'smallest: 4.5 × 2.5', 14, 'start') + N(20, 182, 'sides 5 cm and 3 cm, to the nearest cm', 13, 'start')),
    'The biggest area uses both **upper** bounds: 5.5 × 3.5. The smallest uses both **lower** bounds: 4.5 × 2.5.');
  add('stdform', 0, 'Writing', () => {
    const X = i => 100 + i * 44, y = 26; let s = ['0', '0', '0', '3', '2'].map((d, i) => B(X(i) + 22, y, d, 28)).join('') + dot(X(1), y + 12) + dot(X(4), y + 12, 'd-o', 5);
    for (let i = 1; i < 4; i++) s += PA(`M${X(i)} ${y + 22} Q${X(i) + 22} ${y + 52} ${X(i) + 41} ${y + 23}`, { c: c1, ar: 1 }) + B(X(i) + 22, y + 54, i, 14);
    return svg(420, 134, 'In 0.0032 the decimal point hops 3 places right to make 3.2, so the power is −3', s + B(210, 114, '0.0032 = 3.2 × 10⁻³', 19));
  }, 'A small number: the point hops 3 places to the **right**, so the power is **negative**.');

  /* ---------------------------------------------------------------- algebra */
  const one = [['d-p', 'd-o'], ['d-o', 'd-v']];
  add('factorise2', 1, 'Factorising x²', () => area({ cols: [['x', 130], ['4', 90]], rows: [['x', 100], ['3', 68]], cells: [['x²', '4x'], ['3x', '12']], cls: one }, 'A rectangle x + 4 wide and x + 3 tall, split into x squared, 4x, 3x and 12'),
    'x² + 7x + 12 as a rectangle. The two orange pieces **add** to 7x. The corner is 3 × 4 = 12. The sides are (x + 3) and (x + 4).');
  add('factorise2', 3, 'The difference', () => svg(430, 214, 'A square of side a with a small square of side b cut out. The remaining pieces make a rectangle a + b wide and a − b tall',
    box(34, 30, 140, 90, 'd-p') + box(34, 120, 90, 50, 'd-o') + '<rect x="124" y="120" width="50" height="50" class="d-dash"/>' + B(104, 14, 'a', 17) + B(18, 100, 'a', 17) + B(149, 146, 'b²', 15) + B(188, 146, 'b', 17) + N(104, 196, 'a² − b²', 16) +
    L(192, 90, 222, 90, { ar: 1, w: 3 }) + box(232, 45, 140, 90, 'd-p') + box(372, 45, 50, 90, 'd-o') + B(302, 28, 'a', 17) + B(397, 28, 'b', 17) + N(327, 156, '(a + b) wide', 14) + N(327, 178, '(a − b) tall', 14)),
    'Cut b² out of a². Turn the orange piece round and it fits on the side to make a rectangle: (a + b)(a − b).');
  add('ctsq', 0, 'The method', () => area({ cols: [['x', 130], ['3', 70]], rows: [['x', 110], ['3', 60]], cells: [['x²', '3x'], ['3x', '9']], cls: one }, 'A square with sides x + 3, split into x squared, 3x, 3x and a corner of 9'),
    'Split 6x into two strips of 3x and you nearly have a square. The corner that **completes the square** is 3 × 3 = 9, so you take 9 away again.');
  add('subject2', 0, 'Undo', () => machine(['x', '× a', 'ax', '+ b', 'y'], ['x', '÷ a', 'y − b', '− b', 'y'], 'Top row: x, times a, plus b gives y. Bottom row, going back: y, minus b, divided by a gives x'),
    'An example with y = ax + b. Going backwards, the **last** thing done is the **first** thing you undo.');
  add('proportion', 0, 'Direct', () => svg(440, 156, 'Three graphs: y = kx is a straight line through the origin, y = kx² curves up, y = k root x curves over', mini(20, 8, 110, 100, x => x, [0, 4, 0, 4], 'y = kx') + mini(165, 8, 110, 100, x => x * x / 4, [0, 4, 0, 4], 'y = kx²', '', c2) + mini(310, 8, 110, 100, x => 2 * Math.sqrt(x), [0, 4, 0, 4], 'y = k√x', '', c3)),
    'All of them go through (0, 0) and go **up** as x goes up. Only y = kx is a straight line.');
  add('proportion', 1, 'Inverse', () => D.fplot({ x: [0, 13], y: [0, 13], xs: 2, ys: 2, f: x => x > 0.9 ? 12 / x : NaN, points: [[2, 6, '(2, 6)'], [4, 3, '(4, 3)']], aria: 'Curve y = 12 ÷ x falling from left to right through (2, 6) and (4, 3)' }),
    'y = {12/x}. When x **doubles** from 2 to 4, y **halves** from 6 to 3. The curve never touches the axes.');
  add('simul', 2, 'Substitution', () => D.grid({ x: [-1, 8], y: [-2, 8], W: 390, lines: [{ m: 2, c: -1, color: c1 }, { m: -3, c: 14, color: c2 }], points: [{ x: 3, y: 5 }], curves: [lab('(3, 5)', 4.1, 5), lab('y = 2x − 1', 6.1, 7.4), lab('3x + y = 14', 6.3, 1)], aria: 'The lines y = 2x − 1 and 3x + y = 14 cross at (3, 5)' }),
    'The lines cross at (3, 5), so x = 3 and y = 5 works in **both** equations.');
  add('quadeq', 0, 'Solving by', () => D.fplot({ x: [-5, 6], y: [-14, 10], xs: 1, ys: 4, f: x => x * x - x - 12, points: [[-3, 0, 'x = −3'], [4, 0, 'x = 4']], aria: 'The graph of y = x² − x − 12 crosses the x-axis at −3 and 4' }),
    'y = x² − x − 12. The two solutions are where the curve crosses the x-axis (y = 0).');
  add('quadeq', 3, 'Problems', () => svg(420, 150, 'A rectangle x + 3 long and x wide with area 40', box(90, 8, 240, 105, 'd-p') + B(210, 61, 'Area = 40', 18) + B(210, 134, 'x + 3', 18) + B(72, 61, 'x', 18)),
    'length × width = area, so x(x + 3) = 40. With x = 5 the sides are 8 and 5. Check: 8 × 5 = 40.');
  add('simquad', 1, 'With a circle', () => D.grid({ x: [-6, 6], y: [-6, 6], W: 380, curves: [{ f: x => Math.abs(x) <= 5 ? Math.sqrt(25 - x * x) : NaN }, { f: x => Math.abs(x) <= 5 ? -Math.sqrt(25 - x * x) : NaN }, lab('(3, 4)', 4.4, 4.3), lab('(−4, −3)', -2, -3.5)], lines: [{ m: 1, c: 1, color: c2 }], points: [{ x: 3, y: 4 }, { x: -4, y: -3 }], aria: 'A circle of radius 5 centred on the origin. The line y = x + 1 crosses it at (3, 4) and (−4, −3)' }),
    'The line y = x + 1 cuts the circle x² + y² = 25 in **two** places, so there are two pairs of answers.');
  add('inequal2', 0, 'Quadratic', () => D.fplot({ x: [-4, 5], y: [-8, 10], xs: 1, ys: 2, fns: [{ f: x => x < -2 || x > 3 ? x * x - x - 6 : NaN, color: c1 }, { f: x => x >= -2.03 && x <= 3.03 ? x * x - x - 6 : NaN, color: c2 }], points: [[-2, 0, '−2'], [3, 0, '3']], aria: 'Graph of y = x² − x − 6. It is below the x-axis between −2 and 3' }),
    'y = x² − x − 6. The orange part is **below** the x-axis, so x² − x − 6 < 0 when −2 < x < 3. The other two parts are above it.');
  add('inequal2', 1, 'x²', () => {
    const X = v => 220 + v * 31, line = (y, t) => { let s = L(24, y, 416, y); for (let v = -6; v <= 6; v++) s += L(X(v), y - 5, X(v), y + 5) + (v % 2 === 0 || Math.abs(v) === 3 ? N(X(v), y + 20, MX.n(v), 13) : ''); return s + B(220, y - 42, t, 15); };
    const c = (v, y, f) => `<circle cx="${X(v)}" cy="${y}" r="7" stroke="currentColor" stroke-width="2.5" style="fill:${f ? 'currentColor' : 'var(--card)'}"/>`;
    return svg(440, 200, 'x² < 16 is one piece from −4 to 4 with empty circles. x² ≥ 9 is two pieces: −3 and below, and 3 and above, with filled circles', line(58, 'x² < 16') + L(X(-4), 40, X(4), 40, { c: c1, w: 4 }) + c(-4, 40) + c(4, 40) + line(166, 'x² ≥ 9') + L(X(-3), 148, X(-6), 148, { c: c1, w: 4, ar: 1 }) + L(X(3), 148, X(6), 148, { c: c1, w: 4, ar: 1 }) + c(-3, 148, 1) + c(3, 148, 1));
  }, '**Less than** gives one piece in the middle. **More than** gives two pieces on the outside.');
  add('arith', 1, 'The sum', () => {
    let s = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += box(130 + c * 30, 8 + r * 30, 30, 30, c <= r ? 'd-p' : 'd-o');
    return svg(420, 196, 'A rectangle 5 rows by 6 columns made from two matching staircases of 1 + 2 + 3 + 4 + 5 squares', s + B(220, 180, '6 = first + last', 15) + B(112, 84, '5', 17) + N(98, 84, 'n =', 14, 'end'));
  }, 'Two copies of 1 + 2 + 3 + 4 + 5 make a 5 by 6 rectangle. One copy is **half** of it: {5/2} × 6 = 15.');
  add('functions', 0, 'Function notation', () => machine(['4', '× 3', '12', '+ 1', '13'], null, 'Put in 4, multiply by 3 to get 12, add 1 to get 13'), 'f(x) = 3x + 1 as a machine. Put 4 in and 13 comes out: f(4) = 13.');
  add('functions', 1, 'Domain', () => D.fplot({ x: [0, 15], y: [-1, 4], xs: 1, ys: 1, f: x => x >= 5 ? Math.sqrt(x - 5) : NaN, points: [[5, 0, 'starts at x = 5']], aria: 'Graph of y = root (x − 5). It starts at (5, 0) and there is no curve to the left of 5' }),
    'g(x) = √(x − 5). There is **no curve** to the left of x = 5, because those inputs aren\'t allowed.');
  add('functions', 2, 'Composite', () => machine(['3', 'g', '9', 'f', '19'], null, 'fg(3): put 3 into g to get 9, then put 9 into f to get 19'), 'fg(3): the number meets **g first**. g squares it (9), then f doubles it and adds 1 (19).');
  add('functions', 3, 'Inverse', () => machine(['x', '+ 4', 'x + 4', '÷ 3', 'f(x)'], ['f⁻¹(x)', '− 4', '3x', '× 3', 'x'], 'Top row: x, add 4, divide by 3 gives f(x). Bottom row, going back: x, times 3, subtract 4 gives the inverse'),
    'The inverse runs the machine **backwards**: × 3 first, then − 4. So f⁻¹(x) = 3x − 4.');
  add('graphs2', 0, 'Straight lines', () => D.grid({ x: [-2, 7], y: [-1, 8], W: 380, lines: [{ m: 2, c: 1, color: c1 }, { m: -0.5, c: 5, color: c2 }], points: [{ x: 4, y: 3 }], curves: [lab('(4, 3)', 4.6, 3.6), lab('y = 2x + 1', 5, 7.4), lab('y = −½x + 5', 3.3, 1.5)], aria: 'The line y = 2x + 1 and the line y = −½x + 5 cross at a right angle' }),
    'The gradients 2 and −{1/2} multiply to make −1, so the lines are **perpendicular**.');

  /* ---------------------------------------------------------------- calculus */
  add('calculus', 1, 'Finding a gradient', () => D.fplot({ x: [-3, 4], y: [-8, 12], xs: 1, ys: 4, fns: [{ f: x => x * x * x - 4 * x }, { f: x => x > 0.9 ? 8 * x - 16 : NaN, color: c2 }], points: [[2, 0]], aria: 'The curve y = x³ − 4x with a straight tangent touching it at x = 2. The tangent has gradient 8' }),
    'The orange line is the **tangent** at x = 2: it just touches the curve. Its gradient is 8, the same as the curve at that point.');
  add('calculus', 3, 'Motion', () => svg(440, 134, 'Displacement s differentiates to velocity v, which differentiates to acceleration a', [['s', 'displacement'], ['v', 'velocity'], ['a', 'acceleration']].map(([t, w], i) => { const x = 60 + i * 160; return ring(x, 60, 28, ['d-p', 'd-o', 'd-v'][i]) + B(x, 61, t, 24) + N(x, 108, w, 14); }).join('') + [0, 1].map(i => L(94 + i * 160, 60, 184 + i * 160, 60, { ar: 1, w: 3 }) + N(140 + i * 160, 26, 'differentiate', 13)).join('')),
    'Differentiate once to get velocity. Differentiate again to get acceleration.');

  /* ---------------------------------------------------------------- geometry */
  const TA = [70, 178], TB = [350, 178], TC = [170, 34]; // a triangle for the sine and cosine rules
  add('sinecos', 1, 'The sine rule', () => svg(420, 204, 'Triangle with side a opposite angle A and side b opposite angle B. The matching pairs have the same colour', poly([TA, TB, TC]) + L(...TB, ...TC, { c: c1, w: 5 }) + L(...TA, ...TC, { c: c2, w: 5 }) + ang(...TA, 0, 55, 26, '') + ang(...TB, 141, 180, 32, '').replace(c1, c2) + B(TA[0] + 44, TA[1] - 18, 'A', 18) + B(TB[0] - 54, TB[1] - 14, 'B', 18) + B(278, 92, 'a', 19) + B(104, 98, 'b', 19)),
    'Each side goes with the angle **opposite** it: a with A, and b with B. You need one complete pair to start.');
  add('sinecos', 2, 'The cosine rule', () => svg(420, 204, 'Triangle with angle A between sides b and c. The side a is opposite A', poly([TA, TB, TC]) + L(...TA, ...TB, { c: c2, w: 5 }) + L(...TA, ...TC, { c: c2, w: 5 }) + ang(...TA, 0, 55, 26, '') + B(TA[0] + 44, TA[1] - 18, 'A', 18) + B(300, 92, 'a = ?', 18) + B(104, 98, 'b', 19) + B(210, 196, 'c', 19)),
    'You know the two orange sides and the angle **between** them. The rule finds the side opposite.');
  add('sinecos', 3, 'Area', () => svg(420, 204, 'Shaded triangle with sides a and b and the angle C between them', poly([TA, TB, TC], 'd-p') + L(...TA, ...TB, { c: c2, w: 5 }) + L(...TA, ...TC, { c: c2, w: 5 }) + ang(...TA, 0, 55, 26, '') + B(TA[0] + 44, TA[1] - 18, 'C', 18) + B(104, 98, 'b', 19) + B(210, 196, 'a', 19)),
    'The angle C must be **between** the two sides you use.');
  add('trig3d', 1, 'The angle between', () => D.rt({ base: 10, height: 5, lb: '10 cm', lh: '5 cm', ang: 'θ' }), 'The triangle taken out of the 3D box and laid flat: the base diagonal is 10 cm and the height is 5 cm.');
  add('trig3d', 2, 'Angles of elevation', () => svg(420, 218, 'A tower 40 m away. The angle of elevation from the ground to the top is 32°. The angle of depression from the top is also 32°', box(330, 26, 44, 162, 'd-soft') + L(30, 188, 400, 188) + L(60, 188, 330, 26, { c: c1 }) + L(330, 26, 170, 26, { dash: 1 }) + ang(60, 188, 0, 31, 46, '32°', 74) + ang(330, 26, 180, 211, 46, '32°', 74) + N(96, 104, 'elevation', 14) + N(218, 12, 'depression', 14) + B(195, 206, '40 m', 15) + B(396, 108, 'h', 17) + dot(60, 188)),
    'Both angles are measured from the **horizontal**. They are equal, because they are alternate angles.');
  add('sectors', 1, 'Examples', () => svg(420, 176, 'A sector with radius 6 cm and angle 60°', '<path d="M130 150 H280 A150 150 0 0 0 205 20.1 Z" class="d-line d-soft"/><path d="M280 150 A150 150 0 0 0 205 20.1" class="d-line" style="color:' + c2 + ';stroke-width:5"/>' + ang(130, 150, 0, 60, 30, '60°', 54) + B(205, 167, '6 cm') + B(136, 78, '6 cm') + B(282, 70, 'arc', 16, 'start')), '60° is one sixth of a full turn, so the arc is one sixth of the circumference and the area is one sixth of the circle.');
  add('solids', 0, 'The formulas', () => svg(440, 168, 'A sphere with radius r, a cone with radius r, height h and slanted side l, and a square-based pyramid with height h',
    ring(74, 78, 54, 'd-soft') + '<path d="M20 78 A54 14 0 0 0 128 78" class="d-line"/><path d="M20 78 A54 14 0 0 1 128 78" class="d-dash" opacity=".5"/>' + L(74, 78, 128, 78, { c: c2 }) + dot(74, 78, '', 3) + B(100, 66, 'r', 15) + N(74, 156, 'Sphere', 14) +
    '<path d="M170 122 L220 14 L270 122 A50 13 0 0 1 170 122" class="d-line d-soft"/><path d="M170 122 A50 13 0 0 1 270 122" class="d-dash" opacity=".5"/>' + L(220, 14, 220, 122, { dash: 1 }) + L(220, 122, 270, 122, { c: c2 }) + B(209, 80, 'h', 15) + B(243, 111, 'r', 15) + B(258, 62, 'l', 16) + N(220, 156, 'Cone', 14) +
    poly([[312, 112], [388, 132], [368, 14]]) + poly([[388, 132], [428, 104], [368, 14]]) + L(368, 14, 370, 112, { dash: 1 }) + B(358, 82, 'h', 15) + N(370, 156, 'Pyramid', 14)),
    'h is the **upright** height. l is the length of the cone\'s **slanted** side.');
  add('solids', 2, 'Hemispheres', () => D.sphere({ half: 1, r: 'r' }), 'Half a sphere has a curved surface **and** a flat circle. Count both for the total surface area.');
  add('solids', 3, 'Compound', () => svg(420, 226, 'Left: a cone on top of a cylinder. Right: a hemisphere on top of an upside-down cone',
    '<path d="M65 96 V178 A55 14 0 0 0 175 178 V96" class="d-line d-p" fill-opacity=".5"/><path d="M65 96 L120 12 L175 96 A55 14 0 0 1 65 96" class="d-line d-o" fill-opacity=".5"/>' + N(120, 214, 'cone + cylinder', 14) + B(120, 78, 'cone', 14) + B(120, 150, 'cylinder', 14) +
    '<path d="M245 78 L300 196 L355 78 A55 14 0 0 1 245 78" class="d-line d-p" fill-opacity=".5"/><path d="M245 78 A55 55 0 0 1 355 78 A55 14 0 0 1 245 78" class="d-line d-o" fill-opacity=".5"/>' + N(300, 214, 'hemisphere + cone', 14) + B(300, 56, 'hemisphere', 13) + B(300, 118, 'cone', 14)),
    'Find each volume by itself, then add them.');
  add('similar', 0, 'Similar', () => svg(420, 196, 'Two triangles the same shape. The small one has sides 3, 4 and 5. The big one has sides 6, 8 and 10', poly([[36, 160], [116, 160], [36, 100]], 'd-p') + poly([[210, 160], [370, 160], [210, 40]], 'd-o') + B(76, 178, '4', 17) + B(22, 130, '3', 17) + B(86, 122, '5', 17) + B(290, 178, '8', 17) + B(196, 100, '6', 17) + B(306, 88, '10', 17) + L(130, 116, 186, 116, { ar: 1, w: 3 }) + B(156, 98, '× 2', 16)),
    'Every side has been multiplied by 2, so k = 2. The angles stay the same.');
  add('similar', 1, 'Area and volume', () => svg(420, 214, 'A 1 by 1 by 1 cube next to a 2 by 2 by 2 cube. Edges double, each face has 4 squares and it takes 8 small cubes', cubes(block(1, 1, 1), 100, 98, 40) + cubes(block(2, 2, 2), 290, 88, 40) + B(100, 194, '1 small cube', 15) + B(290, 194, '8 small cubes', 15)),
    'k = 2: the edges **double**, each face is made of **4** small squares, and it takes **8** small cubes to fill it.');

  /* ---------------------------------------------------------------- vectors */
  add('vectors', 0, 'What a vector', () => D.grid({ x: [-1, 6], y: [-1, 4], W: 340, arrows: [{ from: [1, 3], to: [4, 1], color: c1 }], curves: [lab('3 right', 2.5, 3.4), lab('2 down', 4.95, 2.4), lab('A', .7, 3.3), lab('B', 4.2, .65)], shapes: [{ pts: [[1, 3], [4, 3], [4, 1]], cls: 'd-soft' }], points: [{ x: 1, y: 3 }], aria: 'An arrow from A to B that goes 3 right and 2 down' }),
    'The vector from A to B is [[3;−2]]: 3 right, 2 down.');
  add('vectors', 2, 'Magnitude', () => D.grid({ x: [-1, 5], y: [-5, 1], W: 340, shapes: [{ pts: [[0, 0], [3, 0], [3, -4]], cls: 'd-soft' }], arrows: [{ from: [0, 0], to: [3, -4], color: c1 }], curves: [lab('3', 1.5, .45), lab('4', 3.4, -2), lab('5', 1.1, -2.3)], aria: 'The vector 3 right, 4 down is the hypotenuse of a right-angled triangle with sides 3 and 4, so its length is 5' }),
    'The vector is the hypotenuse of a right-angled triangle, so use Pythagoras. Ignore the minus sign for the length.');
  add('vectors', 3, 'Vector geometry', () => { const O = [50, 180], A = [130, 30], Q = [360, 150], M = [245, 90]; return svg(420, 210, 'Triangle O A B. The arrow from O to A is a, from O to B is b. M is the midpoint of AB', L(...O, ...A, { c: c1, ar: 1, w: 3.5 }) + L(...O, ...Q, { c: c2, ar: 1, w: 3.5 }) + L(...A, ...Q, { ar: 1 }) + L(...O, ...M, { dash: 1, c: c3 }) + dot(...M, 'd-v', 6) + B(74, 98, 'a', 20) + B(214, 184, 'b', 20) + B(36, 190, 'O') + B(124, 14, 'A') + B(376, 156, 'B') + B(254, 72, 'M') + B(312, 98, 'b − a', 16, 'start')); },
    'From A to B: go **back** along a (−a), then along b. So AB = b − a.');

  /* ---------------------------------------------------------------- statistics and probability */
  add('histograms', 0, 'Frequency density', () => svg(420, 188, 'One bar of a histogram: 20 wide and 2 tall. Its area is 40, which is the frequency', box(130, 20, 180, 120, 'd-p') + B(220, 70, 'area = 40', 18) + N(220, 96, '= frequency', 14) + B(220, 164, 'class width = 20', 15) + B(120, 72, 'frequency', 14, 'end') + B(120, 91, 'density = 2', 14, 'end')),
    'Width × height = 20 × 2 = 40. In a histogram, the **area** is the frequency, not the height.');
  add('histograms', 2, 'Estimating', () => {
    const X = t => 62 + t * 362 / 70, Y = d => 234 - d * 218 / 3.5, part = (a, b, d) => `<rect x="${X(a).toFixed(1)}" y="${Y(d).toFixed(1)}" width="${(X(b) - X(a)).toFixed(1)}" height="${(234 - Y(d)).toFixed(1)}" class="d-line d-o"/>`;
    return D.hist({ bars: [[0, 10, 1.5], [10, 20, 3], [20, 40, 2], [40, 70, 0.5]], xmax: 70, ymax: 3.5, xstep: 10, ystep: 0.5, xlab: 'Time (t minutes)', aria: 'The same histogram with the parts from 30 to 40 and from 40 to 50 shaded. Their areas are 20 and 5' }).replace('</svg>', part(30, 40, 2) + part(40, 50, .5) + B(X(35), Y(1), '20', 16) + B(X(45), Y(.25), '5', 14) + '</svg>');
  }, 'Shade the part you want, from 30 to 50, and add its areas: 20 + 5 = 25.');
  add('cumfreq', 2, 'Quartiles', () => { const v = [3, 5, 6, 8, 9, 11, 12, 14, 15, 18, 20], X = i => 26 + i * 36.8, q = { 2: 'Q1', 5: 'median', 8: 'Q3' }; return svg(420, 142, 'Eleven numbers in order. The 3rd is Q1, the 6th is the median and the 9th is Q3. The IQR is the distance from Q1 to Q3', v.map((n, i) => box(X(i) - 16, 36, 32, 34, q[i] ? 'd-o' : 'd-card', 5) + (q[i] ? B : N)(X(i), 54, n, 15) + (q[i] ? B(X(i), 18, q[i], 14) : '')).join('') + span(X(2), X(8), 78, 'IQR = 15 − 6 = 9')); },
    'The three quartiles cut the list into **four** equal groups of 2 numbers. The IQR covers the middle half.');
  add('cumfreq', 3, 'More than', () => D.graph({ xmax: 60, ymax: 80, xstep: 10, ystep: 10, xlab: 'Time (minutes)', ylab: 'Cumulative frequency', pts: [[0, 0], [10, 6], [20, 22], [30, 48], [40, 66], [50, 76], [60, 80]], guides: [[45, 71]], aria: 'Cumulative frequency graph. Going up from 45 minutes and across gives about 71' }),
    'Go **up** from 45 to the curve, then **across**: about 71 took 45 minutes or less. The other 9 took longer.');
  add('probability2', 0, 'AND and OR', () => svg(430, 154, 'Left: two separate circles, A and B can\'t both happen. Right: two overlapping circles, the overlap is counted twice', box(8, 8, 196, 110) + ring(62, 63, 38, 'd-p') + ring(150, 63, 38, 'd-o') + B(62, 64, 'A', 18) + B(150, 64, 'B', 18) + N(106, 138, 'Mutually exclusive', 14) + box(226, 8, 196, 110) + ring(296, 63, 42, 'd-p') + ring(352, 63, 42, 'd-o') + B(276, 64, 'A', 18) + B(372, 64, 'B', 18) + N(324, 138, 'Can both happen', 14)),
    'On the right, adding P(A) and P(B) counts the overlap **twice**. That is why you take P(A and B) away once.');
  add('probability2', 3, 'Conditional', () => svg(420, 204, 'A circle for French with 18 who do only French and 12 who also do Spanish. A second circle for Spanish overlaps it', ring(160, 108, 80, 'd-p') + '<circle cx="265" cy="108" r="80" class="d-dash"/>' + B(110, 16, 'French', 16) + B(318, 16, 'Spanish', 16) + B(126, 109, '18', 22) + B(213, 109, '12', 22)),
    'Given French: only look **inside the French circle**. That is 18 + 12 = 30 students, and 12 of them do Spanish.');
  add('probability2', 4, 'At least one', () => D.tree({ p: ['0.3', '0.7'], q: [['0.3', '0.7'], ['0.3', '0.7']], names: ['R', 'D'], head: 'Day 2', aria: 'Tree diagram for two days. Each day has rain 0.3 and dry 0.7. Only the bottom route, dry then dry, has no rain' }),
    'R = rain, D = dry. Three of the four routes have some rain. It is quicker to find the one that doesn\'t (0.7 × 0.7 = 0.49) and take it from 1.');
})();
