/* More exam questions for Year 9 (KS3) maths, so each topic has a bank of 20.
   Compact format: [question, marks, [mark-scheme points], model answer]
   or { stem, table, parts: [{ p: "(a)", q, marks, points, model }] } for a multi-part question.
   {a/b} shows a fraction. New questions are always added after the existing ones, so saved marks keep their place.
   Written for this app (not copied from any exam board). */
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

/* ---------------------------------------------------------------- Place value, rounding and estimating */
Q("rounding", [
  ["Round 4.5627 to 3 significant figures.", 1, ["4.56"], "4.56"],
  ["Round 0.004082 to 2 significant figures.", 1, ["0.0041"], "0.0041"],
  ["Round 385 600 to 2 significant figures.", 1, ["390 000"], "390 000"],
  ["Work out an estimate for {39.6 × 2.04/0.198}. Show your working.", 2, ["Rounds to {40 × 2/0.2}", "= 400"], "{40 × 2/0.2} = {80/0.2} = 400"],
  ["Work out an estimate for √48.7 × 3.1", 2, ["√49 × 3", "= 21"], "√49 × 3 = 7 × 3 = 21"],
  ["A length is 7.3 cm, correct to 1 decimal place. Write down the error interval for the length L.", 2, ["7.25 ≤ L", "L < 7.35"], "7.25 ≤ L < 7.35"],
  ["A crowd is 4500, correct to the nearest 100. Write down the least and greatest possible number of people.", 2, ["Least 4450", "Greatest 4549"], "Least 4450, greatest 4549 (people are whole numbers)."],
  ["Given that 47 × 63 = 2961, write down the value of (a) 4.7 × 6.3 (b) 2961 ÷ 0.63", 2, ["(a) 29.61", "(b) 4700"], "(a) 29.61 (b) 4700"],
  ["Write these in order, smallest first: 0.38, 0.4, 0.308, 0.083", 1, ["0.083, 0.308, 0.38, 0.4"], "0.083, 0.308, 0.38, 0.4"],
  ["Truncate 7.869 to 1 decimal place.", 1, ["7.8"], "7.8 (just chop off the rest)"],
  ["Round 59.96 to 1 decimal place.", 1, ["60.0"], "60.0"],
  ["Ali buys 28 books at £4.95 each. (a) Estimate the total cost. (b) Is your estimate too high or too low? Explain.", 2, ["(a) 30 × 5 = £150", "(b) Too high – both numbers were rounded up"], "(a) 30 × £5 = £150 (b) Too high, because both numbers were rounded up."],
  { stem: "A rectangle is 12.6 cm long and 4.8 cm wide. Both lengths are correct to 1 decimal place.",
    parts: [
      { p: "(a)", q: "Work out the area using these values. Give your answer to 3 significant figures.", marks: 2, points: ["12.6 × 4.8 = 60.48", "60.5 cm²"], model: "12.6 × 4.8 = 60.48 = 60.5 cm² (3 s.f.)" },
      { p: "(b)", q: "Write down the lower bound of the length.", marks: 1, points: ["12.55 cm"], model: "12.55 cm" },
      { p: "(c)", q: "Work out the upper bound of the area.", marks: 2, points: ["12.65 × 4.85", "= 61.3525 cm²"], model: "12.65 × 4.85 = 61.3525 cm²" }
    ] },
  ["Work out 24 ÷ 0.4 without a calculator.", 1, ["60"], "24 ÷ 0.4 = 240 ÷ 4 = 60"],
  ["Use a calculator to work out {(5.3² + 1.8)/√12.4}. Give your answer to 2 decimal places.", 2, ["8.488…", "8.49"], "29.89 ÷ 3.5213… = 8.488… = 8.49 (2 d.p.)"],
  ["A number rounded to 1 significant figure is 300. Write down the smallest possible number.", 1, ["250"], "250"],
  ["x = 8 when truncated to a whole number. Write down the error interval for x.", 2, ["8 ≤ x", "x < 9"], "8 ≤ x < 9"]
]);

/* ---------------------------------------------------------------- Negative numbers and order of operations */
Q("negatives", [
  ["Work out −3 − 8", 1, ["−11"], "−11"],
  ["Work out −6 − (−10)", 1, ["4"], "−6 + 10 = 4"],
  ["Work out (−3)² + (−2)³", 2, ["9 and −8", "= 1"], "9 + (−8) = 1"],
  ["Work out 20 − 4 × 3 + 1", 1, ["9"], "Multiply first: 20 − 12 + 1 = 9"],
  ["Work out (8 − 2 × 5)²", 2, ["8 − 10 = −2", "(−2)² = 4"], "(8 − 10)² = (−2)² = 4"],
  ["The temperature is −7 °C. It rises by 12 °C. What is the new temperature?", 1, ["5 °C"], "−7 + 12 = 5 °C"],
  ["At midnight it was −4 °C. At noon it was 9 °C. By how much did the temperature rise?", 1, ["13 °C"], "9 − (−4) = 13 °C"],
  ["Write these in order, smallest first: −3, 2, −7, 0, −1", 1, ["−7, −3, −1, 0, 2"], "−7, −3, −1, 0, 2"],
  ["Work out −48 ÷ −6", 1, ["8"], "8 (negative ÷ negative = positive)"],
  ["Work out 3 × −4 × −2", 1, ["24"], "3 × −4 = −12; −12 × −2 = 24"],
  ["Add one pair of brackets to make this correct: 6 × 4 − 2 + 1 = 13", 1, ["6 × (4 − 2) + 1 = 13"], "6 × (4 − 2) + 1 = 12 + 1 = 13"],
  ["Work out 5 − 3² × 2", 2, ["3² = 9, 9 × 2 = 18", "5 − 18 = −13"], "5 − 18 = −13"],
  ["Work out (−2)⁴ − 2⁴", 2, ["(−2)⁴ = 16 and 2⁴ = 16", "= 0"], "16 − 16 = 0"],
  { stem: "The table shows the midday temperatures one week.", table: { head: ["Day", "Mon", "Tue", "Wed", "Thu", "Fri"], rows: [["Temperature in °C", "−3", "2", "−5", "1", "−1"]] },
    parts: [
      { p: "(a)", q: "Which day was coldest?", marks: 1, points: ["Wednesday"], model: "Wednesday (−5 °C)" },
      { p: "(b)", q: "Work out the difference between the highest and lowest temperatures.", marks: 1, points: ["7 °C"], model: "2 − (−5) = 7 °C" },
      { p: "(c)", q: "Work out the mean temperature.", marks: 2, points: ["Total = −6", "−6 ÷ 5 = −1.2 °C"], model: "(−3 + 2 − 5 + 1 − 1) ÷ 5 = −6 ÷ 5 = −1.2 °C" }
    ] },
  ["A bank account is £45 overdrawn (−£45). £80 is paid in. What is the new balance?", 1, ["£35"], "−45 + 80 = £35"],
  ["Work out {(−12 + 4)/−2}", 2, ["Top = −8", "−8 ÷ −2 = 4"], "−8 ÷ −2 = 4"],
  ["Find two whole numbers that multiply to give −12 and add to give 1.", 2, ["4 and −3", "Checks: 4 × −3 = −12, 4 + −3 = 1"], "4 and −3"]
]);

/* ---------------------------------------------------------------- Factors, multiples and primes */
Q("primes", [
  ["List the prime numbers between 20 and 40.", 2, ["23, 29, 31, 37", "No extras / none missed"], "23, 29, 31, 37"],
  ["Explain why 51 is not a prime number.", 1, ["51 = 3 × 17, so it has factors other than 1 and itself"], "51 = 3 × 17, so it has more than two factors."],
  ["Write 60 as a product of its prime factors.", 2, ["Factor tree / repeated division", "2² × 3 × 5"], "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5"],
  ["Find the highest common factor (HCF) of 36 and 60.", 2, ["Lists factors or uses prime factors", "12"], "36 = 2² × 3², 60 = 2² × 3 × 5, so HCF = 2² × 3 = 12"],
  ["Find the lowest common multiple (LCM) of 12 and 18.", 2, ["Lists multiples or uses prime factors", "36"], "Multiples of 18: 18, 36 … 36 is also a multiple of 12, so LCM = 36"],
  ["126 = 2 × 3² × 7 and 90 = 2 × 3² × 5. Find the HCF and the LCM of 126 and 90.", 2, ["HCF = 2 × 3² = 18", "LCM = 2 × 3² × 5 × 7 = 630"], "HCF = 18, LCM = 630"],
  ["Bus A leaves every 12 minutes and bus B every 20 minutes. Both leave at 9:00 am. When do they next leave together?", 2, ["LCM of 12 and 20 = 60", "10:00 am"], "LCM = 60 minutes, so 10:00 am."],
  ["A floor is 48 cm by 72 cm. It is covered with identical square tiles with no gaps. What is the largest tile side length?", 2, ["HCF of 48 and 72", "24 cm"], "HCF(48, 72) = 24 cm"],
  ["List all the factors of 36.", 2, ["1, 2, 3, 4, 6, 9, 12, 18, 36", "All nine, no extras"], "1, 2, 3, 4, 6, 9, 12, 18, 36"],
  ["Write down the first five multiples of 7.", 1, ["7, 14, 21, 28, 35"], "7, 14, 21, 28, 35"],
  ["Is 1 a prime number? Explain.", 1, ["No – a prime has exactly two factors; 1 has only one"], "No, because a prime number has exactly two factors and 1 has only one."],
  ["Find a number between 50 and 60 that is a multiple of both 4 and 7.", 1, ["56"], "56"],
  ["Write down a cube number between 100 and 200.", 1, ["125"], "125 = 5³"],
  ["Work out √196", 1, ["14"], "14"],
  { stem: "A = 2³ × 3 × 5 and B = 2 × 3² × 7",
    parts: [
      { p: "(a)", q: "Work out the value of A.", marks: 1, points: ["120"], model: "8 × 3 × 5 = 120" },
      { p: "(b)", q: "Find the HCF of A and B.", marks: 1, points: ["2 × 3 = 6"], model: "6" },
      { p: "(c)", q: "Find the LCM of A and B. You may leave your answer as a product of primes.", marks: 2, points: ["2³ × 3² × 5 × 7", "= 2520"], model: "2³ × 3² × 5 × 7 = 2520" }
    ] },
  ["Explain why 2 is the only even prime number.", 1, ["Every other even number has 2 as a factor, so has more than two factors"], "Every other even number can be divided by 2, so it has at least three factors."],
  ["Write 252 as a product of prime factors in index form.", 2, ["252 = 2 × 2 × 3 × 3 × 7", "2² × 3² × 7"], "252 = 2² × 3² × 7"],
  ["Sausages come in packs of 10 and rolls in packs of 8. Sam wants exactly the same number of each. What is the smallest number of packs of each she can buy?", 3, ["LCM of 10 and 8 = 40", "Sausages: 40 ÷ 10 = 4 packs", "Rolls: 40 ÷ 8 = 5 packs"], "LCM = 40, so 4 packs of sausages and 5 packs of rolls."]
]);

/* ---------------------------------------------------------------- Fractions */
Q("fractions", [
  ["Work out {3/4} + {1/6}", 2, ["Common denominator 12: {9/12} + {2/12}", "{11/12}"], "{9/12} + {2/12} = {11/12}"],
  ["Work out {5/6} − {2/9}", 2, ["Common denominator 18: {15/18} − {4/18}", "{11/18}"], "{15/18} − {4/18} = {11/18}"],
  ["Work out {4/5} × {15/16}. Give your answer in its simplest form.", 2, ["{60/80} or cancels first", "{3/4}"], "{4/5} × {15/16} = {60/80} = {3/4}"],
  ["Work out 2{1/2} × 1{1/3}. Give your answer as a mixed number.", 2, ["{5/2} × {4/3} = {20/6}", "3{1/3}"], "{5/2} × {4/3} = {20/6} = 3{1/3}"],
  ["Work out 3{1/5} − 1{3/4}", 3, ["Improper fractions {16/5} − {7/4}", "{64/20} − {35/20} = {29/20}", "1{9/20}"], "{64/20} − {35/20} = {29/20} = 1{9/20}"],
  ["Work out {3/8} of 96", 1, ["36"], "96 ÷ 8 × 3 = 36"],
  ["Write {42/56} in its simplest form.", 1, ["{3/4}"], "Divide by 14: {3/4}"],
  ["Write these fractions in order, smallest first: {2/3}, {3/5}, {5/8}", 2, ["Converts to decimals or common denominator (0.667, 0.6, 0.625)", "{3/5}, {5/8}, {2/3}"], "0.6, 0.625, 0.667 so {3/5}, {5/8}, {2/3}"],
  ["Write 0.35 as a fraction in its simplest form.", 1, ["{7/20}"], "{35/100} = {7/20}"],
  ["Write {7/8} as a decimal.", 1, ["0.875"], "7 ÷ 8 = 0.875"],
  ["Write 18 as a fraction of 45, in its simplest form.", 1, ["{2/5}"], "{18/45} = {2/5}"],
  ["Work out 2{1/4} ÷ {3/8}", 2, ["{9/4} × {8/3}", "= 6"], "{9/4} × {8/3} = {72/12} = 6"],
  ["One batch of biscuits uses {3/4} of a cup of sugar. How many batches can be made with 6 cups?", 2, ["6 ÷ {3/4} = 6 × {4/3}", "8 batches"], "6 × {4/3} = 8 batches"],
  { stem: "Sam has 360 stickers. She gives {1/3} of them to Ana. She then gives {2/5} of the stickers she has left to Bo.",
    parts: [
      { p: "(a)", q: "How many stickers does Ana get?", marks: 1, points: ["120"], model: "360 ÷ 3 = 120" },
      { p: "(b)", q: "How many stickers does Bo get?", marks: 2, points: ["240 left", "{2/5} × 240 = 96"], model: "240 left; {2/5} of 240 = 96" },
      { p: "(c)", q: "What fraction of the 360 stickers does Sam keep? Simplify your answer.", marks: 2, points: ["240 − 96 = 144", "{144/360} = {2/5}"], model: "144 kept; {144/360} = {2/5}" }
    ] },
  ["Find the fraction halfway between {1/3} and {1/2}.", 2, ["{4/12} and {6/12}", "{5/12}"], "{4/12} and {6/12}, so halfway is {5/12}"],
  ["Write down the reciprocal of {4/7}.", 1, ["{7/4}"], "{7/4}"],
  ["{2/3} of a number is 28. Find the number.", 2, ["{1/3} is 14", "Number = 42"], "28 ÷ 2 = 14, × 3 = 42"]
]);

/* ---------------------------------------------------------------- Fractions, decimals and percentages */
Q("percentages", [
  ["Work out 15% of £240", 1, ["£36"], "0.15 × 240 = £36"],
  ["Increase £80 by 12%", 2, ["80 × 1.12", "£89.60"], "80 × 1.12 = £89.60"],
  ["Decrease 450 kg by 8%", 2, ["450 × 0.92", "414 kg"], "450 × 0.92 = 414 kg"],
  ["Write 34 out of 40 as a percentage.", 1, ["85%"], "34 ÷ 40 = 0.85 = 85%"],
  ["Write 0.07 as a percentage.", 1, ["7%"], "7%"],
  ["Write in order, smallest first: 0.62, {5/8}, 61%", 2, ["Converts: 0.62, 0.625, 0.61", "61%, 0.62, {5/8}"], "0.61, 0.62, 0.625 so 61%, 0.62, {5/8}"],
  ["The price of a ticket rose from £25 to £31. Work out the percentage increase.", 2, ["Increase £6; 6 ÷ 25", "24%"], "6 ÷ 25 × 100 = 24%"],
  ["Jo scored 54 out of 72 in a test. What percentage did she score?", 1, ["75%"], "54 ÷ 72 = 0.75 = 75%"],
  ["A coat costs £45 before VAT. VAT is 20%. Work out the price including VAT.", 2, ["45 × 1.2", "£54"], "45 × 1.2 = £54"],
  ["A salary of £24 000 increases by 3%. Work out the new salary.", 2, ["24 000 × 1.03", "£24 720"], "24 000 × 1.03 = £24 720"],
  ["Work out the simple interest on £500 at 4% per year for 3 years.", 2, ["4% of 500 = £20 per year", "£60"], "£20 × 3 = £60"],
  ["Write {3/8} as a percentage.", 1, ["37.5%"], "3 ÷ 8 = 0.375 = 37.5%"],
  ["After a 20% increase, a price is £72. What was the original price?", 2, ["72 ÷ 1.2", "£60"], "72 ÷ 1.2 = £60"],
  { stem: "The same jacket is sold in two shops. Shop A: £80 with 15% off. Shop B: £90 with {1/4} off.",
    parts: [
      { p: "(a)", q: "Work out the price in Shop A.", marks: 2, points: ["80 × 0.85", "£68"], model: "80 × 0.85 = £68" },
      { p: "(b)", q: "Work out the price in Shop B.", marks: 2, points: ["90 × {3/4}", "£67.50"], model: "{3/4} of 90 = £67.50" },
      { p: "(c)", q: "Which shop is cheaper, and by how much?", marks: 1, points: ["Shop B, by 50p"], model: "Shop B is 50p cheaper." }
    ] },
  ["A population of 2000 decreases by 10% each year. Work out the population after 2 years.", 2, ["2000 × 0.9²", "1620"], "2000 × 0.9 × 0.9 = 1620"],
  ["What percentage of 1 hour is 12 minutes?", 1, ["20%"], "12 ÷ 60 = 0.2 = 20%"],
  ["40% of a number is 18. Find the number.", 2, ["10% is 4.5", "45"], "18 ÷ 0.4 = 45"]
]);

/* ---------------------------------------------------------------- Powers, roots and standard form */
Q("powers", [
  ["Work out 2⁵", 1, ["32"], "2 × 2 × 2 × 2 × 2 = 32"],
  ["Work out √144 + ∛27", 2, ["12 and 3", "15"], "12 + 3 = 15"],
  ["Simplify x³ × x⁴", 1, ["x⁷"], "Add the powers: x⁷"],
  ["Simplify a⁹ ÷ a⁴", 1, ["a⁵"], "Subtract the powers: a⁵"],
  ["Simplify (y³)⁴", 1, ["y¹²"], "Multiply the powers: y¹²"],
  ["Write down the value of 5⁰", 1, ["1"], "1 (anything to the power 0 is 1)"],
  ["Write 3.5 × 10⁴ as an ordinary number.", 1, ["35 000"], "35 000"],
  ["Write 0.00052 in standard form.", 1, ["5.2 × 10⁻⁴"], "5.2 × 10⁻⁴"],
  ["Write 64 000 in standard form.", 1, ["6.4 × 10⁴"], "6.4 × 10⁴"],
  ["Work out (3 × 10⁴) × (2 × 10⁵). Give your answer in standard form.", 2, ["3 × 2 = 6 and 10⁴ × 10⁵ = 10⁹", "6 × 10⁹"], "6 × 10⁹"],
  ["Work out (8 × 10⁶) ÷ (4 × 10²). Give your answer in standard form.", 2, ["8 ÷ 4 = 2 and 10⁶ ÷ 10² = 10⁴", "2 × 10⁴"], "2 × 10⁴"],
  ["Write in order, smallest first: 3.2 × 10⁵, 4.1 × 10⁴, 2.9 × 10⁵", 2, ["Compares powers first", "4.1 × 10⁴, 2.9 × 10⁵, 3.2 × 10⁵"], "4.1 × 10⁴, 2.9 × 10⁵, 3.2 × 10⁵"],
  ["Simplify 2a² × 3a⁵", 2, ["2 × 3 = 6", "a⁷ → 6a⁷"], "6a⁷"],
  { stem: "The mass of the Earth is 6 × 10²⁴ kg. The mass of the Moon is 7.4 × 10²² kg.",
    parts: [
      { p: "(a)", q: "How many times heavier is the Earth than the Moon? Give your answer to the nearest whole number.", marks: 2, points: ["(6 × 10²⁴) ÷ (7.4 × 10²²)", "81"], model: "6 × 10²⁴ ÷ 7.4 × 10²² = 81.08… ≈ 81" },
      { p: "(b)", q: "Work out the total mass of the Earth and Moon. Give your answer in standard form.", marks: 2, points: ["600 × 10²² + 7.4 × 10²² = 607.4 × 10²²", "6.074 × 10²⁴ kg"], model: "6.074 × 10²⁴ kg" }
    ] },
  ["Work out 2³ × 5²", 1, ["200"], "8 × 25 = 200"],
  ["Which is bigger, 2¹⁰ or 10³? Show your working.", 2, ["2¹⁰ = 1024 and 10³ = 1000", "2¹⁰ is bigger"], "2¹⁰ = 1024, which is more than 1000."],
  ["Write {1/1000} as a power of 10.", 1, ["10⁻³"], "10⁻³"]
]);

/* ---------------------------------------------------------------- Ratio and proportion */
Q("ratio", [
  ["Write 24 : 36 in its simplest form.", 1, ["2 : 3"], "Divide by 12: 2 : 3"],
  ["Share £60 in the ratio 3 : 2.", 2, ["5 parts, £12 per part", "£36 and £24"], "£60 ÷ 5 = £12; £36 and £24"],
  ["The ratio of boys to girls in a club is 4 : 5. There are 20 boys. How many girls are there?", 2, ["One part = 5", "25 girls"], "20 ÷ 4 = 5; 5 × 5 = 25 girls"],
  ["A map has a scale of 1 : 50 000. Two towns are 3 cm apart on the map. How far apart are they in km?", 2, ["3 × 50 000 = 150 000 cm", "1.5 km"], "150 000 cm = 1500 m = 1.5 km"],
  ["5 pens cost £3.40. How much do 8 pens cost?", 2, ["One pen = 68p", "£5.44"], "3.40 ÷ 5 = 0.68; × 8 = £5.44"],
  ["£1 = €1.15. Change £240 into euros.", 1, ["€276"], "240 × 1.15 = €276"],
  ["£1 = €1.15. Change €69 into pounds.", 2, ["69 ÷ 1.15", "£60"], "69 ÷ 1.15 = £60"],
  ["Red and blue counters are in the ratio 1 : 4. What fraction of the counters are red?", 1, ["{1/5}"], "{1/5}"],
  ["Two numbers are in the ratio 3 : 5. Their difference is 14. Find their total.", 3, ["Difference is 2 parts", "1 part = 7", "Total 8 parts = 56"], "2 parts = 14, so 1 part = 7; total = 8 × 7 = 56"],
  ["A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?", 2, ["75 g per person", "750 g"], "300 ÷ 4 × 10 = 750 g"],
  ["Write 1.5 kg : 600 g in its simplest form.", 2, ["Same units: 1500 : 600", "5 : 2"], "1500 : 600 = 5 : 2"],
  ["y is directly proportional to x. y = 12 when x = 3. Find y when x = 7.", 2, ["y = 4x", "28"], "y = 4x, so y = 28"],
  ["4 workers take 9 days to build a wall. How long would 6 workers take, working at the same rate?", 2, ["36 worker-days", "6 days"], "4 × 9 = 36; 36 ÷ 6 = 6 days"],
  { stem: "Green paint is made by mixing blue and yellow paint in the ratio 2 : 3.",
    parts: [
      { p: "(a)", q: "How much blue and yellow is needed for 15 litres of green paint?", marks: 2, points: ["One part = 3 litres", "Blue 6 litres, yellow 9 litres"], model: "15 ÷ 5 = 3; blue 6 litres, yellow 9 litres" },
      { p: "(b)", q: "Ravi has 8 litres of blue paint. How much yellow does he need to use it all?", marks: 1, points: ["12 litres"], model: "8 ÷ 2 × 3 = 12 litres" },
      { p: "(c)", q: "How much green paint will he make?", marks: 1, points: ["20 litres"], model: "8 + 12 = 20 litres" }
    ] },
  ["Which is better value: 6 eggs for £1.50 or 10 eggs for £2.40? Show your working.", 2, ["25p per egg and 24p per egg", "10 for £2.40 is better value"], "25p each vs 24p each, so 10 for £2.40."],
  ["Share 400 in the ratio 2 : 3 : 5.", 2, ["10 parts, 40 per part", "80, 120, 200"], "80, 120 and 200"],
  ["a : b = 3 : 4 and b : c = 2 : 5. Find a : c.", 2, ["Make b the same: b : c = 4 : 10", "a : c = 3 : 10"], "a : b : c = 3 : 4 : 10, so a : c = 3 : 10"]
]);

/* ---------------------------------------------------------------- Algebraic expressions */
Q("expressions", [
  ["Simplify 3a + 5b − a + 2b", 2, ["2a", "+ 7b"], "2a + 7b"],
  ["Expand 4(2x + 3)", 1, ["8x + 12"], "8x + 12"],
  ["Expand and simplify 3(x + 2) + 2(x − 5)", 2, ["3x + 6 + 2x − 10", "5x − 4"], "5x − 4"],
  ["Factorise 6x + 15", 1, ["3(2x + 5)"], "3(2x + 5)"],
  ["Factorise fully 8x² − 12x", 2, ["Takes out 4 or x", "4x(2x − 3)"], "4x(2x − 3)"],
  ["Expand and simplify (x + 3)(x + 5)", 2, ["x² + 5x + 3x + 15", "x² + 8x + 15"], "x² + 8x + 15"],
  ["Expand and simplify (x − 4)²", 2, ["(x − 4)(x − 4) = x² − 4x − 4x + 16", "x² − 8x + 16"], "x² − 8x + 16"],
  ["Factorise x² + 7x + 12", 2, ["Numbers multiply to 12 and add to 7: 3 and 4", "(x + 3)(x + 4)"], "(x + 3)(x + 4)"],
  ["Factorise x² − 25", 1, ["(x + 5)(x − 5)"], "Difference of two squares: (x + 5)(x − 5)"],
  ["Simplify 4a × 3b", 1, ["12ab"], "12ab"],
  ["Simplify 15x²y ÷ 5x", 1, ["3xy"], "3xy"],
  ["Apples cost 30p each and bananas cost b pence each. Write an expression for the cost, in pence, of n apples and 3 bananas.", 2, ["30n", "+ 3b"], "30n + 3b"],
  ["Work out the value of 2x² − 3y when x = 4 and y = −2.", 2, ["2 × 16 = 32 and −3 × −2 = +6", "38"], "32 + 6 = 38"],
  { stem: "A rectangle has length (x + 5) cm and width 3 cm.",
    parts: [
      { p: "(a)", q: "Write an expression for the perimeter. Simplify your answer.", marks: 2, points: ["2(x + 5) + 2 × 3", "2x + 16"], model: "2x + 10 + 6 = 2x + 16" },
      { p: "(b)", q: "Write an expression for the area.", marks: 1, points: ["3(x + 5) or 3x + 15"], model: "3x + 15" },
      { p: "(c)", q: "The perimeter is 30 cm. Find x.", marks: 2, points: ["2x + 16 = 30", "x = 7"], model: "2x = 14, x = 7" }
    ] },
  ["Show that (n + 1)² − n² = 2n + 1", 2, ["Expands (n + 1)² = n² + 2n + 1", "Subtracts n² to get 2n + 1"], "n² + 2n + 1 − n² = 2n + 1"],
  ["Factorise x² − 2x − 15", 2, ["Numbers multiply to −15 and add to −2: −5 and 3", "(x − 5)(x + 3)"], "(x − 5)(x + 3)"],
  ["Is 2(x + 3) = 2x + 6 an equation or an identity? Explain.", 1, ["Identity – true for every value of x"], "An identity, because both sides are equal for every value of x."]
]);

/* ---------------------------------------------------------------- Solving equations */
Q("equations", [
  ["Solve 3x − 7 = 11", 2, ["3x = 18", "x = 6"], "3x = 18, x = 6"],
  ["Solve {x/4} + 3 = 8", 2, ["{x/4} = 5", "x = 20"], "{x/4} = 5, so x = 20"],
  ["Solve 5x + 3 = 2x + 18", 2, ["3x = 15", "x = 5"], "3x = 15, x = 5"],
  ["Solve 4(x − 2) = 20", 2, ["4x − 8 = 20 or x − 2 = 5", "x = 7"], "x − 2 = 5, x = 7"],
  ["Solve 2(3x + 1) = 4x + 9", 3, ["6x + 2 = 4x + 9", "2x = 7", "x = 3.5"], "6x + 2 = 4x + 9, 2x = 7, x = 3.5"],
  ["Solve 7 − 2x = 1", 2, ["−2x = −6 or 7 − 1 = 2x", "x = 3"], "6 = 2x, x = 3"],
  ["The angles of a triangle are x, 2x and 3x. Find x.", 2, ["6x = 180", "x = 30"], "6x = 180, x = 30°"],
  ["I think of a number, double it and add 7. The answer is 31. What was my number?", 2, ["2n + 7 = 31", "n = 12"], "2n = 24, n = 12"],
  ["Solve x² = 49", 1, ["x = 7 or x = −7"], "x = ±7"],
  ["Solve {(x + 1)/3} = 5", 2, ["x + 1 = 15", "x = 14"], "x + 1 = 15, x = 14"],
  ["Solve 3(2x − 5) = 2(x + 4)", 3, ["6x − 15 = 2x + 8", "4x = 23", "x = 5.75"], "6x − 15 = 2x + 8, 4x = 23, x = 5.75"],
  ["Ann is three times as old as Ben. Their ages add up to 48. How old is Ben?", 3, ["Ben = b, Ann = 3b", "4b = 48", "Ben is 12"], "b + 3b = 48, so b = 12"],
  ["Solve {x/2} − 3 = {x/5}", 3, ["Multiply by 10: 5x − 30 = 2x", "3x = 30", "x = 10"], "5x − 30 = 2x, 3x = 30, x = 10"],
  { stem: "An isosceles triangle has sides of length (2x + 3) cm, (2x + 3) cm and (x + 1) cm. Its perimeter is 37 cm.",
    parts: [
      { p: "(a)", q: "Write an equation in x.", marks: 1, points: ["5x + 7 = 37"], model: "2x + 3 + 2x + 3 + x + 1 = 37, so 5x + 7 = 37" },
      { p: "(b)", q: "Solve your equation.", marks: 2, points: ["5x = 30", "x = 6"], model: "x = 6" },
      { p: "(c)", q: "Find the length of the longest side.", marks: 1, points: ["15 cm"], model: "2 × 6 + 3 = 15 cm" }
    ] },
  ["Solve 10 − 3x = 2x − 5", 2, ["15 = 5x", "x = 3"], "15 = 5x, x = 3"],
  ["Solve the simultaneous equations x + y = 10 and x − y = 4.", 2, ["Add: 2x = 14, x = 7", "y = 3"], "x = 7, y = 3"],
  ["Solve 2x² = 72", 2, ["x² = 36", "x = 6 or x = −6"], "x² = 36, x = ±6"]
]);

/* ---------------------------------------------------------------- Formulae and inequalities */
Q("formulae", [
  ["v = u + at. Work out v when u = 5, a = 3 and t = 4.", 2, ["5 + 3 × 4", "17"], "5 + 12 = 17"],
  ["P = 2(l + w). Work out P when l = 7 and w = 4.", 1, ["22"], "2 × 11 = 22"],
  ["Make x the subject of y = 5x − 3", 2, ["y + 3 = 5x", "x = {(y + 3)/5}"], "x = {(y + 3)/5}"],
  ["Make r the subject of A = πr²", 2, ["r² = {A/π}", "r = √({A/π})"], "r = √({A/π})"],
  ["Make h the subject of V = lwh", 1, ["h = {V/lw}"], "h = {V/lw}"],
  ["Solve 3x − 4 ≥ 11", 2, ["3x ≥ 15", "x ≥ 5"], "x ≥ 5"],
  ["n is an integer and −2 < n ≤ 3. List the possible values of n.", 2, ["−1, 0, 1, 2, 3", "No −2; includes 3"], "−1, 0, 1, 2, 3"],
  ["A number line has an open circle at 1, a filled circle at 4 and a line between them. Write the inequality shown.", 1, ["1 < x ≤ 4"], "1 < x ≤ 4"],
  ["Hiring a bike costs £10 plus £3 per hour. Write a formula for the cost, C pounds, for h hours.", 2, ["3h", "C = 10 + 3h"], "C = 10 + 3h"],
  ["F = {9C/5} + 32. Convert 25 °C to °F.", 2, ["9 × 25 ÷ 5 = 45", "77 °F"], "45 + 32 = 77 °F"],
  ["Make t the subject of s = {(u + v)t/2}", 2, ["2s = (u + v)t", "t = {2s/(u + v)}"], "t = {2s/(u + v)}"],
  ["Solve 2x + 5 < 3x − 1", 2, ["6 < x", "x > 6"], "x > 6"],
  ["Solve −3 ≤ 2x + 1 < 7", 2, ["−4 ≤ 2x < 6", "−2 ≤ x < 3"], "−2 ≤ x < 3"],
  { stem: "A taxi fare F pounds for a journey of m miles is given by F = 2.50 + 1.80m.",
    parts: [
      { p: "(a)", q: "Work out the fare for 10 miles.", marks: 1, points: ["£20.50"], model: "2.50 + 18 = £20.50" },
      { p: "(b)", q: "Mia paid £16.90. How far did she travel?", marks: 2, points: ["1.80m = 14.40", "m = 8 miles"], model: "14.40 ÷ 1.80 = 8 miles" },
      { p: "(c)", q: "Make m the subject of the formula.", marks: 2, points: ["F − 2.50 = 1.80m", "m = {(F − 2.50)/1.80}"], model: "m = {(F − 2.50)/1.80}" }
    ] },
  ["Explain the difference between an expression, an equation and a formula.", 3, ["Expression: terms with no equals sign, e.g. 3x + 2", "Equation: has an equals sign and can be solved, e.g. 3x + 2 = 8", "Formula: a rule linking quantities, e.g. A = lw"], "An expression has no equals sign; an equation can be solved for one value; a formula links different quantities."],
  ["T = 3n² − 2. Work out T when n = −2.", 2, ["3 × 4 = 12", "T = 10"], "3 × (−2)² − 2 = 12 − 2 = 10"],
  ["Find the largest integer x such that 4x + 3 < 30.", 2, ["4x < 27, x < 6.75", "6"], "x < 6.75, so the largest integer is 6"]
]);

/* ---------------------------------------------------------------- Sequences */
Q("sequences", [
  ["Write down the next two terms: 5, 9, 13, 17, …", 1, ["21, 25"], "21, 25"],
  ["Find the nth term of 3, 7, 11, 15, …", 2, ["Difference 4, so 4n", "4n − 1"], "4n − 1"],
  ["Find the nth term of 20, 17, 14, 11, …", 2, ["Difference −3, so −3n", "23 − 3n"], "23 − 3n"],
  ["Work out the 50th term of the sequence with nth term 6n − 2.", 1, ["298"], "6 × 50 − 2 = 298"],
  ["Is 100 a term of the sequence with nth term 4n + 3? Explain.", 2, ["4n + 3 = 100 gives n = 24.25", "Not a whole number, so no"], "4n = 97, n = 24.25, which is not a whole number, so no."],
  ["Write down the next two terms of 1, 1, 2, 3, 5, …", 1, ["8, 13"], "8, 13 (add the two previous terms)"],
  ["Write down the next term and the rule for 3, 6, 12, 24, …", 1, ["48; multiply by 2"], "48 – multiply by 2 each time."],
  ["Write down the first three terms of the sequence with nth term n² + 1.", 1, ["2, 5, 10"], "2, 5, 10"],
  ["What is the 10th square number?", 1, ["100"], "10² = 100"],
  ["Write down the next triangular number after 1, 3, 6, 10.", 1, ["15"], "15"],
  ["A pattern of matchsticks has 3, 5, 7, 9, … matchsticks. How many are in pattern 20?", 2, ["nth term 2n + 1", "41"], "2 × 20 + 1 = 41"],
  ["Which term of the sequence 5n − 3 is equal to 97?", 2, ["5n − 3 = 97", "n = 20"], "5n = 100, n = 20, so the 20th term"],
  ["Find the term-to-term rule for 2, 7, 22, 67, …", 2, ["Multiply by 3", "Then add 1"], "Multiply by 3 and add 1."],
  { stem: "Pattern 1 has 6 tiles, pattern 2 has 10 tiles and pattern 3 has 14 tiles.",
    parts: [
      { p: "(a)", q: "Find the nth term.", marks: 2, points: ["Difference 4", "4n + 2"], model: "4n + 2" },
      { p: "(b)", q: "How many tiles are in pattern 25?", marks: 1, points: ["102"], model: "4 × 25 + 2 = 102" },
      { p: "(c)", q: "Can a pattern have exactly 150 tiles? Show how you decide.", marks: 2, points: ["4n + 2 = 150 gives n = 37", "Yes – pattern 37"], model: "4n = 148, n = 37, so yes." }
    ] },
  ["Find the nth term of {1/2}, {2/3}, {3/4}, {4/5}, …", 2, ["Top is n", "{n/(n + 1)}"], "{n/(n + 1)}"],
  ["Find the nth term of 3, 6, 11, 18, …", 2, ["Second difference 2, so n²", "n² + 2"], "n² + 2"],
  ["Explain why every term of 4n + 2 is even.", 1, ["4n + 2 = 2(2n + 1), so it is a multiple of 2"], "4n + 2 = 2(2n + 1), which is always a multiple of 2."],
  ["The first term of an arithmetic sequence is 7 and the common difference is 5. Write down the nth term.", 1, ["5n + 2"], "5n + 2"]
]);

/* ---------------------------------------------------------------- Coordinates and straight-line graphs */
Q("graphs", [
  ["Write down the gradient and y-intercept of y = 3x − 5.", 2, ["Gradient 3", "y-intercept −5"], "Gradient 3, crosses the y-axis at −5."],
  ["Find the gradient of the line through (2, 1) and (6, 9).", 2, ["{(9 − 1)/(6 − 2)}", "2"], "{8/4} = 2"],
  ["Write the equation of the line with gradient 4 that crosses the y-axis at (0, −2).", 1, ["y = 4x − 2"], "y = 4x − 2"],
  ["Find the equation of the line through (1, 5) and (3, 11).", 3, ["Gradient = {6/2} = 3", "5 = 3 × 1 + c, c = 2", "y = 3x + 2"], "Gradient 3; c = 2; y = 3x + 2"],
  ["Which two of these lines are parallel? y = 2x + 1, y = 3x + 1, y = 2x − 4", 1, ["y = 2x + 1 and y = 2x − 4 (same gradient)"], "y = 2x + 1 and y = 2x − 4, because they both have gradient 2."],
  ["Find the midpoint of (2, 7) and (8, −1).", 2, ["((2 + 8) ÷ 2, (7 − 1) ÷ 2)", "(5, 3)"], "(5, 3)"],
  ["Does the point (3, 10) lie on the line y = 4x − 2? Show how you decide.", 1, ["4 × 3 − 2 = 10, so yes"], "4 × 3 − 2 = 10, so yes."],
  ["Where does the line y = 2x + 6 cross the x-axis?", 2, ["y = 0: 2x + 6 = 0", "(−3, 0)"], "2x = −6, x = −3, so (−3, 0)"],
  ["Describe the line x = 4.", 1, ["A vertical line through 4 on the x-axis"], "A vertical line crossing the x-axis at 4."],
  ["Find the gradient of the line 2y − 6x = 8.", 2, ["y = 3x + 4", "Gradient 3"], "2y = 6x + 8, y = 3x + 4, gradient 3"],
  ["Complete a table of values for y = x² for x = −2, −1, 0, 1, 2.", 2, ["4, 1, 0, 1, 4", "All correct"], "4, 1, 0, 1, 4"],
  ["Describe the shape of the graph of y = x².", 1, ["U-shaped curve (parabola), symmetrical about the y-axis"], "A U-shaped curve, symmetrical about the y-axis."],
  ["Use the graph of y = 2x + 1 to solve 2x + 1 = 7. Explain how.", 2, ["Find where the line meets y = 7", "x = 3"], "Read across from y = 7 to the line and down: x = 3."],
  { stem: "Phone plan A costs £10 a month plus 5p per minute. Plan B costs 15p per minute with no monthly charge.",
    parts: [
      { p: "(a)", q: "Work out the cost of 60 minutes on each plan.", marks: 2, points: ["A: £13", "B: £9"], model: "A: 10 + 3 = £13. B: 60 × 0.15 = £9." },
      { p: "(b)", q: "Write a formula for the cost C pounds of m minutes on each plan.", marks: 2, points: ["A: C = 10 + 0.05m", "B: C = 0.15m"], model: "A: C = 10 + 0.05m; B: C = 0.15m" },
      { p: "(c)", q: "For how many minutes do the plans cost the same?", marks: 2, points: ["10 + 0.05m = 0.15m", "m = 100"], model: "10 = 0.1m, so 100 minutes" }
    ] },
  ["Find the gradient of the line through (−1, 4) and (3, −4).", 2, ["{(−4 − 4)/(3 − (−1))} = {−8/4}", "−2"], "−2"],
  ["Find where the lines y = 2x + 1 and y = 7 − x meet.", 2, ["2x + 1 = 7 − x, x = 2", "(2, 5)"], "3x = 6, x = 2, y = 5, so (2, 5)"],
  ["Write the equation of the line parallel to y = 5x − 1 that passes through (0, 3).", 1, ["y = 5x + 3"], "y = 5x + 3"],
  ["What does a negative gradient tell you about a straight line?", 1, ["It slopes downwards from left to right"], "The line goes down from left to right."]
]);

/* ---------------------------------------------------------------- Speed, density and real-life graphs */
Q("measures", [
  ["A car travels 240 km in 3 hours. Work out its average speed.", 1, ["80 km/h"], "240 ÷ 3 = 80 km/h"],
  ["How long does it take to travel 150 km at 60 km/h? Give your answer in hours and minutes.", 2, ["150 ÷ 60 = 2.5 hours", "2 hours 30 minutes"], "2.5 h = 2 hours 30 minutes"],
  ["Change 15 m/s into km/h.", 2, ["15 × 3600 = 54 000 m per hour", "54 km/h"], "15 × 3.6 = 54 km/h"],
  ["A metal has a density of 8 g/cm³. Work out the mass of 25 cm³ of the metal.", 2, ["mass = density × volume", "200 g"], "8 × 25 = 200 g"],
  ["A force of 600 N acts on an area of 3 m². Work out the pressure.", 1, ["200 N/m²"], "600 ÷ 3 = 200 N/m²"],
  ["Change 3.5 km into metres.", 1, ["3500 m"], "3500 m"],
  ["Change 2.4 litres into millilitres.", 1, ["2400 ml"], "2400 ml"],
  ["Change 4500 cm² into m².", 2, ["1 m² = 10 000 cm²", "0.45 m²"], "4500 ÷ 10 000 = 0.45 m²"],
  ["A train leaves at 08:45 and arrives at 13:20. How long is the journey?", 1, ["4 hours 35 minutes"], "4 hours 35 minutes"],
  ["Sam cycles 40 km in 50 minutes. Work out his average speed in km/h.", 2, ["50 minutes = {5/6} hour", "48 km/h"], "40 ÷ {5/6} = 48 km/h"],
  ["What does a horizontal line on a distance-time graph show?", 1, ["The object is stopped (not moving)"], "The object is stationary."],
  ["A car travels 90 km at 60 km/h and then 60 km at 40 km/h. Work out its average speed for the whole journey.", 3, ["Times: 1.5 h and 1.5 h", "Total 150 km in 3 h", "50 km/h"], "150 ÷ 3 = 50 km/h"],
  ["A liquid has density 0.9 g/cm³. Work out the mass of 1.2 litres of it.", 2, ["1.2 litres = 1200 cm³", "1080 g"], "0.9 × 1200 = 1080 g"],
  { stem: "5 miles = 8 km.",
    parts: [
      { p: "(a)", q: "Change 25 miles into km.", marks: 1, points: ["40 km"], model: "25 ÷ 5 × 8 = 40 km" },
      { p: "(b)", q: "Change 100 km into miles.", marks: 1, points: ["62.5 miles"], model: "100 ÷ 8 × 5 = 62.5 miles" },
      { p: "(c)", q: "Which is further, 70 miles or 110 km? Show your working.", marks: 2, points: ["70 miles = 112 km", "70 miles is further"], model: "70 miles = 112 km, which is more than 110 km." }
    ] },
  ["1 kg is about 2.2 pounds. About how many kg is 11 pounds?", 1, ["5 kg"], "11 ÷ 2.2 = 5 kg"],
  ["Water flows into a tank at 12 litres per minute. How long will it take to fill a 300-litre tank?", 2, ["300 ÷ 12", "25 minutes"], "25 minutes"],
  ["A 750 ml bottle costs £2.25. Work out the cost per 100 ml.", 2, ["2.25 ÷ 7.5", "30p"], "£2.25 ÷ 7.5 = 30p"],
  ["Explain why the gradient of a distance-time graph gives the speed.", 1, ["Gradient = distance ÷ time = speed"], "The gradient is distance divided by time, which is speed."]
]);

/* ---------------------------------------------------------------- Angles and polygons */
Q("angles", [
  ["Two angles on a straight line are 125° and x. Find x.", 1, ["55°"], "180 − 125 = 55°"],
  ["Angles around a point are 90°, 140° and x. Find x.", 1, ["130°"], "360 − 230 = 130°"],
  ["A triangle has angles 48°, 67° and x. Find x.", 1, ["65°"], "180 − 115 = 65°"],
  ["An isosceles triangle has a top angle of 40°. Find each of the other two angles.", 2, ["180 − 40 = 140", "70° each"], "140 ÷ 2 = 70° each"],
  ["Work out the sum of the interior angles of a hexagon.", 2, ["(6 − 2) × 180", "720°"], "4 × 180 = 720°"],
  ["Work out the exterior angle of a regular octagon.", 1, ["45°"], "360 ÷ 8 = 45°"],
  ["Each exterior angle of a regular polygon is 24°. How many sides does it have?", 2, ["360 ÷ 24", "15 sides"], "15 sides"],
  ["A straight line crosses two parallel lines. One angle is 72°. The alternate angle is y. Find y and give a reason.", 2, ["y = 72°", "Alternate angles are equal"], "72°, because alternate angles are equal."],
  ["Two co-interior angles between parallel lines are 110° and z. Find z.", 2, ["Co-interior angles add to 180°", "70°"], "180 − 110 = 70°"],
  ["A quadrilateral has angles 85°, 95°, 110° and x. Find x.", 1, ["70°"], "360 − 290 = 70°"],
  ["Two straight lines cross. One angle is 38°. What is the angle opposite it? Give a reason.", 1, ["38° – vertically opposite angles are equal"], "38°, because vertically opposite angles are equal."],
  ["Can a regular polygon have an interior angle of 130°? Explain.", 2, ["Exterior angle would be 50°", "360 ÷ 50 = 7.2, not a whole number, so no"], "Exterior = 50°, 360 ÷ 50 = 7.2, not whole, so no."],
  ["The bearing of B from A is 070°. Work out the bearing of A from B.", 2, ["070 + 180", "250°"], "070° + 180° = 250°"],
  { stem: "The angles of triangle ABC are (x + 10)°, 2x° and (3x − 10)°.",
    parts: [
      { p: "(a)", q: "Find x.", marks: 2, points: ["6x = 180", "x = 30"], model: "x + 10 + 2x + 3x − 10 = 180, 6x = 180, x = 30" },
      { p: "(b)", q: "Work out the size of each angle.", marks: 1, points: ["40°, 60°, 80°"], model: "40°, 60°, 80°" },
      { p: "(c)", q: "What type of triangle is ABC? Give a reason.", marks: 1, points: ["Scalene (all angles different) / acute (all less than 90°)"], model: "Scalene, because all the angles are different." }
    ] },
  ["A triangle has interior angles 50° and 65°. Work out the exterior angle at the third corner.", 2, ["Third angle = 65°, exterior = 115°", "Or exterior = 50 + 65 = 115°"], "115° (it equals the two opposite interior angles added)"],
  ["Work out the interior angle of a regular pentagon.", 2, ["Exterior 72° or sum 540°", "108°"], "180 − 72 = 108°"],
  ["How many lines of symmetry does a kite have?", 1, ["1"], "One."]
]);

/* ---------------------------------------------------------------- Perimeter, area and circles */
Q("area", [
  ["Work out the area of a rectangle 8.5 cm by 4 cm.", 1, ["34 cm²"], "8.5 × 4 = 34 cm²"],
  ["A triangle has base 12 cm and height 7 cm. Work out its area.", 1, ["42 cm²"], "½ × 12 × 7 = 42 cm²"],
  ["A parallelogram has base 9 cm and height 5 cm. Work out its area.", 1, ["45 cm²"], "9 × 5 = 45 cm²"],
  ["A trapezium has parallel sides 6 cm and 10 cm and height 4 cm. Work out its area.", 2, ["½ × (6 + 10) × 4", "32 cm²"], "½ × 16 × 4 = 32 cm²"],
  ["Work out the circumference of a circle with radius 5 cm. Give your answer to 1 decimal place.", 2, ["2 × π × 5 = 10π", "31.4 cm"], "10π = 31.4 cm"],
  ["Work out the area of a circle with diameter 12 cm. Give your answer to 1 decimal place.", 2, ["Radius 6, π × 6²", "113.1 cm²"], "36π = 113.1 cm²"],
  ["Work out the area of a semicircle with radius 4 cm, to 1 decimal place.", 2, ["½ × π × 16 = 8π", "25.1 cm²"], "8π = 25.1 cm²"],
  ["Work out the perimeter of a semicircle with radius 4 cm, to 1 decimal place.", 2, ["Curved part = 4π = 12.57", "Add the diameter 8: 20.6 cm"], "4π + 8 = 20.6 cm"],
  ["A square has an area of 81 cm². Work out its perimeter.", 2, ["Side = 9 cm", "36 cm"], "Side √81 = 9, perimeter 36 cm"],
  ["A circle has a circumference of 50 cm. Work out its radius, to 2 decimal places.", 2, ["r = 50 ÷ 2π", "7.96 cm"], "50 ÷ (2π) = 7.96 cm"],
  ["Change 3 m² into cm².", 1, ["30 000 cm²"], "3 × 10 000 = 30 000 cm²"],
  ["A wall is 4 m by 2.5 m. One tin of paint covers 5 m². How many tins are needed for one coat?", 2, ["Area = 10 m²", "2 tins"], "10 ÷ 5 = 2 tins"],
  ["A rectangle has area 48 cm² and length 8 cm. Work out its perimeter.", 2, ["Width = 6 cm", "28 cm"], "2 × (8 + 6) = 28 cm"],
  { stem: "A square garden has sides of 10 m. A circular pond of radius 2 m is in the middle. The rest is grass.",
    parts: [
      { p: "(a)", q: "Work out the area of the pond, to 2 decimal places.", marks: 2, points: ["π × 2² = 4π", "12.57 m²"], model: "4π = 12.57 m²" },
      { p: "(b)", q: "Work out the area of grass.", marks: 1, points: ["87.43 m²"], model: "100 − 12.57 = 87.43 m²" },
      { p: "(c)", q: "One box of grass seed covers 20 m². How many boxes are needed?", marks: 1, points: ["5 boxes (rounds up)"], model: "87.43 ÷ 20 = 4.37…, so 5 boxes" }
    ] },
  ["Write the area of a circle of radius 6 cm in terms of π.", 1, ["36π cm²"], "36π cm²"],
  ["A triangle has area 30 cm² and base 12 cm. Find its height.", 2, ["½ × 12 × h = 30", "h = 5 cm"], "6h = 30, h = 5 cm"],
  ["A running track is a rectangle with two semicircles on the ends. The straights are 100 m and the semicircles have diameter 60 m. Work out the length of one lap, to 1 decimal place.", 3, ["Two semicircles make a full circle: π × 60 = 188.5", "Add two straights: 200", "388.5 m"], "60π + 200 = 388.5 m"],
  ["A circle has the same area as a square of side 10 cm. Work out the radius of the circle, to 2 decimal places.", 2, ["πr² = 100", "r = 5.64 cm"], "r = √(100 ÷ π) = 5.64 cm"]
]);

/* ---------------------------------------------------------------- Volume and surface area */
Q("volume", [
  ["Work out the volume of a cuboid 5 cm by 4 cm by 3 cm.", 1, ["60 cm³"], "5 × 4 × 3 = 60 cm³"],
  ["A cube has sides of 6 cm. Work out its volume and surface area.", 2, ["Volume 216 cm³", "Surface area 6 × 36 = 216 cm²"], "Volume 216 cm³; surface area 216 cm²"],
  ["A cylinder has radius 3 cm and height 10 cm. Work out its volume, to 1 decimal place.", 2, ["π × 9 × 10 = 90π", "282.7 cm³"], "90π = 282.7 cm³"],
  ["A prism has a cross-section area of 15 cm² and length 8 cm. Work out its volume.", 1, ["120 cm³"], "15 × 8 = 120 cm³"],
  ["A triangular prism has a triangle of base 6 cm and height 4 cm, and length 10 cm. Work out its volume.", 2, ["Triangle area 12 cm²", "120 cm³"], "12 × 10 = 120 cm³"],
  ["Work out the surface area of a cuboid 5 cm by 4 cm by 3 cm.", 2, ["2(20 + 15 + 12)", "94 cm²"], "2 × 47 = 94 cm²"],
  ["Change 2.5 litres into cm³.", 1, ["2500 cm³"], "2500 cm³"],
  ["A cube has a volume of 125 cm³. How long is each side?", 1, ["5 cm"], "∛125 = 5 cm"],
  ["How many faces, edges and vertices does a triangular prism have?", 2, ["5 faces, 9 edges", "6 vertices"], "5 faces, 9 edges, 6 vertices"],
  ["How many 2 cm cubes fit in a box 10 cm by 6 cm by 4 cm?", 2, ["5 × 3 × 2", "30"], "5 × 3 × 2 = 30 cubes"],
  ["A cylinder has volume 500 cm³ and radius 5 cm. Work out its height, to 2 decimal places.", 2, ["h = 500 ÷ (π × 25)", "6.37 cm"], "500 ÷ 25π = 6.37 cm"],
  ["A water tank is 1.2 m by 0.8 m by 0.5 m. How many litres does it hold?", 3, ["Volume 0.48 m³", "1 m³ = 1000 litres", "480 litres"], "0.48 m³ = 480 litres"],
  ["Work out the curved surface area of a cylinder with radius 4 cm and height 9 cm, to 1 decimal place.", 2, ["2 × π × 4 × 9 = 72π", "226.2 cm²"], "72π = 226.2 cm²"],
  { stem: "A box is a cuboid 20 cm long, 15 cm wide and 10 cm high.",
    parts: [
      { p: "(a)", q: "Work out the volume.", marks: 1, points: ["3000 cm³"], model: "20 × 15 × 10 = 3000 cm³" },
      { p: "(b)", q: "Work out the surface area of the closed box.", marks: 2, points: ["2(300 + 200 + 150)", "1300 cm²"], model: "2 × 650 = 1300 cm²" },
      { p: "(c)", q: "Water is poured in to a depth of 8 cm. How many litres is this?", marks: 2, points: ["20 × 15 × 8 = 2400 cm³", "2.4 litres"], model: "2400 cm³ = 2.4 litres" }
    ] },
  ["How many squares are in the net of a cube?", 1, ["6"], "6"],
  ["How many cm³ are in 1 m³?", 1, ["1 000 000"], "100 × 100 × 100 = 1 000 000 cm³"],
  ["What is the plan view of a cylinder standing upright?", 1, ["A circle"], "A circle."],
  ["Every side of a cube is doubled. What happens to its volume?", 1, ["It is multiplied by 8"], "It becomes 2³ = 8 times bigger."]
]);

/* ---------------------------------------------------------------- Pythagoras' theorem */
Q("pythagoras", [
  ["A right-angled triangle has shorter sides 6 cm and 8 cm. Work out the hypotenuse.", 2, ["6² + 8² = 100", "10 cm"], "√100 = 10 cm"],
  ["A right-angled triangle has shorter sides 5 cm and 12 cm. Work out the hypotenuse.", 2, ["25 + 144 = 169", "13 cm"], "√169 = 13 cm"],
  ["The hypotenuse is 13 cm and one side is 5 cm. Work out the third side.", 2, ["169 − 25 = 144", "12 cm"], "√144 = 12 cm"],
  ["The shorter sides are 7 cm and 9 cm. Work out the hypotenuse, to 1 decimal place.", 2, ["49 + 81 = 130", "11.4 cm"], "√130 = 11.4 cm"],
  ["The hypotenuse is 15 cm and one side is 9 cm. Work out the third side.", 2, ["225 − 81 = 144", "12 cm"], "√144 = 12 cm"],
  ["Is a triangle with sides 8 cm, 15 cm and 17 cm right-angled? Show your working.", 2, ["8² + 15² = 64 + 225 = 289", "17² = 289, so yes"], "64 + 225 = 289 = 17², so yes."],
  ["Is a triangle with sides 6 cm, 7 cm and 9 cm right-angled? Show your working.", 2, ["36 + 49 = 85", "9² = 81, not equal, so no"], "36 + 49 = 85, but 9² = 81, so no."],
  ["A 6 m ladder leans against a wall. Its foot is 1.5 m from the wall. How high up the wall does it reach? Give your answer to 2 decimal places.", 2, ["36 − 2.25 = 33.75", "5.81 m"], "√33.75 = 5.81 m"],
  ["Work out the distance between (1, 2) and (7, 10).", 2, ["Differences 6 and 8", "10 units"], "√(36 + 64) = 10"],
  ["Work out the length of the diagonal of a square with sides 5 cm, to 2 decimal places.", 2, ["25 + 25 = 50", "7.07 cm"], "√50 = 7.07 cm"],
  ["An isosceles triangle has sides 10 cm, 10 cm and 12 cm. Work out its height.", 3, ["Split into two right triangles with base 6", "100 − 36 = 64", "8 cm"], "√(100 − 36) = 8 cm"],
  ["Work out the length of the diagonal of a rectangle 9 cm by 4 cm, to 2 decimal places.", 2, ["81 + 16 = 97", "9.85 cm"], "√97 = 9.85 cm"],
  ["How do you recognise the hypotenuse?", 1, ["It is the longest side, opposite the right angle"], "It's the longest side, opposite the right angle."],
  { stem: "A ship sails 9 km east and then 12 km south.",
    parts: [
      { p: "(a)", q: "How far is the ship from its starting point?", marks: 2, points: ["81 + 144 = 225", "15 km"], model: "√225 = 15 km" },
      { p: "(b)", q: "It sails straight back at 10 km/h. How long does this take?", marks: 1, points: ["1.5 hours"], model: "15 ÷ 10 = 1.5 hours" }
    ] },
  ["A TV screen has a diagonal of 32 inches and a width of 28 inches. Work out its height, to 1 decimal place.", 2, ["1024 − 784 = 240", "15.5 inches"], "√240 = 15.5 inches"],
  ["A rhombus has diagonals of 10 cm and 24 cm. Work out the length of each side.", 3, ["Diagonals bisect at right angles: halves 5 and 12", "25 + 144 = 169", "13 cm"], "√(5² + 12²) = 13 cm"],
  ["Work out the distance between (−3, 1) and (2, 13).", 2, ["Differences 5 and 12", "13 units"], "√(25 + 144) = 13"],
  ["A right-angled triangle has hypotenuse 10 cm and one side 6 cm. Work out its area.", 3, ["Other side = √(100 − 36) = 8", "Area = ½ × 6 × 8", "24 cm²"], "Other side 8 cm, area 24 cm²"]
]);

/* ---------------------------------------------------------------- Trigonometry (SOH CAH TOA) */
Q("trig", [
  ["You know the opposite side and the hypotenuse. Which ratio do you use: sin, cos or tan?", 1, ["sin"], "Sine (SOH)."],
  ["A right-angled triangle has hypotenuse 10 cm and an angle of 30°. Work out the side opposite the angle.", 2, ["10 × sin 30", "5 cm"], "10 × 0.5 = 5 cm"],
  ["The hypotenuse is 12 cm and the angle is 60°. Work out the side adjacent to the angle.", 2, ["12 × cos 60", "6 cm"], "12 × 0.5 = 6 cm"],
  ["The side adjacent to a 40° angle is 8 cm. Work out the opposite side, to 2 decimal places.", 2, ["8 × tan 40", "6.71 cm"], "8 × tan 40 = 6.71 cm"],
  ["The opposite side is 5 cm and the adjacent side is 7 cm. Work out the angle, to 1 decimal place.", 2, ["tan x = {5/7}", "35.5°"], "tan⁻¹({5/7}) = 35.5°"],
  ["The opposite side is 4 cm and the hypotenuse is 9 cm. Work out the angle, to 1 decimal place.", 2, ["sin x = {4/9}", "26.4°"], "sin⁻¹({4/9}) = 26.4°"],
  ["The adjacent side is 6 cm and the hypotenuse is 10 cm. Work out the angle, to 1 decimal place.", 2, ["cos x = 0.6", "53.1°"], "cos⁻¹(0.6) = 53.1°"],
  ["The opposite side is 7 cm and the angle is 25°. Work out the hypotenuse, to 1 decimal place.", 2, ["h = 7 ÷ sin 25", "16.6 cm"], "7 ÷ 0.4226 = 16.6 cm"],
  ["Write down the exact values of sin 30°, cos 60° and tan 45°.", 2, ["sin 30° = ½ and cos 60° = ½", "tan 45° = 1"], "½, ½ and 1"],
  ["A 5 m ladder makes an angle of 70° with the ground. How high up the wall does it reach? Give your answer to 2 decimal places.", 2, ["5 × sin 70", "4.70 m"], "5 sin 70 = 4.70 m"],
  ["A tree is 20 m tall. You stand 30 m from its base. Work out the angle of elevation of the top, to 1 decimal place.", 2, ["tan x = {20/30}", "33.7°"], "tan⁻¹({2/3}) = 33.7°"],
  ["A ramp is 6 m long and rises at an angle of 8°. Work out its height, to 2 decimal places.", 2, ["6 × sin 8", "0.84 m"], "6 sin 8 = 0.84 m"],
  ["In a right-angled triangle, how do you decide which side is the opposite and which is the adjacent?", 2, ["Opposite: across from the angle you are using", "Adjacent: next to the angle (not the hypotenuse)"], "The opposite is across from the angle; the adjacent is next to it but isn't the hypotenuse."],
  { stem: "Triangle ABC has a right angle at B. AB = 8 cm and angle A = 35°.",
    parts: [
      { p: "(a)", q: "Work out BC, to 2 decimal places.", marks: 2, points: ["BC = 8 × tan 35", "5.60 cm"], model: "8 tan 35 = 5.60 cm" },
      { p: "(b)", q: "Work out AC, to 2 decimal places.", marks: 2, points: ["AC = 8 ÷ cos 35", "9.77 cm"], model: "8 ÷ cos 35 = 9.77 cm" },
      { p: "(c)", q: "Check your answer to (b) using Pythagoras' theorem.", marks: 1, points: ["√(8² + 5.60²) = √95.4 = 9.77"], model: "√(64 + 31.36) = 9.77 cm ✓" }
    ] },
  ["A kite string is 50 m long and makes an angle of 60° with the ground. How high is the kite, to 1 decimal place?", 2, ["50 × sin 60", "43.3 m"], "50 sin 60 = 43.3 m"],
  ["A plane is 2000 m high. The angle of depression from the plane to an airport is 12°. Work out the horizontal distance to the airport, to the nearest metre.", 2, ["2000 ÷ tan 12", "9409 m"], "2000 ÷ tan 12 = 9409 m"],
  ["Explain why sin x can never be greater than 1 in a right-angled triangle.", 1, ["The opposite side is never longer than the hypotenuse"], "The opposite can't be longer than the hypotenuse, so opp ÷ hyp ≤ 1."],
  ["A right-angled triangle has opposite and adjacent sides both 12 cm. What is the angle?", 1, ["45°"], "tan x = 1, so 45°"]
]);

/* ---------------------------------------------------------------- Transformations and similarity */
Q("transform", [
  ["Reflect the point (3, 2) in the x-axis. Write down the new coordinates.", 1, ["(3, −2)"], "(3, −2)"],
  ["Reflect the point (3, 2) in the line y = x.", 1, ["(2, 3)"], "(2, 3)"],
  ["Translate the point (1, 4) by the vector [[3;−2]].", 1, ["(4, 2)"], "3 right and 2 down: (4, 2)"],
  ["Rotate the point (2, 1) by 90° clockwise about the origin.", 2, ["Uses tracing paper or (x, y) → (y, −x)", "(1, −2)"], "(1, −2)"],
  ["Rotate the point (2, 1) by 180° about the origin.", 1, ["(−2, −1)"], "(−2, −1)"],
  ["Enlarge the point (2, 3) by scale factor 3, centre the origin.", 1, ["(6, 9)"], "(6, 9)"],
  ["What three things must you give to fully describe a rotation?", 3, ["The angle", "The direction (clockwise / anticlockwise)", "The centre of rotation"], "Angle, direction and centre."],
  ["What two things must you give to fully describe an enlargement?", 2, ["Scale factor", "Centre of enlargement"], "The scale factor and the centre."],
  ["What does an enlargement with scale factor ½ do to a shape?", 1, ["Makes each length half as long"], "It halves every length."],
  ["Which transformations produce a congruent image?", 2, ["Reflection, rotation and translation", "(Not enlargement)"], "Reflection, rotation and translation – all keep the same size and shape."],
  ["Two similar triangles have sides 3, 4, 5 and 9, 12, x. Find x.", 2, ["Scale factor 3", "x = 15"], "5 × 3 = 15"],
  ["Are rectangles 4 cm by 6 cm and 6 cm by 9 cm similar? Explain.", 2, ["6 ÷ 4 = 1.5 and 9 ÷ 6 = 1.5", "Same scale factor, so yes"], "Both pairs of sides have scale factor 1.5, so yes."],
  ["A shape is enlarged by scale factor 2. What happens to its perimeter and its area?", 2, ["Perimeter doubles", "Area is multiplied by 4"], "The perimeter doubles; the area becomes 4 times bigger."],
  { stem: "Triangle T has corners at (1, 1), (3, 1) and (1, 2).",
    parts: [
      { p: "(a)", q: "Reflect T in the y-axis. Write down the new corners.", marks: 1, points: ["(−1, 1), (−3, 1), (−1, 2)"], model: "(−1, 1), (−3, 1), (−1, 2)" },
      { p: "(b)", q: "Enlarge T by scale factor 2, centre the origin. Write down the new corners.", marks: 2, points: ["(2, 2), (6, 2)", "(2, 4)"], model: "(2, 2), (6, 2), (2, 4)" },
      { p: "(c)", q: "The area of T is 1 square unit. What is the area of the enlarged triangle?", marks: 1, points: ["4 square units"], model: "1 × 2² = 4" }
    ] },
  ["How many lines of symmetry does a regular hexagon have, and what is its order of rotational symmetry?", 2, ["6 lines of symmetry", "Order 6"], "6 lines and order 6."],
  ["A photo 10 cm wide and 15 cm long is enlarged so that it is 25 cm wide. How long is the enlarged photo?", 2, ["Scale factor 2.5", "37.5 cm"], "15 × 2.5 = 37.5 cm"],
  ["Describe the transformation that maps (x, y) onto (x + 5, y − 1).", 1, ["Translation by [[5;−1]] (5 right, 1 down)"], "A translation 5 right and 1 down."],
  ["Enlarge the point (4, 6) by scale factor ½, centre the origin.", 1, ["(2, 3)"], "(2, 3)"]
]);

/* ---------------------------------------------------------------- Probability */
Q("probability", [
  ["A fair dice is rolled. What is the probability of an even number?", 1, ["{1/2}"], "{3/6} = {1/2}"],
  ["A fair dice is rolled. What is the probability of not getting a 6?", 1, ["{5/6}"], "{5/6}"],
  ["P(red) = 0.35. What is P(not red)?", 1, ["0.65"], "1 − 0.35 = 0.65"],
  ["A bag has 4 red and 6 blue balls. One is taken at random. What is P(blue)?", 1, ["{6/10} = {3/5}"], "{6/10} = {3/5}"],
  ["Two fair coins are thrown. List all the outcomes and find P(exactly one head).", 2, ["HH, HT, TH, TT", "{2/4} = {1/2}"], "HH, HT, TH, TT; P = {1/2}"],
  ["A fair dice is rolled 120 times. How many 6s would you expect?", 1, ["20"], "120 × {1/6} = 20"],
  ["A coin is thrown 50 times and lands on heads 18 times. Work out the relative frequency of heads.", 1, ["0.36"], "18 ÷ 50 = 0.36"],
  ["Why does doing more trials give a better estimate of a probability?", 1, ["Relative frequency gets closer to the true probability with more trials"], "With more trials, random effects even out, so the estimate is more reliable."],
  ["A spinner lands on A, B, C or D. P(A) = 0.2, P(B) = 0.35 and P(C) = P(D). Find P(D).", 2, ["P(C) + P(D) = 0.45", "P(D) = 0.225"], "1 − 0.55 = 0.45; 0.45 ÷ 2 = 0.225"],
  ["Two fair dice are rolled and the scores added. Work out P(total = 7).", 2, ["36 equally likely outcomes, 6 give 7", "{6/36} = {1/6}"], "{6/36} = {1/6}"],
  ["Two fair dice are rolled and the scores added. Work out P(total = 12).", 1, ["{1/36}"], "Only 6 + 6, so {1/36}"],
  ["A spinner has P(A) = 0.4. It is spun twice. Work out P(A both times).", 2, ["0.4 × 0.4", "0.16"], "0.16"],
  ["What does it mean if two events are mutually exclusive?", 1, ["They cannot both happen at the same time"], "They can't happen at the same time."],
  { stem: "A bag contains 3 red, 5 green and 2 yellow counters.",
    parts: [
      { p: "(a)", q: "Work out P(green).", marks: 1, points: ["{5/10} = {1/2}"], model: "{1/2}" },
      { p: "(b)", q: "Work out P(not yellow).", marks: 1, points: ["{8/10} = {4/5}"], model: "{4/5}" },
      { p: "(c)", q: "Two more red counters are added. Work out P(red) now.", marks: 2, points: ["5 red out of 12", "{5/12}"], model: "{5/12}" }
    ] },
  ["In a class of 30, 18 play football, 12 play tennis and 5 play both. How many play neither?", 2, ["18 + 12 − 5 = 25 play at least one", "5 play neither"], "30 − 25 = 5"],
  ["A biased coin lands on heads with probability 0.6. It is thrown 200 times. How many heads would you expect?", 1, ["120"], "0.6 × 200 = 120"],
  ["In a game you win if a fair dice shows 1 or 2. Is the game fair? Explain.", 2, ["P(win) = {2/6} = {1/3}", "Not fair – you are more likely to lose ({2/3})"], "P(win) = {1/3}, so you are more likely to lose: not fair."],
  ["Write down the probability of an event that is impossible and of one that is certain.", 1, ["Impossible 0, certain 1"], "Impossible = 0, certain = 1."]
]);

/* ---------------------------------------------------------------- Averages, charts and graphs */
Q("statistics", [
  ["Work out the mean of 4, 7, 9, 12, 8.", 2, ["Total 40", "Mean 8"], "40 ÷ 5 = 8"],
  ["Work out the median of 3, 9, 4, 11, 6, 8.", 2, ["Order: 3, 4, 6, 8, 9, 11", "Median 7"], "Halfway between 6 and 8 = 7"],
  ["Write down the mode of 2, 5, 5, 7, 8, 8, 8.", 1, ["8"], "8"],
  ["Work out the range of 15, 22, 9, 30.", 1, ["21"], "30 − 9 = 21"],
  ["Which average is most affected by an extreme value (outlier)?", 1, ["The mean"], "The mean."],
  ["60 people were asked their favourite drink. 15 chose tea. What angle would tea have on a pie chart?", 2, ["15 ÷ 60 × 360", "90°"], "{15/60} × 360 = 90°"],
  ["Scores: 1 (frequency 3), 2 (frequency 5), 3 (frequency 2). Work out the mean score.", 3, ["Totals: 3 + 10 + 6 = 19", "Total frequency 10", "Mean 1.9"], "19 ÷ 10 = 1.9"],
  ["What does positive correlation on a scatter graph mean?", 1, ["As one value increases, the other increases too"], "When one goes up, the other tends to go up."],
  ["What is a line of best fit used for?", 1, ["To estimate one value from another / show the trend"], "To show the trend and estimate values."],
  ["Explain the difference between discrete and continuous data, with an example of each.", 2, ["Discrete: can only take certain values, e.g. number of pets", "Continuous: can take any value in a range, e.g. height"], "Discrete data is counted (number of pets); continuous data is measured (height)."],
  ["What is the modal class in a grouped frequency table?", 1, ["The class (group) with the highest frequency"], "The group with the highest frequency."],
  ["Times: 0 < t ≤ 10 (frequency 4), 10 < t ≤ 20 (frequency 6). Estimate the mean.", 3, ["Midpoints 5 and 15", "4 × 5 + 6 × 15 = 110", "110 ÷ 10 = 11"], "110 ÷ 10 = 11"],
  ["A survey asks 'How much TV do you watch?' Give one problem with this question and write a better one.", 2, ["No time frame / vague / no response boxes", "e.g. 'How many hours of TV did you watch yesterday? 0–1, 1–2, 2–3, more than 3'"], "It's vague. Better: 'How many hours of TV did you watch yesterday?' with non-overlapping boxes."],
  { stem: "Seven students timed how long, in minutes, they spent on homework: 12, 15, 9, 20, 15, 11, 16",
    parts: [
      { p: "(a)", q: "Find the median.", marks: 1, points: ["15"], model: "9, 11, 12, 15, 15, 16, 20 → 15" },
      { p: "(b)", q: "Work out the mean.", marks: 2, points: ["Total 98", "Mean 14"], model: "98 ÷ 7 = 14" },
      { p: "(c)", q: "Work out the range.", marks: 1, points: ["11"], model: "20 − 9 = 11" }
    ] },
  ["The mean of 6 numbers is 10. A seventh number is added and the mean becomes 11. What is the seventh number?", 2, ["Totals 60 and 77", "17"], "77 − 60 = 17"],
  ["What two things should you compare when comparing two sets of data?", 2, ["An average (mean / median)", "A measure of spread (range / IQR)"], "An average and the spread."],
  ["In a stem-and-leaf diagram the key says 3 | 4 = 34. What does 5 | 2 mean?", 1, ["52"], "52"]
]);

})(window.SUBJECT.parts[0].sections);
