/* More exam questions for IGCSE Biology (4BI1) sections 3(b)–5(d), so each topic has a bank of 20.
   Same format as more-ks3.js. Written for this app in the style of Edexcel 4BI1. */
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

/* ---------------------------------------------------------------- 3(b) DNA, genes and proteins */
Q("ig-dna", [
  ["Define the terms gene and allele.", 2, ["Gene: a section of DNA that codes for a specific protein", "Allele: a different version of the same gene"], "A gene is a section of DNA coding for a protein; alleles are different versions of a gene."],
  ["Describe the structure of DNA.", 3, ["Two strands coiled to form a double helix", "Strands linked by pairs of bases", "A pairs with T, C pairs with G (complementary base pairing)"], "DNA is a double helix of two strands joined by complementary base pairs: A with T and C with G."],
  ["Name the four bases in DNA.", 2, ["Adenine, thymine", "Cytosine, guanine (all four for 2; 2–3 for 1)"], "Adenine, thymine, cytosine and guanine."],
  ["One strand of DNA has the bases ATTGCAC. Write the bases on the complementary strand.", 1, ["TAACGTG"], "TAACGTG"],
  ["A DNA molecule contains 30% adenine. Calculate the percentage of guanine.", 2, ["Thymine = 30%, so A + T = 60%", "C + G = 40%, so guanine = 20%"], "A = T = 30%, so C + G = 40% and G = 20%."],
  ["Where is DNA found in a eukaryotic cell?", 1, ["In the chromosomes in the nucleus"], "In chromosomes inside the nucleus."],
  ["What is a genome?", 1, ["All the genetic material (DNA) of an organism"], "The entire DNA of an organism."],
  ["Explain how the sequence of bases determines the protein made.", 2, ["Each group of three bases (triplet / codon) codes for one amino acid", "The order of amino acids determines the protein's shape"], "Every three bases code for one amino acid, so the base sequence sets the order of amino acids and hence the protein."],
  ["Describe transcription.", 3, ["Takes place in the nucleus", "DNA unzips and one strand is used as a template", "mRNA is made with complementary bases (U instead of T)"], "In the nucleus, the DNA unwinds and a complementary mRNA copy of one strand is made."],
  ["Describe translation.", 3, ["mRNA moves to a ribosome in the cytoplasm", "tRNA brings specific amino acids, matching anticodons to codons", "Amino acids are joined into a polypeptide chain"], "At the ribosome, tRNA molecules bring amino acids that match each mRNA codon and the amino acids are joined into a chain."],
  ["State two differences between DNA and mRNA.", 2, ["DNA double-stranded, mRNA single-stranded", "mRNA has uracil instead of thymine / mRNA is shorter / ribose sugar"], "DNA is double-stranded while mRNA is single-stranded, and mRNA contains uracil instead of thymine."],
  ["Explain why mRNA is needed to make proteins.", 2, ["DNA is too large to leave the nucleus", "mRNA carries the code to the ribosomes"], "DNA cannot leave the nucleus, so mRNA carries a copy of the gene to the ribosomes."],
  ["Define a mutation.", 1, ["A random change in the base sequence of DNA"], "A random change in the DNA base sequence."],
  ["Give two things that increase the rate of mutation.", 2, ["Ionising radiation (X-rays, gamma, UV)", "Certain chemicals (mutagens) e.g. tar in tobacco"], "Ionising radiation such as X-rays and UV, and chemicals like those in tobacco smoke."],
  ["Explain why most mutations have no effect on the organism.", 2, ["Many occur in non-coding DNA", "Or the changed triplet still codes for the same amino acid / protein still works"], "Most happen in DNA that doesn't code for proteins, or don't change the protein's shape."],
  { stem: "Part of a gene has the base sequence: TAC GGA TTC. A mutation changes it to: TAC GGT TTC.",
    parts: [
      { p: "(a)", q: "How many amino acids does this part of the gene code for?", marks: 1, points: ["3"], model: "Three (one per triplet)." },
      { p: "(b)", q: "Explain how this mutation might affect the protein.", marks: 3, points: ["The second triplet has changed", "May code for a different amino acid", "Protein shape may change so it may not work (or no effect if the same amino acid)"], model: "The second triplet is altered, which may change one amino acid; this could change the protein's shape and stop it working, or have no effect." }
    ] },
  ["Explain why a mutation can be beneficial.", 2, ["Produces a new allele / variation", "That may give an advantage in the environment (natural selection)"], "A mutation can create a new allele that helps the organism survive, so it is passed on."],
  ["Explain why identical twins have identical DNA.", 1, ["They form from the same fertilised egg (zygote) that splits"], "They come from one fertilised egg that split in two."]
]);

/* ---------------------------------------------------------------- 3(b) Inheritance */
Q("ig-genetics", [
  ["Define dominant and recessive.", 2, ["Dominant: allele expressed if present (even one copy)", "Recessive: allele only expressed if two copies are present"], "A dominant allele shows whenever it is present; a recessive allele shows only if there are two copies."],
  ["Define homozygous and heterozygous.", 2, ["Homozygous: two identical alleles", "Heterozygous: two different alleles"], "Homozygous means two identical alleles; heterozygous means two different alleles."],
  ["Define genotype and phenotype.", 2, ["Genotype: the alleles an organism has (e.g. Bb)", "Phenotype: the characteristic shown / physical appearance"], "Genotype is the combination of alleles; phenotype is the observable trait."],
  ["In mice, black fur (B) is dominant to brown (b). Two heterozygous mice are crossed. Give the expected ratio of offspring.", 3, ["Parents Bb × Bb", "Offspring BB, Bb, Bb, bb", "3 black : 1 brown"], "Bb × Bb gives BB, 2 Bb and bb, so 3 black : 1 brown."],
  ["Explain how a test cross shows whether a black mouse is BB or Bb.", 3, ["Cross with a brown (bb) mouse", "If all offspring are black the mouse is BB", "If any are brown (about half) it is Bb"], "Breed it with a homozygous recessive bb mouse: all black offspring means BB, but some brown offspring means Bb."],
  ["What is codominance? Give an example.", 2, ["Both alleles are expressed in the heterozygote", "E.g. red and white flowers give pink / blood group AB"], "Both alleles show in the phenotype, e.g. blood group AB."],
  ["Explain how a person can have blood group O when neither parent does.", 3, ["Parents are IAIo and IBIo (heterozygous)", "Each passes on the Io allele", "Child IoIo = group O (1 in 4 chance)"], "If one parent is IAIo and the other IBIo, each can pass on Io, giving an IoIo child with group O."],
  ["Explain why the ratio of boys to girls is about 1 : 1.", 2, ["Mother passes X only; father passes X or Y", "Half the sperm carry X and half Y"], "Every egg has an X; half the sperm carry X and half carry Y, so there is an equal chance."],
  ["What is meant by polygenic inheritance? Give an example.", 2, ["A characteristic controlled by many genes", "E.g. height / skin colour (continuous variation)"], "A trait controlled by several genes, like height."],
  { stem: "Cystic fibrosis is caused by a recessive allele (f). Two parents without the disorder have a child with cystic fibrosis.",
    parts: [
      { p: "(a)", q: "Give the genotypes of the parents and the child.", marks: 2, points: ["Parents Ff and Ff", "Child ff"], model: "Both parents are Ff carriers; the child is ff." },
      { p: "(b)", q: "Calculate the probability that their next child has cystic fibrosis.", marks: 1, points: ["0.25 / 25% / 1 in 4"], model: "1 in 4 (25%)." },
      { p: "(c)", q: "Calculate the probability that their next child is a carrier.", marks: 1, points: ["0.5 / 50% / 1 in 2"], model: "1 in 2 (50%)." }
    ] },
  ["In a pedigree diagram, two unaffected parents have an affected child. What does this show?", 2, ["The condition is caused by a recessive allele", "Both parents are carriers (heterozygous)"], "The allele must be recessive and both parents are carriers."],
  ["Why do observed ratios in genetic crosses often differ from expected ratios?", 2, ["Fertilisation is random", "Small sample sizes"], "Fertilisation is random, so with small numbers of offspring results vary from the expected ratio."],
  ["Explain the difference between continuous and discontinuous variation.", 2, ["Continuous: any value within a range (e.g. height)", "Discontinuous: distinct categories (e.g. blood group)"], "Continuous variation has a range of values; discontinuous has separate categories."],
  ["Give one characteristic affected only by genes and one affected by both genes and environment.", 2, ["Genes only: blood group / eye colour / natural hair colour", "Both: height / body mass / skin colour"], "Blood group is genetic only; body mass depends on both genes and environment."],
  ["Describe Darwin's theory of evolution by natural selection.", 4, ["Variation exists within a population (due to mutation)", "Competition / struggle for survival", "Individuals with advantageous alleles survive and reproduce", "Pass alleles to offspring, so the allele becomes more common over generations"], "Individuals vary; those with helpful features survive and breed, passing on their alleles, so over many generations those alleles become more common."],
  ["Explain why bacteria become resistant to antibiotics so quickly.", 2, ["Bacteria reproduce very quickly", "So the resistant allele spreads through many generations quickly"], "Bacteria divide very fast, so a resistant mutation spreads rapidly."],
  ["What is the genotype of a male, in terms of sex chromosomes?", 1, ["XY"], "XY"],
  ["Explain why carriers of a recessive disorder are not affected.", 1, ["They have one dominant (normal) allele, which is expressed"], "Their one dominant allele is enough to make the normal protein."]
]);

/* ---------------------------------------------------------------- 3(b) Cell division */
Q("ig-division", [
  ["State the number of chromosomes in a human body cell and a human gamete.", 2, ["Body cell: 46 (23 pairs) – diploid", "Gamete: 23 – haploid"], "Body cells have 46 chromosomes; gametes have 23."],
  ["Give three uses of mitosis.", 3, ["Growth", "Repair of damaged tissue", "Asexual reproduction / replacing cells"], "Growth, repair and asexual reproduction."],
  ["Explain why the cells produced by mitosis are genetically identical.", 2, ["DNA is copied exactly before division", "Each new cell receives one copy of every chromosome"], "The chromosomes are copied exactly and one copy goes into each new cell."],
  ["Explain why meiosis is needed to make gametes.", 2, ["Halves the chromosome number (diploid → haploid)", "So the zygote has the normal diploid number after fertilisation"], "Meiosis halves the chromosome number so that fertilisation restores the full number."],
  ["Explain how meiosis produces genetic variation.", 2, ["Chromosomes in each pair are shared out randomly (independent assortment)", "So each gamete has a different combination of alleles"], "Each gamete gets a random mixture of chromosomes from each pair, so they are all genetically different."],
  ["Compare mitosis and meiosis.", 4, ["Mitosis: one division, 2 cells; meiosis: two divisions, 4 cells", "Mitosis: diploid cells; meiosis: haploid", "Mitosis: identical; meiosis: genetically different", "Mitosis: growth/repair; meiosis: gametes (in testes / ovaries)"], "Mitosis gives two identical diploid cells for growth; meiosis gives four different haploid gametes."],
  ["Where does meiosis take place in humans and in flowering plants?", 2, ["Humans: testes and ovaries", "Plants: anthers and ovaries (ovules)"], "In human testes and ovaries, and in the anthers and ovaries of flowers."],
  ["What is a zygote?", 1, ["The diploid cell formed when two gametes fuse at fertilisation"], "The fertilised egg cell."],
  ["Explain why fertilisation increases variation.", 1, ["Random – any sperm can fertilise any egg"], "Which sperm meets which egg is random, creating new combinations."],
  ["What happens to the chromosomes just before a cell divides?", 1, ["They are copied (DNA replicates)"], "They are copied so each has two identical strands."],
  ["What is a stem cell?", 2, ["An unspecialised cell", "That can divide and differentiate into other cell types"], "An unspecialised cell that can divide and develop into different types of cell."],
  ["Give one difference between embryonic and adult stem cells.", 1, ["Embryonic can become any cell type; adult only a few types"], "Embryonic stem cells can become any cell type; adult ones only a few."],
  ["Give one possible medical use of stem cells.", 1, ["Replacing damaged cells e.g. in diabetes, paralysis, Parkinson's"], "Making new insulin-producing cells for diabetics."],
  ["Give one ethical objection to using embryonic stem cells.", 1, ["Embryos are destroyed / embryo has a potential life"], "The embryo is destroyed, which some believe is wrong."],
  { stem: "A dog has 78 chromosomes in each body cell.",
    parts: [
      { p: "(a)", q: "How many chromosomes are in a dog's sperm cell?", marks: 1, points: ["39"], model: "39" },
      { p: "(b)", q: "How many chromosomes are in a skin cell produced by mitosis?", marks: 1, points: ["78"], model: "78" },
      { p: "(c)", q: "How many cells are produced when one cell divides by meiosis?", marks: 1, points: ["4"], model: "4" }
    ] },
  ["Explain why cancer is linked to cell division.", 2, ["Uncontrolled mitosis", "Forms a tumour"], "Cancer cells divide by mitosis uncontrollably, forming a tumour."],
  ["What is differentiation?", 1, ["When a cell becomes specialised for a particular function"], "The process by which a cell becomes specialised."],
  ["Explain why asexual reproduction uses mitosis.", 1, ["Offspring need the full set of chromosomes identical to the parent"], "The offspring are made from body cells and must be identical to the parent."]
]);

/* ---------------------------------------------------------------- 4 Ecology */
Q("ig-ecology", [
  ["Define population, community and ecosystem.", 3, ["Population: all the organisms of one species in an area", "Community: all the populations of different species in an area", "Ecosystem: the community and its physical environment"], "A population is one species in an area; a community is all species living there; an ecosystem is the community plus the non-living environment."],
  ["Define habitat.", 1, ["The place where an organism lives"], "Where an organism lives."],
  ["Give two biotic and two abiotic factors that affect a population.", 4, ["Biotic: predators, disease", "Biotic: competition / food availability", "Abiotic: temperature, light", "Abiotic: water / pH / oxygen / minerals"], "Biotic: predators and competition. Abiotic: temperature and light."],
  ["Explain why a food chain rarely has more than five trophic levels.", 2, ["Energy is lost at each level (only about 10% passed on)", "Not enough energy to support more levels"], "So much energy is lost at each stage that there isn't enough left for more levels."],
  ["Give three ways energy is lost between trophic levels.", 3, ["Heat from respiration", "Not all parts eaten / undigested in faeces", "Excretion (urea) / movement"], "Energy is lost as heat from respiration, in uneaten parts and in faeces."],
  ["Explain why a pyramid of biomass is usually a better representation than a pyramid of numbers.", 2, ["Numbers can give odd shapes (e.g. one large tree supporting many insects)", "Biomass takes size into account"], "One large tree can support many insects, so a pyramid of numbers looks odd; biomass shows the mass at each level."],
  ["Give the names of the trophic levels in the chain: grass → rabbit → fox.", 3, ["Grass: producer", "Rabbit: primary consumer (herbivore)", "Fox: secondary consumer (carnivore)"], "Grass is the producer, the rabbit the primary consumer and the fox the secondary consumer."],
  ["What is the role of decomposers?", 2, ["Break down dead organisms and waste", "Release nutrients (minerals) back into the soil / CO₂ to the air"], "They break down dead material and return nutrients to the environment."],
  { stem: "In a food chain, grass receives 20 000 kJ. Rabbits get 2000 kJ and foxes 200 kJ.",
    parts: [
      { p: "(a)", q: "Calculate the efficiency of energy transfer from rabbits to foxes.", marks: 2, points: ["200 ÷ 2000 × 100", "= 10%"], model: "200 ÷ 2000 × 100 = 10%" },
      { p: "(b)", q: "Suggest why more energy would reach humans if they ate grain rather than meat.", marks: 2, points: ["Fewer trophic levels", "Less energy lost (as heat from respiration) along the chain"], model: "Eating plants removes a trophic level, so less energy is lost." }
    ] },
  ["Explain what would happen to a population of rabbits if the foxes died out.", 2, ["Rabbits would increase (less predation)", "Then fall as food runs out / disease / competition increases"], "Rabbit numbers would rise, then fall again as they ran out of grass."],
  ["Describe how to use a quadrat to estimate the population of daisies in a field.", 4, ["Place quadrats at random (random number coordinates)", "Count daisies in each quadrat", "Calculate the mean per quadrat (per m²)", "Multiply by the area of the field"], "Place many quadrats randomly, count the daisies in each, find the mean per m² and multiply by the field area."],
  ["A field is 500 m². The mean number of daisies per 0.25 m² quadrat is 3. Estimate the population.", 2, ["3 ÷ 0.25 = 12 per m²", "12 × 500 = 6000"], "12 per m² × 500 = 6000 daisies."],
  ["Describe how to use a transect to study the distribution of plants.", 2, ["Lay a tape measure across the area (e.g. from shade to sun)", "Place quadrats at regular intervals along it and record species / abiotic factors"], "Lay a line across the habitat and use quadrats at regular intervals along it."],
  ["What is meant by biodiversity?", 1, ["The variety of different species in an area"], "The range of species living in an area."],
  ["Explain why a food web is more stable than a food chain.", 2, ["Animals have more than one food source", "So if one species declines, they can eat another"], "Consumers have several food sources, so losing one species has less effect."],
  ["Explain why the numbers of predators and prey rise and fall in cycles.", 3, ["More prey means more food, so predators increase", "More predators eat more prey, so prey decrease", "Then predators decrease from lack of food"], "When prey are plentiful, predators increase; then prey fall, and predators fall after them."],
  ["What is a pyramid of energy and why is it always pyramid-shaped?", 2, ["Shows energy at each trophic level", "Energy is always lost between levels"], "It shows the energy at each level; it is always a pyramid because energy is lost at each stage."],
  ["Explain why quadrats must be placed at random.", 1, ["To avoid bias / so the sample is representative"], "To avoid bias, so the results represent the whole area."]
]);

/* ---------------------------------------------------------------- 4 Cycles within ecosystems */
Q("ig-cycles", [
  ["Name two processes that remove carbon dioxide from the air.", 2, ["Photosynthesis", "Dissolving in oceans"], "Photosynthesis, and dissolving in the oceans."],
  ["Name three processes that return carbon dioxide to the air.", 3, ["Respiration (plants, animals, decomposers)", "Combustion of fossil fuels / wood", "Decomposition"], "Respiration, combustion and decomposition."],
  ["Explain how carbon in a plant becomes part of an animal.", 2, ["Animal eats the plant", "Carbon compounds digested, absorbed and used to make the animal's molecules"], "The animal eats the plant and digests the carbon compounds, using them to build its own tissues."],
  ["Explain how fossil fuels were formed and why burning them affects the carbon cycle.", 3, ["Dead organisms did not decay fully (no oxygen)", "Compressed over millions of years into coal, oil and gas", "Burning releases carbon locked up for millions of years, increasing CO₂"], "Dead organisms were buried and compressed without decaying; burning them releases carbon that was stored for millions of years."],
  ["Describe the role of nitrogen-fixing bacteria.", 2, ["Convert nitrogen gas into ammonium / nitrogen compounds", "In soil or in root nodules of legumes (peas, clover)"], "They turn nitrogen gas into ammonium compounds, living in soil or in legume root nodules."],
  ["Describe the role of nitrifying bacteria.", 2, ["Convert ammonium into nitrites", "And nitrites into nitrates"], "They convert ammonium to nitrites and then nitrates."],
  ["Describe the role of denitrifying bacteria.", 2, ["Convert nitrates into nitrogen gas", "In waterlogged / anaerobic soils"], "They turn nitrates back into nitrogen gas, mostly in waterlogged soil."],
  ["Explain why farmers plough waterlogged fields or improve drainage.", 2, ["Adds oxygen to the soil", "Reduces denitrifying bacteria / helps nitrifying bacteria, so more nitrates"], "It aerates the soil, so denitrifying bacteria are less active and more nitrates stay in the soil."],
  ["Why do plants need nitrates?", 2, ["To make amino acids", "And proteins (for growth)"], "To make amino acids and proteins."],
  ["Explain why growing clover or peas improves soil fertility.", 2, ["They have nitrogen-fixing bacteria in root nodules", "When they die or are ploughed in, nitrogen compounds are added to the soil"], "Their root nodules contain nitrogen-fixing bacteria, adding nitrogen compounds to the soil."],
  ["What is the role of lightning in the nitrogen cycle?", 1, ["Its energy fixes nitrogen gas into nitrogen oxides / nitrates"], "Lightning turns nitrogen gas into nitrogen oxides, which form nitrates in soil."],
  ["Name the process by which decomposers return nitrogen to the soil.", 1, ["Decomposition / putrefaction – producing ammonium (ammonification)"], "Decomposition, which releases ammonium compounds."],
  { stem: "A gardener builds a compost heap from grass cuttings and kitchen waste.",
    parts: [
      { p: "(a)", q: "Explain why the compost heap gets warm.", marks: 2, points: ["Microorganisms (decomposers) respire", "Respiration releases heat"], model: "Decomposers respire as they break down the waste, releasing heat." },
      { p: "(b)", q: "Explain why the heap is turned regularly.", marks: 2, points: ["Adds oxygen", "For aerobic respiration of decomposers, so decay is faster"], model: "Turning adds oxygen so decomposers can respire aerobically and decay faster." },
      { p: "(c)", q: "Give one other condition that speeds up decay.", marks: 1, points: ["Moisture / warmth / small pieces (large surface area)"], model: "Keeping it moist." }
    ] },
  ["Explain how the water cycle involves plants.", 2, ["Plants take up water through roots", "Lose it by transpiration to the air"], "Plants absorb water from the soil and release it to the air through transpiration."],
  ["Explain how deforestation increases carbon dioxide in the air.", 2, ["Fewer trees to absorb CO₂ in photosynthesis", "Trees are burned or decay, releasing CO₂"], "There is less photosynthesis, and burning or rotting trees release carbon dioxide."],
  ["Explain why decay is slow in cold, dry conditions.", 2, ["Cold: enzymes of decomposers work slowly", "Dry: microorganisms need water to grow / for reactions"], "In the cold enzymes are slow, and without water microorganisms cannot grow well."],
  ["Explain why animals cannot use nitrogen gas directly.", 1, ["It is unreactive; they must get nitrogen from proteins in food"], "Nitrogen gas is unreactive, so animals get nitrogen by eating proteins."],
  ["Write the order of the nitrogen cycle from dead plant protein to nitrates in the soil.", 2, ["Decomposers → ammonium", "Nitrifying bacteria → nitrites → nitrates"], "Protein → (decomposers) ammonium → (nitrifying bacteria) nitrites → nitrates."]
]);

/* ---------------------------------------------------------------- 4 Human influences on the environment */
Q("ig-environment", [
  ["Name three greenhouse gases.", 3, ["Carbon dioxide", "Methane", "Water vapour / nitrous oxide / CFCs"], "Carbon dioxide, methane and water vapour."],
  ["Give two human activities that release methane.", 2, ["Cattle farming", "Rice paddy fields / landfill sites"], "Cattle farming and rice growing."],
  ["Give three possible effects of global warming.", 3, ["Sea levels rise (ice melting / flooding)", "Changes in climate / extreme weather", "Species migrate or become extinct / crop yields change"], "Rising sea levels, more extreme weather and changes in where species can live."],
  ["Explain how sulfur dioxide causes acid rain.", 3, ["Burning fossil fuels containing sulfur releases SO₂", "SO₂ dissolves in rainwater", "Forming sulfuric acid"], "Burning fuels releases sulfur dioxide, which dissolves in rain to make sulfuric acid."],
  ["Give two effects of acid rain.", 2, ["Kills trees / damages leaves", "Makes lakes acidic, killing fish / damages buildings"], "It damages trees and kills fish in lakes."],
  ["Explain why carbon monoxide is dangerous.", 2, ["Combines with haemoglobin (irreversibly)", "Reduces the oxygen the blood can carry"], "It binds to haemoglobin so the blood carries less oxygen."],
  ["Explain how untreated sewage causes fish to die in a river.", 4, ["Bacteria feed on the sewage and multiply", "Bacteria use oxygen for respiration", "Oxygen level in the water falls", "Fish die (suffocate)"], "Bacteria feed on the sewage and use up the oxygen in respiration, so fish suffocate."],
  ["Give three reasons why rainforests are cut down.", 3, ["Timber", "Land for farming (cattle / palm oil / soya)", "Land for building / roads / mining"], "For timber, farmland and to build roads and settlements."],
  ["Give three consequences of deforestation.", 3, ["Loss of habitats and biodiversity", "Soil erosion / leaching of nutrients / flooding", "More CO₂ in the air / less water vapour (affects rainfall)"], "Loss of habitats, soil erosion and more carbon dioxide in the air."],
  ["Explain why overfishing is a problem and suggest two ways to prevent it.", 3, ["Fish populations fall too low to recover", "Fishing quotas", "Larger mesh nets (so young fish escape) / closed seasons"], "Fish are caught faster than they breed; quotas and larger net mesh help stocks recover."],
  { stem: "Scientists measured the oxygen concentration and the number of mayfly larvae at points along a river below a sewage outflow.", table: { head: ["Distance downstream in m", "0 (outflow)", "100", "500", "1000"], rows: [["Oxygen in mg/dm³", "2", "4", "8", "10"], ["Mayfly larvae per sample", "0", "3", "20", "35"]] },
    parts: [
      { p: "(a)", q: "Describe the relationship between oxygen and mayfly larvae.", marks: 1, points: ["More oxygen, more mayfly larvae (positive correlation)"], model: "As oxygen increases, the number of mayfly larvae increases." },
      { p: "(b)", q: "Explain why mayfly larvae are called indicator species.", marks: 2, points: ["Their presence or absence shows the level of pollution", "They need high oxygen / are intolerant of pollution"], model: "They only survive in clean, oxygen-rich water, so they show how polluted the water is." },
      { p: "(c)", q: "Suggest why oxygen rises further downstream.", marks: 1, points: ["Sewage is diluted / broken down, so fewer bacteria using oxygen; oxygen dissolves from the air"], model: "The sewage is broken down and diluted, so bacteria use less oxygen." }
    ] },
  ["Explain how leaching of fertiliser leads to eutrophication.", 4, ["Nitrates wash into a lake, causing algal growth (algal bloom)", "Algae block light, plants below die", "Decomposers break down dead plants and use up oxygen", "Fish and other animals die"], "Fertiliser causes an algal bloom that blocks light; plants die and decomposers use up the oxygen, so fish die."],
  ["Explain why biological control can be better than pesticides.", 2, ["Specific to the pest / doesn't harm other species", "No chemicals build up in food chains / pests don't become resistant"], "It targets only the pest and leaves no chemicals in the food chain."],
  ["Explain how pesticides can build up in food chains.", 2, ["Not broken down / stored in body tissues", "Concentration increases at each trophic level (bioaccumulation)"], "The pesticide isn't broken down, so it becomes more concentrated at each level up the food chain."],
  ["Explain why plastic waste in the sea harms wildlife.", 2, ["Animals become trapped / tangled", "Eaten by mistake, blocking the gut / not biodegradable"], "Animals can be trapped or swallow plastic, which blocks their gut."],
  ["Give two ways to reduce the amount of carbon dioxide released.", 2, ["Use renewable energy / burn less fossil fuel", "Plant trees / reduce deforestation / insulate homes"], "Use renewable energy and plant more trees."],
  ["Explain why catalytic converters are fitted to cars.", 1, ["Convert carbon monoxide to carbon dioxide (and NOx to N₂)"], "They turn toxic carbon monoxide into carbon dioxide."],
  ["Explain how replanting and conservation help biodiversity.", 2, ["Restores habitats", "So species can survive / populations recover"], "Replanting restores habitats where species can live and breed."]
]);

/* ---------------------------------------------------------------- 5(a) Food production */
Q("ig-food", [
  ["Explain how glasshouses increase crop yield.", 3, ["Trap heat, so the temperature is higher", "Enzymes work faster / faster photosynthesis", "Longer growing season / protect from pests and weather"], "Glasshouses keep the crops warm so photosynthesis is faster, and they extend the growing season."],
  ["Explain why farmers add carbon dioxide to glasshouses.", 2, ["CO₂ is often the limiting factor for photosynthesis", "More photosynthesis gives more growth / yield"], "Extra carbon dioxide increases photosynthesis, so crops grow faster."],
  ["Explain why paraffin heaters are useful in glasshouses.", 2, ["Burning releases heat", "And carbon dioxide (both increase photosynthesis)"], "They release both heat and carbon dioxide."],
  ["Explain why adding more CO₂ eventually has no further effect.", 1, ["Another factor (light / temperature) becomes limiting"], "Something else, such as light, becomes the limiting factor."],
  ["Explain how fertilisers increase crop yield.", 2, ["Provide minerals e.g. nitrates", "Needed to make proteins for growth"], "Fertilisers supply nitrates for making proteins, so plants grow more."],
  ["Compare organic and inorganic fertilisers.", 2, ["Organic (manure) releases nutrients slowly / improves soil structure", "Inorganic gives exact amounts quickly but can leach into rivers"], "Manure releases nutrients slowly and improves the soil; artificial fertiliser acts quickly in exact amounts but can wash into rivers."],
  ["Give one advantage and one disadvantage of pesticides.", 2, ["Advantage: kill pests, increasing yield", "Disadvantage: may kill other species / build up in food chains / resistance"], "They kill pests, increasing yield, but can harm other organisms."],
  ["Describe how yeast is used to make bread.", 3, ["Yeast respires anaerobically (ferments) sugar", "Producing carbon dioxide", "Which makes the dough rise; ethanol evaporates when baked"], "Yeast ferments sugar to produce carbon dioxide, which makes the dough rise; baking evaporates the alcohol."],
  ["Explain why dough is left in a warm place to rise.", 1, ["Yeast enzymes work faster, so more CO₂ is produced"], "Warmth speeds up the yeast's respiration, producing CO₂ faster."],
  ["Describe how yoghurt is made.", 4, ["Milk is pasteurised (heated) to kill other microorganisms", "Cooled and Lactobacillus bacteria added", "Incubated at about 40 °C", "Bacteria convert lactose into lactic acid, which thickens the milk"], "Milk is heated, cooled and inoculated with Lactobacillus, then kept warm; the bacteria turn lactose to lactic acid, thickening it."],
  ["Explain why the milk is heated before making yoghurt.", 1, ["To kill bacteria that could spoil it / compete"], "To kill unwanted microorganisms."],
  ["Describe the conditions inside an industrial fermenter and why each is controlled.", 4, ["Aseptic (sterile) conditions to prevent contamination", "Nutrients supplied for growth", "Optimum temperature (water jacket) and pH for enzymes", "Oxygen supplied for aerobic respiration / stirring to mix"], "The fermenter is sterile, supplied with nutrients and oxygen, stirred, and kept at the best temperature and pH for the microorganisms."],
  ["Explain why a fermenter needs a water jacket.", 2, ["Microorganisms release heat during respiration", "Cooling keeps the temperature at the optimum"], "Respiring microbes produce heat; cold water removes it so the temperature stays at the optimum."],
  { stem: "Fish farming produces large quantities of fish in enclosed cages.",
    parts: [
      { p: "(a)", q: "Give two ways fish farmers maximise growth.", marks: 2, points: ["High-protein food / control quantity of feeding", "Keep out predators / control disease / remove waste / selective breeding / separate by age"], model: "Feed them high-protein food and keep predators out." },
      { p: "(b)", q: "Explain why disease spreads easily in fish farms.", marks: 1, points: ["Fish are kept close together (high density)"], model: "The fish are crowded together, so disease spreads quickly." },
      { p: "(c)", q: "Give one problem caused by treating fish with antibiotics.", marks: 1, points: ["Bacteria can become resistant / chemicals enter the wider environment"], model: "Bacteria may become resistant to the antibiotic." }
    ] },
  ["Explain why limiting the movement of farm animals increases food production.", 1, ["Less energy used in movement, so more is used for growth"], "Less energy is lost in movement, so more goes into growth."],
  ["Explain why glasshouses may be lit artificially at night.", 1, ["Light allows photosynthesis to continue for longer"], "So photosynthesis can continue for longer."],
  ["Explain why farmers rotate crops.", 2, ["Different crops use different nutrients / legumes add nitrogen", "Reduces build-up of pests and disease"], "Changing crops keeps the soil fertile and stops pests building up."],
  ["Name the microorganism used in yoghurt making.", 1, ["Lactobacillus (bacteria)"], "Lactobacillus bacteria."]
]);

/* ---------------------------------------------------------------- 5(b) Genetic modification */
Q("ig-gm", [
  ["Define genetic modification.", 1, ["Changing the DNA of an organism by adding a gene from another organism"], "Transferring a gene from one organism into another."],
  ["Explain the roles of restriction enzymes and ligase in genetic modification.", 2, ["Restriction enzymes cut DNA at specific sites (leaving sticky ends)", "Ligase joins the gene into the plasmid / vector"], "Restriction enzymes cut out the gene and open the plasmid; ligase joins them together."],
  ["What is a vector? Give two examples.", 2, ["Something that carries the gene into the host cell", "Plasmid / virus"], "A vector carries DNA into a cell, e.g. a plasmid or a virus."],
  ["What are sticky ends and why are they useful?", 2, ["Short single-stranded overhangs of unpaired bases", "Allow complementary base pairing with matching ends, so DNA joins"], "They are short unpaired sections of DNA that pair with matching ends, helping the gene join the plasmid."],
  ["Explain why the same restriction enzyme is used to cut the gene and the plasmid.", 1, ["Produces matching (complementary) sticky ends"], "So the sticky ends match and join together."],
  ["Describe how bacteria are used to make human insulin.", 5, ["The human insulin gene is cut out using a restriction enzyme", "Plasmid cut with the same enzyme", "Gene joined into plasmid with ligase (recombinant plasmid)", "Plasmid inserted into a bacterium", "Bacteria multiply in a fermenter and produce insulin"], "The insulin gene is cut out and inserted into a plasmid with ligase; the plasmid is put into bacteria, which multiply in a fermenter and make insulin."],
  ["Explain why bacteria are good for producing human proteins.", 2, ["Reproduce very quickly", "Same genetic code, so they can make human proteins / easy to grow"], "They multiply rapidly and can read human genes because the genetic code is universal."],
  ["Give two examples of genetically modified crops and the benefit of each.", 2, ["Herbicide-resistant crops – farmers can kill weeds without killing the crop", "Pest-resistant (Bt) crops / Golden rice with vitamin A / drought-resistant"], "Pest-resistant crops reduce damage by insects; Golden rice contains vitamin A to reduce deficiency."],
  ["Give two concerns about growing GM crops.", 2, ["Genes could spread to wild plants (superweeds)", "Effects on insects / biodiversity / possible health effects / cost to farmers"], "Genes might spread to wild plants, and effects on wildlife and health are not fully known."],
  ["Explain how Bt crops reduce the use of pesticides.", 2, ["The crop contains a gene for a toxin that kills insect pests", "So less pesticide needs spraying"], "The plant makes its own insecticide, so farmers spray less."],
  ["Explain why human insulin from GM bacteria is better than insulin from pigs.", 2, ["Exactly the same as human insulin, so fewer side-effects / allergic reactions", "Can be made in large quantities / no ethical objection to using animals"], "It is identical to human insulin, causes fewer reactions, and can be made in large amounts."],
  { stem: "Golden rice has been genetically modified to produce beta-carotene, which the body uses to make vitamin A.",
    parts: [
      { p: "(a)", q: "Explain why Golden rice was developed.", marks: 2, points: ["Many people in some countries rely on rice as their main food", "Vitamin A deficiency causes blindness / illness"], model: "Rice is the main food for many people who lack vitamin A, which can cause blindness." },
      { p: "(b)", q: "Suggest one reason why some people oppose Golden rice.", marks: 1, points: ["Unknown long-term effects / genes may spread / better to improve diet another way"], model: "Its long-term effects on health and the environment are unknown." }
    ] },
  ["What is a transgenic organism?", 1, ["One that contains genes from another species"], "An organism containing a gene from a different species."],
  ["Explain why a marker gene is sometimes added along with the useful gene.", 1, ["To identify which bacteria have taken up the plasmid (e.g. antibiotic resistance)"], "So scientists can find which cells took up the new gene."],
  ["Explain why GM crops might increase yields.", 2, ["Less damage by pests / weeds / drought", "So more of the crop survives to harvest"], "Crops resist pests, weeds or drought, so more survive."],
  ["Explain why genes can be transferred between very different species.", 1, ["All organisms use the same genetic code (DNA with the same bases)"], "The genetic code is the same in all organisms."],
  ["Give one use of genetically modified animals.", 1, ["Producing human proteins in milk (e.g. clotting factors) / disease-resistant animals"], "Goats that make human proteins in their milk."],
  ["Explain what is meant by recombinant DNA.", 1, ["DNA made by combining DNA from two different sources"], "DNA that combines genes from two different organisms."]
]);

/* ---------------------------------------------------------------- 5(c) Cloning (Paper 2 only) */
Q("ig-cloning", [
  ["Define a clone.", 1, ["An organism genetically identical to its parent"], "An organism genetically identical to its parent."],
  ["Describe the steps in cloning an animal by nuclear transfer.", 4, ["Remove the nucleus from an egg cell (enucleated egg)", "Take the nucleus from a body cell of the animal to be cloned", "Insert it into the empty egg and stimulate it to divide (electric shock)", "Implant the embryo into the uterus of a surrogate mother"], "Remove an egg's nucleus, insert a body cell nucleus from the donor, give an electric shock to start division and implant the embryo in a surrogate."],
  ["Explain why the cloned animal is identical to the donor of the body cell and not the egg donor.", 2, ["All the genetic information comes from the body cell nucleus", "The egg's nucleus was removed"], "The egg's nucleus was removed, so all the DNA comes from the body cell."],
  ["Give two advantages of cloning animals.", 2, ["Desired characteristics are reproduced exactly (e.g. high milk yield)", "Can produce many identical animals / save endangered species / make transgenic animals for medicine"], "Good characteristics are copied exactly, and endangered species could be saved."],
  ["Give two disadvantages of cloning animals.", 2, ["No genetic variation, so all vulnerable to the same disease", "Low success rate / health problems / shorter lives / ethical concerns"], "No variation means disease could wipe them all out, and many clones have health problems."],
  ["Describe how micropropagation is carried out.", 4, ["Small pieces (explants) cut from the tip of a plant", "Sterilised", "Placed on agar growth medium with nutrients and hormones", "In aseptic conditions, then grown into plantlets and transferred to compost"], "Small pieces are cut from a plant, sterilised and grown on agar with nutrients and hormones, then planted out."],
  ["Explain why aseptic technique is needed in micropropagation.", 2, ["To prevent contamination by microorganisms", "Which would compete for nutrients or kill the plants"], "To stop microorganisms growing and damaging the plant tissue."],
  ["Explain why plant hormones are added to the growth medium.", 1, ["To stimulate the growth of roots and shoots"], "To make the tissue grow roots and shoots."],
  ["Give three advantages of micropropagation.", 3, ["Large numbers of plants produced quickly", "Plants are identical, with desired characteristics", "Can be done all year / in a small space / disease-free plants"], "Lots of identical plants with good characteristics can be grown quickly, all year round."],
  ["Explain why cloned crops could be at risk.", 2, ["They are all genetically identical", "So one disease or environmental change could kill them all"], "With no variation, a single disease could wipe out the whole crop."],
  { stem: "A grower wants 10 000 identical orchids of a rare colour.",
    parts: [
      { p: "(a)", q: "Explain why micropropagation is better than growing from seed.", marks: 2, points: ["Seeds produce variation, so not all would be the rare colour", "Micropropagation produces identical plants quickly / in large numbers"], model: "Seeds would give varied flowers, but micropropagation gives large numbers of identical plants quickly." },
      { p: "(b)", q: "Suggest why the explants are taken from the shoot tips.", marks: 1, points: ["Cells there divide quickly (meristem) / are usually free of viruses"], model: "Shoot tip cells divide rapidly and are usually free of disease." }
    ] },
  ["What does the word 'enucleated' mean?", 1, ["Having had the nucleus removed"], "With its nucleus taken out."],
  ["Why is an electric shock used during nuclear transfer?", 1, ["To stimulate the cell to divide (start forming an embryo)"], "To make the cell start dividing."],
  ["Explain why cloning could help produce useful medicines.", 2, ["Transgenic animals that produce human proteins can be cloned", "So many identical animals produce the medicine"], "A transgenic animal that makes a human protein can be cloned to give many producers."],
  ["Give one ethical concern about cloning.", 1, ["Animal welfare / health problems in clones / worry it could be used on humans"], "Clones often suffer health problems."],
  ["Explain why a clone may not look exactly like its parent.", 1, ["The environment also affects the phenotype"], "The environment also influences characteristics."],
  ["Name the type of cell division used when an embryo clone grows.", 1, ["Mitosis"], "Mitosis."],
  ["Explain how embryo transplantation (splitting) produces clones.", 2, ["An early embryo is split into several groups of cells", "Each is implanted into a surrogate and grows into an identical animal"], "An early embryo is split and each part is implanted into a surrogate mother, giving identical offspring."]
]);

})(window.SUBJECT.parts[1].sections);
