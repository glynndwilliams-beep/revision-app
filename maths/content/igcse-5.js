/* Maths – IGCSE (Edexcel 4MA1, Higher tier) Statistics and probability. Format: see ks3-1.js and igcse-1.js. */
(function (secs) {
  const { ri, rnz, pick, shuffle, gcd, r, n, b, simp, fr } = MX;
  const D = window.SUBJECT.diagrams;
  const ord = k => k + (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th');
  const fs = (p, q) => { const [a, c] = simp(p, q); return c === 1 ? String(a) : `${a}/${c}`; }; // plain fraction for diagrams
  const CTX = [['Time (t minutes)', 't', 'minutes', 'people', 'the time people waited'], ['Height (h cm)', 'h', 'cm', 'plants', 'the heights of some plants'], ['Mass (m grams)', 'm', 'grams', 'apples', 'the masses of some apples'], ['Distance (d km)', 'd', 'km', 'runners', 'how far some runners ran']];
  /* a set of unequal classes with frequency densities that are easy to read */
  function classes() {
    const sets = [[0, 10, 20, 30, 50, 80], [0, 5, 10, 20, 40, 60], [10, 20, 25, 30, 40, 60], [0, 20, 30, 40, 60, 100], [0, 4, 8, 12, 20, 40]];
    const bnd = pick(sets), bars = [];
    for (let i = 0; i < bnd.length - 1; i++) { const w = bnd[i + 1] - bnd[i]; let fd; do fd = pick([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6]) * (w >= 20 && bnd[bnd.length - 1] >= 60 ? 0.5 : 1); while ((fd * w) % 1); bars.push([bnd[i], bnd[i + 1], fd]); }
    const top = Math.max(...bars.map(x => x[2])), ystep = bars.every(x => x[2] % 1 === 0) && top > 4 ? 1 : bars.every(x => (x[2] * 2) % 1 === 0) ? 0.5 : 0.25;
    return { bars, xmin: bnd[0], xmax: bnd[bnd.length - 1], ymax: Math.ceil(top / ystep + 1) * ystep, ystep, xstep: bnd[bnd.length - 1] - bnd[0] > 60 ? 20 : bnd[bnd.length - 1] - bnd[0] > 30 ? 10 : 5 };
  }
  const tableOf = (bars, ctx) => bars.map(([a, c, fd]) => `${n(a)} < ${ctx[1]} ≤ ${n(c)}: ${n(fd * (c - a))}`).join('; ');

  D.n_hist = () => D.hist({ bars: [[0, 10, 1.5], [10, 20, 3], [20, 40, 2], [40, 70, 0.5]], xmax: 70, ymax: 3.5, xstep: 10, ystep: 0.5, xlab: 'Time (t minutes)', aria: 'Histogram with bars of different widths. The 10 to 20 bar is tallest.' });
  D.n_cf = () => D.graph({ xmax: 60, ymax: 80, xstep: 10, ystep: 10, xlab: 'Time (minutes)', ylab: 'Cumulative frequency', pts: [[0, 0], [10, 6], [20, 22], [30, 48], [40, 66], [50, 76], [60, 80]], guides: [[17.2, 20], [27.7, 40], [38.3, 60]], thin: 1, aria: 'Cumulative frequency graph out of 80, with dashed lines at 20, 40 and 60 for the quartiles and median' });
  D.n_tree = () => D.tree({ p: ['3/5', '2/5'], q: [['2/4', '2/4'], ['3/4', '1/4']], names: ['R', 'B'], head: 'Second', aria: 'Tree diagram for taking two counters without replacement from 3 red and 2 blue' });

/* ================================================================ 6.1 Histograms */
secs.push({
  id: "histograms", code: "6.1", group: "Statistics and probability", icon: "📊", title: "Histograms",
  notes: [
    { h: "Frequency density",
      p: ["A **histogram** is like a bar chart for grouped data, but the bars can be **different widths**. The **area** of each bar shows the frequency."],
      eq: ["Frequency density = {frequency/class width}", "Frequency = frequency density × class width"],
      tip: "The height of the bar is the frequency **density**, not the frequency." },
    { h: "Reading a histogram",
      diagram: "n_hist", caption: "The 20 to 40 bar has frequency density 2 and width 20, so its frequency is 2 × 20 = 40.",
      table: { head: ["Time (t min)", "Frequency", "Width", "Freq. density"], rows: [["0 < t ≤ 10", "15", "10", "1.5"], ["10 < t ≤ 20", "30", "10", "3"], ["20 < t ≤ 40", "40", "20", "2"], ["40 < t ≤ 70", "15", "30", "0.5"]] } },
    { h: "Estimating part of a class",
      p: ["To estimate how many are in **part** of a bar, use the area of just that part."],
      eq: ["How many waited between 30 and 50 minutes?", "30 to 40: 2 × 10 = 20.  40 to 50: 0.5 × 10 = 5", "Estimate = 25"],
      tip: "Add a frequency density column to the table before you start. It makes everything easier." }
  ],
  practice: [
    { title: "Work out the frequency density", gen() {
      const ctx = pick(CTX), a = pick([0, 5, 10, 20, 30, 40]), w = pick([4, 5, 10, 15, 20, 25, 40, 50]), fd = pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 3.5, 4]), f = r(fd * w, 6);
      if (f % 1) return null;
      return { q: `A class in a grouped frequency table is **${n(a)} < ${ctx[1]} ≤ ${n(a + w)}**. It has a frequency of **${n(f)}**. Work out its frequency density.`, a: fd,
        steps: ['Frequency density = frequency ÷ class width', `Class width = ${n(a + w)} − ${n(a)} = ${w}`, `${n(f)} ÷ ${w} = **${n(fd)}**`] };
    } },
    { title: "Read a frequency from a histogram", gen() {
      const C = classes(), ctx = pick(CTX), k = ri(0, C.bars.length - 1), [a, c, fd] = C.bars[k], f = fd * (c - a);
      return { q: `The histogram shows ${ctx[4]}. How many ${ctx[3]} are in the class **${n(a)} < ${ctx[1]} ≤ ${n(c)}**?`, a: f,
        svg: D.hist({ bars: C.bars, xmin: C.xmin, xmax: C.xmax, ymax: C.ymax, xstep: C.xstep, ystep: C.ystep, xlab: ctx[0] }),
        steps: [`The bar from ${n(a)} to ${n(c)} has frequency density ${n(fd)}.`, `Width = ${n(c - a)}`, `Frequency = ${n(fd)} × ${n(c - a)} = **${n(f)}**`] };
    } },
    { title: "Estimate from a histogram", gen() {
      const C = classes(), ctx = pick(CTX), i = ri(0, C.bars.length - 2), j = ri(i + 1, C.bars.length - 1);
      const lo = C.bars[i][0] + (C.bars[i][1] - C.bars[i][0]) / 2, hi = C.bars[j][0] + (C.bars[j][1] - C.bars[j][0]) / 2;
      let tot = 0; const parts = [];
      C.bars.forEach(([a, c, fd]) => { const x0 = Math.max(a, lo), x1 = Math.min(c, hi); if (x1 > x0) { tot += fd * (x1 - x0); parts.push(`${n(x0)} to ${n(x1)}: ${n(fd)} × ${n(x1 - x0)} = ${n(fd * (x1 - x0))}`); } });
      return { q: `The histogram shows ${ctx[4]}. **Estimate** how many ${ctx[3]} had ${ctx[1]} between **${n(lo)}** and **${n(hi)}** ${ctx[2]}.`, a: r(tot, 4), tol: 0.01,
        svg: D.hist({ bars: C.bars, xmin: C.xmin, xmax: C.xmax, ymax: C.ymax, xstep: C.xstep, ystep: C.ystep, xlab: ctx[0] }),
        hint: 'Use the area of the bars between those two values. Some bars only count in part.',
        steps: ['Frequency = frequency density × width, for each part:', ...parts, `Total ≈ **${n(tot)}**`] };
    } },
    { title: "Draw a bar: find its height", gen() {
      const C = classes(), ctx = pick(CTX);
      return { q: `In a frequency table for ${ctx[4]}: ${tableOf(C.bars, ctx)}. To draw the histogram, how tall should the bar for **${n(C.bars[C.bars.length - 1][0])} < ${ctx[1]} ≤ ${n(C.xmax)}** be?`, a: C.bars[C.bars.length - 1][2],
        steps: ['The height of a bar is the frequency density.', `Width = ${n(C.xmax)} − ${n(C.bars[C.bars.length - 1][0])} = ${n(C.xmax - C.bars[C.bars.length - 1][0])}`, `${n(C.bars[C.bars.length - 1][2] * (C.xmax - C.bars[C.bars.length - 1][0]))} ÷ ${n(C.xmax - C.bars[C.bars.length - 1][0])} = **${n(C.bars[C.bars.length - 1][2])}**`] };
    } }
  ],
  cards: [
    { q: "Formula for frequency density?", a: "Frequency ÷ class width" },
    { q: "What does the area of a histogram bar show?", a: "The frequency." },
    { q: "Frequency from a bar?", a: "Frequency density × class width" },
    { q: "How is a histogram different from a bar chart?", a: "Bars can have different widths, there are no gaps, and the height is frequency density." },
    { q: "Class 20 < x ≤ 50 has frequency 45. Frequency density?", a: "45 ÷ 30 = 1.5" }
  ],
  quiz: [
    { q: "A class 10 < x ≤ 30 has frequency 50. Its frequency density is…", options: ["2.5", "50", "5", "1.5"], answer: 0, explain: "50 ÷ 20 = 2.5." },
    { q: "A bar is 15 wide with frequency density 4. Its frequency is…", options: ["60", "19", "3.75", "11"], answer: 0, explain: "4 × 15 = 60." },
    { q: "On a histogram, the vertical axis shows…", options: ["frequency density", "frequency", "cumulative frequency", "class width"], answer: 0, explain: "The area, not the height, gives the frequency." },
    { type: "tf", q: "In a histogram, the tallest bar always has the most items.", answer: false, explain: "A short wide bar can have a bigger area than a tall thin one." }
  ],
  exam: [
    { q: "The table shows the times, t seconds, some students took to solve a puzzle: 0 < t ≤ 20: 8, 20 < t ≤ 30: 15, 30 < t ≤ 40: 22, 40 < t ≤ 70: 18. (a) Work out the frequency densities. (b) Estimate how many took between 35 and 55 seconds.", marks: 4,
      points: ["(a) 0.4, 1.5, 2.2, 0.6", "(b) 35 to 40: 2.2 × 5 = 11", "(b) 40 to 55: 0.6 × 15 = 9", "(b) 20"],
      model: "(a) 8 ÷ 20 = 0.4, 15 ÷ 10 = 1.5, 22 ÷ 10 = 2.2, 18 ÷ 30 = 0.6. (b) 2.2 × 5 + 0.6 × 15 = 11 + 9 = 20 students." }
  ],
  words: [
    { w: "histogram", syl: "his-to-gram", def: "A chart for grouped data where the area of each bar shows the frequency." },
    { w: "density", syl: "den-si-ty", def: "Frequency density = frequency ÷ class width." },
    { w: "frequency", syl: "fre-quen-cy", say: "free-kwen-see", def: "How many times something happens." },
    { w: "width", syl: "width", def: "How wide a class is: upper bound − lower bound." }
  ]
});

/* ================================================================ 6.2 Cumulative frequency and quartiles */
function cfData() {
  const top = pick([40, 50, 60, 80, 100]), step = top / 5 >= 15 ? 10 : 5, ub = [];
  for (let k = 1; k <= 6; k++) ub.push(k * step * (top >= 80 ? 2 : 1));
  const total = pick([40, 60, 80, 100, 120]), w = [1, 3, 5, 4, 2, 1].map(x => x + ri(-1, 1)).map(x => Math.max(1, x)), sw = w.reduce((a, c) => a + c);
  let f = w.map(x => Math.round(x * total / sw)); f[2] += total - f.reduce((a, c) => a + c);
  if (f.some(x => x < 1)) return null;
  let c = 0; const cf = f.map(x => (c += x));
  const width = ub[0];
  return { f, cf, ub, width, total, xmax: ub[5] };
}
const cfRead = (d, target) => { // x where the straight-line graph reaches cumulative frequency target
  const xs = [0].concat(d.ub), ys = [0].concat(d.cf);
  for (let i = 1; i < xs.length; i++) if (ys[i] >= target) return xs[i - 1] + (target - ys[i - 1]) / (ys[i] - ys[i - 1]) * (xs[i] - xs[i - 1]);
  return xs[xs.length - 1];
};
const cfUp = (d, x) => { const xs = [0].concat(d.ub), ys = [0].concat(d.cf); for (let i = 1; i < xs.length; i++) if (xs[i] >= x) return ys[i - 1] + (x - xs[i - 1]) / (xs[i] - xs[i - 1]) * (ys[i] - ys[i - 1]); return d.total; };
secs.push({
  id: "cumfreq", code: "6.2", group: "Statistics and probability", icon: "📈", title: "Cumulative frequency, quartiles and IQR",
  notes: [
    { h: "Cumulative frequency",
      p: ["**Cumulative frequency** is a running total of the frequencies."],
      table: { head: ["Time (t min)", "Frequency", "Cumulative frequency"], rows: [["0 < t ≤ 10", "6", "6"], ["10 < t ≤ 20", "16", "22"], ["20 < t ≤ 30", "26", "48"], ["30 < t ≤ 40", "18", "66"], ["40 < t ≤ 50", "10", "76"], ["50 < t ≤ 60", "4", "80"]] },
      tip: "Plot each cumulative frequency at the **upper** end of its class: (10, 6), (20, 22), (30, 48)…" },
    { h: "Reading the graph",
      diagram: "n_cf", caption: "There are 80 values. Read across at 20, 40 and 60.",
      table: { head: ["", "Read across at", "Here"], rows: [["Lower quartile (Q1)", "{1/4} of the total", "about 17 min"], ["Median", "{1/2} of the total", "about 28 min"], ["Upper quartile (Q3)", "{3/4} of the total", "about 38 min"]] },
      eq: ["Interquartile range (IQR) = Q3 − Q1 = 38 − 17 = 21 minutes"],
      tip: "The IQR measures the spread of the **middle half** of the data. It isn't affected by extreme values." },
    { h: "Quartiles from a list",
      p: ["Put the numbers in order. For n values:"],
      list: ["Median: the {(n+1)/2}th value", "Lower quartile: the {(n+1)/4}th value", "Upper quartile: the {3(n+1)/4}th value"],
      eq: ["3, 5, 6, 8, 9, 11, 12, 14, 15, 18, 20 (n = 11)", "Q1 = 3rd = 6, median = 6th = 11, Q3 = 9th = 15", "IQR = 15 − 6 = 9"] },
    { h: "More than a value",
      eq: ["How many took more than 45 minutes?", "Read up from 45: about 71", "More than 45 = 80 − 71 = 9"],
      tip: "The graph gives 'less than'. For 'more than', take it away from the total." }
  ],
  practice: [
    { title: "Running totals", gen() {
      const d = cfData(); if (!d) return null;
      const ctx = pick(CTX), k = ri(2, 5);
      return { q: `Frequencies for ${ctx[4]}: ${d.f.map((x, i) => `${n(i ? d.ub[i - 1] : 0)} < ${ctx[1]} ≤ ${n(d.ub[i])}: ${x}`).join('; ')}. What is the **cumulative frequency** for ${ctx[1]} ≤ ${n(d.ub[k])}?`, a: d.cf[k],
        steps: ['Cumulative frequency is a running total.', `${d.f.slice(0, k + 1).join(' + ')} = **${d.cf[k]}**`] };
    } },
    { title: "Median and quartiles from a graph", gen() {
      const d = cfData(); if (!d) return null;
      const ctx = pick(CTX), which = pick(['median', 'lower quartile', 'upper quartile', 'interquartile range']);
      const q1 = cfRead(d, d.total / 4), md = cfRead(d, d.total / 2), q3 = cfRead(d, 3 * d.total / 4);
      const ans = which === 'median' ? md : which === 'lower quartile' ? q1 : which === 'upper quartile' ? q3 : q3 - q1;
      const ys = d.total > 80 ? 20 : 10;
      return { q: `The cumulative frequency graph shows ${ctx[4]} (${d.total} ${ctx[3]}). Use it to estimate the **${which}**.`, a: r(ans, 1), tol: d.width / 4 + 0.05, show: n(r(ans, 1)) + ` (anything close to this is fine)`,
        svg: D.graph({ xmax: d.xmax, ymax: Math.ceil(d.total / ys) * ys, xstep: d.width, ystep: ys, xlab: ctx[0], ylab: 'Cumulative frequency', pts: [[0, 0]].concat(d.ub.map((u, i) => [u, d.cf[i]])), thin: 1 }),
        steps: which === 'interquartile range' ? [`Q1: read across at {1/4} × ${d.total} = ${n(d.total / 4)} → about ${n(r(q1, 1))}`, `Q3: read across at {3/4} × ${d.total} = ${n(3 * d.total / 4)} → about ${n(r(q3, 1))}`, `IQR = Q3 − Q1 ≈ **${n(r(q3 - q1, 1))}**`]
          : [`Read across at ${which === 'median' ? '{1/2}' : which === 'lower quartile' ? '{1/4}' : '{3/4}'} × ${d.total} = ${n(which === 'median' ? d.total / 2 : which === 'lower quartile' ? d.total / 4 : 3 * d.total / 4)}`, `Go across to the curve, then down to the x-axis.`, `The ${which} is about **${n(r(ans, 1))}**`] };
    } },
    { title: "More than a value", gen() {
      const d = cfData(); if (!d) return null;
      const ctx = pick(CTX), x = d.ub[ri(1, 4)] - d.width / 2, below = cfUp(d, x), ans = d.total - below;
      return { q: `The cumulative frequency graph shows ${ctx[4]} (${d.total} ${ctx[3]}). Estimate how many ${ctx[3]} had **more than ${n(x)} ${ctx[2]}**.`, a: r(ans, 1), tol: Math.max(1.5, d.total * 0.03), show: n(Math.round(ans)) + ' (anything close is fine)',
        svg: D.graph({ xmax: d.xmax, ymax: Math.ceil(d.total / 10) * 10, xstep: d.width, ystep: d.total > 80 ? 20 : 10, xlab: ctx[0], ylab: 'Cumulative frequency', pts: [[0, 0]].concat(d.ub.map((u, i) => [u, d.cf[i]])), thin: 1 }),
        steps: [`Read up from ${n(x)} to the curve and across: about ${n(r(below, 1))} had ${n(x)} or less.`, `More than ${n(x)}: ${d.total} − ${n(r(below, 1))} ≈ **${n(Math.round(ans))}**`] };
    } },
    { title: "Quartiles from a list", gen() {
      const nn = pick([7, 11, 15, 19]), data = Array.from({ length: nn }, () => ri(1, 60)).sort((p, q) => p - q), which = pick(['lower quartile', 'upper quartile', 'interquartile range', 'median']);
      const at = k => data[k - 1], q1 = at((nn + 1) / 4), q3 = at(3 * (nn + 1) / 4), md = at((nn + 1) / 2), ans = which === 'median' ? md : which === 'lower quartile' ? q1 : which === 'upper quartile' ? q3 : q3 - q1;
      const shown = shuffle(data);
      return { q: `Here are ${nn} numbers: ${shown.join(', ')}. Find the **${which}**.`, a: ans,
        hint: 'Put the numbers in order first.',
        steps: [`In order: ${data.join(', ')}`, `Q1 is the {${nn + 1}/4} = ${ord((nn + 1) / 4)} value: ${q1}. Median is the ${ord((nn + 1) / 2)}: ${md}. Q3 is the ${ord(3 * (nn + 1) / 4)}: ${q3}.`, which === 'interquartile range' ? `IQR = ${q3} − ${q1} = **${ans}**` : `The ${which} is **${ans}**`] };
    } }
  ],
  cards: [
    { q: "What is cumulative frequency?", a: "A running total of the frequencies." },
    { q: "Where do you plot cumulative frequency points?", a: "At the upper end of each class." },
    { q: "How do you find the median from a cumulative frequency graph?", a: "Read across at half the total, then down." },
    { q: "Interquartile range?", a: "Upper quartile − lower quartile" },
    { q: "Why use the IQR instead of the range?", a: "It ignores extreme values – it is the spread of the middle 50%." },
    { q: "In a list of 15 ordered values, which is Q1?", a: "The 4th value ({(15+1)/4} = 4)." },
    { q: "The graph gives 'less than'. How do you get 'more than'?", a: "Take the reading away from the total." }
  ],
  quiz: [
    { q: "Frequencies 4, 9, 12, 5. The cumulative frequencies are…", options: ["4, 13, 25, 30", "4, 9, 12, 5", "4, 13, 21, 17", "30, 26, 17, 5"], answer: 0, explain: "Keep adding: 4, 4 + 9 = 13, 13 + 12 = 25, 25 + 5 = 30." },
    { q: "Total frequency 120. Read across at what value for the upper quartile?", options: ["90", "60", "30", "100"], answer: 0, explain: "{3/4} × 120 = 90." },
    { q: "Q1 = 23 and Q3 = 41. The IQR is…", options: ["18", "64", "32", "9"], answer: 0, explain: "41 − 23 = 18." },
    { q: "Data: 2, 4, 5, 7, 8, 10, 13. The median is…", options: ["7", "5", "8", "6.5"], answer: 0, explain: "The 4th of 7 values." },
    { type: "tf", q: "A smaller interquartile range means the data is more consistent.", answer: true, explain: "The middle half is more bunched together." }
  ],
  exam: [
    { q: "60 students sat a test. Their marks are shown on a cumulative frequency graph. Explain how you would use the graph to estimate (a) the median, (b) the interquartile range, (c) how many students passed, if the pass mark is 45.", marks: 5,
      points: ["(a) Reads across at 30", "(b) Reads across at 15 and 45", "(b) Subtracts Q1 from Q3", "(c) Reads up from 45", "(c) Subtracts the reading from 60"],
      model: "(a) Read across at 30 and down to the marks axis. (b) Read across at 15 (Q1) and 45 (Q3); IQR = Q3 − Q1. (c) Read up from 45 marks to find how many got 45 or less; passed = 60 − that number." },
    { q: "Two classes took a test. Class A: median 62, IQR 8. Class B: median 55, IQR 21. Compare the results.", marks: 2,
      points: ["Class A had the higher median, so did better on average", "Class A had the smaller IQR, so its results were more consistent"],
      model: "Class A did better on average, because its median (62) is higher than Class B's (55). Class A's marks were more consistent, because its IQR (8) is smaller than Class B's (21)." }
  ],
  words: [
    { w: "cumulative", syl: "cu-mu-la-tive", say: "cue-mew-la-tiv", def: "Adding up as you go: a running total." },
    { w: "quartile", syl: "quar-tile", say: "kwor-tile", def: "A value a quarter (Q1) or three quarters (Q3) of the way through the data." },
    { w: "interquartile", syl: "in-ter-quar-tile", def: "The interquartile range is Q3 − Q1." },
    { w: "median", syl: "me-di-an", def: "The middle value when the data is in order." },
    { w: "consistent", syl: "con-sis-tent", def: "Similar each time – not spread out." }
  ]
});

/* ================================================================ 6.3 Probability */
secs.push({
  id: "probability2", code: "6.3", group: "Statistics and probability", icon: "🎲", title: "Tree diagrams and conditional probability",
  notes: [
    { h: "AND and OR",
      list: ["**Independent** events don't affect each other. P(A **and** B) = P(A) × P(B)", "**Mutually exclusive** events can't both happen. P(A **or** B) = P(A) + P(B)", "In general: P(A or B) = P(A) + P(B) − P(A and B)"],
      tip: "AND → multiply. OR → add." },
    { h: "Tree diagrams",
      diagram: "n_tree", caption: "A bag has 3 red and 2 blue counters. Two are taken out without putting the first back.",
      list: ["Multiply **along** the branches", "Add the end results you want", "The branches from each point add up to 1"],
      eq: ["P(both red) = {3/5} × {2/4} = {6/20} = {3/10}", "P(one of each) = {3/5} × {2/4} + {2/5} × {3/4} = {6/20} + {6/20} = {3/5}"] },
    { h: "With or without replacement",
      p: ["**With replacement**: the first item goes back, so the probabilities stay the same.", "**Without replacement**: there is one fewer item, so the second fractions change – the bottom goes down by 1."],
      tip: "Without replacement, 'one of each' has **two** routes: red then blue, or blue then red." },
    { h: "Conditional probability",
      p: ["P(A **given** B) means: we know B has happened. Only look at the B group."],
      eq: ["P(A given B) = {P(A and B)/P(B)}", "From a table: 30 students do French; 12 of them also do Spanish. P(Spanish given French) = {12/30} = {2/5}"],
      tip: "'Given' changes the bottom of the fraction to the size of the group you already know about." },
    { h: "At least one",
      eq: ["P(at least one) = 1 − P(none)", "P(rain) = 0.3 each day. P(rain on at least one of 2 days) = 1 − 0.7 × 0.7 = 0.51"] }
  ],
  practice: [
    { title: "Two picks with replacement", gen() {
      const R = ri(2, 7), B = ri(2, 7), T = R + B, ask = pick(['both red', 'both blue', 'one of each', 'at least one red']);
      const pr = R / T, pb = B / T;
      let num, den = T * T, how;
      if (ask === 'both red') { num = R * R; how = [`P(red, red) = {${R}/${T}} × {${R}/${T}} = {${R * R}/${den}}`]; }
      else if (ask === 'both blue') { num = B * B; how = [`P(blue, blue) = {${B}/${T}} × {${B}/${T}} = {${B * B}/${den}}`]; }
      else if (ask === 'one of each') { num = 2 * R * B; how = [`P(red, blue) = {${R}/${T}} × {${B}/${T}} = {${R * B}/${den}}`, `P(blue, red) = {${B}/${T}} × {${R}/${T}} = {${R * B}/${den}}`, `Add: {${2 * R * B}/${den}}`]; }
      else { num = den - B * B; how = [`P(no red) = P(blue, blue) = {${B * B}/${den}}`, `P(at least one red) = 1 − {${B * B}/${den}} = {${num}/${den}}`]; }
      return { type: 'frac', q: `A bag has ${R} red and ${B} blue counters. One is taken, its colour noted, and it is **put back**. Then a second is taken. Find P(**${ask}**).`, a: simp(num, den), keys: ['/'],
        svg: D.tree({ p: [fs(R, T), fs(B, T)], q: [[fs(R, T), fs(B, T)], [fs(R, T), fs(B, T)]], names: ['R', 'B'], head: '' }),
        steps: ['With replacement, the second pick has the same probabilities.', ...how, gcd(num, den) > 1 ? `Simplify: **${fr(num, den)}**` : `Answer: **${fr(num, den)}**`] };
    } },
    { title: "Two picks without replacement", gen() {
      const R = ri(2, 7), B = ri(2, 7), T = R + B, ask = pick(['both red', 'both blue', 'one of each', 'the same colour']);
      let num, den = T * (T - 1), how;
      if (ask === 'both red') { num = R * (R - 1); how = [`P(red, red) = {${R}/${T}} × {${R - 1}/${T - 1}} = {${num}/${den}}`]; }
      else if (ask === 'both blue') { num = B * (B - 1); how = [`P(blue, blue) = {${B}/${T}} × {${B - 1}/${T - 1}} = {${num}/${den}}`]; }
      else if (ask === 'one of each') { num = 2 * R * B; how = [`P(red, blue) = {${R}/${T}} × {${B}/${T - 1}} = {${R * B}/${den}}`, `P(blue, red) = {${B}/${T}} × {${R}/${T - 1}} = {${R * B}/${den}}`, `Add: {${num}/${den}}`]; }
      else { num = R * (R - 1) + B * (B - 1); how = [`P(red, red) = {${R}/${T}} × {${R - 1}/${T - 1}} = {${R * (R - 1)}/${den}}`, `P(blue, blue) = {${B}/${T}} × {${B - 1}/${T - 1}} = {${B * (B - 1)}/${den}}`, `Add: {${num}/${den}}`]; }
      return { type: 'frac', q: `A bag has ${R} red and ${B} blue sweets. Ali takes one and eats it. Then he takes another. Find P(**${ask}**).`, a: simp(num, den), keys: ['/'],
        svg: D.tree({ p: [fs(R, T), fs(B, T)], q: [[`${R - 1}/${T - 1}`, `${B}/${T - 1}`], [`${R}/${T - 1}`, `${B - 1}/${T - 1}`]], names: ['R', 'B'], head: '' }),
        hint: 'The first sweet is eaten, so for the second pick there is one fewer sweet in the bag.',
        steps: ['Without replacement: the second fractions are out of ' + (T - 1) + '.', ...how, gcd(num, den) > 1 ? `Simplify: **${fr(num, den)}**` : `Answer: **${fr(num, den)}**`] };
    } },
    { title: "Independent events", gen() {
      const [p1, q1] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [3, 10], [7, 10]]), [p2, q2] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 6], [5, 6]]);
      const ask = pick(['both', 'neither', 'at least one', 'exactly one']), A = p1 / q1, B = p2 / q2;
      const ctx = pick([['Amy passes her driving test', 'Ben passes his'], ['the bus is late', 'it rains'], ['Team A wins', 'Team B wins']]);
      let num, den = q1 * q2, how;
      if (ask === 'both') { num = p1 * p2; how = [`P(both) = {${p1}/${q1}} × {${p2}/${q2}} = {${num}/${den}}`]; }
      else if (ask === 'neither') { num = (q1 - p1) * (q2 - p2); how = [`P(not first) = {${q1 - p1}/${q1}}, P(not second) = {${q2 - p2}/${q2}}`, `P(neither) = {${q1 - p1}/${q1}} × {${q2 - p2}/${q2}} = {${num}/${den}}`]; }
      else if (ask === 'at least one') { const no = (q1 - p1) * (q2 - p2); num = den - no; how = [`P(neither) = {${q1 - p1}/${q1}} × {${q2 - p2}/${q2}} = {${no}/${den}}`, `P(at least one) = 1 − {${no}/${den}} = {${num}/${den}}`]; }
      else { num = p1 * (q2 - p2) + (q1 - p1) * p2; how = [`First only: {${p1}/${q1}} × {${q2 - p2}/${q2}} = {${p1 * (q2 - p2)}/${den}}`, `Second only: {${q1 - p1}/${q1}} × {${p2}/${q2}} = {${(q1 - p1) * p2}/${den}}`, `Add: {${num}/${den}}`]; }
      return { type: 'frac', q: `The probability that ${ctx[0]} is {${p1}/${q1}}. The probability that ${ctx[1]} is {${p2}/${q2}}. The events are independent. Find the probability that **${ask === 'exactly one' ? 'exactly one of these happens' : ask === 'both' ? 'both happen' : ask === 'neither' ? 'neither happens' : 'at least one happens'}**.`, a: simp(num, den), keys: ['/'],
        steps: ['Independent: multiply along the branches.', ...how, gcd(num, den) > 1 ? `Simplify: **${fr(num, den)}**` : `Answer: **${fr(num, den)}**`] };
    } },
    { title: "Conditional probability", gen() {
      const a = ri(3, 20), both = ri(2, 15), c = ri(3, 20), none = ri(2, 12), tot = a + both + c + none;
      const ctx = pick([['French', 'Spanish', 'students'], ['a dog', 'a cat', 'people'], ['football', 'swimming', 'children']]);
      const ask = pick([0, 1]);
      const A = a + both, Bn = c + both, num = both, den = ask ? A : Bn;
      return { type: 'frac', q: `Of ${tot} ${ctx[2]}, ${A} like ${ctx[0]}, ${Bn} like ${ctx[1]} and ${both} like both. One of them is chosen at random. **Given** they like ${ask ? ctx[0] : ctx[1]}, find the probability they also like ${ask ? ctx[1] : ctx[0]}.`, a: simp(num, den), keys: ['/'],
        svg: D.venn({ n: [String(a), String(both), String(c), String(none)], A: ctx[0].replace(/^a /, ''), B: ctx[1].replace(/^a /, ''), aria: `Venn diagram: ${a} only ${ctx[0]}, ${both} both, ${c} only ${ctx[1]}, ${none} neither` }),
        hint: `'Given they like ${ask ? ctx[0] : ctx[1]}' means only look at the ${den} who like ${ask ? ctx[0] : ctx[1]}.`,
        steps: [`We only look at those who like ${ask ? ctx[0] : ctx[1]}: there are ${den}.`, `Of those, ${both} also like ${ask ? ctx[1] : ctx[0]}.`, `P = {${num}/${den}}` + (gcd(num, den) > 1 ? ` = **${fr(num, den)}**` : ` – **${fr(num, den)}**`)] };
    } }
  ],
  cards: [
    { q: "Independent events: P(A and B) = ?", a: "P(A) × P(B)" },
    { q: "Mutually exclusive events: P(A or B) = ?", a: "P(A) + P(B)" },
    { q: "P(at least one) = ?", a: "1 − P(none)" },
    { q: "On a tree diagram, do you multiply or add along the branches?", a: "Multiply along. Add the different routes." },
    { q: "What changes 'without replacement'?", a: "The second pick has one fewer item, so the fractions change." },
    { q: "What does P(A given B) mean?", a: "The probability of A when we already know B has happened." },
    { q: "What must the branches from one point add up to?", a: "1" }
  ],
  quiz: [
    { q: "A coin is flipped twice. P(two heads) =", options: ["{1/4}", "{1/2}", "{1/3}", "{2/4}"], answer: 0, explain: "{1/2} × {1/2} = {1/4}." },
    { q: "A bag has 4 red and 6 green balls. Two are taken without replacement. P(both red) =", options: ["{2/15}", "{4/25}", "{16/100}", "{12/100}"], answer: 0, explain: "{4/10} × {3/9} = {12/90} = {2/15}." },
    { q: "P(rain) = 0.4 on each of two days (independent). P(no rain on either day) =", options: ["0.36", "0.6", "0.16", "0.64"], answer: 0, explain: "0.6 × 0.6 = 0.36." },
    { q: "P(at least one six in two rolls of a dice) =", options: ["{11/36}", "{1/36}", "{2/6}", "{25/36}"], answer: 0, explain: "1 − {5/6} × {5/6} = 1 − {25/36} = {11/36}." },
    { q: "40 students: 25 have a phone; 10 of those also have a tablet. P(tablet given phone) =", options: ["{2/5}", "{1/4}", "{10/40}", "{25/40}"], answer: 0, explain: "Only look at the 25 with a phone: {10/25} = {2/5}." },
    { type: "tf", q: "Taking a card from a pack and not putting it back makes the next pick independent.", answer: false, explain: "The second pick depends on the first, because the pack has changed." }
  ],
  exam: [
    { q: "There are 5 red and 3 yellow sweets in a bag. Sam takes a sweet at random and eats it. He then takes another. (a) Draw a tree diagram. (b) Find the probability that both sweets are the same colour.", marks: 5,
      points: ["(a) First branches {5/8} and {3/8}", "(a) Second branches {4/7}, {3/7} and {5/7}, {2/7}", "(b) {5/8} × {4/7} = {20/56}", "(b) {3/8} × {2/7} = {6/56}", "(b) {26/56} = {13/28}"],
      model: "P(both red) = {5/8} × {4/7} = {20/56}. P(both yellow) = {3/8} × {2/7} = {6/56}. Same colour = {26/56} = {13/28}." },
    { q: "The probability that Jo is late for school on any day is 0.1. Work out the probability that she is late on at least one of two days.", marks: 3,
      points: ["P(not late) = 0.9", "P(not late both days) = 0.81", "1 − 0.81 = 0.19"],
      model: "P(on time both days) = 0.9 × 0.9 = 0.81. P(late at least once) = 1 − 0.81 = 0.19." }
  ],
  words: [
    { w: "independent", syl: "in-de-pen-dent", def: "Events that don't affect each other." },
    { w: "probability", syl: "prob-a-bil-i-ty", def: "How likely something is, from 0 to 1." },
    { w: "conditional", syl: "con-di-tion-al", def: "Conditional probability is worked out when you know something has already happened." },
    { w: "replacement", syl: "re-place-ment", def: "Putting an item back before the next pick." },
    { w: "exclusive", syl: "ex-clu-sive", def: "Mutually exclusive events can't happen at the same time." }
  ]
});

})(window.SUBJECT.parts[1].sections);
