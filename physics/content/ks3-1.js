/* Physics – Year 9 (KS3): motion, forces, pressure, moments, energy, heating. */
(function (secs) {
const { ri, pick, n, sf, Q, C, tri, plot } = window.PX;
const GM = "Motion and forces", GE = "Energy";

/* ---------------------------------------------------------------- speed */
secs.push({
  id: "k-speed", group: GM, icon: "🏃", title: "Speed and motion",
  notes: [
    { h: "Speed",
      p: ["**Speed** tells you how far something travels in a certain time."],
      eq: "speed = distance ÷ time",
      list: ["Speed is usually measured in **metres per second (m/s)**. Cars often use **kilometres per hour (km/h)** or **miles per hour (mph)**.",
             "Rearrange it: **distance = speed × time** and **time = distance ÷ speed**.",
             "Most journeys change speed, so we usually work out the **average speed**: total distance ÷ total time."],
      tip: "Formula triangle: put **d** on top, **s** and **t** underneath. Cover the one you want." },
    { h: "Units matter",
      list: ["If the distance is in metres and the time in seconds, the speed is in **m/s**.",
             "If the distance is in km and the time in hours, the speed is in **km/h**.",
             "Change minutes to seconds by **× 60**. Change km to m by **× 1000**."],
      tip: "Before you calculate, check the units match. Mixing minutes and seconds is the most common mistake." },
    { h: "Distance-time graphs",
      diagram: "dtShapes", caption: "The **steeper** the line, the **faster** the object.",
      list: ["A **horizontal** line means the object is **not moving** (stationary).",
             "A **straight sloping** line means a **steady speed**.",
             "The **gradient** (steepness) = distance ÷ time = **speed**.",
             "A **curve getting steeper** means it is **speeding up** (accelerating)."] },
    { h: "Relative motion",
      p: ["Speed depends on what you compare it with. Two cars driving the same way at 60 km/h and 50 km/h have a **relative speed** of 10 km/h. Coming towards each other, their relative speed is 110 km/h."] }
  ],
  practice: [
    { title: "Speed, distance, time", gen: tri({ eq: "speed = distance ÷ time", base: "B",
        ctx: ["A cyclist rides along a straight road.", "A runner takes part in a race.", "A toy car rolls across the floor.", "A swimmer swims a length of the pool."],
        A: { name: "distance", s: "d", u: "m" }, B: { name: "speed", s: "s", u: "m/s", v: [2, 3, 4, 5, 6, 8, 10, 12, 1.5, 2.5] }, C: { name: "time", s: "t", u: "s", v: [10, 12, 15, 20, 25, 30, 40, 50, 60] } }) },
    { title: "Speed in km/h", gen: () => {
        const v = pick([40, 48, 50, 60, 64, 70, 80, 90, 100]), t = pick([0.5, 1.5, 2, 2.5, 3, 4]), d = v * t;
        return Q(`A train travels ${n(d)} km in ${n(t)} hours. What is its average speed?`, v, "km/h",
          ["speed = distance ÷ time", `speed = ${n(d)} ÷ ${n(t)}`, `speed = ${n(v)} km/h`]);
      } },
    { title: "Minutes to seconds", gen: () => {
        const v = pick([2, 3, 4, 5, 6]), m = pick([2, 3, 4, 5, 10]), t = m * 60, d = v * t;
        return Q(`A walker covers ${n(d)} m in ${m} minutes. What is the speed in m/s?`, v, "m/s",
          [`Change minutes to seconds: ${m} × 60 = ${t} s`, "speed = distance ÷ time", `speed = ${n(d)} ÷ ${t} = ${v} m/s`]);
      } },
    { title: "Speed from a graph", gen: () => {
        const t = pick([10, 20, 40, 50]), v = pick([2, 3, 4, 5]), d = v * t, top = d * 1.25;
        const svg = plot({ aria: "Distance-time graph", xr: [0, t * 1.25], yr: [0, top], xt: [0, t / 2, t, t * 1.25].map(x => sf(x, 3)), yt: [0, d / 2, d].map(x => sf(x, 3)), grid: 1,
          xlab: "time (s)", ylab: "distance (m)", lines: [{ p: [[0, 0], [t, d]], c: "#2E86C1" }], guides: [[t, d]] });
        return Q("The graph shows a jogger moving at a steady speed. Work out the speed from the gradient.", v, "m/s",
          ["Speed = gradient = distance ÷ time", `Read a point: ${d} m at ${t} s`, `speed = ${d} ÷ ${t} = ${v} m/s`], { svg });
      } }
  ],
  cards: [
    { q: "What is the equation for speed?", a: "speed = distance ÷ time" },
    { q: "What is the usual unit of speed in science?", a: "Metres per second (m/s)." },
    { q: "How do you work out distance from speed and time?", a: "distance = speed × time" },
    { q: "What does a horizontal line on a distance-time graph mean?", a: "The object is not moving (stationary)." },
    { q: "What does the gradient of a distance-time graph show?", a: "The speed." },
    { q: "What does a steeper line on a distance-time graph mean?", a: "A faster speed." },
    { q: "What is average speed?", a: "Total distance travelled ÷ total time taken." },
    { q: "How do you change minutes into seconds?", a: "Multiply by 60." },
    { q: "What is relative motion?", a: "How fast one object moves compared with another." }
  ],
  quiz: [
    { q: "A car travels 100 m in 5 s. What is its speed?", options: ["20 m/s", "500 m/s", "0.05 m/s", "105 m/s"], answer: 0, explain: "100 ÷ 5 = 20 m/s." },
    { q: "Which line shows an object standing still on a distance-time graph?", options: ["A horizontal line", "A straight line going up", "A curve getting steeper", "A vertical line"], answer: 0, explain: "Distance doesn't change, so the line is flat." },
    { q: "A bird flies at 15 m/s for 20 s. How far does it go?", options: ["300 m", "35 m", "0.75 m", "1.3 m"], answer: 0, explain: "distance = speed × time = 15 × 20 = 300 m." },
    { type: "tf", q: "A steeper line on a distance-time graph means a slower speed.", answer: false, explain: "Steeper means faster." },
    { q: "How many seconds are in 3 minutes?", options: ["180", "300", "60", "120"], answer: 0, explain: "3 × 60 = 180 s." },
    { type: "match", q: "Match each distance-time line to its meaning.", pairs: [["flat line", "not moving"], ["straight sloping line", "steady speed"], ["curve getting steeper", "speeding up"]], explain: "The gradient is the speed." },
    { q: "Two trains pass each other going in opposite directions at 30 m/s and 20 m/s. What is their relative speed?", options: ["50 m/s", "10 m/s", "30 m/s", "600 m/s"], answer: 0, explain: "Opposite directions: add the speeds." }
  ],
  exam: [
    { q: "A student runs 400 m in 80 s. Calculate her average speed. Give the unit.", marks: 3,
      points: ["speed = distance ÷ time", "400 ÷ 80 = 5", "unit: m/s"], model: "speed = distance ÷ time = 400 ÷ 80 = 5 m/s." },
    { q: "Describe how you could measure the average speed of a toy car rolling down a ramp.", marks: 4,
      points: ["Measure the distance travelled with a metre rule / tape measure", "Time it with a stopwatch (or light gates)", "Divide distance by time", "Repeat and take an average"],
      model: "Mark a start and finish line and measure the distance between them with a metre rule. Release the car and time how long it takes to travel between the lines with a stopwatch. Calculate speed = distance ÷ time. Repeat a few times and work out a mean to reduce the effect of reaction-time errors." },
    { q: "Explain what a distance-time graph looks like for an object speeding up.", marks: 2,
      points: ["A curve", "that gets steeper (gradient increases)"], model: "The line curves upwards and gets steeper, because the gradient (the speed) is increasing." }
  ],
  words: [
    { w: "distance", syl: "dis-tance", say: "diss, tunss", def: "How far something travels." },
    { w: "average", syl: "av-er-age", say: "av, er, ij", def: "Total distance ÷ total time for speed." },
    { w: "gradient", syl: "gra-di-ent", say: "gray, dee, ent", def: "How steep a line is." },
    { w: "stationary", syl: "sta-tion-ar-y", say: "stay, shun, ree", def: "Not moving." },
    { w: "relative", syl: "rel-a-tive", say: "rel, uh, tiv", def: "Compared with something else." }
  ]
});

/* ---------------------------------------------------------------- forces */
secs.push({
  id: "k-forces", group: GM, icon: "💪", title: "Forces",
  notes: [
    { h: "What forces do",
      p: ["A **force** is a push or a pull. Forces are measured in **newtons (N)** with a **newtonmeter**."],
      list: ["Forces can change an object's **speed**, **direction** or **shape**.",
             "**Contact forces** need objects to touch: friction, air resistance, water resistance, tension, the reaction (normal) force.",
             "**Non-contact forces** act at a distance: **gravity**, **magnetic** and **electrostatic** forces."],
      diagram: "forcesCar", caption: "Force arrows: the **longer** the arrow, the **bigger** the force." },
    { h: "Balanced and unbalanced forces",
      list: ["Add forces in the same direction; subtract forces in opposite directions. The answer is the **resultant force**.",
             "**Balanced** (resultant = 0): the object stays still **or keeps moving at a steady speed** in a straight line.",
             "**Unbalanced**: the object **speeds up, slows down or changes direction**."],
      tip: "Balanced does NOT mean stopped. A car cruising at a steady 70 mph has balanced forces." },
    { h: "Mass and weight",
      p: ["**Mass** is the amount of matter in something, in **kilograms (kg)**. It is the same everywhere.",
          "**Weight** is the force of gravity on that mass, in **newtons (N)**. It changes on different planets."],
      eq: "weight = mass × gravitational field strength (W = m × g)",
      list: ["On Earth **g = 10 N/kg** (more exactly 9.8 N/kg).", "On the Moon g = 1.6 N/kg, so you weigh about one-sixth as much."] },
    { h: "Friction, drag and stretching",
      list: ["**Friction** and **drag** (air or water resistance) act against motion and cause heating. Streamlining reduces drag.",
             "When you stretch a spring, the **extension** is proportional to the force: double the force, double the extension. This is **Hooke's law**.",
             "Too big a force passes the **elastic limit**: the spring stays stretched and won't go back to its shape."],
      eq: "force = spring constant × extension (F = k × e)" }
  ],
  practice: [
    { title: "Weight", gen: tri({ eq: "weight = mass × gravitational field strength", base: "A", find: ["A", "B"],
        ctx: ["On Earth, g = 10 N/kg.", "On Earth, g = 10 N/kg. A suitcase is weighed."], A: { name: "weight", s: "W", u: "N" },
        B: { name: "mass", s: "m", u: "kg", v: [2, 5, 8, 12, 25, 40, 55, 60, 0.5, 1.2] }, C: { name: "gravitational field strength", s: "g", u: "N/kg", v: [10] } }) },
    { title: "Weight on other worlds", gen: () => {
        const [w, g] = pick([["the Moon", 1.6], ["Mars", 3.7], ["Jupiter", 25]]), m = pick([10, 20, 50, 60, 70, 80]);
        return Q(`An astronaut with a mass of ${m} kg stands on ${w}, where g = ${g} N/kg. What is her weight?`, m * g, "N",
          ["weight = mass × g", `W = ${m} × ${g}`, `W = ${n(m * g)} N`]);
      } },
    { title: "Resultant force", gen: () => {
        const a = ri(20, 90) * 10, b = ri(2, 15) * 10;
        return Q(`A boat's engine pushes forwards with ${a} N. Water resistance pushes backwards with ${b} N. What is the resultant force?`, a - b, "N",
          ["Opposite directions, so subtract", `${a} − ${b} = ${a - b} N forwards`]);
      } },
    { title: "Stretching a spring", gen: tri({ eq: "force = spring constant × extension", base: "A",
        A: { name: "force", s: "F", u: "N" }, B: { name: "spring constant", s: "k", u: "N/m", v: [20, 25, 40, 50, 80, 100, 200] }, C: { name: "extension", s: "e", u: "m", v: [0.02, 0.05, 0.1, 0.15, 0.2, 0.25] } }) }
  ],
  cards: [
    { q: "What is the unit of force?", a: "The newton (N)." },
    { q: "Name three contact forces.", a: "Friction, air resistance, tension, the reaction force, water resistance." },
    { q: "Name three non-contact forces.", a: "Gravity, magnetic force, electrostatic force." },
    { q: "What is a resultant force?", a: "The single force that has the same effect as all the forces acting on an object." },
    { q: "What happens to a moving object when the forces on it are balanced?", a: "It keeps moving at the same speed in the same direction." },
    { q: "What is the difference between mass and weight?", a: "Mass is the amount of matter (kg) and stays the same; weight is the force of gravity on it (N)." },
    { q: "What is g on Earth?", a: "About 10 N/kg." },
    { q: "What is Hooke's law?", a: "The extension of a spring is proportional to the force on it (up to the limit of proportionality)." },
    { q: "What is the elastic limit?", a: "The point beyond which a material won't return to its original shape." }
  ],
  quiz: [
    { q: "A box has 30 N pushing right and 10 N pushing left. What is the resultant force?", options: ["20 N right", "40 N right", "20 N left", "0 N"], answer: 0, explain: "30 − 10 = 20 N to the right." },
    { q: "What is the weight of a 5 kg bag on Earth (g = 10 N/kg)?", options: ["50 N", "5 N", "0.5 N", "15 N"], answer: 0, explain: "W = m × g = 5 × 10." },
    { type: "tf", q: "If the forces on a moving car are balanced, it stops.", answer: false, explain: "It keeps going at a steady speed." },
    { q: "Which is a non-contact force?", options: ["Magnetism", "Friction", "Air resistance", "Tension"], answer: 0, explain: "Magnets can attract without touching." },
    { q: "Your mass on the Moon compared with Earth is…", options: ["the same", "one-sixth", "six times bigger", "zero"], answer: 0, explain: "Mass doesn't change; weight does." },
    { type: "match", q: "Match each force to an example.", pairs: [["friction", "brakes slowing a bike"], ["air resistance", "a parachute"], ["tension", "a rope in tug of war"], ["upthrust", "a boat floating"]], explain: "Contact forces all need touching surfaces." },
    { q: "A spring stretches 2 cm with 4 N. How far with 8 N (within the limit)?", options: ["4 cm", "2 cm", "8 cm", "16 cm"], answer: 0, explain: "Double the force, double the extension." }
  ],
  exam: [
    { q: "A skydiver falls at a steady speed. Explain why, in terms of the forces acting.", marks: 3,
      points: ["Weight acts downwards", "Air resistance acts upwards", "The forces are equal/balanced so the resultant is zero, so speed doesn't change"],
      model: "Her weight pulls down and air resistance pushes up. These forces are equal, so they are balanced and the resultant force is zero. That means her speed stays the same." },
    { q: "An astronaut has a mass of 70 kg. Calculate his weight on Earth (g = 10 N/kg) and on the Moon (g = 1.6 N/kg).", marks: 3,
      points: ["W = m × g", "Earth: 70 × 10 = 700 N", "Moon: 70 × 1.6 = 112 N"], model: "W = m × g. Earth: 70 × 10 = 700 N. Moon: 70 × 1.6 = 112 N. His mass stays 70 kg." },
    { q: "Describe how to investigate how the extension of a spring depends on the force.", marks: 4,
      points: ["Hang the spring from a clamp next to a ruler; measure its original length", "Add masses one at a time (each 100 g ≈ 1 N)", "Measure the new length each time and work out extension = new length − original length", "Plot force against extension; read the ruler at eye level"],
      model: "Clamp the spring next to a vertical ruler and record its unstretched length. Add 100 g masses one at a time and record the new length each time. Extension = new length − original length. Plot a graph of force against extension. Read the ruler at eye level and stop if the spring stops going back to its original length." }
  ],
  words: [
    { w: "resultant", syl: "re-sul-tant", say: "ri, zul, tunt", def: "The overall force when all forces are added up." },
    { w: "friction", syl: "fric-tion", say: "frik, shun", def: "A force that opposes motion between surfaces." },
    { w: "gravitational", syl: "grav-i-ta-tion-al", say: "grav, ih, tay, shun, ul", def: "To do with gravity." },
    { w: "newton", syl: "new-ton", say: "new, tun", def: "The unit of force." },
    { w: "extension", syl: "ex-ten-sion", say: "ex, ten, shun", def: "How much longer a spring gets when stretched." }
  ]
});

/* ---------------------------------------------------------------- pressure and moments */
secs.push({
  id: "k-pressure", group: GM, icon: "⚖️", title: "Pressure and moments",
  notes: [
    { h: "Pressure on surfaces",
      p: ["**Pressure** is how spread out a force is."],
      eq: "pressure = force ÷ area",
      list: ["Units: **N/m²**, also called **pascals (Pa)**. If the area is in cm², the answer is in N/cm².",
             "**Small area → big pressure**: knives, drawing pins, stiletto heels.",
             "**Big area → small pressure**: snowshoes, tractor tyres, camel feet."] },
    { h: "Pressure in liquids and gases",
      list: ["Liquid pressure **increases with depth**, because there is more water above pushing down. Dams are thicker at the bottom.",
             "Liquid pressure acts **in all directions**.",
             "**Upthrust**: the water pushes up more on the bottom of an object than on the top. If upthrust equals weight, the object floats.",
             "**Atmospheric pressure** is caused by air particles hitting surfaces. It gets **less as you go higher**, because there is less air above you."] },
    { h: "Moments (turning forces)",
      eq: "moment = force × perpendicular distance from the pivot",
      list: ["Units: **newton metres (Nm)**.", "A longer spanner makes it easier to turn a nut: bigger distance, bigger moment."],
      diagram: "seesaw", caption: "Balanced: clockwise moment = anticlockwise moment." },
    { h: "The principle of moments",
      p: ["When something is balanced, **total clockwise moment = total anticlockwise moment**."],
      tip: "Always measure the distance from the **pivot** to the line of the force." }
  ],
  practice: [
    { title: "Pressure", gen: tri({ eq: "pressure = force ÷ area", base: "B",
        ctx: ["A box rests on the floor.", "A person stands on snow.", "A drawing pin is pushed into a board."],
        A: { name: "force", s: "F", u: "N" }, B: { name: "pressure", s: "p", u: "N/m²", v: [200, 500, 800, 1000, 1200, 2000, 2500, 4000, 5000] }, C: { name: "area", s: "A", u: "m²", v: [0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 2] } }) },
    { title: "Moments", gen: tri({ eq: "moment = force × distance from the pivot", base: "A",
        ctx: ["A spanner turns a nut.", "A door handle is pushed.", "A child sits on a see-saw."],
        A: { name: "moment", s: "M", u: "Nm" }, B: { name: "force", s: "F", u: "N", v: [20, 40, 50, 60, 80, 150, 200, 300, 450] }, C: { name: "distance from the pivot", s: "d", u: "m", v: [0.2, 0.25, 0.3, 0.5, 0.8, 1, 1.5, 2] } }) },
    { title: "Balancing a see-saw", gen: () => {
        const f1 = pick([200, 300, 400, 500, 600]), d1 = pick([1, 1.5, 2, 2.5]), f2 = pick([250, 300, 400, 500, 600, 750].filter(x => x !== f1)), d2 = sf(f1 * d1 / f2, 6);
        return Q(`On a balanced see-saw, a ${f1} N child sits ${d1} m from the pivot. How far from the pivot must a ${f2} N child sit on the other side?`, d2, "m",
          ["Clockwise moment = anticlockwise moment", `${f1} × ${d1} = ${f2} × d`, `d = ${n(f1 * d1)} ÷ ${f2} = ${n(sf(d2, 3))} m`]);
      } }
  ],
  cards: [
    { q: "What is the equation for pressure?", a: "pressure = force ÷ area" },
    { q: "What is the unit of pressure?", a: "N/m² or pascals (Pa)." },
    { q: "Why do snowshoes stop you sinking?", a: "They spread your weight over a bigger area, so the pressure is smaller." },
    { q: "How does liquid pressure change with depth?", a: "It increases – there is more liquid above pushing down." },
    { q: "Why does atmospheric pressure fall as you climb a mountain?", a: "There is less air above you." },
    { q: "What is upthrust?", a: "The upward force from a liquid or gas on an object in it." },
    { q: "What is the equation for a moment?", a: "moment = force × perpendicular distance from the pivot" },
    { q: "What is the principle of moments?", a: "When balanced, total clockwise moment = total anticlockwise moment." },
    { q: "Why is a long spanner easier to use?", a: "The bigger distance gives a bigger moment for the same force." }
  ],
  quiz: [
    { q: "A 600 N force acts on 2 m². What is the pressure?", options: ["300 N/m²", "1200 N/m²", "602 N/m²", "0.003 N/m²"], answer: 0, explain: "600 ÷ 2 = 300." },
    { q: "Why are knives sharpened?", options: ["Smaller area gives bigger pressure", "Bigger area gives bigger pressure", "To make them lighter", "To reduce friction"], answer: 0, explain: "Same force on a tiny area." },
    { type: "tf", q: "Water pressure is greatest at the bottom of a lake.", answer: true, explain: "Pressure increases with depth." },
    { q: "A 20 N force acts 0.5 m from a pivot. What is the moment?", options: ["10 Nm", "40 Nm", "20.5 Nm", "0.025 Nm"], answer: 0, explain: "20 × 0.5 = 10 Nm." },
    { q: "Which unit is used for moments?", options: ["Nm", "N/m²", "N", "J/s"], answer: 0, explain: "Force × distance: newton metres." },
    { q: "A 300 N child sits 2 m from the pivot. A 600 N adult balances them. How far from the pivot is the adult?", options: ["1 m", "2 m", "4 m", "0.5 m"], answer: 0, explain: "300 × 2 = 600 × d, so d = 1 m." }
  ],
  exam: [
    { q: "Explain why a dam is built thicker at the bottom than at the top.", marks: 2,
      points: ["Water pressure increases with depth", "so the force on the bottom of the dam is greatest"], model: "The pressure in water increases with depth, so the bottom of the dam must withstand the biggest force." },
    { q: "A 500 N girl stands on one foot of area 0.02 m². Calculate the pressure on the floor.", marks: 2,
      points: ["p = F ÷ A", "500 ÷ 0.02 = 25 000 N/m² (Pa)"], model: "pressure = force ÷ area = 500 ÷ 0.02 = 25 000 Pa." },
    { q: "A see-saw is balanced. Anna (400 N) sits 1.5 m from the pivot. Ben sits 1.2 m from the pivot on the other side. Calculate Ben's weight.", marks: 3,
      points: ["Anticlockwise moment = clockwise moment", "400 × 1.5 = 600 Nm", "W × 1.2 = 600, so W = 500 N"], model: "Principle of moments: 400 × 1.5 = 600 Nm. Ben: W × 1.2 = 600, so W = 600 ÷ 1.2 = 500 N." }
  ],
  words: [
    { w: "pressure", syl: "pres-sure", say: "presh, er", def: "Force divided by area." },
    { w: "pascal", syl: "pas-cal", say: "pass, kal", def: "The unit of pressure (1 N/m²)." },
    { w: "atmospheric", syl: "at-mos-pher-ic", say: "at, moss, ferr, ick", def: "To do with the air around the Earth." },
    { w: "perpendicular", syl: "per-pen-dic-u-lar", say: "per, pen, dik, you, lar", def: "At right angles." },
    { w: "anticlockwise", syl: "an-ti-clock-wise", say: "an, tee, clock, wize", def: "Turning the opposite way to clock hands." }
  ]
});

/* ---------------------------------------------------------------- energy */
secs.push({
  id: "k-energy", group: GE, icon: "🔋", title: "Energy stores, power and cost",
  notes: [
    { h: "Energy stores",
      p: ["Energy is measured in **joules (J)**. It is held in **stores**:"],
      table: { head: ["Store", "Example"], rows: [["**Kinetic**", "anything moving"], ["**Gravitational potential**", "anything raised up"], ["**Elastic**", "a stretched spring"], ["**Thermal**", "anything hot"], ["**Chemical**", "food, fuel, batteries"], ["**Nuclear**", "uranium in a power station"], ["**Magnetic** and **electrostatic**", "magnets; charged objects"]] } },
    { h: "Energy transfers",
      list: ["Energy moves between stores by **heating**, by **forces doing work** (mechanically), by **electric current** and by **radiation** (light, sound).",
             "**Conservation of energy**: energy can't be made or destroyed, only transferred. The total stays the same.",
             "Energy that goes where we don't want it is **wasted** – usually heating the surroundings."],
      diagram: "sankey", caption: "A **Sankey diagram**: the width of each arrow shows the amount of energy." },
    { h: "Efficiency",
      eq: "efficiency = useful energy out ÷ total energy in (× 100 for %)",
      p: ["No device is 100% efficient. LED bulbs are much more efficient than filament bulbs because they waste less energy heating."] },
    { h: "Power and paying for energy",
      eq: "power = energy ÷ time",
      list: ["Power is measured in **watts (W)**: 1 W = 1 joule per second. 1 kilowatt (kW) = 1000 W.",
             "Electricity bills use **kilowatt-hours (kWh)**: energy (kWh) = power (kW) × time (hours).",
             "**cost = energy (kWh) × price per kWh**."],
      tip: "For bills, use kW and **hours**. For physics joules, use W and **seconds**." }
  ],
  practice: [
    { title: "Power, energy, time", gen: tri({ eq: "power = energy ÷ time", base: "B",
        ctx: ["A kettle boils some water.", "A lamp is switched on.", "A motor lifts a load."],
        A: { name: "energy transferred", s: "E", u: "J" }, B: { name: "power", s: "P", u: "W", v: [5, 10, 40, 60, 100, 500, 1200, 2000, 2500] }, C: { name: "time", s: "t", u: "s", v: [10, 20, 30, 60, 90, 120, 300] } }) },
    { title: "Efficiency", gen: () => {
        const tot = pick([100, 200, 400, 500, 800, 1000, 2000]), pc = pick([10, 20, 25, 30, 40, 60, 75, 80, 90]), use = tot * pc / 100;
        const dev = pick(["A light bulb", "An electric motor", "A TV", "A hair dryer"]);
        return Q(`${dev} is supplied with ${n(tot)} J. ${n(use)} J is transferred usefully. What is its efficiency as a percentage?`, pc, "%",
          ["efficiency = useful energy out ÷ total energy in × 100", `= ${n(use)} ÷ ${n(tot)} × 100`, `= ${pc}%`]);
      } },
    { title: "Cost of electricity", gen: () => {
        const kw = pick([0.1, 0.5, 1, 1.5, 2, 3]), h = pick([2, 3, 4, 5, 6, 10]), p = pick([20, 25, 28, 30, 32]), e = sf(kw * h, 6), c = sf(e * p, 6);
        return Q(`A ${n(kw)} kW heater is used for ${h} hours. Electricity costs ${p}p per kWh. How much does it cost?`, c, "p",
          [`energy = power × time = ${n(kw)} × ${h} = ${n(e)} kWh`, `cost = ${n(e)} × ${p}`, `cost = ${n(c)}p`]);
      } }
  ],
  cards: [
    { q: "What is the unit of energy?", a: "The joule (J)." },
    { q: "Name five energy stores.", a: "Kinetic, gravitational potential, elastic, thermal, chemical (also nuclear, magnetic, electrostatic)." },
    { q: "Name four ways energy is transferred.", a: "Heating, mechanically (forces doing work), electrically, by radiation (light and sound)." },
    { q: "What is the law of conservation of energy?", a: "Energy can't be created or destroyed, only transferred between stores." },
    { q: "What is the equation for efficiency?", a: "useful energy out ÷ total energy in (× 100 for a percentage)" },
    { q: "What does a Sankey diagram show?", a: "Energy transfers; the width of each arrow shows the amount of energy." },
    { q: "What is power?", a: "Energy transferred per second. Measured in watts." },
    { q: "How many watts in a kilowatt?", a: "1000." },
    { q: "How do you work out the cost of electricity?", a: "energy (kWh) = power (kW) × time (h); cost = kWh × price per kWh." }
  ],
  quiz: [
    { q: "What energy store does a stretched catapult have?", options: ["Elastic", "Kinetic", "Chemical", "Nuclear"], answer: 0, explain: "Stretched or squashed things store elastic energy." },
    { q: "A device is given 200 J and wastes 50 J. What is its efficiency?", options: ["75%", "25%", "50%", "150%"], answer: 0, explain: "Useful = 150 J; 150 ÷ 200 = 0.75." },
    { type: "tf", q: "Energy can be destroyed when a car brakes.", answer: false, explain: "It is transferred to thermal energy, not destroyed." },
    { q: "A 2 kW kettle runs for 0.5 hours. How much energy does it use?", options: ["1 kWh", "4 kWh", "2.5 kWh", "1000 kWh"], answer: 0, explain: "2 × 0.5 = 1 kWh." },
    { q: "Which bulb is most efficient?", options: ["LED", "Filament", "Halogen", "They are the same"], answer: 0, explain: "LEDs waste far less energy heating." },
    { type: "match", q: "Match each object to its main energy store.", pairs: [["a moving car", "kinetic"], ["a battery", "chemical"], ["a book on a high shelf", "gravitational potential"], ["a hot cup of tea", "thermal"]], explain: "Think about what the energy is doing." }
  ],
  exam: [
    { q: "Describe the energy transfers when a ball is dropped and bounces lower each time.", marks: 3,
      points: ["Gravitational potential store → kinetic store as it falls", "Some energy is transferred to thermal (and sound) on impact – wasted", "So less energy goes back to the gravitational store and it bounces lower"],
      model: "As the ball falls, energy moves from its gravitational potential store to its kinetic store. When it hits the ground, some energy is transferred to the thermal store of the ball and ground and some as sound. Less energy returns to the gravitational store, so the ball doesn't reach the same height." },
    { q: "A 1.5 kW heater runs for 4 hours. Electricity costs 30p per kWh. Calculate the cost.", marks: 3,
      points: ["energy = 1.5 × 4 = 6 kWh", "cost = 6 × 30", "= 180p (£1.80)"], model: "Energy = power × time = 1.5 kW × 4 h = 6 kWh. Cost = 6 × 30p = 180p = £1.80." }
  ],
  words: [
    { w: "kinetic", syl: "ki-net-ic", say: "kin, et, ick", def: "The energy store of a moving object." },
    { w: "potential", syl: "po-ten-tial", say: "puh, ten, shul", def: "Gravitational potential: energy stored by height." },
    { w: "efficiency", syl: "ef-fi-cien-cy", say: "ih, fish, un, see", def: "How much of the energy in is useful." },
    { w: "conservation", syl: "con-ser-va-tion", say: "con, ser, vay, shun", def: "Energy is never made or destroyed." },
    { w: "kilowatt", syl: "kil-o-watt", say: "kill, oh, wot", def: "1000 watts." }
  ]
});

/* ---------------------------------------------------------------- heating */
secs.push({
  id: "k-heating", group: GE, icon: "🔥", title: "Heating and cooling",
  notes: [
    { h: "Temperature and thermal energy",
      list: ["**Temperature** (°C) measures how hot something is: how fast its particles move on average.",
             "**Thermal energy** (J) depends on the temperature **and** how much stuff there is. A bath of warm water stores more thermal energy than a cup of boiling water.",
             "Energy always flows from **hotter to colder** until they reach the same temperature (thermal equilibrium)."] },
    { h: "Conduction",
      p: ["In a solid, hot particles vibrate more and pass energy to their neighbours. Metals are good **conductors** because they also have **free electrons** that carry energy quickly. Plastic, wood, air and wool are **insulators**."] },
    { h: "Convection",
      p: ["In liquids and gases, heated fluid **expands, becomes less dense and rises**. Cooler, denser fluid sinks to take its place. This makes a **convection current** – how a radiator heats a room."] },
    { h: "Radiation",
      list: ["All objects give out **infrared radiation**. It needs no particles, so it can travel through a vacuum – this is how the Sun heats the Earth.",
             "**Dark, matt** surfaces are the best **emitters and absorbers**. **Light, shiny** surfaces are poor emitters and good **reflectors**."] },
    { h: "Reducing energy transfer at home",
      list: ["Loft insulation and cavity wall insulation trap air (a poor conductor), cutting conduction and convection.", "Double glazing has a gap of air or a vacuum between the panes.", "Draught excluders stop warm air escaping.", "Shiny foil behind radiators reflects infrared back into the room."] }
  ],
  cards: [
    { q: "What does temperature measure?", a: "How hot something is – the average speed (energy) of its particles." },
    { q: "Which way does thermal energy flow?", a: "From hotter objects to colder ones." },
    { q: "Why are metals good conductors?", a: "They have free electrons that carry energy quickly through the metal." },
    { q: "Name three insulators.", a: "Plastic, wood, air, wool, polystyrene." },
    { q: "Why does hot air rise?", a: "It expands, so it becomes less dense than the cooler air around it." },
    { q: "Which way of transferring heat works through a vacuum?", a: "Radiation (infrared)." },
    { q: "Which surfaces are the best emitters of infrared?", a: "Dark, matt surfaces." },
    { q: "How does loft insulation work?", a: "It traps air, which is a poor conductor, and stops convection currents." }
  ],
  quiz: [
    { q: "How does the Sun's energy reach Earth?", options: ["Radiation", "Conduction", "Convection", "Evaporation"], answer: 0, explain: "Space is a vacuum; only radiation can cross it." },
    { q: "Which is the best conductor?", options: ["Copper", "Wood", "Air", "Plastic"], answer: 0, explain: "Metals conduct well." },
    { type: "tf", q: "Convection can happen in solids.", answer: false, explain: "The particles must be able to flow, so only liquids and gases." },
    { q: "Which kettle cools fastest?", options: ["Matt black", "Shiny silver", "Shiny white", "All the same"], answer: 0, explain: "Matt black is the best emitter." },
    { type: "match", q: "Match each method to how it works.", pairs: [["conduction", "vibrations passed between particles"], ["convection", "warm fluid rises, cool fluid sinks"], ["radiation", "infrared waves, no particles needed"]], explain: "Three different ways." },
    { q: "Why does double glazing reduce heat loss?", options: ["The gap between panes is a poor conductor", "Glass reflects heat", "It is thicker metal", "It absorbs more light"], answer: 0, explain: "Air or a vacuum between the panes reduces conduction." }
  ],
  exam: [
    { q: "Explain how a radiator heats a whole room.", marks: 3,
      points: ["Air next to the radiator is heated, expands and becomes less dense", "Warm air rises; cooler denser air sinks to replace it", "This sets up a convection current around the room"],
      model: "The radiator heats the air next to it. This air expands, becomes less dense and rises. Cooler, denser air sinks and moves in to take its place, and is then heated. This convection current circulates warm air around the room." },
    { q: "Explain why metals feel cold to touch even at room temperature.", marks: 2,
      points: ["Metals are good conductors", "They transfer energy away from your hand quickly"], model: "Metal is a good conductor, so it carries thermal energy away from your warm hand quickly, which makes it feel cold." }
  ],
  words: [
    { w: "conduction", syl: "con-duc-tion", say: "con, duck, shun", def: "Heat passed through a solid by particles vibrating." },
    { w: "convection", syl: "con-vec-tion", say: "con, vek, shun", def: "Heat carried by a flowing liquid or gas." },
    { w: "radiation", syl: "ra-di-a-tion", say: "ray, dee, ay, shun", def: "Energy carried by waves, e.g. infrared." },
    { w: "insulator", syl: "in-su-la-tor", say: "in, syoo, lay, ter", def: "A material that doesn't let heat (or current) through easily." },
    { w: "equilibrium", syl: "e-qui-lib-ri-um", say: "ee, kwi, lib, ree, um", def: "Balance: the same temperature, so no net flow." }
  ]
});

})(window.SUBJECT.parts[0].sections);
