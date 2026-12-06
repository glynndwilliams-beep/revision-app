/* Biology – Year 9 (KS3) topics 1–5. Same format as chemistry/content/ks3-1.js. */
(function (secs) {

/* ---------------------------------------------------------------- 1 */
secs.push({
  id: "cells", icon: "🔬", title: "Cells and microscopes",
  notes: [
    { h: "Cells – the building blocks of life",
      p: ["All living things are made of **cells**. Some organisms are just one cell (**unicellular**); others, like us, are made of millions of cells (**multicellular**)."],
      diagram: "cells" },
    { h: "Parts of an animal cell",
      table: { head: ["Part", "Job"], rows: [
        ["**Nucleus**", "Contains genetic material (DNA) and controls the cell"], ["**Cell membrane**", "Controls what goes in and out of the cell"],
        ["**Cytoplasm**", "Jelly where most chemical reactions happen"], ["**Mitochondria**", "Where aerobic respiration releases energy"]] } },
    { h: "Extra parts in a plant cell",
      table: { head: ["Part", "Job"], rows: [
        ["**Cell wall**", "Made of cellulose; strengthens and supports the cell"], ["**Chloroplasts**", "Contain green chlorophyll; where photosynthesis happens"],
        ["**Permanent vacuole**", "Filled with cell sap; keeps the cell firm"]] },
      tip: "Plant cells have everything an animal cell has, PLUS a cell wall, chloroplasts and a permanent vacuole. Not all plant cells have chloroplasts – root cells don't, because they get no light." },
    { h: "Specialised cells",
      p: ["Many cells have a special shape or features to do a particular job."],
      table: { head: ["Cell", "Adaptation"], rows: [
        ["Red blood cell", "No nucleus and a dimpled (biconcave) shape – more room for haemoglobin to carry oxygen"],
        ["Sperm cell", "Tail for swimming; many mitochondria for energy"], ["Egg cell", "Large, with a food store for the growing embryo"],
        ["Nerve cell", "Long, to carry electrical impulses around the body"], ["Root hair cell", "Long ‘hair’ gives a large surface area to absorb water and minerals"],
        ["Palisade cell", "Packed with chloroplasts for photosynthesis"], ["Ciliated cell", "Tiny hairs (cilia) sweep mucus out of the airways"]] } },
    { h: "Unicellular organisms",
      list: ["**Amoeba** – changes shape to move and surround food.", "**Euglena** – has chloroplasts to make food, and a tail (flagellum) to swim.",
             "**Yeast** – a single-celled fungus used in baking and brewing.", "**Bacteria** – very small cells with **no nucleus**; their DNA floats in the cytoplasm."] },
    { h: "Using a light microscope", badge: "Practical",
      list: ["Put the slide on the stage and start with the **lowest-power** objective lens.", "Use the **coarse focus** to bring the image into view, then the **fine focus** to make it sharp.",
             "Switch to a higher-power lens and refocus with the fine focus only.",
             "Add a **stain** to see cells clearly: **iodine** for onion cells, **methylene blue** for cheek cells."],
      eq: ["magnification = eyepiece lens × objective lens"],
      tip: "Example: a ×10 eyepiece with a ×40 objective gives a magnification of ×400." },
    { h: "Cells, tissues and organs",
      p: ["Similar cells working together form a **tissue**. Tissues work together in an **organ**. Organs work together in an **organ system**."],
      diagram: "levels",
      p2: ["Substances such as oxygen and glucose move into cells, and carbon dioxide moves out, by **diffusion** – from where there is a high concentration to where there is a low concentration."] }
  ],
  cards: [
    { q: "What does the nucleus do?", a: "Contains the genetic material (DNA) and controls the cell." },
    { q: "What does the cell membrane do?", a: "Controls what goes in and out of the cell." },
    { q: "What happens in the mitochondria?", a: "Aerobic respiration, which releases energy." },
    { q: "Name three parts found in plant cells but not animal cells.", a: "Cell wall, chloroplasts and a permanent vacuole." },
    { q: "What is the cell wall made of?", a: "Cellulose." },
    { q: "What happens in chloroplasts?", a: "Photosynthesis (they contain chlorophyll)." },
    { q: "How is a red blood cell adapted?", a: "No nucleus and a biconcave shape, giving more room for haemoglobin to carry oxygen." },
    { q: "How is a root hair cell adapted?", a: "A long ‘hair’ gives a large surface area for absorbing water and minerals." },
    { q: "How do you calculate magnification?", a: "Eyepiece lens × objective lens." },
    { q: "Put in order: organ, cell, organism, tissue, organ system.", a: "Cell → tissue → organ → organ system → organism." },
    { q: "How is a bacterial cell different from an animal cell?", a: "It has no nucleus – its DNA is loose in the cytoplasm." },
    { q: "Which stain is used for onion cells?", a: "Iodine." }
  ],
  quiz: [
    { q: "Which part controls what enters and leaves a cell?", options: ["Cell membrane", "Cell wall", "Nucleus", "Vacuole"], answer: 0, explain: "The cell wall supports the cell but lets most things through." },
    { q: "Which part is found in plant cells but NOT animal cells?", options: ["Chloroplast", "Nucleus", "Mitochondrion", "Cytoplasm"], answer: 0, explain: "Plant cells also have a cell wall and a permanent vacuole." },
    { type: "match", q: "Match each cell part to its job.", pairs: [["Nucleus", "controls the cell"], ["Mitochondria", "respiration"], ["Chloroplasts", "photosynthesis"], ["Cell wall", "support"]], explain: "Learn the job of every cell part." },
    { q: "A microscope has a ×10 eyepiece and a ×40 objective. What is the magnification?", options: ["×400", "×50", "×4", "×30"], answer: 0, explain: "10 × 40 = 400." },
    { type: "tf", q: "All plant cells contain chloroplasts.", answer: false, explain: "Root cells don't, because they get no light." },
    { q: "Why does a sperm cell have lots of mitochondria?", options: ["To release energy for swimming", "To make food", "To carry oxygen"], answer: 0, explain: "Respiration in the mitochondria powers the tail." },
    { q: "Which comes next: cell → tissue → …?", options: ["Organ", "Organism", "Organ system", "Cell"], answer: 0, explain: "Cell → tissue → organ → organ system → organism." },
    { q: "Which lens should you start with when using a microscope?", options: ["The lowest-power objective", "The highest-power objective", "It doesn't matter"], answer: 0, explain: "It's easier to find the cells with a wide view." },
    { q: "Which organism has no nucleus?", options: ["A bacterium", "An amoeba", "Yeast", "Euglena"], answer: 0, explain: "Bacteria have their DNA loose in the cytoplasm." },
    { q: "How do oxygen and glucose get into cells?", options: ["By diffusion", "Through the cell wall only", "They are made inside"], answer: 0, explain: "From a high concentration to a low concentration." },
    { q: "What does the permanent vacuole contain?", options: ["Cell sap", "DNA", "Chlorophyll", "Air"], answer: 0, explain: "It keeps the cell firm." },
    { q: "Why is a stain added to a microscope slide?", options: ["To make the cells easier to see", "To kill the cells", "To make them bigger"], answer: 0, explain: "Most cells are almost see-through." }
  ],
  exam: [
    { q: "Describe three differences between a plant cell and an animal cell.", marks: 3,
      points: ["Plant cells have a cell wall; animal cells don't", "Plant cells (in leaves) have chloroplasts; animal cells don't", "Plant cells have a permanent vacuole; animal cells don't (or only small, temporary ones)", "Plant cells usually have a regular shape; animal cells are irregular"],
      model: "Plant cells have a cellulose cell wall, chloroplasts for photosynthesis and a large permanent vacuole filled with cell sap. Animal cells have none of these." },
    { q: "Explain how a root hair cell is adapted to its function.", marks: 2,
      points: ["It has a long extension (hair)", "This gives a large surface area for absorbing water and mineral ions from the soil"],
      model: "A root hair cell has a long, thin extension that gives it a large surface area, so it can absorb more water and minerals from the soil." },
    { q: "Describe how to prepare and view onion cells under a light microscope.", marks: 4,
      points: ["Peel a thin layer of onion skin and place it on a slide", "Add a drop of iodine stain and lower a coverslip", "Start with the lowest-power objective and focus with the coarse then fine focus", "Move to a higher power and refocus with the fine focus"],
      model: "Peel a thin layer of skin from inside an onion and lay it flat on a slide. Add a drop of iodine and carefully lower a coverslip. Put the slide on the stage, start with the lowest-power objective, focus with the coarse focus and then the fine focus. Switch to a higher power and refocus with the fine focus." }
  ],
  words: [
    { w: "nucleus", syl: "nu-cle-us", say: "new, klee, us", def: "Controls the cell and contains DNA." },
    { w: "membrane", syl: "mem-brane", say: "mem, brain", def: "The thin layer that controls what enters and leaves a cell.", tip: "Ends in **brane** – sounds like ‘brain’." },
    { w: "cytoplasm", syl: "cy-to-plasm", say: "sigh, toe, plazm", def: "The jelly inside a cell where reactions happen.", tip: "**cy** sounds like ‘sigh’." },
    { w: "mitochondria", syl: "mi-to-chon-dri-a", say: "my, toe, kon, dree, uh", def: "Where respiration happens.", tip: "**ch** sounds like ‘k’." },
    { w: "chloroplast", syl: "chlo-ro-plast", say: "klor, oh, plast", def: "Where photosynthesis happens in plant cells." },
    { w: "vacuole", syl: "vac-u-ole", say: "vak, you, ole", def: "A space filled with cell sap in plant cells." },
    { w: "microscope", syl: "mi-cro-scope", say: "my, kro, scope", def: "An instrument for looking at very small things." },
    { w: "specialised", syl: "spe-cial-ised", say: "spesh, ul, ized", def: "Adapted to do a particular job." }
  ]
});

/* ---------------------------------------------------------------- 2 */
secs.push({
  id: "skeleton", icon: "🦴", title: "Skeleton, joints and muscles",
  notes: [
    { h: "What the skeleton does",
      list: ["**Support** – holds the body up and gives it shape.", "**Protection** – the skull protects the brain; the ribs protect the heart and lungs.",
             "**Movement** – muscles pull on bones.", "**Making blood cells** – in the **bone marrow** inside some bones."],
      p2: ["An adult has about **206 bones**."] },
    { h: "Joints",
      list: ["A **joint** is where two bones meet.", "**Hinge joints** (elbow, knee) move in one direction, like a door.",
             "**Ball and socket joints** (hip, shoulder) move in many directions.", "**Fixed joints** (in the skull) don't move."],
      tip: "**Cartilage** covers the ends of bones to stop them rubbing. **Ligaments** join bone to bone. **Tendons** join muscle to bone." },
    { h: "Muscles and movement",
      p: ["Muscles can only **pull** (by contracting) – they cannot push. So muscles work in **antagonistic pairs**: when one contracts, the other relaxes."],
      table: { head: ["Movement", "Biceps", "Triceps"], rows: [["Bending the arm", "Contracts", "Relaxes"], ["Straightening the arm", "Relaxes", "Contracts"]] } },
    { h: "Types of muscle",
      list: ["**Skeletal muscle** – moves bones; you control it.", "**Cardiac muscle** – in the heart; never tires.", "**Smooth muscle** – in the gut and blood vessels; works automatically."] },
    { h: "Measuring muscle strength",
      p: ["The force a muscle exerts can be measured with a **force meter** (newton meter) or a hand-grip dynamometer, in **newtons (N)**. Bones act as **levers**, with the joint as the pivot."] }
  ],
  cards: [
    { q: "Give four functions of the skeleton.", a: "Support, protection, movement and making blood cells." },
    { q: "Where are blood cells made?", a: "In the bone marrow." },
    { q: "What does the skull protect?", a: "The brain." },
    { q: "Name a hinge joint.", a: "The elbow or the knee." },
    { q: "Name a ball and socket joint.", a: "The hip or the shoulder." },
    { q: "What do ligaments join?", a: "Bone to bone." },
    { q: "What do tendons join?", a: "Muscle to bone." },
    { q: "What does cartilage do?", a: "Covers the ends of bones to stop them rubbing together." },
    { q: "What are antagonistic muscles?", a: "Pairs of muscles that work in opposite directions – when one contracts, the other relaxes." },
    { q: "Which muscle contracts to bend the arm?", a: "The biceps." }
  ],
  quiz: [
    { q: "Which joint lets the arm move in a circle at the shoulder?", options: ["Ball and socket", "Hinge", "Fixed"], answer: 0, explain: "It can move in many directions." },
    { q: "What happens when you straighten your arm?", options: ["Triceps contracts, biceps relaxes", "Biceps contracts, triceps relaxes", "Both contract"], answer: 0, explain: "Muscles can only pull." },
    { type: "match", q: "Match each tissue to its job.", pairs: [["Ligament", "joins bone to bone"], ["Tendon", "joins muscle to bone"], ["Cartilage", "stops bones rubbing"], ["Bone marrow", "makes blood cells"]], explain: "Ligaments – bone to bone; tendons – muscle to bone." },
    { type: "tf", q: "Muscles can push and pull.", answer: false, explain: "Muscles can only pull, which is why they work in pairs." },
    { q: "Which bones protect the heart and lungs?", options: ["The ribs", "The skull", "The pelvis", "The femur"], answer: 0, explain: "The ribcage surrounds them." },
    { q: "What type of muscle is found in the heart?", options: ["Cardiac", "Skeletal", "Smooth"], answer: 0, explain: "Cardiac muscle never tires." },
    { q: "About how many bones are in an adult skeleton?", options: ["206", "26", "106", "1,000"], answer: 0, explain: "Babies have more, but some fuse together." },
    { q: "What unit is muscle force measured in?", options: ["Newtons", "Kilograms", "Metres", "Joules"], answer: 0, explain: "Measured with a force meter." },
    { q: "What is an example of a fixed joint?", options: ["The joints in the skull", "The knee", "The hip"], answer: 0, explain: "They don't move once you're an adult." },
    { q: "In the arm, what acts as the pivot of the lever?", options: ["The elbow joint", "The biceps", "The hand"], answer: 0, explain: "The joint is the pivot." }
  ],
  exam: [
    { q: "Explain how the biceps and triceps work together to bend and straighten the arm.", marks: 4,
      points: ["They are an antagonistic pair", "To bend the arm, the biceps contracts and the triceps relaxes", "To straighten the arm, the triceps contracts and the biceps relaxes", "Muscles can only pull, not push"],
      model: "The biceps and triceps are an antagonistic pair, because muscles can only pull. To bend the arm, the biceps contracts and pulls the forearm up while the triceps relaxes. To straighten it, the triceps contracts and the biceps relaxes." },
    { q: "Describe four functions of the skeleton.", marks: 4,
      points: ["Support (gives shape)", "Protection of organs, e.g. skull protects the brain", "Movement, with muscles", "Making blood cells in the bone marrow"],
      model: "The skeleton supports the body and gives it shape. It protects organs – the skull protects the brain and the ribs protect the heart and lungs. It allows movement, as muscles pull on bones. It also makes blood cells in the bone marrow." },
    { q: "Explain the difference between a hinge joint and a ball and socket joint. Give an example of each.", marks: 3,
      points: ["Hinge joint moves in one direction / one plane", "Example: elbow or knee", "Ball and socket moves in many directions; example: hip or shoulder"],
      model: "A hinge joint, like the elbow, only moves back and forth in one direction. A ball and socket joint, like the hip, can move in many directions, including rotating." }
  ],
  words: [
    { w: "skeleton", syl: "skel-e-ton", say: "skel, uh, ton", def: "The frame of bones in the body." },
    { w: "cartilage", syl: "car-ti-lage", say: "car, tih, lij", def: "Smooth tissue covering the ends of bones." },
    { w: "ligament", syl: "lig-a-ment", say: "lig, uh, ment", def: "Joins bone to bone." },
    { w: "tendon", syl: "ten-don", say: "ten, dun", def: "Joins muscle to bone." },
    { w: "antagonistic", syl: "an-tag-o-nis-tic", say: "an, tag, uh, nis, tick", def: "Working in opposite directions." },
    { w: "biceps", syl: "bi-ceps", say: "bye, seps", def: "The muscle at the front of the upper arm." },
    { w: "triceps", syl: "tri-ceps", say: "try, seps", def: "The muscle at the back of the upper arm." },
    { w: "muscle", syl: "mus-cle", say: "muss, ul", def: "Tissue that contracts to move parts of the body.", tip: "Silent **c**: mus-**c**le." }
  ]
});

/* ---------------------------------------------------------------- 3 */
secs.push({
  id: "digestion", icon: "🍎", title: "Nutrition and digestion",
  notes: [
    { h: "A balanced diet",
      table: { head: ["Nutrient", "Why we need it", "Found in"], rows: [
        ["**Carbohydrates**", "Main source of energy", "Bread, pasta, rice, potatoes"], ["**Lipids** (fats and oils)", "Store of energy; insulation", "Butter, oil, cheese"],
        ["**Proteins**", "Growth and repair", "Meat, fish, eggs, beans"], ["**Vitamins**", "Small amounts for health", "Fruit, vegetables"],
        ["**Minerals**", "Small amounts for health", "Milk (calcium), red meat (iron)"], ["**Fibre**", "Keeps food moving through the gut", "Vegetables, wholemeal bread"],
        ["**Water**", "Needed in every cell and for chemical reactions", "Drinks, food"]] } },
    { h: "Diet problems",
      list: ["**Deficiency diseases**: too little vitamin C causes **scurvy**; too little vitamin D or calcium causes **rickets**; too little iron causes **anaemia**.",
             "Taking in more energy than you use leads to **obesity**; too little leads to **starvation**.", "Energy needs depend on age, gender and how active you are."] },
    { h: "Food tests", badge: "Practical",
      table: { head: ["Testing for", "Add", "Positive result"], rows: [
        ["Starch", "Iodine solution", "Orange-brown → **blue-black**"], ["Sugar (glucose)", "Benedict's solution, then heat in a water bath", "Blue → **brick red** (or green/yellow/orange)"],
        ["Protein", "Biuret solution", "Blue → **purple**"], ["Fat (lipid)", "Shake with ethanol, then add water", "**Cloudy white** emulsion"]] } },
    { h: "The digestive system",
      p: ["**Digestion** breaks large, insoluble food molecules into small, soluble ones that can be absorbed into the blood."],
      diagram: "digestion",
      tip: "The **small intestine** is lined with millions of tiny **villi**, which give it a huge surface area for absorbing food." },
    { h: "Enzymes",
      p: ["**Enzymes** are **biological catalysts** – proteins that speed up the breakdown of food."],
      table: { head: ["Enzyme", "Breaks down", "Into"], rows: [["Carbohydrase (e.g. amylase)", "Starch", "Sugars"], ["Protease", "Proteins", "Amino acids"], ["Lipase", "Fats (lipids)", "Fatty acids and glycerol"]] },
      p2: ["**Bile**, made in the liver, breaks fat into tiny droplets so lipase can work faster. **Bacteria** in the gut help digest food and make some vitamins."] }
  ],
  cards: [
    { q: "What are carbohydrates needed for?", a: "Energy." },
    { q: "What are proteins needed for?", a: "Growth and repair." },
    { q: "Why do we need fibre?", a: "To keep food moving through the gut and prevent constipation." },
    { q: "Which disease is caused by a lack of vitamin C?", a: "Scurvy." },
    { q: "What is the test for starch?", a: "Add iodine; it turns blue-black." },
    { q: "What is the test for protein?", a: "Add biuret solution; it turns purple." },
    { q: "What is the test for sugar?", a: "Add Benedict's solution and heat; it turns brick red (or green, yellow or orange)." },
    { q: "What does amylase break down?", a: "Starch into sugars." },
    { q: "What does protease break down?", a: "Proteins into amino acids." },
    { q: "What does lipase break down?", a: "Fats into fatty acids and glycerol." },
    { q: "Where is most food absorbed into the blood?", a: "The small intestine (through the villi)." },
    { q: "What is absorbed in the large intestine?", a: "Water." }
  ],
  quiz: [
    { q: "Which nutrient is the main source of energy?", options: ["Carbohydrates", "Proteins", "Vitamins", "Fibre"], answer: 0, explain: "Fats also provide energy, but carbohydrates are the main source." },
    { type: "match", q: "Match each food test to its positive result.", pairs: [["Iodine (starch)", "blue-black"], ["Biuret (protein)", "purple"], ["Benedict's (sugar)", "brick red"], ["Ethanol (fat)", "cloudy white"]], explain: "Learn all four." },
    { q: "Where is water absorbed back into the body?", options: ["Large intestine", "Stomach", "Mouth", "Oesophagus"], answer: 0, explain: "What's left becomes faeces." },
    { q: "Which enzyme breaks down proteins?", options: ["Protease", "Lipase", "Amylase", "Carbohydrase"], answer: 0, explain: "Into amino acids." },
    { type: "tf", q: "Bile is made in the gall bladder.", answer: false, explain: "Bile is made in the liver and stored in the gall bladder." },
    { q: "Lack of iron in the diet can cause…", options: ["Anaemia", "Scurvy", "Rickets", "Obesity"], answer: 0, explain: "Iron is needed to make haemoglobin." },
    { q: "Why does the small intestine have villi?", options: ["To give a large surface area for absorption", "To make enzymes", "To push food along"], answer: 0, explain: "Millions of villi absorb digested food." },
    { q: "What is the job of stomach acid?", options: ["To kill bacteria", "To absorb water", "To make bile"], answer: 0, explain: "It also helps the stomach's protease work." },
    { q: "What are enzymes?", options: ["Biological catalysts", "Types of fat", "Blood cells"], answer: 0, explain: "They speed up reactions without being used up." },
    { q: "In which order does food pass through the gut?", options: ["Mouth, oesophagus, stomach, small intestine, large intestine", "Mouth, stomach, oesophagus, large intestine, small intestine", "Mouth, small intestine, stomach, large intestine"], answer: 0, explain: "Then the rectum and anus." },
    { q: "What do fats break down into?", options: ["Fatty acids and glycerol", "Amino acids", "Sugars"], answer: 0, explain: "Lipase does this." },
    { q: "Why do some people need more energy than others?", options: ["They are more active, older/younger or bigger", "They eat more fibre", "They drink more water"], answer: 0, explain: "Energy needs depend on activity, age and size." }
  ],
  exam: [
    { q: "Describe how you would test a food sample for starch and for protein, giving the positive results.", marks: 4,
      points: ["Starch: add iodine solution", "Starch present: turns blue-black", "Protein: add biuret solution", "Protein present: turns purple"],
      model: "To test for starch, add a few drops of iodine solution – it turns from orange-brown to blue-black if starch is present. To test for protein, add biuret solution – it turns from blue to purple if protein is present." },
    { q: "Explain why food needs to be digested.", marks: 3,
      points: ["Food contains large, insoluble molecules", "They must be broken into small, soluble molecules", "So they can be absorbed into the blood (through the small intestine wall)"],
      model: "Most food is made of large, insoluble molecules such as starch and protein. These are too big to pass through the wall of the small intestine, so enzymes break them into small, soluble molecules that can be absorbed into the blood." },
    { q: "Explain why a diet low in fibre and high in fat could be unhealthy.", marks: 3,
      points: ["Low fibre can cause constipation (food doesn't move through the gut easily)", "High fat means a lot of energy", "Too much energy can lead to obesity / heart disease"],
      model: "Without enough fibre, food doesn't move easily through the gut, which can cause constipation. Fat contains a lot of energy, so eating too much can lead to obesity and heart disease." }
  ],
  words: [
    { w: "carbohydrate", syl: "car-bo-hy-drate", say: "car, bo, high, drate", def: "A nutrient that gives energy, like starch and sugar." },
    { w: "protein", syl: "pro-tein", say: "pro, teen", def: "A nutrient needed for growth and repair.", tip: "**ei** – an exception to ‘i before e’." },
    { w: "digestion", syl: "di-ges-tion", say: "dye, jes, chun", def: "Breaking food down into small molecules." },
    { w: "enzyme", syl: "en-zyme", say: "en, zime", def: "A biological catalyst.", tip: "**y** sounds like ‘eye’." },
    { w: "oesophagus", syl: "oe-soph-a-gus", say: "ee, sof, uh, gus", def: "The tube from the mouth to the stomach.", tip: "Starts with silent-ish **oe**, and **ph** sounds like ‘f’." },
    { w: "intestine", syl: "in-tes-tine", say: "in, tes, tin", def: "Long tube where food is absorbed (small) and water is absorbed (large)." },
    { w: "deficiency", syl: "de-fi-cien-cy", say: "dih, fish, un, see", def: "Not having enough of something." },
    { w: "nutrient", syl: "nu-tri-ent", say: "new, tree, unt", def: "A substance in food that the body needs." }
  ]
});

/* ---------------------------------------------------------------- 4 */
secs.push({
  id: "breathing", icon: "🫁", title: "Breathing and gas exchange",
  notes: [
    { h: "The breathing system",
      p: ["Air travels: **nose or mouth** → **trachea** (windpipe, held open by rings of cartilage) → two **bronchi** → smaller **bronchioles** → millions of tiny air sacs called **alveoli**."] },
    { h: "Gas exchange in the alveoli",
      diagram: "alveolus",
      p2: ["**Oxygen diffuses** from the air in the alveoli into the blood. **Carbon dioxide diffuses** from the blood into the alveoli, to be breathed out."],
      tip: "Alveoli are adapted for gas exchange: **thin walls** (one cell thick), a **huge surface area**, a **moist** lining, and a **good blood supply** from capillaries." },
    { h: "How we breathe",
      table: { head: ["", "Breathing in (inhaling)", "Breathing out (exhaling)"], rows: [
        ["Intercostal muscles (between ribs)", "Contract – ribs move up and out", "Relax – ribs move down and in"],
        ["Diaphragm", "Contracts and flattens", "Relaxes and moves up"],
        ["Volume of chest", "Increases", "Decreases"], ["Pressure inside the chest", "Decreases – air is pushed in", "Increases – air is pushed out"]] },
      tip: "In the **bell jar model**, the balloons represent the lungs and the rubber sheet represents the diaphragm. It doesn't show the ribs moving, though." },
    { h: "Lung volume and exercise",
      list: ["Lung volume can be measured by breathing out into an upturned bottle of water and measuring how much water is pushed out.",
             "During exercise, breathing gets **faster and deeper**, to take in more oxygen and remove more carbon dioxide. Regular exercise can strengthen the breathing muscles."] },
    { h: "Smoking and asthma",
      list: ["**Tar** coats the lungs, damages the **cilia** and can cause **cancer**. Mucus builds up, causing a smoker's cough.",
             "**Nicotine** is addictive. **Carbon monoxide** reduces the oxygen the blood can carry.",
             "**Asthma**: the airways become inflamed and narrow, making breathing difficult. Inhalers relax the muscles around the bronchioles."] }
  ],
  cards: [
    { q: "What is the trachea?", a: "The windpipe – the tube from the mouth and nose to the bronchi." },
    { q: "What are alveoli?", a: "Tiny air sacs in the lungs where gas exchange happens." },
    { q: "Which gas diffuses from the alveoli into the blood?", a: "Oxygen." },
    { q: "Give four adaptations of alveoli.", a: "Thin walls, large surface area, moist lining, good blood supply." },
    { q: "What does the diaphragm do when you breathe in?", a: "Contracts and flattens." },
    { q: "What happens to the ribs when you breathe in?", a: "The intercostal muscles contract and the ribs move up and out." },
    { q: "What happens to the pressure in the chest when you breathe in?", a: "It decreases, so air is pushed in." },
    { q: "How does smoking damage the lungs?", a: "Tar damages cilia and can cause cancer; mucus builds up." },
    { q: "What does carbon monoxide do?", a: "Reduces the amount of oxygen the blood can carry." },
    { q: "What happens to breathing during exercise?", a: "It gets faster and deeper." }
  ],
  quiz: [
    { q: "Put these in order, starting from the mouth.", options: ["Trachea, bronchi, bronchioles, alveoli", "Bronchi, trachea, alveoli, bronchioles", "Alveoli, bronchioles, bronchi, trachea"], answer: 0, explain: "The tubes get smaller and smaller." },
    { q: "What happens to the diaphragm when you breathe out?", options: ["It relaxes and moves up", "It contracts and flattens", "Nothing"], answer: 0, explain: "The chest volume decreases." },
    { type: "match", q: "Match each part of the bell jar model to the body part.", pairs: [["Balloons", "lungs"], ["Rubber sheet", "diaphragm"], ["Glass tube", "trachea"], ["Bell jar", "ribcage"]], explain: "The model can't show the ribs moving." },
    { type: "tf", q: "Gas exchange happens by diffusion.", answer: true, explain: "From high to low concentration." },
    { q: "Why do alveoli have thin walls?", options: ["Short distance for gases to diffuse", "To stop them bursting", "To make mucus"], answer: 0, explain: "Only one cell thick." },
    { q: "Which substance in cigarette smoke is addictive?", options: ["Nicotine", "Tar", "Carbon monoxide", "Oxygen"], answer: 0, explain: "Tar causes cancer; carbon monoxide reduces oxygen carried." },
    { q: "What happens in an asthma attack?", options: ["The airways become narrow and inflamed", "The lungs fill with blood", "The diaphragm stops"], answer: 0, explain: "Inhalers help open them." },
    { q: "Why does breathing get deeper during exercise?", options: ["To take in more oxygen and remove more carbon dioxide", "To cool down", "Because the lungs grow"], answer: 0, explain: "Muscles need more oxygen for respiration." },
    { q: "What holds the trachea open?", options: ["Rings of cartilage", "Muscles", "Bone"], answer: 0, explain: "So it doesn't collapse when you breathe in." },
    { q: "Which gas moves from the blood into the alveoli?", options: ["Carbon dioxide", "Oxygen", "Nitrogen"], answer: 0, explain: "It is then breathed out." }
  ],
  exam: [
    { q: "Describe what happens to the intercostal muscles, ribs and diaphragm when you breathe in, and explain why air enters the lungs.", marks: 4,
      points: ["Intercostal muscles contract and ribs move up and out", "Diaphragm contracts and flattens", "Volume of the chest increases", "Pressure decreases, so air is pushed into the lungs"],
      model: "The intercostal muscles contract, pulling the ribs up and out, and the diaphragm contracts and flattens. This increases the volume of the chest, so the pressure inside falls and air is pushed into the lungs." },
    { q: "Explain how the alveoli are adapted for efficient gas exchange.", marks: 4,
      points: ["Thin walls (one cell thick) – short diffusion distance", "Large surface area", "Moist lining – gases dissolve", "Good blood supply – keeps a concentration gradient"],
      model: "Alveoli have very thin walls, so gases only diffuse a short distance. There are millions of them, giving a huge surface area. Their lining is moist so gases dissolve, and a rich blood supply keeps carrying oxygen away, maintaining a concentration gradient." },
    { q: "Explain two ways smoking can harm the body.", marks: 4,
      points: ["Tar damages cilia / causes cancer", "So mucus builds up / lung infections and coughing", "Carbon monoxide reduces the oxygen the blood carries", "Nicotine is addictive / increases heart rate / heart disease"],
      model: "Tar in smoke damages the cilia lining the airways and can cause lung cancer; mucus builds up, leading to coughing and infections. Carbon monoxide combines with red blood cells, so the blood carries less oxygen." }
  ],
  words: [
    { w: "trachea", syl: "tra-che-a", say: "tray, kee, uh", def: "The windpipe.", tip: "**ch** sounds like ‘k’." },
    { w: "bronchi", syl: "bron-chi", say: "bron, kye", def: "The two tubes that branch from the trachea into the lungs." },
    { w: "alveoli", syl: "al-ve-o-li", say: "al, vee, oh, lie", def: "Tiny air sacs where gas exchange happens." },
    { w: "diaphragm", syl: "di-a-phragm", say: "dye, uh, fram", def: "The sheet of muscle under the lungs.", tip: "Silent **g** at the end: diaphra**g**m." },
    { w: "intercostal", syl: "in-ter-cos-tal", say: "in, ter, cos, tul", def: "The muscles between the ribs." },
    { w: "exhale", syl: "ex-hale", say: "ex, hale", def: "To breathe out." },
    { w: "inhale", syl: "in-hale", say: "in, hale", def: "To breathe in." },
    { w: "asthma", syl: "asth-ma", say: "ass, muh", def: "A condition where the airways narrow.", tip: "Silent **th**: as**th**ma." }
  ]
});

/* ---------------------------------------------------------------- 5 */
secs.push({
  id: "respiration", icon: "⚡", title: "Respiration",
  notes: [
    { h: "What is respiration?",
      p: ["**Respiration** is a chemical reaction that happens in **every living cell**. It releases **energy from glucose**.",
          "Respiration is **not** the same as breathing! Breathing moves air in and out of the lungs."],
      list: ["Energy from respiration is used for movement, growth, keeping warm and building new molecules."] },
    { h: "Aerobic respiration",
      p: ["**Aerobic** respiration uses **oxygen**. It happens in the **mitochondria**."],
      eq: ["glucose + oxygen → carbon dioxide + water (+ energy)"],
      p2: ["Glucose comes from digested food; oxygen comes from the lungs. Both are carried to cells by the blood."] },
    { h: "Anaerobic respiration in muscles",
      p: ["During hard exercise, muscles may not get enough oxygen. They respire **anaerobically** (without oxygen):"],
      eq: ["glucose → lactic acid (+ a little energy)"],
      list: ["It releases **much less energy** than aerobic respiration.", "**Lactic acid** builds up, causing muscle fatigue and cramp.",
             "Afterwards you keep breathing hard to repay the **oxygen debt** and break down the lactic acid."] },
    { h: "Fermentation – anaerobic respiration in yeast",
      eq: ["glucose → ethanol + carbon dioxide (+ energy)"],
      list: ["**Bread**: the carbon dioxide bubbles make the dough rise.", "**Brewing**: the ethanol (alcohol) is used to make beer and wine."] },
    { h: "Comparing the two",
      table: { head: ["", "Aerobic", "Anaerobic"], rows: [["Oxygen needed?", "Yes", "No"], ["Energy released", "A lot", "A little"], ["Products (humans)", "Carbon dioxide and water", "Lactic acid"], ["Products (yeast)", "Carbon dioxide and water", "Ethanol and carbon dioxide"]] } },
    { h: "Investigating respiration", badge: "Practical",
      list: ["Breathe out through **limewater** – it turns **milky**, showing breath contains carbon dioxide.",
             "Germinating peas in a vacuum flask get **warmer** than boiled (dead) peas – respiration releases energy as heat.",
             "Yeast with sugar in a flask with a balloon: the balloon inflates with **carbon dioxide**."] }
  ],
  cards: [
    { q: "What is respiration?", a: "A chemical reaction in all living cells that releases energy from glucose." },
    { q: "Write the word equation for aerobic respiration.", a: "glucose + oxygen → carbon dioxide + water" },
    { q: "Where does aerobic respiration happen?", a: "In the mitochondria." },
    { q: "Write the word equation for anaerobic respiration in muscles.", a: "glucose → lactic acid" },
    { q: "Write the word equation for fermentation in yeast.", a: "glucose → ethanol + carbon dioxide" },
    { q: "Why does anaerobic respiration happen during hard exercise?", a: "The muscles aren't getting enough oxygen." },
    { q: "What is an oxygen debt?", a: "The extra oxygen needed after exercise to break down lactic acid." },
    { q: "Why does bread rise?", a: "Yeast respires, making carbon dioxide bubbles." },
    { q: "Which releases more energy – aerobic or anaerobic respiration?", a: "Aerobic." },
    { q: "How can you show breath contains carbon dioxide?", a: "Breathe through limewater – it turns milky." }
  ],
  quiz: [
    { q: "What are the products of aerobic respiration?", options: ["Carbon dioxide and water", "Glucose and oxygen", "Lactic acid", "Ethanol"], answer: 0, explain: "glucose + oxygen → carbon dioxide + water." },
    { type: "tf", q: "Respiration is another word for breathing.", answer: false, explain: "Respiration is a chemical reaction in cells; breathing moves air in and out." },
    { q: "What builds up in muscles during anaerobic respiration?", options: ["Lactic acid", "Ethanol", "Oxygen", "Glucose"], answer: 0, explain: "It causes fatigue and cramp." },
    { type: "match", q: "Match each organism to its anaerobic products.", pairs: [["Human muscle", "lactic acid"], ["Yeast", "ethanol and carbon dioxide"]], explain: "Fermentation is anaerobic respiration in yeast." },
    { q: "Where in the cell does aerobic respiration happen?", options: ["Mitochondria", "Nucleus", "Cell membrane", "Chloroplast"], answer: 0, explain: "Cells that need lots of energy have lots of mitochondria." },
    { q: "Which gas makes bread dough rise?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], answer: 0, explain: "Made by yeast during fermentation." },
    { q: "Why do germinating peas get warm?", options: ["Respiration releases energy as heat", "They photosynthesise", "They absorb heat from the air"], answer: 0, explain: "Boiled peas are dead, so they don't respire." },
    { q: "Why do you keep breathing hard after exercise?", options: ["To repay the oxygen debt", "To cool down your lungs", "To make lactic acid"], answer: 0, explain: "Oxygen is needed to break down lactic acid." },
    { q: "Which type of respiration releases the most energy?", options: ["Aerobic", "Anaerobic", "They're the same"], answer: 0, explain: "Glucose is broken down completely." },
    { q: "Which cells respire?", options: ["All living cells", "Only lung cells", "Only muscle cells"], answer: 0, explain: "Every living cell needs energy." }
  ],
  exam: [
    { q: "Compare aerobic and anaerobic respiration in human muscle cells.", marks: 4,
      points: ["Aerobic needs oxygen; anaerobic doesn't", "Aerobic releases much more energy", "Aerobic produces carbon dioxide and water", "Anaerobic produces lactic acid"],
      model: "Aerobic respiration uses oxygen and releases a lot of energy, producing carbon dioxide and water. Anaerobic respiration happens without oxygen, releases much less energy and produces lactic acid." },
    { q: "Explain why an athlete's muscles may start to ache during a sprint.", marks: 3,
      points: ["Muscles need more energy than aerobic respiration can supply / not enough oxygen", "They respire anaerobically", "Lactic acid builds up, causing fatigue/aching"],
      model: "During a sprint the muscles need energy quickly, but the blood can't supply enough oxygen. The muscles respire anaerobically, producing lactic acid, which builds up and makes them ache." },
    { q: "Explain how yeast is used to make bread rise.", marks: 2,
      points: ["Yeast respires anaerobically / ferments the sugar", "Producing carbon dioxide gas, which makes bubbles in the dough"],
      model: "Yeast ferments sugar in the dough, producing carbon dioxide. The gas forms bubbles that make the dough rise." }
  ],
  words: [
    { w: "respiration", syl: "res-pi-ra-tion", say: "res, pih, ray, shun", def: "Releasing energy from glucose in cells." },
    { w: "aerobic", syl: "aer-o-bic", say: "air, oh, bick", def: "Using oxygen.", tip: "Starts **aer** – like ‘air’." },
    { w: "anaerobic", syl: "an-aer-o-bic", say: "an, air, oh, bick", def: "Without oxygen.", tip: "**an** means without." },
    { w: "glucose", syl: "glu-cose", say: "gloo, kose", def: "A sugar used for respiration." },
    { w: "fermentation", syl: "fer-men-ta-tion", say: "fer, men, tay, shun", def: "Anaerobic respiration in yeast." },
    { w: "lactic", syl: "lac-tic", say: "lack, tick", def: "As in lactic acid, made in anaerobic respiration." },
    { w: "mitochondria", syl: "mi-to-chon-dri-a", say: "my, toe, kon, dree, uh", def: "Where aerobic respiration happens." },
    { w: "energy", syl: "en-er-gy", say: "en, er, jee", def: "What is released by respiration." }
  ]
});

})(window.SUBJECT.parts[0].sections);
