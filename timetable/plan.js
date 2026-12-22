/* The planning rules for the revision timetable. No screen code here: timetable.js draws it.
   Days are 'YYYY-MM-DD' strings, so they sort and compare as text.
   A state is { dates: { start, hs, he }, per: { wk, we, ho }, mins: { wk, we, ho }, off: [day], exams: { subject: day of its last exam },
                picks: { subject: [topic id] }, slots: [{ d, s: subject, t: [topic ids], done }] } */
(function () {
  'use strict';
  const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const date = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const add = (k, n) => { const d = date(k); d.setDate(d.getDate() + n); return key(d); };
  const dow = k => (date(k).getDay() + 6) % 7; // Monday = 0
  const monday = k => add(k, -dow(k));

  /* Best guess until the school confirms: half term is the week of the bank holiday on the last Monday in May,
     and revision starts two weeks before it. From mid-July the guess is for next year. */
  function guess(today) {
    const y = date(today).getFullYear() + (today.slice(5) > '07-15' ? 1 : 0);
    const hs = monday(y + '-05-31');
    return { start: add(hs, -14), hs, he: add(hs, 4) };
  }

  const kind = (st, k) => dow(k) > 4 ? 'we' : k >= st.dates.hs && k <= st.dates.he ? 'ho' : 'wk';
  const cap = (st, k) => st.off.includes(k) ? 0 : st.per[kind(st, k)];
  const picked = st => Object.keys(st.picks).filter(s => st.picks[s].length);

  /* The last day of revision: the Sunday after half term, or the day before the last exam once exam dates are in. */
  function lastDay(st) {
    const subs = picked(st), ex = subs.map(s => st.exams[s]).filter(Boolean).sort();
    const sunday = add(monday(st.dates.he), 6), before = ex.length ? add(ex[ex.length - 1], -1) : '';
    return subs.length && ex.length === subs.length ? before : before > sunday ? before : sunday;
  }
  const lastFor = (st, s, end) => st.exams[s] && st.exams[s] <= end ? add(st.exams[s], -1) : end;

  /* Put topics (in order) into n slots, one or two in each. Pairs are neighbours, and the shortest ones are paired. */
  function units(ids, n, size) {
    const m = ids.length, k = m - n;
    if (k <= 0) return ids.map(i => [i]);
    const best = Array.from({ length: m + 1 }, () => Array(k + 1).fill(Infinity)), from = Array.from({ length: m + 1 }, () => Array(k + 1).fill(0));
    best[0][0] = 0;
    for (let i = 1; i <= m; i++) for (let p = 0; p <= k; p++) {
      best[i][p] = best[i - 1][p];
      if (i > 1 && p) { const c = best[i - 2][p - 1] + Math.pow(size(ids[i - 1]) + size(ids[i - 2]), 2); if (c < best[i][p]) { best[i][p] = c; from[i][p] = 1; } }
    }
    const out = [];
    for (let i = m, p = k; i > 0;) if (from[i][p]) { out.unshift([ids[i - 2], ids[i - 1]]); i -= 2; p--; } else { out.unshift([ids[i - 1]]); i--; }
    return out;
  }

  /* Work out a timetable from today. Finished sessions stay where they are; everything else is planned again.
     Returns { slots, topics, room, need, fits, pairs, late } – slots only if it fits. late = subjects with no time before their exam. */
  function make(st, today, size, pair) {
    const keep = st.slots.filter(x => x.done), did = {};
    keep.forEach(x => x.t.forEach(t => { did[x.s + '/' + t] = 1; }));
    const from = today > st.dates.start ? today : st.dates.start, end = lastDay(st);
    const days = [];
    for (let d = from; d <= end; d = add(d, 1)) { const c = cap(st, d) - keep.filter(x => x.d === d).length; if (c > 0) days.push({ d, c }); }
    const room = days.reduce((a, x) => a + x.c, 0);
    const subs = picked(st).map(s => ({ s, ids: st.picks[s].filter(t => !did[s + '/' + t]), last: lastFor(st, s, end) })).filter(x => x.ids.length);
    subs.forEach(x => { x.n = pair ? Math.ceil(x.ids.length / 2) : x.ids.length; });
    const before = k => days.reduce((a, x) => a + (x.d <= k ? x.c : 0), 0);
    const ends = [...new Set(subs.map(x => x.last))].sort(), space = {};
    ends.forEach(k => { space[k] = before(k); });
    const ok = () => ends.every(k => subs.reduce((a, x) => a + (x.last <= k ? x.n : 0), 0) <= space[k]);
    const topics = subs.reduce((a, x) => a + x.ids.length, 0), need = subs.reduce((a, x) => a + x.n, 0);
    const res = { topics, room, need, end, fits: ok(), pairs: 0, slots: null, late: subs.filter(x => x.n > space[x.last]).map(x => x.s) };
    if (!res.fits) {
      // how many sessions too many, at the worst deadline
      res.over = Math.max(...ends.map(k => subs.reduce((a, x) => a + (x.last <= k ? x.n : 0), 0) - space[k]));
      return res;
    }
    // equal shares: give each spare session to the subject that has the fewest, while it still has pairs to split
    for (let go = true; go;) {
      go = false;
      for (const x of subs.filter(y => y.n < y.ids.length).sort((a, b) => a.n - b.n || b.ids.length - a.ids.length)) {
        x.n++;
        if (ok()) { go = true; break; }
        x.n--;
      }
    }
    subs.forEach(x => { x.u = units(x.ids, x.n, t => size(x.s, t)); res.pairs += x.u.filter(u => u.length > 1).length; x.seen = ''; });

    // fill day by day. "spare" sessions are spread out too, so there are gaps for catching up.
    const spare = { s: '', last: end, u: Array(room - subs.reduce((a, x) => a + x.n, 0)).fill(0), seen: '' }, all = subs.concat(spare), slots = keep.slice();
    days.forEach((day, di) => {
      const used = {};
      keep.filter(x => x.d === day.d).forEach(x => { used[x.s] = 1; });
      for (let i = 0; i < day.c; i++) {
        let c = all.filter(x => x.u.length && x.last >= day.d);
        if (!c.length) break;
        // an exam is close and every session left before it is needed: only subjects with that exam or an earlier one
        const left = k => days.reduce((a, x, j) => a + (j < di || x.d > k ? 0 : j === di ? x.c - i : x.c), 0);
        const tight = [...new Set(c.map(x => x.last))].sort().find(k => all.reduce((a, x) => a + (x.last <= k ? x.u.length : 0), 0) >= left(k));
        if (tight) c = c.filter(x => x.last <= tight);
        const daysLeft = x => days.filter((y, j) => j >= di && y.d <= x.last).length;
        // lean towards two-topic sessions on the longer days, and single topics on school nights
        const long = st.mins[kind(st, day.d)] > st.mins.wk;
        const score = x => x.u.length / daysLeft(x) + (x.s && x.u.some(u => (u.length > 1) === long) ? LEAN : 0);
        const fresh = c.filter(x => !used[x.s] || !x.s);
        const must = c.filter(x => used[x.s] && x.s && x.u.length > daysLeft(x) - 1 && daysLeft(x) > 1 && x.u.length >= daysLeft(x));
        const list = (fresh.length ? fresh.concat(must) : c).sort((a, b) => score(b) - score(a) || (a.seen < b.seen ? -1 : a.seen > b.seen ? 1 : 0));
        const x = list[0];
        // two topics together go in the longer sessions when there is a choice
        let j = 0;
        if (x.s) { j = Math.max(0, x.u.findIndex(u => (u.length > 1) === long)); }
        const u = x.u.splice(j, 1)[0];
        x.seen = day.d;
        if (x.s) { slots.push({ d: day.d, s: x.s, t: u, done: 0 }); used[x.s] = 1; }
      }
    });
    slots.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
    res.slots = slots;
    return res;
  }

  const LEAN = 0.2; // big enough to keep pairs off school nights when there is room, without long gaps between visits to a subject

  /* Can a session for this subject go on this day? Gives the reason if not. */
  function blocked(st, s, d, today) {
    if (d < today) return 'past';
    if (st.off.includes(d)) return 'off';
    if (st.exams[s] && d >= st.exams[s]) return 'exam';
    return '';
  }

  /* Where a missed session should go: the next free gap, else the next day with the least on it. '' = nowhere before the exam. */
  function nextGap(st, slot, today) {
    const end = lastDay(st), days = [];
    for (let d = today > st.dates.start ? today : st.dates.start; d <= end; d = add(d, 1)) {
      if (blocked(st, slot.s, d, today)) continue;
      const on = st.slots.filter(x => x !== slot && x.d === d);
      days.push({ d, over: on.length - cap(st, d), same: on.some(x => x.s === slot.s) ? 1 : 0 });
    }
    const free = days.filter(x => x.over < 0);
    const by = (free.length ? free : days).sort((a, b) => (free.length ? 0 : a.over - b.over) || a.same - b.same || (a.d < b.d ? -1 : 1));
    return by.length ? by[0].d : '';
  }

  window.TT = { key, date, add, dow, monday, guess, kind, cap, lastDay, make, blocked, nextGap, units };
})();
