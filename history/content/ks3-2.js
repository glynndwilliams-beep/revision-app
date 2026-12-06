/* History – Year 9 (KS3). The 20th century, part 2: the road to war to civil rights. Same format as ks3-1.js. */
(function (secs) {
const G = "The 20th century";

/* ---------------------------------------------------------------- 6 */
secs.push({
  id: "roadtowar", group: G, icon: "🧭", title: "The road to the Second World War", dates: "1933–1939",
  notes: [
    { h: "Hitler's aims",
      list: ["Overturn the **Treaty of Versailles**.", "Unite all German-speaking people in one country.", "Win **Lebensraum** (‘living space’) in eastern Europe.", "Destroy communism."] },
    { h: "Step by step",
      list: ["**1933**: Germany left the League of Nations.", "**1935**: Hitler announced **rearmament** and conscription, breaking Versailles.",
             "**March 1936**: German troops marched into the **Rhineland**. Britain and France did nothing.",
             "**March 1938**: **Anschluss** – Germany united with Austria.",
             "**September 1938**: Hitler demanded the **Sudetenland** from Czechoslovakia. At the **Munich Agreement** (29–30 September), Britain, France and Italy agreed to give it to Germany. Czechoslovakia wasn't even invited.",
             "**March 1939**: Germany took over the rest of Czechoslovakia. Britain and France then promised to protect Poland.",
             "**23 August 1939**: the **Nazi–Soviet Pact** – Hitler and Stalin agreed not to fight each other and secretly planned to split Poland.",
             "**1 September 1939**: Germany invaded **Poland**. Britain and France declared war on **3 September 1939**."] },
    { h: "Appeasement",
      p: ["**Appeasement** means giving in to some demands to avoid war. It was the policy of British Prime Minister **Neville Chamberlain**."],
      list: ["**Why**: memories of the horrors of WW1; Britain's armed forces weren't ready; many felt Versailles had been too harsh; fear of communism; the cost of war after the Depression.",
             "**For it**: it bought time for Britain to rearm (e.g. building Spitfires and radar), and most of the public supported it in 1938.",
             "**Against it**: it encouraged Hitler to demand more, abandoned Czechoslovakia, and made Stalin distrust Britain and France."] }
  ],
  people: [
    { name: "Neville Chamberlain", dates: "1869–1940", icon: "☂️", role: "British Prime Minister 1937–1940 and leader of appeasement.", why: "He signed the Munich Agreement in 1938, but declared war when Hitler invaded Poland." },
    { name: "Winston Churchill", dates: "1874–1965", icon: "🎩", role: "MP who warned against appeasement in the 1930s.", why: "He became Prime Minister in May 1940 and led Britain through the war." },
    { name: "Joseph Stalin", dates: "1878–1953", icon: "☭", role: "Dictator of the Soviet Union.", why: "His pact with Hitler in August 1939 left Germany free to invade Poland." },
    { name: "Édouard Daladier", dates: "1884–1970", icon: "🇫🇷", role: "French Prime Minister who signed the Munich Agreement.", why: "France, like Britain, followed appeasement." }
  ],
  timeline: [
    { d: "1933", e: "Germany leaves the League of Nations" },
    { d: "1935", e: "Hitler announces rearmament and conscription" },
    { d: "March 1936", e: "German troops enter the Rhineland" },
    { d: "March 1938", e: "Anschluss with Austria" },
    { d: "30 September 1938", e: "Munich Agreement – Sudetenland given to Germany" },
    { d: "March 1939", e: "Germany occupies the rest of Czechoslovakia" },
    { d: "23 August 1939", e: "Nazi–Soviet Pact" },
    { d: "1 September 1939", e: "Germany invades Poland" },
    { d: "3 September 1939", e: "Britain and France declare war on Germany" }
  ],
  cards: [
    { q: "What is appeasement?", a: "Giving in to some demands to avoid war." },
    { q: "Who was the British Prime Minister who followed appeasement?", a: "Neville Chamberlain." },
    { q: "What was Lebensraum?", a: "‘Living space’ – land Hitler wanted in eastern Europe." },
    { q: "What happened in the Rhineland in 1936?", a: "German troops marched in, breaking the Treaty of Versailles." },
    { q: "What was the Anschluss?", a: "The union of Germany and Austria in March 1938." },
    { q: "What did the Munich Agreement do?", a: "Gave the Sudetenland (part of Czechoslovakia) to Germany, in September 1938." },
    { q: "What was the Nazi–Soviet Pact?", a: "An agreement in August 1939 that Germany and the USSR would not fight each other, and would split Poland." },
    { q: "When did Britain declare war on Germany?", a: "3 September 1939." }
  ],
  quiz: [
    { q: "Which country did Germany invade on 1 September 1939?", options: ["Poland", "France", "Czechoslovakia", "Austria"], answer: 0, explain: "Britain and France had promised to protect Poland." },
    { q: "Which area of Czechoslovakia was given to Germany at Munich?", options: ["The Sudetenland", "The Rhineland", "The Saar", "Danzig"], answer: 0, explain: "It had about 3 million German speakers." },
    { type: "match", q: "Match each event to its year.", pairs: [["Rhineland remilitarised", "1936"], ["Anschluss", "1938"], ["Nazi–Soviet Pact", "1939"], ["Rearmament announced", "1935"]], explain: "Each step broke the Treaty of Versailles further." },
    { type: "tf", q: "Czechoslovakia was invited to the Munich conference.", answer: false, explain: "It wasn't invited – its land was given away without it." },
    { q: "Which was a reason FOR appeasement?", options: ["Britain needed time to rearm", "Hitler had promised to leave the League", "Britain wanted to help Stalin"], answer: 0, explain: "Spitfires and radar were still being built." },
    { q: "Why was the Nazi–Soviet Pact so important?", options: ["Hitler could invade Poland without fighting the USSR", "It ended the war", "It made Stalin Britain's ally"], answer: 0, explain: "It removed the threat of a war on two fronts." },
    { q: "What was the main argument AGAINST appeasement?", options: ["It encouraged Hitler to demand more", "It was too expensive", "It made Germany smaller"], answer: 0, explain: "Each success made Hitler bolder." },
    { q: "Who warned against appeasement in the 1930s?", options: ["Winston Churchill", "Neville Chamberlain", "Édouard Daladier"], answer: 0, explain: "Churchill was seen as a lone voice at the time." }
  ],
  sources: [
    { title: "Source A", origin: "Neville Chamberlain, speaking outside 10 Downing Street on 30 September 1938, after returning from Munich.",
      text: "Chamberlain told the cheering crowd that he believed he had brought back “peace for our time”.",
      questions: [
        { q: "What did Chamberlain believe the Munich Agreement had achieved?", options: ["Lasting peace", "A war with Germany", "Victory over Hitler"], answer: 0, explain: "He hoped Hitler would make no more demands." },
        { q: "What does the cheering crowd suggest?", options: ["Many British people supported appeasement in 1938", "People wanted war", "Nobody cared"], answer: 0, explain: "Most people were relieved war had been avoided." }],
      ask: { q: "With hindsight, why is this source famous?", model: "It is famous because Chamberlain was wrong: within six months Hitler took the rest of Czechoslovakia, and within a year Britain was at war. It shows how much people hoped appeasement would work, and how badly Hitler was misjudged." } },
    { title: "Source B", origin: "A cartoon by David Low in the Evening Standard (a British newspaper), September 1939, called ‘Rendezvous’.",
      text: "Hitler and Stalin bow politely to each other over the body of a dead soldier (Poland). Hitler says: ‘The scum of the earth, I believe?’ Stalin replies: ‘The bloody assassin of the workers, I presume?’",
      questions: [
        { q: "What is the cartoon about?", options: ["The Nazi–Soviet Pact and the invasion of Poland", "The Munich Agreement", "The Treaty of Versailles"], answer: 0, explain: "The dead soldier represents Poland." },
        { q: "What point is Low making?", options: ["Hitler and Stalin hated each other, so their deal was cynical", "Hitler and Stalin were true friends", "Poland had attacked Germany"], answer: 0, explain: "Their polite bows hide deep hatred – it was a deal of convenience." }] }
  ],
  essays: [
    { q: "‘Appeasement was a mistake.’ How far do you agree?", type: "howfar",
      paras: [
        { label: "Agree: it encouraged Hitler",
          point: ["Appeasement was a mistake because it encouraged Hitler to keep breaking agreements.", "Chamberlain carried an umbrella.", "Germany was in Europe."],
          evidence: ["After Britain did nothing about the Rhineland (1936) and gave away the Sudetenland at Munich (1938), Hitler took the rest of Czechoslovakia in March 1939.", "The Treaty of Versailles was signed in 1919.", "The Wall Street Crash was in 1929."],
          explain: ["Each success showed Hitler that Britain and France would not stop him, so he became bolder.", "This shows Hitler liked Austria.", "So the League of Nations was weak in 1920."] },
        { label: "Disagree: it bought time",
          point: ["However, appeasement gave Britain time to prepare for war.", "Britain is an island.", "War is bad."],
          evidence: ["Between 1938 and 1939 Britain built many more Spitfires and Hurricanes and set up a radar system, which helped win the Battle of Britain in 1940.", "Hitler wrote Mein Kampf.", "Stalin ruled the USSR."],
          explain: ["Britain was not ready in 1938, so delaying war may have saved the country later.", "This shows planes were important.", "So Hitler became Chancellor."] }],
      conclusion: "I mostly agree it was a mistake, because it encouraged Hitler – but it was understandable, and the time it bought did help Britain survive in 1940.",
      model: "Appeasement can be seen as a mistake. When Britain did nothing about the Rhineland in 1936 and gave away the Sudetenland at Munich in 1938, Hitler became bolder and took the rest of Czechoslovakia in March 1939.\nHowever, appeasement bought time. Britain was not ready for war in 1938, but by 1940 it had more Spitfires, Hurricanes and radar, which helped it win the Battle of Britain.\nOverall, I mostly agree it was a mistake because it encouraged Hitler, but it was an understandable policy that gave Britain valuable time." }
  ],
  words: [
    { w: "appeasement", syl: "ap-pease-ment", say: "uh, peez, ment", def: "Giving in to demands to avoid war.", tip: "Double **pp**, and **ease** in the middle." },
    { w: "rearmament", syl: "re-ar-ma-ment", say: "ree, ar, muh, ment", def: "Building up weapons and armed forces again." },
    { w: "Anschluss", syl: "An-schluss", say: "an, shlooss", def: "The union of Germany and Austria in 1938." },
    { w: "Czechoslovakia", syl: "Czech-o-slo-va-ki-a", say: "check, oh, sloh, vak, ee, uh", def: "A country created in 1918, broken up by Hitler in 1938–39.", tip: "**Cz** sounds like ‘ch’." },
    { w: "Sudetenland", syl: "Su-de-ten-land", say: "soo, day, ten, land", def: "The German-speaking area of Czechoslovakia." }
  ]
});

/* ---------------------------------------------------------------- 7 */
secs.push({
  id: "britainww2", group: G, icon: "✈️", title: "Britain in the Second World War", dates: "1939–1945",
  notes: [
    { h: "1939–40: from ‘phoney war’ to Dunkirk",
      list: ["**Evacuation**: from 1 September 1939, about 1.5 million people – mostly children – were moved from cities to the countryside in the first few days.",
             "Little fighting happened in the west at first – the **‘phoney war’**.",
             "In May 1940 Germany attacked France using **Blitzkrieg** (‘lightning war’). **Churchill** became Prime Minister on 10 May 1940.",
             "**Dunkirk** (26 May – 4 June 1940): about **338,000** British and French soldiers were rescued from the beaches by the navy and hundreds of **‘little ships’**."] },
    { h: "The Battle of Britain, 1940",
      list: ["July – October 1940: the German air force (**Luftwaffe**) tried to destroy the **RAF** to prepare for an invasion (Operation Sea Lion).",
             "The RAF won thanks to **radar**, **Spitfires and Hurricanes**, Fighter Command's control system under **Hugh Dowding**, and pilots from Britain, Poland, Czechoslovakia and the Commonwealth.",
             "On 7 September 1940 the Germans switched to bombing London, which gave the RAF airfields time to recover. Hitler postponed the invasion."] },
    { h: "The Blitz",
      list: ["September 1940 – May 1941: German bombing of British cities. London was bombed for **57 nights in a row**. **Coventry** was devastated on 14 November 1940.",
             "About **43,000 civilians** were killed. People sheltered in Anderson shelters and Underground stations."] },
    { h: "The home front",
      list: ["**Rationing** began in **January 1940** (bacon, butter, sugar; later meat, clothes and more).", "The **blackout** – no lights at night.",
             "The **Home Guard** defended local areas.", "From **December 1941** unmarried women aged 20–30 could be **conscripted** – into the forces, factories or the **Women's Land Army**."] },
    { h: "A world war and victory",
      list: ["**June 1941**: Germany invaded the USSR (Operation Barbarossa). **December 1941**: Japan attacked the US base at **Pearl Harbor**, bringing the USA into the war.",
             "**1942–43**: turning points at **El Alamein** (North Africa) and **Stalingrad** (USSR).",
             "**6 June 1944**: **D-Day** – Allied troops landed in Normandy, France.", "**8 May 1945**: **VE Day** – victory in Europe.",
             "**August 1945**: the USA dropped atomic bombs on **Hiroshima** (6 August) and **Nagasaki** (9 August). Japan surrendered – **VJ Day** was 15 August 1945."] }
  ],
  people: [
    { name: "Winston Churchill", dates: "1874–1965", icon: "🎩", role: "Prime Minister from May 1940.", why: "His speeches and leadership kept Britain fighting when it stood almost alone in 1940–41." },
    { name: "Hugh Dowding", dates: "1882–1970", icon: "📡", role: "Head of RAF Fighter Command during the Battle of Britain.", why: "His system linked radar to fighter squadrons." },
    { name: "Alan Turing", dates: "1912–1954", icon: "🧮", role: "Mathematician and codebreaker at Bletchley Park.", why: "He helped break the German Enigma codes." },
    { name: "Noor Inayat Khan", dates: "1914–1944", icon: "📻", role: "Secret agent (SOE) and radio operator in occupied France.", why: "She was captured and killed; she was awarded the George Cross for her bravery." }
  ],
  timeline: [
    { d: "1 September 1939", e: "Evacuation of children begins" },
    { d: "January 1940", e: "Rationing begins" },
    { d: "10 May 1940", e: "Churchill becomes Prime Minister" },
    { d: "June 1940", e: "Dunkirk evacuation completed" },
    { d: "July 1940", e: "Battle of Britain begins" },
    { d: "September 1940", e: "The Blitz begins" },
    { d: "7 December 1941", e: "Japan attacks Pearl Harbor; the USA joins the war" },
    { d: "6 June 1944", e: "D-Day landings in Normandy" },
    { d: "8 May 1945", e: "VE Day" },
    { d: "15 August 1945", e: "VJ Day – Japan surrenders" }
  ],
  cards: [
    { q: "What was evacuation?", a: "Moving people, mostly children, from cities to the countryside for safety." },
    { q: "What happened at Dunkirk?", a: "About 338,000 Allied soldiers were rescued from the beaches in May–June 1940." },
    { q: "Why did the RAF win the Battle of Britain?", a: "Radar, Spitfires and Hurricanes, Dowding's system, skilled pilots, and Germany switching to bomb London." },
    { q: "What was the Blitz?", a: "German bombing of British cities, September 1940 – May 1941." },
    { q: "When did rationing begin?", a: "January 1940." },
    { q: "What was D-Day?", a: "6 June 1944, when Allied troops landed in Normandy." },
    { q: "When was VE Day?", a: "8 May 1945." },
    { q: "What brought the USA into the war?", a: "Japan's attack on Pearl Harbor, 7 December 1941." }
  ],
  quiz: [
    { q: "Who became Prime Minister in May 1940?", options: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "David Lloyd George"], answer: 0, explain: "10 May 1940 – the day Germany attacked in the west." },
    { q: "What invention helped the RAF see German planes coming?", options: ["Radar", "Television", "The jet engine", "Enigma"], answer: 0, explain: "Radar gave early warning." },
    { type: "match", q: "Match each event to its year.", pairs: [["Dunkirk", "1940"], ["Pearl Harbor", "1941"], ["D-Day", "1944"], ["VE Day", "1945"]], explain: "Key moments of the war." },
    { type: "tf", q: "The Blitz was the German bombing of British cities.", answer: true, explain: "From September 1940 to May 1941." },
    { q: "Which city was devastated in November 1940?", options: ["Coventry", "Edinburgh", "Bristol", "Oxford"], answer: 0, explain: "14 November 1940." },
    { q: "What was the ‘phoney war’?", options: ["The early months with little fighting in the west", "A fake battle for training", "The war in Japan"], answer: 0, explain: "September 1939 – spring 1940." },
    { q: "Why did Germany switching to bomb London help the RAF?", options: ["The RAF's airfields had time to recover", "London had no people", "The bombs missed"], answer: 0, explain: "It took pressure off Fighter Command." },
    { q: "Where were the first atomic bombs dropped?", options: ["Hiroshima and Nagasaki", "Berlin and Dresden", "Tokyo and Osaka"], answer: 0, explain: "In August 1945." }
  ],
  sources: [
    { title: "Source A", origin: "From Winston Churchill's speech to Parliament on 4 June 1940, after the Dunkirk evacuation.",
      text: "Churchill promised that Britain would keep fighting: “we shall fight on the beaches”. He also warned that ‘wars are not won by evacuations’.",
      questions: [
        { q: "What was the purpose of this speech?", options: ["To boost morale and show Britain would not give up", "To announce Britain's surrender", "To explain the Treaty of Versailles"], answer: 0, explain: "Britain was in great danger after Dunkirk." },
        { q: "Why did Churchill warn that wars aren't won by evacuations?", options: ["Dunkirk was a rescue, not a victory", "He was angry with the navy", "The war had ended"], answer: 0, explain: "He didn't want people to think Dunkirk was a triumph." }] },
    { title: "Source B", origin: "A famous photograph taken on 29 December 1940 and printed in a British newspaper.",
      text: "The dome of St Paul's Cathedral rises out of thick smoke and flames as London burns around it during the Blitz.",
      questions: [
        { q: "Why do you think the newspaper chose to print this photograph?", options: ["It showed London surviving and boosted morale", "It showed the war was lost", "It advertised the cathedral"], answer: 0, explain: "St Paul's standing firm became a symbol of the ‘Blitz spirit’." }],
      ask: { q: "How useful is Source B for studying the Blitz?", model: "It is useful because it is a real photograph showing the scale of the fires in London. However, it was chosen and published to boost morale, so it shows a symbol of survival rather than the deaths, homelessness and fear many people experienced." } }
  ],
  essays: [
    { q: "Explain why Britain won the Battle of Britain in 1940.", type: "explain",
      paras: [
        { label: "Reason 1: Radar and organisation",
          point: ["Radar and Dowding's system meant the RAF could meet attacks efficiently.", "The RAF had pilots.", "Britain is near France."],
          evidence: ["A chain of radar stations along the coast gave early warning, and Fighter Command sent squadrons exactly where they were needed.", "Rationing began in January 1940.", "Churchill smoked cigars."],
          explain: ["This meant the RAF didn't waste fuel or pilots patrolling, so its smaller force could defend Britain.", "This shows radar was invented.", "So children were evacuated."] },
        { label: "Reason 2: Planes and pilots",
          point: ["The RAF had good fighter planes and determined pilots.", "Planes can fly.", "The war was in the air."],
          evidence: ["Spitfires and Hurricanes were a match for German fighters, and pilots came from Britain, Poland, Czechoslovakia and the Commonwealth.", "D-Day was in 1944.", "The Blitz hit Coventry."],
          explain: ["Fighting over home ground, shot-down RAF pilots could fly again, while German crews were captured.", "This shows Poland was in the war.", "So the war became a world war."] },
        { label: "Reason 3: German mistakes",
          point: ["German mistakes also helped Britain win.", "Germany had a big army.", "Hitler was the leader of Germany."],
          evidence: ["On 7 September 1940 the Luftwaffe switched from attacking RAF airfields to bombing London.", "Dunkirk was in May–June 1940.", "Stalin signed a pact in 1939."],
          explain: ["This gave the damaged airfields time to recover just when the RAF was close to breaking.", "This shows London was bombed.", "So Churchill became Prime Minister."] }],
      conclusion: "Britain won thanks to radar, good planes and brave pilots – but Germany's switch to bombing London came at a crucial moment.",
      model: "Britain won the Battle of Britain for several reasons. Firstly, radar gave early warning of German raids, and Dowding's Fighter Command system sent squadrons where they were needed, so the RAF used its limited planes efficiently.\nSecondly, Spitfires and Hurricanes were good fighters, flown by pilots from Britain, Poland and the Commonwealth. Fighting over home ground meant British pilots who were shot down could fly again.\nFinally, the Luftwaffe made a mistake on 7 September 1940 by switching to bombing London, which let the RAF airfields recover.\nOverall, Britain's preparation was vital, but the German mistake came at a crucial moment." }
  ],
  words: [
    { w: "evacuation", syl: "e-vac-u-a-tion", say: "ee, vak, you, ay, shun", def: "Moving people away from danger." },
    { w: "rationing", syl: "ra-tion-ing", say: "rash, un, ing", def: "Limiting how much food and goods each person can have." },
    { w: "Blitzkrieg", syl: "Blitz-krieg", say: "blits, kreeg", def: "‘Lightning war’ – a fast attack with tanks and planes." },
    { w: "Luftwaffe", syl: "Luft-waf-fe", say: "looft, vaf, uh", def: "The German air force." },
    { w: "morale", syl: "mo-rale", say: "muh, rahl", def: "How confident and cheerful people feel.", tip: "Not ‘moral’ – it ends in **-ale**." }
  ]
});

/* ---------------------------------------------------------------- 8 */
secs.push({
  id: "holocaust", group: G, icon: "🕯️", title: "The Holocaust", dates: "1933–1945",
  notes: [
    { h: "What was the Holocaust?",
      p: ["The **Holocaust** was the persecution and **murder of about six million Jewish people** by the Nazi regime and its collaborators between 1941 and 1945. The Nazis also persecuted and murdered **Roma and Sinti** people, **disabled people**, **gay men**, political opponents, Soviet prisoners of war and others.",
          "The Holocaust built on centuries of **antisemitism** (hatred of Jewish people) in Europe. Nazi ideas falsely claimed that Jews were a separate, inferior ‘race’."],
      tip: "This topic is about real people. It's important to remember that each number was a person with a family and a life." },
    { h: "Persecution, 1933–1939",
      list: ["**1 April 1933**: a **boycott** of Jewish shops and businesses.", "1933: Jewish people were sacked from government jobs such as teaching.",
             "**1935**: the **Nuremberg Laws** took away Jews' German citizenship and banned marriages between Jews and non-Jews.",
             "**9–10 November 1938**: **Kristallnacht** (‘Night of Broken Glass’) – synagogues were burned, Jewish shops and homes smashed, about 100 Jews murdered and around 30,000 Jewish men sent to concentration camps.",
             "**1938–1939**: the **Kindertransport** brought about 10,000 mainly Jewish children to safety in Britain."] },
    { h: "From persecution to mass murder",
      list: ["After invading Poland in 1939, the Nazis forced Jews into overcrowded **ghettos**, such as the **Warsaw Ghetto** (1940), where many died from hunger and disease.",
             "From **June 1941**, after invading the USSR, killing squads (**Einsatzgruppen**) shot over a million Jews.",
             "**January 1942**: at the **Wannsee Conference**, Nazi officials organised the ‘**Final Solution**’ – the plan to murder all of Europe's Jews.",
             "Jews were transported by train to **death camps**, including **Auschwitz-Birkenau**, Treblinka, Sobibor and Belzec, where most were murdered in gas chambers."] },
    { h: "Resistance, rescue and liberation",
      list: ["**Resistance**: the **Warsaw Ghetto Uprising** (April–May 1943); escapes and revolts in camps; hiding and smuggling children.",
             "**Rescuers**: people such as Oskar Schindler saved Jews, often risking their own lives.",
             "**Liberation**: Soviet troops reached **Auschwitz on 27 January 1945** – now **Holocaust Memorial Day**. British troops liberated **Bergen-Belsen** in April 1945.",
             "Nazi leaders were put on trial at **Nuremberg** in 1945–46."] }
  ],
  people: [
    { name: "Anne Frank", dates: "1929–1945", icon: "📔", role: "Jewish girl who hid with her family in Amsterdam for two years and kept a diary.", why: "She died in Bergen-Belsen; her diary, published after the war, is read around the world." },
    { name: "Nicholas Winton", dates: "1909–2015", icon: "🚂", role: "British man who organised trains to bring children from Czechoslovakia in 1939.", why: "He helped rescue 669 children, mostly Jewish." },
    { name: "Oskar Schindler", dates: "1908–1974", icon: "🏭", role: "German factory owner and Nazi Party member.", why: "He saved about 1,200 Jews by employing them in his factories." },
    { name: "Heinrich Himmler", dates: "1900–1945", icon: "⚫", role: "Head of the SS.", why: "He was one of the main organisers of the Holocaust." }
  ],
  timeline: [
    { d: "1 April 1933", e: "Boycott of Jewish shops" },
    { d: "1935", e: "Nuremberg Laws" },
    { d: "9 November 1938", e: "Kristallnacht" },
    { d: "December 1938", e: "First Kindertransport arrives in Britain" },
    { d: "November 1940", e: "Warsaw Ghetto sealed" },
    { d: "June 1941", e: "Mass shootings by the Einsatzgruppen begin" },
    { d: "20 January 1942", e: "Wannsee Conference" },
    { d: "April 1943", e: "Warsaw Ghetto Uprising" },
    { d: "27 January 1945", e: "Auschwitz liberated by Soviet troops" },
    { d: "April 1945", e: "British troops liberate Bergen-Belsen" }
  ],
  cards: [
    { q: "About how many Jewish people were murdered in the Holocaust?", a: "About six million." },
    { q: "What is antisemitism?", a: "Hatred of, or prejudice against, Jewish people." },
    { q: "What were the Nuremberg Laws (1935)?", a: "Laws that took away Jews' German citizenship and banned marriage between Jews and non-Jews." },
    { q: "What was Kristallnacht?", a: "9–10 November 1938: Nazi attacks on synagogues, Jewish homes and shops." },
    { q: "What was the Kindertransport?", a: "The rescue of about 10,000 mainly Jewish children to Britain in 1938–39." },
    { q: "What was decided at the Wannsee Conference?", a: "How to carry out the ‘Final Solution’ – the murder of Europe's Jews (January 1942)." },
    { q: "Which other groups did the Nazis persecute?", a: "Roma and Sinti, disabled people, gay men, political opponents, Soviet prisoners of war and others." },
    { q: "Why is 27 January Holocaust Memorial Day?", a: "Auschwitz was liberated on 27 January 1945." }
  ],
  quiz: [
    { q: "What does ‘Kristallnacht’ mean?", options: ["Night of Broken Glass", "Night of the Long Knives", "Crystal Palace"], answer: 0, explain: "Named after the smashed windows." },
    { q: "What were ghettos?", options: ["Closed-off, overcrowded areas of cities where Jews were forced to live", "Holiday camps", "Army bases"], answer: 0, explain: "Many people died of hunger and disease in them." },
    { type: "match", q: "Match each event to its year.", pairs: [["Nuremberg Laws", "1935"], ["Kristallnacht", "1938"], ["Wannsee Conference", "1942"], ["Liberation of Auschwitz", "1945"]], explain: "Persecution grew step by step into genocide." },
    { q: "What was the Warsaw Ghetto Uprising?", options: ["An armed revolt by Jews in the ghetto in 1943", "A German attack", "A football match"], answer: 0, explain: "It showed Jewish resistance against overwhelming odds." },
    { type: "tf", q: "Only Jewish people were persecuted by the Nazis.", answer: false, explain: "Roma and Sinti, disabled people, gay men and others were also persecuted and murdered." },
    { q: "Who organised trains to rescue 669 children from Czechoslovakia?", options: ["Nicholas Winton", "Oskar Schindler", "Winston Churchill"], answer: 0, explain: "His work only became widely known in 1988." },
    { q: "Which camp did British troops liberate in April 1945?", options: ["Bergen-Belsen", "Auschwitz", "Treblinka"], answer: 0, explain: "Soviet troops liberated Auschwitz." },
    { q: "What is genocide?", options: ["The deliberate attempt to destroy a whole people", "A type of war", "A law"], answer: 0, explain: "The word was created in 1944 to describe crimes like the Holocaust." }
  ],
  sources: [
    { title: "Source A", origin: "A photograph from 1 April 1933, the day of the Nazi boycott.",
      text: "Members of the SA stand outside a Jewish-owned shop. A sign in the window says: ‘Germans! Defend yourselves! Don't buy from Jews!’",
      questions: [
        { q: "What does the source show about the early stages of persecution?", options: ["The Nazis publicly tried to ruin Jewish businesses", "Jewish shops were protected", "Germans ignored the Nazis completely"], answer: 0, explain: "It was the first nationwide action against Jews after Hitler took power." },
        { q: "Why were SA members standing outside?", options: ["To intimidate customers and stop them going in", "To guard the shop from thieves", "To advertise a sale"], answer: 0, explain: "It was intimidation." }] },
    { title: "Source B", origin: "Written for this app – a summary of what British soldiers and reporters described after liberating Bergen-Belsen in April 1945.",
      text: "British soldiers found thousands of unburied bodies and tens of thousands of starving, sick prisoners. Many prisoners were too weak to stand, and thousands died even after liberation. Reporters' accounts were broadcast and printed in Britain.",
      questions: [
        { q: "Why were these accounts important?", options: ["They showed people in Britain the reality of Nazi crimes", "They were propaganda against Britain", "They described the Battle of Britain"], answer: 0, explain: "Eyewitness reports made the horrors impossible to deny." }],
      ask: { q: "Why is it important to study eyewitness evidence about the Holocaust?", model: "Eyewitness evidence – from survivors, liberating soldiers and reporters – shows what really happened and proves the Holocaust against people who try to deny it. It also reminds us that each victim was a real person." } }
  ],
  essays: [
    { q: "Explain how Nazi persecution of Jewish people increased between 1933 and 1945.", type: "explain",
      paras: [
        { label: "Stage 1: Laws, 1933–1935",
          point: ["At first, persecution took the form of boycotts and laws that removed Jews' rights.", "Hitler became Chancellor.", "Jews lived in Germany."],
          evidence: ["The boycott of Jewish shops on 1 April 1933 was followed by the Nuremberg Laws in 1935, which took away citizenship and banned mixed marriages.", "Auschwitz was liberated in 1945.", "The Battle of Britain was in 1940."],
          explain: ["This separated Jews from the rest of society and made them second-class people in law.", "This shows the Nazis had laws.", "So Kristallnacht happened in 1935."] },
        { label: "Stage 2: Violence, 1938",
          point: ["In 1938 persecution became openly violent.", "1938 was before the war.", "Glass can break."],
          evidence: ["On Kristallnacht (9–10 November 1938) synagogues were burned, about 100 Jews were murdered and around 30,000 men were sent to camps.", "The Nuremberg Laws were in 1935.", "Rationing began in 1940."],
          explain: ["This showed that the state would now use violence against Jews, and many families tried desperately to leave Germany.", "This shows windows were smashed.", "So the war started."] },
        { label: "Stage 3: Genocide, 1941–1945",
          point: ["During the war, persecution became mass murder – genocide.", "The war was long.", "The Nazis had camps."],
          evidence: ["Einsatzgruppen shootings began in 1941, the Wannsee Conference organised the ‘Final Solution’ in 1942, and Jews were sent to death camps such as Auschwitz-Birkenau.", "The Kindertransport began in 1938.", "Anne Frank kept a diary."],
          explain: ["About six million Jews were murdered – the Nazis now aimed to destroy Europe's Jewish population entirely.", "This shows Auschwitz was a camp.", "So Germany lost the war."] }],
      conclusion: "Persecution grew in stages – from removing rights, to open violence, to systematic murder during the war.",
      model: "Nazi persecution of Jews increased in stages. From 1933 it began with boycotts and laws: the boycott of 1 April 1933 and the Nuremberg Laws of 1935 removed Jews' rights and citizenship.\nIn 1938 it became violent. On Kristallnacht synagogues were burned, about 100 Jews were killed and around 30,000 men were sent to concentration camps.\nDuring the war it became genocide. Mass shootings began in 1941, the Wannsee Conference organised the ‘Final Solution’ in 1942, and millions were murdered in death camps such as Auschwitz-Birkenau.\nOverall, persecution grew from discrimination to the murder of about six million Jewish people." }
  ],
  words: [
    { w: "Holocaust", syl: "Hol-o-caust", say: "hol, uh, korst", def: "The Nazi murder of about six million Jews." },
    { w: "antisemitism", syl: "an-ti-sem-i-tism", say: "an, tee, sem, ih, tizm", def: "Hatred of Jewish people." },
    { w: "persecution", syl: "per-se-cu-tion", say: "per, sih, kew, shun", def: "Cruel or unfair treatment of a group of people." },
    { w: "genocide", syl: "gen-o-cide", say: "jen, uh, side", def: "Trying to destroy a whole people." },
    { w: "ghetto", syl: "ghet-to", say: "get, oh", def: "A closed-off area where Jews were forced to live.", tip: "Silent **h**: **gh**etto. Double **tt**." }
  ]
});

/* ---------------------------------------------------------------- 9 */
secs.push({
  id: "coldwar", group: G, icon: "☢️", title: "The Cold War", dates: "1945–1991",
  notes: [
    { h: "Two superpowers",
      table: { head: ["", "USA", "USSR (Soviet Union)"], rows: [
        ["Ideas", "**Capitalism** – private businesses, profit", "**Communism** – the state owns industry and land"],
        ["Government", "Democracy – free elections", "One-party state – Communist Party only"],
        ["Leaders", "Truman, Kennedy, Reagan", "Stalin, Khrushchev, Gorbachev"]] },
      p2: ["Allies against Hitler, they became rivals after 1945. It was a **Cold War** because they never fought each other directly – instead there was an **arms race**, propaganda, spying and **proxy wars**."] },
    { h: "The Cold War begins, 1945–1949",
      list: ["At **Yalta** and **Potsdam** (1945) the leaders disagreed over Germany and eastern Europe.", "The USSR set up communist governments across eastern Europe. In **1946** Churchill spoke of an ‘**iron curtain**’ dividing Europe.",
             "**1947**: the **Truman Doctrine** – the USA would help countries resist communism (**containment**). The **Marshall Plan** gave billions of dollars to rebuild western Europe.",
             "**1948–49**: the **Berlin Blockade** – Stalin cut off West Berlin by land; the West supplied it by air (the **Berlin Airlift**).",
             "**1949**: **NATO** formed; the USSR tested its first atomic bomb."] },
    { h: "Crises and conflicts",
      list: ["**Korean War** (1950–53): communist North Korea invaded South Korea; US-led UN forces fought back.",
             "**Space race**: the USSR launched **Sputnik** (1957) and the first man in space, **Yuri Gagarin** (1961); the USA landed on the Moon in **1969**.",
             "**Berlin Wall** (13 August 1961): built to stop East Germans escaping to the West.",
             "**Cuban Missile Crisis** (October 1962): the USSR placed nuclear missiles on Cuba. For 13 days the world came close to nuclear war, until Khrushchev agreed to remove them (and the USA secretly agreed to remove its missiles from Turkey).",
             "**Vietnam War**: the USA fought to stop communism in Vietnam, but withdrew in 1973."] },
    { h: "The end of the Cold War",
      list: ["**Mikhail Gorbachev** became Soviet leader in 1985 and introduced reforms.", "The **Berlin Wall fell on 9 November 1989**.",
             "Germany reunited in **1990**, and the **USSR broke up in December 1991**."] }
  ],
  people: [
    { name: "Harry Truman", dates: "1884–1972", icon: "🇺🇸", role: "US President 1945–1953.", why: "His Truman Doctrine (1947) set the policy of containing communism." },
    { name: "Joseph Stalin", dates: "1878–1953", icon: "☭", role: "Soviet leader until 1953.", why: "He took control of eastern Europe and blockaded Berlin." },
    { name: "John F. Kennedy", dates: "1917–1963", icon: "🇺🇸", role: "US President during the Cuban Missile Crisis.", why: "He used a naval blockade of Cuba instead of an attack; he was assassinated in 1963." },
    { name: "Nikita Khrushchev", dates: "1894–1971", icon: "☭", role: "Soviet leader who placed missiles on Cuba.", why: "He agreed to remove them, ending the crisis." },
    { name: "Mikhail Gorbachev", dates: "1931–2022", icon: "🕊️", role: "Last leader of the Soviet Union.", why: "His reforms helped end the Cold War peacefully." }
  ],
  timeline: [
    { d: "1945", e: "Yalta and Potsdam conferences" },
    { d: "1946", e: "Churchill's ‘iron curtain’ speech" },
    { d: "1947", e: "Truman Doctrine and Marshall Plan" },
    { d: "June 1948", e: "Berlin Blockade begins" },
    { d: "1949", e: "NATO formed; USSR tests an atomic bomb" },
    { d: "1950", e: "Korean War begins" },
    { d: "13 August 1961", e: "Berlin Wall built" },
    { d: "October 1962", e: "Cuban Missile Crisis" },
    { d: "9 November 1989", e: "Fall of the Berlin Wall" },
    { d: "December 1991", e: "The USSR breaks up" }
  ],
  cards: [
    { q: "Why was it called a ‘cold’ war?", a: "The USA and USSR never fought each other directly." },
    { q: "What is capitalism?", a: "An economic system based on private businesses and profit." },
    { q: "What is communism?", a: "A system where the state owns industry and land, run by one party." },
    { q: "What was the Truman Doctrine?", a: "A US promise (1947) to help countries resist communism – containment." },
    { q: "What was the Marshall Plan?", a: "US money to rebuild western Europe (from 1947)." },
    { q: "What was the Berlin Airlift?", a: "Supplying West Berlin by air during the Soviet blockade, 1948–49." },
    { q: "Why was the Berlin Wall built?", a: "To stop East Germans escaping to the West (1961)." },
    { q: "What happened in the Cuban Missile Crisis?", a: "The USSR put nuclear missiles on Cuba in 1962; after 13 tense days they were removed." },
    { q: "When did the Berlin Wall fall?", a: "9 November 1989." }
  ],
  quiz: [
    { q: "Which idea did the USSR follow?", options: ["Communism", "Capitalism", "Fascism", "Monarchy"], answer: 0, explain: "The USA followed capitalism." },
    { q: "Who made the ‘iron curtain’ speech?", options: ["Winston Churchill", "Harry Truman", "Stalin", "Kennedy"], answer: 0, explain: "In Fulton, Missouri, in March 1946." },
    { type: "match", q: "Match each event to its year.", pairs: [["Berlin Blockade begins", "1948"], ["Berlin Wall built", "1961"], ["Cuban Missile Crisis", "1962"], ["Berlin Wall falls", "1989"]], explain: "Berlin was at the centre of the Cold War." },
    { q: "What was ‘containment’?", options: ["Stopping the spread of communism", "Building walls", "A space mission"], answer: 0, explain: "The aim of the Truman Doctrine." },
    { type: "tf", q: "The USA and USSR fought a full-scale war against each other.", answer: false, explain: "They fought through proxy wars, like Korea and Vietnam, but never directly." },
    { q: "How did Kennedy respond to the missiles on Cuba?", options: ["A naval blockade (quarantine) of Cuba", "An immediate nuclear attack", "He ignored them"], answer: 0, explain: "It gave Khrushchev time to back down." },
    { q: "Who was the first person in space?", options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin"], answer: 0, explain: "In April 1961 – a Soviet success." },
    { q: "Which Soviet leader's reforms helped end the Cold War?", options: ["Gorbachev", "Stalin", "Khrushchev"], answer: 0, explain: "He became leader in 1985." }
  ],
  sources: [
    { title: "Source A", origin: "From a speech by Winston Churchill in Fulton, Missouri, USA, in March 1946.",
      text: "Churchill said that “an iron curtain has descended across the Continent”, dividing a free western Europe from an eastern Europe under Soviet control.",
      questions: [
        { q: "What did Churchill mean by an ‘iron curtain’?", options: ["A division of Europe between Soviet-controlled east and free west", "A real metal wall", "A new kind of weapon"], answer: 0, explain: "It was a metaphor – the Berlin Wall wasn't built until 1961." },
        { q: "Why did Churchill give this speech in the USA?", options: ["To warn Americans about the Soviet threat and keep the USA involved in Europe", "To announce a new war", "To praise Stalin"], answer: 0, explain: "He wanted British–American cooperation against the USSR." }] },
    { title: "Source B", origin: "A British cartoon by Leslie Illingworth in the Daily Mail, 29 October 1962.",
      text: "Kennedy and Khrushchev are arm-wrestling. Each sits on a nuclear bomb, and each has his finger on a button. Khrushchev says: ‘OK Mr President, let's talk.’",
      questions: [
        { q: "What does the cartoon suggest about the Cuban Missile Crisis?", options: ["Both leaders risked destroying the world, and talking was the only way out", "The USA had won easily", "Cuba started the crisis"], answer: 0, explain: "They are both sitting on bombs – neither can win." }],
      ask: { q: "Why do you think the cartoonist drew both leaders sitting on bombs?", model: "To show that both sides had the power to destroy each other – and everyone else. Neither could win a nuclear war, so the cartoon suggests that negotiation was the only sensible choice, which is how the crisis ended." } }
  ],
  essays: [
    { q: "Explain why the USA and the USSR became rivals after 1945.", type: "explain",
      paras: [
        { label: "Reason 1: Different ideas",
          point: ["The USA and USSR had opposing ideologies.", "The USA is a big country.", "Russia is cold."],
          evidence: ["The USA was capitalist and democratic, while the USSR was communist with one-party rule; each believed its system should spread.", "The Berlin Wall fell in 1989.", "Gagarin went into space in 1961."],
          explain: ["This meant each saw the other as a threat to its way of life once Hitler, their common enemy, was defeated.", "This shows they were different.", "So the space race happened."] },
        { label: "Reason 2: Eastern Europe",
          point: ["Soviet control of eastern Europe alarmed the West.", "Europe has many countries.", "Churchill was British."],
          evidence: ["After 1945 the USSR set up communist governments in countries such as Poland, and in 1946 Churchill warned of an ‘iron curtain’.", "The Korean War started in 1950.", "Kennedy was assassinated in 1963."],
          explain: ["Stalin saw this as protection against invasion, but the West saw it as communist expansion – so trust broke down.", "This shows Poland was communist.", "So NATO was formed in 1991."] },
        { label: "Reason 3: Actions and the atomic bomb",
          point: ["Each side's actions increased fear and suspicion.", "Bombs are dangerous.", "Truman was President."],
          evidence: ["The USA had the atomic bomb from 1945; the Truman Doctrine and Marshall Plan (1947) aimed to contain communism, and Stalin responded with the Berlin Blockade (1948).", "The Moon landing was in 1969.", "Gorbachev became leader in 1985."],
          explain: ["Each move was seen as aggressive by the other side, creating a cycle of rivalry and an arms race.", "This shows money was given.", "So the Cold War ended."] }],
      conclusion: "Different ideologies made rivalry likely, and disagreements over eastern Europe and each side's actions turned it into the Cold War.",
      model: "The USA and USSR became rivals for several reasons. Firstly, they had opposing ideologies – capitalism and democracy against communism and one-party rule – and once Hitler was defeated they saw each other as a threat.\nSecondly, the USSR took control of eastern Europe after 1945. Stalin saw this as protection, but the West saw it as expansion; Churchill warned of an ‘iron curtain’ in 1946.\nFinally, each side's actions increased suspicion: the US atomic bomb, the Truman Doctrine and Marshall Plan in 1947, and the Berlin Blockade in 1948.\nOverall, ideology made rivalry likely, and events after 1945 turned it into the Cold War." }
  ],
  words: [
    { w: "communism", syl: "com-mu-nism", say: "com, yoo, nizm", def: "A system where the state owns industry and land.", tip: "Double **mm**." },
    { w: "capitalism", syl: "cap-i-tal-ism", say: "cap, ih, tul, izm", def: "A system based on private businesses and profit." },
    { w: "superpower", syl: "su-per-pow-er", say: "soo, per, pow, er", def: "A hugely powerful country, like the USA or USSR." },
    { w: "containment", syl: "con-tain-ment", say: "con, tain, ment", def: "Stopping the spread of communism." },
    { w: "ideology", syl: "i-de-ol-o-gy", say: "eye, dee, ol, uh, jee", def: "A set of political ideas and beliefs." }
  ]
});

/* ---------------------------------------------------------------- 10 */
secs.push({
  id: "civilrights", group: G, icon: "✊", title: "Civil rights in the USA", dates: "1954–1968",
  notes: [
    { h: "Segregation",
      list: ["In the southern states of the USA, **Jim Crow laws** **segregated** (separated) Black and white people in schools, buses, restaurants and more. In 1896 the Supreme Court had said ‘**separate but equal**’ was legal – but facilities for Black Americans were usually much worse.",
             "Many Black Americans were stopped from voting by unfair **literacy tests** and threats.", "Violence from groups such as the **Ku Klux Klan** (KKK) went largely unpunished."] },
    { h: "Key events, 1954–1957",
      list: ["**1954**: **Brown v Board of Education** – the Supreme Court ruled that segregated schools were unconstitutional.",
             "**1955**: the murder of 14-year-old **Emmett Till** shocked the nation.",
             "**1 December 1955**: **Rosa Parks** was arrested in Montgomery, Alabama, for refusing to give up her bus seat to a white man. The **Montgomery Bus Boycott** lasted 381 days, led by **Martin Luther King**. In 1956 the Supreme Court ruled bus segregation illegal.",
             "**1957**: the **Little Rock Nine** – nine Black students tried to attend a white high school in Arkansas. President Eisenhower sent troops to protect them."] },
    { h: "Protest and progress, 1960–1965",
      list: ["**1960**: **sit-ins** at segregated lunch counters, starting in Greensboro.", "**1961**: **Freedom Rides** on interstate buses.",
             "**1963**: in **Birmingham**, police used dogs and fire hoses on peaceful protesters, including children – shown on TV worldwide.",
             "**28 August 1963**: the **March on Washington** – about 250,000 people; King's ‘**I have a dream**’ speech.",
             "**1964**: the **Civil Rights Act** banned segregation in public places and discrimination in jobs.",
             "**1965**: marches from **Selma** led to the **Voting Rights Act**, which ended literacy tests."] },
    { h: "Different approaches",
      list: ["**Martin Luther King** and many others used **non-violent protest** and civil disobedience.",
             "**Malcolm X** argued for Black pride and self-defence; he was assassinated in 1965. **Black Power** groups grew in the late 1960s.",
             "**4 April 1968**: King was assassinated in Memphis."] }
  ],
  people: [
    { name: "Martin Luther King", dates: "1929–1968", icon: "🎤", role: "Baptist minister and leader of non-violent protest.", why: "He led the Montgomery Bus Boycott and the March on Washington, and won the Nobel Peace Prize in 1964." },
    { name: "Rosa Parks", dates: "1913–2005", icon: "🚌", role: "Civil rights activist arrested on a Montgomery bus in 1955.", why: "Her arrest sparked the Montgomery Bus Boycott." },
    { name: "Malcolm X", dates: "1925–1965", icon: "✊", role: "Activist who promoted Black pride and self-defence.", why: "He offered a different approach from King's non-violence." },
    { name: "Lyndon B. Johnson", dates: "1908–1973", icon: "🇺🇸", role: "US President 1963–1969.", why: "He signed the Civil Rights Act (1964) and Voting Rights Act (1965)." }
  ],
  timeline: [
    { d: "1954", e: "Brown v Board of Education" },
    { d: "1 December 1955", e: "Rosa Parks arrested; Montgomery Bus Boycott begins" },
    { d: "1957", e: "Little Rock Nine" },
    { d: "1960", e: "Greensboro sit-ins" },
    { d: "1961", e: "Freedom Rides" },
    { d: "28 August 1963", e: "March on Washington" },
    { d: "1964", e: "Civil Rights Act" },
    { d: "1965", e: "Selma marches; Voting Rights Act" },
    { d: "4 April 1968", e: "Martin Luther King assassinated" }
  ],
  cards: [
    { q: "What were Jim Crow laws?", a: "Laws in the southern USA that segregated Black and white people." },
    { q: "What did Brown v Board of Education (1954) decide?", a: "That segregated schools were unconstitutional." },
    { q: "What sparked the Montgomery Bus Boycott?", a: "Rosa Parks' arrest on 1 December 1955." },
    { q: "How long did the Montgomery Bus Boycott last?", a: "381 days." },
    { q: "Who were the Little Rock Nine?", a: "Nine Black students who attended a white school in Arkansas in 1957, protected by federal troops." },
    { q: "What happened on 28 August 1963?", a: "The March on Washington; King gave his ‘I have a dream’ speech." },
    { q: "What did the 1964 Civil Rights Act do?", a: "Banned segregation in public places and discrimination in employment." },
    { q: "What did the 1965 Voting Rights Act do?", a: "Ended literacy tests and protected Black Americans' right to vote." }
  ],
  quiz: [
    { q: "What is segregation?", options: ["Separating people by race", "Bringing people together", "A type of vote"], answer: 0, explain: "Jim Crow laws enforced it in the South." },
    { q: "Where did the bus boycott take place?", options: ["Montgomery, Alabama", "New York", "Little Rock", "Washington"], answer: 0, explain: "It lasted 381 days." },
    { type: "match", q: "Match each event to its year.", pairs: [["Brown v Board", "1954"], ["Bus boycott begins", "1955"], ["March on Washington", "1963"], ["Voting Rights Act", "1965"]], explain: "A decade of change." },
    { q: "Why did TV coverage of Birmingham in 1963 matter?", options: ["People saw police violence against peaceful protesters, which built support for change", "It showed sports", "It was censored"], answer: 0, explain: "It shocked the USA and the world." },
    { type: "tf", q: "Malcolm X and Martin Luther King always agreed about methods.", answer: false, explain: "King used non-violence; Malcolm X argued for self-defence." },
    { q: "Which President signed the Civil Rights Act of 1964?", options: ["Lyndon B. Johnson", "John F. Kennedy", "Eisenhower", "Truman"], answer: 0, explain: "Kennedy proposed it before he was killed; Johnson signed it." },
    { q: "What was a sit-in?", options: ["Protesters sitting at segregated lunch counters until served", "A meeting in Parliament", "A school lesson"], answer: 0, explain: "Starting in Greensboro in 1960." },
    { q: "Where was Martin Luther King assassinated?", options: ["Memphis", "Montgomery", "Washington", "Atlanta"], answer: 0, explain: "On 4 April 1968." }
  ],
  sources: [
    { title: "Source A", origin: "From Martin Luther King's speech at the March on Washington, 28 August 1963.",
      text: "King repeated the words “I have a dream” as he described a future where his children would be judged by their character, not the colour of their skin.",
      questions: [
        { q: "What was King's main aim in this speech?", options: ["To inspire people to support equal rights", "To call for violent revolution", "To support segregation"], answer: 0, explain: "It became one of the most famous speeches in history." },
        { q: "Why was the March on Washington important?", options: ["About 250,000 people showed huge support, putting pressure on Congress", "It ended the Cold War", "It was secret"], answer: 0, explain: "The Civil Rights Act followed in 1964." }] },
    { title: "Source B", origin: "A photograph taken in Little Rock, Arkansas, on 4 September 1957.",
      text: "Elizabeth Eckford, aged 15 and one of the Little Rock Nine, walks calmly towards Central High School. Behind her, a crowd of white students and adults shout at her angrily.",
      questions: [
        { q: "What does the photograph show about attitudes in Little Rock?", options: ["Many white people were hostile to desegregation", "Everyone welcomed the students", "The school was empty"], answer: 0, explain: "The angry crowd contrasts with her calm." }],
      ask: { q: "Why was this photograph useful to the civil rights movement?", model: "It showed the world a calm, brave teenager facing an angry mob just for going to school. Images like this shocked many Americans and increased pressure on the government to act, which is why President Eisenhower sent troops." } }
  ],
  essays: [
    { q: "‘Martin Luther King was the main reason for the success of the civil rights movement.’ How far do you agree?", type: "howfar",
      paras: [
        { label: "Agree: King's leadership",
          point: ["King's leadership and non-violent methods were vital.", "King was a minister.", "King lived in the South."],
          evidence: ["He led the 381-day Montgomery Bus Boycott and the 1963 March on Washington, where his ‘I have a dream’ speech inspired millions.", "The Berlin Wall was built in 1961.", "Malcolm X was assassinated in 1965."],
          explain: ["His non-violence won public sympathy and pressured the government, leading to the Civil Rights Act of 1964.", "This shows he gave speeches.", "So the KKK was formed."] },
        { label: "Disagree: ordinary people and other groups",
          point: ["However, many ordinary people and other groups also made the movement succeed.", "There were lots of people in America.", "People went to school."],
          evidence: ["Rosa Parks' arrest started the boycott, NAACP lawyers won Brown v Board in 1954, the Little Rock Nine and student sit-ins challenged segregation directly.", "King won the Nobel Peace Prize in 1964.", "The Moon landing was in 1969."],
          explain: ["Without thousands of brave individuals and organisations, King's leadership would have had nothing to lead.", "This shows Rosa Parks was on a bus.", "So segregation was legal."] },
        { label: "Disagree: TV and the government",
          point: ["Television and the federal government were also crucial.", "TV was invented.", "Presidents live in the White House."],
          evidence: ["TV showed police attacking peaceful protesters in Birmingham in 1963, and President Johnson pushed through the Civil Rights Act (1964) and Voting Rights Act (1965).", "Emmett Till was murdered in 1955.", "The Freedom Rides were in 1961."],
          explain: ["Public outrage and new federal laws turned protest into real legal change.", "This shows Birmingham is a city.", "So King was the main reason."] }],
      conclusion: "King was the most important single leader, but success depended on many ordinary people, organisations, the media and the government.",
      model: "Martin Luther King was very important. He led the Montgomery Bus Boycott and the March on Washington, and his non-violent methods won public sympathy, helping lead to the Civil Rights Act in 1964.\nHowever, many others mattered too. Rosa Parks started the boycott, NAACP lawyers won Brown v Board in 1954, and the Little Rock Nine and student sit-ins challenged segregation directly.\nTelevision and the government were also crucial: images of police violence in Birmingham shocked the nation, and President Johnson passed the Civil Rights Act and Voting Rights Act.\nOverall, I partly agree: King was the most important leader, but success came from many people working together." }
  ],
  words: [
    { w: "segregation", syl: "seg-re-ga-tion", say: "seg, rih, gay, shun", def: "Separating people by race." },
    { w: "discrimination", syl: "dis-crim-i-na-tion", say: "dis, krim, ih, nay, shun", def: "Treating people unfairly because of who they are." },
    { w: "boycott", syl: "boy-cott", say: "boy, cot", def: "Refusing to use or buy something as a protest.", tip: "Double **tt**." },
    { w: "unconstitutional", syl: "un-con-sti-tu-tion-al", say: "un, con, stih, tew, shun, ul", def: "Against the rules of the constitution (the highest law)." },
    { w: "protest", syl: "pro-test", say: "pro, test", def: "Showing strong disagreement, for example by marching or boycotting." }
  ]
});

})(window.SUBJECT.parts[0].sections);
