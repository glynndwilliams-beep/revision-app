/* Physics – Year 9 (KS3): pictures to draw and label on paper in the guided sessions.
   Same format as biology/content/draw-ks3.js: [diagram, title, what to draw, labels, other words to hide]. */
(function (secs) {
const draw = (id, list) => { const s = secs.find(x => x.id === id); if (s) s.draw = list.map(([d, t, how, labels, off]) => ({ d, t, how, labels, off })); };

draw('k-speed', [
  ['dtShapes', 'Distance-time graphs', 'Draw three small graphs. Put a flat line on one, a straight slope on one, and a curve that gets steeper on one. Label the axes, and say what each line means.',
    ['time', 'distance', 'Not moving', 'Steady speed', 'Speeding up']]
]);
draw('k-forces', [
  ['forcesCar', 'Forces on a car', 'Draw a car on a road. Add four arrows from the car: up, down, forwards and backwards.',
    ['driving force', ['air resistance', '+ friction'], 'weight', 'reaction force (from the road)']],
  ['nd_k-forces_2', 'Weight on the Earth and the Moon', 'Draw the same 50 kg box twice: above the Earth and above the Moon. Draw a long arrow and a short arrow for its weight.',
    ['Earth', '500 N', 'g = 10 N/kg', 'Moon', '80 N', 'g = 1.6 N/kg']]
]);
draw('k-pressure', [
  ['nd_k-pressure_1', 'Water pushing on a dam', 'Draw deep water with a wall holding it back. Make the wall thicker at the bottom. Draw arrows on the wall that get longer as you go down.',
    ['low pressure', ['high', 'pressure'], 'dam']],
  ['seesaw', 'A balanced seesaw', 'Draw a seesaw with a 400 N box 1.5 m from the middle, and a 300 N box 2.0 m from the middle. Work out the moment on each side.',
    ['pivot', 'moment: 400 × 1.5 = 600 Nm', 'moment: 300 × 2.0 = 600 Nm']]
]);
draw('k-energy', [
  ['sankey', 'Energy diagram for a lamp', 'Draw one wide arrow going in. Split it into a thin arrow that goes straight on, and a wide arrow that bends down.',
    [['Electrical energy in', '100 J'], 'Light (useful): 10 J', ['Thermal energy to surroundings', '(wasted): 90 J']]]
]);
draw('k-heating', [
  ['nd_k-heating_2', 'Convection in a room', 'Draw a room as a big box, with something hot in the bottom corner. Draw arrows in a loop to show how the air moves.',
    ['heater', 'warm air rises', 'cool air sinks']],
  ['nd_k-heating_4', 'Keeping a house warm', 'Draw a house with a roof, walls, a door, a window and a radiator. Show five ways to stop energy getting out.',
    ['loft insulation', ['cavity wall', 'insulation'], ['double', 'glazing'], ['foil behind', 'radiator'], 'draught excluder']]
]);
draw('k-sound', [
  ['waveTypes', 'Two types of wave', 'Draw a wavy line. Under it, draw lots of upright lines: close together, then spread out, then close together. Add arrows for the vibrations.',
    ['Transverse (e.g. light, water waves)', 'Longitudinal (e.g. sound)', 'compression', 'rarefaction', 'vibration', 'wave travels']],
  ['pitchLoud', 'Loudness and pitch', 'Draw four waves in boxes. Make one short and one tall. Then make one with few waves and one with lots of waves.',
    ['Quiet (small amplitude)', 'Loud (big amplitude)', 'Low pitch (low frequency)', 'High pitch (high frequency)']]
]);
draw('k-light', [
  ['reflection', 'Reflection in a mirror', 'Use a ruler. Draw a flat mirror, with a dotted line standing straight up from it. Draw a ray going in and a ray coming out. Mark the two angles.',
    ['incident ray', 'reflected ray', 'normal', 'mirror', 'i', 'r']],
  ['refraction', 'Light going through glass', 'Use a ruler. Draw a glass block. Draw a ray that bends as it goes in, and bends again as it comes out. Add dotted lines where it bends.',
    ['normal', 'air', 'glass', ['bends towards', 'the normal going in'], ['bends away from', 'the normal coming out']]],
  ['convex', 'Convex lens', 'Use a ruler. Draw a lens that is fat in the middle. Draw straight rays going in, and show where they meet.',
    ['parallel rays', 'convex (converging) lens', 'focal point', 'focal length']]
]);
draw('k-circuits', [
  ['nd_k-circuits_0', 'Circuit with two meters', 'Use a ruler. Draw a circuit with a cell and a resistor. Add one meter in the loop, and one meter across the resistor. Show which way the current goes.',
    ['ammeter: in series', 'voltmeter: across the resistor', 'R', 'current'], ['A', 'V']],
  ['symbols', 'Circuit symbols', 'Draw as many circuit symbols as you can. Start with the ones that give the energy, then the lamp, the switch and the meters.',
    ['cell', 'battery', 'lamp', 'switch (open)', 'resistor', 'variable resistor', 'ammeter', 'voltmeter', 'diode', 'LED', 'LDR', 'thermistor', 'fuse', 'motor']]
]);
draw('k-magnets', [
  ['electromagnet', 'Electromagnet', 'Draw a metal bar with wire wrapped round it. Join the wire to a cell. Show what the magnet picks up.',
    ['iron core', 'coil of wire', 'paper clips']],
  ['barMagnet', 'Field around a bar magnet', 'Draw a bar magnet. Draw curved lines from one end to the other, above and below it. Add arrows to show the direction.',
    ['N', 'S'], ['Field lines point from N to S. Closer lines = stronger field.']]
]);
draw('k-matter', [
  ['nd_k-matter_1', 'Changes of state', 'Draw three boxes in a row, with the particles in each one. Start with the most ordered. Add arrows both ways between the boxes, and one long arrow over the top.',
    ['solid', 'liquid', 'gas', 'melt', 'freeze', 'boil', 'condense', 'sublime']],
  ['particles', 'The particle model', 'Draw three boxes of particles. Under each one, write how the particles are arranged and how they move.',
    ['Solid', 'regular, touching, vibrate', 'Liquid', 'touching, random, move past', 'Gas', 'far apart, fast, random']]
]);
draw('k-space', [
  ['solarSystem', 'The Solar System', 'Draw the Sun at the side of the page. Draw the eight planets in a line, in order. Make the four outer planets bigger.',
    ['Sun', 'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']],
  ['nd_k-space_2', 'Summer and winter', 'Draw the Sun in the middle, with the Earth on each side. Tilt the Earth the same way both times.',
    ['Sun', 'June', 'UK summer', 'December', 'UK winter']]
]);
})(window.SUBJECT.parts.flatMap(p => p.sections));
