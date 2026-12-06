/* Biology – Year 9 (KS3) topics 6–10. Same format as ks3-1.js. */
(function (secs) {

/* ---------------------------------------------------------------- 6 */
secs.push({
  id: "drugs", icon: "💊", title: "Drugs and health",
  notes: [
    { h: "What is a drug?",
      p: ["A **drug** is a chemical that changes the way the body works."],
      list: ["**Medicinal drugs** help treat illness, e.g. paracetamol (painkiller) and antibiotics (kill bacteria).", "**Recreational drugs** are taken for enjoyment, e.g. caffeine, alcohol, nicotine and illegal drugs."] },
    { h: "Types of drug",
      table: { head: ["Type", "Effect", "Examples"], rows: [
        ["**Stimulants**", "Speed up the nervous system", "Caffeine, nicotine"], ["**Depressants**", "Slow down the nervous system and reactions", "Alcohol, solvents"],
        ["**Painkillers**", "Reduce pain", "Paracetamol, morphine"], ["**Hallucinogens**", "Change what you see and hear", "LSD"]] } },
    { h: "Addiction",
      p: ["Some drugs are **addictive** – the body becomes dependent on them. Stopping causes unpleasant **withdrawal symptoms**, such as headaches, shaking and anxiety. Over time a person may need more of the drug to get the same effect (**tolerance**)."] },
    { h: "Alcohol",
      list: ["A **depressant**: slows reactions and affects judgement and coordination – which is why drink-driving is dangerous.",
             "Long-term heavy drinking damages the **liver** (cirrhosis) and the brain, and increases the risk of some cancers and heart disease.",
             "Drinking in pregnancy can harm the developing baby."] },
    { h: "Smoking",
      list: ["**Nicotine** – addictive; increases heart rate.", "**Tar** – causes cancers; damages cilia in the airways.",
             "**Carbon monoxide** – reduces the oxygen carried by red blood cells.", "Smoking increases the risk of heart disease, strokes, bronchitis and lung cancer."] },
    { h: "Illegal drugs and the law",
      p: ["In the UK, illegal drugs are put into classes **A, B and C** under the **Misuse of Drugs Act (1971)**. Class A drugs carry the most serious penalties. Illegal drugs can damage health, cause addiction and affect behaviour, school and relationships."] }
  ],
  cards: [
    { q: "What is a drug?", a: "A chemical that changes the way the body works." },
    { q: "What is a stimulant? Give an example.", a: "A drug that speeds up the nervous system, e.g. caffeine or nicotine." },
    { q: "What is a depressant? Give an example.", a: "A drug that slows down the nervous system, e.g. alcohol." },
    { q: "What are withdrawal symptoms?", a: "Unpleasant effects when an addicted person stops taking a drug." },
    { q: "Which organ is damaged by heavy drinking?", a: "The liver (also the brain)." },
    { q: "Which substance in cigarettes is addictive?", a: "Nicotine." },
    { q: "What does tar in cigarette smoke do?", a: "Causes cancer and damages cilia." },
    { q: "What does carbon monoxide do?", a: "Reduces the oxygen carried by red blood cells." },
    { q: "What do antibiotics do?", a: "Kill bacteria – they don't work on viruses." }
  ],
  quiz: [
    { q: "Which of these is a depressant?", options: ["Alcohol", "Caffeine", "Nicotine"], answer: 0, explain: "It slows down the nervous system." },
    { q: "Which of these is a stimulant?", options: ["Caffeine", "Alcohol", "Paracetamol"], answer: 0, explain: "It speeds up the nervous system." },
    { type: "match", q: "Match each substance in cigarette smoke to its effect.", pairs: [["Nicotine", "addictive"], ["Tar", "causes cancer"], ["Carbon monoxide", "reduces oxygen in blood"]], explain: "Three harmful parts of smoke." },
    { type: "tf", q: "Antibiotics can cure illnesses caused by viruses.", answer: false, explain: "Antibiotics only kill bacteria." },
    { q: "Why is drink-driving dangerous?", options: ["Alcohol slows reactions and affects judgement", "Alcohol makes you see better", "Alcohol speeds up reactions"], answer: 0, explain: "It is a depressant." },
    { q: "What is tolerance?", options: ["Needing more of a drug to get the same effect", "Being allergic to a drug", "Stopping a drug"], answer: 0, explain: "It often comes with addiction." },
    { q: "What disease of the liver can be caused by alcohol?", options: ["Cirrhosis", "Asthma", "Scurvy", "Anaemia"], answer: 0, explain: "The liver becomes scarred." },
    { q: "Under UK law, which class of illegal drug carries the most serious penalties?", options: ["Class A", "Class B", "Class C"], answer: 0, explain: "Set out in the Misuse of Drugs Act 1971." }
  ],
  exam: [
    { q: "Explain the difference between a stimulant and a depressant, giving an example of each.", marks: 4,
      points: ["Stimulant speeds up the nervous system", "Example: caffeine or nicotine", "Depressant slows down the nervous system", "Example: alcohol"],
      model: "A stimulant, like caffeine, speeds up the nervous system, making you feel more alert. A depressant, like alcohol, slows the nervous system down, slowing reactions." },
    { q: "Explain why someone who is addicted to nicotine finds it hard to stop smoking.", marks: 2,
      points: ["The body becomes dependent on nicotine", "Stopping causes withdrawal symptoms (e.g. cravings, irritability)"],
      model: "Their body has become dependent on nicotine, so when they stop they get withdrawal symptoms such as cravings, irritability and anxiety." },
    { q: "Describe two long-term effects of drinking large amounts of alcohol.", marks: 2,
      points: ["Liver damage (cirrhosis)", "Brain damage / heart disease / some cancers / addiction"],
      model: "Heavy drinking over many years can cause liver damage (cirrhosis) and brain damage, and increases the risk of heart disease." }
  ],
  words: [
    { w: "stimulant", syl: "stim-u-lant", say: "stim, you, lunt", def: "A drug that speeds up the nervous system." },
    { w: "depressant", syl: "de-pres-sant", say: "dih, press, unt", def: "A drug that slows down the nervous system.", tip: "Double **ss**." },
    { w: "addiction", syl: "ad-dic-tion", say: "uh, dick, shun", def: "Being dependent on a drug.", tip: "Double **dd**." },
    { w: "withdrawal", syl: "with-draw-al", say: "with, draw, ul", def: "Unpleasant symptoms when stopping a drug." },
    { w: "nicotine", syl: "nic-o-tine", say: "nick, uh, teen", def: "The addictive drug in tobacco." },
    { w: "alcohol", syl: "al-co-hol", say: "al, kuh, hol", def: "A depressant drug found in drinks like beer and wine." },
    { w: "antibiotic", syl: "an-ti-bi-ot-ic", say: "an, tee, bye, ot, ick", def: "A medicine that kills bacteria." },
    { w: "medicinal", syl: "me-dic-i-nal", say: "muh, dis, ih, nul", def: "Used to treat illness." }
  ]
});

/* ---------------------------------------------------------------- 7 */
secs.push({
  id: "reproduction", icon: "🌸", title: "Reproduction in humans and plants",
  notes: [
    { h: "Human reproductive systems",
      table: { head: ["Male", "Job", "Female", "Job"], rows: [
        ["**Testes**", "Make sperm and hormones", "**Ovaries**", "Release an egg about once a month"],
        ["**Sperm duct**", "Carries sperm", "**Oviduct** (fallopian tube)", "Carries the egg; fertilisation happens here"],
        ["**Glands**", "Add fluid to make semen", "**Uterus** (womb)", "Where the baby develops"],
        ["**Penis / urethra**", "Carries semen out", "**Cervix / vagina**", "Entrance to the uterus"]] },
      say: "Human reproductive systems. Male: the testes make sperm and hormones; the sperm duct carries sperm; glands add fluid to make semen; the penis and urethra carry semen out. Female: the ovaries release an egg about once a month; the oviduct, or fallopian tube, carries the egg and is where fertilisation happens; the uterus, or womb, is where the baby develops; the cervix and vagina are the entrance to the uterus." },
    { h: "The menstrual cycle",
      list: ["A cycle of about **28 days**.", "**Days 1–5**: the lining of the uterus breaks down and leaves the body (a **period**).", "**Days 5–14**: the lining builds up again.",
             "**About day 14**: **ovulation** – an egg is released from an ovary.", "If the egg isn't fertilised, the lining breaks down and the cycle starts again."] },
    { h: "Fertilisation and pregnancy",
      list: ["**Fertilisation**: the nucleus of a sperm joins with the nucleus of an egg in the oviduct.", "The fertilised egg divides to form an **embryo**, which **implants** in the uterus lining.",
             "From about 8 weeks it is called a **foetus**. **Gestation** (pregnancy) lasts about **40 weeks** (9 months).",
             "The **placenta** lets oxygen and nutrients pass from the mother's blood to the foetus, and waste pass back. The **umbilical cord** connects them. **Amniotic fluid** cushions the foetus."],
      tip: "Smoking, alcohol and other drugs can cross the placenta and harm the baby – for example, smoking can cause low birth weight." },
    { h: "Parts of a flower",
      diagram: "flower",
      list: ["**Stamen** (male) = **anther** (makes pollen) + **filament** (holds up the anther).", "**Carpel** (female) = **stigma** (sticky, catches pollen) + **style** + **ovary** (contains **ovules**).",
             "**Petals** attract insects; **sepals** protect the flower when it is a bud."] },
    { h: "Pollination and fertilisation",
      p: ["**Pollination** is the transfer of pollen from an anther to a stigma."],
      table: { head: ["Insect-pollinated", "Wind-pollinated"], rows: [["Big, brightly coloured petals", "Small, dull petals"], ["Scent and nectar", "No scent or nectar"], ["Sticky or spiky pollen", "Light, smooth pollen – lots of it"], ["Stamens and stigma inside the flower", "Stamens and feathery stigmas hang outside"]] },
      p2: ["After pollination, a **pollen tube** grows down the style to an ovule. The pollen nucleus joins the ovule nucleus (**fertilisation**). The ovule becomes a **seed** and the ovary becomes a **fruit**."] },
    { h: "Seed dispersal",
      p: ["Seeds are spread away from the parent plant so the new plants don't compete with it for light, water and nutrients."],
      list: ["**Wind** – sycamore (wings), dandelion (parachutes).", "**Animals** – berries are eaten and seeds pass out in droppings; burdock hooks catch on fur.", "**Explosion** – pea pods burst open.", "**Water** – coconuts float."] }
  ],
  cards: [
    { q: "Where is sperm made?", a: "In the testes." },
    { q: "Where does fertilisation happen in humans?", a: "In the oviduct (fallopian tube)." },
    { q: "Where does a baby develop?", a: "In the uterus (womb)." },
    { q: "What is ovulation?", a: "The release of an egg from an ovary (around day 14 of the cycle)." },
    { q: "What does the placenta do?", a: "Lets oxygen and nutrients pass from mother to foetus, and waste pass back." },
    { q: "How long is human gestation?", a: "About 40 weeks (9 months)." },
    { q: "What are the male parts of a flower?", a: "The stamens: anther and filament." },
    { q: "What are the female parts of a flower?", a: "The carpel: stigma, style and ovary." },
    { q: "What is pollination?", a: "The transfer of pollen from an anther to a stigma." },
    { q: "After fertilisation, what do the ovule and ovary become?", a: "The ovule becomes a seed; the ovary becomes a fruit." },
    { q: "Why are seeds dispersed?", a: "So new plants don't compete with the parent for light, water and nutrients." }
  ],
  quiz: [
    { q: "What happens in the oviduct?", options: ["Fertilisation", "The baby develops", "Sperm is made"], answer: 0, explain: "The fertilised egg then moves to the uterus." },
    { q: "Which part of a flower makes pollen?", options: ["Anther", "Stigma", "Ovary", "Sepal"], answer: 0, explain: "The anther sits on the filament." },
    { type: "match", q: "Match each flower part to its job.", pairs: [["Stigma", "catches pollen"], ["Petals", "attract insects"], ["Sepals", "protect the bud"], ["Ovary", "contains ovules"]], explain: "Learn the parts of the flower diagram." },
    { type: "tf", q: "Wind-pollinated flowers have large, brightly coloured petals.", answer: false, explain: "That describes insect-pollinated flowers. Wind-pollinated flowers have small, dull petals." },
    { q: "About which day of the menstrual cycle does ovulation happen?", options: ["Day 14", "Day 1", "Day 28", "Day 5"], answer: 0, explain: "In a typical 28-day cycle." },
    { q: "How is a sycamore seed dispersed?", options: ["By wind", "By animals", "By explosion", "By water"], answer: 0, explain: "Its wings help it spin away from the tree." },
    { q: "What connects the foetus to the placenta?", options: ["The umbilical cord", "The cervix", "The oviduct"], answer: 0, explain: "Blood vessels run through it." },
    { q: "Why can smoking during pregnancy harm the baby?", options: ["Harmful chemicals cross the placenta", "The baby breathes the smoke", "It stops the heart forming"], answer: 0, explain: "It can cause low birth weight." },
    { q: "What grows down the style after pollination?", options: ["A pollen tube", "A root", "A petal"], answer: 0, explain: "It carries the pollen nucleus to the ovule." },
    { q: "What does the ovary of a flower become after fertilisation?", options: ["A fruit", "A seed", "A petal"], answer: 0, explain: "The ovules inside become seeds." }
  ],
  exam: [
    { q: "Describe the role of the placenta during pregnancy.", marks: 3,
      points: ["Oxygen passes from mother to foetus", "Nutrients (e.g. glucose) pass from mother to foetus", "Waste (e.g. carbon dioxide) passes from foetus to mother"],
      model: "The placenta lets oxygen and nutrients such as glucose pass from the mother's blood into the foetus's blood, and lets waste such as carbon dioxide pass back to the mother." },
    { q: "Compare insect-pollinated and wind-pollinated flowers.", marks: 4,
      points: ["Insect: large, bright petals; wind: small, dull petals", "Insect: scent and nectar; wind: none", "Insect: sticky/spiky pollen; wind: light, smooth pollen in large amounts", "Wind: anthers and feathery stigmas hang outside the flower"],
      model: "Insect-pollinated flowers have large, brightly coloured petals, scent and nectar to attract insects, and sticky pollen. Wind-pollinated flowers have small, dull petals and no scent; they make huge amounts of light pollen, and their anthers and feathery stigmas hang outside the flower to release and catch pollen in the wind." },
    { q: "Explain why it is an advantage for a plant to disperse its seeds.", marks: 2,
      points: ["Reduces competition with the parent plant", "For light, water and nutrients / helps the species colonise new areas"],
      model: "If seeds land away from the parent, the new plants don't have to compete with it for light, water and nutrients, and the species can spread to new areas." }
  ],
  words: [
    { w: "fertilisation", syl: "fer-til-i-sa-tion", say: "fer, til, eye, zay, shun", def: "When the nuclei of a male and female gamete join." },
    { w: "ovulation", syl: "ov-u-la-tion", say: "ov, you, lay, shun", def: "The release of an egg from an ovary." },
    { w: "menstrual", syl: "men-stru-al", say: "men, stroo, ul", def: "As in the menstrual cycle." },
    { w: "placenta", syl: "pla-cen-ta", say: "pluh, sen, tuh", def: "The organ that passes oxygen and food to the foetus." },
    { w: "foetus", syl: "foe-tus", say: "fee, tus", def: "A developing baby from about 8 weeks.", tip: "British spelling: **oe**." },
    { w: "pollination", syl: "pol-li-na-tion", say: "pol, ih, nay, shun", def: "Transfer of pollen from anther to stigma.", tip: "Double **ll**." },
    { w: "dispersal", syl: "dis-per-sal", say: "dis, per, sul", def: "Spreading seeds away from the parent plant." },
    { w: "uterus", syl: "u-ter-us", say: "you, ter, us", def: "The womb, where a baby develops." }
  ]
});

/* ---------------------------------------------------------------- 8 */
secs.push({
  id: "photosynthesis", icon: "🌿", title: "Photosynthesis and plants",
  notes: [
    { h: "Photosynthesis",
      p: ["Plants make their own food (glucose) by **photosynthesis**, using **light energy** absorbed by green **chlorophyll** in **chloroplasts**."],
      eq: ["carbon dioxide + water → glucose + oxygen", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"],
      say: "Photosynthesis. Plants make their own food, glucose, by photosynthesis, using light energy absorbed by green chlorophyll in chloroplasts. Carbon dioxide plus water goes to glucose plus oxygen. As a symbol equation: 6 C O 2 plus 6 H 2 O goes to C 6 H 12 O 6 plus 6 O 2.",
      tip: "Carbon dioxide comes in from the air through the leaves. Water comes up from the roots. Oxygen is released as a waste product." },
    { h: "How leaves are adapted",
      list: ["**Broad and flat** – a large surface area to absorb light.", "**Thin** – gases only have a short distance to travel.",
             "**Lots of chloroplasts** in the palisade cells near the top surface.", "**Stomata** – tiny pores, mostly on the underside, let carbon dioxide in and oxygen out. **Guard cells** open and close them.",
             "**Veins** – **xylem** brings water from the roots; **phloem** carries sugars away."] },
    { h: "Testing a leaf for starch", badge: "Practical",
      list: ["Plants store glucose as **starch**. To test a leaf:", "Dip it in **boiling water** for 30 seconds (kills the leaf and softens it).",
             "Put it in hot **ethanol** in a water bath to remove the chlorophyll (ethanol is flammable – no naked flames).", "Rinse in warm water, spread on a tile and add **iodine**.",
             "**Blue-black** shows starch is present."],
      tip: "A plant kept in the dark for 48 hours is ‘destarched’. A variegated (green and white) leaf only makes starch in the green parts – showing chlorophyll is needed." },
    { h: "Factors affecting the rate",
      list: ["**Light intensity**, **carbon dioxide concentration** and **temperature** can all limit the rate of photosynthesis.",
             "Investigate with **pondweed**: count the bubbles of oxygen given off per minute with a lamp at different distances."] },
    { h: "What plants do with glucose",
      list: ["Use it in **respiration**.", "Store it as **starch**.", "Make **cellulose** for cell walls.", "Make **proteins** (using nitrates from the soil)."] },
    { h: "Minerals from the soil",
      list: ["Plants take up water and **minerals** through **root hair cells**.", "**Nitrates** – needed for proteins and growth. Lack causes poor growth and yellow leaves.",
             "**Magnesium** – needed to make chlorophyll. Lack causes yellow leaves.", "Farmers add **fertilisers** to replace minerals."] },
    { h: "Why photosynthesis matters",
      p: ["Plants are **producers**: almost all food chains start with them. Photosynthesis also adds **oxygen** to the air and removes **carbon dioxide**."] }
  ],
  cards: [
    { q: "Write the word equation for photosynthesis.", a: "carbon dioxide + water → glucose + oxygen" },
    { q: "What absorbs light for photosynthesis?", a: "Chlorophyll, in the chloroplasts." },
    { q: "What are stomata?", a: "Tiny pores, mostly on the underside of leaves, that let gases in and out." },
    { q: "What do guard cells do?", a: "Open and close the stomata." },
    { q: "Why are leaves broad and flat?", a: "To give a large surface area for absorbing light." },
    { q: "Why is a leaf boiled in ethanol when testing for starch?", a: "To remove the chlorophyll, so the colour change can be seen." },
    { q: "Name three factors that affect the rate of photosynthesis.", a: "Light intensity, carbon dioxide concentration and temperature." },
    { q: "What are nitrates needed for?", a: "To make proteins for growth." },
    { q: "What is magnesium needed for?", a: "To make chlorophyll." },
    { q: "How do plants store glucose?", a: "As starch." },
    { q: "What does xylem carry?", a: "Water (and minerals) from the roots." }
  ],
  quiz: [
    { q: "What are the products of photosynthesis?", options: ["Glucose and oxygen", "Carbon dioxide and water", "Starch and nitrogen"], answer: 0, explain: "carbon dioxide + water → glucose + oxygen." },
    { q: "Where do most stomata occur?", options: ["On the underside of the leaf", "On the top of the leaf", "On the roots"], answer: 0, explain: "This reduces water loss." },
    { type: "match", q: "Match each step of the starch test to its reason.", pairs: [["Boiling water", "kills the leaf"], ["Hot ethanol", "removes chlorophyll"], ["Iodine", "shows starch"]], explain: "Blue-black means starch." },
    { type: "tf", q: "Plants get the carbon dioxide for photosynthesis from the soil.", answer: false, explain: "It comes from the air, through the stomata. Water comes from the soil." },
    { q: "A plant has yellow leaves and poor growth. Which mineral might be missing?", options: ["Nitrates", "Oxygen", "Glucose", "Starch"], answer: 0, explain: "Nitrates are needed for proteins (magnesium deficiency also gives yellow leaves)." },
    { q: "In the pondweed experiment, what are the bubbles?", options: ["Oxygen", "Carbon dioxide", "Water vapour", "Nitrogen"], answer: 0, explain: "Oxygen is given off by photosynthesis." },
    { q: "Why does ethanol need to be heated in a water bath, not over a flame?", options: ["Ethanol is flammable", "It boils at 100 °C", "To keep it green"], answer: 0, explain: "Safety!" },
    { q: "Which cells contain the most chloroplasts?", options: ["Palisade cells", "Root hair cells", "Guard cells", "Xylem cells"], answer: 0, explain: "They are near the top of the leaf where light is strongest." },
    { q: "What is the role of phloem?", options: ["Carries sugars around the plant", "Carries water from the roots", "Opens the stomata"], answer: 0, explain: "Xylem carries water." },
    { q: "Why are plants called producers?", options: ["They make their own food", "They produce seeds", "They produce carbon dioxide"], answer: 0, explain: "Food chains start with them." }
  ],
  exam: [
    { q: "Describe how to test a leaf for starch, giving a reason for each step.", marks: 4,
      points: ["Boil the leaf in water to kill it / break down membranes", "Warm in ethanol (in a water bath) to remove chlorophyll", "Rinse in water to soften the leaf", "Add iodine – turns blue-black if starch is present"],
      model: "Dip the leaf in boiling water to kill it. Then put it in hot ethanol in a water bath to remove the chlorophyll, which would hide the colour change. Rinse it in warm water to soften it, then add iodine: it turns blue-black where starch is present." },
    { q: "Explain how a leaf is adapted for photosynthesis.", marks: 4,
      points: ["Broad and flat – large surface area to absorb light", "Thin – short distance for gases to diffuse", "Many chloroplasts in palisade cells", "Stomata let carbon dioxide in", "Veins / xylem bring water"],
      model: "A leaf is broad and flat to absorb lots of light, and thin so carbon dioxide only has a short distance to diffuse. Its palisade cells are packed with chloroplasts. Stomata let carbon dioxide in, and xylem in the veins brings water from the roots." },
    { q: "A student counts bubbles from pondweed with a lamp at different distances. Predict and explain what happens to the number of bubbles as the lamp is moved closer.", marks: 3,
      points: ["More bubbles per minute", "Light intensity increases", "So the rate of photosynthesis increases, giving off more oxygen"],
      model: "The number of bubbles increases. Moving the lamp closer increases the light intensity, so the rate of photosynthesis increases and more oxygen is released." }
  ],
  words: [
    { w: "photosynthesis", syl: "pho-to-syn-the-sis", say: "foe, toe, sin, thuh, sis", def: "Plants making glucose using light energy." },
    { w: "chlorophyll", syl: "chlo-ro-phyll", say: "klor, uh, fill", def: "The green pigment that absorbs light.", tip: "**ch** = k, **ph** = f, and double **ll**." },
    { w: "stomata", syl: "sto-ma-ta", say: "stoh, muh, tuh", def: "Pores in a leaf that let gases in and out." },
    { w: "glucose", syl: "glu-cose", say: "gloo, kose", def: "The sugar made in photosynthesis." },
    { w: "xylem", syl: "xy-lem", say: "zy, lem", def: "Tubes that carry water up the plant.", tip: "**x** sounds like ‘z’." },
    { w: "phloem", syl: "phlo-em", say: "flo, em", def: "Tubes that carry sugars around the plant." },
    { w: "fertiliser", syl: "fer-til-is-er", say: "fer, til, eye, zer", def: "Adds minerals to the soil." },
    { w: "producer", syl: "pro-du-cer", say: "pro, dew, ser", def: "An organism that makes its own food." }
  ]
});

/* ---------------------------------------------------------------- 9 */
secs.push({
  id: "ecosystems", icon: "🦊", title: "Ecosystems and interdependence",
  notes: [
    { h: "Key words",
      list: ["**Habitat** – the place where an organism lives.", "**Population** – all the organisms of one species in a habitat.",
             "**Community** – all the populations of different species in a habitat.", "**Ecosystem** – a community plus the non-living parts of its environment (soil, water, air)."] },
    { h: "Food chains",
      p: ["A **food chain** shows what eats what. The **arrows show the direction energy flows** – from the food to the animal that eats it."],
      eq: ["grass → rabbit → fox"],
      list: ["**Producer** (plant) → **primary consumer** (herbivore) → **secondary consumer** (carnivore) → **tertiary consumer**.", "**Predators** hunt **prey**. **Omnivores** eat plants and animals."] },
    { h: "Food webs",
      diagram: "foodweb",
      p2: ["A **food web** shows many linked food chains. A change in one population affects others. For example, if rabbits died out, foxes would eat more mice, so the mouse population might fall."] },
    { h: "Energy transfer",
      p: ["Only a small amount of energy (often about 10%) passes from one level to the next. The rest is used for movement, lost as heat, or lost in waste. That's why food chains rarely have more than four or five links."] },
    { h: "Bioaccumulation",
      p: ["Some poisons, like the pesticide **DDT** or **mercury**, aren't broken down. They build up in the bodies of animals and become more **concentrated** at each level of the food chain. **Top predators** get the highest doses – in the 1960s DDT made birds of prey lay eggs with thin shells, which broke."] },
    { h: "Interdependence",
      list: ["Organisms depend on each other for food, shelter, pollination and seed dispersal.", "**Pollinators** such as bees are vital for many crops. Falling bee numbers could reduce food supplies.",
             "**Decomposers** (bacteria and fungi) break down dead organisms and waste, returning nutrients to the soil.", "Organisms **compete** for resources such as food, water, light, space and mates."] }
  ],
  cards: [
    { q: "What is a habitat?", a: "The place where an organism lives." },
    { q: "What is a population?", a: "All the organisms of one species in a habitat." },
    { q: "What is an ecosystem?", a: "A community of organisms and their non-living environment." },
    { q: "What do the arrows in a food chain show?", a: "The direction of energy flow – from food to the animal that eats it." },
    { q: "What is a producer?", a: "An organism that makes its own food – a plant." },
    { q: "What is a primary consumer?", a: "A herbivore that eats producers." },
    { q: "Why are food chains short?", a: "Energy is lost at each level (movement, heat, waste)." },
    { q: "What is bioaccumulation?", a: "Poisons building up and becoming more concentrated along a food chain." },
    { q: "What do decomposers do?", a: "Break down dead organisms and waste, returning nutrients to the soil." },
    { q: "Why are bees important?", a: "They pollinate many crops and wild plants." }
  ],
  quiz: [
    { q: "In ‘grass → rabbit → fox’, what is the rabbit?", options: ["Primary consumer", "Producer", "Secondary consumer", "Decomposer"], answer: 0, explain: "It eats the producer." },
    { q: "What do the arrows in a food chain show?", options: ["The flow of energy", "Who is bigger", "Where animals live"], answer: 0, explain: "Arrow points to the eater." },
    { type: "match", q: "Match each term to its meaning.", pairs: [["Habitat", "where an organism lives"], ["Population", "one species in an area"], ["Community", "all species in an area"], ["Ecosystem", "community plus environment"]], explain: "Each builds on the last." },
    { type: "tf", q: "Top predators get the highest concentration of poisons like DDT.", answer: true, explain: "This is bioaccumulation." },
    { q: "In the food web, if all the rabbits died, what might happen to the mice?", options: ["They might decrease – foxes eat more of them", "They would all die immediately", "Nothing"], answer: 0, explain: "Foxes would switch to the other food source." },
    { q: "Which organisms are decomposers?", options: ["Bacteria and fungi", "Foxes and owls", "Grass and trees"], answer: 0, explain: "They recycle nutrients." },
    { q: "Why do food chains rarely have more than five links?", options: ["Too much energy is lost at each level", "Animals get too big", "There aren't enough plants"], answer: 0, explain: "Often only about 10% passes on." },
    { q: "What is an omnivore?", options: ["An animal that eats plants and animals", "An animal that eats only plants", "A plant"], answer: 0, explain: "Humans and badgers are omnivores." }
  ],
  exam: [
    { q: "Explain why the concentration of a pesticide is highest in top predators.", marks: 3,
      points: ["The pesticide is not broken down / not excreted", "Each consumer eats many organisms from the level below", "So it accumulates and becomes more concentrated up the food chain"],
      model: "The pesticide isn't broken down or excreted, so it stays in the animals' bodies. Each consumer eats many organisms from the level below, so the pesticide builds up and becomes more concentrated at each level, with top predators getting the most." },
    { q: "Explain why food chains usually have no more than five links.", marks: 2,
      points: ["Energy is lost at each level (movement, heat, waste)", "So there isn't enough energy left to support more levels"],
      model: "At each level, most of the energy is used for movement or lost as heat and waste, so only a small amount is passed on. After a few levels there isn't enough energy left to support another population." },
    { q: "Explain why a fall in the number of bees could affect humans.", marks: 2,
      points: ["Bees pollinate crops/fruit", "Fewer bees means less pollination, so lower crop yields / less food"],
      model: "Bees pollinate many crops such as apples and strawberries. With fewer bees, fewer flowers are pollinated, so less fruit and fewer seeds are produced, reducing food supplies." }
  ],
  words: [
    { w: "ecosystem", syl: "e-co-sys-tem", say: "ee, ko, sis, tum", def: "A community and its environment." },
    { w: "habitat", syl: "hab-i-tat", say: "hab, ih, tat", def: "Where an organism lives." },
    { w: "consumer", syl: "con-su-mer", say: "con, sue, mer", def: "An animal that eats other organisms." },
    { w: "predator", syl: "pred-a-tor", say: "pred, uh, tor", def: "An animal that hunts other animals.", tip: "Ends in **-or**." },
    { w: "interdependence", syl: "in-ter-de-pen-dence", say: "in, ter, dih, pen, dunce", def: "Organisms depending on each other." },
    { w: "decomposer", syl: "de-com-pos-er", say: "dee, com, poh, zer", def: "Breaks down dead material." },
    { w: "bioaccumulation", syl: "bi-o-ac-cu-mu-la-tion", say: "bye, oh, uh, cue, mew, lay, shun", def: "Poisons building up along a food chain.", tip: "**bio** + **accumulation** (double **cc**)." },
    { w: "pollinator", syl: "pol-li-na-tor", say: "pol, ih, nay, tor", def: "An animal, like a bee, that carries pollen." }
  ]
});

/* ---------------------------------------------------------------- 10 */
secs.push({
  id: "inheritance", icon: "🧬", title: "Inheritance, variation and evolution",
  notes: [
    { h: "DNA, chromosomes and genes",
      list: ["The **nucleus** of a cell contains **chromosomes**, made of **DNA**.", "Humans have **46 chromosomes** in **23 pairs** – one of each pair from each parent.",
             "A **gene** is a short section of DNA that carries the instructions for a characteristic.", "Sex chromosomes: females are **XX**, males are **XY**."] },
    { h: "Discovering DNA's structure",
      p: ["In **1953** James **Watson** and Francis **Crick** worked out that DNA is a **double helix** (a twisted ladder). Their model relied on X-ray images made by **Rosalind Franklin** (especially ‘Photo 51’) and on work by **Maurice Wilkins**. Franklin's important contribution was not fully recognised at the time."] },
    { h: "Variation",
      list: ["**Inherited** variation – from your genes, e.g. natural eye colour, blood group.", "**Environmental** variation – from your surroundings and lifestyle, e.g. scars, language, accent.",
             "**Both** – e.g. height and body mass depend on genes and on diet and exercise."],
      diagram: "variation",
      p2: ["**Discontinuous** variation has distinct groups (blood group, eye colour) – show it on a **bar chart**. **Continuous** variation can be any value in a range (height, mass) – show it on a **histogram**."] },
    { h: "Natural selection",
      list: ["Individuals in a species **vary**.", "They **compete** for food, mates and space; there are also predators and disease.",
             "Those best **adapted** are more likely to **survive and reproduce**.", "They pass on their **genes** to their offspring.", "Over many generations the species changes – this is **evolution**."],
      tip: "Example: before the Industrial Revolution most **peppered moths** were pale. Soot darkened tree trunks, so dark moths were better camouflaged from birds and survived to breed. By the late 1800s most moths near industrial cities were dark." },
    { h: "Darwin",
      p: ["**Charles Darwin** developed the theory of evolution by natural selection after his voyage on HMS Beagle, including studying finches and tortoises on the **Galápagos Islands**. He published **On the Origin of Species** in **1859**. **Alfred Russel Wallace** reached similar ideas at the same time."] },
    { h: "Extinction and biodiversity",
      list: ["A species becomes **extinct** when no individuals are left – for example, the **dodo** in the 1600s.",
             "Causes: new predators or diseases, competition, habitat destruction, hunting and climate change.",
             "**Gene banks** help prevent extinction by storing seeds, eggs, sperm and tissue. The **Millennium Seed Bank** stores seeds from thousands of plant species."] }
  ],
  cards: [
    { q: "How many chromosomes are in a human body cell?", a: "46 (23 pairs)." },
    { q: "What is a gene?", a: "A section of DNA that codes for a characteristic." },
    { q: "Which sex chromosomes does a male have?", a: "XY." },
    { q: "Who discovered the double-helix structure of DNA in 1953?", a: "Watson and Crick, using Rosalind Franklin's X-ray images and Maurice Wilkins' work." },
    { q: "Give an example of environmental variation.", a: "A scar, language or accent." },
    { q: "What is continuous variation?", a: "Variation where any value in a range is possible, e.g. height." },
    { q: "What is discontinuous variation?", a: "Variation with distinct groups, e.g. blood group." },
    { q: "Summarise natural selection.", a: "Variation → competition → the best adapted survive and reproduce → pass on genes → species change over time." },
    { q: "What did Darwin publish in 1859?", a: "On the Origin of Species." },
    { q: "What is a gene bank?", a: "A store of seeds, eggs, sperm or tissue to protect species from extinction." },
    { q: "Why did dark peppered moths increase in the 1800s?", a: "Soot darkened trees, so dark moths were better camouflaged from birds." }
  ],
  quiz: [
    { q: "Which graph should show discontinuous variation?", options: ["Bar chart", "Histogram", "Line graph"], answer: 0, explain: "It has separate categories." },
    { q: "Which is an example of continuous variation?", options: ["Height", "Blood group", "Eye colour", "Tongue rolling"], answer: 0, explain: "Height can be any value within a range." },
    { type: "match", q: "Match each feature to the cause of its variation.", pairs: [["Blood group", "inherited"], ["A scar", "environmental"], ["Body mass", "both"]], explain: "Many features are affected by both." },
    { type: "tf", q: "Rosalind Franklin's X-ray images helped reveal DNA's structure.", answer: true, explain: "Watson and Crick used her ‘Photo 51’." },
    { q: "What happens to the individuals best adapted to their environment?", options: ["They are more likely to survive and reproduce", "They always die first", "They stop changing"], answer: 0, explain: "So their genes are passed on." },
    { q: "Where did Darwin study finches?", options: ["The Galápagos Islands", "Scotland", "Antarctica", "Japan"], answer: 0, explain: "During the voyage of HMS Beagle." },
    { q: "How many pairs of chromosomes do humans have?", options: ["23", "46", "12", "100"], answer: 0, explain: "46 chromosomes in total." },
    { q: "Which of these is a cause of extinction?", options: ["Habitat destruction", "Gene banks", "Natural variation"], answer: 0, explain: "Others include new predators, disease and climate change." },
    { q: "Where is DNA found in a cell?", options: ["In the nucleus", "In the cell wall", "In the vacuole"], answer: 0, explain: "In the chromosomes." },
    { q: "Who came up with the idea of natural selection at the same time as Darwin?", options: ["Alfred Russel Wallace", "Isaac Newton", "Louis Pasteur"], answer: 0, explain: "Their ideas were presented together in 1858." }
  ],
  exam: [
    { q: "Use the idea of natural selection to explain why the number of dark peppered moths increased in industrial areas in the 1800s.", marks: 4,
      points: ["There was variation: some moths were pale, some dark", "Soot darkened tree trunks, so dark moths were better camouflaged", "Birds ate more pale moths; dark moths survived and reproduced", "They passed on the gene for dark colour, so over generations dark moths became more common"],
      model: "Peppered moths varied in colour. When soot blackened the trees, dark moths were better camouflaged, so birds ate more pale moths. More dark moths survived to reproduce and passed on the genes for dark colour, so over many generations most moths became dark." },
    { q: "Explain the difference between continuous and discontinuous variation, giving an example of each.", marks: 4,
      points: ["Continuous: any value in a range", "Example: height or mass", "Discontinuous: distinct categories", "Example: blood group or eye colour"],
      model: "Continuous variation can take any value within a range, like height. Discontinuous variation falls into distinct groups with nothing in between, like blood group." },
    { q: "Describe the roles of Watson, Crick and Franklin in discovering the structure of DNA.", marks: 3,
      points: ["Franklin produced X-ray images of DNA (Photo 51)", "Watson and Crick used her data to build a model", "They showed DNA is a double helix (1953)"],
      model: "Rosalind Franklin took X-ray images of DNA, including Photo 51. Watson and Crick used her data, along with work by Maurice Wilkins, to build a model showing that DNA is a double helix, published in 1953." }
  ],
  words: [
    { w: "chromosome", syl: "chro-mo-some", say: "kro, muh, sohm", def: "A long strand of DNA in the nucleus." },
    { w: "inheritance", syl: "in-her-it-ance", say: "in, her, ih, tunce", def: "Passing characteristics from parents to offspring." },
    { w: "variation", syl: "var-i-a-tion", say: "vair, ee, ay, shun", def: "Differences between individuals." },
    { w: "evolution", syl: "ev-o-lu-tion", say: "ee, vuh, loo, shun", def: "Gradual change in a species over many generations." },
    { w: "selection", syl: "se-lec-tion", say: "suh, lek, shun", def: "As in natural selection." },
    { w: "extinction", syl: "ex-tinc-tion", say: "ex, tink, shun", def: "When a species dies out completely." },
    { w: "continuous", syl: "con-tin-u-ous", say: "con, tin, you, us", def: "Any value in a range." },
    { w: "biodiversity", syl: "bi-o-di-ver-si-ty", say: "bye, oh, dye, ver, sih, tee", def: "The variety of living things." }
  ]
});

})(window.SUBJECT.parts[0].sections);
