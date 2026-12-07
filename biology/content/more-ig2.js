/* More exam questions for IGCSE Biology (4BI1) sections 2(h)–3(a), so each topic has a bank of 20.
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

/* ---------------------------------------------------------------- 2(h) Transport in plants */
Q("ig-plant-transport", [
  ["Name the tissues that carry water and sucrose in a plant.", 2, ["Water (and minerals): xylem", "Sucrose and amino acids: phloem"], "Xylem carries water and minerals; phloem carries sucrose and amino acids."],
  ["Describe how water moves from the soil into the root hair cell.", 2, ["By osmosis", "From a dilute soil solution to the more concentrated cell sap"], "Water enters by osmosis because the soil water is more dilute than the root hair cell sap."],
  ["Define transpiration.", 2, ["Evaporation of water from the leaves (mesophyll surfaces)", "And diffusion of water vapour out through the stomata"], "The evaporation of water from inside the leaf and its diffusion out through the stomata."],
  ["Explain how transpiration pulls water up the stem.", 3, ["Water evaporates from leaves and diffuses out of stomata", "Water is drawn up the xylem to replace it", "Water molecules stick together (cohesion) forming a continuous column (transpiration stream)"], "Water lost from the leaves is replaced by water pulled up the xylem; because water molecules stick together, a continuous column is drawn up from the roots."],
  ["Explain the effect of humidity on the rate of transpiration.", 2, ["Higher humidity decreases transpiration", "Smaller concentration gradient of water vapour between leaf and air"], "In humid air the concentration gradient of water vapour is smaller, so less water diffuses out."],
  ["Explain the effect of light intensity on the rate of transpiration.", 2, ["More light increases transpiration", "Stomata open wider (for photosynthesis), so more water vapour escapes"], "In bright light the stomata open, letting more water vapour out."],
  ["Explain why transpiration is useful to a plant.", 2, ["Transports water and minerals up the plant", "Cools the leaves / provides water for photosynthesis / keeps cells turgid"], "It carries water and minerals to the leaves and cools the plant."],
  ["Explain why a potometer measures water uptake rather than transpiration exactly.", 1, ["Some water taken up is used in photosynthesis / to keep cells turgid"], "Some of the water taken up is used by the plant rather than lost."],
  { stem: "A student uses a potometer to measure water uptake by a leafy shoot. The air bubble moves 36 mm in 6 minutes. The capillary tube has a cross-sectional area of 0.5 mm².",
    parts: [
      { p: "(a)", q: "Calculate the rate of movement of the bubble in mm per minute.", marks: 1, points: ["36 ÷ 6 = 6 mm/min"], model: "36 ÷ 6 = 6 mm per minute" },
      { p: "(b)", q: "Calculate the volume of water taken up per minute in mm³.", marks: 2, points: ["6 × 0.5", "= 3 mm³ per minute"], model: "Volume = distance × area = 6 × 0.5 = 3 mm³ per minute" },
      { p: "(c)", q: "Give two precautions when setting up the potometer.", marks: 2, points: ["Cut the shoot under water (so no air enters the xylem)", "Make sure joints are airtight / dry the leaves / allow time to adjust"], model: "Cut the stem under water to stop air bubbles blocking the xylem, and seal all joints with petroleum jelly." },
      { p: "(d)", q: "Predict the effect of placing a fan near the shoot, and explain.", marks: 2, points: ["Rate increases", "Wind removes water vapour, keeping a steep concentration gradient"], model: "The bubble moves faster because moving air carries water vapour away, keeping the gradient steep." }
    ] },
  ["Explain how xylem vessels are adapted to their function.", 2, ["Hollow tubes (no cytoplasm / end walls), so water flows easily", "Lignin strengthens walls (support / prevents collapse)"], "Xylem vessels are hollow dead tubes strengthened with lignin, so water flows easily and they don't collapse."],
  ["Explain why plants wilt on a hot day.", 2, ["Water is lost by transpiration faster than it is taken up", "Cells lose turgor / become flaccid"], "More water is lost than taken in, so the cells become flaccid and the plant droops."],
  ["Explain how plants in dry places reduce water loss.", 2, ["Thick waxy cuticle / fewer stomata / stomata in pits", "Small leaves or spines / rolled leaves / hairs"], "They have thick waxy cuticles, fewer and sunken stomata, and small or rolled leaves."],
  ["Explain why stomata close at night.", 1, ["No photosynthesis so no need for CO₂ uptake; closing reduces water loss"], "There is no light for photosynthesis, so the stomata close to save water."],
  ["Explain the effect of temperature on the rate of transpiration.", 2, ["Higher temperature increases transpiration", "Water molecules have more kinetic energy, so evaporation and diffusion are faster"], "Warmer temperatures make water evaporate and diffuse faster."],
  ["Describe how you could show that water travels up the xylem.", 2, ["Stand a celery stalk in coloured dye (e.g. food colouring)", "Cut across the stem – only the xylem is stained"], "Put celery in coloured water; after a while a cross-section shows the colour only in the xylem."],
  ["Explain why mineral ions are absorbed by active transport rather than diffusion.", 2, ["Concentration of minerals is higher in the root cells than in the soil", "So they must move against the gradient, using energy"], "Minerals are more concentrated in root cells than the soil, so energy is needed to move them in."],
  ["Explain why a plant's leaves are needed for water to rise in the xylem.", 1, ["Transpiration from leaves creates the pull that draws water up"], "Water loss from the leaves produces the pull that lifts water up the stem."],
  ["Explain why putting a plastic bag over a plant reduces transpiration.", 1, ["Humidity rises inside the bag, so the concentration gradient falls"], "The air in the bag becomes humid, so less water vapour diffuses out of the leaves."]
]);

/* ---------------------------------------------------------------- 2(h) Blood and the immune system */
Q("ig-blood", [
  ["Name the four components of blood and give a function of each.", 4, ["Red blood cells – carry oxygen", "White blood cells – fight infection", "Platelets – blood clotting", "Plasma – transports substances (CO₂, glucose, urea, hormones, heat)"], "Red cells carry oxygen, white cells fight disease, platelets clot the blood and plasma carries dissolved substances."],
  ["Name five substances transported in plasma.", 3, ["Carbon dioxide, digested food (glucose / amino acids)", "Urea, hormones", "Heat energy (any five for 3; 3–4 for 2; 1–2 for 1)"], "Carbon dioxide, glucose, amino acids, urea, hormones and heat."],
  ["Explain how haemoglobin carries oxygen.", 2, ["Haemoglobin combines with oxygen in the lungs to form oxyhaemoglobin", "Releases oxygen in tissues where oxygen concentration is low"], "Haemoglobin picks up oxygen in the lungs to form oxyhaemoglobin and releases it in respiring tissues."],
  ["Describe how phagocytes destroy pathogens.", 2, ["Phagocytes engulf (ingest) pathogens", "And digest them (with enzymes)"], "Phagocytes surround and engulf pathogens, then digest them."],
  ["Describe how lymphocytes help defend the body.", 2, ["Produce antibodies", "That are specific to the antigens on a pathogen / cause pathogens to clump or be destroyed"], "Lymphocytes make antibodies that bind to the antigens on specific pathogens, helping destroy them."],
  ["What are memory cells and why are they important?", 2, ["Lymphocytes that remain after an infection", "Produce antibodies quickly and in large amounts if the same pathogen returns (immunity)"], "Memory cells stay in the blood after an infection and respond much faster and more strongly if the same pathogen returns."],
  ["Explain why vaccination gives long-term protection.", 3, ["Vaccine contains dead / weakened pathogen or antigens", "Lymphocytes make antibodies and memory cells", "On real infection memory cells produce antibodies rapidly, before symptoms"], "The vaccine's antigens trigger lymphocytes to make antibodies and memory cells; if the real pathogen arrives, antibodies are made quickly before you become ill."],
  ["Describe how blood clots.", 3, ["Platelets are exposed at a wound", "Soluble fibrinogen is converted to insoluble fibrin", "Fibrin forms a mesh that traps red blood cells, forming a clot"], "At a wound, platelets trigger the conversion of fibrinogen into fibrin threads, which form a mesh that traps blood cells."],
  ["Explain why blood clotting is important.", 2, ["Prevents blood loss", "Stops pathogens entering the wound"], "It stops bleeding and keeps pathogens out."],
  ["Explain why a red blood cell has no nucleus.", 1, ["More space for haemoglobin, so more oxygen can be carried"], "It leaves more room for haemoglobin."],
  { stem: "A graph shows antibody concentration after a first and a second infection by the same pathogen.",
    parts: [
      { p: "(a)", q: "Describe two differences between the response to the second infection and the first.", marks: 2, points: ["Antibodies are produced faster", "More antibodies produced / stays higher for longer"], model: "After the second infection antibodies are made much faster and in much larger amounts." },
      { p: "(b)", q: "Explain why the person does not become ill after the second infection.", marks: 2, points: ["Memory cells recognise the antigen", "Antibodies destroy the pathogen before it causes symptoms"], model: "Memory cells quickly produce antibodies that destroy the pathogen before it can cause disease." }
    ] },
  ["Explain why the red blood cell's biconcave shape helps it carry oxygen.", 1, ["Large surface area to volume ratio for oxygen to diffuse in and out"], "It gives a large surface area for oxygen to diffuse."],
  ["Explain why antibodies only work against one type of pathogen.", 1, ["Antibodies are specific – their shape fits only one antigen"], "Each antibody has a shape that matches only one antigen."],
  ["Explain how the number of white blood cells changes during an infection.", 1, ["Increases (lymphocytes divide / more phagocytes made)"], "It increases as the body fights the infection."],
  ["Explain why people need a new flu vaccine each year.", 2, ["Flu virus mutates, changing its antigens", "Memory cells no longer recognise it"], "The flu virus changes its antigens, so memory cells from old vaccines don't recognise the new strain."],
  ["Explain why a person with fewer platelets might bruise easily.", 1, ["Blood does not clot quickly, so more bleeds under the skin"], "Their blood takes longer to clot, so they bleed more under the skin."],
  ["Explain why white blood cells can squeeze out of capillaries.", 1, ["To reach infected tissues / engulf pathogens in tissues"], "So they can get to infected tissues outside the blood vessels."],
  ["Explain why the body's first infection with a pathogen makes you ill but vaccination does not.", 2, ["First infection: lymphocytes take time to make antibodies, so the pathogen multiplies", "Vaccine contains a harmless (dead / weakened) form, so it cannot cause the disease"], "With a real first infection, antibody production is slow so the pathogen multiplies; a vaccine is harmless, so you get immunity without being ill."]
]);

/* ---------------------------------------------------------------- 2(h) The heart and circulation */
Q("ig-heart", [
  ["Name the four chambers of the heart and the blood vessel leaving each ventricle.", 3, ["Right and left atria; right and left ventricles", "Right ventricle → pulmonary artery", "Left ventricle → aorta"], "Right atrium, right ventricle, left atrium, left ventricle. The pulmonary artery leaves the right ventricle and the aorta leaves the left."],
  ["Explain why the left ventricle wall is thicker than the right.", 2, ["It pumps blood around the whole body", "Needs higher pressure / more force (right pumps only to the lungs)"], "The left ventricle has to pump blood all round the body, which needs much higher pressure than pumping to the nearby lungs."],
  ["Explain the function of the heart valves.", 1, ["Prevent backflow of blood"], "They stop blood flowing backwards."],
  ["Explain why humans have a double circulation.", 2, ["Blood passes through the heart twice for each circuit of the body", "Allows high pressure to the body after returning from the lungs (efficient oxygen delivery)"], "Blood goes through the heart twice per circuit, so it can be pumped at high pressure to the body after picking up oxygen in the lungs."],
  ["Explain how heart rate changes during exercise and why.", 3, ["Heart rate increases", "Muscles need more oxygen and glucose for respiration", "And more carbon dioxide must be removed"], "Heart rate rises because the muscles respire faster and need more oxygen and glucose, and more carbon dioxide must be removed."],
  ["Explain how adrenaline affects the heart.", 2, ["Increases heart rate", "So more oxygen and glucose reach the muscles (fight or flight)"], "Adrenaline makes the heart beat faster, supplying muscles with more oxygen and glucose."],
  ["Give three risk factors for coronary heart disease.", 3, ["Smoking", "High-fat diet / high cholesterol / obesity", "Lack of exercise / high blood pressure / genetics / stress"], "Smoking, a diet high in saturated fat, and lack of exercise."],
  ["Explain how coronary heart disease can cause a heart attack.", 3, ["Fatty deposits build up in coronary arteries", "Arteries narrow / blood clots form", "Less oxygen reaches heart muscle, so it dies"], "Fatty deposits narrow the coronary arteries or cause clots, so heart muscle gets too little oxygen and dies."],
  ["Explain how the structure of a vein relates to its function.", 2, ["Wide lumen / thin walls as blood is at low pressure", "Valves prevent backflow"], "Veins have thin walls and a wide lumen because the pressure is low, and valves stop blood flowing backwards."],
  ["Explain why arteries have thick, elastic walls.", 2, ["Blood is at high pressure", "Elastic tissue stretches and recoils to smooth the flow / maintain pressure"], "Arteries carry blood at high pressure; the thick elastic walls withstand it and recoil to keep the blood flowing."],
  ["Name the blood vessels that carry blood to and from the lungs, liver and kidneys.", 3, ["Lungs: pulmonary artery / pulmonary vein", "Liver: hepatic artery / hepatic vein (and hepatic portal vein)", "Kidneys: renal artery / renal vein"], "Lungs: pulmonary artery and vein. Liver: hepatic artery, hepatic portal vein and hepatic vein. Kidneys: renal artery and vein."],
  ["Name the blood vessel that supplies the heart muscle with oxygen.", 1, ["Coronary artery"], "The coronary arteries."],
  { stem: "A student measures her pulse before, during and after running.", table: { head: ["Time in minutes", "0 (rest)", "2", "4", "6 (stop)", "8", "10"], rows: [["Pulse rate in beats per minute", "70", "120", "140", "145", "100", "75"]] },
    parts: [
      { p: "(a)", q: "Calculate the percentage increase from rest to the maximum.", marks: 2, points: ["(145 − 70) ÷ 70 × 100", "= 107%"], model: "(145 − 70) ÷ 70 × 100 = 107%" },
      { p: "(b)", q: "Explain why the pulse takes time to return to normal.", marks: 2, points: ["Oxygen debt must be repaid", "To break down lactic acid / remove CO₂"], model: "Extra oxygen is still needed to break down lactic acid, so the heart keeps beating fast for a while." },
      { p: "(c)", q: "Suggest how a fitter person's results would differ.", marks: 2, points: ["Lower resting heart rate", "Returns to resting rate faster"], model: "A fitter person would have a lower resting rate and recover faster." }
    ] },
  ["Explain why capillaries have walls one cell thick.", 1, ["Short diffusion distance for exchange of substances with tissues"], "So substances can diffuse quickly between the blood and the cells."],
  ["Describe how the heart is made to beat (in simple terms).", 1, ["Heart muscle contracts (cardiac muscle) in a regular rhythm set by a pacemaker"], "Cardiac muscle contracts rhythmically, controlled by the heart's natural pacemaker."],
  ["Describe two treatments for coronary heart disease.", 2, ["Stent to open the artery", "Bypass surgery / statins / aspirin"], "A stent can hold the artery open, or a bypass operation can route blood around the blockage."],
  ["Explain why the pulmonary vein is unusual.", 1, ["It is a vein that carries oxygenated blood"], "It is the only vein that carries oxygenated blood (from the lungs to the heart)."],
  ["Explain how the semilunar valves work.", 2, ["Open when ventricles contract to let blood into arteries", "Close when ventricles relax to stop blood flowing back"], "They open when the ventricles contract and shut when they relax, stopping blood flowing back into the heart."]
]);

/* ---------------------------------------------------------------- 2(i) Excretion */
Q("ig-excretion", [
  ["Name the excretory products of the lungs, kidneys and skin.", 3, ["Lungs: carbon dioxide", "Kidneys: urea (and water, salts)", "Skin: sweat (water, salts, urea)"], "The lungs excrete carbon dioxide, the kidneys urea, and the skin sweat."],
  ["Explain the difference between excretion and egestion.", 2, ["Excretion: removal of waste made by cell metabolism (e.g. urea, CO₂)", "Egestion: removal of undigested food that was never in cells"], "Excretion removes metabolic waste made by cells; egestion removes undigested food."],
  ["Name the parts of the urinary system.", 3, ["Kidneys, ureters", "Bladder", "Urethra"], "Kidneys, ureters, bladder and urethra."],
  ["Where is urea made, and from what?", 2, ["Liver", "From excess amino acids (deamination)"], "In the liver, by breaking down excess amino acids."],
  ["Describe ultrafiltration in the kidney.", 3, ["Blood at high pressure in the glomerulus", "Small molecules (water, glucose, urea, salts) are forced into the Bowman's capsule", "Large molecules (proteins) and blood cells stay in the blood"], "High pressure in the glomerulus forces water, glucose, urea and salts into the Bowman's capsule, while proteins and cells stay in the blood."],
  ["Describe selective reabsorption in the nephron.", 2, ["All the glucose is reabsorbed (in the proximal convoluted tubule)", "By active transport / into the blood"], "All glucose and some salts and water are taken back into the blood from the tubule."],
  ["Explain why glucose is not normally found in urine.", 2, ["All glucose is reabsorbed", "In the first convoluted tubule"], "All the filtered glucose is reabsorbed back into the blood."],
  ["Explain why protein is not normally found in urine.", 1, ["Protein molecules are too large to be filtered out of the glomerulus"], "Proteins are too big to pass into the Bowman's capsule."],
  ["Describe where water is reabsorbed and how ADH controls it.", 3, ["Water reabsorbed from the collecting duct", "ADH makes the collecting duct more permeable", "More water reabsorbed, so urine is more concentrated"], "Water is reabsorbed in the collecting duct; ADH increases its permeability so more water returns to the blood."],
  ["Where is ADH released from?", 1, ["Pituitary gland"], "The pituitary gland."],
  { stem: "The table shows the concentrations of some substances in blood plasma, filtrate and urine.", table: { head: ["Substance", "Plasma in g/dm³", "Filtrate in g/dm³", "Urine in g/dm³"], rows: [["protein", "80", "0", "0"], ["glucose", "1.0", "1.0", "0"], ["urea", "0.3", "0.3", "20"]] },
    parts: [
      { p: "(a)", q: "Explain why there is no protein in the filtrate.", marks: 1, points: ["Protein molecules are too large to pass through the glomerulus walls"], model: "Proteins are too big to be filtered." },
      { p: "(b)", q: "Explain why there is glucose in the filtrate but none in the urine.", marks: 2, points: ["Glucose is small enough to be filtered", "All of it is reabsorbed in the tubule"], model: "Glucose is filtered but then all of it is reabsorbed into the blood." },
      { p: "(c)", q: "Calculate how many times more concentrated urea is in urine than in filtrate, and explain why.", marks: 2, points: ["20 ÷ 0.3 = 67 times", "Water is reabsorbed, concentrating the urea"], model: "20 ÷ 0.3 ≈ 67 times. Water is reabsorbed but urea is not, so it becomes concentrated." }
    ] },
  ["Explain how the volume of urine changes on a cold day.", 2, ["More urine (dilute)", "Less sweating, so less ADH released"], "On a cold day you sweat less, so less ADH is released and you produce more dilute urine."],
  ["Explain why a person who has drunk a lot of water produces dilute urine.", 2, ["Blood water content rises, so less ADH released", "Collecting duct less permeable, less water reabsorbed"], "High water content means less ADH, so less water is reabsorbed and urine is dilute."],
  ["Describe the role of the glomerulus.", 1, ["Knot of capillaries where blood is filtered under high pressure"], "It is a knot of capillaries where blood is filtered under high pressure."],
  ["Describe the structure of a nephron in order.", 3, ["Bowman's capsule (around glomerulus)", "Proximal convoluted tubule, loop of Henle", "Distal convoluted tubule, collecting duct"], "Bowman's capsule, proximal convoluted tubule, loop of Henle, distal convoluted tubule, collecting duct."],
  ["Explain why the kidneys are important for homeostasis.", 2, ["Control the water content of the blood (osmoregulation)", "Remove urea / control salt levels"], "They control blood water and salt levels and remove urea."],
  ["Explain why the cells of the proximal convoluted tubule have many mitochondria.", 2, ["Glucose is reabsorbed by active transport", "Needs energy from respiration"], "Active transport of glucose needs energy, which mitochondria supply."],
  ["Explain why the loop of Henle is important.", 1, ["It helps reabsorb water / produces concentrated urine (by creating a salt gradient)"], "It helps the kidney reabsorb water so concentrated urine can be made."]
]);

/* ---------------------------------------------------------------- 2(j) Responses, nerves and the eye */
Q("ig-nerves", [
  ["Define stimulus, receptor and effector.", 3, ["Stimulus: a change in the environment", "Receptor: detects a stimulus", "Effector: a muscle or gland that brings about a response"], "A stimulus is a change; a receptor detects it; an effector (muscle or gland) responds."],
  ["Name the parts of the central nervous system.", 2, ["Brain", "Spinal cord"], "The brain and spinal cord."],
  ["Describe the pathway of a nerve impulse from receptor to effector.", 3, ["Receptor → sensory neurone", "Relay neurone (in CNS)", "Motor neurone → effector"], "Receptor → sensory neurone → relay neurone → motor neurone → effector."],
  ["Explain why reflexes are important.", 2, ["Fast / automatic responses", "Protect the body from harm"], "They are rapid, automatic responses that protect the body."],
  ["Describe how a nerve impulse crosses a synapse.", 3, ["Impulse arrives and releases a neurotransmitter chemical", "Chemical diffuses across the gap", "Binds to receptors on the next neurone and starts a new impulse"], "The impulse causes a neurotransmitter to be released; it diffuses across the gap and binds to the next neurone, triggering a new impulse."],
  ["Explain why impulses only travel in one direction across a synapse.", 1, ["Neurotransmitter is released only from one side and receptors are only on the other"], "Neurotransmitter is only released by the first neurone and receptors are only on the second."],
  ["Describe the functions of the cornea, iris and lens.", 3, ["Cornea: refracts (bends) light", "Iris: controls the amount of light entering (pupil size)", "Lens: focuses light on the retina"], "The cornea bends light, the iris controls the pupil size and the lens focuses light onto the retina."],
  ["Describe the role of the retina and optic nerve.", 2, ["Retina contains light receptors (rods and cones)", "Optic nerve carries impulses to the brain"], "The retina's rods and cones detect light; the optic nerve carries impulses to the brain."],
  ["Describe how the pupil responds to bright light.", 3, ["Circular muscles of the iris contract", "Radial muscles relax", "Pupil becomes smaller, letting in less light"], "In bright light the circular muscles contract and radial muscles relax, making the pupil smaller."],
  ["Describe how the eye focuses on a distant object.", 3, ["Ciliary muscles relax", "Suspensory ligaments tighten", "Lens is pulled thin, less refraction"], "The ciliary muscles relax, the suspensory ligaments tighten and pull the lens thin, so light is bent less."],
  ["What is the difference between rods and cones?", 2, ["Rods: work in dim light, black and white", "Cones: colour vision, need bright light"], "Rods work in dim light; cones detect colour in bright light."],
  ["Define phototropism and geotropism (gravitropism).", 2, ["Phototropism: growth response to light", "Geotropism: growth response to gravity"], "Phototropism is a growth response to light; geotropism is a growth response to gravity."],
  ["Explain how auxin causes roots to grow downwards.", 2, ["Auxin collects on the lower side of the root", "In roots auxin inhibits growth, so the upper side grows faster and the root bends down"], "Auxin gathers on the lower side, where it slows root growth, so the root curves downward."],
  { stem: "Shoots were grown in boxes with light from one side. Shoot A was intact; shoot B had its tip removed; shoot C had its tip covered with foil.",
    parts: [
      { p: "(a)", q: "Predict and explain what happens to shoot A.", marks: 2, points: ["Bends towards the light", "Auxin moves to the shaded side, causing more growth there"], model: "It bends towards the light, because auxin builds up on the shaded side and makes those cells elongate more." },
      { p: "(b)", q: "Explain what happens to shoots B and C.", marks: 2, points: ["They do not bend", "The tip produces auxin / detects light; without it (or with it covered) there is no unequal growth"], model: "Neither bends: the tip produces auxin and detects the light, so removing or covering it stops the response." }
    ] },
  ["Explain why plants grow towards light.", 1, ["To get more light for photosynthesis"], "So their leaves receive more light for photosynthesis."],
  ["Explain why the brain is described as coordinating responses.", 1, ["It receives information from receptors and sends impulses to the right effectors"], "It processes information from receptors and decides which effectors respond."],
  ["Explain why a reflex does not involve the conscious brain.", 1, ["The relay neurone is in the spinal cord, so the response is faster"], "The impulse passes through the spinal cord, saving time."]
]);

/* ---------------------------------------------------------------- 2(j) Homeostasis and hormones */
Q("ig-homeostasis", [
  ["Define homeostasis.", 1, ["Maintaining a constant internal environment"], "Keeping the internal conditions of the body constant."],
  ["Give two conditions in the body that are controlled by homeostasis.", 2, ["Body temperature", "Water content of the blood / blood glucose"], "Body temperature and blood water content."],
  ["Name the glands that produce ADH, adrenaline, insulin, testosterone, progesterone and oestrogen.", 3, ["ADH: pituitary; adrenaline: adrenal glands", "Insulin: pancreas; testosterone: testes", "Progesterone and oestrogen: ovaries (all six for 3; 4–5 for 2; 2–3 for 1)"], "ADH – pituitary; adrenaline – adrenal glands; insulin – pancreas; testosterone – testes; oestrogen and progesterone – ovaries."],
  ["Give two effects of adrenaline.", 2, ["Increases heart rate", "Increases breathing rate / blood glucose / dilates pupils / diverts blood to muscles"], "It speeds up the heart and raises blood glucose to prepare for fight or flight."],
  ["Describe how insulin controls blood glucose.", 3, ["When blood glucose rises the pancreas releases insulin", "Insulin causes the liver (and muscles) to convert glucose to glycogen", "Blood glucose falls"], "When glucose is high, the pancreas releases insulin, which makes the liver store glucose as glycogen, lowering blood glucose."],
  ["Describe how glucagon controls blood glucose.", 2, ["Released by the pancreas when blood glucose is low", "Causes the liver to convert glycogen back to glucose"], "When glucose is low the pancreas releases glucagon, which makes the liver turn glycogen back into glucose."],
  ["Explain what is meant by negative feedback.", 2, ["A change from the normal level", "Triggers a response that returns it to normal"], "When a level changes, the body responds to reverse the change and bring it back to normal."],
  ["Describe how the body responds to being too cold.", 4, ["Shivering – muscles contract, releasing heat by respiration", "Vasoconstriction – arterioles to skin narrow, less heat lost", "Less sweating", "Hairs stand up, trapping a layer of air"], "We shiver to make heat, blood vessels in the skin constrict, sweating stops, and hairs stand up to trap air."],
  ["Explain how vasodilation helps cool the body.", 2, ["Arterioles near the skin surface widen", "More blood flows near the surface, so more heat is lost by radiation"], "The blood vessels supplying the skin widen, so more blood flows near the surface and loses heat."],
  ["Explain why sweating cools the body.", 1, ["Evaporation of sweat takes heat energy from the skin"], "As sweat evaporates it takes heat from the skin."],
  ["Name the part of the brain that monitors body temperature.", 1, ["Hypothalamus"], "The hypothalamus."],
  ["Explain the difference between type 1 diabetes and how it is treated.", 2, ["Pancreas does not produce enough insulin", "Treated with insulin injections (and controlled diet)"], "In type 1 diabetes the pancreas makes too little insulin, so it is treated with insulin injections."],
  { stem: "A person drinks a glucose drink. Their blood glucose is measured.", table: { head: ["Time in minutes", "0", "30", "60", "90", "120"], rows: [["Blood glucose in mg/100 cm³", "90", "140", "120", "100", "90"]] },
    parts: [
      { p: "(a)", q: "Explain the rise in blood glucose between 0 and 30 minutes.", marks: 1, points: ["Glucose absorbed from the gut into the blood"], model: "Glucose from the drink is absorbed into the blood." },
      { p: "(b)", q: "Explain the fall after 30 minutes.", marks: 2, points: ["Insulin is released by the pancreas", "Liver converts glucose to glycogen / cells take up glucose"], model: "The pancreas releases insulin, which makes the liver store glucose as glycogen and cells take up glucose." },
      { p: "(c)", q: "Suggest how the results would differ for a person with type 1 diabetes.", marks: 2, points: ["Glucose rises higher", "Stays high for longer / does not return to normal"], model: "Blood glucose would rise higher and stay high, because little insulin is made." }
    ] },
  ["Compare the speed and duration of nervous and hormonal responses.", 2, ["Nervous: fast and short-lived", "Hormonal: slower and longer-lasting"], "Nerves act quickly and briefly; hormones act more slowly but for longer."],
  ["Explain how hormones reach their target organs.", 1, ["Carried in the blood (plasma)"], "They are carried in the blood."],
  ["Give the role of testosterone.", 1, ["Development of male secondary sexual characteristics (e.g. voice breaks, facial hair) / sperm production"], "It controls male secondary sexual characteristics."],
  ["Explain why a person's skin goes pale in the cold.", 1, ["Vasoconstriction – less blood flows near the skin surface"], "Blood vessels near the skin narrow, so less blood flows there."],
  ["Explain why body temperature must be kept around 37 °C.", 1, ["Optimum temperature for enzymes"], "It is the best temperature for the body's enzymes."]
]);

/* ---------------------------------------------------------------- 3(a) Reproduction in plants */
Q("ig-plant-repro", [
  ["Explain the difference between sexual and asexual reproduction.", 3, ["Sexual: two parents / fusion of gametes", "Offspring are genetically different (variation)", "Asexual: one parent, offspring are genetically identical (clones)"], "Sexual reproduction involves fusion of male and female gametes and produces varied offspring; asexual involves one parent and produces identical clones."],
  ["Give two advantages of asexual reproduction for plants.", 2, ["Fast / no need for pollination or a mate", "Offspring identical, so well suited to the same environment"], "It is quick and doesn't need pollinators, and the offspring keep the parent's good features."],
  ["Give one disadvantage of asexual reproduction.", 1, ["No variation, so all could be killed by a disease or change in environment"], "With no variation, the whole population could be wiped out by one disease."],
  ["Describe how strawberry plants reproduce naturally by asexual reproduction.", 2, ["Runners (stolons) grow out from the parent along the ground", "New plants form where they touch the soil and grow roots"], "Strawberries send out runners that grow roots and form new plants."],
  ["Describe how to take a plant cutting.", 3, ["Cut a piece of stem with a few leaves", "Dip the end in rooting powder (auxins)", "Plant in moist compost and cover with a plastic bag"], "Cut a short shoot, dip it in rooting powder, plant it in damp compost and cover it to keep it humid."],
  ["Explain why a cutting is covered with a plastic bag.", 1, ["Keeps the air humid to reduce water loss (it has no roots yet)"], "To reduce water loss until roots grow."],
  ["Describe the structure of an insect-pollinated flower.", 3, ["Large brightly coloured petals and scent", "Nectaries", "Anthers and stigmas inside the flower; sticky / large pollen"], "Large coloured petals, scent and nectar attract insects; the anthers and stigma are inside the flower and the pollen is sticky."],
  ["Describe the structure of a wind-pollinated flower.", 3, ["Small, dull petals / no scent or nectar", "Anthers hang outside the flower", "Large feathery stigmas; light, small pollen in large amounts"], "Small dull petals, anthers hanging out, feathery stigmas and lots of light pollen."],
  ["Describe fertilisation in a flowering plant.", 3, ["Pollen grain lands on stigma and grows a pollen tube", "Tube grows down the style to the ovule (through the micropyle)", "Male nucleus fuses with the female nucleus in the ovule"], "A pollen tube grows from the stigma down the style into the ovule, and the male nucleus fuses with the egg nucleus."],
  ["Name the conditions needed for germination.", 3, ["Water", "Oxygen", "Suitable temperature (warmth)"], "Water, oxygen and warmth."],
  ["Explain why seeds need oxygen to germinate.", 1, ["For aerobic respiration to release energy for growth"], "For respiration, to release energy for growth."],
  ["Explain how a seed gets energy before it can photosynthesise.", 2, ["Stored food (starch) in the cotyledons / endosperm", "Digested by enzymes and used in respiration"], "Stored food in the seed is digested by enzymes and used in respiration."],
  { stem: "A student sets up four tubes of cress seeds. A: damp cotton wool, 20 °C. B: dry cotton wool, 20 °C. C: damp cotton wool, 4 °C (fridge). D: boiled water with oil layer, 20 °C.",
    parts: [
      { p: "(a)", q: "Predict which tube's seeds germinate.", marks: 1, points: ["A only"], model: "Only tube A." },
      { p: "(b)", q: "Explain the results of B, C and D.", marks: 3, points: ["B: no water", "C: too cold (enzymes too slow)", "D: no oxygen"], model: "B has no water, C is too cold for enzymes to work, and D has no oxygen." }
    ] },
  ["Explain why many flowers are adapted to prevent self-pollination.", 1, ["Cross-pollination increases genetic variation"], "Cross-pollination gives more variation in the offspring."],
  ["What happens to the ovary and the petals after fertilisation?", 2, ["Ovary develops into the fruit", "Petals wither and fall off"], "The ovary becomes the fruit and the petals fall off."],
  ["Explain why seed dispersal is important.", 2, ["Reduces competition with the parent plant", "For light, water and minerals / colonises new areas"], "Spreading seeds avoids competition with the parent for light, water and nutrients."],
  ["Explain why commercial growers use cuttings rather than seeds.", 2, ["Plants are identical to the parent (keeps desired characteristics)", "Faster / cheaper"], "Cuttings produce identical plants with the parent's good features, quickly and cheaply."],
  ["Explain why the pollen of wind-pollinated plants is produced in large amounts.", 1, ["Most is wasted, so large numbers increase the chance some reaches a stigma"], "Most pollen does not reach a stigma, so lots are needed."]
]);

/* ---------------------------------------------------------------- 3(a) Reproduction in humans */
Q("ig-human-repro", [
  ["Describe the function of the testes, sperm duct and prostate gland.", 3, ["Testes: produce sperm and testosterone", "Sperm duct: carries sperm to the urethra", "Prostate gland: adds fluid (nutrients) to sperm to make semen"], "The testes make sperm, the sperm duct carries it, and the prostate adds fluid to make semen."],
  ["Describe the function of the ovaries, oviduct and uterus.", 3, ["Ovaries: produce eggs and hormones", "Oviduct: carries egg to uterus; site of fertilisation", "Uterus: where the fetus develops"], "Ovaries release eggs, the oviduct carries the egg and is where fertilisation happens, and the uterus holds the developing fetus."],
  ["Describe the role of FSH and LH in the menstrual cycle.", 2, ["FSH: causes an egg to mature (in a follicle) / stimulates oestrogen", "LH: causes ovulation (release of the egg)"], "FSH makes an egg mature; LH triggers ovulation."],
  ["Explain why progesterone levels stay high during pregnancy.", 2, ["Keeps the uterus lining thick", "So the embryo / placenta is maintained (no menstruation)"], "Progesterone maintains the thick uterus lining so the pregnancy continues."],
  ["Give the roles of the amniotic fluid and the umbilical cord.", 2, ["Amniotic fluid protects the fetus from bumps / supports it", "Umbilical cord links the fetus to the placenta (carries blood)"], "Amniotic fluid cushions the fetus; the umbilical cord carries blood between the fetus and placenta."],
  ["Name two substances that pass from the mother to the fetus and one that passes from the fetus to the mother.", 3, ["Oxygen", "Glucose / amino acids / antibodies / water", "Carbon dioxide / urea"], "Oxygen and glucose pass to the fetus; carbon dioxide and urea pass back to the mother."],
  ["Explain why the mother's and fetus's blood do not mix.", 2, ["Blood pressures / blood groups may differ", "Prevents harm to the fetus / immune reaction"], "Different blood pressures and blood groups could harm the fetus, so the bloods are kept separate."],
  ["Name two harmful substances that can cross the placenta.", 2, ["Alcohol / nicotine / carbon monoxide", "Some drugs / viruses (e.g. rubella, HIV)"], "Alcohol and nicotine (also some viruses)."],
  ["Give two secondary sexual characteristics controlled by oestrogen.", 2, ["Breast development", "Widening of hips / menstrual cycle starts / pubic hair"], "Breast development and widening of the hips."],
  ["Give two secondary sexual characteristics controlled by testosterone.", 2, ["Voice deepens", "Facial / body hair grows / muscles develop / sperm production"], "Deeper voice and growth of facial hair."],
  ["Explain how a sperm cell is adapted.", 3, ["Tail (flagellum) to swim", "Many mitochondria to release energy", "Acrosome with enzymes to penetrate the egg; haploid nucleus"], "A tail to swim, mitochondria for energy and an acrosome with enzymes to get into the egg."],
  ["Explain how an egg cell is adapted.", 2, ["Large cytoplasm with food store for the embryo", "Membrane changes after fertilisation to stop more sperm entering / haploid nucleus"], "It has a large food store and its membrane changes after fertilisation to block other sperm."],
  { stem: "The graph of a woman's hormone levels shows oestrogen peaking at day 12, LH peaking at day 14, and progesterone highest from day 18 to 24, then falling.",
    parts: [
      { p: "(a)", q: "On which day does ovulation occur? Explain.", marks: 2, points: ["Day 14", "LH peak triggers ovulation"], model: "Day 14, because the LH surge triggers ovulation." },
      { p: "(b)", q: "Explain what happens when progesterone falls at the end of the cycle.", marks: 2, points: ["Uterus lining is no longer maintained", "It breaks down – menstruation"], model: "Without progesterone, the uterus lining breaks down and menstruation starts." }
    ] },
  ["What is the role of oestrogen in the menstrual cycle?", 2, ["Causes the uterus lining to thicken / repair", "Inhibits FSH / stimulates LH"], "Oestrogen builds up the uterus lining and triggers the LH surge."],
  ["Explain why fertilisation is more likely around day 14.", 1, ["An egg has just been released (ovulation)"], "That is when an egg is released into the oviduct."],
  ["Explain what is meant by a haploid gamete.", 1, ["Contains one set of chromosomes (23 in humans)"], "A sex cell with a single set of chromosomes."],
  ["Explain why the placenta has a large surface area.", 1, ["For rapid exchange (diffusion) of substances between mother and fetus"], "So substances can be exchanged quickly between the mother's and baby's blood."],
  ["Explain why a pregnant woman is advised not to smoke.", 2, ["Carbon monoxide reduces oxygen reaching the fetus", "Low birth weight / premature birth"], "Carbon monoxide reduces oxygen supply, so the baby may be born small or early."]
]);

})(window.SUBJECT.parts[1].sections);
