/* 8.3 Respiratory stimulants. Source: pp. 104–105. */
const NH3 = 'NH<sub>3</sub>';
const CO2 = 'CO<sub>2</sub>';
export default {
  slug: 'respiratory-stimulants',
  number: '8.3',
  title: 'Respiratory stimulants',
  pages: [104, 105],
  intro: { html: 'Aromatic ammonia spirit is the only inorganic respiratory stimulant still official in the USP. Its two active ingredients make a person take a sudden deep breath by reflex.', page: 104 },
  quick: [
    {
      type: 'table',
      id: 'two-agents',
      title: 'Ammonium carbonate vs aromatic ammonia spirit',
      columns: [{ label: 'Point' }, { label: 'Ammonium carbonate NF XV', recall: true }, { label: 'Aromatic ammonia spirit USP', recall: true }],
      rows: [
        ['Role', 'One of the two active ingredients of the spirit', 'The only inorganic respiratory stimulant still official'],
        ['Contents', `Ammonium bicarbonate + ammonium carbamate; yields 30–34% ${NH3}`, 'Per 100 mL: 1.7–2.1 g total ammonia; ammonium carbonate equal to 3.5–4.5 g (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub>'],
        ['Use', 'Basis of smelling salts (hysterical syncope); occasional leavening agent', 'Respiratory stimulant: the vapors are inhaled'],
        ['Official category', 'Source of ammonia', 'Not stated in the book']
      ],
      stack: true
    },
    {
      type: 'flow',
      id: 'carbonate-decay',
      title: 'What happens to ammonium carbonate in air',
      page: 105,
      steps: [
        { title: 'Start', text: 'Hard, translucent pieces.' },
        { title: 'Loses gas', text: `The ammonium carbamate gives off ${NH3} and ${CO2}.` },
        { title: 'Turns opaque', text: 'The pieces lose their translucency.' },
        { title: 'End', text: 'Friable, porous lumps or a white powder of ammonium bicarbonate.' }
      ]
    },
    {
      type: 'numbers',
      id: 'key-numbers',
      items: [
        { n: '30–34%', label: `${NH3} yielded by ammonium carbonate NF XV`, page: 104 },
        { n: '1.7–2.1 g', label: 'Total ammonia in each 100 mL of aromatic ammonia spirit', page: 105 },
        { n: '3.5–4.5 g', label: '(NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> equivalent in each 100 mL of the spirit', page: 105 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '“Ammonium carbonate” holds little, if any, <b>normal</b> ammonium carbonate. Dissolving it in dilute ammonia converts it to the normal carbonate, which also happens when the spirit is made.', page: 105 },
        { html: 'The white powder left in air is ammonium <b>bicarbonate</b>; the change comes entirely from the carbamate losing NH<sub>3</sub> and CO<sub>2</sub>.', page: 105 }
      ]
    }
  ],
  full: [
    {
      id: 'stimulant-overview',
      title: 'Respiratory stimulants: overview',
      page: 104,
      groups: [['Key points', [
        'Aromatic ammonia spirit is currently the only inorganic respiratory stimulant still official in the USP.',
        'Its two active ingredients are Ammonium Carbonate NF XV and Strong Ammonia Solution NF XV.',
        'Both cause a reflex action: the patient takes a sudden deep breath.',
        'They have been used to revive an unconscious person who fainted or “had the wind knocked out of him”.'
      ]]]
    },
    {
      id: 'ammonium-carbonate',
      title: 'Ammonium carbonate NF XV',
      page: [104, 105],
      official: 'NF XV',
      syn: 'Preston salt, sal volatile, baker’s ammonia, ammonium sesquicarbonate',
      groups: [
        ['Properties', [
          ['Varying proportions of ammonium bicarbonate (NH<sub>4</sub>HCO<sub>3</sub>) and ammonium carbamate (NH<sub>2</sub>CO<sub>2</sub>NH<sub>4</sub>), yielding 30–34% ammonia.', 104],
          ['No empyreuma (the smell of animal or vegetable matter charred in a closed vessel), but a sharp ammoniacal taste.', '104–105'],
          ['Its solutions are alkaline to litmus.', 105],
          ['In air it loses ammonia and carbon dioxide, turns opaque, and ends as friable porous lumps or a white powder of ammonium bicarbonate.', 105],
          ['Freely soluble in water, but hot water decomposes it.', 105]
        ]],
        ['Chemistry', [
          ['It contains little, if any, normal ammonium carbonate.', 105],
          ['Dissolving it in dilute ammonia readily converts it to the normal carbonate. The same reaction occurs when aromatic spirit of ammonia is made.', 105],
          ['The change from hard and translucent to white powder is caused entirely by the carbamate losing ammonia and carbon dioxide, leaving ammonium bicarbonate.', 105]
        ]],
        ['Uses', [
          ['Basis of smelling salts, valued in hysterical syncope.', 105],
          ['Occasionally a leavening agent, hence the name “baker’s ammonia”.', 105],
          ['Official category: source of ammonia.', 105]
        ]]
      ]
    },
    {
      id: 'aromatic-ammonia-spirit',
      title: 'Aromatic ammonia spirit USP',
      page: 105,
      official: 'USP 38 / NF 33',
      groups: [
        ['Properties', [
          'Each 100 mL contains 1.7–2.1 g of total ammonia, and ammonium carbonate equal to 3.5–4.5 g of (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub>.',
          'Volatile oils may be added, and so may ethyl alcohol in the solvents.'
        ]],
        ['Preparation', [
          'Traditional method: dissolve translucent pieces of ammonium carbonate in diluted ammonia solution, which forms normal ammonium carbonate.',
          'It has been shown that extra ammonia solution plus decomposed Ammonium Carbonate NF XV also gives a product that meets the official standards.'
        ]],
        ['Use', ['Respiratory stimulant, by inhaling the vapors.']]
      ],
      tags: ['Respiratory stimulant']
    }
  ],
  summary: [
    'Aromatic ammonia spirit: only inorganic respiratory stimulant still official; vapors inhaled.',
    'Actives: ammonium carbonate NF XV and strong ammonia solution NF XV, which trigger a reflex deep breath.',
    'Ammonium carbonate = bicarbonate + carbamate (30–34% NH<sub>3</sub>); in air it becomes ammonium bicarbonate powder.',
    'Ammonium carbonate: smelling salts, “baker’s ammonia”; official category source of ammonia.'
  ],
  rapid: [
    ['Only inorganic respiratory stimulant still official', 'aromatic ammonia spirit', 104],
    ['Two actives of the spirit', 'ammonium carbonate NF XV, strong ammonia solution NF XV', 104],
    ['How they revive a fainted person', 'reflex sudden deep breath', 104],
    ['Ammonium carbonate synonyms', 'Preston salt, sal volatile, baker’s ammonia, ammonium sesquicarbonate', 104],
    ['Ammonia yield of ammonium carbonate', '30–34%', 104],
    ['Empyreuma', 'smell of animal or vegetable matter charred in a closed vessel', '104–105'],
    ['Ammonium carbonate in air ends as', 'ammonium bicarbonate (friable lumps or white powder)', 105],
    ['Ammonium carbonate official category', 'source of ammonia', 105],
    ['Total ammonia per 100 mL of the spirit', '1.7–2.1 g', 105]
  ],
  questions: [
    ['ch08-rs-official', 'r', 104, 'Which is the only inorganic respiratory stimulant still official in the USP?', ['Aromatic ammonia spirit', 'The book names it as the only one still official (p. 104).'], ['Ammonium chloride', 'Ammonium chloride is an expectorant whose official category is systemic acidifier and chloride replenisher (p. 106).'], ['Potassium iodide', 'Potassium iodide is official as an expectorant (p. 106).'], ['Sodium nitrite', 'Sodium nitrite is an antidote to cyanide poisoning (p. 107).']],
    ['ch08-rs-reflex', 'r', 104, 'How do the active ingredients of aromatic ammonia spirit revive someone who has fainted?', ['They cause a reflex sudden deep breath', 'Both actives cause this reflex (p. 104).'], ['They markedly increase saliva, mucus and sweat', 'That is the action of the ammonium ion in ammonium chloride, an expectorant (p. 106).'], ['They convert hemoglobin into methemoglobin', 'That is how sodium nitrite acts against cyanide (p. 107).'], ['They have one third the density of air', 'That describes the 80:20 helium–oxygen mixture (p. 103).']],
    ['ch08-rs-not-syn', 'r', 104, 'Which is <b>not</b> a synonym of ammonium carbonate?', ['Sal ammoniac', 'Sal ammoniac is ammonium chloride (p. 106).'], ['Preston salt', 'This is a synonym of ammonium carbonate (p. 104).'], ['Sal volatile', 'This is a synonym of ammonium carbonate (p. 104).'], ['Baker’s ammonia', 'This is a synonym of ammonium carbonate (p. 104).']],
    ['ch08-rs-yield', 'r', 104, 'Ammonium carbonate NF XV yields how much ammonia?', ['30 to 34%', 'The book gives 30–34% ammonia (p. 104).'], ['1.7 to 2.1%', '1.7–2.1 g is the total ammonia in each 100 mL of aromatic ammonia spirit (p. 105).'], ['3.5 to 4.5%', '3.5–4.5 g is the ammonium carbonate equivalent in each 100 mL of the spirit (p. 105).'], ['Up to 7%', 'Up to 7% is the carbon dioxide content in oxygen (p. 102).']],
    ['ch08-rs-powder', 'r', 105, 'Why does ammonium carbonate change from hard, translucent pieces to a white powder in air?', ['The ammonium carbamate loses ammonia and carbon dioxide, leaving ammonium bicarbonate', 'The book says the change is caused entirely by this loss (p. 105).'], ['It absorbs moisture from the air', 'The book says the change comes entirely from the loss of ammonia and carbon dioxide (p. 105).'], ['It gains carbon dioxide from the air', 'It loses carbon dioxide, it does not gain it (p. 105).'], ['It turns into normal ammonium carbonate', 'It turns into normal carbonate only when dissolved in dilute ammonia (p. 105).']],
    ['ch08-rs-baker', 'r', 105, 'Which agent is occasionally a leavening agent, which is why it is called “baker’s ammonia”?', ['Ammonium carbonate', 'Its occasional use as a leavening agent gives the name (p. 105).'], ['Ammonium chloride', 'Ammonium chloride is sal ammoniac (p. 106).'], ['Sodium thiosulfate', 'Sodium thiosulfate is “hypo” (pp. 107–108).'], ['Potassium iodide', 'Potassium iodide is kalium jodatum (p. 106).']],
    ['ch08-rs-category', 'r', 105, 'What is the official category of ammonium carbonate?', ['Source of ammonia', 'This is its official category (p. 105).'], ['Systemic acidifier and chloride replenisher', 'That is ammonium chloride’s category (p. 106).'], ['Expectorant', 'Potassium iodide is official as an expectorant (p. 106).'], ['General purpose antidote', 'That is activated charcoal’s category (p. 108).']],
    ['ch08-rs-empyreuma', 'r', 105, 'Ammonium carbonate NF XV is described as “without empyreuma”. What does that mean?', ['It lacks the smell of animal or vegetable matter charred in a closed vessel', 'This is the book’s definition of empyreuma (pp. 104–105).'], ['It has no taste', 'It has a sharp ammoniacal taste (p. 105).'], ['Its solutions are neutral to litmus', 'Its solutions are alkaline to litmus (p. 105).'], ['Hot water does not decompose it', 'Hot water does decompose it (p. 105).']],
    ['ch08-rs-spirit-nh3', 'r', 105, 'How much total ammonia does each 100 mL of aromatic ammonia spirit contain?', ['1.7 to 2.1 g', 'The book gives 1.7–2.1 g per 100 mL (p. 105).'], ['3.5 to 4.5 g', 'That is the (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> equivalent of its ammonium carbonate (p. 105).'], ['30 to 34 g', '30–34% is the ammonia yield of ammonium carbonate NF XV (p. 104).'], ['1000 g', '1000 g is the potassium iodide dissolved to make 1 liter of its saturated solution (p. 106).']]
  ]
};
