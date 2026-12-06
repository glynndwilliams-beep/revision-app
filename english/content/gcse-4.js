/* English Literature – GCSE (Edexcel IGCSE 4ET1), part 4: Macbeth (William Shakespeare, about 1606). Paper 2, Section B.
   Open book (clean copy), marked on AO1, AO2 and AO4 (context). Out of copyright: extracts are printed in full.
   Scene numbers follow most school editions; the last scene is 5.8 in some editions and 5.9 in others. */
(function (secs) {
const G = "Macbeth";

/* ---------------------------------------------------------------- plot */
secs.push({
  id: "g-mac-plot", group: G, icon: "🗡️", title: "Macbeth: plot and structure",
  notes: [
    { h: "The play",
      list: ["A **tragedy** by **William Shakespeare**, written about **1606**, early in the reign of **James I**.",
             "Set in **Scotland** in the 11th century. A brave soldier, **Macbeth**, is told by three **Witches** that he will be king. Driven by **ambition** and urged on by his wife, he murders King **Duncan** – and then has to keep killing to stay in power.",
             "It is Shakespeare’s **shortest** tragedy: fast, dark and violent."],
      tip: "Paper 2, Section B: **open book**, 30 marks, 45 minutes, marked on **AO1, AO2 and AO4** – so context matters here." },
    { h: "Act 1: temptation",
      list: ["1.1 – the Witches meet in thunder: “Fair is foul, and foul is fair”.",
             "1.2 – a wounded Captain reports Macbeth’s bravery in battle. Duncan gives him the title of the traitor **Thane of Cawdor**.",
             "1.3 – the Witches hail Macbeth as Thane of Glamis, Thane of Cawdor, and “king hereafter”, and tell **Banquo** his descendants will be kings. Moments later Macbeth learns he is Thane of Cawdor.",
             "1.4 – Duncan names his son **Malcolm** heir. Macbeth: “Stars, hide your fires”.",
             "1.5 – **Lady Macbeth** reads Macbeth’s letter and calls on spirits to “unsex me here”.",
             "1.7 – Macbeth decides not to kill Duncan – “We will proceed no further in this business” – but his wife questions his manhood and persuades him."] },
    { h: "Act 2: murder",
      list: ["2.1 – Macbeth sees a **dagger** floating before him.",
             "2.2 – he murders Duncan offstage. He comes back with the daggers, in shock. Lady Macbeth takes them back and smears the grooms with blood.",
             "2.3 – the **Porter**’s comic scene. **Macduff** discovers the body. Macbeth kills the grooms. Duncan’s sons flee: Malcolm to England, Donalbain to Ireland.",
             "2.4 – unnatural events: darkness in the day, Duncan’s horses eat each other. Macbeth is to be crowned."] },
    { h: "Act 3: tyranny",
      list: ["3.1 – Banquo suspects Macbeth. Macbeth hires **murderers** to kill Banquo and his son **Fleance**.",
             "3.2 – Macbeth keeps his wife out of his plans: “Be innocent of the knowledge, dearest chuck”.",
             "3.3 – Banquo is killed; **Fleance escapes**.",
             "3.4 – the banquet: **Banquo’s ghost** sits in Macbeth’s place. Macbeth’s terror is seen by his lords.",
             "3.6 – Lennox and another lord suspect Macbeth; Macduff has gone to England to raise an army."] },
    { h: "Act 4: the apparitions",
      list: ["4.1 – the Witches show **apparitions**: an armed head (“beware Macduff”), a bloody child (“none of woman born / Shall harm Macbeth”), a crowned child with a tree (he won’t be defeated until **Birnam Wood** comes to **Dunsinane**), and a line of eight kings descended from Banquo.",
             "4.2 – Macbeth’s murderers kill **Lady Macduff and her children**.",
             "4.3 – in England, Malcolm tests Macduff’s loyalty. Ross brings the news of his family: “All my pretty ones?”"] },
    { h: "Act 5: downfall",
      list: ["5.1 – Lady Macbeth **sleepwalks**, trying to wash imaginary blood from her hands: “Out, damned spot!”",
             "5.3 – Macbeth, isolated and weary: “I have lived long enough.”",
             "5.4 – Malcolm’s soldiers cut branches from **Birnam Wood** to hide their numbers.",
             "5.5 – the Queen is dead: “Tomorrow, and tomorrow, and tomorrow”. Birnam Wood is moving.",
             "Final scene – Macduff reveals he was “from his mother’s womb / Untimely ripped” (born by caesarean). Macbeth fights on and is killed. Macduff brings his head. **Malcolm** is crowned, calling them “this dead butcher and his fiend-like queen”."] }
  ],
  timeline: [
    { d: "1.1", e: "The Witches meet in a storm" },
    { d: "1.3", e: "The Witches’ prophecies to Macbeth and Banquo" },
    { d: "1.4", e: "Duncan names Malcolm as his heir" },
    { d: "1.5", e: "Lady Macbeth reads the letter and calls on evil spirits" },
    { d: "1.7", e: "Macbeth decides not to kill Duncan – his wife persuades him" },
    { d: "2.1", e: "Macbeth sees a dagger before him" },
    { d: "2.2", e: "Duncan is murdered" },
    { d: "2.3", e: "Macduff discovers the body; Malcolm and Donalbain flee" },
    { d: "3.3", e: "Banquo is murdered; Fleance escapes" },
    { d: "3.4", e: "Banquo’s ghost appears at the banquet" },
    { d: "4.1", e: "The apparitions: beware Macduff, none of woman born, Birnam Wood" },
    { d: "4.2", e: "Lady Macduff and her children are murdered" },
    { d: "5.1", e: "Lady Macbeth sleepwalks" },
    { d: "5.5", e: "Lady Macbeth dies; “Tomorrow, and tomorrow, and tomorrow”" },
    { d: "Final scene", e: "Macduff kills Macbeth; Malcolm becomes king" }
  ],
  quotes: [
    { t: "Fair is foul, and foul is fair", who: "The Witches", where: "1.1", note: "Things are not what they seem – appearance vs reality runs through the play.", gap: "foul" },
    { t: "All hail, Macbeth, that shalt be king hereafter!", who: "The Witches", where: "1.3", note: "The prophecy that sparks his ambition.", gap: "king" },
    { t: "none of woman born / Shall harm Macbeth", who: "Second Apparition", where: "4.1", note: "A trick: Macduff was born by caesarean.", gap: "woman" },
    { t: "this dead butcher and his fiend-like queen", who: "Malcolm", where: "final scene", note: "How the Macbeths are remembered – reduced to monsters.", gap: "butcher" }
  ],
  cards: [
    { q: "When was Macbeth written?", a: "About 1606, early in the reign of James I." },
    { q: "What do the Witches predict for Macbeth?", a: "Thane of Glamis, Thane of Cawdor, and king hereafter." },
    { q: "What do the Witches predict for Banquo?", a: "His descendants will be kings, though he won’t be." },
    { q: "Who discovers Duncan’s body?", a: "Macduff." },
    { q: "Where do Malcolm and Donalbain flee?", a: "Malcolm to England, Donalbain to Ireland." },
    { q: "Who escapes when Banquo is murdered?", a: "His son Fleance." },
    { q: "What appears at the banquet?", a: "Banquo’s ghost." },
    { q: "What are the three apparitions’ warnings?", a: "Beware Macduff; none of woman born shall harm Macbeth; he won’t be defeated until Birnam Wood comes to Dunsinane." },
    { q: "How does Birnam Wood “move”?", a: "Malcolm’s soldiers carry branches from it to hide their numbers." },
    { q: "Who kills Macbeth?", a: "Macduff." },
    { q: "Who becomes king at the end?", a: "Malcolm, Duncan’s son." }
  ],
  quiz: [
    { q: "Which title does Duncan give Macbeth after the battle?", options: ["Thane of Cawdor", "Thane of Fife", "Prince of Cumberland", "King of Scotland"], answer: 0, explain: "The previous Thane of Cawdor was a traitor." },
    { q: "Who is named Prince of Cumberland (heir to the throne)?", options: ["Malcolm", "Macbeth", "Banquo", "Donalbain"], answer: 0, explain: "An obstacle to Macbeth’s ambition." },
    { q: "Why can “none of woman born” harm Macbeth – yet Macduff kills him?", options: ["Macduff was born by caesarean – “untimely ripped”", "Macduff is a ghost", "Macbeth kills himself", "The Witches lied completely"], answer: 0, explain: "The Witches’ words are true but misleading – equivocation." },
    { type: "tf", q: "Duncan is murdered on stage in full view of the audience.", answer: false, explain: "It happens offstage – we imagine it, which can be more frightening." },
    { q: "Which family does Macbeth have slaughtered in Act 4?", options: ["Macduff’s", "Banquo’s", "Duncan’s", "Malcolm’s"], answer: 0, explain: "The murder of innocent children shows how far he has fallen." },
    { type: "match", q: "Match the scene to the event.", pairs: [["2.1", "the dagger"], ["3.4", "Banquo’s ghost"], ["4.1", "the apparitions"], ["5.1", "sleepwalking"]], explain: "Know where the key scenes are – it’s open book, but time is short." },
    { q: "Who calls the Macbeths “this dead butcher and his fiend-like queen”?", options: ["Malcolm", "Macduff", "Banquo", "Ross"], answer: 0, explain: "In the final scene, as the new king." }
  ],
  exam: [
    { q: "Explain how Shakespeare uses the **Witches’ prophecies** to drive the plot.", marks: 6,
      points: ["1.3: the prophecies spark Macbeth’s ambition (“king hereafter”)", "Cawdor comes true at once, so Macbeth believes the rest", "Banquo’s prophecy makes Macbeth fear him → Banquo’s murder", "4.1: the apparitions give false confidence (“none of woman born”, Birnam Wood)", "“beware Macduff” → the murder of Macduff’s family", "The prophecies come true in unexpected ways – leading to his downfall"],
      model: "The Witches’ prophecies set the plot in motion: when Macbeth is immediately made Thane of Cawdor, he believes he will be king, and his ambition is sparked. Banquo’s prophecy later makes Macbeth fear him and leads to his murder. In Act 4 the apparitions give Macbeth false confidence (“none of woman born / Shall harm Macbeth”), while “beware Macduff” leads him to kill Macduff’s family. The prophecies come true in ways he doesn’t expect, bringing about his downfall." }
  ],
  essays: [],
  words: [
    { w: "Macbeth", syl: "Mac-beth", say: "mack, beth", def: "The play’s tragic hero.", tip: "**Mac** + **beth**." },
    { w: "prophecy", syl: "proph-e-cy", say: "prof, uh, see", def: "A prediction of the future. (The verb is prophesy.)", tip: "**ph** says “f”; noun ends **-cy**." },
    { w: "thane", syl: "thane", say: "thayn", def: "A Scottish lord.", tip: "**th** + **ane**." },
    { w: "apparition", syl: "ap-pa-ri-tion", say: "ap, uh, rish, un", def: "A ghostly vision.", tip: "Double **pp**: a**pp**arition." },
    { w: "tyrant", syl: "ty-rant", say: "tie, runt", def: "A cruel, unjust ruler.", tip: "**y** says “eye”." }
  ]
});

/* ---------------------------------------------------------------- Macbeth */
secs.push({
  id: "g-mac-macbeth", group: G, icon: "👑", title: "Macbeth: the character",
  notes: [
    { h: "A brave hero",
      list: ["At first Macbeth is a **loyal, brave warrior**: “brave Macbeth—well he deserves that name”. He kills a traitor by slicing him open “from the nave to th’ chops”.",
             "But his violence is already striking – he is a man of blood from the start."] },
    { h: "Ambition and doubt",
      list: ["The Witches’ words awaken a secret wish: when he hears he could be king, he imagines murder and is horrified at himself.",
             "Aside: “Stars, hide your fires; / Let not light see my black and deep desires.” He knows his ambition is evil and wants it hidden.",
             "In 1.7 he lists reasons not to kill Duncan (he is his kinsman, his king and his guest; Duncan is a good king) and admits he has “no spur” except “**Vaulting ambition**, which o’erleaps itself / And falls on th’ other.”",
             "He is persuaded by his wife’s attack on his manhood."] },
    { h: "Guilt and fear",
      list: ["Before the murder he hallucinates a **dagger** – “a dagger of the mind”.",
             "After it he is horrified: “Will all great Neptune’s ocean wash this blood / Clean from my hand?” He believes he has murdered sleep.",
             "As king, he is tormented: “O, full of scorpions is my mind, dear wife!”",
             "He sees **Banquo’s ghost** at the banquet."] },
    { h: "Tyrant",
      list: ["He becomes more ruthless and acts alone: he plans Banquo’s murder without his wife.",
             "“I am in blood / Stepped in so far that, should I wade no more, / Returning were as tedious as go o’er.” – it is as easy to keep killing as to go back.",
             "He has Macduff’s innocent family murdered with no hesitation: “The very firstlings of my heart shall be / The firstlings of my hand.” Thought and action are now the same.",
             "Others call him “tyrant”, “butcher”, “devil”."] },
    { h: "Despair and death",
      list: ["He is isolated and numb: “I have lived long enough”; when his wife dies he sees life as meaningless: “a tale / Told by an idiot, full of sound and fury, / Signifying nothing.”",
             "Yet he dies fighting: “Lay on, Macduff”. Some of the courage of the opening returns – the tragic hero’s last flicker of greatness."] },
    { h: "A tragic hero",
      list: ["A **tragic hero** is a person of high status with a **fatal flaw** (hamartia) who falls and dies. Macbeth’s flaw is **ambition**.",
             "The audience feels both horror and **pity**: he knows what he is doing is wrong, and his conscience tortures him.",
             "Is he to blame, or are the Witches and Lady Macbeth? Shakespeare leaves room for both – but Macbeth makes the choices."] }
  ],
  people: [
    { name: "Macbeth", icon: "👑", role: "Thane of Glamis, then Cawdor, then King of Scotland.", why: "A brave soldier destroyed by ambition; a tragic hero who becomes a tyrant." },
    { name: "Banquo", icon: "🛡️", role: "Macbeth’s fellow general; told his descendants will be kings.", why: "A foil to Macbeth: he hears the same prophecies but does not act on them. His ghost haunts Macbeth." },
    { name: "Duncan", icon: "🤴", role: "The good, trusting King of Scotland.", why: "His murder is regicide – a crime against God and nature." },
    { name: "Macduff", icon: "⚔️", role: "Thane of Fife; discovers Duncan’s body and joins Malcolm.", why: "Macbeth murders his family; Macduff, “untimely ripped”, kills Macbeth." },
    { name: "Malcolm", icon: "🌅", role: "Duncan’s elder son and heir.", why: "Restores order as the rightful king at the end." },
    { name: "Fleance", icon: "🏃", role: "Banquo’s son.", why: "His escape means the prophecy about Banquo’s heirs can still come true." }
  ],
  quotes: [
    { t: "brave Macbeth—well he deserves that name", who: "The Captain", where: "1.2", note: "His heroic reputation at the start.", gap: "brave" },
    { t: "Stars, hide your fires; / Let not light see my black and deep desires.", who: "Macbeth", where: "1.4 (aside)", note: "He knows his ambition is evil and wants it hidden – light and dark imagery.", gap: "desires" },
    { t: "Vaulting ambition, which o’erleaps itself", who: "Macbeth", where: "1.7", note: "Like a rider jumping too high and falling – he predicts his own downfall.", gap: "Vaulting" },
    { t: "Is this a dagger which I see before me", who: "Macbeth", where: "2.1", note: "A hallucination – his mind is already corrupted.", gap: "dagger" },
    { t: "Will all great Neptune’s ocean wash this blood / Clean from my hand?", who: "Macbeth", where: "2.2", note: "Hyperbole – guilt that can never be washed away.", gap: "ocean" },
    { t: "O, full of scorpions is my mind, dear wife!", who: "Macbeth", where: "3.2", note: "Mental torment – his thoughts sting and poison him.", gap: "scorpions" },
    { t: "I am in blood / Stepped in so far", who: "Macbeth", where: "3.4", note: "A river of blood – turning back is as hard as going on.", gap: "blood" },
    { t: "Life’s but a walking shadow", who: "Macbeth", where: "5.5", note: "Despair: life is empty and meaningless.", gap: "shadow" },
    { t: "Lay on, Macduff", who: "Macbeth", where: "final scene", note: "He dies fighting – a final flash of courage.", gap: "Macduff" }
  ],
  cards: [
    { q: "How is Macbeth described at the start?", a: "“brave Macbeth” – a loyal, heroic warrior." },
    { q: "What is Macbeth’s fatal flaw?", a: "Ambition." },
    { q: "What does Macbeth admit is his only “spur” to kill Duncan?", a: "“Vaulting ambition, which o’erleaps itself”." },
    { q: "What does Macbeth see before killing Duncan?", a: "A dagger – “a dagger of the mind”." },
    { q: "What does “full of scorpions is my mind” show?", a: "Macbeth’s guilt and paranoia torment him as king." },
    { q: "Why does Macbeth have Banquo killed?", a: "He fears him, and the prophecy that Banquo’s descendants will be kings." },
    { q: "How does Macbeth react to his wife’s death?", a: "With numb despair: “Tomorrow, and tomorrow, and tomorrow… Signifying nothing.”" },
    { q: "What is a foil?", a: "A character who contrasts with another to highlight their qualities (Banquo is Macbeth’s foil)." },
    { q: "How does Macbeth die?", a: "Fighting Macduff – “Lay on, Macduff”." }
  ],
  quiz: [
    { q: "Which word best describes Macbeth in Act 1 Scene 2?", options: ["Heroic", "Cowardly", "Tyrannical", "Mad"], answer: 0, explain: "“brave Macbeth—well he deserves that name”." },
    { q: "Why is Banquo a foil to Macbeth?", options: ["He hears prophecies too but doesn’t act on them", "He kills Duncan", "He is Macbeth’s brother", "He is a witch"], answer: 0, explain: "His restraint highlights Macbeth’s ambition." },
    { q: "“I am in blood / Stepped in so far…” suggests that…", options: ["going back is as hard as going on, so he keeps killing", "he has fallen in a river", "he regrets everything and will stop", "he is wounded"], answer: 0, explain: "Blood is a river he is wading through." },
    { type: "tf", q: "By Act 4 Macbeth no longer hesitates before killing.", answer: true, explain: "“The firstlings of my heart shall be / The firstlings of my hand.”" },
    { q: "Who does Macbeth plan to kill without telling his wife?", options: ["Banquo", "Duncan", "The grooms", "Malcolm"], answer: 0, explain: "“Be innocent of the knowledge, dearest chuck” – he now acts alone." },
    { type: "match", q: "Match the quotation to Macbeth’s state of mind.", pairs: [["“Stars, hide your fires”", "secret ambition"], ["“full of scorpions is my mind”", "torment and paranoia"], ["“Life’s but a walking shadow”", "despair"], ["“Lay on, Macduff”", "defiance"]], explain: "Track his journey." }
  ],
  sources: [
    { title: "Act 2 Scene 1: the dagger", origin: "Macbeth is alone, waiting for the signal to go and kill Duncan.", poem: true,
      text: "MACBETH  Is this a dagger which I see before me,\nThe handle toward my hand? Come, let me clutch thee.\nI have thee not, and yet I see thee still.\nArt thou not, fatal vision, sensible\nTo feeling as to sight? or art thou but\nA dagger of the mind, a false creation,\nProceeding from the heat-oppressed brain?",
      note: "sensible to feeling – able to be touched. heat-oppressed – feverish.",
      questions: [
        { q: "Why does Shakespeare use a soliloquy here?", options: ["The audience hears Macbeth’s private, disturbed thoughts", "To speed up the action", "So Duncan can hear", "Because Macbeth is talking to the Witches"], answer: 0, explain: "We see inside his mind just before the murder." },
        { q: "What is the effect of all the questions?", options: ["They show his confusion and fear – he can’t trust his senses", "They show he is calm", "They are meant to be answered by Banquo", "They show he is joking"], answer: 0, explain: "His mind is unsettled." },
        { q: "“A dagger of the mind” suggests…", options: ["his guilty imagination – the murder is already in his head", "a real magic dagger", "a dagger made by the Witches", "he has forgotten his weapon"], answer: 0, explain: "His ambition and guilt are making him hallucinate." }],
      ask: { q: "How does Shakespeare present Macbeth’s state of mind in this extract?", model: "Shakespeare presents Macbeth as disturbed and torn just before the murder. The soliloquy lets the audience into his mind, and the opening question, “Is this a dagger which I see before me…?”, shows that he can’t trust his own senses. The handle turned “toward my hand” suggests the dagger is inviting him to murder, as if fate or evil is leading him on. He realises it may be “A dagger of the mind, a false creation, / Proceeding from the heat-oppressed brain”, which shows his ambition and guilt have made him feverish. For a Jacobean audience who believed in the supernatural, the vision could also be a sign of evil forces at work." } },
    { title: "Act 5 Scene 5: Tomorrow, and tomorrow", origin: "Macbeth, besieged in Dunsinane, has just been told that Lady Macbeth is dead.", poem: true,
      text: "MACBETH  She should have died hereafter;\nThere would have been a time for such a word.\nTomorrow, and tomorrow, and tomorrow,\nCreeps in this petty pace from day to day,\nTo the last syllable of recorded time;\nAnd all our yesterdays have lighted fools\nThe way to dusty death. Out, out, brief candle!\nLife’s but a walking shadow, a poor player\nThat struts and frets his hour upon the stage\nAnd then is heard no more. It is a tale\nTold by an idiot, full of sound and fury,\nSignifying nothing.",
      questions: [
        { q: "What is the effect of repeating “tomorrow”?", options: ["Time seems endless, slow and meaningless", "He is excited about the future", "He is counting the days to battle", "It is a joke"], answer: 0, explain: "“Creeps in this petty pace” – life drags on pointlessly." },
        { q: "“Out, out, brief candle!” – what does the candle represent?", options: ["Life, which is short and easily put out", "Lady Macbeth’s bedroom", "Hope", "The Witches"], answer: 0, explain: "A metaphor for fragile, short life." },
        { q: "Why is “Signifying nothing” such a powerful ending?", options: ["It is a short, broken line – life ends in emptiness", "It rhymes", "It introduces a new character", "It is a question"], answer: 0, explain: "The incomplete line enacts the emptiness he describes." }],
      ask: { q: "How does Shakespeare present Macbeth’s despair in this speech?", model: "Shakespeare presents Macbeth as numb and hopeless. His first reaction to his wife’s death – “She should have died hereafter” – is strangely flat, showing how emotionally empty he has become. The repetition of “Tomorrow, and tomorrow, and tomorrow” and the verb “Creeps” make time seem endless and pointless. A series of metaphors reduces life to nothing: a “brief candle” easily blown out, a “walking shadow”, a “poor player” who “struts and frets” on stage and is forgotten. Finally, life is “a tale / Told by an idiot, full of sound and fury, / Signifying nothing” – and the short final line enacts that emptiness. The man who killed for the crown has found that it means nothing; a Jacobean audience would see this as the punishment for his crimes." } }
  ],
  exam: [
    { q: "**Explore how Macbeth changes during the play.** You must relate your answer to the context in which the play was written. (Open book.)", marks: 30, check: true,
      points: ["Start: brave and loyal – “brave Macbeth”", "Ambition awakened – “black and deep desires”; doubts in 1.7 (“Vaulting ambition”)", "Guilt after Duncan’s murder – “Neptune’s ocean”, sleep", "Tyrant: Banquo’s murder without his wife; Macduff’s family; “I am in blood”", "Despair: “Tomorrow…”, “Signifying nothing”", "Courage returns at the end – “Lay on, Macduff”", "Methods: soliloquies, asides, imagery of blood/darkness/sleep", "Context: regicide and the Divine Right of Kings; James I; belief in witchcraft", "A clear argument about how and why he changes"],
      model: "A strong answer traces Macbeth from “brave Macbeth” to the “dead butcher”, analysing the soliloquies and imagery at each stage (ambition, guilt, tyranny, despair). It weaves in context: killing a king was a crime against God under the Divine Right of Kings, and James I, who believed in witchcraft and had survived the Gunpowder Plot, would have seen Macbeth’s fall as a just punishment." }
  ],
  essays: [
    { q: "How does Shakespeare present Macbeth as a tragic hero?", badge: "Paper 2 · Section B",
      paras: [
        { label: "Paragraph 1: greatness",
          point: ["Shakespeare first presents Macbeth as a brave, admired hero, so his fall is more tragic.", "Macbeth is a soldier in Scotland.", "Macbeth is married to Lady Macbeth."],
          evidence: ["The Captain calls him “brave Macbeth—well he deserves that name”.", "The play is set in the 11th century.", "Macbeth has a castle at Inverness."],
          explain: ["Others praise him before we even meet him, so the audience sees his high status – a tragic hero must fall from a height.", "This shows he is Scottish.", "So he has a wife."] },
        { label: "Paragraph 2: the fatal flaw",
          point: ["His fatal flaw is ambition, which he recognises but cannot resist.", "Macbeth likes being king.", "Macbeth meets the Witches."],
          evidence: ["“I have no spur … but only / Vaulting ambition, which o’erleaps itself / And falls on th’ other.”", "The Witches meet in thunder.", "Duncan visits the castle."],
          explain: ["The image of a rider leaping too high and falling shows he knows his ambition will destroy him – which makes his choice both terrible and pitiable.", "This shows he is ambitious.", "So the Witches are evil."] },
        { label: "Paragraph 3: the fall",
          point: ["His fall is complete: he becomes a tyrant and finds life meaningless, yet keeps a trace of his former courage.", "Macbeth dies at the end.", "Lady Macbeth dies in Act 5."],
          evidence: ["Life is “a tale / Told by an idiot … Signifying nothing”, but he still fights: “Lay on, Macduff”.", "Malcolm becomes king.", "Birnam Wood moves."],
          explain: ["His despair is the punishment for regicide that a Jacobean audience would expect, but his last defiance reminds us of the hero he was, creating pity as well as horror.", "This shows Macbeth is sad.", "So the play is finished."] }],
      conclusion: "Macbeth is a tragic hero: a brave man of high status, destroyed by ambition he recognises but cannot resist. Shakespeare makes the audience feel horror at his crimes and pity for his ruin.",
      model: "Shakespeare first presents Macbeth as a hero. Before he appears, the Captain calls him “brave Macbeth—well he deserves that name”, establishing his high status and reputation, so the audience sees the height from which he will fall.\nHis fatal flaw is ambition, and the tragedy is that he understands it. In his 1.7 soliloquy he admits he has “no spur” except “Vaulting ambition, which o’erleaps itself / And falls on th’ other”. The image of a rider leaping too high and crashing down shows he can foresee his own destruction, which makes his decision both terrible and pitiable.\nBy the end his fall is complete. He becomes a tyrant, and after his wife’s death he sees life as “a tale / Told by an idiot … Signifying nothing”. To a Jacobean audience, who believed in the Divine Right of Kings, this emptiness is the fitting punishment for regicide. Yet he still fights – “Lay on, Macduff” – and this flash of his old courage reminds us of the hero he was, so we feel pity as well as horror." }
  ],
  words: [
    { w: "ambition", syl: "am-bi-tion", say: "am, bish, un", def: "A strong desire to succeed or gain power.", tip: "Ends **-tion**." },
    { w: "ambitious", syl: "am-bi-tious", say: "am, bish, us", def: "Full of ambition.", tip: "**ambi** + **tious**." },
    { w: "guilt", syl: "guilt", say: "gilt", def: "The feeling of having done wrong.", tip: "Silent **u**: g**u**ilt." },
    { w: "hallucination", syl: "hal-lu-ci-na-tion", say: "huh, loo, sih, nay, shun", def: "Seeing something that isn’t there.", tip: "Double **ll**." },
    { w: "regicide", syl: "reg-i-cide", say: "rej, ih, side", def: "Killing a king.", tip: "**regi** (king) + **cide** (kill)." }
  ]
});

/* ---------------------------------------------------------------- Lady Macbeth */
secs.push({
  id: "g-mac-lady", group: G, icon: "🩸", title: "Macbeth: Lady Macbeth and gender",
  notes: [
    { h: "Powerful and ruthless",
      list: ["When she reads Macbeth’s letter, she immediately decides Duncan must die. She fears her husband is “too full o’ th’ milk of human kindness”.",
             "She calls on evil spirits: “Come, you spirits / That tend on mortal thoughts, unsex me here” – she wants to lose her “feminine” gentleness and be filled with “direst cruelty”.",
             "She advises deception: “Look like th’ innocent flower, / But be the serpent under ’t.”",
             "She **manipulates** Macbeth by questioning his manhood: “When you durst do it, then you were a man”. She claims she would have “dashed the brains out” of her own baby rather than break a promise like his."] },
    { h: "In control – at first",
      list: ["After the murder she is practical while he panics: “Infirm of purpose! / Give me the daggers.” “A little water clears us of this deed.”",
             "But there are cracks: she couldn’t kill Duncan herself because “Had he not resembled / My father as he slept, I had done ’t.”",
             "She faints (or pretends to) when the murder is discovered."] },
    { h: "Isolated and losing power",
      list: ["As king, Macbeth stops including her: “Be innocent of the knowledge, dearest chuck”.",
             "She realises their success is empty: “Naught’s had, all’s spent, / Where our desire is got without content.”",
             "At the banquet she tries to cover for him, but she can no longer control him."] },
    { h: "Guilt and death",
      list: ["In 5.1 she **sleepwalks**, carrying a candle (she “has light by her continually” – she is now afraid of the dark she once called on).",
             "She tries to wash imaginary blood off her hands: “Out, damned spot!” – compare “A little water clears us of this deed.”",
             "She speaks in **prose**, not verse – her mind has broken. “What’s done cannot be undone.”",
             "She dies offstage; Malcolm says she took her own life. He calls her a “fiend-like queen”."] },
    { h: "Gender in Macbeth",
      list: ["In Jacobean England women were expected to be gentle, obedient wives and mothers. Lady Macbeth rejects this role, and a Jacobean audience would have found her shocking and unnatural – perhaps even like a witch.",
             "Manhood is linked to violence: Lady Macbeth tells Macbeth that being a man means killing; Macbeth tells the murderers they are men only if they kill Banquo.",
             "But **Macduff** shows a different masculinity: when told his family is dead, he says he must “feel it as a man” – grief is manly too.",
             "**Lady Macduff** is a contrast: a loving, protective mother, and an innocent victim.",
             "The **Witches** are women with beards – they blur gender and challenge order."] }
  ],
  people: [
    { name: "Lady Macbeth", icon: "🩸", role: "Macbeth’s wife: ambitious, ruthless and manipulative.", why: "She drives the murder of Duncan, but is destroyed by guilt and dies." },
    { name: "Lady Macduff", icon: "🕊️", role: "Macduff’s wife, murdered with her children.", why: "A loving mother – a contrast to Lady Macbeth and a symbol of innocence destroyed." },
    { name: "The Doctor and the Gentlewoman", icon: "🕯️", role: "They watch Lady Macbeth sleepwalk.", why: "Witnesses to her guilt: “More needs she the divine than the physician.”" }
  ],
  quotes: [
    { t: "too full o’ th’ milk of human kindness", who: "Lady Macbeth", where: "1.5, about Macbeth", note: "She thinks kindness is weakness; milk links to motherhood.", gap: "milk" },
    { t: "unsex me here", who: "Lady Macbeth", where: "1.5", note: "She wants to lose her womanly gentleness to commit murder.", gap: "unsex" },
    { t: "Look like th’ innocent flower, / But be the serpent under ’t.", who: "Lady Macbeth", where: "1.5", note: "Appearance vs reality; the serpent recalls Satan in the Garden of Eden.", gap: "serpent" },
    { t: "When you durst do it, then you were a man", who: "Lady Macbeth", where: "1.7", note: "Manipulates him by questioning his manhood.", gap: "man" },
    { t: "A little water clears us of this deed.", who: "Lady Macbeth", where: "2.2", note: "Practical and dismissive – ironic against her later sleepwalking.", gap: "water" },
    { t: "Naught’s had, all’s spent", who: "Lady Macbeth", where: "3.2", note: "Their success has brought no happiness.", gap: "spent" },
    { t: "Out, damned spot! Out, I say!", who: "Lady Macbeth", where: "5.1", note: "Guilt she cannot wash away.", gap: "spot" },
    { t: "All the perfumes of Arabia will not sweeten this little hand.", who: "Lady Macbeth", where: "5.1", note: "Her guilt has become unbearable; “little hand” shows her vulnerability.", gap: "Arabia" },
    { t: "But I must also feel it as a man", who: "Macduff", where: "4.3", note: "A different, more humane masculinity.", gap: "feel" }
  ],
  cards: [
    { q: "What does Lady Macbeth ask the spirits to do?", a: "“unsex me here” – take away her womanly gentleness and fill her with cruelty." },
    { q: "What does Lady Macbeth fear about her husband?", a: "That he is “too full o’ th’ milk of human kindness”." },
    { q: "How does she persuade Macbeth to kill Duncan?", a: "By questioning his manhood and courage." },
    { q: "Why couldn’t Lady Macbeth kill Duncan herself?", a: "He “resembled / My father as he slept”." },
    { q: "What does she say after the murder about the blood?", a: "“A little water clears us of this deed.”" },
    { q: "What does she do in Act 5 Scene 1?", a: "Sleepwalks, trying to wash imaginary blood from her hands." },
    { q: "Why does she speak in prose in 5.1?", a: "Her mind has broken down – she has lost control." },
    { q: "Who is a contrast to Lady Macbeth?", a: "Lady Macduff – a loving, protective mother." },
    { q: "How does Macduff show a different kind of manhood?", a: "He says he must “feel it as a man” – grief and feeling are manly too." }
  ],
  quiz: [
    { q: "“Look like th’ innocent flower, / But be the serpent under ’t” is about…", options: ["appearance vs reality – hiding evil intentions", "gardening", "snakes in Scotland", "Lady Macduff"], answer: 0, explain: "Deception is central to the play." },
    { q: "Which line shows how Lady Macbeth changes?", options: ["“Out, damned spot!” vs “A little water clears us of this deed”", "“Fair is foul”", "“Lay on, Macduff”", "“Stars, hide your fires”"], answer: 0, explain: "From dismissing guilt to being consumed by it." },
    { type: "tf", q: "A Jacobean audience would have found Lady Macbeth’s behaviour normal for a woman.", answer: false, explain: "Women were expected to be gentle and obedient – she would seem unnatural." },
    { q: "Why does Lady Macbeth carry a light when sleepwalking?", options: ["She now fears the darkness she once called on", "She can’t see", "The castle is on fire", "To find Macbeth"], answer: 0, explain: "Darkness = evil and guilt." },
    { q: "How does Macbeth treat his wife in Act 3?", options: ["He shuts her out of his plans", "He asks her advice on everything", "He sends her away to England", "He blames her for everything"], answer: 0, explain: "“Be innocent of the knowledge, dearest chuck” – their partnership breaks down." },
    { type: "match", q: "Match the quotation to the moment.", pairs: [["“unsex me here”", "reading the letter"], ["“Infirm of purpose!”", "just after the murder"], ["“Naught’s had, all’s spent”", "as queen, unhappy"], ["“Out, damned spot!”", "sleepwalking"]], explain: "Her journey in four quotations." }
  ],
  sources: [
    { title: "Act 1 Scene 5: “unsex me here”", origin: "Lady Macbeth has read Macbeth’s letter and has just heard that King Duncan will stay at their castle tonight.", poem: true,
      text: "LADY MACBETH  The raven himself is hoarse\nThat croaks the fatal entrance of Duncan\nUnder my battlements. Come, you spirits\nThat tend on mortal thoughts, unsex me here,\nAnd fill me from the crown to the toe top-full\nOf direst cruelty! Make thick my blood;\nStop up th’ access and passage to remorse,\nThat no compunctious visitings of nature\nShake my fell purpose, nor keep peace between\nThe effect and it! Come to my woman’s breasts,\nAnd take my milk for gall, you murd’ring ministers,\nWherever in your sightless substances\nYou wait on nature’s mischief! Come, thick night,\nAnd pall thee in the dunnest smoke of hell,\nThat my keen knife see not the wound it makes,\nNor heaven peep through the blanket of the dark,\nTo cry “Hold, hold!”",
      note: "compunctious visitings of nature – natural feelings of guilt. fell – cruel. gall – bitter poison. pall – wrap. dunnest – darkest.",
      questions: [
        { q: "Why is the raven a powerful image?", options: ["Ravens were omens of death", "Ravens are black and pretty", "The raven is her pet", "It shows it is morning"], answer: 0, explain: "The bird seems to announce Duncan’s death." },
        { q: "What is she asking for in “take my milk for gall”?", options: ["To replace a mother’s nurturing milk with bitter poison", "A drink", "Medicine for an illness", "To be a better mother"], answer: 0, explain: "She rejects the feminine, motherly role entirely." },
        { q: "Why does she call on “thick night” and “the dunnest smoke of hell”?", options: ["To hide the murder from heaven – and even from herself", "Because she likes the dark", "Because there is a fire", "To help her sleep"], answer: 0, explain: "So that “heaven” cannot see and stop her." },
        { q: "How would a Jacobean audience react to her calling on spirits?", options: ["With horror – she seems like a witch inviting evil", "With laughter", "With sympathy", "They would not notice"], answer: 0, explain: "They believed spirits and witchcraft were real and dangerous." }],
      ask: { q: "How does Shakespeare present Lady Macbeth as a dangerous woman in this extract?", model: "Shakespeare presents Lady Macbeth as frighteningly determined. She calls on evil spirits with a string of imperatives – “Come, you spirits”, “unsex me here”, “Make thick my blood” – which show her taking control. Asking to be “unsexed” and to have her “milk” turned to “gall” rejects everything a woman was expected to be in Jacobean England: gentle, nurturing and obedient. She wants to block “remorse” so nothing can “Shake my fell purpose”. Finally she calls on “thick night” and “the dunnest smoke of hell” to hide the murder from heaven. To a Jacobean audience who believed in witchcraft, this invocation of spirits would make her seem almost like a witch herself – and the darkness she calls on will later haunt her when she sleepwalks with a candle." } },
    { title: "Act 5 Scene 1: the sleepwalking scene", origin: "A Doctor and a Gentlewoman watch Lady Macbeth walking in her sleep.",
      text: "LADY MACBETH  Out, damned spot! Out, I say! One, two. Why, then, ’tis time to do ’t. Hell is murky. Fie, my lord, fie! A soldier, and afeard? What need we fear who knows it, when none can call our power to account? Yet who would have thought the old man to have had so much blood in him? …\nThe Thane of Fife had a wife. Where is she now? What, will these hands ne’er be clean? …\nHere’s the smell of the blood still. All the perfumes of Arabia will not sweeten this little hand. O, O, O!",
      questions: [
        { q: "Why does Lady Macbeth speak in prose here?", options: ["Her mind is disordered – she has lost control", "She is a servant", "She is being funny", "She is reading a letter"], answer: 0, explain: "Broken, jumbled sentences show her mental collapse." },
        { q: "“Hell is murky” suggests…", options: ["she now fears damnation and darkness", "she wants to visit hell", "the room is dirty", "she is cold"], answer: 0, explain: "The darkness she called on now terrifies her." },
        { q: "What is ironic about “will these hands ne’er be clean?”", options: ["She once said “A little water clears us of this deed”", "Her hands are clean", "She has gloves on", "She has never washed"], answer: 0, explain: "Her guilt can’t be washed away after all." }],
      ask: { q: "How does Shakespeare present Lady Macbeth’s guilt in this scene?", model: "Shakespeare shows Lady Macbeth’s guilt has destroyed her. She now speaks in broken prose rather than the controlled verse of Act 1, which shows her mind has collapsed. She relives the murders in fragments – “One, two”, “the old man”, “The Thane of Fife had a wife” – so she is haunted not only by Duncan but by deaths she did not plan. The imperative “Out, damned spot!” is now desperate rather than commanding, and the question “will these hands ne’er be clean?” is ironic, because she once claimed “A little water clears us of this deed”. Her “little hand” makes her seem small and vulnerable, and the moaning “O, O, O!” is pure pain. For a Christian Jacobean audience, her suffering shows that sin cannot be hidden from God or from conscience." } }
  ],
  exam: [
    { q: "**How does Shakespeare present Lady Macbeth?** You must relate your answer to the context in which the play was written. (Open book.)", marks: 30, check: true,
      points: ["1.5 – calls on spirits: “unsex me here”, “take my milk for gall”", "Deception – “innocent flower… serpent”", "Manipulation – questions Macbeth’s manhood (“then you were a man”)", "Control after the murder – “Infirm of purpose!”, “A little water…”", "Cracks: “Had he not resembled / My father”", "Isolation – “Naught’s had, all’s spent”; shut out by Macbeth", "Sleepwalking – prose, “Out, damned spot!”, the candle", "Context: Jacobean expectations of women; witchcraft; Christian ideas of sin", "Clear argument about how she changes and what Shakespeare shows"],
      model: "A strong answer traces Lady Macbeth from the commanding figure of 1.5 to the broken sleepwalker of 5.1, analysing her imperatives, the imagery of milk, blood and darkness, and the shift from verse to prose. Context: Jacobean women were expected to be gentle and obedient, so her rejection of femininity and her invocation of spirits would seem unnatural and witch-like; her suffering would be seen as divine punishment." }
  ],
  essays: [],
  words: [
    { w: "manipulate", syl: "ma-nip-u-late", say: "muh, nip, yoo, late", def: "To control someone cleverly or unfairly.", tip: "**mani** (hand) + **pulate**." },
    { w: "femininity", syl: "fem-i-nin-i-ty", say: "fem, ih, nin, ih, tee", def: "Qualities thought of as womanly.", tip: "**femin** + **inity**." },
    { w: "remorse", syl: "re-morse", say: "rih, morse", def: "Deep regret for wrongdoing.", tip: "**re** + **morse** (like Morse code)." },
    { w: "patriarchy", syl: "pa-tri-ar-chy", say: "pay, tree, ar, kee", def: "A society controlled by men.", tip: "**patri** (father) + **archy** (rule)." }
  ]
});

/* ---------------------------------------------------------------- themes */
secs.push({
  id: "g-mac-themes", group: G, icon: "🌑", title: "Macbeth: themes",
  notes: [
    { h: "Ambition",
      list: ["Ambition drives the tragedy. Macbeth’s “Vaulting ambition” overleaps itself and falls; Lady Macbeth’s ambition is for him.",
             "**Banquo** is a contrast: he hears the prophecies but does not act. **Malcolm** gains the crown rightfully.",
             "Shakespeare shows unchecked ambition destroying the individual, the marriage and the country."] },
    { h: "The supernatural",
      list: ["The **Witches** (the “weird sisters”) speak in riddles and rhymes, in **trochaic tetrameter** (“**Dou**ble, **dou**ble **toil** and **trou**ble”), unlike other characters.",
             "Do they control Macbeth’s fate, or only tempt him? Banquo warns that “instruments of darkness tell us truths” to “betray’s / In deepest consequence”.",
             "Also: the dagger, Banquo’s ghost, the apparitions, Lady Macbeth calling on spirits."] },
    { h: "Kingship and tyranny",
      list: ["**Duncan** is a good, generous king, though too trusting: “There’s no art / To find the mind’s construction in the face”.",
             "**Macbeth** is a **tyrant**: his rule brings fear, spies and murder. Scotland “bleeds”.",
             "In 4.3, Malcolm lists the “king-becoming graces” (justice, mercy, courage…) and the English king **Edward the Confessor** heals the sick by touch – a holy king.",
             "Order is restored when the rightful heir, **Malcolm**, is crowned."] },
    { h: "Guilt, blood and sleep",
      list: ["**Blood** begins as a sign of bravery (the battle) and becomes a sign of guilt (“Will all great Neptune’s ocean wash this blood”, “Out, damned spot!”).",
             "**Sleep** stands for innocence and peace: Macbeth hears a voice cry “Macbeth does murder sleep”. Later Lady Macbeth sleepwalks.",
             "Both Macbeths are destroyed by guilt in different ways: he becomes numb and violent; she breaks down."] },
    { h: "Appearance and reality",
      list: ["“Fair is foul, and foul is fair” – nothing is what it seems.",
             "Duncan trusted the traitor Cawdor – and then trusts Macbeth.",
             "“Look like th’ innocent flower, / But be the serpent under ’t.” “False face must hide what the false heart doth know.”",
             "The prophecies are true but misleading (equivocation)."] },
    { h: "Order and nature",
      list: ["Killing a king breaks the natural order. After Duncan’s murder, nature goes wrong: day is dark, an owl kills a falcon, Duncan’s horses eat each other.",
             "**Darkness** and **light**: “Stars, hide your fires”, “Come, thick night” – evil hides in darkness.",
             "At the end, the “natural” order returns with Malcolm."] }
  ],
  people: [
    { name: "The Witches", icon: "🧙", role: "The three “weird sisters” who tempt Macbeth with prophecies.", why: "Symbols of evil and the supernatural; they speak in riddles and rhyme." },
    { name: "Hecate", icon: "🌙", role: "Goddess of witchcraft, who scolds the Witches (3.5).", why: "Often cut in performance; probably added later." },
    { name: "The Porter", icon: "🚪", role: "A drunken gatekeeper at Macbeth’s castle (2.3).", why: "Comic relief – but he imagines he is the porter of hell’s gate, which is exactly what the castle has become." },
    { name: "Ross", icon: "📜", role: "A Scottish nobleman who carries news.", why: "Reports the unnatural events after Duncan’s death and tells Macduff his family is dead." }
  ],
  quotes: [
    { t: "Fair is foul, and foul is fair", who: "The Witches", where: "1.1", note: "Appearance vs reality; a world turned upside down.", gap: "Fair" },
    { t: "instruments of darkness tell us truths", who: "Banquo", where: "1.3", note: "Banquo sees the danger of the prophecies.", gap: "darkness" },
    { t: "There’s no art / To find the mind’s construction in the face", who: "Duncan", where: "1.4", note: "You can’t judge someone by their face – just before he trusts Macbeth.", gap: "face" },
    { t: "Macbeth does murder sleep", who: "Macbeth (reporting a voice)", where: "2.2", note: "He has destroyed innocence and peace – his own included.", gap: "sleep" },
    { t: "Double, double toil and trouble; / Fire burn and cauldron bubble.", who: "The Witches", where: "4.1", note: "Trochaic rhythm and rhyme like a spell.", gap: "cauldron" },
    { t: "By the pricking of my thumbs, / Something wicked this way comes.", who: "Second Witch", where: "4.1", note: "Macbeth himself is now the “wicked” thing.", gap: "wicked" },
    { t: "It will have blood, they say; blood will have blood.", who: "Macbeth", where: "3.4", note: "Violence breeds more violence.", gap: "blood" },
    { t: "False face must hide what the false heart doth know.", who: "Macbeth", where: "1.7", note: "Deception – appearance vs reality.", gap: "heart" }
  ],
  cards: [
    { q: "How do the Witches speak differently from other characters?", a: "In rhyming trochaic tetrameter (short, chant-like lines), not blank verse." },
    { q: "What does Banquo warn about the Witches?", a: "“instruments of darkness tell us truths” to win our trust and then betray us." },
    { q: "What is ironic about Duncan’s line “There’s no art / To find the mind’s construction in the face”?", a: "He says it about the traitor Cawdor, then immediately trusts Macbeth." },
    { q: "What does sleep symbolise in Macbeth?", a: "Innocence, peace and a clear conscience." },
    { q: "What unnatural events follow Duncan’s murder?", a: "Darkness in daytime, an owl kills a falcon, Duncan’s horses eat each other." },
    { q: "What are “king-becoming graces”?", a: "The qualities of a good king listed by Malcolm (justice, mercy, courage…) in 4.3." },
    { q: "What is equivocation?", a: "Saying something true but misleading – like the Witches’ prophecies." },
    { q: "How does blood change meaning in the play?", a: "From bravery in battle to guilt and murder." }
  ],
  quiz: [
    { q: "Which character hears the prophecies but does not act on them?", options: ["Banquo", "Macbeth", "Lady Macbeth", "Duncan"], answer: 0, explain: "Banquo is Macbeth’s foil." },
    { q: "Which English king heals the sick by touch?", options: ["Edward the Confessor", "James I", "Henry V", "Richard III"], answer: 0, explain: "A holy king, contrasting with Macbeth the tyrant." },
    { q: "“Fair is foul, and foul is fair” introduces the theme of…", options: ["appearance and reality", "love", "family", "money"], answer: 0, explain: "Nothing is what it seems." },
    { type: "tf", q: "The Witches clearly force Macbeth to murder Duncan.", answer: false, explain: "They predict and tempt; Macbeth (and his wife) choose to act." },
    { type: "match", q: "Match the theme to a moment.", pairs: [["Guilt", "“Out, damned spot!”"], ["The supernatural", "Banquo’s ghost"], ["Kingship", "Malcolm’s “king-becoming graces”"], ["Disorder in nature", "Duncan’s horses eat each other"]], explain: "Themes link to moments." },
    { q: "Why is the Porter’s scene important?", options: ["It gives comic relief, but suggests the castle is now like hell", "It explains the plot", "It shows the Porter killed Duncan", "It is the climax"], answer: 0, explain: "Comedy with a dark meaning." }
  ],
  exam: [
    { q: "**Explore the importance of the supernatural in Macbeth.** You must relate your answer to the context in which the play was written. (Open book.)", marks: 30, check: true,
      points: ["The Witches open the play – storm, “Fair is foul”", "The prophecies spark Macbeth’s ambition; Banquo’s warning (“instruments of darkness”)", "The Witches’ language – trochaic rhyme, spells", "Lady Macbeth calls on spirits (“unsex me here”)", "The dagger and Banquo’s ghost – guilt or the supernatural?", "The apparitions and equivocation lead to his false confidence and downfall", "Unnatural events after the murder", "Context: James I’s Daemonologie (1597), the North Berwick witch trials, real fear of witchcraft", "Clear argument: tempter, not controller – Macbeth chooses"],
      model: "A strong answer argues that the supernatural creates the atmosphere, tempts Macbeth and shows the consequences of evil, while leaving him responsible for his choices. It analyses the Witches’ language, Banquo’s warning, the visions and the apparitions, and links them to Jacobean beliefs: James I wrote Daemonologie (1597) and believed witches had tried to kill him." }
  ],
  essays: [],
  words: [
    { w: "supernatural", syl: "su-per-nat-u-ral", say: "soo, per, nat, yer, ul", def: "Beyond the natural world.", tip: "**super** + **natural**." },
    { w: "equivocation", syl: "e-quiv-o-ca-tion", say: "ih, kwiv, uh, kay, shun", def: "Saying something true but misleading.", tip: "**equi** (equal) + **vocation** (voice)." },
    { w: "tyranny", syl: "tyr-an-ny", say: "tirr, uh, nee", def: "Cruel, unjust rule.", tip: "Double **nn**." },
    { w: "deception", syl: "de-cep-tion", say: "dih, sep, shun", def: "Tricking or misleading someone.", tip: "**de** + **ception**." }
  ]
});

/* ---------------------------------------------------------------- context and methods */
secs.push({
  id: "g-mac-context", group: G, icon: "🏰", title: "Macbeth: context and Shakespeare’s methods",
  notes: [
    { h: "James I",
      list: ["**James VI of Scotland** became **James I of England** in **1603**. Macbeth (about 1606) is a Scottish play for a Scottish king.",
             "James believed he was descended from **Banquo** – so Shakespeare makes Banquo noble (in the historical source, Holinshed’s *Chronicles*, Banquo helped kill Duncan). The line of eight kings in 4.1 flatters James.",
             "James was fascinated by **witchcraft**: he wrote **Daemonologie** (1597) and was involved in the **North Berwick witch trials** (1590), believing witches had tried to drown him at sea."] },
    { h: "The Divine Right of Kings",
      list: ["People believed the king was chosen by **God**. Killing a king (**regicide**) was a crime against God and the natural order – the worst crime imaginable.",
             "The **Great Chain of Being**: God at the top, then angels, then the king, nobles, people, animals… Breaking the chain brought chaos – as in the unnatural events after Duncan’s murder.",
             "The **Gunpowder Plot** (5 November 1605) was an attempt to blow up James I. Macbeth was written shortly after, so a play about killing a king was very topical. The Porter’s “equivocator” refers to Father Henry Garnet, a priest tried after the plot who defended **equivocation**."] },
    { h: "Women and religion",
      list: ["Jacobean society was **patriarchal**: women were expected to obey their fathers and husbands and to be gentle mothers.",
             "England was a **Christian** country: audiences believed in heaven, hell, sin and damnation. The Macbeths’ guilt and suffering would be seen as God’s punishment."] },
    { h: "Tragedy",
      list: ["A **tragedy** shows the fall and death of a great person through a **fatal flaw** (hamartia). The audience feels pity and fear, and learns a moral lesson.",
             "The ending restores order: the tyrant is dead and the rightful king is crowned."] },
    { h: "Shakespeare’s methods",
      list: ["**Soliloquies and asides** – we hear Macbeth’s private thoughts (the dagger, “Tomorrow”), creating dramatic irony and sympathy.",
             "**Blank verse** (unrhymed iambic pentameter) for nobles; **prose** for the Porter and the sleepwalking Lady Macbeth; **trochaic tetrameter rhyme** for the Witches.",
             "**Dramatic irony** – e.g. Duncan arrives at Macbeth’s castle praising its “pleasant seat”, while we know Lady Macbeth plans to kill him.",
             "**Imagery patterns**: blood, darkness and light, sleep, clothing (Macbeth’s title hangs “like a giant’s robe / Upon a dwarfish thief”), disease, animals.",
             "**Structure**: a fast rise and a long fall; key events offstage; the play begins and ends with battle; order is restored."] }
  ],
  quotes: [
    { t: "Hang loose about him, like a giant’s robe / Upon a dwarfish thief", who: "Angus", where: "5.2", note: "Clothing imagery – Macbeth is too small for the title he stole.", gap: "robe" },
    { t: "Thou shalt get kings, though thou be none", who: "Third Witch", where: "1.3, to Banquo", note: "Flatters James I, who believed he was Banquo’s descendant.", gap: "kings" },
    { t: "Knock, knock, knock! Who’s there, i’ th’ name of Beelzebub?", who: "The Porter", where: "2.3", note: "He pretends to be the porter of hell – Macbeth’s castle now is hell.", gap: "Beelzebub" },
    { t: "Stars, hide your fires", who: "Macbeth", where: "1.4", note: "Light and dark imagery – evil needs darkness.", gap: "Stars" }
  ],
  cards: [
    { q: "When did James I become King of England?", a: "1603." },
    { q: "Why did Shakespeare make Banquo noble?", a: "James I believed he was descended from Banquo." },
    { q: "What book did James I write about witchcraft?", a: "Daemonologie (1597)." },
    { q: "What was the Gunpowder Plot?", a: "A 1605 Catholic plot to blow up James I and Parliament." },
    { q: "What is the Divine Right of Kings?", a: "The belief that kings are chosen by God, so killing one is a crime against God." },
    { q: "What is the Great Chain of Being?", a: "The God-given order of everything, from God down through the king to animals and plants." },
    { q: "What source did Shakespeare use for Macbeth?", a: "Holinshed’s Chronicles." },
    { q: "Who speaks in prose in Macbeth?", a: "The Porter, and Lady Macbeth when sleepwalking." },
    { q: "Name three image patterns in Macbeth.", a: "Blood, darkness/light, sleep (also clothing, disease, animals)." },
    { q: "Who is the “equivocator” in the Porter’s speech thought to refer to?", a: "Father Henry Garnet, tried after the Gunpowder Plot." }
  ],
  quiz: [
    { q: "Why might Macbeth have been especially relevant in 1606?", options: ["The Gunpowder Plot had just tried to kill the king", "Shakespeare had just died", "Scotland had won a war", "James I had just died"], answer: 0, explain: "Regicide was a real fear." },
    { q: "How did James I feel about witchcraft?", options: ["He believed in it and feared it", "He thought it was a joke", "He was a witch", "He had never heard of it"], answer: 0, explain: "He wrote Daemonologie and was involved in witch trials." },
    { type: "tf", q: "In Shakespeare’s source, Banquo helped murder Duncan.", answer: true, explain: "Shakespeare changed this to flatter James I." },
    { q: "What does the clothing imagery (“a giant’s robe / Upon a dwarfish thief”) suggest?", options: ["Macbeth is unfit for the crown he stole", "Macbeth has new clothes", "Macbeth is very tall", "Malcolm is small"], answer: 0, explain: "The title doesn’t fit him." },
    { type: "match", q: "Match the context to the play.", pairs: [["Divine Right of Kings", "regicide as the worst crime"], ["Daemonologie", "the Witches"], ["James I’s ancestry", "Banquo’s noble character"], ["Patriarchy", "Lady Macbeth seen as unnatural"]], explain: "Context explains Shakespeare’s choices." },
    { q: "Which form do the Witches speak in?", options: ["Rhyming trochaic tetrameter", "Blank verse", "Prose", "Sonnets"], answer: 0, explain: "It sounds like a chant or spell and sets them apart." }
  ],
  exam: [
    { q: "**Explore how Shakespeare presents kingship in Macbeth.** You must relate your answer to the context in which the play was written. (Open book.)", marks: 30, check: true,
      points: ["Duncan – generous, trusting, good (“There’s no art / To find the mind’s construction in the face”)", "Regicide as unnatural: chaos in nature after the murder", "Macbeth the tyrant – fear, murder, Scotland suffering; “giant’s robe / Upon a dwarfish thief”", "Malcolm’s “king-becoming graces” (4.3) and Edward the Confessor’s healing", "Order restored when Malcolm is crowned", "Banquo’s line of kings (4.1) – flattering James I", "Context: Divine Right of Kings; Great Chain of Being; Gunpowder Plot", "Methods: imagery, contrast, structure", "Clear argument"],
      model: "A strong answer contrasts the good kings (Duncan, Edward, Malcolm) with Macbeth the tyrant, showing how Shakespeare uses imagery (clothing, nature, disease) and structure (order broken and restored). Context is woven in: the Divine Right of Kings made regicide a sin, the Gunpowder Plot had just threatened James I, and the show of Banquo’s royal descendants flattered the king watching." }
  ],
  essays: [
    { q: "How does Shakespeare present the Witches in Macbeth?", badge: "Paper 2 · Section B",
      paras: [
        { label: "Paragraph 1: atmosphere",
          point: ["Shakespeare uses the Witches to create a dark, unsettling atmosphere from the very start.", "The Witches are in the first scene.", "There are three Witches."],
          evidence: ["They meet in “thunder, lightning, or in rain” and chant “Fair is foul, and foul is fair”.", "The play was written in 1606.", "Macbeth is a soldier."],
          explain: ["The paradox turns good and evil upside down, warning the audience that nothing in the play will be what it seems – a Jacobean audience, who believed in witches, would be genuinely frightened.", "This shows the weather was bad.", "So there are three of them."] },
        { label: "Paragraph 2: temptation",
          point: ["The Witches tempt Macbeth by awakening an ambition he already has.", "The Witches talk to Macbeth and Banquo.", "Banquo is Macbeth’s friend."],
          evidence: ["They hail him as “king hereafter”, and Banquo warns that “instruments of darkness tell us truths” to betray us.", "Macbeth is Thane of Glamis.", "Duncan is the king."],
          explain: ["They never tell him to kill; his reaction shows the desire was already there. Banquo’s warning shows that a good man can resist – so Macbeth is responsible.", "This means they spoke to him.", "So Duncan rules Scotland."] },
        { label: "Paragraph 3: equivocation",
          point: ["Their prophecies are true but misleading, leading Macbeth to destruction.", "The Witches appear again in Act 4.", "The Witches have a cauldron."],
          evidence: ["The apparitions promise “none of woman born / Shall harm Macbeth” – but Macduff was “untimely ripped”.", "Hecate is angry with them.", "They dance around the cauldron."],
          explain: ["This equivocation gives Macbeth false confidence – and echoes the Gunpowder Plot trials, where equivocation was seen as the Devil’s trick, so the audience sees the Witches as truly evil.", "This shows they are magic.", "So they like cooking."] }],
      conclusion: "Shakespeare presents the Witches as sinister agents of evil who tempt and deceive, reflecting Jacobean fears of witchcraft – but they never force Macbeth’s hand. The responsibility, and the tragedy, are his.",
      model: "Shakespeare uses the Witches to create a sinister atmosphere from the very first scene. They meet in “thunder, lightning, or in rain” and chant “Fair is foul, and foul is fair”. This paradox turns good and evil upside down and warns the audience that nothing will be what it seems. For a Jacobean audience, whose king had written Daemonologie and believed witches had tried to kill him, they would be genuinely terrifying.\nThe Witches tempt Macbeth by awakening an ambition he already has. They hail him as “king hereafter”, but they never tell him to kill. Banquo hears prophecies too and warns that “instruments of darkness tell us truths” only to betray us. Because Banquo resists, Shakespeare suggests Macbeth is responsible for his own choices.\nFinally, the Witches deceive through equivocation. The apparitions promise that “none of woman born / Shall harm Macbeth”, which gives him false confidence, yet Macduff was “untimely ripped” from his mother’s womb. After the Gunpowder Plot trials, equivocation was seen as a devilish trick, so the audience would see the Witches as truly evil – even though the final responsibility for the tragedy is Macbeth’s." }
  ],
  words: [
    { w: "Jacobean", syl: "Jac-o-be-an", say: "jack, uh, bee, un", def: "From the reign of James I (1603–1625).", tip: "From **Jacobus**, Latin for James." },
    { w: "divine", syl: "di-vine", say: "dih, vine", def: "From God; holy.", tip: "**di** + **vine**." },
    { w: "patriarchal", syl: "pa-tri-ar-chal", say: "pay, tree, ar, kul", def: "Controlled by men.", tip: "**patri** + **archal**." },
    { w: "soliloquy", syl: "so-lil-o-quy", say: "suh, lil, uh, kwee", def: "A speech by a character alone on stage.", tip: "**soli** + **loquy**." },
    { w: "witchcraft", syl: "witch-craft", say: "witch, craft", def: "The use of magic, especially for evil.", tip: "**witch** + **craft**." }
  ]
});

})(window.SUBJECT.parts[1].sections);
