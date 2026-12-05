/* 1.4 Alkaline earth metals. Source: pp. 6–8. */
const S = (n) => `<sub>${n}</sub>`;
export default {
  slug: 'alkaline-earth-metals',
  number: '1.4',
  title: 'Alkaline earth metals',
  pages: [6, 8],
  intro: { html: 'Group IIA metals lose two electrons to form +2 ions. Magnesium and calcium are vital in the body and give many antacids and cathartics. Beryllium and soluble barium are poisons.', page: 6 },
  quick: [
    {
      type: 'elements',
      id: 'alkaline-earth-tiles',
      title: 'Group IIA / Group 2: the alkaline earth metals',
      page: 6,
      items: [
        [4, 'Be', 'Beryllium', 'Extremely toxic; no therapeutic use'],
        [12, 'Mg', 'Magnesium', 'In chlorophyll; natural calcium channel blocker'],
        [20, 'Ca', 'Calcium', 'Most abundant cation in the body'],
        [38, 'Sr', 'Strontium', 'No use given in this chapter'],
        [56, 'Ba', 'Barium', 'Sulfate: radiopaque contrast'],
        [88, 'Ra', 'Radium', 'No use given in this chapter']
      ],
      caption: 'Not found free in nature. Strictly metallic except amphoteric beryllium. Activity rises as atomic radius rises.'
    },
    {
      type: 'table',
      id: 'poison-antidote',
      title: 'Poisoning and its antidote',
      columns: [{ label: 'Poisoning' }, { label: 'Antidote', recall: true }, { label: 'Page', cls: 'pgc' }],
      rows: [
        ['Magnesium toxicity', 'Calcium gluconate, intravenously', '7'],
        ['Soluble barium compounds', `Magnesium sulfate (MgSO${S(4)}, Epsom salt)`, '8']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Two different compounds are called <b>milk of magnesia</b>: magnesium hydroxide, and magnesium oxide suspended in water.', page: 7 },
        { html: 'Magnesium sulfate is the antidote for <b>barium</b> poisoning; calcium gluconate is the antidote for <b>magnesium</b> toxicity. Do not swap them.', page: 8 },
        { html: '<b>All</b> barium compounds that dissolve in water or dilute acid are poisonous. Barium sulfate is the radiopaque contrast medium.', page: 8 }
      ]
    }
  ],
  full: [
    {
      id: 'alkaline-earth-group',
      title: 'Group IIA / Group 2: alkaline earth metals',
      page: [6, 7],
      groups: [
        ['The group', [
          ['Members: beryllium (Be, 4), magnesium (Mg, 12), calcium (Ca, 20), strontium (Sr, 38), barium (Ba, 56), radium (Ra, 88).', 6],
          ['Like the alkali metals, they are not found as free metals in nature.', 6],
          ['Strictly metallic, except beryllium, which is amphoteric.', 6],
          ['They lose two valence electrons, forming +2 ions.', '6–7'],
          ['Strong reducing agents, though not as strong as Group IA. Activity increases as atomic radius increases.', 7]
        ]]
      ]
    },
    {
      id: 'beryllium',
      title: 'Beryllium',
      page: 7,
      groups: [['Facts', [
        'Extremely toxic when ingested, inhaled or absorbed through the skin.',
        'None of its compounds is used in therapy.'
      ]]]
    },
    {
      id: 'magnesium',
      title: 'Magnesium',
      page: 7,
      groups: [
        ['In the body', [
          'The major physiologic ion found in chlorophyll.',
          'The second most abundant intracellular cation.',
          'A natural calcium channel blocker, which makes it important in many cardiovascular diseases.'
        ]],
        ['Compounds', [
          'Insoluble magnesium compounds are gastric antacids (agents that neutralize stomach acid).',
          `Magnesium hydroxide USP 38 / NF 33 (Mg(OH)${S(2)}), milk of magnesia or magnesia magma: a cathartic, which eases defecation and is stronger than a laxative.`,
          `Magnesium sulfate USP 38 / NF 33 (MgSO${S(4)}), Epsom salt: anticonvulsant, anti-inflammatory and cathartic.`,
          'Magnesium stearate USP 38 / NF 33: tablet lubricant.',
          'Magnesium oxide USP 38 / NF 33 (MgO), calcined magnesia: suspended in water as milk of magnesia for hyperacidity and as a mild laxative.',
          'Calcium gluconate USP 38 / NF 33, given intravenously, is the antidote to magnesium toxicity.',
          '<sup>27</sup>Mg, an artificial radioactive isotope, has been used in photosynthesis research.'
        ]]
      ]
    },
    {
      id: 'calcium',
      title: 'Calcium',
      page: 7,
      groups: [
        ['In the body', [
          'Indispensable to life and the most abundant cation in the body.',
          'The cation of hydroxyapatite, the major constituent of bones and teeth.'
        ]],
        ['Compounds and uses', [
          'Official calcium compounds are used as antacids, electrolyte replenishers and calcium supplements.',
          'Often the cation of choice to carry active anions, as in calcium aminosalicylate and calcium cyclobarbital.',
          'The artificial <sup>45</sup>Ca isotope has been used in mineral metabolism studies.',
          'Calcium oxide (CaO), lime or quicklime: used to make insecticides. With copper sulfate it forms Bordeaux mixture, an algicide and fungicide in swimming pools.',
          `Calcium hydroxide USP 38 / NF 33 (Ca(OH)${S(2)}), slaked or hydrated lime: used to prepare a topical solution for its protective property.`
        ]]
      ]
    },
    {
      id: 'barium',
      title: 'Barium',
      page: 8,
      groups: [['Facts', [
        'All barium compounds that dissolve in water or dilute acid are poisonous.',
        'Magnesium sulfate USP 38 / NF 33 (Epsom salt) is the readily available antidote for barium poisoning.',
        `Barium sulfate USP 38 / NF 33 (BaSO${S(4)}) is a radiopaque contrast medium in diagnostic procedures.`,
        'Baritosis: a benign pneumoconiosis caused by long-term exposure to barium dust.'
      ]]]
    }
  ],
  summary: [
    'Group IIA: +2 ions, not free in nature, strong reducers (weaker than IA); Be is amphoteric and extremely toxic.',
    'Mg: in chlorophyll, second most abundant intracellular cation, natural calcium channel blocker. Mg(OH)<sub>2</sub> and MgO = milk of magnesia; MgSO<sub>4</sub> = Epsom salt.',
    'Ca: most abundant cation in the body, in hydroxyapatite. CaO + copper sulfate = Bordeaux mixture.',
    'Antidotes: calcium gluconate IV for Mg toxicity; MgSO<sub>4</sub> for soluble barium. BaSO<sub>4</sub> is radiopaque.'
  ],
  rapid: [
    ['Amphoteric alkaline earth metal', 'beryllium', 6],
    ['Magnesium in plants', 'major physiologic ion in chlorophyll', 7],
    ['Second most abundant intracellular cation', 'magnesium', 7],
    ['Natural calcium channel blocker', 'magnesium', 7],
    ['Epsom salt', 'magnesium sulfate: anticonvulsant, anti-inflammatory, cathartic', 7],
    ['Tablet lubricant', 'magnesium stearate', 7],
    ['Calcined magnesia', 'magnesium oxide', 7],
    ['Antidote to magnesium toxicity', 'calcium gluconate, IV', 7],
    ['Most abundant cation in the body', 'calcium', 7],
    ['Bordeaux mixture', 'calcium oxide + copper sulfate; algicide/fungicide in pools', 7],
    ['Slaked or hydrated lime', 'calcium hydroxide', 7],
    ['Antidote to barium poisoning', 'magnesium sulfate', 8],
    ['Radiopaque contrast medium', 'barium sulfate', 8],
    ['Radioactive isotopes in this group', '<sup>27</sup>Mg (photosynthesis), <sup>45</sup>Ca (mineral metabolism)', 7]
  ],
  questions: [
    ['ch01-ae-mg-intracell', 'r', 7, 'Which is the second most abundant intracellular cation?', ['Magnesium', 'The book calls magnesium the second most abundant intracellular cation (p. 7).'], ['Calcium', 'Calcium is the most abundant cation in the body overall (p. 7).'], ['Sodium', 'Sodium is the main extracellular cation (p. 3).'], ['Potassium', 'Potassium is the major intracellular cation (p. 4).']],
    ['ch01-ae-mg-antidote', 'r', 7, 'What is the antidote to magnesium toxicity?', ['Calcium gluconate, given intravenously', 'The book names IV calcium gluconate (p. 7).'], ['Magnesium sulfate', 'Magnesium sulfate is the antidote for barium poisoning (p. 8).'], ['Sodium bicarbonate', 'Sodium bicarbonate is the antidote for soluble zinc compounds (p. 8).'], ['Dimercaprol', 'Dimercaprol is given for gold, arsenic and bismuth toxicity (pp. 6, 14–15).']],
    ['ch01-ae-barium', 'a', 8, 'A worker swallows a barium salt that dissolves in dilute acid. Which readily available antidote does the book name?', ['Magnesium sulfate (Epsom salt)', 'The book names it the readily available antidote (p. 8).'], ['Barium sulfate', 'Barium sulfate is a radiopaque contrast medium (p. 8).'], ['Calcium gluconate', 'Calcium gluconate is the antidote to magnesium toxicity (p. 7).'], ['Egg albumin', 'Egg albumin is an antidote for mercury poisoning (p. 9).']],
    ['ch01-ae-cardio', 'u', 7, 'Why is magnesium important in many cardiovascular diseases?', ['It is a natural calcium channel blocker', 'This is the reason the book gives (p. 7).'], ['It is the cation of hydroxyapatite', 'Calcium is the cation of hydroxyapatite (p. 7).'], ['It is the main extracellular cation', 'Sodium is the main extracellular cation (p. 3).'], ['It is a radiopaque agent', 'Barium sulfate is the radiopaque agent (p. 8).']]
  ]
};
