/* 3.2 Types of pistil. Source: Flower slides 6 (ovary type table), 7–9 (monocarpous, apocarpous, syncarpous). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'pistil-types',
  number: '3.2',
  title: 'Types of pistil',
  pages: [6, 9],
  intro: { html: 'Count the carpels, then check if they are <b>separate</b> or <b>fused</b>. One carpel: <b>monocarpous</b>. Several separate: <b>apocarpous</b>. Several fused: <b>syncarpous</b>.', page: [6, 9] },
  quick: [
    {
      type: 'figureGrid',
      id: 'pistil-icons',
      title: 'Three pistil types',
      page: [7, 9],
      big: true,
      items: [
        { svg: ICON.pMono, label: 'Monocarpous', value: 'One carpel' },
        { svg: ICON.pApo, label: 'Apocarpous', value: '2+ separate carpels' },
        { svg: ICON.pSyn, label: 'Syncarpous', value: '2+ fused carpels' }
      ],
      caption: 'Simplified drawings. Pale dots: ovules.'
    },
    {
      type: 'table',
      id: 'ovary-table',
      title: 'Ovary types',
      page: 6,
      columns: [{ label: 'Ovary type' }, { label: 'Carpels', recall: true }, { label: 'Locules', recall: true }, { label: 'Examples', recall: true }, { label: 'Notes' }],
      rows: [
        ['Monocarpous', '1', '1', 'Pea, okra', 'Always one carpel, often one locule'],
        ['Syncarpous (multilocular)', '2+ fused', '2+', 'Tomato, hibiscus', 'Usually as many locules as carpels'],
        ['Syncarpous (unilocular)', '2+ fused', '1', 'Poppy (Papaver)', 'Septa between carpels absent'],
        ['Apocarpous', '2+ separate', '1 each', 'Strawberry', 'Each carpel forms its own']
      ]
    },
    {
      type: 'table',
      id: 'ph-examples',
      title: 'Philippine examples',
      page: [7, 9],
      columns: [{ label: 'Pistil type' }, { label: 'Description', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Monocarpous (single carpel)', 'One carpel makes up the entire pistil', 'Mango (Mangifera indica), avocado'],
        ['Apocarpous (multiple, distinct carpels)', 'Two or more separate carpels, forming individual simple pistils', 'Philippine water lily (Nymphaea pubescens)'],
        ['Syncarpous (multiple, fused carpels)', 'Two or more carpels fused into one compound pistil', 'Gumamela (Hibiscus rosa-sinensis), eggplant (Solanum melongena)']
      ]
    },
    {
      type: 'hook',
      items: ['<b>Mono</b> = one. <b>Apo</b> = apart. <b>Syn</b> = together (as in <b>syn</b>chronize).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Syncarpous can still have <b>one locule</b> if septa are absent (poppy).', page: 6 },
        { html: 'Apocarpous: <b>each</b> carpel is its own simple pistil (water lily, strawberry).', page: [6, 8] }
      ]
    }
  ],
  full: [
    {
      id: 'table',
      title: 'Ovary type table',
      page: 6,
      groups: [['Rows', ['Monocarpous: 1 carpel, 1 locule; pea, okra; always one carpel, often one locule.', 'Syncarpous (multilocular): 2+ fused carpels, 2+ locules; tomato, hibiscus; usually as many locules as carpels.', 'Syncarpous (unilocular): 2+ fused carpels, 1 locule; poppy (Papaver); septa between carpels absent.', 'Apocarpous: 2+ separate carpels, 1 locule each; strawberry; each carpel forms its own.']]]
    },
    {
      id: 'three-types',
      title: 'The three pistil types',
      page: [7, 9],
      groups: [
        ['Monocarpous (single carpel)', [['Consists of only one carpel that makes up the entire pistil.', 7], ['Philippine examples: Mangifera indica (mango) and avocado, which have a simple, monocarpous pistil.', 7]]],
        ['Apocarpous (multiple, distinct carpels)', [['Two or more carpels that are separate from each other, forming individual simple pistils within the flower.', 8], ['Example: Nymphaea pubescens (Philippine water lily); each carpel is independent, forming separate pistils.', 8]]],
        ['Syncarpous (multiple, fused carpels)', [['Two or more carpels fused together into a single, compound pistil.', 9], ['Examples: Hibiscus rosa-sinensis (gumamela) and Solanum melongena (eggplant).', 9]]]
      ]
    }
  ],
  summary: [
    'Monocarpous: 1 carpel (mango, avocado; pea, okra). Apocarpous: 2+ separate carpels (water lily, strawberry). Syncarpous: 2+ fused carpels in one compound pistil (gumamela, eggplant, tomato, poppy).',
    'Syncarpous is multilocular (usually locules = carpels) or unilocular (no septa, e.g. poppy).'
  ],
  rapid: [
    ['Pistil of one carpel', 'monocarpous', 7],
    ['Separate carpels, each its own pistil', 'apocarpous', 8],
    ['Fused carpels, one compound pistil', 'syncarpous', 9],
    ['Syncarpous ovary with one locule (example)', 'poppy (Papaver)', 6],
    ['Philippine apocarpous example', 'water lily (Nymphaea pubescens)', 8]
  ],
  questions: [
    ['bot3-pi-mono', 'r', 7, 'Mango and avocado have which pistil type?', ['Monocarpous', 'One carpel makes the entire pistil (slide 7).'], ['Apocarpous', 'Apocarpous example is the water lily (slide 8).'], ['Syncarpous', 'Syncarpous examples are gumamela and eggplant (slide 9).'], ['Unilocular syncarpous', 'That is poppy (slide 6).']],
    ['bot3-pi-apo', 'r', 8, 'In Nymphaea pubescens each carpel is independent and forms a separate pistil. This is:', ['Apocarpous', 'Multiple, distinct carpels (slide 8).'], ['Syncarpous', 'Syncarpous carpels are fused (slide 9).'], ['Monocarpous', 'Monocarpous has only one carpel (slide 7).'], ['Axile', 'Axile is a placentation type (slide 19).']],
    ['bot3-pi-syn', 'r', 9, 'Which describes a syncarpous pistil?', ['Two or more carpels fused into a single compound pistil', 'Examples: gumamela, eggplant (slide 9).'], ['Two or more separate carpels', 'That is apocarpous (slide 8).'], ['Only one carpel', 'That is monocarpous (slide 7).'], ['No carpels at all', 'Every pistil type here has carpels (slides 7–9).']],
    ['bot3-pi-poppy', 'r', 6, 'Poppy has a syncarpous ovary with one locule. Why only one?', ['Septa between the carpels are absent', 'This is the note on the ovary table (slide 6).'], ['It has only one carpel', 'Poppy has 2+ fused carpels (slide 6).'], ['Its carpels are separate', 'Separate carpels would be apocarpous (slide 6).'], ['It has no ovary', 'The table lists its ovary (slide 6).']],
    ['bot3-pi-locules', 'r', 6, 'In a multilocular syncarpous ovary such as tomato, the number of locules is usually:', ['As many as the carpels', 'This is the note on the table (slide 6).'], ['Always one', 'That is the unilocular type (slide 6).'], ['Twice the carpels', 'The table says as many as the carpels (slide 6).'], ['Zero', 'The table gives 2+ (slide 6).']],
    ['bot3-pi-straw', 'r', 6, 'By ovary type, strawberry is classified as:', ['Apocarpous', '2+ separate carpels, each forming its own (slide 6).'], ['Monocarpous', 'Monocarpous examples are pea and okra (slide 6).'], ['Syncarpous (multilocular)', 'Examples are tomato and hibiscus (slide 6).'], ['Syncarpous (unilocular)', 'The example is poppy (slide 6).']],
    ['bot3-h-lily', 'ap', 8, 'In a Philippine water lily flower, two or more carpels stay separate, each forming its own pistil. The pistil is:', ['Apocarpous', 'Separate carpels forming individual simple pistils; Nymphaea pubescens (slide 8).'], ['Syncarpous', 'Syncarpous carpels are fused into one pistil (slide 9).'], ['Monocarpous', 'A monocarpous pistil has only one carpel (slide 7).'], ['Syncarpous unilocular', 'That is fused carpels with one locule, as in poppy (slide 6).']],
    ['bot3-h-poppy', 'an', 6, 'Poppy and tomato both have syncarpous pistils. What separates them?', ['Poppy is unilocular because the septa are absent; tomato is multilocular, with as many locules as carpels', 'Pistil table (slide 6).'], ['Poppy has one carpel; tomato has many', 'Both have 2 or more fused carpels (slide 6).'], ['Poppy carpels are free; tomato carpels are fused', 'Both are fused (slide 6).'], ['Tomato is unilocular; poppy is multilocular', 'It is the other way round (slide 6).']]
  ]
};
