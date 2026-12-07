/* More exam questions for IGCSE Topic 3 (Physical chemistry) and 4(a)–4(b), so each topic has a bank of 20.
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

/* ---------------------------------------------------------------- 3(a) Energetics */
Q("ig-energetics", [
  ["Define exothermic and endothermic reactions.", 2, ["Exothermic: heat energy is given out to the surroundings", "Endothermic: heat energy is taken in from the surroundings"], "Exothermic reactions transfer heat to the surroundings; endothermic reactions take heat in."],
  ["What is the sign of ΔH for an exothermic reaction and for an endothermic reaction?", 2, ["Exothermic: negative", "Endothermic: positive"], "ΔH is negative for exothermic and positive for endothermic reactions."],
  ["Give one example each of an exothermic and an endothermic reaction.", 2, ["Exothermic: combustion / neutralisation / displacement / respiration", "Endothermic: thermal decomposition / photosynthesis / dissolving ammonium nitrate"], "Combustion is exothermic. Thermal decomposition of calcium carbonate is endothermic."],
  ["Calculate the heat energy needed to raise the temperature of 200 g of water by 15 °C. (c = 4.2 J/g/°C)", 2, ["200 × 4.2 × 15", "= 12 600 J (12.6 kJ)"], "Q = 200 × 4.2 × 15 = 12 600 J"],
  { stem: "A student burns ethanol in a spirit burner to heat 100 g of water. The temperature of the water rises by 24.0 °C. The mass of ethanol burned is 0.46 g. (Mr of ethanol = 46; c = 4.2 J/g/°C)",
    parts: [
      { p: "(a)", q: "Calculate the heat energy transferred to the water.", marks: 1, points: ["100 × 4.2 × 24.0 = 10 080 J"], model: "Q = 100 × 4.2 × 24.0 = 10 080 J" },
      { p: "(b)", q: "Calculate the moles of ethanol burned.", marks: 1, points: ["0.46 ÷ 46 = 0.010 mol"], model: "0.46 ÷ 46 = 0.010 mol" },
      { p: "(c)", q: "Calculate the molar enthalpy change of combustion of ethanol in kJ/mol.", marks: 2, points: ["10 080 ÷ 0.010 = 1 008 000 J/mol", "ΔH = −1008 kJ/mol (negative sign needed)"], model: "ΔH = −10.08 kJ ÷ 0.010 mol = −1008 kJ/mol" },
      { p: "(d)", q: "The data book value is −1367 kJ/mol. Give two reasons why the student's value is smaller.", marks: 2, points: ["Heat lost to the surroundings / heats the can and air", "Incomplete combustion / ethanol evaporates from the wick"], model: "Much of the heat is lost to the air and the can rather than the water, and some ethanol burns incompletely." }
    ] },
  ["Describe how to measure the temperature change when zinc powder is added to copper(II) sulfate solution.", 4, ["Measure a known volume of copper(II) sulfate solution into a polystyrene cup", "Record the starting temperature", "Add the zinc powder (excess) and stir", "Record the highest temperature reached"], "Put 50 cm³ of copper(II) sulfate solution in a polystyrene cup, measure its temperature, add excess zinc powder, stir, and record the highest temperature."],
  ["Explain why zinc powder is used instead of zinc granules in this experiment.", 1, ["Larger surface area, so the reaction is faster and less heat is lost before the maximum is reached"], "Powder reacts faster, so the maximum temperature is reached before much heat is lost."],
  ["Describe the energy profile diagram for an endothermic reaction.", 2, ["Products higher than reactants, with ΔH shown (positive)", "Activation energy hump from reactants to the top"], "The products are above the reactants; an upward ΔH arrow shows energy taken in, and a hump shows the activation energy."],
  ["Define activation energy.", 1, ["The minimum energy that particles need to react (when they collide)"], "The minimum energy colliding particles need for a reaction to happen."],
  ["Explain why bond breaking is endothermic.", 1, ["Energy is needed to overcome the attraction between the atoms (in the bond)"], "Energy must be supplied to overcome the attraction holding the atoms together."],
  { stem: "Methane burns in oxygen: CH₄ + 2O₂ → CO₂ + 2H₂O. Bond energies (kJ/mol): C–H 413, O=O 498, C=O 805, O–H 464.",
    parts: [
      { p: "(a)", q: "Calculate the energy needed to break the bonds in the reactants.", marks: 1, points: ["4 × 413 + 2 × 498 = 2648 kJ"], model: "(4 × 413) + (2 × 498) = 1652 + 996 = 2648 kJ" },
      { p: "(b)", q: "Calculate the energy released when the bonds in the products form.", marks: 1, points: ["2 × 805 + 4 × 464 = 3466 kJ"], model: "(2 × 805) + (4 × 464) = 1610 + 1856 = 3466 kJ" },
      { p: "(c)", q: "Calculate ΔH for the reaction.", marks: 2, points: ["2648 − 3466", "= −818 kJ/mol"], model: "ΔH = 2648 − 3466 = −818 kJ/mol" }
    ] },
  ["Hydrogen and nitrogen react: N₂ + 3H₂ → 2NH₃. Bond energies: N≡N 945, H–H 436, N–H 391 kJ/mol. Calculate ΔH.", 3, ["Bonds broken: 945 + 3 × 436 = 2253", "Bonds made: 6 × 391 = 2346", "ΔH = 2253 − 2346 = −93 kJ/mol"], "Broken: 945 + 1308 = 2253 kJ. Made: 6 × 391 = 2346 kJ. ΔH = −93 kJ/mol."],
  ["Explain why the temperature of the solution falls when ammonium nitrate dissolves in water.", 2, ["Dissolving is endothermic", "Heat energy is taken in from the water / surroundings"], "Dissolving ammonium nitrate is endothermic, so it takes heat from the water and the temperature drops."],
  ["Explain why a lid is used and why the mixture is stirred during a calorimetry experiment.", 2, ["Lid reduces heat loss", "Stirring makes sure the temperature is even / reactants mix"], "The lid cuts heat loss to the air; stirring makes sure the reactants mix and the temperature is uniform."],
  ["Explain how the value of ΔH for a reaction depends on the amounts of substances in the equation.", 1, ["It is per mole of the equation as written – doubling the amounts doubles ΔH"], "ΔH applies to the molar amounts shown; doubling all amounts doubles ΔH."]
]);

/* ---------------------------------------------------------------- 3(b) Rates of reaction */
Q("ig-rates", [
  ["Give four factors that affect the rate of a reaction.", 4, ["Temperature", "Concentration (or pressure of gases)", "Surface area (particle size)", "Catalyst"], "Temperature, concentration (or pressure), surface area and the presence of a catalyst."],
  ["Explain, in terms of particles, why increasing concentration increases the rate.", 2, ["More particles in the same volume", "More frequent collisions"], "There are more reacting particles in the same volume, so they collide more often."],
  ["Explain why increasing the pressure of a gas increases the rate of reaction.", 2, ["Particles are closer together / more in the same volume", "More frequent collisions"], "Higher pressure squeezes the gas particles closer together, so they collide more often."],
  ["Describe how to investigate the effect of concentration on the rate of reaction between magnesium and hydrochloric acid.", 4, ["Use the same mass / length of magnesium ribbon each time", "Use the same volume of acid at different concentrations (same temperature)", "Measure the volume of gas with a gas syringe at regular times (or time for Mg to disappear)", "Compare initial rates / plot graphs"], "Add the same length of magnesium to the same volume of each acid concentration at the same temperature. Collect hydrogen in a gas syringe, recording the volume every 10 s, and compare the initial gradients."],
  ["Sodium thiosulfate reacts with hydrochloric acid to form a cloudy precipitate. Describe how to measure the rate at different temperatures.", 4, ["Place the flask on a paper marked with a cross", "Warm the sodium thiosulfate solution to a set temperature, then add the acid and start a timer", "Time how long until the cross disappears", "Repeat at different temperatures keeping volumes and concentrations the same"], "Put a conical flask over a cross. Warm the thiosulfate to a measured temperature, add acid and start the timer. Stop timing when the cross is no longer visible. Repeat at other temperatures with the same volumes and concentrations."],
  ["Explain how a graph of volume of gas against time shows the rate.", 2, ["The gradient (steepness) shows the rate", "Steepest at the start; flat when the reaction has finished"], "The gradient is the rate: it is steepest at the start and becomes flat when the reaction stops."],
  ["Explain why the rate of reaction decreases as a reaction goes on.", 2, ["Reactant particles are used up / concentration decreases", "Fewer collisions per second"], "As reactants are used up their concentration falls, so collisions happen less often."],
  ["A reaction is repeated with a catalyst. Describe how the volume–time graph would differ.", 2, ["Steeper at the start (faster)", "Same final volume (levels off at the same height, sooner)"], "The curve is steeper and levels off sooner, but at the same final volume."],
  ["The same mass of marble is used in large and small chips with excess acid. Explain why the final volume of CO₂ is the same.", 1, ["The same amount (mass / moles) of calcium carbonate reacts"], "The same amount of calcium carbonate is used, so the same amount of carbon dioxide forms."],
  ["Explain why measuring loss in mass on a balance can be used to follow the reaction of marble chips with acid.", 2, ["Carbon dioxide gas is produced", "It escapes from the flask, so the mass decreases"], "Carbon dioxide escapes, so the mass falls as the reaction proceeds."],
  ["Explain why a cotton wool plug is put in the neck of the flask in the mass-loss method.", 1, ["To let gas out but stop acid spray / droplets escaping (which would affect the mass)"], "It lets the gas escape but stops acid spray being lost, which would give a false mass loss."],
  ["Explain why catalysts are important in industry.", 2, ["Speed up reactions / allow lower temperatures", "Saves energy / money; catalyst not used up"], "They make reactions faster at lower temperatures, saving energy and cost, and they are not used up."],
  { stem: "A student reacts 1.0 g of calcium carbonate with excess acid at 20 °C and records the volume of gas. The experiment is repeated at 40 °C with everything else the same.",
    parts: [
      { p: "(a)", q: "State how the initial rate at 40 °C compares with 20 °C.", marks: 1, points: ["Faster (roughly double / higher)"], model: "Faster at 40 °C." },
      { p: "(b)", q: "State how the total volume of gas compares. Explain.", marks: 2, points: ["The same", "The same mass of calcium carbonate is used (acid in excess)"], model: "The same, because the same amount of calcium carbonate reacts." }
    ] },
  ["Define a catalyst.", 2, ["A substance that speeds up a reaction", "Without being used up / chemically unchanged at the end"], "A substance that increases the rate of a reaction but is chemically unchanged at the end."],
  ["Explain why reactions in solution happen faster when stirred, if one reactant is a solid.", 1, ["Brings fresh reactant particles to the surface of the solid, so more frequent collisions"], "Stirring keeps bringing fresh particles to the solid surface, increasing collisions."]
]);

/* ---------------------------------------------------------------- 3(c) Reversible reactions and equilibria */
Q("ig-equilibria", [
  ["What is a reversible reaction?", 1, ["A reaction in which the products can react to form the reactants again"], "A reaction that can go forwards and backwards."],
  ["Ammonium chloride decomposes when heated. Write the equation and describe what is seen.", 3, ["NH₄Cl ⇌ NH₃ + HCl", "White solid disappears at the bottom of the tube", "White solid reforms near the cool top of the tube"], "NH₄Cl ⇌ NH₃ + HCl. The white solid disappears from the hot end and reappears at the cool top of the tube, where the gases recombine."],
  ["If a reversible reaction is exothermic in the forward direction, what can you say about the reverse reaction?", 1, ["It is endothermic (by the same amount of energy)"], "It is endothermic, taking in the same amount of energy."],
  ["Explain why a reversible reaction reaches equilibrium only in a closed system.", 1, ["Nothing can escape or be added, so the products stay to react back"], "In a closed system no substances can escape, so the products can react back to reactants."],
  ["State the effect on the equilibrium position of adding a catalyst.", 1, ["No effect (the equilibrium is reached faster)"], "None – it speeds up both reactions equally."],
  { stem: "Hydrogen and iodine react: H₂(g) + I₂(g) ⇌ 2HI(g). The forward reaction is exothermic.",
    parts: [
      { p: "(a)", q: "State and explain the effect of increasing the pressure on the yield of HI.", marks: 2, points: ["No effect", "Same number of gas molecules (2) on each side"], model: "No effect, because there are 2 molecules of gas on each side." },
      { p: "(b)", q: "State and explain the effect of decreasing the temperature on the yield of HI.", marks: 2, points: ["Yield increases", "Equilibrium shifts in the exothermic (forward) direction"], model: "The yield increases because a lower temperature favours the exothermic forward reaction." }
    ] },
  { stem: "Sulfur dioxide reacts with oxygen: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)\nΔH = −196 kJ/mol",
    parts: [
      { p: "(a)", q: "Predict the effect of increasing the pressure on the yield of SO₃. Explain.", marks: 2, points: ["Yield increases", "Fewer moles of gas on the right (2) than the left (3)"], model: "More SO₃, because the equilibrium shifts to the side with fewer gas molecules (2 rather than 3)." },
      { p: "(b)", q: "Predict the effect of increasing the temperature on the yield of SO₃. Explain.", marks: 2, points: ["Yield decreases", "Forward reaction is exothermic, so equilibrium shifts to the endothermic (backward) direction"], model: "Less SO₃, because higher temperature favours the endothermic backward reaction." },
      { p: "(c)", q: "Suggest why a catalyst is used.", marks: 1, points: ["To speed up the reaction / reach equilibrium faster at a lower temperature"], model: "To reach equilibrium faster without needing a high temperature that would lower the yield." }
    ] },
  ["Explain why high pressures are expensive in industry.", 1, ["Strong (thick) equipment / pipes are needed and lots of energy for compressors"], "Equipment must be very strong and compressing gases uses a lot of energy."],
  ["What happens to the concentrations of reactants and products at equilibrium?", 1, ["They stay constant (do not change)"], "They remain constant."],
  ["Explain why 'dynamic' is used to describe equilibrium.", 1, ["The forward and backward reactions are still happening (at equal rates)"], "Both reactions keep happening; they just go at the same rate."],
  ["Blue cobalt chloride paper turns pink with water. Suggest how you could turn it blue again.", 1, ["Heat it (to remove the water)"], "Warm it to drive off the water – the reaction is reversible."],
  ["The reaction N₂O₄(g) ⇌ 2NO₂(g) is endothermic in the forward direction. N₂O₄ is colourless and NO₂ is brown. Predict what you see when the mixture is heated.", 2, ["It turns darker brown", "Equilibrium shifts to the right (endothermic direction), forming more NO₂"], "The mixture goes darker brown because heating moves the equilibrium in the endothermic direction, forming more NO₂."],
  ["For the same reaction, predict what you see when the pressure is increased. Explain.", 2, ["Becomes paler (less brown) after the initial change", "Equilibrium shifts left to fewer gas molecules (1 rather than 2)"], "The equilibrium shifts to the left, the side with fewer molecules, so less brown NO₂ is present."],
  ["Write the equation for the reaction when water is added to anhydrous copper(II) sulfate.", 1, ["CuSO₄ + 5H₂O → CuSO₄.5H₂O"], "CuSO₄ + 5H₂O → CuSO₄.5H₂O"],
  ["Describe the energy change when blue hydrated copper(II) sulfate is heated.", 1, ["Endothermic – it takes in heat"], "It is endothermic: heat is needed to remove the water."]
]);

/* ---------------------------------------------------------------- 4(a) Introduction to organic chemistry */
Q("ig-organic", [
  ["What is a functional group?", 1, ["A group of atoms that determines the chemical reactions of a compound"], "An atom or group of atoms that gives a compound its typical reactions."],
  ["Give the functional groups of alkenes, alcohols and carboxylic acids.", 3, ["Alkenes: C=C", "Alcohols: –OH", "Carboxylic acids: –COOH"], "Alkenes C=C, alcohols –OH, carboxylic acids –COOH."],
  ["Give the general formulae of alkanes and alkenes.", 2, ["Alkanes CₙH₂ₙ₊₂", "Alkenes CₙH₂ₙ"], "Alkanes CₙH₂ₙ₊₂; alkenes CₙH₂ₙ."],
  ["What is the difference between a molecular formula and a structural formula?", 2, ["Molecular formula shows the number of each type of atom (e.g. C₂H₆O)", "Structural formula shows how the atoms are arranged (e.g. CH₃CH₂OH)"], "A molecular formula gives the numbers of atoms; a structural formula shows how they are arranged, like CH₃CH₂OH."],
  ["What is a displayed formula?", 1, ["A formula showing all the atoms and all the bonds"], "A drawing that shows every atom and every bond."],
  ["Give the empirical formula of ethene, C₂H₄, and of butane, C₄H₁₀.", 2, ["CH₂", "C₂H₅"], "Ethene CH₂; butane C₂H₅."],
  ["Name the first four alkanes.", 2, ["Methane, ethane", "Propane, butane"], "Methane, ethane, propane, butane."],
  ["Name the straight-chain alkane C₅H₁₂ and its isomer with a 4-carbon chain.", 2, ["Pentane", "Methylbutane (2-methylbutane)"], "Pentane; methylbutane."],
  ["Draw (describe) the displayed formula of propan-2-ol.", 2, ["Three carbon chain with all H atoms", "–OH on the middle carbon"], "A chain of three carbons; the middle carbon has the –OH group; all other bonds are to H atoms (CH₃CH(OH)CH₃)."],
  ["Give the molecular formula of the alkene with 4 carbon atoms.", 1, ["C₄H₈"], "C₄H₈"],
  ["Explain why ethanol and propanol have similar chemical reactions.", 1, ["Same functional group (–OH) / same homologous series"], "They have the same functional group, –OH."],
  ["Explain why the boiling points of members of a homologous series increase with chain length.", 2, ["Bigger molecules have stronger intermolecular forces", "More energy needed to overcome them"], "Longer molecules have stronger forces between them, so more energy is needed to boil them."],
  ["Name the type of reaction when an alkane burns in oxygen.", 1, ["Combustion (oxidation)"], "Combustion."],
  ["Give the name of CH₃CH₂CH₂CH₂OH.", 1, ["Butan-1-ol (allow butanol)"], "Butan-1-ol."],
  { stem: "Compound A has the structural formula CH₂=CHCH₂CH₃.",
    parts: [
      { p: "(a)", q: "Name compound A.", marks: 1, points: ["But-1-ene"], model: "But-1-ene." },
      { p: "(b)", q: "Give its molecular and empirical formulae.", marks: 2, points: ["C₄H₈", "CH₂"], model: "Molecular C₄H₈; empirical CH₂." },
      { p: "(c)", q: "Name an isomer of A.", marks: 1, points: ["But-2-ene / methylpropene / cyclobutane"], model: "But-2-ene." }
    ] },
  ["Explain why C₂H₅OH and CH₃OCH₃ are isomers.", 2, ["Same molecular formula (C₂H₆O)", "Different structures (atoms arranged differently)"], "Both are C₂H₆O but the atoms are arranged differently."]
]);

/* ---------------------------------------------------------------- 4(b) Crude oil */
Q("ig-crude", [
  ["What is crude oil?", 2, ["A mixture", "Of hydrocarbons"], "A mixture of many hydrocarbons, mostly alkanes."],
  ["Name the six main fractions of crude oil in order of increasing boiling point.", 3, ["Refinery gases, gasoline", "Kerosene, diesel", "Fuel oil, bitumen (correct order needed)"], "Refinery gases, gasoline, kerosene, diesel, fuel oil, bitumen."],
  ["Give one use each for refinery gases, diesel and fuel oil.", 3, ["Refinery gases: bottled gas for heating / cooking", "Diesel: fuel for lorries / buses / trains", "Fuel oil: fuel for ships / power stations"], "Refinery gases for heating and cooking, diesel for lorries, fuel oil for ships."],
  ["Describe the trend in boiling point and colour of the fractions from refinery gases to bitumen.", 2, ["Boiling point increases", "Colour gets darker"], "Boiling point increases and colour darkens."],
  ["What is a fuel?", 1, ["A substance that releases heat energy when burned"], "A substance that is burned to release heat energy."],
  ["Write the balanced equation for the incomplete combustion of methane to form carbon monoxide.", 2, ["Products CO and H₂O", "2CH₄ + 3O₂ → 2CO + 4H₂O"], "2CH₄ + 3O₂ → 2CO + 4H₂O"],
  ["Explain why incomplete combustion happens and give the products.", 2, ["Not enough oxygen (air)", "Carbon monoxide and / or carbon (soot), and water"], "With limited oxygen, carbon monoxide and soot are produced as well as water."],
  ["Explain how sulfur dioxide is formed when fuels burn, and why it is a problem.", 3, ["Sulfur impurities in the fuel", "Burn / react with oxygen to form sulfur dioxide", "It dissolves in rain to form acid rain"], "Fuels contain sulfur impurities that burn to form sulfur dioxide. This dissolves in rainwater, forming acid rain."],
  ["Give two effects of acid rain.", 2, ["Damages / kills trees", "Kills fish (acidifies lakes) / damages limestone buildings / corrodes metal"], "It damages trees and makes lakes too acidic for fish."],
  ["Explain how a catalytic converter reduces pollution.", 2, ["Converts carbon monoxide to carbon dioxide", "Converts nitrogen oxides to nitrogen"], "It changes toxic carbon monoxide into carbon dioxide and nitrogen oxides into nitrogen."],
  ["Complete the equation for cracking: C₁₂H₂₆ → C₈H₁₈ + ____", 1, ["2C₂H₄ (allow C₄H₈)"], "C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄"],
  ["What is cracking?", 2, ["Breaking long-chain alkanes", "Into shorter-chain alkanes and alkenes"], "Breaking down long-chain alkanes into shorter alkanes and alkenes."],
  { stem: "The table shows the supply and demand for some fractions (as % of crude oil).", table: { head: ["Fraction", "Supply in %", "Demand in %"], rows: [["gasoline", "15", "30"], ["kerosene", "12", "10"], ["fuel oil", "30", "15"]] },
    parts: [
      { p: "(a)", q: "Which fraction is in short supply?", marks: 1, points: ["Gasoline"], model: "Gasoline – demand (30%) is more than supply (15%)." },
      { p: "(b)", q: "Explain how cracking helps the oil industry to meet demand.", marks: 2, points: ["Fuel oil (long chains) is in excess", "Cracking turns it into shorter molecules such as gasoline"], model: "Excess fuel oil can be cracked into smaller molecules for gasoline, matching supply to demand." }
    ] },
  ["Explain why fractions with small molecules are collected at the top of the fractionating column.", 2, ["Small molecules have low boiling points", "They stay as gases until they reach the cool top of the column"], "Small molecules have weak intermolecular forces and low boiling points, so they rise to the coolest part before condensing."],
  ["Explain why diesel is more viscous than gasoline.", 2, ["Diesel molecules are longer / larger", "Stronger intermolecular forces"], "Diesel has longer molecules with stronger forces between them, so it flows less easily."]
]);

})(window.SUBJECT.parts[1].sections);
