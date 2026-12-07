/* 2.4 Exercise 16: the sexuality of plants. Source: lab discussion slides 152–160
 * (note and objectives 152, figure 153, castor oil plant 154–156, squash 157, papaya 158–159, activity 160);
 * lecture Flowers slide 27 for perfect and imperfect flowers. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'sexuality',
  number: '2.4',
  title: 'Exercise 16: Sexuality of plants',
  pages: [152, 160],
  intro: { html: '<b>Monoecious</b> and <b>dioecious</b> describe the <b>plant</b>, not the flower, and apply only to plants with <b>imperfect</b> flowers. A monoecious plant carries male and female flowers on one plant; a dioecious species has male and female flowers on separate plants. Plants with perfect flowers are <b>bisexual</b>.', page: 152 },
  quick: [
    {
      type: 'figureGrid',
      id: 'plant-sex',
      title: 'Sexuality of the plant',
      page: 153,
      items: [
        { svg: ICON.dioecious, label: 'Dioecious', value: 'Male plant and female plant: papaya' },
        { svg: ICON.monoecious, label: 'Monoecious', value: 'Male and female flowers on one plant: castor oil plant, squash' },
        { svg: ICON.hermaph, label: 'Bisexual / hermaphrodite', value: 'Perfect flowers' }
      ],
      caption: 'Simplified drawings, after the figure on slide 153.'
    },
    {
      type: 'table',
      id: 'sex-table',
      title: 'The terms and the lab plants',
      page: [152, 159],
      columns: [{ label: 'Plant type' }, { label: 'Meaning', recall: true }, { label: 'Lab example', recall: true }],
      rows: [
        ['Monoecious', 'Male and female flowers in one plant', 'Castor oil plant (Ricinus communis); squash'],
        ['Dioecious', 'Each individual has only male or only female flowers', 'Papaya (Carica papaya)'],
        ['Bisexual (hermaphrodite)', 'Plant with perfect flowers', 'Gumamela has perfect flowers (Lec Flowers slide 27 gives rose)']
      ]
    },
    {
      type: 'table',
      id: 'male-female',
      title: 'Telling a male flower from a female flower',
      page: 160,
      columns: [{ label: 'Flower' }, { label: 'Parts to label', recall: true }],
      rows: [
        ['Pistillate (female)', 'Stigma, style, ovary'],
        ['Staminate (male)', 'Anther, filament']
      ]
    },
    {
      type: 'photos',
      id: 'sex-photos',
      title: 'The lab plants',
      page: [154, 159],
      items: [
        { src: 'bot/fl-castor.jpg', name: 'Castor oil plant', sci: 'Ricinus communis', note: 'Monoecious: pistillate and staminate flowers on one plant' },
        { src: 'bot/fl-papaya-male.jpg', name: 'Papaya, male', sci: 'Carica papaya', note: 'Dioecious: staminate flowers' },
        { src: 'bot/fl-papaya-female.jpg', name: 'Papaya, female', sci: 'Carica papaya', note: 'Dioecious: pistillate flower' }
      ],
      caption: 'Photos from the lecture study guide.'
    },
    {
      type: 'hook',
      items: ['<b>Mono</b>ecious = one house: both sexes live in <b>one</b> plant. <b>Di</b>oecious = two houses: a male plant and a female plant.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Say “a monoecious <b>plant</b>”, not “a monoecious flower”.', page: 152 },
        { html: 'The castor oil plant carries <b>pistillate</b> flowers above and <b>staminate</b> flowers below on the same plant.', page: 154 },
        { html: 'Monoecious and dioecious apply only to plants with <b>imperfect</b> flowers.', page: 152 }
      ]
    },
    {
      type: 'booknote',
      html: 'The exam blueprint words this exercise as “monoecious and dioecious flowers”, but the slide note says the terms refer to the <b>plant</b>. This page and its questions follow the slide.',
      page: 152
    }
  ],
  full: [
    {
      id: 'terms',
      title: 'Monoecious, dioecious, bisexual',
      page: [152, 153],
      groups: [
        ['The slide note', [['Monoecious and dioecious refer to the plant, not the flower.', 152], ['A monoecious plant has male and female flowers in one plant; a dioecious plant has only male or only female flowers in one individual.', 152], ['These terms only refer to plants with imperfect flowers. Plants with perfect flowers are termed bisexual.', 152]]],
        ['Figure', [['Dioecious (male plant, female plant), bisexual/hermaphrodite, monoecious.', 153]]],
        ['Imperfect flowers', [['Imperfect flower: stamens or carpels, but not both; squash is the lecture example.', 'lflr:27']]]
      ]
    },
    {
      id: 'examples',
      title: 'The lab plants',
      page: [154, 160],
      groups: [
        ['Monoecious', [['Castor oil plant (Ricinus communis): pistillate and staminate flowers labelled on one plant.', 154], ['Squash: female and male flowers.', 157]]],
        ['Dioecious', [['Papaya: male and female.', 158]]],
        ['Activity', [['Give the scientific and common names, the type of plant, and label the pistillate flower (stigma, style, ovary) and the staminate flower (anther, filament).', 160]]]
      ]
    }
  ],
  summary: [
    'Monoecious and dioecious describe the plant and apply only to plants with imperfect flowers. Plants with perfect flowers are bisexual.',
    'Monoecious: male and female flowers in one plant (castor oil plant, Ricinus communis; squash). Dioecious: male or female only per individual (papaya).',
    'Pistillate flower: stigma, style, ovary. Staminate flower: anther, filament.'
  ],
  rapid: [
    ['Male and female flowers in one plant', 'monoecious', 152],
    ['Only male or only female flowers per individual', 'dioecious', 152],
    ['Term for plants with perfect flowers', 'bisexual', 152],
    ['Scientific name of the castor oil plant', 'Ricinus communis', 154],
    ['Lab example of a dioecious plant', 'papaya', 158],
    ['Parts of the staminate flower to label', 'anther, filament', 160]
  ],
  questions: [
    ['blab2-sx-castor', 'r', 154, 'The scientific name of the castor oil plant is:', ['Ricinus communis', 'Stated on the castor oil plant slides (slide 154).'], ['Carica papaya', 'That is papaya (slide 158).'], ['Hibiscus rosa-sinensis', 'That is gumamela (slide 43).'], ['Euphorbia hirta', 'That is tawa-tawa (slide 8).']],
    ['blab2-sx-papaya', 'r', 158, 'Papaya is the lab example of a:', ['Dioecious plant', 'Stated on the papaya slides (slides 158–159).'], ['Monoecious plant', 'Monoecious examples are the castor oil plant and squash (slides 154, 157).'], ['Bisexual plant', 'Papaya flowers are imperfect (slide 59).'], ['Plant with perfect flowers', 'Papaya flowers are staminate or pistillate (slide 59).']],
    ['blab2-sx-bisexual', 'r', 152, 'Plants with perfect flowers are termed:', ['Bisexual', 'Stated in the slide note (slide 152).'], ['Monoecious', 'Monoecious applies to plants with imperfect flowers (slide 152).'], ['Dioecious', 'Dioecious applies to plants with imperfect flowers (slide 152).'], ['Staminate', 'Staminate describes a male flower (slide 154).']],
    ['blab2-sx-castortype', 'r', 154, 'The castor oil plant (Ricinus communis) is shown as an example of a:', ['Monoecious plant', 'Stated on the slide title (slide 154).'], ['Dioecious plant', 'The dioecious example is papaya (slide 158).'], ['Bisexual plant', 'Its flowers are pistillate or staminate (slide 154).'], ['Plant with only staminate flowers', 'The slide labels pistillate and staminate flowers (slide 154).']],
    ['blab2-sx-squash', 'r', 157, 'Squash, which bears separate female and male flowers on the same plant, is shown as a:', ['Monoecious plant', 'Squash female and male flowers on “A Monoecious Plant” (slide 157).'], ['Dioecious plant', 'Dioecious is papaya (slide 158).'], ['Bisexual plant', 'Bisexual plants have perfect flowers (slide 152).'], ['Composite flower', 'Composite is the sunflower (slide 57).']],
    ['blab2-sx-u-mono', 'u', 152, 'A monoecious plant is one that has:', ['Male and female flowers on the same plant', 'Stated in the slide note (slide 152).'], ['Only male or only female flowers on each plant', 'That is dioecious (slide 152).'], ['Perfect flowers only', 'Plants with perfect flowers are bisexual (slide 152).'], ['Flowers with four whorls', 'That is a complete flower (Lec Flowers slide 26).']],
    ['blab2-sx-u-dio', 'u', 152, 'In a dioecious species:', ['Each individual plant has only male or only female flowers', 'Stated in the slide note (slide 152).'], ['Each flower has stamens and carpels', 'That is a perfect flower (Lec Flowers slide 27).'], ['Each plant has male and female flowers', 'That is monoecious (slide 152).'], ['Each plant has perfect and imperfect flowers', 'The slides do not describe such a plant (slide 152).']],
    ['blab2-sx-u-scope', 'u', 152, 'Why are the terms monoecious and dioecious not used for a plant like gumamela?', ['They apply only to plants with imperfect flowers, and gumamela has perfect flowers', 'Terms only for imperfect flowers; gumamela has stamens and pistil (slides 43, 152).'], ['They apply only to flowers, not plants', 'The note says they refer to the plant (slide 152).'], ['Gumamela has no stamens', 'Gumamela shows stamens on a staminal column (slide 45).'], ['Gumamela is a composite flower', 'Composite is the sunflower (slide 57).']],
    ['blab2-sx-u-male', 'u', 160, 'A staminate flower is recognized because it has:', ['Anthers and filaments but no stigma, style or ovary', 'Staminate = male; label anther and filament (slide 160; Lec Flowers slide 27).'], ['Stigma, style and ovary but no anthers', 'That is a pistillate flower (slide 160).'], ['Ray and disc florets', 'Those make a composite head (slide 57).'], ['A labellum and pollinia', 'Those are orchid parts (slides 50, 53).']],
    ['blab2-sx-ap-plant', 'ap', 154, 'A plant bears pistillate flowers and staminate flowers on the same individual. It is classified as:', ['Monoecious', 'Male and female flowers in one plant (slides 152, 154).'], ['Dioecious', 'Dioecious plants carry only one kind (slide 152).'], ['Bisexual', 'Bisexual plants have perfect flowers (slide 152).'], ['Hermaphrodite', 'The hermaphrodite in the figure has perfect flowers (slide 153).']],
    ['blab2-sx-ap-papaya', 'ap', 158, 'A papaya tree in a backyard has only staminate flowers. The best conclusion is that it is:', ['A male plant of a dioecious species', 'Papaya is dioecious: male and female on separate plants (slides 152, 158).'], ['A monoecious plant whose female flowers have dropped', 'Papaya is the dioecious example (slide 158).'], ['A bisexual plant', 'Bisexual plants have perfect flowers (slide 152).'], ['A plant with perfect flowers', 'Staminate flowers are imperfect (slide 59).']],
    ['blab2-sx-an-two', 'an', 153, 'Plant A has flowers with a stigma, style and ovary on some branches and flowers with anthers on others. Plant B, of another species, has only flowers with anthers. Which conclusion is correct?', ['A is monoecious; B is a male plant of a dioecious species', 'Both sexes on one plant = monoecious; one sex per individual = dioecious (slides 152–153).'], ['A is dioecious; B is monoecious', 'The terms are reversed (slide 152).'], ['A is bisexual because it has male and female flowers', 'Bisexual means perfect flowers (slide 152).'], ['B is bisexual because all its flowers are alike', 'B’s flowers are staminate, so they are imperfect (slide 160).']],
    ['blab2-sx-an-wording', 'an', 152, 'A lab report says “the castor oil plant has monoecious flowers.” What is wrong with this wording?', ['Monoecious describes the plant, not its flowers; the plant is monoecious and its flowers are pistillate or staminate', 'The note says the terms refer to the plant (slides 152, 154).'], ['Castor oil plant flowers are perfect, so the plant is bisexual', 'The slide labels separate pistillate and staminate flowers (slide 154).'], ['The castor oil plant is dioecious', 'It is the monoecious example (slide 154).'], ['Nothing; monoecious is a type of flower', 'The note says the terms refer to the plant (slide 152).']]
  ]
};
