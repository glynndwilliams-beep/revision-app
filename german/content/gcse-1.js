/* German – GCSE (Cambridge IGCSE 9–1 German 7159, syllabus for 2028–2030), part 1:
   the exam, topic area A (everyday activities) and topic area B (personal and social life). */
(function (secs) {
const D = window.DX;
const A = "A · Everyday activities", B = "B · Personal and social life";

secs.push({
  id: "g-exam", group: "The exam", icon: "📋", title: "The four papers",
  notes: [
    { h: "Overview",
      list: ["**Paper 1 Listening** – about 50 minutes, 40 marks, 25%. 37 multiple-choice and matching questions. You hear every recording **twice**.",
             "**Paper 2 Reading** – 1 hour, 40 marks, 25%. Six groups of questions, all multiple choice or matching.",
             "**Paper 3 Speaking** – about 10 minutes (plus 10 minutes to prepare), 40 marks, 25%. One role play and two topic conversations, done at school before the summer exams.",
             "**Paper 4 Writing** – 1 hour, 40 marks, 25%. A form (5 marks), a short task of 80–90 words (10 marks), and a choice of an email/letter or an article/blog of 130–140 words (25 marks).",
             "**No dictionaries** in any paper."],
      tip: "Grades 9–1. Every skill is worth the same, so practise all four." },
    { h: "Listening (Paper 1)",
      list: ["Q1–8: short announcements or messages, four options each.", "Q9–14: a monologue or dialogue with facts.", "Q15–19: a conversation – match people or places to statements.",
             "Q20–28: one or two longer dialogues, three options each.", "Q29–34: an interview, four options.", "Q35–37: pick the **two** true statements out of five.",
             "Read the questions before each recording; on the first listening get the gist, on the second check details.",
             "Watch for traps: negatives («nicht», «kein», «nie»), changes of mind («aber», «doch», «eigentlich»), and tenses."] },
    { h: "Reading (Paper 2)",
      list: ["Group 1: short statements → pictures (5).", "Group 2: signs and notices → explanations (5).", "Group 3: an email or letter, four-option questions (7).",
             "Group 4: a gap-fill text – choose the right word from four (8).", "Group 5: four short texts – match eight statements to them (8).", "Group 6: a longer article, four-option questions (7).",
             "In the gap-fill, use grammar clues: does the gap need a verb, a noun, an article, an adjective ending?"] },
    { h: "Speaking (Paper 3)",
      list: ["Role play (10 marks): five tasks, about two minutes – buying something, booking, asking for information. 2 marks each if the message is clear.",
             "Two topic conversations (30 marks): about four minutes each on topics chosen by a random grid. 15 marks for communication, 15 for the quality of your German.",
             "Top marks: develop your answers, give and justify opinions, use a range of tenses and structures."] },
    { h: "Writing (Paper 4)",
      list: ["Q1 (5 marks): fill in a form with single words or short phrases.",
             "Q2 (10 marks): 80–90 words on an everyday topic – cover every bullet point.",
             "Q3 (25 marks): choose an email/letter OR an article/blog, 130–140 words: 9 marks for doing the task, 9 for range, 7 for accuracy."] }
  ],
  cards: [
    { q: "How many papers, and what is each worth?", a: "Four – Listening, Reading, Speaking, Writing – 25% each." },
    { q: "How many times do you hear each recording?", a: "Twice." },
    { q: "How long is the Speaking test?", a: "About 10 minutes, plus 10 minutes to prepare the role play." },
    { q: "What is in the Speaking test?", a: "One role play and two topic conversations." },
    { q: "How many words for Writing Question 3?", a: "130–140 words (email/letter or article/blog)." },
    { q: "How many words for Writing Question 2?", a: "80–90 words." },
    { q: "Can you use a dictionary?", a: "No." },
    { q: "How are Reading and Listening answered?", a: "All multiple choice and matching." }
  ],
  quiz: [
    { q: "How are the 25 marks for Writing Q3 split?", options: ["9 task, 9 range, 7 accuracy", "25 for accuracy", "10 task, 15 accuracy", "5 each for five bullets"], answer: 0, explain: "So range (vocabulary, structures, tenses) matters as much as doing the task." },
    { q: "In the listening, what should you do first?", options: ["Read the questions before the recording", "Write down every word", "Wait for the second listening", "Translate the recording"], answer: 0, explain: "Know what you're listening for." },
    { type: "tf", q: "In the role play you get 2 marks for each of the five tasks if the message is clear.", answer: true, explain: "Small errors are allowed if the meaning is clear." },
    { q: "Which word is a listening trap?", options: ["«eigentlich» (actually)", "«und»", "«ich»", "«Haus»"], answer: 0, explain: "Speakers often change their minds: «Eigentlich…»." },
    { type: "match", q: "Match the paper to the task.", pairs: [["Paper 1", "multiple-choice listening"], ["Paper 2", "gap-fill and reading questions"], ["Paper 3", "role play and conversations"], ["Paper 4", "form, short task and email or article"]], explain: "Know what each paper looks like." }
  ],
  sources: [],
  exam: [],
  essays: [],
  words: [
    { w: "die Prüfung", syl: "die Prü-fung", def: "exam" },
    { w: "die Frage", syl: "die Fra-ge", def: "question" },
    { w: "die Antwort", syl: "die Ant-wort", def: "answer" },
    { w: "richtig", syl: "rich-tig", def: "right / true" },
    { w: "falsch", syl: "falsch", def: "wrong / false" },
    { w: "ankreuzen", syl: "an-kreu-zen", def: "to tick (put a cross)", tip: "Exam instructions: «Kreuzen Sie an!»" },
    { w: "ausfüllen", syl: "aus-fül-len", def: "to fill in", tip: "«Füllen Sie das Formular aus.»" },
    { w: "eigentlich", syl: "ei-gent-lich", def: "actually" }
  ]
});

/* ---------------------------------------------------------------- A */
secs.push({
  id: "g-a-time", group: A, icon: "⏰", title: "Time, dates and daily routine",
  notes: [
    { h: "Time",
      list: ["«Wie spät ist es?» / «Wie viel Uhr ist es?» – What time is it?",
             "«Es ist drei Uhr.» 3:00 · «Viertel nach drei» 3:15 · «halb vier» 3:30 · «Viertel vor vier» 3:45 · «zehn nach drei» 3:10 · «zwanzig vor vier» 3:40",
             "The 24-hour clock is common on timetables: «um vierzehn Uhr dreißig» = 14:30.",
             "«um» = at: «um sieben Uhr»; «gegen» = around: «gegen acht Uhr»."],
      tip: "«halb vier» = 3:30 – half TO four. The biggest listening trap of all!" },
    { h: "Days, months, seasons, dates",
      list: ["«Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag» – «am Montag» (on Monday), «montags» (on Mondays)",
             "«Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember» – «im Mai» (in May)",
             "«der Frühling, der Sommer, der Herbst, der Winter» – «im Sommer»",
             "Dates: «am ersten Mai» (on 1st May), «am dritten Juni», «am zwanzigsten Juli». Written: «am 1. Mai»."] },
    { h: "Daily routine – reflexive and separable verbs",
      list: ["«Ich wache um sieben Uhr auf.» – I wake up (aufwachen: the prefix goes to the end).",
             "«Ich stehe auf.» – I get up. «Ich ziehe mich an.» – I get dressed.",
             "«Ich wasche mich / dusche mich.» – I wash / shower. «Ich putze mir die Zähne.» – I brush my teeth.",
             "«Ich frühstücke.» «Ich fahre mit dem Bus zur Schule.» «Ich gehe um zehn Uhr ins Bett.»",
             "Reflexive pronouns: «ich wasche mich, du wäschst dich, er wäscht sich, wir waschen uns, ihr wascht euch, sie waschen sich»."] },
    { h: "Time expressions",
      list: ["«morgens» (in the mornings), «nachmittags», «abends», «nachts»", "«zuerst» (first), «dann» (then), «danach» (after that), «später», «schließlich» (finally)",
             "«vor zwei Tagen» (two days ago), «seit einem Jahr» (for a year – still going), «in einer Woche» (in a week)"],
      tip: "«zuerst… dann… danach…» are each idea 1, so the verb comes next: «Dann **frühstücke** ich.»" }
  ],
  cards: [
    { q: "What time is «Viertel vor neun»?", a: "8:45" },
    { q: "What time is «halb sieben»?", a: "6:30" },
    { q: "How do you say: on Wednesday?", a: "«am Mittwoch»" },
    { q: "How do you say: on 3rd March?", a: "«am dritten März»" },
    { q: "What does «Ich stehe auf» mean?", a: "I get up." },
    { q: "Reflexive pronoun for «du»?", a: "«dich»: «du wäschst dich»" },
    { q: "What does «vor zwei Tagen» mean?", a: "two days ago" },
    { q: "What is «der Herbst»?", a: "autumn" },
    { q: "What does «danach» mean?", a: "after that" }
  ],
  quiz: [
    { q: "«Der Zug fährt um halb neun ab.» When does the train leave?", options: ["8:30", "9:30", "9:00", "8:15"], answer: 0, explain: "«halb neun» = half to nine." },
    { q: "Which is right?", options: ["«Ich wache um sieben Uhr auf.»", "«Ich aufwache um sieben Uhr.»", "«Ich wache auf um sieben Uhr.»", "«Ich wache um sieben Uhr.»"], answer: 0, explain: "Separable prefix goes to the end." },
    { q: "«Ich ziehe mich an» means…", options: ["I get dressed", "I get up", "I wash", "I go out"], answer: 0, explain: "«sich anziehen» = to get dressed." },
    { q: "«Donnerstag» is…", options: ["Thursday", "Tuesday", "Wednesday", "Sunday"], answer: 0, explain: "«Donner» = thunder – Thor's day." },
    { type: "match", q: "Match the time.", pairs: [["«Viertel nach zwei»", "2:15"], ["«halb drei»", "2:30"], ["«Viertel vor drei»", "2:45"], ["«zehn vor drei»", "2:50"]], explain: "nach = past, vor = to." },
    { type: "tf", q: "«Ich lerne seit zwei Jahren Deutsch» uses the present tense for something still going on.", answer: true, explain: "«seit» + present = have been doing." }
  ],
  sources: [
    { title: "Ein Tag im Leben von Jana", origin: "Written for this app (Paper 2, Group 3 style).",
      text: "«Unter der Woche stehe ich schon um sechs Uhr auf, weil ich um sieben Uhr Training habe – ich schwimme für meinen Verein. Nach dem Training dusche ich mich schnell und fahre mit dem Rad zur Schule. Der Unterricht beginnt um Viertel nach acht. Mittags esse ich in der Kantine. Am Nachmittag mache ich Hausaufgaben, und abends sehe ich ein bisschen fern. Am Wochenende schlafe ich lange – samstags stehe ich nie vor zehn Uhr auf!»",
      questions: [
        { q: "Why does Jana get up at six?", options: ["She has swimming training at seven", "School starts at seven", "She has to walk the dog", "She likes the mornings"], answer: 0, explain: "«weil ich um sieben Uhr Training habe»." },
        { q: "How does she get to school?", options: ["By bike", "By bus", "On foot", "By car"], answer: 0, explain: "«fahre mit dem Rad»." },
        { q: "When do lessons start?", options: ["8:15", "8:45", "7:15", "8:30"], answer: 0, explain: "«Viertel nach acht»." },
        { q: "What does she do on Saturdays?", options: ["Never gets up before ten", "Gets up at six", "Goes swimming at seven", "Does homework"], answer: 0, explain: "«samstags stehe ich nie vor zehn Uhr auf»." }] }
  ],
  exam: [
    { q: "**Writing Q2 (80–90 words):** «Beschreiben Sie Ihren Tagesablauf.» – what time you get up, how you get to school, what you do after school, and what you did last Saturday.", marks: 10, check: true,
      points: ["Every bullet covered", "Times: «um … Uhr», «halb…»", "Separable verbs: «Ich stehe … auf»", "Reflexive verbs: «Ich dusche mich»", "Sequencers: «zuerst, dann, danach» with the verb second", "Last Saturday in the perfect tense", "An opinion: «Das finde ich…»"],
      model: "«Ich stehe um halb sieben auf. Zuerst dusche ich mich, dann frühstücke ich schnell. Ich fahre mit dem Bus zur Schule, und die Fahrt dauert zwanzig Minuten. Nach der Schule spiele ich Rugby oder ich mache meine Hausaufgaben. Abends sehe ich fern. Letzten Samstag bin ich erst um elf Uhr aufgestanden! Danach habe ich mit meinem Bruder Fußball gespielt und abends sind wir ins Kino gegangen. Das hat viel Spaß gemacht.»" }
  ],
  essays: [],
  practice: [
    { title: "Listening: what time is it?", gen: () => D.clock() },
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-a-time']) },
    { title: "Verb second after a time phrase", gen: () => D.inversion() }
  ],
  words: [
    { w: "aufstehen", syl: "auf-ste-hen", def: "to get up", tip: "Separable: «ich stehe … auf»." },
    { w: "aufwachen", syl: "auf-wa-chen", def: "to wake up" },
    { w: "sich anziehen", syl: "sich an-zie-hen", def: "to get dressed" },
    { w: "frühstücken", syl: "früh-stü-cken", def: "to have breakfast" },
    { w: "der Mittwoch", syl: "der Mitt-woch", def: "Wednesday", tip: "**Mitt** (middle) + **Woch** (week)." },
    { w: "der Donnerstag", syl: "der Don-ners-tag", def: "Thursday" },
    { w: "der Herbst", syl: "der Herbst", def: "autumn" },
    { w: "das Viertel", syl: "das Vier-tel", def: "quarter", tip: "**V** = f: “fear-tel”." },
    { w: "halb", syl: "halb", def: "half (to the next hour)" },
    { w: "schließlich", syl: "schließ-lich", def: "finally", tip: "**ß** = ss." },
    { w: "danach", syl: "da-nach", def: "after that" },
    { w: "die Woche", syl: "die Wo-che", def: "week" }
  ]
});

secs.push({
  id: "g-a-food", group: A, icon: "🍽️", title: "Food and drink",
  notes: [
    { h: "Food words",
      list: ["Fruit: «der Apfel, die Banane, die Birne (pear), die Erdbeere (strawberry), die Orange, die Traube (grape)»",
             "Vegetables: «die Kartoffel, die Karotte, die Zwiebel (onion), der Salat, die Tomate, die Erbsen (peas), die Bohnen (beans)»",
             "Meat and fish: «das Hähnchen (chicken), das Rindfleisch (beef), das Schweinefleisch (pork), der Schinken (ham), die Wurst, der Fisch, die Meeresfrüchte (seafood)»",
             "Other: «der Reis, die Nudeln, das Brot, das Brötchen (roll), die Butter, der Käse, das Ei, der Zucker, das Salz, der Joghurt»",
             "Drinks: «das Wasser, der Saft, die Milch, der Tee, der Kaffee, die heiße Schokolade, die Limonade»"] },
    { h: "Opinions and diet",
      list: ["«Ich esse gern…» / «Ich mag keinen Fisch.» / «Ich bin allergisch gegen Nüsse.»",
             "«Ich esse kein Fleisch, weil ich Vegetarier bin.» «Ich bin Veganerin.»",
             "«Das schmeckt süß / salzig / scharf (spicy) / bitter / lecker / ekelhaft (disgusting).»",
             "«Man sollte mehr Obst und Gemüse essen.» – One should eat more fruit and veg."] },
    { h: "At the restaurant (role play)",
      list: ["«Ich möchte einen Tisch für vier Personen reservieren.» – I'd like to book a table for four.",
             "«Die Speisekarte, bitte.» – The menu, please. «Was empfehlen Sie?» – What do you recommend?",
             "«Als Vorspeise / Hauptgericht / Nachtisch nehme ich…» – As a starter / main course / dessert I'll have…",
             "«Ich habe ein Problem: Die Suppe ist kalt.» «Wir möchten zahlen, bitte.»",
             "Cutlery: «das Messer (knife), die Gabel (fork), der Löffel (spoon), der Teller (plate), das Glas, die Tasse (cup)»"] },
    { h: "Shopping for food",
      list: ["«Ich hätte gern ein Kilo Äpfel / 200 Gramm Käse / eine Flasche Wasser / eine Dose Cola / eine Packung Kekse.»",
             "«Was kostet das?» – «Das kostet drei Euro neunzig.»"] }
  ],
  cards: [
    { q: "What is «die Erdbeere»?", a: "strawberry ('earth berry')" },
    { q: "What is «das Hähnchen»?", a: "chicken" },
    { q: "What is «die Speisekarte»?", a: "the menu" },
    { q: "What does «scharf» mean (food)?", a: "spicy / hot" },
    { q: "How do you say: I'd like to book a table for two?", a: "«Ich möchte einen Tisch für zwei Personen reservieren.»" },
    { q: "What is «der Nachtisch»?", a: "dessert" },
    { q: "What are «das Messer, die Gabel, der Löffel»?", a: "knife, fork, spoon" },
    { q: "What does «ekelhaft» mean?", a: "disgusting" },
    { q: "How do you say: a bottle of water?", a: "«eine Flasche Wasser»" }
  ],
  quiz: [
    { q: "«Ich bin allergisch gegen Nüsse.» means…", options: ["I'm allergic to nuts.", "I love nuts.", "I'm vegetarian.", "I don't eat fish."], answer: 0, explain: "«gegen» = against." },
    { q: "«Als Hauptgericht nehme ich das Hähnchen.» What is ordered?", options: ["Chicken as a main course", "Chicken soup as a starter", "Fish as a main course", "Chicken for dessert"], answer: 0, explain: "«Hauptgericht» = main course." },
    { q: "A customer says «Die Suppe ist kalt.» What's the problem?", options: ["The soup is cold", "The soup is too salty", "There's no soup", "The soup is spicy"], answer: 0, explain: "«kalt» = cold." },
    { type: "match", q: "Match the container.", pairs: [["«eine Flasche»", "a bottle"], ["«eine Dose»", "a can / tin"], ["«eine Packung»", "a packet"], ["«eine Tasse»", "a cup"]], explain: "Useful for shopping role plays." },
    { type: "tf", q: "«Schweinefleisch» is beef.", answer: false, explain: "«Schwein» = pig → pork. Beef = «Rindfleisch»." }
  ],
  sources: [
    { title: "Restaurant „Zur Linde“ – Bewertungen", origin: "Written for this app (Paper 2, Group 5 style: which review?).",
      text: "«A – Lukas: Das Essen war fantastisch, besonders der Fisch. Leider war der Kellner sehr unfreundlich.\n\nB – Emma: Als Vegetarierin hatte ich wenig Auswahl – nur einen Salat! Aber der Nachtisch war super.\n\nC – Herr Braun: Wir waren zu acht und hatten reserviert, aber unser Tisch war nicht frei. Wir mussten eine halbe Stunde warten.\n\nD – Sofia: Gutes Essen, nette Bedienung, aber sehr teuer. Für zwei Personen haben wir 90 Euro bezahlt.»",
      questions: [
        { q: "Who had to wait for a table?", options: ["Herr Braun", "Lukas", "Emma", "Sofia"], answer: 0, explain: "«Wir mussten eine halbe Stunde warten.»" },
        { q: "Who thought it was too expensive?", options: ["Sofia", "Lukas", "Emma", "Herr Braun"], answer: 0, explain: "«sehr teuer… 90 Euro»." },
        { q: "Who complained about the waiter?", options: ["Lukas", "Sofia", "Emma", "Herr Braun"], answer: 0, explain: "«der Kellner sehr unfreundlich»." },
        { q: "Who had little choice of food?", options: ["Emma", "Lukas", "Sofia", "Herr Braun"], answer: 0, explain: "«wenig Auswahl – nur einen Salat»." }] }
  ],
  exam: [
    { q: "**Role play:** you phone a restaurant. 1. Book a table (how many people, when). 2. Ask if there are vegetarian dishes. 3. Say what you'd like to drink. 4. Ask what the dessert is. 5. Ask how much the set menu costs.", marks: 10, check: true,
      points: ["«Ich möchte einen Tisch für … Personen für Samstag um … Uhr reservieren.»", "«Haben Sie vegetarische Gerichte?»", "«Ich möchte einen Orangensaft / ein Wasser.»", "«Was gibt es zum Nachtisch?»", "«Was kostet das Menü?»", "Use «Sie» – it's a waiter"],
      model: "«Guten Abend! Ich möchte einen Tisch für vier Personen für Samstag um neunzehn Uhr reservieren. Haben Sie vegetarische Gerichte? Ich möchte eine Apfelschorle, bitte. Was gibt es zum Nachtisch? Was kostet das Menü?»" },
    { q: "**Conversation:** «Was isst du gern? Isst du gesund? Was hast du gestern gegessen? Was wirst du am Wochenende essen?»", marks: 15, check: true,
      points: ["Likes and dislikes with reasons", "Healthy eating opinion: «Ich versuche, gesund zu essen…»", "Past: «Gestern habe ich … gegessen»", "Future: «Am Wochenende werde ich…»", "A conditional: «Ich sollte… / Ich würde gern…»", "Developed answers, not one-word replies"],
      model: "«Ich esse sehr gern italienisches Essen, besonders Pizza, aber ich mag keine Pilze. Ich versuche, gesund zu essen – ich esse jeden Tag Obst – aber ich esse auch zu viele Süßigkeiten. Gestern habe ich Hähnchen mit Reis gegessen. Am Wochenende werde ich mit meiner Familie in ein chinesisches Restaurant gehen. Eigentlich sollte ich weniger Zucker essen!»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-a-food', 'k-food']) },
    { title: "Listening: prices and numbers", gen: () => D.number(99) }
  ],
  words: [
    { w: "die Erdbeere", syl: "die Erd-bee-re", def: "strawberry" },
    { w: "die Kartoffel", syl: "die Kar-tof-fel", def: "potato" },
    { w: "das Hähnchen", syl: "das Hähn-chen", def: "chicken" },
    { w: "das Gericht", syl: "das Ge-richt", def: "dish (meal)" },
    { w: "die Speisekarte", syl: "die Spei-se-kar-te", def: "menu" },
    { w: "der Nachtisch", syl: "der Nach-tisch", def: "dessert", tip: "**nach** (after) + **Tisch** (table)." },
    { w: "der Löffel", syl: "der Löf-fel", def: "spoon" },
    { w: "die Gabel", syl: "die Ga-bel", def: "fork" },
    { w: "scharf", syl: "scharf", def: "spicy" },
    { w: "reservieren", syl: "re-ser-vie-ren", def: "to book / reserve" },
    { w: "die Flasche", syl: "die Fla-sche", def: "bottle" },
    { w: "ekelhaft", syl: "e-kel-haft", def: "disgusting" }
  ]
});

secs.push({
  id: "g-a-health", group: A, icon: "🩺", title: "The body, health and illness",
  notes: [
    { h: "Parts of the body",
      list: ["«der Kopf, das Gesicht, das Auge, das Ohr, die Nase, der Mund, der Zahn, der Hals (neck/throat), die Schulter, der Arm, die Hand, der Finger, der Rücken (back), der Bauch (stomach), das Bein, das Knie, der Fuß»"] },
    { h: "Saying what's wrong",
      list: ["«Mir ist schlecht.» – I feel sick. «Mir ist kalt / heiß.» – I'm cold / hot.",
             "«Ich habe Kopfschmerzen / Bauchschmerzen / Zahnschmerzen / Halsschmerzen.» – I've got a headache / stomach ache / toothache / sore throat.",
             "«Mein Bein tut weh.» – My leg hurts. «Meine Augen tun weh.»",
             "«Ich habe Fieber / Husten (cough) / Schnupfen (a cold) / die Grippe (flu).»",
             "«Ich habe mir das Bein gebrochen.» – I've broken my leg."],
      tip: "«Mir ist schlecht» uses the dative «mir» – don't say «Ich bin schlecht» (I am bad)!" },
    { h: "At the doctor's or chemist's",
      list: ["«Seit wann haben Sie die Schmerzen?» – Since when have you had the pain? «Seit zwei Tagen.»",
             "«Nehmen Sie diese Tabletten dreimal täglich.» – Take these tablets three times a day.",
             "«Bleiben Sie im Bett und trinken Sie viel Wasser.»",
             "«die Apotheke» (chemist's), «das Krankenhaus» (hospital), «der Arzt / die Ärztin» (doctor), «der Termin» (appointment)"] },
    { h: "Healthy living",
      list: ["«Um fit zu bleiben, treibe ich Sport.» – To stay fit, I do sport. («um … zu» + infinitive)",
             "«Man sollte genug schlafen / nicht rauchen / weniger Zucker essen.»",
             "«Früher habe ich viele Süßigkeiten gegessen, aber jetzt esse ich gesünder.»",
             "«Stress ist ein großes Problem für Jugendliche.»"] }
  ],
  cards: [
    { q: "How do you say: I've got a headache?", a: "«Ich habe Kopfschmerzen.»" },
    { q: "What does «Mir ist schlecht» mean?", a: "I feel sick." },
    { q: "How do you say: My arm hurts?", a: "«Mein Arm tut weh.»" },
    { q: "What is «die Apotheke»?", a: "the chemist's / pharmacy" },
    { q: "What is «der Husten»?", a: "a cough" },
    { q: "What does «um fit zu bleiben» mean?", a: "in order to stay fit" },
    { q: "What is «der Rücken»?", a: "the back" },
    { q: "What is «der Termin»?", a: "appointment" },
    { q: "How do you say: for three days (still ill)?", a: "«seit drei Tagen»" }
  ],
  quiz: [
    { q: "«Ich habe Halsschmerzen.» What's wrong?", options: ["Sore throat", "Headache", "Earache", "Stomach ache"], answer: 0, explain: "«der Hals» = neck / throat." },
    { q: "«Nehmen Sie die Tabletten zweimal täglich.» means…", options: ["Take the tablets twice a day.", "Take two tablets a day.", "Take the tablets for two days.", "Don't take the tablets."], answer: 0, explain: "«zweimal täglich» = twice daily." },
    { q: "Which is right?", options: ["«Meine Füße tun weh.»", "«Meine Füße tut weh.»", "«Mein Füße tun weh.»", "«Meine Füße tun wehen.»"], answer: 0, explain: "Plural subject → «tun»." },
    { type: "match", q: "Match the body part.", pairs: [["«der Bauch»", "stomach"], ["«das Knie»", "knee"], ["«die Schulter»", "shoulder"], ["«der Zahn»", "tooth"]], explain: "Body parts come up in the listening." },
    { type: "tf", q: "«Ich habe Schnupfen» means I have a cold.", answer: true, explain: "«der Schnupfen» = a cold (runny nose)." }
  ],
  sources: [
    { title: "Fit und gesund?", origin: "Written for this app (Paper 2, Group 6 style).",
      text: "«Laut einer neuen Studie schlafen viele Jugendliche in Deutschland weniger als sieben Stunden pro Nacht. Der Grund? Das Handy! Fast 70 Prozent benutzen ihr Handy noch im Bett. Ärzte sagen, dass Teenager mindestens acht Stunden Schlaf brauchen. Wer zu wenig schläft, kann sich in der Schule schlechter konzentrieren und ist öfter krank. Die Ärztin Dr. Weber empfiehlt: „Legt das Handy eine Stunde vor dem Schlafen weg und lest lieber ein Buch.“ Auch Sport am Nachmittag hilft, abends besser einzuschlafen.»",
      questions: [
        { q: "According to the study, many teenagers…", options: ["sleep less than seven hours a night", "sleep too much", "don't use phones", "go to bed early"], answer: 0, explain: "«weniger als sieben Stunden»." },
        { q: "How much sleep do doctors say teenagers need?", options: ["At least eight hours", "Seven hours", "Six hours", "Ten hours"], answer: 0, explain: "«mindestens acht Stunden»." },
        { q: "What happens if you sleep too little?", options: ["You concentrate worse and are ill more often", "You grow faster", "You eat more", "Nothing"], answer: 0, explain: "«schlechter konzentrieren… öfter krank»." },
        { q: "What does Dr Weber recommend?", options: ["Put the phone away an hour before sleeping", "Never use a phone", "Do sport late at night", "Sleep in the afternoon"], answer: 0, explain: "«Legt das Handy eine Stunde vor dem Schlafen weg»." }] }
  ],
  exam: [
    { q: "**Role play:** you are ill on a school exchange and go to the chemist's. 1. Say what is wrong. 2. Say how long you've felt ill. 3. Answer: do you have a temperature? 4. Ask how often to take the medicine. 5. Ask how much it costs.", marks: 10, check: true,
      points: ["«Ich habe Kopfschmerzen und mir ist schlecht.»", "«seit zwei Tagen»", "«Ja, ich habe Fieber.» / «Nein, ich habe kein Fieber.»", "«Wie oft muss ich die Tabletten nehmen?»", "«Was kostet das?»", "Polite «Sie»"],
      model: "«Guten Tag. Ich habe Halsschmerzen und Husten. Ich bin seit drei Tagen krank. Nein, ich habe kein Fieber. Wie oft muss ich das Medikament nehmen? Was kostet das, bitte?»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-a-health']) }
  ],
  words: [
    { w: "der Kopf", syl: "der Kopf", def: "head" },
    { w: "der Bauch", syl: "der Bauch", def: "stomach / tummy" },
    { w: "der Rücken", syl: "der Rü-cken", def: "back" },
    { w: "das Bein", syl: "das Bein", def: "leg", tip: "Not a bone – a leg!" },
    { w: "die Kopfschmerzen", syl: "die Kopf-schmer-zen", def: "headache" },
    { w: "wehtun", syl: "weh-tun", def: "to hurt", tip: "«Es tut weh.»" },
    { w: "krank", syl: "krank", def: "ill" },
    { w: "gesund", syl: "ge-sund", def: "healthy" },
    { w: "die Apotheke", syl: "die A-po-the-ke", def: "chemist's" },
    { w: "das Krankenhaus", syl: "das Kran-ken-haus", def: "hospital", tip: "**krank** (ill) + **Haus**." },
    { w: "das Fieber", syl: "das Fie-ber", def: "temperature / fever" },
    { w: "der Husten", syl: "der Hus-ten", def: "cough" }
  ]
});

secs.push({
  id: "g-a-travel", group: A, icon: "🚆", title: "Travel and transport",
  notes: [
    { h: "Getting around",
      list: ["«mit dem Bus / Zug / Auto / Rad / Flugzeug / Schiff», «mit der U-Bahn / Straßenbahn (tram)», «zu Fuß» (on foot)",
             "«Ich fahre lieber mit dem Zug, weil es umweltfreundlicher ist.» – environmentally friendly",
             "«Der Bus ist billig, aber oft verspätet.» – cheap but often late"] },
    { h: "At the station (role play)",
      list: ["«Eine Fahrkarte nach München, bitte.» – A ticket to Munich, please.",
             "«Einfach oder hin und zurück?» – Single or return? «Erster oder zweiter Klasse?»",
             "«Wann fährt der nächste Zug nach Köln?» – When does the next train to Cologne go?",
             "«Von welchem Gleis fährt er ab?» – Which platform does it leave from? «Von Gleis fünf.»",
             "«Muss ich umsteigen?» – Do I have to change? «Der Zug hat zehn Minuten Verspätung.» – delay"] },
    { h: "Directions",
      list: ["«Wie komme ich am besten zum Bahnhof?» – What's the best way to the station?",
             "«Gehen Sie geradeaus / nach links / nach rechts.» «Nehmen Sie die erste Straße links.»",
             "«an der Ampel» (at the traffic lights), «über die Brücke» (over the bridge), «an der Ecke» (on the corner)",
             "«Es ist ungefähr fünf Minuten zu Fuß.»"] },
    { h: "Signs",
      list: ["«Eingang / Ausgang» (entrance / exit), «Abfahrt / Ankunft» (departure / arrival), «Auskunft» (information)",
             "«Fahrkarten entwerten» (validate tickets), «Rauchen verboten» (no smoking), «Notausgang» (emergency exit), «besetzt» (occupied)"],
      tip: "Signs like these are Reading Group 2." }
  ],
  cards: [
    { q: "How do you say: A return ticket to Berlin, please?", a: "«Einmal hin und zurück nach Berlin, bitte.»" },
    { q: "What is «das Gleis»?", a: "platform / track" },
    { q: "What does «umsteigen» mean?", a: "to change (trains)" },
    { q: "What is «die Verspätung»?", a: "delay" },
    { q: "What does «geradeaus» mean?", a: "straight on" },
    { q: "What is «die Ampel»?", a: "traffic lights" },
    { q: "What do «Abfahrt» and «Ankunft» mean?", a: "departure and arrival" },
    { q: "What does «umweltfreundlich» mean?", a: "environmentally friendly" },
    { q: "How do you say: on foot?", a: "«zu Fuß»" }
  ],
  quiz: [
    { q: "«Der Zug nach Hamburg hat zwanzig Minuten Verspätung.» means…", options: ["The train to Hamburg is 20 minutes late.", "The train leaves in 20 minutes.", "The journey takes 20 minutes.", "The train is cancelled."], answer: 0, explain: "«Verspätung» = delay." },
    { q: "«Nehmen Sie die zweite Straße rechts.» means…", options: ["Take the second road on the right.", "Take the second road on the left.", "Go straight on twice.", "Turn right at the lights."], answer: 0, explain: "«rechts» = right." },
    { q: "A sign says «Ausgang». It means…", options: ["Exit", "Entrance", "Information", "Departures"], answer: 0, explain: "«aus» = out." },
    { type: "match", q: "Match the transport.", pairs: [["«die U-Bahn»", "underground"], ["«die Straßenbahn»", "tram"], ["«das Schiff»", "ship"], ["«der Reisebus»", "coach"]], explain: "All take «mit» + dative." },
    { type: "tf", q: "«Einfach» on a ticket means single (one way).", answer: true, explain: "«einfach» = single; «hin und zurück» = return." }
  ],
  sources: [
    { title: "Durchsage am Bahnhof", origin: "Written for this app – tap the speaker to hear it like a Listening Q1–8 announcement.",
      text: "«Achtung am Gleis sieben! Der Intercity nach Frankfurt, planmäßige Abfahrt vierzehn Uhr zwölf, hat heute etwa fünfzehn Minuten Verspätung. Reisende nach Mannheim steigen bitte in Köln um. Wir bitten um Entschuldigung.»",
      questions: [
        { q: "Where is the train going?", options: ["Frankfurt", "Köln", "Mannheim", "Platform seven"], answer: 0, explain: "«Der Intercity nach Frankfurt»." },
        { q: "When should it have left?", options: ["14:12", "14:15", "12:14", "7:14"], answer: 0, explain: "«vierzehn Uhr zwölf»." },
        { q: "How late is it?", options: ["About 15 minutes", "Five minutes", "Fifty minutes", "Seven minutes"], answer: 0, explain: "«etwa fünfzehn Minuten Verspätung»." },
        { q: "What should passengers for Mannheim do?", options: ["Change in Cologne", "Wait on platform seven", "Take a bus", "Get off in Frankfurt"], answer: 0, explain: "«steigen bitte in Köln um»." }] }
  ],
  exam: [
    { q: "**Role play:** at a German station. 1. Ask for a ticket to Munich. 2. Say single or return. 3. Ask when the next train leaves. 4. Ask which platform. 5. Ask if you have to change.", marks: 10, check: true,
      points: ["«Eine Fahrkarte nach München, bitte.»", "«Hin und zurück, bitte.» / «Einfach, bitte.»", "«Wann fährt der nächste Zug?»", "«Von welchem Gleis fährt er ab?»", "«Muss ich umsteigen?»"],
      model: "«Guten Tag! Eine Fahrkarte nach München, bitte. Hin und zurück, zweiter Klasse. Wann fährt der nächste Zug? Von welchem Gleis fährt er ab? Muss ich umsteigen?»" },
    { q: "**Writing Q2 (80–90 words):** «Wie fahren Sie zur Schule? Was ist Ihr Lieblingsverkehrsmittel und warum? Beschreiben Sie eine Reise, die Sie gemacht haben.»", marks: 10, check: true,
      points: ["How you get to school", "Favourite transport + reason", "Comparison: «schneller als», «billiger als»", "A past journey in the perfect tense", "An opinion about the journey", "Accurate «mit dem / der»"],
      model: "«Ich fahre jeden Tag mit dem Bus zur Schule. Mein Lieblingsverkehrsmittel ist aber der Zug, weil er schneller und bequemer als der Bus ist. Man kann lesen oder Musik hören. Letztes Jahr bin ich mit meiner Familie mit dem Zug nach Edinburgh gefahren. Die Reise hat fünf Stunden gedauert, aber die Landschaft war wunderschön.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-a-travel']) },
    { title: "Listening: what time is it?", gen: () => D.clock() }
  ],
  words: [
    { w: "die Fahrkarte", syl: "die Fahr-kar-te", def: "ticket", tip: "**fahr** (travel) + **Karte** (card)." },
    { w: "das Gleis", syl: "das Gleis", def: "platform" },
    { w: "umsteigen", syl: "um-stei-gen", def: "to change (trains)" },
    { w: "die Verspätung", syl: "die Ver-spä-tung", def: "delay", tip: "**spät** = late." },
    { w: "die Abfahrt", syl: "die Ab-fahrt", def: "departure" },
    { w: "die Ankunft", syl: "die An-kunft", def: "arrival" },
    { w: "geradeaus", syl: "ge-ra-de-aus", def: "straight on" },
    { w: "die Ampel", syl: "die Am-pel", def: "traffic lights" },
    { w: "die Straßenbahn", syl: "die Stra-ßen-bahn", def: "tram" },
    { w: "der Ausgang", syl: "der Aus-gang", def: "exit" },
    { w: "der Eingang", syl: "der Ein-gang", def: "entrance" },
    { w: "umweltfreundlich", syl: "um-welt-freund-lich", def: "environmentally friendly", tip: "**Umwelt** (environment) + **freundlich** (friendly)." }
  ]
});

/* ---------------------------------------------------------------- B */
secs.push({
  id: "g-b-self", group: B, icon: "👨‍👩‍👧", title: "Self, family, friends and relationships",
  notes: [
    { h: "Describing character",
      list: ["«freundlich, hilfsbereit (helpful), ehrlich (honest), geduldig (patient), selbstbewusst (confident), schüchtern (shy), großzügig (generous), egoistisch, unhöflich (rude), frech (cheeky), zuverlässig (reliable)»",
             "«Ein guter Freund muss treu und ehrlich sein.» – A good friend must be loyal and honest.",
             "«Mein bester Freund heißt Ali. Ich kenne ihn seit der Grundschule.» – I've known him since primary school."] },
    { h: "Relationships",
      list: ["«Ich verstehe mich gut mit meiner Mutter, weil sie mich unterstützt.» – because she supports me.",
             "«Ich streite mich manchmal mit meinem Bruder.» – I sometimes argue with my brother.",
             "«Meine Eltern sind geschieden / getrennt.» – divorced / separated. «Mein Stiefvater…»",
             "«Sie erlauben mir nicht, spät auszugehen.» – They don't allow me to go out late.",
             "«Wir haben viel gemeinsam.» – We have a lot in common."] },
    { h: "Possessives and pronouns",
      list: ["«mein, dein, sein (his), ihr (her), unser, euer, ihr (their), Ihr (your polite)» – they take «ein» endings: «mit meiner Mutter», «meinen Bruder».",
             "Pronouns: «ich/mich/mir, du/dich/dir, er/ihn/ihm, sie/sie/ihr, wir/uns/uns» – «Ich verstehe mich gut mit **ihm**.» (mit + dative)"] },
    { h: "Going further",
      list: ["Relative clauses: «Ich habe eine Schwester, **die** sehr sportlich **ist**.» «Mein Freund, **der** in Berlin **wohnt**, …»",
             "Comparisons: «Mein Bruder ist älter als ich.» «Sie ist genauso alt wie ich.»",
             "Past: «Als ich klein war, habe ich oft mit meinem Opa gespielt.»"] }
  ],
  cards: [
    { q: "What does «hilfsbereit» mean?", a: "helpful" },
    { q: "What does «schüchtern» mean?", a: "shy" },
    { q: "What does «zuverlässig» mean?", a: "reliable" },
    { q: "How do you say: I get on well with my father?", a: "«Ich verstehe mich gut mit meinem Vater.»" },
    { q: "How do you say: I argue with my sister?", a: "«Ich streite mich mit meiner Schwester.»" },
    { q: "What does «geschieden» mean?", a: "divorced" },
    { q: "How do you say: older than me?", a: "«älter als ich»" },
    { q: "What does «Wir haben viel gemeinsam» mean?", a: "We have a lot in common." },
    { q: "«Ich habe einen Bruder, ___ Tom heißt.»", a: "«der» (relative pronoun, verb to the end)" }
  ],
  quiz: [
    { q: "«Meine Schwester ist sehr großzügig.» She is…", options: ["generous", "tall", "lazy", "greedy"], answer: 0, explain: "«großzügig» = generous." },
    { q: "Which is right?", options: ["«Ich verstehe mich gut mit meiner Mutter.»", "«Ich verstehe mich gut mit meine Mutter.»", "«Ich verstehe mich gut mit meinen Mutter.»", "«Ich verstehe gut mit meiner Mutter.»"], answer: 0, explain: "«mit» + dative feminine → «meiner»; and «sich verstehen» needs «mich»." },
    { q: "«Ein guter Freund sollte treu sein.» means…", options: ["A good friend should be loyal.", "A good friend should be funny.", "A good friend is always there.", "My friend is good."], answer: 0, explain: "«treu» = loyal." },
    { q: "«Ich habe eine Cousine, ___ in Wien wohnt.»", options: ["«die»", "«der»", "«das»", "«den»"], answer: 0, explain: "«die Cousine» → relative pronoun «die»." },
    { type: "match", q: "Match the adjective.", pairs: [["«ehrlich»", "honest"], ["«geduldig»", "patient"], ["«unhöflich»", "rude"], ["«selbstbewusst»", "confident"]], explain: "Character adjectives help in conversations." },
    { type: "tf", q: "«Ich kenne ihn seit fünf Jahren» means I knew him five years ago.", answer: false, explain: "«seit» + present = I have known him for five years." }
  ],
  sources: [
    { title: "Leserbrief: Probleme mit meinen Eltern", origin: "Written for this app (Paper 2, Group 3 style).",
      text: "«Liebe Frau Klug, ich bin fünfzehn und habe ein Problem mit meinen Eltern. Sie sind sehr streng. Unter der Woche darf ich abends nicht ausgehen, und am Wochenende muss ich um zehn Uhr zu Hause sein. Alle meine Freunde dürfen bis Mitternacht bleiben! Außerdem finden meine Eltern meinen neuen Freund doof, obwohl sie ihn kaum kennen. Wir streiten uns jeden Tag. Was soll ich machen? Ihre Paula»",
      questions: [
        { q: "What is Paula's problem?", options: ["Her parents are very strict", "Her friends are unkind", "She has no friends", "School is too hard"], answer: 0, explain: "«Sie sind sehr streng»." },
        { q: "When must she be home at weekends?", options: ["At ten o'clock", "At midnight", "At eight", "She can't go out"], answer: 0, explain: "«um zehn Uhr zu Hause sein»." },
        { q: "What do her parents think of her boyfriend?", options: ["They think he's stupid, though they hardly know him", "They like him", "They have never heard of him", "They think he's too old"], answer: 0, explain: "«finden… doof, obwohl sie ihn kaum kennen»." },
        { q: "How often do they argue?", options: ["Every day", "Sometimes", "Never", "At weekends"], answer: 0, explain: "«jeden Tag»." }] }
  ],
  exam: [
    { q: "**Conversation:** «Beschreib deine Familie. Wie verstehst du dich mit deinen Eltern? Was ist ein guter Freund? Was hast du letztes Wochenende mit Freunden gemacht?»", marks: 15, check: true,
      points: ["Family description with character adjectives", "Relationships with reasons («weil», «obwohl»)", "What makes a good friend («Ein guter Freund muss/sollte…»)", "Past tense: last weekend", "A relative clause («der», «die», «das»)", "A comparison («älter als», «so … wie»)", "Opinions developed and justified"],
      model: "«In meiner Familie gibt es fünf Personen. Mein Bruder ist zwei Jahre älter als ich und er ist sehr sportlich. Ich verstehe mich gut mit meiner Mutter, weil sie immer Zeit für mich hat, aber ich streite mich manchmal mit meinem Vater, denn er ist ziemlich streng. Ein guter Freund muss ehrlich und zuverlässig sein. Mein bester Freund, der Ben heißt, hilft mir immer. Letztes Wochenende sind wir zusammen ins Kino gegangen und danach haben wir Pizza gegessen.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-b-self', 'k-me']) },
    { title: "Cases after mit, von and haben", gen: () => D.articles() }
  ],
  words: [
    { w: "hilfsbereit", syl: "hilfs-be-reit", def: "helpful", tip: "**Hilfe** (help) + **bereit** (ready)." },
    { w: "ehrlich", syl: "ehr-lich", def: "honest" },
    { w: "schüchtern", syl: "schüch-tern", def: "shy" },
    { w: "geduldig", syl: "ge-dul-dig", def: "patient" },
    { w: "zuverlässig", syl: "zu-ver-läs-sig", def: "reliable" },
    { w: "großzügig", syl: "groß-zü-gig", def: "generous" },
    { w: "selbstbewusst", syl: "selbst-be-wusst", def: "self-confident", tip: "**selbst** (self) + **bewusst** (aware)." },
    { w: "sich streiten", syl: "sich strei-ten", def: "to argue" },
    { w: "sich verstehen", syl: "sich ver-ste-hen", def: "to get on" },
    { w: "geschieden", syl: "ge-schie-den", def: "divorced" },
    { w: "die Beziehung", syl: "die Be-zie-hung", def: "relationship" },
    { w: "gemeinsam", syl: "ge-mein-sam", def: "together / in common" }
  ]
});

secs.push({
  id: "g-b-home", group: B, icon: "🛋️", title: "Home, chores, colours and clothes",
  notes: [
    { h: "Rooms and furniture",
      list: ["«das Wohnzimmer, das Schlafzimmer, das Badezimmer, die Küche, das Esszimmer, der Keller (cellar), der Dachboden (attic), der Flur (hall)»",
             "«das Sofa, der Sessel (armchair), der Schrank, das Regal (shelf), der Teppich (carpet), der Vorhang (curtain), die Dusche, die Badewanne (bath), der Kühlschrank (fridge), die Waschmaschine, der Herd (cooker)»",
             "Prepositions with the dative for position: «Das Bett steht **neben dem** Fenster.» «**Auf dem** Tisch liegt ein Buch.» «**In der** Ecke ist ein Sessel.»"] },
    { h: "Chores",
      list: ["«Ich räume mein Zimmer auf.» (tidy) «Ich decke den Tisch.» (lay the table) «Ich spüle ab.» (wash up)",
             "«Ich sauge Staub.» (hoover) «Ich mähe den Rasen.» (mow the lawn) «Ich bringe den Müll raus.» (take out the rubbish)",
             "«Ich muss jeden Tag … / Ich helfe nie im Haushalt.» «Ich bekomme zehn Euro Taschengeld pro Woche.» (pocket money)"] },
    { h: "Colours and clothes",
      list: ["«rot, blau, grün, gelb, schwarz, weiß, grau, braun, rosa, lila, orange, hellblau (light blue), dunkelgrün (dark green)»",
             "«das Hemd (shirt), die Hose (trousers), der Rock (skirt), das Kleid (dress), der Pullover, die Jacke, der Mantel (coat), die Schuhe, die Stiefel (boots), die Mütze (hat), der Schal (scarf), die Handschuhe (gloves)»",
             "«Ich trage gern bequeme Kleidung.» – I like wearing comfortable clothes. «Mode ist mir nicht wichtig.» – Fashion isn't important to me.",
             "Adjective endings: «Ich trage **einen** blau**en** Pullover und **eine** schwarz**e** Hose.»"] },
    { h: "Shopping for clothes (role play)",
      list: ["«Ich suche eine Jacke.» «Welche Größe haben Sie?» – What size? «Kann ich sie anprobieren?» – Can I try it on?",
             "«Sie ist zu klein / zu groß / zu teuer.» «Haben Sie das in Blau?» «Ich nehme sie.»"] }
  ],
  cards: [
    { q: "What is «der Kühlschrank»?", a: "fridge ('cool cupboard')" },
    { q: "How do you say: I tidy my room?", a: "«Ich räume mein Zimmer auf.»" },
    { q: "What does «Ich decke den Tisch» mean?", a: "I lay the table." },
    { q: "What is «das Taschengeld»?", a: "pocket money" },
    { q: "What is «die Hose»?", a: "trousers (singular in German!)" },
    { q: "How do you say: Can I try it on?", a: "«Kann ich es / sie / ihn anprobieren?»" },
    { q: "What colour is «lila»?", a: "purple" },
    { q: "«Ich trage einen ___ Mantel.» (schwarz)", a: "«schwarzen»" },
    { q: "What does «Das Bett steht neben dem Fenster» mean?", a: "The bed is next to the window." }
  ],
  quiz: [
    { q: "«Ich bringe den Müll raus.» means…", options: ["I take out the rubbish.", "I bring the shopping in.", "I mow the lawn.", "I do the washing."], answer: 0, explain: "«der Müll» = rubbish." },
    { q: "«Die Hose ist zu teuer.» The trousers are…", options: ["too expensive", "too big", "too short", "too dark"], answer: 0, explain: "«teuer» = expensive." },
    { q: "Which is right?", options: ["«Ich trage ein rotes Hemd.»", "«Ich trage ein roter Hemd.»", "«Ich trage einen roten Hemd.»", "«Ich trage ein rote Hemd.»"], answer: 0, explain: "«das Hemd», accusative after «ein» → «-es»." },
    { type: "match", q: "Match the clothes.", pairs: [["«der Rock»", "skirt"], ["«das Kleid»", "dress"], ["«die Mütze»", "hat"], ["«die Handschuhe»", "gloves"]], explain: "«Handschuhe» = 'hand shoes'!" },
    { type: "tf", q: "«Ich spüle ab» means I wash up.", answer: true, explain: "«abspülen» – separable." }
  ],
  sources: [
    { title: "Wer hilft zu Hause?", origin: "Written for this app.",
      text: "«Bei uns zu Hause hat jeder seine Aufgaben. Mein Vater kocht fast jeden Abend, und meine Mutter macht die Wäsche. Ich muss jeden Tag den Tisch decken und abends abspülen. Mein kleiner Bruder ist erst sechs, deshalb räumt er nur seine Spielsachen auf. Am Samstag sauge ich Staub, und dafür bekomme ich fünfzehn Euro Taschengeld pro Woche. Das finde ich fair! Am meisten hasse ich es, den Müll rauszubringen, weil er so stinkt.»",
      questions: [
        { q: "Who cooks most evenings?", options: ["Father", "Mother", "The writer", "The little brother"], answer: 0, explain: "«Mein Vater kocht fast jeden Abend»." },
        { q: "What does the writer do every day?", options: ["Lays the table and washes up", "Cooks", "Does the washing", "Hoovers"], answer: 0, explain: "«den Tisch decken und abends abspülen»." },
        { q: "How much pocket money does the writer get?", options: ["€15 a week", "€6 a week", "€15 a month", "Nothing"], answer: 0, explain: "«fünfzehn Euro Taschengeld pro Woche»." },
        { q: "Which chore does the writer hate most?", options: ["Taking out the rubbish", "Hoovering", "Washing up", "Laying the table"], answer: 0, explain: "«den Müll rauszubringen, weil er so stinkt»." }] }
  ],
  exam: [
    { q: "**Writing Q3 – email (130–140 words):** Your German penfriend is coming to stay. Write an email describing your house and your room, what you do to help at home, what clothes to bring, and what you will do together.", marks: 25, check: true,
      points: ["Email format: «Liebe/r…», «Bis bald»", "House and room with position prepositions + dative", "Chores with separable verbs", "Clothes with adjective endings and a weather reason", "Future plans with «werden»", "A past event or a conditional for range", "Opinions with «weil», «obwohl», «dass»", "Check verb positions and spelling"],
      model: "«Lieber Jonas, ich freue mich sehr auf deinen Besuch! Wir wohnen in einem Doppelhaus am Stadtrand. Unten gibt es eine große Küche und ein gemütliches Wohnzimmer, und oben sind drei Schlafzimmer. Du wirst in meinem Zimmer schlafen – das Gästebett steht neben dem Fenster. Zu Hause muss ich jeden Abend abspülen und am Wochenende den Rasen mähen, obwohl ich das langweilig finde. Bring bitte eine warme Jacke und feste Schuhe mit, weil es hier im Herbst oft regnet. Am Samstag werden wir nach London fahren, und am Sonntag würde ich gern mit dir Fußball spielen. Letztes Jahr hat mein Cousin uns besucht, und wir hatten viel Spaß. Bis bald! Dein Sam»" }
  ],
  essays: [],
  practice: [
    { title: "Adjective endings", gen: () => D.adjEnding() },
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-b-home']) }
  ],
  words: [
    { w: "das Schlafzimmer", syl: "das Schlaf-zim-mer", def: "bedroom" },
    { w: "der Kühlschrank", syl: "der Kühl-schrank", def: "fridge" },
    { w: "der Schrank", syl: "der Schrank", def: "wardrobe / cupboard" },
    { w: "aufräumen", syl: "auf-räu-men", def: "to tidy" },
    { w: "abspülen", syl: "ab-spü-len", def: "to wash up" },
    { w: "das Taschengeld", syl: "das Ta-schen-geld", def: "pocket money", tip: "**Tasche** (pocket) + **Geld** (money)." },
    { w: "die Kleidung", syl: "die Klei-dung", def: "clothes" },
    { w: "die Hose", syl: "die Ho-se", def: "trousers" },
    { w: "das Kleid", syl: "das Kleid", def: "dress" },
    { w: "die Größe", syl: "die Grö-ße", def: "size" },
    { w: "anprobieren", syl: "an-pro-bie-ren", def: "to try on" },
    { w: "bequem", syl: "be-quem", def: "comfortable", tip: "**qu** = kv." }
  ]
});

secs.push({
  id: "g-b-leisure", group: B, icon: "🎸", title: "Leisure, sport and holidays",
  notes: [
    { h: "Hobbies and sport",
      list: ["«Ich spiele Klavier (piano) / Schlagzeug (drums) / Geige (violin).» «Ich bin Mitglied in einem Verein.» – I'm a member of a club.",
             "«Ich treibe gern Sport.» «Ich gehe joggen / reiten (riding) / segeln (sailing) / klettern (climbing) / Ski fahren.»",
             "«Ich interessiere mich für Musik.» – I'm interested in music. «Ich sammle Briefmarken.»",
             "«Seit drei Jahren spiele ich in einer Mannschaft.» – For three years I've played in a team."] },
    { h: "Media",
      list: ["«Ich sehe gern Krimis (crime dramas), Komödien, Dokumentarfilme, Zeichentrickfilme (cartoons).»",
             "«Ich höre lieber Popmusik als Klassik.» «Mein Lieblingssänger ist…»",
             "«Ich habe neulich einen tollen Film gesehen. Es ging um…» – I recently saw… It was about…"] },
    { h: "Holidays",
      list: ["Accommodation: «im Hotel, in einer Jugendherberge (youth hostel), auf einem Campingplatz, in einer Ferienwohnung (holiday flat)»",
             "«Wir haben in einem Hotel direkt am Strand übernachtet.»",
             "«Ich habe mich gesonnt / gefaulenzt (lazed) / Sehenswürdigkeiten besichtigt (went sightseeing) / Souvenirs gekauft.»",
             "Something went wrong: «Leider habe ich meinen Pass verloren.» «Das Essen war ekelhaft.» «Es hat die ganze Zeit geregnet.»",
             "Imperfect for description: «Das Hotel **war** schmutzig und es **gab** keinen Pool.»"] },
    { h: "Ideal holiday",
      list: ["«Mein Traumurlaub wäre in Kanada.» «Ich würde gern in einem Luxushotel wohnen.»",
             "«Wenn ich viel Geld hätte, würde ich eine Weltreise machen.»"] }
  ],
  cards: [
    { q: "What is «die Jugendherberge»?", a: "youth hostel" },
    { q: "How do you say: I'm interested in sport?", a: "«Ich interessiere mich für Sport.»" },
    { q: "What does «Ich bin Mitglied in einem Verein» mean?", a: "I'm a member of a club." },
    { q: "What does «Sehenswürdigkeiten besichtigen» mean?", a: "to go sightseeing" },
    { q: "What is «die Mannschaft»?", a: "team" },
    { q: "How do you say: It rained the whole time?", a: "«Es hat die ganze Zeit geregnet.»" },
    { q: "How do you say: My dream holiday would be in Japan?", a: "«Mein Traumurlaub wäre in Japan.»" },
    { q: "What is «das Klavier»?", a: "piano" },
    { q: "What does «es gab» mean?", a: "there was / there were" }
  ],
  quiz: [
    { q: "«Wir haben auf einem Campingplatz übernachtet.» Where did they stay?", options: ["On a campsite", "In a hotel", "In a youth hostel", "With friends"], answer: 0, explain: "«übernachten» = to stay the night." },
    { q: "«Leider habe ich meinen Pass verloren.» What happened?", options: ["Lost passport", "Missed the bus", "Got ill", "Lost luggage"], answer: 0, explain: "«verlieren → verloren»." },
    { q: "Which is right?", options: ["«Wenn ich reich wäre, würde ich nach Australien fliegen.»", "«Wenn ich reich bin, würde ich nach Australien fliegen.»", "«Wenn ich wäre reich, würde ich nach Australien fliegen.»", "«Wenn ich reich wäre, ich würde nach Australien fliegen.»"], answer: 0, explain: "«wenn» clause with verb at end, then verb-comma-verb." },
    { type: "match", q: "Match the activity.", pairs: [["«reiten»", "horse riding"], ["«segeln»", "sailing"], ["«klettern»", "climbing"], ["«faulenzen»", "lazing about"]], explain: "Leisure verbs." },
    { type: "tf", q: "«Ich interessiere mich für…» is reflexive.", answer: true, explain: "«sich interessieren für» + accusative." }
  ],
  sources: [
    { title: "Mein schrecklicher Urlaub", origin: "Written for this app (Paper 2, Group 6 style).",
      text: "«Letzten Sommer bin ich mit meinen Eltern nach Italien geflogen. Schon am Flughafen gab es Probleme: Unser Flug hatte drei Stunden Verspätung. Das Hotel sah im Internet wunderschön aus, aber in Wirklichkeit war es alt und schmutzig, und der Pool war geschlossen! Am zweiten Tag habe ich mir beim Fußballspielen am Strand den Fuß verletzt und musste ins Krankenhaus. Trotzdem war nicht alles schlecht: Das Essen war fantastisch, und wir haben in Rom viele Sehenswürdigkeiten besichtigt. Nächstes Jahr fahren wir aber lieber nach Schottland!»",
      questions: [
        { q: "What was the first problem?", options: ["The flight was three hours late", "They lost their passports", "The hotel was full", "It rained"], answer: 0, explain: "«Unser Flug hatte drei Stunden Verspätung»." },
        { q: "What was the hotel really like?", options: ["Old and dirty with the pool closed", "Beautiful", "Modern but noisy", "Far from the beach"], answer: 0, explain: "«alt und schmutzig, und der Pool war geschlossen»." },
        { q: "Why did the writer go to hospital?", options: ["Hurt a foot playing football", "Food poisoning", "Sunburn", "Fell in the pool"], answer: 0, explain: "«den Fuß verletzt»." },
        { q: "What was good?", options: ["The food and sightseeing in Rome", "The hotel", "The flight", "The weather"], answer: 0, explain: "«Das Essen war fantastisch… in Rom viele Sehenswürdigkeiten»." }] }
  ],
  exam: [
    { q: "**Writing Q3 – blog (130–140 words):** «Meine Ferien». Write about a holiday you went on, what you did, what went well or badly, and your ideal holiday.", marks: 25, check: true,
      points: ["Where, when, who with, how you travelled (perfect)", "Accommodation and description (imperfect: «war», «gab»)", "Activities with a range of verbs", "Something that went wrong", "Opinions with reasons", "Ideal holiday with conditional («würde», «wäre», «hätte»)", "A «wenn» clause or «um … zu»", "Accurate word order throughout"],
      model: "«Letzten Sommer bin ich mit meiner Familie nach Österreich gefahren. Wir haben zwei Wochen in einer Ferienwohnung in den Bergen übernachtet. Die Wohnung war klein, aber gemütlich, und vom Balkon gab es einen tollen Blick auf die Berge. Jeden Tag sind wir gewandert oder geschwommen, und einmal sind wir mit dem Boot über den See gefahren. Leider hat es am letzten Tag stark geregnet, und wir sind alle nass geworden! Trotzdem war es der beste Urlaub meines Lebens, weil ich so viel Zeit mit meiner Familie verbracht habe. Mein Traumurlaub wäre eine Reise nach Japan. Wenn ich genug Geld hätte, würde ich Tokio besuchen, um die Kultur kennenzulernen und das Essen zu probieren.»" }
  ],
  essays: [],
  practice: [
    { title: "Imperfect (war, hatte, fuhr…)", gen: () => D.imperfect() },
    { title: "Perfect tense", gen: () => D.perfect() },
    { title: "Conditional (würde)", gen: () => D.future(true) },
    { title: "Words: what does it mean?", gen: () => D.meaning(['g-b-leisure', 'k-free', 'k-holidays']) }
  ],
  words: [
    { w: "der Verein", syl: "der Ver-ein", def: "club" },
    { w: "die Mannschaft", syl: "die Mann-schaft", def: "team" },
    { w: "das Mitglied", syl: "das Mit-glied", def: "member" },
    { w: "das Klavier", syl: "das Kla-vier", def: "piano" },
    { w: "die Jugendherberge", syl: "die Ju-gend-her-ber-ge", def: "youth hostel", tip: "**Jugend** (youth) + **Herberge** (shelter)." },
    { w: "übernachten", syl: "ü-ber-nach-ten", def: "to stay the night" },
    { w: "die Sehenswürdigkeit", syl: "die Se-hens-wür-dig-keit", def: "sight / tourist attraction", tip: "'worth seeing'." },
    { w: "der Flughafen", syl: "der Flug-ha-fen", def: "airport", tip: "**Flug** (flight) + **Hafen** (harbour)." },
    { w: "verloren", syl: "ver-lo-ren", def: "lost" },
    { w: "leider", syl: "lei-der", def: "unfortunately" },
    { w: "trotzdem", syl: "trotz-dem", def: "nevertheless / even so" },
    { w: "der Traumurlaub", syl: "der Traum-ur-laub", def: "dream holiday" }
  ]
});

})(window.SUBJECT.parts[1].sections);
