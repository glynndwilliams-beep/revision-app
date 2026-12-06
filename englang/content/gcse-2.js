/* English Language – GCSE (Edexcel IGCSE 4EA1), part 2: transactional writing (Paper 1 Section B), the Paper 2 essay,
   and the ten poetry and prose texts in Part 2 of the Anthology.
   Out of copyright and printed in full or at length: Disabled (Wilfred Owen) and The Story of an Hour (Kate Chopin).
   The other texts are quoted briefly – the exam prints the text for you. */
(function (secs) {
const TW = "Paper 1: Transactional writing";
const P2 = "Anthology: poetry and prose (Part 2)";
const TH = { people: 'The texts in this group. Tap the speaker to hear about each one, then test yourself.' };

/* ---------------------------------------------------------------- forms */
secs.push({
  id: "g-trans-forms", group: TW, icon: "📰", title: "Transactional writing: the forms",
  notes: [
    { h: "The task",
      p: ["Paper 1, Section B: **one** writing task from a **choice of two**, **45 marks**, about **45 minutes**. Each task gives you a **form** (speech, article, letter…), an **audience** and a **purpose**, often with a quotation to respond to and three bullet points of ideas.",
          "Examples: “Write the text for a **speech** to your peers on ‘In our lives, there are certain people or things that inspire us’.” “Write a **guide** for staff at schools suggesting ways to make school life a positive experience.”"],
      tip: "The bullet points are optional help. You can use them, or your own ideas." },
    { h: "Speech or talk",
      list: ["Greet the audience: “Good morning, everyone…” and say who you are if useful.",
             "Use **direct address** (“you”, “we”), **rhetorical questions**, **repetition** and **triples** – they work well when heard aloud.",
             "Signpost clearly: “My first point…”, “Finally…”.",
             "End with a strong **call to action** and “Thank you for listening.”"] },
    { h: "Article (newspaper, magazine, website)",
      list: ["A **headline** (a pun, alliteration or question) and maybe a **subheading** (a one-sentence summary).",
             "An opening that hooks: an anecdote, a surprising fact, a question.",
             "Paragraphs that develop the argument; quotations from “experts” are fine.",
             "**Tone** to suit the publication: lively for a teen magazine, more serious for a broadsheet."] },
    { h: "Letter",
      list: ["**Formal letter**: your address top right, date, “Dear Mr Smith” (ends “Yours sincerely”) or “Dear Sir or Madam” (ends “Yours faithfully”).",
             "First paragraph: why you are writing. Middle: your points. Last: what you want to happen.",
             "**Informal letter** (to a friend): “Dear Sam,” and a friendly sign-off – but still accurate and well organised."] },
    { h: "Guide, review, report, blog",
      list: ["**Guide / advice**: a title, a friendly introduction, **subheadings**, clear advice using **imperatives** (“Try…”, “Remember…”), a reassuring ending.",
             "**Review**: name what you are reviewing, give an **opinion** with reasons, describe highlights and weaknesses, finish with a verdict (stars or a recommendation).",
             "**Report**: formal, a clear title, sections with subheadings, facts and recommendations.",
             "**Blog**: personal, conversational, first person, but still well structured."],
      tip: "Don’t waste time on design: no boxes, pictures or columns. Headings and paragraphs are enough." }
  ],
  cards: [
    { q: "How many marks is Paper 1 Section B?", a: "45 (about 45 minutes)." },
    { q: "How do you end a formal letter that begins “Dear Sir or Madam”?", a: "Yours faithfully." },
    { q: "How do you end a formal letter that begins “Dear Mrs Patel”?", a: "Yours sincerely." },
    { q: "Name two features of an article.", a: "Headline, subheading (also a hooking opening, quotations)." },
    { q: "Name two features of a speech.", a: "Greeting the audience, direct address, rhetorical questions, call to action." },
    { q: "Which verbs are useful in a guide?", a: "Imperatives – commands like “Try…”, “Remember…”." },
    { q: "Must you use the bullet points in the task?", a: "No – they are optional ideas." },
    { q: "What does a review end with?", a: "A verdict or recommendation." }
  ],
  quiz: [
    { q: "“Write a letter to your local council…” Which opening is best?", options: ["Dear Sir or Madam, I am writing to express my concern about…", "Hi council!!!", "Hello, it’s me.", "Once upon a time…"], answer: 0, explain: "Formal greeting and a clear reason for writing." },
    { q: "Which is the best article headline?", options: ["Screen Time: Friend or Foe?", "My article about screens", "Article", "SCREENS ARE BAD BAD BAD"], answer: 0, explain: "Short, catchy, uses alliteration and a question." },
    { q: "Which ending suits a speech?", options: ["So I ask you: will you stand with me? Thank you for listening.", "Yours faithfully, Sam", "The End.", "Five stars."], answer: 0, explain: "A call to action and a thank-you to the audience." },
    { type: "tf", q: "You should spend time drawing boxes and pictures for a leaflet.", answer: false, explain: "No marks for design – just headings and paragraphs." },
    { type: "match", q: "Match the form to a feature.", pairs: [["Guide", "subheadings and imperatives"], ["Review", "a final verdict"], ["Formal letter", "Yours sincerely / faithfully"], ["Speech", "direct address to listeners"]], explain: "Show the examiner you know the form." },
    { q: "A guide for new students should sound…", options: ["friendly, clear and reassuring", "angry", "very formal and legal", "like a poem"], answer: 0, explain: "Match the tone to audience and purpose." }
  ],
  sources: [
    { title: "Model opening: a guide", origin: "Written for this app. Task: “Write a guide for students starting at a new school.”",
      text: "Survive and Thrive: Your First Term at Secondary School\n\nStarting a new school can feel like being dropped into a foreign country without a map. Don’t panic – every single person in the building has felt exactly the same. This guide will help you find your feet.\n\nGet to know the map\nIn your first week, the corridors may seem to multiply overnight. Take a photo of your timetable and the school plan on the first day, and ask a teacher or older student if you’re lost – they’ll be glad to help.\n\nSay yes to something new\nClubs are the fastest way to make friends. Whether it’s chess, rugby or the school newspaper, try at least one activity in your first month. You might discover a talent you never knew you had.",
      questions: [
        { q: "What does the title do?", options: ["Uses alliteration and a rhyme-like pair to sound catchy and positive", "Gives a statistic", "Warns the reader", "Introduces a character"], answer: 0, explain: "“Survive and Thrive” is memorable and upbeat." },
        { q: "Why does the writer use subheadings?", options: ["To organise advice clearly so it is easy to follow", "To fill space", "Because it is a letter", "To make it formal"], answer: 0, explain: "Guides need clear structure." },
        { q: "What is the tone?", options: ["Friendly, reassuring and encouraging", "Angry", "Formal and cold", "Sarcastic"], answer: 0, explain: "“Don’t panic”, “they’ll be glad to help”." }] }
  ],
  exam: [
    { q: "**‘Our years at school should be the happiest time of our lives.’ Write a guide for staff at schools suggesting ways in which they can make school life a positive experience for their students.**", marks: 45, check: true,
      points: ["Guide form: title, introduction, subheadings", "Audience: school staff – respectful, persuasive, helpful tone", "Purpose: advise – imperatives and suggestions (“Consider…”, “Make sure…”)", "3–4 well-developed areas (lessons, clubs, wellbeing, student voice…)", "Evidence: examples, anecdotes, invented but believable statistics", "Discourse markers and paragraphing", "Positive, memorable conclusion", "Varied sentences, accurate punctuation, ambitious vocabulary", "Five minutes to proofread"],
      model: "Plan for 5 minutes: A–P–F, four subheadings, one example for each. Write for 35 minutes. Check for 5 minutes, especially full stops, apostrophes and your tricky spellings." }
  ],
  essays: [],
  words: [
    { w: "sincerely", syl: "sin-cere-ly", say: "sin, seer, lee", def: "Honestly (Yours sincerely).", tip: "Keep the **e**: sincer**e**ly." },
    { w: "faithfully", syl: "faith-ful-ly", say: "fayth, ful, lee", def: "Loyally (Yours faithfully).", tip: "faith + ful + **ly** (double l)." },
    { w: "recommend", syl: "rec-om-mend", say: "reck, uh, mend", def: "Suggest as good.", tip: "One **c**, double **mm**." },
    { w: "persuasive", syl: "per-sua-sive", say: "per, sway, siv", def: "Good at convincing.", tip: "persuade → persua**sive**." },
    { w: "headline", syl: "head-line", say: "hed, line", def: "The title of an article.", tip: "**head** + **line**." },
    { w: "audience", syl: "au-di-ence", say: "or, dee, ence", def: "The readers or listeners.", tip: "**au** + **di** + **ence**." }
  ]
});

/* ---------------------------------------------------------------- techniques */
secs.push({
  id: "g-trans-skills", group: TW, icon: "🛠️", title: "Transactional writing: planning and top marks",
  notes: [
    { h: "How it is marked",
      list: ["**AO4 – 27 marks**: communicating effectively – a clear sense of **audience and purpose**, the right **form** and **tone**, ideas that are **developed** and **organised**.",
             "**AO5 – 18 marks**: **vocabulary**, **sentence variety**, **paragraphing**, **spelling, punctuation and grammar**.",
             "The top level wants writing that is **“sophisticated”, “assured” and “compelling”**: a confident voice, a well-crafted structure and ambitious, precise vocabulary."] },
    { h: "Plan (5 minutes)",
      list: ["Circle **A–P–F**: audience, purpose, form.",
             "Decide your **viewpoint** (for, against, or a balanced view) and a **memorable idea** to open and close with.",
             "List **4 paragraph topics**, with one piece of evidence each (an anecdote, example, statistic, expert).",
             "Note one **counter-argument** to answer.",
             "Plan a **cyclical** ending that links back to your opening."],
      tip: "A short plan saves time later – you won’t run out of ideas halfway through." },
    { h: "Write with control",
      list: ["**Openings**: an anecdote, a vivid scene, a provocative question or statement. Never “In this essay I will…”.",
             "**Topic sentences** at the start of each paragraph tell the reader what it is about.",
             "**Discourse markers**: *Firstly, Moreover, Admittedly, Nevertheless, Consequently, Ultimately*.",
             "**Mix sentence types**: a short punchy sentence after a long one adds impact.",
             "**Punctuation range**: semicolons, colons, dashes, brackets, rhetorical questions.",
             "**Ambitious vocabulary** used precisely: *detrimental, invaluable, crucial, profound*."] },
    { h: "Raise your marks",
      list: ["**Develop** points: explain *why* and *what if*, don’t just list ideas.",
             "Use **humour** or **irony** if it suits the audience – it shows control of tone.",
             "Keep the **audience** in mind throughout (“As teachers, you know…”).",
             "Aim for about **4–6 well-developed paragraphs** – quality, not quantity.",
             "**Proofread**: read it as if aloud in your head; fix full stops, apostrophes and tricky spellings."] }
  ],
  cards: [
    { q: "How many marks for AO4 and AO5 in Paper 1 Section B?", a: "AO4: 27. AO5: 18." },
    { q: "What does AO4 reward?", a: "Communicating effectively for audience and purpose: form, tone, ideas, organisation." },
    { q: "What does AO5 reward?", a: "Vocabulary, sentence variety, paragraphing, spelling, punctuation and grammar." },
    { q: "What is a topic sentence?", a: "The first sentence of a paragraph that tells the reader what it is about." },
    { q: "Give three sophisticated discourse markers.", a: "Moreover, Nevertheless, Consequently (Admittedly, Ultimately)." },
    { q: "What is a cyclical ending?", a: "An ending that links back to the opening." },
    { q: "How long should you plan?", a: "About 5 minutes." }
  ],
  quiz: [
    { q: "Which opening is strongest?", options: ["Last summer, my grandmother taught me to bake bread – and in doing so, taught me patience.", "In this essay I will talk about inspiration.", "Inspiration is a word.", "Hello, I am going to write a speech."], answer: 0, explain: "An anecdote hooks the reader." },
    { q: "Which sentence best DEVELOPS a point?", options: ["Volunteering builds confidence: when you help a younger child learn to read, you discover that you have something valuable to give.", "Volunteering is good.", "Volunteering is good and nice.", "I like volunteering a lot."], answer: 0, explain: "It explains why, with an example." },
    { type: "tf", q: "More paragraphs always means more marks.", answer: false, explain: "Fewer, well-developed paragraphs score higher." },
    { q: "Which discourse marker introduces a counter-argument?", options: ["Admittedly,", "Firstly,", "In conclusion,", "Moreover,"], answer: 0, explain: "“Admittedly, some say… Nevertheless…”" },
    { type: "match", q: "Match the AO to what it rewards.", pairs: [["AO4", "audience, purpose, form and ideas"], ["AO5", "accuracy and range of language"], ["AO2", "analysing language (reading)"], ["AO3", "comparing texts (reading)"]], explain: "Writing = AO4 and AO5." }
  ],
  sources: [],
  exam: [
    { q: "**‘In our lives, there are certain people or things that inspire us.’ Write the text for a speech on this topic to be delivered to your peers.**", marks: 45, check: true,
      points: ["Speech features: greeting, direct address to peers, signposting", "Clear focus: who or what inspires, and why it matters", "Opening hook: an anecdote about someone or something inspiring", "3–4 developed paragraphs with examples", "Range of rhetorical techniques (questions, triples, repetition)", "Appropriate tone for peers – engaging, maybe humorous", "Powerful ending that links to the opening", "Accurate, varied sentences; ambitious vocabulary; proofread"],
      model: "Plan: opening anecdote about an inspiring person → how inspiration changes us → inspiration from everyday things → how we can inspire others → ending that returns to the person from the opening." }
  ],
  essays: [
    { q: "Plan an article for a teenage magazine: ‘Young people should spend more time outdoors.’", badge: "Paper 1 · Section B",
      paras: [
        { label: "Opening",
          point: ["Open with a vivid anecdote that makes the reader picture being outdoors.", "I am going to write about the outdoors.", "The outdoors is outside."],
          evidence: ["“The last time I climbed a tree, I was nine. Last weekend, I did it again – and I’d forgotten how good it feels.”", "There are many trees in Britain.", "My article is about nature."],
          explain: ["A personal, slightly humorous story hooks teenage readers and makes the topic feel real, not preachy.", "This is a fact about trees.", "So the article is about nature."] },
        { label: "Health",
          point: ["Being outdoors makes us healthier and happier.", "Health is important.", "Some people are ill."],
          evidence: ["Doctors increasingly recommend time in nature to reduce stress; even a twenty-minute walk can lift your mood.", "Hospitals have doctors.", "People go to the gym."],
          explain: ["An expert view and a simple, achievable example persuade readers that it is worth trying – the benefit is personal to them.", "This shows doctors work in hospitals.", "So gyms are popular."] },
        { label: "Counter-argument and ending",
          point: ["Admit that screens are fun, but argue that balance matters – then end with a call to action.", "Screens are bad.", "Phones were invented recently."],
          evidence: ["“Admittedly, a game can be thrilling. Nevertheless, no screen can recreate the smell of rain or the thrill of reaching a summit.” Then: “This weekend, find a tree.”", "Most teenagers have phones.", "Games cost money."],
          explain: ["Answering the other side fairly makes the writer seem reasonable, and the ending echoes the opening anecdote, giving a satisfying cyclical structure.", "This shows phones are common.", "So games are expensive."] }
      ] }
  ],
  words: [
    { w: "moreover", syl: "more-o-ver", say: "more, oh, ver", def: "In addition; also.", tip: "**more** + **over**, one word." },
    { w: "nevertheless", syl: "nev-er-the-less", say: "nev, er, thuh, less", def: "However; in spite of that.", tip: "**never** + **the** + **less**, one word." },
    { w: "consequently", syl: "con-se-quent-ly", say: "con, suh, kwent, lee", def: "As a result.", tip: "**con** + **sequent** + **ly**." },
    { w: "detrimental", syl: "det-ri-men-tal", say: "det, rih, men, tul", def: "Harmful.", tip: "**detri** + **mental**." },
    { w: "invaluable", syl: "in-val-u-a-ble", say: "in, val, yoo, uh, bul", def: "Extremely useful (not “not valuable”!).", tip: "**in** + **valuable**." },
    { w: "crucial", syl: "cru-cial", say: "kroo, shul", def: "Extremely important.", tip: "Ends **-cial**." }
  ]
});

/* ---------------------------------------------------------------- Paper 2 essay */
secs.push({
  id: "g-p2-reading", group: "Paper 2: Reading", icon: "📝", title: "Paper 2, Section A: the Anthology essay",
  notes: [
    { h: "The question",
      p: ["One question on **one** poem or prose extract from **Part 2** of the Anthology, printed in the paper. **30 marks**, about **45 minutes**. You don’t know in advance which of the ten texts it will be, so you must know **all ten**.",
          "Typical wording: “**How does the writer create sympathy for the boy in ‘Out, Out–’?** In your answer, you should write about: • how the saw and the boy’s reaction to the accident are presented • how the other people in the poem react • the use of language and structure.”"] },
    { h: "How it is marked",
      list: ["**AO1 – 12 marks**: understanding the text and selecting **relevant** quotations and references.",
             "**AO2 – 18 marks**: **analysing** how the writer uses **language and structure** to create effects.",
             "There is **no** mark for context – mention it only if it explains something in the text."] },
    { h: "Use the bullet points",
      list: ["The bullets are a ready-made **plan**: write a section on each.",
             "The last bullet is always **language and structure** – weave this into every paragraph rather than leaving it to the end.",
             "Work through the text **in order** so you cover the beginning, middle and ending."],
      tip: "Spend 5 minutes annotating the printed text: underline 8–10 short quotations and note an effect for each." },
    { h: "A strong paragraph",
      list: ["**Point** linked to the question: “Owen creates sympathy by contrasting the soldier’s past and present.”",
             "**Short quotation**: “before he threw away his knees”.",
             "**Analysis** of a key word or technique: “The verb ‘threw’ suggests careless waste – he gave up his legs without thinking.”",
             "**Effect** on the reader and **link** back: “This makes the reader pity him, because…”",
             "Comment on **structure** where you can: stanza shifts, the ending, line lengths, rhyme, repetition, tense changes."] }
  ],
  cards: [
    { q: "How many marks is Paper 2 Section A?", a: "30 (about 45 minutes)." },
    { q: "Which part of the Anthology is used in Paper 2?", a: "Part 2 – poetry and prose." },
    { q: "How many texts must you know?", a: "All ten in Part 2." },
    { q: "How many marks for AO1 and AO2?", a: "AO1: 12. AO2: 18." },
    { q: "Is context marked in Paper 2?", a: "No – use it only if it helps explain the text." },
    { q: "What are the bullet points for?", a: "A ready-made plan: write about each one." },
    { q: "What is always the last bullet?", a: "The use of language and structure." }
  ],
  quiz: [
    { q: "Which sentence would score best?", options: ["The verb “snarled” personifies the saw as a vicious animal, which foreshadows the accident and builds the reader’s dread.", "The poem has a saw in it.", "Frost was American.", "The saw is noisy."], answer: 0, explain: "Analysis of a word and its effect." },
    { type: "tf", q: "You can choose which Anthology text to write about in Paper 2.", answer: false, explain: "The paper chooses one; you answer on it." },
    { q: "What should you do with the bullet points?", options: ["Use them to structure your essay", "Ignore them", "Only answer the first", "Copy them out"], answer: 0, explain: "They are a plan." },
    { q: "Where should you comment on language and structure?", options: ["Throughout every paragraph", "Only at the end", "Only in the introduction", "Nowhere – it isn’t marked"], answer: 0, explain: "AO2 is worth 18 marks." },
    { type: "match", q: "Match the AO to what it means here.", pairs: [["AO1", "understanding and well-chosen references"], ["AO2", "analysing language and structure"], ["Context", "not marked – use sparingly"], ["Bullets", "your plan"]], explain: "Know where the marks are." }
  ],
  sources: [],
  exam: [],
  essays: [
    { q: "How does the writer create sympathy for the soldier in ‘Disabled’?", badge: "Paper 2 · Section A",
      paras: [
        { label: "Paragraph 1: the opening image",
          point: ["Owen opens with an image of loneliness and loss.", "The poem is about a soldier.", "The soldier was in the war."],
          evidence: ["“He sat in a wheeled chair, waiting for dark”", "Owen wrote many war poems.", "The soldier played football."],
          explain: ["“waiting for dark” suggests he has nothing to do but wait for the day – and perhaps his life – to end, so the reader pities his emptiness.", "This shows Owen was a poet.", "So he was sporty."] },
        { label: "Paragraph 2: past and present",
          point: ["Contrasts between his past and present deepen our sympathy.", "He used to be young.", "He went to the town."],
          evidence: ["“In the old times, before he threw away his knees.”", "Girls glanced at him.", "There were glow-lamps."],
          explain: ["The verb “threw” suggests careless waste – he gave up his legs without thinking, which makes the loss more tragic.", "This shows he had a social life.", "So the town had lights."] },
        { label: "Paragraph 3: the ending",
          point: ["The ending leaves him helpless and forgotten.", "The poem ends at night.", "He goes to bed."],
          evidence: ["“Why don’t they come / And put him into bed? Why don’t they come?”", "It is cold.", "He is in an institute."],
          explain: ["The repeated rhetorical question shows his total dependence and loneliness – the poem ends on a desperate, unanswered plea.", "This shows the weather.", "So he lives in a home."] }
      ] }
  ],
  words: [
    { w: "sympathy", syl: "sym-pa-thy", say: "sim, puh, thee", def: "Feeling sorry for someone.", tip: "**y** not i: s**y**mpathy." },
    { w: "presents", syl: "pre-sents", say: "pri, zents", def: "Shows or portrays (verb).", tip: "“The writer **presents** the boy as…”" },
    { w: "analysis", syl: "a-nal-y-sis", say: "uh, nal, ih, sis", def: "Close examination of how something works.", tip: "**a** + **nal** + **y** + **sis**." },
    { w: "foreshadows", syl: "fore-shad-ows", say: "for, shad, oze", def: "Hints at what will happen later.", tip: "**fore** (before) + **shadows**." },
    { w: "atmosphere", syl: "at-mos-phere", say: "at, muss, fear", def: "The mood of a place or scene.", tip: "**ph** = f." }
  ]
});

/* ---------------------------------------------------------------- poems A */
secs.push({
  id: "g-poems-a", group: P2, icon: "🕯️", title: "Poems: war, accident and loss",
  hints: TH,
  notes: [
    { h: "The three poems",
      list: ["**Disabled** – Wilfred Owen", "**“Out, Out–”** – Robert Frost", "**The Bright Lights of Sarajevo** – Tony Harrison"],
      tip: "All three show how violence or an accident affects ordinary, young lives – and how the world carries on." },
    { h: "Disabled (Wilfred Owen)",
      list: ["Written in 1917 while Owen was recovering from shell shock; he was killed in 1918, a week before the war ended.",
             "A young soldier, now **without legs and arms below the elbow**, sits in a wheelchair in an institution, “waiting for dark”.",
             "**Structure**: the poem moves between **present** (his helplessness) and **past** (his good looks, girls, football, and joining up to impress them). Stanzas of different lengths reflect his broken life.",
             "He joined up for **vanity** – “Someone had said he’d look a god in kilts” – and lied about his age: “Smiling they wrote his lie; aged nineteen years.”",
             "Now women’s eyes pass him by “to the strong men that were whole”; he must “take whatever pity they may dole”.",
             "**Ending**: “Why don’t they come?” – a repeated, unanswered plea. Owen attacks the glory of war and society’s neglect of the wounded."] },
    { h: "“Out, Out–” (Robert Frost)",
      list: ["Published in 1916, based on a real accident in rural New England. The title echoes Macbeth’s “Out, out, brief candle” – life is short and fragile.",
             "A boy cutting wood with a buzz saw is called for supper; the saw “leaped out at the boy’s hand”. The hand cannot be saved and he dies under anaesthetic (“the dark of ether”).",
             "The **saw is personified** as a wild animal: it “snarled and rattled”, as if it knew what “supper” meant.",
             "The boy is “a big boy / Doing a man’s work, though a child at heart” – too young for the work.",
             "His heartbeat fades: “Little—less—nothing!—and that ended it.” Dashes slow the moment to a stop.",
             "**Ending**: the family, “since they / Were not the one dead, turned to their affairs.” Shocking, blunt – life goes on.",
             "**Form**: one block of blank verse (unrhymed), like an unbroken story; the narrator is calm, which makes it more chilling."] },
    { h: "The Bright Lights of Sarajevo (Tony Harrison)",
      list: ["Written in 1995 during the **siege of Sarajevo** (1992–96) in the Bosnian war, when the city was shelled and people were shot by snipers.",
             "First section: daily survival – queuing for gas and bread, “dodging snipers”, carrying water up eleven flights.",
             "Then: at night, young people walk in the dark streets, where no one can tell if they are Muslim, Serb or Croat. A boy and a girl meet, guided by “the tender radar of the tone of voice”.",
             "They stand on shell scars where, in ’92, mortars “massacred the breadshop queue”. In the rain-filled shell holes, the boy sees the reflected stars – “fragments of the splintered Pleiades”.",
             "**Form**: one long stanza in **rhyming couplets**, which keep moving like the walkers. **Contrast** between violence and **hope**, love and death.",
             "**Ending**: they share a coffee by candlelight, and he holds her hand “behind AID flour-sacks refilled with sand” – love surviving war."] }
  ],
  people: [
    { name: "Disabled", icon: "♿", role: "Wilfred Owen: a young soldier who lost his legs sits alone in a wheelchair, remembering his life before the war.", why: "Anger at the glory of war and pity for the wounded, forgotten by society." },
    { name: "“Out, Out–”", icon: "🪚", role: "Robert Frost: a boy dies after a buzz saw cuts his hand; the family return to their work.", why: "Life is fragile – and the world carries on." },
    { name: "The Bright Lights of Sarajevo", icon: "✨", role: "Tony Harrison: young people walk at night in a city under siege; a boy and girl begin a romance.", why: "Hope and love survive among the horrors of war." }
  ],
  quotes: [
    { t: "He sat in a wheeled chair, waiting for dark", who: "Disabled", where: "Line 1", note: "Passive and alone – waiting for night, and perhaps death.", gap: "dark" },
    { t: "before he threw away his knees", who: "Disabled", where: "Stanza 2", note: "“threw” – careless waste of his body.", gap: "knees" },
    { t: "Smiling they wrote his lie; aged nineteen years.", who: "Disabled", where: "Stanza 4", note: "He was under age; the recruiters didn’t care.", gap: "lie" },
    { t: "Why don’t they come?", who: "Disabled", where: "The final line", note: "A repeated, unanswered plea – total helplessness.", gap: "come" },
    { t: "The buzz saw snarled and rattled in the yard", who: "“Out, Out–”", where: "Line 1", note: "Personified as a vicious animal – foreshadowing.", gap: "snarled" },
    { t: "Doing a man’s work, though a child at heart", who: "“Out, Out–”", where: "The boy", note: "Too young for this dangerous work.", gap: "child" },
    { t: "Little—less—nothing!—and that ended it.", who: "“Out, Out–”", where: "Near the end", note: "Dashes slow down his fading heartbeat to a stop.", gap: "nothing" },
    { t: "Were not the one dead, turned to their affairs.", who: "“Out, Out–”", where: "The last line", note: "Shockingly blunt – life goes on.", gap: "affairs" },
    { t: "the tender radar of the tone of voice", who: "The Bright Lights of Sarajevo", where: "The young couple meet", note: "Gentle alliteration – a war word (radar) used for love.", gap: "radar" },
    { t: "fragments of the splintered Pleiades", who: "The Bright Lights of Sarajevo", where: "The stars in the shell holes", note: "Beauty reflected in the marks of violence – hope among destruction.", gap: "Pleiades" },
    { t: "behind AID flour-sacks refilled with sand", who: "The Bright Lights of Sarajevo", where: "The ending", note: "Love goes on behind sandbags – war is never far away.", gap: "sand" }
  ],
  cards: [
    { q: "When did Wilfred Owen die?", a: "In 1918, a week before the end of the First World War." },
    { q: "Why did the soldier in Disabled join up?", a: "Vanity – to look good (“a god in kilts”) and to please girls; he lied about his age." },
    { q: "How does Disabled end?", a: "“Why don’t they come?” – a repeated, unanswered plea." },
    { q: "Where does the title “Out, Out–” come from?", a: "Macbeth’s speech: “Out, out, brief candle” – life is short." },
    { q: "How is the saw presented in “Out, Out–”?", a: "Personified as a snarling animal that “leaped out”." },
    { q: "What do the family do at the end of “Out, Out–”?", a: "They “turned to their affairs” – life goes on." },
    { q: "When is The Bright Lights of Sarajevo set?", a: "During the siege of Sarajevo in the Bosnian war (1990s)." },
    { q: "What does the boy see in the shell holes?", a: "Reflections of the stars – “the splintered Pleiades”." },
    { q: "What is the form of The Bright Lights of Sarajevo?", a: "One long stanza of rhyming couplets." }
  ],
  quiz: [
    { q: "What is the main structure of Disabled?", options: ["Moves between the soldier’s helpless present and his lively past", "A love story", "A list of battles", "Chronological from birth"], answer: 0, explain: "Past vs present contrast creates pity." },
    { q: "What is the effect of “Little—less—nothing!”?", options: ["Dashes and short words show his heartbeat fading to nothing", "It shows the saw is quiet", "It describes the mountains", "It shows the family is angry"], answer: 0, explain: "Structure mirrors the moment of death." },
    { q: "Why is the ending of “Out, Out–” shocking?", options: ["The family simply return to their work", "The boy survives", "The saw breaks", "The doctor is arrested"], answer: 0, explain: "Blunt and unsentimental." },
    { q: "In Sarajevo, why can’t the walkers be identified as Muslim, Serb or Croat?", options: ["It is too dark to tell", "They wear masks", "They don’t speak", "They are tourists"], answer: 0, explain: "In the darkness, divisions disappear – a hopeful idea." },
    { type: "match", q: "Match the poem to its form.", pairs: [["Disabled", "stanzas of uneven length, half-rhyme"], ["“Out, Out–”", "one block of blank verse"], ["The Bright Lights of Sarajevo", "one long stanza of rhyming couplets"], ["(all three)", "written by male poets about young people"]], explain: "Form adds to meaning." },
    { type: "tf", q: "In Disabled, the soldier is welcomed home as a hero by cheering crowds.", answer: false, explain: "“Some cheered him home, but not as crowds cheer Goal.” Only a “solemn man” thanks him." }
  ],
  sources: [
    { title: "Disabled – Wilfred Owen (1917)", origin: "Out of copyright. This poem is in Part 2 of the Anthology.", poem: true,
      text: "He sat in a wheeled chair, waiting for dark,\nAnd shivered in his ghastly suit of grey,\nLegless, sewn short at elbow. Through the park\nVoices of boys rang saddening like a hymn,\nVoices of play and pleasures after day,\nTill gathering sleep had mothered them from him.\n\nAbout this time Town used to swing so gay\nWhen glow-lamps budded in the light blue trees,\nAnd girls glanced lovelier as the air grew dim —\nIn the old times, before he threw away his knees.\nNow he will never feel again how slim\nGirls’ waists are, or how warm their subtle hands;\nAll of them touch him like some queer disease.\n\nThere was an artist silly for his face,\nFor it was younger than his youth, last year.\nNow, he is old; his back will never brace;\nHe’s lost his colour very far from here,\nPoured it down shell-holes till the veins ran dry,\nAnd half his lifetime lapsed in the hot race,\nAnd leap of purple spurted from his thigh.\n\nOne time he liked a blood-smear down his leg,\nAfter the matches, carried shoulder-high.\nIt was after football, when he’d drunk a peg,\nHe thought he’d better join. — He wonders why.\nSomeone had said he’d look a god in kilts,\nThat’s why; and maybe, too, to please his Meg;\nAye, that was it, to please the giddy jilts\nHe asked to join. He didn’t have to beg;\nSmiling they wrote his lie; aged nineteen years.\nGermans he scarcely thought of; all their guilt,\nAnd Austria’s, did not move him. And no fears\nOf Fear came yet. He thought of jewelled hilts\nFor daggers in plaid socks; of smart salutes;\nAnd care of arms; and leave; and pay arrears;\nEsprit de corps; and hints for young recruits.\nAnd soon he was drafted out with drums and cheers.\n\nSome cheered him home, but not as crowds cheer Goal.\nOnly a solemn man who brought him fruits\nThanked him; and then inquired about his soul.\n\nNow, he will spend a few sick years in Institutes,\nAnd do what things the rules consider wise,\nAnd take whatever pity they may dole.\nTonight he noticed how the women’s eyes\nPassed from him to the strong men that were whole.\nHow cold and late it is! Why don’t they come\nAnd put him into bed? Why don’t they come?",
      questions: [
        { q: "What does “Voices of boys rang saddening like a hymn” suggest?", options: ["The sounds of play remind him of what he has lost, like a sad church song", "He enjoys hearing the boys", "He is in church", "The boys are singing hymns"], answer: 0, explain: "A hymn is solemn – even happy sounds now feel like a funeral." },
        { q: "Why might Owen describe the blood as “a leap of purple”?", options: ["It sounds energetic, almost like sport – contrasting with the horror", "To describe a flower", "Purple was his favourite colour", "To show the wound was small"], answer: 0, explain: "It links to the football blood-smear, now horribly different." },
        { q: "“He wonders why.” What is the effect of this short sentence?", options: ["It shows his regret and confusion about joining up", "It shows he is happy", "It introduces a new character", "It describes the weather"], answer: 0, explain: "A short, bitter moment of reflection." },
        { q: "What does “to the strong men that were whole” show?", options: ["Women now ignore him – he feels incomplete and rejected", "He is strong", "The men are injured too", "He is married"], answer: 0, explain: "“whole” stresses that he no longer is." }],
      ask: { q: "How does Owen create sympathy for the soldier?", model: "Owen opens with the soldier alone and passive, “waiting for dark”, and the blunt list “Legless, sewn short at elbow” makes his injuries shocking. The structure moves back and forth between his lively past – girls who “glanced lovelier”, being “carried shoulder-high” after football – and his helpless present, so we feel the full weight of his loss. The reasons he joined up are painfully trivial: to “look a god in kilts” and “please his Meg”, and the recruiters let him lie about his age – “Smiling they wrote his lie” – which makes him seem a victim of vanity and of a society that encouraged him. His homecoming is cold: only “a solemn man” thanks him. Finally, the women’s eyes pass “to the strong men that were whole”, and the poem ends with the repeated, unanswered question “Why don’t they come?”, leaving him helpless, dependent and forgotten." } }
  ],
  exam: [
    { q: "**How does the writer create sympathy for the boy in “Out, Out–”?** In your answer, you should write about: • how the saw and the boy’s reaction to the accident are presented • how the other people in the poem react to the accident • the use of language and structure.", marks: 30, check: true,
      points: ["Peaceful setting (“Five mountain ranges”, “Sweet-scented”) contrasts with the danger", "Saw personified: “snarled and rattled”, “Leaped out” – vicious, almost deliberate", "Narrator’s wish: “Call it a day, I wish they might have said” – it could have been avoided", "Boy too young: “Doing a man’s work, though a child at heart”", "His reaction: “rueful laugh”, plea “Don’t let him cut my hand off” – heartbreaking", "Fading heartbeat: “Little—less—nothing!” – dashes, exclamation", "Others’ reaction: “turned to their affairs” – blunt, shocking", "Form: single block of blank verse, calm narrator makes it more chilling; title from Macbeth"],
      model: "Frost creates sympathy by setting a peaceful, beautiful scene and then destroying it… (develop each bullet with quotations and analysis)." },
    { q: "**How does the writer present the lives of the people of Sarajevo in The Bright Lights of Sarajevo?** In your answer, you should write about: • the living conditions of the people of Sarajevo • the relationship between the young couple • the use of language and structure.", marks: 30, check: true,
      points: ["Opening list of hardships: queuing for gas and bread, “dodging snipers”, carrying water", "Long first sentence – the exhausting routine", "Volta: “but tonight… that’s just not the case” – shift to hope", "Darkness hides divisions – Muslim, Serb or Croat", "Romance: “tender radar”, the match-flare test – gentle humour", "Reminders of violence: the breadshop massacre, “blood-dunked crusts”", "Imagery: stars reflected in shell holes – beauty and death together", "Ending: candlelit café, sandbags – love surviving war; rhyming couplets keep it moving"],
      model: "Harrison presents Sarajevo as a city where daily life is a struggle for survival, yet where young people still find love… (develop with quotations and analysis)." }
  ],
  essays: [],
  words: [
    { w: "disabled", syl: "dis-a-bled", say: "dis, ay, buld", def: "Having a physical or mental impairment.", tip: "**dis** + **abled**." },
    { w: "personification", syl: "per-son-i-fi-ca-tion", say: "per, son, if, ick, ay, shun", def: "Giving human or animal qualities to an object.", tip: "Starts with **person**." },
    { w: "massacre", syl: "mas-sa-cre", say: "mass, uh, ker", def: "The killing of many people.", tip: "Ends **-cre** but says “ker”." },
    { w: "siege", syl: "siege", say: "seej", def: "Surrounding a city to force it to surrender.", tip: "**i before e**: s**ie**ge." },
    { w: "solemn", syl: "sol-emn", say: "sol, um", def: "Serious and sad.", tip: "Silent **n** at the end: sole**mn**." }
  ]
});

/* ---------------------------------------------------------------- poems B */
secs.push({
  id: "g-poems-b", group: P2, icon: "🦚", title: "Poems: identity, culture and pride",
  hints: TH,
  notes: [
    { h: "The two poems",
      list: ["**An Unknown Girl** – Moniza Alvi", "**Still I Rise** – Maya Angelou"],
      tip: "Both are about **identity** – who we are and where we belong. One is quiet and longing, the other loud and defiant." },
    { h: "An Unknown Girl (Moniza Alvi)",
      list: ["Moniza Alvi was born in Pakistan and grew up in England. The speaker visits an **evening bazaar in India**, where a girl decorates her hand with **henna**.",
             "The present tense and repeated refrain – “In the evening bazaar… an unknown girl / is hennaing my hand” – create a dreamlike, precious moment.",
             "The henna is **gentle and intimate**: “She is icing my hand”; a **peacock** design spreads across her palm. “I have new brown veins” – the culture feels part of her body.",
             "Signs of the **West** in the bazaar (dummies with “Western perms”, banners for Miss India 1993) show a culture that is changing.",
             "She clings to the peacock lines “like people who cling / to the sides of a train” – desperate to hold on to her heritage.",
             "**Ending**: the henna “will fade in a week”; back home she will be “longing for the unknown girl / in the neon bazaar”. Identity is fragile; she feels **between two cultures**.",
             "**Form**: short free-verse lines, irregular stanzas, a repeated refrain."] },
    { h: "Still I Rise (Maya Angelou)",
      list: ["Published in 1978. Maya Angelou was an African American poet and civil rights campaigner. The poem speaks for Black people – and especially Black women – who have faced **racism and oppression**.",
             "The speaker addresses an oppressor (“you”) who has written “bitter, twisted lies” about her, tried to “trod me in the very dirt” – but “still, like dust, I’ll rise.”",
             "**Rhetorical questions** mock the oppressor: “Does my sassiness upset you?”",
             "**Similes of wealth**: she walks “like I’ve got oil wells / Pumping in my living room” – confidence and self-worth.",
             "**Natural imagery**: like moons, suns and “the certainty of tides” – her rising is unstoppable and natural.",
             "Final stanzas: she rises “Out of the huts of history’s shame” – the history of **slavery** – to become “the dream and the hope of the slave.”",
             "**Structure**: regular quatrains with rhyme give it a strong, song-like rhythm; the ending breaks into short lines and the **repeated refrain** “I rise / I rise / I rise.”"] }
  ],
  people: [
    { name: "An Unknown Girl", icon: "🖐️", role: "Moniza Alvi: in an Indian bazaar, a girl paints henna on the speaker’s hand.", why: "Longing for a heritage and identity that may fade; feeling between two cultures." },
    { name: "Still I Rise", icon: "🌅", role: "Maya Angelou: a defiant speaker rises above oppression, hatred and the history of slavery.", why: "Unstoppable pride, confidence and resilience." }
  ],
  quotes: [
    { t: "She is icing my hand", who: "An Unknown Girl", where: "Stanza 1", note: "A gentle, sweet metaphor – the henna is a delicate decoration.", gap: "icing" },
    { t: "I have new brown veins.", who: "An Unknown Girl", where: "The middle", note: "The culture seems to enter her body – part of who she is.", gap: "veins" },
    { t: "like people who cling / to the sides of a train", who: "An Unknown Girl", where: "Near the end", note: "Simile – desperate to hold on to her heritage.", gap: "cling" },
    { t: "It will fade in a week.", who: "An Unknown Girl", where: "Near the end", note: "A short, sad sentence – her connection is temporary.", gap: "fade" },
    { t: "longing for the unknown girl / in the neon bazaar", who: "An Unknown Girl", where: "The final lines", note: "Ends on longing – she misses a part of herself.", gap: "longing" },
    { t: "But still, like dust, I’ll rise.", who: "Still I Rise", where: "Stanza 1", note: "Even dust, trodden on, rises – she cannot be kept down.", gap: "dust" },
    { t: "Does my sassiness upset you?", who: "Still I Rise", where: "Stanza 2", note: "A mocking rhetorical question – she is proud, not ashamed.", gap: "sassiness" },
    { t: "With the certainty of tides", who: "Still I Rise", where: "Stanza 3", note: "Natural imagery – her rising is as certain as the tides.", gap: "tides" },
    { t: "I am the dream and the hope of the slave.", who: "Still I Rise", where: "Near the end", note: "She carries her ancestors’ hopes – the past becomes strength.", gap: "slave" }
  ],
  cards: [
    { q: "What is happening in An Unknown Girl?", a: "A girl in an Indian bazaar paints henna on the speaker’s hand." },
    { q: "What design does the henna make?", a: "A peacock." },
    { q: "What does “I have new brown veins” suggest?", a: "The culture feels part of her body and identity." },
    { q: "How does An Unknown Girl end?", a: "The henna will fade; she will be “longing for the unknown girl”." },
    { q: "Who wrote Still I Rise, and when?", a: "Maya Angelou, 1978." },
    { q: "Who is “you” in Still I Rise?", a: "Anyone who oppresses or hates her – racist oppressors." },
    { q: "Give an example of a simile of wealth in Still I Rise.", a: "“like I’ve got oil wells / Pumping in my living room”." },
    { q: "How does Still I Rise end?", a: "With the repeated refrain “I rise / I rise / I rise.”" }
  ],
  quiz: [
    { q: "What is the effect of the repeated refrain in An Unknown Girl?", options: ["It makes the moment feel dreamlike and precious", "It makes the poem angry", "It tells a story in order", "It shows she is bored"], answer: 0, explain: "“In the evening bazaar… an unknown girl / is hennaing my hand.”" },
    { q: "What do the “Western perms” on the dummies suggest?", options: ["Western culture is changing India too", "India has no culture", "The speaker wants a perm", "The shop is closed"], answer: 0, explain: "Identity is shifting everywhere." },
    { q: "What tone does Still I Rise have?", options: ["Defiant, confident and proud", "Sad and defeated", "Quiet and uncertain", "Neutral"], answer: 0, explain: "She mocks her oppressor and celebrates herself." },
    { q: "What do the rhetorical questions in Still I Rise do?", options: ["Challenge and mock the oppressor", "Ask for help", "Show she is confused", "Give facts"], answer: 0, explain: "“Does my haughtiness offend you?”" },
    { type: "match", q: "Match the quotation to the poem.", pairs: [["“I have new brown veins”", "An Unknown Girl"], ["“like dust, I’ll rise”", "Still I Rise"], ["“It will fade in a week”", "An Unknown Girl"], ["“I’m a black ocean, leaping and wide”", "Still I Rise"]], explain: "Know which quotation goes where." },
    { type: "tf", q: "Both poems explore identity, but An Unknown Girl is more uncertain and longing.", answer: true, explain: "Alvi feels between cultures; Angelou is certain and defiant." }
  ],
  sources: [],
  exam: [
    { q: "**How does the writer try to present strong feelings in An Unknown Girl?** In your answer, you should write about: • how the writer feels about the experience with the girl • how the writer feels about the culture of India • the use of language and structure.", marks: 30, check: true,
      points: ["Present tense and refrain – a precious, dreamlike moment", "Intimacy with the girl: “icing my hand”, “steadies with hers”", "Peacock imagery – beauty, India’s national bird", "“new brown veins” – culture becomes part of her", "Western influences in the bazaar – a changing culture", "Simile of clinging to a train – desperation", "“It will fade in a week” – loss; final “longing”", "Free verse, short lines – fragile, uncertain identity"],
      model: "Alvi presents a moment of intense connection that the speaker knows cannot last… (develop with quotations and analysis)." },
    { q: "**How does the writer present the idea of being proud in Still I Rise?**", marks: 30, check: true,
      points: ["Direct address to the oppressor – confrontational", "Opening: lies and dirt, but “like dust, I’ll rise”", "Mocking rhetorical questions (sassiness, haughtiness)", "Similes of wealth – oil wells, gold mines, diamonds", "Natural imagery – moons, suns, tides: unstoppable", "Violent metaphors of hatred (“shoot me with your words”) – she rises anyway", "History of slavery: “huts of history’s shame” → “the dream and the hope of the slave”", "Structure: regular quatrains, then short lines and the refrain “I rise” – triumph"],
      model: "Angelou presents pride as defiant and unstoppable… (develop with quotations and analysis)." }
  ],
  essays: [],
  words: [
    { w: "identity", syl: "i-den-ti-ty", say: "eye, den, tih, tee", def: "Who you are.", tip: "**i** + **den** + **tity**." },
    { w: "heritage", syl: "her-i-tage", say: "herr, ih, tij", def: "Traditions and culture passed down.", tip: "Ends **-tage**." },
    { w: "defiant", syl: "de-fi-ant", say: "di, fy, unt", def: "Boldly refusing to obey or give in.", tip: "Ends **-ant**." },
    { w: "oppression", syl: "op-pres-sion", say: "uh, presh, un", def: "Cruel, unjust treatment.", tip: "Double **pp**, double **ss**." },
    { w: "resilience", syl: "re-sil-i-ence", say: "ri, zil, ee, ence", def: "The ability to recover from difficulties.", tip: "Ends **-ence**." }
  ]
});

/* ---------------------------------------------------------------- prose A */
secs.push({
  id: "g-prose-a", group: P2, icon: "💎", title: "Stories: The Story of an Hour and The Necklace",
  hints: TH,
  notes: [
    { h: "Two classic short stories",
      list: ["**The Story of an Hour** – Kate Chopin (1894)", "**The Necklace** – Guy de Maupassant (1884, translated from French)"],
      tip: "Both are about women trapped by **society** and **marriage** – and both end with a famous **twist**." },
    { h: "The Story of an Hour (Kate Chopin)",
      list: ["Mrs Louise Mallard has **heart trouble**, so her sister Josephine breaks the news gently: her husband Brently has been killed in a **railway accident**.",
             "She weeps, then goes to her room alone and sits by the **open window**. Outside: spring – trees “all aquiver with the new spring life”, rain, birdsong, patches of blue sky.",
             "Slowly, something comes to her. She whispers: “free, free, free!” She realises she will now “live for herself” – no one will bend her will.",
             "She comes downstairs “like a goddess of Victory”. Then the front door opens: **Brently Mallard walks in, alive** – he was nowhere near the accident.",
             "Louise **dies**. The doctors say it was heart disease – “of the joy that kills”. The **irony**: she died of shock at losing her freedom, not of joy.",
             "**Context**: in the 1890s, married women had few rights. Chopin shows how marriage could imprison even a kind wife."] },
    { h: "The Necklace (Guy de Maupassant)",
      list: ["Mathilde Loisel is pretty but born, “by some error of Fate”, into a modest family. She married a junior clerk and is **miserable**, dreaming of luxury: “She had no fine dresses, no jewellery, nothing.”",
             "Her husband proudly gets an invitation to a grand ball. She has nothing to wear, so he gives her money he had saved, and she **borrows a diamond necklace** from her rich friend Madame Forestier.",
             "She is the belle of the ball – but on the way home she **loses the necklace**.",
             "They replace it with an identical one costing 36,000 francs, borrowing money everywhere. For **ten years** they live in poverty, working to repay the debt; Mathilde becomes rough and worn.",
             "**Twist**: she meets Madame Forestier, who tells her the original necklace was **fake** – paste, worth a few hundred francs.",
             "Themes: **appearance vs reality**, pride, greed, class and the cost of wanting more."] }
  ],
  people: [
    { name: "The Story of an Hour", icon: "🪟", role: "Kate Chopin: a woman told her husband has died feels unexpectedly free – then he walks through the door.", why: "Marriage as a trap; the ironic “joy that kills”." },
    { name: "The Necklace", icon: "💎", role: "Guy de Maupassant: a woman loses a borrowed necklace and spends ten years in poverty paying for it – only to learn it was fake.", why: "Pride, appearance vs reality, and class." },
    { name: "Louise Mallard", icon: "👩", role: "The wife in The Story of an Hour, who has heart trouble.", why: "Her secret longing for freedom." },
    { name: "Mathilde Loisel", icon: "👗", role: "The wife in The Necklace, who dreams of luxury.", why: "Her pride and envy ruin her life." }
  ],
  quotes: [
    { t: "free, free, free!", who: "The Story of an Hour", where: "Louise in her room", note: "Repetition – a joyful realisation she can hardly believe.", gap: "free" },
    { t: "all aquiver with the new spring life", who: "The Story of an Hour", where: "The view from her window", note: "Spring = new life and freedom ahead of her.", gap: "aquiver" },
    { t: "of the joy that kills", who: "The Story of an Hour", where: "The last line", note: "Dramatic irony: the doctors misunderstand her death.", gap: "joy" },
    { t: "by some error of Fate", who: "The Necklace", where: "The opening", note: "Mathilde believes she deserved a better life.", gap: "Fate" },
    { t: "She had no fine dresses, no jewellery, nothing.", who: "The Necklace", where: "The opening", note: "A list ending in “nothing” – how she sees her life.", gap: "nothing" }
  ],
  cards: [
    { q: "Why is Louise Mallard told the news gently?", a: "She has heart trouble." },
    { q: "What does Louise see from the window?", a: "Spring: new life in the trees, rain, birds, blue sky – symbols of freedom." },
    { q: "What twist ends The Story of an Hour?", a: "Her husband walks in alive; she dies of shock." },
    { q: "What do the doctors say Louise died of?", a: "Heart disease – “of the joy that kills” (dramatic irony)." },
    { q: "What does Mathilde borrow in The Necklace?", a: "A diamond necklace from Madame Forestier." },
    { q: "How long do the Loisels spend paying off the debt?", a: "Ten years." },
    { q: "What is the twist in The Necklace?", a: "The original necklace was fake (paste)." },
    { q: "Name one theme shared by both stories.", a: "Women trapped by society or marriage; irony; appearance vs reality." }
  ],
  quiz: [
    { q: "Why does Louise Mallard feel “free”?", options: ["She will no longer have to live for someone else", "She has won money", "She is leaving town", "She is cured"], answer: 0, explain: "Marriage restricted her, even though her husband was kind." },
    { q: "What is the dramatic irony at the end of The Story of an Hour?", options: ["The doctors think she died of joy, but she died of losing her freedom", "Her sister knew all along", "Her husband was the doctor", "She was never married"], answer: 0, explain: "The reader knows more than the doctors." },
    { q: "What does the open window symbolise?", options: ["Freedom and new possibilities", "Danger", "Death", "Poverty"], answer: 0, explain: "Spring life and blue sky beyond it." },
    { q: "What is Mathilde’s main flaw?", options: ["Pride and longing for luxury", "Laziness", "Dishonesty about money", "Cruelty to her husband"], answer: 0, explain: "She feels she deserves a richer life." },
    { type: "match", q: "Match the detail to the story.", pairs: [["A railway accident", "The Story of an Hour"], ["A grand ball", "The Necklace"], ["Ten years of hard work", "The Necklace"], ["An armchair by the window", "The Story of an Hour"]], explain: "Know the key details." },
    { type: "tf", q: "Both stories end with an ironic twist.", answer: true, explain: "The husband returns; the necklace was fake." }
  ],
  sources: [
    { title: "From The Story of an Hour – Kate Chopin (1894)", origin: "Out of copyright. The opening of the story, which is in Part 2 of the Anthology.",
      text: "Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband’s death.\n\nIt was her sister Josephine who told her, in broken sentences; veiled hints that revealed in half concealing. Her husband’s friend Richards was there, too, near her. It was he who had been in the newspaper office when intelligence of the railroad disaster was received, with Brently Mallard’s name leading the list of “killed.” He had only taken the time to assure himself of its truth by a second telegram, and had hastened to forestall any less careful, less tender friend in bearing the sad message.\n\nShe did not hear the story as many women have heard the same, with a paralyzed inability to accept its significance. She wept at once, with sudden, wild abandonment, in her sister’s arms. When the storm of grief had spent itself she went away to her room alone. She would have no one follow her.\n\nThere stood, facing the open window, a comfortable, roomy armchair. Into this she sank, pressed down by a physical exhaustion that haunted her body and seemed to reach into her soul.\n\nShe could see in the open square before her house the tops of trees that were all aquiver with the new spring life. The delicious breath of rain was in the air. In the street below a peddler was crying his wares. The notes of a distant song which some one was singing reached her faintly, and countless sparrows were twittering in the eaves.",
      questions: [
        { q: "Why is the news broken “as gently as possible”?", options: ["Because of her heart trouble", "Because Josephine is shy", "Because Richards is unsure", "Because it is good news"], answer: 0, explain: "The first sentence sets up the ending." },
        { q: "What does “the storm of grief” suggest?", options: ["Her grief is sudden, violent and soon over", "It is raining", "She is angry", "She feels nothing"], answer: 0, explain: "A storm is intense but passes." },
        { q: "What is the effect of the description of spring outside the window?", options: ["It hints at new life and freedom, contrasting with the news of death", "It shows it is winter", "It makes the scene frightening", "It describes the railway"], answer: 0, explain: "“aquiver with the new spring life” – something new is coming." }] }
  ],
  exam: [
    { q: "**How does the writer present the character of Mrs. Mallard (Louise) in The Story of an Hour?**", marks: 30, check: true,
      points: ["Opening: fragile – “afflicted with a heart trouble”", "Her reaction: weeps “with sudden, wild abandonment” – then wants to be alone", "The window and spring imagery – new life approaching", "Mixed feelings: fear of the “something coming to her”", "Repetition: “free, free, free!” – joy and release", "She will “live for herself” – her secret unhappiness in marriage", "“like a goddess of Victory” – triumphant, powerful", "Twist and irony: “the joy that kills” – the reader understands what the doctors don’t"],
      model: "Chopin first presents Louise as fragile, but reveals a hidden strength and longing for freedom… (develop with quotations and analysis)." },
    { q: "**How does the writer present society in The Necklace?**", marks: 30, check: true,
      points: ["Class divides – Mathilde born “by some error of Fate” into a lowly family", "Society values wealth, beauty and appearance", "Her dreams of luxury – lists of rich objects", "Contrast with her husband’s simple pleasure (“Ah! Stew!”)", "The ball – she is admired for her looks and borrowed jewels", "Pride stops her telling the truth about the loss", "Ten years of poverty – hard labour, she becomes coarse", "Twist: the necklace was fake – society’s values are false"],
      model: "Maupassant presents a society obsessed with wealth and appearances, in which Mathilde’s pride ruins her… (develop with quotations and analysis)." }
  ],
  essays: [],
  words: [
    { w: "irony", syl: "i-ro-ny", say: "eye, ruh, nee", def: "When the opposite of what is expected happens.", tip: "**iron** + **y**." },
    { w: "symbolism", syl: "sym-bol-ism", say: "sim, bul, iz, um", def: "Using objects to represent ideas.", tip: "**y** not i: s**y**mbol." },
    { w: "jewellery", syl: "jew-el-ler-y", say: "joo, ul, ree", def: "Necklaces, rings and similar items.", tip: "British: **jewel** + **lery** (double l)." },
    { w: "luxury", syl: "lux-u-ry", say: "luck, shuh, ree", def: "Great comfort and expensive things.", tip: "**lux** + **ury**." },
    { w: "independence", syl: "in-de-pen-dence", say: "in, di, pen, dence", def: "Freedom from control by others.", tip: "Ends **-ence** twice: indep**en**d**ence**." }
  ]
});

/* ---------------------------------------------------------------- prose B */
secs.push({
  id: "g-prose-b", group: P2, icon: "🌙", title: "Prose extracts: Significant Cigarettes, Whistle and I’ll Come to You, Night",
  hints: TH,
  notes: [
    { h: "The three extracts",
      list: ["**Significant Cigarettes** (from *The Road Home*) – Rose Tremain (2007)",
             "**Whistle and I’ll Come to You** (from *The Woman in Black*) – Susan Hill (1983)",
             "**Night** – Alice Munro (2012)"],
      tip: "All three are told through one person’s thoughts and feelings – an outsider, a frightened man, a troubled teenager." },
    { h: "Significant Cigarettes (Rose Tremain)",
      list: ["**Lev**, aged 42, leaves his home in Eastern Europe on a long coach journey to **London** to find work. His wife, Marina, has died; he has left his young daughter behind.",
             "He stares at “the land he was leaving” – sunflowers, pig farms, wild garlic – full of **homesickness**.",
             "Smoking is banned on the bus, but “even an unlit cigarette was a companion” – something to hold on to.",
             "He imagines life with the woman next to him for fifty hours “like a married couple” – then separating in London “each alone”.",
             "He plans to keep apart from people in England, to show “that his heart remained in his own country”.",
             "**Memories**: his father sleeping upright at the sawmill; lying on the hospital floor beside his dying wife.",
             "**Perspective**: third person, close to Lev’s thoughts; a melancholy, reflective tone about **loss, home and the future**."] },
    { h: "Whistle and I’ll Come to You (Susan Hill)",
      list: ["A **Gothic ghost story**. **Arthur Kipps**, a young solicitor, is alone (with the dog **Spider**) in **Eel Marsh House**, an isolated house on the marshes, sorting out a dead woman’s papers.",
             "At night a gale rises: “The house felt like a ship at sea”. He remembers the safety of childhood, hearing the wind “rage round like a lion”.",
             "Then he hears **a child’s cry** out on the marsh – though he knows “There was no child.”",
             "On the landing, **the lights go out** and he senses someone pass close by, towards the **nursery** whose locked door had mysteriously opened.",
             "**Methods**: first-person narrator looking back; **pathetic fallacy**; sounds; **rhetorical questions**; tension between reason and terror."] },
    { h: "Night (Alice Munro)",
      list: ["An **autobiographical** story. As a 14-year-old girl, the narrator has her appendix removed in a snowstorm; later her mother tells her that the surgeon also removed **a growth** “the size of a turkey’s egg” – the word “cancer” is never spoken.",
             "That summer she **can’t sleep**. Lying awake, she is frightened by a terrible thought: that she might harm her younger sister, Catherine, asleep in the bunk below.",
             "She starts **walking alone at night** around the house and garden to calm herself.",
             "One night her **father** finds her on the step at dawn. She tells him. He listens calmly and says that people have thoughts like this – they don’t mean you will act on them. His calm acceptance **releases her** from fear.",
             "**Methods**: an older narrator looking back; honest, understated tone; the night as a mysterious, separate world."] }
  ],
  people: [
    { name: "Significant Cigarettes", icon: "🚌", role: "Rose Tremain: Lev, a widower, travels by coach from Eastern Europe to London to find work.", why: "Homesickness, grief, loneliness and hope for the future." },
    { name: "Whistle and I’ll Come to You", icon: "👻", role: "Susan Hill: alone in Eel Marsh House during a storm, Arthur Kipps hears a child’s cry and senses a ghostly presence.", why: "Gothic suspense and terror." },
    { name: "Night", icon: "🌙", role: "Alice Munro: a sleepless teenage girl frightened by her own thoughts walks at night until her father calms her.", why: "Illness, anxiety, and a father’s quiet understanding." },
    { name: "Lev", icon: "🚬", role: "The main character of Significant Cigarettes, aged 42.", why: "Grieving his wife and his country." },
    { name: "Arthur Kipps", icon: "🕯️", role: "The narrator of The Woman in Black.", why: "A rational man forced to face the supernatural." }
  ],
  quotes: [
    { t: "staring out at the land he was leaving", who: "Significant Cigarettes", where: "The opening", note: "Homesickness from the very first sentence.", gap: "leaving" },
    { t: "even an unlit cigarette was a companion", who: "Significant Cigarettes", where: "On the coach", note: "Cigarettes give comfort to a lonely man.", gap: "companion" },
    { t: "his heart remained in his own country", who: "Significant Cigarettes", where: "Lev’s plans for England", note: "He will not let himself belong in England.", gap: "heart" },
    { t: "The house felt like a ship at sea", who: "Whistle and I’ll Come to You", where: "The storm", note: "Simile: isolated, battered, at the mercy of the storm.", gap: "ship" },
    { t: "There was no child. I knew that.", who: "Whistle and I’ll Come to You", where: "Hearing the cry", note: "Short sentences – reason fighting against terror.", gap: "child" },
    { t: "the size of a turkey’s egg", who: "Night", where: "Her mother describes the growth", note: "A homely comparison for something frightening.", gap: "turkey’s" },
    { t: "The relationship between us was always unsettled.", who: "Night", where: "About her sister Catherine", note: "Prepares for her frightening thoughts about her sister.", gap: "unsettled" }
  ],
  cards: [
    { q: "Where is Lev travelling to, and why?", a: "To London, to find work." },
    { q: "What has happened to Lev’s wife?", a: "Marina has died." },
    { q: "What do cigarettes mean to Lev?", a: "Comfort and companionship – something to hold on to." },
    { q: "Where is Arthur Kipps in Whistle and I’ll Come to You?", a: "Alone (with his dog Spider) in Eel Marsh House, on the marshes." },
    { q: "What does Kipps hear?", a: "A child’s cry from the marsh." },
    { q: "What happens on the landing?", a: "The lights go out and he senses someone pass him towards the nursery." },
    { q: "What operation did the narrator of Night have?", a: "Her appendix was removed – and a growth." },
    { q: "Why does the narrator of Night walk at night?", a: "She can’t sleep and is frightened by thoughts of harming her sister." },
    { q: "How does her father react in Night?", a: "Calmly – he tells her people have such thoughts; it doesn’t mean she will act on them." }
  ],
  quiz: [
    { q: "What is the main mood of Significant Cigarettes?", options: ["Melancholy and reflective", "Terrifying", "Comic", "Triumphant"], answer: 0, explain: "Lev is grieving and homesick." },
    { q: "What does Lev imagine about the woman next to him?", options: ["They will be like a married couple for fifty hours, then part as strangers", "She will become his friend for life", "She is a spy", "She will drive the coach"], answer: 0, explain: "A sad picture of loneliness." },
    { q: "Which genre is Whistle and I’ll Come to You?", options: ["Gothic ghost story", "Romance", "Science fiction", "Comedy"], answer: 0, explain: "An isolated house, a storm, a ghostly cry." },
    { q: "What technique is “the wind rage round like a lion”?", options: ["Simile and personification", "Statistic", "Rhetorical question", "Alliteration only"], answer: 0, explain: "The wind is a wild, roaring beast." },
    { q: "In Night, why is the word “cancer” never mentioned?", options: ["People avoided speaking of it in those days – “a cloud around that word”", "She had no illness", "Her mother didn’t know the word", "The doctor forbade it"], answer: 0, explain: "Silence around illness is part of the story." },
    { type: "match", q: "Match the character to the text.", pairs: [["Lev", "Significant Cigarettes"], ["Arthur Kipps", "Whistle and I’ll Come to You"], ["Catherine", "Night"], ["Spider", "Whistle and I’ll Come to You"]], explain: "Know who is who." }
  ],
  sources: [],
  exam: [
    { q: "**How does the writer present the character of Lev in Significant Cigarettes?** In your answer, you should write about: • Lev’s thoughts and feelings about home • Lev’s thoughts and feelings about the future • the use of language and structure.", marks: 30, check: true,
      points: ["Opening: huddled, staring at the land he is leaving – list of rural details", "Appearance: leather jacket, cap pulled low, grey-toned face – weary, hiding", "Cigarettes and the red handkerchief – comfort, memories", "Imagined relationship with the woman – loneliness, “each alone”", "Plans to stay apart: “his heart remained in his own country”", "Fear and hope about work – “break his back working”", "Memories of his father and his dying wife – grief", "Third-person narration close to his thoughts; long sentences, reflective tone"],
      model: "Tremain presents Lev as a grieving, lonely man torn between the home he loves and the future he needs… (develop with quotations and analysis)." },
    { q: "**How does the writer try to interest the reader in Whistle and I’ll Come to You?** In your answer, you should write about: • how the narrator of the story is presented • how the events are described • the use of language and structure.", marks: 30, check: true,
      points: ["Storm description – pathetic fallacy, the house “like a ship at sea”", "Sound imagery: moaning chimneys, whistling, rattling windows", "Contrast: nostalgic childhood safety vs present danger", "The child’s cry – “desperation and anguish”", "Narrator’s reason vs fear: “There was no child. I knew that.”", "Lights go out – darkness, uncertainty", "A presence felt but not seen – suspense", "Rhetorical questions and wild theories – his panic; the locked nursery"],
      model: "Hill builds suspense through the storm, sounds and darkness, and through a narrator whose reason is slowly overcome by fear… (develop with quotations and analysis)." },
    { q: "**How does the writer present the effects of illness in Night?** In your answer, you should write about: • the effects of illness on the narrator • the impact of illness on the narrator’s family • the use of language and structure.", marks: 30, check: true,
      points: ["Dramatic opening: emergencies always in snowstorms – humorous, nostalgic tone", "Operation and the growth “the size of a turkey’s egg” – the unspoken word cancer", "Older narrator reflects on how things were different then", "Sleeplessness – the night becomes strange and frightening", "Disturbing thoughts about her sister – anxiety, guilt", "Walking at night – trying to control her fear", "Father’s calm reaction – relief and acceptance", "Family silence around illness; cost to her father (selling land)"],
      model: "Munro shows that the effects of illness are not only physical but emotional – and that they spread through the family… (develop with quotations and analysis)." }
  ],
  essays: [],
  words: [
    { w: "homesickness", syl: "home-sick-ness", say: "home, sick, ness", def: "Missing home.", tip: "**home** + **sick** + **ness**." },
    { w: "melancholy", syl: "mel-an-chol-y", say: "mel, un, coll, ee", def: "A deep, quiet sadness.", tip: "**ch** says “k”." },
    { w: "supernatural", syl: "su-per-nat-u-ral", say: "soo, per, natch, uh, rul", def: "Beyond the natural world – ghosts and spirits.", tip: "**super** + **natural**." },
    { w: "anxiety", syl: "anx-i-e-ty", say: "ang, zy, uh, tee", def: "Worry and fear.", tip: "anxious → anx**iety**." },
    { w: "Gothic", syl: "Goth-ic", say: "goth, ick", def: "A style of fiction with mystery, horror and gloomy settings.", tip: "Capital **G**." }
  ]
});

})(window.SUBJECT.parts[1].sections);
