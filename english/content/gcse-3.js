/* English Literature – GCSE (Edexcel IGCSE 4ET1), part 3: An Inspector Calls (J B Priestley, first performed 1945). Paper 2, Section A.
   Open book (clean copy), marked on AO1 and AO2. The play is in copyright: quotations are kept short. */
(function (secs) {
const G = "An Inspector Calls";

/* ---------------------------------------------------------------- plot */
secs.push({
  id: "g-aic-plot", group: G, icon: "🔔", title: "An Inspector Calls: plot and structure",
  notes: [
    { h: "The play",
      list: ["Written by **J B Priestley** in **1945** and first performed in 1945 (in Moscow) and 1946 (in London).",
             "Set on one spring evening in **1912**, in the dining room of the **Birlings**’ house in **Brumley**, an industrial town in the North Midlands.",
             "Three acts, and it happens in **real time** – no time passes between the acts. One set, one evening: the tension never lets up."],
      tip: "This essay is **open book** (45 minutes, 30 marks) and is marked on **AO1** and **AO2**: focus on Priestley’s **methods** – stage directions, dramatic irony, structure, language – and his message." },
    { h: "Act One",
      list: ["The Birlings celebrate **Sheila**’s engagement to **Gerald Croft**, son of a rival businessman.",
             "**Mr Birling** makes confident speeches: there won’t be a war, the **Titanic** is “unsinkable”, and “a man has to mind his own business and look after himself and his own”.",
             "**Inspector Goole** arrives. A young woman, **Eva Smith**, has died after swallowing disinfectant.",
             "Birling admits he **sacked her** in 1910 for leading a strike for higher wages.",
             "Sheila recognises her from a photograph: she had Eva **sacked from Milwards** department store out of jealousy and bad temper.",
             "Eva then changed her name to **Daisy Renton**. Gerald’s reaction gives him away. The act ends on a **cliffhanger**."] },
    { h: "Act Two",
      list: ["**Gerald** admits he met Daisy Renton in the Palace bar in spring 1911, rescued her from a drunken old man, and kept her as his **mistress** until he ended it that autumn. He leaves to walk.",
             "Sheila returns the engagement ring.",
             "**Mrs Birling** admits that, as head of the **Brumley Women’s Charity Organisation**, she refused to help Eva, who was **pregnant** and desperate.",
             "She blames the father of the baby and says he should be made an example of – not realising it is her own son. The act ends as **Eric** walks in."] },
    { h: "Act Three",
      list: ["**Eric** admits he got Eva pregnant after forcing himself on her when drunk, and **stole about £50** from his father’s office to support her. She refused the stolen money.",
             "The Inspector gives his final speech – “We are members of one body” – and leaves.",
             "Gerald returns: there is no Inspector Goole on the police force. A call to the Infirmary shows no girl has died. Mr and Mrs Birling and Gerald are **relieved** and celebrate; **Sheila and Eric** are still shaken and have learned their lesson.",
             "**The phone rings**: a girl has just died on her way to the Infirmary, and a police inspector is on his way to ask some questions. Curtain."] },
    { h: "Structural methods",
      list: ["**A chain of events**: each character’s action passes Eva on to the next – one person after another, like links in a chain.",
             "**Cliffhanger** act endings keep the audience gripped.",
             "**The Inspector controls the pace**: one line of enquiry at a time, one photograph shown to one person at a time.",
             "**A “well-made play”** or **detective drama** – but it ends with a **twist** that turns it into a moral fable.",
             "The **cyclical** ending (another inspector is coming) gives the characters – and the audience – a second chance to learn."] }
  ],
  timeline: [
    { d: "Act 1", e: "The Birlings celebrate Sheila and Gerald’s engagement" },
    { d: "Act 1", e: "Mr Birling says the Titanic is “unsinkable” and there will be no war" },
    { d: "Act 1", e: "Inspector Goole arrives: Eva Smith has died" },
    { d: "Act 1", e: "Birling admits he sacked Eva after the strike" },
    { d: "Act 1", e: "Sheila admits she had Eva sacked from Milwards" },
    { d: "Act 1", e: "Gerald reacts to the name Daisy Renton" },
    { d: "Act 2", e: "Gerald admits his affair with Daisy Renton" },
    { d: "Act 2", e: "Sheila gives Gerald back the engagement ring" },
    { d: "Act 2", e: "Mrs Birling admits refusing to help Eva at her charity" },
    { d: "Act 2", e: "Mrs Birling blames the baby’s father – then Eric returns" },
    { d: "Act 3", e: "Eric confesses, including stealing money from his father" },
    { d: "Act 3", e: "The Inspector’s final speech: “We are members of one body”" },
    { d: "Act 3", e: "Gerald finds there is no Inspector Goole; no girl has died at the Infirmary" },
    { d: "Act 3", e: "The phone rings: a girl has died, and an inspector is on his way" }
  ],
  quotes: [
    { t: "unsinkable, absolutely unsinkable", who: "Mr Birling", where: "Act 1", note: "Dramatic irony – the audience knows the Titanic sank in 1912. His judgement is worthless.", gap: "unsinkable" },
    { t: "The Germans don’t want war.", who: "Mr Birling", where: "Act 1", note: "Dramatic irony – war came in 1914.", gap: "Germans" },
    { t: "a man has to mind his own business and look after himself and his own", who: "Mr Birling", where: "Act 1", note: "Selfish capitalist view – interrupted by the doorbell and the Inspector.", gap: "business" },
    { t: "We are members of one body. We are responsible for each other.", who: "The Inspector", where: "Act 3", note: "Priestley’s socialist message.", gap: "body" },
    { t: "fire and blood and anguish", who: "The Inspector", where: "Act 3", note: "A warning that prophesies the world wars.", gap: "anguish" }
  ],
  cards: [
    { q: "When was An Inspector Calls written, and when is it set?", a: "Written 1945; set in 1912." },
    { q: "Where is the play set?", a: "The Birlings’ dining room in Brumley, an industrial town in the North Midlands." },
    { q: "What are the Birlings celebrating?", a: "Sheila’s engagement to Gerald Croft." },
    { q: "Why did Mr Birling sack Eva?", a: "She was a leader of a strike for higher wages." },
    { q: "Why did Sheila have Eva sacked?", a: "Jealousy and bad temper at Milwards – she thought Eva was laughing at her." },
    { q: "What name did Eva take later?", a: "Daisy Renton." },
    { q: "What did Mrs Birling do?", a: "Refused Eva help from her charity when she was pregnant." },
    { q: "What did Eric do?", a: "Got Eva pregnant (forcing himself on her when drunk) and stole money from his father." },
    { q: "How does the play end?", a: "The phone rings: a girl has died and a police inspector is on his way." },
    { q: "Why is the play in “real time”?", a: "No time passes between acts – it builds tension and keeps the family trapped." }
  ],
  quiz: [
    { q: "In what order does the Inspector question the family?", options: ["Mr Birling, Sheila, Gerald, Mrs Birling, Eric", "Eric, Gerald, Sheila, Mrs Birling, Mr Birling", "Sheila, Eric, Gerald, Mr Birling, Mrs Birling", "Gerald, Mr Birling, Eric, Sheila, Mrs Birling"], answer: 0, explain: "It follows the chain of events in Eva’s life." },
    { q: "What ends Act Two?", options: ["Eric walks in, just as his mother has condemned the baby’s father", "Gerald leaves", "The Inspector leaves", "The phone rings"], answer: 0, explain: "A dramatic cliffhanger." },
    { q: "Why is Mr Birling’s Titanic speech an example of dramatic irony?", options: ["The audience knows the Titanic sank", "The Titanic was never built", "Birling owns the Titanic", "The Inspector is on the Titanic"], answer: 0, explain: "It shows his confident judgements are wrong." },
    { type: "tf", q: "At the end, Mr and Mrs Birling have learned their lesson.", answer: false, explain: "They are relieved and celebrate – only Sheila and Eric have changed." },
    { q: "What is the “twist” in the final moments?", options: ["A phone call says a girl has died and an inspector is coming", "Eva Smith walks in", "Gerald confesses again", "Birling is arrested"], answer: 0, explain: "The cycle begins again." },
    { type: "match", q: "Match each character to what they did to Eva.", pairs: [["Mr Birling", "sacked her for striking"], ["Sheila", "had her sacked from Milwards"], ["Gerald", "kept her as his mistress"], ["Mrs Birling", "refused her charity"]], explain: "Plus Eric: made her pregnant and stole money." }
  ],
  exam: [
    { q: "Explain how Priestley uses **cliffhangers** at the end of the acts.", marks: 4,
      points: ["Act 1 ends as the Inspector waits for Gerald to confess – “Well?”", "Act 2 ends as Eric enters, just after his mother has condemned the baby’s father", "Act 3 ends with the phone call – a girl has died, an inspector is coming", "Effect: tension, suspense, the audience desperate to know more; the final one leaves the audience questioning themselves"],
      model: "Each act ends on a cliffhanger. Act 1 ends with the Inspector waiting for Gerald to explain himself; Act 2 ends as Eric enters, just after Mrs Birling has demanded that the baby’s father be punished; and the play ends with a phone call announcing that a girl has died and an inspector is coming. These moments build suspense, and the final one leaves the audience unsettled, asking what they have learned." }
  ],
  essays: [],
  words: [
    { w: "Priestley", syl: "Priest-ley", say: "preest, lee", def: "J B Priestley, the playwright.", tip: "**Priest** + **ley**." },
    { w: "inspector", syl: "in-spec-tor", say: "in, spec, ter", def: "A police officer who investigates.", tip: "Ends **-or**." },
    { w: "inquiry", syl: "in-quir-y", say: "in, kwire, ee", def: "An investigation.", tip: "**in** + **quiry**." },
    { w: "cliffhanger", syl: "cliff-hang-er", say: "cliff, hang, er", def: "An ending on a moment of suspense.", tip: "**cliff** + **hanger**." }
  ]
});

/* ---------------------------------------------------------------- the family */
secs.push({
  id: "g-aic-family", group: G, icon: "🏠", title: "An Inspector Calls: the Birlings and Gerald",
  notes: [
    { h: "Mr Arthur Birling",
      list: ["Stage directions: “a heavy-looking, rather portentous man in his middle fifties” – self-important.",
             "A wealthy factory owner and former Lord Mayor who hopes for a **knighthood**. He wants the marriage partly to join his company with the Crofts’.",
             "Calls himself “a hard-headed, practical man of business” and dismisses “community and all that nonsense”.",
             "His predictions (no war, the Titanic) are **dramatic irony** – Priestley makes him look foolish so the audience rejects his capitalist views.",
             "He **does not change**: at the end he mocks Sheila and Eric for being upset. He cares most about **scandal**."] },
    { h: "Mrs Sybil Birling",
      list: ["“about fifty, a rather cold woman and her husband’s social superior”.",
             "Snobbish: she talks about “Girls of that class”. Uses her **charity** as a place to judge the poor, not help them.",
             "Refuses to accept blame: Eva “had only herself to blame”.",
             "**Dramatic irony**: she demands the baby’s father be punished – not realising it is Eric.",
             "She **does not change**."] },
    { h: "Sheila Birling",
      list: ["At first “very pleased with life and rather excited”, childish (“mummy”), privileged.",
             "She feels real **guilt** and responsibility as soon as she hears what she did: “I’ll never, never do it again to anybody.”",
             "She sees through the Inspector and warns her family. She stands up to her parents: “But these girls aren’t cheap labour – they’re people.”",
             "She **changes the most**: by the end she is mature, independent and refuses to go back to how things were.",
             "She represents the **younger generation** and Priestley’s hope for the future."] },
    { h: "Eric Birling",
      list: ["“not quite at ease, half shy, half assertive” – there are hints from the start that he drinks too much.",
             "Did terrible things to Eva, but **accepts responsibility** and is ashamed.",
             "Challenges his father: “Why shouldn’t they try for higher wages?” and accuses his parents: “I’m ashamed of you”.",
             "Like Sheila, he **changes**."] },
    { h: "Gerald Croft",
      list: ["“an attractive chap about thirty … very much the easy well-bred young man-about-town”. Son of the upper-class Crofts.",
             "His treatment of Daisy was kinder than the others’ at first, but he used her and then dropped her.",
             "He is **between the generations**: he seems moved, but at the end he tries to prove it was a hoax and offers Sheila the ring again: “Everything’s all right now, Sheila.”",
             "He **does not really change** – he sides with the older Birlings."] }
  ],
  people: [
    { name: "Arthur Birling", icon: "🏭", role: "A wealthy, self-satisfied factory owner and capitalist.", why: "Priestley uses dramatic irony to discredit his selfish views. He doesn’t change." },
    { name: "Sybil Birling", icon: "🧊", role: "His snobbish wife, who runs a women’s charity.", why: "Refuses to help Eva and refuses blame. Dramatic irony as she condemns her own son." },
    { name: "Sheila Birling", icon: "🌷", role: "The daughter, engaged to Gerald.", why: "Changes the most – learns responsibility and represents the hopeful younger generation." },
    { name: "Eric Birling", icon: "🍷", role: "The son, a heavy drinker who works for his father.", why: "Did great harm but accepts responsibility and challenges his parents." },
    { name: "Gerald Croft", icon: "🎩", role: "Sheila’s fiancé, son of the upper-class Crofts.", why: "Had an affair with Daisy Renton; in the end sides with the older generation." }
  ],
  quotes: [
    { t: "a hard-headed, practical man of business", who: "Mr Birling", where: "Act 1", note: "Proud of being unemotional and profit-driven.", gap: "practical" },
    { t: "community and all that nonsense", who: "Mr Birling", where: "Act 1", note: "Rejects Priestley’s socialist message.", gap: "nonsense" },
    { t: "Girls of that class", who: "Mrs Birling", where: "about Eva Smith", note: "Snobbery – she sees Eva as a type, not a person.", gap: "class" },
    { t: "She had only herself to blame.", who: "Mrs Birling", where: "Act 2", note: "Refuses responsibility.", gap: "blame" },
    { t: "But these girls aren’t cheap labour – they’re people.", who: "Sheila", where: "Act 1", note: "Sheila begins to see the workers as human beings.", gap: "people" },
    { t: "I’ll never, never do it again to anybody.", who: "Sheila", where: "Act 1", note: "Genuine guilt and a promise to change.", gap: "never" },
    { t: "Why shouldn’t they try for higher wages?", who: "Eric", where: "Act 1", note: "Eric challenges his father early on.", gap: "wages" },
    { t: "Everything’s all right now, Sheila.", who: "Gerald", where: "Act 3", note: "He wants to forget it all – he hasn’t learned.", gap: "right" }
  ],
  cards: [
    { q: "How is Mr Birling described in the opening stage directions?", a: "“a heavy-looking, rather portentous man in his middle fifties”." },
    { q: "What does Mr Birling hope to receive?", a: "A knighthood." },
    { q: "How is Mrs Birling described?", a: "“a rather cold woman and her husband’s social superior”." },
    { q: "What organisation does Mrs Birling lead?", a: "The Brumley Women’s Charity Organisation." },
    { q: "Which character changes the most?", a: "Sheila." },
    { q: "Which characters don’t change?", a: "Mr and Mrs Birling (and Gerald, mostly)." },
    { q: "What does Eric steal?", a: "About £50 from his father’s office." },
    { q: "What does Gerald try to do at the end?", a: "Prove it was a hoax, and give Sheila the ring again." },
    { q: "What does Sheila say about the factory girls?", a: "“But these girls aren’t cheap labour – they’re people.”" }
  ],
  quiz: [
    { q: "Who says “Girls of that class”?", options: ["Mrs Birling", "Sheila", "Gerald", "The Inspector"], answer: 0, explain: "It shows her snobbery." },
    { q: "Which character is described as “half shy, half assertive”?", options: ["Eric", "Gerald", "Sheila", "Mr Birling"], answer: 0, explain: "Hints that he is uneasy and has a secret." },
    { q: "Why does Priestley make Mr Birling wrong about the Titanic and the war?", options: ["So the audience distrusts his capitalist views", "To make him likeable", "Because Priestley didn’t know the history", "To show he is a good businessman"], answer: 0, explain: "If he is wrong about this, he’s wrong about responsibility too." },
    { type: "tf", q: "Gerald changes completely and agrees with the Inspector.", answer: false, explain: "He tries to prove it was a hoax and offers Sheila the ring again." },
    { q: "Who represents Priestley’s hope for the future?", options: ["Sheila and Eric – the younger generation", "Mr and Mrs Birling", "Gerald’s parents", "Alderman Meggarty"], answer: 0, explain: "They accept responsibility." },
    { type: "match", q: "Match the quotation to the speaker.", pairs: [["“a hard-headed, practical man of business”", "Mr Birling"], ["“She had only herself to blame.”", "Mrs Birling"], ["“they’re people”", "Sheila"], ["“Everything’s all right now, Sheila.”", "Gerald"]], explain: "Learn who says what." }
  ],
  exam: [
    { q: "**How does Priestley present Sheila as a character who changes?** (Open book – find quotations in your copy.)", marks: 30, check: true,
      points: ["Opening stage directions: “very pleased with life and rather excited” – naive, privileged", "Childish language (“mummy”), focus on the ring", "Immediate guilt: “I’ll never, never do it again to anybody”", "Sees through the Inspector and warns the family (e.g. about the wall between them and Eva)", "Challenges her parents: “these girls aren’t cheap labour – they’re people”", "Returns the ring – independence", "End: refuses to pretend nothing happened; contrasts with parents and Gerald", "Priestley’s methods: stage directions, dialogue, contrast, structure", "Priestley’s purpose: the younger generation as hope for a fairer society"],
      model: "A strong answer traces Sheila from the naive, excited girl of the opening stage directions to the mature young woman who refuses to return to “normal” at the end. It analyses key quotations (“I’ll never, never do it again”, “they’re people”), Priestley’s use of contrast with her parents and Gerald, and how her change represents Priestley’s hope that the younger generation will build a more responsible society." }
  ],
  essays: [
    { q: "How does Priestley present Mr Birling in An Inspector Calls?", badge: "Paper 2 · Section A",
      paras: [
        { label: "Paragraph 1: self-importance",
          point: ["Priestley presents Mr Birling as arrogant and self-important from the start.", "Mr Birling is the father of Sheila and Eric.", "Mr Birling is at a dinner party."],
          evidence: ["The stage directions describe him as “a heavy-looking, rather portentous man”.", "The play was first performed in 1945.", "He has a son called Eric."],
          explain: ["“portentous” suggests he thinks everything he says is very important; “heavy-looking” hints at a man weighed down by wealth and comfort.", "This shows he is a father.", "So he likes dinner parties."] },
        { label: "Paragraph 2: dramatic irony",
          point: ["Priestley uses dramatic irony to make the audience distrust him.", "Birling talks a lot in Act 1.", "Birling knows about ships."],
          evidence: ["He calls the Titanic “unsinkable, absolutely unsinkable” and says “The Germans don’t want war.”", "Sheila is engaged to Gerald.", "Gerald’s parents are not at the dinner."],
          explain: ["The audience knows the Titanic sank and two world wars followed, so his confident judgements are ridiculous – and so are his views about responsibility.", "This means the Titanic was a big ship.", "So Birling was very interested in Germany."] },
        { label: "Paragraph 3: refusal to change",
          point: ["Birling refuses to learn, which shows Priestley’s criticism of selfish capitalists.", "Birling is in all three acts.", "Birling talks to the Inspector."],
          evidence: ["He says “a man has to mind his own business and look after himself and his own”, and at the end he laughs at Sheila and Eric for being upset.", "He was Lord Mayor of Brumley.", "He has a factory."],
          explain: ["His selfish philosophy is interrupted by the Inspector’s ring at the door, and his relief at the end shows he cares about scandal, not Eva – Priestley wants the audience to reject his attitude.", "This shows he owns a business.", "So he was in the play a lot."] }],
      conclusion: "Priestley presents Mr Birling as an arrogant, foolish and selfish capitalist who never changes, so that the audience rejects his values and embraces the Inspector’s message of shared responsibility.",
      model: "Priestley presents Mr Birling as self-important from the start. The opening stage directions describe him as “a heavy-looking, rather portentous man”: “portentous” suggests that he believes everything he says is deeply significant.\nPriestley uses dramatic irony to make the audience distrust him. Birling confidently declares that the Titanic is “unsinkable, absolutely unsinkable” and that “The Germans don’t want war.” An audience in 1945 knew that the Titanic sank in 1912 and that two world wars followed, so his judgement appears ridiculous – and if he is wrong about these things, he is wrong about society too.\nFinally, Birling refuses to change. His selfish philosophy that “a man has to mind his own business and look after himself and his own” is interrupted by the sharp ring of the Inspector’s doorbell, as if the play itself is challenging him. At the end he is simply relieved there will be no scandal and mocks Sheila and Eric. Priestley presents him as a warning: a capitalist who learns nothing, whom the audience should reject." }
  ],
  words: [
    { w: "portentous", syl: "por-ten-tous", say: "por, ten, tuss", def: "Pompous; trying to seem important.", tip: "**por** + **ten** + **tous** (no i)." },
    { w: "responsibility", syl: "re-spon-si-bil-i-ty", say: "rih, spon, sih, bil, ih, tee", def: "Being accountable for your actions and for others.", tip: "**response** → respon**sibility**." },
    { w: "privileged", syl: "priv-i-leged", say: "priv, ih, lijd", def: "Having advantages others don’t.", tip: "No **d** before the g: privi**l**eged." },
    { w: "hypocrisy", syl: "hy-poc-ri-sy", say: "hih, pock, rih, see", def: "Pretending to have morals you don’t follow.", tip: "**hypo** + **crisy**." }
  ]
});

/* ---------------------------------------------------------------- Inspector and Eva */
secs.push({
  id: "g-aic-inspector", group: G, icon: "🕵️", title: "An Inspector Calls: the Inspector and Eva Smith",
  notes: [
    { h: "The Inspector",
      list: ["Stage directions: he “creates at once an impression of massiveness, solidity and purposefulness”.",
             "He controls the interrogation: he deals with “one person and one line of enquiry at a time”, shows the photograph to one person at a time, and often **interrupts** – even Mr Birling.",
             "He is calm and unimpressed by status: “Public men, Mr Birling, have responsibilities as well as privileges.”",
             "He seems to **know everything** already, as if he wants confessions, not information.",
             "He acts as Priestley’s **mouthpiece**, delivering the play’s message in his final speech."] },
    { h: "Who is he?",
      list: ["His name, **Goole**, sounds like **ghoul** – a ghost or spirit.",
             "Gerald finds there is no Inspector Goole on the force. He might be a **conscience**, a **supernatural** figure, a messenger from the future, or Priestley’s voice.",
             "His timing is uncanny: he arrives just as Birling says a man should look after himself, and the final phone call follows his prophecy.",
             "His identity doesn’t matter as much as his **message** – as Sheila realises."] },
    { h: "The final speech",
      list: ["“One Eva Smith has gone – but there are millions and millions and millions of Eva Smiths and John Smiths still left with us”.",
             "“We are members of one body. We are responsible for each other.”",
             "A warning: if people won’t learn that lesson, “they will be taught it in fire and blood and anguish” – to a 1945 audience, a clear reference to the **two world wars**."] },
    { h: "Eva Smith / Daisy Renton",
      list: ["Eva **never appears on stage**. We only hear about her – and only the Inspector (and the audience) “see” her through the photograph.",
             "Her name: **Eva** (Eve, the first woman – every woman) **Smith** (the commonest surname – every working person). She represents the **working class**, especially working women.",
             "She is presented sympathetically: pretty, lively, with principles – she leads a strike and refuses stolen money.",
             "We can’t be sure it is the same girl each time – which shows that **any** of these actions could destroy someone."] },
    { h: "Priestley’s methods",
      list: ["**Lighting**: at first “pink and intimate”; when the Inspector arrives it becomes “brighter and harder” – like an interrogation lamp, exposing the truth.",
             "**Sound**: the doorbell (“a sharp ring”) interrupts Birling’s selfish speech; the telephone rings at the end.",
             "**Exits and entrances** create suspense (Gerald walks out; Eric returns at the worst moment)."] }
  ],
  people: [
    { name: "Inspector Goole", icon: "🕵️", role: "A mysterious police inspector who questions the family about Eva’s death.", why: "Priestley’s mouthpiece; his name suggests a ghost; he delivers the message of shared responsibility." },
    { name: "Eva Smith", icon: "🕯️", role: "A young working-class woman who dies after swallowing disinfectant.", why: "Never seen on stage; her name suggests she represents all working people." },
    { name: "Daisy Renton", icon: "🌼", role: "The name Eva takes after losing her job at Milwards.", why: "Gerald and Eric know her by this name." },
    { name: "Edna", icon: "🧹", role: "The Birlings’ maid.", why: "A silent reminder of the working class serving the family." }
  ],
  quotes: [
    { t: "an impression of massiveness, solidity and purposefulness", who: "Stage directions", where: "Act 1, the Inspector enters", note: "He is a powerful, determined presence.", gap: "purposefulness" },
    { t: "Public men, Mr Birling, have responsibilities as well as privileges.", who: "The Inspector", where: "Act 2", note: "Status brings duty, not just benefits.", gap: "privileges" },
    { t: "millions and millions and millions of Eva Smiths and John Smiths", who: "The Inspector", where: "Act 3", note: "Eva stands for every working person.", gap: "millions" },
    { t: "We are members of one body. We are responsible for each other.", who: "The Inspector", where: "Act 3", note: "The play’s central message.", gap: "responsible" },
    { t: "fire and blood and anguish", who: "The Inspector", where: "Act 3", note: "A prophecy of the world wars.", gap: "blood" },
    { t: "pink and intimate", who: "Stage directions", where: "Act 1, the lighting", note: "Cosy and rosy – the family’s comfortable illusion, soon replaced by “brighter and harder” light.", gap: "pink" }
  ],
  cards: [
    { q: "What does the name “Goole” suggest?", a: "Ghoul – a ghost or spirit." },
    { q: "How does the lighting change when the Inspector arrives?", a: "From “pink and intimate” to “brighter and harder”." },
    { q: "How does the Inspector control the questioning?", a: "One person and one line of enquiry at a time; one photograph at a time; he interrupts." },
    { q: "What does the name Eva Smith suggest?", a: "Eva (Eve) – every woman; Smith – every working person." },
    { q: "Does Eva appear on stage?", a: "No – she is only described." },
    { q: "What is the Inspector’s main message?", a: "“We are members of one body. We are responsible for each other.”" },
    { q: "What does “fire and blood and anguish” refer to?", a: "The coming world wars, known to the 1945 audience." },
    { q: "What is a “mouthpiece”?", a: "A character who speaks the writer’s own views." }
  ],
  quiz: [
    { q: "What does the change in lighting suggest?", options: ["The truth is about to be exposed", "It is getting late", "The bulbs need changing", "The family is happy"], answer: 0, explain: "Brighter, harder light – like an interrogation." },
    { q: "Why does Eva never appear on stage?", options: ["She can stand for all working people, and the audience must imagine her", "The actor was ill", "She isn’t important", "She is in the next room"], answer: 0, explain: "She represents the millions of “Eva Smiths”." },
    { q: "When does the Inspector arrive?", options: ["Just as Birling says a man should look after himself", "At the start of Act 2", "After Eric confesses", "At the very end"], answer: 0, explain: "The doorbell interrupts his selfish speech." },
    { type: "tf", q: "Gerald discovers there is no Inspector Goole in the police.", answer: true, explain: "This makes the Inspector’s identity a mystery." },
    { q: "The Inspector says “Public men… have responsibilities as well as privileges” to…", options: ["Mr Birling", "Eric", "Edna", "Sheila"], answer: 0, explain: "He refuses to be impressed by Birling’s status." },
    { type: "match", q: "Match the method to its effect.", pairs: [["Lighting", "exposes the truth"], ["Doorbell", "interrupts Birling’s selfish speech"], ["Telephone at the end", "the cycle begins again"], ["The name Goole", "suggests a ghost"]], explain: "Priestley’s dramatic methods." }
  ],
  exam: [
    { q: "**How does Priestley present the Inspector as a powerful figure?** (Open book.)", marks: 30, check: true,
      points: ["Stage directions: “massiveness, solidity and purposefulness”", "Entrance timing – interrupts Birling’s selfish speech; lighting change", "Controls the questioning – one line of enquiry at a time; photograph", "Interrupts and isn’t impressed by status (“Public men… responsibilities as well as privileges”)", "Seems to know everything – mysterious, possibly supernatural (Goole/ghoul)", "Final speech – “members of one body”, “fire and blood and anguish”", "Effect on Sheila and Eric vs the older Birlings", "Priestley’s purpose: mouthpiece for socialist message", "Methods analysed throughout (AO2)"],
      model: "A strong answer shows how Priestley builds the Inspector’s power through stage directions (“massiveness, solidity and purposefulness”), staging (the lighting becomes “brighter and harder”), the way he controls the enquiry and interrupts, and his mysterious identity. It ends with the final speech as Priestley’s message and its effect on the different generations." }
  ],
  essays: [],
  words: [
    { w: "conscience", syl: "con-science", say: "con, shunce", def: "Your inner sense of right and wrong.", tip: "**con** + **science**." },
    { w: "interrogation", syl: "in-ter-ro-ga-tion", say: "in, terr, uh, gay, shun", def: "Close, forceful questioning.", tip: "Double **rr**." },
    { w: "mouthpiece", syl: "mouth-piece", say: "mouth, peace", def: "A character who speaks the writer’s views.", tip: "**mouth** + **piece**." },
    { w: "supernatural", syl: "su-per-nat-u-ral", say: "soo, per, nat, yer, ul", def: "Beyond the natural world.", tip: "**super** + **natural**." }
  ]
});

/* ---------------------------------------------------------------- themes and context */
secs.push({
  id: "g-aic-themes", group: G, icon: "🤝", title: "An Inspector Calls: themes and context",
  notes: [
    { h: "Priestley and 1945",
      list: ["**J B Priestley** (1894–1984) was from Bradford. He fought in the **First World War** and was a **socialist**.",
             "During the Second World War his BBC radio talks, the **Postscripts** (1940), were hugely popular and argued for a fairer Britain after the war.",
             "He wrote the play in **1945**. That year, **Labour** won a landslide election and began building the **welfare state** (the NHS followed in 1948).",
             "Setting the play in **1912** lets the 1945 audience see the Birlings with **hindsight**: their world led to two world wars."],
      tip: "This essay is marked on AO1 and AO2, so use context only to explain Priestley’s **purpose** – a sentence, not a history lesson." },
    { h: "Theme: responsibility",
      list: ["The central theme. Each character contributed to Eva’s death; none broke the law, but all are **morally responsible**.",
             "Birling’s view – “look after himself and his own” – versus the Inspector’s – “We are responsible for each other.”",
             "Who accepts responsibility (Sheila, Eric) and who doesn’t (Mr and Mrs Birling, Gerald) shows Priestley’s hope and his warning."] },
    { h: "Theme: social class",
      list: ["In 1912, a huge gap divided the rich from the poor. There was no welfare state; unemployed workers like Eva had very little help.",
             "The upper and middle classes use the working class: as cheap labour (Birling), as a target for spite (Sheila), for pleasure (Gerald, Eric), as “undeserving” poor (Mrs Birling).",
             "Mrs Birling’s “Girls of that class” and her social status over her husband show the snobbery of the class system."] },
    { h: "Theme: gender",
      list: ["Women in 1912 couldn’t vote (the suffragettes were campaigning). Working-class women like Eva were very vulnerable.",
             "Mr Birling and Gerald see women as decorative or as possessions; Sheila is expected to be obedient and naive.",
             "Sheila’s growing independence (returning the ring) challenges these expectations."] },
    { h: "Theme: age and generations",
      list: ["The **younger generation** (Sheila, Eric) learns and changes; the **older generation** (Mr and Mrs Birling) is too set in its ways.",
             "The Inspector says “the young ones” are more impressionable. Priestley puts his hope for a better society in the young.",
             "Gerald, at about thirty, sits between them – and chooses the older side."] },
    { h: "Genre and form",
      list: ["A **detective thriller** (a “whodunit”) – but everyone did it.",
             "A **morality play**: a play that teaches a moral lesson, with characters who stand for sins (pride, envy, lust, greed…).",
             "A **“well-made play”**: tightly built, one set, building to a climax – with a twist at the end."] }
  ],
  quotes: [
    { t: "We are members of one body. We are responsible for each other.", who: "The Inspector", where: "Act 3", note: "Responsibility – the heart of Priestley’s socialism.", gap: "members" },
    { t: "a man has to mind his own business and look after himself and his own", who: "Mr Birling", where: "Act 1", note: "Capitalist individualism.", gap: "himself" },
    { t: "Girls of that class", who: "Mrs Birling", where: "about Eva Smith", note: "Class prejudice.", gap: "Girls" },
    { t: "It’s better to ask for the earth than to take it.", who: "The Inspector", where: "Act 1", note: "Defends the striking workers – asking for fair wages vs the rich taking everything.", gap: "earth" },
    { t: "we’ll have to share our guilt", who: "The Inspector", where: "Act 1", note: "Responsibility is shared.", gap: "guilt" }
  ],
  cards: [
    { q: "When did Priestley write An Inspector Calls?", a: "1945." },
    { q: "What political views did Priestley hold?", a: "Socialist – he believed in shared responsibility and a fairer society." },
    { q: "What happened in the 1945 general election?", a: "Labour won a landslide and began building the welfare state." },
    { q: "Why set the play in 1912?", a: "The 1945 audience knows what followed (Titanic, two world wars), so they can judge the Birlings with hindsight." },
    { q: "What were Priestley’s BBC radio talks called?", a: "The Postscripts (1940)." },
    { q: "What is a morality play?", a: "A play that teaches a moral lesson, often with characters representing sins." },
    { q: "Which generation does Priestley put his hope in?", a: "The younger generation – Sheila and Eric." },
    { q: "Could women vote in 1912?", a: "No – the suffragettes were campaigning for the vote." }
  ],
  quiz: [
    { q: "What is the central theme of the play?", options: ["Responsibility", "Romance", "Revenge", "Ambition"], answer: 0, explain: "“We are responsible for each other.”" },
    { q: "Why would a 1945 audience find Birling’s views especially foolish?", options: ["They had lived through two world wars", "They liked the Titanic", "They were all businessmen", "They had never heard of Germany"], answer: 0, explain: "Hindsight reveals how wrong he was." },
    { type: "tf", q: "Priestley was a supporter of selfish capitalism like Mr Birling.", answer: false, explain: "He was a socialist; Birling represents what he opposed." },
    { q: "Which characters represent the older generation that won’t change?", options: ["Mr and Mrs Birling", "Sheila and Eric", "Eva and Edna", "The Inspector and Eric"], answer: 0, explain: "They’re relieved at the end, not changed." },
    { type: "match", q: "Match the theme to a moment.", pairs: [["Class", "“Girls of that class”"], ["Gender", "Sheila returns the ring"], ["Age", "Sheila and Eric change; their parents don’t"], ["Responsibility", "“members of one body”"]], explain: "Themes link to key moments." },
    { q: "The play is like a detective story, except that…", options: ["everyone is guilty", "there is no Inspector", "no one dies", "it is set in London"], answer: 0, explain: "Each family member played a part." }
  ],
  exam: [
    { q: "**How does Priestley explore the theme of responsibility in An Inspector Calls?** (Open book.)", marks: 30, check: true,
      points: ["Birling’s individualism – “look after himself and his own”, “community and all that nonsense”", "The Inspector’s message – “members of one body”, “responsible for each other”", "The chain structure – each character shares the blame", "Sheila and Eric accept responsibility; the older Birlings and Gerald don’t", "Mrs Birling – “She had only herself to blame”", "Methods: dramatic irony, stage directions, entrances, final twist", "The final phone call – a second chance to take responsibility", "Priestley’s purpose: a fairer society after 1945 (briefly)", "Clear argument and personal response (AO1)"],
      model: "A strong answer contrasts Birling’s selfish individualism with the Inspector’s “We are members of one body”, shows how the chain structure spreads responsibility across every character, and compares the generations’ responses. It analyses Priestley’s methods (dramatic irony, the doorbell interrupting Birling, the cyclical ending) and links them to his purpose." }
  ],
  essays: [
    { q: "How does Priestley present the differences between the older and younger generations?", badge: "Paper 2 · Section A",
      paras: [
        { label: "Paragraph 1: the older generation",
          point: ["Priestley presents the older generation as stubborn and unwilling to accept responsibility.", "Mr and Mrs Birling are married.", "Mrs Birling is older than Sheila."],
          evidence: ["Mrs Birling insists Eva “had only herself to blame”.", "Mrs Birling is in Act 2.", "The Birlings have a maid called Edna."],
          explain: ["Her refusal to accept any blame shows how class prejudice blinds her – Priestley shows the older generation as fixed in selfish attitudes.", "This shows she is Mrs Birling.", "So the family was rich."] },
        { label: "Paragraph 2: the younger generation",
          point: ["In contrast, Sheila and Eric listen, feel guilt and change.", "Sheila and Eric are brother and sister.", "Eric drinks a lot."],
          evidence: ["Sheila: “I’ll never, never do it again to anybody” and “these girls aren’t cheap labour – they’re people”.", "Sheila is engaged to Gerald.", "Eric works for his father."],
          explain: ["The repetition of “never” shows real remorse, and calling the workers “people” shows she now sees them as human – Priestley’s hope lies with the young.", "This means Sheila is younger.", "So Sheila likes Gerald."] },
        { label: "Paragraph 3: the ending",
          point: ["The ending shows the gap clearly and challenges the audience to choose a side.", "The play has three acts.", "The play ends at night."],
          evidence: ["When the hoax is suspected, Mr Birling mocks “the famous younger generation”, but Sheila and Eric refuse to forget; then the phone rings.", "The Inspector leaves the house.", "Gerald goes for a walk."],
          explain: ["The parents’ relief shows they have learned nothing, so the final phone call seems like a punishment and a second chance – Priestley wants his 1945 audience to act like Sheila, not her parents.", "This shows the phone was working.", "So the family stays at home."] }],
      conclusion: "Priestley contrasts an older generation that clings to selfish values with a younger generation that learns responsibility, placing his hope for a fairer society in the young.",
      model: "Priestley presents the older generation as unwilling to accept responsibility. Mrs Birling insists that Eva “had only herself to blame”, which shows how class prejudice blinds her to her own cruelty.\nIn contrast, Sheila and Eric listen and change. Sheila promises “I’ll never, never do it again to anybody”, and the repetition of “never” shows real remorse. When she says “these girls aren’t cheap labour – they’re people”, she sees the workers as human beings for the first time.\nThe ending makes the difference stark. When the older Birlings think the Inspector was a hoax, they are simply relieved and mock their children, but Sheila and Eric refuse to forget what they have learned. The final phone call then seems both a punishment and a second chance. Priestley, writing in 1945 as Britain was building a fairer society, wants his audience to be like Sheila and Eric – and places his hope in the young." }
  ],
  words: [
    { w: "socialism", syl: "so-cial-ism", say: "so, shul, izm", def: "The belief that society should share wealth and care for everyone.", tip: "**social** + **ism**." },
    { w: "capitalism", syl: "cap-i-tal-ism", say: "cap, ih, tul, izm", def: "An economic system based on private ownership and profit.", tip: "**capital** + **ism**." },
    { w: "generation", syl: "gen-er-a-tion", say: "jen, er, ay, shun", def: "People born around the same time.", tip: "**gener** + **ation**." },
    { w: "hindsight", syl: "hind-sight", say: "hined, site", def: "Understanding something after it has happened.", tip: "**hind** (behind) + **sight**." }
  ]
});

})(window.SUBJECT.parts[1].sections);
