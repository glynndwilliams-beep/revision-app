/* German – Year 9 (KS3), part 2: grammar. Each topic has Practice drills made by window.DX (german/subject.js). */
(function (secs) {
const D = window.DX;
const GR = "Grammar";

secs.push({
  id: "k-g-present", group: GR, icon: "🔧", title: "The present tense",
  notes: [
    { h: "Regular verbs",
      p: ["Take the infinitive (e.g. «spielen»), remove **-en** to get the stem «spiel-», then add the ending:"],
      list: ["«ich spiel**e**» – I play / I am playing", "«du spiel**st**» – you play (one friend)", "«er / sie / es spiel**t**» – he / she / it plays",
             "«wir spiel**en**» – we play", "«ihr spiel**t**» – you play (friends)", "«sie / Sie spiel**en**» – they play / you play (polite)"],
      tip: "German has one present tense for both “I play” and “I am playing”." },
    { h: "Small changes",
      list: ["Stems ending in -t or -d add an e: «du arbeit**e**st, er arbeit**e**t».",
             "Stems ending in -s, -ß or -z just add -t for du: «du tanzt, du heißt».",
             "**Strong verbs** change their vowel for du and er/sie/es only: «fahren → du fährst, er fährt»; «essen → du isst, er isst»; «lesen → du liest, er liest»; «sehen → du siehst, er sieht»; «sprechen → du sprichst, er spricht»; «nehmen → du nimmst, er nimmt»."] },
    { h: "The irregular ones",
      list: ["**sein** (to be): «bin, bist, ist, sind, seid, sind»",
             "**haben** (to have): «habe, hast, hat, haben, habt, haben»",
             "**werden** (to become): «werde, wirst, wird, werden, werdet, werden»"] },
    { h: "Modal verbs",
      list: ["«können» (can), «müssen» (must), «wollen» (want), «dürfen» (may), «sollen» (should), «möchten» (would like)",
             "The modal goes second; the other verb goes to the **end** as an infinitive: «Ich **kann** gut **schwimmen**.» «Wir **müssen** Hausaufgaben **machen**.»",
             "«ich kann, du kannst, er kann» – ich and er are the same, with no ending."] }
  ],
  cards: [
    { q: "Endings for ich, du, er in the present?", a: "-e, -st, -t" },
    { q: "Endings for wir, ihr, sie?", a: "-en, -t, -en" },
    { q: "«fahren»: du ___, er ___?", a: "«du fährst, er fährt»" },
    { q: "«essen»: du ___, er ___?", a: "«du isst, er isst»" },
    { q: "«sein»: wir ___, ihr ___?", a: "«wir sind, ihr seid»" },
    { q: "Where does the second verb go after a modal?", a: "To the end, as an infinitive: «Ich kann gut schwimmen.»" },
    { q: "«können»: ich ___, du ___?", a: "«ich kann, du kannst»" },
    { q: "How do you say: I am playing?", a: "«Ich spiele.» (no separate -ing form)" }
  ],
  quiz: [
    { q: "«Er ___ Fußball.» (spielen)", options: ["«spielt»", "«spiele»", "«spielst»", "«spielen»"], answer: 0, explain: "er → -t." },
    { q: "«Du ___ ein Buch.» (lesen)", options: ["«liest»", "«lest»", "«lesst»", "«lese»"], answer: 0, explain: "«lesen» changes e → ie for du and er." },
    { q: "«Ihr ___ sehr nett.» (sein)", options: ["«seid»", "«sind»", "«seit»", "«ist»"], answer: 0, explain: "«ihr seid» – don't confuse with «seit» (since)." },
    { q: "Which is right?", options: ["«Ich muss mein Zimmer aufräumen.»", "«Ich muss aufräumen mein Zimmer.»", "«Ich muss räume mein Zimmer auf.»", "«Ich müssen mein Zimmer aufräumen.»"], answer: 0, explain: "Modal second, infinitive at the end." },
    { type: "match", q: "Match the modal to its meaning.", pairs: [["«können»", "can"], ["«müssen»", "must"], ["«wollen»", "want to"], ["«dürfen»", "be allowed to"]], explain: "Watch out: «ich will» = I want, not I will!" },
    { type: "tf", q: "«Ich will» means “I will”.", answer: false, explain: "«ich will» = I want. “I will” = «ich werde»." }
  ],
  sources: [],
  exam: [
    { q: "**Translate into German:** 1. I play tennis. 2. She eats an apple. 3. We are tired. 4. You (friend) read a lot. 5. I can swim.", marks: 5, check: true,
      points: ["«Ich spiele Tennis.»", "«Sie isst einen Apfel.»", "«Wir sind müde.»", "«Du liest viel.»", "«Ich kann schwimmen.»"],
      model: "«Ich spiele Tennis. Sie isst einen Apfel. Wir sind müde. Du liest viel. Ich kann schwimmen.»" }
  ],
  essays: [],
  practice: [
    { title: "Regular verbs", gen: () => D.present('reg') },
    { title: "All verbs (with vowel changes)", gen: () => D.present('all') },
    { title: "sein and haben", gen: () => D.present('sein') },
    { title: "Modal verbs", gen: () => D.modal() }
  ],
  words: [
    { w: "sein", syl: "sein", def: "to be", tip: "**ei** says “eye”: “zine”." },
    { w: "haben", syl: "ha-ben", def: "to have" },
    { w: "können", syl: "kön-nen", def: "to be able to (can)" },
    { w: "müssen", syl: "müs-sen", def: "to have to (must)" },
    { w: "wollen", syl: "wol-len", def: "to want to", tip: "**W** = v." },
    { w: "möchten", syl: "möch-ten", def: "would like" },
    { w: "lesen", syl: "le-sen", def: "to read" },
    { w: "sprechen", syl: "spre-chen", def: "to speak" },
    { w: "fahren", syl: "fah-ren", def: "to go (by vehicle) / drive" },
    { w: "arbeiten", syl: "ar-bei-ten", def: "to work" }
  ]
});

secs.push({
  id: "k-g-cases", group: GR, icon: "🧱", title: "Der, die, das – gender and cases",
  notes: [
    { h: "Three genders",
      list: ["Every noun is masculine («der»), feminine («die») or neuter («das»). Plural is always «die».",
             "All nouns start with a **capital letter**: «der Hund, die Katze, das Pferd».",
             "Helpful patterns: -e and -in are usually feminine («die Lampe», «die Lehrerin»); -chen is neuter («das Mädchen»); days and months are masculine.",
             "Learn every noun WITH its article – that is the only safe way."] },
    { h: "Nominative and accusative",
      list: ["**Nominative** = the subject (who does the verb): «**Der Hund** spielt.»",
             "**Accusative** = the object (what the verb is done to): «Ich sehe **den Hund**.»",
             "Only the **masculine** changes in the accusative: «der → den», «ein → einen», «kein → keinen».",
             "«es gibt» and «ich habe» take the accusative: «Ich habe einen Bruder.» «Es gibt einen Park.»"] },
    { h: "The table",
      p: ["Masculine · feminine · neuter · plural"],
      list: ["Nominative: «der · die · das · die» / «ein · eine · ein»",
             "Accusative: «den · die · das · die» / «einen · eine · ein»",
             "Dative: «dem · der · dem · den» / «einem · einer · einem»"],
      tip: "The dative comes after «mit», «von», «zu», «bei», «aus», «nach», «seit»: «mit dem Bus», «mit meiner Schwester»." },
    { h: "kein and possessives",
      list: ["«kein» (no / not a) has the same endings as «ein»: «Ich habe keinen Hund / keine Katze / kein Pferd.»",
             "So do «mein» (my), «dein» (your), «sein» (his), «ihr» (her), «unser» (our): «Ich habe meinen Schlüssel verloren.»"] }
  ],
  cards: [
    { q: "What are the three genders and their articles?", a: "masculine «der», feminine «die», neuter «das»" },
    { q: "What is the plural article?", a: "«die»" },
    { q: "Which gender changes in the accusative?", a: "Only masculine: «der → den», «ein → einen»." },
    { q: "Dative of «der», «die», «das»?", a: "«dem», «der», «dem»" },
    { q: "Name three prepositions that take the dative.", a: "«mit», «von», «zu» (also «bei, aus, nach, seit»)" },
    { q: "Gender of words ending in -chen?", a: "Neuter: «das Mädchen»." },
    { q: "How do you say: I don't have a dog?", a: "«Ich habe keinen Hund.»" },
    { q: "What does the nominative show?", a: "The subject – who or what does the verb." }
  ],
  quiz: [
    { q: "«Ich habe ___ Bruder.»", options: ["«einen»", "«ein»", "«eine»", "«einem»"], answer: 0, explain: "Masculine accusative after «haben»." },
    { q: "«Ich fahre mit ___ Bus.»", options: ["«dem»", "«den»", "«der»", "«das»"], answer: 0, explain: "«mit» + dative; «der Bus» → «dem Bus»." },
    { q: "«___ Katze ist süß.»", options: ["«Die»", "«Der»", "«Das»", "«Den»"], answer: 0, explain: "«die Katze», subject = nominative." },
    { q: "Which noun is neuter?", options: ["«das Mädchen»", "«die Lampe»", "«der Montag»", "«die Lehrerin»"], answer: 0, explain: "-chen nouns are neuter – even «das Mädchen» (girl)!" },
    { type: "match", q: "Match the article to its case.", pairs: [["«den Hund»", "accusative"], ["«dem Hund»", "dative"], ["«der Hund» (subject)", "nominative"], ["«die Hunde»", "plural"]], explain: "The article shows the case." },
    { type: "tf", q: "In the accusative, feminine «die» stays «die».", answer: true, explain: "Only masculine changes." }
  ],
  sources: [],
  exam: [
    { q: "**Translate into German:** 1. The dog is big. 2. I have a sister. 3. I see the man. 4. I go with my friend (boy). 5. There isn't a cinema.", marks: 5, check: true,
      points: ["«Der Hund ist groß.»", "«Ich habe eine Schwester.»", "«Ich sehe den Mann.»", "«Ich gehe mit meinem Freund.»", "«Es gibt kein Kino.»"],
      model: "«Der Hund ist groß. Ich habe eine Schwester. Ich sehe den Mann. Ich gehe mit meinem Freund. Es gibt kein Kino.»" }
  ],
  essays: [],
  practice: [
    { title: "der, die or das?", gen: () => D.gender() },
    { title: "Nominative and accusative", gen: () => D.articles(['nom', 'acc']) },
    { title: "All three cases", gen: () => D.articles() }
  ],
  words: [
    { w: "der Hund", syl: "der Hund", def: "dog" },
    { w: "die Katze", syl: "die Kat-ze", def: "cat" },
    { w: "das Pferd", syl: "das Pferd", def: "horse", tip: "Say the **p** and the **f**: “pfairt”." },
    { w: "das Mädchen", syl: "das Mäd-chen", def: "girl", tip: "-chen nouns are neuter." },
    { w: "der Junge", syl: "der Jun-ge", def: "boy", tip: "A masculine noun ending in -e." },
    { w: "die Tasche", syl: "die Ta-sche", def: "bag" },
    { w: "das Buch", syl: "das Buch", def: "book" },
    { w: "der Schlüssel", syl: "der Schlüs-sel", def: "key" }
  ]
});

secs.push({
  id: "k-g-order", group: GR, icon: "🔀", title: "Word order – the verb rules",
  notes: [
    { h: "Rule 1: the verb is the second idea",
      list: ["«Ich spiele heute Tennis.» → «Heute **spiele** ich Tennis.»",
             "If anything other than the subject comes first (a time, a place, an object), the verb still comes second and the subject goes after it.",
             "«In den Ferien **fahren** wir nach Wales.» «Am Montag **habe** ich Mathe.»"],
      tip: "Start sentences with a time phrase – it shows off this rule and earns marks." },
    { h: "Rule 2: Time – Manner – Place",
      list: ["When, how, where – in that order: «Ich fahre **morgen** (time) **mit dem Bus** (manner) **in die Stadt** (place).»"] },
    { h: "Rule 3: second verbs go to the end",
      list: ["Modals: «Ich **will** Ärztin **werden**.»", "Perfect tense: «Ich **habe** Pizza **gegessen**.»", "Future: «Ich **werde** Deutsch **lernen**.»"] },
    { h: "Rule 4: some conjunctions send the verb to the end",
      list: ["«und, aber, oder, denn» (and, but, or, because) do NOT change the order: «Ich mag Mathe, **denn** es **ist** einfach.»",
             "«weil» (because), «dass» (that), «wenn» (when/if), «als» (when, in the past), «obwohl» (although) send the verb to the END: «…, **weil** es einfach **ist**.»",
             "If the «weil» clause comes first, the main clause starts with the verb: «Wenn es regnet, **bleibe** ich zu Hause.» (verb, comma, verb)"] }
  ],
  cards: [
    { q: "Where does the verb go in a main clause?", a: "Second idea." },
    { q: "Start with «Heute»: I play football.", a: "«Heute spiele ich Fußball.»" },
    { q: "What is the order Time – Manner – Place?", a: "When – how – where." },
    { q: "What does «weil» do to the verb?", a: "Sends it to the end." },
    { q: "Does «denn» change the word order?", a: "No – «denn» (because) keeps normal order." },
    { q: "«Ich bleibe zu Hause, weil ich krank ___.»", a: "«bin»" },
    { q: "What does «obwohl» mean?", a: "although (verb to the end)" },
    { q: "Start with «Wenn es regnet»: I stay at home.", a: "«Wenn es regnet, bleibe ich zu Hause.»" }
  ],
  quiz: [
    { q: "Which is right?", options: ["«Morgen fahre ich nach London.»", "«Morgen ich fahre nach London.»", "«Morgen fahre nach London ich.»", "«Morgen ich nach London fahre.»"], answer: 0, explain: "Verb second." },
    { q: "Which is right?", options: ["«Ich lerne Deutsch, weil es nützlich ist.»", "«Ich lerne Deutsch, weil es ist nützlich.»", "«Ich lerne Deutsch, denn es nützlich ist.»", "«Ich lerne Deutsch weil es nützlich ist.»"], answer: 0, explain: "«weil» → verb at the end, with a comma before." },
    { q: "Which word does NOT send the verb to the end?", options: ["«denn»", "«weil»", "«dass»", "«wenn»"], answer: 0, explain: "«denn» (because) keeps normal word order." },
    { q: "Time – Manner – Place: which is right?", options: ["«Ich fahre heute mit dem Rad zur Schule.»", "«Ich fahre zur Schule mit dem Rad heute.»", "«Ich fahre mit dem Rad heute zur Schule.»", "«Ich fahre zur Schule heute mit dem Rad.»"], answer: 0, explain: "heute (when) – mit dem Rad (how) – zur Schule (where)." },
    { type: "tf", q: "«Wenn ich Zeit habe, ich spiele Tennis» is correct.", answer: false, explain: "After the «wenn» clause, the verb comes first: «…, spiele ich Tennis»." }
  ],
  sources: [],
  exam: [
    { q: "**Rewrite each sentence starting with the words in bold:** 1. Ich spiele Hockey **am Samstag**. 2. Ich esse Pizza **heute Abend**. 3. Join: Ich bin glücklich. Ich habe Ferien. (**weil**) 4. Join: Ich denke. Deutsch ist toll. (**dass**)", marks: 4, check: true,
      points: ["«Am Samstag spiele ich Hockey.»", "«Heute Abend esse ich Pizza.»", "«Ich bin glücklich, weil ich Ferien habe.»", "«Ich denke, dass Deutsch toll ist.»"],
      model: "«Am Samstag spiele ich Hockey. Heute Abend esse ich Pizza. Ich bin glücklich, weil ich Ferien habe. Ich denke, dass Deutsch toll ist.»" }
  ],
  essays: [],
  practice: [
    { title: "Verb second after a time phrase", gen: () => D.inversion() },
    { title: "weil and dass", gen: () => D.subordinate() },
    { title: "Modal verbs", gen: () => D.modal() }
  ],
  words: [
    { w: "weil", syl: "weil", def: "because (verb to the end)", tip: "**ei** = “eye”, **w** = v: “vile”." },
    { w: "denn", syl: "denn", def: "because (normal order)" },
    { w: "dass", syl: "dass", def: "that (verb to the end)" },
    { w: "wenn", syl: "wenn", def: "when / if (verb to the end)" },
    { w: "obwohl", syl: "ob-wohl", def: "although (verb to the end)" },
    { w: "aber", syl: "a-ber", def: "but" },
    { w: "oder", syl: "o-der", def: "or" },
    { w: "heute", syl: "heu-te", def: "today", tip: "**eu** = “oy”: “hoy-tuh”." }
  ]
});

secs.push({
  id: "k-g-perfect", group: GR, icon: "⏪", title: "The perfect tense – talking about the past",
  notes: [
    { h: "How to make it",
      p: ["The perfect tense = **haben** or **sein** (second) + the **past participle** (at the end)."],
      list: ["«Ich **habe** Fußball **gespielt**.» – I played / have played football.",
             "«Wir **sind** nach Berlin **gefahren**.» – We went to Berlin."] },
    { h: "Making the past participle",
      list: ["**Weak (regular) verbs**: ge + stem + t: «spielen → gespielt», «machen → gemacht», «kaufen → gekauft».",
             "**Strong verbs**: ge + (often changed) stem + en: «sehen → gesehen», «essen → gegessen», «trinken → getrunken», «schreiben → geschrieben».",
             "**No ge-** for verbs starting be-, ver-, er-, or ending -ieren: «besuchen → besucht», «verlieren → verloren», «telefonieren → telefoniert».",
             "**Separable verbs** put ge in the middle: «fernsehen → ferngesehen», «einkaufen → eingekauft»."] },
    { h: "haben or sein?",
      list: ["Most verbs use **haben**.",
             "Verbs of **movement** from A to B use **sein**: «gehen, fahren, fliegen, kommen, laufen» – «Ich bin ins Kino gegangen.»",
             "Also «bleiben» (stay) and «sein» itself: «Ich bin zu Hause geblieben.» «Ich bin in Paris gewesen.»",
             "Short cuts: «Es war…» (it was) and «Ich hatte…» (I had) are more natural than the perfect of sein and haben."] }
  ],
  cards: [
    { q: "What two parts make the perfect tense?", a: "«haben» or «sein» + past participle (at the end)." },
    { q: "Past participle of «spielen»?", a: "«gespielt»" },
    { q: "Past participle of «essen»?", a: "«gegessen»" },
    { q: "Past participle of «besuchen»?", a: "«besucht» (no ge-)" },
    { q: "Which verbs take «sein»?", a: "Verbs of movement (gehen, fahren, fliegen…) plus bleiben and sein." },
    { q: "How do you say: I went to the cinema?", a: "«Ich bin ins Kino gegangen.»" },
    { q: "Past participle of «fernsehen»?", a: "«ferngesehen»" },
    { q: "How do you say: It was fun?", a: "«Es hat Spaß gemacht.» or «Es war lustig.»" }
  ],
  quiz: [
    { q: "«Ich habe ein Buch ___.» (lesen)", options: ["«gelesen»", "«gelest»", "«lesen»", "«geliest»"], answer: 0, explain: "Strong verb: ge + les + en." },
    { q: "«Wir ___ nach Spanien geflogen.»", options: ["«sind»", "«haben»", "«habt»", "«seid»"], answer: 0, explain: "«fliegen» is movement → «sein»; wir → «sind»." },
    { q: "Which is right?", options: ["«Ich habe meine Oma besucht.»", "«Ich habe meine Oma gebesucht.»", "«Ich bin meine Oma besucht.»", "«Ich habe besucht meine Oma.»"], answer: 0, explain: "be- verbs: no ge-. «haben», participle at the end." },
    { q: "«Er ist zu Hause ___.» (bleiben)", options: ["«geblieben»", "«gebleibt»", "«bleibt»", "«geblieft»"], answer: 0, explain: "«bleiben» takes «sein»: «ist geblieben»." },
    { type: "match", q: "Match the infinitive to its participle.", pairs: [["«trinken»", "«getrunken»"], ["«schreiben»", "«geschrieben»"], ["«kaufen»", "«gekauft»"], ["«gehen»", "«gegangen»"]], explain: "Learn strong verbs as a list." },
    { type: "tf", q: "«telefonieren» → «getelefoniert».", answer: false, explain: "-ieren verbs have no ge-: «telefoniert»." }
  ],
  sources: [],
  exam: [
    { q: "**Translate into German:** 1. I played tennis. 2. We went to the beach. 3. She ate a pizza. 4. I visited my grandma. 5. They stayed at home.", marks: 5, check: true,
      points: ["«Ich habe Tennis gespielt.»", "«Wir sind an den Strand gegangen / gefahren.»", "«Sie hat eine Pizza gegessen.»", "«Ich habe meine Oma besucht.»", "«Sie sind zu Hause geblieben.»"],
      model: "«Ich habe Tennis gespielt. Wir sind an den Strand gefahren. Sie hat eine Pizza gegessen. Ich habe meine Oma besucht. Sie sind zu Hause geblieben.»" }
  ],
  essays: [],
  practice: [
    { title: "Haben or sein?", gen: () => D.auxiliary() },
    { title: "Put it in the perfect tense", gen: () => D.perfect() }
  ],
  words: [
    { w: "gespielt", syl: "ge-spielt", def: "played" },
    { w: "gemacht", syl: "ge-macht", def: "done / made" },
    { w: "gegessen", syl: "ge-ges-sen", def: "eaten" },
    { w: "getrunken", syl: "ge-trun-ken", def: "drunk (had a drink)" },
    { w: "gesehen", syl: "ge-se-hen", def: "seen" },
    { w: "gegangen", syl: "ge-gan-gen", def: "gone (on foot)" },
    { w: "gefahren", syl: "ge-fah-ren", def: "gone (by vehicle)" },
    { w: "geblieben", syl: "ge-blie-ben", def: "stayed" },
    { w: "besucht", syl: "be-sucht", def: "visited" },
    { w: "geschrieben", syl: "ge-schrie-ben", def: "written" }
  ]
});

secs.push({
  id: "k-g-future", group: GR, icon: "🔮", title: "The future and the conditional",
  notes: [
    { h: "The future: werden + infinitive",
      list: ["«ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden»",
             "The infinitive goes to the END: «Ich **werde** Medizin **studieren**.» – I will study medicine.",
             "You can also use the present tense with a future time: «Nächste Woche **fahre** ich nach Wien.»"],
      tip: "«ich will» = I want, not I will!" },
    { h: "The conditional: würde + infinitive",
      list: ["«ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden»",
             "«Ich **würde** gern in Amerika **wohnen**.» – I would like to live in America.",
             "Two very useful short forms: «Ich **hätte** gern…» (I would like to have…) and «Es **wäre** toll.» (It would be great.)",
             "«Wenn ich reich **wäre**, **würde** ich ein Haus am Meer **kaufen**.» – If I were rich, I would buy a house by the sea."] },
    { h: "Useful future time phrases",
      list: ["«morgen» (tomorrow), «nächste Woche» (next week), «nächstes Jahr» (next year), «in Zukunft» (in the future), «später» (later), «nach der Schule» (after school)"] }
  ],
  cards: [
    { q: "How do you form the future?", a: "«werden» + infinitive at the end." },
    { q: "«werden»: ich ___, du ___, er ___?", a: "«ich werde, du wirst, er wird»" },
    { q: "How do you say: I will go to university?", a: "«Ich werde auf die Uni gehen.»" },
    { q: "How do you form the conditional?", a: "«würde» + infinitive at the end." },
    { q: "How do you say: I would like to travel?", a: "«Ich würde gern reisen.»" },
    { q: "What does «Es wäre toll» mean?", a: "It would be great." },
    { q: "What does «ich will» mean?", a: "I want (not I will)." },
    { q: "What does «in Zukunft» mean?", a: "in the future" }
  ],
  quiz: [
    { q: "Which means: I will play tennis?", options: ["«Ich werde Tennis spielen.»", "«Ich will Tennis spielen.»", "«Ich würde Tennis spielen.»", "«Ich werde spielen Tennis.»"], answer: 0, explain: "«werde» + infinitive at the end." },
    { q: "«Ich würde gern nach Japan fahren.» means…", options: ["I would like to go to Japan.", "I will go to Japan.", "I went to Japan.", "I want to go to Japan."], answer: 0, explain: "«würde gern» = would like to." },
    { q: "«Er ___ Arzt werden.» (future)", options: ["«wird»", "«werdet»", "«werde»", "«würdet»"], answer: 0, explain: "er → «wird»." },
    { q: "Which is right?", options: ["«Wenn ich Zeit hätte, würde ich mehr lesen.»", "«Wenn ich Zeit hätte, ich würde mehr lesen.»", "«Wenn ich hätte Zeit, würde ich mehr lesen.»", "«Wenn ich Zeit hätte, würde ich lesen mehr.»"], answer: 0, explain: "Verb, comma, verb – and the infinitive at the end." },
    { type: "tf", q: "«Nächstes Jahr fahre ich nach Italien» talks about the future.", answer: true, explain: "Present tense + future time phrase." }
  ],
  sources: [],
  exam: [
    { q: "**Writing (40–50 words):** «Was wirst du nächstes Jahr machen? Was würdest du gern in Zukunft machen?»", marks: 10, check: true,
      points: ["Future with «werden» + infinitive", "A future time phrase", "Conditional with «würde gern»", "«Es wäre…» or «Ich hätte gern…»", "A reason with «weil»", "Infinitives at the end"],
      model: "«Nächstes Jahr werde ich in die vierte Klasse gehen und ich werde Deutsch weiterlernen. In Zukunft würde ich gern in Berlin wohnen, weil die Stadt so spannend ist. Es wäre toll, Ingenieur zu werden!»" }
  ],
  essays: [],
  practice: [
    { title: "The future (werden)", gen: () => D.future(false) },
    { title: "The conditional (würde)", gen: () => D.future(true) }
  ],
  words: [
    { w: "werden", syl: "wer-den", def: "will (future) / to become" },
    { w: "würde", syl: "wür-de", def: "would" },
    { w: "morgen", syl: "mor-gen", def: "tomorrow" },
    { w: "nächstes Jahr", syl: "näch-stes Jahr", def: "next year" },
    { w: "die Zukunft", syl: "die Zu-kunft", def: "the future" },
    { w: "später", syl: "spä-ter", def: "later" },
    { w: "studieren", syl: "stu-die-ren", def: "to study (at university)" },
    { w: "reisen", syl: "rei-sen", def: "to travel" }
  ]
});

})(window.SUBJECT.parts[0].sections);
