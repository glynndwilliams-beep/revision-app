/* Latin – Year 9 (KS3), part 2: small words, pronouns, irregular verbs, sentences, vocabulary and early Rome.
   Same format as ks3-1.js. window.LATIN_VOCAB is shared with the GCSE topics. */
(function (secs) {
  const L = window.LX, pick = L.pick, shuffle = L.shuffle;
  const G3 = 'Building sentences', G4 = 'Vocabulary and background';

  /* ---------- prepositions ---------- */
  const PREPS = [['ad', 'acc', 'to, towards'], ['in', 'acc', 'into, onto'], ['per', 'acc', 'through, along'], ['trans', 'acc', 'across'], ['contra', 'acc', 'against'],
    ['prope', 'acc', 'near'], ['circum', 'acc', 'around'], ['post', 'acc', 'after, behind'], ['ante', 'acc', 'before, in front of'], ['inter', 'acc', 'among, between'], ['propter', 'acc', 'because of'],
    ['ab', 'abl', 'from, away from'], ['ex', 'abl', 'out of, from'], ['de', 'abl', 'down from, about'], ['in', 'abl', 'in, on'], ['sub', 'abl', 'under'], ['pro', 'abl', 'in front of, on behalf of'],
    ['cum', 'abl', 'with'], ['sine', 'abl', 'without']];
  const PLACES = ['villa', 'insula', 'via', 'templum', 'oppidum', 'ager', 'murus', 'urbs', 'mons', 'flumen', 'navis'];
  const PEOPLE = ['amicus', 'servus', 'puella', 'dominus', 'rex', 'miles', 'comes', 'mater', 'pater', 'dux'];
  function prepPhrase() {
    const people = Math.random() < 0.3, list = people ? PEOPLE : PLACES;
    const x = L.NOUNS[pick(list)], k = Math.random() < 0.65 ? 0 : 1;
    const ok = PREPS.filter(p => people ? ['cum', 'sine', 'ad', 'ab', 'contra', 'propter', 'inter', 'pro'].includes(p[0]) : !['cum', 'sine'].includes(p[0]));
    const P = pick(ok), forms = L.nounForms(x), f = forms.find(it => it.k === k && it.c === (P[1] === 'acc' ? 2 : 5)).f;
    const en = w => w.split(',')[0] + ' the ' + (k ? x.pl : x.en);
    const wrong = shuffle(ok.filter(p => p[2] !== P[2])).map(p => en(p[2]));
    return L.choice(`What does **${P[0]} ${f}** mean?`, en(P[2]), wrong,
      [`**${P[0]}** + ${P[1] === 'acc' ? 'accusative' : 'ablative'} means "${P[2]}".`, `**${f}** is the ${P[1] === 'acc' ? 'accusative' : 'ablative'} ${k ? 'plural' : 'singular'} of ${x.n} (${x.en}).`, `So: **${en(P[2])}**.`].concat(P[0] === 'in' ? ['Remember: **in** + accusative = into (movement); **in** + ablative = in or on (no movement).'] : []),
      'Which case is the noun? That tells you which meaning of the preposition to use.');
  }
  function prepCase() {
    const P = pick(PREPS.filter(p => p[0] !== 'in'));
    return L.choice(`Which case follows **${P[0]}** (${P[2]})?`, P[1] === 'acc' ? 'Accusative' : 'Ablative', [P[1] === 'acc' ? 'Ablative' : 'Accusative', 'Genitive', 'Dative'],
      [`**${P[0]}** takes the ${P[1] === 'acc' ? 'accusative' : 'ablative'}.`, 'Ablative prepositions: **a/ab, e/ex, de, cum, sine, sub, pro, in** (in/on). Most others take the accusative.'], 'Learn the short list of ablative ones – SPACED: Sine, Pro, A/ab, Cum, E/ex, De (plus in and sub).');
  }

  /* ---------- pronoun tables ---------- */
  const IS = { m: 'is eum eius ei eo ei eos eorum eis eis', f: 'ea eam eius ei ea eae eas earum eis eis', n: 'id id eius ei eo ea ea eorum eis eis' };
  const EGO = { x: 'ego me mei mihi me nos nos nostrum nobis nobis' };
  const TU = { x: 'tu te tui tibi te vos vos vestrum vobis vobis' };
  const QUI = { m: 'qui quem cuius cui quo qui quos quorum quibus quibus', f: 'quae quam cuius cui qua quae quas quarum quibus quibus', n: 'quod quod cuius cui quo quae quae quorum quibus quibus' };
  window.LATIN_TABLES = { IS, EGO, TU, QUI };

  /* ---------- imperatives ---------- */
  const IMPV = ['porto', 'voco', 'specto', 'laudo', 'moneo', 'teneo', 'video', 'rego', 'mitto', 'scribo', 'audio', 'dormio', 'venio', 'punio', 'capio', 'iacio', 'curro', 'maneo', 'rideo'];
  function imperative() {
    const v = L.VERBS[pick(IMPV)], r = L.root(v), sgE = { 1: 'a', 2: 'e', 3: 'e', 4: 'i', 5: 'e' }[v.c], plE = { 1: 'ate', 2: 'ete', 3: 'ite', 4: 'ite', 5: 'ite' }[v.c];
    const b = v.en[0], B = b[0].toUpperCase() + b.slice(1);
    const all = [[r + sgE, B + '! (to one person)'], [r + plE, B + '! (to more than one person)'], ['noli ' + v.p[1], 'Don\'t ' + b + '! (to one person)'], ['nolite ' + v.p[1], 'Don\'t ' + b + '! (to more than one person)']];
    const it = pick(all);
    return L.choice(`What does **${it[0]}!** mean?`, it[1], all.filter(x => x !== it).map(x => x[1]).concat([v.p[1] + ' = to ' + b]),
      [`**${v.p[0]}, ${v.p[1]}** = I ${b}.`, 'Singular command = the infinitive without -re. Plural = add -te (3rd conjugation: -ite).', '**noli / nolite** + infinitive = "don\'t …!"'],
      'Does it end in -te? Does it start with noli or nolite?');
  }

  /* ---------- translation bank ---------- */
  const SENT = [
    { q: 'Translate: **servus dominum videt.**', a: 'The slave sees the master.', wrong: ['The master sees the slave.', 'The slaves see the master.', 'The slave saw the master.'], why: 'servus = nominative (subject); dominum = accusative (object).' },
    { q: 'Translate: **dominum servi vident.**', a: 'The slaves see the master.', wrong: ['The master sees the slaves.', 'The master sees the slave.', 'The slave sees the masters.'], why: 'servi is nominative plural and vident is plural – the subject can come after the object.' },
    { q: 'Translate: **puella nautis aquam dabat.**', a: 'The girl was giving water to the sailors.', wrong: ['The sailors were giving water to the girl.', 'The girl gave the sailor water.', 'The girls were giving water to the sailor.'], why: 'nautis = dative plural "to the sailors"; dabat = imperfect.' },
    { q: 'Translate: **filius regis in urbe manebat.**', a: 'The king\'s son was staying in the city.', wrong: ['The son was staying with the king in the city.', 'The king was staying in his son\'s city.', 'The sons of the king stayed in the city.'], why: 'regis = genitive "of the king".' },
    { q: 'Translate: **milites cum hostibus fortiter pugnaverunt.**', a: 'The soldiers fought bravely with the enemy.', wrong: ['The enemy fought bravely with the soldiers.', 'The soldier fought bravely without the enemy.', 'The soldiers were fighting bravely for the enemy.'], why: 'cum + ablative = with; pugnaverunt = perfect, they fought.' },
    { q: 'Translate: **cur in via clamatis, pueri?**', a: 'Why are you shouting in the street, boys?', wrong: ['Why were the boys shouting in the street?', 'Where are you shouting, boys?', 'The boys are shouting in the street.'], why: 'cur = why; clamatis = you (plural) shout; pueri here is vocative.' },
    { q: 'Translate: **agricola equum in agrum duxit.**', a: 'The farmer led the horse into the field.', wrong: ['The farmer led the horse in the field.', 'The horse led the farmer into the field.', 'The farmers will lead the horses into the field.'], why: 'in + accusative (agrum) = into.' },
    { q: 'Translate: **mater filiam laudavit quod bene laboraverat.**', a: 'The mother praised her daughter because she had worked well.', wrong: ['The daughter praised her mother because she had worked well.', 'The mother praises her daughter who works well.', 'The mother had praised her daughter because she worked well.'], why: 'quod = because; laboraverat = pluperfect, had worked.' },
    { q: 'Translate: **Romani templum magnum in monte aedificabunt.**', a: 'The Romans will build a big temple on the mountain.', wrong: ['The Romans were building a big temple on the mountain.', 'The Romans built big temples on the mountains.', 'The Roman will build a temple on the big mountain.'], why: 'aedificabunt = future; magnum agrees with templum.' },
    { q: 'Translate: **nonne cibum vidistis?**', a: 'Surely you saw the food?', wrong: ['Surely you did not see the food?', 'Did you see the food?', 'Why did you not see the food?'], why: 'nonne expects the answer "yes": "Surely …?"' },
    { q: 'Translate: **num hostes timetis?**', a: 'Surely you are not afraid of the enemy?', wrong: ['Surely you are afraid of the enemy?', 'Are the enemy afraid of you?', 'Why do you fear the enemy?'], why: 'num expects the answer "no": "Surely … not?"' },
    { q: 'Translate: **dux, qui fortis erat, urbem servavit.**', a: 'The leader, who was brave, saved the city.', wrong: ['The leader saved the brave city.', 'The brave city saved the leader.', 'The leader, whom the city saved, was brave.'], why: 'qui = who, referring to dux.' },
    { q: 'Translate: **ancillae dominam timebant, sed eam non amabant.**', a: 'The slave-women were afraid of their mistress, but they did not love her.', wrong: ['The mistress was afraid of the slave-women, but did not love them.', 'The slave-woman feared her mistress and loved her.', 'The slave-women are afraid of their mistress but love her.'], why: 'eam = her (accusative of ea).' },
    { q: 'Translate: **ubi Marcus advenit, omnes laeti erant.**', a: 'When Marcus arrived, everyone was happy.', wrong: ['Where Marcus arrived, everyone was happy.', 'When Marcus arrives, everyone will be happy.', 'Marcus arrived and was happy with everyone.'], why: 'ubi + perfect = "when". omnes on its own = everyone.' },
    { q: 'Translate: **pueri, festinate! magister vos exspectat.**', a: 'Boys, hurry! The teacher is waiting for you.', wrong: ['The boys are hurrying because the teacher is waiting.', 'Boy, hurry! The teacher is waiting for us.', 'Boys, don\'t hurry! The teacher is waiting for you.'], why: 'festinate = plural command; vos = you (plural, accusative).' }
  ];

  /* ---------- vocabulary (KS3 core) ---------- */
  // [latin, english, group, memory hook]
  const VOC = [
    ['aqua', 'water', 'n', 'aquarium'], ['cibus', 'food', 'n'], ['dominus', 'master', 'n', 'dominate'], ['femina', 'woman', 'n', 'feminine'], ['filia', 'daughter', 'n', 'filial'],
    ['filius', 'son', 'n', 'filial'], ['gladius', 'sword', 'n', 'gladiator'], ['insula', 'island', 'n', 'peninsula'], ['puella', 'girl', 'n'], ['puer', 'boy', 'n', 'puerile'], ['servus', 'slave', 'n', 'servant'],
    ['terra', 'land, earth', 'n', 'terrain'], ['via', 'road, street', 'n', 'via = by way of'], ['villa', 'house, country house', 'n', 'villa'], ['vir', 'man', 'n', 'virile'], ['ager', 'field', 'n', 'agriculture'],
    ['amicus', 'friend', 'n', 'amicable'], ['bellum', 'war', 'n', 'belligerent'], ['deus', 'god', 'n', 'deity'], ['equus', 'horse', 'n', 'equestrian'], ['oppidum', 'town', 'n'], ['templum', 'temple', 'n', 'temple'],
    ['verbum', 'word', 'n', 'verbal'], ['rex', 'king', 'n', 'regal'], ['dux', 'leader', 'n', 'duke'], ['miles', 'soldier', 'n', 'military'], ['mater', 'mother', 'n', 'maternal'], ['pater', 'father', 'n', 'paternal'],
    ['frater', 'brother', 'n', 'fraternal'], ['soror', 'sister', 'n', 'sorority'], ['homo', 'man, person', 'n', 'human'], ['civis', 'citizen', 'n', 'civil'], ['hostis', 'enemy', 'n', 'hostile'], ['navis', 'ship', 'n', 'naval'],
    ['urbs', 'city', 'n', 'urban'], ['mons', 'mountain', 'n', 'mountain'], ['nox', 'night', 'n', 'nocturnal'], ['nomen', 'name', 'n', 'nominate'], ['corpus', 'body', 'n', 'corpse'], ['tempus', 'time', 'n', 'temporary'],
    ['flumen', 'river', 'n'], ['iter', 'journey', 'n', 'itinerary'], ['mare', 'sea', 'n', 'marine'], ['lux', 'light', 'n', 'lucid'], ['vox', 'voice', 'n', 'vocal'], ['pax', 'peace', 'n', 'pacify'], ['mors', 'death', 'n', 'mortal'],
    ['amo', 'I love', 'v', 'amorous'], ['ambulo', 'I walk', 'v', 'ambulance'], ['clamo', 'I shout', 'v', 'clamour'], ['habito', 'I live', 'v', 'inhabit'], ['laboro', 'I work', 'v', 'laboratory'], ['laudo', 'I praise', 'v', 'laud'],
    ['neco', 'I kill', 'v'], ['oppugno', 'I attack', 'v'], ['paro', 'I prepare', 'v', 'prepare'], ['porto', 'I carry', 'v', 'porter'], ['pugno', 'I fight', 'v', 'pugnacious'], ['specto', 'I watch', 'v', 'spectator'],
    ['voco', 'I call', 'v', 'vocation'], ['festino', 'I hurry', 'v'], ['navigo', 'I sail', 'v', 'navigate'], ['do', 'I give', 'v', 'donate'], ['habeo', 'I have', 'v', 'habit'], ['moneo', 'I warn', 'v', 'premonition'],
    ['timeo', 'I fear', 'v', 'timid'], ['video', 'I see', 'v', 'video'], ['iubeo', 'I order', 'v'], ['maneo', 'I stay, remain', 'v', 'permanent'], ['teneo', 'I hold', 'v', 'tenacious'], ['rideo', 'I laugh', 'v', 'ridiculous'],
    ['bibo', 'I drink', 'v', 'imbibe'], ['curro', 'I run', 'v', 'current'], ['dico', 'I say', 'v', 'dictate'], ['duco', 'I lead', 'v', 'conduct'], ['lego', 'I read', 'v', 'legible'], ['mitto', 'I send', 'v', 'mission'],
    ['scribo', 'I write', 'v', 'scribble'], ['vinco', 'I conquer', 'v', 'invincible'], ['relinquo', 'I leave', 'v', 'relinquish'], ['audio', 'I hear', 'v', 'audio'], ['dormio', 'I sleep', 'v', 'dormitory'], ['venio', 'I come', 'v', 'convene'],
    ['capio', 'I take, capture', 'v', 'capture'], ['facio', 'I make, do', 'v', 'factory'], ['fugio', 'I flee', 'v', 'fugitive'], ['iacio', 'I throw', 'v', 'eject'],
    ['bonus', 'good', 'a', 'bonus'], ['malus', 'bad', 'a', 'malice'], ['magnus', 'big, great', 'a', 'magnify'], ['parvus', 'small', 'a'], ['multus', 'much, many', 'a', 'multiply'], ['laetus', 'happy', 'a'],
    ['longus', 'long', 'a', 'longitude'], ['altus', 'high, deep', 'a', 'altitude'], ['novus', 'new', 'a', 'novel'], ['miser', 'miserable', 'a', 'misery'], ['pulcher', 'beautiful', 'a'], ['iratus', 'angry', 'a', 'irate'],
    ['fessus', 'tired', 'a'], ['Romanus', 'Roman', 'a'], ['omnis', 'all, every', 'a', 'omnibus'], ['fortis', 'brave, strong', 'a', 'fortitude'], ['ingens', 'huge', 'a'], ['tristis', 'sad', 'a'],
    ['et', 'and', 'w'], ['sed', 'but', 'w'], ['non', 'not', 'w'], ['quod', 'because', 'w'], ['ubi', 'where, when', 'w'], ['tum', 'then', 'w'], ['iam', 'now, already', 'w'], ['semper', 'always', 'w'],
    ['saepe', 'often', 'w'], ['subito', 'suddenly', 'w'], ['tandem', 'at last', 'w'], ['olim', 'once upon a time', 'w'], ['cras', 'tomorrow', 'w'], ['heri', 'yesterday', 'w'], ['hodie', 'today', 'w'],
    ['diu', 'for a long time', 'w'], ['statim', 'at once', 'w'], ['tamen', 'however', 'w'], ['igitur', 'therefore', 'w'], ['etiam', 'also, even', 'w'], ['quoque', 'also', 'w'], ['mox', 'soon', 'w'], ['nunc', 'now', 'w']
  ];
  window.LATIN_VOCAB = VOC;
  const vg = g => VOC.filter(x => x[2] === g);

  const DERIV = [['aqua', 'water', 'aquarium', 'a tank of water for fish'], ['ambulo', 'I walk', 'ambulance', 'a vehicle that once had to walk alongside armies'], ['porto', 'I carry', 'portable', 'able to be carried'],
    ['scribo', 'I write', 'script', 'something written'], ['audio', 'I hear', 'audience', 'people who listen'], ['video', 'I see', 'vision', 'sight'], ['mater', 'mother', 'maternal', 'motherly'],
    ['pater', 'father', 'paternal', 'fatherly'], ['urbs', 'city', 'urban', 'to do with towns and cities'], ['navis', 'ship', 'navy', 'a fleet of warships'], ['miles', 'soldier', 'military', 'to do with soldiers'],
    ['nox', 'night', 'nocturnal', 'active at night'], ['terra', 'land, earth', 'territory', 'an area of land'], ['magnus', 'big', 'magnify', 'to make bigger'], ['multus', 'many', 'multiple', 'many parts'],
    ['timeo', 'I fear', 'timid', 'easily frightened'], ['dormio', 'I sleep', 'dormant', 'asleep, inactive'], ['fugio', 'I flee', 'fugitive', 'someone who has run away'], ['mors', 'death', 'mortal', 'certain to die'],
    ['corpus', 'body', 'corpse', 'a dead body'], ['vox', 'voice', 'vocal', 'using the voice'], ['equus', 'horse', 'equestrian', 'to do with horse riding'], ['rex', 'king', 'regal', 'royal'],
    ['amicus', 'friend', 'amicable', 'friendly'], ['bellum', 'war', 'belligerent', 'wanting to fight'], ['hostis', 'enemy', 'hostile', 'unfriendly'], ['tempus', 'time', 'temporary', 'lasting a short time'],
    ['vinco', 'I conquer', 'invincible', 'unable to be beaten'], ['lux', 'light', 'lucid', 'clear'], ['iter', 'journey', 'itinerary', 'a plan of a journey'], ['frater', 'brother', 'fraternal', 'brotherly'], ['civis', 'citizen', 'civilian', 'someone not in the armed forces']];
  window.LATIN_DERIV = DERIV;
  function derivQ() {
    const d = pick(DERIV), wrong = DERIV.filter(x => x[0] !== d[0]).map(x => x[2]);
    return L.choice(`Which English word comes from **${d[0]}** (${d[1]})?`, d[2], wrong, [`**${d[2]}** means ${d[3]}.`, `It comes from **${d[0]}** = ${d[1]}.`], 'Look for the Latin stem hiding inside the English word.');
  }

/* ================================================================ 8 Prepositions */
secs.push({
  id: 'preps', group: G3, icon: '🧭', title: 'Prepositions, place and time',
  notes: [
    { h: 'Prepositions take a case',
      p: ['A **preposition** is a little word like "into", "with" or "near". In Latin each preposition is followed by a noun in the **accusative** or the **ablative**.'],
      eq: ['ad villam = to the house (accusative)', 'cum amicis = with friends (ablative)'] },
    { h: '+ accusative (mostly movement towards, or position)',
      table: { head: ['Latin', 'English'], rows: [['ad', 'to, towards'], ['in', 'into, onto'], ['per', 'through, along'], ['trans', 'across'], ['contra', 'against'], ['prope', 'near'], ['circum', 'around'], ['post', 'after, behind'], ['ante', 'before, in front of'], ['inter', 'among, between'], ['propter', 'because of']] } },
    { h: '+ ablative (mostly position, or movement away)',
      table: { head: ['Latin', 'English'], rows: [['a / ab', 'from, away from; by (a person)'], ['e / ex', 'out of, from'], ['de', 'down from; about'], ['cum', 'with'], ['sine', 'without'], ['in', 'in, on'], ['sub', 'under'], ['pro', 'in front of; on behalf of, for']] },
      tip: 'The ablative ones spell **SPACED**: **S**ine, **P**ro, **A**/ab, **C**um, **E**/ex, **D**e. Then add **in** and **sub**. Use **ab** and **ex** before a vowel.' },
    { h: 'in: two meanings',
      eq: ['in villam ambulat = he walks **into** the house (accusative: movement)', 'in villa laborat = he works **in** the house (ablative: no movement)'],
      tip: 'Look at the ending of the noun, not just the preposition.' },
    { h: 'Place without a preposition',
      p: ['Names of **towns** and the words **domus** (home) and **rus** (countryside) don\'t use a preposition:'],
      list: ['**Romam** = to Rome · **domum** = home(wards)', '**Roma** = from Rome · **domo** = from home', '**Romae** = in Rome · **domi** = at home (an old case called the **locative**)'] },
    { h: 'Expressions of time',
      list: ['**Accusative** = how long: **tres dies** = for three days; **multos annos** = for many years.', '**Ablative** = when: **prima luce** = at dawn; **nocte** = at night; **tertio die** = on the third day.'],
      tip: '**A**ccusative = **A**ll the time (how long). Ab**l**ative = the moment (when).' }
  ],
  practice: [
    { title: 'What does the phrase mean?', gen: prepPhrase },
    { title: 'Which case follows it?', gen: prepCase }
  ],
  cards: [
    { q: 'Which prepositions take the ablative?', a: 'a/ab, e/ex, de, cum, sine, pro (SPACED) plus in (in/on) and sub.' },
    { q: 'What does **in** + accusative mean?', a: 'Into or onto (movement).' },
    { q: 'What does **in** + ablative mean?', a: 'In or on (no movement).' },
    { q: 'What does **per vias** mean?', a: 'Through the streets.' },
    { q: 'What does **propter** mean?', a: 'Because of (+ accusative).' },
    { q: 'How do you say "to Rome" and "in Rome"?', a: 'Romam (to Rome); Romae (in Rome).' },
    { q: 'What does **domi** mean?', a: 'At home.' },
    { q: 'What case shows "how long" something lasts?', a: 'The accusative: tres horas = for three hours.' },
    { q: 'What case shows "when" something happens?', a: 'The ablative: prima luce = at dawn.' },
    { q: 'What does **sine** mean?', a: 'Without (+ ablative).' }
  ],
  quiz: [
    { q: 'What does **trans flumen** mean?', options: ['Across the river', 'Along the river', 'Near the river', 'Out of the river'], answer: 0, explain: 'trans + accusative = across.' },
    { q: 'Which preposition takes the **ablative**?', options: ['sub', 'ad', 'per', 'prope'], answer: 0, explain: 'sub (under) takes the ablative.' },
    { q: 'What does **e templo** mean?', options: ['Out of the temple', 'Into the temple', 'In the temple', 'Towards the temple'], answer: 0, explain: 'e/ex = out of, from.' },
    { q: 'What does **multas horas** mean?', options: ['For many hours', 'In many hours', 'At many hours', 'Of many hours'], answer: 0, explain: 'Accusative of time = how long.' },
    { type: 'tf', q: '**in urbe** means "into the city".', answer: false, explain: 'urbe is ablative, so it means "in the city". "Into the city" = in urbem.' },
    { type: 'match', q: 'Match the phrase to its meaning.', pairs: [['ad villam', 'to the house'], ['in villa', 'in the house'], ['ex villa', 'out of the house'], ['prope villam', 'near the house']], explain: 'Watch the preposition and the ending.' },
    { q: 'What does **Romae manebat** mean?', options: ['He was staying in Rome', 'He was staying near Rome', 'He was staying away from Rome', 'He stayed for Rome'], answer: 0, explain: 'Romae = locative, "in Rome".' },
    { q: 'What does **nocte** mean?', options: ['At night', 'For the night', 'Of the night', 'Into the night'], answer: 0, explain: 'Ablative of time when.' }
  ],
  exam: [
    { q: 'Translate into English: **prima luce milites ex urbe per agros ad flumen festinaverunt.**', marks: 5, points: ['prima luce = at dawn / first light', 'milites = the soldiers', 'ex urbe = out of the city', 'per agros = through the fields', 'ad flumen festinaverunt = hurried to the river'], model: 'At dawn the soldiers hurried out of the city through the fields to the river.' },
    { q: 'Explain the difference in meaning between **in villam currit** and **in villa currit**.', marks: 2, points: ['in villam (accusative) = he runs into the house', 'in villa (ablative) = he runs in the house'], model: 'With the accusative (villam), in means "into": he runs into the house. With the ablative (villa), in means "in": he is running inside the house.' }
  ],
  words: [
    { w: 'preposition', syl: 'prep-o-si-tion', say: 'prep, oh, zish, un', def: 'A little word showing position or direction, like "into" or "with".', tip: 'It is **pre-positioned** – it comes before its noun.' },
    { w: 'locative', syl: 'lo-ca-tive', say: 'lock, a, tiv', def: 'An old case meaning "at" or "in", used for towns and domus: Romae, domi.', tip: 'Like **location**.' }
  ]
});

/* ================================================================ 9 Pronouns */
secs.push({
  id: 'pronouns', group: G3, icon: '👉', title: 'Pronouns: I, you, he, she, it',
  notes: [
    { h: 'Pronouns',
      p: ['A **pronoun** stands in place of a noun: I, me, you, he, him, she, her, it, they, them. Latin pronouns have cases, just like nouns.'] },
    { h: 'ego, tu, nos, vos',
      table: { head: ['Case', 'I / me', 'you (sg)', 'we / us', 'you (pl)'], rows: [['Nominative', 'ego', 'tu', 'nos', 'vos'], ['Accusative', 'me', 'te', 'nos', 'vos'], ['Genitive', 'mei', 'tui', 'nostrum', 'vestrum'], ['Dative', 'mihi', 'tibi', 'nobis', 'vobis'], ['Ablative', 'me', 'te', 'nobis', 'vobis']] },
      tip: 'The nominative ego, tu, nos, vos is only used for **emphasis** – the verb ending already tells you the person. **mecum** = with me, **tecum** = with you.' },
    { h: 'is, ea, id: he, she, it, they',
      table: { head: ['Case', 'Masculine', 'Feminine', 'Neuter'], rows: [['Nominative', 'is', 'ea', 'id'], ['Accusative', 'eum', 'eam', 'id'], ['Genitive', 'eius', 'eius', 'eius'], ['Dative', 'ei', 'ei', 'ei'], ['Ablative', 'eo', 'ea', 'eo'], ['Nom. plural', 'ei', 'eae', 'ea'], ['Acc. plural', 'eos', 'eas', 'ea'], ['Gen. plural', 'eorum', 'earum', 'eorum'], ['Dat. / Abl. plural', 'eis', 'eis', 'eis']] },
      tip: '**eum** = him, **eam** = her, **eos / eas** = them. With a noun, is means "that": **ea puella** = that girl.' },
    { h: 'Reflexive: se and suus',
      p: ['**se** means "himself / herself / themselves" – it refers back to the **subject**. **suus, sua, suum** means "his own / her own / their own".'],
      eq: ['Marcus se laudat. = Marcus praises himself.', 'Marcus eum laudat. = Marcus praises him (someone else).', 'Marcus amicum suum videt. = Marcus sees his (own) friend.', 'Marcus amicum eius videt. = Marcus sees his (another man\'s) friend.'] },
    { h: 'Possessive adjectives',
      p: ['**meus** (my), **tuus** (your), **noster** (our), **vester** (your, plural) and **suus** (his/her/their own) are adjectives like bonus, so they agree with the thing owned.'],
      eq: ['mater mea = my mother', 'in villa nostra = in our house', 'Mi fili! = O my son! (vocative of meus)'] }
  ],
  practice: [
    { title: 'is, ea, id: which form?', gen: () => L.tableCase('is, ea, id', IS, 'he, she, it') },
    { title: 'is, ea, id: make the form', gen: () => L.tableMake('is, ea, id', IS, 'he, she, it') },
    { title: 'ego and nos', gen: () => Math.random() < 0.5 ? L.tableCase('ego / nos', EGO, 'I, we') : L.tableMake('ego / nos', EGO, 'I, we') },
    { title: 'tu and vos', gen: () => Math.random() < 0.5 ? L.tableCase('tu / vos', TU, 'you') : L.tableMake('tu / vos', TU, 'you') }
  ],
  cards: [
    { q: 'What do **mihi** and **tibi** mean?', a: 'To / for me; to / for you.' },
    { q: 'What does **eum** mean?', a: 'Him (accusative masculine singular of is).' },
    { q: 'What does **eam** mean?', a: 'Her (accusative feminine singular).' },
    { q: 'What does **eius** mean?', a: 'His, her or its (genitive singular: "of him / her / it").' },
    { q: 'What does **eorum** mean?', a: 'Their (of them).' },
    { q: 'What is the difference between **se** and **eum**?', a: 'se refers back to the subject (himself). eum is someone else (him).' },
    { q: 'What does **suus** mean?', a: 'His own / her own / their own – the subject\'s.' },
    { q: 'What does **nobiscum** mean?', a: 'With us (cum is stuck on the end).' },
    { q: 'Why is **ego** not always used?', a: 'The verb ending already shows "I"; ego adds emphasis.' }
  ],
  quiz: [
    { q: 'What does **eos** mean?', options: ['Them (masculine)', 'Him', 'Her', 'Their'], answer: 0, explain: 'Accusative plural masculine of is.' },
    { q: 'What does **Marcus se necavit** mean?', options: ['Marcus killed himself', 'Marcus killed him', 'Marcus was killed', 'They killed Marcus'], answer: 0, explain: 'se refers back to the subject, Marcus.' },
    { q: 'How do you say "to me"?', options: ['mihi', 'me', 'mei', 'meus'], answer: 0, explain: 'Dative of ego.' },
    { type: 'tf', q: '**eius** can mean "her".', answer: true, explain: 'eius = of him / of her / of it – so "his", "her" or "its".' },
    { type: 'match', q: 'Match each pronoun to its meaning.', pairs: [['te', 'you (object)'], ['nos', 'we / us'], ['tibi', 'to you'], ['vobis', 'to / with you all']], explain: 'Learn ego, tu, nos, vos as a chant.' },
    { q: 'Best translation of **puer matrem suam amat**?', options: ['The boy loves his own mother', 'The boy loves her mother', 'His mother loves the boy', 'The boy loves their mother'], answer: 0, explain: 'suam refers to the subject (the boy) and agrees with matrem.' },
    { q: 'What does **ea villa** mean?', options: ['That house', 'Her house', 'In the house', 'Our house'], answer: 0, explain: 'With a noun, is/ea/id means "that".' }
  ],
  exam: [
    { q: 'Translate into English: **Quintus amicum vidit et ei pecuniam dedit.**', marks: 3, points: ['Quintus amicum vidit = Quintus saw his friend / a friend', 'et ei = and to him', 'pecuniam dedit = gave money'], model: 'Quintus saw his friend and gave him money.' },
    { q: 'Explain the difference between: (a) **pater filium suum laudavit** and (b) **pater filium eius laudavit**.', marks: 2, points: ['(a) suum: the father praised his own son', '(b) eius: the father praised someone else\'s son (his = another man\'s)'], model: 'In (a) suum refers back to the subject, so it is the father\'s own son. In (b) eius means "of him" – another man\'s son.' }
  ],
  words: [
    { w: 'pronoun', syl: 'pro-noun', say: 'pro, noun', def: 'A word used in place of a noun, like he, she or it.', tip: '**pro** (for) + **noun**.' },
    { w: 'reflexive', syl: 're-flex-ive', say: 'ree, flex, iv', def: 'A pronoun that bends back to the subject, like se (himself).', tip: 'It **reflects** back – like a mirror.' },
    { w: 'possessive', syl: 'pos-ses-sive', say: 'poz, ess, iv', def: 'Showing who owns something: meus, tuus, suus.', tip: 'Two double s\'s: po**ss**e**ss**ive.' }
  ]
});

/* ================================================================ 10 Irregular verbs & commands */
secs.push({
  id: 'irregular', group: G3, icon: '🌀', title: 'Irregular verbs, infinitives and commands',
  notes: [
    { h: 'possum: I can',
      p: ['**possum** = pot- + sum. It is usually followed by an **infinitive**.'],
      table: { head: ['', 'Present', 'Imperfect', 'Perfect'], rows: [['I', 'possum', 'poteram', 'potui'], ['you', 'potes', 'poteras', 'potuisti'], ['he / she', 'potest', 'poterat', 'potuit'], ['we', 'possumus', 'poteramus', 'potuimus'], ['you (pl)', 'potestis', 'poteratis', 'potuistis'], ['they', 'possunt', 'poterant', 'potuerunt']] },
      eq: ['currere possum = I can run', 'hostes vincere non poterant = they were not able to defeat the enemy'] },
    { h: 'volo and nolo: I want, I don\'t want',
      table: { head: ['', 'volo (I want)', 'nolo (I don\'t want)'], rows: [['I', 'volo', 'nolo'], ['you', 'vis', 'non vis'], ['he / she', 'vult', 'non vult'], ['we', 'volumus', 'nolumus'], ['you (pl)', 'vultis', 'non vultis'], ['they', 'volunt', 'nolunt']] },
      tip: 'Imperfect: **volebam**, **nolebam**. Perfect: **volui**, **nolui**. Infinitives: **velle**, **nolle**.' },
    { h: 'eo: I go',
      table: { head: ['', 'Present', 'Imperfect', 'Future', 'Perfect'], rows: [['I', 'eo', 'ibam', 'ibo', 'ii'], ['you', 'is', 'ibas', 'ibis', 'isti'], ['he / she', 'it', 'ibat', 'ibit', 'iit'], ['we', 'imus', 'ibamus', 'ibimus', 'iimus'], ['you (pl)', 'itis', 'ibatis', 'ibitis', 'istis'], ['they', 'eunt', 'ibant', 'ibunt', 'ierunt']] },
      p2: ['Compounds of eo work the same way: **redeo** (I go back), **exeo** (I go out), **ineo** (I go in), **adeo** (I go to), **pereo** (I die).'] },
    { h: 'Infinitives',
      p: ['The present infinitive is the 2nd principal part: **portare** (to carry), **esse** (to be), **posse** (to be able), **velle** (to want), **ire** (to go).',
        'It follows verbs like **possum**, **volo**, **nolo**, **iubeo** (I order), **constituo** (I decide), **audeo** (I dare), **debeo** (I ought).'],
      eq: ['dominus servos laborare iussit = the master ordered the slaves to work'] },
    { h: 'Commands (imperatives)',
      table: { head: ['Verb', 'To one person', 'To more than one'], rows: [['porto', 'porta!', 'portate!'], ['moneo', 'mone!', 'monete!'], ['rego', 'rege!', 'regite!'], ['audio', 'audi!', 'audite!'], ['capio', 'cape!', 'capite!']] },
      p2: ['Four short ones: **dic!** (say!), **duc!** (lead!), **fac!** (do!), **fer!** (bring!).', 'Negative command: **noli** (one person) or **nolite** (more than one) + infinitive: **noli timere!** = don\'t be afraid!'],
      tip: 'Look out for **-te** at the end: it often means a command to more than one person.' }
  ],
  practice: [
    { title: 'sum, possum, eo, volo: meanings', gen: () => L.verbMeaning(['sum', 'possum', 'eo', 'volo'], ['present', 'imperfect', 'future', 'perfect']) },
    { title: 'Say it in Latin', gen: () => L.verbMake(['sum', 'possum', 'eo', 'volo'], ['present', 'imperfect', 'future', 'perfect']) },
    { title: 'Commands', gen: imperative }
  ],
  cards: [
    { q: 'What does **possumus** mean?', a: 'We can / we are able.' },
    { q: 'What does **poterant** mean?', a: 'They were able / they could.' },
    { q: 'What does **vult** mean?', a: 'He / she wants.' },
    { q: 'What does **nolunt** mean?', a: 'They do not want / they refuse.' },
    { q: 'What does **eunt** mean?', a: 'They go.' },
    { q: 'What does **redeo** mean?', a: 'I go back, I return.' },
    { q: 'What is the infinitive of sum, possum, volo and eo?', a: 'esse, posse, velle, ire.' },
    { q: 'How do you tell one person "Don\'t shout!"?', a: 'noli clamare!' },
    { q: 'What are the four short imperatives?', a: 'dic (say), duc (lead), fac (do), fer (bring).' },
    { q: 'What does **audite!** mean?', a: 'Listen! (to more than one person)' }
  ],
  quiz: [
    { q: 'What does **potest** mean?', options: ['He can', 'He wants', 'He goes', 'He is'], answer: 0, explain: 'possum, potes, **potest**.' },
    { q: 'What does **ibimus** mean?', options: ['We will go', 'We were going', 'We go', 'We went'], answer: 0, explain: 'eo: future ibo, ibis, ibit, **ibimus**.' },
    { q: 'What does **nolite timere** mean?', options: ['Don\'t be afraid (all of you)!', 'You don\'t want to be afraid', 'They refuse to fear', 'Be afraid!'], answer: 0, explain: 'nolite + infinitive = a negative command to more than one person.' },
    { type: 'match', q: 'Match each verb to its meaning.', pairs: [['vis', 'you want'], ['is', 'you go'], ['es', 'you are'], ['potes', 'you can']], explain: 'Four short "you" forms – easy to mix up!' },
    { type: 'tf', q: '**dic!** is a command meaning "say!" or "tell!".', answer: true, explain: 'One of the four short imperatives: dic, duc, fac, fer.' },
    { q: 'What does **exire volebant** mean?', options: ['They wanted to go out', 'They went out willingly', 'They will want to go out', 'They did not want to go out'], answer: 0, explain: 'exire = to go out; volebant = they were wanting.' },
    { q: 'What does **portate!** mean?', options: ['Carry! (to several people)', 'You carried', 'Carry! (to one person)', 'To carry'], answer: 0, explain: '-te = plural command.' }
  ],
  exam: [
    { q: 'Translate into English: **"pueri," inquit magister, "nolite ludere! laborare debetis."**', marks: 4, points: ['"Boys," said the teacher', '"Don\'t play!"', 'laborare = to work', 'debetis = you ought / you must'], model: '"Boys," said the teacher, "don\'t play! You ought to work."' },
    { q: 'Translate into English: **Marcus Romam ire volebat, sed pater eum manere iussit.**', marks: 4, points: ['Marcus wanted / was wanting', 'to go to Rome', 'but his father ordered him', 'to stay'], model: 'Marcus wanted to go to Rome, but his father ordered him to stay.' }
  ],
  words: [
    { w: 'imperative', syl: 'im-per-a-tive', say: 'im, perr, a, tiv', def: 'A command form of a verb: porta! = carry!', tip: 'Like an **emperor** giving orders: **im-per-a-tive**.' },
    { w: 'compound', syl: 'com-pound', say: 'com, pound', def: 'A verb made of a prefix + a verb, like redeo = re (back) + eo (go).', tip: '**com** + **pound**.' }
  ]
});

/* ================================================================ 11 Relative clauses */
secs.push({
  id: 'relative', group: G3, icon: '🔗', title: 'Relative clauses: who, which',
  notes: [
    { h: 'What is a relative clause?',
      p: ['A **relative clause** adds information about a noun, using **qui, quae, quod** = who, which, that.'],
      eq: ['puella, quae in villa habitat, cantat.', '→ The girl, **who** lives in the house, is singing.'] },
    { h: 'qui, quae, quod',
      table: { head: ['Case', 'Masculine', 'Feminine', 'Neuter'], rows: [['Nominative', 'qui', 'quae', 'quod'], ['Accusative', 'quem', 'quam', 'quod'], ['Genitive', 'cuius', 'cuius', 'cuius'], ['Dative', 'cui', 'cui', 'cui'], ['Ablative', 'quo', 'qua', 'quo'], ['Nom. plural', 'qui', 'quae', 'quae'], ['Acc. plural', 'quos', 'quas', 'quae'], ['Gen. plural', 'quorum', 'quarum', 'quorum'], ['Dat. / Abl. plural', 'quibus', 'quibus', 'quibus']] } },
    { h: 'The golden rule',
      p: ['The relative pronoun takes its **gender and number** from the noun it refers to (the **antecedent**), but its **case** from its own job inside the relative clause.'],
      eq: ['servus, **quem** dominus punivit, fugit.', 'quem = masculine singular (like servus), accusative (the object of punivit).', '→ The slave, whom the master punished, ran away.'],
      tip: 'Translate: **who** (nominative), **whom** (accusative), **whose** (genitive), **to whom** (dative), **by / with whom** (ablative). For things, use **which**.' },
    { h: 'Translating step by step',
      list: ['Find the relative pronoun and the **comma** at the end of its clause.', 'Translate the main sentence\'s subject first, then the whole relative clause, then the rest.', 'Check: does the relative pronoun\'s gender and number match the noun just before it?'],
      eq: ['templum, quod Romani aedificaverant, ingens erat.', '→ The temple, which the Romans had built, was huge.'] }
  ],
  practice: [
    { title: 'qui, quae, quod: which form?', gen: () => L.tableCase('qui, quae, quod', QUI, 'who, which') },
    { title: 'Make the form', gen: () => L.tableMake('qui, quae, quod', QUI, 'who, which') },
    { title: 'Fill the gap', gen: () => L.bankQ([
      { q: 'Choose the word for the gap: **puella, ___ vidisti, pulchra est.** (the girl, whom you saw…)', a: 'quam', wrong: ['quae', 'quem', 'qua'], why: 'Feminine singular like puella; accusative because it is the object of vidisti.' },
      { q: 'Choose the word for the gap: **servi, ___ in agro laborant, fessi sunt.** (the slaves, who are working…)', a: 'qui', wrong: ['quos', 'quae', 'quorum'], why: 'Masculine plural like servi; nominative because it is the subject of laborant.' },
      { q: 'Choose the word for the gap: **templum, ___ spectamus, antiquum est.** (the temple, which we are looking at…)', a: 'quod', wrong: ['quem', 'quam', 'qui'], why: 'Neuter singular like templum; accusative – neuter quod looks the same.' },
      { q: 'Choose the word for the gap: **rex, ___ filia pulchra erat, laetus erat.** (the king, whose daughter…)', a: 'cuius', wrong: ['cui', 'quem', 'quorum'], why: 'Genitive singular = whose.' },
      { q: 'Choose the word for the gap: **amici, ___ donum dedi, gratias egerunt.** (the friends, to whom I gave a gift…)', a: 'quibus', wrong: ['quos', 'qui', 'cui'], why: 'Dative plural = to whom.' },
      { q: 'Choose the word for the gap: **femina, ___ cum ambulabam, mater mea est.** (the woman, with whom I was walking…)', a: 'qua', wrong: ['quam', 'quae', 'quo'], why: 'Ablative singular feminine after cum. (Latin often writes quacum.)' },
      { q: 'Choose the word for the gap: **dona, ___ portabat, magna erant.** (the gifts, which he was carrying…)', a: 'quae', wrong: ['quod', 'quas', 'quos'], why: 'Neuter plural like dona; accusative – neuter plural quae.' },
      { q: 'Choose the word for the gap: **milites, ___ dux laudavit, fortes erant.** (the soldiers, whom the leader praised…)', a: 'quos', wrong: ['qui', 'quas', 'quorum'], why: 'Masculine plural, accusative: the object of laudavit.' }
    ]) }
  ],
  cards: [
    { q: 'What does the relative pronoun take from its antecedent?', a: 'Gender and number.' },
    { q: 'What decides the case of the relative pronoun?', a: 'Its job inside its own clause.' },
    { q: 'What does **cuius** mean?', a: 'Whose (genitive singular).' },
    { q: 'What does **quibus** mean?', a: 'To whom / by whom / with whom (dative or ablative plural).' },
    { q: 'What does **quem** mean?', a: 'Whom (masculine singular accusative).' },
    { q: 'What is an antecedent?', a: 'The noun that a relative pronoun refers back to.' },
    { q: 'Give the masculine of qui in the singular.', a: 'qui, quem, cuius, cui, quo.' }
  ],
  quiz: [
    { q: 'In **puer, quem vidi, currebat**, why is quem masculine singular?', options: ['It refers to puer', 'It is the subject of currebat', 'It follows a comma', 'It is the object of currebat'], answer: 0, explain: 'Gender and number come from the antecedent, puer.' },
    { q: 'In **puer, quem vidi, currebat**, why is quem accusative?', options: ['It is the object of vidi', 'puer is accusative', 'It follows the verb', 'It is always accusative'], answer: 0, explain: 'Case comes from its job in the relative clause: I saw whom.' },
    { q: 'What does **femina, cuius filius aegrotabat, lacrimabat** mean?', options: ['The woman, whose son was ill, was crying', 'The woman, who was ill, was crying for her son', 'The son of the woman, who was crying, was ill', 'The woman was crying to her son, who was ill'], answer: 0, explain: 'cuius = whose.' },
    { type: 'tf', q: '**quae** can be feminine singular or neuter plural.', answer: true, explain: 'quae = feminine nominative singular, feminine nominative plural, or neuter nominative/accusative plural.' },
    { type: 'match', q: 'Match the form to its translation.', pairs: [['qui', 'who'], ['quem', 'whom'], ['cuius', 'whose'], ['cui', 'to whom']], explain: 'The cases again: nominative, accusative, genitive, dative.' }
  ],
  exam: [
    { q: 'Translate into English: **nauta, quem in via vidimus, navem novam habet.**', marks: 4, points: ['nauta = the sailor', 'quem in via vidimus = whom we saw in the street', 'navem novam = a new ship', 'habet = has'], model: 'The sailor, whom we saw in the street, has a new ship.' },
    { q: 'In **urbs, in qua habitabamus, magna erat**, explain the gender, number and case of **qua**.', marks: 3, points: ['Feminine singular', 'because it refers to urbs (feminine singular)', 'Ablative because it follows in meaning "in"'], model: 'qua is feminine singular because it refers to urbs, and ablative because it comes after in ("in which").' }
  ],
  words: [
    { w: 'relative', syl: 'rel-a-tive', say: 'rel, a, tiv', def: 'A relative clause gives more information about a noun: who…, which….', tip: 'It **relates** to the noun before it.' },
    { w: 'antecedent', syl: 'an-te-ce-dent', say: 'an, tee, see, dent', def: 'The noun a relative pronoun refers back to.', tip: '**ante** = before. It goes **before** the relative.' },
    { w: 'clause', syl: 'clause', say: 'claws', def: 'A part of a sentence with its own verb.', tip: 'Not "claws"! It has a **u** and ends in **-se**.' }
  ]
});

/* ================================================================ 12 Questions & translating */
secs.push({
  id: 'translating', group: G3, icon: '❓', title: 'Questions, joining words and translating',
  notes: [
    { h: 'Asking questions',
      table: { head: ['Latin', 'English'], rows: [['quis? quid?', 'who? what?'], ['cur?', 'why?'], ['ubi?', 'where?'], ['quo?', 'where to?'], ['unde?', 'where from?'], ['quando?', 'when?'], ['quomodo?', 'how?'], ['quot?', 'how many?'], ['-ne (on the first word)', 'turns a sentence into a question: venitne? = is he coming?'], ['nonne?', 'surely …? (expects "yes")'], ['num?', 'surely … not? (expects "no")']] } },
    { h: 'Joining words',
      table: { head: ['Latin', 'English'], rows: [['et', 'and'], ['et … et', 'both … and'], ['-que (on the second word)', 'and: pueri puellaeque = boys and girls'], ['sed', 'but'], ['quod', 'because'], ['ubi', 'when (with a perfect verb)'], ['dum', 'while'], ['tamen', 'however (often 2nd word)'], ['igitur', 'therefore (often 2nd word)'], ['enim', 'for (often 2nd word)'], ['nam', 'for']] },
      tip: '**ubi** can mean "where" or "when". With a perfect verb (ubi advenit) it usually means "when".' },
    { h: 'A method for any sentence',
      list: ['**Read** the whole sentence first. Spot the commas – each chunk is a clause.', 'Find the **main verb** (usually at the end). Who is doing it?', 'Find its **subject** (nominative) and **object** (accusative).', 'Add the other words in **chunks**: prepositions with their nouns, adjectives with their nouns.', 'Read your English back. Does it make sense? Does it fit the story?'],
      tip: 'Underline every verb before you start. A sentence with three verbs has three clauses.' },
    { h: 'Common traps',
      list: ['Not every **-a** is feminine singular: it can be neuter plural (**bella**) or ablative (**puella**).', 'Not every **-is** is the same: genitive singular (regis), dative/ablative plural (puellis, servis) or "you" (regis = you rule).', '**inquit** = "he/she said" – it goes inside the speech: "festinate!" inquit = "hurry!" he said.', 'Some verbs take the **dative**: **credo** (I believe), **faveo** (I favour), **impero** (I order), **persuadeo** (I persuade), **resisto** (I resist).'] }
  ],
  practice: [
    { title: 'Translate the sentence', gen: () => L.bankQ(SENT) },
    { title: 'Question and joining words', gen: () => L.vocabQ([['quis', 'who?', 'q'], ['quid', 'what?', 'q'], ['cur', 'why?', 'q'], ['ubi', 'where? / when', 'q'], ['quo', 'where to?', 'q'], ['unde', 'where from?', 'q'], ['quando', 'when?', 'q'], ['quomodo', 'how?', 'q'], ['quot', 'how many?', 'q'], ['nonne', 'surely …? (expects yes)', 'q'], ['num', 'surely … not? (expects no)', 'q'], ['et', 'and', 'j'], ['sed', 'but', 'j'], ['quod', 'because', 'j'], ['dum', 'while', 'j'], ['tamen', 'however', 'j'], ['igitur', 'therefore', 'j'], ['enim', 'for (because)', 'j'], ['-que', 'and (on the end of a word)', 'j'], ['inquit', 'he/she said', 'j']]) }
  ],
  cards: [
    { q: 'What does **nonne** expect as an answer?', a: 'Yes: "Surely …?"' },
    { q: 'What does **num** expect as an answer?', a: 'No: "Surely … not?"' },
    { q: 'What does **-ne** on the first word do?', a: 'Turns the sentence into a yes/no question.' },
    { q: 'What does **-que** mean?', a: '"and" – it is stuck on the end of the second word: senatus populusque = the senate and the people.' },
    { q: 'What are the steps for translating a sentence?', a: 'Read it all; find the main verb; find the subject and object; add the other chunks; check it makes sense.' },
    { q: 'What does **inquit** mean?', a: 'He / she said (used inside direct speech).' },
    { q: 'What does **quomodo** mean?', a: 'How?' },
    { q: 'Name three verbs that take the dative.', a: 'credo (I believe), faveo (I favour), impero (I order), persuadeo (I persuade), resisto (I resist).' },
    { q: 'What does **tamen** mean, and where does it usually go?', a: 'However – usually as the second word of its sentence.' }
  ],
  quiz: [
    { q: 'What does **unde venis?** mean?', options: ['Where are you coming from?', 'Where are you going?', 'When are you coming?', 'Why are you coming?'], answer: 0, explain: 'unde = from where.' },
    { q: 'What does **num ille timet?** expect?', options: ['The answer "no"', 'The answer "yes"', 'Any answer', 'No answer'], answer: 0, explain: 'num = surely … not?' },
    { q: 'What does **servi ancillaeque** mean?', options: ['Slaves and slave-women', 'Slaves or slave-women', 'Slaves of the slave-women', 'Slaves without slave-women'], answer: 0, explain: '-que = and.' },
    { type: 'tf', q: 'You should translate a Latin sentence word by word in the order it is written.', answer: false, explain: 'Find the verb and subject first; Latin word order is different from English.' },
    { type: 'match', q: 'Match the question word.', pairs: [['cur?', 'why?'], ['ubi?', 'where?'], ['quando?', 'when?'], ['quot?', 'how many?']], explain: 'Learn these as a set.' },
    { q: 'Best translation: **ubi dominus advenit, servi fugerunt.**', options: ['When the master arrived, the slaves fled', 'Where the master arrived, the slaves fled', 'The master arrived where the slaves fled', 'When the slaves fled, the master arrived'], answer: 0, explain: 'ubi + perfect = when.' },
    { q: 'Which verb takes a **dative** object?', options: ['credo', 'video', 'amo', 'porto'], answer: 0, explain: 'credo tibi = I believe you (literally "I give trust to you").' }
  ],
  exam: [
    { q: 'Translate into English: **"cur lacrimas, Iulia?" rogavit mater. "nonne laeta es?"**', marks: 4, points: ['"Why are you crying, Julia?"', 'her mother asked', '"Surely', 'you are happy?" / "aren\'t you happy?"'], model: '"Why are you crying, Julia?" asked her mother. "Surely you are happy?"' },
    { q: 'Translate into English: **dum milites dormiunt, hostes tamen castra oppugnaverunt.**', marks: 4, points: ['dum = while', 'milites dormiunt = the soldiers were sleeping (dum + present = past in English)', 'hostes tamen = however the enemy', 'castra oppugnaverunt = attacked the camp'], model: 'While the soldiers were sleeping, however, the enemy attacked the camp.' }
  ],
  words: [
    { w: 'conjunction', syl: 'con-junc-tion', say: 'con, junk, shun', def: 'A joining word, like et (and) or sed (but).', tip: 'A **junction** joins roads; a con**junction** joins clauses.' },
    { w: 'sentence', syl: 'sen-tence', say: 'sen, tense', def: 'A group of words with a main verb that makes complete sense.', tip: 'Ends in **-ence**, not -ance.' },
    { w: 'subject', syl: 'sub-ject', say: 'sub, ject', def: 'The person or thing doing the verb (nominative).', tip: '**sub** + **ject**.' }
  ]
});

/* ================================================================ 13 Vocabulary */
secs.push({
  id: 'vocab3', group: G4, icon: '📚', title: 'Core vocabulary and English derivations',
  notes: [
    { h: 'How to learn vocabulary',
      list: ['Learn **little and often** – ten words a day beats fifty the night before.', 'Say each word **aloud** and link it to an **English word** that comes from it (a derivation): **porto** → porter, portable.', 'Learn nouns with their **genitive and gender** (rex, regis, m.) and verbs with their **principal parts**.', 'Use the Practice drills: they mix the words up so you can\'t rely on the order.'] },
    { h: 'Derivations',
      p: ['A **derivation** is an English word that comes from a Latin one. In the exam you may be asked to give a derivation and explain the link.'],
      eq: ['navis (ship) → navy, naval', 'urbs (city) → urban', 'mater (mother) → maternal'],
      tip: 'Use the Latin **stem**, which is often clearer in the genitive: **corpus, corporis** → corporal, corporation; **iter, itineris** → itinerary.' },
    { h: 'Little words that matter',
      table: { head: ['Latin', 'English', 'Latin', 'English'], rows: [['semper', 'always', 'numquam', 'never'], ['saepe', 'often', 'subito', 'suddenly'], ['tandem', 'at last', 'statim', 'at once'], ['iam', 'now, already', 'mox', 'soon'], ['heri', 'yesterday', 'cras', 'tomorrow'], ['hodie', 'today', 'diu', 'for a long time'], ['olim', 'once upon a time', 'tum', 'then']] },
      tip: 'These little words are easy marks – and easy to forget. Drill them!' }
  ],
  practice: [
    { title: 'Nouns', gen: () => L.vocabQ(vg('n')) },
    { title: 'Verbs', gen: () => L.vocabQ(vg('v')) },
    { title: 'Adjectives', gen: () => L.vocabQ(vg('a')) },
    { title: 'Little words', gen: () => L.vocabQ(vg('w')) },
    { title: 'English to Latin', gen: () => L.vocabQ(VOC, 'en') },
    { title: 'Derivations', gen: derivQ }
  ],
  cards: VOC.filter((x, i) => i % 3 === 0).map(x => ({ q: `What does **${x[0]}** mean?`, a: x[1] + (x[3] ? ' (think: ' + x[3] + ')' : '') })),
  quiz: [
    { q: 'Which English word comes from **ambulo** (I walk)?', options: ['ambulance', 'amble', 'ambition', 'ambush'], answer: 0, explain: 'An ambulance was once a "walking hospital" that followed an army. (amble comes from it too, through French!)' },
    { q: 'What does **subito** mean?', options: ['suddenly', 'soon', 'at once', 'secretly'], answer: 0, explain: 'subito = suddenly.' },
    { q: 'What does **tandem** mean?', options: ['at last', 'together', 'however', 'then'], answer: 0, explain: 'A tandem bicycle has riders one after another… at last!' },
    { type: 'match', q: 'Match the Latin to the English.', pairs: [['iratus', 'angry'], ['fessus', 'tired'], ['laetus', 'happy'], ['tristis', 'sad']], explain: 'Feelings come up all the time in stories.' },
    { type: 'match', q: 'Match each word to its derivation.', pairs: [['nox', 'nocturnal'], ['hostis', 'hostile'], ['tempus', 'temporary'], ['vox', 'vocal']], explain: 'Use the genitive stem: noctis, hostis, temporis, vocis.' },
    { q: 'What does **numquam** mean?', options: ['never', 'now', 'not yet', 'nowhere'], answer: 0, explain: 'numquam = never; semper = always.' },
    { q: 'What does **relinquo** mean?', options: ['I leave', 'I return', 'I read again', 'I remain'], answer: 0, explain: 'English: relinquish = give up, leave behind.' },
    { type: 'tf', q: '**miles** means "a mile".', answer: false, explain: 'miles, militis = soldier (military).' }
  ],
  exam: [
    { q: 'For each Latin word, give an English word derived from it and explain the link: (a) **scribo** (b) **mater** (c) **fortis**.', marks: 6, points: ['scribo → script / scribble / describe', 'link: to do with writing', 'mater → maternal / maternity', 'link: to do with mothers', 'fortis → fortitude / fortify', 'link: strength or bravery'], model: '(a) scribble – to write messily (scribo = I write). (b) maternal – motherly (mater = mother). (c) fortitude – bravery (fortis = brave).' }
  ],
  words: [
    { w: 'derivation', syl: 'der-i-va-tion', say: 'derr, ih, vay, shun', def: 'An English word that comes from a Latin word.', tip: 'It is **derived** from Latin.' },
    { w: 'vocabulary', syl: 'vo-cab-u-la-ry', say: 'voe, cab, you, la, ree', def: 'The words of a language.', tip: 'Comes from **vox, vocis** = voice.' }
  ]
});

/* ================================================================ 14 Early Rome */
secs.push({
  id: 'earlyrome', group: G4, icon: '🐺', title: 'Stories of early Rome',
  notes: [
    { h: 'From Troy to Italy: Aeneas',
      p: ['The Romans believed they came from **Troy**. When the Greeks destroyed Troy (using the **wooden horse**), the Trojan prince **Aeneas** escaped carrying his old father **Anchises** and leading his son **Ascanius** (also called **Iulus**).',
        'Guided by the gods, Aeneas sailed to **Italy**. On the way he stayed in **Carthage** with Queen **Dido**, who loved him, but the gods ordered him to leave. Dido killed herself. In Italy Aeneas fought the local hero **Turnus** and founded a new people.'],
      tip: 'This is the story of **Vergil\'s Aeneid** – the verse set text you are likely to study at GCSE.' },
    { h: 'Romulus and Remus',
      p: ['Generations later, the twins **Romulus and Remus**, sons of the god **Mars**, were thrown into the river Tiber by a wicked king. A **she-wolf** found them and fed them, and a shepherd brought them up.',
        'The twins decided to found a city. They quarrelled, and **Romulus killed Remus**. Romulus named the city **Rome** and became its first king – traditionally in **753 BC**.'] },
    { h: 'The seven kings and the Republic',
      p: ['Rome was ruled by **seven kings**. The last, **Tarquinius Superbus** ("Tarquin the Proud"), was cruel. In **509 BC** the Romans threw him out and set up a **Republic**, ruled by two **consuls** elected every year, advised by the **senate**.',
        'The Romans hated the idea of a king (**rex**) for centuries afterwards.'] },
    { h: 'Heroes of the young Republic',
      list: ['**Horatius Cocles** held the bridge over the Tiber alone against the Etruscan army while the Romans cut it down behind him. Then he swam to safety.', '**Mucius Scaevola** was caught trying to kill the Etruscan king Lars Porsenna. He held his right hand in a fire to show he wasn\'t afraid – so he became "Scaevola" (left-handed).', '**Cloelia**, a girl held hostage, escaped and swam across the Tiber leading other hostages.'],
      tip: 'These stories teach Roman **values**: courage (virtus), duty (pietas) and loyalty to Rome.' },
    { h: 'Hannibal and Carthage',
      p: ['Rome fought three **Punic Wars** against **Carthage** in North Africa. In **218 BC** the Carthaginian general **Hannibal** crossed the **Alps** with elephants and beat the Romans badly, especially at **Cannae** (216 BC).',
        'Rome refused to give in. **Scipio** attacked Africa and beat Hannibal at **Zama** (202 BC). In **146 BC** Rome destroyed Carthage completely.'],
      tip: 'Vergil links the stories: Dido curses Aeneas, and the Romans saw her curse coming true in Hannibal.' }
  ],
  people: [
    { name: 'Aeneas', icon: '⛵', role: 'Trojan prince who escaped from Troy and sailed to Italy.', why: 'The Romans saw him as their ancestor. He is the hero of Vergil\'s Aeneid and is famous for pietas – duty to the gods, his family and his people.' },
    { name: 'Dido', icon: '👑', role: 'Queen of Carthage who loved Aeneas.', why: 'When Aeneas left her she cursed his people and killed herself – a "reason" for the later wars between Rome and Carthage.' },
    { name: 'Romulus', icon: '🐺', role: 'Founder and first king of Rome, traditionally in 753 BC.', why: 'Brought up by a she-wolf with his twin Remus, whom he later killed.' },
    { name: 'Tarquinius Superbus', icon: '😠', role: 'Tarquin the Proud, the seventh and last king of Rome.', why: 'His cruelty led to the end of the kings and the start of the Republic in 509 BC.' },
    { name: 'Horatius Cocles', icon: '🌉', role: 'Roman soldier who held the bridge over the Tiber.', why: 'A model of courage: he faced an army alone to save Rome.' },
    { name: 'Hannibal', icon: '🐘', role: 'Carthaginian general who crossed the Alps with elephants (218 BC).', why: 'He beat the Romans at Cannae but could not capture Rome, and was finally defeated by Scipio at Zama.' },
    { name: 'Scipio Africanus', icon: '🛡️', role: 'Roman general who defeated Hannibal at Zama in 202 BC.', why: 'He ended the Second Punic War and earned the name "Africanus".' }
  ],
  cards: [
    { q: 'Who did the Romans believe was their Trojan ancestor?', a: 'Aeneas.' },
    { q: 'Who were Aeneas\'s father and son?', a: 'Anchises (father) and Ascanius, also called Iulus (son).' },
    { q: 'Who was Dido?', a: 'Queen of Carthage, who loved Aeneas and killed herself when he left.' },
    { q: 'When was Rome traditionally founded, and by whom?', a: '753 BC, by Romulus.' },
    { q: 'Who fed Romulus and Remus?', a: 'A she-wolf.' },
    { q: 'When did the Romans throw out their last king?', a: '509 BC – Tarquinius Superbus. Then Rome became a Republic.' },
    { q: 'Who ran the Roman Republic?', a: 'Two consuls, elected each year, advised by the senate.' },
    { q: 'What did Horatius do?', a: 'He held the bridge over the Tiber against the Etruscan army.' },
    { q: 'Who crossed the Alps with elephants?', a: 'Hannibal of Carthage, in 218 BC.' },
    { q: 'Where was Hannibal finally defeated?', a: 'At Zama (202 BC), by Scipio.' },
    { q: 'What does **pietas** mean?', a: 'Duty and loyalty – to the gods, your family and your country.' }
  ],
  quiz: [
    { q: 'Which city did Aeneas escape from?', options: ['Troy', 'Carthage', 'Athens', 'Sparta'], answer: 0, explain: 'Troy was destroyed by the Greeks using the wooden horse.' },
    { q: 'Who killed Remus?', options: ['Romulus', 'The she-wolf', 'Aeneas', 'Tarquin'], answer: 0, explain: 'The twins quarrelled about the new city, and Romulus killed his brother.' },
    { q: 'What happened in 509 BC?', options: ['The last king was expelled and the Republic began', 'Rome was founded', 'Hannibal crossed the Alps', 'Carthage was destroyed'], answer: 0, explain: 'Tarquin the Proud was thrown out.' },
    { type: 'match', q: 'Match each person to the story.', pairs: [['Horatius', 'held the bridge'], ['Mucius Scaevola', 'put his hand in the fire'], ['Cloelia', 'swam the Tiber with hostages'], ['Hannibal', 'crossed the Alps']], explain: 'Stories of Roman courage.' },
    { type: 'tf', q: 'Dido was queen of Carthage.', answer: true, explain: 'Carthage was in North Africa – later Rome\'s great enemy.' },
    { q: 'Which battle was Hannibal\'s greatest victory?', options: ['Cannae', 'Zama', 'Actium', 'Troy'], answer: 0, explain: 'Cannae, 216 BC. He lost at Zama in 202 BC.' },
    { q: 'What quality was Aeneas most famous for?', options: ['pietas (duty)', 'cunning', 'cruelty', 'speed'], answer: 0, explain: 'Vergil calls him "pius Aeneas".' }
  ],
  exam: [
    { q: 'Explain why the story of Aeneas was important to the Romans.', marks: 3, points: ['It gave Rome a noble, ancient origin (from Troy)', 'Aeneas showed Roman values such as pietas', 'The family of Julius Caesar and Augustus claimed descent from Aeneas\'s son Iulus', 'The story of Dido explained the wars with Carthage'], model: 'The Aeneas story gave Rome a noble beginning linked to famous Troy. Aeneas showed pietas, the duty Romans admired. Augustus\'s family (the Julii) claimed descent from his son Iulus, and Dido\'s curse explained Rome\'s wars with Carthage.' }
  ],
  words: [
    { w: 'Republic', syl: 'Re-pub-lic', say: 'ree, pub, lick', def: 'Government without a king, from res publica = "the public thing".', tip: '**re** + **pub** + **lic**.' },
    { w: 'Carthage', syl: 'Car-thage', say: 'car, thidge', def: 'City in North Africa, Rome\'s great enemy.', tip: '**Car** + **th** + **age**.' },
    { w: 'Aeneas', syl: 'Ae-ne-as', say: 'ee, nee, ass', def: 'Trojan hero, ancestor of the Romans.', tip: 'Starts with **Ae** – said "ee".' }
  ]
});

})(window.SUBJECT.parts[0].sections);
