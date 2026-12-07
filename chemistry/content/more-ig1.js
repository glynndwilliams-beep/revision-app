/* More exam questions for IGCSE Topic 1 (Principles of chemistry), so each topic has a bank of 20.
   Same format as more-ks3.js. Written for this app in the style of Edexcel 4CH1. */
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

/* ---------------------------------------------------------------- 1(a) States of matter */
Q("ig-states", [
  ["Name the change of state from gas to liquid and from solid to gas.", 2, ["Condensation (condensing)", "Sublimation (subliming)"], "Gas to liquid is condensation. Solid to gas is sublimation."],
  ["Describe the arrangement and movement of particles in a gas.", 2, ["Far apart / random arrangement", "Move quickly in all directions (random motion)"], "The particles are far apart, randomly arranged, and move quickly in all directions."],
  ["Explain why a liquid can flow but cannot be compressed.", 2, ["Particles can move past each other (so it flows)", "Particles are close together / touching, so there is little space to compress"], "The particles slide past each other so the liquid flows, but they are already touching so it cannot be squashed."],
  ["Explain, in terms of particles, why heating a gas in a sealed container increases its pressure.", 3, ["Particles gain kinetic energy / move faster", "Collide with the walls more often", "And with more force"], "The particles move faster, so they hit the container walls more often and harder, increasing the pressure."],
  ["Define the terms solvent, solute and solution.", 3, ["Solvent: liquid in which a substance dissolves", "Solute: substance that dissolves", "Solution: mixture formed when a solute dissolves in a solvent"], "The solvent is the liquid, the solute is what dissolves, and the solution is the mixture formed."],
  ["Explain why a gas diffuses faster than a liquid.", 2, ["Gas particles move faster", "There is more space / fewer collisions with other particles"], "Gas particles move faster and have more space between them, so they spread out more quickly."],
  ["Bromine liquid is placed at the bottom of a gas jar of air. After a while the brown colour fills the jar. Explain this observation.", 3, ["Bromine evaporates / turns to vapour", "Bromine and air particles move randomly", "Bromine particles spread out from high to low concentration (diffusion)"], "Some bromine evaporates. The bromine and air particles move randomly and mix, so the bromine spreads through the jar by diffusion."],
  ["A heating curve shows two flat sections. State what is happening at each flat section.", 2, ["First flat section: melting", "Second flat section: boiling"], "The lower flat part is melting and the higher flat part is boiling; the temperature stays constant during each change of state."],
  ["Explain why a cooling curve for a liquid that is freezing has a flat section.", 2, ["Energy is released as the particles form bonds / forces of attraction", "This balances the heat lost, so the temperature stays constant"], "As the liquid freezes, forces form between the particles and energy is given out, which balances the heat lost to the surroundings, so the temperature stays the same."],
  { stem: "The solubility of potassium chloride is 34 g per 100 g of water at 20 °C and 51 g per 100 g of water at 80 °C.",
    parts: [
      { p: "(a)", q: "Calculate the mass of potassium chloride that dissolves in 50 g of water at 80 °C.", marks: 1, points: ["25.5 g"], model: "51 ÷ 2 = 25.5 g" },
      { p: "(b)", q: "This saturated solution (in 50 g of water) is cooled to 20 °C. Calculate the mass of crystals formed.", marks: 2, points: ["Mass that stays dissolved = 34 ÷ 2 = 17 g", "25.5 − 17 = 8.5 g"], model: "At 20 °C only 17 g can stay dissolved in 50 g of water. Crystals = 25.5 − 17 = 8.5 g." }
    ] },
  ["Describe how to plot a solubility curve for a solid.", 3, ["Find the solubility (g per 100 g water) at several different temperatures", "Plot solubility (y-axis) against temperature (x-axis)", "Draw a smooth curve of best fit"], "Measure the solubility at several temperatures, plot solubility against temperature, and draw a smooth curve through the points."],
  ["Explain why ammonia and hydrogen chloride take several minutes to meet in a long glass tube, even though gas particles move very fast.", 2, ["The particles collide with air particles (many times)", "So they move in a random, zig-zag path rather than straight along the tube"], "The gas particles keep colliding with air particles, so they travel in random zig-zag paths and take a long time to cross the tube."],
  ["Explain why the temperature of water does not rise above 100 °C while it is boiling at atmospheric pressure.", 2, ["Energy is used to overcome the forces between the molecules (to change state)", "Not to increase the kinetic energy of the particles"], "The energy supplied goes into overcoming the forces between the water molecules so they can escape as steam, not into making them move faster."],
  ["When a solid dissolves, explain why the mass of the solution equals the mass of the solute plus the mass of the solvent.", 1, ["No particles are lost – the solute particles spread out among the solvent particles (mass is conserved)"], "No particles are created or lost; the solute particles just spread out between the solvent particles."]
]);

/* ---------------------------------------------------------------- 1(b) Elements, compounds and mixtures */
Q("ig-ecm", [
  ["Explain the difference between an element and a compound.", 2, ["An element contains only one type of atom", "A compound contains two or more elements chemically combined"], "An element has only one type of atom. A compound has two or more elements chemically joined in fixed proportions."],
  ["Explain the difference between a compound and a mixture.", 2, ["In a compound the elements are chemically combined (in fixed proportions)", "In a mixture substances are not chemically combined and can be separated by physical methods"], "In a compound the atoms are chemically bonded in a fixed ratio; a mixture's parts are not bonded and can be separated physically."],
  ["How could you use melting point data to show that a substance is pure?", 2, ["Measure its melting point and compare with data book value", "A pure substance melts at a sharp (single) temperature; impure melts over a range"], "Measure the melting point. A pure substance melts sharply at its known melting point; an impure one melts over a range of temperatures, usually lower."],
  ["Name the separation technique that is best for each: (i) ethanol from water, (ii) insoluble barium sulfate from water, (iii) the dyes in an ink.", 3, ["Fractional distillation", "Filtration", "(Paper) chromatography"], "(i) Fractional distillation. (ii) Filtration. (iii) Paper chromatography."],
  ["Explain why fractional distillation can separate a mixture of liquids.", 2, ["The liquids have different boiling points", "The one with the lowest boiling point evaporates and condenses first"], "The liquids boil at different temperatures, so the one with the lowest boiling point reaches the top of the column and condenses first."],
  ["Describe how to carry out paper chromatography to separate the dyes in an ink.", 4, ["Draw a pencil start line near the bottom of the paper", "Put a small spot of ink on the line", "Stand the paper in a beaker of solvent with the solvent below the line", "Remove when the solvent is near the top and mark the solvent front / leave to dry"], "Draw a pencil line 1–2 cm from the bottom of chromatography paper. Put a small spot of ink on it. Stand the paper in a little solvent, below the line, with a lid on. When the solvent nearly reaches the top, take it out, mark the solvent front and let it dry."],
  ["Define the Rf value.", 1, ["Distance moved by the substance ÷ distance moved by the solvent (front)"], "Rf = distance travelled by the spot ÷ distance travelled by the solvent front."],
  ["A spot has an Rf of 0.40. The solvent front moved 7.5 cm. Calculate how far the spot moved.", 2, ["0.40 × 7.5", "= 3.0 cm"], "Distance = 0.40 × 7.5 = 3.0 cm"],
  ["A substance stays on the start line in a chromatogram. Explain why.", 1, ["It is insoluble in the solvent"], "It does not dissolve in the solvent, so it is not carried up the paper."],
  ["Explain why a lid is placed on the beaker during chromatography.", 1, ["To stop the solvent evaporating (keeps the atmosphere saturated with solvent)"], "To stop the solvent evaporating from the paper and the beaker."],
  { stem: "A mixture contains salt, sand and iodine. Iodine sublimes when heated; salt dissolves in water; sand does not.",
    parts: [
      { p: "(a)", q: "Suggest how the iodine could be removed first.", marks: 1, points: ["Heat gently so the iodine sublimes, and collect it on a cold surface"], model: "Heat the mixture gently: the iodine sublimes and can be collected as crystals on a cold surface." },
      { p: "(b)", q: "Describe how the salt could then be separated from the sand.", marks: 3, points: ["Add water and stir to dissolve the salt", "Filter to remove the sand", "Evaporate the water from the filtrate to get salt"], model: "Add water and stir to dissolve the salt. Filter off the sand. Evaporate the water from the filtrate to leave salt." }
    ] },
  ["In simple distillation, explain why the thermometer bulb is placed at the side arm of the flask.", 1, ["To measure the temperature of the vapour that is going into the condenser (its boiling point)"], "So it measures the temperature of the vapour leaving the flask, which tells you what is distilling over."],
  ["Explain why anti-bumping granules are added when distilling a liquid.", 1, ["To make the boiling smooth / prevent violent boiling"], "They make the liquid boil smoothly instead of in sudden, violent bursts."],
  ["Explain why crystallisation is used rather than evaporation to dryness to obtain hydrated copper(II) sulfate.", 2, ["Heating to dryness would remove the water of crystallisation", "Giving white anhydrous powder instead of blue crystals"], "Evaporating to dryness would drive off the water of crystallisation, leaving white anhydrous copper(II) sulfate rather than blue crystals."],
  ["Name the separation method used to obtain the different fractions from crude oil.", 1, ["Fractional distillation"], "Fractional distillation."]
]);

/* ---------------------------------------------------------------- 1(c) Atomic structure */
Q("ig-atoms", [
  ["State the relative masses and charges of a proton and a neutron.", 2, ["Proton: mass 1, charge +1", "Neutron: mass 1, charge 0"], "Proton: relative mass 1, charge +1. Neutron: relative mass 1, charge 0."],
  ["Define atomic number and mass number.", 2, ["Atomic number: number of protons (in the nucleus)", "Mass number: total number of protons and neutrons"], "Atomic number is the number of protons. Mass number is the number of protons plus neutrons."],
  ["Explain why an atom has no overall charge.", 1, ["It has equal numbers of protons and electrons"], "The number of positive protons equals the number of negative electrons."],
  ["Give the numbers of protons, neutrons and electrons in ³⁹₁₉K.", 3, ["19 protons", "20 neutrons", "19 electrons"], "19 protons, 39 − 19 = 20 neutrons, 19 electrons."],
  ["Give the numbers of protons, neutrons and electrons in a ³⁵₁₇Cl⁻ ion.", 3, ["17 protons", "18 neutrons", "18 electrons"], "17 protons, 18 neutrons, and 18 electrons (one extra because it is a negative ion)."],
  ["Describe the structure of an atom.", 3, ["A small, central nucleus containing protons and neutrons", "Electrons in shells (energy levels) around the nucleus", "Most of the atom is empty space / most of the mass is in the nucleus"], "An atom has a tiny nucleus containing protons and neutrons, with electrons arranged in shells around it. Most of the mass is in the nucleus and most of the atom is empty space."],
  ["Chlorine has two isotopes, ³⁵Cl (75%) and ³⁷Cl (25%). Calculate the relative atomic mass of chlorine.", 2, ["(35 × 75 + 37 × 25) ÷ 100", "= 35.5"], "Ar = (35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5"],
  ["Boron has two isotopes, ¹⁰B and ¹¹B. Its relative atomic mass is 10.8. Which isotope is more common? Explain.", 2, ["Boron-11", "The Ar is closer to 11 than 10"], "Boron-11, because the average mass (10.8) is much closer to 11."],
  ["Define relative atomic mass (Ar).", 2, ["The average (weighted mean) mass of the atoms of an element (taking account of isotopes and their abundances)", "Compared with 1/12 of the mass of a carbon-12 atom"], "The weighted average mass of an element's atoms, compared with one-twelfth of the mass of a carbon-12 atom."],
  ["Explain why ¹²C and ¹⁴C are isotopes.", 2, ["Both have 6 protons (same element)", "They have different numbers of neutrons (6 and 8)"], "Both have 6 protons, so they are carbon, but ¹²C has 6 neutrons and ¹⁴C has 8."],
  { stem: "The table shows four particles.", table: { head: ["Particle", "Protons", "Neutrons", "Electrons"], rows: [["W", "11", "12", "11"], ["X", "11", "12", "10"], ["Y", "12", "12", "12"], ["Z", "11", "13", "11"]] },
    parts: [
      { p: "(a)", q: "Which two particles are isotopes of the same element?", marks: 1, points: ["W and Z"], model: "W and Z – same number of protons (11) but different numbers of neutrons." },
      { p: "(b)", q: "Which particle is an ion? Give its charge.", marks: 2, points: ["X", "1+ (one more proton than electrons)"], model: "X is a positive ion with a 1+ charge – it has 11 protons but only 10 electrons." },
      { p: "(c)", q: "Give the mass number of Y.", marks: 1, points: ["24"], model: "12 + 12 = 24" }
    ] },
  ["Give the electronic configuration of (i) nitrogen, Z = 7, (ii) calcium, Z = 20.", 2, ["2.5", "2.8.8.2"], "(i) 2.5 (ii) 2.8.8.2"],
  ["Explain why the mass of an electron is ignored when calculating the mass number.", 1, ["Electrons have a negligible (very small) mass compared with protons and neutrons"], "An electron's mass is only about 1/1836 of a proton's, so it makes almost no difference."],
  ["Neon has isotopes ²⁰Ne (90.5%), ²¹Ne (0.3%) and ²²Ne (9.2%). Calculate its relative atomic mass to 1 decimal place.", 3, ["20 × 90.5 + 21 × 0.3 + 22 × 9.2 (= 2018.7)", "÷ 100", "= 20.2"], "(1810 + 6.3 + 202.4) ÷ 100 = 2018.7 ÷ 100 = 20.2"]
]);

/* ---------------------------------------------------------------- 1(d) The Periodic Table */
Q("ig-pt", [
  ["How are elements arranged in the Periodic Table?", 1, ["In order of increasing atomic number"], "In order of increasing atomic number."],
  ["What does the group number tell you about an element's atoms?", 1, ["The number of electrons in the outer shell"], "It tells you how many electrons are in the outer shell."],
  ["What does the period number tell you about an element's atoms?", 1, ["The number of occupied electron shells"], "It tells you how many shells contain electrons."],
  ["Give the electronic configuration of the element in Group 3, Period 3.", 1, ["2.8.3 (aluminium)"], "2.8.3 – aluminium."],
  ["Explain how the Periodic Table can be used to classify an element as a metal or a non-metal.", 2, ["Metals are on the left (of the stepped line)", "Non-metals are on the right"], "Metals are to the left of the zig-zag line and non-metals are to the right."],
  ["Give two physical properties of metals and two of non-metals.", 4, ["Metals: good conductors of electricity / heat", "Metals: shiny / malleable / ductile / high density / high melting point", "Non-metals: poor conductors (insulators)", "Non-metals: dull / brittle / low melting point"], "Metals conduct electricity and are malleable. Non-metals are insulators and are brittle when solid."],
  ["Describe how the acid–base character of oxides can be used to classify an element.", 2, ["Metal oxides are basic (react with acids / form alkalis)", "Non-metal oxides are acidic (form acidic solutions)"], "If its oxide is basic the element is a metal; if its oxide is acidic, it is a non-metal."],
  ["Explain why helium is in Group 0 even though it only has 2 outer electrons.", 1, ["Its outer shell is full (the first shell holds only 2) so it is unreactive like the other noble gases"], "Helium's only shell holds a maximum of 2 electrons, so it is full and helium is unreactive like the other noble gases."],
  ["Element D is 2.8.8.1. State its group, period and name.", 3, ["Group 1", "Period 4", "Potassium"], "Group 1, Period 4: potassium."],
  ["Explain why fluorine and chlorine have similar chemical properties.", 1, ["Both have 7 electrons in their outer shell"], "Both have 7 outer-shell electrons."],
  ["Name an element that is a non-metal but conducts electricity.", 1, ["Graphite (carbon)"], "Carbon in the form of graphite."],
  { stem: "Use the electronic configurations: P = 2.8.5, Q = 2.8.8, R = 2.8.1, S = 2.6.",
    parts: [
      { p: "(a)", q: "Which element is a noble gas?", marks: 1, points: ["Q"], model: "Q (2.8.8) – it has a full outer shell." },
      { p: "(b)", q: "Which two elements are in the same period as each other and also in Period 3, other than Q?", marks: 1, points: ["P and R"], model: "P (2.8.5) and R (2.8.1) – both have three shells." },
      { p: "(c)", q: "Which element is most likely to form an ion with a 2− charge?", marks: 1, points: ["S"], model: "S (2.6) gains 2 electrons to fill its outer shell." }
    ] },
  ["Explain why elements in the same period do not have similar chemical properties.", 1, ["They have different numbers of outer-shell electrons"], "Across a period the number of outer electrons changes, so their chemical properties change."],
  ["Explain why argon is used in light bulbs.", 1, ["It is unreactive (inert), so the hot filament does not react"], "Argon is unreactive, so the hot filament does not burn."],
  ["The electronic configuration of an element ends in '.4' and it has 3 shells. Name the element and give its group.", 2, ["Silicon", "Group 4"], "2.8.4 is silicon, in Group 4."]
]);

/* ---------------------------------------------------------------- 1(e) Formulae, equations and calculations */
Q("ig-moles", [
  ["Calculate the relative formula mass of magnesium nitrate, Mg(NO₃)₂. (Mg = 24, N = 14, O = 16)", 2, ["24 + 2 × (14 + 3 × 16)", "= 148"], "24 + 2 × 62 = 148"],
  ["Calculate the number of moles in 9.0 g of water. (H = 1, O = 16)", 2, ["Mr = 18", "9.0 ÷ 18 = 0.50 mol"], "Mr of water = 18. Moles = 9.0 ÷ 18 = 0.50 mol."],
  ["Calculate the mass of 0.25 mol of sodium hydroxide, NaOH. (Na = 23, O = 16, H = 1)", 2, ["Mr = 40", "0.25 × 40 = 10 g"], "Mass = 0.25 × 40 = 10 g"],
  ["Balance: __Al + __O₂ → __Al₂O₃", 1, ["4Al + 3O₂ → 2Al₂O₃"], "4Al + 3O₂ → 2Al₂O₃"],
  ["Balance: __Fe₂O₃ + __CO → __Fe + __CO₂", 1, ["Fe₂O₃ + 3CO → 2Fe + 3CO₂"], "Fe₂O₃ + 3CO → 2Fe + 3CO₂"],
  ["State the meaning of the state symbols (s), (l), (g) and (aq).", 2, ["(s) solid, (l) liquid", "(g) gas, (aq) aqueous / dissolved in water"], "Solid, liquid, gas, and aqueous (dissolved in water)."],
  { stem: "Magnesium reacts with hydrochloric acid.\nMg + 2HCl → MgCl₂ + H₂\nA student uses 0.48 g of magnesium. (Mg = 24, Cl = 35.5, H = 1)",
    parts: [
      { p: "(a)", q: "Calculate the moles of magnesium used.", marks: 1, points: ["0.48 ÷ 24 = 0.020 mol"], model: "0.48 ÷ 24 = 0.020 mol" },
      { p: "(b)", q: "Calculate the mass of magnesium chloride formed.", marks: 2, points: ["Mr MgCl₂ = 95", "0.020 × 95 = 1.9 g"], model: "0.020 mol of MgCl₂ forms. Mr = 24 + 71 = 95. Mass = 0.020 × 95 = 1.9 g." },
      { p: "(c)", q: "Calculate the volume of hydrogen at rtp in cm³. (1 mol of gas = 24 000 cm³)", marks: 1, points: ["0.020 × 24 000 = 480 cm³"], model: "0.020 × 24 000 = 480 cm³" }
    ] },
  ["Calculate the percentage by mass of nitrogen in ammonium nitrate, NH₄NO₃. (N = 14, H = 1, O = 16)", 2, ["Mr = 80", "28 ÷ 80 × 100 = 35%"], "Mr = 80. Mass of N = 28. Percentage = 28 ÷ 80 × 100 = 35%."],
  ["A compound contains 40.0% carbon, 6.7% hydrogen and 53.3% oxygen by mass. Find its empirical formula. (C = 12, H = 1, O = 16)", 3, ["C: 40.0 ÷ 12 = 3.33; H: 6.7 ÷ 1 = 6.7; O: 53.3 ÷ 16 = 3.33", "Ratio 1 : 2 : 1", "CH₂O"], "Divide each by Ar: C 3.33, H 6.7, O 3.33. Divide by the smallest: 1 : 2 : 1, so CH₂O."],
  ["Calculate the volume, in dm³ at rtp, of 8.8 g of carbon dioxide. (C = 12, O = 16; 1 mol of gas = 24 dm³)", 2, ["8.8 ÷ 44 = 0.20 mol", "0.20 × 24 = 4.8 dm³"], "Moles = 8.8 ÷ 44 = 0.20. Volume = 0.20 × 24 = 4.8 dm³."],
  ["Calculate the mass of iron formed from 320 tonnes of iron(III) oxide.\nFe₂O₃ + 3CO → 2Fe + 3CO₂\n(Fe = 56, O = 16)", 3, ["Mr Fe₂O₃ = 160", "160 g gives 112 g of iron (or moles × 2)", "320 ÷ 160 × 112 = 224 tonnes"], "160 tonnes of Fe₂O₃ gives 2 × 56 = 112 tonnes of iron, so 320 tonnes gives 224 tonnes."],
  ["Explain why the actual yield of a product is often less than the theoretical yield.", 2, ["Some product is lost when separating / transferring", "The reaction may not go to completion / side reactions / reversible reaction"], "Some product is lost during filtering and transferring, and the reaction may not go to completion or may form other products."],
  ["What volume of 0.50 mol/dm³ hydrochloric acid contains 0.025 mol of HCl?", 2, ["0.025 ÷ 0.50 = 0.050 dm³", "= 50 cm³"], "Volume = 0.025 ÷ 0.50 = 0.050 dm³ = 50 cm³."]
]);

/* ---------------------------------------------------------------- 1(f) Ionic bonding */
Q("ig-ionic", [
  ["What is an ion?", 1, ["An atom or group of atoms with an electrical charge (that has gained or lost electrons)"], "A charged particle formed when an atom or group of atoms gains or loses electrons."],
  ["Explain why metals form positive ions and non-metals form negative ions.", 2, ["Metals lose (outer) electrons", "Non-metals gain electrons (to fill the outer shell)"], "Metal atoms lose their few outer electrons to form positive ions. Non-metal atoms gain electrons to fill their outer shells, forming negative ions."],
  ["Give the formulae of these ions: sulfate, nitrate, carbonate, hydroxide, ammonium.", 3, ["SO₄²⁻ and NO₃⁻", "CO₃²⁻ and OH⁻", "NH₄⁺ (all five for 3 marks; 3–4 correct for 2; 1–2 correct for 1)"], "SO₄²⁻, NO₃⁻, CO₃²⁻, OH⁻, NH₄⁺."],
  ["Give the charge on the ions formed by elements in Groups 1, 2, 6 and 7.", 2, ["Group 1: 1+ and Group 2: 2+", "Group 6: 2− and Group 7: 1−"], "Group 1: +1, Group 2: +2, Group 6: −2, Group 7: −1."],
  ["Describe how sodium and chlorine atoms form sodium chloride, in terms of electrons.", 3, ["Sodium atom loses one electron to form Na⁺", "Chlorine atom gains one electron to form Cl⁻", "Electron transferred from sodium to chlorine; both have full outer shells (2.8 and 2.8.8)"], "Sodium (2.8.1) transfers its outer electron to chlorine (2.8.7). Sodium becomes Na⁺ (2.8) and chlorine becomes Cl⁻ (2.8.8)."],
  ["Define ionic bonding.", 2, ["Strong electrostatic attraction", "Between oppositely charged ions"], "Ionic bonding is the strong electrostatic attraction between oppositely charged ions."],
  ["Write the formulae of: calcium chloride, potassium oxide, iron(III) hydroxide, copper(II) nitrate.", 4, ["CaCl₂", "K₂O", "Fe(OH)₃", "Cu(NO₃)₂"], "CaCl₂, K₂O, Fe(OH)₃, Cu(NO₃)₂."],
  ["Explain why solid sodium chloride does not conduct electricity but a solution of it does.", 2, ["In the solid, ions are held in fixed positions in the lattice", "In solution, the ions are free to move and carry charge"], "In the solid the ions cannot move. When dissolved, the ions are free to move, so they carry the current."],
  ["Describe the structure of solid sodium chloride.", 2, ["Giant (ionic) lattice", "Of alternating Na⁺ and Cl⁻ ions held by strong electrostatic attractions"], "A giant three-dimensional lattice in which each Na⁺ ion is surrounded by Cl⁻ ions and vice versa, all held by strong electrostatic forces."],
  ["Explain why ionic compounds are often brittle.", 2, ["If a layer is shifted, ions of the same charge line up next to each other", "They repel, so the crystal breaks"], "When a force shifts the layers, like charges end up side by side and repel, so the crystal shatters."],
  ["Describe a dot-and-cross diagram for magnesium chloride, MgCl₂.", 3, ["One Mg²⁺ ion with no outer electrons shown (or empty outer shell), with 2+ charge", "Two Cl⁻ ions, each with 8 outer electrons (7 dots and 1 cross)", "Charges shown and ions in square brackets"], "Mg²⁺ in brackets with charge 2+; two Cl⁻ ions in brackets, each with eight outer electrons (seven of its own and one from magnesium), with charge 1−."],
  { stem: "Element X is in Group 2 and element Y is in Group 7.",
    parts: [
      { p: "(a)", q: "Give the charges on the ions of X and Y.", marks: 2, points: ["X²⁺", "Y⁻"], model: "X forms 2+ ions; Y forms 1− ions." },
      { p: "(b)", q: "Give the formula of the compound formed between X and Y.", marks: 1, points: ["XY₂"], model: "XY₂ – two Y⁻ ions balance one X²⁺ ion." }
    ] },
  ["Explain why the formula of aluminium oxide is Al₂O₃.", 2, ["Aluminium ions are Al³⁺ and oxide ions are O²⁻", "Two Al³⁺ (total +6) balance three O²⁻ (total −6)"], "Al³⁺ and O²⁻: 2 × (+3) = +6 and 3 × (−2) = −6, so the charges cancel."],
  ["Suggest why potassium chloride has a lower melting point than calcium oxide.", 2, ["K⁺ and Cl⁻ have charges of 1, Ca²⁺ and O²⁻ have charges of 2", "Weaker attraction between the ions in potassium chloride, so less energy is needed"], "The ions in potassium chloride have smaller charges, so the attractions are weaker and less energy is needed to overcome them."],
  ["Give the electronic configuration of the oxide ion, O²⁻.", 1, ["2.8"], "2.8 (oxygen 2.6 gains two electrons)."]
]);

/* ---------------------------------------------------------------- 1(g) Covalent bonding */
Q("ig-covalent", [
  ["Describe the bonding in a molecule of hydrogen chloride.", 2, ["One shared pair of electrons", "Between the hydrogen and chlorine atoms (single covalent bond)"], "The hydrogen and chlorine atoms share one pair of electrons, forming a single covalent bond."],
  ["Describe the dot-and-cross diagram for a water molecule (outer electrons only).", 2, ["Two shared pairs (O–H bonds)", "Two lone pairs on the oxygen"], "Oxygen shares one pair with each hydrogen and has two lone pairs, giving it 8 outer electrons."],
  ["Describe the bonding in a molecule of oxygen, O₂.", 2, ["Double covalent bond", "Two shared pairs of electrons"], "The two oxygen atoms share two pairs of electrons – a double bond."],
  ["Describe the bonding in a molecule of carbon dioxide.", 2, ["Two double bonds (C=O)", "Each made of two shared pairs of electrons"], "Carbon forms a double bond with each oxygen atom: two shared pairs in each bond."],
  ["Describe the bonding in a molecule of nitrogen, N₂.", 2, ["Triple covalent bond", "Three shared pairs of electrons"], "The nitrogen atoms share three pairs of electrons – a triple bond."],
  ["Give two properties of simple molecular substances.", 2, ["Low melting and boiling points", "Do not conduct electricity"], "They have low melting and boiling points and do not conduct electricity."],
  ["Explain why simple molecular substances do not conduct electricity.", 1, ["The molecules have no overall charge / there are no free electrons or ions"], "The molecules are neutral, so there are no charged particles free to move."],
  ["Explain why ethane (C₂H₆) has a lower boiling point than hexane (C₆H₁₄).", 2, ["Ethane molecules are smaller (lower relative molecular mass)", "So weaker intermolecular forces need less energy to overcome"], "Ethane molecules are smaller, so the intermolecular forces are weaker and less energy is needed to separate them."],
  ["Explain why diamond does not conduct electricity but graphite does.", 2, ["In diamond all four outer electrons of each carbon are used in bonds", "In graphite each carbon uses three, leaving delocalised electrons that can move"], "Diamond uses all four outer electrons in bonds, so none are free. Graphite uses three, leaving one delocalised electron per atom that can move."],
  ["Explain why diamond is used for cutting tools.", 2, ["It is very hard", "Because of its giant structure of strong covalent bonds"], "Diamond is extremely hard because each carbon atom is held by four strong covalent bonds in a giant structure."],
  ["Explain why graphite has a high melting point.", 2, ["Giant covalent structure", "Many strong covalent bonds must be broken"], "Graphite has a giant covalent structure, so melting means breaking many strong covalent bonds."],
  ["Explain why graphite is soft.", 2, ["It has layers", "With weak forces between them, so they slide"], "The layers are held together only by weak forces, so they slide over each other."],
  ["Explain why C₆₀ fullerene does not conduct electricity well (as a solid), in terms of its structure.", 1, ["It is made of separate molecules, so electrons cannot move from one molecule to the next"], "C₆₀ is a simple molecular solid; electrons cannot pass between the separate molecules."],
  ["Explain why intermolecular forces, not covalent bonds, are overcome when water boils.", 2, ["Covalent bonds are much stronger than intermolecular forces", "Boiling only separates the molecules; the molecules stay as H₂O"], "Boiling only separates whole H₂O molecules from each other; the much stronger O–H covalent bonds stay intact."]
]);

/* ---------------------------------------------------------------- 1(h) Metallic bonding */
Q("ig-metallic", [
  ["Define metallic bonding.", 2, ["Electrostatic attraction", "Between positive metal ions and delocalised electrons"], "The electrostatic attraction between the lattice of positive metal ions and the sea of delocalised electrons."],
  ["Explain why metals have high melting points.", 2, ["Strong electrostatic attraction between positive ions and delocalised electrons", "Lots of energy needed to overcome it"], "The attraction between the metal ions and the delocalised electrons is strong, so a lot of energy is needed to overcome it."],
  ["Explain why metals are good conductors of heat.", 1, ["Delocalised electrons can move and carry (transfer) energy through the metal"], "The delocalised electrons move through the metal, carrying energy quickly."],
  ["Explain why metals are ductile (can be drawn into wires).", 2, ["Layers of ions can slide over each other", "The delocalised electrons keep holding them together"], "The layers of ions slide past one another while the delocalised electrons keep holding the structure together."],
  ["Explain why a solid metal conducts electricity but a solid ionic compound does not.", 2, ["A metal has delocalised electrons that can move", "In a solid ionic compound the ions cannot move and there are no free electrons"], "Metals have mobile delocalised electrons. In a solid ionic compound the ions are fixed and there are no free electrons."],
  ["Explain why aluminium is a better conductor than sodium.", 2, ["Aluminium gives 3 delocalised electrons per atom; sodium gives 1", "More delocalised electrons to carry charge"], "Each aluminium atom releases three electrons into the sea but sodium only one, so aluminium has more charge carriers."],
  ["Explain why alloys are harder than pure metals.", 3, ["Atoms of different sizes in an alloy", "Distort the regular layers", "So the layers cannot slide over each other easily"], "In an alloy, atoms of a different size disrupt the regular layers, so the layers cannot slide as easily and the metal is harder."],
  ["Describe what is meant by a 'sea' of delocalised electrons.", 1, ["Outer electrons that are not attached to any one atom and are free to move through the whole structure"], "The outer electrons leave their atoms and move freely throughout the metal."],
  ["Explain why copper is used for electrical wiring.", 2, ["Good electrical conductor (delocalised electrons)", "Ductile / malleable / unreactive"], "Copper conducts electricity very well and can be drawn into wires."],
  ["Explain why aluminium is used for saucepans.", 2, ["Good conductor of heat", "Low density / resists corrosion / high melting point"], "It conducts heat well, has a high melting point and resists corrosion."],
  ["Give the type of particle at each lattice point in a metal.", 1, ["Positive (metal) ions (allow cations)"], "Positive metal ions."],
  ["Explain why calcium has a higher melting point than potassium.", 2, ["Calcium ions are 2+ (two delocalised electrons per atom) but potassium ions are 1+", "So the metallic bonding is stronger in calcium"], "Calcium forms Ca²⁺ and releases two electrons per atom, so the attraction between ions and electrons is stronger than in potassium."],
  ["Mercury is a metal that is liquid at room temperature. Can it conduct electricity? Explain.", 2, ["Yes", "It still has delocalised electrons that can move"], "Yes – liquid mercury still contains delocalised electrons that can move."],
  ["Steel is an alloy of iron. Explain why steel is used for building rather than pure iron.", 2, ["Steel is harder / stronger", "Different-sized atoms (carbon) stop the layers sliding"], "Steel is stronger than pure iron because the carbon atoms disrupt the layers of iron ions so they cannot slide easily."],
  ["Describe a diagram showing metallic bonding.", 2, ["Regular rows of positive ions (circles with +)", "Electrons (e⁻) shown spread between the ions"], "Draw regular rows of circles labelled + (the ions), with electrons drawn randomly in the spaces between them."],
  ["Explain why metals are malleable but giant covalent substances like diamond are not.", 2, ["In metals the layers of ions can slide and the metallic bonding is non-directional / still holds", "In diamond, moving atoms would mean breaking strong covalent bonds, so it shatters / does not bend"], "In a metal, layers slide while the electron sea holds them together. In diamond the atoms are locked in place by covalent bonds, so it cannot change shape without breaking bonds."],
  ["Give two properties of a metal that are explained by delocalised electrons.", 2, ["Conducts electricity", "Conducts heat"], "Electrical conductivity and thermal conductivity."]
]);

/* ---------------------------------------------------------------- 1(i) Electrolysis */
Q("ig-electrolysis", [
  ["Define electrolysis.", 1, ["The breakdown (decomposition) of an ionic compound, molten or in solution, by electricity"], "Breaking down an ionic compound, when molten or dissolved, using an electric current."],
  ["What is an electrolyte?", 1, ["An ionic compound that is molten or in solution and conducts electricity"], "A molten or dissolved ionic compound that conducts electricity."],
  ["Explain why positive ions move to the cathode.", 1, ["The cathode is negative and opposite charges attract"], "The cathode is negative, so it attracts the positive ions."],
  ["Name the products at each electrode in the electrolysis of molten zinc chloride.", 2, ["Cathode: zinc", "Anode: chlorine"], "Zinc at the cathode and chlorine at the anode."],
  ["Write the half-equation for the formation of chlorine at the anode.", 2, ["Cl⁻ → Cl₂ + e⁻ (species)", "2Cl⁻ → Cl₂ + 2e⁻"], "2Cl⁻ → Cl₂ + 2e⁻"],
  ["Write the half-equation for the formation of hydrogen at the cathode.", 2, ["H⁺ + e⁻ → H₂ (species)", "2H⁺ + 2e⁻ → H₂"], "2H⁺ + 2e⁻ → H₂"],
  ["Write the half-equation for the formation of oxygen from hydroxide ions at the anode.", 2, ["OH⁻ → O₂ + H₂O + e⁻ (species)", "4OH⁻ → O₂ + 2H₂O + 4e⁻"], "4OH⁻ → O₂ + 2H₂O + 4e⁻"],
  ["Name the products at each electrode in the electrolysis of dilute sulfuric acid.", 2, ["Cathode: hydrogen", "Anode: oxygen"], "Hydrogen at the cathode and oxygen at the anode."],
  ["In the electrolysis of dilute sulfuric acid, the volume of hydrogen is twice the volume of oxygen. Explain why.", 2, ["4 electrons make 1 O₂ but 2 H₂ (4OH⁻ → O₂ … + 4e⁻ and 4H⁺ + 4e⁻ → 2H₂)", "So twice as many moles (volume) of hydrogen"], "The same number of electrons that makes one O₂ molecule makes two H₂ molecules, so twice the volume of hydrogen forms."],
  ["Explain why the anode is described as the site of oxidation.", 1, ["Negative ions lose electrons at the anode"], "Negative ions lose electrons there, and loss of electrons is oxidation."],
  ["What are inert electrodes? Give an example.", 2, ["Electrodes that do not react during electrolysis", "Graphite (carbon) / platinum"], "Electrodes that conduct but do not take part in the reaction, such as graphite or platinum."],
  ["Name the products of electrolysis of potassium bromide solution with inert electrodes.", 2, ["Cathode: hydrogen", "Anode: bromine"], "Hydrogen at the cathode (potassium is more reactive than hydrogen) and bromine at the anode."],
  { stem: "A student electrolyses copper(II) sulfate solution using inert electrodes.",
    parts: [
      { p: "(a)", q: "Give one observation at each electrode.", marks: 2, points: ["Cathode: brown / pink solid forms (copper)", "Anode: bubbles (of gas / oxygen)"], model: "A pink-brown coating of copper forms on the cathode; bubbles of oxygen form at the anode." },
      { p: "(b)", q: "Explain why the blue colour of the solution fades.", marks: 1, points: ["Cu²⁺ ions are removed (discharged) from the solution"], model: "Blue Cu²⁺ ions are turned into copper at the cathode, so there are fewer in the solution." },
      { p: "(c)", q: "Write the half-equation at the cathode.", marks: 1, points: ["Cu²⁺ + 2e⁻ → Cu"], model: "Cu²⁺ + 2e⁻ → Cu" }
    ] },
  ["Describe how to test the gas produced at the anode in the electrolysis of dilute sulfuric acid.", 2, ["Glowing splint", "Relights (oxygen)"], "Put a glowing splint into the gas; it relights, showing oxygen."],
  ["Explain why solid lead(II) bromide does not conduct electricity.", 1, ["The ions are fixed in the lattice and cannot move"], "Its ions are held in fixed positions and cannot move to carry charge."]
]);

})(window.SUBJECT.parts[1].sections);
