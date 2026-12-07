/* 2.5 Secondary growth in woody stems. Source: Stems slides 34 (young stem in secondary growth: layer labels and bark bracket), 35–37, 39 (periderm layers chart), 41 (Tilia stem); Fruits slide 90 (what is present after 1 year and after 3 years). */
export default {
  slug: 'secondary-growth',
  number: '2.5',
  title: 'Secondary growth in woody stems',
  pages: [34, 41],
  intro: { html: 'Woody stems grow <b>wider</b> with two cambiums. The <b>vascular cambium</b> makes secondary xylem (wood) inside and secondary phloem outside. The <b>cork cambium</b> makes the periderm: cork outward, phelloderm inward.', page: [34, 39] },
  quick: [
    {
      type: 'diagram',
      id: 'young-woody',
      art: 'woodyyoung',
      title: 'A young woody stem: secondary growth begins',
      page: 34,
      caption: 'Simplified drawing based on the slide 34 figure (b. Secondary growth). Orange: phloem; blue: xylem. In each colour, the band farther from the vascular cambium is the primary tissue. Pith from Fruits slide 90 (present after 1 year in dicots).',
      labels: {
        cork: '<b>Cork</b>',
        cc: '<b>Cork cambium</b>',
        cortex: '<b>Cortex</b>: still present',
        pp: '<b>Primary phloem</b>: still present',
        sp: '<b>Secondary phloem</b>',
        vc: '<b>Vascular cambium</b>',
        sx: '<b>Secondary xylem</b>',
        px: '<b>Primary xylem</b>',
        pith: '<b>Pith</b>',
        ray: '<b>Ray</b>'
      },
      order: ['cork', 'cc', 'cortex', 'pp', 'sp', 'vc', 'sx', 'px', 'pith']
    },
    {
      type: 'diagram',
      id: 'woody-stem',
      art: 'woody',
      title: 'A three-year-old woody stem',
      page: [34, 41],
      caption: 'Simplified drawing based on the Tilia (linden) stem on slide 41, with the periderm layers from slide 39. Dashed green lines are the two cambiums. Each ring line in the wood marks one growth ring.',
      labels: {
        cork: '<b>Cork</b> (phellem): outer part of the bark',
        cc: '<b>Cork cambium</b> (phellogen)',
        pd: '<b>Phelloderm</b>',
        ph: '<b>Secondary phloem</b>',
        vc: '<b>Vascular cambium</b>: makes xylem inward, phloem outward',
        xy: '<b>Secondary xylem</b> (wood): early and late wood',
        pith: '<b>Pith</b>',
        grow: '<b>Growth ring</b>',
        ray: '<b>Vascular ray</b>'
      },
      order: ['cork', 'cc', 'pd', 'ph', 'vc', 'xy', 'pith']
    },
    {
      type: 'diagram',
      id: 'periderm-layers',
      art: 'periderm',
      title: 'Periderm layers',
      page: 39,
      caption: 'One cork cambium layer produces cells in two directions.',
      labels: {
        out: 'Outside',
        in: 'Inside',
        cork: '<b>Cork</b> (phellem)',
        cc: '<b>Cork cambium</b> (phellogen)',
        pd: '<b>Phelloderm</b>',
        arrow: 'Cork cells made outward; phelloderm cells made inward'
      },
      order: ['cork', 'cc', 'pd']
    },
    {
      type: 'table',
      id: 'periderm-table',
      title: 'The three periderm layers',
      page: [37, 39],
      columns: [{ label: 'Layer' }, { label: 'Alive?', recall: true }, { label: 'Traits', recall: true }, { label: 'Job', recall: true }],
      rows: [
        ['Cork (phellem)', 'Dead, empty cells', 'Suberized (waxy) walls; impermeable to water and gases', 'Protective outer layer'],
        ['Cork cambium (phellogen)', 'Living, meristematic', 'The meristematic layer', 'Forms the secondary periderm'],
        ['Phelloderm', 'Living parenchyma', 'Permeable to water and gases', 'Storage']
      ]
    },
    {
      type: 'table',
      id: 'after-three',
      title: 'Young vs three-year-old woody stem',
      page: 'fruits:90',
      columns: [{ label: 'Structure' }, { label: 'After 1 year', recall: true }, { label: 'After 3 years', recall: true }],
      rows: [
        ['Epidermis', 'Present', 'Absent: replaced by periderm'],
        ['Cortex', 'Present', 'Absent: replaced by periderm'],
        ['Primary phloem', 'Present', 'Absent: replaced by periderm'],
        ['Primary xylem', 'Present', 'Not listed on the slide'],
        ['Pith (if dicots)', 'Present', 'Not listed on the slide'],
        ['Cork, secondary phloem, secondary xylem, xylem ray', 'Present', 'Present']
      ],
      caption: 'Compare the two drawings above: the young stem still has cortex and primary phloem between the cork and the secondary phloem.'
    },
    {
      type: 'hook',
      items: ['Cork cambium is a two-way printer: <b>C</b>ork goes out (toward the <b>C</b>old air), phelloderm goes in.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Vascular cambium sits <b>between</b> primary xylem and primary phloem; it puts xylem <b>inside</b>.', page: [34, 35] },
        { html: 'Cork is <b>dead</b>; cork cambium and phelloderm are <b>living</b>.', page: 39 },
        { html: 'Old secondary phloem is crushed and becomes part of the <b>bark</b> or sloughs off.', page: 36 },
        { html: 'Primary vs secondary: <b>primary phloem</b> sits <b>outside</b> the secondary phloem; <b>primary xylem</b> sits <b>inside</b> the secondary xylem. The vascular cambium is between the two secondary tissues.', page: 34 },
        { html: 'On slide 34 the <b>bark</b> bracket spans the layers outside the vascular cambium (1–5 on the young stem).', page: 34 }
      ]
    }
  ],
  full: [
    {
      id: 'vascular-cambium',
      title: 'Vascular cambium, secondary xylem and secondary phloem',
      page: [34, 36],
      groups: [
        ['Vascular cambium', [['A cylindrical layer of meristematic cells (undifferentiated, actively dividing cells) located between the primary xylem and primary phloem in a stem or root.', 34]]],
        ['Secondary xylem (wood)', [['The vascular cambium produces secondary xylem (wood) on the inside of the stem; as the plant grows these cells accumulate and form the bulk of the woody stem.', 35], ['Secondary xylem conducts water and dissolved minerals from the roots to the rest of the plant.', 35]]],
        ['Secondary phloem', [['Transports the products of photosynthesis (sugars and nutrients) from the leaves to other parts of the plant (translocation).', 36], ['Older layers are gradually crushed and become part of the bark, or are sloughed off as the stem grows.', 36]]]
      ]
    },
    {
      id: 'cork-cambium',
      title: 'Cork cambium and the periderm',
      page: [37, 41],
      groups: [
        ['Periderm components', [['Cork (phellem): suberized (impregnated with suberin, a waxy substance), forming a tough, protective layer.', 37], ['Cork cambium (phellogen): the meristematic layer.', 37]]],
        ['Periderm layers chart', [
          ['Cork (phellem), outside: dead, empty cells; suberized (waxy) walls; impermeable to water and gases; protective outer layer.', 39],
          ['Cork cambium (phellogen), middle: living, meristematic cells; primary function is forming the secondary periderm.', 39],
          ['Phelloderm, inside: living parenchyma cells; permeable to water and gases; primary function is storage.', 39],
          ['Single-layer origin with dual-direction production: cork cells are produced outward, phelloderm cells inward.', 39]
        ]],
        ['Three-year-old Tilia (linden) stem', [['Labels: secondary xylem (late wood and early wood), vascular cambium, secondary phloem, bark, periderm (cork cambium and cork), vascular ray, growth ring.', 41]]]
      ]
    },
    {
      id: 'after-years',
      title: 'What stays and what goes',
      page: 'fruits:90',
      groups: [
        ['Secondary growth (lateral)', [
          ['Epidermis, cortex and primary phloem are present in primary growth and after 1 year of secondary growth, but absent after 3 years: they are replaced by periderm.', 'fruits:90'],
          ['Primary xylem and pith (in dicots) are listed for primary growth and secondary growth after 1 year.', 'fruits:90'],
          ['Cork, secondary phloem, secondary xylem and xylem ray are present after 1 year and after 3 years of secondary growth.', 'fruits:90']
        ]]
      ]
    }
  ],
  summary: [
    'Vascular cambium: meristem between primary xylem and phloem; secondary xylem (wood) inside, secondary phloem outside.',
    'Secondary xylem: water and minerals up, bulk of the woody stem. Secondary phloem: sugars (translocation); old layers crushed into bark.',
    'Periderm: cork (phellem, dead, suberized, impermeable) out; cork cambium (phellogen, living meristem) middle; phelloderm (living, storage) in.',
    'After 3 years: epidermis, cortex and primary phloem replaced by periderm.'
  ],
  rapid: [
    ['Meristem between primary xylem and primary phloem', 'vascular cambium', 34],
    ['Another name for secondary xylem', 'wood', 35],
    ['Moving sugars from the leaves to other parts', 'translocation', 36],
    ['Other name for cork', 'phellem', 37],
    ['Other name for cork cambium', 'phellogen', 37],
    ['Waxy substance in cork walls', 'suberin', 37],
    ['Living periderm layer used for storage', 'phelloderm', 39],
    ['What replaces epidermis, cortex and primary phloem after 3 years', 'periderm', 'fruits:90']
  ],
  questions: [
    ['bot2-sg-vc', 'r', 34, 'Where is the vascular cambium located?', ['Between the primary xylem and primary phloem', 'It is a cylinder of meristematic cells there (slide 34).'], ['Just under the epidermis of the leaf', 'The slide places it between primary xylem and phloem (slide 34).'], ['At the very center of the pith', 'The slide places it between primary xylem and phloem (slide 34).'], ['Outside the cork', 'Cork is the outermost layer (slide 39).']],
    ['bot2-sg-wood', 'r', 35, 'Which tissue does the vascular cambium produce on the inside of the stem?', ['Secondary xylem (wood)', 'It accumulates and forms the bulk of the woody stem (slide 35).'], ['Secondary phloem', 'Secondary phloem is made toward the outside (slide 36).'], ['Cork', 'Cork comes from the cork cambium (slide 37).'], ['Phelloderm', 'Phelloderm comes from the cork cambium (slide 39).']],
    ['bot2-sg-old-phloem', 'u', 36, 'What happens to older layers of secondary phloem?', ['They are crushed and become part of the bark or slough off', 'This is on the secondary phloem slide (slide 36).'], ['They turn into secondary xylem', 'The slide says they are crushed into bark (slide 36).'], ['They become the pith', 'The slide says they are crushed into bark (slide 36).'], ['They form growth rings in the wood', 'Growth rings are in the secondary xylem (slide 41).']],
    ['bot2-sg-cork', 'r', 39, 'Which describes cork (phellem)?', ['Dead cells with suberized walls, impermeable to water and gases', 'This is on the periderm chart (slides 37, 39).'], ['Living parenchyma used for storage', 'That is phelloderm (slide 39).'], ['Living meristematic cells that form the periderm', 'That is the cork cambium (slide 39).'], ['Hollow cells that carry water upward', 'That is xylem (slide 53).']],
    ['bot2-sg-phellogen', 'r', 37, 'What is the phellogen?', ['The cork cambium, the meristematic layer of the periderm', 'This is on the cork cambium slide (slide 37).'], ['The cork itself', 'Cork is the phellem (slide 37).'], ['The inner storage layer', 'That is the phelloderm (slide 39).'], ['The vascular cambium', 'The vascular cambium lies between xylem and phloem (slide 34).']],
    ['bot2-sg-direction', 'r', 39, 'In which directions does the cork cambium produce cells?', ['Cork outward and phelloderm inward', 'Single-layer origin with dual-direction production (slide 39).'], ['Cork inward and phelloderm outward', 'It is the other way round (slide 39).'], ['Only outward, as cork', 'It also makes phelloderm inward (slide 39).'], ['Xylem inward and phloem outward', 'That is the vascular cambium (slides 35, 36).']],
    ['bot2-sg-phelloderm', 'r', 39, 'What is the main function of the phelloderm?', ['Storage', 'It is living parenchyma, permeable to water and gases (slide 39).'], ['Protection as a waterproof outer layer', 'That is cork (slide 39).'], ['Making new periderm', 'That is the cork cambium (slide 39).'], ['Carrying water upward', 'That is xylem (slide 35).']],
    ['bot2-sg-three', 'u', 'fruits:90', 'After 3 years of secondary growth, which structures are absent because periderm replaced them?', ['Epidermis, cortex and primary phloem', 'This is on the growth table (Fruits slide 90).'], ['Secondary xylem and xylem rays', 'These are still present (Fruits slide 90).'], ['Cork and secondary phloem', 'These are still present (Fruits slide 90).'], ['Only the pith', 'The table lists epidermis, cortex and primary phloem (Fruits slide 90).']],
    ['bot2-sg-young-cortex', 'r', 34, 'In a young woody stem, which layer lies between the cork cambium and the primary phloem?', ['Cortex', 'From the outside in: cork, cork cambium, cortex, primary phloem (slide 34).'], ['Secondary xylem', 'Secondary xylem is inside the vascular cambium (slide 34).'], ['Pith', 'Pith is at the centre (Fruits slide 90).'], ['Vascular cambium', 'The vascular cambium lies between secondary phloem and secondary xylem (slide 34).']],
    ['bot2-sg-young-px', 'r', 34, 'In a young woody stem, where is the primary xylem relative to the secondary xylem?', ['Inside it, toward the centre', 'Going inward: secondary xylem, then primary xylem (slide 34).'], ['Outside it, next to the vascular cambium', 'Secondary xylem is next to the vascular cambium (slide 34).'], ['Outside the cork', 'Cork is the outermost layer (slide 34).'], ['Between the secondary phloem and the vascular cambium', 'Nothing lies there: secondary phloem touches the vascular cambium from outside (slide 34).']],
    ['bot2-sg-tilia', 'r', 41, 'On the Tilia stem, which two parts make up the secondary xylem label?', ['Early wood and late wood', 'Both sit under the secondary xylem bracket (slide 41).'], ['Cork and cork cambium', 'These make up the periderm (slide 41).'], ['Bark and vascular ray', 'These are separate labels (slide 41).'], ['Pith and cortex', 'These are not under the secondary xylem bracket (slide 41).']],
    ['bot2-h-periderm', 'an', 'fruits:90', 'The epidermis, cortex and primary phloem of a woody stem are present after 1 year of secondary growth but absent after 3 years. Why?', ['They have been replaced by periderm', 'Stated in the growth table (Fruits slide 90).'], ['They turned into secondary xylem', 'Secondary xylem comes from the vascular cambium (slide 35).'], ['They became the pith', 'The pith is at the centre (Fruits slide 90).'], ['They were crushed into growth rings', 'Growth rings are in the secondary xylem (slide 41).']],
    ['bot2-h-ev-cork', 'ev', 39, 'A student claims cork cells are living and permeable, which makes them the stem’s storage layer. Evaluate:', ['Incorrect: cork cells are dead, suberized and impermeable; the living, permeable storage layer is the phelloderm', 'Periderm layers (slide 39).'], ['Correct: cork is living parenchyma for storage', 'That describes the phelloderm (slide 39).'], ['Incorrect: cork is the meristematic layer', 'The cork cambium is the meristematic layer (slide 39).'], ['Incorrect: cork cells are living but impermeable', 'Cork cells are dead (slide 39).']]
  ]
};
