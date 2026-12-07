/* 3.4 Chromium, manganese, molybdenum and selenium. Source: pp. 47–49. */
export default {
  slug: 'chromium-to-selenium',
  number: '3.4',
  title: 'Chromium, manganese, molybdenum and selenium',
  pages: [47, 49],
  intro: { html: 'Four more trace ions, each with one signature job. Chromium is the glucose tolerance factor, manganese builds cartilage, molybdenum serves oxidases, and selenium works in glutathione peroxidase.', page: 47 },
  quick: [
    {
      type: 'table',
      id: 'four-ions',
      title: 'Four trace ions compared',
      page: [47, 49],
      columns: [{ label: 'Ion' }, { label: 'RDA', recall: true }, { label: 'Signature role', recall: true }, { label: 'Toxicity', recall: true }],
      rows: [
        ['Chromium (Cr<sup>2+</sup>, Cr<sup>3+</sup>)', 'M 35 µg/d; F 25 µg/d', 'Glucose tolerance factor; needs insulin', 'Hexavalent compounds; trivalent has little effect'],
        ['Manganese (Mn<sup>2+</sup>)', 'M 2.3 mg/d; F 1.8 mg/d', 'Cartilage mucopolysaccharides; mevalonic acid → squalene', 'Miners: schizophrenia-like, then Parkinson-like; manganism'],
        ['Molybdenum (Mo<sup>4+</sup>, Mo<sup>6+</sup>)', '45 µg/d', 'Oxidase and aldehyde oxidases', 'Not likely in humans'],
        ['Selenium (Se<sup>2−</sup>)', '55 µg/d', 'Glutathione peroxidase; linked to vitamin E', 'Abdominal pain, salivation, teeth grating, paralysis, blindness, death']
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Chromium toxicity comes from <b>hexavalent</b> compounds; little toxic effect is attributed to trivalent chromium.', page: 47 },
        { html: 'Both chromium and manganese deficiency <b>impair glucose use</b>.', page: 48 },
        { html: 'Molybdenum cofactor deficiency gives <b>low</b> serum uric acid and <b>high</b> urine sulfite.', page: 48 }
      ]
    }
  ],
  full: [
    {
      id: 'chromium',
      title: 'Chromium (Cr²⁺, Cr³⁺)',
      page: 47,
      groups: [
        ['RDA, sources, function', [
          'RDA: males 35 µg/d; females 25 µg/d.',
          'Average to high in dried brewer’s yeast, bran and germ of cereal grains, molasses, liver, refined cereals and refined sugar.',
          'Designated a glucose tolerance factor. Biochemical studies show insulin must be present for all of chromium’s functions.'
        ]],
        ['Deficiency', [
          'Main defect: impaired glucose use downstream of the insulin receptor.',
          'Protein and lipid metabolism are also disturbed.'
        ]],
        ['Toxicity', [
          'Caused by hexavalent compounds; trivalent chromium has little toxic effect.',
          'After contact, inhalation or ingestion of hexavalent chromium: dermatitis, allergic and eczematous skin reactions, skin and mucous membrane ulcers, perforated nasal septum, allergic asthma.',
          'Also: bronchial carcinomas, gastroenteritis, hepatocellular deficiency and renal oligo-anuric deficiency.',
          'Ways to avoid chromium toxicity: prevent occupational risks, monitor workers biologically, and treat poisoning.'
        ]]
      ]
    },
    {
      id: 'manganese',
      title: 'Manganese (Mn²⁺)',
      page: 48,
      groups: [
        ['RDA, sources, function', [
          'RDA: males 2.3 mg/d; females 1.8 mg/d.',
          'Average to high in whole-grain cereals, dried legumes, tubers, fruits, nonleafy vegetables, root and stem vegetables, muscle meats and milk.',
          'Cofactor in making the mucopolysaccharides of cartilage and in converting mevalonic acid to squalene.'
        ]],
        ['Deficiency', [
          'Glucose use is impaired.',
          'Signs: growth depression, skeletal abnormalities (mild rarefaction to crippling deformity), deaths of the young, perosis in birds (slipped Achilles tendon with joint deformity), and depressed reproduction.'
        ]],
        ['Toxicity', [
          'Miners exposed to manganese dioxide dust for long periods develop psychiatric abnormalities resembling schizophrenia, then crippling neurological disorders like Parkinson’s disease.',
          'Excess intake causes chronic manganism: mental disturbances, progressive bradykinesia (slow movement), asthenia (weakness), paresis (partial paralysis), dysarthria (poor articulation), dystonia (disordered muscle tone) and gait disturbances.'
        ]]
      ]
    },
    {
      id: 'molybdenum',
      title: 'Molybdenum (Mo⁴⁺, Mo⁶⁺)',
      page: [48, 49],
      groups: [
        ['RDA, sources, function', [
          ['RDA: 45 µg/d.', 48],
          ['Average to high in liver, kidney, dried legumes, whole-grain cereals, leafy vegetables, fruits, root and stem vegetables, muscle meats and milk.', 48],
          ['An important part of oxidase and aldehyde oxidases.', 48]
        ]],
        ['Deficiency and toxicity', [
          ['Molybdenum cofactor deficiency (MOCOD): a rare autosomal recessive disorder starting in infancy, with poor feeding, intractable seizures and severe psychomotor retardation.', 48],
          ['Biochemically: decreased serum uric acid and increased urine sulfite, because xanthine dehydrogenase and sulfite oxidase, which both use molybdenum, fail together.', 48],
          ['Most affected children die in early childhood.', 48],
          ['Toxicity in humans is not likely.', 49]
        ]]
      ]
    },
    {
      id: 'selenium',
      title: 'Selenium (Se²⁻)',
      page: 49,
      groups: [
        ['RDA, sources, function', [
          'RDA: 55 µg/d.',
          'Found in liver and kidney.',
          'An essential part of several enzymes, including glutathione peroxidase.',
          'Links the antioxidant properties of vitamin E with selenium’s role in preventing most of the same deficiency problems.'
        ]],
        ['Deficiency', [
          'Growth depression, muscular dystrophy, myocardial degeneration, neurological lesions, liver necrosis, pancreatic fibrosis.',
          'Also exudative diathesis, ceroid-pigment deposits in fat tissue, and death.'
        ]],
        ['Toxicity', ['Acute: abdominal pain, excess salivation, grating of teeth, paralysis and blindness; disturbed breathing eventually leads to death.']]
      ]
    }
  ],
  summary: [
    'Chromium: glucose tolerance factor (needs insulin); RDA M 35, F 25 µg/d; toxic as hexavalent, not trivalent.',
    'Manganese: cartilage mucopolysaccharides, mevalonic acid → squalene; RDA M 2.3, F 1.8 mg/d; miners get schizophrenia-like then Parkinson-like disease; manganism.',
    'Molybdenum: oxidases; RDA 45 µg/d; MOCOD (low uric acid, high urine sulfite); human toxicity unlikely.',
    'Selenium: glutathione peroxidase, linked to vitamin E; RDA 55 µg/d.'
  ],
  rapid: [
    ['Glucose tolerance factor', 'chromium', 47],
    ['Chromium RDA', 'males 35 µg/d; females 25 µg/d', 47],
    ['Toxic form of chromium', 'hexavalent', 47],
    ['Manganese RDA', 'males 2.3 mg/d; females 1.8 mg/d', 48],
    ['Manganese cofactor roles', 'cartilage mucopolysaccharides; mevalonic acid to squalene', 48],
    ['Perosis', 'slipped Achilles tendon in birds (manganese deficiency)', 48],
    ['Manganese dioxide dust in miners', 'schizophrenia-like, then Parkinson-like disorders', 48],
    ['Molybdenum RDA', '45 µg/d', 48],
    ['Enzymes failing in MOCOD', 'xanthine dehydrogenase and sulfite oxidase', 48],
    ['Selenium RDA', '55 µg/d', 49],
    ['Selenium enzyme', 'glutathione peroxidase', 49]
  ],
  questions: [
    ['ch03-cr-gtf', 'r', 47, 'Which ion has been designated a glucose tolerance factor?', ['Chromium', 'The book gives chromium this designation (p. 47).'], ['Manganese', 'Manganese is a cofactor in cartilage and squalene synthesis (p. 48).'], ['Selenium', 'Selenium is part of glutathione peroxidase (p. 49).'], ['Molybdenum', 'Molybdenum is part of oxidases (p. 48).']],
    ['ch03-cr-valence', 'r', 47, 'Which form of chromium causes toxicity?', ['Hexavalent compounds', 'Little toxic effect is attributed to trivalent chromium (p. 47).'], ['Trivalent compounds', 'The book says trivalent chromium has little toxic effect (p. 47).'], ['Both equally', 'The book separates hexavalent from trivalent (p. 47).'], ['Neither; chromium is not toxic', 'Hexavalent chromium has many toxic effects (p. 47).']],
    ['ch03-mn-miners', 'r', 48, 'Long exposure to which metal’s dioxide dust gives miners schizophrenia-like symptoms, then Parkinson-like disorders?', ['Manganese', 'This is the book’s manganese dioxide toxicity (p. 48).'], ['Chromium', 'Chromium toxicity causes skin, nasal and lung damage (p. 47).'], ['Selenium', 'Selenium toxicity causes abdominal pain, paralysis and blindness (p. 49).'], ['Molybdenum', 'Molybdenum toxicity in humans is not likely (p. 49).']],
    ['ch03-mo-mocod', 'u', 48, 'Why does molybdenum cofactor deficiency lower serum uric acid and raise urine sulfite?', ['Xanthine dehydrogenase and sulfite oxidase, which both use molybdenum, fail together', 'The book explains the findings this way (p. 48).'], ['Molybdenum is toxic at normal levels', 'Molybdenum toxicity in humans is not likely (p. 49).'], ['Glutathione peroxidase fails', 'Glutathione peroxidase is a selenium enzyme (p. 49).'], ['Insulin cannot act', 'Insulin is needed for chromium’s functions (p. 47).']],
    ['ch03-se-enzyme', 'r', 49, 'Selenium is an essential part of which enzyme?', ['Glutathione peroxidase', 'The book names glutathione peroxidase (p. 49).'], ['Carbonic anhydrase', 'Carbonic anhydrase is a zinc enzyme (p. 45).'], ['Cytochrome oxidase', 'Cytochrome oxidase contains copper (p. 44).'], ['Xanthine dehydrogenase', 'Xanthine dehydrogenase uses molybdenum (p. 48).']],
    ['ch03-mn-rda', 'r', 48, 'What is the manganese RDA for males?', ['2.3 mg/d', 'Males 2.3 mg/d; females 1.8 mg/d (p. 48).'], ['1.8 mg/d', '1.8 mg/d is the female manganese RDA (p. 48).'], ['35 µg/d', '35 µg/d is the male chromium RDA (p. 47).'], ['45 µg/d', '45 µg/d is the molybdenum RDA (p. 48).']],
    ['ch03-mo-toxicity', 'u', 49, 'Which statement about molybdenum toxicity in humans is correct?', ['It is not likely to occur', 'The book states this (p. 49).'], ['It causes manganism', 'Manganism is manganese toxicity (p. 48).'], ['It causes blindness', 'Blindness is a sign of acute selenium toxicity (p. 49).'], ['It causes perforation of the nasal septum', 'That is hexavalent chromium toxicity (p. 47).']],
    ['ch03-ev-cr', 'ev', 47, 'A glucose-tolerance supplement could use trivalent or hexavalent chromium. The better choice is:', ['Trivalent chromium, because chromium toxicity comes from hexavalent compounds', 'Little toxic effect is attributed to trivalent chromium (p. 47).'], ['Hexavalent chromium, because it is the glucose tolerance factor form', 'Hexavalent compounds are the toxic ones (p. 47).'], ['Either, because both are equally safe', 'Toxicity comes from the hexavalent form (p. 47).'], ['Neither, because chromium has no role in glucose use', 'Chromium is part of the glucose tolerance factor (p. 47).']]
  ]
};
