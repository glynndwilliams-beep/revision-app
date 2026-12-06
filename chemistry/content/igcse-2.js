/* Chemistry – Edexcel International GCSE (4CH1). Topic 2: Inorganic chemistry, 2(a)–2(h). */
(function (secs) {
const G = "2 Inorganic chemistry";

/* ---------------------------------------------------------------- 2(a) */
secs.push({
  id: "ig-group1", code: "2(a)", group: G, icon: "🔥", title: "Group 1 – the alkali metals",
  notes: [
    { h: "A family of elements",
      p: ["Lithium, sodium and potassium all react with **water** in the same way, making a **metal hydroxide** (an alkali) and **hydrogen**. This similarity shows they belong to the same family."],
      eq: ["2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)"],
      say: "A family of elements. Lithium, sodium and potassium all react with water in the same way, making a metal hydroxide, which is an alkali, and hydrogen. This similarity shows they belong to the same family. For example: 2 sodium plus 2 water goes to 2 sodium hydroxide plus hydrogen." },
    { h: "Reactions with water",
      table: { head: ["Metal", "What you see"], rows: [
        ["Lithium", "Floats, fizzes steadily, slowly gets smaller"],
        ["Sodium", "Floats, melts into a ball, whizzes around, fizzes quickly, disappears"],
        ["Potassium", "Floats, melts, whizzes around, burns with a **lilac** flame, may crackle or spark"]] },
      tip: "Add universal indicator to the water: it turns purple because the solution formed is alkaline." },
    { h: "Reactions with air",
      p: ["Freshly cut surfaces are shiny but **tarnish** (go dull) as they react with oxygen to form an oxide layer. Lithium tarnishes slowly, sodium faster, potassium very quickly. That's why they are stored under **oil**."],
      eq: ["4Na(s) + O₂(g) → 2Na₂O(s)"],
      say: "Reactions with air. Freshly cut surfaces are shiny but tarnish, or go dull, as they react with oxygen to form an oxide layer. Lithium tarnishes slowly, sodium faster, potassium very quickly. That is why they are stored under oil. 4 sodium plus oxygen goes to 2 sodium oxide." },
    { h: "Trends and predictions",
      list: ["Reactivity **increases** going down the group.", "Melting points **decrease** going down the group.", "Rubidium and caesium are below potassium, so they are even more reactive – they react **explosively** with water."] },
    { h: "Explaining the trend", badge: "Paper 2",
      list: ["All Group 1 atoms have **one electron** in the outer shell, which they **lose** when they react.",
             "Going down the group the atoms get **bigger**, with **more shells**. The outer electron is **further from the nucleus** (and shielded by more inner shells).",
             "So it is **less strongly attracted** to the nucleus and is **lost more easily**. That makes the metal **more reactive**."] }
  ],
  cards: [
    { q: "What are the products when a Group 1 metal reacts with water?", a: "A metal hydroxide (alkaline solution) and hydrogen." },
    { q: "What colour flame does potassium burn with when it reacts with water?", a: "Lilac." },
    { q: "Why are Group 1 metals stored under oil?", a: "To stop them reacting with oxygen and water in the air." },
    { q: "How does reactivity change down Group 1?", a: "It increases." },
    { q: "What do you see when sodium is added to water?", a: "It floats, melts into a ball, whizzes around, fizzes and disappears." },
    { q: "Why does reactivity increase down Group 1?", a: "The outer electron is further from the nucleus, so it is less strongly attracted and lost more easily." },
    { q: "Predict how caesium reacts with water.", a: "Very violently (explosively), making caesium hydroxide and hydrogen." },
    { q: "What does tarnish mean?", a: "Go dull, because an oxide layer forms on the surface." }
  ],
  quiz: [
    { q: "Which is the most reactive?", options: ["Potassium", "Sodium", "Lithium"], answer: 0, explain: "Reactivity increases down Group 1." },
    { q: "What colour does universal indicator turn after sodium reacts with water?", options: ["Purple", "Red", "Green", "Yellow"], answer: 0, explain: "Sodium hydroxide is a strong alkali." },
    { q: "Which gas is given off when lithium reacts with water?", options: ["Hydrogen", "Oxygen", "Carbon dioxide", "Chlorine"], answer: 0, explain: "Metal + water → metal hydroxide + hydrogen." },
    { type: "tf", q: "Melting points increase going down Group 1.", answer: false, explain: "They decrease going down the group." },
    { q: "Why is potassium more reactive than sodium?", options: ["Its outer electron is further from the nucleus, so it's lost more easily", "It has more outer electrons", "It is heavier", "Its outer electron is closer to the nucleus"], answer: 0,
      explain: "Both have one outer electron. Potassium's is in a shell further from the nucleus, so it's less strongly attracted." },
    { type: "match", q: "Match each metal to its reaction with water.", pairs: [["Lithium", "fizzes steadily"], ["Sodium", "melts into a ball"], ["Potassium", "lilac flame"]], explain: "The reaction gets more violent going down the group." },
    { q: "What is the formula of lithium hydroxide?", options: ["LiOH", "Li(OH)₂", "Li₂OH", "LiO"], answer: 0, optSay: ["L i O H", "L i, O H in brackets, 2", "L i 2 O H", "L i O"], explain: "Li⁺ and OH⁻ combine 1 : 1." },
    { q: "Why do Group 1 metals all react in similar ways?", options: ["They all have one outer electron", "They are all soft", "They are all stored in oil"], answer: 0, explain: "Reactions involve the outer electron." }
  ],
  exam: [
    { q: "Describe what you would see when a small piece of sodium is added to a trough of water containing universal indicator. Write a balanced equation for the reaction.", marks: 5,
      say: "Describe what you would see when a small piece of sodium is added to a trough of water containing universal indicator. Write a balanced equation for the reaction.",
      points: ["Floats", "Melts into a ball", "Moves around / fizzes (bubbles)", "Indicator turns purple (alkaline)", "2Na + 2H₂O → 2NaOH + H₂"],
      model: "The sodium floats, melts into a silvery ball and whizzes around the surface, fizzing, until it disappears. The universal indicator turns purple because sodium hydroxide, an alkali, forms. 2Na + 2H₂O → 2NaOH + H₂." },
    { q: "Explain, in terms of electronic configuration, why potassium is more reactive than lithium.", marks: 3,
      points: ["Both have one outer electron, which is lost in reactions", "Potassium's outer electron is further from the nucleus (more shells, more shielding)", "So it is less strongly attracted and lost more easily"],
      model: "Both atoms lose their single outer electron when they react. Potassium has more shells, so its outer electron is further from the nucleus and more shielded. It is less strongly attracted to the nucleus, so it is lost more easily." }
  ],
  words: [
    { w: "alkali", syl: "al-ka-li", say: "al, kuh, lie", def: "A soluble base; Group 1 metals form alkalis with water." },
    { w: "lithium", syl: "lith-i-um", say: "lith, ee, um", def: "The first metal in Group 1." },
    { w: "potassium", syl: "po-tas-si-um", say: "puh, tass, ee, um", def: "A very reactive Group 1 metal.", tip: "One **t**, double **ss**." },
    { w: "tarnish", syl: "tar-nish", say: "tar, nish", def: "To go dull as an oxide layer forms." },
    { w: "caesium", syl: "cae-si-um", say: "see, zee, um", def: "A Group 1 metal below rubidium.", tip: "Starts **cae**, but sounds like ‘see’." }
  ]
});

/* ---------------------------------------------------------------- 2(b) */
secs.push({
  id: "ig-group7", code: "2(b)", group: G, icon: "🟢", title: "Group 7 – the halogens",
  notes: [
    { h: "Colours and states",
      table: { head: ["Halogen", "State at room temperature", "Colour"], rows: [
        ["Chlorine, Cl₂", "Gas", "Pale yellow-green"], ["Bromine, Br₂", "Liquid", "Red-brown (gives off orange-brown vapour)"], ["Iodine, I₂", "Solid", "Dark grey (gives a purple vapour)"]] },
      p2: ["Halogens exist as **diatomic molecules** (two atoms bonded together). They are toxic."] },
    { h: "Trends and predictions",
      list: ["Going down the group, **melting and boiling points increase** (gas → liquid → solid) and the colour gets **darker**.",
             "**Reactivity decreases** going down the group.",
             "Fluorine (above chlorine) is a very pale yellow gas and the most reactive. Astatine (below iodine) would be a black solid and the least reactive."] },
    { h: "Displacement reactions",
      p: ["A **more reactive** halogen **displaces** a less reactive halogen from a solution of its halide (salt)."],
      eq: ["chlorine + potassium bromide → potassium chloride + bromine", "Cl₂ + 2KBr → 2KCl + Br₂"],
      table: { head: ["Added", "Potassium chloride", "Potassium bromide", "Potassium iodide"], rows: [
        ["Chlorine water", "no reaction", "turns orange (bromine)", "turns brown (iodine)"],
        ["Bromine water", "no reaction", "no reaction", "turns brown (iodine)"],
        ["Iodine solution", "no reaction", "no reaction", "no reaction"]] },
      p2: ["These results show the reactivity order: chlorine > bromine > iodine."],
      say: "Displacement reactions. A more reactive halogen displaces a less reactive halogen from a solution of its halide salt. For example, chlorine plus potassium bromide goes to potassium chloride plus bromine. Chlorine water turns potassium bromide orange, because bromine forms, and turns potassium iodide brown, because iodine forms. Bromine water turns potassium iodide brown. Iodine does not react with either. These results show the reactivity order: chlorine, then bromine, then iodine." },
    { h: "Displacement as redox",
      list: ["In Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂, chlorine **gains electrons** (it is **reduced**) and bromide ions **lose electrons** (they are **oxidised**).",
             "Chlorine is the **oxidising agent**."],
      say: "Displacement as redox. When chlorine reacts with bromide ions to make chloride ions and bromine, chlorine gains electrons, so it is reduced, and the bromide ions lose electrons, so they are oxidised. Chlorine is the oxidising agent." },
    { h: "Explaining the trend", badge: "Paper 2",
      list: ["Halogen atoms have **seven** outer electrons and **gain one** electron when they react.",
             "Going down the group, the outer shell is **further from the nucleus** (more shells, more shielding).",
             "So the attraction for an extra electron is **weaker**, and it is **harder to gain an electron**. Reactivity decreases."] }
  ],
  cards: [
    { q: "What is the colour and state of chlorine at room temperature?", a: "Pale yellow-green gas." },
    { q: "What is the colour and state of bromine at room temperature?", a: "Red-brown liquid." },
    { q: "What is the colour and state of iodine at room temperature?", a: "Dark grey solid (purple vapour)." },
    { q: "How does reactivity change down Group 7?", a: "It decreases." },
    { q: "How do melting and boiling points change down Group 7?", a: "They increase." },
    { q: "What is seen when chlorine water is added to potassium iodide solution?", a: "The solution turns brown, because iodine forms." },
    { q: "Why can't iodine displace bromine?", a: "Iodine is less reactive than bromine." },
    { q: "In a halogen displacement, which substance is the oxidising agent?", a: "The more reactive halogen (it gains electrons)." },
    { q: "Why does reactivity decrease down Group 7?", a: "The outer shell is further from the nucleus, so it's harder to attract and gain an electron." }
  ],
  quiz: [
    { q: "Which halogen is a liquid at room temperature?", options: ["Bromine", "Chlorine", "Iodine", "Fluorine"], answer: 0, explain: "Bromine is a red-brown liquid." },
    { q: "Bromine water is added to potassium iodide solution. What happens?", options: ["It turns brown – iodine forms", "No reaction", "It turns green", "Bromine gas is given off"], answer: 0, explain: "Bromine is more reactive than iodine, so it displaces it." },
    { q: "Which mixture will NOT react?", options: ["Iodine + potassium chloride", "Chlorine + potassium bromide", "Chlorine + potassium iodide", "Bromine + potassium iodide"], answer: 0, explain: "Iodine is less reactive than chlorine." },
    { type: "match", q: "Match each halogen to its appearance.", pairs: [["Chlorine", "yellow-green gas"], ["Bromine", "red-brown liquid"], ["Iodine", "dark grey solid"]], explain: "Colours get darker down the group." },
    { q: "Predict the state of astatine at room temperature.", options: ["Solid", "Liquid", "Gas"], answer: 0, explain: "Melting points increase down the group; iodine is already a solid." },
    { type: "tf", q: "Fluorine is the most reactive halogen.", answer: true, explain: "It is at the top of the group." },
    { q: "In Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂, what happens to the bromide ions?", options: ["They are oxidised (lose electrons)", "They are reduced (gain electrons)", "Nothing"], answer: 0,
      say: "When chlorine reacts with bromide ions to make chloride ions and bromine, what happens to the bromide ions?", explain: "Oxidation is loss of electrons." },
    { q: "Why are halogens less reactive going down the group?", options: ["It's harder to gain an electron because the outer shell is further from the nucleus", "They have more outer electrons", "They lose electrons more easily"], answer: 0,
      explain: "Halogens react by gaining one electron." }
  ],
  exam: [
    { q: "Chlorine water is added to sodium bromide solution. (a) Describe what you would see. (b) Write a word equation. (c) Explain the result in terms of reactivity.", marks: 4,
      points: ["(a) The solution turns orange (from colourless)", "(b) chlorine + sodium bromide → sodium chloride + bromine", "(c) Chlorine is more reactive than bromine", "(c) so it displaces bromine from its compound"],
      model: "(a) The colourless solution turns orange. (b) chlorine + sodium bromide → sodium chloride + bromine. (c) Chlorine is more reactive than bromine, so it displaces bromine from sodium bromide." },
    { q: "Explain, in terms of electronic configuration, why chlorine is more reactive than bromine.", marks: 3,
      points: ["Halogens react by gaining one electron", "Chlorine's outer shell is closer to the nucleus (fewer shells, less shielding)", "So the incoming electron is more strongly attracted / gained more easily"],
      model: "Halogens react by gaining one electron to fill the outer shell. Chlorine has fewer shells than bromine, so its outer shell is closer to the nucleus with less shielding. An extra electron is attracted more strongly, so chlorine gains it more easily." }
  ],
  words: [
    { w: "halogen", syl: "hal-o-gen", say: "hal, oh, jen", def: "An element in Group 7." },
    { w: "diatomic", syl: "di-a-tom-ic", say: "dye, uh, tom, ick", def: "Made of molecules with two atoms." },
    { w: "displacement", syl: "dis-place-ment", say: "dis, place, ment", def: "A more reactive element taking the place of a less reactive one." },
    { w: "bromide", syl: "bro-mide", say: "bro, mide", def: "The ion Br⁻, as in potassium bromide." },
    { w: "iodide", syl: "i-o-dide", say: "eye, oh, dide", def: "The ion I⁻, as in potassium iodide." }
  ]
});

/* ---------------------------------------------------------------- 2(c) */
secs.push({
  id: "ig-air", code: "2(c)", group: G, icon: "💨", title: "Gases in the atmosphere",
  notes: [
    { h: "Composition of dry air",
      table: { head: ["Gas", "Approximate % by volume"], rows: [["Nitrogen", "78%"], ["Oxygen", "21%"], ["Argon", "0.9%"], ["Carbon dioxide", "0.04%"]] } },
    { h: "Measuring the oxygen in air", badge: "Practical",
      list: ["**Using iron**: put damp **iron filings** inside the top of a measuring cylinder (or test tube), turned upside down in a trough of water. Note the volume of air. Over about a week the iron rusts, using up the oxygen, and the water rises. Read the final volume.",
             "**Using phosphorus**: burn phosphorus in a container of air standing over water; it uses up the oxygen and the water level rises.",
             "**Using copper**: pass a known volume of air (e.g. 100 cm³) back and forth between two gas syringes over **heated copper**. The copper turns black (copper(II) oxide) as it uses the oxygen. Cool and read the final volume."],
      eq: ["% oxygen = (decrease in volume ÷ starting volume) × 100"],
      tip: "Example: 100 cm³ of air goes down to 79 cm³. Oxygen = 21 ÷ 100 × 100 = 21%." },
    { h: "Burning elements in oxygen",
      table: { head: ["Element", "What you see", "Product"], rows: [
        ["Magnesium", "Very bright white flame; white powder forms", "Magnesium oxide (basic)"],
        ["Hydrogen", "Burns with a (pale blue) flame; squeaky pop in a test tube", "Water"],
        ["Sulfur", "Blue flame; choking gas forms", "Sulfur dioxide (acidic)"]] },
      eq: ["2Mg + O₂ → 2MgO", "2H₂ + O₂ → 2H₂O", "S + O₂ → SO₂"] },
    { h: "Making carbon dioxide",
      p: ["Many metal carbonates break down when heated (**thermal decomposition**) to form a metal oxide and **carbon dioxide**."],
      eq: ["CuCO₃(s) → CuO(s) + CO₂(g)"],
      p2: ["Green copper(II) carbonate turns into black copper(II) oxide. The gas turns limewater milky."],
      say: "Making carbon dioxide. Many metal carbonates break down when heated, which is thermal decomposition, to form a metal oxide and carbon dioxide. Copper 2 carbonate goes to copper 2 oxide plus carbon dioxide. Green copper carbonate turns into black copper oxide. The gas turns limewater milky." },
    { h: "Carbon dioxide and climate change",
      p: ["Carbon dioxide is a **greenhouse gas**: it absorbs heat radiated from the Earth's surface. Increasing amounts of carbon dioxide in the atmosphere (mainly from burning fossil fuels) may contribute to **climate change**."] }
  ],
  cards: [
    { q: "What are the four most abundant gases in dry air, with percentages?", a: "Nitrogen 78%, oxygen 21%, argon 0.9%, carbon dioxide 0.04%." },
    { q: "How does iron help measure the percentage of oxygen in air?", a: "It rusts, using up the oxygen; the volume of air decreases by the amount of oxygen." },
    { q: "What do you see when copper is heated in air in the gas-syringe experiment?", a: "The pink-brown copper turns black (copper(II) oxide) and the volume of gas decreases." },
    { q: "What is seen when magnesium burns in oxygen?", a: "A very bright white flame and a white powder (magnesium oxide)." },
    { q: "What is seen when sulfur burns in oxygen?", a: "A blue flame; sulfur dioxide (an acidic gas) forms." },
    { q: "What forms when hydrogen burns?", a: "Water." },
    { q: "What happens when copper(II) carbonate is heated?", a: "It turns from green to black (copper(II) oxide) and gives off carbon dioxide." },
    { q: "Why is carbon dioxide linked to climate change?", a: "It is a greenhouse gas; increasing amounts may contribute to climate change." }
  ],
  quiz: [
    { q: "What percentage of dry air is oxygen?", options: ["About 21%", "About 78%", "About 1%", "About 0.04%"], answer: 0, explain: "Nitrogen is about 78%." },
    { q: "100 cm³ of air is passed over hot copper. The final volume is 80 cm³. What percentage of the air was oxygen?", options: ["20%", "80%", "8%", "25%"], answer: 0, explain: "Decrease = 20 cm³. 20 ÷ 100 × 100 = 20%." },
    { q: "Which oxide forms an acidic solution in water?", options: ["Sulfur dioxide", "Magnesium oxide", "Sodium oxide", "Calcium oxide"], answer: 0, explain: "Non-metal oxides are acidic." },
    { type: "match", q: "Match each element to how it burns in oxygen.", pairs: [["Magnesium", "bright white flame"], ["Sulfur", "blue flame"], ["Hydrogen", "forms water"]], explain: "Learn these three combustion reactions." },
    { q: "What colour is copper(II) oxide?", options: ["Black", "Green", "Blue", "Pink"], answer: 0, explain: "Copper(II) carbonate is green; the oxide is black." },
    { type: "tf", q: "Argon is the third most abundant gas in dry air.", answer: true, explain: "Nitrogen, then oxygen, then argon (about 0.9%)." },
    { q: "Why does the water rise in the iron-filings experiment?", options: ["Oxygen is used up as the iron rusts", "The iron dissolves", "Carbon dioxide is made"], answer: 0, explain: "The water rises to take the place of the oxygen that was used." },
    { q: "Which gas is a greenhouse gas?", options: ["Carbon dioxide", "Nitrogen", "Argon", "Oxygen"], answer: 0, explain: "Carbon dioxide absorbs heat radiated from the Earth." }
  ],
  exam: [
    { q: "Describe an experiment using copper to find the percentage of oxygen in air, and how to calculate the result.", marks: 4,
      points: ["Pass a known volume of air (e.g. 100 cm³) between two gas syringes over heated copper", "Repeat until the volume stops changing", "Allow to cool, then measure the final volume", "% oxygen = decrease in volume ÷ starting volume × 100"],
      model: "Put 100 cm³ of air into one gas syringe connected through a tube of copper to an empty syringe. Heat the copper strongly and push the air back and forth over it until the volume stops decreasing. Let the apparatus cool and read the final volume. % oxygen = (decrease in volume ÷ 100) × 100." },
    { q: "Green copper(II) carbonate is heated. Describe what you would see and write a balanced equation for the reaction.", marks: 3,
      points: ["Green solid turns black", "Gas given off that turns limewater milky", "CuCO₃ → CuO + CO₂"],
      model: "The green solid turns black, and a gas is given off that turns limewater milky. CuCO₃ → CuO + CO₂." }
  ],
  words: [
    { w: "atmosphere", syl: "at-mos-phere", say: "at, moss, fear", def: "The layer of gases around the Earth." },
    { w: "nitrogen", syl: "ni-tro-gen", say: "nye, truh, jen", def: "The gas that makes up about 78% of the air." },
    { w: "phosphorus", syl: "phos-phor-us", say: "foss, fur, us", def: "A non-metal that burns in oxygen.", tip: "Two **ph**s – each sounds like ‘f’. Ends in **-us**." },
    { w: "greenhouse", syl: "green-house", say: "green, house", def: "As in greenhouse gas – one that traps heat." },
    { w: "abundant", syl: "a-bun-dant", say: "uh, bun, dunt", def: "There is a lot of it." }
  ]
});

/* ---------------------------------------------------------------- 2(d) */
secs.push({
  id: "ig-reactivity", code: "2(d)", group: G, icon: "📶", title: "Reactivity series",
  notes: [
    { h: "The order to learn",
      list: ["Potassium – most reactive", "Sodium", "Lithium", "Calcium", "Magnesium", "Aluminium", "Zinc", "Iron", "Copper", "Silver", "Gold – least reactive"],
      tip: "Note: in this specification, **lithium comes after sodium**. Hydrogen fits between iron and copper, and carbon between aluminium and zinc." },
    { h: "Evidence from water and acids",
      list: ["**Water**: potassium, sodium, lithium and calcium react with cold water → metal hydroxide + hydrogen. Magnesium reacts very slowly with cold water but quickly with steam (→ magnesium oxide + hydrogen).",
             "**Dilute hydrochloric or sulfuric acid**: metals above hydrogen react → salt + hydrogen. The more reactive the metal, the faster the bubbles. Copper, silver and gold don't react."],
      eq: ["Mg + 2HCl → MgCl₂ + H₂", "Zn + H₂SO₄ → ZnSO₄ + H₂"],
      say: "Evidence from water and acids. Potassium, sodium, lithium and calcium react with cold water to make a metal hydroxide and hydrogen. Magnesium reacts very slowly with cold water but quickly with steam, making magnesium oxide and hydrogen. Metals above hydrogen react with dilute hydrochloric or sulfuric acid to make a salt and hydrogen. The more reactive the metal, the faster the bubbles. Copper, silver and gold do not react. For example, magnesium plus hydrochloric acid gives magnesium chloride and hydrogen. Zinc plus sulfuric acid gives zinc sulfate and hydrogen." },
    { h: "Practical: metals with acids", badge: "Practical",
      list: ["Add the same mass (or same-sized pieces) of magnesium, zinc and iron to the same volume and concentration of dilute hydrochloric (or sulfuric) acid.",
             "Compare the rate of bubbling, or the temperature rise, or the volume of hydrogen collected in a set time.",
             "Test the gas with a lighted splint: squeaky pop = hydrogen. Order: magnesium > zinc > iron."] },
    { h: "Displacement reactions",
      list: ["**Metal + metal oxide**: a more reactive metal takes the oxygen from a less reactive metal's oxide when heated. e.g. magnesium + copper(II) oxide → magnesium oxide + copper.",
             "**Metal + salt solution**: a more reactive metal displaces a less reactive metal from its salt solution. e.g. zinc + copper(II) sulfate → zinc sulfate + copper (pink-brown copper forms, blue colour fades)."] },
    { h: "Oxidation and reduction",
      table: { head: ["Term", "Oxygen definition", "Electron definition"], rows: [
        ["Oxidation", "Gain of oxygen", "Loss of electrons"], ["Reduction", "Loss of oxygen", "Gain of electrons"],
        ["Redox", "Oxidation and reduction happen together", ""], ["Oxidising agent", "Gives oxygen / causes oxidation", "Accepts electrons (is itself reduced)"],
        ["Reducing agent", "Removes oxygen / causes reduction", "Donates electrons (is itself oxidised)"]] },
      tip: "In Zn + Cu²⁺ → Zn²⁺ + Cu: zinc loses electrons (oxidised, the reducing agent); Cu²⁺ gains electrons (reduced, the oxidising agent)." },
    { h: "Rusting",
      p: ["Iron rusts only when **both water and oxygen** are present. Rust is **hydrated iron(III) oxide**. Salt water speeds it up."],
      list: ["**Barrier methods**: paint, oil, grease or plastic keep out water and oxygen.",
             "**Galvanising**: coating iron with **zinc**. It acts as a barrier, and if scratched the zinc still corrodes instead of the iron.",
             "**Sacrificial protection**: attaching a **more reactive metal** (e.g. magnesium or zinc blocks on ships' hulls). It is oxidised instead of the iron, losing electrons more easily."] }
  ],
  cards: [
    { q: "List the reactivity series from the specification.", a: "Potassium, sodium, lithium, calcium, magnesium, aluminium, zinc, iron, copper, silver, gold." },
    { q: "What forms when magnesium reacts with steam?", a: "Magnesium oxide and hydrogen." },
    { q: "Which metals don't react with dilute acids?", a: "Copper, silver and gold." },
    { q: "What two things are needed for iron to rust?", a: "Water and oxygen." },
    { q: "What is rust?", a: "Hydrated iron(III) oxide." },
    { q: "Define oxidation in terms of electrons.", a: "Loss of electrons." },
    { q: "What is a reducing agent?", a: "A substance that donates electrons (and is itself oxidised)." },
    { q: "How does sacrificial protection work?", a: "A more reactive metal attached to the iron corrodes (is oxidised) instead of the iron." },
    { q: "What is galvanising?", a: "Coating iron with zinc." },
    { q: "What is seen when zinc is added to copper(II) sulfate solution?", a: "Pink-brown copper forms and the blue colour fades." }
  ],
  quiz: [
    { q: "Which is more reactive?", options: ["Lithium", "Calcium", "Magnesium", "Zinc"], answer: 0, explain: "Order: K, Na, Li, Ca, Mg, Al, Zn, Fe, Cu, Ag, Au." },
    { q: "Which metal reacts with steam but only very slowly with cold water?", options: ["Magnesium", "Sodium", "Copper", "Gold"], answer: 0, explain: "Magnesium + steam → magnesium oxide + hydrogen." },
    { q: "Which mixture will react?", options: ["Magnesium + copper(II) oxide (heated)", "Copper + magnesium oxide (heated)", "Silver + zinc sulfate solution", "Iron + zinc sulfate solution"], answer: 0, explain: "Only a more reactive metal can displace a less reactive one." },
    { q: "In Mg + CuO → MgO + Cu, which substance is reduced?", options: ["Copper(II) oxide", "Magnesium", "Magnesium oxide"], answer: 0, say: "When magnesium reacts with copper 2 oxide to make magnesium oxide and copper, which substance is reduced?", explain: "Copper(II) oxide loses oxygen." },
    { type: "tf", q: "A reducing agent gains electrons.", answer: false, explain: "A reducing agent donates (loses) electrons and is itself oxidised." },
    { type: "match", q: "Match each rust-prevention method to how it works.", pairs: [["Painting", "barrier keeps out water and oxygen"], ["Galvanising", "zinc coating"], ["Sacrificial protection", "more reactive metal corrodes instead"]], explain: "Galvanising also works sacrificially if scratched." },
    { q: "An iron nail is placed in dry air with a drying agent. Does it rust?", options: ["No – there is no water", "Yes – there is oxygen", "Yes, but slowly"], answer: 0, explain: "Rusting needs both water and oxygen." },
    { q: "In Zn + Cu²⁺ → Zn²⁺ + Cu, which is the oxidising agent?", options: ["Cu²⁺", "Zn", "Zn²⁺", "Cu"], answer: 0, optSay: ["copper 2 plus ions", "zinc", "zinc 2 plus ions", "copper"], say: "When zinc reacts with copper 2 plus ions to make zinc ions and copper, which is the oxidising agent?", explain: "Cu²⁺ accepts electrons, so it is reduced, which makes it the oxidising agent." },
    { q: "Why are blocks of magnesium attached to steel ships?", options: ["Magnesium is more reactive, so it corrodes instead of the steel", "Magnesium is a barrier", "Magnesium is less reactive"], answer: 0, explain: "This is sacrificial protection." }
  ],
  exam: [
    { q: "Describe an experiment to compare the reactivity of magnesium, zinc and iron using dilute hydrochloric acid. Say how you would make it a fair test.", marks: 4,
      points: ["Add each metal to dilute hydrochloric acid in separate test tubes", "Same mass/size of metal and same volume and concentration of acid (same temperature)", "Compare the rate of bubbling / temperature rise / volume of gas in a set time", "Most bubbles = most reactive: magnesium > zinc > iron"],
      model: "Put the same volume of the same dilute hydrochloric acid into three test tubes. Add the same mass of magnesium, zinc and iron powder (same particle size) to each. Compare how quickly bubbles form or measure the temperature rise. The fastest reaction is the most reactive metal: magnesium > zinc > iron." },
    { q: "Explain how galvanising protects iron from rusting, even when the zinc coating is scratched.", marks: 3,
      points: ["Zinc coating acts as a barrier to water and oxygen", "Zinc is more reactive than iron", "So zinc is oxidised (loses electrons) instead of the iron – sacrificial protection"],
      model: "The zinc layer stops water and oxygen reaching the iron. If it is scratched, the zinc still protects the iron because zinc is more reactive: it loses electrons and is oxidised instead of the iron." },
    { q: "Iron reacts with copper(II) sulfate solution: Fe + CuSO₄ → FeSO₄ + Cu. Explain why this is a redox reaction, in terms of electrons.", marks: 3,
      say: "Iron reacts with copper 2 sulfate solution to make iron 2 sulfate and copper. Explain why this is a redox reaction, in terms of electrons.",
      points: ["Iron atoms lose electrons (Fe → Fe²⁺) – oxidation", "Copper ions gain electrons (Cu²⁺ → Cu) – reduction", "Oxidation and reduction happen together"],
      model: "Iron atoms lose two electrons to form Fe²⁺ ions, so iron is oxidised. Cu²⁺ ions gain two electrons to form copper atoms, so they are reduced. Both happen at the same time, so it is a redox reaction." }
  ],
  words: [
    { w: "reactivity", syl: "re-ac-tiv-i-ty", say: "ree, ack, tiv, ih, tee", def: "How easily a substance reacts." },
    { w: "oxidation", syl: "ox-i-da-tion", say: "ox, ih, day, shun", def: "Gain of oxygen or loss of electrons." },
    { w: "galvanising", syl: "gal-va-nis-ing", say: "gal, vuh, nize, ing", def: "Coating iron with zinc." },
    { w: "sacrificial", syl: "sac-ri-fi-cial", say: "sack, rih, fish, ul", def: "Given up to protect something else.", tip: "Ends **-cial**, like ‘special’." },
    { w: "aluminium", syl: "al-u-min-i-um", say: "al, you, min, ee, um", def: "A reactive metal below magnesium." }
  ]
});

/* ---------------------------------------------------------------- 2(e) */
secs.push({
  id: "ig-extraction", code: "2(e)", group: G, icon: "⛏️", title: "Extraction and uses of metals", paper2: true,
  notes: [
    { h: "Where metals come from", badge: "Paper 2",
      list: ["Most metals are extracted from **ores** in the Earth's crust. An ore is a rock containing enough of a metal compound to make extraction worthwhile.",
             "**Unreactive** metals such as gold are often found as the **uncombined element**."] },
    { h: "Extraction depends on reactivity", badge: "Paper 2",
      list: ["Metals **less reactive than carbon** (e.g. iron, zinc) can be extracted by **heating the oxide with carbon**. Carbon removes the oxygen – the metal oxide is **reduced**.",
             "Metals **more reactive than carbon** (e.g. aluminium) must be extracted by **electrolysis** of the molten compound. This uses a lot of electricity, so it is expensive."],
      eq: ["Iron: iron(III) oxide + carbon monoxide → iron + carbon dioxide", "Fe₂O₃ + 3CO → 2Fe + 3CO₂", "Aluminium: aluminium oxide → aluminium + oxygen (electrolysis)"],
      tip: "You don't need to learn the details of a particular extraction process, but you may be given information about one and asked to comment on it.",
      say: "Extraction depends on reactivity. Metals less reactive than carbon, such as iron and zinc, can be extracted by heating the oxide with carbon. Carbon removes the oxygen, so the metal oxide is reduced. Metals more reactive than carbon, such as aluminium, must be extracted by electrolysis of the molten compound. This uses a lot of electricity, so it is expensive. For iron: iron 3 oxide plus carbon monoxide goes to iron plus carbon dioxide. For aluminium: aluminium oxide is split into aluminium and oxygen by electrolysis. Tip: you don't need to learn the details of a particular process, but you may be given information about one and asked to comment on it." },
    { h: "Uses and properties", badge: "Paper 2",
      table: { head: ["Metal", "Use", "Property"], rows: [
        ["Aluminium", "Aircraft, overhead power cables, drinks cans", "Low density; resists corrosion (protective oxide layer); conducts electricity"],
        ["Copper", "Electrical wires, water pipes", "Very good electrical conductor; ductile; unreactive"],
        ["Iron (cast iron)", "Manhole covers, engine blocks", "Hard and strong but brittle"],
        ["Low-carbon (mild) steel", "Car bodies, girders, nails", "Strong and malleable (easily shaped)"],
        ["High-carbon steel", "Cutting tools", "Very hard (but more brittle)"],
        ["Stainless steel", "Cutlery, sinks, surgical instruments", "Resists corrosion (contains chromium and nickel)"]] } },
    { h: "Alloys", badge: "Paper 2",
      p: ["An **alloy** is a mixture of a metal with one or more other elements, usually other metals or carbon."],
      list: ["In a pure metal, the atoms are all the same size and arranged in **regular layers** that can **slide** over each other easily, so pure metals are soft.",
             "In an alloy, the **different-sized atoms distort the layers**, so they can't slide as easily. This makes alloys **harder** than pure metals."] }
  ],
  cards: [
    { q: "What is an ore?", a: "A rock containing enough of a metal compound for extraction to be worthwhile." },
    { q: "Why is gold found uncombined?", a: "It is very unreactive." },
    { q: "How is iron extracted?", a: "By reduction with carbon (carbon monoxide) – iron is less reactive than carbon." },
    { q: "How is aluminium extracted, and why?", a: "By electrolysis, because aluminium is more reactive than carbon." },
    { q: "Why is aluminium used for aircraft?", a: "Low density, strong, and resists corrosion." },
    { q: "Why is copper used for electrical wiring?", a: "It is a very good electrical conductor and is ductile." },
    { q: "What is an alloy?", a: "A mixture of a metal and one or more other elements, usually metals or carbon." },
    { q: "Why are alloys harder than pure metals?", a: "Different-sized atoms distort the layers so they can't slide over each other easily." },
    { q: "Why is stainless steel used for cutlery?", a: "It resists corrosion." },
    { q: "Why is high-carbon steel used for cutting tools?", a: "It is very hard." }
  ],
  quiz: [
    { q: "Why can't aluminium be extracted by heating with carbon?", options: ["It is more reactive than carbon", "It is less reactive than carbon", "It is found as the element"], answer: 0, explain: "Carbon can only reduce oxides of metals less reactive than itself." },
    { q: "Why is extracting aluminium expensive?", options: ["Electrolysis uses a lot of electricity", "Carbon is expensive", "Aluminium ore is rare"], answer: 0, explain: "Melting the ore and electrolysing it take a lot of energy." },
    { type: "match", q: "Match each material to its use.", pairs: [["Copper", "electrical wires"], ["Stainless steel", "cutlery"], ["Aluminium", "aircraft bodies"], ["Mild steel", "car bodies"]], explain: "Uses depend on properties." },
    { q: "In the extraction of iron, what happens to the iron(III) oxide?", options: ["It is reduced", "It is oxidised", "It is electrolysed"], answer: 0, explain: "It loses oxygen." },
    { type: "tf", q: "Alloys are softer than pure metals.", answer: false, explain: "Alloys are harder because the layers can't slide as easily." },
    { q: "Which property makes aluminium suitable for overhead power cables?", options: ["Low density and good conductor", "High density", "Magnetic", "Brittle"], answer: 0, explain: "Light enough to hang between pylons, and it conducts electricity." },
    { q: "Why are pure metals soft?", options: ["Layers of identical atoms slide easily", "They have weak covalent bonds", "They have no electrons"], answer: 0, explain: "Regular layers slide over each other." },
    { q: "Which metal is most likely to be found uncombined in the ground?", options: ["Gold", "Sodium", "Iron", "Aluminium"], answer: 0, explain: "Unreactive metals are found as elements." }
  ],
  exam: [
    { q: "Explain why iron is extracted using carbon but aluminium is extracted using electrolysis.", marks: 3,
      points: ["Iron is less reactive than carbon, so carbon can remove the oxygen (reduce iron oxide)", "Aluminium is more reactive than carbon, so carbon cannot reduce aluminium oxide", "Electrolysis must be used for aluminium"],
      model: "Iron is below carbon in the reactivity series, so carbon can take the oxygen from iron oxide, reducing it to iron. Aluminium is above carbon, so carbon can't reduce aluminium oxide; electrolysis has to be used instead." },
    { q: "Explain, using a diagram or description of the arrangement of atoms, why steel is harder than pure iron.", marks: 3,
      points: ["Pure iron: atoms the same size in regular layers that slide easily", "Steel contains carbon atoms of a different size", "These distort the layers so they can't slide as easily"],
      model: "In pure iron the atoms are all the same size, arranged in regular layers that can slide over each other. Steel also contains carbon atoms of a different size, which distort the layers so they can't slide as easily, making it harder." }
  ],
  words: [
    { w: "extraction", syl: "ex-trac-tion", say: "ex, trac, shun", def: "Getting a metal out of its ore." },
    { w: "alloy", syl: "al-loy", say: "al, oy", def: "A mixture of a metal with other elements." },
    { w: "stainless", syl: "stain-less", say: "stain, less", def: "As in stainless steel, which resists corrosion." },
    { w: "uncombined", syl: "un-com-bined", say: "un, com, bined", def: "Not joined to other elements – found as the pure element." },
    { w: "corrosion", syl: "cor-ro-sion", say: "kuh, roe, zhun", def: "A metal slowly reacting with air or water, like rusting.", tip: "Double **rr**, ends in **-sion**." }
  ]
});

/* ---------------------------------------------------------------- 2(f) */
secs.push({
  id: "ig-acids", code: "2(f)", group: G, icon: "🧫", title: "Acids, alkalis and titrations",
  notes: [
    { h: "Indicators",
      table: { head: ["Indicator", "In acid", "In alkali"], rows: [["Litmus", "Red", "Blue"], ["Phenolphthalein", "Colourless", "Pink"], ["Methyl orange", "Red", "Yellow"]] } },
    { h: "The pH scale",
      diagram: "ph",
      table: { head: ["pH", "Description"], rows: [["0–3", "Strongly acidic"], ["4–6", "Weakly acidic"], ["7", "Neutral"], ["8–10", "Weakly alkaline"], ["11–14", "Strongly alkaline"]] },
      p2: ["**Universal indicator** is a mixture of indicators. Its colour, compared with a colour chart, gives the approximate pH: red (strong acid) → orange/yellow → green (neutral) → blue → purple (strong alkali)."] },
    { h: "Acids, alkalis and neutralisation",
      list: ["In aqueous solution, **acids are a source of hydrogen ions, H⁺**.", "In aqueous solution, **alkalis are a source of hydroxide ions, OH⁻**.", "**Alkalis neutralise acids**: the H⁺ and OH⁻ ions react to make water."],
      eq: ["H⁺(aq) + OH⁻(aq) → H₂O(l)"],
      say: "Acids, alkalis and neutralisation. In aqueous solution, acids are a source of hydrogen ions, H plus. Alkalis are a source of hydroxide ions, O H minus. Alkalis neutralise acids: the hydrogen ions and hydroxide ions react to make water. H plus, plus O H minus, goes to H 2 O." },
    { h: "Titration", badge: "Paper 2",
      list: ["Use a **pipette** (with a pipette filler) to put exactly 25.0 cm³ of alkali into a conical flask.",
             "Add a few drops of indicator (e.g. phenolphthalein or methyl orange).",
             "Fill a **burette** with acid and record the starting reading.",
             "Add acid from the burette while **swirling** the flask. Near the end point add it **drop by drop**.",
             "Stop when the indicator **just changes colour** (the end point). Record the final reading.",
             "Volume added (the **titre**) = final reading − starting reading.",
             "Repeat until you get **concordant** results (within 0.10 cm³ of each other) and take the mean."],
      tip: "Use a white tile under the flask to see the colour change clearly. Read the burette at eye level, from the bottom of the meniscus." }
  ],
  cards: [
    { q: "What colour is phenolphthalein in acid and in alkali?", a: "Colourless in acid, pink in alkali." },
    { q: "What colour is methyl orange in acid and in alkali?", a: "Red in acid, yellow in alkali." },
    { q: "What colour is litmus in acid and in alkali?", a: "Red in acid, blue in alkali." },
    { q: "What pH range is strongly acidic?", a: "0–3." },
    { q: "What pH range is weakly alkaline?", a: "8–10." },
    { q: "What ions do acids produce in water?", a: "Hydrogen ions, H⁺." },
    { q: "What ions do alkalis produce in water?", a: "Hydroxide ions, OH⁻." },
    { q: "Write the ionic equation for neutralisation.", a: "H⁺ + OH⁻ → H₂O" },
    { q: "In a titration, what is used to measure the alkali accurately into the flask?", a: "A pipette." },
    { q: "What are concordant results?", a: "Titres within 0.10 cm³ of each other." }
  ],
  quiz: [
    { q: "A solution has pH 9. How is it described?", options: ["Weakly alkaline", "Strongly alkaline", "Weakly acidic", "Neutral"], answer: 0, explain: "8–10 is weakly alkaline." },
    { q: "What colour is phenolphthalein in sodium hydroxide solution?", options: ["Pink", "Colourless", "Yellow", "Red"], answer: 0, explain: "Phenolphthalein is pink in alkali." },
    { type: "match", q: "Match each indicator to its colour in ALKALI.", pairs: [["Litmus", "blue"], ["Phenolphthalein", "pink"], ["Methyl orange", "yellow"]], explain: "In acid: litmus red, phenolphthalein colourless, methyl orange red." },
    { q: "What ions make a solution acidic?", options: ["H⁺", "OH⁻", "Na⁺", "Cl⁻"], answer: 0, optSay: ["hydrogen ions", "hydroxide ions", "sodium ions", "chloride ions"], explain: "Acids are a source of hydrogen ions in water." },
    { q: "A titration starts at 0.50 cm³ and ends at 23.10 cm³. What is the titre?", options: ["22.60 cm³", "23.60 cm³", "23.10 cm³", "22.50 cm³"], answer: 0, explain: "23.10 − 0.50 = 22.60 cm³." },
    { type: "tf", q: "Near the end point of a titration you should add the acid drop by drop.", answer: true, explain: "So you don't overshoot the end point." },
    { q: "Which titres are concordant?", options: ["22.55 and 22.60 cm³", "22.10 and 22.60 cm³", "21.00 and 22.00 cm³"], answer: 0, explain: "Concordant means within 0.10 cm³." },
    { q: "Why is a white tile placed under the conical flask?", options: ["To see the colour change clearly", "To keep the flask warm", "To catch spills"], answer: 0, explain: "It makes the end point easier to spot." }
  ],
  exam: [
    { q: "Describe how to carry out a titration to find the volume of hydrochloric acid needed to neutralise 25.0 cm³ of sodium hydroxide solution.", marks: 5,
      points: ["Use a pipette to measure 25.0 cm³ of sodium hydroxide into a conical flask", "Add a few drops of indicator (e.g. phenolphthalein/methyl orange)", "Add acid from a burette while swirling, drop by drop near the end point", "Stop at the colour change; record initial and final burette readings", "Repeat to get concordant results and calculate the mean titre"],
      model: "Pipette 25.0 cm³ of sodium hydroxide into a conical flask and add a few drops of phenolphthalein (pink). Fill a burette with hydrochloric acid and note the reading. Add acid while swirling, then drop by drop near the end, until the pink colour just disappears. Record the final reading and work out the titre. Repeat until two titres are within 0.10 cm³, then take the mean." },
    { q: "State the colour of methyl orange in hydrochloric acid and in sodium hydroxide solution, and explain what happens to the ions during neutralisation.", marks: 3,
      points: ["Red in hydrochloric acid", "Yellow in sodium hydroxide", "H⁺ ions from the acid react with OH⁻ ions from the alkali to form water"],
      model: "Methyl orange is red in the acid and yellow in the alkali. During neutralisation, hydrogen ions from the acid react with hydroxide ions from the alkali to form water: H⁺ + OH⁻ → H₂O." }
  ],
  words: [
    { w: "titration", syl: "ti-tra-tion", say: "tie, tray, shun", def: "Finding exactly how much acid neutralises an alkali." },
    { w: "phenolphthalein", syl: "phe-nol-phtha-lein", say: "fee, nol, thay, leen", def: "An indicator: colourless in acid, pink in alkali.", tip: "Tricky! **phenol** + **phthal** + **ein**. The second ‘ph’ is silent-ish: ‘thay’." },
    { w: "burette", syl: "bu-rette", say: "byoo, ret", def: "A long tube with a tap for adding exact volumes.", tip: "Double **tt**, ends in **-ette**." },
    { w: "pipette", syl: "pi-pette", say: "pih, pet", def: "Measures an exact volume, e.g. 25.0 cm³.", tip: "Also ends in **-ette**." },
    { w: "concordant", syl: "con-cor-dant", say: "con, cor, dunt", def: "Results that agree closely (within 0.10 cm³)." }
  ]
});

/* ---------------------------------------------------------------- 2(g) */
secs.push({
  id: "ig-salts", code: "2(g)", group: G, icon: "🧂", title: "Acids, bases and salt preparations",
  notes: [
    { h: "Solubility rules",
      list: ["Common **sodium, potassium and ammonium** compounds are **soluble**.", "All **nitrates** are **soluble**.",
             "Common **chlorides** are soluble, **except silver chloride and lead(II) chloride**.",
             "Common **sulfates** are soluble, **except barium sulfate, calcium sulfate and lead(II) sulfate**.",
             "Common **carbonates** are **insoluble**, except sodium, potassium and ammonium carbonates.",
             "Common **hydroxides** are **insoluble**, except sodium, potassium and calcium hydroxides (calcium hydroxide is only slightly soluble)."] },
    { h: "Acids and bases – proton transfer",
      list: ["An **acid** is a **proton donor** (it gives away H⁺ ions – a hydrogen ion is just a proton).", "A **base** is a **proton acceptor**.",
             "**Bases** include metal oxides, metal hydroxides and ammonia. An **alkali** is a base that is **soluble in water**."] },
    { h: "Making salts",
      eq: ["acid + metal → salt + hydrogen", "acid + base (metal oxide or hydroxide) → salt + water", "acid + metal carbonate → salt + water + carbon dioxide"],
      list: ["Hydrochloric acid makes **chlorides**, sulfuric acid makes **sulfates**, nitric acid makes **nitrates**.",
             "e.g. CuO + H₂SO₄ → CuSO₄ + H₂O", "e.g. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂"],
      tip: "You don't need the reactions of nitric acid with metals.",
      say: "Making salts. Acid plus metal gives salt plus hydrogen. Acid plus base, a metal oxide or hydroxide, gives salt plus water. Acid plus metal carbonate gives salt plus water plus carbon dioxide. Hydrochloric acid makes chlorides, sulfuric acid makes sulfates, nitric acid makes nitrates. For example, copper oxide plus sulfuric acid gives copper sulfate plus water. Calcium carbonate plus hydrochloric acid gives calcium chloride, water and carbon dioxide. Tip: you don't need the reactions of nitric acid with metals." },
    { h: "Soluble salt from an insoluble reactant", badge: "Practical",
      p: ["Example: **hydrated copper(II) sulfate crystals from copper(II) oxide**."],
      list: ["Warm dilute sulfuric acid in a beaker.", "Add copper(II) oxide a spatula at a time, stirring, until **no more dissolves** (it is **in excess**). This makes sure all the acid is used up.",
             "**Filter** to remove the excess copper(II) oxide.", "Heat the blue filtrate to evaporate some of the water until crystals start to form, then leave it to **cool and crystallise**.",
             "Filter off the crystals and **dry** them between filter papers (or in a warm oven)."] },
    { h: "Soluble salt from an acid and an alkali", badge: "Paper 2",
      list: ["Do a **titration** with an indicator to find the exact volume of acid needed to neutralise the alkali.",
             "**Repeat without the indicator**, using the same volumes, so the salt isn't contaminated.",
             "Evaporate some water and leave to crystallise; filter and dry the crystals."],
      tip: "This method is used for sodium, potassium and ammonium salts, because their bases are soluble – you can't see when you've added ‘excess’." },
    { h: "Insoluble salt by precipitation", badge: "Practical · Paper 2",
      p: ["Example: **lead(II) sulfate**."],
      list: ["Mix solutions of two soluble salts, e.g. **lead(II) nitrate** and **sodium sulfate**. A white **precipitate** of lead(II) sulfate forms.",
             "**Filter** to collect the precipitate.", "**Wash** it with distilled water to remove soluble impurities.", "**Dry** it in a warm oven or between filter papers."],
      eq: ["Pb(NO₃)₂(aq) + Na₂SO₄(aq) → PbSO₄(s) + 2NaNO₃(aq)"],
      say: "Insoluble salt by precipitation. For example, lead 2 sulfate. Mix solutions of two soluble salts, for example lead 2 nitrate and sodium sulfate. A white precipitate of lead sulfate forms. Filter to collect the precipitate. Wash it with distilled water to remove soluble impurities. Dry it in a warm oven or between filter papers. The equation: lead nitrate plus sodium sulfate gives solid lead sulfate plus sodium nitrate solution." }
  ],
  cards: [
    { q: "Which chlorides are insoluble?", a: "Silver chloride and lead(II) chloride." },
    { q: "Which sulfates are insoluble?", a: "Barium, calcium and lead(II) sulfates." },
    { q: "Which carbonates are soluble?", a: "Sodium, potassium and ammonium carbonates." },
    { q: "Are all nitrates soluble?", a: "Yes." },
    { q: "Define an acid in terms of protons.", a: "A proton donor." },
    { q: "Define a base in terms of protons.", a: "A proton acceptor." },
    { q: "What is an alkali?", a: "A base that is soluble in water." },
    { q: "What are the products of an acid + metal carbonate?", a: "A salt, water and carbon dioxide." },
    { q: "Why is copper(II) oxide added in excess when making copper(II) sulfate?", a: "To make sure all the acid has reacted." },
    { q: "How do you make an insoluble salt?", a: "Mix two solutions to form a precipitate; filter, wash and dry it." },
    { q: "Why repeat the titration without indicator when making a salt from an acid and an alkali?", a: "So the salt isn't contaminated with indicator." }
  ],
  quiz: [
    { q: "Which of these is insoluble in water?", options: ["Barium sulfate", "Sodium sulfate", "Copper(II) sulfate", "Potassium nitrate"], answer: 0, explain: "Barium, calcium and lead(II) sulfates are insoluble." },
    { q: "Which of these is soluble in water?", options: ["Ammonium carbonate", "Calcium carbonate", "Copper(II) carbonate", "Silver chloride"], answer: 0, explain: "Ammonium compounds are always soluble." },
    { q: "Which method would you use to make silver chloride?", options: ["Precipitation – mix silver nitrate and sodium chloride solutions", "Excess insoluble base with acid", "Titration"], answer: 0, explain: "Silver chloride is insoluble, so make it as a precipitate." },
    { q: "Which method would you use to make potassium sulfate?", options: ["Titration of an acid and an alkali", "Precipitation", "Excess metal oxide"], answer: 0, explain: "Potassium hydroxide is a soluble alkali, so use a titration." },
    { type: "tf", q: "A base is a proton donor.", answer: false, explain: "A base is a proton acceptor. An acid is a proton donor." },
    { type: "match", q: "Match each acid to its salts.", pairs: [["Hydrochloric acid", "chlorides"], ["Sulfuric acid", "sulfates"], ["Nitric acid", "nitrates"]], explain: "The acid gives the second part of the name." },
    { q: "What gas is made when zinc carbonate reacts with hydrochloric acid?", options: ["Carbon dioxide", "Hydrogen", "Oxygen", "Chlorine"], answer: 0, explain: "Acid + carbonate → salt + water + carbon dioxide." },
    { q: "Why is the precipitate washed with distilled water?", options: ["To remove soluble impurities", "To dissolve it", "To make it react"], answer: 0, explain: "The other product, e.g. sodium nitrate, is soluble and washes away." },
    { q: "Which of these is NOT a base?", options: ["Sulfuric acid", "Copper(II) oxide", "Ammonia", "Sodium hydroxide"], answer: 0, explain: "Metal oxides, hydroxides and ammonia are bases." }
  ],
  exam: [
    { q: "Describe how to prepare a pure, dry sample of hydrated copper(II) sulfate crystals from copper(II) oxide and dilute sulfuric acid.", marks: 5,
      points: ["Warm the acid and add copper(II) oxide until no more dissolves (excess)", "Filter to remove the excess copper(II) oxide", "Heat the filtrate to evaporate some water (to the point of crystallisation)", "Leave to cool so crystals form", "Filter off the crystals and dry them between filter papers"],
      model: "Warm some dilute sulfuric acid and add copper(II) oxide, stirring, until no more dissolves and some black solid is left over. Filter off the excess copper(II) oxide. Gently heat the blue filtrate to evaporate some of the water, then leave it to cool so crystals form. Filter off the crystals and dry them between filter papers." },
    { q: "Describe how to prepare a pure, dry sample of lead(II) sulfate, an insoluble salt.", marks: 4,
      points: ["Mix solutions of lead(II) nitrate and a soluble sulfate (e.g. sodium sulfate/sulfuric acid)", "Filter to collect the precipitate", "Wash the precipitate with distilled water", "Dry in a warm oven / between filter papers"],
      model: "Mix solutions of lead(II) nitrate and sodium sulfate. A white precipitate of lead(II) sulfate forms. Filter the mixture, wash the precipitate on the filter paper with distilled water, then dry it in a warm oven." },
    { q: "Explain why hydrochloric acid is described as an acid and ammonia as a base, in terms of proton transfer.", marks: 2,
      points: ["Hydrochloric acid donates a proton (H⁺)", "Ammonia accepts a proton (forming NH₄⁺)"],
      model: "Hydrochloric acid is a proton donor – it gives away H⁺ ions. Ammonia is a proton acceptor – it accepts H⁺ to form ammonium ions, NH₄⁺." }
  ],
  words: [
    { w: "precipitate", syl: "pre-cip-i-tate", say: "pre, sip, ih, tate", def: "An insoluble solid formed when two solutions are mixed." },
    { w: "insoluble", syl: "in-sol-u-ble", say: "in, sol, you, bul", def: "Does not dissolve." },
    { w: "excess", syl: "ex-cess", say: "ex, sess", def: "More than is needed, so some is left over.", tip: "**ex** + **cess** – double **ss** at the end." },
    { w: "proton", syl: "pro-ton", say: "pro, ton", def: "A hydrogen ion, H⁺, is just a proton." },
    { w: "hydrated", syl: "hy-drat-ed", say: "high, dray, tid", def: "Containing water of crystallisation." }
  ]
});

/* ---------------------------------------------------------------- 2(h) */
secs.push({
  id: "ig-tests", code: "2(h)", group: G, icon: "🔍", title: "Chemical tests",
  notes: [
    { h: "Tests for gases",
      table: { head: ["Gas", "Test", "Positive result"], rows: [
        ["Hydrogen", "Lighted splint", "Squeaky pop"], ["Oxygen", "Glowing splint", "Relights"], ["Carbon dioxide", "Bubble through limewater", "Limewater turns milky (cloudy)"],
        ["Ammonia", "Damp red litmus paper", "Turns blue"], ["Chlorine", "Damp blue litmus paper", "Turns red, then bleaches white"]] } },
    { h: "Flame tests",
      list: ["Dip a clean **nichrome (or platinum) wire** loop into concentrated hydrochloric acid, then into the solid sample.",
             "Hold it in the **hot, roaring blue** part of a Bunsen flame and observe the colour."],
      table: { head: ["Ion", "Flame colour"], rows: [["Li⁺", "Red"], ["Na⁺", "Yellow"], ["K⁺", "Lilac"], ["Ca²⁺", "Orange-red"], ["Cu²⁺", "Blue-green"]] },
      say: "Flame tests. Dip a clean nichrome or platinum wire loop into concentrated hydrochloric acid, then into the solid sample. Hold it in the hot, roaring blue part of a Bunsen flame and observe the colour. Lithium ions: red. Sodium ions: yellow. Potassium ions: lilac. Calcium ions: orange red. Copper 2 ions: blue green." },
    { h: "Testing cations with sodium hydroxide",
      table: { head: ["Ion", "Add sodium hydroxide solution", "Result"], rows: [
        ["NH₄⁺ (ammonium)", "Then warm gently", "Ammonia gas given off – turns damp red litmus blue"],
        ["Cu²⁺ (copper(II))", "", "Blue precipitate"], ["Fe²⁺ (iron(II))", "", "Green precipitate"], ["Fe³⁺ (iron(III))", "", "Brown (orange-brown) precipitate"]] },
      say: "Testing cations with sodium hydroxide solution. Ammonium ions: add sodium hydroxide and warm gently; ammonia gas is given off, which turns damp red litmus blue. Copper 2 ions: blue precipitate. Iron 2 ions: green precipitate. Iron 3 ions: orange brown precipitate." },
    { h: "Tests for anions",
      table: { head: ["Ion", "Test", "Result"], rows: [
        ["Cl⁻ (chloride)", "Add dilute nitric acid, then silver nitrate solution", "White precipitate"],
        ["Br⁻ (bromide)", "Add dilute nitric acid, then silver nitrate solution", "Cream precipitate"],
        ["I⁻ (iodide)", "Add dilute nitric acid, then silver nitrate solution", "Yellow precipitate"],
        ["SO₄²⁻ (sulfate)", "Add dilute hydrochloric acid, then barium chloride solution", "White precipitate"],
        ["CO₃²⁻ (carbonate)", "Add dilute hydrochloric acid", "Fizzes; gas turns limewater milky"]] },
      tip: "The acid is added first to remove carbonate ions, which would otherwise also give a precipitate.",
      say: "Tests for anions. Halides: add dilute nitric acid, then silver nitrate solution. Chloride gives a white precipitate, bromide a cream precipitate, and iodide a yellow precipitate. Sulfate: add dilute hydrochloric acid, then barium chloride solution; a white precipitate forms. Carbonate: add dilute hydrochloric acid; it fizzes and the gas turns limewater milky. Tip: the acid is added first to remove carbonate ions, which would otherwise also give a precipitate." },
    { h: "Tests for water",
      list: ["**Chemical test**: water turns **white anhydrous copper(II) sulfate blue**. (This shows water is present, not that it is pure.)",
             "**Physical test for purity**: pure water **boils at exactly 100 °C** (and freezes at 0 °C)."] }
  ],
  cards: [
    { q: "What is the test for ammonia?", a: "Damp red litmus paper turns blue." },
    { q: "What is the test for chlorine?", a: "Damp blue litmus paper turns red, then bleaches white." },
    { q: "What flame colour do potassium ions give?", a: "Lilac." },
    { q: "What flame colour do sodium ions give?", a: "Yellow." },
    { q: "What flame colour do lithium ions give?", a: "Red." },
    { q: "What flame colour do calcium ions give?", a: "Orange-red." },
    { q: "What flame colour do copper(II) ions give?", a: "Blue-green." },
    { q: "What colour precipitate does Fe³⁺ give with sodium hydroxide?", a: "Brown (orange-brown)." },
    { q: "What colour precipitate does Fe²⁺ give with sodium hydroxide?", a: "Green." },
    { q: "How do you test for sulfate ions?", a: "Add dilute hydrochloric acid, then barium chloride solution – a white precipitate forms." },
    { q: "What colour precipitate does bromide give with acidified silver nitrate?", a: "Cream." },
    { q: "How do you show that water is pure?", a: "Check that it boils at exactly 100 °C." },
    { q: "How do you test for ammonium ions?", a: "Add sodium hydroxide solution and warm; ammonia gas turns damp red litmus blue." }
  ],
  quiz: [
    { type: "match", q: "Match each ion to its flame colour.", pairs: [["Li⁺", "red"], ["Na⁺", "yellow"], ["K⁺", "lilac"], ["Cu²⁺", "blue-green"]], explain: "Calcium is orange-red." },
    { type: "match", q: "Match each halide to its precipitate with acidified silver nitrate.", pairs: [["Chloride", "white"], ["Bromide", "cream"], ["Iodide", "yellow"]], explain: "The colour gets darker from chloride to iodide." },
    { q: "Sodium hydroxide is added to a solution and a blue precipitate forms. Which ion is present?", options: ["Cu²⁺", "Fe²⁺", "Fe³⁺", "NH₄⁺"], answer: 0, optSay: ["copper 2 ions", "iron 2 ions", "iron 3 ions", "ammonium ions"], explain: "Copper(II) hydroxide is blue." },
    { q: "Which gas turns damp red litmus paper blue?", options: ["Ammonia", "Chlorine", "Carbon dioxide", "Hydrogen"], answer: 0, explain: "Ammonia is alkaline." },
    { q: "What is added before barium chloride in the sulfate test?", options: ["Dilute hydrochloric acid", "Dilute nitric acid", "Sodium hydroxide", "Silver nitrate"], answer: 0, explain: "The acid removes carbonate ions." },
    { type: "tf", q: "If anhydrous copper(II) sulfate turns blue, the water is pure.", answer: false, explain: "It only shows water is present. To check purity, measure the boiling point (100 °C)." },
    { q: "A solid fizzes with dilute acid and the gas turns limewater milky. Which ion is present?", options: ["Carbonate", "Sulfate", "Chloride", "Ammonium"], answer: 0, explain: "Carbonates give carbon dioxide with acids." },
    { q: "A gas bleaches damp litmus paper. What is it?", options: ["Chlorine", "Oxygen", "Ammonia", "Hydrogen"], answer: 0, explain: "Chlorine is a bleach." },
    { q: "A sample gives a lilac flame and a yellow precipitate with acidified silver nitrate. What is it?", options: ["Potassium iodide", "Sodium iodide", "Potassium chloride", "Lithium bromide"], answer: 0, explain: "Lilac = potassium; yellow precipitate = iodide." }
  ],
  exam: [
    { q: "A white solid is thought to be calcium chloride. Describe tests to show that it contains calcium ions and chloride ions, with the results.", marks: 5,
      points: ["Flame test: dip a nichrome wire in the solid and hold in a blue Bunsen flame", "Orange-red flame shows calcium ions", "Dissolve the solid in water and add dilute nitric acid", "Then add silver nitrate solution", "White precipitate shows chloride ions"],
      model: "Dip a clean nichrome wire in concentrated hydrochloric acid, then in the solid, and hold it in a roaring Bunsen flame: an orange-red flame shows calcium ions. Dissolve some solid in water, add dilute nitric acid then silver nitrate solution: a white precipitate shows chloride ions." },
    { q: "Describe how to distinguish between solutions of iron(II) sulfate and iron(III) sulfate using one reagent.", marks: 3,
      points: ["Add sodium hydroxide solution to each", "Iron(II) gives a green precipitate", "Iron(III) gives an orange-brown precipitate"],
      model: "Add a few drops of sodium hydroxide solution to each. Iron(II) sulfate gives a green precipitate; iron(III) sulfate gives an orange-brown precipitate." },
    { q: "Describe a test to show that a solution contains ammonium ions.", marks: 3,
      points: ["Add sodium hydroxide solution and warm", "Hold damp red litmus paper at the mouth of the tube", "Litmus turns blue (ammonia gas given off)"],
      model: "Add sodium hydroxide solution and warm gently. Hold damp red litmus paper at the mouth of the test tube. It turns blue, because ammonia gas is given off." }
  ],
  words: [
    { w: "anhydrous", syl: "an-hy-drous", say: "an, high, druss", def: "Without water, e.g. white anhydrous copper(II) sulfate.", tip: "**an** (without) + **hydr** (water) + **ous**." },
    { w: "nichrome", syl: "ni-chrome", say: "nye, krome", def: "A metal wire used for flame tests." },
    { w: "lilac", syl: "li-lac", say: "lie, lack", def: "The pale purple flame of potassium." },
    { w: "barium", syl: "bar-i-um", say: "bair, ee, um", def: "As in barium chloride, used to test for sulfate." },
    { w: "limewater", syl: "lime-wa-ter", say: "lime, wor, ter", def: "Calcium hydroxide solution; turns milky with carbon dioxide." }
  ]
});

})(window.SUBJECT.parts[1].sections);
