/* Exam-style questions for IGCSE Topic 1 (Principles of chemistry), in the style of the Edexcel 4CH1 Paper 1C and 2C
   questions listed in pastpapers.js. They are new questions written for this app, not copied from the papers.
   Each question: { stem, table?, parts: [{ p: "(a)(i)", q, marks, points, model, ptable? }] }.
   Mark scheme points follow Pearson's style: "allow" = also gets the mark, "ignore" = neither gains nor loses, "do not accept" = no mark.
   They are added after each topic's short exam questions, so saved marks for those keep their place. */
(function (secs) {
const by = {}; secs.forEach(s => { by[s.id] = s; });
function Q(id, list) {
  const s = by[id]; if (!s) throw new Error('Exam-style questions: no topic ' + id);
  s.exam = s.exam || [];
  list.forEach(g => g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined }))));
}

/* ---------------------------------------------------------------- 1(a) States of matter */
Q("ig-states", [
  { stem: "The table shows the melting points and boiling points of four substances, A, B, C and D.",
    table: { head: ["Substance", "Melting point in °C", "Boiling point in °C"], rows: [["A", "−210", "−196"], ["B", "801", "1413"], ["C", "−39", "357"], ["D", "114", "184"]] },
    parts: [
      { p: "(a)", q: "Which substance is a gas at room temperature (20 °C)? Give a reason for your answer.", marks: 2,
        points: ["A", "Its boiling point is below 20 °C (allow both its melting point and boiling point are below 20 °C)"],
        model: "A, because its boiling point (−196 °C) is below room temperature." },
      { p: "(b)", q: "Which substance is a liquid at room temperature (20 °C)?", marks: 1,
        points: ["C (melting point below 20 °C and boiling point above 20 °C)"],
        model: "C." },
      { p: "(c)", q: "Substance D is heated from 20 °C to 150 °C. Describe the changes in the arrangement and movement of its particles.", marks: 3,
        points: ["The particles gain (kinetic) energy / vibrate more / move faster", "Arrangement changes from regular (lattice) to random (allow irregular)", "Movement changes from vibrating about fixed positions to moving around each other (allow sliding past each other)", "D melts at 114 °C (so it is a liquid at 150 °C)"],
        model: "As D is heated its particles gain energy and vibrate more. At 114 °C it melts. The particles change from a regular arrangement, vibrating about fixed positions, to a random arrangement where they move around each other, but stay close together." },
      { p: "(d)", q: "While D is melting, its temperature stays at 114 °C, even though it is still being heated. Explain why.", marks: 2,
        points: ["The energy is used to overcome the forces (of attraction) between the particles (allow to break the bonds between particles)", "So it does not increase the kinetic energy (speed) of the particles"],
        model: "The energy supplied is used to overcome the forces of attraction between the particles, not to make the particles move faster, so the temperature does not rise until all of D has melted." }
    ] },
  { stem: "A student puts a few crystals of purple potassium manganate(VII) at the bottom of a beaker of cold water. She leaves the beaker for one hour without stirring it.",
    parts: [
      { p: "(a)", q: "Describe what the student sees after one hour.", marks: 1,
        points: ["The purple colour has spread through the water (allow the water turns purple; allow paler purple at the top)"],
        model: "The purple colour spreads out through all of the water." },
      { p: "(b)", q: "Explain this observation, using the particle theory.", marks: 2,
        points: ["The particles (of potassium manganate(VII) and water) move randomly", "They spread from where they are in high concentration to low concentration (this is diffusion)"],
        model: "The potassium manganate(VII) dissolves. Its particles and the water particles move randomly, so the purple particles spread out from where they are concentrated, at the bottom, to where they are less concentrated. This is diffusion." },
      { p: "(c)", q: "The student repeats the experiment using warm water. State and explain how the result is different.", marks: 2,
        points: ["The colour spreads faster (allow the experiment takes less time)", "The particles have more (kinetic) energy / move faster"],
        model: "The purple colour spreads faster, because in warm water the particles have more kinetic energy and move faster." },
      { p: "(d)", q: "The student dilutes some of the purple solution many times. The solution gets paler, but it is still purple after several dilutions. Explain why.", marks: 2,
        points: ["There are fewer potassium manganate(VII) particles in the same volume", "But the particles are very small, so there are still enough of them to colour the solution (allow there are a very large number of particles)"],
        model: "Each dilution means there are fewer purple particles in each cm³ of solution, so it gets paler. The particles are very small, so even after several dilutions there are still enough of them to colour the water." }
    ] },
  { stem: "The table shows the solubility of potassium nitrate in water at different temperatures.",
    table: { head: ["Temperature in °C", "20", "40", "60", "80"], rows: [["Solubility in g per 100 g of water", "32", "64", "110", "169"]] },
    parts: [
      { p: "(a)", q: "Describe how the solubility of potassium nitrate changes as the temperature increases.", marks: 1,
        points: ["It increases (allow more dissolves at higher temperature)"],
        model: "The solubility increases as the temperature increases." },
      { p: "(b)", q: "A saturated solution of potassium nitrate in 100 g of water at 60 °C is cooled to 20 °C. Calculate the mass of potassium nitrate crystals that form.", marks: 2,
        points: ["110 − 32", "= 78 g (correct answer with no working scores 2)"],
        model: "At 60 °C, 110 g dissolves. At 20 °C, only 32 g can stay dissolved. Mass of crystals = 110 − 32 = 78 g." },
      { p: "(c)", q: "State what is meant by a saturated solution.", marks: 1,
        points: ["A solution in which no more solute will dissolve (at that temperature)"],
        model: "A solution that cannot dissolve any more solute at that temperature." },
      { p: "(d)", q: "Use the table to estimate the solubility of potassium nitrate at 50 °C.", marks: 1,
        points: ["Any value from 80 to 90 g per 100 g of water"],
        model: "About 85 g per 100 g of water (halfway between 64 and 110, a little less because the curve bends upwards)." }
    ] }
]);

/* ---------------------------------------------------------------- 1(b) Elements, compounds and mixtures */
Q("ig-ecm", [
  { stem: "A student uses paper chromatography to find out which dyes are in a black ink, X. She compares X with four known dyes, A, B, C and D. The solvent front moves 9.0 cm from the start line.",
    table: { head: ["Substance", "Distance moved by each spot in cm"], rows: [["X", "2.4 and 6.3"], ["A", "2.4"], ["B", "4.1"], ["C", "6.3"], ["D", "7.5"]] },
    parts: [
      { p: "(a)", q: "Give a reason why the start line is drawn in pencil and not in ink.", marks: 1,
        points: ["Pencil (graphite) is insoluble in the solvent, so it will not move up the paper (allow ink would dissolve and separate / move up the paper)"],
        model: "Pencil does not dissolve in the solvent, so the line stays where it is. Ink would dissolve and spread up the paper with the dyes." },
      { p: "(b)", q: "Explain why the start line must be above the level of the solvent in the beaker.", marks: 1,
        points: ["So the dyes do not dissolve (wash) into the solvent in the beaker"],
        model: "If the spots were below the solvent, the dyes would dissolve into the solvent in the beaker instead of moving up the paper." },
      { p: "(c)", q: "Which of the dyes A, B, C and D are in ink X? Give a reason for your answer.", marks: 2,
        points: ["A and C (both needed)", "Their spots moved the same distance as the spots of X (allow same Rf values)"],
        model: "A and C, because their spots travelled the same distances (2.4 cm and 6.3 cm) as the two spots from X." },
      { p: "(d)", q: "Calculate the Rf value of dye D. Give your answer to 2 decimal places.", marks: 2,
        points: ["7.5 ÷ 9.0", "= 0.83"],
        model: "Rf = distance moved by spot ÷ distance moved by solvent = 7.5 ÷ 9.0 = 0.83" },
      { p: "(e)", q: "How does the chromatogram show that X is a mixture?", marks: 1,
        points: ["X gives more than one spot (allow two spots)"],
        model: "X separates into two spots, so it contains more than one substance." }
    ] },
  { stem: "A sample of sea water contains dissolved salts, mainly sodium chloride, and some sand.",
    parts: [
      { p: "(a)", q: "Name the method used to remove the sand from the sea water.", marks: 1,
        points: ["Filtration (allow filtering)"],
        model: "Filtration." },
      { p: "(b)", q: "Describe how you could obtain crystals of sodium chloride from the filtered sea water.", marks: 3,
        points: ["Heat (the solution) to evaporate some of the water (allow heat in an evaporating basin)", "Until crystals start to form / to the crystallisation point (allow until most of the water has gone)", "Leave to cool so crystals form, then filter off and dry the crystals (allow pat dry with filter paper)"],
        model: "Pour the filtrate into an evaporating basin and heat it to evaporate some of the water until crystals start to appear. Leave it to cool so more crystals form. Filter off the crystals and dry them between filter papers." },
      { p: "(c)(i)", q: "Name the method used to obtain pure water from sea water.", marks: 1,
        points: ["(Simple) distillation"],
        model: "Simple distillation." },
      { p: "(c)(ii)", q: "Explain how this method separates the water from the salt.", marks: 3,
        points: ["The water boils / evaporates but the salt does not (allow salt has a much higher boiling point)", "The water vapour is cooled in a condenser", "It condenses to liquid water, which is collected (in a beaker / flask)"],
        model: "The sea water is heated so the water boils, but the salt stays behind because its boiling point is much higher. The steam passes into a condenser where it is cooled and condenses back to liquid water, which is collected." },
      { p: "(d)", q: "The water collected boils at exactly 100 °C. Explain how this shows that the water is pure.", marks: 1,
        points: ["A pure substance has a fixed (sharp) boiling point / pure water boils at 100 °C (ignore 'impure water boils over a range' on its own)"],
        model: "Pure substances boil at one fixed temperature, and the boiling point of pure water is 100 °C." }
    ] }
]);

/* ---------------------------------------------------------------- 1(c) Atomic structure */
Q("ig-atoms", [
  { stem: "This question is about atoms. An atom of aluminium can be written as ²⁷₁₃Al.",
    parts: [
      { p: "(a)", q: "State the relative mass and the relative charge of an electron.", marks: 2,
        points: ["Relative mass: 1/1836 (allow 1/2000, 0.0005, negligible, almost 0)", "Relative charge: −1"],
        model: "Relative mass 1/1836 (almost nothing). Relative charge −1." },
      { p: "(b)", q: "State the number of protons, neutrons and electrons in this atom of aluminium.", marks: 2,
        points: ["13 protons and 13 electrons", "14 neutrons"],
        model: "Protons 13, neutrons 27 − 13 = 14, electrons 13." },
      { p: "(c)", q: "What is meant by the term isotopes?", marks: 2,
        points: ["Atoms of the same element / with the same number of protons (allow same atomic number)", "With different numbers of neutrons (allow different mass numbers)"],
        model: "Isotopes are atoms of the same element, with the same number of protons but different numbers of neutrons." },
      { p: "(d)", q: "Explain why isotopes of an element have the same chemical properties.", marks: 1,
        points: ["They have the same number of electrons / the same electronic configuration (allow same number of outer electrons)"],
        model: "They have the same electronic configuration, and chemical reactions depend on the electrons." }
    ] },
  { stem: "Gallium (atomic number 31) has two isotopes. 60.1% of gallium atoms are gallium-69 and 39.9% are gallium-71.",
    parts: [
      { p: "(a)", q: "Calculate the relative atomic mass of gallium. Give your answer to 1 decimal place.", marks: 2,
        points: ["(69 × 60.1 + 71 × 39.9) ÷ 100", "= 69.8 (correct answer with no working scores 2)"],
        model: "Ar = (69 × 60.1 + 71 × 39.9) ÷ 100 = (4146.9 + 2832.9) ÷ 100 = 69.8" },
      { p: "(b)", q: "Give the number of protons and the number of neutrons in an atom of gallium-71.", marks: 2,
        points: ["31 protons", "40 neutrons"],
        model: "31 protons and 71 − 31 = 40 neutrons." },
      { p: "(c)", q: "Explain why the relative atomic mass of gallium is not a whole number.", marks: 1,
        points: ["It is an average (mean) of the masses of its isotopes, taking account of how much of each there is (allow weighted average)"],
        model: "It is the weighted average of the masses of the two isotopes, so it comes between 69 and 71." }
    ] },
  { stem: "Magnesium has three isotopes.",
    table: { head: ["Isotope", "Percentage abundance"], rows: [["magnesium-24", "79.0"], ["magnesium-25", "10.0"], ["magnesium-26", "11.0"]] },
    parts: [
      { p: "", q: "Calculate the relative atomic mass of magnesium. Give your answer to 1 decimal place.", marks: 3,
        points: ["24 × 79.0 + 25 × 10.0 + 26 × 11.0 (= 2432)", "÷ 100", "= 24.3"],
        model: "(24 × 79 + 25 × 10 + 26 × 11) ÷ 100 = (1896 + 250 + 286) ÷ 100 = 2432 ÷ 100 = 24.3" }
    ] }
]);

/* ---------------------------------------------------------------- 1(d) The Periodic Table */
Q("ig-pt", [
  { stem: "Element Q has the electronic configuration 2.8.6.",
    parts: [
      { p: "(a)", q: "State the group and the period of Q in the Periodic Table. Give a reason for each answer.", marks: 2,
        points: ["Group 6, because it has 6 electrons in its outer shell", "Period 3, because it has 3 (occupied) shells"],
        model: "Group 6, because there are 6 electrons in the outer shell. Period 3, because the electrons are in 3 shells." },
      { p: "(b)", q: "Identify element Q.", marks: 1,
        points: ["Sulfur (allow S)"],
        model: "Sulfur (atomic number 16)." },
      { p: "(c)", q: "Q is a non-metal. Its oxide is added to water containing universal indicator. State and explain the colour seen.", marks: 2,
        points: ["Red / orange / yellow (allow any acidic colour)", "Non-metal oxides are acidic (allow forms an acid in water / pH below 7)"],
        model: "Red (or orange). Oxides of non-metals are acidic, so the solution has a pH below 7." },
      { p: "(d)", q: "Explain why elements in the same group have similar chemical properties.", marks: 1,
        points: ["They have the same number of electrons in their outer shell"],
        model: "They have the same number of outer-shell electrons, and this decides how an element reacts." }
    ] },
  { stem: "This question is about the elements in Group 0 (the noble gases) and Period 3.",
    parts: [
      { p: "(a)", q: "Give the electronic configuration of argon (atomic number 18).", marks: 1,
        points: ["2.8.8"],
        model: "2.8.8" },
      { p: "(b)", q: "Explain why the noble gases are unreactive.", marks: 2,
        points: ["They have a full outer shell (allow stable electron arrangement; allow helium has 2 outer electrons)", "So they do not need to gain, lose or share electrons"],
        model: "Their outer shells are full, which is a stable arrangement, so they have no tendency to gain, lose or share electrons." },
      { p: "(c)", q: "An element in Period 3 has atomic number 12. Give its electronic configuration and its group number.", marks: 2,
        points: ["2.8.2", "Group 2"],
        model: "2.8.2, so it is in Group 2 (it is magnesium)." },
      { p: "(d)", q: "Element E is a shiny solid that conducts electricity. Its oxide reacts with acids. State whether E is a metal or a non-metal and give one piece of evidence.", marks: 2,
        points: ["Metal", "Conducts electricity / shiny / its oxide is basic (reacts with acids) (any one)"],
        model: "E is a metal: it conducts electricity, and its oxide is basic because it reacts with acids." }
    ] }
]);

/* ---------------------------------------------------------------- 1(e) Chemical formulae, equations and calculations */
Q("ig-moles", [
  { stem: "Calcium carbonate decomposes when it is heated strongly.\nCaCO₃ → CaO + CO₂\nA student heats 5.00 g of calcium carbonate. (Relative atomic masses: Ca = 40, C = 12, O = 16. One mole of any gas has a volume of 24 dm³ at room temperature and pressure.)",
    parts: [
      { p: "(a)", q: "Calculate the relative formula mass (Mr) of calcium carbonate.", marks: 1,
        points: ["100"],
        model: "40 + 12 + (3 × 16) = 100" },
      { p: "(b)", q: "Calculate the maximum mass of calcium oxide that could form.", marks: 3,
        points: ["Moles of CaCO₃ = 5.00 ÷ 100 = 0.0500", "Moles of CaO = 0.0500 (1 : 1 ratio)", "Mass of CaO = 0.0500 × 56 = 2.80 g (correct answer with no working scores 3)"],
        model: "Moles of CaCO₃ = 5.00 ÷ 100 = 0.0500 mol. The equation shows 1 CaCO₃ makes 1 CaO, so 0.0500 mol of CaO. Mr of CaO = 56, so mass = 0.0500 × 56 = 2.80 g." },
      { p: "(c)", q: "Calculate the volume of carbon dioxide produced at room temperature and pressure.", marks: 2,
        points: ["0.0500 × 24", "= 1.2 dm³ (allow 1200 cm³)"],
        model: "Moles of CO₂ = 0.0500 mol. Volume = 0.0500 × 24 = 1.2 dm³ (1200 cm³)." },
      { p: "(d)", q: "The student only obtains 2.40 g of calcium oxide. Calculate the percentage yield.", marks: 2,
        points: ["2.40 ÷ 2.80 × 100", "= 85.7% (allow 86%; allow error carried forward from (b))"],
        model: "Percentage yield = 2.40 ÷ 2.80 × 100 = 85.7%" }
    ] },
  { stem: "This question is about finding the formula of a compound.",
    parts: [
      { p: "(a)", q: "A compound contains 11.2 g of iron and 4.8 g of oxygen. Calculate its empirical formula. (Fe = 56, O = 16)", marks: 3,
        points: ["Fe: 11.2 ÷ 56 = 0.20 and O: 4.8 ÷ 16 = 0.30", "Ratio 0.20 : 0.30 = 2 : 3", "Fe₂O₃"],
        model: "Moles of Fe = 11.2 ÷ 56 = 0.20. Moles of O = 4.8 ÷ 16 = 0.30. Ratio 0.20 : 0.30 = 2 : 3, so the empirical formula is Fe₂O₃." },
      { p: "(b)", q: "Describe an experiment to find the empirical formula of magnesium oxide, starting with magnesium ribbon.", marks: 4,
        points: ["Weigh an empty crucible (and lid), then weigh it again with the magnesium in it", "Heat the crucible strongly (with the lid on)", "Lift the lid from time to time to let air (oxygen) in", "Keep heating (and reweighing) until the mass stays the same / reaction is complete", "Weigh at the end: mass of oxygen = final mass − mass of crucible and magnesium"],
        model: "Weigh an empty crucible and lid, add the magnesium ribbon and weigh again. Heat the crucible strongly, lifting the lid now and then to let in air while stopping the magnesium oxide escaping. Heat, cool and reweigh until the mass no longer changes. The increase in mass is the mass of oxygen. Use the masses of magnesium and oxygen to work out the moles and the ratio." },
      { p: "(c)", q: "A hydrocarbon has the empirical formula CH₂ and a relative formula mass of 56. Find its molecular formula. (C = 12, H = 1)", marks: 2,
        points: ["Mr of CH₂ = 14 and 56 ÷ 14 = 4", "C₄H₈"],
        model: "CH₂ has a mass of 14. 56 ÷ 14 = 4, so the molecular formula is C₄H₈." }
    ] },
  { stem: "A student dissolves 4.00 g of sodium hydroxide, NaOH, in water and makes the solution up to 250 cm³. (Na = 23, O = 16, H = 1)",
    parts: [
      { p: "(a)", q: "Calculate the concentration of the solution in g/dm³.", marks: 2,
        points: ["250 cm³ = 0.250 dm³ and 4.00 ÷ 0.250", "= 16 g/dm³"],
        model: "250 cm³ = 0.250 dm³. Concentration = 4.00 ÷ 0.250 = 16 g/dm³." },
      { p: "(b)", q: "Calculate the concentration of the solution in mol/dm³.", marks: 2,
        points: ["Mr of NaOH = 40 (allow moles = 4.00 ÷ 40 = 0.100)", "16 ÷ 40 = 0.40 mol/dm³ (allow 0.100 ÷ 0.250)"],
        model: "Mr of NaOH = 23 + 16 + 1 = 40. Concentration = 16 ÷ 40 = 0.40 mol/dm³." },
      { p: "(c)", q: "Calculate the number of moles of sodium hydroxide in 25.0 cm³ of this solution.", marks: 1,
        points: ["0.40 × 25.0 ÷ 1000 = 0.010 mol (allow error carried forward from (b))"],
        model: "Moles = concentration × volume in dm³ = 0.40 × 0.0250 = 0.010 mol." }
    ] },
  { stem: "Hydrated copper(II) sulfate has the formula CuSO₄.xH₂O. A student heats 5.00 g of the blue crystals until all the water is removed. 3.20 g of white anhydrous copper(II) sulfate is left. (Mr of CuSO₄ = 160, Mr of H₂O = 18)",
    parts: [
      { p: "(a)", q: "Calculate the value of x.", marks: 3,
        points: ["Mass of water = 5.00 − 3.20 = 1.80 g", "Moles of CuSO₄ = 3.20 ÷ 160 = 0.0200 and moles of H₂O = 1.80 ÷ 18 = 0.100", "x = 0.100 ÷ 0.0200 = 5"],
        model: "Mass of water = 1.80 g. Moles of CuSO₄ = 0.0200; moles of water = 0.100. Ratio 0.0200 : 0.100 = 1 : 5, so x = 5 and the formula is CuSO₄.5H₂O." },
      { p: "(b)", q: "State how the student could make sure that all the water has been removed.", marks: 1,
        points: ["Heat and reweigh until the mass stays the same (heat to constant mass)"],
        model: "Keep heating, cooling and reweighing until the mass no longer changes." }
    ] }
]);

/* ---------------------------------------------------------------- 1(f) Ionic bonding */
Q("ig-ionic", [
  { stem: "Magnesium reacts with oxygen to form magnesium oxide, an ionic compound. The electronic configuration of magnesium is 2.8.2 and of oxygen is 2.6.",
    parts: [
      { p: "(a)", q: "Describe, in terms of electrons, how magnesium atoms and oxygen atoms form ions.", marks: 3,
        points: ["Magnesium atoms lose two electrons", "Oxygen atoms gain two electrons", "Electrons are transferred from magnesium to oxygen (allow both get full outer shells / forms Mg²⁺ and O²⁻)"],
        model: "Each magnesium atom loses its two outer electrons, which are transferred to an oxygen atom. The oxygen atom gains the two electrons. Both now have full outer shells, forming Mg²⁺ and O²⁻ ions." },
      { p: "(b)", q: "Give the formulae of the two ions in magnesium oxide.", marks: 1,
        points: ["Mg²⁺ and O²⁻ (both needed)"],
        model: "Mg²⁺ and O²⁻" },
      { p: "(c)", q: "Explain why magnesium oxide has a high melting point.", marks: 3,
        points: ["It has a giant (ionic) lattice structure", "Strong electrostatic forces of attraction between oppositely charged ions", "A lot of energy is needed to overcome these forces (do not accept intermolecular forces or molecules — scores 0)"],
        model: "Magnesium oxide has a giant ionic lattice. There are strong electrostatic forces of attraction between the oppositely charged Mg²⁺ and O²⁻ ions in all directions, so a lot of energy is needed to overcome them." },
      { p: "(d)", q: "Magnesium oxide has a much higher melting point than sodium chloride. Suggest why.", marks: 2,
        points: ["The ions in magnesium oxide have bigger charges (2+ and 2− compared with 1+ and 1−)", "So the forces of attraction between the ions are stronger"],
        model: "Mg²⁺ and O²⁻ have charges of 2, but Na⁺ and Cl⁻ only have charges of 1. The bigger charges attract each other more strongly, so more energy is needed to separate them." }
    ] },
  { stem: "This question is about ionic compounds.",
    parts: [
      { p: "(a)", q: "Write the formulae of: (i) aluminium oxide, (ii) calcium nitrate, (iii) ammonium sulfate.", marks: 3,
        points: ["Al₂O₃", "Ca(NO₃)₂", "(NH₄)₂SO₄"],
        model: "(i) Al³⁺ and O²⁻ → Al₂O₃. (ii) Ca²⁺ and NO₃⁻ → Ca(NO₃)₂. (iii) NH₄⁺ and SO₄²⁻ → (NH₄)₂SO₄." },
      { p: "(b)", q: "Sodium chloride does not conduct electricity when it is solid, but it does conduct when it is molten. Explain why.", marks: 3,
        points: ["It contains ions", "In the solid the ions are fixed in place (in the lattice) and cannot move", "When molten the ions are free to move and carry the charge (do not accept electrons moving)"],
        model: "Sodium chloride is made of ions. In the solid, the ions are held in fixed positions in the lattice, so they cannot move. When it melts, the ions are free to move, so they can carry charge through the liquid." }
    ] }
]);

/* ---------------------------------------------------------------- 1(g) Covalent bonding */
Q("ig-covalent", [
  { stem: "Methane, CH₄, and ammonia, NH₃, are simple molecular substances.",
    parts: [
      { p: "(a)", q: "What is meant by a covalent bond?", marks: 2,
        points: ["A shared pair of electrons", "The electrostatic attraction between the shared pair and the nuclei of the two atoms"],
        model: "A covalent bond is the strong electrostatic attraction between a shared pair of electrons and the nuclei of the two bonded atoms." },
      { p: "(b)", q: "Describe the dot-and-cross diagram of ammonia, showing outer electrons only.", marks: 2,
        points: ["Three shared pairs: each between N and an H (one dot and one cross in each)", "One lone (non-bonding) pair on the nitrogen"],
        model: "Nitrogen shares one pair of electrons with each of the three hydrogen atoms (a dot and a cross in each overlap). The nitrogen also has one pair of electrons that are not shared (a lone pair), giving it 8 outer electrons." },
      { p: "(c)", q: "Explain why methane has a low boiling point.", marks: 2,
        points: ["The intermolecular forces (forces between the molecules) are weak", "So little energy is needed to overcome them (do not accept covalent bonds break — scores 0)"],
        model: "Methane is made of small molecules with weak intermolecular forces between them. Little energy is needed to overcome these forces, so it boils at a low temperature. The covalent bonds do not break." },
      { p: "(d)", q: "The boiling points of the alkanes increase as the molecules get bigger. Explain why.", marks: 2,
        points: ["Bigger molecules (higher relative molecular mass) have stronger intermolecular forces", "So more energy is needed to overcome them"],
        model: "As the molecules get bigger, the intermolecular forces get stronger, so more energy is needed to separate the molecules." }
    ] },
  { stem: "Diamond, graphite and C₆₀ fullerene are all made of carbon atoms.",
    parts: [
      { p: "(a)", q: "Explain why diamond is very hard.", marks: 2,
        points: ["Each carbon atom is bonded to four others (giant covalent structure)", "By strong covalent bonds, which need a lot of energy to break"],
        model: "Diamond has a giant covalent structure. Each carbon atom is joined to four other carbon atoms by strong covalent bonds, so it is very difficult to break apart." },
      { p: "(b)", q: "Explain why graphite conducts electricity.", marks: 2,
        points: ["Each carbon atom forms only three bonds", "So there are delocalised electrons that can move through the structure"],
        model: "Each carbon atom in graphite is bonded to only three others, so one electron from each atom is delocalised. These electrons can move between the layers and carry charge." },
      { p: "(c)", q: "Explain why graphite can be used as a lubricant.", marks: 2,
        points: ["It is made of layers", "The forces between the layers are weak, so the layers can slide over each other"],
        model: "Graphite has layers of carbon atoms with only weak forces between the layers, so the layers slide over each other easily." },
      { p: "(d)", q: "C₆₀ fullerene has a much lower melting point than diamond. Explain why.", marks: 2,
        points: ["C₆₀ is made of (simple) molecules / is simple molecular", "Only weak intermolecular forces need to be overcome, not strong covalent bonds"],
        model: "C₆₀ is made of separate molecules. Melting it only overcomes the weak forces between the molecules. Melting diamond means breaking strong covalent bonds." }
    ] },
  { stem: "The table gives information about four substances, P, Q, R and S.",
    table: { head: ["Substance", "Melting point in °C", "Conducts when solid?", "Conducts when molten?"], rows: [["P", "1083", "yes", "yes"], ["Q", "770", "no", "yes"], ["R", "−7", "no", "no"], ["S", "1710", "no", "no"]] },
    parts: [
      { p: "", q: "Give the type of structure of each substance. Choose from: giant covalent, giant ionic, metallic, simple molecular.", marks: 4,
        points: ["P: metallic", "Q: giant ionic", "R: simple molecular", "S: giant covalent"],
        model: "P conducts as a solid and liquid and has a high melting point: metallic. Q only conducts when molten: giant ionic. R has a low melting point and does not conduct: simple molecular. S has a very high melting point and never conducts: giant covalent." }
    ] }
]);

/* ---------------------------------------------------------------- 1(h) Metallic bonding */
Q("ig-metallic", [
  { stem: "Metals such as sodium, magnesium and copper have metallic bonding.",
    parts: [
      { p: "(a)", q: "Describe the structure and bonding in a metal.", marks: 3,
        points: ["A (giant) lattice of positive (metal) ions", "A sea of delocalised electrons", "Strong electrostatic attraction between the positive ions and the delocalised electrons"],
        model: "A metal is a giant lattice of positive ions surrounded by a sea of delocalised electrons. Metallic bonding is the strong electrostatic attraction between the positive ions and the delocalised electrons." },
      { p: "(b)", q: "Explain why metals conduct electricity.", marks: 2,
        points: ["They have delocalised electrons", "Which can move through the structure (and carry charge)"],
        model: "The delocalised electrons are free to move through the metal, so they carry the current." },
      { p: "(c)", q: "Explain why metals are malleable.", marks: 2,
        points: ["The ions are arranged in layers", "The layers can slide over each other (without the bonding breaking)"],
        model: "The positive ions are arranged in layers. When a force is applied, the layers slide over each other, and the delocalised electrons still hold them together." },
      { p: "(d)", q: "Magnesium has a higher melting point than sodium. Suggest why.", marks: 2,
        points: ["Magnesium ions have a bigger charge (2+ compared with 1+) / magnesium gives more delocalised electrons per atom", "So there is a stronger attraction between the ions and the delocalised electrons"],
        model: "Each magnesium atom gives two electrons to the sea of electrons and forms Mg²⁺ ions, while sodium gives only one and forms Na⁺. The attraction is stronger in magnesium, so more energy is needed to melt it." }
    ] }
]);

/* ---------------------------------------------------------------- 1(i) Electrolysis */
Q("ig-electrolysis", [
  { stem: "A student electrolyses molten lead(II) bromide, PbBr₂, using inert electrodes.",
    parts: [
      { p: "(a)", q: "Explain why the lead(II) bromide must be molten.", marks: 1,
        points: ["So the ions are free to move (do not accept electrons)"],
        model: "In the solid the ions cannot move. When it is molten the ions are free to move to the electrodes." },
      { p: "(b)", q: "Name the products at the cathode (negative electrode) and the anode (positive electrode).", marks: 2,
        points: ["Cathode: lead", "Anode: bromine"],
        model: "Lead forms at the cathode and bromine at the anode." },
      { p: "(c)", q: "Write the half-equation for the reaction at the cathode.", marks: 2,
        points: ["Pb²⁺ and e⁻ on the left, Pb on the right", "Pb²⁺ + 2e⁻ → Pb (correctly balanced)"],
        model: "Pb²⁺ + 2e⁻ → Pb" },
      { p: "(d)", q: "Write the half-equation for the reaction at the anode.", marks: 2,
        points: ["Br⁻ on the left, Br₂ and e⁻ on the right (allow 2Br⁻ − 2e⁻ → Br₂)", "2Br⁻ → Br₂ + 2e⁻ (correctly balanced)"],
        model: "2Br⁻ → Br₂ + 2e⁻" },
      { p: "(e)", q: "Explain why the reaction at the cathode is described as reduction.", marks: 1,
        points: ["The lead ions gain electrons"],
        model: "Reduction is gain of electrons, and each Pb²⁺ ion gains two electrons." }
    ] },
  { stem: "A student electrolyses some aqueous solutions using inert electrodes.",
    parts: [
      { p: "(a)", q: "Name the product at each electrode when concentrated sodium chloride solution is electrolysed.", marks: 2,
        points: ["Cathode: hydrogen", "Anode: chlorine"],
        model: "Hydrogen at the cathode and chlorine at the anode." },
      { p: "(b)", q: "Explain why hydrogen, not sodium, is produced at the cathode.", marks: 2,
        points: ["The solution contains hydrogen ions (from water)", "Sodium is more reactive than hydrogen, so hydrogen ions are discharged instead"],
        model: "Water provides hydrogen ions as well as the sodium ions. Sodium is more reactive than hydrogen, so the hydrogen ions gain electrons instead and hydrogen gas forms." },
      { p: "(c)", q: "Name the compound left in the solution at the end.", marks: 1,
        points: ["Sodium hydroxide"],
        model: "Sodium hydroxide (Na⁺ and OH⁻ ions are left)." },
      { p: "(d)", q: "Give the test for chlorine and its result.", marks: 2,
        points: ["Damp (blue) litmus paper", "Is bleached / turns white (allow turns red then white)"],
        model: "Hold damp blue litmus paper in the gas. Chlorine turns it red and then bleaches it white." },
      { p: "(e)", q: "Name the products at each electrode when copper(II) sulfate solution is electrolysed.", marks: 2,
        points: ["Cathode: copper", "Anode: oxygen"],
        model: "Copper at the cathode (copper is less reactive than hydrogen) and oxygen at the anode (from hydroxide ions, because sulfate ions are not discharged)." }
    ] }
]);

})(window.SUBJECT.parts[1].sections);
