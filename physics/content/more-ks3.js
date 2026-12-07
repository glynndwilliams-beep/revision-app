/* More exam questions for Year 9 (KS3) physics, so each topic has a bank of 20.
   Compact format: [question, marks, [mark-scheme points], model answer]
   or { stem, table, parts: [{ p: "(a)", q, marks, points, model }] } for a multi-part question.
   New questions are always added after the existing ones, so saved marks keep their place.
   Written for this app (not copied from any exam board). */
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

/* ---------------------------------------------------------------- Speed and motion */
Q("k-speed", [
  ["Write the equation that links speed, distance and time.", 1, ["speed = distance ÷ time"], "speed = distance ÷ time"],
  ["A car travels 150 km in 3 hours. Calculate its average speed in km/h.", 2, ["150 ÷ 3", "= 50 km/h"], "150 ÷ 3 = 50 km/h"],
  ["A cyclist rides at 5 m/s for 120 s. Calculate the distance travelled.", 2, ["distance = speed × time = 5 × 120", "= 600 m"], "5 × 120 = 600 m"],
  ["A sprinter runs at 10 m/s. How long does she take to run 200 m?", 2, ["time = distance ÷ speed = 200 ÷ 10", "= 20 s"], "200 ÷ 10 = 20 s"],
  ["Convert 72 km/h into m/s.", 2, ["72 000 m ÷ 3600 s", "= 20 m/s"], "72 km/h = 72 000 m in 3600 s = 20 m/s"],
  ["Explain why the speed shown on a car's speedometer is not usually the same as its average speed for a journey.", 2, ["Speedometer shows the speed at one instant", "The car speeds up, slows down and stops during the journey"], "The speedometer shows the speed at that moment, but the car changes speed during the journey, so the average is different."],
  ["What does a horizontal line on a distance-time graph show?", 1, ["The object is stationary (not moving)"], "The object is not moving."],
  ["What does a steeper straight line on a distance-time graph show?", 1, ["A faster (constant) speed"], "A higher constant speed."],
  ["Explain how to find speed from a distance-time graph.", 2, ["Calculate the gradient (slope)", "Distance (up) ÷ time (along)"], "Work out the gradient: the change in distance divided by the change in time."],
  ["What is meant by relative motion? Give an example.", 2, ["The speed of one object compared with another", "E.g. two cars at 70 mph and 60 mph in the same direction – relative speed 10 mph"], "It is how fast something moves compared with something else, e.g. a car at 70 mph passing one at 60 mph has a relative speed of 10 mph."],
  ["Two trains travel towards each other at 30 m/s and 40 m/s. What is their relative speed?", 1, ["70 m/s"], "30 + 40 = 70 m/s"],
  { stem: "A girl walks to school. The table shows her journey.", table: { head: ["Part of journey", "Distance in m", "Time in s"], rows: [["walking", "600", "400"], ["waiting at crossing", "0", "100"], ["walking", "300", "200"]] },
    parts: [
      { p: "(a)", q: "Calculate the total distance and total time.", marks: 2, points: ["Distance 900 m", "Time 700 s"], model: "900 m in 700 s" },
      { p: "(b)", q: "Calculate her average speed for the whole journey.", marks: 2, points: ["900 ÷ 700", "= 1.3 m/s"], model: "900 ÷ 700 = 1.3 m/s" },
      { p: "(c)", q: "Describe what a distance-time graph would look like while she waits at the crossing.", marks: 1, points: ["A flat (horizontal) line"], model: "A horizontal line, because the distance does not change." }
    ] },
  ["Give two pieces of equipment needed to measure the speed of a person running.", 2, ["Tape measure / trundle wheel", "Stopwatch"], "A tape measure to measure the distance and a stopwatch to time them."],
  ["Explain why using light gates gives a more accurate time than a stopwatch.", 2, ["No human reaction time", "Timing starts and stops automatically / more precise"], "Light gates time automatically, so there is no delay from human reaction time."],
  ["A snail moves 30 cm in 2 minutes. Calculate its speed in cm/s.", 2, ["2 minutes = 120 s", "30 ÷ 120 = 0.25 cm/s"], "30 ÷ 120 = 0.25 cm/s"],
  ["What does a curved line getting steeper on a distance-time graph show?", 1, ["The object is speeding up (accelerating)"], "The object is getting faster."],
  ["Light travels at 300 000 km/s. The Sun is 150 000 000 km away. Calculate how long light takes to reach Earth.", 2, ["150 000 000 ÷ 300 000", "= 500 s (about 8 minutes)"], "150 000 000 ÷ 300 000 = 500 s"]
]);

/* ---------------------------------------------------------------- Forces */
Q("k-forces", [
  ["What is the unit of force?", 1, ["newton (N)"], "The newton (N)."],
  ["Name three contact forces and one non-contact force.", 4, ["Friction", "Air resistance / drag", "Upthrust / normal (reaction) force / tension", "Non-contact: gravity (weight) / magnetic / electrostatic"], "Friction, air resistance and upthrust are contact forces; gravity is a non-contact force."],
  ["Explain the difference between mass and weight.", 2, ["Mass is the amount of matter, measured in kg, same everywhere", "Weight is the force of gravity on the mass, measured in N, changes with g"], "Mass is how much matter there is (kg); weight is the pull of gravity on it (N), which depends on where you are."],
  ["A box is pushed with 50 N to the right; friction is 20 N to the left. Calculate the resultant force.", 2, ["50 − 20 = 30 N", "To the right"], "30 N to the right."],
  ["What happens to an object when the forces on it are balanced?", 2, ["It stays still if it was still", "Or keeps moving at a steady speed in a straight line"], "It stays at rest or carries on at a constant speed in a straight line."],
  ["What happens to an object when the forces on it are unbalanced?", 1, ["It speeds up, slows down or changes direction"], "It changes speed or direction."],
  ["Explain why a parachute slows a skydiver down.", 2, ["Large surface area", "Increases air resistance, so the resultant force is upwards (until balanced)"], "The parachute's large area greatly increases air resistance, which slows the skydiver until the forces balance again."],
  ["Give two ways to reduce friction and one situation where friction is useful.", 3, ["Lubrication (oil)", "Smooth surfaces / wheels / ball bearings / streamlining", "Useful: brakes / grip of tyres / walking"], "Oil and smooth surfaces reduce friction; friction is useful for brakes."],
  ["Explain why cars are streamlined.", 2, ["Reduces air resistance (drag)", "So less fuel used / higher top speed"], "A streamlined shape reduces air resistance, saving fuel."],
  ["Calculate the weight of a 2.5 kg bag on Earth (g = 10 N/kg).", 2, ["W = m × g = 2.5 × 10", "= 25 N"], "2.5 × 10 = 25 N"],
  ["A rock weighs 32 N on the Moon where g = 1.6 N/kg. Calculate its mass.", 2, ["m = W ÷ g = 32 ÷ 1.6", "= 20 kg"], "32 ÷ 1.6 = 20 kg"],
  ["State Hooke's law.", 1, ["Extension is proportional to the force (up to the limit of proportionality)"], "The extension of a spring is proportional to the force applied, up to a limit."],
  ["A spring stretches 3 cm with a 6 N load. How far will it stretch with a 10 N load (assuming it obeys Hooke's law)?", 2, ["0.5 cm per N", "10 × 0.5 = 5 cm"], "Each newton stretches it 0.5 cm, so 10 N gives 5 cm."],
  { stem: "A boat floats on a lake. Its weight is 4000 N. The engine provides a forward force of 600 N and water resistance is 600 N.",
    parts: [
      { p: "(a)", q: "What is the size of the upthrust on the boat? Explain.", marks: 2, points: ["4000 N", "The boat floats, so vertical forces are balanced"], model: "4000 N, because it floats and the vertical forces balance." },
      { p: "(b)", q: "Describe the motion of the boat.", marks: 1, points: ["Moves at a constant speed (forces balanced)"], model: "It moves at a steady speed." },
      { p: "(c)", q: "The driver increases the engine force to 900 N. Describe what happens.", marks: 2, points: ["Resultant force 300 N forwards", "The boat speeds up (until resistance increases to 900 N)"], model: "There is a 300 N resultant forwards, so the boat accelerates until water resistance rises to match." }
    ] },
  ["Draw labelled arrows to show the forces on a book resting on a table. Describe them.", 2, ["Weight acting downwards", "Equal normal (reaction) force from the table upwards"], "Weight pulls down and the table pushes up with an equal force."],
  ["Explain why it is harder to walk on ice than on a carpet.", 2, ["Ice has very little friction", "Your feet slip because there is not enough grip to push against"], "There is very little friction on ice, so your feet can't push against the ground without slipping."],
  ["Explain why a ball thrown upwards slows down.", 1, ["Weight (gravity) and air resistance act downwards, opposite to its motion"], "Gravity and air resistance act against its motion."]
]);

/* ---------------------------------------------------------------- Pressure and moments */
Q("k-pressure", [
  ["Write the equation linking pressure, force and area, with units.", 2, ["pressure = force ÷ area", "Pa (N/m²), N, m²"], "pressure (Pa) = force (N) ÷ area (m²)"],
  ["Explain why snowshoes stop you sinking into snow.", 2, ["Large area", "Weight spread out so lower pressure"], "Snowshoes spread your weight over a large area, so the pressure on the snow is low."],
  ["Explain why a knife with a sharp edge cuts better than a blunt one.", 2, ["Sharp edge has a very small area", "Same force gives a much higher pressure"], "The sharp edge has a tiny area, so the pressure is very high."],
  ["A box weighing 600 N rests on an area of 2 m². Calculate the pressure.", 2, ["600 ÷ 2", "= 300 Pa"], "600 ÷ 2 = 300 Pa"],
  ["Explain why pressure in water increases with depth.", 2, ["More water above", "Greater weight of water pressing down"], "The deeper you go, the more water there is above you pressing down."],
  ["Explain why atmospheric pressure decreases as you climb a mountain.", 2, ["Less air above you", "Air is less dense / fewer particles colliding"], "There is less air above you, so there is less weight of air pushing down."],
  ["Use the particle model to explain how a gas exerts pressure.", 2, ["Gas particles move randomly and collide with the walls", "Each collision exerts a force on the wall"], "Gas particles hit the walls of the container; the force of the collisions over the area is the pressure."],
  ["Write the equation for the moment of a force, with units.", 2, ["moment = force × perpendicular distance from the pivot", "N m"], "moment (N m) = force (N) × distance from pivot (m)"],
  ["A 20 N force acts 0.3 m from a pivot. Calculate the moment.", 2, ["20 × 0.3", "= 6 N m"], "20 × 0.3 = 6 N m"],
  ["Explain why it is easier to open a door by pushing at the handle rather than near the hinge.", 2, ["Larger distance from the pivot (hinge)", "Same moment with a smaller force"], "The handle is far from the hinge, so a smaller force gives the moment needed."],
  ["State the principle of moments.", 2, ["For a balanced object", "Total clockwise moment = total anticlockwise moment"], "When balanced, the clockwise moments equal the anticlockwise moments."],
  ["Explain why a long spanner makes it easier to undo a tight nut.", 2, ["Larger distance from the pivot", "Bigger moment for the same force"], "A longer spanner increases the distance, so the same force gives a bigger turning effect."],
  { stem: "A uniform ruler is balanced at its centre. A 2 N weight hangs 30 cm to the left of the pivot.",
    parts: [
      { p: "(a)", q: "Calculate the anticlockwise moment.", marks: 2, points: ["2 × 30", "= 60 N cm"], model: "2 × 30 = 60 N cm" },
      { p: "(b)", q: "Where must a 3 N weight be placed to balance it?", marks: 2, points: ["3 × d = 60", "d = 20 cm to the right of the pivot"], model: "3 × d = 60, so d = 20 cm to the right." }
    ] },
  ["Explain why a tractor has wide tyres.", 2, ["Large area", "Reduces pressure so it doesn't sink into mud"], "Wide tyres spread the weight, reducing pressure so the tractor doesn't sink into soft ground."],
  ["Explain why a drawing pin is easy to push into a board.", 2, ["The point has a tiny area, giving high pressure on the board", "The head has a large area, giving low pressure on your thumb"], "The point's tiny area makes a high pressure that pierces the board, while the wide head keeps pressure on your thumb low."],
  ["Give two examples of levers used in everyday life.", 2, ["Scissors / crowbar / see-saw / bottle opener", "Wheelbarrow / spanner / door handle (any two)"], "Scissors and a crowbar."],
  ["Explain why a crane has a counterweight.", 2, ["Provides an opposite moment", "Stops the crane toppling over when lifting a load"], "The counterweight provides a balancing moment so the crane doesn't topple."]
]);

/* ---------------------------------------------------------------- Energy stores, power and cost */
Q("k-energy", [
  ["Name four energy stores.", 4, ["Kinetic", "Gravitational potential", "Chemical / thermal", "Elastic potential / nuclear / magnetic / electrostatic"], "Kinetic, gravitational potential, chemical and thermal."],
  ["State the law of conservation of energy.", 1, ["Energy cannot be created or destroyed, only transferred"], "Energy cannot be made or destroyed, only moved from one store to another."],
  ["Describe the energy transfers when a person climbs stairs.", 2, ["Chemical store (in muscles / food)", "To gravitational potential store (and thermal by heating)"], "Energy moves from the chemical store in their muscles to a gravitational store, with some wasted as heat."],
  ["Describe the energy transfers in a torch.", 2, ["Chemical store in the battery", "Transferred electrically to light and thermal (wasted)"], "The battery's chemical store is transferred electrically to the bulb, which gives out light and heat."],
  ["What is meant by wasted energy? Where does it usually end up?", 2, ["Energy transferred to stores that are not useful", "Usually heats the surroundings (thermal store)"], "Energy that goes into stores we don't want, usually heating the surroundings."],
  ["Write the equation for efficiency.", 1, ["efficiency = useful energy out ÷ total energy in (× 100%)"], "efficiency = useful output ÷ total input"],
  ["A light bulb uses 100 J and gives out 20 J of light. Calculate its efficiency.", 2, ["20 ÷ 100", "= 0.2 or 20%"], "20 ÷ 100 = 20%"],
  ["Explain why LED bulbs are better than filament bulbs.", 2, ["More efficient – less energy wasted as heat", "Lower power, so cheaper to run / last longer"], "LEDs waste far less energy as heat, so they use less electricity and cost less to run."],
  ["Define power and give its unit.", 2, ["Rate of energy transfer (energy per second)", "Watt (W)"], "Power is how quickly energy is transferred, measured in watts."],
  ["A kettle transfers 180 000 J in 60 s. Calculate its power.", 2, ["180 000 ÷ 60", "= 3000 W (3 kW)"], "180 000 ÷ 60 = 3000 W"],
  ["A 2 kW oven is used for 3 hours. How many kWh is this?", 2, ["2 × 3", "= 6 kWh"], "2 kW × 3 h = 6 kWh"],
  ["Explain why a kWh is used on electricity bills rather than joules.", 1, ["A joule is very small, so the numbers would be huge"], "Joules are tiny, so the numbers would be enormous."],
  { stem: "A family's appliances are listed below. Electricity costs 30p per kWh.", table: { head: ["Appliance", "Power in kW", "Time used per day in hours"], rows: [["fridge", "0.2", "24"], ["TV", "0.1", "5"], ["kettle", "2.0", "0.5"]] },
    parts: [
      { p: "(a)", q: "Calculate the energy used by the fridge each day in kWh.", marks: 1, points: ["0.2 × 24 = 4.8 kWh"], model: "0.2 × 24 = 4.8 kWh" },
      { p: "(b)", q: "Which appliance uses the least energy per day? Show your working.", marks: 2, points: ["TV 0.5 kWh; kettle 1.0 kWh; fridge 4.8 kWh", "TV uses least"], model: "TV 0.5 kWh, kettle 1.0 kWh, fridge 4.8 kWh – the TV uses least." },
      { p: "(c)", q: "Calculate the daily cost of running all three.", marks: 2, points: ["Total 6.3 kWh", "6.3 × 30 = 189p (£1.89)"], model: "4.8 + 0.5 + 1.0 = 6.3 kWh; 6.3 × 30p = £1.89" }
    ] },
  ["Explain why a bouncing ball eventually stops bouncing.", 2, ["Energy is transferred to thermal stores (and sound) at each bounce", "Less kinetic / gravitational energy each time"], "At each bounce some energy is wasted as heat and sound, so it rises less each time."],
  ["Give two ways a home can reduce its energy bills.", 2, ["Loft / cavity wall insulation / double glazing", "Use energy-efficient appliances / turn off devices / lower the thermostat"], "Insulate the loft and use energy-efficient appliances."],
  ["What is the energy store in stretched elastic?", 1, ["Elastic potential energy"], "Elastic potential."],
  ["Describe the energy transfers in a car braking to a stop.", 2, ["Kinetic store", "Transferred to thermal store of brakes and surroundings (by friction)"], "The car's kinetic energy is transferred by friction to heat the brakes."],
  ["Explain what a Sankey diagram shows.", 2, ["The energy input split into useful and wasted outputs", "The width of each arrow shows the amount of energy"], "It shows where the input energy goes, with arrow widths proportional to the amount of energy."]
]);

/* ---------------------------------------------------------------- Heating and cooling */
Q("k-heating", [
  ["Explain the difference between heat and temperature.", 2, ["Temperature: how hot something is (average energy of particles), °C", "Heat: energy transferred / total thermal energy, J"], "Temperature measures how hot something is; heat is the energy that flows from hot to cold, in joules."],
  ["Name the three ways energy can be transferred by heating.", 3, ["Conduction", "Convection", "Radiation"], "Conduction, convection and radiation."],
  ["Explain how heat is conducted through a metal rod.", 2, ["Particles at the hot end vibrate more", "Pass vibrations on to neighbours / free electrons carry energy"], "Particles at the hot end vibrate faster and pass the energy to their neighbours; free electrons carry energy quickly too."],
  ["Explain why convection cannot happen in a solid.", 1, ["Particles in a solid cannot move from place to place (fixed)"], "The particles in a solid are fixed, so they can't flow."],
  ["Explain why infrared radiation can travel through space but conduction cannot.", 2, ["Radiation is a wave, so does not need particles", "Conduction needs particles, and space is a vacuum"], "Radiation travels as waves with no particles needed, but conduction needs particles and space is empty."],
  ["Explain why houses in hot countries are often painted white.", 2, ["White surfaces reflect infrared radiation", "So the house absorbs less heat and stays cooler"], "White reflects radiation, so less heat is absorbed."],
  ["Explain how a vacuum flask keeps drinks hot.", 3, ["Vacuum stops conduction and convection", "Silvered walls reflect infrared radiation", "Stopper reduces convection / evaporation from the top"], "The vacuum stops conduction and convection, the shiny walls reflect radiation and the lid stops heat escaping from the top."],
  ["Explain why trapped air is a good insulator.", 2, ["Air is a poor conductor", "Trapping it stops convection currents"], "Air conducts heat poorly, and trapping it stops it moving in convection currents."],
  ["Give three ways of reducing heat loss from a house.", 3, ["Loft insulation", "Cavity wall insulation", "Double glazing / draught excluders / curtains"], "Loft insulation, cavity wall insulation and double glazing."],
  ["Explain why a hot drink cools faster in a wide mug than a narrow one.", 2, ["Larger surface area", "More heat lost by evaporation / radiation"], "A wider surface loses more heat by evaporation and radiation."],
  { stem: "A student puts 200 g of hot water into each of three cups made of different materials. She measures the temperature after 10 minutes.", table: { head: ["Cup", "Start temp in °C", "Temp after 10 min in °C"], rows: [["paper", "80", "55"], ["polystyrene", "80", "70"], ["metal", "80", "45"]] },
    parts: [
      { p: "(a)", q: "Which cup is the best insulator? Explain.", marks: 2, points: ["Polystyrene", "Smallest temperature drop (10 °C)"], model: "Polystyrene, because the water cooled the least." },
      { p: "(b)", q: "Give two variables she should control.", marks: 2, points: ["Volume / mass of water", "Starting temperature / room temperature / cup size / lid or no lid"], model: "The volume of water and the starting temperature." },
      { p: "(c)", q: "Explain why the metal cup lost most heat.", marks: 1, points: ["Metal is a good conductor"], model: "Metal conducts heat well." }
    ] },
  ["Explain why the air near the ceiling of a room is warmer than near the floor.", 2, ["Warm air is less dense", "So it rises (convection)"], "Warm air expands, becomes less dense and rises."],
  ["Explain what happens to particles when a solid is heated.", 2, ["They vibrate more / faster", "The solid expands (particles move further apart)"], "The particles vibrate more and push slightly further apart, so the solid expands."],
  ["Explain why gaps are left in railway tracks.", 2, ["Metal expands when hot", "Gaps stop the rails buckling"], "The rails expand in hot weather; the gaps stop them bending."],
  ["Explain why a dark car gets hotter than a white car in the sun.", 2, ["Dark surfaces absorb more infrared radiation", "White surfaces reflect it"], "The dark car absorbs more radiation; the white car reflects most of it."],
  ["What is thermal equilibrium?", 1, ["When two objects reach the same temperature so there is no net heat transfer"], "When objects are at the same temperature, so no heat flows between them."],
  ["Explain why a fridge's cooling unit is at the top.", 2, ["Cold air is denser and sinks", "Sets up a convection current that cools the whole fridge"], "Cold air sinks from the top, setting up a convection current that cools everything."],
  ["Explain how sweating cools you down.", 2, ["Sweat evaporates", "The fastest particles escape, taking energy from the skin"], "As sweat evaporates it takes energy from your skin, cooling you."]
]);

/* ---------------------------------------------------------------- Sound */
Q("k-sound", [
  ["How is sound produced?", 1, ["By vibrating objects"], "By something vibrating."],
  ["Explain why sound travels faster in solids than in gases.", 2, ["Particles are closer together in solids", "Vibrations are passed on more quickly"], "Particles in a solid are close together, so vibrations pass between them quickly."],
  ["Give the approximate speed of sound in air.", 1, ["About 330–340 m/s"], "About 340 m/s."],
  ["What is the frequency of a sound and its unit?", 2, ["Number of vibrations (waves) per second", "Hertz (Hz)"], "The number of waves per second, measured in hertz."],
  ["How does the pitch of a sound depend on its frequency?", 1, ["Higher frequency means higher pitch"], "Higher frequency gives a higher pitch."],
  ["How does the loudness of a sound depend on its amplitude?", 1, ["Larger amplitude means louder sound"], "Bigger amplitude means louder."],
  ["What is the range of human hearing?", 2, ["20 Hz", "to 20 000 Hz (20 kHz)"], "About 20 Hz to 20 000 Hz."],
  ["What is ultrasound? Give two uses.", 3, ["Sound above 20 000 Hz", "Scanning unborn babies / medical imaging", "Sonar / cleaning / measuring depth / breaking kidney stones"], "Sound too high-pitched to hear; used in baby scans and sonar."],
  ["Describe how the ear detects sound.", 3, ["Sound waves make the eardrum vibrate", "Small bones (ossicles) pass vibrations to the cochlea", "Cochlea hairs send signals along the auditory nerve to the brain"], "Sound makes the eardrum vibrate; small bones pass the vibrations to the cochlea, which sends signals to the brain."],
  ["Explain how loud sounds can damage hearing.", 2, ["Large vibrations damage the eardrum", "Or the hair cells in the cochlea"], "Very loud sounds can damage the eardrum or the tiny hairs in the cochlea."],
  ["Describe how a microphone works.", 2, ["Sound makes a diaphragm vibrate", "Vibrations converted into an electrical signal"], "Sound waves vibrate a diaphragm, which produces a changing electrical signal."],
  { stem: "A student sees a firework explode and hears the bang 3 seconds later. Sound travels at 340 m/s.",
    parts: [
      { p: "(a)", q: "Explain why she sees the explosion before she hears it.", marks: 1, points: ["Light travels much faster than sound"], model: "Light travels much faster than sound." },
      { p: "(b)", q: "Calculate how far away the firework is.", marks: 2, points: ["340 × 3", "= 1020 m"], model: "340 × 3 = 1020 m" }
    ] },
  ["Describe what an oscilloscope trace looks like for a loud, high-pitched sound compared with a quiet, low one.", 2, ["Loud: taller waves (bigger amplitude)", "High pitch: waves closer together (more waves on screen)"], "The loud high sound has taller waves that are closer together."],
  ["Explain why sound is described as a longitudinal wave.", 2, ["The particles vibrate backwards and forwards", "In the same direction as the wave travels (compressions and rarefactions)"], "The air particles vibrate back and forth along the direction the sound travels."],
  ["Explain why soft furnishings make a room quieter.", 2, ["They absorb sound", "Less sound is reflected (fewer echoes)"], "Soft materials absorb sound instead of reflecting it."],
  ["Give two ways of protecting workers from noise.", 2, ["Ear defenders / ear plugs", "Sound insulation / limiting time near noise / quieter machines"], "Ear defenders and sound-proofing."],
  ["Explain why astronauts on a spacewalk use radios to talk.", 2, ["Space is a vacuum", "Sound needs particles to travel"], "Sound cannot travel through a vacuum, so they use radio waves."],
  ["A bat emits ultrasound. The echo returns from a moth after 0.01 s. Sound travels at 340 m/s. How far away is the moth?", 3, ["Distance there and back = 340 × 0.01 = 3.4 m", "Divide by 2", "= 1.7 m"], "340 × 0.01 = 3.4 m there and back, so the moth is 1.7 m away."]
]);

/* ---------------------------------------------------------------- Light */
Q("k-light", [
  ["How fast does light travel?", 1, ["300 000 km/s (3 × 10⁸ m/s)"], "About 300 000 km per second."],
  ["Explain how we see objects that do not give out light.", 2, ["Light from a source reflects off the object", "And enters our eyes"], "Light bounces off the object and goes into our eyes."],
  ["State the law of reflection.", 1, ["Angle of incidence = angle of reflection"], "The angle of incidence equals the angle of reflection."],
  ["What is the normal?", 1, ["A line at 90° to the surface where the ray hits"], "An imaginary line at right angles to the surface."],
  ["Describe the image in a plane mirror.", 3, ["Same size", "Upright but laterally inverted (left-right swapped)", "As far behind the mirror as the object is in front / virtual"], "The image is the same size, upright, back-to-front and the same distance behind the mirror."],
  ["Explain the difference between specular and diffuse reflection.", 2, ["Specular: smooth surface, reflects in one direction (clear image)", "Diffuse: rough surface, scatters light in many directions"], "A smooth surface reflects light in one direction; a rough one scatters it."],
  ["What is refraction and why does it happen?", 2, ["The bending of light as it enters a different material", "Because its speed changes"], "Light bends when it enters a new material because its speed changes."],
  ["Explain why a swimming pool looks shallower than it really is.", 2, ["Light from the bottom refracts away from the normal as it leaves the water", "Brain assumes light travels in straight lines, so the bottom appears higher"], "Light bends as it leaves the water, so the bottom appears closer than it is."],
  ["Describe how a prism produces a spectrum.", 2, ["White light is a mixture of colours", "Each colour refracts by a different amount (dispersion)"], "Each colour in white light bends by a different amount, so they spread out."],
  ["List the colours of the spectrum in order.", 1, ["Red, orange, yellow, green, blue, indigo, violet"], "Red, orange, yellow, green, blue, indigo, violet."],
  ["Explain why a red shirt looks red in white light.", 2, ["It reflects red light", "And absorbs all the other colours"], "It reflects red light and absorbs the rest."],
  ["What colour does a blue object look through a red filter? Explain.", 2, ["Black", "The filter only lets red through, and the object absorbs red"], "Black, because only red light gets through and the blue object absorbs it."],
  { stem: "A ray of light hits a plane mirror at an angle of 35° to the mirror's surface.",
    parts: [
      { p: "(a)", q: "Calculate the angle of incidence.", marks: 1, points: ["90 − 35 = 55°"], model: "55° (angles are measured from the normal)." },
      { p: "(b)", q: "What is the angle of reflection?", marks: 1, points: ["55°"], model: "55°" }
    ] },
  ["Describe the function of the cornea, lens and retina in the eye.", 3, ["Cornea refracts light", "Lens focuses light", "Retina detects light and sends signals to the brain (optic nerve)"], "The cornea bends light, the lens focuses it and the retina detects it."],
  ["Describe how a pinhole camera forms an image.", 2, ["Light travels in straight lines through the pinhole", "Forms an upside-down (inverted) image on the screen"], "Rays go in straight lines through the hole, so the image is upside down."],
  ["Explain why shadows form.", 2, ["Light travels in straight lines", "An opaque object blocks the light"], "Light travels in straight lines and can't pass through opaque objects."],
  ["Explain the difference between transparent, translucent and opaque.", 3, ["Transparent: lets all light through, see clearly", "Translucent: lets some light through, scattered", "Opaque: no light passes through"], "Transparent lets light through clearly, translucent lets some through blurred, opaque lets none through."],
  ["Explain what happens to the speed of light when it enters glass from air.", 1, ["It slows down"], "It slows down."]
]);

/* ---------------------------------------------------------------- Electric circuits */
Q("k-circuits", [
  ["What is electric current and its unit?", 2, ["Flow of charge (electrons)", "Ampere / amp (A)"], "Current is the flow of charge, measured in amps."],
  ["How is an ammeter connected and why?", 2, ["In series", "So all the current flows through it"], "In series, so the current goes through it."],
  ["How is a voltmeter connected?", 1, ["In parallel across the component"], "In parallel across the component."],
  ["What is resistance and its unit?", 2, ["How much a component opposes the current", "Ohm (Ω)"], "Resistance is opposition to current, measured in ohms."],
  ["Write the equation linking voltage, current and resistance.", 1, ["V = I × R"], "voltage = current × resistance"],
  ["Calculate the current in a 20 Ω resistor with 6 V across it.", 2, ["I = V ÷ R = 6 ÷ 20", "= 0.3 A"], "6 ÷ 20 = 0.3 A"],
  ["Give two advantages of wiring lights in parallel.", 2, ["If one bulb breaks, the others stay on", "Each bulb gets the full voltage / can be switched separately"], "Each bulb stays bright and works independently if another fails."],
  ["Three identical bulbs are in series with a 6 V battery. What is the voltage across each?", 1, ["2 V"], "6 ÷ 3 = 2 V each."],
  ["In a parallel circuit, the currents in two branches are 0.2 A and 0.3 A. What is the current from the cell?", 1, ["0.5 A"], "0.2 + 0.3 = 0.5 A"],
  ["What happens to the current in a series circuit when more bulbs are added?", 2, ["Current decreases", "Total resistance increases"], "The current falls because the total resistance increases."],
  ["Explain the difference between a conductor and an insulator, with an example of each.", 2, ["Conductor lets current flow easily, e.g. copper / metal", "Insulator does not, e.g. plastic / rubber"], "Conductors like copper let current through; insulators like plastic don't."],
  { stem: "A student measures the current through a resistor at different voltages.", table: { head: ["Voltage in V", "1.5", "3.0", "4.5", "6.0"], rows: [["Current in A", "0.10", "0.20", "0.30", "0.40"]] },
    parts: [
      { p: "(a)", q: "Describe the relationship between voltage and current.", marks: 1, points: ["Directly proportional (doubling voltage doubles current)"], model: "Current is directly proportional to voltage." },
      { p: "(b)", q: "Calculate the resistance.", marks: 2, points: ["R = V ÷ I = 6.0 ÷ 0.40", "= 15 Ω"], model: "6.0 ÷ 0.40 = 15 Ω" },
      { p: "(c)", q: "Predict the current at 9 V.", marks: 1, points: ["0.60 A"], model: "0.60 A" }
    ] },
  ["Explain why a wire gets hot when current flows.", 2, ["Electrons collide with the atoms (ions) in the wire", "Transferring energy that heats it"], "The electrons bump into atoms in the wire, transferring energy as heat."],
  ["What is the job of a cell or battery in a circuit?", 1, ["Provides the push (voltage / energy) that makes current flow"], "It gives the charges energy and pushes the current round."],
  ["Explain how static electricity is produced by rubbing a balloon on hair.", 2, ["Electrons transfer from the hair to the balloon", "Balloon becomes negative, hair positive"], "Rubbing moves electrons from the hair to the balloon, so the balloon is negative and the hair positive."],
  ["Describe what happens when two negatively charged balloons are brought together.", 1, ["They repel"], "They push apart, because like charges repel."],
  ["Draw circuit symbols for a cell, a lamp and a switch (describe them in words).", 3, ["Cell: long and short parallel lines", "Lamp: circle with a cross", "Switch: a break with a hinged line"], "A cell is a long and short line; a lamp is a circle with a cross; a switch is a gap with a hinged line."],
  ["Explain why a fuse is used in a plug.", 2, ["Melts if the current gets too high", "Breaks the circuit to prevent fire / overheating"], "If too much current flows the fuse melts, cutting the circuit and preventing fire."]
]);

/* ---------------------------------------------------------------- Magnets and electromagnets */
Q("k-magnets", [
  ["Name three magnetic materials.", 3, ["Iron", "Nickel", "Cobalt (also steel)"], "Iron, nickel and cobalt."],
  ["What happens when two north poles are brought together?", 1, ["They repel"], "They repel."],
  ["Describe the shape of the magnetic field around a bar magnet.", 2, ["Field lines go from north to south pole", "Lines are closest together (strongest) at the poles"], "Field lines loop from the north pole round to the south pole, and are most concentrated at the poles."],
  ["Describe how to use a plotting compass to find a magnetic field shape.", 3, ["Place the compass near the magnet and mark where its needle points", "Move the compass to the end of the mark and repeat", "Join the dots to draw a field line; repeat from different starting points"], "Put a compass by the magnet, mark the direction of the needle, move along and repeat, then join the marks."],
  ["Explain why a compass points north.", 2, ["The Earth has a magnetic field", "The compass needle is a magnet that lines up with it"], "The needle is a small magnet that lines up with the Earth's magnetic field."],
  ["Give three ways to make an electromagnet stronger.", 3, ["More turns of wire on the coil", "Increase the current", "Use an iron core"], "Add more turns, increase the current and use an iron core."],
  ["Give two advantages of an electromagnet over a permanent magnet.", 2, ["Can be switched on and off", "Strength can be changed"], "It can be turned off and its strength can be changed."],
  ["Describe the magnetic field around a straight wire carrying a current.", 2, ["Circular rings around the wire", "Direction reverses if the current reverses / weaker further away"], "Circles around the wire, getting weaker further out."],
  ["Explain why iron is used for the core of an electromagnet, not steel.", 2, ["Iron is magnetically soft – loses its magnetism when the current is switched off", "Steel stays magnetised"], "Iron loses its magnetism straight away when switched off, but steel would stay magnetised."],
  ["Describe how an electric bell works.", 3, ["Current flows, electromagnet attracts the iron armature", "Hammer hits the gong; contact breaks, switching the electromagnet off", "Spring pulls the armature back, contact is remade and it repeats"], "The electromagnet pulls the hammer to hit the bell, which breaks the circuit; the spring pulls it back, completing the circuit again, so it repeats."],
  ["Give two uses of electromagnets.", 2, ["Scrapyard crane / electric bell / relay", "Speakers / MRI scanner / motors / door locks"], "Scrapyard cranes and loudspeakers."],
  { stem: "A student counts the number of paper clips an electromagnet picks up.", table: { head: ["Number of turns", "10", "20", "30", "40"], rows: [["Number of paper clips", "3", "6", "9", "12"]] },
    parts: [
      { p: "(a)", q: "Describe the pattern in the results.", marks: 1, points: ["More turns, more clips – proportional (3 clips per 10 turns)"], model: "The number of clips is proportional to the number of turns." },
      { p: "(b)", q: "Give two variables she must keep the same.", marks: 2, points: ["Current / voltage", "Core / size of clips / type of wire"], model: "The current and the type of core." },
      { p: "(c)", q: "Predict the number of clips with 50 turns.", marks: 1, points: ["15"], model: "15" }
    ] },
  ["Explain why a magnet can be used to separate steel cans from aluminium cans.", 1, ["Steel is magnetic, aluminium is not"], "Steel is attracted to the magnet; aluminium isn't."],
  ["How could you test whether a metal bar is a magnet or just magnetic?", 2, ["Bring each end near a known magnet's pole", "Only a magnet can repel; a magnetic material is always attracted"], "Only a magnet will repel a magnet's pole; magnetic materials are only ever attracted."],
  ["Describe the magnetic field of a solenoid (coil).", 2, ["Like a bar magnet's field outside", "Strong and uniform inside the coil"], "Outside it looks like a bar magnet's field; inside it is strong and uniform."],
  ["What is the motor effect?", 1, ["A wire carrying a current in a magnetic field feels a force"], "A current-carrying wire in a magnetic field experiences a force."],
  ["Give two ways to make a motor spin faster.", 2, ["Increase the current", "Stronger magnet / more turns on the coil"], "Increase the current or use a stronger magnet."],
  ["Explain why the Earth's magnetic field is useful to living things.", 1, ["Protects from charged particles from the Sun / used for navigation by birds"], "It helps migrating birds navigate and shields us from charged particles from the Sun."]
]);

/* ---------------------------------------------------------------- Particles, density and changes of state */
Q("k-matter", [
  ["Describe the arrangement and movement of particles in a solid, liquid and gas.", 3, ["Solid: close, regular, vibrate in place", "Liquid: close, random, slide past each other", "Gas: far apart, random, move quickly in all directions"], "Solid – close, regular and vibrating; liquid – close but random and moving around; gas – far apart and fast-moving."],
  ["Write the equation for density, with units.", 2, ["density = mass ÷ volume", "kg/m³ or g/cm³"], "density = mass ÷ volume (g/cm³ or kg/m³)"],
  ["A block has a mass of 540 g and a volume of 200 cm³. Calculate its density.", 2, ["540 ÷ 200", "= 2.7 g/cm³"], "540 ÷ 200 = 2.7 g/cm³"],
  ["Explain why gases have a much lower density than solids.", 2, ["Gas particles are far apart", "So there is less mass in the same volume"], "Gas particles are spread out, so a given volume has much less mass."],
  ["Will a block of density 0.8 g/cm³ float in water (1.0 g/cm³)? Explain.", 2, ["Yes, it floats", "It is less dense than water"], "Yes, because it is less dense than water."],
  ["Name the changes of state: solid to liquid, liquid to gas, gas to liquid and liquid to solid.", 4, ["Melting", "Evaporating / boiling", "Condensing", "Freezing"], "Melting, evaporating (boiling), condensing and freezing."],
  ["What is sublimation?", 1, ["A solid turning straight into a gas"], "When a solid turns directly into a gas."],
  ["Explain why mass is conserved when ice melts.", 1, ["The same particles are there, just arranged differently"], "No particles are added or lost; they are only rearranged."],
  ["Explain the difference between evaporation and boiling.", 2, ["Evaporation happens at any temperature, from the surface only", "Boiling happens at the boiling point, throughout the liquid (bubbles)"], "Evaporation happens at the surface at any temperature; boiling happens throughout the liquid at its boiling point."],
  ["Explain why a gas can be squashed but a liquid can't easily be.", 2, ["Gas particles have large gaps between them", "Liquid particles are already touching"], "There is lots of space between gas particles, but liquid particles are already close together."],
  ["What is diffusion? Give an example.", 2, ["Spreading of particles from high to low concentration", "E.g. perfume spreading through a room"], "Particles spreading out from where there are many to where there are few, like a smell spreading across a room."],
  ["Explain why diffusion is faster in a gas than in a liquid.", 1, ["Gas particles move faster and have more space"], "Gas particles move faster and there are bigger gaps."],
  { stem: "A student heats some ice from −20 °C and records the temperature every minute until the water boils.",
    parts: [
      { p: "(a)", q: "At what temperature does the temperature stay level the first time, and why?", marks: 2, points: ["0 °C", "The ice is melting – energy is used to break bonds, not raise temperature"], model: "At 0 °C, because the energy is being used to melt the ice." },
      { p: "(b)", q: "At what temperature does it level off the second time?", marks: 1, points: ["100 °C (boiling)"], model: "100 °C, when the water boils." }
    ] },
  ["Explain why a sealed balloon gets bigger in the sun.", 2, ["Gas particles gain energy and move faster", "Hit the walls harder and more often, so pressure increases and the balloon expands"], "The gas heats up, its particles move faster and push harder on the balloon, so it expands."],
  ["Explain Brownian motion of smoke particles.", 2, ["Smoke specks move in a random, jerky way", "Because they are hit by fast-moving invisible air particles"], "Smoke particles jiggle randomly because they are bombarded by air particles."],
  ["Describe how to find the density of a regular block.", 3, ["Measure the mass on a balance", "Measure length, width and height with a ruler and multiply to find the volume", "Divide mass by volume"], "Weigh it, measure its sides to find its volume, then divide mass by volume."],
  ["Explain why ice floats on water.", 1, ["Ice is less dense than water"], "Ice is less dense than liquid water."],
  ["Explain why a puddle dries up faster on a windy day.", 2, ["Wind blows away the evaporated water particles", "So more can evaporate"], "The wind carries away water vapour, so evaporation is faster."]
]);

/* ---------------------------------------------------------------- Space */
Q("k-space", [
  ["Explain what causes day and night.", 2, ["The Earth spins on its axis", "Once every 24 hours; the side facing the Sun has day"], "The Earth spins once every 24 hours, so each place faces towards and then away from the Sun."],
  ["How long does it take the Earth to orbit the Sun?", 1, ["About 365¼ days (one year)"], "One year, about 365 days."],
  ["Explain why we have seasons.", 3, ["The Earth's axis is tilted", "In summer our hemisphere tilts towards the Sun", "Sun higher in the sky / longer days / more concentrated energy"], "The tilted axis means that in summer our half of Earth leans towards the Sun, giving longer days and stronger sunlight."],
  ["List the planets in order from the Sun.", 2, ["Mercury, Venus, Earth, Mars", "Jupiter, Saturn, Uranus, Neptune"], "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."],
  ["What is a light year?", 1, ["The distance light travels in one year"], "The distance light travels in a year."],
  ["Explain why we can see the Moon even though it does not give out light.", 1, ["It reflects light from the Sun"], "It reflects sunlight."],
  ["Explain why the Moon appears to change shape (phases).", 2, ["We see different amounts of its sunlit half", "As it orbits the Earth (about 28 days)"], "As the Moon orbits us, we see different amounts of the half lit by the Sun."],
  ["What force keeps the planets in orbit around the Sun?", 1, ["Gravity"], "Gravity."],
  ["Give two factors that affect the gravitational force between objects.", 2, ["Their masses", "The distance between them"], "The masses of the objects and how far apart they are."],
  ["What is a galaxy? Name ours.", 2, ["A huge group of billions of stars", "The Milky Way"], "A huge collection of billions of stars; ours is the Milky Way."],
  ["Put these in order of size, smallest first: galaxy, planet, universe, solar system, star.", 2, ["Planet, star, solar system", "Galaxy, universe"], "Planet, star, solar system, galaxy, universe."],
  ["Explain what a solar eclipse is.", 2, ["The Moon passes between the Sun and the Earth", "Blocking the Sun's light / casting a shadow on Earth"], "The Moon moves between the Sun and Earth and blocks the Sun's light."],
  ["Explain what a lunar eclipse is.", 2, ["The Earth is between the Sun and the Moon", "The Earth's shadow falls on the Moon"], "The Earth comes between the Sun and Moon, and its shadow falls on the Moon."],
  { stem: "The table shows data about four planets.", table: { head: ["Planet", "Distance from Sun (Earth = 1)", "Time to orbit in Earth years", "Surface temp in °C"], rows: [["Mercury", "0.4", "0.24", "170"], ["Earth", "1.0", "1.0", "15"], ["Mars", "1.5", "1.9", "−60"], ["Jupiter", "5.2", "11.9", "−110"]] },
    parts: [
      { p: "(a)", q: "Describe the relationship between distance from the Sun and orbit time.", marks: 1, points: ["Further away, longer orbit time"], model: "The further from the Sun, the longer the orbit takes." },
      { p: "(b)", q: "Suggest why Jupiter is colder than Mars.", marks: 1, points: ["Further from the Sun, so receives less energy"], model: "It is further from the Sun, so it gets less heat." }
    ] },
  ["Explain why astronauts feel weightless on the International Space Station even though gravity acts on them.", 2, ["They are in free fall (orbiting)", "Falling at the same rate as the station"], "They and the station are falling together around the Earth, so nothing pushes back on them."],
  ["Why do we see stars only at night?", 1, ["During the day the Sun's light is much brighter and drowns them out"], "Sunlight is too bright, so we can't see them during the day."],
  ["What is the Sun?", 1, ["A star"], "A star."],
  ["Give one reason why it is difficult to send people to Mars.", 1, ["Very long journey / need food, water, oxygen / radiation / cost"], "The journey takes months, so they would need lots of food, water and oxygen."]
]);

})(window.SUBJECT.parts[0].sections);
