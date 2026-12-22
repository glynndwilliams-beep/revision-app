# Revision app

One **Revision** app with a landing page that lists the available subjects. It works offline and is added to the iPad Home Screen as a single icon. No App Store, accounts or tracking. Progress is saved only on the iPad.

| Folder / file | What it is |
|---|---|
| `index.html` | The landing page. It shows only the subjects listed in `shared/subjects.js`, with progress for each |
| `biology/` | Biology: 10 Year 9 (KS3) topics and 25 IGCSE topics covering the whole Edexcel International GCSE Biology (4BI1) specification. Every topic has a bank of **20 exam questions** with mark schemes, some set out as multi-part exam questions; the **Exam Qs** tab shows 3 at a time at random, like Chemistry (`examPick` in `biology/subject.js`, extra questions in `biology/content/more-*.js`) |
| `chemistry/` | Chemistry: 10 Year 9 (KS3) topics and all 28 IGCSE topics (Edexcel International GCSE Chemistry, 4CH1). Every topic (Year 9 and IGCSE) has a bank of **20 exam questions** with mark schemes, including longer exam-style ones set out like Paper 1C and 2C (a stem, then parts (a), (b)(i)…). The **Exam Qs** tab shows 3 at a time, picked at random (ones not yet tried first), with a button for 3 more (`examPick` in `chemistry/subject.js`). The extra questions are in `chemistry/content/exam-*.js` and `more-*.js` |
| `english/` | English Literature: 10 Year 9 (KS3) topics (techniques, poetry, writing about literature, unseen poems, Shakespeare, war poetry, novels, Gothic, drama, context) and 20 IGCSE topics for Edexcel International GCSE English Literature (4ET1): the exam, unseen poetry, comparing poems, all 16 Anthology poems, **Things Fall Apart**, **An Inspector Calls** and **Macbeth** |
| `englang/` | English Language: 10 Year 9 (KS3) topics (finding information, inference, language in non-fiction, structure, comparing; sentences and punctuation, spelling, writing to persuade, describe and narrate) and 16 IGCSE topics for Edexcel International GCSE English Language A (4EA1): the exam, every Paper 1 reading question, the 10 Anthology non-fiction texts, transactional writing, the Paper 2 essay, the 10 Anthology poems and stories, imaginative writing, and accuracy |
| `geography/` | Geography: 15 Year 9 (KS3) topics in three groups, following the National Curriculum: skills and places (map skills and fieldwork, Africa and Asia), physical geography (earthquakes and volcanoes, rocks and soil, rivers, coasts, glaciers, weather, climate change, ecosystems) and human geography (population, cities, development, jobs and globalisation, energy, food and water). Every topic has a bank of **20 exam questions** with mark schemes, shown 3 at a time at random (`examPick` in `geography/subject.js`, questions in `geography/content/exam-ks3-*.js`) |
| `german/` | German: 11 Year 9 (KS3) topics (me and my family, home, school, free time, food, holidays, and five grammar topics) and 20 IGCSE topics for Cambridge IGCSE (9–1) German (7159): the four papers, the five topic areas (everyday activities; personal and social life; the world around us; the world of work; the international world), grammar for top grades, and listening, reading, speaking and writing skills. Grammar and vocabulary **Practice** drills, including 🎧 listening questions, are made up fresh every time |
| `history/` | History: 16 KS3 topics, with the 20th century first |
| `latin/` | Latin: 14 Year 9 (KS3) topics following the grammar of *Latin to GCSE*, plus 17 GCSE topics for OCR Latin (J282) – the Language paper (forms, constructions, vocabulary, exam technique) and the set-text skills (style features, the 8- and 10-mark questions, Vergil's Aeneid) |
| `maths/` | Maths: 21 Year 9 (KS3) topics, plus 30 IGCSE topics for Edexcel International GCSE Maths A (4MA1, Higher) – number, algebra, sequences/functions/graphs/calculus, geometry and vectors, statistics and probability. Each topic has spec codes, notes, endless generated practice with diagrams, flashcards, a quiz, exam questions and key words. Every topic has a bank of **20 exam questions** with mark schemes, shown 3 at a time at random, like Chemistry (`examPick` in `maths/subject.js`, extra questions in `maths/content/more-*.js`) |
| `physics/` | Physics: 11 Year 9 (KS3) topics, plus 28 IGCSE topics for Edexcel International GCSE Physics (4PH1), starting with **Equations to learn** (there is no equation sheet in the exam). Paper 2-only content and practicals are labelled. Most topics have **Practice** calculations made up fresh every time, with units. Every topic has a bank of **20 exam questions** with mark schemes, shown 3 at a time at random, like Chemistry (`examPick` in `physics/subject.js`, extra questions in `physics/content/more-*.js`) |
| `timetable/` | The revision timetable: `plan.js` has the planning rules, `timetable.js` the screens |
| `*/content/` | Each subject's topic content (notes, flashcards, quizzes and so on) |
| `shared/` | The engine and styles every subject uses, plus `subjects.js` (the list of subjects on the landing page) |
| `sw.js` | Offline support for the whole app |

---

## Getting it onto the iPad

The iPad needs to load the app from a web address once. After that it works offline. The app is hosted free on **GitHub Pages**. This folder is already a git repository with everything committed, ready to upload.

### 1. Put the folder online (once, on this PC)

The repository is **https://github.com/glynndwilliams-beep/revision-app** (this folder pushes to it).

1. Free GitHub Pages needs a **public** repository: on GitHub open the repository → **Settings → General → Danger Zone → Change visibility → Public**.
2. (Already done.) This folder is linked to the repository and pushed.
3. On GitHub, open the repository → **Settings → Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the page shows the address, `https://glynndwilliams-beep.github.io/revision-app/`.

The site is public. It contains only revision content and no personal information, and his progress never leaves the iPad. **The exam papers are not in it**: they are Pearson's and OCR's, so the app links to them on the exam boards' websites (`.gitignore` keeps any downloaded PDFs out of the repository).

(Netlify Drop also works: drag the folder onto https://app.netlify.com/drop.)

### 2. Add Revision to his Home Screen (on the iPad)

1. Open **Safari**. It has to be Safari, not Chrome.
2. Go to your web address (the main address – not `/chemistry/`).
3. Tap the **Share** button (the square with an arrow pointing up), then **Add to Home Screen**, then **Add**.
4. From now on, always open it **from the Revision icon**. It opens full-screen on the subject list, and works without Wi-Fi.

> **Important:** on iPad, the Home Screen app keeps its own progress, separate from Safari. If he sometimes uses the icon and sometimes a Safari tab, his progress will be split between the two. Stick to the icon.

### 3. Make the read-aloud voice sound better (recommended)

The 🔊 buttons use the iPad's built-in voices. The default voice is fine, but the enhanced voices sound much more natural:

**Settings → Accessibility → Spoken Content → Voices → English → English (UK)**. Download a voice marked **Enhanced** or **Premium**, e.g. *Serena* or *Daniel*. Then choose it in the app under **⚙️ Settings → Reading voice**.

For **German**, also download a German voice: **Settings → Accessibility → Spoken Content → Voices → German** (e.g. *Anna* Enhanced). The German app reads German words and sentences with it, and English with the English voice; choose it under **⚙️ Settings → German voice** in the German app.

---

## Updating it later

When new content or subjects are added:

1. In PowerShell, in this `Revision` folder:
   ```
   git add -A
   git commit -m "Update"
   git push
   ```
   GitHub Pages republishes the site within a minute or two.
2. The next time the iPad opens the app with internet, it picks up the new version automatically. His progress is kept.

---

## Using it

- **Landing page**: one card per subject, showing how many topics he has started and when he last revised. Only subjects that are ready are shown.
- **Inside a subject**: tap **‹ All subjects** to go back to the landing page. Settings (tints, text size, voice) are shared by all subjects.
- **Topics** show a progress bar and a level (Not started → Started → Getting there → Strong).

### 📅 Revision timetable (all subjects)
- On the landing page. He picks a subject, ticks the topics he needs, and does the same for each subject. Year 9 topics are listed first; IGCSE and GCSE topics are in a fold-out list underneath.
- The app fills in the weeks: 2 sessions of 30 minutes on school nights, 3 of 45 minutes on weekend days and 4 of 45 minutes on half-term weekdays. Subjects get equal shares. If there are more topics than sessions, it offers to put two short topics from one subject together.
- The timetable shows a week at a time. Tapping a topic opens its **Make notes** tab, or **Notes** if it has none. He ticks each session when it's done. **Move sessions** swaps any two, and missed ones wait under **Still to do** with a *Move to next gap* button.
- **🔒 Dates** (parent PIN, the same one as the guided session plans): half term, start date, each subject's exam date, days off, and the number and length of sessions. The first dates are a guess from the late May bank holiday. A subject stops the day before its exam. Without exam dates the timetable ends on the Sunday after half term.
- After adding or renaming topics, run `python tools/topics/build.py` to update the list it uses (`shared/topics.js`).

### Activities in every subject
- 📖 **Notes**: short cards, with diagrams in Chemistry. Every card has a 🔊 read-aloud button.
- 🃏 **Flashcards**: tap *Show answer*, then *Got it* or *Not yet*. Cards he doesn't know come back sooner, and known cards come back after 1, 3, 7 and 14 days.
- ✅ **Quiz**: tap-to-answer questions (multiple choice, true/false, matching). There's an explanation after every answer, and questions he got wrong last time come up first.
- 🔤 **Key words**: tricky spellings broken into coloured chunks, with *Say* and *Chunks* audio. *Spelling practice* uses Look → Say → Cover → Write → Check.
- 🔀 **Mix topics together**: tick the topics on his exam list, then do a mixed quiz, mixed flashcards or (in History) a mixed timeline.

### Extra in Biology, Chemistry, Physics, Maths and Geography
- ✏️ **Make notes** (Year 9 topics): helps him make his own page of notes **on paper**. He picks a page style (summary, questions and answers, or mind map). For each part of the topic he reads the notes, taps the facts worth keeping, and sees why each one is key or extra. Then he writes it down using sentence starters and key words he can copy. At the end he checks his page against the key facts and answers 5 questions from memory. Then he sees an example of the finished page, front and back, in the style he chose. The help fades by itself as he gets better (full help → some help → on his own), and the Progress page shows how he is doing. The content is in `content/make-ks3.js` in each subject's folder (the format is explained at the top of the Biology one), and any subject can use the same format.
- ✏️ **Draw and label** (guided sessions in Biology, Chemistry, Physics and Geography, and the Make notes tab, where the pictures go on the back of his page): he looks at a picture, hides it, draws and labels it **on paper** from memory, then ticks the labels he got. Help is there if he is stuck: the picture with numbers instead of labels, and the words to copy. A picture with a missed label in a guided session comes back in review sessions. The pictures for each topic are in `content/draw-ks3.js` in each subject's folder, and `draw` in the `guided` part of `subject.js` sets how many each session has.

### Extra in Chemistry
- 📝 **Exam Qs**: GCSE-style questions with a mark scheme he ticks off.
- **IGCSE topics** use the Edexcel 4CH1 specification's codes. Purple **Paper 2** labels mark content examined only on Paper 2. Whole topics that are Paper 2 only: 1(h), 1(i), 2(e), 4(e), 4(f) and 4(g). Orange **Practical** labels mark required practicals.

### Extra in Biology
- 📝 **Exam Qs** with mark schemes, as in Chemistry.
- **IGCSE topics** use the Edexcel 4BI1 specification's codes. Some large sub-topics are split into two or three sections that share a code (e.g. three 2(h) Transport sections). Purple **Paper 2** labels mark the specification's "B" statements; **5(d) Cloning** is Paper 2 only. Orange **Practical** labels mark required practicals.

### Extra in Geography
- 📝 **Exam Qs** with mark schemes, as in Chemistry.
- The topics cover the Key Stage 3 National Curriculum, not one school's own order. Check them against his topic list from school. There are no GCSE topics yet.

### Extra in History
- 👥 **People**: the key people for the topic, with a *Test me on these people* quiz.
- 🗓️ **Timeline**: the key events in date order, plus a *Put events in order* game.
- 📜 **Sources**: real historical sources (described or briefly quoted) with questions about content, origin and purpose, plus a model answer. Sources marked "written for this app" are summaries written to practise skills, not genuine documents.
- ✍️ **Essays**: an essay planner for "Explain why…" and "How far do you agree…" questions. He builds each paragraph by tapping the best **Point**, **Evidence** and **Explanation**, then sees a model answer and writes it out on paper.

### Extra in Latin
- 🎯 **Practice**: grammar drills **made up fresh every time** from a built-in Latin grammar: "Which case is *puellarum*?", "What does *portabant* mean?", "Which form of *bonus* agrees with *regem*?", passives, deponents, participles, subjunctives, indirect statement, vocabulary and derivations. Tap-to-answer, with a hint and then the full explanation.
- 📝 **Exam Qs**: OCR-style translation, comprehension, grammar and English-to-Latin questions with mark schemes, plus 8-mark and 10-mark literature questions.
- Abingdon's GCSE Latin is **OCR J282**: Language (01), a Prose set text (03) and a Verse set text (05, usually Vergil's Aeneid). The set texts change from year to year, so the literature topics teach the skills and the Aeneid background rather than one particular passage. The vocabulary drills cover common words – the full OCR Defined Vocabulary List from school is the master list.
- Latin is written without long marks (macrons), as on the OCR papers. The 🔊 buttons read Latin with the English voice, so the pronunciation of Latin words is only approximate.

### Extra in Maths
- 🧮 **Practice**: questions that are **made up fresh every time**, so he can practise as much as he likes. He types the answer on a big on-screen keypad (no iPad keyboard popping up). A wrong answer gets a gentle "have another go" and a hint; a second wrong answer shows the full worked method. Each round is 10 questions, and he can practise one skill or all the skills in a topic. Answers that are right but not finished (such as 6/8 instead of 3/4, or 4(2x − 3) when asked to expand) get a nudge rather than a cross. In IGCSE practice the keypad also has √ and π, and surds must be fully simplified (6√2, not √72).
- Diagrams (angles, shapes, graphs, triangles) are drawn fresh for each question.
- 📝 **Exam Qs** with mark schemes, and the **Mix topics together** page also offers **Mixed practice** across topics.
- Abingdon's GCSE Maths is Edexcel International GCSE (4MA1). These topics follow the Year 9 Key Stage 3 curriculum, which leads into it. Have paper, a pencil and a calculator handy.

### Extra in English Literature
- Abingdon's GCSE is **Edexcel International GCSE English Literature (4ET1)**: Paper 1 (unseen poem, comparing two Anthology poems, *Things Fall Apart* – closed book) and Paper 2 (*An Inspector Calls* and *Macbeth* – open book), from the school's 2025 curriculum booklet and the August 2025 specification.
- 💬 **Quotes**: short key quotations with who says them and why they matter, and a *Test me* button (fill the gap, or who says it?). Especially important for *Things Fall Apart*, which is closed book.
- 🎭 **Characters** (in poem topics, **Poems**), 🧭 **Plot** (put the events in story order), 🔍 **Extracts** (full passages from Macbeth and out-of-copyright poems, with questions and a model answer) and ✍️ **Essays** (an essay planner: pick the best point, quotation and analysis).
- 📝 **Exam Qs** include full essay questions. Essays are marked in levels, so for those he ticks the ideas he covered rather than counting marks.
- *An Inspector Calls*, *Things Fall Apart* and most of the modern poems are still in copyright, so the app quotes them only briefly – he needs his own copies. In the exam the Anthology poems are printed in a booklet, and the two plays are open book.

### Extra in English Language
- Abingdon's GCSE is **Edexcel International GCSE English Language A (4EA1)**, examined route: Paper 1 (unseen and Anthology non-fiction, then transactional writing) and Paper 2 (an essay on an Anthology poem or story, then imaginative writing), from the school's 2025 curriculum booklet and the specification.
- 📄 **Texts** (the Anthology texts in each topic, with *Test me*), 💬 **Quotes**, 🔍 **Reading** (practice texts with questions and a model answer – written for the app, or out of copyright like *Disabled* and *The Story of an Hour*) and 🧩 **Plan** (pick the best point, evidence and explanation).
- Writing tasks are in 📝 **Exam Qs**: he writes on paper, then ticks off the checklist of what a top answer includes.
- Most Anthology texts are still in copyright, so the app quotes them only briefly. The exam prints the text, so he doesn't need to learn quotations by heart – but he should read all twenty texts in his own Anthology.

### Extra in German
- Abingdon's GCSE is **Cambridge IGCSE (9–1) German (7159)**, from the school's 2025 curriculum booklet. He sits it in 2029, so the app follows the syllabus for 2028–2030: Listening, Reading, Speaking (role play and two conversations) and Writing (a form, 80–90 words, and 130–140 words), 25% each.
- German in the app is shown in **colour** and read aloud by a **German voice** (English by the English voice), so he hears how every word and sentence sounds.
- 🎯 **Practice**: verb forms, haben or sein, the perfect, imperfect, future and conditional, der/die/das, cases, adjective endings, word order, plus vocabulary and 🎧 **listening** questions (numbers, times, words) – made up fresh every time.
- 🔤 **Key words**: the spelling practice is dictation – he hears the German word and types it. «ae», «oe», «ue» and «ss» are accepted for ä, ö, ü and ß, and a missing capital letter is pointed out.
- 🗣️ **Speaking & writing**: role plays, conversation questions and writing tasks with a model answer and a checklist of what earns marks.
- There are **no past papers** for German: Cambridge only gives them to schools. His teachers will have them.

### Past papers (Biology, Chemistry, Physics, Maths, Latin, English Literature and English Language)
- 🗂️ **Past papers** button on the IGCSE/GCSE topic list: every free past paper and mark scheme from the exam board, newest first (Pearson Edexcel 4BI1, 4CH1, 4PH1 and 4MA1 Higher since 2019; 4ET1 and 4EA1 since 2018; OCR J282 Language since 2021). Papers from the last 12 months are teacher-only, so they appear about a year after the exam.
- **Past tab** in each topic: the real past-paper questions on that topic from the June papers 2019–2025 (there was no June 2020 exam), with the question number, marks and the page to turn to, plus buttons for the question paper and the mark scheme. He answers on paper, marks it, and ticks the question off; the Progress page shows how many he has done.
- The papers are **not copied into the app** (they belong to Pearson and OCR): the buttons open them on the exam board's website, so they need the internet. On the iPad they open in Safari's PDF viewer; tap **Done** to go back to the app. Swipe to the page number shown, because Safari opens a PDF at page 1. (The app can't show or save the papers itself: the exam boards' websites don't let other websites load their PDFs.)
- A question can be listed under more than one topic when it covers several. Latin language papers test all the grammar together, so they appear under *The Language paper*, *GCSE vocabulary* (derivations, English-to-Latin), and the grammar topics that the grammar question tested that year. English Literature questions are listed under the set text and the part of it they ask about (a character, a theme, the plot); each Anthology question is listed under *Comparing Anthology poems* and the poems it names, and Question 1 under *Unseen poetry*. June 2021 and 2022 had no Anthology section. English Language lists every series (January, June and November): Paper 1 questions go under the reading question and the Anthology text, the writing task under *Transactional writing*; Paper 2 Question 1 goes under the poem or story it is on, and the writing tasks under *Imaginative writing*.
- How the topic lists were made, and how to add next year's papers: see `tools/pastpapers/README.txt`.

### For you
- ⚙️ **Settings**: background tint (cream, blue, green, yellow, pink, white, dark), text size, extra letter spacing, font, and voice speed.
- 📊 **Progress**: days revised in the last fortnight, and for each topic the flashcards known, best quiz score, exam marks or timeline and essay scores, and spellings. It also lists the quiz questions to go over together and the spellings still to practise.

---

## Adding another subject

1. Make a new folder (e.g. `biology/`) with `index.html`, `subject.js` and `content/` files, following `history/` as the model.
2. Add a line for it to `shared/subjects.js`. The landing page only shows subjects listed there.
3. Add its files to the `FILES` list in `sw.js` and change `VERSION` (e.g. `rev-v2`).

---

## Trying it on this PC

Double-clicking `index.html` opens it, but offline mode only works from a web address. To test properly, run this in the Revision folder and then open http://localhost:8765/:

```powershell
python .claude/devserver.py
```

(This is a normal local web server that also stops the browser caching old files while you test.)
