/* 2.5 Antioxidants. Source: pp. 34–35. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'antioxidants',
  number: '2.5',
  title: 'Antioxidants',
  pages: [34, 35],
  intro: { html: 'Antioxidants are reducing agents added to stop products from breaking down by oxidation. The book gives two ways they work, four things to weigh when choosing one, and six official examples.', page: 34 },
  quick: [
    {
      type: 'flow',
      id: 'antioxidant-action',
      title: 'Two ways an antioxidant protects a drug',
      page: 34,
      steps: [
        { title: 'Sacrifice', text: 'The antioxidant is oxidized in place of the active ingredient.' },
        { title: 'Repair', text: 'Or it reduces an already oxidized active ingredient back to its normal state.' }
      ]
    },
    {
      type: 'table',
      id: 'antioxidant-table',
      title: 'The official antioxidants',
      page: [34, 35],
      columns: [{ label: 'Agent' }, { label: 'Key use', recall: true }],
      rows: [
        [`Hypophosphorous acid (HPH${S(2)}O${S(2)})`, 'Stops free iodine forming in diluted hydriodic acid and syrup; keeps ferrous iodide syrup free of ferric ion and iodine'],
        [`Sulfur dioxide (SO${S(2)})`, 'Protects injectables in ampules and vials; bleaches wood pulp, fumigates grain, stops fermentation'],
        [`Sodium bisulfite (NaHSO${S(3)}) / metabisulfite (Na${S(2)}S${S(2)}O${S(5)})`, 'Stops phenol and catechol compounds oxidizing to quinones; reducing agent in ascorbic acid injections'],
        [`Nitrogen (N${S(2)})`, 'Inert atmosphere replacing air in parenterals and topical solutions'],
        [`Sodium thiosulfate (Na${S(2)}S${S(2)}O${S(3)})`, 'Reducing agent (sulfur at +6 and 0); cyanide antidote'],
        [`Sodium nitrite (NaNO${S(2)})`, 'Reducing and oxidizing agent; cyanide antidote; meat and fish curing']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Very strong reducing agents form <b>explosive mixtures</b> with strong oxidizing agents, dry or in concentrated solution.', page: 34 },
        { html: 'Thiosulfate’s two sulfur atoms sit at <b>+6</b> (resists further oxidation) and <b>0</b>. That polarity makes it a reducing agent.', page: 35 },
        { html: 'Nitrite left in cured meat reacts with organic amines to form potentially carcinogenic N-nitrosamines.', page: 35 }
      ]
    }
  ],
  full: [
    {
      id: 'antioxidant-basics',
      title: 'What antioxidants are and how to choose one',
      page: 34,
      groups: [
        ['Definition', [
          'Compounds that can act chemically as reducing agents.',
          'Pharmaceutical necessities, because adding them prevents oxidative decomposition of products.'
        ]],
        ['Mechanism', [
          'The antioxidant is oxidized in place of the active ingredient, or it reduces the already oxidized active ingredient back to its normal oxidation state.'
        ]],
        ['When choosing one', [
          'It should be physiologically inert.',
          'Assess the possible toxicity of both the reducing agent and its oxidized product.',
          'Consider possible solubility problems between the reducing agent and the drug.',
          'Very strong reducing agents form explosive mixtures with strong oxidizing agents, when dry or in concentrated solution.'
        ]]
      ]
    },
    {
      id: 'hypophosphorous-acid',
      title: 'Hypophosphorous acid',
      page: 34,
      official: 'USP 38 / NF 33',
      groups: [['Uses', [
        'Prevents free iodine forming in diluted hydriodic acid and its syrup.',
        'In ferrous iodide syrup, it keeps both ferric ions and molecular iodine from forming.',
        'Its salts are antioxidants.',
        'Sodium hypophosphite is a preservative in certain foods; ammonium hypophosphite is a preservative in many preparations (see <a href="@ch01/titanium-nitrogen-vanadium#phosphorus">1.7 Phosphorus</a>).'
      ]]]
    },
    {
      id: 'sulfur-dioxide',
      title: 'Sulfur dioxide',
      page: [34, 35],
      official: 'USP 38 / NF 33',
      syn: 'sulfurous anhydride',
      groups: [['Uses', [
        'Protects susceptible compounds by reducing their oxidized forms back, or by reacting with oxygen before they do.',
        'Usually found in injectable preparations in ampules or vials.',
        'In industry: bleaches wood pulp, fumigates grains and stops fermentation.'
      ]]]
    },
    {
      id: 'bisulfite',
      title: 'Sodium bisulfite and sodium metabisulfite',
      page: 35,
      official: 'USP 38 / NF 33',
      syn: 'sodium hydrogen sulfite, sodium acid sulfate (as printed), leucogen',
      groups: [['Uses', [
        'Prevents oxidation of compounds with a phenol or catechol nucleus to quinones.',
        'Bisulfite is found in ascorbic acid injections as a reducing agent; so is metabisulfite. For the excipient lists of antioxidants and synergists, see <a href="@ch09/antioxidants-preservatives#antioxidants">9.3</a>.',
        'Used to prepare water-soluble derivatives of normally insoluble drugs.'
      ]]]
    },
    {
      id: 'nitrogen-thiosulfate-nitrite',
      title: 'Nitrogen, sodium thiosulfate and sodium nitrite',
      page: 35,
      official: 'USP 38 / NF 33',
      groups: [
        ['Nitrogen', [
          'As an inert atmosphere, it slows oxidation of oxidation-sensitive products and replaces air in containers of parenterals and topical solutions (see <a href="@ch08/inhalants#nitrogen">8.2 Nitrogen</a>).'
        ]],
        ['Sodium thiosulfate', [
          'Contains sulfur in two oxidation states: one atom at +6, which resists further oxidation, and one at zero.',
          'This oxidation polarity lets it act as a reducing agent.',
          'Also an antidote for cyanide poisoning (see <a href="@ch08/antidotes#sodium-thiosulfate">8.5 Sodium thiosulfate</a>).'
        ]],
        ['Sodium nitrite', [
          'Nitrites can act as both reducing and oxidizing agents. Reduction of compounds with sodium nitrite forms nitrates.',
          'An antidote for cyanide poisoning (see <a href="@ch08/antidotes#sodium-nitrite">8.5 Sodium nitrite</a>).',
          'In brine, nitrites cure meat and fish: they develop color, enhance flavor and prevent microbial growth.',
          'But nitrite ions left in cured meats react with organic amines to form potentially carcinogenic N-nitrosamines.'
        ]]
      ]
    }
  ],
  summary: [
    'Antioxidants are reducing agents: oxidized instead of the drug, or reduce the oxidized drug back.',
    'Choose one that is physiologically inert, with low toxicity of it and its oxidized form, and no solubility clash. Strong reducers + strong oxidizers can explode.',
    'Hypophosphorous acid: stops free iodine in hydriodic acid and ferrous iodide syrups. SO<sub>2</sub>: injectables. Bisulfite/metabisulfite: phenols, ascorbic acid injections.',
    'N<sub>2</sub>: inert atmosphere. Thiosulfate: S at +6 and 0; cyanide antidote. Nitrite: reducer and oxidizer; cyanide antidote; meat curing → N-nitrosamines.'
  ],
  rapid: [
    ['Antioxidants act chemically as', 'reducing agents', 34],
    ['Two antioxidant mechanisms', 'oxidized in place of the drug; or reduce the oxidized drug back', 34],
    ['Danger of very strong reducing agents', 'explosive mixtures with strong oxidizers', 34],
    ['Antioxidant in ferrous iodide syrup', 'hypophosphorous acid', 34],
    ['Sulfurous anhydride', 'sulfur dioxide', 34],
    ['Industrial uses of sulfur dioxide', 'bleach wood pulp, fumigate grain, stop fermentation', 35],
    ['Leucogen', 'sodium bisulfite', 35],
    ['Antioxidant for phenol and catechol compounds', 'sodium bisulfite', 35],
    ['Oxidation states of sulfur in thiosulfate', '+6 and 0', 35],
    ['Nitrite in cured meat forms', 'N-nitrosamines (potentially carcinogenic)', 35]
  ],
  questions: [
    ['ch02-ao-mechanism', 'u', 34, 'Which describes how an antioxidant protects an active ingredient?', ['It is oxidized in place of the active ingredient', 'The other mechanism is reducing the oxidized drug back (p. 34).'], ['It oxidizes the active ingredient to a stable form', 'Antioxidants are reducing agents, not oxidizers (p. 34).'], ['It keeps the pH within prescribed limits', 'That is the job of a buffer (p. 30).'], ['It precipitates metals that catalyze oxidation', 'The book does not give this mechanism (p. 34).']],
    ['ch02-ao-explosive', 'r', 34, 'What hazard does the book give for very strong reducing agents?', ['They form explosive mixtures with strong oxidizing agents', 'This happens dry or in concentrated solution (p. 34).'], ['They attack soft glass', 'Sodium hydroxide attacks soft glass (p. 29).'], ['They form calcium soaps', 'Calcium hydroxide forms calcium soaps (p. 28).'], ['They are volatile', 'Volatility is a reason to avoid a buffer, not this hazard (p. 31).']],
    ['ch02-ao-ferrous-iodide', 'a', 34, 'A ferrous iodide syrup must not form ferric ions or molecular iodine. Which antioxidant does the book name for this?', ['Hypophosphorous acid', 'Its presence ensures neither forms (p. 34).'], ['Sulfur dioxide', 'Sulfur dioxide is used mainly in injectables (p. 35).'], ['Sodium nitrite', 'Sodium nitrite is a cyanide antidote and meat-curing agent (p. 35).'], ['Nitrogen', 'Nitrogen is used as an inert atmosphere (p. 35).']],
    ['ch02-ao-thiosulfate', 'u', 35, 'What lets sodium thiosulfate act as a reducing agent?', ['Its two sulfur atoms are at +6 and zero oxidation states', 'This oxidation polarity is the book’s reason (p. 35).'], ['It releases nitrogen gas', 'Thiosulfate contains no nitrogen (p. 35).'], ['It forms nitrates when it reduces compounds', 'That describes sodium nitrite (p. 35).'], ['Both sulfur atoms are at +6', 'Only one is at +6; the other is at zero (p. 35).']],
    ['ch02-ao-bisulfite', 'r', 35, 'Which antioxidant prevents compounds with a phenol or catechol nucleus from oxidizing to quinones?', ['Sodium bisulfite', 'This is one of its uses (p. 35).'], ['Hypophosphorous acid', 'Hypophosphorous acid prevents free iodine forming (p. 34).'], ['Sodium thiosulfate', 'Thiosulfate is a reducing agent and cyanide antidote (p. 35).'], ['Nitrogen', 'Nitrogen gives an inert atmosphere (p. 35).']],
    ['ch02-ao-nitrosamine', 'r', 35, 'What do nitrite ions left in cured meats form with organic amines?', ['Potentially carcinogenic N-nitrosamines', 'The book warns of this (p. 35).'], ['Methemoglobin', 'Methemoglobin forms when nitrite reacts with hemoglobin (p. 14).'], ['Quinones', 'Quinones form when phenols and catechols oxidize (p. 35).'], ['Calcium soaps', 'Calcium soaps form from calcium hydroxide and fatty acids (p. 28).']]
  ]
};
