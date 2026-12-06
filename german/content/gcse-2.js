/* German – GCSE (Cambridge IGCSE 9–1 German 7159), part 2: topic areas C (the world around us),
   D (the world of work) and E (the international world). */
(function (secs) {
const D = window.DX;
const C = "C · The world around us", W = "D · The world of work", E = "E · The international world";

secs.push({
  id: "g-c-places", group: C, icon: "🏙️", title: "Town, shopping and services",
  notes: [
    { h: "Buildings and places",
      list: ["«das Rathaus (town hall), die Post, die Bank, die Polizeiwache (police station), das Krankenhaus, die Bibliothek (library), das Museum, das Theater, das Stadion, das Einkaufszentrum (shopping centre), der Markt, der Dom (cathedral), die Fußgängerzone (pedestrian zone)»",
             "«die Bäckerei (baker's), die Metzgerei (butcher's), die Buchhandlung (bookshop), das Kaufhaus (department store), der Supermarkt, der Kiosk»",
             "«In der Stadtmitte gibt es viele Geschäfte.» «Am Stadtrand» – on the outskirts."] },
    { h: "Opinions about your town",
      list: ["Advantages: «Es gibt viel zu tun.» «Die Verkehrsmittel sind gut.» «Es ist lebendig (lively).»",
             "Disadvantages: «Es gibt zu viel Verkehr (traffic).» «Die Luft ist verschmutzt.» «Es ist teuer.» «Es gibt nichts für junge Leute.»",
             "«Ich würde lieber auf dem Land wohnen, weil es ruhiger ist.»",
             "«Früher gab es hier ein Kino, aber jetzt gibt es einen Parkplatz.» – In the past… («früher» + imperfect)"] },
    { h: "Shopping",
      list: ["«Ich gehe gern einkaufen.» «Ich kaufe lieber online, weil es bequemer ist.»",
             "«Die Geschäfte öffnen um neun Uhr und schließen um achtzehn Uhr.» «Sonntags sind die Geschäfte in Deutschland geschlossen.»",
             "«Ich möchte diese Jacke umtauschen (exchange). Sie ist kaputt.» «Haben Sie den Kassenbon (receipt)?»",
             "«im Angebot» (on offer), «der Rabatt» (discount), «die Kasse» (till), «das Sonderangebot»"] },
    { h: "Services",
      list: ["«Ich möchte Geld wechseln / abheben (withdraw).» «Wo ist der nächste Geldautomat (cash machine)?»",
             "«Ich habe meine Tasche verloren. Sie ist blau und aus Leder.» – at the lost property office («das Fundbüro»)",
             "«Ich möchte ein Paket nach England schicken.» – at the post office"] }
  ],
  cards: [
    { q: "What is «das Rathaus»?", a: "town hall (not a rat house!)" },
    { q: "What is «die Bibliothek»?", a: "library" },
    { q: "What is «die Fußgängerzone»?", a: "pedestrian zone" },
    { q: "What is «der Verkehr»?", a: "traffic" },
    { q: "What does «umtauschen» mean?", a: "to exchange (in a shop)" },
    { q: "What is «das Fundbüro»?", a: "lost property office" },
    { q: "What is «der Geldautomat»?", a: "cash machine" },
    { q: "What does «geschlossen» mean?", a: "closed" },
    { q: "What does «im Angebot» mean?", a: "on offer" }
  ],
  quiz: [
    { q: "A sign says «Heute geschlossen». It means…", options: ["Closed today", "Open today", "Sale today", "Closing soon"], answer: 0, explain: "«schließen → geschlossen»." },
    { q: "«In meiner Stadt gibt es zu viel Verkehr.» The problem is…", options: ["too much traffic", "too many tourists", "too much rubbish", "too few shops"], answer: 0, explain: "«der Verkehr» = traffic." },
    { q: "«Ich möchte diesen Pullover umtauschen.» The customer wants to…", options: ["exchange the jumper", "buy the jumper", "try on the jumper", "wash the jumper"], answer: 0, explain: "«umtauschen» = exchange." },
    { type: "match", q: "Match the shop.", pairs: [["«die Bäckerei»", "baker's"], ["«die Metzgerei»", "butcher's"], ["«die Buchhandlung»", "bookshop"], ["«das Kaufhaus»", "department store"]], explain: "Shop names come up in Reading Group 2." },
    { type: "tf", q: "«Früher gab es hier einen Park» means there used to be a park here.", answer: true, explain: "«früher» = in the past; «es gab» = there was." }
  ],
  sources: [
    { title: "Hinweise im Einkaufszentrum", origin: "Written for this app (Paper 2, Group 2 style: signs).",
      text: "«1. Kinderspielplatz – nur für Kinder unter 10 Jahren\n2. Fundbüro: 2. Stock, neben den Toiletten\n3. Heute alle Schuhe 30 % billiger!\n4. Bitte keine Hunde im Supermarkt\n5. Geldautomat außer Betrieb»",
      questions: [
        { q: "Sign 1 means…", options: ["Play area for children under ten only", "No children under ten", "Children's clothes", "Ten-minute parking"], answer: 0, explain: "«nur für Kinder unter 10 Jahren»." },
        { q: "Where is the lost property office?", options: ["2nd floor, next to the toilets", "Ground floor", "In the supermarket", "Next to the cash machine"], answer: 0, explain: "«2. Stock, neben den Toiletten»." },
        { q: "Sign 3 tells you…", options: ["Shoes are 30% cheaper today", "Shoes cost €30", "30 pairs of shoes left", "The shoe shop opens at 3"], answer: 0, explain: "«30 % billiger»." },
        { q: "What does sign 5 mean?", options: ["The cash machine is out of order", "The cash machine is outside", "Cash only", "No cash machine"], answer: 0, explain: "«außer Betrieb» = out of order." }] }
  ],
  exam: [
    { q: "**Conversation:** «Wo wohnst du? Was gibt es in deiner Stadt? Was sind die Vor- und Nachteile? Was hast du letztes Mal in der Stadt gemacht? Wo möchtest du in Zukunft wohnen?»", marks: 15, check: true,
      points: ["Where you live and what there is («es gibt» + accusative)", "Advantages and disadvantages with reasons", "A past visit to town (perfect)", "«früher» + imperfect («es gab», «war»)", "Future or conditional: where you'd like to live", "Comparatives: «ruhiger», «größer als»", "Subordinate clauses («weil», «obwohl», «wenn»)"],
      model: "«Ich wohne in Abingdon, einer kleinen Stadt in der Nähe von Oxford. Es gibt einen Fluss, viele Geschäfte und ein Freizeitzentrum. Der Vorteil ist, dass es ruhig und sicher ist, aber es gibt nicht viel für junge Leute. Letzten Samstag bin ich mit Freunden nach Oxford gefahren, wo wir Kleidung gekauft haben. Früher gab es in Abingdon ein Kino, aber es ist leider geschlossen. In Zukunft würde ich lieber in einer Großstadt wie Berlin wohnen, weil dort immer etwas los ist.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-c-places', 'k-home']) },
    { title: "Listening: prices and numbers", gen: () => D.number(999) }
  ],
  words: [
    { w: "das Rathaus", syl: "das Rat-haus", def: "town hall" },
    { w: "die Bibliothek", syl: "die Bi-bli-o-thek", def: "library" },
    { w: "das Einkaufszentrum", syl: "das Ein-kaufs-zen-trum", def: "shopping centre" },
    { w: "die Fußgängerzone", syl: "die Fuß-gän-ger-zo-ne", def: "pedestrian zone", tip: "**Fuß** (foot) + **Gänger** (goer) + **Zone**." },
    { w: "der Verkehr", syl: "der Ver-kehr", def: "traffic" },
    { w: "geschlossen", syl: "ge-schlos-sen", def: "closed" },
    { w: "geöffnet", syl: "ge-öff-net", def: "open" },
    { w: "umtauschen", syl: "um-tau-schen", def: "to exchange" },
    { w: "billig", syl: "bil-lig", def: "cheap" },
    { w: "teuer", syl: "teu-er", def: "expensive", tip: "**eu** = oy: “toy-er”." },
    { w: "das Fundbüro", syl: "das Fund-bü-ro", def: "lost property office" },
    { w: "die Kasse", syl: "die Kas-se", def: "till / checkout" }
  ]
});

secs.push({
  id: "g-c-nature", group: C, icon: "🌍", title: "Weather, nature and the environment",
  notes: [
    { h: "Weather",
      list: ["«Es ist sonnig / windig / wolkig (cloudy) / neblig (foggy) / heiß / kalt / warm.»",
             "«Es regnet. Es schneit. Es donnert und blitzt (thunder and lightning).» «Es friert.» (freezing)",
             "«die Temperatur liegt bei zwanzig Grad» – around 20 degrees; «minus fünf Grad»",
             "Forecasts use the future: «Morgen wird es im Norden regnen.»"] },
    { h: "Nature and animals",
      list: ["«der Wald (forest), der Fluss (river), der See (lake), das Meer / die See (sea), der Berg, die Insel (island), die Wüste (desert), das Feld, die Landschaft (landscape)»",
             "«das Tier, der Vogel (bird), der Fisch, die Kuh, das Schaf, das Schwein, die Biene (bee), der Bär»"],
      tip: "«der See» = lake but «die See» = sea!" },
    { h: "Environmental problems",
      list: ["«der Klimawandel» (climate change), «die globale Erwärmung», «die Luftverschmutzung» (air pollution), «der Müll» (rubbish), «das Plastik», «das Aussterben von Tierarten» (extinction of species)",
             "«Die Wälder werden abgeholzt.» – The forests are being cut down. (passive: understand it)",
             "«Das größte Problem ist…, weil…»"] },
    { h: "What we can do",
      list: ["«Man sollte / man könnte / wir müssen…» + infinitive at the end",
             "«…Müll trennen (separate) und recyceln», «…Energie sparen», «…das Licht ausmachen», «…mit dem Rad fahren statt mit dem Auto», «…weniger Fleisch essen», «…Plastiktüten vermeiden (avoid)»",
             "«Zu Hause trennen wir den Müll, und ich dusche statt zu baden.»",
             "«Wenn jeder etwas tun würde, könnten wir die Umwelt retten (save).»"] }
  ],
  cards: [
    { q: "What does «Es ist wolkig» mean?", a: "It is cloudy." },
    { q: "What is «der Klimawandel»?", a: "climate change" },
    { q: "«der See» vs «die See»?", a: "«der See» = lake, «die See» = sea" },
    { q: "What does «Müll trennen» mean?", a: "to separate / sort rubbish" },
    { q: "What does «Energie sparen» mean?", a: "to save energy" },
    { q: "What is «die Luftverschmutzung»?", a: "air pollution" },
    { q: "What is «der Wald»?", a: "forest" },
    { q: "How do you say: One should use less plastic?", a: "«Man sollte weniger Plastik benutzen.»" },
    { q: "What does «vermeiden» mean?", a: "to avoid" }
  ],
  quiz: [
    { q: "«Morgen wird es im Süden schneien.» The forecast says…", options: ["It will snow in the south tomorrow.", "It snowed in the south yesterday.", "It is snowing in the north.", "It will rain in the south."], answer: 0, explain: "«wird… schneien» = will snow." },
    { q: "«Die Wälder werden abgeholzt.» means…", options: ["The forests are being cut down.", "The forests will grow.", "The forests are on fire.", "We plant forests."], answer: 0, explain: "Passive: «werden» + participle." },
    { q: "Which is right?", options: ["«Wir sollten mehr recyceln.»", "«Wir sollten recyceln mehr.»", "«Wir sollten mehr recycelt.»", "«Wir sollen mehr recyceln wir.»"], answer: 0, explain: "Modal + infinitive at the end." },
    { type: "match", q: "Match the weather.", pairs: [["«neblig»", "foggy"], ["«es friert»", "it's freezing"], ["«es blitzt»", "there's lightning"], ["«windig»", "windy"]], explain: "Weather often comes up in Listening Q1–8." },
    { type: "tf", q: "«Ich dusche statt zu baden» means I shower instead of having a bath.", answer: true, explain: "«statt… zu» = instead of." }
  ],
  sources: [
    { title: "Eine Schule ohne Plastik", origin: "Written for this app (Paper 2, Group 6 style).",
      text: "«Am Goethe-Gymnasium in Freiburg gibt es seit letztem Jahr kein Plastik mehr in der Kantine. Die Idee kam von den Schülern selbst. „Wir haben gesehen, wie viel Müll wir jeden Tag produzieren“, erklärt die sechzehnjährige Mara. Jetzt bringen alle ihre eigenen Flaschen und Brotdosen mit. Außerdem fahren 80 Prozent der Schüler mit dem Rad zur Schule. Nicht alle sind begeistert: Einige Lehrer finden, dass die Regeln zu streng sind. Trotzdem hat die Schule im Mai einen Umweltpreis gewonnen.»",
      questions: [
        { q: "Whose idea was the plastic-free canteen?", options: ["The pupils'", "The head teacher's", "The town's", "The parents'"], answer: 0, explain: "«Die Idee kam von den Schülern selbst»." },
        { q: "What do pupils bring now?", options: ["Their own bottles and lunch boxes", "Plastic bags", "Money for lunch", "Nothing"], answer: 0, explain: "«ihre eigenen Flaschen und Brotdosen»." },
        { q: "What do some teachers think?", options: ["The rules are too strict", "It's a great idea", "It's too expensive", "Pupils should drive"], answer: 0, explain: "«dass die Regeln zu streng sind»." },
        { q: "What happened in May?", options: ["The school won an environmental prize", "The canteen closed", "Plastic was banned in Freiburg", "Mara left the school"], answer: 0, explain: "«einen Umweltpreis gewonnen»." }] }
  ],
  exam: [
    { q: "**Writing Q3 – article (130–140 words):** «Die Umwelt – was kann man tun?» Write about the biggest environmental problems, what you do now, what you did recently, and what everyone should do in future.", marks: 25, check: true,
      points: ["A title and article style", "The biggest problems with reasons", "What you and your family do (present)", "Something you did recently (perfect)", "What people should do: «man sollte / könnte», «wir müssen»", "Future or conditional: «Wenn jeder…, würden wir…»", "Range: «um … zu», «statt … zu», «dass», «obwohl»", "Accuracy: verb positions, genders, endings"],
      model: "«Unsere Erde in Gefahr! Meiner Meinung nach ist der Klimawandel das größte Problem unserer Zeit, weil das Eis an den Polen schmilzt und viele Tierarten aussterben. Außerdem gibt es zu viel Plastik im Meer. Zu Hause trennen wir immer den Müll, und ich fahre mit dem Rad zur Schule, statt mit dem Auto zu fahren. Letzten Monat habe ich mit meiner Klasse am Fluss Müll gesammelt – wir haben zwanzig Säcke gefüllt! Ich denke, dass jeder etwas tun kann. Man sollte weniger fliegen und mehr Gemüse essen, um Energie zu sparen. Wenn alle Menschen ein bisschen umweltfreundlicher leben würden, könnten wir die Zukunft unseres Planeten retten.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-c-nature']) },
    { title: "Modal verbs (man sollte…)", gen: () => D.modal() }
  ],
  words: [
    { w: "die Umwelt", syl: "die Um-welt", def: "environment", tip: "**um** (around) + **Welt** (world)." },
    { w: "der Klimawandel", syl: "der Kli-ma-wan-del", def: "climate change" },
    { w: "die Verschmutzung", syl: "die Ver-schmut-zung", def: "pollution", tip: "**Schmutz** = dirt." },
    { w: "der Müll", syl: "der Müll", def: "rubbish" },
    { w: "recyceln", syl: "re-cy-celn", def: "to recycle" },
    { w: "sparen", syl: "spa-ren", def: "to save" },
    { w: "schützen", syl: "schüt-zen", def: "to protect" },
    { w: "das Wetter", syl: "das Wet-ter", def: "weather" },
    { w: "wolkig", syl: "wol-kig", def: "cloudy" },
    { w: "der Wald", syl: "der Wald", def: "forest" },
    { w: "die Insel", syl: "die In-sel", def: "island" },
    { w: "die Landschaft", syl: "die Land-schaft", def: "landscape / countryside" }
  ]
});

secs.push({
  id: "g-c-tech", group: C, icon: "📱", title: "Communication and technology",
  notes: [
    { h: "Using technology",
      list: ["«das Handy (mobile), der Computer, das Tablet, der Laptop, das Internet, die App, die Webseite, das soziale Netzwerk, die Nachricht (message), das Passwort, herunterladen (download), hochladen (upload), surfen, chatten, posten»",
             "«Ich benutze mein Handy, um mit Freunden zu chatten.» («um … zu» + infinitive = in order to)",
             "«Ich verbringe ungefähr drei Stunden pro Tag online.» – I spend about three hours a day online."] },
    { h: "Advantages and disadvantages",
      list: ["Plus: «Man kann in Kontakt bleiben.» «Es ist praktisch für die Hausaufgaben.» «Man kann Informationen schnell finden.»",
             "Minus: «Man kann süchtig werden (addicted).» «Cybermobbing ist ein großes Problem.» «Man bewegt sich zu wenig.» «Die Privatsphäre (privacy) ist in Gefahr.»",
             "«Einerseits… andererseits…» – on the one hand… on the other hand…",
             "«Ich bin der Meinung, dass soziale Netzwerke mehr Nachteile als Vorteile haben.»"] },
    { h: "Documents and texts",
      list: ["«der Brief (letter), die E-Mail, die Postkarte, das Formular (form), der Ausweis (ID card), der Pass, die Zeitung (newspaper), die Zeitschrift (magazine), der Artikel»",
             "Filling in a form (Writing Q1): «Name, Vorname (first name), Geburtsdatum, Adresse, Telefonnummer, Staatsangehörigkeit (nationality), Hobbys, Unterschrift (signature)»"] },
    { h: "In the past and future",
      list: ["«Als ich jünger war, hatte ich kein Handy.» («als» = when, in the past; verb to the end)",
             "«In Zukunft werden Roboter viele Jobs machen.»",
             "«Ohne mein Handy könnte ich nicht leben!» – I couldn't live without my phone."] }
  ],
  cards: [
    { q: "What does «herunterladen» mean?", a: "to download" },
    { q: "What does «süchtig» mean?", a: "addicted" },
    { q: "What is «die Privatsphäre»?", a: "privacy" },
    { q: "How do you say: in order to chat?", a: "«um zu chatten»" },
    { q: "What does «einerseits… andererseits» mean?", a: "on the one hand… on the other hand" },
    { q: "What is «die Unterschrift»?", a: "signature" },
    { q: "What is «die Zeitschrift»?", a: "magazine («die Zeitung» = newspaper)" },
    { q: "What does «Als ich jünger war» mean?", a: "When I was younger" },
    { q: "What is «die Nachricht»?", a: "message (also: news)" }
  ],
  quiz: [
    { q: "«Ich benutze das Internet, um Musik herunterzuladen.» Why?", options: ["To download music", "To upload photos", "To chat with friends", "To do homework"], answer: 0, explain: "«herunterladen» = download; separable verbs put zu in the middle." },
    { q: "«Cybermobbing ist ein großes Problem.» means…", options: ["Cyberbullying is a big problem.", "Cyber security is important.", "The internet is slow.", "Phones are expensive."], answer: 0, explain: "«Mobbing» = bullying." },
    { q: "Which is right?", options: ["«Als ich zehn war, hatte ich kein Handy.»", "«Wenn ich zehn war, hatte ich kein Handy.»", "«Als ich war zehn, hatte ich kein Handy.»", "«Als ich zehn war, ich hatte kein Handy.»"], answer: 0, explain: "«als» for one time in the past; verb to the end; then verb-comma-verb." },
    { type: "match", q: "Match the form field.", pairs: [["«Vorname»", "first name"], ["«Geburtsdatum»", "date of birth"], ["«Staatsangehörigkeit»", "nationality"], ["«Unterschrift»", "signature"]], explain: "Writing Q1 is a form like this." },
    { type: "tf", q: "«die Zeitung» means magazine.", answer: false, explain: "«die Zeitung» = newspaper; magazine = «die Zeitschrift»." }
  ],
  sources: [
    { title: "Handyfreie Woche", origin: "Written for this app (Paper 2, Group 4 style – think about which word fits).",
      text: "«Unsere Klasse hat eine Woche ohne Handy gemacht. Am Anfang war es sehr schwer, weil ich mein Handy normalerweise jeden Tag fünf Stunden benutze. Ich wusste nicht, was ich nach der Schule machen sollte! Aber nach zwei Tagen habe ich angefangen, wieder Bücher zu lesen, und ich habe mit meinem Bruder Schach gespielt. Ich habe auch besser geschlafen. Jetzt lasse ich mein Handy abends in der Küche. Ich werde es nie wieder mit ins Bett nehmen!»",
      questions: [
        { q: "How did the first days feel?", options: ["Very hard", "Easy", "Boring but fine", "Relaxing"], answer: 0, explain: "«Am Anfang war es sehr schwer»." },
        { q: "How long does the writer normally use the phone?", options: ["Five hours a day", "Five hours a week", "Two hours a day", "All night"], answer: 0, explain: "«jeden Tag fünf Stunden»." },
        { q: "What did the writer start doing?", options: ["Reading books and playing chess", "Watching TV", "Doing sport", "Sleeping in the afternoon"], answer: 0, explain: "«Bücher zu lesen… Schach gespielt»." },
        { q: "What has changed now?", options: ["The phone stays in the kitchen in the evening", "No phone at all", "A new phone", "Phone only at weekends"], answer: 0, explain: "«Jetzt lasse ich mein Handy abends in der Küche»." }] }
  ],
  exam: [
    { q: "**Writing Q1 – form:** fill in a form for a German summer camp: Vorname, Alter, Staatsangehörigkeit, two hobbies, what you would like to learn.", marks: 5, check: true,
      points: ["Single words or short phrases are fine", "«Vorname: Sam»", "«Alter: 15 Jahre»", "«Staatsangehörigkeit: britisch»", "«Hobbys: Schwimmen, Gitarre»", "«Ich möchte… lernen: Segeln»"],
      model: "«Vorname: Sam · Alter: fünfzehn · Staatsangehörigkeit: britisch · Hobbys: Fußball, Lesen · Ich möchte lernen: Klettern»" },
    { q: "**Conversation:** «Wie benutzt du das Internet? Was sind die Vor- und Nachteile von sozialen Netzwerken? Wie war es, als du jünger warst? Könntest du ohne Handy leben?»", marks: 15, check: true,
      points: ["How you use technology with «um … zu»", "Advantages AND disadvantages: «einerseits… andererseits»", "«Als ich jünger war…» + imperfect", "An opinion with «dass» and «weil»", "Conditional: «Ich könnte (nicht)…»", "Specific examples and developed answers"],
      model: "«Ich benutze das Internet jeden Tag, um mit Freunden zu chatten und für die Schule zu recherchieren. Einerseits sind soziale Netzwerke praktisch, weil man in Kontakt bleiben kann, andererseits kann man süchtig werden. Ich finde, dass Cybermobbing ein großes Problem ist. Als ich jünger war, hatte ich kein Handy und ich habe viel mehr draußen gespielt. Ohne Handy könnte ich leben, aber es wäre schwierig!»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-c-tech']) },
    { title: "Imperfect (war, hatte…)", gen: () => D.imperfect() }
  ],
  words: [
    { w: "das Handy", syl: "das Han-dy", def: "mobile phone" },
    { w: "herunterladen", syl: "her-un-ter-la-den", def: "to download" },
    { w: "die Nachricht", syl: "die Nach-richt", def: "message / news" },
    { w: "benutzen", syl: "be-nut-zen", def: "to use" },
    { w: "süchtig", syl: "süch-tig", def: "addicted" },
    { w: "der Vorteil", syl: "der Vor-teil", def: "advantage" },
    { w: "der Nachteil", syl: "der Nach-teil", def: "disadvantage" },
    { w: "gefährlich", syl: "ge-fähr-lich", def: "dangerous" },
    { w: "das Formular", syl: "das For-mu-lar", def: "form" },
    { w: "die Unterschrift", syl: "die Un-ter-schrift", def: "signature" },
    { w: "die Zeitung", syl: "die Zei-tung", def: "newspaper" },
    { w: "die Privatsphäre", syl: "die Pri-vat-sphä-re", def: "privacy" }
  ]
});

/* ---------------------------------------------------------------- D */
secs.push({
  id: "g-d-school", group: W, icon: "🎓", title: "Education",
  notes: [
    { h: "School in Germany",
      list: ["«die Grundschule» (primary, age 6–10), then «das Gymnasium» (academic, to the Abitur at 18), «die Realschule», «die Gesamtschule» (comprehensive)",
             "«das Abitur» = A levels; «die Note» = mark (1 is best, 6 is worst); «sitzen bleiben» = repeat a year",
             "School often finishes at lunchtime; there are «AGs» (clubs) in the afternoon."] },
    { h: "My school",
      list: ["«Meine Schule ist eine Privatschule für Jungen mit etwa tausend Schülern.»",
             "«Es gibt moderne Labore, eine Sporthalle, ein Schwimmbad und eine große Bibliothek.»",
             "«Die Schulordnung (school rules): Man darf keine Handys im Unterricht benutzen. Man muss eine Uniform tragen.»",
             "«Ich finde die Regeln fair / unfair, weil…»"] },
    { h: "The classroom and learning",
      list: ["«die Tafel (board), das Heft (exercise book), der Kuli (pen), der Bleistift, das Lineal (ruler), der Taschenrechner (calculator), das Wörterbuch»",
             "«Ich habe eine gute Note in Mathe bekommen.» «Ich muss für die Prüfung lernen.» «Ich habe Druck (pressure).»",
             "«Wir haben einen Austausch mit einer Schule in Bielefeld gemacht.» – an exchange"] },
    { h: "Future plans",
      list: ["«Nach der Prüfung werde ich in die Oberstufe (sixth form) gehen.»",
             "«Ich möchte Geschichte, Latein und Deutsch für das Abitur / die A-Levels wählen.»",
             "«Ich hoffe, auf die Uni zu gehen, um Medizin zu studieren.» («hoffen, … zu» + infinitive)"] }
  ],
  cards: [
    { q: "What is «das Gymnasium»?", a: "an academic secondary school (not a gym!)" },
    { q: "What is «das Abitur»?", a: "the German equivalent of A levels" },
    { q: "Which is the best German mark?", a: "1 (sehr gut); 6 is the worst." },
    { q: "What does «sitzen bleiben» mean?", a: "to repeat a school year" },
    { q: "What is «die Schulordnung»?", a: "the school rules" },
    { q: "What is «der Taschenrechner»?", a: "calculator" },
    { q: "What is «der Austausch»?", a: "exchange" },
    { q: "How do you say: You mustn't use phones?", a: "«Man darf keine Handys benutzen.»" },
    { q: "What does «Druck» mean (at school)?", a: "pressure" }
  ],
  quiz: [
    { q: "«Ich habe eine Eins in Mathe bekommen.» How did they do?", options: ["Very well – the top mark", "Badly – the lowest mark", "Average", "They failed"], answer: 0, explain: "In Germany 1 is the best mark." },
    { q: "«Man darf im Unterricht nicht essen.» means…", options: ["You're not allowed to eat in lessons.", "You must eat in lessons.", "You can eat in lessons.", "Lessons are about food."], answer: 0, explain: "«dürfen nicht» = not allowed." },
    { q: "Which is right?", options: ["«Ich hoffe, Medizin zu studieren.»", "«Ich hoffe, zu Medizin studieren.»", "«Ich hoffe Medizin studieren zu.»", "«Ich hoffe, Medizin studiere.»"], answer: 0, explain: "«zu» + infinitive at the end." },
    { type: "match", q: "Match the classroom item.", pairs: [["«das Lineal»", "ruler"], ["«der Bleistift»", "pencil"], ["«die Tafel»", "board"], ["«das Heft»", "exercise book"]], explain: "Learning tools are on the syllabus list." },
    { type: "tf", q: "«die Grundschule» is primary school.", answer: true, explain: "«Grund» = foundation." }
  ],
  sources: [
    { title: "Austausch mit Bielefeld", origin: "Written for this app (Paper 2, Group 3 style).",
      text: "«Liebe Frau Schmidt, vielen Dank für die tolle Woche in Bielefeld! Ich war überrascht, dass die Schule schon um sieben Uhr fünfundvierzig beginnt, aber dafür war sie um eins aus. Am besten fand ich, dass niemand eine Uniform trägt. Die Schüler duzen sich alle, aber die Lehrer siezt man natürlich. Im Physikunterricht habe ich nicht viel verstanden, aber in Englisch war ich der Star! Nächstes Jahr kommt mein Austauschpartner Lukas nach Abingdon. Ich freue mich schon darauf. Viele Grüße, Sam»",
      questions: [
        { q: "What surprised Sam?", options: ["School started at 7:45", "School started at 9", "There were no lessons", "The school was very big"], answer: 0, explain: "«schon um sieben Uhr fünfundvierzig»." },
        { q: "What did Sam like best?", options: ["Nobody wears a uniform", "Finishing at one", "Physics lessons", "The teachers"], answer: 0, explain: "«Am besten fand ich, dass niemand eine Uniform trägt»." },
        { q: "How do pupils address teachers?", options: ["With «Sie»", "With «du»", "By first name", "They don't speak to them"], answer: 0, explain: "«die Lehrer siezt man»." },
        { q: "What will happen next year?", options: ["Lukas will visit Abingdon", "Sam will go back", "Frau Schmidt will visit", "Lukas will move school"], answer: 0, explain: "«Nächstes Jahr kommt… Lukas nach Abingdon»." }] }
  ],
  exam: [
    { q: "**Conversation:** «Beschreib deine Schule. Was hältst du von der Schulordnung? Was war dein bester Tag in der Schule? Was wirst du nach den Prüfungen machen?»", marks: 15, check: true,
      points: ["School description: type, size, facilities", "Rules with modal verbs + opinion", "A good day in the past (perfect + imperfect)", "Future plans with «werden» and «möchte»", "«um … zu» or «hoffen … zu»", "Comparisons with German schools"],
      model: "«Ich gehe auf eine Privatschule für Jungen in Abingdon. Es gibt ungefähr tausend Schüler und wir haben tolle Sportanlagen. Wir müssen eine Uniform tragen, und man darf das Handy im Unterricht nicht benutzen. Ich finde diese Regel fair, weil man sich besser konzentrieren kann. Mein bester Tag war der Sporttag letztes Jahr, als unsere Mannschaft gewonnen hat. Nach den Prüfungen werde ich in die Oberstufe gehen, und ich hoffe, Deutsch weiterzulernen.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-d-school', 'k-school']) },
    { title: "Modal verbs (rules)", gen: () => D.modal() }
  ],
  words: [
    { w: "das Gymnasium", syl: "das Gym-na-si-um", def: "academic secondary school" },
    { w: "die Note", syl: "die No-te", def: "mark / grade" },
    { w: "der Unterricht", syl: "der Un-ter-richt", def: "lessons / teaching" },
    { w: "die Schulordnung", syl: "die Schul-ord-nung", def: "school rules" },
    { w: "das Lineal", syl: "das Li-ne-al", def: "ruler" },
    { w: "der Taschenrechner", syl: "der Ta-schen-rech-ner", def: "calculator", tip: "'pocket counter'." },
    { w: "das Wörterbuch", syl: "das Wör-ter-buch", def: "dictionary", tip: "**Wörter** (words) + **Buch** (book)." },
    { w: "der Austausch", syl: "der Aus-tausch", def: "exchange" },
    { w: "die Oberstufe", syl: "die O-ber-stu-fe", def: "sixth form" },
    { w: "studieren", syl: "stu-die-ren", def: "to study (at university)" },
    { w: "der Druck", syl: "der Druck", def: "pressure" },
    { w: "erklären", syl: "er-klä-ren", def: "to explain" }
  ]
});

secs.push({
  id: "g-d-work", group: W, icon: "💼", title: "Work, jobs and careers",
  notes: [
    { h: "Jobs (and the -in ending)",
      list: ["«der Arzt / die Ärztin (doctor), der Lehrer / die Lehrerin, der Krankenpfleger / die Krankenschwester (nurse), der Ingenieur / die Ingenieurin, der Polizist / die Polizistin, der Koch / die Köchin, der Verkäufer / die Verkäuferin (shop assistant), der Rechtsanwalt / die Rechtsanwältin (lawyer), der Tierarzt (vet), der Mechaniker, der Bauarbeiter (builder)»",
             "No «ein» before a job: «Mein Vater ist Ingenieur.» – My dad is an engineer."] },
    { h: "Work experience and part-time jobs",
      list: ["«Ich habe einen Nebenjob: Ich trage Zeitungen aus / ich babysitte / ich arbeite in einem Café.»",
             "«Ich verdiene acht Pfund pro Stunde.» – I earn £8 an hour.",
             "«Ich habe mein Arbeitspraktikum (work experience) in einem Krankenhaus gemacht. Ich musste… / Ich durfte…»",
             "«Die Arbeit war anstrengend (tiring), aber die Kollegen waren sehr hilfsbereit.»"] },
    { h: "The workplace",
      list: ["«das Büro (office), die Fabrik (factory), das Geschäft, das Labor, im Freien (outdoors)»",
             "«der Chef / die Chefin (boss), die Kollegen (colleagues), der Lohn / das Gehalt (wage / salary), die Bewerbung (application), das Vorstellungsgespräch (interview), der Lebenslauf (CV)»"] },
    { h: "Ambitions",
      list: ["«Ich möchte Tierarzt werden, weil ich Tiere liebe.» («werden» = to become)",
             "«Es ist mir wichtig, einen gut bezahlten Job zu haben / anderen Menschen zu helfen / im Ausland zu arbeiten.»",
             "«Wenn ich älter bin, werde ich ein Jahr Pause machen und reisen.»",
             "«Ich würde nie in einem Büro arbeiten wollen, weil es zu langweilig wäre.»"] }
  ],
  cards: [
    { q: "How do you say: My mother is a doctor?", a: "«Meine Mutter ist Ärztin.» (no «eine»)" },
    { q: "What is «der Nebenjob»?", a: "part-time job" },
    { q: "What is «das Arbeitspraktikum»?", a: "work experience" },
    { q: "What does «verdienen» mean?", a: "to earn" },
    { q: "What does «anstrengend» mean?", a: "tiring / strenuous" },
    { q: "What is «der Lebenslauf»?", a: "CV" },
    { q: "How do you say: I'd like to become a lawyer?", a: "«Ich möchte Rechtsanwalt / Rechtsanwältin werden.»" },
    { q: "What does «im Ausland» mean?", a: "abroad" },
    { q: "What is «die Bewerbung»?", a: "job application" }
  ],
  quiz: [
    { q: "«Ich trage jeden Morgen Zeitungen aus.» The job is…", options: ["delivering newspapers", "selling newspapers", "writing articles", "reading the news"], answer: 0, explain: "«austragen» = deliver." },
    { q: "«Die Arbeit war anstrengend, aber gut bezahlt.» The work was…", options: ["tiring but well paid", "boring and badly paid", "easy and well paid", "fun but unpaid"], answer: 0, explain: "«anstrengend» = tiring; «gut bezahlt» = well paid." },
    { q: "Which is right?", options: ["«Mein Onkel ist Koch.»", "«Mein Onkel ist ein Koch.»", "«Mein Onkel ist eine Köchin.»", "«Mein Onkel ist einen Koch.»"], answer: 0, explain: "No article before a job." },
    { type: "match", q: "Match the job.", pairs: [["«der Tierarzt»", "vet"], ["«die Verkäuferin»", "shop assistant (f)"], ["«der Bauarbeiter»", "builder"], ["«die Rechtsanwältin»", "lawyer (f)"]], explain: "-in = female job title." },
    { type: "tf", q: "«Ich will Arzt werden» means I want to become a doctor.", answer: true, explain: "«werden» = to become." }
  ],
  sources: [
    { title: "Mein Arbeitspraktikum", origin: "Written for this app.",
      text: "«Im Juni habe ich zwei Wochen lang mein Arbeitspraktikum in einer Tierarztpraxis gemacht. Ich musste jeden Tag um halb acht da sein. Am ersten Tag habe ich nur Kaffee gekocht und den Boden geputzt – das war langweilig! Aber danach durfte ich der Tierärztin helfen, Hunde und Katzen zu untersuchen. Einmal habe ich sogar bei einer Operation zugesehen. Die Arbeit war anstrengend, und ich habe kein Geld verdient, aber jetzt weiß ich, dass ich Tierärztin werden möchte.»",
      questions: [
        { q: "Where did the writer do work experience?", options: ["At a vet's practice", "In a hospital", "In a café", "At a zoo"], answer: 0, explain: "«in einer Tierarztpraxis»." },
        { q: "What happened on the first day?", options: ["Made coffee and cleaned the floor", "Watched an operation", "Examined dogs", "Nothing"], answer: 0, explain: "«nur Kaffee gekocht und den Boden geputzt»." },
        { q: "What was she allowed to do later?", options: ["Help examine dogs and cats", "Do an operation", "Answer the phone", "Go home early"], answer: 0, explain: "«durfte ich der Tierärztin helfen»." },
        { q: "What does she know now?", options: ["She wants to become a vet", "She never wants to be a vet", "She wants to earn money", "She wants to be a doctor"], answer: 0, explain: "«dass ich Tierärztin werden möchte»." }] }
  ],
  exam: [
    { q: "**Writing Q3 – email (130–140 words):** Write to a German company about a summer job: introduce yourself, describe any work experience, explain why you'd be good for the job, and ask a question.", marks: 25, check: true,
      points: ["Formal: «Sehr geehrte Damen und Herren», «Mit freundlichen Grüßen», «Sie»", "Introduce yourself (age, school, languages)", "Past work experience (perfect + «musste/durfte»)", "Your qualities: «zuverlässig», «fleißig», «hilfsbereit»", "Why you want the job: «weil», «um … zu»", "Future/conditional: «Ich würde gern…», «Ich könnte…»", "A polite question: «Könnten Sie mir sagen, …?»"],
      model: "«Sehr geehrte Damen und Herren, ich habe Ihre Anzeige im Internet gesehen und möchte mich um den Sommerjob in Ihrem Hotel bewerben. Ich bin fünfzehn Jahre alt und gehe auf eine Schule in England, wo ich seit vier Jahren Deutsch lerne. Letztes Jahr habe ich mein Arbeitspraktikum in einem Café gemacht. Ich musste Kunden bedienen und abspülen, und ich durfte auch an der Kasse arbeiten. Ich bin zuverlässig, freundlich und arbeite gern im Team. Ich möchte in Deutschland arbeiten, um mein Deutsch zu verbessern und neue Leute kennenzulernen. Ich könnte im Juli und August arbeiten. Könnten Sie mir bitte sagen, wie viele Stunden pro Tag man arbeiten muss? Mit freundlichen Grüßen, Sam Smith»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-d-work']) },
    { title: "Future and conditional", gen: () => D.future(Math.random() < .5) }
  ],
  words: [
    { w: "der Beruf", syl: "der Be-ruf", def: "job / profession" },
    { w: "die Ärztin", syl: "die Ärz-tin", def: "doctor (female)" },
    { w: "der Ingenieur", syl: "der In-ge-ni-eur", def: "engineer", tip: "French spelling: **-ieur**." },
    { w: "der Nebenjob", syl: "der Ne-ben-job", def: "part-time job" },
    { w: "verdienen", syl: "ver-die-nen", def: "to earn" },
    { w: "das Arbeitspraktikum", syl: "das Ar-beits-prak-ti-kum", def: "work experience" },
    { w: "anstrengend", syl: "an-stren-gend", def: "tiring" },
    { w: "der Kollege", syl: "der Kol-le-ge", def: "colleague" },
    { w: "die Bewerbung", syl: "die Be-wer-bung", def: "application" },
    { w: "der Lebenslauf", syl: "der Le-bens-lauf", def: "CV", tip: "'life's course'." },
    { w: "im Ausland", syl: "im Aus-land", def: "abroad" },
    { w: "fleißig", syl: "flei-ßig", def: "hard-working" }
  ]
});

/* ---------------------------------------------------------------- E */
secs.push({
  id: "g-e-culture", group: E, icon: "🎄", title: "Countries, languages, customs and festivals",
  notes: [
    { h: "Countries, nationalities, languages",
      list: ["German is spoken in «Deutschland, Österreich, der Schweiz (Switzerland), Liechtenstein» and parts of «Belgien, Luxemburg, Italien».",
             "«Ich komme aus England. Ich bin Engländer / Engländerin. Ich bin Brite / Britin.» «Ich spreche Englisch und ein bisschen Französisch.»",
             "Countries: «Frankreich, Spanien, Italien, die Niederlande, Griechenland, Polen, die Türkei, die USA, China, Indien»",
             "Continents and compass: «Europa, Asien, Afrika, Amerika, Australien» · «im Norden, Süden, Osten, Westen»"],
      tip: "«in die Schweiz», «in die Türkei», «in die USA» – a few countries have an article, so use «in» not «nach»." },
    { h: "Festivals",
      list: ["«Weihnachten» (Christmas): «der Adventskranz», «der Weihnachtsmarkt», presents on «Heiligabend» (24 December).",
             "«Ostern» (Easter): «Ostereier bemalen und verstecken». «Silvester» (New Year's Eve): fireworks – «das Feuerwerk».",
             "«Karneval / Fasching» (February): costumes and parades, especially in Cologne. «das Oktoberfest» in Munich.",
             "«Ramadan», «Diwali», «Chanukka» – «Wir feiern…» (we celebrate…), «Wir beten» (pray), «die Kirche, die Moschee, der Tempel, die Synagoge»"] },
    { h: "Describing a celebration",
      list: ["«Zu Weihnachten kommt die ganze Familie zusammen, und wir essen Truthahn.»",
             "«Letztes Jahr haben wir meinen Geburtstag in einem Restaurant gefeiert.»",
             "«Ich habe ein tolles Geschenk bekommen.» – I got a great present.",
             "«Mein Lieblingsfest ist Weihnachten, weil…»"] },
    { h: "Why learn languages?",
      list: ["«Fremdsprachen sind nützlich, um im Ausland zu arbeiten.»",
             "«Man kann andere Kulturen besser verstehen.»",
             "«Ich würde gern ein Jahr in Deutschland verbringen, um fließend (fluent) Deutsch zu sprechen.»"] }
  ],
  cards: [
    { q: "Where is German spoken?", a: "Germany, Austria, Switzerland, Liechtenstein (and parts of Belgium, Luxembourg, Italy)." },
    { q: "What is «die Schweiz»?", a: "Switzerland" },
    { q: "What is «Weihnachten»?", a: "Christmas" },
    { q: "What is «Silvester»?", a: "New Year's Eve" },
    { q: "What is «Ostern»?", a: "Easter" },
    { q: "How do you say: I'm going to Switzerland?", a: "«Ich fahre in die Schweiz.»" },
    { q: "What does «feiern» mean?", a: "to celebrate" },
    { q: "What does «fließend» mean?", a: "fluent(ly)" },
    { q: "What is «das Geschenk»?", a: "present / gift" }
  ],
  quiz: [
    { q: "«Am Heiligabend öffnen wir die Geschenke.» When are presents opened?", options: ["Christmas Eve", "Christmas Day", "New Year's Eve", "Easter"], answer: 0, explain: "Germans usually open presents on the evening of 24 December." },
    { q: "Which is right?", options: ["«Wir fahren in die Türkei.»", "«Wir fahren nach die Türkei.»", "«Wir fahren nach Türkei.»", "«Wir fahren in Türkei.»"], answer: 0, explain: "Countries with an article: «in die»." },
    { q: "«Fasching» is…", options: ["carnival", "Easter", "a harvest festival", "a birthday"], answer: 0, explain: "Also called «Karneval»." },
    { type: "match", q: "Match the country.", pairs: [["«Frankreich»", "France"], ["«Griechenland»", "Greece"], ["«die Niederlande»", "the Netherlands"], ["«Österreich»", "Austria"]], explain: "Country names come up in Listening." },
    { type: "tf", q: "«Ich bin Engländerin» is said by a girl.", answer: true, explain: "-in = female." }
  ],
  sources: [
    { title: "Feste in meiner Familie", origin: "Written for this app (Paper 2, Group 5 style: which person?).",
      text: "«A – Leon (Köln): Mein Lieblingsfest ist Karneval. Ich verkleide mich jedes Jahr – letztes Jahr war ich ein Pirat!\n\nB – Aylin (Berlin): Wir feiern das Zuckerfest am Ende des Ramadan. Wir besuchen unsere Verwandten und essen viele Süßigkeiten.\n\nC – Jonas (Wien): Für mich ist Silvester das Beste. Um Mitternacht gehen wir auf die Straße und sehen das Feuerwerk.\n\nD – Mia (Zürich): Ich liebe Ostern. Mit meinen kleinen Geschwistern bemale ich Eier, und dann verstecken wir sie im Garten.»",
      questions: [
        { q: "Who dresses up?", options: ["Leon", "Aylin", "Jonas", "Mia"], answer: 0, explain: "«Ich verkleide mich»." },
        { q: "Who visits relatives?", options: ["Aylin", "Leon", "Jonas", "Mia"], answer: 0, explain: "«Wir besuchen unsere Verwandten»." },
        { q: "Who watches fireworks at midnight?", options: ["Jonas", "Leon", "Aylin", "Mia"], answer: 0, explain: "«Um Mitternacht… das Feuerwerk»." },
        { q: "Who lives in Switzerland?", options: ["Mia", "Jonas", "Leon", "Aylin"], answer: 0, explain: "Zürich is in Switzerland; Wien (Vienna) is in Austria." }] }
  ],
  exam: [
    { q: "**Writing Q2 (80–90 words):** «Ihr Lieblingsfest» – which festival, how you celebrate it, what you did last time, and why you like it.", marks: 10, check: true,
      points: ["Name the festival and when it is", "How you celebrate (present)", "Last time (perfect: «haben … gefeiert», «bekommen»)", "Why you like it: «weil»", "Food, family, presents or customs", "Every bullet covered in 80–90 words"],
      model: "«Mein Lieblingsfest ist Weihnachten. Wir feiern es am fünfundzwanzigsten Dezember mit der ganzen Familie. Am Morgen öffnen wir die Geschenke, und mittags essen wir Truthahn mit Kartoffeln und Gemüse. Letztes Jahr sind meine Großeltern aus Schottland gekommen, und wir haben zusammen Spiele gespielt. Ich habe ein neues Fahrrad bekommen! Ich mag Weihnachten, weil die ganze Familie zusammen ist und weil die Stimmung so gemütlich ist.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-e-culture']) },
    { title: "Perfect tense", gen: () => D.perfect() }
  ],
  words: [
    { w: "Deutschland", syl: "Deutsch-land", def: "Germany", tip: "**eu** = oy." },
    { w: "die Schweiz", syl: "die Schweiz", def: "Switzerland" },
    { w: "Frankreich", syl: "Frank-reich", def: "France" },
    { w: "die Fremdsprache", syl: "die Fremd-spra-che", def: "foreign language" },
    { w: "Weihnachten", syl: "Weih-nach-ten", def: "Christmas", tip: "'holy nights'." },
    { w: "Ostern", syl: "Os-tern", def: "Easter" },
    { w: "Silvester", syl: "Sil-ves-ter", def: "New Year's Eve" },
    { w: "feiern", syl: "fei-ern", def: "to celebrate" },
    { w: "das Geschenk", syl: "das Ge-schenk", def: "present / gift" },
    { w: "das Feuerwerk", syl: "das Feu-er-werk", def: "fireworks", tip: "**Feuer** (fire) + **Werk** (work)." },
    { w: "die Kirche", syl: "die Kir-che", def: "church" },
    { w: "fließend", syl: "flie-ßend", def: "fluent(ly)" }
  ]
});

})(window.SUBJECT.parts[1].sections);
