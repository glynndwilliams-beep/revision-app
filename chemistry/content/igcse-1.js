/* Chemistry – Edexcel International GCSE (4CH1). Topic 1: Principles of chemistry, 1(a)–1(i).
   Same format as ks3-1.js, plus: code, group, paper2 (whole topic on Paper 2 only), and note badges. */
(function (secs) {
const G = "1 Principles of chemistry";

/* ---------------------------------------------------------------- 1(a) */
secs.push({
  id: "ig-states", code: "1(a)", group: G, icon: "🧊", title: "States of matter",
  notes: [
    { h: "The three states",
      table: { head: ["", "Solid", "Liquid", "Gas"], rows: [
        ["Arrangement", "Close together, regular lattice", "Close together, random", "Far apart, random"],
        ["Movement", "Vibrate about fixed positions", "Move around each other", "Move quickly in all directions"],
        ["Energy of particles", "Lowest", "More", "Highest"]] },
      diagram: "particles" },
    { h: "Changing state",
      list: ["**Melting** (solid → liquid) and **boiling or evaporating** (liquid → gas) happen when you **heat** a substance. The particles gain energy and the forces between them are overcome.",
             "**Condensing** (gas → liquid) and **freezing** (liquid → solid) happen when you **cool** a substance. The particles lose energy and get closer together.",
             "**Sublimation**: solid → gas directly (e.g. iodine, dry ice)."],
      tip: "While a pure substance is melting or boiling, its temperature stays the same – the energy goes into overcoming the forces between particles, not into making the particles move faster." },
    { h: "Diffusion of gases", badge: "Experiment",
      p: ["Put cotton wool soaked in concentrated **ammonia** solution at one end of a long glass tube, and cotton wool soaked in concentrated **hydrochloric acid** at the other end. Seal both ends.",
          "After a few minutes, a **white ring** of ammonium chloride forms where the gases meet – **nearer the hydrochloric acid end**."],
      eq: ["ammonia + hydrogen chloride → ammonium chloride"],
      p2: ["This shows the particles move randomly and spread out (**diffusion**). Ammonia particles are **lighter** (Mr 17) than hydrogen chloride particles (Mr 36.5), so they move **faster** and travel further before the gases meet."] },
    { h: "Dilution of coloured solutions", badge: "Experiment",
      p: ["Dissolve a crystal of purple **potassium manganate(VII)** in water. Take 1 cm³ of the solution and add it to 9 cm³ of water. Repeat this several times.",
          "The colour gets paler each time but can still be seen after many dilutions. This shows that the crystal must contain a **huge number of very small particles**, which spread out through the water."] },
    { h: "Solutions",
      list: ["**Solvent**: the liquid that does the dissolving (e.g. water).", "**Solute**: the substance that dissolves (e.g. salt).",
             "**Solution**: the mixture formed when a solute dissolves in a solvent.", "**Saturated solution**: a solution in which no more solute can dissolve at that temperature."] },
    { h: "Solubility and solubility curves", badge: "Paper 2",
      p: ["**Solubility** is the maximum mass of solute that dissolves in **100 g of solvent** at a given temperature. It is measured in **g per 100 g of solvent**.",
          "A **solubility curve** is a graph of solubility (up the side) against temperature (along the bottom). For most solids, solubility increases as temperature increases."],
      list: ["To read the solubility at a temperature, go up from the temperature to the curve, then across.",
             "If a saturated solution is cooled, solid crystallises out. Mass of crystals (per 100 g of water) = solubility at the higher temperature − solubility at the lower temperature."],
      tip: "Example: solubility of potassium nitrate is 110 g per 100 g of water at 60 °C and 32 g at 20 °C. Cooling a saturated solution made with 100 g of water from 60 °C to 20 °C gives 110 − 32 = 78 g of crystals." },
    { h: "Measuring solubility", badge: "Practical · Paper 2",
      list: ["Make a saturated solution at a known temperature (stir in solid until no more dissolves; some solid is left over). Filter off the excess solid.",
             "Weigh an empty evaporating basin. Add some of the saturated solution and weigh again.",
             "Heat gently to evaporate all the water, leave to cool, then weigh the basin and dry solid.",
             "Mass of water = mass of solution − mass of dry solid.",
             "Solubility = (mass of solid ÷ mass of water) × 100, in g per 100 g of water."] }
  ],
  cards: [
    { q: "Which state has particles with the most energy?", a: "Gas." },
    { q: "Describe the arrangement and movement of particles in a liquid.", a: "Close together, randomly arranged, moving around each other." },
    { q: "What happens to the temperature of a pure substance while it melts?", a: "It stays constant – the energy is used to overcome the forces between particles." },
    { q: "In the ammonia and hydrogen chloride tube experiment, where does the white ring form?", a: "Nearer the hydrochloric acid end, because ammonia particles are lighter and move faster." },
    { q: "What is the white solid formed when ammonia and hydrogen chloride meet?", a: "Ammonium chloride." },
    { q: "What does the dilution of potassium manganate(VII) show?", a: "There are a huge number of very small particles in the crystal." },
    { q: "What is a saturated solution?", a: "A solution in which no more solute can dissolve at that temperature." },
    { q: "What are the units of solubility?", a: "g per 100 g of solvent." },
    { q: "How do you work out the mass of crystals formed when a saturated solution is cooled?", a: "Solubility at the higher temperature − solubility at the lower temperature (per 100 g of water)." },
    { q: "In the solubility practical, how do you find the mass of water?", a: "Mass of solution − mass of dry solid left after evaporating." }
  ],
  quiz: [
    { q: "What is the name of the change from gas to liquid?", options: ["Condensing", "Evaporating", "Sublimation", "Freezing"], answer: 0, explain: "Condensing happens when a gas is cooled." },
    { q: "Why does the white ring form nearer the hydrochloric acid end of the tube?", options: ["Ammonia particles are lighter, so they move faster", "Hydrogen chloride particles are lighter", "Ammonia is a liquid", "The acid end is warmer"], answer: 0,
      explain: "Ammonia has Mr 17 and hydrogen chloride has Mr 36.5. Lighter particles move faster, so ammonia travels further." },
    { q: "In which state do particles vibrate about fixed positions?", options: ["Solid", "Liquid", "Gas"], answer: 0, explain: "Solid particles are held in a lattice." },
    { type: "match", q: "Match each term to its meaning.", pairs: [["Solute", "substance that dissolves"], ["Solvent", "liquid that dissolves it"], ["Saturated", "no more can dissolve"], ["Solubility", "g per 100 g of solvent"]],
      explain: "Solubility is measured at a particular temperature." },
    { type: "tf", q: "The temperature of pure water keeps rising while it is boiling.", answer: false, explain: "The temperature stays at 100 °C while it boils. The energy is used to overcome the forces between particles." },
    { q: "The solubility of a salt is 40 g per 100 g of water at 70 °C and 15 g at 20 °C. A saturated solution in 100 g of water is cooled from 70 °C to 20 °C. What mass of crystals forms?", options: ["25 g", "55 g", "40 g", "15 g"], answer: 0,
      explain: "40 − 15 = 25 g." },
    { q: "In the solubility practical, 30.0 g of saturated solution leaves 6.0 g of dry solid. What is the solubility?", options: ["25 g per 100 g of water", "20 g per 100 g of water", "6 g per 100 g of water", "500 g per 100 g of water"], answer: 0,
      explain: "Mass of water = 30.0 − 6.0 = 24.0 g. Solubility = 6.0 ÷ 24.0 × 100 = 25 g per 100 g of water." },
    { q: "What does the dilution experiment with potassium manganate(VII) show?", options: ["Particles are very small and there are lots of them", "Particles get bigger in water", "Water particles are purple"], answer: 0,
      explain: "Even after many dilutions there are enough particles to see the colour." },
    { q: "What happens to most solids' solubility as temperature increases?", options: ["It increases", "It decreases", "It stays the same"], answer: 0, explain: "Most solubility curves slope upwards." },
    { type: "tf", q: "Sublimation is when a solid turns directly into a gas.", answer: true, explain: "Iodine and solid carbon dioxide (dry ice) sublime." }
  ],
  exam: [
    { q: "Describe what happens to the arrangement, movement and energy of the particles when a solid melts.", marks: 3,
      points: ["Particles gain (kinetic) energy", "They vibrate more and break free from their fixed positions", "They stay close together but become randomly arranged and can move around each other"],
      model: "When the solid is heated the particles gain energy and vibrate more. At the melting point they have enough energy to overcome the forces holding them in fixed positions. They stay close together but become randomly arranged and can move around each other." },
    { q: "In the ammonia and hydrogen chloride diffusion experiment, a white ring forms in the tube. Name the white solid and explain why it forms nearer one end.", marks: 3,
      points: ["Ammonium chloride", "Ammonia particles have a lower relative mass (are lighter)", "So they move (diffuse) faster and travel further, so the ring forms nearer the hydrochloric acid end"],
      model: "The white solid is ammonium chloride. Ammonia molecules are lighter than hydrogen chloride molecules, so they diffuse faster and travel further along the tube. The ring forms nearer the hydrochloric acid end." },
    { q: "Describe how you could find the solubility of potassium chloride in water at 25 °C.", marks: 4,
      points: ["Make a saturated solution at 25 °C (excess solid left) and filter off excess", "Weigh an evaporating basin, add the solution and weigh again", "Evaporate the water and weigh the dry solid", "Mass of water = solution − solid; solubility = mass of solid ÷ mass of water × 100"],
      model: "Stir potassium chloride into water at 25 °C until no more dissolves, then filter off the excess solid. Weigh an empty evaporating basin, add some of the solution and weigh again. Evaporate all the water and weigh the basin with the dry solid. Mass of water = mass of solution − mass of solid. Solubility = mass of solid ÷ mass of water × 100 g per 100 g of water." }
  ],
  words: [
    { w: "saturated", syl: "sat-u-rat-ed", say: "sat, chuh, ray, tid", def: "A solution that can't dissolve any more solute." },
    { w: "solubility", syl: "sol-u-bil-i-ty", say: "sol, you, bil, ih, tee", def: "How much solute dissolves in 100 g of solvent." },
    { w: "manganate", syl: "man-ga-nate", say: "man, guh, nate", def: "As in potassium manganate(VII) – a purple compound." },
    { w: "ammonium", syl: "am-mo-ni-um", say: "uh, moe, nee, um", def: "The ion NH₄⁺, found in ammonium chloride.", tip: "Double **mm**." },
    { w: "interconversion", syl: "in-ter-con-ver-sion", say: "in, ter, con, ver, shun", def: "Changing from one state to another." }
  ]
});

/* ---------------------------------------------------------------- 1(b) */
secs.push({
  id: "ig-ecm", code: "1(b)", group: G, icon: "🧪", title: "Elements, compounds and mixtures",
  notes: [
    { h: "Classifying substances",
      list: ["**Element**: made of only one type of atom (e.g. iron, oxygen).", "**Compound**: two or more elements **chemically combined** in fixed proportions (e.g. water, sodium chloride).",
             "**Mixture**: two or more substances **not chemically combined**; they can be separated by physical methods (e.g. air, sea water)."],
      diagram: "ecm" },
    { h: "Pure substances",
      p: ["A **pure** substance has a **fixed (sharp) melting point and boiling point**. A mixture usually melts or boils **over a range** of temperatures."],
      tip: "Pure water melts at exactly 0 °C and boils at exactly 100 °C." },
    { h: "Separating mixtures",
      table: { head: ["Method", "Separates…", "Example"], rows: [
        ["Filtration", "an insoluble solid from a liquid", "sand from water"],
        ["Crystallisation", "a soluble solid from its solution", "copper(II) sulfate crystals from solution"],
        ["Simple distillation", "a solvent (liquid) from a solution", "pure water from sea water"],
        ["Fractional distillation", "liquids with different boiling points", "ethanol from water; crude oil"],
        ["Paper chromatography", "dissolved substances, e.g. dyes", "the colours in an ink"]] } },
    { h: "Crystallisation",
      list: ["Heat the solution to evaporate some of the solvent until it is nearly saturated (crystals start to form on a cold glass rod dipped in it).",
             "Leave it to cool. Crystals form as the solubility falls.", "Filter off the crystals, wash with a little cold water, and dry between filter papers."] },
    { h: "Distillation",
      list: ["**Simple distillation**: heat the solution; the solvent boils, the vapour is cooled in a **condenser** and collected as the **distillate**.",
             "**Fractional distillation**: a **fractionating column** is placed above the flask. The liquid with the **lowest boiling point** reaches the top first and is collected first."] },
    { h: "Paper chromatography", badge: "Practical",
      diagram: "chrom",
      list: ["Draw a **pencil** baseline and spot the inks on it. Place the paper in a solvent with the baseline **above** the solvent level.",
             "The solvent (the **mobile phase**) moves up the paper (the **stationary phase**). Each substance moves a different distance, depending on its solubility in the solvent and how strongly it sticks to the paper.",
             "A **pure** substance gives **one spot**. A mixture gives **several spots**.",
             "If two spots are at the same height (in the same solvent), they are probably the same substance."] },
    { h: "Rf values",
      eq: ["Rf = distance moved by the substance ÷ distance moved by the solvent"],
      list: ["Measure both distances from the **baseline**.", "Rf is always less than 1.", "Compare Rf values with known substances (in the same solvent) to identify components."],
      tip: "Example: a spot moves 3.6 cm while the solvent front moves 9.0 cm. Rf = 3.6 ÷ 9.0 = 0.40." }
  ],
  cards: [
    { q: "What is a compound?", a: "Two or more elements chemically combined in fixed proportions." },
    { q: "How can you tell from melting points whether a substance is pure?", a: "A pure substance has a sharp, fixed melting point. A mixture melts over a range of temperatures." },
    { q: "Which method separates an insoluble solid from a liquid?", a: "Filtration." },
    { q: "Which method separates liquids with different boiling points?", a: "Fractional distillation." },
    { q: "What does the condenser do in distillation?", a: "Cools the vapour so it condenses back into a liquid." },
    { q: "How is Rf calculated?", a: "Distance moved by the substance ÷ distance moved by the solvent (both from the baseline)." },
    { q: "Why is the chromatography baseline drawn in pencil?", a: "Pencil (graphite) doesn't dissolve in the solvent, so it won't move up the paper." },
    { q: "How many spots does a pure substance give in chromatography?", a: "One." },
    { q: "In chromatography, what are the mobile and stationary phases?", a: "Mobile phase = the solvent. Stationary phase = the paper." },
    { q: "How do you know when to stop heating in crystallisation?", a: "When crystals form on a cold glass rod dipped into the solution." }
  ],
  quiz: [
    { q: "Which of these is a mixture?", options: ["Air", "Water", "Sodium chloride", "Oxygen"], answer: 0, explain: "Air contains several gases that are not chemically combined." },
    { q: "A solid melts between 112 °C and 118 °C. What does this show?", options: ["It is impure", "It is pure", "It is an element"], answer: 0, explain: "Pure substances melt at one fixed temperature." },
    { q: "A spot travels 4.5 cm and the solvent front travels 7.5 cm. What is the Rf value?", options: ["0.60", "1.67", "3.0", "0.45"], answer: 0, explain: "Rf = 4.5 ÷ 7.5 = 0.60." },
    { type: "match", q: "Match each mixture to the best separation method.", pairs: [["Sand and water", "filtration"], ["Pure water from sea water", "simple distillation"], ["Ethanol and water", "fractional distillation"], ["Dyes in ink", "chromatography"]],
      explain: "Choose the method based on what you want to get out." },
    { type: "tf", q: "An Rf value can be greater than 1.", answer: false, explain: "A substance can't move further than the solvent, so Rf is always less than 1." },
    { q: "In fractional distillation, which liquid is collected first?", options: ["The one with the lowest boiling point", "The one with the highest boiling point", "The densest one"], answer: 0, explain: "It boils first and reaches the top of the column first." },
    { q: "Why must the baseline be above the solvent?", options: ["So the spots don't dissolve into the solvent in the beaker", "So the paper stays dry", "To make the solvent move faster"], answer: 0, explain: "Otherwise the samples would wash off into the solvent." },
    { q: "An ink gives three spots. What does this tell you?", options: ["It is a mixture of at least three substances", "It is pure", "It is an element"], answer: 0, explain: "Each spot is a different substance." },
    { q: "How do you separate copper(II) sulfate crystals from its solution?", options: ["Crystallisation", "Filtration only", "Chromatography", "Fractional distillation"], answer: 0, explain: "Evaporate some water, then cool so crystals form." },
    { type: "tf", q: "In chromatography, the paper is the stationary phase.", answer: true, explain: "The solvent is the mobile phase." }
  ],
  exam: [
    { q: "A student uses paper chromatography to find which dyes are in a food colouring, X. Describe how to carry out the experiment and how to use the results.", marks: 5,
      points: ["Draw a pencil baseline and spot X (and known dyes) on it", "Stand the paper in a solvent with the baseline above the solvent level", "Leave until the solvent has nearly reached the top; mark the solvent front", "Compare the heights (Rf values) of the spots of X with the known dyes", "Spots at the same height/Rf show the same dye; number of spots = number of dyes"],
      model: "Draw a baseline in pencil and put a spot of X and of each known dye on it. Stand the paper in a beaker of solvent, with the baseline above the solvent, and cover it. When the solvent is near the top, remove the paper and mark the solvent front. Work out the Rf values. Any spot from X at the same height (same Rf) as a known dye is that dye. The number of spots shows how many dyes are in X." },
    { q: "Explain how the melting point of a solid can be used to decide whether it is pure.", marks: 2,
      points: ["A pure substance melts at a sharp/fixed temperature (matching the data book value)", "An impure substance melts over a range of temperatures (usually lower)"],
      model: "Measure the melting point. A pure substance melts at a sharp, fixed temperature that matches its known value. An impure substance melts over a range of temperatures, usually lower than the pure value." },
    { q: "Describe how to obtain pure water from salt solution in the laboratory.", marks: 3,
      points: ["Heat the solution so the water boils/evaporates", "The steam is cooled in a condenser and condenses", "The pure water (distillate) is collected; the salt stays in the flask"],
      model: "Use simple distillation. Heat the salt solution so the water boils. The steam passes into a water-cooled condenser where it condenses back to liquid water, which is collected. The salt remains in the flask." }
  ],
  words: [
    { w: "chromatography", syl: "chro-ma-tog-ra-phy", say: "crow, ma, tog, ruh, fee", def: "Separating dissolved substances using a solvent moving through paper." },
    { w: "fractional", syl: "frac-tion-al", say: "frak, shun, ul", def: "As in fractional distillation – separating liquids with different boiling points." },
    { w: "stationary", syl: "sta-tion-ar-y", say: "stay, shun, uh, ree", def: "Not moving. The paper is the stationary phase.", tip: "st**a**tionar**y** (still) – not ‘stationery’ (paper and pens)." },
    { w: "condenser", syl: "con-dens-er", say: "con, den, ser", def: "A cooled tube that turns vapour back into liquid." },
    { w: "distillate", syl: "dis-til-late", say: "dis, till, ate", def: "The liquid collected after distillation." }
  ]
});

/* ---------------------------------------------------------------- 1(c) */
secs.push({
  id: "ig-atoms", code: "1(c)", group: G, icon: "⚛️", title: "Atomic structure",
  notes: [
    { h: "Atoms and molecules",
      list: ["An **atom** is the smallest particle of an element that can take part in a chemical reaction.", "A **molecule** is two or more atoms chemically bonded together (e.g. O₂, H₂O)."] },
    { h: "Inside an atom",
      table: { head: ["Particle", "Where", "Relative mass", "Relative charge"], rows: [
        ["Proton", "Nucleus", "1", "+1"], ["Neutron", "Nucleus", "1", "0"], ["Electron", "Shells around the nucleus", "1/1836 (almost 0)", "−1"]] },
      p2: ["Atoms have **no overall charge** because the number of protons equals the number of electrons. Almost all the mass is in the tiny **nucleus**."] },
    { h: "Atomic number and mass number",
      list: ["**Atomic number** (proton number) = the number of **protons**. Every atom of an element has the same atomic number.",
             "**Mass number** = the number of **protons + neutrons**.", "Number of neutrons = mass number − atomic number."],
      tip: "Sodium-23 has atomic number 11 and mass number 23: 11 protons, 11 electrons and 23 − 11 = 12 neutrons." },
    { h: "Isotopes",
      p: ["**Isotopes** are atoms of the same element with the **same number of protons** but **different numbers of neutrons** (so different mass numbers).",
          "Example: chlorine-35 (17 protons, 18 neutrons) and chlorine-37 (17 protons, 20 neutrons). Isotopes have the same chemical properties because they have the same electron arrangement."] },
    { h: "Relative atomic mass (Ar)",
      p: ["The **relative atomic mass** is the **weighted average mass** of the atoms of an element, compared with 1/12 of the mass of an atom of carbon-12. It takes account of how much of each isotope there is."],
      eq: ["Ar = (mass₁ × %₁ + mass₂ × %₂) ÷ 100"],
      tip: "Chlorine is 75% chlorine-35 and 25% chlorine-37. Ar = (35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5",
      say: "Relative atomic mass, A r. It is the weighted average mass of the atoms of an element, compared with one twelfth of the mass of an atom of carbon 12. It takes account of how much of each isotope there is. To calculate it: multiply each isotope's mass by its percentage, add them up, and divide by 100. Example: chlorine is 75 percent chlorine 35 and 25 percent chlorine 37. A r equals 35 times 75, plus 37 times 25, divided by 100, which is 35.5." }
  ],
  cards: [
    { q: "What are the relative mass and charge of a proton?", a: "Mass 1, charge +1." },
    { q: "What are the relative mass and charge of a neutron?", a: "Mass 1, charge 0." },
    { q: "What are the relative mass and charge of an electron?", a: "Mass 1/1836 (almost 0), charge −1." },
    { q: "What is the atomic number?", a: "The number of protons in an atom." },
    { q: "What is the mass number?", a: "The number of protons + neutrons." },
    { q: "What are isotopes?", a: "Atoms of the same element with the same number of protons but different numbers of neutrons." },
    { q: "Why do isotopes have the same chemical properties?", a: "They have the same number of electrons (same electron arrangement)." },
    { q: "Define relative atomic mass.", a: "The weighted average mass of an element's atoms compared with 1/12 of the mass of a carbon-12 atom." },
    { q: "Why are atoms neutral?", a: "They have equal numbers of protons and electrons." },
    { q: "How many neutrons are in an atom with atomic number 13 and mass number 27?", a: "27 − 13 = 14 neutrons." }
  ],
  quiz: [
    { q: "Where are neutrons found?", options: ["In the nucleus", "In the shells", "Between atoms"], answer: 0, explain: "Protons and neutrons are in the nucleus; electrons are in shells." },
    { q: "An atom has 19 protons and 20 neutrons. What is its mass number?", options: ["39", "19", "20", "1"], answer: 0, explain: "Mass number = protons + neutrons = 39." },
    { q: "How many electrons does an atom with atomic number 16 have?", options: ["16", "32", "8", "6"], answer: 0, explain: "In an atom, electrons = protons = atomic number." },
    { type: "match", q: "Match each particle to its relative charge.", pairs: [["Proton", "+1"], ["Neutron", "0"], ["Electron", "−1"]], explain: "Neutrons are neutral." },
    { q: "Which pair are isotopes?", options: ["Carbon-12 and carbon-14", "Carbon-12 and nitrogen-14", "Oxygen-16 and nitrogen-16"], answer: 0, explain: "Same element (same protons), different numbers of neutrons." },
    { q: "Boron is 20% boron-10 and 80% boron-11. What is its Ar?", options: ["10.8", "10.5", "10.2", "11.0"], answer: 0, explain: "(10 × 20 + 11 × 80) ÷ 100 = (200 + 880) ÷ 100 = 10.8." },
    { type: "tf", q: "Isotopes of an element have different chemical properties.", answer: false, explain: "They have the same electron arrangement, so they react the same way." },
    { q: "What is the relative mass of an electron?", options: ["1/1836", "1", "0.5", "1836"], answer: 0, explain: "Electrons are about 1836 times lighter than protons." },
    { q: "What does the atomic number tell you?", options: ["The number of protons", "The number of neutrons", "Protons + neutrons"], answer: 0, explain: "It is also called the proton number." },
    { q: "Ar is compared with 1/12 of the mass of which atom?", options: ["Carbon-12", "Hydrogen-1", "Oxygen-16"], answer: 0, explain: "Carbon-12 is the standard." }
  ],
  exam: [
    { q: "Copper has two isotopes: copper-63 (69%) and copper-65 (31%). (a) State what is meant by isotopes. (b) Calculate the relative atomic mass of copper to one decimal place.", marks: 4,
      points: ["(a) Atoms of the same element / same number of protons", "(a) Different numbers of neutrons", "(b) (63 × 69 + 65 × 31) ÷ 100", "(b) = 63.6"],
      model: "(a) Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. (b) Ar = (63 × 69 + 65 × 31) ÷ 100 = (4347 + 2015) ÷ 100 = 63.62 = 63.6." },
    { q: "An atom of aluminium is represented as aluminium-27, with atomic number 13. Give the numbers of protons, neutrons and electrons in this atom.", marks: 3,
      points: ["13 protons", "14 neutrons", "13 electrons"],
      model: "Protons = 13 (atomic number). Neutrons = 27 − 13 = 14. Electrons = 13 (same as protons, because the atom is neutral)." },
    { q: "Explain why an atom has no overall charge.", marks: 2,
      points: ["Number of protons = number of electrons", "Charges (+1 and −1) cancel out; neutrons have no charge"],
      model: "An atom has the same number of protons (charge +1) as electrons (charge −1), so the charges cancel. Neutrons have no charge." }
  ],
  words: [
    { w: "nucleus", syl: "nu-cle-us", say: "new, klee, us", def: "The centre of an atom, containing protons and neutrons." },
    { w: "proton", syl: "pro-ton", say: "pro, ton", def: "A positive particle in the nucleus." },
    { w: "neutron", syl: "neu-tron", say: "new, tron", def: "A neutral particle in the nucleus.", tip: "Starts with **neu** like ‘neutral’." },
    { w: "electron", syl: "e-lec-tron", say: "ee, lek, tron", def: "A negative particle in the shells around the nucleus." },
    { w: "isotope", syl: "i-so-tope", say: "eye, so, tope", def: "Atoms of an element with different numbers of neutrons." }
  ]
});

/* ---------------------------------------------------------------- 1(d) */
secs.push({
  id: "ig-pt", code: "1(d)", group: G, icon: "📋", title: "The Periodic Table",
  notes: [
    { h: "How it is arranged",
      list: ["Elements are arranged in order of **atomic number**.", "**Groups** are the vertical columns. **Periods** are the horizontal rows.",
             "**Metals** are on the left and in the middle; **non-metals** are on the right."],
      diagram: "pt" },
    { h: "Electronic configurations",
      p: ["Electrons fill shells from the inside: **2** in the first shell, then **8**, then **8** (for the first 20 elements)."],
      list: ["Sodium (11): **2.8.1**", "Chlorine (17): **2.8.7**", "Argon (18): **2.8.8**", "Calcium (20): **2.8.8.2**"],
      diagram: "shells" },
    { h: "Linking configuration to position",
      list: ["**Group number** = number of electrons in the **outer shell** (Group 0 has a full outer shell).",
             "**Period number** = number of **occupied shells**.",
             "Example: 2.8.3 → 3 shells, 3 outer electrons → Period 3, Group 3 (aluminium)."] },
    { h: "Metals or non-metals?",
      list: ["**Electrical conductivity**: metals conduct electricity; most non-metals don't (graphite is an exception).",
             "**Acid–base character of oxides**: metal oxides are **basic** (they neutralise acids; soluble ones make alkaline solutions). Non-metal oxides are usually **acidic** (e.g. carbon dioxide and sulfur dioxide make acidic solutions)."] },
    { h: "Why groups behave alike",
      p: ["Elements in the same group have the **same number of outer electrons**. Chemical reactions involve the outer electrons, so elements in a group have **similar chemical properties**.",
          "**Noble gases** (Group 0) have a **full outer shell**, which is very stable. They don't need to lose, gain or share electrons, so they are **unreactive**."] }
  ],
  cards: [
    { q: "In what order are elements arranged in the Periodic Table?", a: "Increasing atomic number." },
    { q: "What is the electronic configuration of sodium?", a: "2.8.1" },
    { q: "What is the electronic configuration of calcium?", a: "2.8.8.2" },
    { q: "How does the group number relate to electrons?", a: "Group number = number of outer-shell electrons." },
    { q: "How does the period number relate to electrons?", a: "Period number = number of occupied shells." },
    { q: "Are metal oxides acidic or basic?", a: "Basic." },
    { q: "Are non-metal oxides acidic or basic?", a: "Usually acidic." },
    { q: "Why do elements in the same group have similar chemical properties?", a: "They have the same number of outer-shell electrons." },
    { q: "Why are noble gases unreactive?", a: "They have a full outer shell, which is stable, so they don't lose, gain or share electrons." },
    { q: "Which element has the configuration 2.8.6?", a: "Sulfur (atomic number 16)." }
  ],
  quiz: [
    { q: "What is the electronic configuration of magnesium (atomic number 12)?", options: ["2.8.2", "2.10", "2.2.8", "8.2.2"], answer: 0, explain: "2 + 8 + 2 = 12." },
    { q: "An element has configuration 2.8.5. Which group and period is it in?", options: ["Group 5, Period 3", "Group 3, Period 5", "Group 5, Period 2", "Group 8, Period 3"], answer: 0, explain: "5 outer electrons → Group 5. 3 shells → Period 3. It is phosphorus." },
    { q: "Sulfur dioxide dissolves in water to make an acidic solution. What does this suggest about sulfur?", options: ["It is a non-metal", "It is a metal", "It is a noble gas"], answer: 0, explain: "Non-metal oxides are acidic." },
    { type: "tf", q: "Elements in the same period have similar chemical properties.", answer: false, explain: "It's elements in the same **group** that are similar, because they have the same number of outer electrons." },
    { q: "Why don't the noble gases react readily?", options: ["They have full outer shells", "They have no electrons", "They are metals", "Their atoms are too big"], answer: 0, explain: "A full outer shell is stable." },
    { type: "match", q: "Match each element to its electronic configuration.", pairs: [["Lithium", "2.1"], ["Oxygen", "2.6"], ["Argon", "2.8.8"], ["Potassium", "2.8.8.1"]], explain: "Count the electrons into shells of 2, 8, 8." },
    { q: "How many outer electrons does an element in Group 7 have?", options: ["7", "1", "8", "17"], answer: 0, explain: "Group number = outer electrons." },
    { q: "Which test would show an element is a metal?", options: ["It conducts electricity", "It has a low melting point", "Its oxide is acidic"], answer: 0, explain: "Metals conduct electricity. Their oxides are basic." },
    { q: "How many shells does chlorine (2.8.7) have?", options: ["3", "7", "17", "2"], answer: 0, explain: "Three numbers → three shells → Period 3." },
    { q: "Where are the non-metals in the Periodic Table?", options: ["On the right", "On the left", "In the middle block"], answer: 0, explain: "Metals are on the left and in the middle." }
  ],
  exam: [
    { q: "Potassium has atomic number 19. (a) Give its electronic configuration. (b) Explain how this shows its position in the Periodic Table.", marks: 3,
      points: ["(a) 2.8.8.1", "(b) 1 outer electron, so Group 1", "(b) 4 occupied shells, so Period 4"],
      model: "(a) 2.8.8.1. (b) It has one electron in its outer shell, so it is in Group 1. It has four occupied shells, so it is in Period 4." },
    { q: "Explain why lithium, sodium and potassium have similar chemical reactions.", marks: 2,
      points: ["They all have 1 electron in the outer shell", "Reactions involve the outer electrons (they all lose 1 electron)"],
      model: "They are all in Group 1, so they all have one electron in their outer shell. Chemical reactions involve outer electrons – they all lose that one electron – so they react in similar ways." },
    { q: "Element X conducts electricity and its oxide reacts with hydrochloric acid to form a salt and water. Is X a metal or a non-metal? Explain.", marks: 2,
      points: ["Metal", "It conducts electricity and its oxide is basic (neutralises acid)"],
      model: "X is a metal. It conducts electricity, and its oxide is basic because it neutralises hydrochloric acid to make a salt and water." }
  ],
  words: [
    { w: "configuration", syl: "con-fig-u-ra-tion", say: "con, fig, you, ray, shun", def: "The arrangement of electrons in shells, e.g. 2.8.1." },
    { w: "periodic", syl: "pe-ri-od-ic", say: "peer, ee, odd, ick", def: "As in the Periodic Table." },
    { w: "noble", syl: "no-ble", say: "no, bul", def: "As in noble gases – the unreactive Group 0." },
    { w: "electronic", syl: "e-lec-tron-ic", say: "ee, lek, tron, ick", def: "To do with electrons." },
    { w: "acidic", syl: "a-cid-ic", say: "uh, sid, ick", def: "Having the properties of an acid." }
  ]
});

/* ---------------------------------------------------------------- 1(e) */
secs.push({
  id: "ig-moles", code: "1(e)", group: G, icon: "🧮", title: "Formulae, equations and calculations",
  notes: [
    { h: "Balanced equations and state symbols",
      p: ["A balanced equation has the same number of each type of atom on both sides. Only change the **big numbers in front** – never the small numbers in a formula."],
      eq: ["2H₂(g) + O₂(g) → 2H₂O(l)"],
      list: ["State symbols: (s) solid, (l) liquid, (g) gas, (aq) aqueous – dissolved in water."],
      say: "Balanced equations and state symbols. A balanced equation has the same number of each type of atom on both sides. Only change the big numbers in front, never the small numbers in a formula. Example: 2 H 2 gas, plus O 2 gas, goes to 2 H 2 O liquid. State symbols: s solid, l liquid, g gas, and a q, aqueous, which means dissolved in water." },
    { h: "Relative formula mass (Mr)",
      p: ["Add up the **Ar** values of all the atoms in the formula."],
      list: ["Mr of H₂O = (2 × 1) + 16 = **18**", "Mr of CaCO₃ = 40 + 12 + (3 × 16) = **100**", "Mr of Mg(OH)₂ = 24 + 2 × (16 + 1) = **58**"] },
    { h: "The mole",
      p: ["The **mole** (mol) is the unit for **amount of substance**. One mole of a substance has a mass in grams equal to its Ar or Mr."],
      eq: ["moles = mass (g) ÷ Mr"],
      tip: "Rearrange with a triangle: mass = moles × Mr; Mr = mass ÷ moles. Example: 8.8 g of CO₂ (Mr 44) = 8.8 ÷ 44 = 0.20 mol." },
    { h: "Reacting masses",
      list: ["1. Work out the **moles** of the substance you know the mass of.", "2. Use the **ratio** from the balanced equation to find the moles of the substance you want.", "3. Convert back to **mass** (moles × Mr)."],
      tip: "Example: what mass of magnesium oxide forms from 6.0 g of magnesium? 2Mg + O₂ → 2MgO. Moles of Mg = 6.0 ÷ 24 = 0.25 mol. Ratio Mg : MgO = 2 : 2, so 0.25 mol MgO. Mass = 0.25 × 40 = 10 g.",
      say: "Reacting masses. Step 1: work out the moles of the substance you know the mass of. Step 2: use the ratio from the balanced equation to find the moles of the substance you want. Step 3: convert back to mass, by multiplying moles by M r. Example: what mass of magnesium oxide forms from 6 grams of magnesium? 2 magnesium plus oxygen gives 2 magnesium oxide. Moles of magnesium equals 6 divided by 24, which is 0.25 moles. The ratio is 2 to 2, so 0.25 moles of magnesium oxide. Mass equals 0.25 times 40, which is 10 grams." },
    { h: "Percentage yield",
      eq: ["% yield = (actual yield ÷ theoretical yield) × 100"],
      p2: ["Yields are less than 100% because some product is lost (e.g. when filtering), the reaction may not go to completion, or there are side reactions."] },
    { h: "Empirical and molecular formulae",
      list: ["**Empirical formula**: the **simplest whole-number ratio** of atoms of each element (e.g. CH₂).", "**Molecular formula**: the **actual number** of atoms of each element in a molecule (e.g. C₄H₈)."],
      p2: ["To find an empirical formula: divide the mass (or %) of each element by its Ar, then divide by the smallest answer to get the ratio.",
           "To find the molecular formula: Mr ÷ (mass of the empirical formula) = the number to multiply the empirical formula by."],
      tip: "Example: 2.4 g of carbon combines with 0.6 g of hydrogen. C: 2.4 ÷ 12 = 0.2. H: 0.6 ÷ 1 = 0.6. Ratio 0.2 : 0.6 = 1 : 3, so the empirical formula is CH₃. If Mr = 30, then 30 ÷ 15 = 2, so the molecular formula is C₂H₆." },
    { h: "Finding formulae by experiment", badge: "Practical",
      list: ["**Metal oxide by combustion**: weigh a crucible + lid, add magnesium ribbon, weigh. Heat strongly, lifting the lid now and then to let air in (but keep the smoke in). When it stops glowing, cool and reweigh. Mass of oxygen = final mass − mass of magnesium. Then work out the empirical formula.",
             "**Metal oxide by reduction**: heat copper(II) oxide in a stream of hydrogen or methane gas; the mass lost is the oxygen removed.",
             "**Water of crystallisation**: weigh a hydrated salt (e.g. hydrated copper(II) sulfate), heat until the mass stops changing, and reweigh. Mass lost = water. Find the ratio of moles of salt : moles of water."] },
    { h: "Concentration of solutions", badge: "Paper 2",
      eq: ["concentration (mol/dm³) = moles ÷ volume (dm³)"],
      list: ["1 dm³ = 1000 cm³, so divide cm³ by 1000 to get dm³.", "Concentration in g/dm³ = mol/dm³ × Mr."],
      tip: "Example: 0.050 mol of sodium hydroxide in 250 cm³. Volume = 0.250 dm³. Concentration = 0.050 ÷ 0.250 = 0.20 mol/dm³." },
    { h: "Gas volumes", badge: "Paper 2",
      p: ["One mole of **any gas** occupies **24 dm³ (24 000 cm³)** at room temperature and pressure (rtp)."],
      eq: ["moles of gas = volume (dm³) ÷ 24"],
      tip: "Example: 0.10 mol of hydrogen has a volume of 0.10 × 24 = 2.4 dm³ (2400 cm³) at rtp." }
  ],
  cards: [
    { q: "How do you calculate the Mr of a compound?", a: "Add up the Ar values of all the atoms in its formula." },
    { q: "What is the Mr of CO₂? (C = 12, O = 16)", a: "12 + 16 + 16 = 44." },
    { q: "What is the equation linking moles, mass and Mr?", a: "moles = mass ÷ Mr" },
    { q: "How do you calculate percentage yield?", a: "(actual yield ÷ theoretical yield) × 100" },
    { q: "Give two reasons why percentage yield is less than 100%.", a: "Product lost during separation, reaction incomplete, side reactions." },
    { q: "What is an empirical formula?", a: "The simplest whole-number ratio of atoms of each element in a compound." },
    { q: "What is a molecular formula?", a: "The actual number of atoms of each element in a molecule." },
    { q: "How do you work out concentration in mol/dm³?", a: "moles ÷ volume in dm³" },
    { q: "How do you convert cm³ to dm³?", a: "Divide by 1000." },
    { q: "What volume does one mole of any gas occupy at rtp?", a: "24 dm³ (24 000 cm³)." },
    { q: "In the magnesium oxide experiment, why lift the lid occasionally?", a: "To let oxygen (air) in, while keeping the magnesium oxide smoke in." },
    { q: "What does a big number in front of a formula mean, e.g. 3H₂O?", a: "Three molecules (or moles) of that substance." }
  ],
  quiz: [
    { q: "What is the Mr of calcium carbonate, CaCO₃? (Ca = 40, C = 12, O = 16)", options: ["100", "68", "84", "56"], answer: 0, explain: "40 + 12 + (3 × 16) = 100." },
    { q: "How many moles are in 12 g of magnesium? (Mg = 24)", options: ["0.5", "2", "288", "12"], answer: 0, explain: "12 ÷ 24 = 0.5 mol." },
    { q: "What is the mass of 0.25 mol of NaOH? (Mr = 40)", options: ["10 g", "160 g", "0.00625 g", "40 g"], answer: 0, explain: "mass = moles × Mr = 0.25 × 40 = 10 g." },
    { q: "The theoretical yield is 20 g but only 15 g is made. What is the percentage yield?", options: ["75%", "133%", "25%", "15%"], answer: 0, explain: "15 ÷ 20 × 100 = 75%." },
    { q: "What is the empirical formula of C₆H₁₂O₆?", options: ["CH₂O", "C₃H₆O₃", "C₆H₁₂O₆", "CHO"], answer: 0, explain: "Divide each by 6: C₁H₂O₁." },
    { q: "What is the concentration of 0.10 mol of HCl in 500 cm³?", options: ["0.20 mol/dm³", "0.05 mol/dm³", "50 mol/dm³", "0.10 mol/dm³"], answer: 0, explain: "500 cm³ = 0.500 dm³. 0.10 ÷ 0.500 = 0.20 mol/dm³." },
    { q: "What volume does 0.5 mol of carbon dioxide occupy at rtp?", options: ["12 dm³", "48 dm³", "24 dm³", "0.5 dm³"], answer: 0, explain: "0.5 × 24 = 12 dm³." },
    { type: "tf", q: "To balance an equation, you can change the small numbers in a formula.", answer: false, explain: "Never change formulae. Only add big numbers in front." },
    { type: "match", q: "Match each state symbol to its meaning.", pairs: [["(s)", "solid"], ["(l)", "liquid"], ["(g)", "gas"], ["(aq)", "dissolved in water"]], explain: "aq stands for aqueous." },
    { q: "A compound has the empirical formula CH₂ and Mr = 56. What is its molecular formula?", options: ["C₄H₈", "C₂H₄", "CH₂", "C₅H₁₀"], answer: 0, explain: "Mass of CH₂ = 14. 56 ÷ 14 = 4, so C₄H₈." },
    { q: "What is Mr of Mg(OH)₂? (Mg = 24, O = 16, H = 1)", options: ["58", "41", "42", "57"], answer: 0, explain: "24 + 2 × (16 + 1) = 24 + 34 = 58." }
  ],
  exam: [
    { q: "Calcium carbonate decomposes when heated: CaCO₃ → CaO + CO₂. Calculate the mass of calcium oxide formed from 25 g of calcium carbonate. (Ca = 40, C = 12, O = 16)", marks: 3,
      say: "Calcium carbonate decomposes when heated, to give calcium oxide and carbon dioxide. Calculate the mass of calcium oxide formed from 25 grams of calcium carbonate.",
      points: ["Moles of CaCO₃ = 25 ÷ 100 = 0.25 mol", "Ratio 1 : 1, so 0.25 mol of CaO", "Mass of CaO = 0.25 × 56 = 14 g"],
      model: "Mr of CaCO₃ = 100, so moles = 25 ÷ 100 = 0.25 mol. The ratio of CaCO₃ to CaO is 1 : 1, so 0.25 mol of CaO forms. Mr of CaO = 56, so mass = 0.25 × 56 = 14 g." },
    { q: "A student heats 1.20 g of magnesium in a crucible. The magnesium oxide formed has a mass of 2.00 g. Use these results to show that the empirical formula of magnesium oxide is MgO. (Mg = 24, O = 16)", marks: 3,
      points: ["Mass of oxygen = 2.00 − 1.20 = 0.80 g", "Moles: Mg = 1.20 ÷ 24 = 0.050; O = 0.80 ÷ 16 = 0.050", "Ratio 1 : 1, so MgO"],
      model: "Mass of oxygen = 2.00 − 1.20 = 0.80 g. Moles of Mg = 1.20 ÷ 24 = 0.050 mol; moles of O = 0.80 ÷ 16 = 0.050 mol. The ratio is 1 : 1, so the empirical formula is MgO." },
    { q: "Zinc reacts with hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂. Calculate the volume of hydrogen (in cm³, at rtp) made when 0.65 g of zinc reacts completely. (Zn = 65)", marks: 3,
      say: "Zinc reacts with hydrochloric acid to make zinc chloride and hydrogen. One mole of zinc makes one mole of hydrogen. Calculate the volume of hydrogen, in centimetres cubed at room temperature and pressure, made when 0.65 grams of zinc reacts completely. The A r of zinc is 65.",
      points: ["Moles of Zn = 0.65 ÷ 65 = 0.010 mol", "Moles of H₂ = 0.010 mol (1 : 1)", "Volume = 0.010 × 24 000 = 240 cm³"],
      model: "Moles of zinc = 0.65 ÷ 65 = 0.010 mol. From the equation, 1 mol Zn gives 1 mol H₂, so 0.010 mol H₂. Volume = 0.010 × 24 000 = 240 cm³." }
  ],
  words: [
    { w: "empirical", syl: "em-pir-i-cal", say: "em, pirr, ih, cal", def: "As in empirical formula – the simplest whole-number ratio." },
    { w: "molecular", syl: "mo-lec-u-lar", say: "muh, lek, you, lar", def: "To do with molecules." },
    { w: "relative", syl: "rel-a-tive", say: "rel, uh, tiv", def: "Compared with something else – as in relative atomic mass." },
    { w: "theoretical", syl: "the-o-ret-i-cal", say: "theer, uh, ret, ih, cal", def: "The maximum amount you could make, worked out by calculation." },
    { w: "crystallisation", syl: "crys-tal-li-sa-tion", say: "kris, tal, eye, zay, shun", def: "As in water of crystallisation – water held inside crystals." }
  ]
});

/* ---------------------------------------------------------------- 1(f) */
secs.push({
  id: "ig-ionic", code: "1(f)", group: G, icon: "➕", title: "Ionic bonding",
  notes: [
    { h: "Forming ions",
      p: ["An **ion** is a charged particle formed when an atom **loses or gains electrons** to get a full outer shell."],
      list: ["**Metals lose electrons** → **positive** ions. Group 1 → 1+, Group 2 → 2+, Group 3 → 3+.",
             "**Non-metals gain electrons** → **negative** ions. Group 5 → 3−, Group 6 → 2−, Group 7 → 1−."] },
    { h: "Ions to learn",
      table: { head: ["Positive ions", "Negative ions"], rows: [
        ["Hydrogen H⁺", "Hydroxide OH⁻"], ["Ammonium NH₄⁺", "Nitrate NO₃⁻"], ["Silver Ag⁺", "Carbonate CO₃²⁻"], ["Copper(II) Cu²⁺", "Sulfate SO₄²⁻"],
        ["Iron(II) Fe²⁺, iron(III) Fe³⁺", "Chloride Cl⁻, oxide O²⁻"], ["Lead(II) Pb²⁺, zinc Zn²⁺", "Nitride N³⁻"]] } },
    { h: "Writing ionic formulae",
      p: ["The charges must **add up to zero**."],
      list: ["Sodium chloride: Na⁺ and Cl⁻ → **NaCl**", "Magnesium chloride: Mg²⁺ and Cl⁻ → **MgCl₂**", "Aluminium oxide: Al³⁺ and O²⁻ → **Al₂O₃** (2 × 3+ = 6+, 3 × 2− = 6−)", "Calcium hydroxide: Ca²⁺ and OH⁻ → **Ca(OH)₂** – use brackets for more than one of a group ion"],
      say: "Writing ionic formulae. The charges must add up to zero. Sodium chloride: sodium plus and chloride minus, so N a C l. Magnesium chloride: magnesium 2 plus and two chloride minus ions, so M g C l 2. Aluminium oxide: two aluminium 3 plus ions and three oxide 2 minus ions, so A l 2 O 3. Calcium hydroxide: calcium 2 plus and two hydroxide ions, written C a, O H in brackets, 2. Use brackets for more than one of a group ion." },
    { h: "Dot-and-cross diagrams",
      diagram: "ionic",
      p2: ["Only the outer electrons need to be shown. Use dots for one atom's electrons and crosses for the other's. Show the ions in square brackets with their charges."] },
    { h: "Ionic bonding and lattices",
      list: ["An **ionic bond** is the strong **electrostatic attraction** between **oppositely charged ions**.",
             "Ionic compounds form a **giant ionic lattice** – a regular 3-D arrangement of alternating positive and negative ions.",
             "They have **high melting and boiling points**, because lots of energy is needed to overcome the many strong attractions between ions."] },
    { h: "Conducting electricity",
      list: ["**Solid**: does **not** conduct – the ions are held in fixed positions and can't move.",
             "**Molten** or **dissolved in water (aqueous)**: **conducts** – the ions are free to move and carry the charge."] }
  ],
  cards: [
    { q: "How do metal atoms form ions?", a: "By losing electrons, forming positive ions." },
    { q: "How do non-metal atoms form ions?", a: "By gaining electrons, forming negative ions." },
    { q: "What is the charge on an ion from Group 6?", a: "2− (it gains 2 electrons)." },
    { q: "What is the formula of the sulfate ion?", a: "SO₄²⁻" },
    { q: "What is the formula of the ammonium ion?", a: "NH₄⁺" },
    { q: "What is the formula of the carbonate ion?", a: "CO₃²⁻" },
    { q: "What is an ionic bond?", a: "The strong electrostatic attraction between oppositely charged ions." },
    { q: "Why do ionic compounds have high melting points?", a: "Lots of energy is needed to overcome the strong electrostatic attractions between the many ions in the giant lattice." },
    { q: "Why don't solid ionic compounds conduct electricity?", a: "The ions are in fixed positions and can't move." },
    { q: "When do ionic compounds conduct electricity?", a: "When molten or dissolved in water, because the ions can move." },
    { q: "What is the formula of aluminium oxide?", a: "Al₂O₃" }
  ],
  quiz: [
    { q: "What charge does a magnesium ion have?", options: ["2+", "2−", "1+", "3+"], answer: 0, explain: "Magnesium is in Group 2, so it loses 2 electrons." },
    { q: "What is the formula of calcium chloride?", options: ["CaCl₂", "CaCl", "Ca₂Cl", "CaCl₃"], answer: 0, optSay: ["C a C l 2", "C a C l", "C a 2 C l", "C a C l 3"], explain: "Ca²⁺ needs two Cl⁻ ions to balance the charge." },
    { q: "What is the formula of sodium sulfate?", options: ["Na₂SO₄", "NaSO₄", "Na(SO₄)₂", "Na₂SO₃"], answer: 0, optSay: ["N a 2 S O 4", "N a S O 4", "N a, S O 4 in brackets, 2", "N a 2 S O 3"], explain: "Two Na⁺ balance one SO₄²⁻." },
    { type: "match", q: "Match each ion to its formula.", pairs: [["Hydroxide", "OH⁻"], ["Nitrate", "NO₃⁻"], ["Carbonate", "CO₃²⁻"], ["Ammonium", "NH₄⁺"]], explain: "Learn these group ions – they come up a lot." },
    { q: "Why does molten sodium chloride conduct electricity?", options: ["The ions are free to move", "The electrons are free to move", "The molecules are free to move"], answer: 0, explain: "In ionic compounds it is the ions that move and carry the charge." },
    { type: "tf", q: "Solid sodium chloride conducts electricity.", answer: false, explain: "The ions are fixed in the lattice and can't move." },
    { q: "What happens to a chlorine atom when it forms a chloride ion?", options: ["It gains 1 electron", "It loses 1 electron", "It gains 1 proton", "It loses 7 electrons"], answer: 0, explain: "Chlorine (2.8.7) gains 1 electron to get a full outer shell, forming Cl⁻." },
    { q: "Which describes an ionic bond?", options: ["Electrostatic attraction between oppositely charged ions", "A shared pair of electrons", "Attraction between molecules"], answer: 0, explain: "A shared pair is a covalent bond." },
    { q: "What is the formula of iron(III) hydroxide?", options: ["Fe(OH)₃", "FeOH₃", "Fe₃OH", "Fe(OH)₂"], answer: 0, optSay: ["F e, O H in brackets, 3", "F e O H 3", "F e 3 O H", "F e, O H in brackets, 2"], explain: "Fe³⁺ needs three OH⁻ ions; brackets show there are three hydroxide groups." },
    { q: "What is the electronic configuration of a sodium ion, Na⁺?", options: ["2.8", "2.8.1", "2.8.2", "2.7"], answer: 0, explain: "Sodium (2.8.1) loses its outer electron." }
  ],
  exam: [
    { q: "Describe, in terms of electrons, how magnesium and oxygen form magnesium oxide. You may draw a dot-and-cross diagram.", marks: 4,
      points: ["Magnesium atom loses 2 electrons", "Oxygen atom gains 2 electrons", "Forming Mg²⁺ and O²⁻ ions (both with full outer shells)", "The oppositely charged ions attract (ionic bond)"],
      model: "Each magnesium atom (2.8.2) transfers its 2 outer electrons to an oxygen atom (2.6). Magnesium becomes Mg²⁺ (2.8) and oxygen becomes O²⁻ (2.8). Both have full outer shells. The oppositely charged ions are held together by strong electrostatic attraction – an ionic bond." },
    { q: "Explain why sodium chloride has a high melting point.", marks: 3,
      points: ["Giant ionic lattice", "Strong electrostatic attractions between oppositely charged ions", "Lots of energy is needed to overcome them"],
      model: "Sodium chloride has a giant ionic lattice. There are strong electrostatic attractions between the oppositely charged Na⁺ and Cl⁻ ions throughout the lattice, and a lot of energy is needed to overcome them." },
    { q: "Explain why potassium bromide conducts electricity when dissolved in water but not when solid.", marks: 2,
      points: ["Solid: ions in fixed positions / can't move", "In solution the ions are free to move and carry the charge"],
      model: "In the solid, the ions are held in fixed positions in the lattice so they can't move. When dissolved, the ions are free to move and carry charge through the solution." }
  ],
  words: [
    { w: "ionic", syl: "i-on-ic", say: "eye, on, ick", def: "Made of ions." },
    { w: "electrostatic", syl: "e-lec-tro-stat-ic", say: "ee, lek, troe, stat, ick", def: "To do with attraction or repulsion between charges." },
    { w: "lattice", syl: "lat-tice", say: "lat, iss", def: "A regular, repeating 3-D arrangement of particles.", tip: "Double **tt**." },
    { w: "hydroxide", syl: "hy-drox-ide", say: "high, drox, ide", def: "The ion OH⁻." },
    { w: "aqueous", syl: "a-que-ous", say: "ay, kwee, us", def: "Dissolved in water.", tip: "**aqu** means water – like ‘aquarium’." }
  ]
});

/* ---------------------------------------------------------------- 1(g) */
secs.push({
  id: "ig-covalent", code: "1(g)", group: G, icon: "🔗", title: "Covalent bonding",
  notes: [
    { h: "Covalent bonds",
      p: ["A **covalent bond** is a **shared pair of electrons** between two atoms (usually non-metals).",
          "The bond holds the atoms together because of the **electrostatic attraction** between the **positive nuclei** and the **shared pair of negative electrons**."],
      diagram: "covalent" },
    { h: "Molecules to know",
      table: { head: ["Molecule", "Bonds"], rows: [
        ["Hydrogen H₂, chlorine Cl₂, hydrogen chloride HCl", "one single bond"], ["Oxygen O₂", "a double bond (2 shared pairs)"], ["Nitrogen N₂", "a triple bond (3 shared pairs)"],
        ["Water H₂O", "2 single O–H bonds; 2 lone pairs on O"], ["Ammonia NH₃", "3 single N–H bonds; 1 lone pair on N"], ["Methane CH₄", "4 single C–H bonds"],
        ["Carbon dioxide CO₂", "2 C=O double bonds"], ["Ethene C₂H₄", "a C=C double bond + 4 C–H"]] },
      tip: "In dot-and-cross diagrams, count the outer electrons around each atom: hydrogen should have 2, and the other atoms 8." },
    { h: "Simple molecular substances",
      list: ["Made of small molecules. **Strong covalent bonds** inside each molecule, but only **weak intermolecular forces** between molecules.",
             "**Low melting and boiling points** – little energy is needed to overcome the weak forces between molecules (the covalent bonds don't break). Many are gases or liquids at room temperature.",
             "Melting and boiling points **increase as Mr increases** – bigger molecules have stronger intermolecular forces.",
             "They **don't conduct electricity** – there are no ions or free electrons."] },
    { h: "Giant covalent structures",
      p: ["Millions of atoms joined by covalent bonds in a huge network. They have **very high melting points**, because many strong covalent bonds must be broken."],
      list: ["**Diamond**: each carbon bonded to **4** others in a rigid 3-D structure. **Very hard** (used in cutting tools). Doesn't conduct electricity.",
             "**Graphite**: each carbon bonded to **3** others in **layers** of hexagons. Weak forces between layers, so they **slide** – graphite is soft and slippery (used as a lubricant and in pencils). Each carbon has one **delocalised electron** that can move, so graphite **conducts electricity** (used for electrodes).",
             "**C₆₀ fullerene**: a ball-shaped **simple molecule** of 60 carbon atoms. Weak intermolecular forces, so it is soft with a much lower melting point than diamond or graphite. It does not conduct electricity well."] }
  ],
  cards: [
    { q: "What is a covalent bond?", a: "A shared pair of electrons between two atoms." },
    { q: "Why does a covalent bond hold atoms together?", a: "Electrostatic attraction between the positive nuclei and the shared negative electrons." },
    { q: "How many covalent bonds are in a nitrogen molecule, N₂?", a: "A triple bond – three shared pairs." },
    { q: "Why do simple molecular substances have low boiling points?", a: "Only weak intermolecular forces need to be overcome, not the covalent bonds." },
    { q: "Why do boiling points of simple molecules increase with Mr?", a: "Larger molecules have stronger intermolecular forces." },
    { q: "Why is diamond hard?", a: "Each carbon forms 4 strong covalent bonds in a rigid giant structure." },
    { q: "Why does graphite conduct electricity?", a: "Each carbon has one delocalised electron that can move through the layers." },
    { q: "Why is graphite slippery?", a: "Weak forces between the layers let them slide over each other." },
    { q: "What is C₆₀ fullerene?", a: "A ball-shaped simple molecule of 60 carbon atoms." },
    { q: "Do covalent compounds usually conduct electricity?", a: "No – they have no ions or free electrons." }
  ],
  quiz: [
    { q: "How many shared pairs of electrons are in an oxygen molecule, O₂?", options: ["2", "1", "3", "4"], answer: 0, explain: "Oxygen has a double bond." },
    { q: "Why does water have a low boiling point compared with sodium chloride?", options: ["Only weak intermolecular forces must be overcome", "Its covalent bonds are weak", "It has no electrons"], answer: 0, explain: "Boiling water doesn't break the O–H bonds – only the weak forces between molecules." },
    { q: "Which of these conducts electricity?", options: ["Graphite", "Diamond", "Sulfur", "Methane"], answer: 0, explain: "Graphite has delocalised electrons." },
    { type: "match", q: "Match each structure to its property.", pairs: [["Diamond", "very hard"], ["Graphite", "conducts electricity"], ["C₆₀ fullerene", "simple molecule"], ["Methane", "gas at room temperature"]], explain: "Structure explains properties." },
    { type: "tf", q: "When a simple molecular substance boils, its covalent bonds break.", answer: false, explain: "Only the weak intermolecular forces are overcome." },
    { q: "How many lone pairs does the nitrogen atom in ammonia have?", options: ["1", "0", "2", "3"], answer: 0, explain: "N has 5 outer electrons: 3 are used in N–H bonds and 2 form one lone pair." },
    { q: "Which has the highest boiling point?", options: ["Butane (Mr 58)", "Ethane (Mr 30)", "Methane (Mr 16)"], answer: 0, explain: "Larger Mr → stronger intermolecular forces." },
    { q: "Why does diamond have a very high melting point?", options: ["Many strong covalent bonds must be broken", "It has strong intermolecular forces", "It contains ions"], answer: 0, explain: "It's a giant covalent structure." },
    { q: "How many other carbon atoms is each carbon bonded to in graphite?", options: ["3", "4", "2", "6"], answer: 0, explain: "This leaves one electron free to be delocalised." },
    { q: "Which type of elements usually form covalent bonds?", options: ["Non-metals with non-metals", "Metals with non-metals", "Metals with metals"], answer: 0, explain: "Metal + non-metal usually forms ionic bonds." }
  ],
  exam: [
    { q: "Explain, in terms of structure and bonding, why diamond is hard but graphite is soft and slippery.", marks: 4,
      points: ["Both giant covalent structures", "Diamond: each C bonded to 4 others in a rigid 3-D lattice", "Graphite: each C bonded to 3 others in layers", "Weak forces between the layers let them slide"],
      model: "Both are giant covalent structures of carbon. In diamond, every carbon atom forms four strong covalent bonds in a rigid 3-D network, so it is very hard. In graphite, each carbon forms three bonds in flat layers. The forces between the layers are weak, so the layers slide over each other, making graphite soft and slippery." },
    { q: "Draw (or describe) a dot-and-cross diagram for a molecule of water, showing outer electrons only.", marks: 2,
      points: ["Two shared pairs – one between O and each H (one dot and one cross in each)", "Two lone pairs on the oxygen (oxygen has 8 outer electrons in total)"],
      model: "The oxygen atom shares one pair of electrons with each hydrogen atom (each pair has one dot and one cross). Oxygen also has two lone pairs, giving it 8 outer electrons; each hydrogen has 2." },
    { q: "Explain why the boiling point of bromine is higher than the boiling point of chlorine.", marks: 3,
      points: ["Both are simple molecules", "Bromine has a larger Mr (bigger molecules)", "So stronger intermolecular forces, needing more energy to overcome"],
      model: "Both are simple molecular substances. Bromine molecules have a larger relative molecular mass, so the intermolecular forces between them are stronger. More energy is needed to overcome them, so bromine has a higher boiling point." }
  ],
  words: [
    { w: "covalent", syl: "co-va-lent", say: "co, vay, lent", def: "A bond formed by sharing a pair of electrons." },
    { w: "intermolecular", syl: "in-ter-mo-lec-u-lar", say: "in, ter, muh, lek, you, lar", def: "Between molecules.", tip: "**inter** means between, as in ‘international’." },
    { w: "delocalised", syl: "de-lo-cal-ised", say: "dee, loe, cal, ised", def: "Electrons that are free to move, not tied to one atom." },
    { w: "graphite", syl: "graph-ite", say: "graf, ite", def: "A soft form of carbon that conducts electricity.", tip: "**ph** sounds like ‘f’." },
    { w: "fullerene", syl: "ful-ler-ene", say: "full, uh, reen", def: "A ball-shaped carbon molecule, e.g. C₆₀." }
  ]
});

/* ---------------------------------------------------------------- 1(h) */
secs.push({
  id: "ig-metallic", code: "1(h)", group: G, icon: "🔩", title: "Metallic bonding", paper2: true,
  notes: [
    { h: "The metallic lattice", badge: "Paper 2",
      p: ["A metal is a giant lattice of **positive metal ions** surrounded by a **‘sea’ of delocalised electrons**. The outer electrons have left the atoms and are free to move through the whole structure."],
      diagram: "metallic" },
    { h: "Metallic bonding", badge: "Paper 2",
      p: ["**Metallic bonding** is the strong **electrostatic attraction** between the **positive metal ions** and the **delocalised electrons**."],
      tip: "When you draw the 2-D diagram, show rows of positive ions (circles with +) with electrons (e⁻) dotted between them." },
    { h: "Properties of metals", badge: "Paper 2",
      list: ["**Good electrical conductors**: the delocalised electrons can **move through the structure** and carry charge.",
             "**Malleable** (can be hammered into shape): the **layers of ions can slide** over each other without breaking the metallic bonding, because the delocalised electrons still hold them together.",
             "**High melting points**: lots of energy is needed to overcome the strong attraction between ions and delocalised electrons.",
             "**Good thermal conductors**: the delocalised electrons transfer energy."] }
  ],
  cards: [
    { q: "Describe the structure of a metal.", a: "A giant lattice of positive ions in a sea of delocalised electrons." },
    { q: "What is metallic bonding?", a: "The electrostatic attraction between positive metal ions and delocalised electrons." },
    { q: "Why do metals conduct electricity?", a: "The delocalised electrons can move through the structure and carry charge." },
    { q: "Why are metals malleable?", a: "The layers of ions can slide over each other while still held by the delocalised electrons." },
    { q: "Why do most metals have high melting points?", a: "Lots of energy is needed to overcome the strong attraction between positive ions and delocalised electrons." },
    { q: "In a metal, what charge do the ions have?", a: "Positive." }
  ],
  quiz: [
    { q: "What carries the charge when a metal conducts electricity?", options: ["Delocalised electrons", "Positive ions", "Protons", "Neutrons"], answer: 0, explain: "In metals, electrons move. (In molten ionic compounds, ions move.)" },
    { q: "What is metallic bonding?", options: ["Attraction between positive ions and delocalised electrons", "Shared pairs of electrons", "Attraction between positive and negative ions"], answer: 0, explain: "That's the electrostatic attraction holding the lattice together." },
    { q: "Why can metals be hammered into shape?", options: ["Layers of ions can slide over each other", "The electrons are fixed", "The bonds are weak"], answer: 0, explain: "The delocalised electrons keep holding the ions as the layers slide." },
    { type: "tf", q: "Metals contain negative ions.", answer: false, explain: "Metals contain positive ions and delocalised electrons." },
    { type: "match", q: "Match each property to its explanation.", pairs: [["Conducts electricity", "electrons can move"], ["Malleable", "layers slide"], ["High melting point", "strong electrostatic attraction"]], explain: "All come from the structure: positive ions in a sea of electrons." },
    { q: "Which word describes electrons that are free to move through a metal?", options: ["Delocalised", "Shared", "Lone", "Inert"], answer: 0, explain: "They aren't tied to one atom." }
  ],
  exam: [
    { q: "Describe the structure and bonding in a metal such as copper. You may use a labelled diagram.", marks: 3,
      points: ["Giant lattice of positive (copper) ions", "Delocalised electrons / sea of electrons", "Strong electrostatic attraction between the positive ions and the delocalised electrons"],
      model: "Copper has a giant lattice of positive copper ions arranged in layers, surrounded by a sea of delocalised electrons. Metallic bonding is the strong electrostatic attraction between the positive ions and the delocalised electrons." },
    { q: "Explain why copper is used for electrical wires.", marks: 3,
      points: ["Contains delocalised electrons", "Which can move through the structure (carry charge) – good conductor", "Malleable/ductile – layers of ions can slide, so it can be drawn into wires"],
      model: "Copper has delocalised electrons that can move through the metal, so it conducts electricity well. It is also ductile, because the layers of ions can slide over each other, so it can be drawn into wires." }
  ],
  words: [
    { w: "metallic", syl: "me-tal-lic", say: "muh, tal, ick", def: "To do with metals.", tip: "Double **ll**." },
    { w: "malleable", syl: "mal-le-a-ble", say: "mal, ee, uh, bul", def: "Can be hammered into shape." },
    { w: "conductor", syl: "con-duc-tor", say: "con, duck, tor", def: "Lets electricity or heat pass through.", tip: "Ends in **-or**." },
    { w: "delocalised", syl: "de-lo-cal-ised", say: "dee, loe, cal, ised", def: "Free to move, not stuck to one atom." }
  ]
});

/* ---------------------------------------------------------------- 1(i) */
secs.push({
  id: "ig-electrolysis", code: "1(i)", group: G, icon: "⚡", title: "Electrolysis", paper2: true,
  notes: [
    { h: "What is electrolysis?", badge: "Paper 2",
      p: ["**Electrolysis** is the breaking down of an ionic compound, **molten or in aqueous solution**, by passing an electric current through it. The liquid is the **electrolyte**."],
      list: ["**Cations** are positive ions. They move to the **cathode** (negative electrode).", "**Anions** are negative ions. They move to the **anode** (positive electrode).",
             "**Inert** electrodes (e.g. graphite or platinum) don't react themselves."],
      diagram: "electrolysis", tip: "Remember **PANCake**: **P**ositive is **A**node, **N**egative is **C**athode." },
    { h: "Why some substances conduct", badge: "Paper 2",
      list: ["**Ionic compounds** conduct only when **molten or aqueous**, because then the **ions are free to move** to the electrodes. In a solid the ions are fixed.",
             "**Covalent compounds** don't conduct, because they have **no ions** (and no delocalised electrons) to carry the charge."] },
    { h: "Molten compounds", badge: "Paper 2",
      p: ["A molten compound contains only two ions, so it splits into its elements: the **metal at the cathode** and the **non-metal at the anode**."],
      eq: ["Lead(II) bromide: lead at the cathode, bromine (brown vapour) at the anode", "Cathode: Pb²⁺ + 2e⁻ → Pb", "Anode: 2Br⁻ → Br₂ + 2e⁻"] },
    { h: "Aqueous solutions – which product?", badge: "Paper 2",
      p: ["Water provides extra ions: **H⁺** and **OH⁻**."],
      list: ["**At the cathode**: **hydrogen** is produced, unless the metal is **less reactive than hydrogen** (e.g. copper, silver), in which case the metal is deposited.",
             "**At the anode**: **oxygen** is produced, unless a **halide** (Cl⁻, Br⁻, I⁻) is present, in which case the **halogen** is produced."] },
    { h: "Examples to know", badge: "Paper 2",
      table: { head: ["Electrolyte", "Cathode (−)", "Anode (+)"], rows: [
        ["Sodium chloride solution", "Hydrogen", "Chlorine"], ["Dilute sulfuric acid", "Hydrogen", "Oxygen"], ["Copper(II) sulfate solution", "Copper (pink-brown coating)", "Oxygen"]] },
      p2: ["Sodium chloride solution leaves **sodium hydroxide** solution behind. With copper(II) sulfate, the blue colour fades as Cu²⁺ ions are used up. Dilute sulfuric acid gives **twice as much hydrogen as oxygen** by volume."] },
    { h: "Half-equations", badge: "Paper 2",
      eq: ["2H⁺ + 2e⁻ → H₂", "Cu²⁺ + 2e⁻ → Cu", "2Cl⁻ → Cl₂ + 2e⁻", "4OH⁻ → O₂ + 2H₂O + 4e⁻"],
      list: ["At the **cathode**, positive ions **gain electrons** – this is **reduction**.", "At the **anode**, negative ions **lose electrons** – this is **oxidation**."],
      tip: "**OIL RIG**: **O**xidation **I**s **L**oss, **R**eduction **I**s **G**ain (of electrons)." },
    { h: "Investigating electrolysis of solutions", badge: "Practical · Paper 2",
      list: ["Pour the solution into a beaker or electrolysis cell. Add two inert (graphite) electrodes connected to a DC power supply.",
             "Collect any gases in test tubes over the electrodes. Watch for solids forming on the electrodes.",
             "Test the gases: hydrogen – lighted splint, squeaky pop. Oxygen – relights a glowing splint. Chlorine – bleaches damp blue litmus paper (it turns red first).",
             "Chlorine is toxic: use a fume cupboard or a well-ventilated room."] }
  ],
  cards: [
    { q: "What is electrolysis?", a: "Breaking down an ionic compound, molten or in solution, using electricity." },
    { q: "What are cations and anions?", a: "Cations are positive ions; anions are negative ions." },
    { q: "Which electrode do cations move to?", a: "The cathode (negative)." },
    { q: "Why must an ionic compound be molten or dissolved to be electrolysed?", a: "So the ions are free to move to the electrodes." },
    { q: "What forms at each electrode when molten lead(II) bromide is electrolysed?", a: "Lead at the cathode, bromine at the anode." },
    { q: "In aqueous solution, when is a metal produced at the cathode?", a: "When the metal is less reactive than hydrogen (e.g. copper)." },
    { q: "In aqueous solution, when is oxygen produced at the anode?", a: "When no halide ions are present." },
    { q: "What are the products of electrolysing sodium chloride solution?", a: "Hydrogen (cathode), chlorine (anode); sodium hydroxide is left in solution." },
    { q: "Is the reaction at the cathode oxidation or reduction?", a: "Reduction – ions gain electrons." },
    { q: "Write the half-equation for chloride ions at the anode.", a: "2Cl⁻ → Cl₂ + 2e⁻" },
    { q: "Write the half-equation for copper ions at the cathode.", a: "Cu²⁺ + 2e⁻ → Cu" },
    { q: "What does OIL RIG stand for?", a: "Oxidation Is Loss, Reduction Is Gain (of electrons)." }
  ],
  quiz: [
    { q: "What is produced at the anode when sodium chloride solution is electrolysed?", options: ["Chlorine", "Oxygen", "Sodium", "Hydrogen"], answer: 0, explain: "A halide is present, so the halogen forms." },
    { q: "What is produced at the cathode when sodium chloride solution is electrolysed?", options: ["Hydrogen", "Sodium", "Chlorine", "Oxygen"], answer: 0, explain: "Sodium is more reactive than hydrogen, so hydrogen forms instead." },
    { q: "What is produced at the cathode when copper(II) sulfate solution is electrolysed?", options: ["Copper", "Hydrogen", "Oxygen", "Sulfur"], answer: 0, explain: "Copper is less reactive than hydrogen, so copper is deposited." },
    { q: "Why doesn't solid sodium chloride conduct electricity?", options: ["The ions can't move", "It has no ions", "It has no electrons"], answer: 0, explain: "The ions are fixed in the lattice." },
    { type: "tf", q: "The anode is the negative electrode.", answer: false, explain: "The anode is positive. Remember PANCake: Positive Anode, Negative Cathode." },
    { type: "match", q: "Match each electrolyte to its anode product.", pairs: [["Sodium chloride solution", "chlorine"], ["Dilute sulfuric acid", "oxygen"], ["Molten lead(II) bromide", "bromine"]], explain: "Halide present → halogen. No halide → oxygen." },
    { q: "Which half-equation shows oxidation?", options: ["2Br⁻ → Br₂ + 2e⁻", "Pb²⁺ + 2e⁻ → Pb", "2H⁺ + 2e⁻ → H₂"], answer: 0, optSay: ["2 bromide ions goes to B r 2 plus 2 electrons", "lead 2 plus ion plus 2 electrons goes to lead", "2 hydrogen ions plus 2 electrons goes to H 2"], explain: "Bromide ions lose electrons – oxidation is loss." },
    { q: "Why don't covalent compounds like sugar conduct electricity?", options: ["They have no ions or free electrons", "They are too soft", "They are always solid"], answer: 0, explain: "Something charged must move for a current to flow." },
    { q: "In the electrolysis of dilute sulfuric acid, what is the ratio of hydrogen to oxygen by volume?", options: ["2 : 1", "1 : 2", "1 : 1"], answer: 0, explain: "It's the same as splitting water: 2 volumes of H₂ to 1 of O₂." },
    { q: "Which test shows that a gas is chlorine?", options: ["Damp blue litmus turns red then bleaches white", "A glowing splint relights", "Limewater turns milky", "A squeaky pop"], answer: 0, explain: "Chlorine is acidic and also a bleach." }
  ],
  exam: [
    { q: "Molten lead(II) bromide is electrolysed using inert electrodes. (a) Name the products at each electrode. (b) Write half-equations for the reactions at each electrode. (c) Explain why the lead(II) bromide must be molten.", marks: 5,
      points: ["(a) Lead at the cathode", "(a) Bromine at the anode", "(b) Pb²⁺ + 2e⁻ → Pb", "(b) 2Br⁻ → Br₂ + 2e⁻", "(c) Ions must be free to move (they are fixed in the solid)"],
      model: "(a) Lead forms at the cathode and bromine at the anode. (b) Cathode: Pb²⁺ + 2e⁻ → Pb. Anode: 2Br⁻ → Br₂ + 2e⁻. (c) In the solid the ions are in fixed positions; when molten they are free to move to the electrodes and carry the current." },
    { q: "Copper(II) sulfate solution is electrolysed with inert electrodes. Describe what is seen at each electrode and what happens to the solution, and explain why.", marks: 4,
      points: ["Cathode: pink-brown copper coating forms (copper less reactive than hydrogen)", "Anode: bubbles of oxygen (no halide present)", "The blue colour of the solution fades", "Because Cu²⁺ ions are removed from the solution"],
      model: "A pink-brown layer of copper forms on the cathode, because copper is less reactive than hydrogen. Bubbles of oxygen form at the anode, because there are no halide ions. The blue colour fades as the Cu²⁺ ions are used up." },
    { q: "Explain why the reaction at the cathode during electrolysis is described as reduction.", marks: 2,
      points: ["Positive ions gain electrons at the cathode", "Reduction is the gain of electrons"],
      model: "At the cathode, positive ions gain electrons. Gain of electrons is reduction (OIL RIG)." }
  ],
  words: [
    { w: "electrolysis", syl: "e-lec-trol-y-sis", say: "ee, lec, trol, ih, sis", def: "Using electricity to break down an ionic compound." },
    { w: "electrolyte", syl: "e-lec-tro-lyte", say: "ee, lek, troe, light", def: "The molten or dissolved ionic compound that is electrolysed." },
    { w: "cathode", syl: "cath-ode", say: "cath, ode", def: "The negative electrode." },
    { w: "anode", syl: "an-ode", say: "an, ode", def: "The positive electrode." },
    { w: "electrode", syl: "e-lec-trode", say: "ee, lek, trode", def: "A rod that carries current into the electrolyte." },
    { w: "reduction", syl: "re-duc-tion", say: "ree, duck, shun", def: "Gain of electrons (or loss of oxygen)." }
  ]
});

})(window.SUBJECT.parts[1].sections);
