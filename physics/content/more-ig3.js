/* More exam questions for IGCSE Physics (4PH1): magnetism, radioactivity, astrophysics.
   Same format as more-ks3.js. Written for this app in the style of Edexcel 4PH1. */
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

/* ---------------------------------------------------------------- 6(b) Magnetism */
Q("ig-magnetism", [
  ["Name three magnetic materials.", 3, ["Iron", "Nickel", "Cobalt (and steel)"], "Iron, nickel and cobalt."],
  ["State the rule for the forces between magnetic poles.", 2, ["Like poles repel", "Unlike poles attract"], "Like poles repel and unlike poles attract."],
  ["Explain the difference between magnetically hard and soft materials, with an example of each.", 3, ["Hard: keeps its magnetism, e.g. steel – used for permanent magnets", "Soft: easily magnetised and loses magnetism easily, e.g. iron", "Soft used in electromagnets / transformer cores"], "Hard materials like steel keep their magnetism; soft materials like iron lose it easily, so are used in electromagnets."],
  ["Explain what is meant by induced magnetism.", 2, ["A magnetic material becomes a magnet when placed in a magnetic field", "It is always attracted to the magnet"], "A magnetic material becomes a temporary magnet when it is in a magnetic field, and is attracted."],
  ["What does a magnetic field line show?", 2, ["The direction of the force on a north pole", "Lines closer together show a stronger field"], "The direction a north pole would be pushed; closer lines mean a stronger field."],
  ["Describe the magnetic field between two flat poles, north facing south, placed close together.", 2, ["Uniform field", "Parallel, equally spaced lines from N to S"], "A uniform field, with straight parallel lines from north to south."],
  ["Describe the field pattern between two like poles (N facing N).", 2, ["Field lines repel / push away from each other", "Neutral point in the middle where the field is zero"], "The lines bend away from each other, leaving a neutral point between them."],
  ["Describe how to use iron filings to show a magnetic field.", 2, ["Place paper over the magnet and sprinkle iron filings", "Tap gently; filings line up along the field lines"], "Sprinkle iron filings on paper over the magnet and tap; they line up along the field."],
  ["Give one advantage and one disadvantage of using iron filings rather than a compass.", 2, ["Advantage: shows the whole pattern quickly", "Disadvantage: doesn't show direction / messy"], "Filings show the whole shape at once but not its direction."],
  ["Describe the magnetic field around a long straight wire carrying a current.", 2, ["Concentric circles around the wire", "Field is stronger closer to the wire / direction by right-hand grip rule"], "Circles centred on the wire, strongest near the wire."],
  ["Describe the magnetic field of a solenoid.", 2, ["Strong, uniform field inside", "Outside, like a bar magnet's field"], "Inside it's strong and uniform; outside it looks like a bar magnet's field."],
  ["How can the direction of the field around a wire be found?", 1, ["Right-hand grip rule – thumb points along the current, fingers curl in the direction of the field"], "Use the right-hand grip rule."],
  { stem: "A student wants to make the strongest possible electromagnet using a solenoid.",
    parts: [
      { p: "(a)", q: "Give three changes she could make to increase the strength.", marks: 3, points: ["More turns of wire", "Increase the current", "Add an iron core"], model: "Add more turns, increase the current and use an iron core." },
      { p: "(b)", q: "Explain why soft iron is used for the core rather than steel.", marks: 2, points: ["Iron loses its magnetism when the current is switched off", "Steel would stay magnetised"], model: "Soft iron loses its magnetism when switched off; steel would stay magnetised." },
      { p: "(c)", q: "Describe how to reverse the poles of the electromagnet.", marks: 1, points: ["Reverse the direction of the current"], model: "Reverse the current." }
    ] },
  ["Give two uses of electromagnets.", 2, ["Scrapyard cranes / relays / circuit breakers", "Electric bells / MRI / maglev / door locks"], "Scrapyard cranes and circuit breakers."],
  ["Explain how a relay allows a small current to switch on a large current.", 3, ["Small current flows through the coil, making an electromagnet", "Electromagnet attracts an iron armature", "Which closes contacts in the second circuit"], "A small current magnetises a coil, which pulls an armature to close a switch in the high-current circuit."],
  ["Explain why a compass needle is deflected near a wire carrying a current.", 1, ["The current produces a magnetic field around the wire"], "The current makes a magnetic field that acts on the compass."],
  ["Explain how a steel bar can be magnetised.", 2, ["Stroke it repeatedly in one direction with a magnet / place in a solenoid with d.c.", "Domains line up"], "Stroke it in one direction with a magnet, or put it in a coil carrying direct current."],
  ["Explain why a permanent magnet can be demagnetised by hammering or heating.", 1, ["The domains become jumbled / randomly arranged"], "It jumbles up the tiny magnetic regions inside."]
]);

/* ---------------------------------------------------------------- 6(c) Electromagnetism and the motor effect */
Q("ig-electromag", [
  ["Describe the motor effect.", 2, ["A wire carrying a current in a magnetic field", "Experiences a force"], "A current-carrying wire in a magnetic field feels a force."],
  ["State Fleming's left-hand rule.", 3, ["First finger – field (N to S)", "Second finger – current", "Thumb – force / motion"], "First finger: field, second finger: current, thumb: motion."],
  ["Give two ways to reverse the direction of the force on a wire.", 2, ["Reverse the current", "Reverse the magnetic field"], "Reverse the current or reverse the field."],
  ["Give three ways to increase the force on a wire in a magnetic field.", 3, ["Increase the current", "Use a stronger magnet", "Increase the length of wire in the field"], "Increase the current, use a stronger magnet, or put more wire in the field."],
  ["When is the force on a current-carrying wire zero?", 1, ["When the wire is parallel to the magnetic field"], "When the wire runs parallel to the field."],
  ["Give three ways to make a d.c. motor spin faster.", 3, ["Increase the current", "Stronger magnetic field", "More turns on the coil"], "Increase the current, use stronger magnets and add more turns."],
  ["Explain the purpose of the split-ring commutator in a d.c. motor.", 2, ["Reverses the current in the coil every half turn", "So the forces keep turning the coil in the same direction"], "It reverses the current every half turn, so the coil keeps spinning the same way."],
  ["Explain why the coil of a motor experiences a turning effect.", 2, ["Current flows in opposite directions on each side of the coil", "So one side is pushed up and the other down (forces form a couple)"], "The current flows opposite ways on the two sides, so one side is pushed up and the other down."],
  ["Explain how a loudspeaker turns an electrical signal into sound.", 3, ["Alternating current in the coil in the magnetic field creates a force (motor effect)", "Force changes direction with the current, so the coil and cone vibrate", "Cone vibrates the air, producing sound waves"], "The a.c. in the coil makes it move back and forth in the magnet's field; the cone vibrates the air, making sound."],
  ["Explain why the frequency of the a.c. sets the pitch of the loudspeaker's sound.", 1, ["The cone vibrates at the same frequency as the current"], "The cone vibrates at the same frequency as the current."],
  ["Describe how a charged particle moving across a magnetic field is affected.", 2, ["It experiences a force (like a current)", "Perpendicular to its motion, so it moves in a curve"], "It feels a force at right angles to its motion, so it follows a curved path."],
  { stem: "A wire carrying a current of 3 A is placed between the poles of a horseshoe magnet. The current flows from left to right and the magnetic field points into the page.",
    parts: [
      { p: "(a)", q: "In which direction is the force on the wire?", marks: 1, points: ["Upwards"], model: "Upwards." },
      { p: "(b)", q: "Describe what happens to the force if the current is increased to 6 A.", marks: 1, points: ["Force doubles"], model: "The force doubles." },
      { p: "(c)", q: "The current is replaced by an alternating current. Describe the motion of the wire.", marks: 2, points: ["Vibrates up and down", "At the frequency of the a.c."], model: "It vibrates up and down at the a.c. frequency." }
    ] },
  ["Explain why the motor effect happens.", 2, ["The current produces its own magnetic field around the wire", "Which interacts with the magnet's field, producing a force"], "The wire's own magnetic field interacts with the magnet's field."],
  ["Give two everyday devices that use an electric motor.", 2, ["Fan / washing machine / drill", "Electric car / food mixer / hair dryer (any two)"], "A fan and a washing machine."],
  ["Explain why a motor coil is wound on a soft iron core.", 1, ["Concentrates / strengthens the magnetic field, so a bigger force"], "The iron strengthens the magnetic field, giving more force."],
  ["Explain why a d.c. motor would just rock back and forth without a commutator.", 2, ["After half a turn the forces would reverse direction relative to the coil", "So the coil would turn back"], "Without a commutator the forces would push it back after half a turn."],
  ["Describe what happens to a beam of electrons that enters a magnetic field at right angles.", 1, ["It is deflected into a curved (circular) path"], "It is bent into a curve."],
  ["Explain why moving coil meters use the motor effect.", 1, ["Force on the coil depends on current, so the pointer's deflection shows the current"], "The force on the coil, and so the pointer's movement, depends on the current."]
]);

/* ---------------------------------------------------------------- 6(c) Electromagnetic induction and transformers */
Q("ig-induction", [
  ["Describe how to induce a voltage in a wire.", 2, ["Move the wire through a magnetic field (cutting field lines)", "Or change the magnetic field through a coil"], "Move a wire across a magnetic field, or change the field through a coil."],
  ["Give three ways to increase the induced voltage in a coil.", 3, ["Move the magnet faster", "Use a stronger magnet", "More turns on the coil"], "Move it faster, use a stronger magnet and use more turns."],
  ["How can the direction of the induced voltage be reversed?", 2, ["Move the magnet the other way", "Or reverse the magnet's poles"], "Move the magnet in the opposite direction or turn it round."],
  ["A magnet is held still inside a coil. What reading does the meter show? Explain.", 2, ["Zero", "No relative movement / no change in field, so no voltage induced"], "Zero, because the field isn't changing."],
  ["Describe how an a.c. generator produces electricity.", 3, ["A coil rotates in a magnetic field (or a magnet rotates in a coil)", "The coil cuts field lines, inducing a voltage", "Direction reverses every half turn, giving a.c. (slip rings connect to circuit)"], "Rotating a coil in a magnetic field induces a voltage that reverses every half turn, making a.c."],
  ["Explain why transformers only work with a.c.", 2, ["a.c. produces a constantly changing magnetic field in the core", "A changing field is needed to induce a voltage in the secondary"], "Only a changing current produces the changing magnetic field needed to induce a voltage."],
  ["State the transformer equation.", 1, ["Vp ÷ Vs = Np ÷ Ns"], "input voltage ÷ output voltage = primary turns ÷ secondary turns"],
  ["A transformer has 500 primary turns and 25 secondary turns. The input is 230 V. Calculate the output voltage.", 3, ["Vs = Vp × Ns ÷ Np", "= 230 × 25 ÷ 500", "= 11.5 V"], "230 × 25 ÷ 500 = 11.5 V"],
  ["Is the transformer in the previous question step-up or step-down?", 1, ["Step-down (fewer secondary turns)"], "Step-down."],
  ["State the equation for a 100% efficient transformer linking currents and voltages.", 1, ["Vp × Ip = Vs × Is"], "input power = output power: Vp × Ip = Vs × Is"],
  ["A transformer steps up 25 000 V to 400 000 V. The primary current is 800 A. Calculate the secondary current (assume 100% efficiency).", 3, ["Vp × Ip = Vs × Is", "25 000 × 800 = 400 000 × Is", "Is = 50 A"], "25 000 × 800 ÷ 400 000 = 50 A"],
  ["Explain why the core of a transformer is made of soft iron.", 2, ["Easily magnetised and demagnetised", "Carries the changing magnetic field from primary to secondary coil"], "Iron is easily magnetised and links the changing field between the coils."],
  { stem: "A power station generates electricity at 25 kV. A step-up transformer increases this to 400 kV for the National Grid.",
    parts: [
      { p: "(a)", q: "Explain why the voltage is increased.", marks: 3, points: ["For the same power, higher voltage means lower current", "Lower current means less heating of the cables", "So less energy is wasted"], model: "A higher voltage means a lower current for the same power, so less energy is wasted heating the cables." },
      { p: "(b)", q: "Explain why step-down transformers are needed near homes.", marks: 1, points: ["400 kV is far too dangerous; homes need 230 V"], model: "To reduce it to a safe 230 V." },
      { p: "(c)", q: "The step-up transformer has 1000 primary turns. Calculate the secondary turns.", marks: 2, points: ["Ns = Np × Vs ÷ Vp = 1000 × 400 ÷ 25", "= 16 000 turns"], model: "1000 × 16 = 16 000 turns" }
    ] },
  ["Describe how a moving-coil microphone works.", 2, ["Sound waves make a diaphragm and coil vibrate in a magnetic field", "A changing voltage is induced in the coil, matching the sound"], "Sound vibrates a coil in a magnet's field, inducing a voltage that matches the sound wave."],
  ["Explain why a bicycle dynamo light gets brighter as you go faster.", 2, ["Magnet spins faster", "Larger induced voltage / current"], "The magnet rotates faster, inducing a bigger voltage."],
  ["Explain why an induced current opposes the change that caused it.", 1, ["Energy must be conserved – work must be done to produce the current"], "Otherwise energy would be created for free."],
  ["Describe what you would see on an oscilloscope connected to an a.c. generator rotating at a steady rate.", 2, ["A sine wave (alternating positive and negative)", "Peaks at regular intervals – one cycle per rotation"], "A regular wave going positive and negative once per rotation."]
]);

/* ---------------------------------------------------------------- 7(b) Atoms and radiation */
Q("ig-atoms", [
  ["Describe the structure of an atom.", 3, ["Small, dense nucleus of protons and neutrons", "Electrons orbit the nucleus", "Most of the atom is empty space"], "A tiny nucleus of protons and neutrons, surrounded by electrons, with mostly empty space."],
  ["Give the relative mass and charge of a proton, neutron and electron.", 3, ["Proton: mass 1, charge +1", "Neutron: mass 1, charge 0", "Electron: mass about 1/2000 (negligible), charge −1"], "Proton: 1 and +1; neutron: 1 and 0; electron: nearly 0 and −1."],
  ["What is the atomic number (proton number) and the mass number (nucleon number)?", 2, ["Atomic number: number of protons", "Mass number: number of protons + neutrons"], "Atomic number is the number of protons; mass number is protons plus neutrons."],
  ["What are isotopes?", 2, ["Atoms of the same element (same number of protons)", "With different numbers of neutrons"], "Atoms with the same number of protons but different numbers of neutrons."],
  ["How many protons, neutrons and electrons are in a neutral atom of uranium-238 (Z = 92)?", 3, ["Protons: 92", "Neutrons: 146", "Electrons: 92"], "92 protons, 146 neutrons and 92 electrons."],
  ["What is an alpha particle?", 1, ["A helium nucleus – 2 protons and 2 neutrons"], "A helium nucleus: 2 protons and 2 neutrons."],
  ["What is a beta particle and where does it come from?", 2, ["A fast-moving electron", "Emitted from the nucleus when a neutron turns into a proton"], "A fast electron, made when a neutron in the nucleus turns into a proton."],
  ["What is gamma radiation?", 1, ["High-frequency electromagnetic radiation from the nucleus"], "An electromagnetic wave emitted from the nucleus."],
  ["What happens to the mass number and atomic number in alpha decay?", 2, ["Mass number decreases by 4", "Atomic number decreases by 2"], "Mass number falls by 4, atomic number by 2."],
  ["What happens to the mass number and atomic number in beta decay?", 2, ["Mass number stays the same", "Atomic number increases by 1"], "Mass number unchanged, atomic number up by 1."],
  ["Explain why gamma emission does not change the element.", 1, ["No change in the number of protons (or neutrons)"], "The number of protons stays the same."],
  ["What is neutron emission?", 1, ["A nucleus gives out a neutron – mass number drops by 1, same element"], "The nucleus gives out a neutron; the mass number falls by 1."],
  ["Give three sources of background radiation.", 3, ["Radon gas (from rocks)", "Cosmic rays", "Food and drink / medical X-rays / nuclear waste / buildings"], "Radon gas, cosmic rays and food."],
  ["Explain why a background count must be measured and subtracted in radioactivity experiments.", 2, ["Background radiation is always present", "To find the count due to the source alone"], "Background radiation is always there, so it must be subtracted to find the source's count."],
  { stem: "Radium-226 (Z = 88) decays by alpha emission to radon (Rn).",
    parts: [
      { p: "(a)", q: "Give the mass number and atomic number of the radon nucleus.", marks: 2, points: ["Mass number 222", "Atomic number 86"], model: "Mass number 222, atomic number 86." },
      { p: "(b)", q: "Explain why alpha radiation is the most ionising.", marks: 2, points: ["Large mass and charge (+2)", "Interacts strongly with atoms, knocking off electrons"], model: "It is heavy and highly charged, so it strongly pulls electrons off atoms it passes." }
    ] },
  ["What is meant by ionising radiation?", 1, ["Radiation that knocks electrons off atoms, creating ions"], "Radiation that removes electrons from atoms, forming ions."],
  ["Name two detectors of ionising radiation.", 2, ["Geiger–Müller tube", "Photographic film"], "A Geiger–Müller tube and photographic film."]
]);

/* ---------------------------------------------------------------- 7(b) Half-life, uses and dangers */
Q("ig-halflife", [
  ["Define half-life.", 2, ["The time taken for half the radioactive nuclei in a sample to decay", "Or for the activity / count rate to halve"], "The time it takes for half of the unstable nuclei to decay, or for the activity to halve."],
  ["Define activity and give its unit.", 2, ["The number of nuclei decaying per second", "Becquerel (Bq)"], "The number of decays per second, measured in becquerels."],
  ["Explain why radioactive decay is described as random.", 1, ["You cannot predict which nucleus will decay or when"], "There's no way to tell which nucleus will decay next or when."],
  ["A sample has an activity of 800 Bq and a half-life of 3 hours. What is its activity after 9 hours?", 2, ["9 hours = 3 half-lives", "800 → 400 → 200 → 100 Bq"], "Three half-lives: 800 → 400 → 200 → 100 Bq"],
  ["A sample's count falls from 640 to 40 counts per minute in 20 days. Calculate the half-life.", 3, ["640 → 320 → 160 → 80 → 40 is 4 half-lives", "20 ÷ 4", "= 5 days"], "Four half-lives in 20 days, so 5 days."],
  ["What fraction of a sample remains undecayed after 3 half-lives?", 1, ["1/8"], "One eighth."],
  ["Explain how to find the half-life from a graph of activity against time.", 2, ["Read the time for the activity to fall to half the starting value", "Repeat from another point and average"], "Find how long it takes for the activity to halve, repeated from a few points."],
  ["Give two uses of radioactivity in medicine.", 2, ["Tracers to diagnose problems (gamma emitters)", "Radiotherapy to kill cancer cells / sterilising equipment"], "Tracers for diagnosis and radiotherapy to kill cancer cells."],
  ["Explain why a medical tracer should have a short half-life.", 2, ["Long enough to do the test", "But decays quickly so the patient receives a low dose"], "Long enough for the scan but short enough to keep the patient's dose low."],
  ["Explain how radioactivity is used to monitor the thickness of paper in a factory.", 3, ["Beta source on one side, detector on the other", "If paper is too thick, the count rate falls", "Rollers adjusted automatically"], "Beta radiation passes through the paper; if the count drops, the paper is too thick and the rollers adjust."],
  ["Explain why beta radiation, rather than alpha or gamma, is used for paper thickness.", 2, ["Alpha would be stopped completely by the paper", "Gamma would pass straight through regardless of small changes in thickness"], "Alpha wouldn't get through at all and gamma would pass through unchanged; beta is partly absorbed."],
  ["Explain how carbon dating can be used to find the age of old wood.", 3, ["Living things take in carbon-14 and its level stays constant", "After death no more is taken in; C-14 decays", "Compare the activity with living wood and use the half-life to find the age"], "When the tree dies, its carbon-14 decays; comparing activity with living wood and using the half-life gives the age."],
  { stem: "A sample of iodine-131 has an initial count rate of 1200 counts per minute. Its half-life is 8 days. The background count is negligible.",
    parts: [
      { p: "(a)", q: "Calculate the count rate after 24 days.", marks: 2, points: ["24 ÷ 8 = 3 half-lives", "1200 → 600 → 300 → 150 cpm"], model: "150 counts per minute" },
      { p: "(b)", q: "How long until the count rate falls to 75 counts per minute?", marks: 2, points: ["1200 → 75 is 4 half-lives", "4 × 8 = 32 days"], model: "4 half-lives = 32 days" },
      { p: "(c)", q: "Explain why the count rate readings are not exactly half each time.", marks: 1, points: ["Radioactive decay is random"], model: "Decay is random, so there are small fluctuations." }
    ] },
  ["Give three precautions for handling radioactive sources in a school.", 3, ["Use tongs / never touch", "Keep at arm's length, pointing away from people", "Store in a lead-lined box / minimise time of use / wash hands"], "Use tongs, keep it at arm's length and store it in a lead box."],
  ["Explain why an alpha source is most dangerous inside the body.", 2, ["Alpha is highly ionising", "Inside, it is absorbed by nearby cells, damaging them (outside, skin stops it)"], "Inside the body all its ionising energy is absorbed by nearby cells; outside, the skin blocks it."],
  ["Explain why gamma rays are used to sterilise medical equipment.", 2, ["Penetrate the packaging", "Kill bacteria without heating / equipment can be sealed first"], "Gamma rays pass through packaging and kill bacteria without heat."],
  ["Explain how radioactive waste from power stations is disposed of.", 2, ["Stored in sealed containers / buried deep underground", "Away from people for a very long time (long half-lives)"], "It is sealed in containers and stored deep underground because it stays radioactive for a very long time."],
  ["Explain how smoke detectors use alpha radiation.", 2, ["Alpha particles ionise the air so a small current flows", "Smoke absorbs alpha particles, current drops and the alarm sounds"], "Alpha ionises air to make a current; smoke blocks the particles, the current falls and the alarm sounds."]
]);

/* ---------------------------------------------------------------- 7(c) Fission and fusion */
Q("ig-nuclear", [
  ["What is nuclear fission?", 2, ["A large nucleus (e.g. uranium-235) splits", "Into two smaller nuclei, releasing energy and neutrons"], "A large nucleus splits into two smaller ones, releasing energy and neutrons."],
  ["What starts the fission of a uranium-235 nucleus?", 1, ["It absorbs a slow-moving (thermal) neutron"], "It absorbs a slow neutron."],
  ["What are the products of the fission of uranium-235?", 3, ["Two daughter nuclei (smaller nuclei, radioactive)", "Two or three neutrons", "Energy (kinetic energy of products / gamma)"], "Two smaller radioactive nuclei, two or three neutrons and energy."],
  ["What is the role of the moderator in a nuclear reactor?", 2, ["Slows down neutrons", "So they are more likely to be absorbed and cause fission"], "It slows the neutrons so they can cause more fission."],
  ["What is the role of the control rods?", 2, ["Absorb neutrons", "Control the rate of fission / chain reaction (lowered to slow it)"], "They absorb neutrons to control how fast the chain reaction goes."],
  ["What is the role of the coolant?", 2, ["Carries heat away from the reactor core", "To heat water to make steam for the turbines"], "It removes heat from the core to make steam."],
  ["Name a material used as a moderator and one used for control rods.", 2, ["Moderator: graphite / water", "Control rods: boron / cadmium"], "Graphite as a moderator and boron for control rods."],
  ["Explain why the reactor is surrounded by thick concrete.", 1, ["Absorbs radiation (shielding) to protect workers"], "To absorb radiation and protect people."],
  ["What is nuclear fusion?", 2, ["Two light nuclei join together", "To form a heavier nucleus, releasing energy"], "Two light nuclei join to make a heavier one, releasing energy."],
  ["Where does fusion happen naturally?", 1, ["In stars (e.g. the Sun)"], "In the cores of stars."],
  ["Explain why fusion needs very high temperatures and pressures.", 3, ["Nuclei are positively charged and repel", "Need very high kinetic energy (temperature) to get close enough", "High pressure increases the chance of collisions"], "Nuclei repel each other, so they need huge temperatures to move fast enough to fuse, and high pressures so they collide often."],
  ["Explain why fusion is not yet used in power stations.", 2, ["Very hard to create and contain the high temperatures and pressures", "Uses more energy than it produces so far"], "It's very hard to reach and contain such high temperatures, so it currently uses more energy than it produces."],
  { stem: "A nuclear reactor produces energy by fission of uranium-235.",
    parts: [
      { p: "(a)", q: "Explain how a chain reaction occurs.", marks: 3, points: ["U-235 absorbs a neutron and splits", "Releasing 2–3 neutrons", "These neutrons cause further fission"], model: "Each fission releases 2–3 neutrons, which split more U-235 nuclei, and so on." },
      { p: "(b)", q: "Explain what would happen if all the control rods were removed.", marks: 2, points: ["More neutrons cause fission, so the rate increases rapidly", "Reactor overheats / meltdown / explosion"], model: "The chain reaction would speed up out of control and the reactor would overheat." },
      { p: "(c)", q: "Give one problem with the daughter nuclei produced.", marks: 1, points: ["They are radioactive (long-lived waste)"], model: "They are radioactive and must be stored safely for a long time." }
    ] },
  ["Give one advantage of fusion over fission for producing energy.", 1, ["Fuel (hydrogen) is plentiful / little radioactive waste / more energy per kg"], "It uses plentiful fuel and produces little radioactive waste."],
  ["Compare fission and fusion.", 3, ["Fission splits heavy nuclei; fusion joins light nuclei", "Both release energy", "Fission used in power stations; fusion happens in stars / fission produces radioactive waste"], "Fission splits heavy nuclei and is used in power stations; fusion joins light nuclei and powers stars; both release energy."],
  ["Explain why the neutrons released in fission must be slowed down.", 1, ["Fast neutrons are less likely to be absorbed by U-235"], "Slow neutrons are much more likely to be absorbed and cause fission."],
  ["Describe how the energy from fission is used to generate electricity.", 3, ["Heats coolant / water to produce steam", "Steam turns a turbine", "Turbine turns a generator"], "Fission heats water into steam, which drives turbines connected to generators."],
  ["Write a word equation for the fusion of hydrogen in the Sun.", 1, ["Hydrogen nuclei → helium nucleus + energy"], "hydrogen → helium + energy"]
]);

/* ---------------------------------------------------------------- 8(b) Motion in the universe */
Q("ig-universe", [
  ["Name the force that keeps planets in orbit around the Sun.", 1, ["Gravity"], "Gravity."],
  ["What is a moon?", 1, ["A natural satellite that orbits a planet"], "A natural satellite orbiting a planet."],
  ["What is a comet and what is its orbit like?", 2, ["Lump of ice and dust", "Highly elliptical orbit around the Sun"], "A lump of ice and dust with a very elongated orbit."],
  ["Explain why a comet speeds up as it gets close to the Sun.", 2, ["Gravitational force is stronger closer to the Sun", "Loses gravitational potential energy and gains kinetic energy"], "The Sun's gravity is stronger close up, so the comet speeds up."],
  ["What is the Milky Way?", 1, ["Our galaxy – a large group of billions of stars"], "Our galaxy, made of billions of stars."],
  ["What is the universe?", 1, ["Billions of galaxies / everything that exists"], "A huge collection of billions of galaxies."],
  ["Explain why gravitational field strength is different on different planets.", 2, ["Depends on the planet's mass", "(And its radius)"], "It depends on the planet's mass and size."],
  ["An astronaut weighs 800 N on Earth (g = 10 N/kg). Calculate her weight on Mars, where g = 3.7 N/kg.", 3, ["Mass = 800 ÷ 10 = 80 kg", "W = 80 × 3.7", "= 296 N"], "Mass 80 kg, weight on Mars = 80 × 3.7 = 296 N"],
  ["State the equation linking orbital speed, orbital radius and time period.", 1, ["orbital speed = 2 × π × orbital radius ÷ time period"], "v = 2πr ÷ T"],
  ["The Moon orbits the Earth at 384 000 km every 27.3 days. Calculate its orbital speed in km/h.", 3, ["T = 27.3 × 24 = 655 h", "v = 2π × 384 000 ÷ 655", "= 3680 km/h"], "2π × 384 000 ÷ 655 = 3680 km/h"],
  ["Explain why a satellite in a circular orbit is accelerating even at a constant speed.", 2, ["Its direction is constantly changing, so velocity changes", "Gravity acts towards the centre (centripetal force)"], "Its direction keeps changing, so its velocity changes; gravity pulls it towards the centre."],
  ["What is an artificial satellite? Give two uses.", 3, ["A man-made object orbiting the Earth", "Communications / TV / GPS", "Weather monitoring / observing Earth / space telescopes"], "A man-made satellite, used for communications and weather forecasting."],
  { stem: "The table shows data for some planets.", table: { head: ["Planet", "Orbital radius in million km", "Orbital period in Earth days"], rows: [["Mercury", "58", "88"], ["Venus", "108", "225"], ["Earth", "150", "365"], ["Mars", "228", "687"]] },
    parts: [
      { p: "(a)", q: "Describe the pattern in the data.", marks: 1, points: ["Larger orbital radius, longer orbital period"], model: "The further from the Sun, the longer the orbit takes." },
      { p: "(b)", q: "Calculate the orbital speed of Mars in km per day.", marks: 3, points: ["v = 2πr ÷ T", "= 2π × 228 000 000 ÷ 687", "= 2 090 000 km per day (2.1 million)"], model: "2π × 228 000 000 ÷ 687 ≈ 2.1 million km per day" },
      { p: "(c)", q: "Explain why Mercury moves fastest.", marks: 1, points: ["Closest to the Sun, so the gravitational force is strongest"], model: "It is closest, so the Sun's gravity is strongest." }
    ] },
  ["Explain why geostationary satellites are useful for communications.", 2, ["Orbit once every 24 hours above the equator", "So they stay above the same point – dishes don't need to move"], "They orbit once a day, staying over the same spot so dishes can point at them permanently."],
  ["Give a difference between a planet's orbit and a comet's orbit.", 1, ["Planets: nearly circular; comets: highly elliptical"], "Planets have nearly circular orbits; comets have elongated ones."],
  ["Explain why astronauts on the Moon can jump higher than on Earth.", 2, ["Gravitational field strength is lower (1.6 N/kg)", "So their weight is smaller"], "The Moon's gravity is weaker, so they weigh less."],
  ["What is a dwarf planet? Give an example.", 2, ["A body orbiting the Sun that is too small to clear its orbit", "E.g. Pluto / Ceres"], "A small planet-like body that hasn't cleared its orbit, such as Pluto."],
  ["Why does a satellite closer to Earth travel faster than one further away?", 1, ["Gravity is stronger closer in, so it needs a higher speed to stay in orbit"], "Gravity is stronger nearer Earth, so it needs to go faster to stay in orbit."]
]);

/* ---------------------------------------------------------------- 8(c) Stellar evolution */
Q("ig-stars", [
  ["Describe how a star forms.", 3, ["A nebula (cloud of gas and dust)", "Pulled together by gravity, becoming hotter (protostar)", "Fusion of hydrogen starts – a main sequence star"], "A cloud of gas and dust collapses under gravity, heats up and begins hydrogen fusion."],
  ["Explain why a main sequence star is stable.", 2, ["Gravity pulls inwards", "Balanced by outward pressure from fusion (radiation / thermal pressure)"], "The inward pull of gravity is balanced by the outward pressure from fusion."],
  ["Describe the life cycle of a star like the Sun after the main sequence.", 3, ["Red giant", "White dwarf", "(Cools to a black dwarf)"], "It becomes a red giant, then a white dwarf, which slowly cools."],
  ["What is a supernova?", 1, ["A huge explosion of a massive star at the end of its life"], "The explosion of a massive star."],
  ["What can remain after a supernova?", 2, ["A neutron star", "Or a black hole (for the most massive stars)"], "A neutron star or a black hole."],
  ["What is a black hole?", 1, ["A region where gravity is so strong that not even light can escape"], "A region where gravity is so strong that light cannot escape."],
  ["How does the colour of a star depend on its surface temperature?", 2, ["Hotter stars are blue / white", "Cooler stars are red"], "Hot stars are blue-white; cool stars are red."],
  ["What is meant by the absolute magnitude of a star?", 1, ["How bright the star would appear from a standard distance (10 parsecs)"], "Its brightness at a fixed standard distance."],
  ["Explain why a star's apparent brightness is not a good guide to how much light it gives out.", 2, ["Apparent brightness depends on distance", "A bright, distant star can look dimmer than a closer, faint star"], "How bright it looks depends on its distance as well as its output."],
  ["On a Hertzsprung–Russell diagram, where are the white dwarfs, red giants and main sequence stars found?", 3, ["Main sequence: diagonal band from hot bright (top left) to cool dim (bottom right)", "Red giants / supergiants: top right (cool but bright)", "White dwarfs: bottom left (hot but dim)"], "Main sequence runs diagonally; red giants are top right; white dwarfs bottom left."],
  ["Explain why a red giant is very bright even though it is cool.", 1, ["It is very large, so it has a huge surface area"], "It is enormous, so it gives out lots of light from its large surface."],
  ["Explain why a white dwarf is hot but dim.", 1, ["It is very small, so it has a small surface area"], "It's tiny, so even though it's hot, it gives out little light."],
  { stem: "Star A has a mass similar to the Sun. Star B has a mass 15 times that of the Sun.",
    parts: [
      { p: "(a)", q: "Which star will have the shorter life? Explain.", marks: 2, points: ["Star B", "Uses up its hydrogen much faster (hotter, faster fusion)"], model: "Star B, because it burns its fuel much faster." },
      { p: "(b)", q: "Describe the stages of star B's life after the main sequence.", marks: 3, points: ["Red supergiant", "Supernova", "Neutron star or black hole"], model: "Red supergiant, supernova, then a neutron star or black hole." }
    ] },
  ["Explain why elements heavier than iron are found on Earth.", 2, ["They are made in supernova explosions", "Scattered into space and became part of new stars and planets"], "Heavy elements are made in supernovae and spread into space, where they formed new solar systems."],
  ["What happens in the core of a star when it runs out of hydrogen?", 2, ["Core contracts and heats up", "Fusion of helium (into heavier elements) begins; outer layers expand"], "The core shrinks and heats until helium starts fusing, and the outer layers swell."],
  ["Why does a white dwarf eventually stop shining?", 1, ["No fusion happens, so it cools down (black dwarf)"], "There's no fusion, so it gradually cools."],
  ["Explain what keeps a protostar collapsing.", 1, ["Gravity is stronger than the outward pressure (until fusion starts)"], "Gravity is stronger than the gas pressure."],
  ["Name the element that main sequence stars mainly fuse.", 1, ["Hydrogen (into helium)"], "Hydrogen."]
]);

/* ---------------------------------------------------------------- 8(d) Cosmology */
Q("ig-cosmology", [
  ["State the Big Bang theory.", 2, ["The universe began from a very small, hot, dense point", "About 13.8 billion years ago and has been expanding ever since"], "The universe started very small, hot and dense around 13.8 billion years ago and has been expanding since."],
  ["What is red-shift?", 2, ["Light from distant galaxies has a longer wavelength (lower frequency) than expected", "Shifted towards the red end of the spectrum"], "Light from distant galaxies is stretched to longer wavelengths, towards red."],
  ["What does red-shift tell us about a galaxy?", 1, ["It is moving away from us"], "That it is moving away from us."],
  ["How does red-shift depend on a galaxy's distance?", 2, ["More distant galaxies have bigger red-shift", "So they are moving away faster"], "The further away a galaxy is, the greater its red-shift and the faster it is receding."],
  ["Explain how the observation in the previous question supports the Big Bang theory.", 2, ["All galaxies moving apart shows the universe is expanding", "Run backwards, everything started from one point"], "It shows the universe is expanding, so in the past it must have been concentrated at one point."],
  ["What is the cosmic microwave background radiation (CMB)?", 2, ["Microwave radiation detected from every direction in space", "Left over from the early universe / Big Bang, now cooled"], "Microwaves coming from all directions, the leftover heat of the Big Bang."],
  ["Explain how the CMB supports the Big Bang theory.", 2, ["Big Bang predicts radiation from the hot early universe", "Expansion has stretched its wavelength into the microwave region"], "The theory predicts leftover radiation, which has been stretched to microwaves by expansion."],
  ["State the equation linking change in wavelength, reference wavelength, velocity of galaxy and speed of light.", 1, ["Δλ ÷ λ₀ = v ÷ c"], "Δλ ÷ λ₀ = v ÷ c"],
  ["A spectral line normally at 500 nm is seen at 510 nm in a galaxy. Calculate the galaxy's speed (c = 3 × 10⁸ m/s).", 3, ["Δλ = 10 nm, so Δλ ÷ λ₀ = 0.02", "v = 0.02 × 300 000 000", "= 6 000 000 m/s"], "v = 0.02 × 3 × 10⁸ = 6 × 10⁶ m/s"],
  ["What does blue-shift tell us?", 1, ["The object is moving towards us"], "That it is coming towards us."],
  ["Explain why the same pattern of lines appears in the spectrum of a distant galaxy and the Sun but in a different position.", 2, ["The same elements are present (same pattern)", "Shifted because the galaxy is moving away (red-shift)"], "The same elements give the same pattern, but it is shifted because the galaxy is moving away."],
  ["Describe how the Steady State theory differed from the Big Bang theory.", 2, ["Steady State: universe has always existed, no beginning", "Matter continuously created as it expands"], "It said the universe had no beginning, with new matter created as it expanded."],
  { stem: "Astronomers measure the red-shift of several galaxies.", table: { head: ["Galaxy", "Distance in million light years", "Recession speed in km/s"], rows: [["A", "100", "2100"], ["B", "200", "4200"], ["C", "400", "8400"]] },
    parts: [
      { p: "(a)", q: "Describe the relationship between distance and speed.", marks: 2, points: ["Speed increases with distance", "Directly proportional (doubling distance doubles speed)"], model: "Speed is directly proportional to distance." },
      { p: "(b)", q: "Predict the speed of a galaxy 300 million light years away.", marks: 1, points: ["6300 km/s"], model: "6300 km/s" },
      { p: "(c)", q: "Explain what these results suggest about the universe.", marks: 2, points: ["The universe is expanding", "Supports the Big Bang theory (galaxies came from one point)"], model: "The universe is expanding, which supports the Big Bang." }
    ] },
  ["Why is the CMB evidence that the Steady State theory is wrong?", 1, ["Steady State cannot explain the CMB (no hot dense beginning)"], "The Steady State theory has no explanation for the CMB."],
  ["Explain why scientists accept the Big Bang theory.", 2, ["It explains both red-shift and the CMB", "Evidence supports it better than other theories"], "It explains both red-shift and the CMB, which other theories can't."],
  ["What is the approximate age of the universe?", 1, ["About 13.8 billion years"], "About 13.8 billion years."],
  ["Explain why the CMB is in the microwave part of the spectrum now.", 2, ["It was originally high-energy (short wavelength) radiation", "Expansion of the universe has stretched its wavelength"], "The expansion of the universe has stretched the original radiation to microwave wavelengths."],
  ["What is a light year?", 1, ["The distance light travels in one year"], "The distance light travels in a year."]
]);

})(window.SUBJECT.parts[1].sections);
