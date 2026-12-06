/* English Language – Year 9 (KS3), part 1: reading skills.
   Format as in english/content: notes, cards, quiz, sources (practice texts), exam, essays, words.
   The practice texts were written for this app. */
(function (secs) {
const G = "Reading skills";

/* ---------------------------------------------------------------- 1 */
secs.push({
  id: "k-retrieve", group: G, icon: "🔍", title: "Finding information",
  notes: [
    { h: "What retrieval means",
      p: ["**Retrieval** means finding information that is clearly stated in the text. It is the first skill tested in the GCSE Paper 1: “**From lines 1–4, select two words or phrases** that describe…”",
          "These questions are quick marks, so don’t overthink them – but do read the question carefully."],
      tip: "Underline the **line numbers** and the **key word** in the question (e.g. *describe how people reacted*). Only look in those lines." },
    { h: "How to answer",
      list: ["Read **only the lines given**. Answers from other lines get no marks.",
             "Copy **short** words or phrases – you don’t need whole sentences.",
             "Make sure each answer matches the question. If it asks about *feelings*, don’t give a fact about the weather.",
             "Give **separate** points. Two quotations that say the same thing may only get one mark.",
             "Don’t explain or analyse – just find."] },
    { h: "“In your own words”",
      p: ["Some questions say **“In your own words, describe / explain…”**. Now you must **not** copy the text. Put the ideas into your own, simpler words.",
          "Example: the text says “She was utterly exhausted after the long climb.” In your own words: *The climb made her very tired.*"],
      tip: "Make one point per piece of information. For a 4-mark question, aim for **four clear points**." },
    { h: "Skimming and scanning",
      list: ["**Skim** – read quickly to get the general idea (the first and last sentences of each paragraph help).",
             "**Scan** – run your eyes over the text looking for something specific: a name, a number, a key word.",
             "Use skimming first to understand the text, then scan for each question."] }
  ],
  cards: [
    { q: "What does “retrieval” mean?", a: "Finding information that is clearly stated in the text." },
    { q: "A question says “From lines 5–9”. Where should you look?", a: "Only lines 5 to 9." },
    { q: "Do you need to explain your answer in a “select two words or phrases” question?", a: "No – just copy short, accurate words or phrases." },
    { q: "What must you do when a question says “in your own words”?", a: "Rewrite the ideas in your own words – don’t copy the text." },
    { q: "What is skimming?", a: "Reading quickly to get the general idea of a text." },
    { q: "What is scanning?", a: "Looking quickly through a text for a specific detail, name or word." },
    { q: "How many points for a 4-mark “own words” question?", a: "About four clear, separate points." }
  ],
  quiz: [
    { q: "A question asks you to “select two phrases from lines 1–4”. What should you do?", options: ["Copy two short phrases from lines 1–4", "Explain the writer’s techniques", "Write a paragraph about the whole text", "Copy two phrases from anywhere"], answer: 0, explain: "Just find two accurate phrases from the lines given." },
    { q: "The text says: “The crowd roared with delight.” Which is an answer in your OWN words?", options: ["The people watching were very happy and loud.", "The crowd roared with delight.", "Roared with delight.", "It uses a metaphor."], answer: 0, explain: "Own words = the same idea, different words." },
    { type: "tf", q: "Two quotations that say exactly the same thing will usually get two marks.", answer: false, explain: "Give two DIFFERENT points." },
    { q: "Which reading method helps you find a date or name quickly?", options: ["Scanning", "Skimming", "Annotating", "Summarising"], answer: 0, explain: "Scanning = searching for something specific." },
    { q: "What is the BEST first step for any question?", options: ["Underline the line numbers and key word", "Start writing straight away", "Read the whole paper twice", "Count the paragraphs"], answer: 0, explain: "Knowing exactly where to look and what for saves time." },
    { type: "match", q: "Match the question wording to what you do.", pairs: [["Select two words or phrases", "copy short quotations"], ["In your own words", "rewrite the ideas yourself"], ["From lines 10–15", "look only in those lines"], ["Explain what we learn", "make clear points, brief quotes allowed"]], explain: "The command words tell you exactly what to do." }
  ],
  sources: [
    { title: "Practice text: The Night Market", origin: "A short travel article written for this app.",
      text: "(1) The night market opens just as the sun slips behind the harbour wall. (2) Within minutes, the empty car park is transformed: stalls spring up like mushrooms, strings of coloured bulbs flicker into life, and the air fills with the sizzle of hot oil. (3) Families arrive in noisy, excited groups; old men claim their usual plastic stools; teenagers drift between the stalls, laughing and pointing. (4) My guide, Mei, pulls me towards a tiny stall where a woman is flipping pancakes with lightning speed. (5) “Best in the city,” Mei promises. (6) She is right. (7) The pancake is crisp at the edges, soft in the middle and dripping with sweet, dark syrup. (8) By ten o’clock the crowd is so thick that I can barely move, and I realise I have stopped worrying about getting lost.",
      questions: [
        { q: "From sentence 2, which phrase shows how quickly the market appears?", options: ["“stalls spring up like mushrooms”", "“the air fills with the sizzle of hot oil”", "“the empty car park”", "“strings of coloured bulbs”"], answer: 0, explain: "Mushrooms appear suddenly – the stalls go up fast." },
        { q: "In your own words, how do the teenagers behave?", options: ["They wander around the stalls, having fun.", "They drift between the stalls, laughing and pointing.", "They sit on plastic stools.", "They sell pancakes."], answer: 0, explain: "The first answer puts the idea into new words – the second just copies." },
        { q: "What do we learn about the pancake stall owner?", options: ["She works very fast", "She is Mei’s mother", "She is old", "She sells noodles"], answer: 0, explain: "“flipping pancakes with lightning speed”." }],
      ask: { q: "In your own words, describe the writer’s experience of the night market. (4 marks)", model: "The market appears very quickly as the sun goes down and soon becomes busy and lively. All sorts of people come – families, old men and teenagers. The writer’s guide takes them to a stall that she says is the best, and the pancake is delicious. By the end the market is very crowded, but the writer feels relaxed and no longer nervous about getting lost." } }
  ],
  exam: [
    { q: "Using the practice text (The Night Market), **from sentences 2–3, select two words or phrases that describe the atmosphere of the market.**", marks: 2,
      points: ["“coloured bulbs flicker into life”", "“the sizzle of hot oil”", "“noisy, excited groups”", "“laughing and pointing”"],
      model: "1. “noisy, excited groups” 2. “the sizzle of hot oil” (any two different phrases from sentences 2–3 that show the lively atmosphere)." }
  ],
  essays: [],
  words: [
    { w: "retrieve", syl: "re-trieve", say: "ri, treev", def: "To find and bring back information.", tip: "**i before e** except after c: re-tr**ie**ve." },
    { w: "phrase", syl: "phrase", say: "fraze", def: "A small group of words.", tip: "**ph** makes the “f” sound." },
    { w: "describe", syl: "de-scribe", say: "di, skribe", def: "Say what something is like.", tip: "**de** + **scribe** (a writer)." },
    { w: "information", syl: "in-for-ma-tion", say: "in, for, may, shun", def: "Facts and details.", tip: "Ends **-tion**." },
    { w: "separate", syl: "sep-a-rate", say: "sep, uh, rate", def: "Apart, different from each other.", tip: "There’s **a rat** in sep**a rat**e." }
  ]
});

/* ---------------------------------------------------------------- 2 */
secs.push({
  id: "k-infer", group: G, icon: "🕵️", title: "Inference: reading between the lines",
  notes: [
    { h: "What inference is",
      p: ["**Inference** means working out something the writer *suggests* but doesn’t say directly. You use clues in the text, like a detective.",
          "Text: “She slammed the door and threw her bag across the room.” The writer doesn’t say she is angry – but we can **infer** it."],
      tip: "Use the words **suggests**, **implies** and **shows** – they tell the examiner you are inferring." },
    { h: "Explicit and implicit",
      list: ["**Explicit** – stated clearly, on the surface (“He was frightened”).",
             "**Implicit** – hinted at, under the surface (“His hands shook as he reached for the handle”).",
             "Higher marks come from explaining **implicit** ideas, backed up with a short quotation."] },
    { h: "Point – Evidence – Explain",
      list: ["**Point**: make a clear point that answers the question. “The writer is nervous about the new school.”",
             "**Evidence**: a short quotation. “I checked my timetable for the fifth time.”",
             "**Explain**: what does it suggest? “Checking again and again implies she is anxious and afraid of getting things wrong.”"],
      tip: "Keep quotations **short** – a few words is often enough." },
    { h: "“Explain what we learn about…”",
      p: ["GCSE Paper 1 asks: “**From lines 29–40, explain what we learn about…**” (5 marks). Make about **five** clear points about the person or topic. You may use **brief quotations**, but you must also explain them.",
          "Cover the whole section of lines given, from start to finish – the marks are spread through it."] }
  ],
  cards: [
    { q: "What is inference?", a: "Working out what the writer suggests but doesn’t say directly." },
    { q: "Explicit or implicit: “His hands shook.”", a: "Implicit – it suggests he is frightened without saying so." },
    { q: "Which three verbs help you show inference?", a: "Suggests, implies, shows." },
    { q: "What does PEE stand for?", a: "Point, Evidence, Explain." },
    { q: "How long should a quotation be?", a: "Short – often just a few words." },
    { q: "“Explain what we learn” (5 marks): how many points?", a: "About five clear points, from across the lines given." }
  ],
  quiz: [
    { q: "“He hadn’t eaten for two days and his clothes hung off him.” What can we infer?", options: ["He is poor or struggling", "He is on holiday", "He is a chef", "He is excited"], answer: 0, explain: "Hunger and loose clothes suggest hardship." },
    { q: "Which sentence is EXPLICIT?", options: ["“I was furious.”", "“I clenched my fists.”", "“My face burned.”", "“I stared at the floor.”"], answer: 0, explain: "It states the feeling directly." },
    { type: "tf", q: "Inference means copying out what the text says.", answer: false, explain: "Inference means working out what it suggests." },
    { q: "Which is the best EXPLAIN sentence?", options: ["“Swallowed hard” suggests he is trying to hide his fear.", "This is a quotation.", "The writer uses words.", "He swallowed hard."], answer: 0, explain: "It explains what the quotation suggests." },
    { type: "match", q: "Match each clue to what it implies.", pairs: [["She smiled to herself", "secretly pleased"], ["He kept glancing at the clock", "impatient or bored"], ["Her voice wobbled", "upset or nervous"], ["He puffed out his chest", "proud"]], explain: "Small details suggest feelings." },
    { q: "A 5-mark “explain what we learn” question covers lines 29–40. Where should your points come from?", options: ["From across lines 29–40", "Only line 29", "The whole text", "Your own life"], answer: 0, explain: "Spread your points through the lines given." }
  ],
  sources: [
    { title: "Practice text: The Results", origin: "A short piece of memoir written for this app.",
      text: "On results morning I was awake at five. I made toast I didn’t eat and watched the kitchen clock crawl towards eight. Dad pretended to read the paper, but I noticed he never turned a page. When the envelope finally arrived, I carried it up to my room and laid it on the bed, as if it might explode. For a long time I just looked at it. Then I tore it open in one quick movement, like pulling off a plaster. I read the first line three times before the words made sense. Downstairs, Dad’s chair scraped back. I ran to the top of the stairs, and I didn’t need to say anything. He was already grinning.",
      questions: [
        { q: "What does “toast I didn’t eat” suggest?", options: ["The writer is too nervous to eat", "The toast was burnt", "The writer doesn’t like toast", "The writer is late"], answer: 0, explain: "Nerves take away your appetite." },
        { q: "What can we infer about Dad?", options: ["He is nervous too", "He is not interested", "He is reading a good article", "He is angry"], answer: 0, explain: "He “never turned a page” – he’s only pretending to read." },
        { q: "“as if it might explode” implies the writer…", options: ["is afraid of what the envelope contains", "thinks it is dangerous", "doesn’t want the results", "is excited and calm"], answer: 0, explain: "The simile shows how frightening the moment feels." }],
      ask: { q: "Explain what we learn about the writer’s feelings on results morning. (5 marks)", model: "The writer is very anxious: they are awake at five and make toast they don’t eat, which suggests nerves have taken away their appetite. Time seems to pass slowly – the clock “crawl[s]” – showing how desperate they are to know. They are scared of the envelope, treating it “as if it might explode”. Opening it “like pulling off a plaster” suggests they want to get the painful moment over quickly. Finally, the results are good: they don’t need to speak because their face shows their joy, and Dad is “already grinning”." } }
  ],
  exam: [
    { q: "Read this sentence: **“Maya hung back at the edge of the playground, pretending to tie a shoelace that was already tied.”** What can we infer about Maya? Use a short quotation in your answer.", marks: 3,
      points: ["Maya feels shy, nervous or left out", "“hung back” – she avoids joining in", "“pretending to tie a shoelace” – she is trying to look busy so no one notices she is alone"],
      model: "We can infer that Maya feels shy and left out. She “hung back”, which suggests she doesn’t feel confident enough to join the others. Pretending to tie a shoelace that is “already tied” implies she is trying to look busy so that nobody notices she is on her own." }
  ],
  essays: [],
  words: [
    { w: "inference", syl: "in-fer-ence", say: "in, fer, ence", def: "Working out what is suggested.", tip: "Ends **-ence**." },
    { w: "suggests", syl: "sug-gests", say: "suh, jests", def: "Hints at an idea.", tip: "Double **gg**." },
    { w: "implies", syl: "im-plies", say: "im, plize", def: "Suggests without saying directly.", tip: "imply → impl**ies** (y changes to ie)." },
    { w: "evidence", syl: "ev-i-dence", say: "ev, ih, dence", def: "Proof from the text, such as a quotation.", tip: "**ev** + **i** + **dence**." },
    { w: "explicit", syl: "ex-plic-it", say: "ex, pliss, it", def: "Stated clearly.", tip: "The opposite of **implicit**." }
  ]
});

/* ---------------------------------------------------------------- 3 */
secs.push({
  id: "k-nflang", group: G, icon: "📰", title: "Language in non-fiction",
  notes: [
    { h: "What non-fiction is",
      p: ["**Non-fiction** is writing about real people, places and events: newspaper and magazine articles, speeches, letters, travel writing, autobiography, blogs, reviews.",
          "Non-fiction writers want to do something to the reader: **inform**, **explain**, **persuade**, **argue**, **advise**, **entertain** or make us **feel** something."],
      tip: "Always ask: **What is the writer’s purpose and point of view?** Every technique serves that." },
    { h: "Persuasive techniques (AFOREST)",
      list: ["**A**necdote – a short personal story that makes a point feel real.",
             "**F**acts – things that can be proved; they make the writer sound reliable.",
             "**O**pinions – the writer’s views, often stated as if they were facts.",
             "**R**hetorical questions – questions that make the reader think (“Is this really fair?”).",
             "**E**motive language – words chosen to stir feelings: *heartbreaking, cruel, vulnerable*.",
             "**S**tatistics – numbers that make a point seem serious and true.",
             "**T**riples (the rule of three) – “quick, cheap and easy” – memorable and persuasive."] },
    { h: "More language to look for",
      list: ["**Direct address** – “you” draws the reader in. **Inclusive pronouns** – “we”, “us” – make us feel on the writer’s side.",
             "**Imagery** – similes and metaphors make places and people vivid (travel writing uses lots).",
             "**Hyperbole** – exaggeration for effect, often humorous.",
             "**Tone** – the writer’s attitude: serious, humorous, angry, sarcastic, nostalgic, admiring.",
             "**Register** – how formal or informal the language is.",
             "**Expert opinion / quotations** – quoting others makes the writer more believable."] },
    { h: "Writing about language",
      p: ["Don’t just name a technique. Quote it, then explain **the effect on the reader** and **why** the writer used it.",
          "Weak: “The writer uses a statistic.” Strong: “The statistic that ‘one in three’ children go hungry shocks the reader, making the problem seem huge and urgent.”"],
      tip: "Zoom in on single, powerful words and explore their **connotations**." }
  ],
  cards: [
    { q: "What does AFOREST stand for?", a: "Anecdote, Facts, Opinions, Rhetorical questions, Emotive language, Statistics, Triples." },
    { q: "What is an anecdote?", a: "A short personal story used to make a point." },
    { q: "What is the difference between a fact and an opinion?", a: "A fact can be proved; an opinion is a view or belief." },
    { q: "What is emotive language?", a: "Words chosen to make the reader feel strong emotions." },
    { q: "What is direct address?", a: "Speaking to the reader as “you”." },
    { q: "What do inclusive pronouns (we, us) do?", a: "Make the reader feel on the same side as the writer." },
    { q: "What is tone?", a: "The writer’s attitude or mood, e.g. angry, humorous, admiring." },
    { q: "What is register?", a: "How formal or informal the language is." },
    { q: "Name four purposes of non-fiction.", a: "To inform, explain, persuade, argue, advise, entertain." }
  ],
  quiz: [
    { q: "“Last winter, I met a man sleeping in a shop doorway. He told me he had once been a teacher.” Which technique?", options: ["Anecdote", "Statistic", "Rhetorical question", "Triple"], answer: 0, explain: "A short personal story." },
    { q: "“Can we really stand by and do nothing?” is a…", options: ["rhetorical question", "statistic", "fact", "simile"], answer: 0, explain: "It makes the reader think rather than expecting an answer." },
    { q: "Which is a FACT?", options: ["The Thames is 346 km long.", "London is the best city in the world.", "Rivers are beautiful.", "Everyone should visit London."], answer: 0, explain: "It can be checked and proved." },
    { q: "What is the effect of “we” in “We all have a part to play”?", options: ["It makes the reader feel included and responsible", "It shows the writer is alone", "It makes the text formal", "It is a statistic"], answer: 0, explain: "Inclusive pronouns build a team feeling." },
    { type: "match", q: "Match the technique to the example.", pairs: [["Statistic", "80% of plastic ends up in landfill"], ["Emotive language", "innocent, defenceless animals"], ["Triple", "clean, green and safe"], ["Hyperbole", "the longest queue in human history"]], explain: "Learn an example of each." },
    { type: "tf", q: "Naming lots of techniques is enough to get high marks.", answer: false, explain: "You must explain the effect on the reader." },
    { q: "A travel writer calls a mountain road “a ribbon of terror”. What is the effect?", options: ["It makes the road sound thin, winding and frightening", "It tells us the exact length", "It is a fact about the road", "It makes the road sound boring"], answer: 0, explain: "The metaphor creates a vivid, scary picture." }
  ],
  sources: [
    { title: "Practice text: Give Them Back Their Playgrounds", origin: "An opinion article written for this app.",
      text: "When did we decide that children should be wrapped in cotton wool? Walk past any primary school at lunchtime and you will see the same sad sight: climbing frames taped off, trees with ‘Do Not Climb’ signs, footballs banned in case someone gets hurt. Last week, my eight-year-old came home in tears because her school had banned cartwheels. Cartwheels! Experts agree that risky play is good for children: it builds confidence, strength and the ability to judge danger for themselves. One study found that children who climb and explore are less likely to suffer from anxiety later in life. A grazed knee heals in a week. A childhood spent indoors, afraid of every bump and scrape, may never heal at all. It is time to let our children be brave, be bold and be free.",
      questions: [
        { q: "What is the writer’s point of view?", options: ["Children should be allowed to take risks when they play", "Playgrounds are too dangerous", "Cartwheels should be banned", "Schools are doing a good job"], answer: 0, explain: "The whole article argues for risky play." },
        { q: "“Last week, my eight-year-old came home in tears…” is an example of…", options: ["an anecdote", "a statistic", "a fact", "a triple"], answer: 0, explain: "A short personal story makes the problem feel real." },
        { q: "What is the effect of “be brave, be bold and be free”?", options: ["The triple and repetition make the ending memorable and rousing", "It gives the reader facts", "It makes the article sound unsure", "It is an expert opinion"], answer: 0, explain: "Rhythmic triples end speeches and articles powerfully." }],
      ask: { q: "How does the writer try to persuade the reader that children should be allowed to take risks?", model: "The writer opens with a rhetorical question, “When did we decide…”, which makes the reader question the rules straight away. Emotive language such as “sad sight” presents safety rules as depressing. A personal anecdote about the writer’s daughter coming home “in tears” makes the issue feel real, and the one-word exclamation “Cartwheels!” mocks the ban as ridiculous. The writer then uses expert opinion and a study to sound reliable. The contrast between a grazed knee that “heals in a week” and a childhood that “may never heal” makes the reader see the bigger danger. Finally, the triple “be brave, be bold and be free” ends on a rousing call to action." } }
  ],
  exam: [
    { q: "Read the practice text **Give Them Back Their Playgrounds**. **How does the writer use language to persuade the reader?** Support your answer with brief quotations.", marks: 12, check: true,
      points: ["Writer’s viewpoint stated clearly", "Rhetorical question in the opening – challenges the reader", "Emotive language (“sad sight”, “in tears”)", "Anecdote about the daughter – personal, believable", "Short exclamation “Cartwheels!” – mocking, humorous tone", "Expert opinion / research – makes the argument seem reliable", "Contrast: grazed knee vs childhood that “may never heal”", "Triple at the end – memorable call to action", "Effects on the reader explained, not just techniques named"],
      model: "See the model answer in the Practice reading tab. A strong answer picks 4–5 techniques, quotes each one briefly, and explains how it makes the reader agree with the writer." }
  ],
  essays: [],
  words: [
    { w: "persuade", syl: "per-suade", say: "per, swade", def: "To make someone agree or do something.", tip: "**per** + **suade** (s-u-a-d-e)." },
    { w: "rhetorical", syl: "rhe-tor-i-cal", say: "ruh, tor, ick, ul", def: "A rhetorical question doesn’t need an answer.", tip: "Silent **h**: r**h**etorical." },
    { w: "anecdote", syl: "an-ec-dote", say: "an, ick, dote", def: "A short personal story.", tip: "**an** + **ec** + **dote**." },
    { w: "statistic", syl: "sta-tis-tic", say: "stuh, tiss, tick", def: "A fact shown as a number.", tip: "**sta** + **tis** + **tic**." },
    { w: "emotive", syl: "e-mo-tive", say: "ee, moe, tiv", def: "Stirring strong feelings.", tip: "Like **emotion**." },
    { w: "opinion", syl: "o-pin-ion", say: "uh, pin, yun", def: "A belief or view.", tip: "One **p**, one **n** in the middle: o-**pin**-ion." }
  ]
});

/* ---------------------------------------------------------------- 4 */
secs.push({
  id: "k-structure", group: G, icon: "🧱", title: "How writers use structure",
  notes: [
    { h: "What structure means",
      p: ["**Structure** is how a text is **organised and put together**: the order of ideas, how it opens and ends, how paragraphs and sentences are shaped, and where the focus moves.",
          "Language is about individual **words**; structure is about the **shape** of the whole text."],
      tip: "Ask: **Why is this here? Why now? What changes?**" },
    { h: "Openings and endings",
      list: ["**Openings** hook the reader: a dramatic moment (**in medias res** – starting in the middle of the action), a question, a surprising statement, a vivid description.",
             "**Endings** may **circle back** to the opening (a **cyclical structure**), give a final thought, a twist, or leave a question unanswered.",
             "Comment on how the ending **links to or changes** the opening."] },
    { h: "Shifts and focus",
      list: ["**Shift in focus** – the writer moves from one thing to another: outside → inside, past → present, a wide view → a close-up detail.",
             "**Shift in tone or mood** – e.g. from calm to tense, from humorous to serious.",
             "**Chronological** order (time order) or **flashbacks** to the past.",
             "**Contrast** – two opposite ideas side by side."] },
    { h: "Paragraphs and sentences",
      list: ["A **one-line paragraph** stands out – it creates emphasis, shock or suspense.",
             "**Short sentences** – tension, drama, emphasis. “Then silence.”",
             "**Long sentences** – a flood of detail, speed, or a rush of thoughts and feelings.",
             "**Lists** – show how much there is, or build up a picture.",
             "**Repetition** – emphasises an idea and makes it memorable.",
             "**Dialogue** – brings people to life and varies the pace."],
      tip: "Always explain the **effect**: what does the structure make the reader feel or notice?" }
  ],
  cards: [
    { q: "What is structure?", a: "How a text is organised: order of ideas, openings, endings, paragraphs, sentences, shifts in focus." },
    { q: "What does “in medias res” mean?", a: "Starting in the middle of the action." },
    { q: "What is a cyclical structure?", a: "When the ending links back to the opening." },
    { q: "What is the effect of a one-line paragraph?", a: "It stands out – emphasis, shock or suspense." },
    { q: "What can short sentences create?", a: "Tension, drama and emphasis." },
    { q: "What can long sentences create?", a: "A flood of detail, speed, or a rush of thoughts." },
    { q: "What is a shift in focus?", a: "When the writer moves the reader’s attention to something new." },
    { q: "What is chronological order?", a: "Telling events in the order they happened." }
  ],
  quiz: [
    { q: "A text starts: “The boat was already sinking when I woke.” This is…", options: ["in medias res", "a cyclical structure", "a flashback", "a statistic"], answer: 0, explain: "It starts in the middle of the drama." },
    { q: "The last line of a story repeats the first line. This is a…", options: ["cyclical structure", "shift in tone", "list", "one-line paragraph"], answer: 0, explain: "It circles back to the start." },
    { q: "What is the likely effect of “Then nothing.” as a short sentence?", options: ["It creates a sudden, tense pause", "It gives lots of detail", "It makes the text formal", "It shows the writer is bored"], answer: 0, explain: "Short sentences can create shock and suspense." },
    { type: "tf", q: "Structure is about the shape and order of a text, not individual words.", answer: true, explain: "Individual word choices are language." },
    { type: "match", q: "Match the structural feature to its effect.", pairs: [["Flashback", "tells us about the past"], ["List", "shows how much there is"], ["Shift from wide view to close-up", "focuses our attention on a detail"], ["Repetition", "emphasises an idea"]], explain: "Every structural choice has a purpose." },
    { q: "Which is a SHIFT IN TONE?", options: ["A funny story suddenly turns serious", "A paragraph has three sentences", "A text uses the word “you”", "A writer uses a statistic"], answer: 0, explain: "The mood changes." }
  ],
  sources: [
    { title: "Practice text: The Storm", origin: "A short piece of travel writing written for this app.",
      text: "The morning was perfect. We set off across the bay in a borrowed boat, the sea as flat and blue as a swimming pool, the island a smudge of green on the horizon. Jonas trailed his hand in the water and sang badly. I ate an orange and threw the peel to the gulls.\n\nBy midday the island had vanished.\n\nThe wind arrived first, then the cloud: a grey wall rolling towards us faster than seemed possible. Waves slapped the sides. Water slopped into the bottom of the boat, over our shoes, round our ankles. Jonas stopped singing. I bailed with a plastic cup while he fought the engine, and neither of us spoke.\n\nWe reached the harbour at dusk, soaked and silent. That evening the sea was flat and blue again, as if nothing had happened.",
      questions: [
        { q: "What is the effect of the one-line paragraph “By midday the island had vanished.”?", options: ["It marks a sudden, worrying change", "It describes the weather in detail", "It shows they have arrived", "It is a flashback"], answer: 0, explain: "It stands alone to signal the turning point." },
        { q: "How does the mood shift through the text?", options: ["From calm and happy to tense and frightening", "From frightening to funny", "It stays calm", "From sad to angry"], answer: 0, explain: "The perfect morning turns into a storm." },
        { q: "What is the effect of the ending, “flat and blue again”?", options: ["It echoes the opening, making the storm seem unreal or cruel", "It introduces a new character", "It explains how storms work", "It is a statistic"], answer: 0, explain: "A cyclical ending – the sea looks innocent again." }],
      ask: { q: "How does the writer use structure to interest the reader?", model: "The writer opens with a short, calm sentence, “The morning was perfect”, and a peaceful scene full of happy details, which lulls the reader into feeling safe. The one-line paragraph “By midday the island had vanished” is a sudden turning point that creates tension. The third paragraph speeds up with lists and short clauses (“over our shoes, round our ankles”) to show the danger growing, and the detail that “Jonas stopped singing” contrasts with the opening to show the change in mood. The ending circles back to the opening image of a sea “flat and blue”, which makes the storm seem almost unreal and leaves the reader thinking about how quickly nature can turn." } }
  ],
  exam: [
    { q: "Using **The Storm**, **how does the writer use structure to create tension?** Refer to the opening, the middle and the ending.", marks: 8, check: true,
      points: ["Calm, perfect opening – a false sense of security", "One-line paragraph marks the turning point", "Lists and short clauses speed up the pace in the storm", "Contrast: Jonas sings at first, then stops", "“neither of us spoke” – silence shows fear", "Cyclical ending echoes the opening", "Effects on the reader explained"],
      model: "See the model answer in the Practice reading tab." }
  ],
  essays: [],
  words: [
    { w: "structure", syl: "struc-ture", say: "struck, cher", def: "How a text is organised.", tip: "Ends **-ture**." },
    { w: "paragraph", syl: "par-a-graph", say: "parr, uh, graff", def: "A section of writing about one idea.", tip: "Ends **-graph** (ph = f)." },
    { w: "sentence", syl: "sen-tence", say: "sen, tence", def: "A group of words that makes complete sense.", tip: "**sen** + **ten** + **ce**." },
    { w: "chronological", syl: "chron-o-log-i-cal", say: "kron, uh, lodge, ick, ul", def: "In time order.", tip: "**ch** says “k”: **chron** = time." },
    { w: "contrast", syl: "con-trast", say: "con, trast", def: "A big difference between two things.", tip: "**con** + **trast**." }
  ]
});

/* ---------------------------------------------------------------- 5 */
secs.push({
  id: "k-compare", group: G, icon: "⚖️", title: "Comparing two texts",
  notes: [
    { h: "What comparing means",
      p: ["Comparing means looking at **similarities** and **differences** between two texts: what the writers think and feel (**ideas and perspectives**) and how they show it (**methods**).",
          "At GCSE (Paper 1, Question 5) you compare an unseen text with an Anthology text – it is worth **22 marks**, the biggest reading question on the paper."] },
    { h: "Ideas and perspectives",
      list: ["**Ideas** – what each text is about and the points it makes.",
             "**Perspective** – the writer’s point of view or attitude: positive, critical, amused, frightened, admiring…",
             "Writers can have the **same experience** but **different perspectives** – e.g. one finds a storm thrilling, another terrifying."] },
    { h: "How to structure a comparison",
      list: ["**Intro**: a sentence that sums up the main similarity and difference.",
             "**Paragraphs**: each one compares **one idea in both texts**: Text One + quotation + effect → connective → Text Two + quotation + effect.",
             "Aim for **3–4** comparative paragraphs that cover the whole of both texts.",
             "**Conclusion**: the biggest difference in the writers’ perspectives."],
      tip: "Writing about both texts in every paragraph (integrated comparison) scores higher than writing about one text and then the other." },
    { h: "Comparative connectives",
      list: ["**Similarity**: *similarly, likewise, in the same way, both writers, also*.",
             "**Difference**: *whereas, however, in contrast, on the other hand, unlike, while*."] }
  ],
  cards: [
    { q: "What does “comparing” mean?", a: "Looking at similarities and differences between two texts." },
    { q: "What is a perspective?", a: "A writer’s point of view or attitude." },
    { q: "Give three connectives for similarity.", a: "Similarly, likewise, both writers (also, in the same way)." },
    { q: "Give three connectives for difference.", a: "Whereas, however, in contrast (unlike, on the other hand)." },
    { q: "What is integrated comparison?", a: "Writing about both texts in each paragraph." },
    { q: "How many marks is Paper 1 Question 5?", a: "22 – the biggest reading question on Paper 1." }
  ],
  quiz: [
    { q: "Which sentence COMPARES?", options: ["Both writers feel nervous, but whereas Text One hides it, Text Two admits it openly.", "Text One is about a school.", "Text Two uses a metaphor.", "I liked Text One more."], answer: 0, explain: "It makes a point about both texts and shows the difference." },
    { q: "Which connective shows a DIFFERENCE?", options: ["Whereas", "Similarly", "Likewise", "Also"], answer: 0, explain: "Whereas introduces a contrast." },
    { type: "tf", q: "You should write all about Text One, then all about Text Two, with no links.", answer: false, explain: "Link the texts throughout." },
    { q: "Two writers climb the same mountain. One calls it “magical”, the other “miserable”. This shows…", options: ["different perspectives on the same experience", "the same perspective", "two statistics", "a cyclical structure"], answer: 0, explain: "Same experience, different attitudes." },
    { type: "match", q: "Match the part of a comparison to what it does.", pairs: [["Introduction", "sums up the main similarity and difference"], ["Paragraph", "compares one idea in both texts"], ["Connective", "links the two texts"], ["Conclusion", "states the biggest difference"]], explain: "This structure keeps the comparison clear." }
  ],
  sources: [
    { title: "Practice texts: Two First Days", origin: "Two short pieces written for this app.",
      text: "Text A – I loved my first day at secondary school. The corridors were enormous and buzzing, and every lesson felt like a door opening onto something new. In science we set fire to a peanut. In art the teacher let us paint on the walls. By home time I had three new friends and a head full of plans.\n\nText B – My first day at secondary school was a blur of corridors that all looked the same. I was late for every lesson. At lunch I stood holding my tray, searching the hall for a face I knew, and found none. I ate quickly in the toilets. When the bell rang at half past three, I was the first one through the gates.",
      questions: [
        { q: "What is the main DIFFERENCE between the writers’ perspectives?", options: ["Text A finds the day exciting; Text B finds it lonely and stressful", "Both writers hate the day", "Text B makes three friends", "Text A is late for every lesson"], answer: 0, explain: "Same experience, opposite feelings." },
        { q: "How do both writers describe the corridors?", options: ["A: enormous and buzzing (exciting); B: all looked the same (confusing)", "Both say they are quiet", "Neither mentions corridors", "Both say they are dirty"], answer: 0, explain: "A good comparison point – same detail, different attitude." },
        { q: "Which sentence best compares the endings?", options: ["Whereas Text A ends with “plans” for the future, Text B ends with the writer rushing to escape.", "Text A ends at home time.", "Text B has a bell.", "Both endings are long."], answer: 0, explain: "It compares both texts with a connective and shows the difference." }],
      ask: { q: "Compare how the two writers present their first day at secondary school.", model: "Both writers describe their first day, but whereas Text A presents it as exciting and full of possibility, Text B presents it as lonely and overwhelming. Both mention the corridors: in Text A they are “enormous and buzzing”, suggesting energy, while in Text B they “all looked the same”, showing confusion. Text A uses a metaphor, “a door opening onto something new”, to show the thrill of learning; in contrast, Text B focuses on the painful moment of searching for “a face I knew, and found none”. The endings sum up the difference: Text A has “a head full of plans”, looking forward, whereas Text B is “the first one through the gates”, desperate to escape." } }
  ],
  exam: [
    { q: "Using **Two First Days**, **compare how the writers present their experiences.** Support your answer with examples from both texts.", marks: 12, check: true,
      points: ["Intro: main similarity (same event) and difference (excited vs lonely)", "Corridors: “enormous and buzzing” vs “all looked the same”", "Lessons: exciting activities vs late for every lesson", "Lunch / friends: three new friends vs eating alone in the toilets", "Endings: “a head full of plans” vs first through the gates", "Comparative connectives used throughout", "Conclusion on the difference in perspective"],
      model: "See the model answer in the Practice reading tab." }
  ],
  essays: [
    { q: "Compare how the writers present their first day at secondary school (Two First Days).", badge: "Comparison",
      paras: [
        { label: "Paragraph 1: overall perspective",
          point: ["Both writers describe the same experience, but Text A finds it exciting whereas Text B finds it lonely.", "Text A is about school.", "Both texts are short."],
          evidence: ["Text A: “I loved my first day”; Text B: “a blur of corridors”.", "Text A mentions science.", "Text B has a lunch hall."],
          explain: ["The word “loved” is wholeheartedly positive, while “blur” suggests confusion – the same day feels completely different to each writer.", "This shows they went to school.", "So there was a lunch hall."] },
        { label: "Paragraph 2: people",
          point: ["The writers’ experiences of other people are opposites.", "Text A has friends.", "There are teachers in Text A."],
          evidence: ["Text A ends with “three new friends”; Text B searches for “a face I knew, and found none”.", "The art teacher lets them paint.", "The bell rings at half past three."],
          explain: ["Text A feels welcomed, whereas the short, final clause “and found none” emphasises Text B’s isolation – the reader feels sympathy.", "This means the art teacher was kind.", "So school ends at half past three."] },
        { label: "Paragraph 3: endings",
          point: ["The endings show the writers’ feelings about the future.", "Both texts end at the end of the day.", "Text B goes home."],
          evidence: ["Text A: “a head full of plans”; Text B: “the first one through the gates”.", "Text A sets fire to a peanut.", "Text B eats in the toilets."],
          explain: ["Text A looks forward with hope, while Text B is desperate to escape – the contrast leaves the reader with the key difference in perspective.", "This shows the science lesson was fun.", "So they didn’t like the canteen."] }
      ] }
  ],
  words: [
    { w: "compare", syl: "com-pare", say: "kum, pair", def: "To find similarities and differences.", tip: "**com** + **pare**." },
    { w: "similarly", syl: "sim-i-lar-ly", say: "sim, ill, uh, lee", def: "In the same way.", tip: "**similar** + **ly**." },
    { w: "whereas", syl: "where-as", say: "wair, az", def: "While on the other hand (shows a difference).", tip: "**where** + **as**, one word." },
    { w: "perspective", syl: "per-spec-tive", say: "per, spec, tiv", def: "A point of view.", tip: "**per** + **spec** (look) + **tive**." },
    { w: "difference", syl: "dif-fer-ence", say: "dif, er, ence", def: "A way in which things are not the same.", tip: "Double **ff**, ends **-ence**." }
  ]
});

})(window.SUBJECT.parts[0].sections);
