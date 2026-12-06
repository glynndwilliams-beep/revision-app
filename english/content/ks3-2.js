/* English Literature – Year 9 (KS3), part 2: kinds of literature. Same format as ks3-1.js. All extracts are out of copyright. */
(function (secs) {
const G = "Kinds of literature";

/* ---------------------------------------------------------------- 6 */
secs.push({
  id: "k-war", group: G, icon: "🎖️", title: "War poetry",
  notes: [
    { h: "Two views of war",
      p: ["Poems about war often show either the **glory** of fighting for your country, or the **horror and waste** of war. Many poets changed their minds after seeing the reality."],
      list: ["**Patriotic / recruiting poems**: war as noble, exciting, a game or an adventure (Rupert Brooke, Jessie Pope).",
             "**Protest poems**: war as brutal, pointless and dehumanising (Wilfred Owen, Siegfried Sassoon)."] },
    { h: "Rupert Brooke, “The Soldier” (1914)",
      list: ["Written at the start of the First World War, before Brooke saw much fighting. He died in 1915 (of an infection, on the way to Gallipoli).",
             "A **sonnet**: “If I should die, think only this of me: / That there’s some corner of a foreign field / That is for ever England.”",
             "Death is presented as peaceful and noble; England is a loving mother."] },
    { h: "Wilfred Owen (1893–1918)",
      list: ["An officer on the Western Front who was treated for **shell shock** at Craiglockhart hospital, where he met Siegfried Sassoon.",
             "**“Dulce et Decorum Est”** describes a gas attack and a soldier dying in agony. Its title comes from a Latin saying, “It is sweet and fitting to die for your country” – which Owen calls **“The old Lie”**.",
             "**“Anthem for Doomed Youth”** asks “What passing-bells for these who die as cattle?”",
             "He was killed on 4 November 1918, one week before the war ended. Most of his poems were published after his death."] },
    { h: "Tennyson, “The Charge of the Light Brigade” (1854)",
      list: ["About a disastrous cavalry charge in the **Crimean War** caused by a mistaken order.",
             "The galloping **dactylic rhythm** (“**Half** a league, **half** a league”) sounds like horses charging.",
             "It praises the soldiers’ courage and obedience – “Theirs not to reason why, / Theirs but to do and die” – while showing that “Some one had blunder’d”."] },
    { h: "How to compare war poems",
      list: ["**Attitude**: glory or horror? Pride or anger?", "**Experience**: was the poet there?", "**Imagery**: heroic and beautiful, or graphic and ugly?",
             "**Form**: a neat sonnet can suggest order and calm; a broken, irregular form can suggest chaos."] }
  ],
  cards: [
    { q: "What does “Dulce et decorum est pro patria mori” mean?", a: "It is sweet and fitting to die for your country." },
    { q: "What does Owen call that Latin saying?", a: "“The old Lie”." },
    { q: "Who wrote “The Soldier”?", a: "Rupert Brooke (1914)." },
    { q: "What attitude to war does “The Soldier” show?", a: "Patriotic – dying for England is noble and peaceful." },
    { q: "When was Wilfred Owen killed?", a: "4 November 1918, a week before the war ended." },
    { q: "Where did Owen meet Sassoon?", a: "Craiglockhart hospital, where both were treated for shell shock." },
    { q: "Which war is “The Charge of the Light Brigade” about?", a: "The Crimean War (1854)." },
    { q: "What does the rhythm of “The Charge of the Light Brigade” imitate?", a: "Galloping horses." },
    { q: "Which poem asks “What passing-bells for these who die as cattle?”", a: "“Anthem for Doomed Youth” by Wilfred Owen." }
  ],
  quiz: [
    { q: "Which poet presents war as noble and peaceful?", options: ["Rupert Brooke", "Wilfred Owen", "Siegfried Sassoon", "None of them"], answer: 0, explain: "“The Soldier” was written early in the war, before Brooke saw the trenches." },
    { q: "In “Dulce et Decorum Est”, what kills the soldier?", options: ["Poison gas", "A machine gun", "A shell", "Drowning at sea"], answer: 0, explain: "The poem describes a gas attack – “GAS! Gas! Quick, boys!”" },
    { q: "“Theirs not to reason why, / Theirs but to do and die” suggests the soldiers…", options: ["obeyed orders without question", "refused to fight", "ran away", "planned the attack"], answer: 0, explain: "They followed the order even though “Some one had blunder’d”." },
    { type: "tf", q: "Owen wrote “The Soldier”.", answer: false, explain: "Brooke wrote it. Owen’s poems attack the idea that war is glorious." },
    { q: "Comparing dying soldiers to “cattle” suggests…", options: ["they are slaughtered in huge numbers, without dignity", "they are well fed", "they live on farms", "they are brave"], answer: 0, explain: "Cattle are killed in bulk in a slaughterhouse." },
    { type: "match", q: "Match poet and poem.", pairs: [["Rupert Brooke", "The Soldier"], ["Wilfred Owen", "Dulce et Decorum Est"], ["Alfred, Lord Tennyson", "The Charge of the Light Brigade"]], explain: "Learn the poet with the poem." },
    { q: "Why might a war poem use an irregular, broken form?", options: ["To reflect chaos and suffering", "To show that war is calm", "To make it easier to learn", "Because the poet forgot the rhyme scheme"], answer: 0, explain: "Form can mirror meaning." }
  ],
  sources: [
    { title: "Extract: Dulce et Decorum Est (first stanza)", origin: "Wilfred Owen, written in 1917 while he was in hospital, published in 1920 after his death.", poem: true,
      text: "Bent double, like old beggars under sacks,\nKnock-kneed, coughing like hags, we cursed through sludge,\nTill on the haunting flares we turned our backs\nAnd towards our distant rest began to trudge.\nMen marched asleep. Many had lost their boots\nBut limped on, blood-shod. All went lame; all blind;\nDrunk with fatigue; deaf even to the hoots\nOf tired, outstripped Five-Nines that dropped behind.",
      note: "Five-Nines were German shells.",
      questions: [
        { q: "“Bent double, like old beggars under sacks” – what does the simile suggest about the soldiers?", options: ["They are exhausted, poor and aged far beyond their years", "They are carrying presents", "They are strong and proud", "They are old men"], answer: 0, explain: "Young men have been turned into broken old beggars – the opposite of heroic soldiers." },
        { q: "Which technique is “Men marched asleep”?", options: ["Alliteration and hyperbole", "Onomatopoeia", "A rhetorical question", "Personification"], answer: 0, explain: "The repeated “m” sound plods along like their feet – they are so tired they are almost asleep." },
        { q: "What does “blood-shod” mean?", options: ["Their feet are covered in blood instead of boots", "They are wearing red boots", "They are riding horses", "They are bleeding from their heads"], answer: 0, explain: "A shocking image – blood has replaced their lost boots." },
        { q: "What is Owen’s attitude to war in this stanza?", options: ["War is exhausting and degrading, not glorious", "War is a great adventure", "War is like a game", "War makes men stronger"], answer: 0, explain: "Every image shows suffering and weakness." }],
      ask: { q: "How does Owen show the suffering of the soldiers in this stanza?", model: "Owen shows that the soldiers are exhausted and broken. The simile “like old beggars under sacks” turns young men into old, poor and weak figures – the opposite of the heroic soldiers in recruiting posters. The verb “cursed” and the heavy word “sludge” show the misery of the conditions. The short sentence “Men marched asleep” and the list “All went lame; all blind; / Drunk with fatigue” use caesuras to slow the rhythm down, so the poem itself seems to limp along like the men. The shocking compound word “blood-shod” shows that they have lost their boots and are walking on bleeding feet." } }
  ],
  quotes: [
    { t: "some corner of a foreign field / That is for ever England", who: "Rupert Brooke", where: "The Soldier", note: "Even in death abroad, the soldier makes the ground English – patriotic and peaceful.", gap: "foreign" },
    { t: "Bent double, like old beggars under sacks", who: "Wilfred Owen", where: "Dulce et Decorum Est", note: "Young soldiers turned into broken old men.", gap: "beggars" },
    { t: "The old Lie", who: "Wilfred Owen", where: "Dulce et Decorum Est", note: "Owen’s name for the idea that dying for your country is sweet and fitting.", gap: "Lie" },
    { t: "What passing-bells for these who die as cattle?", who: "Wilfred Owen", where: "Anthem for Doomed Youth", note: "Soldiers are slaughtered like animals, without a proper funeral.", gap: "cattle" },
    { t: "Theirs not to reason why, / Theirs but to do and die", who: "Alfred, Lord Tennyson", where: "The Charge of the Light Brigade", note: "Praises obedience – but hints at the waste of life.", gap: "die" }
  ],
  exam: [
    { q: "Compare the attitudes to war in **“The Soldier”** and **“Dulce et Decorum Est”**.", marks: 8,
      points: ["Brooke: patriotic – death for England is noble and peaceful", "Brooke: England as a loving mother; idealised, beautiful imagery", "Brooke: neat sonnet form suggests order and calm", "Owen: war is horrific – exhaustion, gas, agonising death", "Owen: graphic, ugly imagery (“beggars”, “blood-shod”)", "Owen calls the patriotic saying “The old Lie”", "Context: Brooke wrote early, before seeing the trenches; Owen fought and was killed", "Comparative words: whereas, however, similarly"],
      model: "Brooke presents dying for England as noble and peaceful: the soldier’s grave becomes “some corner of a foreign field / That is for ever England”. Whereas Brooke’s imagery is gentle and idealised, Owen shows war as degrading and horrific: the soldiers are “Bent double, like old beggars” and walk “blood-shod”. Owen directly attacks the attitude Brooke expresses, calling the idea that it is sweet to die for your country “The old Lie”. The difference partly comes from their experience: Brooke wrote in 1914 before seeing the trenches, while Owen wrote after fighting on the Western Front." }
  ],
  essays: [],
  words: [
    { w: "patriotic", syl: "pat-ri-ot-ic", say: "pat, ree, ot, ick", def: "Showing love and loyalty to your country.", tip: "**patriot** + **ic**." },
    { w: "propaganda", syl: "prop-a-gan-da", say: "prop, uh, gan, duh", def: "Information used to persuade people, often one-sided.", tip: "**prop** + **a** + **ganda**." },
    { w: "imagery", syl: "im-age-ry", say: "im, ij, ree", def: "Language that creates pictures in the mind.", tip: "It contains **image**." },
    { w: "glorify", syl: "glo-ri-fy", say: "glor, ih, fie", def: "To make something seem wonderful or heroic.", tip: "**glory** → glor**i**fy." }
  ]
});

/* ---------------------------------------------------------------- 7 */
secs.push({
  id: "k-prose", group: G, icon: "📖", title: "Novels and short stories",
  notes: [
    { h: "Narrative voice",
      list: ["**First person** (“I”) – we see through one character’s eyes. It feels personal, but the narrator may be **unreliable** (they don’t know everything, or don’t tell the truth).",
             "**Third person** (“he”, “she”) – a narrator outside the story. An **omniscient** (all-knowing) narrator can see into every character’s mind.",
             "Ask: whose eyes are we seeing through? What do we NOT know?"] },
    { h: "Characterisation",
      list: ["**Direct**: the narrator tells us – “She was cruel.”",
             "**Indirect**: we work it out from what a character **says, does, thinks**, how they **look**, and how **others react** to them.",
             "Characters are **constructs** – the writer creates them to show ideas. Ask: why did the writer create this character?"] },
    { h: "Setting and atmosphere",
      list: ["Setting is **where and when** a story happens. It creates **atmosphere** and often reflects characters’ feelings.",
             "**Pathetic fallacy**: weather that mirrors the mood – fog for confusion, a storm for conflict, sunshine for happiness."] },
    { h: "Structure",
      list: ["**Opening** – introduces character, setting and a hook.", "**Foreshadowing** – hints about later events.",
             "**Flashback** – jumping back in time.", "**Climax** – the most intense moment.", "**Resolution** – how it ends. Is it happy? Open-ended? A **twist**?",
             "**Cyclical structure** – ending where it began, perhaps showing nothing has changed."],
      tip: "Structure is about WHY the writer puts things in this order. Ask: why here? Why now?" },
    { h: "Theme",
      p: ["A **theme** is a big idea the text explores: power, love, guilt, prejudice, growing up, good and evil. A writer’s **message** is what they want us to think about that theme."] }
  ],
  cards: [
    { q: "What is a first-person narrator?", a: "A narrator who is a character in the story and uses “I”." },
    { q: "What is an omniscient narrator?", a: "An all-knowing third-person narrator who can see into every character’s mind." },
    { q: "What is an unreliable narrator?", a: "A narrator whose account can’t be fully trusted." },
    { q: "What is indirect characterisation?", a: "Showing what a character is like through their words, actions, thoughts and others’ reactions." },
    { q: "What is foreshadowing?", a: "Hints about what will happen later." },
    { q: "What is a cyclical structure?", a: "When a story ends where it began." },
    { q: "What is a theme?", a: "A big idea that a text explores, like power or guilt." },
    { q: "What is the climax of a story?", a: "The most intense, dramatic moment." }
  ],
  quiz: [
    { q: "“I knew something was wrong the moment I opened the door.” Which narrative voice is this?", options: ["First person", "Third person", "Second person", "Omniscient"], answer: 0, explain: "“I” shows a first-person narrator." },
    { q: "A writer shows a character is generous by having her give her lunch to a hungry boy. This is…", options: ["indirect characterisation", "direct characterisation", "pathetic fallacy", "a flashback"], answer: 0, explain: "We work it out from her actions." },
    { q: "A storm breaks just as two characters start arguing. This is…", options: ["pathetic fallacy", "a flashback", "an unreliable narrator", "a resolution"], answer: 0, explain: "The weather mirrors the conflict." },
    { type: "tf", q: "An omniscient narrator can only see into one character’s mind.", answer: false, explain: "Omniscient means all-knowing." },
    { type: "match", q: "Match the structural device to its meaning.", pairs: [["Flashback", "a jump back in time"], ["Foreshadowing", "a hint about later events"], ["Climax", "the most intense moment"], ["Twist", "an unexpected turn"]], explain: "Structure = the order and shape of the story." },
    { q: "Why do we say characters are “constructs”?", options: ["The writer creates them on purpose to explore ideas", "They are made of building materials", "They are real people", "They never change"], answer: 0, explain: "Write about what the writer is doing with a character." }
  ],
  sources: [
    { title: "Extract: A Christmas Carol (1843)", origin: "Charles Dickens introduces Ebenezer Scrooge in Stave 1.",
      text: "Oh! But he was a tight-fisted hand at the grindstone, Scrooge! a squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner! Hard and sharp as flint, from which no steel had ever struck out generous fire; secret, and self-contained, and solitary as an oyster.",
      questions: [
        { q: "What is the effect of the list “squeezing, wrenching, grasping, scraping, clutching, covetous”?", options: ["It piles up his greed, making it seem extreme and almost comic", "It shows he is generous", "It describes his job in a factory", "It describes the weather"], answer: 0, explain: "Seven words in a row – Dickens overwhelms us with Scrooge’s meanness." },
        { q: "“Hard and sharp as flint” suggests Scrooge is…", options: ["cold, harsh and unfeeling", "clever and quick", "made of stone", "good at lighting fires"], answer: 0, explain: "Flint is hard stone – and “no steel had ever struck out generous fire”: no one has ever made him warm or kind." },
        { q: "“solitary as an oyster” suggests…", options: ["he shuts himself off from everyone, hard on the outside", "he likes seafood", "he lives by the sea", "he has a hidden pearl of wisdom only"], answer: 0, explain: "An oyster is closed up tight in a hard shell. (Some readers add: there might be something precious inside – a hint he can change.)" },
        { q: "Which kind of characterisation is this?", options: ["Direct – the narrator tells us what Scrooge is like", "Indirect – through his dialogue", "Indirect – through others’ reactions", "None"], answer: 0, explain: "The narrator openly calls him an “old sinner”." }],
      ask: { q: "How does Dickens present Scrooge as an unpleasant character?", model: "Dickens presents Scrooge as extremely greedy. The long list of verbs, “squeezing, wrenching, grasping, scraping, clutching”, piles up his meanness and makes it sound violent, as if he squeezes money out of people. The narrator directly calls him an “old sinner”, which suggests his greed is morally wrong. The simile “Hard and sharp as flint” shows he is cold and unfeeling – no one has ever struck “generous fire” from him – and “solitary as an oyster” shows that he shuts himself away from other people. However, an oyster may contain a pearl, which might hint that Scrooge can change." } }
  ],
  exam: [
    { q: "Explain what is meant by an **unreliable narrator** and why a writer might use one.", marks: 3,
      points: ["A narrator whose account we can’t fully trust", "They may lie, be biased, or not understand events (e.g. a child)", "Creates mystery / tension / makes the reader question the story / allows a twist"],
      model: "An unreliable narrator is a narrator whose account we can’t fully trust, perhaps because they lie, are biased or don’t understand what is happening. A writer might use one to create mystery and make the reader question the story, or to set up a twist at the end." }
  ],
  essays: [],
  words: [
    { w: "narrator", syl: "nar-ra-tor", say: "nuh, ray, ter", def: "The voice that tells the story.", tip: "Double **rr**, ends **-or**." },
    { w: "character", syl: "char-ac-ter", say: "ka, rick, ter", def: "A person in a story.", tip: "**ch** says “k”." },
    { w: "omniscient", syl: "om-nis-ci-ent", say: "om, nish, unt", def: "All-knowing.", tip: "**omni** (all) + **scient** (knowing) – think “science”." },
    { w: "foreshadowing", syl: "fore-shad-ow-ing", say: "for, shad, oh, ing", def: "Hints about later events.", tip: "**fore** (before) + **shadowing**." },
    { w: "theme", syl: "theme", say: "theem", def: "A big idea a text explores.", tip: "**th** + **eme**." }
  ]
});

/* ---------------------------------------------------------------- 8 */
secs.push({
  id: "k-gothic", group: G, icon: "🦇", title: "Gothic fiction",
  notes: [
    { h: "What is Gothic?",
      p: ["Gothic fiction is a kind of story that aims to **frighten and thrill**. It began in the 1760s and was hugely popular in the 1800s. Its writers explore our **fears**: death, madness, the supernatural, science going too far, the dark side of human nature."] },
    { h: "Gothic conventions (features)",
      list: ["**Settings**: castles, ruins, graveyards, labyrinths, isolated houses, foggy cities.", "**Atmosphere**: darkness, storms, night, decay, silence broken by strange sounds.",
             "**Characters**: villains, monsters, doubles, innocent victims (often young women), mad scientists.",
             "**Supernatural** or unexplained events; **secrets** and hidden pasts.", "**Duality** – good and evil inside one person."] },
    { h: "Famous Gothic texts",
      list: ["**Frankenstein** (1818) by **Mary Shelley** – a scientist creates life and is destroyed by his creature. A warning about ambition and playing God.",
             "**Strange Case of Dr Jekyll and Mr Hyde** (1886) by **Robert Louis Stevenson** – a respectable doctor releases his evil side. About duality and Victorian hypocrisy.",
             "**Dracula** (1897) by **Bram Stoker** – a vampire count travels from Transylvania to England.",
             "**“The Signal-Man”** (1866) by **Charles Dickens** – a ghost story set by a railway tunnel."] },
    { h: "How Gothic writers build fear",
      list: ["**Suspense** – delaying the reveal; what we don’t see is scarier.", "**Senses** – sounds, smells and touch, not just sight.",
             "**Pathetic fallacy** – storms, fog and darkness.", "**First-person narrators** who are frightened, so we share their fear.",
             "**Short sentences** at moments of shock."] }
  ],
  cards: [
    { q: "What is Gothic fiction?", a: "Fiction that aims to frighten and thrill, exploring fears like death, madness and the supernatural." },
    { q: "Name three typical Gothic settings.", a: "Castles, graveyards, ruins (also isolated houses, foggy cities)." },
    { q: "Who wrote Frankenstein, and when?", a: "Mary Shelley, 1818." },
    { q: "What is duality?", a: "Two opposite sides (good and evil) in one person, as in Jekyll and Hyde." },
    { q: "Who wrote Dracula?", a: "Bram Stoker (1897)." },
    { q: "What is Frankenstein a warning about?", a: "Ambition, and science going too far – trying to play God." },
    { q: "Why is suspense frightening?", a: "Delaying the reveal lets the reader imagine something worse." }
  ],
  quiz: [
    { q: "Which is NOT a Gothic convention?", options: ["A sunny beach holiday with friends", "A ruined castle", "A storm at night", "A mysterious secret"], answer: 0, explain: "Gothic settings are dark, isolated and decaying." },
    { q: "Which novel is about a respectable man with an evil other self?", options: ["Dr Jekyll and Mr Hyde", "Frankenstein", "Dracula", "A Christmas Carol"], answer: 0, explain: "Stevenson explores duality." },
    { q: "In Frankenstein, who creates the creature?", options: ["Victor Frankenstein", "Mary Shelley", "Dr Jekyll", "Count Dracula"], answer: 0, explain: "“Frankenstein” is the scientist’s name, not the creature’s." },
    { type: "tf", q: "Showing the monster clearly at the start is the best way to build suspense.", answer: false, explain: "Delaying the reveal is usually more frightening." },
    { type: "match", q: "Match the book to its writer.", pairs: [["Frankenstein", "Mary Shelley"], ["Dracula", "Bram Stoker"], ["Jekyll and Hyde", "Robert Louis Stevenson"], ["The Signal-Man", "Charles Dickens"]], explain: "Four classic Gothic writers." }
  ],
  sources: [
    { title: "Extract: Frankenstein, Chapter 5", origin: "Mary Shelley, 1818. Victor Frankenstein, the narrator, describes the night he brings his creature to life.",
      text: "It was on a dreary night of November that I beheld the accomplishment of my toils. With an anxiety that almost amounted to agony, I collected the instruments of life around me, that I might infuse a spark of being into the lifeless thing that lay at my feet. It was already one in the morning; the rain pattered dismally against the panes, and my candle was nearly burnt out, when, by the glimmer of the half-extinguished light, I saw the dull yellow eye of the creature open; it breathed hard, and a convulsive motion agitated its limbs.",
      questions: [
        { q: "Which Gothic features can you find?", options: ["Night, rain, a dying candle and a monster coming to life", "A sunny day in the park", "A happy wedding", "A comic servant"], answer: 0, explain: "Darkness, storms and the unnatural are all Gothic conventions." },
        { q: "“the rain pattered dismally against the panes” is an example of…", options: ["pathetic fallacy", "an oxymoron", "a rhetorical question", "a flashback"], answer: 0, explain: "The gloomy weather matches the dark, uneasy mood." },
        { q: "Why does Shelley describe “the dull yellow eye” first?", options: ["A single unnatural detail is more disturbing than a full description", "Because the creature has one eye", "To show the creature is happy", "Because it is a cat"], answer: 0, explain: "“Dull” and “yellow” suggest sickness and death – and we don’t yet see the whole creature." },
        { q: "Why is “lifeless thing” a powerful phrase?", options: ["Victor doesn’t see it as a person – he is already distancing himself", "It means the experiment failed", "The creature is a robot", "It shows Victor loves it"], answer: 0, explain: "“Thing” is dehumanising – a hint of how he will reject it." }],
      ask: { q: "How does Shelley create a frightening atmosphere in this extract?", model: "Shelley creates a frightening atmosphere through Gothic setting and suspense. It is a “dreary night of November” at “one in the morning”, and the rain patters “dismally”, which is pathetic fallacy reflecting the gloom. The candle is “nearly burnt out”, so the light is fading and the reader feels that darkness is closing in. Victor’s “anxiety that almost amounted to agony” makes us share his tension. The creature is revealed slowly: first just “the dull yellow eye”, then its hard breathing and “convulsive motion”, so the unnatural, jerky movement of a body that should be dead is especially disturbing." } }
  ],
  exam: [
    { q: "Using the extract from **Frankenstein**, explain how the writer uses **setting** to create a Gothic atmosphere.", marks: 4,
      points: ["Time: “a dreary night of November”, “one in the morning” – darkness, the dead of night", "Weather: rain “pattered dismally” – pathetic fallacy reflecting gloom/dread", "Light: candle “nearly burnt out”, “half-extinguished light” – darkness closing in", "Effect: tension, unease, a sense that something unnatural is about to happen"],
      model: "Shelley sets the scene on “a dreary night of November” at “one in the morning”, the dead of night when unnatural things happen. The rain “pattered dismally”, which is pathetic fallacy reflecting the gloomy mood. The candle is “nearly burnt out”, so the darkness closes in, building tension just as the creature comes to life." }
  ],
  essays: [],
  words: [
    { w: "Gothic", syl: "Goth-ic", say: "goth, ick", def: "A kind of dark, frightening fiction.", tip: "Capital **G**." },
    { w: "supernatural", syl: "su-per-nat-u-ral", say: "soo, per, nat, yer, ul", def: "Beyond the laws of nature – ghosts, magic.", tip: "**super** + **natural**." },
    { w: "suspense", syl: "sus-pense", say: "suss, pence", def: "Anxious excitement about what will happen.", tip: "**sus** + **pense**." },
    { w: "atmospheric", syl: "at-mos-pher-ic", say: "at, moss, ferr, ick", def: "Creating a strong mood.", tip: "**atmosphere** + **ic**, drop the e." },
    { w: "duality", syl: "du-al-i-ty", say: "dew, al, ih, tee", def: "Having two opposite sides.", tip: "**dual** + **ity**." }
  ]
});

/* ---------------------------------------------------------------- 9 */
secs.push({
  id: "k-drama", group: G, icon: "🎬", title: "Plays and drama",
  notes: [
    { h: "Plays are written to be performed",
      p: ["A play is a script for actors, so always write about **the audience** (not “the reader”) and think about how it would look and sound on stage."] },
    { h: "Parts of a script",
      list: ["**Acts** and **scenes** – the big sections of a play.", "**Dialogue** – what characters say.",
             "**Stage directions** – instructions in italics for actors and directors: movements, tone of voice, lighting, sound, set.",
             "**Monologue** – a long speech by one character (others may be listening). **Soliloquy** – alone on stage."],
      tip: "Stage directions are the playwright’s own voice. Analyse them like a quotation." },
    { h: "Dramatic devices",
      list: ["**Dramatic irony** – the audience knows more than the characters.", "**Tension** – built through conflict, secrets, interruptions and pauses.",
             "**Entrances and exits** – timed for maximum effect (a doorbell or knock at a key moment).",
             "**Cliffhanger** – an act ends on a shocking moment.", "**Lighting and sound** – create mood and focus attention.",
             "**Symbolism** – objects that represent ideas (a ring for love, blood for guilt)."] },
    { h: "Character on stage",
      list: ["How a character **speaks**: long speeches (confident, controlling), interruptions (rude, powerful), short replies (nervous, guilty).",
             "How others **react** to them.", "How they **change** across the play."] }
  ],
  cards: [
    { q: "What are stage directions?", a: "Instructions in the script about movement, tone, lighting, sound and set." },
    { q: "Why write “the audience” and not “the reader” about a play?", a: "Plays are written to be performed and watched." },
    { q: "What is the difference between a monologue and a soliloquy?", a: "A monologue is a long speech (others may listen); a soliloquy is spoken alone on stage." },
    { q: "What is a cliffhanger?", a: "An ending (e.g. of an act) on a shocking or unresolved moment." },
    { q: "What might frequent interruptions show about a character?", a: "Power, rudeness or arrogance – they don’t let others speak." },
    { q: "What is symbolism?", a: "When an object or image represents a bigger idea." }
  ],
  quiz: [
    { q: "Instructions in italics telling actors how to move are…", options: ["stage directions", "dialogue", "a soliloquy", "an aside"], answer: 0, explain: "They are the playwright’s instructions." },
    { q: "An act ends just as a shocking secret is revealed. This is…", options: ["a cliffhanger", "a resolution", "a monologue", "a flashback"], answer: 0, explain: "It makes the audience desperate to see what happens next." },
    { type: "tf", q: "Stage directions can be analysed like quotations.", answer: true, explain: "They show the playwright’s intentions." },
    { q: "A character keeps interrupting others. What might this suggest?", options: ["They are powerful or arrogant", "They are shy", "They are asleep", "They are not on stage"], answer: 0, explain: "Interrupting shows they think their voice matters most." },
    { type: "match", q: "Match the device to its effect.", pairs: [["Dramatic irony", "tension – we know what they don’t"], ["Lighting", "creates mood and focus"], ["Entrance at a key moment", "surprise or interruption"], ["Symbolism", "an object stands for an idea"]], explain: "Think about how it works on stage." }
  ],
  sources: [],
  exam: [
    { q: "Explain two ways a playwright can create **tension** on stage.", marks: 4,
      points: ["Dramatic irony – the audience knows something a character doesn’t", "Effect: we dread the moment the truth comes out", "Interruptions / a sudden entrance (a knock, a doorbell) / cliffhanger act endings", "Effect: surprise; the audience is kept on edge"],
      model: "A playwright can use dramatic irony: when the audience knows something a character doesn’t, we dread the moment the truth comes out. They can also use sudden entrances or interruptions, such as a knock at the door at a key moment, which shocks the characters and keeps the audience on edge." }
  ],
  essays: [],
  words: [
    { w: "dialogue", syl: "di-a-logue", say: "die, uh, log", def: "Speech between characters.", tip: "Ends **-logue**." },
    { w: "rehearsal", syl: "re-hear-sal", say: "ree, hur, sul", def: "Practice before a performance.", tip: "It contains **hear**." },
    { w: "scene", syl: "scene", say: "seen", def: "A section of an act.", tip: "Silent **c**: s**c**ene." },
    { w: "tension", syl: "ten-sion", say: "ten, shun", def: "A feeling of nervous anticipation.", tip: "Ends **-sion**." }
  ]
});

/* ---------------------------------------------------------------- 10 */
secs.push({
  id: "k-context", group: G, icon: "🕰️", title: "Context: writers and their times",
  notes: [
    { h: "What is context?",
      p: ["**Context** is the background to a text: when and where it was written, the writer’s life, and what people believed at the time. It helps explain **why** a writer wrote what they did.",
          "Context should support your analysis, not replace it. One relevant sentence linked to a quotation is worth more than a paragraph of history."],
      tip: "Good: “Priestley, writing in 1945, wants his audience to see that Birling’s confidence was dangerously wrong.” Weak: a paragraph about the Titanic with no link to the play." },
    { h: "Periods of literature",
      list: ["**Elizabethan and Jacobean** (1558–1625): Shakespeare. Belief in God-given order, the monarch, the supernatural.",
             "**Romantic** (about 1790–1830): Wordsworth, Keats, Blake, Mary Shelley. Nature, emotion, imagination, the individual.",
             "**Victorian** (1837–1901): Dickens, Tennyson, Browning, Rossetti, Stevenson. Industry, empire, poverty, strict morals, religion and science.",
             "**Modern** (20th century): the world wars, rapid change, new forms like free verse.",
             "**Post-colonial**: writers from countries once ruled by European empires, telling their own stories – like Chinua Achebe."] },
    { h: "Context questions to ask",
      list: ["When was it written – and when is it **set**? (These can be different: *An Inspector Calls* was written in 1945 but set in 1912.)",
             "What was happening in society? (Class, gender roles, war, religion, empire.)", "How might the **original audience** have reacted?",
             "How might a **modern** reader react differently?"] }
  ],
  cards: [
    { q: "What is context?", a: "The background to a text – when, where and why it was written." },
    { q: "When was the Victorian era?", a: "1837–1901." },
    { q: "Name two Romantic poets.", a: "Wordsworth, Keats, Blake (also Shelley, Coleridge, Byron)." },
    { q: "What does “Jacobean” mean?", a: "From the reign of James I (1603–1625)." },
    { q: "What is post-colonial literature?", a: "Writing from countries once ruled by European empires." },
    { q: "How should context be used in an essay?", a: "Briefly, and linked to the text and to the writer’s purpose." },
    { q: "Why does the difference between when a text is written and when it is set matter?", a: "The writer may use hindsight – e.g. Priestley (1945) writing about 1912." }
  ],
  quiz: [
    { q: "Which period does Charles Dickens belong to?", options: ["Victorian", "Romantic", "Elizabethan", "Modern"], answer: 0, explain: "Dickens wrote between the 1830s and 1870." },
    { q: "Which is the best use of context?", options: ["A short point linked to a quotation and the writer’s purpose", "A long history of the period", "The writer’s date of birth on its own", "Ignoring the text"], answer: 0, explain: "Context must support analysis." },
    { type: "tf", q: "A text is always set at the time it was written.", answer: false, explain: "An Inspector Calls was written in 1945 but set in 1912." },
    { type: "match", q: "Match the writer to the period.", pairs: [["Shakespeare", "Elizabethan and Jacobean"], ["Keats", "Romantic"], ["Tennyson", "Victorian"], ["Wilfred Owen", "Modern"]], explain: "Knowing the period helps you understand attitudes in the text." },
    { q: "Romantic writers were especially interested in…", options: ["nature, emotion and imagination", "computers", "space travel", "the Second World War"], answer: 0, explain: "Think of Wordsworth’s daffodils." }
  ],
  sources: [],
  exam: [
    { q: "Why might a modern audience react differently to a text from the past? Give an example.", marks: 3,
      points: ["Values have changed (e.g. about gender, class, race)", "Original audiences may have accepted attitudes we now find shocking – or vice versa", "A relevant example, e.g. attitudes to women in Macbeth, or to class in An Inspector Calls"],
      model: "Values change over time, so attitudes that seemed normal to the original audience may shock us today. For example, a Jacobean audience believed in witches and would have found the Witches in Macbeth genuinely terrifying, whereas a modern audience may see them more as a symbol of temptation." }
  ],
  essays: [],
  words: [
    { w: "context", syl: "con-text", say: "con, text", def: "The background to a text.", tip: "**con** + **text**." },
    { w: "Victorian", syl: "Vic-tor-i-an", say: "vick, tor, ee, un", def: "From Queen Victoria’s reign (1837–1901).", tip: "**Victor** + **ian**." },
    { w: "society", syl: "so-ci-e-ty", say: "suh, sigh, uh, tee", def: "People living together and their way of life.", tip: "**soci** + **ety**." },
    { w: "Romantic", syl: "Ro-man-tic", say: "roh, man, tick", def: "A movement (about 1790–1830) valuing nature and feeling.", tip: "Capital **R** for the movement." }
  ]
});

})(window.SUBJECT.parts[0].sections);
