/* Exam-style questions for the Year 9 (KS3) chemistry topics, set out like a school end-of-year exam:
   a stem (with an optional table), then parts (a), (b)(i)… Same format as exam-1.js. Written for this app.
   They are added after each topic's short exam questions, so saved marks for those keep their place. */
(function (secs) {
const by = {}; secs.forEach(s => { by[s.id] = s; });
function Q(id, list) {
  const s = by[id]; if (!s) throw new Error('Exam-style questions: no topic ' + id);
  s.exam = s.exam || [];
  list.forEach(g => g.parts.forEach((x, k) => s.exam.push(Object.assign({}, x, { part: x.p, first: k === 0, stem: k === 0 ? g.stem : undefined, table: k === 0 ? g.table : undefined }))));
}

/* ---------------------------------------------------------------- 1 Particles and states of matter */
Q("particles", [
  { stem: "A student heats some ice in a beaker and measures its temperature every minute until the water has been boiling for a few minutes.",
    table: { head: ["Time in minutes", "0", "2", "4", "6", "8", "10", "12", "14"], rows: [["Temperature in °C", "−10", "0", "0", "0", "40", "80", "100", "100"]] },
    parts: [
      { p: "(a)", q: "Give the melting point and the boiling point of water from the results.", marks: 2,
        points: ["Melting point 0 °C", "Boiling point 100 °C"],
        model: "Melting point 0 °C (the temperature stays at 0 °C while the ice melts). Boiling point 100 °C." },
      { p: "(b)", q: "Between 2 and 6 minutes the student keeps heating, but the temperature does not change. Explain why.", marks: 2,
        points: ["The ice is melting", "The energy is used to break the forces (bonds) between the particles, not to raise the temperature"],
        model: "The ice is melting. The energy goes into breaking the forces holding the particles in place, so the temperature stays the same until all the ice has melted." },
      { p: "(c)", q: "Name the change of state when water vapour turns back into liquid water.", marks: 1,
        points: ["Condensing (condensation)"],
        model: "Condensing." },
      { p: "(d)", q: "Describe how the particles in liquid water are different from the particles in steam.", marks: 2,
        points: ["In the liquid the particles are close together; in steam they are far apart", "In the liquid they slide past each other; in steam they move quickly in all directions"],
        model: "In liquid water the particles touch and slide past each other. In steam they are far apart and move quickly in all directions." }
    ] },
  { stem: "A student measures the mass and volume of some objects to find their density.\ndensity = mass ÷ volume",
    table: { head: ["Object", "Mass in g", "Volume in cm³"], rows: [["block of wood", "36", "60"], ["piece of iron", "158", "20"], ["cork", "12", "50"]] },
    parts: [
      { p: "(a)", q: "Calculate the density of the piece of iron. Give the unit.", marks: 3,
        points: ["158 ÷ 20", "= 7.9", "g/cm³"],
        model: "Density = 158 ÷ 20 = 7.9 g/cm³" },
      { p: "(b)", q: "Water has a density of 1.0 g/cm³. Which objects float in water? Explain your answer.", marks: 2,
        points: ["The wood and the cork (wood = 0.6 g/cm³, cork = 0.24 g/cm³)", "They are less dense than water"],
        model: "Wood (0.6 g/cm³) and cork (0.24 g/cm³) float, because they are less dense than water. Iron sinks." },
      { p: "(c)", q: "Use the particle model to explain why gases have a much lower density than solids.", marks: 2,
        points: ["The particles in a gas are far apart", "So there is less mass in the same volume"],
        model: "In a gas the particles are spread far apart, so there are fewer particles, and less mass, in each cm³." }
    ] }
]);

/* ---------------------------------------------------------------- 2 Atoms, elements, compounds and mixtures */
Q("atoms", [
  { stem: "Here are some substances: oxygen (O₂), carbon dioxide (CO₂), air, iron (Fe), water (H₂O), sea water.",
    parts: [
      { p: "(a)", q: "Which two substances are elements?", marks: 2,
        points: ["Oxygen", "Iron"],
        model: "Oxygen and iron – each is made of only one type of atom." },
      { p: "(b)", q: "Which two substances are mixtures?", marks: 2,
        points: ["Air", "Sea water"],
        model: "Air and sea water – they contain different substances that are not chemically joined." },
      { p: "(c)", q: "Explain the difference between a compound and a mixture.", marks: 2,
        points: ["In a compound the atoms are chemically joined (bonded) in a fixed ratio", "In a mixture the substances are not chemically joined and can be separated easily (by physical methods)"],
        model: "In a compound, different atoms are chemically joined in a fixed ratio, like H₂O. In a mixture, the substances are just mixed together, not joined, so they can be separated by methods like filtering or distillation." },
      { p: "(d)", q: "How many atoms are there in one molecule of carbon dioxide, CO₂? Name the elements in it.", marks: 2,
        points: ["3 atoms", "Carbon and oxygen"],
        model: "Three atoms: one carbon atom and two oxygen atoms." }
    ] },
  { stem: "Iron and sulfur can be mixed together, or heated to make a compound.",
    parts: [
      { p: "(a)", q: "Describe how you could separate iron from a mixture of iron and sulfur.", marks: 1,
        points: ["Use a magnet (iron is magnetic, sulfur is not)"],
        model: "Use a magnet to pull out the iron." },
      { p: "(b)", q: "Name the compound formed when iron and sulfur are heated together.", marks: 1,
        points: ["Iron sulfide"],
        model: "Iron sulfide." },
      { p: "(c)", q: "Give two ways the compound is different from the mixture.", marks: 2,
        points: ["The compound is not attracted by a magnet / cannot be separated with a magnet", "It is a new substance with different properties (e.g. looks different – black solid)", "A chemical reaction was needed to make it (energy given out / heating)"],
        model: "The iron in the compound cannot be pulled out with a magnet, and the compound is a new substance that looks different from iron and sulfur." },
      { p: "(d)", q: "Name these compounds: (i) NaCl, (ii) MgO, (iii) CaCO₃", marks: 3,
        points: ["Sodium chloride", "Magnesium oxide", "Calcium carbonate"],
        model: "(i) Sodium chloride. (ii) Magnesium oxide. (iii) Calcium carbonate." }
    ] }
]);

/* ---------------------------------------------------------------- 3 Pure substances and separating mixtures */
Q("separating", [
  { stem: "Rock salt is a mixture of salt (sodium chloride) and sand. A student wants to get pure, dry salt from rock salt.",
    parts: [
      { p: "(a)", q: "Describe how the student could do this.", marks: 4,
        points: ["Grind the rock salt and add (warm) water, then stir so the salt dissolves", "Filter the mixture to remove the sand", "Heat the filtrate (salt solution) to evaporate the water", "Leave to crystallise / dry the salt crystals"],
        model: "Crush the rock salt, add warm water and stir so the salt dissolves. Filter: the sand stays in the filter paper and the salt solution goes through. Heat the solution in an evaporating basin to evaporate the water, then leave it to crystallise and dry the salt." },
      { p: "(b)", q: "Explain why the sand stays in the filter paper.", marks: 1,
        points: ["Sand is insoluble, so its grains are too big to pass through the holes in the filter paper"],
        model: "The sand does not dissolve, so its grains are too big to get through the tiny holes in the filter paper." },
      { p: "(c)", q: "Give one safety precaution when heating the salt solution.", marks: 1,
        points: ["Wear eye protection / goggles (allow stop heating before it is dry to avoid spitting)"],
        model: "Wear safety goggles, because hot salt can spit out of the basin." }
    ] },
  { stem: "A student uses chromatography to test three food colourings, P, Q and R, and compares them with a colouring, E, that is not allowed in sweets.\nResults: P gives one spot. Q gives two spots, one at the same height as E. R gives three spots, none at the same height as E.",
    parts: [
      { p: "(a)", q: "Which colouring is a pure substance? Explain how you know.", marks: 2,
        points: ["P", "It gives only one spot"],
        model: "P, because it gives only one spot, so it contains only one dye." },
      { p: "(b)", q: "Which colouring contains E? Explain how you know.", marks: 2,
        points: ["Q", "One of its spots moved the same distance as E"],
        model: "Q, because one of its spots is at the same height as the spot for E." },
      { p: "(c)", q: "Name a method to separate pure water from ink, and explain how it works.", marks: 3,
        points: ["Distillation", "The water is heated, boils and turns to steam (the dye stays behind)", "The steam is cooled in a condenser and turns back to liquid water"],
        model: "Distillation. The ink is heated so the water boils and becomes steam, leaving the dye behind. The steam is cooled in a condenser and condenses into pure water." }
    ] }
]);

/* ---------------------------------------------------------------- 4 Chemical reactions and equations */
Q("reactions", [
  { stem: "A student heats 2.4 g of magnesium ribbon in a crucible. It reacts with oxygen from the air to make magnesium oxide. At the end the mass of solid is 4.0 g.",
    parts: [
      { p: "(a)", q: "Write the word equation for the reaction.", marks: 1,
        points: ["magnesium + oxygen → magnesium oxide"],
        model: "magnesium + oxygen → magnesium oxide" },
      { p: "(b)", q: "Calculate the mass of oxygen that reacted.", marks: 1,
        points: ["4.0 − 2.4 = 1.6 g"],
        model: "4.0 − 2.4 = 1.6 g of oxygen." },
      { p: "(c)", q: "The mass increased. Explain why this does not break the law of conservation of mass.", marks: 2,
        points: ["Oxygen from the air (a reactant) was added to the magnesium", "No atoms are made or destroyed – the mass of the product equals the mass of the magnesium plus the oxygen"],
        model: "Atoms are not made or destroyed. The extra mass is the oxygen from the air that joined with the magnesium: 2.4 g + 1.6 g = 4.0 g." },
      { p: "(d)", q: "Give two signs that a chemical reaction has happened.", marks: 2,
        points: ["Bright light / flame", "A new substance forms (white powder)", "Energy (heat) given out"],
        model: "It gives out a bright white light and heat, and a new white powder forms." },
      { p: "(e)", q: "Balance this symbol equation:\n__Mg + O₂ → __MgO", marks: 1,
        points: ["2Mg + O₂ → 2MgO"],
        model: "2Mg + O₂ → 2MgO" }
    ] },
  { stem: "This question is about different types of reaction and tests for gases.",
    parts: [
      { p: "(a)", q: "Copper carbonate breaks down when heated into copper oxide and carbon dioxide. Name this type of reaction.", marks: 1,
        points: ["Thermal decomposition"],
        model: "Thermal decomposition – one substance breaks down into simpler ones when heated." },
      { p: "(b)", q: "Describe the test for carbon dioxide and its result.", marks: 2,
        points: ["Bubble the gas through limewater", "Limewater turns milky (cloudy)"],
        model: "Bubble the gas through limewater. It turns milky if carbon dioxide is present." },
      { p: "(c)", q: "Methane burns in plenty of air. Name the two products.", marks: 2,
        points: ["Carbon dioxide", "Water"],
        model: "Carbon dioxide and water." },
      { p: "(d)", q: "Give the tests for hydrogen and for oxygen, with the results.", marks: 2,
        points: ["Hydrogen: a lighted splint gives a squeaky pop", "Oxygen: relights a glowing splint"],
        model: "Hydrogen gives a squeaky pop with a lighted splint. Oxygen relights a glowing splint." },
      { p: "(e)", q: "What is a catalyst?", marks: 2,
        points: ["A substance that speeds up a reaction", "Without being used up (it is not changed at the end)"],
        model: "A substance that speeds up a reaction but is not used up itself." }
    ] }
]);

/* ---------------------------------------------------------------- 5 Acids and alkalis */
Q("acids", [
  { stem: "A student tests some solutions with universal indicator.",
    table: { head: ["Solution", "Colour with universal indicator", "pH"], rows: [["A", "red", "1"], ["B", "green", "7"], ["C", "purple", "13"], ["D", "yellow", "5"]] },
    parts: [
      { p: "(a)", q: "Which solution is a strong acid?", marks: 1,
        points: ["A"],
        model: "A (pH 1)." },
      { p: "(b)", q: "Which solution is neutral? Suggest what it could be.", marks: 2,
        points: ["B", "Pure water / salt solution (any sensible neutral solution)"],
        model: "B is neutral (pH 7) – for example pure water." },
      { p: "(c)", q: "Solution C is sodium hydroxide. Give the hazard symbol you would expect on its bottle and one safety precaution.", marks: 2,
        points: ["Corrosive (allow irritant for dilute)", "Wear safety goggles / gloves / wash off spills"],
        model: "Corrosive. Wear safety goggles and wash any spills off the skin straight away." },
      { p: "(d)", q: "Solution C is added slowly to solution A. Describe how the colour of the indicator changes.", marks: 2,
        points: ["Starts red and changes through orange / yellow", "To green when neutral (then blue / purple if more C is added)"],
        model: "It starts red, goes orange and yellow, then green when the acid is neutralised. With more alkali it turns blue then purple." }
    ] },
  { stem: "Acids react with alkalis, metals and carbonates to make salts.",
    parts: [
      { p: "(a)", q: "Complete the word equation:\nhydrochloric acid + sodium hydroxide → ________ + ________", marks: 2,
        points: ["Sodium chloride", "Water"],
        model: "hydrochloric acid + sodium hydroxide → sodium chloride + water" },
      { p: "(b)", q: "Name the salt made when sulfuric acid reacts with magnesium, and name the gas given off.", marks: 2,
        points: ["Magnesium sulfate", "Hydrogen"],
        model: "Magnesium sulfate and hydrogen." },
      { p: "(c)", q: "Calcium carbonate reacts with nitric acid. Name the three products.", marks: 2,
        points: ["Calcium nitrate", "Water and carbon dioxide"],
        model: "Calcium nitrate, water and carbon dioxide." },
      { p: "(d)", q: "Farmers spread lime (calcium hydroxide) on soil that is too acidic. Explain why.", marks: 2,
        points: ["Lime is an alkali / a base", "It neutralises the acid in the soil (raises the pH)"],
        model: "Lime is a base, so it neutralises the acid in the soil and raises the pH so crops grow better." },
      { p: "(e)", q: "Explain how an indigestion tablet helps someone with too much stomach acid.", marks: 2,
        points: ["The tablet contains a base / alkali (e.g. a carbonate or hydroxide)", "It neutralises the excess acid"],
        model: "The tablet contains a base that neutralises some of the hydrochloric acid in the stomach." }
    ] }
]);

/* ---------------------------------------------------------------- 6 Metals, non-metals and reactivity */
Q("metals", [
  { stem: "A student adds small pieces of four metals to dilute hydrochloric acid.",
    table: { head: ["Metal", "What the student saw"], rows: [["copper", "no bubbles"], ["iron", "a few bubbles, slowly"], ["magnesium", "lots of bubbles, very quickly; the tube got warm"], ["zinc", "steady bubbles"]] },
    parts: [
      { p: "(a)", q: "Put the metals in order of reactivity, most reactive first.", marks: 2,
        points: ["Magnesium first and copper last", "Zinc before iron: magnesium, zinc, iron, copper"],
        model: "Magnesium, zinc, iron, copper." },
      { p: "(b)", q: "Name the gas made in the bubbles, and give the test for it.", marks: 2,
        points: ["Hydrogen", "A lighted splint gives a squeaky pop"],
        model: "Hydrogen – it makes a squeaky pop with a lighted splint." },
      { p: "(c)", q: "Give two things the student must keep the same to make it a fair test.", marks: 2,
        points: ["Size / mass / surface area of metal", "Volume of acid", "Concentration of acid", "Temperature of acid"],
        model: "The size of the pieces of metal and the volume and concentration of acid." },
      { p: "(d)", q: "Write the word equation for magnesium reacting with hydrochloric acid.", marks: 1,
        points: ["magnesium + hydrochloric acid → magnesium chloride + hydrogen"],
        model: "magnesium + hydrochloric acid → magnesium chloride + hydrogen" }
    ] },
  { stem: "This question is about displacement reactions and the properties of metals.",
    parts: [
      { p: "(a)", q: "An iron nail is put into blue copper sulfate solution. Describe what you would see after a while.", marks: 2,
        points: ["A brown / pink coating (of copper) forms on the nail", "The blue solution fades / goes pale green"],
        model: "A brown coating of copper forms on the nail, and the blue solution goes paler (pale green)." },
      { p: "(b)", q: "Explain why there is no reaction when copper is put into iron sulfate solution.", marks: 1,
        points: ["Copper is less reactive than iron, so it cannot displace it"],
        model: "Copper is less reactive than iron, so it cannot push iron out of its compound." },
      { p: "(c)", q: "Give three properties of metals that non-metals usually do not have.", marks: 3,
        points: ["Good conductors of electricity", "Good conductors of heat", "Shiny", "Malleable (can be hammered into shape) / ductile", "High density / sonorous"],
        model: "Metals conduct electricity and heat well, are shiny, and are malleable." },
      { p: "(d)", q: "Give the two things iron needs in order to rust, and one way to stop it rusting.", marks: 3,
        points: ["Water", "Oxygen (air)", "Paint / oil / grease / galvanise / plastic coating"],
        model: "Iron needs water and oxygen to rust. Painting it keeps them away." }
    ] }
]);

/* ---------------------------------------------------------------- 7 Energy changes in reactions */
Q("energy", [
  { stem: "A student mixes pairs of solutions in a polystyrene cup and measures the temperature before and after.",
    table: { head: ["Reaction", "Start temperature in °C", "End temperature in °C"], rows: [["1: acid + alkali", "20", "28"], ["2: citric acid + sodium hydrogencarbonate", "20", "14"], ["3: copper sulfate + zinc powder", "21", "35"]] },
    parts: [
      { p: "(a)", q: "Calculate the temperature change for each reaction.", marks: 2,
        points: ["1: +8 °C and 3: +14 °C", "2: −6 °C"],
        model: "Reaction 1 rises by 8 °C, reaction 2 falls by 6 °C, reaction 3 rises by 14 °C." },
      { p: "(b)", q: "Which reaction is endothermic? Explain your answer.", marks: 2,
        points: ["Reaction 2", "The temperature went down / it took in energy from the surroundings"],
        model: "Reaction 2, because the temperature fell: it takes in heat energy from the surroundings." },
      { p: "(c)", q: "Explain why a polystyrene cup is used rather than a glass beaker.", marks: 1,
        points: ["Polystyrene is a good (thermal) insulator, so less heat is lost or gained"],
        model: "Polystyrene is a good insulator, so less heat escapes and the measurement is more accurate." },
      { p: "(d)", q: "Give one everyday use of an exothermic reaction and one of an endothermic reaction.", marks: 2,
        points: ["Exothermic: hand warmers / self-heating cans / burning fuels", "Endothermic: instant cold packs (for sports injuries) / sherbet"],
        model: "Hand warmers use an exothermic reaction. Instant cold packs use an endothermic reaction." }
    ] },
  { stem: "Every reaction involves breaking bonds and making new bonds.",
    parts: [
      { p: "(a)", q: "Which takes in energy: breaking bonds or making bonds?", marks: 1,
        points: ["Breaking bonds"],
        model: "Breaking bonds takes in energy (making bonds gives it out)." },
      { p: "(b)", q: "Explain, using ideas about bonds, why burning methane is exothermic.", marks: 2,
        points: ["More energy is given out making the new bonds", "Than is taken in breaking the old bonds"],
        model: "More energy is released when the new bonds in carbon dioxide and water form than is needed to break the bonds in methane and oxygen." },
      { p: "(c)", q: "Describe the energy level diagram for an exothermic reaction.", marks: 2,
        points: ["The products are lower than the reactants", "The drop shows the energy given out to the surroundings"],
        model: "The products are drawn lower than the reactants. The difference shows the energy given out." }
    ] }
]);

/* ---------------------------------------------------------------- 8 The periodic table */
Q("periodic", [
  { stem: "The table shows some information about the Group 1 metals.",
    table: { head: ["Metal", "Melting point in °C", "Reaction with water"], rows: [["lithium", "181", "fizzes steadily"], ["sodium", "98", "fizzes quickly, melts into a ball"], ["potassium", "63", "fizzes very quickly, lilac flame"], ["rubidium", "?", "?"]] },
    parts: [
      { p: "(a)", q: "Describe the trend in melting point down Group 1.", marks: 1,
        points: ["The melting point decreases (goes down)"],
        model: "The melting points get lower down the group." },
      { p: "(b)", q: "Predict the melting point of rubidium.", marks: 1,
        points: ["Any value from 30 °C to 50 °C (it is 39 °C)"],
        model: "About 40 °C (lower than potassium)." },
      { p: "(c)", q: "Predict how rubidium reacts with water.", marks: 1,
        points: ["Even more violently than potassium (allow explodes)"],
        model: "Even more violently than potassium – it may explode." },
      { p: "(d)", q: "Name the two products when sodium reacts with water.", marks: 2,
        points: ["Sodium hydroxide", "Hydrogen"],
        model: "Sodium hydroxide and hydrogen." },
      { p: "(e)", q: "Why are the Group 1 metals called the alkali metals?", marks: 1,
        points: ["They react with water to make alkaline solutions (hydroxides)"],
        model: "They react with water to form alkalis." }
    ] },
  { stem: "This question is about Group 7, Group 0 and the history of the periodic table.",
    parts: [
      { p: "(a)", q: "Chlorine water is added to potassium iodide solution. The solution turns brown. Explain why.", marks: 2,
        points: ["Chlorine is more reactive than iodine", "So it displaces iodine (which is brown in solution)"],
        model: "Chlorine is more reactive than iodine, so it displaces iodine from potassium iodide. The iodine makes the solution brown." },
      { p: "(b)", q: "Explain why the noble gases (Group 0) are very unreactive.", marks: 1,
        points: ["They have a full outer shell of electrons"],
        model: "Their atoms have full outer shells, so they do not need to gain, lose or share electrons." },
      { p: "(c)", q: "Give one use of a noble gas and the property that makes it suitable.", marks: 2,
        points: ["Helium in balloons / argon in light bulbs / neon in signs", "Low density / unreactive / glows when electricity passes through"],
        model: "Helium is used in balloons because it has a low density and is unreactive." },
      { p: "(d)", q: "Mendeleev left gaps in his periodic table. Explain why this was a good idea.", marks: 2,
        points: ["The gaps were for elements not yet discovered", "He predicted their properties, and when they were discovered the predictions were correct"],
        model: "He left gaps for elements that had not been discovered. He predicted their properties, and when they were found (like gallium and germanium) his predictions were right." }
    ] }
]);

/* ---------------------------------------------------------------- 9 Materials and extracting metals */
Q("materials", [
  { stem: "Copper can be extracted by heating copper oxide with carbon.\ncopper oxide + carbon → copper + carbon dioxide",
    parts: [
      { p: "(a)", q: "Explain why carbon can be used to extract copper.", marks: 1,
        points: ["Carbon is more reactive than copper"],
        model: "Carbon is more reactive than copper, so it can take the oxygen away from copper oxide." },
      { p: "(b)", q: "Which substance is reduced in this reaction? Explain your answer.", marks: 2,
        points: ["Copper oxide", "It loses oxygen"],
        model: "Copper oxide is reduced, because it loses oxygen." },
      { p: "(c)", q: "Explain why aluminium cannot be extracted with carbon, and give the method used instead.", marks: 2,
        points: ["Aluminium is more reactive than carbon", "Electrolysis"],
        model: "Aluminium is more reactive than carbon, so carbon cannot remove the oxygen. Electrolysis is used." },
      { p: "(d)", q: "Gold is found as the pure metal in the ground. Explain why.", marks: 1,
        points: ["Gold is very unreactive"],
        model: "Gold is so unreactive that it does not combine with other elements." },
      { p: "(e)", q: "Give two reasons why it is better to recycle aluminium cans than to extract new aluminium.", marks: 2,
        points: ["Saves energy", "Saves the ore / natural resources", "Less mining / less waste in landfill"],
        model: "Recycling uses much less energy, and it saves the ore and reduces landfill." }
    ] },
  { stem: "The table shows some properties of materials.",
    table: { head: ["Material", "Type", "Property"], rows: [["steel", "alloy", "strong, rusts unless protected"], ["pottery", "ceramic", "hard, brittle, insulator, high melting point"], ["poly(ethene)", "polymer", "flexible, light, waterproof"], ["carbon fibre", "composite", "very strong, very light"]] },
    parts: [
      { p: "(a)", q: "What is an alloy? Explain why alloys are often harder than pure metals.", marks: 3,
        points: ["A mixture of a metal with other elements (usually other metals)", "The different-sized atoms disturb the layers", "So the layers cannot slide over each other easily"],
        model: "An alloy is a mixture of a metal with other elements. The different-sized atoms distort the regular layers, so the layers cannot slide over each other as easily, making it harder." },
      { p: "(b)", q: "Choose a material from the table for (i) a racing bike frame, (ii) a carrier bag. Give a reason for each.", marks: 2,
        points: ["Carbon fibre – very strong and light", "Poly(ethene) – flexible, light and waterproof"],
        model: "(i) Carbon fibre, because it is very strong and very light. (ii) Poly(ethene), because it is light, flexible and waterproof." },
      { p: "(c)", q: "Give one problem with throwing away polymers.", marks: 1,
        points: ["Most are not biodegradable / stay in landfill for a long time / harm wildlife"],
        model: "Most polymers are not biodegradable, so they stay in landfill or the sea for hundreds of years." }
    ] }
]);

/* ---------------------------------------------------------------- 10 The Earth and the atmosphere */
Q("earth", [
  { stem: "The pie chart of the air today shows: nitrogen 78%, oxygen 21%, argon and other gases about 1% (including carbon dioxide 0.04%).",
    parts: [
      { p: "(a)", q: "Name the gas that makes up most of the air.", marks: 1,
        points: ["Nitrogen"],
        model: "Nitrogen (78%)." },
      { p: "(b)", q: "Describe how the carbon dioxide in the air is removed by plants and returned by animals.", marks: 2,
        points: ["Plants take in carbon dioxide for photosynthesis", "Animals (and plants) give it out in respiration"],
        model: "Plants take in carbon dioxide for photosynthesis. Animals and plants give it back out when they respire." },
      { p: "(c)", q: "Explain why the amount of carbon dioxide in the air has increased over the last 200 years.", marks: 2,
        points: ["Burning fossil fuels (coal, oil, gas) releases carbon dioxide", "Deforestation – fewer trees to take in carbon dioxide"],
        model: "We burn more fossil fuels, which release carbon dioxide, and we cut down forests, so fewer trees remove it." },
      { p: "(d)", q: "Give two possible effects of climate change.", marks: 2,
        points: ["Sea levels rise / flooding", "More extreme weather (storms, droughts)", "Ice caps / glaciers melt", "Changes to where plants and animals can live / crops fail"],
        model: "Sea levels rise as ice melts, and there are more extreme weather events like storms and droughts." }
    ] },
  { stem: "This question is about rocks and the rock cycle.",
    parts: [
      { p: "(a)", q: "Name the three types of rock.", marks: 2,
        points: ["Any two of igneous, sedimentary, metamorphic", "All three correct"],
        model: "Igneous, sedimentary and metamorphic." },
      { p: "(b)", q: "Granite has large crystals but basalt has small crystals. Both are igneous rocks. Explain the difference.", marks: 2,
        points: ["Granite cooled slowly (underground) so crystals had time to grow", "Basalt cooled quickly (at the surface) so crystals were small"],
        model: "Granite formed from magma that cooled slowly underground, so the crystals had a long time to grow. Basalt formed from lava that cooled quickly at the surface, so the crystals stayed small." },
      { p: "(c)", q: "Describe how sedimentary rock is formed.", marks: 3,
        points: ["Rocks are weathered and eroded into small pieces (sediment)", "Sediment is transported (by rivers) and deposited in layers", "The layers are compacted (squashed) and cemented together"],
        model: "Rocks are weathered and eroded into sediment, which rivers carry away and deposit in layers. Over a long time the layers are squashed by the layers above and cemented together into rock." },
      { p: "(d)", q: "How is metamorphic rock formed?", marks: 1,
        points: ["Other rock is changed by heat and pressure (without melting)"],
        model: "Existing rock is changed by high heat and pressure deep underground, without melting." }
    ] }
]);

})(window.SUBJECT.parts[0].sections);
