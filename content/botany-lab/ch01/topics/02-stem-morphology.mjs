/* 1.2 Exercise 11: the morphology of the stem. Source: lab discussion slides 20–25
 * (dicot stem parts 21–23, monocot stem parts 24–25). */

export default {
  slug: 'stem-morphology',
  number: '1.2',
  title: 'Exercise 11: Stem morphology',
  pages: [20, 25],
  intro: { html: 'The outside of a stem: <b>nodes</b> where leaves attach, <b>internodes</b> between them, <b>buds</b> at the tip and in the leaf axils, <b>leaf scars</b> with bundle scars, and <b>lenticels</b> on older parts. A monocot node is where the <b>leaf sheath</b> wraps the stem.', page: [21, 24] },
  quick: [
    {
      type: 'diagram',
      id: 'dicot-shoot',
      art: 'shoot',
      title: 'Parts of a dicot stem',
      page: [21, 22],
      caption: 'Simplified drawing. On the slide’s photo, the apical bud is marked “already a flower bud”.',
      labels: {
        apical: '<b>Terminal (apical) bud</b>: at the apex of the stem and branches',
        node: '<b>Node</b>: where leaves are attached',
        axil: '<b>Axillary bud</b>: in the leaf axil',
        inter: '<b>Internode</b>: the section between two nodes',
        axil2: 'A bud may form leaves, flowers or branches',
        scar: '<b>Leaf scar</b>: seen when the leaf is removed; <b>bundle scar</b> at its centre',
        lent: '<b>Lenticels</b>: tiny openings on older parts, for gaseous exchange'
      }
    },
    {
      type: 'table',
      id: 'stem-parts',
      title: 'Each part and what to say about it',
      page: [21, 25],
      columns: [{ label: 'Part' }, { label: 'Description', recall: true }],
      rows: [
        ['Node (dicot)', 'Part of the stem where leaves are attached; shows the leaf scar when the leaf is removed'],
        ['Bundle scar', 'Seen at the central part of the leaf scar'],
        ['Internode', 'Section between two nodes'],
        ['Lenticels', 'Tiny openings in the older part of the stem; gaseous exchange'],
        ['Buds', 'Undeveloped structures of meristematic cells; may form leaves, flowers or branches'],
        ['Terminal buds', 'At the apex of the stem and branches'],
        ['Axillary buds', 'In the leaf axils'],
        ['Node (monocot)', 'Where the leaf sheath is attached to the stem; surrounds the stem and looks ring-like (not all monocots have this)'],
        ['Internode (monocot)', 'Part between two nodes']
      ]
    },
    {
      type: 'table',
      id: 'corn-parts',
      title: 'Monocot stem: corn',
      page: 25,
      columns: [{ label: 'Labelled part' }, { label: 'Where to find it', recall: true }],
      rows: [
        ['Sheath', 'Leaf base wrapped around the stem'],
        ['Node and axillary bud', 'Where the sheath attaches'],
        ['Internode', 'Between two nodes']
      ]
    },
    {
      type: 'hook',
      items: ['<b>Lenticels</b> = little <b>lungs</b> of the stem: gas exchange, on the older parts.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The <b>leaf scar</b> is the whole mark; the <b>bundle scar</b> is the spot at its centre.', page: 21 },
        { html: 'Terminal bud = apex. Axillary bud = leaf axil. Both are buds of meristematic cells.', page: 21 },
        { html: 'Dicot node: leaf attaches. Monocot node: the <b>leaf sheath</b> attaches and rings the stem, though not all monocots show it.', page: 24 }
      ]
    }
  ],
  full: [
    {
      id: 'dicot',
      title: 'Parts of a dicot stem',
      page: [20, 23],
      groups: [
        ['Objective', [['Identify the structures found in the external parts of the plant.', 20]]],
        ['Nodes and internodes', [['Node: the part of the stem where leaves are attached. Remove the leaf and the leaf scar shows; at its centre is the bundle scar.', 21], ['Internode: the section between two nodes. On the older part of the stem look for tiny openings, the lenticels, which perform gaseous exchange.', 21]]],
        ['Buds', [['Buds: undeveloped structures of meristematic cells that may form leaves, flowers or branches.', 21], ['Terminal buds are at the apex of the stem and branches; axillary buds are in the leaf axils.', 21], ['The labelled photo marks the apical bud as already a flower bud.', 22]]]
      ]
    },
    {
      id: 'monocot',
      title: 'Parts of a monocot stem',
      page: [24, 25],
      groups: [
        ['Corn', [['Node: where the leaf sheath is attached. It surrounds the stem and appears ring-like; not all monocots have this.', 24], ['Internode: the part between two nodes.', 24], ['Corn photo labels: sheath, node and axillary bud, internode.', 25]]]
      ]
    }
  ],
  summary: [
    'Node: where leaves attach; leaf scar after the leaf falls, bundle scar at its centre. Internode: between nodes.',
    'Lenticels: tiny openings on older internodes, for gaseous exchange.',
    'Buds (meristematic): terminal at the apex, axillary in leaf axils; form leaves, flowers or branches. Monocot node: where the leaf sheath rings the stem.'
  ],
  rapid: [
    ['Part of the stem where leaves are attached', 'node', 21],
    ['Mark at the centre of a leaf scar', 'bundle scar', 21],
    ['Openings for gaseous exchange on older stems', 'lenticels', 21],
    ['Bud at the apex of the stem', 'terminal bud', 21],
    ['Bud in the leaf axil', 'axillary bud', 21],
    ['What attaches at a monocot node', 'the leaf sheath', 24]
  ],
  questions: [
    ['blab1-sm-node', 'r', 21, 'The part of the stem where leaves are attached is the:', ['Node', 'Stated in the parts of a dicot stem (slide 21).'], ['Internode', 'The internode is the section between two nodes (slide 21).'], ['Lenticel', 'Lenticels are openings for gaseous exchange (slide 21).'], ['Bundle scar', 'The bundle scar is at the centre of a leaf scar (slide 21).']],
    ['blab1-sm-lent', 'u', 21, 'Lenticels on an older stem function in:', ['Gaseous exchange', 'The pores perform gaseous exchange (slide 21).'], ['Forming new leaves and flowers', 'Buds do that (slide 21).'], ['Attaching the leaf sheath', 'The sheath attaches at a monocot node (slide 24).'], ['Sealing the place where a leaf fell', 'That mark is the leaf scar (slide 21).']],
    ['blab1-sm-bud', 'u', 21, 'Buds can give rise to leaves, flowers or branches because they are:', ['Undeveloped structures made of meristematic cells', 'Stated in the definition of buds (slide 21).'], ['Scars of fallen leaves', 'That is the leaf scar (slide 21).'], ['Openings in the bark', 'Openings on older stems are lenticels (slide 21).'], ['Sections between two nodes', 'That is the internode (slide 21).']],
    ['blab1-sm-ap-scar', 'ap', 21, 'A leaf is pulled from a twig, leaving a mark with tiny dots at its centre. The dots are the:', ['Bundle scar', 'The bundle scar is at the central part of the leaf scar (slide 21).'], ['Lenticels', 'Lenticels are openings on the internodes of older stems (slide 21).'], ['Axillary bud', 'The axillary bud sits in the leaf axil (slide 21).'], ['Terminal bud', 'The terminal bud is at the apex (slide 21).']],
    ['blab1-sm-ap-axil', 'ap', 21, 'A bud sits in the angle between a leaf and the stem. It is a(n):', ['Axillary bud', 'Axillary buds are found in the leaf axils (slide 21).'], ['Terminal bud', 'Terminal buds are at the apex of the stem and branches (slide 21).'], ['Leaf scar', 'A leaf scar is left after a leaf is removed (slide 21).'], ['Lenticel', 'Lenticels are openings for gaseous exchange (slide 21).']],
    ['blab1-sm-ap-corn', 'ap', 24, 'On a corn stem, a node is recognized as the place where:', ['The leaf sheath is attached and rings the stem', 'The monocot node is where the leaf sheath attaches, ring-like (slides 24–25).'], ['Lenticels open for gaseous exchange', 'Lenticels are on older dicot internodes (slide 21).'], ['A leaf scar with a bundle scar forms', 'That is the dicot node after a leaf is removed (slide 21).'], ['Two internodes are separated by a terminal bud', 'Terminal buds are at the apex (slide 21).']],
    ['blab1-sm-an-pores', 'an', 21, 'Tiny pores are seen on the lower, older part of a dicot stem but not near its tip. The best explanation is that they are:', ['Lenticels, which appear on the older part of the stem', 'The slide tells you to look for lenticels in the older part of the stem (slide 21).'], ['Bundle scars, which form only near the apex', 'Bundle scars sit inside leaf scars at the nodes (slide 21).'], ['Axillary buds, which form only on old stems', 'Axillary buds are in the leaf axils (slide 21).'], ['Nodes, which appear only after secondary growth', 'Nodes are where leaves are attached (slide 21).']],
    ['blab1-sm-an-node', 'an', 24, 'Which difference tells a monocot node (as in corn) from a dicot node?', ['The monocot node is where a leaf sheath attaches and rings the stem; the dicot node is where a leaf attaches and leaves a leaf scar', 'Compare the dicot and monocot definitions (slides 21, 24).'], ['Only the dicot node has an internode below it', 'Both stems have internodes between nodes (slides 21, 24).'], ['The monocot node carries lenticels; the dicot node does not', 'Lenticels are on older dicot internodes (slide 21).'], ['There is no difference; both are rings of leaf sheath', 'Only the monocot node is described with a sheath (slide 24).']],
    ['blab1-sm-an-flower', 'an', 22, 'A terminal bud on a twig opens into a flower instead of a leafy shoot. How does this fit the definition of a bud?', ['Buds are meristematic and may form leaves, flowers or branches', 'The definition allows any of the three (slides 21–22).'], ['It does not fit; terminal buds form only leaves', 'A bud may form leaves, flowers or branches (slide 21).'], ['It does not fit; only axillary buds form flowers', 'The labelled photo shows an apical bud that is already a flower bud (slide 22).'], ['It fits because the bud is really a leaf scar', 'A leaf scar is left after a leaf is removed (slide 21).']],
    ['blab1-sm-sy-order', 'sy', 21, 'Reading a dicot twig from its tip toward its older base, which order of features is most likely?', ['Terminal bud, then nodes with leaves and axillary buds separated by internodes, then older internodes with lenticels', 'Terminal buds are at the apex; lenticels are on the older part (slide 21).'], ['Lenticels, then nodes, then the terminal bud at the base', 'The terminal bud is at the apex and lenticels are on the older part (slide 21).'], ['Leaf scars at the tip, then the terminal bud in the middle', 'The terminal bud is at the apex (slide 21).'], ['Internodes with axillary buds in their middle, then nodes without leaves', 'Axillary buds are in the leaf axils at the nodes (slide 21).']],
    ['blab1-sm-sy-twig', 'sy', 21, 'A leafless piece of plant must be shown to be a stem, not a root. Which set of evidence supports this best?', ['Nodes with leaf scars and bundle scars, axillary buds, and internodes with lenticels', 'These are the external parts of a dicot stem (slide 21).'], ['A primary root with lateral roots', 'Primary and lateral roots are labels of root systems (slide 8).'], ['A fibrous mass of thin roots', 'That is the fibrous root system (slide 9).'], ['Root hairs on the epidermis', 'Root hairs are outgrowths of the root epidermis (Reviewer p. 6).']]
  ]
};
