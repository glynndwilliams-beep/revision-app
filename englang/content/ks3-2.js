/* English Language – Year 9 (KS3), part 2: writing skills (sentences, punctuation, spelling, persuasive,
   descriptive and narrative writing). Practice texts were written for this app. */
(function (secs) {
const G = "Writing skills";

/* ---------------------------------------------------------------- 6 */
secs.push({
  id: "k-sentences", group: G, icon: "✏️", title: "Sentences and punctuation",
  notes: [
    { h: "Three kinds of sentence",
      list: ["**Simple** – one main clause (one idea with a verb): “The dog barked.”",
             "**Compound** – two main clauses joined by *and, but, or, so*: “The dog barked, but nobody came.”",
             "**Complex** – a main clause plus a **subordinate clause** that can’t stand alone, often starting with *because, when, although, if, while, as*: “Although the dog barked all night, nobody came.”"],
      tip: "Examiners reward **variety**. Mix short simple sentences with longer complex ones." },
    { h: "Sentence openers",
      list: ["Don’t start every sentence with “I” or “The”. Try:",
             "an **-ing** word: “Shivering, I pulled my coat tighter.”",
             "an **-ly** word: “Slowly, the door creaked open.”",
             "a **preposition**: “Beneath the bridge, the water churned.”",
             "a **subordinate clause**: “When the bell rang, everyone froze.”",
             "a **single word** or short phrase: “Silence.”"] },
    { h: "Punctuation that lifts your marks",
      list: ["**Full stop** – ends a sentence. Never join two sentences with only a comma (that’s a **comma splice**).",
             "**Comma** – separates items in a list, and marks off an opening clause or phrase.",
             "**Semicolon ( ; )** – joins two closely linked sentences: “It was late; the streets were empty.”",
             "**Colon ( : )** – introduces a list or an explanation: “I had one aim: escape.”",
             "**Dash ( – )** – adds a dramatic aside or a pause: “It was there – watching.”",
             "**Brackets** – add extra information (like this).",
             "**Question and exclamation marks** – use them, but don’t overuse “!”."] },
    { h: "Apostrophes",
      list: ["**Omission** (missing letters): *do not → don’t, it is → it’s, they are → they’re*.",
             "**Possession** (belonging): *the dog’s bone* (one dog), *the dogs’ bones* (more than one dog).",
             "**its / it’s**: *it’s* = it is. *its* = belonging to it (“The cat licked its paw”).",
             "Never use an apostrophe for a simple plural: *apples*, not *apple’s*."] },
    { h: "Checking your work",
      p: ["Save five minutes to **proofread**. Read your work as if you are reading it aloud in your head – a missing full stop is easier to hear than to see.",
          "Check: full stops and capital letters, commas splicing sentences together, apostrophes, and your personal tricky spellings."] }
  ],
  cards: [
    { q: "What is a simple sentence?", a: "One main clause – one idea with a verb." },
    { q: "What is a compound sentence?", a: "Two main clauses joined by and, but, or, so." },
    { q: "What is a complex sentence?", a: "A main clause plus a subordinate clause (because, when, although…)." },
    { q: "What is a comma splice?", a: "Wrongly joining two sentences with only a comma." },
    { q: "What does a semicolon do?", a: "Joins two closely linked sentences." },
    { q: "What does a colon do?", a: "Introduces a list or an explanation." },
    { q: "it’s or its: “The bird flapped ___ wings.”", a: "its (belonging to it)." },
    { q: "Where does the apostrophe go: the books of the girls?", a: "The girls’ books." },
    { q: "Give three different sentence openers.", a: "An -ing word, an -ly word, a preposition, a subordinate clause, a single word." }
  ],
  quiz: [
    { q: "Which is a COMPLEX sentence?", options: ["Although it was raining, we went outside.", "It was raining.", "It was raining and we went outside.", "Rain!"], answer: 0, explain: "“Although it was raining” is a subordinate clause." },
    { q: "Which sentence has a COMMA SPLICE?", options: ["It was late, I went home.", "It was late, so I went home.", "It was late; I went home.", "It was late. I went home."], answer: 0, explain: "Two sentences joined only by a comma." },
    { q: "Which is correct?", options: ["It’s raining and the dog wants its dinner.", "Its raining and the dog wants it’s dinner.", "It’s raining and the dog wants it’s dinner.", "Its raining and the dog wants its dinner."], answer: 0, explain: "It’s = it is; its = belonging to it." },
    { q: "Which punctuation best fits: “I had one goal ___ to win.”", options: ["a colon", "a question mark", "an apostrophe", "brackets"], answer: 0, explain: "A colon introduces the explanation." },
    { type: "tf", q: "“Apple’s for sale” uses the apostrophe correctly.", answer: false, explain: "Plurals don’t need apostrophes: apples." },
    { type: "match", q: "Match the opener to its type.", pairs: [["Trembling,", "-ing word"], ["Silently,", "-ly word"], ["Under the stairs,", "preposition"], ["As the sun rose,", "subordinate clause"]], explain: "Varied openers make writing more interesting." },
    { q: "The players’ boots were muddy. How many players?", options: ["More than one", "One", "None", "You can’t tell"], answer: 0, explain: "The apostrophe after the s shows a plural owner." }
  ],
  sources: [
    { title: "Practice: Fix the paragraph", origin: "A paragraph with mistakes, written for this app.",
      text: "the bus was late again, I stood at the stop for twenty minutes. its always the same on a monday. When it finally arrived it was packed, there wasnt a single seat. I squeezed in next to a man with a huge umbrella it dripped all over my shoes.",
      questions: [
        { q: "How should the first sentence be fixed?", options: ["The bus was late again. I stood at the stop for twenty minutes.", "the bus was late again, I stood at the stop for twenty minutes.", "The bus was late again I stood at the stop for twenty minutes.", "The bus, was late again, I stood at the stop."], answer: 0, explain: "Capital letter, and a full stop instead of the comma splice." },
        { q: "“its always the same on a monday” should be…", options: ["It’s always the same on a Monday.", "Its always the same on a monday.", "It’s always the same on a monday.", "Its’ always the same on a Monday."], answer: 0, explain: "It’s = it is; days of the week need capitals." },
        { q: "Which word needs an apostrophe?", options: ["wasnt → wasn’t", "shoes → shoe’s", "seat → seat’s", "minutes → minute’s"], answer: 0, explain: "wasn’t = was not." }],
      ask: { q: "Rewrite the whole paragraph correctly.", model: "The bus was late again. I stood at the stop for twenty minutes. It’s always the same on a Monday. When it finally arrived, it was packed; there wasn’t a single seat. I squeezed in next to a man with a huge umbrella, which dripped all over my shoes." } }
  ],
  exam: [
    { q: "Write **three sentences** about a busy railway station: one **simple**, one **compound** and one **complex**. Start each one differently.", marks: 3,
      points: ["Simple: one main clause", "Compound: two clauses joined by and / but / so", "Complex: includes a subordinate clause (when, although, as…)", "Three different openers"],
      model: "Simple: “The station roared.” Compound: “Trains screeched into the platforms and crowds surged towards the doors.” Complex: “As the clock struck six, a thousand commuters began their journey home.”" }
  ],
  essays: [],
  words: [
    { w: "sentence", syl: "sen-tence", say: "sen, tence", def: "A complete unit of meaning.", tip: "**sen** + **ten** + **ce**." },
    { w: "apostrophe", syl: "a-pos-tro-phe", say: "uh, poss, truh, fee", def: "The ’ mark.", tip: "Ends **-phe** but says “fee”." },
    { w: "semicolon", syl: "sem-i-co-lon", say: "sem, ee, coe, lun", def: "The ; mark.", tip: "**semi** + **colon**." },
    { w: "punctuation", syl: "punc-tu-a-tion", say: "punk, choo, ay, shun", def: "Marks like . , ; : ! ?", tip: "**punc** + **tu** + **ation**." },
    { w: "clause", syl: "clause", say: "claws", def: "A group of words with a verb.", tip: "Not “claws”: **c-l-a-u-s-e**." },
    { w: "grammar", syl: "gram-mar", say: "gram, uh", def: "The rules of a language.", tip: "Ends **-mar**, not -mer: gram**mar**." }
  ]
});

/* ---------------------------------------------------------------- 7 */
secs.push({
  id: "k-spelling", group: G, icon: "🔤", title: "Spelling strategies",
  notes: [
    { h: "Spelling counts",
      p: ["In every GCSE writing task, part of the mark is for **spelling, punctuation and grammar** (AO5). The good news: you don’t need perfect spelling – you need **accurate spelling of the words you use most**, and the confidence to use ambitious words too.",
          "Examiners reward ambitious vocabulary even if a hard word is slightly misspelt. Don’t play safe with boring words."],
      tip: "Make a **personal list** of the 10 words you get wrong most often and practise them in the Key words tab of each topic." },
    { h: "Strategies that work",
      list: ["**Chunking** – split the word into syllables: *rep-e-ti-tion*, *def-in-ite-ly*.",
             "**Say it as it’s spelt** – “Wed-nes-day”, “bus-i-ness”, “Feb-ru-ary”.",
             "**Words within words** – there’s *a rat* in *separate*, *a piece of pie*, *finite* in *definite*.",
             "**Mnemonics** – *necessary*: one **c**ollar, two **s**leeves. *Rhythm* Helps Your Two Hips Move.",
             "**Word families** – *sign, signal, signature* share the silent *g*.",
             "**Look – Say – Cover – Write – Check** – the Key words tab works like this."] },
    { h: "Useful rules",
      list: ["**i before e except after c** (when the sound is “ee”): *believe, receive*. (Watch out: *weird, seize*.)",
             "**Plurals**: most add *-s*; words ending *s, x, ch, sh* add *-es* (*boxes, churches*); consonant + *y* → *-ies* (*city → cities*).",
             "**Adding -ing / -ed**: short vowel + one consonant → double it (*run → running*, *stop → stopped*). Drop the final *e* (*make → making*).",
             "**-ly**: usually just add it (*quick → quickly, final → finally*). Words ending *-y* change to *-ily* (*happy → happily*)."] },
    { h: "Commonly confused words",
      list: ["**their** (belonging to them) / **there** (a place) / **they’re** (they are)",
             "**your** (belonging to you) / **you’re** (you are)",
             "**to** (towards) / **too** (also, or too much) / **two** (2)",
             "**where** (place) / **were** (past of are) / **wear** (clothes)",
             "**affect** (verb: to change something) / **effect** (noun: the result)",
             "**practice** (noun) / **practise** (verb) – in British English",
             "**of** / **have**: write *could have*, *should have* – never *could of*."] }
  ],
  cards: [
    { q: "their / there / they’re: “___ coats are over ___.”", a: "Their coats are over there." },
    { q: "affect or effect: “The weather had a big ___ on us.”", a: "Effect (a noun – the result)." },
    { q: "affect or effect: “Lack of sleep can ___ your mood.”", a: "Affect (a verb)." },
    { q: "Which is correct: “could of” or “could have”?", a: "Could have." },
    { q: "Mnemonic for necessary?", a: "One collar (c), two sleeves (ss)." },
    { q: "What is chunking?", a: "Splitting a word into syllables to spell it." },
    { q: "Plural of city?", a: "Cities (consonant + y → ies)." },
    { q: "run + ing?", a: "Running (double the n)." },
    { q: "happy + ly?", a: "Happily (y → i)." },
    { q: "your or you’re: “___ going to love this.”", a: "You’re (you are)." }
  ],
  quiz: [
    { q: "Which is spelt correctly?", options: ["definitely", "definately", "defiantly", "definitly"], answer: 0, explain: "There’s “finite” in de-finite-ly." },
    { q: "Which is spelt correctly?", options: ["separate", "seperate", "seperete", "separete"], answer: 0, explain: "There’s “a rat” in sep-a-rat-e." },
    { q: "Choose the right word: “I should ___ revised.”", options: ["have", "of", "off", "av"], answer: 0, explain: "Should have – never “should of”." },
    { q: "Which is correct?", options: ["They’re leaving their bags over there.", "Their leaving there bags over they’re.", "There leaving their bags over they’re.", "They’re leaving there bags over their."], answer: 0, explain: "they’re = they are; their = belonging; there = place." },
    { q: "Which is spelt correctly?", options: ["believe", "beleive", "belive", "beleave"], answer: 0, explain: "i before e (the sound is “ee”)." },
    { type: "match", q: "Match the word to its meaning.", pairs: [["affect", "to change something (verb)"], ["effect", "a result (noun)"], ["practise", "to do something to improve (verb)"], ["practice", "a session of training (noun)"]], explain: "Verb or noun decides the spelling." },
    { q: "Which is spelt correctly?", options: ["necessary", "neccessary", "necesary", "neccesary"], answer: 0, explain: "One collar, two sleeves." },
    { type: "tf", q: "You should only use simple words so that you never misspell anything.", answer: false, explain: "Ambitious vocabulary is rewarded – take the risk." }
  ],
  sources: [],
  exam: [
    { q: "Correct the **eight** spelling mistakes: “I definately beleive that are school should of done more. Their are to many rules and it effects everyone. Its not neccessary.”", marks: 8,
      points: ["definitely", "believe", "our (not are)", "should have", "There", "too", "affects", "It’s … necessary"],
      model: "I definitely believe that our school should have done more. There are too many rules and it affects everyone. It’s not necessary." }
  ],
  essays: [],
  words: [
    { w: "definitely", syl: "def-in-ite-ly", say: "def, in, it, lee", def: "Without doubt.", tip: "There’s **finite** in de**finite**ly." },
    { w: "necessary", syl: "nec-es-sar-y", say: "ness, uh, sair, ee", def: "Needed.", tip: "One **c**ollar, two **s**leeves." },
    { w: "separate", syl: "sep-a-rate", say: "sep, uh, rate", def: "Apart.", tip: "There’s **a rat** in sep**a rat**e." },
    { w: "beginning", syl: "be-gin-ning", say: "bi, gin, ing", def: "The start.", tip: "Double **nn**: begi**nn**ing." },
    { w: "believe", syl: "be-lieve", say: "bi, leev", def: "To think something is true.", tip: "Never be**lie**ve a **lie**." },
    { w: "embarrass", syl: "em-bar-rass", say: "em, ba, russ", def: "To make someone feel awkward.", tip: "Double **r**, double **s** – you go **R**eally **R**ed and **S**mile **S**hyly." },
    { w: "rhythm", syl: "rhy-thm", say: "rith, um", def: "A regular beat.", tip: "**R**hythm **H**elps **Y**our **T**wo **H**ips **M**ove." },
    { w: "accommodation", syl: "ac-com-mo-da-tion", say: "uh, kom, uh, day, shun", def: "A place to stay.", tip: "Double **cc**, double **mm**." },
    { w: "occasion", syl: "oc-ca-sion", say: "uh, kay, zhun", def: "A special event.", tip: "Double **cc**, one **s**." },
    { w: "government", syl: "gov-ern-ment", say: "guv, ern, ment", def: "The people who run a country.", tip: "Say the hidden **n**: gov-er-**n**-ment." },
    { w: "environment", syl: "en-vi-ron-ment", say: "en, vy, run, ment", def: "The natural world around us.", tip: "There’s **iron** in env**iron**ment." },
    { w: "immediately", syl: "im-me-di-ate-ly", say: "im, ee, dee, ut, lee", def: "At once.", tip: "Double **mm**; **immediate** + **ly**." }
  ]
});

/* ---------------------------------------------------------------- 8 */
secs.push({
  id: "k-persuade", group: G, icon: "📣", title: "Writing to argue and persuade",
  notes: [
    { h: "Audience, purpose, form",
      p: ["Before you write, pin down three things: **who** you are writing for (**audience**), **why** (**purpose**: argue, persuade, advise, inform), and **what** you are writing (**form**: speech, article, letter, leaflet…).",
          "These decide your **tone** and **register** – how formal you are. A letter to a head teacher is formal; an article for teenagers can be lively and chatty."],
      tip: "Write **A–P–F** at the top of your plan and circle the key words in the task." },
    { h: "Plan before you write",
      list: ["**Opening** – grab attention: a question, a shocking fact, a short anecdote, a bold statement.",
             "**3–4 main points**, each in its own paragraph, with evidence (examples, facts, an anecdote).",
             "**Counter-argument** – mention what the other side thinks, then knock it down: “Some people argue that… However…”",
             "**Ending** – a strong conclusion: a call to action, a final question, or a link back to the opening."] },
    { h: "Persuasive toolkit",
      list: ["Use **AFOREST**: anecdotes, facts, opinions, rhetorical questions, emotive language, statistics, triples.",
             "**Direct address** (“you”) and **inclusive pronouns** (“we”).",
             "**Modal verbs** to sound certain: *must, should, will* (not “might”).",
             "**Discourse markers** to guide the reader: *Firstly, Furthermore, However, In addition, Ultimately*.",
             "Keep it **believable** – made-up statistics are allowed in the exam, but keep them sensible."] },
    { h: "Paragraphs that persuade",
      p: ["Try **P–E–A**: make a **Point**, give **Evidence** (a fact, example or anecdote), then **Appeal** to the reader – explain why it matters to *them*.",
          "Example: “Homework steals family time. A recent survey found that the average student spends 9 hours a week on it. Imagine what you could do with those hours: learn an instrument, play a sport, simply talk to the people you love.”"] }
  ],
  cards: [
    { q: "What do A, P and F stand for when planning?", a: "Audience, Purpose, Form." },
    { q: "What is a counter-argument?", a: "The opposing view, which you mention and then argue against." },
    { q: "Give three discourse markers.", a: "Firstly, Furthermore, However (In addition, Ultimately)." },
    { q: "Which modal verbs sound certain?", a: "Must, should, will." },
    { q: "What is a call to action?", a: "An ending that tells the reader what to do." },
    { q: "What is register?", a: "How formal or informal your writing is." },
    { q: "How many main points should you plan?", a: "About 3–4, one per paragraph." }
  ],
  quiz: [
    { q: "You are writing a letter to your head teacher. Which register is right?", options: ["Formal", "Very chatty, with slang", "Text speak", "Poetic"], answer: 0, explain: "A head teacher is a formal audience." },
    { q: "Which is a counter-argument?", options: ["Some people say uniform saves money. However, it costs families hundreds of pounds.", "Uniform is bad.", "I hate uniform!!!", "Uniform was invented long ago."], answer: 0, explain: "It states the other side, then argues against it." },
    { q: "Which ending is a call to action?", options: ["Sign the petition today – before it’s too late.", "That is all I have to say.", "Thank you for reading.", "Uniform is a topic."], answer: 0, explain: "It tells the reader what to do, with urgency." },
    { type: "tf", q: "Using “might” and “maybe” makes your argument sound more powerful.", answer: false, explain: "Use confident modals: must, should, will." },
    { type: "match", q: "Match the task to its form.", pairs: [["“Write the text for a speech…”", "speech"], ["“Write an article for a magazine…”", "article"], ["“Write a letter to your local council…”", "letter"], ["“Write a guide for new students…”", "guide"]], explain: "The task tells you the form – stick to it." },
    { q: "What is the best way to start a persuasive speech?", options: ["A shocking fact or a question that grabs attention", "“Hello, my name is…” and nothing else", "A list of the points you will make", "An apology"], answer: 0, explain: "Hook the audience straight away." }
  ],
  sources: [
    { title: "Model answer: Ban phones in schools?", origin: "A short persuasive speech written for this app.",
      text: "Imagine a school where, at break time, you can hear laughter instead of silence. Where people look up, not down. That school is possible – if we ban phones.\n\nFirstly, phones are stealing our attention. Studies suggest that the average teenager checks their phone over 100 times a day. How can anyone concentrate on algebra with a buzzing distraction in their pocket?\n\nSome people argue that phones keep us safe, because parents can contact us. However, every school has a phone in its office, as schools always have. Safety is not the problem; addiction is.\n\nMost importantly, phones are changing our friendships. We sit side by side, scrolling, sharing videos instead of conversations. We deserve better.\n\nSo let’s give ourselves the gift of six hours a day without screens. Let’s look up. Let’s talk. Let’s ban phones.",
      questions: [
        { q: "What does the opening do?", options: ["Asks the audience to imagine a better school – hooks them", "Gives a statistic", "Introduces the speaker", "States the counter-argument"], answer: 0, explain: "“Imagine…” draws the audience into the speaker’s vision." },
        { q: "Which paragraph deals with the counter-argument?", options: ["The third (“Some people argue…”)", "The first", "The second", "The last"], answer: 0, explain: "It states the other side, then knocks it down." },
        { q: "What is the effect of “Let’s look up. Let’s talk. Let’s ban phones.”?", options: ["Short, repeated sentences make a rousing, memorable ending", "They give facts", "They show the speaker is unsure", "They introduce a new argument"], answer: 0, explain: "Repetition and a triple create a call to action." }] }
  ],
  exam: [
    { q: "**“Young people spend far too much time on screens.” Write the text for a speech to your year group in which you argue for OR against this statement.**", marks: 45, check: true,
      points: ["Clear viewpoint from the opening", "Hooking opening (question, anecdote, fact, bold statement)", "Speech features: address the audience (“you”, “we”, “fellow students”)", "3–4 developed points, each in a paragraph", "Counter-argument mentioned and answered", "Persuasive techniques: rhetorical questions, statistics, triples, emotive language", "Discourse markers to guide the listener", "Powerful ending / call to action", "Varied sentences and accurate punctuation; ambitious vocabulary", "Proofread for spelling"],
      model: "Use the model speech in the Practice reading tab as a guide. Plan for 5 minutes, write for 35, check for 5." }
  ],
  essays: [
    { q: "Plan a speech: “School holidays should be shorter.” (argue against)", badge: "Persuasive writing",
      paras: [
        { label: "Paragraph 1: rest",
          point: ["Holidays give students the rest they need to learn well.", "Holidays are in summer.", "I like holidays."],
          evidence: ["After a long term, many students are exhausted – tired brains don’t learn.", "The summer holiday is six weeks.", "Some families go to Spain."],
          explain: ["Ask the audience: would you rather have a refreshed class or a room full of zombies? Rest is not laziness – it is fuel.", "This shows holidays are long.", "So people go abroad."] },
        { label: "Paragraph 2: learning outside school",
          point: ["Holidays let young people learn things school can’t teach.", "Holidays are fun.", "Teachers need holidays too."],
          evidence: ["An anecdote: a summer job, a sports camp or helping a grandparent teaches responsibility.", "There are no lessons in the holidays.", "Holidays started long ago."],
          explain: ["Real-world experience builds confidence and skills – shortening holidays would take these chances away.", "This means school is closed.", "So holidays are a tradition."] },
        { label: "Paragraph 3: counter-argument",
          point: ["Some say long holidays make students forget what they learned – but the solution is better teaching, not less rest.", "Some people want shorter holidays.", "Holidays are expensive."],
          evidence: ["“Some argue that students forget… However, a quick review at the start of term solves this.”", "Holidays cost money for parents.", "Teachers mark work in holidays."],
          explain: ["Answering the other side makes your argument look fair and strong, then a call to action ends the speech: protect our holidays.", "This shows holidays are costly.", "So teachers are busy."] }
      ] }
  ],
  words: [
    { w: "argument", syl: "ar-gu-ment", say: "ar, gyoo, ment", def: "A reasoned case for a view.", tip: "argue **drops the e**: arg**u**ment." },
    { w: "furthermore", syl: "fur-ther-more", say: "fur, thuh, more", def: "In addition.", tip: "**further** + **more**." },
    { w: "however", syl: "how-ev-er", say: "how, ev, er", def: "But (shows a contrast).", tip: "**how** + **ever**." },
    { w: "audience", syl: "au-di-ence", say: "or, dee, ence", def: "Who you are writing for.", tip: "**au** + **di** + **ence**." },
    { w: "conclusion", syl: "con-clu-sion", say: "con, cloo, zhun", def: "The ending that sums up.", tip: "Ends **-sion**." },
    { w: "ultimately", syl: "ul-ti-mate-ly", say: "ul, tim, ut, lee", def: "In the end; most importantly.", tip: "**ultimate** + **ly**." }
  ]
});

/* ---------------------------------------------------------------- 9 */
secs.push({
  id: "k-describe", group: G, icon: "🎨", title: "Descriptive writing",
  notes: [
    { h: "Show, don’t tell",
      p: ["Descriptive writing paints a picture in the reader’s mind. Instead of **telling** the reader (“The room was scary”), **show** them with details (“A single bulb swung from the ceiling, throwing shadows that crept up the peeling walls”).",
          "Description is about **one place or moment**, explored closely. It doesn’t need a plot."],
      tip: "Imagine you are a camera: what can you see, hear, smell, touch, taste?" },
    { h: "Tools for description",
      list: ["**The five senses** – don’t just rely on sight.",
             "**Similes and metaphors** – fresh ones, not clichés (“as cold as ice” is tired).",
             "**Personification** – “the wind clawed at the windows”.",
             "**Precise verbs** – not “went” but *crept, staggered, darted*.",
             "**Well-chosen adjectives** – one strong adjective beats three weak ones.",
             "**Pathetic fallacy** – weather that reflects mood."] },
    { h: "Structure your description",
      list: ["**Zoom** – start wide (the whole scene), then zoom in on small details, then pull back out.",
             "**Time shift** – describe the same place at two times (dawn and dusk; before and after a storm).",
             "**Movement** – walk the reader through the place, step by step.",
             "**Circular** – end with an image that echoes the opening.",
             "Vary paragraph length: a one-line paragraph can make a detail stand out."] },
    { h: "Avoid these traps",
      list: ["Lists of adjectives: “the big, dark, scary, old, cold house”.",
             "Clichés: “it was a dark and stormy night”.",
             "Starting every sentence with “I can see…”.",
             "Telling the reader how to feel instead of showing them."] }
  ],
  cards: [
    { q: "What does “show, don’t tell” mean?", a: "Use details so the reader works out the mood, instead of stating it." },
    { q: "Name the five senses.", a: "Sight, sound, smell, touch, taste." },
    { q: "What is a cliché?", a: "An overused phrase, e.g. “as cold as ice”." },
    { q: "What is the zoom technique?", a: "Start wide, zoom in on details, then pull back out." },
    { q: "What is pathetic fallacy?", a: "Weather or setting that reflects a mood." },
    { q: "Give three precise verbs instead of “walked”.", a: "Crept, staggered, strode (marched, shuffled, darted)." }
  ],
  quiz: [
    { q: "Which sentence SHOWS rather than TELLS?", options: ["Her fingers drummed on the desk and her eyes kept flicking to the door.", "She was nervous.", "She felt very, very nervous.", "Nervous was how she felt."], answer: 0, explain: "The details let the reader infer the nerves." },
    { q: "Which is a CLICHÉ?", options: ["As quiet as a mouse", "As quiet as a held breath", "The silence pressed against my ears", "The hush of snow"], answer: 0, explain: "It has been used too many times." },
    { q: "Which verb is most precise?", options: ["Staggered", "Went", "Moved", "Got"], answer: 0, explain: "It shows HOW the person moved." },
    { type: "tf", q: "A description must have an exciting plot.", answer: false, explain: "Description explores a place or moment closely." },
    { type: "match", q: "Match the sense to the detail.", pairs: [["Sound", "the hiss of the kettle"], ["Smell", "burnt toast and wet dogs"], ["Touch", "the rough bark under my palm"], ["Taste", "salt on my lips"]], explain: "Use more than just sight." }
  ],
  sources: [
    { title: "Model: The Beach in Winter", origin: "A short description written for this app.",
      text: "In winter the beach belongs to nobody. The sand is the colour of old porridge, packed hard by the rain, and the sea has turned the grey of a school sweater washed too many times. Gulls hang in the wind like kites with no strings.\n\nCloser to the water, the details sharpen. A child’s spade lies abandoned, its red handle bleached pink. Strands of seaweed twist across the shore like dropped ribbons. The air tastes of salt and rust.\n\nFurther along, the café is shuttered, its painted ice creams peeling. A sign still promises Fun For All The Family.\n\nI turn back. Behind me, the tide is already filling my footprints, one by one, as if I had never been here at all.",
      questions: [
        { q: "What is the effect of “the grey of a school sweater washed too many times”?", options: ["It makes the sea seem dull, faded and tired", "It shows it is a school day", "It is a fact about the sea", "It makes the beach seem exciting"], answer: 0, explain: "A fresh simile creates a precise, slightly sad picture." },
        { q: "Which structural technique does the writer use in paragraph 2?", options: ["Zooming in on small details", "A flashback", "A counter-argument", "Dialogue"], answer: 0, explain: "“Closer to the water, the details sharpen.”" },
        { q: "What mood does the one-line sign “Fun For All The Family” create?", options: ["Irony – the empty beach feels lonely, not fun", "Joy", "Excitement", "Fear"], answer: 0, explain: "The cheerful sign contrasts with the empty scene." }] }
  ],
  exam: [
    { q: "**Describe a place at night.** You may describe a real or imagined place.", marks: 30, check: true,
      points: ["A clear focus on one place", "Several senses, not just sight", "Fresh similes/metaphors and personification (no clichés)", "Precise verbs and carefully chosen adjectives", "A structural technique: zoom, time shift, or circular ending", "Varied sentence lengths and openers", "A one-line paragraph for emphasis", "Accurate spelling and punctuation; ambitious vocabulary"],
      model: "Use The Beach in Winter (Practice reading tab) as a guide: wide view → close details → a telling detail → an ending that echoes the opening." }
  ],
  essays: [],
  words: [
    { w: "atmosphere", syl: "at-mos-phere", say: "at, muss, fear", def: "The mood or feeling of a place.", tip: "**atmos** + **phere** (ph = f)." },
    { w: "description", syl: "de-scrip-tion", say: "di, skrip, shun", def: "Writing that paints a picture.", tip: "describe → descri**p**tion (the b becomes p)." },
    { w: "silhouette", syl: "sil-hou-ette", say: "sil, oo, et", def: "A dark shape against a light background.", tip: "**sil** + **hou** + **ette**." },
    { w: "shimmering", syl: "shim-mer-ing", say: "shim, er, ing", def: "Shining with a wavering light.", tip: "Double **mm**." },
    { w: "ominous", syl: "om-in-ous", say: "om, in, us", def: "Giving the feeling something bad will happen.", tip: "Ends **-ous**." },
    { w: "tranquil", syl: "tran-quil", say: "tran, kwil", def: "Calm and peaceful.", tip: "**qu** says “kw”." }
  ]
});

/* ---------------------------------------------------------------- 10 */
secs.push({
  id: "k-narrate", group: G, icon: "📖", title: "Narrative writing: telling a story",
  notes: [
    { h: "Keep it small",
      p: ["In an exam you have about 45 minutes. The best stories cover **a short time** – a single moment, an hour, a day – with **one or two characters** and **one setting**.",
          "A story about a whole life, or an alien invasion with a cast of thousands, usually becomes a rushed list of events."],
      tip: "Think of a story as **one important moment** that changes a character." },
    { h: "A shape for your story",
      list: ["**Exposition** – introduce the character and setting (briefly!).",
             "**Rising action** – a problem or tension builds.",
             "**Climax** – the most dramatic moment.",
             "**Falling action** – what happens because of it.",
             "**Resolution** – the ending: the character has changed or learned something.",
             "Try a **flashback**, a **cyclical** structure, or opening **in the middle of the action**."] },
    { h: "Openings and endings",
      list: ["**Openings**: a line of dialogue, an action, a mysterious statement, a vivid setting. Avoid “One day I woke up…”.",
             "**Endings**: avoid “…and then I woke up and it was all a dream.” Try a twist, a quiet reflective moment, or an echo of the opening.",
             "Know your **ending before you start** – it stops the story drifting."] },
    { h: "Bringing it to life",
      list: ["**Characters**: show personality through actions, speech and small details.",
             "**Dialogue**: use it sparingly and set it out correctly: new speaker, new line; punctuation inside the speech marks.",
             "**Narrative voice**: first person (*I*) feels personal; third person (*he/she*) gives more distance.",
             "**Tense**: stay in past tense or present tense – don’t drift between them.",
             "Use the descriptive tools too: senses, imagery, precise verbs, varied sentences."] }
  ],
  cards: [
    { q: "How much time should an exam story cover?", a: "A short time – a moment, an hour, a day." },
    { q: "Name the five stages of a story.", a: "Exposition, rising action, climax, falling action, resolution." },
    { q: "Which ending should you avoid?", a: "“…and it was all a dream.”" },
    { q: "What is first-person narration?", a: "The story is told by a character using “I”." },
    { q: "What is the rule for new speakers in dialogue?", a: "New speaker, new line." },
    { q: "Why plan your ending first?", a: "It stops the story drifting and gives it a purpose." }
  ],
  quiz: [
    { q: "Which is the strongest opening?", options: ["“Don’t open that,” Gran whispered.", "One day I woke up and got out of bed.", "This is a story about me.", "It was a normal day."], answer: 0, explain: "It starts with intrigue and a character’s voice." },
    { q: "Which story idea suits a 45-minute exam?", options: ["The moment a boy decides whether to tell the truth about a broken window", "A war lasting 100 years across five planets", "A whole life from birth to death", "Ten friends on a world tour"], answer: 0, explain: "One moment, few characters, one setting." },
    { q: "Which is punctuated correctly?", options: ["“Wait for me,” she called.", "“Wait for me”, she called.", "Wait for me, she called.", "“Wait for me she called.”"], answer: 0, explain: "The comma goes inside the speech marks." },
    { type: "tf", q: "It is fine to switch between past and present tense without a reason.", answer: false, explain: "Keep the tense consistent." },
    { type: "match", q: "Match the stage to the example.", pairs: [["Exposition", "Leo has never been on a boat before"], ["Rising action", "the engine coughs and dies far from shore"], ["Climax", "a wave tips the boat and Leo is in the water"], ["Resolution", "back on the beach, Leo laughs for the first time in weeks"]], explain: "A clear shape keeps the story controlled." }
  ],
  sources: [
    { title: "Model opening: The Last Bus", origin: "A story opening written for this app.",
      text: "The last bus had gone. I knew it before I reached the stop – the shelter was empty, the timetable glowing uselessly in the dark.\n\nMy phone was dead. Of course it was.\n\nI stood there for a long time, listening to the rain rattle on the plastic roof, trying to remember the way home. Through the park would take ten minutes. Round by the main road would take forty.\n\nThe park gates were open. They were never open at night.",
      questions: [
        { q: "What technique does the opening sentence use?", options: ["It starts with a problem that creates tension straight away", "It describes the whole day", "It introduces ten characters", "It is a flashback to childhood"], answer: 0, explain: "The problem hooks the reader at once." },
        { q: "What is the effect of the short paragraph “My phone was dead. Of course it was.”?", options: ["It adds to the problem and gives the narrator a frustrated, wry voice", "It solves the problem", "It describes the setting", "It ends the story"], answer: 0, explain: "The short sentences and sarcasm create character and tension." },
        { q: "Why might the writer end the opening with “They were never open at night.”?", options: ["To create mystery and suspense", "To explain the bus timetable", "To show it is daytime", "To introduce a new character"], answer: 0, explain: "Something is wrong – the reader wants to know what." }] }
  ],
  exam: [
    { q: "**Write a story with the title ‘The Last Bus’.**", marks: 30, check: true,
      points: ["A short timescale, one or two characters, one main setting", "A hooking opening (action, dialogue or mystery)", "Clear shape: build-up, climax, resolution", "Character shown through actions and speech", "Description with senses and imagery", "Dialogue set out correctly (if used)", "Consistent tense and narrative voice", "A controlled ending – not “it was all a dream”", "Varied sentences, accurate punctuation, ambitious vocabulary"],
      model: "Use the model opening in the Practice reading tab. Plan the ending first, then write for about 35 minutes and check for 5." }
  ],
  essays: [],
  words: [
    { w: "narrative", syl: "nar-ra-tive", say: "na, ruh, tiv", def: "A story.", tip: "Double **rr**." },
    { w: "character", syl: "char-ac-ter", say: "karr, ack, ter", def: "A person in a story.", tip: "**ch** says “k”." },
    { w: "suddenly", syl: "sud-den-ly", say: "sud, en, lee", def: "Quickly and without warning.", tip: "Double **dd**, then **en** + **ly**." },
    { w: "whispered", syl: "whis-pered", say: "wiss, perd", def: "Spoke very quietly.", tip: "Silent **h**: w**h**ispered." },
    { w: "climax", syl: "cli-max", say: "cly, max", def: "The most dramatic point.", tip: "**cli** + **max**." },
    { w: "dialogue", syl: "di-a-logue", say: "dy, uh, log", def: "Speech between characters.", tip: "Ends **-logue**." }
  ]
});

})(window.SUBJECT.parts[0].sections);
