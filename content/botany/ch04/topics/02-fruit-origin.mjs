/* 4.2 Simple, aggregate and multiple fruits. Source: Fruits slides 8–11 (pistils, ovary table), 12–16 (classification), 17–23 (simple and aggregate examples), 24–36 (inflorescences and multiple fruits). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'fruit-origin',
  number: '4.2',
  title: 'Simple, aggregate and multiple fruits',
  pages: [8, 36],
  intro: { html: 'Classify by <b>origin</b>: how many flowers, and how many carpels? One ovary of one flower: <b>simple</b>. Many separate carpels of one flower: <b>aggregate</b>. Ovaries of many flowers (an inflorescence): <b>multiple</b>.', page: [12, 14] },
  quick: [
    {
      type: 'figureGrid',
      id: 'origin-icons',
      title: 'Three fruit types by origin',
      page: [12, 14],
      big: true,
      items: [
        { svg: ICON.oSimple, label: 'Simple', value: '1 flower, 1 ovary (mono- or syncarpous)' },
        { svg: ICON.oAggregate, label: 'Aggregate', value: '1 flower, many separate carpels' },
        { svg: ICON.oMultiple, label: 'Multiple', value: 'Many flowers (inflorescence)' }
      ],
      caption: 'Simplified drawings. Left of each arrow: pistil(s) or flowers; right: the fruit.'
    },
    {
      type: 'table',
      id: 'origin-table',
      title: 'Type of fruit by origin',
      page: 13,
      columns: [{ label: 'Type' }, { label: 'Origin', recall: true }, { label: 'Flowers', recall: true }, { label: 'Carpels', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Simple', 'Single ovary of one flower', '1', '1 (mono) or fused (sync)', 'Tomato, mango, pea'],
        ['Aggregate', 'Several carpels of one flower', '1', 'Many, separate (apo)', 'Strawberry, raspberry, atis'],
        ['Multiple', 'Ovaries of many flowers (inflorescence)', 'Many', 'Many', 'Pineapple, jackfruit, mulberry']
      ]
    },
    {
      type: 'table',
      id: 'pistil-table',
      title: 'Pistil type, locules and placentation',
      page: 10,
      columns: [{ label: 'Pistil' }, { label: 'Carpels and locules', recall: true }, { label: 'Placentation', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Monocarpous', '1 carpel (always), 1 locule (often); 1 stigma and style; 1 or more ovules', 'Marginal, basal', 'Pea, okra'],
        ['Syncarpous (multilocular)', '2+ fused carpels; locules = carpels; 1 fused style; compound or lobed stigma', 'Axile', 'Tomato, hibiscus'],
        ['Syncarpous (unilocular)', '2+ fused carpels; 1 locule due to loss of septa', 'Parietal, free central', 'Poppy (Papaver)'],
        ['Apocarpous', '2+ separate carpels, each with its own stigma and style; usually 1 ovule per carpel; each carpel forms its own fruitlet', 'Marginal, basal', 'Rose (5–20 carpels), strawberry (many), Calotropis (2)']
      ]
    },
    {
      type: 'photos',
      id: 'origin-photos',
      title: 'Recognize them',
      page: [17, 36],
      items: [
        { src: 'bot/fr-avocado.jpg', name: 'Avocado', note: 'Simple fruit' },
        { src: 'bot/fr-guyabano.jpg', name: 'Guyabano', sci: 'Anona muricata', note: 'Shown after the simple-fruit slide' },
        { src: 'bot/fr-strawberry.jpg', name: 'Strawberry', note: 'Aggregate fruit' },
        { src: 'bot/fr-mulberry.jpg', name: 'Black mulberry', sci: 'Morus nigra', note: 'Multiple fruit from a catkin' },
        { src: 'bot/fr-jackfruit.jpg', name: 'Jackfruit', sci: 'Artocarpus heterophyllus', note: 'Multiple fruit from a catkin' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>A</b>ggregate = <b>A</b>pocarpous (one flower, carpels <b>a</b>part). <b>M</b>ultiple = <b>M</b>any flowers.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Aggregate and multiple both look like clusters. Count <b>flowers</b>: one flower = aggregate; many flowers = multiple.', page: 13 },
        { html: 'Multiple fruits come from <b>spadix and catkin</b> inflorescences (pineapple is a spike on slide 27).', page: [14, 27] },
        { html: 'Pineapple is a <b>sorosis</b>: unit fruits are fleshy berries fused along a central axis.', page: [30, 31] }
      ]
    }
  ],
  full: [
    {
      id: 'pistils',
      title: 'Pistils and ovaries',
      page: [8, 11],
      groups: [
        ['Pistil figures', [['Simple pistil: transverse and longitudinal sections showing marginal placentation.', 8], ['Compound pistil with 2 fused carpels: stigma, style, locule.', 9], ['Drawing: monocarpous (1 carpel), apocarpous (multiple unfused carpels), syncarpous (increasingly fused carpels, each with 3 locules or chambers).', 11]]],
        ['Ovary table', [
          ['Monocarpous: 1 or more ovules; 1 stigma and style; 1 carpel (always); 1 locule (often); pea, okra; marginal or basal placentation.', 10],
          ['Syncarpous (multilocular): more than 1 ovule; stigma 1 compound or as many lobes as carpels; style 1 fused; 2+ fused carpels; locules equal the carpels; tomato, hibiscus; axile.', 10],
          ['Syncarpous (unilocular): 1 locule due to loss of septa; poppy (Papaver); parietal or free central.', 10],
          ['Apocarpous: usually 1 ovule per carpel; 1 stigma and style per separate carpel; rose: 5–20 separate carpels give 5–20 locules; strawberry: many carpels, many locules; Calotropis (milkweed): 2 carpels, 2 locules; marginal or basal; each carpel forms its own fruitlet.', 10]
        ]]
      ]
    },
    {
      id: 'classify',
      title: 'Classification of fruits',
      page: [12, 16],
      groups: [
        ['Three ways', [['Origin: from one flower with a single pistil of one carpel (monocarpous) or fused carpels (syncarpous) = simple; from a single flower with many separate carpels (apocarpous gynoecium) = aggregate, each carpel a small fruitlet clustered on one receptacle; from an inflorescence (catkin, spadix) = multiple.', 12], ['Tissue composition: flesh from the ovary (true) or from other parts (accessory).', 12], ['Texture: dry (dehiscent or indehiscent) or fleshy (drupe, berry, pepo, hesperidium, pome).', 12]]],
        ['Origin table', [['Simple: single ovary of one flower; 1 flower; 1 or fused carpels; tomato, mango, pea.', 13], ['Aggregate: several carpels of one flower; 1 flower; many separate carpels; strawberry, raspberry, atis.', 13], ['Multiple: ovaries of many flowers; many flowers and carpels; pineapple, jackfruit, mulberry.', 13]]],
        ['Summary slide', [['Simple: 1 ovary or fused carpels of a single flower. Aggregate: multiple separate carpels of a single flower. Multiple: spadix and catkin inflorescence.', 14]]],
        ['Textbook tables', [['Simple fruit: one flower, single or fused carpels. Aggregate: one flower, several unfused carpels, becomes a cluster of several fruits. Multiple: individually pollinated flowers fuse.', 15], ['Simple: derived from one flower with one carpel (olive, cherry, peach, plum, coconut, grape, tomato, pepper, eggplant, apple, pear). Aggregate: one flower with many separate carpels (blackberry, strawberry, raspberry, magnolia). Multiple: tightly clustered flowers whose ovaries fuse as the fruit develops (pineapple, fig).', 16]]]
      ]
    },
    {
      id: 'examples',
      title: 'Examples on the slides',
      page: [17, 36],
      groups: [
        ['Simple', [['Avocado fruit and flower.', 17], ['Anona muricata.', [18, 19]], ['Anona squamosa.', 20]]],
        ['Aggregate', [['Strawberry; its flower has a gynoecium of many free simple carpels on the receptacle.', [21, 22]], ['Multiple ovaries per flower: whole flower, cross section, whole fruit.', 23]]],
        ['Inflorescences behind multiple fruits', [['Inflorescence photos and drawings.', [24, 25]], ['Spadix: Anthurium schlechtendalii.', 26], ['Spike: Ananas comosus (pineapple).', 27]]],
        ['Multiple fruit', [['Pineapple: outline of a single flower, bract, remnants of petals.', 28], ['Pineapple: receptacle and ovaries develop into the fruit; individual berry-like fruits.', 29], ['Sorosis of pineapple: crown of scale leaves, ovaries, seeds, axis, perianth and bract.', 30], ['Multiple fruits develop from several flowers whose carpels stay together to resemble a single fruit. Sorosis: a multiple fruit in which the unit fruits are fleshy berries later fused along a central axis.', 31], ['In pineapple (Ananas) each flower is subtended by a persistent bract; each fruit has edible parts from portions of the bracts and sepals; the hard, scaly outer part is the upper part of the bracts.', 32], ['Zea mays: male and female inflorescences; female flower drawing.', [33, 34]], ['Catkin: Morus nigra (black mulberry); the female catkin is made of individual pistils, each with stigma, style and ovary.', 35], ['Catkin: Artocarpus heterophyllus (jackfruit).', 36]]]
      ]
    }
  ],
  summary: [
    'Simple: one ovary of one flower (tomato, mango, pea). Aggregate: separate carpels of one flower on one receptacle (strawberry, raspberry, atis). Multiple: ovaries of many flowers, from a catkin or spadix (pineapple, jackfruit, mulberry).',
    'Monocarpous: marginal or basal placentation. Syncarpous multilocular: axile. Syncarpous unilocular: parietal or free central. Apocarpous: each carpel its own fruitlet.',
    'Sorosis: multiple fruit of fleshy berries fused on an axis (pineapple).'
  ],
  rapid: [
    ['Fruit from many separate carpels of one flower', 'aggregate', 13],
    ['Fruit from the ovaries of many flowers', 'multiple', 13],
    ['Three aggregate examples', 'strawberry, raspberry, atis', 13],
    ['Three multiple examples', 'pineapple, jackfruit, mulberry', 13],
    ['Multiple fruit of berries fused on a central axis', 'sorosis', 31],
    ['Placentation of a syncarpous multilocular ovary', 'axile', 10],
    ['Why a unilocular syncarpous ovary has one locule', 'loss of septa', 10]
  ],
  questions: [
    ['bot4-or-agg', 'r', 13, 'Strawberry, raspberry and atis are which fruit type by origin?', ['Aggregate', 'Several separate carpels of one flower (slide 13).'], ['Simple', 'Simple examples are tomato, mango, pea (slide 13).'], ['Multiple', 'Multiple examples are pineapple, jackfruit, mulberry (slide 13).'], ['Accessory only', 'Accessory is a tissue class, not origin (slide 15).']],
    ['bot4-or-mult', 'r', 13, 'A multiple fruit develops from:', ['The ovaries of many flowers (an inflorescence)', 'Examples: pineapple, jackfruit, mulberry (slide 13).'], ['A single ovary of one flower', 'That is a simple fruit (slide 13).'], ['Several carpels of one flower', 'That is an aggregate fruit (slide 13).'], ['The receptacle only', 'The table gives ovaries of many flowers (slide 13).']],
    ['bot4-or-simple', 'r', 13, 'Which set are all simple fruits?', ['Tomato, mango, pea', 'Single ovary of one flower (slide 13).'], ['Strawberry, raspberry, atis', 'These are aggregate (slide 13).'], ['Pineapple, jackfruit, mulberry', 'These are multiple (slide 13).'], ['Strawberry, pineapple, mango', 'Strawberry is aggregate and pineapple multiple (slide 13).']],
    ['bot4-or-infl', 'r', 14, 'Multiple fruits develop from which inflorescences?', ['Spadix and catkin', 'This is on slide 14 (also slide 12).'], ['Umbel and corymb', 'The slide names spadix and catkin (slide 14).'], ['Raceme and panicle', 'The slide names spadix and catkin (slide 14).'], ['Solitary flowers', 'Multiple fruits need many flowers (slide 13).']],
    ['bot4-or-sorosis', 'r', 31, 'What is a sorosis?', ['A multiple fruit whose unit fruits are fleshy berries fused along a central axis', 'Pineapple is the example (slides 30, 31).'], ['An aggregate fruit on a flat receptacle', 'That is a pomarium (slide 39).'], ['A dry fruit that splits on two sutures', 'That is a legume (slide 57).'], ['A single-seeded drupe', 'Drupes are fleshy simple fruits (slide 44).']],
    ['bot4-or-axile', 'r', 10, 'Which placentation goes with a syncarpous multilocular ovary such as tomato?', ['Axile', 'Locules equal the carpels (slide 10).'], ['Parietal or free central', 'That is the unilocular syncarpous ovary (slide 10).'], ['Marginal or basal', 'That is monocarpous or apocarpous (slide 10).'], ['None', 'The table gives axile (slide 10).']],
    ['bot4-or-uniloc', 'u', 10, 'Why does poppy’s syncarpous ovary have only 1 locule?', ['Loss of septa', 'This is on the ovary table (slide 10).'], ['It has only 1 carpel', 'It has 2+ fused carpels (slide 10).'], ['Its carpels are separate', 'Separate carpels would be apocarpous (slide 10).'], ['It has no ovules', 'It has more than 1 ovule (slide 10).']],
    ['bot4-or-pine', 'r', 32, 'In pineapple, the hard, scaly outer part of the fruit is made of:', ['The upper part of the bracts', 'Each flower has a persistent bract (slide 32).'], ['The seed coats', 'The slide names the bracts (slide 32).'], ['The petals', 'The slide names the bracts (slide 32).'], ['The receptacle only', 'The slide names the bracts (slide 32).']],
    ['bot4-h-straw', 'ap', 22, 'A fruit forms from one flower whose gynoecium has many free, simple carpels on the receptacle. By origin, it is:', ['Aggregate, like strawberry', 'One flower with many separate carpels = aggregate; strawberry (slides 13, 21–22).'], ['Multiple, like pineapple', 'Multiple fruits come from many flowers (slide 13).'], ['Simple, like mango', 'Simple fruits come from a single ovary (slide 13).'], ['Simple, like pea', 'Pea is a simple fruit from one carpel (slide 13).']],
    ['bot4-h-aggmult', 'an', 13, 'Strawberry and pineapple are both made of many small units. What separates them by origin?', ['Strawberry comes from many carpels of one flower (aggregate); pineapple from the ovaries of many flowers (multiple)', 'Origin table (slide 13).'], ['Each comes from the carpels of one flower', 'Pineapple comes from many flowers (slide 13).'], ['Strawberry is multiple; pineapple is aggregate', 'It is the other way round (slide 13).'], ['Each is a simple fruit', 'Neither is from a single ovary of one flower (slide 13).']]
  ]
};
