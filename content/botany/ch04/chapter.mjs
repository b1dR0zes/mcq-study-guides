/* Chapter 4 Fruits and Seeds. Page numbers are slide numbers of the Fruits deck (Fruits.pptx). */
export default {
  number: 4,
  title: 'Fruits and Seeds',
  pages: [1, 90],
  intro: {
    html: 'A fruit is a seed-containing mature ovary. This chapter follows the ovary from fertilization to fruit, then classifies fruits by origin, tissue and texture, and ends with the parts of a seed and how seeds travel.',
    page: 7
  },
  // Title, the Fleshy Fruits heading (43), class activities (68–72), video links (81–82), and the monocot/dicot and secondary-growth tables (88–90), which are taught in Stems 2.8 and 2.5.
  blankPages: [1, 43, 68, 69, 70, 71, 72, 81, 82, 88, 89, 90],
  objectives: [
    'Trace how an ovule becomes a seed and an ovary becomes a fruit.',
    'Classify fruits by origin (simple, aggregate, multiple) and tissue (true, accessory).',
    'Classify fleshy and dry fruits and give the slides’ examples.',
    'Label the parts of monocot and dicot seeds and name the ways seeds are dispersed.'
  ],
  terms: [
    ['Fruit', 'Seed-containing mature ovary with fleshy tissues developing from the ovary', 7],
    ['Simple fruit', 'From a single ovary of one flower (one or fused carpels)', 13],
    ['Aggregate fruit', 'From several separate carpels of one flower; fruitlets cluster on one receptacle', 12],
    ['Multiple fruit', 'From the ovaries of many flowers (an inflorescence)', 13],
    ['Sorosis', 'Multiple fruit whose unit fruits are fleshy berries fused along a central axis', 31],
    ['True fruit', 'Only the ovarian wall and its contents', 15],
    ['Accessory fruit', 'Ovary plus other floral parts, such as the receptacle', 15],
    ['Pericarp', 'The fruit wall: exocarp, mesocarp, endocarp', 37],
    ['Berry', 'Fleshy fruit whose entire pericarp is soft and edible', 44],
    ['Drupe', 'Fleshy fruit with one seed in a hard, stony endocarp', 44],
    ['Pome', 'Fleshy fruit whose edible part comes mainly from the receptacle', 44],
    ['Achene', 'Small, dry, one-seeded fruit; seed attached to the pericarp at one point', 49],
    ['Caryopsis', 'Small, dry, one-seeded fruit; seed coat fused with the pericarp', 49],
    ['Legume', 'From one carpel; splits along two sutures', 57],
    ['Follicle', 'From one carpel; splits along one suture', 57],
    ['Capsule', 'From two or more fused carpels; splits in various ways', 57],
    ['Hilum', 'Point of attachment of the ovule to the ovary wall', 76]
  ],
  plan: [
    { number: '4.1', slug: 'flower-to-fruit', title: 'From flower to fruit', pages: [2, 7] },
    { number: '4.2', slug: 'fruit-origin', title: 'Simple, aggregate and multiple fruits', pages: [8, 36] },
    { number: '4.3', slug: 'true-accessory', title: 'True vs accessory fruits', pages: [37, 42] },
    { number: '4.4', slug: 'fleshy-fruits', title: 'Fleshy fruits', pages: [43, 48] },
    { number: '4.5', slug: 'dry-fruits', title: 'Dry fruits', pages: [49, 67] },
    { number: '4.6', slug: 'seeds', title: 'Parts of a seed', pages: [73, 80] },
    { number: '4.7', slug: 'dispersal', title: 'Seed dispersal', pages: [83, 87] }
  ]
};
