/* 3.6 Sexuality in plants. Source: Flower slides 31 (dioecious, bisexual/hermaphrodite, monoecious figure), 32–34 (monoecious: squash, photo, corn), 35 (dioecious: papaya); Question Time slide 36. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'plant-sexuality',
  number: '3.6',
  title: 'Sexuality in plants',
  pages: [31, 35],
  intro: { html: 'Flower sex (3.5) asks about one flower. <b>Plant</b> sex asks about the whole plant: both kinds of flowers on <b>one</b> plant (monoecious), on <b>two separate</b> plants (dioecious), or bisexual flowers (hermaphrodite).', page: 31 },
  quick: [
    {
      type: 'figureGrid',
      id: 'sex-icons',
      title: 'Three plant types',
      page: 31,
      big: true,
      items: [
        { svg: ICON.dioecious, label: 'Dioecious', value: 'Male plant and female plant' },
        { svg: ICON.monoecious, label: 'Monoecious', value: 'Male and female flowers on one plant' },
        { svg: ICON.hermaph, label: 'Bisexual / hermaphrodite', value: 'Bisexual flowers' }
      ],
      caption: 'Simplified drawings. Gold center: male flower (stamens). Green center: female flower (carpel). Green with gold dots: bisexual flower.'
    },
    {
      type: 'table',
      id: 'sex-table',
      title: 'Monoecious vs dioecious',
      page: [31, 35],
      columns: [{ label: 'Plant type' }, { label: 'What the slides show', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Monoecious', 'Male and female flowers on the same plant', 'Squash (female and male flowers), corn (male flower head on top, female flower head lower)'],
        ['Dioecious', 'Separate male plant and female plant', 'Papaya (male and female)'],
        ['Bisexual / hermaphrodite', 'Plant with bisexual flowers', 'Shown in the slide 31 figure']
      ]
    },
    {
      type: 'photos',
      id: 'sex-photos',
      title: 'Recognize them',
      page: [33, 35],
      items: [
        { src: 'bot/fl-castor.jpg', name: 'Monoecious plant', note: 'Photo on slide 33' },
        { src: 'bot/fl-papaya-male.jpg', name: 'Papaya, male', sci: 'Carica papaya', note: 'Dioecious' },
        { src: 'bot/fl-papaya-female.jpg', name: 'Papaya, female', sci: 'Carica papaya', note: 'Dioecious' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'hook',
      items: ['<b>Mono</b>ecious = <b>one</b> house for both sexes. <b>Di</b>oecious = <b>two</b> houses.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Monoecious and dioecious plants both have <b>imperfect</b> (unisexual) flowers; the difference is one plant or two.', page: [31, 36] },
        { html: 'Papaya is <b>dioecious</b>; squash and corn are <b>monoecious</b>.', page: [32, 35] }
      ]
    }
  ],
  full: [
    {
      id: 'figure',
      title: 'Sexuality in plants',
      page: 31,
      groups: [['Figure labels', ['Dioecious: a male plant and a female plant.', 'Bisexual / hermaphrodite plant.', 'Monoecious: one plant carrying both kinds of flowers.']]]
    },
    {
      id: 'monoecious',
      title: 'Monoecious plants',
      page: [32, 34],
      groups: [
        ['Squash', [['Photos of female and male squash flowers; drawings label the male flower (anthers, corolla, calyx, filaments, nectary) and the female flower (stigma, style, nectary, calyx, ovary, ovules).', 32]]],
        ['Photo', [['A second monoecious plant shown in photos.', 33]]],
        ['Corn', [['Drawing of a mature plant: male flower head at the top, female flower head lower on the stem, with columns of ovules.', 34]]]
      ]
    },
    {
      id: 'dioecious',
      title: 'Dioecious plants',
      page: 35,
      groups: [['Papaya', ['Photos of male and female papaya flowers, on separate plants.']]]
    }
  ],
  summary: [
    'Monoecious: male and female flowers on one plant (squash, corn).',
    'Dioecious: separate male and female plants (papaya).',
    'Bisexual / hermaphrodite plant: bisexual flowers.'
  ],
  rapid: [
    ['Male and female flowers on one plant', 'monoecious', 31],
    ['Separate male and female plants', 'dioecious', 31],
    ['Dioecious example', 'papaya', 35],
    ['Two monoecious examples', 'squash, corn', [32, 34]]
  ],
  questions: [
    ['bot3-sx-papaya', 'r', 35, 'Papaya has separate male and female plants. It is:', ['Dioecious', 'This is the dioecious example (slide 35).'], ['Monoecious', 'Monoecious examples are squash and corn (slides 32, 34).'], ['Hermaphrodite', 'Papaya plants are male or female (slide 35).'], ['Perfect', 'Perfect describes a flower with both parts (slide 27).']],
    ['bot3-sx-corn', 'r', 34, 'Corn has a male flower head and a female flower head on the same plant. It is:', ['Monoecious', 'This is on the monoecious slide (slide 34).'], ['Dioecious', 'Dioecious needs separate plants (slide 35).'], ['Hermaphrodite', 'Its flower heads are male or female (slide 34).'], ['Complete', 'Complete describes a single flower (slide 26).']],
    ['bot3-sx-squash', 'r', 32, 'Squash appears under which heading?', ['Monoecious plant', 'Male and female flowers on one plant (slide 32).'], ['Dioecious plant', 'The dioecious example is papaya (slide 35).'], ['Perfect flower', 'Squash flowers are imperfect (slide 27).'], ['Apocarpous pistil', 'The slide is about plant sexuality (slide 32).']],
    ['bot3-sx-tf1', 'r', 36, 'True or false: flowers of monoecious and dioecious plants are imperfect.', ['True: each flower is male or female', 'Both plant types carry unisexual flowers (slides 27, 31).'], ['False: monoecious flowers are perfect', 'Monoecious plants carry separate male and female flowers (slide 31).'], ['False: dioecious flowers are perfect', 'Dioecious plants are male or female (slide 31).'], ['False: both are hermaphrodites', 'Hermaphrodite is a separate type (slide 31).']],
    ['bot3-sx-tf2', 'r', 36, 'True or false: flowers of hermaphroditic plants are always perfect.', ['True: hermaphrodite plants are bisexual', 'The slide pairs bisexual with hermaphrodite (slide 31); bisexual flowers are perfect (slide 27).'], ['False: they are always male', 'Bisexual means both (slides 27, 31).'], ['False: they lack carpels', 'Bisexual means both stamens and carpels (slide 27).'], ['True, but only in dioecious plants', 'Dioecious is a different type (slide 31).']],
    ['bot3-h-dio', 'an', 35, 'Squash bears male and female flowers on the same plant; papaya bears them on separate plants. Which pairing is correct?', ['Squash is monoecious; papaya is dioecious', 'Monoecious: one plant with both kinds; dioecious: male plant and female plant (slides 31, 32, 35).'], ['Squash is dioecious; papaya is monoecious', 'The terms are reversed (slide 31).'], ['Squash and papaya are bisexual', 'Bisexual plants have perfect flowers (slide 31).'], ['Squash and papaya are dioecious', 'Squash carries both kinds on one plant (slide 32).']]
  ]
};
