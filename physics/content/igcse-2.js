/* Physics – Edexcel International GCSE (4PH1): Topic 2 Electricity and Topic 3 Waves. */
(function (secs) {
const { ri, pick, shuffle, n, sf, Q, C, tri } = window.PX;
const G2 = "2 Electricity", G3 = "3 Waves";
const deg = x => x * Math.PI / 180, rad = x => x * 180 / Math.PI;

/* ---------------------------------------------------------------- 2(b) mains */
secs.push({
  id: "ig-mains", code: "2(b)", group: G2, icon: "🔌", title: "Mains electricity",
  notes: [
    { h: "a.c. and d.c.",
      list: ["**Direct current (d.c.)** flows one way only – from a **cell or battery**.", "**Alternating current (a.c.)** keeps changing direction – **mains electricity** is a.c. (in the UK, 230 V at 50 Hz)."] },
    { h: "Wiring and safety",
      diagram: "plug",
      list: ["**Live** (brown): carries the alternating voltage. **Neutral** (blue): completes the circuit. **Earth** (green and yellow): a safety wire.",
             "**Fuse**: a thin wire in the live side that **melts** if the current is too big, breaking the circuit before the cable overheats.",
             "**Circuit breaker**: a switch that **trips** (opens) when the current is too big. It can be reset and acts faster.",
             "**Earthing**: the metal case is connected to earth. If the live wire touches the case, a big current flows to earth and **blows the fuse**, so the case can't give you a shock.",
             "**Double insulation**: the case is plastic (an insulator), so it can't become live – no earth wire needed. **Insulation** on wires stops you touching live metal."] },
    { h: "Heating effect",
      p: ["A current in a resistor transfers energy electrically; electrons collide with the ions in the metal, making them vibrate more, so the **temperature rises**. Useful in kettles, toasters, heaters and hair dryers; wasted in cables and chargers."] },
    { h: "Power and energy",
      eq: "power = current × voltage    P = I × V",
      list: ["**Energy transferred = current × voltage × time** (E = I × V × t), in joules.",
             "**Choosing a fuse**: work out the normal current I = P ÷ V, then choose the fuse **just above** it. Common fuses: **3 A, 5 A, 13 A**."] }
  ],
  practice: [
    { title: "P = I × V", gen: tri({ eq: "power = current × voltage", base: "A",
        ctx: ["An appliance is plugged into the mains.", "A lamp is connected to a battery.", "A heater is switched on."],
        A: { name: "power", s: "P", u: "W" }, B: { name: "current", s: "I", u: "A", v: [0.2, 0.5, 1.5, 2, 4, 5, 8, 10] }, C: { name: "voltage", s: "V", u: "V", v: [6, 12, 24, 230] } }) },
    { title: "Choosing a fuse", gen: () => {
        const P = pick([60, 100, 300, 500, 700, 900, 1000, 1100, 1500, 2000, 2400, 2800]), I = P / 230, fuse = I < 3 ? 3 : I < 5 ? 5 : 13;
        return C(`A ${P} W appliance runs on 230 V mains. Which fuse should it have?`, [fuse + " A"].concat([3, 5, 13].filter(x => x !== fuse).map(x => x + " A")),
          ["I = P ÷ V", `I = ${P} ÷ 230 = ${n(sf(I, 3))} A`, `Choose the smallest fuse bigger than this: ${fuse} A`]);
      } },
    { title: "E = I × V × t", gen: () => {
        const I = pick([0.5, 1, 2, 3, 5, 10]), V = pick([12, 230]), t = pick([10, 30, 60, 120, 300]), m = pick([0, 1]);
        if (!m) return Q(`A current of ${n(I)} A flows through a ${V} V heater for ${t} s. Calculate the energy transferred.`, I * V * t, "J",
          ["E = I × V × t", `E = ${n(I)} × ${V} × ${t}`, `E = ${n(I * V * t)} J`]);
        const mins = pick([2, 5, 10]), E = I * V * mins * 60;
        return Q(`A ${V} V kettle draws ${n(I)} A for ${mins} minutes. Calculate the energy transferred in kJ.`, E / 1000, "kJ",
          [`t = ${mins} × 60 = ${mins * 60} s`, `E = I × V × t = ${n(I)} × ${V} × ${mins * 60} = ${n(E)} J`, `= ${n(E / 1000)} kJ`]);
      } }
  ],
  cards: [
    { q: "What is the difference between a.c. and d.c.?", a: "a.c. keeps changing direction (mains); d.c. flows in one direction only (cells and batteries)." },
    { q: "What colour is the live wire?", a: "Brown." },
    { q: "What colour is the neutral wire?", a: "Blue." },
    { q: "What colour is the earth wire?", a: "Green and yellow stripes." },
    { q: "How does a fuse protect an appliance?", a: "If the current is too large, the fuse wire melts and breaks the circuit." },
    { q: "How does earthing protect the user?", a: "If the live wire touches the metal case, a large current flows to earth and blows the fuse, so the case doesn't stay live." },
    { q: "What is double insulation?", a: "The appliance has a plastic (insulating) case, so it can't become live and needs no earth wire." },
    { q: "Why does a current heat a resistor?", a: "Electrons collide with ions in the metal, making them vibrate more, so the temperature rises." },
    { q: "State the equation linking power, current and voltage.", a: "power = current × voltage (P = I × V)" },
    { q: "How do you choose a fuse?", a: "Calculate I = P ÷ V and pick the fuse with the next rating above it (3 A, 5 A or 13 A)." }
  ],
  quiz: [
    { q: "A 2300 W kettle runs on 230 V. What current does it draw?", options: ["10 A", "0.1 A", "529 000 A", "2530 A"], answer: 0, explain: "I = P ÷ V." },
    { q: "Which fuse for a 10 A kettle?", options: ["13 A", "5 A", "3 A", "10 A"], answer: 0, explain: "Next size above the normal current." },
    { type: "tf", q: "A double-insulated hair dryer needs an earth wire.", answer: false, explain: "Its plastic case can't become live." },
    { q: "Which wire is the fuse connected to?", options: ["Live", "Neutral", "Earth", "All of them"], answer: 0, explain: "It must cut off the live supply." },
    { q: "What advantage does a circuit breaker have over a fuse?", options: ["It can be reset and acts faster", "It's cheaper", "It works on d.c. only", "It needs no live wire"], answer: 0, explain: "No need to replace anything." },
    { type: "match", q: "Match each wire to its colour.", pairs: [["live", "brown"], ["neutral", "blue"], ["earth", "green and yellow"]], explain: "Learn the colours." }
  ],
  exam: [
    { q: "Explain how the earth wire and fuse work together to protect someone using a toaster with a metal case.", marks: 4,
      points: ["A fault lets the live wire touch the metal case", "The earth wire gives a low-resistance path to earth", "A large current flows, melting the fuse", "This disconnects the live supply so the case is no longer live"],
      model: "If a fault makes the live wire touch the metal case, a large current flows through the low-resistance earth wire. This large current melts the fuse, breaking the circuit and disconnecting the live wire, so the case can't give anyone a shock." },
    { q: "A 3 kW heater is connected to 230 V mains. Calculate the current and choose a suitable fuse from 3 A, 5 A and 13 A.", marks: 3,
      points: ["I = P ÷ V = 3000 ÷ 230", "= 13.0 A (13 A)", "13 A fuse (a bit tight – it's the largest available)"],
      model: "I = P ÷ V = 3000 ÷ 230 = 13.0 A. The 13 A fuse is the only suitable one." }
  ],
  words: [
    { w: "alternating", syl: "al-ter-nat-ing", say: "ol, ter, nay, ting", def: "Changing direction back and forth." },
    { w: "insulation", syl: "in-su-la-tion", say: "in, syoo, lay, shun", def: "Material that doesn't conduct." },
    { w: "earthing", syl: "earth-ing", say: "erth, ing", def: "Connecting a metal case to the ground for safety." },
    { w: "appliance", syl: "ap-pli-ance", say: "uh, ply, unss", def: "A device that uses electricity." },
    { w: "neutral", syl: "neu-tral", say: "nyoo, trul", def: "The wire that completes the mains circuit." }
  ]
});

/* ---------------------------------------------------------------- 2(c) circuits */
secs.push({
  id: "ig-circuits", code: "2(c)", group: G2, icon: "🔋", title: "Energy and voltage in circuits",
  notes: [
    { h: "Current and charge",
      eq: "charge = current × time    Q = I × t",
      list: ["**Current is the rate of flow of charge.** In metals it is a flow of **negatively charged electrons**.", "Charge is measured in **coulombs (C)**. 1 A = 1 C per second.",
             "**Current is conserved at a junction**: the current in = the total current out (charge can't be lost).", "Lamps and LEDs show when a current flows."],
      diagram: "junction" },
    { h: "Voltage and energy",
      eq: "energy transferred = charge × voltage    E = Q × V",
      list: ["**Voltage is the energy transferred per unit charge.** 1 volt = 1 joule per coulomb.", "Components connected **in parallel** have the **same voltage** across them."] },
    { h: "Resistance",
      eq: "voltage = current × resistance    V = I × R",
      list: ["More resistance → less current (for the same voltage).", "**Series** circuit: total resistance = R₁ + R₂. The current is the same through both; the voltage is shared in proportion to the resistances.",
             "Adding more components in series increases the resistance, so the current falls.", "**Parallel** circuits suit house lighting: each lamp gets full voltage and can be switched on its own."],
      diagram: "symbols" },
    { h: "Current-voltage graphs",
      diagram: "ivGraphs",
      list: ["**Wire / fixed resistor** (constant temperature): straight line through the origin – current ∝ voltage.",
             "**Filament lamp**: curve – as it heats up its **resistance increases**.", "**Diode**: current flows in **one direction only**; very high resistance the other way.",
             "To investigate: use a variable resistor to change the voltage, an ammeter in series and a voltmeter in parallel; reverse the supply for negative values."] },
    { h: "LDRs and thermistors",
      list: ["**LDR** (light-dependent resistor): resistance **falls as light increases**. Used in automatic night lights.", "**Thermistor**: resistance **falls as temperature increases**. Used in thermostats and fire alarms."] }
  ],
  practice: [
    { title: "V = I × R", gen: tri({ eq: "voltage = current × resistance", base: "A",
        ctx: ["A resistor is connected to a power supply.", "A current flows through a heater element.", "A lamp is tested in the lab."],
        A: { name: "voltage", s: "V", u: "V" }, B: { name: "current", s: "I", u: "A", v: [0.02, 0.05, 0.1, 0.25, 0.5, 1.5, 2, 3] }, C: { name: "resistance", s: "R", u: "Ω", v: [4, 6, 8, 12, 20, 24, 48, 100, 150] } }) },
    { title: "Q = I × t", gen: tri({ eq: "charge = current × time", base: "A",
        ctx: ["A battery drives a current through a lamp.", "A phone is charging."], A: { name: "charge", s: "Q", u: "C" },
        B: { name: "current", s: "I", u: "A", v: [0.1, 0.2, 0.5, 1.5, 2, 3, 4] }, C: { name: "time", s: "t", u: "s", v: [5, 10, 20, 30, 60, 120, 300] } }) },
    { title: "E = Q × V", gen: tri({ eq: "energy transferred = charge × voltage", base: "A",
        ctx: ["Charge flows through a motor.", "Charge passes through a lamp."], A: { name: "energy transferred", s: "E", u: "J" },
        B: { name: "charge", s: "Q", u: "C", v: [2, 5, 10, 15, 20, 40, 60] }, C: { name: "voltage", s: "V", u: "V", v: [1.5, 3, 6, 9, 12, 230] } }) },
    { title: "Series circuits", gen: () => {
        const R1 = pick([2, 4, 5, 6, 10, 12, 20]), R2 = pick([3, 4, 6, 8, 10, 20, 30]), I = pick([0.1, 0.2, 0.25, 0.5, 1]), V = I * (R1 + R2), k = ri(0, 2);
        if (k === 0) return Q(`A ${R1} Ω and a ${R2} Ω resistor are in series with a ${n(V)} V supply. Calculate the current.`, I, "A",
          [`Total resistance = ${R1} + ${R2} = ${R1 + R2} Ω`, "I = V ÷ R", `I = ${n(V)} ÷ ${R1 + R2} = ${n(I)} A`]);
        if (k === 1) return Q(`A ${R1} Ω and a ${R2} Ω resistor are in series with a ${n(V)} V supply. Calculate the voltage across the ${R1} Ω resistor.`, I * R1, "V",
          [`Total resistance = ${R1 + R2} Ω`, `I = ${n(V)} ÷ ${R1 + R2} = ${n(I)} A`, `V = I × R = ${n(I)} × ${R1} = ${n(I * R1)} V`]);
        return Q(`A ${R1} Ω resistor and an unknown resistor are in series. The supply is ${n(V)} V and the current is ${n(I)} A. Find the unknown resistance.`, R2, "Ω",
          [`Total R = V ÷ I = ${n(V)} ÷ ${n(I)} = ${R1 + R2} Ω`, `Unknown = ${R1 + R2} − ${R1} = ${R2} Ω`]);
      } },
    { title: "Currents at a junction", gen: () => {
        const a = pick([0.2, 0.3, 0.5, 0.8, 1.2, 2]), b = pick([0.1, 0.4, 0.6, 1, 1.5]), tot = sf(a + b, 6);
        return Q(`A current of ${n(tot)} A flows into a junction. ${n(a)} A flows out along one branch. What current flows along the other branch?`, b, "A",
          ["Current in = current out at a junction", `${n(tot)} − ${n(a)} = ${n(b)} A`]);
      } }
  ],
  cards: [
    { q: "What is electric current?", a: "The rate of flow of charge." },
    { q: "In a metal wire, which particles carry the current?", a: "Electrons (negatively charged)." },
    { q: "State the equation linking charge, current and time.", a: "charge = current × time (Q = I × t)" },
    { q: "What is voltage?", a: "The energy transferred per unit charge; 1 V = 1 J/C." },
    { q: "State the equation linking energy, charge and voltage.", a: "energy transferred = charge × voltage (E = Q × V)" },
    { q: "Why is current conserved at a junction?", a: "Charge can't be created or destroyed, so the charge flowing in each second equals the charge flowing out." },
    { q: "Describe the I–V graph for a filament lamp.", a: "A curve: resistance increases as the filament gets hotter." },
    { q: "Describe the I–V graph for a diode.", a: "Current flows only in one direction; almost zero current in reverse." },
    { q: "How does an LDR's resistance change with light?", a: "It decreases as light intensity increases." },
    { q: "How does a thermistor's resistance change with temperature?", a: "It decreases as temperature increases." },
    { q: "What is the total resistance of two resistors in series?", a: "R₁ + R₂" }
  ],
  quiz: [
    { q: "2 A flows for 30 s. How much charge passes?", options: ["60 C", "15 C", "0.067 C", "32 C"], answer: 0, explain: "Q = I × t." },
    { q: "A 6 Ω and a 4 Ω resistor are in series with 5 V. What is the current?", options: ["0.5 A", "2 A", "50 A", "1.25 A"], answer: 0, explain: "5 ÷ 10." },
    { type: "tf", q: "A thermistor's resistance goes up when it gets hotter.", answer: false, explain: "It goes down." },
    { q: "Which I–V graph is a straight line through the origin?", options: ["Fixed resistor", "Filament lamp", "Diode", "LDR in changing light"], answer: 0, explain: "Constant resistance." },
    { q: "A 12 V battery moves 5 C of charge. How much energy is transferred?", options: ["60 J", "2.4 J", "17 J", "0.42 J"], answer: 0, explain: "E = Q × V." },
    { type: "match", q: "Match each component to its behaviour.", pairs: [["LDR", "resistance falls in bright light"], ["thermistor", "resistance falls when hot"], ["diode", "current one way only"], ["filament lamp", "resistance rises as it heats"]], explain: "Four key components." },
    { q: "Why is house lighting wired in parallel?", options: ["Each lamp gets full voltage and can be switched separately", "It uses less current", "It needs fewer wires", "Lamps are brighter in series"], answer: 0, explain: "And one failure doesn't affect others." }
  ],
  exam: [
    { q: "Describe how to investigate how the current through a filament lamp varies with the voltage across it.", marks: 5,
      points: ["Lamp in series with an ammeter and a variable resistor (or variable supply)", "Voltmeter in parallel with the lamp", "Change the resistance to change the voltage; record V and I", "Reverse the connections to get negative values", "Plot I against V"],
      model: "Connect the lamp in series with an ammeter, a variable resistor and a power supply, with a voltmeter in parallel across the lamp. Adjust the variable resistor to change the voltage, and record pairs of V and I readings. Reverse the supply to get negative values. Plot a graph of current against voltage." },
    { q: "Explain why the resistance of a filament lamp increases as the current increases.", marks: 3,
      points: ["Larger current heats the filament", "Ions in the metal vibrate more", "Electrons collide with ions more often, so resistance increases"],
      model: "A bigger current heats the filament. The metal ions vibrate more, so electrons collide with them more often as they flow. This makes it harder for current to flow, so the resistance increases." },
    { q: "A 9 V battery is connected to a 12 Ω and a 6 Ω resistor in series. Calculate the current and the voltage across the 12 Ω resistor.", marks: 4,
      points: ["Total R = 18 Ω", "I = 9 ÷ 18 = 0.5 A", "V = I × R = 0.5 × 12", "= 6 V"], model: "Total R = 12 + 6 = 18 Ω. I = V ÷ R = 9 ÷ 18 = 0.5 A. Voltage across 12 Ω = 0.5 × 12 = 6 V." }
  ],
  words: [
    { w: "resistance", syl: "re-sis-tance", say: "ri, ziss, tunss", def: "Opposition to current, in ohms." },
    { w: "coulomb", syl: "cou-lomb", say: "koo, lom", def: "The unit of charge." },
    { w: "thermistor", syl: "ther-mis-tor", say: "ther, miss, ter", def: "Resistor whose resistance falls when hot." },
    { w: "diode", syl: "di-ode", say: "dye, ode", def: "Lets current flow one way only." },
    { w: "filament", syl: "fil-a-ment", say: "fill, uh, ment", def: "The thin wire that glows in a lamp." }
  ]
});

/* ---------------------------------------------------------------- 2(d) static (P) */
secs.push({
  id: "ig-static", code: "2(d)", group: G2, icon: "🎈", title: "Electric charge", paper2: true,
  notes: [
    { h: "Conductors and insulators",
      list: ["**Conductors** let charge flow: metals (they have free electrons), graphite.", "**Insulators** don't: plastics, rubber, glass, wood, dry air."] },
    { h: "Charging by friction", badge: "Practical",
      diagram: "charging",
      list: ["Rubbing two insulators together transfers **electrons** from one to the other. Only electrons move – never positive charges.",
             "The material that **gains electrons** becomes **negative**; the one that **loses electrons** becomes **positive**.",
             "Practical: rub polythene and acetate rods with a cloth; hang one on a thread and bring the other near. Watch it attract or repel. Small pieces of paper are attracted to any charged rod."] },
    { h: "Forces between charges",
      p: ["**Like charges repel; unlike charges attract.** Electrostatic effects – hair standing up, balloons sticking to walls, shocks from car doors – are all explained by electrons moving."] },
    { h: "Dangers and uses",
      list: ["**Danger**: fuel flowing through a pipe can build up charge. A spark could ignite fuel vapour. Aircraft and fuel tankers are **earthed** with a bonding wire so the charge flows safely away.",
             "**Inkjet printers**: ink droplets are charged, then deflected by charged plates to land in the right place.",
             "**Photocopiers**: a charged drum loses charge where light hits it; toner sticks to the charged parts, then is transferred to paper and heated to fix it.",
             "Others: electrostatic paint sprayers, dust precipitators in chimneys."] }
  ],
  practice: [
    { title: "What charge?", gen: () => {
        const [a, b] = pick([["polythene rod", "cloth"], ["balloon", "jumper"], ["comb", "hair"], ["ebonite rod", "fur"]]), gain = Math.random() < 0.5;
        return C(`A ${a} is rubbed with a ${b}. Electrons move ${gain ? `from the ${b} to the ${a}` : `from the ${a} to the ${b}`}. What charge does the ${a} now have?`,
          [gain ? "Negative" : "Positive", gain ? "Positive" : "Negative", "No charge"],
          [gain ? `The ${a} gains electrons, which are negative` : `The ${a} loses electrons, leaving more positive charge`, `So the ${a} is ${gain ? "negative" : "positive"}`]);
      } },
    { title: "Attract or repel?", gen: () => {
        const p = pick([["positive", "positive"], ["negative", "negative"], ["positive", "negative"], ["negative", "positive"]]), like = p[0] === p[1];
        return C(`A ${p[0]}ly charged rod is brought near a ${p[1]}ly charged balloon. What happens?`, [like ? "They repel" : "They attract", like ? "They attract" : "They repel", "Nothing happens"],
          [like ? "Like charges repel" : "Unlike charges attract"]);
      } }
  ],
  cards: [
    { q: "Name two electrical conductors and two insulators.", a: "Conductors: metals (copper), graphite. Insulators: plastic, rubber, glass, wood." },
    { q: "How does an insulator become charged by friction?", a: "Electrons are rubbed off one material onto the other." },
    { q: "Why does an object become positively charged?", a: "It has lost electrons." },
    { q: "What happens between two like charges?", a: "They repel." },
    { q: "What happens between unlike charges?", a: "They attract." },
    { q: "Why are aircraft earthed during refuelling?", a: "Fuel flow can build up charge; a spark could ignite the fuel vapour. Earthing lets the charge flow away safely." },
    { q: "How do inkjet printers use static electricity?", a: "Charged ink drops are deflected by charged plates to the right place on the paper." },
    { q: "Why can't positive charges move when insulators are rubbed?", a: "Positive charges (protons) are fixed in the nuclei; only electrons move." }
  ],
  quiz: [
    { q: "A balloon rubbed on hair gains electrons. Its charge is…", options: ["negative", "positive", "neutral", "it depends on the colour"], answer: 0, explain: "Electrons are negative." },
    { type: "tf", q: "Charging by friction involves protons moving between materials.", answer: false, explain: "Only electrons move." },
    { q: "Which is a conductor?", options: ["Copper", "Polythene", "Glass", "Dry wood"], answer: 0, explain: "Metals have free electrons." },
    { q: "Why can static be dangerous at a petrol station?", options: ["A spark could ignite fuel vapour", "It makes fuel heavier", "It wastes fuel", "It damages tyres"], answer: 0, explain: "Sparks + vapour = fire." },
    { q: "Two negatively charged rods are brought together. They…", options: ["repel", "attract", "become positive", "do nothing"], answer: 0, explain: "Like charges repel." },
    { type: "match", q: "Match each use to how static helps.", pairs: [["inkjet printer", "charged drops steered by plates"], ["photocopier", "toner sticks to charged drum"], ["paint sprayer", "charged paint attracted to object"]], explain: "Uses rely on attraction and repulsion." }
  ],
  exam: [
    { q: "Explain how a polythene rod becomes negatively charged when rubbed with a dry cloth.", marks: 3,
      points: ["Friction transfers electrons", "from the cloth to the rod", "The rod has more electrons than protons, so it is negative (cloth becomes positive)"],
      model: "When the rod is rubbed, friction moves electrons from the cloth onto the polythene. The rod now has extra electrons, so it is negatively charged, and the cloth is left positively charged." },
    { q: "Describe an experiment to show that there are two types of charge.", marks: 4,
      points: ["Rub a polythene rod and hang it from a thread", "Bring a second rubbed polythene rod near: it repels", "Bring a rubbed acetate rod near: it attracts", "So there must be two types of charge; like repel, unlike attract"],
      model: "Rub a polythene rod with a cloth and hang it in a paper stirrup from a thread. Bring another rubbed polythene rod near – they repel. Bring a rubbed acetate rod near – they attract. Since the same material repels but a different one attracts, there must be two types of charge." }
  ],
  words: [
    { w: "electrostatic", syl: "e-lec-tro-stat-ic", say: "ih, lek, tro, stat, ick", def: "To do with static charge." },
    { w: "insulator", syl: "in-su-la-tor", say: "in, syoo, lay, ter", def: "Doesn't let charge flow." },
    { w: "friction", syl: "fric-tion", say: "frik, shun", def: "Rubbing force that transfers electrons." },
    { w: "repulsion", syl: "re-pul-sion", say: "ri, pul, shun", def: "Pushing apart." },
    { w: "photocopier", syl: "pho-to-cop-i-er", say: "foe, toe, kop, ee, er", def: "A copier that uses static charge." }
  ]
});

/* ---------------------------------------------------------------- 3(b) waves */
secs.push({
  id: "ig-waves", code: "3(b)", group: G3, icon: "🌊", title: "Properties of waves",
  notes: [
    { h: "Transverse and longitudinal",
      diagram: "waveTypes",
      list: ["Waves transfer **energy and information** without transferring matter.",
             "**Transverse**: vibrations are **at right angles** to the direction of travel – light and all EM waves, water waves, waves on a string.",
             "**Longitudinal**: vibrations are **along** the direction of travel – sound. They have **compressions** and **rarefactions**."] },
    { h: "Describing waves",
      diagram: "waveParts",
      list: ["**Amplitude**: maximum displacement from the rest position.", "**Wavelength (λ)**: distance from one point to the same point on the next wave (crest to crest), in m.",
             "**Frequency (f)**: number of waves passing a point each second, in **hertz (Hz)**.", "**Period (T)**: time for one complete wave, in s.", "**Wavefront**: a line joining points on a wave that are in step, e.g. all the crests."] },
    { h: "Wave equations",
      eq: "wave speed = frequency × wavelength    v = f × λ",
      p: ["**frequency = 1 ÷ time period** (f = 1 ÷ T). These work for sound waves and electromagnetic waves alike."] },
    { h: "Reflection, refraction and the Doppler effect",
      list: ["All waves can be **reflected** and **refracted** (refraction happens when a wave changes speed as it enters a new medium).",
             "**Doppler effect**: if a source moves **towards** you, the waves are squashed: **shorter wavelength, higher frequency**. Moving **away**: longer wavelength, lower frequency. E.g. the pitch of an ambulance siren drops as it passes."] }
  ],
  practice: [
    { title: "v = f × λ", gen: tri({ eq: "wave speed = frequency × wavelength", base: "A",
        ctx: ["Waves travel across a ripple tank.", "A sound wave travels through air.", "Water waves travel across a harbour.", "Waves travel along a rope."],
        A: { name: "wave speed", s: "v", u: "m/s" }, B: { name: "frequency", s: "f", u: "Hz", v: [2, 4, 5, 10, 20, 50, 170, 340, 500, 680] }, C: { name: "wavelength", s: "λ", u: "m", v: [0.02, 0.05, 0.1, 0.25, 0.5, 1, 1.5, 2, 4] } }) },
    { title: "f = 1 ÷ T", gen: () => {
        const T = pick([0.001, 0.002, 0.004, 0.005, 0.01, 0.02, 0.05, 0.1, 0.25, 0.5, 2]), f = 1 / T;
        return Math.random() < 0.7 ? Q(`A wave has a time period of ${n(T)} s. Calculate its frequency.`, f, "Hz", ["f = 1 ÷ T", `f = 1 ÷ ${n(T)}`, `f = ${n(f)} Hz`])
          : Q(`A wave has a frequency of ${n(f)} Hz. Calculate its time period.`, T, "s", ["T = 1 ÷ f", `T = 1 ÷ ${n(f)}`, `T = ${n(T)} s`]);
      } },
    { title: "Waves with unit changes", gen: () => {
        const f = pick([2, 4, 5, 8, 10]), cm = pick([2, 3, 4, 5, 8, 12, 15]), v = f * cm / 100;
        return Q(`Water waves in a ripple tank have a wavelength of ${cm} cm and a frequency of ${f} Hz. Calculate the wave speed in m/s.`, v, "m/s",
          [`Convert: ${cm} cm = ${n(cm / 100)} m`, "v = f × λ", `v = ${f} × ${n(cm / 100)} = ${n(v)} m/s`]);
      } }
  ],
  cards: [
    { q: "What do waves transfer?", a: "Energy and information (not matter)." },
    { q: "What is a transverse wave?", a: "One where the vibrations are at right angles to the direction of travel." },
    { q: "What is a longitudinal wave?", a: "One where the vibrations are parallel to the direction of travel." },
    { q: "Give an example of each wave type.", a: "Transverse: light / water waves. Longitudinal: sound." },
    { q: "Define amplitude.", a: "The maximum displacement of a point on the wave from its rest position." },
    { q: "Define wavelength.", a: "The distance from one point on a wave to the same point on the next wave." },
    { q: "Define frequency.", a: "The number of waves passing a point per second (Hz)." },
    { q: "State the wave equation.", a: "wave speed = frequency × wavelength (v = f × λ)" },
    { q: "How are frequency and time period linked?", a: "f = 1 ÷ T" },
    { q: "What is the Doppler effect?", a: "A change in observed frequency and wavelength when the source moves relative to the observer." }
  ],
  quiz: [
    { q: "A wave has frequency 50 Hz and wavelength 4 m. What is its speed?", options: ["200 m/s", "12.5 m/s", "0.08 m/s", "54 m/s"], answer: 0, explain: "v = f × λ." },
    { q: "Which wave is longitudinal?", options: ["Sound", "Light", "Microwaves", "Water ripples"], answer: 0, explain: "Sound vibrates along its direction." },
    { type: "tf", q: "Waves carry the water with them across the ocean.", answer: false, explain: "Only energy moves; the water bobs up and down." },
    { q: "A wave has a period of 0.02 s. Its frequency is…", options: ["50 Hz", "0.02 Hz", "20 Hz", "500 Hz"], answer: 0, explain: "1 ÷ 0.02 = 50." },
    { q: "An ambulance drives away from you. Its siren sounds…", options: ["lower pitched", "higher pitched", "the same", "louder"], answer: 0, explain: "Wavelength stretched → lower frequency." },
    { type: "match", q: "Match each term to its unit.", pairs: [["frequency", "Hz"], ["wavelength", "m"], ["period", "s"], ["wave speed", "m/s"]], explain: "Units are often marked." }
  ],
  exam: [
    { q: "Explain the difference between a transverse and a longitudinal wave. Give an example of each.", marks: 4,
      points: ["Transverse: vibrations perpendicular to direction of energy transfer", "e.g. light / EM waves / water waves", "Longitudinal: vibrations parallel to direction of energy transfer (compressions and rarefactions)", "e.g. sound"],
      model: "In a transverse wave the particles vibrate at right angles to the direction the energy travels, e.g. light. In a longitudinal wave they vibrate along the direction of travel, making compressions and rarefactions, e.g. sound." },
    { q: "A radio station broadcasts at 100 MHz (100 000 000 Hz). Radio waves travel at 3 × 10⁸ m/s. Calculate the wavelength.", marks: 3,
      points: ["λ = v ÷ f", "300 000 000 ÷ 100 000 000", "= 3 m"], model: "λ = v ÷ f = 3 × 10⁸ ÷ 1 × 10⁸ = 3 m." },
    { q: "A police car with its siren on drives towards and then past a pedestrian. Describe and explain what the pedestrian hears.", marks: 3,
      points: ["Approaching: higher pitch than normal", "Waves are bunched up: shorter wavelength, higher frequency", "Moving away: lower pitch; wavelength stretched, lower frequency"],
      model: "As the car approaches, the sound waves are squashed together, so the wavelength is shorter and the frequency higher – a higher pitch. As it moves away, the waves are stretched out, so the pitch drops. This is the Doppler effect." }
  ],
  words: [
    { w: "transverse", syl: "trans-verse", say: "tranz, verse", def: "Vibrating at right angles to the direction of travel." },
    { w: "longitudinal", syl: "lon-gi-tu-di-nal", say: "lon, jih, tyoo, din, ul", def: "Vibrating along the direction of travel." },
    { w: "wavelength", syl: "wave-length", say: "wave, length", def: "Distance from one crest to the next." },
    { w: "wavefront", syl: "wave-front", say: "wave, frunt", def: "A line joining matching points of a wave." },
    { w: "Doppler", syl: "Dop-pler", say: "dop, ler", def: "The change in frequency from a moving source." }
  ]
});

/* ---------------------------------------------------------------- 3(c) EM spectrum */
const EM = ["radio waves", "microwaves", "infrared", "visible light", "ultraviolet", "X-rays", "gamma rays"];
secs.push({
  id: "ig-em", code: "3(c)", group: G3, icon: "🌈", title: "The electromagnetic spectrum",
  notes: [
    { h: "One family of waves",
      diagram: "emSpectrum",
      list: ["Light is part of a continuous **electromagnetic spectrum**. All EM waves are **transverse** and travel at the **same speed in a vacuum** (3 × 10⁸ m/s).",
             "In order of **decreasing wavelength** and **increasing frequency**: **radio, microwave, infrared, visible, ultraviolet, X-ray, gamma**.",
             "Visible light from longest to shortest wavelength: **red, orange, yellow, green, blue, indigo, violet**."],
      tip: "Order: **R**abbits **M**eet **I**n **V**ery **U**nusual e**X**pensive **G**ardens." },
    { h: "Uses",
      table: { head: ["Wave", "Uses"], rows: [["Radio", "broadcasting and communications"], ["Microwaves", "cooking; satellite transmissions"], ["Infrared", "heaters; night-vision equipment"],
        ["Visible light", "optical fibres; photography"], ["Ultraviolet", "fluorescent lamps"], ["X-rays", "seeing inside objects and materials, including medical X-rays"], ["Gamma rays", "sterilising food and medical equipment"]] } },
    { h: "Dangers",
      table: { head: ["Wave", "Danger", "Protection"], rows: [["Microwaves", "internal heating of body tissue", "metal mesh in oven doors; limit exposure"], ["Infrared", "skin burns", "don't touch hot objects; protective clothing"],
        ["Ultraviolet", "damage to surface cells (sunburn, skin cancer) and blindness", "sunscreen, sunglasses, covering skin"], ["Gamma rays", "cancer and mutation", "lead shielding; limit time; keep distance"]] },
      p: ["Higher frequency waves carry more energy, so they are generally more dangerous."] }
  ],
  practice: [
    { title: "Order of the spectrum", gen: () => {
        const i = ri(0, 5), up = Math.random() < 0.5;
        return C(`Which part of the electromagnetic spectrum has the next ${up ? "higher frequency" : "longer wavelength"} after **${EM[up ? i : i + 1]}**?`,
          [EM[up ? i + 1 : i]].concat(shuffle(EM.filter((x, j) => j !== (up ? i + 1 : i) && j !== (up ? i : i + 1))).slice(0, 3)),
          ["Order (long wavelength, low frequency → short wavelength, high frequency): radio, microwave, infrared, visible, ultraviolet, X-ray, gamma"]);
      } },
    { title: "Uses and dangers", gen: () => {
        const D = [["cooking food and satellite communication", 1], ["sterilising medical equipment", 6], ["night-vision cameras", 2], ["fluorescent lamps", 4], ["seeing broken bones", 5], ["TV and radio broadcasting", 0], ["optical fibres and photography", 3],
          ["causing skin burns", 2], ["causing sunburn and blindness", 4], ["causing internal heating of body tissue", 1], ["causing cancer and mutations deep in the body", 6]];
        const [t, k] = pick(D);
        return C(`Which electromagnetic wave is linked with **${t}**?`, [EM[k]].concat(shuffle(EM.filter((x, j) => j !== k)).slice(0, 3)), [`${EM[k]}: ${t}`]);
      } },
    { title: "EM wave calculations", gen: () => {
        const c = 3e8, [w, f, lam] = pick([["radio wave", 1e8, 3], ["radio wave", 2e6, 150], ["microwave", 1e10, 0.03], ["microwave", 2.5e9, 0.12], ["radio wave", 5e7, 6]]);
        return Q(`A ${w} has a wavelength of ${n(lam)} m. EM waves travel at 300 000 000 m/s. Calculate its frequency in MHz (1 MHz = 1 000 000 Hz).`, f / 1e6, "MHz",
          ["f = v ÷ λ", `f = 300 000 000 ÷ ${n(lam)} = ${n(f)} Hz`, `= ${n(f / 1e6)} MHz`]);
      } }
  ],
  cards: [
    { q: "List the EM spectrum in order of increasing frequency.", a: "Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma." },
    { q: "What do all EM waves have in common?", a: "They are transverse and travel at the same speed in a vacuum (3 × 10⁸ m/s)." },
    { q: "Which colour of visible light has the longest wavelength?", a: "Red." },
    { q: "Give a use of microwaves.", a: "Cooking, satellite transmissions." },
    { q: "Give a use of infrared.", a: "Heaters, night-vision equipment." },
    { q: "Give a use of ultraviolet.", a: "Fluorescent lamps." },
    { q: "Give a use of gamma rays.", a: "Sterilising food and medical equipment." },
    { q: "What harm does UV do?", a: "Damages surface cells (sunburn, skin cancer) and can cause blindness." },
    { q: "What harm do gamma rays do?", a: "Cause cancer and mutations." },
    { q: "What harm do microwaves do?", a: "Internal heating of body tissue." }
  ],
  quiz: [
    { q: "Which has the shortest wavelength?", options: ["Gamma rays", "Radio waves", "Visible light", "Infrared"], answer: 0, explain: "Gamma is at the high-frequency end." },
    { q: "Which is used in night-vision cameras?", options: ["Infrared", "Ultraviolet", "X-rays", "Microwaves"], answer: 0, explain: "Warm bodies emit infrared." },
    { type: "tf", q: "X-rays travel faster than radio waves in a vacuum.", answer: false, explain: "All EM waves travel at the same speed in a vacuum." },
    { q: "Which wave sits between microwaves and visible light?", options: ["Infrared", "Ultraviolet", "Radio", "X-rays"], answer: 0, explain: "Radio, micro, IR, visible…" },
    { q: "How can you protect yourself from UV?", options: ["Sunscreen and sunglasses", "Lead apron", "Metal mesh", "Standing in the shade of a radio mast"], answer: 0, explain: "Block UV from skin and eyes." },
    { type: "match", q: "Match each wave to a use.", pairs: [["radio", "broadcasting"], ["X-ray", "seeing inside the body"], ["gamma", "sterilising food"], ["visible", "optical fibres"]], explain: "Spec uses." }
  ],
  exam: [
    { q: "Give one use and one danger of ultraviolet radiation, and describe how to reduce the risk.", marks: 3,
      points: ["Use: fluorescent lamps (or security marking)", "Danger: damage to surface cells / skin cancer / blindness", "Protection: sunscreen, sunglasses, cover skin, limit time in sun"],
      model: "UV is used in fluorescent lamps. Too much UV damages skin cells, causing sunburn and skin cancer, and can damage the eyes. Wear sunscreen and UV-blocking sunglasses and limit time in strong sunlight." },
    { q: "State two properties shared by all electromagnetic waves.", marks: 2,
      points: ["All transverse", "All travel at the same speed in a vacuum", "All transfer energy / can be reflected and refracted"], model: "They are all transverse waves and they all travel at 3 × 10⁸ m/s in a vacuum." }
  ],
  words: [
    { w: "electromagnetic", syl: "e-lec-tro-mag-net-ic", say: "ih, lek, tro, mag, net, ick", def: "The family of waves from radio to gamma." },
    { w: "ultraviolet", syl: "ul-tra-vi-o-let", say: "ul, truh, vye, oh, let", def: "EM waves just beyond violet light." },
    { w: "infrared", syl: "in-fra-red", say: "in, fruh, red", def: "EM waves just beyond red light; felt as heat." },
    { w: "sterilise", syl: "ster-il-ise", say: "ster, ih, lize", def: "Kill all bacteria." },
    { w: "fluorescent", syl: "flu-or-es-cent", say: "floor, ess, unt", def: "Glowing when it absorbs UV." }
  ]
});

/* ---------------------------------------------------------------- 3(d) light */
secs.push({
  id: "ig-light", code: "3(d)", group: G3, icon: "🔦", title: "Light: reflection and refraction",
  notes: [
    { h: "Reflection",
      diagram: "reflection",
      list: ["Light waves are transverse and can be reflected and refracted.", "**Law of reflection: angle of incidence = angle of reflection**, measured from the **normal**."] },
    { h: "Refraction",
      diagram: "refraction",
      list: ["Light slows down in glass, so it bends **towards** the normal going in and **away** coming out.", "A ray along the normal doesn't bend."],
      eq: "refractive index n = sin i ÷ sin r" },
    { h: "Practical: refraction and refractive index", badge: "Practical",
      list: ["Shine a ray from a ray box into a **rectangular glass block**. Mark the ray going in and coming out; join them to find the path inside.",
             "Draw the normal; measure **i** (in air) and **r** (in glass) with a protractor for several angles.",
             "Plot sin i against sin r: the **gradient is n** (about 1.5 for glass). Also try **semicircular blocks** and **triangular prisms**."] },
    { h: "Total internal reflection",
      diagram: "tir",
      list: ["When light goes from glass into air, at the **critical angle c** the refracted ray travels along the surface (angle of refraction 90°).",
             "Above the critical angle, **all** the light is reflected: **total internal reflection (TIR)**. It needs the light to go from a denser to a less dense material."],
      eq: "sin c = 1 ÷ n" },
    { h: "Uses of TIR",
      list: ["**Optical fibres**: light reflects all the way along a thin glass fibre by TIR – used for broadband and in endoscopes to see inside the body.", "**Prisms** in periscopes and binoculars turn light through 90° or 180° by TIR (glass critical angle ≈ 42°, so 45° works)."] }
  ],
  practice: [
    { title: "Refractive index", gen: () => {
        const nn = pick([1.33, 1.4, 1.5, 1.52, 1.6]), i = pick([20, 25, 30, 35, 40, 45, 50, 60]), r = rad(Math.asin(Math.sin(deg(i)) / nn)), rr = sf(r, 3);
        if (Math.random() < 0.55) return Q(`Light enters a block at an angle of incidence of ${i}°. The angle of refraction is ${n(rr)}°. Calculate the refractive index.`, Math.sin(deg(i)) / Math.sin(deg(rr)), "",
          ["n = sin i ÷ sin r", `n = sin ${i}° ÷ sin ${n(rr)}°`, `n = ${n(sf(Math.sin(deg(i)), 3))} ÷ ${n(sf(Math.sin(deg(rr)), 3))} = ${n(sf(Math.sin(deg(i)) / Math.sin(deg(rr)), 3))}`], { tol: 0.02 });
        return Q(`Light enters a material with refractive index ${nn} at an angle of incidence of ${i}°. Calculate the angle of refraction.`, r, "°",
          ["n = sin i ÷ sin r, so sin r = sin i ÷ n", `sin r = sin ${i}° ÷ ${nn} = ${n(sf(Math.sin(deg(i)) / nn, 3))}`, `r = sin⁻¹(${n(sf(Math.sin(deg(i)) / nn, 3))}) = ${n(sf(r, 3))}°`], { tol: 0.015 });
      } },
    { title: "Critical angle", gen: () => {
        const nn = pick([1.33, 1.4, 1.45, 1.5, 1.6, 2.42]), c = rad(Math.asin(1 / nn));
        if (Math.random() < 0.65) return Q(`A material has a refractive index of ${nn}. Calculate its critical angle.`, c, "°",
          ["sin c = 1 ÷ n", `sin c = 1 ÷ ${nn} = ${n(sf(1 / nn, 3))}`, `c = sin⁻¹(${n(sf(1 / nn, 3))}) = ${n(sf(c, 3))}°`], { tol: 0.015 });
        const cc = pick([24, 37, 40, 42, 45, 49]), n2 = 1 / Math.sin(deg(cc));
        return Q(`A material has a critical angle of ${cc}°. Calculate its refractive index.`, n2, "",
          ["sin c = 1 ÷ n, so n = 1 ÷ sin c", `n = 1 ÷ sin ${cc}°`, `n = ${n(sf(n2, 3))}`], { tol: 0.015 });
      } },
    { title: "Reflect or refract?", gen: () => {
        const c = pick([42, 41, 49, 24]), a = pick([20, 30, 35, 45, 50, 60, 70].filter(x => Math.abs(x - c) > 3)), tir = a > c;
        return C(`Light inside a material with critical angle ${c}° hits the surface at ${a}° to the normal. What happens?`,
          [tir ? "Total internal reflection" : "Most of it refracts out", tir ? "Most of it refracts out" : "Total internal reflection", "It travels along the surface"],
          [`Compare the angle (${a}°) with the critical angle (${c}°)`, tir ? "It is bigger, so all the light is reflected" : "It is smaller, so most light refracts out (a little reflects)"]);
      } }
  ],
  cards: [
    { q: "State the law of reflection.", a: "The angle of incidence equals the angle of reflection." },
    { q: "What is the normal?", a: "A line at 90° to the surface at the point where the ray hits." },
    { q: "State the equation for refractive index.", a: "n = sin i ÷ sin r" },
    { q: "Which way does light bend entering glass from air?", a: "Towards the normal." },
    { q: "What is the critical angle?", a: "The angle of incidence (in the denser material) at which the angle of refraction is 90°." },
    { q: "State the equation linking critical angle and refractive index.", a: "sin c = 1 ÷ n" },
    { q: "What two conditions are needed for TIR?", a: "Light travels from a denser to a less dense material, and the angle of incidence is greater than the critical angle." },
    { q: "Give two uses of TIR.", a: "Optical fibres (communications, endoscopes) and prisms in periscopes/binoculars." },
    { q: "How do you find n from a graph of sin i against sin r?", a: "It is the gradient." }
  ],
  quiz: [
    { q: "i = 30°, r = 19.5°. What is n?", options: ["1.5", "0.67", "1.54", "10.5"], answer: 0, explain: "sin 30 ÷ sin 19.5 = 0.5 ÷ 0.334 = 1.5." },
    { q: "Glass has n = 1.5. What is its critical angle?", options: ["42°", "56°", "34°", "90°"], answer: 0, explain: "sin c = 1 ÷ 1.5 = 0.667, c = 41.8°." },
    { type: "tf", q: "Total internal reflection can happen when light goes from air into glass.", answer: false, explain: "It must go from denser to less dense." },
    { q: "In an optical fibre, light travels along by…", options: ["total internal reflection", "refraction", "diffraction", "absorption"], answer: 0, explain: "It bounces off the inside walls." },
    { q: "Why do periscope prisms use 45° angles?", options: ["45° is bigger than glass's critical angle (42°)", "Glass bends light by 45°", "It's easier to cut", "To refract the light"], answer: 0, explain: "So TIR happens." },
    { type: "match", q: "Match each block to what it shows best.", pairs: [["rectangular block", "refraction in and out"], ["semicircular block", "critical angle and TIR"], ["triangular prism", "dispersion and deviation"]], explain: "All three are in the required practical." }
  ],
  exam: [
    { q: "Describe how to measure the refractive index of a glass block.", marks: 5,
      points: ["Place the block on paper, draw round it; shine a ray from a ray box into one side", "Mark the incident and emergent rays with crosses; remove the block and join up the ray path", "Draw the normal; measure i and r with a protractor", "Repeat for several angles", "Calculate n = sin i ÷ sin r (or gradient of sin i vs sin r)"],
      model: "Draw round a glass block on paper. Shine a narrow ray from a ray box into the block at an angle and mark the incoming and outgoing rays. Remove the block, join the points to show the ray inside, and draw the normal. Measure i and r with a protractor. Repeat for several angles and plot sin i against sin r; the gradient is n." },
    { q: "Explain how light travels along an optical fibre.", marks: 3,
      points: ["Light hits the inside surface of the fibre at an angle greater than the critical angle", "So total internal reflection happens", "Repeated TIR carries the light along the fibre, even round bends"],
      model: "Light inside the glass fibre strikes the boundary at an angle bigger than the critical angle, so it is totally internally reflected. This happens again and again, so the light zig-zags along the fibre with very little loss." },
    { q: "Diamond has a refractive index of 2.42. Calculate its critical angle.", marks: 2, points: ["sin c = 1 ÷ 2.42 = 0.413", "c = 24.4°"], model: "sin c = 1 ÷ n = 1 ÷ 2.42 = 0.413, so c = 24.4°." }
  ],
  words: [
    { w: "refractive", syl: "re-frac-tive", say: "ri, frak, tiv", def: "To do with bending light." },
    { w: "incidence", syl: "in-ci-dence", say: "in, sih, dunss", def: "The incoming ray hitting a surface." },
    { w: "critical", syl: "crit-i-cal", say: "krit, ih, kul", def: "The angle where TIR starts." },
    { w: "periscope", syl: "per-i-scope", say: "perr, ih, skope", def: "Device using mirrors or prisms to see over things." },
    { w: "endoscope", syl: "en-do-scope", say: "en, doe, skope", def: "Fibre-optic tube for looking inside the body." }
  ]
});

/* ---------------------------------------------------------------- 3(d) sound */
secs.push({
  id: "ig-sound", code: "3(d)", group: G3, icon: "🎵", title: "Sound",
  notes: [
    { h: "Sound waves",
      list: ["Sound waves are **longitudinal** and, like all waves, can be **reflected** (echoes) and **refracted**.", "Sound needs a medium; it can't travel through a vacuum."] },
    { h: "Hearing", badge: "Paper 2",
      p: ["The **frequency range for human hearing is 20 – 20 000 Hz**."] },
    { h: "Practical: speed of sound in air", badge: "Practical · Paper 2",
      list: ["**Echo method**: stand a measured distance (e.g. 50 m) from a wall. Clap and time the echo – or clap in rhythm with the echoes and time 20 claps. Sound travels **2 × distance**, so speed = 2d ÷ t.",
             "**Two microphones** a measured distance apart connected to a fast timer/oscilloscope: speed = distance ÷ time delay.", "Expect about **330 – 340 m/s**."] },
    { h: "Oscilloscopes", badge: "Practical · Paper 2",
      diagram: "pitchLoud",
      list: ["A **microphone** turns sound into an electrical signal; an **oscilloscope** shows it as a wave.",
             "**Pitch depends on frequency**: higher frequency → higher pitch (more waves on screen).", "**Loudness depends on amplitude**: bigger amplitude → louder (taller wave).",
             "To find frequency: count the squares for one wave × the **timebase** (time per square) = period T; then **f = 1 ÷ T**."] }
  ],
  practice: [
    { title: "Echo method", gen: () => {
        const d = pick([50, 60, 80, 85, 100, 170]), v = pick([330, 336, 340, 343]), t = sf(2 * d / v, 3), vv = 2 * d / t;
        return Q(`A student stands ${d} m from a wall. She claps and hears the echo ${n(t)} s later. Calculate the speed of sound.`, vv, "m/s",
          [`The sound travels to the wall and back: 2 × ${d} = ${2 * d} m`, "speed = distance ÷ time", `= ${2 * d} ÷ ${n(t)} = ${n(sf(vv, 3))} m/s`]);
      } },
    { title: "Oscilloscope frequency", gen: () => {
        const sq = pick([2, 4, 5, 8, 10]), tb = pick([0.1, 0.2, 0.5, 1, 2]), T = sq * tb / 1000, f = 1 / T;
        return Q(`On an oscilloscope one complete wave covers ${sq} squares. The timebase is ${n(tb)} ms per square. Calculate the frequency.`, f, "Hz",
          [`Period T = ${sq} × ${n(tb)} ms = ${n(sq * tb)} ms = ${n(T)} s`, "f = 1 ÷ T", `f = 1 ÷ ${n(T)} = ${n(sf(f, 4))} Hz`]);
      } },
    { title: "Pitch and loudness", gen: () => {
        const ch = pick([["the amplitude increases", "It gets louder", ["It gets higher pitched", "It gets quieter", "It gets lower pitched"]], ["the frequency increases", "It gets higher pitched", ["It gets louder", "It gets lower pitched", "It gets quieter"]],
          ["the amplitude decreases", "It gets quieter", ["It gets lower pitched", "It gets louder", "It gets higher pitched"]], ["the frequency decreases", "It gets lower pitched", ["It gets quieter", "It gets higher pitched", "It gets louder"]]]);
        return C(`A note is played into a microphone. If ${ch[0]}, what happens to the sound?`, [ch[1]].concat(ch[2]), ["Amplitude controls loudness; frequency controls pitch"]);
      } }
  ],
  cards: [
    { q: "What type of wave is sound?", a: "Longitudinal." },
    { q: "What is the range of human hearing?", a: "20 Hz to 20 000 Hz." },
    { q: "What does the pitch of a sound depend on?", a: "Its frequency." },
    { q: "What does the loudness of a sound depend on?", a: "Its amplitude." },
    { q: "How can you show a sound wave on a screen?", a: "Connect a microphone to an oscilloscope." },
    { q: "How do you find the frequency from an oscilloscope trace?", a: "Squares per wave × timebase = period T; then f = 1 ÷ T." },
    { q: "Describe the echo method for the speed of sound.", a: "Measure the distance to a wall; time the echo; speed = 2 × distance ÷ time." },
    { q: "What is the approximate speed of sound in air?", a: "330–340 m/s." }
  ],
  quiz: [
    { q: "Which frequency can humans hear?", options: ["5000 Hz", "5 Hz", "50 000 Hz", "500 000 Hz"], answer: 0, explain: "20–20 000 Hz." },
    { q: "A trace on an oscilloscope gets taller. The sound is…", options: ["louder", "higher pitched", "quieter", "lower pitched"], answer: 0, explain: "Bigger amplitude." },
    { type: "tf", q: "More waves on the oscilloscope screen means a higher pitch.", answer: true, explain: "Higher frequency." },
    { q: "Echo from a wall 85 m away returns after 0.5 s. Speed of sound?", options: ["340 m/s", "170 m/s", "42.5 m/s", "680 m/s"], answer: 0, explain: "170 ÷ 0.5." },
    { q: "Why time 20 claps rather than one echo?", options: ["Reduces the effect of reaction time", "Makes it louder", "Sound slows down", "It's quicker"], answer: 0, explain: "Timing errors are spread over many intervals." }
  ],
  exam: [
    { q: "Describe how to measure the speed of sound in air using echoes.", marks: 4,
      points: ["Stand a measured distance (e.g. 50 m) from a large wall, using a trundle wheel/tape", "Clap and time the interval until the echo (or clap in time with echoes and time 20 intervals)", "Distance travelled = 2 × distance to wall", "speed = distance ÷ time; repeat and average"],
      model: "Measure 50 m from a large wall with a trundle wheel. Clap and start a stopwatch, clapping again each time the echo returns; time 20 intervals. Divide to find the time for one. The sound travels 100 m in that time, so speed = 100 ÷ time. Repeat and average." },
    { q: "An oscilloscope shows one wave across 4 squares with a timebase of 0.5 ms per square. Calculate the frequency.", marks: 3,
      points: ["T = 4 × 0.5 = 2 ms = 0.002 s", "f = 1 ÷ T", "= 500 Hz"], model: "T = 4 × 0.5 ms = 2 ms = 0.002 s. f = 1 ÷ 0.002 = 500 Hz." }
  ],
  words: [
    { w: "oscilloscope", syl: "os-cil-lo-scope", say: "oss, ill, oh, skope", def: "Shows electrical signals as waves." },
    { w: "microphone", syl: "mi-cro-phone", say: "my, kruh, fone", def: "Turns sound into an electrical signal." },
    { w: "timebase", syl: "time-base", say: "time, base", def: "Time per square on an oscilloscope." },
    { w: "pitch", syl: "pitch", say: "pitch", def: "How high or low a note sounds." },
    { w: "echo", syl: "ech-o", say: "ek, oh", def: "A reflected sound." }
  ]
});

})(window.SUBJECT.parts[1].sections);
