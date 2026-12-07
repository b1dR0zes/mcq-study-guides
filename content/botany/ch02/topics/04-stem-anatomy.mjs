/* 2.4 Stem anatomy. Source: Stems slides 24–33 (slide 30 xylem vs phloem cell chart; slides 31–32 cell drawings). */
export default {
  slug: 'stem-anatomy',
  number: '2.4',
  title: 'Stem anatomy: tissues, xylem and phloem',
  pages: [24, 33],
  intro: { html: 'A stem has an <b>epidermis</b>, ground tissue (<b>cortex</b> and <b>pith</b>) and <b>vascular bundles</b> of xylem and phloem. Eudicots keep their bundles in a <b>ring</b>; monocots <b>scatter</b> them.', page: [24, 29] },
  quick: [
    {
      type: 'diagram',
      id: 'stem-cross',
      art: 'stemcs',
      title: 'Eudicot vs monocot stem',
      page: [24, 29],
      caption: 'Simplified cross-sections. Each bundle: orange phloem toward the outside, blue xylem toward the inside.',
      labels: {
        eu: '<b>Eudicot stem</b> (buttercup)',
        ring: 'Bundles form a <b>ring</b> that splits ground tissue into cortex and pith',
        pith: '<b>Pith</b>',
        cortex: '<b>Cortex</b>',
        mono: '<b>Monocot stem</b> (corn)',
        sc: 'Bundles <b>scattered</b>; ground tissue not split into pith and cortex'
      },
      order: ['cortex', 'ring', 'pith'],
      orderTitle: 'Eudicot stem',
      orderNames: { ring: 'Ring of bundles' }
    },
    {
      type: 'diagram',
      id: 'herb-stem',
      art: 'herbstem',
      title: 'Inside a non-woody eudicot stem',
      page: 25,
      caption: 'Simplified drawing based on the slide 25 eudicot cross-section: primary tissues only, with no cork and no wood. Purple caps: sclerenchyma (fiber cells); orange: phloem; blue: xylem.',
      labels: {
        epi: '<b>Epidermis</b> (dermal tissue)',
        cortex: '<b>Cortex</b>: ground tissue toward the outside',
        fib: '<b>Sclerenchyma</b> (fiber cells)',
        phl: '<b>Phloem</b>',
        xyl: '<b>Xylem</b>',
        pith: '<b>Pith</b>: ground tissue toward the inside',
        bundle: '<b>Vascular bundle</b>',
        ground: 'Ground tissue connecting pith to cortex'
      },
      order: ['epi', 'cortex', 'fib', 'phl', 'xyl', 'pith']
    },
    {
      type: 'diagram',
      id: 'bundle-zoom',
      art: 'bundle',
      title: 'One vascular bundle, close up',
      page: [28, 29],
      caption: 'Simplified drawing based on the slides’ bundle labels.',
      labels: {
        fib: '<b>Fibers</b> (sclerenchyma)',
        phl: '<b>Phloem</b>',
        ves: '<b>Vessel</b> (xylem)',
        tra: '<b>Tracheids</b> (xylem)',
        par: '<b>Parenchyma</b> around the bundle'
      }
    },
    {
      type: 'table',
      id: 'cell-table',
      title: 'Xylem and phloem cells: alive or dead?',
      page: 30,
      columns: [{ label: 'Cell' }, { label: 'Tissue' }, { label: 'State', recall: true }, { label: 'Job', recall: true }],
      rows: [
        ['Vessels and tracheids', 'Xylem', 'Dead', 'Vertical water and mineral transport'],
        ['Xylem fibers', 'Xylem', 'Dead', 'Structural support'],
        ['Xylem parenchyma', 'Xylem', 'Alive', 'Storage and lateral transport'],
        ['Sieve tube elements', 'Phloem', 'Alive, but lack a nucleus', 'Vertical sugar and nutrient transport'],
        ['Companion cells', 'Phloem', 'Alive', 'Metabolic support for sieve tubes'],
        ['Phloem parenchyma', 'Phloem', 'Alive', 'Storage and lateral transport'],
        ['Phloem fibers', 'Phloem', 'Dead', 'Structural support']
      ]
    },
    {
      type: 'table',
      id: 'xp-table',
      title: 'Xylem vs phloem',
      page: [32, 53],
      columns: [{ label: 'Point' }, { label: 'Xylem', recall: true }, { label: 'Phloem', recall: true }],
      rows: [
        ['Carries', 'Water and minerals', 'Food as sugars; also amino acids, mRNA and hormones'],
        ['Direction', 'One-way (upward)', 'Two-way'],
        ['Driving force', 'Bulk flow from negative pressure', 'Osmosis / turgor pressure'],
        ['Cells', 'Hollow, dead; no end walls', 'Live cells with no nucleus; perforated end walls'],
        ['Wall', 'Thick, made of lignin; rich in lignin, which supports the plant', 'Thick, made of cellulose'],
        ['Place in the bundle', 'Center', 'Outside edge']
      ]
    },
    {
      type: 'hook',
      items: ['Xylem is a dead, one-way <b>pipe</b>; phloem is a living, two-way <b>delivery</b> service.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Sieve tube elements are <b>alive</b> but <b>lack a nucleus</b>; companion cells keep them running.', page: 30 },
        { html: 'Xylem has <b>no end walls</b>; phloem has <b>perforated end walls</b> (sieve plates).', page: [31, 32] },
        { html: 'Monocot stem: ground tissue is <b>not</b> split into pith and cortex.', page: 24 }
      ]
    }
  ],
  full: [
    {
      id: 'ground-tissues',
      title: 'Epidermis, cortex and pith',
      page: [24, 27],
      groups: [
        ['Figure (slides 24, 25, 33)', [
          ['Eudicot stem: vascular bundles form a ring. Ground tissue toward the inside is the pith; toward the outside is the cortex.', 24],
          ['Monocot stem: vascular bundles are scattered, and the ground tissue is not partitioned into pith and cortex.', 24],
          ['Labels: epidermis, cortex, pith, vascular bundle, sclerenchyma (fiber cells), phloem, xylem, and ground tissue connecting pith to cortex. Color key: dermal, ground, vascular.', 25]
        ]],
        ['Old dicot stem', [['Micrographs of an old dicot stem (manzanita) point out sclerenchyma fiber cells.', [26, 27]]]]
      ]
    },
    {
      id: 'bundles',
      title: 'Vascular bundles',
      page: [28, 29],
      groups: [
        ['Eudicot (buttercup)', [['All the vascular bundles of a typical eudicot stem are arranged in a characteristic ring that divides the ground tissue into cortex and pith.', 28], ['In buttercup and many other plants, the stem becomes hollow with age as cells in its center die.', 28], ['Bundle labels: fibers (sclerenchyma), phloem, xylem (vessel and tracheid), parenchyma.', 28]]],
        ['Monocot (corn)', [['The vascular bundles of monocot stems are dispersed throughout the ground tissue.', 29], ['Bundle labels: epidermis, fibers (sclerenchyma), phloem, vessel and tracheid (xylem), parenchyma.', 29]]]
      ]
    },
    {
      id: 'xylem-phloem-cells',
      title: 'Xylem and phloem cells',
      page: [30, 32],
      groups: [
        ['Xylem tissue', [['Vessels and tracheids: dead; vertical water and mineral transport.', 30], ['Xylem fibers: dead; structural support.', 30], ['Xylem parenchyma: alive; storage and lateral transport.', 30]]],
        ['Phloem tissue', [['Sieve tube elements: alive but lack a nucleus; vertical sugar and nutrient transport.', 30], ['Companion cells: alive; metabolic support for sieve tubes.', 30], ['Phloem parenchyma: alive; storage and lateral transport.', 30], ['Phloem fibers: dead; structural support.', 30]]],
        ['Cell drawings', [['Xylem: vessel member with perforation plates, tracheids, fibre.', 31], ['Phloem: sieve element with sieve plate and sieve areas, companion cell, fibre.', 31]]],
        ['Comparison', [['Xylem: minerals and water; one-way flow of sap; thick cell wall made of lignin; no end walls between cells.', 32], ['Phloem: water and food; two-way flow of sap; cells with end walls and perforations; thick cell wall made of cellulose.', 32]]]
      ]
    },
    {
      id: 'pith',
      title: 'Pith',
      page: 33,
      groups: [['Pith', ['The pith slide repeats the eudicot and monocot stem figure, labelling the pith: the ground tissue toward the inside of a eudicot stem.']]]
    }
  ],
  summary: [
    'Eudicot stem: bundles in a ring; ground tissue split into cortex (outside) and pith (inside). Monocot (corn): bundles scattered, no pith/cortex split.',
    'Bundle: fibers (sclerenchyma), phloem, xylem (vessels, tracheids), parenchyma.',
    'Dead: vessels, tracheids, xylem and phloem fibers. Alive: parenchyma, companion cells, sieve tube elements (no nucleus).',
    'Xylem: water and minerals, one-way up, lignin, no end walls. Phloem: sugars, two-way, perforated end walls, cellulose.'
  ],
  rapid: [
    ['Stem with bundles in a ring', 'eudicot stem', [24, 28]],
    ['Stem with scattered bundles', 'monocot stem (corn)', [24, 29]],
    ['Ground tissue inside the eudicot ring', 'pith', 24],
    ['Living phloem cells with no nucleus', 'sieve tube elements', 30],
    ['Cells giving metabolic support to sieve tubes', 'companion cells', 30],
    ['Xylem cells that are alive', 'xylem parenchyma', 30],
    ['Wall material of xylem in the slide 32 chart', 'lignin', 32]
  ],
  questions: [
    ['bot2-an-ring', 'u', 24, 'How are vascular bundles arranged in a typical eudicot stem?', ['In a ring', 'The ring splits ground tissue into cortex and pith (slides 24, 28).'], ['Scattered throughout the ground tissue', 'That is the monocot stem (slide 29).'], ['As a central cross', 'That is the dicot root xylem (Roots slide 41).'], ['Only in the cortex', 'They form a ring between cortex and pith (slide 24).']],
    ['bot2-an-mono', 'r', 24, 'What is true of the ground tissue in a monocot stem?', ['It is not partitioned into pith and cortex', 'Bundles are scattered through it (slide 24).'], ['It forms a large pith only', 'The slide says it is not partitioned (slide 24).'], ['It is replaced by cork', 'The slide says it is not partitioned (slide 24).'], ['It forms a ring of bundles', 'A ring is the eudicot pattern (slide 24).']],
    ['bot2-an-herb-order', 'r', 25, 'In a herbaceous eudicot stem, going from the outside in, which order is correct?', ['Epidermis, cortex, vascular bundles, pith', 'Cortex is ground tissue toward the outside; pith toward the inside (slide 25).'], ['Epidermis, pith, vascular bundles, cortex', 'Pith is toward the inside (slide 25).'], ['Cortex, epidermis, pith, vascular bundles', 'Epidermis is the outer dermal tissue (slide 25).'], ['Cork, cortex, wood, pith', 'Cork and wood come with secondary growth (slides 34, 41).']],
    ['bot2-an-pith', 'r', 24, 'In a eudicot stem, what is the ground tissue toward the inside called?', ['Pith', 'Inside is pith; outside is cortex (slide 24).'], ['Cortex', 'Cortex is the ground tissue toward the outside (slide 24).'], ['Epidermis', 'Epidermis is dermal tissue (slide 25).'], ['Periderm', 'Periderm forms in secondary growth (slide 37).']],
    ['bot2-an-hollow', 'u', 28, 'Why does a buttercup stem become hollow with age?', ['Cells in its center die', 'This is in the buttercup caption (slide 28).'], ['The xylem dissolves', 'The caption says center cells die (slide 28).'], ['Its bundles move outward', 'The caption says center cells die (slide 28).'], ['It loses its epidermis', 'The caption says center cells die (slide 28).']],
    ['bot2-an-sieve', 'u', 30, 'Which statement about sieve tube elements is correct?', ['They are alive but lack a nucleus', 'This is on the xylem vs phloem chart (slide 30).'], ['They are dead at maturity', 'The chart marks them alive (slide 30).'], ['They carry water upward only', 'That is xylem vessels and tracheids (slide 30).'], ['They give structural support only', 'Fibers give structural support (slide 30).']],
    ['bot2-an-companion', 'r', 30, 'What do companion cells do?', ['Give metabolic support to sieve tubes', 'This is on the chart (slide 30).'], ['Carry water and minerals', 'Vessels and tracheids do that (slide 30).'], ['Form cork', 'Cork cambium forms cork (slide 37).'], ['Store starch in the root cortex', 'That is amyloplasts (Roots slide 34).']],
    ['bot2-an-dead', 'r', 30, 'Which xylem cells are alive?', ['Xylem parenchyma', 'They store and move materials sideways (slide 30).'], ['Vessels', 'Vessels are dead (slide 30).'], ['Tracheids', 'Tracheids are dead (slide 30).'], ['Xylem fibers', 'Xylem fibers are dead (slide 30).']],
    ['bot2-an-flow', 'u', 53, 'How does the direction of flow differ between xylem and phloem?', ['Xylem is one-way (upward); phloem is two-way', 'This is on the comparison slides (slides 32, 53).'], ['Both are one-way upward', 'Phloem is two-way (slide 53).'], ['Xylem is two-way; phloem is one-way', 'It is the other way round (slide 53).'], ['Both are two-way', 'Xylem is one-way (slide 53).']],
    ['bot2-an-endwalls', 'r', 32, 'Which tissue has cells with end walls and perforations?', ['Phloem', 'Phloem cells have end walls with perforations (slide 32).'], ['Xylem', 'Xylem cells have no end walls between them (slide 32).'], ['Cork', 'The slide compares xylem and phloem (slide 32).'], ['Epidermis', 'The slide compares xylem and phloem (slide 32).']],
    ['bot2-h-mono', 'an', 24, 'A stem cross-section shows scattered vascular bundles and ground tissue not divided into pith and cortex. What can be concluded?', ['It is a monocot stem', 'Monocot stem: scattered bundles; ground tissue not partitioned (slide 24).'], ['It is a eudicot stem', 'Eudicot bundles form a ring that splits cortex and pith (slide 24).'], ['It is a hollow buttercup stem', 'Buttercup is a eudicot with a ring (slide 28).'], ['It is a woody stem with growth rings', 'Growth rings come from secondary growth (slide 41).']],
    ['bot2-h-xp', 'an', 32, 'Which contrast between xylem and phloem is correct?', ['Xylem: one-way flow, lignin walls, no end walls; phloem: two-way flow, cellulose walls, end walls with perforations', 'Comparison slide (slide 32).'], ['Xylem: two-way flow; phloem: one-way flow', 'Xylem flow is one-way; phloem two-way (slide 32).'], ['Xylem carries food; phloem carries minerals', 'Xylem: minerals and water; phloem: water and food (slide 32).'], ['Xylem walls are cellulose; phloem walls are lignin', 'Xylem walls are lignin; phloem walls cellulose (slide 32).']],
    ['bot2-h-ev-sieve', 'ev', 30, 'A student writes that sieve tube elements are dead cells, like vessels. The best judgment is:', ['Incorrect: sieve tube elements are alive but lack a nucleus; vessels are dead', 'Cell table (slide 30).'], ['Correct: all conducting cells are dead', 'Sieve tube elements are alive (slide 30).'], ['Incorrect: sieve tube elements are alive and have a large nucleus', 'They lack a nucleus (slide 30).'], ['Incorrect: vessels are alive and sieve tubes are dead', 'Vessels are dead; sieve tubes alive (slide 30).']]
  ]
};
