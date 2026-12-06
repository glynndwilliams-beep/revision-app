/* Maths – Year 9 (KS3) Algebra topics, plus speed and other measures. Format: see ks3-1.js */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, r, n, b, fr, term, lin } = MX;
  const D = window.SUBJECT.diagrams;
  const SUPS = { '2': '²', '3': '³' };

  /* note diagrams */
  D.n_lines = () => D.grid({ x: [-4, 4], y: [-4, 6], lines: [{ m: 2, c: 1, label: 'y = 2x + 1' }, { m: -1, c: 3, label: 'y = −x + 3', color: 'var(--d3)' }], points: [{ x: 0, y: 1 }, { x: 0, y: 3 }], aria: 'The lines y = 2x + 1 and y = −x + 3' });
  D.n_gradient = () => D.grid({ x: [-1, 5], y: [-1, 7], lines: [{ m: 1.5, c: 0.5 }], points: [{ x: 1, y: 2, label: '(1, 2)' }, { x: 3, y: 5, label: '(3, 5)' }], aria: 'A line through (1, 2) and (3, 5): up 3, across 2' });
  D.n_dt = () => D.graph({ xmax: 4, ymax: 40, xstep: 1, ystep: 10, xlab: 'Time (hours)', ylab: 'Distance from home (km)', pts: [[0, 0], [1, 30], [2, 30], [4, 0]], labels: [[0.35, 22, 'A'], [1.5, 34, 'B'], [3.2, 18, 'C']], aria: 'Distance–time graph: 30 km in 1 hour, a 1-hour stop, then 2 hours home' });
  D.n_numline = () => D.numline({ from: -3, to: 5, marks: [{ v: -1, closed: false }, { v: 3, closed: true }], shade: [-1, 3] });

/* ================================================================ 8 Expressions */
secs.push({
  id: "expressions", group: "Algebra", icon: "🔤", title: "Algebraic expressions",
  notes: [
    { h: "The language of algebra",
      list: ["A **term** is a number, a letter, or numbers and letters multiplied: 5, x, 3ab", "An **expression** is terms added or subtracted: 3x + 2y − 7 (no = sign)",
             "An **equation** has an = sign and can be solved: 3x + 2 = 11", "A **formula** links quantities: A = lw"],
      tip: "3x means 3 × x. ab means a × b. x² means x × x." },
    { h: "Simplifying: collecting like terms",
      p: ["**Like terms** have exactly the same letters. You can add and subtract them."],
      eq: ["4a + 3b − a + 5b = 3a + 8b", "x² + 3x + 2x² − x = 3x² + 2x"],
      tip: "The sign belongs to the term after it. Circle each term with its sign before you collect." },
    { h: "Substitution",
      p: ["**Substitute** means swap the letters for numbers, then use BIDMAS."],
      eq: ["If a = 3 and b = −2, then 4a − b² = 4 × 3 − (−2)² = 12 − 4 = 8"],
      tip: "Put negative numbers in brackets when you substitute them." },
    { h: "Expanding brackets",
      p: ["Multiply **everything inside** the bracket by the term outside."],
      eq: ["3(2x − 5) = 6x − 15", "x(x + 4) = x² + 4x", "−2(x − 3) = −2x + 6"],
      p2: ["Two brackets: multiply **every** term in the first by **every** term in the second. A grid helps:"],
      table: { head: ["×", "x", "+ 3"], rows: [["x", "x²", "+ 3x"], ["+ 2", "+ 2x", "+ 6"]] },
      tip: "(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6" },
    { h: "Factorising",
      p: ["**Factorising** is the opposite of expanding. Take out the **highest common factor** and put it outside a bracket."],
      eq: ["6x + 9 = 3(2x + 3)", "x² − 5x = x(x − 5)", "8a² + 12a = 4a(2a + 3)"],
      tip: "Check by expanding your answer – you should get back to the start." }
  ],
  practice: [
    { title: "Collect like terms", gen() {
      const [u, v] = pick([['a', 'b'], ['x', 'y'], ['p', 'q'], ['m', 'n']]);
      let c; do { c = [rnz(-5, 9), rnz(-5, 9), rnz(-5, 9), rnz(-5, 9)]; } while (!(c[0] + c[2]) || !(c[1] + c[3]) || c[0] < 0);
      const order = [[c[0], u], [c[1], v], [c[2], u], [c[3], v]];
      const tail = shuffle(order.slice(1)), expr = term(order[0][0], order[0][1], true) + tail.map(t => term(t[0], t[1])).join('');
      const A = c[0] + c[2], B = c[1] + c[3], ans = term(A, u, true) + term(B, v, A === 0);
      return { type: 'expr', q: `Simplify **${expr}**`, a: ans, vars: [u, v], simplest: true, keys: [u, v, '+'], show: ans,
        steps: [`Collect the ${u} terms: ${[c[0], c[2]].map(v => n(v)).join(' and ')} → ${n(c[0])} ${c[2] < 0 ? '−' : '+'} ${Math.abs(c[2])} = ${n(A)}`, `Collect the ${v} terms: ${[c[1], c[3]].map(v => n(v)).join(' and ')} → ${n(c[1])} ${c[3] < 0 ? '−' : '+'} ${Math.abs(c[3])} = ${n(B)}`, `Answer: **${ans}**`] };
    } },
    { title: "Substitute numbers", gen() {
      const a = rnz(-5, 9), c = rnz(-5, 9), k = ri(2, 6), t = ri(1, 5);
      const forms = [
        [`${k}a + ${k + 1}b`, k * a + (k + 1) * c, `${k} × ${b(a)} + ${k + 1} × ${b(c)} = ${n(k * a)} + ${b((k + 1) * c)}`],
        [`a² − b`, a * a - c, `${b(a)}² − ${b(c)} = ${a * a} − ${b(c)}`],
        [`${k}(a − b)`, k * (a - c), `${k} × (${n(a)} − ${b(c)}) = ${k} × ${b(a - c)}`],
        [`ab + ${k}`, a * c + k, `${b(a)} × ${b(c)} + ${k} = ${n(a * c)} + ${k}`],
        [`${k}a² `, k * a * a, `${k} × ${b(a)}² = ${k} × ${a * a}`]
      ];
      const [e, v, work] = forms[t - 1];
      return { q: `Find the value of **${e.trim()}** when **a = ${n(a)}** and **b = ${n(c)}**.`, a: v,
        steps: ['Swap each letter for its number. Put negative numbers in brackets.', work, `= **${n(v)}**`] };
    } },
    { title: "Expand single brackets", gen() {
      if (Math.random() < 0.25) {
        const c = rnz(-9, 9), ans = 'x²' + term(c, 'x');
        return { type: 'expr', q: `Expand **x(x ${c < 0 ? '−' : '+'} ${Math.abs(c)})**`, a: ans, simplest: true, keys: ['x', '²', '+'], show: ans,
          steps: [`x × x = x²`, `x × ${b(c)} = ${n(c)}x`, `Answer: **${ans}**`] };
      }
      const k = rnz(-6, 9) || 2, a = ri(1, 5), c = rnz(-9, 9), K = k === 1 ? 3 : k === -1 ? -2 : k, ans = lin(K * a, K * c);
      return { type: 'expr', q: `Expand **${n(K)}(${lin(a, c)})**`, a: ans, simplest: true, keys: ['x', '+'], show: ans,
        steps: [`Multiply each term inside by ${n(K)}.`, `${n(K)} × ${a === 1 ? '' : a}x = ${n(K * a)}x`, `${n(K)} × ${b(c)} = ${n(K * c)}`, `Answer: **${ans}**`] };
    } },
    { title: "Expand two brackets", gen() {
      let p, q; do { p = rnz(-7, 9); q = rnz(-7, 9); } while (p + q === 0);
      const ans = 'x²' + term(p + q, 'x') + term(p * q, '');
      const br = v => `(x ${v < 0 ? '−' : '+'} ${Math.abs(v)})`;
      return { type: 'expr', q: `Expand and simplify **${br(p)}${br(q)}**`, a: ans, simplest: true, keys: ['x', '²', '+'], show: ans,
        steps: ['Multiply every term in the first bracket by every term in the second.', `x × x = x², x × ${b(q)} = ${n(q)}x, ${b(p)} × x = ${n(p)}x, ${b(p)} × ${b(q)} = ${n(p * q)}`, `Collect the x terms: ${n(q)}x + ${b(p)}x = ${n(p + q)}x`, `Answer: **${ans}**`] };
    } },
    { title: "Factorise", gen() {
      if (Math.random() < 0.3) {
        const c = rnz(-9, 9), e = 'x²' + term(c, 'x'), ans = `x(x ${c < 0 ? '−' : '+'} ${Math.abs(c)})`;
        return { type: 'factor', q: `Factorise **${e}**`, a: ans, factor: 'x', keys: ['x', '²', '+', '(', ')'], show: ans,
          steps: ['Both terms contain x, so x is a common factor.', `x² ÷ x = x and ${n(c)}x ÷ x = ${n(c)}`, `Answer: **${ans}** (check: expand it back)`] };
      }
      let a, c; do { a = ri(1, 6); c = rnz(-9, 9); } while (gcd(a, c) !== 1);
      const k = ri(2, 9), e = lin(k * a, k * c), ans = `${k}(${lin(a, c)})`;
      return { type: 'factor', q: `Factorise fully **${e}**`, a: ans, factor: String(k), keys: ['x', '+', '(', ')'], show: ans,
        steps: [`The highest common factor of ${k * a} and ${Math.abs(k * c)} is ${k}.`, `${k * a}x ÷ ${k} = ${a === 1 ? '' : a}x and ${n(k * c)} ÷ ${k} = ${n(c)}`, `Answer: **${ans}**`] };
    } }
  ],
  cards: [
    { q: "What is a term?", a: "A number, a letter, or numbers and letters multiplied together, like 5x or 3ab." },
    { q: "What is the difference between an expression and an equation?", a: "An equation has an = sign and can be solved. An expression doesn't." },
    { q: "What are like terms?", a: "Terms with exactly the same letters (and powers), like 3x and −5x." },
    { q: "Simplify 5x + 2y − 3x + y", a: "2x + 3y" },
    { q: "Expand 4(3x − 2)", a: "12x − 8" },
    { q: "Expand (x + 4)(x + 1)", a: "x² + 5x + 4" },
    { q: "Factorise 10x + 15", a: "5(2x + 3)" },
    { q: "Factorise x² + 7x", a: "x(x + 7)" },
    { q: "Work out 3a² when a = −2.", a: "12. (−2)² = 4, then 3 × 4 = 12." },
    { q: "What does 'substitute' mean?", a: "Swap the letters for numbers." }
  ],
  quiz: [
    { q: "Simplify 7a − 2b + 3a − 4b", options: ["10a − 6b", "4a − 6b", "10a + 2b", "4ab"], answer: 0, explain: "a terms: 7a + 3a = 10a. b terms: −2b − 4b = −6b." },
    { q: "Simplify 3x × 4y", options: ["12xy", "7xy", "12x + y", "34xy"], answer: 0, explain: "Multiply the numbers (3 × 4 = 12) and put the letters together." },
    { q: "Expand 5(2x − 3)", options: ["10x − 15", "10x − 3", "7x − 15", "10x + 15"], answer: 0, explain: "5 × 2x = 10x and 5 × (−3) = −15." },
    { q: "Expand and simplify (x + 5)(x − 2)", options: ["x² + 3x − 10", "x² − 3x − 10", "x² + 3x + 10", "x² − 10"], answer: 0, explain: "x² − 2x + 5x − 10 = x² + 3x − 10." },
    { q: "Factorise fully 12x − 18", options: ["6(2x − 3)", "3(4x − 6)", "2(6x − 9)", "6(2x − 18)"], answer: 0, explain: "The HCF of 12 and 18 is 6. The others are not fully factorised." },
    { q: "Find the value of 2a + b² when a = 4 and b = −3.", options: ["17", "−1", "2", "14"], answer: 0, explain: "2 × 4 = 8 and (−3)² = 9. 8 + 9 = 17." },
    { type: "tf", q: "2x + 3y can be simplified to 5xy.", answer: false, explain: "2x and 3y are not like terms, so they can't be collected." },
    { type: "match", q: "Match each word to an example.", pairs: [["Term", "4x"], ["Expression", "4x + 3"], ["Equation", "4x + 3 = 11"], ["Formula", "A = lw"]], explain: "An equation can be solved; a formula links quantities; an expression has no = sign." }
  ],
  exam: [
    { q: "(a) Simplify 4p + 7q − p − 9q (b) Expand 3(4m − 5) (c) Factorise y² + 6y", marks: 4,
      points: ["(a) 3p − 2q (1 mark for each term)", "(a) both terms correct", "(b) 12m − 15", "(c) y(y + 6)"],
      model: "(a) 3p − 2q. (b) 12m − 15. (c) y(y + 6)." },
    { q: "Expand and simplify (x + 6)(x − 4)", marks: 2,
      points: ["Three of the four terms correct: x², −4x, +6x, −24", "x² + 2x − 24"],
      model: "x × x = x², x × −4 = −4x, 6 × x = 6x, 6 × −4 = −24. Collecting: x² + 2x − 24." },
    { q: "Show that 5(2x + 3) − 2(3x − 1) simplifies to 4x + 17.", marks: 2,
      points: ["Expands both brackets: 10x + 15 − 6x + 2", "Collects to 4x + 17"],
      model: "5(2x + 3) = 10x + 15 and −2(3x − 1) = −6x + 2. So 10x + 15 − 6x + 2 = 4x + 17." }
  ],
  words: [
    { w: "algebra", syl: "al-ge-bra", def: "Maths that uses letters to stand for numbers." },
    { w: "expression", syl: "ex-pres-sion", def: "Terms added or subtracted, with no = sign, like 3x + 5." },
    { w: "simplify", syl: "sim-pli-fy", def: "Make shorter, by collecting like terms." },
    { w: "substitute", syl: "sub-sti-tute", def: "Swap letters for numbers." },
    { w: "expand", syl: "ex-pand", def: "Multiply out the brackets." },
    { w: "factorise", syl: "fac-tor-ise", def: "Put into brackets by taking out a common factor." }
  ]
});

/* ================================================================ 9 Equations */
const sgnTerm = (v) => v < 0 ? `− ${Math.abs(v)}` : `+ ${v}`;
secs.push({
  id: "equations", group: "Algebra", icon: "🟰", title: "Solving equations",
  notes: [
    { h: "Balancing",
      p: ["An equation is like a balance. Whatever you do to one side, do the **same to the other side** to keep it balanced.",
          "Undo the operations in reverse order. The **inverse** of + is −, and the inverse of × is ÷."],
      eq: ["3x + 5 = 20", "− 5 both sides: 3x = 15", "÷ 3 both sides: x = 5"],
      tip: "Check by substituting: 3 × 5 + 5 = 20 ✓" },
    { h: "Unknowns on both sides",
      p: ["Get all the x terms on one side first. Take away the **smaller** x term from both sides."],
      eq: ["5x − 3 = 2x + 12", "− 2x: 3x − 3 = 12", "+ 3: 3x = 15", "÷ 3: x = 5"] },
    { h: "Brackets and fractions",
      eq: ["4(x − 2) = 28 → 4x − 8 = 28 → 4x = 36 → x = 9", "{x/3} + 4 = 10 → {x/3} = 6 → x = 18"],
      tip: "With brackets you can also divide first: 4(x − 2) = 28 → x − 2 = 7 → x = 9." },
    { h: "Forming equations",
      p: ["Turn words into an equation, then solve it. 'I think of a number' → call it x."],
      eq: ["I think of a number, double it and add 7. I get 31.", "2x + 7 = 31 → 2x = 24 → x = 12"],
      tip: "Shapes: the angles in a triangle add to 180°, so (x + 20) + 2x + 70 = 180 gives 3x + 90 = 180, so x = 30." }
  ],
  practice: [
    { title: "Two-step equations", gen() {
      const a = ri(2, 9), x = rnz(-6, 12), c0 = rnz(-15, 15), c = a * x + c0;
      return { q: `Solve **${a}x ${sgnTerm(c0)} = ${n(c)}**`, a: x, show: 'x = ' + n(x),
        steps: [`${c0 > 0 ? 'Subtract ' + c0 : 'Add ' + -c0} on both sides: ${a}x = ${n(c - c0)}`, `Divide both sides by ${a}: x = **${n(x)}**`, `Check: ${a} × ${b(x)} ${sgnTerm(c0)} = ${n(c)} ✓`] };
    } },
    { title: "Unknowns on both sides", gen() {
      let a, c, x, p, q; do { a = ri(3, 9); c = ri(1, a - 1); x = rnz(-5, 10); p = rnz(-12, 12); q = (a - c) * x + p; } while (q === p || !q);
      return { q: `Solve **${a}x ${sgnTerm(p)} = ${c === 1 ? '' : c}x ${sgnTerm(q)}**`, a: x, show: 'x = ' + n(x),
        steps: [`Subtract ${c === 1 ? '' : c}x from both sides: ${a - c === 1 ? '' : a - c}x ${sgnTerm(p)} = ${n(q)}`, `${p > 0 ? 'Subtract ' + p : 'Add ' + -p} on both sides: ${a - c === 1 ? '' : a - c}x = ${n(q - p)}`, a - c === 1 ? `So x = **${n(x)}**` : `Divide by ${a - c}: x = **${n(x)}**`] };
    } },
    { title: "Equations with brackets", gen() {
      const k = ri(2, 8), x = rnz(-5, 12), p = rnz(-9, 9), rr = k * (x + p);
      return { q: `Solve **${k}(x ${sgnTerm(p)}) = ${n(rr)}**`, a: x, show: 'x = ' + n(x),
        steps: [`Divide both sides by ${k}: x ${sgnTerm(p)} = ${n(x + p)}`, `${p > 0 ? 'Subtract ' + p : 'Add ' + -p}: x = **${n(x)}**`, `(Or expand first: ${k}x ${sgnTerm(k * p)} = ${n(rr)}.)`] };
    } },
    { title: "Equations with fractions", gen() {
      const a = ri(2, 6), t = rnz(-5, 9), x = a * t, c0 = rnz(-9, 9), c = t + c0;
      return { q: `Solve **{x/${a}} ${sgnTerm(c0)} = ${n(c)}**`, a: x, show: 'x = ' + n(x),
        steps: [`${c0 > 0 ? 'Subtract ' + c0 : 'Add ' + -c0} on both sides: {x/${a}} = ${n(t)}`, `Multiply both sides by ${a}: x = **${n(x)}**`] };
    } },
    { title: "Think of a number", gen() {
      const x = ri(2, 20), k = ri(2, 6), m = ri(1, 15), add = Math.random() < 0.5, res = k * x + (add ? m : -m);
      const word = { 2: 'double it', 3: 'multiply it by 3', 4: 'multiply it by 4', 5: 'multiply it by 5', 6: 'multiply it by 6' }[k];
      return { q: `I think of a number. I ${word}, then ${add ? 'add' : 'subtract'} ${m}. The answer is ${res}. What was my number?`, a: x,
        steps: [`Write an equation: ${k}x ${add ? '+' : '−'} ${m} = ${res}`, `${add ? 'Subtract' : 'Add'} ${m}: ${k}x = ${res + (add ? -m : m)}`, `Divide by ${k}: x = **${x}**`] };
    } },
    { title: "Angles equations", gen() {
      let p, q, x, c1, c2; do { p = ri(1, 4); q = ri(1, 4); c1 = ri(0, 40); c2 = ri(0, 40); x = (180 - c1 - c2) / (p + q); } while (x % 1 || x <= 10);
      const A = `${p === 1 ? '' : p}x${c1 ? ' + ' + c1 : ''}`, B = `${q === 1 ? '' : q}x${c2 ? ' + ' + c2 : ''}`;
      return { q: `Two angles on a straight line are **${A}°** and **${B}°**. Find x.`, a: x, show: 'x = ' + x,
        svg: D.rays({ straight: true, dirs: [0, p * x + c1, 180], labels: [A + '°', B + '°'] }),
        steps: ['Angles on a straight line add up to 180°.', `${A} + ${B} = 180`, `${p + q}x + ${c1 + c2} = 180`, `${p + q}x = ${180 - c1 - c2}`, `x = **${x}**`] };
    } }
  ],
  cards: [
    { q: "What is the golden rule for solving equations?", a: "Do the same thing to both sides." },
    { q: "What is the inverse of × 4?", a: "÷ 4" },
    { q: "Solve 2x + 9 = 25", a: "x = 8" },
    { q: "Solve 6x − 4 = 2x + 16", a: "x = 5 (4x = 20)" },
    { q: "Solve 3(x + 2) = 21", a: "x = 5" },
    { q: "Solve {x/4} = 7", a: "x = 28" },
    { q: "How do you check your answer?", a: "Substitute it back into the equation and see if both sides match." },
    { q: "With x on both sides, which x term do you remove?", a: "The smaller one, so you are left with a positive number of x's." }
  ],
  quiz: [
    { q: "Solve 5x − 7 = 18", options: ["x = 5", "x = 2.2", "x = 25", "x = 11"], answer: 0, explain: "Add 7: 5x = 25. Divide by 5: x = 5." },
    { q: "Solve 4x + 3 = x + 15", options: ["x = 4", "x = 3.6", "x = 6", "x = 12"], answer: 0, explain: "Subtract x: 3x + 3 = 15. Subtract 3: 3x = 12, so x = 4." },
    { q: "Solve 2(x − 6) = 10", options: ["x = 11", "x = 2", "x = 8", "x = 16"], answer: 0, explain: "Divide by 2: x − 6 = 5, so x = 11." },
    { q: "Solve {x/5} + 2 = 6", options: ["x = 20", "x = 40", "x = 0.8", "x = 4"], answer: 0, explain: "Subtract 2: {x/5} = 4. Multiply by 5: x = 20." },
    { q: "Solve 3x + 10 = 4", options: ["x = −2", "x = 2", "x = −6", "x = 4.7"], answer: 0, explain: "Subtract 10: 3x = −6, so x = −2." },
    { q: "I think of a number, multiply it by 3 and subtract 4. The answer is 20. What is my number?", options: ["8", "5.3", "16", "72"], answer: 0, explain: "3x − 4 = 20, so 3x = 24 and x = 8." },
    { type: "tf", q: "x = 3 is the solution of 7x − 1 = 22", answer: false, explain: "7 × 3 − 1 = 20, not 22. The solution is x = {23/7}." },
    { q: "The angles of a triangle are x, 2x and 3x. What is x?", options: ["30°", "60°", "36°", "20°"], answer: 0, explain: "x + 2x + 3x = 180, so 6x = 180 and x = 30°." }
  ],
  exam: [
    { q: "Solve (a) 7y + 4 = 32 (b) 5(w − 3) = 2w + 6", marks: 4,
      points: ["(a) 7y = 28", "(a) y = 4", "(b) 5w − 15 = 2w + 6", "(b) w = 7"],
      model: "(a) 7y = 28, so y = 4. (b) Expand: 5w − 15 = 2w + 6. Subtract 2w: 3w − 15 = 6. Add 15: 3w = 21, so w = 7." },
    { q: "The perimeter of a rectangle is 46 cm. Its length is (2x + 5) cm and its width is (x − 1) cm. Find x.", marks: 3,
      points: ["2(2x + 5) + 2(x − 1) = 46, or equivalent", "6x + 8 = 46", "x = {19/3} or 6.33 (accept 6.3)"],
      model: "Perimeter = 2(2x + 5) + 2(x − 1) = 4x + 10 + 2x − 2 = 6x + 8. So 6x + 8 = 46, 6x = 38 and x = {19/3} ≈ 6.33." },
    { q: "Solve {3x − 2/4} = 7", marks: 3, say: "Solve: 3x minus 2, all over 4, equals 7.",
      points: ["Multiplies both sides by 4: 3x − 2 = 28", "3x = 30", "x = 10"],
      model: "Multiply both sides by 4: 3x − 2 = 28. Add 2: 3x = 30. Divide by 3: x = 10." }
  ],
  words: [
    { w: "equation", syl: "e-qua-tion", def: "A statement with an = sign, which you can solve.", tip: "equa + tion. Equal sides!" },
    { w: "solve", syl: "solve", def: "Find the value of the letter that makes the equation true." },
    { w: "inverse", syl: "in-verse", def: "The opposite operation. The inverse of + is −." },
    { w: "unknown", syl: "un-known", def: "The letter you are trying to find.", tip: "The k is silent: un + known." },
    { w: "solution", syl: "so-lu-tion", def: "The answer to an equation." }
  ]
});

/* ================================================================ 10 Formulae and inequalities */
const REARR = [
  ["Make **t** the subject of **v = u + at**", ["t = {v−u/a}", "t = v − u − a", "t = {v+u/a}", "t = a(v − u)"], ["Subtract u from both sides: v − u = at", "Divide both sides by a: t = {v−u/a}"]],
  ["Make **x** the subject of **y = 3x − 5**", ["x = {y+5/3}", "x = {y−5/3}", "x = 3y + 5", "x = {y/3} − 5"], ["Add 5 to both sides: y + 5 = 3x", "Divide by 3: x = {y+5/3}"]],
  ["Make **r** the subject of **C = 2πr**", ["r = {C/2π}", "r = C − 2π", "r = 2πC", "r = {2π/C}"], ["C = 2πr means 2π × r", "Divide both sides by 2π: r = {C/2π}"]],
  ["Make **b** the subject of **P = 2a + 2b**", ["b = {P−2a/2}", "b = P − 2a − 2", "b = {P/2} − 2a", "b = 2P − 2a"], ["Subtract 2a: P − 2a = 2b", "Divide by 2: b = {P−2a/2}"]],
  ["Make **h** the subject of **A = {bh/2}**", ["h = {2A/b}", "h = {A/2b}", "h = 2A − b", "h = {Ab/2}"], ["Multiply both sides by 2: 2A = bh", "Divide by b: h = {2A/b}"]],
  ["Make **m** the subject of **y = mx + c**", ["m = {y−c/x}", "m = y − c − x", "m = {y/x} + c", "m = x(y − c)"], ["Subtract c: y − c = mx", "Divide by x: m = {y−c/x}"]],
  ["Make **x** the subject of **y = {x/4} + 2**", ["x = 4(y − 2)", "x = 4y − 2", "x = {y−2/4}", "x = 4y + 8"], ["Subtract 2: y − 2 = {x/4}", "Multiply by 4: x = 4(y − 2)"]],
  ["Make **a** the subject of **F = ma**", ["a = {F/m}", "a = F − m", "a = Fm", "a = {m/F}"], ["Divide both sides by m: a = {F/m}"]]
];
secs.push({
  id: "formulae", group: "Algebra", icon: "🧾", title: "Formulae and inequalities",
  notes: [
    { h: "Using formulae",
      p: ["A **formula** is a rule linking quantities. Substitute the numbers you know, then work out the one you want."],
      eq: ["v = u + at. When u = 4, a = 3, t = 5: v = 4 + 3 × 5 = 19"],
      tip: "Write the formula out first, then the numbers underneath. It's much easier to spot mistakes." },
    { h: "Changing the subject",
      p: ["The **subject** is the letter on its own, e.g. v in v = u + at. To change the subject, use inverse operations – just like solving an equation."],
      eq: ["Make t the subject of v = u + at", "− u: v − u = at", "÷ a: t = {v−u/a}"] },
    { h: "Inequalities",
      table: { head: ["Symbol", "Means", "Number line circle"], rows: [["<", "less than", "open ○"], [">", "greater than", "open ○"], ["≤", "less than or equal to", "filled ●"], ["≥", "greater than or equal to", "filled ●"]] },
      diagram: "n_numline", caption: "−1 < x ≤ 3: open circle at −1 (not included), filled circle at 3 (included).",
      tip: "Integers that fit −1 < x ≤ 3 are 0, 1, 2 and 3." },
    { h: "Solving inequalities",
      p: ["Solve them just like equations, but keep the inequality sign instead of =."],
      eq: ["4x − 3 > 17 → 4x > 20 → x > 5"],
      tip: "If you multiply or divide both sides by a **negative** number, flip the sign: −2x < 6 gives x > −3." }
  ],
  practice: [
    { title: "Substitute into a formula", gen() {
      const t = ri(1, 5);
      if (t === 1) { const u = ri(0, 20), a = ri(2, 10), tt = ri(2, 10); return { q: `**v = u + at**. Find v when u = ${u}, a = ${a} and t = ${tt}.`, a: u + a * tt, steps: [`v = ${u} + ${a} × ${tt}`, `Multiply first: ${a} × ${tt} = ${a * tt}`, `v = ${u} + ${a * tt} = **${u + a * tt}**`] }; }
      if (t === 2) { const bb = ri(2, 12) * 2, h = ri(3, 15); return { q: `**A = {bh/2}**. Find A when b = ${bb} and h = ${h}.`, a: bb * h / 2, steps: [`A = {${bb} × ${h}/2}`, `${bb} × ${h} = ${bb * h}`, `${bb * h} ÷ 2 = **${bb * h / 2}**`] }; }
      if (t === 3) { const C = pick([-10, 0, 5, 10, 15, 20, 25, 30, 35, 40, 100]), F = 1.8 * C + 32; return { q: `To change °C to °F: **F = 1.8C + 32**. Find F when C = ${n(C)}.`, a: r(F, 6), steps: [`F = 1.8 × ${b(C)} + 32`, `1.8 × ${b(C)} = ${n(1.8 * C)}`, `F = ${n(1.8 * C)} + 32 = **${n(F)}**`] }; }
      if (t === 4) { const l = ri(3, 20), w = ri(2, 15); return { q: `**P = 2(l + w)**. Find P when l = ${l} and w = ${w}.`, a: 2 * (l + w), steps: [`Brackets first: ${l} + ${w} = ${l + w}`, `P = 2 × ${l + w} = **${2 * (l + w)}**`] }; }
      const m = ri(2, 10), v = ri(2, 8); return { q: `**E = {1/2}mv²**. Find E when m = ${m} and v = ${v}.`, a: m * v * v / 2, steps: [`Indices first: v² = ${v}² = ${v * v}`, `E = 0.5 × ${m} × ${v * v}`, `E = **${n(m * v * v / 2)}**`] };
    } },
    { title: "Change the subject", gen() {
      const [q, opts, steps] = pick(REARR);
      return { type: 'choice', q, options: opts, a: 0, hint: 'Undo what is being done to the letter you want, one step at a time – like solving an equation.', steps };
    } },
    { title: "Solve an inequality", gen() {
      const a = ri(2, 6), x = rnz(-5, 9), c0 = rnz(-12, 12), s = pick(['<', '>', '≤', '≥']), c = a * x + c0;
      return { type: 'text', q: `Solve **${a}x ${sgnTerm(c0)} ${s} ${n(c)}**`, a: [`x ${s} ${n(x)}`, `${n(x)} ${{ '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[s]} x`], keys: ['x', '<', '>', '≤', '≥'],
        steps: ['Solve it like an equation, but keep the inequality sign.', `${c0 > 0 ? 'Subtract ' + c0 : 'Add ' + -c0} on both sides: ${a}x ${s} ${n(c - c0)}`, `Divide by ${a}: **x ${s} ${n(x)}**`] };
    } },
    { title: "List the integers", gen() {
      const lo = ri(-5, 3), hi = lo + ri(2, 5), s1 = pick(['<', '≤']), s2 = pick(['<', '≤']);
      const list = []; for (let v = lo; v <= hi; v++) if ((s1 === '≤' || v > lo) && (s2 === '≤' || v < hi)) list.push(v);
      return { type: 'list', q: `List the integers that satisfy **${n(lo)} ${s1} x ${s2} ${n(hi)}**. Put commas between them.`, a: list, keys: [','],
        svg: D.numline({ from: lo - 2, to: hi + 2, marks: [{ v: lo, closed: s1 === '≤' }, { v: hi, closed: s2 === '≤' }], shade: [lo, hi] }),
        steps: [s1 === '≤' ? `${n(lo)} ≤ x means ${n(lo)} **is** included (filled circle).` : `${n(lo)} < x means ${n(lo)} is **not** included (open circle).`,
          s2 === '≤' ? `x ≤ ${n(hi)} means ${n(hi)} **is** included.` : `x < ${n(hi)} means ${n(hi)} is **not** included.`, `Answer: **${list.map(v => n(v)).join(', ')}**`] };
    } }
  ],
  cards: [
    { q: "What is the subject of a formula?", a: "The letter on its own on one side, e.g. A in A = lw." },
    { q: "Make x the subject of y = x + 7", a: "x = y − 7" },
    { q: "Make r the subject of A = πr²", a: "r = √{A/π}" },
    { q: "What does ≥ mean?", a: "Greater than or equal to." },
    { q: "On a number line, what does an open circle mean?", a: "That number is not included (< or >)." },
    { q: "Solve 3x + 1 < 16", a: "x < 5" },
    { q: "List the integers with −2 ≤ x < 2", a: "−2, −1, 0, 1" },
    { q: "What happens if you divide an inequality by a negative number?", a: "The sign flips, e.g. < becomes >." }
  ],
  quiz: [
    { q: "P = 2l + 2w. Find P when l = 8 and w = 5.", options: ["26", "21", "80", "15"], answer: 0, explain: "2 × 8 + 2 × 5 = 16 + 10 = 26." },
    { q: "Make x the subject of y = 5x + 2", options: ["x = {y−2/5}", "x = 5y − 2", "x = {y/5} − 2", "x = {y+2/5}"], answer: 0, explain: "Subtract 2: y − 2 = 5x. Divide by 5." },
    { q: "Solve 2x − 5 ≥ 9", options: ["x ≥ 7", "x ≥ 2", "x ≤ 7", "x ≥ 14"], answer: 0, explain: "Add 5: 2x ≥ 14. Divide by 2: x ≥ 7." },
    { q: "Which integers satisfy 1 < x ≤ 4?", options: ["2, 3, 4", "1, 2, 3, 4", "2, 3", "1, 2, 3"], answer: 0, explain: "1 is not included (<), but 4 is included (≤)." },
    { q: "Which inequality matches a filled circle at 2 with an arrow to the right?", options: ["x ≥ 2", "x > 2", "x ≤ 2", "x < 2"], answer: 0, explain: "Filled circle: 2 is included. Arrow to the right: bigger numbers." },
    { type: "tf", q: "If −3x > 12, then x > −4.", answer: false, explain: "Dividing by −3 flips the sign: x < −4." },
    { type: "match", q: "Match each symbol to its meaning.", pairs: [["<", "less than"], [">", "greater than"], ["≤", "less than or equal to"], ["≥", "greater than or equal to"]], explain: "The wide end of the sign faces the bigger number." }
  ],
  exam: [
    { q: "s = ut + {1/2}at². Work out s when u = 3, t = 4 and a = 10.", marks: 2, say: "s equals u t plus a half a t squared. Work out s when u = 3, t = 4 and a = 10.",
      points: ["3 × 4 + 0.5 × 10 × 16 seen", "92"], model: "s = 3 × 4 + 0.5 × 10 × 4² = 12 + 0.5 × 10 × 16 = 12 + 80 = 92." },
    { q: "Make k the subject of the formula m = 3k − 2p", marks: 2,
      points: ["m + 2p = 3k", "k = {m+2p/3}"], model: "Add 2p to both sides: m + 2p = 3k. Divide by 3: k = {m+2p/3}." },
    { q: "(a) Solve 5x + 4 < 29. (b) n is an integer. List all the values of n with −3 < 2n ≤ 6.", marks: 4,
      points: ["(a) 5x < 25", "(a) x < 5", "(b) −1.5 < n ≤ 3", "(b) −1, 0, 1, 2, 3"],
      model: "(a) Subtract 4: 5x < 25, so x < 5. (b) Divide everything by 2: −1.5 < n ≤ 3. The integers are −1, 0, 1, 2 and 3." }
  ],
  words: [
    { w: "formula", syl: "for-mu-la", def: "A rule linking quantities, like A = lw. The plural is formulae." },
    { w: "formulae", syl: "for-mu-lae", say: "for, mew, lee", def: "More than one formula.", tip: "Ends in -ae, said 'ee'." },
    { w: "subject", syl: "sub-ject", def: "The letter on its own in a formula." },
    { w: "inequality", syl: "in-e-qual-i-ty", def: "A statement using <, >, ≤ or ≥." },
    { w: "integer", syl: "in-te-ger", say: "in, tuh, jer", def: "A whole number. It can be negative or zero.", tip: "The g sounds like j." }
  ]
});

/* ================================================================ 11 Sequences */
secs.push({
  id: "sequences", group: "Algebra", icon: "🔁", title: "Sequences",
  notes: [
    { h: "Term-to-term rules",
      p: ["A **sequence** is a list of numbers in a pattern. Each number is a **term**.", "The **term-to-term rule** says how to get from one term to the next."],
      list: ["5, 8, 11, 14 … add 3 each time (**linear** or **arithmetic**)", "3, 6, 12, 24 … multiply by 2 each time (**geometric**)"] },
    { h: "The nth term of a linear sequence",
      p: ["The **nth term** is a rule that gives any term from its **position** n."],
      eq: ["Sequence: 5, 8, 11, 14 …", "1. Difference = 3, so start with 3n", "2. 3n gives 3, 6, 9, 12 … We need 2 more each time", "3. nth term = 3n + 2"],
      tip: "Check: n = 1 gives 3 × 1 + 2 = 5 ✓" },
    { h: "Using the nth term",
      eq: ["nth term = 4n − 1. The 10th term is 4 × 10 − 1 = 39"],
      p: ["Is 75 in the sequence 4n − 1? Solve 4n − 1 = 75 → 4n = 76 → n = 19. That's a whole number, so **yes** – it's the 19th term."],
      tip: "If n comes out as a decimal, the number is **not** in the sequence." },
    { h: "Special sequences",
      table: { head: ["Name", "Terms"], rows: [["Square numbers", "1, 4, 9, 16, 25 …"], ["Cube numbers", "1, 8, 27, 64, 125 …"], ["Triangular numbers", "1, 3, 6, 10, 15 … (add 2, then 3, then 4 …)"], ["Fibonacci", "1, 1, 2, 3, 5, 8 … (add the two before)"]] } }
  ],
  practice: [
    { title: "Find the next term", gen() {
      const t = ri(1, 4);
      if (t <= 2) { const a = ri(-10, 20), d = rnz(-7, 9), terms = [0, 1, 2, 3].map(i => a + d * i); return { q: `What is the next term? **${terms.map(v => n(v)).join(', ')}, …**`, a: a + 4 * d, steps: [`The difference is ${n(d)} each time.`, `${n(terms[3])} ${d < 0 ? '−' : '+'} ${Math.abs(d)} = **${n(a + 4 * d)}**`] }; }
      if (t === 3) { const a = ri(1, 5), m = pick([2, 3]), terms = [0, 1, 2, 3].map(i => a * Math.pow(m, i)); return { q: `What is the next term? **${terms.join(', ')}, …**`, a: a * Math.pow(m, 4), steps: [`Each term is multiplied by ${m}.`, `${terms[3]} × ${m} = **${a * Math.pow(m, 4)}**`] }; }
      const [name, seq, why] = pick([['square numbers', [1, 4, 9, 16, 25, 36], 'They are the square numbers: 6² = 36'], ['triangular numbers', [1, 3, 6, 10, 15, 21], 'The gap grows by 1 each time: 15 + 6 = 21'], ['Fibonacci', [2, 3, 5, 8, 13, 21], 'Add the two terms before: 8 + 13 = 21'], ['cube numbers', [1, 8, 27, 64, 125, 216], 'They are the cube numbers: 6³ = 216']]);
      return { q: `What is the next term? **${seq.slice(0, 5).join(', ')}, …**`, a: seq[5], hint: name === 'Fibonacci' ? 'Look at the two terms before each one.' : 'Look at how the gaps change.', steps: [why, `Answer: **${seq[5]}**`] };
    } },
    { title: "Find the nth term", gen() {
      const a = ri(-8, 15), d = rnz(-5, 9), terms = [0, 1, 2, 3].map(i => a + d * i), c = a - d, ans = term(d, 'n', true) + term(c, '');
      return { type: 'expr', q: `Find the nth term of **${terms.map(v => n(v)).join(', ')}, …**`, a: ans, vars: ['n'], simplest: true, keys: ['n', '+'], show: ans,
        steps: [`The difference is ${n(d)}, so start with ${n(d)}n.`, `${n(d)}n gives ${[1, 2, 3, 4].map(i => n(d * i)).join(', ')} …`, `To get from ${n(d)} to the first term ${n(a)}, ${c >= 0 ? 'add ' + c : 'subtract ' + -c}.`, `nth term = **${ans}**`] };
    } },
    { title: "Use the nth term", gen() {
      const d = rnz(-5, 9), c = rnz(-10, 10), k = pick([10, 20, 50, 100, 12, 25, 30]), e = term(d, 'n', true) + term(c, '');
      return { q: `The nth term of a sequence is **${e}**. Find the **${k}th** term.`, a: d * k + c,
        steps: [`Put n = ${k} into the rule.`, `${n(d)} × ${k} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${n(d * k)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = **${n(d * k + c)}**`] };
    } },
    { title: "Is it in the sequence?", gen() {
      const d = ri(2, 9), c = rnz(-9, 9), e = term(d, 'n', true) + term(c, ''), yes = Math.random() < 0.5, k = ri(8, 40), N = d * k + c + (yes ? 0 : ri(1, d - 1));
      const nn = (N - c) / d;
      return { type: 'choice', q: `Is **${N}** a term in the sequence with nth term **${e}**?`, options: ['Yes', 'No'], a: yes ? 0 : 1,
        hint: `Solve ${e} = ${N}. Is n a whole number?`,
        steps: [`Solve ${e} = ${N}`, `${d}n = ${N - c}`, `n = ${N - c} ÷ ${d} = ${n(r(nn, 3))}${nn % 1 ? '…' : ''}`, yes ? `n is a whole number, so **yes** – it is term number ${nn}.` : `n is not a whole number, so **no**.`] };
    } }
  ],
  cards: [
    { q: "What is a linear sequence?", a: "One that goes up or down by the same amount each time." },
    { q: "What is the term-to-term rule for 7, 11, 15, 19?", a: "Add 4." },
    { q: "Find the nth term of 7, 11, 15, 19.", a: "4n + 3" },
    { q: "Find the nth term of 20, 17, 14, 11.", a: "−3n + 23 (or 23 − 3n)" },
    { q: "The nth term is 6n − 5. What is the 10th term?", a: "55" },
    { q: "How can you tell if a number is in a sequence?", a: "Set the nth term equal to it and solve. If n is a whole number, it's in." },
    { q: "What are the first five triangular numbers?", a: "1, 3, 6, 10, 15" },
    { q: "What is a geometric sequence?", a: "One where you multiply by the same number each time, e.g. 2, 6, 18, 54." }
  ],
  quiz: [
    { q: "What is the nth term of 3, 8, 13, 18 …?", options: ["5n − 2", "5n + 3", "n + 5", "3n + 5"], answer: 0, explain: "The difference is 5, so 5n. 5n gives 5, 10, 15 … subtract 2 to get 3, 8, 13 …" },
    { q: "The nth term is 7n + 2. What is the 20th term?", options: ["142", "140", "29", "922"], answer: 0, explain: "7 × 20 + 2 = 142." },
    { q: "Find the next term: 1, 4, 9, 16, …", options: ["25", "23", "20", "32"], answer: 0, explain: "These are the square numbers: 5² = 25." },
    { q: "Find the next term: 80, 40, 20, 10, …", options: ["5", "0", "2", "−10"], answer: 0, explain: "Divide by 2 each time." },
    { q: "Is 100 in the sequence 3n + 1?", options: ["Yes – it is the 33rd term", "No", "Yes – it is the 30th term", "Yes – it is the 100th term"], answer: 0, explain: "3n + 1 = 100 → 3n = 99 → n = 33. A whole number, so yes." },
    { type: "tf", q: "The nth term of 10, 8, 6, 4 … is 2n + 8", answer: false, explain: "The terms go down by 2, so it is −2n + 12." },
    { q: "Which is the Fibonacci sequence?", options: ["1, 1, 2, 3, 5, 8", "1, 2, 4, 8, 16", "1, 3, 6, 10, 15", "1, 4, 9, 16, 25"], answer: 0, explain: "In the Fibonacci sequence, each term is the sum of the two before it." }
  ],
  exam: [
    { q: "Here are the first four terms of a sequence: 4, 11, 18, 25. (a) Find an expression for the nth term. (b) Is 150 a term in this sequence? Give a reason.", marks: 4,
      points: ["(a) 7n seen", "(a) 7n − 3", "(b) 7n − 3 = 150 gives n = {153/7} (21.857…)", "(b) No, because n is not a whole number"],
      model: "(a) The difference is 7, so 7n. 7n gives 7, 14, 21 … and we need 3 less each time: 7n − 3. (b) 7n − 3 = 150 → 7n = 153 → n = 21.857… This is not a whole number, so 150 is not in the sequence." },
    { q: "The nth term of a sequence is n² + 3. Write down the first three terms.", marks: 2,
      points: ["Two terms correct", "4, 7, 12"], model: "n = 1: 1 + 3 = 4. n = 2: 4 + 3 = 7. n = 3: 9 + 3 = 12." }
  ],
  words: [
    { w: "sequence", syl: "se-quence", def: "A list of numbers that follows a pattern." },
    { w: "linear", syl: "lin-e-ar", def: "Going up or down by the same amount each time." },
    { w: "arithmetic", syl: "ar-ith-me-tic", say: "a, rith, meh, tick", def: "An arithmetic sequence adds the same number each time." },
    { w: "geometric", syl: "ge-o-met-ric", def: "A geometric sequence multiplies by the same number each time." },
    { w: "difference", syl: "dif-fer-ence", def: "The gap between one term and the next.", tip: "Double f: dif-fer." }
  ]
});

/* ================================================================ 12 Straight-line graphs */
secs.push({
  id: "graphs", group: "Algebra", icon: "📈", title: "Coordinates and straight-line graphs",
  notes: [
    { h: "Coordinates",
      p: ["A point is written **(x, y)**. Go **along** the x-axis first, then **up or down** the y-axis.", "Remember: along the corridor, then up the stairs."],
      p2: ["The **midpoint** of (x₁, y₁) and (x₂, y₂) is halfway: add the x's and halve, add the y's and halve."],
      eq: ["Midpoint of (2, 5) and (8, 1) is ({2+8/2}, {5+1/2}) = (5, 3)"] },
    { h: "y = mx + c",
      p: ["Every straight line can be written as **y = mx + c**.", "**m** is the **gradient** (how steep). **c** is the **y-intercept** (where it crosses the y-axis)."],
      diagram: "n_lines", caption: "y = 2x + 1 has gradient 2 and crosses the y-axis at 1. y = −x + 3 slopes down.",
      tip: "Positive gradient: uphill from left to right. Negative gradient: downhill." },
    { h: "Finding the gradient",
      eq: ["Gradient = {change in y/change in x} = {up/across}"],
      diagram: "n_gradient", caption: "From (1, 2) to (3, 5): up 3, across 2. Gradient = {3/2} = 1.5",
      tip: "Going down counts as negative." },
    { h: "Special lines and drawing graphs",
      list: ["x = 3 is a **vertical** line", "y = −2 is a **horizontal** line", "y = x goes diagonally through the origin"],
      p2: ["To draw y = 2x − 1, make a **table of values**: x = 0, 1, 2 gives y = −1, 1, 3. Plot the points and join them with a ruler."],
      tip: "If an equation isn't in the form y = mx + c, rearrange it first: 2y = 6x + 4 → y = 3x + 2." }
  ],
  practice: [
    { title: "Gradient and y-intercept", gen() {
      const m = rnz(-6, 7), c = rnz(-9, 9), t = ri(1, 3), askM = Math.random() < 0.5;
      let eq, steps = [];
      if (t === 1) { eq = `y = ${lin(m, c)}`; }
      else if (t === 2) { eq = `y = ${n(c)} ${m < 0 ? '−' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}x`; steps.push(`Rewrite it as y = mx + c: y = ${lin(m, c)}`); }
      else { const k = ri(2, 4); eq = `${k}y = ${lin(k * m, k * c)}`; steps.push(`Divide everything by ${k} to get y on its own: y = ${lin(m, c)}`); }
      steps.push(askM ? `The gradient is the number in front of x: **${n(m)}**` : `The y-intercept is the number on its own: **${n(c)}**`);
      return { q: `What is the **${askM ? 'gradient' : 'y-intercept'}** of the line **${eq}**?`, a: askM ? m : c, steps };
    } },
    { title: "Gradient from two points", gen() {
      let x1, y1, x2, y2; do { x1 = ri(-5, 5); y1 = ri(-5, 5); x2 = ri(-5, 6); y2 = ri(-6, 8); } while (x2 <= x1 || y2 === y1);
      const dy = y2 - y1, dx = x2 - x1, g = dy / dx;
      return { q: `Find the gradient of the line through **(${n(x1)}, ${n(y1)})** and **(${n(x2)}, ${n(y2)})**. You can give a fraction.`, a: g, tol: 1e-6, keys: ['/'], show: fr(dy, dx),
        steps: [`Change in y: ${n(y2)} − ${b(y1)} = ${n(dy)}`, `Change in x: ${n(x2)} − ${b(x1)} = ${n(dx)}`, `Gradient = {${n(dy)}/${dx}} = **${fr(dy, dx)}**`] };
    } },
    { title: "Equation of a line from a graph", gen() {
      const m = pick([-3, -2, -1, 1, 2, 3, 0.5, -0.5]), c = ri(-3, 4), ans = 'y = ' + lin(m, c);
      const x1 = m % 1 ? -2 : 0, x2 = m % 1 ? 2 : 1;
      return { type: 'expr', q: 'Find the equation of this line. Write it as y = mx + c.', a: lin(m, c), prefix: 'y=', show: ans, keys: ['x', 'y', '=', '+', '/'],
        svg: D.grid({ x: [-5, 5], y: [-6, 7], lines: [{ m, c }], points: [{ x: x1, y: m * x1 + c }, { x: x2, y: m * x2 + c }] }),
        steps: [`The line crosses the y-axis at ${n(c)}, so c = ${n(c)}.`, `Between the two dots: up ${n(m * (x2 - x1))}, across ${x2 - x1}, so m = ${n(m)}.`, `Answer: **${ans}**`] };
    } },
    { title: "Points on a line", gen() {
      const m = rnz(-5, 6), c = rnz(-9, 9), x = rnz(-6, 8);
      return { q: `The point (${n(x)}, **k**) lies on the line **y = ${lin(m, c)}**. Find k.`, a: m * x + c,
        steps: [`Put x = ${n(x)} into the equation.`, `y = ${n(m)} × ${b(x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${n(m * x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = **${n(m * x + c)}**`] };
    } },
    { title: "Midpoints", gen() {
      const x1 = ri(-8, 8), y1 = ri(-8, 8), x2 = ri(-8, 10), y2 = ri(-8, 10), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return { type: 'point', q: `Find the midpoint of **(${n(x1)}, ${n(y1)})** and **(${n(x2)}, ${n(y2)})**.`, a: [mx, my], keys: ['(', ',', ')'],
        steps: [`x: (${n(x1)} + ${b(x2)}) ÷ 2 = ${n(x1 + x2)} ÷ 2 = ${n(mx)}`, `y: (${n(y1)} + ${b(y2)}) ÷ 2 = ${n(y1 + y2)} ÷ 2 = ${n(my)}`, `Midpoint: **(${n(mx)}, ${n(my)})**`] };
    } }
  ],
  cards: [
    { q: "In y = mx + c, what does m tell you?", a: "The gradient – how steep the line is." },
    { q: "In y = mx + c, what does c tell you?", a: "The y-intercept – where the line crosses the y-axis." },
    { q: "How do you find a gradient from two points?", a: "Change in y ÷ change in x (up ÷ across)." },
    { q: "What does the line x = 4 look like?", a: "A vertical line through 4 on the x-axis." },
    { q: "What does the line y = −1 look like?", a: "A horizontal line through −1 on the y-axis." },
    { q: "What is the gradient of y = 7 − 2x?", a: "−2" },
    { q: "Find the midpoint of (1, 4) and (7, 10).", a: "(4, 7)" },
    { q: "Do you go along or up first when reading coordinates?", a: "Along first (x), then up (y)." }
  ],
  quiz: [
    { q: "What is the gradient of y = 4x − 3?", options: ["4", "−3", "3", "1"], answer: 0, explain: "The gradient is the number in front of x." },
    { q: "Where does y = 2x + 5 cross the y-axis?", options: ["(0, 5)", "(5, 0)", "(0, 2)", "(2, 5)"], answer: 0, explain: "c = 5, so it crosses at (0, 5)." },
    { q: "Find the gradient of the line through (0, 1) and (2, 9).", options: ["4", "8", "2", "{1/4}"], answer: 0, explain: "Up 8, across 2: 8 ÷ 2 = 4." },
    { q: "Which line is parallel to y = 3x + 1?", options: ["y = 3x − 4", "y = x + 3", "y = −3x + 1", "y = {1/3}x + 1"], answer: 0, explain: "Parallel lines have the same gradient." },
    { q: "What is the gradient of 2y = 8x + 6?", options: ["4", "8", "6", "3"], answer: 0, explain: "Divide by 2: y = 4x + 3." },
    { type: "tf", q: "The line y = −x slopes downhill from left to right.", answer: true, explain: "A negative gradient goes downhill." },
    { type: "match", q: "Match each equation to its description.", pairs: [["x = 2", "vertical line"], ["y = 2", "horizontal line"], ["y = 2x", "through the origin, uphill"], ["y = −2x + 1", "downhill"]], explain: "x = number is vertical; y = number is horizontal." }
  ],
  exam: [
    { q: "(a) Complete a table of values for y = 3x − 2 for x = −1, 0, 1, 2, 3. (b) Write down the gradient of the line.", marks: 3,
      points: ["(a) At least 3 correct values", "(a) −5, −2, 1, 4, 7", "(b) 3"],
      model: "(a) x = −1: −5. x = 0: −2. x = 1: 1. x = 2: 4. x = 3: 7. (b) The gradient is 3 (the y values go up by 3 each time)." },
    { q: "A line passes through (1, 3) and (4, 12). Find the equation of the line.", marks: 3,
      points: ["Gradient = {12−3/4−1} = 3", "Substitutes a point into y = 3x + c to find c", "y = 3x"],
      model: "Gradient = (12 − 3) ÷ (4 − 1) = 9 ÷ 3 = 3. Using (1, 3): 3 = 3 × 1 + c, so c = 0. The equation is y = 3x." }
  ],
  words: [
    { w: "coordinate", syl: "co-or-di-nate", def: "A pair of numbers (x, y) that gives a position." },
    { w: "gradient", syl: "gra-di-ent", def: "How steep a line is: up ÷ across." },
    { w: "intercept", syl: "in-ter-cept", def: "Where a line crosses an axis." },
    { w: "parallel", syl: "par-al-lel", def: "Lines that never meet. Parallel lines have the same gradient.", tip: "The two l's in the middle are like parallel lines." },
    { w: "axis", syl: "ax-is", def: "One of the number lines on a graph. Plural: axes." }
  ]
});

/* ================================================================ 13 Speed, density and real-life graphs */
secs.push({
  id: "measures", group: "Algebra", icon: "🚗", title: "Speed, density and real-life graphs",
  notes: [
    { h: "Speed, distance and time",
      eq: ["Speed = {distance/time}", "Distance = speed × time", "Time = {distance/speed}"],
      p: ["Cover the one you want in the triangle: **D** on top, **S** and **T** underneath."],
      tip: "Check the units. If speed is in km/h, time must be in **hours**: 30 minutes = 0.5 hours, 15 minutes = 0.25 hours, 20 minutes = {1/3} hour." },
    { h: "Density",
      eq: ["Density = {mass/volume}", "Mass = density × volume", "Volume = {mass/density}"],
      p: ["Units: g/cm³ (grams per cubic centimetre) or kg/m³."],
      tip: "Same triangle idea: **M** on top, **D** and **V** underneath." },
    { h: "Distance–time graphs",
      diagram: "n_dt",
      list: ["A **sloping** line means moving. The **steeper** the line, the **faster**.", "A **flat** line means **stopped**.", "The **gradient** is the speed: A is 30 km in 1 hour = 30 km/h. C is 30 km in 2 hours = 15 km/h."] },
    { h: "Converting units",
      table: { head: ["Length", "Mass", "Capacity", "Time"], rows: [["10 mm = 1 cm", "1000 g = 1 kg", "1000 ml = 1 litre", "60 s = 1 min"], ["100 cm = 1 m", "1000 kg = 1 tonne", "1 cm³ = 1 ml", "60 min = 1 hour"], ["1000 m = 1 km", "", "", ""]] },
      tip: "Big unit → small unit: multiply. Small unit → big unit: divide. Area: 1 m² = 100 × 100 = 10,000 cm²." }
  ],
  practice: [
    { title: "Speed, distance and time", gen() {
      const t = ri(1, 4);
      if (t === 1) { const s = ri(3, 16) * 5, h = pick([2, 3, 4, 1.5, 2.5]), d = s * h; return { q: `A car travels **${n(d)} km** in **${n(h)} hours**. What is its average speed?`, a: s, unit: 'km/h', steps: ['Speed = distance ÷ time', `${n(d)} ÷ ${n(h)} = **${s} km/h**`] }; }
      if (t === 2) { const [mins, frac] = pick([[30, 0.5], [15, 0.25], [45, 0.75], [20, 1 / 3], [90, 1.5]]), s = pick([20, 40, 48, 60, 80, 12, 36]), d = r(s * frac, 6); if (d % 1) return null;
        return { q: `A cyclist rides **${n(d)} km** in **${mins} minutes**. What is the average speed in km/h?`, a: s, unit: 'km/h', steps: [`Change the time to hours: ${mins} minutes = ${mins === 20 ? '{1/3}' : n(frac)} hour${frac === 1 ? '' : 's'}`, `Speed = ${n(d)} ÷ ${mins === 20 ? '{1/3}' : n(frac)} = **${s} km/h**`] }; }
      if (t === 3) { const s = ri(4, 14) * 5, h = pick([2, 3, 0.5, 1.5, 4]); return { q: `A train travels at **${s} km/h** for **${n(h)} hours**. How far does it go?`, a: s * h, unit: 'km', steps: ['Distance = speed × time', `${s} × ${n(h)} = **${n(s * h)} km**`] }; }
      const s = pick([30, 40, 50, 60, 80]), mins = pick([15, 30, 45, 90, 20, 75]), d = s * mins / 60;
      return { q: `How many **minutes** does it take to travel **${n(d)} km** at **${s} km/h**?`, a: mins, unit: 'minutes', steps: ['Time = distance ÷ speed', `${n(d)} ÷ ${s} = ${n(r(d / s, 4))} hours`, `× 60 to get minutes: **${mins} minutes**`] };
    } },
    { title: "Density", gen() {
      const t = ri(1, 3), dens = pick([2, 2.5, 4, 7.8, 8, 11, 0.8, 1.5, 19]), v = pick([10, 20, 25, 40, 50, 100, 5, 8]), m = r(dens * v, 6);
      if (t === 1) return { q: `A metal block has a mass of **${n(m)} g** and a volume of **${v} cm³**. Find its density.`, a: dens, unit: 'g/cm³', steps: ['Density = mass ÷ volume', `${n(m)} ÷ ${v} = **${n(dens)} g/cm³**`] };
      if (t === 2) return { q: `A stone has a density of **${n(dens)} g/cm³** and a volume of **${v} cm³**. Find its mass.`, a: m, unit: 'g', steps: ['Mass = density × volume', `${n(dens)} × ${v} = **${n(m)} g**`] };
      return { q: `A piece of wood has a mass of **${n(m)} g** and a density of **${n(dens)} g/cm³**. Find its volume.`, a: v, unit: 'cm³', steps: ['Volume = mass ÷ density', `${n(m)} ÷ ${n(dens)} = **${v} cm³**`] };
    } },
    { title: "Convert units", gen() {
      const c = pick([
        ['cm', 'mm', 10, 'Multiply by 10 (10 mm in 1 cm).'], ['m', 'cm', 100, 'Multiply by 100 (100 cm in 1 m).'], ['km', 'm', 1000, 'Multiply by 1000 (1000 m in 1 km).'],
        ['kg', 'g', 1000, 'Multiply by 1000 (1000 g in 1 kg).'], ['litres', 'ml', 1000, 'Multiply by 1000 (1000 ml in 1 litre).'],
        ['mm', 'cm', 0.1, 'Divide by 10.'], ['cm', 'm', 0.01, 'Divide by 100.'], ['m', 'km', 0.001, 'Divide by 1000.'], ['g', 'kg', 0.001, 'Divide by 1000.'], ['ml', 'litres', 0.001, 'Divide by 1000.'],
        ['hours', 'minutes', 60, 'Multiply by 60.'], ['m²', 'cm²', 10000, 'Multiply by 100 × 100 = 10,000 (each side is 100 times longer).']]);
      const v = c[2] < 1 ? pick([5, 25, 120, 350, 2400, 75, 1500, 8]) : pick([2.5, 3, 0.4, 12, 7.25, 0.75, 1.2, 6]), ans = r(v * c[2], 6);
      return { q: `Convert **${n(v)} ${c[0]}** into **${c[1]}**.`, a: ans, unit: c[1], steps: [c[3], `${n(v)} ${c[0]} = **${n(ans)} ${c[1]}**`] };
    } },
    { title: "Read a distance–time graph", gen() {
      for (;;) {
        const d1 = pick([10, 20, 30, 40, 60]), t1 = pick([0.5, 1, 1.5, 2]), stop = pick([0.5, 1]), t3 = pick([0.5, 1, 1.5, 2]), T = t1 + stop + t3;
        if (T > 4 || (d1 / t1) % 1 || (d1 / t3) % 1) continue;
        const pts = [[0, 0], [t1, d1], [t1 + stop, d1], [T, 0]], ask = ri(1, 3);
        const svg = D.graph({ xmax: 4, ymax: Math.ceil((d1 + 5) / 10) * 10, xstep: 0.5, ystep: 10, xlab: 'Time (hours)', ylab: 'Distance from home (km)', pts, xfmt: x => n(x) });
        if (ask === 1) return { q: 'Sam cycles from home, stops, then cycles back. What was the speed on the **first part** of the journey?', a: d1 / t1, unit: 'km/h', svg, steps: [`The first part goes ${d1} km in ${n(t1)} hour${t1 === 1 ? '' : 's'}.`, `Speed = ${d1} ÷ ${n(t1)} = **${d1 / t1} km/h**`] };
        if (ask === 2) return { q: 'Sam cycles from home, stops, then cycles back. For how many **minutes** did Sam stop?', a: stop * 60, unit: 'minutes', svg, steps: ['The flat part of the graph shows the stop.', `It lasts ${n(stop)} hour${stop === 1 ? '' : 's'} = **${stop * 60} minutes**`] };
        return { q: 'Sam cycles from home, stops, then cycles back. What was the speed on the way **home**?', a: d1 / t3, unit: 'km/h', svg, steps: [`The last part goes ${d1} km back in ${n(t3)} hour${t3 === 1 ? '' : 's'}.`, `Speed = ${d1} ÷ ${n(t3)} = **${d1 / t3} km/h**`] };
      }
    } }
  ],
  cards: [
    { q: "What is the formula for speed?", a: "Speed = distance ÷ time" },
    { q: "What is the formula for density?", a: "Density = mass ÷ volume" },
    { q: "How many hours is 45 minutes?", a: "0.75 hours" },
    { q: "What does a flat line on a distance–time graph mean?", a: "The object has stopped." },
    { q: "How do you find speed from a distance–time graph?", a: "Find the gradient: distance ÷ time." },
    { q: "How many cm² are in 1 m²?", a: "10,000" },
    { q: "How many ml are in 1 litre?", a: "1000" },
    { q: "A car goes 150 km in 2.5 hours. What is its speed?", a: "60 km/h" }
  ],
  quiz: [
    { q: "A runner covers 12 km in 1.5 hours. What is her average speed?", options: ["8 km/h", "18 km/h", "10.5 km/h", "13.5 km/h"], answer: 0, explain: "12 ÷ 1.5 = 8 km/h." },
    { q: "How far do you go in 20 minutes at 60 km/h?", options: ["20 km", "3 km", "1200 km", "40 km"], answer: 0, explain: "20 minutes is {1/3} hour. 60 × {1/3} = 20 km." },
    { q: "A block has a mass of 240 g and volume 30 cm³. What is its density?", options: ["8 g/cm³", "7200 g/cm³", "210 g/cm³", "0.125 g/cm³"], answer: 0, explain: "240 ÷ 30 = 8 g/cm³." },
    { q: "Convert 3.5 km into metres.", options: ["3500 m", "350 m", "35 m", "35,000 m"], answer: 0, explain: "Multiply by 1000." },
    { q: "On a distance–time graph, which line shows the fastest speed?", options: ["The steepest line", "The flattest line", "The longest line", "A horizontal line"], answer: 0, explain: "Steeper means more distance in the same time." },
    { type: "tf", q: "1 hour 15 minutes = 1.15 hours", answer: false, explain: "15 minutes is a quarter of an hour, so 1 hour 15 minutes = 1.25 hours." },
    { q: "Convert 4 m² into cm².", options: ["40,000 cm²", "400 cm²", "4000 cm²", "0.04 cm²"], answer: 0, explain: "1 m² = 10,000 cm², so 4 m² = 40,000 cm²." }
  ],
  exam: [
    { q: "Ella drives 135 km in 1 hour 30 minutes. (a) Work out her average speed. (b) She then drives 60 km at 80 km/h. How long does this take, in minutes?", marks: 4,
      points: ["(a) Uses 1.5 hours", "(a) 90 km/h", "(b) 60 ÷ 80 = 0.75 hours", "(b) 45 minutes"],
      model: "(a) 1 hour 30 minutes = 1.5 hours. 135 ÷ 1.5 = 90 km/h. (b) 60 ÷ 80 = 0.75 hours = 45 minutes." },
    { q: "Gold has a density of 19.3 g/cm³. A gold bar has a volume of 50 cm³. Work out its mass in kg.", marks: 3,
      points: ["19.3 × 50", "965 g", "0.965 kg"], model: "Mass = density × volume = 19.3 × 50 = 965 g. Divide by 1000: 0.965 kg." }
  ],
  words: [
    { w: "distance", syl: "dis-tance", def: "How far something travels." },
    { w: "average", syl: "av-er-age", def: "Average speed: total distance ÷ total time." },
    { w: "density", syl: "den-si-ty", def: "Mass ÷ volume. How tightly packed a material is." },
    { w: "kilometre", syl: "kil-o-me-tre", def: "1000 metres. Written km." },
    { w: "kilogram", syl: "kil-o-gram", def: "1000 grams. Written kg." }
  ]
});

})(window.SUBJECT.parts[0].sections);
