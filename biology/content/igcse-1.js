/* Biology – Edexcel International GCSE (4BI1). Section 1 and Section 2 (a)–(g). */
(function (secs) {
const G1 = "1 The nature and variety of living organisms", G2 = "2 Structure and functions in living organisms";

/* ---------------------------------------------------------------- 1 */
secs.push({
  id: "ig-variety", code: "1(a–b)", group: G1, icon: "🦠", title: "Living organisms and their variety",
  notes: [
    { h: "Characteristics of living things",
      p: ["All living organisms share eight characteristics. They:"],
      list: ["need **nutrition**", "**respire**", "**excrete** their waste", "**respond** to their surroundings", "**move**", "**control** their internal conditions", "**reproduce**", "**grow and develop**"],
      tip: "Memory trick: **MRS C GREN** – Movement, Respiration, Sensitivity (response), Control, Growth, Reproduction, Excretion, Nutrition." },
    { h: "Eukaryotes: plants, animals, fungi, protoctists",
      table: { head: ["Group", "Key features", "Examples"], rows: [
        ["**Plants**", "Multicellular; chloroplasts – photosynthesise; cellulose cell walls; store carbohydrate as starch or sucrose", "Maize (a cereal); peas and beans (legumes)"],
        ["**Animals**", "Multicellular; no chloroplasts or cell walls; nervous co-ordination; move from place to place; often store glycogen", "Humans; housefly; mosquito"],
        ["**Fungi**", "Can't photosynthesise; body is a **mycelium** of thread-like **hyphae** with many nuclei; cell walls of **chitin**; **saprotrophic** feeding (secrete enzymes onto food and absorb the products); may store glycogen", "Mucor (hyphae); yeast (single-celled)"],
        ["**Protoctists**", "Microscopic, single-celled; some animal-like, some plant-like", "Amoeba; Chlorella; Plasmodium (causes malaria)"]] } },
    { h: "Prokaryotes: bacteria",
      list: ["Microscopic, single-celled.", "Cell wall, cell membrane, cytoplasm and **plasmids** (small rings of DNA).", "**No nucleus** – a single **circular chromosome** of DNA.",
             "Most feed off other living or dead organisms; some photosynthesise.", "Examples: **Lactobacillus bulgaricus** (rod-shaped; makes yoghurt) and **Pneumococcus** (spherical; causes pneumonia)."] },
    { h: "Viruses and pathogens",
      p: ["A **pathogen** is an organism that causes disease. Pathogens can be **fungi, bacteria, protoctists or viruses**."],
      list: ["**Viruses** are **not living**. They are smaller than bacteria and can only reproduce **inside living cells** (they are parasites).",
             "No cell structure – just a **protein coat** around one type of nucleic acid (DNA or RNA).",
             "Examples: **tobacco mosaic virus** (discolours tobacco leaves by stopping chloroplasts forming), **influenza virus** (‘flu’), **HIV** (causes AIDS)."] }
  ],
  cards: [
    { q: "List the eight characteristics of living organisms.", a: "Nutrition, respiration, excretion, response, movement, control of internal conditions, reproduction, growth and development." },
    { q: "What are fungal cell walls made of?", a: "Chitin." },
    { q: "What is saprotrophic nutrition?", a: "Secreting digestive enzymes onto food outside the body and absorbing the products." },
    { q: "What is a mycelium?", a: "The body of a fungus, made of thread-like hyphae." },
    { q: "How do animals usually store carbohydrate?", a: "As glycogen." },
    { q: "How do plants store carbohydrate?", a: "As starch or sucrose." },
    { q: "Name a protoctist that causes disease.", a: "Plasmodium, which causes malaria." },
    { q: "Describe the DNA in a bacterial cell.", a: "A single circular chromosome (no nucleus), plus small rings called plasmids." },
    { q: "Name a bacterium used to make yoghurt.", a: "Lactobacillus bulgaricus." },
    { q: "Why are viruses not considered living?", a: "They have no cell structure and can only reproduce inside living cells." },
    { q: "What is a pathogen?", a: "An organism that causes disease." }
  ],
  quiz: [
    { q: "Which group has cell walls made of chitin?", options: ["Fungi", "Plants", "Bacteria", "Animals"], answer: 0, explain: "Plant cell walls are cellulose." },
    { q: "Which organism is a protoctist?", options: ["Amoeba", "Yeast", "Mucor", "Pneumococcus"], answer: 0, explain: "Yeast and Mucor are fungi; Pneumococcus is a bacterium." },
    { type: "match", q: "Match each organism to its group.", pairs: [["Mucor", "fungus"], ["Chlorella", "protoctist"], ["Lactobacillus", "bacterium"], ["Maize", "plant"]], explain: "Learn the specification's examples." },
    { q: "Which feature do bacteria have but plant cells don't?", options: ["Plasmids", "Cell wall", "Cytoplasm", "Cell membrane"], answer: 0, explain: "Bacteria also lack a nucleus." },
    { type: "tf", q: "Viruses can reproduce on their own outside cells.", answer: false, explain: "They can only reproduce inside living cells." },
    { q: "Which virus causes AIDS?", options: ["HIV", "Influenza", "Tobacco mosaic virus"], answer: 0, explain: "HIV attacks the immune system." },
    { q: "What disease does Plasmodium cause?", options: ["Malaria", "Pneumonia", "Flu", "AIDS"], answer: 0, explain: "It's spread by mosquitoes." },
    { q: "Which pathogen type is NOT a living organism?", options: ["Virus", "Bacterium", "Fungus", "Protoctist"], answer: 0, explain: "Viruses are particles, not cells." }
  ],
  exam: [
    { q: "Describe the features of fungi.", marks: 4,
      points: ["Cannot photosynthesise", "Body made of hyphae forming a mycelium (many nuclei)", "Cell walls made of chitin", "Saprotrophic nutrition – secrete enzymes onto food and absorb products", "May store carbohydrate as glycogen; some (yeast) are single-celled"],
      model: "Fungi cannot photosynthesise. Most have a body called a mycelium made of thread-like hyphae containing many nuclei, with cell walls of chitin. They feed saprotrophically, secreting digestive enzymes onto food and absorbing the products, and may store carbohydrate as glycogen. Some, like yeast, are single-celled." },
    { q: "Compare the structure of a bacterium with a virus.", marks: 4,
      points: ["Bacteria are cells (cell wall, membrane, cytoplasm); viruses have no cellular structure", "Bacteria have a circular chromosome and plasmids; viruses have DNA or RNA in a protein coat", "Viruses are much smaller", "Bacteria can reproduce by themselves; viruses only inside living cells"],
      model: "A bacterium is a living cell with a cell wall, membrane, cytoplasm, a circular chromosome and plasmids. A virus is much smaller, has no cell structure – just a protein coat around DNA or RNA – and can only reproduce inside living cells." }
  ],
  words: [
    { w: "protoctist", syl: "pro-toc-tist", say: "pro, tok, tist", def: "A single-celled eukaryotic organism, e.g. Amoeba." },
    { w: "eukaryotic", syl: "eu-kar-y-ot-ic", say: "you, karry, ot, ick", def: "Having cells with a nucleus." },
    { w: "prokaryotic", syl: "pro-kar-y-ot-ic", say: "pro, karry, ot, ick", def: "Having cells without a nucleus, like bacteria." },
    { w: "saprotrophic", syl: "sap-ro-troph-ic", say: "sap, roe, troff, ick", def: "Feeding by digesting food outside the body." },
    { w: "pathogen", syl: "path-o-gen", say: "path, uh, jen", def: "An organism that causes disease." }
  ]
});

/* ---------------------------------------------------------------- 2 */
secs.push({
  id: "ig-cells", code: "2(a–b)", group: G2, icon: "🔬", title: "Levels of organisation and cell structure",
  notes: [
    { h: "Levels of organisation",
      p: ["**Organelles** (parts of a cell) → **cells** → **tissues** → **organs** → **organ systems** → organism."],
      diagram: "levels" },
    { h: "Cell structures and their functions",
      diagram: "cells",
      table: { head: ["Structure", "Function", "Plant", "Animal"], rows: [
        ["Nucleus", "Contains genetic material; controls the cell", "✓", "✓"], ["Cytoplasm", "Where most chemical reactions happen", "✓", "✓"],
        ["Cell membrane", "Controls what enters and leaves", "✓", "✓"], ["Mitochondria", "Aerobic respiration", "✓", "✓"],
        ["**Ribosomes**", "Make proteins (protein synthesis)", "✓", "✓"], ["Cell wall (cellulose)", "Strengthens and supports", "✓", "✗"],
        ["Chloroplasts", "Photosynthesis", "✓ (green parts)", "✗"], ["Large permanent vacuole", "Contains cell sap; keeps the cell firm", "✓", "✗"]] } },
    { h: "Cell differentiation", badge: "Paper 2",
      p: ["**Differentiation** is when a cell becomes **specialised** for a particular job – for example, a nerve cell or a red blood cell. As an organism develops, its cells differentiate so they can form different tissues and organs."] },
    { h: "Stem cells in medicine", badge: "Paper 2",
      p: ["**Stem cells** are **unspecialised** cells that can divide and differentiate into other cell types. They are found in embryos and in some adult tissues such as bone marrow."],
      table: { head: ["Advantages", "Disadvantages"], rows: [
        ["Could replace damaged cells, e.g. to treat diabetes, paralysis or Parkinson's disease", "Ethical objections to using embryos"],
        ["Could grow new tissues or organs for transplants", "Risk of the cells dividing uncontrollably (cancer)"],
        ["Embryonic stem cells can become almost any cell type", "Risk of rejection or infection; treatments are still being developed"]] } }
  ],
  cards: [
    { q: "List the levels of organisation from smallest to largest.", a: "Organelles → cells → tissues → organs → organ systems." },
    { q: "What do ribosomes do?", a: "Make proteins." },
    { q: "Which structures are found in plant cells but not animal cells?", a: "Cellulose cell wall, chloroplasts and a large permanent vacuole." },
    { q: "Where does aerobic respiration happen?", a: "In the mitochondria." },
    { q: "What is cell differentiation?", a: "A cell becoming specialised for a particular function." },
    { q: "What are stem cells?", a: "Unspecialised cells that can divide and differentiate into other types of cell." },
    { q: "Give one advantage of using stem cells in medicine.", a: "They could replace damaged cells or tissues, e.g. to treat paralysis or diabetes." },
    { q: "Give one disadvantage of using stem cells in medicine.", a: "Ethical objections to using embryos, or the risk of cancer or rejection." }
  ],
  quiz: [
    { q: "Which organelle makes proteins?", options: ["Ribosome", "Mitochondrion", "Nucleus", "Vacuole"], answer: 0, explain: "Ribosomes are found in the cytoplasm." },
    { q: "Which of these is an organ?", options: ["The heart", "Muscle tissue", "A red blood cell", "The circulatory system"], answer: 0, explain: "Organs are made of several tissues." },
    { type: "match", q: "Match each structure to its function.", pairs: [["Ribosome", "protein synthesis"], ["Mitochondrion", "aerobic respiration"], ["Chloroplast", "photosynthesis"], ["Cell wall", "strength and support"]], explain: "Know all eight structures in the specification." },
    { type: "tf", q: "Animal cells have a cellulose cell wall.", answer: false, explain: "Only plant cells have a cellulose cell wall." },
    { q: "What are stem cells?", options: ["Unspecialised cells that can differentiate", "Cells in plant stems only", "Dead cells"], answer: 0, explain: "Found in embryos and some adult tissues." },
    { q: "Which is an ethical concern about stem cells?", options: ["Using human embryos", "They are too small", "They don't divide"], answer: 0, explain: "Some people believe embryos should not be used." },
    { q: "What is differentiation?", options: ["A cell becoming specialised", "A cell dying", "A cell dividing by meiosis"], answer: 0, explain: "E.g. becoming a nerve cell." },
    { q: "Where in the cell are most chemical reactions carried out?", options: ["Cytoplasm", "Cell wall", "Vacuole"], answer: 0, explain: "Enzymes in the cytoplasm control them." }
  ],
  exam: [
    { q: "Explain why cell differentiation is important in the development of a multicellular organism.", marks: 2,
      points: ["Cells become specialised for different functions", "So they can form different tissues and organs that carry out different jobs efficiently"],
      model: "Differentiation lets cells become specialised for particular functions, so they can form the different tissues and organs the organism needs, each doing its job efficiently." },
    { q: "Evaluate the use of embryonic stem cells in medicine.", marks: 4,
      points: ["Can differentiate into almost any cell type", "Could treat diseases such as diabetes or paralysis / replace damaged tissue", "Ethical objections to destroying embryos", "Risks such as cancer (uncontrolled division) or rejection"],
      model: "Embryonic stem cells can become almost any type of cell, so they could replace damaged tissue and treat conditions like diabetes or paralysis. However, some people object to using embryos, and there are risks: the cells may divide uncontrollably and cause cancer, or be rejected." }
  ],
  words: [
    { w: "organelle", syl: "or-gan-elle", say: "or, gun, ell", def: "A structure inside a cell, e.g. a mitochondrion." },
    { w: "ribosome", syl: "ri-bo-some", say: "rye, buh, sohm", def: "Makes proteins." },
    { w: "differentiation", syl: "dif-fer-en-ti-a-tion", say: "diff, uh, ren, shee, ay, shun", def: "A cell becoming specialised." },
    { w: "specialised", syl: "spe-cial-ised", say: "spesh, ul, ized", def: "Adapted for a particular job." },
    { w: "cellulose", syl: "cel-lu-lose", say: "sell, you, lohs", def: "The material plant cell walls are made of." }
  ]
});

/* ---------------------------------------------------------------- 3 */
secs.push({
  id: "ig-molecules", code: "2(c)", group: G2, icon: "🧩", title: "Biological molecules and enzymes",
  notes: [
    { h: "Elements and building blocks",
      table: { head: ["Molecule", "Elements", "Made from"], rows: [
        ["Carbohydrates", "C, H, O", "Simple sugars (e.g. glucose) → starch (plants) and glycogen (animals)"],
        ["Proteins", "C, H, O, N (sometimes S)", "Amino acids"], ["Lipids (fats and oils)", "C, H, O", "Fatty acids and glycerol"]] } },
    { h: "Food tests", badge: "Practical",
      table: { head: ["Test for", "Method", "Positive result"], rows: [
        ["Glucose", "Benedict's solution, heat in a water bath", "Blue → green/yellow/orange/brick red"], ["Starch", "Iodine solution", "Orange-brown → blue-black"],
        ["Protein", "Biuret solution", "Blue → purple"], ["Fat", "Shake with ethanol, then pour into water", "Cloudy white emulsion"]] } },
    { h: "Enzymes",
      diagram: "enzyme",
      list: ["**Enzymes** are proteins that act as **biological catalysts** – they speed up metabolic reactions without being used up.",
             "Each enzyme has an **active site** with a specific shape that fits its **substrate** (‘lock and key’).",
             "**Temperature**: activity increases up to the **optimum** (about 37 °C for human enzymes) because molecules collide more often. Above it, the active site changes shape – the enzyme is **denatured** and the substrate no longer fits.",
             "**pH**: each enzyme has an optimum pH (e.g. stomach protease ≈ pH 2). Too far from it, the active site changes shape and the enzyme stops working."] },
    { h: "Investigating temperature", badge: "Practical",
      list: ["Mix **amylase** and **starch** solution in water baths at different temperatures.", "Every 30 seconds, take a drop and add it to **iodine** on a spotting tile.",
             "Record the time until the iodine stays orange-brown (all starch digested). The fastest time is near the optimum temperature.", "Keep the volumes, concentrations and pH the same."] },
    { h: "Investigating pH", badge: "Practical · Paper 2",
      p: ["Use the same method, but keep the temperature constant and add **buffer solutions** of different pH to the amylase and starch mixture."] }
  ],
  cards: [
    { q: "Which elements are found in proteins?", a: "Carbon, hydrogen, oxygen and nitrogen (sometimes sulfur)." },
    { q: "What is starch made of?", a: "Many simple sugars (glucose) joined together." },
    { q: "What are proteins made of?", a: "Amino acids." },
    { q: "What are lipids made of?", a: "Fatty acids and glycerol." },
    { q: "What is an enzyme?", a: "A protein that acts as a biological catalyst." },
    { q: "What is the active site?", a: "The part of an enzyme where the substrate fits." },
    { q: "What does denatured mean?", a: "The active site has changed shape, so the substrate no longer fits and the enzyme no longer works." },
    { q: "Why does enzyme activity increase as temperature rises towards the optimum?", a: "Molecules move faster and collide more often." },
    { q: "How do you show starch has been digested in the amylase practical?", a: "Iodine stays orange-brown instead of turning blue-black." },
    { q: "How do you vary pH in an enzyme experiment?", a: "Use buffer solutions." }
  ],
  quiz: [
    { q: "Which molecule contains nitrogen?", options: ["Protein", "Starch", "Glucose", "Lipid"], answer: 0, explain: "Carbohydrates and lipids contain only C, H and O." },
    { q: "What do animals store glucose as?", options: ["Glycogen", "Starch", "Cellulose", "Sucrose"], answer: 0, explain: "Plants store it as starch." },
    { type: "match", q: "Match each test to its positive result.", pairs: [["Benedict's", "brick red"], ["Iodine", "blue-black"], ["Biuret", "purple"], ["Ethanol emulsion", "cloudy white"]], explain: "Benedict's needs heating." },
    { q: "What happens to an enzyme at very high temperatures?", options: ["It is denatured – the active site changes shape", "It works faster forever", "It turns into fat"], answer: 0, explain: "Denaturing usually can't be reversed." },
    { type: "tf", q: "Enzymes are used up in the reactions they catalyse.", answer: false, explain: "They are catalysts, so they can be used again." },
    { q: "What is the optimum temperature for most human enzymes?", options: ["About 37 °C", "About 0 °C", "About 100 °C", "About 60 °C"], answer: 0, explain: "Body temperature." },
    { q: "Why does an enzyme only work on one substrate?", options: ["Only that substrate fits the active site", "It is too small", "It only lives in one organ"], answer: 0, explain: "The lock and key model." },
    { q: "In the amylase experiment, what does a faster time to digest starch show?", options: ["Higher enzyme activity", "Lower enzyme activity", "Denatured enzyme"], answer: 0, explain: "Shorter time = faster rate." }
  ],
  exam: [
    { q: "Explain why the rate of an enzyme-controlled reaction decreases above the optimum temperature.", marks: 3,
      points: ["The enzyme is denatured", "The shape of the active site changes", "The substrate no longer fits, so fewer enzyme–substrate complexes form"],
      model: "Above the optimum, the bonds holding the enzyme in shape break, so it is denatured. The active site changes shape and the substrate can no longer fit, so the rate falls." },
    { q: "Describe an experiment to find the effect of temperature on the activity of amylase.", marks: 5,
      points: ["Mix amylase and starch in a test tube in a water bath at a set temperature", "Take samples at regular intervals (e.g. every 30 s)", "Add each to iodine on a spotting tile", "Record the time when iodine no longer turns blue-black", "Repeat at different temperatures, keeping volumes/concentrations/pH the same"],
      model: "Put starch and amylase solutions in separate tubes in a water bath at 20 °C, then mix them. Every 30 seconds put a drop into iodine on a spotting tile. Record the time when the iodine stays orange-brown. Repeat at other temperatures, keeping the volumes, concentrations and pH the same. The shortest time shows the optimum temperature." }
  ],
  words: [
    { w: "enzyme", syl: "en-zyme", say: "en, zime", def: "A biological catalyst." },
    { w: "substrate", syl: "sub-strate", say: "sub, strate", def: "The molecule an enzyme acts on." },
    { w: "denatured", syl: "de-na-tured", say: "dee, nay, churd", def: "An enzyme whose active site has changed shape." },
    { w: "glycogen", syl: "gly-co-gen", say: "gly, kuh, jen", def: "The carbohydrate stored by animals." },
    { w: "optimum", syl: "op-ti-mum", say: "op, tih, mum", def: "The best condition, e.g. optimum temperature." }
  ]
});

/* ---------------------------------------------------------------- 4 */
secs.push({
  id: "ig-transport-cells", code: "2(d)", group: G2, icon: "↔️", title: "Movement into and out of cells",
  notes: [
    { h: "Three processes",
      table: { head: ["Process", "What moves", "Direction", "Energy?"], rows: [
        ["**Diffusion**", "Particles of a gas or dissolved substance", "High → low concentration", "No (passive)"],
        ["**Osmosis**", "**Water**, through a partially permeable membrane", "Dilute solution (high water potential) → concentrated solution", "No (passive)"],
        ["**Active transport**", "Substances such as mineral ions", "**Low → high** concentration (against the gradient)", "**Yes** – from respiration"]] } },
    { h: "Factors affecting the rate",
      list: ["**Surface area to volume ratio** – a larger ratio means faster exchange. Small cells have a large ratio.", "**Distance** – shorter distance = faster.",
             "**Temperature** – higher temperature = particles move faster = faster.", "**Concentration gradient** – a steeper difference = faster."] },
    { h: "Osmosis in cells",
      list: ["**Animal cells** in pure water gain water and may **burst**; in a concentrated solution they lose water and **shrivel**.",
             "**Plant cells** in water become **turgid** (firm) – the cell wall stops them bursting. In a concentrated solution they lose water and become **flaccid**, and the membrane may pull away from the wall (**plasmolysis**)."] },
    { h: "Practicals", badge: "Practical",
      list: ["**Non-living**: put **Visking tubing** (partially permeable) containing sugar solution into water and watch the level rise up a tube; or watch coloured dye diffuse into agar cubes of different sizes.",
             "**Living**: put cylinders of **potato** into sugar solutions of different concentrations. Measure the **percentage change in mass** after a set time. Mass increases in dilute solutions and decreases in concentrated ones."],
      eq: ["% change in mass = (final mass − starting mass) ÷ starting mass × 100"] }
  ],
  cards: [
    { q: "What is diffusion?", a: "The net movement of particles from a high to a low concentration." },
    { q: "What is osmosis?", a: "The movement of water from a dilute to a more concentrated solution through a partially permeable membrane." },
    { q: "What is active transport?", a: "Movement of substances from low to high concentration, using energy from respiration." },
    { q: "Name four factors that affect the rate of diffusion.", a: "Surface area to volume ratio, distance, temperature, concentration gradient." },
    { q: "What happens to a plant cell in pure water?", a: "It gains water by osmosis and becomes turgid." },
    { q: "What happens to a red blood cell in pure water?", a: "It gains water by osmosis and may burst." },
    { q: "What is plasmolysis?", a: "When a plant cell loses so much water that its membrane pulls away from the cell wall." },
    { q: "How do you calculate percentage change in mass?", a: "(final − starting mass) ÷ starting mass × 100." }
  ],
  quiz: [
    { q: "Which process needs energy from respiration?", options: ["Active transport", "Diffusion", "Osmosis"], answer: 0, explain: "It moves substances against the concentration gradient." },
    { q: "Osmosis is the movement of…", options: ["water", "glucose", "oxygen", "ions"], answer: 0, explain: "Through a partially permeable membrane." },
    { type: "match", q: "Match each process to its description.", pairs: [["Diffusion", "high to low, any particle"], ["Osmosis", "water through a membrane"], ["Active transport", "low to high, uses energy"]], explain: "Only active transport needs energy." },
    { q: "A potato cylinder goes from 2.0 g to 2.5 g. What is the percentage change?", options: ["+25%", "+20%", "+0.5%", "−25%"], answer: 0, explain: "0.5 ÷ 2.0 × 100 = 25%." },
    { type: "tf", q: "Small cells have a larger surface area to volume ratio than large cells.", answer: true, explain: "That's why single-celled organisms can rely on diffusion." },
    { q: "Why don't plant cells burst in pure water?", options: ["The cell wall stops them", "They have no vacuole", "They don't take in water"], answer: 0, explain: "They become turgid instead." },
    { q: "Which change would speed up diffusion?", options: ["Increasing the temperature", "Increasing the distance", "Reducing the concentration gradient"], answer: 0, explain: "Particles move faster." },
    { q: "How do root hair cells take up mineral ions from dilute soil water?", options: ["Active transport", "Osmosis", "Diffusion only"], answer: 0, explain: "The concentration is higher inside the cell." }
  ],
  exam: [
    { q: "Potato cylinders were placed in sugar solutions of different concentrations for 24 hours. Explain why the cylinders in the most concentrated solution lost mass.", marks: 3,
      points: ["The solution was more concentrated than the potato cells (lower water potential)", "Water moved out of the cells by osmosis", "Through partially permeable membranes, so mass decreased"],
      model: "The sugar solution was more concentrated than the cytoplasm of the potato cells, so water moved out of the cells by osmosis through their partially permeable membranes. The cylinders lost water and so lost mass." },
    { q: "Explain why a single-celled organism can rely on diffusion, but a large multicellular organism cannot.", marks: 3,
      points: ["Single-celled organism has a large surface area to volume ratio", "Short diffusion distance to all parts", "Large organism: small ratio and long distances, so diffusion is too slow – it needs a transport system"],
      model: "A single-celled organism has a large surface area to volume ratio and short diffusion distances, so diffusion supplies it quickly enough. A large organism has a small surface area to volume ratio and cells far from the surface, so diffusion would be too slow; it needs a transport system." }
  ],
  words: [
    { w: "osmosis", syl: "os-mo-sis", say: "oz, moe, sis", def: "Movement of water through a partially permeable membrane." },
    { w: "permeable", syl: "per-me-a-ble", say: "per, mee, uh, bul", def: "Lets substances pass through." },
    { w: "concentration", syl: "con-cen-tra-tion", say: "con, sen, tray, shun", def: "How much substance is dissolved in a certain volume." },
    { w: "turgid", syl: "tur-gid", say: "tur, jid", def: "Swollen and firm with water." },
    { w: "plasmolysis", syl: "plas-mol-y-sis", say: "plaz, mol, ih, sis", def: "When a plant cell's membrane pulls away from the wall." }
  ]
});

/* ---------------------------------------------------------------- 5 */
secs.push({
  id: "ig-plant-nutrition", code: "2(e)", group: G2, icon: "🌿", title: "Nutrition in plants (photosynthesis)",
  notes: [
    { h: "Photosynthesis",
      p: ["Photosynthesis converts **light energy** into **chemical energy** stored in glucose."],
      eq: ["carbon dioxide + water → glucose + oxygen", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"],
      say: "Photosynthesis converts light energy into chemical energy stored in glucose. Carbon dioxide plus water goes to glucose plus oxygen. 6 C O 2 plus 6 H 2 O goes to C 6 H 12 O 6 plus 6 O 2. Light energy is absorbed by chlorophyll." },
    { h: "Limiting factors",
      diagram: "limiting",
      list: ["Increasing **light intensity**, **carbon dioxide concentration** or **temperature** increases the rate – until another factor becomes **limiting**.",
             "Above the optimum temperature the enzymes that control photosynthesis are denatured and the rate falls."] },
    { h: "Leaf structure",
      table: { head: ["Feature", "Adaptation"], rows: [
        ["Broad, flat shape", "Large surface area to absorb light"], ["Thin", "Short diffusion distance for gases"], ["Waxy cuticle", "Reduces water loss; transparent to let light through"],
        ["Palisade mesophyll", "Tall cells packed with chloroplasts, near the top for most light"], ["Spongy mesophyll", "Air spaces let gases diffuse"],
        ["Stomata and guard cells", "Let CO₂ in and O₂ out; can close to reduce water loss"], ["Veins (xylem and phloem)", "Bring water; take away sugars"]] } },
    { h: "Mineral ions",
      list: ["**Magnesium ions** – needed to make **chlorophyll**. Lack causes yellow leaves.", "**Nitrate ions** – needed to make **amino acids** (and so proteins). Lack causes poor growth."] },
    { h: "Investigating photosynthesis", badge: "Practical",
      list: ["**Oxygen from a water plant**: count bubbles from pondweed (or collect the gas) with a lamp at different distances.",
             "**Starch test**: destarch the plant (48 hours in the dark), then test a leaf for starch with iodine after boiling in water and decolourising in hot ethanol.",
             "**Light needed**: cover part of a leaf with foil – only the uncovered part makes starch.",
             "**Chlorophyll needed**: a variegated leaf only makes starch in the green parts.",
             "**CO₂ needed**: enclose a leaf with soda lime (absorbs CO₂) – no starch is made."] }
  ],
  cards: [
    { q: "Give the balanced equation for photosynthesis.", a: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" },
    { q: "What energy change happens in photosynthesis?", a: "Light energy → chemical energy (in glucose)." },
    { q: "Name three factors that limit the rate of photosynthesis.", a: "Light intensity, carbon dioxide concentration, temperature." },
    { q: "Why are palisade cells near the top of the leaf?", a: "To absorb the most light; they are packed with chloroplasts." },
    { q: "What is the waxy cuticle for?", a: "To reduce water loss." },
    { q: "What are magnesium ions needed for?", a: "Making chlorophyll." },
    { q: "What are nitrate ions needed for?", a: "Making amino acids (proteins)." },
    { q: "How do you destarch a plant?", a: "Keep it in the dark for about 48 hours." },
    { q: "How can you show CO₂ is needed for photosynthesis?", a: "Enclose a leaf with soda lime (absorbs CO₂); it makes no starch." }
  ],
  quiz: [
    { q: "What is the formula of glucose?", options: ["C₆H₁₂O₆", "CO₂", "H₂O", "C₂H₅OH"], answer: 0, optSay: ["C 6 H 12 O 6", "C O 2", "H 2 O", "C 2 H 5 O H"], explain: "Six carbons, twelve hydrogens, six oxygens." },
    { q: "Which tissue in the leaf has the most chloroplasts?", options: ["Palisade mesophyll", "Spongy mesophyll", "Epidermis", "Xylem"], answer: 0, explain: "Tall, tightly packed cells near the top." },
    { type: "match", q: "Match each leaf feature to its job.", pairs: [["Stomata", "gas exchange"], ["Waxy cuticle", "reduces water loss"], ["Spongy mesophyll", "air spaces for diffusion"], ["Xylem", "brings water"]], explain: "Leaf structure links to function." },
    { q: "On a graph of rate against light intensity, the line levels off. Why?", options: ["Another factor, such as CO₂, is now limiting", "The plant has died", "Light no longer reaches the leaf"], answer: 0, explain: "Adding more light makes no difference." },
    { type: "tf", q: "A plant lacking magnesium will have yellow leaves.", answer: true, explain: "It can't make enough chlorophyll." },
    { q: "Why is a variegated leaf used?", options: ["To show chlorophyll is needed", "To show light is needed", "To show CO₂ is needed"], answer: 0, explain: "Only the green parts turn blue-black with iodine." },
    { q: "What is soda lime used for?", options: ["Absorbing carbon dioxide", "Adding carbon dioxide", "Testing for starch"], answer: 0, explain: "It removes CO₂ from the air around the leaf." },
    { q: "Why does the rate fall at high temperatures?", options: ["Enzymes are denatured", "There's too much light", "Stomata open"], answer: 0, explain: "Photosynthesis is controlled by enzymes." }
  ],
  exam: [
    { q: "Describe an experiment to show that light is needed for photosynthesis.", marks: 4,
      points: ["Destarch the plant by keeping it in the dark for 48 hours", "Cover part of a leaf with foil and leave in light", "Test the leaf for starch: boil, ethanol, iodine", "Only uncovered part turns blue-black – starch made only where there was light"],
      model: "Keep a plant in the dark for 48 hours to destarch it. Cover part of a leaf with foil and place the plant in bright light for several hours. Then test the leaf for starch: boil it, decolourise it in hot ethanol, rinse it and add iodine. Only the uncovered part turns blue-black, showing starch was made only where light reached." },
    { q: "Explain how the leaf is adapted for photosynthesis.", marks: 4,
      points: ["Large surface area to absorb light", "Thin for short diffusion distance", "Palisade cells with many chloroplasts near the upper surface", "Stomata and air spaces for CO₂ to diffuse in", "Xylem brings water"],
      model: "Leaves are broad and flat to absorb lots of light, and thin so CO₂ diffuses a short distance. Palisade cells near the top are packed with chloroplasts. Stomata and air spaces in the spongy layer let CO₂ in, and xylem in the veins brings water." }
  ],
  words: [
    { w: "photosynthesis", syl: "pho-to-syn-the-sis", say: "foe, toe, sin, thuh, sis", def: "Making glucose using light energy." },
    { w: "mesophyll", syl: "mes-o-phyll", say: "mez, oh, fill", def: "The middle tissue layers of a leaf." },
    { w: "chlorophyll", syl: "chlo-ro-phyll", say: "klor, uh, fill", def: "The green pigment that absorbs light." },
    { w: "cuticle", syl: "cu-ti-cle", say: "cue, tih, kul", def: "The waxy layer on a leaf." },
    { w: "limiting", syl: "lim-it-ing", say: "lim, it, ing", def: "As in limiting factor – the thing in short supply." }
  ]
});

/* ---------------------------------------------------------------- 6 */
secs.push({
  id: "ig-human-nutrition", code: "2(e)", group: G2, icon: "🍽️", title: "Human nutrition and digestion",
  notes: [
    { h: "A balanced diet",
      table: { head: ["Component", "Source", "Function"], rows: [
        ["Carbohydrate", "Bread, rice, pasta", "Energy"], ["Protein", "Meat, fish, eggs, beans", "Growth and repair"], ["Lipid", "Butter, oil, nuts", "Energy store; insulation"],
        ["Vitamin A", "Liver, carrots", "Healthy eyes (night vision) and skin"], ["Vitamin C", "Citrus fruits", "Healthy skin and gums; lack causes scurvy"],
        ["Vitamin D", "Oily fish, eggs; skin in sunlight", "Absorbing calcium; strong bones; lack causes rickets"],
        ["Calcium", "Milk, cheese", "Strong bones and teeth"], ["Iron", "Red meat, spinach", "Making haemoglobin; lack causes anaemia"],
        ["Water", "Drinks, food", "Needed for all chemical reactions"], ["Dietary fibre", "Vegetables, wholemeal bread", "Helps peristalsis; prevents constipation"]] },
      p2: ["**Energy requirements** are higher for more **active** people, change with **age** (teenagers growing fast need more), and increase in **pregnancy**."] },
    { h: "The alimentary canal",
      diagram: "digestion",
      list: ["The small intestine has two parts: the **duodenum** (digestion continues) and the **ileum** (absorption).", "The large intestine is the **colon** (water absorbed) and the **rectum** (faeces stored).",
             "The **pancreas** releases enzymes into the duodenum.", "Food is pushed along by **peristalsis** – waves of muscle contraction in the gut wall."] },
    { h: "Digestive enzymes",
      table: { head: ["Food", "Enzyme(s)", "Product"], rows: [["Starch", "Amylase → maltose, then maltase", "Glucose"], ["Protein", "Proteases", "Amino acids"], ["Lipids", "Lipases", "Fatty acids and glycerol"]] } },
    { h: "Bile",
      list: ["Made in the **liver**, stored in the **gall bladder**, released into the duodenum.", "It **neutralises stomach acid** (it is alkaline), giving the best pH for enzymes in the small intestine.",
             "It **emulsifies** lipids – breaks them into small droplets, giving a larger surface area for lipase."] },
    { h: "Absorption in the small intestine",
      list: ["The ileum is very **long**, and lined with millions of **villi** (and microvilli), giving a huge **surface area**.", "Villi have walls **one cell thick** – short diffusion distance.",
             "A dense network of **capillaries** absorbs glucose and amino acids and keeps a steep concentration gradient.", "A **lacteal** in each villus absorbs fatty acids and glycerol."] },
    { h: "Energy in food", badge: "Practical · Paper 2",
      list: ["Weigh a food sample (e.g. a crisp), set it alight and hold it under a boiling tube containing a known volume of water.", "Measure the temperature rise.",
             "Energy (J) = mass of water (g) × 4.2 × temperature rise (°C). Divide by the mass of food to get J per gram.", "The result is usually too low because heat is lost to the air."] }
  ],
  cards: [
    { q: "What is the function of vitamin D?", a: "Helps absorb calcium for strong bones; lack causes rickets." },
    { q: "Why do we need iron?", a: "To make haemoglobin; lack causes anaemia." },
    { q: "What is peristalsis?", a: "Waves of muscle contraction that push food along the gut." },
    { q: "Which enzymes digest starch to glucose?", a: "Amylase (starch → maltose) and maltase (maltose → glucose)." },
    { q: "Where is bile made and stored?", a: "Made in the liver, stored in the gall bladder." },
    { q: "Give two functions of bile.", a: "Neutralises stomach acid and emulsifies lipids." },
    { q: "Name the two parts of the small intestine.", a: "Duodenum and ileum." },
    { q: "How are villi adapted for absorption?", a: "Large surface area (microvilli), thin walls, good blood supply, lacteal for fats." },
    { q: "Why do pregnant women need more energy?", a: "To support the growth of the baby." },
    { q: "How do you calculate energy released by a burning food sample?", a: "Mass of water × 4.2 × temperature rise." }
  ],
  quiz: [
    { q: "Which vitamin deficiency causes scurvy?", options: ["Vitamin C", "Vitamin A", "Vitamin D", "Iron"], answer: 0, explain: "Found in citrus fruits." },
    { type: "match", q: "Match each nutrient to its function.", pairs: [["Vitamin A", "night vision"], ["Calcium", "strong bones"], ["Fibre", "prevents constipation"], ["Protein", "growth and repair"]], explain: "Learn sources and functions for the specification list." },
    { q: "What does emulsification of fats do?", options: ["Increases the surface area for lipase", "Turns fat into glucose", "Neutralises fat"], answer: 0, explain: "Bile breaks fat into small droplets." },
    { q: "Where is water absorbed?", options: ["Colon", "Stomach", "Duodenum", "Oesophagus"], answer: 0, explain: "The colon is part of the large intestine." },
    { type: "tf", q: "Bile is an enzyme.", answer: false, explain: "Bile emulsifies fats but isn't an enzyme." },
    { q: "Which enzyme converts maltose to glucose?", options: ["Maltase", "Amylase", "Lipase", "Protease"], answer: 0, explain: "Amylase makes maltose; maltase finishes the job." },
    { q: "10 cm³ of water warms by 20 °C when 0.5 g of food burns. How much energy is released?", options: ["840 J", "200 J", "420 J", "84 J"], answer: 0, explain: "10 × 4.2 × 20 = 840 J." },
    { q: "Which organ releases digestive enzymes into the duodenum?", options: ["Pancreas", "Liver", "Gall bladder", "Colon"], answer: 0, explain: "The liver makes bile." }
  ],
  exam: [
    { q: "Explain how the small intestine is adapted for the absorption of digested food.", marks: 4,
      points: ["Very long / villi and microvilli give a large surface area", "Walls of villi are one cell thick – short diffusion distance", "Rich capillary network removes products, maintaining a concentration gradient", "Lacteals absorb fatty acids and glycerol"],
      model: "The ileum is long and lined with villi and microvilli, giving a huge surface area. The villi walls are one cell thick, so the diffusion distance is short. A dense network of capillaries carries away glucose and amino acids, keeping a steep concentration gradient, and lacteals absorb fatty acids and glycerol." },
    { q: "Describe the role of bile in digestion.", marks: 3,
      points: ["Made in the liver, stored in the gall bladder", "Neutralises stomach acid – gives a suitable pH for enzymes in the small intestine", "Emulsifies lipids, increasing surface area for lipase"],
      model: "Bile is made in the liver and stored in the gall bladder. It is alkaline, so it neutralises stomach acid, giving the right pH for enzymes in the small intestine. It also emulsifies fats into small droplets, increasing the surface area for lipase to act on." }
  ],
  words: [
    { w: "peristalsis", syl: "per-i-stal-sis", say: "perr, ih, stal, sis", def: "Muscle waves that push food through the gut." },
    { w: "duodenum", syl: "du-o-de-num", say: "dew, oh, dee, num", def: "The first part of the small intestine." },
    { w: "emulsify", syl: "e-mul-si-fy", say: "ee, mul, sih, fye", def: "To break fat into tiny droplets." },
    { w: "villi", syl: "vil-li", say: "vil, eye", def: "Finger-like projections in the small intestine." },
    { w: "pancreas", syl: "pan-cre-as", say: "pan, kree, us", def: "Organ that makes digestive enzymes and insulin." }
  ]
});

/* ---------------------------------------------------------------- 7 */
secs.push({
  id: "ig-respiration", code: "2(f)", group: G2, icon: "⚡", title: "Respiration",
  notes: [
    { h: "Respiration and ATP",
      p: ["**Respiration** is a series of chemical reactions in cells that releases energy from glucose. The energy is used to make **ATP**, which **provides energy for cells** – for muscle contraction, building molecules, active transport and more."] },
    { h: "Aerobic respiration",
      eq: ["glucose + oxygen → carbon dioxide + water", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O"],
      p2: ["Happens in the **mitochondria**. It releases a **lot** of energy (much more ATP)."],
      say: "Aerobic respiration. Glucose plus oxygen goes to carbon dioxide plus water. C 6 H 12 O 6 plus 6 O 2 goes to 6 C O 2 plus 6 H 2 O. It happens in the mitochondria, and releases a lot of energy." },
    { h: "Anaerobic respiration",
      eq: ["Animals: glucose → lactic acid", "Plants and yeast: glucose → ethanol + carbon dioxide"],
      list: ["Happens **without oxygen**. Releases **much less energy**, because glucose is only partly broken down.", "In muscles during hard exercise, lactic acid builds up, causing fatigue; extra oxygen is needed afterwards to remove it (**oxygen debt**)."] },
    { h: "Comparing aerobic and anaerobic",
      table: { head: ["", "Aerobic", "Anaerobic"], rows: [["Oxygen", "Needed", "Not needed"], ["Energy released", "A lot", "A little"], ["Products", "CO₂ and water", "Lactic acid (animals); ethanol and CO₂ (plants, yeast)"], ["Where", "Mitochondria", "Cytoplasm"]] } },
    { h: "Investigating respiring seeds", badge: "Practical",
      list: ["**Heat**: put germinating peas in one vacuum flask and boiled (dead) peas in another. Record the temperature daily – the flask with live peas gets warmer. Disinfect the peas so microbes don't respire.",
             "**Carbon dioxide**: put respiring seeds (or small animals such as woodlice) in a sealed tube with **hydrogencarbonate indicator**. It changes from **red to yellow** as CO₂ increases. A control with glass beads stays red."] }
  ],
  cards: [
    { q: "What is ATP?", a: "The molecule that provides energy for cells, made in respiration." },
    { q: "Give the balanced equation for aerobic respiration.", a: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O" },
    { q: "Give the word equation for anaerobic respiration in animals.", a: "glucose → lactic acid" },
    { q: "Give the word equation for anaerobic respiration in plants and yeast.", a: "glucose → ethanol + carbon dioxide" },
    { q: "Why does anaerobic respiration release less energy?", a: "Glucose is only partly broken down." },
    { q: "What colour does hydrogencarbonate indicator turn with more CO₂?", a: "Yellow (from red/orange)." },
    { q: "Why are boiled peas used in the vacuum flask experiment?", a: "As a control – dead peas don't respire." },
    { q: "Why are the peas disinfected?", a: "So microorganisms don't respire and release heat." }
  ],
  quiz: [
    { q: "Where does aerobic respiration take place?", options: ["Mitochondria", "Ribosomes", "Nucleus", "Chloroplasts"], answer: 0, explain: "Anaerobic respiration happens in the cytoplasm." },
    { q: "What is the product of anaerobic respiration in human muscles?", options: ["Lactic acid", "Ethanol", "Carbon dioxide and water"], answer: 0, explain: "No CO₂ is made in animal anaerobic respiration." },
    { type: "match", q: "Match each organism to its anaerobic products.", pairs: [["Human", "lactic acid"], ["Yeast", "ethanol and CO₂"]], explain: "Plants make the same products as yeast." },
    { q: "Which molecule directly provides energy for cells?", options: ["ATP", "Glucose", "Oxygen", "DNA"], answer: 0, explain: "Respiration makes ATP." },
    { type: "tf", q: "Plants respire only at night.", answer: false, explain: "Plants respire all the time – day and night." },
    { q: "Hydrogencarbonate indicator turns yellow. What does this show?", options: ["Carbon dioxide concentration has increased", "Oxygen has increased", "Nothing has changed"], answer: 0, explain: "It's red at normal CO₂ levels, purple when CO₂ is low." },
    { q: "Why is extra oxygen needed after hard exercise?", options: ["To break down lactic acid (oxygen debt)", "To make glucose", "To cool down"], answer: 0, explain: "That's why you keep breathing hard." },
    { q: "How many molecules of CO₂ are produced from one glucose molecule in aerobic respiration?", options: ["6", "1", "2", "12"], answer: 0, explain: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O." }
  ],
  exam: [
    { q: "Describe an experiment to show that germinating seeds release heat.", marks: 4,
      points: ["Germinating seeds in one vacuum flask, boiled (dead) seeds in another as a control", "Disinfect seeds to kill microbes", "Insert thermometer, seal with cotton wool, record temperature over several days", "Live seeds' flask gets warmer – respiration releases heat"],
      model: "Soak some peas so they germinate and boil others to kill them. Rinse both in disinfectant to kill microbes. Put each batch in a vacuum flask with a thermometer, plug with cotton wool, and record the temperature each day. The flask with germinating peas gets warmer, because respiration releases heat; the dead peas are a control." },
    { q: "Compare aerobic and anaerobic respiration in humans.", marks: 4,
      points: ["Aerobic needs oxygen; anaerobic doesn't", "Aerobic releases much more energy", "Aerobic products: CO₂ and water; anaerobic: lactic acid", "Aerobic in mitochondria; anaerobic in cytoplasm"],
      model: "Aerobic respiration uses oxygen, happens in the mitochondria and releases a lot of energy, producing carbon dioxide and water. Anaerobic respiration does not need oxygen, happens in the cytoplasm, releases much less energy and produces lactic acid." }
  ],
  words: [
    { w: "respiration", syl: "res-pi-ra-tion", say: "res, pih, ray, shun", def: "Releasing energy from glucose in cells." },
    { w: "anaerobic", syl: "an-aer-o-bic", say: "an, air, oh, bick", def: "Without oxygen." },
    { w: "hydrogencarbonate", syl: "hy-dro-gen-car-bon-ate", say: "high, druh, jen, car, bun, ate", def: "As in hydrogencarbonate indicator, which detects CO₂." },
    { w: "germinating", syl: "ger-mi-nat-ing", say: "jer, mih, nay, ting", def: "A seed starting to grow." },
    { w: "lactic", syl: "lac-tic", say: "lack, tick", def: "As in lactic acid." }
  ]
});

/* ---------------------------------------------------------------- 8 */
secs.push({
  id: "ig-gas-exchange", code: "2(g)", group: G2, icon: "🫁", title: "Gas exchange",
  notes: [
    { h: "Gas exchange in plants", badge: "Paper 2",
      list: ["Gases move in and out of leaves by **diffusion**, mainly through the **stomata**, then through air spaces in the spongy mesophyll.",
             "**Respiration** uses O₂ and releases CO₂ – **all the time**. **Photosynthesis** uses CO₂ and releases O₂ – **only in light**.",
             "In **bright light**, photosynthesis is faster than respiration, so there is a **net uptake of CO₂** and release of O₂.",
             "In the **dark**, only respiration happens, so there is a **net release of CO₂**.", "At dawn and dusk the two rates can be equal (no net exchange)."] },
    { h: "Leaf adaptations for gas exchange", badge: "Paper 2",
      list: ["Large surface area; thin leaf – short diffusion distance.", "Many **stomata** on the lower surface; **guard cells** open them in light and close them in the dark or when water is short.", "**Air spaces** in the spongy mesophyll let gases reach every cell."] },
    { h: "Light and net gas exchange", badge: "Practical · Paper 2",
      p: ["Put leaves in tubes of **hydrogencarbonate indicator**: one in bright light, one in dim light, one wrapped in foil (dark), plus a control with no leaf."],
      list: ["**Purple** – CO₂ has decreased (photosynthesis faster than respiration).", "**Red/orange** – no change.", "**Yellow** – CO₂ has increased (respiration only, in the dark)."] },
    { h: "The human thorax",
      diagram: "alveolus",
      list: ["Air passes through the **trachea** → **bronchi** → **bronchioles** → **alveoli**.", "The lungs are protected by the **ribs**, with **intercostal muscles** between them, and the **diaphragm** beneath.",
             "**Pleural membranes** line the lungs and chest wall; fluid between them reduces friction during breathing."] },
    { h: "Ventilation",
      table: { head: ["", "Breathing in", "Breathing out"], rows: [["External intercostal muscles", "Contract – ribs up and out", "Relax – ribs down and in"], ["Diaphragm", "Contracts and flattens", "Relaxes and domes upwards"], ["Volume of thorax", "Increases", "Decreases"], ["Pressure", "Decreases – air enters", "Increases – air leaves"]] } },
    { h: "Alveoli adaptations",
      list: ["Huge **surface area** (millions of alveoli).", "Walls **one cell thick**, and capillary walls one cell thick – short distance.", "Moist surface so gases dissolve.", "Good **blood supply** keeps a steep concentration gradient; **ventilation** brings fresh air."] },
    { h: "Smoking",
      list: ["**Tar** – carcinogen; causes lung cancer; damages cilia so mucus builds up (bronchitis); damages alveoli (emphysema – less surface area).",
             "**Carbon monoxide** – binds to haemoglobin, reducing the oxygen the blood can carry.", "**Nicotine** – addictive; increases heart rate and blood pressure; narrows arteries.",
             "Smoking increases the risk of **coronary heart disease**."] },
    { h: "Breathing and exercise", badge: "Practical",
      list: ["Breathe out through **limewater** – it turns milky more quickly than when air is drawn in through it, showing exhaled air contains more CO₂.",
             "Measure breathing rate (breaths per minute) at rest and after exercise – exercise increases the rate and depth of breathing."] }
  ],
  cards: [
    { q: "When do plants respire?", a: "All the time – day and night." },
    { q: "What is the net gas exchange of a leaf in bright light?", a: "Net uptake of CO₂ and release of O₂ (photosynthesis faster than respiration)." },
    { q: "What colour does hydrogencarbonate indicator go when CO₂ decreases?", a: "Purple." },
    { q: "What do guard cells do?", a: "Open and close the stomata." },
    { q: "What are pleural membranes for?", a: "They line the lungs and chest; fluid between them reduces friction." },
    { q: "What happens to the diaphragm when you breathe in?", a: "It contracts and flattens." },
    { q: "Why does air enter the lungs when you breathe in?", a: "The thorax volume increases, so the pressure decreases." },
    { q: "How does carbon monoxide affect the body?", a: "It binds to haemoglobin, so the blood carries less oxygen." },
    { q: "What is emphysema?", a: "Damage to alveoli walls, reducing surface area for gas exchange." },
    { q: "Which part of smoke is addictive?", a: "Nicotine." }
  ],
  quiz: [
    { q: "A leaf in the dark is placed in hydrogencarbonate indicator. What colour will it turn?", options: ["Yellow", "Purple", "Red", "Blue"], answer: 0, explain: "Only respiration happens, so CO₂ increases." },
    { q: "Which muscles contract to raise the ribs?", options: ["External intercostal muscles", "Biceps", "Diaphragm only", "Heart muscle"], answer: 0, explain: "The diaphragm also contracts and flattens." },
    { type: "match", q: "Match each part of tobacco smoke to its effect.", pairs: [["Tar", "lung cancer"], ["Carbon monoxide", "less oxygen carried"], ["Nicotine", "addiction"]], explain: "Smoking also increases the risk of coronary heart disease." },
    { type: "tf", q: "Plants only photosynthesise and never respire during the day.", answer: false, explain: "They respire all the time; in light, photosynthesis is just faster." },
    { q: "Why does the pressure in the lungs fall when breathing in?", options: ["The volume of the thorax increases", "Air leaves the lungs", "The ribs move down"], answer: 0, explain: "More volume → lower pressure → air flows in." },
    { q: "Which is NOT an adaptation of alveoli?", options: ["Thick walls", "Large surface area", "Good blood supply", "Moist surface"], answer: 0, explain: "Walls are one cell thick." },
    { q: "What do pleural membranes do?", options: ["Reduce friction as the lungs move", "Exchange gases", "Make mucus"], answer: 0, explain: "Pleural fluid lubricates them." },
    { q: "When is there no net gas exchange from a leaf?", options: ["When photosynthesis and respiration rates are equal", "In bright sunlight", "In total darkness"], answer: 0, explain: "This can happen at dawn and dusk." }
  ],
  exam: [
    { q: "Leaves were put in hydrogencarbonate indicator in bright light, dim light and darkness. Explain the colour changes you would expect.", marks: 4,
      points: ["Bright light: purple – photosynthesis faster than respiration, CO₂ taken in", "Dim light: stays red/orange – rates of photosynthesis and respiration equal", "Dark: yellow – only respiration, CO₂ released", "Control with no leaf stays red"],
      model: "In bright light the indicator turns purple, because photosynthesis is faster than respiration, so CO₂ is removed. In dim light it may stay red, because the two rates are about equal. In the dark it turns yellow, because only respiration happens and CO₂ builds up. A tube with no leaf stays red as a control." },
    { q: "Explain how smoking can lead to coronary heart disease and reduced gas exchange.", marks: 4,
      points: ["Nicotine increases heart rate/blood pressure and narrows arteries", "Leading to fatty deposits / blocked coronary arteries", "Carbon monoxide reduces oxygen carried by haemoglobin", "Tar damages alveoli (emphysema), reducing surface area"],
      model: "Nicotine raises heart rate and blood pressure and narrows arteries, increasing the risk of the coronary arteries becoming blocked. Carbon monoxide binds to haemoglobin, so less oxygen is carried, and tar damages the alveoli, reducing the surface area for gas exchange." }
  ],
  words: [
    { w: "ventilation", syl: "ven-ti-la-tion", say: "ven, tih, lay, shun", def: "Moving air in and out of the lungs." },
    { w: "pleural", syl: "pleu-ral", say: "ploor, ul", def: "As in pleural membranes around the lungs." },
    { w: "bronchioles", syl: "bron-chi-oles", say: "bron, kee, ohlz", def: "Small tubes leading to the alveoli." },
    { w: "thorax", syl: "tho-rax", say: "thor, ax", def: "The chest." },
    { w: "emphysema", syl: "em-phy-se-ma", say: "em, fih, see, muh", def: "Lung disease where alveoli are damaged." }
  ]
});

})(window.SUBJECT.parts[1].sections);
