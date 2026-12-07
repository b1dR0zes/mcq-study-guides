/* 1.5 Internal anatomy of roots. Source: Roots slides 32–42. */
export default {
  slug: 'root-anatomy',
  number: '1.5',
  title: 'Inside the root: epidermis to stele',
  pages: [32, 42],
  intro: { html: 'From the outside in, a root has the <b>epidermis</b>, the <b>cortex</b> (ending in the <b>endodermis</b>), and the central <b>vascular cylinder</b> or stele, wrapped by the <b>pericycle</b>.', page: [32, 39] },
  quick: [
    {
      type: 'diagram',
      id: 'root-cross',
      art: 'rootcs',
      title: 'Root cross-section (dicot)',
      page: [32, 41],
      caption: 'Simplified drawing. Blue: xylem in a cross shape. Orange: phloem between the arms. Thick brown ring: endodermis.',
      labels: {
        hair: '<b>Root hair</b>',
        epi: '<b>Epidermis</b>: one cell thick, thin walls',
        cortex: '<b>Cortex</b>: loose, thin-walled parenchyma',
        endo: '<b>Endodermis</b>: selective barrier, Casparian strip',
        peri: '<b>Pericycle</b>: forms lateral roots',
        xylem: '<b>Xylem</b>: cross or star (“eustele”)',
        phloem: '<b>Phloem</b>: between the xylem arms'
      },
      order: ['epi', 'cortex', 'endo', 'peri', ['xylem', 'phloem']],
      orderNames: { phloem: 'phloem' }
    },
    {
      type: 'diagram',
      id: 'water-routes',
      art: 'routes',
      title: 'Two routes from root hair to xylem',
      page: [34, 38],
      caption: 'Simplified row of cells. Dashed blue: through cell walls. Solid blue: through the cells. Black bars: the Casparian strip.',
      labels: {
        apo: '<b>Apoplastic route</b>: through cell walls',
        strip: '<b>Casparian strip</b> blocks it here',
        epi: 'Epidermis',
        cortex: 'Cortex',
        endo: 'Endodermis',
        peri: 'Pericycle',
        xylem: 'Xylem vessel',
        sym: '<b>Symplastic route</b>: through the cells. At the endodermis, everything must cross a plasma membrane.'
      },
      order: ['epi', 'cortex', 'endo', 'peri', 'xylem']
    },
    {
      type: 'diagram',
      id: 'mono-di-root',
      art: 'rootmd',
      title: 'Dicot vs monocot root',
      page: [41, 42],
      caption: 'Simplified cross-sections, not to scale.',
      labels: {
        dicot: '<b>Dicot root</b>',
        dx: 'Xylem forms a central cross or star',
        mono: '<b>Monocot root</b>',
        mp: 'Xylem and phloem alternate in a ring around a central <b>pith</b>'
      }
    },
    {
      type: 'table',
      id: 'layers-table',
      title: 'Each layer at a glance',
      page: [32, 39],
      columns: [{ label: 'Layer' }, { label: 'Cells', recall: true }, { label: 'Job', recall: true }],
      rows: [
        ['Epidermis', 'Outermost; one cell thick; rectangular, packed, thin walls; trichoblasts', 'Thin barrier: efficient absorption with some protection'],
        ['Cortex', 'Mainly parenchyma: simple, undifferentiated, thin-walled, loosely packed', 'Energy reserve (amyloplasts); radial transport by symplastic and apoplastic pathways'],
        ['Endodermis', 'Innermost cortex layer; closely packed cells', 'Selective barrier: only essential nutrients and water reach the xylem'],
        ['Casparian strip', 'Waxy band of suberin in endodermal walls', 'Blocks the apoplastic pathway; forces the symplastic pathway'],
        ['Pericycle', 'Part of the vascular cylinder (stele)', 'Lateral root formation']
      ]
    },
    {
      type: 'hook',
      items: ['Outside in: “<b>E</b>very <b>C</b>arrot <b>E</b>nds <b>P</b>retty <b>V</b>ascular”: Epidermis, Cortex, Endodermis, Pericycle, Vascular cylinder.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The endodermis is the <b>innermost layer of the cortex</b>, the boundary with the stele.', page: 36 },
        { html: 'The Casparian strip blocks the <b>apoplastic</b> pathway, so water must take the <b>symplastic</b> pathway through endodermal plasma membranes.', page: 38 },
        { html: 'Pith is in the <b>monocot</b> root, around which xylem and phloem alternate. The dicot root has a central cross of xylem.', page: [41, 42] }
      ]
    }
  ],
  full: [
    {
      id: 'epidermis',
      title: 'Epidermis',
      page: 32,
      groups: [['Traits', ['The outermost layer of cells.', 'One cell thick: a thin barrier that maximizes absorption while still offering some protection.', 'Cells rectangular, packed together, with thin walls.', 'Includes trichoblasts (the cells that form root hairs).']]]
    },
    {
      id: 'cortex',
      title: 'Cortex',
      page: [33, 35],
      groups: [
        ['Structure', [['Located between the epidermis and the vascular tissues.', 33], ['Composed mainly of parenchyma cells and associated with the endodermis and the Casparian strip.', 33], ['Its parenchyma cells are simple, undifferentiated, thin-walled and loosely packed.', 33]]],
        ['Functions', [['Energy reserve in amyloplasts.', 34], ['Radial transport.', 34], ['Symplastic and apoplastic pathways carry water, minerals and other nutrients from the epidermis to the vascular tissues.', 34]]],
        ['Two routes (figure)', [['Water travels from root hairs to xylem by two routes, the apoplastic route and the symplastic route, through the cortex, endodermis and pericycle to the xylem vessels.', 35]]]
      ]
    },
    {
      id: 'endodermis',
      title: 'Endodermis and Casparian strip',
      page: [36, 38],
      groups: [
        ['Endodermis', [['The innermost layer of the cortex, forming a boundary between the cortex and the vascular cylinder (stele); its cells are closely packed.', 36], ['Acts as a selective barrier so that only essential nutrients and water reach the xylem, while potentially harmful substances are excluded.', 36]]],
        ['Casparian strip', [
          ['The slide’s figure labels the epidermis, cortex, endodermis and vascular system, with the Casparian strip (CSD) in the endodermal walls.', 37],
          ['A band of waxy material, suberin (a hydrophobic substance), embedded in the endodermal cell walls.', 38],
          ['It forms a waterproof barrier that blocks the apoplastic pathway.', 38],
          ['It forces water and dissolved substances into the symplastic pathway: they must pass through the plasma membrane of endodermal cells to reach the vascular system.', 38]
        ]]
      ]
    },
    {
      id: 'stele',
      title: 'Vascular cylinder (stele)',
      page: [39, 42],
      groups: [
        ['Stele and pericycle', [['The stele is the central region of the root holding the xylem and phloem, arranged in a pattern that depends on whether the root is dicot or monocot.', 39], ['Pericycle: lateral root formation.', 39], ['The figure shows a lateral root emerging from the vascular cylinder and pushing out through the cortex and epidermis.', 40]]],
        ['Dicot roots', [['Xylem forms a central axis, a cross or star-shaped pattern the slide calls a eustele.', 41], ['Phloem surrounds the xylem in radial arrangements called vascular bundles.', 41]]],
        ['Monocot roots', [['Xylem and phloem are arranged in an alternating, radial pattern around a central pith.', 42], ['This arrangement typically features multiple vascular bundles.', 42]]]
      ]
    }
  ],
  summary: [
    'Epidermis: one cell thick, thin-walled, with trichoblasts.',
    'Cortex: loose thin-walled parenchyma; amyloplasts store energy; radial transport by apoplastic and symplastic paths.',
    'Endodermis: innermost cortex layer, selective barrier; its Casparian strip (suberin) blocks the apoplast and forces the symplast.',
    'Stele: pericycle makes lateral roots. Dicot: xylem cross or star, phloem between arms. Monocot: xylem and phloem alternate around a central pith.'
  ],
  rapid: [
    ['Cortex energy reserve', 'amyloplasts', 34],
    ['Innermost layer of the cortex', 'endodermis', 36],
    ['Waxy substance of the Casparian strip', 'suberin (hydrophobic)', 38],
    ['Pathway blocked by the Casparian strip', 'apoplastic pathway', 38],
    ['Layer responsible for lateral root formation', 'pericycle', 39],
    ['Root with xylem in a cross or star shape', 'dicot root', 41],
    ['Root with a central pith', 'monocot root', 42]
  ],
  questions: [
    ['bot1-an-epi', 'r', 32, 'How thick is the root epidermis?', ['One cell thick', 'This keeps absorption efficient (slide 32).'], ['Many layers of cork', 'Cork replaces epidermis only in woody regions (slide 29).'], ['Two cells thick with thick walls', 'It is one cell thick with thin walls (slide 32).'], ['As thick as the cortex', 'It is one cell thick (slide 32).']],
    ['bot1-an-cortex-cells', 'r', 33, 'What are the cortex parenchyma cells like?', ['Simple, undifferentiated, thin-walled and loosely packed', 'This is the slide’s description (slide 33).'], ['Closely packed with a waxy band', 'That is the endodermis (slides 36, 38).'], ['Dead and lignified', 'Cortex cells are thin-walled parenchyma (slide 33).'], ['Small and constantly dividing', 'That is the region of cell division (slide 21).']],
    ['bot1-an-amyloplast', 'r', 34, 'Which cortex structures act as an energy reserve?', ['Amyloplasts', 'The slide lists amyloplasts as the energy reserve (slide 34).'], ['Statoliths', 'Statoliths sense gravity (slide 17).'], ['Trichoblasts', 'Trichoblasts form root hairs (slide 24).'], ['Vascular bundles', 'Bundles hold xylem and phloem (slide 41).']],
    ['bot1-an-endo', 'r', 36, 'Where is the endodermis?', ['It is the innermost layer of the cortex, bordering the stele', 'This is the slide’s definition (slide 36).'], ['It is the outermost layer of the root', 'That is the epidermis (slide 32).'], ['It is the centre of the stele', 'The centre holds xylem, or pith in monocots (slides 41–42).'], ['It covers the root tip', 'That is the root cap (slide 17).']],
    ['bot1-an-strip', 'r', 38, 'What is the Casparian strip made of?', ['Suberin, a waxy hydrophobic substance', 'It is a waxy band in endodermal walls (slide 38).'], ['Mucilage from the Golgi apparatus', 'Mucilage comes from the root cap (slide 18).'], ['Lignin', 'The slide names suberin (slide 38).'], ['Starch in amyloplasts', 'Amyloplasts are the cortex energy reserve (slide 34).']],
    ['bot1-an-strip-effect', 'r', 38, 'What does the Casparian strip force water to do?', ['Take the symplastic pathway, through endodermal plasma membranes', 'It blocks the apoplastic pathway (slide 38).'], ['Take the apoplastic pathway through cell walls', 'It blocks the apoplastic pathway (slide 38).'], ['Leave the root through the root hairs', 'Water moves inward toward the xylem (slide 35).'], ['Bypass the endodermis', 'Water must pass through endodermal cells (slide 38).']],
    ['bot1-an-pericycle', 'r', 39, 'What is the pericycle responsible for?', ['Lateral root formation', 'This is on the stele slide (slide 39).'], ['Sensing gravity', 'Statoliths sense gravity (slide 17).'], ['Blocking the apoplast', 'That is the Casparian strip (slide 38).'], ['Storing starch', 'Amyloplasts in the cortex store energy (slide 34).']],
    ['bot1-an-dicot', 'u', 41, 'How is xylem arranged in a dicot root?', ['As a central cross or star-shaped axis', 'Phloem lies between the arms (slide 41).'], ['In a ring alternating with phloem around a pith', 'That is the monocot root (slide 42).'], ['Scattered through the ground tissue', 'Scattered bundles describe the monocot stem (Stems slide 29).'], ['Only in the cortex', 'Xylem is in the stele (slide 39).']],
    ['bot1-an-monocot', 'r', 42, 'Which root has xylem and phloem alternating around a central pith?', ['Monocot root', 'This is the monocot arrangement (slide 42).'], ['Dicot root', 'The dicot root has a central cross of xylem (slide 41).'], ['Every taproot', 'The slide links this pattern to monocots (slide 42).'], ['Root tuber', 'The slide links this pattern to monocots (slide 42).']],
    ['bot1-h-lateral', 'u', 39, 'Lateral roots start deep inside the root and push outward through the cortex because they:', ['Form from the pericycle, in the vascular cylinder', 'Pericycle: lateral root formation; the figure shows a lateral root pushing out (slides 39–40).'], ['Form from the epidermis', 'The epidermis forms root hairs from trichoblasts (slide 32).'], ['Form from the Casparian strip', 'The Casparian strip is a suberin band (slide 38).'], ['Form from the root cap', 'The root cap protects the meristem (slide 18).']],
    ['bot1-h-apo', 'ap', 38, 'Water moving along cell walls (the apoplastic route) reaches the endodermis. What must happen next?', ['It must pass through the plasma membrane of endodermal cells, the symplastic route', 'The Casparian strip blocks the apoplastic pathway (slide 38).'], ['It continues along the walls straight into the xylem', 'The Casparian strip blocks that route (slide 38).'], ['It returns to the epidermis', 'Water moves toward the xylem (slide 35).'], ['It is stored in amyloplasts', 'Amyloplasts store energy reserves in the cortex (slide 34).']],
    ['bot1-h-md', 'an', 41, 'A root cross-section shows xylem and phloem alternating around a central pith. Compared with the other root type, it lacks:', ['A central cross or star of xylem (eustele)', 'Pith with alternating bundles is monocot; the dicot root has a central xylem cross (slides 41–42).'], ['An endodermis', 'The endodermis is present in both (Fruits slide 88).'], ['A cortex', 'The cortex is present in both (Fruits slide 88).'], ['Phloem', 'Phloem is present in both patterns (slides 41–42).']],
    ['bot1-h-path', 'sy', 35, 'Which sequence traces water from the soil into the root xylem?', ['Root hair, cortex, endodermis (Casparian strip), pericycle, xylem', 'Water travels from root hairs through cortex, endodermis and pericycle to the xylem (slides 35, 38).'], ['Root hair, pericycle, cortex, endodermis, xylem', 'The cortex comes before the endodermis and pericycle (slide 35).'], ['Root cap, columella, cortex, xylem', 'The root cap protects the tip; water enters through root hairs (slides 18, 24).'], ['Epidermis, endodermis, cortex, phloem, xylem', 'The cortex lies outside the endodermis (slide 36).']]
  ]
};
