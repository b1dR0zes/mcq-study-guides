/* 2.3 Modified stems. Source: Stems slides 14–23. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'modified-stems',
  number: '2.3',
  title: 'Modified stems',
  pages: [14, 23],
  intro: { html: 'Some stems are changed for storage, climbing or spreading. Four grow underground (<b>tuber</b>, <b>bulb</b>, <b>corm</b>, <b>rhizome</b>); <b>tendrils</b> help climbing and <b>stolons</b> spread new plants.', page: [14, 21] },
  quick: [
    {
      type: 'figureGrid',
      id: 'mod-stem-icons',
      title: 'Six modified stems',
      page: [14, 21],
      big: true,
      items: [
        { svg: ICON.stuber, label: 'Tuber', value: 'Swollen; eyes store starch' },
        { svg: ICON.bulb, label: 'Bulb', value: 'Fleshy leaf layers' },
        { svg: ICON.corm, label: 'Corm', value: 'Solid stem tissue' },
        { svg: ICON.rhizome, label: 'Rhizome', value: 'Horizontal, underground' },
        { svg: ICON.tendril, label: 'Tendril', value: 'Coils, touch-sensitive' },
        { svg: ICON.stolon, label: 'Stolon', value: 'Runner; new plants at nodes' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'stem-mod-table',
      title: 'Tuber, bulb, corm, rhizome',
      page: [22, 23],
      columns: [{ label: 'Feature' }, { label: 'Stem tuber', recall: true }, { label: 'Bulb', recall: true }, { label: 'Corm', recall: true }, { label: 'Rhizome', recall: true }],
      rows: [
        ['Definition', 'Swollen, thickened underground stem', 'Short, vertical underground stem with fleshy leaves', 'Solid, swollen vertical underground stem', 'Horizontal underground stem'],
        ['Shape', 'Irregular, rounded', 'Round to teardrop', 'Round, flattened', 'Elongated, horizontal'],
        ['Main storage tissue', 'Stem tissue (parenchyma)', 'Fleshy leaf bases (scales)', 'Stem tissue', 'Stem tissue'],
        ['Eyes or buds', 'Yes (eyes = nodes with buds)', 'Yes (at base of scales)', 'Yes (at top and base)', 'Yes (nodes along length)'],
        ['Leaves', 'No (reduced to scales)', 'Yes (fleshy scales)', 'Yes (dry, papery scales)', 'Yes (small, dry scales)'],
        ['Example', 'Potato (<i>Solanum tuberosum</i>)', 'Onion (<i>Allium cepa</i>), garlic (<i>Allium sativum</i>)', 'Taro (<i>Colocasia esculenta</i>), gladiolus', 'Ginger (<i>Zingiber officinale</i>), turmeric (<i>Curcuma longa</i>)']
      ]
    },
    {
      type: 'photos',
      id: 'mod-stem-photos',
      title: 'Recognize them',
      page: [14, 21],
      items: [
        { src: 'bot/potato.jpg', name: 'Potato', sci: 'Solanum tuberosum', note: 'Tuber (eyes sprouting)' },
        { src: 'bot/bulbs.jpg', name: 'Onion plants', note: 'Bulbs' },
        { src: 'bot/onion-bulb.jpg', name: 'Onion, cut', sci: 'Allium cepa', note: 'Bulb: fleshy layers' },
        { src: 'bot/garlic.jpg', name: 'Garlic', sci: 'Allium sativum', note: 'Bulb' },
        { src: 'bot/corms.jpg', name: 'Gladiolus', note: 'Corms' },
        { src: 'bot/rhizome.jpg', name: 'Rhizome', note: 'Mother plant and suckers (drawing)' },
        { src: 'bot/tendril.jpg', name: 'Tendril', note: 'Coils around supports' },
        { src: 'bot/stolon.jpg', name: 'Stolon', note: 'Runner with new plants (drawing)' }
      ],
      caption: 'Photos and drawings from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>B</b>ulb = <b>B</b>ase of fleshy leaves (layers). <b>C</b>orm = <b>C</b>ompact stem, no layers. <b>R</b>hizome = <b>R</b>uns sideways underground. <b>S</b>tolon = <b>S</b>urface runner.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'A <b>bulb</b> stores in fleshy <b>leaves</b>; a <b>corm</b> stores in <b>stem</b> tissue.', page: [17, 22] },
        { html: 'Stem tubers have <b>eyes</b> (nodes with buds); root tubers lack nodes, internodes and eyes (see <a href="@ch01/root-modifications#mod-table">1.6</a>).', page: 23 },
        { html: 'Stolons can be above or <b>just below</b> the soil; rhizomes are <b>underground</b> and horizontal.', page: [19, 21] },
        { html: 'Tendrils can be specialized <b>stems or leaves</b>.', page: 20 }
      ]
    }
  ],
  full: [
    {
      id: 'tuber',
      title: 'Tubers',
      page: 14,
      groups: [['Tubers', ['Enlarged, fleshy, underground stems that store nutrients, particularly starch, and support growth during dormant periods.', 'Characteristics: nutrient storage, eyes (buds), swollen appearance.']]]
    },
    {
      id: 'bulb',
      title: 'Bulbs',
      page: [15, 16],
      groups: [['Bulbs', [
        ['Short, underground stems surrounded by fleshy, modified leaves that store nutrients.', 15],
        ['Layered structure: the fleshy leaves are arranged in layers around a central bud.', 15],
        ['Short stem.', 15],
        ['Dormancy and regrowth: bulbs often enter a dormant phase in harsh conditions.', 15],
        ['Onion and garlic are pictured.', 16]
      ]]]
    },
    {
      id: 'corm',
      title: 'Corms',
      page: [17, 18],
      groups: [['Corms', [
        ['A short, thickened underground stem that serves as a storage organ.', 17],
        ['Unlike a bulb, which is made of layers of fleshy leaves, a corm is made mostly of stem tissue.', 17],
        ['Taro is an example; its corm is edible and a staple food in many tropical regions.', 17],
        ['The slide figures label node, internode, scale leaf, corm, daughter corm and adventitious root; gladiolus corms are pictured.', [17, 18]]
      ]]]
    },
    {
      id: 'rhizome-tendril-stolon',
      title: 'Rhizomes, tendrils and stolons',
      page: [19, 21],
      groups: [
        ['Rhizomes', [['Underground horizontal stems growing just beneath the soil surface; they can produce new shoots and roots from their nodes.', 19], ['Characteristics: underground growth, storage function, vegetative propagation.', 19]]],
        ['Tendrils', [['Specialized, thread-like stems or leaves that coil around objects to support climbing plants.', 20], ['They help the plant climb toward light, are sensitive to touch, and are thin and flexible so they quickly find and latch onto supports.', 20]]],
        ['Stolons (runners)', [['Horizontal stems that grow above or just below the soil surface and produce new plants at nodes along their length.', 21], ['Horizontal growth outward from the parent plant; roots and shoots develop at nodes, forming new, genetically identical plants (clones); rapid spread.', 21]]]
      ]
    },
    {
      id: 'compare',
      title: 'Comparison table',
      page: [22, 23],
      groups: [['From the table', [
        ['Tuber: swollen, thickened underground stem; irregular, rounded; stores in stem parenchyma.', 22],
        ['Bulb: short, vertical underground stem with fleshy leaves; round to teardrop; stores in fleshy leaf bases (scales).', 22],
        ['Corm: solid, swollen vertical underground stem; round, flattened; stores in stem tissue.', 22],
        ['Rhizome: horizontal underground stem; elongated; stores in stem tissue.', 22],
        ['Buds: tuber eyes are nodes with buds; bulb buds at the base of scales; corm buds at top and base; rhizome nodes along its length.', 23],
        ['Leaves: tuber none (reduced to scales); bulb fleshy scales; corm dry, papery scales; rhizome small, dry scales.', 23],
        ['Examples: potato; onion and garlic; taro and gladiolus; ginger and turmeric.', 23]
      ]]]
    }
  ],
  summary: [
    'Tuber: swollen storage stem with eyes (potato). Bulb: short stem + fleshy leaf layers (onion, garlic).',
    'Corm: solid stem tissue, papery scales (taro, gladiolus). Rhizome: horizontal underground (ginger, turmeric).',
    'Tendrils: touch-sensitive coils (stems or leaves) for climbing. Stolons: runners making clones at nodes.'
  ],
  rapid: [
    ['Modified stem made of fleshy leaf layers around a bud', 'bulb', 15],
    ['Modified stem made mostly of stem tissue (taro)', 'corm', 17],
    ['Underground horizontal stem (ginger)', 'rhizome', 19],
    ['Another name for stolons', 'runners', 21],
    ['What the “eyes” of a potato are', 'nodes with buds', 23],
    ['Scientific name of turmeric', '<i>Curcuma longa</i>', 23],
    ['Scientific name of taro', '<i>Colocasia esculenta</i>', 23]
  ],
  questions: [
    ['bot2-mod-tuber', 'r', 14, 'What do tubers mainly store?', ['Nutrients, particularly starch', 'This is the tuber slide (slide 14).'], ['Water only', 'Water storage is the succulent stem (slide 59).'], ['Fleshy leaves', 'Fleshy leaves belong to bulbs (slide 15).'], ['Seeds', 'The slide names starch (slide 14).']],
    ['bot2-mod-bulb', 'r', 15, 'What surrounds the short stem of a bulb?', ['Fleshy, modified leaves in layers around a central bud', 'This is the bulb slide (slide 15).'], ['Dry, papery scales only', 'Papery scales are on corms (slide 23).'], ['A thick layer of bark', 'Bark belongs to woody stems (slide 12).'], ['Thorns', 'Thorns come from stem tissue (slide 57).']],
    ['bot2-mod-corm', 'u', 17, 'How does a corm differ from a bulb?', ['A corm is mostly stem tissue; a bulb is layers of fleshy leaves', 'This is the corm slide (slide 17).'], ['A corm grows horizontally', 'Rhizomes grow horizontally (slide 19).'], ['A corm has no buds', 'Corms have buds at top and base (slide 23).'], ['A corm grows above ground', 'A corm is an underground stem (slide 17).']],
    ['bot2-mod-rhizome-ex', 'r', 23, 'Which pair are rhizome examples?', ['Ginger and turmeric', 'This is the comparison table (slide 23).'], ['Onion and garlic', 'These are bulbs (slide 23).'], ['Taro and gladiolus', 'These are corms (slide 23).'], ['Potato and sweet potato', 'Potato is a stem tuber (slide 23).']],
    ['bot2-mod-eyes', 'r', 23, 'What are the “eyes” of a stem tuber?', ['Nodes with buds', 'This is the comparison table (slide 23).'], ['Fleshy leaf scales', 'Those store food in bulbs (slide 22).'], ['Lenticels', 'Lenticels are bark openings (slide 7).'], ['Root hairs', 'Root hairs absorb water (Roots slide 24).']],
    ['bot2-mod-tendril', 'r', 20, 'Which describes tendrils?', ['Thread-like stems or leaves that coil around objects and are sensitive to touch', 'This is the tendril slide (slide 20).'], ['Horizontal runners that form clones', 'Those are stolons (slide 21).'], ['Hard, sharp stem tissue', 'Those are thorns (slide 57).'], ['Flattened photosynthetic stems', 'Those are cladodes (slide 58).']],
    ['bot2-mod-stolon', 'r', 21, 'What do stolons produce at their nodes?', ['New, genetically identical plants (clones)', 'Roots and shoots form at nodes (slide 21).'], ['Flowers only', 'The slide describes new plants at nodes (slide 21).'], ['Fleshy storage leaves', 'Those belong to bulbs (slide 15).'], ['Spines', 'Spines come from leaf tissue (slide 57).']],
    ['bot2-mod-bulb-store', 'r', 22, 'Where does a bulb store its food?', ['In fleshy leaf bases (scales)', 'This is the bulb column (slide 22).'], ['In stem parenchyma', 'That is the stem tuber (slide 22).'], ['In the roots', 'The table gives fleshy leaf bases (slide 22).'], ['In dry, papery scales', 'Dry papery scales are corm leaves (slide 23).']],
    ['bot2-h-bulb', 'ap', 22, 'An underground organ is cut open and shows fleshy leaf layers around a central bud on a short stem. It is a:', ['Bulb, like onion', 'Bulb: short stem, fleshy leaves in layers around a central bud (slides 15, 22).'], ['Corm, like taro', 'A corm is mostly stem tissue (slide 17).'], ['Tuber, like potato', 'A tuber stores in stem parenchyma and has eyes (slide 22).'], ['Rhizome, like ginger', 'A rhizome is a horizontal underground stem (slide 22).']],
    ['bot2-h-stolon', 'ap', 21, 'A plant spreads by horizontal stems at or just below the soil surface, making new plants at the nodes. These stems are:', ['Stolons', 'Stolons produce new plants (clones) at nodes along their length (slide 21).'], ['Tendrils', 'Tendrils coil around supports (slide 20).'], ['Corms', 'Corms are vertical storage stems (slide 22).'], ['Bulbs', 'Bulbs are short vertical stems with fleshy leaves (slide 22).']],
    ['bot2-h-store', 'an', 22, 'Potato, onion and taro each store food underground. Where does each store it?', ['Potato in stem parenchyma; onion in fleshy leaf bases; taro in stem tissue', 'Tuber, bulb and corm storage (slides 22–23).'], ['All three in fleshy leaf bases', 'Only the bulb stores in leaf bases (slide 22).'], ['Potato in leaf bases; onion in stem tissue; taro in roots', 'Potato is a stem tuber; onion stores in scales (slide 22).'], ['All three in their roots', 'All three are modified stems (slides 22–23).']],
    ['bot2-h-ev-corm', 'ev', 17, 'A reviewer describes the taro corm as “layers of fleshy leaves, like an onion.” The best evaluation is:', ['Incorrect: a corm is made mostly of stem tissue, unlike the leafy layers of a bulb', 'Stated on the corm slide (slide 17).'], ['Correct: a corm is a type of bulb', 'The slide contrasts the corm with the bulb (slide 17).'], ['Incorrect: taro is a rhizome', 'Taro is given as a corm (slide 17).'], ['Incorrect: a corm has no buds', 'Corm buds are at the top and base (slide 23).']]
  ]
};
