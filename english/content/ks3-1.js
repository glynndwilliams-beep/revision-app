/* English Literature – Year 9 (KS3), part 1: the reading and writing toolkit.
   Format as in history/content: notes, cards, quiz, sources (extracts; poem: true keeps line breaks), exam, essays, words,
   plus quotes [{ t, who, where, note, gap }]. All extracts here are out of copyright. */
(function (secs) {
const G = "The reader’s toolkit";

/* ---------------------------------------------------------------- 1 */
secs.push({
  id: "k-language", group: G, icon: "🔎", title: "Language techniques",
  notes: [
    { h: "Why techniques matter",
      p: ["Writers choose every word on purpose. Your job is to spot a **technique**, quote it, and explain its **effect** – what it makes the reader think, feel or picture.",
          "Naming the technique gets you nothing on its own. The marks are for explaining the **effect**."],
      tip: "Use the formula: **technique + quotation + effect**. “The simile ‘as cold as ice’ suggests he is unfriendly and hard to reach.”" },
    { h: "Comparisons: imagery",
      list: ["**Simile** – a comparison using *like* or *as*: “her smile was like sunshine”.",
             "**Metaphor** – says something *is* something else: “the classroom was a zoo”.",
             "**Extended metaphor** – a metaphor that carries on through a passage or whole poem.",
             "**Personification** – giving human qualities to something that isn’t human: “the wind howled”.",
             "**Imagery** – any language that creates a picture in the reader’s mind (including the senses: sight, sound, smell, touch, taste)."] },
    { h: "Sound effects",
      list: ["**Alliteration** – words close together starting with the same sound: “the wild and windy waves”.",
             "**Sibilance** – repeated *s* or *sh* sounds: soft and whispering, or hissing and sinister.",
             "**Onomatopoeia** – words that sound like their meaning: *crash, buzz, hiss*.",
             "**Assonance** – repeated vowel sounds: “the moon in June”.",
             "**Plosives** – harsh *b, p, t, d, k* sounds that can sound angry or violent."] },
    { h: "Word choice",
      list: ["**Connotations** – the ideas and feelings a word suggests. *Home* and *house* mean the same thing, but *home* suggests warmth and safety.",
             "**Semantic field** – a group of words linked to the same topic, e.g. *battle, wounded, defeat* – a semantic field of war.",
             "**Emotive language** – words chosen to make the reader feel strongly.",
             "**Oxymoron** – two opposite words together: “a deafening silence”.",
             "**Hyperbole** – deliberate exaggeration: “I’ve told you a million times”.",
             "**Juxtaposition** – placing two contrasting things side by side to highlight the difference.",
             "**Pathetic fallacy** – weather or setting that reflects a mood: a storm as a character becomes angry."] },
    { h: "Zoom in on single words",
      p: ["The best answers pick out **one word** from a quotation and explore it. In “the fire **devoured** the house”, *devoured* suggests a hungry monster eating its prey – the fire seems alive, violent and unstoppable."],
      tip: "Ask: why this word and not a simpler one? What does it suggest? How does it make me feel?" }
  ],
  cards: [
    { q: "What is a simile?", a: "A comparison using “like” or “as”." },
    { q: "What is a metaphor?", a: "A comparison that says one thing IS another." },
    { q: "What is personification?", a: "Giving human qualities to something that isn’t human." },
    { q: "What is alliteration?", a: "Words close together that start with the same sound." },
    { q: "What is sibilance?", a: "Repeated “s” or “sh” sounds." },
    { q: "What is onomatopoeia?", a: "A word that sounds like what it means (crash, buzz)." },
    { q: "What are connotations?", a: "The ideas and feelings a word suggests beyond its basic meaning." },
    { q: "What is a semantic field?", a: "A group of words linked to the same topic, e.g. war or nature." },
    { q: "What is an oxymoron?", a: "Two opposite words placed together, e.g. “bitter sweet”." },
    { q: "What is pathetic fallacy?", a: "Weather or setting that reflects a character’s mood or the atmosphere." },
    { q: "What is juxtaposition?", a: "Placing two contrasting things side by side." },
    { q: "What is the formula for analysing a technique?", a: "Technique + quotation + effect on the reader." }
  ],
  quiz: [
    { q: "“The stars danced in the sky.” Which technique is this?", options: ["Personification", "Simile", "Onomatopoeia", "Oxymoron"], answer: 0, explain: "Stars can’t really dance – they are given a human action." },
    { q: "“He was as brave as a lion.” Which technique is this?", options: ["Simile", "Metaphor", "Hyperbole", "Alliteration"], answer: 0, explain: "It uses “as” to compare him to a lion." },
    { q: "“The classroom was a zoo.” Which technique is this?", options: ["Metaphor", "Simile", "Personification", "Sibilance"], answer: 0, explain: "It says the classroom IS a zoo, without “like” or “as”." },
    { q: "“A deafening silence” is an example of…", options: ["an oxymoron", "onomatopoeia", "a simile", "a semantic field"], answer: 0, explain: "Silence can’t be deafening – two opposite ideas together." },
    { type: "match", q: "Match each technique to its example.", pairs: [["Onomatopoeia", "the bees buzzed"], ["Alliteration", "big brown bear"], ["Hyperbole", "I’m starving to death"], ["Pathetic fallacy", "thunder rolled as she lost her temper"]], explain: "Learn one example for each technique." },
    { q: "Which earns the most marks?", options: ["Explaining the effect of a technique", "Naming as many techniques as possible", "Retelling the story", "Using long quotations"], answer: 0, explain: "Examiners reward analysis of effects, not lists of names." },
    { type: "tf", q: "Connotations are the dictionary meaning of a word.", answer: false, explain: "Connotations are the extra ideas and feelings a word suggests." },
    { q: "“Wounded, battle, retreat, enemy” – these words form…", options: ["a semantic field of war", "an extended simile", "a rhyme scheme", "an oxymoron"], answer: 0, explain: "A group of words from the same topic is a semantic field." },
    { q: "Why might a writer use harsh plosive sounds (b, p, t, d, k)?", options: ["To create an angry or violent tone", "To make a passage sound calm", "To show a character is asleep", "To make it rhyme"], answer: 0, explain: "Plosives burst out of the mouth, so they can sound aggressive." }
  ],
  sources: [
    { title: "Extract: The Eagle", origin: "A poem by Alfred, Lord Tennyson, published in 1851.", poem: true,
      text: "He clasps the crag with crooked hands;\nClose to the sun in lonely lands,\nRing’d with the azure world, he stands.\n\nThe wrinkled sea beneath him crawls;\nHe watches from his mountain walls,\nAnd like a thunderbolt he falls.",
      questions: [
        { q: "“He clasps the crag with crooked hands” uses which sound technique?", options: ["Alliteration of hard “c” sounds", "Onomatopoeia", "Sibilance", "Rhyming couplets"], answer: 0, explain: "clasps, crag, crooked – the harsh repeated “c” sound makes the eagle seem tough and gripping." },
        { q: "Calling the eagle’s claws “hands” is an example of…", options: ["personification", "a simile", "an oxymoron", "pathetic fallacy"], answer: 0, explain: "Hands are human – the eagle seems powerful and almost human." },
        { q: "What is the effect of “like a thunderbolt he falls”?", options: ["The eagle dives suddenly, with great speed and power", "The eagle is injured and falls from the sky", "There is a storm over the sea", "The eagle is frightened"], answer: 0, explain: "A thunderbolt is fast, sudden and deadly – the simile shows the eagle diving to hunt." }],
      ask: { q: "How does Tennyson make the eagle seem powerful?", model: "Tennyson makes the eagle seem powerful by personifying it: it “clasps the crag with crooked hands”, which suggests a strong, firm grip, and the harsh alliteration of the “c” sounds makes it sound tough. It is “Close to the sun”, so it seems high above everything else, like a king. Even the sea seems small and weak beneath it, because it “crawls”. Finally the simile “like a thunderbolt” shows its sudden, deadly speed as it dives." } }
  ],
  exam: [
    { q: "Read the sentence: **“The old house groaned in the wind, its broken windows staring blankly at the empty street.”** Identify two techniques and explain their effect.", marks: 4,
      points: ["Personification – “groaned”", "Effect: the house sounds alive, in pain or old and suffering", "Personification – “staring blankly”", "Effect: the windows seem like empty eyes, creating an eerie, lifeless mood"],
      model: "The writer personifies the house: it “groaned”, which makes it sound alive and in pain, as if it is old and suffering. The windows are “staring blankly”, like empty eyes, which creates an eerie, abandoned atmosphere." }
  ],
  essays: [],
  words: [
    { w: "simile", syl: "sim-i-le", say: "sim, ill, ee", def: "A comparison using like or as.", tip: "Three syllables – it ends in **-le** but says “lee”." },
    { w: "metaphor", syl: "met-a-phor", say: "met, uh, for", def: "A comparison that says one thing is another.", tip: "**ph** makes the “f” sound." },
    { w: "personification", syl: "per-son-i-fi-ca-tion", say: "per, son, if, ick, ay, shun", def: "Giving human qualities to something not human.", tip: "It starts with **person**." },
    { w: "alliteration", syl: "al-lit-er-a-tion", say: "uh, lit, er, ay, shun", def: "Words starting with the same sound.", tip: "Double **ll**, like the double letters it describes." },
    { w: "onomatopoeia", syl: "on-o-mat-o-poe-ia", say: "on, oh, mat, oh, pee, uh", def: "A word that sounds like its meaning.", tip: "Chunk it: **ono** + **mato** + **poeia**." },
    { w: "connotation", syl: "con-no-ta-tion", say: "con, oh, tay, shun", def: "An idea or feeling a word suggests.", tip: "Double **nn**." },
    { w: "juxtaposition", syl: "jux-ta-po-si-tion", say: "jux, tuh, puh, zish, un", def: "Two contrasting things placed side by side.", tip: "**jux** + **ta** + **position**." }
  ]
});

/* ---------------------------------------------------------------- 2 */
secs.push({
  id: "k-poetry", group: G, icon: "🖋️", title: "How poems work: form and structure",
  notes: [
    { h: "Language, form and structure",
      list: ["**Language** – the words and techniques (the last topic).",
             "**Form** – the *type* of poem and its shape: sonnet, ballad, free verse, dramatic monologue…",
             "**Structure** – how the poem is *organised*: stanzas, line lengths, rhyme, rhythm, how it begins and ends, where it changes."],
      tip: "Exam questions ask about **language, form and structure** – try to say something about all three." },
    { h: "Lines, stanzas and pauses",
      list: ["**Stanza** – a group of lines (a “verse”). A **couplet** has 2 lines, a **tercet** 3, a **quatrain** 4.",
             "**Enjambment** – a sentence runs on over the end of a line. It can create speed, excitement or an overflowing feeling.",
             "**End-stopped line** – the line ends with punctuation, so there is a pause. It can feel controlled or final.",
             "**Caesura** – a pause in the *middle* of a line (a full stop, comma or dash). It can show hesitation, shock or a sudden change."] },
    { h: "Rhyme and rhythm",
      list: ["**Rhyme scheme** – the pattern of rhymes, shown with letters: ABAB, AABB.",
             "Regular rhyme can feel controlled, musical or childlike; no rhyme can feel natural, like speech.",
             "**Rhythm** – the beat of the lines. **Metre** is a regular rhythm.",
             "**Iambic pentameter** – ten syllables, five beats: da-DUM da-DUM da-DUM da-DUM da-DUM. It sounds like a heartbeat or natural speech. Shakespeare uses it a lot."] },
    { h: "Common forms",
      list: ["**Sonnet** – 14 lines, traditionally about love. A **Shakespearean sonnet** ends with a rhyming couplet; a **Petrarchan sonnet** has 8 lines then 6.",
             "**Volta** – the “turn” in a sonnet, where the argument or mood changes.",
             "**Ballad** – tells a story in short, rhyming stanzas, often with a repeated refrain.",
             "**Free verse** – no regular rhyme or rhythm.",
             "**Dramatic monologue** – one character speaks to a silent listener and reveals their personality.",
             "**Elegy** – a poem mourning someone who has died.",
             "**Villanelle** – 19 lines with two lines that keep repeating."] },
    { h: "Who is speaking?",
      p: ["The voice in a poem is the **speaker** (or **persona**). Don’t assume it is the poet. Write “the speaker…”.",
          "The **tone** is the attitude or mood of the voice: angry, tender, bitter, joyful, regretful."] }
  ],
  cards: [
    { q: "What is a stanza?", a: "A group of lines in a poem – a “verse”." },
    { q: "What is enjambment?", a: "When a sentence runs on over the end of a line without punctuation." },
    { q: "What is a caesura?", a: "A pause in the middle of a line, made by punctuation." },
    { q: "How many lines in a sonnet?", a: "14." },
    { q: "What is a volta?", a: "The turn in a poem (especially a sonnet) where the mood or argument changes." },
    { q: "What is iambic pentameter?", a: "A line of ten syllables with five beats: da-DUM ×5." },
    { q: "What is free verse?", a: "Poetry with no regular rhyme or rhythm." },
    { q: "What is a dramatic monologue?", a: "A poem in which one character speaks to a silent listener." },
    { q: "What is a quatrain?", a: "A stanza of four lines." },
    { q: "What is the difference between form and structure?", a: "Form = the type and shape of the poem. Structure = how it is organised and how it develops." },
    { q: "What is an elegy?", a: "A poem of mourning for someone who has died." }
  ],
  quiz: [
    { q: "A sentence runs over from one line into the next. This is…", options: ["enjambment", "caesura", "a refrain", "an end-stopped line"], answer: 0, explain: "Enjambment = running on." },
    { q: "Which form has 14 lines?", options: ["Sonnet", "Ballad", "Villanelle", "Haiku"], answer: 0, explain: "A villanelle has 19, a haiku 3." },
    { q: "A full stop in the middle of a line is called…", options: ["a caesura", "a volta", "a couplet", "enjambment"], answer: 0, explain: "A caesura is a mid-line pause." },
    { q: "What is the rhyme scheme of a poem where lines 1 and 2 rhyme, and lines 3 and 4 rhyme?", options: ["AABB", "ABAB", "ABBA", "ABCD"], answer: 0, explain: "Each new rhyme sound gets the next letter." },
    { type: "tf", q: "You should always assume the speaker of a poem is the poet.", answer: false, explain: "The voice may be a character (a persona). Write “the speaker”." },
    { type: "match", q: "Match each form to its description.", pairs: [["Ballad", "tells a story in rhyming stanzas"], ["Free verse", "no regular rhyme or rhythm"], ["Dramatic monologue", "a character speaks to a silent listener"], ["Elegy", "mourns someone who has died"]], explain: "Knowing the form helps you explain why the poet chose it." },
    { q: "What might a sudden caesura show?", options: ["Hesitation or shock", "A happy ending", "That the poem rhymes", "The poem is a sonnet"], answer: 0, explain: "A sudden stop breaks the flow – like a gasp or a pause for thought." },
    { q: "How many syllables in a line of iambic pentameter?", options: ["10", "8", "14", "5"], answer: 0, explain: "Five “iambs” of two syllables each (penta = five)." }
  ],
  sources: [
    { title: "Extract: Composed upon Westminster Bridge", origin: "A sonnet by William Wordsworth, written in 1802 about London early in the morning.", poem: true,
      text: "Earth has not anything to show more fair:\nDull would he be of soul who could pass by\nA sight so touching in its majesty:\nThis City now doth, like a garment, wear\nThe beauty of the morning; silent, bare,\nShips, towers, domes, theatres, and temples lie\nOpen unto the fields, and to the sky;\nAll bright and glittering in the smokeless air.\nNever did sun more beautifully steep\nIn his first splendour, valley, rock, or hill;\nNe’er saw I, never felt, a calm so deep!\nThe river glideth at his own sweet will:\nDear God! the very houses seem asleep;\nAnd all that mighty heart is lying still!",
      questions: [
        { q: "Which form is this poem?", options: ["A sonnet", "A ballad", "Free verse", "A villanelle"], answer: 0, explain: "It has 14 lines, a regular rhyme scheme and iambic pentameter." },
        { q: "“This City now doth, like a garment, wear / The beauty of the morning” – what does the simile suggest?", options: ["The morning beauty covers the city like clothing, but only for now", "The city is full of clothes shops", "The city is ugly", "People are getting dressed"], answer: 0, explain: "A garment can be taken off – the beauty is temporary, only in this early morning moment." },
        { q: "What is the effect of the list “Ships, towers, domes, theatres, and temples”?", options: ["It shows how much there is to see, all at once", "It shows the city is empty", "It makes the poem rhyme", "It shows the speaker is bored"], answer: 0, explain: "The list piles up the sights, as the speaker’s eye moves across the whole city." },
        { q: "The last line calls the city a “mighty heart”. This is…", options: ["a metaphor – the city is like a living body, now resting", "a simile", "onomatopoeia", "an oxymoron"], answer: 0, explain: "The heart is “lying still” – the busy city seems asleep and peaceful." }],
      ask: { q: "How does Wordsworth present the city as beautiful and peaceful?", model: "Wordsworth presents London as beautiful by comparing it to nature: the city wears “The beauty of the morning” like a garment, and the sun shines on it as it would on a “valley, rock, or hill”. The list of “Ships, towers, domes, theatres, and temples” shows how much beauty there is at once. The poem is also peaceful: the city is “silent”, and the personification of the houses that “seem asleep” and the “mighty heart” that is “lying still” makes London seem like a calm, sleeping giant. The regular sonnet form and iambic pentameter add to the sense of calm and order." } }
  ],
  exam: [
    { q: "What is the difference between **enjambment** and a **caesura**? Give a possible effect of each.", marks: 4,
      points: ["Enjambment: a sentence runs on over a line break", "Effect: speed, flow, excitement or an overflowing feeling", "Caesura: a pause in the middle of a line, made by punctuation", "Effect: hesitation, shock, emphasis or a sudden change"],
      model: "Enjambment is when a sentence runs on from one line to the next without a pause, which can create speed or a feeling of something overflowing. A caesura is a pause in the middle of a line, made by punctuation such as a full stop; it can show hesitation or shock, or emphasise the words just before it." }
  ],
  essays: [],
  words: [
    { w: "stanza", syl: "stan-za", say: "stan, zuh", def: "A group of lines in a poem.", tip: "Ends in **a**." },
    { w: "enjambment", syl: "en-jamb-ment", say: "en, jam, ment", def: "A sentence running on over a line break.", tip: "Silent **b**: en**jamb**ment." },
    { w: "caesura", syl: "cae-su-ra", say: "siz, your, uh", def: "A pause in the middle of a line.", tip: "Starts **cae** – like Caesar." },
    { w: "rhythm", syl: "rhy-thm", say: "rith, um", def: "The beat of a line.", tip: "**Rh**ythm **H**elps **Y**our **T**wo **H**ips **M**ove." },
    { w: "sonnet", syl: "son-net", say: "son, it", def: "A 14-line poem, often about love.", tip: "Double **nn**." },
    { w: "monologue", syl: "mon-o-logue", say: "mon, oh, log", def: "A long speech by one character.", tip: "Ends **-logue**, like dialogue." }
  ]
});

/* ---------------------------------------------------------------- 3 */
secs.push({
  id: "k-writing", group: G, icon: "✍️", title: "Writing about literature",
  notes: [
    { h: "The analytical paragraph",
      p: ["Every paragraph in a literature essay does the same job: it makes a point, proves it, and analyses it. One popular way to remember this is **PETAL**:"],
      list: ["**P – Point**: a clear idea that answers the question. *“Priestley presents Mr Birling as selfish.”*",
             "**E – Evidence**: a short quotation (or a precise reference to a moment).",
             "**T – Technique**: name the method the writer uses, if there is one.",
             "**A – Analysis**: zoom in on key words. What do they suggest? What is the effect?",
             "**L – Link**: link back to the question, the writer’s purpose or the context."],
      tip: "Your teacher may call it PEE, PEEL or PEA. They all mean: point → proof → explain." },
    { h: "Embedding quotations",
      p: ["Short quotations are best. **Embed** them – fit them into your own sentence:",
          "Weak: *Macbeth is ambitious. “I have no spur … but only vaulting ambition.”*",
          "Better: *Macbeth admits that only “vaulting ambition” drives him, which suggests…*"],
      tip: "Aim for quotations of 1–6 words. They are easier to remember and easier to analyse." },
    { h: "Talk about the writer",
      p: ["Literature is made on purpose, so write about the **writer’s choices**: “**Shakespeare presents** Macbeth as…”, “**Achebe uses** proverbs to…”, “**Priestley wants the audience** to…”."],
      list: ["Useful verbs: *suggests, implies, shows, emphasises, reveals, highlights, conveys, creates, presents, reflects, challenges*.",
             "Explore more than one meaning: “*This could suggest… However, it might also show…*”. Examiners love this.",
             "Use tentative words: *perhaps, possibly, may, could* – they show you are thinking, not just stating."] },
    { h: "Don’t just retell the story",
      p: ["The most common mistake is **narrating** – explaining what happens. The examiner has read the book! Every sentence should be about **how** or **why** the writer does something."],
      tip: "Test: if a sentence could appear in a plot summary, it isn’t analysis." },
    { h: "Introductions and conclusions",
      list: ["**Introduction** (2–3 sentences): answer the question straight away and outline your argument.",
             "**Conclusion**: sum up your argument and say what the writer’s overall **message** or purpose is. Don’t just repeat yourself."] }
  ],
  cards: [
    { q: "What does PETAL stand for?", a: "Point, Evidence, Technique, Analysis, Link." },
    { q: "What does it mean to embed a quotation?", a: "To fit it smoothly into your own sentence." },
    { q: "How long should most quotations be?", a: "Short – about 1 to 6 words." },
    { q: "What is the most common mistake in literature essays?", a: "Retelling the story instead of analysing it." },
    { q: "Give three useful analytical verbs.", a: "Suggests, emphasises, reveals (also implies, conveys, highlights)." },
    { q: "Why write “Shakespeare presents…” rather than “Macbeth is…”?", a: "Because you are analysing the writer’s choices – characters are constructed on purpose." },
    { q: "What should a conclusion do?", a: "Sum up the argument and explain the writer’s overall message or purpose." },
    { q: "Why use words like “perhaps” or “could suggest”?", a: "They show you are exploring different interpretations." }
  ],
  quiz: [
    { q: "Which sentence is analysis, not retelling?", options: ["The verb “devoured” makes the fire seem like a hungry animal.", "Then the house caught fire.", "Everyone ran out of the house.", "The fire was in chapter 3."], answer: 0, explain: "It explains the effect of a word choice." },
    { q: "Which quotation is embedded best?", options: ["Lady Macbeth calls her husband “infirm of purpose”, suggesting he is weak.", "Lady Macbeth is cross. “Infirm of purpose! Give me the daggers.”", "“Infirm of purpose!” This is a quote.", "Lady Macbeth says a quote about daggers."], answer: 0, explain: "The short quotation flows inside the sentence and is analysed." },
    { q: "What does the L in PETAL stand for?", options: ["Link", "Language", "Length", "Literature"], answer: 0, explain: "Link back to the question, purpose or context." },
    { type: "tf", q: "Long quotations of several lines earn more marks than short ones.", answer: false, explain: "Short quotations are easier to analyse closely, and that’s what earns marks." },
    { q: "Which is the best opening for a paragraph?", options: ["Priestley presents Mr Birling as arrogant and selfish.", "In Act 1 the Birlings are having dinner.", "I am going to write about Mr Birling.", "Mr Birling is a character in the play."], answer: 0, explain: "A clear point that answers the question." },
    { type: "match", q: "Match each part to an example.", pairs: [["Point", "Macbeth is driven by ambition."], ["Evidence", "“vaulting ambition”"], ["Analysis", "“vaulting” suggests leaping too high"], ["Link", "Shakespeare warns his audience about ambition."]], explain: "Point → proof → explain → link." },
    { q: "What does “Shakespeare implies…” show the examiner?", options: ["You understand the play was written on purpose", "You have seen the film", "You are retelling the plot", "You know the date of the play"], answer: 0, explain: "Focus on the writer’s choices." }
  ],
  quotes: [],
  exam: [
    { q: "Improve this weak paragraph: *“In the story the boy is scared. He says ‘my heart hammered’. Then he runs away from the house.”*", marks: 4,
      points: ["Start with a clear point about how the writer presents fear", "Embed the quotation (“my heart hammered”)", "Analyse a key word (“hammered” – loud, violent, fast, out of control)", "Cut the retelling (“Then he runs away”) and link to the effect on the reader"],
      model: "The writer presents the boy as terrified. His “heart hammered”, and the verb “hammered” suggests a loud, violent and uncontrollable beat, as if his heart is trying to break out of his chest. This builds tension, because the reader feels his panic and senses that something dangerous is close." }
  ],
  essays: [
    { q: "How does the writer make the extract tense? (Practise the steps with a simple ghost-story extract: a girl alone in a dark house hears footsteps, the candle goes out, and a door creaks open.)", badge: "Practice essay",
      paras: [
        { label: "Paragraph 1: setting",
          point: ["The writer uses the setting to make the reader feel uneasy.", "The story is set in a house.", "The girl lives in the countryside."],
          evidence: ["The house is “dark” and she is “alone”.", "The story was written in the 19th century.", "She has a sister."],
          explain: ["Being alone in the dark makes her vulnerable – there is no one to help, and anything could be hiding.", "This means the house was dark.", "This shows that she is a girl."] },
        { label: "Paragraph 2: sound",
          point: ["Sounds build tension because the threat is heard but not seen.", "There are lots of sounds in the story.", "The girl has good hearing."],
          evidence: ["She hears “slow footsteps” and the door “creaked”.", "She goes to bed at nine o’clock.", "The candle is on the table."],
          explain: ["“Slow” suggests someone deliberate and patient; because we can’t see who it is, our imagination fills in something frightening.", "So the footsteps are on the stairs.", "This is onomatopoeia."] },
        { label: "Paragraph 3: structure",
          point: ["The writer structures the extract to take away the girl’s safety step by step.", "The extract has a beginning, a middle and an end.", "The extract is quite short."],
          evidence: ["First the footsteps, then the candle goes out, then the door opens.", "It has three paragraphs.", "It ends with a full stop."],
          explain: ["Each event is worse than the last, so tension rises to a climax and the reader is left dreading what comes through the door.", "This shows things happen in order.", "So the reader finishes reading."] }],
      conclusion: "The writer builds tension through an isolated setting, unseen sounds and a structure in which each event is more threatening than the last.",
      model: "The writer makes the extract tense by isolating the girl. She is “alone” in a “dark” house, which makes her vulnerable, because there is nobody to help her and anything could be hiding in the darkness.\nSounds increase the tension. She hears “slow footsteps”, and the adjective “slow” suggests someone deliberate and patient. Because the threat is heard but not seen, the reader’s imagination fills the gap with something frightening.\nFinally, the extract is structured so that each event is worse than the last: the footsteps, then the candle going out, then the door creaking open. This builds to a climax and leaves the reader dreading what will appear." }
  ],
  words: [
    { w: "analysis", syl: "a-nal-y-sis", say: "uh, nal, ih, sis", def: "Explaining how and why something works, in detail.", tip: "The **y** says “ih”: anal**y**sis." },
    { w: "quotation", syl: "quo-ta-tion", say: "kwoh, tay, shun", def: "Words copied exactly from a text.", tip: "**qu** + **o** + **tation**." },
    { w: "suggests", syl: "sug-gests", say: "suh, jests", def: "Hints at a meaning.", tip: "Double **gg**." },
    { w: "emphasises", syl: "em-pha-sis-es", say: "em, fuh, size, iz", def: "Makes something stand out as important.", tip: "**ph** says “f”." },
    { w: "interpretation", syl: "in-ter-pre-ta-tion", say: "in, ter, pruh, tay, shun", def: "A way of understanding a text.", tip: "**inter** + **pret** + **ation**." }
  ]
});

/* ---------------------------------------------------------------- 4 */
secs.push({
  id: "k-unseen", group: G, icon: "👀", title: "Reading a poem you’ve never seen",
  notes: [
    { h: "Don’t panic: a method",
      list: ["**1. Title** – what does it suggest? Read it again at the end.",
             "**2. First read** – read the whole poem slowly, aloud in your head. Don’t worry about the bits you don’t understand.",
             "**3. What’s it about?** – sum it up in one sentence. Who is speaking? To whom? What happens?",
             "**4. Feelings** – what is the tone? Does it change? Where?",
             "**5. Methods** – underline 4–6 interesting words or lines. Look for imagery, sound and structure.",
             "**6. Ending** – how does it end? Why there?"] },
    { h: "Look for change",
      p: ["Most poems **move** – from one feeling to another, from past to present, from description to reflection. Find the **turning point** (often a word like *but*, *yet*, *now*, or a new stanza). Writing about change shows you understand the structure."] },
    { h: "Meaning: more than one is fine",
      p: ["There is no single right answer. If you can back an idea up with the words of the poem, it is valid. Use phrases like “**This could suggest…**” and “**Alternatively…**”."],
      tip: "You don’t need to understand every line. Write well about the lines you do understand." },
    { h: "Organising your answer",
      list: ["Short intro: what the poem is about and the main feeling.", "Work through the poem from beginning to end – that way you’ll naturally write about structure and change.",
             "Each paragraph: point, quotation, analysis of words, effect.", "End with the poem’s overall message or the feeling it leaves."] }
  ],
  cards: [
    { q: "What should you do with the title of an unseen poem?", a: "Think about what it suggests, then look at it again after reading the poem." },
    { q: "What should you sum up after your first read?", a: "What the poem is about, who is speaking and to whom, in one sentence." },
    { q: "Why look for a turning point?", a: "Most poems change in mood or idea – writing about change shows understanding of structure." },
    { q: "What if you don’t understand every line?", a: "Write well about the lines you do understand. No one expects you to explain everything." },
    { q: "Is there only one right interpretation?", a: "No – any idea you can support with the poem’s words is valid." },
    { q: "What is the best order to write about an unseen poem?", a: "From beginning to end, so you can comment on how it develops." }
  ],
  quiz: [
    { q: "What should you do first with an unseen poem?", options: ["Read the title and the whole poem slowly", "Count the syllables", "Start writing straight away", "Look for similes only"], answer: 0, explain: "Get the big picture before the details." },
    { q: "Words like “but”, “yet” and “now” often signal…", options: ["a turning point", "a rhyme", "a simile", "the poet’s name"], answer: 0, explain: "They often mark a change in feeling or argument." },
    { type: "tf", q: "If you can’t explain every line, you will fail.", answer: false, explain: "Focus on what you can explain well." },
    { q: "Which phrase shows you are exploring interpretations?", options: ["“This could suggest…”", "“This is a simile.”", "“The poem has three stanzas.”", "“In conclusion…”"], answer: 0, explain: "Tentative language shows you are thinking about meanings." },
    { q: "Why is working through the poem in order a good idea?", options: ["You naturally comment on how it develops", "It is shorter", "Examiners only read the start", "Poems have no structure"], answer: 0, explain: "Order lets you track the change." }
  ],
  sources: [
    { title: "Unseen practice: Adlestrop", origin: "A poem by Edward Thomas, published in 1917. Adlestrop is a village in Gloucestershire, close to the border with Oxfordshire. The poem remembers a train stopping there in June 1914, just before the First World War.", poem: true,
      text: "Yes. I remember Adlestrop—\nThe name, because one afternoon\nOf heat the express-train drew up there\nUnwontedly. It was late June.\n\nThe steam hissed. Someone cleared his throat.\nNo one left and no one came\nOn the bare platform. What I saw\nWas Adlestrop—only the name\n\nAnd willows, willow-herb, and grass,\nAnd meadowsweet, and haycocks dry,\nNo whit less still and lonely fair\nThan the high cloudlets in the sky.\n\nAnd for that minute a blackbird sang\nClose by, and round him, mistier,\nFarther and farther, all the birds\nOf Oxfordshire and Gloucestershire.",
      note: "“Unwontedly” means unusually. “No whit less” means not at all less.",
      questions: [
        { q: "What happens in the poem?", options: ["A train stops briefly at a quiet country station, and the speaker remembers the stillness and birdsong", "The speaker gets off the train and goes for a walk", "There is a crash at Adlestrop station", "The speaker lives in Adlestrop"], answer: 0, explain: "“No one left and no one came” – the train just paused there." },
        { q: "“The steam hissed. Someone cleared his throat.” – what is the effect of the short sentences?", options: ["They create a quiet, still moment where tiny sounds stand out", "They show the train is speeding up", "They make the poem rhyme", "They show the speaker is angry"], answer: 0, explain: "The short sentences and small sounds emphasise the silence around them." },
        { q: "How does the last stanza change the poem?", options: ["The world seems to grow outwards from one blackbird to all the birds of two counties", "It returns to the train", "It becomes angry", "It describes winter"], answer: 0, explain: "“Farther and farther” – the sound spreads out across the countryside." },
        { q: "Knowing it was June 1914, how might a reader see the poem?", options: ["As a last peaceful moment before the war", "As a poem about trains being late", "As a poem about winter", "As a love poem"], answer: 0, explain: "The calm feels precious and fragile – Thomas himself was killed in the war in 1917." }],
      ask: { q: "How does the poet present a moment of stillness?", model: "Thomas presents a moment of stillness by focusing on tiny sounds: “The steam hissed. Someone cleared his throat.” The short sentences and caesuras slow the poem down, so the small noises stand out against the silence. The platform is “bare” and “No one left and no one came”, which emphasises how empty and quiet the place is. In the third stanza he lists the plants – “willows, willow-herb, and grass, / And meadowsweet” – and the repeated “And” makes it feel as if he is slowly noticing more and more. Finally the stillness opens out: one blackbird sings, and then “Farther and farther, all the birds / Of Oxfordshire and Gloucestershire”, so a single moment seems to spread across the whole of England. For a reader who knows it is June 1914, the peace feels fragile, as if this is the last calm before the war." } }
  ],
  exam: [
    { q: "Read **Adlestrop** (in the Extracts tab). Explore how the poet uses **sound** in the poem.", marks: 6,
      points: ["Small sounds (“steam hissed”, “cleared his throat”) emphasise the silence", "Short sentences / caesuras slow the pace", "Sibilance in “steam hissed” / onomatopoeia", "The blackbird’s song is the turning point", "“Farther and farther” – the sound spreads outward across the countryside", "Rhythm / gentle rhyme (ABCB) makes it calm and conversational"],
      model: "Thomas uses sound to show how quiet the moment is. The onomatopoeic “steam hissed” and the tiny human sound of someone clearing his throat stand out because everything else is silent, and the short sentences slow the poem down. In the last stanza, a blackbird’s song becomes the focus: the sound seems to spread “Farther and farther” to “all the birds / Of Oxfordshire and Gloucestershire”, so one moment opens out into the whole countryside." }
  ],
  essays: [],
  words: [
    { w: "interpret", syl: "in-ter-pret", say: "in, ter, prit", def: "To explain what something means.", tip: "**in** + **ter** + **pret**." },
    { w: "atmosphere", syl: "at-mos-phere", say: "at, moss, fear", def: "The mood or feeling of a place or a piece of writing.", tip: "**ph** says “f”." },
    { w: "tone", syl: "tone", say: "tone", def: "The attitude or mood of a voice.", tip: "Silent **e** makes the o long." }
  ]
});

/* ---------------------------------------------------------------- 5 */
secs.push({
  id: "k-shakespeare", group: G, icon: "🎭", title: "Shakespeare: his world and his language",
  notes: [
    { h: "Who was Shakespeare?",
      list: ["**William Shakespeare** (1564–1616) was born in **Stratford-upon-Avon** and worked as an actor and writer in **London**.",
             "He wrote about 37 plays and 154 sonnets. His plays were performed at the **Globe Theatre** on the south bank of the Thames (built 1599).",
             "He wrote under two monarchs: **Elizabeth I** (until 1603) and **James I** (from 1603). Plays from James’s reign are called **Jacobean**."] },
    { h: "Types of play",
      list: ["**Tragedy** – a great person falls and dies because of a **fatal flaw** (hamartia): *Macbeth, Romeo and Juliet, Hamlet*.",
             "**Comedy** – confusion, disguise and love, ending in marriage: *A Midsummer Night’s Dream, Much Ado About Nothing, Twelfth Night*.",
             "**History** – the lives of English kings: *Henry V, Richard III*."] },
    { h: "The theatre",
      list: ["Open-air, performed in the afternoon – no lighting effects, so the **language** has to create night, storms and atmosphere.",
             "Poorer audience members, the **groundlings**, stood close to the stage. Richer people sat in the galleries.",
             "All the actors were **men**; boys played the women’s parts.",
             "Very little scenery – the audience used their imagination."] },
    { h: "Verse and prose",
      list: ["Most important characters speak in **blank verse**: unrhymed **iambic pentameter** (ten syllables, five beats).",
             "**Prose** (ordinary sentences) is often used by servants and comic characters – or by a character who is mad or falling apart.",
             "**Rhyming couplets** often end a scene, or are used by magical characters."],
      tip: "When a character switches between verse and prose, ask why – it often shows a change in their state of mind." },
    { h: "Dramatic techniques",
      list: ["**Soliloquy** – a character alone on stage speaks their thoughts aloud, so the audience knows what they really think.",
             "**Aside** – a quick comment to the audience that other characters can’t hear.",
             "**Dramatic irony** – the audience knows something a character doesn’t, which creates tension.",
             "**Foreshadowing** – hints about what will happen later."] },
    { h: "Reading old language",
      list: ["*thou / thee / thy* = you / you / your (informal). *art* = are. *doth* = does. *hath* = has.",
             "*wherefore* = why (not where!). *ere* = before. *anon* = soon.",
             "Words are often in an unusual order to fit the rhythm. Rearrange the sentence in your head."] }
  ],
  cards: [
    { q: "When did Shakespeare live?", a: "1564–1616." },
    { q: "What was the Globe?", a: "The open-air London theatre where Shakespeare’s plays were performed." },
    { q: "What is a tragedy?", a: "A play in which a great person falls and dies because of a fatal flaw." },
    { q: "What is a soliloquy?", a: "A speech by a character alone on stage, revealing their thoughts." },
    { q: "What is an aside?", a: "A short comment to the audience that other characters can’t hear." },
    { q: "What is blank verse?", a: "Unrhymed iambic pentameter." },
    { q: "What is dramatic irony?", a: "When the audience knows something that a character doesn’t." },
    { q: "Who played women’s roles in Shakespeare’s time?", a: "Boys – women were not allowed to act." },
    { q: "What does “wherefore” mean?", a: "Why." },
    { q: "Who were the groundlings?", a: "Poorer audience members who stood in front of the stage." },
    { q: "What is hamartia?", a: "A tragic hero’s fatal flaw." }
  ],
  quiz: [
    { q: "Which of these is a tragedy?", options: ["Macbeth", "A Midsummer Night’s Dream", "Twelfth Night", "Much Ado About Nothing"], answer: 0, explain: "Macbeth falls and dies because of his ambition." },
    { q: "A character alone on stage speaks their thoughts. This is…", options: ["a soliloquy", "an aside", "a sonnet", "a chorus"], answer: 0, explain: "Solo → soliloquy." },
    { q: "“Wherefore art thou Romeo?” means…", options: ["Why are you Romeo?", "Where are you, Romeo?", "When are you coming, Romeo?", "Who is Romeo?"], answer: 0, explain: "Juliet wishes Romeo wasn’t a Montague, her family’s enemy." },
    { type: "tf", q: "Shakespeare’s audience saw plays in the evening with stage lighting.", answer: false, explain: "Plays were performed outdoors in the afternoon – the language had to create darkness." },
    { q: "Lower-class or comic characters often speak in…", options: ["prose", "sonnets", "iambic pentameter", "Latin"], answer: 0, explain: "Verse is used for noble characters and serious moments." },
    { type: "match", q: "Match the term to its meaning.", pairs: [["Aside", "a quick comment to the audience"], ["Dramatic irony", "the audience knows more than a character"], ["Foreshadowing", "a hint of what is to come"], ["Hamartia", "a fatal flaw"]], explain: "These terms help you write about Shakespeare as drama." },
    { q: "Which monarch was on the throne when Macbeth was written (about 1606)?", options: ["James I", "Elizabeth I", "Henry VIII", "Victoria"], answer: 0, explain: "James became king of England in 1603." }
  ],
  sources: [
    { title: "Extract: Romeo and Juliet, Act 2 Scene 2", origin: "Romeo has climbed into the Capulets’ orchard after the party. He sees Juliet at her window, but she can’t see him.", poem: true,
      text: "ROMEO  But, soft! what light through yonder window breaks?\nIt is the east, and Juliet is the sun.\nArise, fair sun, and kill the envious moon,\nWho is already sick and pale with grief,\nThat thou her maid art far more fair than she.",
      questions: [
        { q: "“Juliet is the sun” is…", options: ["a metaphor", "a simile", "an aside", "onomatopoeia"], answer: 0, explain: "He says she IS the sun – no “like” or “as”." },
        { q: "What does comparing Juliet to the sun suggest?", options: ["She is bright, warm, and the centre of his world", "She is too hot", "She only appears in the day", "She is far away and cold"], answer: 0, explain: "Everything revolves around the sun – as Romeo’s life now revolves around Juliet." },
        { q: "Why is the moon “envious” and “sick and pale”?", options: ["Romeo imagines the moon is jealous of Juliet’s beauty", "It is a cloudy night", "The moon is ill", "Juliet is afraid of the dark"], answer: 0, explain: "Personification – even the moon can’t compete with her." },
        { q: "Why does Shakespeare have Romeo speak while Juliet can’t hear him?", options: ["The audience hears his private feelings – like a soliloquy", "It is a mistake", "Romeo is shy and whispering a secret to the groundlings", "To make the scene shorter"], answer: 0, explain: "We hear what he really thinks before they speak to each other." }],
      ask: { q: "How does Shakespeare show Romeo’s feelings for Juliet in this extract?", model: "Shakespeare shows that Romeo is completely in love through light imagery. The metaphor “Juliet is the sun” suggests that she is bright and warm and that his whole world now revolves around her. He personifies the moon as “envious” and “sick and pale with grief”, which suggests that even the beauty of the night sky can’t compare with Juliet. Because she can’t hear him, the speech works like a soliloquy, so the audience hears his true and private feelings." } }
  ],
  quotes: [
    { t: "Juliet is the sun", who: "Romeo", where: "Romeo and Juliet, Act 2 Scene 2", note: "A metaphor: she is the centre of his world.", gap: "sun" },
    { t: "All the world’s a stage", who: "Jaques", where: "As You Like It, Act 2 Scene 7", note: "A famous extended metaphor: life is a play and people are actors.", gap: "stage" },
    { t: "To be, or not to be: that is the question", who: "Hamlet", where: "Hamlet, Act 3 Scene 1", note: "A soliloquy in which Hamlet wonders whether life is worth living.", gap: "question" },
    { t: "Once more unto the breach, dear friends", who: "King Henry", where: "Henry V, Act 3 Scene 1", note: "A rousing speech to his soldiers.", gap: "breach" },
    { t: "The course of true love never did run smooth", who: "Lysander", where: "A Midsummer Night’s Dream, Act 1 Scene 1", note: "The comedy’s lovers face obstacles before the happy ending.", gap: "smooth" }
  ],
  exam: [
    { q: "Explain what a **soliloquy** is and why Shakespeare uses soliloquies.", marks: 3,
      points: ["A speech by a character alone on stage", "It reveals their private thoughts and feelings", "So the audience knows more than other characters (dramatic irony) / understands their motives"],
      model: "A soliloquy is a speech by a character alone on stage, speaking their thoughts aloud. Shakespeare uses soliloquies to let the audience into the character’s mind, so we understand their true feelings and motives – and often know more than the other characters, which creates dramatic irony." }
  ],
  essays: [],
  words: [
    { w: "Shakespeare", syl: "Shake-speare", say: "shake, spear", def: "The playwright (1564–1616).", tip: "**Shake** + **speare** (spear with an e)." },
    { w: "soliloquy", syl: "so-lil-o-quy", say: "suh, lil, uh, kwee", def: "A speech by a character alone on stage.", tip: "**soli** (alone) + **loquy** (speaking)." },
    { w: "tragedy", syl: "tra-ge-dy", say: "traj, uh, dee", def: "A play in which a great person falls and dies.", tip: "**g** says “j”." },
    { w: "dramatic", syl: "dra-mat-ic", say: "druh, mat, ick", def: "To do with drama, or exciting.", tip: "**dram** + **atic**." },
    { w: "playwright", syl: "play-wright", say: "play, rite", def: "A person who writes plays.", tip: "**wright** means a maker – NOT “write”." },
    { w: "audience", syl: "au-di-ence", say: "or, dee, unce", def: "The people watching a play.", tip: "**audi** (hear) + **ence**." }
  ]
});

})(window.SUBJECT.parts[0].sections);
