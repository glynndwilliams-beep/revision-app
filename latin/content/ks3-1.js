/* Latin – Year 9 (KS3), part 1: verbs, nouns and adjectives.
   Format: notes (h, p, eq, list, table, p2, tip), practice ({ title, gen } using window.LX), cards (q, a),
   quiz (multiple choice / 'tf' / 'match'), exam (q, marks, points, model), words (w, syl, say, def, tip).
   **word** = highlighted.  Latin is written without long marks (macrons), as in OCR exam papers. */
(function (secs) {
  const L = window.LX;
  const G1 = 'Verbs, nouns and adjectives', G2 = G1;
  const KS3V = ['porto', 'amo', 'voco', 'laudo', 'specto', 'neco', 'moneo', 'habeo', 'video', 'teneo', 'terreo', 'rego', 'duco', 'mitto', 'dico', 'scribo', 'audio', 'dormio', 'venio', 'punio', 'capio', 'facio', 'iacio'];
  const N12 = ['puella', 'femina', 'insula', 'villa', 'agricola', 'nauta', 'regina', 'unda', 'servus', 'dominus', 'amicus', 'equus', 'murus', 'puer', 'ager', 'magister', 'vir', 'bellum', 'templum', 'donum', 'oppidum', 'verbum'];
  const N3 = ['rex', 'dux', 'miles', 'comes', 'mater', 'pater', 'frater', 'soror', 'homo', 'uxor', 'civis', 'hostis', 'navis', 'urbs', 'mons', 'nox', 'nomen', 'corpus', 'iter', 'tempus', 'flumen', 'opus'];

/* ================================================================ 1 Present tense */
secs.push({
  id: 'present', group: G1, icon: '🏃', title: 'Verbs: the present tense',
  notes: [
    { h: 'How a Latin verb works',
      p: ['A Latin verb has a **stem** (the meaning) and an **ending** (who is doing it). The ending does the job of the English words I, you, he, we and they.'],
      table: { head: ['Ending', 'Person', 'porto'], rows: [['-o', 'I', 'porto = I carry'], ['-s', 'you (singular)', 'portas = you carry'], ['-t', 'he / she / it', 'portat = he carries'], ['-mus', 'we', 'portamus = we carry'], ['-tis', 'you (plural)', 'portatis = you carry'], ['-nt', 'they', 'portant = they carry']] },
      tip: 'Learn the endings as a chant: **o, s, t, mus, tis, nt**. They come back in almost every tense.' },
    { h: 'Two ways to translate',
      p: ['The present tense can be translated in two ways. **portat** = "he carries" or "he is carrying". Pick whichever sounds better in English.',
        'If there is no subject word, use he, she or it – whichever makes sense. **laborat** on its own = "he works" or "she works".'] },
    { h: 'The five families (conjugations)',
      p: ['Verbs belong to families called **conjugations**. You can tell the family from the **infinitive** (the "to …" form), which is the 2nd principal part.'],
      table: { head: ['', '1st', '2nd', '3rd', '4th', 'Mixed'], rows: [['Infinitive', 'port**are**', 'mon**ere**', 'reg**ere**', 'aud**ire**', 'cap**ere**'], ['I', 'porto', 'moneo', 'rego', 'audio', 'capio'], ['you', 'portas', 'mones', 'regis', 'audis', 'capis'], ['he / she', 'portat', 'monet', 'regit', 'audit', 'capit'], ['we', 'portamus', 'monemus', 'regimus', 'audimus', 'capimus'], ['you (pl)', 'portatis', 'monetis', 'regitis', 'auditis', 'capitis'], ['they', 'portant', 'monent', 'regunt', 'audiunt', 'capiunt']] },
      tip: '2nd conjugation (moneo) keeps an **e** all the way through. 3rd conjugation (rego) has **i** in the middle and **-unt** at the end. 4th and mixed have **-iunt**.' },
    { h: 'The verb "to be": sum',
      p: ['**sum** is irregular – it doesn\'t follow a pattern, so learn it by heart. It is the most common verb in Latin.'],
      table: { head: ['Latin', 'English'], rows: [['sum', 'I am'], ['es', 'you are'], ['est', 'he / she / it is'], ['sumus', 'we are'], ['estis', 'you (pl) are'], ['sunt', 'they are']] },
      p2: ['**est** can also mean "there is", and **sunt** "there are": **in villa sunt servi** = "there are slaves in the house".'] },
    { h: 'Where the verb goes',
      p: ['In Latin the verb usually comes **last** in the sentence. In English it comes near the start.'],
      eq: ['servus laborat. = The slave works.', 'puellae cantant. = The girls sing.'],
      tip: 'When you translate, find the verb at the end first, then look back for its subject.' }
  ],
  practice: [
    { title: 'What does it mean?', gen: () => L.verbMeaning(KS3V, ['present']) },
    { title: 'Say it in Latin', gen: () => L.verbMake(KS3V, ['present']) },
    { title: 'Who is doing it?', gen: () => L.verbPerson(KS3V, ['present']) },
    { title: 'The verb "to be" (sum)', gen: () => L.verbMeaning(['sum'], ['present']) }
  ],
  cards: [
    { q: 'What do the person endings -o, -s, -t, -mus, -tis, -nt mean?', a: 'I, you (singular), he/she/it, we, you (plural), they.' },
    { q: 'What does **portant** mean?', a: 'They carry / they are carrying.' },
    { q: 'What does **monemus** mean?', a: 'We warn / we are warning.' },
    { q: 'What is the infinitive, and why is it useful?', a: 'The "to …" form (portare = to carry). Its ending tells you the conjugation.' },
    { q: 'How do you tell the 2nd conjugation from the 3rd?', a: '2nd has -ere with a long e and keeps e (moneo, mones, monet). 3rd has -ere with a short e and uses i (rego, regis, regit) and -unt.' },
    { q: 'Give the present tense of **sum**.', a: 'sum, es, est, sumus, estis, sunt (I am, you are, he is, we are, you are, they are).' },
    { q: 'What can **est** mean apart from "he is"?', a: '"There is". sunt can mean "there are".' },
    { q: 'What does **audiunt** mean?', a: 'They hear / they are hearing.' },
    { q: 'Where does the verb usually go in a Latin sentence?', a: 'At the end.' },
    { q: 'What does **capitis** mean?', a: 'You (plural) take / are taking.' }
  ],
  quiz: [
    { q: 'What does **vocamus** mean?', options: ['We call', 'They call', 'You call', 'He calls'], answer: 0, explain: '-mus = we.' },
    { q: 'Which ending means "they"?', options: ['-nt', '-mus', '-tis', '-t'], answer: 0, explain: 'portant = they carry.' },
    { q: 'What does **dormit** mean?', options: ['He is sleeping', 'I am sleeping', 'They are sleeping', 'We are sleeping'], answer: 0, explain: '-t = he/she/it. dormio = I sleep.' },
    { q: 'Which conjugation is **audire**?', options: ['4th', '1st', '2nd', '3rd'], answer: 0, explain: 'Infinitives ending -ire are 4th conjugation.' },
    { q: 'What is "they rule" in Latin?', options: ['regunt', 'regent', 'regitis', 'regant'], answer: 0, explain: '3rd conjugation: rego, regis, regit, regimus, regitis, **regunt**.' },
    { q: 'What does **estis** mean?', options: ['You (plural) are', 'They are', 'We are', 'He is'], answer: 0, explain: 'sum, es, est, sumus, **estis**, sunt.' },
    { type: 'match', q: 'Match each verb to its meaning.', pairs: [['videt', 'he sees'], ['videmus', 'we see'], ['vides', 'you see'], ['vident', 'they see']], explain: 'Only the ending changes: -t, -mus, -s, -nt.' },
    { type: 'tf', q: '**laborat** can mean "she works".', answer: true, explain: '-t can be he, she or it – choose whatever fits the story.' },
    { q: 'What does **in agro sunt equi** mean?', options: ['There are horses in the field', 'The horses are in the fields', 'There is a horse in the field', 'The horses were in the field'], answer: 0, explain: 'sunt = "there are" here; equi is plural.' },
    { q: 'Which is the present tense of **capio** for "we"?', options: ['capimus', 'capiamus', 'capemus', 'capiunt'], answer: 0, explain: 'Mixed conjugation: capio, capis, capit, **capimus**, capitis, capiunt.' }
  ],
  exam: [
    { q: 'Translate into English: **servi in agro laborant.**', marks: 3, points: ['servi = the slaves (plural)', 'in agro = in the field', 'laborant = are working / work (they)'], model: 'The slaves are working in the field.' },
    { q: 'Translate into English: **puella cantat, sed nautae non audiunt.**', marks: 4, points: ['puella cantat = the girl sings / is singing', 'sed = but', 'nautae = the sailors (plural)', 'non audiunt = do not hear / are not listening'], model: 'The girl is singing, but the sailors are not listening.' },
    { q: 'Give the person (I, you, he…) and the meaning of: (a) **mittimus** (b) **times** (c) **faciunt**.', marks: 3, points: ['mittimus = we send', 'times = you (singular) fear', 'faciunt = they make / do'], model: '(a) we send (b) you fear (c) they make or do.' }
  ],
  words: [
    { w: 'conjugation', syl: 'con-ju-ga-tion', say: 'con, jew, gay, shun', def: 'A family of verbs that share the same endings.', tip: '**con** + **jug** + **ation**.' },
    { w: 'infinitive', syl: 'in-fin-i-tive', say: 'in, fin, ih, tiv', def: 'The "to …" form of a verb, e.g. portare = to carry.', tip: 'Three i\'s: **in-fin-i-tive**.' },
    { w: 'singular', syl: 'sin-gu-lar', say: 'sing, you, lar', def: 'Just one person or thing.', tip: 'A **single** one – ends in **-ar**.' },
    { w: 'plural', syl: 'plu-ral', say: 'ploo, rul', def: 'More than one.', tip: 'Ends in **-al**, not -el.' },
    { w: 'present', syl: 'pre-sent', say: 'prez, ent', def: 'The tense for things happening now.', tip: '**pre** + **sent**.' },
    { w: 'irregular', syl: 'ir-reg-u-lar', say: 'ear, reg, you, lar', def: 'Not following the usual pattern, like sum.', tip: 'Double **rr**: **ir** + **regular**.' }
  ]
});

/* ================================================================ 2 Nouns 1st & 2nd */
secs.push({
  id: 'nouns12', group: G2, icon: '🏺', title: 'Nouns and cases: 1st and 2nd declensions',
  notes: [
    { h: 'Why Latin has cases',
      p: ['In English, word **order** tells you who does what: "the dog bites the man" is not the same as "the man bites the dog". In Latin the **ending** tells you. The different endings are called **cases**.'],
      eq: ['servus dominum videt. = The slave sees the master.', 'dominum servus videt. = The slave sees the master. (same meaning!)'],
      tip: 'Never translate in Latin word order. Find the subject by its ending.' },
    { h: 'The six cases and their jobs',
      table: { head: ['Case', 'Job', 'Example'], rows: [['Nominative', 'Subject – who does the verb', 'the girl (sings)'], ['Vocative', 'Speaking to someone', 'O girl!'], ['Accusative', 'Object – who the verb is done to', '(I see) the girl'], ['Genitive', '"of"', 'of the girl / the girl\'s'], ['Dative', '"to" or "for"', 'to / for the girl'], ['Ablative', '"by", "with" or "from"', 'by / with / from the girl']] },
      tip: 'Remember the order with **"Nice Vikings Always Give Daisies Away"** – Nominative, Vocative, Accusative, Genitive, Dative, Ablative.' },
    { h: '1st declension: puella (girl)',
      p: ['Most 1st declension nouns end in **-a** and are feminine. A few that mean men\'s jobs are masculine: **agricola** (farmer), **nauta** (sailor), **poeta** (poet).'],
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nominative', 'puella', 'puellae'], ['Vocative', 'puella', 'puellae'], ['Accusative', 'puellam', 'puellas'], ['Genitive', 'puellae', 'puellarum'], ['Dative', 'puellae', 'puellis'], ['Ablative', 'puella', 'puellis']] },
      tip: '**puellae** could be genitive singular, dative singular or nominative plural. Let the rest of the sentence decide.' },
    { h: '2nd declension: servus (slave)',
      p: ['Most 2nd declension nouns end in **-us** and are masculine. Some end in **-er**, like **puer** (boy) and **ager** (field, stem agr-), and **vir** (man).'],
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nominative', 'servus', 'servi'], ['Vocative', 'serve', 'servi'], ['Accusative', 'servum', 'servos'], ['Genitive', 'servi', 'servorum'], ['Dative', 'servo', 'servis'], ['Ablative', 'servo', 'servis']] },
      tip: 'The vocative of -us nouns ends in **-e**: "Marce!" = "O Marcus!" Nouns in -ius end in **-i**: "fili!" = "O son!"' },
    { h: '2nd declension neuter: bellum (war)',
      p: ['Neuter nouns end in **-um**. They follow servus except for two rules that are true of **every** neuter noun:'],
      list: ['The **nominative and accusative are always the same**.', 'The nominative and accusative **plural end in -a**.'],
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nom. / Voc. / Acc.', 'bellum', 'bella'], ['Genitive', 'belli', 'bellorum'], ['Dative', 'bello', 'bellis'], ['Ablative', 'bello', 'bellis']] },
      tip: 'Careful: **bella** ending in -a is plural, not 1st declension singular.' },
    { h: 'Translating a sentence',
      list: ['Find the **verb** (usually last). Who is doing it – singular or plural?', 'Find the **subject**: a nominative that matches the verb.', 'Find the **object**: an accusative.', 'Fit in the other words (genitives, datives, ablatives).'],
      eq: ['agricola filiam nautae videt.', '→ The farmer sees the sailor\'s daughter.'] }
  ],
  practice: [
    { title: 'Which case is it?', gen: () => L.nounCase(N12) },
    { title: 'Make the right form', gen: () => L.nounMake(N12, true) },
    { title: 'What does it mean?', gen: () => L.nounMeaning(N12) }
  ],
  cards: [
    { q: 'What job does the **nominative** do?', a: 'It is the subject – who or what does the verb.' },
    { q: 'What job does the **accusative** do?', a: 'It is the object – who or what the verb is done to.' },
    { q: 'What does the **genitive** mean?', a: '"of" – e.g. servi = of the slave, the slave\'s.' },
    { q: 'What does the **dative** mean?', a: '"to" or "for" – e.g. puellae = to / for the girl.' },
    { q: 'What does the **ablative** mean?', a: '"by", "with" or "from" – and it is used after some prepositions.' },
    { q: 'Give the endings of puella.', a: 'a, a, am, ae, ae, a; ae, ae, as, arum, is, is.' },
    { q: 'Give the endings of servus.', a: 'us, e, um, i, o, o; i, i, os, orum, is, is.' },
    { q: 'What two rules are true of every neuter noun?', a: 'Nominative = accusative. Nominative and accusative plural end in -a.' },
    { q: 'What gender are agricola and nauta?', a: 'Masculine, even though they are 1st declension.' },
    { q: 'What does **puerorum** mean?', a: 'Of the boys.' },
    { q: 'What could **servo** be?', a: 'Dative or ablative singular: to/for the slave, or by/with/from the slave.' }
  ],
  quiz: [
    { q: 'Which case is the **object** of a verb?', options: ['Accusative', 'Nominative', 'Genitive', 'Dative'], answer: 0, explain: 'The accusative shows who the action is done to.' },
    { q: 'What does **servi dominum vident** mean?', options: ['The slaves see the master', 'The master sees the slaves', 'The slave sees the masters', 'The masters see the slave'], answer: 0, explain: 'servi = nominative plural (subject), dominum = accusative singular (object).' },
    { q: 'Which form is accusative plural of **puella**?', options: ['puellas', 'puellae', 'puellis', 'puellarum'], answer: 0, explain: 'puella, puellam … plural puellae, puellae, **puellas**.' },
    { q: 'What is **verba**?', options: ['Nominative or accusative plural neuter', 'Nominative singular feminine', 'Ablative singular', 'Genitive plural'], answer: 0, explain: 'verbum is neuter, so -a is the nominative/accusative plural.' },
    { type: 'match', q: 'Match the case to its meaning.', pairs: [['genitive', 'of'], ['dative', 'to / for'], ['ablative', 'by / with / from'], ['vocative', 'O …!']], explain: 'Learn the case jobs as well as the endings.' },
    { q: 'What does **filia agricolae** mean?', options: ['The farmer\'s daughter', 'The daughter\'s farmer', 'The farmer and the daughter', 'The daughters of the farmers'], answer: 0, explain: 'agricolae here is genitive singular: of the farmer.' },
    { type: 'tf', q: '**nauta** is a masculine noun.', answer: true, explain: 'Sailors were men – 1st declension, but masculine.' },
    { q: 'What is the vocative of **Marcus**?', options: ['Marce', 'Marcus', 'Marci', 'Marco'], answer: 0, explain: '-us nouns have a vocative in -e.' },
    { q: 'Which word is the subject in **puellam puer amat**?', options: ['puer', 'puellam', 'amat', 'there is no subject'], answer: 0, explain: 'puer is nominative. The boy loves the girl.' }
  ],
  exam: [
    { q: 'Translate into English: **dominus servis cibum dat.**', marks: 3, points: ['dominus = the master (subject)', 'servis = to the slaves (dative plural)', 'cibum dat = gives food'], model: 'The master gives food to the slaves.' },
    { q: 'In the sentence **amici agricolae equos spectant**, what case is **equos**, and why?', marks: 2, points: ['Accusative (plural)', 'It is the object of spectant (they are watching the horses)'], model: 'equos is accusative plural because it is the object of the verb spectant: "the farmer\'s friends are watching the horses".' },
    { q: 'Translate into English: **pueri in templo dona deae ponunt.**', marks: 4, points: ['pueri = the boys', 'in templo = in the temple', 'dona = gifts (object)', 'deae ponunt = put / place for the goddess (or: the goddess\'s gifts)'], model: 'The boys are placing gifts for the goddess in the temple.' }
  ],
  words: [
    { w: 'nominative', syl: 'nom-in-a-tive', say: 'nom, in, a, tiv', def: 'The case for the subject of the verb.', tip: 'It **names** who does it: **nom**-in-a-tive.' },
    { w: 'accusative', syl: 'ac-cu-sa-tive', say: 'a, cue, za, tiv', def: 'The case for the object of the verb.', tip: 'Double **c**, like **acc**use.' },
    { w: 'genitive', syl: 'gen-i-tive', say: 'jen, ih, tiv', def: 'The case meaning "of".', tip: '**gen** + **i** + **tive**.' },
    { w: 'dative', syl: 'da-tive', say: 'day, tiv', def: 'The case meaning "to" or "for".', tip: 'From **do, dare** = to give – you give **to** someone.' },
    { w: 'ablative', syl: 'ab-la-tive', say: 'ab, la, tiv', def: 'The case meaning "by", "with" or "from".', tip: 'Starts with **ab** = from.' },
    { w: 'vocative', syl: 'vo-ca-tive', say: 'vock, a, tiv', def: 'The case for speaking to someone.', tip: 'From **voco** = I call – like your **voice**.' },
    { w: 'declension', syl: 'de-clen-sion', say: 'dee, clen, shun', def: 'A family of nouns that share the same endings.', tip: 'Ends in **-sion**.' }
  ]
});

/* ================================================================ 3 Imperfect & future */
secs.push({
  id: 'impfut', group: G1, icon: '⏳', title: 'Imperfect and future tenses',
  notes: [
    { h: 'The imperfect tense: "was …ing"',
      p: ['The imperfect describes something that **was going on** or **used to happen** in the past. Its sign is **-ba-**, followed by the endings **-m, -s, -t, -mus, -tis, -nt**.'],
      table: { head: ['', '1st', '2nd', '3rd', '4th / Mixed'], rows: [['I', 'portabam', 'monebam', 'regebam', 'audiebam'], ['you', 'portabas', 'monebas', 'regebas', 'audiebas'], ['he / she', 'portabat', 'monebat', 'regebat', 'audiebat'], ['we', 'portabamus', 'monebamus', 'regebamus', 'audiebamus'], ['you (pl)', 'portabatis', 'monebatis', 'regebatis', 'audiebatis'], ['they', 'portabant', 'monebant', 'regebant', 'audiebant']] },
      tip: 'Translate as "was carrying", "used to carry", "kept carrying" or "began to carry" – whichever fits.' },
    { h: 'The future tense: "will"',
      p: ['The future has **two patterns**. 1st and 2nd conjugations use **-bo, -bis, -bit, -bimus, -bitis, -bunt**:'],
      eq: ['portabo = I will carry · monebit = he will warn · portabunt = they will carry'],
      p2: ['3rd, 4th and mixed conjugations use **-am, -es, -et, -emus, -etis, -ent**:'],
      table: { head: ['', '3rd: rego', '4th: audio', 'Mixed: capio'], rows: [['I', 'regam', 'audiam', 'capiam'], ['you', 'reges', 'audies', 'capies'], ['he / she', 'reget', 'audiet', 'capiet'], ['we', 'regemus', 'audiemus', 'capiemus'], ['you (pl)', 'regetis', 'audietis', 'capietis'], ['they', 'regent', 'audient', 'capient']] },
      tip: 'Rhyme: "**1 and 2, bo bi bu; 3 and 4, am and e**".' },
    { h: 'Watch out: regit or reget?',
      p: ['In the 3rd conjugation one letter changes the tense:'],
      eq: ['regit = he rules (present)', 'reget = he will rule (future)', 'regunt = they rule · regent = they will rule'],
      tip: 'But in the 2nd conjugation **monet** is present – the e belongs to the stem. Always check the conjugation first.' },
    { h: 'sum: imperfect and future',
      table: { head: ['', 'Imperfect (was)', 'Future (will be)'], rows: [['I', 'eram', 'ero'], ['you', 'eras', 'eris'], ['he / she', 'erat', 'erit'], ['we', 'eramus', 'erimus'], ['you (pl)', 'eratis', 'eritis'], ['they', 'erant', 'erunt']] },
      tip: 'These endings come back later as the pluperfect (-eram) and future perfect (-ero) endings.' }
  ],
  practice: [
    { title: 'What does it mean?', gen: () => L.verbMeaning(KS3V, ['present', 'imperfect', 'future']) },
    { title: 'Which tense is it?', gen: () => L.verbTenseQ(KS3V, ['present', 'imperfect', 'future']) },
    { title: 'Say it in Latin', gen: () => L.verbMake(KS3V, ['imperfect', 'future']) },
    { title: 'sum: was / will be', gen: () => L.verbMeaning(['sum'], ['present', 'imperfect', 'future']) }
  ],
  cards: [
    { q: 'What is the sign of the imperfect tense?', a: '-ba- (portabam, monebat, audiebant).' },
    { q: 'How can you translate **portabat**?', a: 'He was carrying / he used to carry / he kept carrying.' },
    { q: 'Give the future endings for the 1st and 2nd conjugations.', a: '-bo, -bis, -bit, -bimus, -bitis, -bunt.' },
    { q: 'Give the future endings for the 3rd, 4th and mixed conjugations.', a: '-am, -es, -et, -emus, -etis, -ent.' },
    { q: 'What is the difference between **ducit** and **ducet**?', a: 'ducit = he leads (present). ducet = he will lead (future).' },
    { q: 'What does **eramus** mean?', a: 'We were.' },
    { q: 'What does **erunt** mean?', a: 'They will be.' },
    { q: 'What does **audiemus** mean?', a: 'We will hear.' },
    { q: 'What does **videbant** mean?', a: 'They were seeing / they used to see.' }
  ],
  quiz: [
    { q: 'What does **clamabant** mean?', options: ['They were shouting', 'They will shout', 'They shout', 'They shouted'], answer: 0, explain: '-ba- = imperfect; -nt = they.' },
    { q: 'Which tense is **mittet**?', options: ['Future', 'Present', 'Imperfect', 'Perfect'], answer: 0, explain: 'mitto is 3rd conjugation, so -et is the future.' },
    { q: 'Which means "we will warn"?', options: ['monebimus', 'monemus', 'monebamus', 'moneamus'], answer: 0, explain: '2nd conjugation future: -bo, -bis, -bit, **-bimus**.' },
    { q: 'What does **erat** mean?', options: ['He was', 'He will be', 'He is', 'They were'], answer: 0, explain: 'eram, eras, **erat** = imperfect of sum.' },
    { type: 'tf', q: '**monet** is future tense.', answer: false, explain: 'moneo is 2nd conjugation: monet is present ("he warns"). The future is monebit.' },
    { q: 'What does **capiam** mean?', options: ['I will take', 'I was taking', 'I take', 'I have taken'], answer: 0, explain: 'Mixed conjugation future: capiam, capies, capiet.' },
    { type: 'match', q: 'Match each form of **porto** to its tense.', pairs: [['portat', 'present'], ['portabat', 'imperfect'], ['portabit', 'future']], explain: 'Look for -ba- (imperfect) and -bi- (future).' },
    { q: 'Which is the best translation of **servi semper laborabant**?', options: ['The slaves always used to work', 'The slaves will always work', 'The slaves always work', 'The slave was always working'], answer: 0, explain: 'semper = always. Imperfect "used to" fits a habit.' }
  ],
  exam: [
    { q: 'Translate into English: **olim nautae in insula habitabant.**', marks: 3, points: ['olim = once / once upon a time', 'nautae = the sailors', 'in insula habitabant = were living / used to live on the island'], model: 'Once upon a time the sailors used to live on the island.' },
    { q: 'Translate into English: **cras dominus servos ad oppidum mittet.**', marks: 3, points: ['cras = tomorrow', 'dominus … mittet = the master will send', 'servos ad oppidum = the slaves to the town'], model: 'Tomorrow the master will send the slaves to the town.' }
  ],
  words: [
    { w: 'imperfect', syl: 'im-per-fect', say: 'im, per, fect', def: 'The tense for something that was going on in the past: "was …ing".', tip: '**im** + **perfect**.' },
    { w: 'future', syl: 'fu-ture', say: 'few, cher', def: 'The tense for something that will happen.', tip: 'Ends in **-ture** like picture.' },
    { w: 'tense', syl: 'tense', say: 'tense', def: 'The form of a verb that shows when something happens.', tip: 'Ends in **-se**.' }
  ]
});

/* ================================================================ 4 Perfect */
secs.push({
  id: 'perfect', group: G1, icon: '✅', title: 'The perfect tense and principal parts',
  notes: [
    { h: 'The perfect tense: "did" or "has done"',
      p: ['The perfect describes a **single, completed** action in the past. **portavit** = "he carried" or "he has carried".',
        'It is built from the **perfect stem**, which you find in the **3rd principal part**. Every verb uses the same perfect endings:'],
      table: { head: ['Ending', 'portavi (I carried)', 'English'], rows: [['-i', 'portavi', 'I carried'], ['-isti', 'portavisti', 'you carried'], ['-it', 'portavit', 'he / she carried'], ['-imus', 'portavimus', 'we carried'], ['-istis', 'portavistis', 'you (pl) carried'], ['-erunt', 'portaverunt', 'they carried']] },
      tip: 'Chant: **i, isti, it, imus, istis, erunt**.' },
    { h: 'Principal parts',
      p: ['Every verb has **four principal parts**. Learn them together, like a chant:'],
      table: { head: ['1st: I …', '2nd: to …', '3rd: I …ed', '4th: having been …ed'], rows: [['porto', 'portare', 'portavi', 'portatum'], ['moneo', 'monere', 'monui', 'monitum'], ['rego', 'regere', 'rexi', 'rectum'], ['audio', 'audire', 'audivi', 'auditum'], ['capio', 'capere', 'cepi', 'captum']] },
      tip: 'The 3rd principal part (portavi) gives you the **perfect stem**: take off the -i → **portav-**.' },
    { h: 'How perfect stems are made',
      list: ['Add **-v-**: porto → portavi, audio → audivi.', 'Add **-u-**: moneo → monui, habeo → habui.', 'Add **-s-** (often seen as **-x-**): rego → rexi, dico → dixi, mitto → misi.', 'Change the vowel: venio → **veni**, video → **vidi**, capio → **cepi**, facio → **feci**.', 'Double the start: do → **dedi**, curro → **cucurri**, sto → **steti**.'],
      tip: 'If you see **-v-, -u-, -x-** or **-s-** just before the ending, think "perfect".' },
    { h: 'Same stem, different tense',
      p: ['A few verbs look almost the same in the present and the perfect. The vowel or a single letter changes:'],
      eq: ['venit = he comes · venit (long e) = he came – use the story to decide', 'videt = he sees · vidit = he saw', 'facit = he makes · fecit = he made', 'capit = he takes · cepit = he took'] },
    { h: 'sum and possum in the perfect',
      eq: ['fui, fuisti, fuit, fuimus, fuistis, fuerunt = I was / have been …', 'potui, potuisti, potuit … = I was able / could'] }
  ],
  practice: [
    { title: 'Which is the perfect?', gen: () => L.principal(['porto', 'amo', 'voco', 'moneo', 'habeo', 'video', 'teneo', 'iubeo', 'rego', 'duco', 'mitto', 'dico', 'scribo', 'vinco', 'relinquo', 'curro', 'audio', 'venio', 'invenio', 'capio', 'facio', 'iacio', 'do', 'sto', 'maneo', 'rideo']) },
    { title: 'What does it mean?', gen: () => L.verbMeaning(KS3V.concat(['iubeo', 'vinco', 'relinquo', 'curro', 'invenio']), ['present', 'perfect']) },
    { title: 'Which tense is it?', gen: () => L.verbTenseQ(KS3V, ['present', 'imperfect', 'future', 'perfect']) },
    { title: 'Say it in Latin', gen: () => L.verbMake(KS3V, ['imperfect', 'perfect']) }
  ],
  cards: [
    { q: 'Give the perfect endings.', a: '-i, -isti, -it, -imus, -istis, -erunt.' },
    { q: 'How do you translate the perfect?', a: '"I carried" or "I have carried" – a single, finished action.' },
    { q: 'Give the principal parts of **rego**.', a: 'rego, regere, rexi, rectum.' },
    { q: 'Give the principal parts of **video**.', a: 'video, videre, vidi, visum.' },
    { q: 'Give the principal parts of **capio**.', a: 'capio, capere, cepi, captum.' },
    { q: 'Give the principal parts of **do**.', a: 'do, dare, dedi, datum.' },
    { q: 'Give the principal parts of **venio**.', a: 'venio, venire, veni, ventum.' },
    { q: 'What does **dixerunt** mean?', a: 'They said.' },
    { q: 'What does **misisti** mean?', a: 'You sent.' },
    { q: 'What is the perfect of **sum**?', a: 'fui = I was / I have been.' },
    { q: 'What is the difference between the imperfect and the perfect?', a: 'Imperfect = ongoing or repeated (was …ing). Perfect = one completed action (…ed).' }
  ],
  quiz: [
    { q: 'What does **scripsit** mean?', options: ['He wrote', 'He writes', 'He was writing', 'He will write'], answer: 0, explain: 'scribo, scribere, **scripsi** → scripsit.' },
    { q: 'Which is the perfect of **duco**?', options: ['duxi', 'ducavi', 'ducui', 'ducsi'], answer: 0, explain: 'duco, ducere, **duxi**, ductum.' },
    { q: 'What does **cucurrerunt** mean?', options: ['They ran', 'They were running', 'They will run', 'They run'], answer: 0, explain: 'curro, currere, **cucurri** – with -erunt = they.' },
    { q: 'What does **fecimus** mean?', options: ['We made', 'We make', 'We will make', 'We were making'], answer: 0, explain: 'facio → feci (perfect). -imus = we.' },
    { type: 'match', q: 'Match each present to its perfect.', pairs: [['venio', 'veni'], ['video', 'vidi'], ['moneo', 'monui'], ['mitto', 'misi']], explain: 'Learn the principal parts as chants.' },
    { type: 'tf', q: '**portabat** and **portavit** both mean exactly the same.', answer: false, explain: 'portabat = he was carrying (imperfect). portavit = he carried (perfect).' },
    { q: 'Which person is **audivistis**?', options: ['You (plural)', 'We', 'They', 'You (singular)'], answer: 0, explain: '-istis = you (plural).' },
    { q: 'What is the **perfect stem** of **rego**?', options: ['rex-', 'reg-', 'rect-', 'rege-'], answer: 0, explain: 'From rexi: take off -i.' }
  ],
  exam: [
    { q: 'Translate into English: **Romani oppidum oppugnaverunt et multos cives ceperunt.**', marks: 4, points: ['Romani = the Romans', 'oppidum oppugnaverunt = attacked the town', 'et multos cives = and many citizens', 'ceperunt = captured / took'], model: 'The Romans attacked the town and captured many citizens.' },
    { q: 'Give the tense and meaning of: (a) **vidit** (b) **videbit** (c) **videbat**.', marks: 3, points: ['vidit = perfect: he saw', 'videbit = future: he will see', 'videbat = imperfect: he was seeing / used to see'], model: '(a) perfect, he saw (b) future, he will see (c) imperfect, he was seeing.' }
  ],
  words: [
    { w: 'perfect', syl: 'per-fect', say: 'per, fect', def: 'The tense for a single, finished action in the past.', tip: '**per** + **fect** – it is "finished", like perfect work.' },
    { w: 'principal', syl: 'prin-ci-pal', say: 'prin, sip, al', def: 'Principal parts are the four key forms of a verb.', tip: 'The **principal** (head teacher) is your **pal** – ends in **-pal**.' }
  ]
});

/* ================================================================ 5 Pluperfect & future perfect */
secs.push({
  id: 'plup', group: G1, icon: '🕰️', title: 'Pluperfect, future perfect and all six tenses',
  notes: [
    { h: 'The pluperfect: "had …ed"',
      p: ['The pluperfect goes one step further back than the perfect: something that **had happened** before something else. Use the **perfect stem** + the imperfect of sum (**-eram**).'],
      eq: ['portaveram = I had carried', 'rexerat = he had ruled', 'venerant = they had come'] },
    { h: 'The future perfect: "will have …ed"',
      p: ['Perfect stem + the future of sum (**-ero**), except "they" is **-erint**.'],
      eq: ['portavero = I will have carried', 'venerit = he will have come'],
      tip: 'In English we often use the present: **si venerit, laeti erimus** = "if he comes (will have come), we will be happy".' },
    { h: 'All six active tenses of porto',
      table: { head: ['Tense', 'he / she', 'they', 'Built from'], rows: [['Present', 'portat', 'portant', 'present stem'], ['Imperfect', 'portabat', 'portabant', 'present stem + -ba-'], ['Future', 'portabit', 'portabunt', 'present stem + -bi-'], ['Perfect', 'portavit', 'portaverunt', 'perfect stem'], ['Pluperfect', 'portaverat', 'portaverant', 'perfect stem + -era-'], ['Future perfect', 'portaverit', 'portaverint', 'perfect stem + -eri-']] },
      tip: 'Two questions find any tense: **Which stem?** (present or perfect) and **What is the sign?** (-ba-, -bi-, -era-, -eri- or nothing).' },
    { h: 'Spotting -era- and -eri-',
      p: ['Don\'t confuse the pluperfect with the 3rd person plural perfect: **portaverunt** (they carried) vs **portaverant** (they had carried). One letter!'] }
  ],
  practice: [
    { title: 'Which tense is it?', gen: () => L.verbTenseQ(KS3V, ['present', 'imperfect', 'future', 'perfect', 'pluperfect', 'future perfect']) },
    { title: 'What does it mean?', gen: () => L.verbMeaning(KS3V, ['present', 'imperfect', 'future', 'perfect', 'pluperfect', 'future perfect']) },
    { title: 'Say it in Latin', gen: () => L.verbMake(KS3V, ['perfect', 'pluperfect', 'future perfect']) }
  ],
  cards: [
    { q: 'How is the pluperfect made?', a: 'Perfect stem + -eram, -eras, -erat, -eramus, -eratis, -erant.' },
    { q: 'How do you translate the pluperfect?', a: '"had …ed" – e.g. portaverat = he had carried.' },
    { q: 'How is the future perfect made?', a: 'Perfect stem + -ero, -eris, -erit, -erimus, -eritis, -erint.' },
    { q: 'What does **miserant** mean?', a: 'They had sent.' },
    { q: 'What does **dixerit** mean?', a: 'He will have said.' },
    { q: 'What is the difference between **fecerunt** and **fecerant**?', a: 'fecerunt = they made (perfect). fecerant = they had made (pluperfect).' },
    { q: 'Which three tenses use the perfect stem?', a: 'Perfect, pluperfect and future perfect.' }
  ],
  quiz: [
    { q: 'What does **audiverat** mean?', options: ['He had heard', 'He heard', 'He will have heard', 'He was hearing'], answer: 0, explain: 'Perfect stem audiv- + -erat = pluperfect.' },
    { q: 'Which tense is **viderint**?', options: ['Future perfect', 'Pluperfect', 'Perfect', 'Future'], answer: 0, explain: 'vid- (perfect stem) + -erint.' },
    { q: 'Which means "we had warned"?', options: ['monueramus', 'monuimus', 'monebamus', 'monuerimus'], answer: 0, explain: 'monu- + -eramus.' },
    { type: 'match', q: 'Match each form of **rego** to its tense.', pairs: [['rexit', 'perfect'], ['rexerat', 'pluperfect'], ['rexerit', 'future perfect'], ['reget', 'future']], explain: 'rex- is the perfect stem.' },
    { type: 'tf', q: 'The pluperfect is built from the present stem.', answer: false, explain: 'It uses the perfect stem (from the 3rd principal part).' },
    { q: 'Best translation: **cum servi advenerant, dominus cenam paravit.** (cum = when)', options: ['When the slaves had arrived, the master prepared dinner', 'When the slaves arrive, the master prepares dinner', 'When the slaves arrived, the master will prepare dinner', 'The slaves had arrived and prepared dinner for the master'], answer: 0, explain: 'advenerant = pluperfect, had arrived; paravit = perfect, prepared.' }
  ],
  exam: [
    { q: 'Translate into English: **nuntii venerant, sed rex eos non audivit.**', marks: 4, points: ['nuntii venerant = the messengers had come', 'sed = but', 'rex = the king', 'eos non audivit = did not hear / listen to them'], model: 'The messengers had come, but the king did not listen to them.' },
    { q: 'Identify the tense of each verb: (a) **duxerant** (b) **ducent** (c) **duxerunt** (d) **ducebant**.', marks: 4, points: ['duxerant = pluperfect', 'ducent = future', 'duxerunt = perfect', 'ducebant = imperfect'], model: '(a) pluperfect (b) future (c) perfect (d) imperfect.' }
  ],
  words: [
    { w: 'pluperfect', syl: 'plu-per-fect', say: 'ploo, per, fect', def: 'The tense meaning "had …ed".', tip: '**plu** means "more" – it is "more than perfect", further back in time.' }
  ]
});

/* ================================================================ 6 3rd declension */
secs.push({
  id: 'nouns3', group: G2, icon: '👑', title: '3rd declension nouns',
  notes: [
    { h: 'The biggest family',
      p: ['The 3rd declension has nouns of **all three genders**, and their nominatives look very different: **rex**, **miles**, **nomen**, **mater**, **urbs**.',
        'The secret is the **genitive**. Take off **-is** to find the stem that the other endings go on. That\'s why vocabulary lists give two forms: **rex, regis** (king).'],
      eq: ['rex, reg-is → stem reg-', 'miles, milit-is → stem milit-', 'nomen, nomin-is → stem nomin-'] },
    { h: 'rex (king) – masculine and feminine',
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nominative', 'rex', 'reges'], ['Vocative', 'rex', 'reges'], ['Accusative', 'regem', 'reges'], ['Genitive', 'regis', 'regum'], ['Dative', 'regi', 'regibus'], ['Ablative', 'rege', 'regibus']] },
      tip: '**-es** could be nominative or accusative plural. **-i** is dative singular here – don\'t mix it up with 2nd declension plurals!' },
    { h: 'nomen (name) – neuter',
      p: ['The neuter rules again: nominative = accusative, and the plural ends in **-a**.'],
      table: { head: ['Case', 'Singular', 'Plural'], rows: [['Nom. / Voc. / Acc.', 'nomen', 'nomina'], ['Genitive', 'nominis', 'nominum'], ['Dative', 'nomini', 'nominibus'], ['Ablative', 'nomine', 'nominibus']] },
      tip: 'Neuter 3rd declension nouns often end in **-men** (flumen, nomen) or **-us** (corpus, tempus, opus). corpus is **not** 2nd declension!' },
    { h: 'i-stems: civis, urbs, navis',
      p: ['Some 3rd declension nouns have **-ium** instead of -um in the genitive plural. These are mostly nouns that have the same number of syllables in the nominative and genitive (**civis, civis**) or end in two consonants (**urbs, urbis; mons, montis**).'],
      eq: ['civium = of the citizens · urbium = of the cities · montium = of the mountains'] },
    { h: 'Which case is it? A checklist',
      list: ['**-em** → accusative singular', '**-is** → genitive singular (or nominative singular of i-stems like civis)', '**-i** → dative singular', '**-e** → ablative singular', '**-es** → nominative or accusative plural', '**-um / -ium** → genitive plural', '**-ibus** → dative or ablative plural'] }
  ],
  practice: [
    { title: 'Which case is it?', gen: () => L.nounCase(N3, true) },
    { title: 'Make the right form', gen: () => L.nounMake(N3, true) },
    { title: 'What does it mean?', gen: () => L.nounMeaning(N3) },
    { title: 'Mix: all three declensions', gen: () => L.nounCase(N12.concat(N3), true) }
  ],
  cards: [
    { q: 'How do you find the stem of a 3rd declension noun?', a: 'Take -is off the genitive singular: regis → reg-.' },
    { q: 'Give the endings of rex.', a: 'rex, rex, regem, regis, regi, rege; reges, reges, reges, regum, regibus, regibus.' },
    { q: 'Give the endings of nomen.', a: 'nomen, nomen, nomen, nominis, nomini, nomine; nomina, nomina, nomina, nominum, nominibus, nominibus.' },
    { q: 'What could **milites** be?', a: 'Nominative, vocative or accusative plural: the soldiers.' },
    { q: 'What does **regi** mean?', a: 'To / for the king (dative singular).' },
    { q: 'What is the genitive plural of **civis**?', a: 'civium – it is an i-stem.' },
    { q: 'What gender is **corpus, corporis**?', a: 'Neuter (3rd declension).' },
    { q: 'What does **-ibus** tell you?', a: 'Dative or ablative plural.' },
    { q: 'Give the nominative and genitive of the words for leader, soldier and name.', a: 'dux, ducis; miles, militis; nomen, nominis.' }
  ],
  quiz: [
    { q: 'What is the stem of **miles, militis**?', options: ['milit-', 'mil-', 'miles-', 'milite-'], answer: 0, explain: 'Take -is off the genitive: milit-is.' },
    { q: 'Which form is accusative singular of **mater**?', options: ['matrem', 'matrum', 'matre', 'materem'], answer: 0, explain: 'Stem matr- + -em.' },
    { q: 'What does **ducum** mean?', options: ['Of the leaders', 'The leaders', 'To the leader', 'By the leader'], answer: 0, explain: '-um = genitive plural.' },
    { q: 'What case is **rege** in **a rege**?', options: ['Ablative singular', 'Dative singular', 'Accusative singular', 'Nominative plural'], answer: 0, explain: '-e = ablative singular, after the preposition a/ab (from).' },
    { type: 'tf', q: '**tempora** is a 1st declension noun meaning "time".', answer: false, explain: 'It is the plural of tempus, temporis (neuter 3rd): "times".' },
    { type: 'match', q: 'Match the ending to the case (3rd declension).', pairs: [['-em', 'accusative singular'], ['-is', 'genitive singular'], ['-i', 'dative singular'], ['-ibus', 'dative / ablative plural']], explain: 'Use the checklist in the notes.' },
    { q: 'Best translation: **milites regi urbem tradiderunt.**', options: ['The soldiers handed over the city to the king', 'The king handed over the city to the soldiers', 'The soldier handed over the cities to the king', 'The soldiers handed over the king to the city'], answer: 0, explain: 'milites = subject, regi = dative (to the king), urbem = object.' },
    { q: 'Which word is NOT neuter?', options: ['mater', 'nomen', 'corpus', 'flumen'], answer: 0, explain: 'mater, matris is feminine.' }
  ],
  exam: [
    { q: 'Translate into English: **dux militibus nomina hostium dixit.**', marks: 4, points: ['dux = the leader', 'militibus = to the soldiers', 'nomina hostium = the names of the enemies', 'dixit = said / told'], model: 'The leader told the soldiers the names of the enemy.' },
    { q: 'Give the case and number of each word, and explain why: **pater filium in urbe reliquit.** (a) **pater** (b) **urbe**', marks: 4, points: ['pater: nominative singular', 'because it is the subject of reliquit', 'urbe: ablative singular', 'because it follows in (meaning "in")'], model: 'pater is nominative singular because it is the subject ("the father left his son"). urbe is ablative singular because in + ablative means "in the city".' }
  ],
  words: [
    { w: 'masculine', syl: 'mas-cu-line', say: 'mass, cue, lin', def: 'The male gender.', tip: '**mas** + **cu** + **line**.' },
    { w: 'feminine', syl: 'fem-i-nine', say: 'fem, ih, nin', def: 'The female gender.', tip: 'From **femina** = woman.' },
    { w: 'neuter', syl: 'neu-ter', say: 'new, ter', def: 'Neither masculine nor feminine. Nominative = accusative.', tip: '**ne** + **uter** = "not either" in Latin.' },
    { w: 'gender', syl: 'gen-der', say: 'jen, der', def: 'Masculine, feminine or neuter.', tip: 'Ends in **-der**.' }
  ]
});

/* ================================================================ 7 Adjectives */
secs.push({
  id: 'adjectives', group: G2, icon: '🎨', title: 'Adjectives and agreement',
  notes: [
    { h: 'Adjectives agree',
      p: ['An adjective describes a noun. In Latin it must **agree** with its noun in three ways: **case**, **number** and **gender**.'],
      eq: ['puella bona = the good girl', 'servos bonos = the good slaves (object)', 'bella longa = long wars'] },
    { h: 'bonus, bona, bonum',
      p: ['Most adjectives are like **bonus**: masculine like servus, feminine like puella, neuter like bellum. That\'s why they are listed with three endings.'],
      table: { head: ['Case', 'Masculine', 'Feminine', 'Neuter'], rows: [['Nominative', 'bonus', 'bona', 'bonum'], ['Accusative', 'bonum', 'bonam', 'bonum'], ['Genitive', 'boni', 'bonae', 'boni'], ['Dative', 'bono', 'bonae', 'bono'], ['Ablative', 'bono', 'bona', 'bono'], ['Nom. plural', 'boni', 'bonae', 'bona'], ['Acc. plural', 'bonos', 'bonas', 'bona'], ['Gen. plural', 'bonorum', 'bonarum', 'bonorum'], ['Dat. / Abl. plural', 'bonis', 'bonis', 'bonis']] },
      tip: 'Some drop the -us like puer: **miser, misera, miserum** (keeps the e); **pulcher, pulchra, pulchrum** (drops it).' },
    { h: 'Agreeing is not rhyming',
      p: ['The adjective matches the noun\'s case, number and gender – but the endings often **look different**, because the noun can be from another declension.'],
      eq: ['agricola bonus = the good farmer (agricola is masculine)', 'regem bonum = the good king (accusative)', 'nomina bona = good names (neuter plural)'],
      tip: 'To find the adjective for a noun, ask: which case? singular or plural? which gender? Then pick the matching ending from the bonus table.' },
    { h: 'Word order and adjectives on their own',
      list: ['Adjectives usually come **after** the noun: **vir fortis**. Adjectives of size and number often come **before**: **magna turba**, **multi servi**.', 'An adjective can be used **as a noun**: **boni** = good men, **multa** = many things, **omnia** = everything.', 'An adjective can be far away from its noun. Match them by their endings, not by their position.'] }
  ],
  practice: [
    { title: 'Make it agree', gen: () => L.agree(N12, ['bonus', 'malus', 'magnus', 'parvus', 'laetus', 'longus', 'novus', 'altus']) },
    { title: 'Agreeing is not rhyming', gen: () => L.agree(['agricola', 'nauta', 'rex', 'mater', 'miles', 'nomen', 'corpus', 'urbs', 'nox', 'iter'], ['bonus', 'magnus', 'parvus', 'laetus', 'novus']) },
    { title: '-er adjectives: miser, pulcher', gen: () => L.agree(N12.concat(['rex', 'mater', 'nomen']), ['miser', 'pulcher', 'sacer']) }
  ],
  cards: [
    { q: 'In which three ways must an adjective agree with its noun?', a: 'Case, number and gender.' },
    { q: 'Which declensions does bonus, bona, bonum follow?', a: 'Masculine: 2nd (servus). Feminine: 1st (puella). Neuter: 2nd neuter (bellum).' },
    { q: 'How do you say "the good farmer" (subject)?', a: 'agricola bonus – agricola is masculine.' },
    { q: 'What is "the big king" as an object?', a: 'regem magnum.' },
    { q: 'What does **multi** mean when it is used on its own?', a: 'Many men / many people.' },
    { q: 'What does **omnia** mean?', a: 'Everything (all things).' },
    { q: 'Give the feminine of **pulcher**.', a: 'pulchra (pulcher, pulchra, pulchrum).' },
    { q: 'Where do adjectives usually go?', a: 'After the noun, except adjectives of size and number, which often go before.' }
  ],
  quiz: [
    { q: 'Which adjective agrees with **puellas**?', options: ['bonas', 'bonos', 'bonae', 'bona'], answer: 0, explain: 'Accusative plural feminine.' },
    { q: 'Which adjective agrees with **nautae** (to the sailor)?', options: ['bono', 'bonae', 'boni', 'bonum'], answer: 0, explain: 'nauta is masculine, so the dative singular masculine is bono.' },
    { q: 'Which adjective agrees with **templa**?', options: ['magna', 'magnos', 'magnae', 'magnas'], answer: 0, explain: 'Neuter plural (nominative or accusative) ends in -a.' },
    { type: 'tf', q: 'In **rex bonus** the adjective agrees with the noun.', answer: true, explain: 'Both are nominative singular masculine – even though they don\'t rhyme.' },
    { q: 'What does **multi servi laborabant** mean?', options: ['Many slaves were working', 'The slave was working a lot', 'The slaves worked for many', 'Many will work for the slaves'], answer: 0, explain: 'multi agrees with servi (nominative plural).' },
    { type: 'match', q: 'Match each phrase to its meaning.', pairs: [['vir miser', 'the miserable man'], ['dona pulchra', 'beautiful gifts'], ['viae longae', 'long roads'], ['oppidum parvum', 'a small town']], explain: 'Each adjective matches its noun\'s case, number and gender.' },
    { q: 'Which word does **laeti** describe in **pueri puellam laeti salutant**?', options: ['pueri', 'puellam', 'salutant', 'nothing'], answer: 0, explain: 'laeti is nominative plural masculine, like pueri: "the happy boys greet the girl".' }
  ],
  exam: [
    { q: 'Translate into English: **agricola miser equum novum in agro magno non invenit.**', marks: 4, points: ['agricola miser = the miserable / unhappy farmer', 'equum novum = the new horse', 'in agro magno = in the big field', 'non invenit = did not find / could not find'], model: 'The unhappy farmer did not find the new horse in the big field.' },
    { q: 'In **reginam pulchram omnes amabant**, explain why **pulchram** has this ending.', marks: 2, points: ['It agrees with reginam', 'accusative, singular, feminine'], model: 'pulchram agrees with reginam, which is accusative singular feminine (the object of amabant).' }
  ],
  words: [
    { w: 'adjective', syl: 'ad-jec-tive', say: 'ad, jeck, tiv', def: 'A describing word, like bonus (good).', tip: '**ad** + **jec** + **tive**.' },
    { w: 'agreement', syl: 'a-gree-ment', say: 'a, gree, ment', def: 'When an adjective matches its noun\'s case, number and gender.', tip: 'Double **ee**.' }
  ]
});

})(window.SUBJECT.parts[0].sections);
