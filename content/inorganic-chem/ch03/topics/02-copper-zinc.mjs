/* 3.2 Copper and zinc. Source: pp. 44–45. */
export default {
  slug: 'copper-zinc',
  number: '3.2',
  title: 'Copper and zinc',
  pages: [44, 45],
  intro: { html: 'Copper helps the body use iron and runs the last step of cellular respiration. Zinc sits in dozens of enzymes and is central to immunity. Too much of either causes harm, and high zinc lowers copper absorption.', page: 44 },
  quick: [
    {
      type: 'table',
      id: 'cu-vs-zn',
      title: 'Copper vs zinc at a glance',
      page: [44, 45],
      columns: [{ label: 'Point' }, { label: 'Copper (Cu<sup>+</sup>, Cu<sup>2+</sup>)', recall: true }, { label: 'Zinc (Zn<sup>2+</sup>)', recall: true }],
      rows: [
        ['RDA', '900 µg/d', 'Males 11 mg/d; females 8 mg/d'],
        ['Key roles', 'Iron absorption and use; cytochrome oxidase; elastin; tyrosinase', 'Metalloenzymes; growth; gene expression; insulin secretion; immunity'],
        ['Main deficiency sign', 'Anemia', 'Impaired nucleic acid and protein synthesis'],
        ['Toxicity', 'Wilson’s disease; remove copper with penicillamine', 'Dehydration, electrolyte imbalance, stomach pain, renal failure; lowers copper absorption']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Copper deficiency leaves too little iron for newly forming red blood cells, so its most common defect is <b>anemia</b>.', page: 44 },
        { html: 'Penicillamine is the drug of choice to remove excess copper in Wilson’s disease.', page: 45 },
        { html: 'High zinc intake <b>lowers copper absorption</b>.', page: 45 }
      ]
    }
  ],
  full: [
    {
      id: 'copper',
      title: 'Copper (Cu⁺, Cu²⁺)',
      page: [44, 45],
      groups: [
        ['In the body', [
          ['Stored in the liver, built into ceruloplasmin, or excreted in bile.', 44],
          ['Deficiency leaves too little iron available to newly forming red blood cells.', 44],
          ['Oxidative phosphorylation: copper is part of cytochrome oxidase, the terminal oxidase of electron transport that yields high-energy phosphate bonds (ATP).', 44],
          ['Aortic elastin: copper may be needed for amine oxidase activity and the cross-linking of elastin.', 44],
          ['A component of tyrosinase.', 44]
        ]],
        ['RDA, sources, functions', [
          ['RDA: 900 µg/d.', 44],
          ['Average to high in liver, kidney, shellfish, nuts, dry legumes and whole-grain cereals; low in milk, muscle meat, eggs, fruit and vegetables.', 44],
          ['Functions: iron absorption and use, electron transport, connective tissue metabolism, phospholipid formation, purine metabolism, nervous system development (see <a href="@ch01/coinage-metals#copper">1.3 Copper</a>).', 44]
        ]],
        ['Deficiency and toxicity', [
          ['Most common defect: anemia.', 45],
          ['Others: growth depression, skeletal defects, nervous system demyelination and degeneration, ataxia, defects in hair or wool pigment and structure, reproductive failure, and cardiovascular lesions including dissecting aneurysms.', 45],
          ['Wilson’s disease, a genetic disease, causes excess copper in the brain, liver and kidney, with mental and neurological abnormalities. Penicillamine is the drug of choice to remove the excess.', 45]
        ]]
      ]
    },
    {
      id: 'zinc',
      title: 'Zinc (Zn²⁺)',
      page: 45,
      groups: [
        ['RDA and sources', [
          'RDA: males 11 mg/d; females 8 mg/d.',
          'Average to high in meat, egg yolk, whole-grain cereals, oysters, fowl, milk, fruits, fish and vegetables (see <a href="@ch01/volatile-metals#zinc">1.5 Zinc</a>).'
        ]],
        ['Functions', [
          'Part of many metalloproteins: carbonic anhydrase, carboxypeptidases A and B, and dehydrogenases (alcohol, glutamic, D-glyceraldehyde-3-phosphate, lactic, malic), alkaline phosphate (as printed), aldolase and more.',
          'Needed for the growth of every animal species; involved in gene expression, insulin secretion and hormone function.',
          'Central to the immune system: zinc-deficient people are more open to many pathogens.',
          'Important for cells of nonspecific immunity, such as neutrophils and killer cells.',
          'Strongly affects immune mediators, through its role in DNA replication, RNA transcription, cell division and cell activation.'
        ]],
        ['Deficiency and toxicity', [
          'Deficiency impairs nucleic acid and protein synthesis.',
          'Other signs: skin lesions, alopecia, abnormal feathering in birds, deformed and poorly mineralized bones, hyperkeratinization of the esophagus, fewer circulating lymphocytes, impaired reproduction, fetal abnormalities, decreased learning ability.',
          'Acute toxicity: dehydration, electrolyte imbalance, stomach pain, lethargy, dizziness, muscle incoordination and renal failure.',
          'High zinc intake lowers copper absorption.'
        ]]
      ]
    }
  ],
  summary: [
    'Copper: stored in liver, in ceruloplasmin, excreted in bile; part of cytochrome oxidase and tyrosinase; RDA 900 µg/d.',
    'Copper deficiency → anemia (too little iron for new red cells). Excess: Wilson’s disease → penicillamine.',
    'Zinc: RDA M 11, F 8 mg/d; in carbonic anhydrase, carboxypeptidases, many dehydrogenases; key to immunity.',
    'Zinc deficiency impairs nucleic acid and protein synthesis; high zinc lowers copper absorption.'
  ],
  rapid: [
    ['Three fates of body copper', 'stored in liver, in ceruloplasmin, excreted in bile', 44],
    ['Copper in the terminal oxidase of electron transport', 'cytochrome oxidase', 44],
    ['Copper RDA', '900 µg/d', 44],
    ['Most common defect of copper deficiency', 'anemia', 45],
    ['Genetic copper overload', 'Wilson’s disease', 45],
    ['Drug to remove excess copper', 'penicillamine', 45],
    ['Zinc RDA', 'males 11 mg/d; females 8 mg/d', 45],
    ['Zinc enzymes (examples)', 'carbonic anhydrase, carboxypeptidases A and B', 45],
    ['Main defect of zinc deficiency', 'impaired nucleic acid and protein synthesis', 45],
    ['Effect of high zinc on copper', 'lowers copper absorption', 45]
  ],
  questions: [
    ['ch03-cu-anemia', 'u', 44, 'Why is anemia the most common defect in copper deficiency?', ['Without copper, too little iron is available to newly forming red blood cells', 'The book links copper deficiency to a lack of iron for new red cells (pp. 44–45).'], ['Copper is the iron-carrying part of hemoglobin', 'The book does not say this (p. 44).'], ['Copper deficiency causes hemochromatosis', 'Hemochromatosis is iron excess (p. 43).'], ['Copper deficiency raises zinc absorption', 'The book says high zinc lowers copper absorption, not the reverse (p. 45).']],
    ['ch03-cu-wilson', 'r', 45, 'Which drug removes excess copper in Wilson’s disease?', ['Penicillamine', 'Penicillamine is the drug of choice (p. 45).'], ['Dimercaprol', 'The book gives dimercaprol for gold, arsenic and bismuth toxicity (pp. 6, 14–15).'], ['Ascorbic acid', 'Ascorbic acid is given with iron supplements (p. 42).'], ['Calcium gluconate', 'Calcium gluconate is the antidote to magnesium toxicity (p. 7).']],
    ['ch03-cu-rda', 'r', 44, 'What is the copper RDA?', ['900 µg/d', 'The book gives 900 µg/d (p. 44).'], ['150 µg/d', '150 µg/d is the iodine RDA (p. 46).'], ['45 µg/d', '45 µg/d is the molybdenum RDA (p. 48).'], ['55 µg/d', '55 µg/d is the selenium RDA (p. 49).']],
    ['ch03-zn-rda', 'r', 45, 'What is the zinc RDA for males?', ['11 mg/d', 'Males 11 mg/d; females 8 mg/d (p. 45).'], ['8 mg/d', '8 mg/d is the female zinc RDA (p. 45).'], ['18 mg/d', '18 mg/d is the female iron RDA (p. 42).'], ['2.3 mg/d', '2.3 mg/d is the male manganese RDA (p. 48).']],
    ['ch03-zn-copper', 'r', 45, 'What effect does a high zinc intake have on copper?', ['It lowers copper absorption', 'The book states this (p. 45).'], ['It raises copper absorption', 'The book says it lowers it (p. 45).'], ['It causes Wilson’s disease', 'Wilson’s disease is genetic (p. 45).'], ['It has no effect', 'The book says it lowers copper absorption (p. 45).']],
    ['ch03-zn-immune', 'u', 45, 'Which statement about zinc and immunity is correct?', ['Zinc-deficient people are more susceptible to a variety of pathogens', 'The book gives zinc a central role in the immune system (p. 45).'], ['Zinc lowers the number of neutrophils', 'Zinc is important for neutrophils and killer cells (p. 45).'], ['Zinc has no role in DNA replication', 'Zinc has a role in DNA replication (p. 45).'], ['Zinc deficiency raises circulating lymphocytes', 'Deficiency reduces circulating lymphocytes (p. 45).']],
    ['ch03-an-zinc', 'an', 45, 'A patient taking high-dose zinc for months develops anemia. Which chain best explains it?', ['High zinc lowers copper absorption, and copper deficiency leaves too little iron for new red cells', 'Zinc lowers copper absorption (p. 45); anemia is copper deficiency’s commonest defect (p. 44).'], ['Zinc destroys red blood cells directly', 'The book links zinc to anemia through copper (pp. 44-45).'], ['Zinc causes Wilson’s disease', 'Wilson’s disease is copper toxicity (p. 45).'], ['Zinc raises copper levels, and excess copper causes anemia', 'Zinc lowers copper absorption (p. 45).']]
  ]
};
