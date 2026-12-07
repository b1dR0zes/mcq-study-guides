/* 1.4 Meristematic and permanent tissues. Source: Roots slides 26–30. */
export default {
  slug: 'plant-tissues',
  number: '1.4',
  title: 'Meristematic and permanent tissues',
  pages: [26, 30],
  intro: { html: '<b>Meristematic</b> tissues keep dividing to make the plant grow. <b>Permanent</b> tissues are mature and specialized: dermal, ground and vascular.', page: 26 },
  quick: [
    {
      type: 'diagram',
      id: 'meristem-map',
      art: 'meristems',
      title: 'Meristems by position',
      page: 27,
      caption: 'Simplified shoot. Gold: apical and intercalary meristems. Dashed green: lateral meristem.',
      labels: {
        apical: '<b>Apical meristem</b>: increases height',
        inter: '<b>Intercalary meristem</b>',
        len: 'increases internode length',
        lateral: '<b>Lateral meristem</b>: increases girth'
      }
    },
    {
      type: 'flow',
      id: 'specialization',
      title: 'From apical meristem to tissue systems',
      page: 28,
      steps: [
        { title: 'Protoderm', text: 'becomes the epidermis (dermal tissue system)' },
        { title: 'Ground meristem', text: 'becomes the ground tissues: parenchyma, collenchyma, sclerenchyma (ground tissue system)' },
        { title: 'Procambium', text: 'becomes primary xylem and primary phloem (vascular tissue system)' }
      ]
    },
    {
      type: 'table',
      id: 'permanent-table',
      title: 'Permanent tissues: where and what for',
      page: 29,
      columns: [{ label: 'Tissue' }, { label: 'Location', recall: true }, { label: 'Function', recall: true }],
      rows: [
        ['Dermal', 'Periphery', 'Protects from injury; epidermis in young regions, replaced by cork in woody regions'],
        ['Ground', 'Between dermal and vascular tissues; makes up the bulk of the plant', 'Storage (parenchyma); support (collenchyma in growing fleshy regions, sclerenchyma in woody regions and around vascular tissues)'],
        ['Vascular', 'Central', 'Transports water and nutrients all through the plant']
      ]
    },
    {
      type: 'chips',
      id: 'simple-complex',
      title: 'Simple vs complex tissues',
      groups: [
        { label: 'Simple: one cell type', filled: true, chips: [{ html: 'Parenchyma' }, { html: 'Collenchyma' }, { html: 'Cork' }, { html: 'Epidermis' }] },
        { label: 'Complex: a combination of cells', chips: [{ html: 'Xylem' }, { html: 'Phloem' }] }
      ],
      notes: [{ html: 'Slide 30 lists these examples.', page: 30, muted: true }]
    },
    {
      type: 'hook',
      items: ['Primary meristems, outside in: <b>Pro</b>toderm <b>protects</b> (epidermis), <b>Ground</b> meristem fills the <b>ground</b>, <b>Procambium</b> makes the <b>pipes</b>.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Intercalary</b> meristem lengthens the <b>internode</b>; <b>lateral</b> meristem adds <b>girth</b>.', page: 27 },
        { html: 'Xylem and phloem are <b>complex</b> tissues; epidermis and cork are <b>simple</b>.', page: 30 }
      ]
    }
  ],
  full: [
    {
      id: 'tissue-types',
      title: 'Two types of tissues',
      page: 26,
      groups: [
        ['Meristematic', ['Constantly undergoing mitosis to promote growth.']],
        ['Permanent', ['Mature and specialized tissues.']]
      ]
    },
    {
      id: 'meristems',
      title: 'Meristematic tissues and specialization',
      page: [27, 28],
      groups: [
        ['By position', [['Apical meristem: increases height.', 27], ['Intercalary meristem: increases internode length.', 27], ['Lateral meristem: increases girth.', 27]]],
        ['Primary meristems and the tissues they form', [
          ['The apical meristem gives three primary meristems.', 28],
          ['Protoderm → epidermis (dermal tissue system).', 28],
          ['Ground meristem → ground tissues: parenchyma, collenchyma and sclerenchyma (ground tissue system).', 28],
          ['Procambium → primary xylem and primary phloem (vascular tissue system).', 28]
        ]]
      ]
    },
    {
      id: 'permanent',
      title: 'Permanent tissues',
      page: [29, 30],
      groups: [
        ['By location and function', [
          ['Dermal: in the periphery; protects the plant from injury. Epidermis in young regions is replaced by cork in woody regions.', 29],
          ['Ground: between the dermal and vascular tissues; makes up the bulk of the plant; storage (parenchyma) and support (collenchyma in growing fleshy regions, sclerenchyma in woody regions and around vascular tissues).', 29],
          ['Vascular: located centrally; transports water and nutrients all throughout the plant.', 29]
        ]],
        ['By composition', [['Simple: one cell type, e.g. parenchyma, collenchyma, cork, epidermis.', 30], ['Complex: a combination of cells, e.g. xylem and phloem.', 30]]]
      ]
    }
  ],
  summary: [
    'Meristematic tissue divides constantly; permanent tissue is mature and specialized.',
    'Apical → height; intercalary → internode length; lateral → girth.',
    'Protoderm → epidermis; ground meristem → parenchyma, collenchyma, sclerenchyma; procambium → primary xylem and phloem.',
    'Dermal (periphery, protection), ground (bulk, storage and support), vascular (central, transport). Simple = one cell type; complex = xylem, phloem.'
  ],
  rapid: [
    ['Meristem that increases girth', 'lateral meristem', 27],
    ['Meristem that increases internode length', 'intercalary meristem', 27],
    ['Primary meristem that becomes the epidermis', 'protoderm', 28],
    ['Primary meristem that becomes primary xylem and phloem', 'procambium', 28],
    ['Ground tissue for support in growing fleshy regions', 'collenchyma', 29],
    ['Dermal tissue that replaces epidermis in woody regions', 'cork', 29]
  ],
  questions: [
    ['bot1-tis-meri', 'r', 26, 'What defines meristematic tissue?', ['It is constantly undergoing mitosis to promote growth', 'This is the slide’s definition (slide 26).'], ['It is mature and specialized', 'That describes permanent tissue (slide 26).'], ['It is made of dead cells', 'The slide stresses constant mitosis (slide 26).'], ['It is found only in roots', 'The slide shows meristems in shoot and root (slide 27).']],
    ['bot1-tis-girth', 'r', 27, 'Which meristem increases girth?', ['Lateral meristem', 'Lateral meristem increases girth (slide 27).'], ['Apical meristem', 'Apical meristem increases height (slide 27).'], ['Intercalary meristem', 'Intercalary meristem increases internode length (slide 27).'], ['Ground meristem', 'Ground meristem forms ground tissues (slide 28).']],
    ['bot1-tis-internode', 'r', 27, 'Which meristem increases internode length?', ['Intercalary meristem', 'This is on the meristem slide (slide 27).'], ['Lateral meristem', 'Lateral meristem increases girth (slide 27).'], ['Apical meristem', 'Apical meristem increases height (slide 27).'], ['Procambium', 'Procambium forms primary xylem and phloem (slide 28).']],
    ['bot1-tis-protoderm', 'r', 28, 'The protoderm becomes which tissue?', ['Epidermis', 'Protoderm → epidermis, the dermal tissue system (slide 28).'], ['Primary xylem', 'That comes from the procambium (slide 28).'], ['Parenchyma', 'That comes from the ground meristem (slide 28).'], ['Cork', 'Cork replaces epidermis in woody regions (slide 29).']],
    ['bot1-tis-procambium', 'r', 28, 'The procambium gives rise to which tissues?', ['Primary xylem and primary phloem', 'This is the vascular tissue system (slide 28).'], ['Epidermis', 'That comes from the protoderm (slide 28).'], ['Collenchyma and sclerenchyma', 'These come from the ground meristem (slide 28).'], ['Root hairs', 'Root hairs come from trichoblasts (slide 24).']],
    ['bot1-tis-collen', 'r', 29, 'Where does collenchyma give support?', ['In growing fleshy regions', 'Sclerenchyma supports woody regions instead (slide 29).'], ['In woody regions and around vascular tissues', 'That is sclerenchyma (slide 29).'], ['In the root cap', 'The slide places collenchyma in growing fleshy regions (slide 29).'], ['Only in the epidermis', 'Collenchyma is a ground tissue (slide 29).']],
    ['bot1-tis-dermal', 'r', 29, 'In woody regions, the epidermis is replaced by what?', ['Cork', 'Dermal tissue: epidermis in young regions, cork in woody regions (slide 29).'], ['Collenchyma', 'Collenchyma is a ground tissue (slide 29).'], ['Pericycle', 'The pericycle is in the stele (slide 39).'], ['Xylem', 'Xylem is vascular tissue (slide 29).']],
    ['bot1-tis-complex', 'r', 30, 'Which is a complex tissue?', ['Xylem', 'Complex tissues combine cell types: xylem and phloem (slide 30).'], ['Parenchyma', 'Parenchyma is a simple tissue (slide 30).'], ['Epidermis', 'Epidermis is a simple tissue (slide 30).'], ['Cork', 'Cork is a simple tissue (slide 30).']],
    ['bot1-h-proto', 'ap', 28, 'A young root’s outermost single layer of cells developed from which primary meristem?', ['Protoderm', 'Protoderm becomes the epidermis (slide 28).'], ['Procambium', 'Procambium becomes primary xylem and phloem (slide 28).'], ['Ground meristem', 'Ground meristem becomes parenchyma, collenchyma and sclerenchyma (slide 28).'], ['Lateral meristem', 'Lateral meristem increases girth (slide 27).']],
    ['bot1-h-simple', 'an', 30, 'Why is the epidermis classed as a simple tissue while the xylem is a complex tissue?', ['The epidermis is one cell type; the xylem is a combination of cells', 'Simple: one cell type; complex: a combination of cells (slide 30).'], ['The epidermis is dead; the xylem is alive', 'The classes are based on cell types (slide 30).'], ['The epidermis comes from the procambium', 'The epidermis comes from the protoderm (slide 28).'], ['The xylem lies at the periphery', 'Vascular tissue is central (slide 29).']],
    ['bot1-h-trace', 'sy', 28, 'Which chain traces the origin of primary xylem correctly?', ['Apical meristem, then procambium, then primary xylem in the vascular tissue system', 'The apical meristem gives three primary meristems; procambium becomes primary xylem and phloem (slide 28).'], ['Apical meristem, then protoderm, then primary xylem', 'Protoderm becomes the epidermis (slide 28).'], ['Lateral meristem, then ground meristem, then primary xylem', 'Ground meristem gives the ground tissues (slide 28).'], ['Intercalary meristem, then cork, then primary xylem', 'Intercalary meristem lengthens internodes (slide 27).']]
  ]
};
