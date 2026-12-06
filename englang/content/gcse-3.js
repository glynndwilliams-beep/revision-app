/* English Language – GCSE (Edexcel IGCSE 4EA1), part 3: imaginative writing (Paper 2 Section B) and accuracy (AO5). */
(function (secs) {
const WR = "Paper 2: Imaginative writing";

secs.push({
  id: "g-imaginative", group: WR, icon: "🌌", title: "Imaginative writing",
  notes: [
    { h: "The task",
      p: ["Paper 2, Section B: **one** task from a **choice of three**, **30 marks**, about **45 minutes**.",
          "The three types are usually: “**Write about a time when…**” (a personal story, real or invented), “**Write a story with the title…**”, and a story or description based on **an image** printed in the paper."],
      tip: "Choose the task you can picture most clearly in the first minute – not the one that sounds cleverest." },
    { h: "How it is marked",
      list: ["**AO4 – 18 marks**: an imaginative, well-crafted piece; a clear, consistent **voice**; a deliberate **structure**; vivid, controlled **description**.",
             "**AO5 – 12 marks**: ambitious vocabulary, sentence variety, paragraphing, and accurate spelling, punctuation and grammar.",
             "Top answers are **“compelling”** and **“controlled”** – the reader feels the writer chose every word."] },
    { h: "Plan a small story",
      list: ["**One** main event, **one** main setting, **one or two** characters. Short time span – an hour, an afternoon.",
             "Five-part plan: **Hook → Build → Turning point → Climax → Resolution** (or an open, reflective ending).",
             "Decide the **viewpoint**: first person (“I”) is easiest for a “time when…” task.",
             "Pick a **motif** – an object, colour or sound that comes back at the start and the end (cyclical structure)."],
      tip: "Too much plot is the commonest mistake. Slow down, zoom in on moments." },
    { h: "Make it vivid",
      list: ["**Show, don’t tell**: not “I was scared” but “My hands wouldn’t stop shaking around the strap of my bag.”",
             "**All five senses**, not just sight.",
             "**Figurative language** used sparingly and freshly: a simile, a metaphor, personification.",
             "**Sentence variety**: a one-word sentence or a one-line paragraph for impact. Start sentences in different ways (an -ing word, an adverb, a prepositional phrase).",
             "**Pathetic fallacy**: the weather reflects the mood.",
             "A little **dialogue** (set out correctly) – but not pages of it."] },
    { h: "Openings and endings",
      list: ["Open **in the middle of the action**, with dialogue, a striking description, or a mysterious single line.",
             "Avoid: “One day I woke up…” and “…and then I woke up and it was all a dream.”",
             "End with **reflection** (what the narrator learned), a **cyclical** return to the opening image, or a quiet **twist**."] }
  ],
  cards: [
    { q: "How many marks is Paper 2 Section B?", a: "30 (about 45 minutes)." },
    { q: "How many tasks do you choose from?", a: "One from a choice of three." },
    { q: "Name the three usual types of task.", a: "“Write about a time when…”, “Write a story with the title…”, a story based on an image." },
    { q: "AO4 and AO5 marks for imaginative writing?", a: "AO4: 18. AO5: 12." },
    { q: "What does “show, don’t tell” mean?", a: "Show feelings through actions, body language and details rather than naming them." },
    { q: "What is pathetic fallacy?", a: "Weather or setting that reflects a character’s mood." },
    { q: "What is a cyclical structure?", a: "The ending returns to an image or idea from the opening." },
    { q: "Commonest mistake in story writing?", a: "Too much plot – rushing through events instead of zooming in." }
  ],
  quiz: [
    { q: "Which sentence SHOWS rather than tells?", options: ["My knees locked and the words dried in my mouth.", "I was really nervous.", "I felt very scared indeed.", "It was a nervous time."], answer: 0, explain: "Physical details let the reader feel it." },
    { q: "Which opening is strongest?", options: ["“Don’t look down,” Dad said. So, of course, I did.", "One day I woke up and had breakfast.", "This is a story about a time I was scared.", "Once upon a time there was a boy."], answer: 0, explain: "Dialogue and humour drop us into the action." },
    { q: "Which ending should you avoid?", options: ["…and then I woke up. It was all a dream.", "Ending with what the narrator learned", "Returning to the opening image", "A quiet, surprising last line"], answer: 0, explain: "Examiners find it a let-down." },
    { type: "tf", q: "A good story should cover as many events as possible.", answer: false, explain: "One event, told in detail, scores higher." },
    { type: "match", q: "Match the technique to the example.", pairs: [["Pathetic fallacy", "The sky sulked, grey and heavy."], ["One-word sentence", "Silence."], ["Sensory detail", "The smell of burnt sugar clung to the air."], ["Personification", "The wind clawed at the windows."]], explain: "Use a range, but don’t overdo them." },
    { q: "How long should you plan?", options: ["About 5 minutes", "No time at all", "20 minutes", "Half the exam"], answer: 0, explain: "A short plan keeps the story controlled." }
  ],
  sources: [
    { title: "Model opening: “Write about a time when you were lost”", origin: "Written for this app.",
      text: "The map had seemed so simple in the café. A thin blue line, a bridge, a church with a pointed roof: twenty minutes, Mum had said, no more.\n\nForty minutes later, the blue line had vanished. The streets narrowed and leaned towards each other, their shutters closed like tired eyes. Somewhere a dog barked once, then thought better of it.\n\nI checked my phone. One bar of battery. Then none.\n\nI told myself not to panic. I told myself several times, in fact, which is how I knew I was panicking. My trainers slapped on the cobbles, too loud, and every corner I turned showed me the same peeling blue door, as if the town were quietly laughing at me.",
      questions: [
        { q: "How does the opening create interest?", options: ["It contrasts the simple plan with what went wrong", "It describes the narrator’s breakfast", "It begins with a list of facts", "It tells us the ending"], answer: 0, explain: "“twenty minutes… no more” → “Forty minutes later”." },
        { q: "What is the effect of “One bar of battery. Then none.”?", options: ["Short sentences build tension as hope runs out", "They give technical information", "They slow the story down", "They are a mistake"], answer: 0, explain: "Minor sentences – sharp and dramatic." },
        { q: "“I told myself several times, in fact, which is how I knew I was panicking.” What does this show?", options: ["Humour and self-awareness – showing panic rather than just stating it", "The narrator is calm", "The narrator is lying", "Nothing"], answer: 0, explain: "A distinctive, believable voice." },
        { q: "Which technique is “shutters closed like tired eyes”?", options: ["Simile and personification", "Alliteration", "Statistic", "Rhetorical question"], answer: 0, explain: "The town seems sleepy and unwelcoming." }] }
  ],
  exam: [
    { q: "**Write about a time when you, or someone you know, faced a challenge.** Your response could be real or imagined.", marks: 30, check: true,
      points: ["A single, clear challenge with a short time span", "Engaging opening – in the action, dialogue or a striking image", "First-person voice that feels real", "Structure: build-up, turning point, climax, reflection", "Show feelings through body language and senses", "Varied sentences, including short ones for tension", "Figurative language used freshly", "Reflective or cyclical ending", "Accurate punctuation, including dialogue; proofread"],
      model: "Plan: the night before a swimming gala → standing on the block, the noise of the pool → a bad start, swallowing water → the turn, a voice in the crowd → touching the wall, not first but proud. End by returning to the smell of chlorine from the opening." },
    { q: "**Write a story with the title ‘The Door’.**", marks: 30, check: true,
      points: ["A clear, imaginative interpretation of the title", "The door as a motif – opening and ending", "Atmosphere: setting, senses, pathetic fallacy", "Suspense – delay what is behind the door", "Small cast, short time span", "Controlled structure with a turning point", "Ambitious, precise vocabulary", "Accurate spelling, punctuation and paragraphing"],
      model: "The door could be literal (a locked room in grandmother’s house) or symbolic (a new school, a decision). Hold back what is behind it until the climax." },
    { q: "**Look at an image of a lonely lighthouse in a storm. Write a story that begins or ends with this scene.**", marks: 30, check: true,
      points: ["Use details from the image, then go beyond them", "Pathetic fallacy – the storm reflects the mood", "Senses: salt, spray, the roar of waves, the beam of light", "A character with a reason to be there", "Tension and a turning point", "Ending that links back to the lighthouse", "Range of sentence types and punctuation"],
      model: "Begin with the beam sweeping the water, then rewind to explain why the narrator is there – a cyclical structure." }
  ],
  essays: [
    { q: "Plan a story: ‘Write about a time when you were lost.’", badge: "Paper 2 · Section B",
      paras: [
        { label: "Opening",
          point: ["Start just before things go wrong, with a hint of overconfidence.", "Start with waking up that morning.", "Explain what being lost means."],
          evidence: ["“The map had seemed so simple in the café… twenty minutes, Mum had said, no more.”", "“I woke up at seven and brushed my teeth.”", "“Being lost is when you don’t know where you are.”"],
          explain: ["Dramatic irony: the reader senses trouble ahead, which builds tension straight away.", "This tells the reader the time.", "This defines the word."] },
        { label: "Turning point",
          point: ["Zoom in on the moment hope runs out, using short sentences.", "List every street the narrator walked down.", "Describe the whole town’s history."],
          evidence: ["“I checked my phone. One bar of battery. Then none.”", "“I went down Main Street, then Park Road, then High Street…”", "“The town was built in 1500.”"],
          explain: ["Short sentences slow the pace and make the reader feel the narrator’s rising panic.", "This shows the route.", "This gives facts about the town."] },
        { label: "Ending",
          point: ["End with reflection and a link back to the opening.", "End with “and then I woke up”.", "End by saying the story is over."],
          evidence: ["“Mum folded the map and handed it to me. ‘Twenty minutes,’ she said. I didn’t believe her – and I didn’t let go of her hand.”", "“It was all a dream.”", "“The End.”"],
          explain: ["Returning to the map and “twenty minutes” gives a satisfying cyclical shape, and the final detail shows the narrator’s feelings without stating them.", "This explains it wasn’t real.", "This tells the reader to stop."] }
      ] }
  ],
  words: [
    { w: "silhouette", syl: "sil-hou-ette", say: "sil, oo, et", def: "A dark outline against a light background.", tip: "**sil** + **hou** + **ette**." },
    { w: "atmosphere", syl: "at-mos-phere", say: "at, muss, fear", def: "The mood of a place.", tip: "**ph** = f." },
    { w: "anticipation", syl: "an-tic-i-pa-tion", say: "an, tiss, ih, pay, shun", def: "Excited or nervous waiting.", tip: "**anti** + **cip** + **ation**." },
    { w: "desperately", syl: "des-per-ate-ly", say: "dess, prut, lee", def: "In a hopeless, urgent way.", tip: "Remember the **a**: desper**a**tely." },
    { w: "eerie", syl: "ee-rie", say: "ear, ee", def: "Strange and frightening.", tip: "**ee** + **rie**." },
    { w: "exhilarating", syl: "ex-hil-a-rat-ing", say: "ig, zil, uh, ray, ting", def: "Very exciting.", tip: "Silent **h**: ex**h**ilarating." }
  ]
});

secs.push({
  id: "g-spag", group: WR, icon: "✔️", title: "Accuracy: spelling, punctuation and grammar",
  notes: [
    { h: "Why it matters",
      p: ["**AO5** is worth **18 marks** in Paper 1 writing and **12 marks** in Paper 2 writing – **30 of the 75 writing marks**. Accuracy and range both count.",
          "You don’t need perfect spelling to do well, but you do need **secure sentence punctuation** (full stops in the right places) and a **range** of punctuation and vocabulary."],
      tip: "Leave **5 minutes** at the end of each writing task to proofread. It is the quickest way to gain marks." },
    { h: "Sentence boundaries",
      list: ["**Comma splice** (a common error): “I went outside, it was raining.” ✗",
             "Fix with a full stop: “I went outside. It was raining.”",
             "Or a semicolon: “I went outside; it was raining.”",
             "Or a connective: “When I went outside, it was raining.”"] },
    { h: "A range of punctuation",
      list: ["**Semicolon ;** joins two closely linked sentences: “The room was silent; nobody moved.”",
             "**Colon :** introduces an explanation or list: “There was only one problem: the door was locked.”",
             "**Dash –** adds a dramatic pause: “I opened the box – it was empty.”",
             "**Brackets ( )** add an aside: “My brother (who is never wrong) disagreed.”",
             "**Apostrophes**: possession (the dog’s bowl, the dogs’ bowls) and contraction (don’t, it’s = it is). **its** = belonging to it."] },
    { h: "Spellings to check",
      list: ["**their / there / they’re**; **your / you’re**; **to / too / two**; **where / were / wear**.",
             "**affect** (verb) / **effect** (noun); **practice** (noun) / **practise** (verb).",
             "Commonly misspelt: *necessary, definitely, separate, embarrass, environment, beginning, believe, occasionally, accommodation, rhythm*.",
             "If you aren’t sure of an ambitious word, **choose another** you can spell."] },
    { h: "Proofreading routine",
      list: ["Read slowly, in your head, as if reading aloud – you hear missing words.",
             "Check every sentence ends with a full stop – look for comma splices.",
             "Check capital letters for names and “I”.",
             "Check your own **personal tricky words** (the ones you always get wrong).",
             "Neat corrections are fine: cross out with one line."] }
  ],
  cards: [
    { q: "How many AO5 marks in total across both writing tasks?", a: "30 (18 in Paper 1 + 12 in Paper 2)." },
    { q: "What is a comma splice?", a: "Joining two sentences with only a comma." },
    { q: "Three ways to fix a comma splice?", a: "A full stop, a semicolon, or a connective." },
    { q: "What does a colon do?", a: "Introduces an explanation or a list." },
    { q: "it’s or its: “The cat licked ___ paw.”", a: "its (belonging to it). it’s = it is." },
    { q: "affect or effect: “The weather had a big ___.”", a: "effect (noun)." },
    { q: "How long to proofread?", a: "About 5 minutes per writing task." }
  ],
  quiz: [
    { q: "Which is a comma splice?", options: ["The bell rang, everyone ran outside.", "The bell rang. Everyone ran outside.", "When the bell rang, everyone ran outside.", "The bell rang; everyone ran outside."], answer: 0, explain: "Two sentences joined by just a comma." },
    { q: "Which is correct?", options: ["They’re leaving their bags over there.", "There leaving they’re bags over their.", "Their leaving there bags over they’re.", "They’re leaving there bags over their."], answer: 0, explain: "they’re = they are; their = belonging to them; there = place." },
    { q: "Which uses a colon correctly?", options: ["I had one wish: to go home.", "I had: one wish to go home.", "I: had one wish to go home.", "I had one: wish to go home."], answer: 0, explain: "The colon introduces the explanation." },
    { q: "Which is spelt correctly?", options: ["definitely", "definately", "defiantly", "definitly"], answer: 0, explain: "It contains the word **finite**." },
    { type: "tf", q: "“The dogs bowl” needs an apostrophe: “the dog’s bowl”.", answer: true, explain: "Possession needs an apostrophe." },
    { type: "match", q: "Match the punctuation to its job.", pairs: [["Semicolon", "joins two linked sentences"], ["Colon", "introduces an explanation or list"], ["Dash", "adds a dramatic pause"], ["Brackets", "add an extra aside"]], explain: "Use a range in your writing." }
  ],
  sources: [
    { title: "Proofread this paragraph", origin: "Written for this app – it contains 8 errors.",
      text: "Its never easy to start at a new school, I remember my first day definately. The corridor’s seemed endless and their was a strange smell of polish. My bag felt to heavy and I didnt know anyone. Then a boy called sam asked if I was lost.",
      questions: [
        { q: "What is wrong with “Its never easy”?", options: ["It needs an apostrophe: It’s (it is)", "Nothing", "It needs a capital E", "“never” is misspelt"], answer: 0, explain: "It’s = it is." },
        { q: "How should you fix “…a new school, I remember…”?", options: ["Full stop or semicolon – it is a comma splice", "Add another comma", "Remove “I”", "It is correct"], answer: 0, explain: "Two sentences need more than a comma." },
        { q: "Which spelling is wrong?", options: ["definately → definitely", "remember", "strange", "polish"], answer: 0, explain: "de**finite**ly." },
        { q: "What is wrong with “corridor’s”?", options: ["It is a plural, not possession – no apostrophe", "It needs two apostrophes", "It should be corridores", "Nothing"], answer: 0, explain: "corridors." },
        { q: "Which other errors are there?", options: ["their → there, to → too, didnt → didn’t, sam → Sam", "only “Then”", "“boy” should be capital", "none"], answer: 0, explain: "Eight errors in all." }] }
  ],
  exam: [
    { q: "**Rewrite this paragraph correctly.** “Its never easy to start at a new school, I remember my first day definately. The corridor’s seemed endless and their was a strange smell of polish. My bag felt to heavy and I didnt know anyone. Then a boy called sam asked if I was lost.”", marks: 8, check: true,
      points: ["It’s never easy", "school. I remember (or school; I remember)", "definitely", "corridors", "there was", "too heavy", "didn’t", "Sam"],
      model: "It’s never easy to start at a new school. I remember my first day definitely. The corridors seemed endless and there was a strange smell of polish. My bag felt too heavy and I didn’t know anyone. Then a boy called Sam asked if I was lost." }
  ],
  essays: [],
  words: [
    { w: "necessary", syl: "nec-es-sar-y", say: "ness, uh, sair, ee", def: "Needed.", tip: "One **c**ollar, two **s**leeves." },
    { w: "separate", syl: "sep-a-rate", say: "sep, uh, rut", def: "Apart.", tip: "There’s **a rat** in sep**a rat**e." },
    { w: "embarrass", syl: "em-bar-rass", say: "em, ba, russ", def: "Make someone feel awkward.", tip: "Double **rr**, double **ss**." },
    { w: "environment", syl: "en-vi-ron-ment", say: "en, vy, run, ment", def: "The surroundings; the natural world.", tip: "**environ** + **ment** – don’t miss the **n**." },
    { w: "occasionally", syl: "oc-ca-sion-al-ly", say: "uh, kay, zhun, uh, lee", def: "Sometimes.", tip: "Double **cc**, one **s**, double **ll**." },
    { w: "rhythm", syl: "rhy-thm", say: "rith, um", def: "A regular pattern of beats.", tip: "**R**hythm **H**elps **Y**our **T**wo **H**ips **M**ove." }
  ]
});

})(window.SUBJECT.parts[1].sections);
