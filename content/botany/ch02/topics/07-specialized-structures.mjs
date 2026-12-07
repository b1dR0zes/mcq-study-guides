/* 2.7 Thorns, spines, prickles, cladodes and succulent stems. Source: Stems slides 57–59. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'specialized-structures',
  number: '2.7',
  title: 'Thorns, spines, prickles and other specialized stems',
  pages: [57, 59],
  intro: { html: 'Sharp points come from three different tissues: <b>spines</b> from leaf tissue, <b>thorns</b> from stem tissue, <b>prickles</b> from neither (dermal tissue). Cacti also show <b>cladodes</b> and <b>succulent stems</b>.', page: [57, 59] },
  quick: [
    {
      type: 'figureGrid',
      id: 'sharp-points',
      title: 'Where each sharp point comes from',
      page: 57,
      big: true,
      items: [
        { svg: ICON.thorn, label: 'Thorn', value: 'From stem tissue' },
        { svg: ICON.spine, label: 'Spine', value: 'From leaf tissue' },
        { svg: ICON.prickle, label: 'Prickle', value: 'From neither: corky projection of dermal tissue' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'sharp-table',
      title: 'Specialized stem structures',
      page: [57, 59],
      columns: [{ label: 'Structure' }, { label: 'Origin or adaptation', recall: true }],
      rows: [
        ['Thorn', 'Derived from stem tissue'],
        ['Spine', 'Derived from leaf tissue'],
        ['Prickle', 'Neither leaf nor stem: corky projections from the plant’s skin (dermal tissue)'],
        ['Cladode / phylloclade', 'Stem adapted for photosynthesis (e.g. cacti)'],
        ['Succulent stem', 'Water storage adaptation (e.g. cacti)']
      ]
    },
    {
      type: 'figureGrid',
      id: 'cactus-stems',
      title: 'Two cactus adaptations',
      page: [58, 59],
      items: [
        { svg: ICON.cladode, label: 'Cladode', value: 'Photosynthetic stem' },
        { svg: ICON.succ, label: 'Succulent stem', value: 'Stores water' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'photos',
      id: 'spec-photos',
      title: 'Recognize them',
      page: [57, 59],
      items: [
        { src: 'bot/prickles.jpg', name: 'Prickles', note: 'Dermal tissue' },
        { src: 'bot/thorns.jpg', name: 'Thorns', note: 'Stem tissue' },
        { src: 'bot/spines.jpg', name: 'Spines', note: 'Leaf tissue' },
        { src: 'bot/cladode.jpg', name: 'Cladode', note: 'Photosynthetic stem' },
        { src: 'bot/succulent.jpg', name: 'Succulent stem', note: 'Water storage' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>S</b>pine = <b>S</b>hrunken leaf. <b>T</b>horn = <b>T</b>wig (stem). <b>P</b>rickle = <b>P</b>eel (skin).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Spines come from <b>leaf</b> tissue, not stem tissue: thorns are the stem ones.', page: 57 },
        { html: 'Prickles are <b>neither</b> leaf nor stem; they come from the dermal tissue.', page: 57 },
        { html: 'Cacti appear twice: cladodes (photosynthesis) and succulent stems (water storage).', page: [58, 59] }
      ]
    }
  ],
  full: [
    {
      id: 'sharp',
      title: 'Thorns, spines and prickles',
      page: 57,
      groups: [
        ['Origins', ['Spines are derived from leaf tissue.', 'Thorns are derived from stem tissue.', 'Prickles come from neither; they are corky projections from a plant’s skin, or dermal tissue.']],
        ['Figure', ['Photos label prickles, thorns and spines side by side.']]
      ]
    },
    {
      id: 'cactus',
      title: 'Cladodes and succulent stems',
      page: [58, 59],
      groups: [
        ['Cladodes / phylloclades', [['Stems adapted for photosynthesis (e.g. cacti).', 58]]],
        ['Succulent stems', [['Water storage adaptation (e.g. cacti).', 59]]]
      ]
    }
  ],
  summary: [
    'Spine = leaf tissue. Thorn = stem tissue. Prickle = neither; corky projection of dermal tissue.',
    'Cladode (phylloclade) = photosynthetic stem. Succulent stem = water storage. Both: cacti.'
  ],
  rapid: [
    ['Sharp point derived from leaf tissue', 'spine', 57],
    ['Sharp point derived from stem tissue', 'thorn', 57],
    ['Corky projection from dermal tissue', 'prickle', 57],
    ['Stem adapted for photosynthesis', 'cladode (phylloclade)', 58],
    ['Stem adapted for water storage', 'succulent stem', 59]
  ],
  questions: [
    ['bot2-sp-spine', 'r', 57, 'From which tissue are spines derived?', ['Leaf tissue', 'This is on the specialized structures slide (slide 57).'], ['Stem tissue', 'Thorns come from stem tissue (slide 57).'], ['Dermal tissue only', 'Prickles come from dermal tissue (slide 57).'], ['Root tissue', 'The slide gives leaf tissue (slide 57).']],
    ['bot2-sp-thorn', 'r', 57, 'From which tissue are thorns derived?', ['Stem tissue', 'This is on the specialized structures slide (slide 57).'], ['Leaf tissue', 'Spines come from leaf tissue (slide 57).'], ['Dermal tissue', 'Prickles come from dermal tissue (slide 57).'], ['Cork tissue', 'The slide gives stem tissue (slide 57).']],
    ['bot2-sp-prickle', 'r', 57, 'What are prickles?', ['Corky projections from the plant’s skin (dermal tissue), from neither leaf nor stem', 'This is on the slide (slide 57).'], ['Modified leaves', 'Those are spines (slide 57).'], ['Modified branches', 'Thorns come from stem tissue (slide 57).'], ['Modified roots', 'The slide says dermal tissue (slide 57).']],
    ['bot2-sp-cladode', 'r', 58, 'What is a cladode (phylloclade)?', ['A stem adapted for photosynthesis', 'Example: cacti (slide 58).'], ['A stem adapted for water storage', 'That is a succulent stem (slide 59).'], ['A leaf turned into a spine', 'That is a spine (slide 57).'], ['An underground storage stem', 'Those are tubers, bulbs, corms, rhizomes (slides 14–19).']],
    ['bot2-sp-succ', 'r', 59, 'Which adaptation do succulent stems show?', ['Water storage', 'Example: cacti (slide 59).'], ['Photosynthesis in place of leaves', 'That is a cladode (slide 58).'], ['Climbing by tendrils', 'Tendrils help climbing plants (slide 20).'], ['Gas exchange through lenticels', 'Lenticels handle gas exchange (slide 7).']],
    ['bot2-h-prickle', 'ap', 57, 'A sharp outgrowth on a stem comes from the plant’s skin, not from a leaf or a stem. It is a:', ['Prickle', 'Prickles are corky projections of the dermal tissue (slide 57).'], ['Spine', 'Spines come from leaf tissue (slide 57).'], ['Thorn', 'Thorns come from stem tissue (slide 57).'], ['Tendril', 'Tendrils coil around supports (slide 20).']],
    ['bot2-h-ev-spine', 'ev', 57, 'A student calls a sharp structure that developed from a leaf a “thorn.” Evaluate:', ['Incorrect: leaf-derived points are spines; thorns are derived from stem tissue', 'Origins of spines and thorns (slide 57).'], ['Correct: thorns come from leaves', 'Thorns come from stem tissue (slide 57).'], ['Incorrect: it is a prickle, from leaf tissue', 'Prickles come from dermal tissue (slide 57).'], ['Correct: thorn and spine mean the same', 'The slide gives them different origins (slide 57).']]
  ]
};
