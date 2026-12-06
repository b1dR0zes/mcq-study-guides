/* Chapter 3 Flowers. Page numbers are slide numbers of the Flower deck; 'guide:N' cites the earlier Flowers, Fruits & Seeds study guide (corolla shapes only). */
export default {
  number: 3,
  title: 'Flowers: Morphology, Anatomy and Physiology',
  pages: [1, 64],
  intro: {
    html: 'Flowers are modified leaves that develop from a thickened receptacle. This chapter covers the four whorls, pistil types, ovary position, placentation, symmetry, flower and plant sexuality, corolla shapes and inflorescence types.',
    page: 2
  },
  // Title, unlabelled photos (4, 5), Question Time slides (answered in the quizzes), an LMS quiz screenshot (63) and the closing slide.
  blankPages: [1, 4, 5, 16, 17, 18, 25, 28, 30, 36, 61, 62, 63, 64],
  objectives: [
    'Name the four whorls of a flower and their parts.',
    'Classify pistils, ovary positions, placentation and floral symmetry.',
    'Tell complete from incomplete, perfect from imperfect, and monoecious from dioecious.',
    'Identify corolla shapes and inflorescence types from drawings and photos.'
  ],
  terms: [
    ['Calyx', 'Whorl 1: made up of sepals', 2],
    ['Corolla', 'Whorl 2: made up of petals', 2],
    ['Androecium', 'Whorl 3: male reproductive parts (stamens: anther and filament)', 2],
    ['Gynoecium', 'Whorl 4: female reproductive parts (carpel: stigma, style, ovary, ovules)', 2],
    ['Monocarpous', 'Pistil of only one carpel', 7],
    ['Apocarpous', 'Two or more separate carpels, each a simple pistil', 8],
    ['Syncarpous', 'Two or more carpels fused into one compound pistil', 9],
    ['Hypogynous', 'Superior ovary: sepals, petals and stamens attach below it', 10],
    ['Epigynous', 'Inferior ovary: sepals, petals and stamens attach above it', 12],
    ['Perigynous', 'Half-inferior ovary: partly embedded in the receptacle or a floral cup', 14],
    ['Actinomorphic', 'Radial symmetry: equal halves along multiple planes', 24],
    ['Zygomorphic', 'Bilateral symmetry: equal halves along only one plane', 24],
    ['Complete flower', 'Has all four whorls', 26],
    ['Perfect flower', 'Has both stamens and carpels (bisexual)', 27],
    ['Inflorescence', 'The arrangement or cluster of flowers on a plant', 37],
    ['Racemose', 'Indeterminate: main axis keeps growing; older flowers at the base', 39],
    ['Cymose', 'Determinate: main axis ends in a terminal flower; older flowers at the top or center', 40]
  ],
  plan: [
    { number: '3.1', slug: 'flower-parts', title: 'The four whorls of a flower', pages: [2, 3] },
    { number: '3.2', slug: 'pistil-types', title: 'Types of pistil', pages: [6, 9] },
    { number: '3.3', slug: 'ovary-position', title: 'Ovary position', pages: [10, 15] },
    { number: '3.4', slug: 'placentation', title: 'Placentation', pages: [19, 23] },
    { number: '3.5', slug: 'symmetry-classes', title: 'Symmetry, complete and perfect flowers', pages: [24, 29] },
    { number: '3.6', slug: 'plant-sexuality', title: 'Sexuality in plants', pages: [31, 35] },
    { number: '3.7', slug: 'corolla-shapes', title: 'Corolla shapes', pages: 'guide:6-8' },
    { number: '3.8', slug: 'inflorescence', title: 'Inflorescence types', pages: [37, 60] }
  ]
};
