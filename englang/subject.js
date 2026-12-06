/* English Language – subject setup. Topic content lives in content/*.js
   Abingdon's GCSE is Pearson Edexcel International GCSE English Language A (4EA1), examined route:
   Paper 1 (Non-fiction Texts and Transactional Writing) and Paper 2 (Poetry and Prose Texts and Imaginative Writing).
   Set texts: Part 1 (non-fiction) and Part 2 (poetry and prose) of the Pearson Edexcel International GCSE English Anthology.
   Copyright: the practice texts in the Reading tab are written for this app or are out of copyright (Owen, Chopin).
   Anthology texts still in copyright are only quoted briefly – the exam prints the text for you.
   Extra fields this subject uses: quotes [{ t, who, where, note, gap }] (the Quotes tab), people (used as "The texts"). */
window.SUBJECT = {
  id: 'englang',
  title: 'English Language',
  icon: '✍️',
  tabLabels: {
    people: ['The texts', 'Texts', '📄'],
    sources: ['Practice reading', 'Reading', '🔍'],
    essay: ['Plan it', 'Plan', '🧩']
  },
  hints: {
    people: 'The Anthology texts in this topic. Tap the speaker to hear about each one, then test yourself.',
    peopleBtn: 'Test me: which text is it?',
    peopleQ: 'Which text is this?',
    sources: 'Read the text slowly – out loud if you can. Ask: What is it about? What is the writer’s view or feeling? Which words and techniques stand out, and what effect do they have?',
    essay: 'Build a plan one step at a time: pick the best Point, then the Evidence or detail that backs it up, then the Explanation of its effect. Then write it out on paper.'
  },
  essaySteps: {
    point: 'Pick the best point – the one that really answers the task.',
    evidence: 'Pick the best evidence or detail – the quotation, example or fact that supports this point.',
    explain: 'Pick the best explanation – the one that explains the effect on the reader and links back to the task.'
  },
  essayHints: {
    point: 'That doesn’t really answer the task – try another.',
    evidence: 'That doesn’t support this point – look for one that does.',
    explain: 'That just retells, or doesn’t link back to the task – pick the one that explains the effect.'
  },
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'The reading and writing skills you need before GCSE: finding information, reading between the lines, how writers use language and structure, comparing texts, sentences and punctuation, spelling, and writing to persuade, describe and tell a story. Each topic has notes, flashcards, a quiz, a practice text, exam-style questions and key spellings.',
      sections: []
    },
    {
      id: 'gcse', title: 'GCSE', sub: 'Edexcel IGCSE 4EA1',
      intro: 'Pearson Edexcel International GCSE English Language A (4EA1). **Paper 1** (2 hours 15 minutes): questions on an unseen text and a non-fiction text from Part 1 of the Anthology, then one piece of **transactional writing** (a speech, article, letter…). **Paper 2** (1 hour 30 minutes): an essay on a poem or story from Part 2 of the Anthology, then one piece of **imaginative writing**. Every topic has notes, flashcards, a quiz, exam questions and key spellings.',
      sections: []
    }
  ],
  diagrams: {},

  /* Read-aloud rules. */
  speech: function (t) {
    return t.replace(/\bAO(\d)/g, 'A O $1').replace(/\b4EA1\b/g, '4 E A 1').replace(/\bIGCSE\b/g, 'I G C S E')
      .replace(/\bSPaG\b/g, 'spelling, punctuation and grammar').replace(/\bPEE\b/g, 'P E E')
      .replace(/_{3,}/g, ' blank ').replace(/\s\/\s/g, ', ').replace(/\//g, ' or ');  // " / " marks a line break in a quotation
  }
};
