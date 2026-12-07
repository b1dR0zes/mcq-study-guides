/* 3.1 Ion classes and iron. Source: pp. 41–44. */
export default {
  slug: 'ion-classes-iron',
  number: '3.1',
  title: 'Ion classes and iron',
  pages: [41, 44],
  intro: { html: 'The chapter sorts ions into essential, trace and nonessential. Iron comes first: most body iron is in hemoproteins or in storage and transport proteins. Its deficiency gives a classic anemia.', page: 41 },
  quick: [
    {
      type: 'diagram',
      id: 'iron-path',
      art: 'iron',
      title: 'Iron in the body',
      page: 42,
      caption: 'Most iron is absorbed while duodenal contents are still acidic, so ascorbic acid is given with iron supplements.',
      labels: { absorb: 'Absorption', absorbText: 'Mostly in the duodenum', transport: 'Transport', transportText: 'Transferrin', store: 'Storage', storeText: 'Ferritin and hemosiderin, in liver, spleen and bone marrow', use: 'Hemoproteins', useText: 'Hemoglobin, myoglobin, cytochrome c, catalase, peroxidase' }
    },
    {
      type: 'table',
      id: 'ion-classes',
      title: 'Three classes of ions',
      page: 41,
      columns: [{ label: 'Class' }, { label: 'Meaning', recall: true }],
      rows: [
        ['Essential', 'Needed for normal, adequate functioning; specialized biochemical roles'],
        ['Trace', 'Needed in minute quantities, still important physiologically'],
        ['Nonessential', 'Not generally needed; some have useful drug action, some are toxic at environmental levels']
      ]
    },
    {
      type: 'table',
      id: 'iron-compounds',
      title: 'Official iron compounds',
      page: [43, 44],
      columns: [{ label: 'Compound' }, { label: 'Elemental iron or make-up', recall: true }, { label: 'Brands named', recall: true }],
      rows: [
        ['Ferrous fumarate', '33%', 'Ferrovit, Fergesol'],
        ['Ferrous gluconate', 'About 12%', 'Fergon'],
        ['Ferrous sulfate', '20%', 'United Home ferrous sulfate, Feosol, Ferglobin'],
        ['Iron dextran injection', 'Colloidal ferric hydroxide with low-molecular-weight partly hydrolyzed dextran', 'Dexferrum'],
        ['Iron sorbitex injection', 'Iron, sorbitol and citric acid complex, stabilized with dextrin and extra sorbitol', 'None named']
      ]
    },
    {
      type: 'numbers',
      id: 'iron-numbers',
      items: [
        { n: '8 mg/d', label: 'Iron RDA, males', page: 42 },
        { n: '18 mg/d', label: 'Iron RDA, females', page: 42 }
      ]
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Always base iron dosage on the amount of <b>elemental iron</b> to be given.', page: 44 },
        { html: 'Ferritin stores iron in the <b>ferric</b> form but takes it in and releases it in the <b>ferrous</b> form.', page: 42 },
        { html: 'Most iron is absorbed in the duodenum, where contents are still acidic, so ascorbic acid is given with iron supplements.', page: 42 }
      ]
    }
  ],
  full: [
    {
      id: 'ion-classes-notes',
      title: 'Essential, trace and nonessential ions',
      page: 41,
      groups: [['The three classes', [
        'Essential ions: needed for normal, adequate functioning; they have specialized biochemical functions.',
        'Trace ions: needed in minute quantities but important for physiological functioning.',
        'Nonessential ions: generally not needed, though some have beneficial drug action in the right dosage. Some may be toxic at levels found in the environment.',
        'Deficiency syndromes are common for essential and trace ions. Most are remedied with food supplements, or with medication when severe.'
      ]]]
    },
    {
      id: 'iron-forms',
      title: 'Iron in the body',
      page: 42,
      groups: [
        ['Hemoproteins', [
          'Responsible for respiration and carrying oxygen.',
          'Cytochrome c is a respiratory enzyme whose iron is held in a porphyrin (heme) ring, as ferrous or ferric iron.',
          'Catalase and peroxidase are oxidative enzymes that also contain iron.',
          'Myoglobin and hemoglobin store and/or transport oxygen. In iron-deficiency anemia, oxygen transport is reduced.'
        ]],
        ['Storage and transport proteins', [
          'Ferritin and hemosiderin store iron in the liver, spleen and bone marrow, as biological reserves.',
          'Ferritin stores iron as ferric but takes it in and releases it as ferrous.',
          'Transferrin is the major iron transport protein of plasma; it carries iron across biological membranes.'
        ]],
        ['Intake', [
          'Diet is the main source, but supplements may be needed because so little food iron is absorbed.',
          'Most absorption is in the duodenum, where contents are still acidic, so ascorbic acid is given with iron supplements (see <a href="@ch01/manganese-iron-platinum#iron">1.10 Iron</a>).',
          'RDA: males 8 mg/d; females 18 mg/d.'
        ]]
      ]
    },
    {
      id: 'iron-profile',
      title: 'Iron: sources, function, deficiency, toxicity',
      page: [42, 43],
      groups: [
        ['Sources and function', [
          ['Average to high in liver, kidney, shellfish, muscle meats, poultry, heart, egg yolk, dried legumes, cane molasses and nuts; low in milk and refined sugar.', 42],
          ['An essential part of metalloproteins such as hemoglobin, myoglobin and many oxidation-reduction enzymes.', 42]
        ]],
        ['Deficiency', [
          ['The end result is hypochromic microcytic anemia.', 42],
          ['Depending on severity: listlessness and tiredness, palpitation on exertion, sore tongue, angular stomatitis (sore mouth corners), dysphagia (difficulty swallowing) and koilonychia (spoon nails).', 42]
        ]],
        ['Toxicity', [
          ['A moderate excess above the RDA is harmless in normal people.', 43],
          ['People whose iron absorption is poorly controlled, and even some with normal intake, may develop hemochromatosis from excess tissue build-up.', 43]
        ]]
      ]
    },
    {
      id: 'iron-compounds-notes',
      title: 'Official iron compounds for iron-deficiency anemia',
      page: [43, 44],
      groups: [['Compounds', [
        ['Ferrous fumarate USP 38 / NF 33 (Ferrovit, Fergesol): 33% elemental iron.', 43],
        ['Ferrous gluconate USP 38 / NF 33 (Fergon): about 12% elemental iron.', 43],
        ['Ferrous sulfate USP 38 / NF 33 (United Home ferrous sulfate, Feosol, Ferglobin): 20% elemental iron.', 43],
        ['Iron dextran injection USP 38 / NF 33 (Dexferrum): a sterile colloidal solution of ferric hydroxide complexed with partly hydrolyzed, low-molecular-weight dextran, in water for injection.', 44],
        ['Iron sorbitex injection USP 38 / NF 33: a sterile solution of an iron–sorbitol–citric acid complex, stabilized with dextrin and excess sorbitol.', 44],
        ['Dosage of iron preparations should always be calculated from the elemental iron to be given.', 44]
      ]]]
    }
  ],
  summary: [
    'Essential = needed, specialized roles; trace = minute amounts; nonessential = not needed, some useful, some toxic.',
    'Hemoproteins (cytochrome c, catalase, peroxidase, myoglobin, hemoglobin) vs storage (ferritin, hemosiderin) and transport (transferrin).',
    'Iron RDA: M 8, F 18 mg/d. Absorbed in the acidic duodenum, so give ascorbic acid. Deficiency → hypochromic microcytic anemia; excess → hemochromatosis.',
    'Elemental iron: fumarate 33%, sulfate 20%, gluconate about 12%. Dose by elemental iron.'
  ],
  rapid: [
    ['Respiratory enzyme with iron in a heme ring', 'cytochrome c', 42],
    ['Iron storage proteins', 'ferritin and hemosiderin', 42],
    ['Major iron transport protein of plasma', 'transferrin', 42],
    ['Where most iron is absorbed', 'duodenum', 42],
    ['Given with iron supplements', 'ascorbic acid', 42],
    ['Iron RDA', 'males 8 mg/d; females 18 mg/d', 42],
    ['End result of iron deficiency', 'hypochromic microcytic anemia', 42],
    ['Iron overload in tissues', 'hemochromatosis', 43],
    ['Elemental iron in ferrous fumarate', '33%', 43],
    ['Elemental iron in ferrous gluconate', 'about 12%', 43],
    ['Elemental iron in ferrous sulfate', '20%', 43],
    ['Dexferrum', 'iron dextran injection', 44]
  ],
  questions: [
    ['ch03-fe-fumarate', 'r', 43, 'Which official iron compound has the highest elemental iron content, 33%?', ['Ferrous fumarate', 'Ferrous fumarate contains 33% elemental iron (p. 43).'], ['Ferrous sulfate', 'Ferrous sulfate contains 20% (p. 43).'], ['Ferrous gluconate', 'Ferrous gluconate contains about 12% (p. 43).'], ['Iron sorbitex', 'The book gives no percentage for iron sorbitex (p. 44).']],
    ['ch03-fe-dose', 'r', 44, 'When one iron salt is switched for another, on what should the dose be based?', ['The amount of elemental iron to be given', 'The book says iron dosage should always be based on elemental iron (p. 44).'], ['The total weight of the salt', 'The salts differ in elemental iron (12%–33%), so salt weight alone misleads (pp. 43–44).'], ['The patient’s ferritin level only', 'The book gives elemental iron as the basis (p. 44).'], ['The brand name', 'The book gives elemental iron as the basis (p. 44).']],
    ['ch03-fe-ascorbic', 'u', 42, 'Why is ascorbic acid given along with iron supplements?', ['Most iron is absorbed in the duodenum, where contents are still acidic', 'This is the book’s reason (p. 42).'], ['It turns ferrous iron into ferric iron for storage', 'Ferritin, not ascorbic acid, stores iron as ferric (p. 42).'], ['It prevents hemochromatosis', 'The book does not give this as the reason (pp. 42–43).'], ['It replaces transferrin', 'Transferrin is the plasma transport protein (p. 42).']],
    ['ch03-fe-transferrin', 'r', 42, 'Which protein is the major iron transport protein of blood plasma?', ['Transferrin', 'Transferrin carries iron across biological membranes (p. 42).'], ['Ferritin', 'Ferritin is a storage protein (p. 42).'], ['Hemosiderin', 'Hemosiderin is a storage protein (p. 42).'], ['Cytochrome c', 'Cytochrome c is a respiratory enzyme (p. 42).']],
    ['ch03-fe-anemia', 'r', 42, 'What is the characteristic end result of iron deficiency?', ['Hypochromic microcytic anemia', 'The book names this anemia (p. 42).'], ['Hemochromatosis', 'Hemochromatosis comes from iron excess (p. 43).'], ['Wilson’s disease', 'Wilson’s disease is excess copper (p. 45).'], ['Goiter', 'Goiter is the iodine-deficiency disease (p. 46).']],
    ['ch03-fe-rda', 'r', 42, 'What is the iron RDA for females?', ['18 mg/d', 'Females 18 mg/d; males 8 mg/d (p. 42).'], ['8 mg/d', '8 mg/d is the male RDA (p. 42).'], ['11 mg/d', '11 mg/d is the male zinc RDA (p. 45).'], ['150 µg/d', '150 µg/d is the iodine RDA (p. 46).']],
    ['ch03-fe-ferritin', 'r', 42, 'In what form does ferritin store iron, and in what form does it take in and release it?', ['Stores ferric; takes in and releases ferrous', 'This is the book’s description (p. 42).'], ['Stores ferrous; takes in and releases ferric', 'This reverses the book’s statement (p. 42).'], ['Stores and releases only ferric', 'Iron is incorporated and released as ferrous (p. 42).'], ['Stores iron as hemoglobin', 'Hemoglobin transports oxygen; ferritin is a storage protein (p. 42).']],
    ['ch03-ap-fumarate', 'ap', 44, 'A patient needs 66 mg of elemental iron per dose. Ferrous fumarate is 33% iron. How much ferrous fumarate supplies this?', ['200 mg', '66 ÷ 0.33 = 200 mg; dose iron by its elemental content (pp. 43-44).'], ['22 mg', 'That is 33% of 66 mg; the salt must weigh more than the iron (pp. 43-44).'], ['66 mg', 'That ignores the 33% iron content (pp. 43-44).'], ['99 mg', 'That is 66 × 1.5, not 66 ÷ 0.33 (pp. 43-44).']]
  ]
};
