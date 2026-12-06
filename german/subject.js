/* German – subject setup, plus the grammar machine that makes the Practice questions (window.DX).
   Abingdon's GCSE is Cambridge IGCSE (9–1) German 7159: Paper 1 Listening, Paper 2 Reading, Paper 3 Speaking,
   Paper 4 Writing, 25% each. His exams (2029) use the syllabus for 2028–2030 and its vocabulary list.
   Cambridge only gives past papers to schools, so this subject has no past-papers list.
   «…» marks German: it is shown in its own colour and read aloud by a German voice (see S.lang in shared/engine.js).
   Topic content lives in content/*.js */
window.SUBJECT = {
  id: 'german',
  title: 'German',
  icon: '🇩🇪',
  lang: { code: 'de-DE', name: 'German', rate: 0.9, test: '«Hallo! Ich heiße Max. Wie geht es dir?» This is how German will sound.' },
  practiceIcon: '🎯',
  tabLabels: {
    sources: ['Reading practice', 'Reading', '🔍'],
    words: ['Key words', 'Words', '🔤'],
    exam: ['Speaking & writing', 'Speak/Write', '🗣️']
  },
  hints: {
    sources: 'Read the German slowly – tap the speaker to hear it. Look for words you know and words that look like English, then answer the questions.',
    exam: 'Say your answer out loud, or write it on paper. Then tick off what you included.'
  },
  practiceHint: 'The questions are made up fresh every time, so you can practise as much as you like. Tap the speaker to hear the German. Stuck? Tap Hint.',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'The German you need before GCSE: talking about yourself, your family, where you live, school, free time, food and holidays, and the grammar that holds it together. Every topic has notes, flashcards, a quiz, key words (tap to hear them in German) and speaking and writing tasks. Grammar topics have **Practice** drills made up fresh every time.',
      sections: []
    },
    {
      id: 'gcse', title: 'GCSE', sub: 'Cambridge IGCSE 7159',
      intro: 'Cambridge IGCSE (9–1) German 7159. Four papers, each worth **25%**: **Listening** (about 50 minutes, all multiple choice), **Reading** (1 hour, all multiple choice), **Speaking** (about 10 minutes: one role play and two conversations) and **Writing** (1 hour: a form, an 80–90 word task, and a 130–140 word email, letter, article or blog). No dictionaries. The topics follow the syllabus’s five topic areas, then the grammar and exam skills for top grades.',
      sections: []
    }
  ],
  diagrams: {},

  /* Read-aloud rules for the English parts. */
  speech: function (t) {
    return t.replace(/\bsg\b/g, 'singular').replace(/\bpl\b/g, 'plural').replace(/\bacc\b/g, 'accusative').replace(/\bdat\b/g, 'dative')
      .replace(/\bm\/f\/n\b/g, 'masculine, feminine, neuter').replace(/_{3,}/g, ' blank ').replace(/\s\/\s/g, ' or ').replace(/→/g, ' becomes ')
      .replace(/\+/g, ' plus ').replace(/=/g, ' means ');
  }
};

/* ---------------------------------------------------------------- the grammar machine */
window.DX = (function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const de = s => '«' + s + '»';

  /* A multiple-choice question for the engine: right answer first, up to 3 wrong ones. */
  function choice(q, right, wrong, steps, hint, say) {
    const opts = [right].concat(shuffle(uniq(wrong).filter(w => w !== right)).slice(0, 3));
    return { type: 'choice', q, options: opts, a: 0, steps, hint, say };
  }

  /* ---------- verbs ---------- */
  const PERS = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];  // index 5 = they
  const SUBJ = [[0, 'ich'], [1, 'du'], [2, 'er'], [2, 'Max'], [2, 'meine Freundin'], [2, 'meine Schwester'], [3, 'wir'], [4, 'ihr'], [5, 'meine Eltern']];
  const PNAME = ['ich (I)', 'du (you, one friend)', 'er/sie/es (he/she/it)', 'wir (we)', 'ihr (you, friends)', 'sie/Sie (they / you, polite)'];
  function regular(inf) {
    const st = inf.replace(/e?n$/, '');
    const e = /([td]|[^aeioulrhmn][mn])$/.test(st) ? 'e' : '';
    const du = /[sßzx]$/.test(st) ? st + 't' : st + e + 'st';
    return [st + 'e', du, st + e + 't', inf, st + e + 't', inf];
  }
  // inf, English, rest of a sample sentence, past participle, auxiliary (h/s), imperfect stem (strong verbs) or '' (weak), present forms that change
  const VERBS = [
    ['spielen', 'to play', 'Fußball', 'gespielt', 'h'], ['wohnen', 'to live', 'in Berlin', 'gewohnt', 'h'],
    ['machen', 'to do / make', 'die Hausaufgaben', 'gemacht', 'h'], ['kaufen', 'to buy', 'ein T-Shirt', 'gekauft', 'h'],
    ['hören', 'to listen to', 'Musik', 'gehört', 'h'], ['lernen', 'to learn', 'Deutsch', 'gelernt', 'h'],
    ['kochen', 'to cook', 'das Abendessen', 'gekocht', 'h'], ['arbeiten', 'to work', 'im Garten', 'gearbeitet', 'h'],
    ['besuchen', 'to visit', 'das Museum', 'besucht', 'h'], ['tanzen', 'to dance', 'auf der Party', 'getanzt', 'h'],
    ['fahren', 'to go (by vehicle)', 'nach Berlin', 'gefahren', 's', 'fuhr', ['fährst', 'fährt']],
    ['essen', 'to eat', 'eine Pizza', 'gegessen', 'h', 'aß', ['isst', 'isst']],
    ['lesen', 'to read', 'ein Buch', 'gelesen', 'h', 'las', ['liest', 'liest']],
    ['sehen', 'to see / watch', 'einen Film', 'gesehen', 'h', 'sah', ['siehst', 'sieht']],
    ['sprechen', 'to speak', 'Deutsch', 'gesprochen', 'h', 'sprach', ['sprichst', 'spricht']],
    ['nehmen', 'to take', 'den Bus', 'genommen', 'h', 'nahm', ['nimmst', 'nimmt']],
    ['schlafen', 'to sleep', 'sehr lange', 'geschlafen', 'h', 'schlief', ['schläfst', 'schläft']],
    ['treffen', 'to meet', 'Freunde', 'getroffen', 'h', 'traf', ['triffst', 'trifft']],
    ['tragen', 'to wear', 'eine Jacke', 'getragen', 'h', 'trug', ['trägst', 'trägt']],
    ['gehen', 'to go (on foot)', 'ins Kino', 'gegangen', 's', 'ging'],
    ['kommen', 'to come', 'nach Hause', 'gekommen', 's', 'kam'],
    ['trinken', 'to drink', 'Wasser', 'getrunken', 'h', 'trank'],
    ['schreiben', 'to write', 'eine E-Mail', 'geschrieben', 'h', 'schrieb'],
    ['bleiben', 'to stay', 'zu Hause', 'geblieben', 's', 'blieb'],
    ['fliegen', 'to fly', 'nach Spanien', 'geflogen', 's', 'flog']
  ].map(v => {
    const o = { inf: v[0], en: v[1], rest: v[2], pp: v[3], aux: v[4], strong: v[5] || '', pres: regular(v[0]) };
    if (v[6]) { o.pres[1] = v[6][0]; o.pres[2] = v[6][1]; o.change = true; }
    return o;
  });
  const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
  const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];
  const MODALS = [
    ['können', 'can', ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], 'konnte'],
    ['müssen', 'must / have to', ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], 'musste'],
    ['wollen', 'want to', ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], 'wollte'],
    ['dürfen', 'may / be allowed to', ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], 'durfte'],
    ['sollen', 'should', ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'], 'sollte'],
    ['möchten', 'would like to', ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'], '']
  ];
  const IRR = { sein: SEIN, haben: HABEN };
  const subj = () => pick(SUBJ);
  const ending = p => ['-e', '-st', '-t', '-en', '-t', '-en'][p];

  /* Present tense: fill the gap. kind: 'reg' (regular only), 'all' (adds the stem-changers), 'sein' (sein and haben). */
  function present(kind) {
    const [p, s] = subj();
    if (kind === 'sein') {
      const inf = pick(['sein', 'haben']), f = IRR[inf];
      const rest = inf === 'sein' ? pick(['sehr müde', 'vierzehn Jahre alt', 'in der Schule', 'sehr sportlich']) : pick(['einen Hund', 'blaue Augen', 'Hunger', 'zwei Brüder']);
      return choice(`Fill the gap: ${de(cap(s) + ' ___ ' + rest + '.')} (${de(inf)})`, f[p], f.concat(inf === 'sein' ? ['seid', 'sein'] : ['habt', 'hat']),
        [`The subject is ${de(s)} – that is ${PNAME[p]}.`, `${de(inf)} is irregular: ${f.map((x, i) => PERS[i] + ' ' + x).map(de).join(', ')}.`, `So: ${de(cap(s) + ' ' + f[p] + ' ' + rest + '.')}`],
        `Who is the subject? Find the ${de(inf)} form for ${PNAME[p]}.`);
    }
    const pool = kind === 'reg' ? VERBS.filter(v => !v.strong) : VERBS.filter(v => !v.strong || v.change || Math.random() < .4);
    const v = pick(pool), f = v.pres[p];
    const wrong = v.pres.slice();
    if (v.change) wrong.push(regular(v.inf)[p]);
    const steps = [`The subject is ${de(s)} – that is ${PNAME[p]}, so the ending is ${ending(p)}.`];
    if (v.change && (p === 1 || p === 2)) steps.push(`${de(v.inf)} changes its vowel for du and er/sie/es: ${de('du ' + v.pres[1])}, ${de('er ' + v.pres[2])}.`);
    steps.push(`So: ${de(cap(s) + ' ' + f + ' ' + v.rest + '.')} – ${v.en.replace(/^to /, '')}.`);
    return choice(`Fill the gap: ${de(cap(s) + ' ___ ' + v.rest + '.')} (${de(v.inf)})`, f, wrong, steps, `Who is doing it? ${de(s)} = ${PNAME[p]}.`);
  }

  /* Modal verbs: the modal changes, the other verb goes to the END as an infinitive. */
  function modal() {
    const [p, s] = subj(), m = pick(MODALS), v = pick(VERBS);
    const right = cap(s) + ' ' + m[2][p] + ' ' + v.rest + ' ' + v.inf + '.';
    const wrong = [cap(s) + ' ' + m[2][p] + ' ' + v.inf + ' ' + v.rest + '.', cap(s) + ' ' + m[2][p] + ' ' + v.rest + ' ' + v.pres[p] + '.',
      cap(s) + ' ' + m[2][(p + 3) % 6] + ' ' + v.rest + ' ' + v.inf + '.', cap(s) + ' ' + m[0] + ' ' + v.rest + ' ' + v.inf + '.'];
    return choice(`Add ${de(m[0])} (${m[1]}): ${de(cap(s) + ' ' + v.pres[p] + ' ' + v.rest + '.')}`, de(right), wrong.map(de),
      [`The modal verb ${de(m[0])} goes second and matches ${de(s)}: ${de(m[2][p])}.`, `The other verb goes to the END, unchanged: ${de(v.inf)}.`, `So: ${de(right)}`],
      'With a modal verb, where does the second verb go?');
  }

  /* Perfect tense: haben or sein + past participle at the end. */
  function perfect() {
    const [p, s] = subj(), v = pick(VERBS), aux = v.aux === 's' ? SEIN : HABEN, other = v.aux === 's' ? HABEN : SEIN;
    const right = cap(s) + ' ' + aux[p] + ' ' + v.rest + ' ' + v.pp + '.';
    const badpp = v.strong ? 'ge' + v.inf.replace(/en$/, '') + 't' : 'ge' + v.inf.replace(/^ge/, '');
    const wrong = [cap(s) + ' ' + other[p] + ' ' + v.rest + ' ' + v.pp + '.', cap(s) + ' ' + aux[p] + ' ' + v.pp + ' ' + v.rest + '.',
      cap(s) + ' ' + aux[p] + ' ' + v.rest + ' ' + badpp + '.', cap(s) + ' ' + aux[(p + 2) % 6] + ' ' + v.rest + ' ' + v.pp + '.'];
    return choice(`Put it in the perfect tense: ${de(cap(s) + ' ' + v.pres[p] + ' ' + v.rest + '.')}`, de(right), wrong.map(de),
      [v.aux === 's' ? `${de(v.inf)} is a verb of movement (or change), so it takes ${de('sein')}: ${de(s + ' ' + aux[p])}.` : `${de(v.inf)} takes ${de('haben')}: ${de(s + ' ' + aux[p])}.`,
        `The past participle goes to the END: ${de(v.pp)}.`, `So: ${de(right)}`],
      `Does ${de(v.inf)} take haben or sein? Where does the participle go?`);
  }

  /* Is it haben or sein? */
  function auxiliary() {
    const v = pick(VERBS);
    return choice(`Perfect tense: does ${de(v.inf)} (${v.en}) take ${de('haben')} or ${de('sein')}?`, v.aux === 's' ? de('sein') : de('haben'), [de('haben'), de('sein')],
      [v.aux === 's' ? `${de(v.inf)} means moving from A to B (or staying: ${de('bleiben')}), so it takes ${de('sein')}: ${de('ich bin ' + v.pp)}.` : `${de(v.inf)} is not a verb of movement, so it takes ${de('haben')}: ${de('ich habe ' + v.pp)}.`],
      'Is it a verb of movement from one place to another?');
  }

  /* Future (werden + infinitive) or conditional (würde + infinitive). */
  function future(cond) {
    const [p, s] = subj(), v = pick(VERBS), aux = cond ? WUERDE : WERDEN;
    const right = cap(s) + ' ' + aux[p] + ' ' + v.rest + ' ' + v.inf + '.';
    const wrong = [cap(s) + ' ' + aux[p] + ' ' + v.inf + ' ' + v.rest + '.', cap(s) + ' ' + (cond ? WERDEN : WUERDE)[p] + ' ' + v.rest + ' ' + v.inf + '.',
      cap(s) + ' ' + aux[(p + 2) % 6] + ' ' + v.rest + ' ' + v.inf + '.', cap(s) + ' ' + aux[p] + ' ' + v.rest + ' ' + v.pres[p] + '.'];
    const what = cond ? 'would' : 'will';
    return choice(cond ? `Change it to say what ${what.toUpperCase()} happen: ${de(cap(s) + ' ' + v.pres[p] + ' ' + v.rest + '.')}` : `Put it in the future: ${de(cap(s) + ' ' + v.pres[p] + ' ' + v.rest + '.')}`, de(right), wrong.map(de),
      [cond ? `The conditional (would) = ${de('würde')} + infinitive.` : `The future (will) = ${de('werden')} + infinitive.`,
        `${de(s)} → ${de(aux[p])}, and the infinitive ${de(v.inf)} goes to the END.`, `So: ${de(right)}`],
      cond ? `Use the right form of ${de('würde')}, and send the infinitive to the end.` : `Use the right form of ${de('werden')}, and send the infinitive to the end.`);
  }

  /* Imperfect (simple past) – the tense of stories and of war/hatte/konnte. */
  function imperfect() {
    const [p, s] = pick([[0, 'ich'], [2, 'er'], [2, 'sie'], [3, 'wir']]);
    const r = Math.random();
    if (r < .35) {  // war / hatte / modals
      const x = pick([['sein', 'war', SEIN], ['haben', 'hatte', HABEN]].concat(MODALS.filter(m => m[3]).map(m => [m[0], m[3], m[2]])));
      const f = p === 3 ? (x[1] === 'war' ? 'waren' : x[1] + 'n') : x[1];
      return choice(`Which is the imperfect (simple past) of ${de(s + ' ' + x[2][p])}?`, de(s + ' ' + f),
        [de(s + ' ' + x[2][p]), de(s + ' ' + (x[1] === 'war' ? 'wart' : x[1] + 'st')), de(s + ' ' + (x[0] === 'sein' ? 'seinte' : x[0] === 'haben' ? 'habte' : 'ge' + x[1].replace(/te$/, 't'))), de(s + ' ' + (p === 3 ? x[1] : x[1] + 'n'))],
        [`${de(x[0])} → ${de('ich ' + x[1])} in the imperfect.`, p === 3 ? `For ${de('wir')} add -n or -en: ${de('wir ' + f)}.` : `${de('ich')} and ${de('er/sie/es')} have the same form: ${de(s + ' ' + f)}.`]);
    }
    const v = pick(VERBS);
    let f;
    if (v.strong) f = p === 3 ? v.strong + 'en' : v.strong;
    else { const st = v.inf.replace(/en$/, ''), e = /[td]$/.test(st) ? 'e' : ''; f = st + e + (p === 3 ? 'ten' : 'te'); }
    const weakish = v.inf.replace(/en$/, '') + (p === 3 ? 'ten' : 'te');
    const wrong = [v.pres[p], (v.aux === 's' ? SEIN : HABEN)[p] + ' ' + v.pp, v.strong ? weakish : 'ge' + v.inf.replace(/en$/, '') + 't', v.strong ? v.strong + 'te' : v.inf.replace(/en$/, '') + 'st'];
    return choice(`Which is the imperfect (simple past) of ${de(s + ' ' + v.pres[p])}?`, de(s + ' ' + f), wrong.map(w => de(s + ' ' + w)),
      [v.strong ? `${de(v.inf)} is a strong verb: its imperfect stem is ${de(v.strong)}.` : `${de(v.inf)} is a weak (regular) verb: stem + ${de('-te')}.`,
        `So: ${de(s + ' ' + f)} (${de(s + ' ' + (v.aux === 's' ? SEIN : HABEN)[p] + ' … ' + v.pp)} is the perfect tense, not the imperfect).`]);
  }

  /* ---------- nouns, articles and cases ---------- */
  // German, gender, English
  const NOUNS = [['Hund', 'm', 'dog'], ['Bruder', 'm', 'brother'], ['Freund', 'm', 'friend (boy)'], ['Ball', 'm', 'ball'], ['Computer', 'm', 'computer'], ['Rucksack', 'm', 'rucksack'], ['Tisch', 'm', 'table'], ['Apfel', 'm', 'apple'],
    ['Katze', 'f', 'cat'], ['Schwester', 'f', 'sister'], ['Freundin', 'f', 'friend (girl)'], ['Tasche', 'f', 'bag'], ['Jacke', 'f', 'jacket'], ['Uhr', 'f', 'watch / clock'], ['Lampe', 'f', 'lamp'], ['Banane', 'f', 'banana'],
    ['Pferd', 'n', 'horse'], ['Kind', 'n', 'child'], ['Buch', 'n', 'book'], ['Fahrrad', 'n', 'bike'], ['Handy', 'n', 'mobile phone'], ['Auto', 'n', 'car'], ['Haus', 'n', 'house'], ['Heft', 'n', 'exercise book']];
  const G = { m: 0, f: 1, n: 2 }, GN = ['masculine', 'feminine', 'neuter'];
  const ART = {
    nom: { def: ['der', 'die', 'das'], ind: ['ein', 'eine', 'ein'], neg: ['kein', 'keine', 'kein'] },
    acc: { def: ['den', 'die', 'das'], ind: ['einen', 'eine', 'ein'], neg: ['keinen', 'keine', 'kein'] },
    dat: { def: ['dem', 'der', 'dem'], ind: ['einem', 'einer', 'einem'], neg: ['keinem', 'keiner', 'keinem'] }
  };
  const FRAMES = {
    nom: [['def', '___ {N} ist sehr schön.', 'The noun is the subject (doing the verb), so it is nominative.'], ['ind', 'Das ist ___ {N}.', 'After „das ist“ the noun is nominative.']],
    acc: [['ind', 'Ich habe ___ {N}.', 'After „haben“ the noun is the object, so it is accusative.'], ['def', 'Ich sehe ___ {N}.', 'The noun is the object of „sehen“, so it is accusative.'],
      ['neg', 'Ich habe ___ {N}.', '„kein“ = no / not a. After „haben“ it is accusative.', 'no / not a'], ['def', 'Ich suche ___ {N}.', 'The noun is the object of „suchen“ (to look for), so it is accusative.']],
    dat: [['def', 'Ich spiele mit ___ {N}.', '„mit“ always takes the dative.'], ['ind', 'Ich gehe mit ___ {N} in die Stadt.', '„mit“ always takes the dative.'], ['def', 'Das Geschenk ist von ___ {N}.', '„von“ always takes the dative.']]
  };
  function gender() {
    const n = pick(NOUNS), g = G[n[1]];
    return choice(`${de('der')}, ${de('die')} or ${de('das')}? ${de('___ ' + n[0])} (${n[2]})`, de(['der', 'die', 'das'][g] + ' ' + n[0]), ['der', 'die', 'das'].map(a => de(a + ' ' + n[0])),
      [`${de(n[0])} is ${GN[g]}: ${de(['der', 'die', 'das'][g] + ' ' + n[0])}.`, n[1] === 'f' && /e$|in$/.test(n[0]) ? 'Nouns ending in -e or -in are usually feminine.' : 'Learn every noun with its der, die or das.']);
  }
  function articles(cases) {
    const cs = pick(cases || ['nom', 'acc', 'dat']), fr = pick(FRAMES[cs]), n = pick(NOUNS), g = G[n[1]];
    const right = ART[cs][fr[0]][g];
    const pool = uniq(['nom', 'acc', 'dat'].flatMap(c => ART[c][fr[0]]));
    return choice(`Fill the gap: ${de(fr[1].replace('{N}', n[0]))} (${n[2]}${fr[3] ? ' – ' + fr[3] : ''})`, de(right), pool.map(de),
      [`${de(n[0])} is ${GN[g]} (${de(['der', 'die', 'das'][g])}).`, fr[2].replace(/„([^“]+)“/g, (m, x) => de(x)), `${cs === 'nom' ? 'Nominative' : cs === 'acc' ? 'Accusative' : 'Dative'} ${GN[g]}: ${de(right)}.`],
      `Is ${de(n[0])} der, die or das? Then: which case?`);
  }

  /* Adjective endings after der/ein words. */
  const ADJ = [['groß', 'big'], ['klein', 'small'], ['neu', 'new'], ['alt', 'old'], ['rot', 'red'], ['schön', 'beautiful'], ['lustig', 'funny'], ['schwarz', 'black']];
  const AEND = {
    def: { nom: ['e', 'e', 'e'], acc: ['en', 'e', 'e'], dat: ['en', 'en', 'en'] },
    ind: { nom: ['er', 'e', 'es'], acc: ['en', 'e', 'es'], dat: ['en', 'en', 'en'] }
  };
  function adjEnding() {
    const kind = pick(['def', 'ind']), cs = pick(['nom', 'acc', 'dat']), n = pick(NOUNS), g = G[n[1]], a = pick(ADJ);
    const art = ART[cs][kind][g], e = AEND[kind][cs][g];
    const frame = { nom: kind === 'def' ? '{A} ist toll.' : 'Das ist {A}.', acc: 'Ich habe {A}.', dat: 'Ich spiele mit {A}.' }[cs];
    const gap = frame.replace('{A}', art + ' ' + a[0] + '___ ' + n[0]);
    return choice(`Which ending? ${de(cap(gap))} (${a[1]})`, de(a[0] + e), ['e', 'en', 'er', 'es'].map(x => de(a[0] + x)),
      [`${de(n[0])} is ${GN[g]}, and the case is ${cs === 'nom' ? 'nominative' : cs === 'acc' ? 'accusative' : 'dative (after „mit“)'.replace(/„([^“]+)“/, (m, x) => de(x))}.`,
        kind === 'def' ? `After ${de('der/die/das')}-type words the ending is ${de('-e')} or ${de('-en')}.` : `After ${de('ein')}-type words, where ${de('ein')} has no ending of its own, the adjective shows the gender: ${de('-er')} (m), ${de('-es')} (n).`,
        `So: ${de(art + ' ' + a[0] + e + ' ' + n[0])}.`], 'Which gender, which case – and is it a der-word or an ein-word?');
  }

  /* ---------- word order ---------- */
  const TIMES = ['Am Wochenende', 'Heute', 'Morgen', 'Nach der Schule', 'Am Montag', 'Im Sommer', 'Jeden Tag', 'Am Abend'];
  function inversion() {
    const [p, s] = subj(), v = pick(VERBS), t = pick(TIMES);
    const right = `${t} ${v.pres[p]} ${s} ${v.rest}.`;
    const wrong = [`${t} ${s} ${v.pres[p]} ${v.rest}.`, `${t} ${s} ${v.rest} ${v.pres[p]}.`, `${t} ${v.pres[p]} ${v.rest} ${s}.`];
    return choice(`The sentence starts with a time phrase. Which is right?`, de(right), wrong.map(de),
      ['The verb is always the SECOND idea in a German sentence.', `The time phrase ${de(t)} is idea 1, so the verb comes next, then the subject: ${de(right)}`],
      'Count the ideas: where must the verb go?');
  }
  // main clause, subordinate clause (subject, verb, rest), English
  const CLAUSES = [
    ['Ich bleibe zu Hause', 'ich', 'bin', 'müde', 'I am tired'], ['Ich mag Mathe', 'der Lehrer', 'ist', 'sehr nett', 'the teacher is very nice'],
    ['Ich spiele gern Tennis', 'es', 'macht', 'Spaß', 'it is fun'], ['Wir fahren nach Spanien', 'das Wetter', 'ist', 'dort heiß', 'the weather is hot there'],
    ['Ich esse keinen Fisch', 'ich', 'finde', 'ihn ekelhaft', 'I find it disgusting'], ['Ich gehe früh ins Bett', 'ich', 'habe', 'morgen eine Prüfung', 'I have a test tomorrow'],
    ['Meine Schwester ist glücklich', 'sie', 'hat', 'einen Hund', 'she has a dog'], ['Ich lerne Deutsch', 'ich', 'will', 'in Berlin wohnen', 'I want to live in Berlin']
  ];
  function subordinate() {
    const c = pick(CLAUSES), conj = pick(['weil', 'weil', 'dass']);
    if (conj === 'dass') {
      const right = `Ich denke, dass ${c[1]} ${c[3]} ${c[2]}.`;
      return choice(`Which is right? (I think that ${c[4]})`, de(right), [`Ich denke, dass ${c[1]} ${c[2]} ${c[3]}.`, `Ich denke, dass ${c[2]} ${c[1]} ${c[3]}.`, `Ich denke dass, ${c[1]} ${c[3]} ${c[2]}.`].map(de),
        [`${de('dass')} (that) sends the verb to the END of its clause.`, `So: ${de(right)} – and a comma comes before ${de('dass')}.`], `What does ${de('dass')} do to the verb?`);
    }
    const right = `${c[0]}, weil ${c[1]} ${c[3]} ${c[2]}.`;
    return choice(`Join them with ${de('weil')} (because): ${de(c[0] + '.')} ${de(cap(c[1]) + ' ' + c[2] + ' ' + c[3] + '.')}`, de(right),
      [`${c[0]}, weil ${c[1]} ${c[2]} ${c[3]}.`, `${c[0]}, weil ${c[2]} ${c[1]} ${c[3]}.`, `${c[0]} weil, ${c[1]} ${c[3]} ${c[2]}.`].map(de),
      [`${de('weil')} sends the verb to the END of its clause: ${de('… weil ' + c[1] + ' ' + c[3] + ' ' + c[2])}.`, `Put a comma before ${de('weil')}.`], `What does ${de('weil')} do to the verb?`);
  }

  /* ---------- vocabulary, listening, numbers and time ---------- */
  const sec = id => { for (const p of window.SUBJECT.parts) for (const s of p.sections) if (s.id === id) return s; return null; };
  const wordsOf = ids => ids.flatMap(id => (sec(id) || {}).words || []).filter(w => w.def);
  const en = w => w.def.replace(/\*\*/g, '').replace(/\.$/, '');
  function meaning(ids) {
    const ws = wordsOf(ids), w = pick(ws), r = Math.random();
    const others = shuffle(ws.filter(x => x !== w)).slice(0, 6);
    if (r < .4) return choice(`What does ${de(w.w)} mean?`, en(w), others.map(en), [`${de(w.w)} = ${en(w)}.`].concat(w.tip ? [w.tip] : []));
    if (r < .7) return choice(`How do you say **${en(w)}** in German?`, de(w.w), others.map(x => de(x.w)), [`${en(w)} = ${de(w.w)}.`].concat(w.tip ? [w.tip] : []));
    return choice('🎧 Tap the speaker and listen. What does the German word mean?', en(w), others.map(en), [`You heard ${de(w.w)} = ${en(w)}.`], 'Listen again – does it sound like an English word?', de(w.w) + ' … ' + de(w.w) + ' … ');
  }
  const ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function numDe(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return (n % 10 ? (n % 10 === 1 ? 'ein' : ONES[n % 10]) + 'und' : '') + TENS[Math.floor(n / 10)];
    if (n < 1000) return (Math.floor(n / 100) === 1 ? 'ein' : ONES[Math.floor(n / 100)]) + 'hundert' + (n % 100 ? numDe(n % 100) : '');
    return (Math.floor(n / 1000) === 1 ? 'ein' : numDe(Math.floor(n / 1000))) + 'tausend' + (n % 1000 ? numDe(n % 1000) : '');
  }
  function number(max) {
    const n = 13 + Math.floor(Math.random() * ((max || 99) - 12));
    const flip = n < 100 && n % 10 && n > 20 ? (n % 10) * 10 + Math.floor(n / 10) : n + 10;
    return choice('🎧 Tap the speaker and listen. Which number is it?', String(n), [String(flip), String(n + 1), String(n - 1), String(n + 10), String(n - 10)].filter(x => +x > 0),
      [`You heard ${de(numDe(n))} = ${n}.`, n > 20 && n % 10 && n < 100 ? `German says the units first: ${de(numDe(n % 10 === 1 ? 1 : n % 10).replace(/^eins$/, 'ein') + 'und' + TENS[Math.floor(n / 10)])} = “${n % 10}-and-${Math.floor(n / 10) * 10}”.` : 'Listen for the -zehn (teen), -zig (tens) and hundert.'],
      'In German, 47 is said “seven-and-forty”.', de(numDe(n)) + ' … ' + de(numDe(n)) + ' … ');
  }
  function clock() {
    const h = 1 + Math.floor(Math.random() * 12), next = h % 12 + 1, m = pick([0, 15, 30, 45, 10, 20, 40, 50, 5]);
    const say = m === 0 ? `Es ist ${numDe(h).replace(/^eins$/, 'ein')} Uhr.` : m === 15 ? `Es ist Viertel nach ${numDe(h)}.` : m === 30 ? `Es ist halb ${numDe(next)}.` : m === 45 ? `Es ist Viertel vor ${numDe(next)}.`
      : m < 30 ? `Es ist ${numDe(m)} nach ${numDe(h)}.` : `Es ist ${numDe(60 - m)} vor ${numDe(next)}.`;
    const t = (hh, mm) => hh + ':' + String(mm).padStart(2, '0');
    const right = t(h, m), wrong = m === 30 ? [t(next, 30), t(h, 0), t(next, 0)] : [t(h, (m + 30) % 60), t(next, m), t(h === 1 ? 12 : h - 1, m), t(h, 60 - m === 60 ? 15 : 60 - m)];
    return choice('🎧 Tap the speaker and listen. What time is it?', right, wrong,
      [`You heard ${de(say)}`, m === 30 ? `${de('halb ' + numDe(next))} means half TO ${next} – so it is ${right}, not ${t(next, 30)}!` : `${de('nach')} = past, ${de('vor')} = to, ${de('Viertel')} = quarter, ${de('halb')} = half TO the next hour.`],
      'Careful: „halb drei“ means half past TWO.', de(say) + ' … ' + de(say));
  }

  return { pick, shuffle, choice, de, VERBS, NOUNS, present, modal, perfect, auxiliary, future, imperfect, gender, articles, adjEnding, inversion, subordinate, meaning, number, clock, numDe, sec };
})();
