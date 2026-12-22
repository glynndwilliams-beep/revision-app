/* Revision app engine – shared by every subject.
   A subject page loads its own SUBJECT data first, then this file.
   Everything is saved on the device (localStorage); nothing is sent anywhere. */
(function () {
  'use strict';

  const S = window.SUBJECT;
  const app = document.getElementById('app');
  const KEY = 'revise.' + S.id + '.v1';
  const SETKEY = 'revise.settings.v1'; // shared by all subjects on the same site

  const blankProgress = () => ({ cards: {}, quiz: {}, qres: {}, exam: {}, notes: {}, words: {}, activity: {}, days: {}, tl: {}, essay: {}, prac: {}, past: {}, make: {}, guide: { pos: 0, cur: null, log: [] } });
  let P = Object.assign(blankProgress(), load(KEY));
  let SET = Object.assign({ tint: 'cream', size: 2, spacing: 1, font: 'verdana', rate: 0.9, voice: '', part: '', mix: [] }, load(SETKEY));
  if (!Array.isArray(SET.mix)) SET.mix = [];

  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(P));
      // a small summary for the landing page
      const sum = load('revise.summary');
      let started = 0, last = 0;
      SECTIONS.forEach(s => { const t = P.activity[s.id]; if (t) { started++; last = Math.max(last, t); } });
      sum[S.id] = { started, total: SECTIONS.length, last };
      localStorage.setItem('revise.summary', JSON.stringify(sum));
    } catch (e) { /* storage full or blocked */ }
  }
  function saveSet() { try { localStorage.setItem(SETKEY, JSON.stringify(SET)); } catch (e) { } applySettings(); }

  /* ---------- settings ---------- */
  const SIZES = [17, 19, 21, 24, 27];
  const TINTS = [['cream', 'Cream'], ['blue', 'Blue'], ['green', 'Green'], ['yellow', 'Yellow'], ['pink', 'Pink'], ['white', 'White'], ['dark', 'Dark']];
  const FONTS = [['verdana', 'Verdana'], ['arial', 'Arial'], ['trebuchet', 'Trebuchet']];

  function applySettings() {
    const b = document.body;
    b.dataset.tint = SET.tint;
    b.dataset.font = SET.font;
    const r = document.documentElement.style;
    r.setProperty('--fs', SIZES[SET.size] + 'px');
    r.setProperty('--lh', SET.spacing ? '1.8' : '1.55');
    r.setProperty('--ls', SET.spacing ? '.035em' : '.01em');
    r.setProperty('--ws', SET.spacing ? '.12em' : '.04em');
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = getComputedStyle(b).getPropertyValue('--bg').trim() || '#FBF5E6';
  }

  /* ---------- content index ---------- */
  const SECTIONS = [];
  const BY = {};
  S.parts.forEach(p => p.sections.forEach((s, i) => { s.part = p.id; s.num = i + 1; SECTIONS.push(s); BY[s.id] = s; }));
  const partOf = id => S.parts.find(p => p.id === id);
  // Past papers (content/pastpapers.js): links to the official PDFs, and which questions go with each topic.
  // A topic's list is s.pastq = [[paper id, question number, marks, page], ...]
  const PPX = S.pastPapers || null, PPBY = {};
  if (PPX) {
    PPX.papers.forEach(p => { PPBY[p[0]] = p; });
    Object.keys(PPX.qs).forEach(id => { if (BY[id]) BY[id].pastq = PPX.qs[id]; });
  }

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // {3/4} = a stacked fraction (used by Maths)
  const FRAC = /\{([^{}\/]+)\/([^{}]+)\}/g;
  const POW = /\^\{([^{}]+)\}/g; // x^{2/3} = a raised power
  const VEC = /\[\[([^;\]]+);([^\]]+)\]\]/g; // [[3;−2]] = a column vector
  // «…» marks text in the subject's other language (S.lang, e.g. German): shown in its own style and read by a voice for that language
  const FL = /«([^«»]+)»/g;
  const fmt = s => esc(s).replace(FL, (m, x) => `<span class="fl" lang="${S.lang ? S.lang.code : ''}">${x}</span>`).replace(VEC, '<span class="cv"><span>$1</span><span>$2</span></span>').replace(POW, '<sup>$1</sup>').replace(FRAC, '<span class="frac"><span class="fn">$1</span><span class="fd">$2</span></span>').replace(/\*\*(.+?)\*\*/g, '<strong class="kw">$1</strong>');
  const plain = s => String(s == null ? '' : s).replace(/\*\*/g, '').replace(/(\d)(?=\{\d+\/\d+\})/g, '$1 ').replace(VEC, '($1, $2)').replace(POW, '^($1)').replace(FRAC, '$1/$2');
  const sentence = s => { s = plain(s).trim(); return /[.!?:]$/.test(s) ? s : s + '.'; };
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const now = () => Date.now();
  const DAY = 864e5;
  const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => dayKey(new Date());
  const pct = x => Math.round(x * 100) + '%';

  function touch(s) {
    if (s) P.activity[s.id] = now();
    const d = today(); P.days[d] = (P.days[d] || 0) + 1;
    save();
  }

  function ago(t) {
    if (!t) return 'Never';
    const d = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / DAY);
    if (d <= 0) return 'Today';
    if (d === 1) return 'Yesterday';
    if (d < 14) return d + ' days ago';
    return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }

  /* ---------- read aloud ---------- */
  function speechText(t) {
    t = plain(t);
    if (S.speech) t = S.speech(t); // subject-specific reading rules (e.g. Maths symbols)
    t = t.replace(/\(VII\)/g, ' 7 ').replace(/\(III\)/g, ' 3 ').replace(/\(II\)/g, ' 2 ').replace(/\(IV\)/g, ' 4 ');
    t = t.replace(/(\d*)e⁻/g, (m, n) => ' ' + (n || 'an') + ' electron' + (n && n !== '1' ? 's' : '') + ' ');
    t = t.replace(/(\S)\((aq|s|l|g)\)/g, (m, c, st) => c + ' ' + ({ aq: 'aqueous', s: 'solid', l: 'liquid', g: 'gas' })[st] + ' ');
    // spell out formulae and ions: CO₂ -> "C O 2", Mg²⁺ -> "M g 2 plus"
    const SUPD = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
    t = t.replace(/[A-Z][A-Za-z₀-₉⁰¹²³⁴-⁹⁺⁻]*[₀-₉⁰¹²³⁴-⁹⁺⁻][A-Za-z₀-₉⁰¹²³⁴-⁹⁺⁻]*/g, m =>
      m.replace(/([A-Z][a-z]?)|([₀-₉]+)|([⁰¹²³⁴-⁹]+)|(⁺)|(⁻)/g, (x, el, sub, sup, plus, minus) =>
        el ? ' ' + el.split('').join(' ') + ' ' : sub ? ' ' + [...sub].map(c => c.charCodeAt(0) - 0x2080).join('') + ' ' : sup ? ' ' + [...sup].map(c => SUPD[c]).join('') + ' ' : plus ? ' plus ' : ' minus ')
        .replace(/\s+/g, ' ').trim());
    t = t.replace(/(\d)([A-Z])/g, '$1 $2');
    t = t.replace(/\b(Cu|Pb|Fe|Zn|Mg|Na|Cl|Br|Ag|Ca|Li|Au)\b/g, m => m[0] + ' ' + m[1]);
    t = t.replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080));
    t = t.replace(/⁺/g, ' plus').replace(/⁻/g, ' minus').replace(/²/g, ' 2').replace(/³/g, ' 3');
    t = t.replace(/\s*⇌\s*/g, ' reversibly goes to ').replace(/\s*→\s*/g, ' goes to ');
    t = t.replace(/ \+ /g, ' plus ').replace(/ − /g, ' minus ').replace(/−(\d)/g, 'minus $1').replace(/ × /g, ' times ').replace(/ ÷ /g, ' divided by ');
    t = t.replace(/ΔH/g, 'delta H').replace(/\bkJ\/mol\b/g, 'kilojoules per mole').replace(/\bmol\/dm³/g, 'moles per decimetre cubed').replace(/\bg\/dm³/g, 'grams per decimetre cubed')
      .replace(/dm³/g, ' decimetres cubed').replace(/cm³/g, ' centimetres cubed').replace(/J\/g\/°C/g, 'joules per gram per degree')
      .replace(/\bA[rₙ]\b/g, 'A r').replace(/\bMr\b/g, 'M r').replace(/\bRf\b/g, 'R f').replace(/\brtp\b/g, 'room temperature and pressure');
    t = t.replace(/(\d{3,4})\s*[–-]\s*(\d{2,4})\b/g, '$1 to $2').replace(/\bc\.\s?(\d)/g, 'around $1').replace(/\bAD\b/g, 'A D');
    t = t.replace(/°C/g, ' degrees Celsius').replace(/\be\.g\./g, 'for example').replace(/\bi\.e\./g, 'that is');
    t = t.replace(/[–—]/g, ', ').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[()]/g, ', ');
    return t.replace(/\s+/g, ' ').trim();
  }

  const Speech = {
    ok: 'speechSynthesis' in window,
    voices: [], btn: null, n: 0,
    init() {
      if (!this.ok) return;
      const f = () => {
        const all = speechSynthesis.getVoices();
        this.voices = all.filter(v => /^en([-_]|$)/i.test(v.lang));
        if (S.lang) { const p = S.lang.code.slice(0, 2).toLowerCase(); this.fvoices = all.filter(v => v.lang.slice(0, 2).toLowerCase() === p); }
      };
      f();
      if ('onvoiceschanged' in speechSynthesis) speechSynthesis.onvoiceschanged = f;
    },
    pickF() { // a voice for the other language: the chosen one, else a local one in the main region (de-DE), else any
      const v = this.fvoices || [], c = S.lang.code.replace('-', '[-_]');
      return v.find(x => x.voiceURI === SET.fvoice) || v.find(x => new RegExp(c, 'i').test(x.lang) && x.localService) ||
        v.find(x => new RegExp(c, 'i').test(x.lang)) || v[0] || null;
    },
    pick() {
      const v = this.voices;
      return v.find(x => x.voiceURI === SET.voice) ||
        v.find(x => /en[-_]GB/i.test(x.lang) && x.localService) ||
        v.find(x => /en[-_]GB/i.test(x.lang)) || v[0] || null;
    },
    say(text, btn, rate) {
      if (!this.ok) return;
      const same = btn && this.btn === btn;
      this.stop();
      if (same) return; // second tap = stop
      // split into sentences, but not at decimal points like 4.2; «…» parts are read in the subject's other language
      const sent = t => (t.match(/(?:[^.!?;:]|[.!?;:](?=\S))+[.!?;:]*/g) || []).map(x => x.trim()).filter(x => /[\p{L}\p{N}]/u.test(x));
      const chunks = [];
      String(text == null ? '' : text).split(/«([^«»]+)»/).forEach((part, k) => {
        if (k % 2 && S.lang) sent(plain(part).replace(/[–—]/g, ', ').replace(/[‘’]/g, "'").replace(/[“”„]/g, '"').replace(/[()/]/g, ', ')).forEach(c => chunks.push({ c, f: true }));
        else sent(speechText(part)).forEach(c => chunks.push({ c, f: false }));
      });
      if (!chunks.length) return;
      const id = ++this.n;
      this.btn = btn || null;
      if (btn) btn.classList.add('on');
      const v = this.pick(), fv = S.lang ? this.pickF() : null;
      chunks.forEach(({ c, f }, i) => {
        const u = new SpeechSynthesisUtterance(c);
        if (f) { if (fv) { u.voice = fv; u.lang = fv.lang; } else u.lang = S.lang.code; }
        else if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
        u.rate = (rate || SET.rate) * (f ? (S.lang.rate || 0.9) : 1);
        if (i === chunks.length - 1) u.onend = () => { if (this.n === id) this.clear(); };
        u.onerror = () => { if (this.n === id) this.clear(); };
        speechSynthesis.speak(u);
      });
    },
    clear() { if (this.btn) this.btn.classList.remove('on'); this.btn = null; },
    stop() { this.n++; if (this.ok) speechSynthesis.cancel(); this.clear(); }
  };

  let SAY = [];
  let SAYBASE = 0;
  const ICON_SAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path class="w1" d="M15.5 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path class="w2" d="M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  function sayBtn(text, o) {
    o = o || {};
    if (!Speech.ok) return '';
    SAY.push({ text: text, rate: o.rate });
    return `<button type="button" class="say${o.cls ? ' ' + o.cls : ''}" data-say="${SAY.length - 1}" aria-label="Read aloud${o.label ? ': ' + esc(o.label) : ''}">${ICON_SAY}${o.label ? `<span>${esc(o.label)}</span>` : ''}</button>`;
  }

  /* ---------- progress maths ---------- */
  const cid = (s, c) => s.id + '|' + c.q;
  const qid = (s, q) => s.id + '|' + q.q;
  const wid = (s, w) => s.id + '|' + w.w;
  const BOX_DAYS = [0, 0, 1, 3, 7, 14]; // index = box (1–5)

  function examScore(s) {
    const r = P.exam[s.id]; if (!r) return null;
    let got = 0, max = 0;
    (s.exam || []).forEach((e, i) => { const x = r[i]; if (x) { got += x.got; max += x.max; } });
    return max ? { got, max } : null;
  }
  function stats(s) {
    const cards = s.cards || [];
    let known = 0, seen = 0;
    cards.forEach(c => { const r = P.cards[cid(s, c)]; if (r) { seen++; if (r.box >= 3) known++; } });
    const q = P.quiz[s.id];
    const ex = examScore(s);
    let wordsOk = 0; (s.words || []).forEach(w => { const r = P.words[wid(s, w)]; if (r && r.last) wordsOk++; });
    const tl = P.tl[s.id];
    const es = essayScore(s);
    const pr = P.prac[s.id];
    const bits = [];
    if (pr && pr.best != null) bits.push(pr.best);
    if (seen) bits.push(known / (cards.length || 1));
    if (q) bits.push(q.best);
    if (ex) bits.push(ex.got / ex.max);
    if (tl) bits.push(tl.best);
    if (es) bits.push(es.avg);
    const score = bits.length ? bits.reduce((a, b) => a + b, 0) / bits.length : null;
    return { known, seen, total: cards.length, quiz: q, exam: ex, tl, essay: es, prac: pr, notes: P.notes[s.id], last: P.activity[s.id], score, wordsOk, words: (s.words || []).length };
  }
  function essayScore(s) {
    const r = P.essay[s.id]; if (!r) return null;
    const v = Object.values(r).map(x => x.score);
    return v.length ? { avg: v.reduce((a, b) => a + b, 0) / v.length, done: v.length, total: (s.essays || []).length } : null;
  }
  function level(st) {
    if (st.score == null) return st.notes ? { k: 'start', t: 'Notes read' } : st.last ? { k: 'start', t: 'Started' } : { k: 'none', t: 'Not started' };
    if (st.score < 0.4) return { k: 'start', t: 'Started' };
    if (st.score < 0.75) return { k: 'mid', t: 'Getting there' };
    return { k: 'strong', t: 'Strong' };
  }
  function dueCount(secs) {
    const t = now(); let n = 0;
    secs.forEach(s => (s.cards || []).forEach(c => { const r = P.cards[cid(s, c)]; if (r && r.due <= t) n++; }));
    return n;
  }

  /* ---------- router ---------- */
  function route() {
    Speech.stop();
    SAY = []; SAYBASE = 0;
    const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/');
    window.scrollTo(0, 0);
    if (a !== 'plan') { GUNLOCK = false; GNEWPIN = false; } // the parent's plan page locks again as soon as you leave it
    if (G && a === 'today') return viewToday();
    if (G && a === 'plan') return viewPlan();
    if (G && a === 'test') return viewTest();
    if (a === 's' && BY[b]) return viewSection(BY[b], c || 'notes');
    if (a === 'settings') return viewSettings();
    if (a === 'parent') return viewParent();
    if (a === 'mix') return viewMix(b);
    if (a === 'papers' && PPX) return viewPapers();
    return viewHome(a === 'part' ? b : null);
  }

  function topbar(back, backLabel) {
    return `<header class="top">
      ${back ? `<a class="btn ghost backlink" href="${back}"><span aria-hidden="true">‹</span> ${esc(backLabel)}</a>` :
        `<a class="btn ghost backlink" href="../"><span aria-hidden="true">‹</span> All subjects</a>`}
      <nav class="topnav">
        <a class="btn ghost" href="#/settings" aria-label="Settings"><span aria-hidden="true">⚙️</span><span class="hide-sm">Settings</span></a>
        <a class="btn ghost" href="#/parent" aria-label="Progress"><span aria-hidden="true">📊</span><span class="hide-sm">Progress</span></a>
      </nav></header>
      ${back ? '' : `<div class="brand subject-title"><span class="logo" aria-hidden="true">${S.icon}</span><h1>${esc(S.title)}</h1></div>`}`;
  }

  /* ---------- home ---------- */
  function viewHome(part) {
    part = part || SET.part || S.parts[0].id;
    if (!partOf(part)) part = S.parts[0].id;
    if (SET.part !== part) { SET.part = part; saveSet(); }
    const p = partOf(part);
    const due = dueCount(p.sections);
    app.innerHTML = topbar() + `
      ${S.parts.length < 2 ? '' : `<div class="parts" role="tablist">${S.parts.map(x => `<a role="tab" aria-selected="${x.id === part}" class="part ${x.id === part ? 'on' : ''}" href="#/part/${x.id}">${esc(x.title)}${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</a>`).join('')}</div>`}
      ${G && G.part === part ? todayCard() : ''}
      ${p.intro ? `<div class="intro"><p>${fmt(p.intro)}</p>${sayBtn(p.intro)}</div>` : ''}
      ${p.sections.length ? `
        <div class="quick">
          ${due ? `<a class="btn primary" href="#/mix/due">🃏 ${due} flashcard${due > 1 ? 's' : ''} ready to review</a>` : ''}
          <a class="btn" href="#/mix">🔀 Mix topics together</a>
          ${G ? '<a class="btn" href="#/test">📝 Revise for a topic test</a>' : ''}
          ${PPX && PPX.part === part ? '<a class="btn" href="#/papers">🗂️ Past papers</a>' : ''}
        </div>
        ${groupsOf(p).map(g => `${g.name ? `<h2 class="grp">${esc(g.name)}</h2>` : ''}<div class="grid">${g.secs.map(secCard).join('')}</div>`).join('')}`
        : `<div class="empty"><p>${fmt(p.soon || 'Coming soon.')}</p></div>`}`;
  }
  function groupsOf(p) {
    const out = [];
    p.sections.forEach(s => { const last = out[out.length - 1]; if (last && last.name === (s.group || '')) last.secs.push(s); else out.push({ name: s.group || '', secs: [s] }); });
    return out;
  }
  function secCard(s) {
    const st = stats(s), lv = level(st);
    return `<a class="sec" href="#/s/${s.id}">
      <span class="sec-icon" aria-hidden="true">${s.icon}</span>
      <span class="sec-body">
        <span class="sec-num">${s.code ? esc(s.code) : 'Topic ' + s.num}${s.paper2 ? ' <span class="badge p2">Paper 2</span>' : ''}</span>
        <span class="sec-title">${esc(s.title)}</span>
        <span class="meter" aria-hidden="true"><span style="width:${Math.round((st.score || 0) * 100)}%"></span></span>
        <span class="lvl lvl-${lv.k}">${lv.t}</span>
      </span></a>`;
  }

  /* ---------- section ---------- */
  // [key, long label, short label, icon, content field that must exist]
  const ALLTABS = [['notes', 'Notes', 'Notes', '📖', 'notes'], ['make', 'Make notes', 'Make notes', '✏️', 'make'], ['practice', 'Practice', 'Practice', S.practiceIcon || '🧮', 'practice'], ['people', 'People', 'People', '👥', 'people'], ['timeline', 'Timeline', 'Timeline', '🗓️', 'timeline'], ['quotes', 'Quotes', 'Quotes', '💬', 'quotes'],
    ['cards', 'Flashcards', 'Cards', '🃏', 'cards'], ['quiz', 'Quiz', 'Quiz', '✅', 'quiz'], ['sources', 'Sources', 'Sources', '📜', 'sources'],
    ['exam', 'Exam Qs', 'Exam Qs', '📝', 'exam'], ['past', 'Past papers', 'Past', '🗂️', 'pastq'], ['essay', 'Essays', 'Essays', '✍️', 'essays'], ['words', 'Key words', 'Words', '🔤', 'words']];
  /* A subject (S.tabLabels) or a topic (s.tabLabels) can rename a tab: { people: ['Characters', 'Cast', '🎭'] } */
  const tabsFor = s => ALLTABS.filter(t => s[t[4]] && s[t[4]].length).map(t => {
    const o = (s.tabLabels || {})[t[0]] || (S.tabLabels || {})[t[0]];
    return o ? [t[0], o[0], o[1] || o[0], o[2] || t[3], t[4]] : t;
  });
  /* Wording a subject or topic can change: S.hints / s.hints, e.g. { people: '…', sources: '…' } */
  const H = (k, def, s) => (s && s.hints && s.hints[k]) || (S.hints && S.hints[k]) || def;
  function viewSection(s, tab) {
    const tabs = tabsFor(s), many = tabs.length > 5;
    if (!tabs.find(t => t[0] === tab)) tab = 'notes';
    // opened from the revision timetable: the back button goes back to it
    let tt = ''; try { tt = sessionStorage.getItem('revise.tt.back'); } catch (e) { }
    app.innerHTML = (tt === S.id + '/' + s.id ? topbar('../timetable/', 'My timetable') : topbar('#/part/' + s.part, 'All topics')) + `
      <div class="sec-h"><span class="sec-h-icon" aria-hidden="true">${s.icon}</span><h1>${s.code ? `<span class="code">${esc(s.code)}</span> ` : ''}${esc(s.title)}${s.paper2 ? ' <span class="badge p2">Paper 2 only</span>' : ''}${s.dates ? ` <span class="dates">${esc(s.dates)}</span>` : ''}</h1>${sayBtn(s.title)}</div>
      <nav class="tabs${many ? ' many' : ''}" role="tablist" style="--tabs:${tabs.length}">${tabs.map(([k, l, sl, i]) => `<a role="tab" aria-selected="${k === tab}" class="tab ${k === tab ? 'on' : ''}" href="#/s/${s.id}/${k}"><span class="ti" aria-hidden="true">${i}</span><span class="tl">${many ? sl : l}</span></a>`).join('')}</nav>
      <main id="pane" class="pane"></main>`;
    SAYBASE = SAY.length;
    const pane = document.getElementById('pane');
    ({ notes: paneNotes, make: paneMake, practice: panePractice, people: panePeople, timeline: paneTimeline, quotes: paneQuotes, cards: paneCards, quiz: paneQuiz, sources: paneSources, exam: paneExam, past: panePast, essay: paneEssay, words: paneWords })[tab](pane, s);
  }
  function nextTab(s, cur) {
    const tabs = tabsFor(s), i = tabs.findIndex(t => t[0] === cur), n = tabs[i + 1];
    return n ? `<div class="next"><a class="btn primary" href="#/s/${s.id}/${n[0]}">Next: ${n[1]} →</a></div>` : '';
  }

  /* ---------- notes ---------- */
  function diagram(name) { const d = S.diagrams && S.diagrams[name]; return d ? (typeof d === 'function' ? d() : d) : ''; }
  function eqText(e) { return typeof e === 'string' ? e : e.t; }
  function eqSay(e) { return typeof e === 'string' ? e : (e.say || e.t); }
  function noteSpeech(n) {
    if (n.say) return n.say;
    const bits = [n.h];
    (n.p || []).forEach(x => bits.push(x));
    [].concat(n.eq || []).forEach(x => bits.push(eqSay(x)));
    (n.list || []).forEach(x => bits.push(x));
    if (n.table) n.table.rows.forEach(r => bits.push(r.filter(Boolean).map((c, i) => (n.table.head[i] && i ? n.table.head[i] + ': ' : '') + c).join(', ')));
    (n.p2 || []).forEach(x => bits.push(x));
    if (n.tip) bits.push('Tip: ' + n.tip);
    return bits.map(sentence).join(' ');
  }
  function noteHTML(n) {
    return `<section class="note">
      <div class="note-h"><h2>${fmt(n.h)}${n.badge ? ` <span class="badge ${/paper/i.test(n.badge) ? 'p2' : 'pr'}">${esc(n.badge)}</span>` : ''}</h2>${sayBtn(noteSpeech(n))}</div>
      ${(n.p || []).map(p => `<p>${fmt(p)}</p>`).join('')}
      ${n.eq ? [].concat(n.eq).map(e => `<p class="eq">${fmt(eqText(e))}</p>`).join('') : ''}
      ${n.list ? `<ul>${n.list.map(l => `<li>${fmt(l)}</li>`).join('')}</ul>` : ''}
      ${n.table ? `<div class="tablewrap"><table><thead><tr>${n.table.head.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${n.table.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${fmt(c)}</td>` : `<th scope="row">${fmt(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${(n.p2 || []).map(p => `<p>${fmt(p)}</p>`).join('')}
      ${n.diagram ? `<figure class="diagram">${diagram(n.diagram)}${n.caption ? `<figcaption>${fmt(n.caption)}</figcaption>` : ''}</figure>` : ''}
      ${n.tip ? `<p class="tip"><span aria-hidden="true">💡</span> ${fmt(n.tip)}</p>` : ''}
    </section>`;
  }
  function paneNotes(pane, s) {
    P.notes[s.id] = now(); touch(s);
    pane.innerHTML = `<p class="hint">Read each card, or tap the speaker to listen.${s.paper2 ? ' This whole topic is only examined on <strong>Paper 2</strong>.' : ''}</p>` +
      (s.notes || []).map(noteHTML).join('') +
      nextTab(s, 'notes');
  }

  /* ---------- make notes: he makes his own page of notes on paper, one small step at a time ----------
     A topic turns this on with s.make (the parts of the page) and s.makeInfo – format in biology/content/make-ks3.js.
     Three levels of help (P.make.lv), which move by themselves:
       1 full: told how many facts to keep, then sentence starters and key words to copy
       2 some: not told how many facts, starters only if he asks
       3 own:  he picks and writes the key facts by himself, with a "stuck" button
     Two topics in a row at 80% or more moves him up; under 50% moves him down. Topics repeated at the same level don't count. */
  const LAYOUTS = {
    sum: { t: 'One-page summary', d: 'A list of key points.', svg: () => mkSvg('A page with a title, a big idea, a list of key points, a picture and a tip',
      mkL(70, 20, 130, 5) + mkL(25, 36, 175) + [56, 74, 92, 110, 128].map((y, i) => `<text x="20" y="${y + 5}" font-size="12" font-weight="700">${i + 1}</text>` + mkL(34, y, 118 - (i % 2) * 14)).join('') + '<rect x="130" y="52" width="50" height="50" rx="6" class="d-p" fill-opacity=".45"/>' + '<rect x="18" y="142" width="164" height="16" rx="5" class="d-o" fill-opacity=".6"/>') },
    qa: { t: 'Questions and answers', d: 'Cover one side to test yourself.', svg: () => mkSvg('A page split by a line, with questions on the left and answers on the right',
      mkL(70, 20, 130, 5) + mkL(25, 36, 175) + '<path d="M78 46 V160" stroke="currentColor" stroke-width="2"/>' + [60, 82, 104, 126, 148].map(y => `<text x="18" y="${y + 5}" font-size="13" font-weight="700">?</text>` + mkL(30, y, 68) + mkL(88, y - 4, 178) + mkL(88, y + 5, 150)).join('')) },
    map: { t: 'Mind map', d: 'Branches from the middle.', svg: () => mkSvg('A mind map with a circle in the middle and five branches',
      [[40, 36], [162, 36], [174, 100], [100, 148], [26, 100]].map(([x, y], i) => `<path d="M100 84 Q${(100 + x) / 2} ${(84 + y) / 2 - 8} ${x} ${y}" stroke="var(--d${i % 4 + 1})" stroke-width="4" fill="none"/><circle cx="${x}" cy="${y}" r="13" fill="var(--d${i % 4 + 1})"/>`).join('') + '<ellipse cx="100" cy="84" rx="34" ry="21" class="d-card" stroke="currentColor" stroke-width="2.5"/>' + mkL(82, 84, 118, 4)) }
  };
  function mkSvg(label, inner) { return `<svg viewBox="0 0 200 170" role="img" aria-label="${label}"><rect x="3" y="3" width="194" height="164" rx="6" class="d-card" stroke="currentColor" stroke-width="2"/>${inner}</svg>`; }
  function mkL(x1, y, x2, w) { return `<path d="M${x1} ${y} H${x2}" stroke="currentColor" stroke-width="${w || 2.5}" stroke-linecap="round" opacity=".6"/>`; }
  const MKHELP = ['', 'Full help', 'Some help', 'On his own'];
  let MKS = null; // the topic on screen

  const mkPics = s => (s.draw || []).slice(0, 2); // two pictures fit on the back of a page
  function MK() {
    const m = P.make = P.make || {};
    m.lv = m.lv || 1; m.up = m.up || 0; m.log = m.log || []; m.cur = m.cur || {}; m.done = m.done || {};
    return m;
  }
  function mkSteps(s, lv) {
    const st = [['big']];
    s.make.forEach((p, i) => { if (lv === 3) st.push(['own', i]); else st.push(['pick', i], ['write', i]); });
    return st.concat(mkPics(s).length ? [['pic']] : [], [['trap'], ['check'], ['recall'], ['done']]);
  }
  const mkFacts = p => p.keep.map(k => ({ t: k[0], why: k[1], key: true })).concat(p.skip.map(k => ({ t: k[0], why: k[1], key: false })));
  const mkWords = p => `<p class="mk-words">${p.words.map(w => `<span class="mk-word">${esc(w)}</span>`).join('')}</p>`;
  const mkLines = p => `<ul class="mk-lines">${p.keep.map(k => `<li>${fmt(k[0])}</li>`).join('')}</ul>`;
  const mkStarters = p => `<ul class="mk-lines">${p.keep.map(k => `<li>${fmt(k[2])}</li>`).join('')}</ul>`;
  const mkSayLines = p => p.keep.map(k => sentence(k[0])).join(' ');
  const mkReveal = (label, html, say) => `<div class="mk-rev"><button class="btn wide" data-act="mkReveal">${label}</button><div hidden>${html}${say ? sayBtn(say, { label: 'Listen' }) : ''}</div></div>`;
  // where on his page this part goes
  function mkWhere(lay, s, i) {
    const p = s.make[i];
    if (lay === 'qa') return `On the **left**, write this question: “${p.ask}” Write the answer on the **right**.`;
    if (lay === 'map') return `Draw a thick **branch** from the middle. Write “**${p.h}**” on it. Then add thin twigs for the facts.`;
    return `Write number **${i + 1}** and the heading “**${p.h}**”. Put the facts under it.`;
  }

  function paneMake(pane, s) {
    MKS = { s, pane };
    touch(s);
    MK().cur[s.id] ? drawMake() : mkLanding();
  }
  function mkLanding() {
    const s = MKS.s, m = MK(), d = m.done[s.id];
    SAY.length = SAYBASE;
    const tests = S.makeTests || ['Is it the **meaning** of a key word?', 'Does it say what something **does**, or **why** it happens?', 'Would it **answer a question** in a test?'];
    const skip = S.makeSkip || 'Examples and extra details can usually be left out.';
    const intro = d ? 'You have already made a page for this topic. Get it out, and use it to test yourself.' : 'You are going to make your own page of notes, on paper. This will show you what is important and what you can leave out.';
    MKS.pane.innerHTML = `<div class="intro"><p>${intro}</p>${sayBtn(intro)}</div>
      ${d ? `<section class="note"><h2>Your page</h2><p>Made: <strong>${ago(d.t)}</strong>${d.rt ? ` · Last tested: <strong>${ago(d.rt)}</strong>` : ''}</p>
        <button class="btn primary wide" data-act="mkTest">🧠 Test myself from my page</button>
        <details class="gnotes"><summary>See an example page</summary>${mkExample(s, d.lay)}</details></section>` : ''}
      <section class="note"><div class="note-h"><h2>What is worth writing down?</h2>${sayBtn('What is worth writing down? Ask three questions about each fact. ' + tests.map(plain).join(' ') + ' If the answer is yes, it is a key fact. ' + skip)}</div>
        <p>Ask three questions about each fact:</p><ol class="mk-tests">${tests.map(t => `<li>${fmt(t)}</li>`).join('')}</ol>
        <p>${skip}</p></section>
      <section class="note"><div class="note-h"><h2>Get ready</h2>${sayBtn('Get ready. You need one sheet of paper, a pen, and a coloured pen. Spelling does not matter, and you can stop at any time. The app remembers your place.')}</div>
        <ul><li>One sheet of paper, a pen and a coloured pen.</li><li>Spelling doesn't matter. These notes are just for you.</li><li>You can stop at any time. The app remembers your place.</li></ul></section>
      <h2 class="grp">${d ? 'Or make a new page' : 'Choose how your page will look'}</h2>
      <div class="mk-lays">${Object.keys(LAYOUTS).map(k => `<button class="mk-lay" data-act="mkStart" data-lay="${k}">${LAYOUTS[k].svg()}<strong>${LAYOUTS[k].t}</strong><small>${LAYOUTS[k].d}</small></button>`).join('')}</div>
      ${d ? nextTab(s, 'make') : ''}`;
  }

  function drawMake() {
    const s = MKS.s, m = MK(), cur = m.cur[s.id], steps = cur.again ? [['recall'], ['done']] : mkSteps(s, cur.lv), [k, i] = steps[cur.i], info = s.makeInfo, p = s.make[i];
    SAY.length = SAYBASE;
    if (k === 'done') return mkFinish();
    const next = (label, act) => `<p class="mk-msg" id="mkmsg" role="status"></p><button class="btn primary wide" data-act="${act || 'mkNext'}">${label}</button>`;
    const head = (t, say) => `<div class="note-h"><h2>${fmt(t)}</h2>${sayBtn(say)}</div>`;
    const read = p => p.n.map(n => noteHTML(s.notes[n])).join('');
    let body = '';
    if (k === 'big') {
      const how = { sum: `Write **${s.title}** at the top of your page and underline it. Write the big idea under it.`,
        qa: `Write **${s.title}** at the top of your page and underline it. Write the big idea under it. Then draw a line down the page: a thin side on the left for questions, a wide side on the right for answers.`,
        map: `Turn your paper sideways. Write **${s.title}** in the middle, with the big idea under it. Draw a circle around them.` }[cur.lay];
      body = `<section class="note">${head('Start your page', how + ' The big idea: finish this sentence. ' + info.big[1].replace(/…/g, 'something'))}
        <p>${fmt(how)}</p>
        <figure class="mk-fig">${LAYOUTS[cur.lay].svg()}</figure>
        <p><strong>The big idea.</strong> Finish this sentence:</p><p class="eq">${fmt(info.big[1])}</p>
        ${mkReveal('Show me the big idea', `<p class="mk-ans">${fmt(info.big[0])}</p>`, info.big[0])}</section>${next('I\'ve written it →')}`;
    } else if (k === 'pick') {
      const facts = mkFacts(p), n = p.keep.length, on = cur.picks[i] || [], chk = cur.chk[i];
      if (!cur.ord[i]) cur.ord[i] = shuffle(facts.map((f, x) => x));
      const ask = cur.lv === 1 ? `Now tap the **${n === 1 ? 'one fact' : ['', '', 'two', 'three'][n] + ' facts'}** most worth writing down.` : 'Now tap every fact that is worth writing down. **You** decide how many.';
      body = `<h2 class="grp">1. Read this</h2>${read(p)}
        <h2 class="grp">2. Choose what matters</h2>
        <div class="intro"><p>${fmt(ask)}</p>${sayBtn(ask)}</div>
        <div class="opts mk-facts">${cur.ord[i].map(x => {
          const f = facts[x], sel = on.includes(x), good = sel === f.key;
          const verdict = f.key ? (sel ? '✓ Key fact. You spotted it.' : 'This is a key fact too.') : (sel ? 'This one is extra.' : '✓ Extra. Good choice to leave it out.');
          return `<div class="optrow"><button class="opt mk-fact${chk ? (f.key ? ' mk-key' : ' mk-extra') : ''}" data-act="mkPick" data-x="${x}" aria-pressed="${sel}" ${chk ? 'disabled' : ''}>
            <span class="mk-tick" aria-hidden="true">${chk ? (f.key ? '⭐' : '–') : ''}</span><span class="otext">${fmt(f.t)}${chk ? `<span class="mk-why${good ? ' ok' : ''}"><strong>${verdict}</strong> ${fmt(f.why)}</span>` : ''}</span></button>
            ${sayBtn(chk ? sentence(f.t) + ' ' + verdict.replace('✓ ', '') + ' ' + f.why : f.t)}</div>`;
        }).join('')}</div>
        ${chk ? `<p class="mk-msg ok">You sorted ${cur.res[i]} out of ${facts.length} facts the right way.</p>${next('Next: write it down →')}` : next('Check my choices', 'mkCheck')}`;
    } else if (k === 'write') {
      const where = mkWhere(cur.lay, s, i);
      body = `<section class="note">${head('Write it on your page', where + ' ' + (cur.lv === 1 ? 'Finish these lines in your own words. ' + p.keep.map(x => x[2].replace(/…/g, 'something')).join('. ') : 'Write the key facts in your own words. Keep them short.'))}
        <p>${fmt(where)}</p>
        ${cur.lv === 1 ? `<p><strong>Finish these lines.</strong> Say each one out loud first.</p>${mkStarters(p)}` : `<p><strong>Write the ${p.keep.length === 1 ? 'key fact' : p.keep.length + ' key facts'}</strong> in your own words. Keep them short.</p>${mkReveal('Give me a start', mkStarters(p))}`}
        <p><strong>Words you can copy:</strong></p>${mkWords(p)}
        ${mkReveal('Show me the whole thing', mkLines(p), mkSayLines(p))}</section>${next('I\'ve written it →')}`;
    } else if (k === 'own') {
      const where = mkWhere(cur.lay, s, i), ask = 'Read it, then write the **two or three** most important facts in your own words. Leave the rest out.';
      body = `<h2 class="grp">1. Read this</h2>${read(p)}
        <h2 class="grp">2. Write what matters</h2>
        <section class="note">${head(p.h, ask + ' ' + where)}<p>${fmt(ask)}</p><p>${fmt(where)}</p>
        ${mkReveal('I\'m stuck. Give me a start', mkStarters(p) + '<p><strong>Words you can copy:</strong></p>' + mkWords(p))}</section>${next('I\'ve written it →')}`;
    } else if (k === 'pic') { // the topic's draw-and-label pictures (see "Draw and label"), on the back of his page
      const n = mkPics(s).length;
      body = `<h2 class="grp">Add ${n > 1 ? n + ' pictures' : 'a picture'} on the back of your page</h2><div id="mkdraw"></div>`;
    } else if (k === 'trap') {
      const how = 'Use your coloured pen. Draw a box and write “Don\'t get caught out” in it. This is a mistake lots of people make.';
      body = `<section class="note">${head('Don\'t get caught out', how + ' Finish this line: ' + info.trap[1].replace(/…/g, 'something'))}
        <p>${how}</p><p><strong>Finish this line:</strong></p><p class="eq">${fmt(info.trap[1])}</p>
        ${mkReveal('Show me the whole thing', `<p class="mk-ans">${fmt(info.trap[0])}</p>`, info.trap[0])}</section>${next('I\'ve written it →')}`;
    } else if (k === 'check') {
      const how = 'Look at your page. Is each key fact there? Your words can be different, as long as they mean the same. If one is missing, add it now.';
      body = `<div class="intro"><p>${how}</p>${sayBtn(how)}</div>
        ${s.make.map((q, j) => `<section class="note"><div class="note-h"><h2>${esc(q.h)}</h2>${sayBtn(mkSayLines(q))}</div>${mkLines(q)}
          <div class="seg mk-seg"><button data-act="mkHave" data-j="${j}" data-v="1" class="${cur.have[j] === 1 ? 'on' : ''}" aria-pressed="${cur.have[j] === 1}">✓ It was there</button><button data-act="mkHave" data-j="${j}" data-v="0" class="${cur.have[j] === 0 ? 'on' : ''}" aria-pressed="${cur.have[j] === 0}">+ I've added it</button></div></section>`).join('')}
        ${next('My page is finished →')}`;
    } else if (k === 'recall') {
      if (!cur.rq) { // five questions: one on each part, starting with any he had to add. Topics with fewer parts finish with the mistake box
        const miss = j => (cur.have[j] === 0 || (cur.star || []).includes(j)) ? 0 : 1;
        cur.rq = shuffle(s.make.map((q, j) => j)).sort((a, b) => miss(a) - miss(b)).slice(0, 5); if (cur.rq.length < 5) cur.rq.push('trap'); cur.ri = 0; cur.rr = [];
      }
      const q = mkRecallQ(s, cur.rq[cur.ri]), how = 'Cover your page, front and back, so you can\'t see it. Say your answer out loud.';
      body = `<div class="count"><span>Memory check: ${cur.ri + 1} of ${cur.rq.length}</span></div>
        <div class="intro"><p>${how}</p>${sayBtn(how)}</div>
        <div class="qcard"><p class="qq">${fmt(q.ask)}</p>${sayBtn(q.ask.replace(/…/g, 'something'))}</div>
        ${cur.rshow ? `<section class="note"><div class="note-h"><h2>Answer</h2>${sayBtn(mkSayLines(q))}</div>${mkLines(q)}</section>
          <p class="ask">Did you remember it?</p>
          <div class="row2"><button class="btn again" data-act="mkRec" data-v="0">Not yet</button><button class="btn good" data-act="mkRec" data-v="1">Yes, I knew it</button></div>`
          : '<button class="btn primary wide" data-act="mkShow">Show the answer</button>'}`;
    }
    const total = steps.length - 1;
    MKS.pane.innerHTML = `${cur.again ? '' : `<div class="count"><span>Step ${cur.i + 1} of ${total}</span><span class="from">${p ? esc(p.h) : ''}</span></div>
      <div class="progress" aria-hidden="true"><span style="width:${cur.i / total * 100}%"></span></div>`}${body}
      <p class="center">${cur.i ? '<button class="linkbtn" data-act="mkBack">Go back a step</button>' : ''}<button class="linkbtn" data-act="mkQuit">${cur.again ? 'Stop the memory check' : 'Start this page again'}</button></p>`;
    if (k === 'pic') {
      DW = { pane: document.getElementById('mkdraw'), box: cur, st: { pics: mkPics(s).map(x => [s.id, x.t]) }, where: 'Use the **back** of your page. Fill about half of it.', done: () => next('Next step →') };
      drawDw();
    }
    save();
  }
  const mkRecallQ = (s, j) => j === 'trap' ? { h: 'Don\'t get caught out', ask: 'Finish the line in your “Don\'t get caught out” box: ' + s.makeInfo.trap[1], keep: [s.makeInfo.trap] } : s.make[j];
  function mkGo(d) { const c = MK().cur[MKS.s.id]; c.i += d; Speech.stop(); touch(MKS.s); drawMake(); window.scrollTo(0, 0); }

  /* An example of the finished page, in the style he chose: the same title, big idea, key facts and mistake box he was asked to write, with
     the pictures on the back. */
  function mkExample(s, lay) {
    const info = s.makeInfo, how = 'Here is an example. Yours does not have to look the same. Is there anything you want to add to your page?';
    const facts = p => `<ul>${p.keep.map(k => `<li>${fmt(k[0])}</li>`).join('')}</ul>`;
    const top = `<h3 class="pg-t">${esc(s.title)}</h3><p class="pg-big">${fmt(info.big[0])}</p>`;
    const trap = `<div class="pg-trap"><strong>Don't get caught out</strong><br>${fmt(info.trap[0])}</div>`;
    const front = lay === 'map' ? `<div class="pg-scroll">${mkMap(s)}</div>${trap}`
      : lay === 'qa' ? `${top}<div class="pg-qa">${s.make.map(p => `<div class="pg-q">${fmt(p.ask)}</div><div class="pg-a">${facts(p)}</div>`).join('')}</div>${trap}`
      : `${top}<ol class="pg-sum">${s.make.map(p => `<li><strong class="pg-h">${esc(p.h)}</strong>${facts(p)}</li>`).join('')}</ol>${trap}`;
    const say = `${how} ${s.title}. ${sentence(info.big[0])} ${s.make.map(p => sentence(p.h) + ' ' + mkSayLines(p)).join(' ')} Don't get caught out. ${sentence(info.trap[0])}`;
    return `<section class="pg-wrap"><div class="note-h"><h2>What your page could look like</h2>${sayBtn(say)}</div>
      <p>${how}</p><p class="pg-side">Front</p><div class="pg">${front}</div>
      ${mkPics(s).length ? `<p class="pg-side">Back</p><div class="pg">${mkPics(s).map(p => `<h3 class="pg-h">${esc(p.t)}</h3><figure class="diagram">${diagram(p.d)}</figure>`).join('')}</div>` : ''}</section>`;
  }
  /* the mind map: the title in the middle, with half of the branches down each side */
  function mkMap(s) {
    const cx = document.createElement('canvas').getContext('2d'), fam = getComputedStyle(document.body).fontFamily;
    const wrap = (t, w, size, bold) => {
      cx.font = `${bold ? 700 : 400} ${size}px ${fam}`;
      const out = []; let l = '';
      plain(t).split(' ').forEach(x => { const n = l ? l + ' ' + x : x; if (l && cx.measureText(n).width > w) { out.push(l); l = x; } else l = n; });
      return out.concat(l);
    };
    const text = (lines, x, y, size, o) => lines.map((l, i) => `<text x="${x}" y="${y + i * (size + 5)}" font-size="${size}" ${o || ''}>${esc(l)}</text>`).join('');
    const W = 1000, BW = 330, F = 17, half = Math.ceil(s.make.length / 2);
    const blocks = s.make.map((p, i) => { const fs = p.keep.map(k => wrap(k[0], BW - 20, F)); return { p, i, fs, h: 44 + fs.reduce((a, f) => a + f.length * (F + 5) + 7, 0) }; });
    const cols = [blocks.slice(0, half), blocks.slice(half)], tall = c => c.reduce((a, b) => a + b.h + 24, -24), H = Math.max(340, ...cols.map(tall)) + 40;
    let lines = '', out = '';
    cols.forEach((c, side) => {
      const gap = (H - 40 - tall(c)) / (c.length + 1), x = side ? W - BW - 10 : 10; let y = 20 + gap;
      c.forEach(b => {
        const col = `var(--d${b.i % 4 + 1})`, ex = side ? x : x + BW, ey = y + 16;
        lines += `<path d="M500 ${H / 2} Q${side ? 590 : 410} ${ey} ${ex} ${ey}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
        out += `<rect x="${x}" y="${y}" width="${BW}" height="32" rx="10" class="d-card" stroke="${col}" stroke-width="3"/>` + text([b.p.h], x + 12, y + 22, 18, 'font-weight="700"');
        let fy = y + 56;
        b.fs.forEach(f => { out += `<circle cx="${x + 6}" cy="${fy - 6}" r="4" fill="${col}"/>` + text(f, x + 18, fy, F); fy += f.length * (F + 5) + 7; });
        y += b.h + 24 + gap;
      });
    });
    const t = wrap(s.title, 210, 21, true), g = wrap(s.makeInfo.big[0], 210, 16), ch = t.length * 26 + g.length * 21 + 8, cy = H / 2 - ch / 2;
    return `<svg viewBox="0 0 ${W} ${H}" class="pg-map" role="img" aria-label="An example mind map for ${esc(s.title)}">${lines}<rect x="378" y="${cy - 16}" width="244" height="${ch + 32}" rx="46" class="d-card" stroke="currentColor" stroke-width="3"/>
      ${text(t, 500, cy + 18, 21, 'font-weight="700" text-anchor="middle"')}${text(g, 500, cy + t.length * 26 + 20, 16, 'text-anchor="middle"')}${out}</svg>`;
  }
  function mkFinish() {
    const s = MKS.s, m = MK(), cur = m.cur[s.id], knew = cur.rr.filter(Boolean).length, star = cur.rq.filter((j, x) => !cur.rr[x]);
    const old = m.done[s.id] || {};
    let move = '';
    if (cur.again) m.done[s.id] = Object.assign({}, old, { rt: now(), star });
    else {
      const there = Object.values(cur.have).filter(v => v === 1).length, n = s.make.length;
      const spot = cur.lv === 3 ? null : [Object.values(cur.res).reduce((a, b) => a + b, 0), s.make.reduce((a, p) => a + p.keep.length + p.skip.length, 0)];
      const f = spot ? spot[0] / spot[1] : there / n;
      const repeat = m.log.some(e => e.id === s.id && e.lv === cur.lv);
      m.log.push({ id: s.id, t: now(), lay: cur.lay, lv: cur.lv, spot, there: [there, n], knew: [knew, cur.rq.length] });
      m.done[s.id] = { t: now(), lay: cur.lay, star };
      if (!repeat && cur.lv === m.lv) {
        if (f >= 0.8) { if (++m.up >= 2 && m.lv < 3) { m.lv++; m.up = 0; move = 'You are getting good at spotting what matters. Next time you will do a bit more by yourself.'; } }
        else { m.up = 0; if (f < 0.5 && m.lv > 1) { m.lv--; move = 'Next time you will get a bit more help with choosing.'; } }
      }
    }
    delete m.cur[s.id];
    touch(s);
    MKS.pane.innerHTML = `<div class="done"><p class="big">${cur.again ? '🧠 Memory check done!' : '🌟 You made your own notes!'}</p>
      ${cur.again ? '' : gOdin()}
      <p>You remembered <strong>${knew} out of ${cur.rq.length}</strong>${cur.dw && cur.dw.max ? ` answers, and <strong>${cur.dw.got} out of ${cur.dw.max}</strong> picture labels` : ''}.</p>
      ${star.length ? `<p>Put a ⭐ on your page next to: <strong>${star.map(j => esc(mkRecallQ(s, j).h)).join(', ')}</strong>. Look at ${star.length > 1 ? 'those' : 'that'} first next time.</p>` : ''}
      ${move ? `<p>${move}</p>` : ''}
      <p>${cur.again ? 'Test yourself again in a few days.' : 'Keep your page somewhere safe. Come back <strong>tomorrow</strong> and test yourself from it.'}</p></div>
      ${cur.again ? '' : mkExample(s, cur.lay)}
      <a class="btn primary wide" href="#/part/${s.part}">Back to topics</a>`;
  }
  // the Progress page
  function mkParentHTML() {
    if (!SECTIONS.some(s => s.make)) return '';
    const m = MK(), of = v => v ? v[0] + ' / ' + v[1] : '–';
    return `<section class="note"><h2>Making his own notes</h2>
      <p>Help level now: <strong>${MKHELP[m.lv]}</strong>. It changes by itself: two topics in a row with at least 80% moves up, and under 50% moves down.</p>
      ${m.log.length ? `<div class="tablewrap"><table class="glog mk-log"><thead><tr><th>Date</th><th>Topic</th><th>Help</th><th>Sorted</th><th>On page</th><th>Recalled</th></tr></thead><tbody>${m.log.slice(-20).reverse().map(e => `<tr><td>${ago(e.t)}</td><td>${esc(BY[e.id] ? BY[e.id].title : e.id)}</td><td>${MKHELP[e.lv]}</td><td>${of(e.spot)}</td><td>${of(e.there)}</td><td>${of(e.knew)}</td></tr>`).join('')}</tbody></table></div>
      <p class="small"><strong>Sorted</strong>: facts he sorted correctly into key and extra. <strong>On page</strong>: parts already on his page when he checked it. <strong>Recalled</strong>: questions he answered from memory. The last two are what he told the app. The page itself is on paper, so ask to see it.</p>` : '<p class="small">No pages made yet. He can start from the <strong>Make notes</strong> tab in a topic.</p>'}</section>`;
  }

  /* ---------- flashcards ---------- */
  let CS = null;
  function buildCards(secs, mode, max) {
    const t = now(); let items = [];
    secs.forEach(s => (s.cards || []).forEach(c => items.push({ s, c, id: cid(s, c) })));
    let pool = items.filter(it => { const r = P.cards[it.id]; return mode === 'all' ? true : mode === 'due' ? (r && r.due <= t) : (!r || r.due <= t); });
    const key = it => { const r = P.cards[it.id]; return r ? r.box : 1.5; }; // struggling cards first, then new ones
    pool = shuffle(pool).sort((a, b) => key(a) - key(b)).slice(0, max || 20);
    return { items: pool, i: 0, known: 0, uniq: pool.length, flipped: false, secs, mode };
  }
  function paneCards(pane, s, secs, mode) {
    secs = secs || [s];
    CS = buildCards(secs, mode);
    CS.pane = pane;
    drawCard();
  }
  function drawCard() {
    const pane = CS.pane;
    SAY.length = SAYBASE; // keep the header's speaker buttons
    if (!CS.items.length) {
      pane.innerHTML = `<div class="done"><p class="big">🎉 All caught up!</p>
        <p>You've practised these cards recently. They will come back when it's time to check you still remember them.</p>
        <button class="btn primary" data-act="cardsAll">Practise them all anyway</button></div>`;
      return;
    }
    if (CS.i >= CS.items.length) return cardSummary();
    const it = CS.items[CS.i], c = it.c;
    pane.innerHTML = `
      <div class="count"><span>Card ${CS.i + 1} of ${CS.items.length}</span>${CS.secs.length > 1 ? `<span class="from">${esc(it.s.title)}</span>` : ''}</div>
      <div class="progress" aria-hidden="true"><span style="width:${(CS.i / CS.items.length) * 100}%"></span></div>
      <div class="flash">
        <div class="face front"><div class="label">Question</div><p class="fq">${fmt(c.q)}</p>${sayBtn(c.q)}</div>
        ${CS.flipped ? `<div class="face back"><div class="label">Answer</div><p class="fa">${fmt(c.a)}</p>${sayBtn(c.a)}</div>` : ''}
      </div>
      ${CS.flipped
        ? `<p class="ask">Did you know it?</p><div class="row2"><button class="btn again" data-act="cardNo">Not yet</button><button class="btn good" data-act="cardYes">Got it ✓</button></div>`
        : `<button class="btn primary wide" data-act="cardFlip">Show answer</button>`}`;
  }
  function cardMark(ok) {
    const it = CS.items[CS.i], t = now();
    const r = P.cards[it.id] || { box: 0 };
    if (CS.gw && !it.missed) gWeakMark('c', it.s.id, it.c.q, ok); // guided sessions: a card not known first time is weak
    if (ok) {
      r.box = it.missed ? 1 : Math.min(5, Math.max(r.box || 0, 1) + 1);
      if (!it.missed) CS.known++;
    } else {
      r.box = 1; it.missed = true;
      if (!it.requeued) { it.requeued = true; CS.items.push(it); }
    }
    r.due = t + BOX_DAYS[r.box] * DAY;
    r.seen = t;
    P.cards[it.id] = r;
    CS.secs.length === 1 ? touch(CS.secs[0]) : touch(it.s);
    CS.i++; CS.flipped = false;
    drawCard();
  }
  function cardSummary() {
    const single = CS.secs.length === 1 ? CS.secs[0] : null;
    CS.pane.innerHTML = `<div class="done">
      <p class="big">${CS.known === CS.uniq ? '🌟 Brilliant!' : '👍 Well done'}</p>
      <p>You knew <strong>${CS.known} out of ${CS.uniq}</strong> straight away.</p>
      ${CS.known < CS.uniq ? `<p>Cards you didn't know yet will come back sooner, so you get more practice with them.</p>` : ''}
      ${CS.onDone ? CS.onDone(CS.known, CS.uniq) : `<div class="row2">
        <button class="btn" data-act="cardsAgain">Go again</button>
        ${single ? `<a class="btn primary" href="#/s/${single.id}/quiz">Try the quiz →</a>` : `<a class="btn primary" href="#/">Back to topics</a>`}
      </div>`}</div>`;
  }

  /* ---------- quiz ---------- */
  let QS = null;
  function buildQuiz(secs, n) {
    let items = [];
    secs.forEach(s => (s.quiz || []).forEach(q => items.push({ s, q, id: qid(s, q), k: Math.random() - ((P.qres[qid(s, q)] || {}).last === 0 ? 0.6 : 0) })));
    items.sort((a, b) => a.k - b.k);
    return items.slice(0, n);
  }
  function paneQuiz(pane, s, secs) {
    const single = s || null;
    secs = secs || [s];
    QS = { items: buildQuiz(secs, single ? 12 : 15), i: 0, score: 0, pane, single, secs, wrong: [], answered: false };
    drawQ();
  }
  const optSay = (q, o) => (q.optSay && q.optSay[o.i]) || o.o;
  const correctIndex = q => q.type === 'tf' ? (q.answer ? 0 : 1) : q.answer;
  function qSpeech(q, opts) {
    const qs = q.say || q.q;
    if (q.type === 'match') return qs + ' ' + q.pairs.map(p => p[0]).join(', ') + '. Match them with: ' + q.pairs.map(p => p[1]).join(', ') + '.';
    if (q.type === 'tf') return qs + ' True or false?';
    return sentence(qs) + ' ' + opts.map((o, k) => 'ABCD'[k] + ': ' + plain(optSay(q, o))).join('. ') + '.';
  }
  function drawQ() {
    const pane = QS.pane;
    SAY.length = SAYBASE;
    if (!QS.items.length) { pane.innerHTML = `<div class="empty"><p>No quiz questions here yet.</p></div>`; return; }
    if (QS.i >= QS.items.length) return quizSummary();
    const it = QS.items[QS.i], q = it.q;
    let body;
    if (q.type === 'match') {
      if (!QS.m) QS.m = { left: shuffle(q.pairs.map((p, i) => i)), right: shuffle(q.pairs.map((p, i) => i)), sel: null, selSide: null, done: [], miss: 0 };
      const m = QS.m;
      const col = (side, order) => order.map(i => {
        const done = m.done.includes(i), sel = m.selSide === side && m.sel === i;
        const badge = done ? `<span class="mbadge" aria-label="pair ${m.done.indexOf(i) + 1}">${m.done.indexOf(i) + 1}</span>` : '';
        return `<button class="mt ${done ? 'paired' : ''} ${sel ? 'sel' : ''}" data-act="match" data-side="${side}" data-i="${i}" ${done ? 'disabled' : ''}>${badge}${fmt(q.pairs[i][side === 'L' ? 0 : 1])}</button>`;
      }).join('');
      body = `<p class="hint">Tap one on the left, then its partner on the right.</p>
        <div class="match"><div class="mcol">${col('L', m.left)}</div><div class="mcol">${col('R', m.right)}</div></div>`;
    } else {
      if (!QS.opts) {
        const base = (q.type === 'tf' ? ['True', 'False'] : q.options).map((o, i) => ({ o, i }));
        QS.opts = q.type === 'tf' ? base : shuffle(base);
      }
      const ci = correctIndex(q);
      body = `<div class="opts">${QS.opts.map((o, k) => {
        let cls = '';
        if (QS.answered) { if (o.i === ci) cls = 'right'; else if (o.i === QS.picked) cls = 'wrong'; else cls = 'dim'; }
        return `<div class="optrow"><button class="opt ${cls}" data-act="pick" data-i="${o.i}" ${QS.answered ? 'disabled' : ''}><span class="letter">${q.type === 'tf' ? (k ? '✗' : '✓') : 'ABCD'[k]}</span><span class="otext">${fmt(o.o)}</span></button>${sayBtn(optSay(q, o))}</div>`;
      }).join('')}</div>`;
    }
    pane.innerHTML = `
      <div class="count"><span>Question ${QS.i + 1} of ${QS.items.length}</span>${QS.secs.length > 1 ? `<span class="from">${esc(it.s.title)}</span>` : ''}</div>
      <div class="progress" aria-hidden="true"><span style="width:${(QS.i / QS.items.length) * 100}%"></span></div>
      <div class="qcard"><p class="qq">${fmt(q.q)}</p>${sayBtn(qSpeech(q, QS.opts || []))}</div>
      ${body}
      <div id="fb">${QS.answered ? feedbackHTML() : ''}</div>`;
    if (QS.answered) { const fb = document.getElementById('fb'); fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  }
  function feedbackHTML() {
    const it = QS.items[QS.i], q = it.q;
    let head;
    if (q.type === 'match') head = QS.lastRight ? '✓ Perfect – all matched first time!' : `All matched – ${QS.m.miss} wrong ${QS.m.miss === 1 ? 'try' : 'tries'} on the way.`;
    else if (QS.lastRight) head = '✓ Correct!';
    else head = 'Not quite. The answer is: ' + plain(q.type === 'tf' ? (q.answer ? 'True' : 'False') : q.options[q.answer]);
    const speak = head + ' ' + (q.explain ? plain(q.explain) : '');
    return `<div class="feedback ${QS.lastRight ? 'ok' : 'no'}">
      <div class="fb-h"><p class="fb-title">${fmt(head)}</p>${sayBtn(speak)}</div>
      ${q.explain ? `<p>${fmt(q.explain)}</p>` : ''}
      <button class="btn primary wide" data-act="nextQ">${QS.i + 1 < QS.items.length ? 'Next question →' : 'See my score →'}</button></div>`;
  }
  function recordQ(ok) {
    const it = QS.items[QS.i];
    const r = P.qres[it.id] || { right: 0, wrong: 0 };
    ok ? r.right++ : r.wrong++;
    r.last = ok ? 1 : 0; r.t = now();
    P.qres[it.id] = r;
    if (QS.gw) gWeakMark('q', it.s.id, it.q.q, ok); // guided sessions remember weak questions
    if (ok) QS.score++; else QS.wrong.push(it);
    QS.lastRight = ok; QS.answered = true;
    touch(it.s);
  }
  function quizSummary() {
    const n = QS.items.length, sc = QS.score, f = n ? sc / n : 0;
    if (QS.single && !QS.rebuild) {
      const r = P.quiz[QS.single.id] || { best: 0, attempts: 0 };
      r.best = Math.max(r.best || 0, f); r.last = f; r.attempts = (r.attempts || 0) + 1; r.t = now();
      P.quiz[QS.single.id] = r; save();
    }
    const msg = f >= 0.9 ? '🌟 Outstanding!' : f >= 0.7 ? '🎉 Great work!' : f >= 0.5 ? '👍 Good effort!' : '💪 Keep going – practice makes it stick.';
    QS.pane.innerHTML = `<div class="done">
      <p class="big">${msg}</p>
      <p class="score"><strong>${sc}</strong> out of <strong>${n}</strong></p>
      ${QS.wrong.length ? `<h2 class="review-h">Worth another look</h2><div class="review">${QS.wrong.map(it => {
        const q = it.q;
        const ans = q.type === 'match' ? q.pairs.map(p => plain(p[0]) + ' → ' + plain(p[1])).join('; ') : q.type === 'tf' ? (q.answer ? 'True' : 'False') : plain(q.options[q.answer]);
        return `<div class="rv"><p class="rv-q">${fmt(q.q)}</p><p class="rv-a">Answer: <strong>${esc(ans)}</strong></p>${sayBtn(plain(q.q) + ' Answer: ' + ans)}</div>`;
      }).join('')}</div>` : ''}
      ${QS.onDone ? QS.onDone(sc, n) : `<div class="row2"><button class="btn" data-act="quizAgain">Try another quiz</button>
      ${QS.back ? `<a class="btn primary" href="${QS.back}">Back</a>` : QS.single ? (() => { const t = tabsFor(QS.single), i = t.findIndex(x => x[0] === 'quiz'), n = t[i + 1]; return n ? `<a class="btn primary" href="#/s/${QS.single.id}/${n[0]}">${n[1]} →</a>` : ''; })() : `<a class="btn primary" href="#/">Back to topics</a>`}</div>`}</div>`;
  }

  /* ---------- practice: made-up-fresh questions with a keypad (Maths) ----------
     A section's practice list holds { title, gen }. gen() returns a question:
       q       question text (**bold** and {3/4} fractions allowed)
       type    'num' (default) | 'frac' | 'ratio' | 'expr' | 'factor' | 'text' | 'list' | 'point' | 'primes' | 'choice'
       a       the answer (number; [n, d] for frac; [a, b, …] for ratio; expression string for expr/factor; list of accepted strings for text)
       show    how to write the answer (optional – worked out from a otherwise)
       steps   the worked method, one line each      hint  first nudge (default: steps[0])
       keys    extra keypad keys, e.g. ['/', 'x', '+']   unit  shown after the answer box
       tol     allowed error for 'num' (default tiny); rel: true makes it a fraction of the answer
       vars    letters used in an 'expr' (default ['x']; [] for plain numbers like 3√2 or 4π)   svg  a diagram
       form    for 'expr': function(answer) returning a nudge when the value is right but the form is not
       options for 'choice' (a = index of the right one) */
  let PR = null;
  const ROUND = 10;
  function panePractice(pane, s, secs) {
    const list = secs || [s];
    const gens = [];
    list.forEach(x => (x.practice || []).forEach(g => gens.push({ s: x, g })));
    PR = { pane, s, secs: list, gens };
    if (!s) return prStart(-1);
    touch(s);
    const hint = S.practiceHint || 'The questions are made up fresh every time, so you can practise as much as you like. Use paper for working out. Stuck? Tap Hint.';
    const prev = P.prac[s.id];
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>
      ${prev ? `<p class="prev center">Best round so far: ${pct(prev.best)} right first time</p>` : ''}
      <button class="btn primary wide" data-act="prStart" data-i="-1">🎯 Practise all of these skills (${ROUND} questions)</button>
      <h2 class="grp">Or practise one skill</h2>
      <div class="skills">${gens.map((x, i) => `<button class="btn skill" data-act="prStart" data-i="${i}">${fmt(x.g.title)}</button>`).join('')}</div>
      ${nextTab(s, 'practice')}`;
  }
  function prStart(i) {
    Object.assign(PR, { only: i, n: 0, first: 0, last: null, seen: [], byS: {} });
    prNew(); window.scrollTo(0, 0);
  }
  const qkey = q => q.q + (q.svg || '') + (q.options || []).join('|');
  function prNew() {
    const pool = PR.only >= 0 ? [PR.gens[PR.only]] : PR.gens;
    let x, q, tries = 0;
    do {
      q = null; tries++;
      x = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1 && x === PR.last && tries < 20) continue;
      try { q = x.g.gen(); } catch (e) { console.error(e); }
    } while ((!q || PR.seen.includes(qkey(q))) && tries < 40);
    for (let k = 0; !q && k < 300; k++) { try { q = x.g.gen(); } catch (e) { } } // a maker may return null to ask for a retry
    PR.last = x; PR.seen.push(qkey(q));
    if (q.type === 'choice' && !q.order) q.order = shuffle(q.options.map((o, k) => k));
    PR.cur = { s: x.s, g: x.g, q, input: '', tries: 0, state: 'ask', hint: false, msg: '' };
    drawPr();
  }
  const MINUS = '−';
  const normIn = t => String(t).replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/,(?=\d{3}(\D|$))/g, '').toLowerCase();
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  function num(t) {
    t = normIn(t);
    let m = t.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
    if (m) return +m[2] ? +m[1] / +m[2] : NaN;
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : NaN;
  }
  function showNum(x) {
    if (typeof x !== 'number') return String(x);
    x = Math.round(x * 1e9) / 1e9;
    return (x < 0 ? MINUS : '') + Math.abs(x).toLocaleString('en-GB', { maximumFractionDigits: 9 });
  }
  function showAns(q) {
    if (q.show) return q.show;
    const t = q.type || 'num';
    if (t === 'frac') return q.a[1] === 1 ? showNum(q.a[0]) : `{${showNum(q.a[0])}/${q.a[1]}}`;
    if (t === 'ratio') return q.a.join(' : ');
    if (t === 'choice') return q.options[q.a];
    if (t === 'text') return q.a[0];
    if (t === 'list') return q.a.map(showNum).join(', ');
    if (t === 'point') return '(' + q.a.map(showNum).join(', ') + ')';
    return showNum(q.a);
  }
  /* a small, safe expression reader for answers like 3n + 2 or 2x² − 5x: numbers, letters, + − × ÷ / ( ) ² ³ ^ */
  function exprEval(src, vals) {
    const s = normIn(src).replace(/×|\*/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3');
    let i = 0;
    const peek = () => s[i];
    function atom() {
      const c = peek();
      if (c === '(') { i++; const v = add(); if (s[i] !== ')') throw 0; i++; return v; }
      let m = s.slice(i).match(/^\d*\.?\d+/);
      if (m) { i += m[0].length; return +m[0]; }
      if (c === 'π') { i++; return Math.PI; }
      if (c === '√') { i++; return Math.sqrt(pow()); }
      if (/[a-z]/.test(c)) { i++; if (!(c in vals)) throw 0; return vals[c]; }
      throw 0;
    }
    function pow() { let v = atom(); while (peek() === '^') { i++; v = Math.pow(v, unary()); } return v; }
    function unary() { if (peek() === '-') { i++; return -unary(); } if (peek() === '+') { i++; return unary(); } return pow(); }
    function mul() {
      let v = unary();
      for (;;) {
        const c = peek();
        if (c === '*') { i++; v *= unary(); } else if (c === '/') { i++; v /= unary(); }
        else if (c && /[a-z0-9(.√π]/.test(c)) v *= pow(); // 3x, 2(x+1), x(x+3)
        else return v;
      }
    }
    function add() { let v = mul(); for (;;) { const c = peek(); if (c === '+') { i++; v += mul(); } else if (c === '-') { i++; v -= mul(); } else return v; } }
    const v = add();
    if (i !== s.length) throw 0;
    return v;
  }
  function sameExpr(a, b, vars) {
    const pts = [[2, 3, 5], [-1, 4, 2], [3.5, -2, 7], [7, 0.5, -3], [-4, 6, 1.5]];
    try {
      return pts.every(p => { const v = {}; vars.forEach((k, j) => v[k] = p[j % 3] + j * 0.37); const x = exprEval(a, v), y = exprEval(b, v); return isFinite(x) && Math.abs(x - y) < 1e-12 + 1e-7 * Math.abs(y); });
    } catch (e) { return false; }
  }
  const termCount = t => normIn(t).replace(/^[+-]/, '').split(/[+-]/).filter(Boolean).length;
  const PRIMES = n => { if (n < 2 || n % 1) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
  // returns 'right', 'wrong', or a gentle message string when the value is right but the form isn't
  function prCheck(q, input) {
    const t = q.type || 'num', raw = input.trim();
    if (!raw && t !== 'choice') return 'empty';
    if (t === 'num') {
      const v = num(raw); if (isNaN(v)) return 'wrong';
      const tol = q.tol == null ? 1e-9 : q.rel ? Math.abs(q.a) * q.tol : q.tol;
      return Math.abs(v - q.a) <= tol + 1e-9 ? 'right' : 'wrong';
    }
    if (t === 'frac') {
      const x = normIn(raw), [N, D] = q.a;
      let m = x.match(/^(-?\d+)\/(-?\d+)$/), n, d;
      if (m) { n = +m[1]; d = +m[2]; } else if (/^-?\d+$/.test(x)) { n = +x; d = 1; }
      else { const v = num(x); return !isNaN(v) && Math.abs(v - N / D) < 1e-9 ? 'Right value! Now write it as a fraction.' : 'wrong'; }
      if (!d || n * D !== N * d) return 'wrong';
      return gcd(n, d) === 1 ? 'right' : 'Right value! Now simplify it – divide the top and bottom by the same number.';
    }
    if (t === 'ratio') {
      const parts = normIn(raw).split(':').map(Number);
      if (parts.length !== q.a.length || parts.some(isNaN)) return 'wrong';
      const k = parts[0] / q.a[0];
      if (!q.a.every((v, j) => Math.abs(parts[j] - v * k) < 1e-9)) return 'wrong';
      return Math.abs(k - 1) < 1e-9 ? 'right' : 'Right idea! Now simplify the ratio – divide every part by the same number.';
    }
    if (t === 'expr') {
      let x = normIn(raw); if (q.prefix) x = x.replace(new RegExp('^' + normIn(q.prefix).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), '');
      if (!sameExpr(x, q.a, q.vars || ['x'])) return 'wrong';
      if (q.simplest && (/[()]/.test(x) || termCount(x) > termCount(q.a))) return 'Right value! Now simplify it fully – no brackets, and collect like terms.';
      if (q.form) { const msg = q.form(x); if (msg) return msg; } // e.g. 'must be two brackets' – returns a nudge or nothing
      return 'right';
    }
    if (t === 'factor') {
      const x = normIn(raw), m = x.match(/^(-?\d*[a-z]?)\((.+)\)$/);
      if (!sameExpr(x, q.a, q.vars || ['x'])) return 'wrong';
      if (!m) return 'Right value! Now write it with a bracket.';
      return m[1] === normIn(q.factor) ? 'right' : 'Nearly! Check you have taken out the highest common factor.';
    }
    if (t === 'text') return q.a.some(a => normIn(a) === normIn(raw)) ? 'right' : 'wrong';
    if (t === 'list') {
      const got = raw.split(/[,;]/).map(normIn).filter(Boolean).map(t => num(t)).sort((a, b) => a - b), want = q.a.slice().sort((a, b) => a - b);
      return got.length === want.length && got.every((v, j) => Math.abs(v - want[j]) <= (q.tol || 1e-9)) ? 'right' : 'wrong';
    }
    if (t === 'point') {
      const got = (raw.split(/[,;]/).map(normIn).join(' ').match(/-?\d*\.?\d+/g) || []).map(Number);
      return got.length === q.a.length && got.every((v, j) => Math.abs(v - q.a[j]) < 1e-9) ? 'right' : 'wrong';
    }
    if (t === 'primes') {
      let prod = 1, ok = true;
      normIn(raw).replace(/\*/g, '×').split('×').forEach(f => {
        const m = f.match(/^(\d+)(?:\^(\d+)|([²³⁴]))?$/);
        if (!m) { ok = false; return; }
        const p = +m[1], e = m[2] ? +m[2] : m[3] ? { '²': 2, '³': 3, '⁴': 4 }[m[3]] : 1;
        if (!PRIMES(p)) ok = false;
        prod *= Math.pow(p, e);
      });
      if (prod !== q.a) return 'wrong';
      return ok ? 'right' : 'Those multiply to the right number, but some of them are not prime. Keep splitting them up.';
    }
    return 'wrong';
  }
  function drawPr() {
    const c = PR.cur, q = c.q, pane = PR.pane;
    SAY.length = SAYBASE;
    const t = q.type || 'num';
    const RN = PR.round || ROUND;
    const head = `<div class="count"><span>Question ${PR.n + 1} of ${RN}</span>${PR.secs.length > 1 ? `<span class="from">${esc(c.s.title)}</span>` : `<span class="from">${fmt(c.g.title)}</span>`}</div>
      <div class="progress" aria-hidden="true"><span style="width:${(PR.n / RN) * 100}%"></span></div>`;
    const qsay = (q.say || plain(q.q)) + (t === 'choice' ? ' ' + q.order.map((k, j) => 'ABCD'[j] + ': ' + plain(q.options[k])).join('. ') + '.' : '');
    const card = `<div class="qcard"><p class="qq">${fmt(q.q)}</p>${sayBtn(qsay)}</div>${q.svg ? `<figure class="diagram">${q.svg}</figure>` : ''}`;
    const steps = `<div class="model"><div class="fb-h"><h3>Method</h3>${sayBtn(q.steps.map(sentence).join(' '))}</div><ol class="steps-list">${q.steps.map(x => `<li>${fmt(x)}</li>`).join('')}</ol></div>`;
    const done = c.state !== 'ask';
    let body = '';
    if (t === 'choice') {
      body = `<div class="opts">${q.order.map((k, j) => {
        const cls = !done ? (c.wrongPick === k ? 'wrong' : '') : k === q.a ? 'right' : k === c.picked ? 'wrong' : 'dim';
        return `<div class="optrow"><button class="opt ${cls}" data-act="prPick" data-i="${k}" ${done || c.wrongPick === k ? 'disabled' : ''}><span class="letter">${'ABCD'[j]}</span><span class="otext">${fmt(q.options[k])}</span></button></div>`;
      }).join('')}</div>`;
    } else {
      const keys = ['7', '8', '9', 'DEL', '4', '5', '6', 'CLR', '1', '2', '3', MINUS, '0', '.'].concat(q.keys || []);
      const keyHTML = k => k === 'DEL' ? `<button class="key sym" data-act="prDel" aria-label="Delete">⌫</button>` : k === 'CLR' ? `<button class="key sym small-key" data-act="prClear">Clear</button>`
        : `<button class="key${/[0-9.]/.test(k) ? '' : ' sym'}" data-act="prKey" data-k="${esc(k)}">${esc(k)}</button>`;
      body = `<div class="ansrow"><div class="ansbox ${done ? (c.state === 'right' ? 'ok' : 'no') : ''}" aria-live="polite" aria-label="Your answer">${esc(c.input) || '<span class="ph">Your answer</span>'}</div>${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}</div>
        ${done ? '' : `<div class="keypad">${keys.map(keyHTML).join('')}</div>`}`;
    }
    let fb = '';
    if (c.state === 'ask') {
      const h = q.hint || q.steps[0];
      fb = (c.msg ? `<div class="feedback no"><div class="fb-h"><p class="fb-title">${esc(c.msg)}</p>${sayBtn(c.msg)}</div></div>` : '') +
        (c.hint ? `<p class="tip"><span aria-hidden="true">💡</span> ${fmt(h)} ${sayBtn(h)}</p>` : '') +
        `<div class="row2">${c.hint ? '' : `<button class="btn" data-act="prHint">💡 Hint</button>`}${t === 'choice' ? '' : `<button class="btn primary" data-act="prCheck">Check ✓</button>`}</div>`;
    } else {
      const ok = c.state === 'right';
      const head2 = ok ? (c.tries ? '✓ Got it!' : '✓ Correct!') : 'Here’s how to do it.';
      fb = `<div class="feedback ${ok ? 'ok' : 'no'}"><div class="fb-h"><p class="fb-title">${head2}</p>${sayBtn(head2 + ' The answer is ' + plain(showAns(q)) + (q.unit ? ' ' + q.unit : '') + '.')}</div>
        <p>Answer: <strong>${fmt(showAns(q))}${q.unit ? ' ' + esc(q.unit) : ''}</strong></p></div>${steps}
        <button class="btn primary wide" data-act="prNext">${PR.n + 1 < RN ? 'Next question →' : 'See how I did →'}</button>`;
    }
    pane.innerHTML = head + card + body + `<div id="fb">${fb}</div>`;
    if (done || c.msg) document.getElementById('fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function prMark(res) {
    const c = PR.cur;
    if (res === 'right') {
      c.state = 'right';
      if (!c.tries) PR.first++;
      if (PR.gw && !c.tries) gWeakMark('p', c.s.id, c.g.title, true);
      PR.byS[c.s.id] = PR.byS[c.s.id] || [0, 0];
      PR.byS[c.s.id][0] += c.tries ? 0 : 1; PR.byS[c.s.id][1]++;
    } else if (res === 'wrong') {
      c.tries++;
      if (PR.gw && c.tries === 1) gWeakMark('p', c.s.id, c.g.title, false); // not right first time: a weak skill
      if (c.tries >= 2) { c.state = 'show'; PR.byS[c.s.id] = PR.byS[c.s.id] || [0, 0]; PR.byS[c.s.id][1]++; }
      else { c.msg = c.input ? `Not quite (you put ${c.input}). Have another go – here’s a hint.` : 'Not quite – have another go. Here’s a hint.'; c.hint = true; c.input = ''; }
    } else if (res !== 'empty') { c.msg = res; }
    touch(c.s);
    drawPr();
  }
  function prSummary() {
    const RN = PR.round || ROUND, sc = PR.first / RN;
    const upd = (id, f) => { const r = P.prac[id] || { best: 0, rounds: 0 }; r.best = Math.max(r.best || 0, f); r.last = f; r.rounds = (r.rounds || 0) + 1; r.t = now(); P.prac[id] = r; };
    if (PR.s) upd(PR.s.id, sc);
    else Object.entries(PR.byS).forEach(([id, [r, n]]) => { if (n >= 2) upd(id, r / n); });
    save();
    const msg = sc >= 0.9 ? '🌟 Outstanding!' : sc >= 0.7 ? '🎉 Great work!' : sc >= 0.5 ? '👍 Good effort!' : '💪 Keep going – every question makes you quicker.';
    PR.pane.innerHTML = `<div class="done"><p class="big">${msg}</p>
      <p>You got <strong>${PR.first} out of ${RN}</strong> right first time.</p>
      ${PR.onDone ? PR.onDone(PR.first, RN) : `<div class="row2"><button class="btn" data-act="prAgain">Another ${ROUND} questions</button>
      ${PR.s ? `<a class="btn primary" href="#/s/${PR.s.id}/practice">Choose a skill</a>` : `<a class="btn primary" href="#/mix">Back</a>`}</div>`}</div>`;
  }
  document.addEventListener('keydown', e => {
    if (!PR || !PR.cur || PR.cur.state !== 'ask' || !document.querySelector('.keypad') || e.metaKey || e.ctrlKey) return;
    if (e.target.matches && e.target.matches('input, select, textarea')) return;
    const c = PR.cur, extra = (c.q.keys || []).join('');
    let k = e.key === '-' ? MINUS : e.key === '*' ? '×' : e.key;
    if (e.key === 'Enter') { e.preventDefault(); return ACT.prCheck(); }
    if (e.key === 'Backspace') { e.preventDefault(); return ACT.prDel(); }
    if (k.length === 1 && (/[0-9.]/.test(k) || k === MINUS || extra.includes(k))) { e.preventDefault(); c.input += k; drawPr(); }
  });

  window.REVISE_TEST = { prCheck, showAns }; // used only when testing the question makers

  /* ---------- exam questions ---------- */
  // A question is one exam item, or a group of parts: items with part: '(a)', '(b)(i)'… and first: true on the first part,
  // which may carry a stem and a table shown once (see chemistry/content/exam-1.js). Saved marks are kept by item index.
  // If the subject sets S.examPick (e.g. 3), the tab shows that many questions at random from the topic's bank, questions
  // not yet tried first, with a button for more.
  function examGroups(s) {
    const g = [];
    (s.exam || []).forEach((e, i) => { if (e.part != null && !e.first && g.length) g[g.length - 1].push(i); else g.push([i]); });
    return g;
  }
  const EXQ = {}; // per topic, for this visit: { order, pos } – a shuffled round of question numbers
  function examShown(s, groups, want) {
    const n = want || S.examPick;
    if (!n || groups.length <= n) return groups.map((g, k) => k);
    let st = EXQ[s.id];
    if (!st || st.pos >= st.order.length) {
      const tried = k => groups[k].some(i => (P.exam[s.id] || {})[i]);
      const ks = shuffle(groups.map((g, k) => k));
      st = EXQ[s.id] = { order: ks.filter(k => !tried(k)).concat(ks.filter(tried)), pos: 0 };
    }
    const pick = st.order.slice(st.pos, st.pos + n);
    if (pick.length < n) pick.push(...shuffle(st.order.slice(0, st.pos)).filter(k => !pick.includes(k)).slice(0, n - pick.length));
    return pick;
  }
  function paneExam(pane, s) {
    touch(s);
    const groups = examGroups(s), shown = examShown(s, groups), pick = S.examPick && groups.length > S.examPick;
    const tried = groups.filter(g => g.some(i => (P.exam[s.id] || {})[i])).length;
    const hint = (pick ? `Here are ${shown.length} questions from this topic's ${groups.length}. ` : '') + 'Try each question first. Write your answer on paper, or say it out loud. Then open the mark scheme and tick the points you made.' + (pick ? ' When you have finished, tap the button at the bottom for 3 more.' : '');
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>` +
      (pick ? `<p class="pp-count" role="status">You have tried ${tried} of ${groups.length} questions</p>` : '') +
      examHTML(s, groups, shown) +
      (pick ? `<p><button class="btn primary" data-act="exMore">🔀 3 more questions</button></p>` : '') + nextTab(s, 'exam');
  }
  /* the exam question cards for the chosen groups (used by the Exam Qs tab and by guided sessions) */
  function examHTML(s, groups, shown) {
    const tbl = t => `<div class="tablewrap"><table><thead><tr>${t.head.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${fmt(c)}</td>` : `<th scope="row">${fmt(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const tblSay = t => t.rows.map(r => r.map((c, i) => (t.head[i] ? t.head[i] + ': ' : '') + c).join(', ')).join('. ');
    const card = (e, i, label, isP) => {
      const prev = (P.exam[s.id] || {})[i];
      const sp = e.say || e.q;
      return `<section class="exq${isP ? ' expart' : ''}" data-i="${i}" data-s="${esc(s.id)}">
        <div class="exq-h"><span class="marks">Question ${label} · ${e.marks} mark${e.marks > 1 ? 's' : ''}</span>${sayBtn(sp + '. ' + e.marks + ' mark' + (e.marks > 1 ? 's' : '') + '.')}</div>
        ${e.ptable ? tbl(e.ptable) : ''}
        <p class="qq">${fmt(e.q).replace(/\n/g, '<br>')}</p>
        ${e.diagram ? `<figure class="diagram">${diagram(e.diagram)}</figure>` : ''}
        ${prev ? `<p class="prev">Last time: ${prev.got} / ${prev.max}</p>` : ''}
        <button class="btn primary" data-act="exShow">Show mark scheme</button>
        <div class="exa" hidden>
          <div class="fb-h"><h3>${e.check ? 'What to include' : 'Mark scheme'}</h3>${sayBtn('Mark scheme. ' + e.points.map(sentence).join(' '))}</div>
          <p class="small">${e.check ? 'Essays are marked in levels, not point by point. Tick each idea your answer covered – a top answer covers most of them, with quotations and analysis.' : `Tick each point you made. ${e.points.length > e.marks ? `(Up to ${e.marks} marks.)` : ''}`}</p>
          <div class="chks">${e.points.map((p, k) => `<label class="chk"><input type="checkbox" data-k="${k}"><span>${fmt(p)}</span></label>`).join('')}</div>
          <div class="model"><div class="fb-h"><h3>Model answer</h3>${sayBtn(e.model)}</div><p>${fmt(e.model)}</p></div>
          <button class="btn good" data-act="exSave">Save my mark</button> <span class="saved" role="status"></span>
        </div></section>`;
    };
    return shown.map((k, n) => {
        const g = groups[k], e = s.exam[g[0]], num = n + 1;
        if (e.part == null || (g.length === 1 && !e.stem && !e.table && !e.part.trim())) return card(e, g[0], num, false);
        return `<div class="exstem"><div class="exq-h"><h3>Question ${num}</h3>${sayBtn('Question ' + num + '. ' + plain(e.stem || '') + (e.table ? ' ' + tblSay(e.table) : ''))}</div>
          ${e.stem ? `<p>${fmt(e.stem).replace(/\n/g, '<br>')}</p>` : ''}${e.table ? tbl(e.table) : ''}${e.sdiagram ? `<figure class="diagram">${diagram(e.sdiagram)}</figure>` : ''}</div>` +
          g.map(i => card(s.exam[i], i, num + s.exam[i].part, true)).join('');
      }).join('');
  }

  /* ---------- past papers ---------- */
  // The papers stay on the exam board's website: the app links to them (at the question's page) and remembers which
  // questions are done. (Browsers can't fetch Pearson's or OCR's PDFs from another site, so they can't be shown or saved in the app.)
  const ppUrl = f => f ? (/^https?:/.test(f) ? f : PPX.base + f) : '';
  const ppHref = (f, page) => `href="${esc(ppUrl(f) + (page > 1 ? '#page=' + page : ''))}" target="_blank" rel="noopener"`;
  const ppKey = e => e[0] + '|' + e[1];
  // IGCSE sciences: Paper 1 is shared with Science (Double Award) 4SD0, so its cover names both; Paper 2 is triple science only.
  const ppSci = PPX && /International GCSE (Biology|Chemistry|Physics) \(4(BI|CH|PH)1\)/.test(PPX.name);
  const ppNote = p => !ppSci ? '' : /-1[BCP]$/.test(p[0]) ? 'Triple and double award' : /-2[BCP]$/.test(p[0]) ? 'Triple science only' : '';
  function ppDoneCount(list) { return list.filter(e => P.past[ppKey(e)]).length; }
  function panePast(pane, s) {
    touch(s);
    const hint = 'These are real exam questions on this topic from past papers. Open the question paper and find the question on the page shown. Answer it on paper, then open the mark scheme and mark it. Tick the question when you have done it. You need the internet to open the papers.';
    const groups = [];
    s.pastq.forEach(e => { const g = groups[groups.length - 1]; if (g && g.id === e[0]) g.items.push(e); else groups.push({ id: e[0], items: [e] }); });
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>
      <p class="pp-count" role="status">${ppDoneCount(s.pastq)} of ${s.pastq.length} done</p>` +
      groups.map(g => {
        const p = PPBY[g.id];
        return `<section class="pp">
          <div class="pp-h"><h2>${esc(p[1])} · ${esc(p[2])}${ppNote(p) ? ` <small class="pp-note">${esc(ppNote(p))}</small>` : ''}</h2>${sayBtn(p[1] + ', ' + p[2] + '. ' + (ppNote(p) ? ppNote(p) + '. ' : '') +g.items.map(e => 'Question ' + e[1] + ', page ' + e[3]).join('. '))}</div>
          <ul class="pp-qs">${g.items.map(e => `<li><label class="chk"><input type="checkbox" data-pp="${esc(ppKey(e))}"${P.past[ppKey(e)] ? ' checked' : ''}><span><strong>Question ${esc(e[1])}</strong>${e[2] ? ` · ${e[2]} marks` : ''} · page ${e[3]}</span></label>
            <a class="btn small" ${ppHref(p[3], e[3])}>Open ↗</a></li>`).join('')}</ul>
          <div class="pp-links"><a class="btn" ${ppHref(p[3], 1)}>📄 Question paper</a>${p[4] ? `<a class="btn" ${ppHref(p[4], 1)}>✅ Mark scheme</a>` : ''}</div>
        </section>`;
      }).join('') +
      `<p class="small">Papers © ${esc(PPX.name.split(' ')[0] === 'OCR' ? 'OCR' : 'Pearson Education')}. They open on the exam board's own website. <a href="#/papers">See every past paper</a></p>` + nextTab(s, 'past');
  }
  function viewPapers() {
    const hint = 'Every past paper and mark scheme the exam board has made free to download, newest first. The ticks show how many questions from each paper you have done in the topic Past papers tabs.';
    const series = [];
    PPX.papers.forEach(p => { const g = series[series.length - 1]; if (g && g.name === p[1]) g.papers.push(p); else series.push({ name: p[1], papers: [p] }); });
    const tagged = {};
    Object.values(PPX.qs).forEach(list => list.forEach(e => { (tagged[e[0]] = tagged[e[0]] || {})[e[1]] = e; }));
    app.innerHTML = topbar('#/part/' + PPX.part, 'All topics') + `
      <div class="sec-h"><span class="sec-h-icon" aria-hidden="true">🗂️</span><h1>Past papers</h1>${sayBtn('Past papers')}</div>
      <main class="pane"><div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>
      <p class="small">${esc(PPX.name)}</p>
      ${ppSci ? `<p class="small">This is the triple science course: you sit both papers. Paper 1 is also sat by Double Award students, so its front page says "Science (Double Award)" as well. Paper 2 is for triple science only.</p>` : ''}
      ${series.map(g => `<section class="pp"><div class="pp-h"><h2>${esc(g.name)}</h2></div>
        ${g.papers.map(p => {
          const qs = Object.values(tagged[p[0]] || {});
          return `<div class="pp-row"><span class="pp-name">${esc(p[2])}${ppNote(p) ? ` <small>${esc(ppNote(p))}</small>` : ''}${qs.length ? ` <small>${ppDoneCount(qs)} of ${qs.length} questions done</small>` : ''}</span>
            <span class="pp-links"><a class="btn" ${ppHref(p[3], 1)}>📄 Questions</a>${p[4] ? `<a class="btn" ${ppHref(p[4], 1)}>✅ Mark scheme</a>` : ''}</span></div>`;
        }).join('')}</section>`).join('')}
      <p class="small">The June papers from 2019 onwards are also split up by topic: open a topic and choose the Past papers tab. Papers from the last 12 months are only given to teachers, so they are not here yet. <a href="${esc(PPX.source)}" target="_blank" rel="noopener">Exam board website ↗</a></p>
      </main>`;
  }

  /* ---------- key people ---------- */
  function panePeople(pane, s) {
    touch(s);
    pane.innerHTML = `<p class="hint">${esc(H('people', 'The key people for this topic. Tap the speaker to hear about each one.', s))}</p>
      <div class="people">${s.people.map(p => {
        const sp = `${p.name}. ${p.dates ? p.dates + '. ' : ''}${sentence(p.role)} ${plain(p.why)}`;
        return `<section class="person"><div class="person-h"><span class="pic" aria-hidden="true">${p.icon || '👤'}</span>
          <div class="pname"><h2>${esc(p.name)}</h2>${p.dates ? `<p class="small">${esc(p.dates)}</p>` : ''}</div>${sayBtn(sp)}</div>
          <p class="role">${fmt(p.role)}</p><p>${fmt(p.why)}</p></section>`;
      }).join('')}</div>
      ${s.people.length > 1 ? `<button class="btn primary wide" data-act="peopleQuiz">🎯 ${esc(H('peopleBtn', 'Test me on these people', s))}</button>` : ''}
      ${nextTab(s, 'people')}`;
  }
  function peopleQuiz(pane, s) {
    const all = [...new Set(SECTIONS.flatMap(x => (x.people || []).map(p => p.name)))];
    const items = shuffle(s.people).map(p => {
      const same = shuffle(s.people.filter(x => x.name !== p.name).map(x => x.name));
      const others = shuffle(all.filter(n => n !== p.name && !same.includes(n)));
      return { s, id: s.id + '|who|' + p.name, q: { q: H('peopleQ', 'Who is this?', s) + ' ' + plain(p.role), options: [p.name, ...same.concat(others).slice(0, 3)], answer: 0, explain: p.name + ' – ' + plain(p.why) } };
    });
    QS = { items, i: 0, score: 0, pane, single: s, secs: [s], wrong: [], answered: false, rebuild: () => peopleQuiz(pane, s), back: '#/s/' + s.id + '/people' };
    drawQ();
  }

  /* ---------- key quotations ----------
     quotes: [{ t: 'the quotation', who: 'who says it', where: 'Act 1 Scene 5', note: 'what it shows', gap: 'a word from t to test' }] */
  function paneQuotes(pane, s) {
    touch(s);
    const hint = H('quotes', 'Learn a few short quotations really well – short ones are easiest to remember and to use in an essay. Read each one aloud, then test yourself.', s);
    pane.innerHTML = `<div class="intro"><p>${esc(hint)}</p>${sayBtn(hint)}</div>
      <button class="btn primary wide" data-act="quotesQuiz">🎯 Test me on these quotations</button>
      <div class="quotes">${s.quotes.map(x => {
        const r = P.qres[s.id + '|qt|' + x.t];
        return `<section class="quote"><div class="fb-h"><blockquote class="qt">“${fmt(x.t)}”</blockquote>${sayBtn(plain(x.t) + '. ' + (x.who ? plain(x.who) + '. ' : '') + plain(x.note || ''))}</div>
        ${x.who || x.where ? `<p class="qt-who">${x.who ? `<strong>${esc(x.who)}</strong>` : ''}${x.who && x.where ? ' · ' : ''}${x.where ? esc(x.where) : ''}</p>` : ''}
        ${x.note ? `<p>${fmt(x.note)}</p>` : ''}${r ? `<p class="wst ${r.last ? 'ok' : ''}">${r.last ? '✓ Remembered last time' : 'Keep practising this one'}</p>` : ''}</section>`;
      }).join('')}</div>
      ${nextTab(s, 'quotes')}`;
  }
  function quotesQuiz(pane, s) {
    const same = SECTIONS.filter(x => x.group === s.group); // wrong answers come from the same text first, then anywhere
    const pool = f => { const a = [...new Set(same.flatMap(f))], b = [...new Set(SECTIONS.flatMap(f))]; return a.length >= 4 ? a : b; };
    const allGaps = pool(x => (x.quotes || []).map(q => q.gap).filter(Boolean));
    const allWho = pool(x => (x.quotes || []).map(q => q.who).filter(Boolean));
    const mine = s.quotes, myWho = [...new Set(mine.map(q => q.who).filter(Boolean))];
    const items = [];
    mine.forEach(x => {
      const exp = `“${x.t}”${x.who ? ' – ' + x.who : ''}${x.where ? ' (' + x.where + ')' : ''}. ${x.note || ''}`;
      if (x.gap && x.t.includes(x.gap)) {
        const near = shuffle(mine.map(q => q.gap).filter(g => g && g !== x.gap)), far = shuffle(allGaps.filter(g => g !== x.gap && !near.includes(g)));
        items.push({ s, id: s.id + '|qt|' + x.t, q: { q: 'Fill the gap: “' + x.t.replace(x.gap, '_____') + '”', options: [x.gap, ...near.concat(far).slice(0, 3)], answer: 0, explain: exp } });
      }
      if (x.who && myWho.length > 1) {
        const near = shuffle(myWho.filter(w => w !== x.who)), far = shuffle(allWho.filter(w => w !== x.who && !near.includes(w)));
        items.push({ s, id: s.id + '|qw|' + x.t, q: { q: 'Who says this? “' + x.t + '”', options: [x.who, ...near.concat(far).slice(0, 3)], answer: 0, explain: exp } });
      }
    });
    QS = { items: shuffle(items).slice(0, 12), i: 0, score: 0, pane, single: s, secs: [s], wrong: [], answered: false, rebuild: () => quotesQuiz(pane, s), back: '#/s/' + s.id + '/quotes' };
    drawQ();
  }

  /* ---------- timeline ---------- */
  const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  function dateKey(d) {
    d = String(d);
    const y = d.match(/(\d{3,4})/); if (!y) return 0;
    let k = +y[1];
    const lower = d.toLowerCase(), mi = MONTHS.findIndex(m => lower.includes(m));
    if (mi >= 0) { k += (mi + 1) / 13; const day = d.match(/^(\d{1,2})\s/); if (day) k += (+day[1]) / 500; }
    return k;
  }
  function tlEvents(secs) {
    const all = [];
    secs.forEach(x => (x.timeline || []).forEach(e => all.push({ d: e.d, e: e.e, s: x, k: S.storyOrder ? all.length : dateKey(e.d), i: all.length })));
    return all.sort((a, b) => a.k - b.k || a.i - b.i);
  }
  let TL = null;
  function paneTimeline(pane, s, secs) {
    const list = secs || [s];
    if (s) touch(s);
    const ev = tlEvents(list);
    const hint = H('timeline', 'Read the timeline from top to bottom, earliest first. Then test yourself by putting events in order.', s);
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>
      <button class="btn primary wide" data-act="tlGame">🎯 Put events in order</button>
      ${s && P.tl[s.id] ? `<p class="prev center">Best score so far: ${pct(P.tl[s.id].best)}</p>` : ''}
      <ol class="timeline">${ev.map(x => `<li><span class="tl-d">${esc(x.d)}</span><span class="tl-e">${fmt(x.e)}${list.length > 1 ? `<small class="from"> · ${esc(x.s.title)}</small>` : ''}</span>${sayBtn(x.d + '. ' + plain(x.e))}</li>`).join('')}</ol>
      ${s ? nextTab(s, 'timeline') : ''}`;
    TL = { pane, s, secs: list };
  }
  function tlGameStart() {
    const picked = [], years = new Set();
    shuffle(tlEvents(TL.secs)).forEach(x => { const y = Math.floor(x.k); if (picked.length < 6 && !years.has(y)) { years.add(y); picked.push(x); } });
    TL.game = { order: picked.slice().sort((a, b) => a.k - b.k), pool: shuffle(picked), placed: 0, miss: 0, wrong: null };
    drawTlGame();
  }
  function drawTlGame() {
    const g = TL.game;
    SAY.length = SAYBASE;
    const done = g.order.slice(0, g.placed);
    if (g.placed >= g.order.length) {
      const sc = Math.max(0, (g.order.length - g.miss) / g.order.length);
      if (TL.s) { const r = P.tl[TL.s.id] || { best: 0 }; r.best = Math.max(r.best, sc); r.last = sc; r.t = now(); P.tl[TL.s.id] = r; touch(TL.s); }
      TL.pane.innerHTML = `<div class="done"><p class="big">${g.miss === 0 ? '🌟 Perfect order!' : '👍 All in order'}</p>
        <p>${g.miss === 0 ? 'Every event placed first time.' : `${g.miss} wrong ${g.miss === 1 ? 'try' : 'tries'} on the way.`}</p></div>
        <ol class="timeline">${g.order.map(x => `<li><span class="tl-d">${esc(x.d)}</span><span class="tl-e">${fmt(x.e)}</span>${sayBtn(x.d + '. ' + plain(x.e))}</li>`).join('')}</ol>
        <div class="row2"><button class="btn" data-act="tlBack">See the whole timeline</button><button class="btn primary" data-act="tlGame">Play again</button></div>`;
      return;
    }
    TL.pane.innerHTML = `<div class="count"><span>${esc(H('tlOrder', 'Tap the events in order – earliest first', TL.s))}</span><span>${g.placed} of ${g.order.length}</span></div>
      <div class="progress" aria-hidden="true"><span style="width:${(g.placed / g.order.length) * 100}%"></span></div>
      ${done.length ? `<ol class="timeline built">${done.map(x => `<li><span class="tl-d">${esc(x.d)}</span><span class="tl-e">${fmt(x.e)}</span></li>`).join('')}</ol>` : ''}
      <p class="ask">${done.length ? 'What happened next?' : esc(H('tlFirst', 'Which of these happened first?', TL.s))}</p>
      ${g.wrong != null ? `<p class="feedback no">${esc(H('tlWrong', 'Not yet – look for an event that happened earlier.', TL.s))}</p>` : ''}
      <div class="opts">${g.pool.filter(x => !done.includes(x)).map(x => `<div class="optrow"><button class="opt ${g.wrong === x.i ? 'wrong shake' : ''}" data-act="tlPick" data-i="${x.i}"><span class="otext">${fmt(x.e)}</span></button>${sayBtn(x.e)}</div>`).join('')}</div>`;
  }

  /* ---------- sources ---------- */
  function paneSources(pane, s) {
    touch(s);
    const hint = H('sources', 'For every source ask three things: Content – what does it show or say? Origin – who made it, and when? Purpose – why was it made?', s);
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>` + s.sources.map((src, si) => `
      <section class="source">
        <div class="note-h"><h2>${esc(src.title || 'Source ' + 'ABCDEFGH'[si])}</h2>${sayBtn((src.title || 'Source ' + 'ABCDEFGH'[si]) + '. ' + sentence(src.origin) + ' ' + plain(src.text))}</div>
        <p class="origin"><span aria-hidden="true">${src.poem ? '🖋️' : '📜'}</span> ${fmt(src.origin)}</p>
        <blockquote class="src-text${src.poem ? ' poem' : ''}">${fmt(src.text).replace(/\n/g, '<br>')}</blockquote>
        ${src.note ? `<p class="small">${fmt(src.note)}</p>` : ''}
        ${(src.questions || []).map((q, qi) => srcQ(s, si, qi, null)).join('')}
        ${src.ask ? `<div class="src-ask"><div class="fb-h"><p class="qq">${fmt(src.ask.q)}</p>${sayBtn(src.ask.q)}</div><button class="btn" data-act="srcModel">Show a model answer</button>
          <div class="model" hidden><div class="fb-h"><h3>Model answer</h3>${sayBtn(src.ask.model)}</div><p>${fmt(src.ask.model)}</p></div></div>` : ''}
      </section>`).join('') + nextTab(s, 'sources');
  }
  function srcQ(s, si, qi, picked) {
    const q = s.sources[si].questions[qi], answered = picked != null;
    const order = q._order || (q._order = shuffle(q.options.map((o, i) => i)));
    const ok = picked === q.answer;
    return `<div class="srcq" id="sq-${si}-${qi}"><div class="fb-h"><p class="qq">${fmt(q.q)}</p>${sayBtn(sentence(q.q) + ' ' + order.map((i, k) => 'ABCD'[k] + ': ' + plain(q.options[i])).join('. '))}</div>
      <div class="opts">${order.map((i, k) => {
        const cls = !answered ? '' : i === q.answer ? 'right' : i === picked ? 'wrong' : 'dim';
        return `<button class="opt ${cls}" data-act="srcPick" data-si="${si}" data-qi="${qi}" data-i="${i}" ${answered ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span class="otext">${fmt(q.options[i])}</span></button>`;
      }).join('')}</div>
      ${answered ? `<div class="feedback ${ok ? 'ok' : 'no'}"><div class="fb-h"><p class="fb-title">${ok ? '✓ Yes!' : 'Not quite.'}</p>${sayBtn((ok ? 'Yes. ' : 'Not quite. ') + plain(q.explain))}</div><p>${fmt(q.explain)}</p></div>` : ''}</div>`;
  }

  /* ---------- essay planner ---------- */
  let ES = null;
  const STEPS = [['point', 'Point', 'Pick the best point – the reason or argument for this paragraph.'],
    ['evidence', 'Evidence', 'Pick the evidence – the facts that back up this point.'],
    ['explain', 'Explain', 'Pick the explanation that links the point back to the question.']];
  const STEP_HINT = {
    point: 'That isn’t the strongest point for this paragraph – try another.',
    evidence: 'That evidence doesn’t back up this point – look for facts that do.',
    explain: 'That doesn’t link the point back to the question – try another.'
  };
  function paneEssay(pane, s) {
    touch(s);
    const hint = S.hints && S.hints.essay ? S.hints.essay : 'Build an answer plan one step at a time: pick the best Point, then the Evidence that backs it up, then the Explanation that links it to the question. Then write it out on paper.';
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>` + s.essays.map((e, i) => {
      const prev = (P.essay[s.id] || {})[i];
      return `<section class="exq"><div class="exq-h"><span class="marks">${esc(e.badge || (e.type === 'howfar' ? 'How far do you agree?' : 'Explain why'))}</span>${sayBtn(e.q)}</div>
        <p class="qq">${fmt(e.q)}</p>${prev ? `<p class="prev">Planned before – best choice first time in ${pct(prev.score)} of steps</p>` : ''}
        <button class="btn primary" data-act="essayStart" data-i="${i}">Plan this answer ✍️</button></section>`;
    }).join('') + nextTab(s, 'essay');
    ES = { pane, s };
  }
  function essayStart(i) {
    Object.assign(ES, { e: ES.s.essays[i], ei: i, p: 0, st: 0, first: 0, wrong: [], msg: '', order: null, plan: ES.s.essays[i].paras.map(() => ({})) });
    drawEssay(); window.scrollTo(0, 0);
  }
  function planHTML() {
    return ES.plan.map((pl, k) => pl.point ? `<div class="plan-para"><p class="small">${esc(ES.e.paras[k].label || 'Paragraph ' + (k + 1))}</p>
      ${['point', 'evidence', 'explain'].filter(x => pl[x]).map(x => `<p class="pee pee-${x}"><strong>${x[0].toUpperCase() + x.slice(1)}:</strong> ${fmt(pl[x])}</p>`).join('')}</div>` : '').join('');
  }
  function drawEssay() {
    const e = ES.e, pane = ES.pane;
    SAY.length = SAYBASE;
    if (ES.p >= e.paras.length) {
      const total = e.paras.length * 3, sc = ES.first / total;
      P.essay[ES.s.id] = P.essay[ES.s.id] || {};
      const prev = P.essay[ES.s.id][ES.ei];
      P.essay[ES.s.id][ES.ei] = { score: Math.max(sc, prev ? prev.score : 0), last: sc, t: now() };
      touch(ES.s);
      pane.innerHTML = `<div class="qcard"><p class="qq">${fmt(e.q)}</p>${sayBtn(e.q)}</div>
        <div class="done"><p class="big">✍️ Plan complete!</p><p>You picked the best option first time in <strong>${ES.first} of ${total}</strong> steps.</p></div>
        <h2 class="review-h">Your plan</h2>${planHTML()}
        ${e.conclusion ? `<div class="plan-para"><p class="small">Conclusion</p><p class="pee pee-conc">${fmt(e.conclusion)}</p></div>` : ''}
        <div class="model"><div class="fb-h"><h3>Model answer</h3>${sayBtn(e.model)}</div>${e.model.split('\n').map(x => `<p>${fmt(x)}</p>`).join('')}</div>
        <p class="tip"><span aria-hidden="true">📝</span> Now write the full answer on paper, using your plan. Start each paragraph with your point.</p>
        <div class="row2"><button class="btn" data-act="essayStart" data-i="${ES.ei}">Plan it again</button><a class="btn primary" href="#/s/${ES.s.id}/essay">Back to essays</a></div>`;
      return;
    }
    const para = e.paras[ES.p], [key, label] = STEPS[ES.st], help = (S.essaySteps || {})[key] || STEPS[ES.st][2], opts = para[key];
    if (!ES.order) ES.order = shuffle(opts.map((o, i) => i));
    const plan = planHTML();
    pane.innerHTML = `<div class="qcard"><p class="qq">${fmt(e.q)}</p>${sayBtn(e.q)}</div>
      <div class="count"><span>${esc(para.label || 'Paragraph ' + (ES.p + 1))} (${ES.p + 1} of ${e.paras.length})</span><span>Step ${ES.st + 1} of 3</span></div>
      <div class="steps">${STEPS.map((x, k) => `<span class="stp ${k < ES.st ? 'done' : k === ES.st ? 'on' : ''}">${x[1]}</span>`).join('')}</div>
      <div class="fb-h"><p class="hint">${help}</p>${sayBtn(help)}</div>
      <div class="opts">${ES.order.map((i, k) => `<div class="optrow"><button class="opt ${ES.wrong.includes(i) ? 'wrong' : ''}" data-act="essayPick" data-i="${i}" ${ES.wrong.includes(i) ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span class="otext">${fmt(opts[i])}</span></button>${sayBtn(opts[i])}</div>`).join('')}</div>
      ${ES.msg ? `<p class="feedback no">${esc(ES.msg)}</p>` : ''}
      ${plan ? `<h2 class="review-h">Your plan so far</h2>${plan}` : ''}`;
  }

  /* ---------- key words & spelling ---------- */
  // in a language subject (S.lang) the key words are in that language: say them with its voice
  const wSay = w => S.lang ? '«' + w.w + '»' : w.w;
  const wChunks = w => w.say || (S.lang ? w.syl.split('-').map(x => '«' + x.trim() + '»').join(' ') : w.syl.split('-').join(', '));
  // spelling check: in German, ae/oe/ue/ss count for ä/ö/ü/ß, and a wrong capital letter is pointed out but not marked wrong
  const spellNorm = t => { t = t.trim().replace(/\s+/g, ' ').toLowerCase(); return S.lang ? t.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss') : t; };
  const spellSame = (a, b) => spellNorm(a) === spellNorm(b);
  function sylHTML(w) { return w.syl.split('-').map((x, i) => `<span class="sy sy${i % 2}">${esc(x)}</span>`).join(''); }
  function paneWords(pane, s) {
    touch(s);
    const hint = 'Tap Say to hear a word, or Chunks to hear it broken into parts. Then try the spelling practice.';
    pane.innerHTML = `<div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>
      <button class="btn primary wide" data-act="spellStart">✏️ Spelling practice</button>
      <div class="words">${(s.words || []).map(w => {
        const r = P.words[wid(s, w)];
        return `<div class="word">
          <div class="wtop"><span class="syl" lang="${S.lang ? S.lang.code : 'en-GB'}">${sylHTML(w)}</span>
            <span class="wbtns">${sayBtn(wSay(w), { label: 'Say' })}${sayBtn(wChunks(w), { label: 'Chunks', rate: 0.6 })}</span></div>
          <p class="wdef">${fmt(w.def)}</p>
          ${w.tip ? `<p class="wtip"><span aria-hidden="true">💡</span> ${fmt(w.tip)}</p>` : ''}
          ${r ? `<p class="wst ${r.last ? 'ok' : ''}">${r.last ? '✓ Spelled correctly last time' : 'Keep practising this one'}</p>` : ''}
        </div>`;
      }).join('')}</div>`;
    pane._sec = s;
  }

  let SP = null;
  function spellStart(s) {
    const ws = shuffle(s.words || []).sort((a, b) => ((P.words[wid(s, a)] || {}).last ? 1 : 0) - ((P.words[wid(s, b)] || {}).last ? 1 : 0));
    SP = { s, words: ws, i: 0, stage: 'look', attempt: '', right: 0, pane: document.getElementById('pane') };
    drawSpell(true);
  }
  function drawSpell(autoSay) {
    const pane = SP.pane;
    SAY.length = SAYBASE;
    if (SP.i >= SP.words.length) {
      pane.innerHTML = `<div class="done"><p class="big">${SP.right === SP.words.length ? '🌟 Every word right!' : '👍 Practice done'}</p>
        <p>You spelled <strong>${SP.right} out of ${SP.words.length}</strong> correctly.</p>
        <div class="row2"><button class="btn" data-act="spellStart">Practise again</button><a class="btn primary" href="#/s/${SP.s.id}/words">Back to key words</a></div></div>`;
      return;
    }
    const w = SP.words[SP.i];
    const head = `<div class="count"><span>Word ${SP.i + 1} of ${SP.words.length}</span></div>
      <div class="progress" aria-hidden="true"><span style="width:${(SP.i / SP.words.length) * 100}%"></span></div>`;
    if (SP.stage === 'look') {
      pane.innerHTML = head + `<div class="spell">
        <p class="step">1. <strong>Look</strong> and <strong>say</strong></p>
        <p class="bigword">${sylHTML(w)}</p>
        <div class="wbtns center">${sayBtn(wSay(w), { label: 'Say' })}${sayBtn(wChunks(w), { label: 'Chunks', rate: 0.6 })}</div>
        <p class="wdef">${fmt(w.def)}</p>
        ${w.tip ? `<p class="wtip"><span aria-hidden="true">💡</span> ${fmt(w.tip)}</p>` : ''}
        <button class="btn primary wide" data-act="spellCover">Cover it and write it ✏️</button></div>`;
      if (autoSay) Speech.say(wSay(w));
    } else if (SP.stage === 'write') {
      pane.innerHTML = head + `<div class="spell">
        <p class="step">2. <strong>Cover</strong> and <strong>write</strong></p>
        <p>Say it to yourself in chunks, then type it – or write it on paper.</p>
        <div class="wbtns center">${sayBtn(wSay(w), { label: 'Hear it again' })}</div>
        <input id="spin" class="spin" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Type the word" value="${esc(SP.attempt)}">
        <div class="row2"><button class="btn" data-act="spellPaper">I wrote it on paper</button><button class="btn primary" data-act="spellCheck">Check ✓</button></div></div>`;
      const inp = document.getElementById('spin');
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ACT.spellCheck(); } });
      setTimeout(() => inp.focus(), 50);
    } else if (SP.stage === 'check') {
      const typed = SP.attempt.trim();
      const right = spellSame(typed, w.w);
      const capNote = right && S.lang && typed.replace(/\s+/g, ' ') !== w.w && typed.toLowerCase() === w.w.toLowerCase()
        ? '<p class="small">Check the capital letters: in German every noun starts with a capital.</p>' : '';
      let compare = '';
      if (!right) {
        const keep = diffWord(w.w, typed);
        const fix = keep.filter(k => !k).length, extra = Math.max(0, typed.length - keep.filter(Boolean).length);
        const close = fix <= Math.max(2, Math.floor(w.w.length / 4));
        const msg = close
          ? `So close! Just ${fix ? `the <span class="lfix">underlined</span> letter${fix > 1 ? 's' : ''}` : ''}${fix && extra ? ' and ' : ''}${extra ? `${extra} extra letter${extra > 1 ? 's' : ''}` : ''} to fix.`
          : `The <span class="lfix">underlined</span> letters are the ones to look at. Say the chunks slowly and try again.`;
        compare = `<p>You wrote: <span class="yours">${esc(typed) || '(nothing)'}</span></p>
          <p class="bigword">${[...w.w].map((ch, i) => `<span class="${keep[i] ? 'lok' : 'lfix'}">${esc(ch)}</span>`).join('')}</p>
          <p class="small">${msg}</p>`;
      }
      pane.innerHTML = head + `<div class="spell">
        <p class="step">3. <strong>Check</strong></p>
        ${right ? `<p class="big ok">✓ Perfect!</p><p class="bigword">${sylHTML(w)}</p>${capNote}` : compare}
        <div class="row2">${right ? '' : `<button class="btn" data-act="spellRetry">Try again</button>`}<button class="btn primary" data-act="spellNext">Next word →</button></div></div>`;
    } else if (SP.stage === 'paper') {
      pane.innerHTML = head + `<div class="spell">
        <p class="step">3. <strong>Check</strong> your paper</p>
        <p class="bigword">${sylHTML(w)}</p>
        <div class="wbtns center">${sayBtn(wSay(w), { label: 'Say' })}</div>
        <p class="ask">Did you spell it right?</p>
        <div class="row2"><button class="btn again" data-act="spellPaperNo">Not quite</button><button class="btn good" data-act="spellPaperYes">Yes ✓</button></div></div>`;
    }
  }
  function spellRecord(ok) {
    const w = SP.words[SP.i], id = wid(SP.s, w);
    const r = P.words[id] || { ok: 0, tries: 0 };
    if (SP.counted !== SP.i) { // only the first attempt at each word counts
      r.tries++; if (ok) { r.ok++; SP.right++; }
      r.last = ok ? 1 : 0; r.t = now();
      P.words[id] = r; SP.counted = SP.i; touch(SP.s);
    }
  }
  function diffWord(target, attempt) {
    const a = target.toLowerCase(), b = attempt.toLowerCase(), n = a.length, m = b.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const keep = new Array(n).fill(false);
    let i = 0, j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { keep[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return keep;
  }

  /* ---------- revise for a topic test ---------- */
  function viewTest() {
    const t = TEST(), g = GD(), ticked = t ? t.ids : [];
    const hint = 'Tick the topics on your test. The guided sessions will then mix them together, about 45 minutes at a time, until every topic is covered. After that, the normal sessions carry on where they left off.';
    const status = t ? (() => { const grp = testGroups(t);
        return `<section class="note"><h2>Test revision is set up</h2>
          <p>${t.ids.filter(id => BY[id]).length} topics · <strong>${grp.length} session${grp.length > 1 ? 's' : ''} left</strong>${t.done.length ? ` · already covered: ${t.done.filter(id => BY[id]).map(id => esc(tname(id))).join(', ')}` : ''}.</p>
          <button class="btn primary wide" data-act="tStart">▶ ${g.cur && g.cur.test ? 'Carry on with test revision' : 'Start test revision now'}</button>
          <p class="small">It also starts from <strong>Start today's session</strong> on the topics page. To change the topics, tick them below and tap <strong>Set up test revision</strong> again.</p>
          <button class="btn" data-act="tStop">Stop test revision</button></section>`; })()
      : g.testDone ? `<p class="small">Last test revision finished on ${new Date(g.testDone.finished).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.</p>` : '';
    app.innerHTML = topbar('#/part/' + G.part, 'All topics') + `
      <div class="sec-h"><span class="sec-h-icon">📝</span><h1>Revise for a topic test</h1></div>
      <div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>${status}
      ${S.parts.filter(p => p.sections.length).map(p => `<h2 class="grp">${esc(p.title)} <button class="linkbtn" data-act="tAll" data-part="${p.id}">Select all</button></h2>
        <div class="chks">${p.sections.map(s => `<label class="chk"><input type="checkbox" data-tsel="${s.id}" ${ticked.includes(s.id) ? 'checked' : ''}><span>${s.icon} ${s.code ? esc(s.code) + ' ' : ''}${esc(s.title)}</span></label>`).join('')}</div>`).join('')}
      <div class="row2 sticky"><button class="btn primary" data-act="tSet">📝 Set up test revision</button></div>
      <p class="saved center" id="tmsg" role="status">${tCountText()}</p>`;
  }
  const tTicked = () => [...document.querySelectorAll('[data-tsel]')].filter(b => b.checked).map(b => b.dataset.tsel);
  function tCountText(ids) {
    ids = ids || (document.querySelector('[data-tsel]') ? tTicked() : []);
    if (!ids.length) return '';
    const k = Math.ceil(ids.length / 3);
    return `${ids.length} topic${ids.length > 1 ? 's' : ''} ticked → ${k} session${k > 1 ? 's' : ''} of about 45 minutes.`;
  }

  /* ---------- mix topics ---------- */
  function viewMix(mode) {
    if (mode === 'due') {
      const p = partOf(SET.part) || S.parts[0];
      app.innerHTML = topbar('#/part/' + p.id, 'All topics') + `<div class="sec-h"><span class="sec-h-icon">🃏</span><h1>Flashcards to review</h1></div><main id="pane" class="pane"></main>`;
      SAYBASE = SAY.length;
      return paneCards(document.getElementById('pane'), null, p.sections, 'due');
    }
    const chosen = SET.mix.filter(id => BY[id]).map(id => BY[id]);
    if ((mode === 'quiz' || mode === 'cards' || mode === 'timeline' || mode === 'practice') && chosen.length) {
      const name = { quiz: 'quiz', cards: 'flashcards', timeline: 'timeline', practice: 'practice' }[mode];
      app.innerHTML = topbar('#/mix', 'Choose topics') + `<div class="sec-h"><span class="sec-h-icon">🔀</span><h1>Mixed ${name}</h1></div>
        <p class="hint">${chosen.map(s => esc(s.title)).join(' · ')}</p><main id="pane" class="pane"></main>`;
      SAYBASE = SAY.length;
      const pane = document.getElementById('pane');
      if (mode === 'practice') return panePractice(pane, null, chosen);
      return mode === 'quiz' ? paneQuiz(pane, null, chosen) : mode === 'cards' ? paneCards(pane, null, chosen, 'all') : paneTimeline(pane, null, chosen);
    }
    const hasTimeline = !S.storyOrder && SECTIONS.some(s => s.timeline && s.timeline.length);
    const hasPractice = SECTIONS.some(s => s.practice && s.practice.length);
    const hint = 'Pick the topics you want to revise together – for example, everything on your exam list.';
    app.innerHTML = topbar('#/part/' + (SET.part || S.parts[0].id), 'All topics') + `
      <div class="sec-h"><span class="sec-h-icon">🔀</span><h1>Mix topics together</h1></div>
      <div class="intro"><p>${hint}</p>${sayBtn(hint)}</div>
      ${S.parts.filter(p => p.sections.length).map(p => `<h2 class="grp">${esc(p.title)} <button class="linkbtn" data-act="mixAll" data-part="${p.id}">Select all</button></h2>
        <div class="chks">${p.sections.map(s => `<label class="chk"><input type="checkbox" data-mix="${s.id}" ${SET.mix.includes(s.id) ? 'checked' : ''}><span>${s.icon} ${s.code ? esc(s.code) + ' ' : ''}${esc(s.title)}</span></label>`).join('')}</div>`).join('')}
      <div class="row2 sticky">${hasPractice ? `<button class="btn primary" data-act="mixGo" data-mode="practice">${S.practiceIcon || '🧮'} Mixed practice</button>` : ''}<button class="btn primary" data-act="mixGo" data-mode="quiz">✅ Mixed quiz</button><button class="btn primary" data-act="mixGo" data-mode="cards">🃏 Mixed flashcards</button>${hasTimeline ? `<button class="btn primary" data-act="mixGo" data-mode="timeline">🗓️ Mixed timeline</button>` : ''}</div>
      <p class="saved center" id="mixmsg" role="status"></p>`;
  }

  /* ---------- settings ---------- */
  function viewSettings() {
    const vs = Speech.voices;
    app.innerHTML = topbar('#/part/' + (SET.part || S.parts[0].id), 'Back') + `
      <div class="sec-h"><span class="sec-h-icon">⚙️</span><h1>Settings</h1></div>
      <section class="note"><h2>Background colour</h2><p class="small">Pick the one that's most comfortable to read.</p>
        <div class="swatches">${TINTS.map(([k, l]) => `<button class="sw sw-${k} ${SET.tint === k ? 'on' : ''}" data-act="set" data-k="tint" data-v="${k}" aria-pressed="${SET.tint === k}">${l}</button>`).join('')}</div></section>
      <section class="note"><h2>Text size</h2>
        <div class="seg">${SIZES.map((px, i) => `<button class="${SET.size === i ? 'on' : ''}" data-act="set" data-k="size" data-v="${i}" style="font-size:${px}px" aria-pressed="${SET.size === i}">Aa</button>`).join('')}</div></section>
      <section class="note"><h2>Letter and line spacing</h2>
        <div class="seg"><button class="${!SET.spacing ? 'on' : ''}" data-act="set" data-k="spacing" data-v="0">Normal</button><button class="${SET.spacing ? 'on' : ''}" data-act="set" data-k="spacing" data-v="1">Extra space</button></div></section>
      <section class="note"><h2>Font</h2>
        <div class="seg">${FONTS.map(([k, l]) => `<button class="f-${k} ${SET.font === k ? 'on' : ''}" data-act="set" data-k="font" data-v="${k}">${l}</button>`).join('')}</div></section>
      <section class="note"><h2>Reading voice</h2>
        ${Speech.ok ? `
        <label class="lbl" for="rate">Speed</label>
        <input id="rate" type="range" min="0.5" max="1.3" step="0.1" value="${SET.rate}" data-set="rate">
        <div class="rate-labels"><span>Slower</span><span>Faster</span></div>
        ${vs.length > 1 ? `<label class="lbl" for="voice">Voice</label><select id="voice" data-set="voice"><option value="">Automatic (British English)</option>${vs.map(v => `<option value="${esc(v.voiceURI)}" ${SET.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : ''}
        <p>${sayBtn('This is how I will read your notes and questions to you.', { label: 'Test the voice' })}</p>
        <p class="small">On iPad, nicer voices can be downloaded in Settings → Accessibility → Spoken Content → Voices → English.</p>
        ${S.lang ? (() => { const fv = Speech.fvoices || [], L = S.lang;
          return (fv.length > 1 ? `<label class="lbl" for="fvoice">${esc(L.name)} voice</label><select id="fvoice" data-set="fvoice"><option value="">Automatic</option>${fv.map(v => `<option value="${esc(v.voiceURI)}" ${SET.fvoice === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : '') +
            `<p>${sayBtn(L.test, { label: 'Test the ' + L.name + ' voice' })}</p>` +
            (fv.length ? '' : `<p class="small">No ${esc(L.name)} voice was found on this device, so ${esc(L.name)} words will sound wrong.</p>`) +
            `<p class="small">A ${esc(L.name)} voice can be downloaded on iPad in Settings → Accessibility → Spoken Content → Voices → ${esc(L.name)}.</p>`; })() : ''}`
        : `<p>Read aloud isn't available in this browser.</p>`}
      </section>
      <section class="note"><h2>Add to Home Screen</h2>
        <p>In Safari, tap the Share button <span aria-hidden="true">⬆️</span>, then <strong>Add to Home Screen</strong>. The app will then open full-screen and work without the internet.</p></section>
      <section class="note"><h2>Start again</h2><p class="small">This clears all ${esc(S.title)} progress on this device.</p>
        <button class="btn again" data-act="reset">Reset ${esc(S.title)} progress</button></section>`;
  }

  /* ---------- parent / progress ---------- */
  function viewParent() {
    const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); days.push({ k, on: !!P.days[k], lab: d.toLocaleDateString('en-GB', { weekday: 'narrow' }) }); }
    const active = days.filter(d => d.on).length;
    const weak = Object.entries(P.qres).filter(([id, r]) => r.last === 0).sort((a, b) => b[1].wrong - a[1].wrong).slice(0, 12).map(([id, r]) => {
      const [sid, ...rest] = id.split('|'); const s = BY[sid]; const qt = rest.join('|');
      const q = s && (s.quiz || []).find(x => x.q === qt);
      if (!q) return '';
      const ans = q.type === 'match' ? 'Matching question' : q.type === 'tf' ? (q.answer ? 'True' : 'False') : plain(q.options[q.answer]);
      return `<div class="rv"><p class="from">${esc(s.title)}</p><p class="rv-q">${fmt(q.q)}</p><p class="rv-a">Answer: <strong>${esc(ans)}</strong> · wrong ${r.wrong}×</p></div>`;
    }).filter(Boolean);
    const spell = []; SECTIONS.forEach(s => (s.words || []).forEach(w => { const r = P.words[wid(s, w)]; if (r && !r.last) spell.push(w.w); }));

    app.innerHTML = topbar('#/part/' + (SET.part || S.parts[0].id), 'Back') + `
      <div class="sec-h"><span class="sec-h-icon">📊</span><h1>Progress</h1></div>
      <section class="note"><h2>Last two weeks</h2>
        <div class="days">${days.map(d => `<span class="day ${d.on ? 'on' : ''}" title="${d.k}"><i></i><small>${d.lab}</small></span>`).join('')}</div>
        <p class="small">Revised on <strong>${active}</strong> of the last 14 days.</p></section>
      ${G ? gLogHTML() : ''}
      ${mkParentHTML()}
      ${S.parts.filter(p => p.sections.length).map(p => `<h2 class="grp">${esc(p.title)}</h2>
        <div class="ptable">${p.sections.map(s => {
          const st = stats(s), lv = level(st);
          return `<div class="prow"><div class="prow-h"><span>${s.icon} ${s.code ? esc(s.code) + ' ' : ''}${esc(s.title)}</span><span class="lvl lvl-${lv.k}">${lv.t}</span></div>
            <div class="pcells">
              <span><small>Notes</small>${st.notes ? '✓' : '–'}</span>
              <span><small>Flashcards known</small>${st.seen ? st.known + ' / ' + st.total : '–'}</span>
              ${s.practice && s.practice.length ? `<span><small>Practice best (last)</small>${st.prac ? pct(st.prac.best) + ' (' + pct(st.prac.last) + ')' : '–'}</span>` : ''}
              <span><small>Quiz best (last)</small>${st.quiz ? pct(st.quiz.best) + ' (' + pct(st.quiz.last) + ')' : '–'}</span>
              ${s.exam && s.exam.length ? `<span><small>Exam marks</small>${st.exam ? st.exam.got + ' / ' + st.exam.max : '–'}</span>` : ''}
              ${s.pastq && s.pastq.length ? `<span><small>Past paper Qs done</small>${ppDoneCount(s.pastq)} / ${s.pastq.length}</span>` : ''}
              ${s.timeline && s.timeline.length ? `<span><small>${esc(((S.tabLabels || {}).timeline || ['Timeline'])[0])} best</small>${st.tl ? pct(st.tl.best) : '–'}</span>` : ''}
              ${s.essays && s.essays.length ? `<span><small>Essays planned</small>${st.essay ? st.essay.done + ' / ' + st.essay.total + ' (' + pct(st.essay.avg) + ')' : '–'}</span>` : ''}
              <span><small>Spellings</small>${st.wordsOk} / ${st.words}</span>
              <span><small>Last revised</small>${ago(st.last)}</span>
            </div></div>`;
        }).join('')}</div>`).join('')}
      <section class="note"><h2>Questions to go over together</h2>
        ${weak.length ? `<p class="small">Quiz questions answered wrongly the last time they came up.</p><div class="review">${weak.join('')}</div>` : '<p>None at the moment.</p>'}</section>
      <section class="note"><h2>Spellings still to practise</h2>
        ${spell.length ? `<p class="spell-list">${spell.map(esc).join(' · ')}</p>` : '<p>None at the moment.</p>'}</section>
      <p class="small center">“Flashcards known” counts cards answered correctly on at least two separate days. Progress is stored only on this iPad.</p>`;
  }

  /* ---------- guided sessions ----------
     A subject can set S.guided = { part, order: [topic ids], full: { warm, quiz, prac, exam }, half: { quiz, prac, exam } }.
     Then the part's home page gets a "Start today's session" button (#/today) that takes the topics in order, one session at a time:
     a warm-up on the last session's topic(s), then for each topic: notes → flashcards → draw and label → quiz → practice → exam questions → done.
     There is no clock: each session is a fixed amount of work. A parent can join a topic with the next one (two topics in one
     session, each half as long) or skip topics on a PIN-protected plan page (#/plan). Every finished session is logged for the
     Progress page. The plan is kept in its own key, so resetting progress doesn't clear it. */
  const G = S.guided || null;
  const GORDER = G ? G.order.filter(id => BY[id]) : [];
  const GKEY = 'revise.' + S.id + '.plan.v1';
  let GP = Object.assign({ pin: '', join: [], skip: [], every: 4, revOnly: [] }, load(GKEY));
  /* One parent PIN for every subject, kept in its own key. A PIN set before this (saved per subject) becomes the shared one. */
  const PINKEY = 'revise.pin.v1';
  (() => { let sh = null; try { sh = localStorage.getItem(PINKEY); } catch (e) { }
    if (sh === null) { if (GP.pin) try { localStorage.setItem(PINKEY, GP.pin); } catch (e) { } }
    else GP.pin = sh; })();
  let GUNLOCK = false, GNOEX = false, GNEWPIN = false;
  function saveG() { try { localStorage.setItem(PINKEY, GP.pin || ''); localStorage.setItem(GKEY, JSON.stringify(Object.assign({}, GP, { pin: '' }))); } catch (e) { } }
  const GD = () => { if (!P.guide || typeof P.guide !== 'object') P.guide = { pos: 0, cur: null, log: [] }; return P.guide; };
  /* Weak areas: a quiz question answered wrongly, or a practice skill not right first time, in any guided session.
     It is cleared once it has been answered right on two different days. P.guide.weak[key] = { k: 'q'|'p', s: topic, r: question or skill title, days, t, n, fixed } */
  const WK = () => { const g = GD(); if (!g.weak || typeof g.weak !== 'object') g.weak = {}; return g.weak; };
  function gWeakMark(k, sid, ref, ok) {
    if (!G || !sid) return;
    const W = WK(), key = k + '|' + sid + '|' + ref, w = W[key];
    if (!ok) W[key] = { k, s: sid, r: ref, days: [], t: now(), n: (w ? w.n || 0 : 0) + 1 };
    else if (w && !w.fixed) { const d = today(); if (!w.days.includes(d)) w.days.push(d); if (w.days.length >= 2) w.fixed = now(); }
    save();
  }
  const weakItem = w => w && BY[w.s] && (w.k === 'q' ? (BY[w.s].quiz || []).find(q => q.q === w.r) : w.k === 'c' ? (BY[w.s].cards || []).find(c => c.q === w.r) : w.k === 'd' ? (BY[w.s].draw || []).find(d => d.t === w.r) : (BY[w.s].practice || []).find(g => g.title === w.r));
  const WKIND = { q: 'Quiz', c: 'Flashcard', d: 'Picture', p: 'Practice skill' };
  const weakOpen = () => Object.entries(WK()).filter(([key, w]) => !w.fixed && weakItem(w));
  const gOrd = (a, b) => (GORDER.indexOf(a) + 1 || 999) - (GORDER.indexOf(b) + 1 || 999);
  /* the next review session: the weak questions and skills (in the parent's chosen topics, if any), most often missed first */
  function gReviewPlan() {
    const R = Object.assign({ quiz: 12, cards: 12, prac: 10, skills: 6, draw: 2 }, G.review || {});
    let open = weakOpen();
    const tops = [...new Set(open.map(([, w]) => w.s))], only = (GP.revOnly || []).filter(id => tops.includes(id));
    if (only.length) open = open.filter(([, w]) => only.includes(w.s));
    if (!open.length) return null;
    const ord = (a, b) => (b[1].n || 1) - (a[1].n || 1) || a[1].t - b[1].t;
    const rq = open.filter(([, w]) => w.k === 'q').sort(ord).slice(0, R.quiz).map(x => x[0]);
    const rp = open.filter(([, w]) => w.k === 'p').sort(ord).slice(0, R.skills).map(x => x[0]);
    const rc = open.filter(([, w]) => w.k === 'c').sort(ord).slice(0, R.cards).map(x => x[0]);
    const rd = open.filter(([, w]) => w.k === 'd').sort(ord).slice(0, R.draw).map(x => x[0]);
    const W = WK(), ids = [...new Set(rq.concat(rp, rc, rd).map(k => W[k].s))].sort(gOrd);
    return { review: true, ids, rq, rp, rc, rd, pn: rp.length ? Math.min(R.prac, Math.max(4, rp.length * 2)) : 0 };
  }
  function gReviewDue() {
    if (GP.forceReview) return true; // the parent asked for a review next
    const every = +GP.every || 0; if (!every) return false;
    const log = GD().log; let since = 0;
    for (let i = log.length - 1; i >= 0 && !log[i].review; i--) if (!log[i].test) since++;
    return since >= every - 1;
  }
  /* what the next session will be: a review when one is due (and there is something weak), otherwise the next topic(s) */
  function gUpcoming() {
    const tst = gTestNext(); if (tst) return tst; // test revision pauses the normal plan
    const nrm = gSessions(GD().pos)[0];
    if (gReviewDue() || !nrm) { const rv = gReviewPlan(); if (rv) return rv; }
    return nrm || null;
  }
  function gReviewSteps(plan) {
    const steps = [];
    if ((plan.rc || []).length) steps.push({ k: 'rcards', n: plan.rc.length });
    if ((plan.rd || []).length) steps.push({ k: 'rdraw', n: plan.rd.length, pics: plan.rd.map(k => [WK()[k].s, WK()[k].r]) });
    if (plan.rq.length) steps.push({ k: 'rquiz', n: plan.rq.length });
    if (plan.rp.length) steps.push({ k: 'rprac', n: plan.pn });
    steps.push({ k: 'done' });
    return steps;
  }
  /* Test revision: anyone ticks the topics on a coming test. Each session covers up to 3 of them: the notes on each, then a few
     questions on the ones already covered, a quiz and practice across the topics, and exam questions on each. The normal plan waits until
     every ticked topic has been covered. P.guide.test = { ids, done, t0 } */
  const TEST = () => { const t = GD().test; return t && Array.isArray(t.ids) && t.ids.some(id => BY[id]) ? t : null; };
  const testLeft = t => t.ids.filter(id => BY[id] && !t.done.includes(id));
  function testGroups(t) { // the sessions still to come, as groups of topics
    const left = testLeft(t), out = []; let i = 0;
    const k = Math.ceil(left.length / 3), size = k ? Math.ceil(left.length / k) : 0;
    while (i < left.length) { out.push(left.slice(i, i + size)); i += size; }
    return out;
  }
  function gTestNext() {
    const t = TEST(); if (!t) return null;
    const grp = testGroups(t);
    return grp.length ? { test: true, ids: grp[0], left: grp.length, warm: t.done.filter(id => BY[id] && (BY[id].quiz || []).length) } : null;
  }
  function gTestSteps(plan) {
    const secs = plan.ids.map(id => BY[id]), tot = k => secs.reduce((a, s) => a + ((s[k] || []).length), 0), T = Object.assign({ warm: 4, quiz: 12, prac: 8 }, G.test || {}), steps = [];
    secs.forEach(s => { if ((s.notes || []).length) steps.push({ k: 'notes', id: s.id }); }); // the notes on each topic first, then questions
    if (plan.warm.length) steps.push({ k: 'warm', ids: plan.warm, n: Math.min(T.warm, plan.warm.reduce((a, id) => a + BY[id].quiz.length, 0)) });
    const pics = drawPick(plan.ids, G.full.draw ? 2 : 0);
    if (pics.length) steps.push({ k: 'tdraw', n: pics.length, pics });
    if (tot('quiz')) steps.push({ k: 'tquiz', n: Math.min(T.quiz, tot('quiz')) });
    if (G.full.prac && tot('practice')) steps.push({ k: 'tprac', n: T.prac });
    const ex = plan.ids.length === 1 ? 3 : plan.ids.length === 2 ? 2 : 1;
    secs.forEach(s => { if ((s.exam || []).length) steps.push({ k: 'exam', id: s.id, n: Math.min(ex, examGroups(s).length) }); });
    steps.push({ k: 'done' });
    return steps;
  }
  /* after a mixed step: the notes of any topic with a mistake in it, to look back at without leaving the session */
  function lookBack(since, ids) {
    const miss = [...new Set(Object.values(WK()).filter(w => !w.fixed && w.t >= since && ids.includes(w.s)).map(w => w.s))];
    if (!miss.length) return '';
    return `<div class="glook"><p><strong>📖 Look back at the notes</strong> for ${miss.length > 1 ? 'the topics' : 'the topic'} you made mistakes in – tap to open:</p>
      ${miss.map(id => `<details class="gnotes"><summary>${BY[id].icon} ${esc(tname(id))}</summary>${(BY[id].notes || []).map(noteHTML).join('')}</details>`).join('')}</div>`;
  }
  const pinHash = t => 'h' + [...('revise|' + t)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
  const tnum = id => GORDER.indexOf(id) + 1;
  const tname = id => BY[id] ? BY[id].title : id;
  /* the sessions still to come, from position pos: [{ ids, end }] */
  function gSessions(pos) {
    const out = [];
    let i = pos;
    while (i < GORDER.length) {
      if (GP.skip.includes(GORDER[i])) { i++; continue; }
      const ids = [GORDER[i]];
      let j = i + 1;
      if (GP.join.includes(GORDER[i])) {
        while (j < GORDER.length && GP.skip.includes(GORDER[j])) j++;
        if (j < GORDER.length) { ids.push(GORDER[j]); j++; }
      }
      out.push({ ids, end: j });
      i = j;
    }
    return out;
  }
  const STEPNAME = { warm: ['🔥', 'Warm-up'], notes: ['📖', 'Learn'], quiz: ['✅', 'Quick check'], prac: [S.practiceIcon || '🧮', 'Practise'], exam: ['📝', 'Exam questions'], cards: ['🃏', 'Flashcards'], draw: ['✏️', 'Draw and label'], tdraw: ['✏️', 'Draw and label'], rdraw: ['✏️', 'Pictures to draw again'], rcards: ['🃏', 'Weak flashcards'], rquiz: ['🔁', 'Weak questions'], rprac: ['🎯', 'Weak skills'], tcards: ['🃏', 'Mixed flashcards'], tquiz: ['✅', 'Mixed quiz'], tprac: [S.practiceIcon || '🧮', 'Mixed practice'], done: ['🌟', 'Done'] };
  const stepUnit = x => `${x.n} ${/cards/.test(x.k) ? 'card' : /draw/.test(x.k) ? 'picture' : 'question'}${x.n > 1 ? 's' : ''}`;
  function todayCard() {
    const g = GD(), cur = g.cur, next = gUpcoming();
    if (cur) {
      const st = cur.steps[cur.i];
      return `<a class="btn primary wide gcard" href="#/today"><span class="gc-t">▶ Carry on with today's session</span><small>Step ${cur.i + 1} of ${cur.steps.length} · ${cur.ids.map(id => esc(tname(id))).join(' + ')}</small></a>`;
    }
    if (!next) return `<a class="btn wide gcard" href="#/today"><span class="gc-t">🏆 Every topic done!</span><small>Tap to start again from the first topic</small></a>`;
    if (next.test) return `<a class="btn primary wide gcard" href="#/today"><span class="gc-t">▶ Start today's session</span><small>📝 Test revision: ${next.ids.map(id => esc(tname(id))).join(', ')}${next.left > 1 ? ` (${next.left} sessions left)` : ' (last one)'}</small></a>`;
    if (next.review) return `<a class="btn primary wide gcard" href="#/today"><span class="gc-t">▶ Start today's session</span><small>🔁 Review session: weak areas in ${next.ids.map(id => esc(tname(id))).join(', ')}</small></a>`;
    return `<a class="btn primary wide gcard" href="#/today"><span class="gc-t">▶ Start today's session</span><small>${next.ids.map(id => `Topic ${tnum(id)} of ${GORDER.length}: ${esc(tname(id))}`).join(' + ')}</small></a>`;
  }
  function gStepsFor(ids, prevIds) {
    const c = ids.length > 1 ? Object.assign({}, G.full, G.half) : G.full, steps = [];
    const warm = (prevIds || []).filter(id => BY[id] && (BY[id].quiz || []).length);
    if (warm.length && c.warm) steps.push({ k: 'warm', ids: warm, n: Math.min(c.warm, warm.reduce((t, id) => t + BY[id].quiz.length, 0)) });
    ids.forEach(id => {
      const s = BY[id];
      if ((s.notes || []).length) steps.push({ k: 'notes', id });
      if (c.cards && (s.cards || []).length) steps.push({ k: 'cards', id, n: Math.min(c.cards, s.cards.length) });
      const pics = drawPick([id], c.draw || 0);
      if (pics.length) steps.push({ k: 'draw', id, n: pics.length, pics });
      if ((s.quiz || []).length) steps.push({ k: 'quiz', id, n: Math.min(c.quiz, s.quiz.length) });
      if (c.prac && (s.practice || []).length) steps.push({ k: 'prac', id, n: c.prac });
      if ((s.exam || []).length) steps.push({ k: 'exam', id, n: Math.min(c.exam, examGroups(s).length) });
    });
    steps.push({ k: 'done' });
    return steps;
  }
  /* Draw and label: a topic can have s.draw = [{ d: diagram name, t: title, how: what to draw, labels: [...], off: [...] }] (see content/draw-ks3.js).
     G.full.draw / G.half.draw say how many pictures each topic gets. For each one: look at it → hide it and draw it on paper from memory → tick
     the labels he got. The help picture is made from the same diagram, with each label swapped for a number.
     A label is the words exactly as they are in the diagram (a list when they are split over two lines). off = other words to hide, as they give answers away.
     P.draw[topic|title] = { n: times done, t, got, max }; in a guided session, a picture with a label missed is a weak area.
     The Make notes tab uses the same pictures. DW.box is where the place is saved: the guided session, or the page of notes being made. */
  let DW = null;
  const drawOf = pic => ((BY[pic[0]] || {}).draw || []).find(p => p.t === pic[1]);
  const labName = l => [].concat(l).join(' ');
  function drawPick(ids, n) { // n pictures shared between the topics, least often drawn first
    const seen = (id, p) => ((P.draw || {})[id + '|' + p.t] || {}).n || 0, out = [];
    const lists = ids.map(id => ((BY[id] || {}).draw || []).slice().sort((a, b) => seen(id, a) - seen(id, b)).map(p => [id, p.t]));
    for (let k = 0; out.length < n && lists.some(l => l[k]); k++) lists.forEach(l => { if (l[k] && out.length < n) out.push(l[k]); });
    return out;
  }
  function drawBlank(p) { // the diagram with numbers in place of its labels
    const box = document.createElement('div'); box.innerHTML = diagram(p.d);
    const same = (el, t) => el.textContent.trim() === t;
    box.querySelectorAll('text').forEach(el => {
      const i = p.labels.findIndex(l => [].concat(l).some(t => same(el, t)));
      if (i < 0) { if ((p.off || []).some(t => same(el, t))) el.remove(); return; }
      if (!same(el, [].concat(p.labels[i])[0])) return el.remove();
      el.textContent = i + 1; el.setAttribute('font-size', 20); el.setAttribute('font-weight', 700);
    });
    const svg = box.querySelector('svg'); if (svg) svg.setAttribute('aria-label', p.t + ', with numbers instead of labels');
    return box.innerHTML;
  }
  function drawDw() {
    SAY.length = SAYBASE;
    const box = DW.box, where = DW.where || 'Make it **big**, about half a page.', pics = DW.st.pics.filter(drawOf), d = box.dw = box.dw || { i: 0, ph: 'look', have: [], got: 0, max: 0 };
    if (d.i >= pics.length) { DW.pane.innerHTML = `<div class="done"><p class="big">✏️ Drawing done!</p><p>You remembered <strong>${d.got} out of ${d.max}</strong> labels.</p></div>` + DW.done(d.got, d.max); return; }
    DW.pic = pics[d.i]; const p = drawOf(DW.pic), n = p.labels.length;
    const head = (h, say) => `<div class="note-h"><h2>${h}</h2>${sayBtn(say)}</div>`;
    const count = pics.length > 1 ? `<p class="small">Picture ${d.i + 1} of ${pics.length}</p>` : '';
    const fig = (inner, cls) => `<figure class="diagram ${cls || ''}">${inner}</figure>`;
    let body;
    if (d.ph === 'look') body = head('👀 Look: ' + esc(p.t), `${p.t}. Look carefully at the picture. Read each label out loud. The labels to remember are: ${p.labels.map(labName).join(', ')}.`)
      + `<p>Look carefully. Read each label out loud. There are <strong>${n} labels</strong> to remember:</p>
        <div class="mk-words">${p.labels.map(l => `<span class="mk-word">${esc(labName(l))}</span>`).join('')}</div>${fig(diagram(p.d))}
        <button class="btn primary wide" data-act="dwPh" data-ph="draw">Hide it – I'm ready to draw →</button>`;
    else if (d.ph === 'draw') body = head('✏️ Draw: ' + esc(p.t), `${p.how} ${where} Then add ${n} labels, with straight lines.`)
      + `<p>${fmt(p.how)}</p><p>${fmt(where)} Then add <strong>${n} labels</strong>, with straight lines.</p>
        <div class="dw-help"><p class="small">Stuck? That's fine – use some help:</p>
        <details class="gnotes"><summary>Show the picture without its labels</summary>${fig(drawBlank(p))}</details>
        <details class="gnotes"><summary>Show the words to copy</summary><div class="mk-words dw-words">${p.labels.map(labName).sort((a, b) => a.localeCompare(b)).map(l => `<span class="mk-word">${esc(l)}</span>`).join('')}</div></details></div>
        <button class="btn primary wide" data-act="dwPh" data-ph="check">I've drawn it – check →</button>
        <button class="btn wide" data-act="dwPh" data-ph="look">← Look again</button>`;
    else body = head('✅ Check: ' + esc(p.t), 'Compare your drawing with this one. Tap each label you got in the right place. Spelling does not matter here. Add any you missed in a different colour.')
      + `<p>Compare your drawing with this one.</p>${fig(diagram(p.d))}
        <p><strong>Tap each label you got in the right place.</strong> Spelling doesn't matter here.</p>
        <div class="dw-labs">${p.labels.map((l, j) => `<button class="opt mk-fact" data-act="dwLab" data-j="${j}" aria-pressed="${d.have.includes(j)}"><span class="mk-tick" aria-hidden="true"></span><span>${esc(labName(l))}</span></button>`).join('')}</div>
        <p>Add any you missed to your drawing, in a <strong>different colour</strong>.</p>
        <p class="mk-msg" id="dwmsg" role="status"></p>
        <button class="btn primary wide" data-act="dwDone">${d.i + 1 < pics.length ? 'Next picture →' : 'Done →'}</button>`;
    DW.pane.innerHTML = `${count}<section class="note">${body}</section>`;
  }
  function viewToday() {
    const g = GD(), cur = g.cur;
    const top = topbar('#/part/' + G.part, 'All topics') + `<div class="sec-h"><span class="sec-h-icon" aria-hidden="true">▶️</span><h1>Today's session</h1></div>`;
    if (!cur) {
      const next = gUpcoming();
      if (!next) {
        app.innerHTML = top + `<main class="pane"><div class="done"><p class="big">🏆 You've done every topic!</p>
          <p>Brilliant work. You can go round again – the second time is the best way to make it stick.</p>
          <button class="btn primary wide" data-act="gRestart">Start again from the first topic</button></div></main>`;
        return;
      }
      if (next.test) {
        const steps = gTestSteps(next);
        const say = `Test revision. Today covers ${next.ids.map(tname).join(', ')}. Start with the notes, then move on to the questions. ` + (next.warm.length ? 'There are also a few questions on the topics you have already revised. ' : '') + 'If you make mistakes, you can look back at the notes.';
        app.innerHTML = top + `<main class="pane">
          <div class="intro"><p>📝 <strong>Test revision.</strong> Start with the notes on the topics below, then move on to the questions${next.warm.length ? ', with a few on the topics you\'ve already revised' : ''}. If you make mistakes, you can look back at the notes. ${next.left > 1 ? `This is one of ${next.left} test sessions still to do.` : 'This is the last test session.'}</p>${sayBtn(say)}</div>
          ${next.ids.map(id => `<div class="gtopic"><span aria-hidden="true">${BY[id].icon}</span><span><small>Test topic</small>${esc(tname(id))}</span></div>`).join('')}
          <ol class="gsteps">${steps.filter(x => x.k !== 'done').map(x => `<li><span aria-hidden="true">${STEPNAME[x.k][0]}</span> ${x.k === 'warm' ? 'Quick recap' : x.k === 'notes' ? 'Notes' : STEPNAME[x.k][1]} <small>(${x.k === 'notes' ? esc(tname(x.id)) : stepUnit(x)}${x.k === 'exam' && next.ids.length > 1 ? ' · ' + esc(tname(x.id)) : x.k === 'warm' ? ' on topics already revised' : ''})</small></li>`).join('')}</ol>
          <button class="btn primary wide" data-act="gStart">▶ Start</button></main>`;
        return;
      }
      if (next.review) {
        const steps = gReviewSteps(next);
        const say = 'Review session. Today you go back over things you found hard before. Get each one right on two different days and it is cleared. Do each step, then tap Next.';
        app.innerHTML = top + `<main class="pane">
          <div class="intro"><p>🔁 <strong>Review session.</strong> Today you go back over things you found hard before. Get each one right on two different days and it's cleared. Have paper and a pencil ready.</p>${sayBtn(say)}</div>
          ${next.ids.map(id => `<div class="gtopic"><span aria-hidden="true">${BY[id].icon}</span><span><small>Weak areas in</small>${esc(tname(id))}</span></div>`).join('')}
          <ol class="gsteps">${steps.filter(x => x.k !== 'done').map(x => `<li><span aria-hidden="true">${STEPNAME[x.k][0]}</span> ${STEPNAME[x.k][1]} <small>(${stepUnit(x)})</small></li>`).join('')}</ol>
          <button class="btn primary wide" data-act="gStart">▶ Start</button></main>`;
        return;
      }
      const prev = g.log.length ? g.log[g.log.length - 1].ids : [];
      const steps = gStepsFor(next.ids, prev), two = next.ids.length > 1;
      const say = `Today's session. ${next.ids.map(id => 'Topic ' + tnum(id) + ': ' + tname(id)).join(', and ')}. ` + (two ? 'Two topics today, so each part is shorter. ' : '') + 'Do each step, then tap Next. When you reach the end, you can stop.';
      app.innerHTML = top + `<main class="pane">
        <div class="intro"><p>${two ? 'Two topics today, so each part is shorter. ' : ''}Do each step in order, then tap <strong>Next</strong>. When you reach the end, stop – you're done for today. Have paper and a pencil ready.</p>${sayBtn(say)}</div>
        ${next.ids.map(id => `<div class="gtopic"><span aria-hidden="true">${BY[id].icon}</span><span><small>Topic ${tnum(id)} of ${GORDER.length}</small>${esc(tname(id))}</span></div>`).join('')}
        <ol class="gsteps">${steps.filter(x => x.k !== 'done').map(x => `<li><span aria-hidden="true">${STEPNAME[x.k][0]}</span> ${STEPNAME[x.k][1]}${x.k === 'warm' ? ` <small>(${x.n} questions on ${x.ids.map(id => esc(tname(id))).join(' and ')})</small>` : x.n ? ` <small>(${stepUnit(x)}${two ? ' · ' + esc(tname(x.id)) : ''})</small>` : two ? ` <small>(${esc(tname(x.id))})</small>` : ''}</li>`).join('')}</ol>
        <button class="btn primary wide" data-act="gStart">▶ Start</button></main>`;
      return;
    }
    const st = cur.steps[cur.i], s = st.id ? BY[st.id] : null, nm = STEPNAME[st.k];
    const head = `<div class="count"><span>Step ${cur.i + 1} of ${cur.steps.length} · ${cur.test && st.k === 'warm' ? 'Quick recap' : cur.test && st.k === 'notes' ? 'Notes' : nm[1]}</span>${s && cur.ids.length > 1 ? `<span class="from">${esc(s.title)}</span>` : ''}</div>
      <div class="progress" aria-hidden="true"><span style="width:${(cur.i / (cur.steps.length - 1)) * 100}%"></span></div>`;
    if (st.k === 'done') return gFinish(top);
    const next = `<button class="btn primary wide" data-act="gNext">${cur.i + 2 < cur.steps.length ? 'Next step →' : 'Finish →'}</button>`;
    let intro = '';
    if (st.k === 'warm') intro = cur.test ? `Quick recap: ${st.n} quick questions on the test topics you have already revised, to check you still remember.` : `Warm-up: ${st.n} quick questions on last time's topic${st.ids.length > 1 ? 's' : ''} (${st.ids.map(tname).join(' and ')}), to check you still remember.`;
    if (st.k === 'tcards') intro = `Mixed flashcards: ${st.n} cards on ${cur.ids.map(tname).join(', ')}. Say the answer out loud, then turn the card over and be honest – did you know it?`;
    if (st.k === 'tquiz') intro = `Mixed quiz: ${st.n} questions on ${cur.ids.map(tname).join(', ')}.`;
    if (st.k === 'tprac') intro = `Mixed practice: ${st.n} questions on ${cur.ids.map(tname).join(', ')}. Use paper for working out. Stuck? Tap Hint.`;
    if (st.k === 'cards') intro = `Flashcards: ${st.n} cards on **${s.title}**. Say the answer out loud, then turn the card over and be honest – did you know it?`;
    if (/draw$/.test(st.k)) intro = `Draw and label ${st.n > 1 ? st.n + ' pictures' : 'a picture'}${st.k === 'rdraw' ? ' you found hard before' : ''}. Look at the picture, hide it, then draw it on paper from memory. It doesn't need to be neat.`;
    if (st.k === 'rcards') intro = `Weak flashcards: ${st.n} card${st.n > 1 ? 's' : ''} you didn't know before. Say the answer, then turn the card over.`;
    if (st.k === 'rquiz') intro = `Weak questions: ${st.n} quiz question${st.n > 1 ? 's' : ''} you got wrong before. Read each one carefully.`;
    if (st.k === 'rprac') intro = `Weak skills: ${st.n} practice questions on skills you found hard. Take your time and use paper. Stuck? Tap Hint.`;
    if (st.k === 'notes') intro = `Read the notes for **${s.title}**, or tap the speakers to listen. Then tap Next.`;
    if (st.k === 'quiz') intro = `Quick check: answer the quiz questions on **${s.title}**.`;
    if (st.k === 'prac') intro = `Practise: ${st.n} questions on **${s.title}**. Use paper for working out. Stuck? Tap Hint.`;
    if (st.k === 'exam') intro = `Exam questions on **${s.title}**. Write your answers on paper. Then open each mark scheme, tick the points you made and tap **Save my mark**.`;
    app.innerHTML = top + head + `<main class="pane"><div class="intro"><p>${fmt(intro)}</p>${sayBtn(intro)}</div><div id="gpane"></div></main>`;
    SAYBASE = SAY.length;
    const gp = document.getElementById('gpane');
    const stepDone = () => `<p class="tip"><span aria-hidden="true">✅</span> Step ${cur.i + 1} done.</p>${next}`;
    if (st.k === 'warm') {
      const secs = st.ids.map(id => BY[id]);
      QS = { items: buildQuiz(secs, st.n), i: 0, score: 0, pane: gp, single: null, secs, wrong: [], answered: false, gw: true,
        onDone: (sc, n) => { cur.res.warm = [sc, n]; save(); return stepDone(); } };
      return drawQ();
    }
    if (st.k === 'tcards' || st.k === 'tquiz' || st.k === 'tprac') {
      const secs = cur.ids.map(id => BY[id]).filter(Boolean), since = now(), mix = cur.res.mix = cur.res.mix || {};
      const doneMix = key => (sc, n) => { mix[key] = [sc, n]; save(); return lookBack(since, cur.ids) + stepDone(); };
      if (st.k === 'tcards') { CS = Object.assign(buildCards(secs, 'all', st.n), { pane: gp, gw: true, onDone: doneMix('cards') }); return drawCard(); }
      if (st.k === 'tquiz') { QS = { items: buildQuiz(secs, st.n), i: 0, score: 0, pane: gp, single: null, secs, wrong: [], answered: false, gw: true, onDone: doneMix('quiz') }; return drawQ(); }
      secs.forEach(x => touch(x));
      PR = { pane: gp, s: null, secs, gens: [].concat(...secs.map(x => (x.practice || []).map(g2 => ({ s: x, g: g2 })))), round: st.n, gw: true, onDone: doneMix('prac') };
      return prStart(-1);
    }
    if (st.k === 'rcards') {
      const W = WK(), secs = cur.ids.map(id => BY[id]).filter(Boolean);
      const items = (cur.rc || []).map(key => { const w = W[key], c = w && w.k === 'c' && weakItem(w); return c ? { s: BY[w.s], c, id: cid(BY[w.s], c) } : null; }).filter(Boolean);
      if (!items.length) { gp.innerHTML = next; return; }
      CS = { items: shuffle(items), i: 0, known: 0, uniq: items.length, flipped: false, secs, mode: 'all', pane: gp, gw: true,
        onDone: (sc, n) => { cur.res.rcards = [sc, n]; save(); return stepDone(); } };
      return drawCard();
    }
    if (/draw$/.test(st.k)) {
      DW = { pane: gp, box: cur, st, gw: true, done: (sc, n) => {
        if (st.k === 'rdraw') cur.res.rdraw = [sc, n];
        else if (st.k === 'tdraw') (cur.res.mix = cur.res.mix || {}).draw = [sc, n];
        else (cur.res[st.id] = cur.res[st.id] || {}).draw = [sc, n];
        save(); return stepDone(); } };
      return drawDw();
    }
    if (st.k === 'rquiz' || st.k === 'rprac') {
      const W = WK(), secs = cur.ids.map(id => BY[id]).filter(Boolean);
      if (st.k === 'rquiz') {
        const items = cur.rq.map(key => { const w = W[key], q = w && w.k === 'q' && weakItem(w); return q ? { s: BY[w.s], q, id: qid(BY[w.s], q) } : null; }).filter(Boolean);
        if (!items.length) { gp.innerHTML = next; return; }
        QS = { items: shuffle(items), i: 0, score: 0, pane: gp, single: null, secs, wrong: [], answered: false, gw: true,
          onDone: (sc, n) => { cur.res.rquiz = [sc, n]; save(); return stepDone(); } };
        return drawQ();
      }
      const gens = cur.rp.map(key => { const w = W[key], g2 = w && w.k === 'p' && weakItem(w); return g2 ? { s: BY[w.s], g: g2 } : null; }).filter(Boolean);
      if (!gens.length) { gp.innerHTML = next; return; }
      PR = { pane: gp, s: null, secs, gens, round: st.n, gw: true, onDone: (sc, n) => { cur.res.rprac = [sc, n]; save(); return stepDone(); } };
      return prStart(-1);
    }
    if (st.k === 'notes') {
      P.notes[s.id] = now(); touch(s);
      gp.innerHTML = (s.notes || []).map(noteHTML).join('') + next;
      return;
    }
    const res = cur.res[s.id] = cur.res[s.id] || {};
    if (st.k === 'cards') {
      CS = Object.assign(buildCards([s], 'all', st.n), { pane: gp, gw: true, onDone: (sc, n) => { res.cards = [sc, n]; save(); return stepDone(); } });
      return drawCard();
    }
    if (st.k === 'quiz') {
      QS = { items: buildQuiz([s], st.n), i: 0, score: 0, pane: gp, single: s, secs: [s], wrong: [], answered: false, gw: true,
        onDone: (sc, n) => { res.quiz = [sc, n]; save(); return stepDone(); } };
      return drawQ();
    }
    if (st.k === 'prac') {
      touch(s);
      PR = { pane: gp, s, secs: [s], gens: (s.practice || []).map(g => ({ s, g })), round: st.n, gw: true,
        onDone: (sc, n) => { res.prac = [sc, n]; save(); return stepDone(); } };
      return prStart(-1);
    }
    if (st.k === 'exam') {
      touch(s);
      const groups = examGroups(s);
      if (!cur.ex || cur.ex.id !== s.id) { // pick the questions once, so they stay the same if the page is opened again
        cur.ex = { id: s.id, shown: examShown(s, groups, st.n) };
        const q = EXQ[s.id]; if (q) q.pos += st.n; // the Exam Qs tab then carries on with different questions
        save();
      }
      GNOEX = false;
      gp.innerHTML = examHTML(s, groups, cur.ex.shown) + `<p class="saved center" id="gmsg" role="status"></p>` + next;
    }
  }
  function gExamMark(s, i, got, max) {
    const cur = G && GD().cur;
    if (!cur || !cur.ex || cur.ex.id !== s.id || !/^#\/today/.test(location.hash)) return;
    const res = cur.res[s.id] = cur.res[s.id] || {};
    res.ex = res.ex || {}; res.ex[i] = [got, max];
    save();
  }
  /* Odin the cat says well done (shared/odin.js) */
  function gOdin() {
    if (!window.Odin) return '<p><strong>Well done!</strong> Now take a break.</p>';
    const i = Odin.next();
    return Odin.html(i, sayBtn('Well done! Now take a break. ' + Odin.scenes[i].idea, { label: 'Listen' }));
  }
  function gFinish(top) {
    const g = GD(), cur = g.cur, t1 = now();
    if (cur.review) return gFinishReview(top, g, cur, t1);
    if (cur.test) return gFinishTest(top, g, cur, t1);
    const sum = id => { const x = cur.res[id] || {}, ex = Object.values(x.ex || {}); return { cards: x.cards || null, draw: x.draw || null, quiz: x.quiz || null, prac: x.prac || null, exam: ex.length ? [ex.reduce((a, e) => a + e[0], 0), ex.reduce((a, e) => a + e[1], 0)] : null }; };
    const entry = { t0: cur.t0, t1, ids: cur.ids, warm: cur.res.warm || null, by: {} };
    cur.ids.forEach(id => { entry.by[id] = sum(id); });
    g.log.push(entry);
    g.pos = cur.end; g.cur = null;
    touch();
    const nxt = gUpcoming();
    const line = (lab, v) => v ? `<li>${lab}: <strong>${v[0]} out of ${v[1]}</strong></li>` : '';
    app.innerHTML = top + `<main class="pane"><div class="done">
      <p class="big">🌟 Session finished!</p>
      ${gOdin()}
      <p>That's everything for today. <strong>Stop here</strong>.</p>
      <ul class="gres">${line('Warm-up', entry.warm)}${cur.ids.map(id => { const x = entry.by[id]; return (cur.ids.length > 1 ? `<li class="gres-h">${esc(tname(id))}</li>` : '') + line('Flashcards known', x.cards) + line('Picture labels right', x.draw) + line('Quick check', x.quiz) + line('Practice (right first time)', x.prac) + line('Exam marks', x.exam); }).join('')}</ul>
      ${gNextLine(nxt)}
      <a class="btn primary wide" href="#/part/${G.part}">Back to topics</a></div></main>`;
    window.scrollTo(0, 0);
  }
  function gFinishTest(top, g, cur, t1) {
    const ex = id => { const v = Object.values((cur.res[id] || {}).ex || {}); return v.length ? [v.reduce((a, e) => a + e[0], 0), v.reduce((a, e) => a + e[1], 0)] : null; };
    const mix = cur.res.mix || {}, entry = { t0: cur.t0, t1, ids: cur.ids, test: true, warm: cur.res.warm || null, mix, by: {} };
    cur.ids.forEach(id => { entry.by[id] = { exam: ex(id) }; });
    g.log.push(entry); g.cur = null;
    const t = TEST(); if (t) { cur.ids.forEach(id => { if (!t.done.includes(id)) t.done.push(id); }); }
    const finished = t && !testLeft(t).length; if (finished) { t.finished = now(); g.testDone = t; delete g.test; }
    save(); touch();
    const nxt = gUpcoming();
    const line = (lab, v) => v ? `<li>${lab}: <strong>${v[0]} out of ${v[1]}</strong></li>` : '';
    app.innerHTML = top + `<main class="pane"><div class="done">
      <p class="big">🌟 Session finished!</p>
      ${gOdin()}
      <p>That's everything for today. <strong>Stop here</strong>.</p>
      <ul class="gres">${line('Quick recap', entry.warm)}${line('Flashcards known', mix.cards)}${line('Picture labels right', mix.draw)}${line('Mixed quiz', mix.quiz)}${line('Practice (right first time)', mix.prac)}${cur.ids.map(id => line('Exam marks · ' + esc(tname(id)), entry.by[id].exam)).join('')}</ul>
      ${finished ? `<p>🎉 <strong>Test revision done</strong> – every topic on the test has been covered. Good luck in the test!</p>` : ''}
      ${gNextLine(nxt)}
      <a class="btn primary wide" href="#/part/${G.part}">Back to topics</a></div></main>`;
    window.scrollTo(0, 0);
  }
  const gNextLine = nxt => nxt ? `<p class="small">Next time: ${nxt.test ? '📝 test revision on ' + nxt.ids.map(id => esc(tname(id))).join(', ') : nxt.review ? '🔁 a review of weak areas' : nxt.ids.map(id => esc(tname(id))).join(' + ')}</p>` : '<p class="small">That was the last topic! 🏆</p>';
  function gFinishReview(top, g, cur, t1) {
    const W = WK(), keys = cur.rq.concat(cur.rp, cur.rc || [], cur.rd || []), cleared = keys.filter(k => W[k] && W[k].fixed && W[k].fixed >= cur.t0).length;
    const entry = { t0: cur.t0, t1, ids: cur.ids, review: true, rq: cur.res.rquiz || null, rp: cur.res.rprac || null, rc: cur.res.rcards || null, rd: cur.res.rdraw || null, cleared };
    g.log.push(entry); g.cur = null;
    GP.revOnly = []; GP.forceReview = false; saveG(); // the parent's choices are for one review
    touch();
    const left = weakOpen().length, nxt = gUpcoming();
    const line = (lab, v) => v ? `<li>${lab}: <strong>${v[0]} out of ${v[1]}</strong></li>` : '';
    app.innerHTML = top + `<main class="pane"><div class="done">
      <p class="big">🌟 Review finished!</p>
      ${gOdin()}
      <p>That's everything for today. <strong>Stop here</strong>.</p>
      <ul class="gres">${line('Weak flashcards known', entry.rc)}${line('Picture labels right', entry.rd)}${line('Weak questions right', entry.rq)}${line('Weak skills right first time', entry.rp)}</ul>
      <p>${cleared ? `🎉 <strong>${cleared}</strong> weak area${cleared > 1 ? 's' : ''} cleared today!` : 'Anything you got right today is one step closer to being cleared.'}${left ? ` Still to clear: ${left}.` : ' Nothing left to clear!'}</p>
      ${gNextLine(nxt)}
      <a class="btn primary wide" href="#/part/${G.part}">Back to topics</a></div></main>`;
    window.scrollTo(0, 0);
  }

  /* the parent's plan page */
  function viewPlan() {
    const top = topbar('#/parent', 'Progress') + `<div class="sec-h"><span class="sec-h-icon" aria-hidden="true">🔒</span><h1>Plan sessions</h1></div>`;
    const pinBox = (id, label) => `<label class="lbl" for="${id}">${label}</label><input id="${id}" class="spin pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">`;
    if (!GP.pin || (GNEWPIN && GUNLOCK)) {
      app.innerHTML = top + `<main class="pane"><section class="note"><h2>For a parent</h2>
        <p>This page lets you plan the guided sessions: you can put two strong topics together in one 45-minute session, or skip topics. Choose a 4-digit PIN so only you can change the plan. The same PIN is used for every subject.</p>
        ${pinBox('pin1', 'New PIN')}${pinBox('pin2', 'Type it again')}
        <button class="btn primary wide" data-act="gSetPin">Save PIN</button><p class="saved" id="pinmsg" role="status"></p></section></main>`;
      return;
    }
    if (!GUNLOCK) {
      app.innerHTML = top + `<main class="pane"><section class="note"><h2>Parent PIN</h2>
        ${pinBox('pin1', 'Enter the PIN to change the plan')}
        <button class="btn primary wide" data-act="gUnlock">Unlock</button><p class="saved" id="pinmsg" role="status"></p>
        <p class="small">Forgotten it? <button class="linkbtn" data-act="gForgot">Reset the PIN</button> – this resets it for every subject, and clears this subject's Combine, Skip and review choices. Revision progress and weak areas are kept.</p></section></main>`;
      const inp = document.getElementById('pin1');
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ACT.gUnlock(); } });
      setTimeout(() => inp.focus(), 50);
      return;
    }
    const g = GD(), list = gSessions(g.pos);
    const lv = id => { const st = stats(BY[id]), l = level(st); return `<span class="lvl lvl-${l.k}">${l.t}</span>`; };
    app.innerHTML = top + `<main class="pane">
      <section class="note"><h2>How it works</h2>
        <p>Topics are done in this order, one per session. Tick <strong>Combine with next</strong> on a topic your child is strong in to do it together with the next topic in a single session – each part is then half as long (notes${G.half.cards ? `, ${G.half.cards} flashcards` : ''}${G.half.draw ? `, ${G.half.draw} picture to draw` : ''}, a shorter quiz${G.half.prac ? `, ${G.half.prac} practice` : ''} and ${G.half.exam} exam questions per topic). Tick <strong>Skip</strong> to leave a topic out. Changes count from the next session${g.cur ? ' (the session already started keeps its topics)' : ''}.</p>
        <label class="lbl" for="gstartsel">Next session starts at</label>
        <select id="gstartsel" data-gstart="1">${GORDER.map((id, i) => `<option value="${i}" ${i === g.pos ? 'selected' : ''}>${i + 1}. ${esc(tname(id))}</option>`).join('')}${g.pos >= GORDER.length ? '<option selected>All done</option>' : ''}</select></section>
      <h2 class="grp">Topics</h2>
      <div class="ptable">${GORDER.map((id, i) => `<div class="prow gplan${GP.skip.includes(id) ? ' gskip' : ''}"><div class="prow-h"><span>${i + 1}. ${BY[id].icon} ${esc(tname(id))}${BY[id].part !== G.part ? ' <span class="badge pr">IGCSE</span>' : ''}</span>${lv(id)}</div>
        <div class="gchk"><label><input type="checkbox" data-gjoin="${esc(id)}" ${GP.join.includes(id) ? 'checked' : ''} ${i === GORDER.length - 1 ? 'disabled' : ''}> Combine with next</label>
        <label><input type="checkbox" data-gskip="${esc(id)}" ${GP.skip.includes(id) ? 'checked' : ''}> Skip</label></div></div>`).join('')}</div>
      <section class="note"><h2>Review sessions</h2>
        <p>A review session goes back over the ${[G.full.cards && 'flashcards', G.full.draw && 'pictures', 'quiz questions', SECTIONS.some(x => x.practice && x.practice.length) && 'practice skills'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' and $1')} your child got wrong in earlier sessions (${[G.full.cards && 'up to 12 flashcards', G.full.draw && 'up to 2 pictures', 'up to 12 questions', SECTIONS.some(x => x.practice && x.practice.length) && 'up to 6 skills'].filter(Boolean).join(', ')}). Each one is cleared when it has been answered right on two different days.</p>
        <label class="lbl" for="geverysel">How often</label>
        <select id="geverysel" data-gevery="1">${[[0, 'Off – no review sessions'], [2, 'Every 2nd session'], [3, 'Every 3rd session'], [4, 'Every 4th session'], [5, 'Every 5th session'], [6, 'Every 6th session']].map(([v, l]) => `<option value="${v}" ${+GP.every === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
        ${(() => { const W = weakOpen(), tops = [...new Set(W.map(([, w]) => w.s))].sort(gOrd);
          return tops.length ? `<p class="lbl">Topics for the next review</p><p class="small">Tick the topics you want the next review to cover. Leave them all unticked to cover every weak topic. Your ticks are used for one review, then cleared.</p>
            <div class="gchk gcol">${tops.map(id => `<label><input type="checkbox" data-grev="${esc(id)}" ${(GP.revOnly || []).includes(id) ? 'checked' : ''}> ${BY[id].icon} ${esc(tname(id))} <small>(${W.filter(([, w]) => w.s === id).length} weak)</small></label>`).join('')}</div>
            <button class="btn" data-act="gReviewNow">Make the next session a review</button>` : '<p class="small">There are no weak areas yet, so there is nothing to review.</p>'; })()}
        <p class="saved">${gReviewDue() && gReviewPlan() ? '🔁 The next session will be a review.' : ''}</p></section>
      <section class="note"><h2>Topic sessions still to do: ${list.length}</h2>
        <ol class="gsteps">${list.map(x => `<li>${x.ids.map(id => esc(tname(id))).join(' <strong>+</strong> ')}</li>`).join('')}</ol></section>
      <div class="row2"><button class="btn" data-act="gNewPin">Change PIN</button><a class="btn primary" href="#/parent">Done – lock the plan</a></div>
      </main>`;
  }
  function gLogHTML() {
    const g = GD(), log = g.log.slice().reverse().slice(0, 40), next = gUpcoming();
    const fr = v => v ? `${v[0]}/${v[1]}` : '–';
    const HASP = SECTIONS.some(x => x.practice && x.practice.length), HASC = !!G.full.cards;
    const cols = [['Quiz', 'quiz']].concat(HASC ? [['Flashcards', 'cards']] : [], G.full.draw ? [['Drawing', 'draw']] : [], HASP ? [['Practice', 'prac']] : [], [['Exam', 'exam']]);
    const per = (e, k) => e.test && k !== 'exam' ? fr((e.mix || {})[k]) : e.review ? (k === 'quiz' ? fr(e.rq) : k === 'prac' ? fr(e.rp) : k === 'cards' ? fr(e.rc) : k === 'draw' ? fr(e.rd) : '–') : e.ids.map(id => fr((e.by[id] || {})[k])).join(' · ');
    const mins = e => { const m = Math.round((e.t1 - e.t0) / 60000); return m > 180 ? 'Over 2 visits' : m + ' min'; };
    return `<section class="note"><h2>Guided sessions</h2>
      <p>${g.cur ? `<strong>In progress:</strong> ${g.cur.ids.map(id => esc(tname(id))).join(' + ')} (step ${g.cur.i + 1} of ${g.cur.steps.length})` : next ? `<strong>Next session:</strong> ${next.test ? '📝 test revision on ' + next.ids.map(id => esc(tname(id))).join(', ') : next.review ? '🔁 review of weak areas in ' + next.ids.map(id => esc(tname(id))).join(', ') : next.ids.map(id => esc(tname(id))).join(' + ')}` : 'Every topic has been done.'}</p>
      ${log.length ? `<div class="tablewrap"><table class="glog"><thead><tr><th>Date</th><th>Topics</th><th>Time</th><th>Warm-up</th>${cols.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>
        ${log.map(e => `<tr><th scope="row">${new Date(e.t0).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</th><td>${e.test ? '📝 <strong>Test revision:</strong> ' + e.ids.map(id => esc(tname(id))).join(', ') : e.review ? '🔁 <strong>Review:</strong> ' + e.ids.map(id => esc(tname(id))).join(', ') + (e.cleared ? ` <small>(${e.cleared} cleared)</small>` : '') : e.ids.map(id => esc(tname(id))).join(' + ') + (e.ids.length > 1 ? ' <small>(combined)</small>' : '')}</td><td>${mins(e)}</td><td>${fr(e.warm)}</td>${cols.map(c => `<td>${per(e, c[1])}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div><p class="small">Quiz shows the number right${HASC ? ', Flashcards the number known first time' : ''}${G.full.draw ? ', Drawing the labels remembered (ticked by your child)' : ''}${HASP ? ', Practice the number right first time' : ''}. Exam shows the marks saved against the mark schemes. Combined sessions show one score per topic; test revision sessions show one mixed score, and exam marks per topic.</p>` : '<p>No sessions finished yet.</p>'}
      <a class="btn" href="#/plan">🔒 Plan sessions (parent)</a></section>` + gWeakHTML();
  }
  /* the weak areas, by topic, for the Progress page */
  function gWeakHTML() {
    const all = Object.values(WK()).filter(w => weakItem(w));
    if (!all.length) return `<section class="note"><h2>Weak areas</h2><p>None yet. Quiz questions answered wrongly${G.full.cards ? ', flashcards not known first time' : ''}${G.full.draw ? ', pictures with a label missed' : ''}${SECTIONS.some(x => x.practice && x.practice.length) ? ' and practice skills not right first time' : ''} in guided sessions will show here.</p></section>`;
    const tops = [...new Set(all.map(w => w.s))].sort(gOrd);
    return `<section class="note"><h2>Weak areas</h2>
      <p class="small">From the guided sessions. Each one is cleared when it has been answered right on two different days. Review sessions practise them${+GP.every ? ` every ${GP.every}${['th', 'st', 'nd', 'rd'][GP.every] || 'th'} session` : ' (review sessions are turned off on the Plan page)'}.</p>
      ${tops.map(id => {
        const ws = all.filter(w => w.s === id), open = ws.filter(w => !w.fixed), fixed = ws.length - open.length;
        return `<div class="gweak"><h3>${BY[id].icon} ${esc(tname(id))} <small>${open.length} to clear${fixed ? ` · ✓ ${fixed} cleared` : ''}</small></h3>
          ${open.length ? `<ul>${open.map(w => `<li>${WKIND[w.k] || ''}: ${fmt(w.r)} <small>– ${w.days.length ? 'right on 1 of 2 days' : 'not right yet'}${w.n > 1 ? ` · missed ${w.n}×` : ''}</small></li>`).join('')}</ul>` : ''}</div>`;
      }).join('')}</section>`;
  }

  /* ---------- actions ---------- */
  const ACT = {
    mkStart(el) { MK().cur[MKS.s.id] = { lay: el.dataset.lay, lv: MK().lv, i: 0, ord: {}, picks: {}, chk: {}, res: {}, have: {}, t0: now() }; mkGo(0); },
    mkTest() { const m = MK(), d = m.done[MKS.s.id]; m.cur[MKS.s.id] = { again: true, i: 0, have: {}, star: d.star || [] }; mkGo(0); },
    mkNext() {
      const s = MKS.s, cur = MK().cur[s.id];
      if (!cur.again && mkSteps(s, cur.lv)[cur.i][0] === 'check' && s.make.some((p, j) => cur.have[j] == null)) { document.getElementById('mkmsg').textContent = 'Answer for every part first. Tap one button in each box.'; return; }
      mkGo(1);
    },
    mkBack() { mkGo(-1); },
    mkQuit() {
      const m = MK(), again = m.cur[MKS.s.id].again;
      if (!again && !confirm('Start this page again from the beginning?')) return;
      delete m.cur[MKS.s.id]; save(); mkLanding(); window.scrollTo(0, 0);
    },
    mkReveal(el) { el.nextElementSibling.hidden = false; el.hidden = true; },
    mkPick(el) {
      const s = MKS.s, cur = MK().cur[s.id], i = mkSteps(s, cur.lv)[cur.i][1], x = +el.dataset.x, a = cur.picks[i] = cur.picks[i] || [];
      const at = a.indexOf(x); if (at < 0) a.push(x); else a.splice(at, 1);
      el.setAttribute('aria-pressed', at < 0); document.getElementById('mkmsg').textContent = ''; save();
    },
    mkCheck() {
      const s = MKS.s, cur = MK().cur[s.id], i = mkSteps(s, cur.lv)[cur.i][1], a = cur.picks[i] || [], n = s.make[i].keep.length, msg = document.getElementById('mkmsg');
      if (!a.length) { msg.textContent = 'Tap at least one fact first.'; return; }
      if (cur.lv === 1 && a.length !== n) { msg.textContent = `You have picked ${a.length}. Pick ${n}. Tap a fact again to un-pick it.`; return; }
      cur.res[i] = mkFacts(s.make[i]).filter((f, x) => f.key === a.includes(x)).length; cur.chk[i] = 1;
      touch(s); drawMake();
      document.querySelector('.mk-facts').scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
    mkHave(el) { const cur = MK().cur[MKS.s.id]; cur.have[el.dataset.j] = +el.dataset.v; el.parentElement.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === el); b.setAttribute('aria-pressed', b === el); }); document.getElementById('mkmsg').textContent = ''; save(); },
    mkShow() { MK().cur[MKS.s.id].rshow = true; drawMake(); },
    mkRec(el) { const cur = MK().cur[MKS.s.id]; cur.rr[cur.ri] = +el.dataset.v; cur.rshow = false; if (cur.ri + 1 < cur.rq.length) { cur.ri++; mkGo(0); } else mkGo(1); },
    gStart() {
      const g = GD(), next = gUpcoming(); if (!next) return;
      const prev = g.log.length ? g.log[g.log.length - 1].ids : [];
      g.cur = next.test ? { test: true, ids: next.ids, end: g.pos, steps: gTestSteps(next), i: 0, t0: now(), res: {} }
        : next.review ? { review: true, ids: next.ids, rq: next.rq, rp: next.rp, rc: next.rc || [], rd: next.rd || [], end: g.pos, steps: gReviewSteps(next), i: 0, t0: now(), res: {} }
        : { ids: next.ids, end: next.end, steps: gStepsFor(next.ids, prev), i: 0, t0: now(), res: {} };
      save(); viewToday(); window.scrollTo(0, 0);
    },
    dwPh(el) { Speech.stop(); DW.box.dw.ph = el.dataset.ph; save(); drawDw(); window.scrollTo(0, 0); },
    dwLab(el) {
      const h = DW.box.dw.have, j = +el.dataset.j, at = h.indexOf(j);
      if (at < 0) h.push(j); else h.splice(at, 1);
      el.setAttribute('aria-pressed', at < 0); DW.warned = false; document.getElementById('dwmsg').textContent = ''; save();
    },
    dwDone() {
      const d = DW.box.dw, id = DW.pic[0], p = drawOf(DW.pic), got = d.have.length, max = p.labels.length;
      if (!got && !DW.warned) { DW.warned = true; document.getElementById('dwmsg').textContent = 'Tap the labels you got right first. If you got none, tap the button again to carry on.'; return; }
      DW.warned = false; Speech.stop();
      const all = P.draw = P.draw || {}, key = id + '|' + p.t;
      all[key] = { n: ((all[key] || {}).n || 0) + 1, t: now(), got, max };
      if (DW.gw) gWeakMark('d', id, p.t, got === max);
      Object.assign(d, { i: d.i + 1, ph: 'look', have: [], got: d.got + got, max: d.max + max });
      touch(BY[id]); drawDw(); window.scrollTo(0, 0);
    },
    gNext() {
      const cur = GD().cur; if (!cur) return route();
      const st = cur.steps[cur.i];
      if (st.k === 'exam' && !GNOEX && !Object.keys(((cur.res[st.id] || {}).ex) || {}).length) {
        GNOEX = true;
        const m = document.getElementById('gmsg'); if (m) { m.textContent = 'Don\'t forget to open each mark scheme and tap Save my mark. Tap Next again to carry on anyway.'; m.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        return;
      }
      delete cur.dw;
      cur.i = Math.min(cur.i + 1, cur.steps.length - 1); save(); viewToday(); window.scrollTo(0, 0);
    },
    tAll(el) {
      const p = partOf(el.dataset.part), boxes = p.sections.map(s => document.querySelector(`[data-tsel="${s.id}"]`)).filter(Boolean);
      const on = !boxes.every(b => b.checked); boxes.forEach(b => { b.checked = on; });
      document.getElementById('tmsg').textContent = tCountText();
    },
    tSet() {
      const ids = tTicked(), m = document.getElementById('tmsg');
      if (!ids.length) { m.textContent = 'Tick at least one topic first.'; return; }
      const g = GD(), old = TEST();
      g.test = { ids, done: old ? old.done.filter(id => ids.includes(id)) : [], t0: now() };
      save(); viewTest(); window.scrollTo(0, 0);
      document.getElementById('tmsg').textContent = '✓ Set up. Tap Start test revision now (above) to begin.';
    },
    tStart() { // launch the test revision straight from its set-up page
      const g = GD(); if (!TEST()) return;
      if (g.cur && !g.cur.test) {
        if (!confirm('A normal session is half-done. Start test revision instead? The half-done session will start again from its beginning later.')) return;
        g.cur = null;
      }
      if (!g.cur) { const next = gUpcoming(); if (!next || !next.test) return; g.cur = { test: true, ids: next.ids, end: g.pos, steps: gTestSteps(next), i: 0, t0: now(), res: {} }; save(); }
      location.hash = '#/today';
    },
    tStop() {
      if (!confirm('Stop test revision? The normal sessions will carry on where they left off.')) return;
      const g = GD(); delete g.test; if (g.cur && g.cur.test) g.cur = null; // a test session half-done is dropped too
      save(); viewTest(); window.scrollTo(0, 0);
    },
    gRestart() { const g = GD(); g.pos = 0; g.cur = null; save(); viewToday(); },
    gSetPin() {
      const a = document.getElementById('pin1').value.trim(), c = document.getElementById('pin2').value.trim(), m = document.getElementById('pinmsg');
      if (!/^\d{4}$/.test(a)) { m.textContent = 'The PIN must be 4 digits.'; return; }
      if (a !== c) { m.textContent = 'The two PINs are different – try again.'; return; }
      GP.pin = pinHash(a); saveG(); GUNLOCK = true; GNEWPIN = false; viewPlan();
    },
    gUnlock() {
      const inp = document.getElementById('pin1'), m = document.getElementById('pinmsg');
      if (pinHash(inp.value.trim()) === GP.pin) { GUNLOCK = true; viewPlan(); window.scrollTo(0, 0); }
      else { m.textContent = 'That PIN is not right.'; inp.value = ''; inp.focus(); }
    },
    gForgot() {
      if (confirm('Reset the PIN for every subject? This also clears the Combine, Skip and review choices for this subject. Revision progress and weak areas are kept.')) { GP = { pin: '', join: [], skip: [], every: 4, revOnly: [] }; saveG(); viewPlan(); }
    },
    gReviewNow() { GP.forceReview = true; saveG(); const y = window.scrollY; viewPlan(); window.scrollTo(0, y); },
    gNewPin() { GNEWPIN = true; viewPlan(); window.scrollTo(0, 0); },
    cardFlip() { CS.flipped = true; drawCard(); },
    cardYes() { cardMark(true); },
    cardNo() { cardMark(false); },
    cardsAll() { const p = CS.pane; CS = buildCards(CS.secs, 'all'); CS.pane = p; drawCard(); },
    cardsAgain() { const p = CS.pane, m = CS.mode === 'due' ? undefined : CS.mode; CS = buildCards(CS.secs, m); CS.pane = p; drawCard(); },
    pick(el) {
      if (QS.answered) return;
      const i = +el.dataset.i; QS.picked = i;
      recordQ(i === correctIndex(QS.items[QS.i].q));
      drawQ();
    },
    match(el) {
      if (QS.answered) return;
      const m = QS.m, side = el.dataset.side, i = +el.dataset.i;
      if (m.sel == null || m.selSide === side) { m.sel = i; m.selSide = side; return drawQ(); }
      if (m.sel === i) { m.done.push(i); }
      else {
        m.miss++;
        el.classList.add('shake');
        setTimeout(() => { m.sel = null; m.selSide = null; drawQ(); }, 450);
        return;
      }
      m.sel = null; m.selSide = null;
      if (m.done.length === QS.items[QS.i].q.pairs.length) recordQ(m.miss === 0);
      drawQ();
    },
    nextQ() { QS.i++; QS.answered = false; QS.opts = null; QS.m = null; QS.picked = null; drawQ(); window.scrollTo(0, 0); },
    quizAgain() { const p = QS.pane; if (QS.rebuild) QS.rebuild(); else paneQuiz(p, QS.single, QS.single ? null : QS.secs); window.scrollTo(0, 0); },
    quotesQuiz() { const s = BY[location.hash.split('/')[2]]; if (s) { quotesQuiz(document.getElementById('pane'), s); window.scrollTo(0, 0); } },
    peopleQuiz() { const s = BY[location.hash.split('/')[2]]; if (s) { peopleQuiz(document.getElementById('pane'), s); window.scrollTo(0, 0); } },
    tlGame() { tlGameStart(); window.scrollTo(0, 0); },
    tlBack() { paneTimeline(TL.pane, TL.s, TL.s ? null : TL.secs); window.scrollTo(0, 0); },
    tlPick(el) {
      const g = TL.game, i = +el.dataset.i, x = g.pool.find(y => y.i === i);
      if (x === g.order[g.placed]) { g.placed++; g.wrong = null; }
      else { g.miss++; g.wrong = i; }
      drawTlGame();
    },
    srcPick(el) {
      const s = BY[location.hash.split('/')[2]]; if (!s) return;
      const si = +el.dataset.si, qi = +el.dataset.qi, i = +el.dataset.i, q = s.sources[si].questions[qi];
      const id = s.id + '|src|' + q.q, r = P.qres[id] || { right: 0, wrong: 0 }, ok = i === q.answer;
      ok ? r.right++ : r.wrong++; r.last = ok ? 1 : 0; r.t = now(); P.qres[id] = r; touch(s);
      document.getElementById(`sq-${si}-${qi}`).outerHTML = srcQ(s, si, qi, i);
    },
    srcModel(el) { el.nextElementSibling.hidden = false; el.hidden = true; },
    essayStart(el) { essayStart(+el.dataset.i); },
    essayPick(el) {
      const i = +el.dataset.i, key = STEPS[ES.st][0], para = ES.e.paras[ES.p];
      if (i === 0) {
        if (!ES.wrong.length) ES.first++;
        ES.plan[ES.p][key] = para[key][0];
        ES.wrong = []; ES.msg = ''; ES.order = null;
        if (++ES.st > 2) { ES.st = 0; ES.p++; }
      } else { ES.wrong.push(i); ES.msg = (para.why && para.why[key]) || (S.essayHints || {})[key] || STEP_HINT[key]; }
      drawEssay();
    },
    prStart(el) { prStart(+el.dataset.i); },
    prAgain() { prStart(PR.only); },
    prKey(el) { if (PR.cur.input.length < 40) { PR.cur.input += el.dataset.k; PR.cur.msg = ''; drawPr(); } },
    prDel() { PR.cur.input = [...PR.cur.input].slice(0, -1).join(''); drawPr(); },
    prClear() { PR.cur.input = ''; drawPr(); },
    prHint() { PR.cur.hint = true; drawPr(); },
    prCheck() { const c = PR.cur; prMark(prCheck(c.q, c.input)); },
    prPick(el) { const c = PR.cur, k = +el.dataset.i; if (k === c.q.a) { c.picked = k; prMark('right'); } else { c.wrongPick = k; c.picked = k; prMark('wrong'); } },
    prNext() { PR.n++; if (PR.n >= (PR.round || ROUND)) prSummary(); else prNew(); window.scrollTo(0, 0); },
    exMore() { const s = BY[location.hash.split('/')[2]]; if (!s) return; const st = EXQ[s.id]; if (st) st.pos += S.examPick; viewSection(s, 'exam'); window.scrollTo(0, 0); },
    exShow(el) { const box = el.closest('.exq'); box.querySelector('.exa').hidden = false; el.hidden = true; },
    exSave(el) {
      const box = el.closest('.exq'), i = +box.dataset.i;
      const s = BY[box.dataset.s] || BY[location.hash.split('/')[2]]; if (!s) return;
      const e = s.exam[i];
      const max = e.check ? e.points.length : e.marks; // e.check: an essay checklist, scored by points covered
      const got = Math.min(max, box.querySelectorAll('.chks input:checked').length);
      P.exam[s.id] = P.exam[s.id] || {};
      P.exam[s.id][i] = { got, max, t: now() };
      gExamMark(s, i, got, max);
      touch(s);
      box.querySelector('.saved').textContent = `Saved: ${got} out of ${max}${e.check ? ' points' : ''}. ${got === max ? '🌟' : got ? '👍' : 'Have another look at the model answer.'}`;
    },
    spellStart() { const s = BY[location.hash.split('/')[2]]; if (s) spellStart(s); },
    spellCover() { SP.stage = 'write'; SP.attempt = ''; drawSpell(); },
    spellCheck() { const inp = document.getElementById('spin'); SP.attempt = inp ? inp.value : ''; if (!SP.attempt.trim()) { inp && inp.focus(); return; } SP.stage = 'check'; spellRecord(spellSame(SP.attempt, SP.words[SP.i].w)); drawSpell(); },
    spellPaper() { SP.stage = 'paper'; drawSpell(); },
    spellPaperYes() { spellRecord(true); ACT.spellNext(); },
    spellPaperNo() { spellRecord(false); SP.stage = 'look'; drawSpell(); },
    spellRetry() { SP.stage = 'look'; drawSpell(); },
    spellNext() { SP.i++; SP.stage = 'look'; SP.attempt = ''; drawSpell(true); },
    mixAll(el) {
      const p = partOf(el.dataset.part);
      const boxes = p.sections.map(s => document.querySelector(`[data-mix="${s.id}"]`));
      const all = boxes.every(b => b.checked);
      boxes.forEach(b => { b.checked = !all; });
      readMix();
    },
    mixGo(el) {
      readMix();
      if (!SET.mix.length) { document.getElementById('mixmsg').textContent = 'Tick at least one topic first.'; return; }
      location.hash = '#/mix/' + el.dataset.mode;
    },
    set(el) {
      const k = el.dataset.k, v = el.dataset.v;
      SET[k] = (k === 'size' || k === 'spacing') ? +v : v;
      saveSet(); const y = window.scrollY; route(); window.scrollTo(0, y);
    },
    reset() {
      if (confirm('Clear all ' + S.title + ' progress on this device? This cannot be undone.')) { P = blankProgress(); save(); location.hash = '#/'; }
    }
  };
  function readMix() { SET.mix = [...document.querySelectorAll('[data-mix]')].filter(b => b.checked).map(b => b.dataset.mix); saveSet(); }

  document.addEventListener('click', e => {
    const sb = e.target.closest('[data-say]');
    if (sb) { const it = SAY[+sb.dataset.say]; if (it) Speech.say(it.text, sb, it.rate); return; }
    const a = e.target.closest('[data-act]');
    if (a && ACT[a.dataset.act]) { e.preventDefault(); ACT[a.dataset.act](a, e); }
  });
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.set;
    if (k) { SET[k] = k === 'rate' ? +e.target.value : e.target.value; saveSet(); }
    if (e.target.dataset && e.target.dataset.mix) readMix();
    const ds = e.target.dataset || {};
    if (G && ds.tsel) { const m = document.getElementById('tmsg'); if (m) m.textContent = tCountText(); return; }
    if (G && GUNLOCK && (ds.gjoin || ds.gskip || ds.gstart || ds.gevery || ds.grev)) { // the parent's plan page
      if (ds.gstart) { const v = +e.target.value; if (!isNaN(v)) { GD().pos = v; save(); } }
      else if (ds.gevery) { GP.every = +e.target.value || 0; saveG(); }
      else if (ds.grev) { GP.revOnly = (GP.revOnly || []).filter(x => x !== ds.grev); if (e.target.checked) GP.revOnly.push(ds.grev); saveG(); }
      else { const k = ds.gjoin ? 'join' : 'skip', id = ds.gjoin || ds.gskip; GP[k] = GP[k].filter(x => x !== id); if (e.target.checked) GP[k].push(id); saveG(); }
      const y = window.scrollY; viewPlan(); window.scrollTo(0, y);
    }
    if (e.target.dataset && e.target.dataset.pp) {
      const k = e.target.dataset.pp, s = BY[location.hash.split('/')[2]];
      if (e.target.checked) P.past[k] = now(); else delete P.past[k];
      touch(s);
      const c = document.querySelector('.pp-count');
      if (c && s) c.textContent = `${ppDoneCount(s.pastq)} of ${s.pastq.length} done`;
    }
  });

  /* ---------- start ---------- */
  applySettings();
  Speech.init();
  window.addEventListener('hashchange', route);
  route();
})();
