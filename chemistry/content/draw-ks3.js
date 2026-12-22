/* Chemistry – Year 9 (KS3): pictures to draw and label on paper in the guided sessions.
   Same format as biology/content/draw-ks3.js: [diagram, title, what to draw, labels, other words to hide]. */
(function (secs) {
const draw = (id, list) => { const s = secs.find(x => x.id === id); if (s) s.draw = list.map(([d, t, how, labels, off]) => ({ d, t, how, labels, off })); };

draw('particles', [
  ['nd_particles_2', 'Changing state', 'Draw three boxes in a row, with the particles in each one. Start with the most ordered. Add arrows both ways between the boxes, and one long arrow over the top.',
    ['solid', 'liquid', 'gas', 'melt', 'freeze', 'boil', 'condense', 'sublimation']],
  ['brownian', 'Brownian motion', 'Draw one big particle with lots of tiny particles around it. Show the zigzag path the big one takes. Write why it moves like that.',
    ['smoke particle', 'air particles hit it unevenly → random zigzag path']]
]);
draw('atoms', [
  ['ecm', 'Elements, compounds and mixtures', 'Draw four boxes of particles: single atoms, pairs of the same atom, pairs of different atoms joined, and different things that are not joined.',
    ['Element (atoms)', 'Element (molecules)', 'Compound', 'Mixture']],
  ['nd_atoms_2', 'Four molecules', 'Draw four molecules. The first three have two atoms that are the same. The last one has three atoms. Write the formula under each one.',
    ['H₂', 'O₂', 'N₂', 'H₂O'], ['H', 'O', 'N']]
]);
draw('separating', [
  ['nd_separating_4', 'Distillation', 'Draw a flask of salt water being heated. Draw the sloping tube that cools the steam, and a beaker to catch what drips out.',
    ['steam', 'condenser', ['pure', 'water']]],
  ['nd_separating_2', 'Filtration', 'Draw a beaker with the filter equipment above it. Show the solid that gets stuck and the liquid that goes through.',
    ['filter paper', 'funnel', 'residue', 'filtrate']]
]);
draw('reactions', [
  ['nd_reactions_7', 'Testing for gases', 'Draw three test tubes, one for each gas. Show the test, and write what you see.',
    ['hydrogen', 'squeaky pop', 'oxygen', 'splint relights', 'carbon dioxide', 'limewater goes milky']],
  ['nd_reactions_8', 'What a catalyst does', 'Draw a graph with two axes. Draw two curves that end at the same height. Make one of them steeper.',
    ['gas made', 'time', 'with a catalyst', 'without']]
]);
draw('acids', [
  ['ph', 'The pH scale', 'Draw a long strip with 15 boxes, numbered 0 to 14. Colour it from red, through green in the middle, to purple.',
    ['ACID', 'NEUTRAL', 'ALKALI']],
  ['nd_acids_4', 'Neutralisation', 'Draw three beakers: two to mix together, then an arrow to what they make. Write the pH under each one.',
    ['acid', 'pH 1', 'alkali', 'pH 14', 'salt + water', 'pH 7']]
]);
draw('metals', [
  ['nd_metals_7', 'What makes iron rust', 'Draw three test tubes with an iron nail in each one. Change what the nail can touch each time. Write if it rusts or not.',
    ['air + water', 'rusts', 'water, no air', 'oil', 'air, no water', ['drying', 'agent']]],
  ['nd_metals_4', 'Metals in water', 'Draw four beakers of water, with a different metal in each one. Start with the most reactive. Draw more bubbles for a faster reaction.',
    ['K', 'Na', 'Ca', 'Cu']]
]);
draw('energy', [
  ['energy', 'Energy level diagrams', 'Draw two graphs side by side. In the first one the line steps down. In the second one it steps up. Add an arrow to each one.',
    ['Reactants', 'Products', 'energy out', 'energy in', 'Exothermic', 'Endothermic']],
  ['nd_energy_6', 'Measuring a temperature change', 'Draw the equipment for this practical: a cup standing in a beaker, with something on top and something to measure with.',
    ['thermometer', 'lid', 'polystyrene cup', 'solutions mixed']]
]);
draw('periodic', [
  ['nd_periodic_3', 'Three halogens', 'Draw three jars, one for each halogen, going down the group. Show the colour, and if it is a solid, a liquid or a gas.',
    ['chlorine', 'gas', 'bromine', 'liquid', 'iodine', 'solid']],
  ['nd_periodic_2', 'Group 1 in water', 'Draw four boxes in a column, with the symbols of the metals in order. Write what each one does in water. Add an arrow for the pattern.',
    ['Li', 'Na', 'K', 'Rb', ['more', 'reactive']]]
]);
draw('materials', [
  ['nd_materials_2', 'Pure metal and alloy', 'Draw two groups of atoms. In the first one, all the atoms are the same size, in neat rows. In the second one, add some bigger atoms.',
    ['pure metal', 'neat layers slide: soft', 'alloy', 'uneven layers: harder']],
  ['nd_materials_4', 'Making a polymer', 'Draw some small separate circles, then an arrow, then the circles joined up.',
    ['monomers', 'small molecules', 'polymer', 'one very long chain']]
]);
draw('earth', [
  ['nd_earth_0', 'Inside the Earth', 'Draw a circle for the Earth, with three more circles inside it. Make the outside layer very thin.',
    ['crust', 'mantle', 'outer core', 'inner core']],
  ['rocks', 'The rock cycle', 'Draw four boxes in a square, for the three types of rock and for melted rock. Join them with arrows. Write what happens on each arrow.',
    ['Igneous', 'Sedimentary', 'Metamorphic', 'Magma', ['weathering, erosion,', 'deposition, compaction'], ['heat and', 'pressure'], 'melting', ['cooling –', 'crystals form']]]
]);
})(window.SUBJECT.parts.flatMap(p => p.sections));
