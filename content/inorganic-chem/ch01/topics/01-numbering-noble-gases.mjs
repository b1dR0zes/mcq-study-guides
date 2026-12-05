/* 1.1 Group numbering and the noble gases. Source: pp. 1–2. */
export default {
  slug: 'numbering-noble-gases',
  number: '1.1',
  title: 'Group numbering and the noble gases',
  pages: [1, 2],
  intro: { html: 'Elements in a group share physical and chemical traits because their outermost electron shells are alike. Three numbering systems exist; the book mixes old and new. The noble gases come first.', page: 1 },
  quick: [
    {
      type: 'diagram',
      id: 'group-map',
      art: 'groups',
      title: 'Where the families sit',
      page: 1,
      caption: 'Simplified table shape. Shaded columns have a family name in this chapter; groups 4 to 10 are covered as subgroups.',
      labels: { g1: 'Group 1: alkali metals', g2: 'Group 2: alkaline earth metals', g3: 'Group 3: lanthanides and actinides', g11: 'Group 11: coinage metals', g12: 'Group 12: volatile metals', g13: 'Group 13: boron family', g14: 'Group 14: carbon family', g15: 'Group 15: nitrogen family', g16: 'Group 16: chalcogens', g17: 'Group 17: halogens', g18: 'Group 18: noble gases' }
    },
    {
      type: 'table',
      id: 'numbering-systems',
      title: 'Three ways to number the groups',
      page: 1,
      columns: [{ label: 'System' }, { label: 'How groups are labeled', recall: true }, { label: 'Where it was common', recall: true }],
      rows: [
        ['Modern IUPAC', 'Group 1 to Group 18', 'The one used today'],
        ['CAS (Chemical Abstract Service)', 'Numeral plus A for main group elements, B for transition elements', 'United States'],
        ['Old IUPAC', 'Numeral plus A for the left of the table, B for the right', 'Europe']
      ]
    },
    {
      type: 'elements',
      id: 'noble-gas-tiles',
      title: 'Group 0 / VIIIA / 18: the inert or noble gases',
      page: 2,
      items: [
        [2, 'He', 'Helium', 'Artificial air: 80% He + 20% O<sub>2</sub>'],
        [10, 'Ne', 'Neon', 'No pharmaceutical use'],
        [18, 'Ar', 'Argon', 'Inert atmosphere in place of nitrogen'],
        [36, 'Kr', 'Krypton', 'General anesthetic property'],
        [54, 'Xe', 'Xenon', 'Diagnostic studies; general anesthetic'],
        [86, 'Rn', 'Radon', 'Radioactive; certain cancers']
      ],
      caption: 'All six are gases and do not react, because their outer orbitals are closed and stable.'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Old IUPAC and CAS both use A and B but mean different things: <b>left/right</b> of the table (old IUPAC) versus <b>main group/transition</b> (CAS).', page: 1 },
        { html: 'The numeral roughly equals the <b>highest oxidation number</b> of the group’s elements. Both old systems agree on the numbers.', page: 1 },
        { html: '“Inert” does not mean no compounds at all: xenon forms stable fluorides (difluoride, tetrafluoride, hexafluoride).', page: 2 }
      ]
    }
  ],
  full: [
    {
      id: 'numbering',
      title: 'Group numbering',
      page: 1,
      groups: [
        ['Why elements are grouped', [
          'Elements in a group show similar physical or chemical characteristics.',
          'The likeness comes from the outermost electron shells of their atoms.'
        ]],
        ['Three systems', [
          'Modern IUPAC (International Union of Pure and Applied Chemistry): Group 1 to Group 18. This is the one used today.',
          'CAS (Chemical Abstract Service) and old IUPAC: numerals (Arabic or Roman) with the letters A and B. Both agree on the numbers.',
          'The number roughly gives the highest oxidation number of the group, so it signals shared properties.',
          'Old IUPAC: A and B mark the left and right of the table. It was used mostly in Europe.',
          'CAS: A marks main group elements and B marks transition elements. It was most common in the United States.'
        ]],
        ['The book’s own system', [
          'A hybrid of old and new IUPAC: the old Roman numerals with A and B, plus the new 1–18 numbers.'
        ]]
      ]
    },
    {
      id: 'noble-gases',
      title: 'Group 0 / Group VIIIA / Group 18: the inert or noble gases',
      page: 2,
      groups: [
        ['The group', [
          'Members: helium (He, 2), neon (Ne, 10), argon (Ar, 18), krypton (Kr, 36), xenon (Xe, 54), radon (Rn, 86).',
          'All are gases and non-reactive, hence the name inert gases.',
          'Non-reactivity comes from closed outer orbitals, which make them stable.'
        ]],
        ['Helium', [
          'Part of artificial air, a mixture of 80% helium and 20% oxygen.',
          'Its low density and low solubility in blood make it useful in synthetic airs.'
        ]],
        ['Neon', ['No pharmaceutical use.']],
        ['Argon', [
          'The most widely distributed and the most abundant noble gas.',
          'Replaces nitrogen as an inert atmosphere for pharmaceuticals that oxidize easily.'
        ]],
        ['Krypton', ['Has a general anesthetic property.']],
        ['Xenon', [
          'Forms stable fluorides: difluoride, tetrafluoride and hexafluoride.',
          'Forms a crystalline sodium salt (printed “pexenate”) and a perkryptate.',
          'Used in diagnostic studies, both by inhalation and by intravenous injection.',
          'Has a general anesthetic property.'
        ], [{ type: 'booknote', id: 'pexenate-note', html: 'The book prints “sodium pexenate”. The site keeps the book’s wording, and no question tests this name.', page: 2 }]],
        ['Radon', [
          'An inert gas given off by radium salts.',
          'A radioactive element used to treat certain cancers.'
        ]]
      ]
    }
  ],
  summary: [
    'Modern IUPAC numbers groups 1–18; CAS and old IUPAC use numerals with A/B. The book uses a hybrid.',
    'CAS: A = main group, B = transition (USA). Old IUPAC: A = left, B = right (Europe).',
    'Noble gases are non-reactive because their outer orbitals are closed.',
    'He: artificial air (80:20 with O<sub>2</sub>). Ar: inert atmosphere instead of N<sub>2</sub>. Kr and Xe: general anesthetic property. Rn: from radium salts, for certain cancers.'
  ],
  rapid: [
    ['Numbering system used today', 'modern IUPAC, Group 1 to 18', 1],
    ['CAS meaning of A and B', 'A = main group elements, B = transition elements', 1],
    ['Old IUPAC meaning of A and B', 'left and right of the table', 1],
    ['The group numeral approximately indicates', 'the highest oxidation number', 1],
    ['Why noble gases do not react', 'closed outer orbitals make them stable', 2],
    ['Artificial air', '80% helium and 20% oxygen', 2],
    ['Most abundant noble gas; inert atmosphere instead of N<sub>2</sub>', 'argon', 2],
    ['Noble gases with general anesthetic property', 'krypton and xenon', 2],
    ['Noble gas with no pharmaceutical use', 'neon', 2],
    ['Noble gas given off by radium salts', 'radon', 2]
  ],
  questions: [
    ['ch01-ng-modern', 'r', 1, 'Which group-numbering system is used today?', ['Modern IUPAC, Group 1 to Group 18', 'The book says the modern IUPAC 1–18 numbering is presently used (p. 1).'], ['CAS, with numerals and A/B', 'CAS was most common in the United States before (p. 1).'], ['Old IUPAC, with numerals and A/B', 'Old IUPAC was used mostly in Europe before (p. 1).'], ['Mendeleev’s original numbering', 'The book names only modern IUPAC, CAS and old IUPAC (p. 1).']],
    ['ch01-ng-cas-ab', 'r', 1, 'In the CAS system, what do the letters A and B stand for?', ['A = main group elements, B = transition elements', 'This is the CAS meaning (p. 1).'], ['A = left of the table, B = right of the table', 'That is the old IUPAC meaning (p. 1).'], ['A = metals, B = nonmetals', 'The book does not use A and B this way (p. 1).'], ['A = gases, B = solids', 'The book does not use A and B this way (p. 1).']],
    ['ch01-ng-argon', 'r', 2, 'Which noble gas does the book name as a substitute for nitrogen to give easily oxidized pharmaceuticals an inert atmosphere?', ['Argon', 'Argon replaces nitrogen as an inert atmosphere for readily oxidizable pharmaceuticals (p. 2).'], ['Neon', 'Neon has no pharmaceutical use (p. 2).'], ['Radon', 'Radon is radioactive and used for certain cancers (p. 2).'], ['Krypton', 'Krypton is noted for a general anesthetic property (p. 2).']],
    ['ch01-ng-artificial-air', 'r', 2, 'Artificial air is a mixture of oxygen and which gas?', ['Helium, 80% with 20% oxygen', 'Helium’s low density and low blood solubility suit synthetic airs (p. 2).'], ['Argon, 80% with 20% oxygen', 'Argon is used as an inert atmosphere, not in artificial air (p. 2).'], ['Xenon, 80% with 20% oxygen', 'Xenon is used in diagnostic studies and has an anesthetic property (p. 2).'], ['Nitrogen, 80% with 20% oxygen', 'The book defines artificial air as helium with oxygen (p. 2).']]
  ]
};
