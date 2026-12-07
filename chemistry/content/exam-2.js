/* Exam-style questions for IGCSE Topic 2 (Inorganic chemistry). Same format as exam-1.js. */
(function (secs) {
const by = {}; secs.forEach(s => { by[s.id] = s; });
function Q(id, list) {
  const s = by[id]; if (!s) throw new Error('Exam-style questions: no topic ' + id);
  s.exam = s.exam || [];
  list.forEach(g => g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined }))));
}

/* ---------------------------------------------------------------- 2(a) Group 1 */
Q("ig-group1", [
  { stem: "Lithium, sodium and potassium are in Group 1 of the Periodic Table. A teacher adds a small piece of sodium to a trough of water containing a few drops of universal indicator.",
    parts: [
      { p: "(a)", q: "Give two observations the students would see.", marks: 2,
        points: ["Floats", "Moves around (on the surface)", "Fizzes / bubbles (of gas)", "Melts into a ball", "Gets smaller / disappears", "Indicator turns blue / purple (ignore colourless gas)"],
        model: "Any two of: it floats, it whizzes around on the surface, it fizzes, it melts into a ball and it gets smaller until it disappears. The universal indicator turns purple." },
      { p: "(b)", q: "Write the balanced equation for the reaction of sodium with water.", marks: 2,
        points: ["Correct formulae: Na + H₂O → NaOH + H₂", "Correctly balanced: 2Na + 2H₂O → 2NaOH + H₂"],
        model: "2Na + 2H₂O → 2NaOH + H₂" },
      { p: "(c)", q: "Potassium reacts more vigorously with water than sodium does. Explain why, in terms of electronic structure.", marks: 3,
        points: ["Potassium atoms are bigger / have more shells, so the outer electron is further from the nucleus", "More shielding by inner electrons / weaker attraction between the nucleus and the outer electron", "So the outer electron is lost more easily"],
        model: "A potassium atom has one more shell than a sodium atom, so its outer electron is further from the nucleus and more shielded by the inner electrons. The attraction between the nucleus and the outer electron is weaker, so potassium loses its outer electron more easily." },
      { p: "(d)", q: "Predict how the reaction of rubidium with water compares with potassium.", marks: 1,
        points: ["More vigorous / faster (allow explodes)"],
        model: "Rubidium is further down Group 1, so it reacts even more vigorously – it may explode." }
    ] },
  { stem: "Sodium is stored under oil. When a piece of sodium is cut, the fresh surface is shiny but it quickly goes dull.",
    parts: [
      { p: "(a)", q: "Explain why sodium is stored under oil.", marks: 1,
        points: ["To stop it reacting with oxygen / water (vapour) in the air"],
        model: "The oil keeps air and moisture away, because sodium reacts with oxygen and water." },
      { p: "(b)", q: "Explain why the cut surface goes dull.", marks: 2,
        points: ["Sodium reacts with oxygen (in the air)", "A layer of sodium oxide forms on the surface"],
        model: "The sodium reacts with oxygen in the air, forming a dull layer of sodium oxide on the surface." },
      { p: "(c)", q: "Write the balanced equation for the reaction of sodium with oxygen.", marks: 2,
        points: ["Correct formulae: Na + O₂ → Na₂O", "Balanced: 4Na + O₂ → 2Na₂O"],
        model: "4Na + O₂ → 2Na₂O" }
    ] }
]);

/* ---------------------------------------------------------------- 2(b) Group 7 */
Q("ig-group7", [
  { stem: "The table gives some information about the halogens.",
    table: { head: ["Halogen", "Colour", "State at room temperature"], rows: [["fluorine", "pale yellow", "gas"], ["chlorine", "yellow-green", "gas"], ["bromine", "red-brown", "liquid"], ["iodine", "grey-black", "solid"], ["astatine", "", ""]] },
    parts: [
      { p: "(a)", q: "Predict the colour and state of astatine at room temperature.", marks: 2,
        points: ["Black (allow very dark grey / dark brown)", "Solid"],
        model: "Astatine would be a black solid – the halogens get darker and their melting points rise down the group." },
      { p: "(b)", q: "Explain why the boiling points of the halogens increase down the group.", marks: 2,
        points: ["The molecules get bigger (allow relative molecular mass increases)", "So the intermolecular forces get stronger and need more energy to overcome (do not accept covalent bonds break)"],
        model: "Down the group the molecules get bigger, so the forces between the molecules get stronger. More energy is needed to overcome them, so the boiling point rises." }
    ] },
  { stem: "A student adds chlorine water to colourless potassium bromide solution.",
    parts: [
      { p: "(a)", q: "State what the student sees.", marks: 1,
        points: ["The solution turns orange (allow yellow / orange-brown)"],
        model: "The colourless solution turns orange as bromine forms." },
      { p: "(b)", q: "Write the balanced equation for the reaction.", marks: 2,
        points: ["Correct formulae: Cl₂ + KBr → KCl + Br₂", "Balanced: Cl₂ + 2KBr → 2KCl + Br₂"],
        model: "Cl₂ + 2KBr → 2KCl + Br₂" },
      { p: "(c)", q: "Write the ionic equation for the reaction.", marks: 2,
        points: ["Cl₂ + Br⁻ → Cl⁻ + Br₂ (correct species)", "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂ (balanced)"],
        model: "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂ (the potassium ions are spectator ions)." },
      { p: "(d)", q: "Explain, in terms of electrons, which species is oxidised.", marks: 2,
        points: ["Bromide ions (Br⁻)", "Because they lose electrons"],
        model: "The bromide ions are oxidised, because each Br⁻ ion loses an electron to form bromine." },
      { p: "(e)", q: "The student then adds iodine solution to potassium chloride solution. Explain why there is no reaction.", marks: 1,
        points: ["Iodine is less reactive than chlorine (so cannot displace it)"],
        model: "Iodine is less reactive than chlorine, so it cannot displace chlorine from its compound." }
    ] }
]);

/* ---------------------------------------------------------------- 2(c) Gases in the atmosphere */
Q("ig-air", [
  { stem: "A student uses this method to find the percentage of oxygen in air. She puts damp iron wool at the top of a measuring cylinder and stands it upside down in a trough of water. At the start there is 50.0 cm³ of air in the cylinder. After one week the volume of gas is 39.5 cm³.",
    parts: [
      { p: "(a)", q: "Explain why the volume of gas decreases.", marks: 1,
        points: ["The iron reacts with (uses up) the oxygen (allow the iron rusts)"],
        model: "The iron rusts, which uses up the oxygen in the air, so water rises up the cylinder to take its place." },
      { p: "(b)", q: "Calculate the percentage of oxygen in the air from these results.", marks: 2,
        points: ["50.0 − 39.5 = 10.5 cm³", "10.5 ÷ 50.0 × 100 = 21%"],
        model: "Volume of oxygen = 50.0 − 39.5 = 10.5 cm³. Percentage = 10.5 ÷ 50.0 × 100 = 21%." },
      { p: "(c)", q: "Suggest why the experiment is left for a week.", marks: 1,
        points: ["Rusting is slow / to make sure all the oxygen has reacted"],
        model: "Rusting is a slow reaction, so it takes a long time for all the oxygen to be used up." },
      { p: "(d)", q: "Name the main gas left in the cylinder at the end.", marks: 1,
        points: ["Nitrogen"],
        model: "Nitrogen (about 78% of air)." }
    ] },
  { stem: "This question is about reactions of oxygen and carbon dioxide.",
    parts: [
      { p: "(a)", q: "Magnesium burns in oxygen. Give two observations.", marks: 2,
        points: ["Bright white light / flame", "White solid / powder forms"],
        model: "It burns with a very bright white flame and leaves a white powder (magnesium oxide)." },
      { p: "(b)", q: "Sulfur burns in oxygen. The product is dissolved in water and universal indicator is added. State the colour and explain your answer.", marks: 2,
        points: ["Red / orange", "Sulfur dioxide is an acidic oxide / non-metal oxides form acids (allow pH below 7)"],
        model: "Red or orange: sulfur dioxide is a non-metal oxide, so it dissolves to form an acidic solution." },
      { p: "(c)", q: "Green copper(II) carbonate decomposes when heated. Write the equation and give the colour change.", marks: 2,
        points: ["CuCO₃ → CuO + CO₂", "Green to black"],
        model: "CuCO₃ → CuO + CO₂. The green solid turns black." },
      { p: "(d)", q: "Explain how increasing amounts of carbon dioxide in the atmosphere may cause climate change.", marks: 2,
        points: ["Carbon dioxide is a greenhouse gas", "It absorbs / traps heat (infrared) given off by the Earth, so the temperature of the Earth rises"],
        model: "Carbon dioxide is a greenhouse gas. It absorbs heat radiated from the Earth's surface and stops it escaping into space, so the average temperature rises." }
    ] }
]);

/* ---------------------------------------------------------------- 2(d) Reactivity series */
Q("ig-reactivity", [
  { stem: "A student adds pieces of four metals to solutions of metal sulfates. ✓ means a reaction happened and ✗ means no reaction.",
    table: { head: ["Metal", "Magnesium sulfate", "Zinc sulfate", "Copper(II) sulfate"], rows: [["magnesium", "–", "✓", "✓"], ["zinc", "✗", "–", "✓"], ["copper", "✗", "✗", "–"], ["metal R", "✗", "✓", "✓"]] },
    parts: [
      { p: "(a)", q: "Put the four metals in order of reactivity, most reactive first.", marks: 2,
        points: ["Magnesium most reactive and copper least reactive", "R between magnesium and zinc: magnesium, R, zinc, copper"],
        model: "Magnesium, R, zinc, copper. R displaces zinc but not magnesium." },
      { p: "(b)", q: "Describe what the student sees when zinc is added to blue copper(II) sulfate solution.", marks: 2,
        points: ["A brown / pink-brown solid forms (on the zinc)", "The blue colour fades / solution becomes colourless"],
        model: "A brown coating of copper forms on the zinc, and the blue solution fades to colourless." },
      { p: "(c)", q: "Write the word equation for this reaction.", marks: 1,
        points: ["zinc + copper(II) sulfate → zinc sulfate + copper"],
        model: "zinc + copper(II) sulfate → zinc sulfate + copper" },
      { p: "(d)", q: "Explain, in terms of electrons, why this is a redox reaction.", marks: 2,
        points: ["Zinc atoms lose electrons, so zinc is oxidised", "Copper ions gain electrons, so copper ions are reduced"],
        model: "Zinc atoms lose two electrons each (oxidation) and copper(II) ions gain two electrons each (reduction). Both happen at once, so it is a redox reaction." }
    ] },
  { stem: "A student sets up three test tubes, each containing an iron nail. Tube A: nail in tap water, open to the air. Tube B: nail in boiled water with a layer of oil on top. Tube C: nail in dry air with anhydrous calcium chloride, with a stopper.",
    parts: [
      { p: "(a)", q: "In which tube does the nail rust?", marks: 1,
        points: ["A"],
        model: "Tube A." },
      { p: "(b)", q: "Explain why the water in tube B is boiled and covered with oil.", marks: 2,
        points: ["Boiling removes dissolved air / oxygen", "The oil stops air (oxygen) dissolving back into the water"],
        model: "Boiling drives out the air dissolved in the water, and the oil layer stops more air dissolving, so there is no oxygen." },
      { p: "(c)", q: "What do the results show about the conditions needed for rusting?", marks: 1,
        points: ["Both water and oxygen (air) are needed"],
        model: "Iron needs both water and oxygen to rust." },
      { p: "(d)", q: "Galvanised iron is coated with zinc. Explain why galvanised iron does not rust even when the zinc coating is scratched.", marks: 2,
        points: ["Zinc is more reactive than iron", "So zinc reacts / corrodes instead of the iron (sacrificial protection) (allow zinc loses electrons instead of iron)"],
        model: "Zinc is more reactive than iron, so it reacts with water and oxygen instead of the iron. This is sacrificial protection." }
    ] }
]);

/* ---------------------------------------------------------------- 2(e) Extraction and uses of metals */
Q("ig-extraction", [
  { stem: "Iron is extracted from iron ore (haematite, Fe₂O₃) in a blast furnace.",
    parts: [
      { p: "(a)", q: "Name two raw materials, other than iron ore, put into the blast furnace.", marks: 2,
        points: ["Coke (allow carbon)", "Limestone (allow calcium carbonate)", "(Hot) air"],
        model: "Any two of: coke, limestone, hot air." },
      { p: "(b)", q: "Write the balanced equation for the reduction of iron(III) oxide by carbon monoxide.", marks: 2,
        points: ["Correct formulae: Fe₂O₃ + CO → Fe + CO₂", "Balanced: Fe₂O₃ + 3CO → 2Fe + 3CO₂"],
        model: "Fe₂O₃ + 3CO → 2Fe + 3CO₂" },
      { p: "(c)", q: "Explain the purpose of the limestone.", marks: 3,
        points: ["Limestone decomposes to calcium oxide (and carbon dioxide)", "Calcium oxide reacts with silicon dioxide (sand) impurities", "Forming slag (calcium silicate), which is removed"],
        model: "The heat decomposes limestone into calcium oxide and carbon dioxide. The calcium oxide reacts with the acidic impurity silicon dioxide to form slag (calcium silicate), which floats on the molten iron and is removed." },
      { p: "(d)", q: "Explain why aluminium cannot be extracted by heating its oxide with carbon.", marks: 2,
        points: ["Aluminium is more reactive than carbon", "So carbon cannot reduce aluminium oxide; electrolysis must be used"],
        model: "Aluminium is above carbon in the reactivity series, so carbon cannot remove the oxygen from aluminium oxide. Electrolysis is used instead." }
    ] },
  { stem: "Aluminium is extracted by the electrolysis of aluminium oxide dissolved in molten cryolite. The electrodes are made of carbon.",
    parts: [
      { p: "(a)", q: "Explain why the aluminium oxide is dissolved in molten cryolite.", marks: 2,
        points: ["It lowers the melting point / operating temperature", "So less energy is needed (allow cheaper)"],
        model: "Aluminium oxide has a very high melting point. Dissolving it in cryolite means the electrolysis can be done at a lower temperature, which saves energy and money." },
      { p: "(b)", q: "Write the half-equation for the formation of aluminium at the cathode.", marks: 2,
        points: ["Al³⁺ and e⁻ on the left, Al on the right", "Al³⁺ + 3e⁻ → Al"],
        model: "Al³⁺ + 3e⁻ → Al" },
      { p: "(c)", q: "Explain why the positive electrodes have to be replaced regularly.", marks: 2,
        points: ["Oxygen is formed at the positive electrode (anode)", "It reacts with the carbon to form carbon dioxide, so the electrode burns away"],
        model: "Oxygen forms at the anode. At the high temperature it reacts with the carbon anode, forming carbon dioxide, so the anode wears away." },
      { p: "(d)", q: "Give two properties of aluminium that make it suitable for aircraft bodies.", marks: 2,
        points: ["Low density (allow light)", "Resists corrosion", "Strong (when alloyed)"],
        model: "It has a low density and it resists corrosion (and its alloys are strong)." }
    ] }
]);

/* ---------------------------------------------------------------- 2(f) Acids, alkalis and titrations */
Q("ig-acids", [
  { stem: "This question is about acids and alkalis.",
    parts: [
      { p: "(a)", q: "Give the colour of: (i) phenolphthalein in an alkali, (ii) methyl orange in an acid.", marks: 2,
        points: ["Pink (allow magenta)", "Red (allow pink-red)"],
        model: "(i) Pink. (ii) Red." },
      { p: "(b)", q: "Define an acid in terms of protons.", marks: 1,
        points: ["A proton (H⁺) donor"],
        model: "An acid is a proton donor." },
      { p: "(c)", q: "Write the ionic equation for neutralisation.", marks: 1,
        points: ["H⁺ + OH⁻ → H₂O"],
        model: "H⁺(aq) + OH⁻(aq) → H₂O(l)" },
      { p: "(d)", q: "Sodium hydroxide solution is added slowly to hydrochloric acid until it is in excess. Describe how the pH changes.", marks: 2,
        points: ["The pH starts low (about 1) and increases", "Reaches 7 (at neutralisation) then goes above 7 (allow ends at about 13–14)"],
        model: "The pH starts at about 1 and rises. It reaches 7 when the acid is exactly neutralised, then rises to about 13 when the alkali is in excess." }
    ] },
  { stem: "A student finds the concentration of a sodium hydroxide solution by titration. She puts 25.0 cm³ of the solution in a conical flask with a few drops of indicator and adds 0.100 mol/dm³ hydrochloric acid from a burette.\nNaOH + HCl → NaCl + H₂O",
    table: { head: ["Titration", "Rough", "1", "2", "3"], rows: [["Volume of acid added in cm³", "23.40", "22.55", "22.45", "22.50"]] },
    parts: [
      { p: "(a)", q: "Name the piece of apparatus used to measure 25.0 cm³ of sodium hydroxide solution.", marks: 1,
        points: ["(Volumetric) pipette (do not accept measuring cylinder)"],
        model: "A pipette (with a pipette filler)." },
      { p: "(b)", q: "Calculate the mean volume of acid to use in the calculation.", marks: 2,
        points: ["Uses titrations 1, 2 and 3 only (ignores the rough titration)", "22.50 cm³"],
        model: "Ignore the rough titration. Mean = (22.55 + 22.45 + 22.50) ÷ 3 = 22.50 cm³." },
      { p: "(c)", q: "Calculate the number of moles of hydrochloric acid in your mean volume.", marks: 1,
        points: ["0.100 × 22.50 ÷ 1000 = 0.00225 mol (allow error carried forward)"],
        model: "Moles = 0.100 × 22.50 ÷ 1000 = 0.00225 mol" },
      { p: "(d)", q: "Calculate the concentration of the sodium hydroxide solution in mol/dm³.", marks: 2,
        points: ["Moles of NaOH = 0.00225 (1 : 1)", "0.00225 ÷ 0.0250 = 0.0900 mol/dm³"],
        model: "The equation is 1 : 1, so moles of NaOH = 0.00225. Concentration = 0.00225 ÷ 0.0250 = 0.0900 mol/dm³." },
      { p: "(e)", q: "Give one reason why the conical flask is swirled and stood on a white tile.", marks: 1,
        points: ["Swirling mixes the solutions / white tile makes the colour change easier to see"],
        model: "Swirling mixes the acid in, and the white tile makes it easier to see the exact moment the indicator changes colour." }
    ] }
]);

/* ---------------------------------------------------------------- 2(g) Making salts */
Q("ig-salts", [
  { stem: "A student makes crystals of hydrated copper(II) sulfate from copper(II) oxide (an insoluble black solid) and dilute sulfuric acid.",
    parts: [
      { p: "(a)", q: "Write the balanced equation for the reaction.", marks: 1,
        points: ["CuO + H₂SO₄ → CuSO₄ + H₂O"],
        model: "CuO + H₂SO₄ → CuSO₄ + H₂O" },
      { p: "(b)", q: "Describe how the student could make pure, dry crystals of hydrated copper(II) sulfate.", marks: 6,
        points: ["Warm the dilute sulfuric acid (in a beaker)", "Add copper(II) oxide a little at a time, stirring", "Until it is in excess / no more dissolves (black solid left)", "Filter to remove the excess copper(II) oxide", "Heat the filtrate to evaporate some water / until crystals start to form", "Leave to cool and crystallise, then filter off the crystals and dry them (between filter paper)"],
        model: "Warm some dilute sulfuric acid. Add copper(II) oxide a spatula at a time, stirring, until no more dissolves and black solid is left over. Filter off the excess copper(II) oxide. Heat the blue filtrate in an evaporating basin until crystals start to form, then leave it to cool so crystals grow. Filter off the crystals and pat them dry with filter paper." },
      { p: "(c)", q: "Explain why the copper(II) oxide is added in excess.", marks: 1,
        points: ["To make sure all the acid has reacted (so the salt is not contaminated with acid)"],
        model: "So that all of the sulfuric acid reacts, and the excess solid is easy to filter off." }
    ] },
  { stem: "This question is about soluble and insoluble salts.",
    parts: [
      { p: "(a)", q: "Which three of these salts are insoluble in water?\nbarium sulfate, sodium nitrate, silver chloride, potassium carbonate, calcium carbonate", marks: 2,
        points: ["All three correct: barium sulfate, silver chloride, calcium carbonate (2 marks)", "Two correct and no wrong answers (1 mark)"],
        model: "Barium sulfate, silver chloride and calcium carbonate. All sodium, potassium and nitrate salts are soluble." },
      { p: "(b)", q: "Describe how you could make a pure, dry sample of barium sulfate.", marks: 4,
        points: ["Mix solutions of a soluble barium salt (e.g. barium chloride) and a soluble sulfate (e.g. sodium sulfate or sulfuric acid)", "Filter the mixture", "Wash the solid (residue) with distilled water", "Dry it (in a warm oven / between filter paper)"],
        model: "Mix barium chloride solution with sodium sulfate solution. A white precipitate of barium sulfate forms. Filter it off, wash it on the filter paper with distilled water, then dry it in a warm oven." },
      { p: "(c)", q: "Write the ionic equation, with state symbols, for the formation of barium sulfate.", marks: 2,
        points: ["Ba²⁺ + SO₄²⁻ → BaSO₄", "State symbols: (aq) + (aq) → (s)"],
        model: "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)" },
      { p: "(d)", q: "Sodium chloride is made from sodium hydroxide and hydrochloric acid by titration, not by adding an excess of one reactant. Explain why.", marks: 2,
        points: ["Both reactants are soluble / both are solutions", "So an excess could not be filtered off and would contaminate the salt"],
        model: "Sodium hydroxide and hydrochloric acid are both solutions. If you added too much of either, you could not filter the extra off. Titration finds exactly the right amounts." }
    ] }
]);

/* ---------------------------------------------------------------- 2(h) Chemical tests */
Q("ig-tests", [
  { stem: "A student does some tests on a white solid, W.",
    table: { head: ["Test", "Observation"], rows: [["Flame test", "lilac flame"], ["Dissolve in water, add dilute hydrochloric acid, then barium chloride solution", "white precipitate"]] },
    parts: [
      { p: "(a)", q: "Describe how to carry out a flame test.", marks: 2,
        points: ["Dip a clean (nichrome / platinum) wire loop in the solid (allow moistened with hydrochloric acid)", "Hold it in a (blue / hot) Bunsen burner flame"],
        model: "Clean a nichrome wire loop by dipping it in hydrochloric acid, dip it into the solid, then hold it in the hottest (blue) part of a Bunsen flame." },
      { p: "(b)", q: "Identify the positive ion in W.", marks: 1,
        points: ["Potassium (K⁺)"],
        model: "Potassium ions, K⁺." },
      { p: "(c)", q: "Identify the negative ion in W, and explain why hydrochloric acid is added first.", marks: 2,
        points: ["Sulfate (SO₄²⁻)", "To remove carbonate ions (which would also give a white precipitate)"],
        model: "Sulfate ions. The acid reacts with any carbonate ions, which would otherwise also form a white precipitate with barium chloride." },
      { p: "(d)", q: "Give the formula of W.", marks: 1,
        points: ["K₂SO₄"],
        model: "K₂SO₄" }
    ] },
  { stem: "A student adds sodium hydroxide solution to solutions of four compounds, A, B, C and D.",
    table: { head: ["Solution", "Observation"], rows: [["A", "blue precipitate"], ["B", "green precipitate"], ["C", "orange-brown precipitate"], ["D", "no precipitate; when warmed, a gas turns damp red litmus paper blue"]] },
    parts: [
      { p: "(a)", q: "Identify the positive ion in each of A, B, C and D.", marks: 4,
        points: ["A: Cu²⁺ (copper(II))", "B: Fe²⁺ (iron(II))", "C: Fe³⁺ (iron(III))", "D: NH₄⁺ (ammonium)"],
        model: "A copper(II), Cu²⁺. B iron(II), Fe²⁺. C iron(III), Fe³⁺. D ammonium, NH₄⁺." },
      { p: "(b)", q: "Name the gas given off by D.", marks: 1,
        points: ["Ammonia"],
        model: "Ammonia, NH₃." },
      { p: "(c)", q: "Write the ionic equation for the reaction in C.", marks: 2,
        points: ["Fe³⁺ + OH⁻ → Fe(OH)₃ (correct species)", "Fe³⁺ + 3OH⁻ → Fe(OH)₃ (balanced)"],
        model: "Fe³⁺ + 3OH⁻ → Fe(OH)₃" }
    ] },
  { stem: "This question is about tests for gases and for water.",
    parts: [
      { p: "(a)", q: "Describe a chemical test to show that a liquid contains water.", marks: 2,
        points: ["Add (white) anhydrous copper(II) sulfate (allow blue cobalt chloride paper)", "It turns blue (allow cobalt chloride turns pink)"],
        model: "Add white anhydrous copper(II) sulfate. It turns blue if water is present." },
      { p: "(b)", q: "Describe a physical test to show that the water is pure.", marks: 1,
        points: ["It boils at exactly 100 °C (allow freezes / melts at 0 °C)"],
        model: "Pure water boils at exactly 100 °C." },
      { p: "(c)", q: "Give the test and result for carbon dioxide.", marks: 2,
        points: ["Bubble through limewater", "Turns milky / cloudy"],
        model: "Bubble the gas through limewater: it turns milky." },
      { p: "(d)", q: "Give the tests and results for hydrogen and for oxygen.", marks: 2,
        points: ["Hydrogen: a lighted splint gives a (squeaky) pop", "Oxygen: relights a glowing splint"],
        model: "Hydrogen pops with a lighted splint. Oxygen relights a glowing splint." }
    ] }
]);

})(window.SUBJECT.parts[1].sections);
