/* Biology – subject setup and diagrams. Topic content lives in content/*.js */
window.SUBJECT = {
  id: 'biology',
  title: 'Biology',
  icon: '🧬',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'Pick any topic to revise. Each topic has notes, flashcards, a quiz, exam questions and key spellings.',
      sections: []
    },
    {
      id: 'igcse', title: 'IGCSE', sub: 'Edexcel 4BI1',
      intro: 'These follow the Edexcel International GCSE Biology specification (4BI1), using its topic codes. Purple **Paper 2** labels mark content that only comes up on Paper 2. Orange labels mark required practicals.',
      sections: []
    }
  ],
  examPick: 3, // the Exam Qs tab shows 3 questions at a time, picked at random from each topic's bank
  /* Guided sessions (see shared/engine.js): the "Start today's session" button on the Year 9 page works through these topics
     in order, one per 45-minute session. Biology has no Practice tab, so each session uses the topic's flashcards instead.
     full = one topic in a session; half = each topic when a parent combines two in one session. */
  guided: {
    part: 'ks3',
    order: ['cells', 'skeleton', 'digestion', 'breathing', 'respiration', 'drugs', 'reproduction', 'photosynthesis', 'ecosystems', 'inheritance'],
    full: { warm: 4, cards: 12, draw: 2, quiz: 12, exam: 3 },
    half: { cards: 6, draw: 1, quiz: 6, exam: 2 }
  },
  diagrams: {}
};

(function (D) {
  const defs = '<defs><marker id="bah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  const txt = (x, y, t, o) => `<text x="${x}" y="${y}" text-anchor="${(o && o.a) || 'middle'}" font-size="${(o && o.s) || 15}" ${(o && o.b) ? 'font-weight="700"' : ''}>${t}</text>`;
  const lead = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d-thin"/><circle cx="${x2}" cy="${y2}" r="3" fill="currentColor"/>`;
  const arrow = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w || 2.5}" marker-end="url(#bah)"/>`;

  /* Animal and plant cells */
  D.cells = () => `<svg viewBox="0 0 720 330" role="img" aria-label="Labelled diagrams of an animal cell and a plant cell">
    <ellipse cx="180" cy="150" rx="120" ry="90" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="165" cy="145" r="26" class="d-v"/>
    ${[[230, 110, 20], [225, 195, -30], [110, 190, 40]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="7" class="d-o" transform="rotate(${r} ${x} ${y})"/>`).join('')}
    ${txt(165, 30, 'nucleus')}${lead(165, 38, 165, 119)}
    ${txt(300, 40, 'mitochondrion')}${lead(292, 48, 238, 106)}
    ${txt(90, 290, 'cytoplasm')}${lead(95, 276, 120, 215)}
    ${txt(285, 290, 'cell membrane')}${lead(275, 276, 257, 219)}
    ${txt(180, 322, 'Animal cell', { b: 1, s: 17 })}
    <rect x="420" y="55" width="240" height="190" rx="6" fill="none" stroke="var(--d4)" stroke-width="12"/>
    <rect x="428" y="63" width="224" height="174" rx="3" class="d-soft" stroke="currentColor" stroke-width="1.5"/>
    <rect x="475" y="95" width="145" height="110" rx="30" class="d-card" stroke="currentColor" stroke-width="1.5"/>
    ${txt(547, 156, 'vacuole', { s: 14 })}
    ${[[445, 82], [520, 80], [635, 92], [448, 222], [560, 225], [636, 215]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" class="d-g" stroke="currentColor" stroke-width="1"/>`).join('')}
    <circle cx="452" cy="150" r="17" class="d-v"/>
    ${txt(540, 30, 'cell wall')}${lead(540, 38, 540, 50)}
    ${txt(408, 112, 'nucleus', { a: 'end' })}${lead(402, 118, 438, 142)}
    ${txt(470, 290, 'chloroplast')}${lead(482, 277, 555, 230)}
    ${txt(640, 290, 'cell membrane')}${lead(640, 277, 640, 237)}
    ${txt(540, 322, 'Plant cell', { b: 1, s: 17 })}</svg>`;

  /* Levels of organisation */
  D.levels = () => {
    const items = [['Cell', 'muscle cell'], ['Tissue', 'muscle tissue'], ['Organ', 'stomach'], ['Organ system', 'digestive system'], ['Organism', 'human']];
    return `<svg viewBox="0 0 700 110" role="img" aria-label="Levels of organisation: cell, tissue, organ, organ system, organism">${defs}
      ${items.map(([a, b], i) => `<rect x="${4 + i * 140}" y="15" width="126" height="46" rx="10" class="d-soft" stroke="currentColor" stroke-width="2"/>${txt(67 + i * 140, 43, a, { b: 1, s: 13 })}${txt(67 + i * 140, 88, 'e.g. ' + b, { s: 12 })}${i < 4 ? arrow(131 + i * 140, 38, 143 + i * 140, 38, 2) : ''}`).join('')}</svg>`;
  };

  /* Digestive system as a flow */
  D.digestion = () => {
    const rows = [['Mouth', 'teeth chew; saliva contains amylase'], ['Oesophagus', 'muscles squeeze food down to the stomach'], ['Stomach', 'acid kills bacteria; protease digests protein'],
      ['Small intestine', 'enzymes (from the pancreas) and bile (from the liver) finish digestion; food is absorbed into the blood'], ['Large intestine', 'water is absorbed'], ['Rectum', 'faeces are stored'], ['Anus', 'faeces leave the body']];
    return `<svg viewBox="0 0 640 510" role="img" aria-label="The path of food through the digestive system">${defs}
      ${rows.map(([a, b], i) => {
        const y = 15 + i * 70;
        const lines = b.length > 46 ? [b.slice(0, b.lastIndexOf(' ', 46)), b.slice(b.lastIndexOf(' ', 46) + 1)] : [b];
        return `<rect x="20" y="${y}" width="200" height="46" rx="12" class="${i === 3 ? 'd-g' : 'd-soft'}" stroke="currentColor" stroke-width="2"/>${txt(120, y + 29, a, { b: 1, s: 16 })}
          ${lines.map((l, k) => txt(240, y + (lines.length > 1 ? 19 + k * 18 : 28), l, { a: 'start', s: 13 })).join('')}
          ${i < rows.length - 1 ? arrow(120, y + 47, 120, y + 68, 2.5) : ''}`;
      }).join('')}</svg>`;
  };

  /* Gas exchange in an alveolus */
  D.alveolus = () => `<svg viewBox="0 0 600 270" role="img" aria-label="Gas exchange between an alveolus and a capillary">${defs}
    <circle cx="165" cy="135" r="105" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
    ${txt(165, 130, 'alveolus', { b: 1, s: 16 })}${txt(165, 150, '(air sac)', { s: 13 })}
    <rect x="365" y="15" width="56" height="230" rx="28" fill="var(--d2)" opacity=".35" stroke="currentColor" stroke-width="1.5"/>
    ${[40, 85, 130, 175, 220].map(y => `<ellipse cx="393" cy="${y}" rx="13" ry="8" fill="#C0392B" opacity=".75"/>`).join('')}
    ${arrow(280, 100, 374, 100, 3)}${txt(325, 88, 'oxygen', { s: 14, b: 1 })}
    ${arrow(376, 170, 282, 170, 3)}${txt(325, 196, 'carbon dioxide', { s: 14, b: 1 })}
    ${txt(393, 262, 'capillary (blood)', { s: 13 })}
    ${txt(436, 70, 'thin walls', { a: 'start', s: 13 })}${txt(436, 110, 'large surface area', { a: 'start', s: 13 })}${txt(436, 150, 'moist', { a: 'start', s: 13 })}${txt(436, 190, 'good blood supply', { a: 'start', s: 13 })}</svg>`;

  /* Flower structure */
  D.flower = () => `<svg viewBox="0 0 640 370" role="img" aria-label="Labelled diagram of a flower showing stamens and carpel">
    <rect x="313" y="255" width="14" height="105" class="d-g"/>
    <path d="M320 248 Q190 235 175 105 Q250 160 318 232 Z" fill="var(--d2)" opacity=".45" stroke="currentColor" stroke-width="1.5"/>
    <path d="M320 248 Q450 235 465 105 Q390 160 322 232 Z" fill="var(--d2)" opacity=".45" stroke="currentColor" stroke-width="1.5"/>
    <path d="M312 256 L268 240 L300 262 Z M328 256 L372 240 L340 262 Z" class="d-g" stroke="currentColor" stroke-width="1"/>
    <ellipse cx="320" cy="222" rx="30" ry="26" class="d-g" stroke="currentColor" stroke-width="2"/>
    <circle cx="309" cy="224" r="6" class="d-card" stroke="currentColor"/><circle cx="331" cy="224" r="6" class="d-card" stroke="currentColor"/>
    <line x1="320" y1="196" x2="320" y2="112" stroke="currentColor" stroke-width="5"/>
    <ellipse cx="320" cy="104" rx="17" ry="9" class="d-v"/>
    <line x1="300" y1="238" x2="262" y2="128" stroke="currentColor" stroke-width="3"/><ellipse cx="258" cy="116" rx="10" ry="16" fill="var(--d2)" stroke="currentColor"/>
    <line x1="340" y1="238" x2="378" y2="128" stroke="currentColor" stroke-width="3"/><ellipse cx="382" cy="116" rx="10" ry="16" fill="var(--d2)" stroke="currentColor"/>
    ${txt(130, 40, 'Stamen (male)', { b: 1, s: 15 })}${txt(130, 58, '= anther + filament', { s: 13 })}
    ${txt(510, 40, 'Carpel (female)', { b: 1, s: 15 })}${txt(510, 58, '= stigma + style + ovary', { s: 13 })}
    ${txt(130, 112, 'anther')}${lead(160, 108, 247, 114)}
    ${txt(130, 178, 'filament')}${lead(165, 174, 280, 180)}
    ${txt(130, 232, 'petal')}${lead(152, 228, 225, 205)}
    ${txt(130, 290, 'sepal')}${lead(152, 286, 278, 248)}
    ${txt(510, 108, 'stigma')}${lead(480, 104, 338, 104)}
    ${txt(510, 160, 'style')}${lead(485, 156, 322, 156)}
    ${txt(510, 212, 'ovary')}${lead(483, 208, 351, 214)}
    ${txt(510, 262, 'ovule')}${lead(483, 258, 334, 228)}</svg>`;

  /* Food web */
  D.foodweb = () => {
    const N = { grass: [170, 255, 'Grass', 'd-g'], oak: [470, 255, 'Oak leaves', 'd-g'], rabbit: [80, 180, 'Rabbit', 'd-soft'], mouse: [280, 180, 'Mouse', 'd-soft'],
      cat: [470, 180, 'Caterpillar', 'd-soft'], tit: [470, 105, 'Blue tit', 'd-soft'], fox: [100, 30, 'Fox', 'd-soft'], owl: [280, 30, 'Owl', 'd-soft'], hawk: [470, 30, 'Sparrowhawk', 'd-soft'] };
    const E = [['grass', 'rabbit'], ['grass', 'mouse'], ['oak', 'mouse'], ['oak', 'cat'], ['cat', 'tit'], ['tit', 'hawk'], ['rabbit', 'fox'], ['mouse', 'fox'], ['mouse', 'owl']];
    const box = k => { const [x, y, t, c] = N[k]; return `<rect x="${x - 62}" y="${y - 17}" width="124" height="34" rx="10" class="${c}" stroke="currentColor" stroke-width="2"/>${txt(x, y + 5, t, { b: 1, s: 14 })}`; };
    const edge = ([a, b]) => { const [x1, y1] = N[a], [x2, y2] = N[b]; return arrow(x1, y1 - 18, x2, y2 + 19, 2); };
    return `<svg viewBox="0 0 600 290" role="img" aria-label="A woodland food web">${defs}${E.map(edge).join('')}${Object.keys(N).map(box).join('')}</svg>`;
  };

  /* Discontinuous and continuous variation */
  D.variation = () => {
    const bars = [['O', 48], ['A', 38], ['B', 10], ['AB', 4]];
    const hist = [2, 6, 14, 24, 30, 24, 14, 6, 2];
    return `<svg viewBox="0 0 640 260" role="img" aria-label="Bar chart of blood groups showing discontinuous variation, and a histogram of height showing continuous variation">
      <path d="M40 20 V210 H290" class="d-line"/>
      ${bars.map(([t, v], i) => `<rect x="${58 + i * 58}" y="${210 - v * 3.6}" width="40" height="${v * 3.6}" class="d-p"/>${txt(78 + i * 58, 228, t, { b: 1, s: 14 })}`).join('')}
      ${txt(165, 252, 'Blood group – discontinuous', { b: 1, s: 14 })}
      <path d="M360 20 V210 H620" class="d-line"/>
      ${hist.map((v, i) => `<rect x="${372 + i * 26}" y="${210 - v * 5.6}" width="26" height="${v * 5.6}" class="d-o" stroke="var(--card)" stroke-width="1"/>`).join('')}
      ${txt(490, 228, 'shortest → tallest', { s: 13 })}
      ${txt(490, 252, 'Height – continuous', { b: 1, s: 14 })}</svg>`;
  };
})(window.SUBJECT.diagrams);
