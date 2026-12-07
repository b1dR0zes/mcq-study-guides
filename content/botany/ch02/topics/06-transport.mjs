/* 2.6 Moving water and sugar. Source: Stems slides 45 and 48 (cohesion-tension), 50 (pressure flow), 53 (xylem vs phloem chart). */
export default {
  slug: 'transport',
  number: '2.6',
  title: 'Moving water and sugar',
  pages: [45, 53],
  intro: { html: 'Water rises in the xylem because leaves <b>pull</b> it (cohesion-tension). Sugar moves in the phloem because water <b>pushes</b> it from sources to sinks (pressure flow).', page: [45, 50] },
  quick: [
    {
      type: 'diagram',
      id: 'cohesion-tension',
      art: 'cohesion',
      title: 'Cohesion-tension theory',
      page: [45, 48],
      caption: 'Simplified drawing. Blue beads: a continuous column of water in the xylem.',
      labels: {
        trans: '<b>Transpiration</b>: water leaves the leaf into the air',
        tension: '<b>Tension</b> pulls water from roots to leaves',
        coh: '<b>Cohesion</b>: hydrogen bonds hold water molecules together',
        adh: '<b>Adhesion</b>: water sticks to the xylem elements',
        root: 'Water enters at the <b>roots</b>'
      }
    },
    {
      type: 'diagram',
      id: 'pressure-flow',
      art: 'pressure',
      title: 'Pressure flow theory',
      page: 50,
      caption: 'Simplified drawing. Gold arrows: sugar. Blue arrows: water. Phloem sap moves under positive pressure from source to sink.',
      labels: {
        xy: '<b>Xylem</b>',
        ph: '<b>Phloem</b>',
        src: '<b>Source</b>',
        sink: '<b>Sink</b>',
        s1: '<b>1</b> Sugar loaded in',
        s4: '<b>4</b> Sugar unloaded',
        s2: '<b>2</b> Water follows sugar in; pressure rises',
        s3: '<b>3</b> Pressure pushes sap through the phloem'
      }
    },
    {
      type: 'flow',
      id: 'pressure-steps',
      title: 'Pressure flow in four steps',
      page: 50,
      steps: [
        { title: 'Load', text: 'Sugars are actively transported from source cells into sieve tube elements (companion cells load and unload sugar).' },
        { title: 'Water in', text: 'The high sugar concentration makes water diffuse into the sieve tubes, raising the water pressure.' },
        { title: 'Flow', text: 'The pressure makes the sap (sugar and water) flow through the phloem.' },
        { title: 'Unload', text: 'Sugars move out into sink cells; water diffuses into the xylem, lowering the pressure in the phloem.' }
      ]
    },
    {
      type: 'table',
      id: 'xp-move',
      title: 'Xylem vs phloem transport',
      page: 53,
      columns: [{ label: 'Point' }, { label: 'Xylem', recall: true }, { label: 'Phloem', recall: true }],
      rows: [
        ['Carries', 'Water and minerals', 'Food as sugars; also amino acids, mRNA and hormones'],
        ['Flow', 'One-way (upward)', 'Two-way'],
        ['How', 'Bulk flow due to negative pressure', 'Osmosis / turgor pressure'],
        ['Cells', 'Hollow, dead; no end walls', 'Live cells with no nucleus; perforated end walls'],
        ['Position', 'Center of the vascular bundle', 'Outside edge of the vascular bundle'],
        ['Extra', 'Rich in lignin, which supports the plant', 'Also moves amino acids, mRNA and hormones']
      ]
    },
    {
      type: 'hook',
      items: ['Xylem is <b>pulled</b> (negative pressure, tension). Phloem is <b>pushed</b> (positive pressure, turgor).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: '<b>Cohesion</b> = water to water. <b>Adhesion</b> = water to xylem walls.', page: 45 },
        { html: 'Phloem sap moves under <b>positive</b> pressure; xylem moves by <b>negative</b> pressure.', page: [50, 53] },
        { html: 'In step 4, water leaves the phloem <b>into the xylem</b>.', page: 50 }
      ]
    }
  ],
  full: [
    {
      id: 'cohesion',
      title: 'Cohesion-tension theory',
      page: [45, 48],
      groups: [
        ['How water rises', [
          ['As leaves transpire water, a tension is created that pulls water from the roots to the leaves.', 45],
          ['Cohesion: hydrogen bonds among water molecules resist rupturing, so water is pulled upward as a continuous fluid column.', 45],
          ['Water also adheres to the xylem elements, a process called adhesion.', 45],
          ['During transpiration hydrogen bonds break and water molecules diffuse into the air.', 45],
          ['The same points are repeated with a second figure.', 48]
        ]]
      ]
    },
    {
      id: 'pressure',
      title: 'Pressure flow theory',
      page: 50,
      groups: [
        ['Source to sink', [
          'Phloem sap moves under positive pressure from sources to sinks.',
          'Step 1: sugars are actively transported from source cells into sieve tube elements; companion cells load and unload sugar into the sieve element.',
          'Step 2: because of the high sugar concentration in the phloem, water diffuses into the sieve tube elements, raising the water pressure.',
          'Step 3: the pressure causes the sap (sugar and water) to flow through the phloem.',
          'Step 4: sugars are transported out of the phloem into sink cells; water diffuses into the xylem, reducing the water pressure in the phloem.'
        ]]
      ]
    },
    {
      id: 'xylem-phloem',
      title: 'Xylem and phloem: the plant vascular system',
      page: 53,
      groups: [
        ['Xylem', ['Transports water and minerals; one-way (upward) flow.', 'Transport is bulk flow due to negative pressure.', 'Hollow dead cells with no end walls.', 'Forms the center of the vascular bundle; rich in lignin, which supports the plant.']],
        ['Phloem', ['Transports food in the form of sugars; two-way flow.', 'Transport is by osmosis / turgor pressure.', 'Live cells with no nucleus; perforated end walls.', 'Outside edge of the vascular bundle; also transports amino acids, mRNA and hormones.']]
      ]
    }
  ],
  summary: [
    'Cohesion-tension: transpiration creates tension that pulls a continuous water column up the xylem; cohesion (water to water) and adhesion (water to xylem).',
    'Pressure flow: sugar loaded at the source, water follows, pressure pushes sap through the phloem, sugar unloaded at the sink, water returns to the xylem.',
    'Xylem: water and minerals, one-way up, negative pressure, dead hollow cells, center of bundle. Phloem: sugars and more, two-way, turgor pressure, live cells without nucleus, outer edge.'
  ],
  rapid: [
    ['Force created by transpiration that pulls water up', 'tension', 45],
    ['Bonds that resist rupturing in the water column', 'hydrogen bonds (cohesion)', 45],
    ['Water sticking to xylem elements', 'adhesion', 45],
    ['Phloem sap moves from these to these', 'sources to sinks', 50],
    ['Cells that load and unload sugar into sieve elements', 'companion cells', 50],
    ['Where water goes at the sink end', 'into the xylem', 50],
    ['Three things phloem moves besides sugar', 'amino acids, mRNA, hormones', 53]
  ],
  questions: [
    ['bot2-tr-tension', 'r', 45, 'According to the cohesion-tension theory, what pulls water from the roots to the leaves?', ['Tension created as leaves transpire water', 'This is on the theory slide (slides 45, 48).'], ['Positive pressure from sugar loading', 'That is pressure flow in the phloem (slide 50).'], ['Active pumping by companion cells', 'Companion cells load sugar (slide 50).'], ['Root hairs squeezing the soil', 'The slide gives tension from transpiration (slide 45).']],
    ['bot2-tr-cohesion', 'r', 45, 'What is cohesion in this theory?', ['Hydrogen bonds among water molecules resisting rupture', 'So water is pulled as a continuous column (slide 45).'], ['Water sticking to the xylem elements', 'That is adhesion (slide 45).'], ['Sugar moving into sieve tubes', 'That is step 1 of pressure flow (slide 50).'], ['Water escaping into the air', 'That is transpiration (slide 45).']],
    ['bot2-tr-adhesion', 'r', 45, 'What is adhesion?', ['Water adhering to the xylem elements', 'This is on the theory slide (slide 45).'], ['Water molecules bonding to each other', 'That is cohesion (slide 45).'], ['Sugar sticking to companion cells', 'The slide defines adhesion with xylem (slide 45).'], ['Cork cells sticking together', 'The slide defines adhesion with xylem (slide 45).']],
    ['bot2-tr-source', 'r', 50, 'In the pressure flow theory, phloem sap moves under what kind of pressure, and in which direction?', ['Positive pressure, from sources to sinks', 'This is the slide’s heading (slide 50).'], ['Negative pressure, from roots to leaves', 'That describes xylem (slide 53).'], ['Positive pressure, from sinks to sources', 'It goes from sources to sinks (slide 50).'], ['No pressure; it diffuses evenly', 'The slide says positive pressure (slide 50).']],
    ['bot2-tr-step1', 'u', 50, 'What happens in step 1 of pressure flow?', ['Sugars are actively transported from source cells into sieve tube elements', 'Companion cells load the sugar (slide 50).'], ['Water diffuses into the xylem', 'That happens in step 4 (slide 50).'], ['Sap flows through the phloem', 'That is step 3 (slide 50).'], ['Sugars move into sink cells', 'That is step 4 (slide 50).']],
    ['bot2-tr-step2', 'u', 50, 'Why does water diffuse into the sieve tube elements?', ['The sugar concentration in the phloem is high', 'This raises the water pressure (slide 50).'], ['The xylem is under positive pressure', 'The slide gives high sugar concentration (slide 50).'], ['Sieve tubes have no end walls', 'Phloem has perforated end walls (slide 53).'], ['Transpiration pulls it in', 'The slide gives high sugar concentration (slide 50).']],
    ['bot2-tr-step4', 'r', 50, 'At the sink, where does the water from the phloem go?', ['It diffuses into the xylem', 'This lowers the pressure in the phloem (slide 50).'], ['It evaporates from the sink cells', 'The slide sends it into the xylem (slide 50).'], ['It stays in the sieve tubes', 'The slide sends it into the xylem (slide 50).'], ['It is stored in the cork', 'The slide sends it into the xylem (slide 50).']],
    ['bot2-tr-turgor', 'u', 53, 'What drives transport in the phloem?', ['Osmosis / turgor pressure', 'This is on the xylem and phloem chart (slide 53).'], ['Bulk flow due to negative pressure', 'That is xylem (slide 53).'], ['Capillary action in hollow dead cells', 'Phloem cells are alive (slide 53).'], ['Gravity', 'The chart gives osmosis / turgor pressure (slide 53).']],
    ['bot2-tr-extra', 'r', 53, 'Besides sugars, what else does phloem transport?', ['Amino acids, mRNA and hormones', 'This is on the chart (slide 53).'], ['Minerals only', 'Xylem carries water and minerals (slide 53).'], ['Lignin', 'Lignin is in xylem walls (slide 53).'], ['Nothing else', 'The chart lists amino acids, mRNA and hormones (slide 53).']],
    ['bot2-tr-center', 'r', 53, 'Which tissue forms the center of the vascular bundle?', ['Xylem', 'Phloem sits at the outside edge (slide 53).'], ['Phloem', 'Phloem is at the outside edge (slide 53).'], ['Cork', 'The chart compares xylem and phloem (slide 53).'], ['Companion cells', 'The chart says xylem forms the center (slide 53).']],
    ['bot2-h-load', 'an', 50, 'If companion cells at a source stopped loading sugar into the sieve tube elements, what would follow?', ['Less water would diffuse in, pressure would fall, and phloem sap flow would slow', 'Pressure flow steps 1–3 depend on sugar loading (slide 50).'], ['Water would rush into the sieve tubes and flow would speed up', 'Water follows the high sugar concentration (slide 50).'], ['The xylem would begin carrying sugar instead', 'The xylem carries water and minerals (slide 53).'], ['Transpiration would stop at once', 'Transpiration drives xylem flow (slide 45).']],
    ['bot2-h-ev-flow', 'ev', 53, 'A reviewer writes: “Xylem sap moves under positive pressure from sources to sinks.” The best judgment is:', ['Incorrect: that describes phloem; xylem flow is bulk flow due to negative pressure (tension)', 'Phloem: positive pressure, sources to sinks; xylem: negative pressure (slides 45, 50, 53).'], ['Correct for both xylem and phloem', 'The two differ (slide 53).'], ['Incorrect: xylem sap moves two ways', 'Xylem flow is one-way (slide 53).'], ['Incorrect: xylem moves by turgor pressure in living cells', 'Xylem cells are hollow and dead (slide 53).']]
  ]
};
