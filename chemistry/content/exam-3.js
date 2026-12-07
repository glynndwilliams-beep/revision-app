/* Exam-style questions for IGCSE Topic 3 (Physical chemistry) and Topic 4 (Organic chemistry). Same format as exam-1.js. */
(function (secs) {
const by = {}; secs.forEach(s => { by[s.id] = s; });
function Q(id, list) {
  const s = by[id]; if (!s) throw new Error('Exam-style questions: no topic ' + id);
  s.exam = s.exam || [];
  list.forEach(g => g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined }))));
}

/* ---------------------------------------------------------------- 3(a) Energetics */
Q("ig-energetics", [
  { stem: "A student mixes 50.0 cm³ of 1.00 mol/dm³ hydrochloric acid with 50.0 cm³ of 1.00 mol/dm³ sodium hydroxide solution in a polystyrene cup. The temperature at the start is 19.5 °C and the highest temperature is 26.3 °C.",
    parts: [
      { p: "(a)", q: "Calculate the temperature rise.", marks: 1,
        points: ["6.8 °C"],
        model: "26.3 − 19.5 = 6.8 °C" },
      { p: "(b)", q: "Calculate the heat energy given out, using Q = m × c × ΔT. Assume the mass of the solution is 100 g and c = 4.2 J/g/°C.", marks: 2,
        points: ["100 × 4.2 × 6.8", "= 2856 J (allow 2860 J or 2.86 kJ)"],
        model: "Q = 100 × 4.2 × 6.8 = 2856 J" },
      { p: "(c)", q: "0.0500 mol of water is formed. Calculate the molar enthalpy change (ΔH) for the reaction in kJ/mol.", marks: 3,
        points: ["2856 ÷ 0.0500 (= 57 120 J/mol)", "Converts to kJ: 57.1 kJ/mol", "Negative sign: ΔH = −57.1 kJ/mol (allow error carried forward from (b))"],
        model: "ΔH = −2856 ÷ 0.0500 = −57 120 J/mol = −57.1 kJ/mol. It is negative because the reaction is exothermic." },
      { p: "(d)", q: "Give one reason for using a polystyrene cup with a lid.", marks: 1,
        points: ["To reduce heat (energy) loss to the surroundings (allow polystyrene is a good insulator)"],
        model: "Polystyrene is a good insulator and the lid stops heat escaping, so less heat is lost to the surroundings." },
      { p: "(e)", q: "The value the student gets is less exothermic than the textbook value. Suggest one reason.", marks: 1,
        points: ["Heat lost to the surroundings (allow heat absorbed by the cup / thermometer)"],
        model: "Some heat is lost to the surroundings, so the temperature rise measured is too small." }
    ] },
  { stem: "Hydrogen reacts with chlorine.\nH–H + Cl–Cl → 2 H–Cl\nThe table shows some bond energies.",
    table: { head: ["Bond", "H–H", "Cl–Cl", "H–Cl"], rows: [["Bond energy in kJ/mol", "436", "242", "431"]] },
    parts: [
      { p: "(a)", q: "Calculate the energy needed to break the bonds in the reactants.", marks: 1,
        points: ["436 + 242 = 678 kJ"],
        model: "436 + 242 = 678 kJ" },
      { p: "(b)", q: "Calculate the energy released when the bonds in the products form.", marks: 1,
        points: ["2 × 431 = 862 kJ"],
        model: "2 × 431 = 862 kJ" },
      { p: "(c)", q: "Calculate the enthalpy change, ΔH, for the reaction.", marks: 2,
        points: ["678 − 862", "= −184 kJ/mol (sign needed)"],
        model: "ΔH = energy in − energy out = 678 − 862 = −184 kJ/mol" },
      { p: "(d)", q: "Explain, in terms of bonds, why this reaction is exothermic.", marks: 2,
        points: ["Bond breaking takes in energy and bond making gives out energy", "More energy is given out making the bonds than is taken in breaking the bonds"],
        model: "Breaking bonds takes in energy and making bonds gives out energy. More energy is released forming the H–Cl bonds than is needed to break the H–H and Cl–Cl bonds, so overall energy is given out." },
      { p: "(e)", q: "Describe the energy level (profile) diagram for this reaction.", marks: 2,
        points: ["Products are lower than the reactants (with ΔH shown as the drop)", "A hump showing the activation energy, from the reactants to the top of the curve"],
        model: "The products' line is below the reactants' line, with the difference labelled ΔH. The curve rises in a hump first; the height from the reactants to the top of the hump is the activation energy." }
    ] }
]);

/* ---------------------------------------------------------------- 3(b) Rates of reaction */
Q("ig-rates", [
  { stem: "A student adds marble chips (calcium carbonate) to an excess of dilute hydrochloric acid and measures the volume of carbon dioxide given off.",
    table: { head: ["Time in s", "0", "30", "60", "90", "120", "150", "180"], rows: [["Volume of gas in cm³", "0", "34", "56", "70", "78", "80", "80"]] },
    parts: [
      { p: "(a)", q: "Name the piece of apparatus used to collect and measure the gas.", marks: 1,
        points: ["Gas syringe (allow upturned measuring cylinder or burette over water)"],
        model: "A gas syringe." },
      { p: "(b)", q: "Calculate the mean rate of reaction in the first 60 seconds.", marks: 2,
        points: ["56 ÷ 60", "= 0.93 cm³/s (allow 0.9)"],
        model: "Mean rate = 56 ÷ 60 = 0.93 cm³/s" },
      { p: "(c)", q: "Explain why no more gas is given off after 150 seconds.", marks: 1,
        points: ["The marble chips (calcium carbonate) have all been used up (allow the reaction has finished)"],
        model: "The marble chips have all reacted (the acid is in excess), so the reaction has stopped." },
      { p: "(d)", q: "The student repeats the experiment with the same mass of smaller marble chips. State and explain the effect on the rate.", marks: 3,
        points: ["The rate is faster", "Smaller chips have a larger surface area (to volume ratio)", "So there are more frequent collisions (between acid particles and the solid)"],
        model: "The rate increases. Smaller chips have a larger surface area, so more particles are exposed to the acid and there are more collisions per second." },
      { p: "(e)", q: "Explain, in terms of particles, why increasing the temperature increases the rate.", marks: 3,
        points: ["Particles have more kinetic energy / move faster", "So they collide more often", "More of the collisions have energy equal to or greater than the activation energy (more successful collisions)"],
        model: "At a higher temperature the particles move faster, so they collide more often. More importantly, a greater proportion of collisions have at least the activation energy, so more collisions are successful." }
    ] },
  { stem: "Hydrogen peroxide, H₂O₂, slowly decomposes into water and oxygen. Manganese(IV) oxide is a catalyst for this reaction.",
    parts: [
      { p: "(a)", q: "Write the balanced equation for the decomposition.", marks: 2,
        points: ["Correct formulae: H₂O₂ → H₂O + O₂", "Balanced: 2H₂O₂ → 2H₂O + O₂"],
        model: "2H₂O₂ → 2H₂O + O₂" },
      { p: "(b)", q: "Explain how a catalyst increases the rate of a reaction.", marks: 2,
        points: ["It provides an alternative pathway (route)", "With a lower activation energy"],
        model: "A catalyst gives the reaction a different pathway with a lower activation energy, so more collisions are successful." },
      { p: "(c)", q: "Describe how you could show that manganese(IV) oxide is a catalyst and is not used up.", marks: 3,
        points: ["Weigh the manganese(IV) oxide before the reaction", "Filter it off at the end, wash, dry and weigh it again: the mass is the same", "Show the reaction is faster with it than without it (or reuse it and it still speeds up the reaction)"],
        model: "Weigh the manganese(IV) oxide, add it to hydrogen peroxide and compare the rate with hydrogen peroxide alone. At the end, filter off the solid, dry and weigh it. The mass is unchanged, and it can be used again." }
    ] }
]);

/* ---------------------------------------------------------------- 3(c) Reversible reactions and equilibria */
Q("ig-equilibria", [
  { stem: "Blue hydrated copper(II) sulfate crystals turn into white anhydrous copper(II) sulfate when heated.\nCuSO₄.5H₂O ⇌ CuSO₄ + 5H₂O",
    parts: [
      { p: "(a)", q: "What does the symbol ⇌ mean?", marks: 1,
        points: ["The reaction is reversible"],
        model: "The reaction is reversible: it can go in both directions." },
      { p: "(b)", q: "Water is added to the white anhydrous copper(II) sulfate. Give two observations.", marks: 2,
        points: ["It turns (from white to) blue", "It gets hot / gives out heat (allow steam)"],
        model: "The white powder turns blue, and it gets hot (the reverse reaction is exothermic)." }
    ] },
  { stem: "Ammonia is made by the Haber process.\nN₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nΔH = −92 kJ/mol\nThe conditions used are 450 °C, 200 atmospheres and an iron catalyst.",
    parts: [
      { p: "(a)", q: "The reaction reaches dynamic equilibrium. What is meant by dynamic equilibrium?", marks: 2,
        points: ["The forward and backward reactions happen at the same rate", "The concentrations (amounts) of reactants and products stay constant"],
        model: "Both reactions are still happening, but at the same rate, so the concentrations of nitrogen, hydrogen and ammonia stay the same." },
      { p: "(b)", q: "State and explain the effect of increasing the pressure on the yield of ammonia.", marks: 2,
        points: ["The yield increases (equilibrium moves to the right)", "There are fewer molecules (moles) of gas on the right (2 compared with 4)"],
        model: "The yield increases, because the equilibrium shifts towards the side with fewer gas molecules: 2 on the right compared with 4 on the left." },
      { p: "(c)", q: "State and explain the effect of increasing the temperature on the yield of ammonia.", marks: 2,
        points: ["The yield decreases (equilibrium moves to the left)", "The forward reaction is exothermic, so the equilibrium shifts in the endothermic (backward) direction"],
        model: "The yield decreases. The forward reaction is exothermic, so a higher temperature favours the endothermic backward reaction." },
      { p: "(d)", q: "Explain why a temperature of 450 °C is used, even though a lower temperature would give a higher yield.", marks: 2,
        points: ["At a lower temperature the rate would be too slow", "450 °C is a compromise between a reasonable rate and a reasonable yield"],
        model: "A lower temperature gives more ammonia at equilibrium, but the reaction would be too slow. 450 °C is a compromise that gives a reasonable yield quickly." },
      { p: "(e)", q: "State the effect of the iron catalyst on the position of equilibrium.", marks: 1,
        points: ["No effect (allow equilibrium is reached faster)"],
        model: "None – the catalyst speeds up both reactions equally, so equilibrium is reached faster but the position does not change." }
    ] }
]);

/* ---------------------------------------------------------------- 4(a) Introduction to organic chemistry */
Q("ig-organic", [
  { stem: "The alkanes are a homologous series of hydrocarbons.",
    parts: [
      { p: "(a)", q: "Give three features of a homologous series.", marks: 3,
        points: ["Same general formula", "Same functional group", "Similar chemical properties", "Gradual change (trend) in physical properties, e.g. boiling point", "Each member differs from the next by CH₂"],
        model: "Members have the same general formula and functional group, similar chemical properties, a gradual trend in physical properties, and each differs from the next by CH₂." },
      { p: "(b)", q: "What is meant by a hydrocarbon?", marks: 1,
        points: ["A compound containing only hydrogen and carbon (atoms) (do not accept a mixture of hydrogen and carbon)"],
        model: "A compound made of hydrogen and carbon atoms only." },
      { p: "(c)", q: "Give the molecular formula of the alkane with 6 carbon atoms.", marks: 1,
        points: ["C₆H₁₄"],
        model: "CₙH₂ₙ₊₂ with n = 6: C₆H₁₄" },
      { p: "(d)", q: "C₄H₁₀ has two structural isomers. What is meant by structural isomers? Name the two isomers of C₄H₁₀.", marks: 4,
        points: ["Same molecular formula", "Different structural (displayed) formulae", "Butane", "Methylpropane (allow 2-methylpropane)"],
        model: "Structural isomers have the same molecular formula but different structural formulae. C₄H₁₀ can be butane (a straight chain) or methylpropane (a branched chain)." }
    ] },
  { stem: "This question is about naming organic compounds and types of reaction.",
    parts: [
      { p: "(a)", q: "Name these compounds: (i) CH₃CH₂CH₂OH, (ii) CH₃COOH, (iii) CH₂=CHCH₃", marks: 3,
        points: ["Propan-1-ol (allow propanol)", "Ethanoic acid", "Propene"],
        model: "(i) Propan-1-ol. (ii) Ethanoic acid. (iii) Propene." },
      { p: "(b)", q: "State the type of reaction: (i) ethene with bromine, (ii) methane with bromine in ultraviolet light.", marks: 2,
        points: ["Addition", "Substitution"],
        model: "(i) Addition. (ii) Substitution." }
    ] }
]);

/* ---------------------------------------------------------------- 4(b) Crude oil */
Q("ig-crude", [
  { stem: "Crude oil is separated into fractions by fractional distillation.",
    parts: [
      { p: "(a)", q: "Describe how crude oil is separated into fractions.", marks: 4,
        points: ["Crude oil is heated / vaporised", "The vapour goes into a column that is hot at the bottom and cooler at the top (temperature gradient)", "The vapours rise and condense at different heights (when they reach their boiling points)", "Fractions with smaller molecules / lower boiling points are collected higher up the column"],
        model: "The crude oil is heated until it vaporises and the vapour enters a fractionating column, which is hottest at the bottom and coolest at the top. As the vapours rise they cool, and each fraction condenses when it reaches a level below its boiling point. Small molecules with low boiling points come out near the top; large molecules come out near the bottom." },
      { p: "(b)", q: "Name the fraction used: (i) as fuel for aircraft, (ii) to surface roads, (iii) as fuel for cars.", marks: 3,
        points: ["Kerosene", "Bitumen", "Gasoline (allow petrol)"],
        model: "(i) Kerosene. (ii) Bitumen. (iii) Gasoline (petrol)." },
      { p: "(c)", q: "Describe how the viscosity and the ease of ignition (how easily it catches fire) change as the molecules in a fraction get bigger.", marks: 2,
        points: ["Viscosity increases (gets thicker)", "Ease of ignition decreases (harder to light)"],
        model: "Bigger molecules make the fraction more viscous and harder to ignite." }
    ] },
  { stem: "Long-chain alkanes are cracked to make shorter, more useful molecules. Burning fuels can cause pollution.",
    parts: [
      { p: "(a)", q: "Give the conditions used to crack alkanes.", marks: 2,
        points: ["Catalyst of silica / alumina (allow aluminium oxide, zeolite)", "Temperature of 600–700 °C (allow high temperature)"],
        model: "A silica or alumina catalyst at about 600–700 °C." },
      { p: "(b)", q: "Complete the equation for cracking decane:\nC₁₀H₂₂ → C₈H₁₈ + ____", marks: 1,
        points: ["C₂H₄"],
        model: "C₁₀H₂₂ → C₈H₁₈ + C₂H₄ (ethene)" },
      { p: "(c)", q: "Give two reasons why cracking is important.", marks: 2,
        points: ["There is more demand for short-chain fractions (e.g. petrol) than is in crude oil", "It produces alkenes, used to make polymers (allow to make other chemicals)"],
        model: "Crude oil has more long-chain molecules than we need but not enough short ones like petrol, so cracking matches supply to demand. Cracking also makes alkenes for making polymers." },
      { p: "(d)", q: "Explain why carbon monoxide is poisonous.", marks: 2,
        points: ["It combines with haemoglobin (in red blood cells)", "So the blood carries less oxygen"],
        model: "Carbon monoxide combines with haemoglobin in red blood cells, which reduces the amount of oxygen the blood can carry." },
      { p: "(e)", q: "Explain how nitrogen oxides are formed in car engines.", marks: 2,
        points: ["Nitrogen and oxygen from the air react", "At the high temperature in the engine"],
        model: "The high temperature in the engine makes nitrogen and oxygen from the air react together." }
    ] }
]);

/* ---------------------------------------------------------------- 4(c) Alkanes */
Q("ig-alkanes", [
  { stem: "The table shows the boiling points of the first five alkanes.",
    table: { head: ["Alkane", "methane", "ethane", "propane", "butane", "pentane"], rows: [["Boiling point in °C", "−162", "−89", "−42", "−1", "36"]] },
    parts: [
      { p: "(a)", q: "Predict the boiling point of hexane.", marks: 1,
        points: ["Any value from 60 to 80 °C (the actual value is 69 °C)"],
        model: "About 69 °C (the gap between them gets smaller each time)." },
      { p: "(b)", q: "Which of these alkanes are gases at 25 °C?", marks: 1,
        points: ["Methane, ethane, propane and butane (all four)"],
        model: "Methane, ethane, propane and butane – their boiling points are below 25 °C." },
      { p: "(c)", q: "Write the balanced equation for the complete combustion of propane, C₃H₈.", marks: 2,
        points: ["Products CO₂ and H₂O", "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O"],
        model: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O" },
      { p: "(d)", q: "Explain why alkanes are described as saturated.", marks: 1,
        points: ["They contain only single (C–C) bonds / no C=C double bonds"],
        model: "Alkanes contain only single covalent bonds between carbon atoms." }
    ] },
  { stem: "Methane reacts with bromine.",
    parts: [
      { p: "(a)", q: "State the condition needed.", marks: 1,
        points: ["Ultraviolet (UV) light (allow sunlight)"],
        model: "Ultraviolet light." },
      { p: "(b)", q: "Write the equation for the reaction, in which one hydrogen atom is replaced.", marks: 2,
        points: ["CH₃Br as a product", "CH₄ + Br₂ → CH₃Br + HBr"],
        model: "CH₄ + Br₂ → CH₃Br + HBr" },
      { p: "(c)", q: "Name the type of reaction.", marks: 1,
        points: ["Substitution"],
        model: "Substitution – a hydrogen atom is replaced by a bromine atom." }
    ] }
]);

/* ---------------------------------------------------------------- 4(d) Alkenes */
Q("ig-alkenes", [
  { stem: "Ethene, C₂H₄, is the first member of the alkenes.",
    parts: [
      { p: "(a)", q: "Give the general formula of the alkenes.", marks: 1,
        points: ["CₙH₂ₙ"],
        model: "CₙH₂ₙ" },
      { p: "(b)", q: "Explain why ethene is described as unsaturated.", marks: 1,
        points: ["It has a carbon–carbon double bond (C=C)"],
        model: "It contains a C=C double bond." },
      { p: "(c)", q: "Ethene reacts with bromine. Write the equation and name the product.", marks: 2,
        points: ["C₂H₄ + Br₂ → C₂H₄Br₂ (allow CH₂BrCH₂Br)", "1,2-dibromoethane"],
        model: "C₂H₄ + Br₂ → CH₂BrCH₂Br. The product is 1,2-dibromoethane." },
      { p: "(d)", q: "But-1-ene and but-2-ene are isomers. State how their structures are different.", marks: 1,
        points: ["The position of the C=C double bond is different"],
        model: "The double bond is between carbons 1 and 2 in but-1-ene, but between carbons 2 and 3 in but-2-ene." }
    ] },
  { stem: "A student has two colourless liquids, hexane and hexene, but does not know which is which.",
    parts: [
      { p: "", q: "Describe a test the student could use to tell them apart. Give the result for each liquid.", marks: 3,
        points: ["Add bromine water and shake", "Hexene: turns colourless (decolourises the bromine water)", "Hexane: stays orange (do not accept goes clear)"],
        model: "Add a few drops of orange bromine water to each and shake. Hexene decolourises it, because bromine adds across the C=C bond. Hexane stays orange, because it is saturated." }
    ] }
]);

/* ---------------------------------------------------------------- 4(e) Alcohols */
Q("ig-alcohols", [
  { stem: "Ethanol can be made by fermentation of glucose or by the hydration of ethene.",
    parts: [
      { p: "(a)", q: "Write the balanced equation for the fermentation of glucose, C₆H₁₂O₆.", marks: 2,
        points: ["Products C₂H₅OH and CO₂", "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"],
        model: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂" },
      { p: "(b)", q: "Give the conditions needed for fermentation.", marks: 3,
        points: ["Yeast", "Temperature about 30–40 °C (allow warm)", "Absence of air / oxygen (anaerobic)"],
        model: "Yeast, a temperature of about 30–40 °C, and no air (anaerobic)." },
      { p: "(c)", q: "Explain why fermentation is not carried out at 80 °C.", marks: 1,
        points: ["The enzymes in the yeast would be denatured (allow yeast killed)"],
        model: "At 80 °C the enzymes in the yeast would be denatured, so fermentation would stop." },
      { p: "(d)", q: "Give the conditions for the hydration of ethene.", marks: 3,
        points: ["Steam (with ethene)", "300 °C and 60–70 atmospheres", "Phosphoric acid catalyst"],
        model: "Ethene and steam at about 300 °C and 60–70 atmospheres with a phosphoric acid catalyst." },
      { p: "(e)", q: "Give one advantage of each method.", marks: 2,
        points: ["Fermentation: uses a renewable resource (sugar) / low temperature", "Hydration: fast / continuous process / gives pure ethanol"],
        model: "Fermentation uses renewable sugar from plants. Hydration is fast, continuous and gives pure ethanol." }
    ] },
  { stem: "This question is about reactions of ethanol.",
    parts: [
      { p: "(a)", q: "Ethanol is warmed with acidified potassium dichromate(VI). Give the colour change and name the organic product.", marks: 2,
        points: ["Orange to green", "Ethanoic acid"],
        model: "Orange to green. Ethanol is oxidised to ethanoic acid." },
      { p: "(b)", q: "Explain why wine left open to the air turns sour.", marks: 1,
        points: ["The ethanol is oxidised by microbes (bacteria) to ethanoic acid (vinegar)"],
        model: "Microbes in the air oxidise the ethanol to ethanoic acid (vinegar)." },
      { p: "(c)", q: "Ethanol can be dehydrated to make ethene. Name the catalyst and write the equation.", marks: 2,
        points: ["(Heated) aluminium oxide", "C₂H₅OH → C₂H₄ + H₂O"],
        model: "Pass ethanol vapour over hot aluminium oxide. C₂H₅OH → C₂H₄ + H₂O" }
    ] }
]);

/* ---------------------------------------------------------------- 4(f) Carboxylic acids */
Q("ig-carboxylic", [
  { stem: "Ethanoic acid is a carboxylic acid. Vinegar is a dilute solution of ethanoic acid.",
    parts: [
      { p: "(a)", q: "Give the formula of the functional group in carboxylic acids.", marks: 1,
        points: ["–COOH"],
        model: "–COOH" },
      { p: "(b)", q: "Give the name and the structural formula of the carboxylic acid with three carbon atoms.", marks: 2,
        points: ["Propanoic acid", "CH₃CH₂COOH (allow C₂H₅COOH)"],
        model: "Propanoic acid, CH₃CH₂COOH." },
      { p: "(c)", q: "Ethanoic acid is added to sodium carbonate. Give one observation and name the three products.", marks: 3,
        points: ["Fizzing / bubbles", "Sodium ethanoate", "Water and carbon dioxide (both)"],
        model: "It fizzes. The products are sodium ethanoate, water and carbon dioxide." },
      { p: "(d)", q: "Name the products when ethanoic acid reacts with magnesium.", marks: 2,
        points: ["Magnesium ethanoate", "Hydrogen"],
        model: "Magnesium ethanoate and hydrogen." }
    ] }
]);

/* ---------------------------------------------------------------- 4(g) Esters */
Q("ig-esters", [
  { stem: "Esters are made by reacting an alcohol with a carboxylic acid.",
    parts: [
      { p: "(a)", q: "Name the ester made from ethanol and ethanoic acid, and the catalyst used.", marks: 2,
        points: ["Ethyl ethanoate", "Concentrated sulfuric acid"],
        model: "Ethyl ethanoate, using a few drops of concentrated sulfuric acid as a catalyst." },
      { p: "(b)", q: "Name the ester made from methanol and propanoic acid.", marks: 1,
        points: ["Methyl propanoate"],
        model: "Methyl propanoate (the alcohol part comes first in the name)." },
      { p: "(c)", q: "Name the alcohol and the carboxylic acid that react to make ethyl propanoate.", marks: 2,
        points: ["Ethanol", "Propanoic acid"],
        model: "Ethanol and propanoic acid." },
      { p: "(d)", q: "Describe how you could make a small sample of an ester in the laboratory.", marks: 3,
        points: ["Mix the alcohol and the carboxylic acid in a test tube", "Add a few drops of concentrated sulfuric acid", "Warm in a (hot) water bath (then pour into water / sodium carbonate solution and smell)"],
        model: "Mix the alcohol and carboxylic acid in a test tube with a few drops of concentrated sulfuric acid. Warm in a water bath for a few minutes, then pour into sodium carbonate solution – the ester floats on top and has a fruity smell." },
      { p: "(e)", q: "Give one use of esters and the property that makes them suitable.", marks: 2,
        points: ["Food flavourings / perfumes", "They have pleasant (fruity) smells (allow they are volatile)"],
        model: "They are used in perfumes and food flavourings because they have pleasant, fruity smells." }
    ] }
]);

/* ---------------------------------------------------------------- 4(h) Synthetic polymers */
Q("ig-polymers", [
  { stem: "Poly(ethene), poly(propene) and poly(chloroethene) are addition polymers.",
    parts: [
      { p: "(a)", q: "Describe the repeat unit of poly(ethene).", marks: 2,
        points: ["Two carbon atoms joined by a single bond, each with two hydrogen atoms (–CH₂–CH₂–)", "In brackets, with bonds through the brackets and n after them"],
        model: "Two carbons joined by a single bond, each with two H atoms, inside brackets with bonds sticking out through each bracket and n written after: –[CH₂–CH₂]ₙ–" },
      { p: "(b)", q: "Name the monomer used to make poly(chloroethene) (PVC).", marks: 1,
        points: ["Chloroethene (allow vinyl chloride)"],
        model: "Chloroethene, CH₂=CHCl." },
      { p: "(c)", q: "Explain why disposing of addition polymers in landfill causes problems.", marks: 2,
        points: ["They are not biodegradable / are inert", "So they stay in landfill for a very long time"],
        model: "Addition polymers are inert and not biodegradable, so they stay in landfill for hundreds of years." },
      { p: "(d)", q: "Give one problem with burning poly(chloroethene).", marks: 1,
        points: ["Releases toxic gases (e.g. hydrogen chloride, carbon monoxide)"],
        model: "It gives off toxic gases such as hydrogen chloride." }
    ] },
  { stem: "Polyesters are condensation polymers.",
    parts: [
      { p: "(a)", q: "Name the two types of monomer used to make a polyester.", marks: 2,
        points: ["A diol (alcohol with two –OH groups)", "A dicarboxylic acid (acid with two –COOH groups)"],
        model: "A diol and a dicarboxylic acid." },
      { p: "(b)", q: "Name the small molecule also produced when a polyester forms.", marks: 1,
        points: ["Water"],
        model: "Water." },
      { p: "(c)", q: "Give one difference between addition polymerisation and condensation polymerisation.", marks: 1,
        points: ["Condensation also produces a small molecule (water), addition produces only the polymer (allow addition monomers have C=C; condensation monomers have two functional groups)"],
        model: "Condensation polymerisation gives off a small molecule such as water as well as the polymer; addition polymerisation makes only the polymer." },
      { p: "(d)", q: "Some polyesters are biopolyesters. Give one advantage of biopolyesters.", marks: 1,
        points: ["They are biodegradable"],
        model: "They are biodegradable, so they break down in the environment." }
    ] }
]);

})(window.SUBJECT.parts[1].sections);
