/* More exam questions for the Year 9 (KS3) chemistry topics, so each topic has a bank of 20.
   The Exam Qs tab shows 3 at a time, picked at random (SUBJECT.examPick in subject.js).
   A question is either [question, marks, [mark scheme points], model answer], or a multi-part question
   { stem, table?, parts: [{ p: "(a)", q, marks, points, model }] } as in exam-1.js. Written for this app. */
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

/* ---------------------------------------------------------------- 1 Particles and states of matter */
Q("particles", [
  { stem: "A student looks at smoke in a small glass box through a microscope. The specks of smoke are seen to move about in a random, jiggling way.",
    parts: [
      { p: "(a)", q: "What is the name for this random movement?", marks: 1, points: ["Brownian motion"], model: "Brownian motion." },
      { p: "(b)", q: "Explain what causes the specks of smoke to move like this.", marks: 2, points: ["The (much smaller) air particles are moving fast / randomly", "They hit the smoke specks unevenly / from all sides, pushing them in random directions"], model: "The air particles are moving quickly in all directions. They hit each smoke speck unevenly from different sides, so the speck is pushed one way and then another." },
      { p: "(c)", q: "The box is warmed. Suggest what happens to the movement of the smoke specks. Give a reason.", marks: 2, points: ["The specks move faster / jiggle more", "Because the air particles move faster and hit them harder / more often"], model: "The specks jiggle more quickly, because the warmer air particles move faster and hit them harder and more often." }
    ] },
  ["Name the change of state when a solid turns into a liquid, and the change when a liquid turns into a solid.", 2, ["Melting", "Freezing (allow solidifying)"], "Solid to liquid is melting. Liquid to solid is freezing."],
  ["Explain why a solid keeps its shape but a liquid takes the shape of its container.", 2, ["In a solid the particles are held in fixed positions (they only vibrate)", "In a liquid the particles can move around / slide past each other"], "Solid particles are held in fixed positions and only vibrate, so the shape stays the same. Liquid particles can slide past each other, so the liquid flows into the shape of its container."],
  ["Explain why gases can be squashed (compressed) but solids cannot.", 2, ["Gas particles are far apart with lots of space between them", "Solid particles are already touching, so there is no space to push them into"], "In a gas there are big spaces between the particles, so they can be pushed closer together. In a solid the particles are already touching."],
  ["Puddles dry up on a sunny day, even though the water does not reach 100 °C. Explain why.", 2, ["Evaporation happens at the surface at any temperature", "Some particles have enough energy to escape from the surface of the liquid"], "The water evaporates. Some particles at the surface have enough energy to escape into the air, even below the boiling point."],
  ["Give two differences between evaporating and boiling.", 2, ["Evaporation happens at any temperature; boiling happens only at the boiling point", "Evaporation happens only at the surface; boiling happens all through the liquid (bubbles)"], "Evaporation can happen at any temperature and only at the surface. Boiling happens only at the boiling point and all through the liquid, forming bubbles."],
  ["A balloon filled with air is put in a freezer. It gets smaller. Explain why, using the particle model.", 3, ["The particles lose energy / move more slowly", "They hit the inside of the balloon less often and less hard", "So the pressure falls and the balloon shrinks"], "In the cold the air particles move more slowly, so they hit the inside of the balloon less often and with less force. The pressure inside drops, so the balloon gets smaller."],
  ["Explain why the smell of cooking spreads faster in a warm kitchen than in a cold one.", 2, ["The particles have more energy / move faster when warm", "So they diffuse (spread out) faster"], "In a warm room the particles move faster, so they diffuse through the air more quickly."],
  ["Diffusion happens in liquids and gases but not in solids. Explain why.", 2, ["In liquids and gases the particles can move from place to place", "In solids the particles are fixed in place and only vibrate"], "In liquids and gases the particles move around and mix. In a solid they only vibrate in fixed positions, so they cannot spread out."],
  ["Iodine turns straight from a solid into a gas when heated. Name this change.", 1, ["Sublimation (subliming)"], "Sublimation."],
  ["Explain why a block of ice has a lower density than liquid water.", 2, ["In ice the water particles are held in an open arrangement with more space between them", "So the same mass takes up more volume (and ice floats)"], "Water is unusual: when it freezes, the particles are held in an open pattern with more space between them. The same mass takes up more volume, so ice is less dense and floats."],
  { stem: "The table shows the melting and boiling points of some substances.", table: { head: ["Substance", "Melting point in °C", "Boiling point in °C"], rows: [["ethanol", "−114", "78"], ["oxygen", "−218", "−183"], ["sulfur", "115", "445"]] },
    parts: [
      { p: "(a)", q: "Give the state of each substance at room temperature (20 °C).", marks: 3, points: ["Ethanol: liquid", "Oxygen: gas", "Sulfur: solid"], model: "Ethanol is a liquid, oxygen is a gas and sulfur is a solid at 20 °C." },
      { p: "(b)", q: "Give the state of ethanol at 100 °C.", marks: 1, points: ["Gas"], model: "Gas – 100 °C is above its boiling point (78 °C)." }
    ] },
  { stem: "A student puts a drop of ink into a beaker of water and watches it spread out.",
    parts: [
      { p: "(a)", q: "Name the process that makes the ink spread out.", marks: 1, points: ["Diffusion"], model: "Diffusion." },
      { p: "(b)", q: "Suggest two ways to make the ink spread out faster.", marks: 2, points: ["Use warmer water", "Stir the water (allow use a smaller beaker / more concentrated ink)"], model: "Use warmer water, or stir it." }
    ] },
  ["A stone has a mass of 60 g. When it is put into a measuring cylinder of water, the level rises from 50 cm³ to 70 cm³. Calculate the density of the stone.", 3, ["Volume = 70 − 50 = 20 cm³", "Density = 60 ÷ 20", "= 3 g/cm³"], "Volume = 70 − 50 = 20 cm³. Density = mass ÷ volume = 60 ÷ 20 = 3 g/cm³."],
  ["Explain why a bike tyre feels harder on a hot day.", 2, ["The air particles move faster", "They hit the inside of the tyre more often / harder, so the pressure increases"], "On a hot day the air particles inside the tyre move faster and hit the walls more often and harder, so the pressure goes up."],
  ["Describe what happens to the particles when steam condenses on a cold window.", 2, ["The particles lose energy / slow down when they touch the cold glass", "They move closer together and become a liquid (water)"], "The steam particles lose energy on the cold glass, slow down and come close together, forming liquid water droplets."]
]);

/* ---------------------------------------------------------------- 2 Atoms, elements, compounds and mixtures */
Q("atoms", [
  ["What is an element?", 1, ["A substance made of only one type of atom"], "A substance made of only one type of atom."],
  ["Give the chemical symbols for: sodium, iron, potassium and lead.", 2, ["Na and Fe", "K and Pb (all four for 2 marks, two correct for 1 mark)"], "Sodium Na, iron Fe, potassium K, lead Pb."],
  ["How many atoms of each element are in one molecule of sulfuric acid, H₂SO₄?", 2, ["2 hydrogen and 1 sulfur", "4 oxygen"], "2 hydrogen atoms, 1 sulfur atom and 4 oxygen atoms (7 atoms in total)."],
  ["What is the difference between an atom and a molecule?", 2, ["An atom is the smallest particle of an element", "A molecule is two or more atoms chemically joined together"], "An atom is the smallest particle of an element. A molecule is two or more atoms bonded together, like O₂ or H₂O."],
  ["Oxygen gas is made of O₂ molecules. Explain why oxygen is still an element, not a compound.", 1, ["Both atoms in the molecule are the same type (oxygen) – a compound needs different elements"], "Both atoms are oxygen atoms. A compound must contain two or more different elements joined together."],
  ["Name the compound with the formula CuSO₄ and give the elements it contains.", 2, ["Copper sulfate", "Copper, sulfur and oxygen"], "Copper sulfate. It contains copper, sulfur and oxygen."],
  ["Explain the difference between the names sodium sulfide and sodium sulfate.", 2, ["Sodium sulfide contains only sodium and sulfur", "Sodium sulfate also contains oxygen ('-ate' means oxygen is included)"], "'-ide' means just the two elements: sodium sulfide is sodium and sulfur. '-ate' means oxygen is there too: sodium sulfate contains sodium, sulfur and oxygen."],
  ["Write the formula of a compound that has one calcium atom, one carbon atom and three oxygen atoms. Name it.", 2, ["CaCO₃", "Calcium carbonate"], "CaCO₃, calcium carbonate."],
  ["Air is a mixture. Give two pieces of evidence that air is a mixture and not a compound.", 2, ["Its composition can vary (e.g. more water vapour on a damp day)", "The gases can be separated by physical methods (fractional distillation)", "The gases keep their own properties"], "The amount of each gas in air can change, the gases keep their own properties, and they can be separated by fractional distillation of liquid air."],
  ["Give one property of sodium chloride that is different from the properties of sodium and of chlorine.", 2, ["Sodium is a reactive metal / chlorine is a poisonous green gas", "Sodium chloride is a white solid we can eat (salt)"], "Sodium is a soft, very reactive metal and chlorine is a poisonous green gas, but sodium chloride is safe, white table salt."],
  { stem: "Here are four boxes of particles. Box 1: separate single atoms all the same. Box 2: molecules each made of two different atoms, all the same. Box 3: two kinds of single atoms mixed. Box 4: molecules each made of two identical atoms.",
    parts: [
      { p: "(a)", q: "Which boxes show an element?", marks: 2, points: ["Box 1", "Box 4"], model: "Box 1 and box 4 – each has only one type of atom." },
      { p: "(b)", q: "Which box shows a compound?", marks: 1, points: ["Box 2"], model: "Box 2 – different atoms are chemically joined." },
      { p: "(c)", q: "Which box shows a mixture?", marks: 1, points: ["Box 3"], model: "Box 3 – two substances mixed but not joined." }
    ] },
  ["Roughly how many elements are there, and where are they all shown?", 2, ["About 118 (allow 100–120)", "On the periodic table"], "There are about 118 elements, all shown in the periodic table."],
  ["What is meant by a chemical formula?", 1, ["It shows which elements are in a substance and how many atoms of each there are (in the smallest unit)"], "It uses symbols to show the elements in a substance and the number of atoms of each."],
  ["Water (H₂O) and hydrogen peroxide (H₂O₂) contain the same elements. Explain why they are different compounds.", 2, ["They have different numbers of oxygen atoms / different ratios of atoms", "So they are different substances with different properties"], "Water has one oxygen atom per molecule but hydrogen peroxide has two. A different ratio of atoms means a different compound with different properties."],
  ["Name the elements in glucose, C₆H₁₂O₆, and the total number of atoms in one molecule.", 2, ["Carbon, hydrogen and oxygen", "24 atoms"], "Carbon, hydrogen and oxygen. 6 + 12 + 6 = 24 atoms."]
]);

/* ---------------------------------------------------------------- 3 Pure substances and separating mixtures */
Q("separating", [
  ["What does 'pure' mean in chemistry?", 1, ["Contains only one substance (nothing else mixed in)"], "A pure substance contains only one substance, with nothing else mixed in."],
  ["Orange juice is described as '100% pure' on the carton. Explain why a chemist would not call it pure.", 1, ["It is a mixture of many substances (water, sugars, acids…)"], "It is a mixture of water, sugars, acids and other substances, so it is not chemically pure."],
  ["How can you use melting point to tell whether a solid is pure?", 2, ["A pure substance melts at one fixed temperature (sharp melting point)", "An impure substance melts over a range of temperatures (and usually lower)"], "Measure its melting point. A pure substance melts at one exact temperature; an impure one melts over a range."],
  ["Define these words: solute, solvent, solution.", 3, ["Solute: the substance that dissolves", "Solvent: the liquid it dissolves in", "Solution: the mixture of solute and solvent"], "The solute is what dissolves (e.g. sugar), the solvent is the liquid (e.g. water), and the solution is the mixture made."],
  ["Give two ways to make sugar dissolve faster in water.", 2, ["Heat the water", "Stir", "Use smaller pieces / crush the sugar"], "Use hotter water and stir it (or use smaller grains)."],
  ["A student dissolves 10 g of salt in 100 g of water. What is the mass of the solution? Explain your answer.", 2, ["110 g", "Mass is conserved – the salt particles are still there, spread out between the water particles"], "110 g. When salt dissolves it does not disappear: its particles spread out between the water particles, so no mass is lost."],
  ["Name the best method to separate each mixture: (i) sand and water, (ii) salt from salt water, (iii) ethanol and water.", 3, ["Filtration", "Evaporation (allow crystallisation)", "Fractional distillation"], "(i) Filtration. (ii) Evaporation or crystallisation. (iii) Fractional distillation."],
  ["In distillation, explain why cold water flows through the condenser.", 2, ["To cool the vapour / steam", "So that it condenses back into a liquid"], "The cold water keeps the condenser cool, so the hot vapour cools down and condenses back to a liquid."],
  ["Explain why crystallisation is used instead of evaporating to dryness to make copper sulfate crystals.", 2, ["Copper sulfate crystals contain water / break down if heated too much", "Cooling slowly gives large, well-shaped crystals"], "Copper sulfate would break down if heated to dryness. Leaving the solution to cool lets bigger crystals form without damaging them."],
  ["In chromatography, what is the stationary phase and what is the mobile phase?", 2, ["Stationary phase: the paper", "Mobile phase: the solvent (water)"], "The paper is the stationary phase; the solvent moving up it is the mobile phase."],
  ["Explain why different dyes move different distances in chromatography.", 2, ["Dyes have different solubilities in the solvent", "More soluble dyes travel further / dyes stick to the paper by different amounts"], "Each dye has a different solubility. The more soluble ones are carried further up by the solvent; less soluble ones stay closer to the start."],
  ["A dye does not move at all in water chromatography. Suggest why, and what the student could do.", 2, ["The dye is insoluble in water", "Use a different solvent (e.g. ethanol)"], "The dye is insoluble in water. The student could try a different solvent, such as ethanol."],
  { stem: "In a chromatography experiment the solvent travels 8.0 cm. A red spot travels 6.0 cm.",
    parts: [
      { p: "(a)", q: "Calculate the Rf value of the red dye.", marks: 2, points: ["6.0 ÷ 8.0", "= 0.75"], model: "Rf = 6.0 ÷ 8.0 = 0.75" },
      { p: "(b)", q: "Explain why Rf values are useful.", marks: 1, points: ["A substance always has the same Rf in the same solvent, so it can be identified"], model: "Each substance has its own Rf value in a given solvent, so it can be used to identify it." }
    ] },
  ["Sea water is turned into drinking water in some hot countries. Name the method and give one disadvantage.", 2, ["Distillation (desalination)", "Uses a lot of energy / expensive"], "Distillation. It uses a lot of energy to boil the water, so it is expensive."],
  ["Explain how fractional distillation separates ethanol (boils at 78 °C) from water (boils at 100 °C).", 3, ["The mixture is heated; ethanol boils first because it has the lower boiling point", "The vapour rises up the fractionating column; water condenses and runs back", "The ethanol vapour reaches the condenser and is collected first"], "When heated, ethanol evaporates first because of its lower boiling point. In the fractionating column water vapour condenses and drips back, while ethanol vapour passes into the condenser and is collected."]
]);

/* ---------------------------------------------------------------- 4 Chemical reactions and equations */
Q("reactions", [
  ["Give two differences between a physical change and a chemical change.", 2, ["A chemical change makes a new substance; a physical change does not", "Physical changes are usually easy to reverse; chemical changes are hard to reverse"], "A chemical change makes new substances and is hard to reverse. A physical change, like melting, makes no new substance and is easy to reverse."],
  ["Say whether each is a physical or chemical change: (i) ice melting, (ii) toast burning, (iii) iron rusting, (iv) salt dissolving.", 2, ["Physical: ice melting and salt dissolving", "Chemical: toast burning and iron rusting (all four for 2 marks)"], "Melting and dissolving are physical changes. Burning and rusting are chemical changes."],
  ["In the reaction zinc + hydrochloric acid → zinc chloride + hydrogen, name the reactants and the products.", 2, ["Reactants: zinc and hydrochloric acid", "Products: zinc chloride and hydrogen"], "The reactants are zinc and hydrochloric acid. The products are zinc chloride and hydrogen."],
  ["Name the three things needed for a fuel to burn (the fire triangle).", 3, ["Fuel", "Oxygen (air)", "Heat"], "Fuel, oxygen and heat."],
  ["Explain how a fire blanket puts out a small fire.", 2, ["It stops oxygen (air) reaching the fire", "Without oxygen the fuel cannot keep burning"], "It cuts off the oxygen supply, and a fire cannot burn without oxygen."],
  ["Explain why incomplete combustion of a fuel is dangerous.", 2, ["It makes carbon monoxide", "Carbon monoxide is poisonous (and has no colour or smell)"], "Without enough oxygen, carbon monoxide forms. It is poisonous and you cannot see or smell it."],
  ["What is meant by oxidation?", 1, ["A reaction in which a substance gains (combines with) oxygen"], "Oxidation is when a substance gains oxygen."],
  ["Write the word equation for the thermal decomposition of calcium carbonate.", 2, ["calcium carbonate → calcium oxide", "+ carbon dioxide"], "calcium carbonate → calcium oxide + carbon dioxide"],
  ["Balance: __H₂ + O₂ → __H₂O", 1, ["2H₂ + O₂ → 2H₂O"], "2H₂ + O₂ → 2H₂O"],
  ["Balance: __Na + Cl₂ → __NaCl", 1, ["2Na + Cl₂ → 2NaCl"], "2Na + Cl₂ → 2NaCl"],
  ["Balance: CH₄ + __O₂ → CO₂ + __H₂O", 1, ["CH₄ + 2O₂ → CO₂ + 2H₂O"], "CH₄ + 2O₂ → CO₂ + 2H₂O"],
  { stem: "A student puts a beaker of hydrochloric acid on a balance and adds some marble chips (calcium carbonate). The mass is 150.0 g at the start. After the reaction it is 148.2 g.",
    parts: [
      { p: "(a)", q: "Explain why the mass goes down.", marks: 2, points: ["A gas (carbon dioxide) is made", "It escapes into the air"], model: "Carbon dioxide gas is made and escapes from the open beaker, so the mass on the balance goes down." },
      { p: "(b)", q: "Calculate the mass of gas given off.", marks: 1, points: ["150.0 − 148.2 = 1.8 g"], model: "1.8 g" },
      { p: "(c)", q: "How could the student show that mass is conserved in this reaction?", marks: 1, points: ["Do it in a sealed container / put a balloon over the flask so no gas escapes"], model: "Carry it out in a sealed flask (or with a balloon on top) so the gas cannot escape. The mass would stay the same." }
    ] },
  ["Describe the test for oxygen and its result.", 2, ["Put a glowing splint into the gas", "It relights"], "A glowing splint relights in oxygen."],
  ["Name the gas made when an acid reacts with a carbonate, and the test for it.", 2, ["Carbon dioxide", "Turns limewater milky"], "Carbon dioxide, which turns limewater milky."],
  ["Enzymes are biological catalysts. Give one everyday use of enzymes.", 1, ["Biological washing powder / making cheese / brewing / baby food (any one)"], "Biological washing powders use enzymes to break down stains at low temperatures."]
]);

/* ---------------------------------------------------------------- 5 Acids and alkalis */
Q("acids", [
  ["Give the pH of a neutral solution, and the pH range of acids and of alkalis.", 3, ["Neutral: pH 7", "Acids: below 7", "Alkalis: above 7"], "Neutral is pH 7, acids are below 7 and alkalis are above 7."],
  ["Name two acids found in the lab and two found at home.", 2, ["Lab: hydrochloric / sulfuric / nitric acid (two)", "Home: citric acid (lemons) / ethanoic acid (vinegar) / carbonic acid (fizzy drinks) (two)"], "Lab: hydrochloric acid and sulfuric acid. Home: citric acid in lemons and ethanoic acid in vinegar."],
  ["Explain why universal indicator is more useful than litmus.", 2, ["Litmus only shows acid or alkali", "Universal indicator shows the pH / how strong the acid or alkali is"], "Litmus only tells you if something is acidic or alkaline. Universal indicator has many colours, so it shows the pH, i.e. how strong it is."],
  ["Give the colour of litmus in an acid and in an alkali.", 2, ["Acid: red", "Alkali: blue"], "Red in acid, blue in alkali."],
  ["What is meant by neutralisation?", 2, ["An acid reacts with a base / alkali", "To form a salt and water (pH becomes 7)"], "When an acid reacts with a base or alkali to make a salt and water."],
  ["Write the general word equation for an acid reacting with an alkali.", 1, ["acid + alkali → salt + water"], "acid + alkali → salt + water"],
  ["Name the type of salt made by each acid: hydrochloric acid, sulfuric acid, nitric acid.", 3, ["Chloride", "Sulfate", "Nitrate"], "Hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates."],
  ["Name the salt made from potassium hydroxide and nitric acid.", 1, ["Potassium nitrate"], "Potassium nitrate."],
  ["What is the difference between a base and an alkali?", 2, ["A base is any substance that neutralises an acid (e.g. metal oxides)", "An alkali is a base that dissolves in water"], "A base neutralises acids. An alkali is a base that dissolves in water, like sodium hydroxide."],
  ["Explain why a dilute acid is safer than a concentrated acid.", 1, ["It has fewer acid particles in the same volume, so it is less corrosive"], "A dilute acid has fewer acid particles in the same volume of water, so it is less corrosive."],
  ["A bee sting is acidic. A wasp sting is alkaline. Suggest a household substance to treat each.", 2, ["Bee: an alkali / weak base such as baking soda (bicarbonate) or soap", "Wasp: a weak acid such as vinegar or lemon juice"], "Treat a bee sting with baking soda (a weak alkali) and a wasp sting with vinegar (a weak acid)."],
  { stem: "A student makes copper chloride crystals by adding black copper oxide to hydrochloric acid until no more dissolves.",
    parts: [
      { p: "(a)", q: "How does the student know when all the acid has been used up?", marks: 1, points: ["Black solid stays in the beaker / no more copper oxide dissolves"], model: "Black copper oxide stops dissolving and stays at the bottom." },
      { p: "(b)", q: "Describe how the student gets crystals from the mixture.", marks: 3, points: ["Filter to remove the excess copper oxide", "Heat the filtrate to evaporate some of the water", "Leave to cool and crystallise"], model: "Filter off the leftover copper oxide, gently heat the solution to evaporate some water, then leave it to cool so crystals form." },
      { p: "(c)", q: "Write the word equation.", marks: 1, points: ["copper oxide + hydrochloric acid → copper chloride + water"], model: "copper oxide + hydrochloric acid → copper chloride + water" }
    ] },
  ["Write the word equation for zinc reacting with sulfuric acid.", 2, ["zinc + sulfuric acid →", "zinc sulfate + hydrogen"], "zinc + sulfuric acid → zinc sulfate + hydrogen"],
  ["Acid rain damages limestone buildings. Explain why.", 2, ["Limestone is calcium carbonate", "Acids react with carbonates (making carbon dioxide), so the stone wears away"], "Limestone is calcium carbonate, which reacts with the acid in the rain, so the stone slowly dissolves away."],
  ["Toothpaste is slightly alkaline. Explain why.", 1, ["To neutralise acids made by bacteria in the mouth (which cause tooth decay)"], "Bacteria make acids that rot teeth; the alkaline toothpaste neutralises them."]
]);

/* ---------------------------------------------------------------- 6 Metals, non-metals and reactivity */
Q("metals", [
  ["Give two properties of non-metals.", 2, ["Poor conductors of heat / electricity (insulators)", "Dull", "Brittle when solid", "Low melting / boiling points (many are gases)"], "Non-metals are usually poor conductors and are dull and brittle when solid."],
  ["Graphite is a non-metal. Give one way it is unusual for a non-metal.", 1, ["It conducts electricity"], "Graphite conducts electricity, which most non-metals do not."],
  ["Mercury is a metal. Give one way it is unusual for a metal.", 1, ["It is a liquid at room temperature"], "Mercury is a liquid at room temperature."],
  ["Explain why copper is used for electrical wires.", 2, ["Good conductor of electricity", "Ductile (can be drawn into wires)"], "Copper conducts electricity very well and can be pulled into thin wires (it is ductile)."],
  ["Metal oxides and non-metal oxides behave differently in water. Explain how.", 2, ["Metal oxides form alkaline solutions (are basic)", "Non-metal oxides form acidic solutions"], "Metal oxides that dissolve make alkaline solutions; non-metal oxides make acidic solutions."],
  ["Describe what you would see when calcium is added to cold water.", 2, ["Fizzing / bubbles (of hydrogen)", "Calcium gets smaller / water goes cloudy (calcium hydroxide)"], "It fizzes steadily, gets smaller, and the water goes cloudy."],
  ["Write the word equation for sodium reacting with water.", 2, ["sodium + water →", "sodium hydroxide + hydrogen"], "sodium + water → sodium hydroxide + hydrogen"],
  ["Why is potassium never added to acid in a school lab?", 1, ["It is very reactive, so the reaction would be dangerously violent (explode)"], "Potassium is so reactive that it would explode with acid."],
  ["Put these metals in order of reactivity, most reactive first: copper, potassium, iron, magnesium.", 2, ["Potassium first, copper last", "Potassium, magnesium, iron, copper"], "Potassium, magnesium, iron, copper."],
  ["What is a displacement reaction?", 2, ["A more reactive metal", "Takes the place of a less reactive metal in its compound"], "A more reactive metal pushes a less reactive metal out of its compound."],
  ["Predict whether a reaction happens: (i) magnesium + copper sulfate, (ii) copper + zinc sulfate. Explain.", 3, ["(i) Yes", "(ii) No", "Magnesium is more reactive than copper; copper is less reactive than zinc"], "(i) Yes, because magnesium is more reactive than copper. (ii) No, because copper is less reactive than zinc."],
  ["Write the word equation for magnesium reacting with copper sulfate.", 1, ["magnesium + copper sulfate → magnesium sulfate + copper"], "magnesium + copper sulfate → magnesium sulfate + copper"],
  ["Gold is used in jewellery. Give two reasons, linked to its properties.", 2, ["It is unreactive, so it does not tarnish / corrode", "It is shiny / malleable / rare"], "Gold is very unreactive so it stays shiny, and it is easy to shape."],
  ["Rusting is an oxidation reaction. Write the word equation for rusting.", 2, ["iron + oxygen + water", "→ hydrated iron oxide (rust)"], "iron + oxygen + water → hydrated iron(III) oxide (rust)"],
  ["Explain how attaching blocks of zinc or magnesium to a ship's hull stops it rusting.", 2, ["Zinc / magnesium are more reactive than iron", "So they react (corrode) instead of the iron – sacrificial protection"], "The more reactive metal corrodes instead of the iron, protecting the hull. This is sacrificial protection."]
]);

/* ---------------------------------------------------------------- 7 Energy changes in reactions */
Q("energy", [
  ["What is an exothermic reaction?", 1, ["A reaction that gives out (transfers) energy to the surroundings (temperature rises)"], "A reaction that transfers energy to the surroundings, so the temperature goes up."],
  ["What is an endothermic reaction?", 1, ["A reaction that takes in energy from the surroundings (temperature falls)"], "A reaction that takes in energy from the surroundings, so the temperature goes down."],
  ["Classify as exothermic or endothermic: (i) burning wood, (ii) photosynthesis, (iii) neutralisation, (iv) thermal decomposition.", 2, ["Exothermic: burning and neutralisation", "Endothermic: photosynthesis and thermal decomposition (all four for 2 marks)"], "Burning and neutralisation are exothermic. Photosynthesis and thermal decomposition are endothermic."],
  ["Is respiration exothermic or endothermic? Explain.", 2, ["Exothermic", "It releases energy (from glucose) for the body"], "Exothermic – it releases energy from glucose that the body uses and that keeps us warm."],
  ["Explain how a self-heating can of coffee works.", 2, ["Two chemicals are mixed in a separate part of the can", "An exothermic reaction gives out heat that warms the coffee"], "Pressing a button mixes chemicals in a sealed part of the can. They react exothermically, and the heat warms the drink."],
  ["Is melting ice exothermic or endothermic? Explain.", 2, ["Endothermic", "The ice takes in energy from the surroundings to melt"], "Endothermic – ice takes in energy from its surroundings, which is why ice cools a drink."],
  ["In an energy level diagram for an endothermic reaction, where are the products compared to the reactants?", 1, ["Higher (above the reactants)"], "The products are higher than the reactants, because energy has been taken in."],
  ["What is activation energy?", 1, ["The minimum energy needed to start a reaction"], "The smallest amount of energy particles need to react."],
  ["Explain why a match needs to be struck before it burns, even though burning is exothermic.", 2, ["Energy is needed to start the reaction (activation energy)", "Striking gives this energy (by friction); then the reaction gives out enough to keep going"], "The reaction needs activation energy to start. Striking the match supplies it; after that, the heat given out keeps the burning going."],
  { stem: "A student adds different masses of magnesium powder to 25 cm³ of acid and measures the temperature rise.", table: { head: ["Mass of magnesium in g", "0.1", "0.2", "0.3", "0.4", "0.5"], rows: [["Temperature rise in °C", "5", "10", "15", "18", "18"]] },
    parts: [
      { p: "(a)", q: "Describe the pattern in the results.", marks: 2, points: ["Up to 0.3 g, the temperature rise increases in proportion (5 °C for every 0.1 g)", "Above 0.4 g it stays the same (18 °C)"], model: "The temperature rise goes up by 5 °C for every 0.1 g at first, then levels off at 18 °C." },
      { p: "(b)", q: "Suggest why the temperature rise stops increasing.", marks: 1, points: ["All the acid has been used up (the magnesium is in excess)"], model: "All the acid has reacted, so adding more magnesium makes no difference." },
      { p: "(c)", q: "Name the independent variable and give one control variable.", marks: 2, points: ["Independent: mass of magnesium", "Control: volume / concentration / starting temperature of acid"], model: "The mass of magnesium is changed. The volume and concentration of the acid are kept the same." }
    ] },
  ["Why should you stir the mixture when measuring a temperature change in a reaction?", 1, ["So the temperature is the same throughout / the reactants mix fully"], "To mix the reactants and make sure the whole mixture is at the same temperature."],
  ["Give one way to make a temperature change measurement more accurate.", 1, ["Use an insulated cup with a lid", "Use a digital thermometer / record the highest (or lowest) temperature reached", "Repeat and take a mean"], "Use a polystyrene cup with a lid to cut down heat loss."],
  ["Why do instant cold packs used for sports injuries feel cold?", 2, ["When squeezed, chemicals mix and react endothermically", "Taking in energy from the surroundings (the skin)"], "The chemicals inside react endothermically, taking energy from your skin, so it feels cold."],
  ["During boiling, does the water take in or give out energy? Explain.", 2, ["Takes in energy", "Energy is needed to overcome the forces between particles"], "It takes in energy, which is used to overcome the forces holding the particles together."],
  ["Fuels such as methane are burned to heat homes. Name the products and say whether the reaction is exothermic.", 2, ["Carbon dioxide and water", "Exothermic"], "Carbon dioxide and water are made, and the reaction is exothermic."]
]);

/* ---------------------------------------------------------------- 8 The periodic table */
Q("periodic", [
  ["How are the elements arranged in the modern periodic table?", 1, ["In order of atomic number (number of protons)"], "In order of increasing atomic number."],
  ["What are the rows and columns of the periodic table called?", 2, ["Rows: periods", "Columns: groups"], "Rows are periods and columns are groups."],
  ["Where are the metals and non-metals in the periodic table?", 2, ["Metals on the left (and middle)", "Non-metals on the right"], "Metals are on the left and in the middle; non-metals are on the right."],
  ["Why do elements in the same group react in similar ways?", 1, ["They have the same number of electrons in their outer shell"], "They have the same number of outer-shell electrons."],
  ["Give two physical properties of the Group 1 metals that are unusual for metals.", 2, ["Soft (can be cut with a knife)", "Low density (float on water) / low melting points"], "They are soft enough to cut with a knife, and they have low densities (lithium, sodium and potassium float)."],
  ["Explain why Group 1 metals are stored under oil.", 1, ["To stop them reacting with oxygen and water in the air"], "They react quickly with air and water, so the oil keeps air and water away."],
  ["Describe the trend in reactivity in Group 1 and in Group 7.", 2, ["Group 1: more reactive going down", "Group 7: less reactive going down"], "Group 1 metals get more reactive down the group. Group 7 elements get less reactive down the group."],
  ["Describe the trend in colour and state of the halogens down the group.", 2, ["Colours get darker (pale yellow → yellow-green → red-brown → grey-black)", "Gas → liquid → solid (melting points increase)"], "Down the group the colours get darker and they change from gases (fluorine, chlorine) to a liquid (bromine) to a solid (iodine)."],
  ["Chlorine is added to drinking water. Explain why.", 1, ["To kill bacteria (microbes)"], "Chlorine kills harmful bacteria in the water."],
  ["Write the word equation for sodium reacting with chlorine.", 1, ["sodium + chlorine → sodium chloride"], "sodium + chlorine → sodium chloride"],
  ["Predict whether bromine will displace iodine from potassium iodide. Explain.", 2, ["Yes", "Bromine is more reactive than iodine"], "Yes – bromine is above iodine in Group 7, so it is more reactive and displaces it."],
  ["Give two properties of transition metals that Group 1 metals do not have.", 2, ["Form coloured compounds", "Used as catalysts", "Hard / strong / high density / high melting point"], "Transition metals form coloured compounds and are good catalysts (and they are hard with high melting points)."],
  ["Why are the noble gases sometimes called 'inert'?", 1, ["They are very unreactive / hardly react at all"], "They are so unreactive that they hardly form any compounds."],
  ["Argon is used to fill light bulbs. Explain why.", 1, ["It is unreactive, so the hot filament does not burn / react"], "Argon is unreactive, so the very hot filament does not react with it and burn away."],
  { stem: "Element X is in Group 1, period 3 of the periodic table.",
    parts: [
      { p: "(a)", q: "Identify element X.", marks: 1, points: ["Sodium"], model: "Sodium." },
      { p: "(b)", q: "Give one observation when X is added to water.", marks: 1, points: ["Fizzes / floats / melts into a ball / moves around"], model: "It floats and fizzes, moving around on the water." },
      { p: "(c)", q: "Universal indicator is added to the water afterwards. Give the colour and explain it.", marks: 2, points: ["Purple / blue", "Sodium hydroxide forms, which is an alkali"], model: "Purple, because the sodium hydroxide formed is an alkali." }
    ] }
]);

/* ---------------------------------------------------------------- 9 Materials and extracting metals */
Q("materials", [
  ["What is an ore?", 1, ["A rock that contains enough metal (compound) to make it worth extracting"], "A rock containing enough of a metal compound to make extraction worthwhile."],
  ["What is meant by reduction?", 1, ["Loss of oxygen"], "Reduction is when a substance loses oxygen."],
  ["Write the word equation for extracting iron from iron oxide with carbon.", 2, ["iron oxide + carbon →", "iron + carbon dioxide"], "iron oxide + carbon → iron + carbon dioxide"],
  ["Which metals can be extracted by heating with carbon?", 1, ["Metals less reactive than carbon (e.g. zinc, iron, tin, lead, copper)"], "Metals below carbon in the reactivity series, such as iron, zinc and copper."],
  ["Explain why electrolysis is expensive.", 1, ["It needs a lot of electricity (energy)"], "It uses large amounts of electricity."],
  ["Give the names of two alloys and their main metals.", 2, ["Steel – iron (and carbon)", "Brass – copper and zinc / bronze – copper and tin / solder – tin and lead"], "Steel is mostly iron with carbon. Brass is copper and zinc."],
  ["Stainless steel is used for cutlery. Give two reasons.", 2, ["Does not rust", "Hard / strong / easy to clean"], "It does not rust, and it is hard and easy to clean."],
  ["Give three properties of ceramics.", 3, ["Hard", "Brittle", "High melting point / heat resistant", "Electrical / thermal insulators"], "Ceramics are hard, brittle and have high melting points (and are insulators)."],
  ["Explain why ceramic tiles are used to protect parts of a space shuttle.", 1, ["They are heat resistant / have high melting points / good insulators"], "They can withstand very high temperatures and insulate the shuttle."],
  ["What is a polymer?", 2, ["A very long molecule", "Made from many small molecules (monomers) joined together"], "A very long chain molecule made by joining lots of small monomer molecules."],
  ["What is a composite material? Give one example.", 2, ["Two or more materials combined to give better properties", "Fibreglass / carbon fibre / concrete / reinforced concrete / plywood"], "A material made by combining two or more materials, e.g. reinforced concrete (concrete with steel rods)."],
  ["Reinforced concrete is used for bridges. Explain why it is better than plain concrete.", 2, ["Concrete is strong when squashed but weak when stretched", "The steel rods make it strong when stretched (bent)"], "Concrete resists squashing but cracks when stretched. Steel rods inside take the stretching force."],
  ["Give two advantages and one disadvantage of recycling metals.", 3, ["Saves energy / money", "Saves ore / less mining / less landfill", "Disadvantage: collecting and sorting costs money and uses fuel"], "Recycling saves energy and ore and reduces landfill, but collecting and sorting the metal costs money and uses transport fuel."],
  { stem: "A student heats copper oxide with carbon powder in a test tube.",
    parts: [
      { p: "(a)", q: "Describe what the student would see.", marks: 2, points: ["Black powder", "Turns to brown / pink-brown solid (copper)"], model: "The black powder turns brown (copper forms)." },
      { p: "(b)", q: "Name the substance that is reduced and the one that is oxidised.", marks: 2, points: ["Reduced: copper oxide", "Oxidised: carbon"], model: "Copper oxide is reduced (loses oxygen); carbon is oxidised (gains oxygen)." }
    ] },
  ["Explain why sodium is extracted by electrolysis rather than by heating with carbon.", 1, ["Sodium is more reactive than carbon"], "Sodium is more reactive than carbon, so carbon cannot remove the oxygen."]
]);

/* ---------------------------------------------------------------- 10 The Earth and the atmosphere */
Q("earth", [
  ["Name the four layers of the Earth, from the outside in.", 2, ["Crust, mantle", "Outer core, inner core (all four in order for 2 marks)"], "Crust, mantle, outer core, inner core."],
  ["Give the percentage of oxygen in the air.", 1, ["21% (allow about 20%)"], "About 21%."],
  ["Describe how the Earth's early atmosphere was different from today's.", 2, ["Mostly carbon dioxide (from volcanoes)", "Little or no oxygen"], "The early atmosphere was mainly carbon dioxide and water vapour from volcanoes, with almost no oxygen."],
  ["Explain how oxygen got into the atmosphere.", 2, ["Plants / algae evolved", "Photosynthesis released oxygen"], "Algae and plants evolved and released oxygen by photosynthesis."],
  ["Give one example of each type of rock: igneous, sedimentary, metamorphic.", 3, ["Igneous: granite / basalt", "Sedimentary: limestone / sandstone / chalk", "Metamorphic: marble / slate"], "Igneous: granite. Sedimentary: limestone. Metamorphic: marble."],
  ["Fossils are found in sedimentary rocks but not igneous rocks. Explain why.", 2, ["Sedimentary rocks form at low temperatures from layers that bury remains", "Igneous rocks form from molten magma, which would destroy remains"], "Sedimentary rocks build up slowly from layers that can bury dead organisms. Igneous rocks form from very hot molten rock, which would destroy any remains."],
  ["Marble forms from limestone. Explain how.", 2, ["Limestone is heated and squashed (high temperature and pressure)", "Deep underground, without melting"], "Limestone is changed by high heat and pressure deep underground, without melting, into marble."],
  ["What is the difference between weathering and erosion?", 2, ["Weathering is the breaking down of rock (in place)", "Erosion is the moving / carrying away of the pieces"], "Weathering breaks rocks into pieces; erosion carries the pieces away."],
  ["Explain how freeze–thaw weathering breaks up rocks.", 3, ["Water gets into cracks in the rock", "Water expands when it freezes, widening the crack", "Repeated freezing and thawing breaks the rock apart"], "Water seeps into cracks. When it freezes it expands and forces the crack wider. After many cycles the rock breaks."],
  ["Name the main greenhouse gases.", 2, ["Carbon dioxide", "Methane / water vapour"], "Carbon dioxide, methane and water vapour."],
  ["Explain how the greenhouse effect keeps the Earth warm.", 3, ["Sunlight passes through the atmosphere and warms the Earth", "The Earth gives off heat (infrared)", "Greenhouse gases absorb some of this heat and stop it escaping"], "Energy from the Sun warms the Earth. The Earth radiates heat back out, but greenhouse gases absorb some of it, trapping heat in the atmosphere."],
  ["Suggest two ways to reduce the amount of carbon dioxide we put into the air.", 2, ["Use renewable energy (wind, solar) instead of fossil fuels", "Plant trees / stop deforestation", "Use public transport / electric cars / insulate homes"], "Generate electricity from wind and solar instead of fossil fuels, and plant more trees."],
  ["Give two Earth resources that will run out (finite resources).", 2, ["Fossil fuels (coal, oil, gas)", "Metal ores / minerals"], "Fossil fuels and metal ores."],
  { stem: "In the carbon cycle, carbon moves between the air, living things and the ground.",
    parts: [
      { p: "(a)", q: "Name the process by which plants take carbon dioxide from the air.", marks: 1, points: ["Photosynthesis"], model: "Photosynthesis." },
      { p: "(b)", q: "Name two processes that put carbon dioxide back into the air.", marks: 2, points: ["Respiration", "Combustion (burning) / decomposition (decay)"], model: "Respiration and combustion (and decomposition)." },
      { p: "(c)", q: "Explain how carbon from ancient plants ended up as coal.", marks: 2, points: ["Dead plants were buried before they could decay", "Over millions of years heat and pressure turned them into coal"], model: "Plants died and were buried in swamps before they decayed. Over millions of years, heat and pressure turned them into coal." }
    ] },
  ["Explain why recycling helps conserve the Earth's resources.", 2, ["Less raw material (ore, oil) needs to be taken from the Earth", "Saves energy, so fewer fossil fuels are burned"], "Recycling means fewer raw materials are dug up and less energy is used, so finite resources last longer."]
]);

})(window.SUBJECT.parts[0].sections);
