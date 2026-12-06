/* Latin – GCSE (OCR J282), part 2: sentences (syntax), vocabulary, exam skills and literature.
   Same format as ks3-1.js. Latin quotations from Vergil and Cicero are ancient (public domain).
   Examples marked "written for this app" are made-up sentences for practice. */
(function (secs) {
  const L = window.LX, pick = L.pick, shuffle = L.shuffle;
  const GS = 'Language: sentences', GV = 'Language: vocabulary and exam skills', GL = 'Literature (set texts)';

  /* ---------- subjunctive spotting ---------- */
  const SUBJV = ['porto', 'voco', 'specto', 'moneo', 'video', 'teneo', 'rego', 'mitto', 'duco', 'dico', 'audio', 'venio', 'punio', 'capio', 'facio'];
  function moodItems(v) {
    const r = L.root(v), inf = v.p[1], ps = L.pstem(v), P = L.ppp(v), E = 'm s t mus tis nt'.split(' '), EP = 'r ris tur mur mini ntur'.split(' '), items = [];
    const add = (arr, label) => arr.forEach((f, p) => items.push({ f, label, p }));
    add(E.map(e => inf + e), 'imperfect subjunctive');
    add('issem isses isset issemus issetis issent'.split(' ').map(e => ps + e), 'pluperfect subjunctive');
    add(E.map(e => r + { 1: 'e', 2: 'ea', 3: 'a', 4: 'ia', 5: 'ia' }[v.c] + e), 'present subjunctive');
    if (P) {
      add(EP.map(e => inf + e), 'imperfect subjunctive passive');
      add(['us essem', 'us esses', 'us esset', 'i essemus', 'i essetis', 'i essent'].map(e => P + e), 'pluperfect subjunctive passive');
    }
    ['present', 'imperfect', 'future', 'perfect', 'pluperfect'].forEach(t => add(L.verbTense(v, t, 'active'), t + ' indicative'));
    return items;
  }
  function moodQ() {
    const v = L.VERBS[pick(SUBJV)], all = moodItems(v);
    let it = pick(all); if (Math.random() < 0.6) it = pick(all.filter(x => /subjunctive/.test(x.label)));
    const ok = new Set(all.filter(x => x.f === it.f).map(x => x.label));
    return L.choice(`**${it.f}** comes from **${v.p.join(', ')}**. Which is it?`, it.label, [...new Set(all.map(x => x.label))].filter(l => !ok.has(l)),
      [`**${it.f}** is ${[...ok].join(' or ')}.`, 'Imperfect subjunctive = infinitive + person ending (portaret). Pluperfect subjunctive = perfect stem + -isse- (portavisset). Present subjunctive changes the vowel (portet, regat, audiat).'],
      'Can you see the whole infinitive inside it? Or -isse-?');
  }

  /* ---------- indirect statement ---------- */
  // [verb, object (accusative), English, gender of object]
  const ISV = [['porto', 'cibum', 'the food', 'm'], ['paro', 'cenam', 'dinner', 'f'], ['capio', 'pecuniam', 'the money', 'f'], ['mitto', 'epistulam', 'a letter', 'f'], ['custodio', 'portam', 'the gate', 'f'],
    ['duco', 'equum', 'the horse', 'm'], ['audio', 'clamorem', 'the shout', 'm'], ['video', 'navem', 'the ship', 'f'], ['scribo', 'epistulam', 'a letter', 'f'], ['trado', 'gladium', 'the sword', 'm']];
  const PINF = { 1: 'ari', 2: 'eri', 3: 'i', 4: 'iri', 5: 'i' };
  function indStatQ() {
    const [k, obj, oEn, g] = pick(ISV), v = L.VERBS[k], r = L.root(v), P = L.ppp(v), past = Math.random() < 0.6, [b, s3, pa, ing, pp] = v.en;
    const oe = g === 'm' ? 'um' : 'am', Obj = oEn[0].toUpperCase() + oEn.slice(1);
    const act = (lat, en) => ['servum ' + obj + ' ' + lat, 'the slave ' + en + ' ' + oEn];
    const pas = (lat, en) => [obj + ' ' + lat, oEn + ' ' + en];
    const inf = [
      act(v.p[1], past ? 'was ' + ing : 'is ' + ing).concat(['present active', v.p[1]]),
      pas(r + PINF[v.c], past ? 'was being ' + pp : 'is being ' + pp).concat(['present passive', r + PINF[v.c]]),
      act(L.pstem(v) + 'isse', past ? 'had ' + pp : 'has ' + pp).concat(['perfect active', L.pstem(v) + 'isse']),
      pas(P + oe + ' esse', past ? 'had been ' + pp : 'has been ' + pp).concat(['perfect passive', P + oe + ' esse']),
      act(P + 'urum esse', past ? 'would ' + b : 'will ' + b).concat(['future active', P + 'urum esse'])];
    const it = pick(inf), lead = past ? 'nuntius dixit' : 'nuntius dicit', enLead = past ? 'The messenger said that ' : 'The messenger says that ';
    return L.choice(`Translate: **${lead} ${it[0]}.**`, enLead + it[1] + '.', inf.filter(x => x !== it).map(x => enLead + x[1] + '.'),
      [`The accusative (${it[0].split(' ')[0]}) is the subject of the infinitive; add "that" in English.`, `**${it[3]}** is the ${it[2]} infinitive of ${v.p[0]}.`, past ? 'After a past verb (dixit), move the tense back: present → "was", perfect → "had", future → "would".' : 'After a present verb (dicit), keep the tenses: "is", "has", "will".'],
      'Which infinitive is it? -re = present, -isse = perfect, -urus esse = future, -i / -ri = passive.');
  }

  /* ---------- construction spotting ---------- */
  const KINDS = ['purpose clause', 'indirect command', 'result clause', 'indirect question', 'cum clause', 'indirect statement', 'ablative absolute'];
  const CON = [
    { la: '**Romani, ut urbem defenderent,** muros altos aedificaverunt.', kind: 'purpose clause', en: 'The Romans built high walls in order to defend the city.', why: 'ut + subjunctive after an action, saying what it was for.' },
    { la: 'servus festinavit **ne a domino puniretur.**', kind: 'purpose clause', en: 'The slave hurried so that he would not be punished by his master.', why: 'ne + subjunctive = "so that … not", "to avoid …".' },
    { la: 'milites ad oppidum venerunt **ut cibum peterent.**', kind: 'purpose clause', en: 'The soldiers came to the town to look for food.', why: 'ut + subjunctive explaining why they came.' },
    { la: 'dux militibus imperavit **ut fortiter pugnarent.**', kind: 'indirect command', en: 'The leader ordered the soldiers to fight bravely.', why: 'A verb of ordering (impero) + ut + subjunctive.' },
    { la: 'mater filium oravit **ne in silvam iret.**', kind: 'indirect command', en: 'The mother begged her son not to go into the wood.', why: 'A verb of begging (oro) + ne + subjunctive.' },
    { la: 'amici Marco persuaserunt **ut Romam rediret.**', kind: 'indirect command', en: 'His friends persuaded Marcus to return to Rome.', why: 'persuadeo (+ dative) + ut + subjunctive.' },
    { la: 'tempestas tam saeva erat **ut nautae navigare non possent.**', kind: 'result clause', en: 'The storm was so savage that the sailors could not sail.', why: 'tam (so) warns you: ut + subjunctive = "that" (the result).' },
    { la: 'puella tam pulchra erat **ut omnes eam amarent.**', kind: 'result clause', en: 'The girl was so beautiful that everyone loved her.', why: 'tam … ut = so … that.' },
    { la: 'tot hostes aderant **ut Romani fugerent.**', kind: 'result clause', en: 'So many enemies were there that the Romans fled.', why: 'tot (so many) … ut + subjunctive.' },
    { la: 'nescio **cur lacrimes.**', kind: 'indirect question', en: 'I do not know why you are crying.', why: 'A question word (cur) + subjunctive after a verb of knowing.' },
    { la: 'dux rogavit **ubi hostes essent.**', kind: 'indirect question', en: 'The leader asked where the enemy were.', why: 'A question word (ubi) + subjunctive after "asked".' },
    { la: 'pater filium rogavit **quis eum vulneravisset.**', kind: 'indirect question', en: 'The father asked his son who had wounded him.', why: 'quis + pluperfect subjunctive = "who had …".' },
    { la: '**cum Romam advenisset,** Marcus amicos salutavit.', kind: 'cum clause', en: 'When Marcus had arrived at Rome, he greeted his friends.', why: 'cum + pluperfect subjunctive = "when … had …".' },
    { la: '**cum servi fessi essent,** dominus eos dormire iussit.', kind: 'cum clause', en: 'Since the slaves were tired, the master ordered them to sleep.', why: 'cum + subjunctive can mean "since".' },
    { la: 'nuntius dixit **hostes appropinquare.**', kind: 'indirect statement', en: 'The messenger said that the enemy were approaching.', why: 'A verb of saying + accusative + infinitive.' },
    { la: 'credimus **deos nos servaturos esse.**', kind: 'indirect statement', en: 'We believe that the gods will save us.', why: 'A verb of believing + accusative + future infinitive.' },
    { la: 'Marcus sensit **se a comitibus relictum esse.**', kind: 'indirect statement', en: 'Marcus realised that he had been left behind by his companions.', why: 'A verb of realising + accusative (se) + perfect passive infinitive.' },
    { la: '**urbe capta,** hostes discesserunt.', kind: 'ablative absolute', en: 'When the city had been captured, the enemy departed.', why: 'Noun + participle in the ablative.' },
    { la: '**rege mortuo,** cives novum regem elegerunt.', kind: 'ablative absolute', en: 'After the king had died, the citizens chose a new king.', why: 'rege mortuo: noun + participle in the ablative.' },
    { la: '**clamore audito,** omnes ad forum cucurrerunt.', kind: 'ablative absolute', en: 'When the shout had been heard, everyone ran to the forum.', why: 'Noun + participle in the ablative.' }
  ];
  const kindQ = only => () => L.kindQ(only ? CON.filter(c => only.includes(c.kind)) : CON, only || KINDS, 'Which construction is in bold?');

  /* ---------- translation banks for the clause topics ---------- */
  const T_PURP = [
    { q: 'Translate: **ad forum festinavimus ut amicos videremus.**', a: 'We hurried to the forum to see our friends.', wrong: ['We hurried to the forum so that our friends saw us.', 'We hurried to the forum and saw our friends.', 'Our friends hurried to the forum to see us.'], why: 'ut + imperfect subjunctive = purpose: "to see".' },
    { q: 'Translate: **dominus servis imperavit ut cenam pararent.**', a: 'The master ordered the slaves to prepare dinner.', wrong: ['The master ordered the slaves so that he could prepare dinner.', 'The slaves ordered the master to prepare dinner.', 'The master prepared dinner for the slaves.'], why: 'impero + ut = indirect command.' },
    { q: 'Translate: **te oro ne discedas.**', a: 'I beg you not to leave.', wrong: ['I beg you to leave.', 'You beg me not to leave.', 'I beg you so that you will leave.'], why: 'ne = not, in an indirect command.' },
    { q: 'Translate: **milites media nocte profecti sunt ne ab hostibus viderentur.**', a: 'The soldiers set out in the middle of the night so that they would not be seen by the enemy.', wrong: ['The soldiers set out in the middle of the night to see the enemy.', 'The soldiers were seen by the enemy when they set out at midnight.', 'The enemy set out at midnight so that the soldiers would not see them.'], why: 'ne + passive subjunctive: "so that they would not be seen".' },
    { q: 'Translate: **mater filiae persuasit ut domi maneret.**', a: 'The mother persuaded her daughter to stay at home.', wrong: ['The daughter persuaded her mother to stay at home.', 'The mother stayed at home to persuade her daughter.', 'The mother persuaded her daughter not to stay at home.'], why: 'persuadeo + dative + ut.' }
  ];
  const T_RES = [
    { q: 'Translate: **tam fessi erant ut statim dormirent.**', a: 'They were so tired that they fell asleep at once.', wrong: ['They were tired so that they could sleep at once.', 'They were so tired that they could not sleep.', 'They slept at once because they were tired.'], why: 'tam … ut = so … that (result).' },
    { q: 'Translate: **nescimus quid fecerint.**', a: 'We do not know what they have done.', wrong: ['We do not know what they will do.', 'They do not know what we have done.', 'We know what they have done.'], why: 'Indirect question: quid + subjunctive.' },
    { q: 'Translate: **rex rogavit cur cives clamarent.**', a: 'The king asked why the citizens were shouting.', wrong: ['The king asked the citizens to shout.', 'The citizens asked why the king was shouting.', 'The king shouted at the citizens to ask why.'], why: 'cur + imperfect subjunctive after a past verb.' },
    { q: 'Translate: **tantus erat clamor ut nemo verba ducis audiret.**', a: 'The noise was so great that no one heard the leader\'s words.', wrong: ['The noise was great so that no one would hear the leader.', 'The leader shouted so loudly that everyone heard his words.', 'No one heard the leader because he did not shout.'], why: 'tantus … ut = so great … that.' },
    { q: 'Translate: **dux exploratores rogavit quot hostes vidissent.**', a: 'The leader asked the scouts how many enemies they had seen.', wrong: ['The leader asked the scouts to see how many enemies there were.', 'The scouts asked the leader how many enemies he had seen.', 'The leader saw how many scouts the enemy had.'], why: 'quot + pluperfect subjunctive = "how many … had …".' }
  ];

  /* ---------- cases ---------- */
  const CASEQ = [
    { q: 'Why is **gladio** ablative in **miles gladio vulneratus est**?', a: 'Ablative of instrument: "with a sword"', wrong: ['Ablative of time: "at the time of the sword"', 'Dative: "to the sword"', 'Ablative after a preposition'], why: 'The thing used to do something goes in the ablative without a preposition.' },
    { q: 'Why is **tres horas** accusative in **tres horas laborabat**?', a: 'Accusative of time: "for three hours"', wrong: ['Object of laborabat', 'Accusative after a preposition', 'Accusative of place: "to three hours"'], why: 'How long = accusative.' },
    { q: 'Why is **tertio die** ablative in **tertio die advenerunt**?', a: 'Ablative of time when: "on the third day"', wrong: ['Ablative of instrument: "with the third day"', 'Accusative of time: "for three days"', 'Ablative of comparison'], why: 'When = ablative.' },
    { q: 'Why is **mihi** dative in **mihi librum dedit**?', a: 'Indirect object: "to me"', wrong: ['Ablative: "by me"', 'Genitive: "of me"', 'Subject of dedit'], why: 'The person something is given to goes in the dative.' },
    { q: 'Why is **Romam** accusative in **Romam iter fecit**?', a: 'Motion towards a town: "to Rome"', wrong: ['Object of fecit', 'Accusative of time', 'Locative: "in Rome"'], why: 'Names of towns need no preposition: accusative = to.' },
    { q: 'Why is **magna voce** ablative in **magna voce clamavit**?', a: 'Ablative of manner: "in a loud voice"', wrong: ['Ablative of time: "at a loud voice"', 'Ablative after cum', 'Dative: "to a loud voice"'], why: 'How something is done = ablative (manner).' },
    { q: 'Why is **civibus** dative in **dux civibus credebat**?', a: 'credo takes a dative object', wrong: ['It is the subject', 'Ablative of instrument', 'Dative of time'], why: 'credo, faveo, impero, persuadeo, resisto and noceo take the dative.' },
    { q: 'Why is **militum** genitive in **multi militum**?', a: 'Genitive meaning "of": "many of the soldiers"', wrong: ['Accusative plural', 'Genitive of time', 'Subject of the sentence'], why: 'The genitive shows a part of a group (partitive).' },
    { q: 'Why is **Romae** used in **Romae habitabat**?', a: 'Locative: "in Rome"', wrong: ['Genitive: "of Rome"', 'Dative: "to Rome"', 'Nominative plural'], why: 'Town names and domus have a locative case: Romae, domi.' },
    { q: 'Why is **patre** ablative in **filius altior est patre**?', a: 'Ablative of comparison: "than his father"', wrong: ['Ablative of instrument: "with his father"', 'Ablative of time', 'Ablative after a/ab'], why: 'After a comparative, the ablative can mean "than".' }
  ];
  const NUMS = [['unus', 'one'], ['duo', 'two'], ['tres', 'three'], ['quattuor', 'four'], ['quinque', 'five'], ['sex', 'six'], ['septem', 'seven'], ['octo', 'eight'], ['novem', 'nine'], ['decem', 'ten'], ['viginti', 'twenty'], ['centum', 'a hundred'], ['mille', 'a thousand'],
    ['primus', 'first'], ['secundus', 'second'], ['tertius', 'third'], ['quartus', 'fourth'], ['quintus', 'fifth'], ['sextus', 'sixth'], ['septimus', 'seventh'], ['octavus', 'eighth'], ['nonus', 'ninth'], ['decimus', 'tenth']].map((x, i) => [x[0], x[1], i >= 13 ? 'ord' : 'card']);

  /* ---------- GCSE vocabulary ---------- */
  const V2 = [
    ['animus', 'mind, spirit', 'n', 'animated'], ['arma', 'weapons', 'n', 'armed'], ['auxilium', 'help', 'n', 'auxiliary'], ['caput', 'head', 'n', 'capital'], ['castra', 'camp', 'n', 'Chester (from castra)'],
    ['causa', 'cause, reason', 'n', 'cause'], ['consilium', 'plan, advice', 'n', 'counsel'], ['cura', 'care, worry', 'n', 'cure'], ['domus', 'house, home', 'n', 'domestic'], ['epistula', 'letter', 'n', 'epistle'],
    ['fortuna', 'fortune, luck', 'n', 'fortune'], ['gens', 'family, tribe, people', 'n', 'gentile'], ['hora', 'hour', 'n', 'hour'], ['ignis', 'fire', 'n', 'ignite'], ['imperium', 'power, command, empire', 'n', 'imperial'],
    ['ira', 'anger', 'n', 'irate'], ['labor', 'work, effort', 'n', 'labour'], ['legio', 'legion', 'n', 'legion'], ['liber', 'book', 'n', 'library'], ['litus', 'shore', 'n', 'littoral'], ['locus', 'place', 'n', 'location'],
    ['mens', 'mind', 'n', 'mental'], ['modus', 'way, method', 'n', 'mode'], ['nihil', 'nothing', 'n', 'nil'], ['numerus', 'number', 'n', 'numeral'], ['pars', 'part', 'n', 'part'], ['patria', 'homeland', 'n', 'patriot'],
    ['pecunia', 'money', 'n', 'pecuniary'], ['periculum', 'danger', 'n', 'peril'], ['poena', 'punishment', 'n', 'penalty'], ['porta', 'gate', 'n', 'portal'], ['praemium', 'reward', 'n', 'premium'], ['proelium', 'battle', 'n'],
    ['sanguis', 'blood', 'n', 'sanguine'], ['senex', 'old man', 'n', 'senile'], ['silva', 'wood, forest', 'n', 'sylvan'], ['sol', 'sun', 'n', 'solar'], ['somnus', 'sleep', 'n', 'insomnia'], ['tempestas', 'storm, weather', 'n', 'tempest'],
    ['vita', 'life', 'n', 'vital'], ['vulnus', 'wound', 'n', 'vulnerable'], ['iuvenis', 'young man', 'n', 'juvenile'], ['custos', 'guard', 'n', 'custody'], ['carmen', 'song, poem', 'n'], ['ventus', 'wind', 'n', 'ventilate'],
    ['accipio', 'I receive, accept', 'v', 'accept'], ['advenio', 'I arrive', 'v', 'advent'], ['aedifico', 'I build', 'v', 'edifice'], ['appropinquo', 'I approach', 'v', 'propinquity'], ['cado', 'I fall', 'v', 'cadence'],
    ['cogo', 'I force, gather', 'v', 'cogent'], ['cognosco', 'I get to know, find out', 'v', 'recognise'], ['constituo', 'I decide', 'v', 'constitution'], ['consumo', 'I eat, use up', 'v', 'consume'], ['credo', 'I believe, trust', 'v', 'credible'],
    ['cupio', 'I want, desire', 'v', 'cupid'], ['debeo', 'I owe, ought', 'v', 'debt'], ['defendo', 'I defend', 'v', 'defend'], ['discedo', 'I leave, depart', 'v'], ['effugio', 'I escape', 'v', 'fugitive'],
    ['exspecto', 'I wait for', 'v', 'expect'], ['fero', 'I bring, carry, bear', 'v', 'ferry'], ['gero', 'I wear, wage', 'v', 'belligerent'], ['interficio', 'I kill', 'v'], ['nuntio', 'I announce', 'v', 'announce'],
    ['occido', 'I kill', 'v'], ['ostendo', 'I show', 'v', 'ostentatious'], ['pervenio', 'I reach, arrive', 'v'], ['peto', 'I seek, attack, ask for', 'v', 'petition'], ['pono', 'I put, place', 'v', 'position'],
    ['puto', 'I think', 'v', 'computer'], ['quaero', 'I search for, ask', 'v', 'query'], ['rapio', 'I seize, grab', 'v', 'rapid'], ['respondeo', 'I reply', 'v', 'respond'], ['rogo', 'I ask', 'v', 'interrogate'],
    ['saluto', 'I greet', 'v', 'salute'], ['sedeo', 'I sit', 'v', 'sedentary'], ['servo', 'I save, keep', 'v', 'preserve'], ['surgo', 'I get up, rise', 'v', 'surge'], ['tollo', 'I raise, lift, remove', 'v'],
    ['traho', 'I drag, pull', 'v', 'traction'], ['vivo', 'I live', 'v', 'vivid'], ['vulnero', 'I wound', 'v', 'vulnerable'], ['scio', 'I know', 'v', 'science'], ['nescio', 'I do not know', 'v'], ['sentio', 'I feel, notice', 'v', 'sense'],
    ['persuadeo', 'I persuade', 'v', 'persuade'], ['impero', 'I order, command', 'v', 'imperative'], ['incendo', 'I burn, set on fire', 'v', 'incendiary'], ['frango', 'I break', 'v', 'fragment'], ['pello', 'I drive, push', 'v', 'repel'],
    ['aeger', 'ill, sick', 'a'], ['alius', 'other, another', 'a', 'alien'], ['antiquus', 'old, ancient', 'a', 'antique'], ['carus', 'dear', 'a', 'caring'], ['celer', 'quick', 'a', 'accelerate'], ['clarus', 'famous, clear', 'a', 'clarity'],
    ['crudelis', 'cruel', 'a', 'cruel'], ['dirus', 'dreadful', 'a', 'dire'], ['dulcis', 'sweet', 'a', 'dulcet'], ['facilis', 'easy', 'a', 'facility'], ['difficilis', 'difficult', 'a', 'difficult'], ['ferox', 'fierce', 'a', 'ferocious'],
    ['gravis', 'heavy, serious', 'a', 'grave'], ['liber', 'free', 'a', 'liberty'], ['medius', 'middle of', 'a', 'medium'], ['mortuus', 'dead', 'a', 'mortuary'], ['notus', 'well-known', 'a', 'notorious'], ['nullus', 'no, not any', 'a', 'null'],
    ['plenus', 'full', 'a', 'plenty'], ['primus', 'first', 'a', 'primary'], ['saevus', 'savage', 'a'], ['solus', 'alone, only', 'a', 'solo'], ['superbus', 'proud, arrogant', 'a', 'superb'], ['totus', 'whole', 'a', 'total'],
    ['validus', 'strong', 'a', 'valid'], ['verus', 'true', 'a', 'verify'], ['vivus', 'alive', 'a', 'vivid'], ['summus', 'highest, top of', 'a', 'summit'], ['tantus', 'so great', 'a'],
    ['autem', 'however, but', 'w'], ['deinde', 'then, next', 'w'], ['ita', 'in this way, so', 'w'], ['itaque', 'and so, therefore', 'w'], ['paene', 'almost', 'w', 'peninsula'], ['postea', 'afterwards', 'w'],
    ['postquam', 'after', 'w'], ['quamquam', 'although', 'w'], ['quia', 'because', 'w'], ['simulac', 'as soon as', 'w'], ['sic', 'thus, in this way', 'w'], ['tam', 'so', 'w'], ['vix', 'scarcely, hardly', 'w'],
    ['neque', 'and not, nor', 'w'], ['aut', 'or', 'w'], ['iterum', 'again', 'w', 'reiterate'], ['nondum', 'not yet', 'w'], ['procul', 'far off', 'w'], ['satis', 'enough', 'w', 'satisfy'], ['frustra', 'in vain', 'w', 'frustrate'],
    ['postridie', 'on the next day', 'w'], ['interea', 'meanwhile', 'w'], ['forte', 'by chance', 'w'], ['umquam', 'ever', 'w'], ['ubique', 'everywhere', 'w', 'ubiquitous'], ['nisi', 'unless, except', 'w'], ['ne', 'so that not, not to', 'w'], ['ut', 'as; so that; that', 'w']
  ];
  const v2g = g => V2.filter(x => x[2] === g);

  /* ---------- literature: style features ---------- */
  const STYLE = [
    { la: '**veni, vidi, vici** – "I came, I saw, I conquered" (Julius Caesar)', kind: 'tricolon', also: ['asyndeton', 'alliteration'], why: 'Three parallel parts – a tricolon. It is also asyndeton (no "and") and alliteration (v). The effect: speed and total confidence.' },
    { la: '**infandum**, regina, iubes renovare **dolorem** – "unspeakable, O queen, is the grief you order me to renew" (Aeneid 2.3)', kind: 'hyperbaton', also: [], why: 'infandum and dolorem belong together but are split, framing the line. Putting "unspeakable" first stresses how painful the story is.' },
    { la: 'Dido … **dux femina** facti – "a woman was the leader of the deed" (Aeneid 1.364)', kind: 'juxtaposition', also: [], why: 'dux (leader) and femina (woman) are placed side by side to highlight how unusual and impressive Dido is.' },
    { la: '**quadrupedante putrem sonitu quatit ungula campum** – "the hoof shakes the crumbling plain with a galloping sound" (Aeneid 8.596)', kind: 'onomatopoeia', also: ['alliteration'], why: 'The rhythm (fast dactyls) and the hard q and t sounds imitate galloping hooves.' },
    { la: 'at **tuba terribilem** sonitum procul aere canoro increpuit – "but the trumpet blared its terrible sound with ringing bronze" (Aeneid 9.503)', kind: 'alliteration', also: ['onomatopoeia'], why: 'The repeated t sounds imitate the harsh blast of the trumpet.' },
    { la: 'ibant **obscuri sola** sub nocte per umbram – "they went, dark, under the lonely night, through the shadow" (Aeneid 6.268)', kind: 'transferred epithet', also: ['alliteration'], why: 'It is the travellers who are lonely and the night that is dark – Vergil swaps the adjectives, making the whole scene gloomy.' },
    { la: '**mene incepto desistere victam?** – "Am I, defeated, to give up what I have begun?" (Aeneid 1.37, Juno)', kind: 'rhetorical question', also: [], why: 'Juno does not want an answer; the question shows her outrage and pride.' },
    { la: 'sunt lacrimae rerum et **mentem mortalia** tangunt – "there are tears for things, and mortal sufferings touch the mind" (Aeneid 1.462)', kind: 'alliteration', also: [], why: 'The soft repeated m sounds give a gentle, sad tone.' },
    { la: '**ac veluti** magno in populo cum saepe coorta est seditio… – "and just as when a riot has broken out in a great crowd…" (Aeneid 1.148)', kind: 'simile', also: [], why: 'Neptune calming the storm is compared to a respected statesman calming a riot. ac veluti = "just as".' },
    { la: '**Fama**, malum qua non aliud velocius ullum – "Rumour, an evil than which nothing is faster" (Aeneid 4.174)', kind: 'personification', also: [], why: 'Rumour is described as a monster that moves and grows – a thing turned into a living creature.' },
    { la: 'arma virumque cano, Troiae qui primus ab oris / **Italiam**, fato profugus… (Aeneid 1.1–2)', kind: 'enjambment', also: [], why: 'The sentence runs over the line-end, so Italiam lands with emphasis at the start of the next line – Italy is the goal of the whole poem.' },
    { la: '**O tempora, o mores!** – "Oh the times! Oh the customs!" (Cicero)', kind: 'anaphora', also: ['asyndeton'], why: 'The repeated "O" at the start of each phrase hammers home Cicero\'s outrage.' },
    { la: '**fortis erat miles, dux timidus** – "brave was the soldier, the leader cowardly" (written for this app)', kind: 'chiasmus', also: ['juxtaposition'], why: 'ABBA pattern: adjective–noun, noun–adjective. It sharpens the contrast between soldier and leader.' },
    { la: '**et clamabant et currebant et pugnabant** – "and they shouted and they ran and they fought" (written for this app)', kind: 'polysyndeton', also: ['tricolon'], why: 'Lots of "and"s make the action feel endless and chaotic.' },
    { la: 'milites **ruunt, clamant, pugnant, cadunt** – "the soldiers rush, shout, fight, fall" (written for this app)', kind: 'asyndeton', also: ['historic present', 'tricolon'], why: 'No "and" between the verbs – fast, breathless action.' },
    { la: 'tantae lacrimae fluebant ut **flumina** facerent – "so many tears flowed that they made rivers" (written for this app)', kind: 'hyperbole', also: ['metaphor'], why: 'A huge exaggeration to stress how much grief there was.' },
    { la: 'heri ad forum ibamus; subito hostes **ruunt**! – "yesterday we were going to the forum; suddenly the enemy charge!" (written for this app)', kind: 'historic present', also: ['asyndeton'], why: 'A switch to the present tense in a past story makes the moment vivid, as if it is happening now.' },
    { la: '**te** amo, **te** quaero, **te** exspecto – "you I love, you I seek, you I wait for" (written for this app)', kind: 'anaphora', also: ['tricolon', 'asyndeton'], why: 'te repeated at the start of each clause stresses the person being spoken to.' }
  ];
  const SKINDS = ['tricolon', 'asyndeton', 'polysyndeton', 'alliteration', 'onomatopoeia', 'hyperbaton', 'juxtaposition', 'chiasmus', 'anaphora', 'simile', 'personification', 'rhetorical question', 'enjambment', 'transferred epithet', 'hyperbole', 'historic present', 'metaphor'];
  function styleQ() {
    const it = pick(STYLE);
    return L.choice(`Which style feature is in bold? ${it.la}`, it.kind, SKINDS.filter(k => k !== it.kind && !it.also.includes(k)), [it.why].concat(it.also.length ? ['It is also an example of: ' + it.also.join(', ') + '.'] : []), 'Count the parts, listen to the sounds, and look at where the words are placed.');
  }
  const SDEF = [['tricolon', 'three parallel words or phrases'], ['asyndeton', 'a list with no "and"'], ['polysyndeton', 'a list with lots of "and"s'], ['alliteration', 'the same sound at the start of nearby words'],
    ['assonance', 'the same vowel sound repeated'], ['onomatopoeia', 'words whose sound imitates what they describe'], ['hyperbaton', 'words that belong together are split apart'], ['juxtaposition', 'two contrasting words placed side by side'],
    ['chiasmus', 'an ABBA pattern of words'], ['anaphora', 'the same word repeated at the start of clauses'], ['simile', 'a comparison using "like" or "as"'], ['metaphor', 'saying something is something else'],
    ['personification', 'treating a thing as if it were a person'], ['rhetorical question', 'a question asked for effect, not for an answer'], ['enjambment', 'a sentence running over the end of a line of verse'],
    ['transferred epithet', 'an adjective moved to describe a different noun'], ['hyperbole', 'deliberate exaggeration'], ['historic present', 'the present tense used for past events, for vividness'], ['apostrophe', 'speaking directly to someone absent, or to a thing']];

/* ================================================================ G8 Subjunctive & cum */
secs.push({
  id: 'g-subj', group: GS, icon: '💭', title: 'The subjunctive and cum clauses',
  notes: [
    { h: 'What is the subjunctive?',
      p: ['The verbs you have met so far are **indicative** – they state facts. The **subjunctive** is a different set of forms (a different **mood**) used inside certain clauses: purpose, indirect command, result, indirect question, and cum clauses.',
        'Usually you **do not translate it any differently** – it is the clause that tells you how to translate it. Your job is to **spot** it.'] },
    { h: 'Imperfect subjunctive: infinitive + ending',
      p: ['Take the present infinitive and add **-m, -s, -t, -mus, -tis, -nt** (active) or **-r, -ris, -tur, -mur, -mini, -ntur** (passive).'],
      eq: ['portare + t → **portaret** · regere + nt → **regerent** · esse + m → **essem** · audire + tur → **audiretur**'],
      tip: 'If you can see a **whole infinitive** inside the verb, it is probably imperfect subjunctive.' },
    { h: 'Pluperfect subjunctive: -isse-',
      p: ['Active: perfect stem + **-issem, -isses, -isset, -issemus, -issetis, -issent**. Passive: participle + **essem, esses, esset…**'],
      eq: ['portavisset = he had carried · rexissent = they had ruled · captus esset = he had been captured'] },
    { h: 'Present subjunctive: the vowel changes',
      p: ['You may also meet the present subjunctive after a present-tense main verb. The vowel before the ending changes: 1st conjugation **a → e**; the others take **a**.'],
      table: { head: ['', '1st', '2nd', '3rd', '4th / Mixed'], rows: [['he / she', 'portet', 'moneat', 'regat', 'audiat / capiat'], ['they', 'portent', 'moneant', 'regant', 'audiant / capiant'], ['sum', 'sit, sint', '', '', '']] },
      tip: 'Rhyme: "**We fear a liar**" – mon**ea**t, reg**a**t, aud**ia**t, cap**ia**t (and port**e**t).' },
    { h: 'cum clauses: when, since, although',
      p: ['**cum** + subjunctive starts a clause meaning **when**, **since** or (sometimes) **although**. Pick the meaning that makes sense.'],
      eq: ['cum dominus advenisset, servi laborabant. = When the master had arrived, the slaves were working.', 'cum fessus esset, dormivit. = Since he was tired, he slept.'],
      tip: '**cum** + ablative noun = "with". **cum** + subjunctive verb = "when / since". Look at what follows!' }
  ],
  practice: [
    { title: 'Indicative or subjunctive?', gen: moodQ },
    { title: 'Spot the construction', gen: kindQ() },
    { title: 'Translate the cum clause', gen: () => L.bankQ([
      { q: 'Translate: **cum Marcus domum redisset, mater laetissima erat.**', a: 'When Marcus had returned home, his mother was very happy.', wrong: ['When Marcus returns home, his mother will be very happy.', 'Marcus returned home with his very happy mother.', 'Since his mother was happy, Marcus returned home.'], why: 'cum + pluperfect subjunctive = when … had ….' },
      { q: 'Translate: **cum hostes urbem oppugnarent, cives fortiter resistebant.**', a: 'When the enemy were attacking the city, the citizens were resisting bravely.', wrong: ['With the enemy attacking the city, the citizens fled.', 'The citizens attacked the city with the enemy.', 'When the enemy had attacked the city, the citizens resisted bravely.'], why: 'cum + imperfect subjunctive = when … were ….' },
      { q: 'Translate: **cum nihil cibi haberent, milites discesserunt.**', a: 'Since they had no food, the soldiers departed.', wrong: ['When the soldiers departed, they had no food.', 'The soldiers departed with no food.', 'Although they had food, the soldiers departed.'], why: 'Here cum makes most sense as "since". nihil cibi = nothing of food.' },
      { q: 'Translate: **cum amicis in foro ambulabat.**', a: 'He was walking in the forum with his friends.', wrong: ['When his friends were walking in the forum…', 'Since he was walking in the forum with friends…', 'His friends walked into the forum when he did.'], why: 'cum + ablative (amicis) = with. No subjunctive here!' }
    ]) }
  ],
  cards: [
    { q: 'How is the imperfect subjunctive formed?', a: 'Present infinitive + -m, -s, -t, -mus, -tis, -nt (e.g. portaret).' },
    { q: 'How is the pluperfect subjunctive formed?', a: 'Perfect stem + -issem, -isses, -isset… (portavisset); passive: participle + essem.' },
    { q: 'What does **cum** + subjunctive mean?', a: 'When, since, or although.' },
    { q: 'What does **cum** + ablative noun mean?', a: 'With.' },
    { q: 'What is the imperfect subjunctive of sum?', a: 'essem, esses, esset, essemus, essetis, essent.' },
    { q: 'What is the present subjunctive of sum?', a: 'sim, sis, sit, simus, sitis, sint.' },
    { q: 'Name five clauses that use the subjunctive.', a: 'Purpose, indirect command, result, indirect question, cum clauses.' },
    { q: 'What is a "mood"?', a: 'The type of verb form: indicative (fact), subjunctive, imperative (command).' }
  ],
  quiz: [
    { q: 'Which is imperfect subjunctive?', options: ['audiret', 'audiebat', 'audiet', 'audivit'], answer: 0, explain: 'audire + t.' },
    { q: 'Which is pluperfect subjunctive?', options: ['dixisset', 'dixerat', 'dixit', 'diceret'], answer: 0, explain: 'dix- + -isset.' },
    { q: 'What does **cum** mean in **cum puer cecidisset, mater accurrit**?', options: ['When', 'With', 'Because of', 'Unless'], answer: 0, explain: 'cum + subjunctive (cecidisset) = when.' },
    { type: 'tf', q: 'You usually translate the subjunctive with "might" or "would".', answer: false, explain: 'Usually not – the type of clause tells you how to translate it.' },
    { type: 'match', q: 'Match each form to its description.', pairs: [['portaret', 'imperfect subjunctive'], ['portavisset', 'pluperfect subjunctive'], ['portaretur', 'imperfect subjunctive passive'], ['portet', 'present subjunctive']], explain: 'Look for the infinitive, -isse-, or the vowel change.' },
    { q: 'Which of these is subjunctive?', options: ['regat', 'regit', 'regebat', 'rexit'], answer: 0, explain: '3rd conjugation present subjunctive has -a-: regat.' }
  ],
  exam: [
    { q: 'Translate into English: **cum Romani ad urbem appropinquarent, cives, qui valde timebant, portas clauserunt.**', marks: 5, points: ['cum … appropinquarent = when the Romans were approaching', 'ad urbem = the city', 'cives = the citizens', 'qui valde timebant = who were very afraid', 'portas clauserunt = shut the gates'], model: 'When the Romans were approaching the city, the citizens, who were very afraid, shut the gates.' },
    { q: 'Identify the mood and tense of **advenisset** and explain why that mood is used in **cum dux advenisset, milites gaudebant**.', marks: 3, points: ['Pluperfect', 'Subjunctive', 'Because it follows cum meaning "when" (a cum clause)'], model: 'advenisset is pluperfect subjunctive. It is subjunctive because it is in a cum clause ("when the leader had arrived").' }
  ],
  words: [
    { w: 'subjunctive', syl: 'sub-junc-tive', say: 'sub, junk, tiv', def: 'A mood of the verb used in certain clauses (purpose, result…).', tip: '**sub** + **junc** + **tive**.' },
    { w: 'indicative', syl: 'in-di-ca-tive', say: 'in, dick, a, tiv', def: 'The normal mood of a verb, stating facts.', tip: 'It **indicates** facts.' },
    { w: 'mood', syl: 'mood', say: 'mood', def: 'The type of verb: indicative, subjunctive or imperative.', tip: 'Double **oo**.' }
  ]
});

/* ================================================================ G9 Purpose & indirect command */
secs.push({
  id: 'g-purpose', group: GS, icon: '🎯', title: 'Purpose clauses and indirect commands',
  notes: [
    { h: 'Purpose clauses: ut / ne + subjunctive',
      p: ['A **purpose clause** says **why** someone does something. It starts with **ut** ("in order to", "so that") or **ne** ("so that … not", "in order not to").'],
      eq: ['ad urbem venit ut amicum videret. = He came to the city **to see** his friend.', 'cucurrit ne caperetur. = He ran **so that he would not be** caught.'],
      tip: 'In English the neatest translation is usually "**to** …": ut videret = to see.' },
    { h: 'Indirect commands: ordering, asking, persuading',
      p: ['An **indirect command** reports an order or request. It follows verbs like these, with **ut / ne + subjunctive**:'],
      table: { head: ['Verb', 'Meaning', 'Person ordered in…'], rows: [['impero', 'I order', 'dative'], ['persuadeo', 'I persuade', 'dative'], ['moneo', 'I warn, advise', 'accusative'], ['oro', 'I beg', 'accusative'], ['rogo', 'I ask', 'accusative'], ['hortor', 'I encourage', 'accusative']] },
      eq: ['dux militibus imperavit ut pugnarent. = The leader ordered the soldiers **to fight**.', 'pater filium monuit ne curreret. = The father warned his son **not to run**.'],
      tip: '**iubeo** (I order) is different: it takes an **infinitive**, like English: **iussit eos pugnare**.' },
    { h: 'Purpose or indirect command?',
      list: ['Look at the **main verb**. If it is a verb of ordering, asking, persuading, warning or encouraging → **indirect command**.', 'If the main verb is an ordinary action (came, ran, built) → **purpose**.', 'Both are translated with "to …" or "not to …" in English, so you can\'t go far wrong!'] },
    { h: 'Sequence of tenses',
      p: ['After a **past** main verb, ut / ne clauses use the **imperfect** subjunctive. After a **present or future** main verb, they use the **present** subjunctive.'],
      eq: ['venit ut videat. = He comes to see. (present)', 'venit ut videret. = He came to see. (imperfect)'] }
  ],
  practice: [
    { title: 'Purpose or indirect command?', gen: kindQ(['purpose clause', 'indirect command']) },
    { title: 'Translate the sentence', gen: () => L.bankQ(T_PURP) },
    { title: 'Spot the subjunctive', gen: moodQ }
  ],
  cards: [
    { q: 'What do **ut** and **ne** mean in a purpose clause?', a: 'ut = in order to / so that; ne = so that … not / in order not to.' },
    { q: 'What is an indirect command?', a: 'A reported order or request: ut / ne + subjunctive after a verb like impero, persuadeo, oro, rogo, moneo, hortor.' },
    { q: 'Which verbs of ordering take a dative?', a: 'impero and persuadeo.' },
    { q: 'What construction does **iubeo** take?', a: 'Accusative + infinitive: iussit eos discedere.' },
    { q: 'Translate: **eum oravi ne abiret.**', a: 'I begged him not to go away.' },
    { q: 'Translate: **Romam venit ut senatum videret.**', a: 'He came to Rome to see the senate.' },
    { q: 'After a past main verb, which tense of subjunctive is used?', a: 'The imperfect (or pluperfect).' }
  ],
  quiz: [
    { q: 'Translate: **pecuniam quaerebat ut cibum emeret.**', options: ['He was looking for money to buy food', 'He was looking for money so that food bought it', 'He bought food with the money he looked for', 'He looked for food to buy money'], answer: 0, explain: 'ut + subjunctive after an ordinary verb = purpose.' },
    { q: 'Translate: **matri persuasi ut veniret.**', options: ['I persuaded my mother to come', 'My mother persuaded me to come', 'I came to persuade my mother', 'I persuaded my mother not to come'], answer: 0, explain: 'persuadeo + dative + ut = indirect command.' },
    { q: 'Which verb is followed by an **infinitive**, not ut?', options: ['iubeo', 'impero', 'persuadeo', 'oro'], answer: 0, explain: 'iubeo + accusative + infinitive.' },
    { type: 'tf', q: '**ne** in a purpose clause means "so that … not".', answer: true, explain: 'cucurrit ne caperetur = he ran so that he would not be caught.' },
    { type: 'match', q: 'Match the verb to its meaning.', pairs: [['impero', 'I order'], ['oro', 'I beg'], ['hortor', 'I encourage'], ['moneo', 'I warn']], explain: 'All introduce indirect commands.' }
  ],
  exam: [
    { q: 'Translate into English: **dux, ut milites hortaretur, haec dixit: "hostes timere nolite!" tum eis imperavit ut castra quam celerrime munirent.**', marks: 6, points: ['dux … haec dixit = the leader said this', 'ut milites hortaretur = to encourage the soldiers', '"hostes timere nolite!" = "Don\'t be afraid of the enemy!"', 'tum eis imperavit = then he ordered them', 'ut castra … munirent = to fortify the camp', 'quam celerrime = as quickly as possible'], model: 'To encourage the soldiers, the leader said this: "Don\'t be afraid of the enemy!" Then he ordered them to fortify the camp as quickly as possible.' },
    { q: 'English into Latin: **The slaves hurried to the house to prepare dinner.**', marks: 4, points: ['servi', 'ad villam festinaverunt', 'ut cenam', 'pararent'], model: 'servi ad villam festinaverunt ut cenam pararent.' }
  ],
  words: [
    { w: 'purpose', syl: 'pur-pose', say: 'pur, puss', def: 'The reason for doing something – "in order to".', tip: 'Ends in **-pose**.' },
    { w: 'indirect', syl: 'in-di-rect', say: 'in, die, rect', def: 'Reported, not in the speaker\'s own words.', tip: '**in** + **direct**.' }
  ]
});

/* ================================================================ G10 Result & indirect question */
secs.push({
  id: 'g-result', group: GS, icon: '💥', title: 'Result clauses and indirect questions',
  notes: [
    { h: 'Result clauses: so … that',
      p: ['A **result clause** says what happened **as a result**. There is nearly always a warning word in the main clause:'],
      table: { head: ['Warning word', 'Meaning'], rows: [['tam', 'so (with adjectives / adverbs)'], ['tantus', 'so great'], ['tot', 'so many'], ['adeo', 'so much, to such an extent'], ['ita / sic', 'in such a way, so'], ['talis', 'such']] },
      eq: ['tam fortis erat ut omnes eum laudarent. = He was **so** brave **that** everyone praised him.'],
      p2: ['A negative result uses **ut … non** (not ne): **tam fessus erat ut ambulare non posset** = he was so tired that he could not walk.'],
      tip: 'Spot the warning word **before** you reach ut. Then ut = "that".' },
    { h: 'Indirect questions',
      p: ['An **indirect question** reports a question. It follows a verb of asking, knowing, wondering or telling, and starts with a **question word**. The verb is **subjunctive**.'],
      eq: ['direct: "ubi est Marcus?" = "Where is Marcus?"', 'indirect: rogavit ubi Marcus esset. = He asked where Marcus was.', 'nescio quid fecerit. = I don\'t know what he has done.'],
      tip: 'Question words: **quis, quid, cur, ubi, quo, unde, quando, quomodo, quot, num** (whether), **-ne** (whether).' },
    { h: 'Tenses in indirect questions',
      list: ['Imperfect subjunctive → "was …ing" or "was": rogavit cur flerent = he asked why they **were crying**.', 'Pluperfect subjunctive → "had …ed": rogavit quis venisset = he asked who **had come**.', 'With a present main verb, use the present: nescio cur fleant = I don\'t know why they **are crying**.'] }
  ],
  practice: [
    { title: 'Result or indirect question?', gen: kindQ(['result clause', 'indirect question', 'purpose clause']) },
    { title: 'Translate the sentence', gen: () => L.bankQ(T_RES) },
    { title: 'Spot any construction', gen: kindQ() }
  ],
  cards: [
    { q: 'Name four "warning words" for a result clause.', a: 'tam (so), tantus (so great), tot (so many), adeo (so much), ita/sic (in such a way), talis (such).' },
    { q: 'How is a negative result clause written?', a: 'ut … non (not ne).' },
    { q: 'What is an indirect question?', a: 'A reported question: a question word + subjunctive after a verb of asking, knowing, etc.' },
    { q: 'Translate: **rogavit cur venissem.**', a: 'He asked why I had come.' },
    { q: 'What does **num** mean in an indirect question?', a: 'Whether.' },
    { q: 'Translate: **tot erant hostes ut fugeremus.**', a: 'There were so many enemies that we fled.' }
  ],
  quiz: [
    { q: 'Which word warns you a result clause is coming?', options: ['tam', 'ut', 'cum', 'quod'], answer: 0, explain: 'tam = so.' },
    { q: 'Translate: **adeo timebat ut tremeret.**', options: ['He was so frightened that he trembled', 'He was frightened in order to tremble', 'He trembled because he was afraid', 'He asked why he was trembling'], answer: 0, explain: 'adeo … ut = so much … that.' },
    { q: 'Translate: **scire volo quis hoc fecerit.**', options: ['I want to know who did this', 'I want to know who will do this', 'Who wants to know what I did?', 'I know who wants to do this'], answer: 0, explain: 'quis + perfect subjunctive = who has done / did.' },
    { type: 'tf', q: 'A negative result clause uses **ne**.', answer: false, explain: 'Result clauses use ut … non. ne is for purpose and indirect commands.' },
    { type: 'match', q: 'Match the Latin to the English.', pairs: [['tantus', 'so great'], ['tot', 'so many'], ['talis', 'such'], ['adeo', 'so much']], explain: 'The warning words.' }
  ],
  exam: [
    { q: 'Translate into English: **tanta erat tempestas ut nautae navem regere non possent. dux igitur rogavit quot homines in navi essent.**', marks: 6, points: ['tanta erat tempestas = the storm was so great', 'ut nautae … non possent = that the sailors could not', 'navem regere = steer the ship', 'dux igitur rogavit = so / therefore the leader asked', 'quot homines = how many people / men', 'in navi essent = were on the ship'], model: 'The storm was so great that the sailors could not steer the ship. So the captain asked how many people were on the ship.' }
  ],
  words: [
    { w: 'result', syl: 're-sult', say: 'ree, zult', def: 'What happens because of something: "so … that".', tip: '**re** + **sult**.' },
    { w: 'question', syl: 'ques-tion', say: 'kwes, chun', def: 'An indirect question reports a question.', tip: 'Ends in **-tion**.' }
  ]
});

/* ================================================================ G11 Indirect statement */
secs.push({
  id: 'g-indstat', group: GS, icon: '🗣️', title: 'Indirect statement',
  notes: [
    { h: 'Accusative + infinitive',
      p: ['When Latin reports what someone **said, thought, knew, heard or saw**, it uses an **accusative** subject and an **infinitive** verb. English adds "**that**".'],
      eq: ['direct: "Marcus venit." = "Marcus is coming."', 'indirect: dicit **Marcum venire**. = He says **that Marcus is coming**.'],
      tip: 'Verbs that start an indirect statement: dico, nuntio, respondeo, puto, credo, scio, nescio, sentio, intellego, audio, video, spero, promitto, nego (say … not).' },
    { h: 'The infinitives',
      table: { head: ['Infinitive', 'Active', 'Passive'], rows: [['Present', 'portare – to carry', 'portari – to be carried'], ['Perfect', 'portavisse – to have carried', 'portatus esse – to have been carried'], ['Future', 'portaturus esse – to be about to carry', '(not needed)']] },
      tip: 'The participle in the perfect passive and future infinitives agrees with the accusative subject: **urbem captam esse**, **milites venturos esse**.' },
    { h: 'Getting the tense right in English',
      table: { head: ['Infinitive', 'After dicit (says)', 'After dixit (said)'], rows: [['Present', 'that he **is** coming', 'that he **was** coming'], ['Perfect', 'that he **has** come', 'that he **had** come'], ['Future', 'that he **will** come', 'that he **would** come']] },
      tip: 'Present = same time; perfect = earlier; future = later.' },
    { h: 'se and suus in indirect statement',
      p: ['**se** refers back to the person who is speaking or thinking:'],
      eq: ['Marcus dixit se fessum esse. = Marcus said that **he** (Marcus) was tired.', 'Marcus dixit eum fessum esse. = Marcus said that **he** (someone else) was tired.'] }
  ],
  practice: [
    { title: 'Translate the indirect statement', gen: indStatQ },
    { title: 'Spot any construction', gen: kindQ() }
  ],
  cards: [
    { q: 'How does Latin report what someone said?', a: 'Accusative subject + infinitive (indirect statement).' },
    { q: 'What is the perfect active infinitive of porto?', a: 'portavisse (to have carried).' },
    { q: 'What is the future active infinitive of porto?', a: 'portaturus esse (to be about to carry).' },
    { q: 'What is the perfect passive infinitive of capio?', a: 'captus esse (to have been captured).' },
    { q: 'Translate: **dixit hostes fugisse.**', a: 'He said that the enemy had fled.' },
    { q: 'Translate: **credo te venturum esse.**', a: 'I believe that you will come.' },
    { q: 'What does **nego** mean before an indirect statement?', a: 'I say that … not (I deny).' },
    { q: 'In **dixit se aegrum esse**, who is ill?', a: 'The speaker himself (se refers back to the subject of dixit).' }
  ],
  quiz: [
    { q: 'Translate: **nuntius dixit urbem captam esse.**', options: ['The messenger said that the city had been captured', 'The messenger said that he had captured the city', 'The messenger captured the city and said so', 'The messenger said that the city would be captured'], answer: 0, explain: 'captam esse = perfect passive infinitive.' },
    { q: 'Translate: **putamus Romanos victuros esse.**', options: ['We think that the Romans will win', 'We think that the Romans have won', 'We think that the Romans are winning', 'The Romans think that we will win'], answer: 0, explain: 'victuros esse = future infinitive.' },
    { q: 'Which word is the subject of the infinitive in **scio patrem tuum aegrotare**?', options: ['patrem', 'scio', 'tuum', 'there is none'], answer: 0, explain: 'The accusative patrem: "I know that your father is ill."' },
    { type: 'tf', q: 'After **dixit** (said), a present infinitive is translated "was".', answer: true, explain: 'dixit eum dormire = he said that he was sleeping.' },
    { type: 'match', q: 'Match the infinitive to its type.', pairs: [['audire', 'present active'], ['audiri', 'present passive'], ['audivisse', 'perfect active'], ['auditurum esse', 'future active']], explain: 'Learn all five infinitives.' }
  ],
  exam: [
    { q: 'Translate into English: **servus domino nuntiavit hostes iam appropinquare et villam mox oppugnaturos esse. dominus, qui hoc non crediderat, respondit servum mentiri.** (mentior = I lie)', marks: 6, points: ['servus domino nuntiavit = the slave announced to his master', 'hostes iam appropinquare = that the enemy were already approaching', 'et villam mox oppugnaturos esse = and would soon attack the house', 'dominus, qui hoc non crediderat = the master, who had not believed this', 'respondit = replied', 'servum mentiri = that the slave was lying'], model: 'The slave told his master that the enemy were already approaching and would soon attack the house. The master, who had not believed this, replied that the slave was lying.' }
  ],
  words: [
    { w: 'statement', syl: 'state-ment', say: 'state, ment', def: 'A sentence that says something is true.', tip: '**state** + **ment**.' }
  ]
});

/* ================================================================ G12 Cases, time and numbers */
secs.push({
  id: 'g-cases', group: GS, icon: '🔢', title: 'Uses of the cases, time and numbers',
  notes: [
    { h: 'What each case can do',
      table: { head: ['Case', 'Uses', 'Example'], rows: [['Nominative', 'subject; complement after sum', 'Marcus miles est'], ['Accusative', 'object; motion towards; time how long; after some prepositions; subject of an infinitive', 'tres dies; Romam'], ['Genitive', '"of"; possession; part of a group', 'pars militum = part of the soldiers'], ['Dative', '"to / for"; indirect object; with verbs like credo, impero, persuadeo', 'mihi credidit'], ['Ablative', 'by / with / from; instrument; manner; time when; comparison; ablative absolute; after some prepositions', 'gladio; magna voce; nocte']] } },
    { h: 'Expressions of time',
      list: ['**Accusative** – how long: **decem annos** = for ten years.', '**Ablative** – when: **eo tempore** = at that time; **media nocte** = in the middle of the night.', '**Ablative** – within: **paucis diebus** = within a few days.', '**post / ante** with numbers: **multis post annis** = many years later.'] },
    { h: 'Numbers',
      table: { head: ['Cardinal', '', 'Ordinal', ''], rows: [['unus', '1', 'primus', '1st'], ['duo', '2', 'secundus', '2nd'], ['tres', '3', 'tertius', '3rd'], ['quattuor', '4', 'quartus', '4th'], ['quinque', '5', 'quintus', '5th'], ['sex', '6', 'sextus', '6th'], ['septem', '7', 'septimus', '7th'], ['octo', '8', 'octavus', '8th'], ['novem', '9', 'nonus', '9th'], ['decem', '10', 'decimus', '10th'], ['viginti', '20', '', ''], ['centum', '100', '', ''], ['mille', '1000', '', '']] },
      tip: 'English months help: **Sept**ember, **Oct**ober, **Nov**ember, **Dec**ember were the 7th–10th months of the old Roman year.' },
    { h: 'Little words with big jobs',
      list: ['**quam**: than (after a comparative); how (in an exclamation); as … as possible (with a superlative); whom/which (feminine of qui).', '**ut**: so that / to (+ subjunctive); as / when (+ indicative).', '**cum**: with (+ ablative); when / since / although (+ subjunctive).', '**quod**: because; which (neuter of qui).'] }
  ],
  practice: [
    { title: 'Why is it in this case?', gen: () => L.bankQ(CASEQ) },
    { title: 'Numbers', gen: () => L.vocabQ(NUMS) }
  ],
  cards: [
    { q: 'Which case shows "how long"?', a: 'Accusative: multos annos = for many years.' },
    { q: 'Which case shows "when"?', a: 'Ablative: prima luce = at dawn.' },
    { q: 'What is the ablative of instrument?', a: 'The thing used to do something: gladio = with a sword.' },
    { q: 'What is the ablative of manner?', a: 'How something is done: magna voce = in a loud voice.' },
    { q: 'What does **multis post annis** mean?', a: 'Many years later.' },
    { q: 'What are the Latin numbers 1 to 5?', a: 'unus, duo, tres, quattuor, quinque.' },
    { q: 'What are the Latin numbers 6 to 10?', a: 'sex, septem, octo, novem, decem.' },
    { q: 'What do centum and mille mean?', a: '100 and 1000.' },
    { q: 'What are the four meanings of **quam**?', a: 'than; how!; as … as possible; whom / which.' }
  ],
  quiz: [
    { q: 'What does **paucis diebus** mean?', options: ['Within a few days', 'For a few days', 'A few days ago', 'Of a few days'], answer: 0, explain: 'Ablative of time within which.' },
    { q: 'What number is **septem**?', options: ['7', '6', '8', '70'], answer: 0, explain: 'September was the 7th month.' },
    { q: 'What is **tertius**?', options: ['Third', 'Three', 'Thirty', 'Thirteen'], answer: 0, explain: 'Ordinal: primus, secundus, tertius.' },
    { type: 'tf', q: '**magna voce** is an ablative of manner.', answer: true, explain: '"In a loud voice" – how he spoke.' },
    { type: 'match', q: 'Match each phrase to the case use.', pairs: [['tres horas', 'how long'], ['media nocte', 'when'], ['gladio', 'instrument'], ['mihi', 'indirect object']], explain: 'Case uses come up in the grammar questions.' }
  ],
  exam: [
    { q: 'Read: **multos annos Romani contra Carthaginienses pugnabant. tandem, anno centesimo, urbem eorum deleverunt.** (a) What case is **multos annos**, and why? (b) What case is **anno centesimo**, and why?', marks: 4, points: ['multos annos: accusative', 'time how long – "for many years"', 'anno centesimo: ablative', 'time when – "in the hundredth year"'], model: '(a) Accusative, showing how long: "for many years". (b) Ablative, showing when: "in the hundredth year".' }
  ],
  words: [
    { w: 'instrument', syl: 'in-stru-ment', say: 'in, stroo, ment', def: 'The ablative of instrument shows what something was done with.', tip: '**in** + **stru** + **ment**.' },
    { w: 'cardinal', syl: 'car-di-nal', say: 'car, din, al', def: 'Counting numbers: one, two, three.', tip: 'Ends in **-al**.' },
    { w: 'ordinal', syl: 'or-di-nal', say: 'or, din, al', def: 'Order numbers: first, second, third.', tip: 'Like **order**.' }
  ]
});

/* ================================================================ G13 GCSE vocabulary */
secs.push({
  id: 'g-vocab', group: GV, icon: '📖', title: 'GCSE vocabulary',
  notes: [
    { h: 'The Defined Vocabulary List',
      p: ['OCR publishes a **Defined Vocabulary List** (DVL) of about 450 words. Every word in the Language paper that is **not** on the list is glossed (translated for you). So the DVL is the most important thing to learn.',
        'This topic drills common GCSE words that are not in the Year 9 list. Use the **full DVL from school** as your master list and tick words off.'],
      tip: 'The Year 9 **Core vocabulary** topic covers the basic words. Do both!' },
    { h: 'Tricky look-alikes',
      table: { head: ['Word', 'Meaning', 'Don\'t confuse with', 'Meaning'], rows: [['liber, libri', 'book', 'liber, libera, liberum', 'free'], ['ira', 'anger', 'ire', 'to go'], ['mors, mortis', 'death', 'mos, moris', 'custom'], ['cado', 'I fall', 'caedo', 'I cut, kill'], ['quaero', 'I search for, ask', 'queror', 'I complain'], ['pareo', 'I obey', 'paro', 'I prepare'], ['vis', 'you want / force', 'vir', 'man'], ['occido', 'I kill', 'occido (short i)', 'I fall, set (sun)']] } },
    { h: 'Verbs with useful compounds',
      list: ['**venio** (come): advenio (arrive), convenio (meet), pervenio (reach), invenio (find).', '**duco** (lead): adduco (lead to), educo (lead out), reduco (lead back).', '**mitto** (send): dimitto (send away), amitto (lose), promitto (promise).', '**capio** (take): accipio (receive), recipio (take back), suscipio (undertake).', '**fero** (bring): affero (bring to), aufero (take away), refero (bring back, report).'],
      tip: 'Prefixes: **ad-** to, **ab-** away, **e/ex-** out, **in-** in/on, **re-** back, **con-** together, **per-** through, **trans-** across.' }
  ],
  practice: [
    { title: 'Nouns', gen: () => L.vocabQ(v2g('n')) },
    { title: 'Verbs', gen: () => L.vocabQ(v2g('v')) },
    { title: 'Adjectives', gen: () => L.vocabQ(v2g('a')) },
    { title: 'Little words', gen: () => L.vocabQ(v2g('w')) },
    { title: 'English to Latin', gen: () => L.vocabQ(V2, 'en') },
    { title: 'Year 9 and GCSE words mixed', gen: () => L.vocabQ(V2.concat(window.LATIN_VOCAB || [])) }
  ],
  cards: V2.filter((x, i) => i % 3 === 1).map(x => ({ q: `What does **${x[0]}** mean?`, a: x[1] + (x[3] ? ' (think: ' + x[3] + ')' : '') })),
  quiz: [
    { q: 'What does **quamquam** mean?', options: ['although', 'because', 'however', 'whenever'], answer: 0, explain: 'quamquam = although.' },
    { q: 'What does **simulac** mean?', options: ['as soon as', 'at the same time', 'similarly', 'just as'], answer: 0, explain: 'simulac (or simul ac) = as soon as.' },
    { q: 'What does **frustra** mean?', options: ['in vain', 'frustrated', 'by chance', 'quickly'], answer: 0, explain: 'English "frustrate" = make something in vain.' },
    { type: 'match', q: 'Match the look-alikes.', pairs: [['pareo', 'I obey'], ['paro', 'I prepare'], ['cado', 'I fall'], ['caedo', 'I cut, kill']], explain: 'One letter makes all the difference!' },
    { type: 'match', q: 'Match the word to its meaning.', pairs: [['castra', 'camp'], ['proelium', 'battle'], ['vulnus', 'wound'], ['patria', 'homeland']], explain: 'Military words are common in the exam.' },
    { q: 'What does **postridie** mean?', options: ['on the next day', 'afterwards', 'the day before', 'every day'], answer: 0, explain: 'post + dies.' },
    { type: 'tf', q: '**liber** can mean "book" or "free".', answer: true, explain: 'liber, libri = book; liber, libera, liberum = free.' }
  ],
  exam: [
    { q: 'Give an English word derived from each of these and explain the link: (a) **vulnus** (b) **sol** (c) **somnus**.', marks: 6, points: ['vulnus → vulnerable', 'able to be wounded / hurt', 'sol → solar', 'to do with the sun', 'somnus → insomnia', 'not being able to sleep'], model: '(a) vulnerable – able to be wounded. (b) solar – to do with the sun. (c) insomnia – being unable to sleep.' }
  ],
  words: [
    { w: 'vocabulary', syl: 'vo-cab-u-la-ry', say: 'voe, cab, you, la, ree', def: 'The list of words you need to know.', tip: '**vo** + **cab** + **u** + **la** + **ry**.' }
  ]
});

/* ================================================================ G14 Exam skills */
secs.push({
  id: 'g-exam', group: GV, icon: '📝', title: 'The Language paper: comprehension, translation, grammar',
  notes: [
    { h: 'The Language paper (Component 01)',
      p: ['**1 hour 30 minutes**, half of the whole GCSE. It is based on a story in Latin, in three parts:'],
      list: ['**Comprehension** – short questions in English on the first part of the story. Answer in English; some ask you to quote Latin or give a derivation.', '**Translation** – translate the next part into good English.', '**Section B** – a choice: either **grammar questions** (identify forms and explain constructions) **or** three short **English-to-Latin** sentences.'],
      tip: 'Read the **title and the English introduction** first – they tell you the story. Read the **glossed words** too.' },
    { h: 'Comprehension tips',
      list: ['Check the **marks**: 2 marks usually means two details.', 'Answer only from the **lines given** in the question.', 'Give **all** the detail: "a large crowd of angry citizens", not "people".', 'If asked to **quote**, copy the Latin word(s) exactly and translate them.'] },
    { h: 'Translation tips',
      list: ['Translate **every word**. Examiners check each chunk.', 'Get the **tense** of every verb right, and singular or plural.', 'Don\'t leave a gap – a guess that fits the story can earn marks.', 'Re-read your English: does it make sense? Does it fit the story so far?'],
      tip: 'Mark each verb lightly in pencil before you start, and ask: what tense? who is doing it?' },
    { h: 'English into Latin',
      list: ['Use only **DVL words** and simple, clear grammar.', 'Check every noun is in the right **case** (subject nominative, object accusative).', 'Make adjectives **agree**, and verbs match their subject (singular or plural).', 'Put the verb **at the end**.'],
      eq: ['The girls were walking to the temple. → puellae ad templum ambulabant.', 'The leader ordered the soldiers to fight. → dux militibus imperavit ut pugnarent.'] }
  ],
  practice: [
    { title: 'Translate the sentence', gen: () => L.bankQ(T_PURP.concat(T_RES)) },
    { title: 'Spot the construction', gen: kindQ() },
    { title: 'Translate the indirect statement', gen: indStatQ },
    { title: 'Why is it in this case?', gen: () => L.bankQ(CASEQ) }
  ],
  cards: [
    { q: 'How long is the Language paper, and how much is it worth?', a: '1 hour 30 minutes; half of the GCSE.' },
    { q: 'What are the three parts of the Language paper?', a: 'Comprehension, translation, then a choice of grammar questions or English-to-Latin sentences.' },
    { q: 'What should you read first?', a: 'The title, the English introduction and the glossed words.' },
    { q: 'What is the golden rule of translation?', a: 'Translate every word, with the right tense and number.' },
    { q: 'What do you need to check in English-to-Latin?', a: 'DVL words, correct cases, agreement, verb matching its subject, verb at the end.' }
  ],
  quiz: [
    { q: 'In the comprehension, a question is worth 2 marks. What should you do?', options: ['Give two clear details', 'Write one word', 'Translate the whole passage', 'Quote three Latin words'], answer: 0, explain: 'Marks usually equal the number of details needed.' },
    { type: 'tf', q: 'If you don\'t know a word in the translation, you should leave a gap.', answer: false, explain: 'Make a sensible guess that fits the story – it may earn marks.' },
    { q: 'Which is the best Latin for "The slaves were working in the field"?', options: ['servi in agro laborabant', 'servos in agrum laborabant', 'servi in agro laborabat', 'servus in agro laborabant'], answer: 0, explain: 'Plural subject + plural imperfect verb; in + ablative = in.' },
    { q: 'Which is the best Latin for "The king praised the brave soldier"?', options: ['rex militem fortem laudavit', 'rex miles fortis laudavit', 'regem militem fortem laudavit', 'rex militem fortis laudavit'], answer: 0, explain: 'rex = subject; militem fortem = object, adjective agreeing.' }
  ],
  exam: [
    { q: 'Read the passage. **Hannibal, dux Carthaginiensium, Romanos maxime oderat. olim, cum puer novem annorum esset, pater eum in templum duxit et iurare iussit se semper hostem Romanorum futurum esse.** (oderat = hated; iurare = to swear) — (a) Who was Hannibal? (b) What did his father make him do, and when?', marks: 4, points: ['Leader / general of the Carthaginians', 'When he was nine years old / a boy of nine', 'His father took him into a temple', 'and made him swear he would always be an enemy of the Romans'], model: '(a) The leader of the Carthaginians. (b) When he was a boy of nine, his father led him into a temple and ordered him to swear that he would always be an enemy of the Romans.' },
    { q: 'Translate into English: **multis post annis Hannibal, exercitu ingenti collecto, ex Hispania profectus est ut Italiam invaderet. milites, quamquam montes altissimos timebant, ducem per Alpes secuti sunt.** (Hispania = Spain; invado = I invade)', marks: 8, points: ['multis post annis = many years later', 'Hannibal, exercitu ingenti collecto = Hannibal, having gathered a huge army / when a huge army had been gathered', 'ex Hispania profectus est = set out from Spain', 'ut Italiam invaderet = to invade Italy', 'milites = the soldiers', 'quamquam montes altissimos timebant = although they feared the very high mountains', 'ducem … secuti sunt = followed their leader', 'per Alpes = through / across the Alps'], model: 'Many years later Hannibal, having gathered a huge army, set out from Spain to invade Italy. The soldiers, although they were afraid of the very high mountains, followed their leader through the Alps.' },
    { q: 'Grammar: from the passage above, (a) give the case of **exercitu ingenti collecto** and say what construction it is; (b) explain why **invaderet** is subjunctive; (c) give the tense of **secuti sunt** and explain why it has a passive form.', marks: 5, points: ['(a) ablative', 'ablative absolute', '(b) purpose clause with ut', '(c) perfect', 'sequor is deponent: passive form, active meaning'], model: '(a) Ablative – it is an ablative absolute. (b) It is in a purpose clause after ut ("to invade"). (c) Perfect tense; sequor is deponent, so it has a passive form but an active meaning.' },
    { q: 'English into Latin: (a) **The farmer saw the large horses in the field.** (b) **The soldiers were afraid of the enemy.**', marks: 6, points: ['(a) agricola', 'equos magnos', 'in agro vidit', '(b) milites', 'hostes', 'timebant'], model: '(a) agricola equos magnos in agro vidit. (b) milites hostes timebant.' }
  ],
  words: [
    { w: 'comprehension', syl: 'com-pre-hen-sion', say: 'com, pree, hen, shun', def: 'Understanding: questions to show you understand the Latin.', tip: '**com** + **pre** + **hen** + **sion**.' },
    { w: 'translation', syl: 'trans-la-tion', say: 'trans, lay, shun', def: 'Putting the Latin into English.', tip: '**trans** = across.' }
  ]
});

/* ================================================================ G15 Style & the 8-mark question */
secs.push({
  id: 'g-style', group: GL, icon: '🖋️', title: 'Style features and the 8-mark question',
  notes: [
    { h: 'The set text papers',
      p: ['At Abingdon you study a **Prose** set text (Component 03) and a **Verse** set text (Component 05), each about 110 lines of Latin and each a **1-hour** exam. The questions test content, understanding and style, and always include an **8-mark** passage analysis and a **10-mark** short essay.'],
      tip: 'You must know the set text **very** well – the Latin, a translation, and what each section is about.' },
    { h: 'The 8-mark question',
      p: ['You are given a passage from your set text and asked how the author makes it vivid, dramatic, sad, exciting… For each point:'],
      list: ['**Quote** the Latin – a short phrase, not a whole line.', '**Translate** it (or show you understand it).', '**Name** the style feature (if there is one).', '**Explain the effect**: how does it make the passage vivid / dramatic / emotional? Link it to the question.'],
      tip: 'Aim for **four well-explained points** from across the passage. Explaining the effect is what earns the marks – naming a feature on its own earns little.' },
    { h: 'Style features to know',
      table: { head: ['Feature', 'What it is'], rows: [['alliteration / assonance', 'repeated consonant / vowel sounds'], ['tricolon', 'three parallel parts, often getting longer (tricolon crescens)'], ['asyndeton / polysyndeton', 'no "and" / lots of "and"s'], ['anaphora', 'the same word at the start of clauses'], ['chiasmus', 'ABBA word order'], ['hyperbaton', 'words that belong together are split apart'], ['juxtaposition', 'contrasting words side by side'], ['enjambment', 'a sentence running over the end of a verse line'], ['simile / metaphor', 'comparison with "like" / saying one thing is another'], ['personification', 'a thing described as a person'], ['rhetorical question / exclamation', 'for emotional effect'], ['historic present', 'present tense for past events – vivid'], ['emphatic position', 'an important word placed first or last'], ['transferred epithet', 'an adjective moved onto a different noun']] } },
    { h: 'Not just features',
      list: ['**Word choice**: strong verbs (ruunt = they rush), emotive adjectives (saevus, crudelis, miser).', '**Superlatives** and intensifiers (pulcherrima, tantus).', '**Direct speech**: brings a character to life.', '**Sound and rhythm** in verse: fast dactyls for speed, slow spondees for sadness or effort.'] },
    { h: 'A model point',
      p: ['Question: How does Vergil make the start of the Aeneid powerful?'],
      eq: ['"**arma virumque cano**" – the first word, **arma** (weapons), placed in the emphatic first position, tells us at once that this is a poem about war; **virum** (a man) shows it is also about one hero. Vergil announces an epic of warfare and of Aeneas himself.'] }
  ],
  practice: [
    { title: 'Name the style feature', gen: styleQ },
    { title: 'What does the term mean?', gen: () => L.vocabQ(SDEF.map(x => [x[0], x[1], 's'])) },
    { title: 'Which term is this?', gen: () => L.vocabQ(SDEF.map(x => [x[0], x[1], 's']), 'en') }
  ],
  cards: SDEF.map(x => ({ q: `What is **${x[0]}**?`, a: x[1][0].toUpperCase() + x[1].slice(1) + '.' })).concat([
    { q: 'What four steps make a good 8-mark point?', a: 'Quote the Latin, translate it, name the feature (if any), explain the effect.' },
    { q: 'How many points should you aim for in an 8-mark answer?', a: 'About four, well explained, from across the passage.' }
  ]),
  quiz: [
    { q: 'What is **chiasmus**?', options: ['An ABBA word pattern', 'Three parallel phrases', 'Repeated consonant sounds', 'A list with no "and"'], answer: 0, explain: 'Named after the Greek letter chi (X) – the pattern crosses over.' },
    { q: 'In **veni, vidi, vici**, which feature is NOT present?', options: ['Simile', 'Tricolon', 'Asyndeton', 'Alliteration'], answer: 0, explain: 'There is no comparison.' },
    { q: 'What earns most credit in an 8-mark answer?', options: ['Explaining the effect, linked to the question', 'Naming as many features as possible', 'Translating the whole passage', 'Writing about the author\'s life'], answer: 0, explain: 'Quote, translate, explain the effect.' },
    { type: 'tf', q: '**Enjambment** is when a sentence runs over the end of a line of verse.', answer: true, explain: 'It can throw emphasis onto the first word of the next line.' },
    { type: 'match', q: 'Match the feature to its description.', pairs: [['hyperbaton', 'related words split apart'], ['anaphora', 'repeated word at the start'], ['polysyndeton', 'many "and"s'], ['juxtaposition', 'contrasting words side by side']], explain: 'Learn the definitions exactly.' }
  ],
  exam: [
    { q: 'Read the opening of the Aeneid: **arma virumque cano, Troiae qui primus ab oris / Italiam, fato profugus, Laviniaque venit / litora, multum ille et terris iactatus et alto / vi superum saevae memorem Iunonis ob iram.** How does Vergil make this opening dramatic and powerful? Make four points, quoting the Latin.', marks: 8, points: ['arma first word – emphatic position, announces a poem of war', 'virum – focus on one hero (Aeneas), who is not even named yet – builds suspense', 'Italiam enjambed at the start of line 2 – stresses the goal of the journey', 'fato profugus – "an exile by fate": Aeneas is driven by destiny, not by choice', 'et terris … et alto – polysyndeton / pairing: tossed on land and sea, suffering everywhere', 'saevae … Iunonis ob iram – hyperbaton / "savage" Juno\'s anger: the gods are against him; emotive adjective'], model: 'Vergil opens with arma ("weapons") in the emphatic first position, so we know at once this is an epic of war, and virum ("a man") focuses on a single hero whom he does not yet name, building suspense. Italiam is enjambed to the start of the next line, stressing Italy as the goal of the whole journey. fato profugus ("an exile by fate") shows Aeneas is driven by destiny. The pairing et terris … et alto ("both on land and on sea") stresses how much he suffered everywhere, and saevae … Iunonis ob iram ("because of the anger of savage Juno") reveals that a goddess is his enemy; the emotive saevae makes her frightening.' }
  ],
  words: [
    { w: 'alliteration', syl: 'al-lit-er-a-tion', say: 'a, lit, er, ay, shun', def: 'Repeated consonant sounds at the start of nearby words.', tip: 'Double **l**, single **t**: a**ll**i**t**eration.' },
    { w: 'onomatopoeia', syl: 'on-o-mat-o-poe-ia', say: 'on, oh, mat, oh, pee, ah', def: 'A word whose sound imitates its meaning.', tip: 'Chunks: **ono** + **mato** + **poeia**.' },
    { w: 'juxtaposition', syl: 'jux-ta-po-si-tion', say: 'jux, ta, poe, zish, un', def: 'Two contrasting words placed side by side.', tip: '**juxta** (Latin "next to") + **position**.' },
    { w: 'hyperbaton', syl: 'hy-per-ba-ton', say: 'high, per, ba, ton', def: 'Splitting words that belong together.', tip: '**hyper** + **baton**.' },
    { w: 'enjambment', syl: 'en-jamb-ment', say: 'on, jamb, ment', def: 'A sentence running on past the end of a line of verse.', tip: 'Silent **b**: en-**jamb**-ment.' },
    { w: 'tricolon', syl: 'tri-co-lon', say: 'try, co, lon', def: 'Three parallel parts.', tip: '**tri** = three.' }
  ]
});

/* ================================================================ G16 The Aeneid */
secs.push({
  id: 'g-aeneid', group: GL, icon: '⚔️', title: 'Vergil\'s Aeneid: background and characters',
  notes: [
    { h: 'Vergil and Augustus',
      p: ['**Publius Vergilius Maro** (70–19 BC) wrote the **Aeneid** in the reign of **Augustus**, the first emperor, after a century of civil war. It is an **epic** poem in **12 books** about **Aeneas**, the Trojan ancestor of the Romans.',
        'It praises Rome\'s destiny and Augustus (whose family, the Julii, claimed descent from Aeneas\'s son **Iulus**) – but it also shows the **cost** of empire: suffering, loss and death.'],
      tip: 'Vergil died before he finished revising it; he asked for it to be burned, but Augustus refused.' },
    { h: 'The story in brief',
      table: { head: ['Books', 'What happens'], rows: [['1', 'Juno sends a storm; Aeneas lands at Carthage and meets Queen Dido.'], ['2', 'Aeneas tells the fall of Troy: the wooden horse, Laocoon, Sinon, the death of Priam, the loss of his wife Creusa.'], ['3', 'His wanderings around the Mediterranean; Anchises dies.'], ['4', 'Dido and Aeneas fall in love; Mercury orders him to leave; Dido kills herself.'], ['5–6', 'Funeral games in Sicily; Aeneas visits the Underworld and sees the future heroes of Rome.'], ['7–12', 'War in Italy against Turnus; the poem ends with Aeneas killing Turnus in anger.']] } },
    { h: 'The gods',
      list: ['**Juno** – queen of the gods; hates the Trojans and supports Carthage.', '**Venus** – goddess of love, Aeneas\'s mother; protects him.', '**Jupiter** – king of the gods; carries out **fate**.', '**Mercury** – messenger of the gods.', '**Neptune** – god of the sea; calms Juno\'s storm.', '**Aeolus** – king of the winds; releases the storm for Juno.'] },
    { h: 'Big themes',
      list: ['**pietas** – duty to the gods, family and country. Aeneas is "**pius Aeneas**".', '**fatum** – fate. Aeneas must found the Roman race, whatever it costs.', '**furor** – wild passion and rage (Juno, Dido, Turnus – and Aeneas at the end).', '**The cost of empire** – Dido, Troy and Turnus all suffer for Rome\'s future.', '**War and suffering** – "sunt lacrimae rerum": there are tears for things.'] },
    { h: 'Dactylic hexameter',
      p: ['The Aeneid is written in **dactylic hexameter**: six "feet" per line. Each foot is a **dactyl** (long-short-short: – ∪ ∪) or a **spondee** (long-long: – –). The 5th foot is nearly always a dactyl; the last foot has two syllables.',
        'Fast **dactyls** suggest speed and excitement; slow **spondees** suggest effort, weight or sadness.'],
      eq: ['quadrupedante putrem sonitu quatit ungula campum – nearly all dactyls: galloping horses!'],
      tip: 'You may be asked how the **sound** or **rhythm** adds to the effect. You don\'t need to scan whole lines unless your teacher asks.' }
  ],
  people: [
    { name: 'Aeneas', icon: '🛡️', role: 'Trojan hero, son of Venus and Anchises.', why: 'He escapes burning Troy and leads the survivors to Italy. Famous for pietas, but he can also be cold (leaving Dido) and furious (killing Turnus).' },
    { name: 'Anchises', icon: '👴', role: 'Aeneas\'s old father.', why: 'Carried out of Troy on Aeneas\'s shoulders – a symbol of pietas. Dies in Sicily and later shows Aeneas the future of Rome in the Underworld.' },
    { name: 'Ascanius / Iulus', icon: '👦', role: 'Aeneas\'s young son.', why: 'The ancestor of the Julian family – Julius Caesar and Augustus.' },
    { name: 'Creusa', icon: '👻', role: 'Aeneas\'s wife, lost in the fall of Troy.', why: 'Her ghost tells Aeneas to go on to his new home in the west.' },
    { name: 'Dido', icon: '👑', role: 'Queen of Carthage, a refugee from Tyre who founded a new city.', why: 'A strong leader ("dux femina facti") destroyed by love. When Aeneas leaves she curses him and kills herself.' },
    { name: 'Juno', icon: '🦚', role: 'Queen of the gods.', why: 'She hates the Trojans and loves Carthage. Her anger drives the plot from the very first lines.' },
    { name: 'Venus', icon: '🌹', role: 'Goddess of love, Aeneas\'s mother.', why: 'She protects her son and makes Dido fall in love with him.' },
    { name: 'Laocoon', icon: '🐍', role: 'Trojan priest who warned against the wooden horse.', why: '"timeo Danaos et dona ferentes" – I fear the Greeks even when they bring gifts. He was killed by two sea-serpents.' },
    { name: 'Sinon', icon: '🤥', role: 'Greek who tricked the Trojans.', why: 'He pretended to be a deserter and persuaded the Trojans to take the horse into the city.' },
    { name: 'Turnus', icon: '⚔️', role: 'King of the Rutulians, Aeneas\'s enemy in Italy.', why: 'Full of furor. The poem ends with Aeneas killing him in a burst of anger.' }
  ],
  cards: [
    { q: 'When did Vergil live?', a: '70–19 BC, in the time of Augustus.' },
    { q: 'How many books does the Aeneid have?', a: 'Twelve.' },
    { q: 'What is an epic?', a: 'A long poem about heroes, gods and great deeds.' },
    { q: 'What does **pietas** mean?', a: 'Duty to the gods, family and country.' },
    { q: 'What does **furor** mean?', a: 'Wild passion, rage, madness.' },
    { q: 'Why does Juno hate the Trojans?', a: 'She loves Carthage (fated to be destroyed by Rome); and Paris, a Trojan, judged Venus more beautiful than her.' },
    { q: 'What happens in Book 2?', a: 'Aeneas tells the story of the fall of Troy.' },
    { q: 'What happens in Book 4?', a: 'Dido and Aeneas fall in love; Aeneas leaves; Dido kills herself.' },
    { q: 'What is dactylic hexameter?', a: 'Six feet per line, each a dactyl (– ∪ ∪) or spondee (– –).' },
    { q: 'What does "timeo Danaos et dona ferentes" mean?', a: '"I fear the Greeks even when they bring gifts" – Laocoon about the wooden horse.' },
    { q: 'How does the Aeneid end?', a: 'Aeneas kills Turnus in anger.' }
  ],
  quiz: [
    { q: 'Who was emperor when Vergil wrote the Aeneid?', options: ['Augustus', 'Nero', 'Julius Caesar', 'Romulus'], answer: 0, explain: 'Augustus ruled 27 BC – AD 14.' },
    { q: 'Which goddess is Aeneas\'s mother?', options: ['Venus', 'Juno', 'Minerva', 'Diana'], answer: 0, explain: 'Venus protects him throughout.' },
    { q: 'Which god does Jupiter send to tell Aeneas to leave Carthage?', options: ['Mercury', 'Neptune', 'Mars', 'Apollo'], answer: 0, explain: 'Mercury, the messenger god.' },
    { type: 'tf', q: 'A spondee is long-short-short.', answer: false, explain: 'A spondee is long-long. A dactyl is long-short-short.' },
    { type: 'match', q: 'Match the character to the description.', pairs: [['Laocoon', 'warned against the horse'], ['Sinon', 'tricked the Trojans'], ['Creusa', 'Aeneas\'s lost wife'], ['Turnus', 'enemy in Italy']], explain: 'Know the key characters for your set text.' },
    { q: 'Which word best sums up Aeneas\'s main quality?', options: ['pietas', 'furor', 'superbia', 'luxuria'], answer: 0, explain: '"pius Aeneas".' }
  ],
  exam: [
    { q: '10-mark essay: "Aeneas is a hero we should admire." How far do you agree? Use the set text and what you know of the Aeneid.', marks: 10, points: ['Clear argument that answers "how far"', 'Admirable: pietas – carries Anchises, leads Ascanius, obeys the gods', 'Admirable: leads and encourages his people through suffering', 'Less admirable: leaves Dido, coldly, when ordered by the gods', 'Less admirable: furor – kills Turnus in anger at the end', 'Specific references or short quotations from the set text', 'Balanced conclusion with a judgement'], model: 'Aeneas is largely admirable because of his pietas: he carries his father out of Troy, protects his son and obeys the gods even when it costs him what he loves. He encourages his men through storms and war. However, he can seem cold – he leaves Dido, who has given him everything, with little sign of feeling – and at the end of the poem he kills Turnus in furious anger. Overall he is a hero to admire for his sense of duty, but Vergil shows that duty comes at a terrible human cost.' }
  ],
  words: [
    { w: 'Vergil', syl: 'Ver-gil', say: 'ver, jil', def: 'The Roman poet who wrote the Aeneid (also spelled Virgil).', tip: '**Ver** + **gil**.' },
    { w: 'Aeneid', syl: 'Ae-ne-id', say: 'ee, nee, id', def: 'Vergil\'s epic about Aeneas.', tip: '**Ae-ne** (Aeneas) + **id** (story of).' },
    { w: 'hexameter', syl: 'hex-am-e-ter', say: 'hex, am, eh, ter', def: 'A line of verse with six feet.', tip: '**hex** = six.' },
    { w: 'epic', syl: 'ep-ic', say: 'ep, ick', def: 'A long poem about heroes and gods.', tip: 'Ends in **-ic**.' }
  ]
});

/* ================================================================ G17 Set text skills */
secs.push({
  id: 'g-settext', group: GL, icon: '🎓', title: 'Learning a set text and the 10-mark essay',
  notes: [
    { h: 'How to learn a set text',
      list: ['Get a **line-by-line translation** that matches your teacher\'s, and keep it with the Latin.', 'Split the text into **sections** and give each a title (e.g. "Laocoon\'s warning").', 'For each section learn: **what happens**, **3–4 key Latin phrases** with their meaning, and **one style point**.', 'Test yourself: cover the English and translate the Latin aloud. Then cover the Latin and say which words mean what.', 'Make flashcards: Latin phrase on one side, translation and effect on the other.'],
      tip: 'Little and often! Ten lines a day, read aloud, works far better than cramming.' },
    { h: 'Question types on the set text papers',
      list: ['**Short questions**: what happens, who speaks, why someone acts.', '**Translate** a short phrase, or **pick out** the Latin word that means "…".', '**Grammar or vocabulary** links: e.g. "give the case of …", "what tense is …".', '**8-mark** analysis of a passage (see the Style topic).', '**10-mark** short essay on the set text as a whole.'] },
    { h: 'The 10-mark essay',
      p: ['A short essay (about 15 minutes) answering a question about the whole set text – for example, how a character is presented, or how far you agree with a statement.'],
      list: ['**Plan** for 2 minutes: three or four points, for and against.', '**Introduction**: one sentence that answers the question.', '**Each paragraph**: a point → evidence from the text (a reference or short Latin quotation) → explanation linked to the question.', '**Conclusion**: a clear judgement – "how far" needs a balanced answer.'],
      tip: 'Use evidence from **across** the set text, not just one passage. You can also use what you know of the rest of the work.' },
    { h: 'Prose set texts',
      p: ['Prose set texts are often taken from historians (Livy, Tacitus), letter writers (Pliny) or speeches (Cicero). They are tested in the same way: content, style, the 8-mark and the 10-mark questions.',
        'Style in prose: look for **word order** (emphatic first and last words), **tricolon**, **antithesis** (balanced contrasts), **rhetorical questions**, **superlatives**, **direct speech** and vivid **verbs**.'],
      tip: 'Ask your teacher which prose and verse texts your year is studying, and use the 8-mark and 10-mark methods here on them.' }
  ],
  practice: [
    { title: 'Name the style feature', gen: styleQ }
  ],
  cards: [
    { q: 'How long should a 10-mark essay take?', a: 'About 15 minutes, with 2 minutes of planning.' },
    { q: 'What is the structure of each paragraph in a 10-mark essay?', a: 'Point → evidence (reference or short quotation) → explanation linked to the question.' },
    { q: 'What does a "how far" question need?', a: 'A balanced argument with points for and against, and a clear judgement.' },
    { q: 'How should you learn a set text?', a: 'Section by section: what happens, key Latin phrases, one style point – little and often, aloud.' },
    { q: 'What is antithesis?', a: 'A balanced contrast of ideas, often in parallel phrases.' }
  ],
  quiz: [
    { q: 'Which is the best evidence in a 10-mark essay?', options: ['A short Latin phrase with its meaning, linked to the point', 'A whole paragraph of translation', 'A summary of the entire book', 'A list of style features'], answer: 0, explain: 'Short, precise and explained.' },
    { type: 'tf', q: 'In a 10-mark essay you should only write about one passage.', answer: false, explain: 'Use evidence from across the whole set text.' },
    { q: 'What should your conclusion to a "how far" essay contain?', options: ['A clear judgement', 'A new point', 'A long quotation', 'Nothing – just stop'], answer: 0, explain: 'Say how far you agree, and why.' },
    { type: 'match', q: 'Match the question type to the skill.', pairs: [['8-mark', 'analyse a passage\'s style'], ['10-mark', 'short essay on the whole text'], ['short question', 'what happens / who / why'], ['pick out', 'find the Latin word']], explain: 'Know what each question wants.' }
  ],
  exam: [
    { q: 'Plan (in bullet points) a 10-mark answer to: "The gods cause more harm than good in the Aeneid." How far do you agree?', marks: 10, points: ['Introduction with a clear line of argument', 'Harm: Juno\'s anger – the storm; her hatred drives the suffering', 'Harm: Venus and Juno make Dido fall in love, leading to her death', 'Good: Venus protects Aeneas; Neptune calms the storm', 'Good: Jupiter and fate guide Aeneas to found Rome', 'Evidence: specific episodes or short quotations', 'Conclusion with a judgement'], model: 'Juno\'s fury causes the storm and much of Aeneas\'s suffering, and the gods\' plotting destroys Dido. But Venus protects her son, Neptune calms the sea, and Jupiter ensures that fate is fulfilled and Rome is founded. Overall the gods cause great harm to individuals, but they also make Rome\'s glorious future possible – so I partly agree.' }
  ],
  words: [
    { w: 'antithesis', syl: 'an-tith-e-sis', say: 'an, tith, eh, sis', def: 'A balanced contrast of ideas.', tip: '**anti** (against) + **thesis**.' },
    { w: 'evidence', syl: 'ev-i-dence', say: 'ev, ih, dence', def: 'Quotations or references that support your point.', tip: 'Ends in **-ence**.' }
  ]
});

})(window.SUBJECT.parts[1].sections);
