/* Diagrams for the IGCSE Biology topics (SVG, theme-aware). */
(function (D) {
  const defs = '<defs><marker id="bah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  const txt = (x, y, t, o) => `<text x="${x}" y="${y}" text-anchor="${(o && o.a) || 'middle'}" font-size="${(o && o.s) || 14}" ${(o && o.b) ? 'font-weight="700"' : ''}>${t}</text>`;
  const lead = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d-thin"/><circle cx="${x2}" cy="${y2}" r="3" fill="currentColor"/>`;
  const arrow = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w || 2.5}" marker-end="url(#bah2)"/>`;
  const box = (x, y, w, h, t, cls, s) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="${cls || 'd-soft'}" stroke="currentColor" stroke-width="2"/>${txt(x, y + 5, t, { b: 1, s: s || 14 })}`;
  const wrap = (s, n) => { const out = []; let line = ''; s.split(' ').forEach(w => { if ((line + ' ' + w).trim().length > n) { out.push(line.trim()); line = w; } else line += ' ' + w; }); if (line.trim()) out.push(line.trim()); return out; };
  const flowList = (rows, label, hi) => `<svg viewBox="0 0 640 ${rows.length * 70 + 10}" role="img" aria-label="${label}">${defs}
    ${rows.map(([a, b], i) => {
      const y = 12 + i * 70, lines = wrap(b, 44);
      return `<rect x="15" y="${y}" width="230" height="46" rx="12" class="${hi && hi.includes(i) ? 'd-g' : 'd-soft'}" stroke="currentColor" stroke-width="2"/>${txt(130, y + 29, a, { b: 1, s: 15 })}
        ${lines.map((l, k) => txt(262, y + (lines.length > 1 ? 18 + k * 18 : 28), l, { a: 'start', s: 13 })).join('')}
        ${i < rows.length - 1 ? arrow(130, y + 47, 130, y + 68, 2.5) : ''}`;
    }).join('')}</svg>`;

  /* Enzymes: lock and key, and the effect of temperature */
  D.enzyme = () => `<svg viewBox="0 0 640 270" role="img" aria-label="An enzyme's active site fits its substrate; a graph shows enzyme activity rising to an optimum temperature then falling">${defs}
    <path d="M30 150 Q30 70 110 70 L120 70 L140 105 L160 70 L190 70 Q250 70 250 150 Q250 220 140 220 Q30 220 30 150 Z" class="d-p" opacity=".85" stroke="currentColor" stroke-width="2"/>
    <path d="M118 30 L140 62 L162 30 Z" class="d-o" stroke="currentColor" stroke-width="2"/>
    ${txt(140, 160, 'enzyme', { b: 1, s: 15 })}${txt(215, 26, 'substrate', { s: 13 })}${lead(190, 30, 160, 40)}
    ${txt(70, 52, 'active site', { s: 13 })}${lead(80, 58, 128, 82)}
    ${txt(140, 250, 'The substrate fits the active site', { s: 13 })}
    <path d="M330 30 V220 H620" class="d-line"/>
    <path d="M330 210 C 400 190, 450 120, 480 60 C 495 40, 510 60, 525 140 C 535 190, 545 210, 560 218" stroke="var(--d1)" stroke-width="4" fill="none"/>
    <line x1="492" y1="48" x2="492" y2="220" class="d-dash"/>
    ${txt(492, 238, 'optimum', { s: 13, b: 1 })}${txt(475, 258, 'temperature →', { s: 13 })}
    <text transform="translate(312 125) rotate(-90)" text-anchor="middle" font-size="13">rate of reaction</text>
    ${txt(545, 110, 'denatured:', { a: 'start', s: 12 })}${txt(545, 126, 'active site', { a: 'start', s: 12 })}${txt(545, 142, 'changes shape', { a: 'start', s: 12 })}</svg>`;

  /* Limiting factor graph */
  D.limiting = () => `<svg viewBox="0 0 600 260" role="img" aria-label="Graph of rate of photosynthesis against light intensity, rising then levelling off">
    <path d="M70 20 V210 H570" class="d-line"/>
    <path d="M70 210 L 300 70 C 340 50, 380 48, 560 46" stroke="var(--d4)" stroke-width="4" fill="none"/>
    ${txt(185, 120, 'light is the', { s: 13, a: 'end' })}${txt(185, 136, 'limiting factor', { s: 13, a: 'end' })}
    ${txt(450, 75, 'something else is limiting', { s: 13 })}${txt(450, 91, '(CO₂ or temperature)', { s: 13 })}
    ${txt(320, 240, 'light intensity →', { s: 14 })}
    <text transform="translate(40 120) rotate(-90)" text-anchor="middle" font-size="14">rate of photosynthesis</text></svg>`;

  /* The heart */
  D.heart = () => `<svg viewBox="0 0 680 380" role="img" aria-label="Simplified diagram of the heart showing the four chambers, the main blood vessels and the valves">${defs}
    <g transform="translate(30 0)">
    <rect x="150" y="90" width="150" height="100" rx="14" fill="#5B8DEF" opacity=".45" stroke="currentColor" stroke-width="2"/>
    <rect x="320" y="90" width="150" height="100" rx="14" fill="#E06666" opacity=".45" stroke="currentColor" stroke-width="2"/>
    <rect x="150" y="200" width="150" height="140" rx="14" fill="#5B8DEF" opacity=".45" stroke="currentColor" stroke-width="3"/>
    <rect x="320" y="200" width="150" height="140" rx="14" fill="#E06666" opacity=".45" stroke="currentColor" stroke-width="9"/>
    ${txt(225, 135, 'Right', { b: 1 })}${txt(225, 153, 'atrium', { b: 1 })}${txt(395, 135, 'Left', { b: 1 })}${txt(395, 153, 'atrium', { b: 1 })}
    ${txt(225, 265, 'Right', { b: 1 })}${txt(225, 283, 'ventricle', { b: 1 })}${txt(395, 265, 'Left', { b: 1 })}${txt(395, 283, 'ventricle', { b: 1 })}
    <path d="M205 190 L225 210 L245 190 M375 190 L395 210 L415 190" stroke="currentColor" stroke-width="3" fill="none"/>
    </g>
    ${txt(340, 375, 'valves between atria and ventricles stop blood flowing backwards', { s: 12 })}
    ${arrow(15, 140, 176, 140, 3)}${txt(15, 120, 'vena cava', { a: 'start', b: 1, s: 13 })}${txt(15, 165, 'from the body', { a: 'start', s: 12 })}
    ${arrow(176, 300, 15, 300, 3)}${txt(15, 280, 'pulmonary artery', { a: 'start', b: 1, s: 13 })}${txt(15, 325, 'to the lungs', { a: 'start', s: 12 })}
    ${arrow(665, 140, 504, 140, 3)}${txt(665, 120, 'pulmonary vein', { a: 'end', b: 1, s: 13 })}${txt(665, 165, 'from the lungs', { a: 'end', s: 12 })}
    ${arrow(504, 300, 665, 300, 3)}${txt(665, 280, 'aorta', { a: 'end', b: 1, s: 13 })}${txt(665, 325, 'to the body', { a: 'end', s: 12 })}
    ${txt(340, 30, 'Drawn as if facing the person – their right side is on your left.', { s: 12 })}
    ${txt(340, 60, 'blue = deoxygenated blood   red = oxygenated blood', { s: 12 })}</svg>`;

  /* Reflex arc */
  D.reflex = () => flowList([
    ['Stimulus', 'a hot object touches the finger'], ['Receptor', 'temperature/pain receptors in the skin detect it'], ['Sensory neurone', 'carries impulses to the spinal cord'],
    ['Relay neurone', 'in the spinal cord (CNS) – passes impulses on, across synapses'], ['Motor neurone', 'carries impulses to the muscle'], ['Effector', 'the muscle in the arm contracts'], ['Response', 'the hand is pulled away – fast and automatic']
  ], 'A reflex arc from stimulus to response', [3]);

  /* The eye */
  D.eye = () => `<svg viewBox="0 0 640 330" role="img" aria-label="Labelled diagram of the human eye">
    <circle cx="340" cy="165" r="120" class="d-card" stroke="currentColor" stroke-width="2.5"/>
    <path d="M 391 56 A 120 120 0 0 1 391 274" stroke="var(--d2)" stroke-width="7" fill="none"/>
    <path d="M232 112 Q196 165 232 218" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
    <line x1="252" y1="112" x2="252" y2="146" stroke="var(--d3)" stroke-width="7"/><line x1="252" y1="184" x2="252" y2="218" stroke="var(--d3)" stroke-width="7"/>
    <ellipse cx="274" cy="165" rx="14" ry="40" class="d-soft" stroke="currentColor" stroke-width="2"/>
    <ellipse cx="266" cy="72" rx="12" ry="8" class="d-o"/><ellipse cx="266" cy="258" rx="12" ry="8" class="d-o"/>
    <line x1="268" y1="80" x2="274" y2="126" class="d-thin"/><line x1="268" y1="250" x2="274" y2="204" class="d-thin"/>
    <rect x="452" y="150" width="80" height="30" class="d-o" stroke="currentColor" stroke-width="1.5"/>
    ${txt(60, 170, 'cornea', { a: 'start' })}${lead(110, 166, 214, 165)}
    ${txt(60, 112, 'iris', { a: 'start' })}${lead(90, 108, 248, 125)}
    ${txt(60, 230, 'pupil (gap)', { a: 'start' })}${lead(140, 226, 252, 168)}
    ${txt(274, 318, 'lens')}${lead(274, 304, 274, 206)}
    ${txt(200, 26, 'ciliary muscle')}${lead(220, 32, 262, 66)}
    ${txt(390, 26, 'suspensory ligaments')}${lead(360, 32, 271, 100)}
    ${txt(590, 80, 'retina', { a: 'end' })}${lead(545, 84, 448, 100)}
    ${txt(590, 215, 'optic nerve', { a: 'end' })}${lead(545, 205, 510, 181)}</svg>`;

  /* Nephron */
  D.nephron = () => flowList([
    ['Glomerulus', 'a knot of capillaries; high pressure forces small molecules out of the blood'], ['Bowman’s capsule', 'collects the filtrate: water, glucose, urea and ions (ultrafiltration)'],
    ['Proximal tubule', 'ALL the glucose is reabsorbed into the blood (selective reabsorption)'], ['Loop of Henle', 'helps the kidney reabsorb water'],
    ['Distal tubule', 'ions are reabsorbed as needed'], ['Collecting duct', 'water reabsorbed – more when ADH is present'], ['Ureter → bladder', 'urine (water, urea and ions) is stored, then leaves via the urethra']
  ], 'The path of filtrate through a nephron', [0, 2, 5]);

  /* DNA base pairing */
  D.dna = () => {
    const pairs = [['A', 'T'], ['C', 'G'], ['G', 'C'], ['T', 'A'], ['A', 'T'], ['G', 'C'], ['C', 'G'], ['T', 'A'], ['A', 'T']];
    const cls = { A: 'd-p', T: 'd-o', C: 'd-v', G: 'd-g' };
    return `<svg viewBox="0 0 600 260" role="img" aria-label="DNA as two strands joined by base pairs: A with T and C with G">
      <line x1="30" y1="55" x2="570" y2="55" stroke="currentColor" stroke-width="6"/><line x1="30" y1="185" x2="570" y2="185" stroke="currentColor" stroke-width="6"/>
      ${pairs.map(([a, b], i) => { const x = 60 + i * 60; return `<rect x="${x - 18}" y="60" width="36" height="58" rx="6" class="${cls[a]}"/>${txt(x, 96, a, { b: 1, s: 18 })}<rect x="${x - 18}" y="122" width="36" height="58" rx="6" class="${cls[b]}"/>${txt(x, 158, b, { b: 1, s: 18 })}`; }).join('')}
      ${txt(300, 30, 'two strands, coiled into a double helix', { s: 13 })}
      ${txt(300, 220, 'A always pairs with T;  C always pairs with G', { b: 1, s: 15 })}
      ${txt(300, 245, '(the ladder is really twisted into a spiral)', { s: 12 })}</svg>`;
  };

  /* Pyramids of number and biomass */
  D.pyramid = () => {
    const bar = (cx, y, w, t, cls) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="40" class="${cls}" stroke="currentColor" stroke-width="1.5"/>${txt(cx, y + 26, t, { s: 13, b: 1 })}`;
    return `<svg viewBox="0 0 640 230" role="img" aria-label="A pyramid of numbers and a pyramid of biomass for the same food chain">
      ${bar(160, 30, 70, 'blue tits', 'd-v')}${bar(160, 72, 260, 'caterpillars', 'd-o')}${bar(160, 114, 40, '1 oak', 'd-g')}
      ${txt(160, 185, 'Pyramid of numbers', { b: 1, s: 15 })}${txt(160, 205, '(one big tree feeds many caterpillars)', { s: 12 })}
      ${bar(480, 30, 70, 'blue tits', 'd-v')}${bar(480, 72, 150, 'caterpillars', 'd-o')}${bar(480, 114, 260, 'oak tree', 'd-g')}
      ${txt(480, 185, 'Pyramid of biomass', { b: 1, s: 15 })}${txt(480, 205, '(always a pyramid shape)', { s: 12 })}</svg>`;
  };

  /* Carbon cycle */
  D.carboncycle = () => `<svg viewBox="0 0 660 360" role="img" aria-label="The carbon cycle">${defs}
    ${box(320, 40, 260, 44, 'Carbon dioxide in the air', 'd-soft', 14)}
    ${box(110, 180, 150, 44, 'Plants', 'd-g')}${box(320, 180, 150, 44, 'Animals', 'd-soft')}${box(530, 180, 150, 44, 'Dead matter', 'd-soft')}
    ${box(530, 315, 150, 44, 'Fossil fuels', 'd-o')}
    ${arrow(200, 62, 100, 156)}${txt(15, 100, 'photosynthesis', { s: 12, a: 'start' })}
    ${arrow(140, 156, 235, 62)}${txt(198, 120, 'respiration', { s: 12, a: 'start' })}
    ${arrow(187, 180, 243, 180)}${txt(215, 168, 'eaten', { s: 12 })}
    ${arrow(320, 156, 320, 64)}${txt(328, 112, 'respiration', { s: 12, a: 'start' })}
    ${arrow(397, 180, 453, 180)}${txt(425, 168, 'death', { s: 12 })}
    <path d="M110 204 Q 320 300 466 204" fill="none" stroke="currentColor" stroke-width="2.5" marker-end="url(#bah2)"/>${txt(320, 272, 'death and waste', { s: 12 })}
    ${arrow(520, 156, 412, 62)}${txt(482, 92, 'decomposers', { s: 12, a: 'start' })}${txt(482, 107, 'respire', { s: 12, a: 'start' })}
    ${arrow(530, 204, 530, 291)}${txt(522, 252, 'millions of years', { s: 12, a: 'end' })}
    <path d="M605 315 H640 V40 H452" fill="none" stroke="currentColor" stroke-width="2.5" marker-end="url(#bah2)"/>${txt(633, 250, 'combustion', { s: 12, a: 'end' })}</svg>`;

  /* Nitrogen cycle */
  D.nitrogencycle = () => `<svg viewBox="0 0 640 340" role="img" aria-label="The nitrogen cycle">${defs}
    ${box(320, 40, 230, 44, 'Nitrogen gas in the air', 'd-soft', 14)}
    ${box(110, 160, 170, 44, 'Plant protein', 'd-g')}${box(110, 300, 170, 44, 'Animal protein', 'd-soft')}
    ${box(330, 300, 170, 44, 'Dead matter & waste', 'd-soft', 13)}${box(530, 225, 170, 44, 'Ammonium', 'd-o', 13)}${box(530, 120, 170, 44, 'Nitrates in soil', 'd-p', 13)}
    ${arrow(230, 60, 130, 136)}${txt(148, 82, 'nitrogen-fixing', { s: 12, a: 'end' })}${txt(140, 98, 'bacteria', { s: 12, a: 'end' })}${txt(132, 114, '(root nodules)', { s: 12, a: 'end' })}
    ${arrow(443, 120, 198, 155)}${txt(330, 122, 'absorbed by roots', { s: 12 })}
    ${arrow(110, 184, 110, 276)}${txt(118, 235, 'eaten', { s: 12, a: 'start' })}
    ${arrow(185, 175, 300, 276)}${arrow(197, 300, 243, 300)}
    ${arrow(416, 290, 452, 245)}${txt(400, 250, 'decomposers', { s: 12, a: 'end' })}
    ${arrow(530, 201, 530, 144)}${txt(520, 178, 'nitrifying bacteria', { s: 12, a: 'end' })}
    ${arrow(500, 96, 410, 58)}${txt(470, 70, 'denitrifying bacteria', { s: 12, a: 'start' })}</svg>`;
})(window.SUBJECT.diagrams);
