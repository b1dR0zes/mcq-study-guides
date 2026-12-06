/* 2.8 Monocot or dicot? Source: Stems slide 43 (comparison worksheet) and Fruits slides 88–89 (the filled-in monocot vs dicot table). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'monocot-dicot',
  number: '2.8',
  title: 'Monocot or dicot?',
  pages: [43, 43],
  intro: { html: 'Six quick checks tell a monocot from a dicot: <b>cotyledons</b>, <b>leaf veins</b>, <b>root system</b>, <b>root vascular shape</b>, <b>stem bundles</b> and <b>flower parts</b>. The Stems deck gives the blank worksheet; the Fruits deck gives the answers.', page: 'fruits:88-89' },
  quick: [
    {
      type: 'figureGrid',
      id: 'md-icons',
      title: 'Monocot (left) vs dicot (right)',
      page: 'fruits:88-89',
      cols: 3,
      items: [
        { svg: ICON.mdCot, label: 'Cotyledons', value: '1 vs 2' },
        { svg: ICON.mdVein, label: 'Leaf venation', value: 'Parallel vs netted' },
        { svg: ICON.mdRoot, label: 'Root system', value: 'Fibrous vs tap' },
        { svg: ICON.mdRootCs, label: 'Root vascular tissue', value: 'In a circle vs a cross' },
        { svg: ICON.mdStem, label: 'Stem bundles', value: 'Scattered vs in a circle' },
        { svg: ICON.mdFlower, label: 'Floral parts', value: 'In 3s vs in 4s or 5s' }
      ],
      caption: 'Simplified drawings. MONO = monocot, DI = dicot.'
    },
    {
      type: 'table',
      id: 'md-table',
      title: 'Is it monocot or dicot?',
      page: 'fruits:88-89',
      columns: [{ label: 'Organ' }, { label: 'Feature' }, { label: 'Monocot', recall: true }, { label: 'Dicot', recall: true }],
      rows: [
        ['Seed', 'Cotyledons', '1', '2'],
        ['Leaf', 'Venation', 'Parallel', 'Netted'],
        ['Leaf', 'Type by mesophyll', 'Isobilateral', 'Dorsiventral'],
        ['Root', 'Root system', 'Fibrous', 'Tap'],
        ['Root', 'Vascular tissue', 'Arranged in a circle', 'Cross'],
        ['Root', 'Endodermis', 'Present', 'Present'],
        ['Root', 'Pith', 'Present', 'Absent'],
        ['Root', 'Cortex', 'Present', 'Present, thicker'],
        ['Stem', 'Vascular bundles', 'Scattered', 'Arranged in a circle'],
        ['Stem', 'Pith', 'Absent', 'Present, larger than monocot root pith'],
        ['Stem', 'Cortex', 'Present, larger (all throughout)', 'Present'],
        ['Stem', 'Woody or herbaceous', 'Herbaceous', 'Either'],
        ['Stem', 'Secondary growth', 'No', 'Yes (shrubs and trees) or no (herbaceous)'],
        ['Flower', 'Number of floral parts', 'In 3s', 'In 4s or 5s']
      ]
    },
    {
      type: 'hook',
      items: ['Root and stem swap: monocot <b>root</b> has a pith and a ring; monocot <b>stem</b> has no pith and scattered bundles. Dicot is the reverse: <b>cross</b> in the root, <b>ring</b> in the stem.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Pith: monocot <b>root</b> present, dicot root absent; monocot <b>stem</b> absent, dicot stem present.', page: 'fruits:88-89' },
        { html: 'Endodermis is <b>present in both</b> monocot and dicot roots.', page: 'fruits:88' },
        { html: 'Dicots can be woody <b>or</b> herbaceous; only woody ones (shrubs, trees) have secondary growth.', page: 'fruits:89' }
      ]
    }
  ],
  full: [
    {
      id: 'worksheet',
      title: 'The comparison worksheet',
      page: 43,
      groups: [
        ['Stems deck', [['A blank table asks you to compare roots and stems in monocots and dicots by vascular tissue shape, endodermis, pith (presence and diameter) and cortex (presence and thickness).', 43]]],
        ['Fruits deck answers', [['The Fruits deck fills in the full monocot vs dicot table for seeds, leaves, roots, stems and flowers.', 'fruits:88']]]
      ]
    },
    {
      id: 'seed-leaf-root',
      title: 'Seeds, leaves and roots',
      page: 'fruits:88',
      groups: [
        ['Seeds and leaves', [['Cotyledons: monocot 1, dicot 2.', 'fruits:88'], ['Leaf venation: monocot parallel, dicot netted.', 'fruits:88'], ['Leaf type by mesophyll: monocot isobilateral, dicot dorsiventral.', 'fruits:88']]],
        ['Roots', [['Root system: monocot fibrous, dicot tap.', 'fruits:88'], ['Vascular tissue: monocot arranged in a circle, dicot a cross.', 'fruits:88'], ['Endodermis present in both.', 'fruits:88'], ['Pith: monocot present, dicot absent.', 'fruits:88'], ['Cortex: present in both; thicker in dicots.', 'fruits:88']]]
      ]
    },
    {
      id: 'stem-flower',
      title: 'Stems and flowers',
      page: 'fruits:89',
      groups: [
        ['Stems', [['Vascular bundles: monocot scattered, dicot arranged in a circle.', 'fruits:89'], ['Pith: monocot absent; dicot present, larger than the monocot root pith.', 'fruits:89'], ['Cortex: monocot present and larger (all throughout); dicot present.', 'fruits:89'], ['Monocots are herbaceous; dicots are either woody or herbaceous.', 'fruits:89'], ['Secondary growth: monocots no; dicots yes (shrubs and trees) or no (herbaceous).', 'fruits:89']]],
        ['Flowers', [['Floral parts: monocot in 3s, dicot in 4s or 5s.', 'fruits:89']]]
      ]
    }
  ],
  summary: [
    'Monocot: 1 cotyledon, parallel veins, isobilateral leaf, fibrous roots, root vascular ring with pith, stem bundles scattered with no pith, herbaceous, no secondary growth, parts in 3s.',
    'Dicot: 2 cotyledons, netted veins, dorsiventral leaf, taproot, root xylem cross with no pith and thicker cortex, stem bundles in a circle with pith, woody or herbaceous, parts in 4s or 5s.'
  ],
  rapid: [
    ['Monocot cotyledon count', '1', 'fruits:88'],
    ['Dicot leaf venation', 'netted', 'fruits:88'],
    ['Monocot leaf type by mesophyll', 'isobilateral', 'fruits:88'],
    ['Dicot root vascular shape', 'cross', 'fruits:88'],
    ['Which root lacks a pith', 'dicot root', 'fruits:88'],
    ['Monocot stem bundle pattern', 'scattered', 'fruits:89'],
    ['Floral parts in dicots', 'in 4s or 5s', 'fruits:89']
  ],
  questions: [
    ['bot2-md-cot', 'r', 'fruits:88', 'How many cotyledons does a dicot seed have?', ['2', 'Monocots have 1 (Fruits slide 88).'], ['1', 'That is a monocot (Fruits slide 88).'], ['3', 'The table gives 1 or 2 (Fruits slide 88).'], ['None', 'The table gives 1 or 2 (Fruits slide 88).']],
    ['bot2-md-vein', 'r', 'fruits:88', 'A leaf has parallel venation. Which group does it point to?', ['Monocot', 'Dicots have netted venation (Fruits slide 88).'], ['Dicot', 'Dicots have netted venation (Fruits slide 88).'], ['Both equally', 'The table splits them: parallel vs netted (Fruits slide 88).'], ['Neither', 'The table gives parallel for monocots (Fruits slide 88).']],
    ['bot2-md-meso', 'r', 'fruits:88', 'By mesophyll, a dicot leaf is described as:', ['Dorsiventral', 'Monocot leaves are isobilateral (Fruits slide 88).'], ['Isobilateral', 'That is the monocot leaf (Fruits slide 88).'], ['Parallel', 'Parallel is a venation pattern (Fruits slide 88).'], ['Fibrous', 'Fibrous is a root system (Fruits slide 88).']],
    ['bot2-md-rootcs', 'r', 'fruits:88', 'In a dicot root, what shape does the vascular tissue form?', ['A cross', 'Monocot root vascular tissue is arranged in a circle (Fruits slide 88).'], ['A circle', 'That is the monocot root (Fruits slide 88).'], ['Scattered bundles', 'Scattered bundles are the monocot stem (Fruits slide 89).'], ['A single central strand with no xylem', 'The table gives a cross (Fruits slide 88).']],
    ['bot2-md-rootpith', 'r', 'fruits:88', 'Which root has a pith?', ['Monocot root', 'Dicot root pith is absent (Fruits slide 88).'], ['Dicot root', 'The dicot root pith is absent (Fruits slide 88).'], ['Both', 'The dicot root pith is absent (Fruits slide 88).'], ['Neither', 'The monocot root has one (Fruits slide 88).']],
    ['bot2-md-endo', 'r', 'fruits:88', 'What does the table say about the endodermis in roots?', ['Present in both monocots and dicots', 'This is on the table (Fruits slide 88).'], ['Present only in monocots', 'It is present in both (Fruits slide 88).'], ['Present only in dicots', 'It is present in both (Fruits slide 88).'], ['Absent in both', 'It is present in both (Fruits slide 88).']],
    ['bot2-md-stem', 'r', 'fruits:89', 'A stem cross-section shows scattered vascular bundles and no pith. What is it?', ['A monocot stem', 'Dicot stems have bundles in a circle and a pith (Fruits slide 89).'], ['A dicot stem', 'Dicot stems have bundles in a circle and a pith (Fruits slide 89).'], ['A dicot root', 'A dicot root has a xylem cross (Fruits slide 88).'], ['A woody stem after 3 years', 'The table gives monocot stem (Fruits slide 89).']],
    ['bot2-md-sec', 'r', 'fruits:89', 'Which statement about secondary growth matches the table?', ['Monocots have none; dicots have it if they are shrubs or trees', 'Herbaceous dicots do not (Fruits slide 89).'], ['All dicots have secondary growth', 'Herbaceous dicots do not (Fruits slide 89).'], ['Monocots have secondary growth; dicots do not', 'It is the other way round (Fruits slide 89).'], ['Neither group has secondary growth', 'Woody dicots do (Fruits slide 89).']],
    ['bot2-md-flower', 'r', 'fruits:89', 'A flower has its parts in 5s. Which group does that point to?', ['Dicot', 'Dicot parts are in 4s or 5s (Fruits slide 89).'], ['Monocot', 'Monocot parts are in 3s (Fruits slide 89).'], ['Either equally', 'The table splits them: 3s vs 4s or 5s (Fruits slide 89).'], ['Neither', 'The table gives 4s or 5s for dicots (Fruits slide 89).']],
    ['bot2-md-cortex', 'r', 'fruits:88', 'In which root is the cortex described as thicker?', ['Dicot root', 'Present in both; thicker in dicots (Fruits slide 88).'], ['Monocot root', 'The table marks dicot as thicker (Fruits slide 88).'], ['Neither root has a cortex', 'Both have one (Fruits slide 88).'], ['Only woody stems', 'The question is about roots (Fruits slide 88).']]
  ]
};
