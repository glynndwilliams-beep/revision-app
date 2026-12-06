/* Chemistry – Edexcel International GCSE (4CH1). Topic 3: Physical chemistry and Topic 4: Organic chemistry. */
(function (secs) {
const G3 = "3 Physical chemistry", G4 = "4 Organic chemistry";

/* ---------------------------------------------------------------- 3(a) */
secs.push({
  id: "ig-energetics", code: "3(a)", group: G3, icon: "🌡️", title: "Energetics",
  notes: [
    { h: "Exothermic and endothermic",
      list: ["**Exothermic**: heat energy is **given out** to the surroundings; the temperature **rises**. ΔH is **negative**. e.g. combustion, neutralisation, displacement.",
             "**Endothermic**: heat energy is **taken in** from the surroundings; the temperature **falls**. ΔH is **positive**. e.g. thermal decomposition, dissolving ammonium nitrate."] },
    { h: "Calorimetry", badge: "Practical",
      list: ["**Reactions in solution** (neutralisation, displacement, dissolving): use a **polystyrene cup** with a lid (insulation). Measure the starting temperature, add the second reactant, stir and record the highest (or lowest) temperature.",
             "**Combustion** (e.g. of an alcohol): weigh a spirit burner, use it to heat a known mass of water in a copper can, measure the temperature rise, then reweigh the burner to find the mass of fuel burned."],
      tip: "Errors: heat is lost to the surroundings, so the measured temperature change is usually smaller than it should be. Use a lid and insulation, and stir." },
    { h: "Calculating heat energy change",
      eq: ["Q = m × c × ΔT"],
      list: ["**Q** = heat energy change (J)", "**m** = mass of the **water or solution** being heated (g). 1 cm³ of water or solution has a mass of 1 g.", "**c** = specific heat capacity = **4.2 J/g/°C** for water", "**ΔT** = temperature change (°C)"],
      tip: "Example: 50 cm³ of solution rises by 6.0 °C. Q = 50 × 4.2 × 6.0 = 1260 J = 1.26 kJ.",
      say: "Calculating heat energy change. Q equals m times c times delta T. Q is the heat energy change in joules. m is the mass of the water or solution being heated, in grams; 1 centimetre cubed has a mass of 1 gram. c is the specific heat capacity, 4.2 joules per gram per degree, for water. Delta T is the temperature change. Example: 50 centimetres cubed of solution rises by 6 degrees. Q equals 50 times 4.2 times 6, which is 1260 joules, or 1.26 kilojoules." },
    { h: "Molar enthalpy change, ΔH",
      eq: ["ΔH = −Q ÷ n"],
      list: ["Convert Q to **kJ** (divide by 1000) and divide by the **number of moles**, n, of the reactant.", "Add a **minus sign** if the temperature went **up** (exothermic). Units: **kJ/mol**."],
      tip: "Example: 1.26 kJ is released when 0.025 mol of acid is neutralised. ΔH = −1.26 ÷ 0.025 = −50.4 kJ/mol.",
      say: "Molar enthalpy change, delta H. Delta H equals minus Q divided by n. Convert Q to kilojoules by dividing by 1000, then divide by the number of moles of the reactant. Add a minus sign if the temperature went up, which is exothermic. The units are kilojoules per mole. Example: 1.26 kilojoules is released when 0.025 moles of acid is neutralised. Delta H equals minus 1.26 divided by 0.025, which is minus 50.4 kilojoules per mole." },
    { h: "Energy level diagrams", badge: "Paper 2",
      diagram: "energy",
      list: ["**Exothermic**: products are **lower** than reactants; arrow points **down**; ΔH negative.", "**Endothermic**: products are **higher** than reactants; arrow points **up**; ΔH positive."] },
    { h: "Bond energies", badge: "Paper 2",
      list: ["**Breaking bonds** is **endothermic** (takes in energy).", "**Making bonds** is **exothermic** (gives out energy)."],
      eq: ["ΔH = energy to break bonds − energy released making bonds"],
      tip: "Example: H₂ + Cl₂ → 2HCl. Bonds broken: H–H (436) + Cl–Cl (242) = 678 kJ. Bonds made: 2 × H–Cl (431) = 862 kJ. ΔH = 678 − 862 = −184 kJ/mol (exothermic).",
      say: "Bond energies. Breaking bonds is endothermic: it takes in energy. Making bonds is exothermic: it gives out energy. Delta H equals the energy needed to break bonds minus the energy released making bonds. Example: hydrogen plus chlorine makes 2 hydrogen chloride. Bonds broken: H H, 436, plus C l C l, 242, makes 678 kilojoules. Bonds made: 2 times H C l, 431, makes 862 kilojoules. Delta H equals 678 minus 862, which is minus 184 kilojoules per mole, so it is exothermic." }
  ],
  cards: [
    { q: "Is ΔH positive or negative for an exothermic reaction?", a: "Negative." },
    { q: "What is the equation for heat energy change?", a: "Q = m × c × ΔT" },
    { q: "What is the specific heat capacity of water?", a: "4.2 J/g/°C" },
    { q: "In Q = mcΔT, what mass do you use?", a: "The mass of the water or solution being heated (1 cm³ = 1 g)." },
    { q: "How do you calculate ΔH from Q?", a: "ΔH = −Q ÷ moles (with Q in kJ); units kJ/mol." },
    { q: "Why use a polystyrene cup in calorimetry?", a: "It is an insulator, so less heat is lost to the surroundings." },
    { q: "Is bond breaking exothermic or endothermic?", a: "Endothermic." },
    { q: "How do you calculate ΔH from bond energies?", a: "Energy to break bonds − energy released making bonds." },
    { q: "In an energy level diagram for an endothermic reaction, where are the products?", a: "Higher than the reactants." },
    { q: "Why is the measured temperature change often smaller than expected?", a: "Heat is lost to the surroundings." }
  ],
  quiz: [
    { q: "100 g of water is heated from 20 °C to 30 °C. What is Q? (c = 4.2 J/g/°C)", options: ["4200 J", "420 J", "12 600 J", "42 J"], answer: 0, explain: "Q = 100 × 4.2 × 10 = 4200 J." },
    { q: "A reaction releases 2.1 kJ when 0.050 mol reacts. What is ΔH?", options: ["−42 kJ/mol", "+42 kJ/mol", "−0.105 kJ/mol", "−105 kJ/mol"], answer: 0, explain: "2.1 ÷ 0.050 = 42. Heat was released, so ΔH = −42 kJ/mol." },
    { type: "tf", q: "In an endothermic reaction, ΔH is negative.", answer: false, explain: "Endothermic ΔH is positive (energy taken in)." },
    { q: "Breaking bonds needs 1000 kJ and making bonds releases 1200 kJ. What is ΔH?", options: ["−200 kJ/mol", "+200 kJ/mol", "−2200 kJ/mol", "+2200 kJ/mol"], answer: 0, explain: "1000 − 1200 = −200 kJ/mol. More energy released than taken in → exothermic." },
    { type: "match", q: "Match each type of change to whether it is exothermic or endothermic.", pairs: [["Combustion", "exothermic – temperature rises"], ["Thermal decomposition", "endothermic – needs heating"], ["Bond making", "releases energy"], ["Bond breaking", "takes in energy"]], explain: "Exo = energy out; endo = energy in." },
    { q: "In Q = mcΔT, 25 cm³ of acid is mixed with 25 cm³ of alkali. What is m?", options: ["50 g", "25 g", "4.2 g", "1 g"], answer: 0, explain: "Use the total mass of solution: 25 + 25 = 50 cm³ = 50 g." },
    { q: "Which is the best way to reduce heat loss in calorimetry?", options: ["Use a polystyrene cup with a lid", "Use a glass beaker", "Heat it with a Bunsen burner"], answer: 0, explain: "Polystyrene is a good insulator." },
    { q: "In an exothermic energy level diagram, the products are…", options: ["lower than the reactants", "higher than the reactants", "at the same level"], answer: 0, explain: "Energy has been given out." }
  ],
  exam: [
    { q: "50.0 cm³ of hydrochloric acid was neutralised by 50.0 cm³ of sodium hydroxide solution. The temperature rose by 6.5 °C. 0.050 mol of acid reacted. Calculate the molar enthalpy change. (c = 4.2 J/g/°C)", marks: 4,
      points: ["m = 100 g", "Q = 100 × 4.2 × 6.5 = 2730 J (2.73 kJ)", "ΔH = 2.73 ÷ 0.050 = 54.6", "Answer −54.6 kJ/mol (negative sign, because exothermic)"],
      model: "m = 50.0 + 50.0 = 100 g. Q = 100 × 4.2 × 6.5 = 2730 J = 2.73 kJ. ΔH = −2.73 ÷ 0.050 = −54.6 kJ/mol." },
    { q: "Use bond energies to calculate ΔH for: CH₄ + 2O₂ → CO₂ + 2H₂O. (C–H 412, O=O 496, C=O 743, O–H 463, all in kJ/mol)", marks: 4,
      say: "Use bond energies to calculate delta H for the combustion of methane: methane plus 2 oxygen goes to carbon dioxide plus 2 water. C H is 412, O double bond O is 496, C double bond O is 743, and O H is 463, all in kilojoules per mole.",
      points: ["Bonds broken: 4 × 412 + 2 × 496 = 2640 kJ", "Bonds made: 2 × 743 + 4 × 463 = 3338 kJ", "ΔH = 2640 − 3338", "= −698 kJ/mol"],
      model: "Broken: 4 C–H = 1648, 2 O=O = 992, total 2640 kJ. Made: 2 C=O = 1486, 4 O–H = 1852, total 3338 kJ. ΔH = 2640 − 3338 = −698 kJ/mol." },
    { q: "Describe an experiment to measure the temperature change when ammonium nitrate dissolves in water, and say how you would know the process is endothermic.", marks: 4,
      points: ["Measure a known volume of water into a polystyrene cup", "Record the starting temperature", "Add a known mass of ammonium nitrate, stir, record the lowest temperature", "Temperature falls, so it is endothermic"],
      model: "Put 50 cm³ of water in a polystyrene cup and record its temperature. Add 5 g of ammonium nitrate, stir, and record the lowest temperature reached. The temperature falls, showing energy has been taken in from the surroundings – the process is endothermic." }
  ],
  words: [
    { w: "exothermic", syl: "ex-o-ther-mic", say: "ex, oh, ther, mick", def: "Gives out heat; ΔH is negative." },
    { w: "endothermic", syl: "en-do-ther-mic", say: "en, doe, ther, mick", def: "Takes in heat; ΔH is positive." },
    { w: "calorimetry", syl: "cal-o-rim-e-try", say: "cal, uh, rim, uh, tree", def: "Measuring heat changes in reactions." },
    { w: "enthalpy", syl: "en-thal-py", say: "en, thal, pee", def: "Heat energy; ΔH is the enthalpy change." },
    { w: "polystyrene", syl: "pol-y-sty-rene", say: "pol, ee, sty, reen", def: "A plastic that is a good insulator, used for calorimetry cups." }
  ]
});

/* ---------------------------------------------------------------- 3(b) */
secs.push({
  id: "ig-rates", code: "3(b)", group: G3, icon: "⏱️", title: "Rates of reaction",
  notes: [
    { h: "Measuring the rate",
      list: ["Measure the **volume of gas** given off over time (gas syringe or upturned measuring cylinder).", "Measure the **loss of mass** over time (when a gas escapes from a flask on a balance).",
             "Time how long it takes for a **precipitate** to hide a cross under the flask."],
      diagram: "rate", caption: "A steeper curve means a faster reaction. The line goes flat when one reactant is used up." },
    { h: "Collision theory",
      p: ["For particles to react they must **collide** with at least the **activation energy** (the minimum energy needed). The rate depends on the **frequency of successful collisions**."] },
    { h: "What changes the rate?",
      table: { head: ["Change", "Effect", "Why"], rows: [
        ["Increase **surface area** (smaller pieces / powder)", "Faster", "More particles exposed, so more frequent collisions"],
        ["Increase **concentration** of a solution", "Faster", "More particles in the same volume, so more frequent collisions"],
        ["Increase **pressure** of a gas", "Faster", "Particles closer together, so more frequent collisions"],
        ["Increase **temperature**", "Faster", "Particles move faster, so collide more often AND more collisions have at least the activation energy"],
        ["Add a **catalyst**", "Faster", "Provides an alternative pathway with a lower activation energy"]] },
      tip: "Temperature is the only factor that increases the energy of collisions as well as how often they happen." },
    { h: "Catalysts",
      p: ["A **catalyst** increases the rate of a reaction but is **chemically unchanged** at the end. It works by providing an **alternative pathway with a lower activation energy**, so more collisions are successful."] },
    { h: "Reaction profiles", badge: "Paper 2",
      diagram: "profile",
      list: ["The **activation energy** is the energy from the reactants up to the top of the curve.", "**ΔH** is the energy difference between the reactants and the products.",
             "A catalyst lowers the peak (activation energy) but **doesn't change ΔH**."] },
    { h: "Marble chips and acid", badge: "Practical",
      list: ["Put a known mass of marble chips (calcium carbonate) in a conical flask on a balance. Add dilute hydrochloric acid and record the mass every 30 seconds. (Or collect the carbon dioxide in a gas syringe.)",
             "**Surface area**: repeat with the same mass of smaller chips. **Concentration**: repeat with different concentrations of acid.",
             "Keep everything else the same: mass of chips, volume of acid, temperature."],
      eq: ["CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂"],
      say: "Marble chips and acid practical. Put a known mass of marble chips, which is calcium carbonate, in a conical flask on a balance. Add dilute hydrochloric acid and record the mass every 30 seconds, or collect the carbon dioxide in a gas syringe. To test surface area, repeat with the same mass of smaller chips. To test concentration, repeat with different concentrations of acid. Keep everything else the same: mass of chips, volume of acid, and temperature. Calcium carbonate plus hydrochloric acid gives calcium chloride, water and carbon dioxide." },
    { h: "Catalysing hydrogen peroxide", badge: "Practical",
      list: ["Hydrogen peroxide decomposes slowly into water and oxygen: 2H₂O₂ → 2H₂O + O₂.",
             "Add the same mass of different solids (e.g. **manganese(IV) oxide**, copper(II) oxide, zinc oxide) to the same volume of hydrogen peroxide.",
             "Measure the volume of oxygen given off in a set time. The best catalyst gives the most oxygen fastest. Manganese(IV) oxide works very well.",
             "To show it is a catalyst, filter, dry and reweigh it at the end – the mass is unchanged."],
      say: "Catalysing hydrogen peroxide. Hydrogen peroxide decomposes slowly into water and oxygen. Add the same mass of different solids, for example manganese 4 oxide, copper 2 oxide and zinc oxide, to the same volume of hydrogen peroxide. Measure the volume of oxygen given off in a set time. The best catalyst gives the most oxygen fastest. Manganese 4 oxide works very well. To show it is a catalyst, filter, dry and reweigh it at the end: the mass is unchanged." }
  ],
  cards: [
    { q: "What is activation energy?", a: "The minimum energy colliding particles need in order to react." },
    { q: "Why does increasing concentration increase the rate?", a: "More particles in the same volume, so more frequent collisions." },
    { q: "Why does increasing surface area increase the rate?", a: "More particles are exposed, so collisions are more frequent." },
    { q: "Give two reasons why increasing temperature increases the rate.", a: "Particles collide more often, and more collisions have at least the activation energy." },
    { q: "What is a catalyst?", a: "A substance that increases the rate of reaction but is chemically unchanged at the end." },
    { q: "How does a catalyst work?", a: "It provides an alternative pathway with a lower activation energy." },
    { q: "Does a catalyst change ΔH?", a: "No." },
    { q: "How can you show a catalyst is not used up?", a: "Filter, dry and reweigh it – the mass is the same." },
    { q: "On a rate graph, what does a steeper curve show?", a: "A faster reaction." },
    { q: "Why does a gas-volume graph level off?", a: "One reactant has been used up, so the reaction has stopped." }
  ],
  quiz: [
    { q: "Which change increases both the frequency and energy of collisions?", options: ["Raising the temperature", "Increasing concentration", "Using powder", "Increasing pressure"], answer: 0, explain: "Only temperature increases the energy of the particles." },
    { q: "Why does powdered marble react faster than marble chips?", options: ["Larger surface area, so more frequent collisions", "The particles have more energy", "It has a lower activation energy"], answer: 0, explain: "More particles are exposed to the acid." },
    { type: "tf", q: "A catalyst is used up during the reaction.", answer: false, explain: "It is chemically unchanged at the end." },
    { q: "What does a catalyst do to the activation energy?", options: ["Lowers it", "Raises it", "Doesn't change it"], answer: 0, explain: "It provides a lower-energy pathway." },
    { type: "match", q: "Match each change to its explanation.", pairs: [["Higher concentration", "more particles in the same volume"], ["Higher temperature", "particles move faster with more energy"], ["Catalyst", "lower activation energy"], ["Smaller pieces", "larger surface area"]], explain: "All of them increase the frequency of successful collisions." },
    { q: "In the marble chip experiment, why does the mass of the flask decrease?", options: ["Carbon dioxide gas escapes", "The acid evaporates", "The marble dissolves away"], answer: 0, explain: "The gas leaves the flask." },
    { q: "Which solid is the best catalyst for decomposing hydrogen peroxide?", options: ["Manganese(IV) oxide", "Sodium chloride", "Sand"], answer: 0, explain: "Manganese(IV) oxide produces oxygen very quickly." },
    { q: "Two experiments use the same amounts of reactants but one is hotter. How do their final gas volumes compare?", options: ["The same", "The hotter one makes more", "The hotter one makes less"], answer: 0, explain: "Temperature changes the rate, not the amount of product." }
  ],
  exam: [
    { q: "Explain, using collision theory, why increasing the temperature increases the rate of reaction.", marks: 3,
      points: ["Particles have more (kinetic) energy and move faster", "They collide more frequently", "A greater proportion of collisions have energy ≥ activation energy (more successful collisions)"],
      model: "At a higher temperature the particles have more energy and move faster, so they collide more often. Also, more of the collisions have at least the activation energy, so a greater proportion of collisions are successful." },
    { q: "Describe an experiment to investigate how the concentration of hydrochloric acid affects the rate of its reaction with marble chips.", marks: 5,
      points: ["Use the same mass and size of marble chips each time", "Use the same volume of acid at different concentrations", "Measure the volume of CO₂ (gas syringe) or the mass loss at regular time intervals", "Keep the temperature the same", "Plot graphs and compare initial gradients / time taken"],
      model: "Put the same mass of same-sized marble chips into a conical flask. Add 50 cm³ of acid of one concentration and connect a gas syringe. Record the volume of carbon dioxide every 30 seconds. Repeat with different concentrations, keeping the volume of acid, chip size and temperature the same. Plot volume against time for each and compare the gradients – the steeper the line, the faster the rate." },
    { q: "Explain how a catalyst increases the rate of a reaction. Refer to a reaction profile.", marks: 3,
      points: ["Provides an alternative reaction pathway", "With a lower activation energy (lower peak on the profile)", "So more collisions have enough energy to react / ΔH unchanged"],
      model: "A catalyst provides an alternative pathway with a lower activation energy – the peak on the reaction profile is lower. More collisions now have enough energy to react, so the rate increases. ΔH stays the same." }
  ],
  words: [
    { w: "activation", syl: "ac-ti-va-tion", say: "ack, tih, vay, shun", def: "As in activation energy – the minimum energy needed to react." },
    { w: "collision", syl: "col-li-sion", say: "cuh, lizh, un", def: "When particles bump into each other.", tip: "Double **ll**, ends in **-sion**." },
    { w: "catalyst", syl: "cat-a-lyst", say: "cat, uh, list", def: "Speeds up a reaction without being used up." },
    { w: "concentration", syl: "con-cen-tra-tion", say: "con, sen, tray, shun", def: "How much substance is dissolved in a certain volume." },
    { w: "peroxide", syl: "per-ox-ide", say: "puh, rox, ide", def: "As in hydrogen peroxide, H₂O₂." }
  ]
});

/* ---------------------------------------------------------------- 3(c) */
secs.push({
  id: "ig-equilibria", code: "3(c)", group: G3, icon: "⚖️", title: "Reversible reactions and equilibria",
  notes: [
    { h: "Reversible reactions",
      p: ["Some reactions can go **both ways**. This is shown by the symbol **⇌**."],
      list: ["**Hydrated copper(II) sulfate** (blue) ⇌ **anhydrous copper(II) sulfate** (white) + water. Heating drives off the water; adding water turns it blue again (and gets hot).",
             "**Ammonium chloride** ⇌ ammonia + hydrogen chloride. Heating the white solid breaks it down; the gases recombine to form white solid again at the cool top of the tube."],
      eq: ["CuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O", "NH₄Cl ⇌ NH₃ + HCl"],
      say: "Reversible reactions. Some reactions can go both ways. This is shown by the reversible arrow symbol. Blue hydrated copper 2 sulfate reversibly goes to white anhydrous copper sulfate and water. Heating drives off the water; adding water turns it blue again, and it gets hot. Ammonium chloride reversibly goes to ammonia and hydrogen chloride. Heating the white solid breaks it down; the gases recombine to form white solid again at the cool top of the tube." },
    { h: "Dynamic equilibrium", badge: "Paper 2",
      p: ["In a **sealed container**, a reversible reaction can reach **dynamic equilibrium**."],
      list: ["The forward and reverse reactions happen at the **same rate**.", "The **concentrations** of reactants and products **stay constant** (but not necessarily equal).", "Both reactions are still happening – that's why it's called **dynamic**."] },
    { h: "Changing the conditions", badge: "Paper 2",
      list: ["**Temperature up** → equilibrium shifts in the direction of the **endothermic** reaction. **Temperature down** → shifts in the **exothermic** direction.",
             "**Pressure up** → shifts to the side with **fewer moles of gas**. **Pressure down** → shifts to the side with **more moles of gas**.",
             "A **catalyst** does **not** change the position of equilibrium. It speeds up the forward and reverse reactions **equally**, so equilibrium is just reached faster."] },
    { h: "Worked example", badge: "Paper 2",
      eq: ["N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   ΔH = −92 kJ/mol"],
      list: ["4 moles of gas on the left, 2 on the right. **Increasing pressure** shifts equilibrium to the **right** → more ammonia.",
             "The forward reaction is **exothermic**. **Increasing temperature** shifts equilibrium to the **left** (the endothermic direction) → less ammonia."],
      say: "Worked example. Nitrogen plus 3 hydrogen reversibly goes to 2 ammonia, all gases. Delta H is minus 92 kilojoules per mole. There are 4 moles of gas on the left and 2 on the right. Increasing pressure shifts the equilibrium to the right, making more ammonia. The forward reaction is exothermic, so increasing temperature shifts the equilibrium to the left, the endothermic direction, making less ammonia." }
  ],
  cards: [
    { q: "What symbol shows a reversible reaction?", a: "⇌" },
    { q: "What happens when blue hydrated copper(II) sulfate is heated?", a: "It turns white (anhydrous) as water is given off." },
    { q: "What happens when ammonium chloride is heated?", a: "It breaks down into ammonia and hydrogen chloride, which recombine as white solid at the cool end of the tube." },
    { q: "Where can dynamic equilibrium be reached?", a: "In a sealed (closed) container." },
    { q: "Give two features of dynamic equilibrium.", a: "Forward and reverse rates are equal; concentrations stay constant." },
    { q: "What happens to the equilibrium if temperature increases?", a: "It shifts in the direction of the endothermic reaction." },
    { q: "What happens to the equilibrium if pressure increases?", a: "It shifts to the side with fewer moles of gas." },
    { q: "Why doesn't a catalyst change the position of equilibrium?", a: "It speeds up the forward and reverse reactions equally." }
  ],
  quiz: [
    { q: "What colour change happens when water is added to anhydrous copper(II) sulfate?", options: ["White to blue", "Blue to white", "Green to black", "White to pink"], answer: 0, explain: "It becomes hydrated (blue) again." },
    { type: "tf", q: "At dynamic equilibrium, the reactions have stopped.", answer: false, explain: "Both reactions continue at the same rate – that's why it's dynamic." },
    { q: "For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), what happens if pressure increases?", options: ["Shifts right – fewer moles of gas", "Shifts left", "No change"], answer: 0,
      say: "For 2 sulfur dioxide plus oxygen reversibly going to 2 sulfur trioxide, all gases, what happens if pressure increases?", explain: "3 moles of gas on the left, 2 on the right." },
    { q: "The forward reaction is exothermic. What happens to the yield of product if temperature increases?", options: ["It decreases", "It increases", "No change"], answer: 0, explain: "Equilibrium shifts in the endothermic (reverse) direction." },
    { q: "What effect does a catalyst have on an equilibrium?", options: ["Equilibrium is reached faster; position unchanged", "More product forms", "Less product forms"], answer: 0, explain: "It speeds up both directions equally." },
    { type: "match", q: "Match each change to the direction the equilibrium shifts.", pairs: [["Increase temperature", "endothermic direction"], ["Decrease temperature", "exothermic direction"], ["Increase pressure", "fewer moles of gas"], ["Decrease pressure", "more moles of gas"]], explain: "The equilibrium shifts to counteract the change." },
    { q: "For H₂(g) + I₂(g) ⇌ 2HI(g), what happens if pressure increases?", options: ["No change in position", "Shifts right", "Shifts left"], answer: 0, say: "For hydrogen plus iodine reversibly going to 2 hydrogen iodide, all gases, what happens if pressure increases?", explain: "2 moles of gas on each side." },
    { type: "tf", q: "At equilibrium, the concentrations of reactants and products are always equal.", answer: false, explain: "They are constant, but not necessarily equal." }
  ],
  exam: [
    { q: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g); the forward reaction is exothermic. Predict and explain the effect on the yield of ammonia of (a) increasing pressure, (b) increasing temperature.", marks: 4,
      say: "Nitrogen plus 3 hydrogen reversibly goes to 2 ammonia; the forward reaction is exothermic. Predict and explain the effect on the yield of ammonia of: a, increasing pressure; b, increasing temperature.",
      points: ["(a) Yield increases", "(a) Equilibrium shifts to the side with fewer moles of gas (4 → 2)", "(b) Yield decreases", "(b) Equilibrium shifts in the endothermic (reverse) direction"],
      model: "(a) The yield increases, because equilibrium shifts to the right, where there are fewer moles of gas (2 compared with 4). (b) The yield decreases, because the forward reaction is exothermic, so equilibrium shifts left, in the endothermic direction." },
    { q: "State two characteristics of a reaction at dynamic equilibrium.", marks: 2,
      points: ["Forward and reverse reactions happen at the same rate", "Concentrations of reactants and products remain constant"],
      model: "The forward and reverse reactions take place at the same rate, and the concentrations of reactants and products remain constant." },
    { q: "Describe what you would see when blue hydrated copper(II) sulfate is heated, and then water is added to the product.", marks: 3,
      points: ["Heating: blue crystals turn white (water vapour/condensation given off)", "Adding water: white powder turns blue", "Heat is released when water is added (it gets hot) – the reaction is reversible"],
      model: "On heating, the blue crystals turn into a white powder and water vapour is given off. When water is added, the white powder turns blue again and becomes hot, showing the reaction is reversible." }
  ],
  words: [
    { w: "reversible", syl: "re-vers-i-ble", say: "ree, ver, sih, bul", def: "Can go both forwards and backwards.", tip: "Ends in **-ible**." },
    { w: "equilibrium", syl: "e-qui-lib-ri-um", say: "ee, kwih, lib, ree, um", def: "A balance where forward and reverse rates are equal." },
    { w: "dynamic", syl: "dy-nam-ic", say: "dye, nam, ick", def: "Still moving or changing – not stopped." },
    { w: "anhydrous", syl: "an-hy-drous", say: "an, high, druss", def: "Without water." },
    { w: "position", syl: "po-si-tion", say: "puh, zish, un", def: "As in the position of equilibrium – how far it lies towards products." }
  ]
});

/* ---------------------------------------------------------------- 4(a) */
secs.push({
  id: "ig-organic", code: "4(a)", group: G4, icon: "🧬", title: "Introduction to organic chemistry",
  notes: [
    { h: "Hydrocarbons",
      p: ["A **hydrocarbon** is a compound of **hydrogen and carbon only**."] },
    { h: "Types of formula",
      table: { head: ["Formula", "What it shows", "Ethane example"], rows: [
        ["Molecular", "The actual number of each type of atom", "C₂H₆"], ["Empirical", "The simplest whole-number ratio", "CH₃"],
        ["General", "A formula for a whole homologous series", "CₙH₂ₙ₊₂ (alkanes)"], ["Structural", "How atoms are arranged, without drawing bonds", "CH₃CH₃"],
        ["Displayed", "Every atom and every bond drawn", "see diagram"]] },
      diagram: "ethane",
      say: "Types of formula. The molecular formula shows the actual number of each type of atom: ethane is C 2 H 6. The empirical formula shows the simplest whole-number ratio: C H 3. The general formula fits a whole homologous series: for alkanes, C n H 2 n plus 2. The structural formula shows how atoms are arranged without drawing bonds: C H 3, C H 3. The displayed formula shows every atom and every bond." },
    { h: "Homologous series and functional groups",
      list: ["A **homologous series** is a family of compounds that: have the **same general formula**; have the **same functional group**; differ from the next member by **CH₂**; have **similar chemical properties**; and show a **gradual trend in physical properties** (e.g. boiling point increases with chain length).",
             "A **functional group** is the atom or group of atoms that decides how the compound reacts, e.g. C=C in alkenes, –OH in alcohols."] },
    { h: "Naming (IUPAC)",
      table: { head: ["Carbons", "Prefix"], rows: [["1", "meth-"], ["2", "eth-"], ["3", "prop-"], ["4", "but-"], ["5", "pent-"], ["6", "hex-"]] },
      list: ["The ending shows the series: **-ane** (alkane), **-ene** (alkene), **-anol** (alcohol), **-anoic acid** (carboxylic acid).",
             "Numbers show where a group is, e.g. but-**1**-ene has the double bond starting at carbon 1."],
      tip: "Memory trick for the prefixes: **M**onkeys **E**at **P**eanut **B**utter, **P**lease **H**urry." },
    { h: "Isomers",
      p: ["**Isomers** have the **same molecular formula** but **different structural formulae** (the atoms are arranged differently)."],
      list: ["C₄H₁₀: butane (straight chain) and methylpropane (branched).", "C₄H₈: but-1-ene and but-2-ene (the double bond is in a different place)."] },
    { h: "Types of reaction",
      list: ["**Combustion**: burning in oxygen.", "**Substitution**: one atom is swapped for another (e.g. alkanes with halogens in UV light).", "**Addition**: two molecules join to make one (e.g. alkenes with bromine)."] }
  ],
  cards: [
    { q: "What is a hydrocarbon?", a: "A compound of hydrogen and carbon only." },
    { q: "What is a homologous series?", a: "A family of compounds with the same general formula and functional group, differing by CH₂, with similar chemical properties and trends in physical properties." },
    { q: "What is a functional group?", a: "The atom or group of atoms that determines how a compound reacts." },
    { q: "What are isomers?", a: "Compounds with the same molecular formula but different structural formulae." },
    { q: "What does a displayed formula show?", a: "Every atom and every bond." },
    { q: "What prefix means 3 carbon atoms?", a: "prop-" },
    { q: "What prefix means 5 carbon atoms?", a: "pent-" },
    { q: "What is a substitution reaction?", a: "One atom (or group) is replaced by another." },
    { q: "What is an addition reaction?", a: "Two molecules join together to form one product." },
    { q: "What is the structural formula of propane?", a: "CH₃CH₂CH₃" }
  ],
  quiz: [
    { q: "How many carbon atoms does a ‘but-’ compound have?", options: ["4", "3", "5", "2"], answer: 0, explain: "meth 1, eth 2, prop 3, but 4." },
    { q: "Which pair are isomers?", options: ["Butane and methylpropane", "Ethane and ethene", "Methane and ethane"], answer: 0, explain: "Both are C₄H₁₀ but with different structures." },
    { type: "match", q: "Match each type of formula to ethane's.", pairs: [["Molecular", "C₂H₆"], ["Empirical", "CH₃"], ["Structural", "CH₃CH₃"]], explain: "The empirical formula is the simplest ratio." },
    { type: "tf", q: "Members of a homologous series have similar chemical properties.", answer: true, explain: "They have the same functional group." },
    { q: "Neighbouring members of a homologous series differ by…", options: ["CH₂", "CH₄", "C₂H₄", "H₂"], answer: 0, optSay: ["C H 2", "C H 4", "C 2 H 4", "H 2"], explain: "Each member has one more CH₂ unit." },
    { q: "What type of reaction is: ethene + bromine → dibromoethane?", options: ["Addition", "Substitution", "Combustion"], answer: 0, explain: "Two molecules join to make one." },
    { q: "What is the empirical formula of butane, C₄H₁₀?", options: ["C₂H₅", "C₄H₁₀", "CH₃", "CH₂"], answer: 0, optSay: ["C 2 H 5", "C 4 H 10", "C H 3", "C H 2"], explain: "Divide by 2: C₂H₅." },
    { q: "Which ending shows an alcohol?", options: ["-anol", "-ane", "-ene", "-anoic acid"], answer: 0, explain: "e.g. ethanol." }
  ],
  exam: [
    { q: "Pentane, C₅H₁₂, has isomers. (a) State what is meant by isomers. (b) Give the structural formula of the straight-chain isomer.", marks: 3,
      say: "Pentane, C 5 H 12, has isomers. a: State what is meant by isomers. b: Give the structural formula of the straight-chain isomer.",
      points: ["(a) Same molecular formula", "(a) Different structural formula (arrangement of atoms)", "(b) CH₃CH₂CH₂CH₂CH₃"],
      model: "(a) Isomers are compounds with the same molecular formula but different structural formulae. (b) CH₃CH₂CH₂CH₂CH₃." },
    { q: "Give three characteristics of a homologous series.", marks: 3,
      points: ["Same general formula", "Same functional group / similar chemical properties", "Each member differs by CH₂", "Gradual trend in physical properties (e.g. boiling point)"],
      model: "Members have the same general formula and the same functional group, so similar chemical properties. Each differs from the next by CH₂, and there is a gradual trend in physical properties such as boiling point." }
  ],
  words: [
    { w: "hydrocarbon", syl: "hy-dro-car-bon", say: "high, dro, car, bon", def: "A compound of hydrogen and carbon only." },
    { w: "homologous", syl: "ho-mol-o-gous", say: "huh, mol, uh, gus", def: "As in homologous series – a chemical family." },
    { w: "functional", syl: "func-tion-al", say: "funk, shun, ul", def: "As in functional group – the reactive part of a molecule." },
    { w: "isomer", syl: "i-so-mer", say: "eye, so, mer", def: "Same molecular formula, different structure." },
    { w: "substitution", syl: "sub-sti-tu-tion", say: "sub, stih, tew, shun", def: "A reaction where one atom replaces another." }
  ]
});

/* ---------------------------------------------------------------- 4(b) */
secs.push({
  id: "ig-crude", code: "4(b)", group: G4, icon: "🛢️", title: "Crude oil",
  notes: [
    { h: "Crude oil",
      p: ["**Crude oil** is a **mixture of hydrocarbons** (mostly alkanes) with different chain lengths. It is separated by **fractional distillation**."] },
    { h: "Fractional distillation",
      diagram: "fractions",
      list: ["Crude oil is **heated** until most of it **evaporates**. The vapour enters the bottom of a **fractionating column**.",
             "The column is **hot at the bottom and cooler at the top**.",
             "Vapours rise until they reach a level that is cool enough for them to **condense**. Each **fraction** (a mixture of hydrocarbons with similar boiling points) is collected at a different height.",
             "Short-chain hydrocarbons (low boiling points) come out at the **top**; long-chain ones (high boiling points) at the **bottom**."] },
    { h: "Trends in the fractions",
      p: ["Going **down** the column (from refinery gases to bitumen), the hydrocarbons have:"],
      list: ["**longer chains** (more carbon atoms)", "**higher boiling points**", "**higher viscosity** (thicker, flow less easily)", "**darker colour**"] },
    { h: "Fuels and combustion",
      p: ["A **fuel** is a substance that releases **heat energy** when burned."],
      list: ["**Complete combustion** (plenty of oxygen): carbon dioxide + water.", "**Incomplete combustion** (limited oxygen): **carbon monoxide** and/or **carbon (soot)** + water."],
      eq: ["CH₄ + 2O₂ → CO₂ + 2H₂O"],
      p2: ["**Carbon monoxide** is poisonous: it **reduces the capacity of the blood to carry oxygen**. It is colourless and odourless, so it's hard to detect."] },
    { h: "Pollutants and acid rain",
      list: ["In **car engines**, the temperature is high enough for **nitrogen and oxygen from the air** to react, forming **oxides of nitrogen**.",
             "Some fuels contain **sulfur impurities**. When the fuel burns, the sulfur forms **sulfur dioxide**.",
             "**Sulfur dioxide** and **oxides of nitrogen** dissolve in rainwater to form **acid rain**, which damages buildings (especially limestone), trees, and life in lakes."] },
    { h: "Cracking",
      p: ["**Catalytic cracking** breaks **long-chain alkanes** into **shorter-chain alkanes** and **alkenes**. It uses a **silica or alumina catalyst** at **600–700 °C**."],
      eq: ["C₁₀H₂₂ → C₈H₁₈ + C₂H₄"],
      list: ["**Why?** Crude oil contains more long-chain fractions than are needed (**supply > demand**), but there is a high demand for shorter-chain fractions such as petrol.",
             "Cracking also makes **alkenes**, which are used to make polymers."],
      say: "Cracking. Catalytic cracking breaks long-chain alkanes into shorter-chain alkanes and alkenes. It uses a silica or alumina catalyst at 600 to 700 degrees Celsius. For example, decane, C 10 H 22, goes to octane, C 8 H 18, plus ethene, C 2 H 4. Why? Crude oil contains more long-chain fractions than are needed, so supply is greater than demand, but there is high demand for shorter-chain fractions like petrol. Cracking also makes alkenes, which are used to make polymers." }
  ],
  cards: [
    { q: "What is crude oil?", a: "A mixture of hydrocarbons." },
    { q: "Name the six main fractions from top to bottom.", a: "Refinery gases, gasoline, kerosene, diesel, fuel oil, bitumen." },
    { q: "What is kerosene used for?", a: "Aircraft fuel." },
    { q: "What is bitumen used for?", a: "Surfacing roads and roofs." },
    { q: "What is fuel oil used for?", a: "Fuel for ships and power stations." },
    { q: "How do boiling point and viscosity change going down the fractions?", a: "Both increase (and the colour gets darker)." },
    { q: "What are the products of incomplete combustion?", a: "Carbon monoxide and/or carbon (soot), and water." },
    { q: "Why is carbon monoxide poisonous?", a: "It reduces the blood's capacity to carry oxygen." },
    { q: "How are oxides of nitrogen formed in car engines?", a: "The high temperature makes nitrogen and oxygen from the air react." },
    { q: "Which gases cause acid rain?", a: "Sulfur dioxide and oxides of nitrogen." },
    { q: "What are the conditions for catalytic cracking?", a: "Silica or alumina catalyst, 600–700 °C." },
    { q: "Why is cracking needed?", a: "Supply of long-chain fractions exceeds demand; shorter chains (e.g. petrol) and alkenes are in high demand." }
  ],
  quiz: [
    { q: "Which fraction has the highest boiling point?", options: ["Bitumen", "Refinery gases", "Gasoline", "Kerosene"], answer: 0, explain: "It is collected at the bottom of the column." },
    { type: "match", q: "Match each fraction to its use.", pairs: [["Refinery gases", "bottled gas for cooking"], ["Gasoline", "petrol for cars"], ["Kerosene", "aircraft fuel"], ["Bitumen", "road surfaces"]], explain: "Diesel is for some cars and trains; fuel oil is for ships and power stations." },
    { q: "Where in the column is the temperature highest?", options: ["At the bottom", "At the top", "In the middle"], answer: 0, explain: "Hot at the bottom, cooler going up." },
    { type: "tf", q: "Fractions with longer chains are less viscous.", answer: false, explain: "Longer chains are more viscous (thicker)." },
    { q: "What forms when a fuel with sulfur impurities burns?", options: ["Sulfur dioxide", "Sulfuric acid directly", "Hydrogen sulfide"], answer: 0, explain: "S + O₂ → SO₂; this then contributes to acid rain." },
    { q: "Which catalyst is used for cracking?", options: ["Silica or alumina", "Iron", "Platinum", "Manganese(IV) oxide"], answer: 0, explain: "At 600–700 °C." },
    { q: "Balance the cracking: C₁₂H₂₆ → C₁₀H₂₂ + ?", options: ["C₂H₄", "C₂H₆", "CH₄", "C₃H₆"], answer: 0, optSay: ["C 2 H 4", "C 2 H 6", "C H 4", "C 3 H 6"],
      say: "Balance this cracking equation: C 12 H 26 goes to C 10 H 22 plus what?", explain: "Carbons: 12 − 10 = 2. Hydrogens: 26 − 22 = 4. So C₂H₄ (ethene)." },
    { q: "Why are oxides of nitrogen formed in car engines?", options: ["The high temperature makes nitrogen and oxygen react", "Fuels contain nitrogen", "Catalytic converters make them"], answer: 0, explain: "It's the nitrogen from the air." },
    { q: "Why is carbon monoxide dangerous?", options: ["It reduces the blood's ability to carry oxygen", "It causes acid rain", "It is a greenhouse gas only"], answer: 0, explain: "It's also colourless and has no smell." }
  ],
  exam: [
    { q: "Describe how crude oil is separated into fractions by fractional distillation.", marks: 4,
      points: ["Crude oil is heated / vaporised", "The vapour enters a fractionating column which is hotter at the bottom and cooler at the top", "Vapours rise and condense at different heights according to their boiling points", "Fractions are tapped off; shorter chains/lower boiling points at the top"],
      model: "Crude oil is heated so it vaporises and enters the bottom of a fractionating column, which is hot at the bottom and cooler at the top. The vapours rise and each fraction condenses at the level where the temperature is just below its boiling point. The fractions are collected – short-chain, low-boiling fractions at the top, long-chain ones at the bottom." },
    { q: "Explain why oil companies crack some of the long-chain fractions from crude oil. State the conditions used.", marks: 4,
      points: ["More long-chain hydrocarbons are produced than are needed (supply exceeds demand)", "Shorter-chain fractions, e.g. petrol, are in higher demand", "Cracking also makes alkenes for polymers", "Silica or alumina catalyst at 600–700 °C"],
      model: "Distillation produces more long-chain fractions than there is demand for, while shorter-chain fractions such as petrol are in high demand. Cracking converts long-chain alkanes into shorter alkanes and alkenes, which are needed to make polymers. It uses a silica or alumina catalyst at 600–700 °C." },
    { q: "Explain how burning fuels can lead to acid rain.", marks: 3,
      points: ["Sulfur impurities in fuels burn to form sulfur dioxide", "High temperatures in engines make nitrogen and oxygen react to form oxides of nitrogen", "These gases dissolve in rainwater to form acids"],
      model: "Sulfur impurities in fuels burn to make sulfur dioxide. In car engines the high temperature makes nitrogen and oxygen from the air react to form oxides of nitrogen. Both gases dissolve in rainwater, forming acid rain." }
  ],
  words: [
    { w: "fractionating", syl: "frac-tion-at-ing", say: "frak, shun, ay, ting", def: "As in fractionating column – separates crude oil." },
    { w: "viscosity", syl: "vis-cos-i-ty", say: "vis, koss, ih, tee", def: "How thick a liquid is – how easily it flows." },
    { w: "kerosene", syl: "ker-o-sene", say: "keh, ruh, seen", def: "A fraction used as aircraft fuel." },
    { w: "bitumen", syl: "bi-tu-men", say: "bit, chuh, men", def: "A thick, black fraction used for roads." },
    { w: "monoxide", syl: "mon-ox-ide", say: "mon, ox, ide", def: "As in carbon monoxide, CO – one oxygen atom.", tip: "**mono** means one." },
    { w: "catalytic", syl: "cat-a-lyt-ic", say: "cat, uh, lit, ick", def: "Using a catalyst, as in catalytic cracking." }
  ]
});

/* ---------------------------------------------------------------- 4(c) */
secs.push({
  id: "ig-alkanes", code: "4(c)", group: G4, icon: "⛓️", title: "Alkanes",
  notes: [
    { h: "Alkanes",
      list: ["General formula **CₙH₂ₙ₊₂**.", "Alkanes are **saturated** hydrocarbons: they contain only **single C–C bonds**, so no more atoms can be added."],
      say: "Alkanes. The general formula is C n H 2 n plus 2. Alkanes are saturated hydrocarbons: they contain only single carbon carbon bonds, so no more atoms can be added." },
    { h: "The first five",
      table: { head: ["Name", "Molecular formula", "Structural formula"], rows: [
        ["Methane", "CH₄", "CH₄"], ["Ethane", "C₂H₆", "CH₃CH₃"], ["Propane", "C₃H₈", "CH₃CH₂CH₃"], ["Butane", "C₄H₁₀", "CH₃CH₂CH₂CH₃"], ["Pentane", "C₅H₁₂", "CH₃CH₂CH₂CH₂CH₃"]] },
      diagram: "propane",
      say: "The first five alkanes. Methane, C H 4. Ethane, C 2 H 6. Propane, C 3 H 8. Butane, C 4 H 10. Pentane, C 5 H 12." },
    { h: "Reaction with halogens",
      p: ["In **ultraviolet (UV) light**, alkanes react with halogens in a **substitution** reaction: one hydrogen atom is replaced by a halogen atom."],
      eq: ["CH₄ + Br₂ → CH₃Br + HBr"],
      p2: ["The products are a **halogenoalkane** (bromomethane) and a **hydrogen halide** (hydrogen bromide). With bromine, the orange colour fades slowly – but only in UV light."],
      say: "Reaction with halogens. In ultraviolet light, alkanes react with halogens in a substitution reaction: one hydrogen atom is replaced by a halogen atom. Methane plus bromine goes to bromomethane, C H 3 B r, plus hydrogen bromide, H B r. With bromine, the orange colour fades slowly, but only in UV light." },
    { h: "Combustion",
      eq: ["C₃H₈ + 5O₂ → 3CO₂ + 4H₂O"],
      p2: ["Alkanes are used as fuels. Complete combustion gives carbon dioxide and water."],
      say: "Combustion. Propane plus 5 oxygen goes to 3 carbon dioxide plus 4 water. Alkanes are used as fuels. Complete combustion gives carbon dioxide and water." }
  ],
  cards: [
    { q: "What is the general formula of alkanes?", a: "CₙH₂ₙ₊₂" },
    { q: "Why are alkanes described as saturated?", a: "They contain only single C–C bonds." },
    { q: "What is the formula of butane?", a: "C₄H₁₀" },
    { q: "What is the formula of pentane?", a: "C₅H₁₂" },
    { q: "What condition is needed for alkanes to react with bromine?", a: "Ultraviolet (UV) light." },
    { q: "What type of reaction happens between an alkane and a halogen?", a: "Substitution." },
    { q: "What are the products of methane + bromine in UV light?", a: "Bromomethane (CH₃Br) and hydrogen bromide (HBr)." },
    { q: "What is the structural formula of butane?", a: "CH₃CH₂CH₂CH₃" }
  ],
  quiz: [
    { q: "What is the formula of the alkane with 6 carbon atoms?", options: ["C₆H₁₄", "C₆H₁₂", "C₆H₁₀", "C₆H₆"], answer: 0, optSay: ["C 6 H 14", "C 6 H 12", "C 6 H 10", "C 6 H 6"], explain: "2n + 2 = 14." },
    { q: "Which word describes alkanes?", options: ["Saturated", "Unsaturated", "Aromatic"], answer: 0, explain: "Only single bonds." },
    { q: "What are the products of ethane + chlorine in UV light?", options: ["Chloroethane and hydrogen chloride", "Dichloroethane only", "Ethene and HCl"], answer: 0, explain: "Substitution: one H is replaced by Cl, and HCl is also formed." },
    { type: "tf", q: "Alkanes decolourise bromine water quickly in the dark.", answer: false, explain: "Alkanes only react with bromine in UV light, and slowly. Alkenes decolourise it quickly." },
    { type: "match", q: "Match each alkane to its formula.", pairs: [["Methane", "CH₄"], ["Ethane", "C₂H₆"], ["Propane", "C₃H₈"], ["Butane", "C₄H₁₀"]], explain: "Use CₙH₂ₙ₊₂." },
    { q: "What type of reaction is CH₄ + Cl₂ → CH₃Cl + HCl?", options: ["Substitution", "Addition", "Combustion", "Cracking"], answer: 0, say: "What type of reaction is methane plus chlorine giving chloromethane and hydrogen chloride?", explain: "A hydrogen is substituted by a chlorine." },
    { q: "How many hydrogen atoms are in pentane?", options: ["12", "10", "5", "14"], answer: 0, explain: "C₅H₁₂." }
  ],
  exam: [
    { q: "Ethane reacts with bromine in the presence of UV light. (a) Name the type of reaction. (b) Write a balanced equation using formulae, forming one organic product.", marks: 3,
      points: ["(a) Substitution", "(b) C₂H₆ + Br₂ → C₂H₅Br + HBr (correct products)", "(b) Balanced"],
      model: "(a) Substitution. (b) C₂H₆ + Br₂ → C₂H₅Br + HBr." },
    { q: "Explain why alkanes are described as saturated hydrocarbons.", marks: 2,
      points: ["Hydrocarbons: contain only hydrogen and carbon", "Saturated: only single carbon–carbon bonds (no C=C)"],
      model: "They are hydrocarbons because they contain only hydrogen and carbon atoms. They are saturated because all the carbon–carbon bonds are single bonds." }
  ],
  words: [
    { w: "alkane", syl: "al-kane", say: "al, kane", def: "A saturated hydrocarbon, CₙH₂ₙ₊₂." },
    { w: "saturated", syl: "sat-u-rat-ed", say: "sat, chuh, ray, tid", def: "Only single C–C bonds." },
    { w: "methane", syl: "meth-ane", say: "mee, thane", def: "CH₄, the simplest alkane." },
    { w: "ultraviolet", syl: "ul-tra-vi-o-let", say: "ul, truh, vye, uh, let", def: "UV light, needed for alkanes to react with halogens." },
    { w: "pentane", syl: "pen-tane", say: "pen, tane", def: "The alkane with 5 carbons, C₅H₁₂." }
  ]
});

/* ---------------------------------------------------------------- 4(d) */
secs.push({
  id: "ig-alkenes", code: "4(d)", group: G4, icon: "🔀", title: "Alkenes",
  notes: [
    { h: "Alkenes",
      list: ["Alkenes contain the functional group **C=C** (a carbon–carbon double bond).", "General formula **CₙH₂ₙ**.",
             "Alkenes are **unsaturated**: the double bond can open up so that more atoms can be added."],
      diagram: "ethene",
      say: "Alkenes. Alkenes contain the functional group C double bond C, a carbon carbon double bond. The general formula is C n H 2 n. Alkenes are unsaturated: the double bond can open up so more atoms can be added." },
    { h: "The first three",
      table: { head: ["Name", "Formula", "Structural formula"], rows: [["Ethene", "C₂H₄", "CH₂=CH₂"], ["Propene", "C₃H₆", "CH₂=CHCH₃"], ["Butene", "C₄H₈", "but-1-ene CH₂=CHCH₂CH₃ or but-2-ene CH₃CH=CHCH₃"]] },
      diagram: "propene",
      say: "The first three alkenes. Ethene, C 2 H 4. Propene, C 3 H 6. Butene, C 4 H 8, which has two straight-chain isomers: but-1-ene, with the double bond at the end, and but-2-ene, with the double bond in the middle." },
    { h: "Reaction with bromine",
      p: ["Alkenes react with bromine in an **addition** reaction. The double bond opens and a bromine atom adds to each carbon, making a **dibromoalkane**."],
      eq: ["C₂H₄ + Br₂ → C₂H₄Br₂ (1,2-dibromoethane)"],
      say: "Reaction with bromine. Alkenes react with bromine in an addition reaction. The double bond opens and a bromine atom adds to each carbon, making a dibromoalkane. Ethene plus bromine goes to 1,2-dibromoethane, C 2 H 4 B r 2." },
    { h: "Test for an alkene",
      list: ["Shake with **bromine water** (orange).", "**Alkene**: bromine water turns from **orange to colourless**.", "**Alkane**: stays **orange** (no reaction)."] }
  ],
  cards: [
    { q: "What is the functional group of the alkenes?", a: "C=C, a carbon–carbon double bond." },
    { q: "What is the general formula of alkenes?", a: "CₙH₂ₙ" },
    { q: "Why are alkenes unsaturated?", a: "They contain a C=C double bond, so more atoms can be added." },
    { q: "How do you test for an alkene?", a: "Shake with bromine water: it turns from orange to colourless." },
    { q: "What happens to bromine water with an alkane?", a: "It stays orange." },
    { q: "What forms when ethene reacts with bromine?", a: "1,2-dibromoethane (C₂H₄Br₂)." },
    { q: "What type of reaction happens between alkenes and bromine?", a: "Addition." },
    { q: "Name the two straight-chain isomers of butene.", a: "But-1-ene and but-2-ene." }
  ],
  quiz: [
    { q: "What colour change shows an alkene with bromine water?", options: ["Orange to colourless", "Colourless to orange", "Orange to green", "No change"], answer: 0, explain: "The bromine adds across the double bond." },
    { q: "What is the formula of propene?", options: ["C₃H₆", "C₃H₈", "C₃H₄", "C₂H₄"], answer: 0, optSay: ["C 3 H 6", "C 3 H 8", "C 3 H 4", "C 2 H 4"], explain: "CₙH₂ₙ with n = 3." },
    { q: "Which of these is unsaturated?", options: ["Ethene", "Ethane", "Methane", "Propane"], answer: 0, explain: "Ethene has a C=C double bond." },
    { type: "tf", q: "Alkenes react with bromine by substitution.", answer: false, explain: "Alkenes react by addition. Alkanes react by substitution (in UV light)." },
    { q: "What is the product of propene + bromine?", options: ["1,2-dibromopropane", "Bromopropane + HBr", "Propane"], answer: 0, explain: "Both bromine atoms add across the double bond." },
    { type: "match", q: "Match each test result to the compound.", pairs: [["Bromine water stays orange", "hexane"], ["Bromine water turns colourless", "hexene"]], explain: "Hexane is an alkane; hexene is an alkene." },
    { q: "How many hydrogen atoms in butene?", options: ["8", "10", "6", "4"], answer: 0, explain: "C₄H₈." }
  ],
  exam: [
    { q: "Describe a test to distinguish between hexane and hexene. Give the result for each.", marks: 3,
      points: ["Add bromine water and shake", "Hexene: orange to colourless", "Hexane: stays orange"],
      model: "Add bromine water to each and shake. Hexene decolourises it (orange to colourless), because it is an alkene. Hexane stays orange, because it is an alkane." },
    { q: "Ethene reacts with bromine. (a) Name the product. (b) Explain why this is called an addition reaction.", marks: 3,
      points: ["(a) 1,2-dibromoethane", "(b) The double bond opens / breaks", "(b) Two molecules join to make a single product (bromine atoms add on)"],
      model: "(a) 1,2-dibromoethane. (b) The C=C double bond opens and the two bromine atoms add on to the carbons, so the two molecules combine to make one product." }
  ],
  words: [
    { w: "alkene", syl: "al-kene", say: "al, keen", def: "An unsaturated hydrocarbon with a C=C bond." },
    { w: "unsaturated", syl: "un-sat-u-rat-ed", say: "un, sat, chuh, ray, tid", def: "Contains a C=C double bond." },
    { w: "dibromoethane", syl: "di-bro-mo-eth-ane", say: "dye, bro, mo, ee, thane", def: "The product of ethene and bromine." },
    { w: "addition", syl: "ad-di-tion", say: "uh, dish, un", def: "A reaction where molecules join to make one product.", tip: "Double **dd**." },
    { w: "propene", syl: "pro-pene", say: "pro, peen", def: "The alkene with 3 carbons, C₃H₆." }
  ]
});

/* ---------------------------------------------------------------- 4(e) */
secs.push({
  id: "ig-alcohols", code: "4(e)", group: G4, icon: "🍷", title: "Alcohols", paper2: true,
  notes: [
    { h: "Alcohols", badge: "Paper 2",
      p: ["Alcohols contain the functional group **–OH**."],
      table: { head: ["Name", "Structural formula"], rows: [["Methanol", "CH₃OH"], ["Ethanol", "CH₃CH₂OH"], ["Propanol (propan-1-ol)", "CH₃CH₂CH₂OH"], ["Butanol (butan-1-ol)", "CH₃CH₂CH₂CH₂OH"]] },
      diagram: "ethanol",
      say: "Alcohols contain the functional group O H. Methanol, C H 3 O H. Ethanol, C H 3 C H 2 O H. Propanol, also called propan-1-ol. Butanol, also called butan-1-ol." },
    { h: "Oxidation of ethanol", badge: "Paper 2",
      list: ["**Combustion**: burns in air (complete combustion) → carbon dioxide + water. C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",
             "**Microbial oxidation**: ethanol reacts with **oxygen from the air** (helped by microbes) → **ethanoic acid**. This is why wine left open turns sour (vinegar).",
             "**Potassium dichromate(VI)**: heating ethanol with **potassium dichromate(VI) in dilute sulfuric acid** → **ethanoic acid**. The solution changes from **orange to green**."],
      say: "Oxidation of ethanol. First, combustion: ethanol burns in air to make carbon dioxide and water. Second, microbial oxidation: ethanol reacts with oxygen from the air, helped by microbes, to make ethanoic acid. This is why wine left open turns sour, like vinegar. Third, heating ethanol with potassium dichromate 6 in dilute sulfuric acid makes ethanoic acid. The solution changes from orange to green." },
    { h: "Making ethanol: two methods", badge: "Paper 2",
      table: { head: ["", "Hydration of ethene", "Fermentation of glucose"], rows: [
        ["Equation", "C₂H₄ + H₂O → C₂H₅OH", "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"],
        ["Conditions", "Steam, phosphoric acid catalyst, about 300 °C, 60–70 atm", "Yeast (enzymes), about 30 °C, absence of air"],
        ["Raw material", "Ethene from crude oil (finite)", "Sugar from plants (renewable)"],
        ["Process", "Continuous, fast", "Batch, slow"],
        ["Product", "Pure ethanol", "Dilute ethanol – needs fractional distillation"]] },
      say: "Making ethanol: two methods. Hydration of ethene: ethene plus steam goes to ethanol, using a phosphoric acid catalyst at about 300 degrees Celsius and 60 to 70 atmospheres. The ethene comes from crude oil, which is finite. It is a fast continuous process making pure ethanol. Fermentation of glucose: glucose goes to 2 ethanol plus 2 carbon dioxide, using the enzymes in yeast at about 30 degrees Celsius, in the absence of air. The sugar comes from plants, which is renewable. It is a slow batch process, making dilute ethanol that needs fractional distillation." },
    { h: "Why those fermentation conditions?", badge: "Paper 2",
      list: ["**Absence of air**: with oxygen present, the ethanol would be oxidised to ethanoic acid (and yeast would respire aerobically, making carbon dioxide and water instead).",
             "**Optimum temperature about 30 °C**: cooler, and the reaction is too slow. Hotter, and the **enzymes in yeast are denatured** (stop working)."] }
  ],
  cards: [
    { q: "What is the functional group of the alcohols?", a: "–OH" },
    { q: "Give the structural formula of ethanol.", a: "CH₃CH₂OH (or C₂H₅OH)" },
    { q: "What forms when ethanol is heated with acidified potassium dichromate(VI)?", a: "Ethanoic acid; the colour changes from orange to green." },
    { q: "Why does wine turn sour when left open?", a: "Microbial oxidation: ethanol reacts with oxygen in the air to form ethanoic acid." },
    { q: "Give the conditions for making ethanol from ethene.", a: "Steam, phosphoric acid catalyst, about 300 °C, 60–70 atm." },
    { q: "Give the conditions for fermentation.", a: "Yeast, about 30 °C, in the absence of air." },
    { q: "Why is fermentation done in the absence of air?", a: "So the ethanol isn't oxidised to ethanoic acid." },
    { q: "Why is fermentation done at about 30 °C?", a: "Colder is too slow; hotter denatures the yeast's enzymes." },
    { q: "Give one advantage of fermentation over hydration.", a: "Uses a renewable raw material (sugar)." },
    { q: "Give one advantage of hydration over fermentation.", a: "Fast, continuous, and makes pure ethanol." }
  ],
  quiz: [
    { q: "What colour change happens when ethanol is oxidised by acidified potassium dichromate(VI)?", options: ["Orange to green", "Green to orange", "Purple to colourless", "Blue to white"], answer: 0, explain: "The dichromate is reduced." },
    { q: "What are the products of fermentation of glucose?", options: ["Ethanol and carbon dioxide", "Ethanol and water", "Ethanoic acid and water"], answer: 0, explain: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂" },
    { q: "What catalyst is used for the hydration of ethene?", options: ["Phosphoric acid", "Yeast", "Iron", "Silica"], answer: 0, explain: "At about 300 °C and 60–70 atm." },
    { type: "tf", q: "Fermentation uses a finite raw material.", answer: false, explain: "Sugar from plants is renewable. Ethene from crude oil is finite." },
    { type: "match", q: "Match each name to its formula.", pairs: [["Methanol", "CH₃OH"], ["Ethanol", "CH₃CH₂OH"], ["Propanol", "CH₃CH₂CH₂OH"]], explain: "Add CH₂ each time." },
    { q: "Why is fermentation not carried out at 60 °C?", options: ["The enzymes in yeast would be denatured", "Ethanol would freeze", "It would be too slow"], answer: 0, explain: "About 30 °C is the optimum." },
    { q: "Which method produces pure ethanol directly?", options: ["Hydration of ethene", "Fermentation", "Both"], answer: 0, explain: "Fermentation makes a dilute solution that must be distilled." },
    { q: "What is the main product when ethanol undergoes microbial oxidation?", options: ["Ethanoic acid", "Ethene", "Carbon monoxide", "Glucose"], answer: 0, explain: "This turns wine into vinegar." }
  ],
  exam: [
    { q: "Ethanol can be made by fermentation or by hydration of ethene. Compare the two methods, giving conditions and one advantage of each.", marks: 6,
      points: ["Fermentation: glucose with yeast", "at about 30 °C in the absence of air", "Hydration: ethene + steam with phosphoric acid catalyst", "at about 300 °C and 60–70 atm", "Advantage of fermentation: renewable raw material / low energy", "Advantage of hydration: fast, continuous, pure product"],
      model: "Fermentation uses glucose and yeast at about 30 °C without air. Its raw material is renewable and it needs little energy, but it is slow and gives dilute ethanol. Hydration reacts ethene with steam over a phosphoric acid catalyst at about 300 °C and 60–70 atm. It is fast, continuous and gives pure ethanol, but ethene comes from crude oil, which is finite." },
    { q: "Explain why fermentation is carried out in the absence of air and at about 30 °C.", marks: 3,
      points: ["Without air, ethanol isn't oxidised to ethanoic acid", "Below 30 °C the reaction is too slow", "Above it the enzymes in yeast are denatured"],
      model: "Air is kept out so that the ethanol is not oxidised to ethanoic acid. About 30 °C is the optimum temperature: colder and the reaction is too slow, hotter and the enzymes in the yeast are denatured." }
  ],
  words: [
    { w: "alcohol", syl: "al-co-hol", say: "al, kuh, hol", def: "A compound with the –OH group, like ethanol." },
    { w: "fermentation", syl: "fer-men-ta-tion", say: "fer, men, tay, shun", def: "Yeast turning glucose into ethanol and carbon dioxide." },
    { w: "hydration", syl: "hy-dra-tion", say: "high, dray, shun", def: "Adding water, e.g. ethene + steam → ethanol." },
    { w: "dichromate", syl: "di-chro-mate", say: "dye, kro, mate", def: "As in potassium dichromate(VI), which turns orange to green." },
    { w: "denatured", syl: "de-na-tured", say: "dee, nay, churd", def: "An enzyme damaged by heat so it no longer works." }
  ]
});

/* ---------------------------------------------------------------- 4(f) */
secs.push({
  id: "ig-carboxylic", code: "4(f)", group: G4, icon: "🫙", title: "Carboxylic acids", paper2: true,
  notes: [
    { h: "Carboxylic acids", badge: "Paper 2",
      p: ["Carboxylic acids contain the functional group **–COOH**."],
      table: { head: ["Name", "Structural formula"], rows: [["Methanoic acid", "HCOOH"], ["Ethanoic acid", "CH₃COOH"], ["Propanoic acid", "CH₃CH₂COOH"], ["Butanoic acid", "CH₃CH₂CH₂COOH"]] },
      diagram: "ethanoic",
      tip: "Count the carbon in the –COOH group too: ethanoic acid has 2 carbons.",
      say: "Carboxylic acids contain the functional group C O O H. Methanoic acid, H C O O H. Ethanoic acid, C H 3 C O O H. Propanoic acid. Butanoic acid. Tip: count the carbon in the C O O H group too: ethanoic acid has 2 carbons." },
    { h: "Reactions", badge: "Paper 2",
      p: ["Aqueous carboxylic acids are **weak acids**. They react like other acids, but more slowly. Their salts end in **-oate**."],
      eq: ["ethanoic acid + magnesium → magnesium ethanoate + hydrogen", "ethanoic acid + sodium carbonate → sodium ethanoate + water + carbon dioxide"],
      list: ["With **metals**: fizzing (hydrogen).", "With **carbonates**: fizzing (carbon dioxide – turns limewater milky)."] },
    { h: "Vinegar", badge: "Paper 2",
      p: ["**Vinegar** is an aqueous solution containing **ethanoic acid**. It is made by the microbial oxidation of ethanol."] }
  ],
  cards: [
    { q: "What is the functional group of carboxylic acids?", a: "–COOH" },
    { q: "What is the structural formula of ethanoic acid?", a: "CH₃COOH" },
    { q: "How many carbons does propanoic acid have?", a: "3 (CH₃CH₂COOH)." },
    { q: "What is vinegar?", a: "An aqueous solution containing ethanoic acid." },
    { q: "What forms when ethanoic acid reacts with magnesium?", a: "Magnesium ethanoate and hydrogen." },
    { q: "What forms when ethanoic acid reacts with sodium carbonate?", a: "Sodium ethanoate, water and carbon dioxide." },
    { q: "What ending do the salts of carboxylic acids have?", a: "-oate (e.g. ethanoate)." }
  ],
  quiz: [
    { q: "What is the formula of methanoic acid?", options: ["HCOOH", "CH₃COOH", "CH₃OH", "CH₄"], answer: 0, optSay: ["H C O O H", "C H 3 C O O H", "C H 3 O H", "C H 4"], explain: "Methanoic acid has 1 carbon – the one in the COOH group." },
    { q: "What gas is produced when ethanoic acid reacts with calcium carbonate?", options: ["Carbon dioxide", "Hydrogen", "Oxygen"], answer: 0, explain: "Acid + carbonate → salt + water + carbon dioxide." },
    { q: "What is the salt formed from ethanoic acid and sodium hydroxide?", options: ["Sodium ethanoate", "Sodium ethoxide", "Sodium ethanol"], answer: 0, explain: "Carboxylic acid salts end in -oate." },
    { type: "tf", q: "Ethanoic acid reacts with magnesium more vigorously than hydrochloric acid does (same concentration).", answer: false, explain: "Ethanoic acid is a weak acid, so it reacts more slowly." },
    { type: "match", q: "Match each acid to its number of carbon atoms.", pairs: [["Methanoic acid", "1"], ["Ethanoic acid", "2"], ["Propanoic acid", "3"], ["Butanoic acid", "4"]], explain: "Include the carbon in COOH." },
    { q: "Which substance is in vinegar?", options: ["Ethanoic acid", "Ethanol", "Hydrochloric acid", "Citric acid"], answer: 0, explain: "Vinegar is aqueous ethanoic acid." }
  ],
  exam: [
    { q: "Describe what you would see when sodium carbonate is added to ethanoic acid. Name the products.", marks: 3,
      points: ["Fizzing / bubbles; solid dissolves", "Sodium ethanoate, water", "Carbon dioxide"],
      model: "Bubbles of gas are given off and the sodium carbonate dissolves. The products are sodium ethanoate, water and carbon dioxide." },
    { q: "Draw (or describe) the displayed formula of propanoic acid.", marks: 2,
      points: ["Three carbon atoms in a chain, with 5 hydrogens on the first two carbons", "COOH group drawn fully: C=O and O–H on the end carbon"],
      model: "A chain of three carbons: CH₃–CH₂–COOH. The first carbon has 3 H, the second has 2 H, and the third carbon has a double bond to O and a single bond to an O–H group." }
  ],
  words: [
    { w: "carboxylic", syl: "car-box-yl-ic", say: "car, box, ill, ick", def: "As in carboxylic acid – contains –COOH." },
    { w: "ethanoic", syl: "eth-a-no-ic", say: "eth, uh, no, ick", def: "As in ethanoic acid, found in vinegar." },
    { w: "ethanoate", syl: "eth-an-o-ate", say: "eth, an, oh, ate", def: "The salt from ethanoic acid." },
    { w: "vinegar", syl: "vin-e-gar", say: "vin, ih, gar", def: "An aqueous solution of ethanoic acid." }
  ]
});

/* ---------------------------------------------------------------- 4(g) */
secs.push({
  id: "ig-esters", code: "4(g)", group: G4, icon: "🌸", title: "Esters", paper2: true,
  notes: [
    { h: "Esters", badge: "Paper 2",
      p: ["Esters contain the functional group **–COO–**.",
          "An ester forms when an **alcohol** reacts with a **carboxylic acid** in the presence of an **acid catalyst** (concentrated sulfuric acid). Water is also made."],
      eq: ["ethanol + ethanoic acid ⇌ ethyl ethanoate + water", "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O"],
      say: "Esters contain the functional group C O O. An ester forms when an alcohol reacts with a carboxylic acid, with an acid catalyst of concentrated sulfuric acid. Water is also made. Ethanol plus ethanoic acid reversibly gives ethyl ethanoate plus water." },
    { h: "Naming esters", badge: "Paper 2",
      list: ["The **alcohol** gives the first part: ethanol → **ethyl**, methanol → **methyl**, propanol → **propyl**.",
             "The **acid** gives the second part: ethanoic acid → **ethanoate**, propanoic acid → **propanoate**.",
             "e.g. methanol + propanoic acid → **methyl propanoate** (CH₃CH₂COOCH₃).",
             "In the structural formula, the **acid part is written first**: ethyl ethanoate is CH₃COOCH₂CH₃."],
      say: "Naming esters. The alcohol gives the first part: ethanol gives ethyl, methanol gives methyl, propanol gives propyl. The acid gives the second part: ethanoic acid gives ethanoate, propanoic acid gives propanoate. For example, methanol plus propanoic acid gives methyl propanoate. In the structural formula, the acid part is written first: ethyl ethanoate is C H 3 C O O C H 2 C H 3." },
    { h: "Properties and uses", badge: "Paper 2",
      p: ["Esters are **volatile** (evaporate easily) and have **distinctive, often fruity smells**. They are used as **food flavourings** and in **perfumes**."] },
    { h: "Making an ester", badge: "Practical · Paper 2",
      list: ["Mix ethanol and ethanoic acid in a test tube and add a few drops of **concentrated sulfuric acid** (catalyst).",
             "**Warm gently** in a water bath for a few minutes (no naked flame – ethanol is flammable).",
             "Pour the mixture into a beaker of **sodium carbonate solution** to neutralise the acids.",
             "**Smell carefully** by wafting: a sweet, fruity smell (like pear drops or nail-polish remover) shows the ester has formed."] }
  ],
  cards: [
    { q: "What is the functional group of esters?", a: "–COO–" },
    { q: "What two compounds react to make an ester?", a: "An alcohol and a carboxylic acid (with an acid catalyst)." },
    { q: "What catalyst is used to make an ester?", a: "Concentrated sulfuric acid." },
    { q: "What ester forms from ethanol and ethanoic acid?", a: "Ethyl ethanoate (and water)." },
    { q: "What is the structural formula of ethyl ethanoate?", a: "CH₃COOCH₂CH₃" },
    { q: "Name the ester made from methanol and propanoic acid.", a: "Methyl propanoate." },
    { q: "Give two uses of esters.", a: "Food flavourings and perfumes." },
    { q: "Why are esters used in perfumes?", a: "They are volatile and have distinctive (fruity) smells." },
    { q: "Why is the ester mixture warmed in a water bath, not over a flame?", a: "Ethanol is flammable." }
  ],
  quiz: [
    { q: "Which ester forms from propanol and ethanoic acid?", options: ["Propyl ethanoate", "Ethyl propanoate", "Propyl propanoate", "Ethyl ethanoate"], answer: 0, explain: "Alcohol → first part (propyl); acid → second part (ethanoate)." },
    { q: "Ethyl methanoate is made from which alcohol and acid?", options: ["Ethanol and methanoic acid", "Methanol and ethanoic acid", "Ethanol and ethanoic acid"], answer: 0, explain: "Ethyl comes from ethanol; methanoate from methanoic acid." },
    { q: "What is the other product when an ester is made?", options: ["Water", "Hydrogen", "Carbon dioxide", "Oxygen"], answer: 0, explain: "Acid + alcohol ⇌ ester + water." },
    { type: "tf", q: "Esters are used in food flavourings.", answer: true, explain: "Many have fruity smells and tastes." },
    { q: "What does ‘volatile’ mean?", options: ["Evaporates easily", "Explodes easily", "Dissolves easily"], answer: 0, explain: "That's why you can smell esters." },
    { type: "match", q: "Match each alcohol to the first part of the ester name.", pairs: [["Methanol", "methyl"], ["Ethanol", "ethyl"], ["Propanol", "propyl"]], explain: "-anol becomes -yl." }
  ],
  exam: [
    { q: "Describe how to prepare a small sample of ethyl ethanoate in the laboratory.", marks: 4,
      points: ["Mix ethanol and ethanoic acid", "Add a few drops of concentrated sulfuric acid (catalyst)", "Warm gently in a water bath (no flame)", "Pour into sodium carbonate solution and smell for a fruity smell"],
      model: "Mix ethanol and ethanoic acid in a test tube and add a few drops of concentrated sulfuric acid as a catalyst. Warm in a hot water bath for a few minutes – not over a flame, as ethanol is flammable. Pour the mixture into sodium carbonate solution to neutralise the acids, then waft to smell the fruity ester." },
    { q: "Name the ester formed from methanol and butanoic acid, and give its structural formula.", marks: 2,
      points: ["Methyl butanoate", "CH₃CH₂CH₂COOCH₃"],
      model: "Methyl butanoate: CH₃CH₂CH₂COOCH₃." }
  ],
  words: [
    { w: "ester", syl: "es-ter", say: "es, ter", def: "A compound with –COO–, made from an alcohol and an acid." },
    { w: "volatile", syl: "vol-a-tile", say: "vol, uh, tile", def: "Evaporates easily." },
    { w: "ethyl", syl: "eth-yl", say: "eth, ill", def: "The part of an ester name that comes from ethanol." },
    { w: "perfume", syl: "per-fume", say: "per, fume", def: "A pleasant-smelling liquid; esters are used in them." }
  ]
});

/* ---------------------------------------------------------------- 4(h) */
secs.push({
  id: "ig-polymers", code: "4(h)", group: G4, icon: "🧵", title: "Synthetic polymers",
  notes: [
    { h: "Addition polymers",
      p: ["An **addition polymer** is made by joining up **many small molecules called monomers**. The monomers are **alkenes**: the C=C double bond opens up and the molecules join into a long chain. No other product is made."],
      diagram: "polyethene" },
    { h: "Polymers to know",
      table: { head: ["Monomer", "Polymer", "Use"], rows: [
        ["Ethene, CH₂=CH₂", "Poly(ethene)", "Plastic bags, bottles"], ["Propene, CH₂=CHCH₃", "Poly(propene)", "Crates, ropes"],
        ["Chloroethene, CH₂=CHCl", "Poly(chloroethene), PVC", "Window frames, pipes, cable insulation"], ["Tetrafluoroethene, CF₂=CF₂", "Poly(tetrafluoroethene), PTFE", "Non-stick pans"]] },
      say: "Polymers to know. Ethene makes poly ethene, used for plastic bags and bottles. Propene makes poly propene, used for crates and ropes. Chloroethene makes poly chloroethene, P V C, used for window frames, pipes and cable insulation. Tetrafluoroethene makes poly tetrafluoroethene, P T F E, used for non-stick pans." },
    { h: "Repeat units",
      list: ["To draw the **repeat unit**: take the monomer, change C=C to C–C, put the two carbons in brackets with bonds sticking out through the brackets, and add **n**.",
             "To find the **monomer** from a repeat unit: take the two carbons from inside the brackets and put a **double bond** between them."] },
    { h: "Disposal problems",
      list: ["Addition polymers are **inert** (unreactive) and **don't biodegrade**, so they last for hundreds of years in landfill and pollute the oceans.",
             "**Burning** them can release **toxic gases** (e.g. hydrogen chloride from PVC, and carbon monoxide).",
             "Solutions include reducing use, reusing and recycling."] },
    { h: "Condensation polymers", badge: "Paper 2",
      p: ["In **condensation polymerisation**, a **dicarboxylic acid** (two –COOH groups) reacts with a **diol** (two –OH groups) to make a **polyester** and **water**. A small molecule (water) is lost each time a link forms."],
      eq: ["ethanedioic acid + ethanediol → polyester + water"],
      list: ["The ester links (–COO–) join the monomers in alternating order.", "Draw the repeat unit with one acid part and one diol part joined by an ester link, in brackets with n."] },
    { h: "Biopolyesters", badge: "Paper 2",
      p: ["Some polyesters, called **biopolyesters**, are **biodegradable** – microbes can break them down. This makes disposal less of a problem."] }
  ],
  cards: [
    { q: "What is an addition polymer?", a: "A long molecule made by joining many small monomer molecules (alkenes)." },
    { q: "What are the small molecules that make a polymer called?", a: "Monomers." },
    { q: "What is the monomer of PVC?", a: "Chloroethene (CH₂=CHCl)." },
    { q: "What is PTFE used for?", a: "Non-stick coatings on pans." },
    { q: "How do you find the monomer from a repeat unit?", a: "Take the two carbons from the brackets and put a C=C double bond between them." },
    { q: "Give two problems with disposing of addition polymers.", a: "They are inert and don't biodegrade (landfill); burning them releases toxic gases." },
    { q: "What two types of monomer make a polyester?", a: "A dicarboxylic acid and a diol." },
    { q: "What is the other product in condensation polymerisation?", a: "Water." },
    { q: "What are biopolyesters?", a: "Polyesters that are biodegradable." }
  ],
  quiz: [
    { q: "What is the monomer of poly(propene)?", options: ["Propene", "Propane", "Propanol", "Ethene"], answer: 0, explain: "The monomer must have a C=C double bond." },
    { type: "match", q: "Match each polymer to its use.", pairs: [["Poly(ethene)", "plastic bags"], ["PVC", "window frames"], ["PTFE", "non-stick pans"], ["Poly(propene)", "crates and ropes"]], explain: "Uses depend on properties." },
    { q: "Why do addition polymers last a long time in landfill?", options: ["They are inert and don't biodegrade", "They are toxic", "They are made from crude oil"], answer: 0, explain: "Microbes can't break them down." },
    { type: "tf", q: "Water is made when an addition polymer forms.", answer: false, explain: "Addition polymerisation makes only the polymer. Condensation polymerisation also makes water." },
    { q: "Which pair of monomers makes a polyester?", options: ["A dicarboxylic acid and a diol", "Two alkenes", "An alkane and an alcohol"], answer: 0, explain: "The –COOH and –OH groups link up, losing water." },
    { q: "Which gas can be released by burning PVC?", options: ["Hydrogen chloride", "Oxygen", "Nitrogen", "Hydrogen"], answer: 0, explain: "PVC contains chlorine." },
    { q: "What is the main advantage of biopolyesters?", options: ["They are biodegradable", "They are stronger", "They are cheaper"], answer: 0, explain: "Microbes can break them down." }
  ],
  exam: [
    { q: "Poly(chloroethene) is made from chloroethene, CH₂=CHCl. (a) Name the type of polymerisation. (b) Draw or describe the repeat unit. (c) Give one problem caused by disposing of it.", marks: 4,
      say: "Poly chloroethene is made from chloroethene, C H 2 double bond C H C l. a: Name the type of polymerisation. b: Draw or describe the repeat unit. c: Give one problem caused by disposing of it.",
      points: ["(a) Addition polymerisation", "(b) Two carbons joined by a single bond, with 3 H and 1 Cl", "(b) In brackets, bonds through the brackets, with n", "(c) Not biodegradable / burning releases toxic HCl"],
      model: "(a) Addition. (b) –(CH₂–CHCl)ₙ–: two carbons joined by a single bond, one carrying two H atoms and the other an H and a Cl, inside brackets with bonds extending through each side and n outside. (c) It is not biodegradable, so it stays in landfill; burning it releases toxic hydrogen chloride." },
    { q: "Explain the difference between addition polymerisation and condensation polymerisation.", marks: 3,
      points: ["Addition: monomers with C=C join; only the polymer is formed", "Condensation: monomers with two functional groups (e.g. dicarboxylic acid + diol) react", "A small molecule (water) is also produced"],
      model: "In addition polymerisation, alkene monomers join as the C=C bonds open, and the polymer is the only product. In condensation polymerisation, monomers with two functional groups each, such as a dicarboxylic acid and a diol, react together, and a small molecule such as water is given off each time a link forms." }
  ],
  words: [
    { w: "polymer", syl: "pol-y-mer", say: "pol, ih, mer", def: "A very long molecule made from many monomers." },
    { w: "monomer", syl: "mon-o-mer", say: "mon, oh, mer", def: "A small molecule that joins up to make a polymer.", tip: "**mono** = one, **poly** = many." },
    { w: "polymerisation", syl: "pol-y-mer-i-sa-tion", say: "pol, ih, mer, eye, zay, shun", def: "The process of joining monomers into a polymer." },
    { w: "condensation", syl: "con-den-sa-tion", say: "con, den, say, shun", def: "As in condensation polymer – water is given off." },
    { w: "biodegradable", syl: "bi-o-de-grad-a-ble", say: "bye, oh, dee, gray, duh, bul", def: "Can be broken down by microbes." }
  ]
});

})(window.SUBJECT.parts[1].sections);
