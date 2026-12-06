/* Maths – Year 9 (KS3) Statistics and probability topics. Format: see ks3-1.js */
(function (secs) {
  const { ri, pick, shuffle, gcd, r, n, simp, fr } = MX;
  const D = window.SUBJECT.diagrams;
  const sum = a => a.reduce((x, y) => x + y, 0);
  const sorted = a => a.slice().sort((x, y) => x - y);

/* ================================================================ 20 Probability */
secs.push({
  id: "probability", group: "Statistics and probability", icon: "🎲", title: "Probability",
  notes: [
    { h: "The probability scale",
      p: ["**Probability** is how likely something is to happen. It goes from **0** (impossible) to **1** (certain). Write it as a fraction, decimal or percentage – never as '1 in 4' or '1 : 4'."],
      diagram: "probScale" },
    { h: "Working out probabilities",
      eq: ["P(event) = {number of ways it can happen/total number of outcomes}"],
      p: ["A bag has 3 red and 5 blue counters. P(red) = {3/8}."],
      tip: "Outcomes must be **equally likely** for this to work – each counter has the same chance." },
    { h: "Probabilities add up to 1",
      eq: ["P(not A) = 1 − P(A)"],
      p: ["If P(rain) = 0.3, then P(no rain) = 1 − 0.3 = 0.7.", "The probabilities of all the possible outcomes add up to 1."] },
    { h: "Expected results and relative frequency",
      eq: ["Expected number = probability × number of trials", "Relative frequency = {number of times it happened/number of trials}"],
      p: ["Rolling a dice 60 times, you'd expect about {1/6} × 60 = 10 sixes.", "**Relative frequency** is an estimate of probability from an experiment. More trials give a **better estimate**."] },
    { h: "Two events: sample spaces",
      p: ["List all the outcomes in a table called a **sample space diagram**. Two dice give 6 × 6 = 36 outcomes."],
      table: { head: ["+", "1", "2", "3", "4", "5", "6"], rows: [["1", "2", "3", "4", "5", "6", "7"], ["2", "3", "4", "5", "6", "7", "8"], ["3", "4", "5", "6", "7", "8", "9"], ["4", "5", "6", "7", "8", "9", "10"], ["5", "6", "7", "8", "9", "10", "11"], ["6", "7", "8", "9", "10", "11", "12"]] },
      tip: "P(total of 7) = {6/36} = {1/6}, because 7 appears 6 times in the table." }
  ],
  practice: [
    { title: "Probability from a bag", gen() {
      const cols = shuffle(['red', 'blue', 'green', 'yellow']).slice(0, 3), cnt = cols.map(() => ri(1, 9)), T = sum(cnt), k = ri(0, 2), notQ = Math.random() < 0.3;
      const want = notQ ? T - cnt[k] : cnt[k], [p, q] = simp(want, T);
      return { type: 'frac', q: `A bag has ${cols.map((c, i) => cnt[i] + ' ' + c).join(', ')} counters. One is picked at random. Find **P(${notQ ? 'not ' : ''}${cols[k]})**. Give a fraction in its simplest form.`, a: [p, q], keys: ['/'],
        steps: [`Total counters: ${cnt.join(' + ')} = ${T}`, notQ ? `Counters that are not ${cols[k]}: ${T} − ${cnt[k]} = ${want}` : `${cols[k]} counters: ${want}`, `P = {${want}/${T}}${p !== want ? ` = **{${p}/${q}}**` : ' – **already simplest**'}`] };
    } },
    { title: "P(not A) and missing probabilities", gen() {
      if (Math.random() < 0.45) { const p = ri(1, 99) / 100, ev = pick(['it rains tomorrow', 'the bus is late', 'Sam wins the game', 'a drawing pin lands point up']); return { q: `The probability that ${ev} is **${n(p)}**. What is the probability that it does **not** happen?`, a: r(1 - p, 4), steps: ['P(not A) = 1 − P(A)', `1 − ${n(p)} = **${n(r(1 - p, 4))}**`] }; }
      const cols = ['Red', 'Blue', 'Green', 'Yellow'], ps = []; let left = 100; for (let i = 0; i < 3; i++) { const v = ri(1, Math.min(45, left - (3 - i) * 5)) ; ps.push(v); left -= v; } ps.push(left);
      if (ps.some(v => v <= 0)) return null;
      const u = ri(0, 3), known = ps.filter((v, i) => i !== u).map(v => v / 100);
      return { q: `A spinner lands on ${cols.map((c, i) => i === u ? c + ' (**x**)' : `${c} (${n(ps[i] / 100)})`).join(', ')}. Find **x**.`, a: ps[u] / 100,
        steps: ['The probabilities add up to 1.', `${known.map(v => n(v)).join(' + ')} = ${n(r(sum(known), 4))}`, `x = 1 − ${n(r(sum(known), 4))} = **${n(ps[u] / 100)}**`] };
    } },
    { title: "Expected results", gen() {
      const [what, p, pTxt] = pick([['heads when you flip a coin', 1 / 2, '{1/2}'], ['a six when you roll a dice', 1 / 6, '{1/6}'], ['an even number when you roll a dice', 1 / 2, '{1/2}'], ['red on a spinner where P(red) = 0.3', 0.3, '0.3'], ['a 1 or 2 when you roll a dice', 1 / 3, '{1/3}'], ['a heart from a pack of cards', 1 / 4, '{1/4}']]);
      let N; do N = pick([20, 30, 40, 50, 60, 80, 100, 120, 200, 300, 600]); while ((N * p) % 1 > 1e-9 && (N * p) % 1 < 1 - 1e-9);
      return { q: `You try ${N} times. How many times would you expect to get ${what}?`, a: r(N * p, 6), steps: ['Expected number = probability × number of trials', `${pTxt} × ${N} = **${n(r(N * p, 6))}**`] };
    } },
    { title: "Two dice and two coins", gen() {
      if (Math.random() < 0.25) { const k = ri(0, 2), ways = [1, 2, 1][k]; const [p, q] = simp(ways, 4); return { type: 'frac', q: `Two coins are flipped. Find the probability of getting **${['two heads', 'one head and one tail', 'two tails'][k]}**.`, a: [p, q], keys: ['/'], steps: ['The outcomes are HH, HT, TH, TT – 4 equally likely outcomes.', `${['Only HH', 'HT and TH', 'Only TT'][k]}: ${ways} way${ways > 1 ? 's' : ''}`, `P = {${ways}/4}${p !== ways ? ' = **{' + p + '/' + q + '}**' : ''}`] }; }
      const s = ri(2, 12), ways = 6 - Math.abs(7 - s), list = []; for (let a = 1; a <= 6; a++) { const c = s - a; if (c >= 1 && c <= 6) list.push(`${a}+${c}`); }
      const [p, q] = simp(ways, 36);
      return { type: 'frac', q: `Two fair dice are rolled and the scores are added. Find **P(total = ${s})**. Give a fraction in its simplest form.`, a: [p, q], keys: ['/'],
        steps: ['There are 6 × 6 = 36 equally likely outcomes.', `Ways to make ${s}: ${list.join(', ')} – that's ${ways}.`, `P = {${ways}/36}${p !== ways ? ' = **{' + p + '/' + q + '}**' : ''}`] };
    } },
    { title: "Relative frequency", gen() {
      const N = pick([20, 25, 40, 50, 80, 100, 200]), k = ri(1, N - 1), [p, q] = simp(k, N), thing = pick(['a drawing pin lands point up', 'a spinner lands on blue', 'a basketball shot goes in', 'a biased coin lands on heads']);
      return { q: `In an experiment, ${thing} **${k} times out of ${N}**. Estimate the probability. You can give a fraction or a decimal.`, a: k / N, keys: ['/'], show: `{${p}/${q}} = ${n(k / N)}`,
        steps: ['Relative frequency = number of times it happened ÷ number of trials', `{${k}/${N}}${p !== k ? ' = {' + p + '/' + q + '}' : ''} = **${n(k / N)}**`] };
    } }
  ],
  cards: [
    { q: "What is the probability of something impossible?", a: "0" },
    { q: "What is the probability of something certain?", a: "1" },
    { q: "How do you find P(not A)?", a: "1 − P(A)" },
    { q: "What do the probabilities of all outcomes add up to?", a: "1" },
    { q: "How do you find an expected number of results?", a: "Probability × number of trials." },
    { q: "What is relative frequency?", a: "Number of times something happened ÷ number of trials. It estimates the probability." },
    { q: "How many outcomes are there when two dice are rolled?", a: "36 (6 × 6)" },
    { q: "Why do more trials give a better estimate?", a: "Lucky or unlucky runs even out over lots of trials." },
    { q: "A bag has 4 red and 6 blue counters. P(red)?", a: "{4/10} = {2/5}" }
  ],
  quiz: [
    { q: "A fair dice is rolled. What is P(a number greater than 4)?", options: ["{1/3}", "{1/2}", "{4/6}", "{1/6}"], answer: 0, explain: "5 and 6: 2 outcomes out of 6. {2/6} = {1/3}." },
    { q: "P(win) = 0.35. What is P(not win)?", options: ["0.65", "0.35", "0.75", "1.35"], answer: 0, explain: "1 − 0.35 = 0.65." },
    { q: "P(red) = 0.2. The spinner is spun 150 times. How many reds would you expect?", options: ["30", "20", "75", "15"], answer: 0, explain: "0.2 × 150 = 30." },
    { q: "Two dice are rolled. What is P(total of 12)?", options: ["{1/36}", "{1/12}", "{2/36}", "{1/6}"], answer: 0, explain: "Only 6 + 6 makes 12: 1 out of 36." },
    { q: "Which of these can't be a probability?", options: ["1.2", "0", "{3/4}", "45%"], answer: 0, explain: "Probabilities go from 0 to 1. 1.2 is more than 1." },
    { type: "tf", q: "If you flip a coin 10 times, you will always get exactly 5 heads.", answer: false, explain: "You'd expect about 5, but the actual number varies." },
    { type: "match", q: "Match each event to its probability word.", pairs: [["Rolling a 7 on a normal dice", "impossible"], ["The sun rising tomorrow", "certain"], ["Getting heads on a coin", "even chance"], ["Rolling a 6", "unlikely"]], explain: "Place each on the scale from 0 to 1." }
  ],
  exam: [
    { q: "A bag contains red, blue and green beads. P(red) = 0.25 and P(blue) = 0.4. (a) Work out P(green). (b) There are 60 beads in the bag. How many are blue?", marks: 3,
      points: ["(a) 1 − 0.25 − 0.4", "(a) 0.35", "(b) 24"], model: "(a) The probabilities add up to 1: 1 − 0.25 − 0.4 = 0.35. (b) 0.4 × 60 = 24 blue beads." },
    { q: "Two fair spinners are each numbered 1 to 4. They are spun and the scores multiplied. Work out the probability that the answer is a multiple of 4.", marks: 3,
      points: ["A correct sample space (16 outcomes)", "Counts 8 multiples of 4", "{8/16} = {1/2}"],
      model: "There are 16 outcomes. The products that are multiples of 4: 1×4, 2×2, 2×4, 3×4, 4×1, 4×2, 4×3, 4×4 – that's 8. P = {8/16} = {1/2}." }
  ],
  words: [
    { w: "probability", syl: "prob-a-bil-i-ty", def: "How likely something is, from 0 to 1." },
    { w: "impossible", syl: "im-pos-si-ble", def: "Can't happen. Probability 0." },
    { w: "certain", syl: "cer-tain", def: "Will definitely happen. Probability 1." },
    { w: "outcome", syl: "out-come", def: "A possible result, like getting a 3 on a dice." },
    { w: "frequency", syl: "fre-quen-cy", def: "How many times something happens." },
    { w: "biased", syl: "bi-ased", say: "by, est", def: "Not fair – some outcomes are more likely than others." }
  ]
});

/* ================================================================ 21 Statistics */
secs.push({
  id: "statistics", group: "Statistics and probability", icon: "📊", title: "Averages, charts and graphs",
  notes: [
    { h: "The three averages and the range",
      list: ["**Mean**: add them all up, divide by how many there are", "**Median**: the middle value when they are **in order**", "**Mode**: the most common value", "**Range**: biggest − smallest (it shows how **spread out** the data is)"],
      eq: ["Data: 3, 7, 4, 7, 9", "Mean = 30 ÷ 5 = 6. Median: 3, 4, **7**, 7, 9 → 7. Mode = 7. Range = 9 − 3 = 6."],
      tip: "With an even number of values, the median is halfway between the middle two." },
    { h: "Mean from a frequency table",
      table: { head: ["Goals (x)", "Frequency (f)", "f × x"], rows: [["0", "4", "0"], ["1", "6", "6"], ["2", "8", "16"], ["3", "2", "6"], ["Total", "20", "28"]] },
      eq: ["Mean = {total of f × x/total frequency} = {28/20} = 1.4 goals"],
      tip: "Divide by the total **frequency** (20 matches), not by the number of rows." },
    { h: "Charts",
      list: ["**Bar chart**: bars with gaps, for categories", "**Pie chart**: angles add to 360°. Angle = {frequency/total} × 360°", "**Line graph**: shows how something changes over time"],
      eq: ["12 out of 40 students: {12/40} × 360° = 108°"] },
    { h: "Scatter graphs and correlation",
      list: ["**Positive correlation**: as one goes up, so does the other (height and shoe size)", "**Negative correlation**: as one goes up, the other goes down (temperature and hot drinks sold)", "**No correlation**: no link"],
      p2: ["A **line of best fit** follows the trend. Use it to estimate values. **Outliers** are points that don't fit the pattern."],
      tip: "Correlation doesn't prove that one thing causes the other." },
    { h: "Comparing data",
      p: ["Compare an **average** (which group did better, typically?) **and** the **range** (which group was more consistent?). Always say what it means in context."],
      eq: ["Class A: mean 62, range 40. Class B: mean 58, range 15.", "Class A did better on average; Class B's marks were more consistent."] }
  ],
  practice: [
    { title: "Mean, median, mode and range", gen() {
      const k = ri(5, 9); let d = Array.from({ length: k - 1 }, () => ri(1, 20)); const ask = pick(['mean', 'median', 'mode', 'range']);
      if (ask === 'mean') { const m = ri(5, 15), last = m * k - sum(d); if (last < 0 || last > 30) return null; d.push(last); }
      else if (ask === 'mode') { d.push(d[ri(0, d.length - 1)]); const c = {}; d.forEach(v => c[v] = (c[v] || 0) + 1); const top = Math.max(...Object.values(c)); if (Object.values(c).filter(v => v === top).length > 1) return null; }
      else d.push(ri(1, 20));
      d = shuffle(d); const s = sorted(d);
      if (ask === 'mean') return { q: `Find the **mean** of: **${d.join(', ')}**`, a: sum(d) / k, steps: [`Add them up: ${d.join(' + ')} = ${sum(d)}`, `There are ${k} numbers: ${sum(d)} ÷ ${k} = **${n(sum(d) / k)}**`] };
      if (ask === 'median') { const mid = k % 2 ? s[(k - 1) / 2] : (s[k / 2 - 1] + s[k / 2]) / 2; return { q: `Find the **median** of: **${d.join(', ')}**`, a: mid, steps: [`Put them in order: ${s.join(', ')}`, k % 2 ? `The middle value (number ${(k + 1) / 2}) is **${mid}**` : `The middle two are ${s[k / 2 - 1]} and ${s[k / 2]}. Halfway between: **${n(mid)}**`] }; }
      if (ask === 'mode') { const c = {}; d.forEach(v => c[v] = (c[v] || 0) + 1); const mo = +Object.keys(c).find(v => c[v] === Math.max(...Object.values(c))); return { q: `Find the **mode** of: **${d.join(', ')}**`, a: mo, steps: [`In order: ${s.join(', ')}`, `${mo} appears ${c[mo]} times – more than any other, so the mode is **${mo}**`] }; }
      return { q: `Find the **range** of: **${d.join(', ')}**`, a: s[k - 1] - s[0], steps: [`Biggest: ${s[k - 1]}. Smallest: ${s[0]}.`, `Range = ${s[k - 1]} − ${s[0]} = **${s[k - 1] - s[0]}**`] };
    } },
    { title: "Mean from a frequency table", gen() {
      const xs = [0, 1, 2, 3, 4], fs = xs.map(() => ri(1, 12)), F = sum(fs), FX = sum(xs.map((x, i) => x * fs[i])), m = FX / F, [item, label] = pick([['goals scored in a match', 'Goals'], ['pets owned', 'Pets'], ['books read this month', 'Books'], ['brothers and sisters', 'Brothers and sisters']]);
      return { q: `The table shows the number of ${item}. Work out the **mean**. Give your answer to 1 decimal place.`, a: r(m, 1), tol: 0.051, show: n(r(m, 1)),
        say: `The table shows the number of ${item}. ${xs.map((x, i) => `${x}: frequency ${fs[i]}`).join('. ')}. Work out the mean, to 1 decimal place.`,
        svg: `<div class="tablewrap"><table><thead><tr><th>${label}</th><th>Frequency</th></tr></thead><tbody>${xs.map((x, i) => `<tr><td>${x}</td><td>${fs[i]}</td></tr>`).join('')}</tbody></table></div>`,
        steps: [`Multiply each value by its frequency: ${xs.map((x, i) => `${x} × ${fs[i]} = ${x * fs[i]}`).join(', ')}`, `Total of f × x = ${FX}. Total frequency = ${F}.`, `Mean = ${FX} ÷ ${F} = ${n(r(m, 4))}… ≈ **${n(r(m, 1))}**`] };
    } },
    { title: "Find a missing value from the mean", gen() {
      const k = ri(4, 6), m = ri(5, 20), d = Array.from({ length: k - 1 }, () => ri(1, 30)), miss = m * k - sum(d);
      if (miss < 0 || miss > 40) return null;
      return { q: `The mean of **${k} numbers** is **${m}**. ${k - 1} of the numbers are ${d.join(', ')}. What is the missing number?`, a: miss,
        steps: [`The total of all ${k} numbers is ${k} × ${m} = ${k * m}`, `The ${k - 1} numbers add up to ${sum(d)}`, `Missing number = ${k * m} − ${sum(d)} = **${miss}**`] };
    } },
    { title: "Pie chart angles", gen() {
      const T = pick([20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180]), per = 360 / T; let f; do f = ri(1, T - 1); while ((f * per) % 1);
      const thing = pick(['students chose football', 'people travel by bus', 'votes were for Green', 'pupils have a cat']);
      return { q: `In a survey of **${T}** people, **${f}** ${thing}. What angle should this have on a pie chart?`, a: f * per, unit: '°',
        steps: [`Each person gets 360 ÷ ${T} = ${n(per)}°`, `${f} × ${n(per)} = **${n(f * per)}°**`, `(Or {${f}/${T}} × 360.)`] };
    } }
  ],
  cards: [
    { q: "How do you find the mean?", a: "Add all the values, then divide by how many there are." },
    { q: "How do you find the median?", a: "Put the values in order and find the middle one." },
    { q: "What is the mode?", a: "The most common value." },
    { q: "How do you find the range?", a: "Biggest value − smallest value." },
    { q: "What does the range tell you?", a: "How spread out (consistent) the data is." },
    { q: "How do you work out a pie chart angle?", a: "Frequency ÷ total × 360°" },
    { q: "What is positive correlation?", a: "As one variable increases, the other increases too." },
    { q: "What is an outlier?", a: "A value that doesn't fit the pattern of the rest." },
    { q: "Mean from a frequency table?", a: "Total of (frequency × value) ÷ total frequency." }
  ],
  quiz: [
    { q: "Find the median of 8, 3, 5, 9, 2", options: ["5", "9", "5.4", "3"], answer: 0, explain: "In order: 2, 3, 5, 8, 9. The middle is 5." },
    { q: "Find the mean of 4, 6, 8, 10", options: ["7", "28", "6", "8"], answer: 0, explain: "4 + 6 + 8 + 10 = 28, and 28 ÷ 4 = 7." },
    { q: "Find the range of 12, 5, 19, 7", options: ["14", "19", "7", "12"], answer: 0, explain: "19 − 5 = 14." },
    { q: "What is the mode of 3, 5, 5, 6, 7, 7, 7, 9?", options: ["7", "5", "6", "3"], answer: 0, explain: "7 appears 3 times – more than anything else." },
    { q: "Ice cream sales go up as temperature goes up. What type of correlation is this?", options: ["Positive", "Negative", "None", "Perfect"], answer: 0, explain: "Both go up together." },
    { q: "In a pie chart of 60 people, 15 chose blue. What angle is blue?", options: ["90°", "15°", "60°", "25°"], answer: 0, explain: "15 ÷ 60 × 360 = 90°." },
    { type: "tf", q: "The median of 2, 4, 6, 8 is 5.", answer: true, explain: "The middle two are 4 and 6. Halfway between is 5." },
    { type: "match", q: "Match each word to its meaning.", pairs: [["Mean", "total ÷ number of values"], ["Median", "middle value in order"], ["Mode", "most common"], ["Range", "biggest − smallest"]], explain: "Mode = Most. Median = Middle (like the central reservation on a road)." }
  ],
  exam: [
    { q: "Here are the marks of 8 students: 12, 15, 9, 18, 15, 11, 20, 14. Find (a) the median (b) the mean (c) the range.", marks: 4,
      points: ["(a) In order: 9, 11, 12, 14, 15, 15, 18, 20", "(a) 14.5", "(b) 114 ÷ 8 = 14.25", "(c) 11"],
      model: "(a) In order: 9, 11, 12, 14, 15, 15, 18, 20. The middle two are 14 and 15, so the median is 14.5. (b) Total = 114, so the mean = 114 ÷ 8 = 14.25. (c) 20 − 9 = 11." },
    { q: "Team A's scores have a mean of 24 and a range of 6. Team B's have a mean of 27 and a range of 19. Compare the two teams.", marks: 2,
      points: ["Team B scored more on average (higher mean)", "Team A was more consistent (smaller range)"],
      model: "Team B had a higher mean, so they scored more on average. Team A had a smaller range, so their scores were more consistent." },
    { q: "The mean of five numbers is 9. Four of the numbers are 6, 11, 8 and 12. Find the fifth number.", marks: 2,
      points: ["Total = 5 × 9 = 45", "45 − 37 = 8"], model: "The five numbers add up to 5 × 9 = 45. The four given add up to 37. So the fifth is 45 − 37 = 8." }
  ],
  words: [
    { w: "average", syl: "av-er-age", def: "A typical value: the mean, median or mode." },
    { w: "median", syl: "me-di-an", def: "The middle value when the data is in order." },
    { w: "frequency", syl: "fre-quen-cy", def: "How many times a value appears." },
    { w: "correlation", syl: "cor-re-la-tion", def: "A link between two variables on a scatter graph.", tip: "Double r: cor-re." },
    { w: "consistent", syl: "con-sis-tent", def: "Steady, not spread out. A small range means consistent." },
    { w: "data", syl: "da-ta", def: "Information, often numbers, collected to answer a question." }
  ]
});

})(window.SUBJECT.parts[0].sections);
