/* Maths – Year 9 (KS3) Number topics.
   Format: notes (h, p, eq, list, table, p2, diagram, caption, tip), practice ({ title, gen } – see shared/engine.js),
   cards (q, a), quiz (multiple choice / 'tf' / 'match'), exam (q, marks, points, model), words (w, syl, say, def, tip).
   **word** = highlighted.  {3/4} = a fraction drawn stacked.  Use − (not -) for minus signs. */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, lcm, r, n, b, simp, fr, sf } = MX;
  const SUPS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻' };
  const sup = k => String(k).split('').map(c => SUPS[c] || c).join('');
  const plural = (k, w) => k + ' ' + w + (k === 1 ? '' : 's');

/* ================================================================ 1 Rounding */
secs.push({
  id: "rounding", group: "Number", icon: "🎯", title: "Place value, rounding and estimating",
  notes: [
    { h: "Place value",
      p: ["The position of a digit tells you its value. In **3,456.78** the 4 is worth 400 and the 7 is worth 7 **tenths**."],
      table: { head: ["Thousands", "Hundreds", "Tens", "Ones", ".", "Tenths", "Hundredths"], rows: [["3", "4", "5", "6", ".", "7", "8"]] },
      tip: "Multiplying by 10 moves every digit one place to the **left**. Dividing by 10 moves every digit one place to the **right**." },
    { h: "Rounding to decimal places",
      p: ["**Decimal places** (d.p.) are the digits after the decimal point.",
          "To round: count the places you need, then look at the **next digit**. If it is **5 or more**, round up. If it is **4 or less**, leave the digit as it is."],
      eq: ["Round 7.3862 to 2 d.p.", "7.38|62 → the next digit is 6, so round up", "7.3862 ≈ 7.39"],
      tip: "Draw a line after the last digit you are keeping. Only look at the digit straight after the line." },
    { h: "Significant figures",
      p: ["The **first significant figure** is the first digit that is not zero. Count from there.",
          "Round in the same way, then fill the gaps with **zeros** so the number keeps its size."],
      eq: ["48,372 to 2 s.f. → 48,000 (not 48!)", "0.004 857 to 2 s.f. → 0.0049", "6.95 to 2 s.f. → 7.0"],
      tip: "Zeros at the **start** of a decimal (0.00…) never count as significant figures." },
    { h: "Estimating",
      p: ["To **estimate** an answer, round every number to **1 significant figure**, then work it out. The ≈ sign means 'is approximately equal to'."],
      eq: ["{38.7×5.1/0.49} ≈ {40×5/0.5} = {200/0.5} = 400"],
      p2: ["Dividing by a number **less than 1** makes the answer **bigger**. 200 ÷ 0.5 is the same as 200 × 2."],
      tip: "Use estimates to check calculator answers. If you get 4,000 when you estimated 400, look again!" },
    { h: "Error intervals",
      p: ["If a length is 8 cm to the nearest cm, the real length could be anything from **7.5 cm** up to (but not including) **8.5 cm**."],
      eq: ["7.5 ≤ length < 8.5"],
      tip: "Halve the amount you rounded to. Take it away for the lower bound and add it for the upper bound." }
  ],
  practice: [
    { title: "Round to decimal places", gen() {
      let N = ri(1001, 99999); if (N % 10 === 0) N++;
      const dp = pick([1, 2]), factor = dp === 1 ? 100 : 10, q0 = Math.floor(N / factor), rem = N % factor;
      const next = dp === 1 ? Math.floor(rem / 10) : rem, up = next >= 5, ans = (q0 + (up ? 1 : 0)) / Math.pow(10, dp), xs = n(N / 1000, 3);
      return { q: `Round **${xs}** to ${dp} decimal place${dp > 1 ? 's' : ''}.`, a: ans, show: n(ans, dp),
        steps: [`Keep ${plural(dp, 'digit')} after the decimal point, then look at the next digit along.`,
          `The next digit is **${next}**.`, up ? `${next} is 5 or more, so round **up**.` : `${next} is 4 or less, so the digit stays the same.`, `${xs} ≈ **${n(ans, dp)}**`] };
    } },
    { title: "Round to significant figures", gen() {
      let m = ri(1001, 99999); if (m % 10 === 0) m++;
      const len = String(m).length, k = pick([1, 2, 3]), cut = len - k;
      const e = Math.random() < 0.6 ? pick([0, 0, 1]) : -(len + pick([0, 1, 2]));
      const q0 = Math.floor(m / Math.pow(10, cut)), next = Math.floor(m / Math.pow(10, cut - 1)) % 10, up = next >= 5;
      const R = (q0 + (up ? 1 : 0)) * Math.pow(10, cut);
      const val = Number(m + 'e' + e), ans = Number(R + 'e' + e);
      const shownX = n(val, Math.max(0, -e)), shownA = n(ans, Math.max(0, -(e + cut)));
      return { q: `Round **${shownX}** to ${k} significant figure${k > 1 ? 's' : ''}.`, a: ans, tol: 1e-9, rel: true, show: shownA,
        steps: [`The first significant figure is the first digit that isn't zero: **${String(m)[0]}**.`,
          `Count ${k} significant figure${k > 1 ? 's' : ''} from there. The next digit is **${next}**.`,
          up ? `${next} is 5 or more, so round up.` : `${next} is 4 or less, so don't round up.`,
          e >= 0 ? `Fill in with zeros so the number stays the right size: **${shownA}**` : `**${shownA}**`] };
    } },
    { title: "Estimate a calculation", gen() {
      for (;;) {
        const A = pick([20, 30, 40, 50, 60, 70, 80, 90, 200, 300, 400, 600, 800]), B = pick([2, 3, 4, 5, 6, 7, 8, 9]), C = pick([0.2, 0.5, 2, 4, 5, 10, 20]);
        const ans = r(A * B / C, 6); if (ans % 1) continue;
        const wig = v => { for (let t = 0; t < 50; t++) { const w = sf(v * (1 + Math.random() * 0.08 - 0.04), v < 1 ? 2 : 3); if (w !== v && sf(w, 1) === v) return w; } return v; };
        const a = wig(A), bb = wig(B), c = wig(C);
        return { q: `Estimate {${n(a)}×${n(bb)}/${n(c)}} by rounding each number to 1 significant figure.`, a: ans,
          say: `Estimate ${n(a)} times ${n(bb)}, divided by ${n(c)}, by rounding each number to 1 significant figure.`,
          steps: [`Round each number to 1 significant figure: ${n(a)} ≈ ${n(A)}, ${n(bb)} ≈ ${B}, ${n(c)} ≈ ${n(C)}.`,
            `Top: ${n(A)} × ${B} = ${n(A * B)}`, `${n(A * B)} ÷ ${n(C)} = **${n(ans)}**`].concat(C < 1 ? ['Dividing by a number less than 1 makes the answer bigger.'] : []) };
      }
    } },
    { title: "Error intervals", gen() {
      const to = pick([1, 10, 0.1]), v = to === 1 ? ri(3, 60) : to === 10 ? ri(3, 60) * 10 : ri(12, 99) / 10, half = to / 2, lo = r(v - half, 2), hi = r(v + half, 2);
      const [what, unit] = pick([['length', 'cm'], ['mass', 'kg'], ['length', 'm'], ['volume', 'ml']]), askLow = Math.random() < 0.5, word = to === 1 ? 'the nearest whole number' : to === 10 ? 'the nearest 10' : '1 decimal place';
      return { q: `A ${what} is **${n(v)} ${unit}**, rounded to ${word}. What is the ${askLow ? '**smallest**' : '**upper bound** (the largest value it could round from)'} it could be?`, a: askLow ? lo : hi, unit,
        steps: [`It was rounded to ${word}, so halve that: ${n(to)} ÷ 2 = ${n(half)}.`, `Lower bound: ${n(v)} − ${n(half)} = ${n(lo)}. Upper bound: ${n(v)} + ${n(half)} = ${n(hi)}.`,
          `Error interval: ${n(lo)} ≤ ${what} < ${n(hi)}. The answer is **${n(askLow ? lo : hi)} ${unit}**.`] };
    } }
  ],
  cards: [
    { q: "What is the value of the 7 in 3.47?", a: "7 hundredths ({7/100} or 0.07)." },
    { q: "How do you decide whether to round up or down?", a: "Look at the next digit. 5 or more: round up. 4 or less: keep the digit the same." },
    { q: "Round 6.483 to 1 decimal place.", a: "6.5" },
    { q: "What is the first significant figure of 0.0306?", a: "3 – the first digit that isn't zero." },
    { q: "Round 52,748 to 1 significant figure.", a: "50,000" },
    { q: "Round 0.07362 to 2 significant figures.", a: "0.074" },
    { q: "How do you estimate a calculation?", a: "Round every number to 1 significant figure, then work it out." },
    { q: "What does ≈ mean?", a: "Is approximately equal to." },
    { q: "What happens when you divide by a number between 0 and 1?", a: "The answer gets bigger. For example 6 ÷ 0.5 = 12." },
    { q: "A mass is 40 kg to the nearest 10 kg. What is its error interval?", a: "35 ≤ mass < 45 (kg)." }
  ],
  quiz: [
    { q: "Round 4.6372 to 2 decimal places.", options: ["4.64", "4.63", "4.6", "4.637"], answer: 0, explain: "Keep 4.63, then look at the next digit: 7. That is 5 or more, so round up to 4.64." },
    { q: "Round 3,862 to 1 significant figure.", options: ["4,000", "4", "3,900", "3,000"], answer: 0, explain: "The first significant figure is the 3 (thousands). The next digit is 8, so round up to 4,000. Fill the gaps with zeros." },
    { q: "Round 0.05093 to 2 significant figures.", options: ["0.051", "0.05", "0.0509", "0.050"], answer: 0, explain: "The first significant figure is 5. Two significant figures is 0.050|93 → the next digit is 9, so round up to 0.051." },
    { q: "Which is the best estimate for 61.8 × 3.9?", options: ["240", "180", "2,400", "250"], answer: 0, explain: "Round to 1 significant figure: 60 × 4 = 240." },
    { q: "Estimate 812 ÷ 0.19", options: ["4,000", "160", "400", "40"], answer: 0, explain: "800 ÷ 0.2 = 4,000. Dividing by 0.2 is the same as multiplying by 5." },
    { type: "tf", q: "6.97 rounded to 1 decimal place is 7.0", answer: true, explain: "6.9|7: the 9 rounds up, making 7.0. Write the .0 to show it is to 1 decimal place." },
    { q: "How many significant figures does 0.0040 have?", options: ["2", "4", "3", "1"], answer: 0, explain: "The zeros at the start don't count. The 4 and the 0 after it do: 2 significant figures." },
    { q: "A pencil is 14 cm long to the nearest cm. What is the shortest it could be?", options: ["13.5 cm", "13 cm", "13.9 cm", "14.5 cm"], answer: 0, explain: "Half of 1 cm is 0.5 cm. 14 − 0.5 = 13.5 cm." },
    { type: "match", q: "Match each number to its value rounded to 1 significant figure.", pairs: [["0.0372", "0.04"], ["372", "400"], ["3.72", "4"], ["37.2", "40"]], explain: "Find the first non-zero digit and round there, then fill in with zeros." }
  ],
  exam: [
    { q: "(a) Round 26.0748 to 2 decimal places. (b) Round 26.0748 to 3 significant figures.", marks: 2,
      points: ["(a) 26.07", "(b) 26.1"],
      model: "(a) 26.07|48 – the next digit is 4, so it stays 26.07. (b) Three significant figures is 26.0|748 – the next digit is 7, so round up to 26.1." },
    { q: "Work out an estimate for {4.87×21.3/0.52}. Show your working.", marks: 3, say: "Work out an estimate for 4.87 times 21.3, divided by 0.52. Show your working.",
      points: ["Rounds at least two numbers to 1 s.f. correctly: 5, 20, 0.5", "Works out 5 × 20 = 100", "100 ÷ 0.5 = 200"],
      model: "4.87 ≈ 5, 21.3 ≈ 20 and 0.52 ≈ 0.5. So the top is 5 × 20 = 100, and 100 ÷ 0.5 = 200. The estimate is 200." },
    { q: "The mass of a bag is 2.4 kg, correct to 1 decimal place. Write down the error interval for the mass, m.", marks: 2,
      points: ["2.35 ≤ …", "… m < 2.45 (with the correct inequality signs)"],
      model: "Rounding to 1 decimal place means the mass is within 0.05 kg of 2.4 kg. So 2.35 ≤ m < 2.45." }
  ],
  words: [
    { w: "decimal", syl: "dec-i-mal", def: "A number with a decimal point, like 3.75." },
    { w: "significant", syl: "sig-nif-i-cant", def: "Significant figures are counted from the first digit that isn't zero.", tip: "sign + if + i + cant" },
    { w: "estimate", syl: "es-ti-mate", def: "A rough answer, found by rounding the numbers first." },
    { w: "approximately", syl: "ap-prox-i-mate-ly", def: "Nearly, but not exactly. The symbol is ≈.", tip: "Double p at the start: ap-prox." },
    { w: "interval", syl: "in-ter-val", def: "A range of values, like 7.5 ≤ x < 8.5." }
  ]
});

/* ================================================================ 2 Negatives and order of operations */
secs.push({
  id: "negatives", group: "Number", icon: "➖", title: "Negative numbers and order of operations",
  notes: [
    { h: "Adding and subtracting negatives",
      p: ["Think of a number line. Adding a positive number moves you **right**; subtracting moves you **left**."],
      list: ["Adding a negative is the same as subtracting: 5 + (−3) = 5 − 3 = 2",
             "Subtracting a negative is the same as adding: 5 − (−3) = 5 + 3 = 8"],
      tip: "Two signs next to each other: **same signs → +**, **different signs → −**." },
    { h: "Multiplying and dividing negatives",
      table: { head: ["Signs", "Answer", "Example"], rows: [
        ["+ and +", "positive", "4 × 3 = 12"], ["− and −", "positive", "−4 × −3 = 12"],
        ["+ and −", "negative", "4 × −3 = −12"], ["− and +", "negative", "−12 ÷ 3 = −4"]] },
      tip: "Same signs give a positive answer. Different signs give a negative answer." },
    { h: "Order of operations: BIDMAS",
      list: ["**B**rackets first", "**I**ndices (powers and roots) next", "**D**ivision and **M**ultiplication – working left to right", "**A**ddition and **S**ubtraction – working left to right"],
      eq: ["3 + 4 × 5 = 3 + 20 = 23 (not 35)", "(3 + 4) × 5 = 7 × 5 = 35", "20 − 2 × 3² = 20 − 2 × 9 = 20 − 18 = 2"],
      tip: "Division and multiplication are equal partners: do whichever comes first, reading left to right. The same goes for addition and subtraction." },
    { h: "Squaring negatives",
      p: ["(−4)² means −4 × −4 = **16**.", "But −4² means −(4²) = **−16**, because powers come before the minus sign."],
      tip: "On a calculator, always put a negative number in brackets before squaring it." }
  ],
  practice: [
    { title: "Add and subtract negatives", gen() {
      const a = rnz(-12, 12), c = rnz(-12, 12), plus = Math.random() < 0.5, ans = plus ? a + c : a - c;
      const steps = [];
      if (c < 0) steps.push(plus ? `Adding a negative is the same as subtracting: ${n(a)} + ${b(c)} = ${n(a)} − ${n(-c)}` : `Subtracting a negative is the same as adding: ${n(a)} − ${b(c)} = ${n(a)} + ${n(-c)}`);
      const move = plus ? c : -c;
      steps.push(`Start at ${n(a)} on a number line and move ${Math.abs(move)} to the ${move > 0 ? 'right' : 'left'}.`, `Answer: **${n(ans)}**`);
      return { q: `Work out **${n(a)} ${plus ? '+' : '−'} ${b(c)}**`, a: ans, steps };
    } },
    { title: "Multiply and divide negatives", gen() {
      const a = rnz(-12, 12), c = rnz(-12, 12), mult = Math.random() < 0.5, p = a * c;
      if (mult) return { q: `Work out **${n(a)} × ${b(c)}**`, a: p,
        steps: [`${Math.abs(a)} × ${Math.abs(c)} = ${Math.abs(p)}`, (a < 0) === (c < 0) ? 'The signs are the same, so the answer is positive.' : 'The signs are different, so the answer is negative.', `Answer: **${n(p)}**`] };
      return { q: `Work out **${n(p)} ÷ ${b(c)}**`, a: a,
        steps: [`${Math.abs(p)} ÷ ${Math.abs(c)} = ${Math.abs(a)}`, (p < 0) === (c < 0) ? 'The signs are the same, so the answer is positive.' : 'The signs are different, so the answer is negative.', `Answer: **${n(a)}**`] };
    } },
    { title: "Order of operations (BIDMAS)", gen() {
      const t = ri(1, 6), a = ri(2, 12), c = ri(2, 9), d = ri(2, 9);
      if (t === 1) return { q: `Work out **${a} + ${c} × ${d}**`, a: a + c * d, steps: ['Multiplication comes before addition.', `${c} × ${d} = ${c * d}`, `${a} + ${c * d} = **${a + c * d}**`] };
      if (t === 2) return { q: `Work out **(${a} + ${c}) × ${d}**`, a: (a + c) * d, steps: ['Brackets first.', `${a} + ${c} = ${a + c}`, `${a + c} × ${d} = **${(a + c) * d}**`] };
      if (t === 3) { const k = c * d; return { q: `Work out **${a} × ${c} − ${k} ÷ ${d}**`, a: a * c - c, steps: ['Do the multiplying and dividing before the subtracting.', `${a} × ${c} = ${a * c} and ${k} ÷ ${d} = ${c}`, `${a * c} − ${c} = **${a * c - c}**`] }; }
      if (t === 4) { const s = ri(2, 6); return { q: `Work out **${a} + ${c} × ${s}²**`, a: a + c * s * s, steps: ['Indices (powers) first.', `${s}² = ${s * s}`, `${c} × ${s * s} = ${c * s * s}`, `${a} + ${c * s * s} = **${a + c * s * s}**`] }; }
      if (t === 5) { const big = a + 10; return { q: `Work out **${c} − ${big} ÷ ${b(-1)} × 2**`, a: c + big * 2, steps: ['Divide and multiply first, working left to right.', `${big} ÷ (−1) = −${big}`, `−${big} × 2 = −${big * 2}`, `${c} − (−${big * 2}) = ${c} + ${big * 2} = **${c + big * 2}**`] }; }
      const x = ri(3, 9), y = ri(1, x - 1); return { q: `Work out **(${x} − ${y})² − ${c} × ${d}**`, a: (x - y) * (x - y) - c * d, steps: ['Brackets first.', `${x} − ${y} = ${x - y}, then square it: ${x - y}² = ${(x - y) * (x - y)}`, `${c} × ${d} = ${c * d}`, `${(x - y) * (x - y)} − ${c * d} = **${n((x - y) * (x - y) - c * d)}**`] };
    } },
    { title: "Temperatures", gen() {
      const t1 = ri(-15, 8), drop = ri(3, 14), up = Math.random() < 0.5, place = pick(['Oslo', 'Moscow', 'Toronto', 'Edinburgh']);
      if (up) { const t2 = t1 + drop; return { q: `At midnight in ${place} it was **${n(t1)} °C**. By midday it was **${n(t2)} °C**. By how many degrees did the temperature rise?`, a: drop, unit: '°C', steps: [`Rise = higher − lower = ${n(t2)} − ${b(t1)}`, t1 < 0 ? `Subtracting a negative means adding: ${n(t2)} + ${n(-t1)} = **${drop}**` : `= **${drop}**`] }; }
      return { q: `The temperature in ${place} is **${n(t1)} °C**. It falls by **${drop} degrees**. What is the new temperature?`, a: t1 - drop, unit: '°C', steps: [`Falling means subtract: ${n(t1)} − ${drop}`, `Count ${drop} to the left of ${n(t1)} on a number line: **${n(t1 - drop)}**`] };
    } }
  ],
  cards: [
    { q: "What is 7 − (−4)?", a: "11. Subtracting a negative is the same as adding." },
    { q: "What is −3 + (−5)?", a: "−8. Adding a negative is the same as subtracting." },
    { q: "Negative × negative = ?", a: "Positive." },
    { q: "Negative ÷ positive = ?", a: "Negative." },
    { q: "What does BIDMAS stand for?", a: "Brackets, Indices, Division, Multiplication, Addition, Subtraction." },
    { q: "Work out 2 + 3 × 4.", a: "14. Multiply first: 3 × 4 = 12, then 2 + 12." },
    { q: "What is (−5)²?", a: "25, because −5 × −5 = 25." },
    { q: "What is −5²?", a: "−25. The power is done first, then the minus." },
    { q: "In BIDMAS, which comes first: division or multiplication?", a: "Neither – they are equal. Work from left to right." }
  ],
  quiz: [
    { q: "Work out −6 − 4", options: ["−10", "−2", "2", "10"], answer: 0, explain: "Start at −6 and move 4 to the left: −10." },
    { q: "Work out −6 − (−4)", options: ["−2", "−10", "2", "10"], answer: 0, explain: "Subtracting −4 is the same as adding 4: −6 + 4 = −2." },
    { q: "Work out −7 × −8", options: ["56", "−56", "−15", "15"], answer: 0, explain: "Same signs give a positive answer: 7 × 8 = 56." },
    { q: "Work out 36 ÷ −9", options: ["−4", "4", "−27", "27"], answer: 0, explain: "Different signs give a negative answer." },
    { q: "Work out 10 − 2 × 3", options: ["4", "24", "−4", "16"], answer: 0, explain: "Multiplication first: 2 × 3 = 6, then 10 − 6 = 4." },
    { q: "Work out 24 ÷ 4 × 2", options: ["12", "3", "48", "8"], answer: 0, explain: "Division and multiplication are equal partners – go left to right: 24 ÷ 4 = 6, then 6 × 2 = 12." },
    { q: "Work out (2 + 3)² − 5", options: ["20", "8", "0", "45"], answer: 0, explain: "Brackets: 5. Indices: 5² = 25. Then 25 − 5 = 20." },
    { type: "tf", q: "−3² = 9", answer: false, explain: "−3² means −(3²) = −9. It is (−3)² that equals 9." },
    { q: "It is −8 °C at night and 5 °C in the day. What is the difference?", options: ["13 degrees", "3 degrees", "−3 degrees", "−13 degrees"], answer: 0, explain: "5 − (−8) = 5 + 8 = 13 degrees." }
  ],
  exam: [
    { q: "Work out (a) −9 + 15 (b) −4 × −7 (c) −30 ÷ 6", marks: 3, say: "Work out: part a, minus 9 plus 15. Part b, minus 4 times minus 7. Part c, minus 30 divided by 6.",
      points: ["(a) 6", "(b) 28", "(c) −5"], model: "(a) Start at −9 and move 15 right: 6. (b) Same signs, so positive: 28. (c) Different signs, so negative: −5." },
    { q: "Add one pair of brackets to make this correct: 5 + 3 × 4 − 2 = 30", marks: 1,
      points: ["(5 + 3) × 4 − 2 = 30"],
      model: "(5 + 3) × 4 − 2 = 8 × 4 − 2 = 32 − 2 = 30." },
    { q: "Work out 4 + 18 ÷ (5 − 2)² × 3", marks: 2, say: "Work out 4 plus 18 divided by, bracket 5 minus 2, squared, times 3.",
      points: ["(5 − 2)² = 9 seen", "Answer 10"], model: "Brackets: 5 − 2 = 3. Indices: 3² = 9. Then 18 ÷ 9 = 2, and 2 × 3 = 6. Finally 4 + 6 = 10." }
  ],
  words: [
    { w: "negative", syl: "neg-a-tive", def: "Less than zero. Written with a minus sign, like −5." },
    { w: "positive", syl: "pos-i-tive", def: "More than zero." },
    { w: "operation", syl: "op-er-a-tion", def: "Something you do to numbers: add, subtract, multiply or divide." },
    { w: "brackets", syl: "brack-ets", def: "( ) – work out what is inside them first." },
    { w: "indices", syl: "in-di-ces", say: "in, di, sees", def: "Powers, like the 2 in 5². One power is an index.", tip: "Say it: in-di-sees. Spelled with a c." }
  ]
});

/* ================================================================ 3 Factors, multiples and primes */
const factorsOf = x => { const f = []; for (let k = 1; k <= x; k++) if (x % k === 0) f.push(k); return f; };
const isPrime = x => { if (x < 2) return false; for (let k = 2; k * k <= x; k++) if (x % k === 0) return false; return true; };
secs.push({
  id: "primes", group: "Number", icon: "🔢", title: "Factors, multiples and primes",
  notes: [
    { h: "Factors and multiples",
      list: ["A **factor** divides into a number exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12.",
             "A **multiple** is in the number's times table. The multiples of 12 are 12, 24, 36, 48 …"],
      tip: "Find factors in **pairs**: 1 × 12, 2 × 6, 3 × 4. Stop when the pairs meet." },
    { h: "Prime numbers",
      p: ["A **prime number** has exactly **two** factors: 1 and itself."],
      eq: ["2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 …"],
      tip: "1 is **not** prime – it only has one factor. 2 is the only even prime." },
    { h: "Prime factor decomposition",
      p: ["Every whole number can be written as a **product of prime factors**. Use a **factor tree**: keep splitting until every branch ends in a prime."],
      eq: ["360 = 2 × 180 = 2 × 2 × 90 = …", "360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5"],
      tip: "Check by multiplying the primes back together. Write the answer in **index form** using powers." },
    { h: "HCF and LCM",
      list: ["**HCF** (highest common factor): the biggest number that divides into both. HCF of 12 and 18 is 6.",
             "**LCM** (lowest common multiple): the smallest number in both times tables. LCM of 4 and 6 is 12."],
      p2: ["Using prime factors: the HCF uses the primes the numbers **share**; the LCM uses **all** the primes, taking the highest power of each."],
      tip: "HCF is small (it fits into the numbers). LCM is big (the numbers fit into it)." }
  ],
  practice: [
    { title: "Highest common factor (HCF)", gen() {
      let h, p, q; do { h = ri(2, 12); p = ri(2, 9); q = ri(2, 9); } while (p === q || gcd(p, q) !== 1 || h * Math.max(p, q) > 120);
      const A = h * p, B = h * q, fa = factorsOf(A), fb = factorsOf(B), common = fa.filter(x => fb.includes(x));
      return { q: `Find the **HCF** of **${A}** and **${B}**.`, a: h,
        steps: [`Factors of ${A}: ${fa.join(', ')}`, `Factors of ${B}: ${fb.join(', ')}`, `Common factors: ${common.join(', ')}`, `The highest is **${h}**.`] };
    } },
    { title: "Lowest common multiple (LCM)", gen() {
      let A, B; do { A = ri(3, 15); B = ri(3, 15); } while (A === B || lcm(A, B) > 120 || A % B === 0 || B % A === 0);
      const L = lcm(A, B), ma = [], mb = [];
      for (let k = A; k <= L; k += A) ma.push(k); for (let k = B; k <= L; k += B) mb.push(k);
      return { q: `Find the **LCM** of **${A}** and **${B}**.`, a: L,
        steps: [`Multiples of ${A}: ${ma.join(', ')} …`, `Multiples of ${B}: ${mb.join(', ')} …`, `The first number in both lists is **${L}**.`] };
    } },
    { title: "Product of prime factors", gen() {
      let fs, N; do { fs = []; const k = ri(3, 5); for (let i = 0; i < k; i++) fs.push(pick([2, 2, 2, 3, 3, 5, 7])); N = fs.reduce((a, c) => a * c, 1); } while (N < 24 || N > 700 || new Set(fs).size < 2);
      fs.sort((a, c) => a - c);
      const cnt = {}; fs.forEach(p => cnt[p] = (cnt[p] || 0) + 1);
      const idx = Object.keys(cnt).map(p => p + (cnt[p] > 1 ? sup(cnt[p]) : '')).join(' × ');
      const steps = []; let m = N; fs.forEach(p => { if (m !== p) steps.push(`${m} ÷ ${p} = ${m / p}`); m /= p; });
      return { type: 'primes', q: `Write **${N}** as a product of its prime factors. Use × between them (and ² or ³ for powers if you like).`, a: N, show: idx, keys: ['×', '²', '³'],
        hint: `Start by dividing ${N} by the smallest prime that goes into it.`,
        steps: ['Keep dividing by the smallest prime that goes in:'].concat(steps, [`${N} = ${fs.join(' × ')} = **${idx}**`]) };
    } },
    { title: "Spot the prime", gen() {
      const p = pick([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
      const fakes = shuffle([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 1]).slice(0, 3);
      const opts = [String(p)].concat(fakes.map(String));
      const why = fakes.map(f => f === 1 ? '1 is not prime – it has only one factor' : (() => { const d = factorsOf(f)[1]; return `${f} = ${d} × ${f / d}`; })());
      return { type: 'choice', q: 'Which of these numbers is **prime**?', options: opts, a: 0,
        hint: 'Try dividing each number by 3, 7 and 11. A prime number only divides by 1 and itself.',
        steps: why.concat([`${p} only divides by 1 and ${p}, so **${p}** is prime.`]) };
    } }
  ],
  cards: [
    { q: "What is a factor?", a: "A number that divides into another number exactly." },
    { q: "What is a multiple?", a: "A number in a times table, e.g. multiples of 6 are 6, 12, 18 …" },
    { q: "What is a prime number?", a: "A number with exactly two factors: 1 and itself." },
    { q: "Is 1 a prime number?", a: "No. It has only one factor." },
    { q: "List the prime numbers less than 20.", a: "2, 3, 5, 7, 11, 13, 17, 19" },
    { q: "Write 60 as a product of prime factors.", a: "2² × 3 × 5" },
    { q: "What does HCF stand for?", a: "Highest common factor." },
    { q: "What does LCM stand for?", a: "Lowest common multiple." },
    { q: "Find the HCF of 24 and 36.", a: "12" },
    { q: "Find the LCM of 6 and 8.", a: "24" }
  ],
  quiz: [
    { q: "Which of these is a prime number?", options: ["29", "27", "21", "39"], answer: 0, explain: "27 = 3 × 9, 21 = 3 × 7 and 39 = 3 × 13. 29 only divides by 1 and 29." },
    { q: "Which is NOT a factor of 36?", options: ["8", "9", "12", "4"], answer: 0, explain: "36 ÷ 8 = 4.5, which is not a whole number." },
    { q: "Write 72 as a product of prime factors.", options: ["2³ × 3²", "2² × 3³", "8 × 9", "2 × 3 × 12"], answer: 0, explain: "72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3². (8 × 9 is not primes.)" },
    { q: "What is the HCF of 18 and 30?", options: ["6", "3", "90", "2"], answer: 0, explain: "Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30. The highest one in both is 6." },
    { q: "What is the LCM of 4 and 10?", options: ["20", "40", "2", "10"], answer: 0, explain: "Multiples of 10: 10, 20 … 20 is also in the 4 times table." },
    { type: "tf", q: "2 is the only even prime number.", answer: true, explain: "Every other even number divides by 2, so it has more than two factors." },
    { q: "Buses leave every 12 minutes and trams every 15 minutes. They both leave at 9:00. When do they next leave together?", options: ["10:00", "9:27", "9:30", "9:03"], answer: 0, explain: "The LCM of 12 and 15 is 60, so 60 minutes later: 10:00." },
    { type: "match", q: "Match each word to an example for the number 12.", pairs: [["A factor of 12", "4"], ["A multiple of 12", "48"], ["A prime factor of 12", "3"], ["12 in prime factors", "2² × 3"]], explain: "Factors divide into 12; multiples are in its times table; prime factors are the factors that are prime." }
  ],
  exam: [
    { q: "(a) Write 84 as a product of its prime factors. (b) Find the highest common factor of 84 and 120.", marks: 4,
      points: ["(a) A correct method, e.g. factor tree or repeated division", "(a) 2² × 3 × 7 (or 2 × 2 × 3 × 7)", "(b) Shows 120 = 2³ × 3 × 5, or lists factors", "(b) 12"],
      model: "(a) 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7 = 2² × 3 × 7. (b) 120 = 2³ × 3 × 5. Both share 2² and 3, so the HCF is 4 × 3 = 12." },
    { q: "Pencils come in packs of 8. Rubbers come in packs of 6. Sam wants exactly the same number of pencils and rubbers. What is the smallest number of each he can buy?", marks: 2,
      points: ["Lists multiples of 8 and 6, or finds the LCM", "24"], model: "Multiples of 8: 8, 16, 24 … Multiples of 6: 6, 12, 18, 24 … The LCM is 24, so 3 packs of pencils and 4 packs of rubbers." }
  ],
  words: [
    { w: "factor", syl: "fac-tor", def: "A number that divides exactly into another." },
    { w: "multiple", syl: "mul-ti-ple", def: "A number in a times table." },
    { w: "prime", syl: "prime", def: "A number with exactly two factors: 1 and itself." },
    { w: "product", syl: "prod-uct", def: "The answer when you multiply." },
    { w: "common", syl: "com-mon", def: "Shared by both numbers.", tip: "Double m in the middle." }
  ]
});

/* ================================================================ 4 Fractions */
secs.push({
  id: "fractions", group: "Number", icon: "🍕", title: "Fractions",
  notes: [
    { h: "Equivalent fractions and simplifying",
      p: ["Multiply or divide the top (**numerator**) and bottom (**denominator**) by the same number and the fraction stays the same size."],
      eq: ["{12/18} = {2/3} (divide top and bottom by 6)"],
      tip: "To simplify fully, divide by the **highest common factor**. If you can still divide again, keep going." },
    { h: "Adding and subtracting",
      p: ["You can only add or subtract fractions with the **same denominator**. Find a common denominator first (the LCM of the bottoms)."],
      eq: ["{2/3} + {1/4} = {8/12} + {3/12} = {11/12}"],
      tip: "Add the tops. **Never** add the bottoms." },
    { h: "Multiplying and dividing",
      list: ["**Multiply**: tops times tops, bottoms times bottoms. {2/3} × {3/5} = {6/15} = {2/5}",
             "**Divide**: keep the first fraction, flip the second, then multiply. {2/3} ÷ {4/5} = {2/3} × {5/4} = {10/12} = {5/6}"],
      tip: "For dividing remember **KFC**: Keep, Flip, Change (÷ to ×)." },
    { h: "Mixed numbers",
      p: ["2{3/4} is a **mixed number**. As a top-heavy (**improper**) fraction it is {11/4}, because 2 × 4 + 3 = 11."],
      p2: ["Change mixed numbers into improper fractions before multiplying or dividing."] },
    { h: "Fraction of an amount",
      eq: ["{3/5} of 40: divide by the bottom, times by the top", "40 ÷ 5 = 8, then 8 × 3 = 24"],
      tip: "'Of' means multiply." }
  ],
  practice: [
    { title: "Simplify a fraction", gen() {
      let a, d; do { d = ri(2, 12); a = ri(1, d - 1); } while (gcd(a, d) !== 1);
      const k = ri(2, 9);
      return { type: 'frac', q: `Simplify **{${a * k}/${d * k}}** fully.`, a: [a, d], keys: ['/'],
        steps: [`Find the highest common factor of ${a * k} and ${d * k}: it is ${k}.`, `${a * k} ÷ ${k} = ${a} and ${d * k} ÷ ${k} = ${d}`, `So the answer is **{${a}/${d}}**`] };
    } },
    { title: "Add and subtract fractions", gen() {
      let p, q, s, t; do { q = ri(2, 10); t = ri(2, 10); p = ri(1, q - 1); s = ri(1, t - 1); } while (q === t || gcd(p, q) > 1 || gcd(s, t) > 1);
      const add = Math.random() < 0.55;
      if (!add && p / q < s / t) { [p, q, s, t] = [s, t, p, q]; }
      const L = lcm(q, t), A = p * L / q, B = s * L / t, top = add ? A + B : A - B, [x, y] = simp(top, L);
      return { type: 'frac', q: `Work out **{${p}/${q}} ${add ? '+' : '−'} {${s}/${t}}**. Give your answer in its simplest form (it can be top-heavy).`, a: [x, y], keys: ['/'],
        steps: [`The common denominator is ${L} (the LCM of ${q} and ${t}).`, `{${p}/${q}} = {${A}/${L}} and {${s}/${t}} = {${B}/${L}}`, `{${A}/${L}} ${add ? '+' : '−'} {${B}/${L}} = {${top}/${L}}`].concat(x !== top ? [`Simplify: **{${x}/${y}}**`] : [`This is already in its simplest form: **{${x}/${y}}**`]) };
    } },
    { title: "Multiply fractions", gen() {
      let p, q, s, t; do { q = ri(2, 9); t = ri(2, 9); p = ri(1, q - 1); s = ri(1, t - 1); } while (gcd(p, q) > 1 || gcd(s, t) > 1);
      const [x, y] = simp(p * s, q * t);
      return { type: 'frac', q: `Work out **{${p}/${q}} × {${s}/${t}}**. Give your answer in its simplest form.`, a: [x, y], keys: ['/'],
        steps: [`Tops: ${p} × ${s} = ${p * s}. Bottoms: ${q} × ${t} = ${q * t}.`, x !== p * s ? `{${p * s}/${q * t}} simplifies to **{${x}/${y}}**` : `**{${x}/${y}}** is already in its simplest form.`] };
    } },
    { title: "Divide fractions", gen() {
      let p, q, s, t; do { q = ri(2, 9); t = ri(2, 9); p = ri(1, q - 1); s = ri(1, t - 1); } while (gcd(p, q) > 1 || gcd(s, t) > 1 || (p === s && q === t));
      const [x, y] = simp(p * t, q * s);
      return { type: 'frac', q: `Work out **{${p}/${q}} ÷ {${s}/${t}}**. Give your answer in its simplest form (it can be top-heavy).`, a: [x, y], keys: ['/'],
        steps: [`Keep {${p}/${q}}, flip {${s}/${t}} to {${t}/${s}}, and change ÷ to ×.`, `{${p}/${q}} × {${t}/${s}} = {${p * t}/${q * s}}`, x !== p * t ? `Simplify: **${y === 1 ? x : `{${x}/${y}}`}**` : `It is already in its simplest form.`] };
    } },
    { title: "Fraction of an amount", gen() {
      let a, d; do { d = pick([3, 4, 5, 6, 8, 10, 12]); a = ri(1, d - 1); } while (gcd(a, d) > 1);
      const each = ri(2, 15), amt = d * each, thing = pick([['£', ''], ['', ' kg'], ['', ' people'], ['', ' cm']]);
      return { q: `Find **{${a}/${d}} of ${thing[0]}${amt}${thing[1]}**.`, a: a * each, show: thing[0] + n(a * each) + thing[1],
        steps: ['Divide by the bottom, then multiply by the top.', `${amt} ÷ ${d} = ${each}`, `${each} × ${a} = **${thing[0]}${a * each}${thing[1]}**`] };
    } },
    { title: "Mixed numbers to improper fractions", gen() {
      let a, d; do { d = ri(2, 9); a = ri(1, d - 1); } while (gcd(a, d) > 1);
      const w = ri(1, 6);
      return { type: 'frac', q: `Write **${w}{${a}/${d}}** as an improper (top-heavy) fraction.`, a: [w * d + a, d], keys: ['/'],
        steps: [`Multiply the whole number by the denominator: ${w} × ${d} = ${w * d}`, `Add the numerator: ${w * d} + ${a} = ${w * d + a}`, `Keep the same denominator: **{${w * d + a}/${d}}**`] };
    } }
  ],
  cards: [
    { q: "What is the numerator?", a: "The top number of a fraction." },
    { q: "What is the denominator?", a: "The bottom number of a fraction." },
    { q: "How do you simplify a fraction?", a: "Divide the top and bottom by their highest common factor." },
    { q: "How do you add {1/3} + {1/4}?", a: "Make the denominators the same: {4/12} + {3/12} = {7/12}." },
    { q: "How do you multiply fractions?", a: "Multiply the tops, multiply the bottoms, then simplify." },
    { q: "How do you divide by a fraction?", a: "Keep, Flip, Change: keep the first, flip the second, change ÷ to ×." },
    { q: "Write 3{1/2} as an improper fraction.", a: "{7/2}" },
    { q: "Find {2/3} of 27.", a: "18 (27 ÷ 3 = 9, 9 × 2 = 18)." },
    { q: "What is an improper fraction?", a: "A 'top-heavy' fraction, where the numerator is bigger than the denominator." }
  ],
  quiz: [
    { q: "Simplify {18/24}", options: ["{3/4}", "{9/12}", "{2/3}", "{6/8}"], answer: 0, explain: "The HCF of 18 and 24 is 6. 18 ÷ 6 = 3 and 24 ÷ 6 = 4." },
    { q: "Work out {1/2} + {2/5}", options: ["{9/10}", "{3/7}", "{3/10}", "{2/10}"], answer: 0, explain: "{5/10} + {4/10} = {9/10}. Never add the bottoms." },
    { q: "Work out {3/4} × {2/9}", options: ["{1/6}", "{6/36}", "{5/13}", "{27/8}"], answer: 0, explain: "{6/36} simplifies to {1/6}." },
    { q: "Work out {2/5} ÷ {1/3}", options: ["{6/5}", "{2/15}", "{3/5}", "{5/6}"], answer: 0, explain: "Keep, flip, change: {2/5} × {3/1} = {6/5}." },
    { q: "Find {3/8} of 56", options: ["21", "7", "24", "18"], answer: 0, explain: "56 ÷ 8 = 7, then 7 × 3 = 21." },
    { q: "Write {17/5} as a mixed number.", options: ["3{2/5}", "2{7/5}", "3{5/2}", "5{2/3}"], answer: 0, explain: "5 goes into 17 three times (15), with 2 left over." },
    { type: "tf", q: "{4/6} and {10/15} are equivalent fractions.", answer: true, explain: "Both simplify to {2/3}." },
    { q: "Which fraction is biggest?", options: ["{3/4}", "{2/3}", "{5/8}", "{7/12}"], answer: 0, explain: "Over 24ths: {18/24}, {16/24}, {15/24}, {14/24}. So {3/4} is biggest." }
  ],
  exam: [
    { q: "Work out 1{2/3} + 2{3/4}. Give your answer as a mixed number.", marks: 3, say: "Work out 1 and two thirds, plus 2 and three quarters. Give your answer as a mixed number.",
      points: ["Converts to {5/3} and {11/4}, or adds the whole numbers separately", "Uses a common denominator of 12: {20/12} + {33/12}", "4{5/12}"],
      model: "Whole numbers: 1 + 2 = 3. Fractions: {2/3} + {3/4} = {8/12} + {9/12} = {17/12} = 1{5/12}. Total: 4{5/12}." },
    { q: "Show that {5/6} ÷ {10/9} = {3/4}", marks: 2, say: "Show that five sixths divided by ten ninths equals three quarters.",
      points: ["{5/6} × {9/10} (flips the second fraction)", "{45/60} = {3/4} shown fully"],
      model: "{5/6} ÷ {10/9} = {5/6} × {9/10} = {45/60}. The HCF of 45 and 60 is 15, so {45/60} = {3/4}." },
    { q: "Amy spends {1/4} of her money on a book and {2/5} on a game. What fraction of her money is left?", marks: 2,
      points: ["{1/4} + {2/5} = {13/20}", "{7/20}"], model: "She spends {5/20} + {8/20} = {13/20}. What is left is 1 − {13/20} = {7/20}." }
  ],
  words: [
    { w: "fraction", syl: "frac-tion", def: "Part of a whole, like {3/4}." },
    { w: "numerator", syl: "nu-mer-a-tor", def: "The top number of a fraction.", tip: "N for Numerator, N for North (top)." },
    { w: "denominator", syl: "de-nom-i-na-tor", def: "The bottom number of a fraction.", tip: "D for Denominator, D for Down." },
    { w: "equivalent", syl: "e-quiv-a-lent", def: "Worth the same, like {1/2} and {2/4}." },
    { w: "improper", syl: "im-prop-er", def: "An improper fraction is top-heavy, like {7/4}." }
  ]
});

/* ================================================================ 5 Fractions, decimals and percentages */
secs.push({
  id: "percentages", group: "Number", icon: "💯", title: "Fractions, decimals and percentages",
  notes: [
    { h: "Converting",
      p: ["**Per cent** means 'out of 100'. 35% = {35/100} = 0.35."],
      table: { head: ["Fraction", "Decimal", "Percentage"], rows: [
        ["{1/2}", "0.5", "50%"], ["{1/4}", "0.25", "25%"], ["{3/4}", "0.75", "75%"], ["{1/5}", "0.2", "20%"],
        ["{1/10}", "0.1", "10%"], ["{1/100}", "0.01", "1%"], ["{1/3}", "0.333…", "33.3%"], ["{1/8}", "0.125", "12.5%"]] },
      tip: "Decimal → percentage: × 100. Percentage → decimal: ÷ 100. So 0.07 = 7%, not 70%." },
    { h: "Percentage of an amount (no calculator)",
      list: ["10% → divide by 10", "5% → half of 10%", "1% → divide by 100", "25% → divide by 4", "Build others up: 35% = 10% + 10% + 10% + 5%"],
      eq: ["35% of £80: 10% = £8, 5% = £4, so 35% = 8 + 8 + 8 + 4 = £28"] },
    { h: "Multipliers (with a calculator)",
      p: ["A **multiplier** does it in one step."],
      list: ["35% of an amount: × 0.35", "Increase by 15%: × 1.15 (100% + 15% = 115%)", "Decrease by 15%: × 0.85 (100% − 15% = 85%)"],
      eq: ["Increase £60 by 15%: 60 × 1.15 = £69"] },
    { h: "Percentage change",
      eq: ["Percentage change = {change/original} × 100"],
      p: ["A price goes from £40 to £46. The change is £6. {6/40} × 100 = 15% increase."],
      tip: "Always divide by the **original** amount – the one from before the change." },
    { h: "Reverse percentages (harder)",
      p: ["If you know the amount **after** a change, divide by the multiplier to get back to the original."],
      eq: ["After a 20% increase a coat costs £84.", "84 ÷ 1.2 = £70 originally"],
      tip: "Don't take 20% off £84 – the 20% was of the original price, not the new one." }
  ],
  practice: [
    { title: "Percentage of an amount", gen() {
      const p = pick([10, 20, 30, 40, 60, 5, 15, 35, 25, 75]), amt = ri(2, 40) * 20, ans = amt * p / 100, ten = amt / 10;
      const how = p % 10 === 0 ? [`10% = ${amt} ÷ 10 = ${n(ten)}`, `${p}% = ${p / 10} × ${n(ten)} = **£${n(ans)}**`]
        : p === 5 ? [`10% = ${n(ten)}`, `5% is half of that: **£${n(ans)}**`]
          : p === 15 ? [`10% = ${n(ten)} and 5% = ${n(ten / 2)}`, `15% = ${n(ten)} + ${n(ten / 2)} = **£${n(ans)}**`]
            : p === 35 ? [`10% = ${n(ten)} so 30% = ${n(3 * ten)}`, `5% = ${n(ten / 2)}`, `35% = ${n(3 * ten)} + ${n(ten / 2)} = **£${n(ans)}**`]
              : p === 25 ? [`25% is a quarter, so divide by 4: ${amt} ÷ 4 = **£${n(ans)}**`]
                : [`25% = ${amt} ÷ 4 = ${n(amt / 4)}`, `75% = 3 × ${n(amt / 4)} = **£${n(ans)}**`];
      return { q: `Work out **${p}% of £${amt}** without a calculator.`, a: ans, show: '£' + n(ans), steps: how };
    } },
    { title: "Convert between fractions, decimals and percentages", gen() {
      const t = ri(1, 3);
      if (t === 1) { const [a, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [7, 20], [11, 20], [3, 25], [8, 25], [1, 50], [17, 50], [1, 8], [3, 8]]); const pc = a / d * 100;
        return { q: `Write **{${a}/${d}}** as a percentage.`, a: r(pc, 3), unit: '%', steps: [`Divide: ${a} ÷ ${d} = ${n(a / d)}`, `Multiply by 100: **${n(pc)}%**`] }; }
      if (t === 2) { const dec = pick([0.35, 0.07, 0.6, 0.45, 0.125, 0.04, 0.9, 1.25, 0.015, 0.82]);
        return { q: `Write **${n(dec)}** as a percentage.`, a: r(dec * 100, 6), unit: '%', steps: [`Multiply by 100 (move the digits 2 places to the left).`, `${n(dec)} × 100 = **${n(dec * 100)}%**`] }; }
      const pc = pick([45, 8, 120, 3, 62.5, 70, 15, 99, 250, 0.5]);
      return { q: `Write **${n(pc)}%** as a decimal.`, a: r(pc / 100, 6), steps: ['Divide by 100 (move the digits 2 places to the right).', `${n(pc)} ÷ 100 = **${n(pc / 100)}**`] };
    } },
    { title: "Increase or decrease by a percentage", gen() {
      const amt = ri(20, 400), p = pick([5, 10, 12, 15, 20, 25, 30, 40, 3, 8]), up = Math.random() < 0.5, m = up ? 1 + p / 100 : 1 - p / 100, ans = r(amt * m, 2);
      return { q: `${up ? '**Increase**' : '**Decrease**'} £${amt} by **${p}%**.`, a: ans, tol: 0.005, show: '£' + n(ans, 2),
        steps: [`${up ? '100% + ' + p + '% = ' + (100 + p) : '100% − ' + p + '% = ' + (100 - p)}%, so the multiplier is ${n(m)}.`, `${amt} × ${n(m)} = **£${n(ans, 2)}**`] };
    } },
    { title: "Percentage change", gen() {
      let o, p, up, nw; do { o = pick([20, 25, 40, 50, 60, 80, 120, 150, 200, 240, 250, 400, 500]); p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]); up = Math.random() < 0.5; nw = o * (up ? 100 + p : 100 - p) / 100; } while (nw % 1);
      const ch = Math.abs(nw - o);
      return { q: `A price changes from **£${o}** to **£${nw}**. Work out the percentage ${up ? 'increase' : 'decrease'}.`, a: p, unit: '%',
        steps: [`Change = ${Math.max(o, nw)} − ${Math.min(o, nw)} = £${ch}`, `Divide by the original: {${ch}/${o}} = ${n(ch / o)}`, `× 100 = **${p}%**`] };
    } },
    { title: "Reverse percentages (harder)", gen() {
      let o, p, up, nw; do { o = ri(4, 60) * 5; p = pick([10, 20, 25, 30, 40, 50, 15]); up = Math.random() < 0.5; nw = o * (up ? 100 + p : 100 - p) / 100; } while (nw % 1);
      const m = up ? 1 + p / 100 : 1 - p / 100;
      return { q: up ? `A shop puts its prices **up by ${p}%**. A jacket now costs **£${nw}**. What did it cost before the increase?` : `In a sale, prices are **reduced by ${p}%**. A jacket now costs **£${nw}**. What did it cost before the sale?`, a: o, show: '£' + o,
        steps: [`The new price is ${up ? 100 + p : 100 - p}% of the original, so the multiplier is ${n(m)}.`, `Divide to go backwards: ${nw} ÷ ${n(m)} = **£${o}**`, `Check: ${o} × ${n(m)} = ${nw} ✓`] };
    } }
  ],
  cards: [
    { q: "What does 'per cent' mean?", a: "Out of 100." },
    { q: "Write {3/4} as a decimal and a percentage.", a: "0.75 and 75%." },
    { q: "Write 0.08 as a percentage.", a: "8%" },
    { q: "How do you find 5% without a calculator?", a: "Find 10% (÷ 10), then halve it." },
    { q: "What is the multiplier for a 12% increase?", a: "1.12" },
    { q: "What is the multiplier for a 30% decrease?", a: "0.7" },
    { q: "What is the formula for percentage change?", a: "Change ÷ original × 100." },
    { q: "A price rose by 10% to £66. How do you find the original?", a: "66 ÷ 1.1 = £60." },
    { q: "Write {1/8} as a percentage.", a: "12.5%" }
  ],
  quiz: [
    { q: "Write {2/5} as a percentage.", options: ["40%", "25%", "20%", "2.5%"], answer: 0, explain: "2 ÷ 5 = 0.4, and 0.4 × 100 = 40%." },
    { q: "What is 15% of £60?", options: ["£9", "£6", "£15", "£4"], answer: 0, explain: "10% = £6, 5% = £3, so 15% = £9." },
    { q: "What is the multiplier to decrease an amount by 6%?", options: ["0.94", "0.6", "1.06", "0.06"], answer: 0, explain: "100% − 6% = 94% = 0.94." },
    { q: "Increase £250 by 8%.", options: ["£270", "£258", "£20", "£230"], answer: 0, explain: "250 × 1.08 = 270." },
    { q: "A phone was £400 and is now £340. What is the percentage decrease?", options: ["15%", "60%", "17.6%", "85%"], answer: 0, explain: "The change is £60. 60 ÷ 400 × 100 = 15%." },
    { type: "tf", q: "0.3 = 3%", answer: false, explain: "0.3 × 100 = 30%. 3% is 0.03." },
    { q: "After a 20% discount a TV costs £360. What was the original price?", options: ["£450", "£432", "£300", "£380"], answer: 0, explain: "£360 is 80% of the original. 360 ÷ 0.8 = £450." },
    { type: "match", q: "Match the equivalent values.", pairs: [["{1/5}", "20%"], ["0.05", "5%"], ["{3/8}", "37.5%"], ["1.5", "150%"]], explain: "Multiply a decimal by 100 to get a percentage." }
  ],
  exam: [
    { q: "A shop reduces all its prices by 35%. A bike was £420. Work out the sale price.", marks: 3,
      points: ["Finds 35% of 420 = 147, or uses the multiplier 0.65", "420 − 147, or 420 × 0.65", "£273"],
      model: "35% of £420: 10% = 42, so 30% = 126 and 5% = 21, giving 147. The sale price is 420 − 147 = £273. (Or 420 × 0.65 = £273.)" },
    { q: "Leo bought a car for £8,500. A year later he sold it for £6,970. Work out his percentage loss.", marks: 3,
      points: ["Finds the loss: 8,500 − 6,970 = 1,530", "1,530 ÷ 8,500 (× 100)", "18%"],
      model: "Loss = £1,530. Percentage loss = 1,530 ÷ 8,500 × 100 = 18%." },
    { q: "In a sale, everything is 25% off. A coat costs £63 in the sale. What was its price before the sale?", marks: 3,
      points: ["Recognises £63 is 75% of the original", "63 ÷ 0.75", "£84"],
      model: "The sale price is 100% − 25% = 75% of the original. So the original is 63 ÷ 0.75 = £84." }
  ],
  words: [
    { w: "percentage", syl: "per-cent-age", def: "A number out of 100, like 45%." },
    { w: "decimal", syl: "dec-i-mal", def: "A number with a decimal point." },
    { w: "multiplier", syl: "mul-ti-pli-er", def: "The number you multiply by, e.g. 1.2 for a 20% increase." },
    { w: "increase", syl: "in-crease", def: "Make bigger." },
    { w: "decrease", syl: "de-crease", def: "Make smaller." },
    { w: "original", syl: "o-rig-i-nal", def: "The amount you started with, before any change." }
  ]
});

/* ================================================================ 6 Powers, roots and standard form */
secs.push({
  id: "powers", group: "Number", icon: "⚡", title: "Powers, roots and standard form",
  notes: [
    { h: "Powers and roots",
      list: ["5² = 5 × 5 = 25 (**5 squared**)", "2³ = 2 × 2 × 2 = 8 (**2 cubed**)", "√49 = 7, because 7² = 49 (**square root**)", "∛64 = 4, because 4³ = 64 (**cube root**)"],
      p2: ["Learn the squares up to 15² = 225 and the cubes 1, 8, 27, 64, 125 and 1,000."],
      tip: "5² is NOT 5 × 2. It means 5 × 5." },
    { h: "The index laws",
      eq: ["Multiply → add the powers: a⁵ × a³ = a⁸", "Divide → subtract the powers: a⁷ ÷ a² = a⁵", "Power of a power → multiply: (a³)² = a⁶"],
      list: ["Anything to the power 0 is **1**: 7⁰ = 1", "A negative power means 1 over: 2⁻³ = {1/2³} = {1/8}"],
      tip: "The laws only work when the **base** (the big number or letter) is the same." },
    { h: "Standard form",
      p: ["**Standard form** is a short way to write very big or very small numbers:"],
      eq: ["A × 10ⁿ, where 1 ≤ A < 10"],
      list: ["45,000 = 4.5 × 10⁴ (the decimal point moves 4 places)", "0.0032 = 3.2 × 10⁻³ (small numbers have a **negative** power)"],
      tip: "The first number must be at least 1 but less than 10. So 45 × 10³ is NOT standard form." },
    { h: "Calculating with standard form",
      eq: ["(3 × 10⁴) × (2 × 10⁵) = 6 × 10⁹", "(8 × 10⁷) ÷ (2 × 10³) = 4 × 10⁴"],
      p2: ["Multiply (or divide) the numbers, then use the index laws on the powers of 10. If the number ends up 10 or more, adjust: 12 × 10⁵ = 1.2 × 10⁶."] }
  ],
  practice: [
    { title: "Index laws", gen() {
      const base = pick(['x', 'y', 'a', 'm', '2', '3', '5', '7']), t = ri(1, 3);
      let m = ri(2, 9), k = ri(2, 6), q, ans, rule, say;
      if (t === 1) { q = `${base}${sup(m)} × ${base}${sup(k)}`; ans = m + k; rule = `Multiplying → add the powers: ${m} + ${k} = ${ans}`; say = `${base} to the power ${m} times ${base} to the power ${k}`; }
      else if (t === 2) { m = ri(k + 1, 12); q = `${base}${sup(m)} ÷ ${base}${sup(k)}`; ans = m - k; rule = `Dividing → subtract the powers: ${m} − ${k} = ${ans}`; say = `${base} to the power ${m} divided by ${base} to the power ${k}`; }
      else { k = ri(2, 4); m = ri(2, 5); q = `(${base}${sup(m)})${sup(k)}`; ans = m * k; rule = `Power of a power → multiply the powers: ${m} × ${k} = ${ans}`; say = `${base} to the power ${m}, all to the power ${k}`; }
      return { q: `**${q} = ${base}ⁿ**. What is n?`, say: `${say} equals ${base} to the power n. What is n?`, a: ans, steps: [rule, `So ${q} = **${base}${sup(ans)}**`] };
    } },
    { title: "Work out powers and roots", gen() {
      const t = ri(1, 7);
      if (t === 1) { const x = ri(2, 15); return { q: `Work out **${x}²**`, a: x * x, steps: [`${x}² means ${x} × ${x}`, `= **${x * x}**`] }; }
      if (t === 2) { const x = pick([2, 3, 4, 5, 10]); return { q: `Work out **${x}³**`, a: x * x * x, steps: [`${x}³ means ${x} × ${x} × ${x}`, `= **${x * x * x}**`] }; }
      if (t === 3) { const x = ri(2, 15); return { q: `Work out **√${x * x}**`, a: x, steps: [`Which number times itself makes ${x * x}?`, `${x} × ${x} = ${x * x}, so √${x * x} = **${x}**`] }; }
      if (t === 4) { const x = pick([2, 3, 4, 5, 10]); return { q: `Work out **∛${x * x * x}**`, a: x, steps: [`Which number cubed makes ${x * x * x}?`, `${x} × ${x} × ${x} = ${x * x * x}, so the cube root is **${x}**`] }; }
      if (t === 5) { const x = ri(2, 99); return { q: `Work out **${x}⁰**`, a: 1, steps: ['Any number to the power 0 is 1.', `${x}⁰ = **1**`] }; }
      if (t === 6) { const k = ri(4, 8); return { q: `Work out **2${sup(k)}**`, a: Math.pow(2, k), steps: [`Keep doubling: ${Array.from({ length: k }, (_, i) => Math.pow(2, i + 1)).join(', ')}`, `2${sup(k)} = **${Math.pow(2, k)}**`] }; }
      const [x, k] = pick([[2, 1], [5, 1], [10, 1], [10, 2], [2, 2], [3, 2], [4, 1], [2, 3]]), d = Math.pow(x, k);
      return { q: `Work out **${x}${sup('-' + k)}**. You can give a fraction or a decimal.`, a: 1 / d, keys: ['/'], show: `{1/${d}}` + (d <= 10 || d === 100 ? ` = ${n(1 / d)}` : ''),
        steps: ['A negative power means "one over".', `${x}${sup('-' + k)} = {1/${x}${k > 1 ? sup(k) : ''}} = **{1/${d}}**`] };
    } },
    { title: "Standard form to an ordinary number", gen() {
      const A = ri(11, 99) / 10, k = pick([2, 3, 4, 5, 6, -1, -2, -3, -4]), val = Number(A + 'e' + k);
      return { q: `Write **${n(A)} × 10${sup(k)}** as an ordinary number.`, a: val, tol: 1e-9, rel: true, show: n(val),
        steps: [k > 0 ? `Positive power: move the digits ${k} place${k > 1 ? 's' : ''} to make the number bigger.` : `Negative power: move the digits ${-k} place${k < -1 ? 's' : ''} to make the number smaller.`, `${n(A)} × 10${sup(k)} = **${n(val)}**`] };
    } },
    { title: "Write numbers in standard form", gen() {
      const A = ri(11, 99) / 10, k = pick([3, 4, 5, 6, 7, -2, -3, -4, -5]), val = Number(A + 'e' + k);
      const sfm = (a, p) => `${n(a)} × 10${sup(p)}`;
      const opts = [sfm(A, k), sfm(A, k > 0 ? k + 1 : k - 1), `${n(r(A * 10, 1))} × 10${sup(k - 1)}`, sfm(A, -k)];
      return { type: 'choice', q: `Write **${n(val)}** in standard form.`, options: opts, a: 0,
        hint: 'The first number must be between 1 and 10. Count how many places the digits move.',
        steps: [`Put the decimal point after the first non-zero digit: ${n(A)}`, `Count how many places the digits move: ${Math.abs(k)}. ${k > 0 ? 'It is a big number, so the power is positive.' : 'It is a small number, so the power is negative.'}`, `${n(val)} = **${sfm(A, k)}**`, `${n(r(A * 10, 1))} × 10${sup(k - 1)} has the right value, but ${n(r(A * 10, 1))} is not between 1 and 10, so it isn't standard form.`] };
    } }
  ],
  cards: [
    { q: "What does 4³ mean?", a: "4 × 4 × 4 = 64" },
    { q: "What is √144?", a: "12" },
    { q: "What is ∛125?", a: "5" },
    { q: "a⁴ × a⁵ = ?", a: "a⁹ (add the powers)" },
    { q: "a⁹ ÷ a³ = ?", a: "a⁶ (subtract the powers)" },
    { q: "(a²)⁵ = ?", a: "a¹⁰ (multiply the powers)" },
    { q: "What is any number to the power 0?", a: "1" },
    { q: "What does 3⁻² mean?", a: "{1/3²} = {1/9}" },
    { q: "What is standard form?", a: "A × 10ⁿ, where A is at least 1 and less than 10." },
    { q: "Write 0.00056 in standard form.", a: "5.6 × 10⁻⁴" }
  ],
  quiz: [
    { q: "What is 6²?", options: ["36", "12", "8", "62"], answer: 0, explain: "6² = 6 × 6 = 36." },
    { q: "Simplify y³ × y⁴", options: ["y⁷", "y¹²", "2y⁷", "y¹"], answer: 0, explain: "Multiplying: add the powers. 3 + 4 = 7." },
    { q: "Simplify (x⁴)³", options: ["x¹²", "x⁷", "x⁶⁴", "3x⁴"], answer: 0, explain: "Power of a power: multiply. 4 × 3 = 12." },
    { q: "What is 10⁻²?", options: ["0.01", "−100", "−20", "0.1"], answer: 0, explain: "10⁻² = {1/10²} = {1/100} = 0.01." },
    { q: "Write 72,000 in standard form.", options: ["7.2 × 10⁴", "72 × 10³", "7.2 × 10³", "0.72 × 10⁵"], answer: 0, explain: "7.2, then the digits move 4 places: 7.2 × 10⁴. 72 × 10³ is not standard form because 72 is not between 1 and 10." },
    { q: "Write 3.05 × 10⁻³ as an ordinary number.", options: ["0.00305", "3050", "0.0305", "0.000305"], answer: 0, explain: "A power of −3 moves the digits 3 places to make the number smaller." },
    { q: "Work out (4 × 10³) × (2 × 10⁵)", options: ["8 × 10⁸", "8 × 10¹⁵", "6 × 10⁸", "8 × 10²"], answer: 0, explain: "4 × 2 = 8 and 10³ × 10⁵ = 10⁸." },
    { type: "tf", q: "5⁰ = 0", answer: false, explain: "Anything to the power 0 is 1." }
  ],
  exam: [
    { q: "Simplify fully (a) m⁶ × m² (b) {p⁸/p³} (c) (k⁵)²", marks: 3, say: "Simplify fully: part a, m to the 6 times m squared. Part b, p to the 8 divided by p cubed. Part c, k to the 5, all squared.",
      points: ["(a) m⁸", "(b) p⁵", "(c) k¹⁰"], model: "(a) Add the powers: m⁸. (b) Subtract the powers: p⁵. (c) Multiply the powers: k¹⁰." },
    { q: "The mass of a dust particle is 0.000 000 7 grams. (a) Write this in standard form. (b) How many particles would have a total mass of 1.4 grams? Give your answer in standard form.", marks: 3,
      points: ["(a) 7 × 10⁻⁷", "(b) 1.4 ÷ (7 × 10⁻⁷)", "(b) 2 × 10⁶"],
      model: "(a) 7 × 10⁻⁷ g. (b) 1.4 ÷ (7 × 10⁻⁷) = 0.2 × 10⁷ = 2 × 10⁶ particles." },
    { q: "Work out (6 × 10⁵) × (4 × 10³). Give your answer in standard form.", marks: 2,
      points: ["24 × 10⁸", "2.4 × 10⁹"], model: "6 × 4 = 24 and 10⁵ × 10³ = 10⁸, so 24 × 10⁸. 24 isn't between 1 and 10, so write 2.4 × 10⁹." }
  ],
  words: [
    { w: "square", syl: "square", def: "A number times itself. 4² = 16." },
    { w: "squared", syl: "squared", def: "To the power 2, as in 5 squared." },
    { w: "index", syl: "in-dex", def: "A power. The plural is indices." },
    { w: "standard", syl: "stan-dard", def: "Standard form: A × 10ⁿ.", tip: "stan + dard – two d's." },
    { w: "root", syl: "root", def: "√ is the square root: the number that was squared." }
  ]
});

/* ================================================================ 7 Ratio and proportion */
secs.push({
  id: "ratio", group: "Number", icon: "⚖️", title: "Ratio and proportion",
  notes: [
    { h: "What is a ratio?",
      p: ["A **ratio** compares amounts. If there are 3 boys for every 5 girls, the ratio of boys to girls is **3 : 5**.", "The order matters: girls to boys is 5 : 3."],
      tip: "Simplify a ratio like a fraction: divide every part by the same number. 12 : 18 = 2 : 3." },
    { h: "Sharing in a ratio",
      eq: ["Share £60 in the ratio 2 : 3", "1. Total parts: 2 + 3 = 5", "2. One part: 60 ÷ 5 = £12", "3. Shares: 2 × 12 = £24 and 3 × 12 = £36"],
      tip: "Check: the shares should add up to the total. 24 + 36 = 60 ✓" },
    { h: "Using one part",
      p: ["Squash and orange are mixed 1 : 4. If you use 150 ml of squash, how much orange?"],
      eq: ["1 part = 150 ml, so 4 parts = 600 ml"],
      tip: "Draw a bar model: one box for each part." },
    { h: "Direct proportion",
      p: ["If one amount doubles and the other doubles too, they are in **direct proportion**. Use the **unitary method**: find the value of ONE first."],
      eq: ["5 pens cost £3.50. How much for 8?", "1 pen: 3.50 ÷ 5 = £0.70", "8 pens: 0.70 × 8 = £5.60"] },
    { h: "Inverse proportion",
      p: ["If one amount doubles and the other **halves**, they are in **inverse proportion**. More workers → less time."],
      eq: ["4 builders take 6 days. How long for 3 builders?", "Total work: 4 × 6 = 24 builder-days", "3 builders: 24 ÷ 3 = 8 days"] },
    { h: "Best buys",
      p: ["Compare by finding the price for the same amount, e.g. the price per 100 g, or how much you get per £1."],
      tip: "Show the working for both packs, then say clearly which is better value." }
  ],
  practice: [
    { title: "Simplify a ratio", gen() {
      const three = Math.random() < 0.25;
      let parts; do { parts = (three ? [ri(1, 6), ri(1, 6), ri(1, 6)] : [ri(1, 9), ri(1, 9)]); } while (parts.reduce(gcd) !== 1 || (!three && parts[0] === parts[1]));
      const k = ri(2, 9), big = parts.map(x => x * k);
      return { type: 'ratio', q: `Simplify the ratio **${big.join(' : ')}** fully.`, a: parts, keys: [':'],
        steps: [`Find the highest number that divides into every part: ${k}.`, `${big.map(x => x + ' ÷ ' + k).join(', ')}`, `Answer: **${parts.join(' : ')}**`] };
    } },
    { title: "Share in a ratio", gen() {
      let p, q; do { p = ri(1, 7); q = ri(1, 7); } while (p === q || gcd(p, q) > 1);
      const u = ri(2, 20), tot = (p + q) * u, [A, B] = shuffle(['Ali', 'Beth', 'Cal', 'Dev', 'Ella', 'Finn']), askA = Math.random() < 0.5;
      return { q: `**£${tot}** is shared between ${A} and ${B} in the ratio **${p} : ${q}**. How much does **${askA ? A : B}** get?`, a: (askA ? p : q) * u, show: '£' + (askA ? p : q) * u,
        steps: [`Total parts: ${p} + ${q} = ${p + q}`, `One part: ${tot} ÷ ${p + q} = £${u}`, `${A}: ${p} × ${u} = £${p * u}. ${B}: ${q} × ${u} = £${q * u}.`, `So ${askA ? A : B} gets **£${(askA ? p : q) * u}**`] };
    } },
    { title: "Ratio problems with one part known", gen() {
      let p, q; do { p = ri(1, 7); q = ri(2, 9); } while (p === q || gcd(p, q) > 1);
      const u = ri(2, 12), [x, y] = pick([['boys', 'girls'], ['red sweets', 'green sweets'], ['cats', 'dogs'], ['adults', 'children']]);
      return { q: `The ratio of ${x} to ${y} is **${p} : ${q}**. There are **${p * u} ${x}**. How many ${y} are there?`, a: q * u,
        steps: [`${p} part${p > 1 ? 's' : ''} = ${p * u}, so 1 part = ${p * u} ÷ ${p} = ${u}`, `${y}: ${q} parts = ${q} × ${u} = **${q * u}**`] };
    } },
    { title: "Direct proportion (unitary method)", gen() {
      const unit = ri(12, 95), n1 = ri(2, 9); let n2; do n2 = ri(2, 15); while (n2 === n1);
      const item = pick(['pens', 'apples', 'stamps', 'cupcakes', 'batteries']), c1 = n1 * unit / 100, ans = n2 * unit / 100;
      return { q: `**${n1} ${item}** cost **£${n(c1, 2)}**. How much do **${n2} ${item}** cost?`, a: ans, tol: 0.005, show: '£' + n(ans, 2),
        steps: [`Find the cost of 1: £${n(c1, 2)} ÷ ${n1} = £${n(unit / 100, 2)}`, `Then multiply: ${n(unit / 100, 2)} × ${n2} = **£${n(ans, 2)}**`] };
    } },
    { title: "Recipes", gen() {
      const p1 = pick([2, 4, 6, 8]); let p2; do p2 = pick([2, 3, 4, 5, 6, 8, 10, 12]); while (p2 === p1);
      const per = pick([25, 50, 75, 100, 150, 30, 60]), ing = pick(['flour', 'sugar', 'butter', 'oats']);
      const amt = per * p1, ans = per * p2;
      return { q: `A recipe for **${p1} people** uses **${amt} g** of ${ing}. How many grams of ${ing} are needed for **${p2} people**?`, a: ans, unit: 'g',
        steps: [`For 1 person: ${amt} ÷ ${p1} = ${per} g`, `For ${p2} people: ${per} × ${p2} = **${ans} g**`] };
    } },
    { title: "Inverse proportion", gen() {
      let w1, d1, w2, tot; do { w1 = ri(2, 8); d1 = ri(2, 12); w2 = ri(2, 12); tot = w1 * d1; } while (w2 === w1 || tot % w2);
      return { q: `**${w1} painters** take **${d1} days** to paint a school. How many days would **${w2} painters** take, working at the same rate?`, a: tot / w2, unit: 'days',
        steps: ['More painters means fewer days – this is inverse proportion.', `Total work: ${w1} × ${d1} = ${tot} painter-days`, `${tot} ÷ ${w2} = **${tot / w2} days**`] };
    } },
    { title: "Best buy", gen() {
      const g1 = pick([200, 250, 300, 400, 500]), g2 = pick([600, 750, 800, 1000]), per1 = ri(30, 90), per2 = per1 + pick([-8, -5, -3, 3, 5, 8]);
      const c1 = g1 / 100 * per1, c2 = g2 / 100 * per2, small = per1 < per2;
      return { type: 'choice', q: `Which is better value? **Small pack: ${g1} g for £${n(c1 / 100, 2)}** or **Large pack: ${g2} g for £${n(c2 / 100, 2)}**`, options: ['The small pack', 'The large pack'], a: small ? 0 : 1,
        hint: 'Work out the price of 100 g for each pack.',
        steps: [`Small: ${g1} g is ${g1 / 100} lots of 100 g. ${n(c1)}p ÷ ${g1 / 100} = ${per1}p per 100 g`, `Large: ${g2} g is ${g2 / 100} lots of 100 g. ${n(c2)}p ÷ ${g2 / 100} = ${per2}p per 100 g`, `The ${small ? 'small' : 'large'} pack is cheaper per 100 g, so it is **better value**.`] };
    } }
  ],
  cards: [
    { q: "Simplify 15 : 25", a: "3 : 5 (divide both by 5)." },
    { q: "How do you share an amount in a ratio?", a: "Add the parts, divide the amount by the total parts to find one part, then multiply." },
    { q: "Share £40 in the ratio 3 : 5.", a: "£15 and £25 (8 parts, £5 each)." },
    { q: "What is the unitary method?", a: "Find the value of one first, then multiply." },
    { q: "What is direct proportion?", a: "When one amount doubles, the other doubles too." },
    { q: "What is inverse proportion?", a: "When one amount doubles, the other halves." },
    { q: "Write the ratio 2 : 3 as a fraction of the whole.", a: "The first part is {2/5}; the second part is {3/5}." },
    { q: "How do you decide the best buy?", a: "Compare the price for the same amount, e.g. per 100 g." }
  ],
  quiz: [
    { q: "Simplify 24 : 36", options: ["2 : 3", "4 : 6", "3 : 2", "12 : 18"], answer: 0, explain: "The HCF is 12. 24 ÷ 12 = 2 and 36 ÷ 12 = 3." },
    { q: "Share £56 in the ratio 3 : 4. What is the larger share?", options: ["£32", "£24", "£14", "£8"], answer: 0, explain: "7 parts, so 1 part = £8. 4 × 8 = £32." },
    { q: "Red : blue = 2 : 7. There are 14 red counters. How many blue?", options: ["49", "7", "4", "63"], answer: 0, explain: "2 parts = 14, so 1 part = 7. Blue: 7 × 7 = 49." },
    { q: "6 tickets cost £27. How much do 4 tickets cost?", options: ["£18", "£4.50", "£25", "£108"], answer: 0, explain: "1 ticket: 27 ÷ 6 = £4.50. 4 tickets: £18." },
    { q: "5 taps fill a tank in 12 minutes. How long would 3 taps take?", options: ["20 minutes", "7.2 minutes", "10 minutes", "36 minutes"], answer: 0, explain: "Inverse proportion: 5 × 12 = 60 tap-minutes. 60 ÷ 3 = 20." },
    { type: "tf", q: "The ratio 3 : 4 means the first part is {3/4} of the total.", answer: false, explain: "There are 7 parts in total, so the first part is {3/7} of the total." },
    { q: "In a class the ratio of boys to girls is 4 : 5. What fraction of the class are girls?", options: ["{5/9}", "{5/4}", "{4/5}", "{4/9}"], answer: 0, explain: "4 + 5 = 9 parts, and 5 of them are girls." }
  ],
  exam: [
    { q: "Ben and Cara share £84 in the ratio 5 : 2. How much more does Ben get than Cara?", marks: 3,
      points: ["84 ÷ 7 = 12", "Ben £60 and Cara £24", "£36"], model: "Total parts = 7, so one part is £12. Ben gets 5 × 12 = £60 and Cara gets 2 × 12 = £24. Ben gets £36 more." },
    { q: "A 400 g jar of coffee costs £6.80. A 250 g jar costs £4.50. Which jar is better value? Show your working.", marks: 3,
      points: ["A correct comparison for one jar, e.g. 400 g: £1.70 per 100 g", "A correct comparison for the other, e.g. 250 g: £1.80 per 100 g", "The 400 g jar is better value"],
      model: "400 g: 6.80 ÷ 4 = £1.70 per 100 g. 250 g: 4.50 ÷ 2.5 = £1.80 per 100 g. The 400 g jar is better value." },
    { q: "It takes 6 machines 10 hours to make a batch of toys. How long would it take 4 machines?", marks: 2,
      points: ["6 × 10 = 60 (machine-hours)", "15 hours"], model: "Total work = 6 × 10 = 60 machine-hours. 60 ÷ 4 = 15 hours." }
  ],
  words: [
    { w: "ratio", syl: "ra-ti-o", say: "ray, she, oh", def: "A comparison of amounts, written like 3 : 5." },
    { w: "proportion", syl: "pro-por-tion", def: "When two amounts change together in the same way." },
    { w: "inverse", syl: "in-verse", def: "Opposite. Inverse proportion: one goes up, the other goes down." },
    { w: "unitary", syl: "u-ni-tar-y", def: "The unitary method: find the value of one first." },
    { w: "simplify", syl: "sim-pli-fy", def: "Make it as simple as possible, by dividing by a common factor." }
  ]
});

})(window.SUBJECT.parts[0].sections);
