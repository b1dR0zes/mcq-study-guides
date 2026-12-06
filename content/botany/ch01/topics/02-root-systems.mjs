/* 1.2 Root systems. Source: Roots slides 8–15. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'root-systems',
  number: '1.2',
  title: 'Taproot, fibrous and adventitious roots',
  pages: [8, 15],
  intro: { html: 'Roots come in three types. A <b>taproot</b> has one main root. <b>Fibrous roots</b> are many thin roots from the stem base. <b>Adventitious roots</b> grow from parts that are not roots.', page: 8 },
  quick: [
    {
      type: 'figureGrid',
      id: 'root-types',
      title: 'The three root types',
      page: 8,
      big: true,
      items: [
        { svg: ICON.taproot, label: 'Taproot', value: 'One main root grows straight down' },
        { svg: ICON.fibrous, label: 'Fibrous', value: 'Many thin roots from the stem base' },
        { svg: ICON.adventitious, label: 'Adventitious', value: 'From stems, leaves or old roots' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'root-types-table',
      title: 'Compare the three',
      page: [8, 15],
      columns: [{ label: 'Point' }, { label: 'Taproot', recall: true }, { label: 'Fibrous', recall: true }, { label: 'Adventitious', recall: true }],
      rows: [
        ['Grows from', 'One main, central root growing directly downward', 'Many thin, branching roots from the base of the stem', 'Non-root tissues: stems, leaves, even old roots'],
        ['Trait 1', 'Main root dominance: more developed than the lateral roots', 'Shallow growth near the soil surface: prevents soil erosion', 'Versatility: forms after injury, stress, or when extra support is needed'],
        ['Trait 2', 'Deep penetration: reaches water and nutrients in deeper layers', 'Numerous roots: a dense network absorbs from the topsoil', 'Support: steadies plants where soil is unstable'],
        ['Trait 3', 'Food storage: thicker and fleshy (carrots, beets)', 'Shorter lifespan: roots are short-lived and continuously replaced', 'Reproduction: new plants grow from cuttings'],
        ['Examples', 'Carrot, dandelion, sampaloc', 'Coconut, grass, onion', 'Fortune plant, corn, banyan tree, halilika']
      ]
    },
    {
      type: 'photos',
      id: 'root-type-photos',
      title: 'Recognize them',
      page: [12, 14],
      items: [
        { src: 'bot/grass-roots.jpg', name: 'Grass', sci: 'Poaceae family', note: 'Fibrous' },
        { src: 'bot/onion-roots.jpg', name: 'Onion', sci: 'Allium cepa', note: 'Fibrous' },
        { src: 'bot/corn-roots.jpg', name: 'Corn', sci: 'Zea mays', note: 'Adventitious (drawing)' }
      ],
      caption: 'Photos and drawing from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>Tap</b>root = one tap going straight down. <b>Fib</b>rous = a fibre mop. <b>Advent</b>itious = roots “arrive” from somewhere unusual.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Fibrous roots grow from the <b>base of the stem</b>; adventitious roots grow from <b>non-root tissues</b> such as stems, leaves or old roots.', page: 8 },
        { html: 'Onion is a <b>fibrous</b> example; corn is an <b>adventitious</b> example.', page: [12, 14] }
      ]
    }
  ],
  full: [
    {
      id: 'taproots',
      title: 'Taproots',
      page: [8, 10],
      groups: [
        ['Definition', [['One main, central root that grows directly downward. It is typically thicker and longer than the other roots and serves as the main anchor.', 8]]],
        ['Characteristics', [
          ['Main root dominance: the main root is more developed than the lateral (side) roots.', 9],
          ['Deep penetration: taproots grow deep into the soil, which makes them excellent for reaching water and nutrients in deeper layers.', 9],
          ['Food storage: many plants store food in their taproots, making them thicker and fleshy, as in carrots and beets.', 9]
        ]],
        ['Examples', [['Carrot (<i>Daucus carota</i>).', 9], ['Dandelion (<i>Taraxacum officinale</i>) and sampaloc (<i>Tamarindus indica</i>).', 10]]]
      ]
    },
    {
      id: 'fibrous',
      title: 'Fibrous roots',
      page: [8, 12],
      groups: [
        ['Definition', [['Many thin, branching roots that develop from the base of the stem; the roots spread out more or less evenly.', 8]]],
        ['Characteristics', [
          ['Shallow growth: they spread out near the soil surface, which makes them effective in preventing soil erosion.', 11],
          ['Numerous roots: a dense network that absorbs water and nutrients efficiently from the topsoil.', 11],
          ['Shorter lifespan: individual roots are often short-lived but are continuously replaced by new roots.', 11]
        ]],
        ['Examples', [['Coconut (<i>Cocos nucifera</i>).', 11], ['Grass (Poaceae family) and onion (<i>Allium cepa</i>).', 12]]]
      ]
    },
    {
      id: 'adventitious',
      title: 'Adventitious roots',
      page: [8, 15],
      groups: [
        ['Definition', [['Roots that grow from non-root tissues, such as stems, leaves, or even old roots.', 8]]],
        ['Characteristics', [
          ['Versatility: they form in response to injury, stress, or when the plant needs extra support.', 13],
          ['Support: in some plants they give extra structural support, especially where soil conditions are unstable.', 13],
          ['Reproduction: they can play a role in vegetative reproduction, letting new plants grow from cuttings.', 13]
        ]],
        ['Examples', [['Fortune plant.', 13], ['Corn (<i>Zea mays</i>) and banyan tree (<i>Ficus benghalensis</i>).', 14], ['Halilika.', 15]]]
      ]
    }
  ],
  summary: [
    'Taproot: one main root straight down; dominant, deep, often stores food (carrot, dandelion, sampaloc).',
    'Fibrous: many thin roots from the stem base; shallow, dense, short-lived (coconut, grass, onion).',
    'Adventitious: from stems, leaves or old roots; form after injury or stress, add support, allow cuttings (fortune plant, corn, banyan, halilika).'
  ],
  rapid: [
    ['Root type with one main central root growing straight down', 'taproot', 8],
    ['Root type that helps prevent soil erosion', 'fibrous roots (shallow growth)', 11],
    ['Root type growing from stems, leaves or old roots', 'adventitious roots', 8],
    ['Scientific name of sampaloc', '<i>Tamarindus indica</i>', 10],
    ['Scientific name of banyan tree', '<i>Ficus benghalensis</i>', 14],
    ['Taproots that store food become…', 'thicker and fleshy (carrots, beets)', 9]
  ],
  questions: [
    ['bot1-sys-tap-def', 'r', 8, 'Which root type has one main, central root that grows directly downward?', ['Taproot', 'This is the slide’s definition (slide 8).'], ['Fibrous root', 'Fibrous roots are many thin roots from the stem base (slide 8).'], ['Adventitious root', 'Adventitious roots grow from non-root tissues (slide 8).'], ['Prop root', 'Prop roots are a modification that stabilizes the plant (slide 48).']],
    ['bot1-sys-fib-origin', 'r', 8, 'Where do fibrous roots develop from?', ['The base of the stem', 'Fibrous roots develop from the base of the stem (slide 8).'], ['The tip of the main root', 'Fibrous roots come from the stem base (slide 8).'], ['The leaves', 'Leaves are one source of adventitious roots (slide 8).'], ['The pericycle of a taproot', 'The pericycle forms lateral roots (slide 39).']],
    ['bot1-sys-adv-def', 'r', 8, 'What makes a root adventitious?', ['It grows from a non-root tissue such as a stem or leaf', 'This is the slide’s definition (slide 8).'], ['It stores food', 'Food storage is a taproot trait (slide 9).'], ['It grows deep into the soil', 'Deep penetration is a taproot trait (slide 9).'], ['It is short-lived', 'A short lifespan is a fibrous-root trait (slide 11).']],
    ['bot1-sys-erosion', 'r', 11, 'Which root type is effective in preventing soil erosion?', ['Fibrous roots', 'Their shallow growth near the surface prevents erosion (slide 11).'], ['Taproots', 'Taproots grow deep (slide 9).'], ['Pneumatophores', 'Pneumatophores serve gas exchange (slide 49).'], ['Storage roots', 'Storage roots hold nutrients (slide 45).']],
    ['bot1-sys-deep', 'r', 9, 'Which taproot trait makes taproots excellent at reaching water in deeper soil?', ['Deep penetration', 'Taproots grow deep into the soil (slide 9).'], ['Shorter lifespan', 'That is a fibrous-root trait (slide 11).'], ['Versatility', 'That is an adventitious-root trait (slide 13).'], ['Shallow growth', 'That is a fibrous-root trait (slide 11).']],
    ['bot1-sys-replaced', 'r', 11, 'Which root type has individual roots that are short-lived but continuously replaced?', ['Fibrous roots', 'This is the “shorter lifespan” trait (slide 11).'], ['Taproots', 'Taproots show main root dominance (slide 9).'], ['Buttress roots', 'Buttress roots give stability in shallow soil (slide 51).'], ['Root tubers', 'Root tubers store food and lack nodes (slide 46).']],
    ['bot1-sys-adv-when', 'r', 13, 'When do adventitious roots form, according to the slides?', ['In response to injury, stress, or a need for extra support', 'This is the “versatility” trait (slide 13).'], ['Only when the plant flowers', 'The slide names injury, stress and support (slide 13).'], ['Only in deep soil', 'The slide names injury, stress and support (slide 13).'], ['Only from the root cap', 'They grow from non-root tissues (slide 8).']],
    ['bot1-sys-example-fib', 'r', 12, 'Which of these is given as a fibrous-root example?', ['Onion (<i>Allium cepa</i>)', 'Onion is listed under fibrous roots (slide 12).'], ['Carrot (<i>Daucus carota</i>)', 'Carrot is a taproot (slide 9).'], ['Sampaloc (<i>Tamarindus indica</i>)', 'Sampaloc is a taproot (slide 10).'], ['Banyan tree (<i>Ficus benghalensis</i>)', 'Banyan is an adventitious example (slide 14).']],
    ['bot1-sys-example-adv', 'r', 14, 'Which plant is an adventitious-root example on the slides?', ['Corn (<i>Zea mays</i>)', 'Corn is listed under adventitious roots (slide 14).'], ['Coconut (<i>Cocos nucifera</i>)', 'Coconut is a fibrous example (slide 11).'], ['Dandelion (<i>Taraxacum officinale</i>)', 'Dandelion is a taproot (slide 10).'], ['Grass (Poaceae)', 'Grass is a fibrous example (slide 12).']]
  ]
};
