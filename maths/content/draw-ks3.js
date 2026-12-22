/* Maths – Year 9 (KS3): pictures to draw and label on the back of his page in the "Make notes" tab.
   Same format as biology/content/draw-ks3.js: [diagram, title, what to draw, labels, other words to hide].
   They are not used in the guided sessions, because "guided" in subject.js has no "draw" for Maths. */
(function (secs) {
const draw = (id, list) => { const s = secs.find(x => x.id === id); if (s) s.draw = list.map(([d, t, how, labels, off]) => ({ d, t, how, labels, off })); };

draw('rounding', [
  ['nd_rounding_1', 'Rounding 7.3862 to 2 decimal places', 'Draw a number line from 7.38 to 7.39. Mark the halfway point. Put a dot at 7.3862, and an arrow to show which way it rounds.',
    ['7.38', '7.385', '7.39', '7.3862', 'halfway']],
  ['nd_rounding_4', 'An error interval', 'Draw a number line from 7 to 9. Show every length that rounds to 8 cm. Use a filled circle at one end and an open circle at the other.',
    ['7.5', '8.5', 'included', 'not included']]
]);
draw('negatives', [
  ['nd_negatives_0', 'Adding and subtracting −3', 'Draw a number line from −1 to 10. Put a dot at 5. Draw an arrow for adding −3, and an arrow for subtracting −3.',
    ['+ (−3)', '− (−3)']]
]);
draw('primes', [
  ['nd_primes_2', 'Factor tree for 360', 'Write 360 at the top. Keep splitting it into two numbers. Draw a circle round each prime.',
    ['360', '180', '90', '45', '15']],
  ['nd_primes_3', 'HCF and LCM of 12 and 18', 'Draw two circles that overlap. Put the prime factors of 12 in one and of 18 in the other. The ones they share go in the middle.',
    ['12', '18', 'in both']]
]);
draw('fractions', [
  ['nd_fractions_4', 'Three fifths of 40', 'Draw a bar and split it into 5 equal parts. Shade 3 of them. Write what each part is worth.',
    ['40', '8', '3 × 8 = 24']],
  ['nd_fractions_3', 'Two and three quarters', 'Draw three squares. Split each one into quarters. Shade 11 quarters altogether.',
    ['4 quarters', '3 quarters']]
]);
draw('percentages', [
  ['nd_percentages_1', '35% of £80', 'Draw a bar and split it into 10 equal parts. Cut the fourth part in half. Shade 35%.',
    ['£80 = 100%', '£8', '35% = £28']],
  ['nd_percentages_3', 'A price goes up', 'Draw a bar for the price before. Under it, draw the same bar with a small extra piece on the end.',
    ['Before', 'After', '£40', '+£6']]
]);
draw('powers', [
  ['nd_powers_0', 'A square and a cube', 'Draw a square made of 5 rows of 5 small squares. Then draw a cube that is 2 blocks wide, 2 deep and 2 high.',
    ['5² = 25', '2³ = 8']]
]);
draw('ratio', [
  ['nd_ratio_1', 'Sharing £60 in the ratio 2 : 3', 'Draw a bar and split it into 5 equal parts. Shade 2 parts in one colour and 3 parts in another. Write what each part is worth.',
    ['£60 = 5 parts', '£12', '2 parts = £24', '3 parts = £36']],
  ['nd_ratio_2', 'Squash and orange, 1 : 4', 'Draw one box for squash. Under it, draw 4 boxes the same size for orange.',
    ['Squash', 'Orange', '150 ml', '4 × 150 = 600 ml']]
]);
draw('sets', [
  ['nd_sets_0', 'Set symbols', 'Draw four small Venn diagrams. Shade the overlap in one, both circles in one, and everything outside A in one. In the last one, draw A inside B.',
    ['A ∩ B', 'A ∪ B', 'A′', 'A ⊂ B']],
  ['n_venn', 'A Venn diagram with numbers', 'Draw a box with two circles that overlap. Put 3 in the overlap, 7 in the rest of A, 5 in the rest of B and 2 outside.',
    ['ℰ', 'A', 'B', '3', '7', '5', '2']]
]);
draw('expressions', [
  ['nd_expressions_3', 'A grid for (x + 2)(x + 3)', 'Draw a box and split it into 4 parts. Write x and 3 along the top, and x and 2 down the side. Then fill in the 4 parts.',
    ['x²', '3x', '2x', '6']],
  ['nd_expressions_1', 'Collecting like terms', 'Draw 4 tiles with a on them and cross one out. Under them, draw 3 tiles and then 5 tiles with b on them.',
    ['4a − a = 3a', '3b + 5b = 8b']]
]);
draw('equations', [
  ['nd_equations_0', 'Balancing 3x + 5 = 20', 'Draw three balances, one under the other. The first shows 3x + 5 and 20. Show what is left on each side after each step.',
    ['Start', '20', '− 5', '15', '÷ 3']]
]);
draw('simul', [
  ['nd_simul_2', 'Two lines that cross', 'Draw axes that go up to 8. Draw one line going uphill and one line going steeply downhill. Mark the point where they cross.',
    ['y = 2x − 1', '3x + y = 14', '(3, 5)']]
]);
draw('formulae', [
  ['nd_formulae_1', 'Making t the subject', 'Draw a row of two boxes that gets you from t to v. Under it, draw a row going backwards, from v to t, with the opposite in each box.',
    ['× a', '+ u', '− u', '÷ a', 'at', 'v − u']],
  ['n_numline', 'Number line for −1 < x ≤ 3', 'Draw a number line from −3 to 5. Draw a line above it from one end to the other. Use an open circle at one end and a filled circle at the other.',
    ['−1', '3']]
]);
draw('sequences', [
  ['nd_sequences_3', 'Square and triangular numbers', 'Use dots. Draw the first 4 square numbers as squares. Under them, draw the first 4 triangular numbers as steps.',
    ['4', '9', '16', '3', '6', '10']],
  ['nd_sequences_1', 'The sequence 3n + 2', 'Draw 2 dots in one colour. Next to them, add 3 dots in another colour. Draw 3 more patterns, with 3 more dots each time.',
    ['5', '8', '11', '14']]
]);
draw('graphs', [
  ['nd_graphs_3', 'Three special lines', 'Draw x and y axes. Then draw a vertical line, a horizontal line and a diagonal line through the middle.',
    ['x = 3', 'y = −2', 'y = x']],
  ['n_gradient', 'A line through two points', 'Draw axes. Plot the two points and join them with a ruler. Then work out the gradient.',
    ['(1, 2)', '(3, 5)']]
]);
draw('quadgraphs', [
  ['nd_quadgraphs_3', 'Parts of a quadratic graph', 'Draw x and y axes. Draw a smooth U shape that goes below the x-axis. Draw a dotted line down the middle of the U.',
    ['root', 'y-intercept', 'turning point', 'x = 1']],
  ['nd_quadgraphs_4', 'Four shapes of graph', 'Draw four small pairs of axes. Draw one shape of graph on each.',
    ['Straight line', 'Quadratic', 'Cubic', 'Reciprocal']]
]);
draw('measures', [
  ['nd_measures_0', 'The speed triangle', 'Draw a triangle. Draw a line across the middle, and split the bottom part in two.',
    ['D', 'S', 'T'], ['D = distance', 'S = speed', 'T = time']],
  ['n_dt', 'A distance-time graph', 'Draw the axes. Draw a steep line going up, then a flat line, then a less steep line going back down.',
    ['Time (hours)', 'Distance from home (km)', 'A', 'B', 'C']]
]);
draw('angles', [
  ['nd_angles_1', 'Triangles and quadrilaterals', 'Draw four shapes: a triangle, a shape with 4 sides, an isosceles triangle and an equilateral triangle. Mark the equal angles.',
    ['a + b + c = 180°', 'a + b + c + d = 360°', 'isosceles', 'equilateral', '60°']],
  ['nd_angles_3', 'Angles in a hexagon', 'Draw a hexagon. Make one of its sides longer with a dotted line. Mark the angle inside and the angle outside.',
    ['interior', 'exterior', '120°', '60°']]
]);
draw('constructions', [
  ['n_perpbis', 'Perpendicular bisector', 'Use a ruler and compasses. Draw a line AB, then construct its perpendicular bisector. Leave your arcs in.',
    ['A', 'B', 'M']],
  ['n_angbis', 'Angle bisector', 'Use a ruler and compasses. Draw an angle, then cut it exactly in half. Leave your arcs in.',
    ['V', 'P', 'Q']]
]);
draw('bearings', [
  ['nd_bearings_3', 'Compass bearings', 'Draw 8 arrows from one point, like a compass. Write the direction and the bearing at the end of each one.',
    ['000°', '045°', '090°', '135°', '180°', '225°', '270°', '315°']],
  ['n_bearing', 'The bearing of B from A', 'Draw a point A with a North line going up. Measure 120° clockwise, and draw a line to B.',
    ['N', '120°', 'A', 'B']]
]);
draw('area', [
  ['nd_area_0', 'Four shapes for area', 'Draw a rectangle, a triangle, a parallelogram and a trapezium. Use dotted lines for the heights.',
    ['length', 'width', 'base', 'h', 'a', 'b']],
  ['circleParts', 'Parts of a circle', 'Draw a circle with a dot in the middle. Draw a line from the middle to the edge, a line right across the middle, and a line across that misses the middle.',
    ['radius', 'diameter', 'chord', 'centre', 'circumference']]
]);
draw('sectors', [
  ['nd_sectors_1', 'A sector', 'Draw a slice of a circle. Mark the angle, the two straight sides and the curved side.',
    ['60°', '6 cm', 'arc']]
]);
draw('shapes3d', [
  ['nd_shapes3d_0', 'Parts of a cuboid', 'Draw a cuboid. Shade one flat side, make one edge thicker, and put a dot on one corner.',
    ['face', 'edge', 'vertex']],
  ['nd_shapes3d_4', 'Plans and front views', 'Draw a cylinder, a cone and a square-based pyramid. Under each one, draw its view from above. Under that, draw its view from the front.',
    ['Solid', 'Plan', 'Front']]
]);
draw('volume', [
  ['nd_volume_2', 'Net of a cuboid', 'Draw a cuboid unfolded: four rectangles in a column, with one more on each side.',
    ['top', 'front', 'bottom', 'back', 'side'], ['2 × l × w', 'top, bottom', '2 × l × h', 'front, back', '2 × w × h', 'two sides']],
  ['n_cyl', 'A cylinder', 'Draw a cylinder. Mark the radius on the top, and the height down the side.',
    ['r', 'h']]
]);
draw('pythagoras', [
  ['n_pyth', 'A right-angled triangle', 'Draw a right-angled triangle. Mark the right angle with a small square.',
    ['a', 'b', 'c (hypotenuse)']],
  ['nd_pythagoras_3', 'Distance between two points', 'Draw axes. Plot the two points and join them. Then draw the across line and the up line to make a right-angled triangle.',
    ['(1, 2)', '(4, 6)']]
]);
draw('trig', [
  ['n_trig', 'Naming the sides', 'Draw a right-angled triangle. Mark the right angle with a small square, and put θ in one of the other corners.',
    ['H (hypotenuse)', 'O (opposite)', 'A (adjacent)', 'θ']],
  ['nd_trig_1', 'SOH CAH TOA', 'Draw three right-angled triangles the same. On each one, colour the two sides it uses.',
    ['SOH', 'CAH', 'TOA', 'sin = O ÷ H', 'cos = A ÷ H', 'tan = O ÷ A']]
]);
draw('transform', [
  ['n_reflect', 'A reflection', 'Draw axes. Draw a triangle on the left of the y-axis, and its reflection on the right.',
    ['A', 'B', 'mirror line']],
  ['nd_transform_2', 'A translation', 'Draw axes. Draw a triangle P. Then draw it again, 3 right and 2 down.',
    ['P', 'Q', '3 right', '2 down']]
]);
draw('probability', [
  ['probScale', 'The probability scale', 'Draw a line from 0 to 1. Put words above it for how likely things are, and numbers below it.',
    ['impossible', 'unlikely', 'even chance', 'likely', 'certain']],
  ['nd_probability_2', 'Probabilities add up to 1', 'Draw a bar. Split it into a small part for rain and a bigger part for no rain.',
    ['rain', 'no rain', '0.3', '0.7', 'whole bar = 1']]
]);
draw('statistics', [
  ['nd_statistics_3', 'Types of correlation', 'Draw three small scatter graphs. Make one go uphill, one go downhill, and one with dots all over the place.',
    ['Positive', 'Negative', 'None']],
  ['nd_statistics_2', 'Three types of chart', 'Draw a small bar chart, a small pie chart and a small line graph.',
    ['Bar chart', 'Pie chart', 'Line graph']]
]);
})(window.SUBJECT.parts.flatMap(p => p.sections)); // sets, simul and sectors are in the IGCSE part, but his guided sessions use them
