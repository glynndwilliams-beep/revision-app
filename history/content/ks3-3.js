/* History – Year 9 (KS3). Earlier periods: industry and empire, Tudors and Stuarts, medieval Britain. Same format as ks3-1.js. */
(function (secs) {
const GI = "Industry and empire, 1745–1901", GT = "Tudors and Stuarts, 1509–1745", GM = "Medieval Britain, 1066–1509";

/* ---------------------------------------------------------------- 11 */
secs.push({
  id: "industry", group: GI, icon: "🏭", title: "The Industrial Revolution", dates: "1750–1900",
  notes: [
    { h: "What changed?",
      p: ["Between about 1750 and 1900 Britain changed from a country where most people worked on the land to the world's first **industrial** nation, where most people worked in **factories, mines and towns**."],
      list: ["**Why Britain?** Plenty of **coal and iron**; money from trade and empire to invest; a growing population; new inventions; better farming; good ports and rivers."] },
    { h: "Textiles and steam",
      list: ["**c.1764**: James Hargreaves' **spinning jenny** spun many threads at once.", "**1771**: Richard **Arkwright** opened **Cromford Mill**, a water-powered cotton mill – an early factory.",
             "**1769–1776**: **James Watt** improved the **steam engine**, so factories could be built anywhere, not just by rivers."] },
    { h: "Transport",
      list: ["**Canals** (e.g. the Bridgewater Canal, 1761) carried heavy goods such as coal cheaply.",
             "**1829**: George and Robert Stephenson's **Rocket** won the Rainhill Trials. **1830**: the **Liverpool and Manchester Railway** opened – the first inter-city passenger railway.",
             "By 1900 railways linked the whole country."] },
    { h: "Working conditions",
      list: ["Long hours (often 12–14 hours a day), low wages, dangerous machines, strict fines and beatings.", "**Child labour** was common in mills and mines.",
             "**1833 Factory Act**: no children under 9 in textile mills; children aged 9–13 limited to 9 hours a day; **inspectors** appointed. Campaigners like **Lord Shaftesbury** pushed for reform."] },
    { h: "Towns and public health",
      list: ["Towns grew rapidly. Workers lived in crowded **back-to-back houses** with shared toilets, no clean water and no proper sewers.",
             "**Cholera** epidemics (1831–32, 1848–49, 1853–54) killed tens of thousands.",
             "**1842**: Edwin **Chadwick's** report linked poor living conditions to disease.", "**1854**: Dr **John Snow** showed that cholera was spread by dirty water from the **Broad Street pump** in London.",
             "**1858**: the ‘**Great Stink**’ in London led to **Joseph Bazalgette's** new sewer system.", "**1875**: the **Public Health Act** made local councils provide clean water, sewers and drainage."] }
  ],
  people: [
    { name: "Richard Arkwright", dates: "1732–1792", icon: "🧵", role: "Inventor of the water frame and founder of Cromford Mill.", why: "He is often called ‘the father of the factory system’." },
    { name: "James Watt", dates: "1736–1819", icon: "⚙️", role: "Engineer who improved the steam engine.", why: "Steam power let factories be built anywhere and powered the revolution." },
    { name: "George Stephenson", dates: "1781–1848", icon: "🚂", role: "Railway engineer who, with his son Robert, built the Rocket.", why: "He helped start the railway age." },
    { name: "John Snow", dates: "1813–1858", icon: "🚰", role: "Doctor who investigated the 1854 cholera outbreak.", why: "He proved cholera spread through dirty water." },
    { name: "Lord Shaftesbury", dates: "1801–1885", icon: "🧒", role: "Politician who campaigned to improve working conditions.", why: "He helped pass laws limiting child labour in factories and mines." }
  ],
  timeline: [
    { d: "1761", e: "Bridgewater Canal opens" },
    { d: "c.1764", e: "Spinning jenny invented" },
    { d: "1771", e: "Arkwright's Cromford Mill opens" },
    { d: "1776", e: "Watt's improved steam engine goes into use" },
    { d: "1829", e: "Stephenson's Rocket wins the Rainhill Trials" },
    { d: "1830", e: "Liverpool and Manchester Railway opens" },
    { d: "1833", e: "Factory Act limits child labour" },
    { d: "1854", e: "John Snow and the Broad Street pump" },
    { d: "1858", e: "The Great Stink in London" },
    { d: "1875", e: "Public Health Act" }
  ],
  cards: [
    { q: "Give two reasons why the Industrial Revolution started in Britain.", a: "Coal and iron, money from trade and empire, growing population, inventions, good ports." },
    { q: "What was Cromford Mill?", a: "Arkwright's water-powered cotton mill (1771) – an early factory." },
    { q: "Why was Watt's steam engine so important?", a: "It meant factories could be built anywhere, not just next to rivers." },
    { q: "What was the first inter-city passenger railway?", a: "The Liverpool and Manchester Railway (1830)." },
    { q: "What did the 1833 Factory Act do?", a: "Banned children under 9 from textile mills, limited hours for 9–13s, and appointed inspectors." },
    { q: "What did John Snow prove in 1854?", a: "That cholera was spread by dirty water (the Broad Street pump)." },
    { q: "What was the Great Stink?", a: "The terrible smell from the polluted River Thames in 1858, which led to new sewers." },
    { q: "What did the 1875 Public Health Act do?", a: "Made councils provide clean water, sewers and drainage." }
  ],
  quiz: [
    { q: "Who opened Cromford Mill in 1771?", options: ["Richard Arkwright", "James Watt", "John Snow", "George Stephenson"], answer: 0, explain: "It used water power." },
    { q: "What disease did John Snow investigate?", options: ["Cholera", "The Black Death", "Smallpox", "Influenza"], answer: 0, explain: "He removed the handle of the Broad Street pump." },
    { type: "match", q: "Match each person to their achievement.", pairs: [["James Watt", "improved steam engine"], ["George Stephenson", "the Rocket"], ["Joseph Bazalgette", "London's sewers"], ["Edwin Chadwick", "1842 health report"]], explain: "Key figures of the period." },
    { type: "tf", q: "The 1833 Factory Act banned all child labour.", answer: false, explain: "It banned children under 9 in textile mills and limited hours for older children." },
    { q: "Why did towns become so unhealthy?", options: ["Overcrowding, no clean water and no sewers", "Too many doctors", "Too much fresh air"], answer: 0, explain: "Disease spread easily." },
    { q: "When did the Liverpool and Manchester Railway open?", options: ["1830", "1771", "1875", "1914"], answer: 0, explain: "The world's first inter-city passenger railway." },
    { q: "What made factories able to be built anywhere?", options: ["Steam power", "Water wheels", "Horses"], answer: 0, explain: "Before steam, mills needed fast-flowing rivers." },
    { q: "What did the Great Stink of 1858 lead to?", options: ["Bazalgette's sewer system", "The Factory Act", "The first railway"], answer: 0, explain: "Parliament could smell the Thames!" }
  ],
  sources: [
    { title: "Source A", origin: "Written for this app – a summary of evidence given by child workers to a parliamentary committee (the Sadler Committee) in 1832.",
      text: "Children described working in textile mills from 6 in the morning until 8 or 9 at night, with short breaks. Some said they were beaten with straps if they fell asleep or worked slowly, and several had been injured by the machines.",
      questions: [
        { q: "What does the source suggest about child labour?", options: ["Children worked very long hours in harsh conditions", "Children enjoyed mill work", "Children only worked a few hours a day"], answer: 0, explain: "Long hours, beatings and injuries." },
        { q: "Why might some historians say this evidence was one-sided?", options: ["The committee was set up by a reformer who wanted to show the worst cases", "It was written by mill owners", "It was written in 1950"], answer: 0, explain: "Michael Sadler wanted to change the law, so mill owners' views weren't heard." }],
      ask: { q: "How useful is Source A for studying factory conditions?", model: "It is useful because it comes from children who worked in the mills, describing long hours, beatings and injuries, and it led to the 1833 Factory Act. However, the committee was run by a reformer and chose witnesses to support change, so it may show the worst conditions rather than typical ones." } },
    { title: "Source B", origin: "A map drawn by Dr John Snow in 1854.",
      text: "The map shows streets in Soho, London, with a small black bar for each death from cholera. The bars are packed most closely around the water pump in Broad Street.",
      questions: [
        { q: "What did Snow's map show?", options: ["Deaths clustered around one water pump", "Cholera was spread through the air", "Deaths were evenly spread across London"], answer: 0, explain: "This pointed to the water as the cause." },
        { q: "Why was this evidence important?", options: ["It helped prove that cholera spread through dirty water", "It showed where new railways should go", "It mapped factories"], answer: 0, explain: "It was a key step towards clean water supplies." }] }
  ],
  essays: [
    { q: "Explain why public health in British towns improved in the second half of the 1800s.", type: "explain",
      paras: [
        { label: "Reason 1: Science and evidence",
          point: ["New scientific evidence showed what caused disease.", "Doctors wore top hats.", "London is a big city."],
          evidence: ["Chadwick's 1842 report linked dirt to disease, and in 1854 John Snow showed cholera spread through water from the Broad Street pump.", "The Rocket won the Rainhill Trials in 1829.", "Cromford Mill opened in 1771."],
          explain: ["This proved that clean water and sewers could save lives, so there were strong reasons to act.", "This shows doctors were clever.", "So railways were built."] },
        { label: "Reason 2: Engineering",
          point: ["Great engineering projects cleaned up towns.", "Engineers built things.", "The Thames is a river."],
          evidence: ["After the Great Stink of 1858, Joseph Bazalgette built over 80 miles of main sewers in London.", "Lord Shaftesbury campaigned about child labour.", "James Watt improved the steam engine."],
          explain: ["This carried waste away from drinking water, and London's cholera deaths fell sharply.", "This shows sewers are long.", "So factories got bigger."] },
        { label: "Reason 3: Government action",
          point: ["The government became more willing to act.", "The government is in London.", "Laws are written down."],
          evidence: ["The 1875 Public Health Act made councils provide clean water, sewers and drainage; working men in towns had gained the vote in 1867.", "The Liverpool and Manchester Railway opened in 1830.", "Hargreaves invented the spinning jenny."],
          explain: ["Making improvements compulsory meant every town had to act, not just the keen ones – and politicians wanted working-class votes.", "This shows there were laws.", "So the Industrial Revolution started."] }],
      conclusion: "Public health improved because science showed the causes of disease, engineers built the solutions, and the government made councils act.",
      model: "Public health improved for several connected reasons. Firstly, new evidence showed what caused disease: Chadwick's 1842 report linked dirt to illness and John Snow proved in 1854 that cholera spread through dirty water.\nSecondly, engineering provided solutions. After the Great Stink of 1858, Bazalgette built London's sewer system, and cholera deaths fell.\nFinally, the government acted. The 1875 Public Health Act made councils provide clean water and sewers, and politicians had to listen to working men who had gained the vote in 1867.\nOverall, science, engineering and government worked together to improve public health." }
  ],
  words: [
    { w: "industrial", syl: "in-dus-tri-al", say: "in, dus, tree, ul", def: "To do with factories and making goods." },
    { w: "factory", syl: "fac-to-ry", say: "fak, tuh, ree", def: "A building where goods are made by machines." },
    { w: "cholera", syl: "chol-er-a", say: "kol, er, uh", def: "A deadly disease spread by dirty water.", tip: "**ch** sounds like ‘k’." },
    { w: "sewer", syl: "sew-er", say: "soo, er", def: "An underground pipe that carries waste away." },
    { w: "urbanisation", syl: "ur-ban-i-sa-tion", say: "ur, ban, eye, zay, shun", def: "More and more people moving to live in towns." }
  ]
});

/* ---------------------------------------------------------------- 12 */
secs.push({
  id: "empire", group: GI, icon: "🚢", title: "The British Empire and the slave trade", dates: "1600–1900",
  notes: [
    { h: "The British Empire",
      p: ["Britain built an empire of colonies across the world, in North America, the Caribbean, India, Africa and Australia. By 1900 it ruled about a quarter of the world's population. Britain gained great wealth from trade, raw materials and land – often taken by force from the people who lived there."] },
    { h: "The transatlantic slave trade",
      list: ["The **triangular trade**: ships carried goods (guns, cloth, alcohol) from Britain to **West Africa**; there they were exchanged for **enslaved Africans**, who were taken across the Atlantic – the **Middle Passage** – to the **Caribbean and Americas**; ships returned with **sugar, cotton, tobacco and rum**.",
             "Around **12 million** Africans were forced across the Atlantic by European traders; British ships carried over 3 million. Ports such as **Liverpool**, **Bristol** and London grew rich.",
             "On the Middle Passage people were chained below deck in terrible conditions for weeks; many died.",
             "On plantations, enslaved people faced brutal work, punishment and the separation of families."] },
    { h: "Resistance and abolition",
      list: ["**Enslaved people resisted** in many ways: working slowly, running away, and revolts – most successfully the **Haitian Revolution** (1791–1804), led by **Toussaint Louverture**.",
             "**1781**: the **Zong massacre** – over 130 enslaved Africans were thrown overboard so the owners could claim insurance. It caused outrage.",
             "**1787**: the Society for Effecting the Abolition of the Slave Trade was founded (Thomas Clarkson, Granville Sharp and many Quakers).",
             "**1789**: **Olaudah Equiano** published his life story, describing his own enslavement.", "**William Wilberforce** led the campaign in Parliament. Thousands signed petitions and boycotted slave-grown sugar.",
             "**1807**: the **Slave Trade Act** banned the British slave trade. **1833**: the **Slavery Abolition Act** began ending slavery in most of the British Empire. Slave owners – not the enslaved – were paid £20 million compensation."] },
    { h: "India",
      list: ["The **East India Company** (founded 1600) traded in India and, after the **Battle of Plassey** (1757), took control of large areas.",
             "**1857**: the **Indian Rebellion** against Company rule was crushed with great violence.", "**1858**: the British government took direct control – the **British Raj**. Queen Victoria became Empress of India in 1876."] }
  ],
  people: [
    { name: "Olaudah Equiano", dates: "c.1745–1797", icon: "📖", role: "Formerly enslaved African who bought his freedom and campaigned for abolition.", why: "His 1789 autobiography showed British readers the reality of slavery." },
    { name: "William Wilberforce", dates: "1759–1833", icon: "🏛️", role: "MP who led the anti-slavery campaign in Parliament.", why: "He introduced bills to abolish the slave trade for nearly 20 years until it passed in 1807." },
    { name: "Thomas Clarkson", dates: "1760–1846", icon: "📦", role: "Campaigner who gathered evidence about the slave trade.", why: "He collected shackles and testimony to show the public its cruelty." },
    { name: "Toussaint Louverture", dates: "1743–1803", icon: "⚔️", role: "Leader of the Haitian Revolution.", why: "The revolution created Haiti, the first nation founded by formerly enslaved people." },
    { name: "Mary Prince", dates: "c.1788–after 1833", icon: "✍️", role: "Enslaved woman from Bermuda who published her life story in 1831.", why: "It was the first account of an enslaved Black woman's life published in Britain." }
  ],
  timeline: [
    { d: "1600", e: "East India Company founded" },
    { d: "1757", e: "Battle of Plassey" },
    { d: "1781", e: "Zong massacre" },
    { d: "1787", e: "Abolition society founded" },
    { d: "1789", e: "Equiano publishes his autobiography" },
    { d: "1791", e: "Haitian Revolution begins" },
    { d: "1807", e: "Slave Trade Act" },
    { d: "1833", e: "Slavery Abolition Act" },
    { d: "1857", e: "Indian Rebellion" },
    { d: "1858", e: "British Raj begins" }
  ],
  cards: [
    { q: "What was the triangular trade?", a: "Goods from Britain to Africa; enslaved Africans to the Americas; sugar, cotton and tobacco back to Britain." },
    { q: "What was the Middle Passage?", a: "The voyage of enslaved Africans across the Atlantic." },
    { q: "Which British ports grew rich from the slave trade?", a: "Liverpool, Bristol and London." },
    { q: "What happened on the Zong in 1781?", a: "Over 130 enslaved Africans were thrown overboard for an insurance claim." },
    { q: "When was the British slave trade abolished?", a: "1807 (Slave Trade Act)." },
    { q: "When was slavery abolished in most of the British Empire?", a: "1833 (Slavery Abolition Act)." },
    { q: "Who led the abolition campaign in Parliament?", a: "William Wilberforce." },
    { q: "What was the British Raj?", a: "Direct British government rule of India, from 1858." }
  ],
  quiz: [
    { q: "What did ships bring back to Britain on the final leg of the triangular trade?", options: ["Sugar, cotton and tobacco", "Enslaved people", "Guns and cloth"], answer: 0, explain: "Products grown by enslaved people on plantations." },
    { q: "Who wrote a famous autobiography about his enslavement in 1789?", options: ["Olaudah Equiano", "William Wilberforce", "Thomas Clarkson"], answer: 0, explain: "It became a bestseller." },
    { type: "match", q: "Match each date to the event.", pairs: [["1781", "Zong massacre"], ["1807", "slave trade abolished"], ["1833", "slavery abolished"], ["1857", "Indian Rebellion"]], explain: "Key dates of empire and abolition." },
    { type: "tf", q: "Enslaved people were paid compensation when slavery was abolished.", answer: false, explain: "Slave owners were paid £20 million; the formerly enslaved received nothing." },
    { q: "What was the Haitian Revolution?", options: ["A successful revolt by enslaved people that created Haiti", "A British victory", "A trade agreement"], answer: 0, explain: "It began in 1791." },
    { q: "Which of these was a way ordinary British people supported abolition?", options: ["Boycotting slave-grown sugar", "Buying more sugar", "Joining the East India Company"], answer: 0, explain: "Hundreds of thousands took part." },
    { q: "Which company controlled much of India before 1858?", options: ["The East India Company", "The Hudson's Bay Company", "The Royal Mail"], answer: 0, explain: "After Plassey in 1757." },
    { q: "About how many Africans were forced across the Atlantic by European traders?", options: ["Around 12 million", "Around 12 thousand", "Around 1 thousand"], answer: 0, explain: "British ships carried over 3 million of them." }
  ],
  sources: [
    { title: "Source A", origin: "From the autobiography of Olaudah Equiano, published in 1789, describing the Middle Passage.",
      text: "Equiano described the crowded, stifling space below deck, where “the shrieks of the women, and the groans of the dying” made it a scene of horror.",
      questions: [
        { q: "Why is this source valuable?", options: ["It is written by someone who experienced the Middle Passage", "It was written by a slave trader", "It is a government report"], answer: 0, explain: "Very few enslaved people were able to publish their own accounts." },
        { q: "What was one purpose of Equiano's book?", options: ["To persuade British readers to oppose the slave trade", "To advertise sea voyages", "To support slavery"], answer: 0, explain: "He was an active abolitionist." }],
      ask: { q: "How useful is Source A for studying the slave trade?", model: "It is very useful because Equiano experienced the Middle Passage himself and describes the suffering in detail. Some people have questioned details of his early life, and he wrote to persuade readers to support abolition, but his account matches other evidence about the terrible conditions on slave ships." } },
    { title: "Source B", origin: "A medallion made by the potter Josiah Wedgwood in 1787 for the abolition campaign.",
      text: "It shows a kneeling African man in chains, with the words ‘Am I not a man and a brother?’ It was worn as jewellery and printed on many objects.",
      questions: [
        { q: "What was the purpose of the medallion?", options: ["To make people see enslaved Africans as fellow human beings and support abolition", "To decorate plantations", "To advertise pottery only"], answer: 0, explain: "It became the symbol of the campaign." }] }
  ],
  essays: [
    { q: "‘William Wilberforce was the main reason the British slave trade was abolished in 1807.’ How far do you agree?", type: "howfar",
      paras: [
        { label: "Agree: Wilberforce in Parliament",
          point: ["Wilberforce was important because he led the campaign inside Parliament.", "Wilberforce was an MP for Yorkshire.", "Parliament is in London."],
          evidence: ["He introduced abolition bills almost every year from 1791 until the Slave Trade Act was passed in 1807.", "The Zong massacre was in 1781.", "Equiano published his book in 1789."],
          explain: ["Only Parliament could change the law, so his persistence and connections were essential.", "This shows he was an MP.", "So the Empire grew."] },
        { label: "Disagree: other campaigners and resistance",
          point: ["However, many other people – including enslaved Africans themselves – made abolition happen.", "Lots of people lived in Britain.", "Africa is a large continent."],
          evidence: ["Equiano's autobiography (1789), Clarkson's evidence, mass petitions and sugar boycotts, and resistance such as the Haitian Revolution (1791–1804) all built pressure.", "The East India Company was founded in 1600.", "Liverpool is a port."],
          explain: ["They changed public opinion and showed that slavery could not continue without resistance, giving Wilberforce the support he needed.", "This shows Haiti is a country.", "So the Indian Rebellion happened."] },
        { label: "Disagree: politics and economics",
          point: ["Political and economic changes also made abolition easier.", "Money is important.", "Sugar is sweet."],
          evidence: ["During the war with France, an 1806 law banned trade with French colonies; some historians, such as Eric Williams, argue the slave trade was becoming less profitable.", "Toussaint Louverture led the Haitian Revolution.", "The Raj began in 1858."],
          explain: ["This meant MPs could vote for abolition without seeming to harm Britain's interests.", "This shows France was an enemy.", "So Wilberforce was the main reason."] }],
      conclusion: "Wilberforce was vital in Parliament, but he succeeded because of the wider campaign, the resistance of enslaved people and changing political and economic circumstances.",
      model: "Wilberforce was important: he led the campaign in Parliament, introducing bills almost every year from 1791 until the Slave Trade Act passed in 1807.\nHowever, many others were vital. Equiano's autobiography, Clarkson's evidence, mass petitions and sugar boycotts changed public opinion, and resistance such as the Haitian Revolution showed slavery could not continue unchallenged.\nPolitical and economic factors also helped: wartime laws in 1806 had already cut much of the trade, and some historians argue it was becoming less profitable.\nOverall, I only partly agree – Wilberforce was the leader in Parliament, but abolition was the result of many people and pressures." }
  ],
  words: [
    { w: "abolition", syl: "ab-o-li-tion", say: "ab, uh, lish, un", def: "Officially ending something, such as slavery." },
    { w: "plantation", syl: "plan-ta-tion", say: "plan, tay, shun", def: "A large farm growing crops like sugar or cotton." },
    { w: "empire", syl: "em-pire", say: "em, pyre", def: "A group of countries or lands ruled by one country." },
    { w: "colony", syl: "col-o-ny", say: "col, uh, nee", def: "A land controlled by another country." },
    { w: "enslaved", syl: "en-slaved", say: "en, slaved", def: "Forced into slavery." }
  ]
});

/* ---------------------------------------------------------------- 13 */
secs.push({
  id: "reformation", group: GT, icon: "👑", title: "Henry VIII and the Reformation", dates: "1509–1603",
  notes: [
    { h: "Henry's problem",
      list: ["Henry VIII became king in **1509** and married **Catherine of Aragon**. They had a daughter, **Mary**, but no son who survived.",
             "Henry wanted a **male heir** to secure the Tudor family's hold on the throne. He also fell in love with **Anne Boleyn**.",
             "In **1527** he asked the **Pope** to **annul** (cancel) his marriage. The Pope refused – partly because Catherine's nephew, Emperor Charles V, controlled Rome."] },
    { h: "The break with Rome",
      list: ["**1533**: Henry married Anne Boleyn. His new Archbishop of Canterbury, **Thomas Cranmer**, declared his first marriage invalid.",
             "**1534**: the **Act of Supremacy** made Henry **Supreme Head of the Church of England**. The Pope no longer had power in England.",
             "People who refused to accept this, such as **Sir Thomas More**, were executed (1535)."] },
    { h: "The dissolution of the monasteries",
      list: ["**1536–1541**: Henry's chief minister **Thomas Cromwell** closed all of England's monasteries.", "Their land and riches went to the king, who sold much of it to nobles.",
             "**1536**: the **Pilgrimage of Grace** – a large rebellion in the north against the changes. It was crushed and its leaders executed."] },
    { h: "Six wives",
      p: ["Catherine of Aragon, Anne Boleyn, Jane Seymour, Anne of Cleves, Catherine Howard, Catherine Parr."],
      tip: "Their fates: **divorced, beheaded, died, divorced, beheaded, survived**. Jane Seymour gave Henry his son, Edward, in 1537." },
    { h: "After Henry: a religious rollercoaster",
      list: ["**Edward VI** (1547–1553) – made England strongly **Protestant**.", "**Mary I** (1553–1558) – brought back **Catholicism**; about 280 Protestants were burned for heresy (‘Bloody Mary’).",
             "**Elizabeth I** (1558–1603) – a Protestant ‘**middle way**’ in the **Religious Settlement of 1559**. In **1588** the **Spanish Armada** tried to invade and was defeated."],
      table: { head: ["", "Catholic", "Protestant"], rows: [["Head of the Church", "The Pope", "The monarch (in England)"], ["Bible and services", "Latin", "English"], ["Churches", "Highly decorated", "Plain"], ["Priests", "Could not marry", "Could marry"]] } }
  ],
  people: [
    { name: "Henry VIII", dates: "1491–1547", icon: "👑", role: "King of England 1509–1547.", why: "He broke with Rome and made himself head of the Church of England." },
    { name: "Catherine of Aragon", dates: "1485–1536", icon: "👸", role: "Henry's first wife, a Spanish princess.", why: "Henry's wish to end their marriage started the break with Rome." },
    { name: "Anne Boleyn", dates: "c.1501–1536", icon: "🌹", role: "Henry's second wife and mother of Elizabeth I.", why: "She was executed in 1536 after failing to give Henry a son." },
    { name: "Thomas Cromwell", dates: "c.1485–1540", icon: "📜", role: "Henry's chief minister.", why: "He organised the break with Rome and the dissolution of the monasteries; he was executed in 1540." },
    { name: "Elizabeth I", dates: "1533–1603", icon: "👑", role: "Queen 1558–1603.", why: "Her religious settlement brought more stability, and her navy defeated the Armada." }
  ],
  timeline: [
    { d: "1509", e: "Henry VIII becomes king and marries Catherine of Aragon" },
    { d: "1517", e: "Martin Luther starts the Reformation in Germany" },
    { d: "1527", e: "Henry asks the Pope to annul his marriage" },
    { d: "1533", e: "Henry marries Anne Boleyn" },
    { d: "1534", e: "Act of Supremacy – Henry becomes head of the Church" },
    { d: "1536", e: "Dissolution of the monasteries begins; Pilgrimage of Grace" },
    { d: "1547", e: "Henry dies; Edward VI becomes king" },
    { d: "1553", e: "Mary I becomes queen" },
    { d: "1558", e: "Elizabeth I becomes queen" },
    { d: "1588", e: "Defeat of the Spanish Armada" }
  ],
  cards: [
    { q: "Why did Henry VIII want to end his marriage to Catherine of Aragon?", a: "He wanted a male heir, and he wanted to marry Anne Boleyn." },
    { q: "Why did the Pope refuse to annul Henry's marriage?", a: "Partly because Catherine's nephew, Emperor Charles V, controlled Rome." },
    { q: "What did the Act of Supremacy (1534) do?", a: "Made Henry Supreme Head of the Church of England." },
    { q: "What was the dissolution of the monasteries?", a: "Henry closing all monasteries (1536–1541) and taking their land and wealth." },
    { q: "What was the Pilgrimage of Grace?", a: "A large northern rebellion in 1536 against Henry's religious changes." },
    { q: "What happened to Henry's six wives?", a: "Divorced, beheaded, died, divorced, beheaded, survived." },
    { q: "Why was Mary I called ‘Bloody Mary’?", a: "About 280 Protestants were burned for heresy during her reign." },
    { q: "What was the Religious Settlement of 1559?", a: "Elizabeth I's Protestant ‘middle way’ for the Church." }
  ],
  quiz: [
    { q: "Who became Supreme Head of the Church of England in 1534?", options: ["Henry VIII", "The Pope", "Thomas Cromwell", "Elizabeth I"], answer: 0, explain: "The Act of Supremacy." },
    { q: "Which of Henry's wives gave birth to Edward?", options: ["Jane Seymour", "Anne Boleyn", "Catherine of Aragon", "Catherine Parr"], answer: 0, explain: "She died shortly after his birth in 1537." },
    { type: "match", q: "Match each monarch to their religion.", pairs: [["Edward VI", "strongly Protestant"], ["Mary I", "Catholic"], ["Elizabeth I", "Protestant middle way"]], explain: "England's religion changed with each ruler." },
    { q: "Who organised the dissolution of the monasteries?", options: ["Thomas Cromwell", "Thomas More", "Oliver Cromwell", "Cranmer"], answer: 0, explain: "Not to be confused with Oliver Cromwell a century later!" },
    { type: "tf", q: "Protestants believed the Bible and services should be in English.", answer: true, explain: "Catholic services were in Latin." },
    { q: "Why did Henry want the monasteries' wealth?", options: ["He needed money, and it rewarded his supporters", "To build more monasteries", "To give to the Pope"], answer: 0, explain: "Wars and court life were expensive." },
    { q: "Who started the Reformation in Germany in 1517?", options: ["Martin Luther", "Henry VIII", "The Pope", "Cranmer"], answer: 0, explain: "His 95 Theses criticised the Catholic Church." },
    { q: "What happened in 1588?", options: ["The Spanish Armada was defeated", "Henry VIII died", "The monasteries closed"], answer: 0, explain: "Under Elizabeth I." }
  ],
  sources: [
    { title: "Source A", origin: "From the Act of Supremacy, passed by Parliament in 1534.",
      text: "The Act declared that the king was “the only supreme head in earth of the Church of England”.",
      questions: [
        { q: "What does Source A tell us?", options: ["Henry, not the Pope, now controlled the Church in England", "Henry had become Catholic", "The monasteries were protected"], answer: 0, explain: "It ended the Pope's authority in England." },
        { q: "Why is a law like this a useful source?", options: ["It shows exactly what was officially decided", "It shows what everyone privately thought", "It was written by the Pope"], answer: 0, explain: "But it doesn't show how ordinary people felt about it." }] },
    { title: "Source B", origin: "A painting made around 1545 for Henry VIII, called ‘The Family of Henry VIII’.",
      text: "Henry sits on his throne with his son Edward beside him and Jane Seymour – who had died in 1537 – on his other side. His daughters Mary and Elizabeth stand further away.",
      questions: [
        { q: "Why might the painter include Jane Seymour, who had died years before?", options: ["To show Edward as the true, legitimate heir and honour his mother", "Because she was still alive", "By mistake"], answer: 0, explain: "The painting is propaganda for the Tudor line." }],
      ask: { q: "What does Source B suggest about Henry's priorities?", model: "It suggests Henry's main priority was his male heir. Edward sits closest to him, with his dead mother Jane shown as if she were still queen, while Mary and Elizabeth are placed further away. The painting was made to present Edward as the rightful next king." } }
  ],
  essays: [
    { q: "Explain why Henry VIII broke with the Roman Catholic Church.", type: "explain",
      paras: [
        { label: "Reason 1: A male heir",
          point: ["Henry needed a male heir and the Pope would not let him end his marriage.", "Henry was tall.", "Catherine was Spanish."],
          evidence: ["Catherine of Aragon had not given him a surviving son, and in 1527 the Pope refused to annul the marriage.", "The Armada was defeated in 1588.", "Mary I became queen in 1553."],
          explain: ["Breaking with Rome let Henry's own archbishop end the marriage, so he could marry Anne Boleyn in 1533 and try for a son.", "This shows Henry had a daughter.", "So Edward VI was Protestant."] },
        { label: "Reason 2: Money",
          point: ["Henry wanted the wealth of the Church.", "Churches have bells.", "Monks lived in monasteries."],
          evidence: ["From 1536 to 1541 Thomas Cromwell closed the monasteries, and their land and riches went to the king.", "Henry had six wives.", "Martin Luther wrote the 95 Theses."],
          explain: ["Controlling the Church gave Henry a huge source of money for wars and rewarding loyal nobles.", "This shows monasteries were closed.", "So the Pilgrimage of Grace succeeded."] },
        { label: "Reason 3: Power",
          point: ["Henry wanted complete power in England, with no one above him.", "Henry was the king.", "Rome is in Italy."],
          evidence: ["The 1534 Act of Supremacy made him Supreme Head of the Church of England, and Protestant ideas from Europe questioned the Pope's authority.", "Jane Seymour died in 1537.", "Elizabeth I became queen in 1558."],
          explain: ["This meant the Pope could no longer overrule or interfere with the English king.", "This shows Henry liked power.", "So the Spanish attacked."] }],
      conclusion: "Henry's desperate need for a male heir started the break, but the chance to gain money and power made it permanent.",
      model: "Henry VIII broke with Rome for several reasons. Firstly, he needed a male heir. Catherine of Aragon had no surviving son and the Pope refused to annul the marriage in 1527, so Henry broke away and married Anne Boleyn in 1533.\nSecondly, money: as head of the Church he could close the monasteries (1536–41) and take their wealth.\nFinally, power: the 1534 Act of Supremacy made him Supreme Head of the Church of England, so no foreign Pope could overrule him.\nOverall, the need for an heir started it, but money and power were strong reasons to keep the break." }
  ],
  words: [
    { w: "Reformation", syl: "Ref-or-ma-tion", say: "ref, or, may, shun", def: "The break from the Catholic Church that created Protestant churches." },
    { w: "Protestant", syl: "Prot-es-tant", say: "prot, ess, tunt", def: "A Christian who rejected the Pope's authority." },
    { w: "Catholic", syl: "Cath-o-lic", say: "cath, lick", def: "A Christian who follows the Pope." },
    { w: "monastery", syl: "mon-as-ter-y", say: "mon, uh, stree", def: "A building where monks live and pray." },
    { w: "annul", syl: "an-nul", say: "uh, nul", def: "To officially cancel, as if it never happened.", tip: "Double **nn**." }
  ]
});

/* ---------------------------------------------------------------- 14 */
secs.push({
  id: "civilwar", group: GT, icon: "⚔️", title: "The English Civil War", dates: "1642–1660",
  notes: [
    { h: "Causes",
      list: ["**Power**: **Charles I** (king from 1625) believed in the **Divine Right of Kings** – that God gave him the right to rule. From **1629 to 1640** he ruled without Parliament (**Personal Rule**).",
             "**Money**: he raised money without Parliament, especially **ship money** (a tax extended to the whole country from 1635). John Hampden refused to pay it.",
             "**Religion**: Charles married a **Catholic**, Henrietta Maria, and his Archbishop **William Laud** made churches more decorated. **Puritans** feared a return to Catholicism. Forcing a new prayer book on Scotland (1637) caused war with the Scots.",
             "**Trigger**: in **January 1642** Charles marched into Parliament to arrest **five MPs**, who had already escaped. In **August 1642** he raised his standard at Nottingham – the war had begun."] },
    { h: "The war",
      list: ["**Royalists** (‘Cavaliers’) supported the king; **Parliamentarians** (‘Roundheads’) supported Parliament.", "**1642**: Battle of **Edgehill** – no clear winner.",
             "**1644**: Parliament won at **Marston Moor**.", "**1645**: Parliament formed the **New Model Army** – well trained and paid, led by **Fairfax** and **Oliver Cromwell** – and won decisively at **Naseby**.",
             "**1646**: Charles surrendered. After a second civil war in **1648**, the army decided to put him on trial."] },
    { h: "Trial and execution",
      p: ["In January 1649 Charles was tried for **treason**. He refused to accept that the court had any power over a king. He was **executed on 30 January 1649** outside the Banqueting House in Whitehall, London."] },
    { h: "Republic and Restoration",
      list: ["England became a **republic** (no monarch). From **1653** Oliver Cromwell ruled as **Lord Protector**. Puritan rules closed theatres and restricted Christmas celebrations.",
             "Cromwell died in 1658. In **1660** the monarchy was **restored** – **Charles II** became king.",
             "**1688**: the **Glorious Revolution** – James II was replaced by William and Mary. The **Bill of Rights (1689)** limited the monarch's power: Parliament had to be called regularly and agree to taxes."] }
  ],
  people: [
    { name: "Charles I", dates: "1600–1649", icon: "👑", role: "King of England from 1625.", why: "His clashes with Parliament led to civil war, and he was the only English king to be executed." },
    { name: "Oliver Cromwell", dates: "1599–1658", icon: "🛡️", role: "Parliamentarian general and later Lord Protector.", why: "He helped win the war and ruled England without a king from 1653." },
    { name: "Thomas Fairfax", dates: "1612–1671", icon: "🐎", role: "Commander of the New Model Army.", why: "He led Parliament to victory at Naseby in 1645." },
    { name: "John Hampden", dates: "1595–1643", icon: "💷", role: "MP who refused to pay ship money.", why: "He became a symbol of resistance to the king's taxes; he was one of the five MPs." },
    { name: "Charles II", dates: "1630–1685", icon: "👑", role: "Son of Charles I, king from 1660.", why: "His return in 1660 – the Restoration – ended the republic." }
  ],
  timeline: [
    { d: "1625", e: "Charles I becomes king" },
    { d: "1629", e: "Personal Rule begins – no Parliament for 11 years" },
    { d: "1637", e: "Scottish prayer book crisis" },
    { d: "January 1642", e: "Charles tries to arrest five MPs" },
    { d: "August 1642", e: "Civil War begins" },
    { d: "1644", e: "Battle of Marston Moor" },
    { d: "1645", e: "New Model Army wins at Naseby" },
    { d: "30 January 1649", e: "Execution of Charles I" },
    { d: "1653", e: "Cromwell becomes Lord Protector" },
    { d: "1660", e: "Restoration of Charles II" }
  ],
  cards: [
    { q: "What was the Divine Right of Kings?", a: "The belief that kings get their right to rule from God." },
    { q: "What was the Personal Rule?", a: "1629–1640, when Charles I ruled without Parliament." },
    { q: "What was ship money?", a: "A tax Charles extended to the whole country without Parliament's agreement." },
    { q: "What triggered the war in 1642?", a: "Charles tried to arrest five MPs in Parliament." },
    { q: "What were the two sides called?", a: "Royalists (Cavaliers) and Parliamentarians (Roundheads)." },
    { q: "What was the New Model Army?", a: "Parliament's well-trained, professional army from 1645." },
    { q: "When was Charles I executed?", a: "30 January 1649." },
    { q: "What was the Restoration?", a: "The return of the monarchy with Charles II in 1660." }
  ],
  quiz: [
    { q: "Which battle in 1645 was decisive for Parliament?", options: ["Naseby", "Edgehill", "Hastings", "Bosworth"], answer: 0, explain: "The New Model Army crushed the Royalists." },
    { q: "Why did Puritans distrust Charles I?", options: ["He had a Catholic wife and Laud made churches more Catholic-looking", "He was a Puritan himself", "He closed the theatres"], answer: 0, explain: "They feared a return to Catholicism." },
    { type: "match", q: "Match each cause to its type.", pairs: [["Ship money", "money"], ["Laud's reforms", "religion"], ["Personal Rule", "power"], ["Arresting five MPs", "trigger"]], explain: "Money, religion, power – plus the trigger." },
    { type: "tf", q: "Cromwell became king after Charles I was executed.", answer: false, explain: "He refused the crown and ruled as Lord Protector." },
    { q: "What were the king's supporters called?", options: ["Cavaliers (Royalists)", "Roundheads", "Puritans", "Levellers"], answer: 0, explain: "Roundheads were Parliamentarians." },
    { q: "What happened in 1660?", options: ["The monarchy was restored", "Charles I was executed", "The war began"], answer: 0, explain: "Charles II became king." },
    { q: "What did the Bill of Rights (1689) do?", options: ["Limited the monarch's power and protected Parliament", "Made the king all-powerful", "Banned Parliament"], answer: 0, explain: "Parliament had to agree to taxes." },
    { q: "Where did Charles I raise his standard in 1642?", options: ["Nottingham", "London", "York", "Oxford"], answer: 0, explain: "August 1642." }
  ],
  sources: [
    { title: "Source A", origin: "Charles I speaking at the start of his trial, January 1649.",
      text: "Charles asked: “I would know by what power I am called hither” – meaning, by what lawful authority could anyone put a king on trial?",
      questions: [
        { q: "What was Charles arguing?", options: ["The court had no legal right to try a king", "He was guilty", "He wanted Cromwell to be king"], answer: 0, explain: "He believed only God could judge a king." },
        { q: "Which belief explains Charles' attitude?", options: ["The Divine Right of Kings", "Puritanism", "Republicanism"], answer: 0, explain: "He believed his power came from God, not the people." }] },
    { title: "Source B", origin: "Written for this app – a description based on a print made in 1649 showing the execution of Charles I.",
      text: "The print shows the king on a wooden scaffold outside the Banqueting House, the executioner holding up his head, and a large crowd below. Some people in the crowd faint or turn away.",
      questions: [
        { q: "What does the reaction of the crowd suggest?", options: ["Many people were shocked by the execution of a king", "Everyone celebrated", "Nobody came to watch"], answer: 0, explain: "Executing a king was unheard of." }],
      ask: { q: "Why was the execution of Charles I so shocking at the time?", model: "Most people believed kings were chosen by God, so killing one seemed to go against God and the natural order. No English king had ever been put on trial and executed by his own subjects before." } }
  ],
  essays: [
    { q: "Explain why the English Civil War broke out in 1642.", type: "explain",
      paras: [
        { label: "Reason 1: Power",
          point: ["Charles I and Parliament disagreed about who should hold power.", "Charles was short.", "Parliament met in Westminster."],
          evidence: ["Charles believed in the Divine Right of Kings and ruled without Parliament from 1629 to 1640 – the Personal Rule.", "Charles II was restored in 1660.", "Naseby was in 1645."],
          explain: ["MPs felt their rights were being ignored, so trust between king and Parliament broke down.", "This shows Charles was king.", "So the New Model Army was formed."] },
        { label: "Reason 2: Money",
          point: ["Charles raised money in ways Parliament saw as illegal.", "Money is made of coins.", "Ships sail on the sea."],
          evidence: ["He extended ship money to the whole country in 1635, and John Hampden was put on trial for refusing to pay.", "Cromwell became Lord Protector in 1653.", "The Bill of Rights was in 1689."],
          explain: ["Parliament believed taxes needed its consent, so this threatened its most important power.", "This shows ships were expensive.", "So Charles was executed."] },
        { label: "Reason 3: Religion and the trigger",
          point: ["Religious fears and the attempt to arrest five MPs pushed the country into war.", "Religion was important.", "Churches have windows."],
          evidence: ["Puritans feared Laud's reforms and the Catholic queen; then in January 1642 Charles marched into Parliament to arrest five MPs.", "Edgehill was the first battle.", "Fairfax led the New Model Army."],
          explain: ["This convinced many MPs that Charles could not be trusted, and both sides prepared for war.", "This shows Charles was Catholic.", "So the war ended in 1646."] }],
      conclusion: "Long-running arguments about power, money and religion destroyed trust, and the attempt to arrest the five MPs made war unavoidable.",
      model: "The Civil War broke out for several reasons. Firstly, power: Charles I believed in the Divine Right of Kings and ruled without Parliament from 1629 to 1640, so MPs felt their rights were ignored.\nSecondly, money: Charles collected ship money without Parliament's consent, and Hampden was tried for refusing to pay.\nThirdly, religion: Puritans feared Laud's reforms and the Catholic queen. Finally, in January 1642 Charles tried to arrest five MPs, which destroyed what trust was left.\nOverall, the long-term causes made conflict likely, and the five MPs incident triggered war." }
  ],
  words: [
    { w: "Parliament", syl: "Par-lia-ment", say: "par, luh, ment", def: "The group that makes laws, made up of MPs and lords.", tip: "There's a silent-ish **ia** in the middle: Par-**lia**-ment." },
    { w: "Royalist", syl: "Roy-al-ist", say: "roy, ul, ist", def: "A supporter of the king in the Civil War." },
    { w: "Puritan", syl: "Pu-ri-tan", say: "pyoor, ih, tun", def: "A strict Protestant who wanted a plain church." },
    { w: "treason", syl: "trea-son", say: "tree, zun", def: "The crime of betraying your country or ruler." },
    { w: "republic", syl: "re-pub-lic", say: "ree, pub, lick", def: "A country without a king or queen." }
  ]
});

/* ---------------------------------------------------------------- 15 */
secs.push({
  id: "normans", group: GM, icon: "🏹", title: "The Norman Conquest", dates: "1066–1087",
  notes: [
    { h: "Who should be king?",
      p: ["**Edward the Confessor** died on **5 January 1066** without children. Three men claimed the throne:"],
      list: ["**Harold Godwinson** – the most powerful English earl; he said Edward named him on his deathbed. He was crowned the next day.",
             "**William, Duke of Normandy** – he said Edward had promised him the throne, and that Harold had sworn an oath to support him.",
             "**Harald Hardrada** – King of Norway, a fierce Viking warrior, claiming through an earlier agreement."] },
    { h: "Three battles in 1066",
      list: ["**20 September**: Hardrada (with Harold's exiled brother Tostig) won the Battle of **Fulford** near York.",
             "**25 September**: Harold marched north and defeated and killed Hardrada at **Stamford Bridge**.",
             "**28 September**: William landed at **Pevensey** on the south coast. Harold marched his tired army back south.",
             "**14 October**: the **Battle of Hastings**. The English formed a **shield wall** on a hill. The Normans used **archers**, **cavalry** (knights on horseback) and **feigned (fake) retreats** to break it. Harold was killed and William won.",
             "William was crowned king on **Christmas Day 1066** in Westminster Abbey."] },
    { h: "How William controlled England",
      list: ["**Castles**: hundreds of **motte and bailey** castles were built quickly from earth and wood, later replaced by stone keeps such as the Tower of London.",
             "**Harrying of the North** (1069–70): after rebellions, William's army destroyed villages, crops and animals across northern England. Thousands died of starvation.",
             "**Feudal system**: the king owned all land and gave it to **barons** in return for loyalty and soldiers; barons gave land to **knights**; **peasants** (villeins) worked the land.",
             "**Domesday Book** (1086): a huge survey of land, people and animals, so William knew what everyone owned and how much tax he could raise."] }
  ],
  people: [
    { name: "William the Conqueror", dates: "c.1028–1087", icon: "⚔️", role: "Duke of Normandy who became King of England in 1066.", why: "He conquered England and changed its rulers, language, buildings and land ownership." },
    { name: "Harold Godwinson", dates: "c.1022–1066", icon: "🛡️", role: "Earl of Wessex, crowned King Harold II in January 1066.", why: "He beat Hardrada but was killed at Hastings." },
    { name: "Harald Hardrada", dates: "1015–1066", icon: "🪓", role: "King of Norway who invaded northern England.", why: "His defeat at Stamford Bridge is often seen as the end of the Viking Age." },
    { name: "Edward the Confessor", dates: "c.1003–1066", icon: "⛪", role: "King of England who died without an heir.", why: "His death led to the succession crisis of 1066." }
  ],
  timeline: [
    { d: "5 January 1066", e: "Edward the Confessor dies" },
    { d: "6 January 1066", e: "Harold Godwinson crowned king" },
    { d: "20 September 1066", e: "Battle of Fulford" },
    { d: "25 September 1066", e: "Battle of Stamford Bridge" },
    { d: "28 September 1066", e: "William lands at Pevensey" },
    { d: "14 October 1066", e: "Battle of Hastings" },
    { d: "25 December 1066", e: "William crowned king" },
    { d: "1069", e: "Harrying of the North begins" },
    { d: "1086", e: "Domesday Book" }
  ],
  cards: [
    { q: "Who were the three main claimants to the throne in 1066?", a: "Harold Godwinson, William of Normandy and Harald Hardrada." },
    { q: "Who won the Battle of Stamford Bridge?", a: "Harold Godwinson (25 September 1066)." },
    { q: "When was the Battle of Hastings?", a: "14 October 1066." },
    { q: "What Norman tactic helped break the English shield wall?", a: "Feigned (fake) retreats – plus archers and cavalry." },
    { q: "What was a motte and bailey castle?", a: "A quickly built castle with a wooden tower on a mound (motte) and an enclosed yard (bailey)." },
    { q: "What was the Harrying of the North?", a: "William's destruction of northern England in 1069–70 after rebellions." },
    { q: "What was the feudal system?", a: "Land given in return for loyalty and service: king → barons → knights → peasants." },
    { q: "Why was the Domesday Book made?", a: "To record who owned what land and resources, so William could tax them (1086)." }
  ],
  quiz: [
    { q: "Where did William land in September 1066?", options: ["Pevensey", "York", "Dover", "London"], answer: 0, explain: "On the south coast, while Harold was in the north." },
    { q: "Why was Harold's army tired at Hastings?", options: ["They had just fought at Stamford Bridge and marched south", "They had sailed from Normandy", "They had no food for a year"], answer: 0, explain: "About 250 miles in a matter of days." },
    { type: "match", q: "Match each battle to its date.", pairs: [["Fulford", "20 September"], ["Stamford Bridge", "25 September"], ["Hastings", "14 October"]], explain: "Three battles in less than a month." },
    { type: "tf", q: "Motte and bailey castles were first built of stone.", answer: false, explain: "They were built quickly from earth and wood; stone came later." },
    { q: "What was the Domesday Book?", options: ["A survey of land and resources", "A religious book", "A history of the battle"], answer: 0, explain: "Made in 1086." },
    { q: "Who did Harald Hardrada invade with?", options: ["Tostig, Harold's brother", "William", "Edward the Confessor"], answer: 0, explain: "Tostig had been exiled by Harold." },
    { q: "At the top of the feudal system was…", options: ["The king", "Knights", "Peasants", "Barons"], answer: 0, explain: "The king owned all the land." },
    { q: "When was William crowned king?", options: ["Christmas Day 1066", "14 October 1066", "5 January 1066", "1086"], answer: 0, explain: "In Westminster Abbey." }
  ],
  sources: [
    { title: "Source A", origin: "The Bayeux Tapestry, an embroidered cloth about 70 metres long, probably made in the 1070s for William's half-brother, Bishop Odo.",
      text: "One scene shows a figure apparently pulling an arrow from his eye, with the Latin words ‘Here King Harold has been killed’. It also shows Harold earlier swearing an oath on holy relics to William.",
      questions: [
        { q: "Why might the Tapestry show Harold swearing an oath to William?", options: ["To show that Harold broke his promise, so William had the right to the throne", "To show Harold was a good king", "It was made by the English"], answer: 0, explain: "It was made for a Norman, so it supports William's claim." },
        { q: "Why must historians be careful using the Tapestry?", options: ["It was made for the Normans, so it tells the story from their side", "It is a modern copy", "It shows no people"], answer: 0, explain: "It is also unclear whether the arrow figure is Harold." }],
      ask: { q: "How useful is Source A for finding out about the Norman Conquest?", model: "It is very useful because it was made within about ten years of 1066 and shows details of weapons, armour and events. However, it was made for Bishop Odo, William's half-brother, so it presents the Norman view – for example, showing Harold as an oath-breaker to justify William's invasion." } },
    { title: "Source B", origin: "Written for this app – a summary of what the monk Orderic Vitalis wrote about the Harrying of the North, around 50 years later.",
      text: "Orderic wrote that William's cruelty in the north was terrible: crops, herds and food were burned, and so many people died of hunger that he could not praise William for it.",
      questions: [
        { q: "What does Source B suggest about the Harrying of the North?", options: ["It was extremely brutal and caused mass starvation", "It was a peaceful agreement", "It only affected soldiers"], answer: 0, explain: "Even a writer who usually praised William criticised it." },
        { q: "Why might this source be seen as reliable despite being written later?", options: ["Orderic generally admired William, yet still criticised him here", "It was written by William", "It is a photograph"], answer: 0, explain: "Criticism from a usually supportive writer is significant." }] }
  ],
  essays: [
    { q: "Explain why William won the Battle of Hastings.", type: "explain",
      paras: [
        { label: "Reason 1: Harold's tired army",
          point: ["Harold's army was exhausted and weakened before the battle.", "Harold was English.", "Hastings is by the sea."],
          evidence: ["Harold had just defeated Hardrada at Stamford Bridge on 25 September and marched about 250 miles south to face William on 14 October.", "The Domesday Book was in 1086.", "William built castles."],
          explain: ["His men were tired and some soldiers had been lost, so they were less able to hold out against the Normans.", "This shows Harold could march.", "So William was crowned at Christmas."] },
        { label: "Reason 2: Norman tactics",
          point: ["William's tactics and troops broke the English shield wall.", "Normans came from France.", "Shields are made of wood."],
          evidence: ["The Normans used archers, cavalry and feigned retreats, which tempted English soldiers to leave the shield wall and chase them downhill.", "Edward the Confessor died in January.", "The Harrying of the North was in 1069."],
          explain: ["Once the shield wall broke up, the Norman knights could cut down the English soldiers.", "This shows horses were used.", "So the feudal system began."] },
        { label: "Reason 3: Luck and leadership",
          point: ["Luck and William's leadership also played a part.", "William was a duke.", "The weather can change."],
          evidence: ["Winds delayed William's crossing until Harold had gone north; during the battle William showed himself to stop a panic when it was rumoured he was dead; Harold was killed late in the day.", "Hardrada was from Norway.", "Castles had mottes."],
          explain: ["Harold's death left the English leaderless, and William's timing let him land unopposed.", "This shows the wind blew.", "So the Bayeux Tapestry was made."] }],
      conclusion: "Harold's tired army, the Normans' clever tactics and some important luck all combined to give William victory.",
      model: "William won the Battle of Hastings for several reasons. Firstly, Harold's army was exhausted after defeating Hardrada at Stamford Bridge and marching about 250 miles south.\nSecondly, Norman tactics: archers, cavalry and feigned retreats tempted English soldiers out of the shield wall, so the knights could cut them down.\nFinally, luck and leadership: the winds let William land while Harold was in the north, William calmed his troops when rumours said he was dead, and Harold's death left the English leaderless.\nOverall, it was a combination of these factors that gave William victory." }
  ],
  words: [
    { w: "conquest", syl: "con-quest", say: "con, kwest", def: "Taking control of a country by force.", tip: "**qu** together." },
    { w: "Norman", syl: "Nor-man", say: "nor, mun", def: "A person from Normandy in northern France." },
    { w: "feudal", syl: "feu-dal", say: "few, dul", def: "As in the feudal system – land in return for service.", tip: "Starts with **feu**, sounds like ‘few’." },
    { w: "harrying", syl: "har-ry-ing", say: "harr, ee, ing", def: "Attacking and destroying an area." },
    { w: "Domesday", syl: "Domes-day", say: "doomz, day", def: "As in the Domesday Book of 1086.", tip: "Spelt **Domes**day, but said ‘dooms-day’." }
  ]
});

/* ---------------------------------------------------------------- 16 */
secs.push({
  id: "medieval", group: GM, icon: "⛪", title: "Church, crown and people", dates: "1066–1509",
  notes: [
    { h: "The power of the Church",
      p: ["Almost everyone in medieval England was a Catholic Christian. People believed their actions decided whether they went to **heaven or hell**. The Church was rich and powerful: people paid a tenth of their produce (a **tithe**), and monasteries owned huge areas of land."] },
    { h: "Crown against Church: Thomas Becket",
      p: ["King **Henry II** quarrelled with his Archbishop of Canterbury, **Thomas Becket**, over whether churchmen who committed crimes should be tried in royal courts. On **29 December 1170** four knights murdered Becket in Canterbury Cathedral. He was made a saint, and Henry had to do public penance."] },
    { h: "Crown against barons: Magna Carta",
      p: ["**King John** lost lands in France, raised heavy taxes and quarrelled with the Pope. In **1215** rebel **barons** forced him to agree to **Magna Carta** at **Runnymede**. It said the king must obey the law, and promised free men the right to a fair trial. It later became a symbol of people's rights."],
      list: ["In **1265** Simon de Montfort called a parliament that included ordinary representatives from towns – an early step towards Parliament."] },
    { h: "The Black Death, 1348–1349",
      list: ["A deadly plague reached England in **June 1348**. It killed between **a third and a half** of the population.", "It was **bubonic plague**, spread by fleas on rats (and, in its pneumonic form, by coughing).",
             "People blamed **God's punishment**, bad air (**miasma**) or the planets. Remedies included prayer, flagellants whipping themselves, and sweet-smelling herbs.",
             "Afterwards there were too few workers, so peasants demanded **higher wages**. The **Statute of Labourers (1351)** tried to keep wages down."] },
    { h: "The Peasants' Revolt, 1381",
      list: ["Causes: anger at the Statute of Labourers, villeins wanting freedom, the preaching of **John Ball**, and above all a **poll tax** (1377, 1379, **1381**) that everyone had to pay.",
             "Rebels led by **Wat Tyler** marched on London. The 14-year-old king **Richard II** met them and promised to end serfdom.",
             "At **Smithfield** Wat Tyler was killed; the king broke his promises and the leaders were executed. But no more poll taxes were tried for centuries."] },
    { h: "Wars and the end of an age",
      list: ["**Hundred Years' War** with France (1337–1453), including Henry V's victory at **Agincourt** (1415).",
             "**Wars of the Roses** (1455–1487): York against Lancaster for the throne.", "**22 August 1485**: Henry Tudor defeated Richard III at **Bosworth** and became Henry VII – the first Tudor king."] }
  ],
  people: [
    { name: "Thomas Becket", dates: "c.1119–1170", icon: "⛪", role: "Archbishop of Canterbury who quarrelled with Henry II.", why: "His murder made him a saint and Canterbury a great place of pilgrimage." },
    { name: "King John", dates: "1166–1216", icon: "📜", role: "King who agreed to Magna Carta in 1215.", why: "Magna Carta set the idea that even the king must obey the law." },
    { name: "Wat Tyler", dates: "died 1381", icon: "🔥", role: "Leader of the Peasants' Revolt.", why: "He was killed at Smithfield while negotiating with Richard II." },
    { name: "Richard II", dates: "1367–1400", icon: "👑", role: "King who faced the Peasants' Revolt aged 14.", why: "He calmed the rebels with promises he later broke." },
    { name: "Henry VII", dates: "1457–1509", icon: "🌹", role: "Henry Tudor, who won the Battle of Bosworth.", why: "He ended the Wars of the Roses and began the Tudor dynasty." }
  ],
  timeline: [
    { d: "29 December 1170", e: "Murder of Thomas Becket" },
    { d: "15 June 1215", e: "Magna Carta agreed at Runnymede" },
    { d: "1265", e: "Simon de Montfort's parliament" },
    { d: "1337", e: "Hundred Years' War begins" },
    { d: "June 1348", e: "Black Death reaches England" },
    { d: "1351", e: "Statute of Labourers" },
    { d: "June 1381", e: "Peasants' Revolt" },
    { d: "1415", e: "Battle of Agincourt" },
    { d: "1455", e: "Wars of the Roses begin" },
    { d: "22 August 1485", e: "Battle of Bosworth – Henry VII becomes king" }
  ],
  cards: [
    { q: "What was a tithe?", a: "A tenth of people's produce or income, paid to the Church." },
    { q: "Why did Henry II and Thomas Becket quarrel?", a: "Over whether churchmen who committed crimes should be tried in royal courts." },
    { q: "What was Magna Carta?", a: "A 1215 agreement forced on King John that said the king must obey the law." },
    { q: "How many people did the Black Death kill in England?", a: "Between a third and a half of the population." },
    { q: "What did medieval people think caused the Black Death?", a: "God's punishment, bad air (miasma) or the planets." },
    { q: "What was the Statute of Labourers?", a: "A 1351 law trying to keep wages at pre-plague levels." },
    { q: "What triggered the Peasants' Revolt?", a: "The 1381 poll tax." },
    { q: "What happened at Bosworth in 1485?", a: "Henry Tudor defeated Richard III and became Henry VII." }
  ],
  quiz: [
    { q: "Where was Thomas Becket murdered?", options: ["Canterbury Cathedral", "Westminster Abbey", "York Minster", "The Tower of London"], answer: 0, explain: "On 29 December 1170." },
    { q: "Which king agreed to Magna Carta?", options: ["King John", "Henry II", "Richard II", "William I"], answer: 0, explain: "In 1215 at Runnymede." },
    { type: "match", q: "Match each event to its date.", pairs: [["Becket murdered", "1170"], ["Magna Carta", "1215"], ["Black Death", "1348"], ["Peasants' Revolt", "1381"]], explain: "Key medieval dates." },
    { q: "What actually caused the Black Death?", options: ["Bacteria spread by fleas on rats", "Bad air", "The planets", "God's anger"], answer: 0, explain: "Medieval people didn't know about germs." },
    { type: "tf", q: "After the Black Death, peasants could demand higher wages because workers were scarce.", answer: true, explain: "That's why the government passed the Statute of Labourers." },
    { q: "Who led the Peasants' Revolt?", options: ["Wat Tyler", "Simon de Montfort", "Thomas Becket", "Henry Tudor"], answer: 0, explain: "With John Ball's preaching inspiring the rebels." },
    { q: "What was a poll tax?", options: ["A tax that everyone had to pay, rich or poor", "A tax on land only", "A Church donation"], answer: 0, explain: "It hit the poor hardest." },
    { q: "Which family won the Wars of the Roses?", options: ["The Tudors", "The Normans", "The Stuarts"], answer: 0, explain: "Henry Tudor united the houses of Lancaster and York." }
  ],
  sources: [
    { title: "Source A", origin: "From clause 39 of Magna Carta, 1215 (translated from Latin).",
      text: "“No free man shall be seized or imprisoned, or stripped of his rights” – except by the lawful judgement of his equals or by the law of the land.",
      questions: [
        { q: "What right does this clause protect?", options: ["The right to a fair trial", "The right to vote", "The right to free food"], answer: 0, explain: "The king could not just lock people up." },
        { q: "Who did Magna Carta mainly help in 1215?", options: ["The barons and free men – not most peasants", "Everyone equally", "Only the king"], answer: 0, explain: "Most peasants were not ‘free men’." }],
      ask: { q: "Why is Magna Carta still seen as important today?", model: "It established that even the king must obey the law and that people have a right to a fair trial. Although it mainly helped the barons in 1215, these ideas later influenced Parliament, the USA's Constitution and modern human rights." } },
    { title: "Source B", origin: "A saying used by the priest John Ball in his sermons to the rebels in 1381.",
      text: "“When Adam delved and Eve span, who was then the gentleman?” – meaning, when the first people dug (delved) and spun cloth, there were no lords.",
      questions: [
        { q: "What was John Ball's message?", options: ["Everyone was born equal, so lords and serfdom were wrong", "Peasants should obey their lords", "Adam was a gentleman"], answer: 0, explain: "He challenged the whole feudal order." },
        { q: "Why would this message alarm the king and nobles?", options: ["It questioned the right of the rich to rule over the poor", "It was about farming", "It praised the king"], answer: 0, explain: "Ball was executed after the revolt." }] }
  ],
  essays: [
    { q: "‘The Black Death changed life for ordinary people in England.’ How far do you agree?", type: "howfar",
      paras: [
        { label: "Agree: wages and freedom",
          point: ["The Black Death gave surviving peasants more power.", "The Black Death was a disease.", "Rats lived in towns."],
          evidence: ["So many people died that labour was scarce; peasants demanded higher wages and some moved to find better-paid work.", "Becket was murdered in 1170.", "Magna Carta was in 1215."],
          explain: ["This weakened the feudal system, because lords had to compete for workers.", "This shows many died.", "So Henry VII became king."] },
        { label: "Disagree: the lords fought back",
          point: ["However, the government and lords tried hard to stop things changing.", "Lords were rich.", "Laws are made by kings."],
          evidence: ["The Statute of Labourers (1351) tried to keep wages at pre-plague levels, and lords still controlled land and justice.", "Agincourt was in 1415.", "William built castles."],
          explain: ["In the short term, many peasants' lives stayed hard, and their anger grew.", "This shows laws existed.", "So the plague ended."] },
        { label: "Longer-term change: the Peasants' Revolt",
          point: ["The Black Death helped cause the Peasants' Revolt, which had longer-term effects.", "1381 was in the 1300s.", "Peasants farmed."],
          evidence: ["Anger at the Statute of Labourers and the 1381 poll tax led to the revolt; no new poll taxes were tried for centuries and serfdom slowly died out.", "Simon de Montfort called a parliament in 1265.", "The Hundred Years' War began in 1337."],
          explain: ["Over time, ordinary people gained more freedom, even though the revolt itself failed.", "This shows taxes were unpopular.", "So the Tudors won."] }],
      conclusion: "I mostly agree: the Black Death did not change everything at once, but by making workers scarce it slowly weakened the feudal system and gave ordinary people more freedom.",
      model: "The Black Death did change life for ordinary people. Labour became scarce, so surviving peasants demanded higher wages and some moved to find better work, weakening the feudal system.\nHowever, lords fought back. The Statute of Labourers (1351) tried to keep wages down, and lords still controlled land and justice, so many peasants' lives stayed hard.\nIn the longer term, anger at these laws and the poll tax led to the Peasants' Revolt of 1381. Although it failed, no new poll taxes were tried for centuries and serfdom gradually died out.\nOverall, I mostly agree – the change was slow, but the Black Death gave ordinary people more power over time." }
  ],
  words: [
    { w: "medieval", syl: "me-di-e-val", say: "med, ee, ee, vul", def: "From the Middle Ages (about 500–1500)." },
    { w: "archbishop", syl: "arch-bish-op", say: "arch, bish, up", def: "A very senior bishop, like the Archbishop of Canterbury." },
    { w: "plague", syl: "plague", say: "playg", def: "A deadly disease that spreads quickly.", tip: "Ends in silent **-ue**." },
    { w: "revolt", syl: "re-volt", say: "ree, volt", def: "An uprising against those in power." },
    { w: "peasant", syl: "peas-ant", say: "pez, unt", def: "A poor farm worker.", tip: "Starts with **peas**!" }
  ]
});

})(window.SUBJECT.parts[0].sections);
