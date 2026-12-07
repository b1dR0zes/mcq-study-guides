/* 4.7 Seed dispersal. Source: Fruits slides 83 (table: wind, animals, water, bursting, humans), 84 (century plant septum; Harpullia, Majidea), 85–87 (photos). */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'dispersal',
  number: '4.7',
  title: 'Seed dispersal',
  pages: [83, 87],
  intro: { html: 'Fruits protect and disperse seeds. The slides name five ways: <b>wind</b>, <b>animals</b>, <b>water</b>, <b>bursting</b> and <b>humans</b>.', page: [5, 83] },
  quick: [
    {
      type: 'figureGrid',
      id: 'disp-icons',
      title: 'Five ways seeds travel',
      page: 83,
      big: true,
      cols: 5,
      items: [
        { svg: ICON.sWind, label: 'Wind', value: 'Milkweed, dandelion, maple' },
        { svg: ICON.sAnimal, label: 'Animals', value: 'Beggar-ticks, sandbur, blackberry' },
        { svg: ICON.sWater, label: 'Water', value: 'Lotus, cattail, coconut' },
        { svg: ICON.sBurst, label: 'Bursting', value: 'Violet, jewelweed, witch hazel' },
        { svg: ICON.sHuman, label: 'Humans', value: 'Bean, wheat, cherry' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'disp-table',
      title: 'Seed dispersal by',
      page: 83,
      columns: [{ label: 'Agent' }, { label: 'Examples', recall: true }],
      rows: [
        ['Wind', 'Milkweed, dandelion, maple'],
        ['Animals', 'Beggar-ticks, sandbur, blackberry'],
        ['Water', 'Lotus, cattail, coconut'],
        ['Bursting', 'Violet, jewelweed, witch hazel'],
        ['Humans', 'Bean, wheat, cherry']
      ]
    },
    {
      type: 'hook',
      items: ['<b>W</b>ind, <b>A</b>nimals, <b>W</b>ater, <b>B</b>ursting, <b>H</b>umans: "<b>WAW, BH</b>".']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Coconut is a <b>water</b> example; blackberry is an <b>animal</b> example.', page: 83 },
        { html: 'Samaras such as narra are wind-dispersed (4.5).', page: 49 }
      ]
    }
  ],
  full: [
    {
      id: 'table',
      title: 'Dispersal table',
      page: 83,
      groups: [['Agents', [['Wind: milkweed, dandelion, maple. Animals: beggar-ticks, sandbur, blackberry. Water: lotus, cattail, coconut. Bursting: violet, jewelweed, witch hazel. Humans: bean, wheat, cherry.', 83]]]]
    },
    {
      id: 'examples',
      title: 'Examples',
      page: [84, 87],
      groups: [['Slides', [['Century plant (Agave) septum; Harpullia; Majidea.', 84], ['Dispersal photos.', [85, 87]]]]]
    }
  ],
  summary: [
    'Wind: milkweed, dandelion, maple. Animals: beggar-ticks, sandbur, blackberry. Water: lotus, cattail, coconut.',
    'Bursting: violet, jewelweed, witch hazel. Humans: bean, wheat, cherry.'
  ],
  rapid: [
    ['Three wind-dispersed examples', 'milkweed, dandelion, maple', 83],
    ['Three water-dispersed examples', 'lotus, cattail, coconut', 83],
    ['Three bursting examples', 'violet, jewelweed, witch hazel', 83],
    ['Three animal-dispersed examples', 'beggar-ticks, sandbur, blackberry', 83],
    ['Three human-dispersed examples', 'bean, wheat, cherry', 83]
  ],
  questions: [
    ['bot4-dp-wind', 'r', 83, 'Milkweed, dandelion and maple seeds are dispersed by:', ['Wind', 'Stated on the slide (slide 83).'], ['Water', 'Water examples are lotus, cattail, coconut (slide 83).'], ['Animals', 'Animal examples are beggar-ticks, sandbur, blackberry (slide 83).'], ['Bursting', 'Bursting examples are violet, jewelweed, witch hazel (slide 83).']],
    ['bot4-dp-water', 'r', 83, 'Which set is dispersed by water?', ['Lotus, cattail, coconut', 'Stated on the slide (slide 83).'], ['Bean, wheat, cherry', 'These are human-dispersed (slide 83).'], ['Violet, jewelweed, witch hazel', 'These burst (slide 83).'], ['Milkweed, dandelion, maple', 'These are wind-dispersed (slide 83).']],
    ['bot4-dp-burst', 'r', 83, 'Jewelweed seeds are dispersed by:', ['Bursting', 'With violet and witch hazel (slide 83).'], ['Wind', 'Wind examples are milkweed, dandelion, maple (slide 83).'], ['Water', 'Water examples are lotus, cattail, coconut (slide 83).'], ['Humans', 'Human examples are bean, wheat, cherry (slide 83).']],
    ['bot4-dp-animal', 'r', 83, 'Beggar-ticks and sandbur are dispersed by:', ['Animals', 'With blackberry (slide 83).'], ['Wind', 'The table lists them under animals (slide 83).'], ['Water', 'The table lists them under animals (slide 83).'], ['Humans', 'The table lists them under animals (slide 83).']],
    ['bot4-dp-human', 'r', 83, 'Bean, wheat and cherry are dispersed by:', ['Humans', 'Stated on the slide (slide 83).'], ['Bursting', 'Bursting examples are violet, jewelweed, witch hazel (slide 83).'], ['Wind', 'Wind examples are milkweed, dandelion, maple (slide 83).'], ['Water', 'Water examples are lotus, cattail, coconut (slide 83).']],
    ['bot4-h-animal', 'ap', 83, 'Beggar-ticks and sandbur seeds cling to passing fur and clothing. Their dispersal agent is:', ['Animals', 'Animal dispersal: beggar-ticks, sandbur, blackberry (slide 83).'], ['Wind', 'Wind examples: milkweed, dandelion, maple (slide 83).'], ['Water', 'Water examples: lotus, cattail, coconut (slide 83).'], ['Bursting', 'Bursting examples: violet, jewelweed, witch hazel (slide 83).']]
  ]
};
