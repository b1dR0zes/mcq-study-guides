/* 8.4 Expectorants and emetics. Source: pp. 105–106. */
export default {
  slug: 'expectorants-emetics',
  number: '8.4',
  title: 'Expectorants and emetics',
  pages: [105, 106],
  intro: { html: 'Expectorants, taken by mouth, increase the flow of respiratory secretions. Low-dose emetics are sometimes added to cough preparations for the same reason.', page: 105 },
  quick: [
    {
      type: 'flow',
      id: 'expectorant-flow',
      title: 'Why an expectorant helps',
      page: 105,
      steps: [
        { title: 'Given orally', text: 'The expectorant stimulates the flow of respiratory tract secretions.' },
        { title: 'Material loosens', text: 'The freer flow loosens the secretions.' },
        { title: 'Cleared', text: 'Ciliary motion and coughing move the loosened material toward the pharynx more easily.' }
      ]
    },
    {
      type: 'table',
      id: 'how-they-act',
      title: 'Agents and how they are thought to act',
      columns: [{ label: 'Agent' }, { label: 'Proposed action', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        ['Terpin hydrate', 'May have a direct effect on the bronchial secretory cells', '105'],
        ['Ammonium chloride, glyceryl guaiacolate, syrup of ipecac, potassium iodide, hydriodic acid syrup', 'Believed to act by reflex: they irritate the gastric mucosa, which stimulates respiratory tract secretion', '105–106'],
        ['Low-dose emetics in cough preparations', 'A mild emetic response stimulates a flow of respiratory tract secretions', '106']
      ]
    },
    {
      type: 'table',
      id: 'nh4cl-vs-ki',
      title: 'Ammonium chloride vs potassium iodide',
      columns: [{ label: 'Point' }, { label: 'NH<sub>4</sub>Cl', recall: true }, { label: 'KI', recall: true }],
      rows: [
        ['Synonyms', 'sal ammoniac, salmiac, ammonium muriate', 'kalium jodatum'],
        ['Looks like', 'Colorless crystals or white crystalline powder; cool, saline taste', 'Cubic crystals (clear or opaque white) or white granular powder'],
        ['Water', 'Somewhat hygroscopic; freely soluble in water and glycerin', 'Slightly hygroscopic; 1 g dissolves in 0.7 mL water'],
        ['Official category', 'Systemic acidifier and chloride replenisher', 'Expectorant'],
        ['Other uses', 'Crude sal ammoniac: electrolyte for voltaic batteries', 'Antifungal, antitussive; in table salt against goiter']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Ammonium chloride is <b>valued</b> as an expectorant, but its <b>official category</b> is systemic acidifier and chloride replenisher. Potassium iodide is the one official as an expectorant.', page: 106 },
        { html: 'Only terpin hydrate is linked to a possible <b>direct</b> effect on bronchial cells, and the book says it only “may” have one. The others act by reflex from the stomach.', page: '105–106' }
      ]
    }
  ],
  full: [
    {
      id: 'expectorants',
      title: 'Expectorants: how they work',
      page: [105, 106],
      groups: [
        ['Rationale', [
          ['Taken orally, they stimulate the flow of respiratory tract secretions, so ciliary motion and coughing can move the loosened material toward the pharynx more easily.', 105],
          ['They treat respiratory disorders with purulent, viscid or excessive secretions.', 105],
          ['They are hard to evaluate precisely, because no adequate methods exist for measuring sputum volume and viscosity.', 105]
        ]],
        ['Agents in common use', [
          ['Terpin hydrate, which may have a direct effect on the bronchial secretory cells.', 105],
          ['Ammonium chloride, glyceryl guaiacolate, syrup of ipecac, potassium iodide and hydriodic acid syrup. These are all believed to act by reflex: they irritate the gastric mucosa, which stimulates respiratory tract secretion.', '105–106']
        ]],
        ['Emetics in cough preparations', [
          ['Low doses of emetics have sometimes been used in cough preparations, on the idea that a mild emetic response stimulates a flow of respiratory tract secretions.', 106]
        ]]
      ]
    },
    {
      id: 'ammonium-chloride',
      title: 'Ammonium chloride USP',
      formula: 'NH<sub>4</sub>Cl',
      page: 106,
      official: 'USP 38 / NF 33',
      syn: 'sal ammoniac, salmiac, ammonium muriate',
      groups: [
        ['Properties', [
          'Colorless crystals or a white, fine or coarse crystalline powder, with a cool, saline taste.',
          'Somewhat hygroscopic.',
          'Freely soluble in water and in glycerin, and more so in boiling water.'
        ]],
        ['Uses', [
          'The ammonium ion markedly increases secretions, especially saliva, mucus and sweat.',
          'Valued as an expectorant: secretions increase and become less viscous and less tenacious.',
          'Crude “sal ammoniac” is used mostly in solutions as the electrolyte of voltaic batteries.',
          'Official category: systemic acidifier and chloride replenisher.'
        ]]
      ],
      tags: ['Systemic acidifier', 'Chloride replenisher']
    },
    {
      id: 'potassium-iodide',
      title: 'Potassium iodide USP',
      formula: 'KI',
      page: 106,
      official: 'USP 38 / NF 33',
      syn: 'kalium jodatum',
      groups: [
        ['Preparation (as the book describes it)', [
          'Potassium Iodide USP is described as a saturated solution: dissolve 1000 g of the salt in 680 mL of hot purified water, cool to room temperature, and dilute to exactly 1 liter. Filter if needed.'
        ]],
        ['Properties', [
          'Cubic crystals, either transparent and colorless or somewhat opaque and white, or a white granular powder.',
          'Slightly hygroscopic. Its solutions are neutral or alkaline to litmus.',
          'One gram dissolves in 0.7 mL of water.'
        ]],
        ['Uses', [
          'Official as an expectorant, used in asthma, bronchitis, emphysema and sinusitis.',
          'Also used as an antifungal, and as an antitussive because of its expectorant action.',
          'Small amounts added to table salt treat and prevent goiter.'
        ]]
      ],
      tags: ['Expectorant']
    }
  ],
  summary: [
    'Oral expectorants increase respiratory secretions so cilia and coughing clear them; hard to evaluate (no good sputum measures).',
    'Terpin hydrate may act directly on bronchial cells; NH<sub>4</sub>Cl, KI, ipecac and others act by reflex from the gastric mucosa.',
    'NH<sub>4</sub>Cl (sal ammoniac): official as systemic acidifier and chloride replenisher.',
    'KI (kalium jodatum): official expectorant; also antifungal, antitussive, and in salt against goiter.'
  ],
  rapid: [
    ['Expectorants treat secretions that are', 'purulent, viscid or excessive', 105],
    ['Why expectorants are hard to evaluate', 'no adequate methods to measure sputum volume and viscosity', 105],
    ['May act directly on bronchial secretory cells', 'terpin hydrate', 105],
    ['Reflex mechanism of most expectorants', 'irritate gastric mucosa, stimulating respiratory secretion', '105–106'],
    ['Low-dose emetics in cough preparations', 'mild emetic response stimulates secretions', 106],
    ['NH<sub>4</sub>Cl synonyms', 'sal ammoniac, salmiac, ammonium muriate', 106],
    ['NH<sub>4</sub>Cl official category', 'systemic acidifier and chloride replenisher', 106],
    ['KI synonym', 'kalium jodatum', 106],
    ['KI solubility', '1 g in 0.7 mL water', 106],
    ['KI in table salt', 'treats and prevents goiter', 106]
  ],
  questions: [
    ['ch08-ex-rationale', 'r', 105, 'What is the rationale for giving an oral expectorant?', ['It increases the flow of respiratory secretions so ciliary motion and coughing move the loosened material toward the pharynx', 'This is the rationale the book gives (p. 105).'], ['It causes a reflex sudden deep breath', 'That is how the actives of aromatic ammonia spirit act (p. 104).'], ['It adsorbs material before it is absorbed', 'That describes mechanical antidotes such as activated charcoal (p. 107).'], ['It gives an inert environment that prevents oxidation', 'That is a use of some inhalant gases (p. 101).']],
    ['ch08-ex-evaluate', 'u', 105, 'Why is it difficult to evaluate expectorants precisely?', ['There are no adequate methods for measuring sputum volume and viscosity', 'This is the reason the book gives (p. 105).'], ['None of them is official in the USP', 'Potassium iodide is official as an expectorant (p. 106).'], ['They are given only by inhalation', 'Expectorants are given orally (p. 105).'], ['The secretions they treat are always scanty', 'They treat purulent, viscid or excessive secretions (p. 105).']],
    ['ch08-ex-terpin', 'r', 105, 'Which expectorant may have a direct effect on the bronchial secretory cells?', ['Terpin hydrate', 'The book says terpin hydrate may have this direct effect (p. 105).'], ['Ammonium chloride', 'It is believed to act by reflex through the gastric mucosa (pp. 105–106).'], ['Potassium iodide', 'It is believed to act by reflex through the gastric mucosa (pp. 105–106).'], ['Syrup of ipecac', 'It is believed to act by reflex through the gastric mucosa (pp. 105–106).']],
    ['ch08-ex-reflex', 'u', 106, 'How are ammonium chloride, potassium iodide and syrup of ipecac believed to act as expectorants?', ['By reflex: they irritate the gastric mucosa, which stimulates respiratory tract secretion', 'This is the mechanism the book gives (pp. 105–106).'], ['By a direct effect on the bronchial secretory cells', 'Only terpin hydrate is said to possibly act this way (p. 105).'], ['By causing a reflex sudden deep breath', 'That describes the actives of aromatic ammonia spirit (p. 104).'], ['By binding cyanide through methemoglobin', 'That is how sodium nitrite acts (p. 107).']],
    ['ch08-ex-salammoniac', 'r', 106, 'Sal ammoniac, salmiac and ammonium muriate are synonyms of:', ['Ammonium chloride', 'These are the book’s synonyms for ammonium chloride (p. 106).'], ['Ammonium carbonate', 'Its synonyms are Preston salt, sal volatile, baker’s ammonia and ammonium sesquicarbonate (p. 104).'], ['Potassium iodide', 'Its synonym is kalium jodatum (p. 106).'], ['Cupric sulfate', 'Its synonyms include blue vitriol and blue stone (p. 108).']],
    ['ch08-ex-nh4cl-cat', 'r', 106, 'What is the official category of ammonium chloride?', ['Systemic acidifier and chloride replenisher', 'This is its official category (p. 106).'], ['Expectorant', 'It is valued as an expectorant, but potassium iodide is the one official as an expectorant (p. 106).'], ['Source of ammonia', 'That is ammonium carbonate’s category (p. 105).'], ['Antidote for phosphorus poisoning', 'That is cupric sulfate’s category (p. 108).']],
    ['ch08-ex-nh4cl-why', 'u', 106, 'Why is ammonium chloride valued as an expectorant?', ['The ammonium ion increases secretions and makes them less viscous and less tenacious', 'This is the reason the book gives (p. 106).'], ['It may act directly on the bronchial secretory cells', 'That is said of terpin hydrate (p. 105).'], ['It releases vapors that trigger a deep breath', 'That describes aromatic ammonia spirit (pp. 104–105).'], ['It reduces saliva, mucus and sweat', 'The ammonium ion markedly increases these secretions (p. 106).']],
    ['ch08-ex-ki-sol', 'r', 106, 'How much water dissolves 1 g of potassium iodide?', ['0.7 mL', 'One gram dissolves in 0.7 mL of water (p. 106).'], ['680 mL', '680 mL of hot water is used to dissolve 1000 g in the book’s preparation (p. 106).'], ['1 liter', '1 liter is the final volume of that preparation (p. 106).'], ['It is insoluble in water', 'It is very soluble: 1 g in 0.7 mL (p. 106).']],
    ['ch08-ex-ki-use', 'r', 106, 'Which official expectorant is used for sinusitis and, in small amounts in table salt, prevents goiter?', ['Potassium iodide', 'KI is official as an expectorant (asthma, bronchitis, emphysema, sinusitis) and is added to salt against goiter (p. 106).'], ['Ammonium chloride', 'Its official category is systemic acidifier and chloride replenisher (p. 106).'], ['Terpin hydrate', 'The book lists it as an expectorant but says nothing about goiter (p. 105).'], ['Sodium thiosulfate', 'It is an antidote for cyanide and iodine poisoning (p. 108).']],
    ['ch08-an-terpin', 'an', 105, 'Terpin hydrate and ammonium chloride are both used as expectorants. How do their proposed actions differ?', ['Terpin hydrate may act directly on bronchial secretory cells; ammonium chloride acts by reflex from irritating the gastric mucosa', 'Only terpin hydrate is linked to a possible direct effect (pp. 105-106).'], ['Both act directly on bronchial cells', 'Ammonium chloride is believed to act by reflex (pp. 105-106).'], ['Both act by reflex from the stomach', 'Terpin hydrate may act directly (p. 105).'], ['Ammonium chloride acts directly; terpin hydrate acts by reflex', 'It is the other way round (pp. 105-106).']]
  ]
};
