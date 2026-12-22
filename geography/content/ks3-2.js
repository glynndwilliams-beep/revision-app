/* Geography – Year 9 (KS3) topics 6–10. The short format is explained in ../subject.js. */
(function () {
const G2 = "Physical geography";

/* ---------------------------------------------------------------- 6 */
GEO("coasts", "🌊", G2, "Coasts", {
  notes: [
    { h: "Waves",
      p: ["Wind blowing over the sea makes waves. The distance the wind has blown is called the **fetch**. A strong wind and a long fetch make big waves.", "Water rushing **up** the beach is the **swash**. Water flowing **back** is the **backwash**."],
      table: { head: ["Constructive waves", "Destructive waves"], rows: [["Low and gentle", "Tall and strong"], ["Strong swash, weak backwash", "Weak swash, strong backwash"], ["**Build** the beach up", "**Wear** the beach away"]] } },
    { h: "How the sea erodes",
      list: ["**Hydraulic action** – waves push air into cracks in the cliff and force them open.", "**Abrasion** – waves throw rocks and sand at the cliff.", "**Attrition** – rocks knock together and get smaller and rounder.", "**Solution** – sea water dissolves rocks such as chalk and limestone."],
      tip: "These are the same four words as for rivers. Learn them once, use them twice." },
    { h: "Headlands and bays",
      p: ["Some coasts have bands of **hard** and **soft** rock. The soft rock erodes faster and makes a **bay**, often with a beach. The hard rock is left sticking out as a **headland**."],
      tip: "Example: Swanage Bay, in Dorset, is in soft clay and sands. The headlands on each side are chalk and limestone." },
    { h: "Caves, arches and stacks",
      p: ["Waves attack the cracks in a headland. It changes in this order:"],
      list: ["A **crack** gets bigger and becomes a **cave**.", "The cave is worn right through to make an **arch**.", "The top of the arch falls in, leaving a **stack** standing alone.", "The stack is worn down to a **stump**."],
      tip: "Example: **Old Harry Rocks** in Dorset are chalk stacks." },
    { h: "Longshore drift",
      p: ["**Longshore drift** moves sand and stones along a beach."],
      list: ["Waves come in at an **angle**, because of the wind. The **swash** carries sand up the beach at that angle.", "The **backwash** pulls it **straight back** down the beach.", "This repeats, so the sand moves along in a **zigzag**."],
      p2: ["Where the coast changes direction, the sand can build up into a long thin beach called a **spit**. Example: **Spurn Head** in Yorkshire."] },
    { h: "Protecting the coast",
      table: { head: ["Defence", "How it works", "Problem"], rows: [
        ["**Sea wall** (hard)", "Reflects the waves", "Very expensive"], ["**Groynes** (hard)", "Wooden or rock fences that trap sand", "Beaches further along lose sand"],
        ["**Rock armour** (hard)", "Big rocks absorb the energy of waves", "Can look ugly and be hard to walk on"], ["**Beach nourishment** (soft)", "Adds sand to the beach", "Washes away, so it has to be repeated"],
        ["**Managed retreat** (soft)", "Lets the sea flood some land", "People lose land and may need money"]] } },
    { h: "Example: the Holderness coast",
      p: ["Holderness in **Yorkshire** is one of the fastest-eroding coasts in Europe. It loses about **2 metres a year** on average."],
      list: ["The cliffs are soft **boulder clay**, left behind by glaciers.", "Strong waves come across the **North Sea**.", "At **Mappleton**, two rock groynes were built in 1991 to protect the village and the main road.", "But beaches to the **south** now get less sand, so farmland there erodes faster."] }
  ],
  cards: [
    ["What is swash?", "Water rushing up the beach."],
    ["What do constructive waves do?", "Build the beach up."],
    ["What is fetch?", "The distance the wind has blown over the sea."],
    ["What is hydraulic action at the coast?", "Waves push air into cracks and force them open."],
    ["How does a bay form?", "Soft rock erodes faster than the hard rock on each side."],
    ["Put in order: stack, crack, arch, stump, cave.", "Crack → cave → arch → stack → stump."],
    ["What is longshore drift?", "The movement of sand and stones along a beach, in a zigzag."],
    ["What is a spit?", "A long thin beach that sticks out where the coast changes direction."],
    ["How do groynes work?", "They trap sand, which builds up the beach."],
    ["What is one problem with groynes?", "Beaches further along the coast get less sand."],
    ["Why does the Holderness coast erode so fast?", "It has soft boulder clay cliffs and strong waves."],
    ["What is managed retreat?", "Letting the sea flood some land, instead of building defences."]
  ],
  quiz: [
    ["What makes waves?", ["Wind blowing over the sea", "The Moon", "Currents under the sea", "Earthquakes"], "The Moon causes **tides**, not ordinary waves."],
    ["Which waves wear a beach away?", ["Destructive", "Constructive"], "They have a strong backwash that pulls sand away."],
    ["match", "Match each type of erosion to what happens.", [["Hydraulic action", "air is pushed into cracks"], ["Abrasion", "rocks hit the cliff"], ["Attrition", "rocks hit each other"], ["Solution", "rock dissolves"]], "The same words are used for rivers."],
    ["What is left when the top of an arch falls in?", ["A stack", "A cave", "A spit", "A bay"], "Later it wears down to a stump."],
    ["Which rock makes headlands?", ["Hard rock", "Soft rock"], "It erodes more slowly, so it is left sticking out."],
    ["How does sand move in longshore drift?", ["In a zigzag along the beach", "Straight out to sea", "Only up the beach"], "Swash at an angle, backwash straight down."],
    ["What is Spurn Head an example of?", ["A spit", "A stack", "An arch", "A headland"], "Longshore drift carries sand down the Holderness coast to it."],
    ["Which defence reflects waves?", ["A sea wall", "Beach nourishment", "Groynes"], "It works well but is very expensive."],
    ["Which of these is soft engineering?", ["Beach nourishment", "Sea wall", "Rock armour"], "It adds sand to the beach."],
    ["tf", "Groynes can make erosion worse further along the coast.", true, "They trap sand that would have protected other beaches."],
    ["What are the Holderness cliffs made of?", ["Boulder clay", "Granite", "Chalk", "Basalt"], "It is soft and was left by glaciers."],
    ["How was Mappleton protected?", ["Two rock groynes", "A dam", "A new spit", "Moving the village"], "They were built in 1991."]
  ],
  words: [
    ["constructive", "con-struc-tive", "kon, struk, tiv", "Waves that build a beach up."],
    ["destructive", "de-struc-tive", "duh, struk, tiv", "Waves that wear a beach away."],
    ["hydraulic", "hy-drau-lic", "hi, drol, ik", "To do with the force of water.", "**hydr** means water."],
    ["headland", "head-land", "hed, lund", "Land made of hard rock that sticks out into the sea."],
    ["longshore", "long-shore", "long, shor", "Along the shore, as in longshore drift."],
    ["groyne", "groyne", "groin", "A fence across a beach that traps sand.", "It has a **y** and a silent **e**."],
    ["swash", "swash", "swosh", "Water rushing up a beach."],
    ["erosion", "e-ro-sion", "ih, roh, zhun", "Land being worn away and moved."]
  ]
});

/* ---------------------------------------------------------------- 7 */
GEO("glaciers", "🏔️", G2, "Glaciers", {
  notes: [
    { h: "What is a glacier?",
      p: ["A **glacier** is a huge, slow-moving river of ice. It forms where more snow falls in winter than melts in summer. New snow squashes the old snow until it turns to **ice**.", "The weight of the ice and **gravity** make it slide downhill."],
      list: ["About **20,000 years ago**, ice covered most of Scotland, Wales and northern England.", "Today most ice is in **Antarctica** and **Greenland**. There are also glaciers in high mountains such as the Alps.", "There are no glaciers in the UK now, but we can see the shapes they left."] },
    { h: "How ice wears away the land",
      list: ["**Plucking** – ice freezes onto rock. When the glacier moves, it pulls pieces of rock away.", "**Abrasion** – rocks stuck in the ice scrape the ground like sandpaper.", "**Freeze–thaw weathering** – water freezes in cracks and breaks rock off the slopes above the ice."],
      tip: "Scratches in the rock, called **striations**, show which way the ice moved." },
    { h: "Corries, arêtes and peaks",
      p: ["Snow collects in a hollow on a mountain side and turns to ice. The ice slides round and makes the hollow deeper. When it melts, an armchair shape called a **corrie** is left. It often holds a small lake called a **tarn**."],
      table: { head: ["Landform", "What it is"], rows: [["**Corrie**", "An armchair-shaped hollow with a steep back wall"], ["**Arête**", "A sharp ridge between two corries"], ["**Pyramidal peak**", "A pointed mountain top where three or more corries meet"]] } },
    { h: "Glaciated valleys",
      p: ["A glacier fills the whole valley. It changes a narrow V-shaped valley into a wide, deep **U-shaped valley** with steep sides and a flat floor."],
      list: ["**Truncated spurs** – cliffs where the ice cut off the ends of ridges.", "**Hanging valley** – a small side valley left high above the main valley. It often has a waterfall.", "**Ribbon lake** – a long, thin lake on the valley floor. Example: Ullswater or Windermere."] },
    { h: "What ice leaves behind",
      p: ["When a glacier melts, it drops everything it was carrying. This mix of clay, sand and stones is called **till** (or boulder clay)."],
      table: { head: ["Landform", "What it is"], rows: [["**Moraine**", "A ridge or pile of till. A **terminal moraine** marks the furthest point the ice reached"], ["**Drumlin**", "A smooth, egg-shaped hill of till"], ["**Erratic**", "A large rock carried by ice and dropped in an area of different rock"]] } },
    { h: "Using glacial landscapes",
      p: ["The **Lake District** is a glaciated area in north-west England."],
      list: ["**Tourism** – millions visit to walk, climb and sail. It brings jobs, but also traffic, litter, worn footpaths and high house prices.", "**Farming** – mostly sheep, because the land is steep, cold and wet.", "**Water** – reservoirs store water for cities. **Quarrying** gives slate and stone.", "Around the world, most glaciers are now **melting and getting shorter** because the climate is warming."] }
  ],
  cards: [
    ["What is a glacier?", "A huge, slow-moving river of ice."],
    ["What makes a glacier move?", "Gravity and its own weight."],
    ["What is plucking?", "Ice freezes onto rock and pulls pieces away as it moves."],
    ["What is abrasion by ice?", "Rocks in the ice scrape the ground like sandpaper."],
    ["What is a corrie?", "An armchair-shaped hollow on a mountain side."],
    ["What is an arête?", "A sharp ridge between two corries."],
    ["How does a pyramidal peak form?", "Three or more corries meet around one mountain."],
    ["What shape is a valley made by a glacier?", "U-shaped: wide, steep sides, flat floor."],
    ["What is a hanging valley?", "A small side valley left high above the main valley."],
    ["What is till?", "The mix of clay, sand and stones dropped by melting ice."],
    ["What is a drumlin?", "A smooth, egg-shaped hill of till."],
    ["Give one good and one bad effect of tourism in the Lake District.", "Good: jobs. Bad: traffic, litter, worn paths or high house prices."]
  ],
  quiz: [
    ["What is a glacier made of?", ["Ice", "Frozen mud", "Salt", "Sea water"], "Snow is squashed until it becomes ice."],
    ["Ice freezes onto rock and pulls it away. What is this called?", ["Plucking", "Abrasion", "Attrition"], "Think of plucking a hair."],
    ["What is a sharp ridge between two corries called?", ["An arête", "A drumlin", "A moraine", "A spur"], "Striding Edge in the Lake District is an arête."],
    ["match", "Match each landform to its shape.", [["Corrie", "armchair hollow"], ["Drumlin", "egg-shaped hill"], ["Ribbon lake", "long and thin"], ["Pyramidal peak", "pointed top"]], "Say the shape when you name a landform."],
    ["Which valley was made by a glacier?", ["U-shaped", "V-shaped"], "V-shaped valleys are cut by rivers."],
    ["What is a tarn?", ["A small lake in a corrie", "A waterfall", "A ridge", "A type of ice"], "Red Tarn on Helvellyn is one."],
    ["What does a terminal moraine show?", ["The furthest point the ice reached", "Where the glacier started", "How deep the ice was"], "It is a ridge of material dropped at the front."],
    ["tf", "There are still glaciers in the UK today.", false, "They have all melted, but the landforms are still there."],
    ["What is an erratic?", ["A rock carried by ice to a different area", "A small lake", "A crack in the ice"], "It doesn't match the rocks around it."],
    ["Why do hanging valleys often have waterfalls?", ["The side valley is high above the main valley", "They are near the sea", "The rock is soft"], "The main glacier cut down much deeper."],
    ["Why do most Lake District farmers keep sheep?", ["The land is steep, cold and wet", "Sheep like lakes", "Crops grow too well"], "Crops need flatter land and better soil."],
    ["What is happening to most of the world's glaciers?", ["They are melting and getting shorter", "They are growing", "They are not changing"], "The climate is getting warmer."]
  ],
  words: [
    ["glacier", "gla-ci-er", "glas, ee, er", "A slow-moving river of ice."],
    ["corrie", "cor-rie", "kor, ee", "An armchair-shaped hollow made by ice."],
    ["arête", "a-rête", "uh, ret", "A sharp ridge between two corries.", "A French word. The **ê** has a little hat."],
    ["pyramidal", "py-ram-i-dal", "pih, ram, ih, dul", "Shaped like a pyramid, as in pyramidal peak."],
    ["moraine", "mo-raine", "moh, rain", "A pile of rock and clay left by a glacier."],
    ["drumlin", "drum-lin", "drum, lin", "A smooth, egg-shaped hill made by ice."],
    ["erratic", "er-rat-ic", "ih, rat, ik", "A rock carried and dropped by ice."],
    ["truncated", "trun-ca-ted", "trung, kay, tid", "Cut off at the end."]
  ]
});

/* ---------------------------------------------------------------- 8 */
GEO("weather", "🌦️", G2, "Weather and climate", {
  notes: [
    { h: "Weather or climate?",
      p: ["**Weather** is what the air is like at one place and time. It changes from day to day.", "**Climate** is the average weather of a place, worked out over about **30 years**."],
      tip: "Climate is what you expect. Weather is what you get." },
    { h: "Measuring the weather", badge: "Practical",
      table: { head: ["What", "Instrument", "Unit"], rows: [["Temperature", "**Thermometer**", "°C"], ["Rainfall", "**Rain gauge**", "mm"], ["Wind speed", "**Anemometer**", "mph or km/h"], ["Wind direction", "**Wind vane**", "Compass points"], ["Air pressure", "**Barometer**", "millibars (mb)"]] },
      tip: "A wind is named after where it comes **from**. A west wind blows from the west." },
    { h: "Why it rains",
      p: ["All rain starts the same way. Warm air **rises**, **cools** and **condenses** into clouds. Then rain falls. There are three things that can make the air rise."],
      table: { head: ["Type", "Why the air rises"], rows: [["**Relief** rain", "Air is pushed up over hills or mountains. The far side is dry (a **rain shadow**)"], ["**Convectional** rain", "The Sun heats the ground, which heats the air. Common in hot places and in summer"], ["**Frontal** rain", "Warm air meets cold air and is pushed up over it"]] } },
    { h: "High and low pressure",
      p: ["**Air pressure** is the weight of the air pushing down."],
      table: { head: ["", "Low pressure (depression)", "High pressure (anticyclone)"], rows: [["Air", "Rises", "Sinks"], ["Weather", "Cloud, rain and wind", "Dry, clear and calm"], ["In summer", "Cool and wet", "Hot and sunny"], ["In winter", "Mild and wet", "Cold, with frost or fog"]] },
      tip: "Lines on a weather map called **isobars** join places with the same pressure. Close together means strong winds." },
    { h: "What affects climate",
      list: ["**Latitude** – places near the Equator are hotter, because the Sun's rays are more direct.", "**Altitude** (height) – it gets about 1 °C colder for every 100 m you climb if the air is dry, and a little less if it is damp.", "**Distance from the sea** – the sea warms and cools slowly, so coasts have mild winters and cool summers.", "**Wind direction** – the UK's main (**prevailing**) wind is from the south-west. It brings mild, wet air.", "**Ocean currents** – the **North Atlantic Drift** brings warm water and keeps the UK mild."] },
    { h: "Reading a climate graph",
      p: ["A **climate graph** shows a year of weather in one place. The **line** shows temperature. The **bars** show rainfall."],
      list: ["Describe the **pattern**: when is it hottest? When is it wettest?", "Give **numbers with units** from the graph.", "Work out the **temperature range**: highest minus lowest."] },
    { h: "Tropical storms",
      p: ["**Tropical storms** are huge spinning storms. They are called hurricanes, cyclones or typhoons in different parts of the world."],
      list: ["They form over **warm sea** (about 27 °C or more), a little way from the Equator.", "Warm, wet air rises fast, and the storm starts to spin.", "The centre is the calm **eye**. The strongest winds are in the **eye wall** around it.", "They bring strong winds, heavy rain and a **storm surge** (a rise in sea level that floods the coast).", "They get weaker over land, because there is no warm water to feed them."] }
  ],
  cards: [
    ["What is the difference between weather and climate?", "Weather is day to day. Climate is the average over about 30 years."],
    ["What does an anemometer measure?", "Wind speed."],
    ["What does a barometer measure?", "Air pressure."],
    ["What are the four steps that make rain?", "Air rises, cools, condenses into clouds, and rain falls."],
    ["Name the three types of rain.", "Relief, convectional and frontal."],
    ["What is a rain shadow?", "The dry area on the far side of hills or mountains."],
    ["What weather does low pressure bring?", "Cloud, rain and wind."],
    ["What weather does high pressure bring?", "Dry, clear and calm weather."],
    ["Why is it hotter near the Equator?", "The Sun's rays are more direct."],
    ["What does the North Atlantic Drift do?", "Brings warm water that keeps the UK mild."],
    ["On a climate graph, what do the bars show?", "Rainfall (the line shows temperature)."],
    ["Why do tropical storms get weaker over land?", "There is no warm sea water to feed them."]
  ],
  quiz: [
    ["What is climate?", ["Average weather over about 30 years", "Today's weather", "The temperature at noon"], "Weather changes daily. Climate is the long-term average."],
    ["match", "Match each instrument to what it measures.", [["Thermometer", "temperature"], ["Rain gauge", "rainfall"], ["Anemometer", "wind speed"], ["Barometer", "air pressure"]], "A wind vane shows wind direction."],
    ["What happens to warm air when it rises?", ["It cools and condenses", "It gets hotter", "It dries out and sinks at once"], "That is how clouds form."],
    ["Which rain is caused by air rising over mountains?", ["Relief", "Convectional", "Frontal"], "Relief means the shape of the land."],
    ["What weather does high pressure bring in summer?", ["Hot and sunny", "Cool and wet", "Windy with storms"], "The air sinks, so few clouds form."],
    ["tf", "A west wind blows from the west.", true, "Winds are named after where they come from."],
    ["Why are mountain tops cold?", ["Temperature falls as you go higher", "They are nearer the Sun", "They are further from the sea"], "This is the effect of altitude."],
    ["Where does the UK's prevailing wind come from?", ["The south-west", "The north", "The east"], "It crosses the Atlantic, so it is mild and wet."],
    ["What do close isobars mean?", ["Strong winds", "No wind", "High temperatures"], "The pressure changes quickly over a short distance."],
    ["What is the calm centre of a tropical storm called?", ["The eye", "The front", "The core", "The surge"], "The strongest winds are in the eye wall around it."],
    ["Where do tropical storms form?", ["Over warm sea", "Over cold sea", "Over deserts", "Over mountains"], "They need water of about 27 °C or more."],
    ["The hottest month is 18 °C and the coldest is 4 °C. What is the range?", ["14 °C", "22 °C", "11 °C", "18 °C"], "18 − 4 = 14."]
  ],
  words: [
    ["climate", "cli-mate", "kly, mut", "The average weather of a place over about 30 years."],
    ["temperature", "tem-per-a-ture", "tem, pruh, cher", "How hot or cold it is.", "Say all four chunks when you spell it: tem-per-a-ture."],
    ["anemometer", "an-e-mom-e-ter", "an, ih, mom, ih, ter", "Measures wind speed."],
    ["barometer", "ba-rom-e-ter", "buh, rom, ih, ter", "Measures air pressure."],
    ["convectional", "con-vec-tion-al", "kon, vek, shun, ul", "Rain caused by the Sun heating the ground."],
    ["anticyclone", "an-ti-cy-clone", "an, tee, sy, klone", "An area of high pressure."],
    ["depression", "de-pres-sion", "dih, presh, un", "An area of low pressure that brings wind and rain."],
    ["prevailing", "pre-vail-ing", "pruh, vale, ing", "The most common wind direction."]
  ]
});

/* ---------------------------------------------------------------- 9 */
GEO("climate", "🌡️", G2, "Climate change", {
  notes: [
    { h: "Climate has always changed",
      p: ["For the last 2.6 million years the Earth has moved between cold **glacial** periods and warmer **interglacial** periods. We are in a warm period now.", "**Natural causes** of change include changes in the Earth's **orbit**, changes in the energy from the **Sun**, and ash from big **volcanoes** blocking sunlight."],
      list: ["**Ice cores** hold bubbles of old air that show past climates.", "**Tree rings** are wider in good growing years.", "**Old records**, paintings and diaries give clues too."] },
    { h: "The greenhouse effect",
      p: ["The greenhouse effect is **natural**. Without it, the Earth would be too cold for us."],
      list: ["The Sun's energy passes through the atmosphere and warms the Earth.", "The Earth gives out **heat**.", "**Greenhouse gases** trap some of the heat, like a blanket.", "Humans are adding more gases, so **more heat is trapped**. This is the **enhanced** greenhouse effect."] },
    { h: "How people cause it",
      table: { head: ["Activity", "Greenhouse gas"], rows: [["Burning **fossil fuels** in power stations, cars and homes", "Carbon dioxide"], ["**Cutting down forests**, as trees take in carbon dioxide", "Carbon dioxide"], ["**Cattle** and **rice** farming", "Methane"], ["**Rubbish** rotting in landfill", "Methane"]] },
      tip: "The Earth is now more than **1 °C** warmer than in the late 1800s. Scientists agree that humans are the main cause." },
    { h: "Effects around the world",
      list: ["**Sea level rises**, because ice on land melts and warm water takes up more space. Low islands such as the **Maldives** are at risk.", "**Extreme weather**: more heatwaves, heavier rain and stronger storms.", "**Droughts** in some places, so crops fail and people go hungry.", "**Animals and plants** lose their habitats. Coral reefs die when the sea gets too warm."] },
    { h: "Effects on the UK",
      table: { head: ["Problems", "Possible benefits"], rows: [["More floods in winter", "Longer growing season for farmers"], ["Hotter, drier summers and water shortages", "New crops such as grapes grow better"], ["Rising seas and faster coastal erosion", "Lower heating bills in winter"], ["Heatwaves make older people ill", "More summer tourism"]] } },
    { h: "What we can do",
      p: ["**Mitigation** means tackling the **cause**: cutting greenhouse gases. **Adaptation** means changing how we live to cope with the **effects**."],
      table: { head: ["Mitigation", "Adaptation"], rows: [["Use wind and solar power", "Build sea walls and flood barriers"], ["Plant trees", "Grow crops that need less water"], ["Drive less, and use electric cars and trains", "Build homes on stilts"], ["Make agreements such as the **Paris Agreement** (2015)", "Save and store water"]] },
      tip: "**Mitigation = stop it. Adaptation = cope with it.**" }
  ],
  cards: [
    ["Name three natural causes of climate change.", "Changes in the Earth's orbit, in the Sun's energy, and volcanic ash."],
    ["How do ice cores show past climates?", "They hold bubbles of old air."],
    ["What do greenhouse gases do?", "Trap heat in the atmosphere."],
    ["Name two greenhouse gases.", "Carbon dioxide and methane."],
    ["What is the enhanced greenhouse effect?", "Extra gases from humans trap more heat."],
    ["How does cutting down forests add to climate change?", "There are fewer trees to take in carbon dioxide."],
    ["Which gas comes from cattle and landfill?", "Methane."],
    ["Give two reasons why sea level is rising.", "Ice on land is melting, and warm water takes up more space."],
    ["What is mitigation?", "Tackling the cause: cutting greenhouse gases."],
    ["What is adaptation?", "Changing how we live to cope with the effects."],
    ["Give one possible benefit of climate change for the UK.", "Longer growing season, new crops, lower heating bills or more tourism."],
    ["What was agreed in Paris in 2015?", "Countries promised to cut greenhouse gases to limit warming."]
  ],
  quiz: [
    ["tf", "The greenhouse effect is natural, and we need it.", true, "It keeps the Earth warm enough to live on. The problem is that people are making it stronger."],
    ["Which gas is released by burning fossil fuels?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], "It is the main greenhouse gas from humans."],
    ["Which of these is a natural cause of climate change?", ["Changes in the Earth's orbit", "Driving cars", "Landfill sites", "Cattle farming"], "The orbit changes very slowly over thousands of years."],
    ["match", "Match each action to its type.", [["Plant trees", "mitigation"], ["Build sea walls", "adaptation"]], "Mitigation stops the cause. Adaptation copes with the effects."],
    ["Why does warmer water make sea level rise?", ["It takes up more space", "It gets saltier", "It makes more rain"], "This is called thermal expansion."],
    ["Which country is at risk because it is so low?", ["The Maldives", "Nepal", "Switzerland"], "Most of the land is only a metre or two above the sea."],
    ["Why do trees help?", ["They take in carbon dioxide", "They take in methane", "They cool the sea"], "They store the carbon in their wood."],
    ["What do bubbles in ice cores tell scientists?", ["What the air was like long ago", "How deep the sea is", "When volcanoes will erupt"], "The air was trapped when the snow fell."],
    ["Which is a possible benefit for UK farmers?", ["A longer growing season", "More floods", "Less water in summer"], "Some crops can also grow in new places."],
    ["Which activity releases methane?", ["Keeping cattle", "Using wind turbines", "Planting trees"], "Cattle release methane when they digest grass."],
    ["What is adaptation?", ["Coping with the effects", "Stopping the cause", "Ignoring the problem"], "For example, building homes on stilts."],
    ["About how much warmer is the Earth than in the late 1800s?", ["More than 1 °C", "More than 10 °C", "It is colder"], "It sounds small, but it changes weather all over the world."]
  ],
  words: [
    ["atmosphere", "at-mos-phere", "at, muss, feer", "The layer of gases around the Earth.", "**ph** sounds like ‘f’."],
    ["greenhouse", "green-house", "green, howss", "As in greenhouse gas: a gas that traps heat."],
    ["methane", "me-thane", "mee, thane", "A greenhouse gas from cattle and landfill."],
    ["carbon dioxide", "car-bon di-ox-ide", "kar, bun, die, ox, ide", "A greenhouse gas from burning fossil fuels."],
    ["mitigation", "mit-i-ga-tion", "mit, ih, gay, shun", "Cutting the cause of climate change."],
    ["adaptation", "ad-ap-ta-tion", "ad, ap, tay, shun", "Changing how we live to cope with the effects."],
    ["drought", "drought", "drowt", "A long time with too little rain.", "**ough** sounds like ‘ow’ here."],
    ["interglacial", "in-ter-gla-ci-al", "in, ter, glay, shee, ul", "A warm period between two cold periods.", "**inter** means between."]
  ]
});

/* ---------------------------------------------------------------- 10 */
GEO("biomes", "🌴", G2, "Ecosystems: rainforests and deserts", {
  notes: [
    { h: "Ecosystems and biomes",
      p: ["An **ecosystem** is a community of plants and animals and the place they live in. **Biotic** parts are living, such as plants. **Abiotic** parts are not living, such as soil, water and light.", "A **biome** is a very large ecosystem that covers a big part of the world."],
      tip: "Everything in an ecosystem is linked. If one part changes, the other parts change too." },
    { h: "The world's biomes",
      p: ["Climate decides where each biome is found."],
      table: { head: ["Biome", "Where", "Climate"], rows: [["**Tropical rainforest**", "Near the Equator", "Hot and wet all year"], ["**Hot desert**", "About 15° to 30° north and south", "Hot days, cold nights, very dry"], ["**Savanna**", "Between rainforest and desert", "Hot, with a wet and a dry season"], ["**Deciduous forest**", "Mild places such as the UK", "Warm summers, cool winters"], ["**Taiga** and **tundra**", "Far north", "Very cold winters"]] } },
    { h: "Layers of the rainforest",
      list: ["**Emergents** – the tallest trees, sticking out of the top.", "**Canopy** – a thick roof of leaves where most animals live.", "**Under canopy** – younger trees waiting for a gap in the light.", "**Forest floor** – dark, with rotting leaves and few plants."],
      tip: "Rainforest soil is surprisingly **poor**. Leaves rot fast in the heat and roots take the nutrients straight back up." },
    { h: "Adapting to the rainforest",
      p: ["Plants and animals are **adapted**. This means they have features that help them to survive."],
      list: ["**Drip tips** – pointed leaves let heavy rain run off.", "**Buttress roots** – big roots above the ground hold up tall trees.", "**Lianas** – climbing plants use trees to reach the light.", "**Spider monkeys** have long arms and tails to swing through the canopy."] },
    { h: "Cutting down the Amazon",
      p: ["**Deforestation** means cutting down forests. In the **Amazon**, most of the cleared land is used for **cattle ranching**."],
      table: { head: ["Causes", "Effects"], rows: [["Cattle ranching", "Animals and plants lose their homes"], ["Farming soya and other crops", "Less carbon dioxide is taken in"], ["Logging for wood", "Soil is washed away by the rain"], ["Mining, roads and dams", "Local (indigenous) people lose their land"]] },
      p2: ["It also brings **jobs** and **money**, so not everyone agrees about stopping it."] },
    { h: "Looking after the rainforest",
      p: ["**Sustainable** means meeting our needs today without spoiling things for people in the future."],
      list: ["**Selective logging** – cut only some trees and leave the rest.", "**Replanting** trees where they have been cut.", "**Ecotourism** – small-scale tourism that protects nature and helps local people.", "**National parks** where cutting is not allowed.", "Buying wood with a label (**FSC**) that shows it is sustainable."] },
    { h: "Hot deserts",
      p: ["A **desert** gets less than **250 mm** of rain a year. Days are very hot. Nights are cold, because there are no clouds to keep the heat in."],
      list: ["**Cactus** – thick stem stores water, spines instead of leaves lose less water, and wide roots catch rain.", "**Camel** – fat in its hump gives energy, wide feet don't sink in sand, and long eyelashes keep sand out."],
      p2: ["**Desertification** is when land at the edge of a desert turns to desert. Causes are drought, **overgrazing** (too many animals) and cutting trees for firewood. Planting trees helps to stop it. Example: the **Great Green Wall** in the **Sahel**, south of the Sahara."] }
  ],
  cards: [
    ["What is an ecosystem?", "A community of plants and animals and the place they live in."],
    ["What does abiotic mean?", "Not living, such as soil, water and light."],
    ["What is a biome?", "A very large ecosystem covering a big part of the world."],
    ["What is the climate of a tropical rainforest?", "Hot and wet all year."],
    ["Name the four layers of the rainforest, from the top.", "Emergents, canopy, under canopy, forest floor."],
    ["What do drip tips do?", "Let heavy rain run off leaves."],
    ["What is the main use of cleared land in the Amazon?", "Cattle ranching."],
    ["Give two effects of deforestation.", "Habitats are lost, less carbon dioxide is taken in, soil erosion, or indigenous people lose land (any two)."],
    ["What does sustainable mean?", "Meeting our needs today without spoiling things for the future."],
    ["How is a cactus adapted to the desert?", "It stores water in its stem, has spines not leaves, and wide roots."],
    ["Why are desert nights cold?", "There are no clouds to keep the heat in."],
    ["What is desertification?", "Land at the edge of a desert turning into desert."]
  ],
  quiz: [
    ["Which of these is biotic?", ["A tree", "Sunlight", "Water", "Rock"], "**Bio** means life."],
    ["Where are tropical rainforests found?", ["Near the Equator", "Near the poles", "Only in Brazil"], "It is hot and wet there all year."],
    ["Which layer do most rainforest animals live in?", ["Canopy", "Emergents", "Forest floor"], "It has the most leaves, fruit and shelter."],
    ["match", "Match each feature to its job.", [["Drip tips", "let rain run off"], ["Buttress roots", "hold up tall trees"], ["Cactus spines", "lose less water"], ["Camel's wide feet", "don't sink in sand"]], "Always link a feature to its job."],
    ["tf", "Rainforest soil is very rich in nutrients.", false, "It is poor. The nutrients are quickly taken up by the plants."],
    ["What is the biggest cause of deforestation in the Amazon?", ["Cattle ranching", "Building houses", "Tourism"], "Most of the cleared land becomes grass for cattle."],
    ["How does deforestation affect climate change?", ["Less carbon dioxide is taken in", "More oxygen is made", "It cools the Earth"], "Burning the trees also releases carbon dioxide."],
    ["What is selective logging?", ["Cutting only some trees", "Cutting every tree", "Planting one kind of tree"], "The rest of the forest is left to recover."],
    ["How much rain does a desert get in a year?", ["Less than 250 mm", "About 2000 mm", "Exactly 500 mm"], "A rainforest gets around 2000 mm or more."],
    ["What is overgrazing?", ["Too many animals eating the plants", "Too much rain", "Too many tourists"], "Bare soil then blows or washes away."],
    ["Which biome does the UK belong to?", ["Deciduous forest", "Tundra", "Savanna", "Tropical rainforest"], "Deciduous trees lose their leaves in winter."],
    ["Where is the Sahel?", ["South of the Sahara", "In the Amazon", "In Australia"], "It is at risk of desertification."]
  ],
  words: [
    ["ecosystem", "e-co-sys-tem", "ee, koh, sis, tum", "Living things and the place they live in."],
    ["biome", "bi-ome", "by, ohm", "A very large ecosystem."],
    ["emergent", "e-mer-gent", "ih, mur, junt", "A tree taller than the rest of the forest."],
    ["canopy", "can-o-py", "kan, uh, pee", "The thick roof of leaves in a forest."],
    ["deforestation", "de-for-est-a-tion", "dee, for, ist, ay, shun", "Cutting down forests.", "The word **forest** is in the middle."],
    ["sustainable", "sus-tain-a-ble", "suh, stane, uh, bul", "Can carry on without spoiling the future."],
    ["desertification", "de-sert-i-fi-ca-tion", "dih, zert, ih, fih, kay, shun", "Land turning into desert.", "**Desert** has one **s**. Dessert, the pudding, has two."],
    ["indigenous", "in-dig-e-nous", "in, dij, ih, nus", "The first people to live in a place."]
  ]
});
})();
