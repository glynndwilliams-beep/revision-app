/* Maths – IGCSE (Edexcel 4MA1, Higher tier) Algebra topics. Format: see ks3-1.js and igcse-1.js. */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, lcm, r, n, b, simp, fr, term, lin } = MX;
  const D = window.SUBJECT.diagrams;
  const br = v => `(x ${v < 0 ? '−' : '+'} ${Math.abs(v)})`;
  const quad = (a, c, d, v) => { v = v || 'x'; return term(a, v + '²', true) + term(c, v) + term(d, ''); };
  const twoBr = x => /^-?\d*\(.+\)\(.+\)$/.test(x) || /^\(.+\)(²|\^2)$/.test(x) ? '' : 'Right value! Now write it as two brackets multiplied together.';
  const pm = v => v < 0 ? `− ${n(-v)}` : `+ ${n(v)}`;
  const BAD = [2, -1, 7, -4]; // test values the checker uses – keep denominators away from zero there

  D.n_quadgraph = () => D.grid({ x: [-2, 6], y: [-3, 6], curves: [{ f: x => (x - 2) * (x - 2) - 1 }], points: [{ x: 2, y: -1, label: '(2, −1)' }, { x: 1, y: 0 }, { x: 3, y: 0 }], aria: 'Graph of y = (x − 2)² − 1: a U shape with its lowest point at (2, −1), crossing the x-axis at 1 and 3' });
  D.n_region = () => D.grid({ x: [-1, 7], y: [-1, 7], lines: [{ x: 1 }, { y: 1 }, { m: -1, c: 6, label: 'x + y = 6' }], shapes: [{ pts: [[1, 1], [1, 5], [5, 1]], label: 'R' }], aria: 'The region R where x ≥ 1, y ≥ 1 and x + y ≤ 6 is shaded' });
  D.n_simquad = () => D.grid({ x: [-4, 4], y: [-2, 8], curves: [{ f: x => x * x }], lines: [{ m: 1, c: 2, label: 'y = x + 2' }], points: [{ x: -1, y: 1, label: '(−1, 1)' }, { x: 2, y: 4, label: '(2, 4)' }], aria: 'The curve y = x² and the line y = x + 2 cross at (−1, 1) and (2, 4)' });

/* ================================================================ 2.2 Expanding and factorising */
secs.push({
  id: "factorise2", code: "2.2", group: "Algebra", icon: "🧩", title: "Expanding and factorising quadratics",
  notes: [
    { h: "Expanding three brackets",
      p: ["Expand **two** of the brackets first. Then multiply the answer by the third bracket, term by term."],
      eq: ["(x + 1)(x + 2)(x + 3)", "= (x² + 3x + 2)(x + 3)", "= x³ + 3x² + 3x² + 9x + 2x + 6", "= x³ + 6x² + 11x + 6"],
      tip: "Count the terms before collecting: 3 terms × 2 terms = 6 terms." },
    { h: "Factorising x² + bx + c",
      p: ["Find two numbers that **multiply** to c and **add** to b."],
      eq: ["x² + 7x + 12 → 3 and 4 → (x + 3)(x + 4)", "x² − 2x − 15 → −5 and 3 → (x − 5)(x + 3)"] },
    { h: "Factorising ax² + bx + c",
      p: ["Multiply a × c. Find two numbers that multiply to **ac** and add to **b**. Split the middle term, then factorise in pairs."],
      eq: ["6x² + 7x − 3: ac = −18 → 9 and −2", "= 6x² + 9x − 2x − 3", "= 3x(2x + 3) − 1(2x + 3)", "= (3x − 1)(2x + 3)"],
      tip: "Check by expanding your brackets. You should get back to the start." },
    { h: "The difference of two squares",
      eq: ["a² − b² = (a + b)(a − b)", "x² − 49 = (x + 7)(x − 7)", "9x² − 25 = (3x + 5)(3x − 5)"],
      tip: "Spot it: two square terms with a **minus** between them, and no middle term." },
    { h: "Algebraic proof",
      p: ["To **prove** something is always true, use letters, not examples. Useful facts, where n is any whole number:"],
      list: ["An **even** number: 2n", "An **odd** number: 2n + 1", "Consecutive numbers: n, n + 1, n + 2", "A multiple of 5: 5 × (something)"],
      eq: ["Prove that (2n + 1)² − (2n − 1)² is a multiple of 8.", "= (4n² + 4n + 1) − (4n² − 4n + 1) = 8n, which is 8 × n ✓"],
      tip: "End with a sentence that says why it works, e.g. '8n = 8 × n, so it is a multiple of 8'." }
  ],
  practice: [
    { title: "Expand three brackets", gen() {
      const a = rnz(-5, 5), c = rnz(-5, 5), d = rnz(-5, 5);
      const A = a + c + d, B = a * c + c * d + a * d, C = a * c * d, ans = 'x³' + term(A, 'x²') + term(B, 'x') + term(C, '');
      const B1 = a + c, C1 = a * c;
      return { type: 'expr', q: `Expand and simplify **${br(a)}${br(c)}${br(d)}**`, a: ans, simplest: true, keys: ['x', '²', '³', '+'], show: ans,
        steps: [`First two brackets: ${br(a)}${br(c)} = ${quad(1, B1, C1)}`, `Multiply each term by ${br(d)}: x³${term(d, 'x²')}${term(B1, 'x²')}${term(B1 * d, 'x')}${term(C1, 'x')}${term(C1 * d, '')}`, `Collect like terms: **${ans}**`] };
    } },
    { title: "Factorise x² + bx + c", gen() {
      let p, q; do { p = rnz(-9, 9); q = rnz(-9, 9); } while (p + q === 0 || p === q);
      const e = quad(1, p + q, p * q), ans = br(p) + br(q);
      return { type: 'expr', q: `Factorise **${e}**`, a: ans, form: twoBr, keys: ['x', '²', '+', '(', ')'], show: ans,
        hint: `Find two numbers that multiply to ${n(p * q)} and add to ${n(p + q)}.`,
        steps: [`Two numbers that multiply to ${n(p * q)} and add to ${n(p + q)}: ${n(p)} and ${n(q)}`, `Answer: **${ans}**`] };
    } },
    { title: "Factorise ax² + bx + c", gen() {
      const p = pick([2, 2, 3, 3, 4, 5]), rr = pick([1, 1, 2, 3]);
      let q, s; do { q = rnz(-7, 7); s = rnz(-7, 7); } while (gcd(p, q) !== 1 || gcd(rr, s) !== 1 || p * s + q * rr === 0);
      const A = p * rr, B = p * s + q * rr, C = q * s;
      const f1 = `(${p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)})`, f2 = `(${rr === 1 ? '' : rr}x ${s < 0 ? '−' : '+'} ${Math.abs(s)})`, ans = f1 + f2;
      return { type: 'expr', q: `Factorise **${quad(A, B, C)}**`, a: ans, form: twoBr, keys: ['x', '²', '+', '(', ')'], show: ans,
        hint: `Work out a × c = ${A} × ${b(C)} = ${n(A * C)}. Find two numbers that multiply to ${n(A * C)} and add to ${n(B)}.`,
        steps: [`a × c = ${n(A * C)}. Two numbers that multiply to ${n(A * C)} and add to ${n(B)}: ${n(p * s)} and ${n(q * rr)}`, `Split the middle: ${term(A, 'x²', true)}${term(p * s, 'x')}${term(q * rr, 'x')}${term(C, '')}`, `Factorise in pairs and take out the common bracket: **${ans}**`] };
    } },
    { title: "Difference of two squares", gen() {
      let a, c; do { a = pick([1, 1, 2, 3, 4, 5]); c = ri(1, 11); } while (gcd(a, c) !== 1);
      const e = `${a === 1 ? '' : a * a}x² − ${c * c}`, ax = `${a === 1 ? '' : a}x`, ans = `(${ax} + ${c})(${ax} − ${c})`;
      return { type: 'expr', q: `Factorise **${e}**`, a: ans, form: twoBr, keys: ['x', '²', '+', '(', ')'], show: ans,
        steps: [`This is a difference of two squares: (${ax})² − ${c}²`, `a² − b² = (a + b)(a − b)`, `Answer: **${ans}**`] };
    } }
  ],
  cards: [
    { q: "Factorise x² − 9", a: "(x + 3)(x − 3)" },
    { q: "Factorise x² + 5x − 14", a: "(x + 7)(x − 2)" },
    { q: "Factorise 2x² + 7x + 3", a: "(2x + 1)(x + 3)" },
    { q: "How do you write an odd number in algebra?", a: "2n + 1 (where n is a whole number)" },
    { q: "Expand (x + 1)³", a: "x³ + 3x² + 3x + 1" },
    { q: "What is a² − b² in brackets?", a: "(a + b)(a − b)" },
    { q: "How do you split the middle term of ax² + bx + c?", a: "Find two numbers that multiply to ac and add to b." },
    { q: "Prove the sum of two odd numbers is even – how do you start?", a: "(2n + 1) + (2m + 1) = 2n + 2m + 2 = 2(n + m + 1), which is even." }
  ],
  quiz: [
    { q: "Factorise 4x² − 25", options: ["(2x + 5)(2x − 5)", "(4x + 5)(x − 5)", "(2x − 5)²", "(4x − 5)(4x + 5)"], answer: 0, explain: "4x² = (2x)² and 25 = 5²." },
    { q: "Factorise 3x² + 10x + 8", options: ["(3x + 4)(x + 2)", "(3x + 2)(x + 4)", "(3x + 8)(x + 1)", "(3x + 1)(x + 8)"], answer: 0, explain: "Check: 3x × 2 + 4 × x = 6x + 4x = 10x ✓" },
    { q: "Expand (x + 2)(x − 1)(x + 3). What is the x² term?", options: ["4x²", "6x²", "2x²", "−x²"], answer: 0, explain: "2 − 1 + 3 = 4, so 4x²." },
    { q: "Which expression is always even when n is a whole number?", options: ["2n + 4", "2n + 1", "n + 2", "3n"], answer: 0, explain: "2n + 4 = 2(n + 2), so it is a multiple of 2." },
    { q: "Factorise x² − 6x + 9", options: ["(x − 3)²", "(x + 3)(x − 3)", "(x − 9)(x + 1)", "(x + 3)²"], answer: 0, explain: "−3 × −3 = 9 and −3 + −3 = −6." },
    { type: "tf", q: "Showing that a rule works for n = 1, 2 and 3 proves it is always true.", answer: false, explain: "Examples don't prove it. You need to use algebra that works for every n." }
  ],
  exam: [
    { q: "Factorise fully 6x² − 13x − 5", marks: 2,
      points: ["Finds −15 and 2 (multiply to −30, add to −13)", "(3x + 1)(2x − 5)"],
      model: "ac = −30. −15 × 2 = −30 and −15 + 2 = −13. 6x² − 15x + 2x − 5 = 3x(2x − 5) + 1(2x − 5) = (3x + 1)(2x − 5)." },
    { q: "Expand and simplify (2x − 1)(x + 3)(x − 2)", marks: 3,
      points: ["Expands two brackets correctly, e.g. (2x − 1)(x + 3) = 2x² + 5x − 3", "Multiplies by (x − 2) with at least 4 terms correct", "2x³ + x² − 13x + 6"],
      model: "(2x − 1)(x + 3) = 2x² + 5x − 3. Then × (x − 2): 2x³ − 4x² + 5x² − 10x − 3x + 6 = 2x³ + x² − 13x + 6." },
    { q: "Prove that the difference between the squares of any two consecutive odd numbers is a multiple of 8.", marks: 3,
      points: ["Uses 2n + 1 and 2n + 3 (or 2n − 1 and 2n + 1)", "Expands: (2n + 3)² − (2n + 1)² = 8n + 8", "8(n + 1), so a multiple of 8"],
      model: "Let the numbers be 2n + 1 and 2n + 3. (2n + 3)² − (2n + 1)² = (4n² + 12n + 9) − (4n² + 4n + 1) = 8n + 8 = 8(n + 1), which is a multiple of 8." }
  ],
  words: [
    { w: "quadratic", syl: "quad-rat-ic", def: "An expression where the highest power is x², like x² + 3x − 4." },
    { w: "consecutive", syl: "con-sec-u-tive", def: "One after another, like 7, 8, 9." },
    { w: "prove", syl: "prove", def: "Show something is always true, using algebra." },
    { w: "difference", syl: "dif-fer-ence", def: "The answer to a subtraction." }
  ]
});

/* ================================================================ 2.2 Algebraic fractions */
const safeShift = () => { let v; do v = rnz(-6, 6); while (BAD.includes(-v)); return v; };
secs.push({
  id: "algfrac", code: "2.2", group: "Algebra", icon: "➗", title: "Algebraic fractions",
  notes: [
    { h: "Simplifying",
      p: ["**Factorise** the top and the bottom fully. Then cancel any bracket that is on both."],
      eq: ["{(x²+5x+6)/(x²−9)} = {(x+2)(x+3)/(x+3)(x−3)} = {(x+2)/(x−3)}"],
      tip: "You can only cancel whole **factors** (things multiplied), never single terms. {(x+2)/x} does **not** simplify to 2." },
    { h: "Adding and subtracting",
      p: ["Use a **common denominator**, just like ordinary fractions."],
      eq: ["{(x+1)/3} + {(x−2)/4} = {4(x+1)/12} + {3(x−2)/12} = {(7x−2)/12}", "{2/(x+1)} + {3/(x−2)} = {(2(x−2)+3(x+1))/((x+1)(x−2))} = {(5x−1)/((x+1)(x−2))}"],
      tip: "When subtracting, put the second top in **brackets** so the minus applies to all of it." },
    { h: "Multiplying and dividing",
      eq: ["Multiply: tops × tops, bottoms × bottoms – cancel first if you can", "Divide: flip the second fraction and multiply"] },
    { h: "Solving equations with fractions",
      p: ["Multiply every term by the common denominator to clear the fractions. You often get a quadratic."],
      eq: ["{3/x} + {2/(x+1)} = 1", "3(x + 1) + 2x = x(x + 1)", "x² − 4x − 3 = 0 – then solve"] }
  ],
  practice: [
    { title: "Simplify an algebraic fraction", gen() {
      const p = safeShift(), q = safeShift(), s = safeShift();
      if (p === q || p === s || q === s) return null;
      const top = quad(1, p + q, p * q), bot = quad(1, p + s, p * s), ans = `${br(q)}/${br(s)}`;
      return { type: 'expr', q: `Simplify fully **{(${top.replace(/ /g, '')})/(${bot.replace(/ /g, '')})}**`, say: `Simplify fully: ${top}, all over ${bot}.`, a: ans, keys: ['x', '/', '+', '(', ')'], show: `{${br(q).replace(/ /g, '')}/${br(s).replace(/ /g, '')}}`,
        form: x => /x(²|\^2)/.test(x) ? 'Right value! Now cancel the common bracket so no x² is left.' : '',
        hint: 'Factorise the top and the bottom first.',
        steps: [`Top: ${top} = ${br(p)}${br(q)}`, `Bottom: ${bot} = ${br(p)}${br(s)}`, `Cancel ${br(p)}: **{${br(q).replace(/ /g, '')}/${br(s).replace(/ /g, '')}}**`] };
    } },
    { title: "Add or subtract fractions", gen() {
      let p, q; do { p = ri(2, 7); q = ri(2, 7); } while (gcd(p, q) !== 1);
      const a = rnz(-6, 6), c = rnz(-6, 6), minus = Math.random() < 0.4, sg = minus ? -1 : 1;
      const X = q + sg * p, K = a * q + sg * c * p;
      if (!X) return null;
      const g = gcd(gcd(X, K), p * q);
      if (g !== 1) return null;
      const ans = `(${lin(X, K)})/${p * q}`;
      const f1 = `{(${lin(1, a).replace(/ /g, '')})/${p}}`, f2 = `{(${lin(1, c).replace(/ /g, '')})/${q}}`;
      return { type: 'expr', q: `Write as a single fraction in its simplest form: **${f1} ${minus ? '−' : '+'} ${f2}**`, say: `Write as a single fraction: ${lin(1, a)} over ${p}, ${minus ? 'minus' : 'plus'} ${lin(1, c)} over ${q}.`, a: ans, keys: ['x', '/', '+', '(', ')'], show: `{(${lin(X, K).replace(/ /g, '')})/${p * q}}`,
        form: x => (x.match(/\//g) || []).length === 1 ? '' : 'Right value! Now write it as one single fraction.',
        steps: [`Common denominator: ${p} × ${q} = ${p * q}`, `{${q}(${lin(1, a).replace(/ /g, '')})/${p * q}} ${minus ? '−' : '+'} {${p}(${lin(1, c).replace(/ /g, '')})/${p * q}}`, `Top: ${lin(q, a * q)} ${minus ? '− (' + lin(p, c * p) + ')' : '+ ' + lin(p, c * p)} = ${lin(X, K)}`, `Answer: **{(${lin(X, K).replace(/ /g, '')})/${p * q}}**`] };
    } },
    { title: "Add fractions with x on the bottom", gen() {
      const p = ri(1, 5), q = ri(1, 5), a = safeShift(), c = safeShift();
      if (a === c) return null;
      // p/(x+a) + q/(x+c) = ((p+q)x + pc + qa) / ((x+a)(x+c))
      const X = p + q, K = p * c + q * a, ans = `(${lin(X, K)})/(${br(a)}${br(c)})`;
      return { type: 'expr', q: `Write as a single fraction: **{${p}/${br(a).replace(/ /g, '')}} + {${q}/${br(c).replace(/ /g, '')}}**`, say: `Write as a single fraction: ${p} over ${br(a)}, plus ${q} over ${br(c)}.`, a: ans, keys: ['x', '/', '+', '(', ')'], show: `{(${lin(X, K).replace(/ /g, '')})/(${br(a).replace(/ /g, '')}${br(c).replace(/ /g, '')})}`,
        form: x => (x.match(/\//g) || []).length === 1 ? '' : 'Right value! Now write it as one single fraction.',
        steps: [`Common denominator: ${br(a)}${br(c)}`, `Top: ${p}${br(c)} + ${q}${br(a)} = ${lin(p, p * c)} + ${lin(q, q * a)}`, `= ${lin(X, K)}`, `Answer: **{(${lin(X, K).replace(/ /g, '')})/(${br(a).replace(/ /g, '')}${br(c).replace(/ /g, '')})}**`] };
    } }
  ],
  cards: [
    { q: "First step to simplify an algebraic fraction?", a: "Factorise the top and the bottom fully." },
    { q: "Simplify {(x²−4)/(x+2)}", a: "{(x+2)(x−2)/(x+2)} = x − 2" },
    { q: "Can you cancel the x in {(x+3)/x}?", a: "No – x is not a factor of the whole top." },
    { q: "{1/x} + {1/(x+1)} = ?", a: "{(2x+1)/(x(x+1))}" },
    { q: "How do you divide algebraic fractions?", a: "Flip the second one and multiply." },
    { q: "Why put brackets when subtracting fractions?", a: "So the minus sign applies to every term on the top of the second fraction." }
  ],
  quiz: [
    { q: "Simplify {(x²+3x)/(x²−9)}", options: ["{x/(x−3)}", "{3x/−9}", "{x/(x+3)}", "{(x+3)/(x−3)}"], answer: 0, explain: "{x(x+3)/(x+3)(x−3)} – cancel (x + 3)." },
    { q: "{x/2} + {x/3} =", options: ["{5x/6}", "{2x/5}", "{x/5}", "{x²/6}"], answer: 0, explain: "{3x/6} + {2x/6} = {5x/6}." },
    { q: "{2/x} × {x²/4} =", options: ["{x/2}", "{2x/4x}", "2x", "{x²/2}"], answer: 0, explain: "{2x²/4x} = {x/2}." },
    { q: "{3/(x+1)} − {1/(x−1)} has top…", options: ["2x − 4", "2x + 2", "2x − 2", "4x − 2"], answer: 0, explain: "3(x − 1) − (x + 1) = 3x − 3 − x − 1 = 2x − 4." },
    { type: "tf", q: "{(x+6)/6} simplifies to x + 1.", answer: false, explain: "6 is not a factor of the whole top. It doesn't simplify." }
  ],
  exam: [
    { q: "Simplify fully {(2x²+5x−3)/(4x²−1)}", marks: 3,
      points: ["Top factorised: (2x − 1)(x + 3)", "Bottom factorised: (2x + 1)(2x − 1)", "{(x+3)/(2x+1)}"],
      model: "{(2x−1)(x+3)/(2x+1)(2x−1)} = {(x+3)/(2x+1)}." },
    { q: "Solve {4/(x+2)} + {3/(x−1)} = 2", marks: 5,
      points: ["Multiplies by (x + 2)(x − 1)", "4(x − 1) + 3(x + 2) = 2(x + 2)(x − 1)", "2x² − 5x − 6 = 0", "Uses the formula", "x = 3.31 or x = −0.906"],
      model: "4(x − 1) + 3(x + 2) = 2(x² + x − 2). 7x + 2 = 2x² + 2x − 4, so 2x² − 5x − 6 = 0. x = {(5±√73)/4}, so x = 3.31 or x = −0.906 (3 s.f.)." }
  ],
  words: [
    { w: "denominator", syl: "de-nom-in-a-tor", def: "The bottom of a fraction." },
    { w: "numerator", syl: "nu-mer-a-tor", def: "The top of a fraction." },
    { w: "cancel", syl: "can-cel", def: "Divide the top and bottom by the same factor." }
  ]
});

/* ================================================================ 2.2/2.7 Completing the square */
const ctsqForm = x => /^\(x[+-][\d.\/]+\)(²|\^2)([+-][\d.\/]+)?$/.test(x) ? '' : 'Right value! Now write it in the form (x + p)² + q.';
secs.push({
  id: "ctsq", code: "2.7", group: "Algebra", icon: "⬛", title: "Completing the square",
  notes: [
    { h: "The method",
      p: ["Write x² + bx + c as (x + p)² + q. Halve b to get p. Then subtract p² to fix the extra bit."],
      eq: ["x² + 6x + 2", "halve 6 → 3: (x + 3)² = x² + 6x + 9", "so x² + 6x + 2 = (x + 3)² − 9 + 2 = (x + 3)² − 7"],
      tip: "(x + p)² always makes an extra p². Take it away." },
    { h: "Turning points",
      diagram: "n_quadgraph", caption: "y = x² − 4x + 3 = (x − 2)² − 1. The lowest point is (2, −1).",
      p: ["If y = (x + p)² + q, the graph's **turning point** is at (−p, q). It is a minimum because (x + p)² is never negative."],
      tip: "Watch the sign: (x − 2)² gives x = **+2**." },
    { h: "When the x² has a number in front",
      eq: ["2x² + 12x + 5 = 2(x² + 6x) + 5 = 2[(x + 3)² − 9] + 5 = 2(x + 3)² − 13"],
      tip: "Take the number out of the x² and x terms only." },
    { h: "Solving by completing the square",
      eq: ["x² + 6x + 2 = 0", "(x + 3)² − 7 = 0", "(x + 3)² = 7", "x + 3 = ±√7", "x = −3 ± √7"],
      tip: "Don't forget the **±**: there are two square roots." }
  ],
  practice: [
    { title: "Complete the square", gen() {
      const odd = Math.random() < 0.25, B = odd ? pick([1, 3, 5, 7, -1, -3, -5]) : 2 * rnz(-6, 6), c = rnz(-12, 12);
      if (odd) {
        const qn = 4 * c - B * B, [Q, Qd] = simp(qn, 4), ans = `(x${B < 0 ? '-' : '+'}${Math.abs(B)}/2)^2${Q < 0 ? '-' : '+'}${Math.abs(Q)}/${Qd}`;
        if (Qd === 1 || Q === 0) return null;
        const pS = `{${Math.abs(B)}/2}`, show = `(x ${B < 0 ? '−' : '+'} ${pS})² ${Q < 0 ? '−' : '+'} {${Math.abs(Q)}/${Qd}}`;
        return { type: 'expr', q: `Write **${quad(1, B, c)}** in the form (x + p)² + q.`, a: ans, form: ctsqForm, keys: ['x', '²', '/', '+', '(', ')'], show,
          steps: [`Halve ${n(B)}: p = ${B < 0 ? '−' : ''}${pS}`, `(x ${B < 0 ? '−' : '+'} ${pS})² makes an extra {${B * B}/4}, so take it away`, `${n(c)} − {${B * B}/4} = ${fr(qn, 4)}`, `Answer: **${show}**`] };
      }
      const p = B / 2, q = c - p * p, show = `${br(p)}²${q ? ' ' + pm(q) : ''}`;
      return { type: 'expr', q: `Write **${quad(1, B, c)}** in the form (x + p)² + q.`, a: `${br(p)}^2${q ? pm(q) : ''}`.replace(/\s/g, ''), form: ctsqForm, keys: ['x', '²', '+', '(', ')'], show,
        hint: `Halve ${n(B)} to get the number in the bracket.`,
        steps: [`Halve ${n(B)}: p = ${n(p)}`, `${br(p)}² = ${quad(1, B, p * p)}, so it has an extra ${p * p}`, `${n(c)} − ${p * p} = ${n(q)}`, `Answer: **${show}**`] };
    } },
    { title: "Find the turning point", gen() {
      const p = rnz(-6, 6), q = rnz(-9, 9), B = 2 * p, c = p * p + q;
      return { type: 'point', q: `Find the coordinates of the turning point of **y = ${quad(1, B, c)}**. Type them like (2, −5).`, a: [-p, q], keys: ['(', ')', ','],
        hint: 'Complete the square first.',
        steps: [`Complete the square: ${quad(1, B, c)} = ${br(p)}² ${pm(q)}`, `The smallest value of ${br(p)}² is 0, when x = ${n(-p)}`, `Then y = ${n(q)}, so the turning point is **(${n(-p)}, ${n(q)})**`] };
    } },
    { title: "Solve by completing the square", gen() {
      const p = rnz(-5, 5), k = pick([2, 3, 5, 6, 7, 10, 11, 13]), B = 2 * p, c = p * p - k;
      const r1 = -p - Math.sqrt(k), r2 = -p + Math.sqrt(k);
      return { type: 'list', q: `Solve **${quad(1, B, c)} = 0** by completing the square. Give both answers to 2 decimal places, with a comma between them.`, a: [r(r1, 2), r(r2, 2)], tol: 0.006, keys: [','], show: `${n(r1, 2)}, ${n(r2, 2)}`,
        steps: [`${quad(1, B, c)} = ${br(p)}² − ${k}`, `${br(p)}² = ${k}`, `x ${p < 0 ? '−' : '+'} ${Math.abs(p)} = ±√${k}`, `x = ${n(-p)} ± √${k}`, `x = **${n(r1, 2)}** or x = **${n(r2, 2)}**`] };
    } }
  ],
  cards: [
    { q: "Complete the square: x² + 8x", a: "(x + 4)² − 16" },
    { q: "Complete the square: x² − 10x + 30", a: "(x − 5)² + 5" },
    { q: "Turning point of y = (x − 3)² + 4?", a: "(3, 4)" },
    { q: "Turning point of y = (x + 1)² − 6?", a: "(−1, −6)" },
    { q: "Solve (x − 2)² = 5", a: "x = 2 ± √5" },
    { q: "How do you find p in (x + p)²?", a: "Halve the number in front of x." }
  ],
  quiz: [
    { q: "x² − 6x + 1 in the form (x + p)² + q is…", options: ["(x − 3)² − 8", "(x − 3)² + 1", "(x − 6)² − 35", "(x + 3)² − 8"], answer: 0, explain: "(x − 3)² = x² − 6x + 9. 1 − 9 = −8." },
    { q: "The minimum point of y = x² + 4x + 7 is…", options: ["(−2, 3)", "(2, 3)", "(−2, 7)", "(4, 7)"], answer: 0, explain: "(x + 2)² + 3, so the minimum is at (−2, 3)." },
    { q: "Solve (x + 4)² = 9", options: ["x = −1 or x = −7", "x = 5 or x = −13", "x = 1 or x = 7", "x = −1 only"], answer: 0, explain: "x + 4 = ±3, so x = −1 or −7." },
    { type: "tf", q: "The graph of y = (x − 5)² + 2 never goes below y = 2.", answer: true, explain: "(x − 5)² is never negative, so y is always at least 2." }
  ],
  exam: [
    { q: "(a) Write x² − 8x + 21 in the form (x − a)² + b. (b) Hence write down the minimum value of x² − 8x + 21.", marks: 3,
      points: ["(a) (x − 4)²", "(a) + 5", "(b) 5"],
      model: "(a) (x − 4)² = x² − 8x + 16, so x² − 8x + 21 = (x − 4)² + 5. (b) The minimum value is 5 (when x = 4)." },
    { q: "Solve x² + 10x + 18 = 0 by completing the square. Give your answers in the form a ± √b.", marks: 3,
      points: ["(x + 5)² − 25 + 18", "(x + 5)² = 7", "x = −5 ± √7"],
      model: "(x + 5)² − 7 = 0, so (x + 5)² = 7, x + 5 = ±√7 and x = −5 ± √7." }
  ],
  words: [
    { w: "turning", syl: "turn-ing", def: "A turning point is where a graph changes direction (a maximum or minimum)." },
    { w: "minimum", syl: "min-i-mum", def: "The lowest value." },
    { w: "maximum", syl: "max-i-mum", def: "The highest value." }
  ]
});

/* ================================================================ 2.3 Changing the subject */
const FORMULAE = [
  ["V = {4/3}πr³", "r", "r = ∛({3V/4π})", ["r = ∛({4V/3π})", "r = {3V/4π}", "r = √({3V/4π})"], ["Multiply by 3: 3V = 4πr³", "Divide by 4π: r³ = {3V/4π}", "Cube root both sides: **r = ∛({3V/4π})**"]],
  ["T = 2π√({l/g})", "l", "l = {gT²/4π²}", ["l = {gT/2π}", "l = {4π²g/T²}", "l = {g²T²/4π²}"], ["Divide by 2π: {T/2π} = √({l/g})", "Square both sides: {T²/4π²} = {l/g}", "Multiply by g: **l = {gT²/4π²}**"]],
  ["E = {1/2}mv²", "v", "v = √({2E/m})", ["v = {2E/m}", "v = √({E/2m})", "v = √(2Em)"], ["Multiply by 2: 2E = mv²", "Divide by m: v² = {2E/m}", "Square root: **v = √({2E/m})**"]],
  ["A = πr² + 2πrh", "h", "h = {(A−πr²)/2πr}", ["h = A − πr² − 2πr", "h = {A/2πr} − πr²", "h = {(A+πr²)/2πr}"], ["Subtract πr²: A − πr² = 2πrh", "Divide by 2πr: **h = {(A−πr²)/2πr}**"]],
  ["v² = u² + 2as", "u", "u = √(v² − 2as)", ["u = v − √(2as)", "u = √(v² + 2as)", "u = v − 2as"], ["Subtract 2as: u² = v² − 2as", "Square root: **u = √(v² − 2as)**"]],
  ["V = {1/3}πr²h", "r", "r = √({3V/πh})", ["r = {3V/πh}", "r = √({V/3πh})", "r = ∛({3V/π})"], ["Multiply by 3: 3V = πr²h", "Divide by πh: r² = {3V/πh}", "Square root: **r = √({3V/πh})**"]],
  ["y = {(x+a)/(x−a)}", "x", "x = {a(y+1)/(y−1)}", ["x = {a(y−1)/(y+1)}", "x = {(y+a)/(y−a)}", "x = {a/(y−1)}"], ["Multiply by (x − a): y(x − a) = x + a", "Expand: xy − ay = x + a", "x terms on one side: xy − x = a + ay", "Factorise: x(y − 1) = a(y + 1)", "Divide: **x = {a(y+1)/(y−1)}**"]]
];
secs.push({
  id: "subject2", code: "2.3", group: "Algebra", icon: "🔄", title: "Changing the subject (harder)",
  notes: [
    { h: "Undo in reverse order",
      p: ["To make a letter the **subject**, get it on its own by doing the **opposite** operations, in reverse order."],
      eq: ["V = {4/3}πr³ → 3V = 4πr³ → r³ = {3V/4π} → r = ∛({3V/4π})"],
      tip: "Square root undoes squaring. Squaring undoes a square root." },
    { h: "When the letter appears twice",
      p: ["Gather every term with the new subject on **one side**. Then **factorise** it out."],
      eq: ["Make x the subject of ax + b = cx + d", "ax − cx = d − b", "x(a − c) = d − b", "x = {(d−b)/(a−c)}"],
      tip: "If there's a fraction, multiply it out first. Then gather, factorise, divide." },
    { h: "A worked example",
      eq: ["Make x the subject of y = {(2x+3)/(x−1)}", "y(x − 1) = 2x + 3", "xy − y = 2x + 3", "xy − 2x = y + 3", "x(y − 2) = y + 3", "x = {(y+3)/(y−2)}"] }
  ],
  practice: [
    { title: "Subject appears twice", gen() {
      const a = pick([1, 3, 4, 5, 6]), c = rnz(-6, 6), bb = rnz(-9, 9);
      if (bb === a * c) return null;
      // y = (ax + bb)/(x + c) → x = (bb − cy)/(y − a)
      const num = `${n(bb)} ${c < 0 ? '+' : '−'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}y`, ans = `(${bb}${c < 0 ? '+' : '-'}${Math.abs(c)}y)/(y-${a})`;
      const top = lin(a, bb).replace(/ /g, ''), bot = br(c).replace(/ /g, '');
      return { type: 'expr', vars: ['y'], prefix: 'x=', q: `Make **x** the subject of **y = {(${top})/${bot}}**`, say: `Make x the subject of y equals ${lin(a, bb)} over ${br(c)}.`, a: ans, keys: ['x', 'y', '/', '+', '(', ')', '='],
        show: `x = {(${num.replace(/ /g, '')})/(y−${a})}`,
        steps: [`Multiply both sides by ${br(c)}: y${br(c)} = ${lin(a, bb)}`, `Expand: xy ${c < 0 ? '−' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}y = ${lin(a, bb)}`, `x terms on the left: xy − ${a === 1 ? '' : a}x = ${num}`, `Factorise: x(y − ${a}) = ${num}`, `Divide: **x = {(${num.replace(/ /g, '')})/(y−${a})}**`] };
    } },
    { title: "Gather and factorise", gen() {
      const a = ri(2, 9), c = ri(1, 9), d = rnz(-8, 8), e = rnz(-8, 8);
      if (a === c || !e) return null;
      // ax + d·y = cx + e  →  x(a − c) = e − dy → x = (e − dy)/(a − c)
      if (a < c) { // keep the x terms where they end up positive
        const A2 = c - a, top2 = `${d < 0 ? '−' + (Math.abs(d) === 1 ? '' : Math.abs(d)) : (d === 1 ? '' : d)}y ${e < 0 ? '+' : '−'} ${Math.abs(e)}`.replace(/^−/, '−');
        const lhs2 = `${a}x ${d < 0 ? '−' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}y`, rhs2 = `${c === 1 ? '' : c}x ${e < 0 ? '−' : '+'} ${Math.abs(e)}`;
        return { type: 'expr', vars: ['y'], prefix: 'x=', q: `Make **x** the subject of **${lhs2} = ${rhs2}**`, a: `(${d}y${e < 0 ? '+' : '-'}${Math.abs(e)})/${A2}`, keys: ['x', 'y', '/', '+', '(', ')', '='],
          show: `x = {(${top2.replace(/ /g, '')})/${A2}}`,
          steps: [`There are more x on the right, so get the x terms on the right and everything else on the left: ${top2} = ${c}x − ${a}x`, `Factorise: ${top2} = x(${c} − ${a})`, `Divide by ${A2}: **x = {(${top2.replace(/ /g, '')})/${A2}}**`] };
      }
      const A = a - c;
      const lhs = `${a}x ${d < 0 ? '−' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}y`, rhs = `${c === 1 ? '' : c}x ${e < 0 ? '−' : '+'} ${Math.abs(e)}`;
      const ans = `(${e}${d < 0 ? '+' : '-'}${Math.abs(d)}y)/${A}`;
      return { type: 'expr', vars: ['y'], prefix: 'x=', q: `Make **x** the subject of **${lhs} = ${rhs}**`, a: ans, keys: ['x', 'y', '/', '+', '(', ')', '='],
        show: `x = {(${n(e)}${d < 0 ? '+' : '−'}${Math.abs(d) === 1 ? '' : Math.abs(d)}y)/${A}}`,
        steps: [`Get the x terms on the left and everything else on the right: ${a}x − ${c === 1 ? '' : c}x = ${n(e)} ${d < 0 ? '+' : '−'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}y`, `Factorise: x(${a} − ${c}) = ${n(e)} ${d < 0 ? '+' : '−'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}y`, `Divide by ${A}: **x = {(${n(e)}${d < 0 ? '+' : '−'}${Math.abs(d) === 1 ? '' : Math.abs(d)}y)/${A}}**`] };
    } },
    { title: "Rearrange a science formula", gen() {
      const [f, sub, right, wrong, steps] = pick(FORMULAE);
      return { type: 'choice', q: `Make **${sub}** the subject of **${f}**.`, options: [right].concat(wrong), a: 0, steps };
    } }
  ],
  cards: [
    { q: "Make r the subject of A = πr²", a: "r = √({A/π})" },
    { q: "Make x the subject of ax = bx + c", a: "x(a − b) = c, so x = {c/(a−b)}" },
    { q: "What do you do when the subject appears twice?", a: "Get all those terms on one side, then factorise." },
    { q: "Make h the subject of V = πr²h", a: "h = {V/πr²}" },
    { q: "Make l the subject of T = 2π√({l/g})", a: "l = {gT²/4π²}" },
    { q: "What undoes a square root?", a: "Squaring." }
  ],
  quiz: [
    { q: "Make x the subject of y = {(x+1)/x}", options: ["x = {1/(y−1)}", "x = y − 1", "x = {(y+1)/y}", "x = {1/y} − 1"], answer: 0, explain: "xy = x + 1 → xy − x = 1 → x(y − 1) = 1." },
    { q: "Make a the subject of v = u + at", options: ["a = {(v−u)/t}", "a = v − u − t", "a = {v/t} − u", "a = t(v − u)"], answer: 0, explain: "Subtract u, then divide by t." },
    { q: "Make k the subject of 3k + m = pk − 2", options: ["k = {(m+2)/(p−3)}", "k = {(m−2)/(3−p)}", "k = {(m+2)/(3−p)}", "k = m + 2 − p"], answer: 0, explain: "m + 2 = pk − 3k = k(p − 3)." }
  ],
  exam: [
    { q: "Make t the subject of the formula s = {(t+a)/(t−b)}", marks: 4,
      points: ["Multiplies: s(t − b) = t + a", "Expands: st − sb = t + a", "Gathers: st − t = a + sb", "t = {(a+sb)/(s−1)}"],
      model: "s(t − b) = t + a → st − sb = t + a → st − t = a + sb → t(s − 1) = a + sb → t = {(a+sb)/(s−1)}." },
    { q: "Make m the subject of k = √({(m+2)/m})", marks: 4,
      points: ["Squares: k² = {(m+2)/m}", "k²m = m + 2", "m(k² − 1) = 2", "m = {2/(k²−1)}"],
      model: "k² = {(m+2)/m}, so k²m = m + 2, k²m − m = 2, m(k² − 1) = 2 and m = {2/(k²−1)}." }
  ],
  words: [
    { w: "subject", syl: "sub-ject", def: "The letter on its own on one side of a formula." },
    { w: "rearrange", syl: "re-ar-range", def: "Move terms around to change the subject." },
    { w: "formula", syl: "for-mu-la", def: "A rule linking letters, like A = πr²." }
  ]
});

/* ================================================================ 2.5 Proportion */
const PROPS = [
  { f: x => x * x, w: 'the square of x', e: 'x²', xs: [1, 2, 3, 4, 5, 6, 8, 10] },
  { f: x => x * x * x, w: 'the cube of x', e: 'x³', xs: [1, 2, 3, 4, 5] },
  { f: x => Math.sqrt(x), w: 'the square root of x', e: '√x', xs: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100] },
  { f: x => 1 / x, w: 'x', e: '{1/x}', inv: true, xs: [1, 2, 3, 4, 5, 6, 8, 10, 12, 20] },
  { f: x => 1 / (x * x), w: 'the square of x', e: '{1/x²}', inv: true, xs: [1, 2, 3, 4, 5, 10] },
  { f: x => 1 / Math.sqrt(x), w: 'the square root of x', e: '{1/√x}', inv: true, xs: [1, 4, 9, 16, 25, 36, 100] }
];
secs.push({
  id: "proportion", code: "2.5", group: "Algebra", icon: "⚖️", title: "Direct and inverse proportion",
  notes: [
    { h: "Direct proportion",
      p: ["'y is **directly proportional** to x' means y = kx. As x doubles, y doubles.", "The symbol ∝ means 'is proportional to'."],
      table: { head: ["In words", "Formula"], rows: [["y ∝ x", "y = kx"], ["y ∝ x²", "y = kx²"], ["y ∝ x³", "y = kx³"], ["y ∝ √x", "y = k√x"]] } },
    { h: "Inverse proportion",
      p: ["'y is **inversely proportional** to x' means y = {k/x}. As x doubles, y halves."],
      table: { head: ["In words", "Formula"], rows: [["y ∝ {1/x}", "y = {k/x}"], ["y ∝ {1/x²}", "y = {k/x²}"], ["y ∝ {1/√x}", "y = {k/√x}"]] } },
    { h: "The four steps",
      list: ["Write the formula with k, e.g. y = kx²", "Put in the pair of values you're given", "Solve to find k, then write the full formula", "Use the formula to answer the question"],
      eq: ["y ∝ x². y = 50 when x = 5. Find y when x = 3.", "50 = k × 25 → k = 2 → y = 2x²", "y = 2 × 9 = 18"],
      tip: "Always write out the formula with the k value. It often gets a mark on its own." }
  ],
  practice: [
    { title: "Use a proportion rule", gen() {
      const P = pick(PROPS), x1 = pick(P.xs), x2 = pick(P.xs);
      if (x1 === x2) return null;
      let k, y1;
      if (P.inv) { y1 = ri(2, 60); k = y1 / P.f(x1); } else { k = pick([0.5, 1, 2, 3, 4, 5, 1.5, 2.5]); y1 = k * P.f(x1); }
      const y2 = k * P.f(x2);
      if (Math.abs(y2 * 100 - Math.round(y2 * 100)) > 1e-6 || Math.abs(k * 1000 - Math.round(k * 1000)) > 1e-6 || y2 > 5000) return null;
      return { q: `y is ${P.inv ? '**inversely**' : '**directly**'} proportional to ${P.w}. When x = ${x1}, y = ${n(y1)}. Find y when **x = ${x2}**.`, a: r(y2, 6),
        steps: [`y = ${P.inv ? `{k/${P.e.replace(/[{}]|1\//g, '')}}` : 'k' + P.e}`, `${n(y1)} = ${P.inv ? `k ÷ ${n(1 / P.f(x1))}` : `k × ${n(P.f(x1))}`}, so k = ${n(k)}`, `When x = ${x2}: y = ${n(k)} ${P.inv ? '÷' : '×'} ${n(P.inv ? 1 / P.f(x2) : P.f(x2))} = **${n(y2)}**`] };
    } },
    { title: "Find the formula", gen() {
      const P = pick(PROPS.filter(p => p.e !== '√x' && p.e !== '{1/√x}')), x1 = pick(P.xs.slice(1));
      const k = P.inv ? ri(2, 12) * pick([1, 2, 5]) : pick([2, 3, 4, 5, 6, 0.5]), y1 = k * P.f(x1);
      if (Math.abs(y1 * 100 - Math.round(y1 * 100)) > 1e-6) return null;
      const core = P.e.replace(/[{}]/g, ''), ans = P.inv ? `${k}${core.slice(1)}` : `${k}${core}`;
      return { type: 'expr', prefix: 'y=', q: `y is ${P.inv ? 'inversely' : 'directly'} proportional to ${P.w}. When x = ${x1}, y = ${n(y1)}. Find a formula for **y in terms of x**.`, a: ans.replace('²', '^2').replace('³', '^3'), keys: ['x', '²', '³', '/', '='],
        show: `y = ${P.inv ? `{${k}/${core.slice(2)}}` : n(k) + core}`,
        steps: [`y = ${P.inv ? `{k/${core.slice(2)}}` : 'k' + core}`, `${n(y1)} = ${P.inv ? `{k/${n(1 / P.f(x1))}}` : `k × ${n(P.f(x1))}`}`, `k = ${n(k)}`, `So **y = ${P.inv ? `${k}/${core.slice(2)}` : n(k) + core}**`] };
    } }
  ],
  cards: [
    { q: "What does y ∝ x² mean?", a: "y is directly proportional to x squared: y = kx²." },
    { q: "Write 'y is inversely proportional to x' as a formula.", a: "y = {k/x}" },
    { q: "y ∝ x. If x doubles, what happens to y?", a: "y doubles." },
    { q: "y ∝ {1/x}. If x doubles, what happens to y?", a: "y halves." },
    { q: "y ∝ x². If x doubles, what happens to y?", a: "y is multiplied by 4." },
    { q: "What is k called?", a: "The constant of proportionality." }
  ],
  quiz: [
    { q: "y = kx². When x = 3, y = 36. Find k.", options: ["4", "12", "6", "108"], answer: 0, explain: "36 = 9k, so k = 4." },
    { q: "y is inversely proportional to x. y = 6 when x = 4. Find y when x = 8.", options: ["3", "12", "48", "2"], answer: 0, explain: "k = 24, so y = {24/8} = 3." },
    { q: "Which graph shows y ∝ x?", options: ["A straight line through the origin", "A curve that falls", "A horizontal line", "A U-shaped curve"], answer: 0, explain: "y = kx is a straight line through (0, 0)." },
    { q: "p ∝ {1/q²}. If q is tripled, p is…", options: ["divided by 9", "divided by 3", "multiplied by 9", "multiplied by 3"], answer: 0, explain: "3² = 9, and it's inverse, so divide by 9." }
  ],
  exam: [
    { q: "The force F between two magnets is inversely proportional to the square of the distance d between them. When d = 3, F = 160. (a) Find a formula for F in terms of d. (b) Find F when d = 4.", marks: 4,
      points: ["F = {k/d²}", "160 = {k/9}, k = 1440", "F = {1440/d²}", "F = 90"],
      model: "(a) F = {k/d²}. 160 = {k/9}, so k = 1440 and F = {1440/d²}. (b) F = {1440/16} = 90." },
    { q: "y is directly proportional to √x. y = 15 when x = 9. Find x when y = 25.", marks: 3,
      points: ["y = k√x", "k = 5", "√x = 5, so x = 25"],
      model: "15 = k × 3, so k = 5 and y = 5√x. 25 = 5√x → √x = 5 → x = 25." }
  ],
  words: [
    { w: "proportional", syl: "pro-por-tion-al", say: "pro-por-shun-al", def: "Linked by a multiplying rule, like y = kx." },
    { w: "inversely", syl: "in-verse-ly", def: "In the opposite way: as one goes up, the other goes down." },
    { w: "constant", syl: "con-stant", def: "A number that doesn't change, like k." }
  ]
});

/* ================================================================ 2.6 Simultaneous linear equations */
const eqStr = (a, c, k) => term(a, 'x', true) + term(c, 'y', !a) + ' = ' + n(k);
secs.push({
  id: "simul", code: "2.6", group: "Algebra", icon: "✖️", title: "Simultaneous equations",
  notes: [
    { h: "Elimination",
      p: ["Make the number in front of x (or y) the **same** in both equations. Then add or subtract to get rid of it."],
      eq: ["(1) 3x + 2y = 16", "(2) 5x − 2y = 8", "Add: 8x = 24 → x = 3", "Put x = 3 into (1): 9 + 2y = 16 → y = 3.5"],
      tip: "Same signs → **S**ubtract. Different signs → add. (Think 'SSS': Same Signs Subtract.)" },
    { h: "Making the numbers match",
      eq: ["(1) 2x + 3y = 12 → × 2 → 4x + 6y = 24", "(2) 3x + 2y = 13 → × 3 → 9x + 6y = 39", "Subtract: 5x = 15 → x = 3, then y = 2"] },
    { h: "Substitution and graphs",
      p: ["If one equation says y = …, **substitute** it into the other.", "The solution is where the two lines **cross** on a graph."],
      eq: ["y = 2x − 1 and 3x + y = 14 → 3x + 2x − 1 = 14 → x = 3, y = 5"],
      tip: "Check your answer in the equation you didn't use to find y." }
  ],
  practice: [
    { title: "Solve by elimination", gen() {
      const x0 = rnz(-6, 8), y0 = rnz(-6, 8);
      let a1, b1, a2, b2; do { a1 = rnz(-5, 6); b1 = rnz(-5, 6); a2 = rnz(-5, 6); b2 = rnz(-5, 6); } while (a1 * b2 - a2 * b1 === 0 || a1 < 0 && a2 < 0);
      const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
      const L = lcm(Math.abs(b1), Math.abs(b2)), m1 = L / Math.abs(b1), m2 = L / Math.abs(b2), same = b1 * m1 === b2 * m2;
      const A = same ? a1 * m1 - a2 * m2 : a1 * m1 + a2 * m2, C = same ? c1 * m1 - c2 * m2 : c1 * m1 + c2 * m2;
      const steps = [];
      if (m1 > 1 || m2 > 1) steps.push(`Make the y terms match: ${m1 > 1 ? `(1) × ${m1}: ${eqStr(a1 * m1, b1 * m1, c1 * m1)}` : `(1) stays: ${eqStr(a1, b1, c1)}`}; ${m2 > 1 ? `(2) × ${m2}: ${eqStr(a2 * m2, b2 * m2, c2 * m2)}` : `(2) stays: ${eqStr(a2, b2, c2)}`}`);
      steps.push(`${same ? 'Same signs, so subtract' : 'Different signs, so add'}: ${n(A)}x = ${n(C)}, so x = ${n(x0)}`);
      steps.push(`Put x = ${n(x0)} into (1): ${n(a1 * x0)} ${b1 < 0 ? '−' : '+'} ${Math.abs(b1) === 1 ? '' : Math.abs(b1)}y = ${n(c1)}, so y = ${n(y0)}`);
      steps.push(`Answer: **x = ${n(x0)}, y = ${n(y0)}**`);
      return { type: 'point', q: `Solve: **${eqStr(a1, b1, c1)}** (1) and **${eqStr(a2, b2, c2)}** (2). Type x, then a comma, then y.`, a: [x0, y0], keys: [','], show: `x = ${n(x0)}, y = ${n(y0)}`, steps };
    } },
    { title: "Solve by substitution", gen() {
      const x0 = rnz(-5, 7), m = rnz(-4, 5), c = rnz(-8, 8), y0 = m * x0 + c, a = ri(1, 6), bb = rnz(-4, 5);
      if (a + bb * m === 0) return null;
      const k = a * x0 + bb * y0;
      return { type: 'point', q: `Solve: **y = ${lin(m, c)}** and **${eqStr(a, bb, k)}**. Type x, then a comma, then y.`, a: [x0, y0], keys: [','], show: `x = ${n(x0)}, y = ${n(y0)}`,
        steps: [`Swap y for ${lin(m, c)} in the second equation: ${a === 1 ? '' : a}x ${bb < 0 ? '−' : '+'} ${Math.abs(bb) === 1 ? '' : Math.abs(bb)}(${lin(m, c)}) = ${n(k)}`, `${lin(a + bb * m, bb * c)} = ${n(k)}`, `${n(a + bb * m)}x = ${n(k - bb * c)}, so x = ${n(x0)}`, `y = ${n(m)} × ${b(x0)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${n(y0)}`, `Answer: **x = ${n(x0)}, y = ${n(y0)}**`] };
    } }
  ],
  cards: [
    { q: "What does 'simultaneous' mean?", a: "At the same time – both equations are true together." },
    { q: "When do you subtract the equations?", a: "When the matching terms have the same sign." },
    { q: "Solve x + y = 10, x − y = 4", a: "Add: 2x = 14, x = 7, y = 3." },
    { q: "What does the solution look like on a graph?", a: "The point where the two lines cross." },
    { q: "How do you check your answer?", a: "Put both values into the equation you didn't use last." }
  ],
  quiz: [
    { q: "Solve 2x + y = 11 and x − y = 1", options: ["x = 4, y = 3", "x = 3, y = 5", "x = 5, y = 1", "x = 4, y = 5"], answer: 0, explain: "Add: 3x = 12, x = 4. Then y = 3." },
    { q: "To eliminate y from 3x + 2y = 7 and x + 4y = 9, multiply the first by…", options: ["2", "4", "3", "−1"], answer: 0, explain: "2y × 2 = 4y, which matches the 4y." },
    { q: "Pens cost p and rulers r. 3p + r = 260 and p + r = 120 (in pence). Find p.", options: ["70p", "50p", "60p", "80p"], answer: 0, explain: "Subtract: 2p = 140, so p = 70." },
    { type: "tf", q: "Two parallel lines give a simultaneous equation with no solution.", answer: true, explain: "Parallel lines never cross." }
  ],
  exam: [
    { q: "Solve the simultaneous equations 4x + 3y = 6 and 6x − 5y = 47. Show clear algebraic working.", marks: 4,
      points: ["Multiplies to match: e.g. 12x + 9y = 18 and 12x − 10y = 94", "Subtracts: 19y = −76", "y = −4", "x = 4.5"],
      model: "× 3 and × 2: 12x + 9y = 18 and 12x − 10y = 94. Subtract: 19y = −76, y = −4. Then 4x − 12 = 6, x = 4.5." },
    { q: "Adult tickets cost £a and child tickets £c. 2 adults and 3 children cost £39. 1 adult and 4 children cost £32. Find the cost of each ticket.", marks: 4,
      points: ["2a + 3c = 39 and a + 4c = 32", "Doubles the second: 2a + 8c = 64", "5c = 25, c = 5", "a = 12"],
      model: "2a + 3c = 39 and a + 4c = 32. Double the second: 2a + 8c = 64. Subtract: 5c = 25, so c = £5. a = 32 − 20 = £12." }
  ],
  words: [
    { w: "simultaneous", syl: "sim-ul-tan-e-ous", def: "Happening at the same time." },
    { w: "eliminate", syl: "e-lim-in-ate", def: "Get rid of." },
    { w: "substitute", syl: "sub-sti-tute", def: "Swap a letter for a number or expression." }
  ]
});

/* ================================================================ 2.7 Quadratic equations */
secs.push({
  id: "quadeq", code: "2.7", group: "Algebra", icon: "🎢", title: "Quadratic equations",
  notes: [
    { h: "Solving by factorising",
      p: ["Get **0 on one side**, factorise, then set each bracket equal to 0."],
      eq: ["x² − x − 12 = 0", "(x − 4)(x + 3) = 0", "x = 4 or x = −3", "2x² + 5x − 3 = 0 → (2x − 1)(x + 3) = 0 → x = {1/2} or x = −3"],
      tip: "If the brackets multiply to 0, one of them must be 0." },
    { h: "The quadratic formula",
      p: ["For ax² + bx + c = 0 (this formula is **not** on the formula sheet – learn it):"],
      eq: ["x = {(−b±√(b²−4ac))/2a}", "2x² + 3x − 4 = 0: a = 2, b = 3, c = −4", "x = {(−3±√(9+32))/4} = {(−3±√41)/4}", "x = 0.85 or x = −2.35"],
      tip: "Put negative numbers in brackets when you substitute: b² = (−3)² = 9." },
    { h: "Which method?",
      list: ["'Give your answers to 2 d.p.' → use the formula", "Nice whole-number answers → factorising is quickest", "'In the form a ± √b' → complete the square"] },
    { h: "Problems that make a quadratic",
      p: ["Write an expression for the thing you're told, set up an equation, rearrange to = 0, and solve.", "Throw away any answer that doesn't make sense, like a negative length."],
      eq: ["A rectangle is (x + 3) by x and has area 40: x² + 3x − 40 = 0 → (x + 8)(x − 5) = 0 → x = 5"] }
  ],
  practice: [
    { title: "Solve by factorising", gen() {
      const p = pick([1, 1, 1, 2, 3]);
      let q, s; do { q = rnz(-9, 9); s = rnz(-9, 9); } while (gcd(p, q) !== 1 || (p === 1 && q === s));
      const A = p, B = p * s + q, C = q * s, r1 = fr(-q, p), r2 = n(-s);
      return { type: 'list', q: `Solve **${quad(A, B, C)} = 0**. Give both answers with a comma between them.`, a: [-q / p, -s], keys: [',', '/'], show: `x = ${r1} or x = ${r2}`,
        steps: [`Factorise: (${p === 1 ? '' : p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)})${br(s)} = 0`, `Either ${p === 1 ? '' : p}x ${q < 0 ? '−' : '+'} ${Math.abs(q)} = 0, so x = ${r1}`, `or x ${s < 0 ? '−' : '+'} ${Math.abs(s)} = 0, so x = ${r2}`, `Answer: **x = ${r1} or x = ${r2}**`] };
    } },
    { title: "Use the quadratic formula", gen() {
      const A = pick([1, 1, 2, 3, 4, 5]), B = rnz(-9, 9), C = rnz(-9, 9), disc = B * B - 4 * A * C;
      if (disc <= 0 || Math.sqrt(disc) % 1 === 0) return null;
      const x1 = (-B + Math.sqrt(disc)) / (2 * A), x2 = (-B - Math.sqrt(disc)) / (2 * A);
      return { type: 'list', q: `Solve **${quad(A, B, C)} = 0**. Give your answers to 2 decimal places, with a comma between them.`, a: [r(x1, 2), r(x2, 2)], tol: 0.006, keys: [','], show: `x = ${n(x1, 2)} or x = ${n(x2, 2)}`,
        hint: `Use x = (−b ± √(b² − 4ac)) ÷ 2a with a = ${A}, b = ${n(B)}, c = ${n(C)}.`,
        steps: [`a = ${A}, b = ${n(B)}, c = ${n(C)}`, `b² − 4ac = ${b(B)}² − 4 × ${A} × ${b(C)} = ${disc}`, `x = {(${n(-B)}±√${disc})/${2 * A}}`, `x = **${n(x1, 2)}** or x = **${n(x2, 2)}**`] };
    } },
    { title: "Set up and solve a quadratic", gen() {
      const x = ri(3, 12), a = ri(1, 7), t = ri(1, 2);
      if (t === 1) { const area = x * (x + a);
        return { q: `A rectangle is **x cm** wide and **(x + ${a}) cm** long. Its area is **${area} cm²**. Find x.`, a: x, unit: 'cm',
          steps: [`x(x + ${a}) = ${area}`, `${quad(1, a, -area)} = 0`, `Factorise: (x − ${x})(x + ${x + a}) = 0`, `x = ${x} or x = −${x + a}. A length can't be negative, so **x = ${x}**`] }; }
      const s = x + a;
      return { q: `Two positive numbers differ by ${a}. Their product is ${x * s}. Find the **smaller** number.`, a: x,
        steps: [`Let the smaller be x. Then x(x + ${a}) = ${x * s}`, `${quad(1, a, -x * s)} = 0`, `(x − ${x})(x + ${s}) = 0`, `The number is positive, so **x = ${x}**`] };
    } }
  ],
  cards: [
    { q: "What is the quadratic formula?", a: "x = {(−b±√(b²−4ac))/2a}" },
    { q: "Solve x² − 5x + 6 = 0", a: "(x − 2)(x − 3) = 0, so x = 2 or 3." },
    { q: "Solve x² = 49", a: "x = 7 or x = −7" },
    { q: "Solve x² − 3x = 0", a: "x(x − 3) = 0, so x = 0 or 3." },
    { q: "What does b² − 4ac tell you?", a: "Positive: 2 solutions. Zero: 1 solution. Negative: no real solutions." },
    { q: "Solve 3x² − 12 = 0", a: "x² = 4, so x = ±2." },
    { q: "When must you use the formula?", a: "When it won't factorise – usually when they ask for decimals." }
  ],
  quiz: [
    { q: "Solve x² + 2x − 15 = 0", options: ["x = 3 or −5", "x = −3 or 5", "x = 15 or −1", "x = 2 or −15"], answer: 0, explain: "(x + 5)(x − 3) = 0." },
    { q: "In 3x² − 4x − 2 = 0, what is b² − 4ac?", options: ["40", "−8", "16", "28"], answer: 0, explain: "(−4)² − 4 × 3 × (−2) = 16 + 24 = 40." },
    { q: "Solve 2x² − 7x + 3 = 0", options: ["x = {1/2} or 3", "x = −{1/2} or −3", "x = 2 or 3", "x = 1 or 3"], answer: 0, explain: "(2x − 1)(x − 3) = 0." },
    { q: "How many solutions does x² + 4x + 9 = 0 have?", options: ["None", "One", "Two", "Three"], answer: 0, explain: "b² − 4ac = 16 − 36 = −20, which is negative." },
    { type: "tf", q: "x² = 5x can be solved by dividing both sides by x.", answer: false, explain: "That loses the answer x = 0. Factorise: x(x − 5) = 0." }
  ],
  exam: [
    { q: "Solve 3x² + 5x − 1 = 0. Give your solutions correct to 3 significant figures.", marks: 3,
      points: ["Correct substitution into the formula", "√37 (b² − 4ac = 25 + 12)", "x = 0.180 or x = −1.85"],
      model: "x = {(−5±√(25+12))/6} = {(−5±√37)/6}. x = 0.180 or x = −1.85 (3 s.f.)." },
    { q: "A right-angled triangle has sides x, (x + 7) and hypotenuse (x + 8). Find x.", marks: 4,
      points: ["x² + (x + 7)² = (x + 8)²", "x² + 14x + 49 + x² = x² + 16x + 64", "x² − 2x − 15 = 0", "(x − 5)(x + 3) = 0, x = 5"],
      model: "x² + (x + 7)² = (x + 8)². 2x² + 14x + 49 = x² + 16x + 64, so x² − 2x − 15 = 0. (x − 5)(x + 3) = 0. x must be positive, so x = 5." }
  ],
  words: [
    { w: "quadratic", syl: "quad-rat-ic", def: "An equation with x² as the highest power." },
    { w: "formula", syl: "for-mu-la", def: "A rule. The quadratic formula solves any quadratic." },
    { w: "solution", syl: "so-lu-tion", def: "A value that makes the equation true." },
    { w: "discriminant", syl: "dis-crim-in-ant", def: "b² − 4ac: it tells you how many solutions there are." }
  ]
});

/* ================================================================ 2.7 Linear and quadratic simultaneous equations */
const LAT = { 5: [[1, 2], [2, 1]], 10: [[1, 3], [3, 1]], 13: [[2, 3], [3, 2]], 25: [[3, 4], [4, 3], [0, 5], [5, 0]], 50: [[1, 7], [7, 1], [5, 5]] };
secs.push({
  id: "simquad", code: "2.7", group: "Algebra", icon: "🔀", title: "Linear and quadratic simultaneous equations",
  notes: [
    { h: "The method",
      diagram: "n_simquad", caption: "y = x² and y = x + 2 meet at two points.",
      list: ["Rearrange the **linear** equation to y = … (or x = …)", "**Substitute** it into the quadratic one", "Rearrange to = 0 and solve the quadratic", "Put each x back into the **linear** equation to find y"],
      tip: "You get **two pairs** of answers. Keep them in pairs: x = −1, y = 1 and x = 2, y = 4." },
    { h: "With a circle",
      p: ["x² + y² = r² is a **circle**, centre (0, 0), radius r."],
      eq: ["x² + y² = 25 and y = x + 1", "x² + (x + 1)² = 25", "2x² + 2x − 24 = 0 → x² + x − 12 = 0", "(x + 4)(x − 3) = 0 → x = −4, y = −3 or x = 3, y = 4"],
      tip: "Expand (x + 1)² carefully: x² + 2x + 1, **not** x² + 1." }
  ],
  practice: [
    { title: "Line and parabola", gen() {
      const r1 = rnz(-5, 5), r2 = rnz(-5, 5), m = rnz(-3, 4), d = rnz(-6, 6);
      if (r1 >= r2) return null;
      const B = m - (r1 + r2), C = d + r1 * r2;
      return { type: 'list', q: `Solve **y = ${quad(1, B, C)}** and **y = ${lin(m, d)}**. Give the **x values**, with a comma between them.`, a: [r1, r2], keys: [','], show: `x = ${n(r1)}, y = ${n(m * r1 + d)} and x = ${n(r2)}, y = ${n(m * r2 + d)}`,
        steps: [`Both equal y, so ${quad(1, B, C)} = ${lin(m, d)}`, `Rearrange: ${quad(1, B - m, C - d)} = 0`, `Factorise: ${br(-r1)}${br(-r2)} = 0, so x = ${n(r1)} or x = ${n(r2)}`, `y values from y = ${lin(m, d)}: ${n(m * r1 + d)} and ${n(m * r2 + d)}`, `**x = ${n(r1)}, y = ${n(m * r1 + d)}** and **x = ${n(r2)}, y = ${n(m * r2 + d)}**`] };
    } },
    { title: "Line and circle", gen() {
      const R2 = pick(Object.keys(LAT).map(Number)), pts = [];
      LAT[R2].forEach(([u, v]) => [[u, v], [-u, v], [u, -v], [-u, -v]].forEach(p => { if (!pts.some(q => q[0] === p[0] && q[1] === p[1])) pts.push(p); }));
      const [P1, P2] = shuffle(pts).slice(0, 2);
      if (P1[0] === P2[0]) return null;
      const m = (P2[1] - P1[1]) / (P2[0] - P1[0]), c = P1[1] - m * P1[0];
      if (m % 1 || c % 1 || !m) return null;
      const xs = [P1[0], P2[0]].sort((a, b2) => a - b2), A = 1 + m * m, B = 2 * m * c, C = c * c - R2;
      return { type: 'list', q: `Solve **x² + y² = ${R2}** and **y = ${lin(m, c)}**. Give the **x values**, with a comma between them.`, a: xs, keys: [','], show: `(${n(P1[0])}, ${n(P1[1])}) and (${n(P2[0])}, ${n(P2[1])})`,
        steps: [`Substitute: x² + (${lin(m, c)})² = ${R2}`, `Expand: x² + ${quad(m * m, 2 * m * c, c * c)} = ${R2}`, `${quad(A, B, C)} = 0`, `Solve: x = ${n(xs[0])} or x = ${n(xs[1])}`, `Points: **(${n(P1[0])}, ${n(P1[1])})** and **(${n(P2[0])}, ${n(P2[1])})**`] };
    } }
  ],
  cards: [
    { q: "What is the first step for a linear and a quadratic equation?", a: "Rearrange the linear one to y = … and substitute it into the quadratic." },
    { q: "How many solutions can a line and a curve have?", a: "0, 1 (if the line is a tangent) or 2." },
    { q: "What shape is x² + y² = 36?", a: "A circle, centre (0, 0), radius 6." },
    { q: "Why use the linear equation to find y?", a: "It's simpler, and it pairs each y with the right x." },
    { q: "Expand (x − 3)²", a: "x² − 6x + 9" }
  ],
  quiz: [
    { q: "Solve y = x² and y = 2x. The x values are…", options: ["0 and 2", "2 only", "0 and −2", "1 and 2"], answer: 0, explain: "x² = 2x → x(x − 2) = 0." },
    { q: "x² + y² = 10 and y = 3x. What do you get after substituting?", options: ["10x² = 10", "4x² = 10", "x² + 3x = 10", "10x = 10"], answer: 0, explain: "x² + 9x² = 10x² = 10, so x = ±1." },
    { q: "The radius of the circle x² + y² = 49 is…", options: ["7", "49", "24.5", "14"], answer: 0, explain: "r² = 49, so r = 7." },
    { type: "tf", q: "A line can cross a circle in three places.", answer: false, explain: "At most twice." }
  ],
  exam: [
    { q: "Solve the simultaneous equations x² + y² = 20 and y = x + 2. Show clear algebraic working.", marks: 5,
      points: ["x² + (x + 2)² = 20", "2x² + 4x − 16 = 0", "x² + 2x − 8 = 0 → (x + 4)(x − 2) = 0", "x = 2, y = 4", "x = −4, y = −2"],
      model: "x² + x² + 4x + 4 = 20 → 2x² + 4x − 16 = 0 → x² + 2x − 8 = 0 → (x + 4)(x − 2) = 0. So x = 2, y = 4 or x = −4, y = −2." }
  ],
  words: [
    { w: "linear", syl: "lin-e-ar", def: "Makes a straight line – no x² term." },
    { w: "parabola", syl: "pa-rab-o-la", def: "The U-shaped curve of a quadratic graph." },
    { w: "tangent", syl: "tan-gent", say: "tan-jent", def: "A line that just touches a curve at one point." }
  ]
});

/* ================================================================ 2.8 Inequalities */
secs.push({
  id: "inequal2", code: "2.8", group: "Algebra", icon: "📏", title: "Quadratic inequalities and regions",
  notes: [
    { h: "Quadratic inequalities",
      p: ["Solve the equation first to find the **critical values**. Then sketch the graph to see which part you want."],
      eq: ["x² − x − 6 < 0 → (x − 3)(x + 2) < 0", "Critical values: −2 and 3", "Below the x-axis (< 0) is **between** them: −2 < x < 3", "x² − x − 6 > 0 → x < −2 or x > 3 (the two outside parts)"],
      tip: "< 0 → between the roots (one inequality). > 0 → outside the roots (two separate parts)." },
    { h: "x² < k",
      eq: ["x² < 16 → −4 < x < 4", "x² ≥ 9 → x ≤ −3 or x ≥ 3"],
      tip: "Don't write x < ±4. It is −4 < x < 4." },
    { h: "Regions on a graph",
      diagram: "n_region", caption: "R is the region where x ≥ 1, y ≥ 1 and x + y ≤ 6.",
      p: ["Draw each boundary line. To check which side to use, try a point such as (0, 0).", "Use a **solid** line for ≤ or ≥ and a **dashed** line for < or >."],
      tip: "y > … is **above** the line. y < … is **below** it." }
  ],
  practice: [
    { title: "Solve a quadratic inequality", gen() {
      let a, c; do { a = rnz(-7, 6); c = rnz(-6, 8); } while (a >= c);
      const sym = pick(['<', '≤', '>', '≥']), inside = sym === '<' || sym === '≤', st = sym === '<' || sym === '>' ? '<' : '≤', bg = st === '<' ? '>' : '≥';
      const opts = [`${n(a)} ${st} x ${st} ${n(c)}`, `x ${st} ${n(a)} or x ${bg} ${n(c)}`, `${n(-c)} ${st} x ${st} ${n(-a)}`, `x ${st} ${n(-c)} or x ${bg} ${n(-a)}`];
      if (a === -c) return null;
      const ans = inside ? 0 : 1, e = quad(1, -(a + c), a * c);
      return { type: 'choice', q: `Solve **${e} ${sym} 0**`, options: opts, a: ans,
        steps: [`Factorise: ${br(-a)}${br(-c)} ${sym} 0`, `Critical values: x = ${n(a)} and x = ${n(c)}`, `The graph is a U shape. It is ${inside ? 'below' : 'above'} the x-axis ${inside ? 'between' : 'outside'} the critical values.`, `Answer: **${opts[ans]}**`] };
    } },
    { title: "List the integers", gen() {
      if (Math.random() < 0.5) {
        let a, c; do { a = rnz(-5, 4); c = rnz(-3, 7); } while (c - a < 2 || c - a > 7);
        const ans = []; for (let k = a + 1; k < c; k++) ans.push(k);
        return { type: 'list', q: `List the integers n such that **${quad(1, -(a + c), a * c, 'n')} < 0**. Put commas between them.`, a: ans, keys: [','],
          steps: [`Factorise: (n ${-a < 0 ? '−' : '+'} ${Math.abs(a)})(n ${-c < 0 ? '−' : '+'} ${Math.abs(c)}) < 0`, `Critical values ${n(a)} and ${n(c)}. Less than 0 means between them: ${n(a)} < n < ${n(c)}`, `Integers: **${ans.map(v => n(v)).join(', ')}**`] };
      }
      const m = ri(2, 4), c = rnz(-5, 5), lo = ri(-8, 2), hi = lo + ri(5, 12), le = pick(['<', '≤']), re = pick(['<', '≤']);
      const ans = []; for (let k = -30; k <= 30; k++) { const v = m * k + c; if ((le === '<' ? v > lo : v >= lo) && (re === '<' ? v < hi : v <= hi)) ans.push(k); }
      if (!ans.length || ans.length > 7) return null;
      return { type: 'list', q: `List the integers n such that **${n(lo)} ${le} ${lin(m, c, 'n')} ${re} ${n(hi)}**. Put commas between them.`, a: ans, keys: [','],
        steps: [`${c < 0 ? 'Add ' + Math.abs(c) : 'Subtract ' + c} all through: ${n(lo - c)} ${le} ${m}n ${re} ${n(hi - c)}`, `Divide by ${m}: ${n(r((lo - c) / m, 3))} ${le} n ${re} ${n(r((hi - c) / m, 3))}`, `Integers: **${ans.map(v => n(v)).join(', ')}**`] };
    } },
    { title: "Describe a shaded region", gen() {
      const a = ri(0, 2), bb = ri(0, 2), m = pick([-1, -1, -2]), c = ri(5, 8);
      const top = m * a + c, xr = (bb - c) / m;
      if (top - bb < 2 || xr - a < 2 || xr > 7.5) return null;
      const L = m === -1 ? `x + y ≤ ${c}` : `y ≤ ${c} − 2x`, Lw = m === -1 ? `x + y ≥ ${c}` : `y ≥ ${c} − 2x`;
      const right = `x ≥ ${a}, y ≥ ${bb}, ${L}`, opts = [right, `x ≤ ${a}, y ≥ ${bb}, ${L}`, `x ≥ ${a}, y ≤ ${bb}, ${L}`, `x ≥ ${a}, y ≥ ${bb}, ${Lw}`];
      return { type: 'choice', q: 'Which inequalities describe the shaded region?', options: opts, a: 0,
        svg: D.grid({ x: [-1, 8], y: [-1, 9], lines: [{ x: a }, { y: bb }, { m, c }], shapes: [{ pts: [[a, bb], [a, top], [xr, bb]] }], aria: 'A shaded triangle bounded by three lines' }),
        steps: [`The region is to the right of x = ${a}: x ≥ ${a}`, `It is above y = ${bb}: y ≥ ${bb}`, `It is below the sloping line: ${L}`, `Answer: **${right}**`] };
    } }
  ],
  cards: [
    { q: "Solve x² < 25", a: "−5 < x < 5" },
    { q: "Solve x² > 9", a: "x < −3 or x > 3" },
    { q: "(x − 1)(x − 4) < 0. Between or outside the roots?", a: "Between: 1 < x < 4" },
    { q: "Solid or dashed line for y < 2x?", a: "Dashed – the line itself isn't included." },
    { q: "Is y > 3 above or below the line y = 3?", a: "Above." },
    { q: "What are critical values?", a: "Where the quadratic equals 0 – the ends of the solution." }
  ],
  quiz: [
    { q: "Solve x² − 4x < 0", options: ["0 < x < 4", "x < 0 or x > 4", "x < 4", "−4 < x < 0"], answer: 0, explain: "x(x − 4) < 0. Between the roots 0 and 4." },
    { q: "Solve (x + 2)(x − 5) ≥ 0", options: ["x ≤ −2 or x ≥ 5", "−2 ≤ x ≤ 5", "x ≥ 5", "x ≤ −5 or x ≥ 2"], answer: 0, explain: "Greater than 0 is outside the roots −2 and 5." },
    { q: "Which integers satisfy n² < 10?", options: ["−3, −2, −1, 0, 1, 2, 3", "1, 2, 3", "0, 1, 2, 3", "−3, 3"], answer: 0, explain: "√10 ≈ 3.16, so −3.16 < n < 3.16." },
    { type: "tf", q: "The point (1, 1) is in the region y > 2x.", answer: false, explain: "2 × 1 = 2, and 1 is not greater than 2." }
  ],
  exam: [
    { q: "Solve 2x² − 7x − 15 > 0", marks: 3,
      points: ["Factorises: (2x + 3)(x − 5)", "Critical values −1.5 and 5", "x < −1.5 or x > 5"],
      model: "(2x + 3)(x − 5) > 0. Critical values x = −1.5 and x = 5. The U-shaped graph is above the axis outside these: x < −1.5 or x > 5." },
    { q: "On a grid, show the region that satisfies y ≥ 2, x + y ≤ 7 and y ≤ 2x. Label it R.", marks: 3,
      points: ["Draws y = 2 and x + y = 7 correctly", "Draws y = 2x correctly", "Correct region labelled R"],
      model: "Draw the three lines. R is above y = 2, below x + y = 7 and below/right of y = 2x: the triangle with corners (1, 2), (5, 2) and ({7/3}, {14/3})." }
  ],
  words: [
    { w: "inequality", syl: "in-e-qual-i-ty", def: "A statement using <, >, ≤ or ≥." },
    { w: "critical", syl: "crit-i-cal", def: "Critical values are where the expression equals 0." },
    { w: "region", syl: "re-gion", say: "ree-jun", def: "An area on a graph." },
    { w: "integer", syl: "in-te-ger", say: "in-te-jer", def: "A whole number, including negatives and zero." }
  ]
});

})(window.SUBJECT.parts[1].sections);
