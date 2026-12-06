/* English Literature – subject setup. Topic content lives in content/*.js
   Abingdon's GCSE is Pearson Edexcel International GCSE English Literature (4ET1), examined route (Papers 1 and 2).
   Set texts (2025 Middle School curriculum booklet): Things Fall Apart (modern prose), An Inspector Calls (modern drama),
   Macbeth (literary heritage), and the 16 poems in Part 3 of the Pearson Edexcel International GCSE English Anthology.
   Copyright: only out-of-copyright texts (Shakespeare, Keats, Blake, Owen …) are printed at any length. Quotations from
   An Inspector Calls, Things Fall Apart and modern poems are kept short, as in any study guide.
   Extra fields this subject uses: quotes [{ t, who, where, note, gap }] (the Quotes tab), and the tab names below. */
window.SUBJECT = {
  id: 'english',
  title: 'English Literature',
  icon: '📚',
  storyOrder: true,               // Plot events are listed in story order, not by date
  tabLabels: {
    people: ['Characters', 'Cast', '🎭'],
    timeline: ['Plot', 'Plot', '🧭'],
    sources: ['Extracts', 'Extracts', '🔍']
  },
  hints: {
    people: 'The key characters. Tap the speaker to hear about each one, then test yourself.',
    peopleBtn: 'Test me on these characters',
    timeline: 'The story in order, from the beginning. Read it through, then test yourself by putting the events in order.',
    tlOrder: 'Tap the events in story order',
    tlFirst: 'Which of these happens first?',
    tlWrong: 'Not yet – look for something that happens earlier in the story.',
    sources: 'Read the extract slowly – out loud if you can. Ask: What is happening? Which words stand out? What effect do they have on the reader or audience?',
    essay: 'Build an essay plan one step at a time: pick the best Point, then the Evidence (a quotation or a moment from the text), then the Explanation that analyses it and links back to the question. Then write it out on paper.'
  },
  essaySteps: {
    point: 'Pick the best point – an argument that answers the question.',
    evidence: 'Pick the evidence – the quotation or moment that proves this point.',
    explain: 'Pick the explanation – the one that analyses the words and links back to the question.'
  },
  essayHints: {
    point: 'That doesn’t really answer the question – try another.',
    evidence: 'That doesn’t prove this point – look for a quotation or moment that does.',
    explain: 'That just retells the story, or doesn’t link to the question – pick the one that analyses.'
  },
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'The reading and writing skills you need before GCSE: the techniques writers use, how poems are built, how to write a strong analytical paragraph, Shakespeare, war poetry, Gothic fiction and more. Each topic has notes, flashcards, a quiz, extracts to practise on, exam-style questions and key spellings.',
      sections: []
    },
    {
      id: 'gcse', title: 'GCSE', sub: 'Edexcel IGCSE 4ET1',
      intro: 'Pearson Edexcel International GCSE English Literature (4ET1). **Paper 1** (2 hours): an unseen poem, a comparison of two Anthology poems, and an essay on **Things Fall Apart**. **Paper 2** (1 hour 30 minutes): essays on **An Inspector Calls** and **Macbeth**. Each set-text topic has notes, characters, the plot, key quotations, flashcards, a quiz, exam questions and an essay planner.',
      sections: []
    }
  ],
  diagrams: {},

  /* Read-aloud rules. */
  speech: function (t) {
    return t.replace(/\bAO(\d)/g, 'A O $1').replace(/\b4ET1\b/g, '4 E T 1').replace(/\bIGCSE\b/g, 'I G C S E')
      .replace(/_{3,}/g, ' blank ').replace(/\s\/\s/g, ', ').replace(/\//g, ' or ');  // " / " marks a line break in a quotation
  }
};
