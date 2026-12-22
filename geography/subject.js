/* Geography – subject setup. Topic content lives in content/*.js */
window.SUBJECT = {
  id: 'geography',
  title: 'Geography',
  icon: '🌍',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'Pick any topic to revise. Each topic has notes, flashcards, a quiz, exam questions and key spellings.',
      sections: []
    }
  ],
  examPick: 3, // the Exam Qs tab shows 3 questions at a time, picked at random from each topic's bank
  /* Guided sessions (see shared/engine.js): one topic in each 45-minute session, in this order. As in Biology, flashcards take the place of a Practice tab. */
  guided: {
    part: 'ks3',
    order: ['mapskills', 'world', 'tectonics', 'rocks', 'rivers', 'coasts', 'glaciers', 'weather', 'climate', 'biomes', 'population', 'cities', 'development', 'economy', 'resources'],
    full: { warm: 4, cards: 12, draw: 2, quiz: 12, exam: 3 },
    half: { cards: 6, draw: 1, quiz: 6, exam: 2 }
  },
  makeTests: ['Is it the **meaning** of a key word?', 'Does it say **why** or **how** something happens?', 'Is it a **real place** or number you could use in an answer?'],
  makeSkip: 'Extra examples and small details can usually be left out.',
  diagrams: {}
};
/* Short way to write a topic, used by content/ks3-*.js:
   cards [question, answer]
   quiz  [question, [right answer, wrong…], explanation] | ['tf', statement, true/false, explanation] | ['match', question, pairs, explanation]
   words [word, chunks, how to say it, meaning, tip?] */
window.GEO = function (id, icon, group, title, t) {
  window.SUBJECT.parts[0].sections.push({
    id, icon, group, title, notes: t.notes,
    cards: t.cards.map(([q, a]) => ({ q, a })),
    quiz: t.quiz.map(x => x[0] === 'tf' ? { type: 'tf', q: x[1], answer: x[2], explain: x[3] }
      : x[0] === 'match' ? { type: 'match', q: x[1], pairs: x[2], explain: x[3] } : { q: x[0], options: x[1], answer: 0, explain: x[2] }),
    exam: [],
    words: t.words.map(([w, syl, say, def, tip]) => Object.assign({ w, syl, say, def }, tip ? { tip } : {}))
  });
};
