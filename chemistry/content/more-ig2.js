/* More exam questions for IGCSE Topic 2 (Inorganic chemistry), so each topic has a bank of 20.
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

/* ---------------------------------------------------------------- 2(a) Group 1 */
Q("ig-group1", [
  ["Describe the reaction of lithium with water.", 2, ["Fizzes steadily / bubbles", "Floats and gets smaller (does not melt)"], "Lithium floats and fizzes steadily, slowly getting smaller. It does not melt."],
  ["Describe the reaction of potassium with water.", 2, ["Fizzes / moves very quickly; melts", "Lilac flame (may explode / spit)"], "Potassium reacts very vigorously: it melts, whizzes around, and the hydrogen burns with a lilac flame."],
  ["Write the balanced equation for lithium reacting with water.", 2, ["Formulae: Li + H₂O → LiOH + H₂", "2Li + 2H₂O → 2LiOH + H₂"], "2Li + 2H₂O → 2LiOH + H₂"],
  ["Write the balanced equation, with state symbols, for potassium reacting with water.", 3, ["2K + 2H₂O → 2KOH + H₂", "Balanced", "(s) + (l) → (aq) + (g)"], "2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g)"],
  ["Explain why the solution formed when sodium reacts with water turns universal indicator purple.", 1, ["Sodium hydroxide is formed, which is a strong alkali (contains OH⁻ ions)"], "The sodium hydroxide formed is an alkali, so the pH is high."],
  ["Explain why Group 1 elements are called alkali metals.", 1, ["They react with water to form alkaline solutions (hydroxides)"], "They react with water to make alkalis."],
  ["Give the electronic configuration of sodium and explain how it forms an ion.", 2, ["2.8.1", "Loses one electron to form Na⁺"], "Sodium is 2.8.1. It loses its one outer electron to form Na⁺ (2.8)."],
  ["Predict the formula of the compound formed between rubidium and chlorine.", 1, ["RbCl"], "RbCl – rubidium forms Rb⁺ ions."],
  ["Caesium is below rubidium. Predict two properties of caesium.", 2, ["Reacts very violently / explosively with water", "Soft / low melting point / forms CsOH and hydrogen / forms Cs⁺ ions"], "Caesium would react explosively with water, forming caesium hydroxide and hydrogen. It is very soft with a low melting point."],
  ["Explain why reactivity increases down Group 1.", 3, ["Atoms get larger / more shells", "Outer electron is further from the nucleus / more shielded, so less strongly attracted", "Outer electron is lost more easily"], "Down the group the atoms have more shells, so the outer electron is further from the nucleus and more shielded. It is attracted less strongly and lost more easily."],
  ["Describe a test to identify potassium ions in a compound, with the result.", 2, ["Flame test", "Lilac flame"], "Do a flame test: potassium gives a lilac flame."],
  ["Lithium, sodium and potassium all float on water. What does this tell you about their densities?", 1, ["They are less dense than water"], "Their densities are less than that of water (1 g/cm³)."],
  { stem: "Sodium burns in chlorine to form a white solid.",
    parts: [
      { p: "(a)", q: "Name the white solid and give its formula.", marks: 2, points: ["Sodium chloride", "NaCl"], model: "Sodium chloride, NaCl." },
      { p: "(b)", q: "Write the balanced equation.", marks: 2, points: ["Formulae Na + Cl₂ → NaCl", "2Na + Cl₂ → 2NaCl"], model: "2Na + Cl₂ → 2NaCl" },
      { p: "(c)", q: "Name the type of bonding in the product.", marks: 1, points: ["Ionic"], model: "Ionic." }
    ] },
  ["Explain why freshly cut lithium stays shiny for longer than freshly cut potassium.", 1, ["Lithium is less reactive, so it reacts with oxygen (air) more slowly"], "Lithium is less reactive than potassium, so it tarnishes in air more slowly."],
  ["Write the balanced equation for lithium reacting with oxygen.", 2, ["Formulae Li + O₂ → Li₂O", "4Li + O₂ → 2Li₂O"], "4Li + O₂ → 2Li₂O"],
  ["State why a teacher uses only a small piece of sodium in the water demonstration, and one other safety precaution.", 2, ["The reaction is vigorous / exothermic / can spit", "Safety screen / goggles / tongs / small trough"], "Sodium reacts vigorously and can spit, so only a small piece is used, behind a safety screen with goggles."]
]);

/* ---------------------------------------------------------------- 2(b) Group 7 */
Q("ig-group7", [
  ["Give the colour and physical state of chlorine, bromine and iodine at room temperature.", 3, ["Chlorine: yellow-green gas", "Bromine: red-brown liquid", "Iodine: grey-black solid (purple vapour)"], "Chlorine is a yellow-green gas, bromine a red-brown liquid and iodine a grey-black solid."],
  ["Describe the trend in reactivity down Group 7.", 1, ["Reactivity decreases down the group"], "The halogens get less reactive down the group."],
  ["Explain why reactivity decreases down Group 7.", 3, ["Atoms get larger / more shells", "Outer shell is further from the nucleus / more shielding, so weaker attraction for an incoming electron", "An electron is gained less easily"], "Down the group the atoms get bigger, so the outer shell is further from the nucleus and more shielded. The attraction for an extra electron is weaker, so it is gained less easily."],
  ["Predict what you would see when bromine water is added to potassium iodide solution, and write the word equation.", 3, ["Solution turns brown (darker)", "bromine + potassium iodide →", "potassium bromide + iodine"], "The solution turns brown as iodine forms. bromine + potassium iodide → potassium bromide + iodine"],
  ["Write the ionic equation for chlorine reacting with iodide ions.", 2, ["Cl₂ + I⁻ → Cl⁻ + I₂ (species)", "Cl₂ + 2I⁻ → 2Cl⁻ + I₂"], "Cl₂ + 2I⁻ → 2Cl⁻ + I₂"],
  ["In the reaction Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂, explain which species is reduced.", 2, ["Chlorine (Cl₂)", "Gains electrons"], "Chlorine is reduced because each chlorine atom gains an electron to become Cl⁻."],
  ["Explain why this is a redox reaction: Cl₂ + 2KI → 2KCl + I₂.", 2, ["Chlorine gains electrons (is reduced)", "Iodide ions lose electrons (are oxidised)"], "Chlorine is reduced (gains electrons) and iodide is oxidised (loses electrons) at the same time."],
  ["Predict the state of fluorine at room temperature and explain your prediction.", 2, ["Gas", "It has the lowest boiling point in the group (melting/boiling points increase down the group)"], "A gas – boiling points increase down Group 7, so fluorine, at the top, has the lowest."],
  ["Explain why the halogens exist as diatomic molecules.", 2, ["Each atom has 7 outer electrons", "Two atoms share a pair of electrons so both have a full outer shell (single covalent bond)"], "Each halogen atom has seven outer electrons; two atoms share one pair, giving each a full outer shell."],
  ["Describe the test for chlorine gas.", 2, ["Damp blue litmus paper", "Turns red then bleaches white"], "Hold damp blue litmus paper in the gas: it turns red and then white."],
  ["Hydrogen chloride gas is dissolved in water and in methylbenzene. Describe and explain the difference in pH.", 3, ["In water: acidic (pH low, about 1)", "In methylbenzene: neutral / not acidic", "In water HCl forms H⁺ ions; in methylbenzene it stays as molecules"], "In water the solution is strongly acidic because HCl dissociates into H⁺ and Cl⁻ ions. In methylbenzene it stays as HCl molecules, so it is not acidic."],
  ["Explain why iodine cannot displace chlorine from sodium chloride solution.", 1, ["Iodine is less reactive than chlorine"], "Iodine is less reactive than chlorine."],
  { stem: "A student adds halogen solutions to potassium halide solutions. ✓ = reaction, ✗ = no reaction.", table: { head: ["Halogen added", "Potassium chloride", "Potassium bromide", "Potassium iodide"], rows: [["chlorine", "–", "✓", "✓"], ["bromine", "✗", "–", "✓"], ["iodine", "✗", "✗", "–"]] },
    parts: [
      { p: "(a)", q: "Explain how the results show the order of reactivity.", marks: 2, points: ["Chlorine displaces both bromine and iodine, so it is most reactive", "Iodine displaces neither, so it is least reactive"], model: "Chlorine displaces both others, bromine displaces only iodine, and iodine displaces neither: chlorine > bromine > iodine." },
      { p: "(b)", q: "Name the products when bromine reacts with potassium iodide.", marks: 2, points: ["Potassium bromide", "Iodine"], model: "Potassium bromide and iodine." }
    ] },
  ["Astatine is below iodine. Predict whether astatine would displace iodine from potassium iodide. Explain.", 2, ["No", "Astatine is less reactive than iodine"], "No – astatine is below iodine, so it is less reactive."],
  ["Give the electronic configuration of chlorine and the charge on a chloride ion.", 2, ["2.8.7", "1−"], "Chlorine is 2.8.7; it gains one electron to form Cl⁻."],
  ["Hydrogen chloride dissolves in water to form hydrochloric acid. Name the ions present in hydrochloric acid.", 1, ["H⁺ and Cl⁻"], "Hydrogen ions (H⁺) and chloride ions (Cl⁻)."]
]);

/* ---------------------------------------------------------------- 2(c) Gases in the atmosphere */
Q("ig-air", [
  ["Give the approximate percentages of nitrogen, oxygen, argon and carbon dioxide in dry air.", 2, ["Nitrogen 78% and oxygen 21%", "Argon 0.9% and carbon dioxide 0.04%"], "Nitrogen 78%, oxygen 21%, argon 0.9%, carbon dioxide 0.04%."],
  ["Describe an experiment using copper to find the percentage of oxygen in air.", 4, ["Pass a known volume of air (e.g. 100 cm³) between two gas syringes", "Over heated copper (in a tube)", "Until the volume stops changing; let it cool", "Volume decrease = volume of oxygen; percentage = decrease ÷ starting volume × 100"], "Push 100 cm³ of air back and forth over heated copper between two syringes until the volume stops changing. Let it cool and read the final volume. The decrease is the oxygen used; divide by 100 and multiply by 100 to get the percentage."],
  ["In the copper experiment, the copper turns from pink to black. Explain why.", 2, ["Copper reacts with oxygen", "Forming black copper(II) oxide"], "The copper reacts with oxygen in the air to form black copper(II) oxide."],
  ["Write the balanced equation for copper reacting with oxygen.", 2, ["Formulae Cu + O₂ → CuO", "2Cu + O₂ → 2CuO"], "2Cu + O₂ → 2CuO"],
  ["Describe what you see when hydrogen burns in oxygen, and name the product.", 2, ["Burns with a (pale) blue flame / squeaky pop", "Water"], "It burns with a pale blue flame, forming water."],
  ["Describe what you see when sulfur burns in oxygen.", 2, ["Blue flame", "Choking / colourless gas forms (sulfur dioxide)"], "Sulfur burns with a blue flame, making a choking gas, sulfur dioxide."],
  ["Write the balanced equation for magnesium burning in oxygen.", 2, ["Formulae Mg + O₂ → MgO", "2Mg + O₂ → 2MgO"], "2Mg + O₂ → 2MgO"],
  ["Describe how carbon dioxide is made in the lab from calcium carbonate.", 2, ["Add dilute hydrochloric acid to calcium carbonate (marble chips)", "Collect the gas (over water / in a gas syringe / downward delivery)"], "Add dilute hydrochloric acid to marble chips and collect the gas in a gas syringe."],
  ["Write the balanced equation for calcium carbonate reacting with hydrochloric acid.", 2, ["Products CaCl₂ + H₂O + CO₂", "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂"], "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂"],
  ["Write the equation for the thermal decomposition of calcium carbonate.", 1, ["CaCO₃ → CaO + CO₂"], "CaCO₃ → CaO + CO₂"],
  ["Give two properties of carbon dioxide that make it useful in fire extinguishers.", 2, ["Denser than air (sinks over the fire)", "Does not burn / support combustion"], "It is denser than air, so it smothers the fire, and it does not burn or support burning."],
  ["Explain why carbon dioxide is used in fizzy drinks.", 1, ["It dissolves (slightly) in water under pressure and makes bubbles when the pressure is released"], "It dissolves in water under pressure and fizzes out when the bottle is opened."],
  ["Give two human activities that increase the carbon dioxide in the atmosphere.", 2, ["Burning fossil fuels", "Deforestation"], "Burning fossil fuels and cutting down forests."],
  ["Methane is also a greenhouse gas. Give one source of methane.", 1, ["Cattle / farm animals / rice paddies / landfill / decaying waste"], "Cattle farming (also rice paddies and landfill sites)."],
  ["Explain why an increase in greenhouse gases may lead to climate change.", 3, ["Greenhouse gases absorb heat (infrared) radiated from the Earth", "Less heat escapes into space", "Average global temperature rises, changing weather patterns"], "Greenhouse gases absorb infrared radiation from the Earth, so less heat escapes. The average temperature rises, which changes climate and weather."],
  ["A sample of air is passed through limewater for a long time. Explain why the limewater only turns slightly cloudy.", 1, ["Air contains only a very small percentage of carbon dioxide (0.04%)"], "There is only about 0.04% carbon dioxide in air."]
]);

/* ---------------------------------------------------------------- 2(d) Reactivity series */
Q("ig-reactivity", [
  ["Give the order of reactivity of these: copper, magnesium, potassium, zinc, iron, sodium, calcium.", 2, ["Potassium, sodium, calcium, magnesium", "Zinc, iron, copper (whole order for 2 marks; minor error 1)"], "Potassium > sodium > calcium > magnesium > zinc > iron > copper."],
  ["Describe the reaction of magnesium with steam and name the products.", 3, ["Burns with a bright white light / glows", "Magnesium oxide", "Hydrogen"], "Magnesium burns with a bright white light in steam, forming magnesium oxide and hydrogen."],
  ["Write the balanced equation for magnesium reacting with steam.", 1, ["Mg + H₂O → MgO + H₂"], "Mg + H₂O → MgO + H₂"],
  ["Describe the difference between how magnesium and copper react with dilute hydrochloric acid.", 2, ["Magnesium fizzes rapidly / forms hydrogen", "Copper does not react"], "Magnesium fizzes quickly, giving hydrogen. Copper does not react because it is below hydrogen."],
  ["Write the balanced equation for zinc reacting with hydrochloric acid.", 2, ["Products ZnCl₂ + H₂", "Zn + 2HCl → ZnCl₂ + H₂"], "Zn + 2HCl → ZnCl₂ + H₂"],
  ["Define oxidation and reduction in terms of oxygen and in terms of electrons.", 4, ["Oxidation: gain of oxygen", "Reduction: loss of oxygen", "Oxidation: loss of electrons", "Reduction: gain of electrons"], "Oxidation is gain of oxygen or loss of electrons. Reduction is loss of oxygen or gain of electrons."],
  ["What is a redox reaction?", 1, ["A reaction in which oxidation and reduction happen at the same time"], "A reaction in which one substance is oxidised and another is reduced."],
  ["In the reaction Fe + CuSO₄ → FeSO₄ + Cu, identify the oxidising agent and the reducing agent.", 2, ["Oxidising agent: Cu²⁺ / copper(II) sulfate", "Reducing agent: iron"], "Iron is the reducing agent (it is oxidised). Copper(II) ions are the oxidising agent (they are reduced)."],
  ["What is meant by an oxidising agent?", 1, ["A substance that oxidises another substance (and is itself reduced / gains electrons)"], "A substance that causes oxidation and is itself reduced."],
  ["Write the ionic equation for magnesium reacting with copper(II) ions.", 2, ["Mg + Cu²⁺ → Mg²⁺ + Cu", "Balanced, no spectator ions"], "Mg + Cu²⁺ → Mg²⁺ + Cu"],
  ["Predict whether a reaction happens when copper is added to silver nitrate solution. Give an observation.", 2, ["Yes – copper is more reactive than silver", "Silver crystals / grey solid form and the solution turns blue"], "Yes: copper displaces silver. Grey-silver crystals form and the solution turns blue."],
  ["Explain how painting, oiling and galvanising each prevent rusting.", 2, ["Painting / oiling form a barrier keeping out water and oxygen", "Galvanising: zinc coating is a barrier and is more reactive (sacrificial)"], "Paint and oil keep water and oxygen away. Galvanising also adds a barrier, and the zinc corrodes in preference to iron if scratched."],
  ["Write the word equation for rusting.", 1, ["iron + water + oxygen → hydrated iron(III) oxide"], "iron + water + oxygen → hydrated iron(III) oxide"],
  { stem: "A student heats mixtures of metals with metal oxides. Metal A reacts with copper(II) oxide but not with zinc oxide. Metal B reacts with zinc oxide.",
    parts: [
      { p: "(a)", q: "Place A, B, copper and zinc in order of reactivity, most reactive first.", marks: 2, points: ["B more reactive than zinc; zinc more reactive than A", "B, zinc, A, copper"], model: "B, zinc, A, copper." },
      { p: "(b)", q: "Suggest an identity for metal A from: iron, magnesium, sodium.", marks: 1, points: ["Iron"], model: "Iron – it is between zinc and copper." }
    ] },
  ["Explain why aluminium does not appear to react with dilute acid at first.", 1, ["It has a protective layer of aluminium oxide on its surface"], "A thin layer of aluminium oxide protects the metal until it is removed."]
]);

/* ---------------------------------------------------------------- 2(e) Extraction and uses of metals */
Q("ig-extraction", [
  ["Explain how the method used to extract a metal depends on its position in the reactivity series.", 2, ["Metals above carbon are extracted by electrolysis", "Metals below carbon are extracted by heating with carbon (reduction)"], "Metals more reactive than carbon need electrolysis; metals less reactive than carbon can be reduced with carbon."],
  ["Explain why gold is found uncombined in the Earth.", 1, ["It is very unreactive"], "Gold is so unreactive that it does not form compounds."],
  ["Write the equation for the combustion of coke in the blast furnace, and explain why this reaction is important.", 2, ["C + O₂ → CO₂", "It is exothermic / provides heat to raise the temperature"], "C + O₂ → CO₂. It is very exothermic, heating the furnace."],
  ["Write the equation for the formation of carbon monoxide in the blast furnace.", 1, ["CO₂ + C → 2CO"], "CO₂ + C → 2CO"],
  ["Write the equation for the thermal decomposition of limestone in the blast furnace.", 1, ["CaCO₃ → CaO + CO₂"], "CaCO₃ → CaO + CO₂"],
  ["Write the equation for the formation of slag.", 1, ["CaO + SiO₂ → CaSiO₃"], "CaO + SiO₂ → CaSiO₃"],
  ["In the reaction Fe₂O₃ + 3CO → 2Fe + 3CO₂, identify the substance that is oxidised. Explain.", 2, ["Carbon monoxide", "It gains oxygen"], "Carbon monoxide is oxidised because it gains oxygen (to become CO₂)."],
  ["Name the main ore of aluminium and give the formula of aluminium oxide.", 2, ["Bauxite", "Al₂O₃"], "Bauxite; Al₂O₃."],
  ["Write the half-equation for the formation of oxygen at the anode in aluminium extraction.", 2, ["O²⁻ → O₂ + e⁻ (species)", "2O²⁻ → O₂ + 4e⁻"], "2O²⁻ → O₂ + 4e⁻"],
  ["Explain why the extraction of aluminium is expensive.", 2, ["Uses large amounts of electricity", "High temperature needed / anodes replaced"], "It needs huge amounts of electricity and the carbon anodes must be replaced regularly."],
  ["Give one use each of aluminium, copper, iron (steel) and give the property it depends on.", 3, ["Aluminium: aircraft / cans / cables – low density / resists corrosion", "Copper: wiring / pipes – good conductor / unreactive", "Steel: buildings / bridges / cars – strong"], "Aluminium for aircraft (low density), copper for wires (good conductor), steel for bridges (strong)."],
  ["Explain why mild steel is used for car bodies and stainless steel for cutlery.", 2, ["Mild steel is strong / malleable (easily shaped) and cheap", "Stainless steel resists corrosion (does not rust)"], "Mild steel is strong and easily pressed into shape; stainless steel does not rust."],
  ["What is an alloy?", 1, ["A mixture of a metal with one or more other elements (usually metals)"], "A mixture of a metal with other elements."],
  ["Explain why recycling aluminium is better than extracting it from its ore.", 2, ["Saves energy (electricity)", "Saves bauxite / less mining / less waste"], "Recycling uses far less energy than electrolysis and conserves bauxite."],
  ["Explain why the temperature in the blast furnace needs to be very high.", 1, ["So that the iron is molten / reactions are fast enough"], "So that the reactions are fast and the iron and slag are molten and can be tapped off."],
  ["Explain why molten slag is useful as well as removing impurities.", 1, ["It is used for road building / cement"], "Slag is used in road building and to make cement."]
]);

/* ---------------------------------------------------------------- 2(f) Acids, alkalis and titrations */
Q("ig-acids", [
  ["Give the colours of litmus, phenolphthalein and methyl orange in acid.", 3, ["Litmus: red", "Phenolphthalein: colourless", "Methyl orange: red"], "Litmus red, phenolphthalein colourless, methyl orange red."],
  ["Give the colours of litmus, phenolphthalein and methyl orange in alkali.", 3, ["Litmus: blue", "Phenolphthalein: pink", "Methyl orange: yellow"], "Litmus blue, phenolphthalein pink, methyl orange yellow."],
  ["Describe the pH scale.", 2, ["From 0 to 14", "Below 7 acidic, 7 neutral, above 7 alkaline"], "A scale from 0 to 14: below 7 is acidic, 7 is neutral and above 7 is alkaline."],
  ["Which ions are present in all acids and in all alkalis?", 2, ["Acids: H⁺", "Alkalis: OH⁻"], "Acids contain H⁺ ions; alkalis contain OH⁻ ions."],
  ["Define a base in terms of protons.", 1, ["A proton (H⁺) acceptor"], "A base is a proton acceptor."],
  ["Explain why ammonia solution is an alkali.", 1, ["It reacts with water to form hydroxide ions (OH⁻)"], "Ammonia reacts with water to produce OH⁻ ions."],
  ["Describe how to use universal indicator to find the pH of a solution.", 2, ["Add a few drops of universal indicator (or dip paper)", "Compare the colour with a colour chart"], "Add a few drops of universal indicator and compare the colour with the pH colour chart."],
  ["Describe how to carry out a titration to find the volume of acid needed to neutralise 25.0 cm³ of alkali.", 5, ["Use a pipette to put 25.0 cm³ of alkali in a conical flask", "Add a few drops of indicator (e.g. phenolphthalein)", "Fill a burette with acid and record the starting reading", "Add acid while swirling, drop by drop near the end, until the indicator just changes colour", "Record the final reading; repeat until concordant results (within 0.10 cm³)"], "Pipette 25.0 cm³ of alkali into a conical flask and add a few drops of indicator. Fill a burette with acid and note the reading. Add acid while swirling, dropwise near the end, until the colour just changes. Record the final reading and repeat until results agree within 0.10 cm³."],
  ["Explain why a burette is read at eye level.", 1, ["To avoid parallax error / read the bottom of the meniscus accurately"], "To read the bottom of the meniscus accurately without parallax error."],
  ["What are concordant results?", 1, ["Titres within 0.10 cm³ of each other"], "Results that agree within 0.10 cm³."],
  { stem: "25.0 cm³ of 0.200 mol/dm³ sodium hydroxide is neutralised by 20.0 cm³ of sulfuric acid.\n2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O",
    parts: [
      { p: "(a)", q: "Calculate the moles of sodium hydroxide.", marks: 1, points: ["0.200 × 0.0250 = 0.00500 mol"], model: "0.200 × 25.0 ÷ 1000 = 0.00500 mol" },
      { p: "(b)", q: "Calculate the moles of sulfuric acid.", marks: 1, points: ["0.00500 ÷ 2 = 0.00250 mol"], model: "The ratio is 2 : 1, so 0.00250 mol." },
      { p: "(c)", q: "Calculate the concentration of the sulfuric acid.", marks: 2, points: ["0.00250 ÷ 0.0200", "= 0.125 mol/dm³"], model: "0.00250 ÷ 0.0200 = 0.125 mol/dm³" }
    ] },
  ["Explain why universal indicator is not used in titrations.", 1, ["It changes colour gradually, so there is no sharp end point"], "It has many colours and changes gradually, so you cannot see a sharp end point."],
  ["Write the ionic equation for the reaction between an acid and an alkali.", 1, ["H⁺(aq) + OH⁻(aq) → H₂O(l)"], "H⁺ + OH⁻ → H₂O"],
  ["Explain why the conical flask is rinsed with distilled water but not with the alkali before a titration.", 2, ["Water does not change the number of moles of alkali added (from the pipette)", "Rinsing with alkali would leave extra alkali in the flask"], "Extra water does not change the number of moles of alkali pipetted in, but leftover alkali would add extra moles."],
  ["In a titration, the burette readings are 0.50 cm³ (start) and 24.35 cm³ (end). Calculate the titre.", 1, ["23.85 cm³"], "24.35 − 0.50 = 23.85 cm³"],
  ["Hydrochloric acid has pH 1. A sample is diluted 10 times. Predict the new pH.", 1, ["2"], "pH 2 – the H⁺ concentration is ten times lower."]
]);

/* ---------------------------------------------------------------- 2(g) Making salts */
Q("ig-salts", [
  ["Give the general solubility rules for: sodium, potassium and ammonium salts; nitrates; chlorides; sulfates; carbonates.", 4, ["All sodium, potassium and ammonium salts and all nitrates are soluble", "Chlorides are soluble except silver and lead chloride", "Sulfates are soluble except barium, calcium and lead sulfate", "Carbonates are insoluble except sodium, potassium and ammonium carbonate"], "Sodium, potassium, ammonium salts and nitrates: all soluble. Chlorides: soluble except AgCl and PbCl₂. Sulfates: soluble except BaSO₄, CaSO₄, PbSO₄. Carbonates: insoluble except Na, K and NH₄ carbonates."],
  ["Is each salt soluble or insoluble: lead(II) nitrate, lead(II) chloride, calcium sulfate, ammonium carbonate?", 2, ["Soluble: lead(II) nitrate, ammonium carbonate", "Insoluble: lead(II) chloride, calcium sulfate (all four for 2 marks)"], "Lead(II) nitrate and ammonium carbonate are soluble; lead(II) chloride and calcium sulfate are insoluble."],
  ["Name the acid and base you would use to make zinc chloride.", 2, ["Hydrochloric acid", "Zinc oxide / zinc carbonate / zinc (metal)"], "Hydrochloric acid with zinc oxide (or zinc carbonate)."],
  ["Write the general word equations for acids reacting with metals, bases and carbonates.", 3, ["acid + metal → salt + hydrogen", "acid + base → salt + water", "acid + carbonate → salt + water + carbon dioxide"], "acid + metal → salt + hydrogen; acid + base → salt + water; acid + carbonate → salt + water + carbon dioxide."],
  ["Write the balanced equation for copper(II) carbonate reacting with sulfuric acid.", 2, ["Products CuSO₄ + H₂O + CO₂", "CuCO₃ + H₂SO₄ → CuSO₄ + H₂O + CO₂"], "CuCO₃ + H₂SO₄ → CuSO₄ + H₂O + CO₂"],
  ["Describe how to prepare a pure, dry sample of sodium sulfate crystals by titration.", 5, ["Titrate sodium hydroxide with sulfuric acid using an indicator to find the volume needed", "Repeat using the same volumes without indicator", "Heat the solution to evaporate some water / to the crystallisation point", "Leave to cool and crystallise", "Filter off and dry the crystals"], "Find the exact volume of acid needed by titration with indicator. Repeat with the same volumes but no indicator. Evaporate some water, leave to crystallise, then filter and dry the crystals."],
  ["Explain why the titration is repeated without indicator when making a salt.", 1, ["So the salt is not contaminated with indicator"], "So the indicator does not contaminate the salt."],
  ["Name two solutions that could be mixed to make lead(II) iodide.", 2, ["Lead(II) nitrate", "Potassium / sodium iodide"], "Lead(II) nitrate solution and potassium iodide solution."],
  ["Write the ionic equation, with state symbols, for the precipitation of silver chloride.", 2, ["Ag⁺ + Cl⁻ → AgCl", "(aq) + (aq) → (s)"], "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"],
  ["Explain why the precipitate is washed with distilled water after filtering.", 1, ["To remove soluble impurities (other ions / the other salt)"], "To wash away any soluble substances left on the solid."],
  ["Explain why the reactant is added in excess when making a salt from an insoluble base.", 2, ["To make sure all the acid has reacted", "The excess can then be removed by filtration"], "So all the acid is used up; the leftover solid is easily filtered off."],
  { stem: "A student makes magnesium sulfate from magnesium and sulfuric acid.",
    parts: [
      { p: "(a)", q: "How does the student know when the magnesium is in excess?", marks: 1, points: ["Magnesium stops fizzing / solid magnesium remains"], model: "Fizzing stops and some magnesium is left over." },
      { p: "(b)", q: "Write the balanced equation for the reaction.", marks: 1, points: ["Mg + H₂SO₄ → MgSO₄ + H₂"], model: "Mg + H₂SO₄ → MgSO₄ + H₂" },
      { p: "(c)", q: "Explain why this method could not be used to make sodium sulfate.", marks: 1, points: ["Sodium is too reactive / reacts dangerously with acid"], model: "Sodium reacts explosively with acid, so it is too dangerous." }
    ] },
  ["Describe how to make crystals from a salt solution and explain why you do not evaporate all of the water.", 3, ["Heat to evaporate some water until the crystallisation point", "Leave to cool and crystallise; filter and dry", "Evaporating all the water may decompose the salt / lose water of crystallisation / give small crystals"], "Heat the solution until crystals begin to form, then cool so crystals grow; filter and dry. Heating to dryness could decompose the salt or remove water of crystallisation."],
  ["How can you test whether a solution has reached its crystallisation point?", 1, ["Dip a glass rod in and see if crystals form on it as it cools"], "Dip in a glass rod and take it out: if crystals form on it as it cools, the solution is ready."],
  ["Name the salt formed when ammonia reacts with nitric acid, and give one use.", 2, ["Ammonium nitrate", "Fertiliser"], "Ammonium nitrate, used as a fertiliser."]
]);

/* ---------------------------------------------------------------- 2(h) Chemical tests */
Q("ig-tests", [
  ["Give the flame test colours of lithium, sodium, potassium, calcium and copper(II) ions.", 3, ["Lithium: red (crimson) and sodium: yellow", "Potassium: lilac and calcium: orange-red", "Copper(II): blue-green (all five for 3 marks; 3–4 for 2; 1–2 for 1)"], "Li⁺ red, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Cu²⁺ blue-green."],
  ["Describe the test for ammonium ions.", 3, ["Add sodium hydroxide solution and warm", "Test the gas with damp red litmus paper", "Turns blue (ammonia)"], "Add sodium hydroxide solution and warm gently. Ammonia gas is given off, which turns damp red litmus paper blue."],
  ["Describe the test for carbonate ions.", 2, ["Add dilute (hydrochloric) acid – bubbles / fizzing", "Gas turns limewater milky"], "Add dilute acid: it fizzes, and the gas turns limewater milky (carbon dioxide)."],
  ["Describe the test for chloride, bromide and iodide ions, with the results.", 4, ["Add dilute nitric acid then silver nitrate solution", "Chloride: white precipitate", "Bromide: cream precipitate", "Iodide: yellow precipitate"], "Add dilute nitric acid, then silver nitrate. Chloride gives a white precipitate, bromide cream, iodide yellow."],
  ["Explain why dilute nitric acid, not hydrochloric acid, is added before silver nitrate in the halide test.", 1, ["Hydrochloric acid contains chloride ions, which would give a white precipitate"], "Hydrochloric acid would add chloride ions and give a white precipitate whatever the sample."],
  ["Describe the test for sulfate ions.", 2, ["Add dilute hydrochloric acid then barium chloride solution", "White precipitate"], "Add dilute hydrochloric acid, then barium chloride solution: a white precipitate shows sulfate."],
  ["Give the colour of the precipitate formed with sodium hydroxide for Cu²⁺, Fe²⁺ and Fe³⁺ ions.", 3, ["Cu²⁺: blue", "Fe²⁺: green", "Fe³⁺: brown (orange-brown)"], "Copper(II) blue, iron(II) green, iron(III) orange-brown."],
  ["Write the ionic equation for copper(II) ions reacting with hydroxide ions.", 2, ["Cu²⁺ + OH⁻ → Cu(OH)₂ (species)", "Cu²⁺ + 2OH⁻ → Cu(OH)₂"], "Cu²⁺ + 2OH⁻ → Cu(OH)₂"],
  ["A green precipitate with sodium hydroxide turns brown on standing in air. Explain why.", 2, ["Iron(II) hydroxide", "Is oxidised by air to iron(III) hydroxide"], "The green iron(II) hydroxide is oxidised by oxygen in the air to brown iron(III) hydroxide."],
  ["Describe the test for ammonia gas.", 2, ["Damp red litmus paper", "Turns blue"], "Hold damp red litmus paper in the gas: it turns blue."],
  { stem: "Compound Z gives a yellow flame test. When dilute nitric acid and silver nitrate solution are added to a solution of Z, a cream precipitate forms.",
    parts: [
      { p: "(a)", q: "Identify Z.", marks: 2, points: ["Sodium (ion)", "Bromide – sodium bromide"], model: "Sodium bromide, NaBr." },
      { p: "(b)", q: "Write the ionic equation for the formation of the precipitate.", marks: 1, points: ["Ag⁺ + Br⁻ → AgBr"], model: "Ag⁺ + Br⁻ → AgBr" }
    ] },
  ["Explain why a flame test wire must be cleaned before use.", 1, ["To remove other substances that would give their own colour (contamination)"], "Traces of other compounds would colour the flame and give a false result."],
  ["Explain why it can be hard to identify potassium in a flame test if sodium is also present.", 1, ["The strong yellow sodium flame masks the lilac colour"], "The bright yellow sodium colour hides the pale lilac of potassium."],
  ["Describe a test to distinguish between sodium chloride and sodium iodide solutions.", 3, ["Add dilute nitric acid and silver nitrate solution", "Sodium chloride: white precipitate", "Sodium iodide: yellow precipitate"], "Add nitric acid then silver nitrate: sodium chloride gives a white precipitate, sodium iodide a yellow one."]
]);

})(window.SUBJECT.parts[1].sections);
