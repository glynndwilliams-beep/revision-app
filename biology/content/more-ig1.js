/* More exam questions for IGCSE Biology (4BI1) sections 1 and 2(a)–2(g), so each topic has a bank of 20.
   Same format as more-ks3.js. Written for this app in the style of Edexcel 4BI1. */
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

/* ---------------------------------------------------------------- 1(a–b) Living organisms and their variety */
Q("ig-variety", [
  ["List the eight characteristics shared by living organisms.", 4, ["Nutrition, respiration", "Excretion, response to surroundings", "Movement, control of internal conditions", "Reproduction, growth and development (all eight for 4; 6–7 for 3; 4–5 for 2; 2–3 for 1)"], "Nutrition, respiration, excretion, response to surroundings, movement, control of internal conditions, reproduction, and growth and development."],
  ["Describe the features of plants.", 3, ["Multicellular", "Cells have chloroplasts and photosynthesise", "Cellulose cell walls; store carbohydrate as starch or sucrose"], "Plants are multicellular, contain chloroplasts for photosynthesis, have cellulose cell walls, and store starch or sucrose."],
  ["Describe the features of animals.", 3, ["Multicellular, no chloroplasts (cannot photosynthesise)", "No cell walls; usually have a nervous system / move", "Store carbohydrate as glycogen"], "Animals are multicellular, cannot photosynthesise, have no cell walls, usually have nervous coordination and store carbohydrate as glycogen."],
  ["Describe the structure of a fungus such as Mucor.", 3, ["Body made of thread-like hyphae (forming a mycelium)", "Cell walls of chitin", "Saprotrophic nutrition – secrete enzymes onto food and absorb products"], "Mucor is made of thread-like hyphae forming a mycelium. Its cell walls are made of chitin. It feeds by secreting enzymes onto food and absorbing the products."],
  ["What is saprotrophic nutrition?", 2, ["Extracellular secretion of digestive enzymes onto food", "Absorption of the soluble products"], "Feeding by releasing enzymes onto dead material and absorbing the digested products."],
  ["Describe the features of bacteria.", 3, ["Single-celled; no nucleus (circular chromosome of DNA)", "Plasmids", "Cell wall, membrane, cytoplasm; some photosynthesise but most feed off other organisms"], "Bacteria are single-celled with no nucleus; they have a circular chromosome and plasmids, a cell wall, membrane and cytoplasm."],
  ["Give an example of a bacterium used by humans and a pathogenic bacterium.", 2, ["Useful: Lactobacillus bulgaricus (yoghurt)", "Pathogen: Pneumococcus (pneumonia)"], "Lactobacillus bulgaricus is used to make yoghurt; Pneumococcus causes pneumonia."],
  ["Describe the features of protoctists, with one example.", 2, ["Microscopic single-celled organisms; some like animal cells (Amoeba), some like plant cells with chloroplasts (Chlorella)", "Plasmodium (causes malaria) / Amoeba / Chlorella"], "Protoctists are mostly single-celled; some are like animals (Amoeba) and some like plants (Chlorella). Plasmodium causes malaria."],
  ["Describe the structure of a virus.", 3, ["Not living cells; small particles (smaller than bacteria)", "Protein coat", "Contain DNA or RNA; can only reproduce inside living cells"], "A virus is a tiny particle with a protein coat surrounding DNA or RNA. It can only reproduce inside living host cells."],
  ["Explain why viruses are described as parasites.", 1, ["They can only reproduce inside living host cells (and damage them)"], "They can only reproduce inside the cells of another organism, harming it."],
  ["Name a virus that infects plants and one that infects humans.", 2, ["Plant: tobacco mosaic virus", "Human: influenza / HIV"], "Tobacco mosaic virus infects plants; influenza virus infects humans."],
  ["Explain what is meant by a pathogen and give one example from each of fungi, bacteria, protoctists and viruses.", 3, ["A microorganism that causes disease", "Fungus: athlete's foot fungus; bacterium: Pneumococcus", "Protoctist: Plasmodium; virus: influenza / HIV"], "A pathogen causes disease. Examples: athlete's foot (fungus), Pneumococcus (bacterium), Plasmodium (protoctist), influenza (virus)."],
  ["Give two ways a plant cell is different from a fungal cell.", 2, ["Plant cell wall is cellulose; fungal is chitin", "Plants have chloroplasts / photosynthesise; fungi do not (saprotrophic)"], "Plant walls are cellulose but fungal walls are chitin, and only plants have chloroplasts."],
  ["Name the carbohydrate stored by plants, animals and fungi.", 3, ["Plants: starch (or sucrose)", "Animals: glycogen", "Fungi: glycogen"], "Plants store starch; animals and fungi store glycogen."],
  { stem: "The table describes four organisms, A–D.", table: { head: ["Organism", "Nucleus?", "Cell wall?", "Chloroplasts?", "Multicellular?"], rows: [["A", "yes", "cellulose", "yes", "yes"], ["B", "no", "yes", "no", "no"], ["C", "yes", "chitin", "no", "yes"], ["D", "yes", "no", "no", "yes"]] },
    parts: [
      { p: "", q: "Identify the kingdom of each organism.", marks: 4, points: ["A: plant", "B: bacterium (prokaryote)", "C: fungus", "D: animal"], model: "A is a plant, B is a bacterium, C is a fungus and D is an animal." }
    ] },
  ["Chlorella is a protoctist with chloroplasts. Explain why it is not classified as a plant.", 1, ["It is single-celled (plants are multicellular)"], "It is a single cell, but plants are multicellular."],
  ["Explain why yeast is classified as a fungus even though it is single-celled.", 1, ["It has a chitin cell wall / feeds saprotrophically / stores glycogen"], "It has the features of fungi: a chitin cell wall, no chloroplasts and saprotrophic feeding."],
  ["Explain why bacteria are useful in the soil.", 1, ["They decompose dead material and recycle nutrients (or fix nitrogen)"], "They break down dead organisms and recycle nutrients."]
]);

/* ---------------------------------------------------------------- 2(a–b) Levels of organisation and cell structure */
Q("ig-cells", [
  ["Put these in order of increasing size: organ, organelle, organ system, cell, tissue.", 2, ["Organelle, cell, tissue", "Organ, organ system"], "Organelle → cell → tissue → organ → organ system."],
  ["Define tissue and organ.", 2, ["Tissue: a group of similar cells working together to do a job", "Organ: several tissues working together to do a job"], "A tissue is a group of similar cells with the same function; an organ is made of several tissues working together."],
  ["Give the functions of the nucleus, cytoplasm and cell membrane.", 3, ["Nucleus: contains genetic material that controls the cell", "Cytoplasm: where most chemical reactions happen", "Cell membrane: controls what enters and leaves"], "The nucleus controls the cell, the cytoplasm is where reactions happen and the membrane controls movement in and out."],
  ["Give the function of mitochondria and ribosomes.", 2, ["Mitochondria: aerobic respiration", "Ribosomes: protein synthesis"], "Mitochondria carry out aerobic respiration; ribosomes make proteins."],
  ["Give three structures found in plant cells but not animal cells, with their functions.", 3, ["Cellulose cell wall – support / strength", "Chloroplasts – photosynthesis", "Large permanent vacuole containing cell sap – keeps the cell turgid"], "Cell wall for support, chloroplasts for photosynthesis, and a permanent vacuole that keeps the cell firm."],
  ["What are stem cells?", 2, ["Undifferentiated (unspecialised) cells", "That can divide and differentiate into other types of cell"], "Unspecialised cells that can divide and become many different types of cell."],
  ["Where are stem cells found in animals and in plants?", 2, ["Animals: embryos and some adult tissues (e.g. bone marrow)", "Plants: meristems (shoot and root tips)"], "In animals, in embryos and bone marrow; in plants, in meristems at shoot and root tips."],
  ["Give one possible medical use of stem cells.", 1, ["Replace damaged cells e.g. treat diabetes / paralysis / Parkinson's / leukaemia"], "Growing new insulin-producing cells to treat diabetes."],
  ["Give two risks or concerns about using embryonic stem cells.", 2, ["Ethical – embryos are destroyed", "Risk of tumours / rejection / infection"], "Embryos are destroyed, which some people think is wrong, and the cells could form tumours."],
  ["What is differentiation?", 1, ["The process by which cells become specialised (for a particular function)"], "The process of a cell becoming specialised."],
  ["Name two organs in the digestive system and two in the circulatory system.", 2, ["Digestive: stomach / small intestine / liver / pancreas", "Circulatory: heart / blood vessels"], "Digestive: stomach and small intestine. Circulatory: heart and arteries."],
  { stem: "A student looks at cheek cells under a microscope. The image of a cell is 30 mm wide and the magnification is ×600.",
    parts: [
      { p: "(a)", q: "Calculate the real width of the cell in micrometres (µm). (1 mm = 1000 µm)", marks: 3, points: ["Real size = image ÷ magnification", "30 ÷ 600 = 0.05 mm", "= 50 µm"], model: "30 ÷ 600 = 0.05 mm = 50 µm" },
      { p: "(b)", q: "Name a stain used to see the nucleus in cheek cells.", marks: 1, points: ["Methylene blue"], model: "Methylene blue." },
      { p: "(c)", q: "Give two structures the student would not see in the cheek cell that would be in an onion cell.", marks: 2, points: ["Cell wall", "Large permanent vacuole (chloroplasts are not in onion bulb cells)"], model: "A cell wall and a large permanent vacuole." }
    ] },
  ["Explain why a muscle cell has many mitochondria.", 2, ["Muscles need lots of energy for contraction", "Mitochondria release energy by aerobic respiration"], "Muscle cells need lots of energy, which is released by respiration in mitochondria."],
  ["Explain why palisade cells contain many chloroplasts.", 2, ["They are near the top of the leaf and get the most light", "So they carry out most of the photosynthesis"], "They receive the most light, so lots of chloroplasts allow plenty of photosynthesis."],
  ["Why can plant cuttings grow into whole plants?", 2, ["Plants have meristem cells (stem cells) throughout life", "Which can differentiate into any type of plant cell / roots"], "Plants keep stem cells in meristems, which can form roots and all other tissues."],
  ["What is the function of the cell sap vacuole?", 1, ["Stores cell sap / keeps the cell turgid (firm), supporting the plant"], "It holds cell sap and keeps the cell turgid."],
  ["Explain why ribosomes are found in large numbers in cells that make enzymes.", 1, ["Enzymes are proteins and ribosomes are where proteins are made"], "Enzymes are proteins, which are made on ribosomes."],
  ["Explain why adult stem cells are less useful than embryonic stem cells.", 1, ["They can only differentiate into a limited number of cell types"], "Adult stem cells can only become a few kinds of cell."]
]);

/* ---------------------------------------------------------------- 2(c) Biological molecules and enzymes */
Q("ig-molecules", [
  ["Name the chemical elements in carbohydrates, proteins and lipids.", 3, ["Carbohydrates: carbon, hydrogen, oxygen", "Proteins: carbon, hydrogen, oxygen, nitrogen (sometimes sulfur)", "Lipids: carbon, hydrogen, oxygen"], "Carbohydrates and lipids contain C, H and O; proteins contain C, H, O and N."],
  ["Name the small units that make up starch, proteins and lipids.", 3, ["Starch: glucose", "Proteins: amino acids", "Lipids: fatty acids and glycerol"], "Starch is made of glucose, proteins of amino acids and lipids of fatty acids and glycerol."],
  ["Describe the test for starch.", 2, ["Add iodine solution", "Turns from orange-brown to blue-black"], "Add iodine: it turns blue-black if starch is present."],
  ["Describe the test for glucose.", 3, ["Add Benedict's solution", "Heat in a water bath (about 80 °C)", "Blue to orange / brick-red precipitate"], "Add Benedict's solution and heat; a brick-red precipitate shows glucose."],
  ["Describe the test for protein.", 2, ["Add biuret solution (sodium hydroxide and copper sulfate)", "Turns from blue to purple / lilac"], "Add biuret reagent: it turns purple if protein is present."],
  ["Describe the test for lipids (fats).", 2, ["Mix with ethanol, then add to water", "Cloudy white emulsion forms"], "Shake with ethanol, then pour into water; a cloudy white emulsion shows fat."],
  ["What is an enzyme?", 2, ["A protein", "Biological catalyst that speeds up reactions without being used up"], "A protein that acts as a biological catalyst."],
  ["Explain why each enzyme only works on one substrate.", 2, ["The active site has a specific shape", "Only one substrate fits / is complementary"], "Each enzyme's active site has a particular shape that only fits its own substrate."],
  ["Explain what is meant by denaturation of an enzyme.", 2, ["The shape of the active site changes (permanently)", "So the substrate no longer fits and the enzyme stops working"], "High temperature or extreme pH changes the shape of the active site, so the substrate can no longer fit."],
  ["Explain why increasing temperature up to the optimum increases the rate of an enzyme reaction.", 2, ["Enzyme and substrate molecules have more kinetic energy / move faster", "More frequent collisions / more enzyme–substrate complexes formed"], "Molecules move faster, so the enzyme and substrate collide more often."],
  ["Explain how pH affects enzyme activity.", 2, ["Each enzyme has an optimum pH", "pH far from the optimum changes the shape of the active site / denatures it"], "Enzymes work best at their optimum pH; other pH values change the active site's shape and slow or stop the reaction."],
  { stem: "A student investigates how pH affects the time amylase takes to break down starch. Samples are tested with iodine every 30 s.", table: { head: ["pH", "4", "5", "6", "7", "8", "9"], rows: [["Time for starch to disappear in s", "300", "180", "90", "60", "120", "240"]] },
    parts: [
      { p: "(a)", q: "State the optimum pH of this amylase.", marks: 1, points: ["pH 7"], model: "pH 7 – the starch disappeared fastest." },
      { p: "(b)", q: "Calculate the rate of reaction at pH 7 as 1000 ÷ time.", marks: 1, points: ["1000 ÷ 60 = 16.7 s⁻¹ (allow 17)"], model: "1000 ÷ 60 = 16.7" },
      { p: "(c)", q: "Give two variables the student should control.", marks: 2, points: ["Temperature (water bath)", "Volume / concentration of starch and amylase"], model: "Temperature, and the volumes and concentrations of starch and amylase." },
      { p: "(d)", q: "Suggest how the student could find the optimum pH more precisely.", marks: 1, points: ["Test more pH values between 6 and 8 (smaller intervals)"], model: "Repeat with pH values between 6 and 8, e.g. 6.5, 7.0, 7.5." }
    ] },
  ["Explain why the rate of an enzyme reaction levels off at high substrate concentration.", 2, ["All active sites are occupied / enzyme concentration is limiting", "Adding more substrate cannot increase the rate"], "All the enzyme active sites are full, so extra substrate has to wait."],
  ["Describe how to test a food for sugar and protein using one sample.", 3, ["Divide the food solution into two tubes", "Add Benedict's to one and heat; brick-red shows glucose", "Add biuret to the other; purple shows protein"], "Split the solution: heat one part with Benedict's (orange-red = sugar), add biuret to the other (purple = protein)."],
  ["Name the polysaccharide stored in animal cells and in plant cells.", 2, ["Animals: glycogen", "Plants: starch"], "Glycogen in animals, starch in plants."],
  ["Give the role of cellulose in plants.", 1, ["Makes cell walls (strength / support)"], "It forms the cell walls."],
  ["Explain why biological washing powders work best at about 40 °C.", 2, ["Enzymes in the powder have an optimum around 40 °C", "Higher temperatures denature the enzymes"], "The enzymes work best around 40 °C; hotter water would denature them."],
  ["Explain why enzymes from bacteria in hot springs could be useful in industry.", 1, ["Their enzymes work at high temperatures without being denatured, so reactions are faster"], "Their enzymes can work at high temperatures, speeding up industrial reactions."]
]);

/* ---------------------------------------------------------------- 2(d) Movement of substances into and out of cells */
Q("ig-transport-cells", [
  ["Define diffusion.", 2, ["Net movement of particles", "From a higher to a lower concentration (down a concentration gradient)"], "The net movement of particles from a region of higher concentration to a region of lower concentration."],
  ["Define osmosis.", 3, ["Net movement of water molecules", "From a dilute solution to a more concentrated solution (high to low water potential)", "Across a partially permeable membrane"], "The net movement of water from a dilute to a more concentrated solution across a partially permeable membrane."],
  ["Define active transport and give an example.", 3, ["Movement of substances against a concentration gradient (low to high)", "Requires energy from respiration", "Example: mineral ions into root hair cells / glucose absorption in the gut"], "Moving substances from low to high concentration using energy from respiration, such as minerals into root hairs."],
  ["Give four factors that affect the rate of diffusion.", 4, ["Surface area to volume ratio", "Distance (diffusion path length)", "Temperature", "Concentration gradient"], "Surface area to volume ratio, distance, temperature and concentration gradient."],
  ["Explain why root hair cells have many mitochondria.", 2, ["They take up mineral ions by active transport", "Which needs energy from respiration"], "Active transport of minerals needs energy, which mitochondria release."],
  ["Explain what happens to a red blood cell placed in pure water.", 2, ["Water enters by osmosis", "It swells and bursts (no cell wall)"], "Water enters by osmosis because the cell is more concentrated; with no wall, it bursts."],
  ["Explain what happens to a plant cell placed in a concentrated salt solution.", 3, ["Water leaves the cell by osmosis", "The vacuole shrinks / the cell becomes flaccid", "The membrane pulls away from the cell wall (plasmolysis)"], "Water leaves by osmosis, the vacuole shrinks and the membrane pulls away from the wall – the cell is plasmolysed."],
  ["Explain why plant cells do not burst in pure water.", 2, ["Water enters and the cell becomes turgid", "The cell wall is strong and stops it bursting"], "The cell swells until the strong cell wall resists further entry of water."],
  { stem: "A student puts 1 cm cubes of agar containing pink indicator into acid. The indicator turns colourless as acid diffuses in.", table: { head: ["Cube size in cm", "1", "2", "3"], rows: [["Surface area in cm²", "6", "24", "54"], ["Volume in cm³", "1", "8", "27"]] },
    parts: [
      { p: "(a)", q: "Calculate the surface area to volume ratio of each cube.", marks: 2, points: ["6 : 1, 3 : 1", "2 : 1"], model: "1 cm: 6 : 1; 2 cm: 3 : 1; 3 cm: 2 : 1" },
      { p: "(b)", q: "Predict which cube becomes colourless first and explain.", marks: 2, points: ["The 1 cm cube", "Largest surface area to volume ratio / shortest distance to centre"], model: "The 1 cm cube, because it has the largest surface area to volume ratio and the acid has the shortest distance to travel." },
      { p: "(c)", q: "Explain how this relates to why large organisms need transport systems.", marks: 2, points: ["Large organisms have a small surface area to volume ratio", "Diffusion alone is too slow to supply all cells"], model: "Large organisms have a small surface area to volume ratio, so diffusion would be too slow to supply the cells inside." }
    ] },
  { stem: "Potato cylinders were weighed, left in sucrose solutions for 24 hours, and weighed again.", table: { head: ["Sucrose concentration in mol/dm³", "0.0", "0.2", "0.4", "0.6"], rows: [["Start mass in g", "2.00", "2.00", "2.00", "2.00"], ["End mass in g", "2.30", "2.10", "1.90", "1.70"]] },
    parts: [
      { p: "(a)", q: "Calculate the percentage change in mass at 0.6 mol/dm³.", marks: 2, points: ["(1.70 − 2.00) ÷ 2.00 × 100", "= −15%"], model: "(1.70 − 2.00) ÷ 2.00 × 100 = −15%" },
      { p: "(b)", q: "Estimate the concentration at which there is no change in mass, and explain its meaning.", marks: 2, points: ["About 0.3 mol/dm³", "The concentration inside the potato cells equals the solution / no net osmosis"], model: "About 0.3 mol/dm³: here the solution has the same concentration as the potato cells, so there is no net movement of water." },
      { p: "(c)", q: "Explain why the cylinders are blotted dry before weighing.", marks: 1, points: ["To remove surface solution, which would add to the mass"], model: "So that liquid on the surface does not add to the mass." }
    ] },
  ["Explain why percentage change in mass is calculated rather than change in mass.", 1, ["The starting masses may differ, so percentage allows fair comparison"], "So that results can be compared even if the starting masses are different."],
  ["Explain how a concentration gradient is kept steep in the alveoli.", 2, ["Breathing (ventilation) brings in fresh air with high oxygen", "Blood flow carries oxygen away"], "Ventilation replaces the air and blood flow removes oxygen, keeping the gradient steep."],
  ["Explain why active transport stops if a root is given a respiratory poison.", 2, ["Respiration stops, so no energy (ATP) is released", "Active transport needs energy"], "The poison stops respiration, so there is no energy for active transport."],
  ["Explain how increasing the temperature affects the rate of diffusion.", 2, ["Particles gain kinetic energy / move faster", "So diffusion is faster"], "Particles move faster at higher temperatures, so they spread out more quickly."],
  ["Explain why single-celled organisms do not need a transport system.", 2, ["Large surface area to volume ratio", "Short distances, so diffusion is fast enough"], "Their surface area is large compared with their volume and distances are short, so diffusion is enough."],
  ["Describe how to use visking tubing to show osmosis.", 3, ["Fill visking tubing with sugar solution and attach a capillary tube", "Place it in a beaker of water", "Liquid level rises up the tube as water enters by osmosis"], "Fill visking tubing with sugar solution, attach a capillary tube and stand it in water. The level in the tube rises as water enters by osmosis."],
  ["Name the type of membrane that allows osmosis.", 1, ["Partially permeable (selectively permeable)"], "A partially permeable membrane."],
  ["Explain why a farmer should not put too much fertiliser on crops.", 2, ["Soil solution becomes too concentrated", "Water leaves the root cells by osmosis, so plants wilt"], "The soil water becomes more concentrated than the root cells, so water leaves the roots by osmosis and the plants wilt."]
]);

/* ---------------------------------------------------------------- 2(e) Nutrition in plants */
Q("ig-plant-nutrition", [
  ["Write the balanced symbol equation for photosynthesis.", 2, ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "Correctly balanced (light and chlorophyll above arrow)"], "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"],
  ["Explain how photosynthesis converts light energy into chemical energy.", 2, ["Chlorophyll absorbs light energy", "Energy is stored in glucose (chemical bonds)"], "Chlorophyll traps light energy, which is used to make glucose, storing the energy as chemical energy."],
  ["Explain what is meant by a limiting factor.", 1, ["The factor in shortest supply that stops the rate increasing"], "The factor that is in shortest supply and holds back the rate."],
  ["Describe the effect of increasing light intensity on the rate of photosynthesis.", 2, ["Rate increases at first", "Then levels off (another factor becomes limiting)"], "The rate rises with light intensity until it levels off because something else, like carbon dioxide or temperature, is limiting."],
  ["Explain why the rate of photosynthesis falls at very high temperatures.", 2, ["Enzymes are denatured", "So reactions of photosynthesis slow down"], "The enzymes involved are denatured, so photosynthesis slows."],
  ["Describe how the leaf is adapted for gas exchange.", 3, ["Stomata allow CO₂ in and O₂ out", "Air spaces in spongy mesophyll", "Thin / large surface area so short diffusion distance"], "Stomata let gases in and out, air spaces allow them to diffuse through the leaf, and the leaf is thin with a large surface area."],
  ["Explain why plants need nitrate ions and magnesium ions.", 2, ["Nitrate: to make amino acids / proteins", "Magnesium: to make chlorophyll"], "Nitrates are needed for proteins; magnesium for chlorophyll."],
  ["Describe the symptoms of nitrate deficiency in plants.", 2, ["Stunted growth", "Yellow older leaves"], "Poor, stunted growth and yellowing of older leaves."],
  ["Describe an experiment to show that carbon dioxide is needed for photosynthesis.", 4, ["De-starch a plant by leaving it in the dark for 48 hours", "Enclose one leaf in a bag with soda lime (absorbs CO₂); another with no soda lime as control", "Leave in light for some hours", "Test both leaves for starch: only the control turns blue-black"], "Destarch the plant, put one leaf in a bag with soda lime and a control leaf without, leave in light, then test for starch: only the control leaf turns blue-black."],
  ["Explain why a plant is destarched before a photosynthesis experiment.", 1, ["So any starch found must have been made during the experiment"], "So that any starch detected was made during the experiment."],
  ["Describe how to test a leaf for starch.", 4, ["Boil the leaf in water to kill it / break membranes", "Boil in ethanol (in a water bath) to remove chlorophyll", "Rinse in water to soften", "Add iodine – blue-black shows starch"], "Boil in water, then in ethanol in a water bath to remove the chlorophyll, rinse in water, and add iodine: blue-black means starch."],
  ["Explain why the ethanol must be heated in a water bath, not over a flame.", 1, ["Ethanol is flammable"], "Ethanol is flammable and could catch fire."],
  { stem: "A student uses hydrogencarbonate indicator to investigate gas exchange in leaves. The indicator is red at normal CO₂ levels, yellow at high CO₂ and purple at low CO₂.", table: { head: ["Tube", "Conditions", "Colour after 2 hours"], rows: [["A", "leaf, bright light", "purple"], ["B", "leaf, dark", "yellow"], ["C", "no leaf, bright light", "red"]] },
    parts: [
      { p: "(a)", q: "Explain the colour in tube A.", marks: 2, points: ["Photosynthesis is faster than respiration", "CO₂ is taken in, so its concentration falls"], model: "In bright light the leaf photosynthesises faster than it respires, so it uses up carbon dioxide and the indicator turns purple." },
      { p: "(b)", q: "Explain the colour in tube B.", marks: 2, points: ["Only respiration happens (no photosynthesis)", "CO₂ is released, so its concentration rises"], model: "In the dark there is only respiration, which releases carbon dioxide, so the indicator turns yellow." },
      { p: "(c)", q: "Explain the purpose of tube C.", marks: 1, points: ["Control – shows that the light alone does not change the indicator colour"], model: "It is a control to show that the leaf caused the colour changes." }
    ] },
  ["Explain why glucose is converted to starch for storage.", 2, ["Starch is insoluble", "So it does not affect osmosis (water potential) in cells"], "Starch is insoluble, so it does not draw water into cells by osmosis."],
  ["Explain how the palisade layer is adapted for photosynthesis.", 2, ["Near the upper surface so receives most light", "Cells packed with chloroplasts"], "Palisade cells are near the top of the leaf and packed with chloroplasts."],
  ["Explain why a farmer might burn paraffin in a greenhouse.", 2, ["Increases carbon dioxide concentration", "And temperature, so faster photosynthesis and growth"], "Burning paraffin releases carbon dioxide and heat, both of which speed up photosynthesis."],
  ["Explain why the upper epidermis of a leaf is transparent.", 1, ["To let light through to the palisade cells"], "So light can pass through to the photosynthesising cells."],
  ["Explain why the rate of photosynthesis is limited at night.", 1, ["No light (light is the limiting factor)"], "There is no light, so light is the limiting factor."]
]);

/* ---------------------------------------------------------------- 2(e) Human nutrition */
Q("ig-human-nutrition", [
  ["Give the functions of calcium, iron and vitamin D in the diet.", 3, ["Calcium: strong bones and teeth", "Iron: making haemoglobin (red blood cells)", "Vitamin D: absorbing calcium (bones)"], "Calcium for bones and teeth, iron for haemoglobin, vitamin D to help absorb calcium."],
  ["Give the sources and functions of vitamin A and vitamin C.", 2, ["Vitamin A: liver / carrots – good eyesight (night vision)", "Vitamin C: citrus fruit – healthy skin / gums (prevents scurvy)"], "Vitamin A (liver, carrots) for night vision; vitamin C (citrus fruit) for healthy skin and gums."],
  ["Explain how energy requirements vary with activity level, age and pregnancy.", 3, ["More active people need more energy", "Teenagers / growing children need more energy for growth", "Pregnant women need more energy for the growing fetus"], "Active people need more energy for muscles; growing teenagers need more for growth; pregnant women need more for the baby."],
  ["Name the structures of the alimentary canal in order.", 3, ["Mouth, oesophagus, stomach", "Small intestine (duodenum and ileum)", "Large intestine (colon, rectum), anus"], "Mouth, oesophagus, stomach, duodenum, ileum, colon, rectum, anus."],
  ["Describe peristalsis.", 2, ["Waves of muscle contraction", "Circular and longitudinal muscles push food along the gut"], "Waves of contraction of the gut wall muscles that push food along."],
  ["Name the enzyme that digests starch and where it is produced.", 2, ["Amylase", "Salivary glands and pancreas"], "Amylase, made in the salivary glands and pancreas."],
  ["Describe the digestion of starch to glucose.", 2, ["Amylase breaks starch to maltose", "Maltase breaks maltose to glucose"], "Amylase turns starch into maltose, and maltase turns maltose into glucose."],
  ["Name the enzymes that digest protein and fat, and their products.", 2, ["Protease (e.g. pepsin, trypsin): proteins → amino acids", "Lipase: lipids → fatty acids and glycerol"], "Proteases break proteins into amino acids; lipase breaks fats into fatty acids and glycerol."],
  ["Explain why bile is alkaline.", 1, ["To neutralise stomach acid (so pancreatic / intestinal enzymes work at their optimum pH)"], "Bile neutralises the acid from the stomach, giving the right pH for enzymes in the small intestine."],
  ["Where is bile made and stored?", 2, ["Made in the liver", "Stored in the gall bladder"], "Made in the liver and stored in the gall bladder."],
  ["Explain what is meant by absorption and assimilation.", 2, ["Absorption: movement of digested food molecules through the wall of the intestine into the blood", "Assimilation: movement of digested food into cells where it is used"], "Absorption is digested food passing into the blood; assimilation is cells using those molecules."],
  ["What happens in the large intestine (colon) and what is egestion?", 2, ["Water is absorbed in the colon", "Egestion: removal of undigested food (faeces) through the anus"], "Water is absorbed in the colon; egestion is passing out undigested food as faeces."],
  ["Explain why fats are absorbed into lacteals rather than capillaries.", 1, ["Fatty acids and glycerol recombine into fats that enter the lymph system via lacteals"], "Digested fats enter the lymph through the lacteals inside each villus."],
  { stem: "A student investigates the energy in a peanut by burning it under a boiling tube containing 20 g of water. The temperature rises from 21 °C to 46 °C. The peanut has a mass of 0.50 g.",
    parts: [
      { p: "(a)", q: "Calculate the energy released, using energy = mass of water × 4.2 × temperature rise.", marks: 2, points: ["20 × 4.2 × 25", "= 2100 J"], model: "20 × 4.2 × (46 − 21) = 2100 J" },
      { p: "(b)", q: "Calculate the energy per gram of peanut.", marks: 1, points: ["2100 ÷ 0.50 = 4200 J/g"], model: "2100 ÷ 0.50 = 4200 J/g" },
      { p: "(c)", q: "The true value is much higher. Give two reasons.", marks: 2, points: ["Heat lost to the air / heats the tube", "Peanut not completely burned / heat lost when moving the peanut"], model: "Much of the heat escapes to the air and the peanut may not burn completely." }
    ] },
  ["Explain why the stomach has hydrochloric acid.", 2, ["Kills bacteria in food", "Provides optimum (acid) pH for pepsin"], "The acid kills microbes and gives the low pH pepsin needs."],
  ["Explain how the pancreas helps digestion.", 2, ["Secretes pancreatic juice into the small intestine (duodenum)", "Containing amylase, protease and lipase"], "It releases amylase, protease and lipase into the duodenum."],
  ["Explain why a lack of iron in the diet causes tiredness.", 2, ["Iron is needed to make haemoglobin", "Less oxygen is carried to cells for respiration (anaemia)"], "Without iron, less haemoglobin is made, so less oxygen reaches the cells and less energy is released."],
  ["Explain the importance of dietary fibre.", 2, ["Provides bulk", "Helps peristalsis / prevents constipation"], "Fibre adds bulk so the gut muscles can push food along, preventing constipation."]
]);

/* ---------------------------------------------------------------- 2(f) Respiration */
Q("ig-respiration", [
  ["Write the word and balanced symbol equations for aerobic respiration.", 3, ["glucose + oxygen → carbon dioxide + water", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O", "Correct balancing"], "glucose + oxygen → carbon dioxide + water; C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O"],
  ["Write the word equation for anaerobic respiration in yeast and in muscles.", 2, ["Yeast: glucose → ethanol + carbon dioxide", "Muscles: glucose → lactic acid"], "Yeast: glucose → ethanol + carbon dioxide. Muscles: glucose → lactic acid."],
  ["What is ATP and why is it important?", 2, ["A molecule that provides / stores energy for cells", "Made during respiration and used for processes such as muscle contraction / active transport"], "ATP is the energy-carrying molecule made by respiration and used for cell processes."],
  ["Explain why anaerobic respiration releases less energy than aerobic respiration.", 1, ["Glucose is only partly broken down (energy remains in lactic acid / ethanol)"], "Glucose is not completely broken down, so less energy is released."],
  ["Explain why the breathing rate stays high after exercise has stopped.", 2, ["To repay the oxygen debt", "Oxygen needed to break down lactic acid"], "Extra oxygen is needed to break down the lactic acid built up during exercise."],
  ["Describe an experiment to investigate the effect of temperature on yeast respiration.", 4, ["Mix yeast and glucose solution in a test tube", "Place in water baths at different temperatures", "Count bubbles / measure volume of CO₂ in a set time (gas syringe)", "Keep yeast and glucose amounts the same"], "Put the same amount of yeast and glucose solution into tubes in water baths at different temperatures, and measure the volume of carbon dioxide produced in 5 minutes using a gas syringe."],
  ["Explain why yeast respires faster at 35 °C than at 15 °C but slower at 60 °C.", 3, ["At 35 °C enzymes work faster (more kinetic energy, more collisions)", "At 15 °C molecules move slowly, fewer collisions", "At 60 °C enzymes are denatured"], "Respiration is enzyme-controlled: at 35 °C molecules collide more often; at 15 °C slowly; at 60 °C the enzymes are denatured."],
  { stem: "A student uses a respirometer containing germinating peas and soda lime. A coloured liquid moves along a capillary tube.",
    parts: [
      { p: "(a)", q: "Explain why soda lime is used.", marks: 1, points: ["To absorb carbon dioxide (so changes in volume are due to oxygen uptake)"], model: "Soda lime absorbs carbon dioxide, so the liquid moves only because of oxygen being used." },
      { p: "(b)", q: "Explain why the liquid moves towards the peas.", marks: 2, points: ["Peas take in oxygen for respiration", "CO₂ is absorbed, so the volume / pressure of gas falls"], model: "The peas use oxygen for respiration and the carbon dioxide they release is absorbed, so the gas volume falls and the liquid moves towards them." },
      { p: "(c)", q: "Describe a suitable control.", marks: 1, points: ["Same set-up with dead (boiled) peas / glass beads of the same volume"], model: "An identical tube with boiled peas or glass beads." }
    ] },
  ["Explain why plants respire all the time but photosynthesise only in the light.", 2, ["Respiration releases energy needed by all living cells all the time", "Photosynthesis needs light energy"], "Cells always need energy, so they always respire, but photosynthesis needs light."],
  ["Give two uses of anaerobic respiration by microorganisms.", 2, ["Yeast in bread making (CO₂)", "Yeast in brewing (ethanol) / bacteria in yoghurt (lactic acid)"], "Bread making and brewing."],
  ["Name the site of aerobic respiration in cells.", 1, ["Mitochondria"], "Mitochondria."],
  ["Explain why muscle fatigue can occur during long periods of vigorous exercise.", 2, ["Lactic acid builds up", "From anaerobic respiration when not enough oxygen reaches the muscles"], "Not enough oxygen reaches the muscles, so they respire anaerobically and lactic acid builds up."],
  ["Explain why germinating seeds release heat.", 1, ["They respire rapidly, and respiration releases energy, some as heat"], "Germinating seeds respire quickly and some of the energy released is heat."],
  ["Explain why a thermos flask is used in the germinating seeds experiment.", 1, ["To insulate / reduce heat loss so temperature rise can be measured"], "It insulates the seeds so the heat they produce is not lost."],
  ["Explain why respiration is described as an exothermic process.", 1, ["It releases energy (some as heat)"], "It releases energy to the surroundings."],
  ["Compare the products of anaerobic respiration in plants and animals.", 2, ["Plants (and yeast): ethanol and carbon dioxide", "Animals: lactic acid only"], "Plants and yeast produce ethanol and carbon dioxide; animals produce only lactic acid."],
  ["Suggest why bread dough is left in a warm place to rise.", 2, ["Yeast respires faster at warm temperatures", "Producing more carbon dioxide to make the dough rise"], "Warmth speeds up yeast respiration, producing carbon dioxide that makes the dough rise."],
  ["Explain why the energy released by respiration is needed for growth.", 1, ["To build large molecules (proteins) / for cell division"], "Energy is needed to build proteins and other large molecules for new cells."]
]);

/* ---------------------------------------------------------------- 2(g) Gas exchange */
Q("ig-gas-exchange", [
  ["Explain how gas exchange in a leaf depends on photosynthesis and respiration.", 3, ["In bright light photosynthesis is faster than respiration: CO₂ taken in, O₂ released", "In darkness only respiration: O₂ taken in, CO₂ released", "At the compensation point there is no net gas exchange"], "In bright light leaves take in carbon dioxide and give out oxygen; in the dark they take in oxygen and give out carbon dioxide; at dawn and dusk the two balance."],
  ["Explain how guard cells control the opening of stomata.", 2, ["In light, guard cells take in water and become turgid", "They curve apart, opening the stoma (lose water and close in the dark / drought)"], "When guard cells take in water they become turgid and bend, opening the stoma; when they lose water they close it."],
  ["Name the structures of the human breathing system from the nose to the alveoli.", 3, ["Trachea", "Bronchi, bronchioles", "Alveoli (with ribs, intercostal muscles, diaphragm, pleural membranes)"], "Nose, trachea, bronchi, bronchioles, alveoli."],
  ["Describe the role of the intercostal muscles and diaphragm in inhalation.", 4, ["External intercostal muscles contract, ribs move up and out", "Diaphragm contracts and flattens", "Volume of thorax increases, pressure decreases", "Air moves into the lungs"], "The external intercostal muscles contract, raising the ribs, and the diaphragm contracts and flattens. The thorax volume increases, pressure falls, and air flows in."],
  ["Explain the role of the pleural membranes.", 1, ["Reduce friction as the lungs move / pleural fluid lubricates"], "They produce fluid that reduces friction as the lungs move."],
  ["Explain how the alveoli are adapted for gas exchange.", 4, ["Large surface area", "Thin walls (one cell thick) – short diffusion distance", "Good blood supply (many capillaries)", "Moist surface / ventilation maintains concentration gradient"], "Millions of alveoli give a large surface area; their walls are one cell thick; they have a rich blood supply; and breathing keeps the gradient steep."],
  ["Explain how smoking damages the cilia and goblet cells.", 2, ["Smoke paralyses / destroys cilia", "Goblet cells produce more mucus, which builds up (infections / bronchitis)"], "Smoke stops the cilia beating and causes extra mucus, which builds up and can cause bronchitis."],
  ["Explain how carbon monoxide in smoke affects the body.", 2, ["Combines with haemoglobin (irreversibly)", "Reduces the amount of oxygen carried by the blood"], "Carbon monoxide binds to haemoglobin, so red blood cells carry less oxygen."],
  ["Explain how smoking can cause lung cancer.", 1, ["Tar contains carcinogens that cause mutations / uncontrolled cell division"], "Carcinogens in tar cause mutations that lead to uncontrolled cell division."],
  { stem: "A student investigates the effect of exercise on breathing rate.", table: { head: ["Activity", "Breaths per minute"], rows: [["Rest", "12"], ["Walking", "18"], ["Jogging", "28"], ["Sprinting", "40"]] },
    parts: [
      { p: "(a)", q: "Calculate the percentage increase in breathing rate from rest to sprinting.", marks: 2, points: ["(40 − 12) ÷ 12 × 100", "= 233%"], model: "(40 − 12) ÷ 12 × 100 = 233%" },
      { p: "(b)", q: "Explain why breathing rate increases during exercise.", marks: 3, points: ["Muscles respire faster", "More oxygen needed", "More carbon dioxide removed"], model: "Muscle cells respire faster, needing more oxygen and producing more carbon dioxide, so breathing gets faster." },
      { p: "(c)", q: "Describe how the student should measure breathing rate.", marks: 2, points: ["Count breaths for one minute (or 30 s × 2)", "Immediately after the activity / repeat and find a mean"], model: "Count breaths for one minute straight after each activity, repeating to find a mean." }
    ] },
  ["Explain why the trachea is lined with ciliated cells.", 2, ["Mucus traps dust and pathogens", "Cilia move the mucus up away from the lungs"], "Mucus traps particles and microbes; cilia sweep it up out of the lungs."],
  ["Describe what happens during exhalation at rest.", 3, ["External intercostal muscles relax, ribs move down and in", "Diaphragm relaxes and domes up", "Volume decreases, pressure increases, air is forced out"], "The intercostal muscles and diaphragm relax, the thorax volume decreases, pressure rises and air is pushed out."],
  ["Explain why hydrogencarbonate indicator turns yellow when you breathe into it.", 1, ["Exhaled air contains more carbon dioxide, which makes it more acidic"], "Exhaled air has more carbon dioxide, which lowers the pH and turns the indicator yellow."],
  ["Explain why the leaf has air spaces between the spongy mesophyll cells.", 1, ["Allow gases to diffuse quickly to and from cells"], "So gases can diffuse easily to all the cells."],
  ["Explain why the rate of gas exchange in plants is lower at night.", 1, ["No photosynthesis; respiration alone is slower / stomata close"], "Without light there is no photosynthesis and stomata close, so less gas is exchanged."],
  ["Explain how exercise improves the efficiency of gas exchange in the long term.", 2, ["Stronger intercostal muscles and diaphragm / larger vital capacity", "More capillaries around alveoli"], "Regular exercise strengthens the breathing muscles and increases blood supply to the lungs."],
  ["Explain why emphysema reduces the ability to exercise.", 2, ["Alveoli walls break down, reducing surface area", "Less oxygen absorbed into the blood"], "Damaged alveoli reduce the surface area for gas exchange, so less oxygen reaches the muscles."],
  ["Explain why the alveoli are moist.", 1, ["Gases dissolve in the moisture before diffusing across"], "Oxygen dissolves in the moisture so it can diffuse into the blood."]
]);

})(window.SUBJECT.parts[1].sections);
