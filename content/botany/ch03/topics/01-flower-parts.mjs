/* 3.1 The four whorls. Source: Flower slides 2 (labelled flower) and 3 (hibiscus dissection); Question Time slide 16. */
export default {
  slug: 'flower-parts',
  number: '3.1',
  title: 'The four whorls of a flower',
  pages: [2, 3],
  intro: { html: 'Flowers are <b>modified leaves</b> that develop from a thickened <b>receptacle</b>. From the outside in: <b>calyx</b> (sepals), <b>corolla</b> (petals), <b>androecium</b> (stamens) and <b>gynoecium</b> (carpels).', page: 2 },
  quick: [
    {
      type: 'diagram',
      id: 'whorls',
      art: 'flower4',
      title: 'Parts of a flower',
      page: 2,
      caption: 'Simplified long section based on the slide 2 figure.',
      labels: {
        stigma: '<b>Stigma</b>',
        style: '<b>Style</b>',
        anther: '<b>Anther</b>',
        fil: '<b>Filament</b> (anther + filament = stamen, whorl 3)',
        ovary: '<b>Ovary</b> (stigma + style + ovary = carpel, whorl 4)',
        recept: '<b>Receptacle</b>',
        ped: '<b>Peduncle</b>',
        petal: '<b>Petal</b>: whorl 2, corolla',
        ovule: '<b>Ovules</b>',
        sepal: '<b>Sepal</b>: whorl 1, calyx'
      },
      order: ['sepal', 'petal', 'fil', 'ovary'],
      orderTitle: 'Whorls',
      orderNames: { sepal: 'Calyx (sepals)', petal: 'Corolla (petals)', fil: 'Stamens', ovary: 'Carpel' }
    },
    {
      type: 'table',
      id: 'whorl-table',
      title: 'The four whorls, outside to inside',
      page: 2,
      columns: [{ label: 'Whorl' }, { label: 'Name', recall: true }, { label: 'Made of', recall: true }, { label: 'Role', recall: true }],
      rows: [
        ['1', 'Calyx', 'Sepals', 'Outermost whorl'],
        ['2', 'Corolla', 'Petals', 'Second whorl'],
        ['3', 'Androecium', 'Stamens: anther and filament', 'Male reproductive parts'],
        ['4', 'Gynoecium', 'Carpel: stigma, style, ovary (with ovules)', 'Female reproductive parts']
      ]
    },
    {
      type: 'photos',
      id: 'hibiscus',
      title: 'See it on a real flower',
      page: [11, 26],
      items: [
        { src: 'bot/fl-hibiscus.jpg', name: 'Gumamela', sci: 'Hibiscus rosa-sinensis', note: 'All four whorls (complete flower)' }
      ],
      caption: 'Photo from the slides. Slide 3 shows the same flower dissected into petals, sepals, stamens, pistil, ovary and ovules.'
    },
    {
      type: 'hook',
      items: ['Outside in: <b>C</b>alyx, <b>C</b>orolla, <b>A</b>ndroecium, <b>G</b>ynoecium. "Can Cats Ask Goats?"', '<b>Andro</b> = man (male parts); <b>gyno</b> = woman (female parts).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Stamen = <b>anther + filament</b>. Carpel = <b>stigma + style + ovary</b>.', page: 2 },
        { html: 'The <b>peduncle</b> sits below the <b>receptacle</b>; the whorls grow from the receptacle.', page: 2 }
      ]
    }
  ],
  full: [
    {
      id: 'four-whorls',
      title: 'Flower and its whorls',
      page: 2,
      groups: [
        ['Definition', ['Flowers are modified leaves that develop from a thickened receptacle.']],
        ['Figure labels', ['Whorl 1 (calyx): made up of sepals.', 'Whorl 2 (corolla): made up of petals.', 'Whorl 3 (androecium): male reproductive parts; stamen = anther + filament.', 'Whorl 4 (gynoecium): female reproductive parts; carpel = stigma, style, ovary, with ovules inside the ovary.', 'Receptacle and peduncle below the flower.']]
      ]
    },
    {
      id: 'dissection',
      title: 'Dissection of a hibiscus flower',
      page: 3,
      groups: [['Labels on the photo', ['Petals, sepals, stamens, pistil, ovary and ovules laid out separately.']]]
    }
  ],
  summary: [
    'Flower = modified leaves from a thickened receptacle, on a peduncle.',
    'Whorl 1 calyx (sepals), 2 corolla (petals), 3 androecium (stamens: anther + filament), 4 gynoecium (carpel: stigma, style, ovary, ovules).'
  ],
  rapid: [
    ['Whorl made of sepals', 'calyx (whorl 1)', 2],
    ['Whorl made of petals', 'corolla (whorl 2)', 2],
    ['Male whorl', 'androecium (whorl 3)', 2],
    ['Female whorl', 'gynoecium (whorl 4)', 2],
    ['Two parts of a stamen', 'anther and filament', 2],
    ['Three parts of a carpel', 'stigma, style, ovary', 2]
  ],
  questions: [
    ['bot3-pt-four', 'r', 16, 'What are the four main parts of a flower?', ['Sepals, petals, stamens, carpels', 'These make the four whorls (slides 2, 16).'], ['Stalk, root, leaf, stem', 'These are plant organs, not flower whorls (slide 2).'], ['Stigma, style, ovary, anther', 'Stigma, style and ovary are parts of one carpel; anther is part of a stamen (slide 2).'], ['Pollen, petals, sepals, seed', 'The whorls are calyx, corolla, androecium, gynoecium (slide 2).']],
    ['bot3-pt-def', 'r', 2, 'How does the slide define flowers?', ['Modified leaves that develop from a thickened receptacle', 'This is the definition (slide 2).'], ['Modified stems that store food', 'The slide says modified leaves (slide 2).'], ['Modified roots above ground', 'The slide says modified leaves (slide 2).'], ['Seeds that have opened', 'The slide says modified leaves (slide 2).']],
    ['bot3-pt-whorl3', 'r', 2, 'Which whorl is the androecium?', ['Whorl 3, the male reproductive parts', 'It is the stamens (slide 2).'], ['Whorl 1, the sepals', 'That is the calyx (slide 2).'], ['Whorl 2, the petals', 'That is the corolla (slide 2).'], ['Whorl 4, the female parts', 'That is the gynoecium (slide 2).']],
    ['bot3-pt-carpel', 'r', 2, 'Which set makes up a carpel?', ['Stigma, style and ovary', 'Ovules sit inside the ovary (slide 2).'], ['Anther and filament', 'That is a stamen (slide 2).'], ['Sepals and petals', 'Those are whorls 1 and 2 (slide 2).'], ['Receptacle and peduncle', 'Those are below the flower (slide 2).']],
    ['bot3-pt-calyx', 'r', 2, 'The calyx is made up of:', ['Sepals', 'Whorl 1 (slide 2).'], ['Petals', 'Petals make the corolla (slide 2).'], ['Stamens', 'Stamens make the androecium (slide 2).'], ['Carpels', 'Carpels make the gynoecium (slide 2).']]
  ]
};
