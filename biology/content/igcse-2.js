/* Biology – Edexcel International GCSE (4BI1). Section 2 (h)–(j): transport, excretion, co-ordination. */
(function (secs) {
const G2 = "2 Structure and functions in living organisms";

/* ---------------------------------------------------------------- 9 */
secs.push({
  id: "ig-plant-transport", code: "2(h)", group: G2, icon: "🌱", title: "Transport in plants",
  notes: [
    { h: "Why transport systems?",
      p: ["Small, single-celled organisms have a **large surface area to volume ratio** and short distances, so **diffusion** is enough. Large multicellular organisms have a **small surface area to volume ratio** and long distances, so they need a **transport system**."] },
    { h: "Xylem and phloem",
      table: { head: ["", "Xylem", "Phloem"], rows: [["Carries", "**Water and mineral ions**", "**Sucrose and amino acids**"], ["Direction", "From the roots upwards to the leaves", "Between the leaves and other parts – up and down"]] } },
    { h: "Water uptake by roots", badge: "Paper 2",
      p: ["**Root hair cells** have a large surface area. Water moves into them by **osmosis**, because the cell sap is more concentrated than the soil water. Mineral ions are taken up by **active transport**."] },
    { h: "Transpiration", badge: "Paper 2",
      p: ["**Transpiration** is the **evaporation of water** from the surface of a plant, mostly from the leaves through the **stomata**. It pulls water up the xylem from the roots (the **transpiration stream**)."],
      table: { head: ["Factor", "Effect on rate", "Why"], rows: [
        ["Higher temperature", "Faster", "Water molecules have more energy; evaporation and diffusion are faster"],
        ["Higher humidity", "Slower", "Less difference in water vapour concentration between leaf and air"],
        ["Higher wind speed", "Faster", "Water vapour is blown away, keeping a steep gradient"],
        ["Higher light intensity", "Faster", "Stomata open wider to let in CO₂ for photosynthesis"]] } },
    { h: "Measuring transpiration", badge: "Practical · Paper 2",
      list: ["Use a **potometer**: cut a leafy shoot under water and fit it into a tube full of water with an air bubble.", "Measure how far the bubble moves in a set time – this shows the rate of water **uptake**.",
             "Change one factor at a time, e.g. use a fan for wind, a lamp for light, or a plastic bag for humidity."] }
  ],
  cards: [
    { q: "Why can single-celled organisms rely on diffusion?", a: "Large surface area to volume ratio and short diffusion distances." },
    { q: "What does xylem carry?", a: "Water and mineral ions, from the roots upwards." },
    { q: "What does phloem carry?", a: "Sucrose and amino acids, between the leaves and other parts of the plant." },
    { q: "How does water enter root hair cells?", a: "By osmosis." },
    { q: "What is transpiration?", a: "The evaporation of water from the surface of a plant." },
    { q: "How does humidity affect transpiration?", a: "Higher humidity slows it down (smaller concentration gradient)." },
    { q: "How does wind affect transpiration?", a: "It speeds it up by blowing away water vapour." },
    { q: "What does a potometer measure?", a: "The rate of water uptake by a leafy shoot." }
  ],
  quiz: [
    { q: "Which tissue transports sucrose?", options: ["Phloem", "Xylem", "Mesophyll", "Epidermis"], answer: 0, explain: "Xylem carries water and minerals." },
    { q: "Which change slows transpiration?", options: ["Increased humidity", "Increased temperature", "Increased wind", "Increased light"], answer: 0, explain: "The air is already full of water vapour." },
    { type: "match", q: "Match each factor to the reason it changes transpiration.", pairs: [["Warmer", "water evaporates faster"], ["More humid", "smaller concentration gradient"], ["Windier", "water vapour blown away"], ["Brighter", "stomata open wider"]], explain: "Warm, windy and bright speed it up; humid slows it down." },
    { type: "tf", q: "Water moves up the xylem because of transpiration from the leaves.", answer: true, explain: "This is the transpiration stream." },
    { q: "How do root hair cells take up mineral ions?", options: ["Active transport", "Osmosis", "Transpiration"], answer: 0, explain: "Against the concentration gradient, using energy." },
    { q: "Why does light increase transpiration?", options: ["Stomata open wider", "Light heats the roots", "Phloem works faster"], answer: 0, explain: "Stomata open to let CO₂ in for photosynthesis." },
    { q: "In a potometer, what shows the rate of water uptake?", options: ["How far the air bubble moves in a set time", "The colour of the leaves", "The mass of the roots"], answer: 0, explain: "Faster movement = faster uptake." }
  ],
  exam: [
    { q: "Explain why the rate of transpiration increases on a hot, windy day.", marks: 4,
      points: ["Higher temperature: water molecules have more kinetic energy", "Faster evaporation and diffusion of water vapour out of stomata", "Wind removes water vapour from around the leaf", "Maintains a steep concentration gradient"],
      model: "On a hot day the water molecules have more energy, so water evaporates and diffuses out through the stomata faster. Wind blows away the water vapour around the leaf, keeping a steep concentration gradient between the inside of the leaf and the air, so transpiration is even faster." },
    { q: "Describe how a potometer could be used to investigate the effect of light intensity on transpiration.", marks: 4,
      points: ["Cut shoot under water and set up the potometer airtight", "Place a lamp at a set distance; measure distance moved by the bubble in a set time", "Repeat at different distances (light intensities)", "Keep temperature, humidity and wind the same"],
      model: "Cut a leafy shoot under water and fit it into a potometer, making sure it's airtight. Place a lamp a set distance away and measure how far the air bubble moves in five minutes. Repeat with the lamp at different distances, keeping temperature, humidity and air movement the same." }
  ],
  words: [
    { w: "transpiration", syl: "tran-spi-ra-tion", say: "tran, spih, ray, shun", def: "Evaporation of water from a plant." },
    { w: "xylem", syl: "xy-lem", say: "zy, lem", def: "Tubes carrying water and minerals." },
    { w: "phloem", syl: "phlo-em", say: "flo, em", def: "Tubes carrying sucrose and amino acids." },
    { w: "potometer", syl: "po-tom-e-ter", say: "puh, tom, ih, ter", def: "Measures water uptake by a shoot." },
    { w: "humidity", syl: "hu-mid-i-ty", say: "hew, mid, ih, tee", def: "How much water vapour is in the air." }
  ]
});

/* ---------------------------------------------------------------- 10 */
secs.push({
  id: "ig-blood", code: "2(h)", group: G2, icon: "🩸", title: "Blood and the immune system",
  notes: [
    { h: "What blood is made of",
      table: { head: ["Component", "Function"], rows: [
        ["**Plasma**", "Liquid that transports CO₂, digested food (glucose, amino acids), urea, hormones and heat energy"],
        ["**Red blood cells**", "Carry oxygen"], ["**White blood cells**", "Defend against pathogens"], ["**Platelets**", "Fragments of cells that help blood clot"]] } },
    { h: "Red blood cells",
      list: ["**Biconcave disc** shape – large surface area for oxygen to diffuse in and out.", "**No nucleus** – more room for haemoglobin.",
             "Contain **haemoglobin**, which combines with oxygen in the lungs (forming oxyhaemoglobin) and releases it in the tissues."] },
    { h: "The immune response",
      list: ["**Phagocytes** engulf and digest pathogens (**phagocytosis**).", "**Lymphocytes** release **antibodies** that are **specific** to a particular pathogen – they fit its antigens and destroy it or mark it for phagocytes."] },
    { h: "Vaccination", badge: "Paper 2",
      list: ["A **vaccine** contains a dead or harmless form of a pathogen (or its antigens).", "Lymphocytes make antibodies and also **memory cells**.",
             "If the real pathogen enters later, memory cells make antibodies **sooner, faster and in greater quantity**, so the person doesn't become ill. This is immunity."] },
    { h: "Blood clotting", badge: "Paper 2",
      p: ["At a wound, **platelets** trigger a series of reactions that turn soluble fibrinogen into insoluble **fibrin** threads. These form a mesh that traps red blood cells, making a **clot** (later a scab). This **prevents blood loss** and stops **micro-organisms entering**."] }
  ],
  cards: [
    { q: "Name the four components of blood.", a: "Plasma, red blood cells, white blood cells and platelets." },
    { q: "What does plasma transport?", a: "CO₂, digested food, urea, hormones and heat energy." },
    { q: "Give three adaptations of red blood cells.", a: "Biconcave shape, no nucleus, contain haemoglobin." },
    { q: "What do phagocytes do?", a: "Engulf and digest pathogens." },
    { q: "What do lymphocytes do?", a: "Release antibodies specific to a pathogen." },
    { q: "How does vaccination give immunity?", a: "It causes memory cells to form, so antibodies are made sooner, faster and in greater quantity if the real pathogen enters." },
    { q: "What do platelets do?", a: "Help the blood clot, preventing blood loss and entry of micro-organisms." }
  ],
  quiz: [
    { q: "Which blood component carries oxygen?", options: ["Red blood cells", "Plasma", "Platelets", "Lymphocytes"], answer: 0, explain: "Using haemoglobin." },
    { q: "Why do red blood cells have no nucleus?", options: ["More room for haemoglobin", "To make them heavier", "To make antibodies"], answer: 0, explain: "So they can carry more oxygen." },
    { type: "match", q: "Match each blood component to its job.", pairs: [["Plasma", "transports dissolved substances"], ["Phagocyte", "engulfs pathogens"], ["Lymphocyte", "makes antibodies"], ["Platelet", "clotting"]], explain: "Four components, four jobs." },
    { type: "tf", q: "Antibodies are specific to one type of pathogen.", answer: true, explain: "They fit the pathogen's antigens." },
    { q: "What do vaccines cause the body to make?", options: ["Memory cells", "Red blood cells", "Platelets", "Plasma"], answer: 0, explain: "Memory cells give a faster response next time." },
    { q: "Why is a clot useful?", options: ["Prevents blood loss and entry of micro-organisms", "Carries oxygen", "Makes antibodies"], answer: 0, explain: "It seals the wound." },
    { q: "Which shape are red blood cells?", options: ["Biconcave disc", "Sphere", "Long and thin", "Star-shaped"], answer: 0, explain: "Gives a large surface area." }
  ],
  exam: [
    { q: "Explain how vaccination protects a person against a disease.", marks: 4,
      points: ["Vaccine contains dead/weakened pathogen or its antigens", "Lymphocytes produce antibodies and memory cells", "On later infection, memory cells respond", "Antibodies produced sooner, faster and in greater quantity, so the pathogen is destroyed before symptoms"],
      model: "The vaccine contains a dead or weakened form of the pathogen. Lymphocytes respond by making antibodies and memory cells. If the person is infected later, the memory cells make antibodies sooner, faster and in greater quantity, destroying the pathogen before it causes illness." },
    { q: "Explain how red blood cells are adapted to carry oxygen.", marks: 3,
      points: ["Contain haemoglobin, which combines with oxygen", "No nucleus – more space for haemoglobin", "Biconcave shape – large surface area for diffusion"],
      model: "Red blood cells contain haemoglobin, which combines with oxygen. They have no nucleus, so there is more room for haemoglobin, and their biconcave shape gives a large surface area for oxygen to diffuse in and out." }
  ],
  words: [
    { w: "haemoglobin", syl: "hae-mo-glo-bin", say: "hee, muh, globe, in", def: "The red protein that carries oxygen.", tip: "British spelling starts with **hae**." },
    { w: "phagocyte", syl: "phag-o-cyte", say: "fag, uh, site", def: "A white blood cell that engulfs pathogens." },
    { w: "lymphocyte", syl: "lym-pho-cyte", say: "limf, uh, site", def: "A white blood cell that makes antibodies." },
    { w: "antibody", syl: "an-ti-bod-y", say: "an, tee, bod, ee", def: "A protein that targets a specific pathogen." },
    { w: "vaccination", syl: "vac-ci-na-tion", say: "vak, sih, nay, shun", def: "Giving a vaccine to create immunity.", tip: "Double **cc**." }
  ]
});

/* ---------------------------------------------------------------- 11 */
secs.push({
  id: "ig-heart", code: "2(h)", group: G2, icon: "❤️", title: "The heart and circulation",
  notes: [
    { h: "The heart",
      diagram: "heart",
      list: ["Four chambers: two **atria** (receive blood) and two **ventricles** (pump blood out).", "The **right side** pumps **deoxygenated** blood to the **lungs**; the **left side** pumps **oxygenated** blood to the **body**.",
             "The **left ventricle has a thicker muscular wall** – it pumps blood all round the body at high pressure.", "**Valves** stop blood flowing backwards. The **septum** separates the two sides."] },
    { h: "How the heart works",
      list: ["Blood enters the atria from the **vena cava** (right) and **pulmonary vein** (left).", "The atria contract, pushing blood into the ventricles.",
             "The ventricles contract, pushing blood out through the **pulmonary artery** (to the lungs) and the **aorta** (to the body).", "The heart muscle gets its own blood supply from the **coronary arteries**."] },
    { h: "Heart rate",
      list: ["During **exercise** the heart rate increases to deliver more oxygen and glucose to the muscles for respiration, and remove more CO₂.",
             "**Adrenaline** (released when frightened or excited) also increases heart rate – preparing the body for ‘fight or flight’."] },
    { h: "Coronary heart disease",
      p: ["Fatty deposits build up in the **coronary arteries**, narrowing them. Less oxygen reaches the heart muscle, which can cause a heart attack."],
      list: ["Risk factors: **smoking**, a diet high in **saturated fat** (raises cholesterol), **lack of exercise**, **high blood pressure**, **stress**, obesity, and genetic factors."] },
    { h: "Blood vessels",
      table: { head: ["Vessel", "Structure", "Why"], rows: [
        ["**Artery**", "Thick, muscular, elastic walls; narrow lumen", "Carries blood away from the heart at high pressure"],
        ["**Vein**", "Thin walls; wide lumen; **valves**", "Carries blood back to the heart at low pressure; valves stop backflow"],
        ["**Capillary**", "Walls **one cell thick**; very narrow", "Exchange of substances with cells by diffusion"]] } },
    { h: "The circulation system",
      list: ["Humans have a **double circulation**: blood passes through the heart twice per circuit (heart → lungs → heart → body → heart).",
             "**Lungs**: pulmonary artery (to) and pulmonary vein (from).", "**Liver**: hepatic artery (to) and hepatic vein (from); the **hepatic portal vein** carries blood from the gut to the liver.",
             "**Kidneys**: renal artery (to) and renal vein (from)."] }
  ],
  cards: [
    { q: "Which side of the heart pumps blood to the lungs?", a: "The right side." },
    { q: "Why does the left ventricle have a thicker wall?", a: "It pumps blood around the whole body at high pressure." },
    { q: "Which blood vessel carries blood from the heart to the body?", a: "The aorta." },
    { q: "Which blood vessel brings blood from the body to the heart?", a: "The vena cava." },
    { q: "What do valves in the heart do?", a: "Stop blood flowing backwards." },
    { q: "Why does heart rate increase during exercise?", a: "To deliver more oxygen and glucose to muscles and remove more CO₂." },
    { q: "Name three risk factors for coronary heart disease.", a: "Smoking, a diet high in saturated fat, lack of exercise, high blood pressure, stress." },
    { q: "Why do veins have valves?", a: "To stop blood flowing backwards at low pressure." },
    { q: "Why are capillary walls one cell thick?", a: "Short diffusion distance for exchanging substances with cells." },
    { q: "What does the renal artery supply?", a: "The kidneys." }
  ],
  quiz: [
    { q: "Which chamber has the thickest wall?", options: ["Left ventricle", "Right ventricle", "Left atrium", "Right atrium"], answer: 0, explain: "It pumps blood around the whole body." },
    { q: "Which vessel carries deoxygenated blood to the lungs?", options: ["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"], answer: 0, explain: "The only artery that carries deoxygenated blood." },
    { type: "match", q: "Match each vessel to its feature.", pairs: [["Artery", "thick elastic walls"], ["Vein", "valves"], ["Capillary", "one cell thick"]], explain: "Structure matches function." },
    { type: "tf", q: "The pulmonary vein carries oxygenated blood.", answer: true, explain: "From the lungs back to the left atrium." },
    { q: "Which hormone increases heart rate in a frightening situation?", options: ["Adrenaline", "Insulin", "Oestrogen", "ADH"], answer: 0, explain: "‘Fight or flight’." },
    { q: "What blocks the coronary arteries in coronary heart disease?", options: ["Fatty deposits", "Blood clots from the lungs", "Valves"], answer: 0, explain: "Less oxygen reaches the heart muscle." },
    { q: "Which vessel carries blood from the gut to the liver?", options: ["Hepatic portal vein", "Hepatic artery", "Renal vein", "Aorta"], answer: 0, explain: "So the liver can process absorbed food." },
    { q: "What is a double circulation?", options: ["Blood passes through the heart twice in each complete circuit", "There are two hearts", "Blood flows both ways"], answer: 0, explain: "Heart → lungs → heart → body → heart." }
  ],
  exam: [
    { q: "Describe the path of blood through the heart, starting from the vena cava.", marks: 4,
      points: ["Vena cava → right atrium → right ventricle", "→ pulmonary artery → lungs", "→ pulmonary vein → left atrium → left ventricle", "→ aorta → body (valves prevent backflow)"],
      model: "Deoxygenated blood enters the right atrium from the vena cava, passes into the right ventricle and is pumped through the pulmonary artery to the lungs. Oxygenated blood returns in the pulmonary vein to the left atrium, passes into the left ventricle and is pumped out through the aorta to the body. Valves stop it flowing backwards." },
    { q: "Explain how the structure of arteries and capillaries relates to their functions.", marks: 4,
      points: ["Arteries: thick, muscular walls withstand high pressure", "Elastic walls stretch and recoil", "Capillaries: walls one cell thick for short diffusion distance", "Narrow / many capillaries give large surface area for exchange"],
      model: "Arteries carry blood at high pressure, so they have thick, muscular and elastic walls that stretch and recoil. Capillaries exchange substances with cells, so their walls are one cell thick for a short diffusion distance, and there are huge numbers of them, giving a large surface area." }
  ],
  words: [
    { w: "atrium", syl: "a-tri-um", say: "ay, tree, um", def: "An upper chamber of the heart (plural: atria)." },
    { w: "ventricle", syl: "ven-tri-cle", say: "ven, trih, kul", def: "A lower, pumping chamber of the heart." },
    { w: "pulmonary", syl: "pul-mo-nar-y", say: "pul, muh, nuh, ree", def: "To do with the lungs." },
    { w: "coronary", syl: "cor-o-nar-y", say: "korr, uh, nuh, ree", def: "As in coronary arteries, which supply the heart muscle." },
    { w: "capillary", syl: "cap-il-lar-y", say: "kuh, pil, uh, ree", def: "The smallest blood vessel." }
  ]
});

/* ---------------------------------------------------------------- 12 */
secs.push({
  id: "ig-excretion", code: "2(i)", group: G2, icon: "🫘", title: "Excretion",
  notes: [
    { h: "Excretion in plants",
      p: ["**Excretion** is removing the waste products of metabolism. In plants, **oxygen** (from photosynthesis) and **carbon dioxide** (from respiration) are waste products, lost by diffusion through the **stomata**."] },
    { h: "Organs of excretion in humans",
      table: { head: ["Organ", "Excretes"], rows: [["Lungs", "Carbon dioxide (and water vapour)"], ["Kidneys", "Urea, excess water and ions (in urine)"], ["Skin", "Sweat – water, ions and a little urea"]] } },
    { h: "The urinary system", badge: "Paper 2",
      list: ["**Kidneys** filter the blood and make urine.", "**Ureters** carry urine from the kidneys to the **bladder**, which stores it.", "The **urethra** carries urine out of the body.",
             "The kidneys have two roles: **excretion** (removing urea) and **osmoregulation** (controlling the body's water content)."] },
    { h: "The nephron", badge: "Paper 2",
      diagram: "nephron",
      list: ["**Ultrafiltration**: high blood pressure in the **glomerulus** forces small molecules – water, glucose, urea and ions – into the **Bowman's capsule**. Blood cells and proteins are too big and stay in the blood.",
             "**Selective reabsorption**: in the **proximal convoluted tubule**, **all the glucose** is reabsorbed into the blood (the body needs it for respiration).",
             "Water and ions are reabsorbed as needed; water is reabsorbed from the **collecting duct**.", "**Urine** contains water, urea and ions."] },
    { h: "ADH", badge: "Paper 2",
      list: ["**ADH** (antidiuretic hormone) is released by the **pituitary gland** when the blood is **too concentrated** (e.g. dehydration).",
             "It makes the **collecting duct** more permeable, so **more water is reabsorbed** into the blood – producing a small volume of concentrated urine.",
             "When the blood is too dilute, less ADH is released, so less water is reabsorbed – producing lots of dilute urine."] }
  ],
  cards: [
    { q: "What is excretion?", a: "Removing waste products of metabolism." },
    { q: "Which waste products do plants lose through stomata?", a: "Oxygen and carbon dioxide." },
    { q: "Name the human organs of excretion.", a: "Lungs, kidneys and skin." },
    { q: "What do the ureters do?", a: "Carry urine from the kidneys to the bladder." },
    { q: "What is ultrafiltration?", a: "High pressure in the glomerulus forcing small molecules into the Bowman's capsule." },
    { q: "Where is glucose reabsorbed?", a: "In the proximal convoluted tubule – all of it." },
    { q: "What does urine contain?", a: "Water, urea and ions." },
    { q: "What does ADH do?", a: "Makes the collecting duct more permeable so more water is reabsorbed." },
    { q: "What is osmoregulation?", a: "Controlling the water content of the body." }
  ],
  quiz: [
    { q: "Which part of the nephron does ultrafiltration happen in?", options: ["Glomerulus and Bowman's capsule", "Loop of Henle", "Collecting duct", "Bladder"], answer: 0, explain: "High pressure forces small molecules out." },
    { q: "Which substance is completely reabsorbed in a healthy kidney?", options: ["Glucose", "Urea", "Water", "Ions"], answer: 0, explain: "At the proximal convoluted tubule." },
    { type: "match", q: "Match each structure to its job.", pairs: [["Ureter", "kidney to bladder"], ["Bladder", "stores urine"], ["Urethra", "carries urine out"], ["Collecting duct", "water reabsorption"]], explain: "Know the urinary system and nephron." },
    { type: "tf", q: "Proteins pass into the Bowman's capsule during ultrafiltration.", answer: false, explain: "Proteins and blood cells are too large." },
    { q: "If you are dehydrated, what happens to ADH levels?", options: ["They increase", "They decrease", "They stay the same"], answer: 0, explain: "More water is reabsorbed; urine is concentrated." },
    { q: "Which organ releases ADH?", options: ["Pituitary gland", "Kidney", "Pancreas", "Liver"], answer: 0, explain: "It's in the brain." },
    { q: "Which organ excretes carbon dioxide?", options: ["Lungs", "Kidneys", "Skin", "Liver"], answer: 0, explain: "It's breathed out." }
  ],
  exam: [
    { q: "Describe how urine is formed in a nephron.", marks: 5,
      points: ["Ultrafiltration in the glomerulus/Bowman's capsule due to high pressure", "Filtrate contains water, glucose, urea and ions (not proteins or cells)", "All glucose is selectively reabsorbed in the proximal convoluted tubule", "Water reabsorbed (loop of Henle / collecting duct)", "Remaining urine (water, urea, ions) passes to the ureter"],
      model: "Blood enters the glomerulus at high pressure, forcing water, glucose, urea and ions into the Bowman's capsule (ultrafiltration); proteins and cells stay in the blood. In the proximal convoluted tubule all the glucose is selectively reabsorbed. Water is reabsorbed further along, especially from the collecting duct. The remaining liquid – urine containing water, urea and ions – flows to the ureter." },
    { q: "Explain how ADH helps control the water content of the blood on a hot day.", marks: 3,
      points: ["Sweating makes blood more concentrated, detected by the brain", "Pituitary releases more ADH", "Collecting duct becomes more permeable; more water reabsorbed; small volume of concentrated urine"],
      model: "On a hot day sweating makes the blood more concentrated. The pituitary gland releases more ADH, which makes the collecting ducts more permeable, so more water is reabsorbed into the blood and a small volume of concentrated urine is produced." }
  ],
  words: [
    { w: "excretion", syl: "ex-cre-tion", say: "ex, kree, shun", def: "Removing waste products of metabolism." },
    { w: "nephron", syl: "neph-ron", say: "nef, ron", def: "A filtering unit in the kidney." },
    { w: "glomerulus", syl: "glo-mer-u-lus", say: "glom, err, you, lus", def: "A knot of capillaries in the kidney." },
    { w: "ultrafiltration", syl: "ul-tra-fil-tra-tion", say: "ul, truh, fil, tray, shun", def: "Filtering small molecules out of the blood under pressure." },
    { w: "osmoregulation", syl: "os-mo-reg-u-la-tion", say: "oz, moe, reg, you, lay, shun", def: "Controlling the body's water content." }
  ]
});

/* ---------------------------------------------------------------- 13 */
secs.push({
  id: "ig-nerves", code: "2(j)", group: G2, icon: "🧠", title: "Responses, nerves and the eye",
  notes: [
    { h: "Stimulus, receptor, effector",
      list: ["Organisms respond to changes in their environment.", "A co-ordinated response needs a **stimulus** (a change), a **receptor** (detects it) and an **effector** (a muscle or gland that responds)."] },
    { h: "Plant responses",
      list: ["**Phototropism** – a response to light. **Stems** grow **towards** light (positive phototropism).", "**Geotropism** (gravitropism) – a response to gravity. **Roots** grow **downwards** (positive); **stems** grow **upwards** (negative).",
             "**Auxin**: a plant hormone made in the shoot tip. In one-sided light, auxin moves to the **shaded side**, where it makes cells **elongate** more, so the stem bends **towards** the light."] },
    { h: "Nervous and hormonal communication",
      table: { head: ["", "Nervous", "Hormonal"], rows: [["Signal", "Electrical impulses along neurones", "Chemicals (hormones) in the blood"], ["Speed", "Very fast", "Slower"], ["Duration", "Short-lived", "Longer-lasting"], ["Target", "Precise area", "Can affect many organs (target organs)"]] } },
    { h: "The nervous system",
      list: ["The **central nervous system (CNS)** is the **brain and spinal cord**. It is linked to sense organs by **nerves**.",
             "Receptors in sense organs send electrical **impulses** along **sensory neurones** to the CNS; **motor neurones** carry impulses from the CNS to effectors.",
             "A **synapse** is the gap between neurones. An impulse causes **neurotransmitter** chemicals to be released, which diffuse across the gap and trigger an impulse in the next neurone."] },
    { h: "The reflex arc",
      diagram: "reflex",
      p2: ["Reflexes are **fast and automatic** – they don't involve conscious thought, which protects the body from harm."] },
    { h: "The eye",
      diagram: "eye",
      table: { head: ["Part", "Function"], rows: [["Cornea", "Refracts (bends) light into the eye"], ["Iris", "Controls the size of the pupil"], ["Lens", "Focuses light onto the retina"], ["Retina", "Contains light receptors (rods and cones)"], ["Optic nerve", "Carries impulses to the brain"], ["Ciliary muscles & suspensory ligaments", "Change the shape of the lens"]] } },
    { h: "Focusing and light",
      table: { head: ["", "Near object", "Distant object"], rows: [["Ciliary muscles", "Contract", "Relax"], ["Suspensory ligaments", "Slacken", "Pulled tight"], ["Lens", "Fatter – bends light more", "Thinner – bends light less"]] },
      list: ["**Bright light**: circular muscles of the iris contract, radial muscles relax – **pupil gets smaller** (protects the retina).", "**Dim light**: radial muscles contract, circular muscles relax – **pupil gets bigger** (lets in more light)."] }
  ],
  cards: [
    { q: "What are the three parts of a co-ordinated response?", a: "Stimulus, receptor and effector." },
    { q: "What is phototropism?", a: "A growth response to light – stems grow towards light." },
    { q: "How do roots respond to gravity?", a: "They grow downwards (positive geotropism)." },
    { q: "How does auxin make a stem bend towards light?", a: "Auxin moves to the shaded side, where it makes cells elongate more." },
    { q: "What is the CNS made of?", a: "The brain and spinal cord." },
    { q: "What happens at a synapse?", a: "Neurotransmitters are released, diffuse across the gap and trigger an impulse in the next neurone." },
    { q: "Give the order of a reflex arc.", a: "Stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response." },
    { q: "Give two differences between nervous and hormonal communication.", a: "Nervous: electrical, fast, short-lived. Hormonal: chemical in blood, slower, longer-lasting." },
    { q: "What does the iris do?", a: "Controls the size of the pupil." },
    { q: "How does the lens change to focus on a near object?", a: "Ciliary muscles contract, suspensory ligaments slacken, the lens becomes fatter." },
    { q: "What happens to the pupil in bright light?", a: "It gets smaller (circular muscles contract)." }
  ],
  quiz: [
    { q: "Which neurone carries impulses from receptors to the CNS?", options: ["Sensory neurone", "Motor neurone", "Relay neurone"], answer: 0, explain: "Motor neurones go from the CNS to effectors." },
    { q: "Where is auxin made?", options: ["In the shoot tip", "In the roots only", "In the flowers"], answer: 0, explain: "It moves to the shaded side." },
    { type: "match", q: "Match each part of the eye to its function.", pairs: [["Retina", "contains light receptors"], ["Lens", "focuses light"], ["Iris", "controls pupil size"], ["Optic nerve", "carries impulses to brain"]], explain: "The cornea also refracts light." },
    { type: "tf", q: "Reflex actions involve conscious thought.", answer: false, explain: "They are fast and automatic." },
    { q: "What crosses a synapse?", options: ["Neurotransmitter chemicals", "Electrical impulses directly", "Blood"], answer: 0, explain: "They diffuse across the gap." },
    { q: "To focus on a distant object, the ciliary muscles…", options: ["relax", "contract", "disappear"], answer: 0, explain: "The ligaments pull tight and the lens gets thinner." },
    { q: "Which is an effector?", options: ["A muscle", "The retina", "A sensory neurone", "The skin's receptors"], answer: 0, explain: "Effectors are muscles or glands." },
    { q: "Roots grow downwards. This is…", options: ["Positive geotropism", "Negative geotropism", "Positive phototropism"], answer: 0, explain: "Towards gravity." }
  ],
  exam: [
    { q: "Describe the reflex arc involved when a person pulls their hand away from a hot object.", marks: 5,
      points: ["Stimulus (heat) detected by receptors in the skin", "Impulse along a sensory neurone to the spinal cord", "Passes across a synapse to a relay neurone", "Then to a motor neurone", "To the effector (muscle), which contracts and moves the hand away"],
      model: "Temperature receptors in the skin detect the heat. An electrical impulse travels along a sensory neurone to the spinal cord, crosses a synapse to a relay neurone, then another synapse to a motor neurone. The motor neurone carries the impulse to a muscle (the effector), which contracts and pulls the hand away." },
    { q: "Explain how a plant shoot grows towards light.", marks: 3,
      points: ["Auxin is made in the shoot tip", "In one-sided light, auxin moves/accumulates on the shaded side", "Cells on the shaded side elongate more, so the shoot bends towards the light"],
      model: "Auxin is made in the tip of the shoot. When light comes from one side, auxin moves to the shaded side. There it makes the cells elongate more than on the lit side, so the shoot bends towards the light." },
    { q: "Describe how the eye focuses on a near object.", marks: 3,
      points: ["Ciliary muscles contract", "Suspensory ligaments slacken", "Lens becomes fatter/more rounded and refracts light more strongly onto the retina"],
      model: "The ciliary muscles contract, so the suspensory ligaments slacken. The lens becomes fatter and refracts light more strongly, focusing the image onto the retina." }
  ],
  words: [
    { w: "neurone", syl: "neu-rone", say: "new, rone", def: "A nerve cell." },
    { w: "synapse", syl: "syn-apse", say: "sigh, naps", def: "The gap between two neurones." },
    { w: "phototropism", syl: "pho-to-tro-pism", say: "foe, toe, troe, pizm", def: "Growth response to light." },
    { w: "auxin", syl: "aux-in", say: "orks, in", def: "A plant growth hormone." },
    { w: "retina", syl: "ret-i-na", say: "ret, ih, nuh", def: "Light-sensitive layer at the back of the eye." }
  ]
});

/* ---------------------------------------------------------------- 14 */
secs.push({
  id: "ig-homeostasis", code: "2(j)", group: G2, icon: "🌡️", title: "Homeostasis and hormones",
  notes: [
    { h: "Homeostasis",
      p: ["**Homeostasis** is keeping a **constant internal environment**. Examples include controlling **body water content** (see 2(i) Excretion) and **body temperature** (about 37 °C)."] },
    { h: "Temperature control by the skin",
      table: { head: ["", "Too hot", "Too cold"], rows: [
        ["Sweating", "More sweat – evaporation takes heat from the skin", "Less sweat"],
        ["Blood vessels in skin", "**Vasodilation** – arterioles widen, more blood flows near the surface, more heat lost by radiation", "**Vasoconstriction** – arterioles narrow, less blood near the surface, less heat lost"],
        ["Other", "Hairs lie flat", "Shivering (muscles respire, releasing heat); hairs stand up"]] } },
    { h: "Hormones",
      table: { head: ["Hormone", "Source", "Role"], rows: [
        ["**Adrenaline**", "Adrenal glands", "‘Fight or flight’: increases heart rate, breathing rate and blood glucose"],
        ["**Insulin**", "Pancreas", "Lowers blood glucose – liver and muscles convert glucose to glycogen"],
        ["**Testosterone**", "Testes", "Male secondary sexual characteristics; sperm production"],
        ["**Oestrogen**", "Ovaries", "Female secondary sexual characteristics; repairs the uterus lining"],
        ["**Progesterone**", "Ovaries", "Maintains the uterus lining (in the cycle and pregnancy)"]] } },
    { h: "More hormones", badge: "Paper 2",
      table: { head: ["Hormone", "Source", "Role"], rows: [
        ["**ADH**", "Pituitary gland", "Increases water reabsorption in the kidney"],
        ["**FSH**", "Pituitary gland", "Causes an egg to mature in the ovary; stimulates oestrogen production"],
        ["**LH**", "Pituitary gland", "Triggers ovulation (release of the egg)"]] } },
    { h: "Blood glucose and diabetes",
      p: ["After a meal, blood glucose rises. The pancreas releases **insulin**, which makes the liver and muscles take up glucose and store it as **glycogen**, so blood glucose falls. In **type 1 diabetes** the pancreas doesn't make enough insulin, so people inject insulin and control their diet."] }
  ],
  cards: [
    { q: "What is homeostasis?", a: "Keeping a constant internal environment." },
    { q: "Give two examples of homeostasis.", a: "Controlling body temperature and body water content." },
    { q: "What is vasodilation?", a: "Widening of arterioles in the skin so more heat is lost." },
    { q: "How does sweating cool the body?", a: "Evaporation of sweat takes heat energy from the skin." },
    { q: "Why does shivering warm you?", a: "Muscle contractions increase respiration, which releases heat." },
    { q: "Where is insulin made and what does it do?", a: "In the pancreas; it lowers blood glucose." },
    { q: "Where is adrenaline made and what does it do?", a: "In the adrenal glands; it prepares the body for ‘fight or flight’." },
    { q: "What does progesterone do?", a: "Maintains the lining of the uterus." },
    { q: "What does LH do?", a: "Triggers ovulation." },
    { q: "What does FSH do?", a: "Causes an egg to mature and stimulates oestrogen production." }
  ],
  quiz: [
    { q: "Which hormone lowers blood glucose?", options: ["Insulin", "Adrenaline", "Oestrogen", "ADH"], answer: 0, explain: "It's made in the pancreas." },
    { q: "What happens to the blood vessels in the skin when you are cold?", options: ["Vasoconstriction", "Vasodilation", "They burst"], answer: 0, explain: "Less blood near the surface, so less heat lost." },
    { type: "match", q: "Match each hormone to its source.", pairs: [["Insulin", "pancreas"], ["Adrenaline", "adrenal glands"], ["Testosterone", "testes"], ["FSH", "pituitary gland"]], explain: "Oestrogen and progesterone come from the ovaries." },
    { type: "tf", q: "Hormonal responses are usually faster than nervous responses.", answer: false, explain: "Hormones travel in the blood, so they're slower but longer-lasting." },
    { q: "Which hormone triggers ovulation?", options: ["LH", "FSH", "Insulin", "ADH"], answer: 0, explain: "Released by the pituitary gland." },
    { q: "What is glucose stored as in the liver?", options: ["Glycogen", "Starch", "Fat", "Protein"], answer: 0, explain: "Insulin triggers this." },
    { q: "Which is NOT a response to being too hot?", options: ["Shivering", "Sweating", "Vasodilation", "Hairs lying flat"], answer: 0, explain: "Shivering warms you up." },
    { q: "What is the normal human body temperature?", options: ["About 37 °C", "About 30 °C", "About 42 °C"], answer: 0, explain: "Enzymes work best around here." }
  ],
  exam: [
    { q: "Explain how the skin helps to lower body temperature on a hot day.", marks: 4,
      points: ["Sweat glands produce more sweat", "Evaporation of sweat removes heat from the skin", "Vasodilation – arterioles near the skin surface widen", "More blood flows near the surface, so more heat is lost by radiation"],
      model: "Sweat glands produce more sweat, and as it evaporates it takes heat energy from the skin. Arterioles supplying the skin capillaries widen (vasodilation), so more blood flows near the surface and more heat is lost by radiation." },
    { q: "Compare the nervous and hormonal systems.", marks: 4,
      points: ["Nervous: electrical impulses; hormonal: chemicals in the blood", "Nervous is faster", "Nervous effects are short-lived; hormonal last longer", "Nervous acts on a precise area; hormones can affect several target organs"],
      model: "The nervous system uses electrical impulses along neurones, giving very fast, short-lived and precise responses. The hormonal system uses chemicals carried in the blood, which act more slowly but for longer, and can affect several target organs." }
  ],
  words: [
    { w: "homeostasis", syl: "ho-me-o-sta-sis", say: "hoh, mee, oh, stay, sis", def: "Keeping a constant internal environment." },
    { w: "vasodilation", syl: "va-so-di-la-tion", say: "vay, zoh, dye, lay, shun", def: "Widening of blood vessels." },
    { w: "vasoconstriction", syl: "va-so-con-stric-tion", say: "vay, zoh, con, strik, shun", def: "Narrowing of blood vessels." },
    { w: "adrenaline", syl: "a-dren-a-line", say: "uh, dren, uh, lin", def: "The ‘fight or flight’ hormone." },
    { w: "pituitary", syl: "pi-tu-i-tar-y", say: "pih, tew, ih, tree", def: "A gland in the brain that releases many hormones." }
  ]
});

})(window.SUBJECT.parts[1].sections);
