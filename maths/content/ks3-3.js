/* Maths – Year 9 (KS3) Geometry and measures topics. Format: see ks3-1.js */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, r, n, b } = MX;
  const D = window.SUBJECT.diagrams;
  const PI = Math.PI, rad = d => d * PI / 180, deg = x => x * 180 / PI;
  const cm = v => n(v) + ' cm';

  /* note diagrams */
  D.n_straight = () => D.rays({ straight: true, dirs: [0, 130, 180], labels: ['130°', '50°'] });
  D.n_point = () => D.rays({ full: true, dirs: [20, 120, 230], labels: ['100°', '110°', '150°'] });
  D.n_parallel = () => D.parallel({ theta: 60, labels: { 0: 'a', 4: 'a', 2: 'b', 5: 'c' } });
  D.n_rect = () => D.poly({ pts: [[0, 0], [6, 0], [6, 3], [0, 3]], sides: ['length l', 'width w', '', ''], right: [0, 1, 2, 3] });
  D.n_tri = () => D.poly({ pts: [[0, 0], [7, 0], [2.5, 3.5]], sides: ['base b', '', ''], lines: [{ from: [2.5, 3.5], to: [2.5, 0], dash: true, label: 'height h', right: [0, 0], off: -1 }] });
  D.n_trap = () => D.poly({ pts: [[0, 0], [8, 0], [6, 3], [1.5, 3]], sides: ['b', '', 'a', ''], lines: [{ from: [1.5, 3], to: [1.5, 0], dash: true, label: 'h', right: [0, 0], off: -1 }] });
  D.n_pyth = () => D.rt({ base: 4, height: 3, lb: 'b', lh: 'a', lc: 'c (hypotenuse)' });
  D.n_trig = () => D.rt({ base: 4, height: 3, lb: 'A (adjacent)', lh: 'O (opposite)', lc: 'H (hypotenuse)', ang: 'θ' });
  D.n_cuboid = () => D.cuboid({ l: 'length', w: 'width', h: 'height' });
  D.n_cyl = () => D.cylinder({ r: 'r', h: 'h' });
  D.n_reflect = () => D.grid({ x: [-5, 5], y: [-1, 5], shapes: [{ pts: [[-4, 1], [-1, 1], [-1, 3]], label: 'A' }, { pts: [[4, 1], [1, 1], [1, 3]], label: 'B', cls: 'd-o' }], lines: [{ x: 0, label: 'mirror line', dash: true }], aria: 'Triangle A reflected in the y-axis to make triangle B' });

/* ================================================================ 14 Angles */
secs.push({
  id: "angles", group: "Geometry and measures", icon: "🧭", title: "Angles and polygons",
  notes: [
    { h: "Angle facts",
      list: ["Angles on a **straight line** add up to **180°**", "Angles **around a point** add up to **360°**", "**Vertically opposite** angles are **equal** (where two straight lines cross)"],
      diagram: "n_straight", caption: "130° + 50° = 180°",
      tip: "Types of angle: **acute** (less than 90°), **right** (90°), **obtuse** (between 90° and 180°), **reflex** (more than 180°)." },
    { h: "Triangles and quadrilaterals",
      list: ["Angles in a **triangle** add up to **180°**", "Angles in a **quadrilateral** add up to **360°**",
             "An **isosceles** triangle has two equal sides and two equal angles", "An **equilateral** triangle has three equal sides, and every angle is 60°"],
      tip: "The two equal angles of an isosceles triangle are at the bottom of the two equal sides." },
    { h: "Parallel lines",
      diagram: "n_parallel", caption: "a and a are equal. b and c add to 180°.",
      list: ["**Corresponding** angles are equal (an F shape)", "**Alternate** angles are equal (a Z shape)", "**Co-interior** angles add up to 180° (a C or U shape)"],
      tip: "In an exam, always give the **reason** with the name: 'alternate angles are equal'." },
    { h: "Polygons",
      eq: ["Sum of interior angles = (n − 2) × 180°", "Exterior angles of any polygon add up to 360°", "Regular polygon: one exterior angle = {360/n}", "Interior angle + exterior angle = 180°"],
      p: ["A regular hexagon (6 sides): exterior angle = 360 ÷ 6 = 60°, so interior angle = 180 − 60 = 120°."],
      tip: "**Regular** means all sides and all angles are equal." }
  ],
  practice: [
    { title: "Angles on a line and around a point", gen() {
      const full = Math.random() < 0.45, total = full ? 360 : 180, k = full ? ri(3, 4) : ri(2, 3);
      let parts; do { parts = []; let left = total; for (let i = 0; i < k - 1; i++) { const v = ri(25, Math.min(160, left - 25 * (k - 1 - i))); parts.push(v); left -= v; } parts.push(left); } while (parts.some(v => v < 25 || v > 175));
      const u = ri(0, k - 1), dirs = [], labs = parts.map((v, i) => i === u ? 'x' : v + '°');
      let a = full ? ri(0, 40) : 0; parts.forEach(v => { dirs.push(a); a += v; }); if (!full) dirs.push(180);
      const known = parts.filter((v, i) => i !== u);
      return { q: `Find the angle **x**.`, a: parts[u], unit: '°', svg: D.rays({ full, straight: !full, dirs, labels: labs }),
        steps: [full ? 'Angles around a point add up to 360°.' : 'Angles on a straight line add up to 180°.', `x = ${total} − ${known.join(' − ')} = **${parts[u]}°**`] };
    } },
    { title: "Angles in a triangle", gen() {
      const iso = Math.random() < 0.35;
      if (iso) {
        const apex = pick([20, 30, 40, 50, 70, 80, 100, 110, 120]), base = (180 - apex) / 2, askBase = Math.random() < 0.6;
        const A = rad(base), t = Math.sin(A) / Math.sin(2 * A);
        const svg = D.poly({ pts: [[0, 0], [1, 0], [0.5, Math.tan(A) * 0.5]], angles: askBase ? { 0: 'x', 2: apex + '°' } : { 0: base + '°', 2: 'x' } });
        return { q: `This triangle is **isosceles**: the two sloping sides are equal. Find **x**.`, a: askBase ? base : apex, unit: '°', svg,
          steps: askBase ? ['Angles in a triangle add up to 180°. The two base angles are equal.', `180 − ${apex} = ${180 - apex}`, `${180 - apex} ÷ 2 = **${base}°**`] : ['The two base angles are equal, so both are ' + base + '°.', `x = 180 − ${base} − ${base} = **${apex}°**`] };
      }
      let A, B; do { A = ri(25, 100); B = ri(25, 100); } while (A + B > 155);
      const C = 180 - A - B, tt = Math.sin(rad(B)) / Math.sin(rad(A + B));
      const svg = D.poly({ pts: [[0, 0], [1, 0], [tt * Math.cos(rad(A)), tt * Math.sin(rad(A))]], angles: { 0: A + '°', 1: B + '°', 2: 'x' } });
      return { q: 'Find the angle **x**.', a: C, unit: '°', svg, steps: ['Angles in a triangle add up to 180°.', `x = 180 − ${A} − ${B} = **${C}°**`] };
    } },
    { title: "Parallel lines", gen() {
      const th = ri(45, 75), g = ri(0, 7); let u; do u = ri(0, 7); while (u === g);
      const val = j => j % 2 === 0 ? th : 180 - th, top = j => j < 4, jj = j => j % 4;
      let reason;
      if (top(g) === top(u)) reason = (jj(g) + 2) % 4 === jj(u) ? '**Vertically opposite** angles are equal.' : 'They are next to each other on a **straight line**, so they add up to 180°.';
      else {
        const [t, bt] = top(g) ? [jj(g), jj(u)] : [jj(u), jj(g)];
        if (t === bt) reason = '**Corresponding** angles are equal (F shape).';
        else if ((t === 2 && bt === 0) || (t === 3 && bt === 1)) reason = '**Alternate** angles are equal (Z shape).';
        else if ((t === 2 && bt === 1) || (t === 3 && bt === 0)) reason = '**Co-interior** angles add up to 180° (C shape).';
        else reason = val(g) === val(u) ? 'Use vertically opposite angles, then corresponding angles – they come out equal.' : 'Use a straight line (180°), then corresponding angles.';
      }
      const labels = {}; labels[g] = val(g) + '°'; labels[u] = 'x';
      return { q: 'The two horizontal lines are **parallel**. Find **x**.', a: val(u), unit: '°', svg: D.parallel({ theta: th, labels }),
        steps: [reason, val(u) === val(g) ? `x = **${val(u)}°**` : `x = 180 − ${val(g)} = **${val(u)}°**`] };
    } },
    { title: "Angles in polygons", gen() {
      const nn = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 36]), ext = 360 / nn, names = { 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' }, nm = names[nn] ? `regular ${names[nn]} (${nn} sides)` : `regular polygon with ${nn} sides`, t = ri(1, 4);
      if (t === 1) return { q: `Find the size of one **exterior** angle of a ${nm}.`, a: ext, unit: '°', steps: ['Exterior angles add up to 360°.', `360 ÷ ${nn} = **${n(ext)}°**`] };
      if (t === 2) return { q: `Find the size of one **interior** angle of a ${nm}.`, a: 180 - ext, unit: '°', steps: [`Exterior angle: 360 ÷ ${nn} = ${n(ext)}°`, `Interior = 180 − ${n(ext)} = **${n(180 - ext)}°**`] };
      if (t === 3) { const m = ri(4, 12); return { q: `Find the **sum** of the interior angles of a polygon with **${m} sides**.`, a: (m - 2) * 180, unit: '°', steps: ['Sum = (n − 2) × 180', `(${m} − 2) × 180 = ${m - 2} × 180 = **${(m - 2) * 180}°**`] }; }
      return { q: `Each exterior angle of a regular polygon is **${n(ext)}°**. How many sides does it have?`, a: nn, steps: ['The exterior angles add up to 360°.', `360 ÷ ${n(ext)} = **${nn} sides**`] };
    } }
  ],
  cards: [
    { q: "What do angles on a straight line add up to?", a: "180°" },
    { q: "What do angles around a point add up to?", a: "360°" },
    { q: "What do the angles in a triangle add up to?", a: "180°" },
    { q: "What do the angles in a quadrilateral add up to?", a: "360°" },
    { q: "What are vertically opposite angles?", a: "The opposite angles where two straight lines cross. They are equal." },
    { q: "Alternate angles: equal or add to 180°?", a: "Equal (Z shape)." },
    { q: "Co-interior angles: equal or add to 180°?", a: "They add to 180° (C shape)." },
    { q: "What is the sum of the interior angles of a pentagon?", a: "540° ((5 − 2) × 180)" },
    { q: "What do the exterior angles of a polygon add up to?", a: "360°" },
    { q: "What is a reflex angle?", a: "An angle bigger than 180°." }
  ],
  quiz: [
    { q: "Two angles on a straight line are 65° and x. What is x?", options: ["115°", "295°", "25°", "125°"], answer: 0, explain: "180 − 65 = 115°." },
    { q: "Two angles of a triangle are 48° and 77°. What is the third?", options: ["55°", "65°", "125°", "235°"], answer: 0, explain: "180 − 48 − 77 = 55°." },
    { q: "An isosceles triangle has a top angle of 40°. What is each base angle?", options: ["70°", "140°", "40°", "50°"], answer: 0, explain: "180 − 40 = 140, shared equally: 70° each." },
    { q: "Which angles are equal and make a Z shape?", options: ["Alternate angles", "Corresponding angles", "Co-interior angles", "Reflex angles"], answer: 0, explain: "Alternate angles sit inside the parallel lines, on opposite sides of the crossing line." },
    { q: "What is the interior angle of a regular octagon?", options: ["135°", "45°", "1080°", "120°"], answer: 0, explain: "Exterior = 360 ÷ 8 = 45°. Interior = 180 − 45 = 135°." },
    { q: "Each exterior angle of a regular polygon is 30°. How many sides does it have?", options: ["12", "6", "30", "10"], answer: 0, explain: "360 ÷ 30 = 12." },
    { type: "tf", q: "An obtuse angle is between 90° and 180°.", answer: true, explain: "Acute < 90°, right = 90°, obtuse between 90° and 180°, reflex > 180°." },
    { type: "match", q: "Match each pair of angles with its rule.", pairs: [["Corresponding", "equal (F)"], ["Alternate", "equal (Z)"], ["Co-interior", "add to 180° (C)"], ["Vertically opposite", "equal (X)"]], explain: "Learn the letter shapes to help you spot them." }
  ],
  exam: [
    { q: "ABC is a straight line. Angle ABD = 3x and angle DBC = 2x + 30. Work out the value of x. Give a reason.", marks: 3,
      points: ["3x + 2x + 30 = 180", "x = 30", "Reason: angles on a straight line add up to 180°"],
      model: "Angles on a straight line add up to 180°, so 3x + 2x + 30 = 180. 5x = 150, so x = 30." },
    { q: "Work out the size of one interior angle of a regular decagon (10 sides). Show your working.", marks: 2,
      points: ["360 ÷ 10 = 36, or (10 − 2) × 180 = 1440", "144°"],
      model: "Exterior angle = 360 ÷ 10 = 36°. Interior angle = 180 − 36 = 144°. (Or 1440 ÷ 10 = 144°.)" },
    { q: "Two parallel lines are crossed by a straight line. One angle is 72°. The angle x is alternate to it. Write down x and give a reason.", marks: 2,
      points: ["x = 72°", "Alternate angles are equal"], model: "x = 72°, because alternate angles are equal." }
  ],
  words: [
    { w: "parallel", syl: "par-al-lel", def: "Lines that stay the same distance apart and never meet." },
    { w: "isosceles", syl: "i-sos-ce-les", say: "eye, soss, uh, leez", def: "A triangle with two equal sides and two equal angles.", tip: "i-SOS-ce-les: an S.O.S. in the middle." },
    { w: "equilateral", syl: "e-qui-lat-er-al", def: "A triangle with all sides equal and all angles 60°.", tip: "equi (equal) + lateral (sides)." },
    { w: "alternate", syl: "al-ter-nate", def: "Alternate angles make a Z shape and are equal." },
    { w: "polygon", syl: "pol-y-gon", def: "A flat shape with straight sides." },
    { w: "quadrilateral", syl: "quad-ri-lat-er-al", def: "A shape with four straight sides." }
  ]
});

/* ================================================================ 15 Area and perimeter */
secs.push({
  id: "area", group: "Geometry and measures", icon: "⬛", title: "Perimeter, area and circles",
  notes: [
    { h: "Perimeter and area",
      p: ["**Perimeter** is the distance all the way round the outside. Add up all the sides.", "**Area** is the space inside. It is measured in square units: cm², m²."],
      table: { head: ["Shape", "Area formula"], rows: [["Rectangle", "length × width"], ["Triangle", "{1/2} × base × height"], ["Parallelogram", "base × height"], ["Trapezium", "{1/2}(a + b) × h"]] },
      tip: "The **height** must be **perpendicular** (at right angles) to the base – not the sloping side." },
    { h: "Triangles and trapeziums",
      diagram: "n_tri", caption: "Area of a triangle = {1/2} × b × h",
      p2: ["A **trapezium** has one pair of parallel sides, a and b. Add them, halve, then multiply by the height."],
      eq: ["a = 4, b = 10, h = 5: {1/2} × (4 + 10) × 5 = 35"] },
    { h: "Circles",
      diagram: "circleParts",
      eq: ["Circumference C = πd = 2πr", "Area A = πr²"],
      p: ["The **diameter** is twice the **radius**: d = 2r. π (pi) ≈ 3.142."],
      tip: "For the area, always use the **radius**. If you are given the diameter, halve it first!" },
    { h: "Compound shapes",
      p: ["Split the shape into rectangles and triangles. Work out each area, then add them (or subtract a hole)."],
      tip: "Missing lengths: opposite sides of a rectangle are equal, so you can often work them out by adding or subtracting." }
  ],
  practice: [
    { title: "Rectangles", gen() {
      const l = ri(3, 20), w = ri(2, Math.min(15, l)), area = Math.random() < 0.6;
      const svg = D.poly({ pts: [[0, 0], [l, 0], [l, w], [0, w]], sides: [cm(l), cm(w), '', ''], right: [0, 1, 2, 3] });
      return area ? { q: 'Find the **area** of this rectangle.', a: l * w, unit: 'cm²', svg, steps: ['Area = length × width', `${l} × ${w} = **${l * w} cm²**`] }
        : { q: 'Find the **perimeter** of this rectangle.', a: 2 * (l + w), unit: 'cm', svg, steps: ['Add all four sides. Opposite sides are equal.', `${l} + ${w} + ${l} + ${w} = **${2 * (l + w)} cm**`] };
    } },
    { title: "Triangles and parallelograms", gen() {
      const bb = ri(3, 16), h = ri(2, 12), tri = Math.random() < 0.55, p = r(bb * (0.25 + Math.random() * 0.5), 2), s = r(bb * (0.2 + Math.random() * 0.3), 2);
      if (tri) return { q: 'Find the **area** of this triangle.', a: bb * h / 2, unit: 'cm²',
        svg: D.poly({ pts: [[0, 0], [bb, 0], [p, h]], sides: [cm(bb), '', ''], lines: [{ from: [p, h], to: [p, 0], dash: true, label: cm(h), right: [0, 0], off: -1 }] }),
        steps: ['Area = {1/2} × base × height', `{1/2} × ${bb} × ${h} = ${bb * h} ÷ 2 = **${n(bb * h / 2)} cm²**`] };
      return { q: 'Find the **area** of this parallelogram.', a: bb * h, unit: 'cm²',
        svg: D.poly({ pts: [[0, 0], [bb, 0], [bb + s, h], [s, h]], sides: [cm(bb), '', '', ''], lines: [{ from: [s, h], to: [s, 0], dash: true, label: cm(h), right: [0, 0], off: -1 }] }),
        steps: ['Area = base × perpendicular height', `${bb} × ${h} = **${bb * h} cm²**`] };
    } },
    { title: "Trapeziums", gen() {
      const B = ri(6, 16), a = ri(2, B - 2), h = ri(2, 10), s1 = r((B - a) * (0.2 + Math.random() * 0.6), 2);
      return { q: 'Find the **area** of this trapezium.', a: (a + B) * h / 2, unit: 'cm²',
        svg: D.poly({ pts: [[0, 0], [B, 0], [s1 + a, h], [s1, h]], sides: [cm(B), '', cm(a), ''], lines: [{ from: [s1, h], to: [s1, 0], dash: true, label: cm(h), right: [0, 0], off: -1 }] }),
        steps: ['Area = {1/2}(a + b) × h', `Add the parallel sides: ${a} + ${B} = ${a + B}`, `Halve: ${n((a + B) / 2)}`, `× ${h} = **${n((a + B) * h / 2)} cm²**`] };
    } },
    { title: "Circles: area and circumference", gen() {
      const v = ri(2, 15), giveD = Math.random() < 0.4, rr = giveD ? v / 2 : v, area = Math.random() < 0.5, ans = area ? PI * rr * rr : 2 * PI * rr;
      return { q: `Find the **${area ? 'area' : 'circumference'}** of a circle with **${giveD ? 'diameter' : 'radius'} ${v} cm**. Give your answer to 1 decimal place.`, a: r(ans, 1), tol: 0.004, rel: true, unit: area ? 'cm²' : 'cm', show: n(r(ans, 1)),
        svg: D.circle({ kind: giveD ? 'd' : 'r', label: cm(v) }),
        steps: (giveD && area ? [`Area needs the radius: ${v} ÷ 2 = ${n(rr)} cm`] : []).concat(area ? [`A = πr² = π × ${n(rr)}²`, `= π × ${n(rr * rr)} = ${n(r(ans, 3))}…`, `≈ **${n(r(ans, 1))} cm²**`]
          : [giveD ? `C = πd = π × ${v}` : `C = 2πr = 2 × π × ${v}`, `= ${n(r(ans, 3))}…`, `≈ **${n(r(ans, 1))} cm**`]) };
    } },
    { title: "Compound shapes", gen() {
      const W = ri(6, 14), H = ri(6, 12), a = ri(2, W - 3), c = ri(2, H - 3), area = a * H + (W - a) * c;
      return { q: 'Find the **area** of this shape. All corners are right angles.', a: area, unit: 'cm²',
        svg: D.poly({ pts: [[0, 0], [W, 0], [W, c], [a, c], [a, H], [0, H]], sides: [cm(W), cm(c), '', '', cm(a), cm(H)], right: [0, 1, 2, 4, 5] }),
        steps: ['Split it into two rectangles.', `Tall rectangle: ${a} × ${H} = ${a * H}`, `Other rectangle: (${W} − ${a}) × ${c} = ${W - a} × ${c} = ${(W - a) * c}`, `Total: ${a * H} + ${(W - a) * c} = **${area} cm²**`] };
    } }
  ],
  cards: [
    { q: "What is perimeter?", a: "The distance all the way round the outside of a shape." },
    { q: "What is the area of a triangle?", a: "{1/2} × base × height" },
    { q: "What is the area of a parallelogram?", a: "Base × perpendicular height" },
    { q: "What is the area of a trapezium?", a: "{1/2}(a + b) × h, where a and b are the parallel sides" },
    { q: "What is the circumference of a circle?", a: "C = πd (or 2πr)" },
    { q: "What is the area of a circle?", a: "A = πr²" },
    { q: "How are the radius and diameter linked?", a: "The diameter is twice the radius." },
    { q: "What is a chord?", a: "A straight line joining two points on a circle (that doesn't go through the centre)." },
    { q: "What units is area measured in?", a: "Square units, such as cm² or m²." }
  ],
  quiz: [
    { q: "A rectangle is 9 cm by 4 cm. What is its perimeter?", options: ["26 cm", "36 cm", "13 cm", "18 cm"], answer: 0, explain: "9 + 4 + 9 + 4 = 26 cm." },
    { q: "A triangle has base 10 cm and height 7 cm. What is its area?", options: ["35 cm²", "70 cm²", "17 cm²", "34 cm²"], answer: 0, explain: "{1/2} × 10 × 7 = 35 cm²." },
    { q: "A trapezium has parallel sides 5 cm and 9 cm, and height 4 cm. What is its area?", options: ["28 cm²", "56 cm²", "180 cm²", "18 cm²"], answer: 0, explain: "{1/2} × (5 + 9) × 4 = 7 × 4 = 28 cm²." },
    { q: "A circle has radius 5 cm. What is its area to 1 d.p.?", options: ["78.5 cm²", "31.4 cm²", "15.7 cm²", "314.2 cm²"], answer: 0, explain: "π × 5² = 25π = 78.5 cm²." },
    { q: "A circle has diameter 10 cm. What is its circumference to 1 d.p.?", options: ["31.4 cm", "62.8 cm", "78.5 cm", "15.7 cm"], answer: 0, explain: "C = πd = π × 10 = 31.4 cm." },
    { type: "tf", q: "To find the area of a circle from its diameter, you can put the diameter straight into πr².", answer: false, explain: "You must halve the diameter to get the radius first." },
    { type: "match", q: "Match each shape to its area formula.", pairs: [["Rectangle", "l × w"], ["Triangle", "{1/2} × b × h"], ["Circle", "πr²"], ["Trapezium", "{1/2}(a + b)h"]], explain: "Learn these – only some are given in exams." }
  ],
  exam: [
    { q: "A circular pond has a radius of 3.5 m. (a) Work out its area. (b) A fence goes all the way round the edge. How long is the fence? Give your answers to 1 decimal place.", marks: 4,
      points: ["(a) π × 3.5²", "(a) 38.5 m²", "(b) 2 × π × 3.5 or π × 7", "(b) 22.0 m"],
      model: "(a) Area = π × 3.5² = 38.48… ≈ 38.5 m². (b) Circumference = π × 7 = 21.99… ≈ 22.0 m." },
    { q: "An L-shaped room is a 6 m by 5 m rectangle with a 2 m by 3 m rectangle cut out of one corner. Carpet costs £12 per m². How much does it cost to carpet the room?", marks: 3,
      points: ["6 × 5 = 30 and 2 × 3 = 6", "30 − 6 = 24 m²", "24 × 12 = £288"],
      model: "Area = 6 × 5 − 2 × 3 = 30 − 6 = 24 m². Cost = 24 × £12 = £288." }
  ],
  words: [
    { w: "perimeter", syl: "pe-rim-e-ter", def: "The distance around the outside of a shape.", tip: "It has 'rim' in it – the rim goes round the edge." },
    { w: "circumference", syl: "cir-cum-fer-ence", def: "The perimeter of a circle." },
    { w: "diameter", syl: "di-am-e-ter", def: "A straight line across a circle through the centre." },
    { w: "radius", syl: "ra-di-us", def: "From the centre of a circle to the edge. Half the diameter." },
    { w: "trapezium", syl: "tra-pe-zi-um", def: "A four-sided shape with one pair of parallel sides." },
    { w: "perpendicular", syl: "per-pen-dic-u-lar", def: "At right angles (90°) to each other." }
  ]
});

/* ================================================================ 16 Volume and surface area */
secs.push({
  id: "volume", group: "Geometry and measures", icon: "📦", title: "Volume and surface area",
  notes: [
    { h: "Volume of a cuboid",
      p: ["**Volume** is the space inside a 3D shape. It is measured in **cubic** units: cm³, m³."],
      diagram: "n_cuboid",
      eq: ["Volume of a cuboid = length × width × height"],
      tip: "A cube has all sides equal, so its volume is side³." },
    { h: "Prisms and cylinders",
      p: ["A **prism** has the same cross-section all the way through (like a loaf of bread)."],
      eq: ["Volume of a prism = area of cross-section × length", "Volume of a cylinder = πr²h"],
      diagram: "n_cyl",
      tip: "A cylinder is a prism with a circle as its cross-section." },
    { h: "Surface area",
      p: ["**Surface area** is the total area of all the faces. Imagine unfolding the shape into a **net**."],
      eq: ["Cuboid: 2(lw + lh + wh)"],
      list: ["A cuboid has 6 faces, in 3 matching pairs", "A cylinder has 2 circles and a curved rectangle: 2πr² + 2πrh"],
      tip: "Surface area is in cm² (square units). Volume is in cm³ (cubic units)." },
    { h: "Faces, edges and vertices",
      table: { head: ["Shape", "Faces", "Edges", "Vertices"], rows: [["Cube / cuboid", "6", "12", "8"], ["Triangular prism", "5", "9", "6"], ["Square-based pyramid", "5", "8", "5"], ["Tetrahedron", "4", "6", "4"]] },
      tip: "A **vertex** is a corner (plural: vertices)." }
  ],
  practice: [
    { title: "Volume of a cuboid", gen() {
      const cube = Math.random() < 0.2, l = ri(2, 12), w = cube ? l : ri(2, 10), h = cube ? l : ri(2, 10);
      return { q: `Find the **volume** of this ${cube ? 'cube' : 'cuboid'}.`, a: l * w * h, unit: 'cm³', svg: D.cuboid({ cube, l: cm(l), w: cube ? '' : cm(w), h: cube ? '' : cm(h) }),
        steps: ['Volume = length × width × height', `${l} × ${w} × ${h} = **${l * w * h} cm³**`] };
    } },
    { title: "Surface area of a cuboid", gen() {
      const l = ri(2, 10), w = ri(2, 8), h = ri(2, 8), sa = 2 * (l * w + l * h + w * h);
      return { q: 'Find the **surface area** of this cuboid.', a: sa, unit: 'cm²', svg: D.cuboid({ l: cm(l), w: cm(w), h: cm(h) }),
        steps: ['There are 3 pairs of matching faces.', `Front and back: 2 × ${l} × ${h} = ${2 * l * h}`, `Top and bottom: 2 × ${l} × ${w} = ${2 * l * w}`, `Two ends: 2 × ${w} × ${h} = ${2 * w * h}`, `Total: **${sa} cm²**`] };
    } },
    { title: "Volume of a triangular prism", gen() {
      const bb = ri(2, 10), h = ri(2, 10), l = ri(3, 15), A = bb * h / 2;
      return { q: 'Find the **volume** of this triangular prism.', a: A * l, unit: 'cm³', svg: D.triPrism({ b: cm(bb), h: cm(h), l: cm(l) }),
        steps: ['Volume = area of cross-section × length', `Triangle: {1/2} × ${bb} × ${h} = ${n(A)} cm²`, `${n(A)} × ${l} = **${n(A * l)} cm³**`] };
    } },
    { title: "Volume of a cylinder", gen() {
      const rr = ri(2, 10), h = ri(3, 20), v = PI * rr * rr * h;
      return { q: 'Find the **volume** of this cylinder. Give your answer to 1 decimal place.', a: r(v, 1), tol: 0.004, rel: true, unit: 'cm³', show: n(r(v, 1)), svg: D.cylinder({ r: cm(rr), h: cm(h) }),
        steps: ['Volume = πr²h', `π × ${rr}² × ${h} = π × ${rr * rr} × ${h}`, `= ${n(r(v, 3))}… ≈ **${n(r(v, 1))} cm³**`] };
    } },
    { title: "Faces, edges and vertices", gen() {
      const [shape, F, E, V] = pick([['cube', 6, 12, 8], ['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square-based pyramid', 5, 8, 5], ['tetrahedron (triangle-based pyramid)', 4, 6, 4], ['pentagonal prism', 7, 15, 10], ['hexagonal prism', 8, 18, 12]]);
      const [what, ans] = pick([['faces', F], ['edges', E], ['vertices (corners)', V]]);
      return { q: `How many **${what}** does a **${shape}** have?`, a: ans, steps: [`A ${shape} has ${F} faces, ${E} edges and ${V} vertices.`, `So it has **${ans} ${what.split(' ')[0]}**.`, 'Check with Euler: faces + vertices − edges = 2.'] };
    } }
  ],
  cards: [
    { q: "What is the volume of a cuboid?", a: "Length × width × height" },
    { q: "What is the volume of a prism?", a: "Area of the cross-section × length" },
    { q: "What is the volume of a cylinder?", a: "πr²h" },
    { q: "What is surface area?", a: "The total area of all the faces of a 3D shape." },
    { q: "What units is volume measured in?", a: "Cubic units, such as cm³ or m³." },
    { q: "How many faces, edges and vertices does a cube have?", a: "6 faces, 12 edges, 8 vertices." },
    { q: "What is a net?", a: "A 2D shape that folds up to make a 3D shape." },
    { q: "How many cm³ are in 1 litre?", a: "1000 cm³" }
  ],
  quiz: [
    { q: "Find the volume of a cuboid 5 cm by 4 cm by 3 cm.", options: ["60 cm³", "12 cm³", "47 cm³", "94 cm³"], answer: 0, explain: "5 × 4 × 3 = 60 cm³." },
    { q: "Find the surface area of a cube with sides of 3 cm.", options: ["54 cm²", "27 cm²", "9 cm²", "18 cm²"], answer: 0, explain: "Each face is 3 × 3 = 9 cm², and there are 6 faces: 54 cm²." },
    { q: "A prism has a cross-section of area 12 cm² and length 10 cm. What is its volume?", options: ["120 cm³", "22 cm³", "1200 cm³", "60 cm³"], answer: 0, explain: "Area × length = 12 × 10 = 120 cm³." },
    { q: "A cylinder has radius 2 cm and height 10 cm. What is its volume to 1 d.p.?", options: ["125.7 cm³", "62.8 cm³", "40.0 cm³", "251.3 cm³"], answer: 0, explain: "π × 2² × 10 = 40π = 125.7 cm³." },
    { q: "How many edges does a triangular prism have?", options: ["9", "6", "5", "12"], answer: 0, explain: "3 on each triangle end, plus 3 joining them: 9." },
    { type: "tf", q: "A cube with sides of 2 cm has a volume of 6 cm³.", answer: false, explain: "2 × 2 × 2 = 8 cm³." }
  ],
  exam: [
    { q: "A fish tank is a cuboid 60 cm long, 30 cm wide and 40 cm high. (a) Work out its volume. (b) How many litres of water does it hold when full? (1 litre = 1000 cm³)", marks: 3,
      points: ["(a) 60 × 30 × 40", "(a) 72,000 cm³", "(b) 72 litres"], model: "(a) 60 × 30 × 40 = 72,000 cm³. (b) 72,000 ÷ 1000 = 72 litres." },
    { q: "A tin of beans is a cylinder with radius 4 cm and height 11 cm. Work out its volume. Give your answer to the nearest cm³.", marks: 2,
      points: ["π × 4² × 11", "553 cm³"], model: "V = πr²h = π × 16 × 11 = 552.9… ≈ 553 cm³." }
  ],
  words: [
    { w: "volume", syl: "vol-ume", def: "The amount of space inside a 3D shape." },
    { w: "cuboid", syl: "cu-boid", def: "A box shape with 6 rectangular faces." },
    { w: "prism", syl: "prism", def: "A 3D shape with the same cross-section all the way through." },
    { w: "cylinder", syl: "cyl-in-der", def: "A prism with a circle as its cross-section.", tip: "Starts with 'cyl' – the y sounds like i." },
    { w: "vertices", syl: "ver-ti-ces", say: "ver, tih, sees", def: "Corners. One corner is a vertex." },
    { w: "surface", syl: "sur-face", def: "The outside of a shape." }
  ]
});

/* ================================================================ 17 Pythagoras */
const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [9, 40, 41], [12, 16, 20], [15, 20, 25]];
secs.push({
  id: "pythagoras", group: "Geometry and measures", icon: "📏", title: "Pythagoras' theorem",
  notes: [
    { h: "The theorem",
      p: ["In a **right-angled triangle**, the longest side is the **hypotenuse**. It is opposite the right angle."],
      diagram: "n_pyth",
      eq: ["a² + b² = c²"],
      tip: "Pythagoras only works for **right-angled** triangles." },
    { h: "Finding the hypotenuse",
      eq: ["Shorter sides 6 cm and 8 cm", "c² = 6² + 8² = 36 + 64 = 100", "c = √100 = 10 cm"],
      tip: "Finding the longest side: square, square, **add**, square root." },
    { h: "Finding a shorter side",
      eq: ["Hypotenuse 13 cm, one side 5 cm", "a² = 13² − 5² = 169 − 25 = 144", "a = √144 = 12 cm"],
      tip: "Finding a shorter side: square, square, **subtract**, square root. Check: your answer must be shorter than the hypotenuse." },
    { h: "Using Pythagoras",
      list: ["**Distance between two points**: draw a right-angled triangle. The 'across' and 'up' distances are the two shorter sides.",
             "**Is it right-angled?** Check whether the two shorter sides squared add up to the longest side squared."],
      eq: ["Distance from (1, 2) to (4, 6): across 3, up 4 → √(9 + 16) = 5"] }
  ],
  practice: [
    { title: "Find the hypotenuse", gen() {
      const exact = Math.random() < 0.5;
      let a, c, h; if (exact) { const t = pick(TRIPLES), k = pick([1, 1, 2, 3]); [a, c, h] = shuffle([t[0], t[1]]).concat([t[2]]).map(v => v * k); h = t[2] * k; } else { a = ri(2, 15); c = ri(2, 15); h = Math.sqrt(a * a + c * c); }
      const ans = exact ? h : r(h, 1);
      return { q: `Find the length of the **hypotenuse**, x.${exact ? '' : ' Give your answer to 1 decimal place.'}`, a: ans, tol: exact ? 1e-9 : 0.051, unit: 'cm', show: n(ans),
        svg: D.rt({ base: c, height: a, lb: cm(c), lh: cm(a), lc: 'x', flip: Math.random() < 0.5 }),
        steps: ['x is the hypotenuse, so add the squares.', `x² = ${a}² + ${c}² = ${a * a} + ${c * c} = ${a * a + c * c}`, `x = √${a * a + c * c} = ${exact ? '**' + n(ans) + ' cm**' : n(r(h, 4)) + '… ≈ **' + n(ans) + ' cm**'}`] };
    } },
    { title: "Find a shorter side", gen() {
      const exact = Math.random() < 0.5;
      let h, a, x; if (exact) { const t = pick(TRIPLES), k = pick([1, 1, 2]); const [p, q] = shuffle([t[0], t[1]]); a = p * k; x = q * k; h = t[2] * k; } else { a = ri(3, 14); h = ri(a + 1, a + 10); x = Math.sqrt(h * h - a * a); }
      const ans = exact ? x : r(x, 1), bottom = Math.random() < 0.5;
      return { q: `Find the length of the side marked **x**.${exact ? '' : ' Give your answer to 1 decimal place.'}`, a: ans, tol: exact ? 1e-9 : 0.051, unit: 'cm', show: n(ans),
        svg: bottom ? D.rt({ base: x, height: a, lb: 'x', lh: cm(a), lc: cm(h) }) : D.rt({ base: a, height: x, lb: cm(a), lh: 'x', lc: cm(h) }),
        steps: ['x is a shorter side, so subtract the squares.', `x² = ${h}² − ${a}² = ${h * h} − ${a * a} = ${h * h - a * a}`, `x = √${h * h - a * a} = ${exact ? '**' + n(ans) + ' cm**' : n(r(x, 4)) + '… ≈ **' + n(ans) + ' cm**'}`] };
    } },
    { title: "Distance between two points", gen() {
      const t = pick(TRIPLES.slice(0, 4)), [dx, dy] = Math.random() < 0.5 ? [t[0], t[1]] : [t[1], t[0]];
      if (dx > 9 || dy > 9) return null;
      const x1 = ri(-4, 2), y1 = ri(-4, 2), sx = pick([1, -1]), x2 = x1 + sx * dx, y2 = y1 + dy;
      return { q: `Find the distance between **(${n(x1)}, ${n(y1)})** and **(${n(x2)}, ${n(y2)})**.`, a: t[2],
        steps: [`Across: ${Math.abs(x2 - x1)}. Up: ${Math.abs(y2 - y1)}.`, `Distance² = ${dx}² + ${dy}² = ${dx * dx + dy * dy}`, `Distance = √${dx * dx + dy * dy} = **${t[2]}**`] };
    } },
    { title: "Is it right-angled?", gen() {
      const yes = Math.random() < 0.5, t = pick(TRIPLES), k = pick([1, 2]); let s = t.map(v => v * k);
      if (!yes) s = [s[0], s[1], s[2] + pick([-1, 1])];
      const lhs = s[0] * s[0] + s[1] * s[1], rhs = s[2] * s[2];
      return { type: 'choice', q: `A triangle has sides **${shuffle(s).map(cm).join(', ')}**. Is it right-angled?`, options: ['Yes', 'No'], a: yes ? 0 : 1, hint: 'Do the two shorter sides squared add up to the longest side squared?',
        steps: [`Shorter sides: ${s[0]}² + ${s[1]}² = ${s[0] * s[0]} + ${s[1] * s[1]} = ${lhs}`, `Longest side: ${s[2]}² = ${rhs}`, lhs === rhs ? 'They are equal, so **yes**, it is right-angled.' : 'They are not equal, so **no**, it is not right-angled.'] };
    } }
  ],
  cards: [
    { q: "What is Pythagoras' theorem?", a: "a² + b² = c², where c is the hypotenuse." },
    { q: "What is the hypotenuse?", a: "The longest side of a right-angled triangle, opposite the right angle." },
    { q: "How do you find the hypotenuse?", a: "Square the two shorter sides, add, then square root." },
    { q: "How do you find a shorter side?", a: "Square both sides you know, subtract, then square root." },
    { q: "Name two Pythagorean triples.", a: "3, 4, 5 and 5, 12, 13 (also 8, 15, 17 and multiples like 6, 8, 10)." },
    { q: "Does Pythagoras work for every triangle?", a: "No – only right-angled triangles." },
    { q: "Shorter sides 5 cm and 12 cm. Hypotenuse?", a: "13 cm" }
  ],
  quiz: [
    { q: "The shorter sides are 9 cm and 12 cm. What is the hypotenuse?", options: ["15 cm", "21 cm", "225 cm", "7.9 cm"], answer: 0, explain: "81 + 144 = 225, and √225 = 15." },
    { q: "The hypotenuse is 10 cm and one side is 6 cm. Find the other side.", options: ["8 cm", "11.7 cm", "4 cm", "64 cm"], answer: 0, explain: "100 − 36 = 64, and √64 = 8." },
    { q: "Which set of sides makes a right-angled triangle?", options: ["8, 15, 17", "4, 5, 6", "5, 6, 7", "2, 3, 4"], answer: 0, explain: "64 + 225 = 289 = 17²." },
    { q: "What is the distance from (0, 0) to (6, 8)?", options: ["10", "14", "48", "100"], answer: 0, explain: "√(36 + 64) = √100 = 10." },
    { type: "tf", q: "To find a shorter side, you add the squares.", answer: false, explain: "To find a shorter side you subtract. You add only to find the hypotenuse." },
    { q: "A 5 m ladder leans against a wall with its foot 3 m from the wall. How high up the wall does it reach?", options: ["4 m", "5.8 m", "2 m", "16 m"], answer: 0, explain: "The ladder is the hypotenuse: 25 − 9 = 16, √16 = 4 m." }
  ],
  exam: [
    { q: "A ship sails 7 km north and then 4 km east. How far is it from where it started? Give your answer to 1 decimal place.", marks: 3,
      points: ["7² + 4² = 65", "√65", "8.1 km"], model: "The journey makes a right-angled triangle. Distance² = 7² + 4² = 49 + 16 = 65. Distance = √65 = 8.06… ≈ 8.1 km." },
    { q: "A rectangular TV screen is 80 cm wide and its diagonal is 100 cm. Work out the height of the screen.", marks: 3,
      points: ["100² − 80²", "3600", "60 cm"], model: "The diagonal is the hypotenuse. Height² = 100² − 80² = 10,000 − 6,400 = 3,600. Height = √3,600 = 60 cm." }
  ],
  words: [
    { w: "Pythagoras", syl: "Py-thag-o-ras", say: "pie, thag, or, us", def: "A Greek mathematician. His theorem: a² + b² = c²." },
    { w: "hypotenuse", syl: "hy-pot-e-nuse", say: "high, pot, en, use", def: "The longest side of a right-angled triangle." },
    { w: "theorem", syl: "the-o-rem", def: "A rule in maths that has been proved." },
    { w: "triangle", syl: "tri-an-gle", def: "A shape with three straight sides." }
  ]
});

/* ================================================================ 18 Trigonometry */
secs.push({
  id: "trig", group: "Geometry and measures", icon: "🔺", title: "Trigonometry (SOH CAH TOA)",
  notes: [
    { h: "Labelling the sides",
      p: ["Trigonometry links the **angles** and **sides** of right-angled triangles. First label the sides from the angle θ you are using:"],
      diagram: "n_trig",
      list: ["**Hypotenuse (H)**: the longest side, opposite the right angle", "**Opposite (O)**: opposite the angle θ", "**Adjacent (A)**: next to the angle θ (but not the hypotenuse)"] },
    { h: "SOH CAH TOA",
      eq: ["sin θ = {O/H}", "cos θ = {A/H}", "tan θ = {O/A}"],
      p: ["Tick the two sides you know or want. The one with both ticks is the one to use."],
      tip: "Make up a memory phrase: **S**ome **O**ld **H**orses **C**an **A**lways **H**ear **T**heir **O**wners **A**pproaching." },
    { h: "Finding a side",
      eq: ["θ = 35°, H = 10 cm. Find O.", "sin 35° = {O/10}", "O = 10 × sin 35° = 5.7 cm"],
      tip: "If the side you want is on the **bottom** of the fraction, you divide: A = {O/tan θ}." },
    { h: "Finding an angle",
      p: ["Use the **inverse** functions on your calculator: sin⁻¹, cos⁻¹, tan⁻¹ (press SHIFT first)."],
      eq: ["O = 5, A = 8. tan θ = {5/8}", "θ = tan⁻¹(5 ÷ 8) = 32.0°"],
      tip: "Make sure your calculator is in **degrees** mode – look for a small D on the screen." }
  ],
  practice: [
    { title: "Which ratio do I use?", gen() {
      const th = ri(20, 70), pairs = [['O', 'H', 0], ['A', 'H', 1], ['O', 'A', 2], ['H', 'O', 0], ['H', 'A', 1], ['A', 'O', 2]], [k, w, ans] = pick(pairs);
      const lab = { O: '', A: '', H: '' }; lab[k] = cm(ri(3, 15)); lab[w] = 'x';
      return { type: 'choice', q: 'Which ratio would you use to find **x**?', options: ['sin (SOH)', 'cos (CAH)', 'tan (TOA)'], a: ans,
        svg: D.rt({ base: Math.cos(rad(th)) * 4, height: Math.sin(rad(th)) * 4, lb: lab.A, lh: lab.O, lc: lab.H, ang: th + '°' }),
        hint: 'Label the sides O, A and H from the angle. Which two letters are involved?',
        steps: [`From the ${th}° angle, the sides involved are ${{ O: 'opposite', A: 'adjacent', H: 'hypotenuse' }[k]} and ${{ O: 'opposite', A: 'adjacent', H: 'hypotenuse' }[w]}.`, `${k} and ${w} → **${['SOH (sin)', 'CAH (cos)', 'TOA (tan)'][ans]}**`] };
    } },
    { title: "Find a missing side", gen() {
      const th = ri(20, 70), t = rad(th), known = pick(['O', 'A', 'H']); let want; do want = pick(['O', 'A', 'H']); while (want === known);
      const kv = ri(4, 20), H = known === 'H' ? kv : known === 'O' ? kv / Math.sin(t) : kv / Math.cos(t), side = { O: H * Math.sin(t), A: H * Math.cos(t), H };
      const x = side[want], ans = r(x, 1), fn = (known + want).includes('H') ? ((known + want).includes('O') ? 'sin' : 'cos') : 'tan';
      const lab = { O: '', A: '', H: '' }; lab[known] = cm(kv); lab[want] = 'x';
      const rel = { sin: ['O', 'H'], cos: ['A', 'H'], tan: ['O', 'A'] }[fn], top = rel[0], bot = rel[1];
      const how = want === top ? `x = ${kv} × ${fn} ${th}°` : `x = ${kv} ÷ ${fn} ${th}°`;
      return { q: 'Find the length **x**. Give your answer to 1 decimal place.', a: ans, tol: 0.051, unit: 'cm', show: n(ans),
        svg: D.rt({ base: Math.cos(t) * 4, height: Math.sin(t) * 4, lb: lab.A, lh: lab.O, lc: lab.H, ang: th + '°' }),
        steps: [`Label the sides from ${th}°: we know ${known} and want ${want}. Use ${fn.toUpperCase() === 'SIN' ? 'SOH' : fn === 'cos' ? 'CAH' : 'TOA'}.`, `${fn} ${th}° = {${top === want ? 'x' : kv}/${bot === want ? 'x' : kv}}`, how, `x = ${n(r(x, 4))}… ≈ **${n(ans)} cm**`] };
    } },
    { title: "Find a missing angle", gen() {
      const fn = pick(['sin', 'cos', 'tan']);
      let p, q; do { p = ri(3, 15); q = ri(3, 20); } while (fn !== 'tan' && p >= q || p === q);
      const ratio = p / q, th = fn === 'sin' ? deg(Math.asin(ratio)) : fn === 'cos' ? deg(Math.acos(ratio)) : deg(Math.atan(ratio)), t = rad(th);
      const lab = { O: '', A: '', H: '' }, rel = { sin: ['O', 'H'], cos: ['A', 'H'], tan: ['O', 'A'] }[fn];
      lab[rel[0]] = cm(p); lab[rel[1]] = cm(q);
      return { q: 'Find the angle **θ**. Give your answer to 1 decimal place.', a: r(th, 1), tol: 0.051, unit: '°', show: n(r(th, 1)),
        svg: D.rt({ base: Math.cos(t) * 4, height: Math.sin(t) * 4, lb: lab.A, lh: lab.O, lc: lab.H, ang: 'θ' }),
        steps: [`We know ${rel[0]} and ${rel[1]}, so use ${fn === 'sin' ? 'SOH' : fn === 'cos' ? 'CAH' : 'TOA'}.`, `${fn} θ = {${p}/${q}}`, `θ = ${fn}⁻¹(${p} ÷ ${q}) = ${n(r(th, 4))}… ≈ **${n(r(th, 1))}°**`] };
    } }
  ],
  cards: [
    { q: "What does SOH CAH TOA stand for?", a: "sin = O/H, cos = A/H, tan = O/A" },
    { q: "Which side is the hypotenuse?", a: "The longest side, opposite the right angle." },
    { q: "Which side is the opposite?", a: "The side opposite the angle you are using." },
    { q: "Which side is the adjacent?", a: "The side next to the angle (not the hypotenuse)." },
    { q: "You know O and want H. Which ratio?", a: "sin (SOH)" },
    { q: "How do you find an angle using trigonometry?", a: "Use the inverse function: sin⁻¹, cos⁻¹ or tan⁻¹ (SHIFT on the calculator)." },
    { q: "What mode must your calculator be in?", a: "Degrees (D)." }
  ],
  quiz: [
    { q: "You know the adjacent and want the hypotenuse. Which ratio?", options: ["cos", "sin", "tan"], answer: 0, explain: "A and H → CAH → cos." },
    { q: "You know the opposite and the adjacent. Which ratio?", options: ["tan", "sin", "cos"], answer: 0, explain: "O and A → TOA → tan." },
    { q: "sin θ = ?", options: ["{O/H}", "{A/H}", "{O/A}", "{H/O}"], answer: 0, explain: "SOH: sin = opposite ÷ hypotenuse." },
    { q: "H = 12 cm, θ = 30°. Find O (sin 30° = 0.5).", options: ["6 cm", "24 cm", "10.4 cm", "0.5 cm"], answer: 0, explain: "O = 12 × sin 30° = 12 × 0.5 = 6 cm." },
    { q: "O = 7 and A = 7. What is θ?", options: ["45°", "30°", "60°", "90°"], answer: 0, explain: "tan θ = 1, so θ = tan⁻¹(1) = 45°." },
    { type: "tf", q: "Trigonometry works in any triangle.", answer: false, explain: "SOH CAH TOA only works in right-angled triangles." }
  ],
  exam: [
    { q: "In a right-angled triangle, the hypotenuse is 15 cm and one angle is 40°. Work out the length of the side opposite the 40° angle. Give your answer to 1 decimal place.", marks: 3,
      points: ["Uses sin: sin 40° = {O/15}", "15 × sin 40°", "9.6 cm"], model: "We know H and want O, so use SOH. O = 15 × sin 40° = 9.64… ≈ 9.6 cm." },
    { q: "A ramp rises 1.2 m over a horizontal distance of 5 m. Work out the angle the ramp makes with the ground. Give your answer to 1 decimal place.", marks: 3,
      points: ["Uses tan: tan θ = {1.2/5}", "tan⁻¹(1.2 ÷ 5)", "13.5°"], model: "O = 1.2 and A = 5, so tan θ = 0.24. θ = tan⁻¹(0.24) = 13.49… ≈ 13.5°." }
  ],
  words: [
    { w: "trigonometry", syl: "trig-o-nom-e-try", def: "The maths of angles and sides in triangles." },
    { w: "opposite", syl: "op-po-site", def: "The side facing the angle.", tip: "Double p: op-po-site." },
    { w: "adjacent", syl: "ad-ja-cent", def: "Next to. The side next to the angle." },
    { w: "hypotenuse", syl: "hy-pot-e-nuse", say: "high, pot, en, use", def: "The longest side of a right-angled triangle." },
    { w: "inverse", syl: "in-verse", def: "Inverse sin (sin⁻¹) finds the angle from the ratio." }
  ]
});

/* ================================================================ 19 Transformations */
const SHAPES = [[[1, 1], [3, 1], [1, 3]], [[1, 1], [2, 1], [2, 3], [1, 2]], [[2, 1], [4, 1], [4, 2], [2, 3]], [[1, 2], [3, 1], [3, 3]]];
const reflectIn = (p, L) => L.t === 'x' ? [2 * L.v - p[0], p[1]] : L.t === 'y' ? [p[0], 2 * L.v - p[1]] : L.t === 'yx' ? [p[1], p[0]] : [-p[1], -p[0]];
const lineName = L => L.t === 'x' ? (L.v === 0 ? 'the y-axis (x = 0)' : `the line x = ${n(L.v)}`) : L.t === 'y' ? (L.v === 0 ? 'the x-axis (y = 0)' : `the line y = ${n(L.v)}`) : L.t === 'yx' ? 'the line y = x' : 'the line y = −x';
const rot = (p, a) => a === 90 ? [p[1], -p[0]] : a === -90 ? [-p[1], p[0]] : [-p[0], -p[1]]; // 90 = clockwise about the origin
secs.push({
  id: "transform", group: "Geometry and measures", icon: "🔄", title: "Transformations and similarity",
  notes: [
    { h: "Reflection",
      p: ["A **reflection** flips a shape in a **mirror line**. Each point ends up the same distance from the line, on the other side."],
      diagram: "n_reflect",
      tip: "To describe it, give the **equation of the mirror line**, e.g. 'reflection in the line x = 2'." },
    { h: "Rotation",
      p: ["A **rotation** turns a shape. To describe it, give three things:"],
      list: ["the **angle** (90°, 180° …)", "the **direction** (clockwise or anticlockwise)", "the **centre of rotation** (the point it turns about)"],
      tip: "Use tracing paper: trace the shape, pin the centre with your pencil, and turn." },
    { h: "Translation",
      p: ["A **translation** slides a shape without turning it. Describe it with a **column vector**: the top number is the move across (+ right, − left), the bottom number is the move up (+) or down (−)."],
      eq: ["(3 over −2) means 3 right and 2 down"] },
    { h: "Enlargement and similar shapes",
      p: ["An **enlargement** changes the size. Every length is multiplied by the **scale factor**.", "Describe it with the **scale factor** and the **centre of enlargement**."],
      eq: ["Scale factor = {new length/old length}"],
      p2: ["**Similar** shapes have the same angles, and their sides are in the same ratio. **Congruent** shapes are exactly the same shape and size."],
      tip: "Reflections, rotations and translations give **congruent** images. Enlargements give **similar** images." }
  ],
  practice: [
    { title: "Describe a reflection", gen() {
      const S = pick(SHAPES), opts = [{ t: 'x', v: 0 }, { t: 'y', v: 0 }, { t: 'yx' }, { t: 'x', v: pick([-1, 1, 2]) }, { t: 'y', v: pick([-1, 1, 2]) }];
      const L = pick(opts), img = S.map(p => reflectIn(p, L));
      const all = img.concat(S); if (all.some(p => Math.abs(p[0]) > 6 || Math.abs(p[1]) > 6)) return null;
      const names = [lineName(L)].concat(shuffle(opts.filter(o => lineName(o) !== lineName(L))).slice(0, 3).map(lineName));
      return { type: 'choice', q: 'Shape **A** is reflected to make shape **B**. What is the mirror line?', options: names.map(x => 'Reflection in ' + x), a: 0,
        svg: D.grid({ x: [-6, 6], y: [-6, 6], shapes: [{ pts: S, label: 'A' }, { pts: img, label: 'B', cls: 'd-o' }], W: 380 }),
        hint: 'The mirror line is exactly halfway between matching corners.',
        steps: ['Find a pair of matching corners and the point exactly halfway between them.', `The mirror line is **${lineName(L)}**.`] };
    } },
    { title: "Describe a rotation", gen() {
      const S = pick(SHAPES), a = pick([90, -90, 180]), img = S.map(p => rot(p, a));
      const txt = x => x === 180 ? 'Rotation 180° about (0, 0)' : `Rotation 90° ${x === 90 ? 'clockwise' : 'anticlockwise'} about (0, 0)`;
      const opts = [txt(a)].concat(shuffle([txt(90), txt(-90), txt(180), 'Reflection in the y-axis'].filter(o => o !== txt(a))).slice(0, 3));
      return { type: 'choice', q: 'Describe the single transformation that maps shape **A** onto shape **B**.', options: opts, a: 0,
        svg: D.grid({ x: [-5, 5], y: [-5, 5], shapes: [{ pts: S, label: 'A' }, { pts: img, label: 'B', cls: 'd-o' }], W: 380 }),
        hint: 'Imagine turning the page about the origin (0, 0). Which way, and how far?',
        steps: ['Shape B is the same size, but turned – so it is a rotation.', a === 180 ? 'It has turned half a turn: 180° (direction doesn\'t matter).' : `It has turned a quarter turn ${a === 90 ? 'clockwise' : 'anticlockwise'}.`, `**${txt(a)}**`] };
    } },
    { title: "Describe a translation", gen() {
      const S = pick(SHAPES); let dx, dy; do { dx = ri(-6, 5); dy = ri(-5, 4); } while (!dx || !dy);
      const img = S.map(p => [p[0] + dx, p[1] + dy]); if (img.some(p => Math.abs(p[0]) > 7 || Math.abs(p[1]) > 7)) return null;
      const t = (x, y) => `${Math.abs(x)} ${x > 0 ? 'right' : 'left'} and ${Math.abs(y)} ${y > 0 ? 'up' : 'down'}`;
      const opts = [t(dx, dy), t(-dx, -dy), t(dy || 1, dx), t(dx, -dy)].filter((v, i, arr) => arr.indexOf(v) === i);
      return { type: 'choice', q: 'Shape **A** is translated to shape **B**. How has it moved?', options: opts, a: 0,
        svg: D.grid({ x: [-7, 7], y: [-7, 7], shapes: [{ pts: S, label: 'A' }, { pts: img, label: 'B', cls: 'd-o' }], W: 380 }),
        hint: 'Pick one corner of A. Count squares across to the same corner of B, then up or down.',
        steps: [`Follow one corner: from (${S[0].join(', ')}) to (${img[0].map(v => n(v)).join(', ')}).`, `Across: ${n(dx)}, up/down: ${n(dy)}.`, `**${t(dx, dy)}** – as a column vector, (${n(dx)} over ${n(dy)}).`] };
    } },
    { title: "Reflect a point", gen() {
      const x = rnz(-7, 7), y = rnz(-7, 7), L = pick([{ t: 'x', v: 0 }, { t: 'y', v: 0 }, { t: 'yx' }]), p = reflectIn([x, y], L);
      const how = L.t === 'x' ? 'Reflecting in the y-axis changes the sign of the x-coordinate.' : L.t === 'y' ? 'Reflecting in the x-axis changes the sign of the y-coordinate.' : 'Reflecting in y = x swaps the coordinates.';
      return { type: 'point', q: `The point **(${n(x)}, ${n(y)})** is reflected in **${lineName(L)}**. Where does it end up?`, a: p, keys: ['(', ',', ')'], steps: [how, `Answer: **(${n(p[0])}, ${n(p[1])})**`] };
    } },
    { title: "Scale factors and similar shapes", gen() {
      const k = pick([1.5, 2, 2.5, 3, 4, 0.5]), a = pick([2, 4, 6, 8, 10]), c = pick([3, 4, 5, 6, 7, 9, 12]);
      if ((a * k) % 1 || (c * k) % 1) return null;
      if (Math.random() < 0.4) return { q: `A shape is enlarged. A side of **${a} cm** becomes **${n(a * k)} cm**. What is the scale factor?`, a: k, steps: ['Scale factor = new length ÷ old length', `${n(a * k)} ÷ ${a} = **${n(k)}**`] };
      return { q: `Two rectangles are **similar**. The small one is ${a} cm by ${c} cm. The large one is ${n(a * k)} cm long. How wide is the large one?`, a: c * k, unit: 'cm',
        steps: [`Scale factor: ${n(a * k)} ÷ ${a} = ${n(k)}`, `Width: ${c} × ${n(k)} = **${n(c * k)} cm**`] };
    } }
  ],
  cards: [
    { q: "What do you need to describe a reflection?", a: "The equation of the mirror line." },
    { q: "What three things describe a rotation?", a: "Angle, direction (clockwise or anticlockwise) and centre of rotation." },
    { q: "How do you describe a translation?", a: "With a column vector: across on top, up/down underneath." },
    { q: "What do you need to describe an enlargement?", a: "The scale factor and the centre of enlargement." },
    { q: "What does congruent mean?", a: "Exactly the same shape and size." },
    { q: "What does similar mean?", a: "Same shape (same angles), but a different size." },
    { q: "Reflect (3, 5) in the x-axis.", a: "(3, −5)" },
    { q: "Reflect (3, 5) in the line y = x.", a: "(5, 3)" },
    { q: "What does the vector (−2 over 4) mean?", a: "2 left and 4 up." }
  ],
  quiz: [
    { q: "Which transformation changes the size of a shape?", options: ["Enlargement", "Rotation", "Reflection", "Translation"], answer: 0, explain: "The other three give congruent images: same shape and size." },
    { q: "Reflect the point (2, −4) in the y-axis.", options: ["(−2, −4)", "(2, 4)", "(−4, 2)", "(−2, 4)"], answer: 0, explain: "Reflecting in the y-axis changes the sign of the x-coordinate." },
    { q: "A side of 5 cm becomes 15 cm. What is the scale factor?", options: ["3", "10", "{1/3}", "20"], answer: 0, explain: "15 ÷ 5 = 3." },
    { q: "Which is missing from 'Rotation 90° about (1, 2)'?", options: ["The direction", "The scale factor", "The mirror line", "The vector"], answer: 0, explain: "A 90° rotation needs a direction: clockwise or anticlockwise." },
    { q: "A translation moves a shape 4 left and 1 up. What is the vector?", options: ["(−4 over 1)", "(4 over 1)", "(1 over −4)", "(−4 over −1)"], answer: 0, explain: "Across on top (left is negative), up/down underneath (up is positive)." },
    { type: "tf", q: "Similar shapes have equal angles.", answer: true, explain: "Similar shapes are enlargements of each other, so the angles stay the same." }
  ],
  exam: [
    { q: "Triangle P has corners at (1, 1), (3, 1) and (1, 4). It is reflected in the line x = 4. Write down the coordinates of the corners of the image.", marks: 2,
      points: ["Two corners correct", "(7, 1), (5, 1) and (7, 4)"], model: "Each point is the same distance on the other side of x = 4: (1, 1) → (7, 1), (3, 1) → (5, 1), (1, 4) → (7, 4)." },
    { q: "Rectangle A is 4 cm by 6 cm. Rectangle B is similar to A, and its shorter side is 10 cm. (a) Find the scale factor. (b) Find the longer side of B.", marks: 3,
      points: ["(a) 10 ÷ 4", "(a) 2.5", "(b) 15 cm"], model: "(a) 10 ÷ 4 = 2.5. (b) 6 × 2.5 = 15 cm." }
  ],
  words: [
    { w: "reflection", syl: "re-flec-tion", def: "A flip in a mirror line." },
    { w: "rotation", syl: "ro-ta-tion", def: "A turn about a point." },
    { w: "translation", syl: "trans-la-tion", def: "A slide, described by a vector." },
    { w: "enlargement", syl: "en-large-ment", def: "Making a shape bigger or smaller by a scale factor." },
    { w: "congruent", syl: "con-gru-ent", def: "Exactly the same shape and size." },
    { w: "symmetry", syl: "sym-me-try", def: "When one half of a shape matches the other.", tip: "The y sounds like i: sim-uh-tree." }
  ]
});

})(window.SUBJECT.parts[0].sections);
