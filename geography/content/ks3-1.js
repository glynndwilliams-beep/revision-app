/* Geography – Year 9 (KS3) topics 1–5. The short format is explained in ../subject.js. */
(function () {
const G1 = "Skills and places", G2 = "Physical geography";

/* ---------------------------------------------------------------- 1 */
GEO("mapskills", "🗺️", G1, "Map skills and fieldwork", {
  notes: [
    { h: "Direction and scale",
      p: ["The eight **compass points** give direction. North is at the top of nearly every map.", "The **scale** tells you how distances on the map match distances on the ground."],
      list: ["On a **1:50 000** map, 2 cm on the map is 1 km on the ground.", "On a **1:25 000** map, 4 cm on the map is 1 km on the ground."],
      tip: "To measure a winding road, mark it on the edge of a piece of paper, bit by bit. Then hold the paper against the scale line." },
    { h: "Grid references",
      p: ["Maps are covered in numbered grid lines. **Eastings** go across the bottom. **Northings** go up the side.", "A **four-figure** reference gives a whole square. A **six-figure** reference gives an exact point inside the square."],
      list: ["Go **along** the bottom first, then **up** the side.", "The lines you name meet at the **bottom left** corner of the square.", "For six figures, split the square into tenths each way."],
      tip: "Remember: along the corridor, then up the stairs." },
    { h: "Showing height",
      p: ["**Relief** is the height and shape of the land. **Contour lines** join places of the same height."],
      list: ["Contours **close together** = steep slope.", "Contours **far apart** = gentle slope.", "No contours = flat land.", "A **spot height** is a dot with the exact height in metres."] },
    { h: "Symbols and types of map",
      p: ["Maps use **symbols** to save space. The **key** tells you what each symbol means."],
      table: { head: ["Type of map", "What it shows"], rows: [
        ["Ordnance Survey (OS) map", "The land in detail: roads, height, woods and buildings"], ["Political map", "Countries and their borders"],
        ["Choropleth map", "Data shown by shading: darker usually means more"], ["GIS", "Computer maps made of layers of data you can switch on and off"]] } },
    { h: "Latitude and longitude",
      p: ["**Latitude** lines go around the Earth. They tell you how far north or south you are. The **Equator** is 0°.", "**Longitude** lines go from pole to pole. They tell you how far east or west you are. The **Prime Meridian** is 0° and passes through Greenwich, London."],
      tip: "**Lat**itude lines are like the rungs of a **lad**der. You climb up and down them." },
    { h: "Doing a fieldwork enquiry", badge: "Practical",
      list: ["**Question** – decide what to find out, and write a **hypothesis** (an idea you can test).", "**Collect** – gather data safely. **Primary data** is data you collect yourself. **Secondary data** was collected by someone else.",
             "**Present** – draw maps, graphs and tables.", "**Analyse** – describe patterns and explain them.", "**Conclude** – answer the question.", "**Evaluate** – say what went wrong and how to do it better."] }
  ],
  cards: [
    ["What do contour lines join?", "Places of the same height."],
    ["Contour lines are close together. What is the slope like?", "Steep."],
    ["Which do you give first in a grid reference: along or up?", "Along (eastings), then up (northings)."],
    ["What does a four-figure grid reference give?", "A whole grid square."],
    ["What does a six-figure grid reference give?", "An exact point inside a square."],
    ["On a 1:50 000 map, how far is 2 cm on the ground?", "1 km."],
    ["What is relief?", "The height and shape of the land."],
    ["What does latitude tell you?", "How far north or south of the Equator you are."],
    ["What is the line of longitude at 0° called?", "The Prime Meridian (it passes through Greenwich)."],
    ["What is a choropleth map?", "A map that shows data by shading."],
    ["What is primary data?", "Data you collect yourself."],
    ["What is a hypothesis?", "An idea that you can test."]
  ],
  quiz: [
    ["What do contour lines show?", ["Height of the land", "Roads", "Rainfall", "Borders"], "They join places of the same height."],
    ["Contour lines are far apart. What is the land like?", ["Gently sloping", "Very steep", "A cliff"], "The closer the lines, the steeper the slope."],
    ["Which part of a grid reference comes first?", ["Eastings (along the bottom)", "Northings (up the side)", "Either one"], "Along the corridor, then up the stairs."],
    ["What does a six-figure grid reference show?", ["An exact point", "A whole square", "The height", "The scale"], "It splits the square into tenths each way."],
    ["On a 1:25 000 map, what is 4 cm on the ground?", ["1 km", "4 km", "25 km", "100 m"], "4 × 25 000 cm = 100 000 cm = 1 km."],
    ["match", "Match each word to its meaning.", [["Scale", "map distance and real distance"], ["Key", "what symbols mean"], ["Relief", "height and shape of land"], ["Spot height", "exact height of a point"]], "These words come up in every map question."],
    ["tf", "Lines of longitude run from the North Pole to the South Pole.", true, "Lines of latitude go around the Earth instead."],
    ["What is the line of latitude at 0° called?", ["The Equator", "The Prime Meridian", "The Tropic of Cancer"], "It is halfway between the poles."],
    ["Which direction is opposite to north-east?", ["South-west", "South-east", "North-west", "West"], "Opposite points are straight across the compass."],
    ["Which of these is primary data?", ["Your own traffic count", "A census website", "A newspaper report"], "Primary data is data you collect yourself."],
    ["What does GIS use to show information?", ["Layers of data on a computer map", "Only paper maps", "Compasses"], "You can switch the layers on and off."],
    ["What happens in the evaluation of an enquiry?", ["You say how it could be better", "You collect data", "You pick the question"], "Think about problems with your method."]
  ],
  words: [
    ["contour", "con-tour", "kon, tor", "A line on a map joining places of the same height."],
    ["relief", "re-lief", "ree, leef", "The height and shape of the land.", "**i** before **e**: rel**ie**f."],
    ["latitude", "lat-i-tude", "lat, ih, tyood", "How far north or south a place is."],
    ["longitude", "lon-gi-tude", "lon, jih, tyood", "How far east or west a place is."],
    ["easting", "east-ing", "east, ing", "A grid line numbered along the bottom of a map."],
    ["northing", "north-ing", "north, ing", "A grid line numbered up the side of a map."],
    ["hypothesis", "hy-poth-e-sis", "hi, poth, uh, sis", "An idea that you can test.", "**hy** sounds like ‘high’."],
    ["choropleth", "chor-o-pleth", "kor, oh, pleth", "A map that shows data by shading.", "**ch** sounds like ‘k’."]
  ]
});

/* ---------------------------------------------------------------- 2 */
GEO("world", "🌍", G1, "World places: Africa and Asia", {
  notes: [
    { h: "Continents and oceans",
      p: ["There are **seven continents**: Africa, Antarctica, Asia, Europe, North America, Oceania and South America.", "There are **five oceans**: Arctic, Atlantic, Indian, Pacific and Southern. The **Pacific** is the largest."],
      tip: "**Asia** is the largest continent and has the most people. Oceania includes Australia." },
    { h: "Africa",
      p: ["Africa is a **continent**, not a country. It has **54 countries**, and they are very different from each other."],
      list: ["The **Sahara** in the north is the world's largest hot desert.", "There is **tropical rainforest** near the Equator, for example in the Congo Basin.", "Between them is **savanna**: grassland with a wet season and a dry season.",
             "Africa has the **youngest population** of any continent, and it is growing fast.", "Some countries are still poor. Others, such as **Nigeria** and **Kenya**, have fast-growing cities and businesses."] },
    { h: "The Middle East",
      p: ["The Middle East is where Asia, Africa and Europe meet. Much of it is **hot desert**."],
      list: ["It has huge amounts of **oil and gas**. Selling them has made some countries very rich.", "**Water** is scarce. Some countries take the salt out of sea water. This is called **desalination**.", "Cities such as **Dubai** have grown very fast. Dubai now also earns money from tourism and business."] },
    { h: "Russia",
      p: ["Russia is the **largest country** in the world. It is in both Europe and Asia, and crosses **11 time zones**."],
      list: ["Most people live in the **west**, where it is warmer and the farmland is better.", "The far north is **tundra**: cold, treeless land with **permafrost** (ground that stays frozen).", "South of the tundra is a huge conifer forest called the **taiga**.", "Russia has lots of oil, gas and metals, but many are in cold places that are hard to reach."] },
    { h: "India",
      p: ["India has **more people than any other country**: over 1.4 billion. It passed China in 2023."],
      list: ["The **Himalayas** are in the north. Big rivers such as the **Ganges** flow from them.", "The **monsoon** brings heavy rain from about June to September. Farmers need it, but it can cause floods.", "India's economy is growing fast, with computer services, factories and films. But many people are still poor."] },
    { h: "China",
      p: ["China also has over 1.4 billion people, but its population has now started to **fall**."],
      list: ["Most people live in the **east**, on flat land near rivers and the coast.", "Few people live in the **west**, where there are high mountains and deserts.", "China makes more goods than any other country. Factories brought jobs and money, but also **air pollution**."] }
  ],
  cards: [
    ["How many continents are there?", "Seven."],
    ["Which is the largest ocean?", "The Pacific."],
    ["How many countries are in Africa?", "54."],
    ["What is savanna?", "Grassland with a wet season and a dry season."],
    ["Which is the largest hot desert in the world?", "The Sahara."],
    ["What is desalination?", "Taking the salt out of sea water to make fresh water."],
    ["Which country is the largest in the world?", "Russia."],
    ["What is permafrost?", "Ground that stays frozen all year."],
    ["Why do most Russians live in the west?", "It is warmer and the farmland is better."],
    ["Which country has the most people?", "India (since 2023)."],
    ["What is the monsoon?", "A season of heavy rain, about June to September in India."],
    ["Where do most people in China live?", "In the east, on flat land near rivers and the coast."]
  ],
  quiz: [
    ["Which is the largest continent?", ["Asia", "Africa", "Europe", "North America"], "Asia also has the most people."],
    ["tf", "Africa is a country.", false, "It is a continent with 54 countries."],
    ["match", "Match each place to a fact.", [["Russia", "11 time zones"], ["India", "most people"], ["Sahara", "largest hot desert"], ["Dubai", "fast-growing desert city"]], "Learn one strong fact for each place."],
    ["What made some Middle East countries very rich?", ["Oil and gas", "Rice", "Timber", "Coal"], "They sell it to other countries."],
    ["Why do some Middle East countries use desalination?", ["They have little fresh water", "They have too much rain", "To make salt for food"], "Much of the region is hot desert."],
    ["What is permafrost?", ["Ground that stays frozen", "A heavy snowfall", "A type of tree", "A glacier"], "It is found in the tundra, such as northern Russia."],
    ["Where do most people in Russia live?", ["In the west", "In the far north", "In the east"], "It is warmer there, with better farmland."],
    ["When does the monsoon bring heavy rain to India?", ["June to September", "December to February", "All year"], "Farmers depend on this rain."],
    ["Which mountains are in the north of India?", ["The Himalayas", "The Andes", "The Alps", "The Urals"], "The Ganges flows from them."],
    ["Why do few people live in western China?", ["It has high mountains and deserts", "It has too many factories", "It floods every year"], "The east is flatter and wetter."],
    ["What is savanna?", ["Grassland with wet and dry seasons", "Thick rainforest", "Frozen land", "Bare rock"], "It lies between the desert and the rainforest."],
    ["tf", "India has more people than China.", true, "India passed China in 2023."]
  ],
  words: [
    ["continent", "con-ti-nent", "kon, tih, nent", "One of the seven very large areas of land."],
    ["savanna", "sa-van-na", "suh, van, uh", "Grassland with a wet and a dry season."],
    ["permafrost", "per-ma-frost", "per, muh, frost", "Ground that stays frozen all year.", "**perma**nent **frost**."],
    ["monsoon", "mon-soon", "mon, soon", "A season of very heavy rain."],
    ["desalination", "de-sal-i-na-tion", "dee, sal, ih, nay, shun", "Taking salt out of sea water.", "**sal** means salt."],
    ["Himalayas", "Him-a-lay-as", "him, uh, lay, uz", "The highest mountains in the world."],
    ["tundra", "tun-dra", "tun, druh", "Cold, treeless land in the far north."],
    ["Mediterranean", "Med-i-ter-ra-ne-an", "med, ih, tuh, ray, nee, un", "The sea between Europe and Africa.", "**terra** means land: the sea in the middle of the land."]
  ]
});

/* ---------------------------------------------------------------- 3 */
GEO("tectonics", "🌋", G2, "Earthquakes and volcanoes", {
  notes: [
    { h: "Inside the Earth",
      p: ["The Earth is made of layers, a bit like an egg."],
      table: { head: ["Layer", "What it is like"], rows: [
        ["**Crust**", "Thin, solid rock. We live on it."], ["**Mantle**", "The thickest layer. Hot rock that flows very slowly."],
        ["**Outer core**", "Liquid metal"], ["**Inner core**", "Solid metal, and the hottest part"]] } },
    { h: "Plates on the move",
      p: ["The crust and the top of the mantle are broken into huge pieces called **tectonic plates**. They move a few centimetres a year.", "Heat inside the Earth makes the mantle flow slowly (**convection currents**). Heavy plate edges also sink and pull the rest of the plate along (**slab pull**)."],
      tip: "There are two kinds of crust. **Oceanic** crust is thin and dense (heavy). **Continental** crust is thicker and less dense." },
    { h: "Plate boundaries",
      p: ["Most earthquakes and volcanoes happen at **plate boundaries**, where two plates meet."],
      table: { head: ["Boundary", "How plates move", "What happens"], rows: [
        ["**Constructive**", "Apart", "Magma rises to fill the gap. Volcanoes and small earthquakes. Example: Iceland"],
        ["**Destructive**", "Together. Oceanic crust sinks under continental crust", "Violent volcanoes and strong earthquakes. Example: the Andes"],
        ["**Collision**", "Together. Both are continental, so neither sinks", "Fold mountains and strong earthquakes. Example: the Himalayas"],
        ["**Conservative**", "Slide past each other", "Strong earthquakes, no volcanoes. Example: San Andreas Fault, USA"]] } },
    { h: "Earthquakes",
      p: ["Plates get stuck, and **pressure** builds up. When they suddenly slip, the energy is released as **seismic waves**."],
      list: ["The **focus** is where the earthquake starts, underground.", "The **epicentre** is the point on the surface straight above the focus.", "A **seismometer** records the shaking. The **moment magnitude scale** gives its size.", "An earthquake under the sea can cause a **tsunami**: a set of huge waves."] },
    { h: "Volcanoes",
      p: ["Molten rock is called **magma** underground and **lava** when it reaches the surface."],
      table: { head: ["Type", "Shape", "Eruption"], rows: [
        ["**Composite** volcano", "Tall and steep, with layers of ash and lava", "Violent. Sticky lava traps gas"],
        ["**Shield** volcano", "Wide with gentle slopes", "Gentle. Runny lava flows a long way"]] },
      tip: "Dangers include lava flows, falling ash, hot fast clouds of gas and ash (**pyroclastic flows**) and mudflows." },
    { h: "Two earthquakes compared",
      table: { head: ["", "Haiti, 2010", "Christchurch, New Zealand, 2011"], rows: [
        ["Magnitude", "7.0", "6.2"], ["Deaths", "More than 100,000", "185"], ["Wealth", "Very poor country", "Rich country"], ["Buildings", "Many badly built", "Built to strict rules"], ["Help", "Slow. Needed aid from other countries", "Fast. Well-trained rescue teams"]] },
      tip: "Haiti's earthquake was bigger, but **poverty** is a main reason why so many more people died." },
    { h: "Living with the danger",
      p: ["People live near volcanoes because the **soil is fertile**, there are **tourists**, and hot rocks give **geothermal energy**. Many also have family and jobs there."],
      list: ["**Predict** – scientists watch volcanoes for gas, bulges and small earthquakes. Earthquakes can't be predicted.", "**Protect** – build strong, flexible buildings.", "**Plan** – practise drills and keep emergency kits."] }
  ],
  cards: [
    ["Name the four layers of the Earth, from the outside in.", "Crust, mantle, outer core, inner core."],
    ["What is a tectonic plate?", "A huge piece of the Earth's crust and upper mantle that moves slowly."],
    ["What happens at a constructive boundary?", "Plates move apart and magma rises to fill the gap."],
    ["What happens at a destructive boundary?", "Oceanic crust sinks under continental crust."],
    ["Why are there no volcanoes at a conservative boundary?", "The plates slide past each other, so no crust melts and no magma rises."],
    ["What is the focus of an earthquake?", "The place underground where it starts."],
    ["What is the epicentre?", "The point on the surface straight above the focus."],
    ["What is the difference between magma and lava?", "Magma is molten rock underground. Lava is on the surface."],
    ["Describe a shield volcano.", "Wide with gentle slopes, made by runny lava."],
    ["Describe a composite volcano.", "Tall and steep, made of layers of ash and lava. Erupts violently."],
    ["Why did more people die in Haiti (2010) than in Christchurch (2011)?", "Haiti was much poorer, with badly built buildings and slow rescue."],
    ["Give two reasons why people live near volcanoes.", "Fertile soil, tourism, geothermal energy, or family and jobs (any two)."]
  ],
  quiz: [
    ["Which layer of the Earth do we live on?", ["Crust", "Mantle", "Outer core", "Inner core"], "It is a thin layer of solid rock."],
    ["match", "Match each boundary to how its plates move.", [["Constructive", "apart"], ["Destructive", "one sinks under the other"], ["Collision", "continents crash together"], ["Conservative", "slide past each other"]], "Con**serve** means keep: no crust is made or destroyed."],
    ["Which boundary has earthquakes but no volcanoes?", ["Conservative", "Constructive", "Destructive"], "No magma rises when plates slide past each other."],
    ["Where does an earthquake start?", ["At the focus", "At the epicentre", "In the inner core"], "The epicentre is on the surface above it."],
    ["What is molten rock called when it reaches the surface?", ["Lava", "Magma", "Mantle", "Ash"], "It is magma while it is underground."],
    ["Which volcano is wide with gentle slopes?", ["Shield", "Composite", "Neither"], "Runny lava spreads out before it cools."],
    ["What causes a tsunami?", ["An earthquake under the sea", "Strong winds", "High tides", "Heavy rain"], "The sea floor moves and pushes up the water."],
    ["tf", "Scientists can say exactly when an earthquake will happen.", false, "Earthquakes can't be predicted, so people have to plan and protect."],
    ["Why does the oceanic plate sink at a destructive boundary?", ["It is denser", "It is thicker", "It is hotter"], "Dense means heavy for its size."],
    ["How were the Himalayas made?", ["Two continents pushed together", "A volcano erupted", "Plates moved apart"], "The land crumpled up into fold mountains."],
    ["What was a main reason for the high number of deaths in Haiti?", ["Poverty and weak buildings", "It was the strongest earthquake ever", "It was under the sea"], "Christchurch had strict building rules, so fewer people died."],
    ["How fast do plates move?", ["A few centimetres a year", "A few metres a day", "A kilometre a year"], "About as fast as your fingernails grow."]
  ],
  words: [
    ["tectonic", "tec-ton-ic", "tek, ton, ik", "To do with the moving plates of the Earth."],
    ["constructive", "con-struc-tive", "kon, struk, tiv", "A boundary where plates move apart and new crust is made.", "**Construct** means build."],
    ["destructive", "de-struc-tive", "duh, struk, tiv", "A boundary where one plate sinks and is destroyed."],
    ["conservative", "con-ser-va-tive", "kon, sur, vuh, tiv", "A boundary where plates slide past each other."],
    ["epicentre", "ep-i-cen-tre", "ep, ih, sen, ter", "The point on the surface above the focus.", "Ends in **tre**, like centre."],
    ["magma", "mag-ma", "mag, muh", "Molten rock underground."],
    ["seismometer", "seis-mom-e-ter", "size, mom, ih, ter", "A machine that records earthquakes.", "**seis** sounds like ‘size’."],
    ["tsunami", "tsu-na-mi", "soo, nah, mee", "Huge waves caused by an earthquake under the sea.", "The **t** is silent."]
  ]
});

/* ---------------------------------------------------------------- 4 */
GEO("rocks", "🪨", G2, "Rocks, weathering and soil", {
  notes: [
    { h: "Three types of rock",
      table: { head: ["Type", "How it forms", "Examples"], rows: [
        ["**Igneous**", "Molten rock cools and goes solid. It has crystals", "Granite, basalt"],
        ["**Sedimentary**", "Layers of sediment are squashed and stuck together. It may have fossils", "Limestone, chalk, sandstone, clay"],
        ["**Metamorphic**", "Other rocks are changed by heat and pressure", "Marble (from limestone), slate (from mudstone or shale)"]] } },
    { h: "Hard and soft, wet and dry",
      p: ["Rocks affect the shape of the land. **Hard** rock wears away slowly, so it makes hills, cliffs and mountains. **Soft** rock wears away quickly, so it makes low land and valleys."],
      list: ["**Permeable** rock lets water pass through it, such as chalk.", "**Impermeable** rock does not let water through, such as granite and clay. So there are more rivers and lakes on the surface."] },
    { h: "The rock cycle",
      p: ["Over millions of years, rocks change from one type to another. This is the **rock cycle**.", "Rock is broken into **sediment**. Sediment is squashed into **sedimentary** rock. Heat and pressure make it **metamorphic**. If it melts and cools, it becomes **igneous**."] },
    { h: "Weathering",
      p: ["**Weathering** is the breaking up of rock where it is. The pieces are not carried away."],
      table: { head: ["Type", "How it works"], rows: [
        ["**Physical** (freeze–thaw)", "Water gets into a crack and freezes. Ice takes up more space, so it pushes the crack wider. This repeats until the rock breaks"],
        ["**Chemical**", "Rain is slightly acidic. It slowly dissolves rocks such as limestone and chalk"],
        ["**Biological**", "Plant roots grow into cracks. Animals burrow and break up the rock"]] },
      tip: "**Weathering** breaks rock up in place. **Erosion** wears it away and moves it, by rivers, waves, ice or wind." },
    { h: "Soil",
      p: ["Soil is a mixture of **tiny pieces of rock**, **humus** (rotted plants and animals), **water** and **air**. It takes hundreds of years to form."],
      list: ["**Topsoil** – dark, full of humus. Most roots grow here.", "**Subsoil** – paler, with more stones and less humus.", "**Bedrock** – the solid rock underneath."],
      tip: "**Soil erosion** is when wind or rain carries soil away. Planting trees and hedges helps to hold it in place." },
    { h: "Geological time",
      p: ["The Earth is about **4.6 billion years** old. Geologists split this time into eras and periods, using rocks and **fossils**."],
      list: ["Dinosaurs died out about **66 million** years ago.", "The last ice age ended about **11,700** years ago.", "In layers of sedimentary rock, the **oldest** layer is normally at the **bottom**."] }
  ],
  cards: [
    ["How does igneous rock form?", "Molten rock cools and goes solid."],
    ["How does sedimentary rock form?", "Layers of sediment are squashed and stuck together."],
    ["How does metamorphic rock form?", "Heat and pressure change other rocks."],
    ["Give an example of each rock type.", "Igneous: granite. Sedimentary: limestone. Metamorphic: marble."],
    ["What does permeable mean?", "It lets water pass through."],
    ["What is weathering?", "The breaking up of rock where it is."],
    ["What is the difference between weathering and erosion?", "Weathering breaks rock in place. Erosion wears it away and moves it."],
    ["How does freeze–thaw weathering work?", "Water freezes in a crack, takes up more space and pushes it wider, again and again."],
    ["Which kind of rock is dissolved by acidic rain?", "Limestone (and chalk)."],
    ["What is humus?", "Rotted plants and animals in the soil."],
    ["How old is the Earth?", "About 4.6 billion years."],
    ["Which layer of sedimentary rock is normally the oldest?", "The one at the bottom."]
  ],
  quiz: [
    ["Which type of rock forms when molten rock cools?", ["Igneous", "Sedimentary", "Metamorphic"], "Granite and basalt are igneous."],
    ["Which type of rock may contain fossils?", ["Sedimentary", "Igneous", "Metamorphic"], "Dead animals and plants get buried in the layers."],
    ["match", "Match each rock to its type.", [["Granite", "igneous"], ["Chalk", "sedimentary"], ["Marble", "metamorphic"]], "Marble is limestone that has been changed."],
    ["tf", "Weathering carries rock away.", false, "That is erosion. Weathering breaks rock up in place."],
    ["Why does freezing water crack rock?", ["Ice takes up more space than water", "Ice is heavier than water", "Ice is acidic"], "It pushes the crack wider each time."],
    ["Tree roots growing in a crack is an example of which weathering?", ["Biological", "Chemical", "Physical"], "**Bio** means life."],
    ["What does acidic rain do to limestone?", ["Slowly dissolves it", "Freezes it", "Makes it harder"], "This is chemical weathering."],
    ["What does impermeable mean?", ["Does not let water through", "Lets water through", "Very soft"], "Clay and granite are impermeable."],
    ["Which layer of soil has the most humus?", ["Topsoil", "Subsoil", "Bedrock"], "That is why it is dark and good for plants."],
    ["What can stop soil erosion?", ["Planting trees and hedges", "Removing all the plants", "Ploughing down the slope"], "Roots hold the soil and leaves slow the wind and rain."],
    ["What two things change rock into metamorphic rock?", ["Heat and pressure", "Wind and rain", "Water and air"], "This happens deep underground."],
    ["About how old is the Earth?", ["4.6 billion years", "66 million years", "11,700 years"], "66 million years ago is when dinosaurs died out."]
  ],
  words: [
    ["igneous", "ig-ne-ous", "ig, nee, us", "Rock made when molten rock cools.", "From the Latin for fire, like **ign**ite."],
    ["sedimentary", "sed-i-men-ta-ry", "sed, ih, men, tuh, ree", "Rock made from layers of sediment."],
    ["metamorphic", "met-a-mor-phic", "met, uh, mor, fik", "Rock changed by heat and pressure.", "**ph** sounds like ‘f’."],
    ["weathering", "wea-ther-ing", "weh, ther, ing", "Rock breaking up where it is.", "It has the word **weather** in it."],
    ["erosion", "e-ro-sion", "ih, roh, zhun", "Rock or soil being worn away and moved."],
    ["permeable", "per-me-a-ble", "per, mee, uh, bul", "Lets water pass through."],
    ["humus", "hu-mus", "hyoo, mus", "Rotted plants and animals in soil."],
    ["granite", "gran-ite", "gran, it", "A hard igneous rock.", "Ends in **ite**, but sounds like ‘it’."]
  ]
});

/* ---------------------------------------------------------------- 5 */
GEO("rivers", "🏞️", G2, "Rivers and flooding", {
  notes: [
    { h: "The water cycle",
      p: ["Water moves round and round between the sea, the air and the land. No water is added or lost."],
      list: ["**Evaporation** – the Sun heats water and turns it into water vapour.", "**Transpiration** – plants give out water vapour from their leaves.", "**Condensation** – water vapour cools and turns into cloud droplets.", "**Precipitation** – rain, snow, sleet or hail falls.",
             "**Infiltration** – water soaks into the soil.", "**Surface run-off** – water flows over the land."] },
    { h: "The drainage basin",
      p: ["A **drainage basin** is all the land that is drained by one river."],
      table: { head: ["Word", "Meaning"], rows: [["**Source**", "Where a river starts"], ["**Tributary**", "A small river that joins a bigger one"], ["**Confluence**", "Where two rivers join"], ["**Watershed**", "The high land around the edge of the basin"], ["**Mouth**", "Where a river meets the sea or a lake"]] } },
    { h: "What rivers do",
      p: ["Rivers **erode** (wear away), **transport** (carry) and **deposit** (drop) material. The material is called the river's **load**."],
      list: ["**Hydraulic action** – the force of the water breaks bits off the banks and bed.", "**Abrasion** – rocks carried by the river scrape the bed and banks.", "**Attrition** – rocks knock together and get smaller and rounder.", "**Solution** – the water dissolves some rocks."],
      p2: ["Rivers **deposit** their load when they slow down and lose energy."] },
    { h: "The upper course",
      p: ["Near the source, the land is steep and high. The river cuts **downwards**, so it makes a narrow, steep **V-shaped valley**.", "A **waterfall** forms where hard rock lies on top of soft rock:"],
      list: ["The river wears away the **soft rock** faster, making a step.", "The hard rock is **undercut** and sticks out as an overhang.", "The overhang **collapses**.", "This happens again and again. The waterfall moves back and leaves a steep **gorge**."] },
    { h: "The middle and lower course",
      p: ["Lower down, the land is flatter. The river cuts **sideways**, so the valley gets wider.", "A **meander** is a bend in a river. Water flows **fastest on the outside** of the bend, so it erodes a steep **river cliff**. It flows **slowest on the inside**, so it drops sand and stones to make a **slip-off slope**."],
      list: ["If the neck of a meander gets very narrow, the river can cut through it. The old bend is left as an **oxbow lake**.", "The **floodplain** is the flat land beside the river. Floods leave fine mud called **silt**, which makes the soil fertile."] },
    { h: "Why rivers flood",
      p: ["A river **floods** when there is too much water for its channel, and it spills over its banks."],
      table: { head: ["Physical causes", "Human causes"], rows: [["Heavy or long-lasting rain", "Cutting down trees, so less rain is caught by leaves"], ["Steep slopes, so water runs off fast", "Building towns. Concrete and drains send water to the river quickly"], ["Impermeable rock, or soil that is already full of water", "Building on the floodplain, so more homes are at risk"]] } },
    { h: "Flood example and defences",
      p: ["**Boscastle, Cornwall, August 2004.** About 200 mm of rain fell in a few hours on steep land. The valley is narrow and the soil was already wet. Cars and buildings were washed away. Around 100 people were rescued by helicopter, and nobody died."],
      table: { head: ["Hard engineering (building things)", "Soft engineering (working with nature)"], rows: [["**Dams** hold water back. They work well but cost a lot and flood land", "**Planting trees** slows the water. Cheap, but takes years"], ["**Embankments** raise the river banks", "**Flood warnings** give people time to leave"], ["**Straightening** the river moves water away faster, but can cause floods downstream", "**Floodplain zoning** stops building where it floods"]] } }
  ],
  cards: [
    ["What is evaporation?", "Water is heated and turns into water vapour."],
    ["What is precipitation?", "Rain, snow, sleet or hail."],
    ["What is a drainage basin?", "All the land drained by one river."],
    ["What is a tributary?", "A small river that joins a bigger one."],
    ["What is abrasion?", "Rocks carried by the river scrape the bed and banks."],
    ["What is attrition?", "Rocks knock together and get smaller and rounder."],
    ["When does a river deposit its load?", "When it slows down and loses energy."],
    ["Where does a waterfall form?", "Where hard rock lies on top of soft rock."],
    ["Where is the water fastest in a meander?", "On the outside of the bend."],
    ["What is an oxbow lake?", "An old river bend that has been cut off."],
    ["How can building a town cause floods?", "Concrete and drains stop water soaking in, so it reaches the river quickly."],
    ["Give one hard and one soft way to manage floods.", "Hard: dam or embankment. Soft: planting trees, warnings or floodplain zoning."]
  ],
  quiz: [
    ["What is it called when water vapour turns into cloud droplets?", ["Condensation", "Evaporation", "Infiltration", "Precipitation"], "It happens when the air cools."],
    ["match", "Match each river word to its meaning.", [["Source", "where a river starts"], ["Mouth", "where it meets the sea"], ["Confluence", "where two rivers join"], ["Watershed", "high land round the basin"]], "These five or six words are often tested."],
    ["Rocks in the river scrape the bed. What is this called?", ["Abrasion", "Attrition", "Solution"], "In **attrition** the rocks hit each other."],
    ["What shape is a valley in the upper course?", ["V-shaped", "U-shaped", "Flat"], "The river cuts downwards. U-shaped valleys are made by glaciers."],
    ["What happens to a waterfall over a long time?", ["It moves back and leaves a gorge", "It moves towards the sea", "It gets wider and turns into a lake"], "The overhang keeps collapsing."],
    ["Where is a river cliff found?", ["On the outside of a meander", "On the inside of a meander", "At the source"], "The fastest water erodes the outside."],
    ["tf", "Water flows fastest on the outside of a bend.", true, "The fast water erodes a river cliff. Material is dropped on the inside, where it is slow."],
    ["Why does cutting down trees make floods more likely?", ["Less rain is caught by leaves, so more reaches the river", "It makes more rain", "Tree roots block the river"], "Leaves catching rain is called interception."],
    ["What is silt?", ["Fine mud left by a river", "Hard rock", "A type of dam"], "It makes the floodplain good for farming."],
    ["Which of these is soft engineering?", ["Planting trees", "Building a dam", "Straightening the river", "Building an embankment"], "Soft engineering works with nature."],
    ["What was one cause of the Boscastle flood in 2004?", ["Very heavy rain on steep land", "A broken dam", "A tsunami", "Melting ice"], "Around 200 mm fell in a few hours."],
    ["When does a river deposit material?", ["When it slows down", "When it speeds up", "Only when it floods"], "It no longer has enough energy to carry its load."]
  ],
  words: [
    ["precipitation", "pre-cip-i-ta-tion", "pruh, sip, ih, tay, shun", "Rain, snow, sleet or hail."],
    ["evaporation", "e-vap-o-ra-tion", "ih, vap, or, ay, shun", "Liquid water turning into vapour."],
    ["condensation", "con-den-sa-tion", "kon, den, say, shun", "Water vapour cooling into droplets."],
    ["tributary", "trib-u-ta-ry", "trib, yoo, tuh, ree", "A small river that joins a bigger one."],
    ["meander", "me-an-der", "mee, an, der", "A bend in a river."],
    ["abrasion", "a-bra-sion", "uh, bray, zhun", "Rocks scraping and wearing away the land."],
    ["attrition", "at-tri-tion", "uh, trish, un", "Rocks knocking together and getting smaller.", "Double **t** near the start."],
    ["floodplain", "flood-plain", "flud, plane", "The flat land beside a river.", "It is **plain** (flat land), not plane."]
  ]
});
})();
