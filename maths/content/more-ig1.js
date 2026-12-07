/* More exam questions for IGCSE Maths (4MA1 Higher): number and algebra, so each topic has a bank of 20.
   Same format as more-ks3.js. {a/b} shows a fraction and ^{n} a power. Written for this app in the style of Edexcel 4MA1. */
(function (secs) {
const by = {}; secs.forEach(s => { by[s.id] = s; });
function Q(id, list) {
  const s = by[id]; if (!s) throw new Error('More exam questions: no topic ' + id);
  s.exam = s.exam || [];
  list.forEach(g => {
    if (Array.isArray(g)) g = { parts: [{ p: "", q: g[0], marks: g[1], points: g[2], model: g[3] }] };
    g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined })));
  });
}

/* ---------------------------------------------------------------- 1.3 Recurring decimals */
Q("recurring", [
  ["Write 0.4̇ as a fraction.", 1, ["{4/9}"], "{4/9}"],
  ["Write 0.2̇7̇ as a fraction in its simplest form.", 2, ["{27/99}", "{3/11}"], "{27/99} = {3/11}"],
  ["Prove algebraically that 0.1̇8̇ = {2/11}", 3, ["x = 0.1818… and 100x = 18.1818…", "99x = 18", "x = {18/99} = {2/11}"], "100x − x = 18, so 99x = 18 and x = {18/99} = {2/11}"],
  ["Prove algebraically that 0.13̇ = {2/15}", 3, ["10x = 1.333… and 100x = 13.333…", "90x = 12", "x = {12/90} = {2/15}"], "100x − 10x = 12, so x = {12/90} = {2/15}"],
  ["Write {5/11} as a recurring decimal.", 1, ["0.4̇5̇ (0.454545…)"], "0.454545… = 0.4̇5̇"],
  ["Without dividing, explain whether {7/40} is a terminating or a recurring decimal.", 2, ["40 = 2³ × 5", "Only prime factors 2 and 5, so it terminates"], "40 = 2³ × 5 has only 2s and 5s, so {7/40} terminates."],
  ["Show that 0.3̇ + 0.6̇ = 1", 2, ["0.3̇ = {1/3} and 0.6̇ = {2/3}", "{1/3} + {2/3} = 1"], "{1/3} + {2/3} = 1"],
  ["Write 0.0̇9̇ as a fraction in its simplest form.", 2, ["{9/99}", "{1/11}"], "{9/99} = {1/11}"],
  ["Write 1.2̇ as an improper fraction.", 2, ["0.2̇ = {2/9}", "{11/9}"], "1 + {2/9} = {11/9}"],
  ["Write 0.2̇34̇ as a fraction in its simplest form.", 3, ["x = 0.234234…, 1000x = 234.234…", "999x = 234", "{234/999} = {26/111}"], "999x = 234, x = {234/999} = {26/111}"],
  ["Work out 0.5̇ − 0.2̇ as a fraction in its simplest form.", 2, ["{5/9} − {2/9} = {3/9}", "{1/3}"], "{3/9} = {1/3}"],
  ["Write {2/7} as a recurring decimal.", 1, ["0.2̇85714̇ (0.285714285714…)"], "0.285714285714…"],
  ["Prove algebraically that 0.9̇ = 1", 2, ["x = 0.999…, 10x = 9.999…", "9x = 9, so x = 1"], "10x − x = 9, so x = 1"],
  { stem: "x = 0.83̇ (that is, 0.8333…)",
    parts: [
      { p: "(a)", q: "Write down the values of 10x and 100x.", marks: 1, points: ["10x = 8.333…, 100x = 83.333…"], model: "10x = 8.333…, 100x = 83.333…" },
      { p: "(b)", q: "Hence write x as a fraction in its simplest form.", marks: 2, points: ["90x = 75", "x = {5/6}"], model: "90x = 75, x = {75/90} = {5/6}" },
      { p: "(c)", q: "Write 1.83̇ as a fraction.", marks: 1, points: ["{11/6}"], model: "1 + {5/6} = {11/6}" }
    ] },
  ["Write 0.7̇2̇ as a fraction in its simplest form.", 2, ["{72/99}", "{8/11}"], "{72/99} = {8/11}"],
  ["Which is bigger, 0.4̇ or 0.45? Explain.", 1, ["0.45 – because 0.4̇ = 0.444…"], "0.45, because 0.444… is smaller."],
  ["Prove algebraically that 0.16̇ = {1/6}", 3, ["10x = 1.666… and 100x = 16.666…", "90x = 15", "x = {15/90} = {1/6}"], "90x = 15, x = {1/6}"],
  ["Explain why every recurring decimal is a rational number.", 1, ["It can always be written as a fraction of two integers"], "It can always be written as a fraction {a/b} with whole numbers a and b."]
]);

/* ---------------------------------------------------------------- 1.4 Negative and fractional indices */
Q("indices", [
  ["Find the value of 25^{1/2}", 1, ["5"], "√25 = 5"],
  ["Find the value of 8^{2/3}", 2, ["∛8 = 2", "2² = 4"], "(∛8)² = 4"],
  ["Find the value of 2^{−3}", 1, ["{1/8}"], "{1/2³} = {1/8}"],
  ["Find the value of ({1/4})^{−2}", 2, ["Reciprocal: 4²", "16"], "4² = 16"],
  ["Find the value of 81^{−3/4}", 2, ["81^{1/4} = 3, 3³ = 27", "{1/27}"], "{1/27}"],
  ["Find the value of 27^{−1/3}", 1, ["{1/3}"], "{1/3}"],
  ["Simplify (x⁴)^{1/2}", 1, ["x²"], "x²"],
  ["Simplify 3x² × 4x^{−5}", 2, ["12", "x^{−3} (or {12/x³})"], "12x^{−3}"],
  ["Simplify (8x⁶)^{2/3}", 2, ["8^{2/3} = 4", "4x⁴"], "4x⁴"],
  ["Write {1/√x} as a power of x.", 1, ["x^{−1/2}"], "x^{−1/2}"],
  ["Solve 2^{x} = 32", 1, ["x = 5"], "x = 5"],
  ["Solve 9^{x} = 27", 2, ["3^{2x} = 3³", "x = {3/2}"], "2x = 3, x = 1.5"],
  ["Write 4³ × 2⁵ as a single power of 2.", 2, ["4³ = 2⁶", "2^{11}"], "2⁶ × 2⁵ = 2^{11}"],
  { stem: "Answer each part without a calculator.",
    parts: [
      { p: "(a)", q: "Find the value of 16^{3/4}", marks: 2, points: ["16^{1/4} = 2", "2³ = 8"], model: "8" },
      { p: "(b)", q: "Find the value of 16^{−1/2}", marks: 1, points: ["{1/4}"], model: "{1/4}" },
      { p: "(c)", q: "Solve 16^{x} = 2", marks: 1, points: ["x = {1/4}"], model: "2⁴ = 16, so x = {1/4}" }
    ] },
  ["Simplify {x³ × x⁻¹/x⁵}", 2, ["Top: x²", "x^{−3}"], "x² ÷ x⁵ = x^{−3}"],
  ["Find the value of 1000^{2/3}", 1, ["100"], "10² = 100"],
  ["Write 0.25 as a power of 2.", 1, ["2^{−2}"], "{1/4} = 2^{−2}"],
  ["Simplify (2a³b)⁴", 2, ["16", "a^{12}b⁴"], "16a^{12}b⁴"]
]);

/* ---------------------------------------------------------------- 1.4 Surds */
Q("surds", [
  ["Simplify √50", 1, ["5√2"], "√25 × √2 = 5√2"],
  ["Simplify √12 + √27", 2, ["2√3 + 3√3", "5√3"], "5√3"],
  ["Work out √8 × √2", 1, ["4"], "√16 = 4"],
  ["Expand and simplify (2 + √3)²", 2, ["4 + 2√3 + 2√3 + 3", "7 + 4√3"], "7 + 4√3"],
  ["Rationalise the denominator of {6/√3}", 2, ["{6√3/3}", "2√3"], "2√3"],
  ["Rationalise the denominator of {1/(√5 − 1)}", 3, ["Multiply top and bottom by (√5 + 1)", "Denominator 5 − 1 = 4", "{(√5 + 1)/4}"], "{(√5 + 1)/4}"],
  ["Simplify √72", 1, ["6√2"], "√36 × √2 = 6√2"],
  ["Work out {√48/√3}", 1, ["4"], "√16 = 4"],
  ["Expand and simplify (√5 + 2)(√5 − 3)", 2, ["5 − 3√5 + 2√5 − 6", "−1 − √5"], "−1 − √5"],
  ["A square has side (3 + √2) cm. Find its area in the form a + b√2.", 2, ["9 + 6√2 + 2", "11 + 6√2 cm²"], "11 + 6√2 cm²"],
  ["Show that √18 + √32 = 7√2", 2, ["3√2 and 4√2", "7√2"], "3√2 + 4√2 = 7√2"],
  ["Write 3√5 in the form √n.", 1, ["√45"], "√9 × √5 = √45"],
  ["Is √2 × √8 rational? Explain.", 1, ["Yes – it equals √16 = 4"], "Yes, √16 = 4, which is rational."],
  { stem: "A right-angled triangle has shorter sides √3 cm and √6 cm.",
    parts: [
      { p: "(a)", q: "Find the length of the hypotenuse.", marks: 2, points: ["3 + 6 = 9", "3 cm"], model: "√9 = 3 cm" },
      { p: "(b)", q: "Find the area, in the form {a√2/b}.", marks: 2, points: ["½ × √18", "{3√2/2} cm²"], model: "½√18 = {3√2/2} cm²" }
    ] },
  ["Rationalise the denominator and simplify {(2 + √3)/(2 − √3)}", 3, ["Multiply top and bottom by (2 + √3)", "Top: 4 + 4√3 + 3; bottom: 4 − 3 = 1", "7 + 4√3"], "7 + 4√3"],
  ["Simplify (√3)³", 1, ["3√3"], "√3 × √3 × √3 = 3√3"],
  ["Rationalise the denominator of {10/√5}", 2, ["{10√5/5}", "2√5"], "2√5"]
]);

/* ---------------------------------------------------------------- 1.5 Sets and Venn diagrams */
Q("sets", [
  ["A = {2, 4, 6, 8} and B = {1, 2, 3, 4}. List the members of A ∩ B.", 1, ["{2, 4}"], "{2, 4}"],
  ["A = {2, 4, 6, 8} and B = {1, 2, 3, 4}. List the members of A ∪ B.", 1, ["{1, 2, 3, 4, 6, 8}"], "{1, 2, 3, 4, 6, 8}"],
  ["A = {2, 4, 6, 8}. Write down n(A).", 1, ["4"], "4"],
  ["What does A′ mean?", 1, ["The members of ℰ that are not in A (the complement of A)"], "Everything in the universal set that is not in A."],
  ["ℰ = {1, 2, 3, …, 10} and A = {prime numbers}. List the members of A′.", 2, ["A = {2, 3, 5, 7}", "A′ = {1, 4, 6, 8, 9, 10}"], "{1, 4, 6, 8, 9, 10}"],
  ["What does the symbol ∈ mean? Is 9 ∈ {odd numbers}?", 1, ["'Is a member of'; yes"], "∈ means 'is a member of'; yes, 9 is odd."],
  ["What does ∅ mean?", 1, ["The empty set"], "The empty set (a set with no members)."],
  ["What does B ⊂ A mean?", 1, ["B is a subset of A – every member of B is in A"], "Every member of B is also in A."],
  ["40 people were asked. 25 drink tea, 20 drink coffee and 8 drink neither. How many drink both?", 3, ["40 − 8 = 32 drink at least one", "25 + 20 = 45", "45 − 32 = 13 drink both"], "13"],
  ["n(A) = 12, n(B) = 9 and n(A ∩ B) = 4. Find n(A ∪ B).", 2, ["12 + 9 − 4", "17"], "17"],
  ["Describe the region A ∩ B′ in words.", 1, ["In A but not in B"], "Members of A that are not in B."],
  ["ℰ = {1, 2, …, 12}. A = {multiples of 3} and B = {multiples of 4}. Find A ∩ B and n(A ∪ B).", 2, ["A ∩ B = {12}", "n(A ∪ B) = 6"], "A = {3, 6, 9, 12}, B = {4, 8, 12}; A ∩ B = {12}; n(A ∪ B) = 6"],
  ["In a Venn diagram of 30 students, 7 are in A ∩ B. A student is picked at random. Find P(A ∩ B).", 1, ["{7/30}"], "{7/30}"],
  { stem: "50 students were asked which languages they study. 28 study French, 22 study Spanish and 10 study both.",
    parts: [
      { p: "(a)", q: "How many study French only?", marks: 1, points: ["18"], model: "28 − 10 = 18" },
      { p: "(b)", q: "How many study neither language?", marks: 2, points: ["18 + 10 + 12 = 40", "10"], model: "50 − 40 = 10" },
      { p: "(c)", q: "A student who studies French is chosen at random. Find the probability they also study Spanish.", marks: 2, points: ["{10/28}", "{5/14}"], model: "{10/28} = {5/14}" }
    ] },
  ["Describe the region (A ∪ B)′ in words.", 1, ["In neither A nor B"], "Outside both A and B."],
  ["List all the subsets of {a, b}.", 2, ["∅, {a}, {b}", "{a, b}"], "∅, {a}, {b}, {a, b}"],
  ["A = {odd numbers} and B = {even numbers}. Is A ∩ B = ∅? Explain.", 1, ["Yes – no number is both odd and even"], "Yes, because no number is both odd and even."],
  ["In a class of 30, 18 are in the maths club, 15 are in the chess club and 2 are in neither. How many are in both?", 2, ["18 + 15 − x + 2 = 30", "x = 5"], "35 − x = 30, so 5"]
]);

/* ---------------------------------------------------------------- 1.6 Compound interest and reverse percentages */
Q("compound", [
  ["£2000 is invested at 3% per year compound interest. Work out its value after 2 years.", 2, ["2000 × 1.03²", "£2121.80"], "2000 × 1.0609 = £2121.80"],
  ["A car worth £15 000 loses 12% of its value each year. Work out its value after 3 years.", 2, ["15 000 × 0.88³", "£10 222.08"], "15 000 × 0.88³ = £10 222.08"],
  ["Write down the multiplier for a 4.5% increase.", 1, ["1.045"], "1.045"],
  ["Write down the multiplier for a 7% decrease.", 1, ["0.93"], "0.93"],
  ["After a 15% reduction a jumper costs £68. What was the original price?", 2, ["68 ÷ 0.85", "£80"], "68 ÷ 0.85 = £80"],
  ["After an 8% increase a price is £270. What was the original price?", 2, ["270 ÷ 1.08", "£250"], "270 ÷ 1.08 = £250"],
  ["A town of 5000 people grows by 2% per year. Estimate the population after 10 years.", 2, ["5000 × 1.02^{10}", "6095"], "5000 × 1.02^{10} = 6094.97… ≈ 6095"],
  ["£1000 is invested for 3 years at 5% per year. How much more interest does compound interest give than simple interest?", 3, ["Simple: £150", "Compound: 1000 × 1.05³ − 1000 = £157.63", "Difference £7.63"], "£157.63 − £150 = £7.63"],
  ["A price rises from £80 to £92. Work out the percentage increase.", 2, ["12 ÷ 80", "15%"], "{12/80} = 15%"],
  ["£40 000 is increased by 25%, then the new amount is decreased by 20%. What is the final amount?", 2, ["40 000 × 1.25 = 50 000", "× 0.8 = £40 000"], "£40 000 – back to the start."],
  ["£1000 is invested at 10% per year compound interest. After how many whole years will it first be worth more than £1500?", 2, ["1.1⁴ = 1.4641 and 1.1⁵ = 1.61051", "5 years"], "After 4 years £1464.10, after 5 years £1610.51, so 5 years."],
  ["A TV costs £396 including VAT at 20%. What is the price without VAT?", 2, ["396 ÷ 1.2", "£330"], "£330"],
  ["The number of bacteria doubles every hour. There are 100 at the start. How many are there after 6 hours?", 1, ["6400"], "100 × 2⁶ = 6400"],
  { stem: "A house is bought for £250 000. Its value rises by 4% each year.",
    parts: [
      { p: "(a)", q: "Work out its value after 1 year.", marks: 1, points: ["£260 000"], model: "250 000 × 1.04 = £260 000" },
      { p: "(b)", q: "Work out its value after 5 years, to the nearest pound.", marks: 2, points: ["250 000 × 1.04⁵", "£304 163"], model: "250 000 × 1.04⁵ = £304 163" },
      { p: "(c)", q: "Work out the overall percentage increase after 5 years.", marks: 2, points: ["1.04⁵ = 1.2167", "21.7%"], model: "21.7%" }
    ] },
  ["An investment grows from £5000 to £5618 in 2 years at a constant compound rate. Find the rate.", 3, ["5618 ÷ 5000 = 1.1236", "√1.1236 = 1.06", "6% per year"], "1.06² = 1.1236, so 6%"],
  ["A price is reduced by 30%. By what percentage must it now be increased to get back to the original?", 2, ["1 ÷ 0.7 = 1.4286", "42.9%"], "42.9%"],
  ["Write a formula for the value V of £P after n years at 3% compound interest.", 1, ["V = P × 1.03ⁿ"], "V = P × 1.03ⁿ"]
]);

/* ---------------------------------------------------------------- 1.8 Upper and lower bounds */
Q("bounds", [
  ["x = 4.7 correct to 1 decimal place. Write down the lower and upper bounds of x.", 2, ["4.65", "4.75"], "4.65 and 4.75"],
  ["A length is 300 m to the nearest 10 m. Write down its lower and upper bounds.", 1, ["295 m and 305 m"], "295 m and 305 m"],
  ["A square has sides of 12 cm to the nearest cm. Work out the upper bound of its perimeter.", 2, ["12.5 cm", "50 cm"], "12.5 × 4 = 50 cm"],
  ["a = 8 and b = 3, both to the nearest whole number. Work out the upper bound of a − b.", 2, ["Upper a − lower b", "8.5 − 2.5 = 6"], "6"],
  ["a = 8 and b = 3, both to the nearest whole number. Work out the upper bound of a ÷ b.", 2, ["Upper a ÷ lower b", "8.5 ÷ 2.5 = 3.4"], "3.4"],
  ["a = 8 and b = 3, both to the nearest whole number. Work out the lower bound of a × b.", 2, ["7.5 × 2.5", "18.75"], "18.75"],
  ["A mass is 5.2 kg to 1 decimal place. Write the error interval for the mass m.", 1, ["5.15 ≤ m < 5.25"], "5.15 ≤ m < 5.25"],
  ["A runner covers 100 m (to the nearest metre) in 9.8 s (to 1 decimal place). Work out the upper bound of her speed.", 3, ["Upper distance 100.5", "Lower time 9.75", "10.31 m/s"], "100.5 ÷ 9.75 = 10.31 m/s"],
  ["A rectangle is 6.4 cm by 3.2 cm, both to 1 decimal place. Work out the lower bound of its area.", 2, ["6.35 × 3.15", "20.0025 cm²"], "20.0025 cm²"],
  ["x = 3.4 when truncated to 1 decimal place. Write down the error interval for x.", 1, ["3.4 ≤ x < 3.5"], "3.4 ≤ x < 3.5"],
  ["Why is the upper bound in an error interval written with < rather than ≤?", 1, ["A value equal to the upper bound would round up to the next value"], "Because 4.75, for example, would round up to 4.8, not 4.7."],
  ["A bottle holds 1.5 litres to the nearest 0.1 litre. A cup holds 200 ml to the nearest 10 ml. Work out the number of cups that can certainly be filled.", 3, ["Lower bound of bottle 1450 ml", "Upper bound of cup 205 ml", "1450 ÷ 205 = 7.07, so 7 cups"], "7 cups"],
  ["A lift can carry 800 kg. Each person weighs 75 kg to the nearest kg. What is the greatest number of people that can safely use the lift?", 2, ["Upper bound 75.5 kg", "800 ÷ 75.5 = 10.6, so 10"], "10 people"],
  { stem: "a = 3.6 correct to 1 decimal place. b = 1.25 correct to 2 decimal places.",
    parts: [
      { p: "(a)", q: "Write down the bounds of b.", marks: 1, points: ["1.245 and 1.255"], model: "1.245 ≤ b < 1.255" },
      { p: "(b)", q: "Work out the upper bound of {a/b}.", marks: 2, points: ["3.65 ÷ 1.245", "2.9317…"], model: "3.65 ÷ 1.245 = 2.9317…" },
      { p: "(c)", q: "Work out the lower bound of {a/b}.", marks: 2, points: ["3.55 ÷ 1.255", "2.8286…"], model: "3.55 ÷ 1.255 = 2.8286…" },
      { p: "(d)", q: "Give the value of {a/b} to a suitable degree of accuracy. Explain.", marks: 2, points: ["3", "Both bounds round to 3 to 1 significant figure"], model: "3, because both bounds round to 3 (1 s.f.)." }
    ] },
  ["A circle has radius 5 cm to the nearest cm. Work out the upper bound of its area.", 2, ["π × 5.5²", "95.03 cm²"], "95.03 cm²"],
  ["A mass is 250 g to the nearest 10 g and its volume is 40 cm³ to the nearest cm³. Work out the lower bound of its density.", 3, ["Lower mass 245", "Upper volume 40.5", "6.05 g/cm³"], "245 ÷ 40.5 = 6.05 g/cm³"],
  ["The hypotenuse of a right-angled triangle is 10 cm to the nearest cm and one angle is 30° to the nearest degree. Work out the upper bound of the side opposite the angle.", 3, ["10.5 cm and 30.5°", "10.5 × sin 30.5", "5.33 cm"], "10.5 × sin 30.5 = 5.33 cm"],
  ["Explain why the lower bound of a − b uses the lower bound of a and the upper bound of b.", 1, ["To make the difference as small as possible"], "Taking the smallest a and largest b gives the smallest difference."]
]);

/* ---------------------------------------------------------------- 1.9 Standard form */
Q("stdform", [
  ["Write 4.3 × 10^{−3} as an ordinary number.", 1, ["0.0043"], "0.0043"],
  ["Write 0.00006 in standard form.", 1, ["6 × 10^{−5}"], "6 × 10^{−5}"],
  ["Work out (2.4 × 10⁶) × (5 × 10^{−2}). Give your answer in standard form.", 2, ["12 × 10⁴", "1.2 × 10⁵"], "1.2 × 10⁵"],
  ["Work out (9 × 10⁸) ÷ (3 × 10^{−2}). Give your answer in standard form.", 2, ["3 and 10^{10}", "3 × 10^{10}"], "3 × 10^{10}"],
  ["Work out 3.2 × 10⁴ + 5 × 10³. Give your answer in standard form.", 2, ["32 000 + 5000 = 37 000", "3.7 × 10⁴"], "3.7 × 10⁴"],
  ["Work out 6.1 × 10⁵ − 4 × 10⁴. Give your answer in standard form.", 2, ["610 000 − 40 000 = 570 000", "5.7 × 10⁵"], "5.7 × 10⁵"],
  ["Write 45 × 10³ in standard form.", 1, ["4.5 × 10⁴"], "4.5 × 10⁴"],
  ["Write 0.8 × 10^{−2} in standard form.", 1, ["8 × 10^{−3}"], "8 × 10^{−3}"],
  ["Work out √(1.6 × 10⁹). Give your answer in standard form.", 2, ["16 × 10⁸", "4 × 10⁴"], "√16 × √10⁸ = 4 × 10⁴"],
  ["Work out (2 × 10³)³", 1, ["8 × 10⁹"], "8 × 10⁹"],
  ["Light travels at 3 × 10⁸ m/s. How long does it take to travel 1.5 × 10^{11} m?", 2, ["1.5 × 10^{11} ÷ 3 × 10⁸", "500 s"], "5 × 10² = 500 s"],
  ["An atom has a diameter of 1 × 10^{−10} m. How many atoms side by side make 1 mm?", 2, ["1 mm = 10^{−3} m", "10⁷ atoms"], "10^{−3} ÷ 10^{−10} = 10⁷"],
  ["Write in order, smallest first: 5 × 10^{−3}, 4.9 × 10^{−2}, 0.0051", 2, ["0.0051 = 5.1 × 10^{−3}", "5 × 10^{−3}, 0.0051, 4.9 × 10^{−2}"], "5 × 10^{−3}, 0.0051, 4.9 × 10^{−2}"],
  { stem: "The population of the UK is 6.7 × 10⁷. Its area is 2.4 × 10⁵ km². The world population is 8 × 10⁹.",
    parts: [
      { p: "(a)", q: "Work out the number of people per km² in the UK, to the nearest whole number.", marks: 2, points: ["6.7 × 10⁷ ÷ 2.4 × 10⁵", "279"], model: "279 people per km²" },
      { p: "(b)", q: "What percentage of the world's population lives in the UK? Give 2 significant figures.", marks: 2, points: ["6.7 × 10⁷ ÷ 8 × 10⁹ = 0.008375", "0.84%"], model: "0.84%" }
    ] },
  ["x = 2 × 10ⁿ. Write x² in standard form.", 1, ["4 × 10^{2n}"], "4 × 10^{2n}"],
  ["Work out {1/(4 × 10³)}. Give your answer in standard form.", 2, ["0.00025", "2.5 × 10^{−4}"], "2.5 × 10^{−4}"],
  ["Work out (3.2 × 10⁵)² ÷ (8 × 10³). Give your answer in standard form.", 2, ["1.024 × 10^{11}", "1.28 × 10⁷"], "1.28 × 10⁷"],
  ["Explain why 12 × 10⁵ is not in standard form.", 1, ["The first number must be at least 1 and less than 10"], "12 is not between 1 and 10; it should be 1.2 × 10⁶."]
]);

/* ---------------------------------------------------------------- 2.2 Expanding and factorising quadratics */
Q("factorise2", [
  ["Factorise 2x² + 7x + 3", 2, ["Splits 7x into 6x + x", "(2x + 1)(x + 3)"], "(2x + 1)(x + 3)"],
  ["Factorise 3x² − 10x − 8", 2, ["ac = −24: −12 and 2", "(3x + 2)(x − 4)"], "(3x + 2)(x − 4)"],
  ["Factorise 4x² − 9", 1, ["(2x + 3)(2x − 3)"], "(2x + 3)(2x − 3)"],
  ["Factorise fully 2x² − 18", 2, ["2(x² − 9)", "2(x + 3)(x − 3)"], "2(x + 3)(x − 3)"],
  ["Factorise x²y − xy²", 1, ["xy(x − y)"], "xy(x − y)"],
  ["Expand and simplify (3x − 2)(2x + 5)", 2, ["6x² + 15x − 4x − 10", "6x² + 11x − 10"], "6x² + 11x − 10"],
  ["Expand and simplify (x + 1)(x + 2)(x + 3)", 3, ["(x + 1)(x + 2) = x² + 3x + 2", "Multiplies by (x + 3)", "x³ + 6x² + 11x + 6"], "x³ + 6x² + 11x + 6"],
  ["Factorise 5x² + 14x − 3", 2, ["ac = −15: 15 and −1", "(5x − 1)(x + 3)"], "(5x − 1)(x + 3)"],
  ["Factorise ax + ay + bx + by", 2, ["a(x + y) + b(x + y)", "(a + b)(x + y)"], "(a + b)(x + y)"],
  ["Simplify and factorise (x + 3)² − (x − 1)²", 3, ["x² + 6x + 9 − (x² − 2x + 1)", "8x + 8", "8(x + 1)"], "8(x + 1)"],
  ["Prove that (2n + 1)² − (2n − 1)² is a multiple of 8 for all integers n.", 3, ["4n² + 4n + 1 − (4n² − 4n + 1)", "= 8n", "8n is a multiple of 8"], "The difference is 8n, which is always a multiple of 8."],
  ["Factorise 6x² − x − 2", 2, ["ac = −12: −4 and 3", "(3x − 2)(2x + 1)"], "(3x − 2)(2x + 1)"],
  ["Factorise 9x² − 25y²", 1, ["(3x + 5y)(3x − 5y)"], "(3x + 5y)(3x − 5y)"],
  { stem: "A rectangle has area (2x² + 11x + 12) cm².",
    parts: [
      { p: "(a)", q: "Factorise 2x² + 11x + 12", marks: 2, points: ["ac = 24: 8 and 3", "(2x + 3)(x + 4)"], model: "(2x + 3)(x + 4)" },
      { p: "(b)", q: "The length is (x + 4) cm. Write down the width.", marks: 1, points: ["(2x + 3) cm"], model: "(2x + 3) cm" },
      { p: "(c)", q: "Work out the area when x = 5, and check using your factors.", marks: 2, points: ["50 + 55 + 12 = 117", "13 × 9 = 117 cm²"], model: "117 cm² (9 × 13)" }
    ] },
  ["Expand and simplify (2x − 3)²", 2, ["4x² − 6x − 6x + 9", "4x² − 12x + 9"], "4x² − 12x + 9"],
  ["Show that (x − 3)(x + 3) − (x − 3)² = 6(x − 3)", 2, ["x² − 9 − (x² − 6x + 9)", "6x − 18 = 6(x − 3)"], "6x − 18 = 6(x − 3)"],
  ["Use factorising to work out 101² − 99² without a calculator.", 2, ["(101 + 99)(101 − 99)", "200 × 2 = 400"], "400"]
]);

/* ---------------------------------------------------------------- 2.2 Algebraic fractions */
Q("algfrac", [
  ["Simplify {6x/9x²}", 1, ["{2/3x}"], "{2/3x}"],
  ["Simplify {(x² − 9)/(x + 3)}", 2, ["(x + 3)(x − 3)", "x − 3"], "x − 3"],
  ["Simplify fully {(x² + 5x + 6)/(x² − 4)}", 3, ["Top (x + 2)(x + 3)", "Bottom (x + 2)(x − 2)", "{(x + 3)/(x − 2)}"], "{(x + 3)/(x − 2)}"],
  ["Write {x/3} + {x/4} as a single fraction.", 2, ["{4x/12} + {3x/12}", "{7x/12}"], "{7x/12}"],
  ["Write {2/x} + {3/(x + 1)} as a single fraction.", 3, ["Common denominator x(x + 1)", "2(x + 1) + 3x", "{(5x + 2)/(x(x + 1))}"], "{(5x + 2)/(x(x + 1))}"],
  ["Write {3/(x − 2)} − {1/(x + 2)} as a single fraction.", 3, ["Common denominator (x − 2)(x + 2)", "3(x + 2) − (x − 2) = 2x + 8", "{(2x + 8)/(x² − 4)}"], "{(2x + 8)/(x² − 4)}"],
  ["Simplify {x/2} × {4/x²}", 2, ["{4x/2x²}", "{2/x}"], "{2/x}"],
  ["Simplify {(x + 1)/3} ÷ {(x + 1)/6}", 2, ["{(x + 1)/3} × {6/(x + 1)}", "2"], "2"],
  ["Solve {x/3} + {x/5} = 8", 2, ["{8x/15} = 8", "x = 15"], "x = 15"],
  ["Solve {3/x} = {5/(x + 4)}", 2, ["3(x + 4) = 5x", "x = 6"], "3x + 12 = 5x, x = 6"],
  ["Solve {(x + 2)/4} − {(x − 1)/3} = 1", 3, ["Multiply by 12: 3(x + 2) − 4(x − 1) = 12", "−x + 10 = 12", "x = −2"], "x = −2"],
  ["Simplify fully {(2x² − 8)/(x² − 2x)}", 3, ["Top 2(x + 2)(x − 2)", "Bottom x(x − 2)", "{2(x + 2)/x}"], "{2(x + 2)/x}"],
  ["Simplify fully {(x² − x − 12)/(2x² + 7x + 3)}", 3, ["Top (x − 4)(x + 3)", "Bottom (2x + 1)(x + 3)", "{(x − 4)/(2x + 1)}"], "{(x − 4)/(2x + 1)}"],
  { stem: "This question is about {1/(x + 1)} + {1/(x − 1)}",
    parts: [
      { p: "(a)", q: "Write it as a single fraction.", marks: 2, points: ["(x − 1) + (x + 1) over (x + 1)(x − 1)", "{2x/(x² − 1)}"], model: "{2x/(x² − 1)}" },
      { p: "(b)", q: "Solve {1/(x + 1)} + {1/(x − 1)} = 1. Give your answers to 3 significant figures.", marks: 3, points: ["2x = x² − 1", "x² − 2x − 1 = 0", "x = 2.41 or x = −0.414"], model: "x = 1 ± √2 = 2.41 or −0.414" }
    ] },
  ["Explain why x cannot equal 2 in {5/(x − 2)}.", 1, ["The denominator would be 0, and you cannot divide by 0"], "You can't divide by zero."],
  ["Solve {12/x} = x + 1", 3, ["12 = x² + x", "x² + x − 12 = 0, (x + 4)(x − 3) = 0", "x = 3 or x = −4"], "x = 3 or x = −4"],
  ["Simplify {(4x + 8)/(x² + 2x)}", 2, ["4(x + 2) over x(x + 2)", "{4/x}"], "{4/x}"],
  ["Show that {1/n} − {1/(n + 1)} = {1/(n(n + 1))}", 2, ["Common denominator n(n + 1)", "(n + 1 − n) = 1 on top"], "{(n + 1 − n)/(n(n + 1))} = {1/(n(n + 1))}"]
]);

/* ---------------------------------------------------------------- 2.3 Completing the square */
Q("ctsq", [
  ["Write x² + 6x + 2 in the form (x + a)² + b.", 2, ["(x + 3)²", "− 7"], "(x + 3)² − 7"],
  ["Write x² − 10x in the form (x − a)² + b.", 1, ["(x − 5)² − 25"], "(x − 5)² − 25"],
  ["Write x² + 4x + 9 in completed square form and write down the minimum point of y = x² + 4x + 9.", 2, ["(x + 2)² + 5", "(−2, 5)"], "(x + 2)² + 5, minimum at (−2, 5)"],
  ["Write 2x² + 12x + 5 in the form a(x + b)² + c.", 3, ["2(x² + 6x) + 5", "2[(x + 3)² − 9] + 5", "2(x + 3)² − 13"], "2(x + 3)² − 13"],
  ["Solve (x − 3)² = 7. Give your answers in surd form.", 2, ["x − 3 = ±√7", "x = 3 ± √7"], "x = 3 ± √7"],
  ["Solve x² + 6x − 4 = 0 by completing the square. Give exact answers.", 3, ["(x + 3)² − 13 = 0", "x + 3 = ±√13", "x = −3 ± √13"], "x = −3 ± √13"],
  ["Write x² − 3x + 1 in the form (x − a)² + b.", 2, ["(x − {3/2})²", "− {5/4}"], "(x − {3/2})² − {5/4}"],
  ["Use completing the square to show that x² + 2x + 5 = 0 has no real solutions.", 2, ["(x + 1)² + 4", "(x + 1)² ≥ 0, so the expression is at least 4 and never 0"], "(x + 1)² + 4 is always at least 4, so it never equals 0."],
  ["Find the turning point of y = x² − 8x + 10.", 2, ["(x − 4)² − 6", "(4, −6)"], "(4, −6)"],
  ["Find the maximum value of 5 + 4x − x² and the value of x where it occurs.", 3, ["−(x² − 4x) + 5", "9 − (x − 2)²", "Maximum 9 when x = 2"], "9 − (x − 2)², so maximum 9 at x = 2"],
  ["Show that x² − 6x + 11 is always positive.", 2, ["(x − 3)² + 2", "Square ≥ 0, so at least 2"], "(x − 3)² + 2 ≥ 2 > 0"],
  ["x² + ax + 13 = (x + 3)² + b. Find a and b.", 2, ["a = 6", "b = 13 − 9 = 4"], "a = 6, b = 4"],
  ["Solve x² − 4x − 1 = 0. Give your answers in the form p ± √q.", 3, ["(x − 2)² − 5 = 0", "x − 2 = ±√5", "x = 2 ± √5"], "x = 2 ± √5"],
  { stem: "f(x) = x² + 8x + 7",
    parts: [
      { p: "(a)", q: "Write f(x) in the form (x + a)² + b.", marks: 2, points: ["(x + 4)²", "− 9"], model: "(x + 4)² − 9" },
      { p: "(b)", q: "Write down the coordinates of the turning point of y = f(x).", marks: 1, points: ["(−4, −9)"], model: "(−4, −9)" },
      { p: "(c)", q: "Use your answer to (a) to solve f(x) = 0.", marks: 2, points: ["x + 4 = ±3", "x = −1 or x = −7"], model: "x = −1 or x = −7" }
    ] },
  ["Write down the equation of the line of symmetry of y = (x − 5)² + 2.", 1, ["x = 5"], "x = 5"],
  ["Write 3x² − 6x + 1 in the form a(x − b)² + c.", 3, ["3(x² − 2x) + 1", "3[(x − 1)² − 1] + 1", "3(x − 1)² − 2"], "3(x − 1)² − 2"],
  ["Solve x² + 10x + 25 = 0", 1, ["x = −5 (repeated)"], "(x + 5)² = 0, x = −5"],
  ["For y = x² + 2x − 3, find where the curve crosses the y-axis and its minimum point.", 2, ["(0, −3)", "(x + 1)² − 4, so (−1, −4)"], "Crosses at (0, −3); minimum (−1, −4)"]
]);

/* ---------------------------------------------------------------- 2.4 Changing the subject (harder) */
Q("subject2", [
  ["Make x the subject of ax + b = cx + d", 3, ["ax − cx = d − b", "x(a − c) = d − b", "x = {(d − b)/(a − c)}"], "x = {(d − b)/(a − c)}"],
  ["Make r the subject of V = {4/3}πr³", 2, ["r³ = {3V/4π}", "r = ∛({3V/4π})"], "r = ∛({3V/4π})"],
  ["Make u the subject of v² = u² + 2as", 2, ["u² = v² − 2as", "u = √(v² − 2as)"], "u = √(v² − 2as)"],
  ["Make x the subject of y = {(x + 2)/(x − 3)}", 4, ["y(x − 3) = x + 2", "xy − 3y = x + 2", "x(y − 1) = 3y + 2", "x = {(3y + 2)/(y − 1)}"], "x = {(3y + 2)/(y − 1)}"],
  ["Make l the subject of T = 2π√({l/g})", 3, ["{T/2π} = √({l/g})", "{T²/4π²} = {l/g}", "l = {gT²/4π²}"], "l = {gT²/4π²}"],
  ["Make a the subject of 3(a − b) = 2a + 5", 2, ["3a − 3b = 2a + 5", "a = 5 + 3b"], "a = 5 + 3b"],
  ["Make x the subject of {x/a} + {x/b} = 1", 3, ["Multiply by ab: bx + ax = ab", "x(a + b) = ab", "x = {ab/(a + b)}"], "x = {ab/(a + b)}"],
  ["Make t the subject of s = ½gt²", 2, ["t² = {2s/g}", "t = √({2s/g})"], "t = √({2s/g})"],
  ["Make h the subject of A = 2πr² + 2πrh", 2, ["2πrh = A − 2πr²", "h = {(A − 2πr²)/2πr}"], "h = {(A − 2πr²)/2πr}"],
  ["Make R the subject of {1/R} = {1/a} + {1/b}", 3, ["{1/R} = {(a + b)/ab}", "Takes reciprocal", "R = {ab/(a + b)}"], "R = {ab/(a + b)}"],
  ["Make x the subject of y = √(x + 4)", 2, ["y² = x + 4", "x = y² − 4"], "x = y² − 4"],
  ["Make m the subject of E = ½mv²", 1, ["m = {2E/v²}"], "m = {2E/v²}"],
  ["Make y the subject of 5x − 2y = 8", 2, ["2y = 5x − 8", "y = {(5x − 8)/2}"], "y = {(5x − 8)/2}"],
  { stem: "The formula F = {9C/5} + 32 converts °C to °F.",
    parts: [
      { p: "(a)", q: "Make C the subject.", marks: 2, points: ["F − 32 = {9C/5}", "C = {5(F − 32)/9}"], model: "C = {5(F − 32)/9}" },
      { p: "(b)", q: "Convert 212 °F into °C.", marks: 1, points: ["100 °C"], model: "5 × 180 ÷ 9 = 100 °C" },
      { p: "(c)", q: "Find the temperature that is the same in °C and °F.", marks: 2, points: ["C = {9C/5} + 32", "C = −40"], model: "−{4C/5} = 32, so −40°" }
    ] },
  ["Make x the subject of k = {(3x − 1)/(2x + 5)}", 4, ["k(2x + 5) = 3x − 1", "2kx + 5k = 3x − 1", "x(2k − 3) = −1 − 5k", "x = {(5k + 1)/(3 − 2k)}"], "x = {(5k + 1)/(3 − 2k)}"],
  ["Make b the subject of a² = b² + c²", 1, ["b = √(a² − c²)"], "b = √(a² − c²)"],
  ["Make n the subject of S = {n(a + l)/2}", 2, ["2S = n(a + l)", "n = {2S/(a + l)}"], "n = {2S/(a + l)}"],
  ["Make w the subject of y = {(w² − 1)/3}", 2, ["w² = 3y + 1", "w = ±√(3y + 1)"], "w = ±√(3y + 1)"]
]);

/* ---------------------------------------------------------------- 2.5 Direct and inverse proportion */
Q("proportion", [
  ["y is directly proportional to x. y = 20 when x = 4. Find a formula for y in terms of x.", 2, ["y = kx, 20 = 4k", "y = 5x"], "y = 5x"],
  ["y is directly proportional to x². y = 45 when x = 3. Find y when x = 4.", 3, ["y = kx², 45 = 9k", "k = 5", "y = 80"], "y = 5 × 16 = 80"],
  ["y is inversely proportional to x. y = 6 when x = 4. Find y when x = 3.", 3, ["y = {k/x}", "k = 24", "y = 8"], "y = {24/3} = 8"],
  ["y is inversely proportional to x². y = 10 when x = 2. Find y when x = 4.", 3, ["y = {k/x²}", "k = 40", "y = 2.5"], "y = {40/16} = 2.5"],
  ["d is directly proportional to t². d = 20 when t = 2. Find t when d = 125 (t > 0).", 3, ["k = 5", "t² = 25", "t = 5"], "t = 5"],
  ["Describe the graph of y against x when y is directly proportional to x.", 1, ["A straight line through the origin"], "A straight line through the origin."],
  ["y is directly proportional to x². What happens to y when x is doubled?", 1, ["It is multiplied by 4"], "y becomes 4 times bigger."],
  ["y is inversely proportional to x. What happens to y when x is trebled?", 1, ["It is divided by 3"], "y is divided by 3."],
  ["y is directly proportional to the cube root of x. y = 6 when x = 8. Find y when x = 64.", 3, ["y = k∛x, 6 = 2k", "k = 3", "y = 12"], "y = 3 × 4 = 12"],
  ["The time to finish a job is inversely proportional to the number of workers. 5 workers take 12 days. How long would 8 workers take?", 2, ["60 worker-days", "7.5 days"], "60 ÷ 8 = 7.5 days"],
  ["Light intensity I is inversely proportional to the square of the distance d. I = 50 when d = 2. Find I when d = 5.", 3, ["I = {k/d²}", "k = 200", "I = 8"], "I = {200/25} = 8"],
  ["P is inversely proportional to the square of r. Write a formula for P using a constant k.", 1, ["P = {k/r²}"], "P = {k/r²}"],
  ["y is directly proportional to x. x increases by 20%. By what percentage does y increase?", 1, ["20%"], "20%"],
  { stem: "The cost C of a pizza is directly proportional to the square of its diameter d cm. A 25 cm pizza costs £10.",
    parts: [
      { p: "(a)", q: "Find a formula for C in terms of d.", marks: 2, points: ["10 = k × 625", "C = 0.016d²"], model: "k = 0.016, C = 0.016d²" },
      { p: "(b)", q: "Work out the cost of a 30 cm pizza.", marks: 1, points: ["£14.40"], model: "0.016 × 900 = £14.40" },
      { p: "(c)", q: "Find the diameter of a pizza costing £16, to 3 significant figures.", marks: 2, points: ["d² = 1000", "31.6 cm"], model: "√1000 = 31.6 cm" }
    ] },
  ["x: 1, 2, 4 and y: 16, 8, 4. Show that y is inversely proportional to x and find the formula.", 2, ["xy = 16 each time", "y = {16/x}"], "xy is always 16, so y = {16/x}"],
  ["y is directly proportional to √x. y = 12 when x = 9. Find x when y = 20.", 3, ["y = k√x, k = 4", "√x = 5", "x = 25"], "x = 25"],
  ["The frequency of a string is inversely proportional to its length. A 50 cm string has frequency 400 Hz. What is the frequency of a 40 cm string?", 2, ["k = 20 000", "500 Hz"], "20 000 ÷ 40 = 500 Hz"],
  ["F is inversely proportional to d². What happens to F when d is halved?", 1, ["It is multiplied by 4"], "F becomes 4 times bigger."]
]);

/* ---------------------------------------------------------------- 2.6 Simultaneous equations */
Q("simul", [
  ["Solve 2x + y = 11 and x − y = 1", 3, ["Add: 3x = 12", "x = 4", "y = 3"], "x = 4, y = 3"],
  ["Solve 3x + 2y = 16 and x + 2y = 8", 3, ["Subtract: 2x = 8", "x = 4", "y = 2"], "x = 4, y = 2"],
  ["Solve 5x − 2y = 19 and 3x + 4y = 1", 3, ["Doubles first: 10x − 4y = 38", "Adds: 13x = 39, x = 3", "y = −2"], "x = 3, y = −2"],
  ["Solve y = 2x + 1 and y = 5x − 8", 2, ["2x + 1 = 5x − 8, x = 3", "y = 7"], "x = 3, y = 7"],
  ["Solve 4x + 3y = 23 and 2x − y = 1", 3, ["y = 2x − 1 substituted: 10x − 3 = 23", "x = 2.6", "y = 4.2"], "x = 2.6, y = 4.2"],
  ["2 pens and 3 pencils cost £2.70. 1 pen and 2 pencils cost £1.60. Find the cost of each.", 4, ["2p + 3q = 270 and p + 2q = 160", "Doubles second: 2p + 4q = 320", "q = 50p", "p = 60p"], "Pen 60p, pencil 50p"],
  ["How can you see the solution to two simultaneous linear equations on a graph?", 1, ["Where the two lines cross (intersection point)"], "It is the point where the lines cross."],
  ["Explain why 2x + y = 5 and 4x + 2y = 3 have no solution.", 2, ["Both have gradient −2 – the lines are parallel", "So they never meet"], "The lines are parallel (gradient −2), so they never meet."],
  ["Solve 3x − 2y = 4 and 2x + 3y = 7", 3, ["9x − 6y = 12 and 4x + 6y = 14", "13x = 26, x = 2", "y = 1"], "x = 2, y = 1"],
  ["Two numbers add to 40 and their difference is 12. Find the numbers.", 3, ["x + y = 40, x − y = 12", "x = 26", "y = 14"], "26 and 14"],
  ["Solve 7x + 2y = 4 and 3x + 2y = 0", 3, ["Subtract: 4x = 4", "x = 1", "y = −1.5"], "x = 1, y = −1.5"],
  ["3 adult and 2 child tickets cost £41. 2 adult and 3 child tickets cost £39. Find the price of each ticket.", 4, ["3a + 2c = 41, 2a + 3c = 39", "9a + 6c = 123, 4a + 6c = 78", "a = £9", "c = £7"], "Adult £9, child £7"],
  ["The line y = mx + c passes through (1, 5) and (3, 11). Find m and c.", 3, ["m + c = 5, 3m + c = 11", "m = 3", "c = 2"], "m = 3, c = 2"],
  { stem: "Apples cost a pence each and bananas cost b pence each. 4 apples and 3 bananas cost 155p. 2 apples and 5 bananas cost 165p.",
    parts: [
      { p: "(a)", q: "Write two equations.", marks: 1, points: ["4a + 3b = 155 and 2a + 5b = 165"], model: "4a + 3b = 155, 2a + 5b = 165" },
      { p: "(b)", q: "Solve them to find a and b.", marks: 3, points: ["4a + 10b = 330", "7b = 175, b = 25", "a = 20"], model: "a = 20p, b = 25p" },
      { p: "(c)", q: "Work out the cost of 6 apples and 6 bananas.", marks: 1, points: ["£2.70"], model: "6 × 45 = 270p = £2.70" }
    ] },
  ["Solve {x/2} + y = 4 and x − {y/3} = 1", 3, ["y = 4 − {x/2}", "x − (4 − {x/2}) ÷ 3 = 1 leads to 3.5x = 7", "x = 2, y = 3"], "x = 2, y = 3"],
  ["Show that x = 2, y = −1 is a solution of 3x + 4y = 2", 1, ["6 − 4 = 2 ✓"], "3 × 2 + 4 × (−1) = 2 ✓"],
  ["Ana is 5 years older than Ben. Three years ago, Ana was twice as old as Ben. How old are they now?", 3, ["a = b + 5 and a − 3 = 2(b − 3)", "b + 2 = 2b − 6, b = 8", "a = 13"], "Ben 8, Ana 13"],
  ["Solve 2x + 3y = 12 and 5x − 3y = 9", 2, ["Add: 7x = 21, x = 3", "y = 2"], "x = 3, y = 2"]
]);

/* ---------------------------------------------------------------- 2.7 Quadratic equations */
Q("quadeq", [
  ["Solve x² − 5x + 6 = 0", 2, ["(x − 2)(x − 3) = 0", "x = 2 or x = 3"], "x = 2 or 3"],
  ["Solve x² + 2x − 15 = 0", 2, ["(x + 5)(x − 3) = 0", "x = 3 or x = −5"], "x = 3 or −5"],
  ["Solve 2x² − 7x + 3 = 0", 3, ["(2x − 1)(x − 3) = 0", "x = ½", "x = 3"], "x = ½ or 3"],
  ["Solve x² − 16 = 0", 1, ["x = 4 or x = −4"], "x = ±4"],
  ["Solve x² = 5x", 2, ["x(x − 5) = 0", "x = 0 or x = 5"], "x = 0 or 5 (don't divide by x – you lose x = 0)"],
  ["Solve x² + 4x − 7 = 0. Give your answers to 2 decimal places.", 3, ["{(−4 ± √(16 + 28))/2}", "−2 ± √11", "x = 1.32 or x = −5.32"], "x = 1.32 or −5.32"],
  ["Solve 3x² − 2x − 4 = 0. Give your answers to 3 significant figures.", 3, ["{(2 ± √(4 + 48))/6}", "{(2 ± √52)/6}", "x = 1.54 or x = −0.869"], "x = 1.54 or −0.869"],
  ["Work out the discriminant of x² + 3x + 5 and say what it tells you.", 2, ["9 − 20 = −11", "Negative, so no real solutions"], "−11 < 0, so there are no real solutions."],
  ["Solve x(x + 4) = 21", 3, ["x² + 4x − 21 = 0", "(x + 7)(x − 3) = 0", "x = 3 or x = −7"], "x = 3 or −7"],
  ["A rectangle's length is 3 cm more than its width. Its area is 40 cm². Find its dimensions.", 3, ["w(w + 3) = 40", "(w + 8)(w − 5) = 0", "5 cm by 8 cm"], "w = 5, so 5 cm by 8 cm"],
  ["Write a quadratic equation with solutions x = 2 and x = −5.", 2, ["(x − 2)(x + 5) = 0", "x² + 3x − 10 = 0"], "x² + 3x − 10 = 0"],
  ["Solve 4x² − 25 = 0", 2, ["x² = {25/4}", "x = ±2.5"], "x = ±{5/2}"],
  ["Solve 2x² + 5x = 12", 3, ["2x² + 5x − 12 = 0", "(2x − 3)(x + 4) = 0", "x = 1.5 or x = −4"], "x = 1.5 or −4"],
  { stem: "A ball is thrown upwards. Its height, h metres, after t seconds is h = 20t − 5t².",
    parts: [
      { p: "(a)", q: "Find when the ball is 15 m high.", marks: 3, points: ["5t² − 20t + 15 = 0", "t² − 4t + 3 = 0, (t − 1)(t − 3) = 0", "t = 1 s and t = 3 s"], model: "t = 1 s and 3 s" },
      { p: "(b)", q: "Explain why there are two answers.", marks: 1, points: ["Once going up, once coming down"], model: "It passes 15 m on the way up and on the way down." },
      { p: "(c)", q: "When does the ball land?", marks: 1, points: ["t = 4 s"], model: "5t(4 − t) = 0, so t = 4 s" }
    ] },
  ["Solve x + {1/x} = 2.5", 3, ["x² − 2.5x + 1 = 0 (or 2x² − 5x + 2 = 0)", "(2x − 1)(x − 2) = 0", "x = 0.5 or x = 2"], "x = 0.5 or 2"],
  ["The product of two consecutive positive integers is 132. Find them.", 3, ["n(n + 1) = 132", "n² + n − 132 = 0, (n + 12)(n − 11) = 0", "11 and 12"], "11 and 12"],
  ["Solve (x − 2)² = 3x − 2", 3, ["x² − 4x + 4 = 3x − 2", "x² − 7x + 6 = 0", "x = 1 or x = 6"], "x = 1 or 6"],
  ["What does it mean when b² − 4ac = 0?", 1, ["There is exactly one (repeated) solution"], "The equation has one repeated root."]
]);

/* ---------------------------------------------------------------- 2.6 Linear and quadratic simultaneous equations */
Q("simquad", [
  ["Solve y = x + 1 and x² + y² = 25", 4, ["x² + (x + 1)² = 25", "2x² + 2x − 24 = 0, x² + x − 12 = 0", "x = 3, y = 4", "x = −4, y = −3"], "(3, 4) and (−4, −3)"],
  ["Solve y = 2x and y = x² − 3", 3, ["x² − 2x − 3 = 0", "x = 3, y = 6", "x = −1, y = −2"], "(3, 6) and (−1, −2)"],
  ["Solve y = x² and y = x + 6", 3, ["x² − x − 6 = 0", "x = 3, y = 9", "x = −2, y = 4"], "(3, 9) and (−2, 4)"],
  ["Solve x + y = 5 and xy = 6", 3, ["x(5 − x) = 6, x² − 5x + 6 = 0", "x = 2, y = 3", "x = 3, y = 2"], "x = 2, y = 3 or x = 3, y = 2"],
  ["What do the solutions of a linear and a quadratic equation represent on a graph?", 1, ["The points where the line meets the curve"], "Where the line crosses the curve."],
  ["Solve y = 3 − x and x² + y² = 9", 3, ["x² + (3 − x)² = 9, 2x² − 6x = 0", "x = 0, y = 3", "x = 3, y = 0"], "(0, 3) and (3, 0)"],
  ["Solve y = x² − 4x + 5 and y = 2x − 4. What does your answer show about the line?", 3, ["x² − 6x + 9 = 0", "x = 3, y = 2 (one solution)", "The line is a tangent to the curve"], "(3, 2) only, so the line is a tangent."],
  ["Show that the line y = x − 2 does not meet the curve y = x².", 3, ["x² = x − 2, x² − x + 2 = 0", "Discriminant 1 − 8 = −7", "Negative, so no real solutions – they do not meet"], "The discriminant is −7, so there are no points of intersection."],
  ["Solve 2x + y = 7 and x² + y = 13. Give your answers to 2 decimal places.", 4, ["Subtract: x² − 2x = 6", "x² − 2x − 6 = 0, x = 1 ± √7", "x = 3.65, y = −0.29", "x = −1.65, y = 10.29"], "(3.65, −0.29) and (−1.65, 10.29)"],
  ["Solve y = x + 2 and xy = 15", 3, ["x(x + 2) = 15, x² + 2x − 15 = 0", "x = 3, y = 5", "x = −5, y = −3"], "(3, 5) and (−5, −3)"],
  ["Find where the line y = x meets the circle x² + y² = 50.", 2, ["2x² = 50, x = ±5", "(5, 5) and (−5, −5)"], "(5, 5) and (−5, −5)"],
  ["Solve x − y = 1 and x² − y² = 9", 3, ["(x − y)(x + y) = 9, so x + y = 9", "x = 5", "y = 4"], "x = 5, y = 4"],
  ["Solve y = 2x² − 3x and y = x + 6", 3, ["2x² − 4x − 6 = 0, x² − 2x − 3 = 0", "x = 3, y = 9", "x = −1, y = 5"], "(3, 9) and (−1, 5)"],
  { stem: "The circle x² + y² = 10 and the line x + 2y = 5 meet at points A and B.",
    parts: [
      { p: "(a)", q: "Show that 5y² − 20y + 15 = 0", marks: 2, points: ["x = 5 − 2y substituted: (5 − 2y)² + y² = 10", "25 − 20y + 5y² = 10, so 5y² − 20y + 15 = 0"], model: "(5 − 2y)² + y² = 10 gives 5y² − 20y + 15 = 0" },
      { p: "(b)", q: "Find the coordinates of A and B.", marks: 3, points: ["y² − 4y + 3 = 0, y = 1 or 3", "y = 1, x = 3", "y = 3, x = −1"], model: "(3, 1) and (−1, 3)" },
      { p: "(c)", q: "Find the length AB in the form a√5.", marks: 2, points: ["√(4² + 2²) = √20", "2√5"], model: "√20 = 2√5" }
    ] },
  ["Find the value of k for which the line y = x + k just touches the curve y = x².", 3, ["x² − x − k = 0", "Discriminant 1 + 4k = 0", "k = −¼"], "k = −¼"],
  ["A rectangle has perimeter 20 cm and area 21 cm². Find its length and width.", 3, ["x + y = 10 and xy = 21", "x² − 10x + 21 = 0", "7 cm and 3 cm"], "7 cm by 3 cm"],
  ["Why do you usually substitute the linear equation into the quadratic one, not the other way round?", 1, ["The linear equation is easy to rearrange for one variable"], "It's easy to make x or y the subject of the linear equation."],
  ["Solve y = x and y = {1/x}", 2, ["x² = 1", "(1, 1) and (−1, −1)"], "(1, 1) and (−1, −1)"],
  ["Show that (3, 4) lies on both x² + y² = 25 and 3x + 4y = 25.", 2, ["9 + 16 = 25 ✓", "9 + 16 = 25 ✓"], "Both equations are satisfied."]
]);

})(window.SUBJECT.parts[1].sections);
