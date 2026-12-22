/* Biology – Year 9 (KS3): pictures to draw and label on paper in the guided sessions (see "Draw and label" in shared/engine.js).
   draw(topic id, [[diagram, title, what to draw, labels, other words to hide], ...]), best picture first.
   Labels must match the words in the diagram exactly. A label split over two lines is a list. "What to draw" must not give the labels away. */
(function (secs) {
const draw = (id, list) => { const s = secs.find(x => x.id === id); if (s) s.draw = list.map(([d, t, how, labels, off]) => ({ d, t, how, labels, off })); };

draw('cells', [
  ['cells', 'Animal cell and plant cell', 'Draw two cells side by side. Make the animal cell round. Make the plant cell a box with a thick edge. Put the parts inside each one.',
    ['nucleus', 'mitochondrion', 'cytoplasm', 'cell membrane', 'cell wall', 'vacuole', 'chloroplast']],
  ['nd_cells_5', 'Light microscope', 'Draw a microscope from the side. Start at the top, where you look in, and work down to the bottom.',
    ['eyepiece lens', 'objective lens', 'slide', 'stage', 'focus wheel', 'light']]
]);
draw('skeleton', [
  ['nd_skeleton_2', 'Muscles that move the arm', 'Draw the arm twice: once bent and once straight. Draw a muscle above and below the bone each time. Shade the muscle that is contracting.',
    ['biceps', 'triceps', 'bending', 'straightening']],
  ['nd_skeleton_1', 'Types of joint', 'Draw three simple pictures: a joint like the elbow, a joint like the hip, and the joints in the skull. Add arrows to show how they move.',
    ['hinge', 'ball and socket', 'fixed']]
]);
draw('digestion', [
  ['digestion', 'The path of food', 'Draw a flow chart with seven boxes, from where food goes in to where waste comes out. Join the boxes with arrows.',
    ['Mouth', 'Oesophagus', 'Stomach', 'Small intestine', 'Large intestine', 'Rectum', 'Anus']],
  ['nd_digestion_4', 'What enzymes break down', 'Draw three rows. On the left, draw a big food molecule. On the right, draw the small pieces it becomes. Write the enzyme on the arrow.',
    ['carbohydrase', 'starch', 'sugars', 'protease', 'protein', 'amino acids', 'lipase', 'fat', 'fatty acids and glycerol']]
]);
draw('breathing', [
  ['nd_breathing_0', 'The breathing system', 'Draw the two lungs, the tubes that take air into them, and the muscle underneath.',
    ['trachea', 'bronchus', 'bronchiole', 'alveoli', 'diaphragm'], ['windpipe', 'air sacs']],
  ['alveolus', 'Gas exchange', 'Draw one air sac and a tiny blood vessel next to it. Add two arrows to show which way each gas moves.',
    ['alveolus', 'oxygen', 'carbon dioxide', 'capillary (blood)']]
]);
draw('respiration', [
  ['nd_respiration_1', 'Aerobic respiration', 'Draw the part of the cell where it happens. Draw two arrows going in, two arrows coming out, and one more for what is released.',
    ['glucose', 'oxygen', 'mitochondrion', 'CO₂', 'water', 'lots of energy']],
  ['nd_respiration_3', 'Fermentation in yeast', 'Draw a yeast cell. Draw one arrow going in and two arrows coming out.',
    ['glucose', 'yeast', 'ethanol', 'CO₂']]
]);
draw('drugs', [
  ['nd_drugs_3', 'What alcohol does to the body', 'Draw the outline of a person. Draw the three organs that alcohol harms. Next to each one, write what happens to it.',
    ['brain', 'heart', 'liver']],
  ['nd_drugs_1', 'Drugs and nerve signals', 'Draw three lines. On each line draw bars for the nerve signals: first with no drug, then with each type of drug.',
    ['normal', 'stimulant', 'depressant'], ['faster', 'slower']]
]);
draw('reproduction', [
  ['flower', 'Parts of a flower', 'Draw a flower cut in half. Draw the female part in the middle, a male part on each side, and the parts around them.',
    ['stigma', 'style', 'ovary', 'ovule', 'anther', 'filament', 'petal', 'sepal'], ['= anther + filament', '= stigma + style + ovary']],
  ['nd_reproduction_0', 'Paths of the sperm and the egg', 'Draw two rows of three boxes, joined with arrows. The top row is the path of the sperm. The bottom row is the path of the egg.',
    ['testes', 'sperm duct', 'urethra', 'ovary', 'oviduct', 'uterus']]
]);
draw('photosynthesis', [
  ['nd_photosynthesis_0', 'Photosynthesis', 'Draw a plant in the soil, with the Sun above it. Add arrows for what goes in and what comes out. Show what is made in the leaves.',
    ['light', 'carbon dioxide in', 'water in', 'oxygen out', 'glucose']],
  ['nd_photosynthesis_1', 'Inside a leaf', 'Draw a slice through a leaf. Draw a row of tall cells at the top, round cells with gaps below, and a small hole at the bottom.',
    ['palisade', 'air spaces', 'vein', 'stoma']]
]);
draw('ecosystems', [
  ['nd_ecosystems_1', 'A food chain', 'Draw a food chain with three living things. Make the arrows point the way the energy goes. Under each one, write its job in the chain.',
    ['producer', 'primary consumer', 'secondary consumer']],
  ['nd_ecosystems_5', 'How nature recycles', 'Draw four boxes in a circle, joined with arrows. Start with the living things that make their own food.',
    ['plants', 'animals', 'decomposers', 'minerals in soil']]
]);
draw('inheritance', [
  ['nd_inheritance_0', 'From cell to gene', 'Draw four pictures in a row, zooming in each time. Start with a whole cell. Then mark one short piece of the last picture.',
    ['cell', 'nucleus', 'chromosome', 'DNA', 'one gene']],
  ['variation', 'Two kinds of variation', 'Draw two graphs side by side. For blood groups, draw bars with gaps between them. For height, draw bars that touch and make a hill shape.',
    ['Blood group – discontinuous', 'Height – continuous']]
]);
})(window.SUBJECT.parts.flatMap(p => p.sections));
