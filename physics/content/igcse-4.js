/* Physics – Edexcel International GCSE (4PH1): Topics 6 Magnetism, 7 Radioactivity and 8 Astrophysics. */
(function (secs) {
const { ri, pick, shuffle, n, sf, Q, C, tri, plot, fn } = window.PX;
const G6 = "6 Magnetism and electromagnetism", G7 = "7 Radioactivity and particles", G8 = "8 Astrophysics";

/* ---------------------------------------------------------------- 6(b) magnetism */
secs.push({
  id: "ig-magnetism", code: "6(b)", group: G6, icon: "🧲", title: "Magnetism",
  notes: [
    { h: "Magnets and magnetic materials",
      list: ["Magnets **attract and repel other magnets** (like poles repel, unlike poles attract) and **attract magnetic substances** (iron, steel, nickel, cobalt).",
             "**Induced magnetism**: a magnetic material placed in a magnetic field becomes a magnet itself – that's why a magnet can pick up a chain of paper clips.",
             "**Magnetically hard** materials (e.g. **steel**) are hard to magnetise but keep their magnetism – used for **permanent magnets**.",
             "**Magnetically soft** materials (e.g. **iron**) magnetise easily but lose it easily – used in **electromagnets and transformer cores**."] },
    { h: "Magnetic field lines",
      diagram: "barMagnet",
      list: ["A **magnetic field line** shows the direction of the force on a north pole placed there. Lines point from **N to S**, never cross, and are closest where the field is strongest."] },
    { h: "Practical: plotting field patterns", badge: "Practical",
      list: ["Put a bar magnet on paper. Place a **plotting compass** near one pole, mark the end its needle points to, move the compass to that mark and repeat. Join the dots to make a field line; add arrows N → S.",
             "Repeat from different starting points. Iron filings sprinkled on paper over the magnet show the pattern quickly (but not direction).",
             "Do the same for **two magnets**, with opposite poles facing and like poles facing."] },
    { h: "Two magnets and uniform fields",
      diagram: "twoMagnets",
      p: ["Two **opposite poles** placed close together and facing each other make a **uniform field** between them: straight, parallel, equally spaced field lines."] }
  ],
  practice: [
    { title: "Hard or soft?", gen: () => {
        const U = [["permanent fridge magnets", "Magnetically hard (steel)"], ["the core of an electromagnet", "Magnetically soft (iron)"], ["a transformer core", "Magnetically soft (iron)"], ["a compass needle", "Magnetically hard (steel)"], ["a scrapyard crane magnet's core", "Magnetically soft (iron)"]];
        const [u, a] = pick(U);
        return C(`Which type of material should be used for **${u}**?`, [a, a.includes("hard") ? "Magnetically soft (iron)" : "Magnetically hard (steel)", "A non-magnetic metal (copper)"],
          [a.includes("hard") ? "It must keep its magnetism, so use a hard material like steel" : "It must lose its magnetism quickly when switched off, so use a soft material like iron"]);
      } },
    { title: "Attract or repel?", gen: () => {
        const [a, b, r] = pick([["north", "north", "They repel"], ["south", "south", "They repel"], ["north", "south", "They attract"], ["south", "north", "They attract"], ["north", "an unmagnetised iron nail", "They attract"], ["south", "an unmagnetised iron nail", "They attract"]]);
        return C(`The ${a} pole of a magnet is brought near ${b.includes("nail") ? b : "the " + b + " pole of another magnet"}. What happens?`, [r, r === "They repel" ? "They attract" : "They repel", "Nothing happens"],
          [b.includes("nail") ? "Magnetism is induced in the iron, so it is always attracted" : (a === b ? "Like poles repel" : "Unlike poles attract")]);
      } }
  ],
  cards: [
    { q: "Name four magnetic elements or alloys.", a: "Iron, steel, nickel, cobalt." },
    { q: "What is induced magnetism?", a: "Magnetism produced in a magnetic material when it is placed in a magnetic field." },
    { q: "Describe a magnetically hard material.", a: "Hard to magnetise but keeps its magnetism, e.g. steel. Used for permanent magnets." },
    { q: "Describe a magnetically soft material.", a: "Easily magnetised and easily loses it, e.g. iron. Used in electromagnets and transformers." },
    { q: "What does a magnetic field line show?", a: "The direction of the force on a north pole at that point." },
    { q: "Which way do field lines point?", a: "From north to south." },
    { q: "How do you plot a field with a compass?", a: "Mark where the needle points, move the compass to that mark, repeat, then join the dots." },
    { q: "How do you make a uniform magnetic field?", a: "Put opposite poles of two magnets close together, facing each other." }
  ],
  quiz: [
    { q: "Which is magnetically soft?", options: ["Iron", "Steel", "Copper", "Plastic"], answer: 0, explain: "Iron magnetises and demagnetises easily." },
    { type: "tf", q: "Magnetic field lines can cross.", answer: false, explain: "The field has one direction at each point." },
    { q: "Where is a bar magnet's field strongest?", options: ["At the poles", "In the middle of the side", "Far away", "Equal everywhere"], answer: 0, explain: "Field lines are closest there." },
    { q: "A uniform field has lines that are…", options: ["straight, parallel and evenly spaced", "curved", "circles", "crossing"], answer: 0, explain: "Same strength and direction everywhere." },
    { q: "Why does a magnet attract an unmagnetised iron nail?", options: ["Magnetism is induced in the nail", "The nail is charged", "Iron is always magnetic", "Gravity"], answer: 0, explain: "The nail becomes a temporary magnet." }
  ],
  exam: [
    { q: "Describe how to plot the magnetic field pattern around a bar magnet using a plotting compass.", marks: 4,
      points: ["Place magnet on paper and draw round it", "Put compass near one pole; mark the position the needle points to", "Move the compass so its tail is at the mark; repeat to build up a line", "Join the dots; repeat from other starting points; add arrows N to S"],
      model: "Place the magnet on a sheet of paper and draw round it. Put a plotting compass next to the north pole and mark a dot where the needle points. Move the compass so its tail is on the dot and mark again. Keep going until you reach the south pole, then join the dots into a line with an arrow from N to S. Repeat from other starting points." },
    { q: "Explain why the core of an electromagnet is made of iron rather than steel.", marks: 2,
      points: ["Iron is magnetically soft", "so it loses its magnetism when the current is switched off (steel would stay magnetised)"], model: "Iron is magnetically soft, so it magnetises strongly when the current is on but loses its magnetism when the current is switched off. Steel would stay magnetised." }
  ],
  words: [
    { w: "magnetism", syl: "mag-net-ism", say: "mag, nuh, tiz, um", def: "The force produced by magnets." },
    { w: "induced", syl: "in-duced", say: "in, dyoost", def: "Caused by something nearby." },
    { w: "permanent", syl: "per-ma-nent", say: "per, muh, nent", def: "Lasting; keeps its magnetism." },
    { w: "uniform", syl: "u-ni-form", say: "you, nih, form", def: "The same everywhere." },
    { w: "cobalt", syl: "co-balt", say: "koh, bolt", def: "A magnetic metal." }
  ]
});

/* ---------------------------------------------------------------- 6(c) electromagnetism */
secs.push({
  id: "ig-electromag", code: "6(c)", group: G6, icon: "🌀", title: "Electromagnetism and the motor effect",
  notes: [
    { h: "Fields from currents",
      list: ["An **electric current in a conductor produces a magnetic field around it**.", "Reverse the current and the field reverses."] },
    { h: "Electromagnets", badge: "Paper 2",
      diagram: "electromagnet",
      p: ["An electromagnet is a **coil of insulated wire** wrapped round a **soft iron core**. It is magnetic only while a current flows. Make it stronger with **more turns**, a **bigger current**, or an iron core."] },
    { h: "Field patterns", badge: "Paper 2",
      diagram: "wireSolenoid",
      list: ["**Straight wire**: concentric circles around the wire (direction from the right-hand grip rule: thumb = current, fingers curl = field).",
             "**Flat circular coil**: circles round each side, with the field through the middle of the coil straight and strongest.", "**Solenoid**: like a bar magnet outside; strong, **uniform** field inside."] },
    { h: "The motor effect",
      list: ["A **current-carrying wire in a magnetic field** feels a **force** (as long as it isn't parallel to the field). The two fields interact.",
             "**Fleming's left-hand rule**: thuMb = Motion (force), First finger = Field (N → S), seCond finger = Current (+ → −).",
             "The force is bigger with a **bigger current** or a **stronger field**. Reversing either the current or the field **reverses the force**.",
             "**Paper 2**: a **charged particle moving** in a magnetic field also feels a force (unless it moves parallel to the field)."],
      diagram: "flemingLeft" },
    { h: "Motors and loudspeakers",
      diagram: "motor",
      list: ["**d.c. motor**: current in the coil → forces in opposite directions on each side → the coil turns. A **split-ring commutator** reverses the current every half turn so it keeps turning the same way.",
             "Faster motor: more current, more turns, stronger magnet.",
             "**Loudspeaker**: an a.c. current in a coil sits in a magnet's field; the force keeps changing direction, so the coil and cone **vibrate**, making sound waves."] }
  ],
  practice: [
    { title: "What changes the force?", gen: () => {
        const S = [["the current is reversed", "The force reverses direction"], ["the magnet's poles are swapped", "The force reverses direction"], ["both the current and the field are reversed", "The force stays in the same direction"],
          ["the current is increased", "The force gets bigger"], ["a stronger magnet is used", "The force gets bigger"], ["the wire is turned to lie parallel to the field", "There is no force"]];
        const k = ri(0, S.length - 1), opts = ["The force reverses direction", "The force gets bigger", "The force stays in the same direction", "There is no force"];
        return C(`A current-carrying wire sits at right angles to a magnetic field and feels a force. What happens if **${S[k][0]}**?`, [S[k][1]].concat(opts.filter(o => o !== S[k][1])),
          ["Force size depends on the current and field strength; its direction depends on the directions of both (left-hand rule)"]);
      } },
    { title: "Left-hand rule", gen: () => {
        const D = [["from left to right", "into the page", "upwards"], ["from left to right", "out of the page", "downwards"], ["from right to left", "into the page", "downwards"], ["from right to left", "out of the page", "upwards"]];
        const [f, c, a] = pick(D);
        return C(`A magnetic field points **${f}** across the page. A wire carries current **${c}**. Which way is the force on the wire?`, [a, a === "upwards" ? "downwards" : "upwards", "left", "right"],
          ["Fleming's left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion", `First finger ${f.replace("from ", "")}, second finger ${c}`, `Thumb points ${a}`]);
      } }
  ],
  cards: [
    { q: "What does a current in a wire produce?", a: "A magnetic field around the wire." },
    { q: "Describe the field around a straight wire.", a: "Concentric circles centred on the wire." },
    { q: "Describe the field of a solenoid.", a: "Like a bar magnet outside; strong and uniform inside." },
    { q: "How is an electromagnet made?", a: "A coil of insulated wire wrapped around a soft iron core, connected to a supply." },
    { q: "What is the motor effect?", a: "A current-carrying wire in a magnetic field experiences a force." },
    { q: "State Fleming's left-hand rule.", a: "Thumb = motion (force), first finger = field (N→S), second finger = current." },
    { q: "Name two ways to increase the force on a wire in a field.", a: "Increase the current; use a stronger magnet." },
    { q: "What does the split-ring commutator do in a motor?", a: "Reverses the current every half turn so the coil keeps turning the same way." },
    { q: "How does a loudspeaker make sound?", a: "Alternating current in a coil in a magnetic field gives a changing force, so the coil and cone vibrate." },
    { q: "When does a moving charged particle feel a force in a magnetic field?", a: "When it is not moving parallel to the field." }
  ],
  quiz: [
    { q: "Reversing the current in a motor makes it…", options: ["turn the other way", "stop", "turn faster", "turn the same way"], answer: 0, explain: "The force reverses." },
    { type: "tf", q: "A wire parallel to a magnetic field feels the biggest force.", answer: false, explain: "Parallel means no force; perpendicular gives the biggest." },
    { q: "In Fleming's left-hand rule, the first finger shows…", options: ["the field", "the current", "the force", "the voltage"], answer: 0, explain: "First = Field." },
    { q: "What is inside a loudspeaker?", options: ["A coil and a permanent magnet", "A transformer", "A diode and battery", "A thermistor"], answer: 0, explain: "The motor effect makes the coil vibrate." },
    { q: "Which makes a d.c. motor spin faster?", options: ["More current", "Fewer turns", "Weaker magnet", "Reversing the battery"], answer: 0, explain: "Bigger force." },
    { type: "match", q: "Match the conductor to its field shape.", pairs: [["straight wire", "concentric circles"], ["solenoid", "like a bar magnet"], ["inside a solenoid", "uniform"]], explain: "Spec 6.10P patterns." }
  ],
  exam: [
    { q: "Explain how a simple d.c. motor works.", marks: 5,
      points: ["Current flows through the coil in a magnetic field", "Each side of the coil feels a force (motor effect)", "Forces are in opposite directions on the two sides, making a turning effect", "Split-ring commutator reverses the current every half turn", "so the coil keeps rotating in the same direction"],
      model: "Current flows through the coil, which sits in a magnetic field. By the motor effect each side of the coil feels a force; because the current goes opposite ways in the two sides, the forces are opposite – one up, one down – so the coil turns. Every half turn the split-ring commutator reverses the current in the coil, so the forces keep turning it the same way." },
    { q: "Describe how a loudspeaker produces sound.", marks: 3,
      points: ["Alternating current flows in a coil attached to a cone, in a permanent magnet's field", "Force on the coil keeps changing direction (motor effect)", "Coil and cone vibrate, producing pressure waves in the air"],
      model: "An alternating current flows through a coil attached to the cone. The coil is in the field of a permanent magnet, so it feels a force that changes direction as the current changes. The coil and cone vibrate back and forth, pushing the air and making sound waves." }
  ],
  words: [
    { w: "solenoid", syl: "so-le-noid", say: "sol, uh, noyd", def: "A long coil of wire." },
    { w: "commutator", syl: "com-mu-ta-tor", say: "kom, you, tay, ter", def: "Split ring that reverses current in a motor." },
    { w: "electromagnet", syl: "e-lec-tro-mag-net", say: "ih, lek, tro, mag, net", def: "A magnet made by a current." },
    { w: "loudspeaker", syl: "loud-speak-er", say: "lowd, spee, ker", def: "Turns electrical signals into sound." },
    { w: "concentric", syl: "con-cen-tric", say: "kon, sen, trick", def: "Circles sharing the same centre." }
  ]
});

/* ---------------------------------------------------------------- 6(d) induction */
secs.push({
  id: "ig-induction", code: "6(d)", group: G6, icon: "⚙️", title: "Electromagnetic induction and transformers",
  notes: [
    { h: "Inducing a voltage",
      list: ["A **voltage is induced** in a conductor when it **moves through a magnetic field** (cutting field lines) or when the **magnetic field through it changes**.",
             "If the conductor is part of a complete circuit, a current flows.", "Bigger induced voltage: move **faster**, use a **stronger magnet**, use **more turns** of wire on the coil.",
             "Reverse the direction of movement (or the magnet) and the induced voltage reverses."] },
    { h: "Generators",
      list: ["Rotating a **magnet inside a coil** (like a bike dynamo), or a **coil inside a magnetic field**, induces an **alternating** voltage.",
             "Bigger voltage: rotate **faster**, **stronger** magnet, **more turns**, (bigger coil area). Faster rotation also increases the frequency."] },
    { h: "Transformers", badge: "Paper 2",
      diagram: "transformer",
      list: ["Two coils (**primary** and **secondary**) wound on a **soft iron core**.", "a.c. in the primary → changing magnetic field in the core → changing field through the secondary → **alternating voltage induced** in the secondary.",
             "Transformers **only work with a.c.** – d.c. gives a steady field, so nothing is induced.",
             "**Step-up**: more turns on the secondary → bigger output voltage. **Step-down**: fewer turns on the secondary → smaller voltage."],
      eq: "input (primary) voltage ÷ output (secondary) voltage = primary turns ÷ secondary turns" },
    { h: "Power and the National Grid", badge: "Paper 2",
      eq: "input power = output power (100% efficient)    Vₚ × Iₚ = Vₛ × Iₛ",
      diagram: "nationalGrid",
      list: ["Stepping **up** the voltage steps **down** the current by the same factor.", "Power stations use **step-up** transformers to transmit at very high voltage, so the **current is low**.",
             "Low current means **less heating of the cables**, so **less energy is wasted**. **Step-down** transformers near homes bring the voltage down to a safe 230 V."] }
  ],
  practice: [
    { title: "Turns ratio", gen: () => {
        const Np = pick([50, 100, 200, 400, 500, 1000, 2000]), r = pick([2, 4, 5, 10, 20, 0.5, 0.25, 0.1, 0.05]), Ns = Np * r, Vp = pick([12, 24, 230, 240]), Vs = Vp * r, k = ri(0, 2);
        if (k === 0) return Q(`A transformer has ${n(Np)} turns on the primary and ${n(Ns)} on the secondary. The input is ${Vp} V a.c. Calculate the output voltage.`, Vs, "V",
          ["Vₚ ÷ Vₛ = Nₚ ÷ Nₛ, so Vₛ = Vₚ × Nₛ ÷ Nₚ", `Vₛ = ${Vp} × ${n(Ns)} ÷ ${n(Np)}`, `Vₛ = ${n(Vs)} V`]);
        if (k === 1) return Q(`A transformer changes ${Vp} V to ${n(Vs)} V. It has ${n(Np)} primary turns. How many secondary turns does it have?`, Ns, "turns",
          ["Nₛ = Nₚ × Vₛ ÷ Vₚ", `Nₛ = ${n(Np)} × ${n(Vs)} ÷ ${Vp}`, `Nₛ = ${n(Ns)}`]);
        return Q(`A transformer changes ${Vp} V to ${n(Vs)} V. It has ${n(Ns)} secondary turns. How many primary turns does it have?`, Np, "turns",
          ["Nₚ = Nₛ × Vₚ ÷ Vₛ", `Nₚ = ${n(Ns)} × ${Vp} ÷ ${n(Vs)}`, `Nₚ = ${n(Np)}`]);
      } },
    { title: "Vₚ × Iₚ = Vₛ × Iₛ", gen: () => {
        const Vp = pick([230, 240, 25000]), Vs = Vp === 25000 ? pick([400000, 275000]) : pick([12, 6, 24, 115]), Is = Vp === 25000 ? pick([50, 100, 200]) : pick([0.5, 1, 2, 2.5, 4]), P = Vs * Is, Ip = P / Vp;
        return Q(`A 100% efficient transformer changes ${n(Vp)} V to ${n(Vs)} V. The output current is ${n(Is)} A. Calculate the input current.`, Ip, "A",
          ["Vₚ × Iₚ = Vₛ × Iₛ", `${n(Vp)} × Iₚ = ${n(Vs)} × ${n(Is)} = ${n(P)} W`, `Iₚ = ${n(P)} ÷ ${n(Vp)} = ${n(sf(Ip, 3))} A`]);
      } },
    { title: "Step-up or step-down?", gen: () => {
        const Np = pick([100, 200, 500, 1000]), Ns = pick([50, 20, 2000, 5000, 400].filter(x => x !== Np)), up = Ns > Np;
        return C(`A transformer has ${Np} primary turns and ${Ns} secondary turns. What type is it?`, [up ? "Step-up" : "Step-down", up ? "Step-down" : "Step-up", "Neither – it only works on d.c."],
          [up ? "More turns on the secondary, so the voltage goes up" : "Fewer turns on the secondary, so the voltage goes down"]);
      } }
  ],
  cards: [
    { q: "How can a voltage be induced in a wire?", a: "Move the wire through a magnetic field, or change the magnetic field through it." },
    { q: "Give three ways to increase an induced voltage.", a: "Move faster, use a stronger magnet, use more turns of wire." },
    { q: "Describe how a generator produces electricity.", a: "A magnet rotates in a coil (or a coil in a field), so the field through the coil changes and an alternating voltage is induced." },
    { q: "Describe the structure of a transformer.", a: "Primary and secondary coils of wire wound on a soft iron core." },
    { q: "Why do transformers only work with a.c.?", a: "Only a changing current gives a changing magnetic field, which is needed to induce a voltage." },
    { q: "State the transformer turns equation.", a: "Vₚ ÷ Vₛ = Nₚ ÷ Nₛ" },
    { q: "State the transformer power equation.", a: "Vₚ × Iₚ = Vₛ × Iₛ (100% efficient)" },
    { q: "Why is electricity transmitted at high voltage?", a: "High voltage means low current, so less energy is wasted heating the cables." },
    { q: "What does a step-down transformer do?", a: "Reduces the voltage (fewer turns on the secondary)." }
  ],
  quiz: [
    { q: "A transformer has 100 primary and 2000 secondary turns. 12 V in. Output?", options: ["240 V", "0.6 V", "12 V", "24 000 V"], answer: 0, explain: "12 × 20." },
    { type: "tf", q: "A transformer works with a battery.", answer: false, explain: "Batteries give d.c.; no changing field." },
    { q: "Which does NOT increase the voltage from a generator?", options: ["Using fewer turns", "Spinning faster", "A stronger magnet", "More turns"], answer: 0, explain: "Fewer turns reduces it." },
    { q: "Stepping the voltage up by 10 times makes the current…", options: ["10 times smaller", "10 times bigger", "the same", "100 times smaller"], answer: 0, explain: "Power in = power out." },
    { q: "Why is the core made of iron?", options: ["It is magnetically soft and carries the changing field", "It conducts electricity", "It's cheap and heavy", "It insulates the coils"], answer: 0, explain: "It links the field to the secondary." },
    { type: "match", q: "Match each part of the National Grid.", pairs: [["step-up transformer", "next to the power station"], ["transmission cables", "very high voltage, low current"], ["step-down transformer", "near homes"]], explain: "High voltage reduces losses." }
  ],
  exam: [
    { q: "Explain how a transformer changes the size of an alternating voltage.", marks: 4,
      points: ["Alternating current in the primary coil", "produces a changing magnetic field in the iron core", "The changing field passes through the secondary coil", "inducing an alternating voltage; the size depends on the turns ratio"],
      model: "An alternating current in the primary coil creates a constantly changing magnetic field in the iron core. This changing field passes through the secondary coil and induces an alternating voltage in it. If the secondary has more turns than the primary the voltage is stepped up; fewer turns steps it down." },
    { q: "Explain why the National Grid transmits electricity at very high voltages.", marks: 3,
      points: ["Step-up transformers increase voltage and reduce current (P = VI)", "Lower current means less heating in the cables", "So less energy is wasted / transmission is more efficient"],
      model: "For the same power, increasing the voltage reduces the current. A lower current produces less heating in the transmission cables, so less energy is wasted and transmission is more efficient." },
    { q: "A transformer steps 230 V down to 11.5 V. The primary coil has 2000 turns. Calculate the number of secondary turns.", marks: 2,
      points: ["Nₛ = Nₚ × Vₛ ÷ Vₚ", "2000 × 11.5 ÷ 230 = 100 turns"], model: "Nₛ = 2000 × 11.5 ÷ 230 = 100 turns." }
  ],
  words: [
    { w: "induction", syl: "in-duc-tion", say: "in, duk, shun", def: "Producing a voltage with a changing magnetic field." },
    { w: "transformer", syl: "trans-form-er", say: "tranz, for, mer", def: "Changes the size of an a.c. voltage." },
    { w: "primary", syl: "pri-ma-ry", say: "pry, muh, ree", def: "The input coil." },
    { w: "secondary", syl: "sec-on-da-ry", say: "sek, un, dree", def: "The output coil." },
    { w: "transmission", syl: "trans-mis-sion", say: "tranz, mish, un", def: "Sending electricity over long distances." }
  ]
});

/* ---------------------------------------------------------------- 7(b) atoms and radiation */
const EL = [["hydrogen-3", "H", 1, 3], ["carbon-14", "C", 6, 14], ["potassium-40", "K", 19, 40], ["cobalt-60", "Co", 27, 60], ["strontium-90", "Sr", 38, 90], ["iodine-131", "I", 53, 131], ["radium-226", "Ra", 88, 226], ["uranium-238", "U", 92, 238], ["americium-241", "Am", 95, 241], ["polonium-210", "Po", 84, 210], ["thorium-232", "Th", 90, 232]];
secs.push({
  id: "ig-atoms", code: "7(b)", group: G7, icon: "☢️", title: "Atoms and nuclear radiation",
  notes: [
    { h: "Atoms and isotopes",
      list: ["An atom has a tiny **nucleus** of **protons** (+) and **neutrons** (no charge), with **electrons** (−) orbiting outside.",
             "**Atomic (proton) number Z**: the number of protons. **Mass (nucleon) number A**: protons + neutrons.",
             "Written as a symbol with A on top and Z below, e.g. **¹⁴₆C**: carbon-14 has 6 protons and 14 − 6 = **8 neutrons**.",
             "**Isotopes**: atoms of the same element (same number of protons) with **different numbers of neutrons**."] },
    { h: "Three types of radiation",
      p: ["Unstable nuclei give out **ionising radiation** in a **random** process – you can't predict when a particular nucleus will decay."],
      table: { head: ["", "Alpha (α)", "Beta (β⁻)", "Gamma (γ)"], rows: [["What it is", "2 protons + 2 neutrons (a helium nucleus)", "a fast electron from the nucleus", "an electromagnetic wave"], ["Charge", "+2", "−1", "0"],
        ["Ionising", "strongly", "moderately", "weakly"], ["Stopped by", "paper / a few cm of air", "a few mm of aluminium", "reduced by thick lead or concrete"]] } },
    { h: "Practical: penetration", badge: "Practical",
      diagram: "penetration",
      list: ["Measure the **background count** first. Put a Geiger–Müller tube near a source and record the count rate with no absorber, then with paper, aluminium and lead between them. Subtract background.",
             "Use tongs, keep sources in lead boxes and short exposure times – or use a **simulation**."] },
    { h: "Nuclear equations",
      list: ["**Alpha**: A goes down by **4**, Z goes down by **2**. ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂α",
             "**Beta**: a neutron turns into a proton and an electron. A **stays the same**, Z goes **up by 1**. ¹⁴₆C → ¹⁴₇N + ⁰₋₁β",
             "**Gamma**: no change to A or Z – the nucleus just loses energy.", "**Neutron emission**: A goes down by 1, Z unchanged.",
             "To balance: the top numbers add up the same on both sides, and so do the bottom numbers."] },
    { h: "Detecting radiation and background",
      list: ["Detectors: **photographic film** (darkens) and the **Geiger–Müller tube** with a counter.",
             "**Background radiation** is always around us. Sources: **radon gas** from rocks, **cosmic rays** from space, rocks and buildings, food and drink, medical X-rays and nuclear power/weapons tests."] }
  ],
  practice: [
    { title: "Protons and neutrons", gen: () => {
        const [name, sym, Z, A] = pick(EL), k = ri(0, 1);
        return k ? Q(`${name} (symbol ${sym}) has a mass number of ${A} and an atomic number of ${Z}. How many neutrons are in its nucleus?`, A - Z, "neutrons",
          ["neutrons = mass number − atomic number", `= ${A} − ${Z} = ${A - Z}`])
          : Q(`A nucleus of ${name} has ${Z} protons and ${A - Z} neutrons. What is its mass number?`, A, "", ["mass number = protons + neutrons", `= ${Z} + ${A - Z} = ${A}`]);
      } },
    { title: "Decay: new mass number", gen: () => {
        const [name, sym, Z, A] = pick(EL.filter(e => e[2] > 2)), t = pick(["alpha", "beta", "gamma", "neutron"]);
        const nA = t === "alpha" ? A - 4 : t === "neutron" ? A - 1 : A;
        return Q(`${name} (A = ${A}, Z = ${Z}) emits ${t === "gamma" ? "a gamma ray" : t === "alpha" ? "an alpha particle" : "a " + t + (t === "beta" ? " particle" : "")}. What is the mass number of the new nucleus?`, nA, "",
          [t === "alpha" ? "Alpha: mass number down by 4" : t === "beta" ? "Beta: a neutron becomes a proton; mass number unchanged" : t === "gamma" ? "Gamma: no change" : "Neutron emitted: mass number down by 1", `New mass number = ${nA}`]);
      } },
    { title: "Decay: new atomic number", gen: () => {
        const [name, sym, Z, A] = pick(EL.filter(e => e[2] > 2)), t = pick(["alpha", "beta", "gamma"]), nZ = t === "alpha" ? Z - 2 : t === "beta" ? Z + 1 : Z;
        return Q(`${name} (A = ${A}, Z = ${Z}) emits ${t === "alpha" ? "an alpha particle" : t === "beta" ? "a beta particle" : "a gamma ray"}. What is the atomic number of the new nucleus?`, nZ, "",
          [t === "alpha" ? "Alpha: loses 2 protons, so Z goes down by 2" : t === "beta" ? "Beta: a neutron becomes a proton, so Z goes up by 1" : "Gamma: no change to Z", `New atomic number = ${nZ}`]);
      } },
    { title: "Which radiation?", gen: () => {
        const R = [["is stopped by a sheet of paper", "Alpha"], ["is a high-energy electromagnetic wave", "Gamma"], ["is a fast-moving electron", "Beta"], ["is the most strongly ionising", "Alpha"], ["passes through aluminium but is reduced by thick lead", "Gamma"],
          ["is stopped by a few millimetres of aluminium", "Beta"], ["has a charge of +2", "Alpha"], ["has no charge and no mass", "Gamma"], ["makes the atomic number go up by 1", "Beta"]], [t, a] = pick(R);
        return C(`Which type of radiation **${t}**?`, [a].concat(["Alpha", "Beta", "Gamma"].filter(x => x !== a)), [`${a} ${t}`]);
      } }
  ],
  cards: [
    { q: "What is the atomic number?", a: "The number of protons in the nucleus." },
    { q: "What is the mass number?", a: "The number of protons + neutrons." },
    { q: "What is an isotope?", a: "An atom of the same element with a different number of neutrons." },
    { q: "What is an alpha particle?", a: "2 protons and 2 neutrons (a helium nucleus)." },
    { q: "What is a beta particle?", a: "A fast electron emitted from the nucleus." },
    { q: "What is gamma radiation?", a: "A high-energy electromagnetic wave from the nucleus." },
    { q: "Which radiation is most ionising? Least?", a: "Alpha most; gamma least." },
    { q: "What stops alpha, beta and gamma?", a: "Alpha: paper. Beta: a few mm of aluminium. Gamma: reduced by thick lead/concrete." },
    { q: "What happens to A and Z in alpha decay?", a: "A decreases by 4, Z decreases by 2." },
    { q: "What happens to A and Z in beta decay?", a: "A stays the same, Z increases by 1." },
    { q: "Name two radiation detectors.", a: "Geiger–Müller tube; photographic film." },
    { q: "Name three sources of background radiation.", a: "Radon gas, cosmic rays, rocks/buildings, food, medical X-rays." }
  ],
  quiz: [
    { q: "How many neutrons in ²³⁸₉₂U?", options: ["146", "92", "238", "330"], answer: 0, explain: "238 − 92." },
    { q: "Radium-226 (Z = 88) emits an alpha particle. The new nucleus has…", options: ["A = 222, Z = 86", "A = 226, Z = 89", "A = 222, Z = 88", "A = 224, Z = 86"], answer: 0, explain: "A − 4, Z − 2." },
    { type: "tf", q: "Radioactive decay is random.", answer: true, explain: "You can't predict when one nucleus will decay." },
    { q: "Which radiation is an electromagnetic wave?", options: ["Gamma", "Alpha", "Beta", "Neutron"], answer: 0, explain: "No mass, no charge." },
    { q: "Which is the biggest source of background radiation in the UK?", options: ["Radon gas", "Nuclear power", "Mobile phones", "Microwaves"], answer: 0, explain: "From rocks like granite." },
    { type: "match", q: "Match each radiation to what stops it.", pairs: [["alpha", "paper"], ["beta", "aluminium"], ["gamma", "thick lead"]], explain: "Penetration increases α < β < γ." },
    { q: "In beta decay, what changes inside the nucleus?", options: ["A neutron becomes a proton", "A proton becomes a neutron", "Two protons leave", "Nothing"], answer: 0, explain: "And an electron is emitted." }
  ],
  exam: [
    { q: "Compare alpha, beta and gamma radiation in terms of their nature, ionising ability and penetration.", marks: 6,
      points: ["Alpha: helium nucleus (2p + 2n), charge +2", "Alpha: strongly ionising, stopped by paper/few cm air", "Beta: fast electron, charge −1", "Beta: moderately ionising, stopped by a few mm aluminium", "Gamma: EM wave, no charge", "Gamma: weakly ionising, very penetrating, reduced by thick lead"],
      model: "Alpha particles are helium nuclei (two protons and two neutrons, charge +2); they are the most ionising but least penetrating – stopped by paper. Beta particles are fast electrons (charge −1); moderately ionising and stopped by a few mm of aluminium. Gamma rays are electromagnetic waves with no charge; weakly ionising but very penetrating, only reduced by thick lead or concrete." },
    { q: "Carbon-14 (A = 14, Z = 6) decays by beta emission into nitrogen. Write the nuclear equation.", marks: 3,
      points: ["¹⁴₆C → ¹⁴₇N + ⁰₋₁β", "Mass numbers balance: 14 = 14 + 0", "Atomic numbers balance: 6 = 7 + (−1)"], model: "¹⁴₆C → ¹⁴₇N + ⁰₋₁β. Top: 14 = 14 + 0. Bottom: 6 = 7 − 1." },
    { q: "Describe how to investigate which type of radiation a source emits.", marks: 4,
      points: ["Measure background count rate first", "Measure count rate with source near GM tube", "Insert paper, then aluminium, then lead; record count each time", "Big drop with paper = alpha; with aluminium = beta; only lead reduces it = gamma"],
      model: "Measure the background count with a Geiger–Müller tube. Then place the source near the tube and record the count rate. Put paper between them, then aluminium, then lead, recording the count rate each time (minus background). If paper stops most of it, it is alpha; if aluminium does, beta; if only lead reduces it, gamma." }
  ],
  words: [
    { w: "isotope", syl: "i-so-tope", say: "eye, suh, tope", def: "Same element, different number of neutrons." },
    { w: "ionising", syl: "i-on-is-ing", say: "eye, uh, nye, zing", def: "Knocking electrons off atoms." },
    { w: "nucleon", syl: "nu-cle-on", say: "nyoo, klee, on", def: "A proton or neutron." },
    { w: "Geiger–Müller", syl: "Gei-ger Mül-ler", say: "guy, ger, mew, ler", def: "Tube that detects radiation." },
    { w: "radon", syl: "ra-don", say: "ray, don", def: "Radioactive gas from rocks." }
  ]
});

/* ---------------------------------------------------------------- 7(b) half-life and uses */
secs.push({
  id: "ig-halflife", code: "7(b)", group: G7, icon: "⏳", title: "Half-life, uses and dangers",
  notes: [
    { h: "Activity and half-life",
      diagram: "halfLife",
      list: ["**Activity** is the number of nuclei that decay each second, measured in **becquerels (Bq)**. It falls over time.",
             "**Half-life**: the time taken for **half the unstable nuclei** in a sample to decay – or for the **activity (count rate) to halve**.",
             "Different isotopes have very different half-lives: from fractions of a second to billions of years.",
             "From a graph: find the time for the activity to fall from any value to half of it."] },
    { h: "Half-life calculations",
      list: ["After 1 half-life: ½ left. After 2: ¼. After 3: ⅛. After n half-lives: (½)ⁿ.", "**Number of half-lives = time ÷ half-life.**",
             "Example: 800 Bq with a half-life of 2 h. After 6 h (3 half-lives): 800 → 400 → 200 → 100 Bq."],
      tip: "Remember to subtract the background count before working out half-life from real data." },
    { h: "Uses of radioactivity",
      table: { head: ["Use", "How it works"], rows: [["**Medical tracers**", "a gamma emitter with a short half-life is injected or swallowed; detected outside the body"], ["**Radiotherapy**", "gamma rays aimed at a tumour to kill cancer cells"],
        ["**Sterilising**", "gamma rays kill bacteria on food and medical equipment"], ["**Thickness gauges**", "beta passes through paper/foil; the count rate shows the thickness"],
        ["**Smoke alarms**", "alpha ionises air so a small current flows; smoke blocks it and the alarm sounds"], ["**Leak detection**", "a tracer in a pipe; the count rises at the leak"], ["**Dating**", "carbon-14 in once-living things"]] } },
    { h: "Dangers and safety",
      list: ["Ionising radiation can **damage cells and tissue** and cause **mutations** in DNA, which can lead to cancer.",
             "**Irradiation**: being exposed to radiation from a source outside you. It stops when the source is removed. You don't become radioactive.",
             "**Contamination**: radioactive material gets **on or inside** you, so you keep being exposed. Alpha sources are most dangerous **inside** the body.",
             "Radioactive **waste** stays dangerous for a long time: it is sealed in containers and buried deep underground; low-level waste is diluted or compacted. Safety: tongs, lead aprons, shielding, minimum time, maximum distance."] }
  ],
  practice: [
    { title: "Activity after some half-lives", gen: () => {
        const A0 = pick([400, 640, 800, 1200, 1600, 3200, 4000, 6400]), h = pick([2, 3, 5, 6, 8, 10, 15, 30]), k = pick([1, 2, 3, 4]), u = pick(["minutes", "hours", "days", "years"]), A = A0 / Math.pow(2, k);
        return Q(`A source has an activity of ${n(A0)} Bq and a half-life of ${h} ${u}. What is its activity after ${h * k} ${u}?`, A, "Bq",
          [`Number of half-lives = ${h * k} ÷ ${h} = ${k}`, `Halve ${k} time${k > 1 ? "s" : ""}: ${[...Array(k + 1)].map((_, i) => n(A0 / Math.pow(2, i))).join(" → ")}`, `Activity = ${n(A)} Bq`]);
      } },
    { title: "Finding the half-life", gen: () => {
        const A0 = pick([800, 960, 1200, 1600, 2400, 3200]), h = pick([2, 3, 4, 5, 6, 8, 12]), k = pick([2, 3, 4]), A = A0 / Math.pow(2, k);
        return Q(`The activity of a sample falls from ${n(A0)} Bq to ${n(A)} Bq in ${h * k} hours. What is its half-life?`, h, "hours",
          [`${[...Array(k + 1)].map((_, i) => n(A0 / Math.pow(2, i))).join(" → ")}: that's ${k} half-lives`, `Half-life = ${h * k} ÷ ${k} = ${h} hours`]);
      } },
    { title: "Half-life from a graph", gen: () => {
        const A0 = pick([400, 600, 800, 1000]), h = pick([2, 3, 4, 5, 6]), T = h * 4;
        const svg = plot({ aria: "Graph of activity against time, halving at a steady rate", xr: [0, T], yr: [0, A0], xt: [...Array(T / h + 1)].map((_, i) => i * h), yt: [0, A0 / 4, A0 / 2, A0 * 3 / 4, A0], grid: 1,
          xlab: "time (hours)", ylab: "activity (Bq)", lines: [{ p: fn(t => A0 * Math.pow(0.5, t / h), 0, T), c: "#8E44AD" }] });
        return Q("Use the graph to find the half-life of this source.", h, "hours",
          [`Start at ${A0} Bq; half of that is ${A0 / 2} Bq`, `Read across from ${A0 / 2} Bq to the curve, then down: ${h} hours`, `Check: ${A0 / 2} → ${A0 / 4} also takes ${h} hours`], { svg });
      } },
    { title: "Fraction left", gen: () => {
        const k = pick([1, 2, 3, 4, 5]), h = pick([5, 8, 10, 20, 30]), frac = 1 / Math.pow(2, k);
        return Q(`An isotope has a half-life of ${h} years. What fraction of the original nuclei is left after ${h * k} years? Give your answer as a decimal.`, frac, "",
          [`${h * k} ÷ ${h} = ${k} half-lives`, `(½)^${k} = 1/${Math.pow(2, k)}`, `= ${n(frac)}`], { tol: 0.002 });
      } }
  ],
  cards: [
    { q: "What is activity, and its unit?", a: "The number of decays per second; becquerel (Bq)." },
    { q: "Define half-life.", a: "The time taken for half the unstable nuclei in a sample to decay (or for the activity to halve)." },
    { q: "What fraction is left after 3 half-lives?", a: "⅛" },
    { q: "Why is a gamma emitter with a short half-life used as a medical tracer?", a: "Gamma passes out of the body to be detected and is weakly ionising; short half-life means it doesn't stay active in the body for long." },
    { q: "Why does a smoke alarm use alpha?", a: "Alpha strongly ionises the air (allowing a current) and is easily blocked by smoke; it can't escape the alarm." },
    { q: "Why does a paper thickness gauge use beta?", a: "Alpha would be stopped by the paper and gamma would pass straight through whatever the thickness." },
    { q: "What is irradiation?", a: "Exposure to radiation from an outside source. It stops when the source is removed." },
    { q: "What is contamination?", a: "Radioactive material getting onto or into an object or person." },
    { q: "Why is alpha most dangerous inside the body?", a: "It is the most ionising, so it does a lot of damage to nearby cells." },
    { q: "How is high-level radioactive waste disposed of?", a: "Sealed in containers and stored or buried deep underground for a very long time." }
  ],
  quiz: [
    { q: "A source of 1600 Bq has a half-life of 3 days. Activity after 9 days?", options: ["200 Bq", "400 Bq", "533 Bq", "100 Bq"], answer: 0, explain: "3 half-lives: 1600 → 800 → 400 → 200." },
    { q: "Which radiation is used to sterilise surgical instruments?", options: ["Gamma", "Alpha", "Beta", "Infrared"], answer: 0, explain: "It penetrates packaging." },
    { type: "tf", q: "An irradiated apple becomes radioactive.", answer: false, explain: "Irradiation doesn't make things radioactive." },
    { q: "A count falls from 120 to 30 counts/min in 10 min. Half-life?", options: ["5 min", "10 min", "2.5 min", "20 min"], answer: 0, explain: "120 → 60 → 30 is 2 half-lives." },
    { q: "Which is NOT a way to reduce exposure to radiation?", options: ["Holding the source in your hand", "Using tongs", "Lead shielding", "Keeping exposure time short"], answer: 0, explain: "Keep your distance." },
    { type: "match", q: "Match each use to its radiation.", pairs: [["smoke alarm", "alpha"], ["paper thickness gauge", "beta"], ["radiotherapy", "gamma"], ["medical tracer", "gamma"]], explain: "Choose by penetration." }
  ],
  exam: [
    { q: "Explain the difference between contamination and irradiation.", marks: 2,
      points: ["Irradiation: exposure to radiation from an outside source; stops when you move away", "Contamination: radioactive material gets on/inside you, so exposure continues"],
      model: "Irradiation is being exposed to radiation from a source outside the body; it stops when the source is removed. Contamination is when radioactive atoms get onto or into the body, so you keep being exposed." },
    { q: "Explain why a radioactive tracer for medical use should emit gamma rays and have a short half-life.", marks: 4,
      points: ["Gamma passes out of the body", "so it can be detected outside", "Gamma is weakly ionising, so less cell damage", "Short half-life: activity falls quickly, so the patient isn't exposed for long (but long enough to do the test)"],
      model: "Gamma rays can pass out of the body and be detected by a camera outside, and they are weakly ionising, so they cause less damage. A short half-life means the activity drops quickly after the scan, limiting the dose, though it must be long enough for the test to be done." }
  ],
  words: [
    { w: "becquerel", syl: "bec-que-rel", say: "bek, uh, rel", def: "Unit of activity: 1 decay per second." },
    { w: "half-life", syl: "half-life", say: "harf, life", def: "Time for half the nuclei to decay." },
    { w: "irradiation", syl: "ir-ra-di-a-tion", say: "ih, ray, dee, ay, shun", def: "Exposure to radiation from outside." },
    { w: "contamination", syl: "con-tam-i-na-tion", say: "kun, tam, ih, nay, shun", def: "Radioactive material on or inside something." },
    { w: "radiotherapy", syl: "ra-di-o-ther-a-py", say: "ray, dee, oh, therr, uh, pee", def: "Treating cancer with radiation." }
  ]
});

/* ---------------------------------------------------------------- 7(c) fission and fusion */
secs.push({
  id: "ig-nuclear", code: "7(c)", group: G7, icon: "⚛️", title: "Fission and fusion",
  notes: [
    { h: "Nuclear energy",
      p: ["Nuclear reactions – **fission, fusion and radioactive decay** – can all release energy."] },
    { h: "Fission",
      diagram: "fission",
      list: ["A **uranium-235** nucleus absorbs a slow-moving **neutron**, becomes unstable and **splits** into **two smaller radioactive daughter nuclei** plus **2 or 3 neutrons**.",
             "Energy is released as the **kinetic energy** of the fission products.",
             "The released neutrons can split more U-235 nuclei: a **chain reaction**."] },
    { h: "Inside a nuclear reactor",
      list: ["**Moderator** (graphite or water): **slows down** the neutrons so they can be absorbed by U-235 and cause fission.",
             "**Control rods** (boron): **absorb neutrons**. Lowering them in slows the reaction; raising them speeds it up. This keeps the chain reaction steady.",
             "**Shielding**: a thick **concrete** (and steel) wall absorbs the radiation so it can't escape.", "The energy heats water → steam → turbine → generator."] },
    { h: "Fusion",
      list: ["**Fusion**: two small, light nuclei (e.g. hydrogen) join to make a **larger nucleus**. Some **mass is lost** and converted into a large amount of **energy**.",
             "Fusion is the **energy source of stars**.", "It needs **very high temperatures and pressures**: nuclei are positively charged and **repel** (electrostatic repulsion), so they must collide very fast and very often to get close enough to fuse.",
             "**Fission** splits big nuclei; **fusion** joins small ones."] }
  ],
  practice: [
    { title: "Reactor parts", gen: () => {
        const P = [["slows the neutrons down", "Moderator"], ["absorbs neutrons to control the rate of reaction", "Control rods"], ["stops radiation escaping", "Shielding"], ["contains the uranium fuel", "Fuel rods"]], k = ri(0, 3);
        return C(`Which part of a nuclear reactor **${P[k][0]}**?`, [P[k][1]].concat(P.filter((x, j) => j !== k).map(x => x[1])), [`The ${P[k][1].toLowerCase()} ${P[k][0]}`]);
      } },
    { title: "Fission or fusion?", gen: () => {
        const F = [["joins two light nuclei together", "Fusion"], ["splits a heavy nucleus", "Fission"], ["powers the Sun", "Fusion"], ["happens in today's nuclear power stations", "Fission"], ["needs very high temperatures and pressures", "Fusion"], ["can produce a chain reaction with neutrons", "Fission"], ["produces radioactive daughter nuclei from uranium", "Fission"]];
        const [t, a] = pick(F);
        return C(`Which process **${t}**?`, [a, a === "Fusion" ? "Fission" : "Fusion", "Alpha decay"], [`${a} ${t}`]);
      } },
    { title: "Neutrons in a chain", gen: () => {
        const k = pick([2, 3]), g = pick([2, 3, 4]);
        return Q(`Each fission releases ${k} neutrons, and every neutron causes another fission. How many fissions happen in generation ${g + 1}, if generation 1 is a single fission?`, Math.pow(k, g), "",
          [`Each generation multiplies by ${k}`, `${[...Array(g + 1)].map((_, i) => Math.pow(k, i)).join(" → ")}`, "This is why control rods are needed"]);
      } }
  ],
  cards: [
    { q: "What is nuclear fission?", a: "A heavy nucleus (e.g. U-235) splits into two smaller nuclei, releasing neutrons and energy." },
    { q: "What starts the fission of U-235?", a: "Absorbing a (slow) neutron." },
    { q: "What are the products of fission of U-235?", a: "Two radioactive daughter nuclei, 2 or 3 neutrons and energy (kinetic energy of products)." },
    { q: "What is a chain reaction?", a: "Neutrons from one fission go on to cause more fissions." },
    { q: "What does the moderator do?", a: "Slows down neutrons so they can be absorbed by U-235." },
    { q: "What do control rods do?", a: "Absorb neutrons to control the rate of the chain reaction." },
    { q: "Why is shielding needed?", a: "To absorb radiation and stop it escaping from the reactor." },
    { q: "What is nuclear fusion?", a: "Light nuclei joining to make a heavier nucleus, losing mass and releasing energy." },
    { q: "Why does fusion need high temperature and pressure?", a: "Nuclei are positive and repel; they need very high speeds and many collisions to get close enough to fuse." },
    { q: "Where does fusion happen naturally?", a: "In stars." }
  ],
  quiz: [
    { q: "What do control rods absorb?", options: ["Neutrons", "Protons", "Electrons", "Gamma rays only"], answer: 0, explain: "Fewer neutrons = fewer fissions." },
    { q: "What does the moderator do?", options: ["Slows neutrons down", "Absorbs neutrons", "Stops radiation", "Cools the reactor"], answer: 0, explain: "Slow neutrons are absorbed more easily by U-235." },
    { type: "tf", q: "Fusion is the energy source of stars.", answer: true, explain: "Hydrogen fuses into helium." },
    { q: "Why doesn't fusion happen at room temperature?", options: ["Nuclei repel each other", "There are no neutrons", "It needs uranium", "It's too fast"], answer: 0, explain: "Electrostatic repulsion of protons." },
    { q: "How is energy released in fission?", options: ["As kinetic energy of the products", "As light only", "As sound", "As chemical energy"], answer: 0, explain: "The fragments fly apart fast." },
    { type: "match", q: "Match the reactor part to its material.", pairs: [["control rods", "boron"], ["moderator", "graphite or water"], ["shielding", "thick concrete"]], explain: "Each has a different job." }
  ],
  exam: [
    { q: "Describe how a chain reaction is set up and controlled in a nuclear reactor.", marks: 6,
      points: ["U-235 absorbs a neutron and splits into two daughter nuclei", "Releasing 2 or 3 neutrons and energy", "These neutrons can cause further fissions: a chain reaction", "Moderator slows neutrons so they can be absorbed", "Control rods absorb neutrons", "Lowered/raised to keep roughly one neutron per fission causing another fission (steady rate)"],
      model: "A U-235 nucleus absorbs a neutron and splits into two radioactive daughter nuclei, releasing 2 or 3 neutrons and energy. These neutrons can go on to split more U-235 nuclei, setting up a chain reaction. The moderator slows the neutrons so they are more likely to be absorbed. Control rods absorb neutrons; lowering them reduces the number of neutrons, so the rate is kept steady with on average one neutron from each fission causing another." },
    { q: "Explain the difference between nuclear fission and nuclear fusion.", marks: 3,
      points: ["Fission: a large nucleus splits into smaller nuclei", "Fusion: small nuclei join to form a larger nucleus", "Both release energy (fusion needs very high temperature and pressure)"],
      model: "In fission a large, unstable nucleus such as U-235 splits into two smaller nuclei. In fusion two small nuclei such as hydrogen join together to make a larger one. Both release energy; fusion needs extremely high temperatures and pressures to overcome the repulsion between the nuclei." }
  ],
  words: [
    { w: "fission", syl: "fis-sion", say: "fish, un", def: "Splitting a heavy nucleus." },
    { w: "fusion", syl: "fu-sion", say: "fyoo, zhun", def: "Joining light nuclei." },
    { w: "moderator", syl: "mod-er-a-tor", say: "mod, er, ay, ter", def: "Slows neutrons in a reactor." },
    { w: "daughter nuclei", syl: "daugh-ter nu-cle-i", say: "daw, ter, nyoo, klee, eye", def: "The smaller nuclei made in fission." },
    { w: "electrostatic", syl: "e-lec-tro-stat-ic", say: "ih, lek, tro, stat, ick", def: "Force between charges." }
  ]
});

/* ---------------------------------------------------------------- 8(b) motion in the universe */
secs.push({
  id: "ig-universe", code: "8(b)", group: G8, icon: "🪐", title: "Motion in the universe",
  notes: [
    { h: "Scale",
      list: ["The **universe** is a large collection of **billions of galaxies**.", "A **galaxy** is a large collection of **billions of stars**.", "Our **solar system** is in the **Milky Way** galaxy."] },
    { h: "Gravitational field strength",
      list: ["**g depends on the mass of the planet or moon** (and on how far you are from its centre).", "Earth: 10 N/kg. Moon: 1.6 N/kg. Mars: 3.7 N/kg. Jupiter: about 25 N/kg.", "Your **mass** stays the same everywhere; your **weight** (W = m × g) changes."] },
    { h: "Orbits",
      diagram: "orbits",
      list: ["**Gravitational force** causes **moons to orbit planets**, **planets to orbit the Sun**, **artificial satellites to orbit the Earth** and **comets to orbit the Sun**.",
             "**Planets**: nearly circular orbits round the Sun. **Moons**: nearly circular orbits round planets.",
             "**Comets**: very **elliptical** (stretched) orbits; they travel **fastest when closest to the Sun**, and may pass outside the planets' plane."] },
    { h: "Orbital speed",
      eq: "orbital speed = 2 × π × orbital radius ÷ time period    v = 2πr ÷ T",
      p: ["2πr is the circumference of the circular orbit. Keep units consistent: r in m and T in s gives m/s; r in km and T in hours gives km/h."] }
  ],
  practice: [
    { title: "Orbital speed", gen: () => {
        const O = [["The Moon orbits the Earth", 384000, 27.3, "days"], ["The Earth orbits the Sun", 150000000, 365, "days"], ["A GPS satellite orbits the Earth", 26600, 12, "hours"],
          ["The International Space Station orbits the Earth", 6780, 1.5, "hours"], ["A geostationary satellite orbits the Earth", 42200, 24, "hours"]];
        const [t, r, T, u] = pick(O), Th = u === "days" ? T * 24 : T, v = 2 * Math.PI * r / Th;
        return Q(`${t} at a radius of ${n(r)} km, taking ${T} ${u} per orbit. Calculate its orbital speed in km/h.`, v, "km/h",
          [u === "days" ? `T = ${T} × 24 = ${n(Th)} hours` : `T = ${T} hours`, "v = 2πr ÷ T", `v = 2 × π × ${n(r)} ÷ ${n(Th)} = ${n(sf(v, 3))} km/h`]);
      } },
    { title: "Orbital radius or period", gen: () => {
        const v = pick([1, 3, 7.7, 30]), T = pick([2, 5, 10, 20]) * 3600, r = v * 1000 * T / (2 * Math.PI) / 1000;
        if (Math.random() < 0.5) return Q(`A satellite moves at ${v} km/s and takes ${T / 3600} hours to orbit. Calculate its orbital radius in km.`, r, "km",
          [`T = ${T / 3600} × 3600 = ${n(T)} s`, "v = 2πr ÷ T, so r = v × T ÷ (2π)", `r = ${v} × ${n(T)} ÷ (2π) = ${n(sf(r, 3))} km`]);
        return Q(`A satellite orbits at radius ${n(sf(r, 4))} km at ${v} km/s. Calculate its time period in hours.`, T / 3600, "hours",
          ["T = 2πr ÷ v", `T = 2 × π × ${n(sf(r, 4))} ÷ ${v} = ${n(sf(T, 4))} s`, `÷ 3600 = ${n(sf(T / 3600, 3))} hours`]);
      } },
    { title: "Weight on other worlds", gen: () => {
        const [w, g] = pick([["Mars", 3.7], ["the Moon", 1.6], ["Jupiter", 25]]), m = pick([20, 50, 75, 80, 180, 900]), W = sf(m * g, 6);
        return Math.random() < 0.5 ? Q(`A ${m} kg rover lands on ${w}, where g = ${g} N/kg. Calculate its weight there.`, W, "N", ["W = m × g", `W = ${m} × ${g}`, `W = ${n(W)} N`])
          : Q(`A lander weighs ${n(W)} N on ${w}, where g = ${g} N/kg. Calculate its mass.`, m, "kg", ["m = W ÷ g", `m = ${n(W)} ÷ ${g}`, `m = ${m} kg`]);
      } }
  ],
  cards: [
    { q: "What is a galaxy?", a: "A large collection of billions of stars." },
    { q: "What is the universe?", a: "A large collection of billions of galaxies." },
    { q: "Which galaxy is our Solar System in?", a: "The Milky Way." },
    { q: "Why is g different on other planets?", a: "It depends on the planet's mass (and radius)." },
    { q: "What force keeps planets in orbit?", a: "Gravity (gravitational attraction to the Sun)." },
    { q: "How is a comet's orbit different from a planet's?", a: "It is very elliptical; the comet speeds up near the Sun and slows down far away." },
    { q: "State the equation for orbital speed.", a: "orbital speed = 2π × orbital radius ÷ time period (v = 2πr ÷ T)" },
    { q: "Where does a comet travel fastest?", a: "When it is closest to the Sun." }
  ],
  quiz: [
    { q: "Which is largest?", options: ["The universe", "A galaxy", "The Solar System", "A star"], answer: 0, explain: "Universe > galaxy > solar system > star." },
    { type: "tf", q: "Your mass on the Moon is one-sixth of your mass on Earth.", answer: false, explain: "Your weight changes, not your mass." },
    { q: "What keeps the Moon in orbit around the Earth?", options: ["Earth's gravity", "The Sun's magnetism", "Air resistance", "The Moon's spin"], answer: 0, explain: "Gravity provides the force towards the centre." },
    { q: "A satellite with r = 7000 km has T = 6000 s. Speed?", options: ["≈ 7.3 km/s", "≈ 1.2 km/s", "≈ 44 000 km/s", "≈ 0.86 km/s"], answer: 0, explain: "2π × 7000 ÷ 6000." },
    { q: "Which has the most elliptical orbit?", options: ["Comet", "Earth", "The Moon", "A geostationary satellite"], answer: 0, explain: "Comets have stretched orbits." }
  ],
  exam: [
    { q: "Describe the differences between the orbits of planets and comets.", marks: 3,
      points: ["Planets: almost circular orbits", "Comets: highly elliptical orbits", "Comets' speed changes greatly – fastest near the Sun (planets' speed nearly constant)"],
      model: "Planets move in almost circular orbits at nearly constant speed. Comets move in very elliptical orbits, travelling fastest when they are close to the Sun and slowest when far away." },
    { q: "The Earth orbits the Sun at a radius of 1.5 × 10⁸ km once every 365 days. Calculate its orbital speed in km/s.", marks: 3,
      points: ["T = 365 × 24 × 3600 = 31 536 000 s", "v = 2πr ÷ T = 2π × 150 000 000 ÷ 31 536 000", "≈ 30 km/s"], model: "T = 365 × 24 × 3600 = 3.15 × 10⁷ s. v = 2π × 1.5 × 10⁸ ÷ 3.15 × 10⁷ ≈ 30 km/s." }
  ],
  words: [
    { w: "galaxy", syl: "gal-ax-y", say: "gal, ax, ee", def: "Billions of stars held together by gravity." },
    { w: "elliptical", syl: "el-lip-ti-cal", say: "ih, lip, tih, kul", def: "Shaped like a stretched circle." },
    { w: "satellite", syl: "sat-el-lite", say: "sat, uh, lite", def: "Something that orbits a planet." },
    { w: "comet", syl: "com-et", say: "kom, it", def: "Icy body with an elliptical orbit around the Sun." },
    { w: "orbital", syl: "or-bit-al", say: "or, bit, ul", def: "To do with an orbit." }
  ]
});

/* ---------------------------------------------------------------- 8(c) stars */
secs.push({
  id: "ig-stars", code: "8(c)", group: G8, icon: "⭐", title: "Stellar evolution",
  notes: [
    { h: "Colour and temperature",
      list: ["Stars can be **classified by colour**. A star's colour depends on its **surface temperature**.",
             "Coolest → hottest: **red → orange → yellow → white → blue**. The Sun is a yellow star (about 5500 °C)."] },
    { h: "Life cycle of a star",
      diagram: "starLife",
      list: ["**Nebula**: a cloud of gas and dust. Gravity pulls it together; it heats up until **fusion** of hydrogen starts – a star is born.",
             "**Main sequence star**: stable for billions of years, because the outward pressure from fusion balances the inward pull of gravity.",
             "**Sun-sized star**: runs out of hydrogen → swells into a **red giant** → outer layers drift off → the core is left as a **white dwarf**, which cools and fades.",
             "**Much more massive star**: becomes a **red supergiant** → explodes as a **supernova** → leaves a **neutron star**, or for the most massive stars a **black hole**."] },
    { h: "Absolute magnitude", badge: "Paper 2",
      p: ["How bright a star looks depends on its distance. **Absolute magnitude** compares stars as if they were all at the **same standard distance** (10 parsecs). The **lower** (more negative) the number, the **brighter** the star."] },
    { h: "The Hertzsprung–Russell diagram", badge: "Paper 2",
      diagram: "hrDiagram",
      list: ["Plots **absolute magnitude** (brighter at the top) against **temperature** (hotter on the **left**).", "**Main sequence**: a diagonal band from hot, bright blue stars (top left) to cool, dim red stars (bottom right).",
             "**Red giants and supergiants**: top right (cool but very bright because they are huge).", "**White dwarfs**: bottom left (hot but dim because they are small)."] }
  ],
  practice: [
    { title: "Star colours", gen: () => {
        const C5 = ["red", "orange", "yellow", "white", "blue"], i = ri(0, 3), j = ri(i + 1, 4), hot = Math.random() < 0.5;
        return C(`A ${C5[i]} star and a ${C5[j]} star are compared. Which has the ${hot ? "higher" : "lower"} surface temperature?`, [`The ${hot ? C5[j] : C5[i]} star`, `The ${hot ? C5[i] : C5[j]} star`, "They are the same"],
          ["Order from coolest to hottest: red, orange, yellow, white, blue"]);
      } },
    { title: "Life cycle order", gen: () => {
        const sun = Math.random() < 0.5, seq = sun ? ["nebula", "main sequence star", "red giant", "white dwarf"] : ["nebula", "main sequence star", "red supergiant", "supernova", "neutron star or black hole"], i = ri(0, seq.length - 2);
        const all = ["nebula", "main sequence star", "red giant", "white dwarf", "red supergiant", "supernova", "neutron star or black hole"];
        return C(`In the life of a star ${sun ? "with a similar mass to the Sun" : "much more massive than the Sun"}, what comes straight after the **${seq[i]}** stage?`,
          [seq[i + 1]].concat(shuffle(all.filter(x => x !== seq[i + 1] && x !== seq[i])).slice(0, 3)), [seq.join(" → ")]);
      } },
    { title: "HR diagram regions", gen: () => {
        const R = [["hot and very bright", "Top left (main sequence)"], ["cool and very bright", "Top right (giants and supergiants)"], ["hot but dim", "Bottom left (white dwarfs)"], ["cool and dim", "Bottom right (main sequence)"]], k = ri(0, 3);
        return C(`Where on a Hertzsprung–Russell diagram are stars that are **${R[k][0]}**?`, [R[k][1]].concat(R.filter((x, j) => j !== k).map(x => x[1])), ["Hotter is to the LEFT; brighter is at the TOP"]);
      } }
  ],
  cards: [
    { q: "What does a star's colour tell you?", a: "Its surface temperature." },
    { q: "Order star colours from coolest to hottest.", a: "Red, orange, yellow, white, blue." },
    { q: "What is a nebula?", a: "A cloud of gas and dust where stars form." },
    { q: "Why is a main sequence star stable?", a: "Outward pressure from fusion balances the inward force of gravity." },
    { q: "Life cycle of a Sun-sized star?", a: "Nebula → main sequence → red giant → white dwarf." },
    { q: "Life cycle of a very massive star?", a: "Nebula → main sequence → red supergiant → supernova → neutron star or black hole." },
    { q: "What is absolute magnitude?", a: "How bright a star would be at a standard distance (10 parsecs). Lower = brighter." },
    { q: "What are the axes of the HR diagram?", a: "Absolute magnitude (brightness, up) against surface temperature (hotter to the left)." },
    { q: "Where are white dwarfs on the HR diagram?", a: "Bottom left: hot but dim." }
  ],
  quiz: [
    { q: "Which star is hottest?", options: ["Blue", "Red", "Yellow", "Orange"], answer: 0, explain: "Blue = hottest." },
    { q: "What will the Sun become at the end of its life?", options: ["White dwarf", "Black hole", "Neutron star", "Supernova"], answer: 0, explain: "It isn't massive enough for a supernova." },
    { type: "tf", q: "A star with absolute magnitude −5 is brighter than one with +5.", answer: true, explain: "Lower numbers are brighter." },
    { q: "What follows a red supergiant?", options: ["Supernova", "White dwarf", "Nebula", "Main sequence"], answer: 0, explain: "It explodes." },
    { q: "On an HR diagram, where are red giants?", options: ["Top right", "Bottom left", "Top left", "Bottom right"], answer: 0, explain: "Cool but very luminous." },
    { type: "match", q: "Match each stage to its description.", pairs: [["nebula", "cloud of gas and dust"], ["main sequence", "stable, fusing hydrogen"], ["supernova", "huge explosion"], ["white dwarf", "small hot core left behind"]], explain: "Know both life cycles." }
  ],
  exam: [
    { q: "Describe the life cycle of a star with a mass much greater than the Sun.", marks: 5,
      points: ["Forms from a nebula pulled together by gravity", "Fusion starts: main sequence star (gravity balanced by fusion pressure)", "Hydrogen runs out: becomes a red supergiant", "Explodes as a supernova", "Leaves a neutron star or (if very massive) a black hole"],
      model: "Gravity pulls a nebula of gas and dust together until it is hot enough for hydrogen fusion – a main sequence star, where fusion pressure balances gravity. When the hydrogen runs out it swells into a red supergiant, then explodes as a supernova. The core left behind becomes a neutron star, or a black hole if it is massive enough." },
    { q: "Sketch and label the main features of the Hertzsprung–Russell diagram.", marks: 4,
      points: ["Axes: absolute magnitude (brighter upwards) against temperature (decreasing to the right)", "Main sequence: diagonal band top left to bottom right", "Red giants/supergiants: top right", "White dwarfs: bottom left"],
      model: "The y-axis is absolute magnitude with brighter stars at the top; the x-axis is surface temperature, hottest on the left. The main sequence runs diagonally from top left to bottom right. Giants and supergiants are at the top right; white dwarfs are at the bottom left." }
  ],
  words: [
    { w: "nebula", syl: "neb-u-la", say: "neb, you, luh", def: "Cloud of gas and dust." },
    { w: "supernova", syl: "su-per-no-va", say: "soo, per, noh, vuh", def: "Explosion of a massive star." },
    { w: "magnitude", syl: "mag-ni-tude", say: "mag, nih, tyood", def: "A measure of brightness." },
    { w: "Hertzsprung–Russell", syl: "Hertz-sprung Rus-sell", say: "herts, sprung, russ, ul", def: "Diagram of brightness against temperature." },
    { w: "neutron star", syl: "neu-tron star", say: "nyoo, tron, star", def: "Extremely dense core left by a supernova." }
  ]
});

/* ---------------------------------------------------------------- 8(d) cosmology (P) */
secs.push({
  id: "ig-cosmology", code: "8(d)", group: G8, icon: "💥", title: "Cosmology and the Big Bang", paper2: true,
  notes: [
    { h: "The Big Bang theory",
      list: ["About **13.8 billion years ago** the universe began from a tiny, extremely hot, dense point and has been **expanding** (and cooling) ever since.",
             "As it cooled, particles, then atoms, then stars and galaxies formed."] },
    { h: "Red-shift",
      diagram: "redshift",
      list: ["**Doppler effect**: if a wave source moves relative to an observer, the observed **frequency and wavelength change**.",
             "Light from galaxies moving **away** from us is stretched to **longer wavelengths** – shifted towards the **red** end of the spectrum. This is **red-shift**. We see it by comparing absorption lines with those measured in a lab.",
             "**More distant galaxies have bigger red-shifts**, so they are moving away **faster**. This shows the universe is **expanding**."],
      eq: "change in wavelength ÷ reference wavelength = velocity of galaxy ÷ speed of light    Δλ ÷ λ₀ = v ÷ c" },
    { h: "Evidence for the Big Bang",
      list: ["**Red-shift**: galaxies are moving apart, and the further away they are the faster they move – run it backwards and everything started at one point.",
             "**Cosmic microwave background (CMB) radiation**: a faint microwave signal coming **from every direction** in space. It is the leftover radiation from the hot early universe, stretched to microwave wavelengths as the universe expanded. The Big Bang theory predicted it."] }
  ],
  practice: [
    { title: "Δλ ÷ λ₀ = v ÷ c", gen: () => {
        const c = 3e8, l0 = pick([434, 486, 656, 393, 500]), z = pick([0.001, 0.002, 0.004, 0.01, 0.02, 0.05, 0.1]), dl = sf(l0 * z, 4), v = c * dl / l0, k = ri(0, 1);
        if (k === 0) return Q(`A line in a galaxy's spectrum has a lab wavelength of ${l0} nm but is observed at ${n(sf(l0 + dl, 5))} nm. Calculate the galaxy's speed in km/s (c = 300 000 km/s).`, v / 1000, "km/s",
          [`Δλ = ${n(sf(l0 + dl, 5))} − ${l0} = ${n(dl)} nm`, "v = c × Δλ ÷ λ₀", `v = 300 000 × ${n(dl)} ÷ ${l0} = ${n(sf(v / 1000, 3))} km/s`]);
        return Q(`A galaxy moves away at ${n(sf(v / 1000, 3))} km/s. A line has a lab wavelength of ${l0} nm. By how much is it red-shifted? (c = 300 000 km/s)`, l0 * sf(v / 1000, 3) / 300000, "nm",
          ["Δλ = λ₀ × v ÷ c", `Δλ = ${l0} × ${n(sf(v / 1000, 3))} ÷ 300 000`, `Δλ = ${n(sf(l0 * sf(v / 1000, 3) / 300000, 3))} nm`]);
      } },
    { title: "Evidence", gen: () => {
        const E = [["microwave radiation reaching us from every direction", "Cosmic microwave background radiation"], ["light from distant galaxies shifted to longer wavelengths", "Red-shift"],
          ["the further away a galaxy is, the faster it moves away", "Red-shift increases with distance"]], [t, a] = pick(E);
        return C(`What is the name for **${t}**?`, [a].concat(["Cosmic microwave background radiation", "Red-shift", "Red-shift increases with distance", "Blue-shift"].filter(x => x !== a).slice(0, 3)), [`${t}: ${a}`]);
      } }
  ],
  cards: [
    { q: "What is the Big Bang theory?", a: "The universe began from a tiny, very hot, dense point about 13.8 billion years ago and has been expanding ever since." },
    { q: "What is red-shift?", a: "Light from a galaxy moving away is shifted to longer wavelengths (towards red)." },
    { q: "How does red-shift change with distance?", a: "More distant galaxies show greater red-shift – they are moving away faster." },
    { q: "Why does red-shift support the Big Bang?", a: "Galaxies are all moving apart, so the universe is expanding – in the past it was all at one point." },
    { q: "What is CMB radiation?", a: "Microwave radiation from all directions: the stretched leftover radiation from the early universe." },
    { q: "State the red-shift equation.", a: "Δλ ÷ λ₀ = v ÷ c" },
    { q: "What causes the Doppler effect in light?", a: "The source moving relative to the observer changes the observed wavelength and frequency." }
  ],
  quiz: [
    { q: "Which is evidence for the Big Bang?", options: ["Cosmic microwave background radiation", "Sunspots", "Comets", "The Moon's phases"], answer: 0, explain: "Plus red-shift." },
    { q: "A galaxy's light is red-shifted. It is…", options: ["moving away from us", "moving towards us", "not moving", "very hot"], answer: 0, explain: "Wavelength stretched." },
    { type: "tf", q: "Nearer galaxies have bigger red-shifts than distant ones.", answer: false, explain: "Distant galaxies have bigger red-shifts." },
    { q: "Why is CMB radiation now microwaves?", options: ["Expansion stretched its wavelength", "It was always microwaves", "Stars emit microwaves", "The Sun produces it"], answer: 0, explain: "Originally high-energy radiation; stretched by expansion." },
    { q: "Δλ ÷ λ₀ = 0.01. Speed of the galaxy (c = 300 000 km/s)?", options: ["3000 km/s", "30 000 km/s", "300 km/s", "0.01 km/s"], answer: 0, explain: "0.01 × 300 000." }
  ],
  exam: [
    { q: "Describe the evidence that supports the Big Bang theory.", marks: 4,
      points: ["Light from distant galaxies is red-shifted, so they are moving away", "Red-shift is greater for more distant galaxies, so they move faster – the universe is expanding", "CMB radiation detected from all directions", "It is leftover radiation from the early hot universe, stretched by expansion"],
      model: "Light from distant galaxies is red-shifted, showing they are moving away from us, and the further away a galaxy is, the greater the red-shift, so the universe is expanding from a single starting point. We also detect cosmic microwave background radiation from every direction – the leftover radiation from the hot early universe, stretched to microwave wavelengths by the expansion." },
    { q: "A hydrogen line has a lab wavelength of 656 nm. In a galaxy it is observed at 662.56 nm. Calculate the galaxy's speed (c = 3 × 10⁸ m/s).", marks: 3,
      points: ["Δλ = 6.56 nm", "v = c × Δλ ÷ λ₀ = 3 × 10⁸ × 6.56 ÷ 656", "= 3 × 10⁶ m/s"], model: "Δλ = 662.56 − 656 = 6.56 nm. v = 3 × 10⁸ × 6.56 ÷ 656 = 3 × 10⁶ m/s, moving away." }
  ],
  words: [
    { w: "cosmology", syl: "cos-mol-o-gy", say: "koz, mol, uh, jee", def: "The study of the origin and evolution of the universe." },
    { w: "red-shift", syl: "red-shift", say: "red, shift", def: "Light stretched to longer wavelengths." },
    { w: "background", syl: "back-ground", say: "bak, grownd", def: "Present everywhere." },
    { w: "expansion", syl: "ex-pan-sion", say: "ex, pan, shun", def: "Getting bigger." },
    { w: "microwave", syl: "mi-cro-wave", say: "my, kro, wave", def: "EM waves between radio and infrared." }
  ]
});

})(window.SUBJECT.parts[1].sections);
