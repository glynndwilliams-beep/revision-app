/* History – Year 9 (KS3). The 20th century, part 1: First World War to the rise of Hitler.
   Format: notes, people (name, dates, icon, role, why), timeline (d, e), cards, quiz,
   sources (title, origin, text, questions, ask), essays (q, type 'explain' | 'howfar', paras [{label, point, evidence, explain}] – the first option is the best one), words.
   Sources marked "written for this app" are descriptions, not real documents. */
(function (secs) {
const G = "The 20th century";

/* ---------------------------------------------------------------- 1 */
secs.push({
  id: "ww1causes", group: G, icon: "💥", title: "Causes of the First World War", dates: "1914",
  notes: [
    { h: "Europe in 1914",
      p: ["By 1914 the great powers of Europe were split into two armed groups:"],
      list: ["**Triple Alliance** (1882): Germany, Austria-Hungary and Italy.", "**Triple Entente** (completed 1907): Britain, France and Russia."],
      tip: "Italy didn't fight with Germany in 1914 – it joined the Allies in 1915." },
    { h: "Long-term causes: MAIN",
      list: ["**Militarism** – countries built up huge armies and navies. Britain and Germany had a **naval race**; Britain launched the powerful battleship **HMS Dreadnought** in 1906. Germany planned a quick war using the **Schlieffen Plan**.",
             "**Alliances** – countries promised to defend each other, so a small conflict could quickly drag everyone in.",
             "**Imperialism** – competition for **colonies** and empire caused jealousy and crises, for example over Morocco in 1905 and 1911.",
             "**Nationalism** – strong pride in your own nation. In the Balkans, **Serbian nationalists** wanted to unite Slav people, which threatened Austria-Hungary. Austria-Hungary took over Bosnia in 1908."],
      tip: "Remember **MAIN**: Militarism, Alliances, Imperialism, Nationalism." },
    { h: "The trigger: Sarajevo",
      p: ["On **28 June 1914**, **Archduke Franz Ferdinand**, heir to the throne of Austria-Hungary, and his wife Sophie were shot dead in **Sarajevo**, Bosnia, by **Gavrilo Princip**, a young Bosnian Serb nationalist."] },
    { h: "From assassination to world war",
      list: ["Austria-Hungary blamed Serbia and **declared war on Serbia** on 28 July 1914.", "**Russia** began mobilising its army to support Serbia.",
             "**Germany** declared war on Russia (1 August) and France (3 August).", "To attack France quickly (the Schlieffen Plan), Germany **invaded Belgium**.",
             "Britain had promised in the **1839 Treaty of London** to protect Belgium, so **Britain declared war on Germany on 4 August 1914**."] }
  ],
  people: [
    { name: "Archduke Franz Ferdinand", dates: "1863–1914", icon: "🎖️", role: "Heir to the throne of Austria-Hungary, assassinated in Sarajevo in June 1914.", why: "His murder was the trigger that turned tension into war." },
    { name: "Gavrilo Princip", dates: "1894–1918", icon: "🔫", role: "Bosnian Serb nationalist who shot the Archduke.", why: "He wanted Bosnia free of Austria-Hungary. His shots set off the July Crisis." },
    { name: "Kaiser Wilhelm II", dates: "1859–1941", icon: "👑", role: "Emperor of Germany who built up the German navy.", why: "His desire for an empire and a big navy alarmed Britain and fuelled the naval race." },
    { name: "Alfred von Schlieffen", dates: "1833–1913", icon: "🗺️", role: "German general whose plan was to defeat France quickly by going through Belgium.", why: "Invading Belgium brought Britain into the war." }
  ],
  timeline: [
    { d: "1882", e: "Triple Alliance formed (Germany, Austria-Hungary, Italy)" },
    { d: "1904", e: "Entente Cordiale between Britain and France" },
    { d: "1906", e: "Britain launches HMS Dreadnought" },
    { d: "1907", e: "Triple Entente completed (Britain, France, Russia)" },
    { d: "1908", e: "Austria-Hungary takes over Bosnia" },
    { d: "28 June 1914", e: "Franz Ferdinand assassinated in Sarajevo" },
    { d: "28 July 1914", e: "Austria-Hungary declares war on Serbia" },
    { d: "4 August 1914", e: "Germany invades Belgium; Britain declares war on Germany" }
  ],
  cards: [
    { q: "Which countries were in the Triple Entente?", a: "Britain, France and Russia." },
    { q: "Which countries were in the Triple Alliance?", a: "Germany, Austria-Hungary and Italy." },
    { q: "What does MAIN stand for?", a: "Militarism, Alliances, Imperialism, Nationalism." },
    { q: "Who was assassinated on 28 June 1914?", a: "Archduke Franz Ferdinand, heir to the throne of Austria-Hungary." },
    { q: "Who shot Franz Ferdinand?", a: "Gavrilo Princip, a Bosnian Serb nationalist." },
    { q: "What was the Schlieffen Plan?", a: "Germany's plan to defeat France quickly by going through Belgium, then turn on Russia." },
    { q: "Why did Britain declare war on Germany?", a: "Germany invaded Belgium, which Britain had promised to protect (Treaty of London, 1839)." },
    { q: "What was HMS Dreadnought?", a: "A powerful British battleship (1906) that started a naval race with Germany." }
  ],
  quiz: [
    { q: "Where was Franz Ferdinand assassinated?", options: ["Sarajevo", "Berlin", "Vienna", "Paris"], answer: 0, explain: "Sarajevo was the capital of Bosnia, which Austria-Hungary had taken over in 1908." },
    { q: "Which country did Germany invade to attack France?", options: ["Belgium", "Spain", "Italy", "Switzerland"], answer: 0, explain: "The Schlieffen Plan went through Belgium to avoid France's strong border defences." },
    { type: "match", q: "Match each long-term cause to an example.", pairs: [["Militarism", "the naval race"], ["Alliances", "Triple Entente"], ["Imperialism", "competition for colonies"], ["Nationalism", "Serbian pride"]], explain: "MAIN – the four long-term causes." },
    { q: "When did Britain declare war on Germany?", options: ["4 August 1914", "28 June 1914", "11 November 1918", "1 September 1939"], answer: 0, explain: "The day Germany invaded Belgium." },
    { type: "tf", q: "Italy fought on Germany's side from the start of the war.", answer: false, explain: "Italy stayed out in 1914 and joined the Allies in 1915." },
    { q: "Which country mobilised its army to support Serbia?", options: ["Russia", "Britain", "Italy", "Belgium"], answer: 0, explain: "Russia saw itself as the protector of Slav peoples like the Serbs." },
    { q: "Which was the short-term trigger of the war?", options: ["The assassination of Franz Ferdinand", "The naval race", "The Triple Entente", "The Moroccan crises"], answer: 0, explain: "The others are long-term causes." },
    { q: "Why did alliances make war more likely?", options: ["A small conflict could drag in all the allies", "They made armies smaller", "They ended the naval race"], answer: 0, explain: "One country's war became its allies' war too." }
  ],
  sources: [
    { title: "Source A", origin: "A British recruiting poster from 1914, titled ‘The Scrap of Paper’.",
      text: "The poster shows the 1839 Treaty of London with the signatures and seals of the countries that promised to protect Belgium. It reminds readers that Germany's Chancellor had called the treaty ‘a scrap of paper’, and asks men to fight for it.",
      questions: [
        { q: "What is the main purpose of this poster?", options: ["To persuade men to join the army", "To explain the Schlieffen Plan", "To show that Belgium started the war"], answer: 0, explain: "It is a recruiting poster – it uses Germany's broken promise to make men angry enough to volunteer." },
        { q: "What does the poster suggest about Germany?", options: ["Germany could not be trusted to keep its promises", "Germany wanted to protect Belgium", "Germany was Britain's ally"], answer: 0, explain: "Calling a treaty ‘a scrap of paper’ suggests Germany didn't take its promises seriously." }],
      ask: { q: "How useful is Source A for finding out why Britain went to war in 1914?", model: "It is useful because it shows the official British reason for war – Germany broke the treaty protecting Belgium. But it is propaganda made to recruit soldiers, so it only gives the British side and doesn't mention other reasons, such as Britain's rivalry with Germany over the navy and empire." } },
    { title: "Source B", origin: "Written for this app – a description of a typical kind of cartoon from 1914.",
      text: "A cartoon shows a line of men standing on a cliff edge, each labelled with a country and tied to the next with rope. The man labelled ‘Serbia’ has fallen, and is pulling the others over the edge one by one.",
      questions: [
        { q: "Which cause of the war is the cartoon about?", options: ["Alliances", "Imperialism", "The naval race"], answer: 0, explain: "The ropes show how the alliance system tied countries together." },
        { q: "What is the cartoonist's message?", options: ["One small conflict dragged all of Europe into war", "Serbia was the strongest country", "The war could easily have been avoided by Britain alone"], answer: 0, explain: "Serbia falling pulls everyone else down." }] }
  ],
  essays: [
    { q: "Explain why the First World War broke out in 1914.", type: "explain",
      paras: [
        { label: "Reason 1: Alliances",
          point: ["The alliance system turned a local quarrel into a European war.", "Alliances were signed in the 1800s.", "Some countries liked each other more than others."],
          evidence: ["When Austria-Hungary declared war on Serbia, Russia mobilised to help Serbia, then Germany declared war on Russia and France.", "HMS Dreadnought was launched in 1906.", "The war ended on 11 November 1918."],
          explain: ["This meant that one assassination quickly drew in all the great powers, because each was bound to support its allies.", "This shows the war was very long.", "This means the alliances were important."] },
        { label: "Reason 2: Militarism",
          point: ["Militarism made countries ready – and willing – to fight.", "Germany had a Kaiser.", "Armies wore different uniforms."],
          evidence: ["Britain and Germany were in a naval race, and Germany had the Schlieffen Plan ready to attack France through Belgium.", "Franz Ferdinand was shot in Sarajevo.", "Italy joined the Allies in 1915."],
          explain: ["Because the plans relied on striking first, Germany invaded Belgium quickly, which brought Britain into the war.", "So the navy was very big.", "This explains what happened at the end of the war."] },
        { label: "Reason 3: The trigger",
          point: ["The assassination of Franz Ferdinand was the short-term trigger.", "Sarajevo is a city in Bosnia.", "Princip was young."],
          evidence: ["On 28 June 1914 Gavrilo Princip shot the Archduke; Austria-Hungary blamed Serbia and declared war on 28 July.", "The Triple Alliance was formed in 1882.", "Britain had colonies around the world."],
          explain: ["It gave Austria-Hungary an excuse to attack Serbia, which set off the chain reaction of the alliances.", "This shows the Archduke was important.", "So Bosnia was part of Austria-Hungary."] }],
      conclusion: "The long-term causes – especially alliances and militarism – made a big war likely, but it was the assassination in Sarajevo that started the chain reaction.",
      model: "The First World War broke out for several connected reasons. Firstly, the alliance system meant that a local quarrel quickly spread. When Austria-Hungary declared war on Serbia, Russia mobilised to help Serbia, so Germany declared war on Russia and France.\nSecondly, militarism made countries ready to fight. Germany's Schlieffen Plan relied on attacking France quickly through Belgium. When Germany invaded Belgium, Britain declared war because of the 1839 Treaty of London.\nFinally, the trigger was the assassination of Archduke Franz Ferdinand on 28 June 1914, which gave Austria-Hungary its excuse to attack Serbia.\nOverall, the long-term causes made war likely, but the assassination set off the chain reaction." }
  ],
  words: [
    { w: "alliance", syl: "al-li-ance", say: "uh, lie, unce", def: "An agreement between countries to support each other.", tip: "Double **ll**, ends in **-ance**." },
    { w: "militarism", syl: "mil-i-ta-rism", say: "mil, ih, tuh, rizm", def: "Building up armed forces and being ready to use them." },
    { w: "imperialism", syl: "im-pe-ri-al-ism", say: "im, peer, ee, ul, izm", def: "Building an empire by taking control of other lands." },
    { w: "nationalism", syl: "na-tion-al-ism", say: "nash, un, ul, izm", def: "Strong pride in your own nation." },
    { w: "assassination", syl: "as-sas-si-na-tion", say: "uh, sass, ih, nay, shun", def: "The murder of an important person.", tip: "Two sets of double **ss**: a**ss**a**ss**ination." }
  ]
});

/* ---------------------------------------------------------------- 2 */
secs.push({
  id: "westernfront", group: G, icon: "🪖", title: "The Western Front and the home front", dates: "1914–1918",
  notes: [
    { h: "Why trenches?",
      p: ["The **Schlieffen Plan failed**: Belgium resisted, the British Expeditionary Force (BEF) fought at **Mons**, Russia mobilised faster than expected, and the French and British stopped the Germans at the **Battle of the Marne** (September 1914).",
          "Both sides **dug trenches** to protect themselves. By the end of 1914 a line of trenches stretched from the Channel coast to Switzerland – the **Western Front**."] },
    { h: "Life in the trenches",
      list: ["Front-line, support and reserve trenches, with **no man's land** and barbed wire between the two sides.", "Soldiers rotated between the front line and rest behind the lines.",
             "Problems: **rats**, **lice**, mud, cold, boredom, **trench foot** (rotting feet from standing in water) and **shell shock** (what we would now call trauma)."] },
    { h: "Weapons",
      list: ["**Artillery** (big guns) caused most casualties.", "**Machine guns** made attacking across no man's land deadly.",
             "**Poison gas** was first used by Germany at **Ypres in April 1915** (chlorine, then phosgene and mustard gas). Gas masks were soon issued.",
             "**Tanks** were first used by Britain at the Somme in **September 1916**.", "**Aircraft** were used for spotting and later for fighting."] },
    { h: "The Battle of the Somme, 1916",
      list: ["Led by **General Douglas Haig**. Aims: relieve pressure on the French at **Verdun** and break through the German lines.",
             "A week-long bombardment failed to destroy the German barbed wire and deep dugouts.",
             "On **1 July 1916** the British suffered about **57,000 casualties – around 19,000 killed** – the worst day in British army history.",
             "By November the Allies had advanced only about **6 miles (10 km)**."] },
    { h: "The home front",
      list: ["At first the army relied on **volunteers** (the Kitchener poster). **Conscription** began in **1916**.", "**DORA** (Defence of the Realm Act, 1914) gave the government power to censor news and take over factories and land.",
             "Hundreds of thousands of **women** worked in **munitions factories** and other jobs men had done.", "**Rationing** of foods like sugar and meat began in **1918**."] },
    { h: "How the war ended",
      list: ["The **USA** joined the war in **April 1917**.", "Russia left after its revolution (1917–1918).", "Germany's **Spring Offensive** (March 1918) failed; the Allies pushed back in the **Hundred Days Offensive**.",
             "The **armistice** (ceasefire) began at **11 a.m. on 11 November 1918**. Around 10 million soldiers had died."] }
  ],
  people: [
    { name: "Douglas Haig", dates: "1861–1928", icon: "🎖️", role: "Commander of the British army on the Western Front from December 1915.", why: "He led the Somme and Passchendaele. Some called him ‘the Butcher of the Somme’; others say he helped win the war in 1918." },
    { name: "Lord Kitchener", dates: "1850–1916", icon: "👉", role: "Secretary of State for War who appeared on the famous recruiting poster.", why: "His campaign recruited over a million volunteers by early 1915." },
    { name: "Wilfred Owen", dates: "1893–1918", icon: "✒️", role: "Soldier and war poet, killed a week before the armistice.", why: "His poems, like ‘Dulce et Decorum Est’, describe the horror of the trenches and gas." },
    { name: "Walter Tull", dates: "1888–1918", icon: "⚽", role: "Professional footballer and one of the first Black officers in the British Army.", why: "He was promoted despite rules against non-white officers and was killed in 1918." }
  ],
  timeline: [
    { d: "23 August 1914", e: "Battle of Mons – the BEF's first battle" },
    { d: "September 1914", e: "Battle of the Marne stops the German advance" },
    { d: "April 1915", e: "Germany first uses poison gas at Ypres" },
    { d: "January 1916", e: "Conscription introduced in Britain" },
    { d: "1 July 1916", e: "First day of the Battle of the Somme" },
    { d: "15 September 1916", e: "Tanks used for the first time, at the Somme" },
    { d: "6 April 1917", e: "The USA declares war on Germany" },
    { d: "11 November 1918", e: "Armistice – the fighting stops" }
  ],
  cards: [
    { q: "Why were trenches dug?", a: "The Schlieffen Plan failed and both sides dug in to protect themselves; neither could break through." },
    { q: "What was no man's land?", a: "The ground between the two sides' front-line trenches." },
    { q: "What is trench foot?", a: "A painful condition where feet rot from standing in cold water and mud." },
    { q: "When and where was poison gas first used?", a: "By Germany at Ypres in April 1915." },
    { q: "How many British casualties were there on 1 July 1916?", a: "About 57,000, including around 19,000 killed." },
    { q: "When were tanks first used?", a: "September 1916, by Britain at the Somme." },
    { q: "When did conscription begin in Britain?", a: "1916." },
    { q: "When did the armistice begin?", a: "11 a.m. on 11 November 1918." },
    { q: "What was DORA?", a: "The Defence of the Realm Act (1914), giving the government wartime powers like censorship." }
  ],
  quiz: [
    { q: "Who commanded the British army at the Somme?", options: ["Douglas Haig", "Lord Kitchener", "Winston Churchill", "David Lloyd George"], answer: 0, explain: "Haig took command in December 1915." },
    { q: "What caused most casualties on the Western Front?", options: ["Artillery", "Poison gas", "Tanks", "Aircraft"], answer: 0, explain: "Big guns caused the majority of deaths and wounds." },
    { q: "Why did Haig launch the Somme offensive?", options: ["To relieve the French at Verdun and break through", "To capture Berlin", "To test new aircraft"], answer: 0, explain: "The French were under huge pressure at Verdun." },
    { type: "tf", q: "The week-long bombardment before the Somme destroyed most of the German barbed wire.", answer: false, explain: "Much of the wire and the deep German dugouts survived." },
    { type: "match", q: "Match each event to its date.", pairs: [["Poison gas first used", "1915"], ["Battle of the Somme", "1916"], ["USA joins the war", "1917"], ["Armistice", "1918"]], explain: "One big event for each year of the war." },
    { q: "What did women do on the home front?", options: ["Worked in munitions factories and other jobs", "Fought in the trenches", "Ran the government"], answer: 0, explain: "‘Munitionettes’ made shells – dangerous work." },
    { q: "When did the USA join the war?", options: ["1917", "1914", "1916", "1918"], answer: 0, explain: "April 1917." },
    { q: "What was shell shock?", options: ["Mental trauma from the stress of war", "An injury from a shell", "A type of gas"], answer: 0, explain: "Today we might call it post-traumatic stress." }
  ],
  sources: [
    { title: "Source A", origin: "A British recruiting poster, 1914.",
      text: "The poster shows Lord Kitchener, the Secretary of State for War, staring out and pointing straight at the viewer, with the words ‘Your country needs you’.",
      questions: [
        { q: "Why does Kitchener point at the viewer?", options: ["To make each man feel personally asked to join", "To show where the war is", "To warn people about spies"], answer: 0, explain: "The pointing finger makes the message feel personal." },
        { q: "Why was this poster needed in 1914?", options: ["Britain relied on volunteers until 1916", "Women wanted to join the army", "The war had already ended"], answer: 0, explain: "Conscription didn't start until 1916." }],
      ask: { q: "What can you learn from Source A about Britain in 1914?", model: "Source A shows that in 1914 Britain needed men to volunteer, because there was no conscription until 1916. It also suggests Kitchener was well known and trusted, since the government used his face to persuade men to join." } },
    { title: "Source B", origin: "From ‘Dulce et Decorum Est’, a poem written in 1917–18 by Wilfred Owen, a soldier on the Western Front.",
      text: "“Gas! GAS! Quick, boys!” – the poem describes soldiers fumbling to put on their gas masks, and one man who is too slow and dies.",
      questions: [
        { q: "What does the source show about gas attacks?", options: ["They caused panic and horrific deaths", "They were harmless", "Only officers were affected"], answer: 0, explain: "The poem shows fear, rush and suffering." },
        { q: "Why might this source be reliable?", options: ["Owen was a soldier who saw gas attacks himself", "It was written by the government", "It is a poster"], answer: 0, explain: "He was an eyewitness, although a poem is written to make readers feel strongly." }] }
  ],
  essays: [
    { q: "How far was the Battle of the Somme a failure for Britain?", type: "howfar",
      paras: [
        { label: "A failure",
          point: ["The Somme was a failure because of the huge number of casualties for very little gain.", "The Somme is a river in France.", "Haig was a general."],
          evidence: ["On the first day there were about 57,000 British casualties, and by November the Allies had advanced only about 6 miles.", "Tanks were first used in September 1916.", "The USA joined the war in 1917."],
          explain: ["So Haig's aim of breaking through the German lines was not achieved, at a terrible human cost.", "This shows the battle was in France.", "So the war lasted four years."] },
        { label: "A success",
          point: ["However, the Somme did achieve some important aims.", "The battle lasted until November.", "Lots of soldiers fought."],
          evidence: ["It relieved the pressure on the French at Verdun and caused around half a million German casualties.", "Soldiers lived in trenches with rats and lice.", "Lord Kitchener was on a poster."],
          explain: ["This weakened the German army and helped the Allies win in 1918, so it was not a complete failure.", "This shows trench life was hard.", "So more men volunteered."] }],
      conclusion: "Overall, the Somme was mostly a failure because it did not break through and cost so many lives – but it did weaken Germany and help save Verdun, so it was not a total failure.",
      model: "The Battle of the Somme can be seen as a failure. On 1 July 1916 the British suffered about 57,000 casualties, and by November they had advanced only about 6 miles. Haig's aim of breaking through was not achieved.\nHowever, the Somme did achieve some aims. It relieved pressure on the French at Verdun and caused heavy German losses, which weakened the German army and helped the Allies win in 1918.\nOverall, I mostly agree it was a failure because of the enormous cost for little land, but it was not a complete failure because it wore down Germany." }
  ],
  words: [
    { w: "trench", syl: "trench", say: "trench", def: "A long, deep ditch dug to protect soldiers." },
    { w: "conscription", syl: "con-scrip-tion", say: "con, skrip, shun", def: "Forcing people by law to join the armed forces." },
    { w: "artillery", syl: "ar-til-ler-y", say: "ar, til, uh, ree", def: "Big guns that fire shells.", tip: "Double **ll**." },
    { w: "armistice", syl: "ar-mis-tice", say: "ar, miss, tiss", def: "An agreement to stop fighting." },
    { w: "casualties", syl: "cas-u-al-ties", say: "kazh, you, ul, teez", def: "People killed, wounded or missing in war." }
  ]
});

/* ---------------------------------------------------------------- 3 */
secs.push({
  id: "versailles", group: G, icon: "🖋️", title: "The Treaty of Versailles", dates: "1919",
  notes: [
    { h: "The Big Three",
      p: ["In January 1919 the winners met at the **Paris Peace Conference**. Germany was not allowed to take part. The decisions were made by the **Big Three**:"],
      list: ["**Woodrow Wilson** (USA) wanted a fair peace based on his **Fourteen Points** and a **League of Nations** to keep peace.",
             "**Georges Clemenceau** (France) wanted to punish Germany and make France safe – much of the fighting had taken place in France.",
             "**David Lloyd George** (Britain) wanted Germany punished but not destroyed, so it could trade with Britain. Many British voters wanted to ‘make Germany pay’."] },
    { h: "The terms – remember LAAR",
      list: ["**Land**: Germany lost about 13% of its European land, including **Alsace-Lorraine** to France and land to Poland (the **Polish Corridor**). Its colonies were taken away. Union with Austria (**Anschluss**) was banned.",
             "**Army**: limited to **100,000 men**, no conscription, no tanks, no air force, no submarines and only six battleships. The **Rhineland** was **demilitarised** (no German troops allowed).",
             "**Article 231 (War Guilt)**: Germany had to accept the blame for the war.",
             "**Reparations**: Germany had to pay for the damage – set in 1921 at **£6,600 million**."],
      p2: ["The treaty was signed on **28 June 1919** in the Hall of Mirrors at the Palace of Versailles – five years to the day after the Sarajevo assassination."] },
    { h: "German reactions",
      list: ["Germans called it a **Diktat** – a dictated peace, because they had no say.", "Many felt humiliated by the War Guilt Clause and thought reparations would ruin the economy.",
             "Some blamed the new government's leaders – the ‘**November Criminals**’ – and believed the myth that the army had been ‘stabbed in the back’."] },
    { h: "The League of Nations",
      p: ["The **League of Nations** first met in **1920** to settle disputes peacefully. But the **USA never joined**, and Germany was not allowed to join at first, which weakened it."] }
  ],
  people: [
    { name: "Woodrow Wilson", dates: "1856–1924", icon: "🇺🇸", role: "US President who wrote the Fourteen Points.", why: "He wanted a fair peace and the League of Nations, but the US Senate refused to join the League." },
    { name: "Georges Clemenceau", dates: "1841–1929", icon: "🇫🇷", role: "French Prime Minister, nicknamed ‘the Tiger’.", why: "He pushed for harsh terms to weaken Germany and protect France." },
    { name: "David Lloyd George", dates: "1863–1945", icon: "🇬🇧", role: "British Prime Minister at the peace conference.", why: "He tried to find a middle way between Wilson and Clemenceau." },
    { name: "Friedrich Ebert", dates: "1871–1925", icon: "🏛️", role: "First President of Germany's new democratic Weimar Republic.", why: "His government had to accept the treaty, so it was blamed for it." }
  ],
  timeline: [
    { d: "8 January 1918", e: "Wilson announces his Fourteen Points" },
    { d: "11 November 1918", e: "Armistice ends the fighting" },
    { d: "January 1919", e: "Paris Peace Conference opens" },
    { d: "28 June 1919", e: "Treaty of Versailles signed" },
    { d: "January 1920", e: "League of Nations meets for the first time" },
    { d: "1921", e: "Reparations set at £6,600 million" }
  ],
  cards: [
    { q: "Who were the Big Three?", a: "Wilson (USA), Clemenceau (France) and Lloyd George (Britain)." },
    { q: "What did Clemenceau want?", a: "To punish Germany harshly and keep France safe." },
    { q: "What did Wilson want?", a: "A fair peace based on his Fourteen Points, and a League of Nations." },
    { q: "What does LAAR stand for?", a: "Land, Army, Article 231 (war guilt), Reparations." },
    { q: "How big could the German army be?", a: "100,000 men, with no conscription." },
    { q: "What was Article 231?", a: "The War Guilt Clause – Germany had to accept blame for the war." },
    { q: "How much were reparations set at in 1921?", a: "£6,600 million." },
    { q: "Why did Germans call the treaty a Diktat?", a: "It was forced on them – they had no say in it." }
  ],
  quiz: [
    { q: "Which region did Germany lose to France?", options: ["Alsace-Lorraine", "The Rhineland", "Bavaria", "The Saar"], answer: 0, explain: "France had lost it to Germany in 1871." },
    { q: "Who wanted the harshest treatment of Germany?", options: ["Clemenceau", "Wilson", "Lloyd George"], answer: 0, explain: "France had suffered the most damage." },
    { type: "match", q: "Match each leader to their country.", pairs: [["Wilson", "USA"], ["Clemenceau", "France"], ["Lloyd George", "Britain"]], explain: "The Big Three." },
    { q: "What did the treaty say about the Rhineland?", options: ["No German troops were allowed there", "It was given to France", "It was given to Poland"], answer: 0, explain: "It was demilitarised." },
    { type: "tf", q: "The USA joined the League of Nations.", answer: false, explain: "The US Senate voted against joining." },
    { q: "When was the treaty signed?", options: ["28 June 1919", "11 November 1918", "4 August 1914", "1 January 1920"], answer: 0, explain: "Five years to the day after Sarajevo." },
    { q: "Which of these was NOT a term of the treaty?", options: ["Germany had to give up its navy completely", "No air force", "Army of 100,000", "No tanks"], answer: 0, explain: "Germany could keep six battleships." },
    { q: "What was the ‘stab in the back’ myth?", options: ["The false belief that the army had been betrayed by politicians at home", "A battle in 1918", "A part of the treaty"], answer: 0, explain: "It helped extremists like Hitler later." }
  ],
  sources: [
    { title: "Source A", origin: "From a German newspaper, Deutsche Zeitung, on 28 June 1919 – the day the treaty was signed.",
      text: "The front page began: “Vengeance! German nation!” It told readers that Germany would never forget the shame of the treaty and would fight back to win its rightful place again.",
      questions: [
        { q: "What does Source A show about German feelings?", options: ["Anger and a wish for revenge", "Relief that the war had ended", "Support for the Big Three"], answer: 0, explain: "‘Vengeance’ shows deep anger." },
        { q: "Why might this newspaper have such a strong view?", options: ["It was written by Germans who felt humiliated, on the day of signing", "It was a French newspaper", "It was written 50 years later"], answer: 0, explain: "Its origin and date explain its emotional tone." }],
      ask: { q: "How useful is Source A for studying German reactions to the treaty?", model: "It is useful because it was written by Germans on the very day the treaty was signed, so it shows the anger many felt. However, it is one nationalist newspaper and may exaggerate; not every German wanted revenge." } },
    { title: "Source B", origin: "A British cartoon by Will Dyson in the Daily Herald, 1919.",
      text: "The Big Three are leaving the peace conference. Clemenceau says he can hear a child weeping. Behind a pillar is a crying child, labelled ‘1940 class’ – a boy who would be old enough to be a soldier in 1940.",
      questions: [
        { q: "What is the cartoonist predicting?", options: ["The treaty would cause another war around 1940", "Children would be safe in the future", "Germany would join the League"], answer: 0, explain: "The ‘1940 class’ child will become a soldier in a new war." },
        { q: "What is the cartoon's view of the treaty?", options: ["It was too harsh and would lead to future conflict", "It was fair", "It was too soft on Germany"], answer: 0, explain: "Dyson criticised the peacemakers." }] }
  ],
  essays: [
    { q: "Explain why many Germans hated the Treaty of Versailles.", type: "explain",
      paras: [
        { label: "Reason 1: War guilt and the Diktat",
          point: ["Germans felt humiliated because they were forced to accept the blame for the war.", "The treaty was signed in a palace.", "Germany had a Kaiser before 1918."],
          evidence: ["Article 231, the War Guilt Clause, made Germany accept blame, and Germany had no say in the terms – it was a Diktat.", "Wilson wrote the Fourteen Points.", "The armistice was on 11 November 1918."],
          explain: ["This hurt national pride, because many Germans did not believe they had started the war.", "This shows France wanted revenge.", "So the war ended."] },
        { label: "Reason 2: Reparations",
          point: ["Reparations seemed unfair and threatened Germany's economy.", "Reparations were money.", "Britain wanted to trade."],
          evidence: ["In 1921 reparations were set at £6,600 million, at a time when Germany was already struggling after the war.", "The army was limited to 100,000 men.", "Alsace-Lorraine went to France."],
          explain: ["Germans feared the payments would ruin them and keep them poor for decades.", "This shows the treaty had many terms.", "So the League of Nations was set up."] },
        { label: "Reason 3: Army and land",
          point: ["The military and land terms left Germany weak and divided.", "Germany had colonies.", "Soldiers came home."],
          evidence: ["The army was cut to 100,000 men, the Rhineland was demilitarised, and Germany lost about 13% of its European land, including the Polish Corridor.", "The League of Nations met in 1920.", "Lloyd George was British."],
          explain: ["Germans felt defenceless and angry that German people now lived under foreign rule.", "This shows Poland was important.", "So the treaty was long."] }],
      conclusion: "Germans hated the treaty because it blamed them, made them pay huge sums and weakened their country – all without giving them a say.",
      model: "Many Germans hated the Treaty of Versailles. Firstly, Article 231 forced Germany to accept the blame for the war, and Germany had no say in the terms, so it was called a Diktat. This hurt national pride.\nSecondly, reparations were set at £6,600 million in 1921. Germans feared this would ruin their economy for decades.\nFinally, the army was cut to 100,000 men, the Rhineland was demilitarised and Germany lost land such as the Polish Corridor. Germans felt weak, and angry that Germans now lived under foreign rule.\nOverall, Germans felt the treaty was a humiliating punishment rather than a fair peace." }
  ],
  words: [
    { w: "treaty", syl: "trea-ty", say: "tree, tee", def: "A formal agreement between countries." },
    { w: "reparations", syl: "rep-a-ra-tions", say: "rep, uh, ray, shunz", def: "Money paid to make up for war damage." },
    { w: "demilitarised", syl: "de-mil-i-ta-rised", say: "dee, mil, ih, tuh, rised", def: "Not allowed to have troops or weapons there." },
    { w: "humiliation", syl: "hu-mil-i-a-tion", say: "hew, mil, ee, ay, shun", def: "A feeling of shame and loss of pride." },
    { w: "league", syl: "league", say: "leeg", def: "A group joined together, as in the League of Nations.", tip: "Ends in silent **-ue**." }
  ]
});

/* ---------------------------------------------------------------- 4 */
secs.push({
  id: "suffrage", group: G, icon: "🗳️", title: "Votes for women", dates: "1897–1928",
  notes: [
    { h: "Who could vote in 1900?",
      p: ["In 1900 **no women** could vote in general elections, and about 4 in 10 men couldn't either. People who opposed votes for women argued that women's place was in the home and that they were too emotional for politics."] },
    { h: "Suffragists – the NUWSS",
      list: ["The **National Union of Women's Suffrage Societies** was formed in **1897**, led by **Millicent Fawcett**.",
             "They used **peaceful, legal methods**: petitions, meetings, leaflets and marches.", "By 1914 they had over 50,000 members – far more than the suffragettes."] },
    { h: "Suffragettes – the WSPU",
      list: ["The **Women's Social and Political Union** was founded in **1903** by **Emmeline Pankhurst** and her daughters Christabel and Sylvia. Their motto was ‘**Deeds, not words**’.",
             "Methods became **militant**: heckling politicians, chaining themselves to railings, smashing windows, arson attacks and bombs.",
             "In prison many went on **hunger strike** and were **force-fed**. The government passed the **‘Cat and Mouse Act’ (1913)**: hunger strikers were released when weak, then re-arrested once they recovered.",
             "On **4 June 1913**, **Emily Wilding Davison** ran in front of the King's horse at the Epsom Derby. She died of her injuries four days later."] },
    { h: "The First World War",
      p: ["When war began in 1914 the WSPU **stopped its campaign** and supported the war effort. Hundreds of thousands of women worked in factories, transport and farming, which changed many people's views."] },
    { h: "Winning the vote",
      list: ["**1918**: the **Representation of the People Act** gave the vote to **women over 30** who met a property qualification (about 8.4 million women), and to all men over 21.",
             "**1918**: women could stand for Parliament. In **1919** **Nancy Astor** became the first woman to take her seat as an MP.",
             "**1928**: the **Equal Franchise Act** gave women the vote at **21** – the same as men."] }
  ],
  people: [
    { name: "Millicent Fawcett", dates: "1847–1929", icon: "📜", role: "Leader of the suffragists (NUWSS).", why: "She campaigned peacefully for over 50 years; her statue stands in Parliament Square." },
    { name: "Emmeline Pankhurst", dates: "1858–1928", icon: "📣", role: "Founder of the suffragettes (WSPU).", why: "She led the militant ‘Deeds, not words’ campaign and was imprisoned many times." },
    { name: "Emily Wilding Davison", dates: "1872–1913", icon: "🐎", role: "Suffragette who ran in front of the King's horse at the 1913 Derby.", why: "Her death made her a martyr for the cause." },
    { name: "Nancy Astor", dates: "1879–1964", icon: "🏛️", role: "The first woman to take her seat as an MP, in 1919.", why: "She showed women could sit in Parliament." }
  ],
  timeline: [
    { d: "1897", e: "NUWSS (suffragists) formed, led by Millicent Fawcett" },
    { d: "1903", e: "WSPU (suffragettes) founded by Emmeline Pankhurst" },
    { d: "April 1913", e: "‘Cat and Mouse Act’ passed" },
    { d: "4 June 1913", e: "Emily Wilding Davison at the Epsom Derby" },
    { d: "August 1914", e: "WSPU stops its campaign when war begins" },
    { d: "February 1918", e: "Women over 30 (with property) get the vote" },
    { d: "1919", e: "Nancy Astor takes her seat as the first woman MP" },
    { d: "1928", e: "Equal Franchise Act – women vote at 21" }
  ],
  cards: [
    { q: "What was the difference between suffragists and suffragettes?", a: "Suffragists (NUWSS) used peaceful methods; suffragettes (WSPU) used militant methods." },
    { q: "Who led the suffragists?", a: "Millicent Fawcett." },
    { q: "Who founded the suffragettes?", a: "Emmeline Pankhurst (with her daughters), in 1903." },
    { q: "What was the suffragettes' motto?", a: "‘Deeds, not words’." },
    { q: "What was the Cat and Mouse Act?", a: "A 1913 law letting hunger strikers out of prison when weak, then re-arresting them when they recovered." },
    { q: "What happened to Emily Wilding Davison?", a: "She ran in front of the King's horse at the 1913 Derby and died of her injuries." },
    { q: "Which women got the vote in 1918?", a: "Women over 30 who met a property qualification." },
    { q: "When did women get the vote on equal terms with men?", a: "1928 – at 21." }
  ],
  quiz: [
    { q: "Which group used peaceful methods?", options: ["The suffragists (NUWSS)", "The suffragettes (WSPU)"], answer: 0, explain: "Fawcett's NUWSS used petitions and marches." },
    { q: "Which of these was a suffragette method?", options: ["Smashing windows", "Writing polite letters only", "Joining the army"], answer: 0, explain: "‘Deeds, not words’ – direct action." },
    { type: "match", q: "Match each date to the event.", pairs: [["1897", "NUWSS formed"], ["1903", "WSPU founded"], ["1918", "women over 30 vote"], ["1928", "women vote at 21"]], explain: "Thirty-one years from NUWSS to equal votes." },
    { q: "Why was the Cat and Mouse Act given that name?", options: ["The government played with prisoners like a cat with a mouse", "It was about pets", "A cat ran onto the racecourse"], answer: 0, explain: "Release, then re-arrest, over and over." },
    { type: "tf", q: "The WSPU continued its violent campaign throughout the First World War.", answer: false, explain: "It stopped and supported the war effort." },
    { q: "Who was the first woman to take her seat as an MP?", options: ["Nancy Astor", "Emmeline Pankhurst", "Millicent Fawcett", "Emily Davison"], answer: 0, explain: "In 1919." },
    { q: "Why did women's war work help them get the vote?", options: ["It showed they could do jobs men had done and changed attitudes", "It made them rich", "They were ordered to"], answer: 0, explain: "Many people changed their views." },
    { q: "What was force-feeding?", options: ["Pushing food through a tube into hunger strikers", "Extra rations for workers", "A prison meal"], answer: 0, explain: "It was painful and caused public sympathy." }
  ],
  sources: [
    { title: "Source A", origin: "A WSPU poster from 1914 about the ‘Cat and Mouse Act’.",
      text: "A huge, snarling cat labelled ‘The Liberal Government’ holds a limp, injured suffragette in its mouth. The poster tells voters to keep the Liberals out at the next election.",
      questions: [
        { q: "Who made the poster, and why does that matter?", options: ["The suffragettes – it is designed to attack the government", "The government – it supports the Act", "A neutral historian"], answer: 0, explain: "It is suffragette propaganda, so it is one-sided." },
        { q: "What is the poster's message?", options: ["The government was cruel to suffragettes", "Suffragettes were dangerous", "Cats should be banned"], answer: 0, explain: "The cat shows the government torturing women." }],
      ask: { q: "How useful is Source A for understanding the suffragette campaign?", model: "It is useful because it shows how suffragettes used propaganda to win sympathy and attack the government over force-feeding and the Cat and Mouse Act. But it is one-sided – it doesn't show why the government passed the Act or what people who opposed the suffragettes thought." } },
    { title: "Source B", origin: "The WSPU's motto, used from 1903.",
      text: "“Deeds, not words.”",
      questions: [
        { q: "What does the motto suggest about the suffragettes?", options: ["They believed action would achieve more than talk", "They were against voting", "They worked with Fawcett"], answer: 0, explain: "They thought peaceful talking had failed." },
        { q: "Which group would disagree most with this motto?", options: ["The suffragists (NUWSS)", "The WSPU", "Emily Davison"], answer: 0, explain: "The suffragists believed in peaceful, legal methods." }] }
  ],
  essays: [
    { q: "‘The suffragettes were the main reason some women got the vote in 1918.’ How far do you agree?", type: "howfar",
      paras: [
        { label: "Agree: the suffragettes",
          point: ["The suffragettes made votes for women a major issue that could not be ignored.", "Emmeline Pankhurst had daughters.", "Suffragettes wore purple, white and green."],
          evidence: ["Their militant ‘Deeds, not words’ campaign, hunger strikes and Emily Davison's death at the 1913 Derby gained huge publicity.", "The NUWSS was formed in 1897.", "Nancy Astor became an MP in 1919."],
          explain: ["This kept the issue in the newspapers and put pressure on the government.", "This shows the suffragettes had a motto.", "So women got the vote in 1928."] },
        { label: "Disagree: violence and the suffragists",
          point: ["However, the violence may have turned some people against votes for women, and the peaceful suffragists were much bigger.", "Millicent Fawcett had a statue.", "The vote was important."],
          evidence: ["Arson and bombs let opponents argue women were too irrational to vote, while the NUWSS had over 50,000 members by 1914.", "Force-feeding happened in prisons.", "The Cat and Mouse Act was passed in 1913."],
          explain: ["So the steady, respectable campaign of the suffragists may have done more to win over MPs.", "This shows prison was harsh.", "So the war started in 1914."] },
        { label: "Disagree: the war",
          point: ["The most important reason was women's work during the First World War.", "The war began in 1914.", "Men fought in trenches."],
          evidence: ["Hundreds of thousands of women worked in munitions and other jobs, and the vote was given in 1918, straight after the war.", "The WSPU was founded in 1903.", "Emily Davison died in 1913."],
          explain: ["This changed attitudes and gave the government a reason to reward women without seeming to give in to violence.", "This shows the war was long.", "So the suffragettes were the main reason."] }],
      conclusion: "I partly agree. The suffragettes raised the profile of the cause, but women's war work was probably the main reason the government acted in 1918.",
      model: "The suffragettes did help women get the vote. Their ‘Deeds, not words’ campaign, hunger strikes and Emily Davison's death in 1913 kept the issue in the news and put pressure on the government.\nHowever, their violence may have turned some people against the cause, and the peaceful suffragists were much larger, with over 50,000 members by 1914.\nThe most important factor was probably the First World War. Women's work in munitions factories and other jobs changed attitudes, and the vote came in 1918, straight after the war.\nOverall, I only partly agree: the suffragettes raised awareness, but the war was the main reason." }
  ],
  words: [
    { w: "suffrage", syl: "suf-frage", say: "suff, rij", def: "The right to vote.", tip: "Double **ff**." },
    { w: "suffragette", syl: "suf-fra-gette", say: "suff, ruh, jet", def: "A member of the militant WSPU.", tip: "Ends in **-ette**." },
    { w: "suffragist", syl: "suf-fra-gist", say: "suff, ruh, jist", def: "A peaceful campaigner for votes for women (NUWSS)." },
    { w: "militant", syl: "mil-i-tant", say: "mil, ih, tunt", def: "Using forceful or violent methods." },
    { w: "franchise", syl: "fran-chise", say: "fran, chize", def: "The right to vote." }
  ]
});

/* ---------------------------------------------------------------- 5 */
secs.push({
  id: "nazis", group: G, icon: "🏛️", title: "Hitler and Nazi Germany", dates: "1919–1939",
  notes: [
    { h: "The Weimar Republic's problems",
      list: ["After the war Germany became a democracy – the **Weimar Republic** (1919). Many Germans blamed it for the Treaty of Versailles.",
             "**1923 – hyperinflation**: after France and Belgium occupied the **Ruhr**, the government printed money and prices rocketed. By November a loaf of bread cost about 200 billion marks. People's savings became worthless.",
             "**November 1923 – Munich Putsch**: Hitler's Nazi Party tried to seize power in Munich. It failed and Hitler was jailed, where he wrote **Mein Kampf** (‘My Struggle’).",
             "**1924–1929**: under **Gustav Stresemann**, with US loans (the Dawes Plan), Germany recovered."] },
    { h: "The Depression and Nazi success",
      list: ["The **Wall Street Crash** (October 1929) caused a worldwide **Depression**. US loans were called back and by 1932 about **6 million Germans were unemployed**.",
             "Desperate people turned to extreme parties. The Nazis promised work, bread and to tear up Versailles; they blamed Jews and communists.",
             "Nazi **propaganda** and rallies, and the SA (brownshirts), made them look strong.", "In **July 1932** the Nazis became the **largest party** in the Reichstag (parliament)."] },
    { h: "From Chancellor to Führer",
      list: ["**30 January 1933**: President **Hindenburg** made Hitler **Chancellor**. Politicians like von Papen thought they could control him.",
             "**27 February 1933**: the **Reichstag fire**. Hitler blamed the communists and used emergency powers to arrest opponents.",
             "**23 March 1933**: the **Enabling Act** let Hitler make laws without the Reichstag – he became a dictator.",
             "**1933**: trade unions and other political parties were banned.",
             "**30 June 1934**: the **Night of the Long Knives** – Hitler had SA leader Ernst Röhm and other rivals killed.",
             "**August 1934**: Hindenburg died and Hitler became **Führer** (leader). The army swore loyalty to him personally."] },
    { h: "Life in Nazi Germany",
      list: ["**Terror**: the **SS** and the **Gestapo** (secret police); concentration camps such as **Dachau** (1933).",
             "**Propaganda**: run by **Joseph Goebbels** – radio, posters, films, rallies and book burnings.",
             "**Young people**: the **Hitler Youth** and League of German Girls.", "**Persecution** of Jews and other groups (see the Holocaust topic)."] },
    { h: "Other dictators",
      p: ["Hitler was not alone. **Benito Mussolini** ruled Italy as a Fascist dictator from 1922, and **Joseph Stalin** ruled the Soviet Union (USSR) from the late 1920s."] }
  ],
  people: [
    { name: "Adolf Hitler", dates: "1889–1945", icon: "🏴", role: "Leader of the Nazi Party; Chancellor in 1933 and Führer from 1934.", why: "He turned Germany into a dictatorship, led it into the Second World War and was responsible for the Holocaust." },
    { name: "Paul von Hindenburg", dates: "1847–1934", icon: "🎖️", role: "President of Germany who appointed Hitler Chancellor.", why: "When he died in 1934, Hitler combined the roles of President and Chancellor." },
    { name: "Gustav Stresemann", dates: "1878–1929", icon: "📈", role: "Weimar politician who led Germany's recovery after 1923.", why: "His ‘golden years’ ended with his death and the Wall Street Crash in 1929." },
    { name: "Joseph Goebbels", dates: "1897–1945", icon: "📻", role: "Nazi Minister of Propaganda.", why: "He controlled what Germans read, heard and saw." },
    { name: "Ernst Röhm", dates: "1887–1934", icon: "🔪", role: "Leader of the SA (brownshirts).", why: "Hitler had him killed in the Night of the Long Knives." }
  ],
  timeline: [
    { d: "1919", e: "Weimar Republic set up" },
    { d: "November 1923", e: "Hyperinflation peaks; Munich Putsch fails" },
    { d: "October 1929", e: "Wall Street Crash" },
    { d: "July 1932", e: "Nazis become the largest party in the Reichstag" },
    { d: "30 January 1933", e: "Hitler becomes Chancellor" },
    { d: "27 February 1933", e: "Reichstag fire" },
    { d: "23 March 1933", e: "Enabling Act" },
    { d: "30 June 1934", e: "Night of the Long Knives" },
    { d: "August 1934", e: "Hitler becomes Führer" }
  ],
  cards: [
    { q: "What was hyperinflation in 1923?", a: "Prices rose so fast that money became almost worthless." },
    { q: "What was the Munich Putsch?", a: "Hitler's failed attempt to seize power in Munich in November 1923." },
    { q: "How many Germans were unemployed by 1932?", a: "About 6 million." },
    { q: "When did Hitler become Chancellor?", a: "30 January 1933." },
    { q: "What did the Enabling Act do?", a: "It let Hitler make laws without the Reichstag." },
    { q: "What was the Night of the Long Knives?", a: "30 June 1934, when Hitler had Röhm and other rivals killed." },
    { q: "Who ran Nazi propaganda?", a: "Joseph Goebbels." },
    { q: "What were the Gestapo?", a: "The Nazi secret police." }
  ],
  quiz: [
    { q: "What caused mass unemployment in Germany after 1929?", options: ["The Depression after the Wall Street Crash", "The Munich Putsch", "The Reichstag fire"], answer: 0, explain: "US loans were called back and businesses collapsed." },
    { q: "Who appointed Hitler Chancellor?", options: ["President Hindenburg", "Stresemann", "Goebbels", "The Kaiser"], answer: 0, explain: "On 30 January 1933." },
    { type: "match", q: "Match each event to its year.", pairs: [["Hyperinflation", "1923"], ["Wall Street Crash", "1929"], ["Hitler becomes Chancellor", "1933"], ["Night of the Long Knives", "1934"]], explain: "Learn the steps in order." },
    { q: "Who did Hitler blame for the Reichstag fire?", options: ["The communists", "The Jews", "The French", "The SA"], answer: 0, explain: "He used it to arrest communists." },
    { type: "tf", q: "Hitler wrote Mein Kampf while in prison.", answer: true, explain: "After the failed Munich Putsch." },
    { q: "Why were the 1924–1929 years called the ‘golden years’?", options: ["The economy recovered under Stresemann", "Hitler was in power", "There was no unemployment at all"], answer: 0, explain: "Helped by US loans." },
    { q: "What was the Hitler Youth?", options: ["A Nazi organisation for young people", "A school subject", "A part of the army"], answer: 0, explain: "It trained young people to be loyal Nazis." },
    { q: "Who ruled Italy as a Fascist dictator from 1922?", options: ["Mussolini", "Stalin", "Hindenburg", "Franco"], answer: 0, explain: "Benito Mussolini." }
  ],
  sources: [
    { title: "Source A", origin: "A photograph from Germany in 1923.",
      text: "Children are playing in the street with huge bundles of banknotes, stacking them up like building blocks.",
      questions: [
        { q: "What does the photograph show about money in 1923?", options: ["It had become almost worthless because of hyperinflation", "Children were very rich", "Germany had paid off reparations"], answer: 0, explain: "Banknotes were worth less than the paper they were printed on." },
        { q: "Why might this photograph have been taken?", options: ["To show the world how bad hyperinflation had become", "To advertise toys", "To support the Nazis in 1933"], answer: 0, explain: "It's a striking image of the crisis." }] },
    { title: "Source B", origin: "A Nazi election poster from 1932.",
      text: "The poster shows a crowd of thin, worried, unemployed people. In large letters it says: ‘Our last hope: Hitler’.",
      questions: [
        { q: "Who is the poster aimed at?", options: ["Unemployed and desperate Germans", "Wealthy factory owners only", "French voters"], answer: 0, explain: "It shows people suffering in the Depression." },
        { q: "What does it suggest about why people voted Nazi?", options: ["They were desperate and saw Hitler as the answer", "They were happy with the Weimar government", "They wanted a communist government"], answer: 0, explain: "‘Last hope’ plays on despair." }],
      ask: { q: "How useful is Source B for explaining Nazi success in 1932?", model: "It is useful because it shows how the Nazis used the Depression to appeal to unemployed, desperate Germans – presenting Hitler as their ‘last hope’. But it is Nazi propaganda, so it only shows what the Nazis wanted people to think, not why every voter chose them." } }
  ],
  essays: [
    { q: "Explain why Hitler was able to become Chancellor in January 1933.", type: "explain",
      paras: [
        { label: "Reason 1: The Depression",
          point: ["The Depression made Germans desperate and willing to support extreme parties.", "The Depression was in America.", "Germany had a parliament."],
          evidence: ["After the Wall Street Crash in 1929, US loans were recalled and by 1932 about 6 million Germans were unemployed.", "The Munich Putsch was in 1923.", "Goebbels was in charge of propaganda after 1933."],
          explain: ["People lost faith in the Weimar government, so the Nazi vote rose until they were the largest party in July 1932.", "This shows America was important.", "So Hitler wrote Mein Kampf."] },
        { label: "Reason 2: Nazi appeal and propaganda",
          point: ["Nazi propaganda and Hitler's speeches made the party seem like the answer.", "Hitler had a moustache.", "The Nazis had a flag."],
          evidence: ["The Nazis promised ‘work and bread’, blamed Jews and communists, held huge rallies and used posters like ‘Our last hope: Hitler’.", "Hindenburg was 85 years old.", "The Reichstag burned in February 1933."],
          explain: ["This won support from many different groups, from workers to farmers to businessmen.", "This shows the Nazis liked rallies.", "So the Enabling Act was passed."] },
        { label: "Reason 3: The backstairs deal",
          point: ["Hitler finally got power through a deal by politicians who thought they could control him.", "Politicians met in Berlin.", "Hindenburg was a war hero."],
          evidence: ["Von Papen persuaded President Hindenburg to make Hitler Chancellor on 30 January 1933, with von Papen as Vice-Chancellor.", "Hitler became Führer in 1934.", "Stresemann died in 1929."],
          explain: ["Hitler was appointed, not elected, Chancellor – the elite underestimated him.", "This shows von Papen was Vice-Chancellor.", "So the Night of the Long Knives happened."] }],
      conclusion: "The Depression gave the Nazis mass support and propaganda turned it into votes, but it was the backstairs deal that actually handed Hitler the job.",
      model: "Hitler became Chancellor for several reasons. Firstly, the Depression after 1929 left about 6 million Germans unemployed by 1932, so many lost faith in the Weimar government and turned to the Nazis, who became the largest party in July 1932.\nSecondly, Nazi propaganda and Hitler's speeches promised ‘work and bread’ and blamed scapegoats, attracting support from many groups.\nFinally, Hitler was appointed through a deal: von Papen persuaded Hindenburg to make him Chancellor on 30 January 1933, believing they could control him.\nOverall, the Depression created the conditions, but the deal gave him power." }
  ],
  words: [
    { w: "hyperinflation", syl: "hy-per-in-fla-tion", say: "high, per, in, flay, shun", def: "Prices rising extremely fast, so money loses its value." },
    { w: "propaganda", syl: "prop-a-gan-da", say: "prop, uh, gan, duh", def: "Information used to persuade people to think a certain way." },
    { w: "dictator", syl: "dic-ta-tor", say: "dick, tay, tor", def: "A ruler with total power.", tip: "Ends in **-or**." },
    { w: "chancellor", syl: "chan-cel-lor", say: "chan, suh, lor", def: "The head of the German government.", tip: "Double **ll**, ends in **-or**." },
    { w: "unemployment", syl: "un-em-ploy-ment", say: "un, em, ploy, ment", def: "Not having a job." }
  ]
});

})(window.SUBJECT.parts[0].sections);
