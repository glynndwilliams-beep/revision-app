/* English Literature – GCSE (Edexcel IGCSE 4ET1), part 1: the exam, unseen poetry, and the 16 Anthology poems (Part 3).
   Poem topics use the Characters tab as "The poems" (one entry per poem) – see tabLabels below.
   Only out-of-copyright poems are printed in full (Piano, Sonnet 116, Remember, The Tyger). The others are quoted briefly:
   the exam gives a Poetry Booklet with all 16 poems in it. */
(function (secs) {
const POEMS = { people: ['The poems', 'Poems', '🖋️'] };
const PH = { people: 'The four poems in this group. Tap the speaker to hear about each one, then test yourself.', peopleBtn: 'Test me: which poem is it?', peopleQ: 'Which poem is this?' };

/* ---------------------------------------------------------------- the exam */
secs.push({
  id: "g-exam", group: "The exam", icon: "🎯", title: "The 4ET1 exam: what to expect",
  notes: [
    { h: "Two papers",
      list: ["**Paper 1: Poetry and Modern Prose** – 2 hours, 90 marks, 60% of the GCSE.",
             "**Paper 2: Modern Drama and Literary Heritage Texts** – 1 hour 30 minutes, 60 marks, 40%.",
             "Abingdon’s set texts: **Things Fall Apart** (Chinua Achebe), **An Inspector Calls** (J B Priestley), **Macbeth** (Shakespeare), and the 16 poems in **Part 3 of the Anthology**."] },
    { h: "Paper 1 (2 hours)",
      list: ["**Section A – Unseen poem** (20 marks, about **35 minutes**). One question on a poem you haven’t seen, printed on the paper. Marked on **AO2**: language, form and structure.",
             "**Section B – Anthology poetry** (30 marks, about **40 minutes**). A choice of two questions; each names one poem, and you **choose a second** poem to compare it with. The poems are printed in a booklet. Marked on **AO2** and **AO3** (comparison).",
             "**Section C – Modern prose: Things Fall Apart** (40 marks, about **45 minutes**). A choice of two essay questions. **Closed book** – you need your own quotations. Marked on **AO1** and **AO4** (context)."] },
    { h: "Paper 2 (1 hour 30)",
      list: ["**Section A – Modern drama: An Inspector Calls** (30 marks, **45 minutes**). A choice of two essays. Marked on **AO1** and **AO2**.",
             "**Section B – Literary heritage: Macbeth** (30 marks, **45 minutes**). A choice of two essays. Marked on **AO1**, **AO2** and **AO4** (context).",
             "**Open book**: you have a clean, unmarked copy of each play. Use it to find exact quotations – but don’t waste time searching. Know where the key scenes are."] },
    { h: "The assessment objectives (AOs)",
      list: ["**AO1** – knowledge of the text, a critical style and a personal response, backed by references.",
             "**AO2** – analysis of **language, form and structure** and their effects.",
             "**AO3** – **comparison**: links and connections between texts.",
             "**AO4** – **context**: how the text relates to when and where it was written."],
      tip: "Notice where context counts: **Things Fall Apart** and **Macbeth** – YES. **An Inspector Calls** – it is marked on AO1 and AO2, so focus on Priestley’s methods (you can still mention context briefly when it helps explain his purpose)." },
    { h: "How essays are marked",
      p: ["Essays are marked in **levels** (Level 1 to Level 5), not point by point. Top answers are **perceptive**: a clear argument that answers the question, well-chosen quotations, close analysis of words and methods, and (where it counts) context woven into the argument."],
      tip: "Spend 5 minutes planning each essay. A clear plan with 3–4 strong points beats a long, rambling answer." }
  ],
  cards: [
    { q: "How long is Paper 1?", a: "2 hours (90 marks): unseen poem, Anthology comparison, Things Fall Apart." },
    { q: "How long is Paper 2?", a: "1 hour 30 minutes (60 marks): An Inspector Calls and Macbeth." },
    { q: "How many marks is the unseen poem?", a: "20 marks (about 35 minutes)." },
    { q: "How many marks is the Anthology comparison?", a: "30 marks (about 40 minutes)." },
    { q: "How many marks is the Things Fall Apart essay?", a: "40 marks (about 45 minutes)." },
    { q: "Is Things Fall Apart open or closed book?", a: "Closed book – you need to learn quotations." },
    { q: "Are An Inspector Calls and Macbeth open or closed book?", a: "Open book – a clean, unmarked copy is allowed." },
    { q: "What is AO2?", a: "Analysis of language, form and structure." },
    { q: "What is AO3?", a: "Comparison – links and connections between texts (Anthology question only)." },
    { q: "What is AO4?", a: "Context – the relationship between texts and when they were written." },
    { q: "Which questions are marked on context (AO4)?", a: "Things Fall Apart and Macbeth." },
    { q: "In the Anthology question, how many poems do you write about?", a: "Two: the named poem plus one you choose." }
  ],
  quiz: [
    { q: "Which text is closed book?", options: ["Things Fall Apart", "Macbeth", "An Inspector Calls", "The Anthology poems"], answer: 0, explain: "You can’t take Things Fall Apart into the exam, so learn quotations." },
    { q: "In Section B of Paper 1 you must…", options: ["compare the named poem with one other Anthology poem", "write about all 16 poems", "write about one poem only", "write a poem of your own"], answer: 0, explain: "Choose your second poem wisely – one with clear links." },
    { q: "Which AO is about context?", options: ["AO4", "AO1", "AO2", "AO3"], answer: 0, explain: "AO4 = context." },
    { q: "Which essay is worth the most marks?", options: ["Things Fall Apart (40)", "Macbeth (30)", "An Inspector Calls (30)", "The unseen poem (20)"], answer: 0, explain: "Give it the full 45 minutes." },
    { type: "tf", q: "An Inspector Calls is marked on AO1 and AO2 only.", answer: true, explain: "Focus on Priestley’s methods; context is not a separate target here." },
    { type: "match", q: "Match each section to its time.", pairs: [["Unseen poem", "about 35 minutes"], ["Anthology comparison", "about 40 minutes"], ["Things Fall Apart", "about 45 minutes"], ["Each Paper 2 essay", "45 minutes"]], explain: "Stick to your timings – an unfinished essay loses more than a slightly shorter one." },
    { q: "How are essays marked?", options: ["In levels, by overall quality", "One mark per quotation", "One mark per technique named", "By length"], answer: 0, explain: "Quality of argument and analysis matters, not counting." }
  ],
  exam: [],
  essays: [],
  words: [
    { w: "anthology", syl: "an-thol-o-gy", say: "an, thol, uh, jee", def: "A collection of poems or stories.", tip: "**an** + **thology** – ends **-ology**." },
    { w: "comparison", syl: "com-par-i-son", say: "com, parr, ih, sun", def: "Looking at similarities and differences.", tip: "com**par**ison – **i**, not e." },
    { w: "assessment", syl: "as-sess-ment", say: "uh, sess, ment", def: "A test that is marked.", tip: "Two sets of double **ss**." },
    { w: "perceptive", syl: "per-cep-tive", say: "per, sep, tiv", def: "Showing deep, sharp understanding.", tip: "**per** + **cep** + **tive**." }
  ]
});

/* ---------------------------------------------------------------- unseen */
secs.push({
  id: "g-unseen", group: "Poetry", icon: "👀", title: "Unseen poetry (Paper 1, Section A)",
  notes: [
    { h: "The question",
      p: ["You get one poem you haven’t seen and one question, usually: **“Explore how the writer presents … in this poem.”** You are reminded to consider **language, form and structure** and to use **relevant examples**. 20 marks, about **35 minutes**."],
      tip: "Only **AO2** is marked here. Context isn’t needed – focus completely on HOW the poem works." },
    { h: "Spend 10 minutes reading and planning",
      list: ["Read the title, the poem and any notes **twice**.", "Underline the key word in the question (e.g. *loss*, *nature*, *childhood*).",
             "Sum up the poem in one sentence. Then find the **turning point**.",
             "Annotate 5–6 quotations: technique, key word, effect.", "Notice the **form** (sonnet? free verse?) and **structure** (stanzas, line lengths, rhyme, how it ends)."] },
    { h: "Writing it (25 minutes)",
      list: ["**Intro** (2 sentences): what the poem is about and how the poet presents the focus of the question.",
             "**3–4 paragraphs** working through the poem in order: point – quotation – zoom in on words – effect.",
             "Include at least one point on **form** and one on **structure**.",
             "**Conclusion**: the overall feeling or message, and how the ending leaves the reader."] },
    { h: "What gets top marks",
      list: ["**Exploring** more than one meaning of a word or image.", "Linking methods to **effects** and to the question every time.",
             "Writing about **structure** – how the poem develops and changes – not just listing devices.", "Using accurate terminology without just spotting features."] }
  ],
  cards: [
    { q: "How many marks is the unseen poem question?", a: "20 marks, about 35 minutes." },
    { q: "Which AO is marked in the unseen question?", a: "AO2 only – language, form and structure." },
    { q: "Do you need context for the unseen poem?", a: "No – focus on how the poem works." },
    { q: "How long should you spend reading and planning?", a: "About 10 minutes." },
    { q: "What should every analytical paragraph include?", a: "A point, a short quotation, close analysis of words, and the effect – linked to the question." },
    { q: "Name three things to notice about structure.", a: "Stanzas and line length, rhyme/rhythm, turning points, how it begins and ends." }
  ],
  quiz: [
    { q: "The unseen question is marked on…", options: ["AO2 only", "AO4 only", "AO1 and AO4", "AO3 only"], answer: 0, explain: "Language, form and structure." },
    { q: "Which is the best paragraph opening?", options: ["The poet presents grief as overwhelming in the first stanza.", "The poem has four stanzas.", "This poem was written in 1920.", "There is a simile in line 3."], answer: 0, explain: "A clear point linked to the question." },
    { type: "tf", q: "You should write about form and structure, not just language.", answer: true, explain: "The question reminds you to consider all three." },
    { q: "What is the best way to organise your answer?", options: ["Work through the poem in order", "Write about all the similes, then all the metaphors", "Start with the last line only", "Write one long paragraph"], answer: 0, explain: "Going in order lets you show how the poem develops." },
    { q: "About how long for the unseen question?", options: ["35 minutes", "15 minutes", "60 minutes", "90 minutes"], answer: 0, explain: "Then move on to Section B." }
  ],
  sources: [
    { title: "Practice poem: Futility", origin: "Wilfred Owen, written in 1918. A soldier has died in the snow in France, and his comrades move his body into the sunshine.", poem: true,
      text: "Move him into the sun—\nGently its touch awoke him once,\nAt home, whispering of fields half-sown.\nAlways it woke him, even in France,\nUntil this morning and this snow.\nIf anything might rouse him now\nThe kind old sun will know.\n\nThink how it wakes the seeds—\nWoke once the clays of a cold star.\nAre limbs, so dear-achieved, are sides\nFull-nerved, still warm, too hard to stir?\nWas it for this the clay grew tall?\n—O what made fatuous sunbeams toil\nTo break earth’s sleep at all?",
      note: "“fatuous” means foolish or pointless. “the clays of a cold star” – the earth before life began.",
      questions: [
        { q: "What is the tone of the first stanza?", options: ["Gentle and hopeful", "Furious", "Joyful and excited", "Bored"], answer: 0, explain: "“Gently”, “whispering”, “The kind old sun” – the speaker hopes the sun might wake him." },
        { q: "How does the tone change in the second stanza?", options: ["From hope to anger and despair", "From sadness to joy", "From anger to calm", "It doesn’t change"], answer: 0, explain: "The rhetorical questions build to a bitter outburst: what was the point of life at all?" },
        { q: "What is the effect of the rhetorical questions in stanza 2?", options: ["They show the speaker’s anguish and confusion – there are no answers", "They ask the reader for information", "They are meant to be funny", "They make the poem rhyme"], answer: 0, explain: "Unanswerable questions express helpless grief." },
        { q: "The sun is personified as “kind old”. Why?", options: ["It seems like a gentle, caring figure – which makes its failure more painful", "The sun is very old", "The speaker is talking to his grandfather", "It is a simile"], answer: 0, explain: "If even the life-giving sun can’t help, nothing can." }],
      ask: { q: "Explore how the poet presents death in this poem.", model: "Owen presents death as the end of all hope. The poem opens gently with the imperative “Move him into the sun”, and the sun is personified as “kind old”, as if it is a caring figure who might “rouse” the soldier. Memories of “fields half-sown” remind us that his life was unfinished, like the half-planted fields. The first stanza ends quietly – “The kind old sun will know” – keeping a fragile hope alive.\nIn the second stanza the tone turns to despair. The sun once woke “the clays of a cold star”, creating all life, so the speaker can’t understand why it can’t wake one body that is “still warm”. The series of rhetorical questions shows his rising anguish, and the climax, “Was it for this the clay grew tall?”, suggests that all of human evolution has been wasted. The word “fatuous” turns the kind sun into something foolish and pointless.\nThe structure reinforces this: two stanzas of seven lines move from tender hope to bitter questioning, and the poem ends on an unanswered question, leaving the reader with the same sense of futility as the title." } }
  ],
  exam: [
    { q: "Read **Futility** (Extracts tab). **Explore how the writer presents death in this poem.** In your answer you should consider the poet’s use of language, form and structure, and use relevant examples.", marks: 20, check: true,
      points: ["Opening imperative “Move him into the sun” – gentle, hopeful, tender", "Personification of the sun (“kind old”, “touch”, “whispering”) as a life-giver", "“fields half-sown” – a life left unfinished", "Turning point: stanza 2 moves from hope to despair", "Rhetorical questions show anguish and confusion", "“Was it for this the clay grew tall?” – all of life/evolution seems wasted", "“fatuous sunbeams” – the kind sun now seems foolish and pointless", "Structure: two seven-line stanzas, hope → despair; ends on an unanswered question", "Half-rhymes (once/France, tall/toil) – things not quite fitting, unsettled", "Conclusion about the title: death makes life feel futile"],
      model: "See the model answer in the Extracts tab for Futility. A top answer moves through the poem in order, analyses key words (“kind old”, “fatuous”), explains the shift from hope to despair, and comments on the rhetorical questions and the unanswered ending." }
  ],
  essays: [],
  words: [
    { w: "rhetorical", syl: "rhe-tor-i-cal", say: "ruh, tor, ick, ul", def: "A rhetorical question doesn’t expect an answer.", tip: "Silent **h**: r**h**etorical." },
    { w: "imperative", syl: "im-per-a-tive", say: "im, perr, uh, tiv", def: "A command verb (“Move”).", tip: "**im** + **per** + **ative**." },
    { w: "structure", syl: "struc-ture", say: "struck, cher", def: "How a text is organised.", tip: "Ends **-ture**." }
  ]
});

/* ---------------------------------------------------------------- comparing */
secs.push({
  id: "g-compare", group: "Poetry", icon: "⚖️", title: "Comparing Anthology poems (Paper 1, Section B)",
  notes: [
    { h: "The question",
      p: ["A typical question: **“Compare how the writers present … in ‘[named poem]’ and one other poem from Part 3 of the Anthology.”** You consider **language, form and structure** and use **relevant examples**. 30 marks, about **40 minutes**. All 16 poems are printed in a **Poetry Booklet** in the exam."],
      tip: "Marked on **AO2** (methods) and **AO3** (comparison) equally. Comparison has to run through the whole essay." },
    { h: "Choosing your second poem",
      list: ["Pick a poem that clearly links to the **theme** in the question.", "Choose one you know **well** – with quotations and methods you can analyse.",
             "Interesting **differences** are as useful as similarities.", "Prepare pairs in advance (see the grid below)."] },
    { h: "How to structure it",
      list: ["**Intro**: name both poems and give an overall comparison – how are they similar and different in how they present the theme?",
             "**3–4 comparative paragraphs**, each on one idea, writing about BOTH poems: point about Poem A → quotation and analysis → comparative connective → Poem B → quotation and analysis → comment on the similarity/difference.",
             "**Conclusion**: the key difference in the poets’ attitudes or effects."],
      tip: "Integrated comparison (both poems in every paragraph) scores higher than writing about one poem and then the other." },
    { h: "Comparative connectives",
      list: ["Similarity: *similarly, likewise, in the same way, both poets, also*.", "Difference: *whereas, however, in contrast, on the other hand, unlike, while*."] },
    { h: "Linking grid: themes",
      list: ["**Childhood and memory**: Half-past Two, Piano, Hide and Seek, Poem at Thirty-Nine.",
             "**Parents and children**: Piano, Poem at Thirty-Nine, Do not go gentle, If–, Prayer Before Birth.",
             "**Identity and culture**: Search For My Tongue, Half-caste, Blessing.",
             "**Love**: Sonnet 116, Remember, La Belle Dame sans Merci, My Last Duchess.",
             "**Death and loss**: Remember, Do not go gentle, Piano, Poem at Thirty-Nine, War Photographer.",
             "**Power and control**: My Last Duchess, The Tyger, La Belle Dame sans Merci, Prayer Before Birth.",
             "**Suffering and the wider world**: War Photographer, Blessing, Prayer Before Birth.",
             "**Advice and how to live**: If–, Do not go gentle, Sonnet 116, Remember."] },
    { h: "Linking grid: forms",
      list: ["**Sonnets**: Sonnet 116 (Shakespearean), Remember (Petrarchan).", "**Dramatic monologue**: My Last Duchess.", "**Villanelle**: Do not go gentle into that good night.",
             "**Ballad**: La Belle Dame sans Merci.", "**Free verse**: Half-caste, Search For My Tongue, Blessing, Poem at Thirty-Nine.",
             "**Regular rhyme and metre**: If–, The Tyger, Piano, Sonnet 116."] }
  ],
  cards: [
    { q: "How many marks is the Anthology comparison?", a: "30 marks, about 40 minutes." },
    { q: "Which AOs are marked in the Anthology question?", a: "AO2 (methods) and AO3 (comparison)." },
    { q: "Are the Anthology poems printed in the exam?", a: "Yes – in a Poetry Booklet." },
    { q: "What is integrated comparison?", a: "Writing about both poems in every paragraph." },
    { q: "Give three connectives for differences.", a: "Whereas, however, in contrast (also unlike, on the other hand)." },
    { q: "Which two Anthology poems are sonnets?", a: "Sonnet 116 and Remember." },
    { q: "Which Anthology poem is a villanelle?", a: "Do not go gentle into that good night." },
    { q: "Which Anthology poem is a dramatic monologue?", a: "My Last Duchess." },
    { q: "Which Anthology poem is a ballad?", a: "La Belle Dame sans Merci." },
    { q: "Name two Anthology poems about identity and culture.", a: "Search For My Tongue, Half-caste (also Blessing)." }
  ],
  quiz: [
    { q: "Which is the best structure for a comparison essay?", options: ["Both poems in every paragraph", "All of poem A, then all of poem B", "Poem B only", "Just the introduction"], answer: 0, explain: "Integrated comparison is rewarded most." },
    { q: "Which word signals a DIFFERENCE?", options: ["Whereas", "Similarly", "Likewise", "Also"], answer: 0, explain: "Whereas introduces a contrast." },
    { q: "A question names “Piano” and asks about memories. Which is a good second poem?", options: ["Poem at Thirty-Nine", "The Tyger", "Half-caste", "Sonnet 116"], answer: 0, explain: "Both remember a parent from childhood with strong emotion." },
    { q: "A question names “My Last Duchess” and asks about power. Which is a good second poem?", options: ["La Belle Dame sans Merci", "Half-past Two", "Blessing", "Piano"], answer: 0, explain: "Both show one partner controlling or destroying another." },
    { type: "tf", q: "Your second poem must be one with the same form as the first.", answer: false, explain: "Any Part 3 poem that links to the theme can work – differences in form are worth comparing." },
    { type: "match", q: "Match the poem to its form.", pairs: [["Remember", "Petrarchan sonnet"], ["Do not go gentle", "villanelle"], ["My Last Duchess", "dramatic monologue"], ["La Belle Dame sans Merci", "ballad"]], explain: "Form is a key comparison point." }
  ],
  exam: [
    { q: "**Compare how the writers present a parent in ‘Piano’ and one other poem from Part 3 of the Anthology.** In your answer you should consider the poets’ use of language, form and structure, and use relevant examples.", marks: 30, check: true,
      points: ["Sensible choice of second poem (e.g. Poem at Thirty-Nine or Do not go gentle)", "Intro with an overall comparison of how the parent is presented", "Piano: the mother as warm and loving – “a mother who smiles as she sings”", "Piano: memory as overwhelming – “I weep like a child for the past”", "Second poem: how the parent is presented, with analysis of key words", "Form/structure of each (e.g. Piano’s regular couplets vs free verse / villanelle)", "Integrated comparison with connectives (whereas, similarly)", "Difference in the speaker’s feelings (nostalgia, grief, admiration, pleading)", "Conclusion on the key similarity or difference"],
      model: "Both Lawrence and Walker present a parent through powerful memories, but whereas the speaker of ‘Piano’ is overwhelmed by grief for his lost childhood, Walker’s speaker finds comfort in the ways her father lives on in her.\nIn ‘Piano’, the mother is linked to warmth and safety: the child sits under the piano “pressing the small, poised feet of a mother who smiles as she sings”. The gentle sibilance and the detail of “small, poised feet” suggest an intimate, tender bond. Similarly, Walker remembers her father in small, everyday details: he “taught me how” to write cheques, so the memory is tied to ordinary moments of care.\nHowever, the poems end very differently. Lawrence’s speaker is defeated by memory – his “manhood is cast / Down in the flood of remembrance” – and the metaphor of a flood suggests he is drowning in grief. In contrast, Walker’s short, free-verse lines build towards acceptance, as she sees her father’s habits in her own life.\nThe forms reflect this: Lawrence’s regular rhyming couplets and long lines carry the reader along like the music that triggers the memory, whereas Walker’s short, broken lines feel like natural, honest thought." }
  ],
  essays: [
    { q: "Compare how the writers present feelings about the past in ‘Piano’ and ‘Half-past Two’.", badge: "Anthology comparison",
      paras: [
        { label: "Paragraph 1: memory as powerful",
          point: ["Both poets present childhood memories as vivid and powerful, but Lawrence’s speaker is overwhelmed by his.", "Both poems are about the past.", "Both poems have stanzas."],
          evidence: ["Lawrence: “the insidious mastery of song / Betrays me back”; Fanthorpe recalls the boy’s view of time in compound words like “Gettinguptime”.", "Lawrence was born in 1885.", "Half-past Two is set in a school."],
          explain: ["“insidious” and “Betrays” suggest the music tricks him against his will, whereas Fanthorpe’s playful compound words recreate a child’s world with gentle humour.", "This shows the poems are about memories.", "So the poems are both sad."] },
        { label: "Paragraph 2: a child’s point of view",
          point: ["Both poems show the world through a child’s eyes, contrasted with an adult’s.", "Children are in both poems.", "Teachers appear in poems."],
          evidence: ["Lawrence sees “A child sitting under the piano”; Fanthorpe’s boy did “Something Very Wrong” – capital letters copying how adults speak to children.", "The piano is black.", "The boy is kept in after school."],
          explain: ["Lawrence looks back at his child self from outside, emphasising the distance of time, whereas Fanthorpe’s capitals show us how a child hears adult rules: big, important and mysterious.", "This means the boy was naughty.", "So the child was sad."] },
        { label: "Paragraph 3: form and ending",
          point: ["The forms and endings show different attitudes to the past.", "One poem rhymes and one is longer.", "Both poems end."],
          evidence: ["Lawrence ends “I weep like a child for the past”; Fanthorpe’s boy escapes briefly into “the clockless land of ever”.", "Piano has three stanzas.", "Half-past Two has a title with a number."],
          explain: ["Lawrence’s regular couplets build to a collapse into tears – the past is lost and painful – while Fanthorpe presents the child’s timeless moment as something magical that adults have lost.", "This shows the poems are different lengths.", "So the poems both stop at the end."] }],
      conclusion: "Both poets show that childhood experiences stay vivid, but Lawrence presents the past as a painful loss that overwhelms him, while Fanthorpe looks back with warmth and gentle humour at a child’s different sense of time.",
      model: "Both Lawrence and Fanthorpe present the past as vivid, but while Lawrence’s speaker is overwhelmed by grief, Fanthorpe recreates a child’s experience with warmth and humour.\nLawrence presents memory as a force he can’t resist: “the insidious mastery of song / Betrays me back”. The words “insidious” and “Betrays” suggest the music tricks him and pulls him into the past against his will. Whereas Lawrence’s memory is painful, Fanthorpe recreates a child’s world playfully through compound words like “Gettinguptime”, showing how the boy understood time through events rather than clocks.\nBoth poems contrast a child’s view with an adult’s. Lawrence looks back at “A child sitting under the piano”, describing himself from the outside, which emphasises the distance of the years. Similarly, Fanthorpe uses capitals – “Something Very Wrong” – to show how adult rules sound to a child: huge and mysterious.\nThe endings show their different attitudes. Lawrence’s regular rhyming couplets build to a collapse: “I weep like a child for the past”. In contrast, Fanthorpe’s boy slips into “the clockless land of ever”, a magical, timeless place that adults have lost. Lawrence mourns the past; Fanthorpe celebrates the child’s way of seeing it." }
  ],
  words: [
    { w: "whereas", syl: "where-as", say: "wair, az", def: "Used to show a contrast.", tip: "**where** + **as**, one word." },
    { w: "similarly", syl: "sim-i-lar-ly", say: "sim, ih, ler, lee", def: "In the same way.", tip: "**similar** + **ly**." },
    { w: "contrast", syl: "con-trast", say: "con, trast", def: "A clear difference.", tip: "**con** + **trast**." },
    { w: "presents", syl: "pre-sents", say: "pre, zents", def: "Shows or portrays.", tip: "“The poet **presents**…” – a key exam verb." }
  ]
});

/* ---------------------------------------------------------------- poems A */
secs.push({
  id: "g-poems-a", group: "Poetry", icon: "🧸", title: "Anthology poems: childhood and parents",
  tabLabels: POEMS, hints: PH,
  notes: [
    { h: "The four poems",
      list: ["**Half-past Two** – U A Fanthorpe", "**Piano** – D H Lawrence", "**Hide and Seek** – Vernon Scannell", "**Poem at Thirty-Nine** – Alice Walker"],
      tip: "All four look back at childhood or a parent. Good pairs: Piano + Poem at Thirty-Nine (a parent remembered); Half-past Two + Hide and Seek (a child alone, and time)." },
    { h: "Half-past Two (U A Fanthorpe)",
      list: ["A young boy did “Something Very Wrong” and his teacher tells him to stay behind until half-past two. He can’t tell the time yet, so he is lost in a timeless moment until she remembers him.",
             "**Third-person** narrative in short **tercets** (3-line stanzas), like a story: “Once upon a schooltime”.",
             "**Capital letters** (“Something Very Wrong”) mimic the way adults sound to a child – important, mysterious.",
             "**Compound words** like “Gettinguptime” show that he understands time through events, not clocks.",
             "He drifts into “the clockless land of ever” – a magical, timeless place that adults lose.",
             "Fanthorpe was a teacher for many years, so she knew this world well."] },
    { h: "Piano (D H Lawrence)",
      list: ["A woman singing reminds the adult speaker of sitting under the piano as a child while his mother sang hymns. He tries to resist the memory, but breaks down.",
             "Three **quatrains** in **rhyming couplets** with long lines – flowing like music.",
             "Sound imagery: “the boom of the tingling strings”. Tender details: “the small, poised feet of a mother who smiles as she sings”.",
             "Memory is personified as an enemy: “the insidious mastery of song / Betrays me back”.",
             "Ending: “my manhood is cast / Down in the flood of remembrance, I weep like a child for the past.” Nostalgia overwhelms him.",
             "Published in 1918. Lawrence was very close to his mother, who died in 1910."] },
    { h: "Hide and Seek (Vernon Scannell)",
      list: ["A child hides in a shed during a game. He waits so long that the others have gone home – the game has ended without him.",
             "Written in the **second person** (“you”) with **imperatives** (“Call out. Call loud”, “Don’t breathe. Don’t move.”) – like the child’s own excited inner voice.",
             "The senses: the sacks “smell like the seaside”; the dark, damp shed.",
             "The mood turns from excitement to unease: the garden grows dark and still, and the poem ends with a question: “But where are they who sought you?”",
             "Many readers see it as a metaphor for growing up and loneliness – the world moving on without you."] },
    { h: "Poem at Thirty-Nine (Alice Walker)",
      list: ["The speaker, aged 39, remembers her father, who has died, and sees how much of him lives on in her.",
             "Opens bluntly: “How I miss my father.”",
             "**Free verse** with very short lines – like honest, private thoughts.",
             "Memories of what he taught her: managing money (“He taught me how”), and that “telling the truth / did not always mean / a beating”.",
             "His cooking is described joyfully, like a free, creative dance; she cooks the same way now.",
             "Mixed feelings: love, regret (he was tired and poor when she was born), admiration and acceptance.",
             "Alice Walker is an African American writer (author of *The Color Purple*), who grew up in a poor family in Georgia, USA."] }
  ],
  people: [
    { name: "Half-past Two", dates: "U A Fanthorpe", icon: "🕝", role: "A boy kept in after school who can’t yet tell the time, lost in a timeless moment.", why: "Tercets, capital letters, compound words like “Gettinguptime”, “the clockless land of ever”." },
    { name: "Piano", dates: "D H Lawrence, 1918", icon: "🎹", role: "A song makes an adult man remember his mother singing at the piano, and he weeps for his childhood.", why: "Rhyming couplets, sound imagery, memory as an “insidious” force, the “flood of remembrance”." },
    { name: "Hide and Seek", dates: "Vernon Scannell", icon: "🙈", role: "A child hides so long that the others leave; excitement turns to loneliness.", why: "Second person “you”, imperatives, senses, a darkening setting, a final unanswered question." },
    { name: "Poem at Thirty-Nine", dates: "Alice Walker", icon: "🍲", role: "A woman remembers her father after his death and sees him living on in her.", why: "Free verse with short lines, simple honest statements, lessons he taught, joyful cooking imagery." }
  ],
  quotes: [
    { t: "Something Very Wrong", who: "Half-past Two", where: "U A Fanthorpe", note: "Capitals show how adult rules sound to a child – huge but mysterious.", gap: "Wrong" },
    { t: "the clockless land of ever", who: "Half-past Two", where: "U A Fanthorpe", note: "A magical, timeless place – childhood before clocks rule our lives.", gap: "clockless" },
    { t: "the insidious mastery of song", who: "Piano", where: "D H Lawrence", note: "Music secretly overpowers him; memory is like an enemy.", gap: "insidious" },
    { t: "I weep like a child for the past", who: "Piano", where: "D H Lawrence", note: "The adult is turned back into a child by grief and nostalgia.", gap: "weep" },
    { t: "Call out. Call loud", who: "Hide and Seek", where: "Vernon Scannell", note: "Imperatives and short sentences – the child’s excited inner voice.", gap: "loud" },
    { t: "But where are they who sought you?", who: "Hide and Seek", where: "Vernon Scannell", note: "The final question – the others have gone; he is alone.", gap: "sought" },
    { t: "How I miss my father.", who: "Poem at Thirty-Nine", where: "Alice Walker", note: "A simple, direct opening full of feeling.", gap: "miss" },
    { t: "He taught me how.", who: "Poem at Thirty-Nine", where: "Alice Walker", note: "Short, plain lines – she sees his lessons in her everyday life.", gap: "taught" }
  ],
  cards: [
    { q: "Who wrote Half-past Two?", a: "U A Fanthorpe." },
    { q: "What is Half-past Two about?", a: "A boy kept in after school who can’t tell the time, lost in a timeless moment." },
    { q: "Why does Fanthorpe use capital letters like “Something Very Wrong”?", a: "To show how adult rules sound to a child – important but mysterious." },
    { q: "What triggers the memory in Piano?", a: "A woman singing." },
    { q: "What is the form of Piano?", a: "Three quatrains in rhyming couplets." },
    { q: "How does Piano end?", a: "“I weep like a child for the past” – the speaker is overwhelmed by nostalgia." },
    { q: "Who is “you” in Hide and Seek?", a: "The child hiding – second person makes it feel like his inner voice (and draws the reader in)." },
    { q: "How does the mood change in Hide and Seek?", a: "From excitement to unease and loneliness as the others leave." },
    { q: "Who does the speaker remember in Poem at Thirty-Nine?", a: "Her father, who has died." },
    { q: "What form is Poem at Thirty-Nine?", a: "Free verse with very short lines." }
  ],
  quiz: [
    { q: "Which poem uses compound words like “Gettinguptime”?", options: ["Half-past Two", "Piano", "Hide and Seek", "Poem at Thirty-Nine"], answer: 0, explain: "They show a child’s sense of time." },
    { q: "In Piano, the memory is of…", options: ["his mother singing at the piano", "learning to play the piano", "a concert hall", "his father’s funeral"], answer: 0, explain: "“a mother who smiles as she sings”." },
    { q: "“Betrays me back” presents memory as…", options: ["something that tricks him against his will", "a happy choice", "a friend", "a dream he controls"], answer: 0, explain: "Betray suggests disloyalty – he can’t resist." },
    { q: "Which poem is written in the second person?", options: ["Hide and Seek", "Piano", "Poem at Thirty-Nine", "Half-past Two"], answer: 0, explain: "“you” throughout." },
    { q: "Which poem ends with a question?", options: ["Hide and Seek", "Piano", "Half-past Two", "Poem at Thirty-Nine"], answer: 0, explain: "“But where are they who sought you?”" },
    { type: "tf", q: "Poem at Thirty-Nine shows only anger towards the father.", answer: false, explain: "It is mostly love, admiration and acceptance, with some regret." },
    { type: "match", q: "Match poem and poet.", pairs: [["Half-past Two", "U A Fanthorpe"], ["Piano", "D H Lawrence"], ["Hide and Seek", "Vernon Scannell"], ["Poem at Thirty-Nine", "Alice Walker"]], explain: "Learn the poet with the poem – you’ll need both in the exam." }
  ],
  sources: [
    { title: "Piano", origin: "D H Lawrence, published in 1918.", poem: true,
      text: "Softly, in the dusk, a woman is singing to me;\nTaking me back down the vista of years, till I see\nA child sitting under the piano, in the boom of the tingling strings\nAnd pressing the small, poised feet of a mother who smiles as she sings.\n\nIn spite of myself, the insidious mastery of song\nBetrays me back, till the heart of me weeps to belong\nTo the old Sunday evenings at home, with winter outside\nAnd hymns in the cosy parlour, the tinkling piano our guide.\n\nSo now it is vain for the singer to burst into clamour\nWith the great black piano appassionato. The glamour\nOf childish days is upon me, my manhood is cast\nDown in the flood of remembrance, I weep like a child for the past.",
      note: "“appassionato” – played passionately. “vain” – useless.",
      questions: [
        { q: "“Taking me back down the vista of years” – what does “vista” suggest?", options: ["A long view stretching back through time", "A holiday", "A window", "A song title"], answer: 0, explain: "A vista is a long view – the past stretches out behind him." },
        { q: "What is contrasted in stanza 2?", options: ["Cosy, safe home inside and winter outside", "Day and night", "Mother and father", "Rich and poor"], answer: 0, explain: "“winter outside” makes the warm “cosy parlour” feel even safer." },
        { q: "Why is it “vain for the singer to burst into clamour”?", options: ["Nothing in the present can compete with his memories", "The singer is bad", "The piano is broken", "He has gone deaf"], answer: 0, explain: "The loud, passionate performance now means nothing – he is lost in the past." },
        { q: "“my manhood is cast / Down in the flood of remembrance” suggests…", options: ["his adult self is overwhelmed and swept away by memory", "he is drowning in a river", "he is proud of his past", "he has forgotten his childhood"], answer: 0, explain: "The enjambment “cast / Down” enacts the fall." }],
      ask: { q: "How does Lawrence present the power of memory in ‘Piano’?", model: "Lawrence presents memory as a force that overpowers the speaker. Music takes him “back down the vista of years”, and the long lines flow like the song carrying him away. Memory is personified as cunning: “the insidious mastery of song / Betrays me back”, which suggests that it tricks him “In spite of myself”. The memories are tender and safe – “the small, poised feet of a mother who smiles as she sings”, “hymns in the cosy parlour” – which makes the loss of childhood more painful. In the final stanza the present seems worthless (“it is vain”), and the enjambment of “my manhood is cast / Down in the flood of remembrance” enacts his collapse as he weeps “like a child for the past”." } }
  ],
  exam: [
    { q: "**Compare how the writers present childhood in ‘Half-past Two’ and one other poem from Part 3 of the Anthology.**", marks: 30, check: true,
      points: ["Sensible second poem (e.g. Hide and Seek, Piano)", "Half-past Two: a child’s different sense of time – compound words, “the clockless land of ever”", "Half-past Two: adult world seen by a child – capitals, “Something Very Wrong”", "Half-past Two: form – tercets, third-person storytelling (“Once upon a schooltime”)", "Second poem: analysis of key quotations about childhood", "Second poem: form/structure (e.g. Hide and Seek’s second person, imperatives, darkening ending)", "Integrated comparison with connectives", "Differences in tone: gentle humour vs loneliness / grief", "Conclusion comparing the poets’ attitudes to childhood"],
      model: "A strong answer might compare Half-past Two with Hide and Seek: both show a child alone and losing track of time, but Fanthorpe’s tone is warm and gently comic, whereas Scannell’s turns from excitement to loneliness. Compare the compound words and “clockless land of ever” with Scannell’s imperatives and the darkening garden, and the third-person tercets with the second-person “you” and final unanswered question." }
  ],
  essays: [],
  words: [
    { w: "nostalgia", syl: "nos-tal-gia", say: "noss, tal, juh", def: "A longing for the past.", tip: "**nos** + **tal** + **gia**." },
    { w: "tercet", syl: "ter-cet", say: "ter, sit", def: "A three-line stanza.", tip: "**ter** sounds like “three”-ish; ends **-cet**." },
    { w: "remembrance", syl: "re-mem-brance", say: "rih, mem, brunce", def: "Remembering, memory.", tip: "remem**br**ance – no e after the b." },
    { w: "insidious", syl: "in-sid-i-ous", say: "in, sid, ee, us", def: "Working secretly and harmfully.", tip: "**in** + **sid** + **ious**." }
  ]
});

/* ---------------------------------------------------------------- poems B */
secs.push({
  id: "g-poems-b", group: "Poetry", icon: "🗣️", title: "Anthology poems: identity and the world",
  tabLabels: POEMS, hints: PH,
  notes: [
    { h: "The four poems",
      list: ["**Search For My Tongue** – Sujata Bhatt", "**Half-caste** – John Agard", "**Blessing** – Imtiaz Dharker", "**Prayer Before Birth** – Louis MacNeice"],
      tip: "Good pairs: Search For My Tongue + Half-caste (identity and language); Blessing + Prayer Before Birth (vulnerable people in a harsh world)." },
    { h: "Search For My Tongue (Sujata Bhatt)",
      list: ["The speaker, who grew up speaking **Gujarati** in India and now lives speaking English, fears she has “lost” her first language – her **mother tongue**.",
             "An **extended metaphor**: the tongue as a living plant. She fears it will “rot and die in your mouth”, but overnight in her dreams “it grows back” and “blossoms out of my mouth”.",
             "The middle section is written in **Gujarati script** with an English **transliteration** (how it sounds) – the reader experiences the second language directly.",
             "Structure: fear and loss → Gujarati → triumphant regrowth. Identity can’t be killed.",
             "Bhatt was born in India in 1956 and moved to the USA as a child."] },
    { h: "Half-caste (John Agard)",
      list: ["The speaker challenges someone who calls him “half-caste” (an old, offensive term for someone of mixed race).",
             "Written in **Caribbean dialect** with **phonetic spelling** (“Explain yuself / wha yu mean”) and **no punctuation** – proud of his own voice.",
             "**Humour and irony**: if mixing makes something “half”, then Picasso’s paintings, Tchaikovsky’s music and England’s weather (mixed light and shadow) are “half-caste” too.",
             "Ending: he tells the listener to come back with “de whole of yu eye … de whole of yu mind” – it is the listener who is only half-thinking.",
             "Agard was born in Guyana in 1949 and moved to Britain in 1977."] },
    { h: "Blessing (Imtiaz Dharker)",
      list: ["In a poor community where water is scarce, a municipal pipe bursts and everyone rushes out with pots and pans. The water is a **blessing** from God.",
             "Opens with drought: “The skin cracks like a pod.” “There never is enough water.”",
             "**Religious imagery**: water as “the voice of a kindly god”, a “congregation”, the “blessing”.",
             "Water is precious: “silver crashes to the ground” – a metaphor of treasure.",
             "Joyful, chaotic listing of people and containers; children “screaming in the liquid sun”.",
             "Ending: “the blessing sings / over their small bones” – joy, but “small bones” reminds us of their poverty and hunger.",
             "Dharker was born in Pakistan in 1954, grew up in Glasgow, and has lived in Mumbai, India."] },
    { h: "Prayer Before Birth (Louis MacNeice)",
      list: ["An **unborn child** prays to be protected from the cruelty and corruption of the world.",
             "Written in **1944**, during the Second World War. The refrain: “I am not yet born; O hear me.”",
             "Each stanza lists dangers – physical (“the bloodsucking bat or the rat”), then moral: being made to do evil, being controlled and turned into a machine.",
             "The **stanza shape** grows and shrinks as the list of fears builds; the voice becomes more desperate.",
             "The shocking final line: **“Otherwise kill me.”** – the child would rather not live than lose its humanity.",
             "Louis MacNeice (1907–1963) was born in Belfast."] }
  ],
  people: [
    { name: "Search For My Tongue", dates: "Sujata Bhatt", icon: "👅", role: "A woman fears losing her first language, Gujarati, but finds it grows back in her dreams.", why: "Extended metaphor of the tongue as a plant; Gujarati script and transliteration; structure from loss to triumph." },
    { name: "Half-caste", dates: "John Agard", icon: "🎨", role: "A mixed-race speaker mocks the term “half-caste” and challenges the listener’s prejudice.", why: "Caribbean dialect, phonetic spelling, no punctuation, humour and irony (Picasso, Tchaikovsky, English weather)." },
    { name: "Blessing", dates: "Imtiaz Dharker", icon: "💧", role: "A burst water pipe brings joy to a poor community suffering from drought.", why: "Religious imagery, water as treasure (“silver”), joyful lists, “small bones” at the end." },
    { name: "Prayer Before Birth", dates: "Louis MacNeice, 1944", icon: "👶", role: "An unborn child prays to be protected from the evils of the world.", why: "Refrain “I am not yet born”, lists of dangers, changing stanza lengths, final line “Otherwise kill me.”" }
  ],
  quotes: [
    { t: "rot and die in your mouth", who: "Search For My Tongue", where: "Sujata Bhatt", note: "The extended metaphor – a neglected language decays like a plant.", gap: "rot" },
    { t: "it blossoms out of my mouth", who: "Search For My Tongue", where: "Sujata Bhatt", note: "Triumphant regrowth – her first language and identity can’t be killed.", gap: "blossoms" },
    { t: "Explain yuself / wha yu mean", who: "Half-caste", where: "John Agard", note: "Phonetic Caribbean dialect – a direct, confident challenge.", gap: "Explain" },
    { t: "de whole of yu mind", who: "Half-caste", where: "John Agard", note: "The listener is the one who is only half-thinking.", gap: "whole" },
    { t: "The skin cracks like a pod.", who: "Blessing", where: "Imtiaz Dharker", note: "Simile of drought – the earth (and people) dried out.", gap: "pod" },
    { t: "the voice of a kindly god", who: "Blessing", where: "Imtiaz Dharker", note: "Water as something holy – a gift from God.", gap: "kindly" },
    { t: "silver crashes to the ground", who: "Blessing", where: "Imtiaz Dharker", note: "Metaphor – the water is as precious as treasure.", gap: "silver" },
    { t: "I am not yet born; O hear me.", who: "Prayer Before Birth", where: "Louis MacNeice", note: "The refrain – the vulnerable child pleads to be heard.", gap: "born" },
    { t: "Otherwise kill me.", who: "Prayer Before Birth", where: "Louis MacNeice", note: "A shocking, short final line – better not to live than to lose your humanity.", gap: "kill" }
  ],
  cards: [
    { q: "What language does the speaker fear losing in Search For My Tongue?", a: "Gujarati, her mother tongue." },
    { q: "What is the extended metaphor in Search For My Tongue?", a: "The tongue (language) as a plant that rots but grows back and blossoms." },
    { q: "Why does Bhatt include Gujarati script?", a: "So the reader experiences the other language directly – it shows her mother tongue is alive." },
    { q: "What dialect is Half-caste written in?", a: "Caribbean dialect, with phonetic spelling." },
    { q: "Which examples of “mixing” does Agard use?", a: "Picasso’s paintings, Tchaikovsky’s music, English weather." },
    { q: "What event happens in Blessing?", a: "A municipal water pipe bursts in a poor, drought-hit community." },
    { q: "What kind of imagery runs through Blessing?", a: "Religious imagery – water as a blessing from a “kindly god”." },
    { q: "Who speaks in Prayer Before Birth?", a: "An unborn child." },
    { q: "When was Prayer Before Birth written?", a: "1944, during the Second World War." },
    { q: "What is the last line of Prayer Before Birth?", a: "“Otherwise kill me.”" }
  ],
  quiz: [
    { q: "Which poem includes lines in a different script?", options: ["Search For My Tongue", "Half-caste", "Blessing", "Prayer Before Birth"], answer: 0, explain: "Bhatt includes Gujarati." },
    { q: "Agard’s tone in Half-caste is mainly…", options: ["humorous, ironic and challenging", "sad and defeated", "calm and formal", "frightened"], answer: 0, explain: "He mocks the term with wit." },
    { q: "Why is “small bones” at the end of Blessing so powerful?", options: ["It reminds us of the children’s poverty and hunger amid the joy", "It describes a skeleton", "It shows the children are very young babies", "It is a simile"], answer: 0, explain: "The joy is real, but so is their vulnerability." },
    { q: "Which poem uses a refrain “I am not yet born”?", options: ["Prayer Before Birth", "Blessing", "Search For My Tongue", "Half-caste"], answer: 0, explain: "Each stanza begins with it." },
    { type: "tf", q: "Half-caste uses lots of punctuation and standard English.", answer: false, explain: "No punctuation and phonetic Caribbean dialect – a proud rejection of “correct” English." },
    { type: "match", q: "Match poem to poet.", pairs: [["Search For My Tongue", "Sujata Bhatt"], ["Half-caste", "John Agard"], ["Blessing", "Imtiaz Dharker"], ["Prayer Before Birth", "Louis MacNeice"]], explain: "You need poets’ names in your essay." },
    { q: "Which two poems are best for comparing ideas about identity and language?", options: ["Search For My Tongue and Half-caste", "Blessing and Sonnet 116", "The Tyger and Piano", "Remember and If–"], answer: 0, explain: "Both defend a speaker’s own language and identity." }
  ],
  sources: [],
  exam: [
    { q: "**Compare how the writers present identity in ‘Search For My Tongue’ and one other poem from Part 3 of the Anthology.**", marks: 30, check: true,
      points: ["Sensible second poem (Half-caste is ideal)", "Bhatt: identity tied to language – fear of losing the “mother tongue”", "Bhatt: extended metaphor – “rot and die” vs “blossoms”", "Bhatt: Gujarati script and transliteration in the middle", "Second poem: e.g. Agard’s dialect, phonetic spelling, no punctuation", "Second poem: e.g. irony of Picasso / Tchaikovsky / English weather; “de whole of yu mind”", "Structure: Bhatt’s fear → triumph; Agard’s build-up to a direct challenge", "Tone comparison: Bhatt’s anxiety turning to celebration vs Agard’s confident humour", "Integrated comparison and conclusion"],
      model: "Both Bhatt and Agard show that language is central to identity and refuse to let it be taken away. Bhatt’s fear that her mother tongue will “rot and die in your mouth” turns into triumph when it “blossoms out of my mouth”, whereas Agard is confident from the start, mocking the term “half-caste” with irony. Compare Bhatt’s inclusion of Gujarati script with Agard’s phonetic dialect – both make the reader hear the speaker’s real voice – and the different endings: Bhatt’s celebration and Agard’s challenge to the listener to use “de whole of yu mind”." }
  ],
  essays: [],
  words: [
    { w: "identity", syl: "i-den-ti-ty", say: "eye, den, tih, tee", def: "Who you are – your sense of self.", tip: "**i** + **den** + **tity**." },
    { w: "dialect", syl: "di-a-lect", say: "die, uh, lect", def: "A local or regional form of a language.", tip: "**dia** + **lect**." },
    { w: "phonetic", syl: "pho-net-ic", say: "fuh, net, ick", def: "Spelled the way it sounds.", tip: "**ph** says “f” – **phone**tic." },
    { w: "prejudice", syl: "prej-u-dice", say: "prej, oo, dis", def: "An unfair opinion formed without good reason.", tip: "**pre** (before) + **judice** (judging)." },
    { w: "refrain", syl: "re-frain", say: "ree, frayn", def: "A line that is repeated.", tip: "**re** + **frain**." }
  ]
});

/* ---------------------------------------------------------------- poems C */
secs.push({
  id: "g-poems-c", group: "Poetry", icon: "🌹", title: "Anthology poems: love, death and memory",
  tabLabels: POEMS, hints: PH,
  notes: [
    { h: "The four poems",
      list: ["**Sonnet 116** – William Shakespeare", "**Remember** – Christina Rossetti", "**Do not go gentle into that good night** – Dylan Thomas", "**La Belle Dame sans Merci** – John Keats"],
      tip: "Good pairs: Sonnet 116 + Remember (two sonnets about love that lasts – or doesn’t need to); Remember + Do not go gentle (two opposite attitudes to dying); La Belle Dame + My Last Duchess (destructive love and power)." },
    { h: "Sonnet 116 (Shakespeare)",
      list: ["A definition of **true love**: it never changes, even when circumstances or people change.",
             "Opens with an echo of the marriage service: “Let me not to the marriage of true minds / Admit impediments.”",
             "**Metaphors**: love is “an ever-fixed mark” (a lighthouse) that is never shaken by “tempests”; it is “the star to every wandering bark” (a guiding star for lost ships).",
             "Time is personified with a “bending sickle” (like the Grim Reaper): beauty fades, but “Love’s not Time’s fool”.",
             "**Shakespearean sonnet**: three quatrains and a confident **rhyming couplet**: “If this be error and upon me proved, / I never writ, nor no man ever loved.”",
             "Published in 1609."] },
    { h: "Remember (Christina Rossetti)",
      list: ["The speaker, facing death, asks her lover to remember her – then changes her mind: it is better that he forgets and is happy than remembers and is sad.",
             "**Petrarchan sonnet**: the octave (8 lines) repeats “Remember me”; the **volta** comes at “Yet” (line 9).",
             "Death is a gentle journey: “Gone far away into the silent land”.",
             "Ending: “Better by far you should forget and smile / Than that you should remember and be sad.” – selfless love.",
             "Written in 1849 when Rossetti was 19; published in 1862. She was a devout Christian and often wrote about death and faith."] },
    { h: "Do not go gentle into that good night (Dylan Thomas)",
      list: ["The speaker urges his dying father to **fight death**: “Rage, rage against the dying of the light.”",
             "A **villanelle**: 19 lines, ABA rhyme, two repeating refrains. The repetition sounds like pleading, and like a ritual.",
             "Death is a **metaphor** of night and darkness; life is light.",
             "Four stanzas show “wise men”, “Good men”, “Wild men” and “Grave men” all fighting death – a pun: grave = serious / the grave.",
             "The final stanza turns to “you, my father, there on the sad height” – deeply personal.",
             "Published in 1951, when Thomas’s father was ill. Thomas was Welsh."] },
    { h: "La Belle Dame sans Merci (John Keats)",
      list: ["A **ballad** (1819). A knight is found “Alone and palely loitering” by a lake where “no birds sing”. He tells how he met a beautiful, mysterious lady – “a faery’s child” – and fell in love; she lulled him to sleep and he dreamt of “pale kings and princes” who warned him that she had him “in thrall”. He woke alone on the cold hillside.",
             "The title is French: **“The beautiful lady without mercy”**.",
             "**Framing and circular structure**: the first three stanzas are a questioner; the knight answers; the poem ends where it began, with the same images.",
             "The short last line of each stanza makes each verse feel cut off, like the knight’s life.",
             "Love as **enchantment and destruction**: the lady’s “language strange”, her “wild wild eyes”. Is she evil, or is the knight’s obsession the problem?",
             "Keats (1795–1821) was a **Romantic** poet; he was ill with tuberculosis and in love with Fanny Brawne when he wrote it."] }
  ],
  people: [
    { name: "Sonnet 116", dates: "William Shakespeare, 1609", icon: "⭐", role: "Defines true love as constant and unchanging, even against time and death.", why: "Marriage-service opening, lighthouse and star metaphors, Time’s “bending sickle”, a confident final couplet." },
    { name: "Remember", dates: "Christina Rossetti, 1862", icon: "🕯️", role: "A dying speaker asks to be remembered, then tells her lover it’s better to forget her and be happy.", why: "Petrarchan sonnet, volta at “Yet”, death as “the silent land”, selfless ending." },
    { name: "Do not go gentle into that good night", dates: "Dylan Thomas, 1951", icon: "🔥", role: "A son urges his dying father to fight against death.", why: "Villanelle with two refrains, light and dark imagery, “Rage, rage”, personal final stanza." },
    { name: "La Belle Dame sans Merci", dates: "John Keats, 1819", icon: "🧚", role: "A knight is enchanted and abandoned by a beautiful, mysterious lady.", why: "Ballad, frame narrative, circular structure, shortened last lines, supernatural imagery." }
  ],
  quotes: [
    { t: "Let me not to the marriage of true minds / Admit impediments", who: "Sonnet 116", where: "William Shakespeare", note: "Echoes the marriage service – nothing can block true love.", gap: "impediments" },
    { t: "an ever-fixed mark / That looks on tempests and is never shaken", who: "Sonnet 116", where: "William Shakespeare", note: "Love is like a lighthouse – steady in every storm.", gap: "tempests" },
    { t: "Love’s not Time’s fool", who: "Sonnet 116", where: "William Shakespeare", note: "Time can destroy beauty, but it can’t make a fool of love.", gap: "fool" },
    { t: "Gone far away into the silent land", who: "Remember", where: "Christina Rossetti", note: "Death as a gentle, peaceful journey.", gap: "silent" },
    { t: "Better by far you should forget and smile / Than that you should remember and be sad", who: "Remember", where: "Christina Rossetti", note: "The selfless ending after the volta.", gap: "smile" },
    { t: "Rage, rage against the dying of the light", who: "Do not go gentle", where: "Dylan Thomas", note: "The refrain – life is light; fight death to the end.", gap: "Rage" },
    { t: "And you, my father, there on the sad height", who: "Do not go gentle", where: "Dylan Thomas", note: "The poem suddenly becomes personal.", gap: "father" },
    { t: "Alone and palely loitering", who: "La Belle Dame sans Merci", where: "John Keats", note: "The knight is weak, pale and aimless – almost ghostly.", gap: "palely" },
    { t: "And no birds sing", who: "La Belle Dame sans Merci", where: "John Keats", note: "A dead, wintry landscape that mirrors the knight.", gap: "birds" }
  ],
  cards: [
    { q: "What is Sonnet 116 about?", a: "True love – it is constant and never changes, even with time." },
    { q: "Which metaphors describe love in Sonnet 116?", a: "An “ever-fixed mark” (lighthouse) and “the star to every wandering bark”." },
    { q: "How is Time presented in Sonnet 116?", a: "Personified with a “bending sickle”, like the Grim Reaper." },
    { q: "Where is the volta in Remember?", a: "Line 9, at “Yet”." },
    { q: "What does the speaker of Remember finally want?", a: "For her lover to forget and smile rather than remember and be sad." },
    { q: "What form is Do not go gentle into that good night?", a: "A villanelle (19 lines, two refrains)." },
    { q: "Who is Thomas speaking to in Do not go gentle?", a: "His dying father." },
    { q: "What does “La Belle Dame sans Merci” mean?", a: "The beautiful lady without mercy." },
    { q: "What form is La Belle Dame sans Merci?", a: "A ballad." },
    { q: "What is circular about La Belle Dame sans Merci?", a: "It ends with the same images it began with – the knight is trapped." }
  ],
  quiz: [
    { q: "Which poem is a villanelle?", options: ["Do not go gentle into that good night", "Remember", "Sonnet 116", "La Belle Dame sans Merci"], answer: 0, explain: "19 lines with two refrains." },
    { q: "Which two poems are sonnets?", options: ["Sonnet 116 and Remember", "Remember and Do not go gentle", "The Tyger and Piano", "Sonnet 116 and La Belle Dame"], answer: 0, explain: "Sonnet 116 is Shakespearean; Remember is Petrarchan." },
    { q: "Rossetti and Thomas have opposite attitudes to death. Which is right?", options: ["Rossetti accepts death calmly; Thomas wants his father to fight it", "Both want to fight death", "Both are happy about death", "Thomas accepts it; Rossetti fights it"], answer: 0, explain: "“the silent land” vs “Rage, rage”." },
    { q: "In Sonnet 116, “the star to every wandering bark” means love is…", options: ["a guide for lost ships", "a dog’s bark", "a tree’s bark", "an unreachable star"], answer: 0, explain: "A “bark” is a ship – love guides us like the North Star." },
    { type: "tf", q: "In La Belle Dame sans Merci the knight lives happily ever after with the lady.", answer: false, explain: "He wakes alone on the cold hillside, enchanted and abandoned." },
    { type: "match", q: "Match poem and poet.", pairs: [["Sonnet 116", "William Shakespeare"], ["Remember", "Christina Rossetti"], ["Do not go gentle", "Dylan Thomas"], ["La Belle Dame sans Merci", "John Keats"]], explain: "Know poet and poem." },
    { q: "What do the “Wild men” and “Grave men” in Do not go gentle show?", options: ["All kinds of men fight against death", "Only bad men die", "Men are afraid of the dark", "His father was wild"], answer: 0, explain: "Every type of man resists – so should his father." }
  ],
  sources: [
    { title: "Sonnet 116", origin: "William Shakespeare, published in 1609.", poem: true,
      text: "Let me not to the marriage of true minds\nAdmit impediments. Love is not love\nWhich alters when it alteration finds,\nOr bends with the remover to remove:\nO no! it is an ever-fixed mark\nThat looks on tempests and is never shaken;\nIt is the star to every wandering bark,\nWhose worth’s unknown, although his height be taken.\nLove’s not Time’s fool, though rosy lips and cheeks\nWithin his bending sickle’s compass come;\nLove alters not with his brief hours and weeks,\nBut bears it out even to the edge of doom.\nIf this be error and upon me proved,\nI never writ, nor no man ever loved.",
      note: "impediments – obstacles. bark – ship. doom – Judgement Day, the end of the world.",
      questions: [
        { q: "“Love is not love / Which alters when it alteration finds” means…", options: ["Real love doesn’t change when the other person changes", "Love is always changing", "Love needs alterations like clothes", "Love doesn’t exist"], answer: 0, explain: "The repetition (alters / alteration, remover / remove) shows love refusing to respond to change." },
        { q: "Why might Shakespeare use the image of a sickle?", options: ["Time is like the Grim Reaper, cutting down youth and beauty", "The speaker is a farmer", "To describe a moon", "To show love is sharp"], answer: 0, explain: "“rosy lips and cheeks” fall within its reach – but love doesn’t." },
        { q: "What is the effect of the final couplet?", options: ["It confidently proves his argument – he’s so sure he’d stake everything on it", "It admits he is wrong", "It changes the subject", "It asks a question"], answer: 0, explain: "If he’s wrong, he never wrote anything and no one ever loved – which is obviously impossible." }],
      ask: { q: "How does Shakespeare present love as constant in Sonnet 116?", model: "Shakespeare presents true love as unchanging through a series of definitions and metaphors. He states what love is not – it does not alter “when it alteration finds” – and the repetition of “alters / alteration” and “remover / remove” makes love sound stubbornly fixed. He then uses metaphors of navigation: love is “an ever-fixed mark / That looks on tempests and is never shaken”, like a lighthouse in a storm, and “the star to every wandering bark”, a guide to lost ships. Time is personified with a “bending sickle” that cuts down “rosy lips and cheeks”, but “Love’s not Time’s fool”. The sonnet ends with a confident couplet: if he is wrong, “I never writ, nor no man ever loved” – which is obviously untrue, so his argument must be right." } },
    { title: "Remember", origin: "Christina Rossetti, written in 1849, published in 1862.", poem: true,
      text: "Remember me when I am gone away,\nGone far away into the silent land;\nWhen you can no more hold me by the hand,\nNor I half turn to go yet turning stay.\nRemember me when no more day by day\nYou tell me of our future that you planned:\nOnly remember me; you understand\nIt will be late to counsel then or pray.\nYet if you should forget me for a while\nAnd afterwards remember, do not grieve:\nFor if the darkness and corruption leave\nA vestige of the thoughts that once I had,\nBetter by far you should forget and smile\nThan that you should remember and be sad.",
      note: "counsel – give advice. vestige – a small trace.",
      questions: [
        { q: "How does the poem change at “Yet” (line 9)?", options: ["The speaker lets her lover forget her if remembering would make him sad", "She becomes angry", "She decides not to die", "She starts talking about the weather"], answer: 0, explain: "This is the volta – her love becomes selfless." },
        { q: "“the silent land” presents death as…", options: ["peaceful and distant", "frightening and violent", "noisy", "a real country"], answer: 0, explain: "A gentle euphemism for death." },
        { q: "Why is “our future that you planned” sad?", options: ["It reminds us of the life together they will never have", "They have no future plans", "He is very organised", "It is a happy memory"], answer: 0, explain: "Their hopes are cut short by her death." }],
      ask: { q: "How does Rossetti present love in ‘Remember’?", model: "Rossetti presents love as tender and ultimately selfless. The octave repeats “Remember me” as an imperative, showing the speaker’s longing not to be forgotten, while images like “hold me by the hand” and “our future that you planned” show the closeness of their relationship and what they will lose. Death is presented gently as “the silent land”. At the volta, “Yet”, her attitude changes: she would rather her lover “forget and smile / Than that you should remember and be sad”. The final couplet shows her love is unselfish – his happiness matters more than being remembered." } }
  ],
  exam: [
    { q: "**Compare how the writers present attitudes to death in ‘Do not go gentle into that good night’ and one other poem from Part 3 of the Anthology.**", marks: 30, check: true,
      points: ["Sensible second poem (Remember gives a strong contrast)", "Thomas: death must be resisted – “Rage, rage against the dying of the light”", "Thomas: light/dark metaphor; “good night” as a euphemism he rejects", "Thomas: villanelle form – refrains sound like pleading and ritual", "Thomas: final personal stanza – “you, my father”", "Rossetti: death accepted gently – “the silent land”", "Rossetti: Petrarchan sonnet with volta at “Yet”; selfless ending", "Contrast in tone: urgent and angry vs calm and tender", "Integrated comparison and conclusion"],
      model: "Thomas and Rossetti have opposite attitudes to death. Thomas urges his father to fight – “Rage, rage against the dying of the light” – while Rossetti’s speaker accepts death calmly as going “into the silent land”. Compare the villanelle’s insistent refrains with the sonnet’s gentle volta, and Thomas’s anguish as a son with Rossetti’s selflessness as a lover: she would rather be forgotten than cause sadness." }
  ],
  essays: [],
  words: [
    { w: "impediment", syl: "im-ped-i-ment", say: "im, ped, ih, ment", def: "An obstacle.", tip: "**im** + **pedi** + **ment**." },
    { w: "villanelle", syl: "vil-la-nelle", say: "vill, uh, nell", def: "A 19-line poem with two repeating refrains.", tip: "Double **ll** twice." },
    { w: "constancy", syl: "con-stan-cy", say: "con, stun, see", def: "Staying the same; faithfulness.", tip: "**constant** → constan**cy**." },
    { w: "ballad", syl: "bal-lad", say: "bal, ud", def: "A poem that tells a story in short stanzas.", tip: "Double **ll**." },
    { w: "mortality", syl: "mor-tal-i-ty", say: "mor, tal, ih, tee", def: "The fact that everyone must die.", tip: "**mortal** + **ity**." }
  ]
});

/* ---------------------------------------------------------------- poems D */
secs.push({
  id: "g-poems-d", group: "Poetry", icon: "👑", title: "Anthology poems: power, conflict and advice",
  tabLabels: POEMS, hints: PH,
  notes: [
    { h: "The four poems",
      list: ["**If–** – Rudyard Kipling", "**My Last Duchess** – Robert Browning", "**The Tyger** – William Blake", "**War Photographer** – Carol Ann Duffy"],
      tip: "Good pairs: If– + Do not go gentle (a father figure giving advice); My Last Duchess + La Belle Dame (destructive relationships); War Photographer + Blessing (suffering seen by outsiders)." },
    { h: "If– (Rudyard Kipling)",
      list: ["A father gives his son advice on how to become a **Man**: stay calm, be patient, be honest, treat success and failure the same, keep going.",
             "One long sentence built from **conditional clauses** (“If you can…”), building to the final reward: “you’ll be a Man, my son!”",
             "**Regular** iambic rhythm and ABAB rhyme – controlled and steady, like the self-control it recommends.",
             "Triumph and Disaster are **personified** as “two impostors” – don’t trust either.",
             "Written about 1895 and published in 1910. Kipling was a famous writer of the **British Empire**; the poem reflects Victorian ideals of stoicism (the “stiff upper lip”). Modern readers may question its view of masculinity."] },
    { h: "My Last Duchess (Robert Browning)",
      list: ["A **dramatic monologue** (1842). The **Duke of Ferrara** shows a visitor a portrait of his late wife. The visitor is an envoy arranging the Duke’s **next marriage**.",
             "The Duke complains she was “too soon made glad” – she smiled at everyone and didn’t value his “nine-hundred-years-old name” above anyone else’s gifts.",
             "Chilling hint of murder: “I gave commands; / Then all smiles stopped together.”",
             "He now **controls** her completely: the portrait is behind a curtain only he draws.",
             "Form: **rhyming couplets** with heavy **enjambment** – the rhymes show control, but the run-on lines show his speech spilling out, revealing more than he means to.",
             "Ends by pointing out a statue of Neptune “Taming a sea-horse” – a symbol of his desire to tame and possess."] },
    { h: "The Tyger (William Blake)",
      list: ["From **Songs of Experience** (1794). The speaker asks what kind of creator could make such a terrifying, beautiful creature – and whether the God who made “the Lamb” also made the tiger.",
             "Almost entirely **questions** – awe and confusion.",
             "Imagery of a **blacksmith’s forge**: “hammer”, “chain”, “furnace”, “anvil” – the tiger was made with fire and force.",
             "Strong **trochaic** rhythm (“**Ty**ger **Ty**ger, **burn**ing **bright**”), like the hammer’s beat. Rhyming couplets.",
             "The last stanza repeats the first, but “Could frame” becomes “**Dare** frame” – the creator now seems even more daring.",
             "Blake was a **Romantic** poet and engraver. The poem pairs with “The Lamb” from *Songs of Innocence*."] },
    { h: "War Photographer (Carol Ann Duffy)",
      list: ["A war photographer develops his pictures in his darkroom back in England, remembering the suffering he photographed in war zones: “Belfast. Beirut. Phnom Penh.”",
             "**Religious imagery**: the darkroom is like a church, he is like a priest; “All flesh is grass” comes from the Bible.",
             "Contrast between war zones and peaceful “Rural England”, where readers glance at the photos “between the bath and pre-lunch beers”.",
             "The pictures are “A hundred agonies in black and white” – the editor will choose a few to print.",
             "Four regular six-line stanzas – the photographer’s attempt to put the chaos into **ordered rows**.",
             "Duffy (published 1985) was inspired by her friendship with war photographers. She was Poet Laureate from 2009 to 2019."] }
  ],
  people: [
    { name: "If–", dates: "Rudyard Kipling, 1910", icon: "🧭", role: "A father’s advice to his son on how to become a good, strong man.", why: "One long sentence of conditional clauses, regular rhythm and rhyme, Triumph and Disaster as “impostors”." },
    { name: "My Last Duchess", dates: "Robert Browning, 1842", icon: "🖼️", role: "A duke shows a visitor the portrait of the wife he seems to have had killed.", why: "Dramatic monologue, enjambed rhyming couplets, “all smiles stopped together”, Neptune taming a sea-horse." },
    { name: "The Tyger", dates: "William Blake, 1794", icon: "🐅", role: "The speaker asks who could create a creature as terrifying and beautiful as the tiger.", why: "Questions, forge imagery, trochaic rhythm, the Lamb, “Could” becoming “Dare”." },
    { name: "War Photographer", dates: "Carol Ann Duffy, 1985", icon: "📷", role: "A war photographer develops his photos at home, haunted by suffering the public ignores.", why: "Religious imagery, contrast of war zones and “Rural England”, ordered stanzas, “they do not care”." }
  ],
  quotes: [
    { t: "If you can keep your head when all about you / Are losing theirs", who: "If–", where: "Rudyard Kipling", note: "Stay calm when others panic – the poem’s first piece of advice.", gap: "head" },
    { t: "Triumph and Disaster / And treat those two impostors just the same", who: "If–", where: "Rudyard Kipling", note: "Personification: neither success nor failure should be trusted.", gap: "impostors" },
    { t: "you’ll be a Man, my son!", who: "If–", where: "Rudyard Kipling", note: "The reward at the end of the long sentence.", gap: "Man" },
    { t: "That’s my last Duchess painted on the wall", who: "My Last Duchess", where: "Robert Browning", note: "“last” hints there have been – and will be – others. She is now just a possession.", gap: "last" },
    { t: "I gave commands; / Then all smiles stopped together.", who: "My Last Duchess", where: "Robert Browning", note: "A chilling hint that he had her killed.", gap: "commands" },
    { t: "Tyger Tyger, burning bright, / In the forests of the night", who: "The Tyger", where: "William Blake", note: "Fire and darkness – beautiful and dangerous.", gap: "burning" },
    { t: "Did he who made the Lamb make thee?", who: "The Tyger", where: "William Blake", note: "Could the same God make innocence and terror?", gap: "Lamb" },
    { t: "spools of suffering set out in ordered rows", who: "War Photographer", where: "Carol Ann Duffy", note: "Sibilance – quiet, careful order imposed on terrible suffering.", gap: "suffering" },
    { t: "A hundred agonies in black and white", who: "War Photographer", where: "Carol Ann Duffy", note: "Each photo is a person’s agony; “black and white” – simple, stark, distant.", gap: "agonies" }
  ],
  cards: [
    { q: "Who is speaking in If–, and to whom?", a: "A father to his son." },
    { q: "How is If– structured?", a: "One long sentence of “If…” conditional clauses, ending “you’ll be a Man, my son!”" },
    { q: "Who speaks in My Last Duchess?", a: "The Duke of Ferrara, to an envoy arranging his next marriage." },
    { q: "Why does the Duke resent his last Duchess?", a: "She smiled at everyone and didn’t value his name and gifts above others." },
    { q: "Which line suggests the Duke had her killed?", a: "“I gave commands; / Then all smiles stopped together.”" },
    { q: "Which collection is The Tyger from?", a: "Songs of Experience (1794)." },
    { q: "What imagery runs through The Tyger?", a: "A blacksmith’s forge – hammer, chain, furnace, anvil." },
    { q: "What word changes in the last stanza of The Tyger?", a: "“Could” becomes “Dare”." },
    { q: "Where does the War Photographer develop his pictures?", a: "In his darkroom, back in England." },
    { q: "What contrast does Duffy draw in War Photographer?", a: "Between war zones and comfortable “Rural England”, where readers don’t really care." }
  ],
  quiz: [
    { q: "Which poem is a dramatic monologue?", options: ["My Last Duchess", "If–", "The Tyger", "War Photographer"], answer: 0, explain: "The Duke speaks to a silent listener." },
    { q: "What is the Neptune statue at the end of My Last Duchess a symbol of?", options: ["The Duke’s desire to tame and control", "His love of the sea", "His wealth only", "The Duchess’s freedom"], answer: 0, explain: "“Taming a sea-horse” – as he tamed (destroyed) his wife." },
    { q: "Which poem is made almost entirely of questions?", options: ["The Tyger", "If–", "My Last Duchess", "War Photographer"], answer: 0, explain: "The speaker is in awe and can’t find answers." },
    { q: "“between the bath and pre-lunch beers” shows readers are…", options: ["comfortable and only briefly moved", "very upset", "photographers too", "at war"], answer: 0, explain: "Their tears are brief – then life goes on." },
    { type: "tf", q: "If– is written as one long sentence.", answer: true, explain: "The conditions pile up until the final reward." },
    { type: "match", q: "Match poem and poet.", pairs: [["If–", "Rudyard Kipling"], ["My Last Duchess", "Robert Browning"], ["The Tyger", "William Blake"], ["War Photographer", "Carol Ann Duffy"]], explain: "Know both." },
    { q: "Why are the War Photographer’s hands described as not trembling “then” but seeming to “now”?", options: ["He was focused on his job in the war zone, but at home the horror hits him", "He is cold", "He is old", "He is excited"], answer: 0, explain: "Distance lets the trauma catch up with him." }
  ],
  sources: [
    { title: "The Tyger", origin: "William Blake, from Songs of Experience, 1794.", poem: true,
      text: "Tyger Tyger, burning bright,\nIn the forests of the night;\nWhat immortal hand or eye,\nCould frame thy fearful symmetry?\n\nIn what distant deeps or skies.\nBurnt the fire of thine eyes?\nOn what wings dare he aspire?\nWhat the hand, dare seize the fire?\n\nAnd what shoulder, & what art,\nCould twist the sinews of thy heart?\nAnd when thy heart began to beat,\nWhat dread hand? & what dread feet?\n\nWhat the hammer? what the chain,\nIn what furnace was thy brain?\nWhat the anvil? what dread grasp,\nDare its deadly terrors clasp!\n\nWhen the stars threw down their spears\nAnd water’d heaven with their tears:\nDid he smile his work to see?\nDid he who made the Lamb make thee?\n\nTyger Tyger burning bright,\nIn the forests of the night:\nWhat immortal hand or eye,\nDare frame thy fearful symmetry?",
      note: "frame – make. symmetry – balance, perfect proportion. sinews – muscles and tendons.",
      questions: [
        { q: "What is the effect of the questions?", options: ["They show awe, wonder and fear at the power of the creator", "They test the reader’s knowledge", "They show the speaker is bored", "They are answered in the last stanza"], answer: 0, explain: "None of them is answered – the mystery remains." },
        { q: "Why does Blake use a blacksmith’s tools (hammer, anvil, furnace)?", options: ["The tiger seems forged with fire, strength and violence", "Blake was a blacksmith", "Tigers live near forges", "To make it rhyme"], answer: 0, explain: "A powerful, almost violent act of creation." },
        { q: "What changes in the final stanza?", options: ["“Could frame” becomes “Dare frame”", "Nothing at all", "The tiger dies", "The Lamb appears"], answer: 0, explain: "It’s no longer about ability but daring – the creator seems even more awe-inspiring." }],
      ask: { q: "How does Blake present the power of creation in ‘The Tyger’?", model: "Blake presents creation as awe-inspiring and frightening. The tiger is “burning bright / In the forests of the night”, a contrast of fire and darkness that makes it seem beautiful and dangerous at once. Almost every line is a question, which shows the speaker’s wonder and confusion. The imagery of a blacksmith – “hammer”, “chain”, “furnace”, “anvil” – presents the creator as a powerful craftsman forging the tiger with fire and force, and the heavy trochaic rhythm sounds like hammer blows. The question “Did he who made the Lamb make thee?” asks how the same God could create both gentleness and terror. When the final stanza changes “Could” to “Dare”, the creator seems even more daring and mysterious." } }
  ],
  exam: [
    { q: "**Compare how the writers present power in ‘My Last Duchess’ and one other poem from Part 3 of the Anthology.**", marks: 30, check: true,
      points: ["Sensible second poem (e.g. La Belle Dame sans Merci, The Tyger)", "Duke’s power over the Duchess – possession, the curtain only he draws", "“I gave commands; / Then all smiles stopped together” – power to kill", "Pride in status – “nine-hundred-years-old name”", "Form: dramatic monologue; enjambed couplets show control and arrogance spilling out", "Neptune “Taming a sea-horse” as a symbol", "Second poem: power analysed with quotations (e.g. the lady’s power over the knight, or the creator’s power in The Tyger)", "Integrated comparison with connectives", "Conclusion on who holds power and how the poets want us to judge it"],
      model: "Browning and Keats both present a relationship in which one person holds destructive power over the other, but in My Last Duchess it is the man who controls and destroys, whereas in La Belle Dame sans Merci the mysterious woman enchants the knight and leaves him “palely loitering”. Compare the Duke’s chilling “I gave commands” and the controlled, enjambed couplets with Keats’s ballad, its circular structure trapping the knight, and its supernatural imagery." }
  ],
  essays: [],
  words: [
    { w: "conditional", syl: "con-di-tion-al", say: "con, dish, un, ul", def: "Depending on a condition (“If…”).", tip: "**condition** + **al**." },
    { w: "duchess", syl: "duch-ess", say: "dutch, ess", def: "The wife of a duke.", tip: "**duch** + **ess**." },
    { w: "possessive", syl: "pos-ses-sive", say: "puh, zess, iv", def: "Wanting to own and control.", tip: "Four **s**: po**ss**e**ss**ive." },
    { w: "photographer", syl: "pho-tog-ra-pher", say: "fuh, tog, ruh, fer", def: "Someone who takes photographs.", tip: "Two **ph**s." },
    { w: "symmetry", syl: "sym-me-try", say: "sim, uh, tree", def: "Balance and perfect proportion.", tip: "**y** after s, double **mm**." }
  ]
});

})(window.SUBJECT.parts[1].sections);
