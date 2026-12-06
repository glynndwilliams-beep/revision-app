/* German – GCSE (Cambridge IGCSE 9–1 German 7159), part 3: grammar for top grades (from the syllabus's
   list of grammar and structures) and exam skills for each paper. */
(function (secs) {
const D = window.DX;
const GR = "Grammar for top grades", SK = "Exam skills";
const ALLW = ['g-a-time', 'g-a-food', 'g-a-health', 'g-a-travel', 'g-b-self', 'g-b-home', 'g-b-leisure', 'g-c-places', 'g-c-nature', 'g-c-tech', 'g-d-school', 'g-d-work', 'g-e-culture'];

secs.push({
  id: "g-g-cases", group: GR, icon: "🧩", title: "Cases, prepositions and adjective endings",
  notes: [
    { h: "The four cases",
      list: ["**Nominative** – the subject: «**Der Lehrer** ist nett.»",
             "**Accusative** – the direct object: «Ich kenne **den Lehrer**.»",
             "**Dative** – the indirect object (to/for someone): «Ich gebe **dem Lehrer** das Heft.»",
             "**Genitive** – of / 's: «das Auto **meines Vaters**» (my father's car). Mostly for reading; «von» + dative is fine when speaking."] },
    { h: "Prepositions",
      list: ["**+ accusative**: «durch, für, gegen, ohne, um» (through, for, against, without, around) – «für meinen Bruder»",
             "**+ dative**: «aus, außer, bei, gegenüber, mit, nach, seit, von, zu» – «mit dem Zug», «zu meiner Oma», «seit einem Jahr»",
             "**Two-way** («an, auf, hinter, in, neben, über, unter, vor, zwischen»): accusative for movement to a place, dative for position: «Ich gehe **in den** Park.» (where to?) / «Ich bin **im** (= in dem) Park.» (where?)",
             "**+ genitive** (understand): «während (during), wegen (because of), trotz (despite)» – «wegen des Wetters»"],
      tip: "Short forms: «im» = in dem, «ins» = in das, «zum» = zu dem, «zur» = zu der, «am» = an dem, «vom» = von dem." },
    { h: "Adjective endings",
      list: ["After «der/die/das» (and «dieser, jeder, welcher»): «-e» in the nominative singular (and feminine/neuter accusative), otherwise «-en»: «der alte Mann, die alte Frau, das alte Haus, den alten Mann, mit dem alten Mann»",
             "After «ein/kein/mein»: where «ein» has no ending, the adjective shows the gender – «ein alt**er** Mann», «ein alt**es** Haus»; otherwise as above: «einen alten Mann», «eine alte Frau», «mit einem alten Mann».",
             "With no article: the adjective takes the article's ending: «heiß**er** Kaffee, kalt**e** Milch, frisch**es** Brot».",
             "After «etwas, nichts, viel, wenig» + adjective as a noun: «etwas Neues» (something new), «nichts Interessantes»."] },
    { h: "Comparatives and superlatives",
      list: ["«schnell → schneller → am schnellsten»; «der schnellste Zug»",
             "Irregular: «gut → besser → am besten», «viel → mehr → am meisten», «gern → lieber → am liebsten», «groß → größer → am größten», «alt → älter», «jung → jünger»",
             "«als» = than: «Berlin ist größer als München.» «so … wie» = as … as: «Er ist so alt wie ich.»"] }
  ],
  cards: [
    { q: "Name the five accusative prepositions.", a: "«durch, für, gegen, ohne, um»" },
    { q: "Name five dative prepositions.", a: "«aus, bei, mit, nach, seit, von, zu» (also «außer, gegenüber»)" },
    { q: "Two-way prepositions: when accusative, when dative?", a: "Accusative for movement towards; dative for position." },
    { q: "«Ich gehe in ___ Stadt» vs «Ich bin in ___ Stadt»?", a: "«die» (movement) vs «der» (position)" },
    { q: "What does «wegen des Regens» mean?", a: "because of the rain (genitive)" },
    { q: "«ein ___ Hund» (klein, nominative)", a: "«kleiner»" },
    { q: "Comparative and superlative of «gut»?", a: "«besser, am besten»" },
    { q: "How do you say: something new?", a: "«etwas Neues»" },
    { q: "What are «zum» and «zur» short for?", a: "«zu dem» and «zu der»" }
  ],
  quiz: [
    { q: "«Das Geschenk ist für ___ Vater.»", options: ["«meinen»", "«meinem»", "«mein»", "«meiner»"], answer: 0, explain: "«für» + accusative; masculine → «meinen»." },
    { q: "«Ich wohne seit ___ Jahr hier.»", options: ["«einem»", "«ein»", "«einen»", "«eines»"], answer: 0, explain: "«seit» + dative; «das Jahr» → «einem»." },
    { q: "«Ich lege das Buch auf ___ Tisch.» (movement)", options: ["«den»", "«dem»", "«der»", "«des»"], answer: 0, explain: "Movement onto → accusative." },
    { q: "«Das Buch liegt auf ___ Tisch.» (position)", options: ["«dem»", "«den»", "«die»", "«das»"], answer: 0, explain: "Position → dative." },
    { q: "Which is right?", options: ["«Ich habe einen neuen Laptop.»", "«Ich habe einen neuer Laptop.»", "«Ich habe ein neuen Laptop.»", "«Ich habe einen neue Laptop.»"], answer: 0, explain: "Masculine accusative: «einen neuen»." },
    { type: "match", q: "Match the preposition to its case.", pairs: [["«ohne»", "accusative"], ["«mit»", "dative"], ["«wegen»", "genitive"], ["«in» (movement)", "accusative"]], explain: "Learn them in groups." }
  ],
  sources: [],
  exam: [
    { q: "**Translate into German:** 1. I'm going into town with my sister. 2. The cat is under the table. 3. I have a new black bike. 4. Berlin is bigger than Munich. 5. Because of the weather we stayed at home.", marks: 5, check: true,
      points: ["«Ich gehe mit meiner Schwester in die Stadt.»", "«Die Katze ist unter dem Tisch.»", "«Ich habe ein neues schwarzes Fahrrad.»", "«Berlin ist größer als München.»", "«Wegen des Wetters sind wir zu Hause geblieben.»"],
      model: "«Ich gehe mit meiner Schwester in die Stadt. Die Katze ist unter dem Tisch. Ich habe ein neues schwarzes Fahrrad. Berlin ist größer als München. Wegen des Wetters sind wir zu Hause geblieben.»" }
  ],
  essays: [],
  practice: [
    { title: "All three cases", gen: () => D.articles() },
    { title: "Adjective endings", gen: () => D.adjEnding() },
    { title: "der, die or das?", gen: () => D.gender() }
  ],
  words: [
    { w: "durch", syl: "durch", def: "through (+ acc)" },
    { w: "gegen", syl: "ge-gen", def: "against (+ acc)" },
    { w: "ohne", syl: "oh-ne", def: "without (+ acc)" },
    { w: "gegenüber", syl: "ge-gen-ü-ber", def: "opposite (+ dat)" },
    { w: "zwischen", syl: "zwi-schen", def: "between" },
    { w: "neben", syl: "ne-ben", def: "next to" },
    { w: "während", syl: "wäh-rend", def: "during (+ gen)" },
    { w: "wegen", syl: "we-gen", def: "because of (+ gen)" },
    { w: "trotz", syl: "trotz", def: "despite (+ gen)" },
    { w: "besser", syl: "bes-ser", def: "better" }
  ]
});

secs.push({
  id: "g-g-tenses", group: GR, icon: "⏳", title: "All the tenses",
  notes: [
    { h: "The full set",
      list: ["**Present**: «ich spiele» – I play / am playing",
             "**Perfect**: «ich habe gespielt / ich bin gefahren» – I played / have played (speech and letters)",
             "**Imperfect**: «ich spielte / ich fuhr / ich war / ich hatte» – I played (stories and articles)",
             "**Pluperfect**: «ich hatte gespielt / ich war gefahren» – I had played / had gone",
             "**Future**: «ich werde spielen» – I will play",
             "**Conditional**: «ich würde spielen» – I would play; «ich wäre» (I would be), «ich hätte» (I would have), «ich könnte» (I could)"],
      tip: "Writing Q3 gives 9 marks for range: try to use past, present, future and conditional in every long answer." },
    { h: "The imperfect",
      list: ["**Weak verbs**: stem + «-te»: «ich spielte, du spieltest, er spielte, wir spielten, ihr spieltet, sie spielten»",
             "**Strong verbs** change their stem and have no ending for ich/er: «fahren → ich fuhr», «gehen → ging», «kommen → kam», «sehen → sah», «essen → aß», «trinken → trank», «schreiben → schrieb», «finden → fand», «bleiben → blieb»",
             "**Must-knows**: «war» (was), «hatte» (had), «es gab» (there was), «konnte» (could), «musste» (had to), «wollte» (wanted), «durfte» (was allowed)",
             "**Mixed**: «denken → dachte», «bringen → brachte», «wissen → wusste»"] },
    { h: "The pluperfect",
      list: ["Imperfect of haben / sein + past participle: «Ich **hatte** meine Hausaufgaben schon **gemacht**.» «Wir **waren** schon **gegangen**.»",
             "Great with «nachdem» (after): «Nachdem ich gegessen hatte, bin ich ausgegangen.»"] },
    { h: "Passive and reported speech (understand them in reading)",
      list: ["Passive = «werden» + participle: «Das Haus **wird** renoviert.» (is being renovated) «Der Dom **wurde** 1880 **gebaut**.» (was built)",
             "Reported speech: «Er sagte, er **sei** müde.» (he said he was tired) «Sie meinte, sie **habe** keine Zeit.»"] }
  ],
  cards: [
    { q: "Imperfect of «ich gehe»?", a: "«ich ging»" },
    { q: "Imperfect of «ich habe»?", a: "«ich hatte»" },
    { q: "Imperfect of «es gibt»?", a: "«es gab»" },
    { q: "Imperfect of «ich kann»?", a: "«ich konnte»" },
    { q: "How do you form the pluperfect?", a: "«hatte» / «war» + past participle." },
    { q: "Translate: I had already eaten.", a: "«Ich hatte schon gegessen.»" },
    { q: "What does «Die Brücke wurde 1900 gebaut» mean?", a: "The bridge was built in 1900. (passive)" },
    { q: "Which tense is «ich wäre»?", a: "Conditional: I would be." },
    { q: "Imperfect of «denken»?", a: "«dachte» (mixed verb)" }
  ],
  quiz: [
    { q: "«Als Kind wohnte ich in Schottland.» means…", options: ["As a child I lived in Scotland.", "As a child I will live in Scotland.", "I would like to live in Scotland.", "I have always lived in Scotland."], answer: 0, explain: "«wohnte» = imperfect." },
    { q: "Which is the pluperfect?", options: ["«Ich hatte das Buch gelesen.»", "«Ich habe das Buch gelesen.»", "«Ich las das Buch.»", "«Ich werde das Buch lesen.»"], answer: 0, explain: "«hatte» + participle." },
    { q: "«Wenn ich Zeit hätte, ___ ich mehr Sport treiben.»", options: ["«würde»", "«werde»", "«wurde»", "«wird»"], answer: 0, explain: "Conditional: «würde»." },
    { q: "«Das Museum wird renoviert.» means…", options: ["The museum is being renovated.", "The museum will open.", "The museum was renovated.", "The museum is closed."], answer: 0, explain: "Present passive." },
    { type: "match", q: "Match the tense.", pairs: [["«ich fuhr»", "imperfect"], ["«ich bin gefahren»", "perfect"], ["«ich war gefahren»", "pluperfect"], ["«ich würde fahren»", "conditional"]], explain: "Recognise every tense in Reading and Listening." },
    { type: "tf", q: "«wurde» (became / was) and «würde» (would) mean the same.", answer: false, explain: "The umlaut changes everything: «würde» = would." }
  ],
  sources: [
    { title: "Die Geschichte der Berliner Mauer", origin: "Written for this app – a text in the imperfect, like Reading Group 6.",
      text: "«Nach dem Zweiten Weltkrieg wurde Deutschland geteilt. 1961 baute die Regierung der DDR eine Mauer durch Berlin. Viele Familien konnten sich nicht mehr besuchen. Wer in den Westen fliehen wollte, riskierte sein Leben. Am 9. November 1989 öffnete man endlich die Grenze. Tausende Menschen feierten auf der Mauer, und ein Jahr später war Deutschland wieder ein Land. Heute kann man noch Teile der Mauer sehen, zum Beispiel die East Side Gallery.»",
      questions: [
        { q: "When was the Wall built?", options: ["1961", "1945", "1989", "1990"], answer: 0, explain: "«1961 baute die Regierung der DDR eine Mauer»." },
        { q: "What could many families no longer do?", options: ["Visit each other", "Work", "Travel abroad by plane", "Vote"], answer: 0, explain: "«konnten sich nicht mehr besuchen»." },
        { q: "What happened on 9 November 1989?", options: ["The border was opened", "The Wall was built", "Germany was divided", "Berlin became the capital"], answer: 0, explain: "«öffnete man endlich die Grenze»." },
        { q: "«wurde… geteilt» is…", options: ["a passive: was divided", "a future: will divide", "a conditional", "present tense"], answer: 0, explain: "«wurde» + participle = passive in the past." }] }
  ],
  exam: [
    { q: "**Speaking:** answer using a different tense each time – «Was machst du normalerweise am Wochenende? Was hast du letztes Wochenende gemacht? Was wirst du nächstes Wochenende machen? Was würdest du machen, wenn du viel Geld hättest?»", marks: 15, check: true,
      points: ["Present with a frequency word", "Perfect with «haben» and «sein» verbs", "An imperfect: «es war», «es gab»", "Future with «werden»", "Conditional with «würde» + «wenn … hätte»", "A pluperfect or «nachdem» for the very top"],
      model: "«Normalerweise spiele ich am Wochenende Rugby. Letztes Wochenende bin ich aber mit meiner Familie nach London gefahren, und wir haben ein Musical gesehen. Es war fantastisch! Nachdem wir gegessen hatten, sind wir am Fluss spazieren gegangen. Nächstes Wochenende werde ich für meine Prüfungen lernen. Wenn ich viel Geld hätte, würde ich mit meinen Freunden nach Berlin fliegen.»" }
  ],
  essays: [],
  practice: [
    { title: "Imperfect", gen: () => D.imperfect() },
    { title: "Perfect", gen: () => D.perfect() },
    { title: "Future", gen: () => D.future(false) },
    { title: "Conditional", gen: () => D.future(true) }
  ],
  words: [
    { w: "war", syl: "war", def: "was" },
    { w: "hatte", syl: "hat-te", def: "had" },
    { w: "es gab", syl: "es gab", def: "there was / were" },
    { w: "ging", syl: "ging", def: "went (on foot)" },
    { w: "fuhr", syl: "fuhr", def: "went (by vehicle)" },
    { w: "konnte", syl: "konn-te", def: "could / was able to" },
    { w: "musste", syl: "muss-te", def: "had to" },
    { w: "würde", syl: "wür-de", def: "would" },
    { w: "wäre", syl: "wä-re", def: "would be" },
    { w: "hätte", syl: "hät-te", def: "would have" }
  ]
});

secs.push({
  id: "g-g-clauses", group: GR, icon: "🔗", title: "Complex sentences",
  notes: [
    { h: "Subordinating conjunctions (verb to the end)",
      list: ["«weil» (because), «dass» (that), «wenn» (if / whenever), «als» (when – one time in the past), «ob» (whether), «obwohl» (although), «damit» (so that), «bevor» (before), «nachdem» (after), «während» (while), «bis» (until), «sobald» (as soon as)",
             "«Ich weiß nicht, **ob** er **kommt**.» «**Obwohl** es **regnete**, sind wir gewandert.»",
             "With two verbs, the conjugated verb is last of all: «…, weil ich Deutsch lernen **möchte**.» «…, weil ich nach Berlin gefahren **bin**.»"] },
    { h: "Relative clauses",
      list: ["«der, die, das» (who / which / that) – same gender as the noun, case from its job in the clause; verb to the end:",
             "«Der Mann, **der** dort **steht**, ist mein Lehrer.» «Das Buch, **das** ich **lese**, ist spannend.»",
             "«Die Stadt, **in der** ich **wohne**, ist klein.» «Mein Freund, **dem** ich **helfe**, …» (dative)",
             "«was» after «alles, nichts, etwas»: «Alles, **was** ich **brauche**, …»"] },
    { h: "Infinitive constructions with zu",
      list: ["«Ich habe keine Lust, Hausaufgaben **zu machen**.» – I don't feel like doing homework.",
             "«Es ist wichtig, gesund **zu essen**.» «Ich hoffe, Arzt **zu werden**.»",
             "«**um** … **zu**» (in order to): «Ich spare, **um** ein Auto **zu kaufen**.»",
             "«**ohne** … **zu**» (without), «**statt** … **zu**» (instead of): «Er ging, ohne Tschüs zu sagen.»",
             "Separable verbs put «zu» in the middle: «auf**zu**stehen», «ein**zu**kaufen»."] },
    { h: "Showing off – phrases that earn range marks",
      list: ["«Meiner Meinung nach…» (verb next!) «Ich bin der Meinung, dass…» «Es ist mir wichtig, … zu…»",
             "«Einerseits… andererseits…» «Nicht nur…, sondern auch…» «Je mehr…, desto besser.»",
             "«Ich freue mich darauf, … zu…» (I'm looking forward to…) «Ich habe vor, … zu…» (I plan to…)"] }
  ],
  cards: [
    { q: "What does «obwohl» mean?", a: "although (verb to the end)" },
    { q: "«als» or «wenn» for one time in the past?", a: "«als»: «Als ich zehn war, …»" },
    { q: "What does «ob» mean?", a: "whether / if" },
    { q: "Relative pronoun: «das Mädchen, ___ dort sitzt»", a: "«das»" },
    { q: "How do you say: in order to learn German?", a: "«um Deutsch zu lernen»" },
    { q: "«zu» + «aufstehen»?", a: "«aufzustehen»" },
    { q: "What does «Meiner Meinung nach» do to word order?", a: "It is idea 1, so the verb comes next: «Meiner Meinung nach ist das…»" },
    { q: "What does «nicht nur…, sondern auch…» mean?", a: "not only… but also…" },
    { q: "With two verbs after «weil», which goes last?", a: "The conjugated one: «…, weil ich gehen muss»." }
  ],
  quiz: [
    { q: "Which is right?", options: ["«Obwohl ich müde war, habe ich gelernt.»", "«Obwohl ich war müde, habe ich gelernt.»", "«Obwohl ich müde war, ich habe gelernt.»", "«Obwohl war ich müde, habe ich gelernt.»"], answer: 0, explain: "Verb to the end, then verb-comma-verb." },
    { q: "«Der Film, ___ ich gesehen habe, war toll.»", options: ["«den»", "«der»", "«dem»", "«das»"], answer: 0, explain: "«der Film» is the object of «gesehen» → accusative «den»." },
    { q: "Which is right?", options: ["«Ich fahre nach Berlin, um meine Tante zu besuchen.»", "«Ich fahre nach Berlin, um zu besuchen meine Tante.»", "«Ich fahre nach Berlin, um meine Tante besuchen.»", "«Ich fahre nach Berlin, zu meine Tante besuchen.»"], answer: 0, explain: "«um … zu» + infinitive at the end." },
    { q: "Which is right?", options: ["«Ich bin froh, weil ich die Prüfung bestanden habe.»", "«Ich bin froh, weil ich habe die Prüfung bestanden.»", "«Ich bin froh, weil ich die Prüfung habe bestanden.»", "«Ich bin froh, weil habe ich die Prüfung bestanden.»"], answer: 0, explain: "The conjugated verb («habe») goes last." },
    { type: "match", q: "Match the conjunction.", pairs: [["«obwohl»", "although"], ["«damit»", "so that"], ["«nachdem»", "after"], ["«sobald»", "as soon as"]], explain: "All send the verb to the end." },
    { type: "tf", q: "«denn» sends the verb to the end, like «weil».", answer: false, explain: "«denn» is coordinating – normal word order." }
  ],
  sources: [],
  exam: [
    { q: "**Join or rewrite:** 1. Ich bleibe zu Hause. Es regnet. (**weil**) 2. Ich war jung. Ich wohnte in Wales. (**Als** …) 3. Das ist mein Freund. Er spielt Gitarre. (relative clause) 4. Ich spare Geld. Ich will ein Handy kaufen. (**um … zu**) 5. Ich weiß nicht. Kommt er? (**ob**)", marks: 5, check: true,
      points: ["«Ich bleibe zu Hause, weil es regnet.»", "«Als ich jung war, wohnte ich in Wales.»", "«Das ist mein Freund, der Gitarre spielt.»", "«Ich spare Geld, um ein Handy zu kaufen.»", "«Ich weiß nicht, ob er kommt.»"],
      model: "«Ich bleibe zu Hause, weil es regnet. Als ich jung war, wohnte ich in Wales. Das ist mein Freund, der Gitarre spielt. Ich spare Geld, um ein Handy zu kaufen. Ich weiß nicht, ob er kommt.»" }
  ],
  essays: [],
  practice: [
    { title: "weil and dass", gen: () => D.subordinate() },
    { title: "Verb second after a time phrase", gen: () => D.inversion() },
    { title: "Modal verbs", gen: () => D.modal() }
  ],
  words: [
    { w: "obwohl", syl: "ob-wohl", def: "although" },
    { w: "nachdem", syl: "nach-dem", def: "after (conjunction)" },
    { w: "bevor", syl: "be-vor", def: "before (conjunction)" },
    { w: "damit", syl: "da-mit", def: "so that" },
    { w: "sobald", syl: "so-bald", def: "as soon as" },
    { w: "während", syl: "wäh-rend", def: "while / during" },
    { w: "ob", syl: "ob", def: "whether" },
    { w: "meiner Meinung nach", syl: "mei-ner Mei-nung nach", def: "in my opinion" },
    { w: "einerseits", syl: "ei-ner-seits", def: "on the one hand" },
    { w: "andererseits", syl: "an-de-rer-seits", def: "on the other hand" }
  ]
});

/* ---------------------------------------------------------------- exam skills */
secs.push({
  id: "g-x-listen", group: SK, icon: "🎧", title: "Listening and reading skills",
  notes: [
    { h: "Before you listen or read",
      list: ["Read the questions and options first. Underline the key English words, and think what the German might be.",
             "Predict: if the question is about time, expect «Uhr», «halb», «Viertel»; about transport, expect «mit dem…»."] },
    { h: "Traps the examiners set",
      list: ["**Negatives**: «nicht», «kein», «nie», «niemand» (nobody), «nichts» (nothing), «noch nie» (never yet).",
             "**Changing your mind**: «aber», «doch», «eigentlich» (actually), «lieber» (rather), «stattdessen» (instead).",
             "**Tenses**: «früher» (before) + past vs «jetzt» (now) vs «in Zukunft».",
             "**Numbers**: «siebenundvierzig» = 47 (units first!); «halb drei» = 2:30.",
             "**All the options are mentioned** – only one answers the question."] },
    { h: "Reading tips",
      list: ["Use **cognates** (words like English): «die Musik, das Problem, interessant, modern».",
             "Beware **false friends**: «bekommen» = to get (not become); «das Gymnasium» = grammar school; «die Hose» = trousers; «also» = so; «sensibel» = sensitive; «der Rat» = advice.",
             "Break long words into parts: «Fahrradreparaturwerkstatt» = bike-repair-workshop.",
             "In the gap-fill (Group 4), check that the word fits the grammar: a verb ending that matches the subject, the right adjective ending, the right case."] },
    { h: "Practise at home",
      list: ["Use the 🎧 Practice questions in every topic – they're read by a German voice.",
             "Listen to slow German news (Deutsche Welle «Langsam gesprochene Nachrichten»), and watch a German series with German subtitles."] }
  ],
  cards: [
    { q: "What does «eigentlich» mean (a listening trap)?", a: "actually" },
    { q: "What does «noch nie» mean?", a: "never (yet)" },
    { q: "What does «bekommen» mean?", a: "to get / receive (false friend!)" },
    { q: "What does «sensibel» mean?", a: "sensitive (false friend)" },
    { q: "What number is «dreiundsechzig»?", a: "63" },
    { q: "What does «niemand» mean?", a: "nobody" },
    { q: "What does «stattdessen» mean?", a: "instead" },
    { q: "What does «also» mean in German?", a: "so / therefore (not 'also' = «auch»)" }
  ],
  quiz: [
    { q: "You hear: «Ich wollte ins Kino gehen, aber eigentlich bin ich zu Hause geblieben.» Where was the speaker?", options: ["At home", "At the cinema", "At a friend's", "In town"], answer: 0, explain: "«eigentlich… zu Hause geblieben» – the change of mind is the answer." },
    { q: "«Ich habe noch nie Sushi gegessen.» means…", options: ["I have never eaten sushi.", "I still eat sushi.", "I ate sushi yesterday.", "I don't like sushi."], answer: 0, explain: "«noch nie» = never yet." },
    { q: "«Ich habe ein Fahrrad bekommen.» means…", options: ["I got a bike.", "I became a bike.", "I want a bike.", "I lost a bike."], answer: 0, explain: "False friend: «bekommen» = to get." },
    { type: "match", q: "Match the false friend.", pairs: [["«also»", "so"], ["«die Hose»", "trousers"], ["«der Rat»", "advice"], ["«das Gift»", "poison"]], explain: "Don't trust words that look English!" },
    { type: "tf", q: "In the listening, the first thing you hear is always the answer.", answer: false, explain: "Often all options are mentioned – listen to the end." }
  ],
  sources: [],
  exam: [],
  essays: [],
  practice: [
    { title: "Listening: numbers", gen: () => D.number(999) },
    { title: "Listening: times", gen: () => D.clock() },
    { title: "Words from every topic", gen: () => D.meaning(ALLW) }
  ],
  words: [
    { w: "eigentlich", syl: "ei-gent-lich", def: "actually" },
    { w: "stattdessen", syl: "statt-des-sen", def: "instead" },
    { w: "niemand", syl: "nie-mand", def: "nobody" },
    { w: "nichts", syl: "nichts", def: "nothing" },
    { w: "noch nie", syl: "noch nie", def: "never (yet)" },
    { w: "bekommen", syl: "be-kom-men", def: "to get / receive" },
    { w: "also", syl: "al-so", def: "so / therefore" },
    { w: "früher", syl: "frü-her", def: "in the past / earlier" }
  ]
});

secs.push({
  id: "g-x-speaking", group: SK, icon: "🗣️", title: "Speaking: role play and conversation",
  notes: [
    { h: "The role play (10 marks)",
      list: ["You get a card with a situation and 10 minutes to prepare – you may write notes.",
             "Five tasks, 2 marks each: the message must be clear and suit the situation. Small errors (endings, prepositions) are allowed.",
             "If a task needs a verb, the tense must be clear. Answer exactly what is asked – no need to say more.",
             "Use **«Sie»** with shop assistants, receptionists, officials. Learn set phrases: «Ich möchte…», «Haben Sie…?», «Was kostet…?», «Wann…?», «Wo ist…?», «Kann ich…?»."] },
    { h: "The conversations (30 marks)",
      list: ["Two topics, about four minutes each. 15 marks for communication, 15 for quality of language.",
             "Top band: respond confidently, develop ideas and opinions, justify and explain.",
             "**Develop every answer**: opinion + reason + example + another tense. Aim for 3–4 sentences per question.",
             "If you don't understand: «Wie bitte?», «Können Sie das bitte wiederholen?», «Was bedeutet …?»"] },
    { h: "A recipe for a great answer",
      list: ["1. Answer: «Ich wohne in Abingdon.»", "2. Detail: «Es ist eine kleine Stadt in der Nähe von Oxford.»", "3. Opinion + reason: «Ich wohne gern hier, weil es ruhig ist.»",
             "4. Another tense: «Früher habe ich in London gewohnt, aber in Zukunft würde ich gern in Berlin wohnen.»"],
      tip: "Opinion phrases: «Ich finde, dass…», «Meiner Meinung nach…», «Ich glaube, …», «Es gefällt mir, …»" },
    { h: "Fillers to sound natural",
      list: ["«Also…» (well…), «Na ja…», «Mal sehen…» (let's see), «Gute Frage!», «Das ist schwer zu sagen.»"] }
  ],
  cards: [
    { q: "How many marks is the role play?", a: "10 (2 for each of five tasks)." },
    { q: "How are the conversations marked?", a: "15 for communication, 15 for quality of language." },
    { q: "How do you ask someone to repeat?", a: "«Können Sie das bitte wiederholen?»" },
    { q: "What makes a top-band conversation answer?", a: "Develop ideas, give and justify opinions, use a range of tenses." },
    { q: "«du» or «Sie» in a role play with a receptionist?", a: "«Sie»" },
    { q: "What does «Mal sehen» mean?", a: "Let's see." },
    { q: "Give three opinion starters.", a: "«Ich finde, dass…», «Meiner Meinung nach…», «Ich glaube, …»" }
  ],
  quiz: [
    { q: "Role play task: “Ask the price.” Which is best?", options: ["«Was kostet das, bitte?»", "«Ich habe Geld.»", "«Das ist teuer.»", "«Preis!»"], answer: 0, explain: "A clear question." },
    { q: "Which answer would score highest?", options: ["«Ich spiele gern Tennis, weil es mich fit hält. Letzte Woche habe ich ein Turnier gewonnen, und nächstes Jahr werde ich in einem Verein spielen.»", "«Tennis.»", "«Ich spiele Tennis.»", "«Ich mag Tennis und Fußball und Rugby.»"], answer: 0, explain: "Developed, justified, three tenses." },
    { type: "tf", q: "In the role play, small mistakes with endings are allowed if the meaning is clear.", answer: true, explain: "The mark scheme allows minor errors." },
    { q: "You don't understand a question. Say…", options: ["«Wie bitte? Können Sie das bitte wiederholen?»", "Nothing", "«Nein.»", "Answer in English"], answer: 0, explain: "Asking for repetition is fine." }
  ],
  sources: [],
  exam: [
    { q: "**Role play – at a hotel reception (Sie):** 1. Say you have booked a room. 2. Say for how many nights. 3. Ask what time breakfast is. 4. Ask where you can park. 5. Say what you did today (past tense).", marks: 10, check: true,
      points: ["«Ich habe ein Zimmer reserviert.»", "«Für drei Nächte.»", "«Um wie viel Uhr gibt es Frühstück?»", "«Wo kann ich parken?»", "«Heute habe ich die Stadt besichtigt.» (clear past tense)"],
      model: "«Guten Abend! Ich habe ein Doppelzimmer reserviert. Mein Name ist Smith. Für drei Nächte, bitte. Um wie viel Uhr gibt es Frühstück? Wo kann ich das Auto parken? Heute sind wir von London gekommen und wir haben den Dom besichtigt.»" },
    { q: "**Conversation – Free time:** «Was machst du in deiner Freizeit? Was hast du letztes Wochenende gemacht? Ist Sport wichtig für junge Leute? Was wirst du in den Sommerferien machen?»", marks: 15, check: true,
      points: ["Each answer 3–4 sentences", "Opinions + reasons («weil», «denn», «obwohl»)", "Past: perfect and «war/hatte»", "Future: «werden»; conditional: «würde/wäre»", "Complex structures: «um … zu», relative clause, «wenn»", "Natural fillers and confident delivery"],
      model: "«In meiner Freizeit spiele ich am liebsten Rugby, weil ich gern im Team spiele. Ich bin seit fünf Jahren in einem Verein. Letztes Wochenende hatten wir ein wichtiges Spiel, das wir leider verloren haben, aber es hat trotzdem Spaß gemacht. Meiner Meinung nach ist Sport sehr wichtig für junge Leute, nicht nur um fit zu bleiben, sondern auch um Stress abzubauen. In den Sommerferien werde ich nach Frankreich fahren, und wenn das Wetter schön ist, würde ich gern segeln lernen.»" }
  ],
  essays: [],
  practice: [
    { title: "Words from every topic", gen: () => D.meaning(ALLW) },
    { title: "Modal verbs (role play: Kann ich…?)", gen: () => D.modal() }
  ],
  words: [
    { w: "wiederholen", syl: "wie-der-ho-len", def: "to repeat" },
    { w: "die Meinung", syl: "die Mei-nung", def: "opinion" },
    { w: "glauben", syl: "glau-ben", def: "to believe / think" },
    { w: "finden", syl: "fin-den", def: "to find / think" },
    { w: "wichtig", syl: "wich-tig", def: "important" },
    { w: "zum Beispiel", syl: "zum Bei-spiel", def: "for example" },
    { w: "außerdem", syl: "au-ßer-dem", def: "also / besides" },
    { w: "deshalb", syl: "des-halb", def: "therefore (verb next)" }
  ]
});

secs.push({
  id: "g-x-writing", group: SK, icon: "✍️", title: "Writing: the three tasks",
  notes: [
    { h: "Question 1 – the form (5 marks)",
      list: ["Single words or short phrases – 1 mark each. Spelling must be recognisable.",
             "Typical fields: «Name, Alter, Wohnort, Lieblingsessen, Hobbys, Was ist dein Lieblingsfach?»",
             "Don't leave anything blank. Don't write sentences."] },
    { h: "Question 2 – 80–90 words (10 marks)",
      list: ["5 marks for completing the task (cover **every** bullet point), 5 for range and accuracy.",
             "Write about 20 words per bullet; use simple, correct German with a few connectives and opinions.",
             "Count roughly: about 8–10 lines of handwriting."] },
    { h: "Question 3 – 130–140 words (25 marks)",
      list: ["Choose the email/letter **or** the article/blog. 9 marks task completion, 9 range, 7 accuracy.",
             "**Plan** (3 minutes): one paragraph per bullet; note a tense and a 'show-off' structure for each.",
             "**Range checklist**: past (perfect + imperfect), present, future, conditional; «weil / dass / obwohl / wenn»; a relative clause; «um … zu»; a modal; comparatives; time phrase + inverted verb; opinion phrases.",
             "**Format**: email/letter – «Liebe Anna, / Lieber Tom,» … «Viele Grüße» / formal «Sehr geehrte Damen und Herren» … «Mit freundlichen Grüßen». Article/blog – a title, and «ihr» or «Sie» to address readers."] },
    { h: "Check (5 minutes)",
      list: ["Verb second? Verbs at the end after «weil» and with modals and perfect tenses?",
             "Capital letters on all nouns? Umlauts?",
             "Verb endings match the subject? «haben» or «sein» right?",
             "Genders and cases after prepositions? Adjective endings?"] }
  ],
  cards: [
    { q: "How many marks for Writing Q1, Q2 and Q3?", a: "5, 10 and 25 (total 40)." },
    { q: "How are Q3's 25 marks split?", a: "9 task completion, 9 range, 7 accuracy." },
    { q: "How do you start a formal letter?", a: "«Sehr geehrte Damen und Herren,»" },
    { q: "How do you end a formal letter?", a: "«Mit freundlichen Grüßen»" },
    { q: "How do you start an email to a boy called Tom?", a: "«Lieber Tom,»" },
    { q: "What must you do in Q2?", a: "Cover every bullet point in 80–90 words." },
    { q: "Name four tenses to use in Q3.", a: "Past (perfect/imperfect), present, future, conditional." }
  ],
  quiz: [
    { q: "Which greeting is right for a girl called Lena?", options: ["«Liebe Lena,»", "«Lieber Lena,»", "«Liebes Lena,»", "«Sehr geehrte Lena,»"], answer: 0, explain: "Feminine: «Liebe»; masculine: «Lieber»." },
    { q: "What should you do in Q1?", options: ["Write single words or short phrases", "Write full paragraphs", "Leave hard ones blank", "Write in English"], answer: 0, explain: "1 mark each – keep it short and recognisable." },
    { type: "tf", q: "Writing far more than 140 words gets extra marks.", answer: false, explain: "Stick to the guide – more words means more mistakes." },
    { q: "Which sentence shows the most range?", options: ["«Obwohl ich müde war, bin ich ins Kino gegangen, um den neuen Film zu sehen.»", "«Ich gehe ins Kino.»", "«Das Kino ist gut.»", "«Ich mag Filme und Kino.»"], answer: 0, explain: "«obwohl», perfect with «sein», «um … zu»." }
  ],
  sources: [],
  exam: [
    { q: "**Writing Q3 – choose one (130–140 words).** (a) Email to a German friend about your school and your plans for next year. (b) Blog: «Ein besonderer Tag» – a special day you remember.", marks: 25, check: true,
      points: ["Correct format (greeting and sign-off, or title and blog style)", "Every bullet or idea developed", "Past (perfect AND imperfect), present, future, conditional", "Three different subordinate clauses", "A relative clause or «um … zu»", "Opinions with justifications", "Time phrase + inverted verb", "Checked: verb positions, capitals, genders, endings"],
      model: "«(b) Ein besonderer Tag. Der beste Tag meines Lebens war der zwölfte Juni letztes Jahr, als ich mit meiner Familie nach Paris gefahren bin. Wir sind sehr früh aufgestanden, weil der Zug um sechs Uhr abfuhr. Ich war so aufgeregt, dass ich nicht schlafen konnte! In Paris haben wir den Eiffelturm besichtigt, der noch größer ist, als ich gedacht hatte. Danach haben wir in einem kleinen Restaurant gegessen, wo der Kellner nur Französisch sprach. Obwohl ich nicht alles verstanden habe, war es sehr lustig. Am Abend sind wir mit dem Schiff auf der Seine gefahren. Ich werde diesen Tag nie vergessen. Nächstes Jahr möchte ich nach Berlin fahren, um die Stadt kennenzulernen. Wenn ich genug Geld hätte, würde ich die ganze Welt bereisen!»" }
  ],
  essays: [
    { q: "Plan a Writing Q3 email: «Erzähl mir von deiner Schule und deinen Plänen für nächstes Jahr.»", badge: "Paper 4 · Question 3",
      paras: [
        { label: "Opening and school now",
          point: ["Greet your friend, then describe your school with an opinion and a reason.", "Write your address and the date in full.", "List all your subjects."],
          evidence: ["«Lieber Max, danke für deine E-Mail! Meine Schule ist ziemlich groß, und ich finde sie toll, weil die Lehrer so hilfsbereit sind.»", "«Meine Schule ist groß. Sie ist gut. Sie ist alt.»", "«Mathe, Englisch, Deutsch, Latein, Chemie, Physik, Biologie…»"],
          explain: ["A greeting shows the format; «weil» + verb at the end and an opinion score range marks.", "Short, repetitive sentences show no range.", "A list wastes words and shows no structures."] },
        { label: "Something that happened",
          point: ["Describe a recent school event in the past tenses.", "Say what you do every day.", "Describe your uniform in detail."],
          evidence: ["«Letzte Woche hatten wir einen Sporttag. Ich bin den 100-Meter-Lauf gelaufen und habe gewonnen – es war unglaublich!»", "«Ich gehe jeden Tag zur Schule.»", "«Ich trage eine Hose und ein Hemd und eine Krawatte.»"],
          explain: ["Imperfect («hatten», «war») and perfect with «sein» and «haben» show control of the past.", "Only the present tense.", "Only one tense and «und… und…»."] },
        { label: "Plans and ending",
          point: ["Give your plans for next year with the future and the conditional, then sign off.", "Say goodbye straight away.", "Ask lots of questions without answering the task."],
          evidence: ["«Nächstes Jahr werde ich Deutsch, Geschichte und Latein weitermachen. Wenn ich gute Noten bekomme, würde ich gern in Deutschland studieren. Schreib bald! Viele Grüße, Sam»", "«Tschüs!»", "«Wie geht's? Was machst du? Magst du Sport?»"],
          explain: ["Future, a «wenn» clause with the conditional, and a proper sign-off complete the task with range.", "The task isn't finished.", "Questions don't cover the bullet points."] }
      ] }
  ],
  practice: [
    { title: "Perfect tense", gen: () => D.perfect() },
    { title: "weil and dass", gen: () => D.subordinate() },
    { title: "Adjective endings", gen: () => D.adjEnding() }
  ],
  words: [
    { w: "Sehr geehrte Damen und Herren", syl: "Sehr ge-ehr-te Da-men und Her-ren", def: "Dear Sir or Madam" },
    { w: "Mit freundlichen Grüßen", syl: "Mit freund-li-chen Grü-ßen", def: "Yours faithfully / sincerely" },
    { w: "Viele Grüße", syl: "Vie-le Grü-ße", def: "Best wishes" },
    { w: "Liebe", syl: "Lie-be", def: "Dear (to a girl or woman)" },
    { w: "Lieber", syl: "Lie-ber", def: "Dear (to a boy or man)" },
    { w: "unglaublich", syl: "un-glaub-lich", def: "unbelievable" },
    { w: "aufgeregt", syl: "auf-ge-regt", def: "excited" },
    { w: "vergessen", syl: "ver-ges-sen", def: "to forget" }
  ]
});

})(window.SUBJECT.parts[1].sections);
