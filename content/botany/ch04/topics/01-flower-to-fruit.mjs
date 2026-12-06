/* 4.1 From flower to fruit. Source: Fruits slides 2 (pollen tube, labelled pistil), 3 (double fertilization), 4 (seed development), 5–6 (fruit development), 7 (definition of fruit). */
export default {
  slug: 'flower-to-fruit',
  number: '4.1',
  title: 'From flower to fruit',
  pages: [2, 7],
  intro: { html: 'After pollination a <b>pollen tube</b> grows down the style to the ovule. Double fertilization gives a <b>diploid zygote</b> and a <b>triploid endosperm</b>. Then the <b>ovule becomes the seed</b> and the <b>ovary becomes the fruit</b>.', page: [2, 6] },
  quick: [
    {
      type: 'diagram',
      id: 'pistil-tube',
      art: 'pollination',
      title: 'Pollen tube to the egg',
      page: 2,
      caption: 'Simplified long section of a pistil, based on the slide 2 figure. Orange line: pollen tube.',
      labels: {
        grains: '<b>Pollen grains</b>',
        stigma: '<b>Stigma</b>',
        style: '<b>Style</b>',
        ovary: '<b>Ovary</b>',
        sac: '<b>Embryo sac</b>',
        polar: '<b>Polar nuclei</b>',
        egg: '<b>Egg</b>',
        micro: '<b>Micropyle</b>: where the tube enters',
        tube: '<b>Pollen tube</b>'
      }
    },
    {
      type: 'table',
      id: 'double-fert',
      title: 'Double fertilization: what each sperm makes',
      page: [3, 4],
      columns: [{ label: 'Fuses with' }, { label: 'Gives', recall: true }, { label: 'Ploidy', recall: true }],
      rows: [
        ['Egg', 'Zygote, which becomes the embryo', 'Diploid'],
        ['Two nuclei in the central cell (polar nuclei)', 'Endosperm nucleus, which becomes endosperm', 'Triploid']
      ]
    },
    {
      type: 'flow',
      id: 'fruit-dev',
      title: 'Fruit development',
      page: 5,
      steps: [
        { title: 'Pollination', text: 'Pollination occurs.' },
        { title: 'Petals shed', text: 'The petals are shed.' },
        { title: 'Swelling', text: 'Ovary and receptacle swell as seeds develop.' },
        { title: 'Fruit', text: 'The fruit protects and disperses the seeds.' }
      ]
    },
    {
      type: 'table',
      id: 'becomes',
      title: 'What becomes what',
      page: [4, 6],
      columns: [{ label: 'Flower part' }, { label: 'Becomes', recall: true }],
      rows: [
        ['Ovule', 'Seed'],
        ['Ovary', 'Fruit'],
        ['Zygote', 'Embryo: embryonic shoot, embryonic root, cotyledons']
      ]
    },
    {
      type: 'hook',
      items: ['<b>Ovule → seed</b>, <b>ovary → fruit</b>: the smaller word makes the smaller thing.', '<b>Double</b> fertilization: <b>2</b> sperm, <b>2</b> products (2n zygote, 3n endosperm).']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Zygote is <b>diploid</b>; endosperm is <b>triploid</b>.', page: [3, 4] },
        { html: 'Slide 5 names two hormones in fruit development: <b>auxin</b> and <b>ethylene</b>.', page: 5 }
      ]
    }
  ],
  full: [
    {
      id: 'pollen',
      title: 'Pollen tube and double fertilization',
      page: [2, 3],
      groups: [
        ['Pollen tube', [['A growing pollen tube is shown; the pistil figure labels stigma, pollen grains, style, pollen tube, ovary, embryo sac, micropyle, polar nuclei and egg.', 2]]],
        ['Double fertilization', [['Figure: pollen grain on the stigma, pollen tube down the style into the ovule; embryo sac with an egg and two nuclei in the central cell; two sperm nuclei; results: zygote (diploid) and endosperm nucleus (triploid).', 3]]]
      ]
    },
    {
      id: 'development',
      title: 'Seed and fruit development',
      page: [4, 7],
      groups: [
        ['Seed', [['Zygote (diploid) and endosperm (triploid); the embryo forms an embryonic shoot, embryonic root and cotyledons (cotyledons beginning to form, then bending).', 4]]],
        ['Fruit', [['Ovary becomes the fruit; auxin and ethylene are named on the slide.', 5], ['Photos: pollination occurs; petals are shed; ovary and receptacle swell as seeds develop; fruit protects and disperses seeds.', 5], ['Ovules become seeds and the ovary becomes the fruit, shown with a tomato flower (peduncle, sepal, petals, stamen, style, stigma, ovary, ovules) and a tomato fruit with seeds.', 6]]],
        ['Definition', [['Fruit: a seed-containing mature ovary with fleshy tissues developing from the ovary.', 7]]]
      ]
    }
  ],
  summary: [
    'Pollen tube grows from stigma down the style and enters the ovule at the micropyle.',
    'Double fertilization: sperm + egg = zygote (2n); sperm + two central-cell nuclei = endosperm (3n).',
    'Ovule → seed; ovary → fruit. Fruit = seed-containing mature ovary.'
  ],
  rapid: [
    ['Ovule becomes the', 'seed', 6],
    ['Ovary becomes the', 'fruit', 6],
    ['Ploidy of the zygote', 'diploid', 3],
    ['Ploidy of the endosperm nucleus', 'triploid', 3],
    ['Opening where the pollen tube enters the ovule', 'micropyle', 2],
    ['Definition of fruit', 'seed-containing mature ovary', 7]
  ],
  questions: [
    ['bot4-ff-ovule', 'r', 6, 'After fertilization, what does the ovule become?', ['The seed', 'The ovary becomes the fruit (slide 6).'], ['The fruit', 'The ovary becomes the fruit (slide 6).'], ['The pollen tube', 'The pollen tube grows from the pollen grain (slide 2).'], ['The receptacle', 'The ovule becomes the seed (slide 6).']],
    ['bot4-ff-def', 'r', 7, 'How do the slides define a fruit?', ['A seed-containing mature ovary with fleshy tissues developing from the ovary', 'This is the definition (slide 7).'], ['Any edible part of a plant', 'The slide defines it as a mature ovary (slide 7).'], ['A ripened stamen', 'The slide says mature ovary (slide 7).'], ['The seed coat after germination', 'The slide says mature ovary (slide 7).']],
    ['bot4-ff-endo', 'r', 3, 'In double fertilization, the endosperm nucleus is:', ['Triploid', 'The zygote is diploid (slide 3).'], ['Diploid', 'That is the zygote (slide 3).'], ['Haploid', 'The slide labels it triploid (slide 3).'], ['Tetraploid', 'The slide labels it triploid (slide 3).']],
    ['bot4-ff-zygote', 'r', 3, 'The zygote formed in double fertilization is:', ['Diploid', 'The endosperm nucleus is triploid (slide 3).'], ['Triploid', 'That is the endosperm nucleus (slide 3).'], ['Haploid', 'The slide labels it diploid (slide 3).'], ['Without a nucleus', 'The slide labels it diploid (slide 3).']],
    ['bot4-ff-steps', 'r', 5, 'Which order matches the fruit development photos?', ['Pollination, petals shed, ovary and receptacle swell, fruit disperses seeds', 'This is the photo sequence (slide 5).'], ['Petals shed, pollination, fruit, swelling', 'Pollination comes first (slide 5).'], ['Seeds disperse, then pollination occurs', 'Dispersal is the last step (slide 5).'], ['Ovary swells before pollination', 'Pollination comes first (slide 5).']],
    ['bot4-ff-micro', 'r', 2, 'Where does the pollen tube enter the ovule in the slide 2 figure?', ['Through the micropyle', 'The micropyle is labelled at the tube’s entry (slide 2).'], ['Through the stigma', 'The stigma is where pollen lands (slide 2).'], ['Through the hilum', 'The hilum is the attachment point (slide 76).'], ['Through the egg', 'The egg is inside the embryo sac (slide 2).']]
  ]
};
