/* Maths – IGCSE (Edexcel 4MA1, Higher tier) Number topics. Format: see ks3-1.js.
   Extra markup here: x^{2/3} = a raised power, [[3;−2]] = a column vector. */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, r, n, b, simp, fr, sf, surd, sq, surdForm } = MX;
  const D = window.SUBJECT.diagrams;
  const dot = d => String(d).split('').map(c => c + '̇').join(''); // digits with a recurring dot
  const money = x => '£' + n(x, 2), cash = x => '£' + (x % 1 ? n(x, 2) : n(x));
  const sfAns = (x, k) => n(sf(x, k || 3));
  const stdShow = (a, e) => `${n(a)} × 10^{${n(e)}}`;
  const stdForm = x => /^-?[1-9](\.\d+)?(×|\*|x)10\^-?\d+$/.test(x) ? '' : 'Right value! Now write it in standard form: a number from 1 up to 10, then × 10 to a power.';

  D.n_venn = () => D.venn({ n: ['7', '3', '5', '2'], A: 'A', B: 'B', shade: 'AnB', aria: 'Venn diagram: 7 only in A, 3 in both, 5 only in B, 2 in neither. The overlap is shaded.' });

/* ================================================================ 1.3 Recurring decimals */
secs.push({
  id: "recurring", code: "1.3", group: "Number", icon: "🔁", title: "Recurring decimals",
  notes: [
    { h: "What a recurring decimal is",
      p: ["A **recurring decimal** has digits that repeat for ever. A **dot** over a digit shows it repeats. Dots over the first and last digits show a repeating block."],
      eq: ["0.3̇ = 0.3333…", "0.4̇5̇ = 0.454545…", "0.1̇2̇3̇ = 0.123123…", "0.16̇ = 0.16666… (only the 6 repeats)"],
      tip: "Every fraction is either a **terminating** decimal (it stops) or a recurring decimal." },
    { h: "Changing a recurring decimal to a fraction",
      p: ["Call the decimal x. Multiply by 10, 100 or 1000 so the repeating part lines up. Then **subtract** to get rid of it."],
      eq: ["x = 0.454545…", "100x = 45.454545…", "100x − x: 99x = 45", "x = {45/99} = {5/11}"],
      tip: "One digit repeats → × 10. Two digits repeat → × 100. Three digits repeat → × 1000." },
    { h: "When only some digits repeat",
      p: ["Line up the repeating part using **two** multiples of x, then subtract those."],
      eq: ["x = 0.16666…", "10x = 1.6666…  and  100x = 16.6666…", "100x − 10x: 90x = 15", "x = {15/90} = {1/6}"],
      tip: "In the exam you must **show** the subtraction. Just writing the fraction doesn't get the marks." }
  ],
  practice: [
    { title: "Whole block repeats", gen() {
      const len = pick([1, 2, 2, 3]);
      let d; do { d = ri(1, Math.pow(10, len) - 2); } while (len > 1 && String(d).padStart(len, '0').split('').every(c => c === String(d).padStart(len, '0')[0]));
      const ds = String(d).padStart(len, '0'), m = Math.pow(10, len), den = m - 1, [N, Dn] = simp(d, den);
      const dec = '0.' + dot(ds.length === 1 ? ds : ds[0]) + (ds.length > 2 ? ds.slice(1, -1) : '') + (ds.length > 1 ? dot(ds.slice(-1)) : '');
      const long = '0.' + ds.repeat(Math.ceil(6 / len)) + '…';
      return { type: 'frac', q: `Write **${dec}** as a fraction in its simplest form. (${long})`, a: [N, Dn], keys: ['/'],
        say: `Write the recurring decimal ${long.replace('…', ' and so on')} as a fraction in its simplest form.`,
        hint: `${len === 1 ? 'One digit repeats, so multiply by 10' : len === 2 ? 'Two digits repeat, so multiply by 100' : 'Three digits repeat, so multiply by 1000'}, then subtract x.`,
        steps: [`Let x = ${long}`, `${m}x = ${ds.replace(/^0+(?=\d)/, '')}.${ds.repeat(Math.ceil(6 / len))}…`, `${m}x − x: ${den}x = ${d}`, `x = {${d}/${den}}`, gcd(d, den) > 1 ? `Simplify (÷ ${gcd(d, den)}): **${fr(d, den)}**` : `This is already in its simplest form: **${fr(d, den)}**`] };
    } },
    { title: "Only some digits repeat", gen() {
      const a = ri(1, 9), c = ri(0, 9);
      if (c === a) return null;
      // 0.a c c c … = (10a + c − a) / 90
      const top = 10 * a + c - a, [N, Dn] = simp(top, 90), long = `0.${a}${String(c).repeat(5)}…`;
      return { type: 'frac', q: `Write **0.${a}${dot(c)}** as a fraction in its simplest form. (${long})`, a: [N, Dn], keys: ['/'],
        say: `Write ${long.replace('…', ' and so on')} as a fraction in its simplest form.`,
        hint: 'Only the second digit repeats. Write 10x and 100x, then subtract them.',
        steps: [`Let x = ${long}`, `10x = ${a}.${String(c).repeat(5)}…`, `100x = ${a}${c}.${String(c).repeat(5)}…`, `100x − 10x: 90x = ${10 * a + c} − ${a} = ${top}`, gcd(top, 90) > 1 ? `x = {${top}/90} = **${fr(top, 90)}**` : `x = **{${top}/90}**`] };
    } }
  ],
  cards: [
    { q: "What does a dot over a digit mean?", a: "That digit repeats for ever." },
    { q: "Write 0.7̇ as a fraction.", a: "{7/9}" },
    { q: "Write 0.2̇7̇ as a fraction.", a: "{27/99} = {3/11}" },
    { q: "Two digits repeat. What do you multiply x by?", a: "100, so the repeating parts line up." },
    { q: "Show that 0.4̇ = {4/9}.", a: "x = 0.444…, 10x = 4.444…, so 9x = 4 and x = {4/9}." },
    { q: "Which fractions give terminating decimals?", a: "Ones whose denominator (in simplest form) only has prime factors 2 and 5." },
    { q: "What is 0.9̇ equal to?", a: "Exactly 1. (x = 0.999…, 10x = 9.999…, so 9x = 9.)" }
  ],
  quiz: [
    { q: "Write 0.5̇ as a fraction.", options: ["{5/9}", "{1/2}", "{5/10}", "{5/99}"], answer: 0, explain: "10x − x = 9x = 5, so x = {5/9}." },
    { q: "To change 0.3̇6̇ to a fraction, you should multiply x by…", options: ["100", "10", "1000", "36"], answer: 0, explain: "Two digits repeat, so multiply by 100." },
    { q: "0.1̇8̇ as a fraction in its simplest form is…", options: ["{2/11}", "{18/100}", "{9/50}", "{1/8}"], answer: 0, explain: "{18/99} = {2/11}." },
    { q: "Which fraction is a recurring decimal?", options: ["{1/3}", "{3/8}", "{7/20}", "{1/16}"], answer: 0, explain: "3 is not a factor of any power of 10, so {1/3} = 0.333… recurs." },
    { type: "tf", q: "0.83̇ means 0.838383…", answer: false, explain: "The dot is only over the 3, so it is 0.83333…" }
  ],
  exam: [
    { q: "Prove algebraically that the recurring decimal 0.2̇5̇ can be written as {25/99}.", marks: 2,
      points: ["Writes x = 0.2525… and 100x = 25.2525…", "Subtracts to get 99x = 25, so x = {25/99}"],
      model: "Let x = 0.252525… Then 100x = 25.252525… Subtracting, 99x = 25, so x = {25/99}." },
    { q: "Prove algebraically that 0.36̇ = {11/30}.", marks: 3,
      points: ["x = 0.3666…, 10x = 3.666… and 100x = 36.666…", "100x − 10x = 90x = 33", "x = {33/90} = {11/30}"],
      model: "Let x = 0.3666… so 10x = 3.666… and 100x = 36.666… Subtracting, 90x = 33, so x = {33/90} = {11/30}." }
  ],
  words: [
    { w: "recurring", syl: "re-cur-ring", def: "Repeating for ever." },
    { w: "terminating", syl: "ter-min-at-ing", def: "Stopping – a decimal that ends." },
    { w: "algebraically", syl: "al-ge-bra-ic-al-ly", def: "Using algebra (letters and equations) to show something." }
  ]
});

/* ================================================================ 1.4 Indices */
const POWS = [[4, 2], [9, 2], [16, 2], [25, 2], [36, 2], [49, 2], [64, 2], [81, 2], [100, 2], [8, 3], [27, 3], [64, 3], [125, 3], [1000, 3], [16, 4], [81, 4], [32, 5]];
secs.push({
  id: "indices", code: "1.4", group: "Number", icon: "🔢", title: "Negative and fractional indices",
  notes: [
    { h: "The index laws",
      eq: ["a^{m} × a^{n} = a^{m+n}", "a^{m} ÷ a^{n} = a^{m−n}", "(a^{m})^{n} = a^{mn}", "a^{0} = 1"],
      tip: "These only work when the **base** is the same. 2^{3} × 5^{2} can't be combined." },
    { h: "Negative powers",
      p: ["A negative power means **one over** (the reciprocal)."],
      eq: ["a^{−n} = {1/a^n}", "5^{−2} = {1/25}", "({2/3})^{−1} = {3/2}", "({2/3})^{−2} = ({3/2})^{2} = {9/4}"],
      tip: "A negative power does **not** make the answer negative. 2^{−3} = {1/8}, not −8." },
    { h: "Fractional powers",
      p: ["The **bottom** of the fraction is a **root**. The **top** is a **power**."],
      eq: ["a^{1/2} = √a      a^{1/3} = ∛a", "a^{m/n} = (ⁿ√a)^{m}", "8^{2/3} = (∛8)² = 2² = 4", "16^{−3/4} = {1/(⁴√16)³} = {1/8}"],
      tip: "Take the **root first** – it keeps the numbers small. Then the power. Then deal with any minus sign by flipping." },
    { h: "Solving index equations",
      p: ["Write both sides as powers of the **same base**, then set the powers equal."],
      eq: ["2^{x} = 32 → 2^{x} = 2^{5} → x = 5", "9^{x} = 3 → (3²)^{x} = 3^{1} → 2x = 1 → x = {1/2}", "4^{x} = {1/8} → 2^{2x} = 2^{−3} → x = −{3/2}"] }
  ],
  practice: [
    { title: "Work out fractional and negative powers", gen() {
      const [base, root] = pick(POWS), rt = Math.round(Math.pow(base, 1 / root));
      const m = pick(root === 2 ? [1, 1, 3] : [1, 2, 2]), neg = Math.random() < 0.5;
      if (Math.pow(rt, m) > 1000) return null;
      const val = Math.pow(rt, m), idx = (neg ? '−' : '') + (root === 1 ? m : m + '/' + root);
      const steps = [`The bottom of the power is ${root}, so take the ${root === 2 ? 'square' : root === 3 ? 'cube' : root + 'th'} root: ${root === 2 ? '√' : root === 3 ? '∛' : root + 'th root of '}${base} = ${rt}`];
      if (m > 1) steps.push(`The top of the power is ${m}: ${rt}${m === 2 ? '²' : '³'} = ${val}`);
      if (neg) steps.push(`The minus sign means one over: **{1/${val}}**`); else steps[steps.length - 1] += ` → **${val}**`;
      return { type: 'frac', q: `Work out **${base}^{${idx}}**`, a: neg ? [1, val] : [val, 1], keys: ['/'], show: neg ? `{1/${val}}` : String(val), steps,
        say: `Work out ${base} to the power of ${idx.replace('/', ' over ')}.` };
    } },
    { title: "Fraction to a negative power", gen() {
      let p, q; do { p = ri(1, 5); q = ri(2, 7); } while (p === q || gcd(p, q) !== 1);
      const k = pick([1, 2, 2, 3]); if (Math.pow(q, k) > 400) return null;
      const N = Math.pow(q, k), Dn = Math.pow(p, k);
      return { type: 'frac', q: `Work out **({${p}/${q}})^{−${k}}**`, a: [N, Dn], keys: ['/'], say: `Work out ${p} over ${q} to the power of minus ${k}.`,
        steps: [`The minus sign means flip the fraction: ({${p}/${q}})^{−${k}} = ({${q}/${p}})^{${k}}`, k === 1 ? `Answer: **${fr(N, Dn)}**` : `Raise top and bottom to the power ${k}: {${N}/${Dn}}`, ...(k === 1 ? [] : [`Answer: **${fr(N, Dn)}**`])] };
    } },
    { title: "Use the index laws", gen() {
      const t = ri(1, 4), x = pick(['x', 'a', 'y']);
      if (t === 1) { const p = rnz(-5, 8), q = rnz(-5, 8), s = rnz(-4, 6), ans = p + q - s;
        return { q: `${x}^{${n(p)}} × ${x}^{${n(q)}} ÷ ${x}^{${n(s)}} = ${x}^{k}. Find **k**.`, a: ans, say: `${x} to the power ${n(p)}, times ${x} to the power ${n(q)}, divided by ${x} to the power ${n(s)}, equals ${x} to the power k. Find k.`,
          steps: ['Multiplying: add the powers. Dividing: subtract them.', `k = ${n(p)} + ${b(q)} − ${b(s)} = **${n(ans)}**`] }; }
      if (t === 2) { const p = ri(2, 6), q = rnz(-4, 5);
        return { q: `(${x}^{${p}})^{${n(q)}} = ${x}^{k}. Find **k**.`, a: p * q, say: `${x} to the power ${p}, all to the power ${n(q)}, equals ${x} to the power k. Find k.`, steps: ['A power of a power: multiply the powers.', `k = ${p} × ${b(q)} = **${n(p * q)}**`] }; }
      if (t === 3) { const a = ri(1, 5), c = ri(1, 4), base = pick([[4, 2], [8, 3], [9, 2]]), big = base[0], small = base[0] === 9 ? 3 : 2, ans = a * base[1] + c;
        return { q: `Write **${big}^{${a}} × ${small}^{${c}}** as a single power of ${small}. Give the power.`, a: ans, say: `Write ${big} to the power ${a} times ${small} to the power ${c} as a single power of ${small}. Give the power.`,
          steps: [`${big} = ${small}^{${base[1]}}, so ${big}^{${a}} = ${small}^{${a * base[1]}}`, `${small}^{${a * base[1]}} × ${small}^{${c}} = ${small}^{${ans}}`, `The power is **${ans}**`] }; }
      const k = ri(2, 6), m = ri(1, 3), root = pick([2, 3]), p = root * m;
      return { type: 'frac', q: `Simplify **(${x}^{${p}})^{1/${root}} × ${x}^{−${k}}**. The answer is a power of ${x}. What is the power?`, a: [m - k, 1], keys: ['/'], say: `${x} to the power ${p}, to the power one over ${root}, times ${x} to the power minus ${k}. Find the power of ${x} in the answer.`,
        steps: [`(${x}^{${p}})^{1/${root}} = ${x}^{${p}/${root}} = ${x}^{${m}}`, `${x}^{${m}} × ${x}^{−${k}} = ${x}^{${m - k < 0 ? '−' + (k - m) : m - k}}`, `The power is **${n(m - k)}**`] };
    } },
    { title: "Solve index equations", gen() {
      const fam = pick([[2, [4, 8, 16, 32]], [3, [9, 27, 81]], [5, [25, 125]]]), pb = fam[0], A = pick(fam[1]), a = Math.round(Math.log(A) / Math.log(pb));
      const target = pick(['big', 'small', 'frac']);
      let k, rhs; // A^x = pb^k  → x = k / a
      if (target === 'big') { k = ri(1, 7); rhs = String(Math.pow(pb, k)); }
      else if (target === 'small') { k = 1; rhs = String(pb); }
      else { k = -ri(1, 4); rhs = `{1/${Math.pow(pb, -k)}}`; }
      if (Math.pow(pb, Math.abs(k)) > 3000) return null;
      const [N, Dn] = simp(k, a);
      return { type: 'frac', q: `Solve **${A}^{x} = ${rhs}**`, a: [N, Dn], keys: ['/'], say: `Solve ${A} to the power x equals ${rhs.replace(/[{}]/g, '')}.`,
        steps: [`Write both sides as powers of ${pb}: ${A} = ${pb}^{${a}} and ${rhs} = ${pb}^{${n(k)}}`, `So ${pb}^{${a}x} = ${pb}^{${n(k)}}, which means ${a}x = ${n(k)}`, `x = **${fr(k, a)}**`] };
    } }
  ],
  cards: [
    { q: "What does a negative power mean?", a: "One over. a^{−n} = {1/a^n}" },
    { q: "What does a power of {1/2} mean?", a: "Square root. a^{1/2} = √a" },
    { q: "Work out 27^{2/3}", a: "(∛27)² = 3² = 9" },
    { q: "Work out 4^{−1/2}", a: "{1/√4} = {1/2}" },
    { q: "What is any number to the power 0?", a: "1 (except 0⁰, which isn't defined)." },
    { q: "Simplify (x³)⁴", a: "x^{12} – multiply the powers." },
    { q: "Work out ({3/4})^{−2}", a: "({4/3})² = {16/9}" },
    { q: "Solve 8^{x} = 2", a: "8 = 2³, so 3x = 1 and x = {1/3}." },
    { q: "In a^{m/n}, which part is the root?", a: "The bottom number, n." }
  ],
  quiz: [
    { q: "Work out 25^{−1/2}", options: ["{1/5}", "−5", "5", "−{1/5}"], answer: 0, explain: "√25 = 5, and the minus means one over." },
    { q: "Work out 16^{3/4}", options: ["8", "12", "64", "{3/64}"], answer: 0, explain: "The 4th root of 16 is 2, and 2³ = 8." },
    { q: "Simplify x⁵ × x^{−2}", options: ["x³", "x^{−10}", "x⁷", "x^{−3}"], answer: 0, explain: "Add the powers: 5 + (−2) = 3." },
    { q: "Work out 2^{−3}", options: ["{1/8}", "−8", "−6", "{1/6}"], answer: 0, explain: "2^{−3} = {1/2³} = {1/8}." },
    { q: "Solve 9^{x} = 27", options: ["x = {3/2}", "x = 3", "x = {2/3}", "x = 18"], answer: 0, explain: "9 = 3² and 27 = 3³, so 2x = 3 and x = {3/2}." },
    { type: "tf", q: "5⁰ = 0", answer: false, explain: "Anything (except 0) to the power 0 is 1." },
    { type: "match", q: "Match each to its value.", pairs: [["8^{1/3}", "2"], ["8^{−1}", "{1/8}"], ["8^{2/3}", "4"], ["8^{0}", "1"]], explain: "Root first, then the power, then flip if it's negative." }
  ],
  exam: [
    { q: "(a) Find the value of 64^{−2/3}  (b) Simplify fully (27x⁶)^{1/3}", marks: 4,
      points: ["(a) ∛64 = 4 (or 4² = 16)", "(a) {1/16}", "(b) 3 (cube root of 27)", "(b) x² – so 3x²"],
      model: "(a) ∛64 = 4, 4² = 16, then one over: {1/16}. (b) ∛27 = 3 and (x⁶)^{1/3} = x², so 3x²." },
    { q: "Solve 4^{x+1} = 8^{x}. Show clear algebraic working.", marks: 3,
      points: ["Writes both as powers of 2: 2^{2(x+1)} = 2^{3x}", "2x + 2 = 3x", "x = 2"],
      model: "4^{x+1} = (2²)^{x+1} = 2^{2x+2} and 8^{x} = 2^{3x}. So 2x + 2 = 3x, giving x = 2." }
  ],
  words: [
    { w: "index", syl: "in-dex", def: "A power, like the 3 in 2³. The plural is indices." },
    { w: "indices", syl: "in-di-ces", say: "in-di-sees", def: "More than one index (power)." },
    { w: "reciprocal", syl: "re-cip-ro-cal", def: "One over a number. The reciprocal of 5 is {1/5}." },
    { w: "exponent", syl: "ex-po-nent", def: "Another word for power or index." }
  ]
});

/* ================================================================ 1.4 Surds */
const SQF = [2, 3, 5, 6, 7, 10, 11];
secs.push({
  id: "surds", code: "1.4", group: "Number", icon: "√", title: "Surds",
  notes: [
    { h: "What a surd is",
      p: ["A **surd** is a square root that isn't a whole number, like √2 or √7. Leaving an answer as a surd keeps it **exact**."],
      eq: ["√a × √b = √(ab)", "√a ÷ √b = √({a/b})", "√a × √a = a"],
      tip: "√a + √b is **not** √(a + b). Check: √9 + √16 = 3 + 4 = 7, but √25 = 5." },
    { h: "Simplifying surds",
      p: ["Split the number into a **square number** times something else. Use the biggest square number you can."],
      eq: ["√72 = √36 × √2 = 6√2", "√50 = √25 × √2 = 5√2", "√12 + √27 = 2√3 + 3√3 = 5√3"],
      tip: "Square numbers to look for: 4, 9, 16, 25, 36, 49, 64, 81, 100." },
    { h: "Expanding brackets with surds",
      p: ["Expand like normal brackets. Remember √3 × √3 = 3."],
      eq: ["(2 + √3)(4 − √3) = 8 − 2√3 + 4√3 − 3 = 5 + 2√3", "(√5 + 1)(√5 − 1) = 5 − 1 = 4"],
      tip: "(a + √b)(a − √b) = a² − b. The surds cancel out – this is the trick for rationalising." },
    { h: "Rationalising the denominator",
      p: ["Get rid of the surd on the **bottom** of a fraction by multiplying top and bottom by the right thing."],
      eq: ["{6/√3} = {6√3/3} = 2√3", "{4/(√5−1)} × {(√5+1)/(√5+1)} = {4(√5+1)/4} = √5 + 1"],
      tip: "If the bottom is √b, multiply by √b. If it is a + √b, multiply by a − √b (swap the sign)." }
  ],
  practice: [
    { title: "Simplify a surd", gen() {
      const o = ri(2, 7), k = pick(SQF), N = o * o * k;
      return { type: 'expr', vars: [], q: `Simplify **√${N}**. Write it as a√b.`, a: sq(o, k), form: surdForm, keys: ['√'],
        hint: `Look for the biggest square number that divides ${N}.`,
        steps: [`The biggest square number that divides ${N} is ${o * o}.`, `√${N} = √${o * o} × √${k}`, `= **${sq(o, k)}**`] };
    } },
    { title: "Add and subtract surds", gen() {
      const k = pick([2, 3, 5, 6, 7]), a = ri(1, 6), c = ri(1, 6), minus = Math.random() < 0.35;
      if (a === c && minus) return null;
      const A = a * a * k, C = c * c * k, tot = minus ? a - c : a + c;
      return { type: 'expr', vars: [], q: `Simplify **√${A} ${minus ? '−' : '+'} √${C}**`, a: sq(tot, k), form: surdForm, keys: ['√'],
        steps: [`Simplify each surd first: √${A} = ${sq(a, k)} and √${C} = ${sq(c, k)}`, `Now they are like terms: ${sq(a, k)} ${minus ? '−' : '+'} ${sq(c, k)} = **${sq(tot, k)}**`] };
    } },
    { title: "Expand brackets with surds", gen() {
      const k = pick([2, 3, 5, 7]), t = ri(1, 3);
      if (t === 3) { const a = ri(1, 6); const ans = n(a * a - k);
        return { type: 'expr', vars: [], q: `Expand and simplify **(${a} + √${k})(${a} − √${k})**`, a: ans, keys: ['√', '(', ')'], show: ans,
          steps: [`${a} × ${a} = ${a * a}, ${a} × (−√${k}) = −${a}√${k}, √${k} × ${a} = +${a}√${k}, √${k} × (−√${k}) = −${k}`, `The surd terms cancel: ${a * a} − ${k} = **${ans}**`] }; }
      const a = ri(1, 6), c = t === 2 ? a : rnz(-5, 6), s2 = t === 2 ? 1 : pick([1, -1]);
      // (a + √k)(c + s2·√k) = ac + s2·k + (a·s2 + c)√k
      const whole = a * c + s2 * k, rt = a * s2 + c;
      const ans = (whole ? n(whole) : '') + (rt ? (whole ? (rt < 0 ? ' − ' : ' + ') + sq(Math.abs(rt), k) : sq(rt, k)) : '') || '0';
      const q2 = t === 2 ? `(${a} + √${k})²` : `(${a} + √${k})(${c < 0 ? '−' + Math.abs(c) : c} ${s2 < 0 ? '−' : '+'} √${k})`;
      return { type: 'expr', vars: [], q: `Expand and simplify **${q2}**`, a: ans.replace(/\s/g, ''), show: ans, simplest: true, keys: ['√', '(', ')'],
        hint: `Multiply every term in the first bracket by every term in the second. √${k} × √${k} = ${k}.`,
        steps: [`${a} × ${b(c)} = ${n(a * c)}`, `${a} × ${s2 < 0 ? '(−√' + k + ')' : '√' + k} = ${s2 < 0 ? '−' : ''}${a}√${k}`, `√${k} × ${b(c)} = ${n(c)}√${k}`, `√${k} × ${s2 < 0 ? '(−√' + k + ')' : '√' + k} = ${n(s2 * k)}`, `Collect: ${n(a * c)} ${s2 * k < 0 ? '−' : '+'} ${k} = ${n(whole)} and ${n(a * s2)}√${k} ${c < 0 ? '−' : '+'} ${Math.abs(c)}√${k} = ${n(rt)}√${k}`, `Answer: **${ans}**`] };
    } },
    { title: "Rationalise the denominator", gen() {
      if (Math.random() < 0.55) {
        const k = pick([2, 3, 5, 6, 7]), top = ri(1, 4) * pick([1, k]) * pick([1, 2, 3]);
        const g = gcd(top, k), N = top / g, Dn = k / g; // top/√k = top√k/k
        const ans = Dn === 1 ? sq(N, k) : `${N === 1 ? '' : N}√${k}/${Dn}`;
        return { type: 'expr', vars: [], q: `Rationalise the denominator of **{${top}/√${k}}**. Simplify your answer.`, a: ans, form: surdForm, keys: ['√', '/'], show: Dn === 1 ? ans : `{${N === 1 ? '' : N}√${k}/${Dn}}`,
          say: `Rationalise the denominator of ${top} over root ${k}.`,
          steps: [`Multiply top and bottom by √${k}: {${top}√${k}/${k}}`, Dn === 1 ? `${top} ÷ ${k} = ${N}, so the answer is **${ans}**` : g > 1 ? `Simplify (÷ ${g}): **{${N === 1 ? '' : N}√${k}/${Dn}}**` : `This can't be simplified: **{${top}√${k}/${k}}**`] };
      }
      // top / (√p + q) = k(√p − q) when top = k(p − q²)
      const p = pick([2, 3, 5, 6, 7, 10, 11]), q = rnz(-3, 3), d = p - q * q;
      if (!d || Math.abs(d) > 9) return null;
      const k = ri(1, 3), top = k * d;
      if (top < 0) return null;
      const den = `√${p} ${q < 0 ? '−' : '+'} ${Math.abs(q)}`, conj = `√${p} ${q < 0 ? '+' : '−'} ${Math.abs(q)}`;
      const ans = `${k === 1 ? '' : k}√${p} ${q < 0 ? '+' : '−'} ${Math.abs(k * q)}`;
      return { type: 'expr', vars: [], q: `Rationalise the denominator of **{${top}/(${den.replace(/ /g, '')})}**. Simplify your answer.`, a: ans.replace(/\s/g, ''), form: surdForm, show: ans, keys: ['√', '/', '(', ')'],
        say: `Rationalise the denominator of ${top} over, bracket, ${den}.`,
        hint: `Multiply top and bottom by ${conj} – the same numbers with the sign swapped.`,
        steps: [`Multiply top and bottom by (${conj})`, `Bottom: (${den})(${conj}) = ${p} − ${q * q} = ${d}`, `Top: ${top}(${conj})`, `${top} ÷ ${d} = ${k}, so the answer is **${ans}**`] };
    } }
  ],
  cards: [
    { q: "What is a surd?", a: "A root that isn't a whole number, like √2. It is left like that to stay exact." },
    { q: "Simplify √48", a: "√16 × √3 = 4√3" },
    { q: "Simplify √8 + √18", a: "2√2 + 3√2 = 5√2" },
    { q: "Work out √6 × √6", a: "6" },
    { q: "Work out √2 × √8", a: "√16 = 4" },
    { q: "Rationalise {1/√5}", a: "{√5/5}" },
    { q: "What do you multiply by to rationalise {1/(3+√2)}?", a: "(3 − √2) on the top and the bottom." },
    { q: "Expand (√3 + 1)(√3 − 1)", a: "3 − 1 = 2" },
    { q: "Is √9 a surd?", a: "No – √9 = 3, a whole number." }
  ],
  quiz: [
    { q: "Simplify √75", options: ["5√3", "3√5", "25√3", "15√5"], answer: 0, explain: "75 = 25 × 3, and √25 = 5." },
    { q: "Simplify 3√2 × 4√2", options: ["24", "12√2", "7√2", "12√4"], answer: 0, explain: "3 × 4 = 12 and √2 × √2 = 2, so 24." },
    { q: "Rationalise {10/√2}", options: ["5√2", "10√2", "{√2/5}", "20"], answer: 0, explain: "{10√2/2} = 5√2." },
    { q: "Expand (1 + √3)²", options: ["4 + 2√3", "4", "1 + 3", "4 + √3"], answer: 0, explain: "1 + 2√3 + 3 = 4 + 2√3." },
    { q: "√20 + √45 =", options: ["5√5", "√65", "13√5", "6√5"], answer: 0, explain: "2√5 + 3√5 = 5√5." },
    { type: "tf", q: "√4 + √9 = √13", answer: false, explain: "√4 + √9 = 2 + 3 = 5. You can't add the numbers inside the roots." }
  ],
  exam: [
    { q: "Show that (3 + √5)(3 − √5) = 4", marks: 2,
      points: ["Expands to 9 − 3√5 + 3√5 − 5", "Simplifies to 4"],
      model: "(3 + √5)(3 − √5) = 9 − 3√5 + 3√5 − 5 = 9 − 5 = 4." },
    { q: "Rationalise the denominator and simplify fully {14/(3−√2)}.", marks: 3,
      points: ["Multiplies top and bottom by (3 + √2)", "Denominator 9 − 2 = 7", "2(3 + √2) = 6 + 2√2"],
      model: "Multiply by {(3+√2)/(3+√2)}. Bottom: 9 − 2 = 7. Top: 14(3 + √2). So {14(3+√2)/7} = 2(3 + √2) = 6 + 2√2." },
    { q: "A rectangle is (5 + √3) cm long and (5 − √3) cm wide. Find its area. Give your answer as a whole number.", marks: 2,
      points: ["(5 + √3)(5 − √3) written", "25 − 3 = 22 cm²"],
      model: "Area = (5 + √3)(5 − √3) = 25 − 3 = 22 cm²." }
  ],
  words: [
    { w: "surd", syl: "surd", def: "A root that is not a whole number, left as √." },
    { w: "rationalise", syl: "ra-tion-al-ise", say: "rash-on-al-ise", def: "Remove the surd from the bottom of a fraction." },
    { w: "denominator", syl: "de-nom-in-a-tor", def: "The bottom number of a fraction." },
    { w: "irrational", syl: "ir-ra-tion-al", say: "ir-rash-on-al", def: "A number that can't be written as a fraction, like √2 or π." }
  ]
});

/* ================================================================ 1.5 Sets */
secs.push({
  id: "sets", code: "1.5", group: "Number", icon: "⭕", title: "Sets and Venn diagrams",
  notes: [
    { h: "Set notation",
      table: { head: ["Symbol", "Means"], rows: [["ℰ", "the universal set – everything we are looking at"], ["A ∩ B", "A **intersection** B – in A **and** in B"], ["A ∪ B", "A **union** B – in A **or** B (or both)"], ["A′", "the **complement** of A – **not** in A"], ["x ∈ A", "x is a member of A"], ["n(A)", "the number of members in A"], ["∅", "the empty set – nothing in it"], ["A ⊂ B", "A is a **subset** of B – all of A is inside B"]] },
      tip: "∩ looks like an n – think 'a**n**d'. ∪ looks like a u – think 'yo**u** or me'." },
    { h: "Venn diagrams",
      diagram: "n_venn", caption: "The shaded part is A ∩ B. Here n(A) = 10, n(B) = 8, n(A ∩ B) = 3, n(A ∪ B) = 15 and n(ℰ) = 17.",
      p: ["Fill a Venn diagram from the **middle outwards**: the overlap first, then the rest of each circle, then the outside."],
      tip: "Check at the end: all the numbers should add up to n(ℰ)." },
    { h: "Probability from a Venn diagram",
      p: ["Probability = number in the part you want ÷ total number."],
      eq: ["P(A ∩ B) = {3/17}", "P(A′) = {7/17}"] }
  ],
  practice: [
    { title: "Read a Venn diagram", gen() {
      const v = [ri(2, 15), ri(1, 9), ri(2, 15), ri(1, 9)], tot = v.reduce((x, y) => x + y);
      const asks = [["A ∪ B", v[0] + v[1] + v[2], 'Add everything inside either circle'], ["A′", v[2] + v[3], 'Add everything outside circle A'], ["A ∩ B′", v[0], 'In A but not in B: just the left part of A'],
        ["(A ∪ B)′", v[3], 'Outside both circles'], ["A′ ∩ B", v[2], 'In B but not in A'], ["B", v[1] + v[2], 'Everything inside circle B'], ["(A ∩ B)′", tot - v[1], 'Everything except the overlap']];
      const [lab, ans, how] = pick(asks);
      return { q: `Use the Venn diagram. Find **n(${lab})**.`, a: ans, svg: D.venn({ n: v.map(String), aria: `Venn diagram: ${v[0]} only in A, ${v[1]} in both, ${v[2]} only in B, ${v[3]} in neither` }),
        steps: [`${lab} means: ${how.toLowerCase()}.`, `n(${lab}) = **${ans}**`] };
    } },
    { title: "Fill in a Venn diagram", gen() {
      const both = ri(2, 9), oa = ri(3, 14), ob = ri(3, 14), none = ri(1, 8), A = oa + both, B = ob + both, T = oa + ob + both + none;
      const ctx = pick([['students', 'study French', 'study Spanish', 'study neither'], ['people', 'have a cat', 'have a dog', 'have neither'], ['students', 'play football', 'play tennis', 'play neither']]);
      const ask = pick(['both', 'none']);
      if (ask === 'both') return { q: `There are ${T} ${ctx[0]}. ${A} ${ctx[1]}, ${B} ${ctx[2]} and ${none} ${ctx[3]}. How many do **both**?`, a: both,
        svg: D.venn({ n: ['', 'x', '', String(none)], A: ctx[1].split(' ').pop(), B: ctx[2].split(' ').pop(), aria: 'Venn diagram with x in the overlap' }),
        hint: `Take away the ${none} who do neither. Then the two circles together hold ${T - none}.`,
        steps: [`In the circles: ${T} − ${none} = ${T - none}`, `${A} + ${B} = ${A + B}. That counts the overlap twice.`, `Both = ${A + B} − ${T - none} = **${both}**`] };
      return { q: `There are ${T} ${ctx[0]}. ${A} ${ctx[1]}, ${B} ${ctx[2]} and ${both} do both. How many ${ctx[3]}?`, a: none,
        svg: D.venn({ n: ['', String(both), '', '?'], A: ctx[1].split(' ').pop(), B: ctx[2].split(' ').pop(), aria: `Venn diagram with ${both} in the overlap` }),
        steps: [`Only the first: ${A} − ${both} = ${oa}. Only the second: ${B} − ${both} = ${ob}.`, `Inside the circles: ${oa} + ${both} + ${ob} = ${oa + both + ob}`, `Neither = ${T} − ${oa + both + ob} = **${none}**`] };
    } },
    { title: "List the members of a set", gen() {
      const top = pick([12, 15, 16, 20]), all = Array.from({ length: top }, (_, i) => i + 1);
      const defs = [['multiples of 3', x => x % 3 === 0], ['even numbers', x => x % 2 === 0], ['factors of ' + top, x => top % x === 0], ['prime numbers', x => x > 1 && all.filter(d => d > 1 && d < x && x % d === 0).length === 0], ['square numbers', x => Math.sqrt(x) % 1 === 0], ['multiples of 4', x => x % 4 === 0]];
      const [A, B] = shuffle(defs).slice(0, 2), op = pick(['∩', '∪']);
      const inA = all.filter(A[1]), inB = all.filter(B[1]), ans = all.filter(x => op === '∩' ? A[1](x) && B[1](x) : A[1](x) || B[1](x));
      if (!ans.length || ans.length > 10) return null;
      return { type: 'list', q: `ℰ = {whole numbers from 1 to ${top}}. A = {${A[0]}}, B = {${B[0]}}. List the members of **A ${op} B**. Put commas between them.`, a: ans, keys: [','],
        say: `The universal set is the whole numbers from 1 to ${top}. A is the ${A[0]}. B is the ${B[0]}. List the members of A ${op === '∩' ? 'intersection' : 'union'} B.`,
        steps: [`A = {${inA.join(', ')}}`, `B = {${inB.join(', ')}}`, op === '∩' ? 'A ∩ B means numbers in **both** lists.' : 'A ∪ B means numbers in **either** list (write each once).', `A ${op} B = **{${ans.join(', ')}}**`] };
    } }
  ],
  cards: [
    { q: "What does A ∩ B mean?", a: "Intersection: in A and in B (the overlap)." },
    { q: "What does A ∪ B mean?", a: "Union: in A or B or both." },
    { q: "What does A′ mean?", a: "The complement of A: everything not in A." },
    { q: "What does ℰ stand for?", a: "The universal set – everything being considered." },
    { q: "What does ∅ mean?", a: "The empty set – a set with nothing in it." },
    { q: "What does n(A) mean?", a: "The number of members in set A." },
    { q: "Where do you start filling a Venn diagram?", a: "In the middle – the overlap – then work outwards." },
    { q: "What does 5 ∈ A mean?", a: "5 is a member of set A." }
  ],
  quiz: [
    { q: "Which part is A ∩ B′?", options: ["In A but not in B", "In B but not in A", "In both", "In neither"], answer: 0, explain: "∩ means 'and'. In A and not in B." },
    { q: "A = {2, 4, 6, 8}, B = {1, 2, 3, 4}. What is A ∩ B?", options: ["{2, 4}", "{1, 2, 3, 4, 6, 8}", "{6, 8}", "∅"], answer: 0, explain: "Only 2 and 4 are in both." },
    { q: "A = {2, 4, 6, 8}, B = {1, 2, 3, 4}. What is n(A ∪ B)?", options: ["6", "8", "2", "4"], answer: 0, explain: "A ∪ B = {1, 2, 3, 4, 6, 8}, which has 6 members." },
    { q: "Which symbol means 'is a member of'?", options: ["∈", "∩", "∪", "⊂"], answer: 0, explain: "∈ means 'is a member of'." },
    { type: "tf", q: "(A ∪ B)′ is the region outside both circles.", answer: true, explain: "It is everything not in A or B." },
    { type: "match", q: "Match each symbol to its meaning.", pairs: [["∩", "and (intersection)"], ["∪", "or (union)"], ["′", "not (complement)"], ["∅", "empty set"]], explain: "These four come up in almost every sets question." }
  ],
  exam: [
    { q: "In a class of 32 students, 18 study History, 15 study Geography and 6 study both. (a) Draw a Venn diagram. (b) How many study neither? (c) A student is chosen at random. Find the probability they study History but not Geography.", marks: 5,
      points: ["(a) 6 in the overlap", "(a) 12 only History and 9 only Geography", "(b) 32 − 27 = 5", "(c) 12 as the numerator", "(c) {12/32} = {3/8}"],
      model: "Overlap 6. Only History 18 − 6 = 12. Only Geography 15 − 6 = 9. In circles: 27, so neither = 5. P(History not Geography) = {12/32} = {3/8}." },
    { q: "ℰ = {1, 2, 3, …, 10}. A = {even numbers}. B = {factors of 12}. List the members of (a) A ∩ B (b) A′ ∩ B", marks: 2,
      points: ["(a) {2, 4, 6}", "(b) {1, 3}"],
      model: "A = {2, 4, 6, 8, 10}, B = {1, 2, 3, 4, 6}. (a) A ∩ B = {2, 4, 6}. (b) A′ ∩ B is in B but not even: {1, 3}." }
  ],
  words: [
    { w: "intersection", syl: "in-ter-sec-tion", def: "The overlap: in both sets. Symbol ∩." },
    { w: "union", syl: "un-ion", def: "Everything in either set. Symbol ∪." },
    { w: "complement", syl: "com-ple-ment", def: "Everything not in the set. A′." },
    { w: "universal", syl: "u-ni-ver-sal", def: "The universal set ℰ holds everything being considered." },
    { w: "subset", syl: "sub-set", def: "A set whose members are all inside another set." }
  ]
});

/* ================================================================ 1.6 Percentages */
secs.push({
  id: "compound", code: "1.6", group: "Number", icon: "📈", title: "Compound interest and reverse percentages",
  notes: [
    { h: "Multipliers",
      p: ["A **multiplier** does a percentage change in one step."],
      table: { head: ["Change", "Multiplier"], rows: [["increase by 5%", "1.05"], ["increase by 17.5%", "1.175"], ["decrease by 5%", "0.95"], ["decrease by 30%", "0.7"]] },
      tip: "Increase: 1 + the percentage as a decimal. Decrease: 1 − the percentage as a decimal." },
    { h: "Compound interest and depreciation",
      p: ["With **compound interest**, the interest is added on each year, so next year's interest is worked out on a bigger amount. Use the multiplier once for every year."],
      eq: ["Amount = original × multiplier^{years}", "£2,000 at 3% for 4 years: 2000 × 1.03⁴ = £2,251.02", "A £15,000 car loses 12% a year. After 3 years: 15000 × 0.88³ = £10,222.08"],
      tip: "**Depreciation** means losing value. It uses a multiplier less than 1." },
    { h: "Reverse percentages",
      p: ["When you know the amount **after** the change, **divide** by the multiplier to get back to the original."],
      eq: ["After a 20% increase a price is £84. Original = 84 ÷ 1.2 = £70", "After a 15% reduction a coat is £68. Original = 68 ÷ 0.85 = £80"],
      tip: "Don't take the percentage of the new price! 20% of £84 is not the right amount to subtract." },
    { h: "Percentage change",
      eq: ["Percentage change = {change/original} × 100"],
      tip: "Always divide by the **original** amount." }
  ],
  practice: [
    { title: "Compound interest", gen() {
      const P = pick([500, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 6500]), rate = pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), yrs = ri(2, 6);
      const m = 1 + rate / 100, val = r(P * Math.pow(m, yrs), 2);
      return { q: `${cash(P)} is invested at **${rate}% compound interest** per year. How much is it worth after **${yrs} years**? Give your answer to the nearest penny.`, a: val, tol: 0.011, unit: '', show: money(val),
        steps: [`Multiplier for a ${rate}% increase: ${m}`, `${n(P)} × ${m}^{${yrs}} = ${n(P * Math.pow(m, yrs), 4)}…`, `To the nearest penny: **${money(val)}**`] };
    } },
    { title: "Depreciation", gen() {
      const P = pick([8000, 12000, 15000, 18000, 22000, 25000, 30000]), rate = pick([8, 10, 12, 15, 18, 20, 25]), yrs = ri(2, 5);
      const m = r(1 - rate / 100, 2), val = r(P * Math.pow(m, yrs), 2);
      return { q: `A car costs ${cash(P)}. It **loses ${rate}%** of its value each year. Work out its value after **${yrs} years**, to the nearest penny.`, a: val, tol: 0.011, show: money(val),
        steps: [`Losing ${rate}% leaves ${100 - rate}%, so the multiplier is ${m}`, `${n(P)} × ${m}^{${yrs}} = ${n(P * Math.pow(m, yrs), 4)}…`, `Value: **${money(val)}**`] };
    } },
    { title: "Reverse percentages", gen() {
      const up = Math.random() < 0.45, rate = pick(up ? [5, 10, 12, 15, 20, 25, 30, 40] : [10, 15, 20, 25, 30, 35, 40]);
      const orig = ri(4, 80) * 5, m = 1 + (up ? rate : -rate) / 100, now = r(orig * m, 2);
      if (Math.abs(now * 100 - Math.round(now * 100)) > 1e-6) return null;
      const ctx = up ? pick([`After a ${rate}% pay rise, Sam earns ${money(now)} a week.`, `A ticket price went up by ${rate}%. It now costs ${money(now)}.`]) : pick([`In a sale, prices are reduced by ${rate}%. A jacket costs ${money(now)} in the sale.`, `A bike lost ${rate}% of its value. It is now worth ${money(now)}.`]);
      return { q: `${ctx} What was the **original** amount?`, a: orig, tol: 0.005, show: money(orig),
        hint: `The new amount is ${up ? 100 + rate : 100 - rate}% of the original. Divide by ${m}.`,
        steps: [`The new amount is ${up ? 100 + rate : 100 - rate}% of the original, so the multiplier is ${m}`, `Original × ${m} = ${n(now, 2)}`, `Original = ${n(now, 2)} ÷ ${m} = **${money(orig)}**`] };
    } },
    { title: "Percentage change", gen() {
      const a = ri(20, 400), up = Math.random() < 0.5, c = up ? a + ri(5, Math.round(a * 0.8)) : a - ri(3, Math.round(a * 0.6));
      const pc = (c - a) / a * 100, ans = r(pc, 1);
      return { q: `A price changes from **${cash(a)}** to **${cash(c)}**. Work out the percentage ${up ? 'increase' : 'decrease'}. Give your answer to 1 decimal place.`, a: Math.abs(ans), tol: 0.051, unit: '%',
        steps: [`Change: ${n(c)} − ${n(a)} = ${n(c - a)}`, `Divide by the **original**: ${n(Math.abs(c - a))} ÷ ${n(a)} = ${n(Math.abs(c - a) / a, 5)}…`, `× 100 = **${n(Math.abs(ans), 1)}%**`] };
    } }
  ],
  cards: [
    { q: "Multiplier for a 7% increase?", a: "1.07" },
    { q: "Multiplier for a 7% decrease?", a: "0.93" },
    { q: "Formula for compound interest?", a: "Amount = original × (multiplier)^{years}" },
    { q: "What is depreciation?", a: "Losing value over time, like a car getting older." },
    { q: "After a 25% increase, a price is £150. How do you find the original?", a: "150 ÷ 1.25 = £120" },
    { q: "Percentage change formula?", a: "{change/original} × 100" },
    { q: "Why is compound interest more than simple interest?", a: "Each year's interest also earns interest." }
  ],
  quiz: [
    { q: "£400 is invested at 5% compound interest. What is it worth after 2 years?", options: ["£441", "£440", "£420", "£410"], answer: 0, explain: "400 × 1.05² = £441." },
    { q: "A TV costs £360 after a 10% reduction. What was the original price?", options: ["£400", "£396", "£324", "£390"], answer: 0, explain: "360 ÷ 0.9 = £400." },
    { q: "Which multiplier reduces an amount by 12%?", options: ["0.88", "0.12", "1.12", "0.988"], answer: 0, explain: "100% − 12% = 88% = 0.88." },
    { q: "A house value rises from £200,000 to £230,000. Percentage increase?", options: ["15%", "30%", "13%", "23%"], answer: 0, explain: "30,000 ÷ 200,000 × 100 = 15%." },
    { type: "tf", q: "Increasing by 10% and then decreasing by 10% gets you back to where you started.", answer: false, explain: "1.1 × 0.9 = 0.99, so you end up 1% lower." }
  ],
  exam: [
    { q: "Jo invests £6,000 for 3 years at 2.5% per year compound interest. Work out the total interest earned.", marks: 3,
      points: ["Uses 1.025", "6000 × 1.025³ = 6461.34", "Interest = £461.34"],
      model: "6000 × 1.025³ = £6,461.34 (to the nearest penny). Interest = 6461.34 − 6000 = £461.34." },
    { q: "The price of a phone was reduced by 18%. The sale price is £430.50. Work out the original price.", marks: 3,
      points: ["100 − 18 = 82%", "430.50 ÷ 0.82", "£525"],
      model: "The sale price is 82% of the original. 430.50 ÷ 0.82 = £525." },
    { q: "A population of bacteria grows by 30% every hour. How many hours until it is more than 4 times the starting size?", marks: 2,
      points: ["Tries powers of 1.3 (1.3⁵ = 3.71, 1.3⁶ = 4.83)", "6 hours"],
      model: "1.3⁵ = 3.71… (less than 4) and 1.3⁶ = 4.83… (more than 4). So after 6 hours." }
  ],
  words: [
    { w: "compound", syl: "com-pound", def: "Compound interest is added on each year, so it grows faster." },
    { w: "depreciation", syl: "de-pre-ci-a-tion", say: "de-pree-shee-ay-shun", def: "Losing value over time." },
    { w: "multiplier", syl: "mul-ti-pli-er", def: "The number you multiply by to make a percentage change." },
    { w: "interest", syl: "in-ter-est", def: "Money paid on savings or charged on a loan." }
  ]
});

/* ================================================================ 1.8 Bounds */
secs.push({
  id: "bounds", code: "1.8", group: "Number", icon: "↔️", title: "Upper and lower bounds",
  notes: [
    { h: "Bounds of a rounded number",
      p: ["When a number has been rounded, the real value could be up to **half a unit** either side."],
      eq: ["7 cm to the nearest cm: 6.5 ≤ length < 7.5", "3.4 kg to 1 d.p.: 3.35 ≤ mass < 3.45", "200 m to the nearest 10 m: 195 ≤ d < 205"],
      tip: "Find the 'unit' it was rounded to, halve it, then add and subtract." },
    { h: "Bounds in calculations",
      table: { head: ["To get the biggest answer", "To get the smallest answer"], rows: [["a + b: UB + UB", "LB + LB"], ["a − b: UB − LB", "LB − UB"], ["a × b: UB × UB", "LB × LB"], ["a ÷ b: UB ÷ LB", "LB ÷ UB"]] },
      tip: "For dividing and subtracting, **mix** them: to make the answer big, the second number must be **small**." },
    { h: "Giving an answer to a suitable accuracy",
      p: ["Work out the upper and lower bound of the answer. Round both. Where they **agree**, that is the accuracy you can trust."],
      eq: ["UB = 4.237, LB = 4.181 → both round to 4.2 (1 d.p.)"] }
  ],
  practice: [
    { title: "Bounds of a measurement", gen() {
      const kind = pick(['nearest', 'dp', 'sf']);
      let val, half, desc;
      const unit = pick(['cm', 'kg', 'm', 'litres', 'seconds']);
      if (kind === 'nearest') { const u = pick([1, 5, 10, 100]); val = ri(2, 90) * u; half = u / 2; desc = `to the nearest ${u === 1 ? (unit === 'litres' ? 'litre' : unit === 'seconds' ? 'second' : unit) : u + ' ' + unit}`; }
      else if (kind === 'dp') { const dp = pick([1, 2]); val = r(ri(11, 999) / Math.pow(10, dp), dp); half = 0.5 / Math.pow(10, dp); desc = `to ${dp} decimal place${dp > 1 ? 's' : ''}`; }
      else { val = ri(11, 99) * pick([1, 10, 100]); const sig = Math.pow(10, Math.floor(Math.log10(val)) - 1); half = sig / 2; desc = 'to 2 significant figures'; }
      const upper = Math.random() < 0.5, ans = r(val + (upper ? half : -half), 6);
      return { q: `A length is **${n(val)} ${unit}** ${desc}. Write down the **${upper ? 'upper' : 'lower'} bound**.`.replace('A length', unit === 'kg' ? 'A mass' : unit === 'litres' ? 'A volume' : unit === 'seconds' ? 'A time' : 'A length'), a: ans, unit,
        steps: [`It was rounded ${desc}. Half of that is ${n(half)}.`, `${upper ? 'Upper' : 'Lower'} bound = ${n(val)} ${upper ? '+' : '−'} ${n(half)} = **${n(ans)}**`] };
    } },
    { title: "Bounds in a calculation", gen() {
      const t = ri(1, 3), upper = Math.random() < 0.5, B = upper ? 'upper' : 'lower';
      if (t === 1) { const l = ri(5, 30), w = ri(3, 20), ans = upper ? (l + 0.5) * (w + 0.5) : (l - 0.5) * (w - 0.5);
        return { q: `A rectangle is ${l} cm long and ${w} cm wide, both to the nearest cm. Work out the **${B} bound** of its area.`, a: ans, unit: 'cm²',
          steps: [`Bounds: length ${l - 0.5} to ${l + 0.5}, width ${w - 0.5} to ${w + 0.5}`, `${B === 'upper' ? 'Biggest area: UB × UB' : 'Smallest area: LB × LB'}`, `${upper ? l + 0.5 : l - 0.5} × ${upper ? w + 0.5 : w - 0.5} = **${n(ans)} cm²**`] }; }
      if (t === 2) { const d = ri(8, 40) * 10, tm = r(ri(80, 400) / 10, 1), dU = d + 5, dL = d - 5, tU = tm + 0.05, tL = tm - 0.05, ans = upper ? dU / tL : dL / tU;
        return { q: `A runner goes ${d} m (to the nearest 10 m) in ${n(tm, 1)} seconds (to 1 d.p.). Work out the **${B} bound** of the speed. Give your answer to 3 significant figures.`, a: ans, tol: 0.006, rel: true, unit: 'm/s', show: sfAns(ans, 3),
          hint: upper ? 'Biggest speed: biggest distance ÷ smallest time.' : 'Smallest speed: smallest distance ÷ biggest time.',
          steps: [`Distance: ${dL} to ${dU} m. Time: ${n(tL, 2)} to ${n(tU, 2)} s.`, upper ? 'Biggest speed = UB of distance ÷ LB of time' : 'Smallest speed = LB of distance ÷ UB of time', `${upper ? dU : dL} ÷ ${n(upper ? tL : tU, 2)} = ${n(ans, 5)}… = **${sfAns(ans, 3)} m/s**`] }; }
      const a = ri(30, 90), c = ri(5, a - 10), ans = upper ? a + 0.5 - (c - 0.5) : a - 0.5 - (c + 0.5);
      return { q: `A rope is ${a} m long. A piece ${c} m long is cut off. Both lengths are to the nearest metre. Work out the **${B} bound** of the length left.`, a: ans, unit: 'm',
        steps: [upper ? 'Biggest left: UB of the rope − LB of the piece.' : 'Smallest left: LB of the rope − UB of the piece.', `${upper ? a + 0.5 : a - 0.5} − ${upper ? c - 0.5 : c + 0.5} = **${n(ans)} m**`] };
    } }
  ],
  cards: [
    { q: "5.6 m to 1 d.p. – bounds?", a: "5.55 ≤ x < 5.65" },
    { q: "400 to the nearest 100 – bounds?", a: "350 ≤ x < 450" },
    { q: "Upper bound of a ÷ b?", a: "Upper bound of a ÷ lower bound of b." },
    { q: "Lower bound of a − b?", a: "Lower bound of a − upper bound of b." },
    { q: "Upper bound of a × b?", a: "Upper bound of a × upper bound of b." },
    { q: "Why is it 'x < 7.5' not 'x ≤ 7.5'?", a: "7.5 would round up to 8, so it isn't included." },
    { q: "How do you choose a suitable accuracy for an answer?", a: "Round the upper and lower bounds. Use the accuracy where they agree." }
  ],
  quiz: [
    { q: "A mass is 2.4 kg to 1 d.p. What is its lower bound?", options: ["2.35 kg", "2.3 kg", "2.45 kg", "2.39 kg"], answer: 0, explain: "Half of 0.1 is 0.05. 2.4 − 0.05 = 2.35." },
    { q: "A time is 30 s to the nearest 5 s. What is its upper bound?", options: ["32.5 s", "35 s", "30.5 s", "34 s"], answer: 0, explain: "Half of 5 is 2.5. 30 + 2.5 = 32.5." },
    { q: "Density = mass ÷ volume. For the upper bound of density, use…", options: ["UB mass ÷ LB volume", "UB mass ÷ UB volume", "LB mass ÷ LB volume", "LB mass ÷ UB volume"], answer: 0, explain: "Big top, small bottom gives the biggest answer." },
    { q: "A square has side 6 cm to the nearest cm. Upper bound of its area?", options: ["42.25 cm²", "36 cm²", "49 cm²", "42 cm²"], answer: 0, explain: "6.5² = 42.25." },
    { type: "tf", q: "The upper bound of a − b is UB of a − UB of b.", answer: false, explain: "It is UB of a − LB of b: take away as little as possible." }
  ],
  exam: [
    { q: "a = 6.8 correct to 1 d.p. and b = 2.4 correct to 1 d.p. Work out the upper bound of {a/b}. Show your working.", marks: 3,
      points: ["Uses 6.85 or 2.35", "6.85 ÷ 2.35", "2.9148… (accept 2.91)"],
      model: "UB of a = 6.85, LB of b = 2.35. Upper bound of {a/b} = 6.85 ÷ 2.35 = 2.9148…" },
    { q: "A car travels 140 km (to the nearest 10 km) in 1.6 hours (to 1 d.p.). Work out the average speed to a suitable degree of accuracy. Give a reason.", marks: 5,
      points: ["Bounds 135, 145 and 1.55, 1.65", "UB = 145 ÷ 1.55 = 93.5…", "LB = 135 ÷ 1.65 = 81.8…", "Both round to 90 (1 s.f.)", "Reason: UB and LB agree to 1 s.f."],
      model: "UB speed = 145 ÷ 1.55 = 93.5… km/h. LB speed = 135 ÷ 1.65 = 81.8… km/h. Both round to 90 km/h to 1 significant figure, so the speed is 90 km/h." }
  ],
  words: [
    { w: "bound", syl: "bound", def: "The biggest (upper) or smallest (lower) a rounded value could be." },
    { w: "accuracy", syl: "ac-cur-a-cy", def: "How exact a number is, e.g. to 1 d.p." },
    { w: "significant", syl: "sig-nif-i-cant", def: "Significant figures count from the first non-zero digit." }
  ]
});

/* ================================================================ 1.9 Standard form */
const stdOf = x => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-12); let a = r(x / Math.pow(10, e), 6); if (Math.abs(a) >= 10) return [r(a / 10, 6), e + 1]; return [a, e]; };
secs.push({
  id: "stdform", code: "1.9", group: "Number", icon: "🔬", title: "Standard form",
  notes: [
    { h: "Writing numbers in standard form",
      p: ["**Standard form** is A × 10^{n}, where A is **at least 1 and less than 10**, and n is a whole number."],
      eq: ["45,000 = 4.5 × 10^{4}", "0.000 72 = 7.2 × 10^{−4}", "3.06 × 10^{5} = 306,000"],
      tip: "Big numbers have a **positive** power. Small numbers (less than 1) have a **negative** power." },
    { h: "Multiplying and dividing",
      p: ["Multiply (or divide) the number parts. Add (or subtract) the powers. Then fix the answer if the first part is not between 1 and 10."],
      eq: ["(3 × 10^{5}) × (4 × 10^{3}) = 12 × 10^{8} = 1.2 × 10^{9}", "(6 × 10^{7}) ÷ (8 × 10^{2}) = 0.75 × 10^{5} = 7.5 × 10^{4}"] },
    { h: "Adding and subtracting",
      p: ["Change both to ordinary numbers (or to the same power of 10) first."],
      eq: ["3.2 × 10^{4} + 5 × 10^{3} = 32,000 + 5,000 = 37,000 = 3.7 × 10^{4}"],
      tip: "On a calculator, use the ×10ˣ (or EXP) button. Type 3.2 ×10ˣ 4, not 3.2 × 10 ^ 4 without brackets." }
  ],
  practice: [
    { title: "Write in standard form", gen() {
      const big = Math.random() < 0.5, a = r(ri(11, 99) / 10 + (Math.random() < 0.3 ? ri(1, 9) / 100 : 0), 2), e = big ? ri(3, 9) : -ri(2, 7);
      const x = a * Math.pow(10, e), ordinary = big ? n(x) : x.toFixed(-e + 2).replace(/0+$/, '');
      return { type: 'expr', vars: [], q: `Write **${ordinary}** in standard form.`, a: `${a}×10^${e}`, show: stdShow(a, e), form: stdForm, keys: ['×10^'],
        hint: `Put the decimal point after the first non-zero digit (${a}). Then count how many places it moved.`,
        steps: [`The first part must be between 1 and 10: ${n(a)}`, big ? `The point moves ${e} places, and the number is big, so the power is ${e}` : `The point moves ${-e} places, and the number is less than 1, so the power is −${-e}`, `Answer: **${stdShow(a, e)}**`] };
    } },
    { title: "Multiply and divide", gen() {
      const a = ri(11, 95) / 10, c = ri(11, 95) / 10, e1 = rnz(-5, 9), e2 = rnz(-5, 9), div = Math.random() < 0.4;
      const val = div ? a / c * Math.pow(10, e1 - e2) : a * c * Math.pow(10, e1 + e2);
      if (div && Math.abs(r(a / c, 4) - a / c) > 1e-9) return null;
      const [A, E] = stdOf(val), raw = div ? r(a / c, 4) : r(a * c, 4), rawE = div ? e1 - e2 : e1 + e2;
      return { type: 'expr', vars: [], q: `Work out **(${n(a)} × 10^{${n(e1)}}) ${div ? '÷' : '×'} (${n(c)} × 10^{${n(e2)}})**. Give your answer in standard form.`, a: `${A}×10^${E}`, show: stdShow(A, E), form: stdForm, keys: ['×10^'],
        steps: [`Number parts: ${n(a)} ${div ? '÷' : '×'} ${n(c)} = ${n(raw)}`, `Powers: ${n(e1)} ${div ? '−' : '+'} ${b(e2)} = ${n(rawE)}`, raw >= 10 || raw < 1 ? `${n(raw)} × 10^{${n(rawE)}} isn't standard form yet, so adjust: **${stdShow(A, E)}**` : `Answer: **${stdShow(A, E)}**`] };
    } },
    { title: "Add and subtract", gen() {
      const a = ri(11, 95) / 10, c = ri(11, 95) / 10, e1 = ri(3, 7), e2 = e1 - ri(0, 2), minus = Math.random() < 0.35;
      const x = a * Math.pow(10, e1), y = c * Math.pow(10, e2), val = minus ? x - y : x + y;
      if (val <= 0) return null;
      const [A, E] = stdOf(val);
      return { type: 'expr', vars: [], q: `Work out **${n(a)} × 10^{${e1}} ${minus ? '−' : '+'} ${n(c)} × 10^{${e2}}**. Give your answer in standard form.`, a: `${A}×10^${E}`, show: stdShow(A, E), form: stdForm, keys: ['×10^'],
        steps: [`As ordinary numbers: ${n(x)} ${minus ? '−' : '+'} ${n(y)}`, `= ${n(val)}`, `In standard form: **${stdShow(A, E)}**`] };
    } },
    { title: "Change to an ordinary number", gen() {
      const a = r(ri(11, 99) / 10 + (Math.random() < 0.3 ? ri(1, 9) / 100 : 0), 2), e = rnz(-5, 7);
      const x = r(a * Math.pow(10, e), 8);
      return { q: `Write **${n(a)} × 10^{${n(e)}}** as an ordinary number.`, a: x,
        steps: [e > 0 ? `Move the decimal point ${e} place${e > 1 ? 's' : ''} to the right (make it bigger).` : `Move the decimal point ${-e} place${e < -1 ? 's' : ''} to the left (make it smaller).`, `Answer: **${n(x)}**`] };
    } }
  ],
  cards: [
    { q: "What is standard form?", a: "A × 10^{n} where 1 ≤ A < 10 and n is a whole number." },
    { q: "Write 6,300,000 in standard form.", a: "6.3 × 10^{6}" },
    { q: "Write 0.0045 in standard form.", a: "4.5 × 10^{−3}" },
    { q: "Is 23 × 10^{4} in standard form?", a: "No – 23 is not less than 10. It is 2.3 × 10^{5}." },
    { q: "(2 × 10^{3}) × (4 × 10^{5}) = ?", a: "8 × 10^{8}" },
    { q: "(9 × 10^{8}) ÷ (3 × 10^{2}) = ?", a: "3 × 10^{6}" },
    { q: "Small numbers in standard form have a … power?", a: "Negative power." }
  ],
  quiz: [
    { q: "Write 0.000 38 in standard form.", options: ["3.8 × 10^{−4}", "3.8 × 10^{4}", "38 × 10^{−5}", "3.8 × 10^{−5}"], answer: 0, explain: "The point moves 4 places, and it is a small number." },
    { q: "Work out (5 × 10^{4}) × (6 × 10^{3}). Answer in standard form.", options: ["3 × 10^{8}", "30 × 10^{7}", "3 × 10^{7}", "11 × 10^{7}"], answer: 0, explain: "5 × 6 = 30, powers 4 + 3 = 7: 30 × 10^{7} = 3 × 10^{8}." },
    { q: "Which is the biggest?", options: ["2.1 × 10^{5}", "9.9 × 10^{4}", "8 × 10^{−6}", "1.5 × 10^{5}"], answer: 0, explain: "Compare powers first; then 2.1 > 1.5." },
    { q: "4.02 × 10^{3} as an ordinary number is…", options: ["4020", "402", "40.2", "4002"], answer: 0, explain: "Move the point 3 places right." },
    { type: "tf", q: "0.5 × 10^{3} is in standard form.", answer: false, explain: "0.5 is less than 1. It should be 5 × 10^{2}." }
  ],
  exam: [
    { q: "The mass of a proton is 1.67 × 10^{−27} kg. The mass of an electron is 9.11 × 10^{−31} kg. How many times heavier is a proton than an electron? Give your answer to 3 significant figures.", marks: 2,
      points: ["Divides 1.67 × 10^{−27} by 9.11 × 10^{−31}", "1830 (or 1.83 × 10^{3})"],
      model: "(1.67 × 10^{−27}) ÷ (9.11 × 10^{−31}) = 1833.15… ≈ 1830 times." },
    { q: "x = 4 × 10^{n}, where n is an integer. Write x² in standard form, in terms of n.", marks: 2,
      points: ["16 × 10^{2n}", "1.6 × 10^{2n+1}"],
      model: "x² = 16 × 10^{2n} = 1.6 × 10 × 10^{2n} = 1.6 × 10^{2n+1}." }
  ],
  words: [
    { w: "standard", syl: "stan-dard", def: "Standard form: A × 10^{n} with A from 1 up to 10." },
    { w: "integer", syl: "in-te-ger", say: "in-te-jer", def: "A whole number: positive, negative or zero." },
    { w: "ordinary", syl: "or-di-nar-y", def: "An ordinary number is written out in full, like 4500." }
  ]
});

})(window.SUBJECT.parts[1].sections);
