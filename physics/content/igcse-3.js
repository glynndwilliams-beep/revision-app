/* Physics – Edexcel International GCSE (4PH1): Topic 4 Energy and Topic 5 Solids, liquids and gases. */
(function (secs) {
const { ri, pick, shuffle, n, sf, Q, C, tri } = window.PX;
const G4 = "4 Energy resources and energy transfers", G5 = "5 Solids, liquids and gases";

/* ---------------------------------------------------------------- 4(b) energy transfers */
secs.push({
  id: "ig-energy", code: "4(b)", group: G4, icon: "♨️", title: "Energy stores and transfers",
  notes: [
    { h: "Stores and transfers",
      list: ["**Energy stores**: chemical, kinetic, gravitational, elastic, thermal, magnetic, electrostatic, nuclear.",
             "**Energy transfers**: mechanically (a force doing work), electrically, by heating, and by radiation (light and sound).",
             "**Conservation of energy**: energy cannot be created or destroyed – only transferred between stores. Total energy in = total energy out."] },
    { h: "Efficiency and Sankey diagrams",
      eq: "efficiency = useful energy output ÷ total energy output × 100%",
      diagram: "sankey",
      list: ["Wasted energy usually ends up heating the surroundings.", "In a **Sankey diagram** the width of each arrow is proportional to the energy. Useful energy goes straight on; wasted energy bends away."] },
    { h: "Conduction, convection and radiation",
      list: ["**Conduction**: vibrating particles pass energy to neighbours. Metals are best because **free electrons** carry energy quickly. Non-metals and gases are poor conductors (insulators).",
             "**Convection**: in fluids, heated parts **expand, become less dense and rise**; cooler denser fluid sinks. This makes **convection currents** – sea breezes, radiators heating a room, the hot water in a kettle.",
             "**Radiation**: all objects emit **infrared**. Hotter objects emit more. It needs no medium.",
             "**Dark, matt** surfaces are the best emitters and absorbers; **light, shiny** surfaces are the worst emitters and absorbers (best reflectors)."] },
    { h: "Practical: thermal energy transfer", badge: "Practical",
      list: ["**Conduction**: rods of different metals with wax/pins at the end, heated at one end – time how long until the pin drops.",
             "**Convection**: a potassium manganate(VII) crystal in water heated at one corner – watch the purple current.",
             "**Radiation**: a Leslie cube (sides painted matt black, shiny silver, white…) filled with hot water – use an infrared thermometer at the same distance from each side. Or cans painted different colours, filled with hot water – compare cooling."] },
    { h: "Reducing unwanted transfers",
      list: ["**Insulation**: trapped air (loft wool, cavity foam, clothing) reduces conduction and convection.", "**Double glazing**: gap reduces conduction.", "**Shiny surfaces**: reduce radiation (foil blankets, vacuum flasks).",
             "A **vacuum flask** stops conduction and convection with a vacuum, and radiation with silvered walls; the stopper reduces convection and evaporation."] }
  ],
  practice: [
    { title: "Efficiency", gen: () => {
        const tot = pick([200, 250, 400, 500, 800, 1000, 1200, 2000, 5000]), pc = pick([5, 10, 15, 20, 25, 30, 35, 40, 60, 75, 80, 85, 90]), use = tot * pc / 100, k = ri(0, 2);
        const dev = pick(["An electric motor", "A filament lamp", "An LED lamp", "A loudspeaker", "A petrol engine", "A kettle"]);
        if (k === 0) return Q(`${dev} transfers ${n(tot)} J of energy. ${n(use)} J is useful. Calculate the efficiency.`, pc, "%",
          ["efficiency = useful energy output ÷ total energy output × 100%", `= ${n(use)} ÷ ${n(tot)} × 100`, `= ${pc}%`]);
        if (k === 1) return Q(`${dev} is ${pc}% efficient. It is supplied with ${n(tot)} J. How much useful energy does it output?`, use, "J",
          ["useful = efficiency × total", `= ${pc / 100} × ${n(tot)}`, `= ${n(use)} J`]);
        return Q(`${dev} is supplied with ${n(tot)} J and is ${pc}% efficient. How much energy is wasted?`, tot - use, "J",
          [`Useful = ${pc / 100} × ${n(tot)} = ${n(use)} J`, "Wasted = total − useful", `= ${n(tot)} − ${n(use)} = ${n(tot - use)} J`]);
      } },
    { title: "Conservation of energy", gen: () => {
        const tot = pick([100, 200, 500, 1000]), a = pick([10, 20, 30, 40]) * tot / 100, b = pick([5, 10, 15]) * tot / 100;
        return Q(`A motor is supplied with ${n(tot)} J. It transfers ${n(a)} J by heating and ${n(b)} J as sound. The rest lifts a load. How much energy goes to the load's gravitational store?`, tot - a - b, "J",
          ["Energy in = total energy out (conservation of energy)", `${n(tot)} − ${n(a)} − ${n(b)}`, `= ${n(tot - a - b)} J`]);
      } }
  ],
  cards: [
    { q: "List the eight energy stores.", a: "Chemical, kinetic, gravitational, elastic, thermal, magnetic, electrostatic, nuclear." },
    { q: "List four ways energy is transferred.", a: "Mechanically, electrically, by heating, by radiation (light and sound)." },
    { q: "State the principle of conservation of energy.", a: "Energy can't be created or destroyed, only transferred from one store to another." },
    { q: "State the equation for efficiency.", a: "efficiency = useful energy output ÷ total energy output × 100%" },
    { q: "What does the width of a Sankey arrow show?", a: "The amount of energy." },
    { q: "Why are metals good conductors?", a: "They have free (delocalised) electrons that carry energy quickly." },
    { q: "Explain how a convection current forms.", a: "Heated fluid expands, becomes less dense and rises; cooler, denser fluid sinks to replace it." },
    { q: "Which surfaces are the best emitters and absorbers of radiation?", a: "Dark, matt surfaces." },
    { q: "How does a vacuum flask reduce heat transfer?", a: "Vacuum stops conduction and convection; silvered walls reduce radiation; stopper stops convection and evaporation." },
    { q: "What is a Leslie cube used for?", a: "Comparing how much infrared different surfaces emit at the same temperature." }
  ],
  quiz: [
    { q: "A lamp uses 200 J and gives out 30 J of light. Efficiency?", options: ["15%", "30%", "85%", "170%"], answer: 0, explain: "30 ÷ 200 × 100." },
    { q: "Which transfers energy through a vacuum?", options: ["Radiation", "Conduction", "Convection", "All three"], answer: 0, explain: "No particles needed." },
    { type: "tf", q: "A shiny silver teapot keeps tea hot longer than a matt black one.", answer: true, explain: "It's a poor emitter of infrared." },
    { q: "Why does warm air rise?", options: ["It is less dense", "It is heavier", "Its particles get bigger", "Heat rises by itself"], answer: 0, explain: "Expanded air has lower density." },
    { q: "Which energy store does a battery have?", options: ["Chemical", "Kinetic", "Nuclear", "Elastic"], answer: 0, explain: "Chemical reactions release the energy." },
    { type: "match", q: "Match each feature of a vacuum flask to what it stops.", pairs: [["vacuum", "conduction and convection"], ["silvered walls", "radiation"], ["stopper", "evaporation and convection out of the top"]], explain: "All three methods are tackled." },
    { q: "Can a machine be more than 100% efficient?", options: ["No – energy can't be created", "Yes, if it's well oiled", "Yes, electric motors are", "Only in a vacuum"], answer: 0, explain: "Conservation of energy." }
  ],
  exam: [
    { q: "Describe how to use a Leslie cube to compare the infrared emitted by different surfaces.", marks: 4,
      points: ["Fill the cube with hot water (all sides at the same temperature)", "Use an infrared detector/thermometer at the same distance from each face", "Record the reading for each surface", "Matt black gives the highest reading; shiny silver the lowest"],
      model: "Fill a Leslie cube with very hot water so every face is at the same temperature. Hold an infrared detector the same distance from each face in turn and record the readings. The matt black face gives the highest reading and the shiny silver face the lowest." },
    { q: "Explain how a convection current heats water in a pan.", marks: 3,
      points: ["Water at the bottom is heated, expands and becomes less dense", "It rises; cooler, denser water sinks", "A convection current circulates the heat through the water"],
      model: "Water at the bottom of the pan is heated, expands and becomes less dense, so it rises. Cooler, denser water sinks to the bottom to be heated. This sets up a convection current that carries thermal energy round the pan." },
    { q: "A motor is 40% efficient and outputs 600 J of useful work. How much energy was supplied?", marks: 2,
      points: ["total = useful ÷ efficiency", "600 ÷ 0.4 = 1500 J"], model: "Total energy = useful ÷ efficiency = 600 ÷ 0.40 = 1500 J." }
  ],
  words: [
    { w: "conduction", syl: "con-duc-tion", say: "con, duck, shun", def: "Energy passed through a material by particles." },
    { w: "convection", syl: "con-vec-tion", say: "con, vek, shun", def: "Energy carried by a moving fluid." },
    { w: "efficiency", syl: "ef-fi-cien-cy", say: "ih, fish, un, see", def: "Fraction of energy that is useful." },
    { w: "Sankey", syl: "San-key", say: "sang, key", def: "A diagram showing energy transfers with arrows." },
    { w: "dissipated", syl: "dis-si-pat-ed", say: "diss, ih, pay, tid", def: "Spread out and wasted, usually as heat." }
  ]
});

/* ---------------------------------------------------------------- 4(c) work and power */
secs.push({
  id: "ig-work", code: "4(c)", group: G4, icon: "🏋️", title: "Work, energy and power",
  notes: [
    { h: "Work done",
      eq: "work done = force × distance moved    W = F × d",
      list: ["Distance must be moved **in the direction of the force**.", "**Work done = energy transferred.** Both are in joules (J). 1 J = 1 Nm."] },
    { h: "Gravitational potential energy",
      eq: "GPE = mass × g × height    GPE = m × g × h",
      p: ["This is the **change** in GPE when something is lifted or lowered through a height h. g = 10 N/kg."] },
    { h: "Kinetic energy",
      eq: "kinetic energy = ½ × mass × speed²    KE = ½ × m × v²",
      tip: "Square the speed **first**, then multiply. Doubling the speed makes the KE **four times** bigger." },
    { h: "Linking GPE, KE and work",
      list: ["A falling object (no air resistance): **GPE lost = KE gained**, so mgh = ½mv² and v = √(2gh).",
             "When brakes stop a car, **work done by friction = KE lost**: F × d = ½mv². The energy goes to the thermal store of the brakes."] },
    { h: "Power",
      eq: "power = work done ÷ time taken    P = W ÷ t",
      list: ["Power is the **rate of transfer of energy** (or rate of doing work). Unit: **watt (W)**; 1 W = 1 J/s.", "1 kW = 1000 W; 1 MW = 1 000 000 W."] }
  ],
  practice: [
    { title: "W = F × d", gen: tri({ eq: "work done = force × distance moved", base: "A",
        ctx: ["A box is pushed across a floor.", "A crane lifts a crate.", "A horse pulls a cart."],
        A: { name: "work done", s: "W", u: "J" }, B: { name: "force", s: "F", u: "N", v: [20, 40, 50, 80, 150, 250, 400, 1200] }, C: { name: "distance moved", s: "d", u: "m", v: [0.5, 1.5, 2, 3, 4, 5, 8, 12, 20] } }) },
    { title: "GPE = m × g × h", gen: () => {
        const m = pick([0.5, 2, 5, 10, 50, 60, 70, 800]), h = pick([1.5, 2, 3, 5, 8, 10, 12, 20, 40]), E = m * 10 * h, k = ri(0, 2);
        if (k === 0) return Q(`A ${n(m)} kg object is lifted ${n(h)} m. g = 10 N/kg. Calculate the gain in gravitational potential energy.`, E, "J",
          ["GPE = m × g × h", `= ${n(m)} × 10 × ${n(h)}`, `= ${n(E)} J`]);
        if (k === 1) return Q(`A climber gains ${n(E)} J of GPE climbing ${n(h)} m. g = 10 N/kg. What is her mass?`, m, "kg",
          ["GPE = m × g × h, so m = GPE ÷ (g × h)", `m = ${n(E)} ÷ (10 × ${n(h)})`, `m = ${n(m)} kg`]);
        return Q(`A ${n(m)} kg object gains ${n(E)} J of GPE. g = 10 N/kg. How high was it lifted?`, h, "m",
          ["h = GPE ÷ (m × g)", `h = ${n(E)} ÷ (${n(m)} × 10)`, `h = ${n(h)} m`]);
      } },
    { title: "KE = ½ × m × v²", gen: () => {
        const m = pick([0.1, 0.5, 2, 4, 60, 80, 1000, 1200]), v = pick([2, 3, 4, 5, 6, 10, 12, 15, 20, 30]), E = 0.5 * m * v * v, k = ri(0, 2);
        if (k < 2) return Q(`A ${n(m)} kg object moves at ${v} m/s. Calculate its kinetic energy.`, E, "J",
          ["KE = ½ × m × v²", `= 0.5 × ${n(m)} × ${v}²  (${v}² = ${v * v})`, `= ${n(E)} J`]);
        return Q(`A ${n(m)} kg object has ${n(E)} J of kinetic energy. Calculate its speed.`, v, "m/s",
          ["KE = ½mv², so v² = 2 × KE ÷ m", `v² = 2 × ${n(E)} ÷ ${n(m)} = ${v * v}`, `v = √${v * v} = ${v} m/s`]);
      } },
    { title: "Falling: GPE → KE", gen: () => {
        const h = pick([1.25, 5, 7.2, 11.25, 20, 45, 80]), v = Math.sqrt(20 * h), m = pick([0.2, 0.5, 2, 5]);
        return Q(`A ${n(m)} kg ball is dropped from ${n(h)} m. Ignore air resistance; g = 10 N/kg. Use energy to find its speed just before it lands.`, v, "m/s",
          [`GPE lost = ${n(m)} × 10 × ${n(h)} = ${n(m * 10 * h)} J = KE gained`, `½ × ${n(m)} × v² = ${n(m * 10 * h)}, so v² = ${n(20 * h)}`, `v = ${n(sf(v, 3))} m/s`]);
      } },
    { title: "Power", gen: tri({ eq: "power = work done ÷ time taken", base: "B",
        ctx: ["A motor lifts a lift.", "A student runs up the stairs.", "A kettle heats water.", "A crane raises a load."],
        A: { name: "work done", s: "W", u: "J" }, B: { name: "power", s: "P", u: "W", v: [50, 100, 250, 400, 600, 750, 1500, 2000, 3000] }, C: { name: "time taken", s: "t", u: "s", v: [2, 4, 5, 8, 10, 20, 30, 60, 120] } }) }
  ],
  cards: [
    { q: "State the equation for work done.", a: "work done = force × distance moved (in the direction of the force)" },
    { q: "How are work done and energy transferred linked?", a: "They are equal." },
    { q: "State the equation for gravitational potential energy.", a: "GPE = mass × g × height" },
    { q: "State the equation for kinetic energy.", a: "KE = ½ × mass × speed²" },
    { q: "What happens to KE if speed doubles?", a: "It becomes four times bigger." },
    { q: "Describe the energy change for a falling object (no air resistance).", a: "GPE lost = KE gained." },
    { q: "What is power?", a: "The rate of transfer of energy, or rate of doing work." },
    { q: "State the equation for power.", a: "power = work done ÷ time taken (P = W ÷ t)" },
    { q: "What is 1 watt?", a: "1 joule per second." }
  ],
  quiz: [
    { q: "A 50 N force moves a box 4 m. Work done?", options: ["200 J", "12.5 J", "54 J", "0.08 J"], answer: 0, explain: "W = F × d." },
    { q: "A 2 kg mass is lifted 3 m (g = 10 N/kg). GPE gained?", options: ["60 J", "6 J", "15 J", "600 J"], answer: 0, explain: "2 × 10 × 3." },
    { q: "A 4 kg ball moves at 5 m/s. KE?", options: ["50 J", "10 J", "100 J", "20 J"], answer: 0, explain: "0.5 × 4 × 25." },
    { type: "tf", q: "Doubling speed doubles kinetic energy.", answer: false, explain: "It quadruples (v²)." },
    { q: "A motor does 3000 J of work in 10 s. Its power?", options: ["300 W", "30 000 W", "3010 W", "0.0033 W"], answer: 0, explain: "P = W ÷ t." },
    { q: "A ball is dropped from 5 m (g = 10 N/kg). Its landing speed?", options: ["10 m/s", "50 m/s", "100 m/s", "5 m/s"], answer: 0, explain: "v = √(2gh) = √100." }
  ],
  exam: [
    { q: "A 1200 kg car travels at 15 m/s. The brakes stop it in 45 m. (a) Calculate its kinetic energy. (b) Calculate the average braking force.", marks: 5,
      points: ["KE = ½mv²", "= 0.5 × 1200 × 225 = 135 000 J", "Work done by brakes = KE lost", "F = W ÷ d = 135 000 ÷ 45", "= 3000 N"],
      model: "(a) KE = ½ × 1200 × 15² = 135 000 J. (b) The brakes do work equal to the KE lost: F × 45 = 135 000, so F = 3000 N." },
    { q: "A 55 kg student runs up stairs 4 m high in 5 s. Calculate her useful power (g = 10 N/kg).", marks: 3,
      points: ["GPE = 55 × 10 × 4 = 2200 J", "P = W ÷ t", "= 2200 ÷ 5 = 440 W"], model: "Work done = GPE gained = 55 × 10 × 4 = 2200 J. Power = 2200 ÷ 5 = 440 W." }
  ],
  words: [
    { w: "gravitational", syl: "grav-i-ta-tion-al", say: "grav, ih, tay, shun, ul", def: "To do with gravity." },
    { w: "kinetic", syl: "ki-net-ic", say: "kin, et, ick", def: "To do with movement." },
    { w: "potential", syl: "po-ten-tial", say: "puh, ten, shul", def: "Stored energy due to position." },
    { w: "joule", syl: "joule", say: "jool", def: "The unit of energy and work." },
    { w: "watt", syl: "watt", say: "wot", def: "The unit of power: 1 J/s." }
  ]
});

/* ---------------------------------------------------------------- 4(d) resources (P) */
secs.push({
  id: "ig-resources", code: "4(d)", group: G4, icon: "🌬️", title: "Energy resources and electricity generation", paper2: true,
  notes: [
    { h: "Power stations",
      p: ["Most power stations heat water to make **steam**, which turns a **turbine**, which turns a **generator**. Chemical or nuclear store → thermal store of steam → kinetic store of turbine → electrically to the grid."] },
    { h: "How each resource works",
      table: { head: ["Resource", "Energy transfers"], rows: [
        ["**Fossil fuels** (coal, oil, gas)", "chemical store → thermal (burning heats water → steam) → kinetic (turbine) → electrical (generator)"],
        ["**Nuclear**", "nuclear store → thermal (fission heats water → steam) → kinetic → electrical"],
        ["**Wind**", "kinetic store of the wind → kinetic store of the turbine blades → electrical"],
        ["**Water** (hydroelectric, tidal, waves)", "gravitational store of stored water (or kinetic store of moving water) → kinetic store of turbine → electrical"],
        ["**Geothermal**", "thermal store of hot rocks underground heats water → steam → turbine → electrical"],
        ["**Solar heating**", "radiation from the Sun → thermal store of water in panels (heats homes; no electricity)"],
        ["**Solar cells**", "radiation from the Sun → electrical directly (no turbine)"]] } },
    { h: "Advantages and disadvantages",
      table: { head: ["Resource", "Advantages", "Disadvantages"], rows: [
        ["Fossil fuels", "reliable; output easily controlled; cheap to set up", "non-renewable; CO₂ (global warming); SO₂ (acid rain)"],
        ["Nuclear", "no CO₂; huge output from little fuel; reliable", "radioactive waste stored for thousands of years; risk of accidents; expensive to build and decommission"],
        ["Wind", "renewable; no fuel cost; no CO₂", "unreliable (needs wind); noisy; spoils views; many needed"],
        ["Hydroelectric", "renewable; reliable; fast start-up", "floods valleys; destroys habitats; few suitable sites"],
        ["Tidal / waves", "renewable; tides are predictable", "affects estuary habitats and shipping; expensive"],
        ["Geothermal", "renewable; reliable", "only in volcanic areas"],
        ["Solar", "renewable; no fuel cost; good for remote places", "no output at night; less in cloud; small output per panel"]] },
      tip: "**Renewable** resources won't run out. **Non-renewable**: fossil fuels and nuclear fuel." }
  ],
  practice: [
    { title: "Which resource?", gen: () => {
        const R = [["uses the gravitational store of water held behind a dam", "Hydroelectric"], ["turns light directly into electricity with no moving parts", "Solar cells"], ["uses hot rocks underground to make steam", "Geothermal"],
          ["produces radioactive waste that must be stored for thousands of years", "Nuclear"], ["releases carbon dioxide and sulfur dioxide when burned", "Fossil fuels"], ["only works when the wind blows", "Wind"], ["heats water in panels on a roof, without making electricity", "Solar heating"]];
        const k = ri(0, R.length - 1);
        return C(`Which energy resource **${R[k][0]}**?`, [R[k][1]].concat(shuffle(R.filter((x, j) => j !== k).map(x => x[1])).slice(0, 3)), [`${R[k][1]} ${R[k][0]}`]);
      } },
    { title: "Renewable or not?", gen: () => {
        const R = [["coal", 0], ["natural gas", 0], ["oil", 0], ["uranium (nuclear)", 0], ["wind", 1], ["solar", 1], ["tidal", 1], ["hydroelectric", 1], ["geothermal", 1], ["waves", 1]], [t, r] = pick(R);
        return C(`Is **${t}** a renewable or non-renewable energy resource?`, [r ? "Renewable" : "Non-renewable", r ? "Non-renewable" : "Renewable"], [r ? `${t} will not run out` : `${t} is a fuel that will run out`]);
      } }
  ],
  cards: [
    { q: "Describe the energy transfers in a coal power station.", a: "Chemical store of coal → thermal store of steam → kinetic store of turbine → electrical (generator)." },
    { q: "How does a wind turbine generate electricity?", a: "Kinetic store of the wind turns the blades; the turbine turns a generator." },
    { q: "How do solar cells differ from solar heating panels?", a: "Solar cells turn light into electricity directly; solar heating panels heat water." },
    { q: "What is geothermal energy?", a: "Thermal energy from hot rocks underground, used to make steam." },
    { q: "Give two disadvantages of fossil fuels.", a: "Non-renewable; release CO₂ (global warming) and SO₂ (acid rain)." },
    { q: "Give an advantage and disadvantage of nuclear power.", a: "Adv: no CO₂, reliable, lots of energy. Disadv: radioactive waste, risk of accidents, costly to decommission." },
    { q: "Give a disadvantage of hydroelectric power.", a: "Flooding valleys destroys habitats and homes." },
    { q: "What does renewable mean?", a: "It won't run out – it is replaced naturally." }
  ],
  quiz: [
    { q: "Which resource is non-renewable?", options: ["Natural gas", "Wind", "Tidal", "Solar"], answer: 0, explain: "Fossil fuels will run out." },
    { q: "Which produces no electricity at night?", options: ["Solar cells", "Nuclear", "Geothermal", "Hydroelectric"], answer: 0, explain: "No sunlight." },
    { type: "tf", q: "Nuclear power stations release lots of carbon dioxide.", answer: false, explain: "Fission doesn't burn anything." },
    { q: "In a hydroelectric station, energy starts in which store?", options: ["Gravitational", "Chemical", "Nuclear", "Elastic"], answer: 0, explain: "Water held high behind a dam." },
    { q: "Which part of a power station actually produces the electricity?", options: ["Generator", "Boiler", "Turbine", "Cooling tower"], answer: 0, explain: "The turbine turns the generator." },
    { type: "match", q: "Match the resource to a problem.", pairs: [["coal", "acid rain"], ["nuclear", "radioactive waste"], ["wind", "unreliable output"], ["hydroelectric", "flooded valleys"]], explain: "Every resource has drawbacks." }
  ],
  exam: [
    { q: "Describe the energy transfers in a nuclear power station.", marks: 4,
      points: ["Energy in the nuclear store of uranium is released by fission", "Heats water to make steam (thermal store)", "Steam turns turbine (kinetic store)", "Turbine turns generator: transferred electrically"],
      model: "Fission of uranium releases energy from its nuclear store, heating water into high-pressure steam. The steam turns a turbine, giving it kinetic energy. The turbine drives a generator, which transfers the energy electrically to the grid." },
    { q: "Evaluate the use of wind turbines compared with gas-fired power stations.", marks: 6,
      points: ["Wind is renewable; gas is non-renewable", "Wind produces no CO₂ when running; gas releases CO₂ → global warming", "Wind has no fuel costs", "Wind is unreliable – no output when calm; gas can be turned on quickly to meet demand", "Wind farms take up large areas, are noisy and may spoil views", "Judgement: e.g. use wind with a reliable back-up"],
      model: "Wind turbines are renewable, have no fuel costs and produce no carbon dioxide, so they don't add to global warming. Gas will run out and burning it releases CO₂. However, wind is unreliable – no electricity when it's calm – while gas stations are reliable and can start quickly when demand rises. Wind farms also need large areas and some people find them noisy and ugly. Overall wind is better for the environment, but we still need reliable back-up supplies." }
  ],
  words: [
    { w: "renewable", syl: "re-new-a-ble", say: "ri, new, uh, bul", def: "Won't run out." },
    { w: "geothermal", syl: "ge-o-ther-mal", say: "jee, oh, ther, mul", def: "Heat from inside the Earth." },
    { w: "hydroelectric", syl: "hy-dro-e-lec-tric", say: "hy, dro, ih, lek, trick", def: "Electricity from falling water." },
    { w: "turbine", syl: "tur-bine", say: "ter, bine", def: "A wheel turned by steam, wind or water." },
    { w: "generator", syl: "gen-er-a-tor", say: "jen, er, ay, ter", def: "Turns kinetic energy into electrical." }
  ]
});

/* ---------------------------------------------------------------- 5(b) density and pressure */
secs.push({
  id: "ig-density", code: "5(b)", group: G5, icon: "🧱", title: "Density and pressure",
  notes: [
    { h: "Density",
      eq: "density = mass ÷ volume    ρ = m ÷ V",
      list: ["Units: **kg/m³** (or g/cm³). Water: 1000 kg/m³ = 1 g/cm³. To convert g/cm³ to kg/m³, **× 1000**."] },
    { h: "Practical: measuring density", badge: "Practical",
      list: ["**Regular solid**: measure mass on a balance; measure length, width and height with a ruler or vernier callipers; V = l × w × h.",
             "**Irregular solid**: mass on a balance; volume by **displacement** – lower it into a measuring cylinder (or a eureka can) and measure the water displaced.",
             "**Liquid**: mass of an empty measuring cylinder, then with liquid added; read the volume at the bottom of the meniscus."] },
    { h: "Pressure",
      eq: "pressure = force ÷ area    p = F ÷ A",
      list: ["Unit: **pascal (Pa)**; 1 Pa = 1 N/m².", "Pressure in a gas or liquid at rest acts **equally in all directions**."] },
    { h: "Pressure in fluids",
      eq: "pressure difference = height × density × g    p = h × ρ × g",
      list: ["Pressure increases with **depth** and with the **density** of the liquid.", "Use ρ in kg/m³ and h in m to get Pa.",
             "Total pressure under water = atmospheric pressure (about 100 000 Pa) + h × ρ × g."] }
  ],
  practice: [
    { title: "Density", gen: tri({ eq: "density = mass ÷ volume", base: "B",
        ctx: ["A metal block is measured.", "An object's volume is found by displacement.", "A sample of liquid is measured.", "A block of wood is measured."],
        A: { name: "mass", s: "m", u: "kg" }, B: { name: "density", s: "ρ", u: "kg/m³", v: [600, 800, 920, 1000, 1200, 2700, 7800, 8900, 11300] }, C: { name: "volume", s: "V", u: "m³", v: [0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.25, 0.5, 2] } }) },
    { title: "Density in g/cm³", gen: () => {
        const l = pick([2, 3, 4, 5]), w = pick([2, 3, 4, 5]), h = pick([1, 2, 5, 10]), d = pick([0.8, 2.5, 2.7, 7.9, 8.9, 11.3]), V = l * w * h, m = sf(d * V, 6);
        return Q(`A block measures ${l} cm × ${w} cm × ${h} cm and has a mass of ${n(m)} g. Calculate its density in g/cm³.`, d, "g/cm³",
          [`Volume = ${l} × ${w} × ${h} = ${V} cm³`, "ρ = m ÷ V", `ρ = ${n(m)} ÷ ${V} = ${n(d)} g/cm³`]);
      } },
    { title: "Pressure = F ÷ A", gen: tri({ eq: "pressure = force ÷ area", base: "B",
        ctx: ["A crate rests on the ground.", "An elephant stands on one foot.", "A piston pushes on a gas."],
        A: { name: "force", s: "F", u: "N" }, B: { name: "pressure", s: "p", u: "Pa", v: [500, 1000, 2000, 5000, 8000, 20000, 50000, 100000] }, C: { name: "area", s: "A", u: "m²", v: [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1.5, 2] } }) },
    { title: "Pressure difference p = hρg", gen: () => {
        const [liq, rho] = pick([["water", 1000], ["sea water", 1030], ["oil", 800], ["mercury", 13600]]), h = pick([0.5, 1.5, 2, 5, 10, 20, 40]), p = h * rho * 10, k = ri(0, 2);
        if (k < 2) return Q(`Calculate the pressure difference ${n(h)} m below the surface of ${liq} (density ${n(rho)} kg/m³, g = 10 N/kg).`, p, "Pa",
          ["p = h × ρ × g", `= ${n(h)} × ${n(rho)} × 10`, `= ${n(p)} Pa`]);
        return Q(`The pressure difference in ${liq} (density ${n(rho)} kg/m³) is ${n(p)} Pa. g = 10 N/kg. How deep is this?`, h, "m",
          ["h = p ÷ (ρ × g)", `h = ${n(p)} ÷ (${n(rho)} × 10)`, `h = ${n(h)} m`]);
      } }
  ],
  cards: [
    { q: "State the equation for density.", a: "density = mass ÷ volume (ρ = m ÷ V)" },
    { q: "What is the density of water?", a: "1000 kg/m³ (1 g/cm³)." },
    { q: "How do you find the volume of an irregular object?", a: "Displacement: lower it into water and measure the volume of water displaced." },
    { q: "State the equation for pressure.", a: "pressure = force ÷ area (p = F ÷ A)" },
    { q: "What is a pascal?", a: "1 N/m²." },
    { q: "How does pressure act in a fluid at rest?", a: "Equally in all directions." },
    { q: "State the equation for pressure difference in a fluid.", a: "pressure difference = height × density × g (p = h × ρ × g)" },
    { q: "Why does pressure increase with depth?", a: "There is a greater weight of liquid above pushing down." }
  ],
  quiz: [
    { q: "A 2 kg block has a volume of 0.001 m³. Its density?", options: ["2000 kg/m³", "0.0005 kg/m³", "2 kg/m³", "200 kg/m³"], answer: 0, explain: "2 ÷ 0.001." },
    { q: "A 500 N force on 0.25 m². Pressure?", options: ["2000 Pa", "125 Pa", "500 Pa", "0.0005 Pa"], answer: 0, explain: "500 ÷ 0.25." },
    { q: "Pressure 10 m under water (ρ = 1000 kg/m³, g = 10 N/kg)?", options: ["100 000 Pa", "10 000 Pa", "1000 Pa", "100 Pa"], answer: 0, explain: "10 × 1000 × 10." },
    { type: "tf", q: "Water pressure pushes only downwards.", answer: false, explain: "It acts equally in all directions." },
    { q: "Where should you read the volume in a measuring cylinder?", options: ["At the bottom of the meniscus, at eye level", "At the top of the meniscus", "From above", "Anywhere"], answer: 0, explain: "Avoids parallax error." },
    { q: "Convert 2.7 g/cm³ to kg/m³.", options: ["2700 kg/m³", "0.0027 kg/m³", "27 kg/m³", "270 kg/m³"], answer: 0, explain: "× 1000." }
  ],
  exam: [
    { q: "Describe how to find the density of a small irregular stone.", marks: 4,
      points: ["Measure mass with a balance", "Fill a eureka can to the spout; lower in the stone; collect displaced water in a measuring cylinder (or measure rise in a cylinder)", "Volume of water displaced = volume of stone", "density = mass ÷ volume"],
      model: "Measure the stone's mass on a balance. Fill a eureka can up to the spout, lower the stone in and collect the water that overflows in a measuring cylinder; this volume equals the stone's volume. Density = mass ÷ volume." },
    { q: "A diver is 25 m below the surface of the sea (ρ = 1030 kg/m³, g = 10 N/kg). Calculate the pressure due to the water.", marks: 2,
      points: ["p = h × ρ × g", "25 × 1030 × 10 = 257 500 Pa"], model: "p = hρg = 25 × 1030 × 10 = 257 500 Pa." }
  ],
  words: [
    { w: "density", syl: "den-si-ty", say: "den, sih, tee", def: "Mass per unit volume." },
    { w: "displacement", syl: "dis-place-ment", say: "diss, place, ment", def: "Water pushed aside by an object." },
    { w: "meniscus", syl: "me-nis-cus", say: "muh, niss, kus", def: "The curved surface of a liquid in a tube." },
    { w: "pascal", syl: "pas-cal", say: "pass, kal", def: "Unit of pressure: 1 N/m²." },
    { w: "vernier", syl: "ver-ni-er", say: "ver, nee, er", def: "Callipers that measure small lengths precisely." }
  ]
});

/* ---------------------------------------------------------------- 5(c) change of state (P) */
secs.push({
  id: "ig-state", code: "5(c)", group: G5, icon: "🧊", title: "Change of state and specific heat capacity", paper2: true,
  notes: [
    { h: "Particles in solids, liquids and gases",
      diagram: "particles",
      list: ["**Solid**: particles close together in a regular pattern; vibrate about fixed positions.", "**Liquid**: close together but random; move past each other.", "**Gas**: far apart, random, moving quickly in all directions."] },
    { h: "Heating a system",
      list: ["Heating raises the energy stored in a system. It **either raises the temperature or changes the state** – not both at once.",
             "**Melting**: particles gain energy, break free of fixed positions. **Boiling**: particles gain enough energy to escape the liquid everywhere. **Evaporation**: the fastest particles escape from the surface (at any temperature) – this cools the liquid left behind."] },
    { h: "Practical: temperature-time graph", badge: "Practical",
      diagram: "heatingCurve",
      list: ["Heat ice (or cool stearic acid/salol) and record the temperature every 30 s.", "The **flat sections** show **constant temperature during a change of state**: energy breaks bonds instead of speeding up particles."] },
    { h: "Specific heat capacity",
      p: ["**Specific heat capacity (c)** is the energy needed to raise the temperature of **1 kg** of a substance by **1 °C**. Unit: **J/kg °C**. Water has a very high value: 4200 J/kg °C."],
      eq: "change in thermal energy = mass × specific heat capacity × change in temperature    ΔQ = m × c × ΔT" },
    { h: "Practical: measuring specific heat capacity", badge: "Practical",
      list: ["Put an **immersion heater** and a **thermometer** into a block (or water) of known mass. Insulate it.",
             "Use a **joulemeter**, or measure V, I and t: energy = I × V × t.", "Measure the temperature rise. c = ΔQ ÷ (m × ΔT).",
             "The value is usually too high because some energy heats the surroundings – insulate to reduce this."] }
  ],
  practice: [
    { title: "ΔQ = m × c × ΔT", gen: () => {
        const [mat, c] = pick([["water", 4200], ["aluminium", 900], ["copper", 390], ["iron", 450], ["oil", 2000]]), m = pick([0.2, 0.5, 1, 1.5, 2, 3]), dT = pick([5, 10, 15, 20, 25, 40, 50]), Qv = m * c * dT, k = ri(0, 2);
        if (k === 0) return Q(`How much energy is needed to heat ${n(m)} kg of ${mat} by ${dT} °C? (c = ${n(c)} J/kg °C)`, Qv, "J", ["ΔQ = m × c × ΔT", `= ${n(m)} × ${n(c)} × ${dT}`, `= ${n(Qv)} J`]);
        if (k === 1) return Q(`${n(Qv)} J is supplied to ${n(m)} kg of ${mat} (c = ${n(c)} J/kg °C). Calculate the temperature rise.`, dT, "°C",
          ["ΔT = ΔQ ÷ (m × c)", `= ${n(Qv)} ÷ (${n(m)} × ${n(c)})`, `= ${dT} °C`]);
        return Q(`Heating a ${n(m)} kg block by ${dT} °C needs ${n(Qv)} J. Calculate the specific heat capacity.`, c, "J/kg °C",
          ["c = ΔQ ÷ (m × ΔT)", `= ${n(Qv)} ÷ (${n(m)} × ${dT})`, `= ${n(c)} J/kg °C`]);
      } },
    { title: "Heater experiment", gen: () => {
        const P = pick([30, 40, 48, 50]), t = pick([300, 600, 900]), m = 1, c = pick([900, 450, 390]), dT = sf(P * t / (m * c), 3), cc = P * t / (m * dT);
        return Q(`A ${P} W heater warms a 1 kg metal block for ${t} s. The temperature rises by ${n(dT)} °C. Calculate the specific heat capacity of the metal.`, cc, "J/kg °C",
          [`Energy = power × time = ${P} × ${t} = ${n(P * t)} J`, "c = ΔQ ÷ (m × ΔT)", `c = ${n(P * t)} ÷ (1 × ${n(dT)}) = ${n(sf(cc, 3))} J/kg °C`]);
      } }
  ],
  cards: [
    { q: "Describe the arrangement and motion of particles in a liquid.", a: "Close together, randomly arranged, sliding past each other." },
    { q: "What happens to temperature during a change of state?", a: "It stays constant." },
    { q: "Where does the energy go during melting?", a: "It breaks the bonds between particles (increasing potential energy), not raising the temperature." },
    { q: "How is evaporation different from boiling?", a: "Evaporation happens only at the surface and at any temperature; boiling happens throughout the liquid at the boiling point." },
    { q: "Why does evaporation cool a liquid?", a: "The fastest (most energetic) particles escape, lowering the average energy of those left." },
    { q: "Define specific heat capacity.", a: "The energy needed to raise the temperature of 1 kg of a substance by 1 °C." },
    { q: "What is the unit of specific heat capacity?", a: "J/kg °C" },
    { q: "State the equation for change in thermal energy.", a: "ΔQ = m × c × ΔT" },
    { q: "Why is a measured value of c often too high?", a: "Energy is lost heating the surroundings, so more energy seems to be needed." }
  ],
  quiz: [
    { q: "Energy to heat 2 kg of water by 10 °C (c = 4200)?", options: ["84 000 J", "8400 J", "42 000 J", "840 J"], answer: 0, explain: "2 × 4200 × 10." },
    { type: "tf", q: "Ice gets warmer while it is melting.", answer: false, explain: "Temperature stays at 0 °C until all of it has melted." },
    { q: "Which state has particles vibrating about fixed positions?", options: ["Solid", "Liquid", "Gas", "All of them"], answer: 0, explain: "Fixed, regular pattern." },
    { q: "Why insulate the block in the specific heat capacity experiment?", options: ["To reduce energy lost to the surroundings", "To make it heat faster than the heater", "To protect the thermometer", "To change its mass"], answer: 0, explain: "More accurate value of c." },
    { q: "Why does sweating cool you down?", options: ["Evaporation removes the most energetic particles", "Sweat is cold", "It blocks infrared", "It conducts heat in"], answer: 0, explain: "Evaporation cools." },
    { type: "match", q: "Match each change of state.", pairs: [["melting", "solid → liquid"], ["boiling", "liquid → gas throughout"], ["condensing", "gas → liquid"], ["freezing", "liquid → solid"]], explain: "Four changes." }
  ],
  exam: [
    { q: "Describe an experiment to find the specific heat capacity of an aluminium block.", marks: 6,
      points: ["Measure mass of block with a balance", "Put immersion heater and thermometer in the holes (oil in thermometer hole for contact); insulate the block", "Record starting temperature", "Switch on; measure V and I (or joulemeter) and time with a stopwatch", "Energy = I × V × t; record final temperature to find ΔT", "c = energy ÷ (m × ΔT)"],
      model: "Measure the block's mass. Put an immersion heater in one hole and a thermometer in the other (with a drop of oil for good contact), and wrap the block in insulation. Record the starting temperature. Switch on the heater for, say, 10 minutes, recording the voltage and current (or use a joulemeter). Energy supplied = I × V × t. Record the final temperature to find ΔT. Then c = ΔQ ÷ (m × ΔT)." },
    { q: "Explain why the temperature of boiling water stays at 100 °C even though it is still being heated.", marks: 2,
      points: ["The energy is used to break the bonds/forces between particles", "rather than increasing the kinetic energy (speed) of the particles"], model: "The energy supplied is used to overcome the forces between the water molecules so they can escape as gas, rather than making them move faster, so the temperature doesn't rise." }
  ],
  words: [
    { w: "specific", syl: "spe-cif-ic", say: "spuh, sif, ick", def: "Per kilogram, in this case." },
    { w: "capacity", syl: "ca-pac-i-ty", say: "kuh, pass, ih, tee", def: "How much something can hold." },
    { w: "evaporation", syl: "e-vap-o-ra-tion", say: "ih, vap, uh, ray, shun", def: "Liquid escaping as gas from the surface." },
    { w: "immersion", syl: "im-mer-sion", say: "ih, mer, shun", def: "An immersion heater is put inside what it heats." },
    { w: "joulemeter", syl: "joule-me-ter", say: "jool, mee, ter", def: "Measures energy transferred electrically." }
  ]
});

/* ---------------------------------------------------------------- 5(d) ideal gas */
secs.push({
  id: "ig-gas", code: "5(d)", group: G5, icon: "🎈", title: "Ideal gas molecules",
  notes: [
    { h: "Gas pressure",
      list: ["Gas molecules move with **random motion**. When they hit the walls of a container they exert a **force**, and force over an area is **pressure**.",
             "Heating a gas makes the molecules move **faster** (on average), so they hit the walls harder and more often."] },
    { h: "Absolute zero and the Kelvin scale",
      list: ["As a gas cools, its molecules slow down. At **absolute zero, −273 °C**, they would have the lowest possible energy, so the pressure would be zero. Nothing can be colder.",
             "The **Kelvin scale** starts at absolute zero. A change of 1 K equals a change of 1 °C.", "**K = °C + 273** and **°C = K − 273**.",
             "The **Kelvin temperature** of a gas is **proportional to the average kinetic energy** of its molecules."] },
    { h: "Gas laws (fixed mass of gas)",
      diagram: "gasLaws",
      list: ["**Constant temperature**: squashing a gas into a smaller volume raises the pressure (molecules hit the walls more often). **p₁V₁ = p₂V₂**.",
             "**Constant volume**: heating raises the pressure (molecules move faster). **p₁ ÷ T₁ = p₂ ÷ T₂**, with T in **kelvin**."],
      tip: "Always convert °C to kelvin before using p ÷ T. Forgetting this is the classic mistake." }
  ],
  practice: [
    { title: "°C ↔ K", gen: () => {
        if (Math.random() < 0.5) { const c = pick([-200, -73, -23, 0, 17, 20, 27, 37, 100, 127, 227]);
          return Q(`Convert ${n(c)} °C to kelvin.`, c + 273, "K", ["K = °C + 273", `${n(c)} + 273 = ${c + 273} K`]); }
        const k = pick([0, 73, 200, 250, 273, 300, 310, 373, 500]);
        return Q(`Convert ${k} K to °C.`, k - 273, "°C", ["°C = K − 273", `${k} − 273 = ${n(k - 273)} °C`]);
      } },
    { title: "p₁V₁ = p₂V₂", gen: () => {
        const p1 = pick([100, 120, 150, 200]), V1 = pick([20, 30, 40, 60, 80, 120]), f = pick([2, 3, 4, 0.5, 1.5]), V2 = V1 / f, p2 = p1 * f;
        if (Math.random() < 0.5) return Q(`A gas at ${p1} kPa has a volume of ${V1} cm³. It is squashed to ${n(V2)} cm³ at constant temperature. Calculate the new pressure.`, p2, "kPa",
          ["p₁V₁ = p₂V₂", `${p1} × ${V1} = p₂ × ${n(V2)}`, `p₂ = ${p1 * V1} ÷ ${n(V2)} = ${n(p2)} kPa`]);
        return Q(`A gas at ${p1} kPa has a volume of ${V1} cm³. At constant temperature the pressure changes to ${n(p2)} kPa. Calculate the new volume.`, V2, "cm³",
          ["p₁V₁ = p₂V₂", `${p1} × ${V1} = ${n(p2)} × V₂`, `V₂ = ${p1 * V1} ÷ ${n(p2)} = ${n(V2)} cm³`]);
      } },
    { title: "p₁ ÷ T₁ = p₂ ÷ T₂", gen: () => {
        const c1 = pick([27, 7, 17, -23]), T1 = c1 + 273, T2 = pick([T1 + 50, T1 + 100, T1 + 150, T1 * 2, T1 - 50]), c2 = T2 - 273, p1 = pick([100, 120, 150, 200]), p2 = p1 * T2 / T1;
        return Q(`A sealed can of gas is at ${p1} kPa and ${n(c1)} °C. It is ${T2 > T1 ? 'heated' : 'cooled'} to ${n(c2)} °C at constant volume. Calculate the new pressure.`, p2, "kPa",
          [`Convert to kelvin: T₁ = ${T1} K, T₂ = ${T2} K`, "p₁ ÷ T₁ = p₂ ÷ T₂, so p₂ = p₁ × T₂ ÷ T₁", `p₂ = ${p1} × ${T2} ÷ ${T1} = ${n(sf(p2, 3))} kPa`]);
      } }
  ],
  cards: [
    { q: "How do gas molecules create pressure?", a: "They collide with the walls of the container, exerting a force over an area." },
    { q: "What is absolute zero?", a: "−273 °C (0 K), the lowest possible temperature, where particles have the least possible energy." },
    { q: "How do you convert °C to K?", a: "Add 273." },
    { q: "What is the Kelvin temperature of a gas proportional to?", a: "The average kinetic energy of its molecules." },
    { q: "Why does gas pressure increase when the temperature rises (constant volume)?", a: "Molecules move faster, hitting the walls harder and more often." },
    { q: "Why does gas pressure increase when the volume decreases (constant temperature)?", a: "Molecules hit the walls more often because there is less space." },
    { q: "State the pressure–volume relationship.", a: "p₁V₁ = p₂V₂ (fixed mass, constant temperature)" },
    { q: "State the pressure–temperature relationship.", a: "p₁ ÷ T₁ = p₂ ÷ T₂ (fixed mass, constant volume, T in kelvin)" }
  ],
  quiz: [
    { q: "What is 27 °C in kelvin?", options: ["300 K", "246 K", "27 K", "−246 K"], answer: 0, explain: "27 + 273." },
    { q: "A gas at 100 kPa is squashed to half its volume (constant T). New pressure?", options: ["200 kPa", "50 kPa", "100 kPa", "400 kPa"], answer: 0, explain: "p × V stays constant." },
    { type: "tf", q: "At absolute zero, the pressure of an ideal gas would be zero.", answer: true, explain: "Particles would have minimum energy." },
    { q: "A gas at 300 K and 100 kPa is heated to 600 K (fixed volume). New pressure?", options: ["200 kPa", "50 kPa", "100 kPa", "300 kPa"], answer: 0, explain: "Double the kelvin temperature, double the pressure." },
    { q: "What happens to the average speed of gas molecules when temperature rises?", options: ["It increases", "It decreases", "It stays the same", "They stop"], answer: 0, explain: "More kinetic energy." }
  ],
  exam: [
    { q: "Use the kinetic theory to explain why the pressure in a car tyre increases after a long journey.", marks: 3,
      points: ["The air in the tyre gets hotter", "Molecules move faster (more kinetic energy)", "They hit the tyre walls more often and with more force, so pressure increases"],
      model: "Friction heats the tyre and the air inside it. The gas molecules gain kinetic energy and move faster, so they collide with the tyre walls more often and harder. This increases the force on the walls and therefore the pressure." },
    { q: "A gas has a pressure of 150 kPa at 27 °C. Calculate its pressure at 127 °C if the volume does not change.", marks: 3,
      points: ["Convert to kelvin: 300 K and 400 K", "p₂ = p₁ × T₂ ÷ T₁", "= 150 × 400 ÷ 300 = 200 kPa"], model: "T₁ = 300 K, T₂ = 400 K. p₂ = 150 × 400 ÷ 300 = 200 kPa." }
  ],
  words: [
    { w: "absolute zero", syl: "ab-so-lute ze-ro", say: "ab, suh, loot, zeer, oh", def: "−273 °C, the coldest possible temperature." },
    { w: "Kelvin", syl: "Kel-vin", say: "kel, vin", def: "Temperature scale starting at absolute zero." },
    { w: "kinetic", syl: "ki-net-ic", say: "kin, et, ick", def: "To do with movement." },
    { w: "proportional", syl: "pro-por-tion-al", say: "pruh, por, shun, ul", def: "Doubling one doubles the other." },
    { w: "molecule", syl: "mol-e-cule", say: "mol, ih, kyool", def: "A group of atoms bonded together." }
  ]
});

})(window.SUBJECT.parts[1].sections);
