/* 4.6 Parts of a seed. Source: Fruits slides 73 (basic parts), 74 (development), 75 (plumule, radicle), 76 (micropyle, hilum, raphe; ripened ovary), 77, 78–79 (monocot seed, corn), 80 (dicot seed). */
export default {
  slug: 'seeds',
  number: '4.6',
  title: 'Parts of a seed',
  pages: [73, 80],
  intro: { html: 'Every seed has three basic parts: <b>seed coat</b>, <b>embryo</b> and <b>endosperm</b>. The embryo’s <b>plumule</b> becomes the first shoot; its <b>radicle</b> becomes the first root.', page: [73, 75] },
  quick: [
    {
      type: 'diagram',
      id: 'ripe-ovary',
      art: 'ripeovary',
      title: 'Ripened ovary',
      page: 76,
      caption: 'Simplified cross section, based on the slide 76 figure.',
      labels: {
        wall: '<b>Ovary wall</b> (pericarp)',
        placenta: '<b>Placenta</b>',
        fun: '<b>Funiculus</b>',
        ovule: '<b>Ovule</b>: becomes the seed',
        locule: '<b>Locule</b>'
      }
    },
    {
      type: 'table',
      id: 'seed-marks',
      title: 'Marks on the seed coat',
      page: 76,
      columns: [{ label: 'Part' }, { label: 'What it is', recall: true }],
      rows: [
        ['Micropyle', 'Opening where the sperm entered'],
        ['Hilum', 'Point of attachment of the ovule to the ovary wall'],
        ['Raphe', 'Seamlike ridge on the seed coat']
      ]
    },
    {
      type: 'diagram',
      id: 'mono-seed',
      art: 'monoseed',
      title: 'Monocot seed (corn)',
      page: [78, 79],
      caption: 'Simplified long section of a corn grain, based on the slide 79 figure.',
      labels: {
        coat: '<b>Seed coat + pericarp</b>',
        endo: '<b>Endosperm</b>',
        cot: '<b>Cotyledon</b>',
        coleop: '<b>Coleoptile</b>',
        epi: '<b>Epicotyl</b>',
        hypo: '<b>Hypocotyl</b>',
        rad: '<b>Radicle</b>',
        coleor: '<b>Coleorhiza</b>'
      }
    },
    {
      type: 'diagram',
      id: 'di-seed',
      art: 'diseed',
      title: 'Dicot seed',
      page: 80,
      caption: 'Simplified drawing based on the slide 80 figure: outside view, and opened to show the embryo.',
      labels: {
        hilum: '<b>Hilum</b>',
        micro: '<b>Micropyle</b>',
        coat: '<b>Seed coat</b>',
        epi: '<b>Epicotyl</b>',
        hypo: '<b>Hypocotyl</b>',
        rad: '<b>Radicle</b>',
        cots: '<b>Cotyledons</b>'
      }
    },
    {
      type: 'table',
      id: 'mono-di',
      title: 'Monocot vs dicot seed',
      page: [78, 80],
      columns: [{ label: 'Feature' }, { label: 'Monocot (corn)', recall: true }, { label: 'Dicot', recall: true }],
      rows: [
        ['Cotyledons', 'One', 'Two'],
        ['Food store', 'Endosperm', 'Cotylespermous (food in cotyledons) or endospermous'],
        ['Extra labels', 'Coleoptile, coleorhiza', 'Hilum, micropyle (outside view)'],
        ['Outer layer', 'Seed coat fused with pericarp', 'Seed coat']
      ]
    },
    {
      type: 'hook',
      items: ['<b>Coleop</b>tile covers the <b>top</b> (shoot); <b>coleor</b>hiza covers the <b>root</b> (rhiza = root).', '<b>Epi</b> = above the cotyledon; <b>hypo</b> = below it.']
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Hilum is the <b>scar of attachment</b>; micropyle is the <b>opening</b> where the sperm entered.', page: 76 },
        { html: 'In corn the seed coat is fused with the pericarp (a caryopsis).', page: [49, 79] }
      ]
    }
  ],
  full: [
    {
      id: 'basic',
      title: 'Basic parts and development',
      page: [73, 75],
      groups: [
        ['Basic parts', [['Seed coat, embryo, endosperm.', 73]]],
        ['Development', [['Figure of seed development.', 74]]],
        ['Embryo', [['Plumule: becomes the first shoot. Radicle: becomes the first root.', 75]]]
      ]
    },
    {
      id: 'marks',
      title: 'Seed coat and ripened ovary',
      page: [76, 77],
      groups: [
        ['Seed coat', [['Micropyle: where the sperm entered. Hilum: point of attachment of the ovule to the ovary wall. Raphe: seamlike ridge.', 76]]],
        ['Ripened ovary', [['Cross section: ovary wall (pericarp), placenta, funiculus, locule, ovule (becomes the seed).', 76]]],
        ['Figure', [['Basic parts of a seed (figure).', 77]]]
      ]
    },
    {
      id: 'types',
      title: 'Monocot and dicot seeds',
      page: [78, 80],
      groups: [
        ['Monocot (corn)', [['Seed coat and pericarp, endosperm, cotyledon, coleoptile, epicotyl, hypocotyl, radicle, coleorhiza.', [78, 79]]]],
        ['Dicot', [['Hilum and micropyle outside; cotylespermous or endospermous; seed coat, cotyledons, epicotyl, hypocotyl, radicle.', 80]]]
      ]
    }
  ],
  summary: [
    'Seed = seed coat + embryo + endosperm. Plumule → first shoot; radicle → first root.',
    'Micropyle: sperm entrance. Hilum: attachment to the ovary wall. Raphe: seamlike ridge.',
    'Monocot (corn): one cotyledon, endosperm, coleoptile, coleorhiza. Dicot: two cotyledons; cotylespermous or endospermous.'
  ],
  rapid: [
    ['Three basic parts of a seed', 'seed coat, embryo, endosperm', 73],
    ['Becomes the first shoot', 'plumule', 75],
    ['Becomes the first root', 'radicle', 75],
    ['Point of attachment of the ovule to the ovary wall', 'hilum', 76],
    ['Seamlike ridge on the seed coat', 'raphe', 76],
    ['Two labels on the corn seed that the dicot seed lacks', 'coleoptile, coleorhiza', [79, 80]]
  ],
  questions: [
    ['bot4-sd-plumule', 'r', 75, 'The plumule becomes the:', ['First shoot', 'The radicle becomes the first root (slide 75).'], ['First root', 'That is the radicle (slide 75).'], ['Seed coat', 'The slide says first shoot (slide 75).'], ['Endosperm', 'The slide says first shoot (slide 75).']],
    ['bot4-sd-radicle', 'r', 75, 'The radicle becomes the:', ['First root', 'Stated on the slide (slide 75).'], ['First shoot', 'That is the plumule (slide 75).'], ['Cotyledon', 'The slide says first root (slide 75).'], ['Hilum', 'The slide says first root (slide 75).']],
    ['bot4-sd-hilum', 'r', 76, 'The hilum is the:', ['Point of attachment of the ovule to the ovary wall', 'Stated on the slide (slide 76).'], ['Opening where the sperm entered', 'That is the micropyle (slide 76).'], ['Seamlike ridge', 'That is the raphe (slide 76).'], ['Sheath over the radicle', 'That is the coleorhiza (slide 79).']],
    ['bot4-sd-micro', 'r', 76, 'The micropyle on a seed is:', ['Where the sperm entered', 'Stated on the slide (slide 76).'], ['The attachment scar', 'That is the hilum (slide 76).'], ['The seamlike ridge', 'That is the raphe (slide 76).'], ['The food store', 'That is the endosperm (slide 73).']],
    ['bot4-sd-parts', 'r', 73, 'The three basic parts of a seed are:', ['Seed coat, embryo, endosperm', 'Stated on the slide (slide 73).'], ['Exocarp, mesocarp, endocarp', 'Those are pericarp layers (slide 37).'], ['Hilum, micropyle, raphe', 'Those are seed coat marks (slide 76).'], ['Stigma, style, ovary', 'Those are pistil parts (slide 2).']],
    ['bot4-sd-coleop', 'r', 79, 'Which part is labelled on the corn (monocot) seed but not on the dicot seed?', ['Coleoptile', 'Coleoptile and coleorhiza appear only on the corn seed (slides 79, 80).'], ['Radicle', 'Both seeds label the radicle (slides 79, 80).'], ['Hilum', 'The hilum is the attachment point (slide 76).'], ['Raphe', 'The raphe is a seamlike ridge (slide 76).']],
    ['bot4-sd-ovule', 'r', 76, 'In a ripened ovary, which part becomes the seed?', ['Ovule', 'Labelled on the slide (slide 76).'], ['Placenta', 'The placenta holds the ovule (slide 76).'], ['Locule', 'The locule is the chamber (slide 76).'], ['Ovary wall', 'The wall becomes the pericarp (slide 76).']],
    ['bot4-sd-dicot', 'r', 80, 'Dicot seeds are divided into:', ['Cotylespermous and endospermous', 'Stated on the slide (slide 80).'], ['Simple and aggregate', 'Those are fruit types (slide 13).'], ['Dehiscent and indehiscent', 'Those are dry fruit types (slides 49, 57).'], ['Monocarpous and syncarpous', 'Those are pistil types (slide 10).']],
    ['bot4-h-radicle', 'ap', 75, 'A germinating seed sends out its first root. Which embryo part did it come from?', ['Radicle', 'Radicle: becomes the first root (slide 75).'], ['Plumule', 'Plumule becomes the first shoot (slide 75).'], ['Hilum', 'The hilum is the point of attachment to the ovary wall (slide 76).'], ['Raphe', 'The raphe is a seamlike ridge (slide 76).']],
    ['bot4-h-ev-hilum', 'ev', 76, 'A student labels the hilum as “the opening where the sperm entered the ovule.” The best judgment is:', ['Incorrect: that is the micropyle; the hilum is the point of attachment of the ovule to the ovary wall', 'Seed parts slide (slide 76).'], ['Correct: hilum and micropyle are the same', 'They are listed as different parts (slide 76).'], ['Incorrect: that is the raphe', 'The raphe is a seamlike ridge (slide 76).'], ['Incorrect: that is the radicle', 'The radicle becomes the first root (slide 75).']]
  ]
};
