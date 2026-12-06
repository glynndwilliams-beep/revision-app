/* Biology – Edexcel International GCSE (4BI1). Section 3: Reproduction and inheritance. */
(function (secs) {
const G3 = "3 Reproduction and inheritance";

/* ---------------------------------------------------------------- 15 */
secs.push({
  id: "ig-plant-repro", code: "3(a)", group: G3, icon: "🌸", title: "Reproduction in plants",
  notes: [
    { h: "Sexual and asexual reproduction",
      table: { head: ["", "Sexual", "Asexual"], rows: [
        ["Parents", "Two (usually)", "One"], ["Gametes", "Yes – male and female gametes fuse", "No"],
        ["Offspring", "Genetically **different** (variation)", "Genetically **identical** (clones)"], ["Speed", "Slower", "Faster – lots of offspring quickly"]] },
      p2: ["**Fertilisation** is the fusion of a male and female gamete to form a **zygote**, which divides by mitosis and develops into an **embryo**."] },
    { h: "Flowers and pollination",
      diagram: "flower",
      table: { head: ["Insect-pollinated", "Wind-pollinated"], rows: [
        ["Large, brightly coloured petals; scent; nectar", "Small, dull petals (or none); no scent or nectar"], ["Anthers and stigma inside the flower", "Anthers and feathery stigmas hang outside"],
        ["Sticky or spiky pollen that sticks to insects", "Large amounts of light, smooth pollen"]] } },
    { h: "Fertilisation, seeds and fruit",
      list: ["A pollen grain lands on the stigma and grows a **pollen tube** down the style to an ovule.", "The male nucleus travels down the tube and **fuses** with the female nucleus in the ovule.",
             "The fertilised **ovule becomes a seed** (containing the embryo and a food store); the **ovary becomes the fruit**."] },
    { h: "Germination", badge: "Practical",
      list: ["Seeds need **water**, **oxygen** and a **suitable temperature** to germinate. Light is **not** needed.",
             "Test with tubes of cress seeds: one with all three conditions, and others missing water (dry), oxygen (boiled water with oil on top, or alkaline pyrogallol) or warmth (in a fridge). Only the complete tube germinates well.",
             "Germinating seeds use their **food reserves** (starch, protein, lipid) for energy and growth – digested by enzymes – until the seedling's leaves can **photosynthesise**."] },
    { h: "Asexual reproduction in plants",
      list: ["**Natural**: **runners** – side shoots (e.g. strawberry plants) grow along the ground and form new plants that root.",
             "**Artificial**: **cuttings** – gardeners cut a shoot, dip it in rooting powder (hormones) and plant it; it grows into a clone of the parent."] }
  ],
  cards: [
    { q: "Give two differences between sexual and asexual reproduction.", a: "Sexual: two parents, gametes, variation. Asexual: one parent, no gametes, identical clones." },
    { q: "What is fertilisation?", a: "The fusion of a male and a female gamete to form a zygote." },
    { q: "How are wind-pollinated flowers adapted?", a: "Small dull petals, feathery stigmas and anthers hanging outside, lots of light pollen." },
    { q: "What does the pollen tube do?", a: "Grows down the style to the ovule, carrying the male nucleus." },
    { q: "After fertilisation, what do the ovule and ovary become?", a: "The ovule becomes a seed; the ovary becomes a fruit." },
    { q: "What three conditions do seeds need to germinate?", a: "Water, oxygen and a suitable temperature." },
    { q: "How does a germinating seed get energy before it can photosynthesise?", a: "From its stored food reserves." },
    { q: "Give a natural and an artificial method of asexual reproduction in plants.", a: "Natural: runners (strawberry). Artificial: cuttings." }
  ],
  quiz: [
    { q: "Which is NOT needed for germination?", options: ["Light", "Water", "Oxygen", "Warmth"], answer: 0, explain: "Seeds germinate in the dark using stored food." },
    { q: "Which feature belongs to an insect-pollinated flower?", options: ["Nectar and scent", "Feathery stigmas outside the flower", "Huge amounts of light pollen"], answer: 0, explain: "These attract insects." },
    { type: "match", q: "Match each structure to what it becomes.", pairs: [["Ovule", "seed"], ["Ovary", "fruit"], ["Zygote", "embryo"]], explain: "After fertilisation." },
    { type: "tf", q: "Offspring from asexual reproduction are genetically identical to the parent.", answer: true, explain: "They are clones." },
    { q: "Strawberry plants spreading by runners is an example of…", options: ["Natural asexual reproduction", "Sexual reproduction", "Artificial asexual reproduction"], answer: 0, explain: "Cuttings are the artificial method." },
    { q: "How can you remove oxygen in a germination experiment?", options: ["Boiled water with a layer of oil", "Put the tube in the fridge", "Keep the seeds dry"], answer: 0, explain: "Boiling removes dissolved oxygen; the oil stops it returning." },
    { q: "What is one advantage of sexual reproduction?", options: ["Variation, so some offspring may survive changes", "It is faster", "Only one parent is needed"], answer: 0, explain: "Variation helps a species adapt." },
    { q: "Where does the pollen tube grow?", options: ["Down the style to the ovule", "Up the filament", "Into the petal"], answer: 0, explain: "It carries the male nucleus." }
  ],
  exam: [
    { q: "Describe an experiment to show that seeds need water to germinate.", marks: 4,
      points: ["Two tubes of seeds (e.g. cress) on cotton wool", "One with damp cotton wool, one dry", "Keep both at the same temperature with air (oxygen) available", "Only the seeds with water germinate"],
      model: "Put cress seeds on cotton wool in two tubes. Keep one tube's cotton wool damp and leave the other dry. Keep both at the same warm temperature with air available. After a few days only the seeds with water germinate, showing water is needed." },
    { q: "Describe what happens from pollination to the formation of a seed.", marks: 4,
      points: ["Pollen lands on the stigma", "A pollen tube grows down the style to the ovule", "Male nucleus fuses with the female nucleus (fertilisation)", "The ovule develops into a seed; the ovary into a fruit"],
      model: "After pollen lands on the stigma, it grows a pollen tube down through the style to an ovule. The male nucleus moves down the tube and fuses with the female nucleus in the ovule. The fertilised ovule develops into a seed, and the ovary into a fruit." }
  ],
  words: [
    { w: "asexual", syl: "a-sex-u-al", say: "ay, sex, you, ul", def: "Reproduction with one parent and no gametes." },
    { w: "zygote", syl: "zy-gote", say: "zye, gote", def: "The cell formed when two gametes fuse." },
    { w: "germination", syl: "ger-mi-na-tion", say: "jer, mih, nay, shun", def: "A seed starting to grow." },
    { w: "gamete", syl: "gam-ete", say: "gam, eet", def: "A sex cell – sperm, egg or pollen nucleus." },
    { w: "runner", syl: "run-ner", say: "run, er", def: "A side shoot that grows into a new plant." }
  ]
});

/* ---------------------------------------------------------------- 16 */
secs.push({
  id: "ig-human-repro", code: "3(a)", group: G3, icon: "👶", title: "Reproduction in humans",
  notes: [
    { h: "Reproductive systems",
      table: { head: ["Structure", "Adaptation / function"], rows: [
        ["Testes", "Make sperm and testosterone; outside the body in the scrotum, which keeps them slightly cooler"],
        ["Sperm duct and glands", "Carry sperm; glands add fluid with nutrients to make semen"], ["Penis / urethra", "Delivers semen into the vagina"],
        ["Ovaries", "Contain eggs; release one each month; make oestrogen and progesterone"], ["Oviducts", "Carry the egg; lined with cilia; site of fertilisation"],
        ["Uterus", "Thick, muscular wall; lining with blood vessels where the embryo implants"], ["Cervix / vagina", "Ring of muscle at the entrance to the uterus; receives sperm"]] } },
    { h: "The menstrual cycle",
      list: ["**Oestrogen** (from the ovaries) makes the **uterus lining build up**.", "About day 14 an egg is released (**ovulation**).",
             "**Progesterone** (from the ovary) **maintains** the lining, ready for implantation.", "If no fertilisation happens, progesterone falls and the lining breaks down (menstruation)."] },
    { h: "FSH and LH", badge: "Paper 2",
      list: ["**FSH** (from the pituitary) causes an egg to **mature** in the ovary and stimulates the ovaries to make **oestrogen**.",
             "**LH** (from the pituitary) triggers **ovulation**.", "Rising oestrogen inhibits FSH and stimulates LH release."] },
    { h: "Pregnancy",
      list: ["The embryo **implants** in the uterus lining. The **placenta** develops: oxygen, glucose, amino acids and other nutrients diffuse from the mother's blood into the embryo's blood; CO₂ and urea pass back.",
             "The mother's and baby's blood **don't mix**. The placenta has a large surface area and thin walls for diffusion.",
             "The embryo is protected by **amniotic fluid** in the amniotic sac, which cushions it against bumps."] },
    { h: "Puberty",
      table: { head: ["Hormone", "Secondary sexual characteristics"], rows: [
        ["**Testosterone** (boys)", "Voice breaks, facial and body hair grows, muscles develop, penis and testes enlarge, sperm production starts"],
        ["**Oestrogen** (girls)", "Breasts develop, hips widen, body hair grows, menstrual cycle starts"]] } }
  ],
  cards: [
    { q: "Where is sperm made?", a: "In the testes." },
    { q: "Where does fertilisation normally happen?", a: "In the oviduct." },
    { q: "What does oestrogen do in the menstrual cycle?", a: "Makes the uterus lining build up." },
    { q: "What does progesterone do?", a: "Maintains the uterus lining." },
    { q: "What does FSH do?", a: "Causes an egg to mature and stimulates oestrogen production." },
    { q: "What does LH do?", a: "Triggers ovulation." },
    { q: "How does the placenta nourish the embryo?", a: "Oxygen and nutrients diffuse from the mother's blood into the embryo's blood across the placenta." },
    { q: "What does amniotic fluid do?", a: "Cushions and protects the developing embryo." },
    { q: "Name two effects of testosterone at puberty.", a: "Voice breaks, facial hair grows, muscles develop, sperm production starts." }
  ],
  quiz: [
    { q: "Which hormone triggers ovulation?", options: ["LH", "FSH", "Oestrogen", "Progesterone"], answer: 0, explain: "LH comes from the pituitary gland." },
    { q: "Which hormone maintains the uterus lining?", options: ["Progesterone", "LH", "Testosterone", "FSH"], answer: 0, explain: "When it falls, the lining breaks down." },
    { type: "match", q: "Match each hormone to its source.", pairs: [["FSH", "pituitary gland"], ["Oestrogen", "ovaries"], ["Testosterone", "testes"]], explain: "LH also comes from the pituitary." },
    { type: "tf", q: "The mother's blood and the baby's blood mix in the placenta.", answer: false, explain: "They are kept separate; substances diffuse between them." },
    { q: "Which substances pass from the embryo to the mother?", options: ["Carbon dioxide and urea", "Oxygen and glucose", "Amino acids"], answer: 0, explain: "Waste goes to the mother's blood." },
    { q: "Why are the testes outside the body?", options: ["To keep them slightly cooler for sperm production", "To protect them", "To make hormones faster"], answer: 0, explain: "Sperm develop best slightly below body temperature." },
    { q: "Which hormone causes breasts to develop at puberty?", options: ["Oestrogen", "Testosterone", "LH", "Insulin"], answer: 0, explain: "A female secondary sexual characteristic." }
  ],
  exam: [
    { q: "Describe the roles of oestrogen and progesterone in the menstrual cycle.", marks: 3,
      points: ["Oestrogen causes the uterus lining to build up/thicken", "Progesterone maintains the uterus lining", "Falling progesterone causes the lining to break down (menstruation)"],
      model: "Oestrogen causes the lining of the uterus to thicken after menstruation. Progesterone keeps the lining thick and ready for an embryo. If no egg is fertilised, progesterone falls and the lining breaks down." },
    { q: "Explain how the placenta is adapted for the exchange of substances.", marks: 3,
      points: ["Large surface area (villi)", "Thin walls – short diffusion distance", "Good blood supply on both sides maintains concentration gradients"],
      model: "The placenta has a large surface area with many villi and thin walls, so the diffusion distance is short. Rich blood supplies on both sides keep concentration gradients steep, so oxygen and nutrients move to the embryo and wastes move to the mother." }
  ],
  words: [
    { w: "oestrogen", syl: "oes-tro-gen", say: "ees, truh, jen", def: "Female sex hormone.", tip: "British spelling starts with **oe**." },
    { w: "progesterone", syl: "pro-ges-ter-one", say: "pro, jes, tuh, rone", def: "Hormone that maintains the uterus lining." },
    { w: "testosterone", syl: "tes-tos-ter-one", say: "tes, toss, tuh, rone", def: "Male sex hormone." },
    { w: "amniotic", syl: "am-ni-ot-ic", say: "am, nee, ot, ick", def: "As in amniotic fluid, which protects the embryo." },
    { w: "implantation", syl: "im-plan-ta-tion", say: "im, plan, tay, shun", def: "The embryo attaching to the uterus lining." }
  ]
});

/* ---------------------------------------------------------------- 17 */
secs.push({
  id: "ig-dna", code: "3(b)", group: G3, icon: "🧬", title: "DNA, genes and protein synthesis",
  notes: [
    { h: "Genome, chromosomes and genes",
      list: ["The **genome** is the **entire DNA** of an organism.", "DNA is found in **chromosomes** in the **nucleus**.",
             "A **gene** is a section of DNA that **codes for a specific protein**.", "Genes come in different forms called **alleles**, which cause differences in inherited characteristics."] },
    { h: "The structure of DNA", badge: "Paper 2",
      diagram: "dna",
      list: ["Two strands coiled into a **double helix**.", "The strands are linked by pairs of **bases**: **adenine (A) with thymine (T)**, and **cytosine (C) with guanine (G)**.",
             "**RNA** is **single-stranded** and contains **uracil (U)** instead of thymine."] },
    { h: "Protein synthesis", badge: "Paper 2",
      list: ["**Transcription** (in the nucleus): the DNA of a gene is copied into a strand of **messenger RNA (mRNA)**. mRNA leaves the nucleus.",
             "**Translation** (at a **ribosome** in the cytoplasm): the mRNA is read in groups of three bases called **codons**.",
             "**Transfer RNA (tRNA)** molecules each carry a specific **amino acid** and have an **anticodon** that matches a codon.",
             "The amino acids are joined in the order set by the codons, making a protein."] },
    { h: "Mutations",
      p: ["A **mutation** is a **rare, random change** in genetic material. Mutations can be **inherited** if they happen in gametes."] },
    { h: "Effects of mutations", badge: "Paper 2",
      list: ["A change in the DNA base sequence can change the **sequence of amino acids** in a protein, which may change its shape and function (and so the phenotype).",
             "**Most mutations have no effect** on the phenotype, some have a **small** effect, and **rarely** do they have a significant effect.",
             "The rate of mutation increases with exposure to **ionising radiation** (gamma rays, X-rays, ultraviolet) and **chemical mutagens** (e.g. chemicals in tobacco)."] }
  ],
  cards: [
    { q: "What is a genome?", a: "The entire DNA of an organism." },
    { q: "What is a gene?", a: "A section of DNA that codes for a specific protein." },
    { q: "What are alleles?", a: "Different forms of the same gene." },
    { q: "Which bases pair together in DNA?", a: "A with T, and C with G." },
    { q: "How is RNA different from DNA?", a: "RNA is single-stranded and has uracil (U) instead of thymine (T)." },
    { q: "What happens in transcription?", a: "DNA is copied into mRNA in the nucleus." },
    { q: "What happens in translation?", a: "At a ribosome, tRNA brings amino acids to match the mRNA codons, building a protein." },
    { q: "What is a codon?", a: "A sequence of three bases on mRNA that codes for an amino acid." },
    { q: "What is a mutation?", a: "A rare, random change in genetic material." },
    { q: "Name two things that increase the mutation rate.", a: "Ionising radiation (X-rays, gamma, UV) and chemical mutagens (e.g. in tobacco)." }
  ],
  quiz: [
    { q: "Which base pairs with cytosine in DNA?", options: ["Guanine", "Adenine", "Thymine", "Uracil"], answer: 0, explain: "C with G; A with T." },
    { q: "Where does translation happen?", options: ["At a ribosome", "In the nucleus", "In the mitochondria"], answer: 0, explain: "Transcription is in the nucleus." },
    { type: "match", q: "Match each molecule to its role.", pairs: [["mRNA", "copy of a gene"], ["tRNA", "carries an amino acid"], ["Ribosome", "joins amino acids"]], explain: "Together they make proteins." },
    { type: "tf", q: "Most mutations have a large effect on the phenotype.", answer: false, explain: "Most have no effect; a few have a small effect; very few have a big effect." },
    { q: "Which base is found in RNA but not DNA?", options: ["Uracil", "Thymine", "Adenine", "Guanine"], answer: 0, explain: "It replaces thymine." },
    { q: "How many bases make up a codon?", options: ["3", "2", "4", "1"], answer: 0, explain: "Each codon codes for one amino acid." },
    { q: "Which of these is a mutagen?", options: ["Chemicals in tobacco smoke", "Glucose", "Water", "Visible light"], answer: 0, explain: "Ionising radiation is also a mutagen." },
    { q: "What does a gene code for?", options: ["A specific protein", "A whole chromosome", "A cell"], answer: 0, explain: "The protein affects a characteristic." }
  ],
  exam: [
    { q: "Describe how a protein is made from the instructions in a gene.", marks: 5,
      points: ["Transcription: the gene's DNA is copied into mRNA in the nucleus", "mRNA leaves the nucleus and attaches to a ribosome", "Translation: mRNA is read in codons (three bases)", "tRNA molecules with matching anticodons bring specific amino acids", "Amino acids are joined in the correct order to form the protein"],
      model: "In transcription, the gene is copied into a molecule of mRNA in the nucleus. The mRNA moves to a ribosome in the cytoplasm. In translation, the ribosome reads the mRNA in codons of three bases. tRNA molecules with matching anticodons bring specific amino acids, which are joined in the order set by the codons to form the protein." },
    { q: "Explain how a mutation could change the function of a protein.", marks: 3,
      points: ["Mutation changes the base sequence of DNA", "This can change the sequence of amino acids", "So the protein folds into a different shape and may not work (e.g. an enzyme's active site changes)"],
      model: "A mutation changes the sequence of bases in the DNA. This can change the codons, and so the sequence of amino acids in the protein. The protein may fold into a different shape – for example, an enzyme's active site may change – so it may no longer work." }
  ],
  words: [
    { w: "genome", syl: "ge-nome", say: "jee, nome", def: "All the DNA of an organism." },
    { w: "allele", syl: "al-lele", say: "uh, leel", def: "A different form of a gene." },
    { w: "transcription", syl: "tran-scrip-tion", say: "tran, skrip, shun", def: "Copying DNA into mRNA." },
    { w: "translation", syl: "trans-la-tion", say: "trans, lay, shun", def: "Building a protein from mRNA at a ribosome." },
    { w: "mutation", syl: "mu-ta-tion", say: "mew, tay, shun", def: "A random change in DNA." }
  ]
});

/* ---------------------------------------------------------------- 18 */
secs.push({
  id: "ig-genetics", code: "3(b)", group: G3, icon: "🎲", title: "Genetic crosses and inheritance",
  notes: [
    { h: "Key terms",
      table: { head: ["Term", "Meaning"], rows: [
        ["**Dominant**", "An allele that is always expressed if present (capital letter, e.g. **B**)"], ["**Recessive**", "An allele only expressed if there are two copies (lower case, e.g. **b**)"],
        ["**Homozygous**", "Two identical alleles (BB or bb)"], ["**Heterozygous**", "Two different alleles (Bb)"],
        ["**Genotype**", "The alleles an organism has (e.g. Bb)"], ["**Phenotype**", "The characteristic that is shown (e.g. brown eyes)"]] } },
    { h: "Codominance", badge: "Paper 2",
      p: ["In **codominance**, both alleles are expressed in the heterozygote. For example, a red-flowered and a white-flowered snapdragon cross produce **pink**-flowered offspring, or blood group **AB** shows both A and B."] },
    { h: "Monohybrid crosses",
      p: ["Example: brown eyes (B) are dominant to blue eyes (b). Two heterozygous parents (Bb × Bb):"],
      table: { head: ["", "B", "b"], rows: [["B", "BB", "Bb"], ["b", "Bb", "bb"]] },
      p2: ["Genotypes: 1 BB : 2 Bb : 1 bb. Phenotypes: **3 brown : 1 blue**. So there is a **75%** (3 in 4) chance of brown eyes and a **25%** chance of blue eyes for each child."],
      say: "Monohybrid crosses. Example: brown eyes, capital B, are dominant to blue eyes, small b. Two heterozygous parents, B b times B b. The Punnett square gives: B B, B b, B b, and b b. That's 1 B B, 2 B b, 1 b b. Phenotypes: 3 brown to 1 blue. So each child has a 75 percent chance of brown eyes and a 25 percent chance of blue eyes." },
    { h: "Sex determination",
      list: ["Sex is controlled by one pair of chromosomes: **XX in females**, **XY in males**.", "Eggs always carry an X; sperm carry either X or Y.",
             "A genetic diagram (XX × XY) gives XX, XX, XY, XY – a **50% chance** of a boy or a girl."] },
    { h: "Family pedigrees and polygenic inheritance",
      list: ["A **pedigree** (family tree) shows how a characteristic is inherited. Squares are males, circles are females, shaded shapes show the characteristic.",
             "Tip: if two unaffected parents have an affected child, the characteristic is **recessive** – both parents must be **heterozygous** carriers.",
             "Most characteristics (e.g. height, skin colour) are controlled by **many genes** – **polygenic inheritance** – not by a single gene."] }
  ],
  cards: [
    { q: "What is a dominant allele?", a: "One that is always expressed if present." },
    { q: "What is a recessive allele?", a: "One that is only expressed if two copies are present." },
    { q: "What does homozygous mean?", a: "Having two identical alleles, e.g. BB or bb." },
    { q: "What does heterozygous mean?", a: "Having two different alleles, e.g. Bb." },
    { q: "What is the difference between genotype and phenotype?", a: "Genotype is the alleles present; phenotype is the characteristic shown." },
    { q: "What ratio comes from crossing two heterozygotes (Bb × Bb)?", a: "3 dominant : 1 recessive phenotype." },
    { q: "What is codominance?", a: "When both alleles are expressed in a heterozygote." },
    { q: "What are the sex chromosomes of a male?", a: "XY." },
    { q: "What is polygenic inheritance?", a: "A characteristic controlled by many genes." },
    { q: "Two unaffected parents have an affected child. What does this tell you?", a: "The allele is recessive and both parents are heterozygous carriers." }
  ],
  quiz: [
    { q: "What is the probability of a child having blue eyes (bb) if both parents are Bb?", options: ["25%", "50%", "75%", "0%"], answer: 0, explain: "1 in 4 squares is bb." },
    { q: "Bb × bb: what proportion of offspring are bb?", options: ["50%", "25%", "75%", "100%"], answer: 0, explain: "Bb, Bb, bb, bb – half are bb." },
    { type: "match", q: "Match each term to an example.", pairs: [["Homozygous dominant", "BB – two capital letters"], ["Heterozygous", "Bb – one of each"], ["Homozygous recessive", "bb – two small letters"]], explain: "Capital = dominant." },
    { type: "tf", q: "Every pregnancy has a 50% chance of a boy.", answer: true, explain: "Half of sperm carry X and half carry Y." },
    { q: "A red and a white snapdragon produce pink offspring. This shows…", options: ["Codominance", "Recessive inheritance", "Mutation"], answer: 0, explain: "Both alleles are expressed." },
    { q: "Which is a phenotype?", options: ["Brown eyes", "Bb", "XY", "An allele"], answer: 0, explain: "The others are genotypes or genetic material." },
    { q: "Why do most characteristics show a wide range of variation?", options: ["They are polygenic – controlled by many genes", "They are controlled by one gene", "They are always environmental"], answer: 0, explain: "E.g. height." },
    { q: "In a pedigree chart, what does a circle represent?", options: ["A female", "A male", "An affected person"], answer: 0, explain: "Squares are males; shading shows the characteristic." }
  ],
  exam: [
    { q: "In pea plants, tall (T) is dominant to short (t). A heterozygous tall plant is crossed with a short plant. Use a genetic diagram to find the expected ratio of offspring.", marks: 4,
      points: ["Parent genotypes Tt × tt", "Gametes: T and t; t and t", "Offspring genotypes: Tt, Tt, tt, tt", "Ratio 1 tall : 1 short (50% tall)"],
      model: "Parents: Tt × tt. Gametes: T or t from the tall parent; t only from the short parent. Offspring: Tt, Tt, tt, tt. So the ratio is 1 tall : 1 short – a 50% chance of a tall plant." },
    { q: "Use a genetic diagram to explain why there is an equal chance of a baby being a boy or a girl.", marks: 3,
      points: ["Mother XX, father XY", "Eggs all X; sperm X or Y in equal numbers", "Offspring XX, XX, XY, XY – 1 : 1 / 50% each"],
      model: "The mother is XX and the father is XY. All eggs carry an X chromosome; half the sperm carry X and half carry Y. Offspring are XX, XX, XY, XY, so there is a 1 : 1 ratio – a 50% chance of each sex." }
  ],
  words: [
    { w: "dominant", syl: "dom-i-nant", say: "dom, ih, nunt", def: "An allele that is always expressed." },
    { w: "recessive", syl: "re-ces-sive", say: "rih, sess, iv", def: "An allele only expressed with two copies." },
    { w: "heterozygous", syl: "het-er-o-zy-gous", say: "het, uh, roe, zye, gus", def: "Two different alleles." },
    { w: "phenotype", syl: "phe-no-type", say: "fee, noh, type", def: "The characteristic shown." },
    { w: "genotype", syl: "gen-o-type", say: "jen, oh, type", def: "The alleles an organism has." }
  ]
});

/* ---------------------------------------------------------------- 19 */
secs.push({
  id: "ig-division", code: "3(b)", group: G3, icon: "🔀", title: "Cell division, variation and evolution",
  notes: [
    { h: "Mitosis and meiosis",
      table: { head: ["", "Mitosis", "Meiosis"], rows: [
        ["Cells produced", "**Two**", "**Four**"], ["Chromosome number", "Same as parent – **diploid** (46 in humans)", "Half – **haploid** (23 in humans)"],
        ["Genetically…", "**Identical** to each other and the parent", "**Different** from each other"], ["Used for", "**Growth, repair, cloning and asexual reproduction**", "Making **gametes**"]] },
      tip: "Diploid = two sets of chromosomes (46). Haploid = one set (23). When gametes fuse at fertilisation, the diploid number is restored." },
    { h: "Sources of variation",
      list: ["Meiosis produces genetically different gametes.", "**Random fertilisation** – any sperm can fertilise any egg – produces even more genetic variation.",
             "Variation can be **genetic**, **environmental**, or a **combination** of both (e.g. height depends on genes and diet)."],
      diagram: "variation" },
    { h: "Darwin's theory of natural selection",
      list: ["Individuals in a population show **variation**, caused by differences in genes.", "There is **competition** for limited resources, and predators and disease.",
             "Individuals with **advantageous** characteristics are more likely to **survive and reproduce** (‘survival of the fittest’).", "They **pass on** their alleles to their offspring.",
             "Over many generations, the advantageous allele becomes **more common** – the population evolves."] },
    { h: "Antibiotic resistance",
      list: ["A random **mutation** may make one bacterium **resistant** to an antibiotic.", "When the antibiotic is used, non-resistant bacteria are killed but the resistant one **survives and reproduces**.",
             "The resistant population grows, so infections become **difficult to control** (e.g. MRSA).", "Reduce the risk: only use antibiotics when needed and always finish the course."] }
  ],
  cards: [
    { q: "How many cells does mitosis produce, and are they identical?", a: "Two, genetically identical." },
    { q: "How many cells does meiosis produce?", a: "Four, each haploid and genetically different." },
    { q: "What is the diploid number in humans?", a: "46." },
    { q: "What is the haploid number in humans?", a: "23." },
    { q: "Give three uses of mitosis.", a: "Growth, repair, cloning and asexual reproduction." },
    { q: "What is meiosis used for?", a: "Making gametes." },
    { q: "How does random fertilisation cause variation?", a: "Any of millions of different sperm can fertilise an egg, giving new combinations of alleles." },
    { q: "Summarise natural selection.", a: "Variation → competition → better adapted survive and reproduce → pass on alleles → allele becomes more common." },
    { q: "How does antibiotic resistance increase?", a: "A resistant mutant survives the antibiotic, reproduces and passes on resistance." }
  ],
  quiz: [
    { q: "Which type of cell division makes gametes?", options: ["Meiosis", "Mitosis", "Both"], answer: 0, explain: "Gametes are haploid." },
    { q: "How many chromosomes are in a human sperm cell?", options: ["23", "46", "92", "12"], answer: 0, explain: "Gametes are haploid." },
    { type: "match", q: "Match each feature to mitosis or meiosis.", pairs: [["Mitosis", "two identical diploid cells"], ["Meiosis", "four different haploid cells"], ["Repairing skin", "uses mitosis"], ["Making eggs", "uses meiosis"]], explain: "Mitosis: growth and repair. Meiosis: gametes." },
    { type: "tf", q: "Antibiotics cause bacteria to mutate so they become resistant.", answer: false, explain: "The mutation happens randomly; antibiotics just select the resistant bacteria." },
    { q: "Which process is used in asexual reproduction?", options: ["Mitosis", "Meiosis", "Fertilisation"], answer: 0, explain: "It produces identical cells." },
    { q: "Who proposed the theory of evolution by natural selection?", options: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur"], answer: 0, explain: "Published in 1859." },
    { q: "Which helps slow the spread of antibiotic resistance?", options: ["Finishing the full course of antibiotics", "Using antibiotics for colds", "Stopping as soon as you feel better"], answer: 0, explain: "So no bacteria survive to develop resistance." },
    { q: "Which type of variation is height?", options: ["Both genetic and environmental", "Only genetic", "Only environmental"], answer: 0, explain: "Genes set a range; diet affects the result." }
  ],
  exam: [
    { q: "Explain how a population of bacteria can become resistant to an antibiotic.", marks: 4,
      points: ["A random mutation makes some bacteria resistant", "The antibiotic kills non-resistant bacteria", "Resistant bacteria survive and reproduce, passing on the allele", "Over time most of the population is resistant"],
      model: "A random mutation gives some bacteria resistance. When the antibiotic is used, the non-resistant bacteria are killed but the resistant ones survive. They reproduce and pass on the resistance allele, so over time the population becomes mostly resistant and infections are hard to treat." },
    { q: "Compare mitosis and meiosis.", marks: 4,
      points: ["Mitosis produces two cells; meiosis four", "Mitosis: diploid; meiosis: haploid (half chromosome number)", "Mitosis: genetically identical; meiosis: genetically different", "Mitosis for growth/repair/asexual reproduction; meiosis for gametes"],
      model: "Mitosis produces two diploid cells that are genetically identical, used for growth, repair and asexual reproduction. Meiosis produces four haploid cells with half the chromosome number, which are genetically different, and is used to make gametes." }
  ],
  words: [
    { w: "mitosis", syl: "mi-to-sis", say: "my, toe, sis", def: "Cell division making two identical cells." },
    { w: "meiosis", syl: "mei-o-sis", say: "my, oh, sis", def: "Cell division making four different gametes." },
    { w: "diploid", syl: "dip-loid", say: "dip, loyd", def: "Having two sets of chromosomes." },
    { w: "haploid", syl: "hap-loid", say: "hap, loyd", def: "Having one set of chromosomes." },
    { w: "resistance", syl: "re-sis-tance", say: "rih, zis, tunce", def: "Not being killed by an antibiotic." }
  ]
});

})(window.SUBJECT.parts[1].sections);
