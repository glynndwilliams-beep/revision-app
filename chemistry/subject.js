/* Chemistry – subject setup and diagrams. Topic content lives in content/*.js */
window.SUBJECT = {
  id: 'chemistry',
  title: 'Chemistry',
  icon: '⚗️',
  parts: [
    {
      id: 'ks3', title: 'Year 9', sub: 'Key Stage 3',
      intro: 'Pick any topic to revise. Each topic has notes, flashcards, a quiz, exam questions and key spellings.',
      sections: []
    },
    {
      id: 'igcse', title: 'IGCSE', sub: 'Edexcel 4CH1',
      intro: 'These follow the Edexcel International GCSE Chemistry specification (4CH1), using the same topic codes as the specification. Purple **Paper 2** labels mark content that only comes up on Paper 2. Orange labels mark required practicals.',
      sections: []
    }
  ],
  examPick: 3, // the Exam Qs tab shows 3 questions at a time, picked at random from each topic's bank
  /* Guided sessions (see shared/engine.js): the "Start today's session" button on the Year 9 page works through these topics
     in order, one per 45-minute session. Chemistry has no Practice tab, so each session uses the topic's flashcards instead.
     full = one topic in a session; half = each topic when a parent combines two in one session. */
  guided: {
    part: 'ks3',
    order: ['particles', 'atoms', 'separating', 'reactions', 'acids', 'metals', 'energy', 'periodic', 'materials', 'earth'],
    full: { warm: 4, cards: 14, draw: 2, quiz: 12, exam: 3 },
    half: { cards: 7, draw: 1, quiz: 6, exam: 2 }
  },
  diagrams: {}
};

(function (D) {
  const circles = (list, ox, oy, r, cls) => list.map(([x, y]) => `<circle cx="${ox + x}" cy="${oy + y}" r="${r}" class="${cls}"/>`).join('');
  const arrowDefs = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker><marker id="ahs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="3.5" markerHeight="3.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';

  /* Solid / liquid / gas particle boxes */
  D.particles = () => {
    const solid = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) solid.push([24 + c * 28, 40 + r * 28]);
    const liquid = [[20, 144], [47, 146], [75, 141], [103, 146], [132, 142], [33, 117], [61, 115], [90, 120], [118, 114], [145, 119], [22, 91], [52, 89], [105, 89], [138, 91]];
    const gas = [[30, 35], [112, 28], [70, 78], [135, 98], [25, 120], [92, 142], [45, 150]];
    const box = (x, label, inner) => `<rect x="${x}" y="10" width="160" height="170" rx="8" class="d-line"/>${inner}<text x="${x + 80}" y="205" text-anchor="middle" font-size="17" font-weight="700">${label}</text>`;
    const moves = [[30, 35, 52, 20], [112, 28, 90, 18], [70, 78, 96, 66], [135, 98, 140, 124], [25, 120, 18, 98], [92, 142, 118, 150], [45, 150, 66, 132]]
      .map(([x, y, x2, y2]) => `<line x1="${220 + 200 + x}" y1="${10 + y}" x2="${220 + 200 + x2}" y2="${10 + y2}" class="d-thin" marker-end="url(#ah)"/>`).join('');
    return `<svg viewBox="0 0 600 215" role="img" aria-label="Particles in a solid, a liquid and a gas">${arrowDefs}
      ${box(20, 'Solid', circles(solid, 20, 10, 13, 'd-p'))}
      ${box(220, 'Liquid', circles(liquid, 220, 10, 13, 'd-p'))}
      ${box(420, 'Gas', moves + circles(gas, 420, 10, 13, 'd-p'))}</svg>`;
  };

  /* Element / compound / mixture */
  D.ecm = () => {
    const bx = [10, 170, 330, 490];
    const atoms = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) atoms.push([30 + i * 40, 30 + j * 40]);
    const pairPos = [[22, 32], [84, 28], [40, 74], [96, 80], [24, 116], [84, 122]];
    const pair = (ox, cls1, r1, cls2, r2, gap) => pairPos.map(([x, y]) => `<circle cx="${ox + x}" cy="${10 + y}" r="${r1}" class="${cls1}"/><circle cx="${ox + x + gap}" cy="${10 + y}" r="${r2}" class="${cls2}"/>`).join('');
    const mix = `${circles([[28, 30], [100, 40], [60, 95], [115, 120]], bx[3], 10, 11, 'd-p')}` +
      [[50, 60], [88, 82], [20, 120]].map(([x, y]) => `<circle cx="${bx[3] + x}" cy="${10 + y}" r="10" class="d-o"/><circle cx="${bx[3] + x + 19}" cy="${10 + y}" r="10" class="d-o"/>`).join('');
    const label = (i, t) => `<rect x="${bx[i]}" y="10" width="140" height="140" rx="8" class="d-line"/><text x="${bx[i] + 70}" y="174" text-anchor="middle" font-size="15" font-weight="700">${t}</text>`;
    return `<svg viewBox="0 0 640 185" role="img" aria-label="Diagrams of an element made of atoms, an element made of molecules, a compound and a mixture">
      ${label(0, 'Element (atoms)')}${circles(atoms, bx[0], 10, 12, 'd-p')}
      ${label(1, 'Element (molecules)')}${pair(bx[1], 'd-o', 11, 'd-o', 11, 20)}
      ${label(2, 'Compound')}${pair(bx[2], 'd-v', 12, 'd-g', 8, 18)}
      ${label(3, 'Mixture')}${mix}</svg>`;
  };

  /* Paper chromatography */
  D.chrom = () => `<svg viewBox="0 0 600 300" role="img" aria-label="Paper chromatography of three inks, A, B and C">
    <rect x="170" y="230" width="260" height="50" class="d-soft"/>
    <path d="M170 110 V280 H430 V110" class="d-line"/>
    <rect x="200" y="20" width="200" height="240" class="d-card" stroke="currentColor" stroke-width="2"/>
    <line x1="200" y1="50" x2="400" y2="50" class="d-dash"/>
    <line x1="200" y1="215" x2="400" y2="215" class="d-thin"/>
    ${[240, 300, 360].map(x => `<circle cx="${x}" cy="215" r="5" class="d-n" stroke="currentColor"/>`).join('')}
    <circle cx="240" cy="120" r="11" class="d-p"/><circle cx="240" cy="172" r="11" class="d-o"/>
    <circle cx="300" cy="80" r="11" class="d-v"/>
    <circle cx="360" cy="80" r="11" class="d-v"/><circle cx="360" cy="120" r="11" class="d-p"/>
    ${['A', 'B', 'C'].map((t, i) => `<text x="${240 + i * 60}" y="245" text-anchor="middle" font-size="16" font-weight="700">${t}</text>`).join('')}
    <text x="410" y="55" font-size="15">Solvent front</text>
    <text x="410" y="220" font-size="15">Pencil baseline</text>
    <text x="440" y="270" font-size="15">Solvent</text>
    <text x="190" y="125" text-anchor="end" font-size="14">dyes</text>
    <text x="190" y="143" text-anchor="end" font-size="14">separate</text></svg>`;

  /* pH scale */
  D.ph = () => {
    const col = ['#D7263D', '#E8432E', '#F0642A', '#F5852B', '#F9A62F', '#FBC932', '#E3D63B', '#5FB846', '#3FA56A', '#2D8F8C', '#2A74B0', '#3157A8', '#4A3F9C', '#5E2F8E', '#6B2380'];
    return `<svg viewBox="0 0 600 125" role="img" aria-label="The pH scale from 0 to 14 with universal indicator colours">
      ${col.map((c, i) => `<rect x="${15 + i * 38}" y="10" width="38" height="44" fill="${c}"/><text x="${34 + i * 38}" y="76" text-anchor="middle" font-size="16" font-weight="700">${i}</text>`).join('')}
      <rect x="15" y="10" width="570" height="44" class="d-thin"/>
      <text x="148" y="104" text-anchor="middle" font-size="16" font-weight="700">ACID</text>
      <text x="300" y="104" text-anchor="middle" font-size="16" font-weight="700">NEUTRAL</text>
      <text x="452" y="104" text-anchor="middle" font-size="16" font-weight="700">ALKALI</text>
      <text x="15" y="120" font-size="12">◀ stronger</text><text x="585" y="120" text-anchor="end" font-size="12">stronger ▶</text></svg>`;
  };

  /* Energy level diagrams */
  D.energy = () => {
    const panel = (x0, exo) => {
      const rY = exo ? 70 : 150, pY = exo ? 150 : 70;
      return `<path d="M${x0 + 40} 20 V200 H${x0 + 280}" class="d-line"/>
        <text transform="translate(${x0 + 26} 110) rotate(-90)" text-anchor="middle" font-size="14">Energy</text>
        <text x="${x0 + 160}" y="218" text-anchor="middle" font-size="12">progress of reaction</text>
        <line x1="${x0 + 60}" y1="${rY}" x2="${x0 + 140}" y2="${rY}" stroke="currentColor" stroke-width="5"/>
        <text x="${x0 + 100}" y="${rY - 10}" text-anchor="middle" font-size="14">Reactants</text>
        <line x1="${x0 + 180}" y1="${pY}" x2="${x0 + 260}" y2="${pY}" stroke="currentColor" stroke-width="5"/>
        <text x="${x0 + 220}" y="${pY - 10}" text-anchor="middle" font-size="14">Products</text>
        <line x1="${x0 + 160}" y1="${rY}" x2="${x0 + 160}" y2="${pY + (exo ? -4 : 4)}" stroke="${exo ? 'var(--d2)' : 'var(--d1)'}" stroke-width="4" marker-end="url(#ahs)" style="color:${exo ? 'var(--d2)' : 'var(--d1)'}"/>
        <text x="${x0 + 168}" y="115" font-size="13" font-weight="700">energy ${exo ? 'out' : 'in'}</text>
        <text x="${x0 + 160}" y="240" text-anchor="middle" font-size="17" font-weight="700">${exo ? 'Exothermic' : 'Endothermic'}</text>`;
    };
    return `<svg viewBox="0 0 600 250" role="img" aria-label="Energy level diagrams for an exothermic and an endothermic reaction">${arrowDefs}${panel(0, true)}${panel(300, false)}</svg>`;
  };

  /* Mini periodic table */
  D.pt = () => {
    const W = 32, H = 28, X = c => 10 + (c - 1) * W, Y = r => 30 + (r - 1) * H;
    const sym = { '1,1': 'H', '2,1': 'Li', '3,1': 'Na', '4,1': 'K', '5,1': 'Rb', '6,1': 'Cs', '7,1': 'Fr',
      '3,2': 'Mg', '4,2': 'Ca', '2,14': 'C', '2,15': 'N', '2,16': 'O', '4,8': 'Fe', '4,11': 'Cu',
      '2,17': 'F', '3,17': 'Cl', '4,17': 'Br', '5,17': 'I', '6,17': 'At',
      '1,18': 'He', '2,18': 'Ne', '3,18': 'Ar', '4,18': 'Kr', '5,18': 'Xe', '6,18': 'Rn' };
    let cells = '';
    for (let r = 1; r <= 7; r++) for (let c = 1; c <= 18; c++) {
      const exists = r === 1 ? (c === 1 || c === 18) : r <= 3 ? (c <= 2 || c >= 13) : true;
      if (!exists) continue;
      let cls = 'd-n';
      if (c === 1 && r > 1) cls = 'd-p'; else if (c === 17) cls = 'd-o'; else if (c === 18) cls = 'd-v'; else if (c >= 3 && c <= 12) cls = 'd-g';
      cells += `<rect x="${X(c)}" y="${Y(r)}" width="${W}" height="${H}" class="${cls}" stroke="var(--card)" stroke-width="2"/>`;
      const s = sym[r + ',' + c];
      if (s) cells += `<text x="${X(c) + W / 2}" y="${Y(r) + 19}" text-anchor="middle" font-size="12" font-weight="700">${s}</text>`;
    }
    const stair = `M${X(13)} ${Y(2)} V${Y(3)} H${X(14)} V${Y(4)} H${X(15)} V${Y(5)} H${X(16)} V${Y(6)} H${X(17)} V${Y(7)}`;
    const key = (x, y, cls, t) => `<rect x="${x}" y="${y - 13}" width="18" height="18" class="${cls}"/><text x="${x + 26}" y="${y + 1}" font-size="14">${t}</text>`;
    return `<svg viewBox="0 0 600 290" role="img" aria-label="Simplified periodic table showing group 1, the transition metals, group 7 and group 0">
      ${[[1, '1'], [2, '2'], [13, '3'], [14, '4'], [15, '5'], [16, '6'], [17, '7'], [18, '0']].map(([c, t]) => `<text x="${X(c) + W / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700">${t}</text>`).join('')}
      ${cells}<path d="${stair}" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="square"/>
      ${key(10, 250, 'd-p', 'Group 1 – alkali metals')}${key(300, 250, 'd-g', 'Transition metals')}
      ${key(10, 276, 'd-o', 'Group 7 – halogens')}${key(300, 276, 'd-v', 'Group 0 – noble gases')}</svg>`;
  };

  /* Rock cycle */
  D.rocks = () => {
    const box = (x, y, t) => `<rect x="${x}" y="${y}" width="170" height="56" rx="14" class="d-soft" stroke="currentColor" stroke-width="2"/><text x="${x + 85}" y="${y + 35}" text-anchor="middle" font-size="17" font-weight="700">${t}</text>`;
    return `<svg viewBox="0 0 640 300" role="img" aria-label="The rock cycle">${arrowDefs}
      ${box(40, 30, 'Igneous')}${box(430, 30, 'Sedimentary')}${box(430, 214, 'Metamorphic')}${box(40, 214, 'Magma')}
      <line x1="214" y1="58" x2="424" y2="58" class="d-line" marker-end="url(#ah)"/>
      <text x="320" y="84" text-anchor="middle" font-size="13">weathering, erosion,</text>
      <text x="320" y="101" text-anchor="middle" font-size="13">deposition, compaction</text>
      <line x1="515" y1="90" x2="515" y2="208" class="d-line" marker-end="url(#ah)"/>
      <text x="505" y="146" text-anchor="end" font-size="13">heat and</text><text x="505" y="163" text-anchor="end" font-size="13">pressure</text>
      <line x1="426" y1="242" x2="216" y2="242" class="d-line" marker-end="url(#ah)"/>
      <text x="320" y="232" text-anchor="middle" font-size="13">melting</text>
      <line x1="125" y1="210" x2="125" y2="92" class="d-line" marker-end="url(#ah)"/>
      <text x="135" y="146" font-size="13">cooling –</text><text x="135" y="163" font-size="13">crystals form</text></svg>`;
  };
  /* Brownian motion: a smoke particle jiggling at random because air particles hit it from all sides */
  D.brownian = () => {
    const path = [[300, 120], [338, 98], [322, 150], [370, 142], [352, 190], [296, 172], [268, 206], [240, 160], [262, 118], [222, 96], [250, 64]];
    const air = [[90, 60, 120, 75], [150, 200, 170, 178], [475, 85, 447, 100], [500, 190, 470, 178], [70, 150, 100, 140], [430, 200, 410, 182], [200, 30, 215, 52], [540, 120, 510, 125], [130, 110, 160, 105], [90, 205, 115, 192]];
    return `<svg viewBox="0 0 600 255" role="img" aria-label="A smoke particle moving in a random zigzag path because air particles hit it">${arrowDefs}
      <rect x="10" y="10" width="580" height="220" rx="10" class="d-line"/>
      <polyline points="${path.map(p => p.join(',')).join(' ')}" class="d-dash"/>
      ${path.slice(0, -1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" class="d-n"/>`).join('')}
      <circle cx="250" cy="64" r="20" class="d-o"/>
      ${air.map(([x, y, x2, y2]) => `<circle cx="${x}" cy="${y}" r="8" class="d-p"/><line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" class="d-thin" marker-end="url(#ah)"/>`).join('')}
      <text x="282" y="58" font-size="15" font-weight="700">smoke particle</text>
      <text x="300" y="248" text-anchor="middle" font-size="15">air particles hit it unevenly → random zigzag path</text></svg>`;
  };
})(window.SUBJECT.diagrams);
