/* Latin – GCSE (OCR J282), part 1: the forms of words (accidence) beyond Year 9.
   Same format as ks3-1.js. */
(function (secs) {
  const L = window.LX, pick = L.pick, shuffle = L.shuffle;
  const G = 'Language: forms of words';
  const TR = ['porto', 'voco', 'laudo', 'specto', 'neco', 'oppugno', 'paro', 'moneo', 'habeo', 'video', 'teneo', 'terreo', 'iubeo', 'moveo', 'rego', 'duco', 'mitto', 'dico', 'scribo', 'vinco', 'relinquo', 'trado', 'audio', 'punio', 'invenio', 'custodio', 'capio', 'facio', 'iacio', 'accipio', 'conspicio'];
  const DEP = ['conor', 'hortor', 'precor', 'sequor', 'loquor', 'proficiscor', 'progredior', 'egredior', 'ingredior', 'regredior', 'morior', 'patior'];

  /* ---------- comparison of adjectives ---------- */
  // [positive, comparative, superlative, English, English comparative, English superlative]
  const COMP = [['altus', 'altior', 'altissimus', 'high', 'higher', 'highest'], ['longus', 'longior', 'longissimus', 'long', 'longer', 'longest'], ['fortis', 'fortior', 'fortissimus', 'brave', 'braver', 'bravest'],
    ['felix', 'felicior', 'felicissimus', 'lucky', 'luckier', 'luckiest'], ['laetus', 'laetior', 'laetissimus', 'happy', 'happier', 'happiest'], ['clarus', 'clarior', 'clarissimus', 'famous', 'more famous', 'most famous'],
    ['miser', 'miserior', 'miserrimus', 'miserable', 'more miserable', 'most miserable'], ['pulcher', 'pulchrior', 'pulcherrimus', 'beautiful', 'more beautiful', 'most beautiful'],
    ['facilis', 'facilior', 'facillimus', 'easy', 'easier', 'easiest'], ['celer', 'celerior', 'celerrimus', 'quick', 'quicker', 'quickest'], ['saevus', 'saevior', 'saevissimus', 'savage', 'more savage', 'most savage'],
    ['bonus', 'melior', 'optimus', 'good', 'better', 'best'], ['malus', 'peior', 'pessimus', 'bad', 'worse', 'worst'], ['magnus', 'maior', 'maximus', 'big', 'bigger', 'biggest'],
    ['parvus', 'minor', 'minimus', 'small', 'smaller', 'smallest'], ['multus', 'plus', 'plurimus', 'much', 'more', 'most']];
  function compQ() {
    const a = pick(COMP), k = pick([0, 1, 2]), f = a[k];
    const M = [a[3], a[4], a[5] + ' / very ' + (a[0] === 'multus' ? 'many' : a[3])], right = M[k];
    const wrong = [0, 1, 2].filter(j => j !== k).map(j => M[j]).concat(shuffle(COMP.filter(x => x !== a)).slice(0, 2).map(x => [x[3], x[4], x[5]][k]));
    return L.choice(`What does **${f}** mean?`, right, wrong, [`**${a[0]}, ${a[1]}, ${a[2]}** = ${a[3]}, ${a[4]}, ${a[5]}.`, k === 1 ? 'Comparatives end in **-ior** (neuter -ius) and go like 3rd declension nouns.' : k === 2 ? 'Superlatives end in **-issimus**, **-errimus** or **-illimus**, and go like bonus.' : 'This is the ordinary (positive) form.'].concat(['bonus', 'malus', 'magnus', 'parvus', 'multus'].includes(a[0]) ? ['This one is **irregular** – learn it by heart.'] : []), 'Look for -ior (more) or -issimus (most / very).');
  }
  const ADV = [['laete', 'happily'], ['celeriter', 'quickly'], ['fortiter', 'bravely'], ['bene', 'well'], ['male', 'badly'], ['diu', 'for a long time'], ['facile', 'easily'], ['audacter', 'boldly'],
    ['ferociter', 'fiercely'], ['crudeliter', 'cruelly'], ['lente', 'slowly'], ['misere', 'miserably'], ['saeve', 'savagely'], ['tacite', 'silently'], ['magnopere', 'greatly'], ['celerrime', 'very quickly'],
    ['fortissime', 'very bravely'], ['optime', 'very well'], ['melius', 'better'], ['maxime', 'very much, especially'], ['primum', 'first'], ['postremo', 'finally']];

  /* ---------- pronoun tables ---------- */
  const HIC = { m: 'hic hunc huius huic hoc hi hos horum his his', f: 'haec hanc huius huic hac hae has harum his his', n: 'hoc hoc huius huic hoc haec haec horum his his' };
  const ILLE = { m: 'ille illum illius illi illo illi illos illorum illis illis', f: 'illa illam illius illi illa illae illas illarum illis illis', n: 'illud illud illius illi illo illa illa illorum illis illis' };
  const IPSE = { m: 'ipse ipsum ipsius ipsi ipso ipsi ipsos ipsorum ipsis ipsis', f: 'ipsa ipsam ipsius ipsi ipsa ipsae ipsas ipsarum ipsis ipsis', n: 'ipsum ipsum ipsius ipsi ipso ipsa ipsa ipsorum ipsis ipsis' };
  const IDEM = { m: 'idem eundem eiusdem eidem eodem eidem eosdem eorundem eisdem eisdem', f: 'eadem eandem eiusdem eidem eadem eaedem easdem earundem eisdem eisdem', n: 'idem idem eiusdem eidem eodem eadem eadem eorundem eisdem eisdem' };

  /* ---------- participles ---------- */
  const PRP = { 1: 'ans', 2: 'ens', 3: 'ens', 4: 'iens', 5: 'iens' };
  function partQ() {
    if (Math.random() < 0.25) { // deponent perfect participle: active meaning
      const v = L.DEPS[pick(DEP)], f = L.ppp(v) + 'us', b = v.en[0];
      return L.choice(`What does **${f}** mean?`, 'having ' + v.en[4], ['having been ' + v.en[4], v.en[3], 'about to ' + b], [`**${v.p.join(', ')}** is deponent (${b}).`, 'The perfect participle of a deponent verb is **active**: "having …ed".', `So **${f}** = having ${v.en[4]}.`], 'Is the verb deponent? If so, the perfect participle has an active meaning.');
    }
    const v = L.VERBS[pick(TR)], r = L.root(v), P = L.ppp(v), b = v.en[0], pl = Math.random() < 0.35;
    const forms = [[r + (pl ? PRP[v.c].slice(0, -1) + 'tes' : PRP[v.c]), v.en[3], 'present participle (…ing)'], [P + (pl ? 'i' : 'us'), 'having been ' + v.en[4], 'perfect passive participle (having been …ed)'], [P + (pl ? 'uri' : 'urus'), 'about to ' + b, 'future participle (about to …)']];
    const it = pick(forms);
    return L.choice(`What does **${it[0]}** mean? (from ${v.p.join(', ')})`, it[1], forms.filter(x => x !== it).map(x => x[1]).concat(['having ' + v.en[4]]),
      [`**${it[0]}** is a ${it[2]}.`, 'Present: -ns, -ntis (portans). Perfect passive: from the 4th principal part (portatus). Future: -urus (portaturus).', `So it means **${it[1]}**.`],
      'Look at the ending: -ns / -nt- = present; -tus / -sus = perfect; -urus = future.');
  }

/* ================================================================ G1 Nouns 4 & 5 */
secs.push({
  id: 'g-nouns45', group: G, icon: '✋', title: '4th and 5th declensions, and every noun ending',
  notes: [
    { h: '4th declension: manus (hand)',
      p: ['4th declension nouns end in **-us** like servus, but their genitive is **-us** too: **manus, manus** (f.). Most are masculine; **manus** and **domus** are feminine.'],
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nominative', 'manus', 'manus'], ['Accusative', 'manum', 'manus'], ['Genitive', 'manus', 'manuum'], ['Dative', 'manui', 'manibus'], ['Ablative', 'manu', 'manibus']] },
      tip: 'Learn nouns with their genitive. **exercitus, exercitus** (army) is 4th; **servus, servi** is 2nd. The genitive tells you which!' },
    { h: '5th declension: res (thing)',
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nominative', 'res', 'res'], ['Accusative', 'rem', 'res'], ['Genitive', 'rei', 'rerum'], ['Dative', 'rei', 'rebus'], ['Ablative', 're', 'rebus']] },
      p2: ['Only a few nouns: **res** (thing, matter, affair), **dies** (day), **spes** (hope), **fides** (loyalty, trust). **res** has many translations: **res publica** = the state; **res adversae** = bad luck.'] },
    { h: 'Common 4th declension nouns',
      list: ['**exercitus** – army', '**impetus** – attack', '**manus** – hand; also a band of men', '**metus** – fear', '**portus** – harbour', '**senatus** – senate', '**domus** – house, home (mixes 2nd and 4th: domi = at home, domum = homewards, domo = from home)'] },
    { h: 'Every ending at a glance',
      table: { head: ['Ending', 'Could be…'], rows: [['-a', '1st nom/abl sg; neuter nom/acc pl'], ['-ae', '1st gen/dat sg, nom pl'], ['-i', '2nd gen sg, nom pl; 3rd dat sg'], ['-o', '2nd dat/abl sg'], ['-um', '2nd acc sg; 2nd neuter nom/acc sg; 3rd gen pl; 4th acc sg'], ['-us', '2nd nom sg; 3rd neuter (corpus); 4th nom/gen sg, nom/acc pl'], ['-is', '1st/2nd dat/abl pl; 3rd gen sg'], ['-es', '3rd nom/acc pl; 5th nom sg, nom/acc pl'], ['-em', '3rd/5th acc sg'], ['-e', '3rd/5th abl sg; 2nd vocative sg'], ['-ibus / -ebus', 'dat/abl pl'], ['-arum / -orum / -uum / -erum', 'genitive plural']] },
      tip: 'If an ending could be several cases, the **verb** and the **sense** decide. Is there already a subject? Then a second -i or -ae word is probably genitive or dative.' }
  ],
  practice: [
    { title: '4th and 5th: which case?', gen: () => L.nounCase(['manus', 'exercitus', 'impetus', 'portus', 'senatus', 'res', 'dies', 'spes'], true) },
    { title: '4th and 5th: make the form', gen: () => L.nounMake(['manus', 'exercitus', 'impetus', 'portus', 'res', 'dies', 'spes'], true) },
    { title: 'All five declensions', gen: () => L.nounCase(['puella', 'nauta', 'servus', 'puer', 'bellum', 'rex', 'miles', 'nomen', 'corpus', 'urbs', 'manus', 'exercitus', 'res', 'dies'], true) },
    { title: 'What does it mean?', gen: () => L.nounMeaning(['manus', 'exercitus', 'impetus', 'res', 'dies', 'spes', 'rex', 'corpus', 'servus', 'puella']) }
  ],
  cards: [
    { q: 'Give the singular of manus.', a: 'manus, manum, manus, manui, manu.' },
    { q: 'Give the plural of manus.', a: 'manus, manus, manuum, manibus, manibus.' },
    { q: 'Give the singular of res.', a: 'res, rem, rei, rei, re.' },
    { q: 'Give the plural of res.', a: 'res, res, rerum, rebus, rebus.' },
    { q: 'How can you tell exercitus (4th) from servus (2nd)?', a: 'The genitive: exercitus, exercitus vs servus, servi.' },
    { q: 'What does **res publica** mean?', a: 'The state, the republic.' },
    { q: 'What could **impetus** be?', a: 'Nominative or genitive singular, or nominative or accusative plural.' },
    { q: 'What does **diebus** mean?', a: 'To / for / by / with the days (dative or ablative plural).' },
    { q: 'What does **domi** mean?', a: 'At home (locative).' }
  ],
  quiz: [
    { q: 'What case is **manu**?', options: ['Ablative singular', 'Dative singular', 'Nominative plural', 'Genitive plural'], answer: 0, explain: 'manus, manum, manus, manui, **manu**.' },
    { q: 'What is the genitive singular of **dies**?', options: ['diei', 'dii', 'dies', 'diis'], answer: 0, explain: '5th declension: dies, diem, **diei**, diei, die.' },
    { q: 'What does **exercitum** mean?', options: ['The army (object)', 'Of the armies', 'The armies', 'To the army'], answer: 0, explain: 'Accusative singular: -um.' },
    { type: 'tf', q: '**manus** is feminine.', answer: true, explain: 'Most 4th declension nouns are masculine, but manus and domus are feminine.' },
    { type: 'match', q: 'Match the genitive plural to its noun.', pairs: [['rerum', 'res'], ['manuum', 'manus'], ['militum', 'miles'], ['servorum', 'servus']], explain: '-erum = 5th, -uum = 4th, -um = 3rd, -orum = 2nd.' },
    { q: 'What does **senatus populusque Romanus** (SPQR) mean?', options: ['The senate and the Roman people', 'The Roman senate\'s people', 'The senate or the Roman people', 'The senators of the Roman people'], answer: 0, explain: '-que = and.' }
  ],
  exam: [
    { q: 'Translate into English: **exercitus Romanus impetum in hostes fecit.**', marks: 3, points: ['exercitus Romanus = the Roman army', 'impetum fecit = made an attack / attacked', 'in hostes = on / against the enemy'], model: 'The Roman army made an attack on the enemy.' },
    { q: 'Give the case of each word and explain why: **multos dies spe magna exspectabant.** (a) **dies** (b) **spe**', marks: 4, points: ['dies: accusative plural', 'accusative of time – "for many days"', 'spe: ablative singular', 'ablative of manner – "with great hope"'], model: 'dies is accusative because it shows how long ("for many days"). spe is ablative because it shows how they waited ("with great hope").' }
  ],
  words: [
    { w: 'exercitus', syl: 'ex-er-ci-tus', say: 'ex, er, kit, us', def: 'army (4th declension).', tip: 'Like an army **exercise**.' },
    { w: 'senate', syl: 'sen-ate', say: 'sen, it', def: 'The council of Rome (senatus).', tip: 'From **senex** = old man.' }
  ]
});

/* ================================================================ G2 Adjectives, comparison, adverbs */
secs.push({
  id: 'g-adj', group: G, icon: '📈', title: 'Adjectives, comparison and adverbs',
  notes: [
    { h: '3rd declension adjectives',
      p: ['Some adjectives go like 3rd declension nouns. Most have the same form for masculine and feminine.'],
      table: { head: ['Case', 'm. / f.', 'neuter', 'm. / f. plural', 'neuter plural'], rows: [['Nominative', 'omnis', 'omne', 'omnes', 'omnia'], ['Accusative', 'omnem', 'omne', 'omnes', 'omnia'], ['Genitive', 'omnis', 'omnis', 'omnium', 'omnium'], ['Dative', 'omni', 'omni', 'omnibus', 'omnibus'], ['Ablative', 'omni', 'omni', 'omnibus', 'omnibus']] },
      p2: ['Others have one nominative for all genders: **ingens, ingentis** (huge), **audax, audacis** (bold), **felix, felicis** (lucky), **sapiens, sapientis** (wise).'],
      tip: 'The ablative singular of these adjectives ends in **-i**, not -e: **omni**.' },
    { h: 'Comparatives and superlatives',
      table: { head: ['Positive', 'Comparative', 'Superlative'], rows: [['altus – high', 'altior – higher', 'altissimus – highest, very high'], ['fortis – brave', 'fortior – braver', 'fortissimus – bravest, very brave'], ['miser – miserable', 'miserior', 'miserrimus'], ['facilis – easy', 'facilior', 'facillimus']] },
      list: ['Comparatives end in **-ior** (neuter **-ius**) and decline like **3rd declension** nouns: altior, altioris.', 'Superlatives end in **-issimus** (or -errimus / -illimus) and decline like **bonus**.', '**quam** after a comparative = "than": **altior quam murus** = higher than the wall.', '**quam** + superlative = "as … as possible": **quam celerrime** = as quickly as possible.'] },
    { h: 'Irregular comparison – learn these!',
      table: { head: ['Positive', 'Comparative', 'Superlative'], rows: [['bonus – good', 'melior – better', 'optimus – best'], ['malus – bad', 'peior – worse', 'pessimus – worst'], ['magnus – big', 'maior – bigger', 'maximus – biggest'], ['parvus – small', 'minor – smaller', 'minimus – smallest'], ['multus – much', 'plus – more', 'plurimus – most']] },
      tip: 'English words help: **ameliorate** (make better), **pessimist**, **major**, **minimum**, **plural**.' },
    { h: 'Adverbs',
      p: ['Adverbs describe **how** something is done. They don\'t change their endings.'],
      list: ['From bonus-type adjectives: add **-e**: laetus → **laete** (happily), miser → **misere**.', 'From 3rd declension adjectives: add **-iter** (or -ter): fortis → **fortiter** (bravely), celer → **celeriter**, audax → **audacter**.', 'Superlative adverbs end **-issime**: **celerrime** = very quickly.', 'Irregular: **bene** (well), **male** (badly), **diu** (for a long time), **magnopere** (greatly).'] }
  ],
  practice: [
    { title: 'Comparatives and superlatives', gen: compQ },
    { title: '3rd declension adjectives agree', gen: () => L.agree(['puella', 'servus', 'bellum', 'rex', 'mater', 'nomen', 'urbs', 'manus', 'res'], ['omnis', 'fortis', 'tristis', 'brevis', 'ingens', 'audax', 'felix']) },
    { title: 'Adverbs', gen: () => L.vocabQ(ADV.map(x => [x[0], x[1], 'adv'])) }
  ],
  cards: [
    { q: 'How do comparatives end?', a: '-ior (masculine/feminine), -ius (neuter); they decline like 3rd declension nouns.' },
    { q: 'How do superlatives end?', a: '-issimus (or -errimus, -illimus); they decline like bonus.' },
    { q: 'Give the comparison of bonus.', a: 'bonus, melior, optimus.' },
    { q: 'Give the comparison of malus.', a: 'malus, peior, pessimus.' },
    { q: 'Give the comparison of magnus.', a: 'magnus, maior, maximus.' },
    { q: 'Give the comparison of parvus.', a: 'parvus, minor, minimus.' },
    { q: 'What does **quam celerrime** mean?', a: 'As quickly as possible.' },
    { q: 'How do you make an adverb from fortis?', a: 'Add -iter: fortiter = bravely.' },
    { q: 'What does **omnia** mean?', a: 'All things, everything (neuter plural of omnis).' },
    { q: 'What is the ablative singular of ingens?', a: 'ingenti.' }
  ],
  quiz: [
    { q: 'What does **fortissimus** mean?', options: ['Very brave / bravest', 'Braver', 'Bravely', 'Strength'], answer: 0, explain: '-issimus = superlative.' },
    { q: 'What does **melior** mean?', options: ['Better', 'Best', 'Good', 'Worse'], answer: 0, explain: 'bonus, melior, optimus.' },
    { q: 'What does **laete** mean?', options: ['Happily', 'Happy', 'Happier', 'Happiness'], answer: 0, explain: 'Adverbs from -us adjectives end in -e.' },
    { q: 'Translate: **Marcus altior est quam Quintus.**', options: ['Marcus is taller than Quintus', 'Marcus is as tall as Quintus', 'Marcus is the tallest', 'Quintus is taller than Marcus'], answer: 0, explain: 'altior = comparative; quam = than.' },
    { type: 'match', q: 'Match the irregular superlatives.', pairs: [['optimus', 'best'], ['pessimus', 'worst'], ['maximus', 'biggest'], ['minimus', 'smallest']], explain: 'English: optimist, pessimist, maximum, minimum.' },
    { type: 'tf', q: '**omnibus** is the dative or ablative plural of omnis.', answer: true, explain: 'An old bus was "for all" – omnibus!' },
    { q: 'Which adjective agrees with **urbem**?', options: ['ingentem', 'ingens', 'ingentum', 'ingenti'], answer: 0, explain: 'urbem is accusative singular feminine: ingentem.' }
  ],
  exam: [
    { q: 'Translate into English: **dux milites fortissimos elegit et eos quam celerrime ad urbem misit.**', marks: 4, points: ['dux milites fortissimos elegit = the leader chose the bravest / very brave soldiers', 'et eos = and them', 'quam celerrime = as quickly as possible', 'ad urbem misit = sent to the city'], model: 'The leader chose the bravest soldiers and sent them to the city as quickly as possible.' }
  ],
  words: [
    { w: 'comparative', syl: 'com-par-a-tive', say: 'com, parr, a, tiv', def: 'The "more" form of an adjective: altior = higher.', tip: 'It **compares** two things.' },
    { w: 'superlative', syl: 'su-per-la-tive', say: 'soo, perr, la, tiv', def: 'The "most" or "very" form: altissimus.', tip: '**super** + **la** + **tive**.' },
    { w: 'adverb', syl: 'ad-verb', say: 'ad, verb', def: 'A word describing how a verb is done: fortiter = bravely.', tip: 'It is **added** to a **verb**.' }
  ]
});

/* ================================================================ G3 Pronouns */
secs.push({
  id: 'g-pronouns', group: G, icon: '🫵', title: 'Pronouns: hic, ille, ipse, idem, quis',
  notes: [
    { h: 'hic, haec, hoc: this',
      table: { head: ['Case', 'm.', 'f.', 'n.', 'm. pl', 'f. pl', 'n. pl'], rows: [['Nom.', 'hic', 'haec', 'hoc', 'hi', 'hae', 'haec'], ['Acc.', 'hunc', 'hanc', 'hoc', 'hos', 'has', 'haec'], ['Gen.', 'huius', 'huius', 'huius', 'horum', 'harum', 'horum'], ['Dat.', 'huic', 'huic', 'huic', 'his', 'his', 'his'], ['Abl.', 'hoc', 'hac', 'hoc', 'his', 'his', 'his']] },
      tip: 'On its own, **hic** = "he" (this man), **haec** = "she" or "these things".' },
    { h: 'ille, illa, illud: that',
      table: { head: ['Case', 'm.', 'f.', 'n.', 'm. pl', 'f. pl', 'n. pl'], rows: [['Nom.', 'ille', 'illa', 'illud', 'illi', 'illae', 'illa'], ['Acc.', 'illum', 'illam', 'illud', 'illos', 'illas', 'illa'], ['Gen.', 'illius', 'illius', 'illius', 'illorum', 'illarum', 'illorum'], ['Dat.', 'illi', 'illi', 'illi', 'illis', 'illis', 'illis'], ['Abl.', 'illo', 'illa', 'illo', 'illis', 'illis', 'illis']] },
      tip: '**hic … ille** in one sentence = "the latter … the former".' },
    { h: 'ipse: -self (emphasis)',
      p: ['**ipse, ipsa, ipsum** emphasises a word: **rex ipse** = the king himself; **ipsa** = she herself. It is different from **se**, which is reflexive.'],
      eq: ['ipse eum vidi. = I saw him myself.', 'Caesar se laudavit. = Caesar praised himself.'],
      tip: 'Endings like ille: ipse, ipsum, ipsius, ipsi, ipso.' },
    { h: 'idem, eadem, idem: the same',
      p: ['**idem** = is + **-dem**. The m before -dem becomes **n**: eundem, eandem, eorundem, earundem.'],
      eq: ['eodem die = on the same day', 'eadem dicit = she says the same things'] },
    { h: 'quis? and quidam',
      list: ['**quis? quid?** = who? what? (quem = whom?, cuius = whose?, cui = to whom?)', '**quidam, quaedam, quoddam** = a certain (person): **quidam senex** = a certain old man.', '**aliquis, aliquid** = someone, something.', 'After **si, nisi, num, ne**: **quis** = anyone: **si quis** = if anyone.'] }
  ],
  practice: [
    { title: 'hic, haec, hoc', gen: () => Math.random() < 0.5 ? L.tableCase('hic, haec, hoc', HIC, 'this') : L.tableMake('hic, haec, hoc', HIC, 'this') },
    { title: 'ille, illa, illud', gen: () => Math.random() < 0.5 ? L.tableCase('ille, illa, illud', ILLE, 'that') : L.tableMake('ille, illa, illud', ILLE, 'that') },
    { title: 'ipse and idem', gen: () => pick([() => L.tableCase('ipse, ipsa, ipsum', IPSE, '-self'), () => L.tableMake('ipse, ipsa, ipsum', IPSE, '-self'), () => L.tableCase('idem, eadem, idem', IDEM, 'the same'), () => L.tableMake('idem, eadem, idem', IDEM, 'the same')])() },
    { title: 'is, ea, id (revision)', gen: () => L.tableCase('is, ea, id', window.LATIN_TABLES.IS, 'he, she, it') }
  ],
  cards: [
    { q: 'Give the nominative singular of hic in all genders.', a: 'hic, haec, hoc.' },
    { q: 'What does **huius** mean?', a: 'Of this (genitive singular of hic).' },
    { q: 'What does **hanc** mean?', a: 'This (feminine accusative singular).' },
    { q: 'What does **illud** mean?', a: 'That (neuter nominative or accusative singular).' },
    { q: 'What is the difference between **ipse** and **se**?', a: 'ipse adds emphasis (the man himself); se is reflexive (refers back to the subject).' },
    { q: 'What does **eodem tempore** mean?', a: 'At the same time.' },
    { q: 'What does **quidam** mean?', a: 'A certain (person).' },
    { q: 'What does **si quis** mean?', a: 'If anyone.' },
    { q: 'What can **haec** be?', a: 'Feminine nominative singular, feminine nominative plural, or neuter nominative/accusative plural.' }
  ],
  quiz: [
    { q: 'What does **hunc** mean?', options: ['This (masculine object)', 'Here', 'Of this', 'These'], answer: 0, explain: 'Accusative singular masculine of hic.' },
    { q: 'What does **illorum** mean?', options: ['Of those', 'Those', 'To those', 'Of that'], answer: 0, explain: 'Genitive plural of ille.' },
    { q: 'Translate: **dux ipse pugnabat.**', options: ['The leader himself was fighting', 'The leader was fighting for himself', 'The same leader was fighting', 'That leader was fighting'], answer: 0, explain: 'ipse = himself (emphasis).' },
    { q: 'What does **eadem nocte** mean?', options: ['On the same night', 'On that night', 'On this night', 'On the night itself'], answer: 0, explain: 'eadem = ablative feminine of idem.' },
    { type: 'match', q: 'Match the pronoun to its meaning.', pairs: [['hic', 'this'], ['ille', 'that'], ['ipse', 'himself'], ['idem', 'the same']], explain: 'Four key pronouns.' },
    { type: 'tf', q: '**quidam** means "a certain".', answer: true, explain: 'quidam vir = a certain man.' }
  ],
  exam: [
    { q: 'Translate into English: **hic miles fortis erat, ille timidus; eodem tamen die ambo periverunt.** (ambo = both)', marks: 4, points: ['hic miles fortis erat = this soldier was brave', 'ille timidus = that one (was) cowardly / the latter… the former', 'eodem tamen die = however, on the same day', 'ambo periverunt = both died'], model: 'This soldier was brave, that one cowardly; however, on the same day both died.' }
  ],
  words: [
    { w: 'emphasis', syl: 'em-pha-sis', say: 'em, fa, sis', def: 'Extra importance given to a word.', tip: '**ph** sounds like f.' },
    { w: 'demonstrative', syl: 'de-mon-stra-tive', say: 'dee, mon, stra, tiv', def: 'A pronoun that points something out: hic (this), ille (that).', tip: 'It **demonstrates** – it points.' }
  ]
});

/* ================================================================ G4 Passive */
secs.push({
  id: 'g-passive', group: G, icon: '🔄', title: 'The passive voice',
  notes: [
    { h: 'Active and passive',
      p: ['**Active**: the subject does the action – "the dog bites the boy". **Passive**: the subject has the action done to it – "the boy **is bitten** by the dog".'],
      eq: ['servus dominum vocat. = The slave calls the master. (active)', 'dominus a servo vocatur. = The master is called by the slave. (passive)'],
      tip: '"By" a **person** = **a / ab** + ablative (a servo). "By" or "with" a **thing** = ablative alone (gladio = with a sword).' },
    { h: 'Present, imperfect and future passive',
      p: ['Swap the active endings for passive ones: **-r, -ris, -tur, -mur, -mini, -ntur**.'],
      table: { head: ['', 'Present', 'Imperfect', 'Future (1st/2nd)', 'Future (3rd/4th)'], rows: [['I', 'portor', 'portabar', 'portabor', 'regar'], ['you', 'portaris', 'portabaris', 'portaberis', 'regeris'], ['he / she', 'portatur', 'portabatur', 'portabitur', 'regetur'], ['we', 'portamur', 'portabamur', 'portabimur', 'regemur'], ['you (pl)', 'portamini', 'portabamini', 'portabimini', 'regemini'], ['they', 'portantur', 'portabantur', 'portabuntur', 'regentur']] },
      tip: 'Translate: present "is carried / is being carried"; imperfect "was being carried"; future "will be carried".' },
    { h: 'Perfect and pluperfect passive',
      p: ['These use the **perfect passive participle** (4th principal part) + part of **sum**. The participle agrees with the subject.'],
      eq: ['portatus est = he was carried / has been carried', 'portata est = she was carried', 'portati sunt = they were carried', 'portatus erat = he had been carried'],
      tip: '**est** with a participle is **past**: "missus est" = he was sent, not "he is sent".' },
    { h: 'Passive infinitive',
      list: ['1st: portare → **portari** (to be carried)', '2nd: monere → **moneri**', '3rd: regere → **regi**', '4th: audire → **audiri**', 'Mixed: capere → **capi**'] }
  ],
  practice: [
    { title: 'What does it mean? (passive)', gen: () => L.verbMeaning(TR, ['present', 'imperfect', 'future', 'perfect', 'pluperfect'], true, 'passive') },
    { title: 'Active or passive?', gen: () => L.verbTenseQ(pick([TR.slice(0, 10), TR.slice(10, 20), TR.slice(20)]), ['present', 'imperfect', 'future', 'perfect', 'pluperfect'], true) },
    { title: 'Say it in Latin (passive)', gen: () => L.verbMake(TR, ['present', 'imperfect', 'future', 'perfect'], true, 'passive') },
    { title: 'Mixed active and passive', gen: () => L.verbMeaning(TR, ['present', 'imperfect', 'perfect'], true) }
  ],
  cards: [
    { q: 'What are the passive person endings?', a: '-r, -ris, -tur, -mur, -mini, -ntur.' },
    { q: 'What does **portatur** mean?', a: 'He / she / it is (being) carried.' },
    { q: 'What does **monebantur** mean?', a: 'They were being warned.' },
    { q: 'What does **regetur** mean?', a: 'He / she / it will be ruled.' },
    { q: 'How is the perfect passive made?', a: 'Perfect passive participle + sum: portatus est = he was carried.' },
    { q: 'What does **missi sunt** mean?', a: 'They were sent / have been sent.' },
    { q: 'What does **captus erat** mean?', a: 'He had been captured.' },
    { q: 'How do you say "by the master" with a passive verb?', a: 'a domino (a/ab + ablative for a person).' },
    { q: 'What is the present passive infinitive of rego?', a: 'regi (to be ruled).' },
    { q: 'How do you tell **regeris** (present) from **regeris** (future)?', a: 'You can\'t from the form – both exist. Use the context.' }
  ],
  quiz: [
    { q: 'What does **vocamur** mean?', options: ['We are called', 'We call', 'They are called', 'We were called'], answer: 0, explain: '-mur = we (passive).' },
    { q: 'What does **audiebatur** mean?', options: ['He was being heard', 'He was hearing', 'He will be heard', 'He has been heard'], answer: 0, explain: '-ba- = imperfect; -tur = he (passive).' },
    { q: 'What does **puella laudata est** mean?', options: ['The girl was praised', 'The girl is praised', 'The girl praised', 'The girl will be praised'], answer: 0, explain: 'Perfect passive: participle + est = was …ed.' },
    { q: 'Translate: **urbs ab hostibus capta est.**', options: ['The city was captured by the enemy', 'The city captured the enemy', 'The enemy were captured by the city', 'The city is being captured by the enemy'], answer: 0, explain: 'capta est = was captured; ab hostibus = by the enemy.' },
    { type: 'tf', q: '**gladio vulneratus est** means "he was wounded by a sword".', answer: true, explain: 'A thing uses the ablative without a/ab.' },
    { type: 'match', q: 'Match each form of **duco** to its meaning.', pairs: [['ducitur', 'he is led'], ['ducebatur', 'he was being led'], ['ducetur', 'he will be led'], ['ductus est', 'he was led']], explain: 'Present, imperfect, future, perfect passive.' },
    { q: 'What is "to be heard"?', options: ['audiri', 'audire', 'auditus', 'audiens'], answer: 0, explain: '4th conjugation passive infinitive: -iri.' }
  ],
  exam: [
    { q: 'Translate into English: **multi cives ab hostibus capti sunt; alii gladiis necati sunt.**', marks: 4, points: ['multi cives = many citizens', 'ab hostibus capti sunt = were captured by the enemy', 'alii = others', 'gladiis necati sunt = were killed with swords'], model: 'Many citizens were captured by the enemy; others were killed with swords.' },
    { q: 'Change **servus dominum audit** into the passive, keeping the same meaning, and translate your answer.', marks: 3, points: ['dominus (nominative)', 'a servo', 'auditur', 'Translation: the master is heard by the slave'], model: 'dominus a servo auditur = the master is heard by the slave.' }
  ],
  words: [
    { w: 'passive', syl: 'pas-sive', say: 'pass, iv', def: 'The form of a verb where the subject has the action done to it.', tip: 'Double **ss**.' },
    { w: 'participle', syl: 'par-ti-ci-ple', say: 'par, tis, ip, ul', def: 'A verbal adjective, like portatus (having been carried).', tip: 'It **partly** acts like a verb: **par-ti-ci-ple**.' },
    { w: 'voice', syl: 'voice', say: 'voice', def: 'Whether a verb is active or passive.', tip: 'Ends in **-ice**.' }
  ]
});

/* ================================================================ G5 Deponents */
secs.push({
  id: 'g-deponent', group: G, icon: '🎭', title: 'Deponent verbs',
  notes: [
    { h: 'Passive form, active meaning',
      p: ['**Deponent** verbs look passive but are translated as **active**. They have only three principal parts.'],
      eq: ['conor, conari, conatus sum = I try', 'conatur = he tries (not "he is tried")', 'conatus est = he tried'],
      tip: 'If a verb in the vocabulary list ends in **-or** and its 3rd part ends in **sum**, it is deponent.' },
    { h: 'Common deponents',
      table: { head: ['Verb', 'Meaning', 'Verb', 'Meaning'], rows: [['conor', 'try', 'sequor', 'follow'], ['hortor', 'encourage', 'loquor', 'speak'], ['precor', 'pray', 'proficiscor', 'set out'], ['miror', 'admire, wonder at', 'progredior', 'advance'], ['morior', 'die', 'egredior', 'go out'], ['patior', 'suffer, allow', 'ingredior', 'enter'], ['regredior', 'go back', 'orior', 'rise']] } },
    { h: 'The perfect participle is active',
      p: ['A normal perfect participle is passive: **portatus** = having been carried. A deponent\'s perfect participle is **active**:'],
      eq: ['locutus = having spoken', 'secutus = having followed', 'egressus = having gone out', 'mortuus = having died, dead'],
      tip: 'This is very useful: **haec locutus, discessit** = having said these things, he left.' },
    { h: 'Semi-deponents',
      p: ['A few verbs are normal in the present but deponent in the perfect: **audeo, audere, ausus sum** (I dare), **gaudeo, gaudere, gavisus sum** (I rejoice), **fido, fidere, fisus sum** (I trust).'] }
  ],
  practice: [
    { title: 'What does it mean?', gen: () => L.verbMeaning(DEP, ['present', 'imperfect', 'future', 'perfect', 'pluperfect']) },
    { title: 'Say it in Latin', gen: () => L.verbMake(DEP, ['present', 'imperfect', 'future', 'perfect']) },
    { title: 'Which tense is it?', gen: () => L.verbTenseQ(DEP, ['present', 'imperfect', 'future', 'perfect', 'pluperfect']) }
  ],
  cards: [
    { q: 'What is a deponent verb?', a: 'A verb with passive forms but an active meaning.' },
    { q: 'What does **sequitur** mean?', a: 'He follows.' },
    { q: 'What does **locuti sunt** mean?', a: 'They spoke.' },
    { q: 'What does **progrediebantur** mean?', a: 'They were advancing.' },
    { q: 'What does **profectus** mean?', a: 'Having set out.' },
    { q: 'Give the principal parts of the verb for "follow".', a: 'sequor, sequi, secutus sum.' },
    { q: 'Give the principal parts of the verb for "die".', a: 'morior, mori, mortuus sum.' },
    { q: 'What is a semi-deponent?', a: 'Normal in the present, deponent in the perfect: audeo, audere, ausus sum.' },
    { q: 'What does **conabimur** mean?', a: 'We will try.' }
  ],
  quiz: [
    { q: 'What does **hortatur** mean?', options: ['He encourages', 'He is encouraged', 'He was encouraged', 'He encouraged'], answer: 0, explain: 'Deponent: passive form, active meaning.' },
    { q: 'What does **egressi sunt** mean?', options: ['They went out', 'They were sent out', 'They are going out', 'They had gone out'], answer: 0, explain: 'Perfect of egredior.' },
    { q: 'What does **secutus** mean?', options: ['Having followed', 'Having been followed', 'Following', 'About to follow'], answer: 0, explain: 'Deponent perfect participles are active.' },
    { type: 'tf', q: '**loquor** means "I am spoken".', answer: false, explain: 'loquor is deponent: I speak.' },
    { type: 'match', q: 'Match each deponent to its meaning.', pairs: [['conor', 'try'], ['morior', 'die'], ['ingredior', 'enter'], ['proficiscor', 'set out']], explain: 'Learn them as a group.' },
    { q: 'Translate: **milites ducem secuti sunt.**', options: ['The soldiers followed the leader', 'The soldiers were followed by the leader', 'The leader followed the soldiers', 'The soldiers will follow the leader'], answer: 0, explain: 'secuti sunt = they followed; ducem = object.' }
  ],
  exam: [
    { q: 'Translate into English: **Romani prima luce profecti, ad flumen progressi sunt; ibi dux milites hortatus est.**', marks: 5, points: ['Romani prima luce profecti = the Romans, having set out at dawn', 'ad flumen = to the river', 'progressi sunt = advanced', 'ibi = there', 'dux milites hortatus est = the leader encouraged the soldiers'], model: 'Having set out at dawn, the Romans advanced to the river; there the leader encouraged the soldiers.' }
  ],
  words: [
    { w: 'deponent', syl: 'de-po-nent', say: 'dee, poe, nent', def: 'A verb with passive forms and active meanings.', tip: 'From **depono** = I put aside – it has "put aside" its active forms.' }
  ]
});

/* ================================================================ G6 Participles */
secs.push({
  id: 'g-participles', group: G, icon: '🧩', title: 'Participles',
  notes: [
    { h: 'What is a participle?',
      p: ['A participle is part verb, part **adjective**. It agrees with a noun in case, number and gender, like an adjective.'],
      eq: ['puellam currentem vidi. = I saw the girl running.', 'servus, a domino punitus, lacrimabat. = The slave, having been punished by his master, was crying.'] },
    { h: 'Three participles',
      table: { head: ['Participle', 'Ending', 'Example', 'English'], rows: [['Present active', '-ns, -ntis', 'portans, portantis', 'carrying'], ['Perfect passive', '-tus / -sus', 'portatus, -a, -um', 'having been carried'], ['Future active', '-urus', 'portaturus, -a, -um', 'about to carry, going to carry']] },
      list: ['Present participles go like **ingens** (3rd declension): portans, portantem, portantis, portanti, portante.', 'Perfect and future participles go like **bonus**.', 'The perfect participle comes from the **4th principal part**: rego, regere, rexi, **rectum** → **rectus**.'] },
    { h: 'Translating participles well',
      p: ['A literal translation can sound clumsy. Try these:'],
      list: ['**having been …ed**: hostes victi fugerunt = the enemy, having been defeated, fled.', '**who / which** clause: = the enemy, who had been defeated, fled.', '**when / after**: = when the enemy had been defeated, they fled.', '**two verbs joined by "and"**: = the enemy were defeated and fled.'],
      tip: 'For the present participle, think "**while** …ing": **ambulans cecidit** = while walking, he fell.' },
    { h: 'Spot the participle',
      list: ['Find a word ending **-ns / -nt-**, **-tus / -sus / -xus**, or **-urus**.', 'Find the noun it agrees with (same case, number, gender).', 'Translate them as a chunk.'],
      eq: ['dux milites fugientes conspexit. → fugientes agrees with milites: "the leader caught sight of the soldiers (who were) fleeing".'] }
  ],
  practice: [
    { title: 'What does the participle mean?', gen: partQ },
    { title: 'Translate the sentence', gen: () => L.bankQ([
      { q: 'Translate: **servi, a domino liberati, gaudebant.**', a: 'The slaves, having been freed by their master, were rejoicing.', wrong: ['The slaves, having freed their master, were rejoicing.', 'The master, freeing the slaves, was rejoicing.', 'The slaves were rejoicing about freeing their master.'], why: 'liberati = perfect passive participle, agreeing with servi.' },
      { q: 'Translate: **puer in via ambulans canem vidit.**', a: 'While walking in the street, the boy saw a dog.', wrong: ['The boy saw a dog walking in the street.', 'Having walked in the street, the boy saw a dog.', 'The boy was about to walk in the street with a dog.'], why: 'ambulans is nominative and agrees with puer, not canem.' },
      { q: 'Translate: **puer canem in via ambulantem vidit.**', a: 'The boy saw a dog walking in the street.', wrong: ['While walking in the street, the boy saw a dog.', 'The boy, having walked in the street, saw a dog.', 'The dog saw the boy walking in the street.'], why: 'ambulantem is accusative and agrees with canem.' },
      { q: 'Translate: **milites, urbem oppugnaturi, arma paraverunt.**', a: 'The soldiers, about to attack the city, prepared their weapons.', wrong: ['The soldiers, having attacked the city, prepared their weapons.', 'The soldiers, attacking the city, were prepared by their weapons.', 'The city, about to be attacked, prepared weapons against the soldiers.'], why: 'oppugnaturi = future participle: about to attack.' },
      { q: 'Translate: **dux captivos, ad castra ductos, interrogavit.**', a: 'The leader questioned the prisoners who had been led to the camp.', wrong: ['The leader, having been led to the camp, questioned the prisoners.', 'The leader led the prisoners to the camp and was questioned.', 'The prisoners, leading the leader to the camp, questioned him.'], why: 'ductos agrees with captivos (accusative plural).' },
      { q: 'Translate: **mater filiam lacrimantem consolata est.**', a: 'The mother comforted her crying daughter.', wrong: ['The crying mother comforted her daughter.', 'The mother was comforted by her crying daughter.', 'The mother, having cried, comforted her daughter.'], why: 'lacrimantem agrees with filiam. consolata est is deponent: she comforted.' }
    ]) }
  ],
  cards: [
    { q: 'What are the three participles you need?', a: 'Present active (portans), perfect passive (portatus), future active (portaturus).' },
    { q: 'How does a present participle decline?', a: 'Like ingens: portans, portantem, portantis, portanti, portante.' },
    { q: 'What does **vulneratus** mean?', a: 'Having been wounded.' },
    { q: 'What does **moriturus** mean?', a: 'About to die.' },
    { q: 'What does **clamantes** mean?', a: 'Shouting (plural).' },
    { q: 'Where does the perfect participle come from?', a: 'The 4th principal part: captum → captus.' },
    { q: 'Give four ways of translating a perfect participle.', a: '"having been …ed", a "who/which" clause, "when/after …", or two verbs with "and".' },
    { q: 'What must a participle agree with?', a: 'Its noun – in case, number and gender.' }
  ],
  quiz: [
    { q: 'What does **portans** mean?', options: ['Carrying', 'Having been carried', 'About to carry', 'To carry'], answer: 0, explain: 'Present participle: -ns.' },
    { q: 'What does **missus** mean?', options: ['Having been sent', 'Sending', 'About to send', 'Having sent'], answer: 0, explain: 'mitto, mittere, misi, missum → missus.' },
    { q: 'What does **facturus** mean?', options: ['About to make', 'Having been made', 'Making', 'Having made'], answer: 0, explain: 'Future participle: -urus.' },
    { type: 'tf', q: 'In **senem dormientem vidimus**, dormientem describes senem.', answer: true, explain: 'Both are accusative singular: "we saw the old man sleeping".' },
    { type: 'match', q: 'Match the participle to its meaning.', pairs: [['captus', 'having been captured'], ['capiens', 'capturing'], ['capturus', 'about to capture'], ['captivus', 'a prisoner (not a participle!)']], explain: 'Watch the endings.' },
    { q: 'Best translation: **urbe capta, hostes discesserunt.**', options: ['When the city had been captured, the enemy left', 'The city captured the enemy, who left', 'The enemy left the captured city behind', 'The enemy, capturing the city, left'], answer: 0, explain: 'This is an ablative absolute – see the next topic!' }
  ],
  exam: [
    { q: 'Translate into English: **nuntius, a rege missus, ad castra venit et omnia quae viderat ducibus narravit.**', marks: 5, points: ['nuntius = the messenger', 'a rege missus = having been sent by the king / who had been sent by the king', 'ad castra venit = came to the camp', 'omnia quae viderat = everything which he had seen', 'ducibus narravit = told the leaders'], model: 'The messenger, who had been sent by the king, came to the camp and told the leaders everything that he had seen.' }
  ],
  words: [
    { w: 'present participle', syl: 'pre-sent par-ti-ci-ple', say: 'prez, ent, par, tis, ip, ul', def: 'The "…ing" participle: portans = carrying.', tip: 'Two words. Remember the **c** in parti**c**iple.' }
  ]
});

/* ================================================================ G7 Ablative absolute */
secs.push({
  id: 'g-ablabs', group: G, icon: '📌', title: 'The ablative absolute',
  notes: [
    { h: 'What it is',
      p: ['An **ablative absolute** is a noun + participle, both in the **ablative**, that sets the scene. It is separate ("absolute") from the rest of the sentence – the noun is not the subject or object of the main verb.'],
      eq: ['urbe capta, milites gaudebant.', 'literally: "the city having been captured, the soldiers rejoiced"', '→ **When the city had been captured**, the soldiers rejoiced.'] },
    { h: 'How to translate it',
      table: { head: ['Participle', 'Literal', 'Better English'], rows: [['Perfect passive', 'the city having been captured', 'when / after the city had been captured; after capturing the city'], ['Present', 'the king speaking', 'while the king was speaking'], ['No participle (two nouns or noun + adjective)', 'Caesar (being) leader', 'when Caesar was leader / under Caesar\'s leadership']] },
      tip: 'Start your English with **"When…"**, **"After…"** or **"While…"**. It nearly always works.' },
    { h: 'Spot it',
      list: ['Look for a **noun and a participle both ending in -o, -a, -e, -i or -is/-ibus**, often at the start of a sentence or between commas.', 'Check that the noun isn\'t needed by a preposition (in, cum, ab…).', 'Translate it first, then the main sentence.'],
      eq: ['his verbis dictis, discessit. = When these words had been said, he left. → Having said this, he left.', 'rege regnante, pax erat. = While the king was reigning, there was peace.'] }
  ],
  practice: [
    { title: 'Translate the ablative absolute', gen: () => L.bankQ([
      { q: 'Translate: **hostibus victis, Romani domum redierunt.**', a: 'When the enemy had been defeated, the Romans returned home.', wrong: ['The Romans, defeated by the enemy, returned home.', 'The enemy, having defeated the Romans, returned home.', 'While the Romans were defeating the enemy, they returned home.'], why: 'hostibus victis = ablative absolute (perfect participle).' },
      { q: 'Translate: **cena parata, dominus servos vocavit.**', a: 'When dinner had been prepared, the master called the slaves.', wrong: ['The master prepared dinner and called the slaves.', 'The slaves, having prepared dinner, called the master.', 'While dinner was being prepared, the slaves called the master.'], why: 'cena parata = ablative absolute.' },
      { q: 'Translate: **patre dormiente, pueri e villa effugerunt.**', a: 'While their father was sleeping, the boys escaped from the house.', wrong: ['When their father had slept, the boys escaped from the house.', 'The father, sleeping in the house, escaped from the boys.', 'The boys escaped from their sleeping father\'s house.'], why: 'dormiente = present participle: "while … was sleeping".' },
      { q: 'Translate: **signo dato, milites impetum fecerunt.**', a: 'When the signal had been given, the soldiers made an attack.', wrong: ['The soldiers gave the signal and attacked.', 'The soldiers, having been given a signal, were attacked.', 'While the signal was being given, the soldiers attacked.'], why: 'signo dato = ablative absolute (do, dare, dedi, datum).' },
      { q: 'Translate: **his rebus auditis, cives perterriti sunt.**', a: 'When these things had been heard, the citizens were terrified.', wrong: ['The citizens, having heard these things, terrified others.', 'These things terrified the citizens who heard them.', 'While these things were being heard, the citizens terrified them.'], why: 'his rebus auditis = ablative absolute. A smooth version: "On hearing this, the citizens were terrified."' },
      { q: 'Translate: **Caesare duce, Romani multas gentes vicerunt.**', a: 'With Caesar as leader, the Romans conquered many peoples.', wrong: ['Caesar led the Romans and was conquered by many peoples.', 'The Romans conquered Caesar, the leader of many peoples.', 'When Caesar had been led, the Romans conquered many peoples.'], why: 'No participle: "Caesar (being) leader".' },
      { q: 'Translate: **nave deleta, nautae in insulam natabant.**', a: 'Since the ship had been destroyed, the sailors were swimming to the island.', wrong: ['The sailors destroyed the ship and swam to the island.', 'The ship, having destroyed the sailors, swam to the island.', 'While the ship was being destroyed, the sailors were swimming on the island.'], why: 'nave deleta = ablative absolute; "since" fits the sense.' }
    ]) },
    { title: 'Participle meanings', gen: partQ }
  ],
  cards: [
    { q: 'What is an ablative absolute?', a: 'A noun and a participle in the ablative, separate from the main sentence, setting the scene.' },
    { q: 'How do you usually start translating one?', a: 'With "When…", "After…", "While…" or "Since…".' },
    { q: 'Translate: **urbe capta**.', a: 'When the city had been captured / after capturing the city.' },
    { q: 'Translate: **rege regnante**.', a: 'While the king was reigning.' },
    { q: 'Translate: **his verbis dictis**.', a: 'When these words had been spoken / having said this.' },
    { q: 'Can an ablative absolute have no participle?', a: 'Yes: Caesare duce = with Caesar as leader.' },
    { q: 'How do you spot one?', a: 'Noun + participle both in the ablative, often at the start between commas, not after a preposition.' }
  ],
  quiz: [
    { q: 'Which phrase is an ablative absolute?', options: ['equo capto', 'in equo', 'cum equo', 'equum captum'], answer: 0, explain: 'Noun + participle in the ablative with no preposition.' },
    { q: 'Best translation: **porta aperta, servus intravit.**', options: ['When the door had been opened, the slave entered', 'The slave opened the door and was entered', 'The open door entered the slave', 'While the slave was entering, the door opened'], answer: 0, explain: 'porta aperta = ablative absolute.' },
    { q: 'What does a **present** participle in an ablative absolute usually become?', options: ['"while … was …ing"', '"after … had been …ed"', '"about to …"', '"in order to …"'], answer: 0, explain: 'rege loquente = while the king was speaking.' },
    { type: 'tf', q: 'The noun in an ablative absolute is the subject of the main verb.', answer: false, explain: 'It is separate ("absolute") – not the subject or object.' },
    { type: 'match', q: 'Match each ablative absolute to a translation.', pairs: [['bello confecto', 'when the war had been finished'], ['sole oriente', 'as the sun was rising'], ['Augusto imperatore', 'when Augustus was emperor'], ['clamore audito', 'on hearing the shout']], explain: 'Use when, while, as, after or on.' }
  ],
  exam: [
    { q: 'Translate into English: **militibus convocatis, dux haec dixit: "cras, deis faventibus, hostes vincemus."**', marks: 5, points: ['militibus convocatis = when the soldiers had been called together', 'dux haec dixit = the leader said these things / this', 'cras = tomorrow', 'deis faventibus = with the gods favouring us / if the gods are on our side', 'hostes vincemus = we will defeat the enemy'], model: 'When the soldiers had been called together, the leader said this: "Tomorrow, with the gods on our side, we will defeat the enemy."' },
    { q: 'In the sentence above, explain the grammar of **militibus convocatis**.', marks: 2, points: ['It is an ablative absolute', 'militibus (noun) and convocatis (perfect passive participle) are both ablative plural'], model: 'It is an ablative absolute: the noun militibus and the perfect passive participle convocatis are both in the ablative plural.' }
  ],
  words: [
    { w: 'absolute', syl: 'ab-so-lute', say: 'ab, so, loot', def: 'Separate. An ablative absolute stands apart from the main sentence.', tip: '**ab** + **so** + **lute**.' }
  ]
});

})(window.SUBJECT.parts[1].sections);
