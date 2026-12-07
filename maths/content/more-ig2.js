/* More exam questions for IGCSE Maths (4MA1 Higher): inequalities to probability, so each topic has a bank of 20.
   Same format as more-ks3.js. {a/b} shows a fraction, ^{n} a power and [[x;y]] a column vector.
   Written for this app in the style of Edexcel 4MA1. */
(function (secs) {
const by = {}; secs.forEach(s => { by[s.id] = s; });
function Q(id, list) {
  const s = by[id]; if (!s) throw new Error('More exam questions: no topic ' + id);
  s.exam = s.exam || [];
  list.forEach(g => {
    if (Array.isArray(g)) g = { parts: [{ p: "", q: g[0], marks: g[1], points: g[2], model: g[3] }] };
    g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined })));
  });
}

/* ---------------------------------------------------------------- 2.8 Quadratic inequalities and regions */
Q("inequal2", [
  ["Solve x² < 9", 2, ["Critical values ±3", "−3 < x < 3"], "−3 < x < 3"],
  ["Solve x² − 5x + 4 ≤ 0", 3, ["(x − 1)(x − 4)", "Critical values 1 and 4", "1 ≤ x ≤ 4"], "1 ≤ x ≤ 4"],
  ["Solve x² + x − 6 > 0", 3, ["(x + 3)(x − 2)", "Critical values −3 and 2", "x < −3 or x > 2"], "x < −3 or x > 2"],
  ["Solve x² ≥ 16", 2, ["Critical values ±4", "x ≤ −4 or x ≥ 4"], "x ≤ −4 or x ≥ 4"],
  ["Solve 2x² − x − 3 < 0", 3, ["(2x − 3)(x + 1)", "Critical values −1 and 1.5", "−1 < x < 1.5"], "−1 < x < {3/2}"],
  ["List the integers n for which n² < 10.", 2, ["−3 < n < 3 roughly (√10 ≈ 3.16)", "−3, −2, −1, 0, 1, 2, 3"], "−3, −2, −1, 0, 1, 2, 3"],
  ["Solve x² − 2x − 8 ≥ 0", 3, ["(x − 4)(x + 2)", "Critical values −2 and 4", "x ≤ −2 or x ≥ 4"], "x ≤ −2 or x ≥ 4"],
  ["Describe how to show the region y > 2x + 1 on a graph.", 2, ["Draw y = 2x + 1 as a dashed line (not included)", "Shade the region above the line"], "Dashed line y = 2x + 1, region above it."],
  ["List all the points with integer coordinates that satisfy x > 0, y > 0 and x + y < 4.", 2, ["(1, 1), (1, 2), (2, 1)", "No others"], "(1, 1), (1, 2), (2, 1)"],
  ["What is the difference between a solid line and a dashed line when showing a region?", 1, ["Solid: points on the line are included (≤ or ≥); dashed: not included (< or >)"], "Solid means the line is included (≤, ≥); dashed means it isn't (<, >)."],
  ["Solve 3 − 2x < 7", 2, ["−2x < 4", "x > −2"], "x > −2 (the sign flips when dividing by −2)"],
  ["Solve x² + 4x < 0", 2, ["x(x + 4) < 0, critical values 0 and −4", "−4 < x < 0"], "−4 < x < 0"],
  ["Which side of y = 3 − x should be shaded for y ≤ 3 − x? Explain how you decide.", 2, ["Test (0, 0): 0 ≤ 3 is true", "Shade the side containing the origin (below the line)"], "Test (0, 0): it works, so the region below the line."],
  { stem: "This question is about the inequalities x² − 3x − 10 < 0 and 2x + 1 > 3.",
    parts: [
      { p: "(a)", q: "Solve x² − 3x − 10 < 0", marks: 3, points: ["(x − 5)(x + 2)", "Critical values −2 and 5", "−2 < x < 5"], model: "−2 < x < 5" },
      { p: "(b)", q: "Solve 2x + 1 > 3", marks: 1, points: ["x > 1"], model: "x > 1" },
      { p: "(c)", q: "List the integers that satisfy both inequalities.", marks: 1, points: ["2, 3, 4"], model: "2, 3, 4" }
    ] },
  ["Explain why the inequality sign reverses when you multiply or divide by a negative number.", 1, ["e.g. 2 < 3 but −2 > −3 – the order of the numbers is reversed"], "Multiplying by −1 flips the order: 2 < 3 but −2 > −3."],
  ["Solve 9 − x² ≥ 0", 2, ["x² ≤ 9", "−3 ≤ x ≤ 3"], "−3 ≤ x ≤ 3"],
  ["Solve 4 < 2x − 2 ≤ 10", 2, ["6 < 2x ≤ 12", "3 < x ≤ 6"], "3 < x ≤ 6"],
  ["Find the greatest integer n for which n² < 50.", 1, ["7"], "7² = 49 < 50 but 8² = 64"]
]);

/* ---------------------------------------------------------------- 2.10 Arithmetic sequences and series */
Q("arith", [
  ["Find the nth term of 5, 9, 13, 17, …", 1, ["4n + 1"], "4n + 1"],
  ["An arithmetic sequence has first term 3 and common difference 4. Find the 20th term.", 2, ["3 + 19 × 4", "79"], "79"],
  ["Find the sum of the first 20 terms of the arithmetic series with first term 3 and common difference 4.", 2, ["{20/2}(2 × 3 + 19 × 4)", "820"], "10 × 82 = 820"],
  ["Work out 1 + 2 + 3 + … + 100", 2, ["{100/2}(1 + 100)", "5050"], "50 × 101 = 5050"],
  ["Write down the formula for the sum of the first n terms of an arithmetic series.", 1, ["S = {n/2}[2a + (n − 1)d]"], "S = {n/2}[2a + (n − 1)d]"],
  ["The 4th term of an arithmetic sequence is 17 and the 10th term is 47. Find the first term and common difference.", 3, ["6d = 30", "d = 5", "a = 2"], "d = 5, a = 2"],
  ["How many terms are in the sequence 4, 7, 10, …, 61?", 2, ["4 + 3(n − 1) = 61", "n = 20"], "20 terms"],
  ["Find the sum 4 + 7 + 10 + … + 61", 2, ["{20/2}(4 + 61)", "650"], "10 × 65 = 650"],
  ["Prove that the sum of the first n positive integers is {n(n + 1)/2}", 2, ["S = 1 + 2 + … + n and S = n + (n − 1) + … + 1", "2S = n(n + 1), so S = {n(n + 1)/2}"], "Adding the series forwards and backwards gives 2S = n(n + 1)."],
  ["The sum of the first n terms of a series is 2n² + 3n. Find the first two terms.", 3, ["S₁ = 5, so first term 5", "S₂ = 14", "Second term 14 − 5 = 9"], "5 and 9"],
  ["An arithmetic sequence has first term 50 and common difference −3. Which is the first negative term?", 3, ["50 − 3(n − 1) < 0", "n > 17.67", "18th term (−1)"], "The 18th term, which is −1."],
  ["Kim saves £10 in week 1, £12 in week 2, £14 in week 3, and so on. How much has she saved after 12 weeks?", 3, ["a = 10, d = 2, n = 12", "6(20 + 22)", "£252"], "£252"],
  ["Explain why 2, 4, 8, 16, … is not an arithmetic sequence.", 1, ["The difference is not constant (it multiplies by 2)"], "The gaps are 2, 4, 8 – not a common difference."],
  { stem: "An arithmetic series is 7 + 11 + 15 + 19 + …",
    parts: [
      { p: "(a)", q: "Find the 15th term.", marks: 1, points: ["63"], model: "7 + 14 × 4 = 63" },
      { p: "(b)", q: "Find the sum of the first 15 terms.", marks: 2, points: ["{15/2}(7 + 63)", "525"], model: "7.5 × 70 = 525" },
      { p: "(c)", q: "Find the least number of terms needed for the sum to be more than 1000.", marks: 3, points: ["S = n(2n + 5)", "21 terms give 987, 22 terms give 1078", "22 terms"], model: "n(2n + 5) > 1000; n = 22" }
    ] },
  ["Find the sum of the even numbers from 2 to 100.", 2, ["50 terms", "{50/2}(2 + 100) = 2550"], "2550"],
  ["The 3rd term of an arithmetic series is 11 and the sum of the first 3 terms is 27. Find the first term and common difference.", 3, ["3(a + d) = 27 so a + d = 9", "a + 2d = 11", "d = 2, a = 7"], "a = 7, d = 2"],
  ["Write down the common difference of 12, 8.5, 5, 1.5, …", 1, ["−3.5"], "−3.5"],
  ["Find the sum of all the multiples of 3 between 1 and 100.", 3, ["3, 6, …, 99", "33 terms", "{33/2}(3 + 99) = 1683"], "1683"]
]);

/* ---------------------------------------------------------------- 3.1 Functions */
Q("functions", [
  ["f(x) = 2x + 5. Find f(3).", 1, ["11"], "11"],
  ["f(x) = x² − 3. Find f(−2).", 1, ["1"], "4 − 3 = 1"],
  ["f(x) = 3x − 1. Solve f(x) = 11.", 2, ["3x − 1 = 11", "x = 4"], "x = 4"],
  ["f(x) = 4x − 3. Find f⁻¹(x).", 2, ["x = 4y − 3", "f⁻¹(x) = {(x + 3)/4}"], "f⁻¹(x) = {(x + 3)/4}"],
  ["f(x) = {(x + 2)/5}. Find f⁻¹(x).", 2, ["x = {(y + 2)/5}", "f⁻¹(x) = 5x − 2"], "f⁻¹(x) = 5x − 2"],
  ["f(x) = 2x and g(x) = x + 3. Find fg(x) and gf(x).", 2, ["fg(x) = 2(x + 3) = 2x + 6", "gf(x) = 2x + 3"], "fg(x) = 2x + 6; gf(x) = 2x + 3"],
  ["f(x) = {1/(x − 2)}. Which value of x must be excluded from the domain?", 1, ["x = 2"], "x = 2 (it would mean dividing by 0)"],
  ["f(x) = √(x − 4). State the domain of f.", 1, ["x ≥ 4"], "x ≥ 4"],
  ["f(x) = x² + 1 for all real x. State the range of f.", 1, ["f(x) ≥ 1"], "f(x) ≥ 1"],
  ["f(x) = x² and g(x) = x − 1. Find fg(3) and gf(3).", 2, ["fg(3) = f(2) = 4", "gf(3) = g(9) = 8"], "fg(3) = 4, gf(3) = 8"],
  ["f(x) = {3/(x + 1)}. Find f⁻¹(x).", 3, ["x = {3/(y + 1)}", "y + 1 = {3/x}", "f⁻¹(x) = {3/x} − 1"], "f⁻¹(x) = {3/x} − 1"],
  ["f(x) = 5x + 2. Find f⁻¹(12).", 2, ["f⁻¹(x) = {(x − 2)/5}", "2"], "2"],
  ["f(x) = 2x − 1. Find ff(x) in its simplest form.", 2, ["2(2x − 1) − 1", "4x − 3"], "4x − 3"],
  { stem: "f(x) = 2x − 3 and g(x) = x²",
    parts: [
      { p: "(a)", q: "Find gf(4).", marks: 1, points: ["f(4) = 5, g(5) = 25"], model: "25" },
      { p: "(b)", q: "Find fg(x).", marks: 1, points: ["2x² − 3"], model: "2x² − 3" },
      { p: "(c)", q: "Solve fg(x) = 15.", marks: 2, points: ["2x² = 18, x² = 9", "x = ±3"], model: "x = 3 or −3" },
      { p: "(d)", q: "Find f⁻¹(x).", marks: 2, points: ["x = 2y − 3", "f⁻¹(x) = {(x + 3)/2}"], model: "{(x + 3)/2}" }
    ] },
  ["f(x) = {(2x + 1)/(x − 3)}. Find f⁻¹(x).", 3, ["x(y − 3) = 2y + 1", "xy − 2y = 3x + 1", "f⁻¹(x) = {(3x + 1)/(x − 2)}"], "f⁻¹(x) = {(3x + 1)/(x − 2)}"],
  ["What does the inverse function f⁻¹ do?", 1, ["It reverses (undoes) f"], "It undoes what f does: f⁻¹(f(x)) = x."],
  ["f(x) = 3x + k and f(2) = 10. Find k.", 2, ["6 + k = 10", "k = 4"], "k = 4"],
  ["f(x) = x² for all real x. Explain why f does not have an inverse function.", 1, ["Two inputs give the same output, e.g. f(2) = f(−2) = 4"], "f(2) and f(−2) are both 4, so the inverse wouldn't know which to give back."]
]);

/* ---------------------------------------------------------------- 3.3 Graphs: lines, curves and transformations */
Q("graphs2", [
  ["Write down the gradient of a line perpendicular to y = 2x + 1.", 1, ["−½"], "−½ (negative reciprocal of 2)"],
  ["Find the equation of the line through (2, 3) that is perpendicular to y = 3x − 1.", 3, ["Gradient −{1/3}", "3 = −{2/3} + c, c = {11/3}", "y = −{1/3}x + {11/3} (or x + 3y = 11)"], "x + 3y = 11"],
  ["Find the length of the line from (1, 2) to (4, 6).", 2, ["√(3² + 4²)", "5"], "5"],
  ["Describe the shape of the graph of y = x³.", 1, ["An S-shaped curve through the origin, rising from bottom left to top right"], "An S-shape through the origin."],
  ["Describe the graph of y = {1/x}.", 2, ["Two separate curves in opposite quadrants (1st and 3rd)", "Asymptotes x = 0 and y = 0 – it never touches the axes"], "Two curves in the 1st and 3rd quadrants that get close to, but never touch, the axes."],
  ["Describe the transformation that maps y = f(x) onto y = f(x) + 3.", 1, ["Translation 3 units up ([[0;3]])"], "A translation 3 up."],
  ["Describe the transformation that maps y = f(x) onto y = f(x − 2).", 1, ["Translation 2 units right ([[2;0]])"], "A translation 2 to the right."],
  ["Describe the transformation that maps y = f(x) onto y = −f(x).", 1, ["Reflection in the x-axis"], "A reflection in the x-axis."],
  ["Describe the transformation that maps y = f(x) onto y = f(−x).", 1, ["Reflection in the y-axis"], "A reflection in the y-axis."],
  ["Find where the curve y = x² − 6x + 5 crosses the axes.", 3, ["y-axis: (0, 5)", "(x − 1)(x − 5) = 0", "x-axis: (1, 0) and (5, 0)"], "(0, 5), (1, 0), (5, 0)"],
  ["y = f(x) has a turning point at (3, −2). Write down the turning point of (a) y = f(x) + 4 (b) y = f(x + 1).", 2, ["(a) (3, 2)", "(b) (2, −2)"], "(a) (3, 2) (b) (2, −2)"],
  ["Write down the equation of a circle with centre the origin and radius 6.", 1, ["x² + y² = 36"], "x² + y² = 36"],
  ["Describe how to estimate the gradient of a curve at a point.", 2, ["Draw a tangent to the curve at that point", "Work out the gradient of the tangent (rise ÷ run)"], "Draw a tangent and find its gradient."],
  { stem: "A is the point (1, 2) and B is the point (7, 10).",
    parts: [
      { p: "(a)", q: "Find the midpoint of AB.", marks: 1, points: ["(4, 6)"], model: "(4, 6)" },
      { p: "(b)", q: "Find the gradient of AB.", marks: 1, points: ["{8/6} = {4/3}"], model: "{4/3}" },
      { p: "(c)", q: "Find the equation of the perpendicular bisector of AB.", marks: 3, points: ["Gradient −{3/4}", "Through (4, 6): 6 = −3 + c, c = 9", "y = −{3/4}x + 9"], model: "y = −{3/4}x + 9 (or 3x + 4y = 36)" }
    ] },
  ["Describe the graph of y = 2ˣ.", 2, ["Exponential growth curve, always above the x-axis", "Passes through (0, 1)"], "An exponential curve through (0, 1) that grows quickly and never goes below the x-axis."],
  ["You have the graph of y = x² − 2x − 3. Which straight line should you draw to solve x² − 3x − 1 = 0?", 2, ["x² − 2x − 3 = x − 2", "Draw y = x − 2 and read the x-values where it crosses"], "y = x − 2"],
  ["Are the lines y = 4x + 1 and 4y = −x + 3 perpendicular? Explain.", 2, ["Gradients 4 and −¼", "4 × −¼ = −1, so yes"], "Yes, because 4 × (−¼) = −1."],
  ["Write down the maximum value of y = sin x and one value of x where it occurs.", 1, ["1, at x = 90°"], "1, when x = 90°"]
]);

/* ---------------------------------------------------------------- 3.4 Calculus: differentiation */
Q("calculus", [
  ["Differentiate y = x⁴", 1, ["4x³"], "{dy/dx} = 4x³"],
  ["Differentiate y = 3x² − 5x + 2", 2, ["6x", "− 5"], "6x − 5"],
  ["Differentiate y = 2x³ + x", 2, ["6x²", "+ 1"], "6x² + 1"],
  ["Differentiate y = {4/x}", 2, ["y = 4x^{−1}", "−4x^{−2}"], "−4x^{−2} = −{4/x²}"],
  ["Find the gradient of y = x² − 4x at the point where x = 5.", 2, ["{dy/dx} = 2x − 4", "6"], "2 × 5 − 4 = 6"],
  ["Find the coordinates of the turning point of y = x² − 6x + 1.", 3, ["2x − 6 = 0", "x = 3", "y = −8, so (3, −8)"], "(3, −8)"],
  ["Find the turning points of y = x³ − 3x and decide whether each is a maximum or a minimum.", 4, ["3x² − 3 = 0, x = ±1", "Points (1, −2) and (−1, 2)", "Second derivative 6x", "(1, −2) minimum; (−1, 2) maximum"], "(1, −2) is a minimum and (−1, 2) is a maximum."],
  ["A particle's displacement is s = t³ − 2t² metres after t seconds. Find its velocity when t = 2.", 2, ["v = 3t² − 4t", "4 m/s"], "12 − 8 = 4 m/s"],
  ["Using v = 3t² − 4t, find the acceleration when t = 2.", 2, ["a = 6t − 4", "8 m/s²"], "8 m/s²"],
  ["Find the equation of the tangent to y = x² at the point (3, 9).", 3, ["Gradient 2x = 6", "9 = 18 + c, c = −9", "y = 6x − 9"], "y = 6x − 9"],
  ["Find the minimum value of y = x + {1/x} for x > 0.", 3, ["1 − x^{−2} = 0", "x = 1", "y = 2"], "Minimum 2 when x = 1"],
  ["Find the values of x where the gradient of y = x³ − 12x is zero.", 2, ["3x² − 12 = 0", "x = ±2"], "x = 2 or −2"],
  ["What does {dy/dx} tell you about a curve?", 1, ["Its gradient (rate of change) at any point"], "The gradient of the curve at each point."],
  { stem: "A farmer has 100 m of fencing to make three sides of a rectangular pen. A wall forms the fourth side. The two sides at right angles to the wall are each x m long.",
    parts: [
      { p: "(a)", q: "Show that the area A = 100x − 2x²", marks: 2, points: ["Third side = 100 − 2x", "A = x(100 − 2x) = 100x − 2x²"], model: "A = x(100 − 2x) = 100x − 2x²" },
      { p: "(b)", q: "Find {dA/dx}.", marks: 1, points: ["100 − 4x"], model: "100 − 4x" },
      { p: "(c)", q: "Find the maximum area.", marks: 2, points: ["100 − 4x = 0, x = 25", "A = 1250 m²"], model: "x = 25, A = 1250 m²" }
    ] },
  ["Expand y = (x + 2)(x − 3) and differentiate.", 2, ["y = x² − x − 6", "{dy/dx} = 2x − 1"], "2x − 1"],
  ["Differentiate y = {6/x²}", 2, ["y = 6x^{−2}", "−12x^{−3}"], "−12x^{−3}"],
  ["Find x where the gradient of y = 2x² + 3x equals 11.", 2, ["4x + 3 = 11", "x = 2"], "x = 2"],
  ["Without using the second derivative, how can you tell if a turning point is a maximum or a minimum?", 1, ["Check the sign of the gradient just before and after it"], "Look at the gradient on each side: + then − is a maximum, − then + is a minimum."]
]);

/* ---------------------------------------------------------------- 4.6 Circle theorems */
Q("circles", [
  ["AB is a diameter and C is on the circle. Write down the size of angle ACB and the reason.", 1, ["90° – the angle in a semicircle is a right angle"], "90°, angle in a semicircle."],
  ["The angle at the circumference is 35°. What is the angle at the centre subtended by the same arc? Give a reason.", 2, ["70°", "The angle at the centre is twice the angle at the circumference"], "70°"],
  ["State the theorem about angles in the same segment.", 1, ["Angles in the same segment are equal"], "Angles in the same segment are equal."],
  ["ABCD is a cyclic quadrilateral. Angle A = 110°. Find angle C and give a reason.", 2, ["70°", "Opposite angles of a cyclic quadrilateral add to 180°"], "70°"],
  ["What angle does a tangent make with the radius at the point of contact?", 1, ["90°"], "90°"],
  ["State the theorem about two tangents drawn to a circle from an outside point.", 1, ["They are equal in length"], "The two tangents are equal in length."],
  ["State the alternate segment theorem.", 2, ["The angle between a tangent and a chord", "Equals the angle in the alternate segment"], "The angle between a tangent and a chord equals the angle in the alternate segment."],
  ["A circle has radius 10 cm. A chord is 16 cm long. How far is the chord from the centre?", 3, ["The perpendicular from the centre bisects the chord: 8 cm", "10² − 8² = 36", "6 cm"], "√(100 − 64) = 6 cm"],
  ["The angle at the centre is 140°. Find the angle at the circumference subtended by the same arc.", 1, ["70°"], "70°"],
  ["O is the centre and A, B are on the circle. Angle AOB = 50°. Find angle OAB and give a reason.", 2, ["Triangle OAB is isosceles (OA = OB are radii)", "65°"], "(180 − 50) ÷ 2 = 65°"],
  ["PA is a tangent at A. O is the centre and angle OPA = 25°. Find angle AOP.", 2, ["Angle OAP = 90°", "65°"], "180 − 90 − 25 = 65°"],
  ["One exterior angle of a cyclic quadrilateral is 80°. What is the interior angle at the opposite corner?", 2, ["80°", "Opposite angles add to 180°, so the exterior angle equals the opposite interior angle"], "80°"],
  ["PA and PB are tangents from P. Angle APB = 50°. Find angle AOB where O is the centre.", 2, ["Angles OAP and OBP are 90°", "360 − 90 − 90 − 50 = 130°"], "130°"],
  { stem: "A, B and C are points on a circle with centre O. Angle ABC = 62°.",
    parts: [
      { p: "(a)", q: "Find angle AOC. Give a reason.", marks: 2, points: ["124°", "Angle at centre is twice the angle at the circumference"], model: "124°" },
      { p: "(b)", q: "Find angle OAC. Give a reason.", marks: 2, points: ["Triangle AOC is isosceles (OA = OC)", "28°"], model: "(180 − 124) ÷ 2 = 28°" }
    ] },
  ["AB is a diameter. C is on the circle and angle CAB = 35°. Find angle CBA.", 2, ["Angle ACB = 90°", "55°"], "180 − 90 − 35 = 55°"],
  ["A tangent touches a circle at A. The angle between the tangent and chord AB is 70°. C is on the major arc. Find angle ACB.", 2, ["70°", "Alternate segment theorem"], "70°"],
  ["Explain why the angle in a semicircle is 90° using the centre angle theorem.", 1, ["The angle at the centre is 180° (a straight line), so the angle at the circumference is half, 90°"], "The diameter makes 180° at the centre, so the circumference angle is 90°."],
  ["A chord 24 cm long is 5 cm from the centre of a circle. Find the radius.", 3, ["Half chord 12 cm", "12² + 5² = 169", "13 cm"], "√169 = 13 cm"]
]);

/* ---------------------------------------------------------------- 4.8 Sine rule, cosine rule and area */
Q("sinecos", [
  ["Write down the sine rule.", 1, ["{a/sin A} = {b/sin B} = {c/sin C}"], "{a/sin A} = {b/sin B} = {c/sin C}"],
  ["Write down the cosine rule for finding side a.", 1, ["a² = b² + c² − 2bc cos A"], "a² = b² + c² − 2bc cos A"],
  ["Write down the formula for the area of a triangle using two sides and the included angle.", 1, ["Area = ½ab sin C"], "½ab sin C"],
  ["A triangle has sides 7 cm and 9 cm with an angle of 40° between them. Find its area.", 2, ["½ × 7 × 9 × sin 40", "20.2 cm²"], "20.2 cm²"],
  ["In triangle ABC, b = 10 cm, angle B = 50° and angle A = 70°. Find a.", 3, ["{a/sin 70} = {10/sin 50}", "a = 10 sin 70 ÷ sin 50", "12.3 cm"], "12.3 cm"],
  ["In triangle ABC, a = 8 cm, angle A = 40° and b = 10 cm. Find angle B (acute).", 3, ["sin B = {10 sin 40/8}", "sin B = 0.8035", "B = 53.5°"], "53.5°"],
  ["b = 5 cm, c = 7 cm and angle A = 60°. Find a.", 3, ["a² = 25 + 49 − 70 cos 60", "a² = 39", "a = 6.24 cm"], "6.24 cm"],
  ["A triangle has sides 5 cm, 6 cm and 7 cm. Find its largest angle.", 3, ["Largest angle is opposite 7 cm", "cos C = {(25 + 36 − 49)/60} = 0.2", "78.5°"], "78.5°"],
  ["How do you decide whether to use the sine rule or the cosine rule?", 2, ["Sine rule: a side and its opposite angle are known (a matching pair)", "Cosine rule: two sides and the included angle, or all three sides"], "Use the sine rule with a matching side–angle pair; use the cosine rule with two sides and the angle between them, or three sides."],
  ["sin B = 0.8. Find the two possible values of B between 0° and 180°.", 2, ["53.1°", "180 − 53.1 = 126.9°"], "53.1° or 126.9°"],
  ["Find the area of an equilateral triangle with sides of 6 cm.", 2, ["½ × 6 × 6 × sin 60", "15.6 cm²"], "15.6 cm²"],
  ["A triangle has area 30 cm² and sides 8 cm and 10 cm. Find the acute angle between them.", 3, ["½ × 8 × 10 × sin C = 30", "sin C = 0.75", "48.6°"], "48.6°"],
  ["From A, B is 8 km on a bearing of 070° and C is 5 km on a bearing of 160°. Find the distance BC.", 3, ["Angle BAC = 90°", "8² + 5² = 89", "9.43 km"], "√89 = 9.43 km"],
  { stem: "In triangle PQR, PQ = 12 cm, QR = 9 cm and angle PQR = 110°.",
    parts: [
      { p: "(a)", q: "Find PR.", marks: 3, points: ["PR² = 144 + 81 − 2 × 12 × 9 × cos 110", "PR² = 298.9", "PR = 17.3 cm"], model: "17.3 cm" },
      { p: "(b)", q: "Find the area of the triangle.", marks: 2, points: ["½ × 12 × 9 × sin 110", "50.7 cm²"], model: "50.7 cm²" },
      { p: "(c)", q: "Find angle QPR.", marks: 2, points: ["sin P = {9 sin 110/17.29}", "29.3°"], model: "29.3°" }
    ] },
  ["A parallelogram has sides 5 cm and 8 cm with an angle of 60° between them. Find its area.", 2, ["5 × 8 × sin 60", "34.6 cm²"], "34.6 cm²"],
  ["What does the cosine rule become when angle A = 90°? Explain.", 1, ["Pythagoras' theorem, because cos 90° = 0"], "a² = b² + c², because cos 90° = 0."],
  ["a = 6 cm, b = 8 cm and angle C = 35°. Find c.", 3, ["c² = 36 + 64 − 96 cos 35", "c² = 21.4", "c = 4.62 cm"], "4.62 cm"],
  ["a = 12 cm, b = 15 cm and angle B = 80°. Find angle A.", 3, ["sin A = {12 sin 80/15}", "sin A = 0.788", "A = 52.0°"], "52.0°"]
]);

/* ---------------------------------------------------------------- 4.8 Trigonometry in 3D, elevation and depression */
Q("trig3d", [
  ["A cuboid is 3 cm by 4 cm by 12 cm. Find the length of its longest diagonal.", 2, ["√(9 + 16 + 144)", "13 cm"], "√169 = 13 cm"],
  ["For the 3 cm by 4 cm by 12 cm cuboid (height 12 cm), find the angle between the longest diagonal and the base.", 3, ["Base diagonal = 5 cm", "tan θ = {12/5}", "67.4°"], "67.4°"],
  ["A tower is 40 m tall. From a point 100 m from its base, find the angle of elevation of the top.", 2, ["tan θ = {40/100}", "21.8°"], "21.8°"],
  ["A cliff is 80 m high. A boat is 150 m from the foot of the cliff. Find the angle of depression of the boat from the top.", 2, ["tan θ = {80/150}", "28.1°"], "28.1°"],
  ["Why is the angle of elevation from A to B equal to the angle of depression from B to A?", 1, ["They are alternate angles between parallel horizontal lines"], "They are alternate angles."],
  ["A square-based pyramid has base 6 cm and height 4 cm, with the apex above the centre. Find the length of a sloping edge.", 3, ["Half diagonal of base = 3√2 = 4.24 cm", "√(16 + 18)", "5.83 cm"], "√34 = 5.83 cm"],
  ["For the same pyramid, find the angle between a sloping edge and the base.", 3, ["Uses half diagonal 4.24 and height 4", "tan θ = {4/4.24}", "43.3°"], "43.3°"],
  ["Find the length of the space diagonal of a cube with side 5 cm.", 2, ["√(25 + 25 + 25)", "8.66 cm"], "5√3 = 8.66 cm"],
  ["Find the angle between the space diagonal of a cube and its base.", 3, ["Base diagonal 5√2, height 5", "tan θ = {1/√2}", "35.3°"], "35.3°"],
  ["Explain how to find the angle between a line and a plane.", 2, ["Drop a perpendicular from the end of the line to the plane", "The angle is between the line and its projection on the plane"], "Find the line's 'shadow' on the plane and measure the angle between them."],
  ["From A, the angle of elevation of the top of a tower is 30°. From B, 50 m closer, it is 45°. Find the height of the tower.", 4, ["Distance from B = h", "Distance from A = {h/tan 30} = h√3", "h√3 − h = 50", "h = 68.3 m"], "h = 50 ÷ (√3 − 1) = 68.3 m"],
  ["A cuboid ABCDEFGH is 8 cm by 6 cm by 5 cm. Find the length of the diagonal AG.", 2, ["√(64 + 36 + 25)", "11.2 cm"], "√125 = 11.2 cm"],
  ["From 20 m away, the angle of elevation of the top of a flagpole is 35°. Find its height.", 2, ["20 × tan 35", "14.0 m"], "14.0 m"],
  { stem: "A pyramid has a rectangular base 8 cm by 6 cm. The apex is 12 cm vertically above the centre of the base.",
    parts: [
      { p: "(a)", q: "Find the distance from the centre of the base to a corner.", marks: 2, points: ["Base diagonal √(64 + 36) = 10", "5 cm"], model: "5 cm" },
      { p: "(b)", q: "Find the length of a sloping edge.", marks: 2, points: ["√(144 + 25)", "13 cm"], model: "13 cm" },
      { p: "(c)", q: "Find the angle between a sloping edge and the base.", marks: 2, points: ["tan θ = {12/5}", "67.4°"], model: "67.4°" }
    ] },
  ["A lighthouse is 30 m tall. The angle of depression of a boat changes from 10° to 20°. How far has the boat moved towards the lighthouse?", 3, ["{30/tan 10} = 170.1 m", "{30/tan 20} = 82.4 m", "87.7 m"], "170.1 − 82.4 = 87.7 m"],
  ["Find the longest rod that fits in a box 30 cm by 20 cm by 10 cm.", 2, ["√(900 + 400 + 100)", "37.4 cm"], "37.4 cm"],
  ["In cuboid ABCDEFGH with base ABCD, G is above C. Which angle is the angle between AG and the base?", 1, ["Angle GAC"], "Angle GAC"],
  ["A plane flies at 3000 m. From a point on the ground, its angle of elevation is 25°. Find the horizontal distance to the plane.", 2, ["{3000/tan 25}", "6434 m"], "6434 m"],
  ["Why do you split a 3D problem into 2D triangles?", 1, ["So you can use Pythagoras and SOH CAH TOA on right-angled triangles"], "So you can use right-angled triangle methods."]
]);

/* ---------------------------------------------------------------- 4.9 Arcs and sectors */
Q("sectors", [
  ["A sector has radius 6 cm and angle 60°. Find its arc length, to 3 significant figures.", 2, ["{60/360} × 2π × 6 = 2π", "6.28 cm"], "2π = 6.28 cm"],
  ["A sector has radius 6 cm and angle 60°. Find its area, to 3 significant figures.", 2, ["{60/360} × π × 36 = 6π", "18.8 cm²"], "6π = 18.8 cm²"],
  ["Find the arc length of a sector with radius 10 cm and angle 144°.", 2, ["{144/360} × 20π = 8π", "25.1 cm"], "25.1 cm"],
  ["Find the perimeter of a quarter circle with radius 5 cm.", 3, ["Arc = {1/4} × 10π = 2.5π", "= 7.85 cm", "Perimeter = 7.85 + 10 = 17.9 cm"], "17.9 cm"],
  ["A sector has area 24π cm² and radius 12 cm. Find its angle.", 2, ["{θ/360} × 144π = 24π", "θ = 60°"], "60°"],
  ["A sector has radius 9 cm and arc length 5π cm. Find its angle.", 2, ["{θ/360} × 18π = 5π", "θ = 100°"], "100°"],
  ["A sector has angle 72° and area 50 cm². Find its radius.", 3, ["{72/360} × πr² = 50", "πr² = 250", "r = 8.92 cm"], "8.92 cm"],
  ["Find the area of a sector with radius 4 cm and angle 45°, in terms of π.", 1, ["2π cm²"], "{45/360} × 16π = 2π cm²"],
  ["A circle has radius 10 cm. Find the area of the minor segment cut off by a chord that makes a 90° angle at the centre.", 3, ["Sector = 25π = 78.54", "Triangle = ½ × 10 × 10 = 50", "Segment = 28.5 cm²"], "78.54 − 50 = 28.5 cm²"],
  ["A pizza of diameter 30 cm is cut into 12 equal slices. Find the area of one slice.", 2, ["Area = 225π", "58.9 cm²"], "225π ÷ 12 = 58.9 cm²"],
  ["A pendulum 80 cm long swings through 40°. How far does the end travel?", 2, ["{40/360} × 2π × 80", "55.9 cm"], "55.9 cm"],
  ["A clock's minute hand is 12 cm long. How far does its tip move in 20 minutes?", 2, ["Angle 120°", "8π = 25.1 cm"], "25.1 cm"],
  ["Find the perimeter of a sector with radius 8 cm and angle 135°.", 2, ["Arc = 6π = 18.85", "34.8 cm"], "18.85 + 16 = 34.8 cm"],
  { stem: "OAB is a sector of a circle with centre O, radius 7 cm and angle AOB = 120°.",
    parts: [
      { p: "(a)", q: "Find the arc length AB.", marks: 2, points: ["{120/360} × 14π", "14.7 cm"], model: "{14π/3} = 14.7 cm" },
      { p: "(b)", q: "Find the area of the sector.", marks: 2, points: ["{120/360} × 49π", "51.3 cm²"], model: "51.3 cm²" },
      { p: "(c)", q: "Find the area of triangle OAB.", marks: 2, points: ["½ × 7 × 7 × sin 120", "21.2 cm²"], model: "21.2 cm²" },
      { p: "(d)", q: "Find the area of the segment between chord AB and the arc.", marks: 1, points: ["30.1 cm²"], model: "51.3 − 21.2 = 30.1 cm²" }
    ] },
  ["A sector of radius 10 cm and angle 216° is folded into a cone. Find the radius of the base of the cone.", 3, ["Arc = {216/360} × 20π = 12π", "Arc = circumference of base: 2πr = 12π", "r = 6 cm"], "6 cm"],
  ["Show that the area of a sector equals ½ × radius × arc length.", 2, ["Area = {θ/360} × πr² and arc = {θ/360} × 2πr", "So area = ½r × arc"], "{θ/360}πr² = ½r × {θ/360}2πr"],
  ["Find the area of a ring between circles of radius 5 cm and 3 cm.", 2, ["25π − 9π = 16π", "50.3 cm²"], "16π = 50.3 cm²"],
  ["What fraction of a circle is a sector with angle 72°?", 1, ["{1/5}"], "{72/360} = {1/5}"]
]);

/* ---------------------------------------------------------------- 4.10 Spheres, cones and pyramids */
Q("solids", [
  ["Find the volume of a sphere with radius 3 cm.", 2, ["{4/3} × π × 27 = 36π", "113 cm³"], "36π = 113 cm³"],
  ["Find the surface area of a sphere with radius 5 cm.", 2, ["4π × 25 = 100π", "314 cm²"], "314 cm²"],
  ["Find the volume of a cone with radius 4 cm and height 9 cm.", 2, ["{1/3} × π × 16 × 9 = 48π", "151 cm³"], "151 cm³"],
  ["Find the curved surface area of a cone with radius 3 cm and slant height 5 cm.", 2, ["π × 3 × 5 = 15π", "47.1 cm²"], "47.1 cm²"],
  ["A cone has radius 6 cm and height 8 cm. Find its total surface area.", 3, ["Slant height = 10 cm", "Curved 60π + base 36π", "96π = 302 cm²"], "302 cm²"],
  ["A square-based pyramid has base 10 cm and height 12 cm. Find its volume.", 2, ["{1/3} × 100 × 12", "400 cm³"], "400 cm³"],
  ["Find the volume of a hemisphere with radius 6 cm.", 2, ["½ × {4/3} × π × 216 = 144π", "452 cm³"], "452 cm³"],
  ["Find the total surface area of a solid hemisphere with radius 6 cm.", 2, ["Curved 2πr² + flat πr² = 3π × 36", "108π = 339 cm²"], "339 cm²"],
  ["A sphere has volume 288π cm³. Find its radius.", 3, ["{4/3}r³ = 288", "r³ = 216", "r = 6 cm"], "6 cm"],
  ["A sphere and a cylinder both have radius 3 cm. The cylinder's height is 6 cm. Find the ratio of their volumes.", 3, ["Sphere 36π", "Cylinder 54π", "2 : 3"], "36π : 54π = 2 : 3"],
  ["A cone of radius 6 cm and height 12 cm has a cone of radius 3 cm and height 6 cm cut off its top. Find the volume of the frustum.", 3, ["Big cone 144π", "Small cone 18π", "126π = 396 cm³"], "396 cm³"],
  ["How many ball bearings of radius 0.5 cm can be made by melting a sphere of radius 3 cm?", 2, ["Volume ratio (3 ÷ 0.5)³", "216"], "216"],
  ["A cone has volume 100 cm³ and radius 4 cm. Find its height.", 3, ["{1/3}π × 16 × h = 100", "h = {300/16π}", "5.97 cm"], "5.97 cm"],
  { stem: "An ice-cream is a cone with a hemisphere on top. Both have radius 3 cm. The cone is 10 cm high.",
    parts: [
      { p: "(a)", q: "Find the volume of the cone in terms of π.", marks: 1, points: ["30π cm³"], model: "{1/3} × 9 × 10 × π = 30π" },
      { p: "(b)", q: "Find the volume of the hemisphere in terms of π.", marks: 1, points: ["18π cm³"], model: "{2/3} × 27π = 18π" },
      { p: "(c)", q: "Find the total volume to 3 significant figures.", marks: 1, points: ["48π = 151 cm³"], model: "151 cm³" }
    ] },
  ["A cone has radius 5 cm and height 12 cm. Find its slant height.", 1, ["13 cm"], "√(25 + 144) = 13 cm"],
  ["A metal sphere has radius 2 cm and density 7.8 g/cm³. Find its mass.", 3, ["Volume = {32/3}π = 33.5 cm³", "Mass = 33.5 × 7.8", "261 g"], "261 g"],
  ["Show that a sphere of radius r has the same surface area as the curved surface of a cylinder of radius r and height 2r.", 2, ["Cylinder: 2πr × 2r = 4πr²", "Sphere: 4πr² – the same"], "Both are 4πr²."],
  ["Write down the formula for the volume of a pyramid.", 1, ["V = {1/3} × base area × height"], "{1/3} × base area × height"]
]);

/* ---------------------------------------------------------------- 4.7 Similar shapes: area and volume */
Q("similar", [
  ["Two similar triangles have length scale factor 3. What is the area scale factor?", 1, ["9"], "3² = 9"],
  ["Two similar solids have length scale factor 2. What is the volume scale factor?", 1, ["8"], "2³ = 8"],
  ["Two similar shapes have areas 20 cm² and 45 cm². Find the ratio of their lengths.", 2, ["Area ratio 4 : 9", "Length ratio 2 : 3"], "√4 : √9 = 2 : 3"],
  ["Two similar cylinders have heights 4 cm and 6 cm. The smaller has volume 64 cm³. Find the volume of the larger.", 3, ["Length factor 1.5", "Volume factor 3.375", "216 cm³"], "64 × 1.5³ = 216 cm³"],
  ["Two similar bottles have volumes 250 ml and 2000 ml. Find the ratio of their heights.", 2, ["Volume factor 8", "Height ratio 1 : 2"], "∛8 = 2, so 1 : 2"],
  ["A map has scale 1 : 25 000. A lake has an area of 4 cm² on the map. Find its real area in km².", 3, ["Area factor 25 000² = 625 000 000", "4 × 625 000 000 = 2.5 × 10⁹ cm²", "0.25 km²"], "0.25 km²"],
  ["Two similar solids have surface areas 50 cm² and 200 cm². Find the ratio of their volumes.", 2, ["Length factor 2", "1 : 8"], "1 : 8"],
  ["How can you show that two triangles are similar?", 2, ["Show that all three angles are equal", "Or that all three pairs of sides are in the same ratio"], "Equal angles, or sides all in the same ratio."],
  ["In triangle ABC, D is on AB and E is on AC with DE parallel to BC. AD = 4 cm, AB = 10 cm and DE = 6 cm. Find BC.", 2, ["Scale factor {10/4} = 2.5", "BC = 15 cm"], "6 × 2.5 = 15 cm"],
  ["A model car is made to a scale of 1 : 20. The real car is 4 m long. How long is the model?", 1, ["20 cm"], "400 ÷ 20 = 20 cm"],
  ["The model car (scale 1 : 20) needs 150 cm² of paint. How much paint area does the real car have, in m²?", 2, ["Area factor 400", "60 000 cm² = 6 m²"], "6 m²"],
  ["The model car (scale 1 : 20) has a volume of 500 cm³. Find the volume of the real car in m³.", 2, ["Volume factor 8000", "4 000 000 cm³ = 4 m³"], "4 m³"],
  ["Two similar statues are made of the same metal. Their heights are in the ratio 1 : 3. The smaller has mass 2 kg. Find the mass of the larger.", 2, ["Mass scales like volume: × 27", "54 kg"], "2 × 27 = 54 kg"],
  { stem: "Two similar vases have heights 15 cm and 25 cm.",
    parts: [
      { p: "(a)", q: "Write down the length scale factor from small to large.", marks: 1, points: ["{5/3}"], model: "{25/15} = {5/3}" },
      { p: "(b)", q: "The smaller vase has surface area 360 cm². Find the surface area of the larger.", marks: 2, points: ["Area factor {25/9}", "1000 cm²"], model: "360 × {25/9} = 1000 cm²" },
      { p: "(c)", q: "The larger vase has volume 2500 cm³. Find the volume of the smaller.", marks: 2, points: ["Volume factor {27/125}", "540 cm³"], model: "2500 × {27/125} = 540 cm³" }
    ] },
  ["The area scale factor between two similar solids is 16. What is the volume scale factor?", 2, ["Length factor 4", "64"], "4³ = 64"],
  ["A cone is cut parallel to its base halfway up. What fraction of the volume is the small cone at the top?", 2, ["Length factor ½", "{1/8}"], "(½)³ = {1/8}"],
  ["A photo is enlarged so that its area doubles. By what factor are its lengths multiplied?", 2, ["√2", "1.41"], "√2 ≈ 1.41"],
  ["Are all circles similar? Explain.", 1, ["Yes – every circle is an enlargement of any other"], "Yes, any circle is an enlargement of another."],
  ["A triangle has sides 5, 7 and 9 cm. A similar triangle has shortest side 15 cm. Find its longest side.", 1, ["27 cm"], "Scale factor 3, so 27 cm"]
]);

/* ---------------------------------------------------------------- 5.1 Vectors */
Q("vectors", [
  ["a = [[3;2]] and b = [[−1;4]]. Find a + b.", 1, ["[[2;6]]"], "[[2;6]]"],
  ["a = [[3;2]] and b = [[−1;4]]. Find 2a − b.", 2, ["2a = [[6;4]]", "[[7;0]]"], "[[7;0]]"],
  ["Find the magnitude of [[3;4]].", 2, ["√(9 + 16)", "5"], "5"],
  ["Are [[2;3]] and [[6;9]] parallel? Explain.", 1, ["Yes – [[6;9]] = 3 × [[2;3]]"], "Yes, one is 3 times the other."],
  ["OA = a and OB = b. Write AB in terms of a and b.", 1, ["b − a"], "AB = −a + b = b − a"],
  ["OA = a and OB = b. M is the midpoint of AB. Write OM in terms of a and b.", 2, ["OM = a + ½(b − a)", "½(a + b)"], "½(a + b)"],
  ["How can you show that points A, B and C lie on a straight line using vectors?", 2, ["Show AB is a multiple of AC (parallel)", "And they share the point A"], "Show AB = k × AC; since they share A, the points are collinear."],
  ["Write the vector from (1, 2) to (4, 8) as a column vector.", 1, ["[[3;6]]"], "[[3;6]]"],
  ["Find the magnitude of [[−5;12]].", 1, ["13"], "√(25 + 144) = 13"],
  ["[[k;6]] is parallel to [[2;3]]. Find k.", 2, ["[[k;6]] = 2 × [[2;3]]", "k = 4"], "k = 4"],
  ["OA = a and OB = b. P is on AB with AP : PB = 1 : 2. Find OP in terms of a and b.", 3, ["AB = b − a", "AP = {1/3}(b − a)", "OP = {2/3}a + {1/3}b"], "OP = a + {1/3}(b − a) = {2/3}a + {1/3}b"],
  ["Work out 3[[2;−1]] − 2[[1;4]].", 2, ["[[6;−3]] − [[2;8]]", "[[4;−11]]"], "[[4;−11]]"],
  ["What does −a mean?", 1, ["Same length as a but in the opposite direction"], "The same size as a, pointing the opposite way."],
  { stem: "OABC is a parallelogram. OA = a and OC = c. M is the midpoint of AB and N is the midpoint of BC.",
    parts: [
      { p: "(a)", q: "Write AB in terms of c.", marks: 1, points: ["AB = c"], model: "c" },
      { p: "(b)", q: "Find OM in terms of a and c.", marks: 1, points: ["a + ½c"], model: "a + ½c" },
      { p: "(c)", q: "Find MN in terms of a and c.", marks: 2, points: ["ON = c + ½a", "MN = ½c − ½a"], model: "½(c − a)" },
      { p: "(d)", q: "Show that MN is parallel to AC.", marks: 1, points: ["AC = c − a, so MN = ½AC"], model: "MN = ½AC, so they are parallel." }
    ] },
  ["What is a position vector?", 1, ["A vector from the origin O to a point"], "The vector from the origin to a point."],
  ["[[x;3]] + [[2;y]] = [[5;−1]]. Find x and y.", 2, ["x = 3", "y = −4"], "x = 3, y = −4"],
  ["The point (2, 5) is translated by [[−3;1]]. Find the new point.", 1, ["(−1, 6)"], "(−1, 6)"],
  ["Explain why BA = −AB.", 1, ["It is the same length but in the opposite direction"], "BA goes the opposite way along the same line."],
  ["In triangle ABC, AB + BC + CA = 0. Explain why.", 1, ["Going round the triangle brings you back to the start, so the total displacement is zero"], "You end where you started, so the total movement is zero."]
]);

/* ---------------------------------------------------------------- 6.1 Histograms */
Q("histograms", [
  ["Write down the formula for frequency density.", 1, ["Frequency density = frequency ÷ class width"], "frequency ÷ class width"],
  ["The class 10 < t ≤ 30 has frequency 12. Find its frequency density.", 1, ["0.6"], "12 ÷ 20 = 0.6"],
  ["A histogram bar has frequency density 2.5 and class width 20. Find the frequency.", 1, ["50"], "2.5 × 20 = 50"],
  ["Why do histograms with unequal class widths use frequency density?", 1, ["So the area of each bar shows the frequency"], "So that the area of each bar, not its height, shows the frequency."],
  ["Classes: 0 < t ≤ 10 (frequency 5), 10 < t ≤ 15 (frequency 10), 15 < t ≤ 30 (frequency 12). Find the frequency densities.", 3, ["0.5", "2", "0.8"], "0.5, 2 and 0.8"],
  ["Using the classes 10 < t ≤ 15 (frequency density 2) and 15 < t ≤ 30 (frequency density 0.8), estimate how many values are between 12 and 20.", 3, ["12 to 15: 3 × 2 = 6", "15 to 20: 5 × 0.8 = 4", "10"], "6 + 4 = 10"],
  ["A histogram has bars: width 10 and height 1.2; width 5 and height 3; width 20 and height 0.5. Find the total frequency.", 2, ["12 + 15 + 10", "37"], "37"],
  ["Give one difference between a bar chart and a histogram.", 1, ["Histogram: area shows frequency / continuous data with no gaps; bar chart: height shows frequency"], "In a histogram the area shows frequency and there are no gaps."],
  ["How do you find the modal class from a histogram with unequal widths?", 1, ["It is the class with the tallest bar (highest frequency density)"], "The class with the highest frequency density."],
  ["The class 40 < m ≤ 60 is shown by a bar of frequency density 1.5. How many values are in this class?", 1, ["30"], "1.5 × 20 = 30"],
  ["Classes 0 < t ≤ 10 (5), 10 < t ≤ 15 (10), 15 < t ≤ 30 (12). Estimate the mean.", 3, ["Midpoints 5, 12.5, 22.5", "25 + 125 + 270 = 420", "420 ÷ 27 = 15.6"], "15.6"],
  ["A bar has frequency density 0.4 and width 25. Find its frequency.", 1, ["10"], "0.4 × 25 = 10"],
  ["Describe how to estimate the median from a histogram.", 2, ["Find half the total frequency", "Add bar areas until you reach it, working out how far into that bar the median is"], "Work out half the total, then add up bar areas until you reach it."],
  { stem: "The table shows the masses of some parcels.", table: { head: ["Mass w in kg", "0 < w ≤ 20", "20 < w ≤ 30", "30 < w ≤ 35", "35 < w ≤ 50"], rows: [["Frequency", "16", "24", "15", "18"]] },
    parts: [
      { p: "(a)", q: "Work out the frequency density for each class.", marks: 2, points: ["0.8 and 2.4", "3 and 1.2"], model: "0.8, 2.4, 3, 1.2" },
      { p: "(b)", q: "Which is the modal class?", marks: 1, points: ["30 < w ≤ 35"], model: "30 < w ≤ 35" },
      { p: "(c)", q: "Estimate the number of parcels heavier than 32 kg.", marks: 2, points: ["32 to 35: 3 × 3 = 9", "9 + 18 = 27"], model: "27" }
    ] },
  ["Why are there no gaps between the bars of a histogram?", 1, ["The data is continuous"], "Because the data is continuous."],
  ["Using the parcels table (total 73), which class contains the median? Explain.", 2, ["Median is the 37th value", "Cumulative: 16, 40 – so 20 < w ≤ 30"], "The 37th value is in 20 < w ≤ 30."],
  ["A bar for 0 < x ≤ 5 has frequency density 4. How many values are in that class?", 1, ["20"], "4 × 5 = 20"],
  ["Using classes 0–10 (5), 10–15 (10) and 15–30 (12), what fraction of the values are in the 10–15 class?", 1, ["{10/27}"], "{10/27}"],
  ["A bar for 50 < x ≤ 80 has frequency density 0.4. Find the frequency, and estimate how many values are between 50 and 60.", 2, ["0.4 × 30 = 12", "0.4 × 10 = 4"], "12 in the class; about 4 between 50 and 60."]
]);

/* ---------------------------------------------------------------- 6.2 Cumulative frequency, quartiles and IQR */
Q("cumfreq", [
  ["A cumulative frequency graph shows 80 values. Which value do you read for the median?", 1, ["The 40th"], "The 40th value."],
  ["For 80 values, which values give the lower and upper quartiles?", 2, ["LQ: 20th", "UQ: 60th"], "20th and 60th."],
  ["The upper quartile is 52 and the lower quartile is 34. Find the interquartile range.", 1, ["18"], "52 − 34 = 18"],
  ["Why is the interquartile range often better than the range?", 1, ["It is not affected by extreme values"], "It ignores extreme values, so it shows the spread of the middle half."],
  ["Frequencies are 4, 10, 16, 8, 2. Write down the cumulative frequencies.", 2, ["4, 14, 30", "38, 40"], "4, 14, 30, 38, 40"],
  ["Where do you plot the points on a cumulative frequency graph?", 1, ["At the upper class boundary"], "At the upper end of each class."],
  ["80 students sat a test. The cumulative frequency at 70 marks is 62. How many scored more than 70?", 2, ["80 − 62", "18"], "18"],
  ["What five values does a box plot show?", 2, ["Minimum, lower quartile, median", "Upper quartile, maximum"], "Minimum, LQ, median, UQ, maximum."],
  ["A box plot has minimum 12, LQ 20, median 25, UQ 31 and maximum 40. Find the range and IQR.", 2, ["Range 28", "IQR 11"], "Range 28, IQR 11"],
  ["Group A: median 25, IQR 11. Group B: median 30, IQR 6. Compare the two groups.", 2, ["B has a higher median, so on average higher", "B has a smaller IQR, so it is more consistent"], "B scored higher on average and was more consistent."],
  ["Which value gives the 90th percentile of 200 values?", 1, ["The 180th"], "The 180th value."],
  ["Describe the usual shape of a cumulative frequency graph.", 1, ["An S-shaped curve (it always rises)"], "An S-shape that always rises."],
  ["120 people are shown on a cumulative frequency graph. The cumulative frequency at 45 is 30. What percentage scored 45 or less?", 2, ["30 ÷ 120", "25%"], "25%"],
  { stem: "The cumulative frequency table shows the times, in minutes, that 60 people took to finish a puzzle.", table: { head: ["Time t in minutes", "t ≤ 10", "t ≤ 20", "t ≤ 30", "t ≤ 40", "t ≤ 50"], rows: [["Cumulative frequency", "6", "20", "44", "54", "60"]] },
    parts: [
      { p: "(a)", q: "How many people took between 20 and 30 minutes?", marks: 1, points: ["24"], model: "44 − 20 = 24" },
      { p: "(b)", q: "Estimate the median time.", marks: 2, points: ["30th person, in the 20–30 class", "About 24 minutes"], model: "About 24 minutes (20 + {10/24} × 10)" },
      { p: "(c)", q: "How many people took more than 40 minutes?", marks: 1, points: ["6"], model: "60 − 54 = 6" }
    ] },
  ["Why is a median read from a cumulative frequency graph only an estimate?", 1, ["The data is grouped, so the exact values are not known"], "We don't know the exact values within each group."],
  ["Find the median and the interquartile range of: 3, 5, 7, 8, 9, 12, 13, 15, 18, 20, 21", 3, ["Median (6th value) = 12", "LQ = 7 (3rd), UQ = 18 (9th)", "IQR = 11"], "Median 12, IQR 18 − 7 = 11"],
  ["Group A has IQR 8 and group B has IQR 15. Which group is more consistent?", 1, ["Group A"], "A – its smaller IQR means less spread."],
  ["The cumulative frequency is 25 at 30 kg and 65 at 50 kg. How many values are between 30 kg and 50 kg?", 1, ["40"], "65 − 25 = 40"]
]);

/* ---------------------------------------------------------------- 6.3 Tree diagrams and conditional probability */
Q("probability2", [
  ["A and B are independent. P(A) = 0.3 and P(B) = 0.5. Find P(A and B).", 1, ["0.15"], "0.3 × 0.5 = 0.15"],
  ["A and B are mutually exclusive. P(A) = 0.2 and P(B) = 0.45. Find P(A or B).", 1, ["0.65"], "0.2 + 0.45 = 0.65"],
  ["A bag has 4 red and 6 blue balls. Two are taken without replacement. Find P(both red).", 2, ["{4/10} × {3/9}", "{2/15}"], "{12/90} = {2/15}"],
  ["A bag has 4 red and 6 blue balls. One is taken, replaced, then another taken. Find P(both red).", 2, ["{4/10} × {4/10}", "{4/25}"], "{16/100} = {4/25}"],
  ["A bag has 4 red and 6 blue balls. Two are taken without replacement. Find P(one of each colour).", 3, ["P(RB) = {4/10} × {6/9}", "P(BR) = {6/10} × {4/9}", "{48/90} = {8/15}"], "{8/15}"],
  ["A bag has 4 red and 6 blue balls. Two are taken without replacement. Find P(at least one red).", 3, ["P(no red) = {6/10} × {5/9}", "= {1/3}", "1 − {1/3} = {2/3}"], "{2/3}"],
  ["What does it mean for two events to be independent?", 1, ["One happening does not change the probability of the other"], "The outcome of one doesn't affect the other."],
  ["P(rain) = 0.3 each day, independently. Find P(no rain on either of two days).", 2, ["0.7 × 0.7", "0.49"], "0.49"],
  ["In a class of 30, 12 are girls and 5 of the girls wear glasses. A girl is chosen at random. Find P(she wears glasses).", 2, ["Only the girls count", "{5/12}"], "{5/12}"],
  ["P(red) = 0.4 on a spinner. It is spun 3 times. Find P(exactly one red).", 3, ["One order: 0.4 × 0.6 × 0.6 = 0.144", "3 orders", "0.432"], "3 × 0.144 = 0.432"],
  ["P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. Find P(A or B).", 2, ["0.5 + 0.4 − 0.2", "0.7"], "0.7"],
  ["Two fair dice are rolled. Find P(at least one six).", 2, ["P(no six) = {25/36}", "{11/36}"], "1 − {25/36} = {11/36}"],
  ["A box has 3 green and 2 yellow sweets. Two are taken without replacement. Find P(both the same colour).", 3, ["P(GG) = {3/5} × {2/4} = {6/20}", "P(YY) = {2/5} × {1/4} = {2/20}", "{8/20} = {2/5}"], "{2/5}"],
  { stem: "Ali goes to school by bus with probability 0.7, otherwise he walks. If he takes the bus, the probability he is late is 0.1. If he walks, the probability he is late is 0.25.",
    parts: [
      { p: "(a)", q: "Find the probability he takes the bus and is late.", marks: 1, points: ["0.07"], model: "0.7 × 0.1 = 0.07" },
      { p: "(b)", q: "Find the probability he is late.", marks: 2, points: ["0.3 × 0.25 = 0.075", "0.07 + 0.075 = 0.145"], model: "0.145" },
      { p: "(c)", q: "Given that he is late, find the probability that he walked.", marks: 2, points: ["{0.075/0.145}", "{15/29} (0.517)"], model: "{15/29} ≈ 0.517" }
    ] },
  ["On a tree diagram, when do you multiply and when do you add probabilities?", 1, ["Multiply along branches (and); add the results of different routes (or)"], "Multiply along a route; add between routes."],
  ["A bag has n sweets, 6 of them orange. Two are taken without replacement. P(both orange) = {1/3}. Show that n² − n − 90 = 0 and find n.", 4, ["{6/n} × {5/(n − 1)} = {1/3}", "90 = n(n − 1)", "n² − n − 90 = 0", "(n − 10)(n + 9) = 0, n = 10"], "n = 10"],
  ["P(A) = 0.6, P(B) = 0.5 and P(A and B) = 0.3. Find P(B given A). Are A and B independent?", 2, ["{0.3/0.6} = 0.5", "Yes, because P(B given A) = P(B) (or 0.6 × 0.5 = 0.3)"], "0.5; yes, they are independent."],
  ["A card is drawn from a pack of 52. Find P(king or heart).", 2, ["13 hearts + 3 other kings = 16", "{16/52} = {4/13}"], "{4/13}"]
]);

})(window.SUBJECT.parts[1].sections);
