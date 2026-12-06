/* Physics – Year 9 (KS3): waves, electricity and magnetism, matter, space. */
(function (secs) {
const { ri, pick, n, sf, Q, C, tri } = window.PX;
const GW = "Waves", GL = "Electricity and magnetism", GS = "Matter and space";

/* ---------------------------------------------------------------- sound */
secs.push({
  id: "k-sound", group: GW, icon: "🔊", title: "Sound",
  notes: [
    { h: "How sound travels",
      list: ["Sound is made by **vibrations**. The vibrations pass from particle to particle, so sound needs a **medium** (solid, liquid or gas).",
             "Sound **can't travel through a vacuum** – there are no particles.",
             "Sound is a **longitudinal** wave: the particles vibrate **backwards and forwards** in the same direction the wave travels, making **compressions** and **rarefactions**.",
             "Sound travels fastest in **solids** and slowest in **gases**. In air it is about **340 m/s**."],
      diagram: "waveTypes" },
    { h: "Loudness and pitch",
      list: ["**Bigger amplitude** → **louder** sound.", "**Higher frequency** → **higher pitch**. Frequency is measured in **hertz (Hz)**: vibrations per second.",
             "Humans hear about **20 Hz to 20 000 Hz**. Sound above 20 000 Hz is **ultrasound**."],
      diagram: "pitchLoud", caption: "An oscilloscope shows sound as a wave on a screen." },
    { h: "Echoes and hearing",
      list: ["An **echo** is a reflected sound. Soft surfaces absorb sound; hard, smooth ones reflect it.",
             "In the ear, the **eardrum** vibrates, the tiny bones pass the vibrations on, and the **cochlea** turns them into electrical signals for the brain.",
             "A **microphone** turns sound vibrations into an electrical signal; a **loudspeaker** does the reverse."],
      tip: "For echo calculations, the sound goes **there and back**, so halve the total distance." }
  ],
  practice: [
    { title: "Echo distance", gen: () => {
        const t = pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 3]), v = 340, d = v * t / 2;
        return Q(`A girl claps and hears the echo from a cliff ${n(t)} s later. Sound travels at 340 m/s. How far away is the cliff?`, d, "m",
          [`Total distance = speed × time = 340 × ${n(t)} = ${n(v * t)} m`, "That is there and back, so halve it", `distance to cliff = ${n(d)} m`]);
      } },
    { title: "Speed of sound", gen: tri({ eq: "speed = distance ÷ time", base: "B", find: ["A", "C"],
        ctx: ["Sound travels through the air at 340 m/s."], A: { name: "distance", s: "d", u: "m" }, B: { name: "speed", s: "v", u: "m/s", v: [340] }, C: { name: "time", s: "t", u: "s", v: [0.5, 1, 1.5, 2, 2.5, 3, 4, 5] } }) }
  ],
  cards: [
    { q: "What causes sound?", a: "Vibrations." },
    { q: "Why can't sound travel through space?", a: "Space is a vacuum: there are no particles to pass on the vibrations." },
    { q: "What type of wave is sound?", a: "Longitudinal." },
    { q: "What is the speed of sound in air?", a: "About 340 m/s." },
    { q: "What does a bigger amplitude mean?", a: "A louder sound." },
    { q: "What does a higher frequency mean?", a: "A higher pitch." },
    { q: "What is the range of human hearing?", a: "About 20 Hz to 20 000 Hz." },
    { q: "What is ultrasound?", a: "Sound above 20 000 Hz – too high for humans to hear." },
    { q: "What is an echo?", a: "A reflected sound." }
  ],
  quiz: [
    { q: "In which material does sound travel fastest?", options: ["Steel", "Water", "Air", "A vacuum"], answer: 0, explain: "Solids have closely packed particles." },
    { q: "What does the cochlea do?", options: ["Turns vibrations into electrical signals", "Collects sound", "Amplifies sound", "Balances the body"], answer: 0, explain: "It sends signals to the brain." },
    { type: "tf", q: "A sound with a high frequency has a high pitch.", answer: true, explain: "Frequency and pitch go together." },
    { q: "A dog whistle at 30 000 Hz is…", options: ["ultrasound", "infrasound", "very loud", "a transverse wave"], answer: 0, explain: "Above 20 000 Hz." },
    { type: "match", q: "Match each change to its effect.", pairs: [["bigger amplitude", "louder"], ["higher frequency", "higher pitch"], ["soft furnishings", "fewer echoes"]], explain: "Amplitude = loudness, frequency = pitch." }
  ],
  exam: [
    { q: "An astronaut's alarm rings in a jar. Air is pumped out of the jar. Explain what happens to the sound.", marks: 2,
      points: ["The sound gets quieter and then can't be heard", "Sound needs particles (a medium); a vacuum has none"], model: "The sound gets quieter until it can't be heard, because sound vibrations need particles to travel through, and a vacuum has none." },
    { q: "A ship sends a sound pulse down to the sea bed. The echo returns after 0.4 s. Sound travels at 1500 m/s in water. Calculate the depth.", marks: 3,
      points: ["distance = 1500 × 0.4 = 600 m", "this is there and back", "depth = 300 m"], model: "Distance = speed × time = 1500 × 0.4 = 600 m. That's there and back, so the depth is 600 ÷ 2 = 300 m." }
  ],
  words: [
    { w: "vibration", syl: "vi-bra-tion", say: "vye, bray, shun", def: "A quick back-and-forth movement." },
    { w: "longitudinal", syl: "lon-gi-tu-di-nal", say: "lon, jih, tyoo, din, ul", def: "Vibrating along the direction the wave travels." },
    { w: "amplitude", syl: "am-pli-tude", say: "am, plih, tyood", def: "The size of a vibration: how loud." },
    { w: "frequency", syl: "fre-quen-cy", say: "free, kwen, see", def: "Waves per second, in hertz." },
    { w: "oscilloscope", syl: "os-cil-lo-scope", say: "oss, ill, oh, skope", def: "A device that shows a sound wave on a screen." }
  ]
});

/* ---------------------------------------------------------------- light */
secs.push({
  id: "k-light", group: GW, icon: "💡", title: "Light",
  notes: [
    { h: "How light travels",
      list: ["Light travels in **straight lines**, as a **transverse** wave. It can travel through a **vacuum**.",
             "Light is incredibly fast: **300 000 km/s** (3 × 10⁸ m/s). That's why you see lightning before you hear thunder.",
             "**Luminous** objects give out light (the Sun, a bulb). We see other things because light **reflects** off them into our eyes.",
             "**Transparent** materials let light through; **translucent** ones scatter it; **opaque** ones block it, making a **shadow**."] },
    { h: "Reflection",
      diagram: "reflection",
      list: ["**Law of reflection: angle of incidence = angle of reflection.**", "Angles are measured from the **normal** – a line at 90° to the surface.",
             "Smooth surfaces give a clear (**specular**) reflection; rough surfaces **scatter** light (diffuse reflection)."] },
    { h: "Refraction",
      diagram: "refraction",
      list: ["Light **changes speed** when it goes into a different material, so it **changes direction** (unless it hits along the normal).",
             "Into a denser material (air → glass): it slows down and bends **towards** the normal.", "Out into air: it speeds up and bends **away from** the normal.",
             "Refraction makes swimming pools look shallower than they are."] },
    { h: "Colour",
      diagram: "prism",
      list: ["White light is a mixture of colours. A prism splits it into a **spectrum** (dispersion): red, orange, yellow, green, blue, indigo, violet.",
             "A red object **reflects** red light and **absorbs** the other colours.", "A **filter** only lets its own colour through: a green filter absorbs everything except green."] }
  ],
  cards: [
    { q: "How does light travel?", a: "In straight lines, as a transverse wave. It can travel through a vacuum." },
    { q: "What is the speed of light?", a: "300 000 km/s (3 × 10⁸ m/s)." },
    { q: "State the law of reflection.", a: "Angle of incidence = angle of reflection." },
    { q: "What is the normal?", a: "A line drawn at 90° to the surface where the ray hits." },
    { q: "What is refraction?", a: "Light changing direction because it changes speed in a new material." },
    { q: "Which way does light bend going from air into glass?", a: "Towards the normal (it slows down)." },
    { q: "What is dispersion?", a: "Splitting white light into its colours, e.g. with a prism." },
    { q: "Why does a red apple look red?", a: "It reflects red light and absorbs the other colours." },
    { q: "What is an opaque material?", a: "One that doesn't let light through." }
  ],
  quiz: [
    { q: "A ray hits a mirror at 35° to the normal. What is the angle of reflection?", options: ["35°", "55°", "70°", "90°"], answer: 0, explain: "i = r." },
    { q: "What colour does a blue shirt look in red light?", options: ["Black", "Blue", "Red", "Purple"], answer: 0, explain: "It absorbs red and there's no blue light to reflect." },
    { type: "tf", q: "Light slows down when it goes into glass.", answer: true, explain: "That's why it bends." },
    { q: "Which colour is bent the most by a prism?", options: ["Violet", "Red", "Green", "Yellow"], answer: 0, explain: "Violet is refracted most, red least." },
    { type: "match", q: "Match each word to its meaning.", pairs: [["transparent", "lets light straight through"], ["translucent", "lets light through but scatters it"], ["opaque", "blocks light"], ["luminous", "gives out its own light"]], explain: "Know all four." },
    { q: "Why do we see lightning before we hear thunder?", options: ["Light travels much faster than sound", "Sound is made later", "Our eyes are faster than ears", "Light travels in straight lines"], answer: 0, explain: "Light: 300 000 km/s; sound: 340 m/s." }
  ],
  exam: [
    { q: "Draw and describe what happens to a ray of light that enters a glass block at an angle.", marks: 3,
      points: ["It slows down in the glass", "It bends towards the normal going in", "It bends away from the normal coming out (leaves parallel to the original ray)"],
      model: "When the ray enters the glass it slows down and bends towards the normal. When it leaves the glass it speeds up and bends away from the normal, coming out parallel to the original direction." },
    { q: "Explain why a green leaf looks green in white light but black in red light.", marks: 3,
      points: ["White light contains all colours; the leaf reflects green and absorbs the rest", "Red light has no green in it", "The leaf absorbs the red, reflects nothing, so looks black"],
      model: "In white light the leaf reflects green light and absorbs all other colours. Red light contains no green, so the leaf absorbs the red light and reflects nothing, so it looks black." }
  ],
  words: [
    { w: "reflection", syl: "re-flec-tion", say: "ri, flek, shun", def: "Light bouncing off a surface." },
    { w: "refraction", syl: "re-frac-tion", say: "ri, frak, shun", def: "Light bending as it changes speed." },
    { w: "incidence", syl: "in-ci-dence", say: "in, sih, dunss", def: "The incoming ray hits the surface." },
    { w: "translucent", syl: "trans-lu-cent", say: "tranz, loo, sunt", def: "Lets light through but scatters it." },
    { w: "spectrum", syl: "spec-trum", say: "spek, trum", def: "The band of colours in white light." }
  ]
});

/* ---------------------------------------------------------------- electricity */
secs.push({
  id: "k-circuits", group: GL, icon: "🔌", title: "Electric circuits",
  notes: [
    { h: "Current, voltage and resistance",
      list: ["**Current** is the flow of charge (electrons) round a circuit, measured in **amps (A)** with an **ammeter** in **series**.",
             "**Potential difference (voltage)** is the push that drives the current, measured in **volts (V)** with a **voltmeter** in **parallel** (across a component).",
             "**Resistance** is how hard it is for current to flow, measured in **ohms (Ω)**."],
      eq: "voltage = current × resistance (V = I × R)" },
    { h: "Circuit symbols", diagram: "symbols" },
    { h: "Series and parallel",
      diagram: "seriesParallel",
      list: ["**Series**: one loop. The **current is the same** everywhere. The voltage of the battery is **shared** between components. If one lamp breaks, they all go out.",
             "**Parallel**: separate branches. The current **splits** between branches and adds up again. Each branch gets the **full battery voltage**. One lamp can break and the others stay on – that's why houses are wired in parallel."] },
    { h: "Static electricity",
      p: ["Rubbing two insulators together moves **electrons** from one to the other. The one that gains electrons becomes **negative**; the one that loses them becomes **positive**. **Like charges repel; opposite charges attract.**"] }
  ],
  practice: [
    { title: "V = I × R", gen: tri({ eq: "voltage = current × resistance", base: "A",
        ctx: ["A resistor is connected to a power supply.", "A lamp is part of a circuit."], A: { name: "voltage", s: "V", u: "V" },
        B: { name: "current", s: "I", u: "A", v: [0.1, 0.2, 0.25, 0.5, 1, 1.5, 2, 3] }, C: { name: "resistance", s: "R", u: "Ω", v: [4, 5, 6, 10, 12, 20, 24, 40, 60] } }) },
    { title: "Current in parallel", gen: () => {
        const a = pick([0.2, 0.3, 0.4, 0.5, 1, 1.5]), b = pick([0.1, 0.2, 0.6, 0.8, 1, 2]);
        return Q(`Two lamps are in parallel. ${n(a)} A flows through one lamp and ${n(b)} A through the other. What current flows from the battery?`, sf(a + b, 6), "A",
          ["In parallel, the branch currents add up to the total", `${n(a)} + ${n(b)} = ${n(sf(a + b, 6))} A`]);
      } },
    { title: "Voltage in series", gen: () => {
        const t = pick([6, 9, 12, 24]), a = pick([1, 2, 3, 4, 5].filter(x => x < t));
        return Q(`A ${t} V battery is connected to two lamps in series. The voltage across one lamp is ${a} V. What is the voltage across the other lamp?`, t - a, "V",
          ["In series, the battery voltage is shared", `${t} − ${a} = ${t - a} V`]);
      } }
  ],
  cards: [
    { q: "What is electric current?", a: "The flow of electric charge (electrons) around a circuit. Measured in amps (A)." },
    { q: "How is an ammeter connected?", a: "In series." },
    { q: "How is a voltmeter connected?", a: "In parallel (across the component)." },
    { q: "What is the unit of resistance?", a: "The ohm (Ω)." },
    { q: "What is the equation linking V, I and R?", a: "V = I × R" },
    { q: "In a series circuit, how does the current compare at different points?", a: "It is the same everywhere." },
    { q: "In a parallel circuit, what happens to the current?", a: "It splits between the branches and adds up again." },
    { q: "Why are houses wired in parallel?", a: "Each appliance gets the full voltage and can be switched on and off separately." },
    { q: "What happens to an insulator rubbed with a cloth that gains electrons?", a: "It becomes negatively charged." }
  ],
  quiz: [
    { q: "A lamp has 6 V across it and 2 A through it. What is its resistance?", options: ["3 Ω", "12 Ω", "8 Ω", "0.33 Ω"], answer: 0, explain: "R = V ÷ I = 6 ÷ 2." },
    { q: "Three lamps are in series with a 12 V supply. They are identical. What's the voltage across each?", options: ["4 V", "12 V", "36 V", "3 V"], answer: 0, explain: "The voltage is shared equally." },
    { type: "tf", q: "In a series circuit, if one lamp breaks the others stay on.", answer: false, explain: "There's only one loop, so the circuit is broken." },
    { q: "Which particles move in a metal wire to make a current?", options: ["Electrons", "Protons", "Neutrons", "Atoms"], answer: 0, explain: "Free electrons carry the charge." },
    { q: "Two charged balloons push apart. They must have…", options: ["the same charge", "opposite charges", "no charge", "a magnetic field"], answer: 0, explain: "Like charges repel." },
    { type: "match", q: "Match each quantity to its unit.", pairs: [["current", "amp (A)"], ["voltage", "volt (V)"], ["resistance", "ohm (Ω)"]], explain: "Learn these units." }
  ],
  exam: [
    { q: "Describe the differences between how current and voltage behave in series and parallel circuits.", marks: 4,
      points: ["Series: current is the same everywhere", "Series: voltage is shared between components", "Parallel: current splits between branches (adds up to the total)", "Parallel: each branch has the same voltage as the supply"],
      model: "In a series circuit the current is the same at every point and the supply voltage is shared between the components. In a parallel circuit the current splits between the branches and the branch currents add up to the total, while each branch gets the full supply voltage." },
    { q: "A 12 V supply drives a current of 0.5 A through a heater. Calculate the resistance of the heater.", marks: 2,
      points: ["R = V ÷ I", "12 ÷ 0.5 = 24 Ω"], model: "R = V ÷ I = 12 ÷ 0.5 = 24 Ω." }
  ],
  words: [
    { w: "current", syl: "cur-rent", say: "kur, rent", def: "The flow of charge, in amps." },
    { w: "voltage", syl: "volt-age", say: "vole, tij", def: "The push driving the current, in volts." },
    { w: "resistance", syl: "re-sis-tance", say: "ri, ziss, tunss", def: "How hard it is for current to flow, in ohms." },
    { w: "parallel", syl: "par-al-lel", say: "pa, ruh, lel", def: "Connected on separate branches." },
    { w: "ammeter", syl: "am-me-ter", say: "am, ee, ter", def: "Measures current; connected in series." }
  ]
});

/* ---------------------------------------------------------------- magnets */
secs.push({
  id: "k-magnets", group: GL, icon: "🧲", title: "Magnets and electromagnets",
  notes: [
    { h: "Magnets",
      list: ["Every magnet has a **north (N)** and **south (S)** pole. **Like poles repel; opposite poles attract.**",
             "**Magnetic materials**: iron, steel, nickel and cobalt. Most metals (copper, aluminium) are **not** magnetic.",
             "A **magnetic field** is the area around a magnet where it has an effect. Field lines go from **N to S**. Closer lines mean a stronger field.",
             "You can map a field with **plotting compasses** or iron filings. The Earth has its own magnetic field, so a compass points north."],
      diagram: "barMagnet" },
    { h: "Electromagnets",
      diagram: "electromagnet",
      list: ["A current in a wire makes a magnetic field around it. Coiling the wire (a **solenoid**) makes the field stronger.",
             "Make it stronger with **more turns**, **more current** or an **iron core**.",
             "Unlike a permanent magnet, an electromagnet can be **switched off**. Uses: scrapyard cranes, electric bells, relays, MRI scanners."] },
    { h: "The motor effect",
      p: ["A wire carrying a current in a magnetic field feels a **force**. This makes **electric motors** spin. Reverse the current or the magnet and the force reverses."] }
  ],
  cards: [
    { q: "What happens when two north poles are brought together?", a: "They repel." },
    { q: "Name four magnetic metals.", a: "Iron, steel, nickel, cobalt." },
    { q: "Which way do magnetic field lines point?", a: "From north to south." },
    { q: "How can you show the shape of a magnetic field?", a: "Plotting compasses or iron filings." },
    { q: "What is an electromagnet?", a: "A coil of wire carrying a current, usually around an iron core." },
    { q: "Give three ways to make an electromagnet stronger.", a: "More turns of wire, more current, add an iron core." },
    { q: "Why is an electromagnet useful in a scrapyard crane?", a: "It can be switched off to drop the metal." },
    { q: "What is the motor effect?", a: "A current-carrying wire in a magnetic field feels a force." }
  ],
  quiz: [
    { q: "Which metal is NOT magnetic?", options: ["Copper", "Iron", "Nickel", "Cobalt"], answer: 0, explain: "Only iron, steel, nickel and cobalt are." },
    { type: "tf", q: "A north pole attracts a south pole.", answer: true, explain: "Opposites attract." },
    { q: "Where is a bar magnet's field strongest?", options: ["At the poles", "In the middle", "Far away", "It's the same everywhere"], answer: 0, explain: "Field lines are closest at the poles." },
    { q: "Which change makes an electromagnet weaker?", options: ["Fewer turns of wire", "More current", "Adding an iron core", "More turns"], answer: 0, explain: "Fewer turns = weaker field." },
    { type: "match", q: "Match each use to the reason.", pairs: [["scrapyard crane", "can be switched off"], ["compass", "lines up with Earth's field"], ["electric motor", "force on a wire in a field"]], explain: "Magnetism has many uses." }
  ],
  exam: [
    { q: "Describe how you could make an electromagnet and test how its strength depends on the number of turns.", marks: 4,
      points: ["Wrap insulated wire around an iron nail; connect to a power supply", "Count how many paper clips it picks up", "Change the number of turns (e.g. 10, 20, 30)", "Keep the current the same (control variable); repeat"],
      model: "Wrap insulated wire around an iron nail and connect it to a power supply. Count how many paper clips it can pick up. Repeat with 10, 20, 30… turns, keeping the current and the nail the same. Repeat each test and find a mean." },
    { q: "Explain why an electromagnet is used rather than a permanent magnet in a scrapyard crane.", marks: 2,
      points: ["The electromagnet can be turned off", "so the scrap metal can be dropped where it is needed"], model: "An electromagnet can be switched off by turning off the current, so the crane can drop the metal. A permanent magnet can't be switched off." }
  ],
  words: [
    { w: "magnetic", syl: "mag-net-ic", say: "mag, net, ick", def: "Attracted by a magnet." },
    { w: "electromagnet", syl: "e-lec-tro-mag-net", say: "ih, lek, tro, mag, net", def: "A magnet made by a current in a coil." },
    { w: "solenoid", syl: "so-le-noid", say: "sol, uh, noyd", def: "A long coil of wire." },
    { w: "compass", syl: "com-pass", say: "kum, pus", def: "A small magnet that points along a field." },
    { w: "repel", syl: "re-pel", say: "ri, pel", def: "Push away." }
  ]
});

/* ---------------------------------------------------------------- matter */
secs.push({
  id: "k-matter", group: GS, icon: "🧊", title: "Particles, density and changes of state",
  notes: [
    { h: "The particle model",
      diagram: "particles",
      table: { head: ["", "Solid", "Liquid", "Gas"], rows: [["Arrangement", "regular, touching", "random, touching", "random, far apart"], ["Movement", "vibrate on the spot", "slide past each other", "move fast in all directions"], ["Shape", "fixed", "takes the shape of the container", "fills the container"], ["Compress?", "no", "no", "yes"]] } },
    { h: "Changes of state",
      list: ["**Melting** (solid → liquid), **freezing** (liquid → solid), **boiling/evaporating** (liquid → gas), **condensing** (gas → liquid), **subliming** (solid → gas).",
             "During a change of state the **temperature stays the same**: the energy is used to break the bonds between particles.",
             "Changes of state are **physical changes**: mass is conserved and they can be reversed."] },
    { h: "Density",
      eq: "density = mass ÷ volume",
      list: ["Units: **g/cm³** or **kg/m³**. Water has a density of **1 g/cm³** (1000 kg/m³).",
             "Objects **less dense than water float**; denser ones sink.",
             "Gases have a low density because the particles are far apart.",
             "Find the volume of an irregular object by **displacement**: lower it into a measuring cylinder (or eureka can) and see how much the water rises."] },
    { h: "Diffusion and gas pressure",
      list: ["**Diffusion**: particles spread from where there are many to where there are few. It is faster in gases and when hotter.",
             "Gas particles hit the walls of their container, causing **gas pressure**. Heating the gas makes the particles faster, so the pressure goes up."] }
  ],
  practice: [
    { title: "Density", gen: tri({ eq: "density = mass ÷ volume", base: "B",
        ctx: ["A block of metal is measured.", "A stone is put on a balance and its volume found by displacement.", "A piece of wood is measured."],
        A: { name: "mass", s: "m", u: "g" }, B: { name: "density", s: "ρ", u: "g/cm³", v: [0.5, 0.8, 1.2, 2.5, 2.7, 7.9, 8.9, 11.3, 19.3] }, C: { name: "volume", s: "V", u: "cm³", v: [2, 4, 5, 10, 12, 20, 25, 40, 50] } }) },
    { title: "Float or sink?", gen: () => {
        const m = pick([20, 30, 45, 60, 80, 120]), v = pick([25, 40, 50, 60, 100]), d = sf(m / v, 3), fl = d < 1;
        return C(`An object has a mass of ${m} g and a volume of ${v} cm³. Will it float or sink in water (density 1 g/cm³)?`,
          [fl ? "It floats" : "It sinks", fl ? "It sinks" : "It floats"], [`density = ${m} ÷ ${v} = ${n(d)} g/cm³`, fl ? "This is less than 1 g/cm³, so it floats" : "This is more than 1 g/cm³, so it sinks"]);
      } }
  ],
  cards: [
    { q: "Describe the particles in a solid.", a: "Close together in a regular pattern, vibrating on the spot." },
    { q: "Describe the particles in a gas.", a: "Far apart, moving quickly in random directions." },
    { q: "What happens to temperature while a substance melts?", a: "It stays the same." },
    { q: "What is sublimation?", a: "Changing straight from a solid to a gas." },
    { q: "What is the equation for density?", a: "density = mass ÷ volume" },
    { q: "What is the density of water?", a: "1 g/cm³ (1000 kg/m³)." },
    { q: "How do you find the volume of an irregular stone?", a: "Displacement: measure how much water it pushes up in a measuring cylinder." },
    { q: "What is diffusion?", a: "Particles spreading from an area of high concentration to low concentration." },
    { q: "What causes gas pressure?", a: "Gas particles colliding with the walls of the container." }
  ],
  quiz: [
    { q: "A 40 g block has a volume of 20 cm³. What is its density?", options: ["2 g/cm³", "800 g/cm³", "0.5 g/cm³", "60 g/cm³"], answer: 0, explain: "40 ÷ 20 = 2." },
    { q: "What is condensing?", options: ["Gas → liquid", "Liquid → gas", "Solid → liquid", "Liquid → solid"], answer: 0, explain: "Like water on a cold window." },
    { type: "tf", q: "Gases can be compressed because their particles are far apart.", answer: true, explain: "There's space to squash them into." },
    { q: "Which will float in water?", options: ["Wood, density 0.6 g/cm³", "Iron, 7.9 g/cm³", "Glass, 2.5 g/cm³", "Lead, 11.3 g/cm³"], answer: 0, explain: "Less dense than water (1 g/cm³)." },
    { type: "match", q: "Match each change of state.", pairs: [["melting", "solid → liquid"], ["freezing", "liquid → solid"], ["evaporating", "liquid → gas"], ["subliming", "solid → gas"]], explain: "Learn all five changes." },
    { q: "Why does a balloon's pressure rise when it is heated?", options: ["Particles move faster and hit the walls harder and more often", "Particles get bigger", "More particles appear", "Particles stop moving"], answer: 0, explain: "Faster particles = more forceful collisions." }
  ],
  exam: [
    { q: "Describe how to find the density of an irregular stone.", marks: 4,
      points: ["Measure the mass on a balance", "Part-fill a measuring cylinder with water and read the volume", "Lower the stone in and read the new volume; the difference is the stone's volume", "density = mass ÷ volume"],
      model: "Measure the stone's mass with a balance. Read the volume of water in a measuring cylinder, then lower the stone in and read the new level. The rise is the stone's volume. Density = mass ÷ volume." },
    { q: "Use the particle model to explain why a solid has a fixed shape but a liquid does not.", marks: 2,
      points: ["Solid particles are held in fixed positions by strong forces; they only vibrate", "Liquid particles can move past each other, so they flow"], model: "In a solid the particles are held in fixed positions and only vibrate, so the shape is fixed. In a liquid the particles can slide past each other, so the liquid flows and takes the shape of its container." }
  ],
  words: [
    { w: "density", syl: "den-si-ty", say: "den, sih, tee", def: "Mass per unit volume." },
    { w: "sublimation", syl: "sub-li-ma-tion", say: "sub, lih, may, shun", def: "Solid turning straight into gas." },
    { w: "condensation", syl: "con-den-sa-tion", say: "con, den, say, shun", def: "Gas turning into liquid." },
    { w: "diffusion", syl: "dif-fu-sion", say: "dih, fyoo, zhun", def: "Particles spreading out." },
    { w: "displacement", syl: "dis-place-ment", say: "diss, place, ment", def: "Water pushed aside by an object." }
  ]
});

/* ---------------------------------------------------------------- space */
secs.push({
  id: "k-space", group: GS, icon: "🪐", title: "Space",
  notes: [
    { h: "Our place in the Universe",
      diagram: "solarSystem",
      list: ["The **Solar System** is the Sun and everything that orbits it: 8 planets, dwarf planets, moons, asteroids and comets.",
             "The Sun is one star in the **Milky Way** galaxy. The **Universe** contains billions of galaxies.",
             "Distances are huge, so astronomers use the **light year**: the distance light travels in a year (about 9.5 million million km)."],
      tip: "Planet order: **My Very Easy Method Just Speeds Up Naming** (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune)." },
    { h: "Gravity",
      list: ["Every mass attracts every other mass. The force is bigger for **bigger masses** and **smaller distances**.",
             "Gravity keeps the Moon orbiting the Earth and the planets orbiting the Sun.",
             "Your weight depends on **g**: Earth 10 N/kg, Moon 1.6 N/kg, Jupiter about 25 N/kg."] },
    { h: "Days, years and seasons",
      list: ["A **day** is one spin of the Earth on its axis (24 hours). The Sun appears to rise and set because the Earth spins.",
             "A **year** is one orbit of the Sun (365¼ days).",
             "**Seasons** happen because the Earth's axis is **tilted**. In UK summer, the northern half leans towards the Sun: days are longer and the Sun is higher, so its rays are more concentrated.",
             "The Moon's **phases** happen because we see different amounts of its sunlit half as it orbits us (about 28 days)."],
      tip: "Seasons are NOT caused by the Earth being closer to the Sun." }
  ],
  practice: [
    { title: "Weight on planets", gen: () => {
        const [p, g] = pick([["the Moon", 1.6], ["Mars", 3.7], ["Jupiter", 25], ["Venus", 8.9], ["Earth", 10]]), m = pick([5, 10, 40, 50, 60, 75, 100]);
        return pick([
          Q(`A rover has a mass of ${m} kg. What is its weight on ${p}, where g = ${g} N/kg?`, m * g, "N", ["weight = mass × g", `W = ${m} × ${g} = ${n(m * g)} N`]),
          Q(`An object weighs ${n(m * g)} N on ${p}, where g = ${g} N/kg. What is its mass?`, m, "kg", ["mass = weight ÷ g", `m = ${n(m * g)} ÷ ${g} = ${m} kg`])]);
      } }
  ],
  cards: [
    { q: "List the planets in order from the Sun.", a: "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune." },
    { q: "What is a galaxy?", a: "A huge group of billions of stars. Ours is the Milky Way." },
    { q: "What is a light year?", a: "The distance light travels in one year." },
    { q: "What causes day and night?", a: "The Earth spinning on its axis." },
    { q: "What causes the seasons?", a: "The tilt of the Earth's axis." },
    { q: "Why are summer days warmer?", a: "Days are longer and the Sun is higher, so its energy is more concentrated." },
    { q: "What keeps the planets in orbit?", a: "The Sun's gravity." },
    { q: "What two things affect the size of the gravitational force?", a: "The masses of the objects and the distance between them." }
  ],
  quiz: [
    { q: "Which planet is closest to the Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: 0, explain: "My Very Easy Method…" },
    { q: "How long does the Earth take to orbit the Sun?", options: ["About 365 days", "24 hours", "28 days", "12 hours"], answer: 0, explain: "One year." },
    { type: "tf", q: "It is summer in the UK because Earth is nearer the Sun.", answer: false, explain: "It's because of the tilt of Earth's axis." },
    { q: "Why do we see phases of the Moon?", options: ["We see different amounts of its lit half", "Earth's shadow covers it", "It makes its own light", "Clouds block it"], answer: 0, explain: "Earth's shadow only matters in an eclipse." },
    { q: "What is a light year a measure of?", options: ["Distance", "Time", "Brightness", "Speed"], answer: 0, explain: "It's a distance, despite the name." },
    { type: "match", q: "Match each object to its description.", pairs: [["star", "makes its own light"], ["planet", "orbits a star"], ["moon", "orbits a planet"], ["galaxy", "billions of stars"]], explain: "Know the sizes and order." }
  ],
  exam: [
    { q: "Explain why it is warmer in the UK in summer than in winter.", marks: 3,
      points: ["The Earth's axis is tilted", "In summer the northern hemisphere tilts towards the Sun", "Longer days and the Sun is higher, so its energy is more concentrated on each square metre"],
      model: "The Earth's axis is tilted. In summer the northern hemisphere leans towards the Sun, so the days are longer and the Sun is higher in the sky. The Sun's rays are more concentrated, heating the ground more." },
    { q: "An astronaut has a mass of 80 kg. Explain why his weight is less on the Moon but his mass is the same.", marks: 3,
      points: ["Mass is the amount of matter – doesn't change", "Weight = mass × g", "g on the Moon (1.6 N/kg) is smaller than on Earth (10 N/kg) because the Moon has less mass"],
      model: "Mass is the amount of matter in his body, so it doesn't change. Weight is the force of gravity: W = m × g. The Moon has less mass than the Earth, so g is only 1.6 N/kg, and his weight falls from 800 N to 128 N." }
  ],
  words: [
    { w: "galaxy", syl: "gal-ax-y", say: "gal, ax, ee", def: "A huge collection of stars." },
    { w: "orbit", syl: "or-bit", say: "or, bit", def: "The path of one object around another." },
    { w: "hemisphere", syl: "hem-i-sphere", say: "hem, ee, sfeer", def: "Half of the Earth." },
    { w: "satellite", syl: "sat-el-lite", say: "sat, uh, lite", def: "Anything that orbits a planet." },
    { w: "universe", syl: "u-ni-verse", say: "you, nih, verse", def: "Everything that exists, including all galaxies." }
  ]
});

})(window.SUBJECT.parts[0].sections);
