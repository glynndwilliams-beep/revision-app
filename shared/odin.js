/* Odin the cat: ten small cartoons for the end of a revision session. Used by the finish screens in engine.js;
   tools/odin/preview.html shows them all. Odin.html(i, extra) gives the speech bubble plus scene i (0-9) as HTML, and
   Odin.next() picks a scene: a different one each time, none repeated until all ten have been seen (in any subject). Everything is inline SVG moved by CSS, so it works
   offline and needs no image files. With "reduce motion" on, each scene is a still picture that makes sense by itself.
   Placing: at(x, y, inside, cls) puts a part at a point; its CSS class then turns and scales it about that point. */
window.Odin = (function () {
  const FUR = '#25242D', FUR2 = '#33313D', EDGE = '#4B4857', EAR = '#5A4347', WHITE = '#FBFAF6', IRIS = '#BFD867', IRIS2 = '#8FB046';
  const at = (x, y, inside, cls, extra) => `<g transform="translate(${x} ${y})${extra ? ' ' + extra : ''}"><g${cls ? ` class="${cls}"` : ''}>${inside}</g></g>`;
  const P = (d, fill, more) => `<path d="${d}" fill="${fill}" ${more || ''}/>`;
  const L = (d, col, w, more) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more || ''}/>`;
  const E = (x, y, rx, ry, fill, more) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more || ''}/>`;
  const R = (x, y, w, h, fill, r, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" fill="${fill}" ${more || ''}/>`;

  /* ---- the head (centre 0,0). o.eyes: open | happy | sleep; o.mouth: talk | yawn | lick ---- */
  function eye(side, o) {
    const x = side * 20;
    const shut = up => L(up ? 'M-10,3 Q0,-9 10,3' : 'M-10,-1 Q0,8 10,-1', '#D5E59A', 3.2);
    if (o.eyes === 'happy' || o.eyes === 'sleep') return at(x, -3, shut(o.eyes === 'happy'));
    const freckle = side < 0 ? E(5, 7.5, 1.9, 1.5, '#8A5A2B') : ''; // the brown fleck in his right eye
    return at(x, -3, E(0, 0, 13.5, 13, '#15141A') + E(0, 0, 12, 11.6, IRIS2) + E(0, 1, 11, 10.4, IRIS) + freckle +
      `<g class="${side < 0 ? 'od-pl' : 'od-pr'}">${E(0, 0, 5.4, 8, '#14131A')}${E(-2, -3.6, 2.2, 2.6, '#fff')}${E(2, 3.4, 1.1, 1.3, '#fff')}</g>`, 'od-blink');
  }
  function head(o) {
    o = o || {};
    const tuft = s => [[-34, -30, -30, -60], [-31, -30, -25, -56], [-28, -30, -20, -50], [-36, -32, -36, -58]].map(t => L(`M${t[0] * s},${t[1]} Q${(t[0] - 1) * s},${(t[1] + t[3]) / 2} ${t[2] * s},${t[3]}`, '#D9D6DC', 1.7)).join('');
    const earL = P('M-45,-10 C-54,-46 -53,-80 -44,-84 C-34,-85 -17,-60 -8,-40 Z', FUR) + P('M-40,-24 C-46,-48 -46,-68 -42,-72 C-35,-70 -25,-54 -19,-40 Z', EAR) + tuft(1);
    // the nick in the edge of his left ear
    const earR = P('M45,-10 C51,-32 53,-48 52.4,-59 L45,-63.5 L51.6,-68 C50.6,-78 48,-83 44,-84 C34,-85 17,-60 8,-40 Z', FUR) + P('M40,-24 C44,-40 45,-50 44.6,-57 L41,-63 L43.5,-68 C42.6,-71 42,-72 41,-71 C35,-69 25,-54 19,-40 Z', EAR) + tuft(-1);
    const wh = s => [[8, 62, 2], [13, 66, 13], [18, 60, 25]].map(w => L(`M${s * 24},${w[0]} Q${s * 44},${w[0] - 4} ${s * w[1]},${w[2]}`, '#8F8B9B', 1.4)).join('');
    const mouth = o.mouth === 'yawn'
      ? at(0, 21, P('M-13,0 C-14,20 -8,27 0,27 C8,27 14,20 13,0 Q0,-6 -13,0Z', '#7A2F3E') + E(0, 19, 7.5, 6.5, '#EF8E9C') + P('M-10,-1 L-7.6,7 L-5,-2Z M10,-1 L7.6,7 L5,-2Z', WHITE), 'od-yawn')
      : L('M0,18 L0,22 M-10,22 Q-6,28.5 0,22.5 Q6,28.5 10,22', '#8C8798', 2) + P('M4.6,24.6 L6.4,29.5 L8.2,24.2Z', WHITE) +
        at(0, 24, P('M-7,0 Q0,3 7,0 C7,9 4,13 0,13 C-4,13 -7,9 -7,0Z', '#7A2F3E') + E(0, 9.5, 4, 3, '#EF8E9C'), 'od-talk') +
        (o.mouth === 'lick' ? at(0, 24, P('M-5,-1 C-6,8 -3,12 0,12 C3,12 6,8 5,-1Z', '#EF8E9C') + L('M0,1 L0,7', '#D8707F', 1.2), 'od-lick') : '');
    return at(0, 0, earL, 'od-earl') + at(0, 0, earR, 'od-earr') +
      P('M-46,-10 C-46,-36 -24,-46 0,-46 C24,-46 46,-36 46,-10 C49,0 50,8 49,14 L53,18 L47,21 L50,27 L42,29 C32,41 16,45 0,45 C-16,45 -32,41 -42,29 L-50,27 L-47,21 L-53,18 L-49,14 C-50,8 -49,0 -46,-10Z', FUR) +
      E(-8.5, 22, 13, 10.5, FUR2) + E(8.5, 22, 13, 10.5, FUR2) + eye(-1, o) + eye(1, o) + (o.over || '') + wh(-1) + wh(1) +
      P('M-7,11.5 Q0,8.5 7,11.5 Q6,16 0,19 Q-6,16 -7,11.5Z', '#6B6473') + E(-2, 12.4, 2, 1, '#9B94A3') + mouth;
  }
  // the white patch: a soft, rounded crescent under his chin, with a very gentle ripple so it still looks like fur
  const bib = (x0, y0, w, h) => {
    const N = 7, pt = (a, r) => `${(x0 + Math.cos(a) * w * r).toFixed(1)},${(y0 + Math.sin(a) * h * r).toFixed(1)}`;
    let d = `M${x0 - w},${y0} Q${x0},${y0 + 5} ${x0 + w},${y0}`;
    for (let i = 1; i <= N; i++) d += ` Q${pt(Math.PI * (i - .5) / N, 1.09)} ${pt(Math.PI * i / N, 1)}`;
    return P(d + 'Z', WHITE, `stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"`);
  };
  const BIB = bib(0, -88, 21, 25);
  const paw = (x, y, s) => E(x, y, 13 * (s || 1), 8.5 * (s || 1), FUR2) + L(`M${x - 4},${y + 1} v5 M${x + 4},${y + 1} v5`, EDGE, 1.6);
  const pads = (x, y) => E(x, y, 13, 12.5, FUR2) + E(x, y + 3, 6, 4.8, '#6E5F6B') + [[-7, -3], [-2.6, -6.6], [2.6, -6.6], [7, -3]].map(p => E(x + p[0], y + p[1], 2.2, 2.7, '#6E5F6B')).join('');
  const tail = (d, cls, x, y) => at(x, y, L(d, FUR, 17), cls || 'od-tail');

  /* ---- sitting, facing you. 0,0 is the floor between his front paws. o.noR leaves out one front leg (it is up in the air) ---- */
  function sit(o) {
    o = o || {};
    return (o.noTail ? '' : tail('M0,0 C34,6 56,-6 52,-34 C50,-50 60,-60 70,-56', 'od-tail', 34, -8)) +
      at(0, 0, E(-33, -17, 22, 21, FUR) + E(33, -17, 22, 21, FUR) + P('M-28,-104 C-40,-72 -46,-44 -45,-16 C-44,2 -28,4 0,4 C28,4 44,2 45,-16 C46,-44 40,-72 28,-104Z', FUR) +
        L('M-45,-30 Q-32,-34 -28,-14 M45,-30 Q32,-34 28,-14', EDGE, 1.8) + L('M0,-46 L0,-4', EDGE, 1.8) + paw(-34, 0, .95) + paw(34, 0, .95) + paw(-14, 0) + (o.noR ? '' : paw(14, 0)) + BIB, 'od-breathe') +
      (o.arm || '') + at(0, -126, head(o), o.headCls || 'od-nod');
  }

  /* ---- bits of scenery ---- */
  const bg = c => R(0, 0, 400, 300, c);
  const shadow = (x, y, rx) => E(x, y, rx, 8, 'rgba(40,34,50,.16)');
  const leaf = (c) => P('M0,-10 C9,-7 9,5 0,11 C-9,5 -9,-7 0,-10Z', c) + L('M0,-7 L0,14', 'rgba(90,45,15,.5)', 1.4);
  const flower = (x, y, c) => at(x, y, L('M0,0 L0,24', '#6FA15C', 2.5) + [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="3.6" ry="5" fill="${c}" transform="rotate(${a})"/>`).join('') + E(0, 0, 3, 3, '#F3C650'));
  const book = (x, y, w, c, c2) => R(x, y, w, 24, c, 5) + R(x + w - 14, y + 4, 14, 16, '#FFFBEF', 2) + L(`M${x + w - 12},${y + 9} h12 M${x + w - 12},${y + 14} h12`, '#D8CDB4', 1.2) + R(x + 16, y, 7, 24, c2) + R(x + 28, y, 3, 24, c2);

  const SCENES = [
    { name: 'A wave from the stairs', idea: 'See you next time.', svg: () => bg('#E5DFF0') +
      P('M0,196 L400,72 L400,300 L0,300Z', '#EFEAF6') + L('M-5,198 L405,71', '#FFFFFF', 8) +
      P('M400,112 L322,112 L322,164 L262,164 L262,214 L0,214 L0,300 L400,300Z', '#DCC5A9') + P('M400,112 L322,112 L322,124 L400,124Z M400,164 L262,164 L262,176 L400,176Z M400,214 L0,214 L0,226 L400,226Z', '#E9D6BE') +
      shadow(178, 268, 74) + at(178, 264, sit({ noR: 1, arm: at(27, -74, L('M5,11 Q28,-2 44,-34', FUR, 20) + pads(46, -42), 'od-wave') })) },

    { name: 'Rolling in the garden', idea: 'Get some fresh air.', svg: () => bg('#CFE5B4') +
      P('M0,0 L400,0 L400,58 Q330,84 250,66 T90,78 T0,64Z', '#C5A184') + [[30, 22], [78, 48], [140, 24], [206, 46], [270, 20], [330, 50], [376, 22]].map(p => L(`M${p[0]},${p[1]} l14,5`, '#A98468', 4)).join('') +
      [[24, 120], [60, 270], [150, 108], [330, 110], [376, 200], [300, 282], [20, 200], [190, 286]].map(p => L(`M${p[0]},${p[1]} l-4,-11 M${p[0]},${p[1]} l0,-14 M${p[0]},${p[1]} l5,-11`, '#93BF75', 2.4)).join('') +
      at(48, 236, leaf('#E08A3C'), '', 'rotate(50)') + at(352, 252, leaf('#D9653B'), '', 'rotate(-30)') + at(300, 92, leaf('#EBA94B'), '', 'rotate(110)') +
      E(206, 206, 126, 62, 'rgba(60,80,40,.18)') + at(200, 186, `<g transform="rotate(-74)">${teddy()}</g>`, 'od-roll') +
      at(96, -6, L('M0,0 C10,40 26,70 34,98', '#6FA15C', 4) + L('M0,0 C-8,34 -16,60 -36,82', '#83B36C', 4) + E(35, 102, 4, 10, '#D9BE72'), 'od-blade') +
      at(250, 0, leaf('#E08A3C'), 'od-fall') + at(340, 0, leaf('#D9653B'), 'od-fall od-d2') + at(170, 0, leaf('#EBA94B'), 'od-fall od-d3') },

    { name: 'A big stretch', idea: 'Have a big stretch.', svg: () => bg('#FBE6C8') +
      R(44, 26, 112, 112, '#FFFFFF', 8) + R(52, 34, 96, 96, '#BFE1F2', 4) + at(116, 66, E(0, 0, 17, 17, '#FFD35C') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0,-22 v-7" stroke="#FFD35C" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join(''), 'od-spin') + L('M100,34 L100,130 M52,82 L148,82', '#FFFFFF', 6) +
      R(0, 236, 400, 64, '#E2B98C') + E(208, 264, 178, 25, '#D9776A') + E(208, 264, 158, 19, '#E8998B') +
      at(306, 262, tail('M0,0 C26,-22 6,-58 30,-86', 'od-tail', -8, -100) +
        L('M-20,-70 L-26,-8', '#1D1C24', 21) + paw(-32, -3) +
        P('M-206,-46 C-176,-78 -120,-92 -66,-112 C-32,-126 4,-118 8,-84 C10,-56 8,-40 6,-6 L-16,-6 C-16,-24 -22,-38 -34,-48 C-70,-30 -118,-12 -166,-10 C-200,-8 -220,-28 -206,-46Z', FUR) +
        L('M-36,-50 Q-40,-80 -16,-90', EDGE, 1.8) + paw(-6, -3) +
        L('M-160,-24 L-244,-6', '#1D1C24', 18) + L('M-150,-18 L-226,0', FUR, 19) + paw(-252, -5) + paw(-234, 1) +
        bib(-182, -30, 19, 20) +
        at(-184, -66, head({ eyes: 'sleep', mouth: 'yawn' }), 'od-yhead'), 'od-stretch') },

    { name: 'Asleep on the books', idea: 'The books can wait.', svg: () => bg('#D3DAF0') +
      E(326, 62, 30, 30, '#FFF3C4') + E(338, 54, 26, 26, '#D3DAF0') + [[50, 44], [112, 78], [232, 34], [372, 122], [28, 128]].map((p, i) => at(p[0], p[1], P('M0,-6 L1.6,-1.6 L6,0 L1.6,1.6 L0,6 L-1.6,1.6 L-6,0 L-1.6,-1.6Z', '#FFFFFF'), 'od-twinkle od-d' + (i % 3 + 1))).join('') +
      R(0, 262, 400, 38, '#B79C86') + book(84, 238, 236, '#1F6F78', '#F0C36A') + book(98, 214, 216, '#C8604A', '#F6DDB6') + book(78, 190, 232, '#6D5A9C', '#D7CDEB') +
      at(200, 192, at(0, 0, P('M-92,0 C-104,-48 -52,-84 14,-84 C78,-84 106,-46 98,-8 C97,0 92,2 82,2 L-76,2 C-86,2 -91,4 -92,0Z', FUR) + L('M46,-4 C32,-34 56,-58 84,-46', EDGE, 1.8), 'od-sleepbreathe') +
        bib(-38, -12, 20, 13) + L('M92,-10 C84,2 40,-6 2,-8', FUR, 18) + L('M84,-18 C60,-16 30,-18 4,-18', EDGE, 1.6) + E(2, -7, 9, 9, FUR2) + paw(-72, -4) +
        at(-42, -44, `<g transform="rotate(-9)">${head({ eyes: 'sleep' })}</g>`, 'od-sleephead')) +
      ['z', 'Z', 'Z'].map((z, i) => at(206 + i * 24, 96 - i * 22, `<text style="fill:#6D5A9C;font:700 ${20 + i * 8}px Verdana,sans-serif">${z}</text>`, 'od-zzz od-d' + (i + 1))).join('') },

    { name: 'The butterfly', idea: 'Go and look outside.', svg: () => bg('#D4EDF4') +
      at(70, 56, E(0, 0, 26, 13, '#fff') + E(22, 5, 24, 11, '#fff') + E(-20, 6, 18, 9, '#fff'), 'od-cloud') + at(310, 38, E(0, 0, 24, 11, '#fff') + E(20, 5, 20, 9, '#fff'), 'od-cloud') +
      P('M0,226 Q110,186 220,216 T400,204 L400,300 L0,300Z', '#B4D794') + P('M0,252 Q140,228 400,250 L400,300 L0,300Z', '#9CC97C') +
      flower(48, 236, '#F2A0B5') + flower(84, 258, '#FFFFFF') + flower(330, 232, '#B79AE0') + flower(366, 256, '#F2A0B5') + flower(300, 262, '#FFFFFF') +
      shadow(200, 270, 74) + at(200, 266, sit({ headCls: 'od-track' })) +
      at(0, 0, `<g transform="translate(286 74)"><g class="od-flap">${P('M0,0 C-6,-20 -28,-22 -26,-6 C-25,2 -10,4 0,0 C-14,2 -20,14 -11,16 C-4,17 -1,8 0,0Z', '#F08A3E') + E(-17, -8, 4, 3.4, '#FFD98A')}${P('M0,0 C6,-20 28,-22 26,-6 C25,2 10,4 0,0 C14,2 20,14 11,16 C4,17 1,8 0,0Z', '#F08A3E') + E(17, -8, 4, 3.4, '#FFD98A')}</g>${L('M0,-7 L0,8', '#4A3428', 3.4)}${L('M0,-7 L-5,-15 M0,-7 L5,-15', '#4A3428', 1.4)}</g>`, 'od-flutter'), cls: 'od-s-fly' },

    { name: 'Playing with wool', idea: 'Go and play.', svg: () => bg('#F9DDE3') +
      [40, 120, 200, 280, 360].map(x => R(x - 3, 0, 6, 210, '#F5D1D9')).join('') + R(0, 206, 400, 94, '#D9BA98') + R(0, 206, 400, 7, '#FFF6F0') + E(200, 262, 172, 27, '#8FB9C4') + E(200, 262, 154, 21, '#A9CCD5') +
      at(200, 262, at(0, -56, tail('M0,0 C10,-34 -22,-46 -2,-84', 'od-tail', 24, -58) + E(0, -10, 58, 56, FUR) + L('M-44,-24 Q-52,6 -36,30 M44,-24 Q52,6 36,30', EDGE, 1.8), 'od-wiggle') +
        E(0, -22, 48, 26, FUR) + bib(0, -30, 22, 21) +
        at(-36, -24, L('M0,0 Q-24,6 -34,20', FUR, 20) + paw(-40, 22), 'od-batl') + at(36, -24, L('M0,0 Q24,6 34,20', FUR, 20) + paw(40, 22), 'od-batr') + at(0, -72, head(), 'od-yarnhead')) +
      at(200, 268, L('M0,14 C40,20 70,6 104,16 S160,8 190,18', '#D2527A', 3) , 'od-thread') +
      at(200, 266, at(0, 0, E(0, 0, 19, 19, '#E0668C') + L('M-15,-10 Q2,-4 9,16 M-18,0 Q-6,2 0,18 M-8,-16 Q10,-8 16,8 M2,-18 Q14,-12 18,-3 M-12,13 Q4,2 13,-13', '#B93F66', 2.2), 'od-ballspin'), 'od-ball'), cls: 'od-s-yarn' },

    { name: 'Jack in the box', idea: 'You finished!', svg: () => bg('#D6EBDD') + R(0, 248, 400, 52, '#B9D8C2') +
      [[60, 70, '#E0668C'], [96, 34, '#F0B440'], [40, 130, '#5AA0C8'], [104, 104, '#7B5EA7'], [132, 58, '#6BA368'], [150, 20, '#E08A3C'], [262, 24, '#5AA0C8'], [290, 62, '#E0668C'], [330, 34, '#6BA368'], [356, 88, '#F0B440'], [304, 112, '#E08A3C'], [350, 140, '#7B5EA7'], [214, 14, '#E0668C'], [70, 178, '#6BA368'], [336, 184, '#5AA0C8'], [28, 38, '#7B5EA7'], [376, 46, '#E0668C']].map((c, i) =>
        `<g transform="translate(${c[0]} ${c[1]})"><g class="od-conf" style="--x:${200 - c[0]}px;--y:${190 - c[1]}px"><g class="od-bobble od-d${i % 3 + 1}">${i % 3 ? R(-5, -3.5, 10, 7, c[2], 1.5, `transform="rotate(${i * 37})"`) : E(0, 0, 4.5, 4.5, c[2])}</g></g></g>`).join('') +
      E(200, 272, 124, 10, 'rgba(30,60,45,.16)') + P('M112,186 L288,186 L276,170 L124,170Z', '#8E6A45') +
      `<svg x="0" y="-60" width="400" height="250" viewBox="0 0 400 250">${at(200, 288, at(0, 0, P('M-34,-100 C-46,-60 -48,-20 -46,20 L46,20 C48,-20 46,-60 34,-100Z', FUR) + BIB + at(0, -126, head(), 'od-nod'), 'od-pop'))}</svg>` +
      P('M112,186 L288,186 L282,272 L118,272Z', '#D3A875') + P('M112,186 L288,186 L287,200 L113,200Z', '#C09361') + P('M112,186 L72,204 L82,224 L114,206Z M288,186 L328,204 L318,224 L286,206Z', '#E0BB8B') +
      R(188, 200, 24, 72, '#E8D3A8') + at(0, 0, paw(158, 187, 1.15) + paw(242, 187, 1.15), 'od-paws') +
      `<text x="153" y="246" text-anchor="middle" style="fill:#8E6A45;font:700 17px Verdana,sans-serif;letter-spacing:0">ODIN</text>`, cls: 'od-s-box' },

    { name: 'Snack time', idea: 'Get a drink and a snack.', svg: () => bg('#FCEBB9') +
      R(0, 0, 400, 204, '#FCEBB9') + Array.from({ length: 27 }, (_, i) => (i % 2 ? R(i % 9 * 48 - 16, 60 + Math.floor(i / 9) * 48, 48, 48, '#F9E3A2') : '')).join('') + R(0, 204, 400, 96, '#CFDDE0') + R(0, 204, 400, 8, '#FFFFFF') +
      shadow(200, 270, 92) + at(200, 256, sit({ headCls: 'od-munch', mouth: 'lick' })) +
      at(200, 278, E(0, -34, 52, 10, '#2F6E8E') + [[-30, -37], [-16, -41], [0, -39], [14, -42], [28, -37], [-8, -36], [8, -36]].map(p => E(p[0], p[1], 7, 5, '#B77A45')).join('') + P('M-54,-34 L54,-34 L64,2 Q0,10 -64,2Z', '#4A9CC0') + P('M-54,-34 L54,-34 L56,-27 L-56,-27Z', '#6DB7D6') + `<text y="-5" text-anchor="middle" style="fill:#fff;font:700 20px Verdana,sans-serif;letter-spacing:.08em">ODIN</text>`) +
      [[-34, 1], [30, 2], [-14, 3], [46, 3]].map(c => at(200 + c[0], 238, E(0, 0, 4, 3, '#B77A45'), 'od-crumb od-d' + c[1])).join('') +
      at(334, 274, P('M-19,-62 L19,-62 L14,0 L-14,0Z', 'rgba(255,255,255,.75)') + P('M-17,-44 L17,-44 L13.5,-2 L-13.5,-2Z', '#F5A04C') + L('M4,-40 L14,-84', '#E0668C', 5) + E(-5, -32, 2, 2, '#FFD9A8') + E(4, -18, 2.4, 2.4, '#FFD9A8')) +
      at(64, 276, E(0, -2, 40, 8, '#FFFFFF') + E(-12, -10, 17, 8, '#D9A058') + E(12, -11, 17, 8, '#D9A058') + E(0, -19, 17, 8, '#E3AE68') + [[-6, -21], [4, -18], [6, -23], [-18, -11], [18, -12]].map(p => E(p[0], p[1], 2, 1.6, '#6B4326')).join('')), cls: 'od-s-snack' },

    { name: 'Odin the Viking', idea: 'You worked like a hero.', svg: () => bg('#F9DCC0') + E(318, 150, 40, 40, '#F7B267') +
      raven(74, 54, 1) + raven(338, 60, 2) + P('M0,196 q25,-14 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 V300 H0Z', '#8CC3CF') +
      at(200, 236, L('M0,-14 L0,-222', '#8A5F3C', 8) + P('M-94,-212 Q0,-200 94,-212 Q108,-150 92,-84 Q0,-66 -92,-84 Q-108,-150 -94,-212Z', '#FBF3E2') + [-1, 1].map(s => P(`M${s * 94},-212 Q${s * 78},-210 ${s * 62},-208.4 Q${s * 72},-146 ${s * 60},-78 Q${s * 78},-80.5 ${s * 92},-84 Q${s * 108},-150 ${s * 94},-212Z`, '#D9624F')).join('') + P('M-24,-206 Q0,-204 24,-206 Q30,-140 24,-74 Q0,-72 -24,-74 Q-30,-140 -24,-206Z', '#D9624F') +
        at(0, 28, P('M-34,-100 C-44,-70 -46,-44 -46,-10 L46,-10 C46,-44 44,-70 34,-100Z', FUR) + BIB + at(30, -70, L('M4,11 Q27,-2 42,-32', FUR, 20) + pads(44, -40), 'od-wave') +
          at(0, -126, head({ over: P('M-36,-24 C-36,-64 -18,-76 0,-76 C18,-76 36,-64 36,-24 Q0,-34 -36,-24Z', '#A9B1BD') + P('M-20,-69 C-28,-60 -31,-48 -31,-34 L-22,-36 C-22,-50 -18,-62 -12,-73Z', '#C9D0D9') + P('M-5,-77 L5,-77 L6,-28 L-6,-28Z', '#E0B04A') + P('M-39,-17 Q0,-31 39,-17 L38,-29 Q0,-42 -38,-29Z', '#E0B04A') + [-28, -14, 14, 28].map(x => E(x, -29 + x * x / 130 - 1, 2.2, 2.2, '#9A7120')).join('') }), 'od-nod')) +
        P('M-128,-22 C-96,8 -60,14 0,14 C60,14 96,8 128,-22 C120,34 84,56 0,56 C-84,56 -120,34 -128,-22Z', '#A56A3F') + L('M-117,2 C-84,28 -50,31 0,31 C50,31 84,28 117,2', '#7F4D2A', 3) +
        P('M-112,4 C-140,-20 -128,-52 -146,-66 C-152,-72 -164,-70 -170,-64 L-166,-78 C-158,-92 -132,-92 -124,-74 C-114,-50 -122,-26 -98,2Z', '#A56A3F') + E(-146, -77, 3, 3, '#FFF3C4') + P('M-134,-86 L-130,-98 L-124,-80Z M-122,-72 L-112,-78 L-117,-60Z', '#E0B04A') + L('M118,-10 C138,-28 134,-52 150,-58 C160,-60 164,-50 156,-46', '#A56A3F', 13) +
        [[-72, '#D9624F'], [-24, '#F0C36A'], [24, '#D9624F'], [72, '#F0C36A']].map(s => E(s[0], 20 - Math.abs(s[0]) / 14, 17, 17, s[1]) + E(s[0], 20 - Math.abs(s[0]) / 14, 6, 6, '#8A8F99')).join(''), 'od-ship') +
      at(0, 0, P('M-50,262 q25,-16 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 V310 H-50Z', '#5FA6B8'), 'od-sea') + at(0, 0, P('M-50,282 q25,-14 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 V310 H-50Z', '#4390A5'), 'od-sea od-sea2') },

    { name: 'Oops, no more pencils', idea: 'Put your pencil down.', svg: () => bg('#DCE8D2') +
      R(264, 34, 104, 78, '#FFFFFF', 6) + R(271, 41, 90, 64, '#A9CDE0', 3) + P('M271,105 L300,68 L320,90 L336,74 L361,105Z', '#7FA97A') + E(344, 56, 7, 7, '#FFE08A') +
      at(0, 0, L('M112,204 L176,203 Q194,204 209,213', FUR, 20), 'od-push') + // the arm slides out from behind him
      at(150, 284, tail('M0,0 C-34,4 -58,-30 -48,-62', 'od-tail', -30, -52) + at(0, 0, P('M-28,-104 C-42,-72 -48,-44 -47,24 L47,24 C48,-44 42,-72 28,-104Z', FUR) + BIB, 'od-breathe') + at(0, -126, head(), 'od-sly')) +
      R(0, 226, 306, 16, '#C58F5C', 4) + R(0, 238, 306, 6, '#A87444') + R(256, 242, 18, 60, '#B57F4E') + R(20, 242, 18, 60, '#B57F4E') +
      book(18, 202, 84, '#1F6F78', '#F0C36A') + paw(116, 224, 1.05) +
      at(0, 0, paw(214, 217, 1.05), 'od-push') +
      at(241, 226, at(0, 0, L('M-6,-28 L-9,-56', '#F0B440', 6) + P('M-12.2,-55 L-5.9,-56 L-10,-64Z', '#F6DDB6') + L('M1,-28 L1,-60', '#E0668C', 6) + P('M-2,-60 L4,-60 L1,-69Z', '#F6DDB6') + L('M7,-28 L11,-52', '#5AA0C8', 6) + P('M8,-52 L14.2,-51 L12.4,-60Z', '#F6DDB6') + R(-14, -34, 28, 34, '#7B5EA7', 4) + R(-14, -26, 28, 5, '#A993CF'), 'od-pot')), cls: 'od-s-desk' }
  ];

  // lying on his back, seen from above (drawn head-up, the scene turns it on its side)
  function teddy() {
    return tail('M0,0 C10,34 -22,44 -12,72', 'od-tail', 0, 70) +
      at(-32, 56, L('M0,0 L-34,24', FUR, 27) + pads(-40, 30), 'od-kickl') + at(32, 56, L('M0,0 L34,24', FUR, 27) + pads(40, 30), 'od-kickr') +
      P('M-32,-50 C-46,-20 -58,20 -52,52 C-46,82 -22,88 0,88 C22,88 46,82 52,52 C58,20 46,-20 32,-50Z', FUR) + P('M0,-22 C-24,-14 -34,22 -30,50 C-26,72 -12,78 0,78 C12,78 26,72 30,50 C34,22 24,-14 0,-22Z', '#4A3634') + P('M0,34 C-13,38 -16,56 -10,68 C-6,74 6,74 10,68 C16,56 13,38 0,34Z', '#9C7F78') + L('M-5,46 l-2,12 M0,42 l0,14 M5,46 l2,12', '#E9DEDA', 1.6) +
      `<g transform="translate(0 46)">${BIB}</g>` +
      at(-34, -30, L('M0,0 Q-32,-4 -40,-28', FUR, 21) + pads(-41, -36), 'od-batup') + at(34, -26, L('M0,0 Q26,6 30,-10', FUR, 21) + pads(31, -16), 'od-flop') +
      at(0, -84, `<g transform="rotate(16)">${head({ eyes: 'happy' })}</g>`, 'od-nod');
  }
  function raven(x, y, n) {
    return at(x, y, P('M-20,2 C-8,-8 8,-7 14,-3 C18,-8 27,-6 28,-1 L36,2 L27,4 C20,12 0,12 -12,7 L-28,12Z', '#3A3947') + E(24, -1.5, 1.4, 1.4, '#fff') + at(0, 0, P('M-8,0 C-14,-20 -4,-30 -22,-38 C2,-38 14,-18 10,0Z', '#4F4D5F'), 'od-wing'), 'od-raven od-r' + n);
  }

  const CSS = `
.odin { max-width: 520px; margin: 0 auto 1em; text-align: center; }
.odin-say { position: relative; display: inline-block; background: #FFFFFF; color: #1F2328; border: 3px solid #33313D; border-radius: 24px; padding: .5em 1.1em; margin: 0 0 20px; line-height: 1.45; animation: od-say .45s .15s cubic-bezier(.3,1.5,.6,1) both; }
.odin-say b { display: block; font-size: 1.3em; } .odin-say span { display: block; font-weight: 700; }
.odin-say::before, .odin-say::after { content: ''; position: absolute; left: 50%; border: solid transparent; border-bottom: 0; }
.odin-say::before { bottom: -19px; margin-left: -14px; border-width: 17px 14px 0; border-top-color: #33313D; }
.odin-say::after { bottom: -13px; margin-left: -10px; border-width: 13px 10px 0; border-top-color: #FFFFFF; }
.odin-pic { display: block; width: 100%; height: auto; border-radius: 22px; overflow: hidden; }
.odin-idea { margin: .6em 0 0; font-weight: 700; }
@keyframes od-say { from { transform: scale(.4); opacity: 0; } }
.odin-pic * { transform-origin: 0 0; }
.od-talk { transform: scaleY(0); animation: od-talk .34s .5s 8; } @keyframes od-talk { 0%, 100% { transform: scaleY(.1); } 50% { transform: scaleY(1); } }
.od-blink { animation: od-blink 4.6s infinite; } @keyframes od-blink { 0%, 93%, 100% { transform: scaleY(1); } 96.5% { transform: scaleY(.06); } }
.od-earl { animation: od-ear 5.3s 1s infinite; } .od-earr { animation: od-ear 6.1s 2.4s infinite; } @keyframes od-ear { 0%, 90%, 100% { transform: none; } 93%, 97% { transform: rotate(-3deg); } 95% { transform: rotate(3deg); } }
.od-tail { animation: od-tail 2.8s ease-in-out infinite; } @keyframes od-tail { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(9deg); } }
.od-breathe { animation: od-breathe 3.2s ease-in-out infinite; } @keyframes od-breathe { 50% { transform: scale(1.012, 1.018); } }
.od-nod { animation: od-nod 4s ease-in-out infinite; } @keyframes od-nod { 0%, 100% { transform: rotate(-2.5deg); } 50% { transform: rotate(3deg) translateY(1.5px); } }
.od-wave { animation: od-wave 3.6s ease-in-out infinite; } @keyframes od-wave { 0%, 56%, 100% { transform: rotate(4deg); } 8%, 24%, 40% { transform: rotate(-13deg); } 16%, 32%, 48% { transform: rotate(15deg); } }
.od-d1 { animation-delay: .3s !important; } .od-d2 { animation-delay: 1.3s !important; } .od-d3 { animation-delay: 2.4s !important; }
.od-roll { animation: od-roll 3.4s ease-in-out infinite; } @keyframes od-roll { 0%, 100% { transform: rotate(-7deg) translateX(-5px); } 50% { transform: rotate(8deg) translateX(7px); } }
.od-kickl { animation: od-kick 1.7s ease-in-out infinite; } .od-kickr { animation: od-kick 1.7s .85s ease-in-out infinite; } @keyframes od-kick { 50% { transform: rotate(16deg); } }
.od-batup { animation: od-batup 1.7s ease-in-out infinite; } @keyframes od-batup { 0%, 100% { transform: rotate(-12deg); } 45% { transform: rotate(16deg); } }
.od-flop { animation: od-kick 3.4s ease-in-out infinite; }
.od-blade { animation: od-blade 1.7s ease-in-out infinite; } @keyframes od-blade { 0%, 100% { transform: rotate(5deg); } 50% { transform: rotate(-6deg); } }
.od-fall { animation: od-fall 7s linear infinite backwards; } @keyframes od-fall { 0% { transform: translate(0, -20px); } 25% { transform: translate(-26px, 65px) rotate(70deg); } 50% { transform: translate(8px, 150px) rotate(20deg); } 75% { transform: translate(-22px, 235px) rotate(100deg); } 100% { transform: translate(6px, 325px) rotate(50deg); } }
.od-spin { animation: od-spin 24s linear infinite; } @keyframes od-spin { to { transform: rotate(360deg); } }
.od-stretch { animation: od-stretch 4.4s ease-in-out infinite; } @keyframes od-stretch { 0%, 12%, 100% { transform: scale(.93, 1.03); } 45%, 70% { transform: scale(1.05, .97); } }
.od-yhead { animation: od-yhead 4.4s ease-in-out infinite; } @keyframes od-yhead { 0%, 12%, 100% { transform: rotate(4deg); } 45%, 70% { transform: rotate(-11deg) translateY(-3px); } }
.od-yawn { animation: od-yawn 4.4s ease-in-out infinite; } @keyframes od-yawn { 0%, 12%, 100% { transform: scale(.55, .12); } 45%, 70% { transform: scale(1, .95); } }
.od-sleepbreathe { animation: od-sleepb 4s ease-in-out infinite; } @keyframes od-sleepb { 50% { transform: scale(1.01, 1.05); } }
.od-sleephead { animation: od-sleeph 4s ease-in-out infinite; } @keyframes od-sleeph { 50% { transform: translateY(-2.5px); } }
.od-zzz { animation: od-zzz 4s ease-in-out infinite backwards; } @keyframes od-zzz { 0% { transform: translate(-14px, 18px) scale(.5); opacity: 0; } 35%, 65% { opacity: 1; } 100% { transform: translate(12px, -18px) scale(1.1); opacity: 0; } }
.od-twinkle { animation: od-twinkle 3s ease-in-out infinite; } @keyframes od-twinkle { 50% { transform: scale(.4); opacity: .4; } }
.od-cloud { animation: od-cloud 14s ease-in-out infinite; } @keyframes od-cloud { 50% { transform: translateX(26px); } }
.od-flap { animation: od-flap .36s ease-in-out infinite; } @keyframes od-flap { 50% { transform: scaleX(.3); } }
.od-flutter { animation: od-flutter 9s ease-in-out infinite; } @keyframes od-flutter { 0%, 100% { transform: none; } 12% { transform: translate(24px, -34px); } 24% { transform: translate(-60px, -46px); } 36% { transform: translate(-190px, -20px); } 46% { transform: translate(-206px, 50px); } 56% { transform: translate(-130px, 12px); } 64%, 84% { transform: translate(-86px, 69px); } }
.od-track { animation: od-track 9s ease-in-out infinite; } @keyframes od-track { 0%, 100% { transform: rotate(5deg); } 24% { transform: rotate(0) translateY(-2px); } 40%, 48% { transform: rotate(-7deg); } 64%, 84% { transform: none; } }
.od-s-fly .od-pl { animation: od-pl 9s ease-in-out infinite; } @keyframes od-pl { 0%, 100% { transform: translate(5px, -2px); } 12% { transform: translate(5px, -3px); } 24% { transform: translate(1px, -4px); } 36% { transform: translate(-5px, -3px); } 46% { transform: translate(-5px, 1px); } 56% { transform: translate(-3px, -2px); } 64%, 84% { transform: translate(5.5px, 2.5px); } }
.od-s-fly .od-pr { animation: od-pr 9s ease-in-out infinite; } @keyframes od-pr { 0%, 100% { transform: translate(5px, -2px); } 12% { transform: translate(5px, -3px); } 24% { transform: translate(1px, -4px); } 36% { transform: translate(-5px, -3px); } 46% { transform: translate(-5px, 1px); } 56% { transform: translate(-3px, -2px); } 64%, 84% { transform: translate(-5.5px, 2.5px); } }
.od-wiggle { animation: od-wiggle .7s ease-in-out infinite; } @keyframes od-wiggle { 0%, 100% { transform: translateX(-4px) rotate(-2deg); } 50% { transform: translateX(4px) rotate(2deg); } }
.od-ball { animation: od-ball 2.8s cubic-bezier(.4,.1,.5,1) infinite; } @keyframes od-ball { 0%, 100% { transform: translateX(-54px); } 50% { transform: translateX(54px); } }
.od-ballspin { animation: od-bspin 2.8s cubic-bezier(.4,.1,.5,1) infinite; } @keyframes od-bspin { 0%, 100% { transform: rotate(-160deg); } 50% { transform: rotate(160deg); } }
.od-thread { animation: od-ball 2.8s cubic-bezier(.4,.1,.5,1) infinite; }
.od-batl { animation: od-batl 2.8s ease-in-out infinite; } @keyframes od-batl { 0%, 12%, 80% { transform: none; } 91% { transform: rotate(20deg); } 100% { transform: rotate(-14deg); } }
.od-batr { animation: od-batr 2.8s ease-in-out infinite; } @keyframes od-batr { 0%, 30%, 62%, 100% { transform: none; } 41% { transform: rotate(-20deg); } 50% { transform: rotate(14deg); } }
.od-yarnhead { animation: od-yarnh 2.8s ease-in-out infinite; } @keyframes od-yarnh { 0%, 100% { transform: rotate(-6deg) translateX(-6px); } 50% { transform: rotate(6deg) translateX(6px); } }
.od-s-yarn .od-pl, .od-s-yarn .od-pr { animation: od-yarnp 2.8s ease-in-out infinite; } @keyframes od-yarnp { 0%, 100% { transform: translate(-4px, 3px); } 50% { transform: translate(4px, 3px); } }
.od-pop { animation: od-pop 2.6s both; } @keyframes od-pop { 0% { transform: translateY(150px); } 16%, 58% { transform: translateY(54px); } 66% { transform: translateY(68px); } 80% { transform: translateY(-12px); } 90% { transform: translateY(5px); } 100% { transform: none; } }
.od-s-box .od-pl, .od-s-box .od-pr { animation: od-peep 2.6s; } @keyframes od-peep { 0%, 18% { transform: none; } 24%, 36% { transform: translateX(-5px); } 42%, 54% { transform: translateX(5px); } 62%, 100% { transform: none; } }
.od-s-box .od-talk { animation-delay: 2.5s; }
.od-paws { animation: od-paws 2.6s both; } @keyframes od-paws { 0%, 70% { transform: translateY(24px); opacity: 0; } 76% { opacity: 1; } 84% { transform: translateY(-5px); } 100% { transform: none; opacity: 1; } }
.od-conf { animation: od-conf 1.1s 1.85s cubic-bezier(.15,.8,.4,1) both; } @keyframes od-conf { 0% { transform: translate(var(--x), var(--y)) scale(.1) rotate(-200deg); opacity: 0; } 15% { opacity: 1; } 100% { transform: none; opacity: 1; } }
.od-bobble { animation: od-bobble 3s ease-in-out infinite; } @keyframes od-bobble { 50% { transform: translateY(9px) rotate(40deg); } }
.od-munch { animation: od-munch 5.6s ease-in-out infinite; } @keyframes od-munch { 0%, 38%, 100% { transform: none; } 48% { transform: translateY(74px); } 53% { transform: translateY(68px); } 58% { transform: translateY(74px); } 63% { transform: translateY(68px); } 68% { transform: translateY(74px); } 78% { transform: none; } }
.od-lick { transform: scaleY(0); animation: od-lick 5.6s ease-in-out infinite; } @keyframes od-lick { 0%, 78%, 100% { transform: scaleY(0); } 82% { transform: translateX(-4px) scaleY(1); } 88% { transform: translateX(4px) scaleY(.9); } 92% { transform: scaleY(0); } }
.od-s-snack .od-blink { animation: od-eatblink 5.6s infinite; } @keyframes od-eatblink { 0%, 42%, 76%, 100% { transform: none; } 47%, 71% { transform: scaleY(.08); } }
.od-s-snack .od-crumb { opacity: 0; animation: od-crumb 5.6s linear infinite; animation-delay: 0s !important; } @keyframes od-crumb { 0%, 48% { transform: none; opacity: 0; } 50% { opacity: 1; } 56% { transform: translateY(-30px); opacity: 1; } 64%, 100% { transform: translateY(26px); opacity: 0; } }
.od-s-snack .od-d2 { animation-name: od-crumb2; } @keyframes od-crumb2 { 0%, 56% { transform: none; opacity: 0; } 58% { opacity: 1; } 64% { transform: translate(14px, -34px); opacity: 1; } 72%, 100% { transform: translate(24px, 26px); opacity: 0; } }
.od-s-snack .od-d3 { animation-name: od-crumb3; } @keyframes od-crumb3 { 0%, 62% { transform: none; opacity: 0; } 64% { opacity: 1; } 69% { transform: translate(-12px, -26px); opacity: 1; } 76%, 100% { transform: translate(-22px, 26px); opacity: 0; } }
.od-ship { animation: od-ship 4s ease-in-out infinite; } @keyframes od-ship { 0%, 100% { transform: rotate(-3deg) translateY(2px); } 50% { transform: rotate(3deg) translateY(-3px); } }
.od-sea { animation: od-sea 3s linear infinite; } .od-sea2 { animation-duration: 4.4s; animation-direction: reverse; } @keyframes od-sea { to { transform: translateX(50px); } }
.od-raven { animation: od-raven 6s ease-in-out infinite; } .od-r2 { animation-delay: -3s; } @keyframes od-raven { 0%, 100% { transform: translate(-8px, 5px); } 50% { transform: translate(12px, -9px); } }
.od-wing { animation: od-wing .9s ease-in-out infinite; } @keyframes od-wing { 50% { transform: scaleY(-.45); } }
.od-push { animation: od-push 7s ease-in-out infinite; } @keyframes od-push { 0%, 24% { transform: none; } 28%, 36% { transform: translateX(22px); } 40%, 48% { transform: translateX(44px); } 52%, 60% { transform: translateX(67px); } 70%, 100% { transform: none; } }
.od-pot { animation: od-pot 7s ease-in-out infinite; } @keyframes od-pot { 0%, 24% { transform: none; opacity: 1; } 28%, 36% { transform: translateX(22px); } 40%, 48% { transform: translateX(44px); } 52% { transform: translateX(67px); animation-timing-function: ease-in; } 62% { transform: translate(98px, 130px) rotate(130deg); opacity: 1; } 63%, 90% { transform: translate(98px, 130px) rotate(130deg); opacity: 0; } 91% { transform: translateY(-14px); opacity: 0; } 97%, 100% { transform: none; opacity: 1; } }
.od-sly { animation: od-sly 7s ease-in-out infinite; } @keyframes od-sly { 0%, 20%, 100% { transform: none; } 26%, 56% { transform: rotate(4deg); } 64%, 78% { transform: rotate(10deg) translateX(5px); } }
.od-s-desk .od-pl, .od-s-desk .od-pr { animation: od-slyp 7s infinite; } @keyframes od-slyp { 0%, 20%, 30%, 34%, 42%, 46%, 82%, 100% { transform: none; } 23%, 28%, 36%, 40%, 49%, 56% { transform: translate(5px, 2px); } 64%, 78% { transform: translate(5px, 5px); } }
@media (prefers-reduced-motion: reduce) { .odin * { animation: none !important; } }`;

  function css() {
    if (document.getElementById('odin-css')) return;
    const st = document.createElement('style'); st.id = 'odin-css'; st.textContent = CSS; document.head.appendChild(st);
  }
  function pic(i) {
    css();
    const s = SCENES[i];
    return `<svg class="odin-pic ${s.cls || ''}" viewBox="0 0 400 300" role="img" aria-label="Cartoon of Odin the cat: ${s.name}">${s.svg()}</svg>`;
  }
  function next() {
    const KEY = 'revise.odin';
    let st = {};
    try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
    let left = (Array.isArray(st.left) ? st.left : []).filter(i => SCENES[i]);
    if (!left.length) left = SCENES.map((s, i) => i).filter(i => i !== st.last);
    const i = left.splice(Math.floor(Math.random() * left.length), 1)[0];
    try { localStorage.setItem(KEY, JSON.stringify({ left, last: i })); } catch (e) { }
    return i;
  }
  function html(i, extra) {
    return `<div class="odin"><div class="odin-say"><b>Well done!</b><span>Now take a break.</span></div>${pic(i)}<p class="odin-idea">${SCENES[i].idea}</p>${extra || ''}</div>`;
  }
  return { html, pic, next, scenes: SCENES.map(s => ({ name: s.name, idea: s.idea })) };
})();
