/* 3.6 Nonessential ions: silver to strontium. Source: pp. 51–52. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'nonessential-silver-to-strontium',
  number: '3.6',
  title: 'Nonessential ions: silver to strontium',
  pages: [51, 52],
  intro: { html: 'Seven more nonessential ions. Several are heavy metals with famous poisonings: argyria, itai-itai, plumbism and hydrargyria. Others give astringents, diuretics, sedatives and a contrast medium.', page: 51 },
  quick: [
    {
      type: 'table',
      id: 'nonessential-2',
      title: 'Compound, use and toxicity',
      page: [51, 52],
      columns: [{ label: 'Ion' }, { label: 'Compound', recall: true }, { label: 'Use', recall: true }, { label: 'Toxicity', recall: true }],
      rows: [
        ['Silver', 'Toughened silver nitrate', 'Styptic; antiseptic in silver protein preparations; antimicrobial', 'Argyria (skin discoloration)'],
        ['Barium', 'Barium sulfate (BaSO<sub>4</sub>)', 'Radiopaque agent in X-ray', 'None given'],
        ['Cadmium', 'Cadmium sulfide, cadmium sulfate', 'Anti-dandruff; astringent', 'Itai-itai disease (contaminated water)'],
        ['Lead', 'Lead chloride, lead acetate, lead oxide (Goulard’s extract)', 'Astringent', 'Plumbism; lead encephalopathy; chronic lead nephropathy'],
        ['Mercury', 'Mercurous chloride, ammoniated mercury, yellow mercuric oxide', 'Diuretic, germicide, antiseptic', 'Hydrargyria (acute); chronic poisoning'],
        ['Nickel', 'Nickel bromide, carbonate, sulfate', 'Epilepsy; parasitic skin diseases; tonic', '“Nickel’s itch” (contact dermatitis)'],
        ['Strontium', 'Bromide, lactate, chloride, ranelate', 'Sedative; osteoporosis; dentifrice', 'None given']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Plumbism <b>inhibits heme synthesis</b>. Its most serious form, lead encephalopathy, has a high fatality rate.', page: 51 },
        { html: 'Chronic lead nephropathy is common in heavy <b>moonshine</b> drinkers.', page: 51 },
        { html: 'Hydrargyria is <b>acute</b> poisoning from swallowing a soluble mercuric salt; chronic poisoning comes from industry and contaminated food.', page: 52 }
      ]
    }
  ],
  full: [
    {
      id: 'silver-barium-cadmium',
      title: 'Silver, barium and cadmium',
      page: 51,
      groups: [
        ['Silver (Ag⁺)', [
          `Compound: toughened silver nitrate (AgNO${S(3)}) USP 38 / NF 33.`,
          'Uses: a styptic; an antiseptic in silver protein preparations; an antimicrobial (see <a href="@ch01/coinage-metals#silver">1.3 Silver</a>).',
          'Toxicity: argyria, a discoloration of the skin.'
        ]],
        ['Barium (Ba²⁺)', [
          'Compound: printed as “barium sulfite (BaSO<sub>4</sub>)” USP 38 / NF 33.',
          'Use: radiopaque agent in X-ray (see <a href="@ch01/alkaline-earth-metals#barium">1.4 Barium</a>).'
        ], [{ type: 'booknote', id: 'barium-note', html: 'The book names the compound “barium sulfite” but gives the formula BaSO<sub>4</sub>, which page 8 calls barium sulfate. The site keeps the wording as printed, and no question tests the name.', page: 51 }]],
        ['Cadmium (Cd²⁺)', [
          `Compounds: cadmium sulfide (CdS) and cadmium sulfate (CdSO${S(4)}).`,
          'Uses: anti-dandruff ingredient and astringent (see <a href="@ch01/volatile-metals#cadmium">1.5 Cadmium</a>).',
          'Toxicity: drinking water contaminated with cadmium causes itai-itai disease.'
        ]]
      ]
    },
    {
      id: 'lead-mercury',
      title: 'Lead and mercury',
      page: [51, 52],
      groups: [
        ['Lead (Pb²⁺, Pb⁴⁺)', [
          [`Lead chloride (PbCl${S(2)}), lead acetate (Pb(CH${S(3)}COO)${S(2)}) USP 38 / NF 33 and lead oxide (PbO) make up Goulard’s extract, also called subacetate of lead.`, 51],
          ['Use: astringent.', 51],
          ['Toxicity: plumbism, a cumulative poisoning that inhibits heme synthesis.', 51],
          ['The most serious form is lead encephalopathy, which affects the brain and has a high fatality rate.', 51],
          ['Chronic lead nephropathy is common in heavy moonshine drinkers.', 51]
        ]],
        ['Mercury (Hg₂²⁺, Hg²⁺)', [
          [`Compounds: mercurous chloride (Hg${S(2)}Cl${S(2)}), ammoniated mercury (HgNH${S(2)}Cl), yellow mercuric oxide (HgO).`, 51],
          ['Uses: diuretic, germicide and antiseptic (see <a href="@ch01/volatile-metals#mercury">1.5 Mercury</a>).', 51],
          ['Hydrargyria: acute poisoning from swallowing a soluble mercuric salt. Chronic poisoning comes from industry and contaminated food.', 52],
          ['Symptoms: tremors, emotional changes, insomnia, neuromuscular changes, headaches, sensory disturbances, altered nerve responses and cognitive decline.', 52]
        ]]
      ]
    },
    {
      id: 'nickel-strontium',
      title: 'Nickel and strontium',
      page: 52,
      groups: [
        ['Nickel (Ni²⁺, Ni⁴⁺)', [
          `Compounds: nickel bromide (NiBr${S(2)}), nickel carbonate (NiCO${S(3)}), nickel sulfate (NiSO${S(4)}).`,
          'Uses: epilepsy and certain parasitic skin diseases; also a tonic.',
          'Toxicity: contact dermatitis, or “nickel’s itch”.'
        ]],
        ['Strontium (Sr²⁺)', [
          `Compounds: strontium bromide (SrBr${S(2)}), strontium lactate, strontium chloride (SrCl${S(2)}) USP 38 / NF 33, strontium ranelate.`,
          'Uses: sedative, osteoporosis treatment, and dentifrice (see <a href="@ch07/dentifrices-desensitizers#desensitizing">7.4 Desensitizers</a>).'
        ]]
      ]
    }
  ],
  summary: [
    'Silver: toughened silver nitrate styptic; argyria. Barium: BaSO<sub>4</sub> radiopaque. Cadmium: anti-dandruff, astringent; itai-itai.',
    'Lead: Goulard’s extract (subacetate of lead) astringent; plumbism inhibits heme synthesis; encephalopathy; nephropathy in moonshine drinkers.',
    'Mercury: mercurous chloride, ammoniated mercury, yellow HgO as diuretic, germicide, antiseptic; hydrargyria.',
    'Nickel: epilepsy, skin parasites, tonic; nickel’s itch. Strontium: sedative, osteoporosis, dentifrice.'
  ],
  rapid: [
    ['Argyria', 'skin discoloration from silver', 51],
    ['Barium compound use', 'radiopaque agent in X-ray', 51],
    ['Cadmium compound uses', 'anti-dandruff, astringent', 51],
    ['Goulard’s extract', 'subacetate of lead: lead chloride, acetate, oxide', 51],
    ['Plumbism', 'cumulative lead poisoning inhibiting heme synthesis', 51],
    ['Most serious lead toxicity', 'lead encephalopathy', 51],
    ['Chronic lead nephropathy is common in', 'heavy moonshine drinkers', 51],
    ['Mercury compound uses', 'diuretic, germicide, antiseptic', 51],
    ['Hydrargyria', 'acute poisoning from a swallowed soluble mercuric salt', 52],
    ['Nickel’s itch', 'contact dermatitis', 52],
    ['Strontium uses', 'sedative, osteoporosis, dentifrice', 52]
  ],
  questions: [
    ['ch03-ne-argyria', 'r', 51, 'Which ion causes argyria, a discoloration of the skin?', ['Silver', 'Argyria is the book’s silver toxicity (p. 51).'], ['Lead', 'Lead causes plumbism (p. 51).'], ['Mercury', 'Mercury causes hydrargyria (p. 52).'], ['Nickel', 'Nickel causes contact dermatitis (p. 52).']],
    ['ch03-ne-goulard', 'r', 51, 'Goulard’s extract, also called subacetate of lead, is used as what?', ['An astringent', 'The book gives astringent as its use (p. 51).'], ['A radiopaque agent', 'Barium sulfate is the radiopaque agent (p. 51).'], ['A diuretic', 'Mercury compounds are diuretics (p. 51).'], ['A sedative', 'Bromide and strontium are sedatives (pp. 49, 52).']],
    ['ch03-ne-plumbism', 'u', 51, 'How does plumbism harm the body, according to the book?', ['It is a cumulative poisoning that inhibits heme synthesis', 'This is the book’s description (p. 51).'], ['It discolors the skin', 'That is argyria from silver (p. 51).'], ['It mottles the teeth', 'That is fluorosis (p. 49).'], ['It causes white spots in the nails', 'That is Mees’ lines from arsenic (p. 50).']],
    ['ch03-ne-moonshine', 'a', 51, 'A heavy drinker of moonshine develops chronic kidney disease. Which toxicity does the book link to this group?', ['Chronic lead nephropathy', 'The book says it is common in heavy moonshine drinkers (p. 51).'], ['Itai-itai disease', 'Itai-itai comes from cadmium in drinking water (p. 51).'], ['Diabetes insipidus', 'Lithium induces diabetes insipidus (p. 50).'], ['Wilson’s disease', 'Wilson’s disease is genetic copper overload (p. 45).']],
    ['ch03-ne-hydrargyria', 'r', 52, 'What causes hydrargyria?', ['Swallowing a soluble mercuric salt', 'Hydrargyria is acute mercury poisoning from this (p. 52).'], ['Long-term exposure to barium dust', 'Barium dust causes baritosis (p. 8).'], ['Drinking cadmium-contaminated water', 'This causes itai-itai disease (p. 51).'], ['Skin contact with nickel', 'This causes nickel’s itch (p. 52).']],
    ['ch03-ne-nickel', 'r', 52, 'What is “nickel’s itch”?', ['Contact dermatitis from nickel', 'The book names nickel’s itch as contact dermatitis (p. 52).'], ['Argyria', 'Argyria is silver skin discoloration (p. 51).'], ['Bromism', 'Bromism is bromide toxicity (p. 49).'], ['Fluorosis', 'Fluorosis is mottled teeth (p. 49).']],
    ['ch03-ne-strontium', 'r', 52, 'Which ion’s compounds are used as a sedative, an osteoporosis treatment and in dentifrice?', ['Strontium', 'The book lists these uses for strontium (p. 52).'], ['Nickel', 'Nickel treats epilepsy and skin parasites and is a tonic (p. 52).'], ['Cadmium', 'Cadmium is anti-dandruff and astringent (p. 51).'], ['Silver', 'Silver is a styptic, antiseptic and antimicrobial (p. 51).']]
  ]
};
