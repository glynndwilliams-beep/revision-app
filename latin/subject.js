/* Latin – subject setup, plus the grammar machine that makes the Practice questions.
   Abingdon teaches Latin from "Latin to GCSE" (Cullen and Taylor) in the Middle School, and the GCSE is
   OCR Latin J282: Language (01), a Prose set text (03) and a Verse set text (05, usually Vergil's Aeneid).
   Latin is written without long marks (macrons), as in the OCR exam papers. Topic content lives in content/*.js */
window.SUBJECT = {
  id: 'latin',
  title: 'Latin',
  icon: '🏛️',
  practiceIcon: '🎯',
  practiceHint: 'The questions are made up fresh every time, so you can practise as much as you like. Say the Latin to yourself, look hard at the ending, then pick an answer. Stuck? Tap Hint.',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'The grammar and vocabulary from **Latin to GCSE** that you need before starting GCSE. Each topic has notes with ending tables, **Practice** drills that are made up fresh every time, flashcards, a quiz, exam-style questions and key spellings. Latin is all about **endings** – the practice drills train your eye to spot them.',
      sections: []
    },
    {
      id: 'gcse', title: 'GCSE', sub: 'OCR Latin J282',
      intro: 'OCR GCSE Latin (J282). **Language** (Component 01, 1 hour 30 minutes): comprehension, an unseen translation, and a choice of grammar questions or English-to-Latin sentences. Two **set texts**: Prose (Component 03) and Verse (Component 05, usually from Vergil\'s Aeneid), each a 1-hour exam with an 8-mark passage analysis and a 10-mark essay. Your teacher will tell you which set texts you are studying – the literature topics here teach the skills for any of them.',
      sections: []
    }
  ],
  diagrams: {},

  /* Read-aloud rules. "-arum" is read as "arum"; Latin words are read by the English voice. */
  speech: function (t) {
    return t.replace(/(^|[\s(“"'/])-([a-z]+)/g, '$1$2')
      .replace(/\bsg\b/g, 'singular').replace(/\bpl\b/g, 'plural')
      .replace(/\b1st\b/g, 'first').replace(/\b2nd\b/g, 'second').replace(/\b3rd\b/g, 'third').replace(/\b4th\b/g, 'fourth').replace(/\b5th\b/g, 'fifth')
      .replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/\//g, ' or ');
  }
};

/* ---------------------------------------------------------------- the grammar machine */
window.LX = (function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  const CASES = ['nominative', 'vocative', 'accusative', 'genitive', 'dative', 'ablative'];
  const NUMS = ['singular', 'plural'];
  const GEN = { m: 'masculine', f: 'feminine', n: 'neuter' };

  /* Build a multiple-choice question for the engine: right answer first, up to 3 wrong ones. */
  function choice(q, right, wrong, steps, hint, say) {
    const opts = [right].concat(shuffle(uniq(wrong).filter(w => w !== right)).slice(0, 3));
    return { type: 'choice', q, options: opts, a: 0, steps, hint, say };
  }

  /* ---------- nouns ---------- */
  // d: 1, 2, '2n', 3, '3n', 4, 5.  st = stem.  i: true for -ium genitive plural.  voc: special vocative.
  const END = {
    1: [['a', 'a', 'am', 'ae', 'ae', 'a'], ['ae', 'ae', 'as', 'arum', 'is', 'is']],
    2: [['us', 'e', 'um', 'i', 'o', 'o'], ['i', 'i', 'os', 'orum', 'is', 'is']],
    '2n': [['um', 'um', 'um', 'i', 'o', 'o'], ['a', 'a', 'a', 'orum', 'is', 'is']],
    3: [['', '', 'em', 'is', 'i', 'e'], ['es', 'es', 'es', 'um', 'ibus', 'ibus']],
    '3n': [['', '', '', 'is', 'i', 'e'], ['a', 'a', 'a', 'um', 'ibus', 'ibus']],
    4: [['us', 'us', 'um', 'us', 'ui', 'u'], ['us', 'us', 'us', 'uum', 'ibus', 'ibus']],
    5: [['es', 'es', 'em', 'ei', 'ei', 'e'], ['es', 'es', 'es', 'erum', 'ebus', 'ebus']]
  };
  const DECL = { 1: '1st declension', 2: '2nd declension', '2n': '2nd declension (neuter)', 3: '3rd declension', '3n': '3rd declension (neuter)', 4: '4th declension', 5: '5th declension' };
  const N = (n, st, d, g, en, o) => Object.assign({ n, st, d, g, en, pl: en + 's' }, o || {});
  const NOUNS = {
    puella: N('puella', 'puell', 1, 'f', 'girl'), femina: N('femina', 'femin', 1, 'f', 'woman'), filia: N('filia', 'fili', 1, 'f', 'daughter'),
    insula: N('insula', 'insul', 1, 'f', 'island'), via: N('via', 'vi', 1, 'f', 'road'), villa: N('villa', 'vill', 1, 'f', 'house'),
    agricola: N('agricola', 'agricol', 1, 'm', 'farmer'), nauta: N('nauta', 'naut', 1, 'm', 'sailor'), regina: N('regina', 'regin', 1, 'f', 'queen'),
    dea: N('dea', 'de', 1, 'f', 'goddess', { pl: 'goddesses' }), unda: N('unda', 'und', 1, 'f', 'wave'), turba: N('turba', 'turb', 1, 'f', 'crowd'),
    servus: N('servus', 'serv', 2, 'm', 'slave'), dominus: N('dominus', 'domin', 2, 'm', 'master'), amicus: N('amicus', 'amic', 2, 'm', 'friend'),
    equus: N('equus', 'equ', 2, 'm', 'horse'), deus: N('deus', 'de', 2, 'm', 'god', { voc: 'deus' }), animus: N('animus', 'anim', 2, 'm', 'mind'),
    murus: N('murus', 'mur', 2, 'm', 'wall'), gladius: N('gladius', 'gladi', 2, 'm', 'sword', { voc: 'gladi' }), filius: N('filius', 'fili', 2, 'm', 'son', { voc: 'fili' }),
    puer: N('puer', 'puer', 2, 'm', 'boy'), ager: N('ager', 'agr', 2, 'm', 'field'), magister: N('magister', 'magistr', 2, 'm', 'teacher'), vir: N('vir', 'vir', 2, 'm', 'man', { pl: 'men' }),
    bellum: N('bellum', 'bell', '2n', 'n', 'war'), templum: N('templum', 'templ', '2n', 'n', 'temple'), donum: N('donum', 'don', '2n', 'n', 'gift'),
    oppidum: N('oppidum', 'oppid', '2n', 'n', 'town'), verbum: N('verbum', 'verb', '2n', 'n', 'word'), auxilium: N('auxilium', 'auxili', '2n', 'n', 'help', { pl: 'helps' }),
    rex: N('rex', 'reg', 3, 'm', 'king'), dux: N('dux', 'duc', 3, 'm', 'leader'), miles: N('miles', 'milit', 3, 'm', 'soldier'), comes: N('comes', 'comit', 3, 'm', 'companion'),
    mater: N('mater', 'matr', 3, 'f', 'mother'), pater: N('pater', 'patr', 3, 'm', 'father'), frater: N('frater', 'fratr', 3, 'm', 'brother'), soror: N('soror', 'soror', 3, 'f', 'sister'),
    homo: N('homo', 'homin', 3, 'm', 'person', { pl: 'people' }), uxor: N('uxor', 'uxor', 3, 'f', 'wife', { pl: 'wives' }), mulier: N('mulier', 'mulier', 3, 'f', 'woman', { pl: 'women' }),
    civis: N('civis', 'civ', 3, 'm', 'citizen', { i: true }), hostis: N('hostis', 'host', 3, 'm', 'enemy', { i: true, pl: 'enemies' }), navis: N('navis', 'nav', 3, 'f', 'ship', { i: true }),
    urbs: N('urbs', 'urb', 3, 'f', 'city', { i: true, pl: 'cities' }), mons: N('mons', 'mont', 3, 'm', 'mountain', { i: true }), nox: N('nox', 'noct', 3, 'f', 'night', { i: true }),
    nomen: N('nomen', 'nomin', '3n', 'n', 'name'), corpus: N('corpus', 'corpor', '3n', 'n', 'body', { pl: 'bodies' }), iter: N('iter', 'itiner', '3n', 'n', 'journey'),
    tempus: N('tempus', 'tempor', '3n', 'n', 'time'), flumen: N('flumen', 'flumin', '3n', 'n', 'river'), opus: N('opus', 'oper', '3n', 'n', 'work', { pl: 'works' }),
    manus: N('manus', 'man', 4, 'f', 'hand'), exercitus: N('exercitus', 'exercit', 4, 'm', 'army', { pl: 'armies' }), impetus: N('impetus', 'impet', 4, 'm', 'attack'),
    portus: N('portus', 'port', 4, 'm', 'harbour'), senatus: N('senatus', 'senat', 4, 'm', 'senate'), metus: N('metus', 'met', 4, 'm', 'fear'),
    res: N('res', 'r', 5, 'f', 'thing'), dies: N('dies', 'di', 5, 'm', 'day'), spes: N('spes', 'sp', 5, 'f', 'hope'), fides: N('fides', 'fid', 5, 'f', 'loyalty', { pl: 'loyalties' })
  };
  const byDecl = ds => Object.values(NOUNS).filter(x => ds.includes(x.d));

  function nounForms(x) {
    const E = END[x.d], out = [];
    for (let k = 0; k < 2; k++) for (let c = 0; c < 6; c++) {
      let f;
      if (k === 0 && c === 0) f = x.n;
      else if (k === 0 && c === 1) f = x.voc || ((x.d === 2 && /us$/.test(x.n)) ? x.st + 'e' : (x.d === 2 || x.d === 3 || x.d === '3n') ? x.n : x.st + E[0][1]);
      else if (k === 0 && c === 2 && x.d === '3n') f = x.n;
      else if (k === 1 && c === 3 && x.i) f = x.st + 'ium';
      else f = x.st + E[k][c];
      out.push({ c, k, g: x.g, f, x });
    }
    return out;
  }
  const caseName = it => CASES[it.c] + ' ' + NUMS[it.k];
  // English meaning of a noun form, e.g. "of the girls"
  function nounEn(it) {
    const w = 'the ' + (it.k ? it.x.pl : it.x.en);
    return [w + ' (subject)', 'O ' + (it.k ? it.x.pl : it.x.en) + '!', w + ' (object)', 'of ' + w, 'to / for ' + w, 'by / with / from ' + w][it.c];
  }
  const ending = it => it.f.startsWith(it.x.st) && it.f !== it.x.n ? '-' + it.f.slice(it.x.st.length) : it.f;
  const CASE_JOB = ['the subject (who or what does the verb)', 'someone being spoken to', 'the object (who or what the verb is done to), or after some prepositions', '"of" – who owns something', '"to" or "for" – often the indirect object', '"by", "with" or "from" – or after some prepositions'];
  const pickNoun = list => pick(list.map(n => typeof n === 'string' ? NOUNS[n] : n));

  // "Which case and number could X be?"
  function nounCase(list, noVoc) {
    const x = pickNoun(list), all = nounForms(x).filter(it => !noVoc || it.c !== 1), it = pick(all);
    const same = all.filter(y => y.f === it.f), ok = new Set(same.map(caseName));
    const wrong = uniq(all.map(caseName)).filter(l => !ok.has(l));
    return choice(`**${it.f}** comes from **${x.n}** (${x.en}). Which case and number could it be?`, caseName(it), wrong,
      [`**${x.n}** is ${DECL[x.d]}.`, `The ending is **${ending(it)}**.`, `**${it.f}** could be: ${[...ok].join(', or ')}.`, same.length > 1 ? 'Several answers are possible from the ending alone – in a sentence, the other words tell you which one it is.' : `The ${CASES[it.c]} is used for ${CASE_JOB[it.c]}.`],
      'Work out which declension the noun is, then look at the ending.');
  }
  // "What is the genitive plural of X?"
  function nounMake(list, noVoc) {
    const x = pickNoun(list), all = nounForms(x).filter(it => !noVoc || it.c !== 1), it = pick(all.filter(y => y.c !== 1));
    const wrong = uniq(all.map(y => y.f)).filter(f => f !== it.f && !all.some(z => z.f === f && caseName(z) === caseName(it)));
    return choice(`What is the **${caseName(it)}** of **${x.n}** (${x.en})?`, it.f, wrong,
      [`**${x.n}** is ${DECL[x.d]}. Its stem is **${x.st}-**.`, `The ${caseName(it)} ending is **${ending(it)}**.`, `So the answer is **${it.f}**.`],
      `Find the stem (${x.st}-), then add the right ending for the ${DECL[x.d]}.`);
  }
  // "What does X mean?"
  function nounMeaning(list) {
    const x = pickNoun(list), all = nounForms(x).filter(it => it.c !== 1), it = pick(all);
    const ok = new Set(all.filter(y => y.f === it.f).map(nounEn));
    const wrong = uniq(all.map(nounEn)).filter(e => !ok.has(e));
    return choice(`What could **${it.f}** mean?`, nounEn(it), wrong,
      [`**${it.f}** comes from **${x.n}**, ${x.en}.`, `The ending **${ending(it)}** shows the ${caseName(it)}.`, `The ${CASES[it.c]} is used for ${CASE_JOB[it.c]}.`],
      'Is it singular or plural? Then think what job the case does.');
  }

  /* ---------- adjectives ---------- */
  // t: '212' (bonus, -a, -um) or '3' (omnis / ingens).  m, f, n = the nominative singulars.  st = stem.
  const A = (m, f, n, st, t, en) => ({ m, f, n, st, t, en });
  const ADJS = {
    bonus: A('bonus', 'bona', 'bonum', 'bon', '212', 'good'), malus: A('malus', 'mala', 'malum', 'mal', '212', 'bad'), magnus: A('magnus', 'magna', 'magnum', 'magn', '212', 'big'),
    parvus: A('parvus', 'parva', 'parvum', 'parv', '212', 'small'), multus: A('multus', 'multa', 'multum', 'mult', '212', 'much, many'), laetus: A('laetus', 'laeta', 'laetum', 'laet', '212', 'happy'),
    altus: A('altus', 'alta', 'altum', 'alt', '212', 'high, deep'), longus: A('longus', 'longa', 'longum', 'long', '212', 'long'), novus: A('novus', 'nova', 'novum', 'nov', '212', 'new'),
    miser: A('miser', 'misera', 'miserum', 'miser', '212', 'miserable'), pulcher: A('pulcher', 'pulchra', 'pulchrum', 'pulchr', '212', 'beautiful'), sacer: A('sacer', 'sacra', 'sacrum', 'sacr', '212', 'sacred'),
    omnis: A('omnis', 'omnis', 'omne', 'omn', '3', 'all, every'), fortis: A('fortis', 'fortis', 'forte', 'fort', '3', 'brave'), tristis: A('tristis', 'tristis', 'triste', 'trist', '3', 'sad'),
    brevis: A('brevis', 'brevis', 'breve', 'brev', '3', 'short'), ingens: A('ingens', 'ingens', 'ingens', 'ingent', '3', 'huge'), audax: A('audax', 'audax', 'audax', 'audac', '3', 'bold'),
    felix: A('felix', 'felix', 'felix', 'felic', '3', 'lucky'), sapiens: A('sapiens', 'sapiens', 'sapiens', 'sapient', '3', 'wise')
  };
  function adjForm(a, c, k, g) {
    if (a.t === '212') {
      if (g === 'f') return k === 0 && c < 2 ? a.f : a.st + END[1][k][c];
      if (g === 'n') return k === 0 && c < 3 ? a.n : a.st + END['2n'][k][c];
      if (k === 0 && c === 0) return a.m;
      if (k === 0 && c === 1) return /us$/.test(a.m) ? a.st + 'e' : a.m;
      return a.st + END[2][k][c];
    }
    if (k === 0) {
      if (c < 2 || (c === 2 && g === 'n')) return g === 'n' ? a.n : a.m;
      return a.st + ['', '', 'em', 'is', 'i', 'i'][c];
    }
    if (g === 'n' && c < 3) return a.st + 'ia';
    return a.st + ['es', 'es', 'es', 'ium', 'ibus', 'ibus'][c];
  }
  // "Which form of bonus agrees with puellas?"
  function agree(nounList, adjList) {
    const x = pickNoun(nounList), a = ADJS[pick(adjList)];
    const all = nounForms(x).filter(it => it.c !== 1), it = pick(all);
    const okForms = new Set(all.filter(y => y.f === it.f).map(y => adjForm(a, y.c, y.k, x.g)));
    const right = adjForm(a, it.c, it.k, x.g);
    const wrong = [];
    ['m', 'f', 'n'].forEach(g => [0, 1].forEach(k => [0, 2, 3, 4, 5].forEach(c => { const f = adjForm(a, c, k, g); if (!okForms.has(f)) wrong.push(f); })));
    const near = shuffle(uniq(wrong)).sort((p, q) => (q.slice(-2) === right.slice(-2)) - (p.slice(-2) === right.slice(-2)));
    return choice(`Which form of **${a.m}** (${a.en}) agrees with **${it.f}**?`, right, near.slice(0, 6),
      [`**${it.f}** is ${caseName(it)}, and **${x.n}** is ${GEN[x.g]}.`, `An adjective must match its noun in **case, number and gender**.`, `The ${GEN[x.g]} ${caseName(it)} of **${a.m}** is **${right}**.`].concat(right.slice(-2) !== it.f.slice(-2) ? ['The endings don’t have to rhyme – they agree, but they come from different declensions.'] : []),
      `First work out the case, number and gender of ${it.f}.`);
  }

  /* ---------- verbs ---------- */
  const PERS = ['I', 'you (sg)', 'he/she', 'we', 'you (pl)', 'they'];
  const PERS_NAME = ['1st person singular (I)', '2nd person singular (you)', '3rd person singular (he/she/it)', '1st person plural (we)', '2nd person plural (you all)', '3rd person plural (they)'];
  const V = (p, c, en, o) => Object.assign({ p: p.split(' '), c, en: en.split(en.includes('|') ? '|' : ' ') }, o || {});
  // c: 1, 2, 3, 4, or 5 (= mixed, like capio).  en: base 3rd-sg past -ing past-participle
  const VERBS = {
    porto: V('porto portare portavi portatum', 1, 'carry carries carried carrying carried'), amo: V('amo amare amavi amatum', 1, 'love loves loved loving loved'),
    voco: V('voco vocare vocavi vocatum', 1, 'call calls called calling called'), paro: V('paro parare paravi paratum', 1, 'prepare prepares prepared preparing prepared'),
    neco: V('neco necare necavi necatum', 1, 'kill kills killed killing killed'), oppugno: V('oppugno oppugnare oppugnavi oppugnatum', 1, 'attack attacks attacked attacking attacked'),
    laudo: V('laudo laudare laudavi laudatum', 1, 'praise praises praised praising praised'), specto: V('specto spectare spectavi spectatum', 1, 'watch watches watched watching watched'),
    navigo: V('navigo navigare navigavi navigatum', 1, 'sail sails sailed sailing sailed', { intr: 1 }), pugno: V('pugno pugnare pugnavi pugnatum', 1, 'fight fights fought fighting fought', { intr: 1 }),
    do: V('do dare dedi datum', 1, 'give gives gave giving given', { short: 1 }), sto: V('sto stare steti statum', 1, 'stand stands stood standing stood', { intr: 1 }),
    moneo: V('moneo monere monui monitum', 2, 'warn warns warned warning warned'), habeo: V('habeo habere habui habitum', 2, 'have has had having had'),
    video: V('video videre vidi visum', 2, 'see sees saw seeing seen'), teneo: V('teneo tenere tenui tentum', 2, 'hold holds held holding held'),
    terreo: V('terreo terrere terrui territum', 2, 'frighten frightens frightened frightening frightened'), iubeo: V('iubeo iubere iussi iussum', 2, 'order orders ordered ordering ordered'),
    moveo: V('moveo movere movi motum', 2, 'move moves moved moving moved'), timeo: V('timeo timere timui -', 2, 'fear fears feared fearing feared'),
    rideo: V('rideo ridere risi risum', 2, 'laugh laughs laughed laughing laughed', { intr: 1 }), maneo: V('maneo manere mansi mansum', 2, 'stay stays stayed staying stayed', { intr: 1 }),
    rego: V('rego regere rexi rectum', 3, 'rule rules ruled ruling ruled'), duco: V('duco ducere duxi ductum', 3, 'lead leads led leading led'),
    mitto: V('mitto mittere misi missum', 3, 'send sends sent sending sent'), dico: V('dico dicere dixi dictum', 3, 'say says said saying said'),
    scribo: V('scribo scribere scripsi scriptum', 3, 'write writes wrote writing written'), lego: V('lego legere legi lectum', 3, 'read reads read reading read'),
    vinco: V('vinco vincere vici victum', 3, 'conquer conquers conquered conquering conquered'), relinquo: V('relinquo relinquere reliqui relictum', 3, 'leave leaves left leaving left'),
    curro: V('curro currere cucurri cursum', 3, 'run runs ran running run', { intr: 1 }), bibo: V('bibo bibere bibi -', 3, 'drink drinks drank drinking drunk'),
    trado: V('trado tradere tradidi traditum', 3, 'hand over|hands over|handed over|handing over|handed over'), peto: V('peto petere petivi petitum', 3, 'seek seeks sought seeking sought'),
    audio: V('audio audire audivi auditum', 4, 'hear hears heard hearing heard'), dormio: V('dormio dormire dormivi dormitum', 4, 'sleep sleeps slept sleeping slept', { intr: 1 }),
    venio: V('venio venire veni ventum', 4, 'come comes came coming come', { intr: 1 }), punio: V('punio punire punivi punitum', 4, 'punish punishes punished punishing punished'),
    invenio: V('invenio invenire inveni inventum', 4, 'find finds found finding found'), custodio: V('custodio custodire custodivi custoditum', 4, 'guard guards guarded guarding guarded'),
    capio: V('capio capere cepi captum', 5, 'take takes took taking taken'), facio: V('facio facere feci factum', 5, 'make makes made making made'),
    iacio: V('iacio iacere ieci iactum', 5, 'throw throws threw throwing thrown'), fugio: V('fugio fugere fugi -', 5, 'flee flees fled fleeing fled', { intr: 1 }),
    accipio: V('accipio accipere accepi acceptum', 5, 'receive receives received receiving received'), conspicio: V('conspicio conspicere conspexi conspectum', 5, 'catch sight of|catches sight of|caught sight of|catching sight of|caught sight of')
  };
  const D = (p, c, en) => V(p, c, en, { dep: 1 });
  const DEPS = {
    conor: D('conor conari conatus|sum', 1, 'try tries tried trying tried'), hortor: D('hortor hortari hortatus|sum', 1, 'encourage encourages encouraged encouraging encouraged'),
    precor: D('precor precari precatus|sum', 1, 'pray prays prayed praying prayed'), miror: D('miror mirari miratus|sum', 1, 'admire admires admired admiring admired'),
    sequor: D('sequor sequi secutus|sum', 3, 'follow follows followed following followed'), loquor: D('loquor loqui locutus|sum', 3, 'speak speaks spoke speaking spoken'),
    proficiscor: D('proficiscor proficisci profectus|sum', 3, 'set out|sets out|set out|setting out|set out'), progredior: D('progredior progredi progressus|sum', 5, 'advance advances advanced advancing advanced'),
    egredior: D('egredior egredi egressus|sum', 5, 'go out|goes out|went out|going out|gone out'), ingredior: D('ingredior ingredi ingressus|sum', 5, 'enter enters entered entering entered'),
    regredior: D('regredior regredi regressus|sum', 5, 'go back|goes back|went back|going back|gone back'), morior: D('morior mori mortuus|sum', 5, 'die dies died dying died'),
    patior: D('patior pati passus|sum', 5, 'suffer suffers suffered suffering suffered')
  };
  Object.values(DEPS).forEach(d => { d.p = d.p.map(x => x.replace('|', ' ')); });
  const CONJ = { 1: '1st conjugation (-are)', 2: '2nd conjugation (-ere, like moneo)', 3: '3rd conjugation (-ere, like rego)', 4: '4th conjugation (-ire)', 5: 'mixed conjugation (like capio)' };
  const PRES = { 1: 'o as at amus atis ant', 2: 'eo es et emus etis ent', 3: 'o is it imus itis unt', 4: 'io is it imus itis iunt', 5: 'io is it imus itis iunt' };
  const IMPS = { 1: 'aba', 2: 'eba', 3: 'eba', 4: 'ieba', 5: 'ieba' };
  const FUT = { 1: 'abo abis abit abimus abitis abunt', 2: 'ebo ebis ebit ebimus ebitis ebunt', 3: 'am es et emus etis ent', 4: 'iam ies iet iemus ietis ient', 5: 'iam ies iet iemus ietis ient' };
  const PRESP = { 1: 'or aris atur amur amini antur', 2: 'eor eris etur emur emini entur', 3: 'or eris itur imur imini untur', 4: 'ior iris itur imur imini iuntur', 5: 'ior eris itur imur imini iuntur' };
  const FUTP = { 1: 'abor aberis abitur abimur abimini abuntur', 2: 'ebor eberis ebitur ebimur ebimini ebuntur', 3: 'ar eris etur emur emini entur', 4: 'iar ieris ietur iemur iemini ientur', 5: 'iar ieris ietur iemur iemini ientur' };
  const sp = s => s.split(' ');
  const root = v => v.p[0].replace(v.dep ? (v.c === 2 ? /eor$/ : (v.c === 4 || v.c === 5) ? /ior$/ : /or$/) : (v.c === 2 ? /eo$/ : (v.c === 4 || v.c === 5) ? /io$/ : /o$/), '');
  const pstem = v => v.p[2].slice(0, -1);
  const ppp = v => v.dep ? v.p[2].split(' ')[0].slice(0, -2) : v.p[3] && v.p[3] !== '-' ? v.p[3].slice(0, -2) : null;
  const ACT_T = ['present', 'imperfect', 'future', 'perfect', 'pluperfect', 'future perfect'];
  const PAS_T = ['present', 'imperfect', 'future', 'perfect', 'pluperfect'];

  function enVerb(v, t, voice, p) {
    const [b, s3, pa, ing, pp] = v.en, P = PERS[p];
    const be = ['am', 'are', 'is', 'are', 'are', 'are'][p], was = ['was', 'were', 'was', 'were', 'were', 'were'][p];
    if (voice === 'passive') return P + ' ' + ({ present: be + ' ' + pp, imperfect: was + ' being ' + pp, future: 'will be ' + pp, perfect: was + ' ' + pp, pluperfect: 'had been ' + pp })[t];
    return P + ' ' + ({ present: p === 2 ? s3 : b, imperfect: was + ' ' + ing, future: 'will ' + b, perfect: pa, pluperfect: 'had ' + pp, 'future perfect': 'will have ' + pp })[t];
  }
  function verbTense(v, t, voice) {
    if (v.irr) return v.irr[t] ? sp(v.irr[t]) : null;
    const r = root(v);
    if (voice === 'passive') {
      const P = ppp(v); if (!P) return null;
      if (t === 'present') return sp(PRESP[v.c]).map(e => r + e);
      if (t === 'imperfect') return 'r ris tur mur mini ntur'.split(' ').map(e => r + IMPS[v.c] + e);
      if (t === 'future') return sp(FUTP[v.c]).map(e => r + e);
      if (t === 'perfect') return ['us sum', 'us es', 'us est', 'i sumus', 'i estis', 'i sunt'].map(e => P + e);
      if (t === 'pluperfect') return ['us eram', 'us eras', 'us erat', 'i eramus', 'i eratis', 'i erant'].map(e => P + e);
      return null;
    }
    const ps = pstem(v);
    if (t === 'present') return sp(PRES[v.c]).map(e => r + e);
    if (t === 'imperfect') return 'm s t mus tis nt'.split(' ').map(e => r + IMPS[v.c] + e);
    if (t === 'future') return sp(FUT[v.c]).map(e => (v.short && v.c === 1 ? r + e.replace(/^a/, 'a') : r + e));
    if (t === 'perfect') return 'i isti it imus istis erunt'.split(' ').map(e => ps + e);
    if (t === 'pluperfect') return 'eram eras erat eramus eratis erant'.split(' ').map(e => ps + e);
    if (t === 'future perfect') return 'ero eris erit erimus eritis erint'.split(' ').map(e => ps + e);
  }
  // every form of a verb, as {f, t, voice, p, en}
  function verbForms(v, tenses, passive) {
    const out = [];
    if (v.dep) { PAS_T.filter(t => tenses.includes(t)).forEach(t => { const fs = verbTense(v, t, 'passive'); if (fs) fs.forEach((f, p) => out.push({ f, t, voice: 'deponent', p, en: enVerb(v, t, 'active', p), v })); }); return out; }
    tenses.forEach(t => { const fs = verbTense(v, t, 'active'); if (fs) fs.forEach((f, p) => out.push({ f, t, voice: 'active', p, en: v.irr ? v.enT[t][p] : enVerb(v, t, 'active', p), v })); });
    if (passive && !v.intr && !v.irr) PAS_T.filter(t => tenses.includes(t)).forEach(t => { const fs = verbTense(v, t, 'passive'); if (fs) fs.forEach((f, p) => out.push({ f, t, voice: 'passive', p, en: enVerb(v, t, 'passive', p), v })); });
    return out;
  }
  // irregular verbs: forms and English written out in full
  const IRR = {
    sum: { p: ['sum', 'esse', 'fui', '-'], name: 'sum (I am)', irr: { present: 'sum es est sumus estis sunt', imperfect: 'eram eras erat eramus eratis erant', future: 'ero eris erit erimus eritis erunt', perfect: 'fui fuisti fuit fuimus fuistis fuerunt' },
      enT: { present: ['I am', 'you (sg) are', 'he/she is', 'we are', 'you (pl) are', 'they are'], imperfect: ['I was', 'you (sg) were', 'he/she was', 'we were', 'you (pl) were', 'they were'], future: ['I will be', 'you (sg) will be', 'he/she will be', 'we will be', 'you (pl) will be', 'they will be'], perfect: ['I have been', 'you (sg) have been', 'he/she has been', 'we have been', 'you (pl) have been', 'they have been'] } },
    possum: { p: ['possum', 'posse', 'potui', '-'], name: 'possum (I can)', irr: { present: 'possum potes potest possumus potestis possunt', imperfect: 'poteram poteras poterat poteramus poteratis poterant', future: 'potero poteris poterit poterimus poteritis poterunt', perfect: 'potui potuisti potuit potuimus potuistis potuerunt' },
      enT: { present: ['I can', 'you (sg) can', 'he/she can', 'we can', 'you (pl) can', 'they can'], imperfect: ['I was able', 'you (sg) were able', 'he/she was able', 'we were able', 'you (pl) were able', 'they were able'], future: ['I will be able', 'you (sg) will be able', 'he/she will be able', 'we will be able', 'you (pl) will be able', 'they will be able'], perfect: ['I have been able', 'you (sg) have been able', 'he/she has been able', 'we have been able', 'you (pl) have been able', 'they have been able'] } },
    eo: { p: ['eo', 'ire', 'ii', 'itum'], name: 'eo (I go)', irr: { present: 'eo is it imus itis eunt', imperfect: 'ibam ibas ibat ibamus ibatis ibant', future: 'ibo ibis ibit ibimus ibitis ibunt', perfect: 'ii isti iit iimus istis ierunt' },
      enT: { present: ['I go', 'you (sg) go', 'he/she goes', 'we go', 'you (pl) go', 'they go'], imperfect: ['I was going', 'you (sg) were going', 'he/she was going', 'we were going', 'you (pl) were going', 'they were going'], future: ['I will go', 'you (sg) will go', 'he/she will go', 'we will go', 'you (pl) will go', 'they will go'], perfect: ['I went', 'you (sg) went', 'he/she went', 'we went', 'you (pl) went', 'they went'] } },
    volo: { p: ['volo', 'velle', 'volui', '-'], name: 'volo (I want)', irr: { present: 'volo vis vult volumus vultis volunt', imperfect: 'volebam volebas volebat volebamus volebatis volebant', future: 'volam voles volet volemus voletis volent', perfect: 'volui voluisti voluit voluimus voluistis voluerunt' },
      enT: { present: ['I want', 'you (sg) want', 'he/she wants', 'we want', 'you (pl) want', 'they want'], imperfect: ['I was wanting', 'you (sg) were wanting', 'he/she was wanting', 'we were wanting', 'you (pl) were wanting', 'they were wanting'], future: ['I will want', 'you (sg) will want', 'he/she will want', 'we will want', 'you (pl) will want', 'they will want'], perfect: ['I wanted', 'you (sg) wanted', 'he/she wanted', 'we wanted', 'you (pl) wanted', 'they wanted'] } },
    nolo: { p: ['nolo', 'nolle', 'nolui', '-'], name: 'nolo (I do not want)', irr: { present: 'nolo nonvis nonvult nolumus nonvultis nolunt', perfect: 'nolui noluisti noluit noluimus noluistis noluerunt' },
      enT: { present: ['I do not want', 'you (sg) do not want', 'he/she does not want', 'we do not want', 'you (pl) do not want', 'they do not want'], perfect: ['I refused', 'you (sg) refused', 'he/she refused', 'we refused', 'you (pl) refused', 'they refused'] } }
  };
  IRR.nolo.irr.present = 'nolo non_vis non_vult nolumus non_vultis nolunt';
  Object.values(IRR).forEach(v => { v.en = []; v.c = 0; });
  const fixSpace = f => f.replace(/_/g, ' ');
  const getVerb = k => VERBS[k] || IRR[k] || DEPS[k];

  function verbPool(keys, tenses, passive, voiceOnly) {
    let all = [];
    keys.forEach(k => { const v = getVerb(k); all = all.concat(verbForms(v, tenses, passive)); });
    all.forEach(it => { it.f = fixSpace(it.f); });
    return voiceOnly ? all.filter(it => it.voice === voiceOnly) : all;
  }
  const tenseLabel = it => (it.voice === 'passive' ? it.t + ' passive' : it.t);
  function vSteps(it) {
    const v = it.v;
    if (v.dep) return [`**${it.f}** comes from the deponent verb **${v.p.join(', ')}** (${v.en[0]}).`, 'Deponent verbs look **passive** but mean something **active**.', `It is ${it.t} tense, ${PERS_NAME[it.p]}.`, `So it means **${it.en}**.`];
    return [v.irr ? `**${it.f}** is part of the irregular verb **${v.p[0]}**, ${v.p[1]}.` : `**${it.f}** comes from **${v.p.join(', ')}** (${v.en[0]}), ${CONJ[v.c]}.`,
      `It is ${tenseLabel(it)} tense, ${PERS_NAME[it.p]}.`, `So it means **${it.en}**.`];
  }
  // "What does X mean?"  (verbs from one verb at a time, so the stem is fixed)
  function verbMeaning(keys, tenses, passive, voiceOnly) {
    const v = getVerb(pick(keys)), all = verbPool([keys.find(k => getVerb(k) === v)], tenses, passive, voiceOnly), it = pick(all);
    const ok = new Set(all.filter(y => y.f === it.f).map(y => y.en));
    const wrong = all.filter(y => !ok.has(y.en)).sort((a, b) => ((b.p === it.p) + (b.t === it.t)) - ((a.p === it.p) + (a.t === it.t)) + (Math.random() - 0.5)).map(y => y.en);
    return choice(`What does **${it.f}** mean?`, it.en, wrong.slice(0, 6), vSteps(it), 'Cover the ending first: who is doing it? Then look in front of the ending for the tense sign.');
  }
  // "How do you say 'they were carrying' in Latin?"
  function verbMake(keys, tenses, passive, voiceOnly) {
    const v = getVerb(pick(keys)), all = verbPool([keys.find(k => getVerb(k) === v)], tenses, passive, voiceOnly), it = pick(all);
    const wrong = all.filter(y => y.f !== it.f && y.en !== it.en).sort((a, b) => ((b.p === it.p) + (b.t === it.t)) - ((a.p === it.p) + (a.t === it.t)) + (Math.random() - 0.5)).map(y => y.f);
    return choice(`Which Latin means **${it.en}**?`, it.f, wrong.slice(0, 6), vSteps(it), `Which person is it? Which tense? Put the right ending on ${v.p[0]}.`);
  }
  // "Which tense is X?"
  function verbTenseQ(keys, tenses, passive) {
    const all = verbPool(keys, tenses, passive), it = pick(all);
    const ok = new Set(all.filter(y => y.f === it.f).map(tenseLabel));
    const labels = uniq(all.map(tenseLabel)).filter(l => !ok.has(l));
    return choice(`Which tense is **${it.f}**?`, tenseLabel(it), labels, vSteps(it), 'Look between the stem and the person ending for the tense sign (-ba-, -bi-, -era-…). Is it the perfect stem?');
  }
  // "Who is doing X?"
  function verbPerson(keys, tenses) {
    const all = verbPool(keys, tenses), it = pick(all);
    const ok = new Set(all.filter(y => y.f === it.f).map(y => PERS_NAME[y.p]));
    return choice(`Who is doing the action in **${it.f}**?`, PERS_NAME[it.p], PERS_NAME.filter(l => !ok.has(l)), vSteps(it), 'The very last letters tell you the person: -o/-m/-i = I, -s = you, -t = he/she, -mus = we, -tis = you all, -nt = they.');
  }
  // "What is the perfect tense of X?" (principal parts)
  function principal(keys) {
    const k = pick(keys), v = VERBS[k], right = v.p[2];
    const others = keys.filter(x => x !== k).map(x => VERBS[x].p[2]);
    const fakes = [root(v) + 'avi', root(v) + 'ui', root(v) + 'ivi', root(v) + 'i', v.p[0] + 'vi'].filter(f => f !== right);
    return choice(`**${v.p[0]}, ${v.p[1]}** means "I ${v.en[0]}". What is its **perfect** (3rd principal part)?`, right, shuffle(fakes).slice(0, 2).concat(shuffle(others).slice(0, 1)),
      [`The principal parts are **${v.p.join(', ')}**.`, `The perfect is **${right}** = "I ${v.en[2]}".`, `Its perfect stem is **${pstem(v)}-**.`],
      v.c === 1 && /avi$/.test(right) ? 'Most 1st conjugation verbs follow the same pattern.' : 'This one has to be learned – say the four principal parts aloud like a chant.');
  }

  /* ---------- tables (pronouns etc.) ---------- */
  // rows: { m: [nom acc gen dat abl, nom acc gen dat abl (plural)], f: […], n: […] }
  const C5 = ['nominative', 'accusative', 'genitive', 'dative', 'ablative'];
  function tableItems(name, T, en) {
    const out = [];
    Object.keys(T).forEach(g => sp(T[g]).forEach((f, i) => { if (f !== '-') out.push({ f, c: C5[i % 5], k: i < 5 ? 'singular' : 'plural', g, name, en }); }));
    return out;
  }
  const tLabel = it => (it.g === 'x' ? '' : GEN[it.g] + ' ') + it.c + ' ' + it.k;
  function tableCase(name, T, intro) {
    const all = tableItems(name, T), it = pick(all), ok = new Set(all.filter(y => y.f === it.f).map(tLabel));
    return choice(`**${it.f}** is a form of **${name}**${intro ? ' (' + intro + ')' : ''}. Which of these could it be?`, tLabel(it), uniq(all.map(tLabel)).filter(l => !ok.has(l)),
      [`**${it.f}** could be: ${[...ok].join(', or ')}.`, 'Learn the table as a chant, going down each column.'], 'Say the table to yourself until you reach the word.');
  }
  function tableMake(name, T, intro) {
    const all = tableItems(name, T), it = pick(all);
    const wrong = uniq(all.map(y => y.f)).filter(f => f !== it.f && !all.some(z => z.f === f && tLabel(z) === tLabel(it)));
    return choice(`What is the **${tLabel(it)}** of **${name}**${intro ? ' (' + intro + ')' : ''}?`, it.f, wrong, [`The ${tLabel(it)} is **${it.f}**.`, 'Learn the table as a chant, going down each column.'], 'Say the table to yourself until you reach the right box.');
  }

  /* ---------- word lists ---------- */
  // vocab: [latin, english, group]
  function vocabQ(list, dir) {
    const parts = m => m.replace(/[?()]/g, '').split(/[,;\/]\s*/).map(w => w.trim().replace(/^(I|to) /, '')).filter(Boolean);
    const it = pick(list), mine = parts(it[1]), same = list.filter(x => x[2] === it[2] && x[0] !== it[0] && !parts(x[1]).some(w => mine.includes(w)));
    if (dir === 'en') return choice(`Which Latin word means **${it[1]}**?`, it[0], same.map(x => x[0]), [`**${it[0]}** = ${it[1]}.`], 'Think of an English word that comes from it.');
    return choice(`What does **${it[0]}** mean?`, it[1], same.map(x => x[1]), [`**${it[0]}** = ${it[1]}.`].concat(it[3] ? ['Memory hook: ' + it[3]] : []), it[3] ? 'Think of an English word that comes from it.' : 'Say it aloud – does it sound like an English word?');
  }
  // bank items: { q, a, wrong: [...], steps: [...] }  – hand-written questions, picked at random
  function bankQ(bank) {
    const it = pick(bank);
    return choice(it.q, it.a, it.wrong, it.steps || [it.why || ''], it.hint || 'Find the main verb first, then its subject.');
  }
  // bank items labelled with a kind: "Which construction is this?"
  function kindQ(bank, kinds, ask) {
    const it = pick(bank);
    return choice(`${ask || 'What kind of clause or phrase is in bold?'} ${it.la}`, it.kind, kinds.filter(k => k !== it.kind), [`It is **${it.kind}**.`, it.why, it.en ? 'Translation: ' + it.en : ''].filter(Boolean), it.hint || 'Look at the word that starts the clause, and at the verb inside it – is it subjunctive or infinitive?');
  }

  return { pick, shuffle, uniq, choice, CASES, NUMS, GEN, NOUNS, byDecl, nounForms, nounCase, nounMake, nounMeaning, ADJS, adjForm, agree, VERBS, IRR, DEPS, getVerb, PRESP, IMPS, CONJ, PERS_NAME, verbForms, verbTense, verbPool, verbMeaning, verbMake, verbTenseQ, verbPerson, principal, root, pstem, ppp, enVerb, PERS, tableCase, tableMake, tableItems, vocabQ, bankQ, kindQ };
})();
