/* More exam questions for IGCSE Physics (4PH1): waves, energy, solids liquids and gases.
   Same format as more-ks3.js. Written for this app in the style of Edexcel 4PH1. Use g = 10 N/kg. */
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

/* ---------------------------------------------------------------- 3(b) Properties of waves */
Q("ig-waves", [
  ["Define the amplitude of a wave.", 1, ["The maximum displacement from the rest (undisturbed) position"], "The largest distance of a point on the wave from its rest position."],
  ["Define the wavelength of a wave.", 1, ["The distance from one point on a wave to the same point on the next wave (e.g. crest to crest)"], "The distance between two neighbouring crests."],
  ["Define frequency and give its unit.", 2, ["The number of waves passing a point per second", "Hertz (Hz)"], "The number of waves passing a point each second, measured in hertz."],
  ["State what waves transfer.", 2, ["Energy (and information)", "Without transferring matter"], "Waves transfer energy and information but not matter."],
  ["A wave has a frequency of 5 Hz and a wavelength of 2 m. Calculate its speed.", 2, ["v = f × λ = 5 × 2", "= 10 m/s"], "5 × 2 = 10 m/s"],
  ["A sound wave of speed 340 m/s has a wavelength of 0.5 m. Calculate its frequency.", 2, ["f = v ÷ λ = 340 ÷ 0.5", "= 680 Hz"], "340 ÷ 0.5 = 680 Hz"],
  ["A wave has a time period of 0.02 s. Calculate its frequency.", 2, ["f = 1 ÷ T = 1 ÷ 0.02", "= 50 Hz"], "1 ÷ 0.02 = 50 Hz"],
  ["Give one example of a transverse wave and one of a longitudinal wave.", 2, ["Transverse: light / any EM wave / water waves / waves on a string", "Longitudinal: sound / ultrasound / P-waves"], "Light is transverse; sound is longitudinal."],
  ["What is the Doppler effect?", 2, ["Change in observed frequency / wavelength", "When the source moves relative to the observer"], "The change in frequency and wavelength heard or seen when the source is moving."],
  ["What happens to the speed, frequency and wavelength of water waves as they move into shallower water?", 3, ["Speed decreases", "Frequency stays the same", "Wavelength decreases"], "They slow down, keep the same frequency and get a shorter wavelength."],
  ["What is diffraction?", 1, ["The spreading out of waves as they pass through a gap or around an obstacle"], "Waves spreading out through a gap or around an edge."],
  ["When is diffraction most noticeable?", 1, ["When the gap is about the same size as the wavelength"], "When the gap is similar in size to the wavelength."],
  ["Explain why you can hear someone around a corner but not see them.", 2, ["Sound has a long wavelength (similar to doorways), so diffracts a lot", "Light has a tiny wavelength, so hardly diffracts"], "Sound waves have wavelengths similar to doorways so they spread round corners; light's wavelength is far too small."],
  { stem: "A student uses a ripple tank to measure the speed of water waves. A strobe makes the waves appear still. She measures 10 wavelengths as 25 cm. The wave generator has a frequency of 8 Hz.",
    parts: [
      { p: "(a)", q: "Calculate the wavelength in metres.", marks: 2, points: ["25 ÷ 10 = 2.5 cm", "= 0.025 m"], model: "2.5 cm = 0.025 m" },
      { p: "(b)", q: "Calculate the speed of the waves.", marks: 2, points: ["v = 8 × 0.025", "= 0.2 m/s"], model: "8 × 0.025 = 0.2 m/s" },
      { p: "(c)", q: "Explain why she measures 10 wavelengths rather than one.", marks: 1, points: ["Reduces the uncertainty / more accurate (a single wavelength is very small)"], model: "Measuring several and dividing reduces the error." }
    ] },
  ["Describe how to measure the speed of waves on a stretched string.", 3, ["Use a vibration generator at a known frequency", "Measure the length of several half-wavelengths of the standing wave with a metre rule to find λ", "Calculate v = f × λ"], "Set the frequency on the generator, measure the wavelength of the standing wave with a ruler, and use v = f × λ."],
  ["Explain why the frequency of a wave does not change when it enters a new medium.", 1, ["Frequency is set by the source"], "The frequency is fixed by the source."],
  ["Explain why a wave diagram for a longitudinal wave shows compressions and rarefactions.", 2, ["Compressions: particles close together", "Rarefactions: particles spread out"], "Compressions are where particles are squashed together; rarefactions are where they are spread apart."]
]);

/* ---------------------------------------------------------------- 3(c) The electromagnetic spectrum */
Q("ig-em", [
  ["List the electromagnetic spectrum in order of increasing frequency.", 2, ["Radio, microwaves, infrared, visible", "Ultraviolet, X-rays, gamma rays"], "Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma."],
  ["Which part of the EM spectrum has the longest wavelength?", 1, ["Radio waves"], "Radio waves."],
  ["Give the speed of electromagnetic waves in a vacuum.", 1, ["3 × 10⁸ m/s (300 000 000 m/s)"], "300 000 000 m/s"],
  ["List the colours of visible light from longest to shortest wavelength.", 1, ["Red, orange, yellow, green, blue, indigo, violet"], "Red, orange, yellow, green, blue, indigo, violet."],
  ["Give one use of each: radio waves, microwaves, infrared.", 3, ["Radio: broadcasting / communications", "Microwaves: cooking / satellite communications / mobile phones", "Infrared: heaters / night vision / remote controls / optical fibres"], "Radio for broadcasting, microwaves for cooking and phones, infrared for heaters and remote controls."],
  ["Give one use of each: ultraviolet, X-rays, gamma rays.", 3, ["Ultraviolet: fluorescent lamps / security marking / sterilising water", "X-rays: observing internal structure of objects / medical X-rays", "Gamma: sterilising food and medical equipment / treating cancer"], "UV in security pens, X-rays for imaging bones, gamma for sterilising equipment."],
  ["Give one harmful effect of each: microwaves, infrared, ultraviolet.", 3, ["Microwaves: internal heating of body tissue", "Infrared: skin burns", "Ultraviolet: damage to surface cells and eyes / skin cancer / blindness"], "Microwaves heat body tissue, infrared burns skin and UV damages skin and eyes."],
  ["Give the harmful effect of X-rays and gamma rays.", 2, ["Mutation or damage to cells in the body", "Can cause cancer"], "They can damage cells and cause mutations leading to cancer."],
  ["Explain why gamma rays are more dangerous than radio waves.", 2, ["Higher frequency, so more energy", "Ionising – can damage DNA"], "Gamma rays have a much higher frequency and energy, so they ionise and damage cells."],
  ["Explain why X-rays are used to look at bones.", 2, ["X-rays pass through soft tissue", "But are absorbed by bone, so bones show up"], "They pass through flesh but are absorbed by bone, leaving a shadow image."],
  ["Explain why radiographers stand behind a screen when taking X-rays.", 2, ["They take many X-rays each day", "Repeated exposure would increase their risk of cell damage / cancer"], "They would get large doses over time, which could cause cancer."],
  { stem: "A satellite TV signal is transmitted using microwaves with a frequency of 12 GHz (12 000 000 000 Hz).",
    parts: [
      { p: "(a)", q: "Calculate the wavelength of the microwaves.", marks: 3, points: ["λ = v ÷ f", "= 300 000 000 ÷ 12 000 000 000", "= 0.025 m"], model: "300 000 000 ÷ 12 000 000 000 = 0.025 m (2.5 cm)" },
      { p: "(b)", q: "Explain why microwaves rather than radio waves are used to communicate with satellites.", marks: 2, points: ["Microwaves pass through the atmosphere / ionosphere", "Long radio waves are reflected by the ionosphere"], model: "Microwaves pass through the atmosphere to the satellite, while some radio waves are reflected back." }
    ] },
  ["State two properties shared by all EM waves (other than travelling at the same speed in a vacuum).", 2, ["Transverse", "Can travel through a vacuum / transfer energy / can be reflected and refracted"], "They are all transverse and can travel through a vacuum."],
  ["Explain how a microwave oven heats food.", 2, ["Microwaves are absorbed by water molecules in the food", "Which gain energy and heat the food"], "Water molecules in the food absorb the microwaves and heat up."],
  ["Explain why sunscreen helps prevent skin cancer.", 2, ["Absorbs / blocks ultraviolet radiation", "Less UV reaches skin cells, so less damage"], "It blocks UV, so less reaches and damages skin cells."],
  ["Describe how infrared cameras help find people trapped in collapsed buildings.", 2, ["Warm bodies emit more infrared", "The camera detects infrared and shows warmer areas"], "People are warmer than the rubble, so they show up on an infrared camera."],
  ["Explain how optical fibres use infrared or visible light.", 2, ["Light is sent along the glass fibre", "By total internal reflection, carrying information / internet data"], "Light carries data along glass fibres by total internal reflection."],
  ["Explain why ultraviolet is used to sterilise water.", 1, ["UV kills bacteria / microorganisms"], "Ultraviolet kills bacteria in the water."]
]);

/* ---------------------------------------------------------------- 3(d) Light: reflection and refraction */
Q("ig-light", [
  ["State the law of reflection.", 1, ["Angle of incidence = angle of reflection (measured from the normal)"], "The angle of incidence equals the angle of reflection."],
  ["Describe the image formed in a plane mirror.", 3, ["Virtual / upright", "Same size as the object", "Same distance behind the mirror as the object is in front; laterally inverted"], "Virtual, upright, the same size, laterally inverted and as far behind the mirror as the object is in front."],
  ["Explain what happens to a ray of light as it enters glass from air at an angle.", 2, ["It slows down", "Bends towards the normal"], "It slows down and bends towards the normal."],
  ["Light enters glass at 40° and refracts at 25°. Calculate the refractive index.", 2, ["n = sin 40 ÷ sin 25", "= 0.643 ÷ 0.423 = 1.52"], "sin 40 ÷ sin 25 = 1.52"],
  ["Glass has a refractive index of 1.5. Light enters at 30°. Calculate the angle of refraction.", 3, ["sin r = sin i ÷ n = sin 30 ÷ 1.5", "= 0.5 ÷ 1.5 = 0.333", "r = 19.5°"], "sin r = 0.5 ÷ 1.5 = 0.333, so r = 19.5°"],
  ["State the equation linking critical angle and refractive index.", 1, ["sin c = 1 ÷ n"], "sin c = 1 ÷ n"],
  ["Glass has a refractive index of 1.5. Calculate its critical angle.", 2, ["sin c = 1 ÷ 1.5 = 0.667", "c = 41.8°"], "sin c = 0.667, so c = 41.8°"],
  ["State the two conditions needed for total internal reflection.", 2, ["Light travels from a denser to a less dense medium (e.g. glass to air)", "Angle of incidence greater than the critical angle"], "Light must go from a denser material towards a less dense one, at an angle bigger than the critical angle."],
  ["Explain what happens to light hitting a glass–air boundary exactly at the critical angle.", 1, ["It refracts along the boundary (angle of refraction 90°)"], "It travels along the boundary, with a refraction angle of 90°."],
  ["Give two uses of total internal reflection.", 2, ["Optical fibres for communications", "Endoscopes / periscopes with prisms / bicycle reflectors"], "Optical fibres and endoscopes."],
  ["Explain how a 45° prism can turn a light ray through 90°.", 2, ["Ray hits the long face at 45°, which is greater than the critical angle (42°)", "So it is totally internally reflected"], "The ray hits the inside face at 45°, more than the critical angle, so it is totally reflected through 90°."],
  ["Explain why a ray entering a glass block along the normal does not bend.", 1, ["Angle of incidence is zero, so no change in direction (it still slows down)"], "It meets the surface at 0°, so it doesn't change direction."],
  { stem: "A student shines rays into a semicircular glass block at different angles and measures the angles of refraction.", table: { head: ["Angle i in air in °", "20", "40", "60"], rows: [["Angle r in glass in °", "13", "25", "35"]] },
    parts: [
      { p: "(a)", q: "Calculate the refractive index from the 60° result.", marks: 2, points: ["sin 60 ÷ sin 35 = 0.866 ÷ 0.574", "= 1.51"], model: "0.866 ÷ 0.574 = 1.51" },
      { p: "(b)", q: "Describe how she could use the results to get a more reliable value of n.", marks: 2, points: ["Plot sin i against sin r", "Gradient = n (or calculate n for each and average)"], model: "Plot sin i against sin r; the gradient is the refractive index." },
      { p: "(c)", q: "Why is a semicircular block used for finding the critical angle?", marks: 1, points: ["Ray aimed at the centre enters the curved side along a normal, so it doesn't bend there"], model: "Light aimed at the centre enters the curved face along the normal, so it only refracts at the flat face." }
    ] },
  ["Explain why diamonds sparkle.", 2, ["High refractive index means a small critical angle (about 24°)", "Light is totally internally reflected many times before leaving"], "Diamond's small critical angle means light reflects many times inside before escaping."],
  ["Explain why a straw looks bent in a glass of water.", 2, ["Light from the straw refracts as it leaves the water", "Bends away from the normal, so the straw appears in a different place"], "Light from the underwater part bends as it leaves the water, so that part looks shifted."],
  ["Explain why light slows down when it enters glass but speeds up again when it leaves.", 1, ["Speed depends on the medium – light is slower in denser optical materials"], "Light travels more slowly in glass than in air."],
  ["Describe how an endoscope lets a doctor see inside a patient.", 2, ["Bundle of optical fibres carries light into the body", "Another bundle carries the reflected image back by total internal reflection"], "Some fibres carry light in, others bring the image back out by total internal reflection."]
]);

/* ---------------------------------------------------------------- 3(e) Sound */
Q("ig-sound", [
  ["State the range of human hearing.", 2, ["20 Hz", "to 20 000 Hz"], "About 20 Hz to 20 000 Hz."],
  ["Explain why sound cannot travel through a vacuum.", 1, ["Sound needs particles (a medium) to pass on vibrations"], "Sound needs particles to vibrate, and a vacuum has none."],
  ["Explain how sound travels through air.", 2, ["Air particles vibrate backwards and forwards (longitudinal)", "Forming compressions and rarefactions that pass on the energy"], "Air particles vibrate back and forth, creating compressions and rarefactions that carry the energy."],
  ["How is the pitch of a sound related to its frequency?", 1, ["Higher frequency means higher pitch"], "The higher the frequency, the higher the pitch."],
  ["How is the loudness of a sound related to its amplitude?", 1, ["Larger amplitude means louder"], "A bigger amplitude gives a louder sound."],
  ["An oscilloscope trace shows a wave. The sound is made louder and higher pitched. Describe how the trace changes.", 2, ["Taller waves (larger amplitude)", "More waves across the screen (shorter period)"], "The waves get taller and closer together."],
  ["Describe how to measure the frequency of a sound using a microphone and oscilloscope.", 3, ["Connect the microphone to the oscilloscope and display the wave", "Measure the time period from the number of squares × timebase", "f = 1 ÷ T"], "Display the wave, read its period from the screen using the timebase, then calculate f = 1 ÷ T."],
  ["An oscilloscope timebase is 1 ms per square. One wave covers 5 squares. Calculate the frequency.", 3, ["T = 5 × 1 ms = 5 ms = 0.005 s", "f = 1 ÷ 0.005", "= 200 Hz"], "T = 0.005 s, so f = 200 Hz"],
  ["Explain why sound travels faster in water than in air.", 1, ["Particles are closer together, so vibrations pass on more quickly"], "The particles are closer together, so vibrations are passed on faster."],
  ["What is an echo?", 1, ["A reflected sound wave"], "A sound that has been reflected."],
  ["Describe how to measure the speed of sound using two microphones.", 3, ["Place two microphones a measured distance apart, connected to an oscilloscope / timer", "Make a sharp sound in line with them and measure the time difference", "Speed = distance between microphones ÷ time difference"], "Measure the time between the sound reaching two microphones a known distance apart, and divide distance by time."],
  { stem: "A ship uses sonar to find the depth of the sea. A pulse of ultrasound is sent down and the echo is detected 0.8 s later. Sound travels at 1500 m/s in sea water.",
    parts: [
      { p: "(a)", q: "Calculate the depth of the sea.", marks: 3, points: ["Distance = 1500 × 0.8 = 1200 m", "This is there and back, so ÷ 2", "Depth = 600 m"], model: "1500 × 0.8 = 1200 m; depth = 600 m" },
      { p: "(b)", q: "Explain why ultrasound is used rather than audible sound.", marks: 1, points: ["Short wavelength gives more detail / less diffraction / doesn't disturb people"], model: "Its short wavelength spreads less and gives a more detailed picture." }
    ] },
  ["Explain why a guitar string makes a higher note when it is tightened.", 1, ["It vibrates at a higher frequency"], "It vibrates faster, at a higher frequency."],
  ["Explain why the frequency of a sound does not change when it travels from air into water but its wavelength does.", 2, ["Frequency is fixed by the source", "Speed increases, so wavelength increases (v = fλ)"], "The source sets the frequency; the speed increases so the wavelength gets longer."],
  ["A sound has a frequency of 500 Hz in air (340 m/s). Calculate its wavelength.", 2, ["λ = 340 ÷ 500", "= 0.68 m"], "340 ÷ 500 = 0.68 m"],
  ["Explain why concert halls have soft panels on the walls.", 2, ["Absorb sound", "Reduce echoes / reverberation"], "To absorb sound and reduce echoes."],
  ["Give two uses of ultrasound.", 2, ["Pre-natal scanning / medical imaging", "Sonar / detecting cracks in metal / cleaning"], "Baby scans and sonar."],
  ["Explain why the sound from a passing car changes pitch.", 2, ["Doppler effect", "Higher pitch as it approaches (waves bunched), lower as it moves away (waves stretched)"], "It's the Doppler effect: the waves bunch up in front and stretch out behind."]
]);

/* ---------------------------------------------------------------- 4(b) Energy stores and transfers */
Q("ig-energy", [
  ["Name four energy stores.", 4, ["Chemical", "Kinetic", "Gravitational potential", "Elastic / thermal / magnetic / electrostatic / nuclear"], "Chemical, kinetic, gravitational and thermal."],
  ["Name four ways energy is transferred between stores.", 4, ["Mechanically (by forces)", "Electrically", "By heating", "By radiation (light / sound)"], "Mechanically, electrically, by heating and by radiation."],
  ["State the principle of conservation of energy.", 1, ["Energy cannot be created or destroyed, only transferred between stores"], "Energy is never created or destroyed, only transferred."],
  ["A motor takes in 500 J and transfers 350 J usefully. Calculate its efficiency.", 2, ["350 ÷ 500", "= 0.7 (70%)"], "350 ÷ 500 = 70%"],
  ["A light bulb is 15% efficient. It takes in 200 J. How much energy is wasted?", 2, ["Useful = 0.15 × 200 = 30 J", "Wasted = 170 J"], "30 J useful, so 170 J wasted."],
  ["Explain how conduction transfers energy in a metal.", 2, ["Free electrons gain energy and move through the metal, colliding with ions", "Ions vibrate more and pass vibrations to neighbours"], "Free electrons carry energy quickly through the metal, and vibrating ions pass energy to their neighbours."],
  ["Explain how a convection current forms in air above a radiator.", 3, ["Air near the radiator is heated, expands and becomes less dense", "Warm air rises; cooler, denser air sinks to replace it", "Forms a circulating current"], "Air by the radiator warms, becomes less dense and rises; cooler air sinks to take its place, setting up a current."],
  ["Which surfaces are the best emitters and absorbers of infrared radiation?", 2, ["Dull (matt) black surfaces are best", "Shiny silver / white surfaces are worst (best reflectors)"], "Matt black is the best emitter and absorber; shiny silver is the worst."],
  ["Explain why the cooling fins on a motorbike engine are painted black.", 2, ["Large surface area", "Black is a good emitter of infrared"], "The fins give a large area, and black emits radiation well."],
  ["Describe the energy transfers in a battery-powered toy car.", 2, ["Chemical store in battery", "Transferred electrically to the kinetic store of the car (and thermal by heating, wasted)"], "Chemical energy in the battery is transferred electrically to kinetic energy, with some wasted as heat."],
  ["Explain how a duvet keeps you warm.", 2, ["Traps air, which is a poor conductor", "Trapped air cannot form convection currents"], "Duvets trap air, which conducts poorly and can't circulate."],
  { stem: "A student investigates how quickly hot water cools in cans painted different colours. Each can holds 200 cm³ of water at 80 °C.", table: { head: ["Time in min", "0", "5", "10", "15"], rows: [["Matt black can in °C", "80", "68", "59", "52"], ["Shiny silver can in °C", "80", "74", "69", "65"]] },
    parts: [
      { p: "(a)", q: "Which can loses heat faster? Use the data.", marks: 2, points: ["Matt black", "Drops 28 °C in 15 min compared with 15 °C"], model: "The matt black can: it cooled by 28 °C compared with 15 °C." },
      { p: "(b)", q: "Explain the result.", marks: 1, points: ["Matt black surfaces are better emitters of infrared radiation"], model: "Matt black emits infrared radiation better." },
      { p: "(c)", q: "Give two control variables.", marks: 2, points: ["Volume of water / starting temperature", "Size and material of can / room temperature / lid"], model: "Volume of water and starting temperature." }
    ] },
  ["Describe the Sankey diagram for a kettle that takes in 100 J and is 90% efficient.", 2, ["Input arrow 100 J splits into 90 J useful (thermal store of water)", "And 10 J wasted (heating surroundings / sound)"], "100 J in, 90 J to heating the water, 10 J wasted heating the surroundings."],
  ["Explain why wasted energy is less useful.", 1, ["It is spread out (dissipated) into the surroundings so hard to use"], "It spreads out into the surroundings and can't easily be used."],
  ["Explain why a double-glazed window reduces energy loss.", 2, ["Gap between panes contains air or a vacuum", "Poor conductor / reduces conduction and convection"], "The gap between the panes is a poor conductor, so less heat is lost."],
  ["Explain why a shiny teapot keeps tea hot longer than a dull black one.", 2, ["Shiny surfaces are poor emitters of infrared", "So less energy is lost by radiation"], "Shiny surfaces emit less infrared, so less heat is lost."],
  ["Describe the energy transfers when a ball is thrown upwards and caught at the same height.", 3, ["Chemical (muscles) to kinetic", "Kinetic to gravitational potential as it rises, then back to kinetic as it falls", "Some to thermal via air resistance"], "Chemical to kinetic, then kinetic to gravitational on the way up and back to kinetic on the way down, with some lost to heating the air."]
]);

/* ---------------------------------------------------------------- 4(c) Work, energy and power */
Q("ig-work", [
  ["Define work done.", 2, ["Energy transferred", "When a force moves an object through a distance (W = F × d)"], "Work done is the energy transferred when a force moves something: work = force × distance."],
  ["A force of 50 N pushes a box 8 m. Calculate the work done.", 2, ["W = F × d = 50 × 8", "= 400 J"], "50 × 8 = 400 J"],
  ["Calculate the gravitational potential energy gained by a 2 kg book lifted 1.5 m (g = 10 N/kg).", 2, ["GPE = mgh = 2 × 10 × 1.5", "= 30 J"], "2 × 10 × 1.5 = 30 J"],
  ["Calculate the kinetic energy of an 80 kg runner moving at 5 m/s.", 2, ["KE = ½ × 80 × 5²", "= 1000 J"], "½ × 80 × 25 = 1000 J"],
  ["A 0.5 kg ball is dropped from 5 m. Calculate its speed just before it hits the ground (ignore air resistance).", 4, ["GPE = 0.5 × 10 × 5 = 25 J", "KE = 25 J", "½ × 0.5 × v² = 25 so v² = 100", "v = 10 m/s"], "GPE 25 J becomes KE; ½ × 0.5 × v² = 25, so v = 10 m/s"],
  ["Explain why the ball in real life hits the ground slower than calculated.", 1, ["Some energy is transferred to thermal stores by air resistance"], "Air resistance transfers some energy to heat."],
  ["Define power.", 1, ["Rate of doing work / energy transferred per second"], "The rate at which work is done."],
  ["A crane lifts 500 kg through 20 m in 25 s. Calculate its useful power output.", 3, ["Work = mgh = 500 × 10 × 20 = 100 000 J", "P = W ÷ t = 100 000 ÷ 25", "= 4000 W"], "100 000 ÷ 25 = 4000 W"],
  ["A 60 W motor runs for 2 minutes. How much work does it do?", 2, ["W = P × t = 60 × 120", "= 7200 J"], "60 × 120 = 7200 J"],
  ["What happens to the kinetic energy of a car if its speed is tripled?", 1, ["It increases nine times"], "It becomes nine times greater."],
  ["Explain why a car's brakes get hot when it stops.", 2, ["Work done against friction", "Kinetic energy transferred to thermal energy of the brakes"], "Friction in the brakes does work, transferring the car's kinetic energy into heat."],
  { stem: "A roller-coaster car of mass 600 kg starts from rest at the top of a 30 m slope. Take g = 10 N/kg.",
    parts: [
      { p: "(a)", q: "Calculate the GPE lost as it descends 30 m.", marks: 2, points: ["600 × 10 × 30", "= 180 000 J"], model: "180 000 J" },
      { p: "(b)", q: "Calculate its maximum possible speed at the bottom.", marks: 3, points: ["KE = 180 000 J", "v² = 2 × 180 000 ÷ 600 = 600", "v = 24.5 m/s"], model: "v² = 600, so v = 24.5 m/s" },
      { p: "(c)", q: "The actual speed is 20 m/s. Calculate the energy wasted.", marks: 3, points: ["KE = ½ × 600 × 20² = 120 000 J", "Wasted = 180 000 − 120 000", "= 60 000 J"], model: "120 000 J of KE, so 60 000 J wasted." }
    ] },
  ["Explain why a person does more work running up the stairs than walking up them.", 1, ["They don't – the work done is the same (same mgh); running gives more power"], "The work done is the same; running only increases the power."],
  ["Two students lift the same mass the same height. One takes 2 s, the other 4 s. Compare their work done and power.", 2, ["Same work done", "The 2 s student has twice the power"], "Same work, but the faster student has double the power."],
  ["Calculate the height a 0.2 kg ball reaches if thrown upwards with 20 J of kinetic energy.", 2, ["mgh = 20, so h = 20 ÷ (0.2 × 10)", "= 10 m"], "h = 20 ÷ 2 = 10 m"],
  ["Give the unit of work done and of power.", 2, ["Joule (J)", "Watt (W)"], "Work: joules. Power: watts."],
  ["Explain why a cyclist going uphill at a steady speed needs to keep pedalling.", 2, ["Doing work against gravity (gaining GPE)", "And against friction / air resistance"], "She is gaining gravitational energy and working against friction."],
  ["Calculate the speed of a 1500 kg car that has 300 000 J of kinetic energy.", 3, ["v² = 2 × KE ÷ m = 600 000 ÷ 1500", "v² = 400", "v = 20 m/s"], "v² = 400, so v = 20 m/s"]
]);

/* ---------------------------------------------------------------- 4(d) Energy resources */
Q("ig-resources", [
  ["What is meant by a renewable energy resource?", 1, ["One that will not run out / is replenished naturally"], "A resource that is naturally replaced and won't run out."],
  ["Name three non-renewable energy resources.", 3, ["Coal", "Oil", "Natural gas / nuclear fuel (uranium)"], "Coal, oil and gas."],
  ["Name four renewable energy resources.", 4, ["Wind", "Solar", "Hydroelectric / tidal / wave", "Geothermal / biofuel"], "Wind, solar, hydroelectric and geothermal."],
  ["Describe the energy transfers in a gas-fired power station.", 3, ["Chemical store of gas → thermal store of water (by burning)", "Steam turns turbine – kinetic store", "Generator transfers energy electrically"], "Burning gas heats water to steam, which spins a turbine; the generator produces electricity."],
  ["Describe the energy transfers in a hydroelectric power station.", 3, ["Water stored high up has gravitational potential energy", "Falls and gains kinetic energy, turning turbines", "Generator produces electricity"], "Stored water's gravitational energy becomes kinetic as it falls, turning turbines and generators."],
  ["Give two advantages and two disadvantages of solar cells.", 4, ["Renewable / no fuel cost", "No CO₂ emitted while working", "Don't work at night / less on cloudy days", "Low power output per area / high cost to set up"], "Renewable and clean, but they don't work at night and give low power."],
  ["Give two advantages and one disadvantage of nuclear power.", 3, ["No CO₂ emissions", "Large amounts of reliable energy from small amounts of fuel", "Radioactive waste / risk of accidents / expensive to decommission"], "No CO₂ and reliable large output, but produces dangerous radioactive waste."],
  ["Give two disadvantages of burning fossil fuels.", 2, ["Release carbon dioxide – global warming", "Sulfur dioxide – acid rain / non-renewable"], "They release CO₂, causing global warming, and sulfur dioxide, causing acid rain."],
  ["Explain why gas-fired power stations are useful even though they emit CO₂.", 2, ["Quick start-up time", "Can meet sudden increases in demand"], "They start up quickly to meet sudden demand."],
  ["Explain how geothermal energy is used to generate electricity.", 2, ["Water pumped down to hot rocks underground and heated to steam", "Steam turns turbines / generator"], "Water is heated by hot rocks underground, making steam to drive turbines."],
  ["Give one advantage and one disadvantage of tidal power.", 2, ["Advantage: predictable / reliable / renewable", "Disadvantage: affects habitats / only a few suitable sites / expensive"], "Tides are predictable, but barrages damage habitats."],
  { stem: "The table compares some power stations.", table: { head: ["Type", "Start-up time", "CO₂ emitted", "Cost per kWh"], rows: [["coal", "hours", "high", "low"], ["gas", "minutes", "medium", "low"], ["nuclear", "days", "none", "medium"], ["wind", "instant (if windy)", "none", "low"]] },
    parts: [
      { p: "(a)", q: "Which would you choose to meet a sudden demand? Explain.", marks: 2, points: ["Gas", "Starts in minutes and is reliable (wind depends on the weather)"], model: "Gas, because it starts quickly and doesn't depend on the weather." },
      { p: "(b)", q: "Explain why a country cannot rely on wind alone.", marks: 2, points: ["Wind is unreliable / not always windy", "Supply may not match demand"], model: "The wind doesn't always blow, so supply wouldn't always meet demand." }
    ] },
  ["Explain how a wind turbine generates electricity.", 2, ["Wind turns the blades (kinetic store)", "Which turn a generator"], "The wind turns the blades, which drive a generator."],
  ["Give two environmental problems with wind farms.", 2, ["Visual / noise pollution", "Harm to birds / take up land"], "They spoil the landscape and can harm birds."],
  ["What is a biofuel and why is it described as carbon neutral?", 2, ["Fuel made from plants or waste", "CO₂ released when burned was absorbed by the plants as they grew"], "A fuel from plant material; the CO₂ it gives off was taken in when the plants grew."],
  ["Explain why scientists want to reduce the use of fossil fuels.", 2, ["They are running out (non-renewable)", "Cause pollution and climate change"], "They will run out and cause climate change and pollution."],
  ["Explain how solar panels for heating water differ from solar cells.", 2, ["Solar heating panels absorb infrared to heat water directly", "Solar cells convert light into electricity"], "Solar water panels heat water directly; solar cells make electricity."],
  ["Explain why wave power is not widely used.", 1, ["Unreliable / few suitable sites / expensive / hazard to boats"], "It is unreliable and expensive to build."]
]);

/* ---------------------------------------------------------------- 5(b) Density and pressure */
Q("ig-density", [
  ["Define density.", 1, ["Mass per unit volume"], "Mass per unit volume."],
  ["A block of metal has a mass of 3.0 kg and a volume of 0.0004 m³. Calculate its density.", 2, ["3.0 ÷ 0.0004", "= 7500 kg/m³"], "3.0 ÷ 0.0004 = 7500 kg/m³"],
  ["The density of water is 1000 kg/m³. Calculate the mass of 0.25 m³ of water.", 2, ["m = ρ × V = 1000 × 0.25", "= 250 kg"], "1000 × 0.25 = 250 kg"],
  ["Convert a density of 2.7 g/cm³ into kg/m³.", 1, ["2700 kg/m³"], "2700 kg/m³"],
  ["Describe how to find the density of a liquid.", 3, ["Measure the mass of an empty measuring cylinder", "Add a measured volume of liquid and measure the mass again (mass of liquid = difference)", "Density = mass ÷ volume"], "Weigh an empty measuring cylinder, add a known volume of liquid, weigh again and divide the mass of liquid by its volume."],
  ["Calculate the pressure exerted by a 900 N person standing on 0.03 m².", 2, ["p = F ÷ A = 900 ÷ 0.03", "= 30 000 Pa"], "900 ÷ 0.03 = 30 000 Pa"],
  ["State the equation linking pressure difference, height, density and g.", 1, ["pressure difference = height × density × g"], "p = h × ρ × g"],
  ["Calculate the pressure due to 10 m of water (ρ = 1000 kg/m³, g = 10 N/kg).", 2, ["p = 10 × 1000 × 10", "= 100 000 Pa"], "10 × 1000 × 10 = 100 000 Pa"],
  ["Explain why pressure in a fluid acts in all directions.", 1, ["Particles move randomly and collide with surfaces in all directions"], "The particles move in all directions, hitting surfaces from every side."],
  ["Explain why divers' ears hurt as they go deeper.", 2, ["Pressure increases with depth", "Greater pressure on the eardrum"], "Pressure rises with depth, pushing harder on the eardrum."],
  ["Explain why a submarine must have a strong hull.", 2, ["Water pressure is very high at great depth", "Hull must withstand the huge force (p × A)"], "Deep water exerts huge pressure, so the hull must be strong to avoid being crushed."],
  { stem: "A water tank is 2.5 m deep. Water has density 1000 kg/m³ and g = 10 N/kg. Atmospheric pressure is 100 000 Pa.",
    parts: [
      { p: "(a)", q: "Calculate the pressure due to the water at the bottom of the tank.", marks: 2, points: ["2.5 × 1000 × 10", "= 25 000 Pa"], model: "25 000 Pa" },
      { p: "(b)", q: "Calculate the total pressure at the bottom.", marks: 1, points: ["125 000 Pa"], model: "100 000 + 25 000 = 125 000 Pa" },
      { p: "(c)", q: "The base of the tank has an area of 2 m². Calculate the force on it due to the water.", marks: 2, points: ["F = p × A = 25 000 × 2", "= 50 000 N"], model: "25 000 × 2 = 50 000 N" }
    ] },
  ["Explain why a block of wood floats but a steel block of the same size sinks.", 2, ["Wood is less dense than water", "Steel is more dense than water"], "Wood is less dense than water; steel is denser."],
  ["Explain why a steel ship can float.", 2, ["It contains a lot of air, so its average density is less than water", "It displaces a large volume of water"], "Its hollow shape filled with air makes its average density less than water."],
  ["Explain why the density of a gas is much less than that of a solid.", 1, ["The particles are much further apart"], "Gas particles are much more spread out."],
  ["A diver at 30 m in fresh water experiences what pressure from the water? (ρ = 1000 kg/m³)", 2, ["30 × 1000 × 10", "= 300 000 Pa"], "300 000 Pa"],
  ["Explain why a dam is thicker at the bottom.", 2, ["Pressure increases with depth", "So the force on the bottom of the dam is greatest"], "Water pressure is greatest at the bottom, so the dam must be strongest there."],
  ["Explain why a measuring cylinder should be read at eye level.", 1, ["To avoid parallax error (read the bottom of the meniscus)"], "To avoid parallax error."]
]);

/* ---------------------------------------------------------------- 5(c) Change of state and specific heat capacity */
Q("ig-state", [
  ["Describe the arrangement and motion of particles in a solid, liquid and gas.", 3, ["Solid: regular, close-packed, vibrate about fixed positions", "Liquid: close together, irregular, move past each other", "Gas: far apart, random, fast-moving"], "Solid – regular and vibrating; liquid – close but moving around; gas – far apart and fast."],
  ["Define specific heat capacity.", 2, ["Energy needed to raise the temperature of 1 kg of a substance", "By 1 °C"], "The energy needed to raise 1 kg of a substance by 1 °C."],
  ["State the equation linking energy, mass, specific heat capacity and temperature change.", 1, ["ΔQ = m × c × ΔT"], "ΔQ = m × c × ΔT"],
  ["Calculate the energy needed to heat 2 kg of water from 20 °C to 70 °C (c = 4200 J/kg °C).", 3, ["ΔT = 50 °C", "ΔQ = 2 × 4200 × 50", "= 420 000 J"], "2 × 4200 × 50 = 420 000 J"],
  ["0.5 kg of aluminium absorbs 9000 J and its temperature rises by 20 °C. Calculate its specific heat capacity.", 2, ["c = ΔQ ÷ (m × ΔT) = 9000 ÷ (0.5 × 20)", "= 900 J/kg °C"], "9000 ÷ 10 = 900 J/kg °C"],
  ["Explain why water is used in central heating systems.", 2, ["High specific heat capacity", "Stores and carries a lot of energy for each degree"], "Water has a high specific heat capacity, so it carries a lot of energy."],
  ["Explain why the temperature stays constant while ice melts.", 2, ["Energy is used to break bonds between particles", "Not to increase their kinetic energy"], "The energy goes into breaking the bonds holding the particles together, not into raising the temperature."],
  ["Explain how evaporation cools a liquid.", 2, ["The fastest (most energetic) particles escape from the surface", "Leaving particles with a lower average energy, so temperature falls"], "The most energetic particles escape, lowering the average energy of those left behind."],
  ["Give three ways to increase the rate of evaporation.", 3, ["Increase temperature", "Increase surface area", "Air flow / lower humidity"], "Heat it, spread it out, and blow air across it."],
  ["Explain what happens to the internal energy of a substance when it is heated.", 2, ["Internal energy increases", "Particles gain kinetic energy (temperature rises) or potential energy (change of state)"], "Its internal energy increases, either raising the temperature or changing its state."],
  ["Describe a heating curve for ice heated from −10 °C to steam at 110 °C.", 3, ["Temperature rises to 0 °C, then flat while melting", "Rises to 100 °C, then flat while boiling", "Then rises again as steam"], "It rises, levels off at 0 °C while melting, rises again, levels off at 100 °C while boiling, then rises."],
  { stem: "A student uses a 50 W immersion heater to heat a 1.0 kg aluminium block. She records the temperature every minute.", table: { head: ["Time in s", "0", "120", "240", "360"], rows: [["Temperature in °C", "20.0", "26.0", "32.5", "39.0"]] },
    parts: [
      { p: "(a)", q: "Calculate the energy supplied in 360 s.", marks: 2, points: ["E = P × t = 50 × 360", "= 18 000 J"], model: "50 × 360 = 18 000 J" },
      { p: "(b)", q: "Calculate the specific heat capacity of aluminium from her results.", marks: 3, points: ["ΔT = 19 °C", "c = 18 000 ÷ (1.0 × 19)", "= 950 J/kg °C"], model: "18 000 ÷ 19 = 950 J/kg °C" },
      { p: "(c)", q: "Her value is higher than the true value. Suggest why, and how to improve it.", marks: 2, points: ["Energy lost to the surroundings", "Insulate the block / put oil in the thermometer hole for good contact"], model: "Heat escapes to the surroundings; wrapping the block in insulation would help." }
    ] },
  ["Explain why a burn from steam at 100 °C is worse than from water at 100 °C.", 2, ["Steam releases extra energy when it condenses on the skin", "(Latent heat) before cooling as water"], "Steam gives out a lot of extra energy as it condenses on your skin."],
  ["Explain why sea temperatures change less than land temperatures through the year.", 2, ["Water has a high specific heat capacity", "Needs more energy to change its temperature"], "Water's high specific heat capacity means its temperature changes slowly."],
  ["Explain the difference between boiling and evaporation.", 2, ["Boiling occurs throughout the liquid at the boiling point", "Evaporation occurs only at the surface, at any temperature"], "Boiling happens throughout the liquid at one temperature; evaporation happens at the surface at any temperature."],
  ["Explain why ice cubes cool a drink more than the same mass of cold water at 0 °C.", 2, ["Ice must absorb energy to melt", "Takes more energy from the drink"], "Melting ice absorbs extra energy from the drink."],
  ["What is sublimation? Give an example.", 2, ["Solid changing directly to a gas", "E.g. dry ice (solid CO₂) / iodine"], "Changing straight from solid to gas, like dry ice."],
  ["Explain why a sealed syringe of gas is easy to compress but one of water is not.", 2, ["Gas particles have large spaces between them", "Liquid particles are touching"], "There are large gaps between gas particles but none in a liquid."]
]);

/* ---------------------------------------------------------------- 5(d) Ideal gas molecules */
Q("ig-gas", [
  ["Explain how gas molecules exert a pressure on the walls of a container.", 2, ["Molecules move randomly and collide with the walls", "Each collision exerts a force; force per unit area is pressure"], "The molecules hit the walls, and the force of these collisions over the area gives the pressure."],
  ["What is absolute zero?", 2, ["−273 °C (0 K)", "The temperature at which particles have the least possible kinetic energy (stop moving)"], "−273 °C, where particles have minimum kinetic energy."],
  ["Convert 27 °C into kelvin.", 1, ["300 K"], "27 + 273 = 300 K"],
  ["Convert 400 K into °C.", 1, ["127 °C"], "400 − 273 = 127 °C"],
  ["How is the Kelvin temperature of a gas related to the average kinetic energy of its molecules?", 1, ["Directly proportional"], "The Kelvin temperature is proportional to the average kinetic energy."],
  ["State the relationship between pressure and Kelvin temperature for a fixed mass of gas at constant volume.", 2, ["p ÷ T = constant", "Pressure proportional to Kelvin temperature"], "p ÷ T is constant: pressure is proportional to Kelvin temperature."],
  ["State the relationship between pressure and volume for a fixed mass of gas at constant temperature.", 2, ["p₁V₁ = p₂V₂", "Pressure inversely proportional to volume"], "p × V is constant: halving the volume doubles the pressure."],
  ["A gas at 100 kPa occupies 2.0 m³. It is compressed to 0.5 m³ at constant temperature. Calculate the new pressure.", 3, ["p₁V₁ = p₂V₂", "100 × 2.0 = p₂ × 0.5", "p₂ = 400 kPa"], "100 × 2.0 ÷ 0.5 = 400 kPa"],
  ["Explain, using particles, why the pressure increases when a gas is compressed at constant temperature.", 2, ["Same number of molecules in a smaller volume", "Collide with the walls more often"], "The molecules have less space, so they hit the walls more often."],
  ["Explain, using particles, why the pressure increases when a gas is heated at constant volume.", 3, ["Molecules gain kinetic energy and move faster", "Collide with the walls more often", "And with more force"], "The molecules move faster, so they hit the walls more often and harder."],
  ["A gas is at 200 kPa and 300 K. It is heated to 450 K at constant volume. Calculate the new pressure.", 3, ["p₁ ÷ T₁ = p₂ ÷ T₂", "200 ÷ 300 = p₂ ÷ 450", "p₂ = 300 kPa"], "p₂ = 200 × 450 ÷ 300 = 300 kPa"],
  ["Explain why Celsius temperatures must be converted to kelvin in gas calculations.", 1, ["The relationships are only proportional using absolute (Kelvin) temperature"], "The gas laws only work with absolute temperatures."],
  { stem: "A student traps air in a syringe connected to a pressure gauge. She pushes the plunger in slowly and records the pressure.", table: { head: ["Volume in cm³", "60", "40", "30", "20"], rows: [["Pressure in kPa", "100", "150", "200", "300"]] },
    parts: [
      { p: "(a)", q: "Show that pressure × volume is constant.", marks: 2, points: ["100 × 60 = 6000; 150 × 40 = 6000", "200 × 30 = 6000; 300 × 20 = 6000"], model: "Each product is 6000 kPa cm³." },
      { p: "(b)", q: "Explain why she pushes the plunger in slowly.", marks: 1, points: ["So the temperature of the gas stays constant"], model: "To keep the temperature constant (fast compression heats the gas)." },
      { p: "(c)", q: "Predict the pressure at 15 cm³.", marks: 1, points: ["400 kPa"], model: "6000 ÷ 15 = 400 kPa" }
    ] },
  ["Explain why aerosol cans warn 'do not heat'.", 2, ["Heating increases the gas pressure", "Can could explode"], "Heating raises the pressure inside, which could make the can burst."],
  ["Describe the motion of gas molecules.", 2, ["Random", "Constant high speeds in all directions / collide with each other and walls"], "They move randomly and quickly in all directions, colliding often."],
  ["Explain why a balloon shrinks when put in a freezer.", 2, ["Molecules lose kinetic energy / move slower", "Fewer and weaker collisions, so the balloon contracts until pressure balances"], "The gas molecules slow down and hit the walls less hard, so the balloon shrinks."],
  ["Explain why a weather balloon expands as it rises.", 2, ["Atmospheric pressure decreases with height", "So the gas inside expands (pV constant)"], "The outside pressure falls as it rises, so the gas inside expands."],
  ["What happens to the average speed of gas molecules if the Kelvin temperature doubles?", 1, ["Increases (the average kinetic energy doubles)"], "It increases, because the average kinetic energy doubles."]
]);

})(window.SUBJECT.parts[1].sections);
