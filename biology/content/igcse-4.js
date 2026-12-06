/* Biology – Edexcel International GCSE (4BI1). Section 4: Ecology and the environment; Section 5: Use of biological resources. */
(function (secs) {
const G4 = "4 Ecology and the environment", G5 = "5 Use of biological resources";

/* ---------------------------------------------------------------- 20 */
secs.push({
  id: "ig-ecology", code: "4(a–b)", group: G4, icon: "🦊", title: "Organisms, ecosystems and feeding",
  notes: [
    { h: "Key terms",
      list: ["**Population** – all the organisms of one species in an area.", "**Community** – all the populations of different species in an area.",
             "**Habitat** – the place where an organism lives.", "**Ecosystem** – a community and its physical (non-living) environment, interacting together."] },
    { h: "Quadrats: estimating population size", badge: "Practical",
      list: ["Place **quadrats** (e.g. 0.25 m² squares) at **random** positions in each area – use random number coordinates so there's no bias.",
             "Count the organisms (e.g. daisies) in each quadrat and work out the **mean** per quadrat.",
             "Estimated population = mean per quadrat × (total area ÷ area of one quadrat).", "Compare two areas (e.g. a trampled path and a field) using the same method."],
      tip: "Example: mean 6 daisies per 0.25 m² quadrat, field 200 m². Population ≈ 6 × (200 ÷ 0.25) = 4,800 daisies." },
    { h: "Biodiversity and distribution", badge: "Paper 2",
      list: ["**Biodiversity** is the variety of different species (and the variety within species) in an area.",
             "To measure **distribution**, lay a **transect** (tape measure) across a habitat – e.g. from a hedge into a field – and place quadrats at regular intervals along it. Record the species present and abiotic factors such as light.",
             "Count the number of different species to compare biodiversity."] },
    { h: "Abiotic and biotic factors",
      table: { head: ["Abiotic (non-living)", "Biotic (living)"], rows: [["Light intensity", "Food availability"], ["Temperature", "Predators"], ["Water availability", "Competition (for food, space, mates)"], ["Soil pH and minerals", "Disease (pathogens)"]] } },
    { h: "Food chains, webs and trophic levels",
      diagram: "foodweb",
      list: ["**Producers** (plants) → **primary consumers** (herbivores) → **secondary consumers** → **tertiary consumers**.", "**Decomposers** (bacteria and fungi) break down dead material and waste.",
             "Each feeding level is a **trophic level**. Arrows show the direction energy and substances are transferred."] },
    { h: "Pyramids and energy transfer",
      diagram: "pyramid",
      list: ["**Pyramid of numbers** – number of organisms at each level (can be an odd shape, e.g. one tree supports many caterpillars).", "**Pyramid of biomass** – dry mass of organisms at each level (almost always a pyramid shape).",
             "**Pyramid of energy** – energy transferred at each level (always a pyramid shape).",
             "Only about **10%** of energy is transferred to the next level. The rest is lost: **not all of the organism is eaten** (bones, roots), some is **not digested** (lost in faeces), and much is used in **respiration** and lost as **heat** and movement."] }
  ],
  cards: [
    { q: "What is a population?", a: "All the organisms of one species in an area." },
    { q: "What is a community?", a: "All the populations of different species in an area." },
    { q: "What is an ecosystem?", a: "A community and its physical environment, interacting together." },
    { q: "How do you estimate population size with quadrats?", a: "Mean number per quadrat × (total area ÷ quadrat area)." },
    { q: "Why are quadrats placed randomly?", a: "To avoid bias, so the sample is representative." },
    { q: "What is biodiversity?", a: "The variety of species (and within species) in an area." },
    { q: "Give two abiotic factors.", a: "Light, temperature, water, soil pH, minerals." },
    { q: "Give two biotic factors.", a: "Food, predators, competition, disease." },
    { q: "Roughly what percentage of energy passes from one trophic level to the next?", a: "About 10%." },
    { q: "Why is energy lost between trophic levels?", a: "Not all is eaten or digested; much is used in respiration and lost as heat and movement." }
  ],
  quiz: [
    { q: "Mean = 4 per 0.25 m² quadrat. Field = 100 m². What is the estimated population?", options: ["1,600", "400", "25", "100"], answer: 0, explain: "4 × (100 ÷ 0.25) = 4 × 400 = 1,600." },
    { q: "Which is an abiotic factor?", options: ["Soil pH", "Predators", "Disease", "Competition"], answer: 0, explain: "Abiotic = non-living." },
    { type: "match", q: "Match each term to its meaning.", pairs: [["Habitat", "where an organism lives"], ["Population", "one species in an area"], ["Community", "all species in an area"], ["Ecosystem", "community plus environment"]], explain: "Know all four." },
    { type: "tf", q: "A pyramid of numbers is always a pyramid shape.", answer: false, explain: "One large tree can support many caterpillars, giving an odd shape." },
    { q: "What do decomposers do?", options: ["Break down dead material and waste", "Make glucose by photosynthesis", "Eat only herbivores"], answer: 0, explain: "They recycle nutrients." },
    { q: "Which method is best for studying how plants change from a hedge into a field?", options: ["A transect with quadrats", "Random quadrats only", "Counting every plant"], answer: 0, explain: "A transect shows change across a habitat." },
    { q: "Why are food chains rarely longer than five links?", options: ["Too little energy reaches the higher levels", "Animals don't eat each other", "Plants run out"], answer: 0, explain: "About 90% is lost at each step." },
    { q: "Which pyramid is always a true pyramid shape?", options: ["Pyramid of energy", "Pyramid of numbers"], answer: 0, explain: "Pyramids of biomass almost always are too." }
  ],
  exam: [
    { q: "Describe how you would use quadrats to compare the population of dandelions in two fields.", marks: 4,
      points: ["Place quadrats at random (random coordinates) in each field", "Use the same number and size of quadrats in each", "Count dandelions in each quadrat and calculate the mean", "Estimate population = mean × (field area ÷ quadrat area) and compare"],
      model: "Use random number coordinates to place, say, 20 quadrats of the same size in each field. Count the dandelions in each quadrat and calculate the mean per quadrat. Multiply by the field area divided by the quadrat area to estimate each population, then compare." },
    { q: "Explain why only about 10% of the energy in one trophic level is passed to the next.", marks: 3,
      points: ["Not all of the organism is eaten (e.g. bones, roots)", "Not all is digested – some lost in faeces", "Much energy is used in respiration and lost as heat / movement"],
      model: "Not all parts of an organism are eaten, and not everything eaten is digested – some is lost in faeces. Most of the energy that is absorbed is used for respiration and is lost as heat and movement, so only about 10% is stored in new tissue for the next level." }
  ],
  words: [
    { w: "quadrat", syl: "quad-rat", say: "kwod, rut", def: "A square frame used to sample organisms." },
    { w: "transect", syl: "tran-sect", say: "tran, sekt", def: "A line across a habitat for sampling." },
    { w: "biodiversity", syl: "bi-o-di-ver-si-ty", say: "bye, oh, dye, ver, sih, tee", def: "The variety of living things." },
    { w: "abiotic", syl: "a-bi-ot-ic", say: "ay, bye, ot, ick", def: "Non-living, e.g. temperature." },
    { w: "trophic", syl: "troph-ic", say: "troff, ick", def: "As in trophic level – a feeding level." }
  ]
});

/* ---------------------------------------------------------------- 21 */
secs.push({
  id: "ig-cycles", code: "4(c)", group: G4, icon: "♻️", title: "Cycles within ecosystems",
  notes: [
    { h: "The carbon cycle",
      diagram: "carboncycle",
      list: ["**Photosynthesis** removes CO₂ from the air and turns it into carbon compounds in plants.", "**Feeding** passes carbon compounds along food chains.",
             "**Respiration** (by plants, animals and decomposers) returns CO₂ to the air.", "**Decomposition**: decomposers break down dead organisms and waste, releasing CO₂ as they respire.",
             "**Combustion** of fossil fuels (formed from dead organisms over millions of years) and wood releases CO₂."] },
    { h: "The nitrogen cycle", badge: "Paper 2",
      diagram: "nitrogencycle",
      list: ["Plants need nitrogen to make **proteins**, but can't use nitrogen gas directly. They absorb **nitrates** from the soil.",
             "**Nitrogen-fixing bacteria** (in the soil and in **root nodules** of legumes such as peas and beans) convert nitrogen gas into nitrogen compounds. Lightning also fixes some nitrogen.",
             "**Decomposers** break down proteins in dead matter and waste into **ammonium** compounds.",
             "**Nitrifying bacteria** convert ammonium into **nitrites** and then **nitrates**.",
             "**Denitrifying bacteria** turn nitrates back into **nitrogen gas** – this happens in waterlogged soils with little oxygen."],
      tip: "You don't need the names of specific bacteria – just what each group does." }
  ],
  cards: [
    { q: "Which process removes CO₂ from the air?", a: "Photosynthesis." },
    { q: "Name three processes that return CO₂ to the air.", a: "Respiration, decomposition and combustion." },
    { q: "How did fossil fuels form?", a: "From dead organisms over millions of years." },
    { q: "Why do plants need nitrates?", a: "To make proteins (amino acids)." },
    { q: "What do nitrogen-fixing bacteria do?", a: "Convert nitrogen gas into nitrogen compounds plants can use." },
    { q: "Where are nitrogen-fixing bacteria found?", a: "In the soil and in root nodules of legumes." },
    { q: "What do nitrifying bacteria do?", a: "Convert ammonium into nitrites, then nitrates." },
    { q: "What do denitrifying bacteria do?", a: "Convert nitrates back into nitrogen gas (in waterlogged soil)." }
  ],
  quiz: [
    { q: "Which process puts carbon from fossil fuels back into the air?", options: ["Combustion", "Photosynthesis", "Feeding"], answer: 0, explain: "Burning releases CO₂." },
    { type: "match", q: "Match each group of bacteria to its role.", pairs: [["Nitrogen-fixing", "nitrogen gas → nitrogen compounds"], ["Nitrifying", "ammonium → nitrates"], ["Denitrifying", "nitrates → nitrogen gas"], ["Decomposers", "protein → ammonium"]], explain: "Four groups, four jobs." },
    { type: "tf", q: "Plants can absorb nitrogen gas directly from the air.", answer: false, explain: "They absorb nitrates from the soil." },
    { q: "Why do farmers plough waterlogged fields or improve drainage?", options: ["Denitrifying bacteria thrive without oxygen and remove nitrates", "To add more nitrogen gas", "To kill earthworms"], answer: 0, explain: "Aeration helps nitrifying bacteria instead." },
    { q: "Why do peas and beans improve soil fertility?", options: ["Their root nodules contain nitrogen-fixing bacteria", "They release CO₂", "They need no water"], answer: 0, explain: "They add nitrogen compounds to the soil." },
    { q: "Which organisms release CO₂ when they break down dead matter?", options: ["Decomposers", "Producers only", "Herbivores only"], answer: 0, explain: "They respire as they feed." },
    { q: "What do decomposers turn protein into?", options: ["Ammonium compounds", "Nitrogen gas", "Glucose"], answer: 0, explain: "Then nitrifying bacteria take over." }
  ],
  exam: [
    { q: "Describe how carbon in a dead leaf can be returned to the atmosphere.", marks: 3,
      points: ["Decomposers (bacteria and fungi) feed on the leaf", "They digest it and use the products in respiration", "Respiration releases carbon dioxide into the air"],
      model: "Decomposers such as bacteria and fungi break down the dead leaf, absorbing the carbon compounds. They use them in respiration, which releases carbon dioxide into the atmosphere." },
    { q: "Explain how nitrogen in the protein of a dead animal can become available to plants.", marks: 4,
      points: ["Decomposers break down protein", "Producing ammonium compounds", "Nitrifying bacteria convert ammonium to nitrites then nitrates", "Plants absorb nitrates through their roots"],
      model: "Decomposers break down the proteins in the dead animal, releasing ammonium compounds. Nitrifying bacteria convert ammonium into nitrites and then nitrates, which plants absorb through their roots to make proteins." }
  ],
  words: [
    { w: "decomposition", syl: "de-com-po-si-tion", say: "dee, com, puh, zish, un", def: "Breaking down dead material." },
    { w: "combustion", syl: "com-bus-tion", say: "com, bus, chun", def: "Burning." },
    { w: "nitrifying", syl: "ni-tri-fy-ing", say: "nye, trih, fye, ing", def: "Turning ammonium into nitrates." },
    { w: "denitrifying", syl: "de-ni-tri-fy-ing", say: "dee, nye, trih, fye, ing", def: "Turning nitrates into nitrogen gas." },
    { w: "legume", syl: "leg-ume", say: "leg, yoom", def: "A plant like peas or beans with root nodules." }
  ]
});

/* ---------------------------------------------------------------- 22 */
secs.push({
  id: "ig-environment", code: "4(d)", group: G4, icon: "🏭", title: "Human influences on the environment",
  notes: [
    { h: "Air pollution",
      list: ["**Sulfur dioxide** (from burning fossil fuels containing sulfur) dissolves in rain to make **acid rain**. This damages leaves and kills trees, makes lakes acidic so fish and other organisms die, and washes minerals out of the soil.",
             "**Carbon monoxide** (from incomplete combustion, e.g. car engines) binds to **haemoglobin** so the blood carries less oxygen. It can be fatal."] },
    { h: "Greenhouse gases",
      table: { head: ["Gas", "Human sources"], rows: [
        ["Carbon dioxide", "Burning fossil fuels; deforestation"], ["Methane", "Cattle; rice paddy fields; landfill"], ["Nitrous oxide", "Fertilisers; vehicle engines"],
        ["CFCs", "Old aerosols and fridges (now mostly banned)"], ["Water vapour", "Mostly natural"]] },
      p2: ["More greenhouse gases trap more heat – the **enhanced greenhouse effect** – leading to **global warming**. Consequences include melting ice and rising sea levels, flooding, more extreme weather, changes in where species live, extinctions and changes in crop growth."] },
    { h: "Water pollution by sewage",
      list: ["Untreated sewage provides food for **bacteria**, which multiply and use up the **oxygen** in the water as they respire.", "Fish and other animals **suffocate** and die.",
             "Sewage can also carry **pathogens** that cause disease (e.g. cholera)."] },
    { h: "Eutrophication",
      list: ["Fertiliser (nitrates and phosphates) is **leached** from fields into rivers and lakes.", "Algae grow rapidly – an **algal bloom** – covering the surface.",
             "Light can't reach plants below, so they **die**.", "**Decomposers** break down the dead plants and algae, using up **oxygen** as they respire.", "Fish and other animals die from lack of oxygen."] },
    { h: "Deforestation", badge: "Paper 2",
      list: ["**Leaching** – rain washes minerals out of the bare soil, so it becomes infertile.", "**Soil erosion** – without roots to hold it, soil is washed or blown away.",
             "**Less evapotranspiration** – fewer trees release water vapour, so the local climate becomes drier, with less rain.",
             "**Carbon cycle** – less photosynthesis removes CO₂, and burning or decaying trees releases CO₂.", "**Balance of atmospheric gases** – CO₂ rises and less oxygen is produced."] }
  ],
  cards: [
    { q: "How does sulfur dioxide cause damage?", a: "It forms acid rain, which kills trees and organisms in lakes." },
    { q: "Why is carbon monoxide dangerous?", a: "It binds to haemoglobin, so the blood carries less oxygen." },
    { q: "Name four greenhouse gases.", a: "Carbon dioxide, methane, nitrous oxide, CFCs (and water vapour)." },
    { q: "Give two human sources of methane.", a: "Cattle, rice paddy fields, landfill." },
    { q: "What is the enhanced greenhouse effect?", a: "Extra greenhouse gases from human activity trapping more heat, causing global warming." },
    { q: "Why does sewage kill fish?", a: "Bacteria feeding on it use up the oxygen in the water." },
    { q: "List the stages of eutrophication.", a: "Fertiliser leached → algal bloom → plants die (no light) → decomposers use oxygen → fish die." },
    { q: "Give three effects of deforestation.", a: "Leaching, soil erosion, less evapotranspiration, more CO₂, less O₂ produced." }
  ],
  quiz: [
    { q: "Which gas causes acid rain?", options: ["Sulfur dioxide", "Carbon monoxide", "Methane", "Oxygen"], answer: 0, explain: "Nitrogen oxides also contribute." },
    { q: "In eutrophication, what directly causes fish to die?", options: ["Lack of oxygen, used up by decomposers", "Poison in the fertiliser", "Too much light"], answer: 0, explain: "Decomposers respire, using up dissolved oxygen." },
    { type: "match", q: "Match each greenhouse gas to a human source.", pairs: [["Methane", "cattle"], ["Nitrous oxide", "fertilisers"], ["CFCs", "old fridges"], ["Carbon dioxide", "burning fossil fuels"]], explain: "Know the sources in the specification." },
    { type: "tf", q: "Algae dying in eutrophication is caused by lack of light.", answer: false, explain: "Plants BELOW the algal bloom die from lack of light; then decomposers use up oxygen." },
    { q: "Why does deforestation reduce rainfall locally?", options: ["Less evapotranspiration from trees", "More photosynthesis", "More soil"], answer: 0, explain: "Trees release large amounts of water vapour." },
    { q: "Which is a consequence of global warming?", options: ["Rising sea levels", "Thicker ozone layer", "More fish in all lakes"], answer: 0, explain: "Melting ice and expanding water." },
    { q: "What does leaching mean?", options: ["Minerals washed out of soil by rain", "Burning trees", "Algae growing"], answer: 0, explain: "It makes soil infertile." }
  ],
  exam: [
    { q: "Explain how fertiliser running into a lake can cause fish to die.", marks: 5,
      points: ["Nitrates/phosphates leach into the lake", "Algae grow rapidly (algal bloom)", "Light is blocked so plants below die", "Decomposers break down dead matter and respire, using up oxygen", "Fish die from lack of oxygen"],
      model: "Nitrates and phosphates from fertiliser are leached into the lake, causing algae to grow rapidly into a bloom. The algae block the light, so plants below can't photosynthesise and die. Decomposers break down the dead plants and algae, using up the dissolved oxygen as they respire, so fish suffocate and die." },
    { q: "Explain how human activities increase the greenhouse effect and why this matters.", marks: 4,
      points: ["Burning fossil fuels and deforestation increase CO₂", "Cattle/rice increase methane; fertilisers increase nitrous oxide", "These gases trap more heat – enhanced greenhouse effect / global warming", "Consequences e.g. rising sea levels, extreme weather, habitat loss"],
      model: "Burning fossil fuels and cutting down forests add carbon dioxide; cattle and rice fields add methane, and fertilisers add nitrous oxide. These greenhouse gases trap more heat, causing global warming, which leads to melting ice, rising sea levels, extreme weather and loss of habitats." }
  ],
  words: [
    { w: "eutrophication", syl: "eu-troph-i-ca-tion", say: "you, troff, ih, kay, shun", def: "Over-enrichment of water with nutrients." },
    { w: "deforestation", syl: "de-for-es-ta-tion", say: "dee, forr, es, tay, shun", def: "Cutting down large areas of forest." },
    { w: "pollution", syl: "pol-lu-tion", say: "puh, loo, shun", def: "Harmful substances in the environment." },
    { w: "methane", syl: "meth-ane", say: "mee, thane", def: "A greenhouse gas from cattle and rice paddies." },
    { w: "leaching", syl: "leach-ing", say: "leech, ing", def: "Minerals being washed out of soil." }
  ]
});

/* ---------------------------------------------------------------- 23 */
secs.push({
  id: "ig-food", code: "5(a)", group: G5, icon: "🌾", title: "Food production",
  notes: [
    { h: "Glasshouses and polythene tunnels",
      list: ["They trap heat, keeping plants **warmer** so enzymes work faster.", "**Carbon dioxide** can be added (e.g. by burning paraffin) to increase photosynthesis.",
             "Crops are protected from weather and pests, and can be grown out of season.",
             "Increasing CO₂ and temperature increases yield – but only up to a point (another factor becomes limiting), and the extra heating costs money."] },
    { h: "Fertilisers and pest control",
      list: ["**Fertilisers** add mineral ions (e.g. nitrates for protein, phosphates, potassium), increasing crop yield.", "**Pests** (insects, weeds, fungi) reduce yield, so they are controlled."],
      table: { head: ["", "Pesticides", "Biological control"], rows: [
        ["How", "Chemicals that kill pests", "A natural predator or parasite of the pest is introduced (e.g. ladybirds eat aphids)"],
        ["Advantages", "Fast; very effective", "No chemicals; long-lasting; specific to the pest; pests don't become resistant"],
        ["Disadvantages", "Kill useful organisms too; can bioaccumulate in food chains; pests become resistant", "Slower; doesn't remove all pests; the predator may become a pest itself (e.g. cane toads in Australia)"]] } },
    { h: "Micro-organisms in food",
      list: ["**Bread**: yeast respires anaerobically, producing **carbon dioxide**, which makes the dough rise. The ethanol evaporates during baking.",
             "**Yoghurt**: milk is pasteurised (heated to kill other bacteria), cooled to about 40 °C, and **Lactobacillus** bacteria are added. They ferment lactose into **lactic acid**, which makes the milk thicken and taste sour."] },
    { h: "Yeast practical", badge: "Practical",
      p: ["Mix yeast with sugar solution and measure the **carbon dioxide** produced (count bubbles, or collect in a gas syringe) at different temperatures or sugar concentrations. More CO₂ = faster anaerobic respiration."] },
    { h: "Industrial fermenters",
      table: { head: ["Condition", "How", "Why"], rows: [
        ["**Aseptic precautions**", "Sterilised with steam", "Stops contamination by other microbes"], ["**Nutrients**", "Added at the start", "For growth and respiration"],
        ["**Optimum temperature**", "Water jacket cools it", "Respiration releases heat; enzymes must not denature"], ["**Optimum pH**", "Probe monitors; acid/alkali added", "Enzymes work best"],
        ["**Oxygenation**", "Sterile air bubbled in", "For aerobic respiration"], ["**Agitation**", "Paddles stir", "Spreads microbes, nutrients, oxygen and heat evenly"]] } },
    { h: "Fish farming", badge: "Paper 2",
      list: ["**Water quality**: water is filtered and oxygenated; **waste products** removed.", "**Predation**: fish kept in nets or tanks away from other species (interspecific) and separated by size so they don't eat each other (intraspecific).",
             "**Disease**: controlled with careful stocking densities and medicines; diseased fish removed.", "**Feeding**: high-protein food given in controlled amounts and frequency, so it isn't wasted or polluting.",
             "**Selective breeding** for fast growth and disease resistance."] }
  ],
  cards: [
    { q: "Give two reasons why glasshouses increase crop yield.", a: "Warmer, CO₂ can be added, protected from pests and weather." },
    { q: "Why is extra CO₂ added in glasshouses?", a: "It increases the rate of photosynthesis." },
    { q: "What is biological control?", a: "Using a natural predator or parasite to control a pest." },
    { q: "Give a disadvantage of pesticides.", a: "Kill useful organisms, bioaccumulate, pests become resistant." },
    { q: "Give a disadvantage of biological control.", a: "Slow, doesn't remove all pests, the predator may become a pest." },
    { q: "Why does bread rise?", a: "Yeast produces CO₂ by anaerobic respiration." },
    { q: "What does Lactobacillus do in yoghurt-making?", a: "Ferments lactose into lactic acid, which thickens and sours the milk." },
    { q: "Why is a fermenter cooled with a water jacket?", a: "Respiration releases heat; the temperature must stay at the optimum." },
    { q: "What are aseptic precautions?", a: "Sterilising to stop contamination by other microbes." },
    { q: "Why are fish separated by size in fish farms?", a: "To stop larger fish eating smaller ones (intraspecific predation)." }
  ],
  quiz: [
    { q: "Which gas makes bread dough rise?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Ethanol vapour"], answer: 0, explain: "From yeast respiring anaerobically." },
    { q: "Which bacterium is used to make yoghurt?", options: ["Lactobacillus", "Pneumococcus", "Yeast", "Mucor"], answer: 0, explain: "Yeast is a fungus." },
    { type: "match", q: "Match each fermenter feature to its purpose.", pairs: [["Water jacket", "keeps optimum temperature"], ["Paddles", "agitation"], ["Steam sterilisation", "aseptic conditions"], ["Air supply", "oxygenation"]], explain: "Each keeps conditions ideal for the microbes." },
    { type: "tf", q: "Biological control usually wipes out the pest completely.", answer: false, explain: "It reduces the pest population, but rarely removes it completely." },
    { q: "Why might increasing the temperature in a glasshouse stop increasing yield?", options: ["Another factor becomes limiting", "Plants stop needing light", "CO₂ disappears"], answer: 0, explain: "And it costs more to heat." },
    { q: "What is the main advantage of pesticides?", options: ["They act fast and are very effective", "They only kill the pest", "They never cause resistance"], answer: 0, explain: "But they have environmental costs." },
    { q: "Why is milk pasteurised before making yoghurt?", options: ["To kill other bacteria", "To add sugar", "To cool it"], answer: 0, explain: "So only Lactobacillus grows." },
    { q: "Which is NOT a way fish farms control disease?", options: ["Overcrowding the tanks", "Careful stocking density", "Removing diseased fish"], answer: 0, explain: "Overcrowding spreads disease." }
  ],
  exam: [
    { q: "Explain why conditions in an industrial fermenter must be carefully controlled.", marks: 5,
      points: ["Aseptic conditions prevent contamination by other microbes", "Nutrients needed for growth", "Temperature kept at optimum – cooling needed because respiration releases heat; enzymes could denature", "pH kept at optimum for enzymes", "Oxygen and agitation for aerobic respiration and even mixing"],
      model: "The fermenter is sterilised so other microbes don't contaminate the product. Nutrients are supplied for growth. A water jacket removes heat released by respiration, keeping the temperature at the optimum so enzymes don't denature. pH is monitored and kept at the optimum. Sterile air provides oxygen for aerobic respiration, and paddles mix the contents evenly." },
    { q: "Evaluate the use of biological control instead of pesticides.", marks: 4,
      points: ["Biological control: no chemicals / doesn't harm other species / no bioaccumulation", "Long-lasting; pests don't become resistant", "But slower and doesn't remove all pests", "The control organism could become a pest (e.g. cane toad)"],
      model: "Biological control avoids chemicals, so it doesn't kill useful organisms or bioaccumulate, and pests don't become resistant; it can also last a long time. However, it is slower, rarely removes every pest, and the introduced organism may become a pest itself, as cane toads did in Australia." }
  ],
  words: [
    { w: "pesticide", syl: "pes-ti-cide", say: "pes, tih, side", def: "A chemical that kills pests." },
    { w: "fermenter", syl: "fer-ment-er", say: "fer, men, ter", def: "A vessel for growing microbes on a large scale." },
    { w: "aseptic", syl: "a-sep-tic", say: "ay, sep, tick", def: "Free from unwanted microbes." },
    { w: "agitation", syl: "ag-i-ta-tion", say: "aj, ih, tay, shun", def: "Stirring." },
    { w: "Lactobacillus", syl: "Lac-to-ba-cil-lus", say: "lak, toe, buh, sil, us", def: "Bacterium used to make yoghurt." }
  ]
});

/* ---------------------------------------------------------------- 24 */
secs.push({
  id: "ig-gm", code: "5(b–c)", group: G5, icon: "🧪", title: "Selective breeding and genetic modification",
  notes: [
    { h: "Selective breeding",
      list: ["Choose parents with the **desired characteristic**.", "Breed them together.", "Select the offspring with the best version of the characteristic and breed them.", "Repeat over **many generations**."],
      table: { head: ["Plants", "Animals"], rows: [["Higher yield, e.g. wheat with more grain", "Cows that produce more milk"], ["Disease resistance", "Animals with more meat"], ["Short stems so crops don't blow over", "Gentle temperament, e.g. dogs"]] } },
    { h: "Genetic modification: the tools",
      list: ["**Restriction enzymes** cut DNA at **specific sites**, leaving ‘sticky ends’.", "**Ligase** enzymes **join** pieces of DNA together.",
             "**Vectors** – **plasmids** (small rings of bacterial DNA) or **viruses** – carry the new gene into a cell.", "DNA that contains genes from two different sources is **recombinant DNA**."] },
    { h: "Making human insulin",
      list: ["The human insulin gene is cut out with a **restriction enzyme**.", "A bacterial **plasmid** is cut with the **same** restriction enzyme, so the sticky ends match.",
             "**Ligase** joins the insulin gene into the plasmid (recombinant DNA).", "The plasmid is put back into a bacterium.",
             "The bacteria are grown in a **fermenter**, where they multiply and make large amounts of **human insulin**, which is extracted and purified."] },
    { h: "GM crops",
      list: ["**Pest resistance** – e.g. crops containing a gene from a bacterium that makes a toxin harmful to insect pests.", "**Herbicide resistance** – farmers can spray weedkiller without harming the crop.",
             "**Better nutrition** – e.g. ‘golden rice’ with genes to make a substance the body turns into vitamin A.", "Concerns: effects on wild plants and insects, genes spreading to wild relatives, long-term safety."],
      p2: ["**Transgenic** means genetic material has been transferred from one species to a different species."] }
  ],
  cards: [
    { q: "Describe the steps of selective breeding.", a: "Choose parents with the desired trait, breed them, select the best offspring, repeat for many generations." },
    { q: "What do restriction enzymes do?", a: "Cut DNA at specific sites." },
    { q: "What does ligase do?", a: "Joins pieces of DNA together." },
    { q: "Name two vectors used in genetic modification.", a: "Plasmids and viruses." },
    { q: "What is recombinant DNA?", a: "DNA that combines genes from two different sources." },
    { q: "Why is the same restriction enzyme used on the gene and the plasmid?", a: "So the sticky ends match and can be joined." },
    { q: "How is human insulin produced in large amounts?", a: "GM bacteria with the human insulin gene are grown in a fermenter." },
    { q: "What does transgenic mean?", a: "Genetic material transferred from one species to a different species." },
    { q: "Give one way GM can improve food production.", a: "Pest resistance, herbicide resistance, better nutrition (golden rice)." }
  ],
  quiz: [
    { q: "Which enzyme cuts DNA at specific sites?", options: ["Restriction enzyme", "Ligase", "Amylase", "Protease"], answer: 0, explain: "Ligase joins DNA." },
    { q: "What is a plasmid?", options: ["A small ring of DNA in bacteria", "A type of virus", "A human chromosome"], answer: 0, explain: "Used as a vector." },
    { type: "match", q: "Match each step of making insulin to the tool used.", pairs: [["Cut out the gene", "restriction enzyme"], ["Join gene into plasmid", "ligase"], ["Carry gene into bacterium", "plasmid vector"], ["Grow lots of bacteria", "fermenter"]], explain: "This is how most insulin is made today." },
    { type: "tf", q: "Selective breeding produces results in one generation.", answer: false, explain: "It takes many generations." },
    { q: "Which is an example of selective breeding?", options: ["Breeding cows for more milk", "Putting a jellyfish gene into a mouse", "Cloning Dolly"], answer: 0, explain: "No genes are transferred between species." },
    { q: "What does ‘transgenic’ mean?", options: ["Containing genes from another species", "Genetically identical", "Selectively bred"], answer: 0, explain: "E.g. bacteria with a human gene." },
    { q: "Why do GM bacteria make human insulin?", options: ["They contain the human insulin gene", "They are human cells", "Insulin is a bacterial protein"], answer: 0, explain: "The gene codes for the protein." }
  ],
  exam: [
    { q: "Describe how bacteria can be genetically modified to produce human insulin.", marks: 5,
      points: ["Insulin gene cut from human DNA with a restriction enzyme", "Plasmid cut with the same restriction enzyme (matching sticky ends)", "Ligase joins the gene into the plasmid – recombinant DNA", "Plasmid inserted into a bacterium (vector)", "Bacteria grown in a fermenter and the insulin extracted"],
      model: "The human insulin gene is cut out of DNA using a restriction enzyme. A plasmid is cut with the same enzyme so the sticky ends match, and ligase joins the gene into the plasmid, making recombinant DNA. The plasmid is inserted into a bacterium, which is grown in a fermenter, where it multiplies and makes human insulin that is then extracted." },
    { q: "Describe how a farmer could use selective breeding to produce cows with a high milk yield.", marks: 3,
      points: ["Choose a cow with high milk yield and a bull from a high-yield line", "Breed them; select the offspring with the highest milk yield", "Repeat over many generations"],
      model: "The farmer chooses cows that give the most milk and a bull whose mother gave a lot of milk, and breeds them. From the offspring, the highest-yielding cows are selected and bred again. This is repeated over many generations." }
  ],
  words: [
    { w: "restriction", syl: "re-stric-tion", say: "rih, strik, shun", def: "As in restriction enzyme, which cuts DNA." },
    { w: "ligase", syl: "li-gase", say: "lye, gaze", def: "Enzyme that joins DNA." },
    { w: "plasmid", syl: "plas-mid", say: "plaz, mid", def: "A small ring of DNA in bacteria." },
    { w: "recombinant", syl: "re-com-bi-nant", say: "ree, com, bih, nunt", def: "DNA combined from two sources." },
    { w: "transgenic", syl: "trans-gen-ic", say: "tranz, jen, ick", def: "Containing genes from another species." }
  ]
});

/* ---------------------------------------------------------------- 25 */
secs.push({
  id: "ig-cloning", code: "5(d)", group: G5, icon: "🐑", title: "Cloning", paper2: true,
  notes: [
    { h: "Micropropagation (tissue culture)", badge: "Paper 2",
      list: ["Small pieces of tissue – **explants** – are taken from a parent plant (e.g. shoot tips).", "They are **sterilised** and grown **in vitro** (in glass) on agar containing **nutrients** and **plant hormones**, in sterile conditions.",
             "Each explant grows into a new plant, which is then planted in compost."] },
    { h: "Why use micropropagation?", badge: "Paper 2",
      list: ["Produces **commercial quantities** of plants **quickly**, all year round, in a small space.", "All the plants are **genetically identical** to the parent, so they keep its **desirable characteristics** (e.g. flower colour, disease resistance).",
             "Useful for rare or endangered plants.", "Downside: no genetic variation, so a single disease could affect them all."] },
    { h: "Cloning mammals: Dolly the sheep", badge: "Paper 2",
      list: ["The **nucleus is removed** from an egg cell of one sheep (an **enucleated** egg).", "A **diploid nucleus** is taken from a mature body cell (an udder cell) of the sheep to be cloned.",
             "The nucleus is inserted into the enucleated egg, and an **electric shock** makes it start dividing.", "The embryo is implanted into the uterus of a **surrogate mother**.",
             "The lamb (Dolly, born in 1996) was genetically identical to the sheep that gave the body-cell nucleus."] },
    { h: "Cloned transgenic animals", badge: "Paper 2",
      p: ["Animals can be genetically modified to carry a human gene so they produce a **human protein** in their **milk** (e.g. a protein used to treat blood-clotting disorders). **Cloning** these transgenic animals produces many identical animals that all make the protein, which is then extracted from the milk."] }
  ],
  cards: [
    { q: "What is an explant?", a: "A small piece of tissue taken from a plant for micropropagation." },
    { q: "What does ‘in vitro’ mean?", a: "In glass – grown in a laboratory container." },
    { q: "Why must micropropagation be done in sterile conditions?", a: "So microbes don't grow on the nutrient agar and kill the explants." },
    { q: "Give two advantages of micropropagation.", a: "Many identical plants quickly, with the parent's desirable characteristics; useful for rare plants." },
    { q: "What is an enucleated egg?", a: "An egg cell with its nucleus removed." },
    { q: "Where did Dolly's nucleus come from?", a: "A mature udder (body) cell of the sheep that was cloned." },
    { q: "What starts the cloned egg dividing?", a: "An electric shock." },
    { q: "Why clone transgenic animals?", a: "To produce many identical animals that all make a human protein, e.g. in their milk." }
  ],
  quiz: [
    { q: "What is micropropagation?", options: ["Growing many identical plants from small tissue samples", "Breeding plants for many generations", "Taking cuttings in a garden"], answer: 0, explain: "Also called tissue culture." },
    { q: "In Dolly's cloning, which sheep was she identical to?", options: ["The sheep that gave the body-cell nucleus", "The egg donor", "The surrogate mother"], answer: 0, explain: "The DNA came from the udder cell nucleus." },
    { type: "match", q: "Put each step of cloning a mammal with its description.", pairs: [["Enucleate", "remove the egg's nucleus"], ["Insert", "add a diploid body-cell nucleus"], ["Stimulate", "electric shock"], ["Implant", "into a surrogate mother"]], explain: "The steps used to make Dolly in 1996." },
    { type: "tf", q: "Plants made by micropropagation show lots of genetic variation.", answer: false, explain: "They are clones – genetically identical." },
    { q: "What is added to the agar in micropropagation?", options: ["Nutrients and plant hormones", "Antibiotics only", "Salt water"], answer: 0, explain: "Hormones make the explants grow roots and shoots." },
    { q: "What is a disadvantage of having all crop plants as clones?", options: ["One disease could wipe them all out", "They grow too slowly", "They all look different"], answer: 0, explain: "No variation means no natural resistance." },
    { q: "Why clone transgenic animals that make human proteins in their milk?", options: ["To get many animals producing the protein", "To make the animals bigger", "To stop them breeding"], answer: 0, explain: "Each clone makes the same useful protein." }
  ],
  exam: [
    { q: "Describe how Dolly the sheep was produced by cloning.", marks: 5,
      points: ["Nucleus removed from an egg cell (enucleated)", "Diploid nucleus taken from a mature body (udder) cell of another sheep", "Nucleus inserted into the enucleated egg", "Electric shock stimulates division into an embryo", "Embryo implanted into a surrogate mother; offspring identical to the nucleus donor"],
      model: "An egg cell was taken from one sheep and its nucleus removed. A diploid nucleus from an udder cell of the sheep to be cloned was inserted into it, and an electric shock made the cell start dividing. The embryo was implanted into a surrogate mother, and the lamb, Dolly, was genetically identical to the sheep that gave the udder cell." },
    { q: "Explain why a plant nursery might use micropropagation to produce a new variety of orchid.", marks: 3,
      points: ["Many plants produced quickly from a small amount of tissue", "All genetically identical, so keep the desirable characteristics", "Can be done all year / in a small space / for rare plants"],
      model: "Micropropagation produces large numbers of plants quickly from a few small explants. They are all genetically identical to the parent, so the new variety keeps its desirable flower colour or shape, and it can be done all year round in a small space." }
  ],
  words: [
    { w: "micropropagation", syl: "mi-cro-prop-a-ga-tion", say: "my, kro, prop, uh, gay, shun", def: "Growing many plants from tiny tissue samples." },
    { w: "explant", syl: "ex-plant", say: "ex, plant", def: "A small piece of plant tissue used for cloning." },
    { w: "enucleated", syl: "e-nu-cle-at-ed", say: "ee, new, klee, ay, tid", def: "With the nucleus removed." },
    { w: "surrogate", syl: "sur-ro-gate", say: "surr, uh, gut", def: "A mother who carries another's embryo.", tip: "Double **rr**." },
    { w: "clone", syl: "clone", say: "klone", def: "A genetically identical copy." }
  ]
});

})(window.SUBJECT.parts[1].sections);
