/* 2.2 Types of stems by growth and by structure. Source: Stems slides 8–12. */
import { ICON } from '../../../../lib/figures-bot.mjs';

export default {
  slug: 'stem-types',
  number: '2.2',
  title: 'Types of stems: growth and structure',
  pages: [8, 12],
  intro: { html: 'By <b>growth</b>, stems are erect, climbing or creeping. By <b>structure</b>, they are herbaceous (soft and green) or woody (hard, with lignin).', page: [8, 12] },
  quick: [
    {
      type: 'figureGrid',
      id: 'growth-types',
      title: 'Three growth habits',
      page: [8, 10],
      big: true,
      items: [
        { svg: ICON.erect, label: 'Erect', value: 'Grows straight up, stands on its own' },
        { svg: ICON.climbing, label: 'Climbing', value: 'Attaches to supports with tendrils, hooks or pads' },
        { svg: ICON.creeping, label: 'Creeping', value: 'Grows flat on the ground, roots at intervals' }
      ],
      caption: 'Simplified drawings.'
    },
    {
      type: 'table',
      id: 'growth-table',
      title: 'Growth habits compared',
      page: [8, 10],
      columns: [{ label: 'Habit' }, { label: 'How it grows', recall: true }, { label: 'Why it helps', recall: true }, { label: 'Examples', recall: true }],
      rows: [
        ['Erect', 'Vertically upward; strong and rigid, holds its own weight', 'Common where plants compete for light in dense places', 'Sunflower, maize'],
        ['Climbing', 'Upward by attaching to trees, walls or trellises with tendrils, hooks or adhesive pads', 'Reaches sunlight in crowded habitats', 'Pea plants, grapevines, ivy'],
        ['Creeping', 'Horizontally along the ground, often rooting at intervals; flexible, low', 'Covers ground, stabilizes soil, reaches more water and nutrients; may root at nodes for propagation', 'Strawberry, creeping thyme, ground ivy']
      ]
    },
    {
      type: 'table',
      id: 'structure-table',
      title: 'Herbaceous vs woody',
      page: [11, 12],
      columns: [{ label: 'Point' }, { label: 'Herbaceous', recall: true }, { label: 'Woody', recall: true }],
      rows: [
        ['Texture', 'Soft, green, flexible', 'Hard and rigid from lignin'],
        ['Life span', 'Annual or biennial: one or two seasons; stems often die back after seeds', 'Perennial'],
        ['Other traits', 'Photosynthetic; lack woody structure', 'Secondary growth; protective bark']
      ]
    },
    {
      type: 'photos',
      id: 'type-photos',
      title: 'Recognize them',
      page: [8, 12],
      items: [
        { src: 'bot/erect.jpg', name: 'Erect stem' },
        { src: 'bot/climbing.jpg', name: 'Climbing stem' },
        { src: 'bot/creeping.jpg', name: 'Creeping stem' },
        { src: 'bot/herbaceous.jpg', name: 'Herbaceous stem' },
        { src: 'bot/woody.jpg', name: 'Woody stem' }
      ],
      caption: 'Photos from the slides.'
    },
    {
      type: 'watch',
      id: 'watch-out',
      items: [
        { html: 'Maize is an <b>erect</b> example; strawberry is a <b>creeping</b> example; pea is a <b>climbing</b> example.', page: [8, 10] },
        { html: '<b>Lignin</b> makes woody stems hard; it reinforces cell walls.', page: 12 }
      ]
    }
  ],
  full: [
    {
      id: 'growth',
      title: 'Types by growth',
      page: [8, 10],
      groups: [
        ['Erect', [['Grow vertically upward from the ground; strong and rigid, often supporting the plant’s weight so it stands without help.', 8], ['Common in plants that compete for light in dense environments. Examples: sunflower, maize.', 8]]],
        ['Climbing', [['Grow upward by attaching to other structures such as trees, walls or trellises, often with tendrils, hooks or adhesive pads.', 9], ['They let plants reach sunlight by growing along other surfaces, occupying space vertically; useful in crowded habitats with little direct sunlight.', 9], ['Examples: pea plants, grapevines and ivy.', 9]]],
        ['Creeping', [['Grow horizontally along the ground, often rooting at intervals; usually flexible and low.', 10], ['They spread over the soil surface, covering ground, stabilizing the soil and reaching water and nutrients over a wider area; some root at nodes for vegetative propagation.', 10], ['Examples: strawberry plants, creeping thyme and ground ivy.', 10]]]
      ]
    },
    {
      id: 'structure',
      title: 'Types by structure',
      page: [11, 12],
      groups: [
        ['Herbaceous stems', [['Annual or biennial: most complete their life cycle in one or two growing seasons; after flowering and seed production the stems often die back, especially in annuals.', 11], ['Photosynthetic: typically soft, green and flexible; they lack the woody structure of many perennials.', 11]]],
        ['Woody stems', [['Hard and rigid because of lignin, a complex organic polymer that reinforces cell walls and makes the stem strong and durable.', 12], ['They undergo secondary growth, are characteristic of perennial plants, and have protective bark.', 12]]]
      ]
    }
  ],
  summary: [
    'Erect: straight up, rigid (sunflower, maize). Climbing: tendrils, hooks, pads (pea, grapevine, ivy). Creeping: flat, roots at intervals (strawberry, creeping thyme, ground ivy).',
    'Herbaceous: soft, green, annual or biennial, photosynthetic. Woody: lignin, secondary growth, perennial, bark.'
  ],
  rapid: [
    ['Two erect-stem examples', 'sunflower, maize', 8],
    ['Structures climbing stems use', 'tendrils, hooks, adhesive pads', 9],
    ['Three creeping-stem examples', 'strawberry, creeping thyme, ground ivy', 10],
    ['Polymer that makes woody stems hard', 'lignin', 12],
    ['Life span of most herbaceous plants', 'annual or biennial', 11]
  ],
  questions: [
    ['bot2-ty-erect', 'r', 8, 'Which pair are erect-stem examples?', ['Sunflower and maize', 'These are the slide’s examples (slide 8).'], ['Pea and grapevine', 'These climb (slide 9).'], ['Strawberry and creeping thyme', 'These creep (slide 10).'], ['Potato and ginger', 'These are modified stems (slide 23).']],
    ['bot2-ty-climb', 'r', 9, 'How do climbing stems grow upward?', ['By attaching to other structures with tendrils, hooks or adhesive pads', 'This is the slide’s description (slide 9).'], ['By growing rigid enough to stand alone', 'That describes erect stems (slide 8).'], ['By rooting at intervals along the ground', 'That describes creeping stems (slide 10).'], ['By storing water in thick tissue', 'That describes succulent stems (slide 59).']],
    ['bot2-ty-creep', 'r', 10, 'Which is a benefit of creeping stems on the slides?', ['They stabilize the soil and reach resources over a wider area', 'This is on the creeping slide (slide 10).'], ['They compete for light in dense forests by height', 'That fits erect stems (slide 8).'], ['They store starch in eyes', 'That describes tubers (slide 14).'], ['They make the stem woody', 'Lignin makes stems woody (slide 12).']],
    ['bot2-ty-strawberry', 'r', 10, 'Strawberry is given as an example of which stem type?', ['Creeping', 'Strawberry plants are listed under creeping stems (slide 10).'], ['Erect', 'Erect examples are sunflower and maize (slide 8).'], ['Climbing', 'Climbing examples are pea, grapevine, ivy (slide 9).'], ['Woody', 'Woody stems have lignin and bark (slide 12).']],
    ['bot2-ty-herb', 'r', 11, 'Which describes herbaceous stems?', ['Soft, green and flexible, usually annual or biennial', 'This is the herbaceous slide (slide 11).'], ['Hard and rigid from lignin', 'That is woody (slide 12).'], ['Always perennial with bark', 'That is woody (slide 12).'], ['Underground and horizontal', 'That is a rhizome (slide 19).']],
    ['bot2-ty-lignin', 'r', 12, 'What makes woody stems hard and rigid?', ['Lignin, a polymer that reinforces cell walls', 'This is the woody-stem slide (slide 12).'], ['Suberin in the cortex', 'Suberin is in cork cells (slide 37).'], ['Starch stored in the pith', 'The slide names lignin (slide 12).'], ['Water stored in fleshy leaves', 'The slide names lignin (slide 12).']]
  ]
};
