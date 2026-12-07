/* 3.5 Symmetry; complete vs incomplete; perfect vs imperfect. Source: Flower slides 24, 26, 27, 29; Question Time slides 25, 28, 30. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'symmetry-classes',
  number: '3.5',
  title: 'Symmetry, complete and perfect flowers',
  pages: [24, 29],
  intro: { html: 'Three yes/no checks. <b>Symmetry</b>: how many planes cut it into equal halves? <b>Complete</b>: are all four whorls there? <b>Perfect</b>: are both stamens and carpels there?', page: [24, 27] },
  quick: [
    {
      type: 'figureGrid',
      id: 'sym-icons',
      title: 'Floral symmetry',
      page: 24,
      big: true,
      items: [
        { svg: ICON.symActino, label: 'Actinomorphic (radial)', value: 'Equal halves along multiple planes' },
        { svg: ICON.symZygo, label: 'Zygomorphic (bilateral)', value: 'Equal halves along only one plane' }
      ],
      caption: 'Simplified front views. Dashed lines: planes that give equal halves.'
    },
    {
      type: 'figureGrid',
      id: 'whorl-icons',
      title: 'Complete vs incomplete, perfect vs imperfect',
      page: [26, 29],
      items: [
        { svg: ICON.complete, label: 'Complete', value: 'All four whorls' },
        { svg: ICON.incomplete, label: 'Incomplete', value: 'Lacks a whorl (here: petals)' },
        { svg: ICON.staminate, label: 'Imperfect: stamens only', value: 'Unisexual (male)' },
        { svg: ICON.pistillate, label: 'Imperfect: carpels only', value: 'Unisexual (female)' }
      ],
      caption: 'Simplified long sections. The complete flower is also perfect: it has stamens and carpels.'
    },
    {
      type: 'table',
      id: 'class-table',
      title: 'Classification of flowers by morphology',
      page: [24, 27],
      columns: [{ label: 'Pair' }, { label: 'Definition', recall: true }, { label: 'Example', recall: true }],
      rows: [
        ['Actinomorphic (radial symmetry)', 'Equal halves along multiple planes', 'Lily, hibiscus'],
        ['Zygomorphic (bilateral symmetry)', 'Equal halves along only one plane', 'Orchid, pea flower'],
        ['Complete flower', 'All four whorls: sepals, petals, stamens, carpels', 'Hibiscus'],
        ['Incomplete flower', 'Lacks one or more whorls', 'Grass flowers (lack petals)'],
        ['Perfect flower', 'Both stamens and carpels (bisexual)', 'Rose'],
        ['Imperfect flower', 'Stamens or carpels, but not both (unisexual)', 'Squash (male and female flowers)']
      ]
    },
    {
      type: 'photos',
      id: 'sym-photos',
      title: 'Recognize them',
      page: 24,
      items: [
        { src: 'bot/fl-hibiscus.jpg', name: 'Hibiscus', note: 'Actinomorphic; also complete' },
        { src: 'bot/fl-zygo.jpg', name: 'Zygomorphic flower', note: 'Photo on the symmetry slide' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['Complete is about <b>all four</b> whorls; perfect is about <b>sex parts only</b>. Every complete flower is perfect, but a perfect flower can still miss its petals.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Zygomorphic = <b>bilateral</b>; actinomorphic = <b>radial</b>. Same thing, two names.', page: 24 },
        { html: 'True: all complete flowers are perfect. True: a perfect flower is not necessarily complete.', page: 30 }
      ]
    }
  ],
  full: [
    {
      id: 'symmetry',
      title: 'Symmetry in flowers',
      page: 24,
      groups: [
        ['Actinomorphic (radial symmetry)', ['The flower can be divided into equal halves along multiple planes. Examples: lily, hibiscus.']],
        ['Zygomorphic (bilateral symmetry)', ['The flower can be divided into equal halves along only one plane. Examples: orchid, pea flower.']]
      ]
    },
    {
      id: 'complete-perfect',
      title: 'Complete and perfect flowers',
      page: [26, 29],
      groups: [
        ['Complete vs incomplete', [['Complete flower: contains all four whorls (sepals, petals, stamens, carpels). Example: hibiscus.', 26], ['Incomplete flower: lacks one or more whorls. Example: grass flowers (lack petals).', 26]]],
        ['Perfect vs imperfect', [['Perfect flower: contains both stamens and carpels (bisexual). Example: rose.', 27], ['Imperfect flower: has either stamens or carpels, but not both (unisexual). Example: squash (male and female flowers).', 27]]],
        ['Figure', [['A labelled perfect flower (stigma, style, ovules, ovary, pistil, petal, anther, filament, stamen, sepal, peduncle) beside two imperfect flowers left for you to name.', 29]]]
      ]
    }
  ],
  summary: [
    'Actinomorphic (radial): many planes (lily, hibiscus). Zygomorphic (bilateral): one plane (orchid, pea).',
    'Complete: all 4 whorls (hibiscus). Incomplete: missing a whorl (grass, no petals).',
    'Perfect: stamens and carpels, bisexual (rose). Imperfect: one or the other, unisexual (squash).'
  ],
  rapid: [
    ['Symmetry with many planes', 'actinomorphic (radial)', 24],
    ['Symmetry with one plane', 'zygomorphic (bilateral)', 24],
    ['Flower with all four whorls', 'complete', 26],
    ['Grass flowers lack', 'petals (incomplete)', 26],
    ['Flower with stamens and carpels', 'perfect (bisexual)', 27],
    ['Squash flowers are', 'imperfect (unisexual)', 27]
  ],
  questions: [
    ['bot3-sy-one', 'r', 25, 'A flower can be divided into equal halves in only one direction. Which term fits?', ['Zygomorphic (bilateral symmetry)', 'One plane only (slides 24, 25).'], ['Actinomorphic (radial symmetry)', 'Actinomorphic has multiple planes (slide 24).'], ['Complete', 'Complete is about whorls, not symmetry (slide 26).'], ['Perfect', 'Perfect is about stamens and carpels (slide 27).']],
    ['bot3-sy-lily', 'r', 24, 'Lily and hibiscus are examples of:', ['Actinomorphic flowers', 'Equal halves along multiple planes (slide 24).'], ['Zygomorphic flowers', 'Zygomorphic examples are orchid and pea flower (slide 24).'], ['Incomplete flowers', 'Hibiscus is complete (slide 26).'], ['Imperfect flowers', 'The slide uses them for symmetry (slide 24).']],
    ['bot3-sy-orchid', 'r', 24, 'Which pair are zygomorphic examples?', ['Orchid and pea flower', 'One plane of symmetry (slide 24).'], ['Lily and hibiscus', 'These are actinomorphic (slide 24).'], ['Rose and squash', 'These are perfect / imperfect examples (slide 27).'], ['Grass and hibiscus', 'These are incomplete / complete examples (slide 26).']],
    ['bot3-sy-grass', 'r', 26, 'Grass flowers lack petals. They are:', ['Incomplete', 'They lack one or more whorls (slide 26).'], ['Complete', 'Complete has all four whorls (slide 26).'], ['Zygomorphic', 'The slide uses grass for completeness (slide 26).'], ['Apocarpous', 'The slide uses grass for completeness (slide 26).']],
    ['bot3-sy-perfect', 'r', 28, 'Which of the following is a perfect flower?', ['A flower with stamens and carpels', 'Perfect = bisexual (slides 27, 28).'], ['A flower with only stamens', 'That is imperfect (slide 27).'], ['A flower with only carpels', 'That is imperfect (slide 27).'], ['A flower lacking both stamens and carpels', 'Perfect needs both (slide 27).']],
    ['bot3-sy-squash', 'r', 27, 'Squash has separate male and female flowers. Each flower is:', ['Imperfect (unisexual)', 'It has stamens or carpels, not both (slide 27).'], ['Perfect (bisexual)', 'Perfect example is rose (slide 27).'], ['Complete', 'A unisexual flower lacks a whorl (slides 26, 27).'], ['Actinomorphic only', 'The slide uses squash for perfect vs imperfect (slide 27).']],
    ['bot3-sy-tf1', 'r', 30, 'True or false: all complete flowers are perfect.', ['True: all four whorls include stamens and carpels', 'Complete (slide 26) means both sex whorls are present, which is perfect (slide 27).'], ['False: complete flowers can lack carpels', 'Then it would not have all four whorls (slide 26).'], ['False: complete flowers are always unisexual', 'Complete includes stamens and carpels (slide 26).'], ['True only for monocots', 'The definitions apply to all flowers (slides 26, 27).']],
    ['bot3-sy-tf2', 'r', 30, 'True or false: a perfect flower is not necessarily complete.', ['True: it may lack petals or sepals', 'Perfect only needs stamens and carpels (slide 27); complete needs all four whorls (slide 26).'], ['False: perfect and complete mean the same', 'They check different whorls (slides 26, 27).'], ['False: perfect flowers always have petals', 'Perfect only needs stamens and carpels (slide 27).'], ['True, because perfect flowers lack stamens', 'Perfect flowers have stamens (slide 27).']],
    ['bot3-h-perfect', 'an', 30, 'A flower has stamens and carpels but no petals. How is it classified?', ['Perfect but incomplete', 'It has both sex parts (perfect) but lacks a whorl (incomplete); a perfect flower is not necessarily complete (slides 26, 27, 30).'], ['Complete but imperfect', 'Missing petals makes it incomplete (slide 26).'], ['Complete and perfect', 'It lacks a whorl, so it is incomplete (slide 26).'], ['Imperfect and incomplete', 'It has stamens and carpels, so it is perfect (slide 27).']]
  ]
};
