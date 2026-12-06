/* German – Year 9 (KS3), part 1: me and my world. «…» = German (shown in colour, read by the German voice). */
(function (secs) {
const D = window.DX;
const ME = "Me and my world";

/* ---------------------------------------------------------------- me and my family */
secs.push({
  id: "k-me", group: ME, icon: "👋", title: "Ich und meine Familie – me and my family",
  notes: [
    { h: "Saying hello and introducing yourself",
      list: ["«Hallo!» / «Guten Tag!» – Hello! «Tschüs!» / «Auf Wiedersehen!» – Bye!",
             "«Wie heißt du?» – What are you called? → «Ich heiße Tom.»",
             "«Wie alt bist du?» – How old are you? → «Ich bin vierzehn Jahre alt.»",
             "«Wo wohnst du?» – Where do you live? → «Ich wohne in Oxford, in England.»",
             "«Wann hast du Geburtstag?» – When is your birthday? → «Ich habe am zehnten Mai Geburtstag.»"],
      tip: "«du» = you to a friend or child. «Sie» (capital S) = polite you, to an adult you don’t know." },
    { h: "My family",
      list: ["«die Mutter» (mother), «der Vater» (father), «die Eltern» (parents)",
             "«der Bruder» (brother), «die Schwester» (sister), «die Geschwister» (brothers and sisters)",
             "«der Opa / Großvater», «die Oma / Großmutter», «der Onkel», «die Tante», «der Cousin», «die Cousine»",
             "«Ich habe einen Bruder und eine Schwester.» – I have a brother and a sister.",
             "«Ich bin Einzelkind.» – I am an only child."],
      tip: "After «ich habe», masculine «ein» becomes «einen»: «Ich habe einen Bruder.» (That is the accusative case.)" },
    { h: "Describing people",
      list: ["«Er ist groß / klein / schlank / sportlich / lustig / nett / faul / launisch.»",
             "«Sie hat blaue Augen und lange, braune Haare.» – She has blue eyes and long brown hair.",
             "«Er trägt eine Brille.» – He wears glasses.",
             "Little words make it better: «sehr» (very), «ziemlich» (quite), «ein bisschen» (a bit), «zu» (too).",
             "«Ich verstehe mich gut mit meiner Mutter.» – I get on well with my mum. «Mein Bruder geht mir auf die Nerven.» – My brother gets on my nerves."] },
    { h: "Two key verbs: sein and haben",
      list: ["**sein** (to be): «ich bin, du bist, er/sie ist, wir sind, ihr seid, sie/Sie sind»",
             "**haben** (to have): «ich habe, du hast, er/sie hat, wir haben, ihr habt, sie/Sie haben»",
             "Germans HAVE their age and birthday with different verbs from English: «Ich bin vierzehn» (I am 14), «Ich habe Geburtstag» (it’s my birthday)."] }
  ],
  cards: [
    { q: "How do you say: My name is Sam?", a: "«Ich heiße Sam.»" },
    { q: "How do you say: I am 14 years old?", a: "«Ich bin vierzehn Jahre alt.»" },
    { q: "What does «Ich bin Einzelkind» mean?", a: "I am an only child." },
    { q: "What are «die Geschwister»?", a: "Brothers and sisters (siblings)." },
    { q: "How do you say: I have a brother?", a: "«Ich habe einen Bruder.» (einen, not ein!)" },
    { q: "What does «Er geht mir auf die Nerven» mean?", a: "He gets on my nerves." },
    { q: "«du» or «Sie» to your teacher?", a: "«Sie» – the polite form for adults." },
    { q: "Give «sein» for ich, du, er.", a: "«ich bin, du bist, er ist»" },
    { q: "Give «haben» for ich, du, er.", a: "«ich habe, du hast, er hat»" },
    { q: "How do you say: She has green eyes?", a: "«Sie hat grüne Augen.»" }
  ],
  quiz: [
    { q: "«Wie alt bist du?» means…", options: ["How old are you?", "Where do you live?", "What are you called?", "How are you?"], answer: 0, explain: "«alt» = old." },
    { q: "Which is right?", options: ["«Ich habe einen Bruder.»", "«Ich habe ein Bruder.»", "«Ich bin einen Bruder.»", "«Ich habe eine Bruder.»"], answer: 0, explain: "«der Bruder» is masculine, and after «haben» «ein» becomes «einen»." },
    { q: "«Meine Schwester ist launisch.» What is she like?", options: ["moody", "lazy", "funny", "tall"], answer: 0, explain: "«launisch» = moody." },
    { q: "Which word means «quite»?", options: ["«ziemlich»", "«sehr»", "«zu»", "«nie»"], answer: 0, explain: "«ziemlich groß» = quite tall." },
    { type: "tf", q: "«Ich habe Geburtstag im Mai» uses «haben» because Germans ‘have’ their birthday.", answer: true, explain: "«Ich habe am zehnten Mai Geburtstag.»" },
    { type: "match", q: "Match the German to the English.", pairs: [["«die Eltern»", "parents"], ["«der Opa»", "grandad"], ["«die Tante»", "aunt"], ["«der Cousin»", "cousin (boy)"]], explain: "Learn each noun with der, die or das." },
    { q: "«Er trägt eine Brille.» means…", options: ["He wears glasses.", "He carries a bag.", "He has a beard.", "He is brave."], answer: 0, explain: "«die Brille» = glasses." }
  ],
  sources: [
    { title: "Lena stellt sich vor – Lena introduces herself", origin: "Written for this app.",
      text: "«Hallo! Ich heiße Lena und ich bin vierzehn Jahre alt. Ich wohne in Hamburg, im Norden von Deutschland. Ich habe einen Bruder, Felix. Er ist zwölf und ziemlich lustig, aber manchmal geht er mir auf die Nerven! Meine Mutter ist Ärztin und mein Vater ist Lehrer. Wir haben auch eine Katze. Sie heißt Mimi und sie ist sehr faul. Ich habe lange, blonde Haare und blaue Augen. Ich verstehe mich gut mit meiner Oma, weil sie immer Zeit für mich hat.»",
      questions: [
        { q: "Where does Lena live?", options: ["Hamburg, in the north of Germany", "Hamburg, in the south", "Berlin", "Munich"], answer: 0, explain: "«im Norden von Deutschland»." },
        { q: "What is Felix like?", options: ["Quite funny, but sometimes annoying", "Very lazy", "Always sad", "Very tall"], answer: 0, explain: "«ziemlich lustig, aber manchmal geht er mir auf die Nerven»." },
        { q: "What job does her mother do?", options: ["Doctor", "Teacher", "Nurse", "Vet"], answer: 0, explain: "«Ärztin» = doctor (female)." },
        { q: "Why does she get on well with her grandma?", options: ["She always has time for her", "She gives her money", "She lives with them", "She is funny"], answer: 0, explain: "«weil sie immer Zeit für mich hat»." }] }
  ],
  exam: [
    { q: "**Speaking:** answer out loud – «Wie heißt du? Wie alt bist du? Hast du Geschwister? Wie ist dein Bruder / deine Schwester / dein bester Freund?»", marks: 8, check: true,
      points: ["Name: «Ich heiße…»", "Age: «Ich bin … Jahre alt.»", "Family: «Ich habe einen Bruder / eine Schwester…» or «Ich bin Einzelkind.»", "A description with «ist» + adjectives", "A qualifier: «sehr», «ziemlich», «ein bisschen»", "Hair and eyes: «Er hat … Haare und … Augen.»", "An opinion: «Ich verstehe mich gut mit…»", "A reason with «weil» or «denn»"],
      model: "«Ich heiße Sam und ich bin vierzehn Jahre alt. Ich habe einen Bruder und eine Schwester. Mein Bruder heißt Jack. Er ist sechzehn und sehr sportlich. Er hat kurze, braune Haare und grüne Augen. Ich verstehe mich gut mit ihm, denn er ist lustig.»" },
    { q: "**Writing:** write 40–50 words about your family for a German penfriend.", marks: 10, check: true,
      points: ["Greeting: «Liebe…» / «Lieber…» or «Hallo…»", "Who is in your family", "At least two descriptions", "Correct «einen» after «ich habe» for masculine nouns", "One opinion with a reason", "A sign-off: «Bis bald!» / «Dein(e)…»"],
      model: "«Hallo Max! Ich heiße Sam. In meiner Familie gibt es vier Personen: meine Mutter, meinen Vater, meine Schwester und mich. Meine Schwester ist zehn. Sie ist klein und ein bisschen frech. Mein Vater ist sehr nett, aber er ist manchmal streng. Bis bald! Dein Sam»" }
  ],
  essays: [],
  practice: [
    { title: "Fill the gap: sein or haben", gen: () => D.present('sein') },
    { title: "Words: what does it mean?", gen: () => D.meaning(['k-me']) }
  ],
  words: [
    { w: "die Mutter", syl: "die Mut-ter", def: "mother", tip: "Like **mother** with a u." },
    { w: "der Vater", syl: "der Va-ter", def: "father", tip: "**V** sounds like f: “fah-ter”." },
    { w: "der Bruder", syl: "der Bru-der", def: "brother" },
    { w: "die Schwester", syl: "die Schwes-ter", def: "sister", tip: "**sch** = sh." },
    { w: "die Eltern", syl: "die El-tern", def: "parents", tip: "Always plural." },
    { w: "die Geschwister", syl: "die Ge-schwis-ter", def: "brothers and sisters", tip: "ge + schwister." },
    { w: "das Einzelkind", syl: "das Ein-zel-kind", def: "only child", tip: "**ein** (one) + **zel** + **Kind** (child)." },
    { w: "lustig", syl: "lus-tig", def: "funny", tip: "**-ig** sounds like “ish”." },
    { w: "launisch", syl: "lau-nisch", def: "moody", tip: "**au** = ow." },
    { w: "ziemlich", syl: "ziem-lich", def: "quite", tip: "**z** = ts, **ie** = ee." },
    { w: "die Augen", syl: "die Au-gen", def: "eyes", tip: "**Au** = ow: “ow-gen”." },
    { w: "die Haare", syl: "die Haa-re", def: "hair", tip: "Plural in German: «die Haare»." }
  ]
});

/* ---------------------------------------------------------------- where I live */
secs.push({
  id: "k-home", group: ME, icon: "🏡", title: "Wo ich wohne – where I live",
  notes: [
    { h: "My home",
      list: ["«Ich wohne in einem Haus / einer Wohnung.» – I live in a house / a flat.",
             "«Wir haben einen Garten, eine Küche, ein Wohnzimmer und drei Schlafzimmer.»",
             "«In meinem Zimmer gibt es ein Bett, einen Schrank und einen Schreibtisch.» – In my room there is a bed, a wardrobe and a desk.",
             "«Mein Zimmer ist klein, aber gemütlich.» – My room is small but cosy."],
      tip: "«es gibt» = there is / there are. It is followed by the accusative: «es gibt einen Park»." },
    { h: "My town",
      list: ["«Ich wohne in einer Stadt / einem Dorf / auf dem Land.» – in a town / a village / in the country.",
             "«In meiner Stadt gibt es ein Kino, einen Bahnhof, ein Schwimmbad und viele Geschäfte.»",
             "«Es gibt keinen Park.» – There isn’t a park. («kein» = no / not a)",
             "«Es gibt nicht viel für junge Leute.» – There’s not much for young people."] },
    { h: "Opinions",
      list: ["«Ich wohne gern hier, weil es ruhig ist.» – I like living here because it is quiet.",
             "«Ich finde meine Stadt laut / langweilig / schön / sauber / schmutzig.»",
             "«Es gefällt mir, weil…» – I like it because…",
             "After «weil» the verb goes to the END: «…weil es ruhig **ist**.»"] }
  ],
  cards: [
    { q: "What does «es gibt» mean?", a: "there is / there are" },
    { q: "How do you say: I live in a flat?", a: "«Ich wohne in einer Wohnung.»" },
    { q: "What is «das Dorf»?", a: "village" },
    { q: "How do you say: There isn't a cinema?", a: "«Es gibt kein Kino.»" },
    { q: "What does «gemütlich» mean?", a: "cosy" },
    { q: "Where does the verb go after «weil»?", a: "To the end: «weil es ruhig ist»." },
    { q: "What is «der Bahnhof»?", a: "the (train) station" },
    { q: "What is «das Schwimmbad»?", a: "the swimming pool" }
  ],
  quiz: [
    { q: "«In meiner Stadt gibt es keinen Park.» means…", options: ["There isn't a park in my town.", "There is a big park in my town.", "I like the park in my town.", "My town is a park."], answer: 0, explain: "«kein» = no / not a." },
    { q: "Which is right?", options: ["«Ich wohne gern hier, weil es ruhig ist.»", "«Ich wohne gern hier, weil es ist ruhig.»", "«Ich wohne gern hier, weil ist es ruhig.»", "«Ich wohne gern hier weil, es ruhig ist.»"], answer: 0, explain: "«weil» sends the verb to the end." },
    { q: "«die Küche» is…", options: ["the kitchen", "the cake", "the church", "the cushion"], answer: 0, explain: "«Kuchen» = cake; «Küche» = kitchen. Watch the ü!" },
    { type: "match", q: "Match the place.", pairs: [["«das Kino»", "cinema"], ["«der Bahnhof»", "station"], ["«das Geschäft»", "shop"], ["«die Kirche»", "church"]], explain: "Town words come up a lot in listening." },
    { type: "tf", q: "«laut» means quiet.", answer: false, explain: "«laut» = loud / noisy. «ruhig» = quiet." }
  ],
  sources: [
    { title: "Mein Zuhause – my home", origin: "Written for this app.",
      text: "«Ich heiße Jonas und ich wohne mit meiner Familie in einem kleinen Dorf in Bayern. Unser Haus ist alt, aber sehr gemütlich. Wir haben einen großen Garten, wo mein Hund gern spielt. Mein Zimmer ist ziemlich klein. Es gibt ein Bett, einen Schreibtisch und viele Bücher. Im Dorf gibt es eine Bäckerei und eine Kirche, aber es gibt kein Kino. Das finde ich langweilig! Später möchte ich in einer großen Stadt wohnen, weil es dort mehr für junge Leute gibt.»",
      questions: [
        { q: "What is Jonas's house like?", options: ["Old but very cosy", "New and modern", "Small and noisy", "Big and cold"], answer: 0, explain: "«alt, aber sehr gemütlich»." },
        { q: "What is in the village?", options: ["A bakery and a church", "A cinema and a church", "A swimming pool", "A station"], answer: 0, explain: "«eine Bäckerei und eine Kirche, aber… kein Kino»." },
        { q: "What does he find boring?", options: ["There is no cinema", "His room", "The garden", "His dog"], answer: 0, explain: "«Das finde ich langweilig!»" },
        { q: "Why would he like to live in a big town later?", options: ["There is more for young people there", "It is quieter", "His friends live there", "For work"], answer: 0, explain: "«weil es dort mehr für junge Leute gibt»." }] }
  ],
  exam: [
    { q: "**Writing:** describe your home and your town in 50–60 words. Say what you think of it and why.", marks: 10, check: true,
      points: ["House or flat: «Ich wohne in einem Haus / einer Wohnung»", "Rooms with «es gibt» + accusative", "Your bedroom", "Your town: what there is and isn't («kein»)", "An opinion with a reason («weil» + verb at the end)", "Qualifiers: «sehr», «ziemlich»"],
      model: "«Ich wohne in einem Haus in Oxford. Wir haben eine große Küche und einen Garten. Mein Zimmer ist klein, aber gemütlich. In Oxford gibt es viele Geschäfte und ein Kino, aber es gibt kein Eisstadion. Ich wohne gern hier, weil es nie langweilig ist.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['k-home']) },
    { title: "Join it with weil", gen: () => D.subordinate() }
  ],
  words: [
    { w: "das Haus", syl: "das Haus", def: "house", tip: "Sounds like “house”." },
    { w: "die Wohnung", syl: "die Woh-nung", def: "flat", tip: "**W** = v: “voh-nung”." },
    { w: "das Zimmer", syl: "das Zim-mer", def: "room", tip: "**Z** = ts." },
    { w: "die Küche", syl: "die Kü-che", def: "kitchen", tip: "**ü**: say “ee” with round lips." },
    { w: "der Garten", syl: "der Gar-ten", def: "garden" },
    { w: "die Stadt", syl: "die Stadt", def: "town", tip: "**dt** = t: “shtat”." },
    { w: "das Dorf", syl: "das Dorf", def: "village" },
    { w: "der Bahnhof", syl: "der Bahn-hof", def: "station", tip: "**Bahn** (railway) + **Hof** (yard)." },
    { w: "das Schwimmbad", syl: "das Schwimm-bad", def: "swimming pool", tip: "**schwimm** (swim) + **Bad** (bath)." },
    { w: "gemütlich", syl: "ge-müt-lich", def: "cosy" },
    { w: "ruhig", syl: "ru-hig", def: "quiet", tip: "The **h** is silent." },
    { w: "langweilig", syl: "lang-wei-lig", def: "boring", tip: "**lang** (long) + **weilig**: a long while!" }
  ]
});

/* ---------------------------------------------------------------- school */
secs.push({
  id: "k-school", group: ME, icon: "🏫", title: "Die Schule – school",
  notes: [
    { h: "Subjects (die Fächer)",
      list: ["«Mathe, Deutsch, Englisch, Französisch, Latein, Geschichte (history), Erdkunde (geography), Biologie, Chemie, Physik, Kunst (art), Musik, Sport, Informatik (computing), Religion»",
             "«Mein Lieblingsfach ist Geschichte.» – My favourite subject is history.",
             "«Ich lerne Deutsch seit drei Jahren.» – I have been learning German for three years. (Present tense + «seit»!)"] },
    { h: "Opinions and reasons",
      list: ["«Ich mag Mathe, weil es interessant ist.» – I like maths because it is interesting.",
             "«Ich finde Physik schwierig / einfach / nützlich / langweilig.» – difficult / easy / useful / boring.",
             "«Der Lehrer ist streng, aber die Lehrerin ist nett.» – The (male) teacher is strict but the (female) teacher is nice.",
             "«Ich habe Kunst gern.» / «Ich habe Kunst nicht gern.» – I like / don't like art."] },
    { h: "The school day",
      list: ["«Die Schule beginnt um acht Uhr und endet um halb vier.» – School starts at 8 and ends at half past three.",
             "«Wir haben sechs Stunden pro Tag.» – We have six lessons a day.",
             "«In der Pause esse ich ein Butterbrot.» – At break I eat a sandwich.",
             "«Wir tragen eine Uniform.» – In Germany most schools have no uniform!"],
      tip: "«halb vier» means half TO four = 3:30, not 4:30." }
  ],
  cards: [
    { q: "What is «Erdkunde»?", a: "geography" },
    { q: "What is «Geschichte»?", a: "history" },
    { q: "How do you say: My favourite subject is art?", a: "«Mein Lieblingsfach ist Kunst.»" },
    { q: "What does «schwierig» mean?", a: "difficult" },
    { q: "What does «nützlich» mean?", a: "useful" },
    { q: "What time is «halb vier»?", a: "3:30 (half to four)" },
    { q: "What does «streng» mean?", a: "strict" },
    { q: "How do you say: I've been learning German for 3 years?", a: "«Ich lerne seit drei Jahren Deutsch.»" }
  ],
  quiz: [
    { q: "«Ich finde Chemie nützlich.» means…", options: ["I find chemistry useful.", "I find chemistry boring.", "I don't like chemistry.", "Chemistry is difficult."], answer: 0, explain: "«nützlich» = useful." },
    { q: "«Die Schule endet um halb drei.» When does school end?", options: ["2:30", "3:30", "3:00", "2:15"], answer: 0, explain: "«halb drei» = half to three = 2:30." },
    { q: "Which is right?", options: ["«Ich mag Kunst, weil es kreativ ist.»", "«Ich mag Kunst, weil es ist kreativ.»", "«Ich mag Kunst weil, es kreativ ist.»", "«Ich mag Kunst, weil ist es kreativ.»"], answer: 0, explain: "Verb to the end after «weil»." },
    { type: "match", q: "Match the subject.", pairs: [["«Erdkunde»", "geography"], ["«Geschichte»", "history"], ["«Kunst»", "art"], ["«Informatik»", "computing"]], explain: "Some subjects don't look like English – learn these." },
    { type: "tf", q: "«die Lehrerin» is a female teacher.", answer: true, explain: "«-in» makes a job female: «der Lehrer → die Lehrerin»." }
  ],
  sources: [
    { title: "Mein Schultag – my school day", origin: "Written for this app.",
      text: "«Ich gehe auf ein Gymnasium in Köln. Die Schule beginnt schon um Viertel vor acht, und das finde ich zu früh! Wir haben jeden Tag sechs Stunden. Mein Lieblingsfach ist Biologie, weil ich Tiere liebe und die Lehrerin sehr lustig ist. Mathe mag ich nicht, denn es ist schwierig und wir haben zu viele Hausaufgaben. In der Pause esse ich einen Apfel und plaudere mit meinen Freunden. Die Schule ist um eins aus, und am Nachmittag spiele ich Basketball.»",
      questions: [
        { q: "What does the writer think of the start time?", options: ["Too early", "Too late", "Just right", "Doesn't say"], answer: 0, explain: "«das finde ich zu früh»." },
        { q: "Why is biology the favourite subject?", options: ["Loves animals and the teacher is funny", "It is easy", "No homework", "Friends are in the class"], answer: 0, explain: "«weil ich Tiere liebe und die Lehrerin sehr lustig ist»." },
        { q: "Why doesn't the writer like maths?", options: ["It's difficult and there is too much homework", "The teacher is strict", "It's boring", "It's too early"], answer: 0, explain: "«schwierig… zu viele Hausaufgaben»." },
        { q: "When does school finish?", options: ["At one o'clock", "At half past one", "At three", "At quarter to eight"], answer: 0, explain: "«um eins aus»." }] }
  ],
  exam: [
    { q: "**Speaking:** «Was ist dein Lieblingsfach und warum? Was hast du nicht gern? Wie ist ein typischer Schultag?»", marks: 8, check: true,
      points: ["Favourite subject with «Mein Lieblingsfach ist…»", "A reason with «weil» (verb to the end)", "A subject you don't like and why", "Times: «um … Uhr», «halb…»", "Something about teachers («streng», «nett»)", "Break or lunch", "A connective: «aber», «und», «denn»"],
      model: "«Mein Lieblingsfach ist Geschichte, weil ich die Vergangenheit spannend finde. Ich habe Physik nicht gern, denn es ist schwierig. Die Schule beginnt um Viertel nach acht. In der Pause spiele ich Fußball mit meinen Freunden.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['k-school']) },
    { title: "Listening: what time is it?", gen: () => D.clock() }
  ],
  words: [
    { w: "das Lieblingsfach", syl: "das Lieb-lings-fach", def: "favourite subject", tip: "**Liebling** (darling/favourite) + **Fach** (subject)." },
    { w: "Erdkunde", syl: "Erd-kun-de", def: "geography", tip: "**Erd** = earth." },
    { w: "Geschichte", syl: "Ge-schich-te", def: "history (also: story)" },
    { w: "Kunst", syl: "Kunst", def: "art" },
    { w: "Informatik", syl: "In-for-ma-tik", def: "computing / IT" },
    { w: "schwierig", syl: "schwie-rig", def: "difficult" },
    { w: "einfach", syl: "ein-fach", def: "easy / simple" },
    { w: "nützlich", syl: "nütz-lich", def: "useful" },
    { w: "interessant", syl: "in-te-res-sant", def: "interesting", tip: "Like English, but double **ss**, no -ing." },
    { w: "streng", syl: "streng", def: "strict" },
    { w: "die Hausaufgaben", syl: "die Haus-auf-ga-ben", def: "homework", tip: "**Haus** (house) + **Aufgaben** (tasks)." },
    { w: "die Pause", syl: "die Pau-se", def: "break" }
  ]
});

/* ---------------------------------------------------------------- free time */
secs.push({
  id: "k-free", group: ME, icon: "⚽", title: "Freizeit – free time",
  notes: [
    { h: "Hobbies",
      list: ["«Ich spiele Fußball / Tennis / Gitarre / Computerspiele.» – I play…",
             "«Ich gehe schwimmen / ins Kino / in die Stadt.» – I go swimming / to the cinema / into town.",
             "«Ich fahre Rad.» – I cycle. «Ich lese.» – I read. «Ich sehe fern.» – I watch TV.",
             "«Ich treffe mich mit Freunden.» – I meet up with friends."] },
    { h: "Saying what you like: gern, lieber, am liebsten",
      list: ["Put «gern» after the verb: «Ich spiele **gern** Tennis.» – I like playing tennis.",
             "«Ich spiele **nicht gern** Golf.» – I don't like playing golf.",
             "«Ich lese **lieber**.» – I prefer reading.",
             "«Ich schwimme **am liebsten**.» – I like swimming most of all."],
      tip: "gern → lieber → am liebsten is like good → better → best." },
    { h: "How often?",
      list: ["«jeden Tag» (every day), «einmal pro Woche» (once a week), «am Wochenende» (at the weekend), «oft» (often), «manchmal» (sometimes), «nie» (never)",
             "Time phrases first means the verb comes next: «Am Wochenende **spiele** ich Fußball.» (verb second!)"] }
  ],
  cards: [
    { q: "How do you say: I like playing football?", a: "«Ich spiele gern Fußball.»" },
    { q: "What does «lieber» mean?", a: "prefer / rather" },
    { q: "What does «am liebsten» mean?", a: "most of all / best" },
    { q: "What does «Ich sehe fern» mean?", a: "I watch TV." },
    { q: "What does «manchmal» mean?", a: "sometimes" },
    { q: "Start with «Am Wochenende»: I play tennis.", a: "«Am Wochenende spiele ich Tennis.»" },
    { q: "What does «Ich fahre Rad» mean?", a: "I cycle." },
    { q: "What does «nie» mean?", a: "never" }
  ],
  quiz: [
    { q: "«Ich spiele nicht gern Golf.» means…", options: ["I don't like playing golf.", "I play golf a lot.", "I never play golf.", "I prefer golf."], answer: 0, explain: "«nicht gern» = don't like doing." },
    { q: "Which is right?", options: ["«Am Samstag gehe ich ins Kino.»", "«Am Samstag ich gehe ins Kino.»", "«Am Samstag ich ins Kino gehe.»", "«Am Samstag gehe ins Kino ich.»"], answer: 0, explain: "Verb second: time – verb – subject." },
    { q: "«Ich lese am liebsten.» means…", options: ["Most of all I like reading.", "I read sometimes.", "I don't like reading.", "I read every day."], answer: 0, explain: "«am liebsten» = most of all." },
    { type: "match", q: "Match how often.", pairs: [["«jeden Tag»", "every day"], ["«oft»", "often"], ["«manchmal»", "sometimes"], ["«nie»", "never"]], explain: "Frequency words help your speaking." },
    { type: "tf", q: "«Ich gehe schwimmen» means I go swimming.", answer: true, explain: "«gehen» + infinitive: «Ich gehe schwimmen / einkaufen»." }
  ],
  sources: [
    { title: "Was machst du in deiner Freizeit?", origin: "Written for this app – three teenagers on a forum.",
      text: "«Anna: Ich bin sehr sportlich. Ich spiele dreimal pro Woche Hockey und am Wochenende gehe ich schwimmen.\n\nBen: Sport ist nichts für mich! Ich lese lieber, und am liebsten spiele ich Gitarre. Ich übe jeden Tag eine Stunde.\n\nCem: Ich treffe mich oft mit Freunden in der Stadt. Wir gehen ins Kino oder essen Eis. Manchmal spiele ich Computerspiele, aber nicht zu viel!»",
      questions: [
        { q: "Who plays a sport three times a week?", options: ["Anna", "Ben", "Cem", "Nobody"], answer: 0, explain: "«dreimal pro Woche Hockey»." },
        { q: "What does Ben like doing most of all?", options: ["Playing the guitar", "Reading", "Swimming", "Computer games"], answer: 0, explain: "«am liebsten spiele ich Gitarre»." },
        { q: "How often does Ben practise?", options: ["An hour every day", "Once a week", "At the weekend", "Never"], answer: 0, explain: "«jeden Tag eine Stunde»." },
        { q: "What does Cem say about computer games?", options: ["He plays sometimes, but not too much", "He plays every day", "He hates them", "He plays with Anna"], answer: 0, explain: "«Manchmal… aber nicht zu viel!»" }] }
  ],
  exam: [
    { q: "**Speaking:** «Was machst du in deiner Freizeit? Was machst du am liebsten?»", marks: 8, check: true,
      points: ["Two or three hobbies with the right verb («spielen», «gehen», «fahren»…)", "«gern», «lieber», «am liebsten»", "How often: «jeden Tag», «am Wochenende»…", "Verb second after a time phrase", "An opinion with a reason", "Something you don't like («nicht gern»)"],
      model: "«In meiner Freizeit spiele ich gern Rugby. Am Wochenende fahre ich oft Rad mit meinem Vater. Ich spiele lieber Computerspiele als Tennis, aber am liebsten treffe ich mich mit Freunden, weil das immer lustig ist.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['k-free']) },
    { title: "Verb second after a time phrase", gen: () => D.inversion() }
  ],
  words: [
    { w: "die Freizeit", syl: "die Frei-zeit", def: "free time", tip: "**frei** (free) + **Zeit** (time)." },
    { w: "spielen", syl: "spie-len", def: "to play", tip: "**sp** = shp." },
    { w: "schwimmen", syl: "schwim-men", def: "to swim" },
    { w: "gern", syl: "gern", def: "gladly (I like doing)" },
    { w: "lieber", syl: "lie-ber", def: "rather (I prefer)" },
    { w: "am liebsten", syl: "am lieb-sten", def: "most of all" },
    { w: "manchmal", syl: "manch-mal", def: "sometimes" },
    { w: "jeden Tag", syl: "je-den Tag", def: "every day", tip: "**j** = y." },
    { w: "das Wochenende", syl: "das Wo-chen-en-de", def: "the weekend", tip: "**Woche** (week) + **Ende** (end)." },
    { w: "fernsehen", syl: "fern-se-hen", def: "to watch TV", tip: "Separable: «Ich sehe fern»." },
    { w: "die Gitarre", syl: "die Gi-tar-re", def: "guitar" },
    { w: "treffen", syl: "tref-fen", def: "to meet" }
  ]
});

/* ---------------------------------------------------------------- food */
secs.push({
  id: "k-food", group: ME, icon: "🥨", title: "Essen und Trinken – food and drink",
  notes: [
    { h: "Meals",
      list: ["«das Frühstück» (breakfast), «das Mittagessen» (lunch), «das Abendessen» (dinner)",
             "«Zum Frühstück esse ich Müsli und trinke Orangensaft.» – For breakfast I eat muesli and drink orange juice.",
             "«Ich esse gern Nudeln, aber ich esse nicht gern Fisch.»",
             "«Ich bin Vegetarier / Vegetarierin.» – I'm vegetarian (boy / girl)."] },
    { h: "Eating and drinking",
      list: ["**essen** (to eat) changes its vowel: «ich esse, du isst, er isst»",
             "**trinken** (to drink): «ich trinke, du trinkst, er trinkt»",
             "«Das schmeckt lecker!» – That tastes delicious! «Das ist ungesund.» – That is unhealthy."] },
    { h: "In a café",
      list: ["«Ich möchte einen Kaffee / eine Cola / ein Stück Kuchen, bitte.» – I would like…",
             "«Was kostet das?» – How much is it? «Das macht fünf Euro zwanzig.»",
             "«Die Rechnung, bitte.» – The bill, please. «Zahlen, bitte!»"],
      tip: "«möchte» (would like) is polite – use it in role plays." }
  ],
  cards: [
    { q: "What is «das Frühstück»?", a: "breakfast" },
    { q: "How do you say: I would like a coffee, please?", a: "«Ich möchte einen Kaffee, bitte.»" },
    { q: "What does «lecker» mean?", a: "delicious / tasty" },
    { q: "Give «essen» for ich, du, er.", a: "«ich esse, du isst, er isst»" },
    { q: "How do you say: The bill, please?", a: "«Die Rechnung, bitte.»" },
    { q: "What does «ungesund» mean?", a: "unhealthy" },
    { q: "What are «Nudeln»?", a: "pasta / noodles" },
    { q: "How do you ask how much something is?", a: "«Was kostet das?»" }
  ],
  quiz: [
    { q: "«Er isst kein Fleisch.» means…", options: ["He doesn't eat meat.", "He eats a lot of meat.", "He eats fish.", "He is hungry."], answer: 0, explain: "«kein» = no / not any; «Fleisch» = meat." },
    { q: "Which is right?", options: ["«Ich möchte eine Cola, bitte.»", "«Ich möchte einen Cola, bitte.»", "«Ich möchten eine Cola, bitte.»", "«Ich möchte ein Cola, bitte.»"], answer: 0, explain: "«die Cola» is feminine → «eine»." },
    { q: "«Das schmeckt lecker!» means…", options: ["That tastes delicious!", "That smells bad!", "That is expensive!", "That is hot!"], answer: 0, explain: "«schmecken» = to taste." },
    { type: "match", q: "Match the food.", pairs: [["«das Brot»", "bread"], ["«der Käse»", "cheese"], ["«das Ei»", "egg"], ["«die Wurst»", "sausage"]], explain: "Food words often come up in Paper 2, Question 1." },
    { type: "tf", q: "«das Abendessen» is breakfast.", answer: false, explain: "«Abend» = evening, so it is dinner." }
  ],
  sources: [
    { title: "Im Café – in a café", origin: "Written for this app.",
      text: "«Kellner: Guten Tag! Was möchten Sie?\nMia: Ich möchte einen Apfelsaft und ein Käsebrot, bitte.\nKellner: Und für Sie?\nPaul: Für mich eine heiße Schokolade. Haben Sie Kuchen?\nKellner: Ja, wir haben Apfelkuchen und Schokoladenkuchen.\nPaul: Ein Stück Schokoladenkuchen mit Sahne, bitte.\nKellner: Gern. Das macht zusammen elf Euro fünfzig.»",
      questions: [
        { q: "What does Mia order?", options: ["Apple juice and a cheese sandwich", "Hot chocolate", "Apple cake", "Coffee and cake"], answer: 0, explain: "«einen Apfelsaft und ein Käsebrot»." },
        { q: "What cakes are there?", options: ["Apple and chocolate", "Cheese and apple", "Only chocolate", "None"], answer: 0, explain: "«Apfelkuchen und Schokoladenkuchen»." },
        { q: "What does Paul have with his cake?", options: ["Cream", "Ice cream", "Nothing", "Coffee"], answer: 0, explain: "«mit Sahne» = with cream." },
        { q: "How much is it altogether?", options: ["€11.50", "€15.50", "€11.15", "€50.11"], answer: 0, explain: "«elf Euro fünfzig»." }] }
  ],
  exam: [
    { q: "**Role play:** you are in a café. Order a drink and something to eat, ask the price, and ask for the bill.", marks: 10, check: true,
      points: ["Greeting: «Guten Tag»", "A drink with «Ich möchte…» and the right «ein / eine / einen»", "Something to eat", "«bitte» and «danke»", "«Was kostet das?»", "«Die Rechnung, bitte.»"],
      model: "«Guten Tag! Ich möchte einen Orangensaft und ein Stück Kuchen, bitte. Was kostet das? Danke. Die Rechnung, bitte.»" }
  ],
  essays: [],
  practice: [
    { title: "Words: what does it mean?", gen: () => D.meaning(['k-food']) },
    { title: "Listening: prices and numbers", gen: () => D.number(99) }
  ],
  words: [
    { w: "das Frühstück", syl: "das Früh-stück", def: "breakfast", tip: "**früh** (early) + **Stück** (piece)." },
    { w: "das Mittagessen", syl: "das Mit-tag-es-sen", def: "lunch", tip: "**Mittag** (midday) + **Essen** (food)." },
    { w: "das Abendessen", syl: "das A-bend-es-sen", def: "dinner / evening meal" },
    { w: "lecker", syl: "le-cker", def: "delicious" },
    { w: "das Brot", syl: "das Brot", def: "bread" },
    { w: "der Käse", syl: "der Kä-se", def: "cheese", tip: "**ä** sounds like “e” in “bed”, long." },
    { w: "das Fleisch", syl: "das Fleisch", def: "meat" },
    { w: "das Gemüse", syl: "das Ge-mü-se", def: "vegetables" },
    { w: "das Obst", syl: "das Obst", def: "fruit" },
    { w: "die Nudeln", syl: "die Nu-deln", def: "pasta / noodles" },
    { w: "ungesund", syl: "un-ge-sund", def: "unhealthy", tip: "**un** + **gesund** (healthy)." },
    { w: "die Rechnung", syl: "die Rech-nung", def: "bill" }
  ]
});

/* ---------------------------------------------------------------- holidays */
secs.push({
  id: "k-holidays", group: ME, icon: "✈️", title: "Ferien – holidays",
  notes: [
    { h: "Where and how",
      list: ["«Ich fahre nach Spanien / Frankreich / Deutschland.» – to a country: «nach».",
             "«Ich fahre an den Strand / in die Berge / ans Meer.» – to the beach / mountains / seaside.",
             "«Ich fahre mit dem Auto / mit dem Zug / mit dem Bus.» – by car / train / bus («mit» + dative).",
             "«Ich fliege.» – I fly. «Ich fahre mit dem Rad.» – I go by bike."] },
    { h: "Last holiday – the perfect tense",
      list: ["Most verbs: «haben» + past participle at the END: «Ich habe einen Film gesehen.» «Wir haben Pizza gegessen.»",
             "Verbs of movement take «sein» + participle: «Ich bin nach Italien gefahren.» «Wir sind ins Kino gegangen.» «Ich bin im Meer geschwommen.»",
             "«Es war toll!» – It was great. «Das Wetter war sonnig.» – The weather was sunny.",
             "«Ich habe…» + time phrase: «Letzten Sommer **bin** ich nach Wales **gefahren**.»"],
      tip: "The past participle usually starts with ge-: «gespielt», «gemacht», «gegessen», «gefahren»." },
    { h: "Next holiday – the future",
      list: ["«Nächsten Sommer **werde** ich nach Österreich **fahren**.» – Next summer I will go to Austria.",
             "Or use the present with a future time phrase: «Morgen fahre ich nach London.»",
             "«Ich möchte… / Ich würde gern…» – I would like to…"] }
  ],
  cards: [
    { q: "How do you say: I go to Spain?", a: "«Ich fahre nach Spanien.»" },
    { q: "How do you say: by train?", a: "«mit dem Zug»" },
    { q: "How do you say: I went to Italy?", a: "«Ich bin nach Italien gefahren.»" },
    { q: "How do you say: I saw a film?", a: "«Ich habe einen Film gesehen.»" },
    { q: "How do you say: It was great?", a: "«Es war toll!»" },
    { q: "How do you say: I will go to Austria?", a: "«Ich werde nach Österreich fahren.»" },
    { q: "«haben» or «sein» with «fahren»?", a: "«sein» – it is a verb of movement." },
    { q: "Where does the past participle go?", a: "At the end of the sentence." }
  ],
  quiz: [
    { q: "«Letzten Sommer bin ich nach Frankreich gefahren.» means…", options: ["Last summer I went to France.", "Next summer I will go to France.", "Every summer I go to France.", "I would like to go to France."], answer: 0, explain: "Perfect tense: «bin… gefahren»." },
    { q: "Which is right?", options: ["«Wir haben Pizza gegessen.»", "«Wir sind Pizza gegessen.»", "«Wir haben gegessen Pizza.»", "«Wir haben Pizza geessen.»"], answer: 0, explain: "«haben» + participle at the end." },
    { q: "Which means: I will fly to Spain?", options: ["«Ich werde nach Spanien fliegen.»", "«Ich bin nach Spanien geflogen.»", "«Ich fliege nach Spanien gern.»", "«Ich wurde nach Spanien fliegen.»"], answer: 0, explain: "Future: «werden» + infinitive at the end." },
    { type: "match", q: "Match the transport.", pairs: [["«mit dem Zug»", "by train"], ["«mit dem Auto»", "by car"], ["«mit dem Schiff»", "by boat"], ["«zu Fuß»", "on foot"]], explain: "«mit» + dative: «dem» for der and das words." },
    { type: "tf", q: "«Es war langweilig» means it was boring.", answer: true, explain: "«war» = was." }
  ],
  sources: [
    { title: "Meine Sommerferien – my summer holidays", origin: "Written for this app.",
      text: "«Letzten Sommer bin ich mit meiner Familie nach Österreich gefahren. Wir sind mit dem Zug gefahren, und die Reise hat zehn Stunden gedauert! Wir haben in einem Hotel in den Bergen gewohnt. Jeden Tag sind wir gewandert, und ich habe viele Fotos gemacht. Das Wetter war meistens sonnig, aber am letzten Tag hat es geregnet. Es war toll! Nächstes Jahr werde ich mit meinen Freunden nach Berlin fahren.»",
      questions: [
        { q: "How did they travel?", options: ["By train", "By car", "By plane", "By coach"], answer: 0, explain: "«mit dem Zug»." },
        { q: "How long was the journey?", options: ["Ten hours", "Two hours", "Ten days", "Twelve hours"], answer: 0, explain: "«zehn Stunden»." },
        { q: "What was the weather like on the last day?", options: ["It rained", "Sunny", "It snowed", "Windy"], answer: 0, explain: "«am letzten Tag hat es geregnet»." },
        { q: "What are the writer's plans for next year?", options: ["Going to Berlin with friends", "Austria again", "Staying at home", "Going to Spain"], answer: 0, explain: "«Nächstes Jahr werde ich… nach Berlin fahren»." }] }
  ],
  exam: [
    { q: "**Writing (60–70 words):** «Wohin bist du letzten Sommer gefahren? Was hast du gemacht? Wohin wirst du nächstes Jahr fahren?»", marks: 15, check: true,
      points: ["Where you went: «Ich bin nach … gefahren»", "How: «mit dem Auto / Zug…»", "Two things you did, with «haben» + participle", "Weather: «Das Wetter war…»", "An opinion: «Es war…»", "Future: «Ich werde … fahren»", "Three tenses = top marks at this level"],
      model: "«Letzten Sommer bin ich mit meiner Familie nach Cornwall gefahren. Wir sind mit dem Auto gefahren. Ich bin jeden Tag im Meer geschwommen und ich habe Eis gegessen. Das Wetter war heiß und sonnig. Es war super! Nächstes Jahr werde ich nach Deutschland fahren, weil ich mein Deutsch verbessern möchte.»" }
  ],
  essays: [],
  practice: [
    { title: "Haben or sein?", gen: () => D.auxiliary() },
    { title: "Put it in the perfect tense", gen: () => D.perfect() },
    { title: "Words: what does it mean?", gen: () => D.meaning(['k-holidays']) }
  ],
  words: [
    { w: "die Ferien", syl: "die Fe-ri-en", def: "holidays", tip: "Always plural." },
    { w: "der Urlaub", syl: "der Ur-laub", def: "holiday (trip)" },
    { w: "der Strand", syl: "der Strand", def: "beach" },
    { w: "das Meer", syl: "das Meer", def: "sea" },
    { w: "die Berge", syl: "die Ber-ge", def: "mountains" },
    { w: "der Zug", syl: "der Zug", def: "train", tip: "**Z** = ts: “tsook”." },
    { w: "das Flugzeug", syl: "das Flug-zeug", def: "plane", tip: "**Flug** (flight) + **Zeug** (thing)." },
    { w: "gefahren", syl: "ge-fah-ren", def: "gone / travelled (past participle of fahren)" },
    { w: "gegessen", syl: "ge-ges-sen", def: "eaten (past participle of essen)" },
    { w: "sonnig", syl: "son-nig", def: "sunny" },
    { w: "toll", syl: "toll", def: "great" },
    { w: "Österreich", syl: "Ös-ter-reich", def: "Austria", tip: "**Öster** (east) + **reich** (realm)." }
  ]
});

})(window.SUBJECT.parts[0].sections);
