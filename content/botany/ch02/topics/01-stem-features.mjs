/* 2.1 The stem and its outside features. Source: Stems slides 4–7. */
export default {
  slug: 'stem-features',
  number: '2.1',
  title: 'The stem and its outside features',
  pages: [4, 7],
  intro: { html: 'The stem holds up the leaves, flowers and fruits, carries water and food, stores nutrients, and in some plants grows new plants. Its outside shows <b>nodes</b>, <b>internodes</b>, <b>buds</b>, <b>leaf scars</b> and <b>lenticels</b>.', page: [4, 7] },
  quick: [
    {
      type: 'diagram',
      id: 'shoot-parts',
      art: 'shoot',
      title: 'Outside features of a stem',
      page: [6, 7],
      caption: 'Simplified drawing. Gold: buds. Lower part is woody, with lenticels.',
      labels: {
        apical: '<b>Apical (terminal) bud</b>: at the tip; primary growth',
        node: '<b>Node</b>: where leaves, branches and buds attach',
        axil: '<b>Axillary (lateral) bud</b> in the leaf axil',
        inter: '<b>Internode</b>: between two nodes',
        axil2: 'can grow into a branch or flower',
        scar: '<b>Leaf scar</b>: mark left after a leaf falls',
        lent: '<b>Lenticels</b>: spongy openings for gas exchange'
      }
    },
    {
      type: 'table',
      id: 'stem-functions',
      title: 'Four stem functions',
      page: 5,
      columns: [{ label: 'Function' }, { label: 'What the slide says', recall: true }],
      rows: [
        ['Support', 'Holds up the leaves, flowers and fruits'],
        ['Transport', 'Vascular tissue: xylem carries water and minerals from roots to leaves; phloem carries sugars from leaves to other parts'],
        ['Storage', 'Stores nutrients and water as reservoirs for scarcity or seasonal growth'],
        ['Growth and development', 'Some plants reproduce vegetatively through stems, growing new plants from cuttings']
      ]
    },
    {
      type: 'hook',
      items: ['<b>X</b>ylem = e<b>X</b>it from the roots, going up. <b>Ph</b>loem = <b>Ph</b>otosynthesis products (sugars) going out from the leaves.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'The <b>node</b> is the attachment point; the <b>internode</b> is the segment between two nodes.', page: 6 },
        { html: 'Axillary buds sit in the <b>axil</b>: the angle between the leaf and the stem.', page: 6 },
        { html: 'Lenticels are on <b>woody</b> stems, branches and sometimes roots.', page: 7 }
      ]
    }
  ],
  full: [
    {
      id: 'definition',
      title: 'What a stem is and does',
      page: [4, 5],
      groups: [
        ['Definition', [['The main above-ground organ that provides structural support and connects the roots to the leaves.', 4]]],
        ['Functions', [
          ['Support: holds up the leaves, flowers and fruits.', 5],
          ['Transport: vascular tissues carry water, minerals and sugars; xylem moves water and minerals from roots to leaves, phloem moves sugars from the leaves to other parts.', 5],
          ['Storage: stems can store nutrients and water as reservoirs in times of scarcity or for seasonal growth.', 5],
          ['Growth and development: some plants reproduce vegetatively through their stems, growing new plants from stem cuttings.', 5]
        ]]
      ]
    },
    {
      id: 'external',
      title: 'External features',
      page: [6, 7],
      groups: [
        ['Nodes and internodes', [['Nodes are points on the stem where leaves, branches and buds attach; they are critical growth points.', 6], ['Internodes are the segments of the stem between two consecutive nodes.', 6]]],
        ['Buds', [['Apical (terminal) buds are at the tip (apex) of the stem and drive the plant’s primary upward or downward growth.', 6], ['Axillary (lateral) buds are in the axils of leaves (the angle between leaf and stem) and can grow into branches or flowers.', 6]]],
        ['Leaf scars', [['The mark left on a stem after a leaf falls off: a small, often oval or semicircular area where the leaf base was attached.', 7]]],
        ['Lenticels', [['Small, spongy openings in the bark of woody stems, branches and sometimes roots.', 7], ['Raised oval, round or elongated spots visible to the naked eye.', 7], ['They play a vital role in gas exchange between the inner tissues and the environment.', 7]]]
      ]
    }
  ],
  summary: [
    'Stem: main above-ground organ; supports and connects roots to leaves.',
    'Functions: support, transport (xylem up, phloem sugars out), storage, vegetative reproduction.',
    'Node = attachment point; internode = between nodes; apical bud at tip; axillary bud in the leaf axil.',
    'Leaf scar = mark of a fallen leaf; lenticels = spongy bark openings for gas exchange.'
  ],
  rapid: [
    ['Points where leaves, branches and buds attach', 'nodes', 6],
    ['Segment between two nodes', 'internode', 6],
    ['Bud at the stem tip', 'apical (terminal) bud', 6],
    ['Angle between leaf and stem', 'axil', 6],
    ['Spongy bark openings for gas exchange', 'lenticels', 7],
    ['Tissue carrying sugars from the leaves', 'phloem', 5]
  ],
  questions: [
    ['bot2-ft-def', 'u', 4, 'Which best defines the stem?', ['The main above-ground organ that supports the plant and connects roots to leaves', 'This is the slide’s definition (slide 4).'], ['The underground organ that absorbs water', 'That describes the root (Roots slide 5).'], ['The organ that produces seeds', 'The slide defines the stem by support and connection (slide 4).'], ['Any green part of a plant', 'The slide defines the stem by support and connection (slide 4).']],
    ['bot2-ft-xylem', 'r', 5, 'In the stem, what does xylem transport?', ['Water and minerals from roots to leaves', 'This is on the functions slide (slide 5).'], ['Sugars from leaves to other parts', 'That is phloem (slide 5).'], ['Air through the bark', 'Gas exchange is by lenticels (slide 7).'], ['Pollen to the flowers', 'The slide gives water and minerals (slide 5).']],
    ['bot2-ft-veg', 'r', 5, 'Which stem function lets some plants grow new plants from cuttings?', ['Growth and development (vegetative reproduction)', 'This is on the functions slide (slide 5).'], ['Support', 'Support holds up leaves, flowers and fruits (slide 5).'], ['Transport', 'Transport moves water, minerals and sugars (slide 5).'], ['Gas exchange', 'Gas exchange is a lenticel role (slide 7).']],
    ['bot2-ft-node', 'r', 6, 'What is a node?', ['A point on the stem where leaves, branches and buds attach', 'This is the slide’s definition (slide 6).'], ['The segment between two attachment points', 'That is the internode (slide 6).'], ['The mark left after a leaf falls', 'That is a leaf scar (slide 7).'], ['A spongy opening in the bark', 'That is a lenticel (slide 7).']],
    ['bot2-ft-axillary', 'r', 6, 'Where are axillary (lateral) buds found?', ['In the axils of leaves, the angle between leaf and stem', 'They can grow into branches or flowers (slide 6).'], ['At the tip of the stem', 'That is the apical (terminal) bud (slide 6).'], ['In the bark between nodes', 'The slide places them in the leaf axils (slide 6).'], ['Underground on the roots', 'The slide places them in the leaf axils (slide 6).']],
    ['bot2-ft-lenticel', 'r', 7, 'What role do lenticels play?', ['Gas exchange between inner tissues and the environment', 'This is the slide’s description (slide 7).'], ['Marking where a leaf fell', 'That is a leaf scar (slide 7).'], ['Producing branches', 'Axillary buds can grow into branches (slide 6).'], ['Storing starch', 'The slide gives gas exchange (slide 7).']],
    ['bot2-ft-scar', 'r', 7, 'What is a leaf scar?', ['The mark left on a stem after a leaf falls off', 'It is often oval or semicircular (slide 7).'], ['A raised spongy spot in the bark', 'That is a lenticel (slide 7).'], ['A damaged node that cannot grow', 'The slide defines it as the mark left by a fallen leaf (slide 7).'], ['The scar where a fruit was attached', 'The slide defines it as the mark left by a fallen leaf (slide 7).']],
    ['bot2-h-axil', 'ap', 6, 'A bud sits in the angle between a leaf and the stem. If it grows, it can become:', ['A branch or a flower', 'Axillary buds are in the leaf axils and can grow into branches or flowers (slide 6).'], ['A leaf scar', 'A leaf scar is left after a leaf falls (slide 7).'], ['A lenticel', 'Lenticels are openings for gas exchange (slide 7).'], ['An internode', 'An internode is the stem between nodes (slide 6).']]
  ]
};
