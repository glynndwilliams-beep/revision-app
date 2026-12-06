/* Physics – Edexcel International GCSE (4PH1): equations, and Topic 1 Forces and motion. */
(function (secs) {
const { ri, pick, shuffle, n, sf, Q, C, tri, plot, fn } = window.PX;
const G0 = "Start here", G1 = "1 Forces and motion";

/* ---------------------------------------------------------------- equations */
const EQS = [
  ["average speed", "average speed = distance moved ÷ time taken", "v = s ÷ t", "m/s", "1.4"],
  ["acceleration", "acceleration = change in velocity ÷ time taken", "a = (v − u) ÷ t", "m/s²", "1.6"],
  ["force from mass and acceleration", "force = mass × acceleration", "F = m × a", "N", "1.17"],
  ["weight", "weight = mass × gravitational field strength", "W = m × g", "N", "1.18"],
  ["momentum", "momentum = mass × velocity", "p = m × v", "kg m/s", "1.25P"],
  ["moment of a force", "moment = force × perpendicular distance from the pivot", "M = F × d", "Nm", "1.30P"],
  ["electrical power", "power = current × voltage", "P = I × V", "W", "2.4"],
  ["voltage, current and resistance", "voltage = current × resistance", "V = I × R", "V", "2.13"],
  ["charge", "charge = current × time", "Q = I × t", "C", "2.15"],
  ["energy from charge and voltage", "energy transferred = charge × voltage", "E = Q × V", "J", "2.21"],
  ["wave speed", "wave speed = frequency × wavelength", "v = f × λ", "m/s", "3.5"],
  ["refractive index", "refractive index = sin i ÷ sin r", "n = sin i ÷ sin r", "no unit", "3.18"],
  ["critical angle", "sin c = 1 ÷ refractive index", "sin c = 1 ÷ n", "°", "3.22"],
  ["efficiency", "efficiency = useful energy output ÷ total energy output × 100%", "", "%", "4.4"],
  ["work done", "work done = force × distance moved", "W = F × d", "J", "4.11"],
  ["gravitational potential energy", "GPE = mass × g × height", "GPE = m × g × h", "J", "4.13"],
  ["kinetic energy", "kinetic energy = ½ × mass × speed²", "KE = ½ × m × v²", "J", "4.14"],
  ["density", "density = mass ÷ volume", "ρ = m ÷ V", "kg/m³", "5.3"],
  ["pressure", "pressure = force ÷ area", "p = F ÷ A", "Pa", "5.5"],
  ["pressure difference in a fluid", "pressure difference = height × density × g", "p = h × ρ × g", "Pa", "5.7"],
  ["transformer turns", "primary voltage ÷ secondary voltage = primary turns ÷ secondary turns", "Vₚ ÷ Vₛ = Nₚ ÷ Nₛ", "", "6.19P"],
  ["transformer power", "input power = output power (100% efficient)", "Vₚ × Iₚ = Vₛ × Iₛ", "W", "6.20P"]
];
const USE = [
  ["v² = u² + 2 × a × s", "final speed² = initial speed² + 2 × acceleration × distance", "1.10"],
  ["E = I × V × t", "energy transferred = current × voltage × time", "2.5"],
  ["f = 1 ÷ T", "frequency = 1 ÷ time period", "3.6"],
  ["P = W ÷ t", "power = work done ÷ time taken", "4.17"],
  ["F = (mv − mu) ÷ t", "force = change in momentum ÷ time taken", "1.28P"],
  ["ΔQ = m × c × ΔT", "change in thermal energy = mass × specific heat capacity × change in temperature", "5.13P"],
  ["p₁ ÷ T₁ = p₂ ÷ T₂", "pressure and Kelvin temperature (fixed volume)", "5.21"],
  ["p₁ × V₁ = p₂ × V₂", "pressure and volume (fixed temperature)", "5.22"],
  ["v = 2 × π × r ÷ T", "orbital speed = 2π × orbital radius ÷ time period", "8.6"],
  ["Δλ ÷ λ₀ = v ÷ c", "change in wavelength ÷ reference wavelength = velocity of galaxy ÷ speed of light", "8.16P"]
];
const UNITS = [["force", "newton (N)"], ["energy", "joule (J)"], ["power", "watt (W)"], ["current", "ampere (A)"], ["charge", "coulomb (C)"], ["voltage", "volt (V)"], ["resistance", "ohm (Ω)"],
  ["frequency", "hertz (Hz)"], ["pressure", "pascal (Pa)"], ["momentum", "kg m/s"], ["moment", "newton metre (Nm)"], ["acceleration", "m/s²"], ["density", "kg/m³"], ["activity", "becquerel (Bq)"],
  ["gravitational field strength", "N/kg"], ["specific heat capacity", "J/kg °C"], ["temperature (absolute)", "kelvin (K)"]];

secs.push({
  id: "ig-equations", code: "All topics", group: G0, icon: "🧮", title: "Equations to learn",
  notes: [
    { h: "No equation sheet!",
      p: ["In 4PH1 exams you are **not given the equations**. You must remember them and be able to rearrange them. This topic collects them all in one place."],
      tip: "Learn each equation **in words** as well as symbols. Examiners give marks for writing the equation down, even if your answer goes wrong later." },
    { h: "Equations you must recall (know and use)",
      table: { head: ["Equation", "Symbols", "Unit of the answer", "Spec"], rows: EQS.map(([, w, s, u, c]) => [w, s, u, c]) } },
    { h: "Equations to be able to use",
      p: ["The specification says **use** for these. They are not on the official list of equations that will never be given, so a question may remind you of them – but don't count on it. Learn them too."],
      table: { head: ["Symbols", "In words", "Spec"], rows: USE.map(([s, w, c]) => [s, w, c]) } },
    { h: "Units you must know",
      table: { head: ["Quantity", "Unit"], rows: UNITS } },
    { h: "Rearranging",
      list: ["For **A = B × C**: B = A ÷ C and C = A ÷ B. A formula triangle helps.", "Always **convert** first: kJ → J (× 1000), g → kg (÷ 1000), cm → m (÷ 100), minutes → s (× 60), kW → W (× 1000).",
             "Write: **equation → numbers in → answer with unit**."],
      tip: "A **P** after a spec code (like 1.25P) means that equation is only examined on **Paper 2**." }
  ],
  practice: [
    { title: "Which equation?", gen: () => {
        const k = ri(0, EQS.length - 1), e = EQS[k], wrong = shuffle(EQS.filter((x, j) => j !== k)).slice(0, 3).map(x => x[1]);
        return C(`Which equation is used for **${e[0]}**?`, [e[1]].concat(wrong), [`${e[0]}: ${e[1]}`, e[2] ? `In symbols: ${e[2]}` : "Multiply by 100 for a percentage"]);
      } },
    { title: "Which unit?", gen: () => {
        const k = ri(0, UNITS.length - 1), u = UNITS[k], wrong = shuffle(UNITS.filter((x, j) => j !== k)).slice(0, 3).map(x => x[1]);
        return C(`What is the unit of **${u[0]}**?`, [u[1]].concat(wrong), [`${u[0]} is measured in ${u[1]}`]);
      } },
    { title: "Rearranging", gen: () => {
        const R = [["F = m × a", "m", "m = F ÷ a", ["m = F × a", "m = a ÷ F", "m = F − a"]], ["V = I × R", "R", "R = V ÷ I", ["R = V × I", "R = I ÷ V", "R = V − I"]],
          ["v = f × λ", "λ", "λ = v ÷ f", ["λ = v × f", "λ = f ÷ v", "λ = v − f"]], ["ρ = m ÷ V", "V", "V = m ÷ ρ", ["V = m × ρ", "V = ρ ÷ m", "V = ρ − m"]],
          ["p = F ÷ A", "A", "A = F ÷ p", ["A = F × p", "A = p ÷ F", "A = p − F"]], ["Q = I × t", "t", "t = Q ÷ I", ["t = Q × I", "t = I ÷ Q", "t = Q − I"]],
          ["W = m × g", "m", "m = W ÷ g", ["m = W × g", "m = g ÷ W", "m = W − g"]], ["P = I × V", "I", "I = P ÷ V", ["I = P × V", "I = V ÷ P", "I = P − V"]],
          ["a = (v − u) ÷ t", "v", "v = u + a × t", ["v = a × t − u", "v = (u − a) ÷ t", "v = a ÷ t + u ÷ t"]], ["E = Q × V", "Q", "Q = E ÷ V", ["Q = E × V", "Q = V ÷ E", "Q = E − V"]]];
        const [eq, sym, ans, wr] = pick(R);
        return C(`Rearrange **${eq}** to make **${sym}** the subject.`, [ans].concat(wr), [`Start from ${eq}`, `Do the same to both sides to get ${sym} on its own: ${ans}`]);
      } }
  ],
  cards: EQS.map(([what, w, s]) => ({ q: `What is the equation for ${what}?`, a: w + (s ? ` (${s})` : "") }))
    .concat(USE.slice(0, 6).map(([s, w]) => ({ q: `What does ${s} mean in words?`, a: w }))),
  quiz: [
    { q: "Which is the correct equation for momentum?", options: ["momentum = mass × velocity", "momentum = mass ÷ velocity", "momentum = force × time ÷ mass", "momentum = ½ × mass × velocity²"], answer: 0, explain: "p = m × v, in kg m/s." },
    { q: "What is the unit of power?", options: ["watt", "joule", "newton", "pascal"], answer: 0, explain: "1 W = 1 J/s." },
    { q: "Kinetic energy = …", options: ["½ × mass × speed²", "mass × g × height", "mass × speed", "force × distance"], answer: 0, explain: "KE = ½mv²." },
    { q: "Which equation links pressure, force and area?", options: ["p = F ÷ A", "p = F × A", "p = A ÷ F", "p = h × ρ × g"], answer: 0, explain: "p = h × ρ × g is for pressure difference in fluids." },
    { type: "tf", q: "In 4PH1 exams you are given a sheet of equations.", answer: false, explain: "You must learn them all." },
    { type: "match", q: "Match each quantity to its unit.", pairs: [["charge", "coulomb"], ["frequency", "hertz"], ["resistance", "ohm"], ["activity", "becquerel"]], explain: "Units are often worth a mark." },
    { q: "Rearrange v = f × λ for f.", options: ["f = v ÷ λ", "f = v × λ", "f = λ ÷ v", "f = v − λ"], answer: 0, explain: "Divide both sides by λ." },
    { q: "How do you convert 3.5 kJ to joules?", options: ["× 1000 = 3500 J", "÷ 1000 = 0.0035 J", "× 100 = 350 J", "It's already in joules"], answer: 0, explain: "kilo = 1000." }
  ],
  exam: [
    { q: "State the equation linking work done, force and distance moved.", marks: 1, points: ["work done = force × distance moved (in the direction of the force)"], model: "work done = force × distance moved." },
    { q: "State the equation linking gravitational potential energy, mass, gravitational field strength and height.", marks: 1, points: ["GPE = mass × g × height"], model: "gravitational potential energy = mass × gravitational field strength × height." },
    { q: "State the equation linking voltage, current and resistance, and give the unit of resistance.", marks: 2, points: ["voltage = current × resistance", "ohm (Ω)"], model: "V = I × R; resistance is measured in ohms (Ω)." }
  ],
  words: [
    { w: "equation", syl: "e-qua-tion", say: "ih, kway, zhun", def: "A rule linking quantities with an equals sign." },
    { w: "rearrange", syl: "re-ar-range", say: "ree, uh, raynj", def: "Change an equation to make a different quantity the subject." },
    { w: "acceleration", syl: "ac-cel-er-a-tion", say: "ak, sel, er, ay, shun", def: "Change in velocity per second." },
    { w: "gravitational", syl: "grav-i-ta-tion-al", say: "grav, ih, tay, shun, ul", def: "To do with gravity." },
    { w: "perpendicular", syl: "per-pen-dic-u-lar", say: "per, pen, dik, you, lar", def: "At right angles." }
  ]
});

/* ---------------------------------------------------------------- 1(b) movement and position */
secs.push({
  id: "ig-motion", code: "1(b)", group: G1, icon: "🏎️", title: "Movement and position",
  notes: [
    { h: "Speed",
      eq: "average speed = distance moved ÷ time taken",
      list: ["Units: **m/s**. Distance in metres, time in seconds.", "**Velocity** is speed in a given direction – it is a vector."] },
    { h: "Distance-time graphs",
      diagram: "dtShapes",
      list: ["**Gradient = speed.** Pick two points: gradient = change in distance ÷ change in time.", "Horizontal line: stationary. Straight line: constant speed. Curve: changing speed."] },
    { h: "Acceleration",
      eq: "acceleration = change in velocity ÷ time taken    a = (v − u) ÷ t",
      list: ["**u** = initial velocity, **v** = final velocity. Units of a: **m/s²**.", "A negative acceleration is a **deceleration** (slowing down)."] },
    { h: "Velocity-time graphs",
      diagram: "vtGraph",
      list: ["**Gradient = acceleration.** A horizontal line = constant velocity (a = 0). A downward slope = deceleration.",
             "**Area under the line = distance travelled.** Split the area into rectangles and triangles (area of a triangle = ½ × base × height)."],
      tip: "Check the axes first! Distance-time and velocity-time graphs look similar but mean different things." },
    { h: "Using v² = u² + 2as",
      eq: "(final speed)² = (initial speed)² + 2 × acceleration × distance",
      p: ["Use this when there is **no time** given. If something starts from rest, u = 0, so v² = 2as. Objects falling freely on Earth accelerate at about **10 m/s²**."] },
    { h: "Practical: investigating motion", badge: "Practical",
      list: ["Roll a toy car down a ramp. Measure distances with a **metre rule**; time with a **stopwatch** or, better, **light gates** (no reaction time).",
             "Average speed = distance ÷ time. Using two light gates you can find the speed at each gate and the acceleration between them.",
             "Repeat and take a mean; keep the ramp angle and release point the same."] }
  ],
  practice: [
    { title: "Average speed", gen: tri({ eq: "average speed = distance moved ÷ time taken", base: "B",
        ctx: ["A cyclist travels along a straight road.", "A train moves between two stations.", "A sprinter runs a race."],
        A: { name: "distance moved", s: "s", u: "m" }, B: { name: "average speed", s: "v", u: "m/s", v: [4, 5, 8, 10, 12, 15, 20, 25, 30, 9.5] }, C: { name: "time taken", s: "t", u: "s", v: [10, 12, 20, 25, 40, 60, 80, 120] } }) },
    { title: "Acceleration", gen: () => {
        const u = pick([0, 0, 2, 4, 5, 10]), a = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), t = pick([2, 4, 5, 6, 8, 10]), v = u + a * t;
        const k = pick(["a", "a", "v", "t"]);
        if (k === "a") return Q(`A car speeds up from ${u} m/s to ${n(v)} m/s in ${t} s. Calculate its acceleration.`, a, "m/s²",
          ["a = (v − u) ÷ t", `a = (${n(v)} − ${u}) ÷ ${t}`, `a = ${n(a)} m/s²`]);
        if (k === "v") return Q(`A cyclist moving at ${u} m/s accelerates at ${n(a)} m/s² for ${t} s. What is the final velocity?`, v, "m/s",
          ["a = (v − u) ÷ t, so v = u + a × t", `v = ${u} + ${n(a)} × ${t}`, `v = ${n(v)} m/s`]);
        return Q(`A train accelerates at ${n(a)} m/s² from ${u} m/s to ${n(v)} m/s. How long does this take?`, t, "s",
          ["a = (v − u) ÷ t, so t = (v − u) ÷ a", `t = (${n(v)} − ${u}) ÷ ${n(a)}`, `t = ${t} s`]);
      } },
    { title: "Deceleration", gen: () => {
        const u = pick([10, 12, 15, 20, 24, 30]), t = pick([2, 3, 4, 5, 6]), a = sf(u / t, 6);
        return Q(`A car travelling at ${u} m/s brakes and stops in ${t} s. Calculate the size of its deceleration.`, a, "m/s²",
          ["a = (v − u) ÷ t, with v = 0", `a = (0 − ${u}) ÷ ${t} = −${n(sf(a, 3))} m/s²`, `The deceleration is ${n(sf(a, 3))} m/s²`]);
      } },
    { title: "Velocity-time graph", gen: () => {
        const t1 = pick([2, 4, 5]), v = pick([4, 6, 8, 10, 12]), t2 = t1 + pick([4, 5, 6, 10]), t3 = t2 + pick([2, 4, 5]);
        const svg = plot({ aria: "Velocity-time graph", xr: [0, t3], yr: [0, v * 1.25], xt: [0, t1, t2, t3], yt: [0, v], grid: 1, xlab: "time (s)", ylab: "velocity (m/s)",
          lines: [{ p: [[0, 0], [t1, v], [t2, v], [t3, 0]], c: "#2E86C1" }], areas: [{ p: [[0, 0], [t1, v], [t2, v], [t3, 0]] }] });
        if (Math.random() < 0.4) return Q("The graph shows a journey. What is the acceleration in the first part?", sf(v / t1, 6), "m/s²",
          ["Acceleration = gradient", `= change in velocity ÷ time = ${v} ÷ ${t1}`, `= ${n(sf(v / t1, 3))} m/s²`], { svg });
        const d = 0.5 * t1 * v + (t2 - t1) * v + 0.5 * (t3 - t2) * v;
        return Q("The graph shows a journey. Calculate the total distance travelled.", d, "m",
          ["Distance = area under the graph", `Triangle: ½ × ${t1} × ${v} = ${n(0.5 * t1 * v)}; rectangle: ${t2 - t1} × ${v} = ${(t2 - t1) * v}; triangle: ½ × ${t3 - t2} × ${v} = ${n(0.5 * (t3 - t2) * v)}`, `Total = ${n(d)} m`], { svg });
      } },
    { title: "v² = u² + 2as", gen: () => {
        const k = ri(0, 2);
        if (k === 0) { const h = pick([5, 20, 45, 80, 1.8, 3.2]), v = Math.sqrt(2 * 10 * h);
          return Q(`A ball is dropped from rest and falls ${n(h)} m. g = 10 m/s². Calculate its speed when it lands (ignore air resistance).`, v, "m/s",
            ["v² = u² + 2as, with u = 0 and a = 10 m/s²", `v² = 0 + 2 × 10 × ${n(h)} = ${n(20 * h)}`, `v = √${n(20 * h)} = ${n(sf(v, 3))} m/s`]); }
        if (k === 1) { const u = pick([10, 15, 20, 25, 30]), a = pick([2, 4, 5, 8]), s = sf(u * u / (2 * a), 6);
          return Q(`A car travelling at ${u} m/s brakes with a deceleration of ${a} m/s². How far does it travel before stopping?`, s, "m",
            ["v² = u² + 2as, with v = 0 and a = −" + a, `0 = ${u * u} − 2 × ${a} × s`, `s = ${u * u} ÷ ${2 * a} = ${n(sf(s, 3))} m`]); }
        const u = pick([2, 3, 4, 5]), a = pick([1, 2, 3]), s = pick([6, 8, 10, 12, 16]), v = Math.sqrt(u * u + 2 * a * s);
        return Q(`A trolley moving at ${u} m/s accelerates at ${a} m/s² over ${s} m. Calculate its final speed.`, v, "m/s",
          ["v² = u² + 2as", `v² = ${u}² + 2 × ${a} × ${s} = ${u * u + 2 * a * s}`, `v = √${u * u + 2 * a * s} = ${n(sf(v, 3))} m/s`]);
      } }
  ],
  cards: [
    { q: "State the equation for average speed.", a: "average speed = distance moved ÷ time taken" },
    { q: "What does the gradient of a distance-time graph show?", a: "Speed." },
    { q: "State the equation for acceleration.", a: "acceleration = change in velocity ÷ time taken; a = (v − u) ÷ t" },
    { q: "What is the unit of acceleration?", a: "m/s²" },
    { q: "What does the gradient of a velocity-time graph show?", a: "Acceleration." },
    { q: "What does the area under a velocity-time graph show?", a: "Distance travelled." },
    { q: "When do you use v² = u² + 2as?", a: "When you know speeds, acceleration and distance but not time." },
    { q: "What does a horizontal line on a velocity-time graph mean?", a: "Constant velocity (zero acceleration)." },
    { q: "Why are light gates better than a stopwatch?", a: "They remove human reaction time, so timings are more accurate." },
    { q: "What is the acceleration of an object falling freely near Earth?", a: "About 10 m/s² (9.8 m/s²)." }
  ],
  quiz: [
    { q: "A car goes from 5 m/s to 25 m/s in 4 s. What is its acceleration?", options: ["5 m/s²", "7.5 m/s²", "20 m/s²", "80 m/s²"], answer: 0, explain: "(25 − 5) ÷ 4 = 5 m/s²." },
    { q: "On a velocity-time graph, how do you find distance?", options: ["Area under the line", "Gradient", "Read the y-axis", "Multiply the axes"], answer: 0, explain: "Area = distance." },
    { type: "tf", q: "A horizontal line on a distance-time graph means constant speed.", answer: false, explain: "It means stationary. On a velocity-time graph it means constant speed." },
    { q: "Which quantity is a vector?", options: ["Velocity", "Speed", "Distance", "Time"], answer: 0, explain: "Velocity has a direction." },
    { q: "A stone dropped from rest falls 20 m (g = 10 m/s²). How fast is it going at the bottom?", options: ["20 m/s", "400 m/s", "200 m/s", "10 m/s"], answer: 0, explain: "v² = 2 × 10 × 20 = 400, v = 20 m/s." },
    { type: "match", q: "Match each graph feature to what it shows.", pairs: [["gradient of distance-time", "speed"], ["gradient of velocity-time", "acceleration"], ["area under velocity-time", "distance"]], explain: "Learn these three." },
    { q: "A downward-sloping straight line on a velocity-time graph shows…", options: ["constant deceleration", "constant speed", "going backwards", "stationary"], answer: 0, explain: "Velocity falling at a steady rate." }
  ],
  exam: [
    { q: "A train accelerates uniformly from rest to 30 m/s in 60 s. (a) Calculate its acceleration. (b) Calculate the distance it travels in this time.", marks: 5,
      points: ["a = (v − u) ÷ t", "a = 30 ÷ 60 = 0.5 m/s²", "distance = area under v-t graph", "½ × 60 × 30", "= 900 m"],
      model: "(a) a = (v − u) ÷ t = (30 − 0) ÷ 60 = 0.5 m/s². (b) Distance = area under the velocity-time graph = ½ × 60 × 30 = 900 m." },
    { q: "Describe how you could use light gates to find the acceleration of a trolley down a ramp.", marks: 4,
      points: ["Two light gates on the ramp, connected to a data logger; card of known length on the trolley", "Speed at each gate = card length ÷ time the card blocks the beam", "Measure the time to travel between the gates", "a = (v − u) ÷ t; repeat for a mean"],
      model: "Fix a card of known length to the trolley and set up two light gates on the ramp. The speed at each gate = card length ÷ time the beam is blocked. The data logger also records the time between the gates. Acceleration = (v − u) ÷ t. Repeat and average." },
    { q: "A car travelling at 20 m/s brakes with a deceleration of 5 m/s². Calculate the braking distance.", marks: 3,
      points: ["v² = u² + 2as with v = 0", "0 = 400 − 10s", "s = 40 m"], model: "v² = u² + 2as: 0 = 20² + 2 × (−5) × s, so 10s = 400 and s = 40 m." }
  ],
  words: [
    { w: "velocity", syl: "ve-loc-i-ty", say: "vuh, loss, ih, tee", def: "Speed in a given direction." },
    { w: "acceleration", syl: "ac-cel-er-a-tion", say: "ak, sel, er, ay, shun", def: "Rate of change of velocity." },
    { w: "deceleration", syl: "de-cel-er-a-tion", say: "dee, sel, er, ay, shun", def: "Slowing down." },
    { w: "uniform", syl: "u-ni-form", say: "you, nih, form", def: "Steady, unchanging." },
    { w: "gradient", syl: "gra-di-ent", say: "gray, dee, ent", def: "Steepness of a graph line." }
  ]
});

/* ---------------------------------------------------------------- 1(c) forces */
secs.push({
  id: "ig-forces", code: "1(c)", group: G1, icon: "🪂", title: "Forces and their effects",
  notes: [
    { h: "Forces",
      list: ["Forces can change an object's **speed, shape or direction**.", "Types include **gravitational**, **electrostatic**, **magnetic**, **friction**, air resistance (**drag**), tension, upthrust and the **normal reaction**.",
             "**Friction** always opposes motion."] },
    { h: "Vectors and scalars",
      table: { head: ["Scalars (size only)", "Vectors (size and direction)"], rows: [["distance, speed", "displacement, velocity"], ["mass, energy, time", "force, weight, acceleration, momentum"]] },
      p: ["The **resultant force** of forces along a line: add those in one direction, subtract those in the other."] },
    { h: "Force, mass and acceleration",
      eq: "force = mass × acceleration    F = m × a",
      list: ["F is the **resultant (unbalanced)** force, in N.", "Resultant force zero → constant velocity (or at rest). This is Newton's first law."] },
    { h: "Weight",
      eq: "weight = mass × gravitational field strength    W = m × g",
      p: ["g on Earth = **10 N/kg**. Mass (kg) is the same everywhere; weight (N) depends on g."] },
    { h: "Stopping distances",
      diagram: "stopping",
      list: ["**Stopping distance = thinking distance + braking distance.**",
             "**Thinking distance** increases with **speed** and **reaction time** (tiredness, alcohol, drugs, distractions like phones).",
             "**Braking distance** increases with **speed**, **mass** of the vehicle, poor **road conditions** (wet, icy) and worn **tyres or brakes**."] },
    { h: "Falling objects and terminal velocity",
      diagram: "terminal",
      list: ["At first, weight > air resistance → resultant force down → it accelerates.", "As speed rises, air resistance increases until it **equals the weight**. Resultant force = 0, so it falls at a constant **terminal velocity**.",
             "Opening a parachute increases the surface area, so air resistance jumps. It slows down until the forces balance again at a lower terminal velocity."] }
  ],
  practice: [
    { title: "F = m × a", gen: tri({ eq: "force = mass × acceleration", base: "A",
        ctx: ["A car accelerates along a road.", "A trolley is pulled across a bench.", "A lorry speeds up on a motorway.", "A sprinter pushes off the blocks."],
        A: { name: "resultant force", s: "F", u: "N" }, B: { name: "mass", s: "m", u: "kg", v: [0.5, 2, 5, 60, 75, 800, 1200, 1500, 2000] }, C: { name: "acceleration", s: "a", u: "m/s²", v: [0.2, 0.5, 1.5, 2, 2.5, 3, 4, 6] } }) },
    { title: "W = m × g", gen: tri({ eq: "weight = mass × gravitational field strength", base: "A",
        ctx: ["A probe lands on another planet.", "A box is weighed on Earth.", "An astronaut stands on the Moon."],
        A: { name: "weight", s: "W", u: "N" }, B: { name: "mass", s: "m", u: "kg", v: [2, 5, 12, 50, 65, 80, 150, 400] }, C: { name: "gravitational field strength", s: "g", u: "N/kg", v: [1.6, 3.7, 10, 25] } }) },
    { title: "Resultant force then acceleration", gen: () => {
        const m = pick([500, 800, 1000, 1200, 1500]), a = pick([0.5, 1, 1.5, 2, 2.5]), drag = pick([200, 400, 500, 600, 800]), F = m * a + drag;
        return Q(`A ${m} kg car has a driving force of ${n(F)} N. Air resistance and friction total ${drag} N. Calculate its acceleration.`, a, "m/s²",
          [`Resultant force = ${n(F)} − ${drag} = ${n(m * a)} N`, "a = F ÷ m", `a = ${n(m * a)} ÷ ${m} = ${n(a)} m/s²`]);
      } },
    { title: "Stopping distance", gen: () => {
        const v = pick([10, 15, 20, 25, 30]), rt = pick([0.5, 0.6, 0.7, 0.8, 1, 1.2]), br = pick([10, 14, 20, 24, 30, 40, 55]), th = v * rt;
        return Q(`A driver travelling at ${v} m/s has a reaction time of ${n(rt)} s. The braking distance is ${br} m. Calculate the total stopping distance.`, th + br, "m",
          [`Thinking distance = speed × reaction time = ${v} × ${n(rt)} = ${n(th)} m`, `Stopping distance = ${n(th)} + ${br}`, `= ${n(th + br)} m`]);
      } }
  ],
  cards: [
    { q: "What three things can a force change?", a: "Speed, shape or direction." },
    { q: "What is the difference between a scalar and a vector?", a: "A scalar has size only; a vector has size and direction." },
    { q: "Give three vector quantities.", a: "Force, velocity, acceleration (also weight, momentum, displacement)." },
    { q: "State the equation linking force, mass and acceleration.", a: "force = mass × acceleration (F = m × a)" },
    { q: "State the equation linking weight, mass and g.", a: "weight = mass × gravitational field strength (W = m × g)" },
    { q: "What is stopping distance made of?", a: "Thinking distance + braking distance." },
    { q: "Name three factors that increase braking distance.", a: "Higher speed, greater mass, wet or icy roads, worn tyres or brakes." },
    { q: "Name three factors that increase thinking distance.", a: "Higher speed, tiredness, alcohol or drugs, distractions." },
    { q: "What is terminal velocity?", a: "The constant top speed reached when air resistance equals weight." },
    { q: "Why does a skydiver slow down when the parachute opens?", a: "Air resistance increases and becomes bigger than the weight, so there's a resultant force upwards." }
  ],
  quiz: [
    { q: "A 1000 kg car accelerates at 2 m/s². What is the resultant force?", options: ["2000 N", "500 N", "1002 N", "20 000 N"], answer: 0, explain: "F = m × a." },
    { q: "Which is a scalar?", options: ["Speed", "Velocity", "Force", "Acceleration"], answer: 0, explain: "Speed has no direction." },
    { q: "What happens to thinking distance if the driver is tired?", options: ["It increases", "It decreases", "No change", "Braking distance increases instead"], answer: 0, explain: "Reaction time increases." },
    { type: "tf", q: "Wet roads increase thinking distance.", answer: false, explain: "They increase braking distance." },
    { q: "At terminal velocity, the resultant force is…", options: ["zero", "equal to the weight", "upwards", "downwards"], answer: 0, explain: "Drag = weight." },
    { q: "A 60 N force and a 20 N force act in opposite directions on a 10 kg box. What is its acceleration?", options: ["4 m/s²", "8 m/s²", "6 m/s²", "2 m/s²"], answer: 0, explain: "Resultant 40 N; a = 40 ÷ 10." },
    { type: "match", q: "Match each stage of a skydive.", pairs: [["just jumped", "weight > drag"], ["terminal velocity", "weight = drag"], ["parachute just opened", "drag > weight"]], explain: "Compare the two forces." }
  ],
  exam: [
    { q: "Describe and explain the motion of a skydiver from jumping out of the plane until reaching terminal velocity.", marks: 4,
      points: ["At first only weight acts (drag is small) so she accelerates", "As speed increases, air resistance increases", "Resultant force decreases so acceleration decreases", "Eventually air resistance = weight; resultant force zero; constant (terminal) velocity"],
      model: "When she jumps, her weight is much larger than air resistance, so there is a large resultant force down and she accelerates. As her speed increases, air resistance increases, so the resultant force and her acceleration get smaller. Eventually air resistance equals her weight, the resultant force is zero and she falls at a constant terminal velocity." },
    { q: "Explain why the stopping distance of a car is longer at night when the driver is tired and the road is icy.", marks: 4,
      points: ["Tiredness increases reaction time", "so thinking distance increases", "Ice reduces friction between the tyres and the road", "so braking distance increases"],
      model: "Tiredness increases the driver's reaction time, so the car travels further before the brakes are applied: a longer thinking distance. Ice reduces the friction between the tyres and the road, so the braking distance is longer too." },
    { q: "A 70 kg cyclist and bike accelerate at 1.5 m/s². Calculate the resultant force.", marks: 2, points: ["F = m × a", "70 × 1.5 = 105 N"], model: "F = m × a = 70 × 1.5 = 105 N." }
  ],
  words: [
    { w: "resultant", syl: "re-sul-tant", say: "ri, zul, tunt", def: "The overall force." },
    { w: "terminal", syl: "ter-mi-nal", say: "ter, mih, nul", def: "Final; terminal velocity is the top speed of a falling object." },
    { w: "scalar", syl: "sca-lar", say: "skay, lar", def: "A quantity with size but no direction." },
    { w: "vector", syl: "vec-tor", say: "vek, ter", def: "A quantity with size and direction." },
    { w: "electrostatic", syl: "e-lec-tro-stat-ic", say: "ih, lek, tro, stat, ick", def: "To do with static electric charge." }
  ]
});

/* ---------------------------------------------------------------- 1(c) springs */
secs.push({
  id: "ig-springs", code: "1(c)", group: G1, icon: "🌀", title: "Stretching springs, wires and rubber",
  notes: [
    { h: "Practical: force and extension", badge: "Practical",
      list: ["Hang the spring (or wire, or rubber band) from a clamp beside a vertical **metre rule**. Record the original length.",
             "Add masses one at a time (100 g weighs 1 N). Record the new length each time.",
             "**Extension = new length − original length.** Plot **force (y) against extension (x)**.",
             "Read the ruler at eye level; use a pointer on the spring; wear eye protection in case it snaps."] },
    { h: "Hooke's law",
      diagram: "hooke",
      list: ["For a spring, the first part of the graph is a **straight line through the origin**: extension is **proportional** to force. This is **Hooke's law**.",
             "Beyond the **limit of proportionality** the line curves.", "**Metal wires** behave like springs at first, then stretch a lot more easily.",
             "**Rubber bands** don't obey Hooke's law – their graph is curved from the start."] },
    { h: "Elastic behaviour",
      p: ["A material is **elastic** if it **returns to its original shape** when the forces are removed. If it is stretched beyond its **elastic limit**, it is permanently deformed (**plastic** deformation)."] }
  ],
  practice: [
    { title: "Proportional stretching", gen: () => {
        const k = pick([20, 25, 40, 50, 80]), f1 = pick([2, 4, 5, 6]), f2 = pick([3, 8, 10, 12].filter(x => x !== f1)), e1 = f1 / k * 100, e2 = f2 / k * 100;
        return Q(`A spring obeys Hooke's law. A force of ${f1} N stretches it by ${n(sf(e1, 4))} cm. How far will a force of ${f2} N stretch it?`, e2, "cm",
          ["Extension is proportional to force", `Extension per newton = ${n(sf(e1, 4))} ÷ ${f1} = ${n(sf(e1 / f1, 4))} cm/N`, `${f2} × ${n(sf(e1 / f1, 4))} = ${n(sf(e2, 4))} cm`]);
      } },
    { title: "Finding extension", gen: () => {
        const L = pick([5, 8, 10, 12, 15]), e = pick([1.5, 2, 2.4, 3, 4.5, 6]);
        return Q(`A spring is ${L} cm long. With a weight hung on it, it is ${n(L + e)} cm long. What is the extension?`, e, "cm",
          ["Extension = new length − original length", `= ${n(L + e)} − ${L}`, `= ${n(e)} cm`]);
      } }
  ],
  cards: [
    { q: "How do you calculate extension?", a: "New length − original length." },
    { q: "State Hooke's law.", a: "The extension of a spring is proportional to the force applied (up to the limit of proportionality)." },
    { q: "What does the graph look like for an object obeying Hooke's law?", a: "A straight line through the origin." },
    { q: "What is the limit of proportionality?", a: "The point after which extension is no longer proportional to force." },
    { q: "What does elastic mean?", a: "Returns to its original shape when the force is removed." },
    { q: "Does a rubber band obey Hooke's law?", a: "No – its force-extension graph is curved." },
    { q: "What is the weight of a 100 g mass?", a: "1 N (0.1 kg × 10 N/kg)." },
    { q: "Give two safety precautions in the spring experiment.", a: "Wear eye protection; don't stand with feet under the masses (use a tray/sand)." }
  ],
  quiz: [
    { q: "A spring is 10 cm long. With a load it is 14 cm long. What is the extension?", options: ["4 cm", "14 cm", "24 cm", "1.4 cm"], answer: 0, explain: "14 − 10 = 4 cm." },
    { type: "tf", q: "A spring that has passed its elastic limit returns to its original length.", answer: false, explain: "It is permanently stretched." },
    { q: "A spring stretches 3 cm with 6 N. How far with 10 N (obeying Hooke's law)?", options: ["5 cm", "6 cm", "3 cm", "10 cm"], answer: 0, explain: "0.5 cm per N × 10 = 5 cm." },
    { q: "Which part of the graph shows Hooke's law?", options: ["The straight line through the origin", "The curved part", "The flat part", "The end point"], answer: 0, explain: "Proportional = straight through origin." },
    { q: "Why use a pointer on the spring?", options: ["To read the ruler more accurately", "To make it stretch less", "For safety", "To measure the mass"], answer: 0, explain: "It reduces reading errors." }
  ],
  exam: [
    { q: "Describe an experiment to investigate how the extension of a spring varies with force.", marks: 5,
      points: ["Clamp spring next to a vertical metre rule; measure original length", "Add masses/weights one at a time (e.g. 100 g = 1 N)", "Measure new length each time; extension = new length − original", "Read at eye level / use a pointer", "Plot force against extension; eye protection"],
      model: "Clamp a spring next to a vertical metre rule and record its original length using a pointer. Hang 100 g masses one at a time (each 1 N) and record the new length. Calculate extension = new length − original length. Read the ruler at eye level. Plot a graph of force against extension. Wear eye protection." },
    { q: "Describe the force-extension graph for a spring stretched beyond its limit of proportionality.", marks: 2,
      points: ["Straight line through the origin at first (Hooke's law)", "Then it curves (extension increases more for each newton)"], model: "It starts as a straight line through the origin, showing Hooke's law, then after the limit of proportionality the line curves as the spring stretches more easily." }
  ],
  words: [
    { w: "extension", syl: "ex-ten-sion", say: "ex, ten, shun", def: "Increase in length." },
    { w: "proportional", syl: "pro-por-tion-al", say: "pruh, por, shun, ul", def: "Doubling one doubles the other." },
    { w: "elastic", syl: "e-las-tic", say: "ih, lass, tick", def: "Returns to its original shape." },
    { w: "deformation", syl: "de-for-ma-tion", say: "dee, for, may, shun", def: "A change of shape." },
    { w: "Hooke's law", syl: "Hooke's law", say: "hooks, law", def: "Extension is proportional to force." }
  ]
});

/* ---------------------------------------------------------------- 1(c) momentum (P) */
secs.push({
  id: "ig-momentum", code: "1(c)", group: G1, icon: "🎱", title: "Momentum and Newton's third law", paper2: true,
  notes: [
    { h: "Momentum",
      eq: "momentum = mass × velocity    p = m × v",
      list: ["Unit: **kg m/s**. Momentum is a **vector**: direction matters. Give one direction + and the other −."] },
    { h: "Conservation of momentum",
      list: ["In a collision or explosion, **total momentum before = total momentum after** (as long as no external forces act).",
             "Two objects that stick together: m₁u₁ + m₂u₂ = (m₁ + m₂)v.",
             "An explosion starting from rest: total momentum is zero before, so afterwards the two parts have **equal and opposite** momentum (e.g. a gun recoils)."] },
    { h: "Force and change in momentum",
      eq: "force = change in momentum ÷ time taken    F = (mv − mu) ÷ t",
      list: ["The **longer** the time for the momentum to change, the **smaller** the force.",
             "Safety features use this: **crumple zones, seat belts, air bags**, bike helmets and crash mats all **increase the time** of the collision, which **reduces the force** on the person."] },
    { h: "Newton's third law",
      p: ["When two objects interact, they exert **equal and opposite forces** on each other. The forces are the **same type** and act on **different objects**. E.g. you push the wall; the wall pushes you back equally."],
      tip: "Weight and the reaction from the floor are NOT a third-law pair – they act on the same object." }
  ],
  practice: [
    { title: "p = m × v", gen: tri({ eq: "momentum = mass × velocity", base: "A",
        ctx: ["A ball is kicked across a field.", "A car drives along a road.", "A trolley rolls along a track."],
        A: { name: "momentum", s: "p", u: "kg m/s" }, B: { name: "mass", s: "m", u: "kg", v: [0.2, 0.45, 2, 5, 60, 900, 1200] }, C: { name: "velocity", s: "v", u: "m/s", v: [2, 3, 4, 5, 8, 12, 15, 20] } }) },
    { title: "Collisions (stick together)", gen: () => {
        const m1 = pick([1, 2, 3, 4, 1000, 1500]), m2 = pick([1, 2, 3, 4, 500, 1000].filter(x => (x > 100) === (m1 > 100))), u = pick([2, 3, 4, 6, 10, 12]);
        const v = m1 * u / (m1 + m2);
        return Q(`A ${m1} kg trolley moving at ${u} m/s hits a stationary ${m2} kg trolley. They stick together. Calculate their velocity just after the collision.`, v, "m/s",
          [`Momentum before = ${m1} × ${u} + ${m2} × 0 = ${m1 * u} kg m/s`, "Momentum after = momentum before", `v = ${m1 * u} ÷ (${m1} + ${m2}) = ${n(sf(v, 3))} m/s`]);
      } },
    { title: "Recoil", gen: () => {
        const mb = pick([0.01, 0.02, 0.05]), vb = pick([200, 300, 400, 500]), mg = pick([2, 4, 5]), v = mb * vb / mg;
        return Q(`A ${mg} kg gun fires a ${mb * 1000} g bullet at ${vb} m/s. Calculate the recoil speed of the gun.`, v, "m/s",
          ["Momentum before = 0, so the gun and bullet have equal and opposite momentum", `Bullet: ${n(mb)} kg × ${vb} = ${n(mb * vb)} kg m/s`, `Gun speed = ${n(mb * vb)} ÷ ${mg} = ${n(sf(v, 3))} m/s`]);
      } },
    { title: "Force = change in momentum ÷ time", gen: () => {
        const m = pick([0.06, 0.4, 0.45, 60, 70, 1000]), u = pick([5, 10, 15, 20]), t = m > 1 ? pick([0.1, 0.2, 0.5, 1.5]) : pick([0.01, 0.02, 0.05, 0.1]), F = m * u / t;
        return Q(`A ${n(m)} kg ${m > 1 ? (m > 100 ? "car" : "person in a car") : "ball"} moving at ${u} m/s is brought to rest in ${n(t)} s. Calculate the average force.`, F, "N",
          ["F = (mv − mu) ÷ t", `Change in momentum = ${n(m)} × ${u} = ${n(m * u)} kg m/s`, `F = ${n(m * u)} ÷ ${n(t)} = ${n(sf(F, 4))} N`]);
      } }
  ],
  cards: [
    { q: "State the equation for momentum.", a: "momentum = mass × velocity (p = m × v)" },
    { q: "What is the unit of momentum?", a: "kg m/s" },
    { q: "State the principle of conservation of momentum.", a: "Total momentum before a collision or explosion = total momentum after (if no external forces act)." },
    { q: "State the equation linking force and change in momentum.", a: "force = change in momentum ÷ time taken; F = (mv − mu) ÷ t" },
    { q: "How do crumple zones protect passengers?", a: "They increase the time taken for the car to stop, so the rate of change of momentum, and the force, is smaller." },
    { q: "State Newton's third law.", a: "When two objects interact, they exert equal and opposite forces on each other." },
    { q: "What is the total momentum before an explosion from rest?", a: "Zero." },
    { q: "Why does a gun recoil?", a: "The bullet gains forward momentum, so the gun gains equal momentum backwards (total stays zero)." }
  ],
  quiz: [
    { q: "What is the momentum of a 2 kg ball moving at 5 m/s?", options: ["10 kg m/s", "2.5 kg m/s", "25 kg m/s", "7 kg m/s"], answer: 0, explain: "2 × 5." },
    { q: "How do air bags reduce injury?", options: ["Increase the time to stop, reducing the force", "Reduce the momentum change", "Make the car stop faster", "Increase the force"], answer: 0, explain: "Same momentum change over a longer time." },
    { type: "tf", q: "Momentum is a vector.", answer: true, explain: "Direction matters." },
    { q: "A 1 kg trolley at 6 m/s hits a still 2 kg trolley and they stick. What is their speed?", options: ["2 m/s", "3 m/s", "6 m/s", "4 m/s"], answer: 0, explain: "6 ÷ 3 = 2 m/s." },
    { q: "Which is a Newton's third law pair?", options: ["Earth pulls you down; you pull Earth up", "Your weight and the floor's reaction on you", "Thrust and drag on a car", "Two forces on one object"], answer: 0, explain: "Same type, different objects." },
    { q: "A 1200 kg car stops from 20 m/s in 0.1 s in a crash. What is the force?", options: ["240 000 N", "2400 N", "24 000 N", "120 N"], answer: 0, explain: "24 000 ÷ 0.1." }
  ],
  exam: [
    { q: "Use ideas about momentum to explain how a seat belt reduces injuries in a crash.", marks: 3,
      points: ["The seat belt stretches, increasing the time taken for the person to stop", "The change in momentum is the same", "F = change in momentum ÷ time, so the force on the person is smaller"],
      model: "The seat belt stretches slightly, so the passenger takes longer to stop. Their change in momentum is the same, but since force = change in momentum ÷ time, a longer time means a smaller force, so injuries are less severe." },
    { q: "A 0.5 kg ball moving at 4 m/s hits a stationary 1.5 kg ball. The 0.5 kg ball stops. Calculate the velocity of the 1.5 kg ball.", marks: 3,
      points: ["Momentum before = 0.5 × 4 = 2 kg m/s", "Momentum after = 1.5 × v", "v = 2 ÷ 1.5 = 1.3 m/s"], model: "Momentum before = 0.5 × 4 = 2 kg m/s. This is conserved, so 1.5v = 2 and v = 1.33 m/s." },
    { q: "A swimmer pushes backwards on the water. Use Newton's third law to explain why she moves forward.", marks: 2,
      points: ["She exerts a force backwards on the water", "The water exerts an equal and opposite force forwards on her"], model: "Her hands push the water backwards; by Newton's third law the water pushes her forwards with an equal and opposite force." }
  ],
  words: [
    { w: "momentum", syl: "mo-men-tum", say: "moh, men, tum", def: "Mass × velocity." },
    { w: "conservation", syl: "con-ser-va-tion", say: "con, ser, vay, shun", def: "Staying the same in total." },
    { w: "collision", syl: "col-li-sion", say: "kuh, lizh, un", def: "When objects hit each other." },
    { w: "recoil", syl: "re-coil", say: "ree, koyl", def: "Moving backwards after firing." },
    { w: "interaction", syl: "in-ter-ac-tion", say: "in, ter, ak, shun", def: "Two objects acting on each other." }
  ]
});

/* ---------------------------------------------------------------- 1(c) moments (P) */
secs.push({
  id: "ig-moments", code: "1(c)", group: G1, icon: "⚖️", title: "Moments and centre of gravity", paper2: true,
  notes: [
    { h: "Moments",
      eq: "moment = force × perpendicular distance from the pivot",
      list: ["Unit: **Nm**. A moment is the turning effect of a force.", "The distance must be measured **at right angles** to the line of the force."] },
    { h: "Centre of gravity",
      p: ["The **weight** of an object acts through its **centre of gravity**. For a uniform ruler it is at the middle. You can find it for a flat shape by hanging it from different points and drawing plumb lines – they cross at the centre of gravity."] },
    { h: "The principle of moments",
      diagram: "seesaw",
      p: ["For an object in **equilibrium** (balanced): **sum of clockwise moments = sum of anticlockwise moments**. Also, the total upward force = total downward force."] },
    { h: "A beam on two supports",
      diagram: "beamSupports",
      list: ["A light beam is supported at both ends. A heavy object on the beam is held up by the two support forces, which **add up to the weight**.",
             "The support **nearer the object** pushes up with the **bigger force**. Move the object to the middle and the forces become equal.",
             "To find a support force, take moments about the **other** support."] }
  ],
  practice: [
    { title: "Moment of a force", gen: tri({ eq: "moment = force × perpendicular distance from the pivot", base: "A",
        ctx: ["A spanner is used to loosen a nut.", "A force pushes on a door.", "A crane lifts a load."],
        A: { name: "moment", s: "M", u: "Nm" }, B: { name: "force", s: "F", u: "N", v: [15, 20, 40, 60, 120, 250, 500, 2000] }, C: { name: "perpendicular distance from the pivot", s: "d", u: "m", v: [0.15, 0.2, 0.25, 0.3, 0.5, 0.8, 1.2, 4] } }) },
    { title: "Principle of moments", gen: () => {
        const f1 = pick([2, 3, 4, 5, 6]), d1 = pick([10, 20, 25, 30, 40]), d2 = pick([10, 15, 20, 30, 40, 50].filter(x => x !== d1)), f2 = f1 * d1 / d2;
        return Q(`A metre rule is balanced at its centre. A ${f1} N weight hangs ${d1} cm to the left of the pivot. What weight must hang ${d2} cm to the right to balance it?`, f2, "N",
          ["Clockwise moment = anticlockwise moment", `${f1} × ${d1} = W × ${d2}`, `W = ${f1 * d1} ÷ ${d2} = ${n(sf(f2, 3))} N`]);
      } },
    { title: "Beam on two supports", gen: () => {
        const L = pick([2, 4, 5, 6, 10]), W = pick([100, 200, 300, 400, 600, 1000]), x = pick([0.25, 0.4, 0.5, 0.6, 0.75]) * L, RB = W * x / L, RA = W - RB;
        const which = pick(["A", "B"]);
        return Q(`A light plank ${L} m long rests on supports A and B at each end. A ${W} N load sits ${n(x)} m from A. Calculate the upward force from support ${which}.`, which === "B" ? RB : RA, "N",
          ["Take moments about A: (force at B) × " + L + " = " + W + " × " + n(x), `Force at B = ${n(W * x)} ÷ ${L} = ${n(RB)} N`, `Force at A = ${W} − ${n(RB)} = ${n(RA)} N (forces up = forces down)`]);
      } }
  ],
  cards: [
    { q: "State the equation for a moment.", a: "moment = force × perpendicular distance from the pivot" },
    { q: "What is the unit of a moment?", a: "Newton metre (Nm)." },
    { q: "What is the centre of gravity?", a: "The point through which the weight of an object acts." },
    { q: "State the principle of moments.", a: "For a balanced object, sum of clockwise moments = sum of anticlockwise moments." },
    { q: "How can you find the centre of gravity of a flat card?", a: "Hang it from two or more points with a plumb line; mark the vertical lines; they cross at the centre of gravity." },
    { q: "A load sits nearer one end of a beam on two supports. Which support has the bigger force?", a: "The support nearer the load." },
    { q: "For a beam in equilibrium, how do the upward forces compare to the weights?", a: "Total upward force = total downward force." }
  ],
  quiz: [
    { q: "A 50 N force acts 0.4 m from a pivot. What is the moment?", options: ["20 Nm", "125 Nm", "200 Nm", "12.5 Nm"], answer: 0, explain: "50 × 0.4." },
    { q: "Where is the centre of gravity of a uniform metre rule?", options: ["At 50 cm", "At 0 cm", "At 100 cm", "Anywhere"], answer: 0, explain: "In the middle." },
    { type: "tf", q: "A longer spanner gives a bigger moment for the same force.", answer: true, explain: "Bigger distance." },
    { q: "A 6 N weight is 20 cm left of the pivot. Where must a 4 N weight go to balance?", options: ["30 cm right", "20 cm right", "24 cm right", "13 cm right"], answer: 0, explain: "6 × 20 = 4 × d, d = 30 cm." },
    { q: "A 600 N load is in the middle of a beam on two supports. What is each support force?", options: ["300 N", "600 N", "1200 N", "150 N"], answer: 0, explain: "Equal share." }
  ],
  exam: [
    { q: "A painter (700 N) stands 1 m from end A of a 4 m light plank supported at A and B. Calculate the force from each support.", marks: 4,
      points: ["Take moments about A: R_B × 4 = 700 × 1", "R_B = 175 N", "R_A + R_B = 700", "R_A = 525 N"],
      model: "Moments about A: R_B × 4 = 700 × 1, so R_B = 175 N. Upward forces = downward forces, so R_A = 700 − 175 = 525 N. The support nearer the painter pushes harder." },
    { q: "Describe how to find the centre of gravity of an irregular piece of card.", marks: 3,
      points: ["Hang the card from a pin so it can swing freely", "Hang a plumb line from the pin and draw along it", "Repeat from another point; centre of gravity is where the lines cross"],
      model: "Hang the card from a pin through a hole near its edge so it swings freely. Hang a plumb line from the same pin and mark the line on the card. Repeat from a different hole. The centre of gravity is where the lines cross." }
  ],
  words: [
    { w: "moment", syl: "mo-ment", say: "moh, ment", def: "The turning effect of a force." },
    { w: "equilibrium", syl: "e-qui-lib-ri-um", say: "ee, kwi, lib, ree, um", def: "Balanced: no resultant force or moment." },
    { w: "perpendicular", syl: "per-pen-dic-u-lar", say: "per, pen, dik, you, lar", def: "At right angles." },
    { w: "anticlockwise", syl: "an-ti-clock-wise", say: "an, tee, clock, wize", def: "Turning against the direction of clock hands." },
    { w: "pivot", syl: "piv-ot", say: "piv, ut", def: "The point something turns about." }
  ]
});

})(window.SUBJECT.parts[1].sections);
