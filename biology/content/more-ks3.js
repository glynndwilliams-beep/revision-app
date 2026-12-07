/* More exam questions for the Year 9 (KS3) biology topics, so each topic has a bank of 20.
   The Exam Qs tab shows 3 at a time, picked at random (SUBJECT.examPick in subject.js).
   A question is either [question, marks, [mark scheme points], model answer], or a multi-part question
   { stem, table?, parts: [{ p: "(a)", q, marks, points, model }] }. Written for this app. */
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

/* ---------------------------------------------------------------- 1 Cells and microscopes */
Q("cells", [
  ["Name three parts found in both plant and animal cells, and give the job of each.", 3, ["Nucleus – contains genetic material / controls the cell", "Cell membrane – controls what enters and leaves", "Cytoplasm – where chemical reactions happen (allow mitochondria – respiration)"], "The nucleus controls the cell, the cell membrane controls what goes in and out, and the cytoplasm is where most reactions happen."],
  ["Give the function of the cell wall and of the chloroplasts.", 2, ["Cell wall: strengthens / supports the cell", "Chloroplasts: photosynthesis (absorb light)"], "The cell wall supports the cell; chloroplasts carry out photosynthesis."],
  ["What is the function of mitochondria?", 1, ["Where (aerobic) respiration happens / release energy"], "Mitochondria are where aerobic respiration releases energy."],
  ["Explain why root cells do not have chloroplasts.", 1, ["They are underground and get no light, so cannot photosynthesise"], "Roots are in the dark, so chloroplasts would be no use."],
  ["Explain how a red blood cell is adapted to carry oxygen.", 2, ["No nucleus, so more room for haemoglobin", "Biconcave (dimpled) shape gives a large surface area"], "It has no nucleus, so it can hold more haemoglobin, and its biconcave shape gives a large surface area for oxygen to diffuse in."],
  ["Explain how a sperm cell is adapted to its function.", 2, ["Tail to swim", "Many mitochondria for energy / head contains enzymes to get into the egg"], "It has a tail to swim, lots of mitochondria to release energy, and enzymes in its head to break into the egg."],
  ["Put these in order of size, smallest first: organ, cell, organism, tissue, organ system.", 2, ["Cell, tissue, organ", "Organ system, organism"], "Cell → tissue → organ → organ system → organism."],
  ["What is a tissue? Give an example.", 2, ["A group of similar cells working together (to do a job)", "Muscle / nervous / xylem tissue etc."], "A group of similar cells working together, such as muscle tissue."],
  ["What is meant by a unicellular organism? Give one example.", 2, ["An organism made of one cell", "Amoeba / euglena / bacterium / yeast"], "An organism with only one cell, such as an amoeba."],
  ["Explain how a euglena can both make its own food and move towards light.", 2, ["It has chloroplasts for photosynthesis", "A flagellum to swim and an eyespot to detect light"], "Euglena has chloroplasts to photosynthesise, an eyespot to sense light and a flagellum to swim towards it."],
  ["What is diffusion?", 2, ["Movement of particles from a high concentration to a low concentration", "Until evenly spread"], "The spreading of particles from where they are concentrated to where they are less concentrated."],
  ["Name two substances that diffuse into a cell and one that diffuses out.", 3, ["In: oxygen", "In: glucose (allow water / food molecules)", "Out: carbon dioxide (allow waste e.g. urea)"], "Oxygen and glucose diffuse in; carbon dioxide diffuses out."],
  { stem: "A student looks at a cell using a microscope. The eyepiece lens is ×10 and the objective lens is ×40.",
    parts: [
      { p: "(a)", q: "Calculate the total magnification.", marks: 1, points: ["×400"], model: "10 × 40 = ×400" },
      { p: "(b)", q: "The image of the cell is 20 mm wide. Calculate the real width of the cell in mm.", marks: 2, points: ["20 ÷ 400", "= 0.05 mm"], model: "Real size = image size ÷ magnification = 20 ÷ 400 = 0.05 mm" },
      { p: "(c)", q: "Give the job of the coarse and fine focusing knobs.", marks: 2, points: ["Coarse: brings the image roughly into focus (big movements)", "Fine: sharpens the focus (small movements)"], model: "The coarse knob gets the image roughly in focus; the fine knob makes it sharp." }
    ] },
  ["Explain why a stain such as iodine is added when looking at onion cells.", 1, ["To make the cells / parts (e.g. nucleus) easier to see"], "The stain colours parts of the cell, such as the nucleus, so they show up."],
  ["Give two safety or care rules when using a microscope.", 2, ["Carry with two hands (one under the base)", "Never point the mirror at the Sun / start with the lowest power / don't crash the lens into the slide"], "Carry it with two hands and never point the mirror at the Sun."],
  ["Explain why a nerve cell is long with many branches.", 2, ["Long to carry impulses over long distances", "Branches connect to many other cells"], "It is long so it can carry messages a long way, and its branches connect with many other cells."],
  ["Explain why leaf cells have many chloroplasts but cells inside a potato do not.", 2, ["Leaf cells receive light so carry out lots of photosynthesis", "Potato cells are underground / store starch rather than photosynthesise"], "Leaf cells get plenty of light for photosynthesis; potato cells are underground and store starch instead."]
]);

/* ---------------------------------------------------------------- 2 Skeleton, joints and muscles */
Q("skeleton", [
  ["Name the bones that protect the brain, the heart and lungs, and the spinal cord.", 3, ["Skull (cranium)", "Ribs (ribcage)", "Vertebrae (backbone)"], "The skull protects the brain, the ribs protect the heart and lungs, and the vertebrae protect the spinal cord."],
  ["Explain why the skeleton is needed for movement.", 2, ["Muscles are attached to bones (by tendons)", "Muscles pull on the bones, which act as levers, at joints"], "Muscles are attached to bones; when they contract they pull the bones, which move at joints."],
  ["Name the part of some bones that makes blood cells.", 1, ["Bone marrow"], "Bone marrow."],
  ["What joins a muscle to a bone, and what joins a bone to a bone?", 2, ["Tendon (muscle to bone)", "Ligament (bone to bone)"], "Tendons join muscle to bone; ligaments join bone to bone."],
  ["Explain why muscles work in antagonistic pairs.", 2, ["Muscles can only pull (contract), not push", "So a second muscle is needed to pull the bone back the other way"], "Muscles can only pull, so one muscle moves the bone one way and its partner pulls it back."],
  ["Explain the role of cartilage in a joint.", 2, ["Covers the ends of bones", "Reduces friction / absorbs shock so bones don't rub"], "Cartilage covers the ends of the bones, reducing friction and cushioning them."],
  ["Give an example of a hinge joint and a ball-and-socket joint.", 2, ["Hinge: knee / elbow / fingers", "Ball and socket: hip / shoulder"], "The elbow is a hinge joint; the hip is a ball-and-socket joint."],
  ["Explain why bones contain calcium and why we need it in our diet.", 2, ["Calcium makes bones hard / strong", "Without enough, bones become weak / brittle"], "Calcium makes bones strong and hard; without it they become weak and break easily."],
  ["What is osteoporosis?", 1, ["A condition where bones become weak / brittle (lose density) and break easily"], "A disease where bones lose density and break easily, common in older people."],
  ["Calculate the moment when a force of 20 N acts 0.3 m from a joint.", 2, ["20 × 0.3", "= 6 Nm"], "Moment = force × distance = 20 × 0.3 = 6 Nm"],
  ["Explain how the forearm works as a lever.", 2, ["The elbow is the pivot", "The biceps provides the force (effort) to lift the load in the hand"], "The elbow is the pivot, the biceps pulls to provide the effort, and the hand holds the load."],
  { stem: "A student tests grip strength using a force meter. Results: right hand 320 N, 315 N, 325 N; left hand 280 N, 290 N, 285 N.",
    parts: [
      { p: "(a)", q: "Calculate the mean grip strength of the right hand.", marks: 2, points: ["(320 + 315 + 325) ÷ 3", "= 320 N"], model: "(320 + 315 + 325) ÷ 3 = 960 ÷ 3 = 320 N" },
      { p: "(b)", q: "Suggest why the right hand is stronger.", marks: 1, points: ["The student is right-handed / uses it more, so the muscles are stronger"], model: "The student probably uses their right hand more, so those muscles are stronger." },
      { p: "(c)", q: "Explain why the student repeated each measurement.", marks: 1, points: ["To calculate a mean / spot anomalies / make the result more reliable (repeatable)"], model: "To get a mean and spot any odd results, making the result more reliable." }
    ] },
  ["Explain what happens to the biceps and triceps when you straighten your arm.", 2, ["Triceps contracts", "Biceps relaxes"], "The triceps contracts and the biceps relaxes, pulling the forearm straight."],
  ["Give two ways exercise is good for muscles and bones.", 2, ["Muscles get stronger / bigger", "Bones become denser / stronger"], "Exercise makes muscles stronger and bones denser."],
  ["Explain why the vertebral column is made of many small bones rather than one long bone.", 2, ["Allows the back to bend / move flexibly", "While still protecting the spinal cord"], "Many small bones let the spine bend and twist while still protecting the spinal cord."],
  ["Name the fluid in a joint and give its function.", 2, ["Synovial fluid", "Lubricates the joint / reduces friction"], "Synovial fluid, which lubricates the joint."],
  ["Explain why a broken bone can repair itself but a broken plastic ruler cannot.", 1, ["Bone is living tissue with cells that can divide / grow to repair it"], "Bone is living tissue; its cells divide and lay down new bone."]
]);

/* ---------------------------------------------------------------- 3 Nutrition and digestion */
Q("digestion", [
  ["Name the seven parts of a balanced diet.", 3, ["Carbohydrates, proteins, fats (lipids)", "Vitamins, minerals", "Fibre, water (all seven for 3; 5–6 for 2; 3–4 for 1)"], "Carbohydrates, proteins, fats, vitamins, minerals, fibre and water."],
  ["Give the function of carbohydrates, proteins and fats in the diet.", 3, ["Carbohydrates: energy", "Proteins: growth and repair", "Fats: store of energy / insulation"], "Carbohydrates give energy, proteins are for growth and repair, and fats store energy and insulate."],
  ["Name the deficiency disease caused by a lack of vitamin C and by a lack of iron.", 2, ["Vitamin C: scurvy", "Iron: anaemia"], "Lack of vitamin C causes scurvy; lack of iron causes anaemia."],
  ["Explain why fibre is important in the diet.", 1, ["Helps food move through the gut / prevents constipation"], "Fibre keeps food moving through the intestines and prevents constipation."],
  ["Describe the test for glucose (a simple sugar).", 3, ["Add Benedict's solution", "Heat in a water bath", "Turns from blue to orange / brick-red (green / yellow for less)"], "Add Benedict's solution and heat in a water bath. It turns from blue to orange-red if sugar is present."],
  ["Describe the test for fat.", 2, ["Add ethanol and shake, then add water (or rub on paper)", "White cloudy emulsion (or translucent spot on paper)"], "Shake with ethanol and add to water: a cloudy white emulsion shows fat."],
  ["Name the organs that food passes through, in order, from the mouth.", 3, ["Mouth, oesophagus, stomach", "Small intestine, large intestine", "Rectum, anus (correct order)"], "Mouth, oesophagus, stomach, small intestine, large intestine, rectum, anus."],
  ["What are enzymes?", 2, ["Biological catalysts / proteins", "That speed up reactions (e.g. break large molecules into small ones)"], "Enzymes are biological catalysts that speed up reactions such as breaking down food."],
  ["Name the enzymes that digest starch, protein and fat, and their products.", 3, ["Amylase: starch → sugars (glucose / maltose)", "Protease: protein → amino acids", "Lipase: fat → fatty acids and glycerol"], "Amylase turns starch into sugars, protease turns protein into amino acids, and lipase turns fat into fatty acids and glycerol."],
  ["Explain why the stomach contains hydrochloric acid.", 2, ["Kills bacteria (microbes) in food", "Gives the right pH for stomach enzymes (protease)"], "The acid kills microbes and gives the low pH the stomach protease needs."],
  ["Explain how villi help absorption in the small intestine.", 2, ["Large surface area", "Thin walls / good blood supply, so food diffuses into the blood quickly"], "Villi give a huge surface area with thin walls and a rich blood supply, so digested food is absorbed quickly."],
  ["What is the main job of the large intestine?", 1, ["Absorbs water"], "It absorbs water from the remaining material."],
  ["Explain how bacteria in the gut can be helpful.", 1, ["They help digest food / make vitamins (e.g. vitamin K) / stop harmful bacteria growing"], "Gut bacteria help break down food and make some vitamins."],
  { stem: "A student's daily energy needs are 10 000 kJ. One day they eat food containing 12 500 kJ.",
    parts: [
      { p: "(a)", q: "Calculate the extra energy eaten.", marks: 1, points: ["2500 kJ"], model: "12 500 − 10 000 = 2500 kJ" },
      { p: "(b)", q: "Explain what may happen if they eat this much every day.", marks: 2, points: ["Extra energy is stored as fat", "Leading to weight gain / obesity"], model: "The extra energy is stored as fat, so they would gain weight and could become obese." },
      { p: "(c)", q: "Give two health problems linked to obesity.", marks: 2, points: ["Type 2 diabetes", "Heart disease / high blood pressure / joint problems / some cancers"], model: "Type 2 diabetes and heart disease." }
    ] },
  ["Explain why an athlete needs more energy in their diet than an office worker.", 1, ["They are more active, so their muscles respire more / use more energy"], "Athletes use more energy for movement, so they need more food energy."],
  ["Explain why bile is important even though it is not an enzyme.", 2, ["Emulsifies fats into small droplets", "Giving a larger surface area for lipase to work"], "Bile breaks fat into tiny droplets, giving lipase more surface area to work on."],
  ["Give two ways the teeth help digestion.", 2, ["Break food into smaller pieces", "Increase surface area for enzymes / make it easier to swallow"], "Teeth break food into small pieces, increasing the surface area for enzymes and making it easy to swallow."]
]);

/* ---------------------------------------------------------------- 4 Breathing and gas exchange */
Q("breathing", [
  ["Name the parts air passes through from the nose to the alveoli.", 3, ["Nose / mouth, trachea", "Bronchus (bronchi)", "Bronchioles, alveoli"], "Nose, trachea, bronchi, bronchioles, alveoli."],
  ["Describe what happens to the ribs and diaphragm when breathing out.", 3, ["Intercostal muscles relax; ribs move down and in", "Diaphragm relaxes and moves up (domes)", "Volume of chest decreases, pressure increases, air is pushed out"], "The intercostal muscles relax so the ribs move down and in; the diaphragm relaxes and domes up. The chest volume falls, pressure rises, and air is pushed out."],
  ["Explain why air moves into the lungs when the chest volume increases.", 2, ["Pressure inside the lungs falls", "Air moves from higher pressure outside to lower pressure inside"], "Increasing the volume lowers the pressure inside, so air rushes in from outside, where pressure is higher."],
  ["Compare the amounts of oxygen and carbon dioxide in inhaled and exhaled air.", 2, ["Exhaled air has less oxygen (about 16% vs 21%)", "Exhaled air has more carbon dioxide (about 4% vs 0.04%)"], "Exhaled air contains less oxygen and much more carbon dioxide than inhaled air."],
  ["Explain the role of the cilia and mucus in the airways.", 2, ["Mucus traps dust and microbes", "Cilia sweep the mucus up and out of the lungs"], "Mucus traps dirt and bacteria and the cilia beat to move it up to the throat."],
  ["Explain why the trachea has rings of cartilage.", 1, ["To keep it open (stop it collapsing) when air pressure falls"], "The rings keep the trachea open."],
  ["Explain how the bell jar model shows breathing, and give one way it is not like the real lungs.", 3, ["Pulling the rubber sheet down (diaphragm) increases volume so the balloons inflate", "Pushing up decreases volume so they deflate", "Limitation: the ribs / bell jar don't move / no intercostal muscles / balloons are not like lungs"], "Pulling the sheet down increases the volume, lowering pressure so the balloons fill. But the jar cannot move like the ribcage."],
  ["Name two harmful substances in tobacco smoke and their effects.", 4, ["Tar – causes cancer / coats the lungs", "Nicotine – addictive / raises heart rate", "Carbon monoxide – reduces oxygen carried by red blood cells", "(any two substances with effects)"], "Tar causes cancer; carbon monoxide reduces the oxygen the blood can carry (nicotine is addictive)."],
  ["Explain why smokers often have a 'smoker's cough'.", 2, ["Smoke damages / paralyses the cilia", "So mucus builds up and has to be coughed up"], "Smoke damages the cilia so mucus collects in the airways and has to be coughed up."],
  ["Explain how asthma affects breathing.", 2, ["Bronchioles become narrower (muscles contract, lining swells, more mucus)", "Less air can reach the alveoli"], "In an asthma attack the bronchioles narrow, so less air gets to the alveoli, making breathing difficult."],
  ["Explain how an inhaler helps someone with asthma.", 1, ["Drug relaxes the muscles in the bronchioles so they widen"], "The drug relaxes the bronchiole muscles, widening the airways."],
  { stem: "A student measures her breathing rate before and after exercise.", table: { head: ["Time", "Breaths per minute"], rows: [["At rest", "14"], ["Straight after running", "32"], ["5 minutes after", "18"]] },
    parts: [
      { p: "(a)", q: "Calculate the increase in breathing rate.", marks: 1, points: ["18 breaths per minute"], model: "32 − 14 = 18 breaths per minute" },
      { p: "(b)", q: "Explain why the breathing rate increases during exercise.", marks: 3, points: ["Muscles respire faster", "Need more oxygen", "And need to remove more carbon dioxide"], model: "Muscles respire faster during exercise, so they need more oxygen and produce more carbon dioxide, which must be removed." },
      { p: "(c)", q: "Suggest why her breathing rate does not return to normal straight away.", marks: 1, points: ["To repay an oxygen debt / break down lactic acid"], model: "She needs extra oxygen to break down the lactic acid made during anaerobic respiration." }
    ] },
  ["What is lung capacity, and how could it be measured?", 2, ["The volume of air the lungs can hold", "Breathe out fully into a spirometer / bottle of water upside down (measure volume displaced)"], "The volume of air the lungs hold. Breathe out as much as possible into an upturned bottle of water and measure how much water is pushed out."],
  ["Explain why the alveoli are surrounded by many capillaries.", 2, ["Good blood supply", "Keeps a steep concentration gradient for fast diffusion"], "Lots of capillaries carry blood away quickly, keeping the concentration gradient steep so diffusion is fast."],
  ["Give two ways a fish's gills are similar to human lungs.", 2, ["Large surface area", "Thin surfaces / good blood supply"], "Both have a large surface area and thin walls with a good blood supply."],
  ["Explain why regular exercise can increase lung capacity.", 1, ["Breathing muscles (diaphragm / intercostals) get stronger"], "The muscles used for breathing get stronger, so the chest can expand more."],
  ["Explain why emphysema makes people breathless.", 2, ["Walls of the alveoli break down, so the surface area decreases", "Less oxygen diffuses into the blood"], "The alveoli walls break down, reducing the surface area, so less oxygen gets into the blood."]
]);

/* ---------------------------------------------------------------- 5 Respiration */
Q("respiration", [
  ["Write the word equation for aerobic respiration.", 2, ["glucose + oxygen →", "carbon dioxide + water (+ energy)"], "glucose + oxygen → carbon dioxide + water (energy released)"],
  ["Write the word equation for anaerobic respiration in muscles.", 1, ["glucose → lactic acid (+ energy)"], "glucose → lactic acid"],
  ["Write the word equation for anaerobic respiration in yeast (fermentation).", 2, ["glucose →", "ethanol + carbon dioxide"], "glucose → ethanol + carbon dioxide"],
  ["Where in the cell does aerobic respiration happen?", 1, ["Mitochondria"], "In the mitochondria."],
  ["Respiration is not the same as breathing. Explain the difference.", 2, ["Respiration is a chemical reaction in cells that releases energy from glucose", "Breathing is the movement of air in and out of the lungs"], "Respiration is a chemical reaction in every cell that releases energy; breathing is moving air in and out of the lungs."],
  ["Give three uses of the energy released by respiration.", 3, ["Muscle contraction / movement", "Keeping warm / body temperature", "Growth / building molecules / active transport / nerve impulses"], "Moving muscles, keeping warm and building new molecules for growth."],
  ["Explain why aerobic respiration releases more energy than anaerobic respiration.", 1, ["Glucose is completely broken down (anaerobic breaks it down only partly)"], "In aerobic respiration glucose is fully broken down, so more energy is released."],
  ["Explain why anaerobic respiration happens during hard exercise.", 2, ["Muscles need energy faster than oxygen can be supplied", "So they respire without oxygen"], "During hard exercise not enough oxygen reaches the muscles, so they respire anaerobically to get some extra energy."],
  ["What is an oxygen debt?", 2, ["The extra oxygen needed after exercise", "To break down lactic acid"], "The extra oxygen needed after exercise to break down the lactic acid that built up."],
  ["Give two uses of fermentation by yeast.", 2, ["Making bread (carbon dioxide makes it rise)", "Making alcoholic drinks (beer / wine)"], "Bread making and brewing beer or wine."],
  ["Plants respire as well as photosynthesise. When do plants respire?", 1, ["All the time (day and night)"], "All the time, day and night."],
  { stem: "A student puts some germinating peas in a flask and some boiled (dead) peas in another flask. Both flasks are sealed with cotton wool and a thermometer.",
    parts: [
      { p: "(a)", q: "Predict which flask gets warmer and explain why.", marks: 2, points: ["Germinating peas", "They are alive and respire, releasing heat (energy)"], model: "The flask with germinating peas, because living seeds respire and release heat." },
      { p: "(b)", q: "Explain why the dead peas are used.", marks: 1, points: ["As a control / to show the temperature change is due to living peas"], model: "It is a control to show that any temperature rise is caused by the living peas." },
      { p: "(c)", q: "Explain why the peas are washed in disinfectant first.", marks: 1, points: ["To kill microbes (which would also respire and release heat)"], model: "To kill bacteria and fungi, which would also respire and warm the flask." }
    ] },
  ["Describe how limewater can show that we breathe out carbon dioxide.", 2, ["Breathe out through limewater", "It turns milky (cloudy) faster than when air is bubbled through"], "Breathe out through limewater: it turns milky, showing carbon dioxide."],
  ["Explain why muscle cells have lots of mitochondria.", 2, ["They need a lot of energy (for contraction)", "Mitochondria are where aerobic respiration releases energy"], "Muscles need lots of energy to contract, and mitochondria release energy by respiration."],
  ["Explain how glucose and oxygen reach the muscle cells.", 2, ["Carried in the blood (glucose in plasma, oxygen by red blood cells)", "Diffuse from capillaries into the cells"], "The blood carries glucose and oxygen to the muscles, where they diffuse out of the capillaries into the cells."],
  ["Bread dough rises faster in a warm place than in a fridge. Explain why.", 2, ["Yeast respires faster when warm (enzymes work faster)", "So more carbon dioxide is made"], "Yeast enzymes work faster in the warmth, so it respires faster and makes more carbon dioxide, which makes the dough rise."],
  ["Suggest why trained athletes can exercise for longer before getting cramp.", 2, ["Stronger heart and lungs / better blood supply", "So more oxygen reaches the muscles and less lactic acid is made"], "Their heart and lungs supply oxygen to their muscles better, so they respire aerobically for longer and build up less lactic acid."]
]);

/* ---------------------------------------------------------------- 6 Drugs and health */
Q("drugs", [
  ["What is a drug?", 1, ["A substance that changes the way the body works (chemical reactions in the body)"], "A chemical that affects how the body works."],
  ["Give one example of a medicinal drug and one recreational drug.", 2, ["Medicinal: paracetamol / antibiotics / aspirin", "Recreational: alcohol / nicotine / caffeine / cannabis"], "Paracetamol is a medicine; caffeine is a recreational drug."],
  ["Explain why antibiotics do not work against colds.", 2, ["Colds are caused by viruses", "Antibiotics only kill bacteria"], "Colds are caused by viruses, and antibiotics only kill bacteria."],
  ["Explain why you should finish a course of antibiotics.", 2, ["To kill all the bacteria", "So resistant bacteria are less likely to survive and spread"], "Finishing the course kills all the bacteria, reducing the chance of resistant bacteria surviving."],
  ["What is meant by addiction?", 1, ["When the body becomes dependent on a drug and needs it / has withdrawal symptoms without it"], "Being dependent on a drug so that you feel you need it and suffer withdrawal symptoms without it."],
  ["Give two effects of alcohol on behaviour.", 2, ["Slower reactions", "Loss of self-control / poor judgement / slurred speech / loss of balance"], "It slows reaction times and reduces self-control."],
  ["Explain why drink-driving is dangerous.", 2, ["Alcohol slows reaction time", "And affects judgement, so the driver is more likely to crash"], "Alcohol slows reactions and impairs judgement, so drivers are more likely to have accidents."],
  ["Name the organ damaged by long-term alcohol use and the disease it causes.", 2, ["Liver", "Cirrhosis"], "The liver – cirrhosis."],
  ["Explain why smoking during pregnancy can harm the baby.", 2, ["Carbon monoxide reduces oxygen reaching the fetus", "Baby may be born small / premature / low birth weight"], "Carbon monoxide reduces the oxygen reaching the baby, so it may be born early or underweight."],
  ["Explain the difference between a stimulant and a depressant on the nervous system.", 2, ["Stimulant speeds up the nervous system / brain (e.g. caffeine)", "Depressant slows it down (e.g. alcohol)"], "Stimulants like caffeine speed up the nervous system; depressants like alcohol slow it down."],
  ["Explain why caffeine might help someone stay awake.", 1, ["It is a stimulant that speeds up nerve impulses / brain activity"], "Caffeine is a stimulant, so it makes the nervous system more active."],
  { stem: "The table shows the reaction times of a student before and after drinking coffee.", table: { head: ["", "Test 1", "Test 2", "Test 3"], rows: [["Reaction time before (s)", "0.30", "0.28", "0.29"], ["Reaction time after (s)", "0.24", "0.25", "0.23"]] },
    parts: [
      { p: "(a)", q: "Calculate the mean reaction time after drinking coffee.", marks: 2, points: ["(0.24 + 0.25 + 0.23) ÷ 3", "= 0.24 s"], model: "(0.24 + 0.25 + 0.23) ÷ 3 = 0.24 s" },
      { p: "(b)", q: "What conclusion can the student make?", marks: 1, points: ["Coffee (caffeine) decreases reaction time / makes reactions faster"], model: "Caffeine made the student's reactions faster." },
      { p: "(c)", q: "Give one reason why this conclusion may not be valid.", marks: 1, points: ["Only one person tested / practice effect (got better with practice) / no control"], model: "Only one person was tested, and they may simply have improved with practice." }
    ] },
  ["Explain why some drugs are illegal.", 2, ["They are harmful / dangerous to health", "Addictive / cause harm to others / crime"], "They are very harmful, addictive, and can lead to harm to others."],
  ["Explain why new medicines are tested before they are sold.", 2, ["To make sure they are safe (no harmful side effects)", "To make sure they work and find the right dose"], "To check they are safe, that they work and what dose to use."],
  ["Explain how solvent abuse can damage the body.", 1, ["Damages the brain / lungs / liver / kidneys (can cause sudden death)"], "Breathing in solvents damages the brain, lungs, liver and kidneys."],
  ["Give two ways people could be helped to stop smoking.", 2, ["Nicotine patches / gum / e-cigarettes (nicotine replacement)", "Support groups / counselling / medication"], "Using nicotine patches or gum, and joining a support group."],
  ["Explain why painkillers do not cure an illness.", 1, ["They only reduce symptoms (pain), they do not kill the cause"], "They only relieve the symptoms, not the cause of the disease."]
]);

/* ---------------------------------------------------------------- 7 Reproduction in humans and plants */
Q("reproduction", [
  ["Name the male and female sex cells (gametes) in humans.", 2, ["Male: sperm", "Female: egg (ovum)"], "Sperm and egg."],
  ["Give the function of the testes, the ovaries and the uterus.", 3, ["Testes: make sperm (and testosterone)", "Ovaries: make / release eggs (and hormones)", "Uterus: where the baby develops"], "Testes make sperm, ovaries release eggs and the uterus is where the baby grows."],
  ["What is fertilisation, and where does it usually happen in humans?", 2, ["The nucleus of a sperm joins with the nucleus of an egg", "In the oviduct (fallopian tube)"], "When the sperm and egg nuclei join, usually in the oviduct."],
  ["Describe what happens during the menstrual cycle.", 3, ["Lining of the uterus builds up", "An egg is released (ovulation) around day 14", "If no fertilisation, the lining breaks down (period)"], "The uterus lining thickens, an egg is released about day 14, and if the egg is not fertilised the lining breaks down in a period."],
  ["Give two changes that happen to boys and two to girls during puberty.", 4, ["Boys: voice breaks / testes produce sperm", "Boys: hair grows on face / body / shoulders widen", "Girls: breasts develop / periods start", "Girls: hips widen / pubic hair grows"], "Boys: voice deepens and facial hair grows. Girls: breasts develop and periods start."],
  ["Explain the role of the amniotic fluid.", 1, ["Protects / cushions the fetus from bumps"], "It cushions and protects the baby."],
  ["Explain why a pregnant woman should not drink alcohol.", 2, ["Alcohol crosses the placenta into the fetus", "Can damage the baby's development (brain) / low birth weight"], "Alcohol crosses the placenta and can harm the baby's development."],
  ["Name the parts of a flower: the male part and its two parts, and the female part and its three parts.", 3, ["Stamen: anther and filament", "Carpel: stigma, style and ovary", "(all correct for 3)"], "Male: stamen (anther and filament). Female: carpel (stigma, style and ovary)."],
  ["What is pollination?", 1, ["Transfer of pollen from an anther to a stigma"], "Moving pollen from an anther to a stigma."],
  ["Describe how fertilisation happens in a flowering plant after pollination.", 2, ["A pollen tube grows down the style to the ovary", "The pollen nucleus joins the ovule (egg) nucleus"], "A pollen tube grows from the stigma down the style into the ovary, and the male nucleus joins with the ovule nucleus."],
  ["After fertilisation, what do the ovule and ovary become?", 2, ["Ovule: seed", "Ovary: fruit"], "The ovule becomes a seed and the ovary becomes the fruit."],
  ["Give three ways seeds can be dispersed, with an example.", 3, ["Wind – dandelion / sycamore", "Animals – eaten (berries) or hooks (burdock)", "Explosion / water – peas / coconut"], "Wind (dandelion), animals (berries eaten by birds), and explosion (pea pods)."],
  { stem: "A student investigates how far sycamore 'helicopter' seeds travel when dropped from different heights.", table: { head: ["Height in m", "1.0", "1.5", "2.0", "2.5"], rows: [["Mean distance in cm", "40", "62", "79", "101"]] },
    parts: [
      { p: "(a)", q: "Describe the relationship shown.", marks: 1, points: ["The greater the height, the further the seed travels"], model: "The higher the drop, the further the seed travels." },
      { p: "(b)", q: "Give two variables the student should control.", marks: 2, points: ["Same type / size / mass of seed", "No wind / same fan setting / same person dropping"], model: "Use the same seed and do it in still air." },
      { p: "(c)", q: "Explain why seeds dispersed further away are more likely to survive.", marks: 2, points: ["Less competition with the parent plant", "For light / water / nutrients / space"], model: "They do not have to compete with the parent plant for light, water and nutrients." }
    ] },
  ["Explain how the fetus gets oxygen and food.", 2, ["Through the placenta from the mother's blood", "Via the umbilical cord"], "Oxygen and food diffuse from the mother's blood into the baby's blood in the placenta and travel through the umbilical cord."],
  ["What is the gestation period in humans?", 1, ["About 9 months (40 weeks)"], "About 9 months."],
  ["Give one way a wind-pollinated flower is adapted.", 1, ["Feathery stigmas / anthers hang outside / lots of light pollen / no bright petals or nectar"], "It has feathery stigmas hanging outside the flower to catch pollen."],
  ["Explain why insect-pollinated flowers have bright petals and nectar.", 2, ["To attract insects", "Insects carry pollen from flower to flower"], "Bright petals and nectar attract insects, which carry pollen between flowers."]
]);

/* ---------------------------------------------------------------- 8 Photosynthesis and plants */
Q("photosynthesis", [
  ["Write the word equation for photosynthesis.", 2, ["carbon dioxide + water →", "glucose + oxygen (light / chlorophyll)"], "carbon dioxide + water → glucose + oxygen (using light energy and chlorophyll)"],
  ["What is the role of chlorophyll?", 1, ["Absorbs light energy (for photosynthesis)"], "It absorbs light energy."],
  ["Give three factors that can limit the rate of photosynthesis.", 3, ["Light intensity", "Carbon dioxide concentration", "Temperature"], "Light intensity, carbon dioxide concentration and temperature."],
  ["How do the raw materials for photosynthesis get into the leaf?", 2, ["Carbon dioxide enters through stomata (diffusion)", "Water is taken up by roots and carried in xylem"], "Carbon dioxide diffuses in through the stomata; water comes from the roots through the xylem."],
  ["Give three uses of the glucose made by photosynthesis.", 3, ["Respiration (energy)", "Stored as starch", "Made into cellulose (cell walls) / proteins / fats / sucrose"], "For respiration, stored as starch, and made into cellulose for cell walls."],
  ["Explain why plants need nitrates and magnesium from the soil.", 2, ["Nitrates: to make proteins (for growth)", "Magnesium: to make chlorophyll"], "Nitrates are needed to make proteins; magnesium is needed to make chlorophyll."],
  ["Describe the symptoms of a plant lacking magnesium.", 1, ["Yellow leaves (chlorosis)"], "Its leaves turn yellow."],
  ["Explain how root hair cells are adapted to absorb water.", 2, ["Long, thin extension gives a large surface area", "Thin wall / no chloroplasts / lots of mitochondria for active transport of minerals"], "The long hair gives a large surface area for absorbing water and minerals."],
  ["Why do farmers add fertilisers to their fields?", 2, ["To replace minerals (nitrates / phosphates / potassium) used by crops", "So crops grow better / bigger yield"], "Fertilisers replace the minerals crops take from the soil, so they grow well."],
  ["Explain why the leaf must be decolourised with ethanol before testing for starch.", 1, ["Removes the green chlorophyll so the colour change with iodine is easy to see"], "Ethanol removes chlorophyll, so the iodine colour change can be seen."],
  ["Describe an experiment to show that chlorophyll is needed for photosynthesis.", 3, ["Use a variegated leaf (green and white parts) from a plant left in light", "Test the leaf for starch with iodine", "Only the green parts turn blue-black"], "Test a variegated leaf for starch. Only the green parts, which contain chlorophyll, turn blue-black with iodine."],
  { stem: "A student counts the bubbles given off by pondweed in one minute at different light intensities.", table: { head: ["Distance of lamp in cm", "10", "20", "30", "40"], rows: [["Bubbles per minute", "48", "30", "15", "8"]] },
    parts: [
      { p: "(a)", q: "Describe the trend.", marks: 1, points: ["The further away the lamp, the fewer bubbles / rate decreases"], model: "As the lamp moves further away, fewer bubbles are produced." },
      { p: "(b)", q: "Name the gas in the bubbles and how to test it.", marks: 2, points: ["Oxygen", "Relights a glowing splint"], model: "Oxygen – it relights a glowing splint." },
      { p: "(c)", q: "Explain why the student puts a beaker of water between the lamp and the pondweed.", marks: 1, points: ["To stop the lamp heating the pondweed (keep temperature constant)"], model: "To absorb heat from the lamp so the temperature stays the same." },
      { p: "(d)", q: "Give one reason why counting bubbles may not be accurate.", marks: 1, points: ["Bubbles may be different sizes / hard to count if fast / some oxygen dissolves"], model: "The bubbles are different sizes, so counting them does not give the exact volume." }
    ] },
  ["Explain why plants grow more slowly in winter.", 2, ["Less light / shorter days", "Colder, so enzymes work more slowly"], "In winter there is less light and it is colder, so photosynthesis is slower."],
  ["Explain how greenhouses help plants grow.", 2, ["Keep the plants warm", "Can add extra light / carbon dioxide (paraffin heaters)"], "Greenhouses keep plants warm and growers can add extra light and carbon dioxide."],
  ["Explain why photosynthesis is important for animals as well as plants.", 2, ["It makes food (glucose) at the start of food chains", "It releases oxygen for respiration"], "It produces the food at the base of food chains and the oxygen animals breathe."],
  ["What are stomata and what controls their opening?", 2, ["Tiny holes / pores in the leaf (mainly underneath)", "Guard cells"], "Stomata are tiny pores in the leaf, opened and closed by guard cells."],
  ["Explain why most stomata are on the underside of leaves.", 1, ["Cooler / shaded, so less water is lost by evaporation"], "The underside is cooler and shaded, so less water evaporates."]
]);

/* ---------------------------------------------------------------- 9 Ecosystems and interdependence */
Q("ecosystems", [
  ["What do the arrows in a food chain show?", 1, ["The direction energy (food) flows"], "The direction in which energy is transferred."],
  ["Define producer, consumer, herbivore and carnivore.", 4, ["Producer: makes its own food (by photosynthesis)", "Consumer: eats other organisms", "Herbivore: eats only plants", "Carnivore: eats only animals"], "Producers make food by photosynthesis; consumers eat other organisms; herbivores eat plants; carnivores eat animals."],
  ["Explain why a food web is more realistic than a food chain.", 1, ["Most animals eat more than one type of food / are eaten by more than one predator"], "Animals usually eat, and are eaten by, several species."],
  ["What is a habitat, a population and a community?", 3, ["Habitat: the place where an organism lives", "Population: all the organisms of one species in an area", "Community: all the populations of different species in an area"], "A habitat is where it lives; a population is one species in an area; a community is all the species in an area."],
  ["Explain what is meant by interdependence.", 1, ["Organisms depend on each other (for food, pollination, shelter etc.)"], "Living things rely on each other for food, shelter and other needs."],
  ["Name two things plants compete for and two things animals compete for.", 4, ["Plants: light", "Plants: water / minerals / space", "Animals: food", "Animals: mates / territory / water"], "Plants compete for light and water; animals compete for food and mates."],
  ["Give two ways a polar bear is adapted to its environment.", 2, ["Thick fur / fat for insulation", "White fur for camouflage / large feet / small ears"], "Thick fur and fat keep it warm, and white fur camouflages it."],
  ["Give two ways a cactus is adapted to a desert.", 2, ["Spines instead of leaves to reduce water loss", "Thick stem stores water / deep or wide roots / waxy surface"], "Spines reduce water loss and its thick stem stores water."],
  ["Describe how to use a quadrat to estimate the number of daisies in a field.", 3, ["Place quadrats randomly (random coordinates)", "Count the daisies in each quadrat and find the mean", "Multiply the mean by the number of quadrats that would fit in the field"], "Place quadrats at random, count daisies in each, find the mean, then scale up to the area of the field."],
  ["Explain why quadrats should be placed randomly.", 1, ["To avoid bias / so the sample is representative"], "So the sample is fair and not biased by the person choosing."],
  ["What is a pyramid of numbers?", 1, ["A diagram showing the number of organisms at each level of a food chain"], "A diagram with bars showing how many organisms there are at each feeding level."],
  { stem: "In a food chain, grass → rabbit → fox. A disease kills most of the rabbits.",
    parts: [
      { p: "(a)", q: "Explain what happens to the number of foxes.", marks: 2, points: ["Decreases", "Less food (rabbits) for foxes"], model: "The fox population falls because they have less food." },
      { p: "(b)", q: "Explain what happens to the amount of grass.", marks: 2, points: ["Increases", "Fewer rabbits eating it"], model: "The grass increases because fewer rabbits eat it." }
    ] },
  ["Explain why energy is lost at each stage of a food chain.", 2, ["Used for respiration / movement / lost as heat", "Some parts not eaten / lost in waste (faeces)"], "Energy is used for respiration and movement and lost as heat, and not all of each organism is eaten."],
  ["Explain how bees and flowering plants depend on each other.", 2, ["Bees get food (nectar / pollen) from flowers", "Flowers are pollinated by bees"], "Bees feed on nectar, and in return they pollinate the flowers."],
  ["What is a decomposer and why are decomposers important?", 2, ["Microorganisms (bacteria / fungi) that break down dead organisms and waste", "Return nutrients (minerals) to the soil"], "Bacteria and fungi break down dead material, returning nutrients to the soil."],
  ["Explain how a predator–prey population cycle works.", 3, ["More prey means predators have more food so their numbers rise", "More predators eat more prey so prey numbers fall", "Then predators have less food and their numbers fall, so prey recovers"], "When prey increase, predators increase; then more prey are eaten so prey fall, then predators fall from lack of food, and the cycle repeats."],
  ["Explain why removing a top predator from an ecosystem can cause problems.", 2, ["Its prey increase in number", "They may overeat plants / other species, upsetting the food web"], "Without the predator, its prey multiply and may eat too many plants, damaging the ecosystem."]
]);

/* ---------------------------------------------------------------- 10 Inheritance, variation and evolution */
Q("inheritance", [
  ["What is variation? Give its two causes.", 3, ["Differences between organisms (of the same species)", "Genetic / inherited", "Environmental"], "Variation is the differences between individuals. It is caused by genes and by the environment."],
  ["Give one example each of inherited and environmental variation in humans.", 2, ["Inherited: eye colour / blood group / natural hair colour", "Environmental: scars / language / dyed hair / tattoos"], "Eye colour is inherited; a scar is environmental."],
  ["Height is affected by genes and environment. Explain how.", 2, ["Genes from parents set the possible height", "Diet / health affect whether you reach it"], "Your genes set your potential height, but diet and health affect how tall you actually grow."],
  ["What is DNA and where is it found?", 2, ["The molecule that carries genetic information", "In the nucleus (in chromosomes)"], "DNA carries the genetic code and is found in chromosomes in the nucleus."],
  ["What is a gene?", 1, ["A section of DNA that codes for a characteristic (protein)"], "A short section of DNA that controls a characteristic."],
  ["How many chromosomes are in a human body cell and in a sperm cell?", 2, ["46 (23 pairs)", "23"], "46 in body cells, 23 in sperm and egg cells."],
  ["Explain why children look like both of their parents.", 2, ["They get half their chromosomes / genes from each parent", "From the sperm and the egg"], "They inherit half their genes from the mother's egg and half from the father's sperm."],
  ["Explain why identical twins can still have some differences.", 1, ["Environmental variation (different diet, experiences, injuries)"], "They have the same genes, but their environments are different."],
  ["What is a species?", 1, ["A group of organisms that can breed together to produce fertile offspring"], "Organisms that can interbreed to produce fertile offspring."],
  ["What is natural selection?", 3, ["Individuals vary", "Those best adapted survive and reproduce", "Passing on their genes, so the species changes over time"], "Individuals vary; those best suited to the environment survive and breed, passing on their genes, so the species changes."],
  ["Name the scientist who proposed the theory of evolution by natural selection.", 1, ["Charles Darwin"], "Charles Darwin."],
  ["Give two pieces of evidence for evolution.", 2, ["Fossils", "Antibiotic-resistant bacteria / similarities in DNA / anatomy"], "Fossils, and the evolution of antibiotic-resistant bacteria."],
  ["What is extinction? Give two causes.", 3, ["When no individuals of a species are left alive", "Habitat destruction / hunting", "Climate change / new disease / new predator / competition"], "Extinction is when a species has died out. Causes include habitat destruction and hunting."],
  ["Explain why gene banks (seed banks) are useful.", 2, ["Store seeds / genetic material of species", "So species can be regrown if they become extinct / keep variety"], "They store seeds and DNA so species can be brought back or used if they die out in the wild."],
  { stem: "A student measures the heights of 30 students in her class and records hand spans.",
    parts: [
      { p: "(a)", q: "Is height continuous or discontinuous variation? Explain.", marks: 2, points: ["Continuous", "It can be any value within a range"], model: "Continuous, because height can be any value within a range." },
      { p: "(b)", q: "Name a suitable graph for this data.", marks: 1, points: ["Histogram (bar chart with no gaps)"], model: "A histogram." },
      { p: "(c)", q: "Give an example of discontinuous variation.", marks: 1, points: ["Blood group / eye colour / tongue rolling / sex"], model: "Blood group." }
    ] },
  ["What is selective breeding? Give an example.", 2, ["Humans choose parents with desired characteristics to breed", "e.g. cows that produce lots of milk / dogs / crops with high yield"], "Humans choose animals or plants with useful features to breed, such as cows that give a lot of milk."],
  ["Explain why antibiotic-resistant bacteria have become more common.", 3, ["A mutation makes some bacteria resistant", "Antibiotics kill the non-resistant bacteria", "Resistant ones survive and reproduce, passing on resistance"], "A random mutation makes some bacteria resistant. The antibiotic kills the others, so the resistant ones survive and multiply."]
]);

})(window.SUBJECT.parts[0].sections);
