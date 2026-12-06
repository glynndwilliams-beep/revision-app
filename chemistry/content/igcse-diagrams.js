/* Diagrams for the IGCSE topics. Drawn as SVG so they work offline and follow the colour tint. */
(function (D) {
  const defs = '<defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  const dot = (x, y, cls) => `<circle cx="${x}" cy="${y}" r="6" class="${cls || 'd-o'}"/>`;
  const cross = (x, y) => `<path d="M${x - 6} ${y - 6} L${x + 6} ${y + 6} M${x + 6} ${y - 6} L${x - 6} ${y + 6}" stroke="currentColor" stroke-width="3"/>`;
  const at = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const txt = (x, y, t, o) => `<text x="${x}" y="${y}" text-anchor="${(o && o.a) || 'middle'}" font-size="${(o && o.s) || 16}" ${(o && o.b) ? 'font-weight="700"' : ''}>${t}</text>`;

  /* Electron shells: sodium 2.8.1 and chlorine 2.8.7 */
  D.shells = () => {
    const atom = (cx, sym, z, conf, label) => {
      let s = `<circle cx="${cx}" cy="115" r="22" class="d-p"/>` + txt(cx, 121, sym, { b: 1, s: 15 });
      [36, 62, 88].forEach((r, i) => {
        if (!conf[i]) return;
        s += `<circle cx="${cx}" cy="115" r="${r}" class="d-thin"/>`;
        const n = conf[i];
        for (let k = 0; k < n; k++) { const [x, y] = at(cx, 115, r, -90 + k * 360 / (n === 2 ? 2 : 8)); s += dot(x, y); }
      });
      return s + txt(cx, 232, label, { b: 1, s: 16 });
    };
    return `<svg viewBox="0 0 600 245" role="img" aria-label="Electron shells of sodium, 2.8.1, and chlorine, 2.8.7">
      ${atom(150, 'Na', 11, [2, 8, 1], 'Sodium: 2.8.1')}${atom(450, 'Cl', 17, [2, 8, 7], 'Chlorine: 2.8.7')}</svg>`;
  };

  /* Ionic bonding: sodium transfers one electron to chlorine (outer shells only) */
  D.ionic = () => {
    const ring = (cx, n, crossAt) => {
      let s = `<circle cx="${cx}" cy="100" r="46" class="d-thin"/>`;
      const angles = [0, 45, 90, 135, 180, 225, 270, 315];
      for (let k = 0; k < n; k++) { const [x, y] = at(cx, 100, 46, angles[k] - 90 + (k >= 4 ? 0 : 0)); s += dot(x, y); }
      if (crossAt != null) { const [x, y] = at(cx, 100, 46, crossAt); s += cross(x, y); }
      return s;
    };
    // chlorine atom: 7 dots, gap on the left (180°)
    const clDots = cx => { let s = `<circle cx="${cx}" cy="100" r="46" class="d-thin"/>`; [0, 45, 90, 135, 225, 270, 315].forEach(a => { const [x, y] = at(cx, 100, 46, a); s += dot(x, y); }); return s; };
    const bracket = (x1, x2) => `<path d="M${x1 + 10} 40 H${x1} V160 H${x1 + 10} M${x2 - 10} 40 H${x2} V160 H${x2 - 10}" class="d-line"/>`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Sodium gives one electron to chlorine, forming a sodium ion and a chloride ion">${defs}
      <circle cx="70" cy="100" r="46" class="d-thin"/>${cross(116, 100)}${txt(70, 106, 'Na', { b: 1, s: 18 })}
      ${clDots(215)}${txt(215, 106, 'Cl', { b: 1, s: 18 })}
      <path d="M118 88 Q143 55 163 88" class="d-line" marker-end="url(#ah2)"/>
      ${txt(312, 108, '→', { s: 34 })}
      ${bracket(362, 438)}${txt(400, 107, 'Na', { b: 1, s: 20 })}${txt(452, 52, '+', { b: 1, s: 22 })}
      ${bracket(478, 612)}${clDots(545)}${cross(...at(545, 100, 46, 180))}${txt(545, 106, 'Cl', { b: 1, s: 18 })}${txt(626, 52, '−', { b: 1, s: 22 })}
      ${txt(142, 196, 'atoms', { s: 14 })}${txt(495, 196, 'ions: Na⁺ (2.8) and Cl⁻ (2.8.8)', { s: 14 })}</svg>`;
  };

  /* Covalent bonding: chlorine molecule, outer shells only */
  D.covalent = () => {
    const c1 = 245, c2 = 355, r = 70, y0 = 105;
    let s = `<circle cx="${c1}" cy="${y0}" r="${r}" class="d-thin"/><circle cx="${c2}" cy="${y0}" r="${r}" class="d-thin"/>`;
    [[-100, -80], [170, 190], [80, 100]].forEach(p => p.forEach(a => { const [x, y] = at(c1, y0, r, a + (a > 150 && a < 200 ? 0 : 0)); s += dot(x, y); }));
    [[-100, -80], [-10, 10], [80, 100]].forEach(p => p.forEach(a => { const [x, y] = at(c2, y0, r, a); s += cross(x, y); }));
    s += dot(300, y0 - 14) + cross(300, y0 + 14);
    return `<svg viewBox="0 0 600 230" role="img" aria-label="Dot and cross diagram of a chlorine molecule sharing one pair of electrons">
      ${s}${txt(c1 - 15, y0 + 6, 'Cl', { b: 1, s: 20 })}${txt(c2 + 15, y0 + 6, 'Cl', { b: 1, s: 20 })}
      <line x1="300" y1="${y0 + 30}" x2="300" y2="200" class="d-thin"/>${txt(300, 220, 'shared pair = one covalent bond', { s: 15 })}</svg>`;
  };

  /* Metallic lattice */
  D.metallic = () => {
    let s = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      const x = 60 + c * 66, y = 34 + r * 50;
      s += `<circle cx="${x}" cy="${y}" r="20" class="d-p"/>` + txt(x, y + 7, '+', { b: 1, s: 22 });
    }
    // electrons sit in the gaps between four ions
    const e = [[0, 0], [2, 0], [4, 1], [6, 0], [1, 1], [3, 0], [5, 2], [0, 2], [2, 1], [4, 2], [6, 2], [1, 2], [3, 2], [5, 0], [6, 1], [3, 1]];
    s += e.map(([c, r]) => `<circle cx="${93 + c * 66}" cy="${59 + r * 50}" r="6" class="d-o"/>`).join('');
    return `<svg viewBox="0 0 600 240" role="img" aria-label="Metallic bonding: a lattice of positive metal ions in a sea of delocalised electrons">${s}
      ${txt(300, 232, 'positive metal ions in a ‘sea’ of delocalised electrons (orange)', { s: 15 })}</svg>`;
  };

  /* Electrolysis cell */
  D.electrolysis = () => `<svg viewBox="0 0 600 310" role="img" aria-label="Electrolysis: positive ions move to the cathode, negative ions move to the anode">${defs}
    <rect x="152" y="140" width="296" height="128" class="d-soft"/>
    <path d="M150 105 V270 H450 V105" class="d-line"/>
    <rect x="215" y="85" width="22" height="160" class="d-n" stroke="currentColor" stroke-width="2"/>
    <rect x="363" y="85" width="22" height="160" class="d-n" stroke="currentColor" stroke-width="2"/>
    <path d="M226 85 V40 H288 M312 40 H374 V85" class="d-line"/>
    <line x1="290" y1="28" x2="290" y2="52" stroke="currentColor" stroke-width="3"/>
    <line x1="308" y1="18" x2="308" y2="62" stroke="currentColor" stroke-width="3"/>
    ${txt(299, 84, 'power supply', { s: 13 })}${txt(282, 22, '−', { b: 1, s: 18 })}${txt(318, 14, '+', { b: 1, s: 18 })}
    <circle cx="300" cy="180" r="14" class="d-p"/>${txt(300, 186, '+', { b: 1, s: 18 })}
    <line x1="284" y1="180" x2="246" y2="180" class="d-line" marker-end="url(#ah2)"/>
    <circle cx="300" cy="228" r="14" class="d-o"/>${txt(300, 234, '−', { b: 1, s: 18 })}
    <line x1="316" y1="228" x2="354" y2="228" class="d-line" marker-end="url(#ah2)"/>
    ${txt(226, 292, 'cathode (−)', { b: 1, s: 15 })}${txt(374, 292, 'anode (+)', { b: 1, s: 15 })}
    ${txt(140, 200, 'cations', { a: 'end', s: 13 })}${txt(140, 216, 'go here', { a: 'end', s: 13 })}
    ${txt(460, 200, 'anions', { a: 'start', s: 13 })}${txt(460, 216, 'go here', { a: 'start', s: 13 })}
    ${txt(300, 160, 'electrolyte', { s: 13 })}</svg>`;

  /* Rate graph */
  D.rate = () => `<svg viewBox="0 0 600 270" role="img" aria-label="Graph of volume of gas against time for a fast and a slow reaction">
    <path d="M70 20 V220 H570" class="d-line"/>
    <path d="M70 220 C 110 90, 170 62, 300 58 L 560 58" stroke="var(--d1)" stroke-width="4" fill="none"/>
    <path d="M70 220 C 170 140, 300 72, 450 60 L 560 58" stroke="var(--d2)" stroke-width="4" fill="none" stroke-dasharray="10 6"/>
    ${txt(200, 50, 'faster', { b: 1, s: 15 })}${txt(330, 130, 'slower', { b: 1, s: 15 })}
    ${txt(320, 250, 'time', { s: 15 })}
    <text transform="translate(40 120) rotate(-90)" text-anchor="middle" font-size="15">volume of gas</text>
    ${txt(565, 48, 'reaction finished', { a: 'end', s: 13 })}</svg>`;

  /* Reaction profile with activation energy */
  D.profile = () => `<svg viewBox="0 0 600 280" role="img" aria-label="Reaction profile for an exothermic reaction showing activation energy and the enthalpy change">${defs}
    <path d="M60 20 V240 H570" class="d-line"/>
    <text transform="translate(34 130) rotate(-90)" text-anchor="middle" font-size="14">energy</text>
    ${txt(320, 266, 'progress of reaction', { s: 14 })}
    <path d="M80 120 H170 C 230 120, 240 40, 290 40 C 340 40, 350 180, 410 180 H540" stroke="currentColor" stroke-width="4" fill="none"/>
    <path d="M170 120 C 230 120, 245 80, 290 80 C 335 80, 350 180, 410 180" stroke="var(--d4)" stroke-width="3" fill="none" stroke-dasharray="8 6"/>
    ${txt(115, 142, 'reactants', { s: 14 })}${txt(475, 202, 'products', { s: 14 })}
    <line x1="150" y1="120" x2="150" y2="46" stroke="var(--d3)" stroke-width="3" marker-end="url(#ah2)" style="color:var(--d3)"/>
    <line x1="150" y1="40" x2="290" y2="40" class="d-dash"/>
    ${txt(144, 78, 'activation', { a: 'end', s: 13 })}${txt(144, 94, 'energy', { a: 'end', s: 13 })}
    <line x1="520" y1="120" x2="520" y2="174" stroke="var(--d2)" stroke-width="3" marker-end="url(#ah2)" style="color:var(--d2)"/>
    <line x1="170" y1="120" x2="530" y2="120" class="d-dash"/>
    ${txt(528, 150, 'ΔH', { a: 'start', b: 1, s: 15 })}
    <line x1="390" y1="56" x2="425" y2="56" stroke="var(--d4)" stroke-width="3" stroke-dasharray="8 6"/>${txt(432, 61, 'with a catalyst', { a: 'start', s: 13 })}</svg>`;

  /* Fractional distillation of crude oil */
  D.fractions = () => {
    const fr = [['Refinery gases', 'bottled gas for heating and cooking'], ['Gasoline', 'petrol for cars'], ['Kerosene', 'fuel for aircraft'],
      ['Diesel', 'fuel for some cars and trains'], ['Fuel oil', 'fuel for ships and power stations'], ['Bitumen', 'surfacing roads and roofs']];
    let s = '';
    fr.forEach(([n, u], i) => {
      const y = 45 + i * 48;
      s += `<line x1="230" y1="${y}" x2="268" y2="${y}" class="d-line" marker-end="url(#ah2)"/>` + txt(276, y - 3, n, { a: 'start', b: 1, s: 15 }) + txt(276, y + 14, u, { a: 'start', s: 12 });
    });
    return `<svg viewBox="0 0 600 340" role="img" aria-label="Fractional distillation column with six fractions from refinery gases at the top to bitumen at the bottom">${defs}
      <rect x="150" y="20" width="80" height="280" rx="10" class="d-soft" stroke="currentColor" stroke-width="2.5"/>
      ${s}
      <path d="M60 300 H150" class="d-line" marker-end="url(#ah2)"/>${txt(60, 322, 'heated crude oil in', { a: 'start', s: 13 })}
      <line x1="120" y1="270" x2="120" y2="50" stroke="var(--d2)" stroke-width="3" marker-end="url(#ah2)" style="color:var(--d2)"/>
      <text transform="translate(104 160) rotate(-90)" text-anchor="middle" font-size="13">hot at the bottom, cooler going up</text></svg>`;
  };

  /* Displayed formulae */
  const mol = (n, type, label) => {
    const X = i => 90 + i * 90, Y = 100;
    let s = '';
    const atom = (x, y, t, cls) => `<text x="${x}" y="${y + 8}" text-anchor="middle" font-size="24" font-weight="700"${cls ? ` style="fill:var(${cls})"` : ''}>${t}</text>`;
    const bond = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2.5"/>`;
    for (let i = 0; i < n; i++) {
      const x = X(i);
      s += atom(x, Y, 'C');
      if (i < n - 1) {
        if (type === 'alkene' && i === 0) s += bond(x + 16, Y - 5, X(i + 1) - 16, Y - 5) + bond(x + 16, Y + 5, X(i + 1) - 16, Y + 5);
        else s += bond(x + 16, Y, X(i + 1) - 16, Y);
      }
      const last = i === n - 1, first = i === 0;
      let top = true, bottom = true;
      if (type === 'alkene' && i <= 1) bottom = false;
      if (type === 'acid' && last && n > 0) { top = false; bottom = false; }
      if (top) s += bond(x, Y - 16, x, Y - 44) + atom(x, Y - 60, 'H');
      if (bottom) s += bond(x, Y + 16, x, Y + 44) + atom(x, Y + 60, 'H');
      if (type === 'acid' && last) s += bond(x - 5, Y - 16, x - 5, Y - 44) + bond(x + 5, Y - 16, x + 5, Y - 44) + atom(x, Y - 60, 'O', '--d2');
      if (first) s += bond(x - 16, Y, x - 44, Y) + atom(x - 60, Y, 'H');
      if (last) {
        if (type === 'alcohol' || type === 'acid') s += bond(x + 16, Y, x + 44, Y) + atom(x + 60, Y, 'O', '--d2') + bond(x + 76, Y, x + 104, Y) + atom(x + 120, Y, 'H');
        else s += bond(x + 16, Y, x + 44, Y) + atom(x + 60, Y, 'H');
      }
    }
    const w = X(n - 1) + ((type === 'alcohol' || type === 'acid') ? 160 : 100);
    return `<svg viewBox="0 0 ${Math.max(w, 260)} 210" role="img" aria-label="Displayed formula of ${label}" style="max-width:${Math.max(w, 260) * 1.1}px">${s}${txt(Math.max(w, 260) / 2, 205, label, { s: 15, b: 1 })}</svg>`;
  };
  D.methane = () => mol(1, 'alkane', 'methane, CH₄');
  D.ethane = () => mol(2, 'alkane', 'ethane, C₂H₆');
  D.propane = () => mol(3, 'alkane', 'propane, C₃H₈');
  D.ethene = () => mol(2, 'alkene', 'ethene, C₂H₄');
  D.propene = () => mol(3, 'alkene', 'propene, C₃H₆');
  D.ethanol = () => mol(2, 'alcohol', 'ethanol, C₂H₅OH');
  D.ethanoic = () => mol(2, 'acid', 'ethanoic acid, CH₃COOH');

  /* Poly(ethene) repeat unit */
  D.polyethene = () => `<svg viewBox="0 0 600 190" role="img" aria-label="Ethene monomers join to form poly(ethene); the repeat unit is shown in brackets with n">
    ${txt(30, 104, 'n', { s: 24, b: 1, a: 'start' })}
    <g font-size="22" font-weight="700">
      ${['C', 'C'].map((t, i) => txt(80 + i * 70, 104, t, { s: 22, b: 1 })).join('')}
      <line x1="96" y1="92" x2="134" y2="92" stroke="currentColor" stroke-width="2.5"/><line x1="96" y1="104" x2="134" y2="104" stroke="currentColor" stroke-width="2.5"/>
      ${[80, 150].map(x => `<line x1="${x}" y1="80" x2="${x}" y2="56" stroke="currentColor" stroke-width="2.5"/>${txt(x, 48, 'H', { s: 20, b: 1 })}<line x1="${x}" y1="108" x2="${x}" y2="132" stroke="currentColor" stroke-width="2.5"/>${txt(x, 154, 'H', { s: 20, b: 1 })}`).join('')}
    </g>
    ${txt(250, 108, '→', { s: 36 })}
    <path d="M350 40 Q340 98 350 160 M490 40 Q500 98 490 160" class="d-line"/>
    <line x1="318" y1="98" x2="374" y2="98" stroke="currentColor" stroke-width="2.5"/><line x1="466" y1="98" x2="522" y2="98" stroke="currentColor" stroke-width="2.5"/>
    <line x1="406" y1="98" x2="434" y2="98" stroke="currentColor" stroke-width="2.5"/>
    ${txt(390, 106, 'C', { s: 22, b: 1 })}${txt(450, 106, 'C', { s: 22, b: 1 })}
    ${[390, 450].map(x => `<line x1="${x}" y1="80" x2="${x}" y2="56" stroke="currentColor" stroke-width="2.5"/>${txt(x, 48, 'H', { s: 20, b: 1 })}<line x1="${x}" y1="112" x2="${x}" y2="136" stroke="currentColor" stroke-width="2.5"/>${txt(x, 158, 'H', { s: 20, b: 1 })}`).join('')}
    ${txt(500, 168, 'n', { s: 22, b: 1, a: 'start' })}
    ${txt(115, 185, 'ethene monomers', { s: 14 })}${txt(415, 185, 'poly(ethene) repeat unit', { s: 14 })}</svg>`;
})(window.SUBJECT.diagrams);
