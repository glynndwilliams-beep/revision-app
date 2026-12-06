/* English Language – GCSE (Edexcel IGCSE 4EA1), part 1: the exam, Paper 1 reading, and the ten non-fiction texts
   in Part 1 of the Anthology. Anthology topics use the "people" tab as "The texts" (one entry per text).
   All the Anthology texts are still in copyright, so they are only quoted briefly. In the exam the text is printed for you. */
(function (secs) {
const P1 = "Paper 1: Reading";
const NF = "Anthology: non-fiction (Part 1)";
const TH = { people: 'The texts in this group. Tap the speaker to hear about each one, then test yourself.' };

/* ---------------------------------------------------------------- the exam */
secs.push({
  id: "g-exam", group: "The exam", icon: "🎯", title: "The 4EA1 exam: what to expect",
  notes: [
    { h: "Two papers",
      list: ["**Paper 1: Non-fiction Texts and Transactional Writing** – 2 hours 15 minutes, 90 marks, **60%** of the GCSE.",
             "**Paper 2: Poetry and Prose Texts and Imaginative Writing** – 1 hour 30 minutes, 60 marks, **40%**.",
             "Both papers are half **reading** and half **writing**.",
             "The **Anthology** texts are printed in the exam – you don’t need to learn quotations by heart, but you must know the texts well."] },
    { h: "Paper 1 in detail",
      list: ["**Section A – Reading** (about 1 hour 30 minutes, 45 marks). **Text One** is an unseen non-fiction text; **Text Two** is one of the ten non-fiction texts from **Part 1** of the Anthology.",
             "**Q1** (2 marks) – select two words or phrases (Text One).",
             "**Q2** (4 marks) – in your own words (Text One).",
             "**Q3** (5 marks) – explain what we learn (Text One).",
             "**Q4** (12 marks) – how does the writer use **language and structure** (Text Two, the Anthology text).",
             "**Q5** (22 marks) – **compare** the writers’ ideas and perspectives (both texts).",
             "**Section B – Transactional Writing** (45 minutes, 45 marks): **one** task from a choice of two – e.g. a speech, article, letter, guide or review."] },
    { h: "Paper 2 in detail",
      list: ["**Section A – Reading** (45 minutes, 30 marks): **one** essay question on a poem or story from **Part 2** of the Anthology. The text is printed in the paper.",
             "**Section B – Imaginative Writing** (45 minutes, 30 marks): **one** task from a choice of three – usually “write about a time when…”, a story with a given title, or a story prompted by images."] },
    { h: "The assessment objectives (AOs)",
      list: ["**AO1** – read and understand; select and interpret information, ideas and perspectives.",
             "**AO2** – analyse how writers use **language and structure** to achieve effects.",
             "**AO3** – **compare** writers’ ideas and perspectives (Paper 1, Q5).",
             "**AO4** – write effectively for a purpose and audience (content and organisation).",
             "**AO5** – write accurately: vocabulary, sentences, paragraphs, **spelling, punctuation and grammar**."],
      tip: "In the writing tasks, AO5 is worth 18 of 45 marks (Paper 1) and 12 of 30 (Paper 2) – so checking your work is worth real marks." },
    { h: "Timing plan for Paper 1, Section A",
      list: ["Read both texts carefully: about **15 minutes**.",
             "Q1: **2–3 minutes**. Q2: **5 minutes**. Q3: **7 minutes**.",
             "Q4: **20 minutes**. Q5: **35 minutes**.",
             "Marks guide your time: about **2 minutes per mark** for the reading questions."] },
    { h: "Access arrangements",
      p: ["If you have extra time, a reader, a scribe or a word processor in school exams, check with the school’s Learning Support team that the same arrangements are in place for your GCSEs. Practise in the way you will sit the exam."] }
  ],
  cards: [
    { q: "How long is Paper 1?", a: "2 hours 15 minutes (90 marks, 60%)." },
    { q: "How long is Paper 2?", a: "1 hour 30 minutes (60 marks, 40%)." },
    { q: "What is Text Two in Paper 1?", a: "A non-fiction text from Part 1 of the Anthology." },
    { q: "How many marks is Paper 1 Q4?", a: "12 – language and structure in the Anthology text." },
    { q: "How many marks is Paper 1 Q5?", a: "22 – comparing both texts." },
    { q: "What does Paper 1 Section B ask for?", a: "One piece of transactional writing (45 marks) from a choice of two." },
    { q: "What is in Paper 2 Section A?", a: "One essay question on a poem or story from Part 2 of the Anthology (30 marks)." },
    { q: "What is in Paper 2 Section B?", a: "One piece of imaginative writing from a choice of three (30 marks)." },
    { q: "What is AO2?", a: "Analysing how writers use language and structure." },
    { q: "What is AO5?", a: "Accurate writing: vocabulary, sentences, spelling, punctuation and grammar." },
    { q: "Are the Anthology texts printed in the exam?", a: "Yes." }
  ],
  quiz: [
    { q: "Which question on Paper 1 compares the two texts?", options: ["Q5", "Q1", "Q3", "Q4"], answer: 0, explain: "Q5 – 22 marks." },
    { q: "Which part of the Anthology does Paper 1 use?", options: ["Part 1 (non-fiction)", "Part 2 (poetry and prose)", "Part 3 (poems for Literature)", "None"], answer: 0, explain: "Paper 2 uses Part 2." },
    { q: "How many writing tasks do you answer on Paper 2?", options: ["One, from a choice of three", "Two", "Three", "One, with no choice"], answer: 0, explain: "Choose ONE of the three." },
    { type: "tf", q: "In Paper 1 Q4 you write about the unseen text.", answer: false, explain: "Q4 is about Text Two, the Anthology text." },
    { type: "match", q: "Match the question to its marks.", pairs: [["Paper 1 Q1", "2 marks"], ["Paper 1 Q4", "12 marks"], ["Paper 1 Q5", "22 marks"], ["Paper 1 Section B", "45 marks"]], explain: "Marks tell you how long to spend." },
    { q: "About how long should you spend on Paper 1 Q5?", options: ["35 minutes", "5 minutes", "1 hour 30 minutes", "10 minutes"], answer: 0, explain: "It’s the biggest reading question." },
    { q: "Which AO is about writing accurately?", options: ["AO5", "AO1", "AO2", "AO3"], answer: 0, explain: "AO5: spelling, punctuation, grammar, vocabulary, sentences." }
  ],
  sources: [],
  exam: [],
  essays: [],
  words: [
    { w: "anthology", syl: "an-thol-o-gy", say: "an, thol, uh, jee", def: "A collection of texts.", tip: "**th** in the middle: an**th**ology." },
    { w: "transactional", syl: "trans-ac-tion-al", say: "tranz, ack, shun, ul", def: "Writing for a real purpose and audience.", tip: "**trans** + **action** + **al**." },
    { w: "imaginative", syl: "i-mag-in-a-tive", say: "ih, maj, in, uh, tiv", def: "Creative, using imagination.", tip: "**imagine** drops the e: imagin**ative**." },
    { w: "perspective", syl: "per-spec-tive", say: "per, spec, tiv", def: "A point of view.", tip: "**per** + **spec** + **tive**." },
    { w: "analyse", syl: "an-a-lyse", say: "an, uh, lize", def: "Examine closely to explain how it works.", tip: "British spelling ends **-yse**." }
  ]
});

/* ---------------------------------------------------------------- Q1-3 */
secs.push({
  id: "g-p1-short", group: P1, icon: "🔎", title: "Paper 1, Questions 1–3: the unseen text",
  notes: [
    { h: "Text One",
      p: ["Questions 1–3 are all about **Text One**, an unseen non-fiction text: an article, a piece of travel writing, autobiography, a speech… Past texts include a deaf actor winning a dance show, a rescue in the jungle, and a family adopting a penguin.",
          "These three questions are worth **11 marks** together and test **AO1** – understanding. They are your chance to bank marks quickly."] },
    { h: "Question 1 (2 marks)",
      list: ["“**From lines 1–4, select two words or phrases that describe…**”",
             "Copy two **short**, **different** words or phrases from **only those lines**.",
             "No explanation needed. Spend 2–3 minutes."] },
    { h: "Question 2 (4 marks)",
      list: ["“**Look again at lines 17–28. In your own words, describe / explain…**”",
             "Do **not** quote. Use your own words. Copying the text scores very little.",
             "Make **four** clear, separate points, working through the lines in order.",
             "Spend about 5 minutes."],
      tip: "Keep the meaning, change the words: “She was utterly drained” → “She was extremely tired.”" },
    { h: "Question 3 (5 marks)",
      list: ["“**From lines 29–40, explain what we learn about…** You may support your points with brief quotations.”",
             "Make about **five** points that answer the focus of the question, with **brief** quotations or references.",
             "Go beyond the obvious – **infer**: what does the detail suggest about the person or experience?",
             "Spend about 7 minutes."] },
    { h: "Common mistakes",
      list: ["Using lines outside the ones given.",
             "Quoting in Question 2 when it says “in your own words”.",
             "Writing about language techniques – these questions want understanding, not analysis.",
             "Spending too long here and running out of time for Questions 4 and 5."] }
  ],
  cards: [
    { q: "Which text are Questions 1–3 about?", a: "Text One – the unseen non-fiction text." },
    { q: "Paper 1 Q1: what do you do?", a: "Select two short words or phrases from the given lines (2 marks)." },
    { q: "Paper 1 Q2: what must you NOT do?", a: "Quote – it asks for your own words (4 marks)." },
    { q: "Paper 1 Q3: how many points?", a: "About five, with brief quotations (5 marks)." },
    { q: "Which AO do Questions 1–3 test?", a: "AO1 – reading and understanding." },
    { q: "How long for Questions 1–3 together?", a: "About 15 minutes." }
  ],
  quiz: [
    { q: "Q2 says “In your own words”. The text says “The crowd was spellbound.” Which answer is best?", options: ["The audience couldn’t take their eyes off the performance.", "The crowd was spellbound.", "“spellbound”", "The writer uses a metaphor."], answer: 0, explain: "Same meaning, your own words." },
    { q: "Q1 asks for two phrases from lines 1–4. You find a perfect phrase in line 6. Should you use it?", options: ["No – only lines 1–4 count", "Yes – any good phrase is fine", "Only if you explain it", "Yes, if it is short"], answer: 0, explain: "Stick to the lines given." },
    { type: "tf", q: "Question 3 rewards analysis of language techniques.", answer: false, explain: "It rewards understanding and inference about the content." },
    { q: "For a 4-mark own-words question, how many points should you make?", options: ["Four", "One long one", "Ten", "Two"], answer: 0, explain: "About one mark per clear point." },
    { type: "match", q: "Match the question to the skill.", pairs: [["Q1", "find two words or phrases"], ["Q2", "explain in your own words"], ["Q3", "explain what we learn, with brief quotes"], ["Q4", "analyse language and structure"]], explain: "Know exactly what each question wants." }
  ],
  sources: [
    { title: "Practice Text One: The Lighthouse Keeper’s Daughter", origin: "A newspaper feature written for this app. Lines are numbered in brackets.",
      text: "(1) For thirty years, Ellen Morgan lived at the edge of the world. (2) Her father kept the lighthouse on Skerry Rock, a lump of granite eleven miles from the nearest shop. (3) “People think it was lonely,” she laughs, “but I was never bored for a single minute.” (4) She learned to read by the light of the great lamp, and to swim in the freezing harbour before she could walk properly. (5) Supplies came by boat once a fortnight – if the weather allowed. (6) In the winter of 1962, it didn’t: for seven weeks the family lived on tinned peaches, porridge and the fish her father caught. (7) “We were hungry, I suppose,” she shrugs, “but Dad made it into a game. (8) We had competitions to see who could make a biscuit last longest.” (9) School was a correspondence course; her lessons arrived in brown envelopes, and she posted her homework back to a teacher she never met. (10) When the lighthouse became automatic in 1985, the family had to leave. (11) Ellen, then thirty, cried for a week. (12) Today she lives in a busy town, but she keeps a photograph of Skerry Rock above her bed, “so it’s the first thing I see”.",
      questions: [
        { q: "Q1-style: From sentences 1–3, which phrase shows how remote the lighthouse was?", options: ["“eleven miles from the nearest shop”", "“she laughs”", "“For thirty years”", "“I was never bored”"], answer: 0, explain: "A precise detail showing the distance." },
        { q: "Q2-style: In your own words, how did the family cope in winter 1962?", options: ["They ate the little food they had and the father turned the shortage into fun.", "“tinned peaches, porridge and the fish”", "They moved to the town.", "They bought supplies every week."], answer: 0, explain: "Own words, covering the key ideas." },
        { q: "Q3-style: What do we learn about Ellen’s feelings about leaving?", options: ["She was heartbroken and still feels attached to the lighthouse", "She was glad to leave", "She has forgotten it", "She never lived there"], answer: 0, explain: "She “cried for a week” and keeps a photo above her bed." }],
      ask: { q: "From sentences 4–12, explain what we learn about Ellen’s childhood on Skerry Rock. You may support your points with brief quotations. (5 marks)", model: "Ellen grew up very independently – she learned to swim “before she could walk properly”. Life could be hard: supplies only came once a fortnight and in 1962 the family was cut off for seven weeks. Her father made hardship fun, turning hunger into “a game”, which suggests the family was close and resilient. Her education was unusual – a correspondence course with a teacher she “never met”. She loved the lighthouse deeply: leaving made her cry “for a week”, and she still keeps its photograph above her bed so it is “the first thing I see”." } }
  ],
  exam: [
    { q: "Using The Lighthouse Keeper’s Daughter, **from sentences 1–3, select two words or phrases that describe Ellen’s attitude to life on the lighthouse.**", marks: 2,
      points: ["“she laughs”", "“I was never bored for a single minute”"],
      model: "1. “she laughs” 2. “never bored for a single minute”" },
    { q: "**Look again at sentences 5–9. In your own words, explain how the family managed life on the rock.**", marks: 4,
      points: ["Food and supplies only arrived every two weeks, weather permitting", "In a bad winter they survived on very little food for weeks", "The father kept spirits up by turning hunger into games", "Ellen was taught by post by a teacher far away"],
      model: "Supplies were only delivered every two weeks, and only if the sea was calm. One winter they were cut off for weeks and had to survive on very basic food. Her father helped them cope by turning the hunger into fun competitions. Ellen didn’t go to a normal school – her lessons were sent and returned by post." }
  ],
  essays: [],
  words: [
    { w: "describe", syl: "de-scribe", say: "di, skribe", def: "Say what something is like.", tip: "**de** + **scribe**." },
    { w: "explain", syl: "ex-plain", say: "ex, plane", def: "Make clear why or how.", tip: "explain → expl**a**nation (the i disappears)." },
    { w: "quotation", syl: "quo-ta-tion", say: "kwoe, tay, shun", def: "Words copied exactly from a text.", tip: "**qu** + **ota** + **tion**." },
    { w: "experience", syl: "ex-pe-ri-ence", say: "ex, peer, ee, ence", def: "Something that happens to you.", tip: "Ends **-ence**." }
  ]
});

/* ---------------------------------------------------------------- Q4 */
secs.push({
  id: "g-p1-q4", group: P1, icon: "🔬", title: "Paper 1, Question 4: language and structure",
  notes: [
    { h: "The question",
      p: ["“**How does the writer, [name], use language and structure in Text Two to…** (e.g. interest and engage the reader / convey his views about being dyslexic / convey the difficulties he faces)?” **12 marks**, about **20 minutes**.",
          "Text Two is always the **Anthology** text, so you will have studied it. It tests **AO2**: analysing how writers use **language** (words, techniques) and **structure** (order, shape, sentences)."],
      tip: "Read the **focus** of the question carefully – everything you write must link back to it." },
    { h: "What the top level needs",
      list: ["**Perceptive** analysis – exploring the effects of particular words and techniques, not just naming them.",
             "Comments on **both language and structure**.",
             "Well-chosen, **brief** quotations (a few words each).",
             "Points that link back to the **focus** of the question.",
             "Work through the text in order so you cover the **beginning, middle and end**."] },
    { h: "Language to look for",
      list: ["Word choice and **connotations**; **emotive** language; **imagery** (similes, metaphors, personification).",
             "**Tone**: humorous, critical, admiring, ironic, reflective.",
             "Speech features in a talk: **direct address**, **repetition**, **rhetorical questions**, **anecdotes**.",
             "Facts, statistics and **quotations** from other people (e.g. a wife, an expert)."] },
    { h: "Structure to look for",
      list: ["How the text **opens** (a hook, a bold statement, a scene) and **ends** (a reflection, a twist, a call).",
             "**Shifts**: past to present, outside to inside, one mood to another.",
             "**Sentence forms**: short sentences for drama, long sentences for a rush of detail, **minor sentences** (fragments) like “Then silence.”",
             "**Paragraph** lengths, lists, repetition, dialogue, **tense** (e.g. a switch into the present tense to make a moment vivid)."] },
    { h: "A paragraph that scores",
      p: ["“At the climax, Ralston switches to short, broken sentences and slows time down: ‘The next three seconds play out at a tenth of their normal speed.’ This structure stretches the moment, so the reader experiences the accident almost frame by frame, which makes the danger feel horribly real. The two-word sentence ‘Then silence.’ is a sudden stop after the noisy list of verbs (‘smashes’, ‘crushes’), creating shock.”"],
      tip: "**What** the writer does → **quotation** → **effect** on the reader → **link** to the question." }
  ],
  cards: [
    { q: "Which text is Paper 1 Q4 about?", a: "Text Two – the Anthology text." },
    { q: "How many marks and minutes for Q4?", a: "12 marks, about 20 minutes." },
    { q: "Which AO does Q4 test?", a: "AO2 – language and structure." },
    { q: "What must you write about besides language?", a: "Structure." },
    { q: "What is a minor sentence?", a: "A sentence fragment without a main verb, e.g. “Then silence.”" },
    { q: "Why might a writer switch into the present tense?", a: "To make a moment feel immediate and vivid." },
    { q: "What makes analysis “perceptive”?", a: "Exploring the effects of particular words in detail and linking to the focus." }
  ],
  quiz: [
    { q: "Which is the strongest sentence for Q4?", options: ["The verb “consumes” makes the falling rock seem like a monster swallowing the sky, showing how trapped and helpless Ralston is.", "Ralston uses a verb.", "The rock falls on his arm.", "There are lots of techniques in the text."], answer: 0, explain: "Quotation + effect + link." },
    { q: "Which is a STRUCTURE comment?", options: ["The text ends with a reflective one-line paragraph.", "The word “fury” is powerful.", "There is a simile.", "The writer uses emotive language."], answer: 0, explain: "It’s about the shape of the text." },
    { type: "tf", q: "In Q4 you should compare Text One and Text Two.", answer: false, explain: "That’s Q5. Q4 is Text Two only." },
    { q: "The question says “to convey his views about being dyslexic”. What should every point link to?", options: ["His views about being dyslexic", "Any technique you can find", "Text One", "Your own views"], answer: 0, explain: "Stick to the focus." },
    { type: "match", q: "Match the feature to the likely effect.", pairs: [["Short sentence", "drama, shock"], ["List", "builds up detail or overwhelm"], ["Direct address (“you”)", "involves the reader"], ["Cyclical ending", "brings the text full circle"]], explain: "Always say what the effect is." }
  ],
  sources: [],
  exam: [
    { q: "**How does the writer, Aron Ralston, use language and structure in ‘127 Hours: Between a Rock and a Hard Place’ to convey the difficulties he faces?** Support your answer with close reference to the extract, including brief quotations.", marks: 12, check: true,
      points: ["Technical, precise description of the climb (“stemming”, “chimneying”) – shows his skill and calm at first", "Measurements and detail – builds a realistic picture of the narrow slot", "Present tense throughout – immediacy, we experience it with him", "Turning point: the chockstone moves – “Instantly, I know this is trouble”", "Personification/imagery: the boulder “consumes the sky”", "Time slows down – “a tenth of their normal speed” – structure stretches the moment", "List of violent verbs (smashes, crushes, tearing) then the minor sentence “Then silence.”", "Shock and pain: “Good God, my hand.” – short exclamations, panic", "Effects explained and linked to “the difficulties he faces”"],
      model: "Ralston begins calmly and technically, explaining how he “stem[s]” across the slot, which shows his experience and makes the reader trust him – so the disaster is more shocking. Writing in the present tense makes every moment immediate. The turning point is marked by the short sentence “Instantly, I know this is trouble”, and the image of the chockstone that “consumes the sky” makes the rock seem enormous, like a predator. Structurally he slows time down – “a tenth of their normal speed” – and lists violent verbs (“smashes”, “crushes”, “tearing”) before the minor sentence “Then silence.”, which creates a terrible stillness. The fragment “Good God, my hand.” captures his panic and pain, showing the reader how desperate his situation is." }
  ],
  essays: [
    { q: "How does Benjamin Zephaniah use language and structure in ‘Young and Dyslexic? You’ve got it going on’ to convey his views about being dyslexic?", badge: "Paper 1 · Q4",
      paras: [
        { label: "Paragraph 1: the opening",
          point: ["Zephaniah opens with a confident statement that turns dyslexia into a strength.", "The article is about dyslexia.", "Zephaniah is a poet."],
          evidence: ["“We are the architects, we are the designers.”", "He went to school in England.", "The article was in The Guardian."],
          explain: ["The repeated structure and inclusive “we” make dyslexic readers feel proud and part of a creative group – the tone is positive from the start.", "This shows he is famous.", "So it is a newspaper article."] },
        { label: "Paragraph 2: school",
          point: ["He uses anecdotes from school to show how badly he was treated.", "He talks about his teachers.", "He went to many schools."],
          evidence: ["A teacher told him: “Shut up, stupid boy.”", "He liked football.", "He was 13 when he left."],
          explain: ["Quoting the teacher’s cruel words directly makes the reader feel the injustice – his creative idea was answered with an insult.", "This means he was sporty.", "So he left school early."] },
        { label: "Paragraph 3: the ending",
          point: ["He ends by speaking directly to young dyslexic readers with reassurance.", "The article ends.", "He is a professor now."],
          evidence: ["“If you’re dyslexic… just remember: it’s not you.”", "He works at Brunel University.", "He writes novels."],
          explain: ["Direct address and the short, emphatic “it’s not you” shift the blame away from the reader – the structure moves from his story to advice for others.", "This shows he has a good job.", "So he is a writer."] }
      ] }
  ],
  words: [
    { w: "language", syl: "lan-guage", say: "lang, gwij", def: "The words and techniques a writer uses.", tip: "**gua** in the middle: lan**gua**ge." },
    { w: "technique", syl: "tech-nique", say: "tek, neek", def: "A method a writer uses.", tip: "Ends **-nique** (says “neek”)." },
    { w: "immediacy", syl: "im-me-di-a-cy", say: "im, ee, dee, uh, see", def: "The feeling of being right there, now.", tip: "Double **mm**." },
    { w: "emphasise", syl: "em-pha-sise", say: "em, fuh, size", def: "To give special importance to.", tip: "**ph** = f; British **-ise**." },
    { w: "conveys", syl: "con-veys", say: "con, vayz", def: "Communicates or gets across.", tip: "**con** + **veys**." }
  ]
});

/* ---------------------------------------------------------------- Q5 */
secs.push({
  id: "g-p1-q5", group: P1, icon: "⚖️", title: "Paper 1, Question 5: comparing the texts",
  notes: [
    { h: "The question",
      p: ["“**Compare how the writers present their ideas and perspectives about** (their experiences / the events described / storytelling). Support your answer with detailed examples from **both texts**, including brief quotations.” **22 marks**, about **35 minutes**.",
          "It tests **AO3** – comparing ideas and perspectives **and** how they are conveyed. Text One is the unseen text you used for Q1–3; Text Two is the Anthology text you used for Q4."] },
    { h: "Ideas and perspectives",
      list: ["**Ideas** – what each writer says about the topic.",
             "**Perspectives** – their attitude or viewpoint: admiring, critical, amused, frightened, reflective, defiant…",
             "Look for **similarities** (both writers face danger) and **differences** (one is thrilled, one is terrified; one looks back years later, one writes in the moment)."] },
    { h: "Plan in 5 minutes",
      list: ["Jot down 3–4 **comparison points** – ideas that appear in both texts.",
             "For each point, find a **brief quotation** from **each** text.",
             "Decide the **overall** similarity and difference for your introduction.",
             "Consider **how** the writers convey their views too: form (speech, article, memoir), tone, language, structure."] },
    { h: "Write it up",
      list: ["**Introduction**: one or two sentences summing up the key similarity and difference.",
             "**3–4 paragraphs**, each comparing **one idea across both texts**, using connectives (*similarly, whereas, in contrast*).",
             "Include methods: “Both writers use anecdotes, but whereas Adichie’s are gently humorous, …”",
             "**Conclusion**: the most important difference in perspective."],
      tip: "A balanced answer that covers **both texts fully** scores higher than a brilliant answer on one text." }
  ],
  cards: [
    { q: "How many marks is Paper 1 Q5?", a: "22 (about 35 minutes)." },
    { q: "Which AO does Q5 test?", a: "AO3 – comparing ideas and perspectives and how they are conveyed." },
    { q: "Which texts does Q5 use?", a: "Both Text One (unseen) and Text Two (Anthology)." },
    { q: "What is a perspective?", a: "A writer’s attitude or viewpoint." },
    { q: "What should each paragraph compare?", a: "One idea, across both texts, with quotations from each." },
    { q: "What should the introduction do?", a: "Sum up the main similarity and difference." }
  ],
  quiz: [
    { q: "Which opening sentence is best for Q5?", options: ["Both writers describe a dangerous adventure, but whereas Ralston faces it alone and in agony, the writer of Text One is rescued quickly and treats it lightly.", "Text One is about a rescue.", "I am going to compare the texts.", "Ralston was born in 1975."], answer: 0, explain: "It gives the overall similarity and difference." },
    { type: "tf", q: "In Q5 you only need to discuss what the writers think, not how they show it.", answer: false, explain: "Ideas AND how they are conveyed." },
    { q: "Which connective introduces a difference?", options: ["In contrast", "Likewise", "Similarly", "In the same way"], answer: 0, explain: "In contrast = difference." },
    { q: "What does “balanced” mean in a comparison?", options: ["Both texts get roughly equal attention", "You agree with both writers", "Every paragraph is the same length", "You only use one quotation"], answer: 0, explain: "Cover both texts properly." },
    { type: "match", q: "Match the perspective to the description.", pairs: [["Critical", "disapproving"], ["Admiring", "full of praise"], ["Reflective", "thinking back thoughtfully"], ["Defiant", "refusing to be beaten"]], explain: "Name the perspective precisely." }
  ],
  sources: [],
  exam: [
    { q: "**Compare how the writers of ‘The Lighthouse Keeper’s Daughter’ (Practice reading in Questions 1–3) and ‘Chinese Cinderella’ present their ideas and perspectives about childhood.** Support your answer with detailed examples from both texts.", marks: 22, check: true,
      points: ["Introduction: both look back on unusual childhoods; Ellen’s is happy and secure, Adeline’s is anxious and longing for approval", "Family: Ellen’s father turns hunger into a game vs Adeline’s father is distant – his room is “the Holy of Holies”", "Feelings: Ellen “never bored” vs Adeline’s dread – “like a persistent toothache”", "Achievement / education: correspondence lessons vs the writing prize that finally makes her father proud", "Methods: journalist’s third-person feature with quotations vs first-person memoir with inner thoughts and rhetorical questions", "Endings: Ellen’s nostalgia (photo above her bed) vs Adeline’s joy at being allowed to go to England", "Comparative connectives and quotations from both texts throughout"],
      model: "Both texts look back on unusual childhoods, but whereas Ellen remembers a secure and happy life with a loving father, Adeline Yen Mah presents a childhood shaped by fear and a longing for her father’s approval. Ellen’s father “made it into a game” when food ran out, suggesting warmth; in contrast, Adeline is “summoned” to her father’s room, “the Holy of Holies”, a religious metaphor that shows how distant and powerful he seems. … (continue with feelings, methods and endings)." }
  ],
  essays: [],
  words: [
    { w: "comparison", syl: "com-par-i-son", say: "com, parr, ih, sun", def: "Looking at similarities and differences.", tip: "compare → compar**i**son." },
    { w: "similarly", syl: "sim-i-lar-ly", say: "sim, ill, uh, lee", def: "In the same way.", tip: "**similar** + **ly**." },
    { w: "contrast", syl: "con-trast", say: "con, trast", def: "A clear difference.", tip: "**con** + **trast**." },
    { w: "attitude", syl: "at-ti-tude", say: "at, ih, tyood", def: "A way of thinking or feeling.", tip: "Double **tt**." }
  ]
});

/* ---------------------------------------------------------------- NF group A */
secs.push({
  id: "g-nf-a", group: NF, icon: "🗣️", title: "Non-fiction: identity, voice and seeing others",
  hints: TH,
  notes: [
    { h: "The four texts",
      list: ["**The Danger of a Single Story** – Chimamanda Ngozi Adichie (speech)",
             "**Young and Dyslexic? You’ve got it going on** – Benjamin Zephaniah (newspaper article)",
             "**Chinese Cinderella** – Adeline Yen Mah (autobiography)",
             "**A Passage to Africa** – George Alagiah (memoir by a journalist)"],
      tip: "All four are about **how people are seen** – by others and by themselves." },
    { h: "The Danger of a Single Story (Adichie)",
      list: ["A **TED talk** (2009) by the Nigerian novelist. She argues that hearing only **one story** about a people or place creates **stereotypes**.",
             "**Anecdotes**: as a child she wrote stories about white, blue-eyed characters who ate apples and talked about the weather – because those were the only books she read; she pitied her family’s houseboy, Fide, until she saw a beautiful basket his brother had made: “Their poverty was my single story of them.”",
             "At university in the USA, her roommate was surprised she spoke English and asked to hear her “tribal music” – Adichie played Mariah Carey. The roommate had “a single story of catastrophe” about Africa.",
             "She admits her **own guilt**: in Mexico she was ashamed to realise she had believed a single story of Mexicans.",
             "**Methods**: gentle **humour**, honest **anecdotes**, **repetition** of “single story”, direct statements (“Stories matter. Many stories matter.”), a hopeful ending about regaining “a kind of paradise”."] },
    { h: "Young and Dyslexic? (Zephaniah)",
      list: ["The poet Benjamin Zephaniah (1958–2023) describes growing up with **undiagnosed dyslexia**. Teachers showed “no compassion, no understanding and no humanity”.",
             "**Anecdotes**: a teacher told him “Shut up, stupid boy” when he asked a creative question; another told him to go and play football instead of getting help with writing – stereotyping.",
             "He was expelled from school at 13 and was in trouble with the police, but he “never thought I was stupid… I just had self-belief.”",
             "He was told he was dyslexic at 21, at an adult education class (“Do I need an operation?”). He became a poet, novelist and **professor of poetry**.",
             "Message: dyslexia can be a **creative strength** – “We are the architects, we are the designers.” If you are dyslexic and feel held back, “it’s not you.”",
             "**Methods**: conversational, honest **tone**; **anecdotes**; **statistics** (prisons and architects); **direct address** to young readers at the end."] },
    { h: "Chinese Cinderella (Adeline Yen Mah)",
      list: ["An **autobiography**. Adeline is an unwanted daughter in a wealthy family in Hong Kong; her stepmother and father treat her coldly.",
             "In this extract (aged 14, at boarding school), she is called home unexpectedly and fears the worst – “like a persistent toothache”.",
             "Her father, normally distant (his room is “the Holy of Holies”), is pleased: she has won an **international play-writing competition**. “For once, he was proud of me.”",
             "She dares to ask to go to university in England. He agrees – but scoffs at her wish to be a writer (“You are going to starve!”) and decides she will study medicine.",
             "**Methods**: first person; **inner thoughts** and **rhetorical questions** (“Is this a giant ruse…?”); contrasts between dread and joy; hyperbole (“reach the stars”); the ending quotes Wordsworth: “Bliss was it in that dawn to be alive.”"] },
    { h: "A Passage to Africa (George Alagiah)",
      list: ["A BBC journalist remembers reporting on the **famine and civil war in Somalia** in the early 1990s.",
             "He describes the suffering he saw in villages and camps, and asks uncomfortable questions about **reporters** who become used to suffering and treat victims as stories.",
             "The emotional centre is a brief encounter with a man who **smiled** at him – a moment of shared humanity and embarrassment that Alagiah has never forgotten.",
             "**Methods**: vivid, often shocking **description**; a **reflective**, guilty tone; a shift from the many victims to **one individual**."] }
  ],
  people: [
    { name: "The Danger of a Single Story", icon: "🌍", role: "A speech by Chimamanda Ngozi Adichie about stereotypes, told through anecdotes about Fide, her American roommate and a trip to Mexico.", why: "Stories matter: one story about a people creates stereotypes; many stories restore dignity." },
    { name: "Young and Dyslexic?", icon: "🧠", role: "Benjamin Zephaniah’s article about being failed by school, diagnosed with dyslexia at 21, and becoming a professor of poetry.", why: "Dyslexia can be a creative strength – “it’s not you”." },
    { name: "Chinese Cinderella", icon: "🏆", role: "Adeline Yen Mah’s memoir: called home, she finds her father proud because she has won a writing prize.", why: "A neglected daughter’s longing for her father’s approval." },
    { name: "A Passage to Africa", icon: "📺", role: "George Alagiah’s memoir of reporting on famine and war in Somalia.", why: "The guilt of the observer, and one man’s smile that showed shared humanity." }
  ],
  quotes: [
    { t: "Their poverty was my single story of them.", who: "Adichie", where: "The Danger of a Single Story – about Fide’s family", note: "She realises pity had stopped her seeing them as people who could create things.", gap: "poverty" },
    { t: "a single story of catastrophe", who: "Adichie", where: "The Danger of a Single Story – her American roommate", note: "The roommate could only imagine Africa as a place of disaster.", gap: "catastrophe" },
    { t: "Stories matter. Many stories matter.", who: "Adichie", where: "The Danger of a Single Story – near the end", note: "Short, repeated sentences make her central message memorable.", gap: "matter" },
    { t: "We are the architects, we are the designers.", who: "Zephaniah", where: "Young and Dyslexic? – the opening", note: "Repetition and inclusive “we” turn dyslexia into a creative strength.", gap: "architects" },
    { t: "no compassion, no understanding and no humanity", who: "Zephaniah", where: "Young and Dyslexic? – his schooling", note: "A triple with repeated “no” – a damning verdict on schools of the past.", gap: "humanity" },
    { t: "I just had self-belief.", who: "Zephaniah", where: "Young and Dyslexic?", note: "A short, confident sentence – the key to his success.", gap: "self-belief" },
    { t: "like a persistent toothache", who: "Adeline Yen Mah", where: "Chinese Cinderella – fearing she must leave school", note: "A simile for a nagging, painful worry she can’t escape.", gap: "toothache" },
    { t: "For once, he was proud of me.", who: "Adeline Yen Mah", where: "Chinese Cinderella – after the prize", note: "“For once” reveals how rarely she has felt approved of.", gap: "proud" },
    { t: "I only had to stretch out my hand to reach the stars.", who: "Adeline Yen Mah", where: "Chinese Cinderella", note: "Hyperbole – overwhelming joy and hope.", gap: "stars" }
  ],
  cards: [
    { q: "Who wrote The Danger of a Single Story, and what form is it?", a: "Chimamanda Ngozi Adichie – a speech (TED talk)." },
    { q: "What is a “single story”, according to Adichie?", a: "Showing a people as only one thing, over and over, which creates stereotypes." },
    { q: "Who was Fide?", a: "The houseboy whose family Adichie pitied – until she saw a basket his brother made." },
    { q: "What music did Adichie play for her roommate?", a: "Mariah Carey – not the “tribal music” the roommate expected." },
    { q: "When was Benjamin Zephaniah told he was dyslexic?", a: "At 21, at an adult education class." },
    { q: "What job did Zephaniah later have at Brunel University?", a: "Professor of poetry and creative writing." },
    { q: "Why is Adeline called home in Chinese Cinderella?", a: "She has won an international play-writing competition." },
    { q: "What does Adeline’s father decide she will study?", a: "Medicine (obstetrics), not writing." },
    { q: "What is A Passage to Africa about?", a: "George Alagiah reporting on famine and war in Somalia, and the guilt of the observer." }
  ],
  quiz: [
    { q: "What does Adichie’s anecdote about Fide’s family show?", options: ["Pity can stop us seeing people fully", "Fide was lazy", "Her mother was unkind", "Baskets are valuable"], answer: 0, explain: "“Their poverty was my single story of them.”" },
    { q: "How does Adichie admit her own guilt?", options: ["She describes believing a single story about Mexicans", "She says she was rude to Fide", "She apologises to her roommate", "She doesn’t"], answer: 0, explain: "In Guadalajara she felt “overwhelmed with shame”." },
    { q: "What is Zephaniah’s main message?", options: ["Dyslexia can be a creative strength – it’s not your fault", "Dyslexic people can’t succeed", "Teachers were always kind", "Reading is unimportant"], answer: 0, explain: "“If you’re dyslexic… it’s not you.”" },
    { q: "Which technique is “Shut up, stupid boy”?", options: ["A quoted anecdote that shows cruelty", "A statistic", "A metaphor", "A rhetorical question"], answer: 0, explain: "Quoting the teacher makes the injustice vivid." },
    { q: "In Chinese Cinderella, what does “the Holy of Holies” suggest about her father’s room?", options: ["It is sacred, forbidden and awe-inspiring", "It is a church", "It is messy", "It is cosy"], answer: 0, explain: "A religious metaphor for her father’s power and distance." },
    { type: "match", q: "Match the text to its form.", pairs: [["The Danger of a Single Story", "speech"], ["Young and Dyslexic?", "newspaper article"], ["Chinese Cinderella", "autobiography"], ["A Passage to Africa", "journalist’s memoir"]], explain: "Form affects how writers address us." },
    { type: "tf", q: "In Chinese Cinderella, her father supports her wish to become a writer.", answer: false, explain: "He scoffs: “You are going to starve!”" }
  ],
  sources: [],
  exam: [
    { q: "**How does the writer, Chimamanda Ngozi Adichie, use language and structure in ‘The Danger of a Single Story’ to convey her thoughts and opinions?**", marks: 12, check: true,
      points: ["Opens simply and personally – “I’m a storyteller.” – establishes her voice", "Anecdotes in order of her life: childhood writing → Fide → university → Mexico", "Gentle humour (apples, weather, Mariah Carey) makes serious points approachable", "Repetition of “single story” – her key idea hammered home", "Admits her own guilt – honest, persuasive, avoids preaching", "Contrasts: “dispossess and malign” vs “empower and humanize”", "Short, emphatic sentences: “Stories matter. Many stories matter.”", "Hopeful ending – “regain a kind of paradise”"],
      model: "Adichie builds her argument through a chain of personal anecdotes, moving from childhood to adulthood, so her opinion grows naturally from experience. … (develop each point with a brief quotation and its effect)." },
    { q: "**How does the writer, Adeline Yen Mah, use language and structure in ‘Chinese Cinderella’ to interest and engage the reader?**", marks: 12, check: true,
      points: ["Opening builds dread: “relentlessly”, “like a persistent toothache”", "Rhetorical questions show her anxiety (“Dare I let my guard down?”)", "Religious metaphor: “the Holy of Holies” – father’s power", "The newspaper article in capitals – a dramatic reveal", "Contrast: fear → joy (“reach the stars”)", "Father’s scornful dialogue: “You are going to starve!”", "Ending: her willing obedience and the Wordsworth quotation – bittersweet"],
      model: "Yen Mah structures the extract around a sudden reversal: dread turns to joy. … (develop with quotations and effects)." }
  ],
  essays: [],
  words: [
    { w: "stereotype", syl: "ster-e-o-type", say: "sterr, ee, oh, tipe", def: "An oversimplified idea about a group.", tip: "**stereo** + **type**." },
    { w: "dyslexia", syl: "dys-lex-i-a", say: "dis, lex, ee, uh", def: "A difference in how the brain processes words.", tip: "**dys** (with a y) + **lexia**." },
    { w: "autobiography", syl: "au-to-bi-og-ra-phy", say: "or, toe, by, og, ruh, fee", def: "A life story written by the person themselves.", tip: "**auto** (self) + **bio** (life) + **graphy** (writing)." },
    { w: "anecdote", syl: "an-ec-dote", say: "an, ick, dote", def: "A short personal story.", tip: "**an** + **ec** + **dote**." },
    { w: "humanity", syl: "hu-man-i-ty", say: "hyoo, man, ih, tee", def: "Kindness; also all people together.", tip: "**human** + **ity**." }
  ]
});

/* ---------------------------------------------------------------- NF group B */
secs.push({
  id: "g-nf-b", group: NF, icon: "🧗", title: "Non-fiction: adventure and danger",
  hints: TH,
  notes: [
    { h: "The three texts",
      list: ["**127 Hours: Between a Rock and a Hard Place** – Aron Ralston (autobiography)",
             "**Explorers, or boys messing about? Either way, taxpayer gets rescue bill** – Steven Morris (newspaper report)",
             "**The Explorer’s Daughter** – Kari Herbert (travel memoir)"],
      tip: "Good for comparison with any unseen text about risk, survival, rescue, or people and the natural world." },
    { h: "127 Hours (Aron Ralston)",
      list: ["In 2003, climber Aron Ralston was hiking alone in a narrow canyon in Utah when a boulder (a “chockstone”) shifted and **trapped his right arm**. He was stuck for 127 hours before freeing himself.",
             "The extract describes the moments **before and during** the accident, in the **present tense**.",
             "It starts **calm and technical** (“stemming or chimneying”), showing his skill – then the chockstone moves: “Instantly, I know this is trouble.”",
             "**Time slows**: “The next three seconds play out at a tenth of their normal speed.” A list of violent verbs is followed by the minor sentence “Then silence.”",
             "**Panic and pain**: “Good God, my hand.” He tries to yank his arm free, desperate and frantic.",
             "**Perspective**: an experienced adventurer, honest about his fear; we live the moment with him."] },
    { h: "Explorers, or boys messing about? (Steven Morris)",
      list: ["A **Guardian newspaper report** (2003). British adventurers **Steve Brooks and Quentin Smith** crashed their small helicopter into the sea off **Antarctica** and were rescued after a nine-hour operation involving the Royal Navy, the RAF and a Chilean naval ship.",
             "The **headline** sets a **mocking, critical** tone: are they heroic explorers or “boys messing about”? – a phrase used by Brooks’s own wife.",
             "Morris reports **facts** (times, distances, the helicopter model) but also the **resentment** that taxpayers paid “tens of thousands of pounds”.",
             "He lists their past adventures (barefoot in the Himalayas, a charging gorilla) – impressive, but also slightly absurd – and notes their last expedition “ended in farce”.",
             "**Perspective**: sceptical and ironic, but balanced with quotations from others (an explorer called their survival “nothing short of a miracle”)."] },
    { h: "The Explorer’s Daughter (Kari Herbert)",
      list: ["Kari Herbert, daughter of the polar explorer Wally Herbert, spent part of her childhood among the **Inuit** of north-west **Greenland**. As an adult she returns and watches hunters **hunting narwhals** (small whales with a single long tusk).",
             "She describes the beauty of the Arctic and of the narwhals, and the skill and patience of the hunters.",
             "Her perspective is **torn**: she feels sympathy for the narwhals, but she **understands** that hunting is essential to the Inuit’s survival and culture in a harsh environment.",
             "**Methods**: vivid **descriptive** imagery of the landscape; tension as the hunt builds; a **reflective**, balanced tone."] }
  ],
  people: [
    { name: "127 Hours", icon: "🪨", role: "Aron Ralston’s first-person, present-tense account of a boulder trapping his arm in a Utah canyon.", why: "Survival, fear and pain – time slows down at the moment of the accident." },
    { name: "Explorers, or boys messing about?", icon: "🚁", role: "Steven Morris’s newspaper report on two British adventurers rescued after their helicopter crashed off Antarctica.", why: "Heroic explorers or reckless boys? The taxpayer pays." },
    { name: "The Explorer’s Daughter", icon: "🐋", role: "Kari Herbert watches Inuit hunters in Greenland hunt narwhals.", why: "Torn between sympathy for the animals and respect for a way of life." }
  ],
  quotes: [
    { t: "Instantly, I know this is trouble", who: "Ralston", where: "127 Hours – the chockstone moves", note: "Short, present-tense sentence – the turning point.", gap: "trouble" },
    { t: "the backlit chockstone falling toward my head consumes the sky", who: "Ralston", where: "127 Hours", note: "“consumes” – the rock seems to swallow the world, like a predator.", gap: "consumes" },
    { t: "Then silence.", who: "Ralston", where: "127 Hours – after the accident", note: "A minor sentence – a sudden, shocking stillness after violent action.", gap: "silence" },
    { t: "boys messing about with a helicopter", who: "Jo Vestey (Brooks’s wife), quoted by Morris", where: "Explorers, or boys messing about?", note: "Even his wife makes them sound childish – it undermines their heroism.", gap: "messing" },
    { t: "nothing short of a miracle", who: "An Antarctic explorer, quoted by Morris", where: "Explorers, or boys messing about?", note: "Shows how close they came to death – balances the mockery.", gap: "miracle" },
    { t: "Their last expedition ended in farce", who: "Morris", where: "Explorers, or boys messing about? – the opening", note: "“farce” (a ridiculous comedy) sets a mocking tone from the start.", gap: "farce" }
  ],
  cards: [
    { q: "Where was Aron Ralston trapped?", a: "In a narrow canyon in Utah, USA – a boulder trapped his right arm." },
    { q: "Which tense does Ralston use?", a: "The present tense – it makes the moment immediate." },
    { q: "What does Ralston say about time during the accident?", a: "It slows down: “a tenth of their normal speed”." },
    { q: "Who were the two explorers in Steven Morris’s report?", a: "Steve Brooks and Quentin Smith." },
    { q: "What happened to the explorers?", a: "Their helicopter crashed into the sea off Antarctica; they were rescued after nine hours." },
    { q: "Who called them “boys messing about with a helicopter”?", a: "Brooks’s wife, Jo Vestey." },
    { q: "What is Morris’s perspective?", a: "Sceptical and mocking – questioning the cost to the taxpayer." },
    { q: "What animal is hunted in The Explorer’s Daughter?", a: "The narwhal." },
    { q: "What is Kari Herbert’s perspective on the hunt?", a: "Torn – sympathy for the narwhals but respect for the Inuit’s need to hunt." }
  ],
  quiz: [
    { q: "How does Ralston’s extract begin?", options: ["Calmly and technically, describing climbing methods", "With the accident", "With his rescue", "With a flashback to childhood"], answer: 0, explain: "The calm opening makes the accident more shocking." },
    { q: "What is the effect of “Then silence.”?", options: ["A sudden, shocking stillness after violent action", "It shows he is bored", "It describes the weather", "It introduces dialogue"], answer: 0, explain: "A minor sentence after a list of violent verbs." },
    { q: "What does the headline of Morris’s report suggest?", options: ["Doubt about whether the men are heroes or reckless", "Admiration for the explorers", "That the men died", "That the rescue was cheap"], answer: 0, explain: "“Explorers, or boys messing about?”" },
    { q: "Why does Morris list the men’s past adventures?", options: ["They are impressive but also a little absurd, adding to the ironic tone", "To prove they are scientists", "To show they have never travelled", "To advertise holidays"], answer: 0, explain: "Barefoot in the Himalayas, a gorilla charge – heroic or silly?" },
    { type: "tf", q: "Kari Herbert simply condemns the Inuit hunters.", answer: false, explain: "She understands why they hunt, even though she pities the narwhals." },
    { type: "match", q: "Match the text to its perspective.", pairs: [["127 Hours", "frightened and in agony, living the moment"], ["Explorers, or boys messing about?", "sceptical and mocking"], ["The Explorer’s Daughter", "torn and reflective"], ["(all three)", "people facing extreme environments"]], explain: "Useful for Q5 comparisons." }
  ],
  sources: [],
  exam: [
    { q: "**How does the writer, Steven Morris, use language and structure in ‘Explorers, or boys messing about?’ to convey his impressions of the adventures of the two men?**", marks: 12, check: true,
      points: ["The headline’s question and “boys messing about” – mocking tone", "Opening refers to the last expedition’s “farce” – sets up scepticism", "Factual details (times, distances, Robinson R44) – credible news report", "Cost: “resentment”, “tens of thousands of pounds” – criticism", "Quotations from others: the wife (mocking), an explorer (“miracle”) – balance", "List of past exploits – impressive yet absurd (barefoot, gorilla)", "Irony and “confusion” about what they were trying to do", "Structure: drama of the rescue → background → criticism"],
      model: "Morris’s headline immediately frames the men as possibly childish… (develop with quotations and effects)." }
  ],
  essays: [],
  words: [
    { w: "expedition", syl: "ex-pe-di-tion", say: "ex, puh, dish, un", def: "A journey with a purpose, often exploring.", tip: "**ex** + **pedi** + **tion**." },
    { w: "taxpayer", syl: "tax-pay-er", say: "tax, pay, er", def: "A person who pays tax.", tip: "**tax** + **payer**." },
    { w: "sceptical", syl: "scep-ti-cal", say: "skep, tick, ul", def: "Doubtful, not easily convinced.", tip: "British spelling: **sc**eptical." },
    { w: "survival", syl: "sur-vi-val", say: "ser, vy, vul", def: "Staying alive.", tip: "**sur** + **vival**." },
    { w: "agony", syl: "ag-o-ny", say: "ag, uh, nee", def: "Extreme pain.", tip: "**ag** + **o** + **ny**." }
  ]
});

/* ---------------------------------------------------------------- NF group C */
secs.push({
  id: "g-nf-c", group: NF, icon: "🏔️", title: "Non-fiction: travel, places and nature",
  hints: TH,
  notes: [
    { h: "The three texts",
      list: ["**A Game of Polo with a Headless Goat** – Emma Levine (travel writing)",
             "**Beyond the Sky and the Earth: A Journey into Bhutan** – Jamie Zeppa (travel memoir)",
             "**H is for Hawk** – Helen Macdonald (memoir / nature writing)"] },
    { h: "A Game of Polo with a Headless Goat (Emma Levine)",
      list: ["Levine travelled through Asia writing about unusual sports. In this extract she watches an illegal **donkey-cart race** on a main road in **Karachi, Pakistan**.",
             "She and two young men (Yaqoob drives) wait for ages – “for eternity” – then join the chaotic convoy of cars following the donkeys.",
             "**Comic, lively tone**: “Formula One without rules”, “a city-centre rush hour gone anarchic”; driving needs “nerves of steel, and an effective horn”.",
             "**Lists** of noise (horns, bells, rattles) create chaos and energy. The leading donkey falls at the finish – “And then the trouble began”: gamblers argue about who won.",
             "**Perspective**: an amused, excited outsider who is thrilled to be part of it."] },
    { h: "Beyond the Sky and the Earth (Jamie Zeppa)",
      list: ["Zeppa, a young **Canadian**, went to **Bhutan** in the Himalayas to teach for two years. This is her **first night and day** in the capital, **Thimphu**.",
             "Opening: “Bhutan is all and only mountains.” She imagines them made by “a giant child gathering earth in great armfuls” – playful, childlike imagery.",
             "She is exhausted and anxious; her colleagues are “ecstatic” and she stays close “hoping to pick up some of their enthusiasm”.",
             "Details of Thimphu: no **traffic lights**, policemen with “graceful hand gestures”, shops selling the same goods, a few surprising signs of the West (a Rambo poster).",
             "**Perspective**: wonder mixed with nerves and culture shock; honest and observant."] },
    { h: "H is for Hawk (Helen Macdonald)",
      list: ["After her father’s sudden death, Macdonald decided to train a **goshawk** – a fierce bird of prey. This extract is the moment she collects the hawk.",
             "**Tension** builds as the box is opened: “Thump.” The writing switches into the **present tense** at the dramatic moment.",
             "A burst of metaphors: “She is a conjuring trick. A reptile. A fallen angel.” – the hawk is beyond description. “My heart jumps sideways.”",
             "The man who bred the hawk is calm and caring: “All at once I loved this man, and fiercely.”",
             "Twist: “It was the wrong bird.” The second hawk is completely different.",
             "**Perspective**: awe, wonder and intense emotion (her grief is in the background)."] }
  ],
  people: [
    { name: "A Game of Polo with a Headless Goat", icon: "🫏", role: "Emma Levine watches a chaotic donkey-cart race on a main road in Karachi, Pakistan.", why: "Comic, energetic travel writing – “Formula One without rules”." },
    { name: "Beyond the Sky and the Earth", icon: "⛰️", role: "Jamie Zeppa’s first day in Thimphu, the capital of Bhutan, where she has come to teach.", why: "Wonder at the mountains, nerves and culture shock." },
    { name: "H is for Hawk", icon: "🦅", role: "Helen Macdonald collects the goshawk she will train after her father’s death.", why: "Awe at the wild bird – and a twist: it’s the wrong one." }
  ],
  quotes: [
    { t: "Formula One without rules", who: "Levine", where: "A Game of Polo with a Headless Goat", note: "A comic metaphor for the chaotic, dangerous convoy.", gap: "Formula" },
    { t: "nerves of steel, and an effective horn", who: "Levine", where: "A Game of Polo with a Headless Goat", note: "A list that ends in a joke – the comic tone.", gap: "horn" },
    { t: "And then the trouble began.", who: "Levine", where: "A Game of Polo with a Headless Goat – after the race", note: "A short sentence that shifts the focus to the arguments.", gap: "trouble" },
    { t: "Bhutan is all and only mountains.", who: "Zeppa", where: "Beyond the Sky and the Earth – the opening", note: "A bold, simple opening statement that captures her first impression.", gap: "mountains" },
    { t: "a giant child gathering earth in great armfuls", who: "Zeppa", where: "Beyond the Sky and the Earth", note: "Playful imagery – she can imagine this more easily than the science.", gap: "giant" },
    { t: "It doesn’t even have traffic lights.", who: "Zeppa", where: "Beyond the Sky and the Earth – Thimphu", note: "Shows how small and different the capital is.", gap: "traffic" },
    { t: "She is a conjuring trick. A reptile. A fallen angel.", who: "Macdonald", where: "H is for Hawk", note: "A rush of metaphors – the hawk is magical, ancient and dangerous.", gap: "angel" },
    { t: "My heart jumps sideways.", who: "Macdonald", where: "H is for Hawk", note: "A short sentence – shock and awe.", gap: "sideways" },
    { t: "It was the wrong bird.", who: "Macdonald", where: "H is for Hawk", note: "An anticlimax and a twist after the drama.", gap: "wrong" }
  ],
  cards: [
    { q: "What race does Emma Levine watch?", a: "A donkey-cart race on a main road in Karachi, Pakistan." },
    { q: "What is Levine’s tone?", a: "Comic, lively and excited." },
    { q: "What happens at the end of the donkey race?", a: "The leading donkey falls; gamblers argue about who won." },
    { q: "Why did Jamie Zeppa go to Bhutan?", a: "To teach for two years." },
    { q: "What is Thimphu?", a: "The capital of Bhutan." },
    { q: "What does Zeppa imagine made the mountains?", a: "A giant child gathering earth in armfuls." },
    { q: "What bird does Helen Macdonald collect?", a: "A goshawk." },
    { q: "What is the twist in the H is for Hawk extract?", a: "It is the wrong bird." },
    { q: "Why did Macdonald decide to train a hawk?", a: "After the sudden death of her father." }
  ],
  quiz: [
    { q: "What is the effect of “Formula One without rules”?", options: ["It makes the convoy sound fast, competitive and chaotic", "It describes a real car race", "It shows Levine is bored", "It is a statistic"], answer: 0, explain: "A comic metaphor." },
    { q: "How does Zeppa feel on arriving in Bhutan?", options: ["Amazed but exhausted and nervous", "Bored", "Angry", "Completely confident"], answer: 0, explain: "She stays close to Lorna and Sasha, hoping to share their enthusiasm." },
    { q: "Why does Macdonald use so many metaphors for the hawk?", options: ["No single image can capture how amazing and strange the hawk is", "To give facts about hawks", "To show she is bored", "To describe the weather"], answer: 0, explain: "“A conjuring trick. A reptile. A fallen angel.”" },
    { q: "What is the effect of the switch into the present tense in H is for Hawk?", options: ["The moment feels vivid and immediate", "It shows it happened long ago", "It makes the writing formal", "It slows the reader down"], answer: 0, explain: "We are there as the hawk bursts out." },
    { type: "match", q: "Match the text to the place.", pairs: [["A Game of Polo with a Headless Goat", "Karachi, Pakistan"], ["Beyond the Sky and the Earth", "Thimphu, Bhutan"], ["H is for Hawk", "a harbour car park by the sea"], ["The Explorer’s Daughter", "Greenland"]], explain: "Setting is a useful comparison point." },
    { type: "tf", q: "All three texts in this topic are written by outsiders observing something new and exciting.", answer: true, explain: "Each writer is amazed by a new experience – good for Q5." }
  ],
  sources: [],
  exam: [
    { q: "**How does the writer, Jamie Zeppa, use language and structure in ‘Beyond the Sky and the Earth’ to interest the reader?**", marks: 12, check: true,
      points: ["Bold opening statement – “Bhutan is all and only mountains.”", "Repetition of “mountains” – overwhelming landscape", "Playful imagery of a “giant child” – wonder", "Contrast: scientific explanation vs her imagination", "Honest feelings – exhausted, can’t sleep, relies on colleagues", "Lists of goods in shops – detail, humour (“hideously colored”)", "Contrasts between traditional Bhutan and Western signs (Rambo poster)", "Structure: night → next day; landscape → people → town"],
      model: "Zeppa opens with a short, absolute statement… (develop with quotations and effects)." },
    { q: "**How does the writer, Emma Levine, use language and structure in ‘A Game of Polo with a Headless Goat’ to interest and engage the reader?**", marks: 12, check: true,
      points: ["Slow build-up – waiting “for eternity”, comic anticlimax of the wobbly cyclist", "Dialogue – “Coming, coming” – humour and suspense", "Lists of sounds – horns, bells, rattles – chaos", "Comic metaphors: “Formula One without rules”", "Fast-paced long sentences during the race", "Sudden fall at the finish – shift to “trouble”", "Levine’s excited, amused perspective"],
      model: "Levine builds suspense through a long, comic wait… (develop with quotations and effects)." }
  ],
  essays: [],
  words: [
    { w: "anarchic", syl: "an-ar-chic", say: "an, ar, kick", def: "Wild and without rules.", tip: "**ch** says “k”: an**arch**ic." },
    { w: "enthusiasm", syl: "en-thu-si-asm", say: "en, thyoo, zee, az, um", def: "Great excitement and interest.", tip: "Ends **-asm**." },
    { w: "landscape", syl: "land-scape", say: "land, skape", def: "The scenery of an area.", tip: "**land** + **scape**." },
    { w: "observant", syl: "ob-ser-vant", say: "ob, zer, vunt", def: "Good at noticing things.", tip: "Ends **-ant**." },
    { w: "magnificent", syl: "mag-nif-i-cent", say: "mag, nif, ih, sent", def: "Extremely impressive.", tip: "Ends **-cent**." }
  ]
});

})(window.SUBJECT.parts[1].sections);
