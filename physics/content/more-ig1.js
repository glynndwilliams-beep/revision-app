/* More exam questions for IGCSE Physics (4PH1): equations, forces and motion, electricity.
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

/* ---------------------------------------------------------------- Equations to learn */
Q("ig-equations", [
  ["State the equation linking average speed, distance moved and time taken.", 1, ["average speed = distance moved ÷ time taken"], "average speed = distance moved ÷ time taken"],
  ["State the equation linking acceleration, change in velocity and time taken.", 1, ["acceleration = change in velocity ÷ time taken"], "a = (v − u) ÷ t"],
  ["State the equation linking force, mass and acceleration.", 1, ["force = mass × acceleration"], "F = m × a"],
  ["State the equation linking weight, mass and gravitational field strength.", 1, ["weight = mass × gravitational field strength"], "W = m × g"],
  ["State the equation linking momentum, mass and velocity.", 1, ["momentum = mass × velocity"], "p = m × v"],
  ["State the equation linking moment, force and perpendicular distance from the pivot.", 1, ["moment = force × perpendicular distance from the pivot"], "moment = F × d"],
  ["State the equation linking charge, current and time.", 1, ["charge = current × time"], "Q = I × t"],
  ["State the equation linking energy transferred, charge and voltage.", 1, ["energy transferred = charge × voltage"], "E = Q × V"],
  ["State the two equations for electrical power.", 2, ["power = current × voltage", "(and) energy transferred = current × voltage × time"], "P = I × V, and E = I × V × t"],
  ["State the equation linking wave speed, frequency and wavelength.", 1, ["wave speed = frequency × wavelength"], "v = f × λ"],
  ["State the equation linking refractive index, angle of incidence and angle of refraction.", 1, ["n = sin i ÷ sin r"], "n = sin i ÷ sin r"],
  ["State the equations for kinetic energy and gravitational potential energy.", 2, ["kinetic energy = ½ × mass × speed²", "GPE = mass × g × height"], "KE = ½mv² and GPE = mgh"],
  ["State the equations for efficiency and for power in terms of work done.", 2, ["efficiency = useful energy output ÷ total energy input (× 100%)", "power = work done ÷ time taken"], "efficiency = useful output ÷ total input; P = W ÷ t"],
  ["State the equations for density and for pressure.", 2, ["density = mass ÷ volume", "pressure = force ÷ area"], "ρ = m ÷ V and p = F ÷ A"],
  { stem: "Use the equations you have learned. Take g = 10 N/kg.",
    parts: [
      { p: "(a)", q: "A current of 2 A flows for 30 s. Calculate the charge.", marks: 2, points: ["Q = I × t = 2 × 30", "= 60 C"], model: "2 × 30 = 60 C" },
      { p: "(b)", q: "This charge passes through a voltage of 12 V. Calculate the energy transferred.", marks: 2, points: ["E = Q × V = 60 × 12", "= 720 J"], model: "60 × 12 = 720 J" }
    ] },
  ["State the equation linking frequency and time period.", 1, ["frequency = 1 ÷ time period"], "f = 1 ÷ T"],
  ["Rearrange V = I × R to make R the subject, then calculate R when V = 230 V and I = 5 A.", 2, ["R = V ÷ I", "230 ÷ 5 = 46 Ω"], "R = V ÷ I = 230 ÷ 5 = 46 Ω"]
]);

/* ---------------------------------------------------------------- 1(b) Movement and position */
Q("ig-motion", [
  ["Explain the difference between speed and velocity.", 2, ["Speed is a scalar (size only)", "Velocity is a vector – speed in a given direction"], "Velocity is speed in a particular direction; speed has no direction."],
  ["What does the gradient of a distance-time graph represent?", 1, ["Speed"], "Speed."],
  ["What does the gradient of a velocity-time graph represent?", 1, ["Acceleration"], "Acceleration."],
  ["What does the area under a velocity-time graph represent?", 1, ["Distance travelled"], "The distance travelled."],
  ["A car accelerates from 10 m/s to 25 m/s in 5 s. Calculate its acceleration.", 3, ["a = (v − u) ÷ t", "= (25 − 10) ÷ 5", "= 3 m/s²"], "(25 − 10) ÷ 5 = 3 m/s²"],
  ["A ball is dropped from rest and falls with acceleration 10 m/s². Calculate its velocity after 2.5 s.", 2, ["v = u + at = 0 + 10 × 2.5", "= 25 m/s"], "0 + 10 × 2.5 = 25 m/s"],
  ["State the equation linking final speed, initial speed, acceleration and distance moved.", 1, ["v² = u² + 2as"], "v² = u² + 2as"],
  ["A stone is dropped from rest down a well. It hits the water at 20 m/s. Calculate the depth of the well (a = 10 m/s²).", 3, ["v² = u² + 2as so 400 = 0 + 2 × 10 × s", "s = 400 ÷ 20", "= 20 m"], "400 = 20s, so s = 20 m"],
  ["A plane needs to reach 80 m/s to take off. It accelerates at 4 m/s² from rest. Calculate the runway length needed.", 3, ["v² = u² + 2as: 6400 = 2 × 4 × s", "s = 6400 ÷ 8", "= 800 m"], "6400 = 8s, so s = 800 m"],
  ["What does a negative gradient on a velocity-time graph show?", 1, ["Deceleration (slowing down)"], "The object is slowing down."],
  ["What does a horizontal line on a velocity-time graph show?", 1, ["Constant velocity (zero acceleration)"], "Constant velocity."],
  { stem: "A cyclist's journey is shown by these points on a velocity-time graph: she starts at rest, reaches 8 m/s after 4 s, stays at 8 m/s until 14 s, then slows steadily to rest at 18 s.",
    parts: [
      { p: "(a)", q: "Calculate her acceleration in the first 4 s.", marks: 2, points: ["8 ÷ 4", "= 2 m/s²"], model: "8 ÷ 4 = 2 m/s²" },
      { p: "(b)", q: "Calculate the distance travelled at constant speed.", marks: 2, points: ["8 × 10", "= 80 m"], model: "8 m/s × 10 s = 80 m" },
      { p: "(c)", q: "Calculate the total distance travelled.", marks: 3, points: ["First part ½ × 4 × 8 = 16 m", "Last part ½ × 4 × 8 = 16 m", "Total 16 + 80 + 16 = 112 m"], model: "16 + 80 + 16 = 112 m" },
      { p: "(d)", q: "Calculate her average speed for the whole journey.", marks: 2, points: ["112 ÷ 18", "= 6.2 m/s"], model: "112 ÷ 18 = 6.2 m/s" }
    ] },
  ["A distance-time graph is a curve that gets less steep. Describe the motion.", 1, ["Slowing down (decelerating)"], "The object is slowing down."],
  ["Describe how to find the speed of a trolley using a ticker timer or video, rather than light gates.", 2, ["Measure distance between marks / positions in known time intervals", "Speed = distance ÷ time for each interval"], "Measure how far it moves in each known time interval and divide distance by time."],
  ["A runner travels 100 m north then 100 m south in 40 s. Calculate her average speed and average velocity.", 2, ["Average speed = 200 ÷ 40 = 5 m/s", "Average velocity = 0 (back where she started)"], "Speed is 5 m/s, but her velocity is 0 because her displacement is zero."],
  ["Give two reasons why light gates give more reliable results than a stopwatch.", 2, ["No reaction time error", "Can measure very short times / more precise / record automatically"], "They remove reaction time and measure short times precisely."],
  ["A train decelerates from 30 m/s to rest over 450 m. Calculate the deceleration.", 3, ["0 = 900 + 2 × a × 450", "a = −900 ÷ 900", "= −1 m/s² (deceleration 1 m/s²)"], "0 = 30² + 2a × 450, so a = −1 m/s²"]
]);

/* ---------------------------------------------------------------- 1(c) Forces and their effects */
Q("ig-forces", [
  ["Explain the difference between a scalar and a vector quantity, with an example of each.", 3, ["Scalar has size (magnitude) only", "Vector has size and direction", "E.g. scalar: mass / speed / energy; vector: force / velocity / acceleration"], "A scalar has size only (e.g. speed); a vector has size and direction (e.g. force)."],
  ["Name three types of force and give the cause of each.", 3, ["Weight – gravity", "Friction / drag – surfaces or fluid resisting motion", "Electrostatic / magnetic / upthrust / tension / normal reaction"], "Weight from gravity, friction from rubbing surfaces and air resistance from moving through air."],
  ["A 1200 kg car has a resultant force of 3600 N. Calculate its acceleration.", 2, ["a = F ÷ m = 3600 ÷ 1200", "= 3 m/s²"], "3600 ÷ 1200 = 3 m/s²"],
  ["Explain why a lorry needs a bigger force than a car to reach the same acceleration.", 2, ["Lorry has a bigger mass", "F = ma, so more force needed for the same a"], "The lorry has more mass, so by F = ma it needs a larger force."],
  ["Define stopping distance and name its two parts.", 3, ["Total distance to stop from seeing a hazard", "Thinking distance", "Braking distance"], "Stopping distance = thinking distance + braking distance."],
  ["Give two factors that increase thinking distance.", 2, ["Higher speed", "Tiredness / alcohol / drugs / distractions (slower reaction time)"], "Higher speed and slow reactions from tiredness or alcohol."],
  ["Give two factors that increase braking distance.", 2, ["Higher speed / greater mass", "Wet or icy road / worn tyres / worn brakes"], "Higher speed and wet or icy roads."],
  ["Explain why braking distance increases a lot when speed doubles.", 2, ["Kinetic energy depends on speed squared", "So four times the energy must be removed by the brakes"], "KE = ½mv², so doubling the speed gives four times the energy for the brakes to remove."],
  ["Explain what is meant by terminal velocity.", 2, ["When air resistance (drag) equals weight", "Resultant force zero, so constant velocity"], "It is the steady speed reached when drag equals weight, so there is no resultant force."],
  ["Explain how friction causes heating.", 1, ["Work done against friction transfers energy to thermal stores"], "Work done against friction transfers energy as heat."],
  ["Describe how a resultant force can change the motion of an object.", 2, ["Change its speed", "Change its direction (or shape)"], "It can speed it up, slow it down or change its direction."],
  { stem: "A student investigates how the mass of a trolley affects its acceleration. She pulls the trolley with a constant force of 2 N.", table: { head: ["Mass in kg", "0.5", "1.0", "1.5", "2.0"], rows: [["Acceleration in m/s²", "4.0", "2.0", "1.3", "1.0"]] },
    parts: [
      { p: "(a)", q: "Describe the relationship between mass and acceleration.", marks: 2, points: ["As mass increases acceleration decreases", "Inversely proportional (doubling mass halves acceleration)"], model: "Acceleration is inversely proportional to mass: doubling the mass halves it." },
      { p: "(b)", q: "Show that the results fit F = m × a.", marks: 1, points: ["e.g. 0.5 × 4.0 = 2 N; 1.0 × 2.0 = 2 N"], model: "m × a = 2 N in each case, e.g. 0.5 × 4.0 = 2." },
      { p: "(c)", q: "Suggest how she could compensate for friction.", marks: 1, points: ["Tilt the runway slightly so the trolley just rolls at a constant speed"], model: "Slope the runway slightly so friction is balanced." }
    ] },
  ["A skydiver opens her parachute. Explain why she slows down and then reaches a new, lower terminal velocity.", 3, ["Area increases, so air resistance increases above weight", "Resultant force upwards, so she decelerates", "As speed falls, drag falls until it equals weight again"], "The parachute increases drag above her weight, so she slows; as she slows drag falls until it balances her weight at a lower speed."],
  ["Explain why a feather and a hammer fall at the same rate on the Moon.", 2, ["No air on the Moon, so no air resistance", "Only gravity acts, giving the same acceleration"], "With no air resistance, both accelerate at the same rate due to gravity."],
  ["A rocket of mass 2000 kg has a thrust of 30 000 N. Calculate its acceleration as it leaves the ground (g = 10 N/kg).", 3, ["Weight = 2000 × 10 = 20 000 N", "Resultant = 30 000 − 20 000 = 10 000 N", "a = 10 000 ÷ 2000 = 5 m/s²"], "Weight 20 000 N, resultant 10 000 N, a = 5 m/s²"],
  ["Explain why road safety campaigns tell drivers not to use their phones.", 2, ["Distraction increases reaction time", "So thinking distance and stopping distance increase"], "Phones distract drivers, increasing reaction time and so stopping distance."],
  ["Describe how to measure human reaction time using a dropped ruler.", 3, ["One person drops a ruler between the other's finger and thumb", "Measure the distance it falls before being caught", "Use a conversion table / longer distance means slower reaction; repeat and average"], "Drop a ruler between someone's fingers, measure how far it falls before they catch it, repeat and average; further means slower."]
]);

/* ---------------------------------------------------------------- 1(c) Stretching springs */
Q("ig-springs", [
  ["State Hooke's law.", 2, ["Extension is directly proportional to the force (load)", "Up to the limit of proportionality"], "The extension is directly proportional to the load, up to the limit of proportionality."],
  ["What is meant by elastic behaviour?", 1, ["The object returns to its original shape when the force is removed"], "It goes back to its original shape when the load is removed."],
  ["What is meant by the limit of proportionality?", 1, ["The point beyond which extension is no longer proportional to force"], "The point after which the graph is no longer a straight line."],
  ["A spring's original length is 12 cm. With a load it is 17 cm long. What is the extension?", 1, ["5 cm"], "17 − 12 = 5 cm"],
  ["A spring extends 4 cm with a 2 N load. Calculate the extension with 5 N, assuming Hooke's law.", 2, ["2 cm per N", "5 × 2 = 10 cm"], "2 cm per newton, so 10 cm."],
  ["Describe the force-extension graph for a rubber band.", 2, ["Curve – not a straight line (does not obey Hooke's law)", "Gets steeper / stiffer at large extensions"], "It is curved rather than straight, so rubber doesn't obey Hooke's law."],
  ["Describe the force-extension graph for a metal wire.", 2, ["Straight line through the origin at first (obeys Hooke's law)", "Then curves after the limit of proportionality; stretches a lot before breaking"], "Straight at first, then it curves once past the limit of proportionality."],
  ["Explain why you should measure extension with the ruler at eye level.", 1, ["To avoid parallax error"], "To avoid parallax error."],
  ["Explain how to make sure the spring readings are accurate.", 2, ["Use a fixed pointer on the spring next to the ruler", "Keep the ruler vertical / read at eye level / wait for the spring to stop moving"], "Attach a pointer, keep the ruler vertical and read at eye level once the spring is still."],
  ["Give one safety precaution when stretching springs or wires.", 1, ["Wear goggles / put a tray or cushion under masses"], "Wear eye protection in case it snaps."],
  ["What is meant by plastic behaviour?", 1, ["The object stays permanently stretched / deformed when the load is removed"], "It does not return to its original shape."],
  { stem: "A student adds masses to a spring and records the length.", table: { head: ["Load in N", "0", "1", "2", "3", "4", "5"], rows: [["Length in cm", "10.0", "12.0", "14.0", "16.0", "18.5", "22.0"]] },
    parts: [
      { p: "(a)", q: "Calculate the extension for a 3 N load.", marks: 1, points: ["16.0 − 10.0 = 6.0 cm"], model: "6.0 cm" },
      { p: "(b)", q: "Between which loads is the limit of proportionality passed? Explain.", marks: 2, points: ["Between 3 N and 4 N", "Extension per newton increases from 2 cm to 2.5 cm"], model: "Between 3 N and 4 N, because the extension per newton is no longer 2 cm." },
      { p: "(c)", q: "Calculate the spring constant in N/cm in the Hooke's law region.", marks: 2, points: ["k = F ÷ x = 3 ÷ 6", "= 0.5 N/cm"], model: "3 ÷ 6 = 0.5 N/cm" }
    ] },
  ["Explain why a car's suspension uses springs.", 1, ["To absorb bumps / smooth the ride"], "To absorb bumps and smooth the ride."],
  ["What is the extension of a spring with no load?", 1, ["Zero"], "Zero."],
  ["Two identical springs are put in series and the same load is added. How does the total extension compare with one spring?", 1, ["Double (each spring extends the same amount)"], "It doubles."],
  ["Explain why a bungee cord must not pass its elastic limit.", 2, ["It would be permanently stretched", "And may not stop the jumper safely next time"], "It would not return to its original length and might not work safely again."],
  ["Explain why the masses are added one at a time.", 1, ["To get several readings / see where the graph stops being linear"], "To get enough readings to plot a graph and see the limit."],
  ["Describe how to use the graph to find the load on a spring with an unknown mass.", 2, ["Measure the extension", "Read across from the graph to find the corresponding force"], "Measure its extension and read off the matching load from the graph."]
]);

/* ---------------------------------------------------------------- 1(c) Momentum (Paper 2) */
Q("ig-momentum", [
  ["Calculate the momentum of a 60 kg runner moving at 8 m/s.", 2, ["p = mv = 60 × 8", "= 480 kg m/s"], "60 × 8 = 480 kg m/s"],
  ["State the principle of conservation of momentum.", 2, ["Total momentum before = total momentum after", "In a closed system / when no external forces act"], "In a closed system, total momentum before a collision equals total momentum after."],
  ["State the equation linking force, change in momentum and time.", 1, ["force = change in momentum ÷ time taken"], "F = (mv − mu) ÷ t"],
  ["State Newton's third law.", 2, ["If object A exerts a force on B, B exerts an equal force on A", "In the opposite direction (same type of force)"], "When two objects interact, they exert equal and opposite forces on each other."],
  ["Explain how a car's crumple zone reduces injury.", 3, ["Crumples, increasing the time of the collision", "Same change in momentum over a longer time", "So smaller force on passengers"], "The crumple zone makes the collision last longer, so the same momentum change happens with a smaller force."],
  ["Explain how an airbag reduces injury.", 2, ["Increases the time for the person's momentum to reduce to zero", "So the force is smaller (and spread over a larger area)"], "It increases the time taken to stop, reducing the force."],
  ["A 0.06 kg tennis ball is hit from rest to 50 m/s. The racket is in contact for 0.01 s. Calculate the average force.", 3, ["Change in momentum = 0.06 × 50 = 3 kg m/s", "F = 3 ÷ 0.01", "= 300 N"], "3 ÷ 0.01 = 300 N"],
  ["Explain why a gun recoils when fired.", 3, ["Total momentum before is zero", "Bullet gains forward momentum", "Gun gains equal backward momentum so total stays zero"], "Momentum before is zero, so the bullet's forward momentum is matched by the gun's backward momentum."],
  ["A 0.02 kg bullet leaves a 4 kg gun at 400 m/s. Calculate the recoil velocity of the gun.", 3, ["Bullet momentum = 0.02 × 400 = 8 kg m/s", "Gun momentum = 8 kg m/s backwards", "v = 8 ÷ 4 = 2 m/s (backwards)"], "8 ÷ 4 = 2 m/s backwards"],
  ["Explain why a cyclist's helmet has a crushable foam layer.", 2, ["Foam crushes, increasing the impact time", "Reduces the force on the head"], "Crushing foam makes the impact last longer, reducing the force."],
  ["Explain how Newton's third law lets a rocket accelerate in space.", 2, ["Rocket pushes exhaust gases backwards", "Gases push the rocket forwards with an equal force"], "The rocket pushes gases backwards and the gases push the rocket forwards."],
  { stem: "A 1000 kg car travelling at 12 m/s crashes into the back of a stationary 1500 kg van. They stick together.",
    parts: [
      { p: "(a)", q: "Calculate the momentum of the car before the collision.", marks: 2, points: ["1000 × 12", "= 12 000 kg m/s"], model: "12 000 kg m/s" },
      { p: "(b)", q: "Calculate their velocity just after the collision.", marks: 3, points: ["Total momentum after = 12 000 kg m/s", "Total mass = 2500 kg", "v = 12 000 ÷ 2500 = 4.8 m/s"], model: "12 000 ÷ 2500 = 4.8 m/s" },
      { p: "(c)", q: "The collision lasts 0.15 s. Calculate the average force on the van.", marks: 2, points: ["Van's change in momentum = 1500 × 4.8 = 7200 kg m/s", "F = 7200 ÷ 0.15 = 48 000 N"], model: "7200 ÷ 0.15 = 48 000 N" }
    ] },
  ["Explain why momentum is a vector quantity.", 1, ["It depends on velocity, which has direction"], "It has a direction, because velocity does."],
  ["A book rests on a table. Identify the Newton's third law pair to the book's weight.", 2, ["The gravitational pull of the book on the Earth", "Equal and upwards"], "The book pulls the Earth upwards with an equal gravitational force."],
  ["Explain why landing on soft sand hurts less than landing on concrete.", 2, ["Sand gives way, increasing stopping time", "Smaller force for the same change in momentum"], "Sand increases the stopping time, so the force on you is smaller."],
  ["Two ice skaters push apart from rest. The 50 kg skater moves at 3 m/s. The other has a mass of 75 kg. Calculate her velocity.", 3, ["Momentum of first = 150 kg m/s", "Second has 150 kg m/s in opposite direction", "v = 150 ÷ 75 = 2 m/s"], "150 ÷ 75 = 2 m/s in the opposite direction"],
  ["Explain why goalkeepers pull their hands back when catching a ball.", 2, ["Increases the time to stop the ball", "Reduces the force on the hands"], "It makes the catch take longer, reducing the force on their hands."]
]);

/* ---------------------------------------------------------------- 1(d) Moments and centre of gravity */
Q("ig-moments", [
  ["Define the moment of a force.", 2, ["The turning effect of a force", "Force × perpendicular distance from the pivot"], "The turning effect, equal to force × perpendicular distance from the pivot."],
  ["Define centre of gravity.", 1, ["The point where the weight of an object appears to act"], "The point at which all the weight seems to act."],
  ["State the two conditions for an object to be in equilibrium.", 2, ["No resultant force (forces balanced)", "No resultant moment (clockwise = anticlockwise)"], "There must be no resultant force and no resultant moment."],
  ["A 40 N force acts at 0.25 m from a pivot. Calculate the moment.", 2, ["40 × 0.25", "= 10 N m"], "40 × 0.25 = 10 N m"],
  ["Explain why a bus with passengers on its top deck is more likely to tip over.", 2, ["Centre of gravity is higher", "Weight acts outside the base at a smaller angle of tilt"], "The centre of gravity rises, so the line of the weight falls outside the base more easily."],
  ["Explain why racing cars are low and wide.", 2, ["Low centre of gravity", "Wide base, so harder to topple"], "A low centre of gravity and wide base make them stable."],
  ["Explain when an object will topple over.", 2, ["When the line of action of its weight", "Falls outside its base"], "When its weight acts outside the edge of its base, causing a turning moment."],
  ["A metre rule is pivoted at its centre. A 6 N weight hangs at 20 cm from the pivot on the left. Calculate where a 4 N weight must hang on the right to balance.", 3, ["Anticlockwise moment = 6 × 20 = 120 N cm", "4 × d = 120", "d = 30 cm"], "6 × 20 = 4 × d, so d = 30 cm"],
  ["Explain why it is easier to carry a load close to your body.", 2, ["Smaller distance from your pivot (back / spine)", "Smaller moment, so less muscle force needed"], "Holding it close reduces the moment, so your back muscles need less force."],
  { stem: "A uniform plank 4.0 m long and weighing 200 N rests on two supports, A and B, at its ends. A 600 N man stands 1.0 m from A.",
    parts: [
      { p: "(a)", q: "Where does the weight of the plank act?", marks: 1, points: ["At its centre, 2.0 m from A"], model: "At the middle, 2.0 m from each end." },
      { p: "(b)", q: "Taking moments about A, calculate the upward force at B.", marks: 3, points: ["Clockwise moments: 600 × 1.0 + 200 × 2.0 = 1000 N m", "force at B × 4.0 = 1000", "force at B = 250 N"], model: "600 + 400 = 1000 N m = force at B × 4, so force at B = 250 N" },
      { p: "(c)", q: "Calculate the force at A.", marks: 2, points: ["Total upward force = 800 N", "force at A = 800 − 250 = 550 N"], model: "800 − 250 = 550 N" },
      { p: "(d)", q: "Explain how the force at B changes as the man walks towards B.", marks: 2, points: ["Force at B increases", "His moment about A increases as his distance increases"], model: "It increases, because his distance from A, and so his moment, increases." }
    ] },
  ["Explain why a door handle is placed far from the hinges.", 2, ["Larger distance from pivot", "Larger moment for the same force / less force needed"], "Far from the hinge, a smaller force gives the same turning effect."],
  ["Describe how to show that the centre of gravity of a ruler is at its middle.", 2, ["Balance the ruler on a pivot / finger", "It balances at the middle mark"], "Balance it on a pencil; it balances at its midpoint."],
  ["Explain why a wheelbarrow makes it easier to lift a heavy load.", 2, ["Load is close to the pivot (wheel), handles far away", "Small effort gives the same moment as the large load"], "The load is near the wheel and you lift far away, so a small force balances a big load."],
  ["Explain why a tall vase with a narrow base topples easily.", 2, ["High centre of gravity", "Narrow base, so only a small tilt is needed for the weight to act outside the base"], "Its high centre of gravity and narrow base mean a small tilt makes it fall."],
  ["Explain why a crane's counterweight can be moved along its arm.", 2, ["To balance different loads at different distances", "Keeps clockwise and anticlockwise moments equal, preventing toppling"], "Moving it adjusts its moment to match the load's, keeping the crane balanced."],
  ["A see-saw has a 300 N child 2 m from the pivot. Calculate the force needed 1.5 m on the other side to balance.", 2, ["300 × 2 = 600 N m", "F = 600 ÷ 1.5 = 400 N"], "600 ÷ 1.5 = 400 N"],
  ["Explain why the forces on a balanced beam must add to zero as well as the moments.", 1, ["Otherwise there would be a resultant force and the beam would accelerate up or down"], "Any resultant force would make it move up or down."],
  ["Explain why a lamp has a heavy base.", 1, ["Lowers the centre of gravity, making it more stable"], "It lowers the centre of gravity so it doesn't tip over."]
]);

/* ---------------------------------------------------------------- 2(b) Mains electricity */
Q("ig-mains", [
  ["Name the three wires in a UK plug and give the colour of each.", 3, ["Live – brown", "Neutral – blue", "Earth – green and yellow"], "Live is brown, neutral is blue and earth is green and yellow."],
  ["Explain the purpose of the live wire.", 1, ["Carries the alternating voltage / current to the appliance"], "It carries the high voltage to the appliance."],
  ["Explain why the fuse is connected in the live wire.", 2, ["If the fuse melts the appliance is disconnected from the high voltage", "So the appliance is safe to touch"], "With the fuse in the live wire, a blown fuse cuts the high voltage from the appliance."],
  ["Explain how a circuit breaker works and give one advantage over a fuse.", 3, ["Detects a large current and switches off (trips)", "Using an electromagnet / it is a switch", "Can be reset / acts faster"], "It switches off automatically when the current is too large and can simply be reset."],
  ["Explain why appliances with plastic cases do not need an earth wire.", 2, ["They are double insulated", "Plastic is an insulator so the case cannot become live"], "The case is an insulator so it cannot become live."],
  ["Explain the difference between a.c. and d.c.", 2, ["a.c. keeps changing direction", "d.c. flows in one direction only"], "Alternating current keeps reversing; direct current flows one way."],
  ["Give the voltage and frequency of UK mains electricity.", 2, ["230 V", "50 Hz"], "230 V at 50 Hz."],
  ["A hair dryer is rated 1.2 kW, 230 V. Calculate the current.", 2, ["I = P ÷ V = 1200 ÷ 230", "= 5.2 A"], "1200 ÷ 230 = 5.2 A"],
  ["Choose a suitable fuse for the hair dryer from 3 A, 5 A and 13 A. Explain.", 2, ["13 A", "Just above the normal current (5.2 A); 5 A would blow"], "13 A, because it must be bigger than the normal 5.2 A."],
  ["Explain why a current in a wire causes heating.", 2, ["Electrons collide with ions in the metal", "Energy transferred to thermal store"], "Electrons collide with the metal ions and give them energy."],
  ["Give two uses of the heating effect of current.", 2, ["Kettle / electric heater / toaster / hair dryer", "Fuse / filament bulb"], "Kettles and toasters."],
  { stem: "A kettle is rated at 2.3 kW and runs on 230 V mains.",
    parts: [
      { p: "(a)", q: "Calculate the current.", marks: 2, points: ["2300 ÷ 230", "= 10 A"], model: "2300 ÷ 230 = 10 A" },
      { p: "(b)", q: "Calculate the energy transferred in 3 minutes.", marks: 2, points: ["E = P × t = 2300 × 180", "= 414 000 J"], model: "2300 × 180 = 414 000 J" },
      { p: "(c)", q: "Explain why the kettle's cable is thicker than a lamp's cable.", marks: 2, points: ["Larger current", "Thicker wire has lower resistance, so less heating / won't overheat"], model: "It carries a much larger current, so a thick wire with low resistance stops it overheating." }
    ] },
  ["Explain why touching a live wire is dangerous even though the neutral wire is at 0 V.", 2, ["Large voltage between the live wire and you (at earth potential)", "Current flows through your body to earth"], "There is a large voltage between the live wire and earth, so current flows through you."],
  ["Explain why switches are put in the live wire.", 1, ["When off, the appliance is disconnected from the high voltage"], "So the appliance has no high voltage when switched off."],
  ["What is an RCD (residual current device) and why is it useful?", 2, ["Compares currents in live and neutral", "Switches off very quickly if they differ (current leaking, e.g. through a person)"], "It cuts the power fast if current in the live and neutral wires differ, protecting people."],
  ["Explain why an electric shower needs a separate high-current circuit.", 2, ["Very high power, so large current", "Would overload a normal circuit / need thick cables"], "Its high power needs a large current, which ordinary circuits can't carry safely."],
  ["Calculate the energy used by a 60 W lamp in 2 hours, in joules.", 2, ["2 hours = 7200 s", "60 × 7200 = 432 000 J"], "60 × 7200 = 432 000 J"],
  ["Explain why an earthed metal case is safe even if the live wire touches it.", 3, ["Current flows to earth through the earth wire (low resistance)", "Large current blows the fuse", "Live wire is disconnected"], "A large current flows through the earth wire, which blows the fuse and disconnects the live wire."]
]);

/* ---------------------------------------------------------------- 2(c) Energy and voltage in circuits */
Q("ig-circuits", [
  ["Define electric current.", 1, ["The rate of flow of charge"], "The rate of flow of charge."],
  ["Define voltage.", 1, ["Energy transferred per unit charge (J/C)"], "The energy transferred per coulomb of charge."],
  ["How does the resistance of an LDR change as light intensity increases?", 1, ["Decreases"], "It decreases."],
  ["How does the resistance of a thermistor change as temperature increases?", 1, ["Decreases"], "It decreases."],
  ["Describe the current-voltage graph for a diode.", 2, ["Current flows in one direction only (forward)", "Very high resistance in reverse – no current"], "Current flows only one way; in reverse the resistance is very high."],
  ["Describe the current-voltage graph for a fixed resistor at constant temperature.", 2, ["Straight line through the origin", "Current proportional to voltage (constant resistance)"], "A straight line through the origin, showing constant resistance."],
  ["Calculate the total resistance of 4 Ω, 6 Ω and 10 Ω resistors in series.", 1, ["20 Ω"], "4 + 6 + 10 = 20 Ω"],
  ["Explain why adding a resistor in parallel decreases the total resistance.", 2, ["Provides another path for the current", "So more total current flows for the same voltage"], "There is an extra path for current, so more current flows and the total resistance is lower."],
  ["A charge of 30 C flows through a lamp in 1 minute. Calculate the current.", 2, ["I = Q ÷ t = 30 ÷ 60", "= 0.5 A"], "30 ÷ 60 = 0.5 A"],
  ["Explain how current behaves at a junction in a parallel circuit.", 2, ["Current splits between branches", "Total current in = total current out (charge is conserved)"], "The current divides between the branches, but the total going in equals the total coming out."],
  ["Explain why the voltages across components in series add up to the supply voltage.", 1, ["The energy supplied to each coulomb is shared between components"], "Each coulomb's energy is shared between the components."],
  { stem: "A 6 V battery is connected to a 4 Ω resistor and an 8 Ω resistor in parallel.",
    parts: [
      { p: "(a)", q: "What is the voltage across each resistor?", marks: 1, points: ["6 V"], model: "6 V each (parallel branches have the same voltage)." },
      { p: "(b)", q: "Calculate the current in each resistor.", marks: 2, points: ["4 Ω: 6 ÷ 4 = 1.5 A", "8 Ω: 6 ÷ 8 = 0.75 A"], model: "1.5 A and 0.75 A" },
      { p: "(c)", q: "Calculate the total current from the battery.", marks: 1, points: ["2.25 A"], model: "1.5 + 0.75 = 2.25 A" },
      { p: "(d)", q: "Calculate the power of the 4 Ω resistor.", marks: 2, points: ["P = I × V = 1.5 × 6", "= 9 W"], model: "1.5 × 6 = 9 W" }
    ] },
  ["Describe how an LDR could be used to switch on a street light automatically.", 2, ["At night, light intensity falls so the LDR's resistance rises", "Voltage across it rises, switching on the lamp (via a circuit / relay)"], "When it gets dark the LDR's resistance rises, which triggers the circuit to switch the light on."],
  ["Give one use of a thermistor.", 1, ["Thermostat / fire alarm / temperature sensor"], "In a thermostat to sense temperature."],
  ["Explain why a diode is used in some circuits.", 1, ["To make sure current flows only one way (protect components / rectify a.c.)"], "So current can only flow in one direction."],
  ["A 12 V battery transfers 720 J of energy. How much charge flowed?", 2, ["Q = E ÷ V = 720 ÷ 12", "= 60 C"], "720 ÷ 12 = 60 C"],
  ["Explain why current is the same everywhere in a series circuit.", 1, ["There is only one path, so charge cannot build up anywhere"], "There is only one path, so the same charge flows through every part."]
]);

/* ---------------------------------------------------------------- 2(d) Electric charge */
Q("ig-static", [
  ["Name the particles that move when an insulator is charged by friction.", 1, ["Electrons"], "Electrons."],
  ["Explain why a rubbed acetate rod becomes positively charged.", 2, ["Electrons are rubbed off the rod onto the cloth", "The rod has fewer electrons than protons"], "Electrons move from the rod to the cloth, leaving it positive."],
  ["What happens when two objects with opposite charges are brought close?", 1, ["They attract"], "They attract."],
  ["Explain why a charged balloon sticks to a wall.", 3, ["The balloon's charge repels electrons in the wall's surface", "Wall surface gains an opposite charge (induced charge)", "Opposite charges attract"], "The negative balloon pushes electrons away from the wall's surface, leaving it positive, so they attract."],
  ["Explain why metals cannot be charged by rubbing unless they are insulated.", 2, ["Metals are conductors", "Charge flows away through them (to earth / your hand)"], "Metals conduct, so any charge flows away straight away."],
  ["Explain how a lightning strike happens.", 2, ["Charge builds up in clouds", "When the voltage is large enough, charge flows to earth as a spark"], "Charge builds up in clouds until the voltage is so high that a huge spark jumps to the ground."],
  ["Explain the dangers of static electricity when refuelling aircraft.", 3, ["Fuel flowing through the pipe causes charge to build up by friction", "A spark could ignite the fuel vapour", "So the aircraft and tanker are earthed / bonded"], "Friction from flowing fuel builds up charge; a spark could ignite the fuel, so the plane and tanker are connected to earth."],
  ["Describe how electrostatic charges are used in inkjet printers.", 2, ["Ink droplets are given a charge", "Deflected by charged plates to the right place on the paper"], "Ink drops are charged and steered by charged plates onto the paper."],
  ["Describe how electrostatic paint spraying works.", 3, ["Paint droplets are charged the same, so they repel and spread out", "The object is given the opposite charge", "Paint is attracted to it, giving an even coat with less waste (reaches the back)"], "Paint drops are charged so they spread out, and the object is oppositely charged so the paint is attracted evenly all over it."],
  ["Explain why you can get a shock touching a car door after a journey.", 2, ["Friction between you and the seat / car and air builds up charge", "Charge flows through you to earth when you touch the metal"], "Charge builds up through friction, and discharges through you when you touch the metal."],
  ["Explain how earthing prevents a build-up of static charge.", 1, ["Provides a path for charge to flow safely to the ground"], "It lets charge flow safely to the ground."],
  { stem: "A student holds a negatively charged polythene rod near a small piece of aluminium foil hanging on a nylon thread.",
    parts: [
      { p: "(a)", q: "Explain why the foil is attracted to the rod.", marks: 3, points: ["Electrons in the foil are repelled to the far side", "Near side becomes positive", "Opposite charges attract (force on near side bigger)"], model: "The rod repels electrons to the far side of the foil, so the near side is positive and is attracted." },
      { p: "(b)", q: "The foil touches the rod and then jumps away. Explain why.", marks: 2, points: ["Electrons transfer to the foil, so it becomes negative", "Like charges repel"], model: "Electrons move onto the foil, making it negative like the rod, so they repel." }
    ] },
  ["Why is a nylon thread used, rather than a copper wire?", 1, ["Nylon is an insulator, so the charge doesn't flow away"], "Nylon insulates, so charge can't leak away."],
  ["Explain why a computer technician wears an earthed wrist strap.", 1, ["Prevents static discharge damaging components"], "So static charge on them doesn't damage the computer's chips."],
  ["Explain why dust collects on a TV screen.", 2, ["The screen becomes charged", "It attracts dust particles (induced charge)"], "The screen becomes charged and attracts dust."],
  ["What is the unit of charge?", 1, ["Coulomb (C)"], "The coulomb."],
  ["Explain how a gold leaf electroscope shows that an object is charged.", 2, ["Charge spreads to both the leaf and the stem", "Like charges repel, so the leaf rises"], "The charge spreads over the leaf and stem, which repel, so the leaf lifts."],
  ["Describe a simple test to find whether a rod is positively or negatively charged.", 2, ["Bring it near a rod of known charge (e.g. charged polythene, negative)", "Repulsion means the same (negative) charge – attraction alone is not proof, as uncharged objects are attracted too"], "Bring it near a known negative rod: if they repel, it is negative. Only repulsion is a sure test, because a charged rod attracts uncharged objects too."]
]);

})(window.SUBJECT.parts[1].sections);
