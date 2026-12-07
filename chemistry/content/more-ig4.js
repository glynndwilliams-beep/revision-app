/* More exam questions for IGCSE Topic 4(c)–4(h) (organic chemistry), so each topic has a bank of 20.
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

/* ---------------------------------------------------------------- 4(c) Alkanes */
Q("ig-alkanes", [
  ["Give the molecular formulae of ethane and butane.", 2, ["C₂H₆", "C₄H₁₀"], "Ethane C₂H₆; butane C₄H₁₀."],
  ["Describe the displayed formula of propane.", 2, ["Three carbon atoms in a chain joined by single bonds", "Eight hydrogen atoms, each carbon with four bonds in total"], "Three carbons in a row joined by single bonds, with 3 H on each end carbon and 2 H on the middle one."],
  ["Write the balanced equation for the complete combustion of ethane.", 2, ["Products CO₂ and H₂O", "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O"], "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O"],
  ["Write the balanced equation for the complete combustion of butane.", 2, ["Products CO₂ and H₂O", "2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O"], "2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O"],
  ["Explain why alkanes are generally unreactive, apart from burning.", 1, ["They contain only strong single C–C and C–H bonds (saturated) / no functional group"], "They have only single C–C and C–H bonds and no reactive functional group."],
  ["Write the equation for ethane reacting with chlorine in UV light to form chloroethane.", 2, ["C₂H₅Cl as product", "C₂H₆ + Cl₂ → C₂H₅Cl + HCl"], "C₂H₆ + Cl₂ → C₂H₅Cl + HCl"],
  ["Explain why the reaction of methane with bromine is described as substitution.", 1, ["A hydrogen atom is replaced by a bromine atom"], "One atom (H) in the molecule is replaced by another (Br)."],
  ["Bromine water is added to an alkane in the dark. State what you see and explain.", 2, ["Stays orange (no change)", "Alkanes are saturated / need UV light for substitution"], "It stays orange because alkanes are saturated and do not react with bromine without UV light."],
  ["Name the two possible products when propane reacts with one molecule of bromine in UV light.", 2, ["1-bromopropane", "2-bromopropane"], "1-bromopropane and 2-bromopropane (and hydrogen bromide)."],
  ["What is meant by a saturated hydrocarbon?", 1, ["A hydrocarbon with only single bonds between carbon atoms"], "A hydrocarbon with only single carbon–carbon bonds."],
  ["Explain why methane is a good fuel.", 2, ["It releases a lot of heat energy when burned", "Burns cleanly / produces only CO₂ and water when complete / easy to transport by pipe"], "It gives out a lot of energy and burns cleanly to carbon dioxide and water."],
  ["Write the general formula of the alkanes and use it to find the formula of the alkane with 8 carbon atoms.", 2, ["CₙH₂ₙ₊₂", "C₈H₁₈"], "CₙH₂ₙ₊₂, so C₈H₁₈."],
  { stem: "An alkane has a relative formula mass of 72. (C = 12, H = 1)",
    parts: [
      { p: "(a)", q: "Find its molecular formula.", marks: 2, points: ["Uses 14n + 2 = 72", "n = 5, C₅H₁₂"], model: "14n + 2 = 72, so n = 5: C₅H₁₂." },
      { p: "(b)", q: "Name the straight-chain isomer.", marks: 1, points: ["Pentane"], model: "Pentane." }
    ] },
  ["Explain why carbon monoxide forms when an alkane burns in a limited supply of air.", 1, ["Not enough oxygen to oxidise all the carbon to carbon dioxide"], "There is not enough oxygen to convert all the carbon into carbon dioxide."],
  ["Give the name of the compound CH₂Cl₂.", 1, ["Dichloromethane"], "Dichloromethane."],
  ["Explain why alkanes do not dissolve in water.", 1, ["They are non-polar molecules / cannot form bonds with water molecules"], "Alkanes are non-polar, so they do not mix with water."]
]);

/* ---------------------------------------------------------------- 4(d) Alkenes */
Q("ig-alkenes", [
  ["Name the first three alkenes and give their molecular formulae.", 3, ["Ethene C₂H₄", "Propene C₃H₆", "Butene C₄H₈"], "Ethene C₂H₄, propene C₃H₆, butene C₄H₈."],
  ["Describe the displayed formula of ethene.", 2, ["Two carbon atoms joined by a double bond", "Each carbon bonded to two hydrogen atoms"], "Two carbons joined by a C=C double bond, each with two hydrogens."],
  ["Explain why alkenes are more reactive than alkanes.", 1, ["They have a C=C double bond (unsaturated), which can open up for addition reactions"], "The C=C double bond can open, allowing other atoms to add on."],
  ["Write the equation for propene reacting with bromine and name the product.", 2, ["C₃H₆ + Br₂ → C₃H₆Br₂", "1,2-dibromopropane"], "C₃H₆ + Br₂ → CH₂BrCHBrCH₃, 1,2-dibromopropane."],
  ["Explain why the reaction of ethene with bromine is an addition reaction.", 1, ["Two molecules join to make one product (bromine adds across the double bond)"], "The bromine adds across the double bond, forming a single product."],
  ["Explain why alkenes can be made into polymers but alkanes cannot.", 1, ["Alkenes have a C=C double bond that can open to join to other molecules"], "The C=C bond in alkenes can open and link to other monomers; alkanes have no double bond."],
  ["Explain why ethene is important in industry.", 2, ["Used to make poly(ethene) (polymers)", "Used to make ethanol (by hydration)"], "It is used to make poly(ethene) and ethanol."],
  ["Write the equation for the hydration of ethene.", 1, ["C₂H₄ + H₂O → C₂H₅OH"], "C₂H₄ + H₂O → C₂H₅OH"],
  ["Name the two structural isomers of butene that are straight chains.", 2, ["But-1-ene", "But-2-ene"], "But-1-ene and but-2-ene."],
  ["Give the displayed formula of but-2-ene (describe it).", 2, ["Four carbon chain", "Double bond between carbons 2 and 3 (CH₃CH=CHCH₃)"], "CH₃–CH=CH–CH₃: four carbons with the double bond in the middle."],
  ["Explain why cracking produces alkenes.", 1, ["There are not enough hydrogen atoms to make all the products saturated alkanes"], "Breaking a long alkane leaves too few hydrogen atoms for all the products to be alkanes, so some are alkenes."],
  ["A hydrocarbon has the formula C₅H₁₀. Is it an alkane or an alkene? Explain.", 2, ["Alkene", "It fits CₙH₂ₙ"], "An alkene, because it fits the general formula CₙH₂ₙ."],
  { stem: "A student shakes three liquids, A, B and C, with bromine water. A: orange colour stays. B: orange to colourless. C: orange to colourless.",
    parts: [
      { p: "(a)", q: "Which liquids contain C=C bonds?", marks: 1, points: ["B and C"], model: "B and C – they decolourise bromine water." },
      { p: "(b)", q: "Liquid A has the formula C₆H₁₄. Name it.", marks: 1, points: ["Hexane"], model: "Hexane." }
    ] },
  ["Explain why ethene burns with a smokier flame than ethane.", 1, ["Higher proportion of carbon, so more incomplete combustion (soot)"], "Ethene has a higher percentage of carbon, so it burns less completely, giving soot."],
  ["Write the balanced equation for the complete combustion of ethene.", 2, ["Products CO₂ and H₂O", "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O"], "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O"],
  ["Give the empirical formula of all alkenes and explain why.", 2, ["CH₂", "The ratio of C to H is always 1 : 2 (CₙH₂ₙ)"], "CH₂, because every alkene has twice as many H as C."]
]);

/* ---------------------------------------------------------------- 4(e) Alcohols */
Q("ig-alcohols", [
  ["Give the functional group and general formula of the alcohols.", 2, ["–OH", "CₙH₂ₙ₊₁OH"], "–OH; CₙH₂ₙ₊₁OH."],
  ["Name the first four alcohols and give their formulae.", 3, ["Methanol CH₃OH and ethanol C₂H₅OH", "Propanol C₃H₇OH", "Butanol C₄H₉OH"], "Methanol CH₃OH, ethanol C₂H₅OH, propanol C₃H₇OH, butanol C₄H₉OH."],
  ["Write the balanced equation for the complete combustion of ethanol.", 2, ["Products CO₂ and H₂O", "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"],
  ["Explain why ethanol from fermentation is described as a renewable fuel.", 2, ["It is made from sugar / crops", "Which can be grown again quickly"], "It comes from sugar in plants that can be regrown."],
  ["Explain why the ethanol made by fermentation stops at about 15%.", 1, ["Higher concentrations of ethanol kill / denature the yeast"], "At around 15% ethanol the yeast dies, so fermentation stops."],
  ["How is a more concentrated ethanol solution obtained from the fermentation mixture?", 1, ["Fractional distillation"], "By fractional distillation."],
  ["Explain why air is kept out during fermentation.", 2, ["Fermentation is anaerobic / with oxygen yeast respires aerobically making CO₂ and water", "Oxygen would allow bacteria to oxidise ethanol to ethanoic acid"], "With air, yeast would respire aerobically and bacteria would oxidise the ethanol to ethanoic acid (vinegar)."],
  ["Explain why fermentation is slow, and why hydration is described as a continuous process.", 2, ["Fermentation is a batch process done at low temperature / yeast works slowly", "Hydration: ethene and steam are continuously fed in and unreacted gases recycled"], "Fermentation uses yeast at around 35 °C in batches, so it is slow. In hydration, ethene and steam are fed in continuously and unreacted gases recycled."],
  ["Give one disadvantage of making ethanol by hydration of ethene.", 1, ["Ethene comes from crude oil, a non-renewable resource / high energy cost"], "It uses ethene from crude oil, which is non-renewable."],
  ["Describe the oxidation of ethanol by acidified potassium dichromate(VI).", 3, ["Warm ethanol with acidified potassium dichromate(VI)", "Colour changes from orange to green", "Ethanol is oxidised to ethanoic acid"], "Warm ethanol with acidified potassium dichromate(VI): it turns from orange to green as ethanol is oxidised to ethanoic acid."],
  ["Write the word equation for the dehydration of ethanol.", 1, ["ethanol → ethene + water"], "ethanol → ethene + water"],
  ["Describe how to dehydrate ethanol in the lab.", 3, ["Heat aluminium oxide strongly in a tube", "Ethanol (on mineral wool) is warmed so its vapour passes over the hot aluminium oxide", "Collect ethene gas over water"], "Soak mineral wool in ethanol at one end of a tube with aluminium oxide in the middle. Heat the aluminium oxide strongly and warm the ethanol so its vapour passes over it. Collect the ethene over water."],
  { stem: "A student compares how much energy different alcohols release when burned, by heating 100 g of water.",
    parts: [
      { p: "(a)", q: "Give two variables the student must keep the same.", marks: 2, points: ["Mass / volume of water", "Distance between flame and can / same can / same temperature rise / burning time"], model: "The mass of water and the distance between the flame and the can." },
      { p: "(b)", q: "Explain how the student can find the mass of alcohol burned.", marks: 2, points: ["Weigh the spirit burner (with cap) before and after", "Mass burned = start mass − end mass"], model: "Weigh the burner before and after; the difference is the mass of alcohol burned." }
    ] },
  ["Give two uses of ethanol.", 2, ["Fuel", "Solvent / alcoholic drinks / disinfectant"], "As a fuel and as a solvent (and in alcoholic drinks)."],
  ["Write the equation for the dehydration of ethanol.", 1, ["C₂H₅OH → C₂H₄ + H₂O"], "C₂H₅OH → C₂H₄ + H₂O"],
  ["Name the alcohol with three carbons and the –OH on the end carbon, and give its structural formula.", 2, ["Propan-1-ol", "CH₃CH₂CH₂OH"], "Propan-1-ol, CH₃CH₂CH₂OH."]
]);

/* ---------------------------------------------------------------- 4(f) Carboxylic acids */
Q("ig-carboxylic", [
  ["Give the general formula of the carboxylic acids.", 1, ["CₙH₂ₙ₊₁COOH (allow CₙH₂ₙO₂)"], "CₙH₂ₙ₊₁COOH"],
  ["Name the first three carboxylic acids.", 3, ["Methanoic acid", "Ethanoic acid", "Propanoic acid"], "Methanoic, ethanoic and propanoic acid."],
  ["Give the formula of methanoic acid.", 1, ["HCOOH"], "HCOOH"],
  ["Describe the displayed formula of ethanoic acid.", 2, ["CH₃ group joined to the carbon of the COOH group", "C=O double bond and C–O–H on the same carbon"], "A CH₃ group bonded to a carbon that has a double-bonded oxygen and an O–H group."],
  ["Write the balanced equation for ethanoic acid reacting with sodium hydroxide.", 2, ["Products CH₃COONa + H₂O", "CH₃COOH + NaOH → CH₃COONa + H₂O"], "CH₃COOH + NaOH → CH₃COONa + H₂O"],
  ["Name the salt formed when ethanoic acid reacts with calcium carbonate.", 1, ["Calcium ethanoate"], "Calcium ethanoate."],
  ["Write the balanced equation for ethanoic acid reacting with sodium carbonate.", 2, ["Products sodium ethanoate, water, CO₂", "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂"], "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂"],
  ["Describe a test to show that a solution contains a carboxylic acid.", 2, ["Add sodium carbonate (or a metal carbonate / magnesium)", "Fizzes; gas turns limewater milky (or hydrogen pops)"], "Add sodium carbonate solution: it fizzes, giving carbon dioxide which turns limewater milky."],
  ["Explain how vinegar is made from wine.", 2, ["Ethanol in wine is oxidised", "By microbes (bacteria) in the air to ethanoic acid"], "Microbes oxidise the ethanol in wine to ethanoic acid, which is vinegar."],
  ["Give one use of vinegar.", 1, ["Flavouring / preserving food (pickling) / cleaning"], "Pickling and flavouring food."],
  ["Ethanoic acid has a higher pH than hydrochloric acid of the same concentration. Suggest why.", 1, ["Ethanoic acid only partly ionises / releases fewer H⁺ ions (weak acid)"], "Ethanoic acid only partly releases its H⁺ ions, so there are fewer H⁺ ions in solution."],
  ["Write the word equation for propanoic acid reacting with magnesium.", 1, ["propanoic acid + magnesium → magnesium propanoate + hydrogen"], "propanoic acid + magnesium → magnesium propanoate + hydrogen"],
  { stem: "Ethanol can be converted into ethanoic acid.",
    parts: [
      { p: "(a)", q: "Name the reagent used in the lab.", marks: 1, points: ["Acidified potassium dichromate(VI)"], model: "Acidified potassium dichromate(VI)." },
      { p: "(b)", q: "Name the type of reaction.", marks: 1, points: ["Oxidation"], model: "Oxidation." },
      { p: "(c)", q: "Give the colour change seen.", marks: 1, points: ["Orange to green"], model: "Orange to green." }
    ] },
  ["Give the molecular formula of butanoic acid.", 1, ["C₃H₇COOH (allow C₄H₈O₂)"], "C₃H₇COOH"],
  ["Explain why carboxylic acids are described as a homologous series.", 2, ["Same functional group (COOH) / same general formula", "Similar reactions / gradual change in physical properties"], "They share the –COOH group and general formula, react similarly, and their physical properties change gradually."],
  ["Name the products when ethanoic acid reacts with copper(II) oxide.", 2, ["Copper(II) ethanoate", "Water"], "Copper(II) ethanoate and water."],
  ["Suggest why ethanoic acid reacts more slowly with magnesium than hydrochloric acid of the same concentration.", 1, ["It is a weak acid with a lower concentration of H⁺ ions"], "It is a weak acid, so there are fewer H⁺ ions to react."]
]);

/* ---------------------------------------------------------------- 4(g) Esters */
Q("ig-esters", [
  ["Give the functional group of an ester.", 1, ["–COO– (ester link)"], "The –COO– group."],
  ["Write the word equation for the formation of ethyl ethanoate.", 2, ["ethanol + ethanoic acid →", "ethyl ethanoate + water"], "ethanol + ethanoic acid ⇌ ethyl ethanoate + water"],
  ["Write the balanced equation for the formation of ethyl ethanoate, using structural formulae.", 2, ["CH₃COOH + C₂H₅OH", "→ CH₃COOC₂H₅ + H₂O"], "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O"],
  ["Name the ester formed from propanol and ethanoic acid.", 1, ["Propyl ethanoate"], "Propyl ethanoate."],
  ["Name the ester formed from ethanol and methanoic acid.", 1, ["Ethyl methanoate"], "Ethyl methanoate."],
  ["Name the alcohol and acid used to make methyl ethanoate.", 2, ["Methanol", "Ethanoic acid"], "Methanol and ethanoic acid."],
  ["Explain how to identify the alcohol and acid from an ester's name.", 2, ["The first part (e.g. ethyl) comes from the alcohol", "The second part (e.g. ethanoate) comes from the carboxylic acid"], "The '-yl' part is from the alcohol and the '-oate' part is from the acid."],
  ["Describe the displayed formula of methyl ethanoate (CH₃COOCH₃).", 2, ["CH₃ attached to C=O carbon", "That carbon also bonded to O, which is bonded to CH₃"], "CH₃–C(=O)–O–CH₃: a carbon with a double-bonded O and a single-bonded O, joined to two CH₃ groups."],
  ["Give two physical properties of esters.", 2, ["Pleasant / fruity smell", "Volatile / low boiling points / insoluble in water"], "They smell fruity and are volatile."],
  ["Explain why esters are used in perfumes.", 2, ["Pleasant smell", "Volatile – evaporate easily so they can be smelled"], "They have pleasant smells and evaporate easily, so the scent reaches your nose."],
  ["What is the role of concentrated sulfuric acid in making an ester?", 1, ["Catalyst"], "It is a catalyst."],
  ["Explain why the mixture is poured into sodium carbonate solution after making an ester.", 2, ["To neutralise the leftover acids (carboxylic acid and sulfuric acid)", "So the smell of the ester can be detected"], "Sodium carbonate neutralises the acids, so the ester's smell is not hidden by vinegar smell."],
  ["Give a safety precaution when making an ester, with a reason.", 2, ["Wear goggles / gloves", "Concentrated sulfuric acid is corrosive (or: use a water bath, not a flame, because alcohols are flammable)"], "Heat in a water bath, not over a flame, because alcohols are flammable; wear goggles because concentrated sulfuric acid is corrosive."],
  { stem: "Butyl ethanoate smells of pears.",
    parts: [
      { p: "(a)", q: "Name the alcohol and carboxylic acid used to make it.", marks: 2, points: ["Butanol (butan-1-ol)", "Ethanoic acid"], model: "Butan-1-ol and ethanoic acid." },
      { p: "(b)", q: "Name the other product of the reaction.", marks: 1, points: ["Water"], model: "Water." }
    ] },
  ["Name the type of reaction when an alcohol reacts with a carboxylic acid.", 1, ["Esterification (allow condensation)"], "Esterification."],
  ["Explain why ethyl ethanoate and butanoic acid are isomers.", 2, ["Same molecular formula (C₄H₈O₂)", "Different structures / functional groups"], "Both are C₄H₈O₂, but one is an ester and the other a carboxylic acid."],
  ["Give a use of esters other than perfumes.", 1, ["Food flavourings / solvents (e.g. nail varnish remover, glues)"], "Food flavourings, or solvents in glues and nail varnish."]
]);

/* ---------------------------------------------------------------- 4(h) Synthetic polymers */
Q("ig-polymers", [
  ["What is a monomer and what is a polymer?", 2, ["Monomer: a small molecule that can join to others", "Polymer: a very large molecule made of many monomers joined together"], "Monomers are small molecules; a polymer is a huge molecule made by joining many monomers."],
  ["Describe what happens in addition polymerisation.", 2, ["The C=C double bonds in monomers open up / break", "Monomers join to form a long chain (only one product)"], "The double bonds open and many monomer molecules join into a long chain, with no other product."],
  ["Describe the repeat unit of poly(propene).", 2, ["Two carbons joined by a single bond, one carrying a CH₃ group", "Brackets with extending bonds and n"], "–[CH₂–CH(CH₃)]ₙ–: two carbons, one with a methyl group, inside brackets with n."],
  ["Describe the repeat unit of poly(chloroethene).", 2, ["Two carbons joined by a single bond, one carrying a Cl atom", "Brackets with extending bonds and n"], "–[CH₂–CHCl]ₙ–"],
  ["Give the monomer that makes poly(tetrafluoroethene) (PTFE) and one use of PTFE.", 2, ["Tetrafluoroethene (CF₂=CF₂)", "Non-stick coating for pans"], "Tetrafluoroethene; used for non-stick pans."],
  ["Give one use each for poly(ethene) and poly(propene).", 2, ["Poly(ethene): plastic bags / bottles / cling film", "Poly(propene): crates / ropes / carpets"], "Poly(ethene) for plastic bags; poly(propene) for crates and ropes."],
  ["Give a use of poly(chloroethene) (PVC) and a property that makes it suitable.", 2, ["Window frames / pipes / electrical insulation", "Strong / rigid / does not rot / electrical insulator"], "PVC is used for window frames and pipes because it is tough and does not rot."],
  ["Explain how you can work out the monomer from the repeat unit of an addition polymer.", 2, ["Take the two carbons in the repeat unit", "Put a C=C double bond between them and remove the extension bonds"], "Remove the brackets and the side bonds, and put a double bond between the two carbons."],
  ["Name the polymer formed from styrene (phenylethene).", 1, ["Poly(styrene) / polystyrene"], "Poly(styrene)."],
  ["Explain why polyesters are called condensation polymers.", 2, ["Monomers join with the loss of a small molecule", "Water is formed each time an ester link forms"], "Each time two monomers join, a small molecule (water) is given off."],
  ["Give the type of link formed between monomers in a polyester.", 1, ["Ester link (–COO–)"], "An ester link."],
  ["Name an example of a polyester and a use.", 2, ["PET / Terylene", "Bottles / clothing fibres"], "PET, used for drinks bottles and clothing fibres."],
  ["Explain why biopolyesters are being developed.", 2, ["They are biodegradable", "So they reduce plastic waste in landfill / the environment"], "Biopolyesters can be broken down by microorganisms, so they reduce long-lasting plastic waste."],
  { stem: "A student is given a section of polymer chain: –CH₂–CH(CN)–CH₂–CH(CN)–",
    parts: [
      { p: "(a)", q: "Describe the repeat unit.", marks: 1, points: ["–[CH₂–CH(CN)]– with n"], model: "–[CH₂–CH(CN)]ₙ–" },
      { p: "(b)", q: "Give the structure of the monomer.", marks: 1, points: ["CH₂=CH(CN)"], model: "CH₂=CHCN" }
    ] },
  ["Give one advantage and one disadvantage of recycling polymers.", 2, ["Advantage: less landfill / saves crude oil", "Disadvantage: polymers must be sorted (different types) / costly / lower quality product"], "It saves crude oil and landfill space, but different polymers must be sorted first, which is costly."],
  ["Explain why condensation polymerisation needs monomers with two functional groups.", 1, ["So each monomer can react at both ends and the chain can keep growing"], "Each monomer must react at both ends so the chain can keep growing."],
]);

})(window.SUBJECT.parts[1].sections);
