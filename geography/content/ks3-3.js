/* Geography – Year 9 (KS3) topics 11–15. The short format is explained in ../subject.js. */
(function () {
const G3 = "Human geography";

/* ---------------------------------------------------------------- 11 */
GEO("population", "👨‍👩‍👧‍👦", G3, "Population and migration", {
  notes: [
    { h: "Where people live",
      p: ["The world has over **8 billion** people, but they are not spread evenly. **Densely** populated places have lots of people. **Sparsely** populated places have few."],
      list: ["People live where there is **flat land**, **water**, good **soil**, a mild **climate** and **jobs**.", "Few people live where it is too **cold**, too **dry**, too **steep** or too **far away**."],
      eq: ["population density = number of people ÷ area (km²)"] },
    { h: "Why population changes",
      p: ["The **birth rate** is the number of babies born each year for every 1,000 people. The **death rate** is the number of deaths each year for every 1,000 people."],
      eq: ["natural increase = birth rate − death rate"],
      list: ["Birth rates are **high** where children help on farms, many babies die, and there is little **contraception**.", "Birth rates **fall** when women stay in education and have careers, and when more babies survive.", "Death rates **fall** when there is clean water, better food and good health care."] },
    { h: "The demographic transition model",
      p: ["The **demographic transition model** (DTM) shows how birth rates and death rates change as a country develops."],
      table: { head: ["Stage", "Birth rate", "Death rate", "Population"], rows: [["1", "High", "High", "Low and steady"], ["2", "High", "Falls fast", "Grows fast"], ["3", "Falls", "Falls slowly", "Still growing"], ["4", "Low", "Low", "High and steady"], ["5", "Very low", "Low", "Starts to fall"]] },
      tip: "In stage 2 the gap between the two lines is widening. That gap is why the population grows." },
    { h: "Population pyramids",
      p: ["A **population pyramid** is a graph of the ages of males and females in a country."],
      list: ["**Wide base** = high birth rate. This is a young population.", "**Narrow top** = few old people, so life expectancy is low.", "**Straighter sides** = most people live to an old age.", "**Narrow base and wide top** = low birth rate and an ageing population."] },
    { h: "Young and ageing countries",
      table: { head: ["", "Niger (youthful)", "Japan (ageing)"], rows: [["Who", "About half the people are under 15", "Nearly 3 in 10 people are 65 or over"], ["Problems", "Not enough schools, food and jobs", "High cost of pensions and care. Too few workers"], ["Good points", "Lots of future workers", "Older people have experience and can help families"], ["Actions", "Education for girls, family planning", "Raise retirement age, use robots, help parents"]] } },
    { h: "Migration: push and pull",
      p: ["**Migration** is moving from one place to live in another. **Push factors** make people leave. **Pull factors** attract them to a new place."],
      table: { head: ["Push factors", "Pull factors"], rows: [["War", "Safety"], ["No jobs", "Better jobs and pay"], ["Drought or natural disasters", "Good schools and hospitals"], ["Not being treated fairly", "Family and friends already there"]] } },
    { h: "Types and effects of migration",
      list: ["An **economic migrant** moves for work. Example: from Poland to the UK after 2004.", "A **refugee** has been forced to leave their country because of war or danger. Example: millions left **Syria** after war began in 2011.", "An **asylum seeker** has asked to stay as a refugee and is waiting for an answer."],
      table: { head: ["Place", "Good effects", "Problems"], rows: [["Country they go **to**", "Fills jobs, pays taxes, new food and culture", "More demand for homes and schools"], ["Country they **leave**", "Money sent home. Less pressure on jobs", "Loses young, skilled workers. Families split up"]] } }
  ],
  cards: [
    ["How many people are in the world?", "Over 8 billion."],
    ["What does densely populated mean?", "Lots of people live in the area."],
    ["How do you work out population density?", "Number of people ÷ area in km²."],
    ["What is natural increase?", "Birth rate minus death rate."],
    ["Give one reason why birth rates fall.", "Women stay in education and have careers, contraception, or more babies survive."],
    ["What happens in stage 2 of the DTM?", "Death rate falls fast, birth rate stays high, so population grows fast."],
    ["What does a wide base on a population pyramid show?", "A high birth rate and a young population."],
    ["Give one problem of an ageing population.", "High cost of pensions and care, or too few workers."],
    ["What is a push factor?", "Something that makes people leave a place."],
    ["Give two pull factors.", "Safety, jobs, better pay, schools, hospitals or family (any two)."],
    ["What is a refugee?", "Someone forced to leave their country because of war or danger."],
    ["Give one problem for a country that people leave.", "It loses young, skilled workers."]
  ],
  quiz: [
    ["Which place is likely to be sparsely populated?", ["A hot desert", "A river valley", "A flat coast with a port"], "It is too dry for many people to live there."],
    ["A country's birth rate is 30 and its death rate is 10. What is its natural increase?", ["20 per 1,000", "40 per 1,000", "3 per 1,000", "300 per 1,000"], "30 − 10 = 20."],
    ["2,000 people live in 10 km². What is the density?", ["200 people per km²", "20,000 people per km²", "20 people per km²"], "2,000 ÷ 10 = 200."],
    ["In which stage of the DTM does population grow fastest?", ["Stage 2", "Stage 1", "Stage 4", "Stage 5"], "The death rate has dropped but the birth rate is still high."],
    ["What does a narrow base on a population pyramid mean?", ["A low birth rate", "A high birth rate", "Many old people have died"], "There are few young children."],
    ["match", "Match each country to its population.", [["Niger", "youthful"], ["Japan", "ageing"]], "They need very different plans."],
    ["Which of these is a push factor?", ["War", "Better pay", "Good schools", "Safety"], "Push factors make people want to leave."],
    ["What is an economic migrant?", ["Someone who moves for work", "Someone who flees a war", "A tourist"], "Economic means to do with money and jobs."],
    ["tf", "A refugee has chosen to move for a better job.", false, "A refugee has been forced to leave because of war or danger."],
    ["Why might a farming family in a poor country have many children?", ["Children help with the work", "Houses are large", "Schools are free"], "Children may also look after their parents later."],
    ["How can migration help the country people move to?", ["It fills jobs", "It has fewer workers", "It has lower taxes"], "Migrants also pay taxes and bring new skills."],
    ["What does clean water do to the death rate?", ["Makes it fall", "Makes it rise", "Nothing"], "Fewer people die from diseases in dirty water."]
  ],
  words: [
    ["population", "pop-u-la-tion", "pop, yoo, lay, shun", "The number of people living in a place."],
    ["density", "den-si-ty", "den, sih, tee", "How crowded a place is."],
    ["sparsely", "sparse-ly", "sparss, lee", "With few people spread out."],
    ["demographic", "dem-o-graph-ic", "dem, uh, graf, ik", "To do with population.", "**ph** sounds like ‘f’."],
    ["migration", "mi-gra-tion", "my, gray, shun", "Moving from one place to live in another."],
    ["refugee", "ref-u-gee", "ref, yoo, jee", "Someone forced to leave their country."],
    ["asylum", "a-sy-lum", "uh, sy, lum", "Safety in another country.", "There is a **y** in the middle."],
    ["expectancy", "ex-pect-an-cy", "ex, pek, tun, see", "As in life expectancy: how long people are likely to live."]
  ]
});

/* ---------------------------------------------------------------- 12 */
GEO("cities", "🏙️", G3, "Settlements and cities", {
  notes: [
    { h: "Why settlements grow",
      p: ["A **settlement** is a place where people live. The **site** is the land it is built on. The **situation** is where it is compared with the places around it."],
      list: ["Early sites needed **water**, **flat land**, **wood**, **defence** (such as a hill) or a **bridging point** over a river.", "The **function** is what a settlement is mainly for, such as a port, a market town or a resort.", "In size order: **hamlet → village → town → city → conurbation**. Bigger settlements have more shops and services, but there are fewer of them."] },
    { h: "Urbanisation",
      p: ["**Urbanisation** is the growth in the **percentage** of people living in towns and cities. More than half of the world's people now live in urban areas.", "A **megacity** has more than **10 million** people. Most new megacities are in Asia and Africa."],
      list: ["**Rural–urban migration** – people move from the countryside to the city.", "**Natural increase** – many young adults live in cities, so more babies are born there."] },
    { h: "Inside a UK city",
      p: ["Many cities have **zones** with different land uses."],
      table: { head: ["Zone", "What you find"], rows: [["**CBD** (central business district)", "Shops, offices, tall buildings. Land is expensive"], ["**Inner city**", "Old terraced houses, old factories, new flats"], ["**Suburbs**", "Bigger houses with gardens, schools, parks"], ["**Rural–urban fringe**", "Edge of the city: retail parks, golf courses, new estates"]] },
      tip: "This is a **model**: a simple picture. Real cities are messier." },
    { h: "Mumbai: a growing megacity",
      p: ["**Mumbai** in India has over **20 million** people in and around the city. People move there for jobs, schools and hospitals."],
      list: ["**Good points** – jobs in finance, films (**Bollywood**), factories and the port.", "**Dharavi** is a huge **squatter settlement** (slum). Homes are crowded, and many share toilets. Water and drains are poor.", "But Dharavi is also a busy community. Thousands of small businesses **recycle** plastic, make pottery and sew clothes.", "Other problems are **traffic**, **pollution** and flooding in the monsoon."] },
    { h: "Making squatter settlements better",
      list: ["**Self-help schemes** – the government gives land and materials, and people improve their own homes.", "**Site and service** – land is set out with water, drains and electricity, ready for people to build on.", "**Rebuilding** – old homes are knocked down and replaced with flats. But people may lose their businesses and neighbours."],
      tip: "The best schemes **ask local people** what they need." },
    { h: "Regeneration in the UK",
      p: ["Some UK cities lost jobs when factories and docks closed. **Regeneration** means improving a run-down area."],
      list: ["**Stratford, East London** was improved for the **2012 Olympics**.", "Polluted land was cleaned up and became a big park.", "It got new homes, jobs, transport links and a shopping centre.", "But house prices went up, so some local people could not afford to stay. This is called **gentrification**."] },
    { h: "Sustainable cities",
      p: ["A **sustainable city** gives people a good life without harming the future."],
      list: ["**Transport** – cycle lanes, trams, electric buses.", "**Energy** – solar panels and well-insulated homes.", "**Green space** – parks and green roofs clean the air and soak up rain.", "**Waste and water** – recycling and collecting rain.", "**Brownfield sites** – building on land that has been used before, instead of on countryside (**greenfield**)."] }
  ],
  cards: [
    ["What is the site of a settlement?", "The land it is built on."],
    ["Give three things early settlers looked for.", "Water, flat land, wood, defence or a bridging point (any three)."],
    ["What is urbanisation?", "The growth in the percentage of people living in towns and cities."],
    ["What is a megacity?", "A city with more than 10 million people."],
    ["Name two causes of urbanisation.", "Rural–urban migration and natural increase."],
    ["What does CBD stand for?", "Central business district."],
    ["What do you find in the suburbs?", "Bigger houses with gardens, schools and parks."],
    ["What is a squatter settlement?", "An area of poor housing that people build without permission."],
    ["Give one good point about Dharavi.", "Lots of small businesses, recycling or strong community."],
    ["What is a self-help scheme?", "The government gives land and materials and people improve their own homes."],
    ["What is regeneration?", "Improving a run-down area."],
    ["What is a brownfield site?", "Land that has been built on before."]
  ],
  quiz: [
    ["What is urbanisation?", ["A growing percentage of people in towns and cities", "People moving to the countryside", "Building taller offices"], "It is about the percentage, not just the number."],
    ["How many people live in a megacity?", ["More than 10 million", "More than 1 million", "More than 100,000"], "Mumbai, Tokyo and Lagos are examples."],
    ["match", "Match each zone to its land use.", [["CBD", "offices and shops"], ["Suburbs", "houses with gardens"], ["Rural–urban fringe", "retail parks"], ["Inner city", "old terraces and factories"]], "It is a simple model of a UK city."],
    ["Why was a hill a good site for a settlement?", ["Defence", "More water", "Flat land"], "You could see enemies coming."],
    ["Which is the largest?", ["Conurbation", "Hamlet", "Town", "Village"], "It is made when cities and towns grow into each other."],
    ["In which country is Mumbai?", ["India", "China", "Brazil", "Nigeria"], "It is on the west coast."],
    ["tf", "Nobody in Dharavi has a job.", false, "It has thousands of small businesses, such as recycling and pottery."],
    ["What is a pull factor to a city?", ["Jobs", "Drought", "Failed crops"], "People hope to earn more in the city."],
    ["Why was Stratford in London regenerated?", ["For the 2012 Olympics", "After an earthquake", "To build a port"], "It got a park, homes, transport and shops."],
    ["What is one problem with regeneration?", ["House prices can rise", "There are fewer jobs", "There is less transport"], "Some local people can't afford to stay."],
    ["What is a brownfield site?", ["Land that has been built on before", "Farmland", "A park"], "Using it saves the countryside."],
    ["Which makes a city more sustainable?", ["Cycle lanes and trams", "More car parks", "Building on farmland"], "They cut traffic and pollution."]
  ],
  words: [
    ["settlement", "set-tle-ment", "set, ul, munt", "A place where people live.", "Double **t**."],
    ["urbanisation", "ur-ban-i-sa-tion", "ur, bun, eye, zay, shun", "A growing percentage of people living in cities."],
    ["conurbation", "con-ur-ba-tion", "kon, ur, bay, shun", "A big area where towns and cities have joined up."],
    ["megacity", "meg-a-ci-ty", "meg, uh, sit, ee", "A city with over 10 million people."],
    ["suburbs", "sub-urbs", "sub, urbz", "The areas of housing around a city."],
    ["regeneration", "re-gen-er-a-tion", "ree, jen, er, ay, shun", "Improving a run-down area."],
    ["squatter", "squat-ter", "skwot, er", "Someone living on land they don't own."],
    ["brownfield", "brown-field", "brown, feeld", "Land that has been built on before."]
  ]
});

/* ---------------------------------------------------------------- 13 */
GEO("development", "📈", G3, "Development", {
  notes: [
    { h: "What is development?",
      p: ["**Development** means how a country changes to give people a better life. It is not just about money. It is also about **health**, **education**, **safety** and **freedom**.", "**Quality of life** is how happy, healthy and safe people are. **Standard of living** is about money and what people can buy."] },
    { h: "Measuring development",
      p: ["An **indicator** is a number that helps to show how developed a country is."],
      table: { head: ["Indicator", "What it means", "In a rich country"], rows: [["**GNI per person**", "The country's income shared between all its people", "High"], ["**Life expectancy**", "How long people live on average", "High"], ["**Literacy rate**", "Percentage of adults who can read and write", "High"], ["**Infant mortality**", "Babies who die before age 1, per 1,000 born", "Low"], ["**People per doctor**", "How many people share one doctor", "Low"]] },
      tip: "The **HDI** (Human Development Index) joins income, life expectancy and education into one number from 0 to 1. The nearer to 1, the more developed." },
    { h: "Groups of countries",
      table: { head: ["Group", "Meaning", "Examples"], rows: [["**HIC**", "Higher income country", "UK, Japan, USA"], ["**NEE**", "Newly emerging economy. Growing fast, with more factories", "India, China, Brazil, Nigeria"], ["**LIC**", "Lower income country", "Niger, Haiti, Malawi"]] },
      tip: "Averages can hide big differences. Every country has rich people and poor people." },
    { h: "Why some countries are poorer",
      table: { head: ["Physical", "Historical", "Economic and political"], rows: [["Drought or floods", "**Colonialism**: other countries took resources and power", "Low prices for the crops they sell"], ["Earthquakes and storms", "Slavery took people away", "**Debt** to pay back"], ["**Landlocked**: no coast for trade", "Borders drawn by outsiders led to conflict", "War and corruption"]] } },
    { h: "Trade",
      p: ["**Trade** is buying and selling. **Exports** are sold to other countries. **Imports** are bought from other countries."],
      list: ["Many LICs export **primary products**, such as coffee, cocoa and copper. These are **cheap**, and prices go up and down.", "HICs export **manufactured goods**, such as cars. These are worth more.", "A **trade surplus** means exports are worth more than imports. A **trade deficit** is the opposite."] },
    { h: "Aid",
      p: ["**Aid** is help given by one country or group to another."],
      table: { head: ["Type of aid", "What it is"], rows: [["**Emergency** aid", "Quick help after a disaster: food, tents, medicine"], ["**Long-term** aid", "Help that lasts: schools, wells, training"], ["**Bilateral** aid", "From one government to another"], ["**Charity** (NGO) aid", "From groups such as Oxfam or WaterAid"]] },
      tip: "Good aid is **sustainable**: local people can run it and mend it themselves. A bad side is that countries can come to depend on aid." },
    { h: "Closing the gap",
      list: ["**Fair trade** – farmers get a fairer, steadier price, and extra money for their community.", "**Microfinance** – small loans help people, often women, to start a business.", "**Debt relief** – some debts are cancelled, so money can go to schools and hospitals.", "**Investment** – companies build factories and create jobs.", "**Tourism** – brings money and jobs, for example in Kenya.", "The United Nations has 17 **Sustainable Development Goals** for 2030."] }
  ],
  cards: [
    ["What is development?", "How a country changes to give people a better life."],
    ["What is GNI per person?", "A country's income shared between all its people."],
    ["What is life expectancy?", "How long people live on average."],
    ["What is infant mortality?", "Babies who die before age 1, per 1,000 born."],
    ["Which three things does the HDI use?", "Income, life expectancy and education."],
    ["What do HIC, NEE and LIC stand for?", "Higher income country, newly emerging economy, lower income country."],
    ["What does landlocked mean?", "Having no coast."],
    ["What are exports?", "Goods sold to other countries."],
    ["Why is it a problem to export only primary products?", "They are cheap and their prices go up and down."],
    ["What is the difference between emergency and long-term aid?", "Emergency aid is quick help after a disaster. Long-term aid lasts, such as schools and wells."],
    ["How does fair trade help farmers?", "They get a fairer, steadier price and money for their community."],
    ["What is microfinance?", "Small loans that help people to start a business."]
  ],
  quiz: [
    ["Which indicator is LOW in a rich country?", ["Infant mortality", "Life expectancy", "Literacy rate", "GNI per person"], "Good health care means that few babies die."],
    ["What does the HDI combine?", ["Income, life expectancy and education", "Rain, soil and rivers", "Trade, aid and debt"], "It gives a number from 0 to 1."],
    ["match", "Match each country to its group.", [["Japan", "HIC"], ["India", "NEE"], ["Niger", "LIC"]], "NEEs are growing fast."],
    ["Why is it harder for a landlocked country to trade?", ["It has no ports", "It has no roads", "It has no farms"], "Goods have to cross other countries to reach the sea."],
    ["What was colonialism?", ["One country taking control of another", "A type of aid", "A trade agreement"], "Resources and power were taken away."],
    ["What are imports?", ["Goods bought from other countries", "Goods sold to other countries", "Taxes"], "**Im**ports come **in**. **Ex**ports **exit**."],
    ["Which is a primary product?", ["Coffee beans", "Cars", "Phones", "Banking"], "Primary products are raw materials."],
    ["tf", "GNI per person can hide the gap between rich and poor people.", true, "It is an average, so it doesn't show that some people earn far more than others."],
    ["Which is emergency aid?", ["Tents after an earthquake", "Training teachers", "Building a university"], "It is quick help after a disaster."],
    ["Which aid project is most sustainable?", ["A hand pump that villagers can mend", "A machine that needs parts from abroad", "Food parcels every week"], "Local people can keep it working."],
    ["How does microfinance work?", ["Small loans to start a business", "Free food", "Large loans to governments"], "The loans are often given to women."],
    ["What does fair trade give farmers?", ["A fairer price", "Free land", "New cars"], "There is also extra money for the community."]
  ],
  words: [
    ["development", "de-vel-op-ment", "dih, vel, up, munt", "How a country changes to give people a better life.", "There is no **e** after the **p**."],
    ["indicator", "in-di-ca-tor", "in, dih, kay, ter", "A number that shows how developed a country is."],
    ["literacy", "lit-er-a-cy", "lit, er, uh, see", "Being able to read and write."],
    ["mortality", "mor-tal-i-ty", "mor, tal, ih, tee", "Death, as in infant mortality."],
    ["colonialism", "co-lo-ni-al-ism", "kuh, loh, nee, ul, izm", "One country taking control of another."],
    ["economy", "e-con-o-my", "ih, kon, uh, mee", "The money, trade and jobs of a country."],
    ["microfinance", "mi-cro-fi-nance", "my, kroh, fy, nanss", "Small loans to help people start a business.", "**micro** means small."],
    ["bilateral", "bi-lat-er-al", "by, lat, er, ul", "Between two countries.", "**bi** means two."]
  ]
});

/* ---------------------------------------------------------------- 14 */
GEO("economy", "🏭", G3, "Jobs, industry and globalisation", {
  notes: [
    { h: "Four types of job",
      table: { head: ["Sector", "What people do", "Examples"], rows: [["**Primary**", "Take raw materials from the land or sea", "Farmer, miner, fisher"], ["**Secondary**", "Make things", "Factory worker, builder"], ["**Tertiary**", "Give a service", "Teacher, nurse, shop worker"], ["**Quaternary**", "Use knowledge and technology", "Scientist, software designer"]] },
      tip: "Think of a wooden chair. Cut the tree (primary), make the chair (secondary), sell the chair (tertiary), design it with new software (quaternary)." },
    { h: "How jobs change",
      p: ["As a country develops, its jobs change."],
      list: ["**LICs** – most people work in **primary** jobs, especially farming.", "**NEEs** – more people work in **secondary** jobs, in factories.", "**HICs** – most people work in **tertiary** jobs. In the UK it is more than 8 in 10 workers."],
      p2: ["In the UK, many mines and factories closed from the 1970s onwards. Machines did more of the work, and goods were cheaper to make abroad. This is called **deindustrialisation**."] },
    { h: "Where to put a factory",
      p: ["Companies think about these **location factors**:"],
      list: ["**Raw materials** and **power** – old heavy industry grew near coal and iron.", "**Labour** – enough workers with the right skills or low wages.", "**Transport** – near motorways, railways, ports or airports.", "**Market** – near the customers.", "**Land** – flat and cheap.", "**Government help** – grants or low taxes."],
      tip: "Modern high-tech firms are often **footloose**: they don't need heavy raw materials, so they can choose from many places. Many pick **science parks** near universities, such as Cambridge." },
    { h: "Globalisation",
      p: ["**Globalisation** is the way the world is becoming more connected. Goods, money, people and ideas move between countries more easily than ever."],
      list: ["**Transport** – huge **container ships** and planes move goods cheaply.", "**Communication** – the internet lets people work together across the world.", "**Trade** – many countries have cut taxes on imports."] },
    { h: "Transnational companies",
      p: ["A **transnational company** (**TNC**) works in more than one country. Example: **Nike** has its headquarters in the USA. Most of its shoes are made in Asia, in countries such as **Vietnam** and **Indonesia**, and sold all over the world."],
      table: { head: ["Good for the country", "Bad for the country"], rows: [["Creates jobs", "Wages can be low and hours long"], ["People learn new skills", "Most profits go back to the home country"], ["Better roads and power", "Factories can cause pollution"], ["Pays taxes", "The company can leave if it finds somewhere cheaper"]] } },
    { h: "Example: China's growth",
      p: ["China opened up to foreign companies from **1978**. It set up **Special Economic Zones** with low taxes. **Shenzhen** grew from a small town into a city of over 17 million people."],
      list: ["**Good** – hundreds of millions of people have escaped extreme poverty.", "**Bad** – air and water pollution, and long hours for many workers.", "**Now** – wages are rising, so some companies move to cheaper countries. China makes more high-tech goods, such as electric cars."] }
  ],
  cards: [
    ["What do people do in primary jobs?", "Take raw materials from the land or sea."],
    ["What do people do in secondary jobs?", "Make things."],
    ["What do people do in tertiary jobs?", "Give a service."],
    ["Which sector is the largest in the UK?", "Tertiary."],
    ["What is deindustrialisation?", "Factories and mines closing, so there are fewer secondary jobs."],
    ["Give three location factors for a factory.", "Raw materials, power, labour, transport, market, land or government help (any three)."],
    ["What does footloose mean?", "A firm that can choose from many places."],
    ["What is globalisation?", "The world becoming more connected."],
    ["Give two reasons why globalisation has grown.", "Cheap transport such as container ships, the internet, or lower import taxes (any two)."],
    ["What is a TNC?", "A company that works in more than one country."],
    ["Give one good and one bad effect of TNCs.", "Good: jobs, skills or taxes. Bad: low wages, pollution or profits leaving."],
    ["How did China attract foreign companies?", "Special Economic Zones with low taxes."]
  ],
  quiz: [
    ["Which sector does a farmer work in?", ["Primary", "Secondary", "Tertiary", "Quaternary"], "Farmers get raw materials from the land."],
    ["match", "Match each job to its sector.", [["Miner", "primary"], ["Car factory worker", "secondary"], ["Nurse", "tertiary"], ["Research scientist", "quaternary"]], "Ask: do they collect, make, serve or research?"],
    ["Which sector is biggest in a very poor country?", ["Primary", "Secondary", "Tertiary"], "Most people are farmers."],
    ["Why did many UK factories close?", ["Goods were cheaper to make abroad", "People stopped buying things", "The land was too flat"], "Machines also replaced many workers."],
    ["Why are science parks often near universities?", ["For skilled workers and research", "For cheap raw materials", "For coal"], "Quaternary firms need knowledge."],
    ["What is globalisation?", ["The world becoming more connected", "The world getting warmer", "Countries closing their borders"], "Goods, money, people and ideas move more easily."],
    ["How do container ships help globalisation?", ["They move goods cheaply", "They carry only people", "They make goods"], "Goods from Asia can be sold cheaply here."],
    ["What does TNC stand for?", ["Transnational company", "Trade network country", "Total national cost"], "It works in more than one country."],
    ["Why do many TNCs make goods in Asia?", ["Lower wages", "Shorter journeys to the UK", "Colder weather"], "It costs less to make each item."],
    ["tf", "Most of a TNC's profits go back to its home country.", true, "This is one of the bad points for the country where the goods are made."],
    ["What did China set up to attract foreign companies?", ["Special Economic Zones", "National parks", "Science museums"], "They had low taxes."],
    ["What is one problem caused by China's fast growth?", ["Air pollution", "Fewer factories", "Less trade"], "Many factories and power stations burn coal."]
  ],
  words: [
    ["primary", "pri-ma-ry", "pry, muh, ree", "Jobs that take raw materials from the land or sea."],
    ["secondary", "sec-ond-a-ry", "sek, un, duh, ree", "Jobs that make things."],
    ["tertiary", "ter-ti-ar-y", "ter, shuh, ree", "Jobs that give a service.", "**ti** sounds like ‘sh’."],
    ["quaternary", "quat-er-na-ry", "kwot, er, nuh, ree", "Jobs using knowledge and technology."],
    ["globalisation", "glob-al-i-sa-tion", "globe, ul, eye, zay, shun", "The world becoming more connected."],
    ["transnational", "trans-na-tion-al", "tranz, nash, un, ul", "Working in more than one country.", "**trans** means across."],
    ["industry", "in-dus-try", "in, dus, tree", "Making goods, or a type of business."],
    ["manufacture", "man-u-fac-ture", "man, yoo, fak, cher", "To make goods, usually in a factory."]
  ]
});

/* ---------------------------------------------------------------- 15 */
GEO("resources", "💧", G3, "Energy, food and water", {
  notes: [
    { h: "Natural resources",
      p: ["A **natural resource** is something from the Earth that people use, such as water, soil, wood and oil."],
      list: ["**Renewable** resources won't run out, or can be replaced. Examples: wind, sunlight and trees that are replanted.", "**Non-renewable** resources will run out one day. Examples: coal, oil and gas."],
      p2: ["We need more every year because the **population is growing** and people are getting **richer**, so they buy more."] },
    { h: "Fossil fuels",
      p: ["**Coal**, **oil** and **natural gas** are **fossil fuels**. They formed over millions of years from dead plants and sea creatures."],
      table: { head: ["Advantages", "Disadvantages"], rows: [["Give a lot of energy", "Release carbon dioxide, which causes climate change"], ["Can be used at any time", "Will run out one day"], ["The power stations already exist", "Mining and oil spills harm nature"]] } },
    { h: "Renewable energy",
      table: { head: ["Type", "How it works", "Problem"], rows: [["**Wind**", "Wind turns turbines", "Needs wind. Some people dislike the look"], ["**Solar**", "Panels turn sunlight into electricity", "No power at night"], ["**Hydroelectric** (HEP)", "Water from a dam turns turbines", "Floods land and moves people"], ["**Geothermal**", "Uses heat from underground", "Only cheap in places like Iceland"], ["**Biomass**", "Burns wood or waste", "Still releases carbon dioxide"]] },
      tip: "**Nuclear** power gives lots of energy with very little carbon dioxide, but the fuel is non-renewable and the waste is dangerous for thousands of years." },
    { h: "Energy in the UK",
      p: ["The UK's **energy mix** (the energy sources it uses) has changed a lot."],
      list: ["In the past, most electricity came from **coal**.", "The last coal power station closed in **September 2024**.", "Now **wind** and **gas** are the biggest sources of electricity. Nuclear and solar help too.", "The UK is good for wind power because it is **windy** and has **shallow seas** for offshore wind farms.", "It still **imports** some gas, oil and electricity."] },
    { h: "Food",
      p: ["**Food security** means having enough safe, healthy food at a price people can pay. **Food insecurity** is when they don't. Around 1 in 10 people in the world go hungry."],
      list: ["**Causes** – drought, floods, pests, war, poverty and poor soil.", "**Growing more** – **irrigation** (watering crops), fertiliser, better seeds and machines.", "**Food miles** are the distance food travels to us. More miles usually means more carbon dioxide.", "**Eating locally**, wasting less and eating less meat can help."] },
    { h: "Water",
      p: ["Only about **3%** of the Earth's water is fresh, and most of that is frozen in ice. A place has a **water deficit** when it needs more water than it has. It has a **water surplus** when it has more than it needs."],
      list: ["In the UK, the **north and west** are wet, but most people live in the drier **south and east**.", "**Reservoirs** store water. **Water transfer** moves it from wet areas to dry areas.", "Dirty water spreads diseases such as **cholera**.", "In LICs, **wells** and **hand pumps** give clean water. Children who used to fetch water can go to school."] },
    { h: "Using resources sustainably",
      list: ["**Reduce** – turn off lights, take shorter showers, insulate homes.", "**Reuse** – mend things and use them again.", "**Recycle** – turn old materials into new ones.", "**Government** – support clean energy and public transport."],
      tip: "Remember the order: **reduce, reuse, recycle**. Using less in the first place is best." }
  ],
  cards: [
    ["What is a renewable resource?", "One that won't run out, or can be replaced."],
    ["Name three fossil fuels.", "Coal, oil and natural gas."],
    ["Give one advantage and one disadvantage of fossil fuels.", "Advantage: lots of energy at any time. Disadvantage: release carbon dioxide, or will run out."],
    ["Name three types of renewable energy.", "Wind, solar, hydroelectric, geothermal or biomass (any three)."],
    ["How does hydroelectric power work?", "Water from a dam turns turbines."],
    ["Give one problem with solar power.", "It makes no power at night."],
    ["Why is the UK good for wind power?", "It is windy and has shallow seas for offshore wind farms."],
    ["What is food security?", "Having enough safe, healthy food at a price people can pay."],
    ["What is irrigation?", "Watering crops."],
    ["What is a water deficit?", "Needing more water than there is."],
    ["What is water transfer?", "Moving water from wet areas to dry areas."],
    ["Put in the best order: recycle, reduce, reuse.", "Reduce, reuse, recycle."]
  ],
  quiz: [
    ["Which is a non-renewable resource?", ["Natural gas", "Wind", "Sunlight", "Waves"], "Fossil fuels take millions of years to form."],
    ["Which gas from burning fossil fuels causes climate change?", ["Carbon dioxide", "Oxygen", "Nitrogen"], "It traps heat in the atmosphere."],
    ["match", "Match each energy type to its source.", [["Solar", "sunlight"], ["Hydroelectric", "water behind a dam"], ["Geothermal", "heat underground"], ["Biomass", "wood or waste"]], "Each one also has a problem to remember."],
    ["tf", "Nuclear power releases a lot of carbon dioxide.", false, "It releases very little, but its waste is dangerous for a very long time."],
    ["Why can't we use only solar power?", ["It makes no power at night", "It is a fossil fuel", "It needs a dam"], "We need other sources or batteries as well."],
    ["What happened in the UK in September 2024?", ["The last coal power station closed", "The first wind farm opened", "All gas was banned"], "Wind and gas are now the biggest sources of electricity."],
    ["What are food miles?", ["The distance food travels to us", "The size of a farm", "How long food lasts"], "More miles usually means more carbon dioxide."],
    ["Which can cause food insecurity?", ["Drought", "Irrigation", "Better seeds"], "Crops fail without water."],
    ["About how much of the Earth's water is fresh?", ["3%", "30%", "70%", "97%"], "The other 97% is salty."],
    ["Which part of the UK is most likely to be short of water?", ["The south-east", "The north-west", "Scotland"], "It has less rain and more people."],
    ["Which disease is spread by dirty water?", ["Cholera", "Asthma", "Flu"], "Clean water from wells helps to stop it."],
    ["Which should you do first to save resources?", ["Reduce", "Recycle", "Throw away"], "Using less in the first place is best."]
  ],
  words: [
    ["renewable", "re-new-a-ble", "ree, new, uh, bul", "Won't run out, or can be replaced."],
    ["resource", "re-source", "rih, zorss", "Something people can use."],
    ["geothermal", "ge-o-ther-mal", "jee, oh, thur, mul", "Using heat from underground.", "**geo** means Earth, **thermal** means heat."],
    ["hydroelectric", "hy-dro-e-lec-tric", "hi, droh, ih, lek, trik", "Electricity made by moving water."],
    ["irrigation", "ir-ri-ga-tion", "ih, rih, gay, shun", "Watering crops.", "Double **r**."],
    ["reservoir", "res-er-voir", "rez, er, vwar", "A lake that stores water.", "Ends in **voir**."],
    ["insecurity", "in-se-cu-ri-ty", "in, sih, kyoor, ih, tee", "Not having enough, as in food insecurity."],
    ["fossil fuel", "fos-sil fu-el", "foss, ul, fyoo, ul", "Coal, oil or natural gas."]
  ]
});
})();
