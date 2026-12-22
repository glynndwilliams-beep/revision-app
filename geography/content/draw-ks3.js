/* Geography – Year 9 (KS3): pictures to draw and label on paper (guided sessions and the Make notes tab).
   draw(topic id, [[diagram, title, what to draw, labels, other words to hide], ...]), best picture first.
   Labels must match the words in the diagram exactly. A label split over two lines is a list. "What to draw" must not give the labels away. */
(function (secs) {
const draw = (id, list) => { const s = secs.find(x => x.id === id); if (s) s.draw = list.map(([d, t, how, labels, off]) => ({ d, t, how, labels, off })); };

draw('mapskills', [
  ['nd_mapskills_2', 'Contour lines and a hill', 'Draw a hill from above, using rings. Put the rings close together on one side and far apart on the other. Then draw the same hill from the side underneath.',
    ['steep', 'gentle']],
  ['nd_mapskills_4', 'Lines around the globe', 'Draw two circles. On one, draw lines that go across, with a thick line in the middle. On the other, draw lines from top to bottom.',
    ['latitude', 'longitude', 'Equator 0°', 'Prime Meridian 0°']]
]);
draw('world', [
  ['nd_world_0', 'The seven continents', 'Draw a very simple map of the world. Rough blobs are fine! Add a dashed line across the middle.',
    [['North', 'America'], ['South', 'America'], 'Europe', 'Africa', 'Asia', 'Oceania', 'Antarctica', 'Equator']],
  ['nd_world_1', 'Africa from north to south', 'Draw a simple outline of Africa. Shade three areas in different colours. Add a dashed line across the middle.',
    ['Sahara', 'savanna', 'rainforest', 'Equator']]
]);
draw('tectonics', [
  ['nd_tectonics_0', 'Inside the Earth', 'Draw a circle with three more circles inside it. Make the outside layer very thin.',
    ['crust', 'mantle', 'outer core', 'inner core']],
  ['nd_tectonics_3', 'An earthquake', 'Draw a line for the ground, with a slanting crack going down from it. Draw a dot on the crack, with rings around it. Draw another dot straight above it on the ground.',
    ['epicentre', 'focus', 'seismic waves', 'fault']]
]);
draw('rocks', [
  ['nd_rocks_2', 'The rock cycle', 'Draw four boxes in a square. Join them with arrows that go round. Write what happens beside each arrow.',
    ['sediment', 'sedimentary', 'metamorphic', 'igneous']],
  ['nd_rocks_4', 'Layers in soil', 'Draw a tall box and split it into three layers. Draw grass on top, with roots going down. Add some stones.',
    ['topsoil', 'subsoil', 'bedrock']]
]);
draw('rivers', [
  ['nd_rivers_0', 'The water cycle', 'Draw the sea on the left and a mountain on the right. Add the Sun, two clouds and a river. Then add arrows to show how the water moves.',
    ['evaporation', 'condensation', 'precipitation', 'surface run-off', 'infiltration']],
  ['nd_rivers_3', 'How a waterfall forms', 'Draw a layer of rock on top with another layer under it. Cut the lower layer back so that the top one sticks out. Draw water falling over the edge into deep water.',
    ['hard rock', 'soft rock', 'overhang', 'plunge pool']]
]);
draw('coasts', [
  ['nd_coasts_3', 'From crack to stump', 'Draw a cliff sticking out into the sea. Draw the five stages in order, from a thin line in the rock to a small lump of rock in the sea.',
    ['crack', 'cave', 'arch', 'stack', 'stump']],
  ['nd_coasts_4', 'Longshore drift', 'Draw a beach from above, with the sea below it. Draw arrows that go up the beach at a slant and then straight back down. Do this three times.',
    ['swash', 'backwash', 'wind', 'sand moves']]
]);
draw('glaciers', [
  ['nd_glaciers_2', 'Shapes made by ice', 'Draw a mountain with a pointed top and sharp edges. Draw a hollow in its side with a small lake in it.',
    ['pyramidal peak', 'arête', 'corrie', 'tarn']],
  ['nd_glaciers_3', 'A valley before and after ice', 'Draw a narrow valley. Next to it, draw the same valley after a glacier has gone. Show a long lake, and a small valley high up on one side.',
    ['V-shaped valley', 'U-shaped valley', ['hanging', 'valley'], 'ribbon lake']]
]);
draw('weather', [
  ['nd_weather_2', 'Relief rain', 'Draw the sea, then a tall hill. Draw an arrow going up one side and down the other. Put a cloud with rain above the hill. Number the steps.',
    ['1 rises', '2 cools', '3 condenses', '4 rain', 'rain shadow']],
  ['nd_weather_6', 'A tropical storm', 'Draw the sea along the bottom. Draw two big towers of cloud with a gap between them. Add rain, and arrows to show the air going up.',
    ['eye', 'eye wall', 'warm sea']]
]);
draw('climate', [
  ['nd_climate_1', 'The greenhouse effect', 'Draw the ground as a curve, with another curve above it. Draw the Sun. Add one arrow coming down, one that goes up and bounces back, and one that gets out.',
    ['greenhouse gases', ['heat', 'trapped'], ['some heat', 'escapes'], ['energy from', 'the Sun'], 'Earth']],
  ['nd_climate_5', 'Two ways to act', 'Split your page in two. On the left, draw two things that cut greenhouse gases. On the right, draw two things that keep people safe.',
    ['mitigation', 'adaptation', 'wind power', 'plant trees', 'sea wall', 'stilts']]
]);
draw('biomes', [
  ['nd_biomes_2', 'Layers of the rainforest', 'Draw some very tall trees, then lots of trees close together below them, then short trees underneath. Draw a line for the ground. Split the picture with dashed lines.',
    ['emergents', 'canopy', 'under canopy', 'forest floor']],
  ['nd_biomes_6', 'How a cactus is adapted', 'Draw a cactus in the sand. Show what is under the ground too.',
    ['spines', 'thick stem', 'wide roots']]
]);
draw('population', [
  ['nd_population_2', 'The demographic transition model', 'Draw a graph with five stages along the bottom. Start two lines together at the top. Make one fall early and the other fall later. Add a dashed line that rises.',
    ['birth rate', 'death rate', 'population']],
  ['nd_population_3', 'Two population pyramids', 'Draw two graphs made of bars, with a line down the middle of each. Make one like a triangle. Make the other narrow at the bottom.',
    ['wide base', 'narrow base', 'males', 'females']]
]);
draw('cities', [
  ['nd_cities_2', 'Zones in a UK city', 'Draw four circles, one inside the other, like a target.',
    ['CBD', 'inner city', 'suburbs', 'rural–urban fringe']],
  ['nd_cities_0', 'Settlements in size order', 'Draw a pyramid with five layers. Put the most common kind at the bottom.',
    ['hamlet', 'village', 'town', 'city', 'conurbation']]
]);
draw('development', [
  ['nd_development_4', 'Trade between two countries', 'Draw two boxes for two countries, one poor and one rich. Draw a thin arrow one way and a thick arrow the other way. Write what is sold on each arrow.',
    ['primary products', 'manufactured goods']],
  ['nd_development_1', 'How the HDI is made', 'Draw three boxes with arrows going into one box. Then draw a scale from 0 to 1.',
    ['income', 'life expectancy', 'education', 'HDI']]
]);
draw('economy', [
  ['nd_economy_0', 'Four types of job', 'Draw four small pictures about a wooden chair: getting the wood, making the chair, selling it, and planning it on a computer.',
    ['primary', 'secondary', 'tertiary', 'quaternary']],
  ['nd_economy_3', 'A connected world', 'Draw a globe in the middle. Draw four arrows going to it, for four things that move around the world.',
    ['goods', 'money', 'people', 'ideas']]
]);
draw('resources', [
  ['nd_resources_2', 'Hydroelectric power', 'Draw a thick wall with a lake behind it. Draw a pipe going down through the wall to a small building with two machines in it.',
    ['reservoir', 'dam', 'turbine', 'generator']],
  ['nd_resources_0', 'Two groups of resources', 'Draw two boxes side by side. Write three examples in each one.',
    ['renewable', 'non-renewable', 'wind', 'sunlight', 'moving water', 'coal', 'oil', 'gas']]
]);
})(window.SUBJECT.parts.flatMap(p => p.sections));
