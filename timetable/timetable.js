/* The revision timetable screens. The planning rules are in plan.js; the list of topics is shared/topics.js.
   He picks topics subject by subject, the app fills in the weeks, and he can move sessions and tick them off.
   Dates, exam days, days off and sessions a day are for a parent, behind the same PIN as the guided sessions.
   Saved on the device under revise.timetable.v1. */
(function () {
  'use strict';
  const T = window.TT, app = document.getElementById('app'), KEY = 'revise.timetable.v1', PINKEY = 'revise.pin.v1', BACK = 'revise.tt.back';
  const load = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => T.key(new Date());

  const COL = { biology: '46,125,79', chemistry: '123,94,167', english: '190,58,100', englang: '214,120,40', geography: '70,125,200', german: '150,120,0', history: '140,84,50', latin: '95,105,120', maths: '30,100,190', physics: '20,140,150' };

  /* ---------- topics ---------- */
  const SUB = {};
  window.TOPICS.forEach(s => {
    const by = {}, groups = [];
    s.parts.forEach((p, i) => {
      const list = p.topics.map(([id, title, icon, size, mk]) => (by[id] = { id, title, icon, size, y9: !i || !!mk }));
      groups.push({ title: p.title, main: !i, list });
    });
    // topics from the IGCSE part that have a Make notes tab are taught in Year 9, so they are listed with Year 9
    groups.slice(1).forEach(g => { groups[0].list = groups[0].list.concat(g.list.filter(t => t.y9)); g.list = g.list.filter(t => !t.y9); });
    SUB[s.id] = Object.assign({}, s, { by, groups, order: groups.flatMap(g => g.list.map(t => t.id)) });
  });
  const IDS = window.SUBJECTS.map(s => s.id).filter(id => SUB[id]);
  const size = (s, t) => SUB[s].by[t] ? SUB[s].by[t].size : 4;

  /* ---------- saved state ---------- */
  let ST = (() => {
    const o = load(KEY), st = Object.assign({ off: [], exams: {}, picks: {}, slots: [], own: false }, o);
    st.per = Object.assign({ wk: 2, we: 3, ho: 4 }, o.per); st.mins = Object.assign({ wk: 30, we: 45, ho: 45 }, o.mins);
    if (!o.dates) st.dates = T.guess(today());
    // forget topics that are no longer in the app
    Object.keys(st.picks).forEach(s => { if (!SUB[s]) delete st.picks[s]; else st.picks[s] = st.picks[s].filter(t => SUB[s].by[t]); });
    st.slots = st.slots.filter(x => SUB[x.s]).map(x => Object.assign(x, { t: x.t.filter(t => SUB[x.s].by[t]) })).filter(x => x.t.length);
    return st;
  })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); return true; } catch (e) { return false; } };
  const nPicked = () => IDS.reduce((a, s) => a + (ST.picks[s] || []).length, 0);

  /* ---------- look and voice (shared settings) ---------- */
  const SET = Object.assign({ tint: 'cream', size: 2, spacing: 1, font: 'verdana', rate: 0.9, voice: '' }, load('revise.settings.v1'));
  const FS = [17, 19, 21, 24, 27][SET.size] || 21;
  document.body.dataset.tint = SET.tint; document.body.dataset.font = SET.font;
  const rs = document.documentElement.style;
  rs.setProperty('--fs', FS + 'px');
  if (!SET.spacing) { rs.setProperty('--lh', '1.55'); rs.setProperty('--ls', '.01em'); rs.setProperty('--ws', '.04em'); }
  const canSay = 'speechSynthesis' in window;
  if (canSay) speechSynthesis.getVoices();
  let SAYING = null;
  function hush() { if (canSay) speechSynthesis.cancel(); if (SAYING) SAYING.classList.remove('on'); SAYING = null; }
  function say(btn) {
    const same = SAYING === btn; hush();
    if (same) return;
    const all = speechSynthesis.getVoices(), v = all.find(x => x.voiceURI === SET.voice) || all.find(x => /en[-_]GB/i.test(x.lang) && x.localService) || all.find(x => /en[-_]GB/i.test(x.lang));
    const parts = btn.dataset.say.split(/(?<=[.!?])\s+/);
    SAYING = btn; btn.classList.add('on');
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p); if (v) u.voice = v; u.lang = v ? v.lang : 'en-GB'; u.rate = SET.rate;
      if (i === parts.length - 1) u.onend = () => { if (SAYING === btn) hush(); };
      speechSynthesis.speak(u);
    });
  }
  const sayBtn = t => canSay ? `<button class="say" data-act="say" data-say="${esc(t)}" aria-label="Read aloud">🔊</button>` : '';

  /* ---------- words ---------- */
  const fmt = (k, o) => T.date(k).toLocaleDateString('en-GB', o);
  const long = k => fmt(k, { weekday: 'long', day: 'numeric', month: 'long' });
  const short = k => fmt(k, { weekday: 'short', day: 'numeric', month: 'short' });
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const names = x => x.t.map(t => SUB[x.s].by[t].title).join(' and ');
  const top = (back, label, extra) => `<header class="top"><a class="btn ghost backlink" href="${back}"><span aria-hidden="true">‹</span> ${label}</a><nav class="topnav">${extra || ''}</nav></header>`;

  /* ---------- the week ---------- */
  let WEEK = '', MOVE = false, SEL = null, MSG = '';
  const HASPLAN = () => ST.slots.length > 0;
  const missed = () => ST.slots.filter(x => !x.done && x.d < today() && !(ST.exams[x.s] && ST.exams[x.s] <= today()));

  function viewWeek() {
    if (!HASPLAN()) return viewBuild();
    document.body.classList.add('tt-wide');
    const now = today(), days = ST.slots.map(x => x.d).concat(Object.values(ST.exams)).sort();
    const first = T.monday(days[0] < ST.dates.start ? days[0] : ST.dates.start), lastK = [days[days.length - 1], T.lastDay(ST)].sort()[1], last = T.monday(lastK);
    if (!WEEK) WEEK = T.monday(now);
    if (WEEK < first) WEEK = first; if (WEEK > last) WEEK = last;
    const wk = Array.from({ length: 7 }, (x, i) => T.add(WEEK, i)), weekNo = Math.round((T.date(WEEK) - T.date(first)) / 6048e5) + 1;
    const done = ST.slots.filter(x => x.done).length, late = missed(), onToday = ST.slots.filter(x => x.d === now);
    const line = now < ST.dates.start && !onToday.length ? `Revision starts on ${long(ST.dates.start)}.`
      : onToday.length ? `Today: ${onToday.map(x => `${SUB[x.s].title}, ${names(x)}`).join('. Then ')}. About ${ST.mins[T.kind(ST, now)]} minutes each.`
      : 'Nothing planned for today.';
    const cols = innerWidth / FS >= 56; // narrower than this, long words would be too small, so each day is a row
    app.innerHTML = top('../', 'All subjects', `<a class="btn ghost" href="#/dates">🔒 Dates</a>`) + `
      <div class="sec-h"><span class="sec-h-icon" aria-hidden="true">📅</span><h1>My revision timetable</h1></div>
      <div class="intro"><p>${esc(line)}<br><span class="small">${done} of ${plural(ST.slots.length, 'session')} done. Tap a topic to open its notes.</span></p>${sayBtn(line)}</div>
      ${MOVE ? `<div class="tt-bar" role="status"><span>${SEL ? 'Now tap where it should go. You can change week first.' : 'Tap the session you want to move.'}</span><button class="btn" data-act="moveOff">Finish</button></div>` : ''}
      <p class="saved" id="msg" role="status">${esc(MSG)}</p>
      <div class="tt-nav"><button class="btn" data-act="prev" aria-label="Week before" ${WEEK <= first ? 'disabled' : ''}>‹</button>
        <h2>Week ${weekNo}<small>${fmt(wk[0], { day: 'numeric', month: 'long' })} to ${fmt(wk[6], { day: 'numeric', month: 'long' })}${wk.some(k => T.kind(ST, k) === 'ho') ? ' · half term' : ''}</small></h2>
        <button class="btn" data-act="next" aria-label="Week after" ${WEEK >= last ? 'disabled' : ''}>›</button></div>
      <div class="tt-week ${cols ? 'cols' : 'rows'}${MOVE ? ' moving' : ''}">${wk.map(k => dayHTML(k, now)).join('')}</div>
      <div class="row2">${WEEK !== T.monday(now) && T.monday(now) >= first && T.monday(now) <= last ? '<button class="btn" data-act="thisWeek">Go to this week</button>' : ''}
        ${MOVE ? '' : '<button class="btn" data-act="moveOn">↔️ Move sessions</button>'}<a class="btn" href="#/build">✏️ Change topics</a></div>
      ${late.length ? `<section class="note"><h2>Still to do</h2><p class="small">No problem. Move each one to the next gap, or tick it if it's already done.</p>
        ${late.map(x => `<div class="tt-late"><p><strong>${SUB[x.s].icon} ${esc(SUB[x.s].title)}</strong>: ${esc(names(x))}<br><span class="small">${short(x.d)}</span></p><button class="btn primary" data-act="gap" data-i="${ST.slots.indexOf(x)}">Move to next gap</button><button class="btn" data-act="tick" data-i="${ST.slots.indexOf(x)}">✓ Done it</button></div>`).join('')}</section>` : ''}`;
    fitWords();
  }
  function dayHTML(k, now) {
    const on = ST.slots.filter(x => x.d === k), ex = IDS.filter(s => ST.exams[s] === k), end = T.lastDay(ST), inPlan = k >= ST.dates.start && k <= end;
    const free = inPlan ? Math.max(0, T.cap(ST, k) - on.length) : 0, off = ST.off.includes(k);
    const gap = MOVE && SEL && k >= now ? `<button class="tt-free" data-act="to" data-d="${k}">Move here</button>` : '<div class="tt-free">Free</div>';
    return `<section class="tt-day${k === now ? ' today' : ''}${k < now ? ' past' : ''}" data-day="${k}" aria-label="${long(k)}">
      <div class="tt-date">${fmt(k, { weekday: 'short' })} ${fmt(k, { day: 'numeric' })}${k === now ? '<span class="now">Today</span>' : ''}${on.length ? `<small>${ST.mins[T.kind(ST, k)]} min each</small>` : ''}</div>
      <div class="tt-slots">${ex.map(s => `<div class="tt-exam">📝 ${esc(SUB[s].title)} exam</div>`).join('')}${on.map(x => slotHTML(x, now)).join('')}${off ? '<div class="tt-free">Day off</div>' : free ? gap.repeat(MOVE && SEL && k >= now ? 1 : free) : !on.length && !ex.length ? '<div class="tt-free">–</div>' : ''}</div></section>`;
  }
  function slotHTML(x, now) {
    const i = ST.slots.indexOf(x), s = SUB[x.s], cls = `tt-slot${x.done ? ' is-done' : x.d < now ? ' missed' : ''}${SEL === x ? ' sel' : ''}`;
    const topic = t => { const o = s.by[t], inner = `<span>${esc(o.title)}</span>`;
      return MOVE ? `<button class="tt-topic" data-act="pick" data-i="${i}" ${x.done ? 'disabled' : ''}>${inner}</button>`
        : `<a class="tt-topic" href="../${x.s}/#/s/${t}/make" data-open="${x.s}/${t}">${inner}</a>`; };
    return `<div class="${cls}" style="--c:${COL[x.s] || '90,96,103'}"><div class="tt-sub"><span aria-hidden="true">${s.icon}</span> ${esc(s.title)}</div>${x.t.map(topic).join('')}
      ${MOVE ? '' : `<div class="tt-foot"><button class="tt-tick" data-act="tick" data-i="${i}" aria-pressed="${!!x.done}" aria-label="${x.done ? 'Done' : 'Tick when done'}: ${esc(s.title)}, ${esc(names(x))}">${x.done ? '✓ Done' : '○ Done?'}</button></div>`}</div>`;
  }
  /* Never break a word in half: make the words in a narrow box a little smaller instead. */
  function fitWords() {
    document.querySelectorAll('.tt-topic, .tt-sub').forEach(e => {
      let f = parseFloat(getComputedStyle(e).fontSize), n = 0;
      while (e.scrollWidth > e.clientWidth + 1 && f > 11 && n++ < 12) { f -= 1; e.style.fontSize = f + 'px'; }
    });
  }

  /* ---------- pick topics ---------- */
  const listed = id => IDS.indexOf(id);
  function check() {
    const one = T.make(ST, today(), size, false), two = one.fits ? one : T.make(ST, today(), size, true);
    return { one, two };
  }
  function totalHTML() {
    const n = nPicked();
    if (!n) return '<section class="note"><p>No topics ticked yet.</p></section>';
    const { one, two } = check(), left = one.topics;
    if (!left) return '<section class="note"><p><strong>Every topic you ticked is done.</strong></p></section>';
    const lateNames = two.late.map(s => SUB[s].title).join(', ');
    if (one.fits) return `<section class="note"><p><strong>${plural(left, 'topic')} to fit into ${plural(one.room, 'session')}.</strong> ${one.room > left ? `That leaves ${one.room - left} free for catching up.` : 'That fits exactly.'}</p><button class="btn primary wide" data-act="build">📅 ${HASPLAN() ? 'Update' : 'Make'} my timetable</button></section>`;
    if (two.fits) return `<section class="note"><p><strong>${plural(left, 'topic')}, but only ${plural(one.room, 'session')}.</strong> Some sessions can cover two short topics from the same subject. Or untick some topics.</p><button class="btn primary wide" data-act="build" data-pair="1">📅 Pair topics and ${HASPLAN() ? 'update' : 'make'} my timetable</button></section>`;
    return `<section class="note"><p><strong>Too many topics.</strong> ${lateNames ? `There isn't enough time before the exam for: ${esc(lateNames)}. ` : ''}Even with two in a session, it is ${plural(two.over, 'session')} too long. Untick about ${two.over * 2} topics${Object.keys(ST.exams).length < IDS.filter(s => (ST.picks[s] || []).length).length ? ', or ask a parent to add the exam dates, which gives more sessions' : ''}.</p></section>`;
  }
  function viewBuild() {
    document.body.classList.remove('tt-wide');
    const t = 'Choose a subject and tick the topics you need to revise. Do this for each subject. Then the app makes your timetable.';
    app.innerHTML = top(HASPLAN() ? '#/' : '../', HASPLAN() ? 'My timetable' : 'All subjects', '<a class="btn ghost" href="#/dates">🔒 Dates</a>') + `
      <div class="sec-h"><span class="sec-h-icon" aria-hidden="true">📅</span><h1>${HASPLAN() ? 'Change my topics' : 'Build my timetable'}</h1></div>
      <div class="intro"><p>${t}</p>${sayBtn(t)}</div>
      <div class="grid">${IDS.map(id => { const s = SUB[id], n = (ST.picks[id] || []).length;
        return `<a class="sec tt-pick ${n ? 'on' : ''}" style="--c:${COL[id]}" href="#/pick/${id}"><span class="sec-icon" aria-hidden="true">${s.icon}</span><span class="sec-body"><span class="sec-title">${esc(s.title)}</span><span class="lvl">${n ? '✓ ' + plural(n, 'topic') : 'No topics yet'}</span></span></a>`; }).join('')}</div>
      <div class="tt-total" id="total">${totalHTML()}</div>`;
  }
  function viewPick(id) {
    document.body.classList.remove('tt-wide');
    const s = SUB[id], on = ST.picks[id] || [], next = IDS[listed(id) + 1], t = `Tick the ${s.title} topics you need to revise.`;
    app.innerHTML = top('#/build', 'All my subjects') + `
      <div class="sec-h"><span class="sec-h-icon" aria-hidden="true">${s.icon}</span><h1>${esc(s.title)}</h1></div>
      <div class="intro"><p>${esc(t)}</p>${sayBtn(t)}</div>
      ${s.groups.filter(g => g.list.length).map((g, gi) => { const box = `<div class="chks">${g.list.map(o => `<label class="chk"><input type="checkbox" data-topic="${o.id}" ${on.includes(o.id) ? 'checked' : ''}><span>${o.icon} ${esc(o.title)}</span></label>`).join('')}</div>`, all = `<button class="linkbtn" data-act="all" data-g="${gi}">Select all</button>`;
        return g.main ? `<div data-group="${gi}"><h2 class="grp">${esc(g.title)} ${all}</h2>${box}</div>`
          : `<details class="note" data-group="${gi}" ${g.list.some(o => on.includes(o.id)) ? 'open' : ''}><summary><strong>${esc(g.title)} topics</strong> <span class="small">Only if your teacher says they are in the exam</span></summary>${all}${box}</details>`; }).join('')}
      <div class="row2 sticky"><a class="btn" href="#/build">✓ Finished</a>${next ? `<a class="btn primary" href="#/pick/${next}">Next: ${SUB[next].icon} ${esc(SUB[next].title)}</a>` : ''}</div>
      <p class="saved center" id="msg" role="status">${on.length ? plural(on.length, 'topic') + ' ticked' : ''}</p>`;
  }
  function readTicks(id) {
    const got = [...document.querySelectorAll('[data-topic]')].filter(b => b.checked).map(b => b.dataset.topic);
    ST.picks[id] = SUB[id].order.filter(t => got.includes(t));
    const ok = save();
    document.getElementById('msg').textContent = ok ? plural(got.length, 'topic') + ' ticked' : 'This could not be saved. The iPad may be out of space.';
  }
  function build(pair) {
    const r = T.make(ST, today(), size, pair);
    if (!r.fits || !r.slots) return false;
    ST.slots = r.slots; ST.moved = false; ST.pair = !!pair; WEEK = ''; MOVE = false; SEL = null;
    save(); return true;
  }

  /* ---------- for a parent: dates ---------- */
  let OPEN = false, NOTE = '';
  const pinHash = t => 'h' + [...('revise|' + t)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36); // the same as shared/engine.js
  const getPin = () => { try { return localStorage.getItem(PINKEY) || ''; } catch (e) { return ''; } };
  const pinBox = (id, label) => `<label class="lbl" for="${id}">${label}</label><input id="${id}" class="spin pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">`;
  function viewDates() {
    document.body.classList.remove('tt-wide');
    const head = top('#/', HASPLAN() ? 'My timetable' : 'Back') + '<div class="sec-h"><span class="sec-h-icon" aria-hidden="true">🔒</span><h1>Dates (for a parent)</h1></div>';
    if (!getPin()) { app.innerHTML = head + `<section class="note"><h2>Choose a parent PIN</h2><p>Only you will be able to change the dates and the number of sessions. The same 4-digit PIN is used for the guided session plans.</p>${pinBox('pin1', 'New PIN')}${pinBox('pin2', 'Type it again')}<button class="btn primary wide" data-act="setPin">Save PIN</button><p class="saved" id="msg" role="status"></p></section>`; return; }
    if (!OPEN) { app.innerHTML = head + `<section class="note"><h2>Parent PIN</h2>${pinBox('pin1', 'Enter the PIN to change the dates')}<button class="btn primary wide" data-act="unlock">Open</button><p class="saved" id="msg" role="status"></p><p class="small">Forgotten it? Reset it on the <a href="../maths/#/plan">Plan page in Maths</a>, then come back.</p></section>`; return; }
    const num = (id, v, max) => `<select id="${id}">${Array.from({ length: max + 1 }, (x, i) => `<option ${i === v ? 'selected' : ''}>${i}</option>`).join('')}</select>`;
    const min = (id, v) => `<select id="${id}">${[20, 30, 45, 60].map(i => `<option value="${i}" ${i === v ? 'selected' : ''}>${i} minutes</option>`).join('')}</select>`;
    app.innerHTML = head + `
      ${ST.own ? '' : '<div class="intro"><p>These dates are a guess, based on the late May bank holiday. Check them with the school.</p></div>'}
      <section class="note"><h2>Half term and start</h2><div class="tt-form">
        <label for="d-start">Revision starts</label><input type="date" id="d-start" value="${ST.dates.start}">
        <label for="d-hs">First day of half term</label><input type="date" id="d-hs" value="${ST.dates.hs}">
        <label for="d-he">Last weekday of half term</label><input type="date" id="d-he" value="${ST.dates.he}"></div></section>
      <section class="note"><h2>Exam dates</h2><p class="small">Leave blank until you know them. If a subject has two papers, put the last one. Its revision stops the day before.</p><div class="tt-form">
        ${IDS.map(s => `<label for="x-${s}">${SUB[s].icon} ${esc(SUB[s].title)}</label><input type="date" id="x-${s}" value="${ST.exams[s] || ''}">`).join('')}</div>
        <p class="small">Until there are exam dates, the timetable stops on the Sunday after half term.</p></section>
      <section class="note"><h2>Sessions each day</h2><div class="tt-form">
        ${[['wk', 'School nights'], ['we', 'Saturdays and Sundays'], ['ho', 'Half-term weekdays']].map(([k, l]) => `<label for="p-${k}">${l}</label><span>${num('p-' + k, ST.per[k], 6)} × ${min('m-' + k, ST.mins[k])}</span>`).join('')}</div></section>
      <section class="note"><h2>Days off</h2><div class="tt-off">${ST.off.slice().sort().map(d => `<button class="btn" data-act="offDel" data-d="${d}" aria-label="Remove ${long(d)}">${short(d)} ✕</button>`).join('') || '<p class="small">None.</p>'}</div>
        <div class="tt-form"><input type="date" id="d-off" aria-label="Day off" value="${ST.dates.start}"><button class="btn" data-act="offAdd">Add day off</button></div></section>
      <button class="btn primary wide" data-act="saveDates">Save${HASPLAN() ? ' and update the timetable' : ''}</button><p class="saved" id="msg" role="status">${esc(NOTE)}</p>
      <section class="note"><h2>Start again</h2><p class="small">Clears the timetable, the ticked topics and these dates. His progress in each subject is kept.</p><button class="btn again" data-act="clear">Clear the timetable</button></section>`;
    NOTE = '';
  }
  /* Read the form. Returns a message if something is wrong. */
  function readDates() {
    const v = id => document.getElementById(id).value, d = { start: v('d-start'), hs: v('d-hs'), he: v('d-he') };
    if (!d.start || !d.hs || !d.he) return 'Fill in all three dates at the top.';
    if (d.he < d.hs) return 'The last day of half term is before the first day.';
    if (d.start > d.he) return 'Revision has to start before half term ends.';
    if (T.date(d.he) - T.date(d.start) > 864e5 * 200) return 'Those dates are more than 6 months apart. Check the years.';
    const ex = {};
    for (const s of IDS) { const x = v('x-' + s); if (!x) continue; if (x <= d.start || T.date(x) - T.date(d.start) > 864e5 * 200) return `Check the ${SUB[s].title} exam date.`; ex[s] = x; }
    ST.dates = d; ST.exams = ex; ST.own = true;
    ['wk', 'we', 'ho'].forEach(k => { ST.per[k] = +v('p-' + k); ST.mins[k] = +v('m-' + k); });
    return '';
  }
  function refit() {
    if (!HASPLAN()) return 'Saved.';
    if (build(false)) return 'Saved. The timetable has been updated.';
    if (build(true)) return 'Saved. The timetable has been updated, with some topics paired up.';
    return 'Saved, but the topics no longer all fit, so the timetable was not changed. Untick some topics under Change topics, or add sessions.';
  }

  /* ---------- actions ---------- */
  const say2 = t => { const m = document.getElementById('msg'); if (m) m.textContent = t; };
  function draw() { hush(); const y = scrollY; viewWeek(); MSG = ''; scrollTo(0, y); }
  const WHY = { past: 'That day has gone.', off: 'That is a day off.' };
  const why = (x, d) => { const b = T.blocked(ST, x.s, d, today()); return !b ? '' : b === 'exam' ? `The ${SUB[x.s].title} exam is on ${long(ST.exams[x.s])}, so it has to go before then.` : WHY[b]; };
  const ACT = {
    say: b => say(b),
    prev() { WEEK = T.add(WEEK, -7); draw(); }, next() { WEEK = T.add(WEEK, 7); draw(); }, thisWeek() { WEEK = T.monday(today()); draw(); },
    moveOn() { MOVE = true; SEL = null; draw(); }, moveOff() { MOVE = false; SEL = null; draw(); },
    pick(b) {
      const x = ST.slots[b.dataset.i];
      if (!SEL) { SEL = x; return draw(); }
      if (SEL === x) { SEL = null; return draw(); }
      // a missed session can go into a day, but nothing can be swapped back into the past
      MSG = why(SEL, x.d) || why(x, SEL.d);
      if (!MSG) { const d = SEL.d; SEL.d = x.d; x.d = d; const i = ST.slots.indexOf(SEL), j = ST.slots.indexOf(x); ST.slots[i] = x; ST.slots[j] = SEL; done2('Swapped.'); }
      draw();
    },
    to(b) { MSG = why(SEL, b.dataset.d); if (!MSG) { SEL.d = b.dataset.d; done2('Moved.'); } draw(); },
    tick(b) { const x = ST.slots[b.dataset.i]; x.done = x.done ? 0 : Date.now(); save(); draw(); },
    gap(b) {
      const x = ST.slots[b.dataset.i], d = T.nextGap(ST, x, today());
      if (!d) MSG = 'There is no day left for it before the exam.'; else { x.d = d; save(); MSG = `${SUB[x.s].title} moved to ${long(d)}.`; WEEK = T.monday(d); }
      draw();
    },
    all(b) { const id = location.hash.split('/')[2], boxes = [...document.querySelectorAll(`[data-group="${b.dataset.g}"] [data-topic]`)], on = !boxes.every(x => x.checked); boxes.forEach(x => { x.checked = on; }); readTicks(id); },
    build(b) {
      if (HASPLAN() && ST.moved && !confirm('Make the timetable again? Sessions you moved will be put in new places. Finished ones stay.')) return;
      if (build(!!b.dataset.pair)) { MSG = 'Your timetable is ready.'; location.hash === '#/' ? draw() : location.hash = '#/'; }
    },
    setPin() {
      const a = document.getElementById('pin1').value.trim(), c = document.getElementById('pin2').value.trim();
      if (!/^\d{4}$/.test(a)) return say2('The PIN must be 4 digits.');
      if (a !== c) return say2('The two PINs are different. Try again.');
      try { localStorage.setItem(PINKEY, pinHash(a)); } catch (e) { return say2('The PIN could not be saved.'); }
      OPEN = true; viewDates();
    },
    unlock() { const i = document.getElementById('pin1'); if (pinHash(i.value.trim()) === getPin()) { OPEN = true; viewDates(); } else { say2('That PIN is not right.'); i.value = ''; i.focus(); } },
    saveDates() { const e = readDates(); if (e) return say2(e); NOTE = refit(); save(); const y = scrollY; viewDates(); scrollTo(0, y); },
    offAdd() { const d = document.getElementById('d-off').value, e = readDates(); if (e) return say2(e); if (d && !ST.off.includes(d)) ST.off.push(d); NOTE = refit(); save(); const y = scrollY; viewDates(); scrollTo(0, y); },
    offDel(b) { const e = readDates(); if (e) return say2(e); ST.off = ST.off.filter(d => d !== b.dataset.d); NOTE = refit(); save(); const y = scrollY; viewDates(); scrollTo(0, y); },
    clear() { if (confirm('Clear the timetable, the ticked topics and the dates? This cannot be undone.')) { try { localStorage.removeItem(KEY); } catch (e) { } location.hash = '#/'; location.reload(); } }
  };
  function done2(t) { SEL = null; ST.moved = true; ST.slots.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0); save(); MSG = t; }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-open]');
    // tells the subject to show a "My timetable" back button on this topic
    if (a) { try { sessionStorage.setItem(BACK, a.dataset.open); } catch (x) { } return; }
    const b = e.target.closest('[data-act]');
    if (b && ACT[b.dataset.act]) ACT[b.dataset.act](b);
  });
  document.addEventListener('change', e => { if (e.target.dataset.topic) readTicks(location.hash.split('/')[2]); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'pin1' && getPin()) ACT.unlock(); });
  function route() {
    hush();
    const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
    if (a !== 'dates') OPEN = false; // locks again as soon as you leave
    if (a) { MOVE = false; SEL = null; }
    scrollTo(0, 0);
    if (a === 'dates') return viewDates();
    if (a === 'build') return viewBuild();
    if (a === 'pick' && SUB[b]) return viewPick(b);
    viewWeek(); MSG = '';
  }
  let W = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== W) { W = innerWidth; if (/^(#\/?)?$/.test(location.hash) && HASPLAN()) draw(); } });
  // coming back from a topic, iPads can show the page as it was: draw it again so "today" is right
  addEventListener('pageshow', e => { if (e.persisted) { ST = Object.assign(ST, load(KEY)); route(); } });
  addEventListener('hashchange', route);
  route();
})();
